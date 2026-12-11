// Asset: steel_plate_cuirass | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted Gothic steel plate cuirass with articulated pauldrons, laminated fauld, tassets & leather baldric.
// Rig: handheld_showcase (Zeroed Rest Pose pivots) | Pivot: attach-point | alignMode: locked

export const meta = {
    id: 'steel_plate_cuirass',
    name: 'Steel Plate Cuirass',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_torso', 'articulated_pauldrons', 'articulated_tassets'],
    sceneTags: ['armor', 'cuirass', 'medieval', 'knight', 'paladin', 'steel', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_steel', options: ['royal_steel', 'obsidian_knight', 'gilded_paladin'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasTassets: { type: 'boolean', group: 'structure', default: true },
        hasBaldric: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Steel Plate', values: { colorway: 'royal_steel', pauldronsTier: 2, openAmount: 0.0, hasTassets: true, hasBaldric: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Breastplate', values: { colorway: 'royal_steel', pauldronsTier: 1, openAmount: 0.0, hasTassets: false, hasBaldric: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Paladin Plate', values: { colorway: 'gilded_paladin', pauldronsTier: 3, openAmount: 0.2, hasTassets: true, hasBaldric: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Obsidian Night Guard', values: { colorway: 'obsidian_knight', pauldronsTier: 2, openAmount: 0.6, hasTassets: true, hasBaldric: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vanguard Half-Plate', values: { colorway: 'gilded_paladin', pauldronsTier: 3, openAmount: 0.4, hasTassets: false, hasBaldric: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['knight_visored_sallet', 'steel_plate_gauntlets', 'heraldic_kite_shield', 'paladin_armored_cape'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, lodSeg, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeTaperedTube, makeFaceted,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        inferEquipmentRoleProfile, evalWearableClearance,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_steel', 'obsidian_knight', 'gilded_paladin'], 'royal_steel');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasTassets = options.hasTassets !== undefined ? Boolean(options.hasTassets) : true;
    const hasBaldric = options.hasBaldric !== undefined ? Boolean(options.hasBaldric) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, openAmount, hasTassets, hasBaldric, nightMode, scale: S });

    const PALETTES = {
        royal_steel: {
            steel: '#B8C4D0',
            darkIron: '#3A414A',
            brass: '#D4A24C',
            leather: '#5A3A22',
            gambeson: '#2B3A52',
            core: '#00E5FF',
            heraldBg: '#1F3A68',
            heraldFg: '#E6B84C'
        },
        obsidian_knight: {
            steel: '#464E59',
            darkIron: '#252A32',
            brass: '#B88940',
            leather: '#3E271A',
            gambeson: '#5E2330',
            core: '#FF3B6B',
            heraldBg: '#3D1520',
            heraldFg: '#D4A24C'
        },
        gilded_paladin: {
            steel: '#D8DEE6',
            darkIron: '#525964',
            brass: '#E2B44F',
            leather: '#6B4226',
            gambeson: '#8E2937',
            core: '#FF9E2C',
            heraldBg: '#7A1F2B',
            heraldFg: '#FFF6E5'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_steel;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const torsoH = 0.56 * S;
    const buildWidth = clamp(roleProfile.hostBuildWidth, 0.95, 1.15, 1.04);
    const torsoSpec = createHumanoidTorsoSpec({
        torsoH,
        buildWidth,
        chestRx: 0.195 * S * buildWidth,
        chestRz: 0.132 * S,
        waistTuck: 0.22,
        hipFlare: 0.14
    });

    const chestSlice = torsoSpec.evalAtY(torsoH * 0.68);
    const waistSlice = torsoSpec.evalAtY(torsoH * 0.16);
    const collarSlice = torsoSpec.evalAtY(torsoH * 0.92);

    const L = strictLayout({
        S,
        torsoH,
        buildWidth,
        waistY: torsoH * 0.16,
        chestY: torsoH * 0.66,
        collarY: torsoH * 0.92,
        clearance: Math.max(0.014 * S, (clr.strapClearance || 0.015) * S),
        plateThick: 0.020 * S,
        shoulderX: chestSlice.rx + 0.032 * S,
        shoulderY: torsoH * 0.84,
        hipX: waistSlice.rx + 0.036 * S,
        chestRx: chestSlice.rx,
        chestRz: chestSlice.rz,
        waistRx: waistSlice.rx,
        waistRz: waistSlice.rz,
        collarRx: collarSlice.rx,
        collarRz: collarSlice.rz,
        backMountY: torsoH * 0.72,
        backMountZ: chestSlice.rz + 0.044 * S,
        rRivet: 0.0085 * S,
        rMedallion: 0.044 * S,
        rRing: 0.018 * S,
        pauldronSpan: (0.14 + pauldronsTier * 0.022) * S
    });

    const matSteel = makeMat('mat_cuirass_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', aoMode: 'cool', weathering: 'subtle'
    });
    const matDarkIron = makeMat('mat_cuirass_dark_iron', 'secondary_trim', {
        color: pal.darkIron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84,
        microKind: 'metal', aoMode: 'cool'
    });
    const matBrass = makeMat('mat_cuirass_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        aoMode: 'warm'
    });
    const matLeather = makeMat('mat_cuirass_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.04,
        microKind: 'leather', aoMode: 'warm'
    });
    const matGambeson = makeMat('mat_cuirass_gambeson', 'cloth_accent', {
        color: pal.gambeson, roughness: 0.86, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matCore = makeMat('mat_cuirass_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.18,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_cuirass_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.heraldBg,
            primaryColor: pal.heraldFg,
            accentColor: pal.brass,
            transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, roughness: 0.34, metalness: 0.32, clipCircle: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_steel;
        if (matByName.mat_cuirass_steel) matByName.mat_cuirass_steel.color.set(p.steel);
        if (matByName.mat_cuirass_dark_iron) matByName.mat_cuirass_dark_iron.color.set(p.darkIron);
        if (matByName.mat_cuirass_brass) matByName.mat_cuirass_brass.color.set(p.brass);
        if (matByName.mat_cuirass_leather) matByName.mat_cuirass_leather.color.set(p.leather);
        if (matByName.mat_cuirass_gambeson) matByName.mat_cuirass_gambeson.color.set(p.gambeson);
        if (matByName.mat_cuirass_core) {
            matByName.mat_cuirass_core.color.set(p.core);
            setDayEmissive(matByName.mat_cuirass_core, p.core, 0.25);
            setNightEmissive(matByName.mat_cuirass_core, p.core, 1.45);
        }
    });

    // 1. Inner Gambeson Quilted Liner (matte cloth backing visible at edges)
    const gambesonGeo = makeConformedGarmentShell(torsoSpec, L.waistY - 0.045 * S, L.collarY + 0.015 * S, {
        segY: lodSeg(10, 6), segA: lodSeg(20, 12),
        clearance: L.clearance, thickness: 0.010 * S, hemFlare: 0.004 * S,
        isArmorPlate: false, registerLayer: true
    });
    animGroup.add(markNamedPart(makeMesh('gambeson_liner', gambesonGeo, matGambeson)));

    // 2. Main Sculpted Steel Breastplate & Backplate Shell
    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.waistY, L.collarY, {
        segY: lodSeg(14, 8), segA: lodSeg(24, 14),
        clearance: L.clearance + 0.012 * S, thickness: L.plateThick, hemFlare: 0.010 * S,
        isArmorPlate: true, registerLayer: true
    });
    const cuirassMesh = markNamedPart(makeMesh('cuirass_main_plate', cuirassGeo, matSteel));
    animGroup.add(cuirassMesh);

    // 3. Median Tapul Ridge (Front Pectoral Keel) & Dorsal Spine Ridge (Backplate Detail)
    const frontRidgePts = [];
    const backRidgePts = [];
    for (let i = 0; i <= 5; i++) {
        const y = L.waistY + (L.collarY - L.waistY) * (0.06 + 0.86 * (i / 5));
        const pF = torsoSpec.evalOuterSurfaceAt(y, 0, -0.004 * S);
        const pB = torsoSpec.evalOuterSurfaceAt(y, Math.PI, -0.004 * S);
        frontRidgePts.push([pF[0], pF[1], pF[2] + (i === 3 ? 0.014 * S : 0.008 * S)]);
        backRidgePts.push([pB[0], pB[1], pB[2] - 0.008 * S]);
    }
    animGroup.add(markNamedPart(makeMesh(
        'breastplate_tapul_ridge',
        makeTaperedTube(frontRidgePts, [0.012 * S, 0.018 * S, 0.022 * S, 0.020 * S, 0.016 * S, 0.011 * S], lodSeg(12, 8), 6, { profile: 'd_trim', normalHint: [0, 0, 1] }),
        matSteel
    )));
    animGroup.add(markNamedPart(makeMesh(
        'backplate_spine_ridge',
        makeTaperedTube(backRidgePts, [0.013 * S, 0.016 * S, 0.018 * S, 0.018 * S, 0.015 * S, 0.012 * S], lodSeg(12, 8), 6, { profile: 'd_trim', normalHint: [0, 0, -1] }),
        matDarkIron
    )));

    // Sculpted Dorsal Scapula Reinforcement Plates (Back-3/4 Polish)
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const scapPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, Math.PI - sgn * 0.36, 0.004 * S);
        const scapPlate = makeMesh(
            `backplate_scapula_${tag}`,
            makeCurvedPatch(0.115 * S, 0.145 * S, 0.012 * S, 0.28, 0.16, { segX: 8, segY: 6, oval: 0.35 }),
            matDarkIron
        );
        scapPlate.position.set(scapPt[0], scapPt[1], scapPt[2]);
        scapPlate.rotation.set(0.08, Math.PI - sgn * 0.34, sgn * 0.12);
        animGroup.add(scapPlate);

        const ringHolder = makeMesh(`cloak_ring_mount_${tag}`, makeRoundedBox(0.032 * S, 0.032 * S, 0.022 * S, 0.007 * S, 2, 2.4), matBrass);
        ringHolder.position.set(sgn * 0.082 * S, L.torsoH * 0.80, -(L.chestRz + 0.034 * S));
        const ringMesh = makeMesh(`cloak_ring_${tag}`, new THREE.TorusGeometry(L.rRing, 0.0045 * S, 6, 12), matBrass);
        ringMesh.position.set(sgn * 0.082 * S, L.torsoH * 0.785, -(L.chestRz + 0.044 * S));
        ringMesh.rotation.x = 0.28;
        animGroup.add(ringHolder, ringMesh);
    }

    // 4. Sculpted Flared Gorget (Beveled High Neck Guard)
    const rNeckIn = Math.max(0.078 * S, L.collarRx * 0.62);
    const rNeckOut = rNeckIn + 0.068 * S;
    const gorgetProfile = [
        [rNeckIn, 0.0],
        [rNeckOut, -0.026 * S],
        [rNeckOut + 0.008 * S, 0.008 * S],
        [rNeckIn + 0.026 * S, 0.056 * S],
        [rNeckIn + 0.012 * S, 0.066 * S],
        [rNeckIn - 0.004 * S, 0.058 * S],
        [rNeckIn, 0.0]
    ];
    const gorgetMesh = markNamedPart(makeMesh(
        'gorget_collar',
        makeLatheProfile(gorgetProfile, lodSeg(24, 14), [1.08, 1.0, 0.92]),
        matSteel
    ));
    gorgetMesh.position.set(0, L.collarY - 0.012 * S, 0.004 * S);
    animGroup.add(gorgetMesh);

    const gorgetTrim = makeMesh(
        'gorget_brass_lip',
        new THREE.TorusGeometry(rNeckIn + 0.012 * S, 0.0075 * S, 6, lodSeg(22, 14)),
        matBrass
    );
    gorgetTrim.scale.set(1.08, 0.92, 1.0);
    gorgetTrim.rotation.x = Math.PI * 0.5;
    gorgetTrim.position.set(0, L.collarY + 0.048 * S, 0.004 * S);
    animGroup.add(gorgetTrim);

    // 5. Sternum Core Pivot (Optional Runic Medallion) + Asymmetric Left-Pectoral Heraldic Boss
    const sternumPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, 0, 0.006 * S);
    const coreBezel = makeMesh('sternum_core_bezel', makeRoundedBox(0.056 * S, 0.056 * S, 0.022 * S, 0.012 * S, 2, 2.4), matBrass);
    coreBezel.position.set(sternumPt[0], sternumPt[1], sternumPt[2]);
    coreBezel.rotation.z = Math.PI * 0.25;
    animGroup.add(coreBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [sternumPt[0], sternumPt[1], sternumPt[2] + 0.012 * S], {
        role: 'energy_core', kind: 'rigid_pivot', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    corePivot.add(makeMesh('sternum_runic_gem', makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), matCore, false));

    const medPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.44, 0.005 * S);
    const medGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rMedallion, -0.008 * S], [L.rMedallion * 1.04, 0.003 * S],
        [L.rMedallion * 0.94, 0.010 * S], [0, 0.010 * S]
    ], 16);
    medGeo.rotateX(Math.PI * 0.5);
    const medMesh = markNamedPart(makeMesh('heraldic_chest_medallion', medGeo, matBrass));
    medMesh.position.set(medPt[0], medPt[1], medPt[2]);
    medMesh.rotation.y = 0.42;
    animGroup.add(medMesh);
    mountSurfaceDecal('heraldic_crest_decal', medMesh, matHeraldry, [L.rMedallion * 1.66, L.rMedallion * 1.66], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0035 * S, conformToSurface: false
    });

    // 6. Waist Cincher Belt & 3 Overlapping Laminated Fauld Skirts
    const beltGeo = makeConformedGarmentShell(torsoSpec, L.waistY - 0.026 * S, L.waistY + 0.030 * S, {
        segY: 4, segA: lodSeg(22, 14),
        clearance: L.clearance + 0.010 * S, thickness: 0.014 * S,
        overOuterGarment: true, registerLayer: true
    });
    animGroup.add(markNamedPart(makeMesh('waist_cincher_belt', beltGeo, matLeather)));

    const bucklePt = torsoSpec.evalOuterSurfaceAt(L.waistY + 0.002 * S, 0, 0.006 * S);
    const beltBuckle = makeMesh('waist_belt_buckle', makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.010 * S, 2, 2.4), matBrass);
    beltBuckle.position.set(bucklePt[0], bucklePt[1], bucklePt[2]);
    animGroup.add(beltBuckle);

    const fauldSpecs = [
        { y0: L.waistY - 0.072 * S, y1: L.waistY - 0.012 * S, clrExtra: 0.022 * S, flare: 0.012 * S, mat: matSteel },
        { y0: L.waistY - 0.128 * S, y1: L.waistY - 0.064 * S, clrExtra: 0.031 * S, flare: 0.016 * S, mat: matDarkIron },
        { y0: L.waistY - 0.182 * S, y1: L.waistY - 0.118 * S, clrExtra: 0.040 * S, flare: 0.020 * S, mat: matSteel }
    ];
    for (let i = 0; i < fauldSpecs.length; i++) {
        const f = fauldSpecs[i];
        const lameGeo = makeConformedGarmentShell(torsoSpec, Math.max(0.001 * S, f.y0 + 0.14 * S), Math.max(0.055 * S, f.y1 + 0.14 * S), {
            segY: 4, segA: lodSeg(20, 12),
            clearance: L.clearance + f.clrExtra, thickness: 0.012 * S, hemFlare: f.flare,
            isTrimBand: true, registerLayer: false
        });
        const lameMesh = markNamedPart(makeMesh(`fauld_lame_${i + 1}`, lameGeo, f.mat));
        lameMesh.position.y = -0.14 * S;
        animGroup.add(lameMesh);
    }

    // Side Rib Cinch Straps & Chunky Brass Rivets
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 6, 5);
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        for (let r = 0; r < 2; r++) {
            const yStrap = L.waistY + (0.09 + r * 0.12) * S;
            const sPt = torsoSpec.evalOuterSurfaceAt(yStrap, sgn * Math.PI * 0.5, 0.004 * S);
            const strap = makeMesh(`rib_cinch_strap_${tag}_${r + 1}`, makeRoundedBox(0.022 * S, 0.028 * S, 0.096 * S, 0.006 * S, 2, 2.3), matLeather);
            strap.position.set(sPt[0], sPt[1], sPt[2]);
            const buckle = makeMesh(`rib_cinch_buckle_${tag}_${r + 1}`, makeRoundedBox(0.028 * S, 0.036 * S, 0.028 * S, 0.006 * S, 2, 2.3), matBrass);
            buckle.position.set(sPt[0] + sgn * 0.003 * S, sPt[1], sPt[2] + 0.012 * S);
            animGroup.add(strap, buckle);
        }
        for (let rv = 0; rv < 3; rv++) {
            const ang = sgn * (0.28 + rv * 0.36);
            const rPt = torsoSpec.evalOuterSurfaceAt(L.collarY - 0.028 * S, ang, 0.005 * S);
            const rivet = makeMesh(`collar_rivet_${tag}_${rv + 1}`, rivetGeo, matBrass, false);
            rivet.position.set(rPt[0], rPt[1], rPt[2]);
            animGroup.add(rivet);
        }
    }

    // 7. Articulated Layered Pauldrons (Zeroed Rest Pose + openAmount via makeOffsetGroup)
    for (const [idx, sgn] of [1, -1].entries()) {
        const side = idx === 0 ? 'l' : 'r';
        const pPivot = markNamedPart(mountPivotAtLocal(`pauldron_${side}_pivot`, animGroup, [sgn * L.shoulderX, L.shoulderY, 0], {
            role: 'shoulder_armor', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: side === 'l' ? [-10, 45] : [-45, 10] }
        }));
        const pHost = makeOffsetGroup(pPivot, `pauldron_${side}_offset`, {
            rot: [0, 0, sgn * openAmount * 0.42]
        });

        // Bridge strap connecting gorget/chest into pauldron inner anchor
        const pStrap = makeMesh(`pauldron_strap_${side}`, makeRoundedBox(0.075 * S, 0.022 * S, 0.056 * S, 0.006 * S, 2, 2.3), matLeather);
        pStrap.position.set(-sgn * 0.026 * S, 0.022 * S, 0);
        pStrap.rotation.z = -sgn * 0.24;
        pHost.add(pStrap);

        // Layered Pauldron Lames (1..3 based on pauldronsTier)
        for (let tier = 0; tier < pauldronsTier; tier++) {
            const wLame = L.pauldronSpan * (1.0 - tier * 0.08);
            const hLame = (0.145 - tier * 0.014) * S;
            const lameMesh = makeMesh(
                `pauldron_lame_${side}_${tier + 1}`,
                makeCurvedPatch(wLame, hLame, 0.015 * S, 0.58, 0.34, { segX: 10, segY: 8, oval: 0.42 }),
                tier % 2 === 0 ? matSteel : matDarkIron
            );
            lameMesh.position.set(sgn * (0.048 + tier * 0.024) * S, (0.022 - tier * 0.052) * S, 0);
            lameMesh.rotation.set(0, sgn * Math.PI * 0.5, sgn * (0.28 + tier * 0.14));
            pHost.add(lameMesh);

            const lameTrim = makeMesh(
                `pauldron_trim_${side}_${tier + 1}`,
                makeRoundedBox(0.016 * S, 0.016 * S, wLame * 0.78, 0.005 * S, 2, 2.3),
                matBrass
            );
            lameTrim.position.set(sgn * (0.076 + tier * 0.024) * S, (-0.012 - tier * 0.052) * S, 0);
            lameTrim.rotation.z = sgn * (0.28 + tier * 0.14);
            pHost.add(lameTrim);
        }

        // Authentic Asymmetric Haute-Piece (Tall lance-deflector on Left, compact besagew rondel on Right)
        if (pauldronsTier >= 2) {
            if (side === 'l') {
                const haute = makeMesh(
                    'pauldron_haute_piece_l',
                    makeCurvedPatch(0.115 * S, 0.082 * S, 0.014 * S, 0.44, 0.18, { segX: 8, segY: 6, oval: 0.25 }),
                    matSteel
                );
                haute.position.set(0.018 * S, 0.076 * S, 0.010 * S);
                haute.rotation.set(0.06, Math.PI * 0.46, -0.22);
                pHost.add(haute);
            } else {
                const besagew = makeMesh('pauldron_besagew_r', makeLatheProfile([
                    [0, -0.008 * S], [0.046 * S, -0.008 * S], [0.050 * S, 0.004 * S], [0.016 * S, 0.016 * S], [0, 0.018 * S]
                ], 14), matBrass);
                besagew.rotation.x = Math.PI * 0.5;
                besagew.position.set(-0.028 * S, -0.016 * S, 0.082 * S);
                pHost.add(besagew);
            }
        }

        addCollider({
            name: `col_pauldron_${side}`, type: 'box', parentNode: pPivot,
            center: [sgn * 0.06 * S, -0.02 * S, 0],
            halfExtents: [0.08 * S, 0.095 * S, 0.095 * S],
            layer: 'equipment'
        });
    }

    // 8. Articulated Hip Tassets (Structure Knob: hasTassets)
    if (hasTassets) {
        for (const [idx, sgn] of [1, -1].entries()) {
            const side = idx === 0 ? 'l' : 'r';
            const tPivot = markNamedPart(mountPivotAtLocal(`tasset_${side}_pivot`, animGroup, [sgn * (L.waistRx + 0.018 * S), L.waistY - 0.155 * S, 0.055 * S], {
                role: 'hip_armor', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-28, 12], z: side === 'l' ? [-10, 32] : [-32, 10] }
            }));
            const tHost = makeOffsetGroup(tPivot, `tasset_${side}_offset`, {
                rot: [-openAmount * 0.28, 0, sgn * openAmount * 0.22]
            });

            // Twin Leather Suspension Straps
            for (const xOff of [-0.032 * S, 0.032 * S]) {
                const susp = makeMesh(`tasset_strap_${side}_${xOff > 0 ? 'a' : 'b'}`, makeRoundedBox(0.018 * S, 0.052 * S, 0.012 * S, 0.004 * S, 2, 2.2), matLeather);
                susp.position.set(xOff, 0.010 * S, -0.004 * S);
                tHost.add(susp);
            }

            // 3 Overlapping Tasset Lames
            for (let t = 0; t < 3; t++) {
                const tLame = makeMesh(
                    `tasset_lame_${side}_${t + 1}`,
                    makeCurvedPatch((0.142 - t * 0.012) * S, 0.062 * S, 0.012 * S, 0.26, 0.12, { segX: 8, segY: 5, oval: 0.22 }),
                    t === 1 ? matDarkIron : matSteel
                );
                tLame.position.set(sgn * (0.010 + t * 0.004) * S, -(0.036 + t * 0.046) * S, (0.010 + t * 0.009) * S);
                tLame.rotation.y = sgn * 0.36;
                tHost.add(tLame);
            }

            const tTrim = makeMesh(`tasset_trim_${side}`, makeRoundedBox(0.115 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.3), matBrass);
            tTrim.position.set(sgn * 0.018 * S, -0.156 * S, 0.030 * S);
            tTrim.rotation.y = sgn * 0.36;
            tHost.add(tTrim);
        }
    }

    // 9. Cross-Chest Leather Baldric & Asymmetric Left-Hip Pouch (Structure Knob: hasBaldric)
    if (hasBaldric) {
        const baldricStart = [-L.collarRx * 0.85, L.collarY - 0.010 * S, 0.018 * S];
        const baldricEnd = [L.waistRx + 0.026 * S, L.waistY - 0.016 * S, 0.022 * S];
        const baldricGeo = makeTorsoConformedStrap(torsoSpec, baldricStart, baldricEnd, {
            mode: 'cross_chest',
            inBackMountSpace: false,
            clearance: L.clearance + 0.036 * S,
            strapWidth: 0.044 * S,
            strapThick: 0.012 * S,
            samples: 24
        });
        animGroup.add(markNamedPart(makeMesh('cross_chest_baldric', baldricGeo, matLeather)));

        const bBucklePt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.50, -0.18, 0.016 * S);
        const baldricBuckle = makeMesh('baldric_chest_buckle', makeRoundedBox(0.056 * S, 0.048 * S, 0.020 * S, 0.008 * S, 2, 2.3), matBrass);
        baldricBuckle.position.set(bBucklePt[0], bBucklePt[1], bBucklePt[2]);
        baldricBuckle.rotation.set(0, -0.16, -0.78);
        animGroup.add(baldricBuckle);

        // Asymmetric Leather Hip Pouch on Left (+X)
        const pouchBody = markNamedPart(makeMesh('baldric_hip_pouch', makeRoundedBox(0.068 * S, 0.095 * S, 0.092 * S, 0.016 * S, 2, 2.4), matLeather));
        pouchBody.position.set(L.hipX + 0.014 * S, L.waistY - 0.034 * S, 0.022 * S);
        pouchBody.rotation.z = 0.08;
        const pouchFlap = makeMesh('baldric_pouch_flap', makeRoundedBox(0.074 * S, 0.042 * S, 0.098 * S, 0.012 * S, 2, 2.4), matLeather);
        pouchFlap.position.set(L.hipX + 0.018 * S, L.waistY + 0.004 * S, 0.022 * S);
        const pouchClasp = makeMesh('baldric_pouch_clasp', makeRoundedBox(0.018 * S, 0.024 * S, 0.022 * S, 0.005 * S, 2, 2.3), matBrass);
        pouchClasp.position.set(L.hipX + 0.052 * S, L.waistY - 0.018 * S, 0.022 * S);
        animGroup.add(pouchBody, pouchFlap, pouchClasp);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('back_mount', animGroup, [0, L.backMountY, -L.backMountZ], [0, Math.PI, 0], {
        accepts: ['cape_gear', 'wings', 'backpack']
    });
    addSocket('belt_pouch_l', animGroup, [L.hipX + 0.02 * S, L.waistY - 0.03 * S, 0.03 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addCollider({
        name: 'col_cuirass_torso', type: 'box', parentNode: animGroup,
        center: [0, L.torsoH * 0.52, 0],
        halfExtents: [L.chestRx + 0.045 * S, L.torsoH * 0.44, L.chestRz + 0.048 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_cuirass_fauld', type: 'box', parentNode: animGroup,
        center: [0, L.waistY - 0.09 * S, 0],
        halfExtents: [L.waistRx + 0.065 * S, 0.11 * S, L.waistRz + 0.068 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}