// Asset: brigandine_leather_vest | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Conformed double-layer leather brigandine vest with brass rivet grids, front cinch buckles,
// back corset lacing, optional articulated laminated pauldrons, and asymmetric hip utility pouch.

export const meta = {
    id: 'brigandine_leather_vest',
    name: 'Brigandine Leather Vest',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.42,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_torso', 'articulated_pauldrons', 'openable_pouch'],
    sceneTags: ['brigandine', 'leather', 'vest', 'armor', 'wearable', 'medieval', 'ranger'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'ranger_chestnut',
            options: ['ranger_chestnut', 'royal_crimson', 'shadow_obsidian']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        rivetRows: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasShoulderGuards: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Ranger Chestnut',
            values: { colorway: 'ranger_chestnut', fitClearance: 1.0, scale: 1.0, rivetRows: 3, hasShoulderGuards: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Scout Light Vest',
            values: { colorway: 'ranger_chestnut', fitClearance: 0.9, scale: 0.85, rivetRows: 2, hasShoulderGuards: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Guard Brigandine',
            values: { colorway: 'royal_crimson', fitClearance: 1.15, scale: 1.15, rivetRows: 4, hasShoulderGuards: true, openAmount: 0.2, nightMode: false }
        },
        night_or_state: {
            label: 'Night Watch Open',
            values: { colorway: 'shadow_obsidian', fitClearance: 1.05, scale: 1.0, rivetRows: 3, hasShoulderGuards: true, openAmount: 0.6, nightMode: true }
        },
        alt_silhouette: {
            label: 'Crimson Duelist',
            values: { colorway: 'royal_crimson', fitClearance: 0.95, scale: 1.05, rivetRows: 4, hasShoulderGuards: false, openAmount: 0.4, nightMode: false }
        }
    },
    relatedAssets: ['leather_archer_bracers', 'studded_kettle_helm', 'ranger_cloak_hood', 'medieval_belt_quiver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, lodSeg,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeCurvedPatch, makeStrutBetween, makeFaceted,
        createHumanoidTorsoSpec, makeConformedGarmentShell, inferEquipmentRoleProfile, evalWearableClearance,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_chestnut', 'royal_crimson', 'shadow_obsidian'], 'ranger_chestnut');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.15, 1.0);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);
    const rivetRows = clampInt(options.rivetRows, 2, 4, 3);
    const hasShoulderGuards = options.hasShoulderGuards !== undefined ? Boolean(options.hasShoulderGuards) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, fitClearance, scale: S, rivetRows, hasShoulderGuards, openAmount, nightMode });

    const PALETTES = {
        ranger_chestnut: {
            leather: '#6B4226',
            trim: '#462A18',
            cloth: '#3B5E47',
            brass: '#D4A24C',
            steel: '#9AA7B5',
            gem: '#FF9E2C'
        },
        royal_crimson: {
            leather: '#7E242E',
            trim: '#4A191F',
            cloth: '#2E3440',
            brass: '#E0B25A',
            steel: '#B8C4D0',
            gem: '#FF3B6B'
        },
        shadow_obsidian: {
            leather: '#353A44',
            trim: '#22262E',
            cloth: '#2A3548',
            brass: '#B89556',
            steel: '#687484',
            gem: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_chestnut;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: hasShoulderGuards ? 2 : 1
    });

    const torsoH = 0.54 * S;
    const L = strictLayout({
        S,
        fitClearance,
        rivetRows,
        torsoH,
        yShift: -torsoH * 0.50,
        buildW: roleProfile.hostBuildWidth * fitClearance,
        chestRx: Math.max(0.185 * S * fitClearance, (clr.torsoHalfW || 0.18) * S * 0.96),
        chestRz: Math.max(0.132 * S * fitClearance, (clr.torsoDepth || 0.24) * 0.52 * S),
        rCollarTube: 0.017 * S,
        rRivet: 0.0085 * S,
        beltY0: torsoH * 0.16,
        beltY1: torsoH * 0.28,
        vestY0: torsoH * 0.08,
        vestY1: torsoH * 0.90,
        fauldY0: -torsoH * 0.05,
        fauldY1: torsoH * 0.14,
        pouchW: 0.086 * S,
        pouchH: 0.102 * S,
        pouchD: 0.056 * S,
        rMedallion: 0.032 * S,
        rGem: 0.016 * S
    });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth: L.buildW,
        chestRx: L.chestRx,
        chestRz: L.chestRz,
        waistTuck: 0.84,
        hipFlare: 1.06
    });

    const matLeather = makeMat('mat_brigandine_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_lining_leather', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.03, microKind: 'leather', weathering: 'subtle'
    });
    const matCloth = makeMat('mat_gambeson_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_steel_plates', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGem = makeMat('mat_charm_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.12, metalness: 0.12,
        emissive: pal.gem, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.gem, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matCrestDecal = makeCanvasDecal('mat_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim,
            primaryColor: pal.brass,
            accentColor: pal.cloth,
            transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_chestnut;
        if (matByName.mat_brigandine_leather) matByName.mat_brigandine_leather.color.set(p.leather);
        if (matByName.mat_lining_leather) matByName.mat_lining_leather.color.set(p.trim);
        if (matByName.mat_gambeson_cloth) matByName.mat_gambeson_cloth.color.set(p.cloth);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_steel_plates) matByName.mat_steel_plates.color.set(p.steel);
        if (matByName.mat_charm_gem) {
            matByName.mat_charm_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_charm_gem, p.gem, 0.18);
            setNightEmissive(matByName.mat_charm_gem, p.gem, 1.35);
        }
    });

    const vestRootPivot = markNamedPart(mountPivotAtLocal('vest_root_pivot', animGroup, [0, 0, 0], {
        role: 'wearable_root', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-8, 8], y: [-8, 8], z: [-8, 8] }
    }));

    const bodyGroup = makeGroup('vest_body_group');
    bodyGroup.position.set(0, L.yShift, 0);
    vestRootPivot.add(bodyGroup);

    // 1. Primary Conformed Brigandine Shells (strictly 3 stacked shells)
    const vestShellGeo = makeConformedGarmentShell(torsoSpec, L.vestY0, L.vestY1, {
        segY: lodSeg(14, 8), segA: lodSeg(28, 16),
        openFrontDeg: 18, clearance: 0.014 * S, thickness: 0.022 * S,
        hemFlare: 0.018 * S, lapelFlare: 0.012 * S, isArmorPlate: true
    });
    const vestShell = markNamedPart(makeMesh('brigandine_vest_shell', vestShellGeo, matLeather));
    bodyGroup.add(vestShell);

    const fauldGeo = makeConformedGarmentShell(torsoSpec, L.fauldY0, L.fauldY1, {
        segY: lodSeg(8, 5), segA: lodSeg(24, 14),
        openFrontDeg: 28, clearance: 0.010 * S, thickness: 0.015 * S,
        hemFlare: 0.026 * S, isTrimBand: true
    });
    const fauldMesh = markNamedPart(makeMesh('brigandine_fauld_skirt', fauldGeo, matCloth));
    bodyGroup.add(fauldMesh);

    const waistBeltGeo = makeConformedGarmentShell(torsoSpec, L.beltY0, L.beltY1, {
        segY: 6, segA: lodSeg(28, 16),
        openFrontDeg: 0, clearance: 0.009 * S, thickness: 0.014 * S,
        overOuterGarment: true
    });
    const waistBelt = markNamedPart(makeMesh('waist_cinch_belt', waistBeltGeo, matTrim));
    bodyGroup.add(waistBelt);

    // 2. Collar Piping, Shoulder Yoke Straps & Brass Shoulder Buckles
    const collarPts = [];
    const collarSegs = 20;
    for (let i = 0; i <= collarSegs; i++) {
        const ang = -Math.PI * 0.88 + (i / collarSegs) * Math.PI * 1.76;
        const p = torsoSpec.evalOuterSurfaceAt(L.vestY1, ang, -0.002 * S);
        collarPts.push([p[0], p[1] + 0.008 * S, p[2]]);
    }
    const collarRoll = markNamedPart(makeMesh('vest_collar_piping', makeTaperedTube(collarPts, L.rCollarTube, lodSeg(20, 12), 8), matTrim));
    bodyGroup.add(collarRoll);

    const neckSlice = torsoSpec.evalOuterAtY(L.vestY1, 0.004 * S);
    const chestSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.72, 0.006 * S);
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const shX = sgn * neckSlice.rx * 0.76;
        const strapPts = [
            [sgn * chestSlice.rx * 0.62, L.torsoH * 0.74, chestSlice.cz + chestSlice.rz * 0.78],
            [shX, L.vestY1 + 0.042 * S, neckSlice.cz + neckSlice.rz * 0.25],
            [shX, L.vestY1 + 0.048 * S, neckSlice.cz - neckSlice.rz * 0.15],
            [sgn * chestSlice.rx * 0.62, L.torsoH * 0.74, chestSlice.cz - chestSlice.rz * 0.82]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.022 * S, 12, 8, { profile: 'strap', aspect: 0.38, normalHint: [0, 1, 0] });
        bodyGroup.add(markNamedPart(makeMesh(`shoulder_strap_${tag}`, strapGeo, matTrim)));

        const shBuckle = makeMesh(`shoulder_buckle_${tag}`, makeRoundedBox(0.036 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.4), matBrass);
        shBuckle.position.set(sgn * chestSlice.rx * 0.64, L.torsoH * 0.79, chestSlice.cz + chestSlice.rz * 0.72);
        shBuckle.rotation.set(-0.42, sgn * 0.28, 0);
        bodyGroup.add(shBuckle);
    }

    // 3. Front Placket Buckles & Center Waist Buckle
    const buckleFracs = [0.40, 0.56, 0.72];
    for (let i = 0; i < buckleFracs.length; i++) {
        const yB = L.torsoH * buckleFracs[i];
        const pL = torsoSpec.evalOuterSurfaceAt(yB, 0.22, 0.003 * S);
        const pR = torsoSpec.evalOuterSurfaceAt(yB, -0.22, 0.003 * S);
        const midZ = Math.max(pL[2], pR[2]) + 0.008 * S;
        const strapW = Math.abs(pL[0] - pR[0]) + 0.028 * S;

        const crossStrap = makeMesh(`front_strap_${i + 1}`, makeRoundedBox(strapW, 0.026 * S, 0.012 * S, 0.004 * S, 2, 2.4), matTrim);
        crossStrap.position.set(0, yB, midZ);
        bodyGroup.add(crossStrap);

        const buckleFrame = makeMesh(`front_buckle_${i + 1}`, makeRoundedBox(0.034 * S, 0.034 * S, 0.016 * S, 0.005 * S, 2, 2.5), matBrass);
        buckleFrame.position.set(0.006 * S, yB, midZ + 0.005 * S);
        bodyGroup.add(buckleFrame);
    }

    const beltMidY = (L.beltY0 + L.beltY1) * 0.5;
    const beltFront = torsoSpec.evalOuterSurfaceAt(beltMidY, 0, 0.004 * S);
    const mainBeltBuckle = markNamedPart(makeMesh('waist_belt_buckle', makeRoundedBox(0.068 * S, 0.064 * S, 0.020 * S, 0.007 * S, 2, 2.5), matBrass));
    mainBeltBuckle.position.set(0, beltMidY, beltFront[2] + 0.006 * S);
    bodyGroup.add(mainBeltBuckle);

    const bucklePin = makeMesh('waist_belt_pin', makeRoundedBox(0.026 * S, 0.010 * S, 0.012 * S, 0.003 * S, 2, 2.2), matSteel);
    bucklePin.position.set(-0.006 * S, beltMidY, beltFront[2] + 0.015 * S);
    bodyGroup.add(bucklePin);

    // 4. Brigandine Steel Rivet Grid (Front, Sides & Back)
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 6, 5);
    const rowYStart = L.torsoH * 0.34;
    const rowYEnd = L.torsoH * 0.78;
    const frontAngles = [-0.95, -0.58, -0.30, 0.30, 0.58, 0.95];
    const backAngles = [Math.PI - 0.85, Math.PI - 0.48, Math.PI - 0.22, Math.PI + 0.22, Math.PI + 0.48, Math.PI + 0.85];

    for (let r = 0; r < L.rivetRows; r++) {
        const u = L.rivetRows > 1 ? r / (L.rivetRows - 1) : 0.5;
        const yRow = rowYStart + u * (rowYEnd - rowYStart);
        for (let c = 0; c < frontAngles.length; c++) {
            const p = torsoSpec.evalOuterSurfaceAt(yRow, frontAngles[c], 0.001 * S);
            const stud = makeMesh(`rivet_f_${r + 1}_${c + 1}`, rivetGeo, matBrass, false);
            stud.position.set(p[0], p[1], p[2]);
            bodyGroup.add(stud);
        }
        for (let c = 0; c < backAngles.length; c++) {
            const p = torsoSpec.evalOuterSurfaceAt(yRow, backAngles[c], 0.001 * S);
            const stud = makeMesh(`rivet_b_${r + 1}_${c + 1}`, rivetGeo, matSteel, false);
            stud.position.set(p[0], p[1], p[2]);
            bodyGroup.add(stud);
        }
    }

    // 5. Back Spine Plate & Corset Lacing (Back-3/4 Focal Detail)
    const backMid = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.54, Math.PI, 0.002 * S);
    const spinePlate = markNamedPart(makeMesh('back_spine_plate', makeRoundedBox(0.054 * S, L.torsoH * 0.58, 0.018 * S, 0.006 * S, 2, 2.4), matSteel));
    spinePlate.position.set(0, L.torsoH * 0.54, backMid[2] - 0.004 * S);
    bodyGroup.add(spinePlate);

    for (let i = 0; i < 4; i++) {
        const yL = L.torsoH * (0.34 + i * 0.12);
        const pBL = torsoSpec.evalOuterSurfaceAt(yL, Math.PI - 0.18, 0.004 * S);
        const pBR = torsoSpec.evalOuterSurfaceAt(yL + 0.04 * S, Math.PI + 0.18, 0.004 * S);
        makeStrutBetween(`back_lace_${i + 1}`, pBL, pBR, 0.0055 * S, matTrim, { embed: 0.004 * S, parent: bodyGroup, shadow: false });
    }

    // 6. Asymmetric Right-Chest Heraldic Medallion + Night Charm Core
    const medalPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, -0.52, 0.006 * S);
    const medalLathe = makeLatheProfile([
        [0, -0.007 * S],
        [L.rMedallion * 0.92, -0.007 * S],
        [L.rMedallion, -0.002 * S],
        [L.rMedallion, 0.005 * S],
        [L.rMedallion * 0.88, 0.008 * S],
        [0, 0.008 * S]
    ], lodSeg(18, 12));
    const medalMesh = markNamedPart(makeMesh('chest_heraldic_medallion', medalLathe, matBrass));
    medalMesh.position.set(medalPos[0], medalPos[1], medalPos[2]);
    medalMesh.rotation.set(Math.PI * 0.5 - 0.12, 0, 0.45);
    bodyGroup.add(medalMesh);

    const decalD = L.rMedallion * 1.56;
    mountSurfaceDecal('chest_crest_decal', medalMesh, matCrestDecal, [decalD, decalD], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S
    });

    const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.46, -0.68, 0.012 * S);
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', vestRootPivot, [corePos[0], corePos[1] + L.yShift, corePos[2]], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const charmBezel = makeMesh('charm_bezel', makeRoundedBox(0.036 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.4), matBrass);
    const charmGem = makeMesh('charm_core_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matGem, false);
    charmGem.position.set(0, 0, 0.010 * S);
    corePivot.add(charmBezel, charmGem);

    // 7. Asymmetric Left-Hip Utility Pouch with Articulated Lid
    const hipAnchor = torsoSpec.evalOuterSurfaceAt(beltMidY, Math.PI * 0.46, 0.022 * S);
    const pouchBasePos = [hipAnchor[0] + 0.008 * S, beltMidY + L.yShift - 0.014 * S, hipAnchor[2]];
    const pouchBody = markNamedPart(makeMesh('hip_utility_pouch', makeRoundedBox(L.pouchD, L.pouchH, L.pouchW, 0.012 * S, 2, 2.4), matTrim));
    pouchBody.position.set(pouchBasePos[0], pouchBasePos[1], pouchBasePos[2]);
    vestRootPivot.add(pouchBody);

    const pouchLoop = makeMesh('pouch_belt_loop', makeRoundedBox(0.022 * S, 0.044 * S, 0.036 * S, 0.005 * S, 2, 2.3), matLeather);
    pouchLoop.position.set(pouchBasePos[0] - L.pouchD * 0.42, pouchBasePos[1] + L.pouchH * 0.36, pouchBasePos[2]);
    vestRootPivot.add(pouchLoop);

    const pouchLidPivot = markNamedPart(mountPivotAtLocal(
        'pouch_lid_pivot',
        vestRootPivot,
        [pouchBasePos[0] - L.pouchD * 0.38, pouchBasePos[1] + L.pouchH * 0.48, pouchBasePos[2]],
        { role: 'pouch_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-10, 95] } }
    ));
    const pouchLidOffset = makeOffsetGroup(pouchLidPivot, 'pouch_lid_offset', { rot: [0, 0, openAmount * 1.15] });
    const pouchLid = makeMesh('pouch_lid_flap', makeRoundedBox(L.pouchD * 1.08, 0.024 * S, L.pouchW * 1.04, 0.008 * S, 2, 2.4), matLeather);
    pouchLid.position.set(L.pouchD * 0.42, 0.004 * S, 0);
    const pouchClasp = makeMesh('pouch_brass_clasp', makeRoundedBox(0.014 * S, 0.028 * S, 0.022 * S, 0.004 * S, 2, 2.4), matBrass);
    pouchClasp.position.set(L.pouchD * 0.94, -0.014 * S, 0);
    pouchLidOffset.add(pouchLid, pouchClasp);

    // 8. Optional Articulated Laminated Leather-and-Steel Pauldrons (structure knob)
    if (hasShoulderGuards) {
        const shAnchorY = L.vestY1 * 0.94;
        for (const [idx, sgn] of [1, -1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const shSurf = torsoSpec.evalOuterSurfaceAt(shAnchorY, sgn * Math.PI * 0.5, -0.010 * S);
            const pauldronPivot = markNamedPart(mountPivotAtLocal(
                `pauldron_${tag}_pivot`,
                vestRootPivot,
                [shSurf[0], shSurf[1] + L.yShift, shSurf[2]],
                {
                    role: 'shoulder_guard',
                    kind: 'rigid_pivot',
                    order: 'XYZ',
                    axes: ['z'],
                    limitsDeg: tag === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
                }
            ));
            const pauldronOffset = makeOffsetGroup(pauldronPivot, `pauldron_${tag}_offset`, {
                rot: [0, 0, sgn * openAmount * 0.42]
            });

            const upperLame = makeMesh(
                `pauldron_upper_${tag}`,
                makeCurvedPatch(0.155 * S, 0.125 * S, 0.018 * S, 1.35, 0.85, { segX: 10, segY: 8, oval: 0.72 }),
                matLeather
            );
            upperLame.position.set(sgn * 0.056 * S, 0.010 * S, 0);
            upperLame.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.42);
            pauldronOffset.add(upperLame);

            const lowerLame = makeMesh(
                `pauldron_lower_${tag}`,
                makeCurvedPatch(0.145 * S, 0.095 * S, 0.016 * S, 1.25, 0.65, { segX: 10, segY: 6, oval: 0.65 }),
                matSteel
            );
            lowerLame.position.set(sgn * 0.088 * S, -0.048 * S, 0);
            lowerLame.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.24);
            pauldronOffset.add(lowerLame);

            const pRim = makeMesh(`pauldron_rim_${tag}`, makeRoundedBox(0.022 * S, 0.028 * S, 0.118 * S, 0.006 * S, 2, 2.4), matBrass);
            pRim.position.set(sgn * 0.048 * S, 0.048 * S, 0);
            pRim.rotation.set(0, 0, -sgn * 0.35);
            pauldronOffset.add(pRim);

            addCollider({
                name: `col_pauldron_${tag}`,
                type: 'box',
                parentNode: pauldronPivot,
                center: [sgn * 0.065 * S, -0.018 * S, 0],
                halfExtents: [0.055 * S, 0.075 * S, 0.082 * S],
                layer: 'equipment'
            });
        }
    }

    // 9. Sockets & Primary Analytical Collider
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('belt_pouch_l', vestRootPivot, [pouchBasePos[0] + L.pouchD * 0.55, pouchBasePos[1], pouchBasePos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    const rHip = torsoSpec.evalOuterSurfaceAt(beltMidY, -Math.PI * 0.48, 0.026 * S);
    addSocket('hip_sheath_r', vestRootPivot, [rHip[0], beltMidY + L.yShift, rHip[2]], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });

    addCollider({
        name: 'col_vest_torso',
        type: 'box',
        parentNode: vestRootPivot,
        center: [0, 0, 0],
        halfExtents: [L.chestRx * 1.18, L.torsoH * 0.52, L.chestRz * 1.24],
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