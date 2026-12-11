// Asset: tundra_dwarf_shrub | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: static_diorama | Vinyl Chibi Arctic Scatter

export const meta = {
    id: 'tundra_dwarf_shrub',
    name: 'Tundra Dwarf Shrub',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'seasonal_foliage', 'night_bioluminescence'],
    sceneTags: ['tundra', 'shrub', 'arctic', 'flora', 'scatter', 'snow', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'autumn_crimson', options: ['autumn_crimson', 'arctic_frost', 'summer_moss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.25, step: 0.05 },
        canopyTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasSnowAndCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Tundra Shrub', values: { season: 'autumn_crimson', accentColor: '', foliageSpread: 1.0, canopyTiers: 3, hasSnowAndCrystals: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sparse Frost Scrub', values: { season: 'arctic_frost', accentColor: '', foliageSpread: 0.8, canopyTiers: 2, hasSnowAndCrystals: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Lush Arctic Thicket', values: { season: 'autumn_crimson', accentColor: '', foliageSpread: 1.22, canopyTiers: 4, hasSnowAndCrystals: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Aurora Crystal Shrub', values: { season: 'arctic_frost', accentColor: '#00E5FF', foliageSpread: 1.05, canopyTiers: 3, hasSnowAndCrystals: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Summer Moss Cushion', values: { season: 'summer_moss', accentColor: '#FF9E2C', foliageSpread: 1.15, canopyTiers: 4, hasSnowAndCrystals: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['arctic_frost_boulder', 'tundra_lichen_patch', 'frozen_pine_sapling', 'arctic_inukshuk_cairn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeSmoothBlob,
        makeImplicitBlob, makeTaperedTube, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['autumn_crimson', 'arctic_frost', 'summer_moss'], 'autumn_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.78, 1.25, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 2, 4, 3);
    const hasSnowAndCrystals = options.hasSnowAndCrystals !== undefined ? Boolean(options.hasSnowAndCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ season, accentColor, foliageSpread, canopyTiers, hasSnowAndCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway: season, season
    });

    const PALETTES = {
        autumn_crimson: {
            soil: '#5E554B', rock: '#757E8A', bark: '#5C4030',
            foliage: '#B84238', foliageHi: '#D97B34', lichen: '#8DA365',
            snow: '#EEF5FB', berry: '#382B4A', glow: '#66E8FF'
        },
        arctic_frost: {
            soil: '#5C656E', rock: '#6D7A87', bark: '#4E3B31',
            foliage: '#3D6E68', foliageHi: '#5B9188', lichen: '#96B29E',
            snow: '#F2F8FD', berry: '#C93B4B', glow: '#00E5FF'
        },
        summer_moss: {
            soil: '#5B5142', rock: '#7A828E', bark: '#694A32',
            foliage: '#4C7D46', foliageHi: '#7FA64B', lichen: '#B4BA59',
            snow: '#EAF2F8', berry: '#E88B28', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[season] || PALETTES.autumn_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rMoundVal = 0.44 * foliageSpread * S;
    const moundHVal = 0.16 * S;
    const shrubHVal = (0.34 + canopyTiers * 0.085) * S;

    const L = strictLayout({
        S,
        spread: foliageSpread,
        canopyTiers,
        rMound: rMoundVal,
        moundH: moundHVal,
        moundTopY: moundHVal * 1.48,
        shrubH: shrubHVal,
        rStemBase: 0.036 * S,
        rCanopyBase: 0.175 * foliageSpread * S,
        rBerry: 0.022 * S,
        canopyTopY: moundHVal * 1.35 + shrubHVal + 0.14 * S
    });

    const matSoil = makeMat('mat_shrub_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.01,
        aoMode: 'cool', aoBottom: 0.56, aoTop: 1.0, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRock = makeMat('mat_shrub_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.03, microKind: 'stone',
        aoMode: 'cool', aoBottom: 0.58, aoTop: 1.0, weathering: 'subtle'
    });
    const matBark = makeMat('mat_shrub_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark',
        aoMode: 'warm', aoBottom: 0.54, aoTop: 1.0
    });
    const matFoliage = makeMat('mat_shrub_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.66, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.62, aoTop: 1.05
    });
    const matFoliageHi = makeMat('mat_shrub_foliage_hi', 'secondary_trim', {
        color: pal.foliageHi, roughness: 0.58, metalness: 0.03,
        aoMode: 'warm', aoBottom: 0.68, aoTop: 1.06
    });
    const matLichen = makeMat('mat_shrub_lichen', 'cloth_accent', {
        color: pal.lichen, roughness: 0.78, metalness: 0.01,
        aoMode: 'cool', aoBottom: 0.66, aoTop: 1.04
    });
    const matSnow = makeMat('mat_shrub_snow', 'secondary_trim', {
        color: pal.snow, roughness: 0.44, metalness: 0.04,
        aoMode: 'cool', aoBottom: 0.78, aoTop: 1.06
    });
    const matBerry = makeMat('mat_shrub_berry', 'organic_skin', {
        color: pal.berry, roughness: 0.14, metalness: 0.12, hdrClearcoat: 0.55,
        aoMode: 'warm', aoBottom: 0.72, aoTop: 1.08
    });
    const matCrystal = makeMat('mat_shrub_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.autumn_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shrub_soil) matByName.mat_shrub_soil.color.set(p.soil);
        if (matByName.mat_shrub_rock) matByName.mat_shrub_rock.color.set(p.rock);
        if (matByName.mat_shrub_bark) matByName.mat_shrub_bark.color.set(p.bark);
        if (matByName.mat_shrub_foliage) matByName.mat_shrub_foliage.color.set(p.foliage);
        if (matByName.mat_shrub_foliage_hi) matByName.mat_shrub_foliage_hi.color.set(p.foliageHi);
        if (matByName.mat_shrub_lichen) matByName.mat_shrub_lichen.color.set(p.lichen);
        if (matByName.mat_shrub_snow) matByName.mat_shrub_snow.color.set(p.snow);
        if (matByName.mat_shrub_berry) matByName.mat_shrub_berry.color.set(p.berry);
        if (matByName.mat_shrub_crystal) {
            matByName.mat_shrub_crystal.color.set(g);
            setDayEmissive(matByName.mat_shrub_crystal, g, 0.18);
            setNightEmissive(matByName.mat_shrub_crystal, g, 1.35);
        }
    });

    // 1. Permafrost turf mound (ground contact base)
    const moundGeo = makeSmoothBlob(L.rMound, {
        wSeg: 14, hSeg: 10, amp: 0.065, freq: 2.3,
        scaleX: 1.18, scaleY: L.moundH / L.rMound, scaleZ: 1.08, seed: 11
    });
    const mound = markNamedPart(makeMesh('shrub_permafrost_mound', moundGeo, matSoil));
    mound.position.set(0, L.moundH * 0.92, 0);
    animGroup.add(mound);

    // 2. Asymmetric frost-heaved hero granite outcrop (windward -X / -Z flank)
    const heroRockRaw = makeImplicitBlob([
        { op: 'add', pos: [0, 0, 0], r: 0.135 * S, k: 0.06 },
        { op: 'add', pos: [-0.075 * S, -0.02 * S, 0.045 * S], r: 0.105 * S, k: 0.06 },
        { op: 'add', pos: [0.055 * S, 0.045 * S, -0.04 * S], r: 0.095 * S, k: 0.05 },
        { op: 'sub', pos: [0.07 * S, 0.095 * S, 0.06 * S], r: 0.055 * S, k: 0.04 }
    ], { resolution: 18, blend: 0.05, noiseAmp: 0.015, seed: 23 });
    const heroRockGeo = bakeConvexEdgeHighlight(makeFaceted(heroRockRaw), 0.12, 0.25);
    const heroBoulder = markNamedPart(makeMesh('shrub_hero_boulder', heroRockGeo, matRock));
    heroBoulder.position.set(-L.rMound * 0.44, L.moundH * 1.18, -L.rMound * 0.28);
    heroBoulder.rotation.set(0.08, 0.42, -0.10);
    animGroup.add(heroBoulder);

    // 3. Flanking frost-heaved cobbles (non-overlapping footprints around mound perimeter)
    const cobbleSpecs = [
        [1, L.rMound * 0.56, L.moundH * 0.96, L.rMound * 0.34, 0.085 * S, 1.25, 0.72, 1.0, 31],
        [2, -L.rMound * 0.52, L.moundH * 0.92, L.rMound * 0.46, 0.072 * S, 1.12, 0.68, 1.15, 37],
        [3, L.rMound * 0.36, L.moundH * 0.98, -L.rMound * 0.54, 0.092 * S, 1.18, 0.76, 0.95, 43]
    ];
    for (const [ci, cx, cy, cz, rC, sx, sy, sz, cSeed] of cobbleSpecs) {
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rC, {
            wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.1, scaleX: sx, scaleY: sy, scaleZ: sz, seed: cSeed
        })), 0.10, 0.28);
        const cobble = makeMesh(`shrub_cobble_${ci}`, cGeo, matRock);
        cobble.position.set(cx, cy, cz);
        cobble.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        animGroup.add(cobble);
    }

    // 4. Flared gnarled root crown embedded in the permafrost mound
    const rootCrown = markNamedPart(makeMesh('shrub_root_crown', makeSmoothBlob(0.095 * S, {
        wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.6, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15, seed: 51
    }), matBark));
    rootCrown.position.set(0.03 * S, L.moundTopY - 0.01 * S, 0.02 * S);
    animGroup.add(rootCrown);

    // 5. Gnarled wind-swept prostrate woody stems & forked twigs
    const stemAnchorY = L.moundTopY - 0.03 * S;
    const stemDefs = [
        {
            name: 'shrub_stem_main',
            pts: [
                [0.02 * S, stemAnchorY, 0.01 * S],
                [0.08 * S, stemAnchorY + 0.14 * S, 0.05 * S],
                [0.14 * S, stemAnchorY + L.shrubH * 0.62, 0.08 * S],
                [0.18 * S, stemAnchorY + L.shrubH * 0.92, 0.10 * S]
            ],
            radii: [L.rStemBase * 1.15, L.rStemBase * 0.90, L.rStemBase * 0.65, L.rStemBase * 0.38]
        },
        {
            name: 'shrub_stem_east',
            pts: [
                [0.04 * S, stemAnchorY, 0.02 * S],
                [0.18 * L.spread * S, stemAnchorY + 0.08 * S, -0.02 * S],
                [0.32 * L.spread * S, stemAnchorY + 0.19 * S, -0.06 * S],
                [0.39 * L.spread * S, stemAnchorY + 0.27 * S, -0.08 * S]
            ],
            radii: [L.rStemBase, L.rStemBase * 0.78, L.rStemBase * 0.54, L.rStemBase * 0.30]
        },
        {
            name: 'shrub_stem_front',
            pts: [
                [0.01 * S, stemAnchorY, 0.04 * S],
                [-0.04 * S, stemAnchorY + 0.09 * S, 0.18 * L.spread * S],
                [-0.08 * S, stemAnchorY + 0.18 * S, 0.30 * L.spread * S],
                [-0.09 * S, stemAnchorY + 0.25 * S, 0.36 * L.spread * S]
            ],
            radii: [L.rStemBase * 0.96, L.rStemBase * 0.74, L.rStemBase * 0.50, L.rStemBase * 0.28]
        },
        {
            name: 'shrub_stem_back',
            pts: [
                [0.01 * S, stemAnchorY, -0.03 * S],
                [0.05 * S, stemAnchorY + 0.11 * S, -0.17 * L.spread * S],
                [0.09 * S, stemAnchorY + 0.22 * S, -0.29 * L.spread * S],
                [0.12 * S, stemAnchorY + 0.30 * S, -0.34 * L.spread * S]
            ],
            radii: [L.rStemBase * 0.92, L.rStemBase * 0.70, L.rStemBase * 0.48, L.rStemBase * 0.28]
        },
        {
            name: 'shrub_stem_west',
            pts: [
                [-0.02 * S, stemAnchorY, 0.02 * S],
                [-0.14 * L.spread * S, stemAnchorY + 0.12 * S, 0.06 * S],
                [-0.24 * L.spread * S, stemAnchorY + 0.24 * S, 0.09 * S],
                [-0.30 * L.spread * S, stemAnchorY + 0.33 * S, 0.10 * S]
            ],
            radii: [L.rStemBase * 0.90, L.rStemBase * 0.68, L.rStemBase * 0.46, L.rStemBase * 0.26]
        }
    ];
    for (const st of stemDefs) {
        const stGeo = makeTaperedTube(st.pts, st.radii, 10, 7, { capEnds: true });
        const stMesh = markNamedPart(makeMesh(st.name, stGeo, matBark));
        animGroup.add(stMesh);
    }

    // Secondary forked twigs scaled by canopyTiers
    const twigSpecs = [
        [1, [0.09 * S, stemAnchorY + 0.16 * S, 0.05 * S], [0.22 * L.spread * S, stemAnchorY + 0.30 * S, 0.18 * L.spread * S]],
        [2, [-0.14 * L.spread * S, stemAnchorY + 0.14 * S, 0.06 * S], [-0.22 * L.spread * S, stemAnchorY + 0.28 * S, -0.12 * L.spread * S]],
        [3, [0.06 * S, stemAnchorY + 0.19 * S, -0.16 * L.spread * S], [-0.08 * L.spread * S, stemAnchorY + 0.34 * S, -0.26 * L.spread * S]],
        [4, [0.14 * S, stemAnchorY + L.shrubH * 0.58, 0.08 * S], [0.02 * S, stemAnchorY + L.shrubH * 0.88, -0.06 * S]]
    ];
    for (let ti = 0; ti < Math.min(canopyTiers, twigSpecs.length); ti++) {
        const [idNum, p0, p2] = twigSpecs[ti];
        const p1 = [
            (p0[0] + p2[0]) * 0.5 + (rand() - 0.5) * 0.04 * S,
            (p0[1] + p2[1]) * 0.5 + 0.03 * S,
            (p0[2] + p2[2]) * 0.5 + (rand() - 0.5) * 0.04 * S
        ];
        const twigGeo = makeTaperedTube([p0, p1, p2], [L.rStemBase * 0.52, L.rStemBase * 0.36, L.rStemBase * 0.22], 7, 6, { capEnds: true });
        animGroup.add(makeMesh(`shrub_twig_${idNum}`, twigGeo, matBark));
    }

    // 6. Layered cloud-puff vinyl foliage cushions (primary silhouette, 4-view richness)
    const canopyClusters = [
        // Tier 1 (low wind-hugging skirt)
        { tier: 1, pos: [0.34 * L.spread * S, stemAnchorY + 0.27 * S, -0.07 * S], r: L.rCanopyBase * 0.96, sx: 1.24, sy: 0.72, sz: 1.12, hi: false, seed: 61 },
        { tier: 1, pos: [-0.09 * S, stemAnchorY + 0.25 * S, 0.33 * L.spread * S], r: L.rCanopyBase * 0.92, sx: 1.20, sy: 0.70, sz: 1.08, hi: false, seed: 67 },
        { tier: 1, pos: [0.11 * S, stemAnchorY + 0.29 * S, -0.31 * L.spread * S], r: L.rCanopyBase * 0.94, sx: 1.18, sy: 0.74, sz: 1.12, hi: false, seed: 71 },
        // Tier 2 (mid-body lush puffs)
        { tier: 2, pos: [-0.27 * L.spread * S, stemAnchorY + 0.33 * S, 0.09 * S], r: L.rCanopyBase * 0.98, sx: 1.16, sy: 0.78, sz: 1.14, hi: true, seed: 73 },
        { tier: 2, pos: [0.21 * L.spread * S, stemAnchorY + 0.35 * S, 0.19 * L.spread * S], r: L.rCanopyBase * 0.88, sx: 1.15, sy: 0.76, sz: 1.10, hi: true, seed: 79 },
        // Tier 3 (hero wind-swept crown)
        { tier: 3, pos: [0.14 * S, stemAnchorY + L.shrubH * 0.86, 0.08 * S], r: L.rCanopyBase * 1.04, sx: 1.22, sy: 0.80, sz: 1.15, hi: true, seed: 83 },
        { tier: 3, pos: [-0.07 * S, stemAnchorY + L.shrubH * 0.74, -0.16 * L.spread * S], r: L.rCanopyBase * 0.86, sx: 1.14, sy: 0.74, sz: 1.12, hi: false, seed: 89 },
        // Tier 4 (grand thicket summit & leeward plumes)
        { tier: 4, pos: [0.02 * S, stemAnchorY + L.shrubH * 0.98, -0.03 * S], r: L.rCanopyBase * 0.90, sx: 1.18, sy: 0.78, sz: 1.14, hi: true, seed: 97 },
        { tier: 4, pos: [-0.20 * L.spread * S, stemAnchorY + 0.30 * S, -0.14 * L.spread * S], r: L.rCanopyBase * 0.80, sx: 1.12, sy: 0.72, sz: 1.10, hi: false, seed: 101 }
    ];

    const activeCanopies = [];
    for (let i = 0; i < canopyClusters.length; i++) {
        const c = canopyClusters[i];
        if (c.tier > canopyTiers) continue;
        const cGeo = makeSmoothBlob(c.r, {
            wSeg: 12, hSeg: 9, amp: 0.11, freq: 2.5,
            scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz, seed: c.seed
        });
        const puff = markNamedPart(makeMesh(`shrub_canopy_${i + 1}`, cGeo, c.hi ? matFoliageHi : matFoliage));
        puff.position.set(c.pos[0], c.pos[1], c.pos[2]);
        puff.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI * 2, (rand() - 0.5) * 0.10);
        animGroup.add(puff);
        activeCanopies.push(c);
    }

    // 7. Ground-hugging arctic lichen & reindeer-moss cushions (embedded cleanly on mound/boulder)
    const lichenSpecs = [
        [1, -L.rMound * 0.34, L.moundH * 1.48, -L.rMound * 0.18, 0.068 * S, 1.3, 0.48, 1.1, 107],
        [2, L.rMound * 0.42, L.moundH * 1.34, 0.18 * S, 0.062 * S, 1.25, 0.44, 1.15, 109],
        [3, -0.05 * S, L.moundH * 1.42, -L.rMound * 0.44, 0.065 * S, 1.20, 0.46, 1.12, 113],
        [4, -L.rMound * 0.32, L.moundH * 1.30, L.rMound * 0.38, 0.058 * S, 1.22, 0.42, 1.08, 127]
    ];
    for (const [li, lx, ly, lz, rL, sx, sy, sz, lSeed] of lichenSpecs) {
        const lGeo = makeSmoothBlob(rL, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: lSeed });
        const lic = makeMesh(`shrub_lichen_${li}`, lGeo, matLichen);
        lic.position.set(lx, ly, lz);
        animGroup.add(lic);
    }

    // 8. Glossy arctic berries tucked onto canopy cushions (high-contrast specular focal accents)
    let berryIdx = 0;
    for (let ci = 0; ci < activeCanopies.length; ci++) {
        const c = activeCanopies[ci];
        const countOnPuff = ci < 4 ? 2 : 1;
        for (let b = 0; b < countOnPuff; b++) {
            berryIdx++;
            const ang = ci * 1.9 + b * 2.4 + 0.4;
            const dist = c.r * 0.74;
            const bx = c.pos[0] + Math.cos(ang) * dist * c.sx * 0.72;
            const by = c.pos[1] + c.r * c.sy * (0.42 + (b % 2) * 0.24);
            const bz = c.pos[2] + Math.sin(ang) * dist * c.sz * 0.72;
            const bGeo = makeSmoothBlob(L.rBerry * (0.90 + (berryIdx % 3) * 0.10), { wSeg: 8, hSeg: 6, amp: 0.04, seed: 140 + berryIdx });
            const berry = makeMesh(`shrub_berry_${berryIdx}`, bGeo, matBerry);
            berry.position.set(bx, by, bz);
            animGroup.add(berry);
        }
    }

    // 9. Optional snow pillows, frost crown caps & glowing arctic ice crystals
    if (hasSnowAndCrystals) {
        // Wind-banked snowdrift cushion hugging the hero boulder
        const driftGeo = makeSmoothBlob(0.145 * S, {
            wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2,
            scaleX: 1.45, scaleY: 0.46, scaleZ: 1.15, seed: 163
        });
        const drift = markNamedPart(makeMesh('shrub_snow_drift', driftGeo, matSnow));
        drift.position.set(-L.rMound * 0.50, L.moundH * 1.24, -L.rMound * 0.05);
        drift.rotation.y = 0.35;
        animGroup.add(drift);

        // Snow caps resting cleanly on top of the highest canopy cushions
        const topPuffs = activeCanopies.slice(-Math.min(3, activeCanopies.length));
        for (let si = 0; si < topPuffs.length; si++) {
            const tp = topPuffs[si];
            const capGeo = makeSmoothBlob(tp.r * 0.68, {
                wSeg: 10, hSeg: 7, amp: 0.09, freq: 2.4,
                scaleX: tp.sx * 0.96, scaleY: 0.36, scaleZ: tp.sz * 0.92, seed: 170 + si
            });
            const snowCap = makeMesh(`shrub_snow_cap_${si + 1}`, capGeo, matSnow);
            snowCap.position.set(tp.pos[0] - 0.015 * S, tp.pos[1] + tp.r * tp.sy * 0.76, tp.pos[2] - 0.01 * S);
            snowCap.rotation.set(0.06, si * 1.1, -0.08);
            animGroup.add(snowCap);
        }

        // Localized frost-crystal cluster nestled beside the hero boulder (<= 5% surface area)
        const crystalSpecs = [
            [1, -L.rMound * 0.24, L.moundH * 1.32, -L.rMound * 0.36, 0.030 * S, 0.14 * S, 0.14, 0.20, -0.18],
            [2, -L.rMound * 0.18, L.moundH * 1.30, -L.rMound * 0.32, 0.022 * S, 0.10 * S, -0.18, 0.85, 0.24],
            [3, -L.rMound * 0.28, L.moundH * 1.30, -L.rMound * 0.29, 0.018 * S, 0.08 * S, 0.22, -0.45, 0.16]
        ];
        for (const [ki, kx, ky, kz, rK, hK, rx, ry, rz] of crystalSpecs) {
            const kLathe = makeLatheProfile([
                [0, 0],
                [rK * 0.82, 0],
                [rK, hK * 0.68],
                [rK * 0.35, hK * 0.90],
                [0, hK]
            ], 6);
            const kGeo = bakeConvexEdgeHighlight(makeFaceted(kLathe), 0.16, 0.20);
            const crystal = markNamedPart(makeMesh(`shrub_frost_crystal_${ki}`, kGeo, matCrystal));
            crystal.position.set(kx, ky, kz);
            crystal.rotation.set(rx, ry, rz);
            animGroup.add(crystal);
        }
    }

    addSocket('front_entry', animGroup, [0, L.moundH * 0.6, L.rMound * 1.15], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0.06 * S, L.canopyTopY, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_tundra_shrub_main', type: 'box', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(heroBoulder, { name: 'col_tundra_hero_boulder', type: 'sphere', parentNode: animGroup, layer: 'terrain' });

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