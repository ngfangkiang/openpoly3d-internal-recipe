// Asset: lightsaber | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +/-Z edge)
// 5-Layer Hero Sci-Fi Melee Hilt + Spinning Kyber Core + Volumetric Plasma Blade & Optional Crossguard

export const meta = {
    id: 'lightsaber',
    name: 'Plasma Lightsaber',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'lightsaber', 'plasma', 'scifi', 'cyber', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.64, max: 1.06, step: 0.06 },
        emitterWidth: { type: 'number', group: 'proportion', default: 0.13, min: 0.10, max: 0.18, step: 0.02 },
        hasCrossguardVents: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sentinel Cyan Saber', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.86, emitterWidth: 0.13, hasCrossguardVents: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Shoto Saber', values: { rarity: 'rare', accentColor: '', bladeLength: 0.64, emitterWidth: 0.10, hasCrossguardVents: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Greatsaber', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.06, emitterWidth: 0.18, hasCrossguardVents: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Crimson Overdrive', values: { rarity: 'epic', accentColor: '#FF2E54', bladeLength: 0.92, emitterWidth: 0.15, hasCrossguardVents: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Emerald Duelist', values: { rarity: 'epic', accentColor: '#2EE56B', bladeLength: 0.80, emitterWidth: 0.16, hasCrossguardVents: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['scifi_energy_blaster', 'cyber_aegis_buckler', 'plasma_crystal_pickup', 'mecha_trooper_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.64, 1.06, 0.86);
    const emitterWidth = clamp(options.emitterWidth, 0.10, 0.18, 0.13);
    const hasCrossguardVents = options.hasCrossguardVents !== undefined ? Boolean(options.hasCrossguardVents) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, emitterWidth, hasCrossguardVents, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { chrome: '#C2CDD8', dark: '#363D48', brass: '#9CA6B4', grip: '#2B3038', rubber: '#22262E', glow: '#2EE56B' },
        epic: { chrome: '#B8C2D4', dark: '#292D3A', brass: '#C78F42', grip: '#322B3B', rubber: '#1E212B', glow: '#B55CFF' },
        legendary: { chrome: '#D4DEE8', dark: '#2E343F', brass: '#D4A24C', grip: '#2C313A', rubber: '#1F232A', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.026 * S,
        rPommel: 0.036 * S,
        rNeck: 0.021 * S,
        emitterW: emitterWidth * S,
        emitterThickX: 0.068 * S,
        bladeLen: bladeLength * S,
        rBlade: 0.022 * S,
        rQuillon: 0.015 * S,
        quillonLen: 0.135 * S,
        rCrystal: 0.022 * S,
        rRivet: 0.009 * S
    });

    const matChrome = makeMat('mat_saber_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDark = makeMat('mat_saber_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_saber_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_saber_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.05, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_saber_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matCrystal = makeMat('mat_saber_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBladeCore = makeMat('mat_saber_blade_core', 'emissive_core', {
        color: '#F4FBFF', roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matBladeHalo = makeMat('mat_saber_blade_halo', 'glass_clear', {
        color: glowHex, roughness: 0.10, metalness: 0.04,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerMaterialEffect(matBladeCore, { pulseHz: 1.8, pulseAmpRange: [0.88, 1.12] });
    registerMaterialEffect(matCrystal, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_saber_chrome) matByName.mat_saber_chrome.color.set(p.chrome);
        if (matByName.mat_saber_dark) matByName.mat_saber_dark.color.set(p.dark);
        if (matByName.mat_saber_brass) matByName.mat_saber_brass.color.set(p.brass);
        if (matByName.mat_saber_grip) matByName.mat_saber_grip.color.set(p.grip);
        if (matByName.mat_saber_rubber) matByName.mat_saber_rubber.color.set(p.rubber);
        if (matByName.mat_saber_crystal) {
            matByName.mat_saber_crystal.color.set(g);
            setDayEmissive(matByName.mat_saber_crystal, g, 0.48);
            setNightEmissive(matByName.mat_saber_crystal, g, 1.55);
        }
        if (matByName.mat_saber_blade_core) {
            setDayEmissive(matByName.mat_saber_blade_core, g, 0.65);
            setNightEmissive(matByName.mat_saber_blade_core, g, 1.75);
        }
        if (matByName.mat_saber_blade_halo) {
            matByName.mat_saber_blade_halo.color.set(g);
            setDayEmissive(matByName.mat_saber_blade_halo, g, 0.40);
            setNightEmissive(matByName.mat_saber_blade_halo, g, 1.15);
        }
    });

    // Layer 4: Ergonomic Grip Core + Chunky T-Track Rubber Ribs
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matChrome, gem: matCrystal }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'saber_grip_core'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const trackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.135 * S, 0.015 * S, 0.004 * S, 2, 2.5));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rib = makeMesh(`saber_t_track_${i}`, trackGeo, matRubber);
        rib.position.set(Math.cos(ang) * (L.rGrip + 0.005 * S), -0.048 * S, Math.sin(ang) * (L.rGrip + 0.005 * S));
        rib.rotation.y = -ang;
        animGroup.add(rib);
    }
    trackGeo.dispose();

    // Heavy Flared Pommel Assembly + Swivel D-Ring
    const pommelY = gripRes.pommelBottomY;
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.048 * S],
        [L.rPommel * 0.72, -0.048 * S],
        [L.rPommel * 0.96, -0.036 * S],
        [L.rPommel * 1.05, -0.012 * S],
        [L.rPommel * 0.90, 0.006 * S],
        [L.rGrip * 1.06, 0.022 * S],
        [0, 0.022 * S]
    ], 12));
    const pommelMesh = markNamedPart(makeMesh('saber_pommel_cap', pommelGeo, matDark));
    pommelMesh.position.set(0, pommelY, 0);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const pommelCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S],
        [L.rPommel * 1.08, -0.008 * S],
        [L.rPommel * 1.12, 0],
        [L.rPommel * 1.08, 0.008 * S],
        [0, 0.008 * S]
    ], 12));
    const pommelCollar = makeMesh('saber_pommel_brass_ring', pommelCollarGeo, matBrass);
    pommelCollar.position.set(0, pommelY - 0.016 * S, 0);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    const dBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.020 * S, 0.005 * S, 2, 2.4));
    const dBracket = makeMesh('saber_dring_lug', dBracketGeo, matChrome);
    dBracket.position.set(0, pommelY - 0.048 * S, 0);
    animGroup.add(dBracket);
    dBracketGeo.dispose();

    const dRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 6, 14);
    const dRing = makeMesh('saber_belt_dring', dRingGeo, matBrass);
    dRing.position.set(0, pommelY - 0.068 * S, 0);
    animGroup.add(dRing);
    dRingGeo.dispose();

    // Asymmetric Activation Control Box (+X Side) + Igniter Stud + 256px Telemetry Decal
    const actBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.032 * S, 0.088 * S, 0.038 * S, 0.005 * S, 0.006 * S, 0.005 * S, { upAxis: '+x' }));
    const actBox = markNamedPart(makeMesh('saber_activation_box', actBoxGeo, matDark));
    actBox.position.set(L.rGrip + 0.008 * S, 0.052 * S, 0);
    animGroup.add(actBox);
    actBoxGeo.dispose();

    const igniterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.024 * S, 0.020 * S, 0.004 * S, 2, 2.5));
    const igniterStud = makeMesh('saber_igniter_stud', igniterGeo, matBrass);
    igniterStud.position.set(L.rGrip + 0.022 * S, 0.072 * S, 0);
    animGroup.add(igniterStud);
    igniterGeo.dispose();

    const chargePortGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.013 * S, 0], [0.013 * S, 0.012 * S], [0.009 * S, 0.016 * S], [0, 0.016 * S]
    ], 10));
    const chargePort = makeMesh('saber_recharge_port', chargePortGeo, matBrass);
    chargePort.rotation.z = Math.PI * 0.5;
    chargePort.position.set(-(L.rGrip + 0.002 * S), 0.048 * S, 0);
    animGroup.add(chargePort);
    chargePortGeo.dispose();

    const telemetryMat = makeCanvasDecal('mat_saber_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        for (let b = 0; b < 4; b++) {
            ctx2d.fillStyle = b < 3 ? glowHex : '#FF9E2C';
            ctx2d.fillRect(36, 44 + b * 42, w - 72, 26);
        }
        ctx2d.fillStyle = '#E8F2FC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-V', w * 0.5, h - 20, w - 32);
    }, {
        width: 256, height: 256, roughness: 0.24, metalness: 0.20,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('saber_activation_decal', actBox, telemetryMat, [0.028 * S, 0.036 * S], {
        face: '+x', offsetUV: [0, -0.016 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Layer 5: Exposed Kyber Crystal Chamber & Spinning Core Pivot
    const chamberBotY = gripRes.topY + 0.004 * S;
    const chamberTopY = chamberBotY + 0.068 * S;
    const chamberMidY = (chamberBotY + chamberTopY) * 0.5;

    const chamberRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S],
        [L.rGrip * 1.38, -0.010 * S],
        [L.rGrip * 1.44, 0],
        [L.rGrip * 1.38, 0.010 * S],
        [0, 0.010 * S]
    ], 14));
    const chamberBotRing = makeMesh('saber_chamber_ring_bot', chamberRingGeo, matChrome);
    chamberBotRing.position.set(0, chamberBotY, 0);
    animGroup.add(chamberBotRing);

    const chamberTopRing = makeMesh('saber_chamber_ring_top', chamberRingGeo, matChrome);
    chamberTopRing.position.set(0, chamberTopY, 0);
    animGroup.add(chamberTopRing);
    chamberRingGeo.dispose();

    const cageR = L.rGrip * 1.24;
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const sx = Math.cos(ang) * cageR;
        const sz = Math.sin(ang) * cageR;
        makeStrutBetween(
            `saber_chamber_strut_${i}`,
            [sx, chamberBotY, sz],
            [sx, chamberTopY, sz],
            0.0065 * S,
            matDark,
            { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, chamberMidY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0)));
    crystalGeo.scale(0.75, 1.38, 0.75);
    corePivot.add(makeMesh('saber_kyber_crystal', crystalGeo, matCrystal, false));
    crystalGeo.dispose();

    // Layer 1 & 3: Stepped Brass Choke Neck + Oversized Sculpted Emitter Shroud
    const neckBotY = chamberTopY + 0.004 * S;
    const neckH = 0.056 * S;
    const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rGrip * 1.18, 0],
        [L.rNeck * 1.05, neckH * 0.25],
        [L.rNeck * 0.96, neckH * 0.55],
        [L.rNeck * 1.15, neckH * 0.80],
        [L.emitterW * 0.42, neckH],
        [0, neckH]
    ], 16));
    const neckMesh = markNamedPart(makeMesh('saber_choke_neck', neckGeo, matBrass));
    neckMesh.position.set(0, neckBotY, 0);
    animGroup.add(neckMesh);
    neckGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.005 * S], [L.rNeck * 1.62, -0.005 * S], [L.rNeck * 1.68, 0],
        [L.rNeck * 1.62, 0.005 * S], [0, 0.005 * S]
    ], 14));
    for (let f = 0; f < 2; f++) {
        const fin = makeMesh(`saber_heatsink_fin_${f}`, finGeo, matDark);
        fin.position.set(0, neckBotY + (0.018 + f * 0.020) * S, 0);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const emitterBaseY = neckBotY + neckH;
    const hw = L.emitterW * 0.5;
    // Asymmetric slanted emitter shroud (+Z taller than -Z for unmistakable hero silhouette)
    const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.78, -0.008 * S],
        [hw * 0.78, -0.008 * S],
        [hw * 1.06, 0.028 * S],
        [hw * 0.98, 0.098 * S],
        [hw * 0.62, 0.106 * S],
        [hw * 0.48, 0.064 * S],
        [-hw * 0.48, 0.056 * S],
        [-hw * 0.62, 0.074 * S],
        [-hw * 0.96, 0.068 * S],
        [-hw * 1.04, 0.024 * S]
    ], L.emitterThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.16);
    const shroudMesh = markNamedPart(makeMesh('saber_emitter_shroud', shroudGeo, matChrome));
    shroudMesh.position.set(0, emitterBaseY, 0);
    animGroup.add(shroudMesh);
    shroudGeo.dispose();

    const emitterCoreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBlade * 1.55, 0],
        [L.rBlade * 1.68, 0.024 * S],
        [L.rBlade * 1.48, 0.058 * S],
        [L.rBlade * 1.25, 0.066 * S],
        [0, 0.066 * S]
    ], 16));
    const emitterCore = makeMesh('saber_emitter_aperture', emitterCoreGeo, matDark);
    emitterCore.position.set(0, emitterBaseY + 0.006 * S, 0);
    animGroup.add(emitterCore);
    emitterCoreGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`saber_emitter_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.emitterThickX * 0.50), emitterBaseY + 0.030 * S, sz * (hw * 0.58));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Structure Knob: Optional Twin Plasma Crossguard Vents (+Z / -Z)
    if (hasCrossguardVents) {
        const ventY = emitterBaseY + 0.036 * S;
        const ventGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.022 * S, 0],
            [0.025 * S, 0.020 * S],
            [0.021 * S, 0.052 * S],
            [0.017 * S, 0.062 * S],
            [0, 0.062 * S]
        ], 12));
        const ventCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.006 * S], [0.028 * S, -0.006 * S], [0.028 * S, 0.006 * S], [0, 0.006 * S]
        ], 12));
        const quillonGeo = makeLatheProfile([
            [0, 0],
            [L.rQuillon * 0.92, 0.008 * S],
            [L.rQuillon * 1.00, L.quillonLen * 0.25],
            [L.rQuillon * 0.86, L.quillonLen * 0.82],
            [L.rQuillon * 0.52, L.quillonLen * 0.95],
            [0, L.quillonLen]
        ], 12);

        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            const ventStartZ = sz * (hw * 0.72);
            const vent = markNamedPart(makeMesh(`saber_crossguard_vent_${tag}`, ventGeo, matDark));
            vent.position.set(0, ventY, ventStartZ);
            vent.rotation.x = sz * Math.PI * 0.5;
            animGroup.add(vent);

            const collar = makeMesh(`saber_crossguard_collar_${tag}`, ventCollarGeo, matBrass);
            collar.position.set(0, ventY, ventStartZ + sz * 0.024 * S);
            collar.rotation.x = sz * Math.PI * 0.5;
            animGroup.add(collar);

            const quillonPair = makeVolumetricShellPair(
                `saber_quillon_plasma_${tag}`,
                quillonGeo,
                matBladeCore,
                matBladeHalo,
                { coreScale: 0.60, gltfSafeOpaqueCore: true }
            );
            quillonPair.group.position.set(0, ventY, ventStartZ + sz * 0.048 * S);
            quillonPair.group.rotation.x = sz * Math.PI * 0.5;
            animGroup.add(markNamedPart(quillonPair.group));
        }
        ventGeo.dispose();
        ventCollarGeo.dispose();
        quillonGeo.dispose();
    }

    // Layer 2: Volumetric Dual-Shell Plasma Blade (+Y Axis)
    const bladeStartY = emitterBaseY + 0.056 * S;
    const bladeGeo = makeLatheProfile([
        [0, 0],
        [L.rBlade * 0.88, 0.012 * S],
        [L.rBlade * 1.05, L.bladeLen * 0.08],
        [L.rBlade * 1.00, L.bladeLen * 0.55],
        [L.rBlade * 0.88, L.bladeLen * 0.88],
        [L.rBlade * 0.58, L.bladeLen * 0.96],
        [0, L.bladeLen]
    ], 16);
    const bladePair = makeVolumetricShellPair(
        'saber_plasma_blade',
        bladeGeo,
        matBladeCore,
        matBladeHalo,
        { coreScale: 0.62, gltfSafeOpaqueCore: true }
    );
    bladePair.group.position.set(0, bladeStartY, 0);
    animGroup.add(markNamedPart(bladePair.group));
    bladeGeo.dispose();

    // Sockets & Analytical Capsule Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeStartY + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_lightsaber_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}