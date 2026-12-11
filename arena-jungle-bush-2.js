// Asset: arena_jungle_bush | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-chibi MOBA/arena stealth jungle bush with layered foliage puffs, broad tropical fronds,
// gnarled roots, mossy arena rune boundary stone, exotic blossoms, and bioluminescent spore buds.

export const meta = {
    id: 'arena_jungle_bush',
    name: 'Arena Jungle Bush',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['stealth_cover', 'foliage_cluster', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['bush', 'jungle', 'arena', 'moba', 'foliage', 'tropical', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_jungle', options: ['emerald_jungle', 'autumn_canopy', 'twilight_biolum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        canopyTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasRuinsAndBlossoms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Arena Brush',
            values: { colorway: 'emerald_jungle', accentColor: '', foliageSpread: 1.0, canopyTiers: 2, hasRuinsAndBlossoms: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sprout Shrub',
            values: { colorway: 'emerald_jungle', accentColor: '', foliageSpread: 0.8, canopyTiers: 1, hasRuinsAndBlossoms: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Overgrown Ancient Thicket',
            values: { colorway: 'autumn_canopy', accentColor: '', foliageSpread: 1.25, canopyTiers: 3, hasRuinsAndBlossoms: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Bioluminescent Night Brush',
            values: { colorway: 'twilight_biolum', accentColor: '#00E5FF', foliageSpread: 1.05, canopyTiers: 2, hasRuinsAndBlossoms: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Wild Canopy',
            values: { colorway: 'autumn_canopy', accentColor: '#FF9E2C', foliageSpread: 1.15, canopyTiers: 3, hasRuinsAndBlossoms: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['arena_jungle_totem', 'arena_healing_shrine', 'tropical_monstera_rock', 'jungle_lane_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob, makeImplicitBlob,
        makeFaceted, makeTaperedTube, makeCurvedPatch, makeLatheProfile, makeGroundFoliageClump,
        makeFoliageAlphaTexture, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountOnBounds, drawCivilizationMotif, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_jungle', 'autumn_canopy', 'twilight_biolum'], 'emerald_jungle');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.25, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 1, 3, 2);
    const hasRuinsAndBlossoms = options.hasRuinsAndBlossoms !== undefined ? Boolean(options.hasRuinsAndBlossoms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, foliageSpread, canopyTiers, hasRuinsAndBlossoms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_jungle: {
            soil: '#5E4633', stone: '#78828A', stoneDark: '#4D555C', bark: '#6E4726',
            leafDeep: '#2A6D3C', leafBright: '#4FA845', frond: '#3B8F44',
            blossom: '#FF6B7A', berry: '#FF9E2C', glow: '#5CFFB8'
        },
        autumn_canopy: {
            soil: '#5B402D', stone: '#7D7972', stoneDark: '#524E48', bark: '#633C20',
            leafDeep: '#8F4624', leafBright: '#D47B2B', frond: '#B35B24',
            blossom: '#FFD15C', berry: '#D93B3B', glow: '#FF9E2C'
        },
        twilight_biolum: {
            soil: '#3D3B4D', stone: '#626A7E', stoneDark: '#3B4254', bark: '#4B3E52',
            leafDeep: '#1E5459', leafBright: '#2D8C7F', frond: '#24736E',
            blossom: '#E066FF', berry: '#5EEBFF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_jungle;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spread: foliageSpread,
        canopyTiers,
        moundRx: 0.96 * foliageSpread * S,
        moundH: 0.24 * S,
        moundRz: 0.88 * foliageSpread * S,
        basePuffY: 0.48 * S,
        midPuffY: 0.80 * S,
        topPuffY: 1.06 * S,
        bushH: (0.92 + canopyTiers * 0.20) * S,
        ruinX: 0.56 * foliageSpread * S,
        ruinZ: 0.54 * foliageSpread * S,
        ruinW: 0.44 * S,
        ruinH: 0.54 * S,
        ruinD: 0.26 * S
    });

    const matSoil = makeMat('mat_bush_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_bush_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matBark = makeMat('mat_bush_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.80, metalness: 0.02, microKind: 'bark'
    });
    const matLeafDeep = makeMat('mat_bush_leaf_deep', 'primary_surface', {
        color: pal.leafDeep, roughness: 0.66, metalness: 0.02, aoMode: 'warm', aoBottom: 0.58
    });
    const matLeafBright = makeMat('mat_bush_leaf_bright', 'primary_surface', {
        color: pal.leafBright, roughness: 0.54, metalness: 0.03, aoMode: 'warm', aoBottom: 0.66
    });
    const matFrond = makeMat('mat_bush_frond', 'secondary_trim', {
        color: pal.frond, roughness: 0.46, metalness: 0.04, aoMode: 'warm', aoBottom: 0.62
    });
    const matBlossom = makeMat('mat_bush_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.40, metalness: 0.03
    });
    const matBerry = makeMat('mat_bush_berry', 'organic_skin', {
        color: pal.berry, roughness: 0.14, metalness: 0.08, clearcoat: 0.45, clearcoatRoughness: 0.16
    });
    const matSporeGlow = makeMat('mat_bush_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matSporeGlow, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.25] });

    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, seed: 31, baseColor: pal.leafDeep, tipColor: pal.leafBright });
    const matFernCard = makeMat('mat_bush_fern_card', 'secondary_trim', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, roughness: 0.72, metalness: 0.02,
        side: THREE.DoubleSide, aoBottom: 0.48
    });

    const runeDecalMat = makeCanvasDecal('mat_arena_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.stoneDark, primaryColor: glowHex, accentColor: pal.leafBright
        });
    }, {
        width: 512, height: 512, roughness: 0.36, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_jungle;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bush_soil) matByName.mat_bush_soil.color.set(p.soil);
        if (matByName.mat_bush_stone) matByName.mat_bush_stone.color.set(p.stone);
        if (matByName.mat_bush_bark) matByName.mat_bush_bark.color.set(p.bark);
        if (matByName.mat_bush_leaf_deep) matByName.mat_bush_leaf_deep.color.set(p.leafDeep);
        if (matByName.mat_bush_leaf_bright) matByName.mat_bush_leaf_bright.color.set(p.leafBright);
        if (matByName.mat_bush_frond) matByName.mat_bush_frond.color.set(p.frond);
        if (matByName.mat_bush_blossom) matByName.mat_bush_blossom.color.set(p.blossom);
        if (matByName.mat_bush_berry) matByName.mat_bush_berry.color.set(p.berry);
        if (matByName.mat_bush_spore_glow) {
            matByName.mat_bush_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_bush_spore_glow, g, 0.24);
            setNightEmissive(matByName.mat_bush_spore_glow, g, 1.45);
        }
        if (matByName.mat_arena_rune_decal) {
            setDayEmissive(matByName.mat_arena_rune_decal, g, 0.15);
            setNightEmissive(matByName.mat_arena_rune_decal, g, 1.25);
        }
    });

    // 1. Primary Earth Mound & Chiseled Mossy Arena Rocks (Grounded at y >= 0)
    const moundGroup = [];
    const moundGeo = makeSmoothBlob(1.0, {
        wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.2,
        scaleX: L.moundRx, scaleY: L.moundH, scaleZ: L.moundRz, seed: 11
    });
    const earthMound = markNamedPart(makeMesh('bush_earth_mound', moundGeo, matSoil));
    earthMound.position.set(0, L.moundH * 0.62, 0);
    animGroup.add(earthMound);
    moundGroup.push(earthMound);

    const heroRockRaw = makeImplicitBlob([
        { op: 'add', pos: [0, 0.16 * S, 0], r: 0.26 * S },
        { op: 'add', pos: [0.16 * S, 0.12 * S, 0.06 * S], r: 0.20 * S },
        { op: 'add', pos: [-0.14 * S, 0.13 * S, -0.05 * S], r: 0.19 * S },
        { op: 'sub', pos: [0.06 * S, 0.30 * S, 0.18 * S], r: 0.12 * S }
    ], { resolution: 16, blend: 0.12, noiseAmp: 0.022, seed: 19 });
    const heroRockGeo = bakeConvexEdgeHighlight(makeFaceted(heroRockRaw), 0.14);
    const heroRockRear = markNamedPart(makeMesh('bush_boulder_rear', heroRockGeo, matStone));
    heroRockRear.position.set(-0.42 * L.spread * S, 0.02 * S, -0.46 * L.spread * S);
    heroRockRear.rotation.set(0.04, 0.65, -0.03);
    animGroup.add(heroRockRear);
    moundGroup.push(heroRockRear);

    const sideStoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.20 * S, {
        wSeg: 9, hSeg: 7, amp: 0.14, freq: 2.4, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: 23
    })), 0.12);
    const sideRockPlacements = [
        ['bush_rock_front_l', -0.58 * L.spread * S, 0.11 * S, 0.44 * L.spread * S, 0.42, 1.0],
        ['bush_rock_back_r', 0.56 * L.spread * S, 0.12 * S, -0.42 * L.spread * S, -0.85, 1.12],
        ['bush_pebble_front', -0.14 * L.spread * S, 0.08 * S, 0.72 * L.spread * S, 1.15, 0.62]
    ];
    for (const [rName, rx, ry, rz, ryRot, rScale] of sideRockPlacements) {
        const rock = makeMesh(rName, sideStoneGeo, matStone);
        rock.position.set(rx, ry, rz);
        rock.rotation.set((rand() - 0.5) * 0.08, ryRot, (rand() - 0.5) * 0.08);
        rock.scale.setScalar(rScale);
        animGroup.add(rock);
        moundGroup.push(rock);
    }
    sideStoneGeo.dispose();

    // 2. Gnarled Woody Core Stems & Creeping Roots
    const rootDefs = [
        {
            name: 'bush_root_front_l',
            pts: [[-0.08 * S, 0.36 * S, 0.06 * S], [-0.26 * L.spread * S, 0.24 * S, 0.26 * L.spread * S], [-0.48 * L.spread * S, 0.13 * S, 0.48 * L.spread * S], [-0.66 * L.spread * S, 0.04 * S, 0.58 * L.spread * S]],
            radii: [0.095 * S, 0.072 * S, 0.052 * S, 0.028 * S]
        },
        {
            name: 'bush_root_rear_l',
            pts: [[-0.06 * S, 0.42 * S, -0.08 * S], [-0.24 * L.spread * S, 0.30 * S, -0.26 * L.spread * S], [-0.42 * L.spread * S, 0.22 * S, -0.46 * L.spread * S], [-0.56 * L.spread * S, 0.05 * S, -0.60 * L.spread * S]],
            radii: [0.090 * S, 0.068 * S, 0.050 * S, 0.026 * S]
        },
        {
            name: 'bush_root_side_r',
            pts: [[0.10 * S, 0.38 * S, -0.02 * S], [0.32 * L.spread * S, 0.24 * S, -0.14 * L.spread * S], [0.56 * L.spread * S, 0.14 * S, -0.26 * L.spread * S], [0.74 * L.spread * S, 0.04 * S, -0.32 * L.spread * S]],
            radii: [0.088 * S, 0.064 * S, 0.044 * S, 0.024 * S]
        },
        {
            name: 'bush_root_front_r',
            pts: [[0.08 * S, 0.34 * S, 0.10 * S], [0.22 * L.spread * S, 0.22 * S, 0.30 * L.spread * S], [0.38 * L.spread * S, 0.13 * S, 0.46 * L.spread * S], [0.46 * L.spread * S, 0.04 * S, 0.54 * L.spread * S]],
            radii: [0.080 * S, 0.058 * S, 0.040 * S, 0.022 * S]
        }
    ];
    for (const rd of rootDefs) {
        const rootGeo = makeTaperedTube(rd.pts, rd.radii, 10, 7, { capEnds: true });
        const rootMesh = markNamedPart(makeMesh(rd.name, rootGeo, matBark));
        animGroup.add(rootMesh);
    }

    // 3. Layered Cloud-Puff Vinyl Canopy (Big-Medium-Small Asymmetrical Silhouette)
    const canopyNodes = [];
    const basePuffs = [
        { name: 'bush_puff_core', x: -0.06 * L.spread * S, y: L.basePuffY + 0.08 * S, z: -0.04 * L.spread * S, r: 0.50 * S, sx: 1.24 * L.spread, sy: 0.92, sz: 1.18 * L.spread, mat: matLeafDeep, seed: 41 },
        { name: 'bush_puff_front_l', x: -0.40 * L.spread * S, y: L.basePuffY - 0.04 * S, z: 0.26 * L.spread * S, r: 0.38 * S, sx: 1.18, sy: 0.86, sz: 1.12, mat: matLeafBright, seed: 43 },
        { name: 'bush_puff_front_r', x: 0.32 * L.spread * S, y: L.basePuffY - 0.06 * S, z: 0.22 * L.spread * S, r: 0.36 * S, sx: 1.14, sy: 0.84, sz: 1.10, mat: matLeafDeep, seed: 47 },
        { name: 'bush_puff_back_l', x: -0.34 * L.spread * S, y: L.basePuffY + 0.02 * S, z: -0.32 * L.spread * S, r: 0.40 * S, sx: 1.18, sy: 0.90, sz: 1.14, mat: matLeafDeep, seed: 53 },
        { name: 'bush_puff_back_r', x: 0.38 * L.spread * S, y: L.basePuffY, z: -0.28 * L.spread * S, r: 0.38 * S, sx: 1.20, sy: 0.88, sz: 1.15, mat: matLeafBright, seed: 59 }
    ];
    for (const pf of basePuffs) {
        const g = makeSmoothBlob(pf.r, { wSeg: 12, hSeg: 9, amp: 0.13, freq: 2.6, scaleX: pf.sx, scaleY: pf.sy, scaleZ: pf.sz, seed: pf.seed });
        const m = markNamedPart(makeMesh(pf.name, g, pf.mat));
        m.position.set(pf.x, pf.y, pf.z);
        m.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        animGroup.add(m);
        canopyNodes.push(m);
    }

    if (L.canopyTiers >= 2) {
        const midPuffs = [
            { name: 'bush_puff_mid_l', x: -0.22 * L.spread * S, y: L.midPuffY, z: 0.08 * L.spread * S, r: 0.39 * S, sx: 1.18, sy: 0.88, sz: 1.12, mat: matLeafBright, seed: 61 },
            { name: 'bush_puff_mid_r', x: 0.24 * L.spread * S, y: L.midPuffY - 0.04 * S, z: -0.10 * L.spread * S, r: 0.35 * S, sx: 1.14, sy: 0.86, sz: 1.10, mat: matLeafDeep, seed: 67 }
        ];
        for (const pf of midPuffs) {
            const g = makeSmoothBlob(pf.r, { wSeg: 12, hSeg: 9, amp: 0.14, freq: 2.7, scaleX: pf.sx, scaleY: pf.sy, scaleZ: pf.sz, seed: pf.seed });
            const m = markNamedPart(makeMesh(pf.name, g, pf.mat));
            m.position.set(pf.x, pf.y, pf.z);
            animGroup.add(m);
            canopyNodes.push(m);
        }
    }

    if (L.canopyTiers >= 3) {
        const crownGeo = makeSmoothBlob(0.36 * S, {
            wSeg: 12, hSeg: 9, amp: 0.15, freq: 2.8, scaleX: 1.16, scaleY: 0.86, scaleZ: 1.12, seed: 73
        });
        const crownPuff = markNamedPart(makeMesh('bush_puff_crown_peak', crownGeo, matLeafBright));
        crownPuff.position.set(-0.08 * L.spread * S, L.topPuffY, -0.02 * L.spread * S);
        animGroup.add(crownPuff);
        canopyNodes.push(crownPuff);
    }

    // 4. Broad Sculpted Tropical Jungle Fronds (Radial Perimeter + Upper Crown Fan)
    const frondCount = 6 + L.canopyTiers * 2;
    const frondGeo = makeCurvedPatch(0.36 * S, 0.72 * S, 0.036 * S, 0.42, 0.78, { segX: 5, segY: 6, oval: 0.84 });
    for (let i = 0; i < frondCount; i++) {
        const ang = (i / frondCount) * Math.PI * 2 + 0.28;
        const isUpper = i % 2 === 1 && L.canopyTiers >= 2;
        const rDist = (isUpper ? 0.34 : 0.52) * L.spread * S;
        const yPos = isUpper ? (L.midPuffY + 0.06 * S) : (L.basePuffY - 0.12 * S);
        const frond = makeMesh(`bush_jungle_frond_${i + 1}`, frondGeo, i % 3 === 0 ? matLeafBright : matFrond);
        frond.position.set(Math.sin(ang) * rDist, yPos, Math.cos(ang) * rDist);
        frond.rotation.order = 'YXZ';
        frond.rotation.set(isUpper ? 0.88 : 1.12, ang, (rand() - 0.5) * 0.14);
        frond.scale.setScalar(isUpper ? 0.86 : 1.04);
        animGroup.add(frond);
        canopyNodes.push(frond);
    }
    frondGeo.dispose();

    // 5. Grounded Understory Fern Clumps
    const fernSpots = [
        ['bush_fern_front_l', -0.68 * L.spread * S, 0.04 * S, 0.22 * L.spread * S, 0.4],
        ['bush_fern_rear_r', 0.66 * L.spread * S, 0.04 * S, -0.18 * L.spread * S, 2.3],
        ['bush_fern_rear_c', -0.06 * L.spread * S, 0.04 * S, -0.70 * L.spread * S, 3.8]
    ];
    for (const [fName, fx, fy, fz, fRot] of fernSpots) {
        const fern = makeGroundFoliageClump(fName, matFernCard, { blades: 7, width: 0.36 * S, height: 0.30 * S, tiltDeg: 36 });
        fern.position.set(fx, fy, fz);
        fern.rotation.y = fRot;
        animGroup.add(fern);
    }

    // 6. Hero Asymmetric Arena Boundary Rune Stone + Tropical Blossoms & Spore Buds
    if (hasRuinsAndBlossoms) {
        const ruinStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ruinW, L.ruinH, L.ruinD, 0.045 * S, 2, 2.45, 0.86), 0.14);
        const ruinStone = markNamedPart(makeMesh('arena_boundary_stone', ruinStoneGeo, matStone));
        ruinStone.position.set(L.ruinX, L.ruinH * 0.46, L.ruinZ);
        ruinStone.rotation.set(-0.04, 0.46, -0.08);
        animGroup.add(ruinStone);
        moundGroup.push(ruinStone);

        const ruinPanel = makeMesh(
            'arena_rune_panel',
            makeRecessedPanel(0.28 * S, 0.28 * S, 0.055 * S, 0.032 * S, 0.022 * S, 0.008 * S),
            matStone
        );
        mountOnBounds(ruinPanel, ruinStone, '+z', 0.015 * S, [0, 0.02 * S, 0], animGroup);
        mountSurfaceDecal('arena_rune_decal', ruinPanel, runeDecalMat, [0.20 * S, 0.20 * S], {
            face: '+z', insideRecess: true, surfaceOffset: 0.0045, parent: animGroup
        });

        const blossomGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0.006 * S], [0.095 * S, 0.042 * S],
            [0.115 * S, 0.078 * S], [0.072 * S, 0.086 * S], [0.026 * S, 0.046 * S], [0, 0.036 * S]
        ], 10);
        const stamenGeo = makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, amp: 0.08, seed: 81 });
        const blossomSpots = [
            [-0.44 * L.spread * S, L.basePuffY + 0.18 * S, 0.44 * L.spread * S, 0.65, -0.62],
            [0.14 * L.spread * S, L.midPuffY + (L.canopyTiers >= 2 ? 0.18 * S : -0.10 * S), 0.24 * L.spread * S, 0.42, 0.35],
            [-0.36 * L.spread * S, L.basePuffY + 0.20 * S, -0.34 * L.spread * S, -0.58, -2.2],
            [0.44 * L.spread * S, L.basePuffY + 0.16 * S, -0.26 * L.spread * S, -0.52, 2.1]
        ];
        blossomSpots.forEach(([bx, by, bz, rx, ry], idx) => {
            const flower = makeMesh(`jungle_blossom_${idx + 1}`, blossomGeo, matBlossom);
            flower.position.set(bx, by, bz);
            flower.rotation.set(rx, ry, 0);
            const stamen = makeMesh(`jungle_blossom_core_${idx + 1}`, stamenGeo, matSporeGlow, false);
            stamen.position.set(bx, by + 0.035 * S, bz);
            animGroup.add(flower, stamen);
        });
        blossomGeo.dispose();
        stamenGeo.dispose();

        const berryGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.05, seed: 91 });
        const berrySpots = [
            [-0.18 * L.spread * S, L.basePuffY + 0.12 * S, 0.56 * L.spread * S],
            [-0.10 * L.spread * S, L.basePuffY + 0.08 * S, 0.60 * L.spread * S],
            [-0.22 * L.spread * S, L.basePuffY + 0.04 * S, 0.58 * L.spread * S],
            [0.26 * L.spread * S, L.basePuffY + 0.14 * S, -0.52 * L.spread * S],
            [0.34 * L.spread * S, L.basePuffY + 0.10 * S, -0.48 * L.spread * S]
        ];
        berrySpots.forEach(([px, py, pz], idx) => {
            const berry = makeMesh(`jungle_dew_berry_${idx + 1}`, berryGeo, matBerry);
            berry.position.set(px, py, pz);
            animGroup.add(berry);
        });
        berryGeo.dispose();

        const sporeGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0.01 * S], [0.022 * S, 0.06 * S],
            [0.052 * S, 0.095 * S], [0.044 * S, 0.135 * S], [0, 0.148 * S]
        ], 9);
        const sporeSpots = [
            [0.30 * L.spread * S, 0.16 * S, 0.56 * L.spread * S, 0.18],
            [-0.50 * L.spread * S, 0.15 * S, -0.18 * L.spread * S, -0.22],
            [0.10 * L.spread * S, 0.16 * S, -0.56 * L.spread * S, 0.15]
        ];
        sporeSpots.forEach(([sx, sy, sz, tilt], idx) => {
            const spore = makeMesh(`jungle_biolum_spore_${idx + 1}`, sporeGeo, matSporeGlow, false);
            spore.position.set(sx, sy, sz);
            spore.rotation.set(tilt, idx * 2.1, -tilt * 0.7);
            animGroup.add(spore);
        });
        sporeGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0.08 * S, L.moundRz + 0.10 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('bush_center', animGroup, [0, L.bushH * 0.45, 0], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.bushH + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(moundGroup, { name: 'col_bush_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(canopyNodes, { name: 'col_bush_foliage', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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