// Asset: assault_plate_cuirass | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi heavy assault plate cuirass with articulated pauldrons, chest core hatch & dorsal power spine.

export const meta = {
    id: 'assault_plate_cuirass',
    name: 'Assault Plate Cuirass',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_torso', 'articulated_pauldrons', 'openable_core_hatch'],
    sceneTags: ['armor', 'cuirass', 'plate', 'assault', 'wearable', 'tactical', 'scifi_trooper'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_slate', options: ['vanguard_slate', 'crimson_paladin', 'hazard_titan'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasTacticalRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Standard', values: { colorway: 'vanguard_slate', pauldronsTier: 2, fitClearance: 1.0, openAmount: 0.0, hasTacticalRig: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Light Plate', values: { colorway: 'vanguard_slate', pauldronsTier: 1, fitClearance: 0.9, openAmount: 0.0, hasTacticalRig: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Paladin Siege', values: { colorway: 'crimson_paladin', pauldronsTier: 3, fitClearance: 1.1, openAmount: 0.2, hasTacticalRig: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Core Vent', values: { colorway: 'hazard_titan', pauldronsTier: 2, fitClearance: 1.05, openAmount: 0.8, hasTacticalRig: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ceremonial Heavy', values: { colorway: 'crimson_paladin', pauldronsTier: 3, fitClearance: 0.95, openAmount: 0.4, hasTacticalRig: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_assault_helm', 'armored_greaves_set', 'dorsal_jump_pack', 'ballistic_riot_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeCurvedPatch,
        makeTaperedTube, makeLatheProfile, makeFaceted, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        createHumanoidTorsoSpec, makeConformedGarmentShell,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_slate', 'crimson_paladin', 'hazard_titan'], 'vanguard_slate');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const fitClearance = clamp(options.fitClearance, 0.9, 1.15, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasTacticalRig = options.hasTacticalRig !== undefined ? Boolean(options.hasTacticalRig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, fitClearance, openAmount, hasTacticalRig, nightMode, scale: S });

    const PALETTES = {
        vanguard_slate: { plate: '#525964', trim: '#3A414A', hardware: '#B8C4D0', cloth: '#2E333B', leather: '#5A3A22', core: '#00E5FF', decal: '#EEF5FB' },
        crimson_paladin: { plate: '#C93B4B', trim: '#3A414A', hardware: '#D4A24C', cloth: '#3B282E', leather: '#5A3A22', core: '#FF9E2C', decal: '#FFF6E5' },
        hazard_titan: { plate: '#D4A24C', trim: '#3A414A', hardware: '#B8C4D0', cloth: '#2E333B', leather: '#4B3624', core: '#FF3B6B', decal: '#2E333B' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_slate;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance
    });

    const torsoH = 0.56 * S;
    const L = strictLayout({
        S,
        torsoH,
        yOffset: -torsoH * 0.52,
        buildWidth: roleProfile.hostBuildWidth * fitClearance,
        chestRx: 0.195 * S * fitClearance,
        chestRz: 0.145 * S * fitClearance,
        collarHalfW: Math.max(0.115 * S, (clr.collarHalfW || 0.12) * 0.62 * S),
        pauldronX: (0.225 + (pauldronsTier - 1) * 0.012) * S * fitClearance,
        pauldronY: torsoH * 0.84 - torsoH * 0.52,
        pauldronZ: 0.004 * S,
        hatchY: torsoH * 0.63 - torsoH * 0.52,
        hatchW: 0.128 * S,
        hatchH: 0.132 * S,
        backMountY: torsoH * 0.64 - torsoH * 0.52,
        rRivet: 0.0085 * S,
        rCore: 0.038 * S,
        rLens: 0.016 * S,
        pauldronsTier,
        hasTacticalRig: hasTacticalRig ? 1 : 0
    });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        chestRx: L.chestRx,
        chestRz: L.chestRz,
        waistTuck: 0.78,
        hipFlare: 1.05,
        lordosisArch: 0.012 * S
    });

    const matPlate = makeMat('mat_armor_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_armor_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.38, hdrMetalness: 0.72, weathering: 'subtle'
    });
    const matHardware = makeMat('mat_armor_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCloth = makeMat('mat_armor_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_armor_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matGlass = makeMat('mat_armor_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matCore = makeMat('mat_armor_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_cuirass_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.decal;
        ctx.fillStyle = pal.decal;
        ctx.lineWidth = Math.round(w * 0.055);
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.52);
        ctx.lineTo(w * 0.50, h * 0.20);
        ctx.lineTo(w * 0.82, h * 0.52);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.70);
        ctx.lineTo(w * 0.50, h * 0.46);
        ctx.lineTo(w * 0.72, h * 0.70);
        ctx.stroke();
        ctx.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('AP-07', w * 0.5, h * 0.90, w * 0.76);
    }, { size: 512, roughness: 0.42, metalness: 0.12, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_slate;
        if (matByName.mat_armor_plate) matByName.mat_armor_plate.color.set(p.plate);
        if (matByName.mat_armor_trim) matByName.mat_armor_trim.color.set(p.trim);
        if (matByName.mat_armor_hardware) matByName.mat_armor_hardware.color.set(p.hardware);
        if (matByName.mat_armor_cloth) matByName.mat_armor_cloth.color.set(p.cloth);
        if (matByName.mat_armor_leather) matByName.mat_armor_leather.color.set(p.leather);
        if (matByName.mat_armor_core) {
            matByName.mat_armor_core.color.set(p.core);
            setDayEmissive(matByName.mat_armor_core, p.core, 0.28);
            setNightEmissive(matByName.mat_armor_core, p.core, 1.45);
        }
    });

    const torsoHost = makeGroup('cuirass_torso_host');
    torsoHost.position.set(0, L.yOffset, 0);
    animGroup.add(torsoHost);

    // 1. Primary Conformed Cuirass Shells (Under-liner + Main Breast/Back Plate + Waist Fauld)
    const linerMesh = markNamedPart(makeMesh(
        'ballistic_under_liner',
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.03, L.torsoH * 0.94, {
            clearance: 0.008 * S, thickness: 0.015 * S, segY: 14, segA: 24
        }),
        matCloth
    ));
    const mainPlateMesh = markNamedPart(makeMesh(
        'cuirass_main_shell',
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.28, L.torsoH * 0.89, {
            isArmorPlate: true, clearance: 0.024 * S, thickness: 0.026 * S, hemFlare: 0.006 * S, segY: 14, segA: 26
        }),
        matPlate
    ));
    const fauldMesh = markNamedPart(makeMesh(
        'waist_fauld_lamellar',
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.08, L.torsoH * 0.29, {
            isTrimBand: true, clearance: 0.020 * S, thickness: 0.020 * S, hemFlare: 0.015 * S, segY: 8, segA: 24
        }),
        matTrim
    ));
    const waistBeltMesh = markNamedPart(makeMesh(
        'tactical_waist_belt',
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.14, L.torsoH * 0.25, {
            overOuterGarment: true, clearance: 0.010 * S, thickness: 0.014 * S, segY: 6, segA: 24
        }),
        matLeather
    ));
    torsoHost.add(linerMesh, mainPlateMesh, fauldMesh, waistBeltMesh);

    const chestMidOut = torsoSpec.evalOuterAtY(L.torsoH * 0.64, 0.004 * S);
    const waistOut = torsoSpec.evalOuterAtY(L.torsoH * 0.20, 0.004 * S);
    const upperOut = torsoSpec.evalOuterAtY(L.torsoH * 0.86, 0.004 * S);

    // Belt Clasp Buckle (Front Center)
    const beltBuckle = markNamedPart(makeMesh(
        'waist_belt_buckle',
        makeRoundedBox(0.082 * S, 0.068 * S, 0.028 * S, 0.010 * S, 2, 2.4),
        matHardware
    ));
    beltBuckle.position.set(0, L.torsoH * 0.195, waistOut.cz + waistOut.rz + 0.006 * S);
    const beltBucklePin = makeMesh(
        'waist_belt_buckle_pin',
        makeRoundedBox(0.042 * S, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.3),
        matTrim
    );
    beltBucklePin.position.set(0, L.torsoH * 0.195, waistOut.cz + waistOut.rz + 0.018 * S);
    torsoHost.add(beltBuckle, beltBucklePin);

    // 2. Sculpted Pectoral Assault Plates (Left & Right) + High Armored Gorget
    const chestZFront = chestMidOut.cz + chestMidOut.rz;
    const chestZBack = chestMidOut.cz - chestMidOut.rz;

    let pecPlateL = null;
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const pecPlate = markNamedPart(makeMesh(
            `pectoral_plate_${tag}`,
            makeRoundedBox(0.118 * S, 0.148 * S, 0.036 * S, 0.014 * S, 2, 2.4, 1.12),
            matPlate
        ));
        pecPlate.position.set(sgn * 0.114 * S, L.torsoH * 0.65, chestZFront - 0.008 * S);
        pecPlate.rotation.set(-0.08, sgn * 0.26, -sgn * 0.06);
        torsoHost.add(pecPlate);
        if (idx === 0) pecPlateL = pecPlate;

        // Collarbone reinforce strap connecting front pectoral to backplate over shoulder
        const shStrap = makeMesh(
            `shoulder_yoke_strap_${tag}`,
            makeTaperedTube([
                [sgn * 0.118 * S, L.torsoH * 0.78, chestZFront - 0.016 * S],
                [sgn * 0.132 * S, L.torsoH * 0.945, upperOut.cz + 0.010 * S],
                [sgn * 0.118 * S, L.torsoH * 0.80, chestZBack + 0.018 * S]
            ], [0.024 * S, 0.026 * S, 0.024 * S], 14, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] }),
            matTrim
        );
        torsoHost.add(shStrap);

        // Side rib cinch straps & buckles locking front to back
        for (const [sIdx, yFrac] of [0.36, 0.48].entries()) {
            const sSlice = torsoSpec.evalOuterAtY(L.torsoH * yFrac, 0.002 * S);
            const strapMesh = makeMesh(
                `flank_cinch_strap_${tag}_${sIdx + 1}`,
                makeTaperedTube([
                    [sgn * (sSlice.rx * 0.82), L.torsoH * yFrac, sSlice.cz + sSlice.rz * 0.62],
                    [sgn * (sSlice.rx + 0.008 * S), L.torsoH * yFrac, sSlice.cz],
                    [sgn * (sSlice.rx * 0.82), L.torsoH * yFrac, sSlice.cz - sSlice.rz * 0.62]
                ], 0.014 * S, 10, 6, { profile: 'strap', aspect: 0.45, normalHint: [sgn, 0, 0] }),
                matLeather
            );
            const buckleMesh = makeMesh(
                `flank_buckle_${tag}_${sIdx + 1}`,
                makeRoundedBox(0.018 * S, 0.032 * S, 0.034 * S, 0.005 * S, 2, 2.3),
                matHardware
            );
            buckleMesh.position.set(sgn * (sSlice.rx + 0.010 * S), L.torsoH * yFrac, sSlice.cz + 0.012 * S);
            torsoHost.add(strapMesh, buckleMesh);
        }

        // Chunky vinyl rivets on pectoral corners
        for (const [rIdx, ry] of [0.71, 0.59].entries()) {
            const rivet = makeMesh(
                `pec_rivet_${tag}_${rIdx + 1}`,
                new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.012 * S, 8),
                matHardware
            );
            rivet.rotation.x = Math.PI * 0.5;
            rivet.position.set(sgn * 0.148 * S, L.torsoH * ry, chestZFront + 0.004 * S);
            torsoHost.add(rivet);
        }
    }

    // Mount crisp squad stencil decal on left pectoral plate
    if (pecPlateL) {
        mountSurfaceDecal('cuirass_squad_decal', pecPlateL, matBadgeDecal, [0.072 * S, 0.072 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // High Armored Gorget Collar (Front + Rear Arch clearing neck)
    const gorgetFront = markNamedPart(makeMesh(
        'gorget_collar_front',
        makeCurvedPatch(L.collarHalfW * 1.75, 0.078 * S, 0.022 * S, 4.2 / S, 0.35 / S, { segX: 12, segY: 4 }),
        matPlate
    ));
    gorgetFront.position.set(0, L.torsoH * 0.905, upperOut.cz + upperOut.rz * 0.88);
    gorgetFront.rotation.x = 0.22;

    const gorgetRear = markNamedPart(makeMesh(
        'gorget_collar_rear',
        makeCurvedPatch(L.collarHalfW * 1.85, 0.095 * S, 0.022 * S, -3.8 / S, 0.25 / S, { segX: 12, segY: 4 }),
        matTrim
    ));
    gorgetRear.position.set(0, L.torsoH * 0.92, upperOut.cz - upperOut.rz * 0.86);
    gorgetRear.rotation.x = -0.18;
    torsoHost.add(gorgetFront, gorgetRear);

    // 3. Recessed Chest Reactor Bay + Hinged Assault Hatch (`lid_pivot`) + Spinning Energy Core (`core_pivot`)
    const chestBayHost = makeMesh(
        'chest_core_bay',
        makeRecessedPanel(L.hatchW, L.hatchH, 0.044 * S, 0.018 * S, 0.024 * S, 0.008 * S, { face: '+z' }),
        matTrim
    );
    chestBayHost.position.set(0, L.torsoH * 0.63, chestZFront + 0.006 * S);
    torsoHost.add(chestBayHost);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.hatchY, chestZFront + 0.012 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = makeMesh('chest_reactor_core', makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), matCore, false);
    coreGem.scale.set(1.0, 1.0, 0.55);
    const coreRing = makeMesh(
        'chest_core_bezel',
        makeLatheProfile([
            [L.rCore * 0.72, -0.008 * S], [L.rCore * 1.18, -0.008 * S],
            [L.rCore * 1.24, 0.006 * S], [L.rCore * 0.80, 0.008 * S], [L.rCore * 0.72, -0.008 * S]
        ], 12),
        matHardware
    );
    coreRing.rotation.x = Math.PI * 0.5;
    const coreLens = makeMesh(
        'chest_core_lens',
        new THREE.CylinderGeometry(L.rCore * 0.92, L.rCore * 0.92, 0.008 * S, 12),
        matGlass, false
    );
    coreLens.rotation.x = Math.PI * 0.5;
    coreLens.position.z = 0.012 * S;
    corePivot.add(coreGem, coreRing, coreLens);

    // Hinged Armored Chest Hatch (`lid_pivot` at upper hinge rim, `-X` swings upward)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hatchY + L.hatchH * 0.44, chestZFront + 0.028 * S], {
        role: 'chest_hatch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });
    const hatchPlate = markNamedPart(makeMesh(
        'chest_hatch_plate',
        makeRoundedBox(L.hatchW * 0.86, L.hatchH * 0.84, 0.020 * S, 0.008 * S, 2, 2.3),
        matPlate
    ));
    hatchPlate.position.set(0, -L.hatchH * 0.44, 0.008 * S);
    const hatchCrest = makeMesh(
        'chest_hatch_chevron',
        makeRoundedBox(L.hatchW * 0.52, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.3),
        matHardware
    );
    hatchCrest.position.set(0, -L.hatchH * 0.44, 0.018 * S);
    const hatchHingeBar = makeMesh(
        'chest_hatch_hinge',
        new THREE.CylinderGeometry(0.009 * S, 0.009 * S, L.hatchW * 0.58, 8),
        matHardware
    );
    hatchHingeBar.rotation.z = Math.PI * 0.5;
    lidOffset.add(hatchPlate, hatchCrest, hatchHingeBar);

    // 4. Articulated Heavy Pauldrons (`pauldron_l_pivot` on +X, `pauldron_r_pivot` on -X)
    const pauldronPivots = {};
    const pauldronOffsets = {};
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const pPivot = markNamedPart(mountPivotAtLocal(`pauldron_${tag}_pivot`, animGroup, [sgn * L.pauldronX, L.pauldronY, L.pauldronZ], {
            role: 'shoulder_pauldron', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: idx === 0 ? { z: [-10, 45] } : { z: [-45, 10] },
            defaultOpenRatio: openAmount * 0.5
        }));
        pauldronPivots[tag] = pPivot;

        const liftRad = sgn * (0.12 + openAmount * 0.36);
        const pOffset = makeOffsetGroup(pPivot, `pauldron_${tag}_offset`, { rot: [0, 0, liftRad] });
        pauldronOffsets[tag] = pOffset;

        // Hinge knuckle bridging pauldron cleanly into upper cuirass
        const hingeKnuckle = makeMesh(
            `pauldron_hinge_${tag}`,
            makeRoundedBox(0.056 * S, 0.044 * S, 0.054 * S, 0.012 * S, 2, 2.4),
            matHardware
        );
        hingeKnuckle.position.set(-sgn * 0.018 * S, -0.006 * S, 0);
        pOffset.add(hingeKnuckle);

        // Tier 1 Base Pauldron Dome
        const capW = (0.155 + (pauldronsTier - 1) * 0.028) * S;
        const capD = (0.178 + (pauldronsTier - 1) * 0.022) * S;
        const pMain = markNamedPart(makeMesh(
            `pauldron_cap_${tag}`,
            makeRoundedBox(capW, 0.088 * S, capD, 0.026 * S, 2, 2.5, 0.84),
            matPlate
        ));
        pMain.position.set(sgn * (capW * 0.36), -0.022 * S, 0);
        pMain.rotation.z = -sgn * 0.42;
        pOffset.add(pMain);

        // Trim rim lip
        const pTrim = makeMesh(
            `pauldron_trim_${tag}`,
            makeRoundedBox(capW * 1.04, 0.024 * S, capD * 1.04, 0.009 * S, 2, 2.3),
            matTrim
        );
        pTrim.position.set(sgn * (capW * 0.44), -0.062 * S, 0);
        pTrim.rotation.z = -sgn * 0.46;
        pOffset.add(pTrim);

        // Tier 2+ Layered Lower Lame + Ridge
        if (pauldronsTier >= 2) {
            const pLame = makeMesh(
                `pauldron_lame_${tag}`,
                makeRoundedBox(capW * 0.86, 0.054 * S, capD * 0.90, 0.016 * S, 2, 2.4),
                matPlate
            );
            pLame.position.set(sgn * (capW * 0.52), -0.095 * S, 0);
            pLame.rotation.z = -sgn * 0.62;

            const pRidge = makeMesh(
                `pauldron_ridge_${tag}`,
                makeRoundedBox(capW * 0.72, 0.028 * S, 0.036 * S, 0.009 * S, 2, 2.3),
                matHardware
            );
            pRidge.position.set(sgn * (capW * 0.30), 0.024 * S, 0);
            pRidge.rotation.z = -sgn * 0.32;
            pOffset.add(pLame, pRidge);
        }

        // Tier 3 Heavy Siege Blast-Guard Flange
        if (pauldronsTier >= 3) {
            const flangePts = [
                [-0.075 * S, 0], [0.075 * S, 0], [0.052 * S, 0.095 * S], [-0.052 * S, 0.095 * S]
            ];
            const pFlange = makeMesh(
                `pauldron_blast_flange_${tag}`,
                makeBeveledExtrude(flangePts, 0.022 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.012 * S }),
                matPlate
            );
            pFlange.position.set(sgn * 0.026 * S, 0.024 * S, 0);
            pFlange.rotation.z = -sgn * 0.16;
            pOffset.add(pFlange);
        }

        addCollider({
            name: `col_pauldron_${tag}`, type: 'box', parentNode: pPivot,
            center: [sgn * capW * 0.36, -0.04 * S, 0],
            halfExtents: [capW * 0.55, 0.09 * S, capD * 0.54], layer: 'equipment'
        });
    }

    // 5. Back-3/4 Polish: Dorsal Power Spine, Exhaust Louvers & Braided Conduits
    const dorsalPack = markNamedPart(makeMesh(
        'dorsal_power_pack',
        makeRecessedPanel(0.185 * S, 0.215 * S, 0.068 * S, 0.022 * S, 0.020 * S, 0.014 * S, { face: '-z' }),
        matTrim
    ));
    dorsalPack.position.set(0, L.torsoH * 0.65, chestZBack - 0.026 * S);
    torsoHost.add(dorsalPack);

    const dorsalCap = makeMesh(
        'dorsal_pack_cap',
        makeRoundedBox(0.165 * S, 0.048 * S, 0.062 * S, 0.014 * S, 2, 2.4),
        matPlate
    );
    dorsalCap.position.set(0, L.torsoH * 0.77, chestZBack - 0.022 * S);

    const dorsalVentStrip = makeMesh(
        'dorsal_status_led',
        makeRoundedBox(0.088 * S, 0.016 * S, 0.012 * S, 0.004 * S, 2, 2.2),
        matCore, false
    );
    dorsalVentStrip.position.set(0, L.torsoH * 0.65, chestZBack - 0.046 * S);
    torsoHost.add(dorsalCap, dorsalVentStrip);

    // Articulated Dorsal Spine Vertebrae Plates (descending below dorsal pack)
    for (let i = 0; i < 4; i++) {
        const yFrac = 0.44 - i * 0.075;
        const bSlice = torsoSpec.evalOuterAtY(L.torsoH * yFrac, 0.004 * S);
        const vPlate = makeMesh(
            `dorsal_spine_plate_${i + 1}`,
            makeRoundedBox((0.092 - i * 0.008) * S, 0.044 * S, 0.028 * S, 0.009 * S, 2, 2.4),
            i % 2 === 0 ? matPlate : matHardware
        );
        vPlate.position.set(0, L.torsoH * yFrac, bSlice.cz - bSlice.rz - 0.006 * S);
        vPlate.rotation.x = 0.14;
        torsoHost.add(vPlate);
    }

    // Twin Dorsal Exhaust Nozzles & Conduit Hoses
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const nozzle = makeMesh(
            `dorsal_vent_nozzle_${tag}`,
            makeLatheProfile([
                [0, 0], [0.026 * S, 0], [0.022 * S, 0.036 * S], [0.016 * S, 0.044 * S], [0, 0.044 * S]
            ], 10),
            matHardware
        );
        nozzle.position.set(sgn * 0.064 * S, L.torsoH * 0.56, chestZBack - 0.044 * S);
        nozzle.rotation.set(-Math.PI * 0.62, 0, sgn * 0.18);
        torsoHost.add(nozzle);

        const conduit = makeMesh(
            `dorsal_conduit_${tag}`,
            makeTaperedTube([
                [sgn * 0.078 * S, L.torsoH * 0.72, chestZBack - 0.028 * S],
                [sgn * 0.125 * S, L.torsoH * 0.64, chestZBack - 0.010 * S],
                [sgn * 0.115 * S, L.torsoH * 0.50, chestZBack + 0.010 * S]
            ], 0.011 * S, 10, 6),
            matTrim
        );
        torsoHost.add(conduit);
    }

    // 6. Structure-Knob Toggleable Asymmetric Tactical Rig (Pouches, Comms Beacon & Hip Tassets)
    if (hasTacticalRig) {
        // Right-front (-X) Twin Mag Pouches on Waist/Rib
        for (let p = 0; p < 2; p++) {
            const pX = (-0.095 - p * 0.056) * S;
            const pouch = markNamedPart(makeMesh(
                `tactical_mag_pouch_${p + 1}`,
                makeRoundedBox(0.048 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.3),
                matLeather
            ));
            pouch.position.set(pX, L.torsoH * 0.28, waistOut.cz + waistOut.rz + 0.008 * S - p * 0.014 * S);
            pouch.rotation.y = -0.24 - p * 0.22;

            const pFlap = makeMesh(
                `tactical_pouch_clasp_${p + 1}`,
                makeRoundedBox(0.020 * S, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.2),
                matHardware
            );
            pFlap.position.set(pX, L.torsoH * 0.30, waistOut.cz + waistOut.rz + 0.026 * S - p * 0.014 * S);
            pFlap.rotation.y = -0.24 - p * 0.22;
            torsoHost.add(pouch, pFlap);
        }

        // Left-shoulder (+X) Asymmetric Tactical Comms Beacon & Short Antenna
        const commsPod = markNamedPart(makeMesh(
            'shoulder_comms_pod',
            makeRoundedBox(0.052 * S, 0.068 * S, 0.054 * S, 0.012 * S, 2, 2.4),
            matTrim
        ));
        commsPod.position.set(0.132 * S, L.torsoH * 0.96, upperOut.cz + 0.018 * S);
        const commsLens = makeMesh(
            'shoulder_comms_lens',
            new THREE.CylinderGeometry(L.rLens, L.rLens, 0.012 * S, 10),
            matCore, false
        );
        commsLens.rotation.x = Math.PI * 0.5;
        commsLens.position.set(0.132 * S, L.torsoH * 0.96, upperOut.cz + 0.044 * S);
        const commsWhip = makeStrutBetween(
            'shoulder_comms_antenna',
            [0.146 * S, L.torsoH * 0.98, upperOut.cz - 0.004 * S],
            [0.162 * S, L.torsoH * 1.15, upperOut.cz - 0.036 * S],
            [0.007 * S, 0.003 * S],
            matHardware,
            { embedA: 0.016 * S, embedB: 0, parent: torsoHost }
        );
        torsoHost.add(commsPod, commsLens, commsWhip);

        // Front-Left & Front-Right Armored Hip Tassets hanging below belt
        for (const [idx, sgn] of [1, -1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const tasset = markNamedPart(makeMesh(
                `hip_tasset_plate_${tag}`,
                makeRoundedBox(0.118 * S, 0.132 * S, 0.026 * S, 0.010 * S, 2, 2.4, 0.86),
                matPlate
            ));
            tasset.position.set(sgn * 0.138 * S, L.torsoH * 0.04, waistOut.cz + waistOut.rz * 0.68);
            tasset.rotation.set(-0.14, sgn * 0.52, -sgn * 0.12);

            const tStrap = makeStrutBetween(
                `hip_tasset_strap_${tag}`,
                [sgn * 0.132 * S, L.torsoH * 0.16, waistOut.cz + waistOut.rz * 0.72],
                [sgn * 0.138 * S, L.torsoH * 0.09, waistOut.cz + waistOut.rz * 0.70],
                0.012 * S,
                matLeather,
                { embedA: 0.014 * S, embedB: 0.014 * S, parent: torsoHost }
            );
            torsoHost.add(tasset, tStrap);
        }
    }

    // 7. Standard Blind-Plug Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('back_mount', animGroup, [0, L.backMountY, chestZBack - 0.056 * S], [0, Math.PI, 0], {
        accepts: ['backpack', 'wings', 'cape_gear', 'ammo_quiver']
    });
    addSocket('shoulder_mount_r', pauldronOffsets.r, [-0.075 * S, 0.036 * S, 0], [0, 0, 0], {
        accepts: ['weapon_ranged', 'prop_small']
    });
    addSocket('belt_pouch_l', animGroup, [waistOut.rx + 0.022 * S, L.torsoH * 0.20 + L.yOffset, waistOut.cz + 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addCollider({
        name: 'col_cuirass_torso', type: 'box', parentNode: animGroup,
        center: [0, 0.02 * S, 0],
        halfExtents: [L.chestRx + 0.048 * S, L.torsoH * 0.50, L.chestRz + 0.056 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_dorsal_pack', type: 'box', parentNode: animGroup,
        center: [0, L.backMountY, chestZBack - 0.030 * S],
        halfExtents: [0.105 * S, 0.125 * S, 0.045 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}