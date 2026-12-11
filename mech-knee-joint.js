// Asset: mech_knee_joint | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Heavy Hydraulic Mech Knee Joint — 16C Precision Machinery (rotary_mechanism)
// Concentric X-axis drive cogs, articulated femur yoke, coupled twin telescoping pistons, asymmetric manifold & status beacon.

export const meta = {
    id: 'mech_knee_joint',
    name: 'Heavy Hydraulic Mech Knee Joint',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hydraulic_joint', 'pipe_ports'],
    sceneTags: ['mech', 'knee', 'joint', 'hydraulic', 'piston', 'gear', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_yellow', options: ['industrial_yellow', 'tactical_titanium', 'crimson_ace'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        flexAngleDeg: { type: 'number', group: 'structure', default: 15, min: 0, max: 45, step: 5 },
        hasArmorShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Hazard Knee', values: { colorway: 'industrial_yellow', accentColor: '', teethCount: 12, flexAngleDeg: 15, hasArmorShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Frame', values: { colorway: 'tactical_titanium', accentColor: '', teethCount: 8, flexAngleDeg: 0, hasArmorShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Crimson Titan Joint', values: { colorway: 'crimson_ace', accentColor: '', teethCount: 16, flexAngleDeg: 25, hasArmorShield: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Hydraulics', values: { colorway: 'tactical_titanium', accentColor: '#00E5FF', teethCount: 12, flexAngleDeg: 20, hasArmorShield: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'High-Flex Exposed Actuator', values: { colorway: 'crimson_ace', accentColor: '#FF9E2C', teethCount: 14, flexAngleDeg: 35, hasArmorShield: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mech_ankle_actuator', 'mech_hydraulic_hip_pelvis', 'factory_servo_gearbox', 'heavy_mech_shoulder_pauldron'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_yellow', 'tactical_titanium', 'crimson_ace'], 'industrial_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const flexAngleDeg = clampInt(options.flexAngleDeg, 0, 45, 15);
    const hasArmorShield = options.hasArmorShield !== undefined ? Boolean(options.hasArmorShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, flexAngleDeg, hasArmorShield, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_yellow: { armor: '#D99B26', frame: '#3A414A', gear: '#C9A24B', chrome: '#DCE4EC', base: '#252932', hose: '#22262E', glow: '#FF9E2C' },
        tactical_titanium: { armor: '#687686', frame: '#2E343E', gear: '#B8C4D0', chrome: '#E2E9F0', base: '#1E222A', hose: '#1B1F26', glow: '#00E5FF' },
        crimson_ace: { armor: '#B8343E', frame: '#323741', gear: '#D4A24C', chrome: '#DCE4EC', base: '#22252D', hose: '#1F232B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        baseW: 0.96 * S,
        baseH: 0.14 * S,
        baseD: 0.86 * S,
        axleY: 0.78 * S,
        clevisHalfX: 0.25 * S,
        clevisThick: 0.11 * S,
        rGear: 0.27 * S,
        rAxle: 0.135 * S,
        gearOffsetX: 0.155 * S,
        femurLen: 0.62 * S,
        rFlange: 0.24 * S,
        pistonX: 0.19 * S,
        pistonBotY: 0.30 * S,
        pistonBotZ: -0.25 * S,
        pistonTopLocalY: 0.44 * S,
        pistonTopLocalZ: -0.24 * S,
        rCyl: 0.056 * S,
        rRod: 0.032 * S,
        rGauge: 0.095 * S,
        flexRad: (flexAngleDeg * Math.PI) / 180
    });

    const matArmor = makeMat('mat_knee_armor', 'primary_surface', { color: pal.armor, roughness: 0.34, metalness: 0.30, hdrMetalness: 0.56, microKind: 'panel_lines' });
    const matFrame = makeMat('mat_knee_frame', 'metal_hardware', { color: pal.frame, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matGearX = makeMat('mat_knee_gear_x', 'metal_hardware', { color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matDrumY = makeMat('mat_knee_drum_y', 'metal_hardware', { color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matChrome = makeMat('mat_knee_chrome', 'metal_hardware', { color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92 });
    const matBase = makeMat('mat_knee_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
    const matHose = makeMat('mat_knee_hose', 'secondary_trim', { color: pal.hose, roughness: 0.82, metalness: 0.05, microKind: 'rubber' });
    const matGlow = makeMat('mat_knee_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_knee_armor) matByName.mat_knee_armor.color.set(p.armor);
        if (matByName.mat_knee_frame) matByName.mat_knee_frame.color.set(p.frame);
        if (matByName.mat_knee_gear_x) matByName.mat_knee_gear_x.color.set(p.gear);
        if (matByName.mat_knee_drum_y) matByName.mat_knee_drum_y.color.set(p.gear);
        if (matByName.mat_knee_chrome) matByName.mat_knee_chrome.color.set(p.chrome);
        if (matByName.mat_knee_glow) {
            matByName.mat_knee_glow.color.set(g);
            setDayEmissive(matByName.mat_knee_glow, g, 0.30);
            setNightEmissive(matByName.mat_knee_glow, g, 1.55);
        }
    });

    // 1. Lower Tibia Pedestal Base & Mounting Plinth
    const basePlinth = markNamedPart(makeMesh('knee_base_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, L.smooth), matBase));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const boltGeo = makeRoundedBox(0.055 * S, 0.036 * S, 0.055 * S, 0.010 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`knee_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.40), L.baseH + 0.014 * S, sz * (L.baseD * 0.38));
            animGroup.add(bolt);
        }
    }

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.42 * S, 0.018 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const br = makeMesh(`knee_side_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matFrame);
        br.position.set(sx * 0.34 * S, L.baseH + 0.065 * S, 0);
        animGroup.add(br);
    }
    bracketGeo.dispose();

    // 2. Lower Tibia Yoke Spine, Dual Clevis Forks & Recessed Shin Guard
    const lowerSpine = markNamedPart(makeMesh('knee_lower_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.52 * S, 0.36 * S, 0.035 * S, 2, L.smooth)), matFrame));
    lowerSpine.position.set(0, L.baseH + 0.24 * S, -0.02 * S);
    animGroup.add(lowerSpine);

    const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clevisThick, 0.48 * S, 0.34 * S, 0.028 * S, 2, L.smooth));
    for (const sx of [-1, 1]) {
        const clevis = markNamedPart(makeMesh(`knee_clevis_${sx > 0 ? 'l' : 'r'}`, clevisGeo, matFrame));
        clevis.position.set(sx * L.clevisHalfX, L.axleY - 0.14 * S, 0);
        animGroup.add(clevis);
    }
    clevisGeo.dispose();

    const shinGuard = markNamedPart(makeMesh('knee_shin_guard', bakeConvexEdgeHighlight(makeRecessedPanel(0.42 * S, 0.38 * S, 0.12 * S, 0.048 * S, 0.032 * S, 0.012 * S, { face: '+z' })), matArmor));
    shinGuard.position.set(0, L.baseH + 0.24 * S, 0.19 * S);
    animGroup.add(shinGuard);

    const matShinStencil = makeCanvasDecal('mat_knee_shin_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1A1E26';
        ctx2d.fillRect(14, 18, w - 28, h - 36);
        ctx2d.fillStyle = '#F5B82E';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h - 22);
            ctx2d.lineTo(i * 44 + 22, h - 22);
            ctx2d.lineTo(i * 44 + 38, h - 54);
            ctx2d.lineTo(i * 44 + 16, h - 54);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('KJ-09 HYD', w * 0.5, 76, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('MAX 420 BAR', w * 0.5, 114, w - 48);
    }, { width: 256, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('knee_shin_stencil', shinGuard, matShinStencil, [0.28 * S, 0.21 * S], { face: '+z', insideRecess: true, recessDepth: 0.032 * S, surfaceOffset: 0.005 * S, parent: animGroup });

    // Rear cooling fins on lower spine (back_34 detail)
    const finGeo = makeRoundedBox(0.30 * S, 0.026 * S, 0.065 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`knee_cooling_fin_${i + 1}`, finGeo, matArmor);
        fin.position.set(0, L.baseH + 0.12 * S + i * 0.085 * S, -0.21 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 3. Central Concentric Rotary Drive Gear & Axle Drum (gear_pivot, X-axis spin)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(teethCount, L.rGear, L.rGear * 0.80, 0.46), 0.075 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
        const cog = markNamedPart(makeMesh(`knee_drive_gear_${sx > 0 ? 'l' : 'r'}`, cogGeo, matGearX));
        cog.position.set(sx * L.gearOffsetX, 0, 0);
        gearPivot.add(cog);
    }
    cogGeo.dispose();

    const axleDrumGeo = makeLatheProfile([
        [0, -0.36 * S], [L.rAxle * 0.86, -0.36 * S], [L.rAxle * 0.86, -0.31 * S],
        [L.rAxle, -0.29 * S], [L.rAxle, 0.29 * S],
        [L.rAxle * 0.86, 0.31 * S], [L.rAxle * 0.86, 0.36 * S], [0, 0.36 * S]
    ], 16);
    const axleDrum = markNamedPart(makeMesh('knee_axle_drum', axleDrumGeo, matDrumY));
    axleDrum.rotation.z = Math.PI * 0.5;
    gearPivot.add(axleDrum);
    axleDrumGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S], [0.078 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const cap = makeMesh(`knee_hub_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matFrame);
        cap.rotation.z = -sx * Math.PI * 0.5;
        cap.position.set(sx * 0.345 * S, 0, 0);
        gearPivot.add(cap);
    }
    capGeo.dispose();

    // 4. Articulated Upper Femur Yoke (femur_pivot + zeroed rest pose offset)
    const femurPivot = markNamedPart(mountPivotAtLocal('femur_pivot', animGroup, [0, L.axleY, 0], {
        role: 'knee_hinge', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-15, 75] }
    }));
    const femurFlexOffset = makeOffsetGroup(femurPivot, 'femur_flex_offset', { rot: [L.flexRad, 0, 0] });

    const femurCore = markNamedPart(makeMesh('knee_femur_core', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.femurLen, 0.34 * S, 0.034 * S, 2, L.smooth)), matArmor));
    femurCore.position.set(0, L.femurLen * 0.50, 0);
    femurFlexOffset.add(femurCore);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.44 * S, 0.30 * S, 0.022 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`knee_femur_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sx * 0.175 * S, 0.24 * S, 0);
        femurFlexOffset.add(cheek);
    }
    cheekGeo.dispose();

    const upperFlangeGeo = makeLatheProfile([
        [0, 0], [L.rFlange, 0], [L.rFlange, 0.055 * S], [L.rFlange * 0.78, 0.075 * S],
        [L.rFlange * 0.78, 0.135 * S], [L.rFlange * 0.52, 0.135 * S], [0, 0.135 * S]
    ], 16);
    const upperFlange = markNamedPart(makeMesh('knee_upper_flange', upperFlangeGeo, matFrame));
    upperFlange.position.set(0, L.femurLen - 0.02 * S, 0);
    femurFlexOffset.add(upperFlange);
    upperFlangeGeo.dispose();

    for (let b = 0; b < 4; b++) {
        const ang = (b * Math.PI * 0.5) + Math.PI * 0.25;
        const uBolt = makeMesh(`knee_upper_bolt_${b + 1}`, boltGeo, matChrome);
        uBolt.position.set(Math.cos(ang) * (L.rFlange * 0.80), L.femurLen + 0.050 * S, Math.sin(ang) * (L.rFlange * 0.80));
        femurFlexOffset.add(uBolt);
    }
    boltGeo.dispose();

    // 5. Coupled Twin Hydraulic Telescoping Pistons (look_at_pair across knee joint)
    const lugGeo = makeRoundedBox(0.095 * S, 0.085 * S, 0.12 * S, 0.016 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const botLug = makeMesh(`knee_piston_lug_bot_${tag}`, lugGeo, matFrame);
        botLug.position.set(sx * L.pistonX, L.pistonBotY, L.pistonBotZ + 0.03 * S);
        animGroup.add(botLug);

        const topLug = makeMesh(`knee_piston_lug_top_${tag}`, lugGeo, matFrame);
        topLug.position.set(sx * L.pistonX, L.pistonTopLocalY, L.pistonTopLocalZ + 0.03 * S);
        femurFlexOffset.add(topLug);

        buildTelescopingPiston(
            `knee_piston_${tag}`,
            animGroup, [sx * L.pistonX, L.pistonBotY, L.pistonBotZ],
            femurFlexOffset, [sx * L.pistonX, L.pistonTopLocalY, L.pistonTopLocalZ],
            [L.rCyl, L.rRod],
            { cylinder: matArmor, rod: matChrome },
            { embed: 0.025 * S, maxStrokeRatio: 1.65 }
        );
    }
    lugGeo.dispose();

    // 6. Optional Front Patella Armor Shield (structure toggle knob)
    if (hasArmorShield) {
        const patellaShield = markNamedPart(makeMesh('knee_patella_shield', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.36 * S, 0.14 * S, 0.036 * S, 2, L.smooth, 0.86)), matArmor));
        patellaShield.position.set(0, 0.09 * S, 0.23 * S);
        patellaShield.rotation.x = -0.14;
        femurFlexOffset.add(patellaShield);

        const patellaCrest = makeMesh('knee_patella_crest', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.08 * S, 0.020 * S, 2, 2.4)), matFrame);
        patellaCrest.position.set(0, 0.16 * S, 0.29 * S);
        patellaCrest.rotation.x = -0.14;
        femurFlexOffset.add(patellaCrest);

        const bumperGeo = makeRoundedBox(0.075 * S, 0.22 * S, 0.11 * S, 0.018 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            const bumper = makeMesh(`knee_patella_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matFrame);
            bumper.position.set(sx * 0.23 * S, 0.08 * S, 0.21 * S);
            femurFlexOffset.add(bumper);
        }
        bumperGeo.dispose();

        const sensorBar = makeMesh('knee_patella_sensor_bar', makeRoundedBox(0.24 * S, 0.036 * S, 0.045 * S, 0.008 * S, 1, 2.5), matGlow, false);
        sensorBar.position.set(0, 0.26 * S, 0.245 * S);
        femurFlexOffset.add(sensorBar);

        const matPatellaMark = makeCanvasDecal('mat_knee_patella_mark', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = '#181C24';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#181C24';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('MK-IV', w * 0.5, 92, w - 56);
        }, { width: 256, height: 144 });
        mountSurfaceDecal('knee_patella_decal', patellaShield, matPatellaMark, [0.24 * S, 0.13 * S], { face: '+z', offsetUV: [0, -0.07 * S], surfaceOffset: 0.005 * S, parent: femurFlexOffset });
    }

    // 7. Hero Asymmetry: Left Hydraulic Manifold + Circular Pressure Gauge + Braided Hose (+X)
    const manifoldBlock = markNamedPart(makeMesh('knee_manifold_block', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.22 * S, 0.22 * S, 0.022 * S, 2, 2.5)), matFrame));
    manifoldBlock.position.set(0.32 * S, L.baseH + 0.24 * S, 0.04 * S);
    animGroup.add(manifoldBlock);

    const gaugeHousingGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.048 * S], [L.rGauge * 0.86, 0.056 * S], [0, 0.056 * S]
    ], 16);
    const gaugeHousing = makeMesh('knee_gauge_housing', gaugeHousingGeo, matChrome);
    gaugeHousing.rotation.z = -Math.PI * 0.5;
    gaugeHousing.position.set(0.39 * S, L.baseH + 0.26 * S, 0.05 * S);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matPressureGauge = makeCanvasDecal('mat_knee_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.5, 0.7); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.52);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('knee_gauge_dial', gaugeHousing, matPressureGauge, [L.rGauge * 1.54, L.rGauge * 1.54], { face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

    const hoseGeo = makeTaperedTube([
        [0.34 * S, L.baseH + 0.14 * S, 0.06 * S],
        [0.42 * S, L.baseH + 0.08 * S, -0.04 * S],
        [0.38 * S, L.baseH + 0.22 * S, -0.18 * S],
        [0.24 * S, L.pistonBotY, L.pistonBotZ + 0.04 * S]
    ], 0.026 * S, 16, 10);
    animGroup.add(makeMesh('knee_hydraulic_hose', hoseGeo, matHose));
    hoseGeo.dispose();

    // 8. Hero Asymmetry: Right Status Telemetry Beacon Pod (-X)
    const beaconPod = markNamedPart(makeMesh('knee_beacon_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.16 * S, 0.020 * S, 2, 2.5)), matFrame));
    beaconPod.position.set(-0.31 * S, L.baseH + 0.26 * S, 0.04 * S);
    animGroup.add(beaconPod);

    const beaconLens = makeMesh('knee_beacon_lens', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
    beaconLens.position.set(-0.31 * S, L.baseH + 0.36 * S, 0.04 * S);
    animGroup.add(beaconLens);

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0.40 * S, L.baseH + 0.24 * S, -0.06 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', femurFlexOffset, [0, L.femurLen + 0.12 * S, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, lowerSpine, shinGuard, manifoldBlock, beaconPod], { name: 'col_knee_lower', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(femurFlexOffset, { name: 'col_knee_upper', type: 'box', parentNode: femurFlexOffset, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}