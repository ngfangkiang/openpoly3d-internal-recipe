// Asset: golden_grace_light_site | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'golden_grace_light_site',
    name: 'Golden Grace Light Site',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['checkpoint_site', 'ground_vfx', 'rotary_rune', 'night_beacon'],
    sceneTags: ['grace', 'site', 'checkpoint', 'holy', 'golden', 'vfx', 'signifier', 'fantasy', 'paladin'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 30, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'erdtree_gold', options: ['erdtree_gold', 'celestial_ivory', 'ember_sanctuary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        rootCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasGuidanceStream: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Erdtree Grace Site', values: { colorway: 'erdtree_gold', accentColor: '', radius: 1.0, rootCount: 5, hasGuidanceStream: true, nightMode: false } },
        compact_min: { label: 'Compact Sanctuary Spark', values: { colorway: 'celestial_ivory', accentColor: '', radius: 0.75, rootCount: 3, hasGuidanceStream: false, nightMode: false } },
        grand_max: { label: 'Grand Sovereign Grace', values: { colorway: 'erdtree_gold', accentColor: '#FFE066', radius: 1.35, rootCount: 7, hasGuidanceStream: true, nightMode: false } },
        night_or_state: { label: 'Night Grace Beacon', values: { colorway: 'erdtree_gold', accentColor: '#FFAA2B', radius: 1.05, rootCount: 5, hasGuidanceStream: true, nightMode: true } },
        alt_silhouette: { label: 'Ember Hearth Shrine', values: { colorway: 'ember_sanctuary', accentColor: '#FF7B29', radius: 1.20, rootCount: 7, hasGuidanceStream: false, nightMode: false } }
    },
    relatedAssets: ['sacred_waystone_monolith', 'gilded_sanctuary_lantern', 'golden_rune_fragment', 'holy_guidance_beam'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo,
        makeCanvasDecal, mountSurfaceDecal,
        makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['erdtree_gold', 'celestial_ivory', 'ember_sanctuary'], 'erdtree_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const rootCount = clampInt(options.rootCount, 3, 7, 5);
    const hasGuidanceStream = options.hasGuidanceStream !== undefined ? Boolean(options.hasGuidanceStream) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, rootCount, hasGuidanceStream, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        erdtree_gold: {
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'],
            glow: '#FFB833',
            gold: '#D4A24C',
            stone: '#3E3B36',
            backing: '#1B1A18',
            root: '#423326',
            sealBg: '#1E1B17'
        },
        celestial_ivory: {
            ramp: ['#FFFFFF', '#FFF8DC', '#E6C87A', '#5E4B28'],
            glow: '#FFE599',
            gold: '#DEC078',
            stone: '#4E525A',
            backing: '#20232B',
            root: '#4F443A',
            sealBg: '#23262E'
        },
        ember_sanctuary: {
            ramp: ['#FFFFFF', '#FFE066', '#FF6B1A', '#59160A'],
            glow: '#FF7B29',
            gold: '#C98A3C',
            stone: '#38302E',
            backing: '#1A1414',
            root: '#3B2820',
            sealBg: '#1D1514'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.erdtree_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S: radius,
        rOuter: radius * 0.96,
        rInner: radius * 0.54,
        rBezel: radius * 0.92,
        rBasin: radius * 0.44,
        rCore: radius * 0.16,
        baseH: radius * 0.032,
        bezelH: radius * 0.064,
        coreY: radius * 0.66,
        vortexH: radius * 1.48,
        rootH: radius * 0.52,
        rootCount,
        hasGuidanceStream: hasGuidanceStream ? 1 : 0
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlameFlip = makeVfxFlipbookTexture('stylized_flame', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_grace_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.90, metalness: 0.04, weathering: 'subtle'
    });
    const matStone = makeMat('mat_grace_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matRoot = makeMat('mat_grace_root', 'wood_natural', {
        color: pal.root, roughness: 0.78, metalness: 0.03, microTexture: true, microKind: 'bark', weathering: 'subtle'
    });
    const matGold = makeMat('mat_grace_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matRuneMask = makeMat('mat_grace_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_grace_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matFlameMask = makeMat('mat_grace_flame_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlameFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_grace_core_solid', 'emissive_core', {
        color: '#FFFDF2', roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 1.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_grace_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0,
        transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_grace_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;
        ctx.clearRect(0, 0, w, h);

        ctx.fillStyle = pal.sealBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.92, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.36, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const aMid = a + Math.PI / 8;
            ctx.strokeStyle = i % 2 === 0 ? glowHex : pal.gold;
            ctx.lineWidth = w * 0.014;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rMax * 0.36, cy + Math.sin(a) * rMax * 0.36);
            ctx.lineTo(cx + Math.cos(a) * rMax * 0.90, cy + Math.sin(a) * rMax * 0.90);
            ctx.stroke();

            ctx.fillStyle = glowHex;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(aMid) * rMax * 0.82, cy + Math.sin(aMid) * rMax * 0.82, w * 0.018, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.42,
        metalness: 0.25,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.85 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.28, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.3,
        pulseAmpRange: [0.78, 1.28]
    });
    registerMaterialEffect(matFlameMask, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects.flipbookFps || 16,
        pulseHz: 1.5,
        pulseAmpRange: [0.80, 1.32]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.erdtree_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_grace_backing) matByName.mat_grace_backing.color.set(p.backing);
        if (matByName.mat_grace_stone) matByName.mat_grace_stone.color.set(p.stone);
        if (matByName.mat_grace_root) matByName.mat_grace_root.color.set(p.root);
        if (matByName.mat_grace_gold) matByName.mat_grace_gold.color.set(p.gold);
        for (const [mName, dInt, nInt] of [
            ['mat_grace_rune_mask', 0.82, 1.55],
            ['mat_grace_glyph_mask', 0.78, 1.50],
            ['mat_grace_flame_mask', 0.80, 1.60],
            ['mat_grace_core_solid', 1.05, 1.85],
            ['mat_grace_halo_blend', 0.65, 1.30],
            ['mat_grace_seal_decal', 0.35, 0.85]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const segRing = lodSeg(28, 16);

    // 1. Daylight Dark-Backing Plinth & Carved Sun-Seal Hearth
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rOuter * 1.04, 0],
        [L.rOuter * 1.02, L.baseH * 0.65],
        [L.rOuter * 0.96, L.baseH],
        [L.rBasin, L.baseH],
        [L.rBasin * 0.86, L.baseH * 0.55],
        [0, L.baseH * 0.55]
    ], segRing);
    const backingMesh = markNamedPart(makeMesh('grace_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const sealDecal = mountSurfaceDecal('grace_sun_seal_decal', backingMesh, matSealDecal, [L.rOuter * 1.68, L.rOuter * 1.68], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.005,
        conformToSurface: false,
        parent: animGroup
    });
    if (sealDecal) markNamedPart(sealDecal);

    // Stepped metallic outer bezel ring (non-coplanar with backing top)
    const bezelGeo = makeLatheProfile([
        [L.rBezel * 0.92, L.baseH * 0.75],
        [L.rBezel * 1.02, L.baseH * 0.75],
        [L.rBezel * 1.00, L.bezelH],
        [L.rBezel * 0.94, L.bezelH],
        [L.rBezel * 0.92, L.baseH * 0.75]
    ], segRing);
    const bezelMesh = markNamedPart(makeMesh('grace_bezel_ring', bezelGeo, matGold));
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const studGeo = makeRoundedBox(0.055 * L.S, 0.036 * L.S, 0.055 * L.S, 0.012 * L.S, { segments: 2, smoothness: 2.3 });
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const stud = makeMesh(`grace_bezel_stud_${i + 1}`, studGeo, matGold);
        stud.position.set(Math.cos(ang) * L.rBezel * 0.97, L.bezelH + 0.006 * L.S, Math.sin(ang) * L.rBezel * 0.97);
        stud.rotation.y = -ang;
        animGroup.add(stud);
    }
    studGeo.dispose();

    // Central charred ash & carved hearth mound
    const hearthGeo = makeLatheProfile([
        [0, L.baseH * 0.45],
        [L.rBasin * 0.96, L.baseH * 0.45],
        [L.rBasin * 0.82, L.baseH * 1.9],
        [L.rBasin * 0.46, L.baseH * 3.1],
        [L.rBasin * 0.22, L.baseH * 2.5],
        [0, L.baseH * 2.2]
    ], lodSeg(18, 12));
    const hearthMesh = markNamedPart(makeMesh('grace_hearth_mound', hearthGeo, matStone));
    animGroup.add(hearthMesh);
    hearthGeo.dispose();

    // 2. Twisted Charred Sanctuary Roots & Grounded Hearth Stones (Asymmetric Focal Massing)
    const stoneFragGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.105 * L.S, 0)));
    for (let i = 0; i < L.rootCount; i++) {
        const baseAng = (i / L.rootCount) * Math.PI * 2 + (i === 0 ? 0.14 : (rand() - 0.5) * 0.22);
        const hScale = 0.85 + (i % 3) * 0.16;
        const rStart = L.rBasin * (0.58 + (i % 2) * 0.14);
        const twist = (i % 2 === 0 ? 1 : -1) * 0.48;
        const pts = [
            [Math.cos(baseAng) * rStart * 1.35, L.baseH * 0.4, Math.sin(baseAng) * rStart * 1.35],
            [Math.cos(baseAng + twist * 0.25) * rStart * 0.85, L.rootH * 0.28 * hScale, Math.sin(baseAng + twist * 0.25) * rStart * 0.85],
            [Math.cos(baseAng + twist * 0.65) * rStart * 0.55, L.rootH * 0.64 * hScale, Math.sin(baseAng + twist * 0.65) * rStart * 0.55],
            [Math.cos(baseAng + twist) * rStart * 0.82, L.rootH * 0.98 * hScale, Math.sin(baseAng + twist) * rStart * 0.82]
        ];
        const rootGeo = makeTaperedTube(pts, [0.056 * L.S, 0.040 * L.S, 0.026 * L.S, 0.011 * L.S], lodSeg(14, 10), lodSeg(7, 6), {
            profile: 'round',
            capEnds: true
        });
        const rootMesh = makeMesh(`grace_sanctuary_root_${i + 1}`, rootGeo, matRoot);
        if (i === 0) markNamedPart(rootMesh);
        animGroup.add(rootMesh);
        rootGeo.dispose();

        const stoneAng = baseAng + Math.PI / L.rootCount;
        const stoneDist = L.rBasin * 1.06 + (i % 2) * 0.06 * L.S;
        const stoneMesh = makeMesh(`grace_hearth_stone_${i + 1}`, stoneFragGeo, matStone);
        stoneMesh.position.set(Math.cos(stoneAng) * stoneDist, L.baseH * 1.25, Math.sin(stoneAng) * stoneDist);
        stoneMesh.scale.set(1.15, 0.62 + (i % 2) * 0.22, 0.95);
        stoneMesh.rotation.set((rand() - 0.5) * 0.14, stoneAng, (rand() - 0.5) * 0.14);
        animGroup.add(stoneMesh);
    }
    stoneFragGeo.dispose();

    // 3. Outer Counter-Rotating Rune Ring & Floating Gilded Shards
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.baseH + 0.022 * L.S, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerRuneGeo = makeShockwaveRingGeo(L.rInner * 0.72, L.rOuter * 0.90, 0.024 * L.S, {
        radialSeg: segRing,
        ringSeg: 2,
        waveCount: 8,
        waveAmp: 0.008 * L.S,
        arcDeg: 360
    });
    const outerRuneMesh = makeMesh('grace_ground_rune_ring', outerRuneGeo, matRuneMask, false);
    outerRuneMesh.userData.allowFloat = true;
    ringOuterPivot.add(outerRuneMesh);
    outerRuneGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.088 * L.S, 0)));
    const shardCapGeo = makeRoundedBox(0.092 * L.S, 0.024 * L.S, 0.044 * L.S, 0.008 * L.S, { segments: 2, smoothness: 2.2 });
    for (let i = 0; i < L.rootCount; i++) {
        const ang = (i / L.rootCount) * Math.PI * 2 + 0.32;
        const orbitR = L.rOuter * 0.80;
        const elevY = (0.20 + (i % 2) * 0.15) * L.S;

        const shard = makeMesh(`grace_rune_shard_${i + 1}`, shardGeo, matStone);
        shard.position.set(Math.cos(ang) * orbitR, elevY, Math.sin(ang) * orbitR);
        shard.scale.set(0.72, 1.45, 0.52);
        shard.rotation.set(0.18, -ang, 0.12);
        shard.userData.allowFloat = true;
        ringOuterPivot.add(shard);

        const cap = makeMesh(`grace_shard_clasp_${i + 1}`, shardCapGeo, matGold);
        cap.position.set(Math.cos(ang) * orbitR, elevY + 0.015 * L.S, Math.sin(ang) * orbitR);
        cap.rotation.set(0.18, -ang, 0.12);
        cap.userData.allowFloat = true;
        ringOuterPivot.add(cap);
    }
    shardGeo.dispose();
    shardCapGeo.dispose();

    // 4. Inner Counter-Rotating Sector-Split Glyph Arcs & Optional Guidance Stream
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.16 * L.S, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.8 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.78, L.rInner * 1.06, 0.13 * L.S, {
            radialSeg: lodSeg(16, 10),
            ringSeg: 2,
            arcDeg: 102,
            startDeg: a * 120,
            waveCount: 3,
            waveAmp: 0.014 * L.S
        });
        const arcMesh = makeMesh(`grace_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    if (hasGuidanceStream) {
        const vortexGeo = makeErodedVortexGeo(0.18 * L.S, 0.54 * L.S, L.vortexH, {
            radialSeg: lodSeg(20, 14),
            heightSeg: 8,
            twistTurns: 1.15,
            waistPinch: 0.34
        });
        const vortexMesh = markNamedPart(makeMesh('grace_ascending_vortex', vortexGeo, matFlameMask, false));
        vortexMesh.position.set(0, 0.05 * L.S, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        // Asymmetric Guidance of Grace light ribbon arcing forward (+Z)
        const guidePts = [
            [0, L.coreY + 0.04 * L.S, 0.04 * L.S],
            [0.08 * L.S, L.coreY + 0.36 * L.S, 0.24 * L.S],
            [-0.04 * L.S, L.coreY + 0.68 * L.S, 0.56 * L.S],
            [0.03 * L.S, L.coreY + 0.94 * L.S, 0.94 * L.S]
        ];
        const guideGeo = makeTaperedTube(guidePts, [0.055 * L.S, 0.085 * L.S, 0.052 * L.S, 0.012 * L.S], lodSeg(18, 12), 6, {
            profile: 'ribbon',
            aspect: 0.28,
            vfxFadeEnds: true,
            normalHint: [0, 1, 0]
        });
        const guideMesh = markNamedPart(makeMesh('grace_guidance_stream', guideGeo, matGlyphMask, false));
        guideMesh.userData.allowFloat = true;
        animGroup.add(guideMesh);
        guideGeo.dispose();
    }

    // 5. Y-Bobbing Floating Grace Flame Core (Single BLEND Halo Cap)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08 * L.S, 0.08 * L.S] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.85 }
    }));

    const flameGeo = makeLatheProfile([
        [0, -L.rCore * 1.35],
        [L.rCore * 0.58, -L.rCore * 0.72],
        [L.rCore * 0.96, -L.rCore * 0.10],
        [L.rCore * 0.72, L.rCore * 0.62],
        [L.rCore * 0.28, L.rCore * 1.28],
        [0, L.rCore * 1.85]
    ], lodSeg(18, 12));
    const corePair = makeVolumetricShellPair('grace_light_core', flameGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    markNamedPart(corePair.coreMesh);
    floatPivot.add(corePair.group);
    flameGeo.dispose();

    // Twin gilded filigree crescent arcs framing the floating grace seed
    for (const [idx, sgn] of [-1, 1].entries()) {
        const arcPts = [
            [sgn * L.rCore * 1.15, -L.rCore * 1.10, 0],
            [sgn * L.rCore * 1.72, -L.rCore * 0.20, sgn * 0.04 * L.S],
            [sgn * L.rCore * 1.56, L.rCore * 0.85, -sgn * 0.03 * L.S],
            [sgn * L.rCore * 0.76, L.rCore * 1.58, 0]
        ];
        const filGeo = makeTaperedTube(arcPts, [0.012 * L.S, 0.022 * L.S, 0.018 * L.S, 0.008 * L.S], lodSeg(14, 10), 6, {
            profile: 'd_trim',
            capEnds: true
        });
        const filMesh = makeMesh(`grace_filigree_arc_${idx === 0 ? 'l' : 'r'}`, filGeo, matGold);
        filMesh.userData.allowFloat = true;
        floatPivot.add(filMesh);
        filGeo.dispose();
    }

    // Spiraling golden ember motes
    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.042 * L.S, 0));
    for (let m = 0; m < 6; m++) {
        const ma = (m / 6) * Math.PI * 2 + 0.45;
        const mr = (0.30 + (m % 2) * 0.14) * L.S;
        const my = (-0.20 + m * 0.11) * L.S;
        const mote = makeMesh(`grace_ember_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * mr, my, Math.sin(ma) * mr);
        mote.rotation.set(0.3 * m, ma, 0.2 * m);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    // 6. Standard Socket & Analytical Colliders
    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(backingMesh, { name: 'col_grace_hearth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(floatPivot, { name: 'col_grace_core', type: 'sphere', parentNode: floatPivot, layer: 'prop' });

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