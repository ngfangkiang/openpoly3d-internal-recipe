// Asset: zen_sand_garden | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Karesansui miniature diorama: raked gravel bed, Sanzon-seki stone triad, mossy islands, Toro lantern, bonsai & bamboo fence.
export const meta = {
    id: 'zen_sand_garden',
    name: 'Zen Sand Garden',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['diorama_garden', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['zen', 'garden', 'sand', 'karesansui', 'feudal_japan', 'lantern', 'bonsai', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'kyoto_cedar', options: ['kyoto_cedar', 'autumn_maple', 'moonlit_bamboo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gardenWidth: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.2, step: 0.3 },
        hasLanternAndBonsai: { type: 'boolean', group: 'structure', default: true },
        hasBambooFence: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Kyoto Cedar Sanctuary', values: { colorway: 'kyoto_cedar', accentColor: '', gardenWidth: 3.6, hasLanternAndBonsai: true, hasBambooFence: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Gravel Tray', values: { colorway: 'kyoto_cedar', accentColor: '', gardenWidth: 3.0, hasLanternAndBonsai: false, hasBambooFence: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Autumn Courtyard', values: { colorway: 'autumn_maple', accentColor: '', gardenWidth: 4.2, hasLanternAndBonsai: true, hasBambooFence: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Lantern Garden', values: { colorway: 'moonlit_bamboo', accentColor: '#FF9E2C', gardenWidth: 3.6, hasLanternAndBonsai: true, hasBambooFence: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Walled Rock Enclosure', values: { colorway: 'autumn_maple', accentColor: '#FF9E2C', gardenWidth: 3.9, hasLanternAndBonsai: false, hasBambooFence: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stone_toro_lantern', 'wooden_torii_gate', 'japanese_tea_pavilion', 'bamboo_shishi_odoshi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeImplicitBlob,
        makeTaperedTube, makeBranchingTree, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['kyoto_cedar', 'autumn_maple', 'moonlit_bamboo'], 'kyoto_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gardenWidth = clamp(options.gardenWidth, 3.0, 4.2, 3.6);
    const hasLanternAndBonsai = options.hasLanternAndBonsai !== undefined ? Boolean(options.hasLanternAndBonsai) : true;
    const hasBambooFence = options.hasBambooFence !== undefined ? Boolean(options.hasBambooFence) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, gardenWidth, hasLanternAndBonsai, hasBambooFence, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        kyoto_cedar: {
            sand: '#E4D7BE',
            sandShade: '#C7B698',
            plinth: '#5B636E',
            stone: '#767E89',
            wood: '#8A5A34',
            bark: '#5B3B24',
            bamboo: '#9E9654',
            moss: '#4E9844',
            foliage: '#2E7242',
            glow: '#FF9E2C'
        },
        autumn_maple: {
            sand: '#E6D6BC',
            sandShade: '#C8B293',
            plinth: '#585B64',
            stone: '#737680',
            wood: '#764528',
            bark: '#4F3120',
            bamboo: '#AE8E4A',
            moss: '#5D933C',
            foliage: '#C94436',
            glow: '#FF9E2C'
        },
        moonlit_bamboo: {
            sand: '#D7DCE2',
            sandShade: '#B6C0CC',
            plinth: '#4A5462',
            stone: '#6B7686',
            wood: '#674B36',
            bark: '#4B372A',
            bamboo: '#6F9872',
            moss: '#3E8658',
            foliage: '#387A72',
            glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.kyoto_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gardenW = gardenWidth * S;
    const gardenD = 2.85 * S;
    const plinthH = 0.22 * S;
    const frameThick = 0.18 * S;
    const frameH = 0.24 * S;
    const sandW = gardenW - frameThick * 2 + 0.02 * S;
    const sandD = gardenD - frameThick * 2 + 0.02 * S;
    const sandH = 0.14 * S;

    const L = strictLayout({
        S,
        gardenW,
        gardenD,
        plinthW: gardenW + 0.44 * S,
        plinthH,
        plinthD: gardenD + 0.44 * S,
        frameThick,
        frameH,
        sandW,
        sandD,
        sandH,
        sandTopY: plinthH + sandH - 0.015 * S,
        fenceH: 0.92 * S,
        hasLanternAndBonsai,
        hasBambooFence
    });

    const matPlinth = makeMat('mat_zen_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.87, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matStone = makeMat('mat_zen_stone', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02, weathering: 'subtle' });
    const matSand = makeMat('mat_zen_sand', 'primary_surface', { color: pal.sand, roughness: 0.91, metalness: 0.0 });
    const matWood = makeMat('mat_zen_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matBark = makeMat('mat_zen_bark', 'wood_natural', { color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark' });
    const matBamboo = makeMat('mat_zen_bamboo', 'secondary_trim', { color: pal.bamboo, roughness: 0.44, metalness: 0.04 });
    const matMoss = makeMat('mat_zen_moss', 'primary_surface', { color: pal.moss, roughness: 0.84, metalness: 0.02 });
    const matFoliage = makeMat('mat_zen_foliage', 'cloth_accent', { color: pal.foliage, roughness: 0.52, metalness: 0.02 });
    const matIron = makeMat('mat_zen_iron', 'metal_hardware', { color: '#383F48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_zen_lantern_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.kyoto_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_zen_plinth) matByName.mat_zen_plinth.color.set(p.plinth);
        if (matByName.mat_zen_stone) matByName.mat_zen_stone.color.set(p.stone);
        if (matByName.mat_zen_sand) matByName.mat_zen_sand.color.set(p.sand);
        if (matByName.mat_zen_wood) matByName.mat_zen_wood.color.set(p.wood);
        if (matByName.mat_zen_bark) matByName.mat_zen_bark.color.set(p.bark);
        if (matByName.mat_zen_bamboo) matByName.mat_zen_bamboo.color.set(p.bamboo);
        if (matByName.mat_zen_moss) matByName.mat_zen_moss.color.set(p.moss);
        if (matByName.mat_zen_foliage) matByName.mat_zen_foliage.color.set(p.foliage);
        if (matByName.mat_zen_lantern_glow) {
            matByName.mat_zen_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_zen_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_zen_lantern_glow, g, 1.50);
        }
    });

    // 1. Stepped stone plinth & mitered cedar border frame
    const plinth = markNamedPart(makeMesh('zen_stone_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.45), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const frameY = L.plinthH + L.frameH * 0.5 - 0.02 * S;
    const beamFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gardenW - 0.04 * S, L.frameH, L.frameThick, 0.03 * S, 2, 2.5));
    const beamLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, L.frameH - 0.01 * S, L.gardenD - L.frameThick * 2 - 0.012 * S, 0.03 * S, 2, 2.5));
    for (const [tag, sz] of [['front', 1], ['back', -1]]) {
        const bm = makeMesh(`zen_frame_${tag}`, beamFBGeo, matWood);
        bm.position.set(0, frameY, sz * (L.gardenD * 0.5 - L.frameThick * 0.5));
        animGroup.add(bm);
    }
    for (const [tag, sx] of [['left', 1], ['right', -1]]) {
        const bm = makeMesh(`zen_frame_${tag}`, beamLRGeo, matWood);
        bm.position.set(sx * (L.gardenW * 0.5 - L.frameThick * 0.5), frameY - 0.005 * S, 0);
        animGroup.add(bm);
    }
    beamFBGeo.dispose();
    beamLRGeo.dispose();

    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick + 0.045 * S, L.frameH + 0.03 * S, L.frameThick + 0.045 * S, 0.035 * S, 2, 2.5));
    const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick + 0.062 * S, 0.065 * S, L.frameThick + 0.062 * S, 0.018 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cx = sx * (L.gardenW * 0.5 - L.frameThick * 0.5);
            const cz = sz * (L.gardenD * 0.5 - L.frameThick * 0.5);
            const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cap = makeMesh(`zen_corner_cap_${cTag}`, cornerCapGeo, matWood);
            cap.position.set(cx, frameY + 0.01 * S, cz);
            const brk = makeMesh(`zen_corner_bracket_${cTag}`, cornerBracketGeo, matIron);
            brk.position.set(cx, frameY - L.frameH * 0.16, cz);
            animGroup.add(cap, brk);
        }
    }
    cornerCapGeo.dispose();
    cornerBracketGeo.dispose();

    // Front entry granite threshold step (strictly inside plinth bounds)
    const entryStep = markNamedPart(makeMesh('zen_entry_step', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.11 * S, 0.24 * S, 0.03 * S, 2, 2.45)), matStone));
    entryStep.position.set(0.28 * S, L.plinthH + 0.04 * S, L.gardenD * 0.5 + 0.09 * S);
    animGroup.add(entryStep);

    // Front carved East Asian motif plaque
    const plaqueMesh = markNamedPart(makeMesh('zen_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.18 * S, 0.05 * S, 0.015 * S, 1, 2.5)), matWood));
    plaqueMesh.position.set(-0.55 * S, frameY + 0.01 * S, L.gardenD * 0.5 + 0.018 * S);
    animGroup.add(plaqueMesh);

    const motifMat = makeCanvasDecal('mat_zen_wadang_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: pal.wood, primaryColor: '#E6C26E', accentColor: pal.foliage });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });
    mountSurfaceDecal('zen_plaque_crest', plaqueMesh, motifMat, [0.28 * S, 0.14 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 2. Raked Sand Bed + 512px Karesansui Ripple Decal + 3D Concentric Sand Ridges
    const sandBed = markNamedPart(makeMesh('zen_sand_bed', makeRoundedBox(L.sandW, L.sandH, L.sandD, 0.025 * S, 2, 2.5), matSand));
    sandBed.position.set(0, L.plinthH + L.sandH * 0.5 - 0.015 * S, 0);
    animGroup.add(sandBed);

    const sandRippleMat = makeCanvasDecal('mat_zen_sand_ripples', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.sand;
        ctx2d.fillRect(0, 0, w, h);

        // Parallel raked wave grooves
        const rows = 26;
        const stepY = h / rows;
        for (let r = 0; r < rows; r++) {
            const baseY = (r + 0.5) * stepY;
            ctx2d.beginPath();
            for (let x = 0; x <= w; x += 8) {
                const wave = Math.sin((x / w) * Math.PI * 4 + r * 0.18) * 5.5;
                const y = baseY + wave;
                if (x === 0) ctx2d.moveTo(x, y);
                else ctx2d.lineTo(x, y);
            }
            ctx2d.strokeStyle = pal.sandShade;
            ctx2d.lineWidth = 4.2;
            ctx2d.stroke();

            ctx2d.beginPath();
            for (let x = 0; x <= w; x += 8) {
                const wave = Math.sin((x / w) * Math.PI * 4 + r * 0.18) * 5.5;
                const y = baseY + wave - 2.6;
                if (x === 0) ctx2d.moveTo(x, y);
                else ctx2d.lineTo(x, y);
            }
            ctx2d.strokeStyle = '#F3EAD7';
            ctx2d.lineWidth = 2.0;
            ctx2d.stroke();
        }

        // Concentric ripples around hero stone island (left-rear) and minor island (right-front)
        const islands = [
            { cx: w * 0.30, cy: h * 0.40, rStart: 54, rings: 5, gap: 15 },
            { cx: w * 0.72, cy: h * 0.64, rStart: 36, rings: 4, gap: 14 }
        ];
        for (const isl of islands) {
            ctx2d.beginPath();
            ctx2d.arc(isl.cx, isl.cy, isl.rStart + isl.rings * isl.gap, 0, Math.PI * 2);
            ctx2d.fillStyle = pal.sand;
            ctx2d.fill();
            for (let k = 0; k < isl.rings; k++) {
                const rad = isl.rStart + k * isl.gap;
                ctx2d.beginPath();
                ctx2d.arc(isl.cx, isl.cy, rad, 0, Math.PI * 2);
                ctx2d.strokeStyle = pal.sandShade;
                ctx2d.lineWidth = 4.5;
                ctx2d.stroke();
                ctx2d.beginPath();
                ctx2d.arc(isl.cx, isl.cy, rad - 2.5, 0, Math.PI * 2);
                ctx2d.strokeStyle = '#F5EDE0';
                ctx2d.lineWidth = 1.8;
                ctx2d.stroke();
            }
        }
    }, { width: 512, height: 512, roughness: 0.90, metalness: 0.0, transparent: false });

    mountSurfaceDecal('zen_sand_ripple_decal', sandBed, sandRippleMat, [L.sandW * 0.96, L.sandD * 0.96], {
        face: '+y',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // Subtle 3D sculpted sand ridge rings around the two rock islands
    const island1X = -L.sandW * 0.20;
    const island1Z = -L.sandD * 0.08;
    const island2X = L.sandW * 0.22;
    const island2Z = L.sandD * 0.14;
    for (const [rTag, cx, cz, rRing] of [
        ['main_outer', island1X, island1Z, 0.56 * S],
        ['minor_outer', island2X, island2Z, 0.36 * S]
    ]) {
        const ringPts = [];
        const segs = 20;
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            ringPts.push([cx + Math.cos(a) * rRing, L.sandTopY + 0.008 * S, cz + Math.sin(a) * rRing * 0.88]);
        }
        const ridgeGeo = makeTaperedTube(ringPts, 0.022 * S, 24, 6, { closed: true, profile: 'round' });
        const ridge = makeMesh(`zen_sand_ridge_${rTag}`, ridgeGeo, matSand);
        animGroup.add(ridge);
    }

    // 3. Hero Sanzon-seki Stone Triad + Moss Islands (Zero-Overlap Grounded Composition)
    const rockGroup = makeGroup('zen_rock_group');
    animGroup.add(rockGroup);

    const heroRockGeo = makeImplicitBlob([
        { op: 'add', a: [0, 0.02 * S, 0], b: [0.04 * S, 0.62 * S, -0.02 * S], r: [0.26 * S, 0.14 * S] },
        { op: 'add', pos: [-0.14 * S, 0.24 * S, 0.08 * S], r: 0.17 * S },
        { op: 'add', pos: [0.14 * S, 0.18 * S, -0.07 * S], r: 0.16 * S }
    ], { resolution: 16, blend: 0.09 * S, noiseAmp: 0.022 * S, noiseFreq: 4.2, seed: 11 });
    const heroRock = markNamedPart(makeMesh('zen_hero_monolith', heroRockGeo, matStone));
    heroRock.position.set(island1X, L.sandTopY - 0.04 * S, island1Z);
    heroRock.rotation.y = 0.28;
    rockGroup.add(heroRock);

    const flankRockGeo = makeImplicitBlob([
        { op: 'add', a: [-0.08 * S, 0.02 * S, 0], b: [0.08 * S, 0.34 * S, 0.04 * S], r: [0.18 * S, 0.12 * S] },
        { op: 'add', pos: [0.12 * S, 0.12 * S, -0.05 * S], r: 0.13 * S }
    ], { resolution: 14, blend: 0.07 * S, noiseAmp: 0.018 * S, noiseFreq: 4.8, seed: 23 });
    const flankRock = makeMesh('zen_flank_boulder', flankRockGeo, matStone);
    flankRock.position.set(island1X + 0.30 * S, L.sandTopY - 0.035 * S, island1Z + 0.14 * S);
    flankRock.rotation.y = -0.52;
    rockGroup.add(flankRock);

    const lowRockGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.45, scaleY: 0.68, scaleZ: 1.05, seed: 37 });
    const lowRock = makeMesh('zen_reclining_stone', lowRockGeo, matStone);
    lowRock.position.set(island1X - 0.26 * S, L.sandTopY + 0.04 * S, island1Z + 0.18 * S);
    lowRock.rotation.y = 0.42;
    rockGroup.add(lowRock);

    const minorRock1 = makeMesh('zen_island_stone_a', makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.15, scaleX: 1.28, scaleY: 0.92, scaleZ: 1.0, seed: 51 }), matStone);
    minorRock1.position.set(island2X, L.sandTopY + 0.09 * S, island2Z);
    minorRock1.rotation.y = 0.74;
    const minorRock2 = makeMesh('zen_island_stone_b', makeSmoothBlob(0.13 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.32, scaleY: 0.65, scaleZ: 1.1, seed: 63 }), matStone);
    minorRock2.position.set(island2X - 0.18 * S, L.sandTopY + 0.03 * S, island2Z + 0.11 * S);
    rockGroup.add(minorRock1, minorRock2);

    // Lush plump moss mounds around both islands
    const mossGeoMain = makeSmoothBlob(0.32 * S, { wSeg: 12, hSeg: 8, amp: 0.10, scaleX: 1.55, scaleY: 0.34, scaleZ: 1.32, seed: 71 });
    const mossMain = makeMesh('zen_moss_pad_main', mossGeoMain, matMoss);
    mossMain.position.set(island1X + 0.02 * S, L.sandTopY + 0.015 * S, island1Z + 0.06 * S);
    const mossMinor = makeMesh('zen_moss_pad_minor', makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.42, scaleY: 0.30, scaleZ: 1.24, seed: 83 }), matMoss);
    mossMinor.position.set(island2X - 0.04 * S, L.sandTopY + 0.01 * S, island2Z + 0.03 * S);
    const mossCorner = makeMesh('zen_moss_pad_corner', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.35, scaleY: 0.32, scaleZ: 1.18, seed: 91 }), matMoss);
    mossCorner.position.set(-L.sandW * 0.34, L.sandTopY + 0.015 * S, -L.sandD * 0.28);
    rockGroup.add(mossMain, mossMinor, mossCorner);

    // Stepping stones (tobi-ishi) & river pebbles
    const stepStoneGeo = makeSmoothBlob(0.17 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.22, scaleY: 0.28, scaleZ: 0.96, seed: 103 });
    for (const [si, sx, sz, ry] of [
        [1, 0.26 * S, L.sandD * 0.34, 0.18],
        [2, 0.12 * S, L.sandD * 0.16, -0.24],
        [3, 0.32 * S, -L.sandD * 0.04, 0.32]
    ]) {
        const st = makeMesh(`zen_stepping_stone_${si}`, stepStoneGeo, matPlinth);
        st.position.set(sx, L.sandTopY + 0.015 * S, sz);
        st.rotation.y = ry;
        animGroup.add(st);
    }
    stepStoneGeo.dispose();

    const pebbleGeo = makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.0, seed: 117 });
    for (const [pi, px, pz] of [
        [1, island1X + 0.42 * S, island1Z - 0.14 * S],
        [2, island2X + 0.24 * S, island2Z - 0.10 * S],
        [3, -0.18 * S, L.sandD * 0.32]
    ]) {
        const pb = makeMesh(`zen_river_pebble_${pi}`, pebbleGeo, matStone);
        pb.position.set(px, L.sandTopY + 0.015 * S, pz);
        pb.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(pb);
    }
    pebbleGeo.dispose();

    // 4. Structure Knob 1: Stone Toro Lantern & Sculpted Bonsai Tree
    let lanternGroup = null;
    let bonsaiGroup = null;
    if (hasLanternAndBonsai) {
        lanternGroup = makeGroup('zen_lantern_group');
        const lanX = L.sandW * 0.33;
        const lanZ = -L.sandD * 0.26;
        lanternGroup.position.set(lanX, L.sandTopY - 0.02 * S, lanZ);
        animGroup.add(lanternGroup);

        const baseLathe = makeLatheProfile([
            [0, 0],
            [0.24 * S, 0],
            [0.23 * S, 0.07 * S],
            [0.16 * S, 0.13 * S],
            [0.10 * S, 0.16 * S],
            [0.095 * S, 0.44 * S],
            [0.14 * S, 0.49 * S],
            [0.22 * S, 0.54 * S],
            [0.21 * S, 0.60 * S],
            [0, 0.60 * S]
        ], 12);
        const lanPedestal = markNamedPart(makeMesh('zen_lantern_pedestal', baseLathe, matStone));
        lanternGroup.add(lanPedestal);

        // Glowing firebox core + 4 stone corner mullions
        const fireCoreY = 0.72 * S;
        const fireCore = markNamedPart(makeMesh('zen_lantern_firebox', makeRoundedBox(0.19 * S, 0.22 * S, 0.19 * S, 0.02 * S, 1, 2.5), matGlow, false));
        fireCore.position.set(0, fireCoreY, 0);
        lanternGroup.add(fireCore);

        const mullionGeo = makeRoundedBox(0.045 * S, 0.26 * S, 0.045 * S, 0.01 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const mul = makeMesh(`zen_lantern_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mullionGeo, matStone);
                mul.position.set(sx * 0.115 * S, fireCoreY, sz * 0.115 * S);
                lanternGroup.add(mul);
            }
        }
        mullionGeo.dispose();

        // Flared stone umbrella roof + lotus finial (hoju)
        const roofLathe = makeLatheProfile([
            [0, 0.83 * S],
            [0.34 * S, 0.83 * S],
            [0.36 * S, 0.87 * S],
            [0.22 * S, 0.96 * S],
            [0.10 * S, 1.03 * S],
            [0.055 * S, 1.06 * S],
            [0.08 * S, 1.11 * S],
            [0.04 * S, 1.18 * S],
            [0, 1.21 * S]
        ], 12);
        const lanRoof = markNamedPart(makeMesh('zen_lantern_roof', roofLathe, matStone));
        lanternGroup.add(lanRoof);

        // Sculpted Bonsai Tree with flared branching trunk & plump vinyl cloud-puff canopies
        bonsaiGroup = makeGroup('zen_bonsai_group');
        const bonX = -L.sandW * 0.34;
        const bonZ = -L.sandD * 0.27;
        bonsaiGroup.position.set(bonX, L.sandTopY - 0.01 * S, bonZ);
        animGroup.add(bonsaiGroup);

        const tree = makeBranchingTree('zen_bonsai_trunk', matBark, {
            trunkHeight: 1.02 * S,
            baseRadius: 0.105 * S,
            rootFlare: 1.65,
            branchCount: 4,
            subBranches: 2,
            lean: 0.22,
            seed: 42
        });
        bonsaiGroup.add(tree.group);

        const puffSpecs = [
            { pos: [tree.canopyCenter[0] + 0.04 * S, tree.canopyCenter[1] + 0.14 * S, tree.canopyCenter[2]], r: 0.34 * S, sx: 1.38, sy: 0.54, sz: 1.18, seed: 201 },
            { pos: [tree.canopyCenter[0] - 0.24 * S, tree.canopyCenter[1] - 0.04 * S, tree.canopyCenter[2] + 0.12 * S], r: 0.26 * S, sx: 1.32, sy: 0.52, sz: 1.12, seed: 207 },
            { pos: [tree.canopyCenter[0] + 0.28 * S, tree.canopyCenter[1] - 0.06 * S, tree.canopyCenter[2] - 0.08 * S], r: 0.25 * S, sx: 1.35, sy: 0.50, sz: 1.10, seed: 213 },
            { pos: [tree.canopyCenter[0] + 0.02 * S, tree.canopyCenter[1] - 0.14 * S, tree.canopyCenter[2] + 0.22 * S], r: 0.22 * S, sx: 1.28, sy: 0.48, sz: 1.08, seed: 221 }
        ];
        for (const [idx, pf] of puffSpecs.entries()) {
            const puffGeo = makeSmoothBlob(pf.r, { wSeg: 12, hSeg: 9, amp: 0.11, scaleX: pf.sx, scaleY: pf.sy, scaleZ: pf.sz, seed: pf.seed });
            const puff = makeMesh(`zen_bonsai_canopy_${idx + 1}`, puffGeo, matFoliage);
            puff.position.set(pf.pos[0], pf.pos[1], pf.pos[2]);
            bonsaiGroup.add(puff);
        }
    }

    // 5. Structure Knob 2: Rear Bamboo Privacy Fence (Takegaki) & Wooden Sand Rake
    let fenceGroup = null;
    if (hasBambooFence) {
        fenceGroup = makeGroup('zen_bamboo_fence_group');
        animGroup.add(fenceGroup);

        const fenceZ = -(L.gardenD * 0.5 - L.frameThick * 0.5);
        const fenceBaseY = L.plinthH + L.frameH - 0.06 * S;
        const postCount = 5;
        const spanW = L.gardenW - 0.28 * S;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.fenceH, 0.11 * S, 0.025 * S, 1, 2.5));
        for (let i = 0; i < postCount; i++) {
            const px = -spanW * 0.5 + (i / (postCount - 1)) * spanW;
            const post = makeMesh(`zen_fence_post_${i + 1}`, postGeo, matWood);
            post.position.set(px, fenceBaseY + L.fenceH * 0.5, fenceZ);
            fenceGroup.add(post);
        }
        postGeo.dispose();

        // Top & bottom bamboo horizontal rails (stepped cleanly in Z from vertical slats)
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanW + 0.16 * S, 0.08 * S, 0.075 * S, 0.022 * S, 1, 2.5));
        const topRail = markNamedPart(makeMesh('zen_fence_rail_top', railGeo, matBamboo));
        topRail.position.set(0, fenceBaseY + L.fenceH - 0.06 * S, fenceZ + 0.035 * S);
        const midRail = makeMesh('zen_fence_rail_mid', railGeo, matBamboo);
        midRail.position.set(0, fenceBaseY + L.fenceH * 0.48, fenceZ + 0.035 * S);
        const backBrace = makeMesh('zen_fence_back_brace', railGeo, matWood);
        backBrace.position.set(0, fenceBaseY + L.fenceH * 0.58, fenceZ - 0.055 * S);
        fenceGroup.add(topRail, midRail, backBrace);
        railGeo.dispose();

        // Vertical bamboo slats with slight organic micro-tilts
        const slatCount = Math.max(10, Math.round(gardenWidth * 3.2));
        const slatGeo = makeRoundedBox(0.085 * S, L.fenceH - 0.12 * S, 0.042 * S, 0.018 * S, 1, 2.5);
        for (let i = 0; i < slatCount; i++) {
            const sx = -spanW * 0.47 + (i / (slatCount - 1)) * (spanW * 0.94);
            const slat = makeMesh(`zen_bamboo_slat_${i + 1}`, slatGeo, matBamboo);
            slat.position.set(sx, fenceBaseY + (L.fenceH - 0.08 * S) * 0.5, fenceZ - 0.008 * S);
            slat.rotation.z = (rand() - 0.5) * 0.025;
            fenceGroup.add(slat);
        }
        slatGeo.dispose();

        // Hemp-rope binding knots on posts
        const knotGeo = makeRoundedBox(0.145 * S, 0.065 * S, 0.145 * S, 0.016 * S, 1, 2.5);
        for (let i = 0; i < postCount; i++) {
            const px = -spanW * 0.5 + (i / (postCount - 1)) * spanW;
            const knot = makeMesh(`zen_fence_knot_${i + 1}`, knotGeo, matIron);
            knot.position.set(px, fenceBaseY + L.fenceH * 0.48, fenceZ + 0.01 * S);
            fenceGroup.add(knot);
        }
        knotGeo.dispose();

        // Wooden Zen Sand Rake (Kumade) resting against the front-left timber frame
        const rakeGroup = makeGroup('zen_sand_rake');
        const rakeHandleA = [-L.sandW * 0.36, L.sandTopY + 0.02 * S, L.sandD * 0.24];
        const rakeHandleB = [-L.sandW * 0.44, L.plinthH + L.frameH + 0.02 * S, L.gardenD * 0.5 - 0.04 * S];
        makeStrutBetween('zen_rake_handle', rakeHandleA, rakeHandleB, 0.022 * S, matBamboo, { parent: rakeGroup, embed: 0.015 * S });

        const rakeHead = markNamedPart(makeMesh('zen_rake_head', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.055 * S, 0.055 * S, 0.014 * S, 1, 2.5)), matWood));
        rakeHead.position.set(rakeHandleA[0], rakeHandleA[1] + 0.025 * S, rakeHandleA[2]);
        rakeHead.rotation.y = 0.26;
        rakeGroup.add(rakeHead);

        const toothGeo = makeRoundedBox(0.024 * S, 0.075 * S, 0.024 * S, 0.008 * S, 1, 2.5);
        for (let t = -2; t <= 2; t++) {
            const tx = t * 0.072 * S;
            const tooth = makeMesh(`zen_rake_tooth_${t + 3}`, toothGeo, matWood);
            tooth.position.set(
                rakeHandleA[0] + Math.cos(0.26) * tx,
                rakeHandleA[1] - 0.015 * S,
                rakeHandleA[2] - Math.sin(0.26) * tx
            );
            tooth.rotation.y = 0.26;
            rakeGroup.add(tooth);
        }
        toothGeo.dispose();
        fenceGroup.add(rakeGroup);
    }

    // 6. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0.28 * S, L.plinthH + 0.095 * S, L.gardenD * 0.5 + 0.09 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, L.sandTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_zen_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(rockGroup, { name: 'col_zen_rocks', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (lanternGroup) addAutoCollider(lanternGroup, { name: 'col_zen_lantern', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (bonsaiGroup) addAutoCollider(bonsaiGroup, { name: 'col_zen_bonsai', type: 'box', parentNode: animGroup, layer: 'foliage' });
    if (fenceGroup) addAutoCollider(fenceGroup, { name: 'col_zen_fence', type: 'box', parentNode: animGroup, layer: 'architecture' });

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