// Asset: mossy_boulder | Pack: nature | OpenPoly3D V1.0 Recipe
// Stylized vinyl_chibi miniature diorama mossy forest boulder with implicit-surface stone, plush moss cushions, vines, ferns, mushrooms, and optional carved rune tablet.

export const meta = {
    id: 'mossy_boulder',
    name: 'Mossy Forest Boulder',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'natural_cover', 'moss_growth', 'equippable_sockets'],
    sceneTags: ['boulder', 'rock', 'moss', 'nature', 'forest', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_moss', options: ['spring_moss', 'autumn_lichen', 'ancient_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boulderSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        mossDensity: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'overgrown'] },
        hasRunicCarving: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lush Forest Boulder', values: { season: 'spring_moss', accentColor: '', boulderSpread: 1.0, mossDensity: 'lush', hasRunicCarving: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Trail Stone', values: { season: 'spring_moss', accentColor: '', boulderSpread: 0.8, mossDensity: 'sparse', hasRunicCarving: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Overgrown Monolith', values: { season: 'ancient_jade', accentColor: '', boulderSpread: 1.2, mossDensity: 'overgrown', hasRunicCarving: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Bioluminescent Shrine Rock', values: { season: 'ancient_jade', accentColor: '#00E5FF', boulderSpread: 1.05, mossDensity: 'overgrown', hasRunicCarving: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Autumn Lichen Outcrop', values: { season: 'autumn_lichen', accentColor: '#FF9E2C', boulderSpread: 1.15, mossDensity: 'lush', hasRunicCarving: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['forest_pine_tree', 'glowing_mushroom_cluster', 'wooden_trail_signpost', 'mossy_stone_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeImplicitBlob, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_moss', 'autumn_lichen', 'ancient_jade'], 'spring_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boulderSpread = clamp(options.boulderSpread, 0.75, 1.25, 1.0);
    const mossDensity = pick(options.mossDensity, ['sparse', 'lush', 'overgrown'], 'lush');
    const hasRunicCarving = options.hasRunicCarving !== undefined ? Boolean(options.hasRunicCarving) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ season, accentColor, boulderSpread, mossDensity, hasRunicCarving, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_moss: {
            stone: '#7C848F', stoneDark: '#59616D', soil: '#5A4332',
            moss: '#4F9A44', mossBright: '#72BD55', fernBase: '#3A7D3B', fernTip: '#7EC850',
            bark: '#6E4B2E', mushStem: '#F5EAD6', glow: '#FFB74D', crystal: '#9BE7FF'
        },
        autumn_lichen: {
            stone: '#847E78', stoneDark: '#5E5954', soil: '#5C402D',
            moss: '#8F9B3C', mossBright: '#C79A3E', fernBase: '#7D5C2B', fernTip: '#D48A3B',
            bark: '#634128', mushStem: '#F2E5CF', glow: '#FF9E2C', crystal: '#FFD699'
        },
        ancient_jade: {
            stone: '#66757D', stoneDark: '#47545C', soil: '#463C34',
            moss: '#2E8765', mossBright: '#4BB88E', fernBase: '#246B58', fernTip: '#5FD1A8',
            bark: '#543F30', mushStem: '#E9F2EE', glow: '#00E5FF', crystal: '#7CF3FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_moss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spread: boulderSpread,
        padR: 0.72 * boulderSpread * S,
        padH: 0.085 * S,
        mainW: 0.56 * boulderSpread * S,
        mainH: 0.76 * S,
        mainD: 0.50 * boulderSpread * S,
        topSeatY: 0.86 * S,
        tabletW: 0.28 * S,
        tabletH: 0.34 * S,
        tabletD: 0.09 * S,
        tabletX: 0.14 * boulderSpread * S,
        tabletY: 0.36 * S,
        tabletZ: 0.42 * boulderSpread * S
    });

    const matSoil = makeMat('mat_boulder_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.0,
        aoMode: 'warm', aoBottom: 0.55, aoTop: 1.0, weathering: 'none'
    });
    const matStone = makeMat('mat_boulder_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'warm', aoBottom: 0.56, aoTop: 1.04
    });
    const matStoneDark = makeMat('mat_boulder_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.82, metalness: 0.03,
        microKind: 'stone', weathering: 'subtle',
        aoMode: 'warm', aoBottom: 0.52, aoTop: 1.0
    });
    const matMoss = makeMat('mat_boulder_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.78, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.54, aoTop: 1.06
    });
    const matMossBright = makeMat('mat_boulder_moss_bright', 'secondary_trim', {
        color: pal.mossBright, roughness: 0.72, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.60, aoTop: 1.08
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, seed: 41, baseColor: pal.fernBase, tipColor: pal.fernTip
    });
    const matFern = makeMat('mat_boulder_fern', 'cloth_accent', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35,
        side: THREE.DoubleSide, roughness: 0.68, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.48, aoTop: 1.04
    });
    const matBark = makeMat('mat_boulder_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.76, metalness: 0.02,
        microKind: 'bark', aoMode: 'warm', aoBottom: 0.55, aoTop: 1.0
    });
    const matMushStem = makeMat('mat_boulder_mush_stem', 'organic_skin', {
        color: pal.mushStem, roughness: 0.46, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.65, aoTop: 1.04
    });
    const matMushCap = makeMat('mat_boulder_mush_cap', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matCrystal = makeMat('mat_boulder_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.18,
        hdrClearcoat: 0.82, hdrClearcoatRoughness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    const matRuneDecal = makeCanvasDecal('mat_boulder_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.stoneDark, primaryColor: glowHex, accentColor: pal.mossBright
        });
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_boulder_soil) matByName.mat_boulder_soil.color.set(p.soil);
        if (matByName.mat_boulder_stone) matByName.mat_boulder_stone.color.set(p.stone);
        if (matByName.mat_boulder_stone_dark) matByName.mat_boulder_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_boulder_moss) matByName.mat_boulder_moss.color.set(p.moss);
        if (matByName.mat_boulder_moss_bright) matByName.mat_boulder_moss_bright.color.set(p.mossBright);
        if (matByName.mat_boulder_bark) matByName.mat_boulder_bark.color.set(p.bark);
        if (matByName.mat_boulder_mush_stem) matByName.mat_boulder_mush_stem.color.set(p.mushStem);
        if (matByName.mat_boulder_mush_cap) {
            matByName.mat_boulder_mush_cap.color.set(g);
            setDayEmissive(matByName.mat_boulder_mush_cap, g, 0.14);
            setNightEmissive(matByName.mat_boulder_mush_cap, g, 1.35);
        }
        if (matByName.mat_boulder_crystal) {
            matByName.mat_boulder_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_boulder_crystal, g, 0.06);
            setNightEmissive(matByName.mat_boulder_crystal, g, 0.65);
        }
        if (matByName.mat_boulder_rune_decal) {
            setDayEmissive(matByName.mat_boulder_rune_decal, g, 0.16);
            setNightEmissive(matByName.mat_boulder_rune_decal, g, 1.30);
        }
    });

    const rPad = L.padR;
    const padProfile = [
        [0, 0], [rPad * 0.96, 0], [rPad, L.padH * 0.35],
        [rPad * 0.92, L.padH * 0.82], [rPad * 0.72, L.padH], [0, L.padH * 1.05]
    ];
    const earthPad = markNamedPart(makeMesh('boulder_earth_pad', makeLatheProfile(padProfile, lodSeg(20, 12), [1.06, 1.0, 0.94]), matSoil));
    earthPad.position.set(0, 0, 0);
    animGroup.add(earthPad);

    const sp = L.spread;
    const mainGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', pos: [-0.08 * sp * S, 0.36 * S, -0.04 * sp * S], rx: 0.42 * sp * S, ry: 0.36 * S, rz: 0.38 * sp * S },
        { op: 'add', pos: [0.16 * sp * S, 0.28 * S, 0.10 * sp * S], rx: 0.34 * sp * S, ry: 0.27 * S, rz: 0.32 * sp * S },
        { op: 'add', pos: [-0.14 * sp * S, 0.56 * S, -0.06 * sp * S], rx: 0.28 * sp * S, ry: 0.24 * S, rz: 0.26 * sp * S },
        { op: 'add', pos: [0.06 * sp * S, 0.48 * S, -0.14 * sp * S], rx: 0.26 * sp * S, ry: 0.22 * S, rz: 0.24 * sp * S },
        { op: 'sub', pos: [0.34 * sp * S, 0.54 * S, 0.22 * sp * S], r: 0.18 * S },
        { op: 'sub', pos: [-0.36 * sp * S, 0.24 * S, 0.26 * sp * S], r: 0.14 * S }
    ], { resolution: lodSeg(22, 16), blend: 0.12 * S, noiseAmp: 0.022 * S, noiseFreq: 2.3, creaseAO: 0.32, seed: 17 }), 0.14);
    const mainBoulder = markNamedPart(makeMesh('boulder_main', mainGeo, matStone));
    mainBoulder.position.set(0, 0.04 * S, 0);
    animGroup.add(mainBoulder);

    const flankSpecs = [
        { name: 'boulder_flank_r', r: 0.24 * S, pos: [0.38 * sp * S, 0.17 * S, 0.18 * sp * S], scale: [1.18, 0.78, 1.02], rot: [0.08, 0.42, -0.14], mat: matStoneDark, faceted: true },
        { name: 'boulder_flank_l', r: 0.22 * S, pos: [-0.42 * sp * S, 0.16 * S, 0.12 * sp * S], scale: [1.05, 0.82, 1.15], rot: [-0.06, -0.35, 0.12], mat: matStone, faceted: false },
        { name: 'boulder_rear_buttress', r: 0.26 * S, pos: [0.18 * sp * S, 0.21 * S, -0.34 * sp * S], scale: [1.22, 0.88, 0.96], rot: [0.10, 0.25, -0.06], mat: matStoneDark, faceted: true }
    ];
    for (const [fi, f] of flankSpecs.entries()) {
        let fGeo = makeSmoothBlob(f.r, { wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6), amp: 0.13, freq: 2.1, scaleX: f.scale[0], scaleY: f.scale[1], scaleZ: f.scale[2], seed: 31 + fi * 13 });
        if (f.faceted) fGeo = makeFaceted(fGeo);
        fGeo = bakeConvexEdgeHighlight(fGeo, 0.12);
        const fMesh = markNamedPart(makeMesh(f.name, fGeo, f.mat));
        fMesh.position.set(f.pos[0], f.pos[1], f.pos[2]);
        fMesh.rotation.set(f.rot[0] + (rand() - 0.5) * 0.06, f.rot[1], f.rot[2] + (rand() - 0.5) * 0.06);
        animGroup.add(fMesh);
    }

    const pebbleCoords = [
        [-0.48 * sp * S, 0.075 * S, 0.34 * sp * S, 0.095 * S, 1.25, 0.62, 0.95],
        [0.46 * sp * S, 0.07 * S, 0.36 * sp * S, 0.085 * S, 1.15, 0.58, 1.08],
        [-0.18 * sp * S, 0.07 * S, 0.48 * sp * S, 0.078 * S, 1.32, 0.54, 0.88],
        [0.48 * sp * S, 0.075 * S, -0.22 * sp * S, 0.092 * S, 1.10, 0.64, 1.20],
        [-0.44 * sp * S, 0.075 * S, -0.32 * sp * S, 0.088 * S, 1.22, 0.60, 1.02]
    ];
    for (const [pi, p] of pebbleCoords.entries()) {
        const pGeo = bakeConvexEdgeHighlight(makeSmoothBlob(p[3], { wSeg: 8, hSeg: 6, amp: 0.09, scaleX: p[4], scaleY: p[5], scaleZ: p[6], seed: 70 + pi * 7 }), 0.10);
        const pMesh = makeMesh(`boulder_pebble_${pi + 1}`, pGeo, pi % 2 === 0 ? matStone : matStoneDark);
        pMesh.position.set(p[0], p[1], p[2]);
        pMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
        animGroup.add(pMesh);
    }

    const mossCushions = [
        { name: 'moss_crown_top', r: 0.24 * S, pos: [-0.14 * sp * S, 0.77 * S, -0.05 * sp * S], scale: [1.32, 0.42, 1.18], rot: [0.06, 0.22, 0.10], mat: matMoss, tier: 0 },
        { name: 'moss_shoulder_l', r: 0.20 * S, pos: [-0.34 * sp * S, 0.52 * S, 0.08 * sp * S], scale: [1.12, 0.46, 1.25], rot: [0.24, -0.18, 0.42], mat: matMossBright, tier: 0 },
        { name: 'moss_rear_drape', r: 0.22 * S, pos: [0.06 * sp * S, 0.64 * S, -0.22 * sp * S], scale: [1.28, 0.44, 1.14], rot: [-0.36, 0.14, -0.12], mat: matMoss, tier: 0 },
        { name: 'moss_shelf_r', r: 0.17 * S, pos: [0.36 * sp * S, 0.30 * S, 0.18 * sp * S], scale: [1.22, 0.40, 1.06], rot: [0.12, 0.38, -0.28], mat: matMossBright, tier: 1 },
        { name: 'moss_crest_accent', r: 0.13 * S, pos: [-0.04 * sp * S, 0.82 * S, 0.04 * sp * S], scale: [1.18, 0.36, 1.05], rot: [0.08, -0.25, -0.08], mat: matMossBright, tier: 1 },
        { name: 'moss_rear_buttress', r: 0.18 * S, pos: [0.22 * sp * S, 0.38 * S, -0.34 * sp * S], scale: [1.20, 0.42, 1.12], rot: [-0.28, 0.30, -0.18], mat: matMoss, tier: 1 },
        { name: 'moss_flank_l_cap', r: 0.16 * S, pos: [-0.42 * sp * S, 0.29 * S, 0.14 * sp * S], scale: [1.16, 0.42, 1.12], rot: [0.16, -0.32, 0.30], mat: matMoss, tier: 2 },
        { name: 'moss_front_skirt', r: 0.14 * S, pos: [-0.18 * sp * S, 0.14 * S, 0.36 * sp * S], scale: [1.35, 0.38, 0.96], rot: [0.32, 0.12, 0.10], mat: matMossBright, tier: 2 }
    ];
    const maxMossTier = mossDensity === 'overgrown' ? 2 : (mossDensity === 'lush' ? 1 : 0);
    for (const [mi, m] of mossCushions.entries()) {
        if (m.tier > maxMossTier) continue;
        const mGeo = makeSmoothBlob(m.r, { wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.14, freq: 2.6, scaleX: m.scale[0], scaleY: m.scale[1], scaleZ: m.scale[2], seed: 101 + mi * 11 });
        const mMesh = markNamedPart(makeMesh(m.name, mGeo, m.mat));
        mMesh.position.set(m.pos[0], m.pos[1], m.pos[2]);
        mMesh.rotation.set(m.rot[0], m.rot[1], m.rot[2]);
        animGroup.add(mMesh);
    }

    const vinePaths = [
        {
            name: 'boulder_vine_front_l', tier: 0,
            pts: [[-0.22 * sp * S, 0.72 * S, 0.08 * sp * S], [-0.34 * sp * S, 0.56 * S, 0.22 * sp * S], [-0.36 * sp * S, 0.34 * S, 0.30 * sp * S], [-0.32 * sp * S, 0.12 * S, 0.36 * sp * S]],
            radii: [0.024 * S, 0.020 * S, 0.016 * S, 0.010 * S]
        },
        {
            name: 'boulder_vine_rear_r', tier: 0,
            pts: [[0.08 * sp * S, 0.64 * S, -0.22 * sp * S], [0.22 * sp * S, 0.50 * S, -0.30 * sp * S], [0.30 * sp * S, 0.30 * S, -0.34 * sp * S], [0.34 * sp * S, 0.10 * S, -0.36 * sp * S]],
            radii: [0.022 * S, 0.018 * S, 0.014 * S, 0.009 * S]
        },
        {
            name: 'boulder_vine_side_l', tier: 2,
            pts: [[-0.30 * sp * S, 0.58 * S, -0.06 * sp * S], [-0.44 * sp * S, 0.42 * S, -0.14 * sp * S], [-0.46 * sp * S, 0.22 * S, -0.18 * sp * S], [-0.48 * sp * S, 0.08 * S, -0.20 * sp * S]],
            radii: [0.020 * S, 0.016 * S, 0.013 * S, 0.009 * S]
        }
    ];
    for (const v of vinePaths) {
        if (v.tier > maxMossTier) continue;
        const vGeo = makeTaperedTube(v.pts, v.radii, lodSeg(14, 8), 7, { capEnds: true });
        animGroup.add(makeMesh(v.name, vGeo, matMossBright));
    }

    const branchPts = [
        [0.12 * sp * S, 0.10 * S, 0.32 * sp * S],
        [0.34 * sp * S, 0.12 * S, 0.40 * sp * S],
        [0.54 * sp * S, 0.10 * S, 0.34 * sp * S]
    ];
    const branchMain = markNamedPart(makeMesh('boulder_fallen_branch', makeTaperedTube(branchPts, [0.044 * S, 0.036 * S, 0.024 * S], lodSeg(12, 8), 8, { capEnds: true }), matBark));
    animGroup.add(branchMain);
    const branchFork = makeMesh('boulder_branch_fork', makeTaperedTube([
        [0.34 * sp * S, 0.12 * S, 0.40 * sp * S],
        [0.44 * sp * S, 0.18 * S, 0.48 * sp * S]
    ], [0.024 * S, 0.012 * S], 8, 6, { capEnds: true }), matBark);
    animGroup.add(branchFork);

    const fernPlacements = [
        { pos: [-0.44 * sp * S, L.padH * 0.72, 0.28 * sp * S], w: 0.28 * S, h: 0.22 * S, ry: 0.4, tier: 0 },
        { pos: [0.38 * sp * S, L.padH * 0.72, -0.32 * sp * S], w: 0.26 * S, h: 0.21 * S, ry: 2.1, tier: 0 },
        { pos: [-0.34 * sp * S, L.padH * 0.72, -0.38 * sp * S], w: 0.25 * S, h: 0.20 * S, ry: 1.2, tier: 1 },
        { pos: [0.48 * sp * S, L.padH * 0.72, 0.06 * sp * S], w: 0.24 * S, h: 0.19 * S, ry: 2.8, tier: 1 },
        { pos: [-0.04 * sp * S, L.padH * 0.72, -0.46 * sp * S], w: 0.27 * S, h: 0.22 * S, ry: 0.9, tier: 2 },
        { pos: [0.06 * sp * S, L.padH * 0.72, 0.50 * sp * S], w: 0.22 * S, h: 0.17 * S, ry: 1.7, tier: 2 }
    ];
    for (const [fi, fp] of fernPlacements.entries()) {
        if (fp.tier > maxMossTier) continue;
        const clump = makeGroundFoliageClump(`boulder_fern_${fi + 1}`, matFern, {
            blades: 5, width: fp.w, height: fp.h, tiltDeg: 32
        });
        clump.position.set(fp.pos[0], fp.pos[1], fp.pos[2]);
        clump.rotation.y = fp.ry;
        animGroup.add(clump);
    }

    const mushSpecs = [
        { x: -0.32 * sp * S, y: L.padH * 0.78, z: 0.36 * sp * S, h: 0.11 * S, rCap: 0.056 * S, tiltZ: 0.12, tier: 1 },
        { x: -0.25 * sp * S, y: L.padH * 0.78, z: 0.42 * sp * S, h: 0.075 * S, rCap: 0.038 * S, tiltZ: -0.14, tier: 1 },
        { x: 0.34 * sp * S, y: 0.28 * S, z: -0.26 * sp * S, h: 0.095 * S, rCap: 0.048 * S, tiltZ: -0.10, tier: 2 },
        { x: 0.28 * sp * S, y: 0.29 * S, z: -0.32 * sp * S, h: 0.068 * S, rCap: 0.034 * S, tiltZ: 0.14, tier: 2 }
    ];
    for (const [mi, ms] of mushSpecs.entries()) {
        if (ms.tier > maxMossTier) continue;
        const rStem = ms.rCap * 0.28;
        const stemGeo = makeLatheProfile([
            [0, 0], [rStem * 1.35, 0], [rStem * 0.92, ms.h * 0.55], [rStem * 0.78, ms.h], [0, ms.h]
        ], 10);
        const capGeo = makeLatheProfile([
            [0, ms.h * 0.86], [ms.rCap * 0.88, ms.h * 0.86], [ms.rCap, ms.h * 0.98],
            [ms.rCap * 0.72, ms.h + ms.rCap * 0.58], [ms.rCap * 0.28, ms.h + ms.rCap * 0.78], [0, ms.h + ms.rCap * 0.82]
        ], 12);
        const stemMesh = makeMesh(`boulder_mush_stem_${mi + 1}`, stemGeo, matMushStem);
        const capMesh = makeMesh(`boulder_mush_cap_${mi + 1}`, capGeo, matMushCap);
        stemMesh.position.set(ms.x, ms.y, ms.z);
        stemMesh.rotation.z = ms.tiltZ;
        capMesh.position.set(ms.x, ms.y, ms.z);
        capMesh.rotation.z = ms.tiltZ;
        animGroup.add(stemMesh, capMesh);
    }

    if (hasRunicCarving) {
        const runeTablet = markNamedPart(makeMesh(
            'boulder_rune_tablet',
            bakeConvexEdgeHighlight(makeRecessedPanel(L.tabletW, L.tabletH, L.tabletD, 0.034 * S, 0.020 * S, 0.010 * S), 0.12),
            matStoneDark
        ));
        runeTablet.position.set(L.tabletX, L.tabletY, L.tabletZ);
        animGroup.add(runeTablet);

        mountSurfaceDecal('boulder_rune_crest', runeTablet, matRuneDecal, [L.tabletW * 0.68, L.tabletH * 0.72], {
            face: '+z', insideRecess: true, recessDepth: 0.020 * S, surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const crystalSpecs = [
            { pos: [0.24 * sp * S, 0.36 * S, 0.26 * sp * S], h: 0.16 * S, rCrys: 0.042 * S, rot: [0.24, 0.30, -0.34] },
            { pos: [0.30 * sp * S, 0.31 * S, 0.22 * sp * S], h: 0.11 * S, rCrys: 0.030 * S, rot: [0.18, -0.45, -0.52] }
        ];
        for (const [ci, cs] of crystalSpecs.entries()) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [cs.rCrys * 0.85, 0], [cs.rCrys, cs.h * 0.65], [0, cs.h]
            ], 6)), 0.18);
            const cMesh = makeMesh(`boulder_crystal_${ci + 1}`, cGeo, matCrystal);
            cMesh.position.set(cs.pos[0], cs.pos[1], cs.pos[2]);
            cMesh.rotation.set(cs.rot[0], cs.rot[1], cs.rot[2]);
            animGroup.add(cMesh);
        }
    }

    addSocket('top_stack', animGroup, [-0.08 * sp * S, L.topSeatY, -0.04 * sp * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addSocket('front_entry', animGroup, [0, 0, L.padR + 0.08 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([mainBoulder], { name: 'col_boulder_main', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([earthPad], { name: 'col_boulder_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}