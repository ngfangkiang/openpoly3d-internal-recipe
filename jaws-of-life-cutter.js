// Asset: jaws_of_life_cutter | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Handheld two-handed hydraulic rescue cutter (Jaws of Life) with coaxial scissor parrot-beak jaws,
// ergonomic dead-man star-grip valve, wrap-around D-handle, pressure gauge, and switchable battery/hydraulic-hose module.

export const meta = {
    id: 'jaws_of_life_cutter',
    name: 'Jaws of Life Hydraulic Cutter',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'articulated_jaws', 'energy_core'],
    sceneTags: ['tool', 'rescue', 'hydraulic', 'cutter', 'jaws_of_life', 'firefighter', 'emergency', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_red', options: ['rescue_red', 'hazard_yellow', 'tactical_black'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        jawLength: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.38, step: 0.02 },
        powerModule: { type: 'select', group: 'structure', default: 'cordless_battery', options: ['cordless_battery', 'hydraulic_hose'] },
        jawOpen: { type: 'number', group: 'state', default: 0.55, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rescue Red Cordless',
            values: { colorway: 'rescue_red', accentColor: '', jawLength: 0.30, powerModule: 'cordless_battery', jawOpen: 0.55, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Extricator',
            values: { colorway: 'hazard_yellow', accentColor: '', jawLength: 0.24, powerModule: 'cordless_battery', jawOpen: 0.20, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Heavy Industrial Cutter',
            values: { colorway: 'rescue_red', accentColor: '', jawLength: 0.38, powerModule: 'hydraulic_hose', jawOpen: 0.85, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Rescue Ops',
            values: { colorway: 'tactical_black', accentColor: '#00E5FF', jawLength: 0.32, powerModule: 'cordless_battery', jawOpen: 0.65, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tethered Hydraulic Unit',
            values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', jawLength: 0.28, powerModule: 'hydraulic_hose', jawOpen: 0.45, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['hydraulic_rescue_spreader', 'firefighter_halligan_bar', 'emergency_hydraulic_pump', 'rescue_helmet_visor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_red', 'hazard_yellow', 'tactical_black'], 'rescue_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const jawLength = clamp(options.jawLength, 0.24, 0.38, 0.30);
    const powerModule = pick(options.powerModule, ['cordless_battery', 'hydraulic_hose'], 'cordless_battery');
    const jawOpen = clamp(options.jawOpen, 0.0, 1.0, 0.55);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, jawLength, powerModule, jawOpen, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        rescue_red: { body: '#D63230', trim: '#2E343E', blade: '#C4CFD9', brass: '#D4A24C', rubber: '#22262C', hose: '#C93B4B', glow: '#FFF6E5' },
        hazard_yellow: { body: '#E5A910', trim: '#2B313B', blade: '#C0CBD6', brass: '#D4A24C', rubber: '#1F2329', hose: '#D97706', glow: '#FFF6E5' },
        tactical_black: { body: '#363E4A', trim: '#222730', blade: '#B8C4D0', brass: '#C89B42', rubber: '#181B20', hose: '#3B82F6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        barrelY: 0.145 * S,
        rBarrel: 0.072 * S,
        bodyLen: 0.38 * S,
        bodyZCenter: 0.16 * S,
        bodyW: 0.168 * S,
        bodyH: 0.162 * S,
        gripH: 0.158 * S,
        gripW: 0.048 * S,
        gripD: 0.056 * S,
        dHandleZ: 0.225 * S,
        dHandleTopY: 0.292 * S,
        rHandle: 0.017 * S,
        clevisZStart: 0.335 * S,
        jawPivotZ: 0.435 * S,
        jawLen: jawLength * S,
        jawThickY: 0.028 * S,
        jawStepY: 0.019 * S,
        rBolt: 0.030 * S,
        rGauge: 0.032 * S,
        rHose: 0.014 * S,
        rLed: 0.013 * S,
        muzzleZ: 0.435 * S + jawLength * S + 0.028 * S
    });

    const matBody = makeMat('mat_cutter_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.10, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_cutter_frame', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.78
    });
    const matBlade = makeMat('mat_cutter_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matChrome = makeMat('mat_cutter_chrome', 'metal_hardware', {
        color: '#DCE6F0', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_cutter_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_cutter_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matHose = makeMat('mat_cutter_hose', 'cloth_accent', {
        color: pal.hose, roughness: 0.76, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_cutter_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matLed = makeMat('mat_cutter_led', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cutter_body) matByName.mat_cutter_body.color.set(p.body);
        if (matByName.mat_cutter_frame) matByName.mat_cutter_frame.color.set(p.trim);
        if (matByName.mat_cutter_blade) matByName.mat_cutter_blade.color.set(p.blade);
        if (matByName.mat_cutter_brass) matByName.mat_cutter_brass.color.set(p.brass);
        if (matByName.mat_cutter_hose) matByName.mat_cutter_hose.color.set(p.hose);
        if (matByName.mat_cutter_led) {
            matByName.mat_cutter_led.color.set(g);
            setDayEmissive(matByName.mat_cutter_led, g, 0.25);
            setNightEmissive(matByName.mat_cutter_led, g, 1.55);
        }
    });

    // 1. Ergonomic Rear Control Grip centered strictly at [0, 0, 0]
    const gripGroup = markNamedPart(makeGroup('cutter_rear_grip_group'));
    const gripCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW, L.gripH, L.gripD, 0.016 * S, 2, 2.45));
    const gripCore = makeMesh('cutter_grip_core', gripCoreGeo, matRubber);
    gripCore.position.set(0, 0.008 * S, 0);
    gripCore.rotation.x = -0.14;
    gripGroup.add(gripCore);
    gripCoreGeo.dispose();

    const buttCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 1.24, 0.032 * S, L.gripD * 1.32, 0.010 * S, 2, 2.4));
    const buttCap = makeMesh('cutter_grip_buttcap', buttCapGeo, matFrame);
    buttCap.position.set(0, -0.072 * S, -0.010 * S);
    gripGroup.add(buttCap);
    buttCapGeo.dispose();

    const gripBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 1.18, 0.052 * S, L.gripD * 1.48, 0.012 * S, 2, 2.4));
    const gripBridge = makeMesh('cutter_grip_neck', gripBridgeGeo, matFrame);
    gripBridge.position.set(0, 0.088 * S, 0.016 * S);
    gripGroup.add(gripBridge);
    gripBridgeGeo.dispose();

    const guardArcGeo = makeTaperedTube([
        [0, -0.070 * S, 0.016 * S],
        [0, -0.056 * S, 0.078 * S],
        [0, 0.012 * S, 0.098 * S],
        [0, 0.085 * S, 0.088 * S]
    ], [0.011 * S, 0.012 * S, 0.012 * S, 0.013 * S], { tubularSeg: 14, radialSeg: 8, profile: 'rect', aspect: 1.35 });
    gripGroup.add(makeMesh('cutter_knuckle_guard', guardArcGeo, matFrame));
    guardArcGeo.dispose();
    animGroup.add(gripGroup);

    // 2. Dead-Man Star-Grip Control Valve behind main cylinder
    const valvePivot = markNamedPart(mountPivotAtLocal('valve_control_pivot', animGroup, [0, L.barrelY, -0.032 * S], {
        role: 'control_valve', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-35, 35] }
    }));
    const valveGeo = makeLatheProfile([
        [0, -0.028 * S], [0.042 * S, -0.028 * S], [0.050 * S, -0.018 * S],
        [0.050 * S, 0.018 * S], [0.042 * S, 0.028 * S], [0, 0.028 * S]
    ], 16);
    const valveDrum = makeMesh('cutter_star_valve_drum', valveGeo, matRubber);
    valveDrum.rotation.x = Math.PI * 0.5;
    valvePivot.add(valveDrum);
    valveGeo.dispose();

    const lobeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, 0.046 * S, 0.006 * S, 2, 2.4));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const lobe = makeMesh(`cutter_valve_lobe_${i}`, lobeGeo, matBrass);
        lobe.position.set(Math.cos(ang) * 0.048 * S, Math.sin(ang) * 0.048 * S, 0);
        lobe.rotation.z = ang;
        valvePivot.add(lobe);
    }
    lobeGeo.dispose();

    // 3. Main Hydraulic Cylinder & Armored Cowling
    const cylGeo = makeLatheProfile([
        [0, -L.bodyLen * 0.52],
        [L.rBarrel * 0.88, -L.bodyLen * 0.52],
        [L.rBarrel * 0.98, -L.bodyLen * 0.44],
        [L.rBarrel * 1.02, 0],
        [L.rBarrel * 0.96, L.bodyLen * 0.46],
        [L.rBarrel * 0.82, L.bodyLen * 0.54],
        [0, L.bodyLen * 0.54]
    ], 20);
    const cylMesh = markNamedPart(makeMesh('cutter_hydraulic_cylinder', cylGeo, matFrame));
    cylMesh.rotation.x = Math.PI * 0.5;
    cylMesh.position.set(0, L.barrelY, L.bodyZCenter);
    animGroup.add(cylMesh);
    cylGeo.dispose();

    const cowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyLen * 0.82, 0.032 * S, 3, 2.45));
    const cowlMesh = markNamedPart(makeMesh('cutter_armored_cowling', cowlGeo, matBody));
    cowlMesh.position.set(0, L.barrelY + 0.004 * S, L.bodyZCenter - 0.008 * S);
    animGroup.add(cowlMesh);
    cowlGeo.dispose();

    // Recessed Top Bay & Side Cooling Louvers (proud of cowling wall, zero Z-fighting)
    const topBayGeo = makeRecessedPanel(L.bodyW * 0.62, 0.024 * S, L.bodyLen * 0.42, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' });
    const topBay = makeMesh('cutter_top_recess_bay', topBayGeo, matFrame);
    topBay.position.set(0, L.barrelY + L.bodyH * 0.5 + 0.008 * S, L.bodyZCenter + 0.010 * S);
    animGroup.add(topBay);
    topBayGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const louverGeo = makeRecessedPanel(0.022 * S, L.bodyH * 0.44, L.bodyLen * 0.34, 0.011 * S, 0.010 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const louver = makeMesh(`cutter_side_louver_${tag}`, louverGeo, matFrame);
        louver.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.barrelY - 0.006 * S, L.bodyZCenter - 0.052 * S);
        animGroup.add(louver);
        louverGeo.dispose();
    }

    // Chunky Industrial Bolts on Cowling Flanges
    const flangeBoltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.016 * S, 6);
    for (const sx of [-1, 1]) {
        for (const [bi, bz] of [L.bodyZCenter - 0.11 * S, L.bodyZCenter + 0.095 * S].entries()) {
            const bolt = makeMesh(`cutter_cowl_bolt_${sx > 0 ? 'l' : 'r'}_${bi}`, flangeBoltGeo, matBrass);
            bolt.rotation.z = Math.PI * 0.5;
            bolt.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.barrelY + 0.044 * S, bz);
            animGroup.add(bolt);
        }
    }
    flangeBoltGeo.dispose();

    // 4. Circular Hydraulic Pressure Gauge on Rear-Top Manifold
    const gaugeZ = L.bodyZCenter - 0.105 * S;
    const gaugeY = L.barrelY + L.bodyH * 0.5 + 0.014 * S;
    const gaugeBezelGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rGauge * 1.05, -0.016 * S], [L.rGauge * 1.12, 0.004 * S],
        [L.rGauge * 1.04, 0.016 * S], [L.rGauge * 0.92, 0.016 * S], [0, 0.016 * S]
    ], 18);
    const gaugeBezel = markNamedPart(makeMesh('cutter_pressure_gauge_bezel', gaugeBezelGeo, matBrass));
    gaugeBezel.position.set(0, gaugeY, gaugeZ);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const gaugeDecalMat = makeCanvasDecal('mat_cutter_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#22262C';
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.strokeStyle = '#D63230';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.36, -Math.PI * 0.25, Math.PI * 0.2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#1E293B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.28, cy - h * 0.22);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D63230';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#1E293B';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('700 BAR', cx, cy + h * 0.28, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.08 });
    mountSurfaceDecal('cutter_pressure_gauge_face', gaugeBezel, gaugeDecalMat, [L.rGauge * 1.65, L.rGauge * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gaugeGlassGeo = new THREE.CylinderGeometry(L.rGauge * 0.90, L.rGauge * 0.90, 0.005 * S, 16);
    const gaugeGlass = makeMesh('cutter_pressure_gauge_glass', gaugeGlassGeo, matGlass, false);
    gaugeGlass.position.set(0, gaugeY + 0.023 * S, gaugeZ);
    animGroup.add(gaugeGlass);
    gaugeGlassGeo.dispose();

    // Side Hazard & Spec Identification Decals (+X and -X cowling flanks)
    const specPlateMat = makeCanvasDecal('mat_cutter_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FACC15';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 + 6, 36);
            ctx2d.lineTo(i * 44 - 16, 36);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#FACC15';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RESCUE CUTTER', w * 0.5, h * 0.58, w * 0.86);
        ctx2d.fillStyle = '#FACC15';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('700 BAR · HYDRAULIC', w * 0.5, h * 0.84, w * 0.84);
    }, { width: 320, height: 160, roughness: 0.34, metalness: 0.14 });
    mountSurfaceDecal('cutter_spec_decal_l', cowlMesh, specPlateMat, [0.118 * S, 0.058 * S], {
        face: '+x', offsetUV: [0.058 * S, 0.006 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('cutter_spec_decal_r', cowlMesh, specPlateMat, [0.118 * S, 0.058 * S], {
        face: '-x', offsetUV: [-0.058 * S, 0.006 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Wrap-Around Front D-Ring Rescue Carrying Handle
    const dHandleGroup = markNamedPart(makeGroup('cutter_d_handle_group'));
    const dArcGeo = makeTaperedTube([
        [-L.bodyW * 0.48, L.barrelY, L.dHandleZ],
        [-L.bodyW * 0.72, L.barrelY + 0.025 * S, L.dHandleZ],
        [-L.bodyW * 0.66, L.dHandleTopY - 0.022 * S, L.dHandleZ],
        [0, L.dHandleTopY, L.dHandleZ],
        [L.bodyW * 0.66, L.dHandleTopY - 0.022 * S, L.dHandleZ],
        [L.bodyW * 0.72, L.barrelY + 0.025 * S, L.dHandleZ],
        [L.bodyW * 0.48, L.barrelY, L.dHandleZ]
    ], L.rHandle, { tubularSeg: 24, radialSeg: 10, profile: 'round' });
    dHandleGroup.add(makeMesh('cutter_d_handle_bar', dArcGeo, matFrame));
    dArcGeo.dispose();

    const dSleeveGeo = makeTaperedTube([
        [-0.068 * S, L.dHandleTopY - 0.004 * S, L.dHandleZ],
        [0, L.dHandleTopY, L.dHandleZ],
        [0.068 * S, L.dHandleTopY - 0.004 * S, L.dHandleZ]
    ], L.rHandle * 1.32, { tubularSeg: 10, radialSeg: 10, profile: 'round' });
    dHandleGroup.add(makeMesh('cutter_d_handle_grip', dSleeveGeo, matRubber));
    dSleeveGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.054 * S, 0.054 * S, 0.010 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const boss = makeMesh(`cutter_d_handle_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matBrass);
        boss.position.set(sx * (L.bodyW * 0.49), L.barrelY, L.dHandleZ);
        dHandleGroup.add(boss);
    }
    bossGeo.dispose();
    animGroup.add(dHandleGroup);

    // 6. Rear Power Module (Structure Knob: cordless_battery vs hydraulic_hose)
    const powerGroup = markNamedPart(makeGroup('cutter_power_module_group'));
    if (powerModule === 'cordless_battery') {
        const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.132 * S, 0.128 * S, 0.020 * S, 2, 2.45));
        const battMesh = makeMesh('cutter_battery_pack', battGeo, matFrame);
        battMesh.position.set(0, L.barrelY - 0.006 * S, -0.106 * S);
        powerGroup.add(battMesh);
        battGeo.dispose();

        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.128 * S, 0.038 * S, 0.134 * S, 0.012 * S, 2, 2.4));
        const bumperBot = makeMesh('cutter_battery_bumper_bot', bumperGeo, matRubber);
        bumperBot.position.set(0, L.barrelY - 0.064 * S, -0.108 * S);
        powerGroup.add(bumperBot);
        bumperGeo.dispose();

        const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.042 * S, 0.036 * S, 0.005 * S, 2, 2.3));
        for (const sx of [-1, 1]) {
            const latch = makeMesh(`cutter_battery_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matBody);
            latch.position.set(sx * 0.062 * S, L.barrelY + 0.028 * S, -0.072 * S);
            powerGroup.add(latch);
        }
        latchGeo.dispose();

        // Rear 4-bar LED Charge Indicator Strip for back_34 & nightMode polish
        const ledBarGeo = makeRoundedBox(0.066 * S, 0.016 * S, 0.012 * S, 0.004 * S, 2, 2.3);
        const ledBar = makeMesh('cutter_battery_charge_led', ledBarGeo, matLed, false);
        ledBar.position.set(0, L.barrelY + 0.032 * S, -0.170 * S);
        powerGroup.add(ledBar);
        ledBarGeo.dispose();
    } else {
        const maniGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.108 * S, 0.082 * S, 0.064 * S, 0.014 * S, 2, 2.4));
        const maniMesh = makeMesh('cutter_hydraulic_manifold', maniGeo, matFrame);
        maniMesh.position.set(0, L.barrelY, -0.074 * S);
        powerGroup.add(maniMesh);
        maniGeo.dispose();

        const couplerGeo = makeLatheProfile([
            [0, -0.024 * S], [0.018 * S, -0.024 * S], [0.022 * S, -0.010 * S],
            [0.022 * S, 0.012 * S], [0.016 * S, 0.024 * S], [0, 0.024 * S]
        ], 12);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const coupler = makeMesh(`cutter_hose_coupler_${tag}`, couplerGeo, matBrass);
            coupler.rotation.x = Math.PI * 0.5;
            coupler.position.set(sx * 0.030 * S, L.barrelY - 0.008 * S, -0.114 * S);
            powerGroup.add(coupler);

            const hoseGeo = makeTaperedTube([
                [sx * 0.030 * S, L.barrelY - 0.008 * S, -0.122 * S],
                [sx * 0.044 * S, L.barrelY - 0.035 * S, -0.175 * S],
                [sx * 0.038 * S, L.barrelY - 0.118 * S, -0.198 * S],
                [sx * 0.028 * S, L.barrelY - 0.185 * S, -0.168 * S]
            ], L.rHose, { tubularSeg: 14, radialSeg: 8, profile: 'round' });
            powerGroup.add(makeMesh(`cutter_hydraulic_hose_${tag}`, hoseGeo, sx > 0 ? matHose : matRubber));
            hoseGeo.dispose();
        }
        couplerGeo.dispose();
    }
    animGroup.add(powerGroup);

    // 7. Internal Prismatic Hydraulic Ram (slides with jawOpen via makeOffsetGroup)
    const pistonPivot = markNamedPart(mountPivotAtLocal('piston_slide_pivot', animGroup, [0, L.barrelY, L.clevisZStart], {
        role: 'hydraulic_ram', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.048 * S, 0] }, defaultOpenRatio: jawOpen
    }));
    const pistonOffset = makeOffsetGroup(pistonPivot, 'piston_slide_offset', { pos: [0, 0, -jawOpen * 0.042 * S] });
    const ramGeo = makeLatheProfile([
        [0, -0.055 * S], [0.026 * S, -0.055 * S], [0.026 * S, 0.068 * S], [0, 0.068 * S]
    ], 14);
    const ramMesh = makeMesh('cutter_hydraulic_ram', ramGeo, matChrome);
    ramMesh.rotation.x = Math.PI * 0.5;
    pistonOffset.add(ramMesh);
    ramGeo.dispose();

    const yokePinGeo = makeRoundedBox(0.068 * S, 0.036 * S, 0.032 * S, 0.008 * S, 2, 2.35);
    const yokePin = makeMesh('cutter_ram_yoke_link', yokePinGeo, matBrass);
    yokePin.position.set(0, 0, 0.056 * S);
    pistonOffset.add(yokePin);
    yokePinGeo.dispose();

    // 8. Forged Clevis Yoke, Oversized Central Pivot Bolt & Worklight Crown (core_pivot)
    const clevisGroup = markNamedPart(makeGroup('cutter_clevis_yoke_group'));
    const clevisPlatePts = [
        [-0.068 * S, -0.095 * S],
        [0.068 * S, -0.095 * S],
        [0.056 * S, 0.015 * S],
        [0.036 * S, 0.046 * S],
        [-0.036 * S, 0.046 * S],
        [-0.056 * S, 0.015 * S]
    ];
    const clevisPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clevisPlatePts, 0.024 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.14);
    for (const sy of [-1, 1]) {
        const plate = makeMesh(`cutter_clevis_plate_${sy > 0 ? 'top' : 'bot'}`, clevisPlateGeo, matFrame);
        plate.rotation.x = Math.PI * 0.5;
        plate.position.set(0, L.barrelY + sy * 0.050 * S, L.jawPivotZ);
        clevisGroup.add(plate);
    }
    clevisPlateGeo.dispose();

    const mainBoltGeo = makeLatheProfile([
        [0, -0.072 * S], [L.rBolt * 0.96, -0.072 * S], [L.rBolt * 1.15, -0.056 * S],
        [L.rBolt * 0.78, -0.054 * S], [L.rBolt * 0.78, 0.054 * S],
        [L.rBolt * 1.18, 0.056 * S], [L.rBolt * 1.05, 0.076 * S], [0, 0.076 * S]
    ], 6);
    const mainBolt = markNamedPart(makeMesh('cutter_main_pivot_bolt', mainBoltGeo, matBrass));
    mainBolt.position.set(0, L.barrelY, L.jawPivotZ);
    clevisGroup.add(mainBolt);
    mainBoltGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.018 * S], [0.068 * S, -0.018 * S], [0.074 * S, 0], [0.064 * S, 0.018 * S], [0, 0.018 * S]
    ], 16);
    const frontCollar = makeMesh('cutter_nose_collar', collarGeo, matBody);
    frontCollar.rotation.x = Math.PI * 0.5;
    frontCollar.position.set(0, L.barrelY, L.clevisZStart + 0.012 * S);
    clevisGroup.add(frontCollar);
    collarGeo.dispose();
    animGroup.add(clevisGroup);

    // Dual Front LED Worklight Crown under core_pivot (role: 'energy_core')
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY + 0.076 * S, L.clevisZStart + 0.048 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const lightPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.032 * S, 0.048 * S, 0.009 * S, 2, 2.4));
    corePivot.add(makeMesh('cutter_worklight_pod', lightPodGeo, matFrame));
    lightPodGeo.dispose();

    const ledGeo = new THREE.CylinderGeometry(L.rLed, L.rLed, 0.010 * S, 12);
    for (const sx of [-1, 1]) {
        const led = makeMesh(`cutter_worklight_led_${sx > 0 ? 'l' : 'r'}`, ledGeo, matLed, false);
        led.rotation.x = Math.PI * 0.5;
        led.position.set(sx * 0.024 * S, 0, 0.023 * S);
        corePivot.add(led);
    }
    ledGeo.dispose();

    // 9. Twin Coaxial Articulated Parrot-Beak Cutting Jaws (zeroed pivots + jawOpen in offset groups)
    const openRad = jawOpen * (38 * Math.PI / 180);
    const jl = L.jawLen;
    const jawProfileL = [
        [-0.024 * S, -0.056 * S],
        [0.036 * S, -0.044 * S],
        [0.068 * S, 0.024 * S],
        [0.088 * S, jl * 0.38],
        [0.082 * S, jl * 0.72],
        [0.046 * S, jl * 0.94],
        [0.008 * S, jl],
        [-0.006 * S, jl * 0.92],
        [0.024 * S, jl * 0.68],
        [0.034 * S, jl * 0.42],
        [0.018 * S, jl * 0.18],
        [-0.022 * S, 0.032 * S],
        [-0.034 * S, -0.016 * S]
    ];
    const jawProfileR = jawProfileL.map(([u, v]) => [-u, v]).reverse();

    const jawLPivot = markNamedPart(mountPivotAtLocal('jaw_l_pivot', animGroup, [0, L.barrelY, L.jawPivotZ], {
        role: 'cutter_jaw_l', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 42] }, defaultOpenRatio: jawOpen
    }));
    const jawLOffset = makeOffsetGroup(jawLPivot, 'jaw_l_offset', { rot: [0, openRad, 0] });
    const jawLGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jawProfileL, L.jawThickY, 0.005 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.16);
    const jawLMesh = makeMesh('cutter_jaw_blade_l', jawLGeo, matBlade);
    jawLMesh.rotation.x = Math.PI * 0.5;
    jawLMesh.position.set(0, L.jawStepY, 0);
    jawLOffset.add(jawLMesh);
    jawLGeo.dispose();

    const wearPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.008 * S, jl * 0.36, 0.004 * S, 2, 2.3));
    const wearPadL = makeMesh('cutter_jaw_wearpad_l', wearPadGeo, matFrame);
    wearPadL.position.set(0.056 * S, L.jawStepY + L.jawThickY * 0.5 + 0.004 * S, jl * 0.42);
    jawLOffset.add(wearPadL);

    const jawRPivot = markNamedPart(mountPivotAtLocal('jaw_r_pivot', animGroup, [0, L.barrelY, L.jawPivotZ], {
        role: 'cutter_jaw_r', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-42, 0] }, defaultOpenRatio: jawOpen
    }));
    const jawROffset = makeOffsetGroup(jawRPivot, 'jaw_r_offset', { rot: [0, -openRad, 0] });
    const jawRGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jawProfileR, L.jawThickY, 0.005 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.16);
    const jawRMesh = makeMesh('cutter_jaw_blade_r', jawRGeo, matBlade);
    jawRMesh.rotation.x = Math.PI * 0.5;
    jawRMesh.position.set(0, -L.jawStepY, 0);
    jawROffset.add(jawRMesh);
    jawRGeo.dispose();

    const wearPadR = makeMesh('cutter_jaw_wearpad_r', wearPadGeo, matFrame);
    wearPadR.position.set(-0.056 * S, -L.jawStepY - L.jawThickY * 0.5 - 0.004 * S, jl * 0.42);
    jawROffset.add(wearPadR);
    wearPadGeo.dispose();

    // 10. Strongly-Bound Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.dHandleTopY, L.dHandleZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([cowlMesh, clevisGroup, jawLPivot, jawRPivot], {
        name: 'col_cutter_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider([gripGroup, powerGroup], {
        name: 'col_cutter_rear', type: 'box', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}