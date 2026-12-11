// Asset: arm_laser_blade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Style: vinyl_chibi sci-fi gauntlet plasma blade
// Features: knurled grip at [0,0,0], forearm bracer, prismatic overcharge shroud, core_pivot reactor, twin/single plasma blades

export const meta = {
    id: 'arm_laser_blade',
    name: 'Cyber Arm Laser Blade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core', 'arm_mounted'],
    sceneTags: ['weapon', 'laser_blade', 'arm_blade', 'scifi', 'cyber', 'trooper', 'melee', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.72, min: 0.52, max: 0.94, step: 0.06 },
        gauntletWidth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.03 },
        bladeMode: { type: 'select', group: 'structure', default: 'twin_prong', options: ['single_saber', 'twin_prong'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cyber Twin-Prong',
            values: { rarity: 'legendary', accentColor: '', bladeLength: 0.72, gauntletWidth: 0.24, bladeMode: 'twin_prong', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stealth Wrist Dirk',
            values: { rarity: 'rare', accentColor: '', bladeLength: 0.52, gauntletWidth: 0.18, bladeMode: 'single_saber', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Heavy Plasma Cleaver',
            values: { rarity: 'legendary', accentColor: '', bladeLength: 0.94, gauntletWidth: 0.30, bladeMode: 'twin_prong', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Overcharged Nightblade',
            values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.78, gauntletWidth: 0.24, bladeMode: 'twin_prong', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tactical Mono-Saber',
            values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.84, gauntletWidth: 0.27, bladeMode: 'single_saber', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cyber_trooper_hero', 'plasma_aegis_buckler', 'holo_energy_cell', 'neon_slash_arc_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeDiamondBlade, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeFaceted, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.52, 0.94, 0.72);
    const gauntletWidth = clamp(options.gauntletWidth, 0.18, 0.30, 0.24);
    const bladeMode = pick(options.bladeMode, ['single_saber', 'twin_prong'], 'twin_prong');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, gauntletWidth, bladeMode, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { armor: '#B8C4D0', frame: '#323944', trim: '#7E8A99', grip: '#2B3038', glow: '#00E5FF' },
        epic: { armor: '#464E62', frame: '#262B36', trim: '#9CA8BC', grip: '#252830', glow: '#A371F7' },
        legendary: { armor: '#E6ECF2', frame: '#2E3440', trim: '#D4A24C', grip: '#2A2F38', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rGrip: 0.024 * S,
        gripLen: 0.19 * S,
        gauntletW: gauntletWidth * S,
        gauntletThickX: 0.125 * S,
        forearmLen: 0.26 * S,
        emitterY: 0.115 * S,
        bladeLen: bladeLength * S,
        bladeBaseY: 0.185 * S,
        slideStroke: 0.045 * S,
        rCore: 0.036 * S,
        rRivet: 0.011 * S,
        rCable: 0.013 * S
    });

    const matArmor = makeMat('mat_alb_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.34, metalness: 0.28, hdrMetalness: 0.56, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_alb_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84
    });
    const matTrim = makeMat('mat_alb_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_alb_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matLaserCore = makeMat('mat_alb_laser_core', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLaserHalo = makeMat('mat_alb_laser_halo', 'glass_clear', {
        color: glowHex, roughness: 0.08, metalness: 0.08,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.05 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alb_armor) matByName.mat_alb_armor.color.set(p.armor);
        if (matByName.mat_alb_frame) matByName.mat_alb_frame.color.set(p.frame);
        if (matByName.mat_alb_trim) matByName.mat_alb_trim.color.set(p.trim);
        if (matByName.mat_alb_laser_core) {
            setDayEmissive(matByName.mat_alb_laser_core, g, 0.48);
            setNightEmissive(matByName.mat_alb_laser_core, g, 1.55);
        }
        if (matByName.mat_alb_laser_halo) {
            matByName.mat_alb_laser_halo.color.set(g);
            setDayEmissive(matByName.mat_alb_laser_halo, g, 0.32);
            setNightEmissive(matByName.mat_alb_laser_halo, g, 1.05);
        }
    });

    // 1. Internal Ergonomic Knurled Grip strictly centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matLaserCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'arm_blade_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Forearm Bracer Chassis & Cinch Straps (extending toward -Y over wrist/forearm)
    const hw = L.gauntletW * 0.5;
    const bracerY = -0.105 * S;
    const bracerCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.gauntletThickX * 0.84, L.forearmLen, L.gauntletW * 0.78, 0.018 * S, { segments: 2, smoothness: 2.45, taper: 1.18 }
    ), 0.12);
    const bracerCore = markNamedPart(makeMesh('gauntlet_forearm_chassis', bracerCoreGeo, matFrame));
    bracerCore.position.set(0, bracerY, 0);
    animGroup.add(bracerCore);
    bracerCoreGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.72, -0.115 * S], [hw * 0.72, -0.115 * S],
        [hw * 0.94, 0.035 * S], [hw * 0.78, 0.115 * S],
        [-hw * 0.78, 0.115 * S], [-hw * 0.94, 0.035 * S]
    ], 0.026 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const cheekL = markNamedPart(makeMesh('gauntlet_armor_cheek_l', cheekGeo, matArmor));
    cheekL.position.set(L.gauntletThickX * 0.44, -0.04 * S, 0);
    animGroup.add(cheekL);
    const cheekR = markNamedPart(makeMesh('gauntlet_armor_cheek_r', cheekGeo, matArmor));
    cheekR.position.set(-L.gauntletThickX * 0.44, -0.04 * S, 0);
    animGroup.add(cheekR);
    cheekGeo.dispose();

    const cuffCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.gauntletThickX * 0.96, 0.042 * S, L.gauntletW * 0.82, 0.014 * S, 2, 2.4
    ), 0.12);
    const cuffCap = markNamedPart(makeMesh('gauntlet_rear_cuff', cuffCapGeo, matTrim));
    cuffCap.position.set(0, -0.228 * S, 0);
    animGroup.add(cuffCap);
    cuffCapGeo.dispose();

    const strapGeo = makeRoundedBox(L.gauntletThickX * 1.06, 0.032 * S, L.gauntletW * 0.88, 0.010 * S, 2, 2.35);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.038 * S, 0.044 * S, 0.007 * S, 2, 2.4), 0.14);
    for (const [idx, sy] of [-0.175 * S, -0.095 * S].entries()) {
        const strap = makeMesh(`forearm_strap_${idx + 1}`, strapGeo, matGrip);
        strap.position.set(0, sy, 0);
        animGroup.add(strap);
        const buckle = makeMesh(`forearm_buckle_${idx + 1}`, buckleGeo, matTrim);
        buckle.position.set(L.gauntletThickX * 0.54, sy, 0);
        animGroup.add(buckle);
    }
    strapGeo.dispose();
    buckleGeo.dispose();

    // 3. Sculpted Oversized Knuckle Cowling & Emitter Guard
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.96, -0.045 * S], [hw * 0.96, -0.045 * S],
        [hw * 1.16, 0.018 * S], [hw * 0.92, 0.088 * S],
        [hw * 0.36, 0.074 * S], [0, 0.098 * S],
        [-hw * 0.36, 0.074 * S], [-hw * 0.92, 0.088 * S],
        [-hw * 1.16, 0.018 * S]
    ], L.gauntletThickX * 0.92, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.16);
    const guardMesh = markNamedPart(makeMesh('emitter_knuckle_cowling', guardGeo, matArmor));
    guardMesh.position.set(0, L.emitterY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    // Recessed Side Cooling Bays (+X and -X using upAxis directly)
    const bayPosXGeo = makeRecessedPanel(0.024 * S, 0.078 * S, 0.092 * S, 0.011 * S, 0.012 * S, 0.004 * S, { upAxis: '+x' });
    const bayPosX = markNamedPart(makeMesh('emitter_vent_bay_l', bayPosXGeo, matFrame));
    bayPosX.position.set(L.gauntletThickX * 0.48, L.emitterY + 0.012 * S, 0);
    animGroup.add(bayPosX);
    bayPosXGeo.dispose();

    const bayNegXGeo = makeRecessedPanel(0.024 * S, 0.078 * S, 0.092 * S, 0.011 * S, 0.012 * S, 0.004 * S, { upAxis: '-x' });
    const bayNegX = markNamedPart(makeMesh('emitter_vent_bay_r', bayNegXGeo, matFrame));
    bayNegX.position.set(-L.gauntletThickX * 0.48, L.emitterY + 0.012 * S, 0);
    animGroup.add(bayNegX);
    bayNegXGeo.dispose();

    // Chunky Domed Rivets & Side Flange Bumpers
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gauntletThickX * 0.72, 0.048 * S, 0.044 * S, 0.010 * S, 2, 2.4), 0.14);
    for (const sz of [-1, 1]) {
        const bumper = makeMesh(`cowling_bumper_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matTrim);
        bumper.position.set(0, L.emitterY + 0.022 * S, sz * (hw * 1.06));
        animGroup.add(bumper);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`cowling_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.gauntletThickX * 0.47), L.emitterY + 0.036 * S, sz * (hw * 0.68));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();
    bumperGeo.dispose();

    // 4. Asymmetric Back/Side Details: Tactical Charge HUD Decal (+X) & Power Conduit Cable (-X)
    const hudDecalMat = makeCanvasDecal('mat_alb_hud_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(28 + i * 44, 48, 32, 68);
        }
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('MK-IV PLASMA', 28, 178, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText(nightMode ? 'OVERCHARGE' : 'READY 98%', 28, 224, w - 56);
    }, {
        width: 512, height: 256, roughness: 0.22, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('gauntlet_status_hud', cheekL, hudDecalMat, [0.11 * S, 0.056 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.025 * S], parent: animGroup
    });

    const conduitGeo = makeTaperedTube([
        [-L.gauntletThickX * 0.44, -0.20 * S, -0.022 * S],
        [-L.gauntletThickX * 0.62, -0.11 * S, -0.036 * S],
        [-L.gauntletThickX * 0.64, 0.01 * S, -0.028 * S],
        [-L.gauntletThickX * 0.48, L.emitterY + 0.01 * S, -0.012 * S]
    ], [L.rCable, L.rCable * 1.15, L.rCable * 1.1, L.rCable * 0.9], 16, 8, { profile: 'round' });
    const conduitMesh = markNamedPart(makeMesh('power_conduit_cable', conduitGeo, matGrip));
    animGroup.add(conduitMesh);
    conduitGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.036 * S, 0.006 * S, 2, 2.3), 0.12);
    for (const [idx, cy] of [-0.14 * S, -0.01 * S].entries()) {
        const cableClamp = makeMesh(`conduit_clamp_${idx + 1}`, clampGeo, matTrim);
        cableClamp.position.set(-L.gauntletThickX * 0.56, cy, -0.032 * S);
        animGroup.add(cableClamp);
    }
    clampGeo.dispose();

    // 5. Standard Energy Reactor Core under core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.emitterY + 0.018 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.14);
    corePivot.add(makeMesh('plasma_reactor_core', coreGemGeo, matLaserCore, false));
    coreGemGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.008 * S, 8, 16);
    const coreRing = makeMesh('plasma_reactor_ring', coreRingGeo, matTrim);
    coreRing.position.set(0, L.emitterY + 0.018 * S, 0);
    coreRing.rotation.y = Math.PI * 0.5;
    animGroup.add(coreRing);
    coreRingGeo.dispose();

    // 6. Prismatic Overcharge Emitter Shroud + Mode-Specific Plasma Blade Assembly
    const emitterSlidePivot = markNamedPart(mountPivotAtLocal('emitter_slide_pivot', animGroup, [0, L.bladeBaseY, 0], {
        role: 'emitter_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [0, L.slideStroke] }, defaultOpenRatio: nightMode ? 0.6 : 0
    }));
    const slideOffset = makeOffsetGroup(emitterSlidePivot, 'emitter_slide_offset', {
        rot: [0, 0, 0], pos: [0, nightMode ? L.slideStroke * 0.6 : 0, 0]
    });

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.gauntletThickX * 0.78, 0.056 * S, L.gauntletW * 0.86, 0.012 * S, 2, 2.5
    ), 0.14);
    const collarMesh = markNamedPart(makeMesh('emitter_focus_collar', collarGeo, matFrame));
    collarMesh.position.set(0, 0.008 * S, 0);
    slideOffset.add(collarMesh);
    collarGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.044 * S, 0.012 * S], [0.032 * S, 0.095 * S], [-0.006 * S, 0.068 * S]
    ], 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const fin = makeMesh(`emitter_heatsink_fin_${sz > 0 ? 'f' : 'b'}`, finGeo, matTrim);
        fin.position.set(0, -0.008 * S, sz * (L.gauntletW * 0.40));
        if (sz < 0) fin.rotation.y = Math.PI;
        slideOffset.add(fin);
    }
    finGeo.dispose();

    let tipOffsetY = L.bladeLen;

    if (bladeMode === 'twin_prong') {
        const prongSpreadZ = L.gauntletW * 0.25;
        const nozzleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.068 * S, 0.052 * S, 0.010 * S, 2, 2.45), 0.14);
        const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.bladeLen, 0.066 * S, 0.084 * S, 0.034 * S, 0.74), 0.15);

        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            const nozzle = makeMesh(`twin_emitter_nozzle_${tag}`, nozzleGeo, matArmor);
            nozzle.position.set(0, 0.036 * S, sz * prongSpreadZ);
            slideOffset.add(nozzle);

            const plasmaPair = makeVolumetricShellPair(`laser_blade_prong_${tag}`, bladeGeo, matLaserCore, matLaserHalo, {
                coreScale: 0.86, gltfSafeOpaqueCore: true, orderBase: 10
            });
            plasmaPair.group.position.set(0, 0.052 * S, sz * prongSpreadZ);
            plasmaPair.group.rotation.x = sz * 0.035;
            slideOffset.add(markNamedPart(plasmaPair.group));
        }

        const arcBridgeGeo = makeRoundedBox(0.024 * S, 0.028 * S, prongSpreadZ * 1.9, 0.008 * S, 2, 2.3);
        const arcBridge = makeMesh('twin_plasma_arc_bridge', arcBridgeGeo, matLaserCore, false);
        arcBridge.position.set(0, 0.088 * S, 0);
        slideOffset.add(arcBridge);

        nozzleGeo.dispose();
        bladeGeo.dispose();
        arcBridgeGeo.dispose();
        tipOffsetY = 0.052 * S + L.bladeLen;
    } else {
        const spineLen = L.bladeLen * 0.42;
        const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.034 * S, 0], [0.034 * S, 0], [0.022 * S, spineLen], [-0.022 * S, spineLen * 0.88]
        ], 0.052 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
        const spineMesh = markNamedPart(makeMesh('single_emitter_spine_rail', spineGeo, matArmor));
        spineMesh.position.set(0, 0.022 * S, 0);
        slideOffset.add(spineMesh);
        spineGeo.dispose();

        const clampJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.062 * S, 0.095 * S, 0.012 * S, 2, 2.4), 0.14);
        const clampJaw = makeMesh('single_emitter_clamp', clampJawGeo, matTrim);
        clampJaw.position.set(0, 0.044 * S, 0);
        slideOffset.add(clampJaw);
        clampJawGeo.dispose();

        const wideBladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(
            L.bladeLen * 1.04, 0.125 * S, 0.148 * S, 0.044 * S, 0.72
        ), 0.16);
        const singlePair = makeVolumetricShellPair('laser_blade_mono', wideBladeGeo, matLaserCore, matLaserHalo, {
            coreScale: 0.86, gltfSafeOpaqueCore: true, orderBase: 10
        });
        singlePair.group.position.set(0, 0.048 * S, 0);
        slideOffset.add(markNamedPart(singlePair.group));
        wideBladeGeo.dispose();
        tipOffsetY = 0.048 * S + L.bladeLen * 1.04;
    }

    // 7. Standard Blind-Plug Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', slideOffset, [0, tipOffsetY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_arm_blade_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}