// Asset: mech_shield_plate | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky sci-fi mecha reactive-armor shield plate with rear forearm harness & rotary energy core.
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center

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
    affordances: ['equippable_shield', 'energy_core', 'reactive_armor'],
    sceneTags: ['shield', 'mech', 'scifi', 'armor', 'plate', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 1.08, min: 0.84, max: 1.32, step: 0.08 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.64, min: 0.48, max: 0.80, step: 0.04 },
        hasSideWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aegis Heavy Plate', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.08, shieldWidth: 0.64, hasSideWings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Buckler Plate', values: { rarity: 'rare', accentColor: '', shieldHeight: 0.84, shieldWidth: 0.48, hasSideWings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Siege Bulwark', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.32, shieldWidth: 0.80, hasSideWings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Reactor', values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 1.12, shieldWidth: 0.64, hasSideWings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Breacher Slab', values: { rarity: 'epic', accentColor: '#FF9E2C', shieldHeight: 0.96, shieldWidth: 0.72, hasSideWings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mech_plasma_blade', 'scifi_riot_trooper', 'mecha_shoulder_cannon', 'tactical_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.84, 1.32, 1.08);
    const shieldWidth = clamp(options.shieldWidth, 0.48, 0.80, 0.64);
    const hasSideWings = options.hasSideWings !== undefined ? Boolean(options.hasSideWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, shieldWidth, hasSideWings, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper' });

    const PALETTES = {
        rare: { armor: '#B8C4D0', frame: '#3A414A', hardware: '#8A95A5', strap: '#4A3A2E', rubber: '#262B33', glow: '#00E5FF', stripe: '#E8B84B' },
        epic: { armor: '#4F5D75', frame: '#2B303A', hardware: '#C4CCD8', strap: '#3E2F42', rubber: '#22262E', glow: '#A371F7', stripe: '#FF9E2C' },
        legendary: { armor: '#DCE4EC', frame: '#323842', hardware: '#D4A24C', strap: '#5A3A22', rubber: '#242930', glow: '#00E5FF', stripe: '#D4A24C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        halfH: shieldHeight * 0.5 * S,
        halfW: shieldWidth * 0.5 * S,
        frameD: 0.056 * S,
        frameZ: 0.088 * S,
        plateBackZ: 0.060 * S,
        plateFrontZ: 0.116 * S,
        upperPlateZ: 0.128 * S,
        upperPlateD: 0.036 * S,
        lowerPlateZ: 0.130 * S,
        lowerPlateD: 0.038 * S,
        coreZ: 0.164 * S,
        vpY: shieldHeight * 0.25 * S,
        vpW: Math.min(shieldWidth * 0.56, 0.36) * S,
        vpH: 0.105 * S,
        gripHalfH: 0.105 * S,
        rGrip: 0.024 * S,
        rBolt: 0.011 * S,
        rCore: 0.046 * S,
        hasSideWings
    });

    const matArmor = makeMat('mat_shield_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.86,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_shield_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80,
        microTexture: true, microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_shield_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_shield_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matStrap = makeMat('mat_shield_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.74, metalness: 0.04,
        microTexture: true, microKind: 'leather'
    });
    const matGlass = makeMat('mat_shield_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.58, depthWrite: false
    });
    const matCore = makeMat('mat_shield_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_armor) matByName.mat_shield_armor.color.set(p.armor);
        if (matByName.mat_shield_frame) matByName.mat_shield_frame.color.set(p.frame);
        if (matByName.mat_shield_hardware) matByName.mat_shield_hardware.color.set(p.hardware);
        if (matByName.mat_shield_strap) matByName.mat_shield_strap.color.set(p.strap);
        if (matByName.mat_shield_core) {
            matByName.mat_shield_core.color.set(g);
            setDayEmissive(matByName.mat_shield_core, g, 0.38);
            setNightEmissive(matByName.mat_shield_core, g, 1.5);
        }
    });

    // Layer 1: Primary Structural Mecha Frame (+Z outer, -Z inner)
    const framePts = [
        [-L.halfW * 0.62, L.halfH],
        [L.halfW * 0.62, L.halfH],
        [L.halfW, L.halfH * 0.58],
        [L.halfW * 0.94, -L.halfH * 0.36],
        [L.halfW * 0.54, -L.halfH],
        [-L.halfW * 0.54, -L.halfH],
        [-L.halfW * 0.94, -L.halfH * 0.36],
        [-L.halfW, L.halfH * 0.58]
    ];
    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(framePts, L.frameD, 0.014 * S, {
        axis: 'z', cornerRadius: 0.028 * S, bevelSegments: 2
    }), 0.12);
    const frameMesh = markNamedPart(makeMesh('shield_main_frame', frameGeo, matFrame));
    frameMesh.position.set(0, 0, L.frameZ);
    animGroup.add(frameMesh);
    frameGeo.dispose();

    // Vertical structural spine rib along back & front core seam
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.halfH * 1.82, L.frameD + 0.016 * S, 0.016 * S, 2, 2.5));
    const spineMesh = makeMesh('shield_center_spine', spineGeo, matFrame);
    spineMesh.position.set(0, 0, L.frameZ);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // Layer 2: Heavy Layered Front Armor Plates (+Z)
    const upperPts = [
        [-L.halfW * 0.56, L.halfH * 0.92],
        [L.halfW * 0.56, L.halfH * 0.92],
        [L.halfW * 0.90, L.halfH * 0.52],
        [L.halfW * 0.86, 0.055 * S],
        [-L.halfW * 0.86, 0.055 * S],
        [-L.halfW * 0.90, L.halfH * 0.52]
    ];
    const upperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(upperPts, L.upperPlateD, 0.012 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
    }), 0.14);
    const upperPlate = markNamedPart(makeMesh('shield_upper_glacis', upperGeo, matArmor));
    upperPlate.position.set(0, 0, L.upperPlateZ);
    animGroup.add(upperPlate);
    upperGeo.dispose();

    const lowerPts = [
        [-L.halfW * 0.85, -0.055 * S],
        [L.halfW * 0.85, -0.055 * S],
        [L.halfW * 0.84, -L.halfH * 0.36],
        [L.halfW * 0.46, -L.halfH * 0.91],
        [-L.halfW * 0.46, -L.halfH * 0.91],
        [-L.halfW * 0.84, -L.halfH * 0.36]
    ];
    const lowerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lowerPts, L.lowerPlateD, 0.012 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
    }), 0.14);
    const lowerPlate = markNamedPart(makeMesh('shield_lower_glacis', lowerGeo, matArmor));
    lowerPlate.position.set(0, 0, L.lowerPlateZ);
    animGroup.add(lowerPlate);
    lowerGeo.dispose();

    // Recessed Armored Viewport Slit + Tinted Glass + Overhanging Brow Hood
    const vpBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.vpW, L.vpH, 0.032 * S, 0.022 * S, 0.018 * S, 0.006 * S, { face: '+z' }), 0.12);
    const vpBay = markNamedPart(makeMesh('shield_viewport_bay', vpBayGeo, matFrame));
    vpBay.position.set(0, L.vpY, 0.156 * S);
    animGroup.add(vpBay);
    vpBayGeo.dispose();

    const vpGlassGeo = makeRoundedBox(L.vpW - 0.044 * S, L.vpH - 0.044 * S, 0.008 * S, 0.003 * S, 2, 2.2);
    const vpGlass = makeMesh('shield_viewport_glass', vpGlassGeo, matGlass, false);
    vpGlass.position.set(0, L.vpY, 0.160 * S);
    animGroup.add(vpGlass);
    vpGlassGeo.dispose();

    const vpHudGeo = makeRoundedBox(L.vpW - 0.068 * S, 0.012 * S, 0.006 * S, 0.002 * S, 2, 2.2);
    const vpHud = makeMesh('shield_viewport_hud_strip', vpHudGeo, matCore, false);
    vpHud.position.set(0, L.vpY - 0.014 * S, 0.155 * S);
    animGroup.add(vpHud);
    vpHudGeo.dispose();

    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vpW + 0.038 * S, 0.032 * S, 0.054 * S, 0.009 * S, 2, 2.5));
    const browHood = makeMesh('shield_viewport_brow', browGeo, matHardware);
    browHood.position.set(0, L.vpY + L.vpH * 0.5 + 0.012 * S, 0.162 * S);
    browHood.rotation.x = 0.14;
    animGroup.add(browHood);
    browGeo.dispose();

    // Central Energy Core Housing + Rotating core_pivot
    const coreBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.185 * S, 0.165 * S, 0.042 * S, 0.024 * S, 0.022 * S, 0.008 * S, { face: '+z' }), 0.14);
    const coreBay = markNamedPart(makeMesh('shield_core_housing', coreBayGeo, matHardware));
    coreBay.position.set(0, 0, 0.154 * S);
    animGroup.add(coreBay);
    coreBayGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGemGeo.scale(1.0, 1.18, 0.58);
    corePivot.add(makeMesh('shield_energy_core', coreGemGeo, matCore, false));
    coreGemGeo.dispose();

    // Flanking Emitter Fins + Status Pips around Central Core
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.030 * S, 0.007 * S, 2, 2.4));
    const pipGeo = makeRoundedBox(0.032 * S, 0.012 * S, 0.010 * S, 0.003 * S, 2, 2.2);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const fin = makeMesh(`core_fin_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, finGeo, matFrame);
            fin.position.set(sx * 0.105 * S, sy * 0.068 * S, 0.154 * S);
            fin.rotation.z = sx * sy * 0.42;
            animGroup.add(fin);
        }
        const pip = makeMesh(`core_status_pip_${sx > 0 ? 'l' : 'r'}`, pipGeo, matCore, false);
        pip.position.set(sx * (L.halfW * 0.56), 0, 0.130 * S);
        animGroup.add(pip);
    }
    finGeo.dispose();
    pipGeo.dispose();

    // Layer 3: Top & Bottom Heavy Ramming Cleats + Domed Armor Rivets
    const topCleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.068 * S, L.frameD + 0.044 * S, 0.014 * S, 2, 2.5));
    const botCleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.088 * S, L.frameD + 0.048 * S, 0.015 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const tc = makeMesh(`shield_top_cleat_${sx > 0 ? 'l' : 'r'}`, topCleatGeo, matHardware);
        tc.position.set(sx * L.halfW * 0.36, L.halfH - 0.008 * S, L.frameZ + 0.014 * S);
        animGroup.add(tc);

        const bc = makeMesh(`shield_bot_cleat_${sx > 0 ? 'l' : 'r'}`, botCleatGeo, matHardware);
        bc.position.set(sx * L.halfW * 0.30, -L.halfH + 0.008 * S, L.frameZ + 0.016 * S);
        animGroup.add(bc);
    }
    topCleatGeo.dispose();
    botCleatGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.15, 0.016 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const boltCoords = [
        [-L.halfW * 0.68, L.halfH * 0.46, 0.148 * S],
        [L.halfW * 0.68, L.halfH * 0.46, 0.148 * S],
        [-L.halfW * 0.66, -L.halfH * 0.34, 0.150 * S],
        [L.halfW * 0.66, -L.halfH * 0.34, 0.150 * S],
        [-L.halfW * 0.36, -L.halfH * 0.78, 0.150 * S],
        [L.halfW * 0.36, -L.halfH * 0.78, 0.150 * S]
    ];
    for (let i = 0; i < boltCoords.length; i++) {
        const b = makeMesh(`armor_hex_bolt_${i + 1}`, boltGeo, matHardware);
        b.position.set(boltCoords[i][0], boltCoords[i][1], boltCoords[i][2]);
        animGroup.add(b);
    }
    boltGeo.dispose();

    // Asymmetric Tactical Rangefinder Pod & Whip Antenna (Right-Top Flank)
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.072 * S, 0.076 * S, 0.012 * S, 2, 2.4));
    const sensorPod = markNamedPart(makeMesh('tactical_sensor_pod', podGeo, matFrame));
    sensorPod.position.set(-L.halfW * 0.62, L.halfH * 0.86, L.frameZ + 0.010 * S);
    animGroup.add(sensorPod);
    podGeo.dispose();

    const lensGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.018 * S, 10);
    lensGeo.rotateX(Math.PI * 0.5);
    const sensorLens = makeMesh('tactical_sensor_lens', lensGeo, matCore, false);
    sensorLens.position.set(-L.halfW * 0.62, L.halfH * 0.86, L.frameZ + 0.048 * S);
    animGroup.add(sensorLens);
    lensGeo.dispose();

    const antGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.012 * S, 0.045 * S], [0.006 * S, 0.19 * S], [0.009 * S, 0.21 * S], [0, 0.22 * S]
    ], 8);
    const antenna = makeMesh('tactical_comms_antenna', antGeo, matHardware);
    antenna.position.set(-L.halfW * 0.64, L.halfH * 0.89, L.frameZ + 0.005 * S);
    antenna.rotation.z = 0.12;
    animGroup.add(antenna);
    antGeo.dispose();

    // Optional Structural Extension: Deployable Side Armor Wings + ERA Reactive Bricks
    if (L.hasSideWings) {
        const wingPts = [
            [-0.048 * S, L.halfH * 0.50],
            [0.052 * S, L.halfH * 0.36],
            [0.046 * S, -L.halfH * 0.32],
            [-0.048 * S, -L.halfH * 0.44]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.034 * S, 0.010 * S, {
            axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
        }), 0.13);
        const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.046 * S, 0.010 * S, 2, 2.4));
        const eraGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.088 * S, 0.024 * S, 0.008 * S, 2, 2.4));

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const wing = markNamedPart(makeMesh(`shield_wing_plate_${sideTag}`, wingGeo, matArmor));
            wing.position.set(sx * (L.halfW + 0.048 * S), 0.02 * S, L.frameZ - 0.010 * S);
            if (sx < 0) wing.rotation.y = Math.PI;
            wing.rotation.y += sx * -0.26;
            animGroup.add(wing);

            for (const sy of [-1, 1]) {
                const hy = sy * L.halfH * 0.28;
                const hinge = makeMesh(`wing_hinge_${sideTag}_${sy > 0 ? 't' : 'b'}`, hingeGeo, matHardware);
                hinge.position.set(sx * (L.halfW - 0.005 * S), hy, L.frameZ - 0.004 * S);
                animGroup.add(hinge);
            }

            // 2 ERA reactive armor bricks mounted along each outer upper/lower flank
            for (const sy of [-1, 1]) {
                const era = makeMesh(`era_reactive_brick_${sideTag}_${sy > 0 ? 't' : 'b'}`, eraGeo, matFrame);
                era.position.set(sx * (L.halfW * 0.72), sy * L.halfH * 0.22, 0.154 * S);
                animGroup.add(era);
            }
        }
        wingGeo.dispose();
        hingeGeo.dispose();
        eraGeo.dispose();
    }

    // Layer 4: -Z Rear Ergonomics, Grip at [0,0,0], Forearm Cradle, Straps & Braces
    const gripGeo = makeLatheProfile([
        [0, -L.gripHalfH], [L.rGrip * 1.15, -L.gripHalfH],
        [L.rGrip * 0.96, -L.gripHalfH * 0.75], [L.rGrip * 1.06, -L.gripHalfH * 0.40],
        [L.rGrip * 0.98, 0], [L.rGrip * 1.06, L.gripHalfH * 0.40],
        [L.rGrip * 0.96, L.gripHalfH * 0.75], [L.rGrip * 1.15, L.gripHalfH],
        [0, L.gripHalfH]
    ], 14);
    const gripMesh = markNamedPart(makeMesh('shield_ergo_grip', gripGeo, matRubber));
    gripMesh.position.set(0, 0, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.098 * S, 0.009 * S, 2, 2.4));
    for (const sy of [-1, 1]) {
        const brk = makeMesh(`grip_mount_bracket_${sy > 0 ? 't' : 'b'}`, bracketGeo, matHardware);
        brk.position.set(0, sy * (L.gripHalfH - 0.004 * S), 0.036 * S);
        animGroup.add(brk);
    }
    bracketGeo.dispose();

    // Recessed Forearm Cushion Pad (-Z lower half)
    const padBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.21 * S, 0.038 * S, 0.014 * S, 2, 2.5));
    const padBase = markNamedPart(makeMesh('rear_forearm_cradle', padBaseGeo, matFrame));
    padBase.position.set(0, -L.halfH * 0.46, L.plateBackZ - 0.008 * S);
    animGroup.add(padBase);
    padBaseGeo.dispose();

    const padCushionGeo = makeRoundedBox(0.135 * S, 0.175 * S, 0.028 * S, 0.012 * S, 2, 2.6);
    const padCushion = makeMesh('rear_forearm_cushion', padCushionGeo, matRubber);
    padCushion.position.set(0, -L.halfH * 0.46, L.plateBackZ - 0.028 * S);
    animGroup.add(padCushion);
    padCushionGeo.dispose();

    // Dual Forearm Retention Straps + Metal Buckles
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.4));
    const strapOffsets = [-L.halfH * 0.36, -L.halfH * 0.56];
    for (let i = 0; i < strapOffsets.length; i++) {
        const sy = strapOffsets[i];
        const strapGeo = makeTaperedTube([
            [-0.105 * S, sy, L.plateBackZ + 0.010 * S],
            [-0.088 * S, sy, -0.022 * S],
            [0, sy, -0.056 * S],
            [0.088 * S, sy, -0.022 * S],
            [0.105 * S, sy, L.plateBackZ + 0.010 * S]
        ], 0.016 * S, { profile: 'strap', aspect: 0.32, tubularSeg: 14, radialSeg: 6, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`rear_arm_strap_${i + 1}`, strapGeo, matStrap));
        strapGeo.dispose();

        const bkl = makeMesh(`rear_strap_buckle_${i + 1}`, buckleGeo, matHardware);
        bkl.position.set(0, sy, -0.058 * S);
        animGroup.add(bkl);
    }
    buckleGeo.dispose();

    // Rear Power Capacitor Pack + Twin Diagonal Reinforcement Struts
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.185 * S, 0.058 * S, 0.014 * S, 2, 2.5));
    const rearPack = markNamedPart(makeMesh('rear_capacitor_pack', packGeo, matArmor));
    rearPack.position.set(0, L.halfH * 0.48, L.plateBackZ - 0.016 * S);
    animGroup.add(rearPack);
    packGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `rear_brace_upper_${tag}`,
            [sx * 0.095 * S, L.halfH * 0.42, L.plateBackZ - 0.010 * S],
            [sx * L.halfW * 0.68, L.halfH * 0.16, L.plateBackZ + 0.008 * S],
            0.015 * S, matHardware, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `rear_brace_lower_${tag}`,
            [sx * 0.070 * S, -L.halfH * 0.42, L.plateBackZ - 0.006 * S],
            [sx * L.halfW * 0.64, -L.halfH * 0.18, L.plateBackZ + 0.008 * S],
            0.015 * S, matHardware, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // Layer 5: High-Res Surface Decals (Front Emblem + Rear Spec Plate)
    const frontDecalMat = makeCanvasDecal('mat_shield_front_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.frame;
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(26, 26, w - 52, h - 52);

        // Tactical hazard stripe bar at top
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(42, 44, w - 84, 54);
        ctx2d.fillStyle = pal.frame;
        for (let x = 20; x < w - 30; x += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 44);
            ctx2d.lineTo(x + 30, 44);
            ctx2d.lineTo(x + 8, 98);
            ctx2d.lineTo(x - 22, 98);
            ctx2d.closePath();
            ctx2d.fill();
        }

        // Stylized mech chevron emblem
        ctx2d.fillStyle = pal.frame;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.30);
        ctx2d.lineTo(w * 0.78, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.64);
        ctx2d.lineTo(w * 0.22, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.37);
        ctx2d.lineTo(w * 0.67, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.57);
        ctx2d.lineTo(w * 0.33, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.fillStyle = pal.frame;
        ctx2d.font = 'bold 62px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AEGIS-04', w * 0.5, h * 0.80, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('shield_front_emblem', lowerPlate, frontDecalMat, [L.halfW * 0.88, L.halfH * 0.52], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.02 * S], parent: animGroup
    });

    const rearDecalMat = makeCanvasDecal('mat_shield_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 4; i++) {
            ctx2d.fillRect(34 + i * 48, h * 0.54, 34, 48);
        }
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PWR-04', w * 0.5, h * 0.30, w * 0.74);
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.24 });
    mountSurfaceDecal('shield_rear_spec', rearPack, rearDecalMat, [0.175 * S, 0.125 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, L.coreZ + 0.045 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_mech_shield_plate', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}