// Asset: crimson_berserk_rage_sphere | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Pivot: bottom-center (locked)
// Architecture: Zero-flicker MASK cutouts + single volumetric dual-shell core + counter-rotating iron/obsidian cage

export const meta = {
    id: 'crimson_berserk_rage_sphere',
    name: 'Crimson Berserk Rage Sphere',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'night_beacon', 'energy_core'],
    sceneTags: ['vfx', 'crimson', 'berserk', 'rage', 'sphere', 'chaos', 'orc', 'blood', 'aura'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_berserk', options: ['crimson_berserk', 'abyssal_fury', 'solar_wrath'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasLightningCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crimson Berserk Surge', values: { colorway: 'crimson_berserk', accentColor: '', radius: 1.0, shardCount: 6, hasLightningCage: true, nightMode: false } },
        compact_min: { label: 'Compact Rage Orb', values: { colorway: 'crimson_berserk', accentColor: '', radius: 0.75, shardCount: 4, hasLightningCage: false, nightMode: false } },
        grand_max: { label: 'Grand Cataclysm Sphere', values: { colorway: 'crimson_berserk', accentColor: '#FF2A3C', radius: 1.35, shardCount: 8, hasLightningCage: true, nightMode: false } },
        night_or_state: { label: 'Night Blood Overdrive', values: { colorway: 'crimson_berserk', accentColor: '#FF3B6B', radius: 1.05, shardCount: 6, hasLightningCage: true, nightMode: true } },
        alt_silhouette: { label: 'Abyssal Fury Seal', values: { colorway: 'abyssal_fury', accentColor: '#D42BFF', radius: 1.2, shardCount: 8, hasLightningCage: false, nightMode: false } }
    },
    relatedAssets: ['berserker_war_axe', 'crimson_fury_aura_ring', 'obsidian_rage_totem', 'volcanic_blood_crystal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, markNamedPart,
        makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeTaperedTube, makeCurvedPatch,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_berserk', 'abyssal_fury', 'solar_wrath'], 'crimson_berserk');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasLightningCage = options.hasLightningCage !== undefined ? Boolean(options.hasLightningCage) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, shardCount, hasLightningCage, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        crimson_berserk: {
            ramp: ['#FFF5EB', '#FF7B3B', '#D9162B', '#3B040D'],
            glow: '#FF2A3C',
            coreTint: '#FFE8D6',
            obsidian: '#241C21',
            iron: '#322B30',
            brass: '#C48B44'
        },
        abyssal_fury: {
            ramp: ['#F8EEFF', '#E052FF', '#8A12C4', '#1F0433'],
            glow: '#D42BFF',
            coreTint: '#F4DCFF',
            obsidian: '#1D1928',
            iron: '#2A2638',
            brass: '#A58FD4'
        },
        solar_wrath: {
            ramp: ['#FFFFFF', '#FFE66D', '#FF6A00', '#591202'],
            glow: '#FF8C1A',
            coreTint: '#FFF7D6',
            obsidian: '#29201B',
            iron: '#3B3028',
            brass: '#D4A24C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_berserk;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S: radius,
        rOuter: radius * 0.96,
        rInner: radius * 0.56,
        rGyro: radius * 0.52,
        rCore: radius * 0.30,
        coreY: radius * 0.86,
        vortexH: radius * 1.42,
        baseH: 0.022 * radius,
        bezelH: 0.044 * radius,
        shardCount,
        hasLightningCage
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texBoltFlip = makeVfxFlipbookTexture('electric_arc', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', {
        color: '#161217', roughness: 0.90, metalness: 0.04, microKind: 'stone'
    });
    const matObsidian = makeMat('mat_rage_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.86, metalness: 0.06, microKind: 'stone'
    });
    const matIron = makeMat('mat_rage_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_rage_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRuneMask = makeMat('mat_rage_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_rage_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_rage_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matBoltMask = makeMat('mat_rage_bolt_mask', 'emissive_core', {
        color: '#FFFFFF', map: texBoltFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.14, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_rage_core_solid', 'emissive_core', {
        color: pal.coreTint, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 1.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_rage_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_rage_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const maxR = w * 0.46;
        ctx.clearRect(0, 0, w, h);

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * 0.92, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * 0.62, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.ramp[1];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const rTip = maxR * 0.90;
            const rRoot = maxR * 0.34;
            const halfSpread = 0.13;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rTip, cy + Math.sin(a) * rTip);
            ctx.lineTo(cx + Math.cos(a - halfSpread) * rRoot, cy + Math.sin(a - halfSpread) * rRoot);
            ctx.lineTo(cx + Math.cos(a + halfSpread) * rRoot, cy + Math.sin(a + halfSpread) * rRoot);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillStyle = pal.ramp[0];
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        alphaTest: 0.35,
        roughness: 0.22,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const fxPulse = roleProfile.materialEffects ? roleProfile.materialEffects.pulseHz : 2.4;
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.45, 0], pulseHz: fxPulse, pulseAmpRange: [0.75, 1.35] });
    registerMaterialEffect(matVortexMask, { scrollUV: [0, -1.8], pulseHz: fxPulse, pulseAmpRange: [0.70, 1.40] });
    registerMaterialEffect(matBoltMask, { flipbookGrid: [4, 4], flipbookFps: 18, pulseHz: fxPulse, pulseAmpRange: [0.80, 1.40] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_berserk;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rage_obsidian) matByName.mat_rage_obsidian.color.set(p.obsidian);
        if (matByName.mat_rage_iron) matByName.mat_rage_iron.color.set(p.iron);
        if (matByName.mat_rage_brass) matByName.mat_rage_brass.color.set(p.brass);
        if (matByName.mat_rage_core_solid) matByName.mat_rage_core_solid.color.set(p.coreTint);
        if (matByName.mat_rage_halo_blend) matByName.mat_rage_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_rage_rune_mask', 0.90, 1.65],
            ['mat_rage_glyph_mask', 0.82, 1.55],
            ['mat_rage_vortex_mask', 0.78, 1.50],
            ['mat_rage_bolt_mask', 0.95, 1.75],
            ['mat_rage_core_solid', 1.05, 1.85],
            ['mat_rage_halo_blend', 0.72, 1.40],
            ['mat_rage_seal_decal', 0.72, 1.45]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Grounded Daylight-Backing Obsidian Plinth & Forged Iron Bezel
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rOuter * 1.02, 0],
        [L.rOuter * 1.05, L.baseH * 0.55],
        [L.rOuter * 0.96, L.baseH],
        [0, L.baseH]
    ], 24);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rOuter * 0.86, L.baseH * 0.45],
        [L.rOuter * 1.02, L.baseH * 0.45],
        [L.rOuter * 1.00, L.bezelH],
        [L.rOuter * 0.89, L.bezelH],
        [L.rOuter * 0.86, L.baseH * 0.45]
    ], 24));
    const bezelMesh = markNamedPart(makeMesh('vfx_base_bezel_ring', bezelGeo, matIron));
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const sealDiam = L.rOuter * 1.56;
    mountSurfaceDecal('vfx_ground_seal_decal', backingMesh, matSealDecal, [sealDiam, sealDiam], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: false,
        parent: animGroup
    });

    const rivetGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * L.S, 0)));
    for (let i = 0; i < L.shardCount; i++) {
        const a = (i / L.shardCount) * Math.PI * 2;
        const rM = makeMesh(`vfx_bezel_rivet_${i + 1}`, rivetGeo, matBrass);
        rM.position.set(Math.cos(a) * L.rOuter * 0.95, L.bezelH * 0.92, Math.sin(a) * L.rOuter * 0.95);
        rM.rotation.set(0, a, 0);
        animGroup.add(rM);
    }
    rivetGeo.dispose();

    // 2. Outer Counter-Rotating Rune Ring & Jagged Obsidian Rage Shards
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.bezelH + 0.012 * L.S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const groundRuneGeo = makeShockwaveRingGeo(L.rInner * 0.72, L.rOuter * 0.92, 0.04 * L.S, {
        radialSeg: 28, ringSeg: 4, waveCount: 6, waveAmp: 0.025 * L.S, arcDeg: 360
    });
    const groundRuneMesh = markNamedPart(makeMesh('vfx_ground_rune_disc', groundRuneGeo, matRuneMask, false));
    groundRuneMesh.userData.allowFloat = true;
    ringOuterPivot.add(groundRuneMesh);
    groundRuneGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.055 * L.S, 0.07 * L.S],
        [0.092 * L.S, 0.22 * L.S],
        [0.058 * L.S, 0.36 * L.S],
        [0, 0.46 * L.S]
    ], 6)));
    const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0.072 * L.S, 0.14 * L.S],
        [0.104 * L.S, 0.16 * L.S],
        [0.104 * L.S, 0.22 * L.S],
        [0.072 * L.S, 0.24 * L.S]
    ], 6)));

    const shardTips = [];
    for (let i = 0; i < L.shardCount; i++) {
        const ang = (i / L.shardCount) * Math.PI * 2;
        const rOrb = L.rOuter * (0.78 + (i % 2) * 0.09);
        const yBase = (0.14 + (i % 2) * 0.16) * L.S;
        const sx = Math.cos(ang) * rOrb;
        const sz = Math.sin(ang) * rOrb;
        const tiltOut = 0.24 + (rand() - 0.5) * 0.08;

        const sh = makeMesh(`vfx_obsidian_shard_${i + 1}`, shardGeo, matObsidian);
        sh.position.set(sx, yBase, sz);
        sh.rotation.set(Math.sin(ang) * tiltOut, -ang, -Math.cos(ang) * tiltOut);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);

        const col = makeMesh(`vfx_shard_collar_${i + 1}`, collarGeo, matIron);
        col.position.copy(sh.position);
        col.rotation.copy(sh.rotation);
        col.userData.allowFloat = true;
        ringOuterPivot.add(col);

        shardTips.push([sx * 0.92, yBase + 0.38 * L.S, sz * 0.92]);
    }
    shardGeo.dispose();
    collarGeo.dispose();

    // 3. Inner Tilted Gyroscopic Containment Ring & Sector-Split Rage Aura Arcs
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 1.1 }
    }));
    const gyroOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [0.38, 0, 0.24] });

    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.042 * L.S, 0.02 * L.S],
        [0.028 * L.S, 0.10 * L.S],
        [0, 0.18 * L.S]
    ], 5)));

    for (let a = 0; a < 3; a++) {
        const startRad = (a * 120 * Math.PI) / 180;
        const spanRad = (92 * Math.PI) / 180;
        const pts = [];
        for (let k = 0; k <= 8; k++) {
            const th = startRad + (k / 8) * spanRad;
            pts.push([Math.cos(th) * L.rGyro, 0, Math.sin(th) * L.rGyro]);
        }
        const arcTubeGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, [0.026 * L.S, 0.042 * L.S, 0.026 * L.S], 10, 6, {
            profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0], capEnds: true
        }));
        const arcTube = makeMesh(`vfx_gyro_armor_arc_${a + 1}`, arcTubeGeo, matIron);
        arcTube.userData.allowFloat = true;
        gyroOffset.add(arcTube);
        arcTubeGeo.dispose();

        const midTh = startRad + spanRad * 0.5;
        const sp = makeMesh(`vfx_gyro_fang_${a + 1}`, spikeGeo, matBrass);
        sp.position.set(Math.cos(midTh) * (L.rGyro + 0.02 * L.S), 0, Math.sin(midTh) * (L.rGyro + 0.02 * L.S));
        sp.rotation.set(0, -midTh, -Math.PI * 0.5);
        sp.userData.allowFloat = true;
        gyroOffset.add(sp);

        const auraGeo = makeShockwaveRingGeo(L.rGyro * 0.94, L.rGyro * 1.26, 0.14 * L.S, {
            radialSeg: 14, ringSeg: 3, waveCount: 3, waveAmp: 0.04 * L.S, arcDeg: 104, startDeg: a * 120 + 8
        });
        const auraM = makeMesh(`vfx_glyph_arc_${a + 1}`, auraGeo, matGlyphMask, false);
        auraM.userData.allowFloat = true;
        ringInnerPivot.add(auraM);
        auraGeo.dispose();
    }
    spikeGeo.dispose();

    // 4. Floating Crimson Berserk Rage Sphere (Volumetric Dual-Shell + Fractured Shell Plates + Core Pivot)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 1.15 }
    }));
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 32, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreBlobGeo = makeSmoothBlob(L.rCore, { wSeg: 16, hSeg: 12, amp: 0.075, freq: 3.4, seed: 19 });
    const shellPair = makeVolumetricShellPair('vfx_rage_sphere', coreBlobGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    coreBlobGeo.dispose();

    const shellPlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.18 * L.S, 0.15 * L.S, 0.024 * L.S, 2.2 / L.S, 1.9 / L.S, {
        segX: 5, segY: 4, oval: 0.85
    }));
    const plateSpecs = [
        { az: 0.25, el: 0.42 },
        { az: 1.85, el: -0.32 },
        { az: 3.45, el: 0.36 },
        { az: 5.05, el: -0.38 }
    ];
    for (let p = 0; p < plateSpecs.length; p++) {
        const { az, el } = plateSpecs[p];
        const rPlate = L.rCore * 0.90;
        const pl = makeMesh(`vfx_cracked_shell_plate_${p + 1}`, shellPlateGeo, matObsidian);
        pl.position.set(
            Math.cos(el) * Math.sin(az) * rPlate,
            Math.sin(el) * rPlate,
            Math.cos(el) * Math.cos(az) * rPlate
        );
        pl.lookAt(pl.position.x * 2, pl.position.y * 2, pl.position.z * 2);
        pl.userData.allowFloat = true;
        corePivot.add(pl);
    }
    shellPlateGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.048 * L.S, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.55;
        const mote = makeMesh(`vfx_rage_ember_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.42 * L.S, (m % 2 === 0 ? 0.18 : -0.16) * L.S, Math.sin(ma) * 0.42 * L.S);
        mote.rotation.set(0.4, ma, 0.3);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    // 5. Conditional Rage Vortex Funnel & Branched 3D Crimson Lightning Cage
    if (L.hasLightningCage) {
        const vortexGeo = makeErodedVortexGeo(0.32 * L.S, 0.78 * L.S, L.vortexH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.35, waistPinch: 0.24
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_rage_vortex_funnel', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, L.bezelH + 0.02 * L.S, 0);
        vortexMesh.userData.allowFloat = true;
        ringOuterPivot.add(vortexMesh);
        vortexGeo.dispose();

        const boltCount = Math.min(3, shardTips.length);
        for (let b = 0; b < boltCount; b++) {
            const tipIdx = Math.floor((b * shardTips.length) / boltCount);
            const pStart = shardTips[tipIdx];
            const angEnd = (tipIdx / shardTips.length) * Math.PI * 2 + 0.3;
            const pEnd = [
                Math.cos(angEnd) * L.rCore * 0.85,
                L.coreY - L.bezelH + (b === 1 ? 0.08 : -0.06) * L.S,
                Math.sin(angEnd) * L.rCore * 0.85
            ];
            const boltGeo = makeLightningBoltGeo(pStart, pEnd, {
                segments: 7, jaggedness: 0.13 * L.S, radius: 0.018 * L.S, branches: 2, seed: 41 + b * 17
            });
            const boltMesh = makeMesh(`vfx_rage_lightning_${b + 1}`, boltGeo, matBoltMask, false);
            boltMesh.userData.allowFloat = true;
            ringOuterPivot.add(boltMesh);
            boltGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_vfx_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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