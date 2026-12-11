// Asset: flying_blade_manhack | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'flying_blade_manhack',
    name: 'Flying Blade Manhack',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hover_drone', 'pipe_ports'],
    sceneTags: ['manhack', 'drone', 'flying', 'blade', 'rotor', 'scifi', 'security', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'combine_slate', options: ['combine_slate', 'hazard_amber', 'stealth_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasShroudGuard: { type: 'boolean', group: 'structure', default: true },
        hasRearThruster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Patrol Slate 3-Blade', values: { colorway: 'combine_slate', accentColor: '', bladeCount: 3, hasShroudGuard: true, hasRearThruster: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Twin-Blade', values: { colorway: 'stealth_obsidian', accentColor: '', bladeCount: 2, hasShroudGuard: false, hasRearThruster: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Quad-Blade', values: { colorway: 'hazard_amber', accentColor: '', bladeCount: 4, hasShroudGuard: true, hasRearThruster: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Hunter Mode', values: { colorway: 'combine_slate', accentColor: '#FF3B6B', bladeCount: 3, hasShroudGuard: true, hasRearThruster: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Rotor Interceptor', values: { colorway: 'hazard_amber', accentColor: '#00E5FF', bladeCount: 4, hasShroudGuard: false, hasRearThruster: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['security_scanner_drone', 'autonomous_sentry_turret', 'orbital_repair_bot', 'plasma_charging_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['combine_slate', 'hazard_amber', 'stealth_obsidian'], 'combine_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 2, 4, 3);
    const hasShroudGuard = options.hasShroudGuard !== undefined ? Boolean(options.hasShroudGuard) : true;
    const hasRearThruster = options.hasRearThruster !== undefined ? Boolean(options.hasRearThruster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasShroudGuard, hasRearThruster, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        combine_slate: { armor: '#4E5968', frame: '#2E343E', hardware: '#C49A45', blade: '#C6D2DE', rubber: '#22262E', glow: '#FF3B4E' },
        hazard_amber: { armor: '#D68928', frame: '#323842', hardware: '#B8C4D0', blade: '#D4DFE8', rubber: '#1F232A', glow: '#FF9E2C' },
        stealth_obsidian: { armor: '#343B46', frame: '#22262F', hardware: '#8E9AA8', blade: '#AEB9C6', rubber: '#1B1E24', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.combine_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bladeCount,
        hasShroudGuard,
        hasRearThruster,
        rotorY: 0.34 * S,
        rCore: 0.085 * S,
        rHub: 0.135 * S,
        rBlade: 0.44 * S,
        rShroud: 0.525 * S,
        rGyro: 0.155 * S,
        rLens: 0.058 * S,
        rGaugeCap: 0.068 * S,
        cowlY: 0.505 * S,
        cowlW: 0.32 * S,
        cowlH: 0.135 * S,
        cowlD: 0.38 * S,
        ventralY: 0.145 * S,
        spineZ: -0.515 * S,
        thrusterZ: -0.595 * S,
        skidHalfX: 0.155 * S
    });

    const matArmor = makeMat('mat_mh_armor', 'primary_surface', {
        color: pal.armor,
        roughness: Math.min(0.42, roleProfile.roughnessLadder.armorOrPaint || 0.36),
        metalness: 0.38,
        hdrMetalness: 0.72,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_mh_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.48,
        hdrMetalness: 0.80,
        microKind: 'panel_lines'
    });
    const matHardware = makeMat('mat_mh_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_mh_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matBlade = makeMat('mat_mh_blade', 'metal_hardware', {
        color: pal.blade,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matRotorHub = makeMat('mat_mh_rotor_hub', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.36,
        metalness: 0.52,
        hdrMetalness: 0.84,
        aoAxis: 'radial_y'
    });
    const matGyroRing = makeMat('mat_mh_gyro_ring', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_mh_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.44,
        depthWrite: false
    });
    const matGlow = makeMat('mat_mh_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matBladeTip = makeMat('mat_mh_blade_tip', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.12,
        aoAxis: 'radial_y',
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.combine_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mh_armor) matByName.mat_mh_armor.color.set(p.armor);
        if (matByName.mat_mh_frame) matByName.mat_mh_frame.color.set(p.frame);
        if (matByName.mat_mh_hardware) matByName.mat_mh_hardware.color.set(p.hardware);
        if (matByName.mat_mh_blade) matByName.mat_mh_blade.color.set(p.blade);
        if (matByName.mat_mh_rotor_hub) matByName.mat_mh_rotor_hub.color.set(p.frame);
        if (matByName.mat_mh_gyro_ring) matByName.mat_mh_gyro_ring.color.set(p.hardware);
        if (matByName.mat_mh_glow) {
            matByName.mat_mh_glow.color.set(g);
            setDayEmissive(matByName.mat_mh_glow, g, 0.38);
            setNightEmissive(matByName.mat_mh_glow, g, 1.55);
        }
        if (matByName.mat_mh_blade_tip) {
            matByName.mat_mh_blade_tip.color.set(g);
            setDayEmissive(matByName.mat_mh_blade_tip, g, 0.28);
            setNightEmissive(matByName.mat_mh_blade_tip, g, 1.35);
        }
    });

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'hover_bob',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.045 * S, bobHz: 0.85 }
    }));

    // --- 1. Central Vertical Stator Core & Ventral Pod ---
    const statorGeo = makeLatheProfile([
        [0, 0.07 * S],
        [0.095 * S, 0.07 * S],
        [0.125 * S, 0.11 * S],
        [0.125 * S, 0.20 * S],
        [0.092 * S, 0.23 * S],
        [L.rCore * 0.78, 0.245 * S],
        [L.rCore * 0.78, 0.435 * S],
        [0.105 * S, 0.455 * S],
        [0.13 * S, 0.49 * S],
        [0.115 * S, 0.565 * S],
        [0, 0.58 * S]
    ], 16);
    const statorCore = markNamedPart(makeMesh('mh_stator_core', statorGeo, matFrame));
    floatPivot.add(statorCore);
    statorGeo.dispose();

    const ventralCollarGeo = makeLatheProfile([
        [0, 0.055 * S],
        [0.072 * S, 0.055 * S],
        [0.088 * S, 0.075 * S],
        [0.135 * S, 0.125 * S],
        [0.135 * S, 0.175 * S],
        [0.112 * S, 0.205 * S],
        [0, 0.205 * S]
    ], 16);
    const ventralPod = markNamedPart(makeMesh('mh_ventral_pod', ventralCollarGeo, matArmor));
    floatPivot.add(ventralPod);
    ventralCollarGeo.dispose();

    // Twin rubberized landing skids resting cleanly on y = 0
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skidGeo = makeTaperedTube([
            [sgn * L.skidHalfX, 0.042 * S, -0.17 * S],
            [sgn * L.skidHalfX, 0.022 * S, -0.09 * S],
            [sgn * L.skidHalfX, 0.022 * S, 0.11 * S],
            [sgn * L.skidHalfX, 0.056 * S, 0.19 * S]
        ], [0.018 * S, 0.022 * S, 0.022 * S, 0.016 * S], 14, 10, { profile: 'round' });
        floatPivot.add(makeMesh(`mh_landing_skid_${tag}`, skidGeo, matRubber));
        skidGeo.dispose();

        for (const zOff of [-0.075 * S, 0.075 * S]) {
            const zTag = zOff > 0 ? 'f' : 'b';
            makeStrutBetween(
                `mh_skid_strut_${tag}_${zTag}`,
                [sgn * 0.095 * S, 0.135 * S, zOff * 0.65],
                [sgn * L.skidHalfX, 0.028 * S, zOff],
                [0.016 * S, 0.013 * S],
                matFrame,
                { embed: 0.018 * S, radialSeg: 8, parent: floatPivot }
            );
        }
    }

    // --- 2. Upper Armored Cowl & Forward Optical Scanner ---
    const cowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cowlW, L.cowlH, L.cowlD, 0.032 * S, 2, 2.45, 0.90));
    const upperCowl = markNamedPart(makeMesh('mh_upper_cowl', cowlGeo, matArmor));
    upperCowl.position.set(0, L.cowlY, 0.03 * S);
    floatPivot.add(upperCowl);
    cowlGeo.dispose();

    const cowlCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.048 * S, 0.29 * S, 0.014 * S, 2, 2.5));
    const cowlCrest = makeMesh('mh_cowl_crest', cowlCrestGeo, matFrame);
    cowlCrest.position.set(0, L.cowlY + L.cowlH * 0.5 + 0.014 * S, -0.01 * S);
    floatPivot.add(cowlCrest);
    cowlCrestGeo.dispose();

    // Recessed forward optical bay on +Z face
    const scannerBayGeo = makeRecessedPanel(0.20 * S, 0.096 * S, 0.065 * S, 0.022 * S, 0.026 * S, 0.008 * S, { upAxis: '+z' });
    const scannerBay = markNamedPart(makeMesh('mh_scanner_bay', scannerBayGeo, matFrame));
    scannerBay.position.set(0, L.cowlY - 0.004 * S, 0.03 * S + L.cowlD * 0.5 + 0.008 * S);
    floatPivot.add(scannerBay);
    scannerBayGeo.dispose();

    const lensBezelGeo = makeLatheProfile([
        [0, 0],
        [L.rLens * 1.18, 0],
        [L.rLens * 1.18, 0.026 * S],
        [L.rLens * 0.92, 0.036 * S],
        [0, 0.036 * S]
    ], 16);
    lensBezelGeo.rotateX(Math.PI * 0.5);
    const lensBezel = makeMesh('mh_lens_bezel', lensBezelGeo, matHardware);
    lensBezel.position.set(0, L.cowlY - 0.004 * S, 0.03 * S + L.cowlD * 0.5 + 0.016 * S);
    floatPivot.add(lensBezel);
    lensBezelGeo.dispose();

    const lensCore = makeMesh('mh_optical_core', new THREE.SphereGeometry(L.rLens * 0.72, 12, 10), matGlow, false);
    lensCore.position.set(0, L.cowlY - 0.004 * S, 0.03 * S + L.cowlD * 0.5 + 0.036 * S);
    lensCore.scale.set(1, 1, 0.65);
    floatPivot.add(lensCore);

    const lensGlass = makeMesh('mh_optical_glass', new THREE.SphereGeometry(L.rLens * 0.92, 14, 10), matGlass, false);
    lensGlass.position.set(0, L.cowlY - 0.004 * S, 0.03 * S + L.cowlD * 0.5 + 0.040 * S);
    lensGlass.scale.set(1, 1, 0.68);
    floatPivot.add(lensGlass);

    for (const sgn of [-1, 1]) {
        const dotLed = makeMesh(`mh_rangefinder_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.014 * S, 8, 6), matGlow, false);
        dotLed.position.set(sgn * 0.078 * S, L.cowlY + 0.022 * S, 0.03 * S + L.cowlD * 0.5 + 0.034 * S);
        floatPivot.add(dotLed);
    }

    // Procedural top cowl stencil decal
    const matCowlDecal = makeCanvasDecal('mat_mh_cowl_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#191D24';
        ctx2d.fillRect(18, 22, w - 36, h - 44);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(24, 28, w - 48, h - 56);
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(38 + i * 74, 42, 38, 22);
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MH-07', w * 0.5, h * 0.54, w - 80);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('CAUTION ROTOR', w * 0.5, h * 0.78, w - 80);
    }, {
        width: 512, height: 256, transparent: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('mh_cowl_stencil', cowlCrest, matCowlDecal, [0.145 * S, 0.21 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: floatPivot
    });

    // Chunky hex bolts on upper cowl corners
    const boltGeo = makeRoundedBox(0.028 * S, 0.018 * S, 0.028 * S, 0.005 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`mh_cowl_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
            bolt.position.set(sx * 0.125 * S, L.cowlY + L.cowlH * 0.5 + 0.004 * S, 0.03 * S + sz * 0.135 * S);
            floatPivot.add(bolt);
        }
    }
    boltGeo.dispose();

    // --- 3. Rear C-Spine Yoke (Strictly Outside 360° Blade Sweep Cylinder) ---
    const spineGeo = makeTaperedTube([
        [0, L.cowlY + 0.01 * S, -0.14 * S],
        [0, L.cowlY + 0.01 * S, L.spineZ + 0.04 * S],
        [0, L.rotorY + 0.10 * S, L.spineZ],
        [0, L.rotorY - 0.10 * S, L.spineZ],
        [0, L.ventralY + 0.02 * S, L.spineZ + 0.04 * S],
        [0, L.ventralY + 0.01 * S, -0.10 * S]
    ], [0.042 * S, 0.046 * S, 0.048 * S, 0.048 * S, 0.044 * S, 0.038 * S], 22, 10, { profile: 'rect', squareness: 0.65 });
    const rearSpine = markNamedPart(makeMesh('mh_rear_spine', spineGeo, matFrame));
    floatPivot.add(rearSpine);
    spineGeo.dispose();

    // Rear circular charge gauge cap mounted on the C-spine back face
    const gaugeCapGeo = makeLatheProfile([
        [0, 0],
        [L.rGaugeCap, 0],
        [L.rGaugeCap, 0.024 * S],
        [L.rGaugeCap * 0.88, 0.034 * S],
        [0, 0.034 * S]
    ], 16);
    gaugeCapGeo.rotateX(-Math.PI * 0.5);
    const gaugeCap = makeMesh('mh_rear_gauge_cap', gaugeCapGeo, matHardware);
    gaugeCap.position.set(0, L.rotorY, L.spineZ - 0.032 * S);
    floatPivot.add(gaugeCap);
    gaugeCapGeo.dispose();

    const matRearGauge = makeCanvasDecal('mat_mh_rear_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.75, Math.PI * 2.05); ctx2d.stroke();
        ctx2d.strokeStyle = '#EEF5FB';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.30); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const gaugeDia = L.rGaugeCap * 2 * 0.84;
    mountSurfaceDecal('mh_rear_gauge_dial', gaugeCap, matRearGauge, [gaugeDia, gaugeDia], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: floatPivot
    });

    // --- 4. High-Speed Spinning Razor Blade Assembly (rotor_pivot) ---
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', floatPivot, [0, L.rotorY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.055 * S],
        [L.rHub * 0.78, -0.055 * S],
        [L.rHub, -0.032 * S],
        [L.rHub, 0.032 * S],
        [L.rHub * 0.78, 0.055 * S],
        [0, 0.055 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('mh_rotor_hub', hubGeo, matRotorHub)));
    hubGeo.dispose();

    const driveCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rHub * 1.12, L.rHub * 0.94, 0.48), 0.022 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }));
    const driveCog = makeMesh('mh_rotor_drive_cog', driveCogGeo, matGyroRing);
    driveCog.position.set(0, -0.042 * S, 0);
    rotorPivot.add(driveCog);
    driveCogGeo.dispose();

    // Swept scimitar razor blade profile in 2D (extruded along Y, centered on hub root -> rBlade)
    const bladeProfile = [
        [L.rHub * 0.86, -0.028 * S],
        [L.rBlade * 0.56, -0.044 * S],
        [L.rBlade * 0.86, -0.032 * S],
        [L.rBlade, 0.008 * S],
        [L.rBlade * 0.91, 0.048 * S],
        [L.rBlade * 0.62, 0.034 * S],
        [L.rBlade * 0.52, 0.052 * S],
        [L.rBlade * 0.34, 0.032 * S],
        [L.rHub * 0.86, 0.028 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeProfile, 0.018 * S, 0.004 * S, { axis: 'y', bevelSegments: 1, cornerRadius: 0.006 * S }));
    const clampGeo = makeRoundedBox(0.085 * S, 0.046 * S, 0.072 * S, 0.010 * S, 1, 2.5);
    const tipGeo = makeRoundedBox(0.058 * S, 0.022 * S, 0.024 * S, 0.004 * S, 1, 2.5);

    for (let i = 0; i < L.bladeCount; i++) {
        const ang = (i * Math.PI * 2) / L.bladeCount;
        const bladeArm = makeGroup(`mh_blade_arm_${i + 1}`);
        bladeArm.rotation.y = ang;
        rotorPivot.add(bladeArm);

        const clampMesh = makeMesh(`mh_blade_clamp_${i + 1}`, clampGeo, matRotorHub);
        clampMesh.position.set(L.rHub * 0.98, 0, 0);
        bladeArm.add(clampMesh);

        const pitchCarrier = makeGroup(`mh_blade_pitch_${i + 1}`);
        pitchCarrier.rotation.x = 0.16;
        bladeArm.add(pitchCarrier);

        const bladeMesh = markNamedPart(makeMesh(`mh_razor_blade_${i + 1}`, bladeGeo, matBlade));
        pitchCarrier.add(bladeMesh);

        const tipMesh = makeMesh(`mh_blade_tip_${i + 1}`, tipGeo, matBladeTip, false);
        tipMesh.position.set(L.rBlade * 0.87, 0, 0.016 * S);
        tipMesh.rotation.y = -0.32;
        pitchCarrier.add(tipMesh);
    }
    bladeGeo.dispose();
    clampGeo.dispose();
    tipGeo.dispose();

    // --- 5. Counter-Rotating Upper Gyro Ring (ring_inner_pivot) ---
    const gyroPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', floatPivot, [0, L.rotorY + 0.095 * S, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -90, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gyroRingGeo = new THREE.TorusGeometry(L.rGyro, 0.014 * S, 8, 24);
    gyroRingGeo.rotateX(Math.PI * 0.5);
    gyroPivot.add(makeMesh('mh_gyro_ring', gyroRingGeo, matGyroRing));
    gyroRingGeo.dispose();

    const vaneGeo = makeRoundedBox(0.068 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5);
    for (let v = 0; v < 4; v++) {
        const va = v * Math.PI * 0.5;
        const vane = makeMesh(`mh_gyro_vane_${v + 1}`, vaneGeo, matRotorHub);
        vane.position.set(Math.cos(va) * (L.rGyro * 0.72), 0, Math.sin(va) * (L.rGyro * 0.72));
        vane.rotation.y = -va;
        gyroPivot.add(vane);
    }
    vaneGeo.dispose();

    // --- 6. Optional Armored Bumper Shroud & Front Ram Fangs (Structure Knob) ---
    let shroudGroup = null;
    if (L.hasShroudGuard) {
        shroudGroup = makeGroup('mh_shroud_guard_group');
        floatPivot.add(shroudGroup);

        const fangProfile = [
            [0, -0.028 * S],
            [0.145 * S, -0.016 * S],
            [0.175 * S, 0.004 * S],
            [0.115 * S, 0.032 * S],
            [0, 0.028 * S]
        ];
        const fangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fangProfile, 0.026 * S, 0.005 * S, { axis: 'y', bevelSegments: 1 }));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const arcPts = [];
            const arcSteps = 9;
            for (let k = 0; k <= arcSteps; k++) {
                const t = k / arcSteps;
                const theta = (-0.36 + t * 0.76) * Math.PI; // -65 deg (rear-side) to +72 deg (front-side)
                arcPts.push([sgn * Math.cos(theta) * L.rShroud, L.rotorY, Math.sin(theta) * L.rShroud]);
            }
            const arcGeo = makeTaperedTube(arcPts, 0.032 * S, 18, 10, { profile: 'rect', squareness: 0.7 });
            shroudGroup.add(markNamedPart(makeMesh(`mh_shroud_arc_${tag}`, arcGeo, matArmor)));
            arcGeo.dispose();

            // Upper & lower support pylons bridging outside the rotor plane
            const midArcX = sgn * L.rShroud;
            makeStrutBetween(
                `mh_shroud_pylon_top_${tag}`,
                [sgn * (L.cowlW * 0.44), L.cowlY - 0.01 * S, 0.02 * S],
                [midArcX, L.rotorY + 0.012 * S, 0.02 * S],
                [0.024 * S, 0.020 * S],
                matFrame,
                { embed: 0.022 * S, radialSeg: 8, parent: shroudGroup }
            );
            makeStrutBetween(
                `mh_shroud_pylon_bot_${tag}`,
                [sgn * 0.115 * S, L.ventralY + 0.025 * S, 0.02 * S],
                [midArcX, L.rotorY - 0.012 * S, 0.02 * S],
                [0.022 * S, 0.018 * S],
                matFrame,
                { embed: 0.022 * S, radialSeg: 8, parent: shroudGroup }
            );

            // Front ram-fang pincer mounted on forward tip of each bumper arc
            const frontPt = arcPts[arcPts.length - 1];
            const fang = makeMesh(`mh_ram_fang_${tag}`, fangGeo, matHardware);
            fang.position.set(frontPt[0] - sgn * 0.01 * S, L.rotorY, frontPt[2]);
            fang.rotation.y = -Math.PI * 0.5 + sgn * 0.24;
            shroudGroup.add(fang);

            // Rubberized outer bumper pad
            const padGeo = makeRoundedBox(0.034 * S, 0.056 * S, 0.14 * S, 0.010 * S, 1, 2.5);
            const pad = makeMesh(`mh_bumper_pad_${tag}`, padGeo, matRubber);
            pad.position.set(sgn * (L.rShroud + 0.022 * S), L.rotorY, 0.02 * S);
            shroudGroup.add(pad);
            padGeo.dispose();
        }
        fangGeo.dispose();
    }

    // --- 7. Optional Rear Vectored Thruster Pod & Asymmetric Dorsal Antenna (Structure Knob) ---
    if (L.hasRearThruster) {
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.17 * S, 0.13 * S, 0.024 * S, 2, 2.5));
        const thrusterPod = markNamedPart(makeMesh('mh_thruster_pod', podGeo, matArmor));
        thrusterPod.position.set(0, L.rotorY + 0.115 * S, L.thrusterZ + 0.035 * S);
        floatPivot.add(thrusterPod);
        podGeo.dispose();

        const nozzleGeo = makeLatheProfile([
            [0.036 * S, 0],
            [0.062 * S, 0],
            [0.068 * S, 0.035 * S],
            [0.052 * S, 0.085 * S],
            [0.038 * S, 0.085 * S],
            [0.038 * S, 0.025 * S],
            [0, 0.025 * S]
        ], 14);
        nozzleGeo.rotateX(-Math.PI * 0.5);
        const nozzle = markNamedPart(makeMesh('mh_thruster_nozzle', nozzleGeo, matFrame));
        nozzle.position.set(0, L.rotorY + 0.115 * S, L.thrusterZ - 0.015 * S);
        floatPivot.add(nozzle);
        nozzleGeo.dispose();

        const coreGlow = makeMesh('mh_thruster_core', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
        coreGlow.position.set(0, L.rotorY + 0.115 * S, L.thrusterZ - 0.048 * S);
        coreGlow.scale.set(1, 1, 0.55);
        floatPivot.add(coreGlow);

        const finGeo = makeRoundedBox(0.155 * S, 0.018 * S, 0.048 * S, 0.004 * S, 1, 2.5);
        for (let f = 0; f < 4; f++) {
            const fin = makeMesh(`mh_cooling_fin_${f + 1}`, finGeo, matHardware);
            fin.position.set(0, L.rotorY - 0.145 * S + f * 0.036 * S, L.spineZ - 0.042 * S);
            floatPivot.add(fin);
        }
        finGeo.dispose();

        // Asymmetric dorsal telemetry antenna on +X upper-rear shoulder
        const antBaseGeo = makeLatheProfile([[0.028 * S, 0], [0.028 * S, 0.026 * S], [0.018 * S, 0.042 * S], [0, 0.042 * S]], 10);
        const antBase = makeMesh('mh_antenna_base', antBaseGeo, matHardware);
        antBase.position.set(0.105 * S, L.cowlY + L.cowlH * 0.5 - 0.005 * S, -0.105 * S);
        floatPivot.add(antBase);
        antBaseGeo.dispose();

        const whipGeo = makeTaperedTube([
            [0.105 * S, L.cowlY + L.cowlH * 0.5 + 0.028 * S, -0.105 * S],
            [0.125 * S, L.cowlY + L.cowlH * 0.5 + 0.12 * S, -0.135 * S],
            [0.145 * S, L.cowlY + L.cowlH * 0.5 + 0.21 * S, -0.175 * S]
        ], [0.010 * S, 0.007 * S, 0.005 * S], 10, 6);
        floatPivot.add(makeMesh('mh_telemetry_whip', whipGeo, matFrame));
        whipGeo.dispose();

        const antTip = makeMesh('mh_antenna_beacon', new THREE.SphereGeometry(0.018 * S, 8, 6), matGlow, false);
        antTip.position.set(0.145 * S, L.cowlY + L.cowlH * 0.5 + 0.218 * S, -0.175 * S);
        floatPivot.add(antTip);
    }

    // --- 8. Standard Sockets & Analytical Colliders ---
    addSocket('port_a', floatPivot, [0, 0.055 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', floatPivot, [0, L.rotorY, L.spineZ - 0.068 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', floatPivot, [0, L.rotorY + 0.115 * S, L.hasRearThruster ? L.thrusterZ - 0.10 * S : L.spineZ - 0.06 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('vfx_status', floatPivot, [0, L.cowlY + L.cowlH * 0.5 + 0.06 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([statorCore, upperCowl, ventralPod, rearSpine], { name: 'col_manhack_core', type: 'box', parentNode: floatPivot, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_manhack_rotor', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });
    if (shroudGroup) {
        addAutoCollider(shroudGroup, { name: 'col_manhack_shroud', type: 'box', parentNode: floatPivot, layer: 'mechanism' });
    }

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