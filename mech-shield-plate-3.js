// Asset: mech_shield_plate | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Role: Heavy Sci-Fi Mech Shield Plate (grip-center at [0,0,0], shield face +Z)

export const meta = {
    id: 'mech_shield_plate',
    name: 'Mech Shield Plate',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'energy_core', 'deployable_cover'],
    sceneTags: ['weapon', 'shield', 'mech', 'scifi', 'armor', 'plate', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 1.08, min: 0.84, max: 1.32, step: 0.08 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.78, step: 0.06 },
        hasSideWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aegis Heavy Plate', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.08, shieldWidth: 0.62, hasSideWings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Buckler Plate', values: { rarity: 'rare', accentColor: '', shieldHeight: 0.84, shieldWidth: 0.48, hasSideWings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Bastion Wall', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.32, shieldWidth: 0.78, hasSideWings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Reactor', values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 1.16, shieldWidth: 0.62, hasSideWings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Siege Breacher Slab', values: { rarity: 'epic', accentColor: '#FF9E2C', shieldHeight: 0.96, shieldWidth: 0.74, hasSideWings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mech_assault_rifle', 'heavy_mech_walker', 'tactical_ammo_crate', 'mech_jetpack_thruster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.84, 1.32, 1.08);
    const shieldWidth = clamp(options.shieldWidth, 0.48, 0.78, 0.62);
    const hasSideWings = options.hasSideWings !== undefined ? Boolean(options.hasSideWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, shieldWidth, hasSideWings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, roleHint: 'scifi_trooper' });

    const PALETTES = {
        rare: { armor: '#4A6B8A', trim: '#B8C4D0', frame: '#2E3440', steel: '#9AA8B8', rubber: '#262A30', strap: '#4A3A2E', glass: '#7BD8F8', glow: '#2F81F7' },
        epic: { armor: '#4B4468', trim: '#D0B472', frame: '#242730', steel: '#A8B4C4', rubber: '#22242A', strap: '#3E2E38', glass: '#8BE4FF', glow: '#00E5FF' },
        legendary: { armor: '#D8DEE6', trim: '#D4A24C', frame: '#2C323C', steel: '#B8C4D0', rubber: '#262A30', strap: '#523824', glass: '#8FD3F4', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hTotal = shieldHeight * S;
    const wTotal = shieldWidth * S;
    const halfH = hTotal * 0.5;
    const halfW = wTotal * 0.5;
    const zFrameCenter = 0.105 * S;
    const frameDepth = 0.058 * S;
    const zFrameBack = zFrameCenter - frameDepth * 0.5;
    const zFrameFront = zFrameCenter + frameDepth * 0.5;
    const coreY = 0.04 * S;
    const coreBayDepth = 0.052 * S;
    const coreFrontZ = zFrameFront + 0.036 * S + coreBayDepth;

    const L = strictLayout({
        S, hTotal, wTotal, halfH, halfW,
        zFrameCenter, frameDepth, zFrameBack, zFrameFront,
        gripLen: 0.24 * S, rGrip: 0.024 * S,
        browY: halfH * 0.54, browH: hTotal * 0.26, browW: wTotal * 0.80, browD: 0.048 * S,
        chestY: coreY, chestH: hTotal * 0.36, chestW: wTotal * 0.84, chestD: 0.056 * S,
        chinY: -halfH * 0.56, chinH: hTotal * 0.28, chinW: wTotal * 0.66, chinD: 0.046 * S,
        coreY, coreBayDepth, coreFrontZ, rCore: 0.048 * S,
        wingW: 0.165 * S, wingH: hTotal * 0.54, wingD: 0.042 * S, wingHingeX: halfW * 0.90, wingY: 0.02 * S,
        rBolt: 0.013 * S, rCell: 0.046 * S, rCable: 0.012 * S,
        hasSideWings
    });

    const matArmor = makeMat('mat_shd_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.42, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_shd_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matFrame = makeMat('mat_shd_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82
    });
    const matSteel = makeMat('mat_shd_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_shd_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matStrap = makeMat('mat_shd_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matGlass = makeMat('mat_shd_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matCore = makeMat('mat_shd_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shd_armor) matByName.mat_shd_armor.color.set(p.armor);
        if (matByName.mat_shd_trim) matByName.mat_shd_trim.color.set(p.trim);
        if (matByName.mat_shd_frame) matByName.mat_shd_frame.color.set(p.frame);
        if (matByName.mat_shd_steel) matByName.mat_shd_steel.color.set(p.steel);
        if (matByName.mat_shd_glass) matByName.mat_shd_glass.color.set(p.glass);
        if (matByName.mat_shd_core) {
            matByName.mat_shd_core.color.set(g);
            setDayEmissive(matByName.mat_shd_core, g, 0.38);
            setNightEmissive(matByName.mat_shd_core, g, 1.55);
        }
    });

    // 1. Primary Structural Backing Frame (+Z shield face)
    const framePts = [
        [-L.halfW * 0.74, L.halfH],
        [L.halfW * 0.74, L.halfH],
        [L.halfW, L.halfH * 0.64],
        [L.halfW * 0.96, -L.halfH * 0.36],
        [L.halfW * 0.58, -L.halfH * 0.94],
        [0, -L.halfH],
        [-L.halfW * 0.58, -L.halfH * 0.94],
        [-L.halfW * 0.96, -L.halfH * 0.36],
        [-L.halfW, L.halfH * 0.64]
    ];
    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(framePts, L.frameDepth, 0.012 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
    }), 0.14);
    const frameMesh = markNamedPart(makeMesh('shield_inner_frame', frameGeo, matFrame));
    frameMesh.position.set(0, 0, L.zFrameCenter);
    animGroup.add(frameMesh);
    frameGeo.dispose();

    // Perimeter Chamfered Bumper Collar (stepped proud in Z, slightly inset in XY)
    const rimPts = [
        [-L.halfW * 0.68, L.halfH * 0.94],
        [L.halfW * 0.68, L.halfH * 0.94],
        [L.halfW * 0.92, L.halfH * 0.60],
        [L.halfW * 0.88, -L.halfH * 0.34],
        [L.halfW * 0.52, -L.halfH * 0.88],
        [0, -L.halfH * 0.93],
        [-L.halfW * 0.52, -L.halfH * 0.88],
        [-L.halfW * 0.88, -L.halfH * 0.34],
        [-L.halfW * 0.92, L.halfH * 0.60]
    ];
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimPts, 0.036 * S, 0.010 * S, {
        axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    }), 0.15);
    const rimMesh = markNamedPart(makeMesh('shield_armor_rim', rimGeo, matTrim));
    rimMesh.position.set(0, 0, L.zFrameFront + 0.004 * S);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // 2. Layered Front Reactive Armor Plates (+Z)
    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.browW, L.browH, L.browD, 0.016 * S, 2, 2.55, 0.92), 0.14);
    const browPlate = markNamedPart(makeMesh('shield_brow_plate', browGeo, matArmor));
    browPlate.position.set(0, L.browY, L.zFrameFront + 0.024 * S);
    animGroup.add(browPlate);
    browGeo.dispose();

    // Armored Viewport Recess + Tinted Ballistic Glass on Brow Plate
    const viewW = L.browW * 0.62;
    const viewH = L.browH * 0.42;
    const viewD = 0.030 * S;
    const viewGeo = bakeConvexEdgeHighlight(makeRecessedPanel(viewW, viewH, viewD, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }), 0.12);
    const viewFrame = markNamedPart(makeMesh('shield_viewport_frame', viewGeo, matFrame));
    viewFrame.position.set(0, L.browY + 0.012 * S, L.zFrameFront + 0.048 * S);
    animGroup.add(viewFrame);
    viewGeo.dispose();

    const glassGeo = makeRoundedBox(viewW - 0.048 * S, viewH - 0.048 * S, 0.010 * S, 0.004 * S, 1, 2.4);
    const viewGlass = makeMesh('shield_viewport_glass', glassGeo, matGlass, false);
    viewGlass.position.set(0, L.browY + 0.012 * S, L.zFrameFront + 0.056 * S);
    animGroup.add(viewGlass);
    glassGeo.dispose();

    // Central Heavy Reactive Chestplate
    const chestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chestW, L.chestH, L.chestD, 0.018 * S, 2, 2.55), 0.15);
    const chestPlate = markNamedPart(makeMesh('shield_chest_plate', chestGeo, matArmor));
    chestPlate.position.set(0, L.chestY, L.zFrameFront + 0.032 * S);
    animGroup.add(chestPlate);
    chestGeo.dispose();

    // Lower Sloped Knee-Guard / Ramming Chin Plate
    const chinPts = [
        [-L.chinW * 0.50, L.chinH * 0.50],
        [L.chinW * 0.50, L.chinH * 0.50],
        [L.chinW * 0.40, -L.chinH * 0.34],
        [0, -L.chinH * 0.54],
        [-L.chinW * 0.40, -L.chinH * 0.34]
    ];
    const chinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chinPts, L.chinD, 0.012 * S, {
        axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
    }), 0.14);
    const chinPlate = markNamedPart(makeMesh('shield_chin_plate', chinGeo, matArmor));
    chinPlate.position.set(0, L.chinY, L.zFrameFront + 0.024 * S);
    animGroup.add(chinPlate);
    chinGeo.dispose();

    // Twin Heavy Lower Grounding Cleats / Pile-Bunker Spikes
    const spikePts = [[0, 0], [0.036 * S, 0.015 * S], [0.026 * S, 0.085 * S], [0.010 * S, 0.115 * S], [0, 0.122 * S]];
    const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile(spikePts, 8), 0.15);
    for (const [i, sx] of [-1, 1].entries()) {
        const cleat = makeMesh(`shield_ground_cleat_${i === 0 ? 'r' : 'l'}`, spikeGeo, matSteel);
        cleat.position.set(sx * L.halfW * 0.34, -L.halfH + 0.024 * S, L.zFrameCenter + 0.010 * S);
        cleat.rotation.x = Math.PI;
        animGroup.add(cleat);
    }
    spikeGeo.dispose();

    // 3. Recessed Energy Core Bay + Spinning core_pivot + Cage Struts
    const bayW = 0.21 * S;
    const bayH = 0.21 * S;
    const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(bayW, bayH, L.coreBayDepth, 0.028 * S, 0.030 * S, 0.008 * S, { upAxis: '+z' }), 0.14);
    const coreBay = markNamedPart(makeMesh('shield_core_bay', bayGeo, matFrame));
    coreBay.position.set(0, L.coreY, L.zFrameFront + 0.036 * S + L.coreBayDepth * 0.5);
    animGroup.add(coreBay);
    bayGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreFrontZ - 0.008 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.12);
    const coreMesh = makeMesh('shield_energy_core', coreGeo, matCore, false);
    coreMesh.scale.set(1.0, 1.0, 0.65);
    corePivot.add(coreMesh);
    coreGeo.dispose();

    // 4 Diagonal Protective Core Cage Struts
    for (const [i, [sx, sy]] of [[-1, 1], [1, 1], [-1, -1], [1, -1]].entries()) {
        makeStrutBetween(
            `core_cage_strut_${i}`,
            [sx * bayW * 0.42, L.coreY + sy * bayH * 0.42, L.coreFrontZ - 0.012 * S],
            [sx * bayW * 0.20, L.coreY + sy * bayH * 0.20, L.coreFrontZ + 0.018 * S],
            0.010 * S, matTrim, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // Top Armored Lifting Lug + Asymmetric Left-Side Sensor Pod & Comms Mast
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.044 * S, 0.056 * S, 0.010 * S, 2, 2.5));
    const topLug = markNamedPart(makeMesh('shield_top_lug', lugGeo, matTrim));
    topLug.position.set(0, L.halfH + 0.010 * S, L.zFrameCenter);
    animGroup.add(topLug);
    lugGeo.dispose();

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, 0.072 * S, 0.014 * S, 2, 2.5));
    const sensorPod = markNamedPart(makeMesh('shield_sensor_pod', podGeo, matFrame));
    sensorPod.position.set(L.halfW * 0.64, L.halfH - 0.012 * S, L.zFrameCenter + 0.014 * S);
    animGroup.add(sensorPod);
    podGeo.dispose();

    const lensGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.018 * S], [0, 0.022 * S]], 12);
    const sensorLens = makeMesh('shield_sensor_lens', lensGeo, matCore, false);
    sensorLens.position.set(L.halfW * 0.64, L.halfH - 0.010 * S, L.zFrameCenter + 0.046 * S);
    sensorLens.rotation.x = Math.PI * 0.5;
    animGroup.add(sensorLens);
    lensGeo.dispose();

    const mastPts = [[0, 0], [0.010 * S, 0], [0.008 * S, 0.14 * S], [0.005 * S, 0.17 * S], [0, 0.175 * S]];
    const mastGeo = makeLatheProfile(mastPts, 8);
    const sensorMast = makeMesh('shield_comms_mast', mastGeo, matSteel);
    sensorMast.position.set(L.halfW * 0.68, L.halfH + 0.024 * S, L.zFrameCenter + 0.006 * S);
    animGroup.add(sensorMast);
    mastGeo.dispose();

    // 4. Optional Articulated Side Blast-Shield Wings (Structure Knob)
    if (L.hasSideWings) {
        const wingPts = [
            [0, L.wingH * 0.46],
            [L.wingW * 0.72, L.wingH * 0.50],
            [L.wingW, L.wingH * 0.24],
            [L.wingW * 0.88, -L.wingH * 0.36],
            [L.wingW * 0.34, -L.wingH * 0.50],
            [0, -L.wingH * 0.44]
        ];
        const wingGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, L.wingD, 0.010 * S, {
            axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
        }), 0.14);
        const wingPtsR = wingPts.map(([x, y]) => [-x, y]).reverse();
        const wingGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPtsR, L.wingD, 0.010 * S, {
            axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
        }), 0.14);
        const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.062 * S, 0.012 * S, 2, 2.5));
        const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingW * 0.66, 0.040 * S, 0.018 * S, 0.006 * S, 1, 2.4));

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, animGroup, [sgn * L.wingHingeX, L.wingY, L.zFrameCenter + 0.012 * S], {
                role: 'blast_wing', order: 'XYZ', axes: ['y'],
                limitsDeg: { y: side === 'l' ? [-25, 35] : [-35, 25] }
            }));
            const wingHost = makeOffsetGroup(pivot, `wing_${side}_offset`, { rot: [0, sgn * 0.24, 0], pos: [0, 0, 0] });

            const plate = makeMesh(`shield_wing_plate_${side}`, side === 'l' ? wingGeoL : wingGeoR, matArmor);
            plate.position.set(0, 0, 0);
            wingHost.add(plate);

            const trimBar = makeMesh(`shield_wing_trim_${side}`, trimBarGeo, matTrim);
            trimBar.position.set(sgn * L.wingW * 0.48, 0, L.wingD * 0.5 + 0.008 * S);
            wingHost.add(trimBar);

            for (const sy of [-0.28, 0.28]) {
                const hinge = makeMesh(`shield_wing_hinge_${side}_${sy > 0 ? 't' : 'b'}`, hingeGeo, matFrame);
                hinge.position.set(sgn * 0.010 * S, sy * L.wingH, -0.006 * S);
                wingHost.add(hinge);
            }
        }
        wingGeoL.dispose();
        wingGeoR.dispose();
        hingeGeo.dispose();
        trimBarGeo.dispose();
    }

    // 5. Oversized Domed Armor Bolts & 512px Mech Stencil Decal
    const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
    const boltCoords = [
        [-L.browW * 0.40, L.browY + L.browH * 0.34, L.zFrameFront + 0.048 * S],
        [L.browW * 0.40, L.browY + L.browH * 0.34, L.zFrameFront + 0.048 * S],
        [-L.chestW * 0.41, L.chestY + L.chestH * 0.38, L.zFrameFront + 0.060 * S],
        [L.chestW * 0.41, L.chestY + L.chestH * 0.38, L.zFrameFront + 0.060 * S],
        [-L.chestW * 0.41, L.chestY - L.chestH * 0.38, L.zFrameFront + 0.060 * S],
        [L.chestW * 0.41, L.chestY - L.chestH * 0.38, L.zFrameFront + 0.060 * S],
        [-L.chinW * 0.34, L.chinY + L.chinH * 0.28, L.zFrameFront + 0.048 * S],
        [L.chinW * 0.34, L.chinY + L.chinH * 0.28, L.zFrameFront + 0.048 * S]
    ];
    for (const [idx, [bx, by, bz]] of boltCoords.entries()) {
        const bolt = makeMesh(`shield_armor_bolt_${idx}`, boltGeo, matSteel);
        bolt.position.set(bx, by, bz);
        bolt.scale.set(1, 1, 0.55);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const stencilMat = makeCanvasDecal('mat_shd_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.frame;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.trim;
        for (let i = 0; i < 6; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(28 + i * 76, h - 84);
            ctx2d.lineTo(66 + i * 76, h - 84);
            ctx2d.lineTo(44 + i * 76, h - 32);
            ctx2d.lineTo(6 + i * 76, h - 32);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = pal.frame;
        ctx2d.font = 'bold 116px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('M-07', w * 0.5, h * 0.44, w * 0.80);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('AEGIS PLATE', w * 0.5, h * 0.66, w * 0.80);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.24 });
    mountSurfaceDecal('shield_chin_stencil', chinPlate, stencilMat, [L.chinW * 0.56, L.chinH * 0.54], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', offsetUV: [0, 0.012 * S], parent: animGroup
    });

    // 6. Detailed Rear Ergonomics (-Z Back Assembly — Zero Blank Slab)
    const gripRes = buildSculptedWeaponGrip({ grip: matRubber, metal: matSteel, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'shield_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Upper & Lower Heavy Grip Stanchions Anchoring Grip [0,0,0] into Inner Frame
    for (const [tag, gy] of [['top', L.gripLen * 0.46], ['bot', -L.gripLen * 0.46]]) {
        makeStrutBetween(
            `grip_stanchion_${tag}`,
            [0, gy, 0],
            [0, gy * 1.18, L.zFrameBack + 0.016 * S],
            [0.018 * S, 0.024 * S], matFrame, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // Protective Knuckle Guard Arch on -Z Side of Grip
    const guardPts = [
        [0, L.gripLen * 0.46, 0.010 * S],
        [0, L.gripLen * 0.34, -0.058 * S],
        [0, -L.gripLen * 0.34, -0.058 * S],
        [0, -L.gripLen * 0.46, 0.010 * S]
    ];
    const guardGeo = makeTaperedTube(guardPts, 0.014 * S, 12, 8, { profile: 'strap', aspect: 0.55 });
    const knuckleGuard = makeMesh('shield_knuckle_guard', guardGeo, matTrim);
    animGroup.add(knuckleGuard);
    guardGeo.dispose();

    // Padded Forearm Shock Cushion & Twin Clamping Straps (-Z)
    const padGeo = makeRoundedBox(0.18 * S, 0.32 * S, 0.040 * S, 0.014 * S, 2, 2.4);
    const armPad = markNamedPart(makeMesh('shield_forearm_pad', padGeo, matRubber));
    armPad.position.set(0, -0.22 * S, L.zFrameBack - 0.010 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.022 * S, 0.006 * S, 1, 2.4));
    for (const [i, sy] of [-0.14 * S, -0.30 * S].entries()) {
        const strapGeo = makeTaperedTube([
            [-0.12 * S, sy, L.zFrameBack + 0.010 * S],
            [-0.10 * S, sy, L.zFrameBack - 0.072 * S],
            [0, sy, L.zFrameBack - 0.095 * S],
            [0.10 * S, sy, L.zFrameBack - 0.072 * S],
            [0.12 * S, sy, L.zFrameBack + 0.010 * S]
        ], 0.022 * S, 14, 8, { profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`shield_arm_strap_${i}`, strapGeo, matStrap));
        strapGeo.dispose();

        const buckle = makeMesh(`shield_strap_buckle_${i}`, buckleGeo, matSteel);
        buckle.position.set(0.088 * S, sy, L.zFrameBack - 0.078 * S);
        buckle.rotation.y = 0.55;
        animGroup.add(buckle);
    }
    buckleGeo.dispose();

    // Rear Upper Power Cell Canister + Twin Conduit Cables Feeding Energy Core
    const cellPts = [[0, -0.09 * S], [L.rCell, -0.085 * S], [L.rCell, 0.085 * S], [0, 0.09 * S]];
    const cellGeo = bakeConvexEdgeHighlight(makeLatheProfile(cellPts, 12), 0.12);
    const powerCell = markNamedPart(makeMesh('shield_rear_power_cell', cellGeo, matSteel));
    powerCell.position.set(0, L.browY * 0.82, L.zFrameBack - 0.034 * S);
    powerCell.rotation.z = Math.PI * 0.5;
    animGroup.add(powerCell);
    cellGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.11 * S, 0.048 * S, 0.012 * S, 2, 2.5));
    const cellCradle = makeMesh('shield_cell_cradle', cradleGeo, matFrame);
    cellCradle.position.set(0, L.browY * 0.82, L.zFrameBack - 0.010 * S);
    animGroup.add(cellCradle);
    cradleGeo.dispose();

    for (const [i, sx] of [-1, 1].entries()) {
        const cableGeo = makeTaperedTube([
            [sx * 0.08 * S, L.browY * 0.82 - 0.03 * S, L.zFrameBack - 0.030 * S],
            [sx * 0.13 * S, L.coreY + 0.10 * S, L.zFrameBack - 0.036 * S],
            [sx * 0.09 * S, L.coreY, L.zFrameBack + 0.012 * S]
        ], L.rCable, 10, 8, { profile: 'round' });
        animGroup.add(makeMesh(`shield_power_cable_${i}`, cableGeo, matRubber));
        cableGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.coreY, L.coreFrontZ + 0.03 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.halfH + 0.032 * S, L.zFrameCenter], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}