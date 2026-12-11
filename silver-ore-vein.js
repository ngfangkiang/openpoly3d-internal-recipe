// Asset: silver_ore_vein | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Stylized chiseled host rock with branching metallic silver ore seams, faceted crystal clusters, and optional mining gear.

export const meta = {
    id: 'silver_ore_vein',
    name: 'Silver Ore Vein',
    pack: 'crafting_resource',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['harvestable_resource', 'mining_node', 'night_glint', 'equippable_sockets'],
    sceneTags: ['ore', 'silver', 'vein', 'mining', 'resource', 'rock', 'crystal', 'crafting', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'slate_silver', options: ['slate_silver', 'obsidian_mithril', 'granite_sterling'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        veinRichness: { type: 'select', group: 'structure', default: 'rich', options: ['depleted', 'standard', 'rich'] },
        hasMiningGear: { type: 'boolean', group: 'structure', default: true },
        nodeWidth: { type: 'number', group: 'proportion', default: 1.35, min: 1.05, max: 1.65, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rich Slate Silver Vein', values: { colorway: 'slate_silver', accentColor: '', veinRichness: 'rich', hasMiningGear: true, nodeWidth: 1.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Depleted Rock Outcrop', values: { colorway: 'granite_sterling', accentColor: '', veinRichness: 'depleted', hasMiningGear: false, nodeWidth: 1.05, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Motherlode Silver Seam', values: { colorway: 'obsidian_mithril', accentColor: '', veinRichness: 'rich', hasMiningGear: true, nodeWidth: 1.65, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Lantern Seam', values: { colorway: 'obsidian_mithril', accentColor: '#7BE8FF', veinRichness: 'standard', hasMiningGear: true, nodeWidth: 1.35, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Untouched Granite Vein', values: { colorway: 'granite_sterling', accentColor: '#A8F0FF', veinRichness: 'standard', hasMiningGear: false, nodeWidth: 1.50, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gold_ore_vein', 'iron_mining_pickaxe', 'wooden_ore_cart', 'smelting_forge_anvil'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeImplicitBlob,
        makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_silver', 'obsidian_mithril', 'granite_sterling'], 'slate_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const veinRichness = pick(options.veinRichness, ['depleted', 'standard', 'rich'], 'rich');
    const hasMiningGear = options.hasMiningGear !== undefined ? Boolean(options.hasMiningGear) : true;
    const nodeWidth = clamp(options.nodeWidth, 1.05, 1.65, 1.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, veinRichness, hasMiningGear, nodeWidth, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        slate_silver: { rock: '#5A6370', rockDark: '#444C57', earth: '#6A5B4B', silver: '#D6DFE8', glint: '#9CEBFF', lantern: '#FF9E2C', wood: '#8B5E38', iron: '#3A414A' },
        obsidian_mithril: { rock: '#3B404D', rockDark: '#2A2E38', earth: '#4E4744', silver: '#C6E2F5', glint: '#7BE8FF', lantern: '#FFB142', wood: '#6E4726', iron: '#323842' },
        granite_sterling: { rock: '#7A8088', rockDark: '#5E646C', earth: '#7C6C58', silver: '#E2E7EC', glint: '#C2F2FF', lantern: '#FF9E2C', wood: '#9C6B3F', iron: '#434A54' }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_silver;
    const glintHex = resolveHex(accentColor, pal.glint);
    const widthRatio = nodeWidth / 1.35;

    const L = strictLayout({
        S,
        widthRatio,
        plinthRx: 0.88 * widthRatio * S,
        plinthH: 0.14 * S,
        plinthRz: 0.78 * widthRatio * S,
        rockW: nodeWidth * S,
        rockH: (0.98 + (widthRatio - 1) * 0.25) * S,
        rockD: 1.08 * widthRatio * S,
        baseY: 0.08 * S,
        rOreBase: 0.075 * S,
        rSeam: 0.036 * S,
        pickLen: 0.72 * S,
        postH: 0.62 * S
    });

    const matRock = makeMat('mat_ore_rock_host', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRockDark = makeMat('mat_ore_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.92, metalness: 0.02, microKind: 'stone'
    });
    const matEarth = makeMat('mat_ore_earth_base', 'stone_mineral', {
        color: pal.earth, roughness: 0.92, metalness: 0.0, microKind: 'stone'
    });
    const matSilver = makeMat('mat_ore_silver_vein', 'primary_surface', {
        color: pal.silver, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        clearcoat: 0.28, clearcoatRoughness: 0.18, microKind: 'metal'
    });
    const matGlint = makeMat('mat_ore_crystal_glint', 'emissive_core', {
        color: glintHex, roughness: 0.12, metalness: 0.28,
        emissive: glintHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
        dayEmissive: glintHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glintHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matWood = makeMat('mat_ore_tool_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matLeather = makeMat('mat_ore_grip_leather', 'cloth_accent', {
        color: '#5A3A22', roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matIron = makeMat('mat_ore_tool_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_ore_lantern_brass', 'secondary_trim', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLanternGlass = makeMat('mat_ore_lantern_glass', 'glass_clear', {
        color: '#E8F6FF', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matLanternGlow = makeMat('mat_ore_lantern_glow', 'emissive_core', {
        color: pal.lantern, roughness: 0.14, metalness: 0.05,
        emissive: pal.lantern, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.lantern, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.lantern, nightEmissiveIntensity: 1.55
    });

    const matAssayDecal = makeCanvasDecal('mat_ore_assay_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3B2B1E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = '#D6DFE8';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 74);
        ctx2d.lineTo(w * 0.68, 146);
        ctx2d.lineTo(w * 0.5, 218);
        ctx2d.lineTo(w * 0.32, 146);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#9CEBFF';
        ctx2d.lineWidth = 6;
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 116px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('Ag 47', w * 0.5, 318, w - 96);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.fillText('SILVER VEIN', w * 0.5, 424, w - 96);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_silver;
        const g = rHex(applied.accentColor, p.glint);
        if (matByName.mat_ore_rock_host) matByName.mat_ore_rock_host.color.set(p.rock);
        if (matByName.mat_ore_rock_dark) matByName.mat_ore_rock_dark.color.set(p.rockDark);
        if (matByName.mat_ore_earth_base) matByName.mat_ore_earth_base.color.set(p.earth);
        if (matByName.mat_ore_silver_vein) matByName.mat_ore_silver_vein.color.set(p.silver);
        if (matByName.mat_ore_tool_wood) matByName.mat_ore_tool_wood.color.set(p.wood);
        if (matByName.mat_ore_tool_iron) matByName.mat_ore_tool_iron.color.set(p.iron);
        if (matByName.mat_ore_crystal_glint) {
            matByName.mat_ore_crystal_glint.color.set(g);
            setDayEmissive(matByName.mat_ore_crystal_glint, g, 0.20);
            setNightEmissive(matByName.mat_ore_crystal_glint, g, 1.40);
        }
        if (matByName.mat_ore_lantern_glow) {
            matByName.mat_ore_lantern_glow.color.set(p.lantern);
            setDayEmissive(matByName.mat_ore_lantern_glow, p.lantern, 0.22);
            setNightEmissive(matByName.mat_ore_lantern_glow, p.lantern, 1.55);
        }
    });

    const nodeGroup = makeGroup('ore_vein_cluster');
    animGroup.add(nodeGroup);

    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(1.0, {
        wSeg: 12, hSeg: 8, amp: 0.08, freq: 2.2,
        scaleX: L.plinthRx, scaleY: L.plinthH, scaleZ: L.plinthRz, seed: 11
    })), 0.08);
    const plinthMesh = markNamedPart(makeMesh('ore_earth_plinth', plinthGeo, matEarth));
    plinthMesh.position.set(0, L.plinthH * 0.72, 0);
    nodeGroup.add(plinthMesh);

    const wSc = L.widthRatio * S;
    const implicitGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.44 * S, -0.02 * wSc], rx: 0.56 * wSc, ry: 0.46 * S, rz: 0.48 * wSc },
        { op: 'add', pos: [-0.28 * wSc, 0.34 * S, 0.14 * wSc], rx: 0.36 * wSc, ry: 0.34 * S, rz: 0.34 * wSc },
        { op: 'add', pos: [0.30 * wSc, 0.38 * S, -0.10 * wSc], rx: 0.38 * wSc, ry: 0.40 * S, rz: 0.34 * wSc },
        { op: 'add', pos: [0.06 * wSc, 0.72 * S, -0.06 * wSc], rx: 0.30 * wSc, ry: 0.28 * S, rz: 0.28 * wSc },
        { op: 'sub', pos: [0.18 * wSc, 0.62 * S, 0.34 * wSc], r: 0.20 * S },
        { op: 'sub', pos: [-0.36 * wSc, 0.54 * S, -0.26 * wSc], r: 0.18 * S }
    ], { resolution: 20, blend: 0.14 * S, noiseAmp: 0.028 * S, noiseFreq: 3.1, seed: 47 })), 0.14);
    const mainRock = markNamedPart(makeMesh('ore_main_outcrop', implicitGeo, matRock));
    mainRock.position.set(0, L.baseY, 0);
    nodeGroup.add(mainRock);

    const flankSpecs = [
        ['boulder_fl', -0.44 * wSc, 0.22 * S, 0.32 * wSc, 0.28 * wSc, 0.22 * S, 0.24 * wSc, 0.08, -0.22, 0.06, 21],
        ['boulder_fr', 0.48 * wSc, 0.20 * S, 0.28 * wSc, 0.26 * wSc, 0.20 * S, 0.22 * wSc, -0.06, 0.35, -0.05, 22],
        ['boulder_bl', -0.38 * wSc, 0.28 * S, -0.34 * wSc, 0.32 * wSc, 0.28 * S, 0.28 * wSc, -0.09, 0.52, 0.07, 23],
        ['boulder_br', 0.42 * wSc, 0.26 * S, -0.32 * wSc, 0.30 * wSc, 0.26 * S, 0.26 * wSc, 0.07, -0.44, -0.08, 24]
    ];
    for (const [bName, bx, by, bz, sx, sy, sz, rx, ry, rz, bSeed] of flankSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(1.0, {
            wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.5, scaleX: sx, scaleY: sy, scaleZ: sz, seed: bSeed
        })), 0.12);
        const bMesh = makeMesh(bName, bGeo, bSeed % 2 === 0 ? matRockDark : matRock);
        bMesh.position.set(bx, by, bz);
        bMesh.rotation.set(rx + (rand() - 0.5) * 0.06, ry, rz + (rand() - 0.5) * 0.06);
        nodeGroup.add(bMesh);
    }

    const seamPaths = [
        {
            name: 'silver_seam_front_main',
            tier: 'depleted',
            pts: [[-0.36 * wSc, 0.22 * S, 0.36 * wSc], [-0.14 * wSc, 0.44 * S, 0.42 * wSc], [0.08 * wSc, 0.64 * S, 0.32 * wSc], [0.22 * wSc, 0.84 * S, 0.12 * wSc]],
            radii: [L.rSeam * 0.7, L.rSeam * 1.15, L.rSeam * 1.05, L.rSeam * 0.65]
        },
        {
            name: 'silver_seam_crest_ridge',
            tier: 'depleted',
            pts: [[-0.22 * wSc, 0.68 * S, 0.14 * wSc], [0.02 * wSc, 0.92 * S, 0.02 * wSc], [0.24 * wSc, 0.82 * S, -0.18 * wSc], [0.38 * wSc, 0.54 * S, -0.32 * wSc]],
            radii: [L.rSeam * 0.75, L.rSeam * 1.2, L.rSeam * 1.0, L.rSeam * 0.65]
        },
        {
            name: 'silver_seam_back_diag',
            tier: 'depleted',
            pts: [[-0.34 * wSc, 0.26 * S, -0.38 * wSc], [-0.10 * wSc, 0.52 * S, -0.44 * wSc], [0.16 * wSc, 0.70 * S, -0.34 * wSc]],
            radii: [L.rSeam * 0.8, L.rSeam * 1.1, L.rSeam * 0.7]
        },
        {
            name: 'silver_seam_right_flank',
            tier: 'depleted',
            pts: [[0.46 * wSc, 0.24 * S, 0.18 * wSc], [0.50 * wSc, 0.48 * S, 0.02 * wSc], [0.36 * wSc, 0.68 * S, -0.14 * wSc]],
            radii: [L.rSeam * 0.75, L.rSeam * 1.05, L.rSeam * 0.65]
        },
        {
            name: 'silver_seam_left_spur',
            tier: 'standard',
            pts: [[-0.50 * wSc, 0.28 * S, 0.08 * wSc], [-0.42 * wSc, 0.50 * S, -0.08 * wSc], [-0.22 * wSc, 0.66 * S, -0.18 * wSc]],
            radii: [L.rSeam * 0.7, L.rSeam * 1.0, L.rSeam * 0.6]
        },
        {
            name: 'silver_seam_front_branch',
            tier: 'rich',
            pts: [[0.06 * wSc, 0.28 * S, 0.46 * wSc], [0.24 * wSc, 0.44 * S, 0.40 * wSc], [0.42 * wSc, 0.36 * S, 0.26 * wSc]],
            radii: [L.rSeam * 0.75, L.rSeam * 1.1, L.rSeam * 0.65]
        }
    ];

    const tierRank = { depleted: 0, standard: 1, rich: 2 };
    const activeRank = tierRank[veinRichness];

    for (const seam of seamPaths) {
        if (tierRank[seam.tier] > activeRank) continue;
        const seamGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(seam.pts, seam.radii, 10, 5, {
            profile: 'd_trim', capEnds: true
        })), 0.16);
        const seamMesh = markNamedPart(makeMesh(seam.name, seamGeo, matSilver));
        nodeGroup.add(seamMesh);
    }

    const makeCrystalGeo = (rMid, hTotal) => bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [rMid * 0.82, hTotal * 0.16],
        [rMid, hTotal * 0.58],
        [rMid * 0.64, hTotal * 0.84],
        [0, hTotal]
    ], 6)), 0.18);

    const crystalGeoLg = makeCrystalGeo(L.rOreBase * 1.15, 0.28 * S);
    const crystalGeoMd = makeCrystalGeo(L.rOreBase * 0.82, 0.20 * S);
    const crystalGeoSm = makeCrystalGeo(L.rOreBase * 0.58, 0.15 * S);

    const oreClusters = [
        // Core depleted tier (6 silver + 3 glint shards)
        { name: 'ore_chunk_f1', tier: 'depleted', pos: [-0.14 * wSc, 0.42 * S, 0.40 * wSc], rot: [0.68, -0.32, 0.22], geo: crystalGeoMd, mat: matSilver },
        { name: 'ore_chunk_f2', tier: 'depleted', pos: [0.14 * wSc, 0.62 * S, 0.30 * wSc], rot: [0.55, 0.42, -0.25], geo: crystalGeoLg, mat: matSilver },
        { name: 'ore_chunk_top', tier: 'depleted', pos: [0.02 * wSc, 0.88 * S, -0.02 * wSc], rot: [0.12, 0.28, -0.18], geo: crystalGeoLg, mat: matSilver },
        { name: 'ore_chunk_b1', tier: 'depleted', pos: [-0.12 * wSc, 0.50 * S, -0.42 * wSc], rot: [-0.72, 0.24, 0.18], geo: crystalGeoMd, mat: matSilver },
        { name: 'ore_chunk_r1', tier: 'depleted', pos: [0.46 * wSc, 0.44 * S, 0.04 * wSc], rot: [0.14, 0.12, -0.78], geo: crystalGeoMd, mat: matSilver },
        { name: 'ore_chunk_l1', tier: 'depleted', pos: [-0.42 * wSc, 0.42 * S, 0.16 * wSc], rot: [0.28, -0.18, 0.72], geo: crystalGeoMd, mat: matSilver },
        { name: 'ore_glint_1', tier: 'depleted', pos: [0.06 * wSc, 0.72 * S, 0.24 * wSc], rot: [0.45, 0.15, -0.15], geo: crystalGeoSm, mat: matGlint },
        { name: 'ore_glint_2', tier: 'depleted', pos: [-0.04 * wSc, 0.58 * S, -0.38 * wSc], rot: [-0.62, -0.22, 0.14], geo: crystalGeoSm, mat: matGlint },
        { name: 'ore_glint_3', tier: 'depleted', pos: [0.36 * wSc, 0.56 * S, -0.14 * wSc], rot: [-0.25, 0.30, -0.64], geo: crystalGeoSm, mat: matGlint },
        // Standard tier (+5 clusters)
        { name: 'ore_chunk_f3', tier: 'standard', pos: [-0.28 * wSc, 0.32 * S, 0.36 * wSc], rot: [0.76, -0.48, 0.32], geo: crystalGeoSm, mat: matSilver },
        { name: 'ore_chunk_top2', tier: 'standard', pos: [-0.14 * wSc, 0.76 * S, 0.08 * wSc], rot: [0.24, -0.35, 0.36], geo: crystalGeoMd, mat: matSilver },
        { name: 'ore_chunk_b2', tier: 'standard', pos: [0.18 * wSc, 0.66 * S, -0.32 * wSc], rot: [-0.58, -0.36, -0.28], geo: crystalGeoLg, mat: matSilver },
        { name: 'ore_chunk_l2', tier: 'standard', pos: [-0.44 * wSc, 0.46 * S, -0.12 * wSc], rot: [-0.22, 0.24, 0.78], geo: crystalGeoMd, mat: matSilver },
        { name: 'ore_glint_4', tier: 'standard', pos: [-0.22 * wSc, 0.46 * S, 0.34 * wSc], rot: [0.64, -0.26, 0.24], geo: crystalGeoSm, mat: matGlint },
        // Rich tier (+6 hero crystal spires & glint facets)
        { name: 'ore_chunk_rich_1', tier: 'rich', pos: [0.26 * wSc, 0.44 * S, 0.36 * wSc], rot: [0.72, 0.48, -0.34], geo: crystalGeoLg, mat: matSilver },
        { name: 'ore_chunk_rich_2', tier: 'rich', pos: [0.12 * wSc, 0.90 * S, -0.08 * wSc], rot: [-0.16, 0.42, -0.32], geo: crystalGeoMd, mat: matSilver },
        { name: 'ore_chunk_rich_3', tier: 'rich', pos: [-0.30 * wSc, 0.60 * S, -0.26 * wSc], rot: [-0.48, 0.32, 0.44], geo: crystalGeoMd, mat: matSilver },
        { name: 'ore_chunk_rich_4', tier: 'rich', pos: [0.42 * wSc, 0.32 * S, 0.26 * wSc], rot: [0.62, 0.56, -0.52], geo: crystalGeoSm, mat: matSilver },
        { name: 'ore_glint_5', tier: 'rich', pos: [0.20 * wSc, 0.52 * S, 0.36 * wSc], rot: [0.58, 0.38, -0.24], geo: crystalGeoSm, mat: matGlint },
        { name: 'ore_glint_6', tier: 'rich', pos: [0.06 * wSc, 0.96 * S, 0.04 * wSc], rot: [0.18, -0.20, -0.14], geo: crystalGeoSm, mat: matGlint }
    ];

    for (const c of oreClusters) {
        if (tierRank[c.tier] > activeRank) continue;
        const cMesh = makeMesh(c.name, c.geo, c.mat);
        cMesh.position.set(c.pos[0], c.pos[1], c.pos[2]);
        cMesh.rotation.set(c.rot[0], c.rot[1], c.rot[2]);
        nodeGroup.add(cMesh);
    }
    crystalGeoLg.dispose();
    crystalGeoMd.dispose();
    crystalGeoSm.dispose();

    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * S, {
        wSeg: 6, hSeg: 5, amp: 0.20, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.0, seed: 73
    })), 0.12);
    const pebbleSpots = [
        ['rubble_1', -0.52 * wSc, 0.13 * S, 0.50 * wSc, false, 'depleted'],
        ['rubble_2', 0.24 * wSc, 0.13 * S, 0.56 * wSc, true, 'depleted'],
        ['rubble_3', -0.16 * wSc, 0.13 * S, -0.58 * wSc, false, 'depleted'],
        ['rubble_4', 0.56 * wSc, 0.13 * S, -0.44 * wSc, true, 'standard'],
        ['rubble_5', 0.08 * wSc, 0.13 * S, 0.62 * wSc, true, 'rich'],
        ['rubble_6', -0.60 * wSc, 0.13 * S, -0.18 * wSc, true, 'rich']
    ];
    for (const [pName, px, py, pz, isOre, pTier] of pebbleSpots) {
        if (tierRank[pTier] > activeRank) continue;
        const pMesh = makeMesh(pName, pebbleGeo, isOre ? matSilver : matRockDark);
        pMesh.position.set(px, py, pz);
        pMesh.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
        nodeGroup.add(pMesh);
    }
    pebbleGeo.dispose();

    if (hasMiningGear) {
        // Hero asymmetric wedged mining pickaxe embedded into upper-left rock cleft
        const pickGroup = markNamedPart(makeGroup('mining_pickaxe_wedged'));
        pickGroup.position.set(-0.24 * wSc, 0.80 * S, 0.18 * wSc);
        pickGroup.rotation.set(0.32, 0.44, 0.46);
        nodeGroup.add(pickGroup);

        const haftGeo = makeTaperedTube([
            [0, -0.06 * S, 0],
            [0.015 * S, L.pickLen * 0.45, 0],
            [0, L.pickLen, 0]
        ], [0.026 * S, 0.023 * S, 0.028 * S], 10, 8, { capEnds: true });
        pickGroup.add(makeMesh('pickaxe_haft', haftGeo, matWood));

        const gripGeo = makeTaperedTube([
            [0, L.pickLen * 0.68, 0],
            [0, L.pickLen * 0.96, 0]
        ], [0.029 * S, 0.032 * S], 6, 8, { capEnds: true });
        pickGroup.add(makeMesh('pickaxe_leather_grip', gripGeo, matLeather));

        const socketMesh = makeMesh('pickaxe_head_socket', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.088 * S, 0.082 * S, 0.016 * S, 2, 2.5)), matIron);
        socketMesh.position.set(0, 0.01 * S, 0);
        pickGroup.add(socketMesh);

        const bladePts = [
            [-0.28 * S, -0.09 * S],
            [-0.14 * S, 0.015 * S],
            [0, 0.042 * S],
            [0.14 * S, 0.015 * S],
            [0.28 * S, -0.09 * S],
            [0.14 * S, -0.032 * S],
            [0, -0.024 * S],
            [-0.14 * S, -0.032 * S]
        ];
        const pickHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.048 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S }));
        const pickHead = makeMesh('pickaxe_iron_blade', pickHeadGeo, matIron);
        pickHead.position.set(0, 0.01 * S, 0);
        pickGroup.add(pickHead);

        // Chisel wedged into lower-right seam
        const chiselShaft = makeMesh('miner_iron_chisel', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.22 * S, 0.036 * S, 0.008 * S, 1, 2.5, 0.65)), matIron);
        chiselShaft.position.set(0.36 * wSc, 0.34 * S, 0.32 * wSc);
        chiselShaft.rotation.set(0.58, 0.36, -0.48);
        nodeGroup.add(chiselShaft);

        // Grounded assay stake & hanging miner's lantern clamped strictly inside plinth footprint
        const postX = 0.56 * wSc;
        const postZ = 0.38 * wSc;
        const postGroup = markNamedPart(makeGroup('assay_lantern_post'));
        postGroup.position.set(postX, L.plinthH * 0.85, postZ);
        nodeGroup.add(postGroup);

        const stakeMesh = makeMesh('lantern_wood_stake', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.postH, 0.072 * S, 0.014 * S, 2, 2.5, 0.88)), matWood);
        stakeMesh.position.set(0, L.postH * 0.5 - 0.04 * S, 0);
        postGroup.add(stakeMesh);

        const armEndX = -0.14 * S;
        const armY = L.postH - 0.09 * S;
        makeStrutBetween('lantern_bracket_arm', [0, armY, 0], [armEndX, armY, 0], 0.014 * S, matIron, { parent: postGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_chain_link', [armEndX, armY, 0], [armEndX, armY - 0.075 * S, 0], 0.009 * S, matIron, { parent: postGroup, embed: 0.012 * S });

        const lantY = armY - 0.145 * S;
        const lantCap = makeMesh('lantern_brass_cap', bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.068 * S, 0.012 * S], [0.048 * S, 0.042 * S], [0, 0.056 * S]
        ], 8)), matBrass);
        lantCap.position.set(armEndX, lantY + 0.052 * S, 0);
        const lantBase = makeMesh('lantern_brass_base', makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.008 * S, 1, 2.5), matBrass);
        lantBase.position.set(armEndX, lantY - 0.058 * S, 0);
        const lantCore = makeMesh('lantern_flame_core', makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.45 }), matLanternGlow, false);
        lantCore.position.set(armEndX, lantY, 0);
        const lantGlass = makeMesh('lantern_glass_housing', makeRoundedBox(0.092 * S, 0.102 * S, 0.092 * S, 0.016 * S, 2, 2.4), matLanternGlass, false);
        lantGlass.position.set(armEndX, lantY, 0);
        postGroup.add(lantCap, lantBase, lantCore, lantGlass);

        const plaqueMesh = makeMesh('assay_plaque_board', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.16 * S, 0.032 * S, 0.008 * S, 2, 2.5)), matWood);
        plaqueMesh.position.set(0, L.postH * 0.36, 0.046 * S);
        postGroup.add(plaqueMesh);
        mountSurfaceDecal('assay_tag_decal', plaqueMesh, matAssayDecal, [0.172 * S, 0.136 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: postGroup
        });
    }

    addSocket('top_stack', animGroup, [0, L.baseY + L.rockH * 0.92, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('slot_1', animGroup, [0, L.baseY + 0.42 * S, L.rockD * 0.44], [0, 0, 0], { accepts: ['tool', 'vfx_impact'] });
    addSocket('slot_2', animGroup, [-0.54 * wSc, L.plinthH, 0.46 * wSc], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(mainRock, { name: 'col_ore_vein_main', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(plinthMesh, { name: 'col_ore_vein_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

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