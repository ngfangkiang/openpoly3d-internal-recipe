// Asset: homing_rocket_launcher | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi heavy homing rocket launcher with prismatic recoil sleeve, energy gyro core & seeker optic pod.
// Strict +Z muzzle bore corridor, grip-center [0,0,0], two-handed grip_offhand, backblast exhaust & night lock-on glow.

export const meta = {
    id: 'homing_rocket_launcher',
    name: 'Homing Rocket Launcher',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed', 'homing_lock_on', 'recoil_slide', 'energy_core'],
    sceneTags: ['weapon', 'rocket_launcher', 'homing', 'scifi', 'tactical', 'heavy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.02, min: 0.82, max: 1.24, step: 0.06 },
        tubeRadius: { type: 'number', group: 'proportion', default: 0.095, min: 0.075, max: 0.115, step: 0.01 },
        hasSeekerPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Valkyrie Lock-On', values: { rarity: 'legendary', accentColor: '', barrelLength: 1.02, tubeRadius: 0.095, hasSeekerPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Tube', values: { rarity: 'rare', accentColor: '', barrelLength: 0.82, tubeRadius: 0.075, hasSeekerPod: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Salvo Heavy', values: { rarity: 'legendary', accentColor: '', barrelLength: 1.24, tubeRadius: 0.115, hasSeekerPod: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cyber Night Seeker', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 1.08, tubeRadius: 0.095, hasSeekerPod: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bunker Buster', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.94, tubeRadius: 0.115, hasSeekerPod: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['homing_micro_missile', 'tactical_ammo_crate', 'scifi_trooper_helmet', 'tactical_jetpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.82, 1.24, 1.02);
    const tubeRadius = clamp(options.tubeRadius, 0.075, 0.115, 0.095);
    const hasSeekerPod = options.hasSeekerPod !== undefined ? Boolean(options.hasSeekerPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, tubeRadius, hasSeekerPod, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { body: '#4D6458', trim: '#343C46', metal: '#B4C0CC', stripe: '#D8A24A', grip: '#2A2F36', warhead: '#C94448', glow: '#2F81F7' },
        epic: { body: '#3F4B66', trim: '#282E3A', metal: '#B8C4D4', stripe: '#A371F7', grip: '#252830', warhead: '#D4526E', glow: '#00E5FF' },
        legendary: { body: '#4A5D4E', trim: '#2E343D', metal: '#C2CCD6', stripe: '#E09F3E', grip: '#282C33', warhead: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const lenS = barrelLength * S;
    const rTube = tubeRadius * S;
    const rearMinZ = -lenS * 0.44;
    const barrelMaxZ = lenS * 0.56;
    const tubeY = 0.155 * S + rTube * 0.35;

    const L = strictLayout({
        S,
        lenS,
        rTube,
        rBore: rTube * 0.68,
        rExhaust: rTube * 1.22,
        rMuzzle: rTube * 1.32,
        rGrip: 0.024 * S,
        gripLen: 0.165 * S,
        tubeY,
        rearMinZ,
        barrelMaxZ,
        recMidZ: 0.04 * S,
        recLenZ: lenS * 0.38,
        recW: rTube * 2.28,
        recH: rTube * 1.88,
        foregripZ: Math.min(barrelMaxZ - 0.16 * S, 0.27 * S),
        foregripY: 0.005 * S,
        railTopY: tubeY + rTube + 0.072 * S,
        railMidZ: 0.06 * S,
        recoilStroke: 0.065 * S,
        rPod: rTube * 0.66,
        rLens: rTube * 0.46,
        rRivet: 0.0095 * S,
        hasSeekerPod: hasSeekerPod ? 1 : 0
    });

    const matBody = makeMat('mat_rl_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.36,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_rl_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.78,
        microKind: 'carbon_weave', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_rl_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_rl_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.30
    });
    const matGrip = makeMat('mat_rl_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matWarhead = makeMat('mat_rl_warhead', 'cloth_accent', {
        color: pal.warhead, roughness: 0.34, metalness: 0.28, hdrMetalness: 0.52
    });
    const matLens = makeMat('mat_rl_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.22,
        transparent: true, opacity: 0.82, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_rl_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rl_body) matByName.mat_rl_body.color.set(p.body);
        if (matByName.mat_rl_trim) matByName.mat_rl_trim.color.set(p.trim);
        if (matByName.mat_rl_metal) matByName.mat_rl_metal.color.set(p.metal);
        if (matByName.mat_rl_stripe) matByName.mat_rl_stripe.color.set(p.stripe);
        if (matByName.mat_rl_warhead) matByName.mat_rl_warhead.color.set(p.warhead);
        if (matByName.mat_rl_glow) {
            matByName.mat_rl_glow.color.set(g);
            setDayEmissive(matByName.mat_rl_glow, g, 0.38);
            setNightEmissive(matByName.mat_rl_glow, g, 1.45);
        }
    });

    // 1. Primary Ergonomic Grip at [0, 0, 0] + Trigger Guard + Foregrip
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'rl_main_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const gripBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.095 * S, 0.12 * S, 0.012 * S, 2, 2.5));
    const gripBridge = markNamedPart(makeMesh('rl_grip_bridge', gripBridgeGeo, matTrim));
    gripBridge.position.set(0, L.tubeY - L.rTube * 0.86, 0.015 * S);
    animGroup.add(gripBridge);
    gripBridgeGeo.dispose();

    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.015 * S, 0.048 * S], [0.092 * S, 0.048 * S], [0.092 * S, -0.042 * S],
        [0.015 * S, -0.052 * S], [0.015 * S, -0.036 * S], [0.074 * S, -0.028 * S],
        [0.074 * S, 0.032 * S], [0.015 * S, 0.032 * S]
    ], 0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const trigGuard = makeMesh('rl_trigger_guard', trigGuardGeo, matTrim);
    trigGuard.position.set(0, 0.012 * S, 0);
    animGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerGeo = makeRoundedBox(0.014 * S, 0.036 * S, 0.016 * S, 0.004 * S, 2, 2.3);
    const triggerMesh = makeMesh('rl_trigger', triggerGeo, matStripe);
    triggerMesh.position.set(0, 0.022 * S, 0.042 * S);
    triggerMesh.rotation.x = 0.28;
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // Forward ergonomic foregrip (grip_offhand) + under-rail
    const underRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.032 * S, L.lenS * 0.34, 0.008 * S, 2, 2.5));
    const underRail = markNamedPart(makeMesh('rl_under_rail', underRailGeo, matTrim));
    underRail.position.set(0, L.tubeY - L.rTube * 0.94, L.foregripZ - 0.02 * S);
    animGroup.add(underRail);
    underRailGeo.dispose();

    const foregripGeo = makeLatheProfile([
        [0, -0.068 * S], [0.024 * S, -0.068 * S], [0.028 * S, -0.052 * S],
        [0.022 * S, -0.018 * S], [0.025 * S, 0.022 * S], [0.030 * S, 0.052 * S],
        [0.026 * S, 0.066 * S], [0, 0.066 * S]
    ], 14);
    const foregrip = markNamedPart(makeMesh('rl_foregrip', foregripGeo, matGrip));
    foregrip.position.set(0, L.foregripY, L.foregripZ);
    foregrip.rotation.x = -0.14;
    animGroup.add(foregrip);
    foregripGeo.dispose();

    const foreCollarGeo = makeRoundedBox(0.058 * S, 0.038 * S, 0.066 * S, 0.009 * S, 2, 2.4);
    const foreCollar = makeMesh('rl_foregrip_collar', foreCollarGeo, matMetal);
    foreCollar.position.set(0, L.tubeY - L.rTube * 0.98, L.foregripZ);
    animGroup.add(foreCollar);
    foreCollarGeo.dispose();

    // 2. Inner Core Barrel Liner (Watertight) & Rear Venturi Backblast Exhaust
    const innerTubeGeo = makeLatheProfile([
        [0, L.rearMinZ + 0.04 * S],
        [L.rBore * 0.92, L.rearMinZ + 0.04 * S],
        [L.rTube * 0.92, L.rearMinZ + 0.08 * S],
        [L.rTube * 0.94, L.barrelMaxZ - 0.12 * S],
        [L.rTube * 0.88, L.barrelMaxZ - 0.04 * S],
        [L.rBore, L.barrelMaxZ - 0.04 * S],
        [L.rBore, L.barrelMaxZ - 0.16 * S],
        [0, L.barrelMaxZ - 0.16 * S]
    ], 20);
    const innerTube = markNamedPart(makeMesh('rl_inner_barrel', innerTubeGeo, matTrim));
    innerTube.position.set(0, L.tubeY, 0);
    innerTube.rotation.x = Math.PI * 0.5;
    animGroup.add(innerTube);
    innerTubeGeo.dispose();

    const exhaustGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.rearMinZ + 0.06 * S],
        [L.rBore * 0.90, L.rearMinZ + 0.06 * S],
        [L.rExhaust * 0.86, L.rearMinZ],
        [L.rExhaust, L.rearMinZ + 0.018 * S],
        [L.rExhaust * 0.96, L.rearMinZ + 0.055 * S],
        [L.rTube * 0.98, L.rearMinZ + 0.145 * S],
        [L.rTube * 1.12, L.rearMinZ + 0.165 * S],
        [L.rTube * 1.12, L.rearMinZ + 0.215 * S],
        [0, L.rearMinZ + 0.215 * S]
    ], 20), 0.12);
    const exhaustBell = markNamedPart(makeMesh('rl_rear_exhaust', exhaustGeo, matMetal));
    exhaustBell.position.set(0, L.tubeY, 0);
    exhaustBell.rotation.x = Math.PI * 0.5;
    animGroup.add(exhaustBell);
    exhaustGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.rearMinZ + 0.025 * S, L.rTube * 0.72],
        [L.rearMinZ + 0.16 * S, L.rTube * 0.72],
        [L.rearMinZ + 0.145 * S, L.rExhaust * 1.12],
        [L.rearMinZ + 0.04 * S, L.rExhaust * 1.06]
    ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const fin = makeMesh(`rl_rear_fin_${i + 1}`, finGeo, matBody);
        fin.position.set(0, L.tubeY, 0);
        fin.rotation.z = ang;
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Shoulder rest cradle + cushioned rubber pad under rear tube
    const shoulderArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.rearMinZ + 0.10 * S, -0.022 * S],
        [-0.075 * S, -0.022 * S],
        [-0.06 * S, 0.068 * S],
        [L.rearMinZ + 0.14 * S, 0.068 * S]
    ], 0.072 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.12);
    const shoulderArch = markNamedPart(makeMesh('rl_shoulder_rest', shoulderArchGeo, matBody));
    shoulderArch.position.set(0, L.tubeY - L.rTube - 0.044 * S, 0);
    animGroup.add(shoulderArch);
    shoulderArchGeo.dispose();

    const shoulderPadGeo = makeRoundedBox(0.082 * S, 0.028 * S, (Math.abs(L.rearMinZ) - 0.19 * S), 0.010 * S, 2, 2.3);
    const shoulderPad = makeMesh('rl_shoulder_pad', shoulderPadGeo, matGrip);
    shoulderPad.position.set(0, L.tubeY - L.rTube - 0.064 * S, (L.rearMinZ + 0.10 * S - 0.075 * S) * 0.5);
    animGroup.add(shoulderPad);
    shoulderPadGeo.dispose();

    // 3. Central Armored Receiver Chassis + Side Recessed Vents + Decals
    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recLenZ, 0.022 * S, 2, 2.55), 0.12);
    const receiverBody = markNamedPart(makeMesh('rl_receiver_chassis', receiverGeo, matBody));
    receiverBody.position.set(0, L.tubeY - 0.006 * S, L.recMidZ);
    animGroup.add(receiverBody);
    receiverGeo.dispose();

    const topCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.78, 0.044 * S, L.recLenZ * 0.86, 0.012 * S, 2, 2.5), 0.12);
    const topCover = markNamedPart(makeMesh('rl_receiver_top_cover', topCoverGeo, matTrim));
    topCover.position.set(0, L.tubeY + L.recH * 0.50 + 0.008 * S, L.recMidZ);
    animGroup.add(topCover);
    topCoverGeo.dispose();

    const stripeBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW + 0.014 * S, L.recH * 0.64, 0.056 * S, 0.010 * S, 2, 2.4));
    const stripeBand = makeMesh('rl_hazard_collar', stripeBandGeo, matStripe);
    stripeBand.position.set(0, L.tubeY, L.recMidZ + L.recLenZ * 0.36);
    animGroup.add(stripeBand);
    stripeBandGeo.dispose();

    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.022 * S, L.recH * 0.42, L.recLenZ * 0.30, 0.010 * S, 0.011 * S, 0.004 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const ventMesh = makeMesh(`rl_side_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matTrim);
        ventMesh.position.set(sx * (L.recW * 0.50 + 0.006 * S), L.tubeY + 0.012 * S, L.recMidZ - L.recLenZ * 0.24);
        animGroup.add(ventMesh);
        ventGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-0.34, 0.0, 0.34]) {
            const riv = makeMesh(`rl_rivet_${sx > 0 ? 'l' : 'r'}_${sz < 0 ? 'b' : sz > 0 ? 'f' : 'm'}`, rivetGeo, matMetal);
            riv.position.set(sx * (L.recW * 0.50 + 0.002 * S), L.tubeY - L.recH * 0.34, L.recMidZ + sz * L.recLenZ);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const sideDecalMat = makeCanvasDecal('mat_rl_side_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.stripe;
        for (let i = 0; i < 4; i++) {
            ctx2d.fillRect(28 + i * 26, h - 46, 16, 22);
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.fillText('LOCK-04', 28, 92, w - 56);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('HOMING MK-IV', 28, 152, w - 56);
    }, {
        width: 512, height: 256, roughness: 0.30, metalness: 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    mountSurfaceDecal('rl_receiver_stencil_r', receiverBody, sideDecalMat, [0.16 * S, 0.075 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0.05 * S, -0.01 * S], conformToSurface: 'auto', parent: animGroup
    });

    // 4. Top Carry Handle / Optic Rail & Energy Gyro Core (core_pivot)
    const railBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, L.recLenZ * 0.82, 0.006 * S, 2, 2.5));
    const railBar = markNamedPart(makeMesh('rl_optic_rail_bar', railBarGeo, matMetal));
    railBar.position.set(0, L.railTopY - 0.011 * S, L.railMidZ);
    animGroup.add(railBar);
    railBarGeo.dispose();

    const railPostBaseY = L.tubeY + L.recH * 0.50 + 0.012 * S;
    makeStrutBetween('rl_rail_post_f', [0, railPostBaseY, L.railMidZ + L.recLenZ * 0.30], [0, L.railTopY - 0.014 * S, L.railMidZ + L.recLenZ * 0.26], [0.016 * S, 0.014 * S], matTrim, { embed: 0.014 * S, parent: animGroup });
    makeStrutBetween('rl_rail_post_b', [0, railPostBaseY, L.railMidZ - L.recLenZ * 0.30], [0, L.railTopY - 0.014 * S, L.railMidZ - L.recLenZ * 0.26], [0.016 * S, 0.014 * S], matTrim, { embed: 0.014 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.tubeY + L.recH * 0.50 + 0.044 * S, L.railMidZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    corePivot.add(makeMesh('rl_guidance_core', coreGemGeo, matGlow, false));
    coreGemGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(0.032 * S, 0.006 * S, 8, 16);
    const coreRing = makeMesh('rl_core_ring', coreRingGeo, matMetal);
    coreRing.rotation.x = Math.PI * 0.5;
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    // 5. Prismatic Recoil Sleeve & Muzzle Collar (recoil_slide_pivot slides -Z ONLY)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.tubeY, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    const sleeveStartZ = L.recMidZ + L.recLenZ * 0.40;
    const sleeveEndZ = L.barrelMaxZ - 0.095 * S;
    const outerSleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, sleeveStartZ],
        [L.rTube * 1.08, sleeveStartZ],
        [L.rTube * 1.08, sleeveStartZ + 0.035 * S],
        [L.rTube * 1.01, sleeveStartZ + 0.055 * S],
        [L.rTube * 1.01, sleeveEndZ],
        [L.rTube * 1.12, sleeveEndZ + 0.018 * S],
        [0, sleeveEndZ + 0.018 * S]
    ], 20), 0.12);
    const outerSleeve = markNamedPart(makeMesh('rl_recoil_sleeve', outerSleeveGeo, matBody));
    outerSleeve.rotation.x = Math.PI * 0.5;
    recoilPivot.add(outerSleeve);
    outerSleeveGeo.dispose();

    const muzzleCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, sleeveEndZ + 0.010 * S],
        [L.rMuzzle * 0.94, sleeveEndZ + 0.010 * S],
        [L.rMuzzle, sleeveEndZ + 0.036 * S],
        [L.rMuzzle, L.barrelMaxZ - 0.018 * S],
        [L.rMuzzle * 0.92, L.barrelMaxZ],
        [L.rBore * 1.04, L.barrelMaxZ],
        [L.rBore * 0.96, L.barrelMaxZ - 0.065 * S],
        [0, L.barrelMaxZ - 0.065 * S]
    ], 20), 0.14);
    const muzzleCollar = markNamedPart(makeMesh('rl_muzzle_collar', muzzleCollarGeo, matMetal));
    muzzleCollar.rotation.x = Math.PI * 0.5;
    recoilPivot.add(muzzleCollar);
    muzzleCollarGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.088 * S, 0.005 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const rib = makeMesh(`rl_muzzle_rib_${i + 1}`, ribGeo, matTrim);
        rib.position.set(Math.cos(ang) * L.rMuzzle * 0.96, Math.sin(ang) * L.rMuzzle * 0.96, L.barrelMaxZ - 0.052 * S);
        rib.rotation.z = ang;
        recoilPivot.add(rib);
    }
    ribGeo.dispose();

    // Recessed homing warhead nose seated strictly inside the bore (zero +Z protrusion past barrelMaxZ)
    const warheadTipZ = L.barrelMaxZ - 0.014 * S;
    const warheadGeo = makeLatheProfile([
        [0, warheadTipZ - 0.12 * S],
        [L.rBore * 0.86, warheadTipZ - 0.12 * S],
        [L.rBore * 0.86, warheadTipZ - 0.055 * S],
        [L.rBore * 0.56, warheadTipZ - 0.018 * S],
        [L.rBore * 0.22, warheadTipZ - 0.004 * S],
        [0, warheadTipZ]
    ], 16);
    const warheadMesh = markNamedPart(makeMesh('rl_chambered_warhead', warheadGeo, matWarhead));
    warheadMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(warheadMesh);
    warheadGeo.dispose();

    const muzzleGlowRingGeo = new THREE.TorusGeometry(L.rBore * 0.98, 0.0055 * S, 8, 20);
    const muzzleGlowRing = makeMesh('rl_muzzle_lock_ring', muzzleGlowRingGeo, matGlow, false);
    muzzleGlowRing.position.set(0, 0, L.barrelMaxZ - 0.010 * S);
    recoilPivot.add(muzzleGlowRing);
    muzzleGlowRingGeo.dispose();

    // 6. Optional Side-Mounted Homing Seeker Optic Pod (structure knob: hasSeekerPod)
    if (hasSeekerPod) {
        const podX = L.recW * 0.50 + L.rPod + 0.028 * S;
        const podY = L.tubeY + 0.024 * S;
        const podZ = L.recMidZ + 0.045 * S;
        const podLen = 0.23 * S;

        makeStrutBetween('rl_seeker_arm', [L.recW * 0.42, podY - 0.010 * S, podZ], [podX - L.rPod * 0.65, podY, podZ], [0.024 * S, 0.020 * S], matMetal, { embed: 0.018 * S, parent: animGroup });

        const podBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPod * 2.0, L.rPod * 1.85, podLen, 0.018 * S, 2, 2.55), 0.12);
        const podBody = markNamedPart(makeMesh('rl_seeker_pod', podBodyGeo, matTrim));
        podBody.position.set(podX, podY, podZ);
        animGroup.add(podBody);
        podBodyGeo.dispose();

        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.020 * S], [L.rPod * 0.88, -0.020 * S], [L.rPod * 0.94, 0.018 * S],
            [L.rPod * 0.84, 0.036 * S], [L.rLens, 0.036 * S], [L.rLens, 0.014 * S], [0, 0.014 * S]
        ], 18), 0.14);
        const bezelMesh = makeMesh('rl_seeker_bezel', bezelGeo, matMetal);
        bezelMesh.position.set(podX, podY, podZ + podLen * 0.48);
        bezelMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(bezelMesh);
        bezelGeo.dispose();

        const lensDiscGeo = makeLatheProfile([
            [0, 0], [L.rLens * 0.96, 0], [L.rLens * 0.96, 0.014 * S], [0, 0.016 * S]
        ], 16);
        const lensDisc = makeMesh('rl_seeker_lens_disc', lensDiscGeo, matLens, false);
        lensDisc.position.set(podX, podY, podZ + podLen * 0.48 + 0.012 * S);
        lensDisc.rotation.x = Math.PI * 0.5;
        animGroup.add(lensDisc);
        lensDiscGeo.dispose();

        const reticleMat = makeCanvasDecal('mat_rl_seeker_reticle', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            ctx2d.fillStyle = '#0E1822';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(cx - w * 0.42, cy);
            ctx2d.lineTo(cx - w * 0.14, cy);
            ctx2d.moveTo(cx + w * 0.14, cy);
            ctx2d.lineTo(cx + w * 0.42, cy);
            ctx2d.moveTo(cx, cy - h * 0.42);
            ctx2d.lineTo(cx, cy - h * 0.14);
            ctx2d.moveTo(cx, cy + h * 0.14);
            ctx2d.lineTo(cx, cy + h * 0.42);
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.07, 0, Math.PI * 2);
            ctx2d.fill();
        }, {
            width: 256, height: 256, clipCircle: true, roughness: 0.14, metalness: 0.12,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('rl_seeker_reticle_decal', lensDisc, reticleMat, [L.rLens * 1.64, L.rLens * 1.64], {
            face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
        });

        const rangefinderGeo = makeRoundedBox(L.rPod * 0.92, 0.032 * S, podLen * 0.72, 0.008 * S, 2, 2.4);
        const rangefinder = makeMesh('rl_laser_rangefinder', rangefinderGeo, matStripe);
        rangefinder.position.set(podX, podY + L.rPod * 0.94, podZ + 0.01 * S);
        animGroup.add(rangefinder);
        rangefinderGeo.dispose();

        const finPodGeo = makeRoundedBox(L.rPod * 1.55, 0.016 * S, 0.028 * S, 0.004 * S, 2, 2.3);
        for (const dy of [-0.026 * S, 0.026 * S]) {
            const pFin = makeMesh(`rl_seeker_heatsink_${dy > 0 ? 't' : 'b'}`, finPodGeo, matMetal);
            pFin.position.set(podX, podY + dy, podZ - podLen * 0.50 - 0.008 * S);
            animGroup.add(pFin);
        }
        finPodGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.foregripY, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.tubeY, L.barrelMaxZ + 0.015 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('thruster_fx', animGroup, [0, L.tubeY, L.rearMinZ - 0.015 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster', 'vfx_muzzle'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY, L.railMidZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_launcher_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_launcher_grip', type: 'box', parentNode: animGroup,
        center: [0, 0.02 * S, 0.02 * S], halfExtents: [0.055 * S, 0.11 * S, 0.08 * S], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}