// Asset: pulse_barrier_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Tactical Pulse Barrier Shield (scifi_trooper · vinyl_chibi · 5-Layer Hero Anatomy)
// Rig: handheld_showcase (grip-center [0,0,0], +Z shield face, -Z ergonomic harness, core_pivot + ring_1_pivot)

export const meta = {
    id: 'pulse_barrier_shield',
    name: 'Pulse Barrier Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'energy_barrier', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'barrier', 'scifi', 'tactical', 'pulse', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.78, step: 0.06 },
        shieldHeight: { type: 'number', group: 'proportion', default: 0.92, min: 0.74, max: 1.10, step: 0.06 },
        emitterStyle: { type: 'select', group: 'structure', default: 'wing_pylons', options: ['compact_rim', 'wing_pylons', 'heavy_bastion'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aegis Pulse Barrier',
            values: { rarity: 'legendary', accentColor: '', shieldWidth: 0.62, shieldHeight: 0.92, emitterStyle: 'wing_pylons', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Recon Buckler Rim',
            values: { rarity: 'rare', accentColor: '', shieldWidth: 0.48, shieldHeight: 0.74, emitterStyle: 'compact_rim', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Siege Bastion Wall',
            values: { rarity: 'legendary', accentColor: '', shieldWidth: 0.78, shieldHeight: 1.10, emitterStyle: 'heavy_bastion', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Overcharged Night Guard',
            values: { rarity: 'epic', accentColor: '#00E5FF', shieldWidth: 0.64, shieldHeight: 0.94, emitterStyle: 'wing_pylons', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Vanguard Breach Shield',
            values: { rarity: 'epic', accentColor: '#FF9E2C', shieldWidth: 0.72, shieldHeight: 0.84, emitterStyle: 'heavy_bastion', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['pulse_tactical_carbine', 'cyber_breacher_trooper', 'plasma_shock_baton', 'tactical_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldWidth = clamp(options.shieldWidth, 0.48, 0.78, 0.62);
    const shieldHeight = clamp(options.shieldHeight, 0.74, 1.10, 0.92);
    const emitterStyle = pick(options.emitterStyle, ['compact_rim', 'wing_pylons', 'heavy_bastion'], 'wing_pylons');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldWidth, shieldHeight, emitterStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { chassis: '#5A6B7C', frame: '#2E343D', trim: '#B8C4D0', grip: '#262A30', strap: '#3E4856', glow: '#00E5FF', field: '#6CE8FF' },
        epic: { chassis: '#3B4254', frame: '#232732', trim: '#A0ACC0', grip: '#25262E', strap: '#483D66', glow: '#A371F7', field: '#C29BFF' },
        legendary: { chassis: '#E4EAF0', frame: '#2D333D', trim: '#D4A24C', grip: '#252930', strap: '#2F5FA8', glow: '#00E5FF', field: '#7AEBFF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);
    const fieldHex = resolveHex(accentColor, pal.field);

    const hasPylons = emitterStyle === 'wing_pylons' || emitterStyle === 'heavy_bastion';
    const isBastion = emitterStyle === 'heavy_bastion';

    const L = strictLayout({
        S,
        w: shieldWidth * S,
        h: shieldHeight * S,
        halfW: shieldWidth * 0.5 * S,
        halfH: shieldHeight * 0.5 * S,
        chassisD: 0.056 * S,
        backFaceZ: 0.068 * S,
        chassisCenterZ: 0.068 * S + 0.028 * S,
        frontFaceZ: 0.068 * S + 0.056 * S,
        armorStepZ: 0.016 * S,
        frontApexZ: 0.068 * S + 0.056 * S + 0.058 * S,
        gripLen: 0.22 * S,
        rGrip: 0.022 * S,
        rCore: 0.068 * S,
        rRivet: 0.010 * S,
        pylonSpanX: (shieldWidth * 0.5 + 0.14) * S,
        hasPylons,
        isBastion
    });

    const matChassis = makeMat('mat_shd_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.42, metalness: 0.08,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_shd_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_shd_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_shd_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matStrap = makeMat('mat_shd_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_shd_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });
    const matBarrier = makeMat('mat_shd_barrier', 'glass_clear', {
        color: fieldHex, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
        emissive: fieldHex, emissiveIntensity: nightMode ? 0.45 : 0.14,
        dayEmissive: fieldHex, dayEmissiveIntensity: 0.14,
        nightEmissive: fieldHex, nightEmissiveIntensity: 0.45,
        nightUseAccent: true
    });
    const matViewport = makeMat('mat_shd_viewport', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.18,
        transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        const f = rHex(applied.accentColor, p.field);
        if (matByName.mat_shd_chassis) matByName.mat_shd_chassis.color.set(p.chassis);
        if (matByName.mat_shd_frame) matByName.mat_shd_frame.color.set(p.frame);
        if (matByName.mat_shd_trim) matByName.mat_shd_trim.color.set(p.trim);
        if (matByName.mat_shd_strap) matByName.mat_shd_strap.color.set(p.strap);
        if (matByName.mat_shd_core) {
            matByName.mat_shd_core.color.set(g);
            setDayEmissive(matByName.mat_shd_core, g, 0.40);
            setNightEmissive(matByName.mat_shd_core, g, 1.50);
        }
        if (matByName.mat_shd_barrier) {
            matByName.mat_shd_barrier.color.set(f);
            setDayEmissive(matByName.mat_shd_barrier, f, 0.14);
            setNightEmissive(matByName.mat_shd_barrier, f, 0.45);
        }
    });

    // Layer 1: Inner Gunmetal Kite-Hexagonal Structural Chassis
    const chassisPts = [
        [-L.halfW * 0.56, L.halfH],
        [L.halfW * 0.56, L.halfH],
        [L.halfW, L.halfH * 0.58],
        [L.halfW * 0.94, -L.halfH * 0.18],
        [L.halfW * 0.52, -L.halfH * 0.84],
        [0, -L.halfH],
        [-L.halfW * 0.52, -L.halfH * 0.84],
        [-L.halfW * 0.94, -L.halfH * 0.18],
        [-L.halfW, L.halfH * 0.58]
    ];
    const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chassisPts, L.chassisD, 0.012 * S, {
        axis: 'z', cornerRadius: 0.028 * S, bevelSegments: 2
    }), 0.12);
    const chassisMesh = markNamedPart(makeMesh('shield_chassis_core', chassisGeo, matFrame));
    chassisMesh.position.set(0, 0, L.chassisCenterZ);
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    // Recessed Front Emitter Bay on +Z Face
    const bayW = L.w * 0.54;
    const bayH = L.h * 0.34;
    const bayD = 0.024 * S;
    const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(bayW, bayH, bayD, 0.032 * S, 0.014 * S, 0.006 * S, {
        upAxis: '+z'
    }), 0.10);
    const bayMesh = markNamedPart(makeMesh('shield_emitter_bay', bayGeo, matFrame));
    bayMesh.position.set(0, 0.02 * S, L.frontFaceZ + bayD * 0.5 - 0.004 * S);
    animGroup.add(bayMesh);
    bayGeo.dispose();

    // Layer 2: Sculpted Ceramic-Polymer Armor Plates (Brow, Cheeks, Lower Chevron)
    const browPts = [
        [-L.halfW * 0.52, L.halfH * 0.94],
        [L.halfW * 0.52, L.halfH * 0.94],
        [L.halfW * 0.92, L.halfH * 0.56],
        [L.halfW * 0.86, L.halfH * 0.36],
        [L.halfW * 0.42, L.halfH * 0.44],
        [-L.halfW * 0.42, L.halfH * 0.44],
        [-L.halfW * 0.86, L.halfH * 0.36],
        [-L.halfW * 0.92, L.halfH * 0.56]
    ];
    const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(browPts, 0.024 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    }), 0.14);
    const browMesh = markNamedPart(makeMesh('shield_armor_brow', browGeo, matChassis));
    browMesh.position.set(0, 0, L.frontFaceZ + L.armorStepZ);
    animGroup.add(browMesh);
    browGeo.dispose();

    // Armored Tactical Viewport Slit + Glass Pane
    const vpW = L.w * 0.44;
    const vpH = 0.072 * S;
    const vpFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(vpW, vpH, 0.020 * S, 0.016 * S, 0.012 * S, 0.005 * S, {
        upAxis: '+z'
    }), 0.12);
    const vpFrame = markNamedPart(makeMesh('shield_viewport_frame', vpFrameGeo, matTrim));
    vpFrame.position.set(0, L.halfH * 0.66, L.frontFaceZ + L.armorStepZ + 0.014 * S);
    animGroup.add(vpFrame);
    vpFrameGeo.dispose();

    const vpGlassGeo = makeRoundedBox(vpW - 0.036 * S, vpH - 0.030 * S, 0.008 * S, 0.003 * S, 2, 2.4);
    const vpGlass = makeMesh('shield_viewport_glass', vpGlassGeo, matViewport, false);
    vpGlass.position.set(0, L.halfH * 0.66, L.frontFaceZ + L.armorStepZ + 0.017 * S);
    animGroup.add(vpGlass);
    vpGlassGeo.dispose();

    // Left & Right Cheek Armor Shrouds
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheekPts = [
            [sx * L.halfW * 0.48, L.halfH * 0.34],
            [sx * L.halfW * 0.92, L.halfH * 0.28],
            [sx * L.halfW * 0.88, -L.halfH * 0.22],
            [sx * L.halfW * 0.44, -L.halfH * 0.30],
            [sx * L.halfW * 0.38, 0.02 * S]
        ];
        if (sx < 0) cheekPts.reverse();
        const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.026 * S, 0.008 * S, {
            axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
        }), 0.14);
        const cheekMesh = markNamedPart(makeMesh(`shield_cheek_plate_${tag}`, cheekGeo, matChassis));
        cheekMesh.position.set(0, 0, L.frontFaceZ + L.armorStepZ);
        animGroup.add(cheekMesh);
        cheekGeo.dispose();

        // Vertical Pulse Conduit Strip recessed along cheek inner edge
        const conduitGeo = makeRoundedBox(0.014 * S, L.h * 0.26, 0.012 * S, 0.004 * S, 2, 2.4);
        const conduit = makeMesh(`shield_conduit_${tag}`, conduitGeo, matCore, false);
        conduit.position.set(sx * L.halfW * 0.43, 0.02 * S, L.frontFaceZ + L.armorStepZ + 0.010 * S);
        animGroup.add(conduit);
        conduitGeo.dispose();
    }

    // Lower Ballistic Chevron Plate
    const lowerPts = [
        [-L.halfW * 0.72, -L.halfH * 0.28],
        [L.halfW * 0.72, -L.halfH * 0.28],
        [L.halfW * 0.46, -L.halfH * 0.78],
        [0, -L.halfH * 0.93],
        [-L.halfW * 0.46, -L.halfH * 0.78]
    ];
    const lowerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lowerPts, 0.024 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
    }), 0.14);
    const lowerMesh = markNamedPart(makeMesh('shield_armor_lower', lowerGeo, matChassis));
    lowerMesh.position.set(0, 0, L.frontFaceZ + L.armorStepZ);
    animGroup.add(lowerMesh);
    lowerGeo.dispose();

    // Corner Pulse Emitter Clamps + Domed Rivets
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
            const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.064 * S, 0.012 * S, 2, 2.5));
            const clampMesh = makeMesh(`shield_corner_clamp_${tag}`, clampGeo, matTrim);
            clampMesh.position.set(
                sx * (sy > 0 ? L.halfW * 0.88 : L.halfW * 0.56),
                sy * (sy > 0 ? L.halfH * 0.58 : L.halfH * 0.74),
                L.frontFaceZ + 0.006 * S
            );
            clampMesh.rotation.z = sx * sy * -0.35;
            animGroup.add(clampMesh);
            clampGeo.dispose();

            const riv = makeMesh(`shield_rivet_${tag}`, rivetGeo, matTrim);
            riv.position.set(sx * L.halfW * 0.36, sy > 0 ? L.halfH * 0.80 : -L.halfH * 0.46, L.frontFaceZ + L.armorStepZ + 0.014 * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Hero Asymmetry: Upper-Left Tactical Rangefinder Pod + Upper-Right Designation Decal
    const sensorPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.095 * S, 0.052 * S, 0.012 * S, 2, 2.5));
    const sensorPod = markNamedPart(makeMesh('shield_sensor_pod', sensorPodGeo, matFrame));
    sensorPod.position.set(L.halfW * 0.66, L.halfH * 0.82, L.frontFaceZ + 0.014 * S);
    sensorPod.rotation.z = -0.42;
    animGroup.add(sensorPod);
    sensorPodGeo.dispose();

    const sensorLensGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.016 * S, 0.014 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    sensorLensGeo.rotateX(Math.PI * 0.5);
    const sensorLens = makeMesh('shield_sensor_lens', sensorLensGeo, matCore, false);
    sensorLens.position.set(L.halfW * 0.66, L.halfH * 0.82, L.frontFaceZ + 0.036 * S);
    animGroup.add(sensorLens);
    sensorLensGeo.dispose();

    const unitDecalMat = makeCanvasDecal('mat_shd_unit_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(36, 42, w - 72, 26);
        ctx2d.fillStyle = '#F0F6FC';
        ctx2d.font = 'bold 78px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PB-04', w * 0.5, h * 0.56, w - 80);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('AEGIS FIELD', w * 0.5, h * 0.80, w - 80);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.24 });
    mountSurfaceDecal('shield_front_designation', lowerMesh, unitDecalMat, [0.18 * S, 0.09 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.02 * S], parent: animGroup
    });

    // Layer 3: Central Pulse Emitter Bezel, Core Pivot & Counter-Rotating Stabilizer Ring
    const bezelGeo = makeLatheProfile([
        [0, 0],
        [L.rCore * 1.48, 0],
        [L.rCore * 1.54, 0.016 * S],
        [L.rCore * 1.24, 0.036 * S],
        [L.rCore * 0.92, 0.032 * S],
        [L.rCore * 0.86, 0.012 * S],
        [0, 0.012 * S]
    ], 16);
    bezelGeo.rotateX(Math.PI * 0.5);
    const bezelMesh = markNamedPart(makeMesh('shield_emitter_bezel', bakeConvexEdgeHighlight(bezelGeo, 0.14), matTrim));
    bezelMesh.position.set(0, 0.02 * S, L.frontFaceZ + 0.012 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0.02 * S, L.frontFaceZ + 0.038 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.78, 0)), 0.18);
    coreGemGeo.scale(1.0, 1.0, 0.62);
    corePivot.add(makeMesh('shield_pulse_core', coreGemGeo, matCore, false));
    coreGemGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, 0.02 * S, L.frontFaceZ + 0.040 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.5));
        const vane = makeMesh(`shield_ring_vane_${i}`, vaneGeo, matTrim);
        vane.position.set(Math.cos(ang) * L.rCore * 1.18, Math.sin(ang) * L.rCore * 1.18, 0);
        vane.rotation.z = ang + Math.PI * 0.5;
        ringPivot.add(vane);
        vaneGeo.dispose();
    }

    // Layer 4: Modular Emitter Wing Pylons, Holographic Pulse Barrier Field & Bastion Bumpers
    if (L.hasPylons) {
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            // Mechanical Strut Bridges embedding solidly into chassis and pylon
            makeStrutBetween(`shield_pylon_strut_top_${tag}`,
                [sx * L.halfW * 0.84, L.halfH * 0.30, L.chassisCenterZ + 0.008 * S],
                [sx * L.pylonSpanX, L.halfH * 0.36, L.frontFaceZ + 0.018 * S],
                0.016 * S, matFrame, { embed: 0.020 * S, parent: animGroup }
            );
            makeStrutBetween(`shield_pylon_strut_bot_${tag}`,
                [sx * L.halfW * 0.82, -L.halfH * 0.26, L.chassisCenterZ + 0.008 * S],
                [sx * L.pylonSpanX, -L.halfH * 0.32, L.frontFaceZ + 0.018 * S],
                0.016 * S, matFrame, { embed: 0.020 * S, parent: animGroup }
            );

            // Wing Emitter Pylon Body
            const pylonPts = [
                [sx * -0.024 * S, L.halfH * 0.44],
                [sx * 0.028 * S, L.halfH * 0.36],
                [sx * 0.032 * S, -L.halfH * 0.32],
                [sx * -0.020 * S, -L.halfH * 0.40]
            ];
            if (sx < 0) pylonPts.reverse();
            const pylonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pylonPts, 0.034 * S, 0.008 * S, {
                axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
            }), 0.14);
            const pylonMesh = markNamedPart(makeMesh(`shield_wing_pylon_${tag}`, pylonGeo, matTrim));
            pylonMesh.position.set(sx * L.pylonSpanX, 0.02 * S, L.frontFaceZ + 0.022 * S);
            animGroup.add(pylonMesh);
            pylonGeo.dispose();

            // Glowing Emitter Bar on Pylon Inner Edge
            const emitBarGeo = makeRoundedBox(0.014 * S, L.h * 0.34, 0.016 * S, 0.004 * S, 2, 2.4);
            const emitBar = makeMesh(`shield_pylon_emitter_${tag}`, emitBarGeo, matCore, false);
            emitBar.position.set(sx * (L.pylonSpanX - 0.026 * S), 0.02 * S, L.frontFaceZ + 0.024 * S);
            animGroup.add(emitBar);
            emitBarGeo.dispose();

            // Curved Holographic Pulse Barrier Energy Wing
            const fieldW = (L.pylonSpanX - L.halfW * 0.86) + 0.04 * S;
            const fieldH = L.h * 0.68;
            const fieldGeo = makeCurvedPatch(fieldW, fieldH, 0.006 * S, 0.35, 0.12, { segX: 6, segY: 8, oval: 0.18 });
            const fieldMesh = markNamedPart(makeMesh(`shield_pulse_field_${tag}`, fieldGeo, matBarrier, false));
            fieldMesh.position.set(sx * (L.halfW * 0.88 + fieldW * 0.44), 0.02 * S, L.frontFaceZ + 0.026 * S);
            fieldMesh.rotation.y = sx * -0.14;
            animGroup.add(fieldMesh);
            fieldGeo.dispose();
        }
    }

    if (L.isBastion) {
        // Upper Ram-Crest Bumper Guard
        const topBumperPts = [
            [-L.halfW * 0.48, 0.052 * S],
            [L.halfW * 0.48, 0.052 * S],
            [L.halfW * 0.64, -0.018 * S],
            [-L.halfW * 0.64, -0.018 * S]
        ];
        const topBumperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(topBumperPts, 0.064 * S, 0.010 * S, {
            axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
        }), 0.14);
        const topBumper = markNamedPart(makeMesh('shield_bastion_crest', topBumperGeo, matTrim));
        topBumper.position.set(0, L.halfH + 0.012 * S, L.chassisCenterZ + 0.014 * S);
        animGroup.add(topBumper);
        topBumperGeo.dispose();

        // Lower Breach-Spike Bumper
        const botBumperPts = [
            [-L.halfW * 0.42, 0.022 * S],
            [L.halfW * 0.42, 0.022 * S],
            [L.halfW * 0.24, -0.068 * S],
            [0, -0.095 * S],
            [-L.halfW * 0.24, -0.068 * S]
        ];
        const botBumperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(botBumperPts, 0.060 * S, 0.010 * S, {
            axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
        }), 0.14);
        const botBumper = markNamedPart(makeMesh('shield_bastion_spike', botBumperGeo, matTrim));
        botBumper.position.set(0, -L.halfH - 0.008 * S, L.chassisCenterZ + 0.014 * S);
        animGroup.add(botBumper);
        botBumperGeo.dispose();

        // Twin Lateral Capacitor Cylinders
        const capGeo = makeLatheProfile([
            [0, -0.11 * S], [0.024 * S, -0.11 * S], [0.028 * S, -0.09 * S],
            [0.028 * S, 0.09 * S], [0.024 * S, 0.11 * S], [0, 0.11 * S]
        ], 12);
        for (const sx of [-1, 1]) {
            const cap = makeMesh(`shield_capacitor_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(capGeo, 0.12), matFrame);
            cap.position.set(sx * (L.pylonSpanX + 0.032 * S), 0.02 * S, L.frontFaceZ + 0.022 * S);
            animGroup.add(cap);
        }
        capGeo.dispose();
    }

    // Layer 5: Ergonomic -Z Rear Harness, Grip Centered Strictly at [0,0,0], Forearm Straps & Battery Pack
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'shield_grip_assembly'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Upper & Lower Grip Stanchion Brackets anchoring grip [0,0,0] into rear chassis
    for (const sy of [-1, 1]) {
        const tag = sy > 0 ? 'top' : 'bot';
        makeStrutBetween(`shield_grip_stanchion_${tag}`,
            [0, sy * (L.gripLen * 0.46), 0],
            [0, sy * (L.gripLen * 0.56), L.backFaceZ + 0.022 * S],
            0.017 * S, matFrame, { embed: 0.016 * S, parent: animGroup }
        );
        const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.028 * S, 0.008 * S, 2, 2.4));
        const gusset = makeMesh(`shield_grip_gusset_${tag}`, gussetGeo, matTrim);
        gusset.position.set(0, sy * (L.gripLen * 0.56), L.backFaceZ - 0.006 * S);
        animGroup.add(gusset);
        gussetGeo.dispose();
    }

    // Contoured -Z Forearm Cushion Pad (offset toward -X for natural arm-brace ergonomics)
    const padX = -L.halfW * 0.44;
    const padGeo = makeRoundedBox(0.11 * S, 0.24 * S, 0.034 * S, 0.014 * S, 2, 2.6);
    const padMesh = markNamedPart(makeMesh('shield_forearm_pad', padGeo, matGrip));
    padMesh.position.set(padX, -0.02 * S, L.backFaceZ - 0.012 * S);
    animGroup.add(padMesh);
    padGeo.dispose();

    // Dual Curved Forearm Retention Straps + Metallic Buckle Clasps
    for (const sy of [-1, 1]) {
        const tag = sy > 0 ? 'upper' : 'lower';
        const strapY = -0.02 * S + sy * 0.072 * S;
        const strapGeo = makeTaperedTube([
            [padX - 0.056 * S, strapY, L.backFaceZ + 0.008 * S],
            [padX - 0.064 * S, strapY, L.backFaceZ - 0.052 * S],
            [padX, strapY, L.backFaceZ - 0.076 * S],
            [padX + 0.064 * S, strapY, L.backFaceZ - 0.052 * S],
            [padX + 0.056 * S, strapY, L.backFaceZ + 0.008 * S]
        ], 0.016 * S, 14, 8, { profile: 'strap', aspect: 0.32, normalHint: [0, 1, 0] });
        const strapMesh = makeMesh(`shield_forearm_strap_${tag}`, strapGeo, matStrap);
        animGroup.add(strapMesh);
        strapGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.014 * S, 0.004 * S, 2, 2.4));
        const buckle = makeMesh(`shield_strap_buckle_${tag}`, buckleGeo, matTrim);
        buckle.position.set(padX, strapY, L.backFaceZ - 0.078 * S);
        animGroup.add(buckle);
        buckleGeo.dispose();
    }

    // Rear Upper Pulse Battery Pack & Charge Indicator Bar
    const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.11 * S, 0.044 * S, 0.012 * S, 2, 2.5));
    const battMesh = markNamedPart(makeMesh('shield_rear_battery', battGeo, matFrame));
    battMesh.position.set(0.04 * S, L.halfH * 0.48, L.backFaceZ - 0.016 * S);
    animGroup.add(battMesh);
    battGeo.dispose();

    const chargeBarGeo = makeRoundedBox(0.11 * S, 0.016 * S, 0.012 * S, 0.003 * S, 2, 2.4);
    const chargeBar = makeMesh('shield_battery_charge_bar', chargeBarGeo, matCore, false);
    chargeBar.position.set(0.04 * S, L.halfH * 0.48 + 0.026 * S, L.backFaceZ - 0.036 * S);
    animGroup.add(chargeBar);
    chargeBarGeo.dispose();

    const rearTelemetryMat = makeCanvasDecal('mat_shd_rear_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#111822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('98% SYNC', w * 0.5, h * 0.42, w - 36);
        ctx2d.fillStyle = '#7CE8FF';
        ctx2d.fillRect(32, h * 0.66, (w - 64) * 0.88, 22);
    }, { width: 256, height: 128, transparent: false, roughness: 0.16, metalness: 0.10, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });
    mountSurfaceDecal('shield_rear_status_screen', battMesh, rearTelemetryMat, [0.12 * S, 0.056 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.014 * S], parent: animGroup
    });

    // Rear Lower Stabilizer Rib Spine
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.h * 0.30, 0.024 * S, 0.008 * S, 2, 2.4));
    const spineMesh = makeMesh('shield_rear_spine', spineGeo, matTrim);
    spineMesh.position.set(0.02 * S, -L.halfH * 0.48, L.backFaceZ - 0.008 * S);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0.02 * S, L.frontApexZ + 0.04 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact']
    });
    addAutoCollider(animGroup, {
        name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment'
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