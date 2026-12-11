// Asset: red_dot_holographic_sight | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical holographic reflex sight with Picatinny QD clamp, armored U-hood, and glowing reticle core.

export const meta = {
    id: 'red_dot_holographic_sight',
    name: 'Red Dot Holographic Sight',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'weapon_optic_attachment', 'energy_core'],
    sceneTags: ['optic', 'sight', 'holographic', 'red_dot', 'tactical', 'scifi_trooper', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_black', options: ['tactical_black', 'flat_dark_earth', 'arctic_white', 'od_green'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        housingLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.50, step: 0.04 },
        hasSunshade: { type: 'boolean', group: 'structure', default: true },
        hasLaserModule: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops EXPS Red Dot', values: { colorway: 'tactical_black', accentColor: '#FF2A3C', housingLength: 0.42, hasSunshade: true, hasLaserModule: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Micro Reflex Sight', values: { colorway: 'tactical_black', accentColor: '#FF2A3C', housingLength: 0.34, hasSunshade: false, hasLaserModule: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Desert Recon Optic Kit', values: { colorway: 'flat_dark_earth', accentColor: '#FF5E1A', housingLength: 0.50, hasSunshade: true, hasLaserModule: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'NVG Ranger Holo', values: { colorway: 'od_green', accentColor: '#00E5FF', housingLength: 0.44, hasSunshade: true, hasLaserModule: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Laser Sight', values: { colorway: 'arctic_white', accentColor: '#39FF14', housingLength: 0.38, hasSunshade: false, hasLaserModule: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_carbine_rifle', 'tactical_suppressor_can', 'tactical_ammo_crate', 'tactical_nvg_goggles'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferPropVfxRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_black', 'flat_dark_earth', 'arctic_white', 'od_green'], 'tactical_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const housingLength = clamp(options.housingLength, 0.34, 0.50, 0.42);
    const hasSunshade = options.hasSunshade !== undefined ? Boolean(options.hasSunshade) : true;
    const hasLaserModule = options.hasLaserModule !== undefined ? Boolean(options.hasLaserModule) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, housingLength, hasSunshade, hasLaserModule, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_black: { body: '#2F353F', trim: '#23272F', metal: '#8E99A8', brass: '#D4A24C', glow: '#FF2A3C' },
        flat_dark_earth: { body: '#9B8263', trim: '#3D352C', metal: '#7D8590', brass: '#D4A24C', glow: '#FF5E1A' },
        arctic_white: { body: '#DCE4EC', trim: '#39414C', metal: '#98A4B3', brass: '#C9A24E', glow: '#39FF14' },
        od_green: { body: '#4C5E48', trim: '#2A3029', metal: '#85909B', brass: '#CFA049', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_black;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyLen: housingLength * S,
        railW: 0.148 * S,
        railH: 0.038 * S,
        chassisW: 0.210 * S,
        chassisH: 0.068 * S,
        hoodW: 0.228 * S,
        hoodH: 0.168 * S,
        hoodWall: 0.024 * S,
        hoodLen: housingLength * 0.64 * S,
        hoodZ: -housingLength * 0.11 * S,
        rBattery: 0.036 * S,
        batteryLen: 0.156 * S,
        rTurret: 0.022 * S,
        rBolt: 0.0085 * S,
        rLaser: 0.024 * S,
        hasSunshade,
        hasLaserModule
    });

    const chassisBaseY = L.railH;
    const chassisTopY = chassisBaseY + L.chassisH;
    const hoodInnerHalfW = L.hoodW * 0.5 - L.hoodWall;
    const hoodInnerTopY = L.hoodH - L.hoodWall;
    const reticleCenterY = chassisTopY + hoodInnerTopY * 0.52;

    const matBody = makeMat('mat_sight_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_sight_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_sight_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_sight_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_sight_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.16,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matReticle = makeMat('mat_sight_reticle', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 2.0 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex, nightEmissiveIntensity: 2.0, nightUseAccent: true
    });

    registerMaterialEffect(matReticle, { pulseHz: 1.2, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_black;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sight_body) matByName.mat_sight_body.color.set(p.body);
        if (matByName.mat_sight_trim) matByName.mat_sight_trim.color.set(p.trim);
        if (matByName.mat_sight_metal) matByName.mat_sight_metal.color.set(p.metal);
        if (matByName.mat_sight_brass) matByName.mat_sight_brass.color.set(p.brass);
        if (matByName.mat_sight_reticle) {
            matByName.mat_sight_reticle.color.set(g);
            setDayEmissive(matByName.mat_sight_reticle, g, 0.85);
            setNightEmissive(matByName.mat_sight_reticle, g, 2.0);
        }
    });

    // 1. Picatinny Rail Clamp Base & Dovetail Jaws
    const railLen = L.bodyLen * 0.86;
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, railLen, 0.007 * S, 2, 2.55));
    const railBase = markNamedPart(makeMesh('sight_rail_base', railBaseGeo, matTrim));
    railBase.position.set(0, L.railH * 0.5, -0.01 * S);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const jawPts = [
        [-0.022 * S, 0], [0.022 * S, 0], [0.028 * S, 0.014 * S],
        [0.018 * S, L.railH * 0.92], [-0.018 * S, L.railH * 0.92], [-0.026 * S, 0.016 * S]
    ];
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jawPts, railLen * 0.82, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }));
        const jaw = makeMesh(`sight_clamp_jaw_${side}`, jawGeo, matMetal);
        jaw.position.set(sgn * (L.railW * 0.5 + 0.006 * S), 0.002 * S, -0.01 * S);
        animGroup.add(jaw);
        jawGeo.dispose();
    }

    for (const [ci, cz] of [[1, -railLen * 0.28], [2, railLen * 0.24]]) {
        const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.railW * 0.62], [L.rBolt * 1.15, -L.railW * 0.62],
            [L.rBolt * 1.15, L.railW * 0.62], [0, L.railW * 0.62]
        ], 10));
        const crossBolt = makeMesh(`sight_rail_crossbolt_${ci}`, boltGeo, matMetal);
        crossBolt.rotation.z = Math.PI * 0.5;
        crossBolt.position.set(0, L.railH * 0.46, cz);
        animGroup.add(crossBolt);
        boltGeo.dispose();
    }

    // 2. Articulated Quick-Detach (QD) Throw Lever (+X flank)
    const qdPivot = markNamedPart(mountPivotAtLocal('qd_lever_pivot', animGroup, [L.railW * 0.5 + 0.018 * S, L.railH * 0.48, railLen * 0.16], {
        role: 'hinge_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-85, 0] }
    }));
    const qdOffset = makeOffsetGroup(qdPivot, 'qd_lever_offset', { rot: [0, -0.08, 0] });
    const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, -0.014 * S], [0.018 * S, -0.014 * S],
        [0.022 * S, 0.014 * S], [-0.016 * S, 0.014 * S]
    ], 0.115 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }));
    const qdLever = makeMesh('sight_qd_lever', leverGeo, matMetal);
    qdLever.position.set(0.010 * S, 0, -0.052 * S);
    qdOffset.add(qdLever);
    leverGeo.dispose();

    const qdTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.024 * S, 0.028 * S, 0.005 * S, 2, 2.4));
    const qdTab = makeMesh('sight_qd_lock_tab', qdTabGeo, matBrass);
    qdTab.position.set(0.016 * S, 0, -0.098 * S);
    qdOffset.add(qdTab);
    qdTabGeo.dispose();

    // 3. Lower Electronics Chassis & Recessed Flank Pockets
    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.bodyLen * 0.94, 0.012 * S, 2, 2.55));
    const chassis = markNamedPart(makeMesh('sight_lower_chassis', chassisGeo, matBody));
    chassis.position.set(0, chassisBaseY + L.chassisH * 0.5 - 0.004 * S, 0);
    animGroup.add(chassis);
    chassisGeo.dispose();

    for (const [side, faceDir, sgn] of [['l', '+x', 1], ['r', '-x', -1]]) {
        const pocketGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.018 * S, L.chassisH * 0.62, L.bodyLen * 0.44, 0.008 * S, 0.009 * S, 0.003 * S, { upAxis: faceDir }));
        const pocket = makeMesh(`sight_chassis_recess_${side}`, pocketGeo, matTrim);
        pocket.position.set(sgn * (L.chassisW * 0.5 - 0.004 * S), chassisBaseY + L.chassisH * 0.48, -0.02 * S);
        animGroup.add(pocket);
        pocketGeo.dispose();
    }

    // 4. Forward Transverse Battery Compartment (+Z)
    const battZ = L.bodyLen * 0.36;
    const battY = chassisTopY + L.rBattery * 0.58;
    const battPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 0.90, L.rBattery * 1.85, L.rBattery * 2.15, 0.014 * S, 2, 2.55));
    const battPod = markNamedPart(makeMesh('sight_battery_pod', battPodGeo, matBody));
    battPod.position.set(0, battY - 0.006 * S, battZ);
    animGroup.add(battPod);
    battPodGeo.dispose();

    const battTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.batteryLen * 0.5], [L.rBattery * 0.88, -L.batteryLen * 0.5],
        [L.rBattery, -L.batteryLen * 0.44], [L.rBattery, L.batteryLen * 0.44],
        [L.rBattery * 0.92, L.batteryLen * 0.5], [0, L.batteryLen * 0.5]
    ], 16));
    const battTube = makeMesh('sight_battery_cylinder', battTubeGeo, matTrim);
    battTube.rotation.z = Math.PI * 0.5;
    battTube.position.set(0, battY + 0.004 * S, battZ + 0.012 * S);
    animGroup.add(battTube);
    battTubeGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBattery * 1.06, 0], [L.rBattery * 1.10, 0.014 * S],
        [L.rBattery * 1.02, 0.028 * S], [L.rBattery * 0.78, 0.032 * S], [0, 0.032 * S]
    ], 14));
    const battCap = markNamedPart(makeMesh('sight_battery_cap', capGeo, matMetal));
    battCap.rotation.z = -Math.PI * 0.5;
    battCap.position.set(L.batteryLen * 0.5 - 0.004 * S, battY + 0.004 * S, battZ + 0.012 * S);
    animGroup.add(battCap);
    capGeo.dispose();

    const tetherGeo = makeTaperedTube([
        [L.batteryLen * 0.5 + 0.016 * S, battY + 0.004 * S, battZ + 0.012 * S],
        [L.batteryLen * 0.5 + 0.030 * S, battY - 0.018 * S, battZ - 0.012 * S],
        [L.chassisW * 0.48, chassisTopY - 0.012 * S, battZ - 0.034 * S]
    ], 0.0045 * S, 10, 6, { profile: 'round' });
    animGroup.add(makeMesh('sight_battery_tether', tetherGeo, matTrim));
    tetherGeo.dispose();

    // 5. Armored Protective U-Hood & Inset Optical Frame
    const hw = L.hoodW * 0.5;
    const iw = hoodInnerHalfW;
    const hoodPts = [
        [-hw, 0], [-iw, 0], [-iw, hoodInnerTopY - 0.014 * S], [-iw + 0.016 * S, hoodInnerTopY],
        [iw - 0.016 * S, hoodInnerTopY], [iw, hoodInnerTopY - 0.014 * S], [iw, 0], [hw, 0],
        [hw, L.hoodH * 0.78], [hw * 0.76, L.hoodH], [-hw * 0.76, L.hoodH], [-hw, L.hoodH * 0.78]
    ];
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.hoodLen, 0.008 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const armorHood = markNamedPart(makeMesh('sight_armor_hood', hoodGeo, matBody));
    armorHood.position.set(0, chassisTopY - 0.010 * S, L.hoodZ);
    animGroup.add(armorHood);
    hoodGeo.dispose();

    const inW = iw - 0.008 * S;
    const inH = hoodInnerTopY - 0.008 * S;
    const innerFramePts = [
        [-iw - 0.004 * S, 0], [-inW, 0], [-inW, inH - 0.010 * S], [-inW + 0.012 * S, inH],
        [inW - 0.012 * S, inH], [inW, inH - 0.010 * S], [inW, 0], [iw + 0.004 * S, 0],
        [iw + 0.004 * S, hoodInnerTopY + 0.004 * S], [-iw - 0.004 * S, hoodInnerTopY + 0.004 * S]
    ];
    const innerFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerFramePts, L.hoodLen * 0.84, 0.004 * S, {
        axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
    }));
    const innerFrame = markNamedPart(makeMesh('sight_inner_frame', innerFrameGeo, matTrim));
    innerFrame.position.set(0, chassisTopY - 0.006 * S, L.hoodZ);
    animGroup.add(innerFrame);
    innerFrameGeo.dispose();

    // Top Hood Recessed Channel & 4 Chunky Torx Mounting Bolts
    const topVentGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.hoodW * 0.56, 0.014 * S, L.hoodLen * 0.52, 0.008 * S, 0.007 * S, 0.003 * S, { upAxis: '+y' }));
    const topVent = makeMesh('sight_hood_top_channel', topVentGeo, matTrim);
    topVent.position.set(0, chassisTopY + L.hoodH - 0.012 * S, L.hoodZ);
    animGroup.add(topVent);
    topVentGeo.dispose();

    const boltCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.008 * S], [L.rBolt * 0.65, 0.011 * S], [0, 0.011 * S]
    ], 8));
    for (const [si, sx] of [['l', 1], ['r', -1]]) {
        for (const [zi, dz] of [['f', L.hoodLen * 0.28], ['b', -L.hoodLen * 0.28]]) {
            const bolt = makeMesh(`sight_hood_bolt_${si}_${zi}`, boltCapGeo, matMetal);
            bolt.rotation.z = -sx * Math.PI * 0.5;
            bolt.position.set(sx * (hw - 0.002 * S), chassisTopY + 0.022 * S, L.hoodZ + dz);
            animGroup.add(bolt);
        }
    }
    boltCapGeo.dispose();

    // 6. Dichroic Optical Lens & Holographic Reticle Core
    const lensGeo = makeRoundedBox(inW * 1.94, inH * 0.90, 0.009 * S, 0.003 * S, 1, 2.2);
    const lensMesh = markNamedPart(makeMesh('sight_optic_glass', lensGeo, matGlass, false));
    lensMesh.position.set(0, reticleCenterY, L.hoodZ + 0.012 * S);
    lensMesh.rotation.x = 0.07;
    animGroup.add(lensMesh);
    lensGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, reticleCenterY, L.hoodZ + 0.004 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const retRingGeo = new THREE.TorusGeometry(0.036 * S, 0.0032 * S, 8, 24);
    corePivot.add(makeMesh('sight_reticle_ring', retRingGeo, matReticle, false));
    retRingGeo.dispose();

    const retDotGeo = new THREE.SphereGeometry(0.0062 * S, 10, 8);
    corePivot.add(makeMesh('sight_reticle_dot', retDotGeo, matReticle, false));
    retDotGeo.dispose();

    const tickGeo = makeRoundedBox(0.0042 * S, 0.014 * S, 0.0036 * S, 0.0012 * S, 1, 2.2);
    for (const [ti, tx, ty, rz] of [
        ['n', 0, 0.038 * S, 0],
        ['s', 0, -0.038 * S, 0],
        ['e', 0.038 * S, 0, Math.PI * 0.5],
        ['w', -0.038 * S, 0, Math.PI * 0.5]
    ]) {
        const tick = makeMesh(`sight_reticle_tick_${ti}`, tickGeo, matReticle, false);
        tick.position.set(tx, ty, 0);
        tick.rotation.z = rz;
        corePivot.add(tick);
    }
    tickGeo.dispose();

    // 7. Windage & Elevation Adjustment Turrets (-X flank)
    const turretGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rTurret * 1.12, 0], [L.rTurret * 1.12, 0.008 * S],
        [L.rTurret, 0.010 * S], [L.rTurret, 0.022 * S], [L.rTurret * 0.84, 0.026 * S], [0, 0.026 * S]
    ], 14));
    const windageTurret = markNamedPart(makeMesh('sight_windage_turret', turretGeo, matMetal));
    windageTurret.rotation.z = Math.PI * 0.5;
    windageTurret.position.set(-hw + 0.004 * S, chassisTopY + 0.056 * S, L.hoodZ - 0.028 * S);
    animGroup.add(windageTurret);

    const elevTurret = markNamedPart(makeMesh('sight_elevation_turret', turretGeo, matBrass));
    elevTurret.rotation.z = Math.PI * 0.5;
    elevTurret.position.set(-hw + 0.004 * S, chassisTopY + 0.056 * S, L.hoodZ + 0.034 * S);
    animGroup.add(elevTurret);
    turretGeo.dispose();

    const dialMat = makeCanvasDecal('mat_sight_turret_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.5);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('1/2 MOA', w * 0.5, h * 0.34, w * 0.65);
        ctx2d.fillText('UP / R', w * 0.5, h * 0.78, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('sight_windage_dial_decal', windageTurret, dialMat, [L.rTurret * 1.48, L.rTurret * 1.48], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('sight_elevation_dial_decal', elevTurret, dialMat, [L.rTurret * 1.48, L.rTurret * 1.48], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 8. Rear Control Panel (-Z Back-3/4 Hero Detail)
    const rearPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 0.84, L.chassisH * 0.88, 0.022 * S, 0.006 * S, 2, 2.4));
    const rearPad = markNamedPart(makeMesh('sight_rear_control_pad', rearPadGeo, matTrim));
    rearPad.position.set(0, chassisBaseY + L.chassisH * 0.50, -L.bodyLen * 0.47);
    animGroup.add(rearPad);
    rearPadGeo.dispose();

    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.2));
    for (const [bi, bx, by, matB] of [
        ['down', -0.044 * S, 0.004 * S, matMetal],
        ['up', 0.044 * S, 0.004 * S, matMetal],
        ['nv', 0, -0.014 * S, matReticle]
    ]) {
        const btn = makeMesh(`sight_rear_btn_${bi}`, btnGeo, matB, bi !== 'nv');
        btn.position.set(bx, chassisBaseY + L.chassisH * 0.50 + by, -L.bodyLen * 0.47 - 0.012 * S);
        animGroup.add(btn);
    }
    btnGeo.dispose();

    const sideDecalMat = makeCanvasDecal('mat_sight_side_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9AA6B5';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E6EDF5';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('HOLO-MK4', 28, 66, w * 0.62);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('CLASS 1 LASER', 28, 108, w * 0.62);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.82, h * 0.5, 32, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.82, h * 0.5, 8, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.25 });
    mountSurfaceDecal('sight_side_telemetry_decal', armorHood, sideDecalMat, [L.hoodLen * 0.72, 0.044 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.018 * S], parent: animGroup
    });

    // 9. Optional Forward Anti-Glare Sunshade Cowl (Structure Knob 1)
    if (L.hasSunshade) {
        const shadeLen = 0.072 * S;
        const shadePts = [
            [-hw * 0.96, 0.012 * S], [-iw - 0.004 * S, 0.012 * S],
            [-iw - 0.004 * S, hoodInnerTopY + 0.002 * S], [iw + 0.004 * S, hoodInnerTopY + 0.002 * S],
            [iw + 0.004 * S, 0.012 * S], [hw * 0.96, 0.012 * S],
            [hw * 0.96, L.hoodH * 0.76], [hw * 0.72, L.hoodH * 0.96],
            [-hw * 0.72, L.hoodH * 0.96], [-hw * 0.96, L.hoodH * 0.76]
        ];
        const shadeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shadePts, shadeLen, 0.005 * S, {
            axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
        }));
        const sunshade = markNamedPart(makeMesh('sight_front_sunshade', shadeGeo, matTrim));
        sunshade.position.set(0, chassisTopY - 0.006 * S, L.hoodZ + L.hoodLen * 0.5 + shadeLen * 0.42);
        animGroup.add(sunshade);
        shadeGeo.dispose();

        const nubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.3));
        for (const [ni, nx] of [['l', 0.056 * S], ['r', -0.056 * S]]) {
            const nub = makeMesh(`sight_backup_lug_${ni}`, nubGeo, matMetal);
            nub.position.set(nx, chassisTopY + L.hoodH - 0.008 * S, L.hoodZ + L.hoodLen * 0.36);
            animGroup.add(nub);
        }
        nubGeo.dispose();
    }

    // 10. Optional Side Micro-Laser / IR Illuminator Pod (Structure Knob 2)
    if (L.hasLaserModule) {
        const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.088 * S, 0.005 * S, 2, 2.4));
        const brk = makeMesh('sight_laser_bracket', brkGeo, matMetal);
        brk.position.set(-L.chassisW * 0.5 - 0.010 * S, chassisBaseY + L.chassisH * 0.52, 0.036 * S);
        animGroup.add(brk);
        brkGeo.dispose();

        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.054 * S, 0.148 * S, 0.010 * S, 2, 2.5));
        const laserPod = markNamedPart(makeMesh('sight_laser_pod', podGeo, matTrim));
        laserPod.position.set(-L.chassisW * 0.5 - 0.044 * S, chassisBaseY + L.chassisH * 0.56, 0.048 * S);
        animGroup.add(laserPod);
        podGeo.dispose();

        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rLaser, 0], [L.rLaser, 0.024 * S], [L.rLaser * 0.72, 0.028 * S], [0, 0.028 * S]
        ], 14));
        const bezel = makeMesh('sight_laser_bezel', bezelGeo, matBrass);
        bezel.rotation.x = Math.PI * 0.5;
        bezel.position.set(-L.chassisW * 0.5 - 0.044 * S, chassisBaseY + L.chassisH * 0.56, 0.048 * S + 0.070 * S);
        animGroup.add(bezel);
        bezelGeo.dispose();

        const emitterGeo = new THREE.SphereGeometry(L.rLaser * 0.52, 10, 8);
        const emitter = makeMesh('sight_laser_emitter', emitterGeo, matReticle, false);
        emitter.position.set(-L.chassisW * 0.5 - 0.044 * S, chassisBaseY + L.chassisH * 0.56, 0.048 * S + 0.094 * S);
        animGroup.add(emitter);
        emitterGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, reticleCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('optic_rail', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'prop_small' });
    addAutoCollider(animGroup, { name: 'col_sight_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}