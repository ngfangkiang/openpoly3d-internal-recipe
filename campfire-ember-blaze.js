// Asset: campfire_ember_blaze | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Zero-Flicker MASK + Single-Shell Volumetric Core

export const meta = {
    id: 'campfire_ember_blaze',
    name: 'Campfire Ember Blaze',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'night_beacon'],
    sceneTags: ['vfx', 'campfire', 'fire', 'ember', 'blaze', 'flame', 'hearth', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hearth_amber', options: ['hearth_amber', 'alchemical_emerald', 'arcane_cobalt', 'soul_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        flameHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        emberCount: { type: 'number', group: 'structure', default: 8, min: 4, max: 12, step: 4 },
        hasStoneRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Hearth Ember Blaze', values: { colorway: 'hearth_amber', accentColor: '', radius: 1.0, flameHeight: 1.0, emberCount: 8, hasStoneRing: true, nightMode: false } },
        compact_min: { label: 'Compact Trail Fire', values: { colorway: 'hearth_amber', accentColor: '', radius: 0.75, flameHeight: 0.75, emberCount: 4, hasStoneRing: false, nightMode: false } },
        grand_max: { label: 'Grand Soul Pyre', values: { colorway: 'soul_magenta', accentColor: '', radius: 1.35, flameHeight: 1.35, emberCount: 12, hasStoneRing: true, nightMode: false } },
        night_or_state: { label: 'Night Bonfire Glow', values: { colorway: 'hearth_amber', accentColor: '#FF9E2C', radius: 1.05, flameHeight: 1.15, emberCount: 8, hasStoneRing: true, nightMode: true } },
        alt_silhouette: { label: 'Alchemical Wildflame', values: { colorway: 'alchemical_emerald', accentColor: '#2EF2A5', radius: 1.20, flameHeight: 1.20, emberCount: 12, hasStoneRing: false, nightMode: false } }
    },
    relatedAssets: ['camping_tripod_cauldron', 'stylized_log_bench', 'lantern_iron_post', 'arcane_healing_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeSmoothBlob, makeRoundedBox, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeVfxAlphaGradient, makeVfxFlipbookTexture,
        makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hearth_amber', 'alchemical_emerald', 'arcane_cobalt', 'soul_magenta'], 'hearth_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const flameHeight = clamp(options.flameHeight, 0.75, 1.35, 1.0);
    const emberCount = clampInt(options.emberCount, 4, 12, 8);
    const hasStoneRing = options.hasStoneRing !== undefined ? Boolean(options.hasStoneRing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, flameHeight, emberCount, hasStoneRing, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        hearth_amber: {
            ramp: ['#FFFFFF', '#FFE066', '#FF6B00', '#6B0F08'],
            glow: '#FF9E2C', coal: '#FF5719', stone: '#686A70', wood: '#5A3A22', ash: '#1E1B1E', iron: '#3A414A'
        },
        alchemical_emerald: {
            ramp: ['#FFFFFF', '#C6FF99', '#1FD664', '#0A3D22'],
            glow: '#2EF2A5', coal: '#14B866', stone: '#4F5A54', wood: '#4D3D2B', ash: '#171E1B', iron: '#333F3A'
        },
        arcane_cobalt: {
            ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#1A0B4E'],
            glow: '#00E5FF', coal: '#1F9BFF', stone: '#495264', wood: '#433B4C', ash: '#171A24', iron: '#343C4A'
        },
        soul_magenta: {
            ramp: ['#FFF0F6', '#FF85C0', '#D41C7A', '#3B0726'],
            glow: '#FF3B6B', coal: '#E62E7A', stone: '#564752', wood: '#4C303D', ash: '#1F171D', iron: '#3E333C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hearth_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius,
        rInner: radius * 0.44,
        rOuter: radius * 0.86,
        flameH: 1.18 * flameHeight * (0.75 + 0.25 * radius),
        coreY: 0.34 * flameHeight * (0.75 + 0.25 * radius),
        rCore: 0.20 * radius,
        rLog: 0.072 * radius,
        logLen: 0.68 * radius,
        ashH: 0.042 * radius,
        rStone: 0.145 * radius,
        rEmber: 0.042 * radius
    });

    const texFlameFlipbook = makeVfxFlipbookTexture('stylized_flame', {
        cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp
    });
    const texVortexGrad = makeVfxAlphaGradient('stylized_flame', {
        size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp
    });
    const texScorchRing = makeVfxAlphaGradient('rune_ring', {
        size: 128, steps: 4, colorRamp: pal.ramp
    });

    const matAsh = makeMat('mat_campfire_ash', 'stone_mineral', {
        color: pal.ash, roughness: 0.92, metalness: 0.02, aoMode: 'warm', aoBottom: 0.72, aoTop: 1.0
    });
    const matStone = makeMat('mat_campfire_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, microTexture: true, microKind: 'stone',
        weathering: 'subtle', aoMode: 'warm', aoBottom: 0.68, aoTop: 1.0
    });
    const matWood = makeMat('mat_campfire_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'bark',
        weathering: 'subtle', aoMode: 'warm', aoBottom: 0.66, aoTop: 1.0
    });
    const matIron = makeMat('mat_campfire_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.84, microTexture: true, microKind: 'metal'
    });
    const matCoal = makeMat('mat_campfire_coal', 'emissive_core', {
        color: '#2A1816', roughness: 0.52, metalness: 0.04,
        emissive: pal.coal, emissiveIntensity: nightMode ? 1.45 : 0.78,
        dayEmissive: pal.coal, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matFlameMask = makeMat('mat_vfx_flame_flipbook', 'emissive_core', {
        color: '#FFFFFF', map: texFlameFlipbook, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.88,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.88, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_vfx_flame_vortex', 'emissive_core', {
        color: '#FFFFFF', map: texVortexGrad, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matScorchMask = makeMat('mat_vfx_scorch_ring', 'emissive_core', {
        color: '#FFFFFF', map: texScorchRing, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.26, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_blaze_core', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_blaze_halo', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const fxPreset = roleProfile.materialEffects || { scrollUV: [0, -1.4], pulseHz: 1.8, pulseAmpRange: [0.75, 1.35], flipbookFps: 18 };
    registerMaterialEffect(matFlameMask, {
        flipbookGrid: [4, 4], flipbookFps: fxPreset.flipbookFps || 18,
        pulseHz: 2.1, pulseAmpRange: [0.80, 1.32]
    });
    registerMaterialEffect(matVortexMask, {
        scrollUV: [0.20, -1.45], pulseHz: fxPreset.pulseHz || 1.8, pulseAmpRange: fxPreset.pulseAmpRange || [0.75, 1.35]
    });
    registerMaterialEffect(matScorchMask, {
        scrollUV: [0.22, 0], pulseHz: 1.2, pulseAmpRange: [0.70, 1.22]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hearth_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_campfire_ash) matByName.mat_campfire_ash.color.set(p.ash);
        if (matByName.mat_campfire_stone) matByName.mat_campfire_stone.color.set(p.stone);
        if (matByName.mat_campfire_wood) matByName.mat_campfire_wood.color.set(p.wood);
        if (matByName.mat_campfire_iron) matByName.mat_campfire_iron.color.set(p.iron);
        if (matByName.mat_campfire_coal) {
            setDayEmissive(matByName.mat_campfire_coal, p.coal, 0.78);
            setNightEmissive(matByName.mat_campfire_coal, g, 1.45);
        }
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_flame_flipbook', 0.88, 1.65],
            ['mat_vfx_flame_vortex', 0.80, 1.55],
            ['mat_vfx_scorch_ring', 0.62, 1.35],
            ['mat_vfx_blaze_core', 0.95, 1.80],
            ['mat_vfx_blaze_halo', 0.65, 1.35]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Dark-Backing Ash Hearth Mound & Glowing Coal Bed (Daylight/Snow Contrast)
    const ashGeo = makeLatheProfile([
        [0, 0],
        [L.rOuter * 1.08, 0],
        [L.rOuter * 1.04, L.ashH * 0.45],
        [L.rOuter * 0.76, L.ashH * 0.85],
        [L.rInner * 0.75, L.ashH],
        [0, L.ashH * 1.08]
    ], lodSeg(24, 16));
    const ashDisc = markNamedPart(makeMesh('vfx_ash_hearth_disc', ashGeo, matAsh));
    animGroup.add(ashDisc);
    ashGeo.dispose();

    const coalBedGeo = makeSmoothBlob(L.rInner * 0.96, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 17
    });
    const coalBed = markNamedPart(makeMesh('vfx_ember_coal_bed', coalBedGeo, matCoal));
    coalBed.position.set(0, L.ashH * 0.85, 0);
    animGroup.add(coalBed);
    coalBedGeo.dispose();

    const coalChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.082 * L.rBase, 0)));
    for (let c = 0; c < 6; c++) {
        const ca = (c / 6) * Math.PI * 2 + 0.28;
        const cr = L.rInner * (0.42 + (c % 2) * 0.30);
        const chunk = makeMesh(`vfx_coal_nugget_${c + 1}`, coalChunkGeo, matCoal);
        chunk.position.set(Math.cos(ca) * cr, L.ashH * 1.12, Math.sin(ca) * cr);
        chunk.rotation.set(rand() * 0.9, ca, rand() * 0.9);
        chunk.scale.set(1.15, 0.65, 0.95);
        animGroup.add(chunk);
    }
    coalChunkGeo.dispose();

    // 2. Crossed Charred Firewood Logs (5 angled logs embedded into ash bed)
    const logCount = 5;
    for (let l = 0; l < logCount; l++) {
        const la = (l / logCount) * Math.PI * 2 + 0.18 + (rand() - 0.5) * 0.12;
        const tiltRad = 0.34 + (l % 2) * 0.10;
        const rStart = L.rOuter * 0.72;
        const rEnd = L.rInner * 0.24;
        const yStart = L.ashH * 0.55;
        const yEnd = L.ashH + L.logLen * Math.sin(tiltRad) * 0.78;
        const p0 = [Math.cos(la) * rStart, yStart, Math.sin(la) * rStart];
        const p1 = [Math.cos(la + 0.08) * (rStart * 0.50), (yStart + yEnd) * 0.52, Math.sin(la + 0.08) * (rStart * 0.50)];
        const p2 = [Math.cos(la + 0.16) * rEnd, yEnd, Math.sin(la + 0.16) * rEnd];
        const logGeo = makeTaperedTube([p0, p1, p2], [L.rLog * 1.12, L.rLog * 0.96, L.rLog * 0.72], lodSeg(8, 6), lodSeg(8, 6), { capEnds: true });
        const logMesh = makeMesh(`vfx_charred_log_${l + 1}`, logGeo, matWood);
        animGroup.add(logMesh);
        logGeo.dispose();

        const tipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLog * 0.78, 0)));
        const tipMesh = makeMesh(`vfx_log_ember_tip_${l + 1}`, tipGeo, matCoal);
        tipMesh.position.set(p2[0], p2[1] - L.rLog * 0.12, p2[2]);
        tipMesh.rotation.set(0.3, la, 0.2);
        animGroup.add(tipMesh);
        tipGeo.dispose();
    }

    // 3. Optional Sculpted Stone Hearth Ring + Forged Iron Stakes (structure knob)
    if (hasStoneRing) {
        const stoneCount = 8;
        for (let s = 0; s < stoneCount; s++) {
            const sa = (s / stoneCount) * Math.PI * 2 + (rand() - 0.5) * 0.08;
            const sr = L.rOuter * (0.93 + (s % 2) * 0.04);
            const stGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rStone, {
                wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6,
                scaleX: 1.22, scaleY: 0.72 + (s % 3) * 0.09, scaleZ: 0.96, seed: 30 + s * 7
            })));
            const stMesh = makeMesh(`vfx_hearth_stone_${s + 1}`, stGeo, matStone);
            stMesh.position.set(Math.cos(sa) * sr, L.rStone * 0.44, Math.sin(sa) * sr);
            stMesh.rotation.set((rand() - 0.5) * 0.12, -sa + Math.PI * 0.5, (rand() - 0.5) * 0.12);
            animGroup.add(stMesh);
            stGeo.dispose();
        }

        const stakeGeo = makeRoundedBox(0.055 * L.rBase, 0.24 * L.rBase, 0.055 * L.rBase, 0.012 * L.rBase, { segments: 2, smoothness: 2.3, taper: 0.78 });
        const capGeo = makeLatheProfile([[0, 0], [0.042 * L.rBase, 0], [0.042 * L.rBase, 0.022 * L.rBase], [0, 0.036 * L.rBase]], 10);
        for (let k = 0; k < 4; k++) {
            const ka = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            const kr = L.rOuter * 1.02;
            const stake = makeMesh(`vfx_iron_stake_${k + 1}`, stakeGeo, matIron);
            stake.position.set(Math.cos(ka) * kr, 0.105 * L.rBase, Math.sin(ka) * kr);
            stake.rotation.set(Math.sin(ka) * 0.10, -ka, -Math.cos(ka) * 0.10);
            animGroup.add(stake);

            const cap = makeMesh(`vfx_iron_stake_cap_${k + 1}`, capGeo, matIron);
            cap.position.set(Math.cos(ka) * kr, 0.215 * L.rBase, Math.sin(ka) * kr);
            animGroup.add(cap);
        }
        stakeGeo.dispose();
        capGeo.dispose();
    }

    // 4. Outer Rotating Heat-Shimmer & Sector-Split Ember Waves
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ashH * 0.65, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const scorchDiscGeo = new THREE.RingGeometry(L.rInner * 0.75, L.rOuter * 0.96, lodSeg(28, 18));
    scorchDiscGeo.rotateX(-Math.PI * 0.5);
    const scorchDisc = makeMesh('vfx_ground_scorch_ring', scorchDiscGeo, matScorchMask, false);
    scorchDisc.position.set(0, 0.012, 0);
    scorchDisc.userData.allowFloat = true;
    ringOuterPivot.add(scorchDisc);
    scorchDiscGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const waveGeo = makeShockwaveRingGeo(L.rInner * 0.88, L.rOuter * 0.82, 0.16 * L.flameH, {
            arcDeg: 98, startDeg: a * 120, waveCount: 3, waveAmp: 0.035 * L.rBase
        });
        const waveM = makeMesh(`vfx_heat_wave_arc_${a + 1}`, waveGeo, matVortexMask, false);
        waveM.position.set(0, 0.06 * L.rBase, 0);
        waveM.userData.allowFloat = true;
        ringOuterPivot.add(waveM);
        waveGeo.dispose();
    }

    // 5. Inner Counter-Rotating Twisted Flame Vortex + Sculpted 3D Flame Ribbons (100% MASK Cutout)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.ashH * 1.15, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 1.1 }
    }));

    const vortexGeo = makeErodedVortexGeo(L.rInner * 0.76, L.rInner * 0.18, L.flameH * 0.92, {
        radialSeg: lodSeg(20, 14), heightSeg: lodSeg(8, 6), twistTurns: 1.15, waistPinch: 0.74
    });
    const vortexMesh = markNamedPart(makeMesh('vfx_flame_vortex_funnel', vortexGeo, matVortexMask, false));
    vortexMesh.userData.allowFloat = true;
    ringInnerPivot.add(vortexMesh);
    vortexGeo.dispose();

    const tongueCount = 4;
    for (let t = 0; t < tongueCount; t++) {
        const ta = (t / tongueCount) * Math.PI * 2 + 0.42;
        const hScale = 0.74 + (t % 2) * 0.24 + (t === 0 ? 0.12 : 0);
        const rFoot = L.rInner * 0.78;
        const rMid = L.rInner * 0.56;
        const rTip = L.rInner * 0.12;
        const pts = [
            [Math.cos(ta) * rFoot, 0.02, Math.sin(ta) * rFoot],
            [Math.cos(ta + 0.42) * rMid, L.flameH * hScale * 0.46, Math.sin(ta + 0.42) * rMid],
            [Math.cos(ta + 0.92) * rTip, L.flameH * hScale, Math.sin(ta + 0.92) * rTip]
        ];
        const tongueGeo = makeTaperedTube(
            pts,
            [0.14 * L.rBase, 0.11 * L.rBase, 0.024 * L.rBase],
            lodSeg(10, 6), lodSeg(6, 5),
            { profile: 'ribbon', aspect: 0.36, vfxFadeEnds: true }
        );
        const tongueMesh = makeMesh(`vfx_flame_tongue_${t + 1}`, tongueGeo, matFlameMask, false);
        tongueMesh.userData.allowFloat = true;
        ringInnerPivot.add(tongueMesh);
        tongueGeo.dispose();
    }

    // 6. Floating Volumetric Blaze Core (Single BLEND Halo) + Spiraling Rising Embers
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 1.0 }
    }));

    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    coreGeo.scale(0.88, 1.32, 0.88);
    const blazeShell = makeVolumetricShellPair('vfx_blaze_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    blazeShell.coreMesh.userData.allowFloat = true;
    blazeShell.haloMesh.userData.allowFloat = true;
    floatPivot.add(blazeShell.group);
    coreGeo.dispose();

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rEmber, 0)));
    for (let e = 0; e < emberCount; e++) {
        const u = (e + 0.5) / emberCount;
        const ea = u * Math.PI * 4.5 + 0.3;
        const er = L.rInner * (0.86 - u * 0.38) + (e % 2) * 0.07 * L.rBase;
        const ey = (u * 0.88 - 0.14) * L.flameH;
        const eMat = e % 3 === 0 ? matCoal : matCoreSolid;
        const ember = makeMesh(`vfx_ember_spark_${e + 1}`, emberGeo, eMat, false);
        ember.position.set(Math.cos(ea) * er, ey, Math.sin(ea) * er);
        ember.rotation.set(0.45 * e, ea, 0.32 * e);
        const sEmber = 0.72 + (1.0 - u) * 0.55;
        ember.scale.set(sEmber * 0.85, sEmber * 1.35, sEmber * 0.85);
        ember.userData.allowFloat = true;
        floatPivot.add(ember);
    }
    emberGeo.dispose();

    // 7. Standard Hardware Socket & Physics Collider
    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_campfire_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}