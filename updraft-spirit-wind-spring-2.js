// Asset: updraft_spirit_wind_spring | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Grounded carved spirit-stone wind well with counter-rotating MASK updraft vortex, helical wind ribbons, orbiting rune monoliths, and volumetric spirit seed.
// Zero-sort-flicker glTF 2.0 hybrid: alphaTest MASK vortex/ribbons + single BLEND halo on core; daylight dark-slate backing + brass inlays.

export const meta = {
    id: 'updraft_spirit_wind_spring',
    name: 'Updraft Spirit Wind Spring',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'updraft_launcher', 'night_beacon'],
    sceneTags: ['vfx', 'wind', 'updraft', 'spirit', 'spring', 'vortex', 'fantasy', 'ranger'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'zephyr_jade', options: ['zephyr_jade', 'celestial_azure', 'autumn_gale'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        vortexHeight: { type: 'number', group: 'proportion', default: 1.85, min: 1.35, max: 2.45, step: 0.25 },
        stoneCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasSpiritRibbons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Zephyr Spirit Updraft', values: { colorway: 'zephyr_jade', accentColor: '', radius: 1.0, vortexHeight: 1.85, stoneCount: 6, hasSpiritRibbons: true, nightMode: false } },
        compact_min: { label: 'Compact Breeze Well', values: { colorway: 'celestial_azure', accentColor: '', radius: 0.75, vortexHeight: 1.35, stoneCount: 4, hasSpiritRibbons: false, nightMode: false } },
        grand_max: { label: 'Grand Tempest Spring', values: { colorway: 'zephyr_jade', accentColor: '', radius: 1.35, vortexHeight: 2.45, stoneCount: 8, hasSpiritRibbons: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Gale Surge', values: { colorway: 'celestial_azure', accentColor: '#00E5FF', radius: 1.05, vortexHeight: 2.0, stoneCount: 6, hasSpiritRibbons: true, nightMode: true } },
        alt_silhouette: { label: 'Autumn Shrine Spring', values: { colorway: 'autumn_gale', accentColor: '#FF9E2C', radius: 1.2, vortexHeight: 1.6, stoneCount: 8, hasSpiritRibbons: false, nightMode: false } }
    },
    relatedAssets: ['skyward_glider_wings', 'ancient_wind_shrine_pillar', 'zephyr_spirit_lantern', 'floating_moss_stepping_stones'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeTaperedTube,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['zephyr_jade', 'celestial_azure', 'autumn_gale'], 'zephyr_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const vortexHeight = clamp(options.vortexHeight, 1.35, 2.45, 1.85);
    const stoneCount = clampInt(options.stoneCount, 4, 8, 6);
    const hasSpiritRibbons = options.hasSpiritRibbons !== undefined ? Boolean(options.hasSpiritRibbons) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, vortexHeight, stoneCount, hasSpiritRibbons, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        zephyr_jade: {
            ramp: ['#FFFFFF', '#B8FFEA', '#20D4A8', '#0A3B38'],
            glow: '#2CF5C5',
            stone: '#525E61',
            backing: '#142022',
            moss: '#3B8C5A',
            brass: '#D4A24C',
            leaf: '#7CF2C4',
            sealBg: '#19292B'
        },
        celestial_azure: {
            ramp: ['#FFFFFF', '#A8F0FF', '#2F7DF6', '#101B4D'],
            glow: '#00E5FF',
            stone: '#4B5366',
            backing: '#131A29',
            moss: '#3A6B8C',
            brass: '#C4D2E2',
            leaf: '#8FE8FF',
            sealBg: '#172238'
        },
        autumn_gale: {
            ramp: ['#FFFFFF', '#FFE8A3', '#F28B30', '#541E0C'],
            glow: '#FF9E2C',
            stone: '#5E5146',
            backing: '#211814',
            moss: '#9E5A2B',
            brass: '#D4A24C',
            leaf: '#FFB85C',
            sealBg: '#2B1F19'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.zephyr_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rScale: radius,
        vortexH: vortexHeight,
        rBacking: radius * 1.06,
        rWellOuter: radius * 0.94,
        rWellInner: radius * 0.62,
        rAltarDisc: radius * 0.54,
        wellH: 0.145 * radius,
        altarY: 0.088 * radius,
        rRuneInner: radius * 0.60,
        rRuneOuter: radius * 0.98,
        rVortexBot: radius * 0.30,
        rVortexTop: radius * 0.74,
        rOrbit: radius * 0.88,
        coreY: Math.min(vortexHeight * 0.44, 0.92 * radius + 0.18),
        rCore: 0.19 * radius,
        stoneCount,
        hasSpiritRibbons
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texVortex = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texRibbon = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_spring_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.91, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_spring_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.05, microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_spring_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.74, metalness: 0.02, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_spring_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matLeaf = makeMat('mat_spring_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.38, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.45 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_vfx_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.74,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.74, nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_vfx_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVortex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matRibbonMask = makeMat('mat_vfx_ribbon_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRibbon, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.11, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        side: THREE.FrontSide, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_spring_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = pal.sealBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.66, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(a);
            ctx.beginPath();
            ctx.moveTo(r * 0.24, 0);
            ctx.quadraticCurveTo(r * 0.48, -r * 0.18, r * 0.78, -r * 0.05);
            ctx.strokeStyle = i % 2 === 0 ? glowHex : pal.brass;
            ctx.lineWidth = w * 0.018;
            ctx.stroke();
            ctx.restore();
        }

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, clipCircle: true, transparent: true, alphaTest: 0.35, roughness: 0.34, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const basePulse = roleProfile.materialEffects ? roleProfile.materialEffects.pulseHz : 1.5;
    registerMaterialEffect(matGlyphMask, { scrollUV: [-0.42, 0], pulseHz: basePulse * 0.9, pulseAmpRange: [0.78, 1.28] });
    registerMaterialEffect(matVortexMask, { scrollUV: [0.22, -1.85], pulseHz: basePulse * 1.1, pulseAmpRange: [0.74, 1.32] });
    registerMaterialEffect(matRibbonMask, { scrollUV: [0, -2.15], pulseHz: basePulse * 1.25, pulseAmpRange: [0.72, 1.36] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.zephyr_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spring_backing) matByName.mat_spring_backing.color.set(p.backing);
        if (matByName.mat_spring_stone) matByName.mat_spring_stone.color.set(p.stone);
        if (matByName.mat_spring_moss) matByName.mat_spring_moss.color.set(p.moss);
        if (matByName.mat_spring_brass) matByName.mat_spring_brass.color.set(p.brass);
        if (matByName.mat_spring_leaf) matByName.mat_spring_leaf.color.set(p.leaf);
        if (matByName.mat_vfx_halo_blend) matByName.mat_vfx_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_spring_leaf', 0.14, 0.45],
            ['mat_spring_seal_decal', 0.32, 0.85],
            ['mat_vfx_rune_mask', 0.80, 1.55],
            ['mat_vfx_glyph_mask', 0.74, 1.48],
            ['mat_vfx_vortex_mask', 0.72, 1.45],
            ['mat_vfx_ribbon_mask', 0.78, 1.50],
            ['mat_vfx_core_solid', 0.92, 1.75],
            ['mat_vfx_halo_blend', 0.62, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Grounded Daylight Dark-Backing Plinth + Carved Spirit Well Basin
    const backingGeo = makeLatheProfile([
        [0, 0], [L.rBacking, 0], [L.rBacking, 0.016], [L.rBacking * 0.96, 0.026], [0, 0.026]
    ], 28);
    const backingMesh = markNamedPart(makeMesh('spring_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const wellGeo = makeLatheProfile([
        [0, 0.014],
        [L.rWellOuter, 0.014],
        [L.rWellOuter * 0.97, L.wellH * 0.62],
        [L.rWellOuter * 0.90, L.wellH],
        [L.rWellInner * 1.08, L.wellH],
        [L.rWellInner * 0.98, L.wellH * 0.58],
        [L.rWellInner * 0.86, L.altarY * 0.72],
        [0, L.altarY * 0.72]
    ], 28);
    const wellBasin = markNamedPart(makeMesh('spring_well_basin', wellGeo, matStone));
    animGroup.add(wellBasin);
    wellGeo.dispose();

    const altarDiscGeo = makeLatheProfile([
        [0, L.altarY * 0.56],
        [L.rAltarDisc, L.altarY * 0.56],
        [L.rAltarDisc * 0.96, L.altarY],
        [0, L.altarY]
    ], 24);
    const altarDisc = markNamedPart(makeMesh('spring_altar_disc', altarDiscGeo, matBacking));
    animGroup.add(altarDisc);
    altarDiscGeo.dispose();

    const sealDiam = L.rAltarDisc * 1.72;
    mountSurfaceDecal('spring_seal_decal', altarDisc, matSealDecal, [sealDiam, sealDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const brassRimGeo = new THREE.TorusGeometry(L.rWellOuter * 0.81, 0.022 * L.rScale, 10, 32);
    brassRimGeo.rotateX(Math.PI * 0.5);
    const brassRim = markNamedPart(makeMesh('spring_brass_rim', brassRimGeo, matBrass));
    brassRim.position.set(0, L.wellH - 0.004 * L.rScale, 0);
    animGroup.add(brassRim);
    brassRimGeo.dispose();

    // Carved radial waystone bollards embedded into the stone curb
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * L.rScale, 0.16 * L.rScale, 0.12 * L.rScale, 0.022 * L.rScale, { smoothness: 2.3, taper: 0.78 }));
    const postCapGeo = makeRoundedBox(0.15 * L.rScale, 0.032 * L.rScale, 0.13 * L.rScale, 0.010 * L.rScale, { smoothness: 2.2 });
    const postCount = Math.max(4, Math.floor(L.stoneCount * 0.5) * 2);
    for (let i = 0; i < postCount; i++) {
        const ang = (i / postCount) * Math.PI * 2 + 0.25;
        const rPost = L.rWellOuter * 0.86;
        const px = Math.cos(ang) * rPost;
        const pz = Math.sin(ang) * rPost;
        const post = makeMesh(`spring_curb_post_${i + 1}`, postGeo, matStone);
        post.position.set(px, L.wellH + 0.045 * L.rScale, pz);
        post.rotation.set((rand() - 0.5) * 0.06, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.06);
        animGroup.add(post);

        const cap = makeMesh(`spring_curb_cap_${i + 1}`, postCapGeo, matBrass);
        cap.position.set(px, L.wellH + 0.122 * L.rScale, pz);
        cap.rotation.copy(post.rotation);
        animGroup.add(cap);
    }
    postGeo.dispose();
    postCapGeo.dispose();

    // Asymmetric focal accents: miniature spirit wind-cairn lantern + mossy river pebbles
    const cairnAng = -0.68;
    const cairnX = Math.cos(cairnAng) * L.rWellOuter * 0.90;
    const cairnZ = Math.sin(cairnAng) * L.rWellOuter * 0.90;
    const cairnBaseGeo = makeLatheProfile([
        [0, 0], [0.13 * L.rScale, 0], [0.11 * L.rScale, 0.16 * L.rScale], [0.08 * L.rScale, 0.28 * L.rScale], [0, 0.28 * L.rScale]
    ], 14);
    const cairnBase = markNamedPart(makeMesh('spring_cairn_pillar', cairnBaseGeo, matStone));
    cairnBase.position.set(cairnX, L.wellH - 0.025 * L.rScale, cairnZ);
    cairnBase.rotation.set(0.04, -cairnAng, -0.05);
    animGroup.add(cairnBase);
    cairnBaseGeo.dispose();

    const cairnOrbGeo = makeFaceted(new THREE.OctahedronGeometry(0.058 * L.rScale, 0));
    const cairnOrb = makeMesh('spring_cairn_gem', cairnOrbGeo, matCoreSolid, false);
    cairnOrb.position.set(cairnX, L.wellH + 0.30 * L.rScale, cairnZ);
    animGroup.add(cairnOrb);
    cairnOrbGeo.dispose();

    const cairnRoofGeo = makeLatheProfile([
        [0, 0], [0.145 * L.rScale, 0], [0.11 * L.rScale, 0.055 * L.rScale], [0.025 * L.rScale, 0.115 * L.rScale], [0, 0.125 * L.rScale]
    ], 12);
    const cairnRoof = makeMesh('spring_cairn_roof', cairnRoofGeo, matBrass);
    cairnRoof.position.set(cairnX, L.wellH + 0.345 * L.rScale, cairnZ);
    cairnRoof.rotation.copy(cairnBase.rotation);
    animGroup.add(cairnRoof);
    cairnRoofGeo.dispose();

    const mossGeo = makeSmoothBlob(0.095 * L.rScale, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.4, scaleX: 1.35, scaleY: 0.58, scaleZ: 1.05, seed: 17 });
    for (let m = 0; m < 3; m++) {
        const mAng = 2.15 + m * 0.42;
        const mRad = L.rWellOuter * (0.88 + (m % 2) * 0.05);
        const mossPatch = makeMesh(`spring_moss_stone_${m + 1}`, mossGeo, matMoss);
        mossPatch.position.set(Math.cos(mAng) * mRad, L.wellH - 0.012 * L.rScale, Math.sin(mAng) * mRad);
        mossPatch.rotation.set(0.08, mAng, -0.06);
        mossPatch.scale.setScalar(0.75 + (m % 2) * 0.32);
        animGroup.add(mossPatch);
    }
    mossGeo.dispose();

    // 2. Outer Rotary Ring Pivot: Ground Wind-Rune Disc, Sector Shockwaves & Orbiting Rune Monoliths
    const baseSpinRpm = roleProfile.idleMotion ? Math.max(12, Math.abs(roleProfile.idleMotion.spinRpm)) : 18;
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.wellH + 0.022 * L.rScale, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: baseSpinRpm, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rRuneInner, L.rRuneOuter, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_wind_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rWellInner * 0.94, L.rWellOuter * 1.06, 0.14 * L.rScale, {
            arcDeg: 106, startDeg: a * 120, waveCount: 3, waveAmp: 0.035 * L.rScale
        });
        const arcMesh = makeMesh(`vfx_gust_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.position.set(0, 0.16 * L.rScale, 0);
        arcMesh.userData.allowFloat = true;
        ringOuterPivot.add(arcMesh);
        arcGeo.dispose();
    }

    const monolithGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.115 * L.rScale, 0.34 * L.rScale, 0.082 * L.rScale, 0.018 * L.rScale, { smoothness: 2.1, taper: 0.58 })));
    const monolithGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.036 * L.rScale, 0));
    for (let i = 0; i < L.stoneCount; i++) {
        const frac = i / L.stoneCount;
        const ang = frac * Math.PI * 2;
        const rOrb = L.rOrbit * (0.90 + (i % 2) * 0.12);
        const yOrb = 0.24 * L.rScale + (i % 3) * (L.vortexH * 0.20);

        const monolith = makeMesh(`vfx_rune_monolith_${i + 1}`, monolithGeo, matStone);
        monolith.position.set(Math.cos(ang) * rOrb, yOrb, Math.sin(ang) * rOrb);
        monolith.rotation.set(0.16 * (i % 2 === 0 ? 1 : -1), -ang + Math.PI * 0.5, 0.14);
        monolith.userData.allowFloat = true;
        ringOuterPivot.add(monolith);

        const gem = makeMesh(`vfx_monolith_inlay_${i + 1}`, monolithGemGeo, matCoreSolid, false);
        gem.position.set(Math.cos(ang) * (rOrb - 0.048 * L.rScale), yOrb + 0.04 * L.rScale, Math.sin(ang) * (rOrb - 0.048 * L.rScale));
        gem.userData.allowFloat = true;
        ringOuterPivot.add(gem);
    }
    monolithGeo.dispose();
    monolithGemGeo.dispose();

    // 3. Inner Counter-Rotating Vortex Pivot: Dual MASK Updraft Funnels + Optional Helical Wind Ribbons & Leaves
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.altarY + 0.025 * L.rScale, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -baseSpinRpm * 1.75, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.9 }
    }));

    const outerVortexGeo = makeErodedVortexGeo(L.rVortexBot, L.rVortexTop, L.vortexH, {
        radialSeg: 22, heightSeg: 10, twistTurns: 1.55, waistPinch: 0.74
    });
    const outerVortexMesh = markNamedPart(makeMesh('vfx_updraft_funnel', outerVortexGeo, matVortexMask, false));
    outerVortexMesh.userData.allowFloat = true;
    ringInnerPivot.add(outerVortexMesh);
    outerVortexGeo.dispose();

    const innerVortexGeo = makeErodedVortexGeo(L.rVortexBot * 0.48, L.rVortexTop * 0.46, L.vortexH * 0.92, {
        radialSeg: 16, heightSeg: 8, twistTurns: -2.05, waistPinch: 0.80
    });
    const innerVortexMesh = markNamedPart(makeMesh('vfx_inner_zephyr_column', innerVortexGeo, matRibbonMask, false));
    innerVortexMesh.position.set(0, 0.05 * L.rScale, 0);
    innerVortexMesh.userData.allowFloat = true;
    ringInnerPivot.add(innerVortexMesh);
    innerVortexGeo.dispose();

    // Crown wind-ring arcs near top of updraft for strong top-down & side-silhouette read
    for (let c = 0; c < 2; c++) {
        const crownArcGeo = makeShockwaveRingGeo(L.rVortexTop * 0.72, L.rVortexTop * 1.04, 0.16 * L.rScale, {
            arcDeg: 132, startDeg: c * 180 + 25, waveCount: 2, waveAmp: 0.04 * L.rScale
        });
        const crownArc = makeMesh(`vfx_crown_gust_${c + 1}`, crownArcGeo, matGlyphMask, false);
        crownArc.position.set(0, L.vortexH * 0.84, 0);
        crownArc.userData.allowFloat = true;
        ringInnerPivot.add(crownArc);
        crownArcGeo.dispose();
    }

    if (L.hasSpiritRibbons) {
        const ribbonSamples = 18;
        for (let s = 0; s < 3; s++) {
            const startAng = (s / 3) * Math.PI * 2;
            const pts = [];
            const rads = [];
            for (let k = 0; k < ribbonSamples; k++) {
                const t = k / (ribbonSamples - 1);
                const ang = startAng + t * Math.PI * 2.4;
                const rSpiral = L.rVortexBot * 1.15 + (L.rVortexTop * 1.16 - L.rVortexBot * 1.15) * Math.pow(t, 0.85);
                const ySpiral = 0.08 * L.rScale + t * (L.vortexH * 0.94);
                pts.push([Math.cos(ang) * rSpiral, ySpiral, Math.sin(ang) * rSpiral]);
                rads.push((0.028 + Math.sin(t * Math.PI) * 0.048) * L.rScale);
            }
            const ribGeo = makeTaperedTube(pts, rads, 22, 6, {
                profile: 'ribbon', aspect: 0.28, vfxFadeEnds: true, normalHint: [0, 1, 0]
            });
            const ribMesh = makeMesh(`vfx_spirit_ribbon_${s + 1}`, ribGeo, matRibbonMask, false);
            ribMesh.userData.allowFloat = true;
            ringInnerPivot.add(ribMesh);
            ribGeo.dispose();
        }

        const leafPts = [
            [0, -0.095 * L.rScale], [0.048 * L.rScale, -0.02 * L.rScale],
            [0.036 * L.rScale, 0.055 * L.rScale], [0, 0.105 * L.rScale],
            [-0.036 * L.rScale, 0.055 * L.rScale], [-0.048 * L.rScale, -0.02 * L.rScale]
        ];
        const leafGeo = makeBeveledExtrude(leafPts, 0.012 * L.rScale, 0.004 * L.rScale, { axis: 'z', bevelSegments: 2 });
        for (let lf = 0; lf < 6; lf++) {
            const t = (lf + 0.5) / 6;
            const lAng = lf * 1.15 + 0.4;
            const rLf = L.rVortexBot * 1.3 + t * (L.rVortexTop * 0.72);
            const leaf = makeMesh(`vfx_wind_leaf_${lf + 1}`, leafGeo, matLeaf, false);
            leaf.position.set(Math.cos(lAng) * rLf, 0.25 * L.rScale + t * L.vortexH * 0.72, Math.sin(lAng) * rLf);
            leaf.rotation.set(0.45 + (lf % 2) * 0.35, -lAng, 0.38);
            leaf.userData.allowFloat = true;
            ringInnerPivot.add(leaf);
        }
        leafGeo.dispose();
    }

    // 4. Levitating Spirit Seed Core Pivot (Prismatic Y-Bobber + Single BLEND Halo)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.07, bobHz: 0.95 }
    }));

    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const corePair = makeVolumetricShellPair('vfx_spirit_seed', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(corePair.group);
    coreGeo.dispose();

    const gimbalGeo = new THREE.TorusGeometry(L.rCore * 1.36, 0.016 * L.rScale, 8, 28);
    const gimbalMesh = markNamedPart(makeMesh('vfx_spirit_gimbal', gimbalGeo, matBrass, false));
    gimbalMesh.rotation.set(Math.PI * 0.32, 0.35, 0.18);
    gimbalMesh.userData.allowFloat = true;
    floatPivot.add(gimbalMesh);
    gimbalGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.044 * L.rScale, 0));
    for (let k = 0; k < 4; k++) {
        const ka = (k / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_spirit_mote_${k + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ka) * 0.34 * L.rScale, (k % 2 === 0 ? 0.14 : -0.14) * L.rScale, Math.sin(ka) * 0.34 * L.rScale);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    // 5. Sockets & Analytical Physics Colliders
    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(wellBasin, { name: 'col_spring_well', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(ringInnerPivot, { name: 'col_updraft_vortex', type: 'capsule', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}