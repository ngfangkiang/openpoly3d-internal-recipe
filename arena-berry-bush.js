// Asset: arena_berry_bush | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi miniature arena cover berry bush with layered cloud-puff foliage,
// glossy berry clusters, blossoms, mossy cobble border, and optional asymmetric arena marker.

export const meta = {
    id: 'arena_berry_bush',
    name: 'Arena Berry Bush',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['arena_cover', 'harvestable_berries', 'night_glow_accents'],
    sceneTags: ['bush', 'berry', 'foliage', 'arena', 'nature', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'emerald_crimson', options: ['emerald_crimson', 'autumn_amber', 'frost_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        growthStage: { type: 'select', group: 'structure', default: 'full_bloom', options: ['sprout', 'full_bloom', 'overgrown'] },
        hasArenaMarker: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Berry Bush',
            values: { season: 'emerald_crimson', accentColor: '', foliageSpread: 1.0, growthStage: 'full_bloom', hasArenaMarker: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Arena Sprout',
            values: { season: 'emerald_crimson', accentColor: '', foliageSpread: 0.82, growthStage: 'sprout', hasArenaMarker: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Overgrown Autumn Cover',
            values: { season: 'autumn_amber', accentColor: '', foliageSpread: 1.22, growthStage: 'overgrown', hasArenaMarker: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Moonlit Frost Berries',
            values: { season: 'frost_cobalt', accentColor: '#00E5FF', foliageSpread: 1.05, growthStage: 'full_bloom', hasArenaMarker: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wild Brambled Hedge',
            values: { season: 'autumn_amber', accentColor: '#FF9E2C', foliageSpread: 1.12, growthStage: 'overgrown', hasArenaMarker: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['arena_mossy_boulder', 'arena_healing_shrine', 'arena_timber_barricade', 'arena_glow_mushroom_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['emerald_crimson', 'autumn_amber', 'frost_cobalt'], 'emerald_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.82, 1.22, 1.0);
    const growthStage = pick(options.growthStage, ['sprout', 'full_bloom', 'overgrown'], 'full_bloom');
    const hasArenaMarker = options.hasArenaMarker !== undefined ? Boolean(options.hasArenaMarker) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ season, accentColor, foliageSpread, growthStage, hasArenaMarker, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        season
    });

    const PALETTES = {
        emerald_crimson: {
            foliageBase: '#337D43',
            foliageTip: '#5CB84E',
            grassBase: '#2C6A3A',
            grassTip: '#76C957',
            berry: '#D9304F',
            glow: '#FF9E2C',
            blossom: '#FFF6E5',
            soil: '#5E4633',
            stone: '#7B848F',
            bark: '#6E4726'
        },
        autumn_amber: {
            foliageBase: '#B5522B',
            foliageTip: '#E08A34',
            grassBase: '#874D24',
            grassTip: '#D99B38',
            berry: '#9E233A',
            glow: '#FFB732',
            blossom: '#FFE9C4',
            soil: '#573F2D',
            stone: '#807C76',
            bark: '#5B3A21'
        },
        frost_cobalt: {
            foliageBase: '#2D6673',
            foliageTip: '#5AA4B0',
            grassBase: '#265461',
            grassTip: '#7CC7D1',
            berry: '#3A7AF0',
            glow: '#00E5FF',
            blossom: '#EEF5FB',
            soil: '#4B5563',
            stone: '#7D8B99',
            bark: '#524743'
        }
    };
    const pal = PALETTES[season] || PALETTES.emerald_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);
    const berryHex = resolveHex(accentColor, pal.berry);

    const stageHeightMul = growthStage === 'sprout' ? 0.78 : (growthStage === 'overgrown' ? 1.14 : 1.0);
    const L = strictLayout({
        S,
        foliageSpread,
        stageHeightMul,
        rMound: 0.62 * foliageSpread * S,
        moundH: 0.14 * S,
        bushH: 0.96 * stageHeightMul * S,
        rCrown: 0.34 * foliageSpread * S,
        rPuff: 0.25 * foliageSpread * S,
        rBerry: 0.046 * S,
        postH: 0.86 * S,
        rPost: 0.055 * S,
        crownTopY: (0.14 + 0.86 * stageHeightMul) * S
    });

    const matSoil = makeMat('mat_bush_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.01, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_bush_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matBark = makeMat('mat_bush_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
    });
    const matFoliageBase = makeMat('mat_bush_foliage_base', 'primary_surface', {
        color: pal.foliageBase, roughness: 0.68, metalness: 0.02, aoMode: 'warm', aoBottom: 0.62, aoTop: 1.04
    });
    const matFoliageTip = makeMat('mat_bush_foliage_tip', 'secondary_trim', {
        color: pal.foliageTip, roughness: 0.60, metalness: 0.02, aoMode: 'warm', aoBottom: 0.68, aoTop: 1.06
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', { size: 256, baseColor: pal.grassBase, tipColor: pal.grassTip });
    const matGrassCard = makeMat('mat_bush_grass_card', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.72, metalness: 0.02, aoBottom: 0.48
    });
    const matBlossom = makeMat('mat_bush_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.48, metalness: 0.02
    });
    const matBrass = makeMat('mat_bush_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBerry = makeMat('mat_bush_berry', 'organic_skin', {
        color: berryHex, roughness: 0.14, metalness: 0.08, clearcoat: 0.52, clearcoatRoughness: 0.16
    });
    const matGlow = makeMat('mat_bush_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.emerald_crimson;
        const gHex = rHex(applied.accentColor, p.glow);
        const bHex = rHex(applied.accentColor, p.berry);
        if (matByName.mat_bush_soil) matByName.mat_bush_soil.color.set(p.soil);
        if (matByName.mat_bush_stone) matByName.mat_bush_stone.color.set(p.stone);
        if (matByName.mat_bush_bark) matByName.mat_bush_bark.color.set(p.bark);
        if (matByName.mat_bush_foliage_base) matByName.mat_bush_foliage_base.color.set(p.foliageBase);
        if (matByName.mat_bush_foliage_tip) matByName.mat_bush_foliage_tip.color.set(p.foliageTip);
        if (matByName.mat_bush_blossom) matByName.mat_bush_blossom.color.set(p.blossom);
        if (matByName.mat_bush_berry) matByName.mat_bush_berry.color.set(bHex);
        if (matByName.mat_bush_glow) {
            matByName.mat_bush_glow.color.set(gHex);
            setDayEmissive(matByName.mat_bush_glow, gHex, 0.18);
            setNightEmissive(matByName.mat_bush_glow, gHex, 1.55);
        }
    });

    // 1. Grounded flat-bottom soil mound + stylized arena cobble border
    const moundGeo = makeLatheProfile([
        [0, 0],
        [L.rMound, 0],
        [L.rMound * 0.97, L.moundH * 0.40],
        [L.rMound * 0.82, L.moundH * 0.80],
        [L.rMound * 0.48, L.moundH * 0.96],
        [0, L.moundH]
    ], 18);
    const moundMesh = markNamedPart(makeMesh('bush_soil_mound', moundGeo, matSoil));
    animGroup.add(moundMesh);

    const baseNodes = [moundMesh];
    const stoneAngles = [-2.55, -1.65, -0.58, 0.35, 1.52, 2.38];
    for (let i = 0; i < stoneAngles.length; i++) {
        const ang = stoneAngles[i];
        const rStone = (0.115 + (i % 3) * 0.022) * S;
        const sy = 0.62 + (i % 2) * 0.10;
        const stoneGeo = makeSmoothBlob(rStone, { wSeg: 10, hSeg: 7, amp: 0.11, scaleX: 1.24, scaleY: sy, scaleZ: 0.96, seed: 101 + i * 17 });
        const stone = makeMesh(`arena_cobble_${i + 1}`, stoneGeo, matStone);
        const dist = L.rMound * 0.84;
        stone.position.set(Math.cos(ang) * dist, rStone * sy * 0.72 + 0.012 * S, Math.sin(ang) * dist);
        stone.rotation.set((rand() - 0.5) * 0.06, ang + Math.PI * 0.5, (rand() - 0.5) * 0.06);
        animGroup.add(stone);
        baseNodes.push(stone);
    }

    // 2. Thick gnarled woody stems emerging from the soil mound
    const stemSpecs = [
        { pts: [[0, 0.03 * S, 0], [-0.05 * S, L.bushH * 0.28, 0.04 * S], [-0.08 * S, L.bushH * 0.56, 0.02 * S]], rads: [0.095 * S, 0.068 * S, 0.042 * S] },
        { pts: [[0.06 * S, 0.03 * S, -0.04 * S], [0.18 * foliageSpread * S, L.bushH * 0.26, -0.10 * S], [0.24 * foliageSpread * S, L.bushH * 0.46, -0.14 * S]], rads: [0.072 * S, 0.052 * S, 0.032 * S] },
        { pts: [[-0.07 * S, 0.03 * S, 0.05 * S], [-0.19 * foliageSpread * S, L.bushH * 0.24, 0.12 * S], [-0.25 * foliageSpread * S, L.bushH * 0.42, 0.15 * S]], rads: [0.068 * S, 0.048 * S, 0.030 * S] }
    ];
    for (let i = 0; i < stemSpecs.length; i++) {
        const sp = stemSpecs[i];
        const stemGeo = makeTaperedTube(sp.pts, sp.rads, 8, 7);
        const stem = makeMesh(`bush_wood_stem_${i + 1}`, stemGeo, matBark);
        animGroup.add(stem);
    }

    // 3. Layered vinyl_chibi cloud-puff foliage canopy
    const canopyNodes = [];
    const puffRecords = [];
    const puffSpecs = [
        // Central hero crown
        { name: 'canopy_crown_main', x: -0.02 * S, y: L.moundH + L.bushH * 0.56, z: 0.01 * S, r: L.rCrown * 1.06, sx: 1.14, sy: 0.94, sz: 1.08, tip: false },
        // Lower-mid perimeter puffs (4-view fullness)
        { name: 'canopy_puff_front_l', x: 0.28 * foliageSpread * S, y: L.moundH + L.bushH * 0.34, z: 0.24 * foliageSpread * S, r: L.rPuff * 1.05, sx: 1.15, sy: 0.84, sz: 1.06, tip: false },
        { name: 'canopy_puff_front_r', x: -0.29 * foliageSpread * S, y: L.moundH + L.bushH * 0.32, z: 0.22 * foliageSpread * S, r: L.rPuff * 1.02, sx: 1.12, sy: 0.82, sz: 1.08, tip: false },
        { name: 'canopy_puff_back_l', x: 0.25 * foliageSpread * S, y: L.moundH + L.bushH * 0.36, z: -0.25 * foliageSpread * S, r: L.rPuff * 1.06, sx: 1.16, sy: 0.86, sz: 1.04, tip: false },
        { name: 'canopy_puff_back_r', x: -0.26 * foliageSpread * S, y: L.moundH + L.bushH * 0.35, z: -0.23 * foliageSpread * S, r: L.rPuff * 1.00, sx: 1.12, sy: 0.85, sz: 1.08, tip: false }
    ];

    if (growthStage === 'full_bloom' || growthStage === 'overgrown') {
        puffSpecs.push(
            { name: 'canopy_top_sun_l', x: 0.14 * foliageSpread * S, y: L.moundH + L.bushH * 0.68, z: 0.11 * foliageSpread * S, r: L.rPuff * 0.86, sx: 1.12, sy: 0.86, sz: 1.05, tip: true },
            { name: 'canopy_top_sun_r', x: -0.17 * foliageSpread * S, y: L.moundH + L.bushH * 0.64, z: -0.10 * foliageSpread * S, r: L.rPuff * 0.84, sx: 1.10, sy: 0.88, sz: 1.06, tip: true },
            { name: 'canopy_side_mid_l', x: 0.38 * foliageSpread * S, y: L.moundH + L.bushH * 0.44, z: -0.02 * S, r: L.rPuff * 0.88, sx: 1.08, sy: 0.84, sz: 1.10, tip: true }
        );
    }
    if (growthStage === 'overgrown') {
        puffSpecs.push(
            { name: 'canopy_side_mid_r', x: -0.39 * foliageSpread * S, y: L.moundH + L.bushH * 0.43, z: 0.02 * S, r: L.rPuff * 0.90, sx: 1.10, sy: 0.85, sz: 1.12, tip: false },
            { name: 'canopy_crest_peak', x: -0.04 * S, y: L.moundH + L.bushH * 0.82, z: -0.02 * S, r: L.rPuff * 0.78, sx: 1.14, sy: 0.84, sz: 1.06, tip: true },
            { name: 'canopy_front_skirt', x: 0.02 * S, y: L.moundH + L.bushH * 0.25, z: 0.37 * foliageSpread * S, r: L.rPuff * 0.82, sx: 1.18, sy: 0.78, sz: 0.96, tip: true }
        );
    }

    for (let i = 0; i < puffSpecs.length; i++) {
        const pf = puffSpecs[i];
        const geo = makeSmoothBlob(pf.r, { wSeg: 12, hSeg: 9, amp: 0.11, scaleX: pf.sx, scaleY: pf.sy, scaleZ: pf.sz, seed: 211 + i * 29 });
        const mesh = makeMesh(pf.name, geo, pf.tip ? matFoliageTip : matFoliageBase);
        if (i === 0) markNamedPart(mesh);
        mesh.position.set(pf.x, pf.y, pf.z);
        mesh.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.25, (rand() - 0.5) * 0.08);
        animGroup.add(mesh);
        canopyNodes.push(mesh);
        puffRecords.push({ cx: pf.x, cy: pf.y, cz: pf.z, rx: pf.r * pf.sx, ry: pf.r * pf.sy, rz: pf.r * pf.sz });
    }

    // 4. Sculpted vinyl leaf tabs tucked into canopy seams for crisp silhouette rhythm
    const leafGeo = makeSmoothBlob(0.105 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.72, scaleY: 0.26, scaleZ: 1.48, seed: 409 });
    const leafCount = growthStage === 'sprout' ? 6 : (growthStage === 'overgrown' ? 10 : 8);
    for (let i = 0; i < leafCount; i++) {
        const pf = puffRecords[i % puffRecords.length];
        const ang = (i / leafCount) * Math.PI * 2 + 0.35;
        const lx = pf.cx + Math.cos(ang) * pf.rx * 0.86;
        const ly = pf.cy + pf.ry * (0.18 + (i % 3) * 0.16);
        const lz = pf.cz + Math.sin(ang) * pf.rz * 0.86;
        const leaf = makeMesh(`bush_leaf_tab_${i + 1}`, leafGeo, i % 2 === 0 ? matFoliageTip : matFoliageBase);
        leaf.position.set(lx, ly, lz);
        leaf.rotation.set(0.32 + (i % 2) * 0.18, Math.atan2(Math.cos(ang), Math.sin(ang)), (rand() - 0.5) * 0.22);
        animGroup.add(leaf);
    }
    leafGeo.dispose();

    // 5. Glossy Berry Clusters anchored directly on canopy puff surfaces (zero floating)
    const berryGeo = makeSmoothBlob(L.rBerry, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.96, scaleZ: 1.0, seed: 503 });
    const clusterAnchors = [
        { pIdx: 1, dx: 0.45, dy: 0.32, dz: 0.82, glowLead: true },
        { pIdx: 2, dx: -0.52, dy: 0.28, dz: 0.80, glowLead: false },
        { pIdx: 3, dx: 0.48, dy: 0.30, dz: -0.82, glowLead: true },
        { pIdx: 4, dx: -0.46, dy: 0.34, dz: -0.82, glowLead: false },
        { pIdx: 0, dx: 0.12, dy: 0.88, dz: 0.44, glowLead: false },
        { pIdx: 5, dx: 0.56, dy: 0.62, dz: 0.54, glowLead: true },
        { pIdx: 6, dx: -0.58, dy: 0.60, dz: -0.52, glowLead: false },
        { pIdx: 7, dx: 0.86, dy: 0.34, dz: -0.12, glowLead: false },
        { pIdx: 8, dx: -0.88, dy: 0.32, dz: 0.14, glowLead: false },
        { pIdx: 10, dx: 0.08, dy: 0.38, dz: 0.92, glowLead: false }
    ];
    const activeClusters = growthStage === 'sprout' ? 4 : (growthStage === 'overgrown' ? 10 : 7);
    const triOffsets = [[0, 0, 0], [0.056 * S, -0.026 * S, 0.018 * S], [-0.048 * S, -0.032 * S, 0.022 * S]];
    for (let c = 0; c < activeClusters; c++) {
        const anc = clusterAnchors[c];
        const pf = puffRecords[anc.pIdx % puffRecords.length];
        const len = Math.hypot(anc.dx, anc.dy, anc.dz) || 1;
        const nx = anc.dx / len, ny = anc.dy / len, nz = anc.dz / len;
        const bx = pf.cx + nx * (pf.rx - 0.014 * S);
        const by = pf.cy + ny * (pf.ry - 0.014 * S);
        const bz = pf.cz + nz * (pf.rz - 0.014 * S);
        // Tangent basis for tight 3-berry triad hugging the puff surface
        const tx = -nz, tz = nx;
        const tLen = Math.hypot(tx, tz) || 1;
        const ux = tx / tLen, uz = tz / tLen;
        for (let b = 0; b < 3; b++) {
            const [ox, oy, oz] = triOffsets[b];
            const useGlow = anc.glowLead && b === 0;
            const berry = makeMesh(`berry_c${c + 1}_${b + 1}`, berryGeo, useGlow ? matGlow : matBerry);
            if (c === 0 && b === 0) markNamedPart(berry);
            berry.position.set(
                bx + ux * ox + nx * oz,
                by + oy,
                bz + uz * ox + nz * oz
            );
            const sc = b === 0 ? 1.06 : 0.88;
            berry.scale.set(sc, sc, sc);
            animGroup.add(berry);
        }
    }
    berryGeo.dispose();

    // 6. Stylized Vinyl Blossoms (full_bloom & overgrown)
    if (growthStage !== 'sprout') {
        const petalGeo = makeLatheProfile([
            [0, 0],
            [0.058 * S, 0.012 * S],
            [0.068 * S, 0.026 * S],
            [0.042 * S, 0.030 * S],
            [0, 0.018 * S]
        ], 5);
        const stamenGeo = makeSmoothBlob(0.024 * S, { wSeg: 6, hSeg: 5, amp: 0.03, seed: 613 });
        const blossomList = [
            { pIdx: 0, dx: -0.35, dy: 0.86, dz: 0.36 },
            { pIdx: 5, dx: 0.42, dy: 0.82, dz: -0.38 },
            { pIdx: 6, dx: -0.45, dy: 0.78, dz: 0.42 },
            { pIdx: 7, dx: 0.72, dy: 0.58, dz: 0.38 },
            { pIdx: 9, dx: 0.16, dy: 0.94, dz: -0.28 },
            { pIdx: 8, dx: -0.74, dy: 0.54, dz: -0.36 }
        ];
        const bCount = growthStage === 'overgrown' ? 6 : 4;
        for (let i = 0; i < bCount; i++) {
            const bl = blossomList[i];
            const pf = puffRecords[bl.pIdx % puffRecords.length];
            const len = Math.hypot(bl.dx, bl.dy, bl.dz) || 1;
            const nx = bl.dx / len, ny = bl.dy / len, nz = bl.dz / len;
            const px = pf.cx + nx * (pf.rx - 0.010 * S);
            const py = pf.cy + ny * (pf.ry - 0.010 * S);
            const pz = pf.cz + nz * (pf.rz - 0.010 * S);
            const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(nx, ny, nz));
            const petal = makeMesh(`bush_blossom_${i + 1}`, petalGeo, matBlossom);
            petal.position.set(px, py, pz);
            petal.quaternion.copy(q);
            const stamen = makeMesh(`bush_blossom_core_${i + 1}`, stamenGeo, matBrass);
            stamen.position.set(px + nx * 0.018 * S, py + ny * 0.018 * S, pz + nz * 0.018 * S);
            animGroup.add(petal, stamen);
        }
        petalGeo.dispose();
        stamenGeo.dispose();
    }

    // 7. Grounded Understory Grass Tufts around the cobble rim
    const tuftAngles = [-2.08, -1.08, 0.92, 1.98, 2.86];
    for (let i = 0; i < tuftAngles.length; i++) {
        const ang = tuftAngles[i];
        const clump = makeGroundFoliageClump(`bush_grass_tuft_${i + 1}`, matGrassCard, {
            blades: 5, width: 0.20 * S, height: 0.21 * S, tiltDeg: 24, shadow: false
        });
        const dist = L.rMound * 0.78;
        clump.position.set(Math.cos(ang) * dist, L.moundH * 0.42, Math.sin(ang) * dist);
        clump.rotation.y = ang;
        animGroup.add(clump);
    }

    // 8. Hero Asymmetric Focal Accent: Arena Boundary Marker Post + Emblem + Firefly Lantern
    const markerNodes = [];
    if (hasArenaMarker) {
        const mx = L.rMound * 0.64;
        const mz = L.rMound * 0.56;
        const curb = markNamedPart(makeMesh('arena_marker_curb', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.28 * S, 0.03 * S, 2, 2.4)), matStone));
        curb.position.set(mx, 0.085 * S, mz);
        curb.rotation.y = 0.22;
        animGroup.add(curb);
        markerNodes.push(curb);

        const post = markNamedPart(makeMesh('arena_marker_post', bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.1, L.postH, L.rPost * 2.1, 0.022 * S, 2, 2.45, 0.92)), matBark));
        post.position.set(mx, 0.06 * S + L.postH * 0.5, mz);
        post.rotation.set(0.03, 0.22, -0.04);
        animGroup.add(post);
        markerNodes.push(post);

        const postTopY = 0.06 * S + L.postH;
        const postCap = makeMesh('arena_marker_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.55, 0.075 * S, L.rPost * 2.55, 0.02 * S, 2, 2.4)), matBrass);
        postCap.position.set(mx - 0.015 * S, postTopY + 0.01 * S, mz + 0.012 * S);
        postCap.rotation.set(0.03, 0.22, -0.04);
        animGroup.add(postCap);
        markerNodes.push(postCap);

        // Recessed Arena Crest Badge mounted cleanly on front of post
        const badgeFrame = markNamedPart(makeMesh('arena_badge_frame', makeRecessedPanel(0.20 * S, 0.20 * S, 0.055 * S, 0.022 * S, 0.022 * S, 0.008 * S), matBrass));
        mountOnBounds(badgeFrame, post, '+z', 0.014 * S, [0, 0.14 * S, 0], animGroup);
        markerNodes.push(badgeFrame);

        const crestMat = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: pal.bark,
                primaryColor: '#E6B84C',
                accentColor: berryHex
            });
        }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });
        mountSurfaceDecal('arena_crest_emblem', badgeFrame, crestMat, [0.145 * S, 0.145 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Brass hanger arm + miniature firefly lantern (solidly bridged, zero floating)
        const armStart = [mx, postTopY - 0.08 * S, mz];
        const armEnd = [mx + 0.20 * S, postTopY - 0.06 * S, mz + 0.06 * S];
        makeStrutBetween('arena_lantern_arm', armStart, armEnd, 0.016 * S, matBrass, { parent: animGroup, embed: 0.025 * S });
        const lantCenterY = postTopY - 0.24 * S;
        makeStrutBetween('arena_lantern_chain', armEnd, [armEnd[0], lantCenterY + 0.075 * S, armEnd[2]], 0.010 * S, matBrass, { parent: animGroup, embed: 0.018 * S });

        const lantCap = makeMesh('arena_lantern_cap', makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.056 * S, 0.032 * S], [0.018 * S, 0.055 * S], [0, 0.060 * S]
        ], 10), matBrass);
        lantCap.position.set(armEnd[0], lantCenterY + 0.038 * S, armEnd[2]);

        const lantCore = markNamedPart(makeMesh('arena_lantern_core', makeSmoothBlob(0.048 * S, { wSeg: 10, hSeg: 7, amp: 0.03, scaleX: 1.0, scaleY: 1.24, scaleZ: 1.0, seed: 709 }), matGlow));
        lantCore.position.set(armEnd[0], lantCenterY, armEnd[2]);

        const lantBase = makeMesh('arena_lantern_base', makeLatheProfile([
            [0, 0], [0.042 * S, 0.008 * S], [0.058 * S, 0.028 * S], [0, 0.032 * S]
        ], 10), matBrass);
        lantBase.position.set(armEnd[0], lantCenterY - 0.068 * S, armEnd[2]);
        animGroup.add(lantCap, lantCore, lantBase);
        markerNodes.push(lantCap, lantCore, lantBase);
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0, L.rMound + 0.14 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.crownTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(baseNodes, { name: 'col_bush_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(canopyNodes, { name: 'col_bush_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });
    if (markerNodes.length > 0) {
        addAutoCollider(markerNodes, { name: 'col_arena_marker', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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