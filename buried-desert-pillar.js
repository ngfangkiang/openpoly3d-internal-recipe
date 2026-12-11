// Asset: buried_desert_pillar | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Ancient half-buried sandstone desert pillar diorama with wind-drifted dunes, hieroglyphic plaques, and relic accents.

export const meta = {
    id: 'buried_desert_pillar',
    name: 'Buried Desert Pillar',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_ruin', 'night_runes', 'equippable_sockets'],
    sceneTags: ['desert', 'ruin', 'pillar', 'sandstone', 'ancient', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sun_sandstone', options: ['sun_sandstone', 'red_canyon', 'alabaster_oasis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.6, step: 0.2 },
        leanAngle: { type: 'number', group: 'proportion', default: 12, min: 6, max: 20, step: 2 },
        hasFallenDrumAndRelic: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sunlit Buried Pillar',
            values: { colorway: 'sun_sandstone', accentColor: '', pillarHeight: 2.8, leanAngle: 12, hasFallenDrumAndRelic: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Stump',
            values: { colorway: 'red_canyon', accentColor: '', pillarHeight: 2.2, leanAngle: 8, hasFallenDrumAndRelic: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Colossal Desert Monolith',
            values: { colorway: 'alabaster_oasis', accentColor: '', pillarHeight: 3.6, leanAngle: 14, hasFallenDrumAndRelic: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Rune Obelisk',
            values: { colorway: 'sun_sandstone', accentColor: '#00E5FF', pillarHeight: 3.0, leanAngle: 10, hasFallenDrumAndRelic: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tilted Bare Column',
            values: { colorway: 'red_canyon', accentColor: '#FF9E2C', pillarHeight: 3.2, leanAngle: 18, hasFallenDrumAndRelic: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['desert_oasis_well', 'ancient_sandstone_archway', 'desert_nomad_tent', 'carved_sun_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeImplicitBlob,
        makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sun_sandstone', 'red_canyon', 'alabaster_oasis'], 'sun_sandstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 2.2, 3.6, 2.8);
    const leanAngle = clamp(options.leanAngle, 6, 20, 12);
    const hasFallenDrumAndRelic = options.hasFallenDrumAndRelic !== undefined ? Boolean(options.hasFallenDrumAndRelic) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, leanAngle, hasFallenDrumAndRelic, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sun_sandstone: {
            sand: '#E2C285', stone: '#D6AF74', stoneDark: '#A87D4B',
            cloth: '#C93B4B', brass: '#D4A24C', scrub: '#568C48', glow: '#00E5FF'
        },
        red_canyon: {
            sand: '#D99E6B', stone: '#C46F4B', stoneDark: '#8C4832',
            cloth: '#2F6FD6', brass: '#CFA052', scrub: '#648244', glow: '#FF9E2C'
        },
        alabaster_oasis: {
            sand: '#E8D5A8', stone: '#E6DDD0', stoneDark: '#B8AC99',
            cloth: '#2E7D6B', brass: '#D9B15F', scrub: '#4D9650', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sun_sandstone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const leanRad = (leanAngle * Math.PI) / 180;
    const L = strictLayout({
        S,
        rPlinth: 1.48 * S,
        duneH: 0.44 * S,
        pillarH: pillarHeight * S,
        rBase: 0.44 * S,
        rMid: 0.36 * S,
        rTop: 0.31 * S,
        rCap: 0.49 * S,
        capH: 0.36 * S,
        abacusW: 1.02 * S,
        abacusH: 0.16 * S,
        pillarAnchorY: 0.22 * S,
        rDrum: 0.34 * S,
        drumLen: 0.68 * S,
        leanRad,
        hasFallenDrumAndRelic
    });

    const matSand = makeMat('mat_pillar_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.01, weathering: 'subtle'
    });
    const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneDark = makeMat('mat_pillar_stone_dark', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.82, metalness: 0.03, weathering: 'subtle'
    });
    const matCloth = makeMat('mat_pillar_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matScrub = makeMat('mat_pillar_scrub', 'primary_surface', {
        color: pal.scrub, roughness: 0.62, metalness: 0.02
    });
    const matBrass = makeMat('mat_pillar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_pillar_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const frontGlyphMat = makeCanvasDecal('mat_pillar_hieroglyph_front', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.52, metalness: 0.12 });

    const backGlyphMat = makeCanvasDecal('mat_pillar_sunburst_back', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: pal.cloth
        });
    }, { width: 512, height: 512, roughness: 0.54, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sun_sandstone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillar_sand) matByName.mat_pillar_sand.color.set(p.sand);
        if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
        if (matByName.mat_pillar_stone_dark) matByName.mat_pillar_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_pillar_cloth) matByName.mat_pillar_cloth.color.set(p.cloth);
        if (matByName.mat_pillar_scrub) matByName.mat_pillar_scrub.color.set(p.scrub);
        if (matByName.mat_pillar_brass) matByName.mat_pillar_brass.color.set(p.brass);
        if (matByName.mat_pillar_rune_glow) {
            matByName.mat_pillar_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_pillar_rune_glow, g, 0.18);
            setNightEmissive(matByName.mat_pillar_rune_glow, g, 1.55);
        }
    });

    // 1. Primary Grounded Sand Dune Plinth (watertight lathe, flat bottom at y = 0)
    const duneSeg = lodSeg(24, 16);
    const duneProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, 0.05 * S],
        [L.rPlinth * 0.92, 0.16 * S],
        [L.rPlinth * 0.72, 0.30 * S],
        [L.rPlinth * 0.42, L.duneH * 0.92],
        [0, L.duneH]
    ];
    const duneBase = markNamedPart(makeMesh(
        'pillar_sand_plinth',
        makeLatheProfile(duneProfile, duneSeg, [1.10, 1.0, 0.96]),
        matSand
    ));
    animGroup.add(duneBase);

    // Secondary asymmetric wind-drifted sand swells
    const driftSpecs = [
        { name: 'sand_drift_windward', r: 0.56 * S, sx: 1.35, sy: 0.58, sz: 1.08, pos: [-0.46 * S, 0.30 * S, -0.24 * S], ry: 0.35 },
        { name: 'sand_drift_leeward', r: 0.44 * S, sx: 1.25, sy: 0.46, sz: 0.96, pos: [0.54 * S, 0.22 * S, 0.28 * S], ry: -0.42 },
        { name: 'sand_drift_rear', r: 0.42 * S, sx: 1.18, sy: 0.48, sz: 1.12, pos: [0.16 * S, 0.23 * S, -0.56 * S], ry: 0.18 }
    ];
    for (const d of driftSpecs) {
        const drift = makeMesh(d.name, makeSmoothBlob(d.r, { wSeg: 12, hSeg: 8, amp: 0.08, scaleX: d.sx, scaleY: d.sy, scaleZ: d.sz }), matSand);
        drift.position.set(d.pos[0], d.pos[1], d.pos[2]);
        drift.rotation.y = d.ry;
        animGroup.add(drift);
    }

    // Exposed ancient sandstone flagstones peeking from the dune
    const flagSpecs = [
        { name: 'buried_flagstone_front', w: 0.62 * S, h: 0.12 * S, d: 0.48 * S, pos: [-0.14 * S, 0.19 * S, 0.78 * S], rot: [0.10, 0.22, -0.05] },
        { name: 'buried_flagstone_side', w: 0.54 * S, h: 0.11 * S, d: 0.44 * S, pos: [-0.74 * S, 0.16 * S, 0.18 * S], rot: [-0.06, -0.45, 0.09] },
        { name: 'buried_flagstone_back', w: 0.58 * S, h: 0.12 * S, d: 0.46 * S, pos: [0.42 * S, 0.17 * S, -0.72 * S], rot: [-0.08, 0.62, -0.04] }
    ];
    for (const f of flagSpecs) {
        const slab = makeMesh(f.name, bakeConvexEdgeHighlight(makeRoundedBox(f.w, f.h, f.d, 0.028 * S, 2, 2.4)), matStoneDark);
        slab.position.set(f.pos[0], f.pos[1], f.pos[2]);
        slab.rotation.set(f.rot[0], f.rot[1], f.rot[2]);
        animGroup.add(slab);
    }

    // 2. Hero Tilted Desert Pillar Assembly (anchored deep inside sand mound with lowest point > y=0)
    const pillarGroup = makeGroup('pillar_assembly');
    pillarGroup.position.set(-0.08 * S, L.pillarAnchorY, -0.04 * S);
    pillarGroup.rotation.set(L.leanRad * 0.28, 0.14, -L.leanRad);
    animGroup.add(pillarGroup);

    const colSeg = lodSeg(16, 12);
    const lowerH = L.pillarH * 0.52;
    const upperH = L.pillarH * 0.48;

    // Stepped molded torus base emerging from the sand
    const basePts = [
        [0, 0],
        [L.rBase * 1.18, 0],
        [L.rBase * 1.20, 0.10 * S],
        [L.rBase * 1.06, 0.14 * S],
        [L.rBase * 1.12, 0.22 * S],
        [L.rBase * 1.02, 0.28 * S],
        [0, 0.28 * S]
    ];
    const pillarBase = markNamedPart(makeMesh('pillar_torus_base', makeLatheProfile(basePts, colSeg), matStoneDark));
    pillarGroup.add(pillarBase);

    // Lower column drum
    const lowerPts = [
        [0, 0.24 * S],
        [L.rBase, 0.24 * S],
        [L.rBase * 0.96, lowerH * 0.55],
        [L.rMid * 1.03, lowerH],
        [0, lowerH]
    ];
    const shaftLower = markNamedPart(makeMesh('pillar_shaft_lower', makeLatheProfile(lowerPts, colSeg), matStone));
    pillarGroup.add(shaftLower);

    // Upper column drum (slightly shifted & rotated for ancient seismic character, zero coplanar overlap)
    const upperStart = lowerH - 0.03 * S;
    const upperEnd = L.pillarH - L.capH + 0.04 * S;
    const upperPts = [
        [0, upperStart],
        [L.rMid * 0.99, upperStart],
        [L.rMid * 0.94, upperStart + upperH * 0.45],
        [L.rTop, upperEnd],
        [0, upperEnd]
    ];
    const shaftUpper = markNamedPart(makeMesh('pillar_shaft_upper', makeLatheProfile(upperPts, colSeg), matStone));
    shaftUpper.position.set(0.014 * S, 0, -0.010 * S);
    shaftUpper.rotation.y = 0.08;
    pillarGroup.add(shaftUpper);

    // 3 Brass & Dark Stone Structural Collars
    const collarSpecs = [
        { name: 'pillar_collar_low', y: lowerH * 0.42, r: L.rBase * 0.99 + 0.028 * S, h: 0.11 * S, mat: matBrass },
        { name: 'pillar_collar_mid', y: lowerH - 0.01 * S, r: L.rMid * 1.04 + 0.032 * S, h: 0.13 * S, mat: matStoneDark },
        { name: 'pillar_collar_neck', y: upperEnd - 0.06 * S, r: L.rTop + 0.034 * S, h: 0.11 * S, mat: matBrass }
    ];
    for (const c of collarSpecs) {
        const cPts = [
            [0, c.y - c.h * 0.5],
            [c.r * 0.94, c.y - c.h * 0.5],
            [c.r, c.y - c.h * 0.22],
            [c.r, c.y + c.h * 0.22],
            [c.r * 0.94, c.y + c.h * 0.5],
            [0, c.y + c.h * 0.5]
        ];
        const collar = makeMesh(c.name, makeLatheProfile(cPts, colSeg), c.mat);
        pillarGroup.add(collar);
    }

    // Localized glowing rune inlay band (strictly <= 10% surface area)
    const runeY = upperStart + (upperEnd - upperStart) * 0.54;
    const rRune = L.rMid * 0.95 + 0.018 * S;
    const runePts = [
        [0, runeY - 0.038 * S],
        [rRune, runeY - 0.038 * S],
        [rRune + 0.008 * S, runeY],
        [rRune, runeY + 0.038 * S],
        [0, runeY + 0.038 * S]
    ];
    const runeBand = markNamedPart(makeMesh('pillar_rune_inlay', makeLatheProfile(runePts, colSeg), matGlow, false));
    pillarGroup.add(runeBand);

    // Asymmetric weathered cloth wrap hugging the upper shaft
    const ribbonY0 = upperStart + (upperEnd - upperStart) * 0.12;
    const ribbonY1 = upperStart + (upperEnd - upperStart) * 0.42;
    const wrapGeo = wrapRibbonOnSurface(
        (y) => {
            const t = (y - upperStart) / Math.max(0.01, upperEnd - upperStart);
            return L.rMid * (1 - t) + L.rTop * t;
        },
        ribbonY0,
        ribbonY1,
        { turns: 1.65, samples: 28, thickness: 0.022 * S, width: 0.11 * S, embed: 0.005 * S, startDeg: 25, profile: 'strap' }
    );
    const clothWrap = markNamedPart(makeMesh('relic_cloth_wrap', wrapGeo, matCloth));
    pillarGroup.add(clothWrap);

    // Front recessed hieroglyphic plaque (+Z) & Rear sunburst cartouche (-Z)
    const plaqueY = lowerH * 0.70;
    const frontFrame = markNamedPart(makeMesh(
        'pillar_glyph_frame_front',
        makeRecessedPanel(0.44 * S, 0.64 * S, 0.12 * S, 0.052 * S, 0.052 * S, 0.014 * S, { upAxis: '+z' }),
        matStoneDark
    ));
    frontFrame.position.set(0, plaqueY, L.rMid + 0.045 * S);
    pillarGroup.add(frontFrame);
    mountSurfaceDecal('pillar_hieroglyph_decal', frontFrame, frontGlyphMat, [0.31 * S, 0.50 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: pillarGroup
    });

    const backFrame = markNamedPart(makeMesh(
        'pillar_glyph_frame_back',
        makeRecessedPanel(0.40 * S, 0.52 * S, 0.11 * S, 0.048 * S, 0.046 * S, 0.012 * S, { upAxis: '-z' }),
        matStoneDark
    ));
    backFrame.position.set(0, plaqueY + 0.04 * S, -(L.rMid + 0.045 * S));
    pillarGroup.add(backFrame);
    mountSurfaceDecal('pillar_sunburst_decal', backFrame, backGlyphMat, [0.28 * S, 0.39 * S], {
        face: '-z', insideRecess: true, surfaceOffset: 0.006 * S, parent: pillarGroup
    });

    // Flared Lotus / Palm Capital + Chunky Abacus + Chiseled Fractured Crown
    const capBaseY = upperEnd - 0.02 * S;
    const capTopY = capBaseY + L.capH;
    const capPts = [
        [0, capBaseY],
        [L.rTop * 1.04, capBaseY],
        [L.rTop * 1.18, capBaseY + L.capH * 0.32],
        [L.rCap * 0.94, capBaseY + L.capH * 0.72],
        [L.rCap, capTopY],
        [0, capTopY]
    ];
    const capitalBell = markNamedPart(makeMesh('pillar_capital_bell', makeLatheProfile(capPts, colSeg), matStone));
    pillarGroup.add(capitalBell);

    const abacus = markNamedPart(makeMesh(
        'pillar_capital_abacus',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, L.abacusH, L.abacusW, 0.036 * S, 2, 2.4)),
        matStoneDark
    ));
    abacus.position.set(0, capTopY + L.abacusH * 0.5 - 0.015 * S, 0);
    pillarGroup.add(abacus);

    // Asymmetric fractured architrave block on top of abacus (distinct top-down & silhouette detail)
    const shardPts = [
        [-0.44 * S, 0],
        [0.36 * S, 0],
        [0.42 * S, 0.14 * S],
        [0.08 * S, 0.30 * S],
        [-0.28 * S, 0.24 * S],
        [-0.46 * S, 0.10 * S]
    ];
    const crownShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(shardPts, 0.74 * S, 0.026 * S, { axis: 'z', cornerRadius: 0.02 * S })));
    const crownShard = markNamedPart(makeMesh('pillar_fracture_crown', crownShardGeo, matStone));
    crownShard.position.set(-0.04 * S, capTopY + L.abacusH - 0.03 * S, 0);
    crownShard.rotation.y = 0.22;
    pillarGroup.add(crownShard);

    // 4 Corner Brass Rivet Bosses on Abacus
    const bossGeo = makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.028 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const boss = makeMesh(`abacus_boss_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bossGeo, matBrass);
            boss.position.set(sx * (L.abacusW * 0.44), capTopY + L.abacusH * 0.46, sz * (L.abacusW * 0.44));
            pillarGroup.add(boss);
        }
    }
    bossGeo.dispose();

    // 3. Always-present Chiseled Desert Boulders (non-overlapping, clamped inside plinth, bottom >= 0.04*S)
    const rockGeoA = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.14 * S, 0], r: 0.22 * S },
        { op: 'add', pos: [0.14 * S, 0.10 * S, 0.06 * S], r: 0.15 * S },
        { op: 'sub', pos: [-0.08 * S, 0.26 * S, 0.10 * S], r: 0.10 * S }
    ], { resolution: 14, blend: 0.08, noiseAmp: 0.018, seed: 11 })));
    const rockSpecs = [
        { name: 'desert_rock_fl', pos: [-0.84 * S, 0.14 * S, -0.52 * S], scale: [1.15, 0.88, 1.02], ry: 0.4 },
        { name: 'desert_rock_br', pos: [0.82 * S, 0.13 * S, -0.44 * S], scale: [0.95, 0.80, 1.12], ry: 2.1 },
        { name: 'desert_rock_front', pos: [0.34 * S, 0.12 * S, 0.86 * S], scale: [0.78, 0.68, 0.84], ry: -1.1 }
    ];
    for (const rk of rockSpecs) {
        const rock = makeMesh(rk.name, rockGeoA, matStoneDark);
        rock.position.set(rk.pos[0], rk.pos[1], rk.pos[2]);
        rock.scale.set(rk.scale[0], rk.scale[1], rk.scale[2]);
        rock.rotation.set((rand() - 0.5) * 0.1, rk.ry, (rand() - 0.5) * 0.1);
        animGroup.add(rock);
    }
    rockGeoA.dispose();

    // 4. Optional Structure Assembly: Half-Buried Fallen Column Drum, Bronze Relic Brazier & Desert Agave
    if (L.hasFallenDrumAndRelic) {
        const fallenGroup = makeGroup('fallen_drum_assembly');
        fallenGroup.position.set(0.76 * S, 0.26 * S, 0.38 * S);
        fallenGroup.rotation.set(0.16, 0.52, Math.PI * 0.43);
        animGroup.add(fallenGroup);

        const drumPts = [
            [0, -L.drumLen * 0.5],
            [L.rDrum, -L.drumLen * 0.5],
            [L.rDrum * 1.03, 0],
            [L.rDrum * 0.96, L.drumLen * 0.5],
            [0, L.drumLen * 0.5]
        ];
        const fallenDrum = markNamedPart(makeMesh('fallen_column_drum', makeLatheProfile(drumPts, colSeg), matStone));
        fallenGroup.add(fallenDrum);

        const drumBandPts = [
            [0, -0.05 * S],
            [L.rDrum + 0.025 * S, -0.05 * S],
            [L.rDrum + 0.032 * S, 0],
            [L.rDrum + 0.025 * S, 0.05 * S],
            [0, 0.05 * S]
        ];
        const drumBand = makeMesh('fallen_drum_collar', makeLatheProfile(drumBandPts, colSeg), matBrass);
        fallenGroup.add(drumBand);

        // Stepped Pedestal & Bronze Relic Brazier on opposite side (hero asymmetry, clamped inside plinth)
        const brazierX = -0.82 * S;
        const brazierZ = 0.44 * S;
        const brazierPed = markNamedPart(makeMesh(
            'relic_brazier_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.46 * S, 0.035 * S, 2, 2.4, 0.88)),
            matStoneDark
        ));
        brazierPed.position.set(brazierX, 0.30 * S, brazierZ);
        brazierPed.rotation.y = 0.34;
        animGroup.add(brazierPed);

        const bowlPts = [
            [0, 0],
            [0.14 * S, 0],
            [0.12 * S, 0.06 * S],
            [0.24 * S, 0.16 * S],
            [0.26 * S, 0.21 * S],
            [0.21 * S, 0.21 * S],
            [0.18 * S, 0.12 * S],
            [0, 0.10 * S]
        ];
        const brazierBowl = markNamedPart(makeMesh('relic_brazier_bowl', makeLatheProfile(bowlPts, lodSeg(14, 10)), matBrass));
        brazierBowl.position.set(brazierX, 0.45 * S, brazierZ);
        animGroup.add(brazierBowl);

        const emberCore = makeMesh('relic_ember_core', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15 }), matGlow, false);
        emberCore.position.set(brazierX, 0.59 * S, brazierZ);
        animGroup.add(emberCore);

        // Stylized chunky desert agave succulent tucked by the leeward boulder
        const agaveGroup = makeGroup('desert_agave_cluster');
        agaveGroup.position.set(0.58 * S, 0.24 * S, -0.56 * S);
        animGroup.add(agaveGroup);
        const bladePts = [
            [-0.06 * S, 0],
            [0.06 * S, 0],
            [0.08 * S, 0.16 * S],
            [0.04 * S, 0.34 * S],
            [0, 0.44 * S],
            [-0.04 * S, 0.34 * S],
            [-0.08 * S, 0.16 * S]
        ];
        const bladeGeo = makeBeveledExtrude(bladePts, 0.042 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.01 * S });
        for (let b = 0; b < 6; b++) {
            const ang = (b / 6) * Math.PI * 2 + 0.25;
            const blade = makeMesh(`desert_agave_blade_${b + 1}`, bladeGeo, matScrub);
            blade.rotation.set(0.48 + (b % 2) * 0.18, ang, 0);
            blade.scale.setScalar(b % 2 === 0 ? 1.0 : 0.78);
            agaveGroup.add(blade);
        }
        bladeGeo.dispose();

        addAutoCollider(fallenGroup, { name: 'col_fallen_drum', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    // 5. Standard Architecture Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.duneH * 0.65, L.rPlinth * 0.76], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', pillarGroup, [0, capTopY + L.abacusH + 0.22 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', pillarGroup, [0, plaqueY, L.rMid + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(duneBase, { name: 'col_sand_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(pillarGroup, { name: 'col_pillar_shaft', type: 'box', parentNode: pillarGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}