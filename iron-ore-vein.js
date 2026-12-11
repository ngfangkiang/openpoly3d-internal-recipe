// Asset: iron_ore_vein | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted chiseled iron ore outcrop with metallic mineral veins, oxide crust, moss tufts, and optional prospector gear.
export const meta = {
    id: 'iron_ore_vein',
    name: 'Iron Ore Vein',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['resource_node', 'mineable_deposit', 'night_glint', 'equippable_sockets'],
    sceneTags: ['rock', 'ore', 'iron', 'vein', 'mining', 'mineral', 'nature', 'resource', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hematite_slate', options: ['hematite_slate', 'magnetite_basalt', 'rust_limonite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        depositWidth: { type: 'number', group: 'proportion', default: 1.35, min: 1.05, max: 1.65, step: 0.15 },
        veinRichness: { type: 'select', group: 'structure', default: 'rich', options: ['depleted', 'standard', 'rich'] },
        hasMiningGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rich Hematite Outcrop', values: { colorway: 'hematite_slate', accentColor: '', depositWidth: 1.35, veinRichness: 'rich', hasMiningGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Depleted Quarry Rock', values: { colorway: 'hematite_slate', accentColor: '', depositWidth: 1.05, veinRichness: 'depleted', hasMiningGear: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Motherlode Iron Seam', values: { colorway: 'magnetite_basalt', accentColor: '', depositWidth: 1.65, veinRichness: 'rich', hasMiningGear: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Lantern Lit Mine Vein', values: { colorway: 'magnetite_basalt', accentColor: '#FF9E2C', depositWidth: 1.35, veinRichness: 'standard', hasMiningGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Untouched Limonite Crag', values: { colorway: 'rust_limonite', accentColor: '#FF9E2C', depositWidth: 1.5, veinRichness: 'standard', hasMiningGear: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['copper_ore_vein', 'miners_pickaxe', 'wooden_ore_cart', 'stone_smelting_furnace'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeImplicitBlob,
        makeSmoothBlob, makeBeveledExtrude, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hematite_slate', 'magnetite_basalt', 'rust_limonite'], 'hematite_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const depositWidth = clamp(options.depositWidth, 1.05, 1.65, 1.35);
    const veinRichness = pick(options.veinRichness, ['depleted', 'standard', 'rich'], 'rich');
    const hasMiningGear = options.hasMiningGear !== undefined ? Boolean(options.hasMiningGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, depositWidth, veinRichness, hasMiningGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hematite_slate: { rock: '#6B7482', rockDark: '#4B525E', iron: '#9FB0C4', oxide: '#8B4F36', soil: '#7A6754', moss: '#4E8C44', glow: '#FF9E2C' },
        magnetite_basalt: { rock: '#525864', rockDark: '#383E48', iron: '#B4C4D8', oxide: '#734B3A', soil: '#63584E', moss: '#3F7D4E', glow: '#FFAD3B' },
        rust_limonite: { rock: '#7F7368', rockDark: '#5D5248', iron: '#A8B2BC', oxide: '#A4582E', soil: '#8C7052', moss: '#648F3F', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.hematite_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wRatio = depositWidth / 1.35;
    const L = strictLayout({
        S,
        wRatio,
        plinthRx: 0.96 * wRatio * S,
        plinthRz: 0.86 * S,
        plinthH: 0.14 * S,
        mainW: 0.98 * wRatio * S,
        mainH: 1.08 * S,
        mainD: 0.84 * S,
        flankH: 0.58 * S,
        rearH: 0.88 * S,
        veinCount: veinRichness === 'rich' ? 14 : (veinRichness === 'standard' ? 9 : 4),
        isRich: veinRichness === 'rich' ? 1 : 0,
        isStandard: veinRichness !== 'depleted' ? 1 : 0,
        hasGear: hasMiningGear ? 1 : 0
    });

    const matSoil = makeMat('mat_ore_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_ore_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.04, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matRockDark = makeMat('mat_ore_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.84, metalness: 0.06, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_ore_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matOxide = makeMat('mat_ore_oxide', 'secondary_trim', {
        color: pal.oxide, roughness: 0.72, metalness: 0.14, microKind: 'stone'
    });
    const matMoss = makeMat('mat_ore_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02
    });
    const matWood = makeMat('mat_ore_wood', 'wood_natural', {
        color: '#8E5E35', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matDarkIron = makeMat('mat_ore_tool_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_ore_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_ore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hematite_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ore_rock) matByName.mat_ore_rock.color.set(p.rock);
        if (matByName.mat_ore_rock_dark) matByName.mat_ore_rock_dark.color.set(p.rockDark);
        if (matByName.mat_ore_iron) matByName.mat_ore_iron.color.set(p.iron);
        if (matByName.mat_ore_oxide) matByName.mat_ore_oxide.color.set(p.oxide);
        if (matByName.mat_ore_soil) matByName.mat_ore_soil.color.set(p.soil);
        if (matByName.mat_ore_moss) matByName.mat_ore_moss.color.set(p.moss);
        if (matByName.mat_ore_glow) {
            matByName.mat_ore_glow.color.set(g);
            setDayEmissive(matByName.mat_ore_glow, g, 0.18);
            setNightEmissive(matByName.mat_ore_glow, g, 1.55);
        }
    });

    // 1. Primary Diorama Earth Plinth (watertight flat bottom on y = 0)
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [0.98, 0],
        [1.0, 0.03 * S],
        [0.95, 0.09 * S],
        [0.86, L.plinthH],
        [0, L.plinthH]
    ], 14, [L.plinthRx, 1, L.plinthRz]);
    const plinth = markNamedPart(makeMesh('ore_earth_plinth', plinthGeo, matSoil));
    animGroup.add(plinth);

    const plinthTopY = L.plinthH;

    // 2. Primary Sculpted Host Crags (makeImplicitBlob -> makeFaceted -> bakeConvexEdgeHighlight)
    const mainCragRaw = makeImplicitBlob([
        { op: 'add', a: [-0.10 * L.wRatio * S, 0.16 * S, 0.02 * S], b: [0.06 * L.wRatio * S, 0.88 * S, -0.04 * S], r: [0.46 * L.wRatio * S, 0.24 * S] },
        { op: 'add', pos: [-0.28 * L.wRatio * S, 0.34 * S, 0.10 * S], rx: 0.36 * L.wRatio * S, ry: 0.34 * S, rz: 0.30 * S },
        { op: 'add', pos: [0.24 * L.wRatio * S, 0.44 * S, -0.02 * S], rx: 0.34 * L.wRatio * S, ry: 0.42 * S, rz: 0.32 * S },
        { op: 'add', pos: [0.02 * S, 0.24 * S, 0.22 * S], rx: 0.34 * L.wRatio * S, ry: 0.26 * S, rz: 0.26 * S },
        { op: 'sub', pos: [-0.14 * L.wRatio * S, 0.62 * S, 0.32 * S], r: 0.16 * S },
        { op: 'sub', pos: [0.26 * L.wRatio * S, 0.72 * S, -0.26 * S], r: 0.15 * S }
    ], { resolution: 18, blend: 0.16, noiseAmp: 0.024, noiseFreq: 3.2, creaseAO: 0.24, seed: 101 });
    const mainCragGeo = bakeConvexEdgeHighlight(makeFaceted(mainCragRaw), 0.14);
    const cragMain = markNamedPart(makeMesh('ore_crag_main', mainCragGeo, matRock));
    cragMain.position.set(0, plinthTopY - 0.06 * S, 0);
    animGroup.add(cragMain);

    const flankLRaw = makeImplicitBlob([
        { op: 'add', a: [0, 0.10 * S, 0], b: [0.08 * S, L.flankH, -0.04 * S], r: [0.30 * L.wRatio * S, 0.16 * S] },
        { op: 'add', pos: [-0.12 * S, 0.22 * S, 0.10 * S], r: 0.22 * S },
        { op: 'sub', pos: [0.14 * S, 0.42 * S, 0.18 * S], r: 0.11 * S }
    ], { resolution: 14, blend: 0.14, noiseAmp: 0.022, noiseFreq: 3.6, creaseAO: 0.22, seed: 202 });
    const cragFlankL = markNamedPart(makeMesh('ore_crag_flank_l', bakeConvexEdgeHighlight(makeFaceted(flankLRaw), 0.14), matRockDark));
    cragFlankL.position.set(0.46 * L.wRatio * S, plinthTopY - 0.05 * S, 0.22 * S);
    cragFlankL.rotation.set(0.05, -0.45, -0.08);
    animGroup.add(cragFlankL);

    const flankRRaw = makeImplicitBlob([
        { op: 'add', a: [0, 0.10 * S, 0], b: [-0.06 * S, L.flankH * 0.88, 0.04 * S], r: [0.28 * L.wRatio * S, 0.15 * S] },
        { op: 'add', pos: [0.10 * S, 0.20 * S, -0.06 * S], r: 0.20 * S }
    ], { resolution: 14, blend: 0.14, noiseAmp: 0.022, noiseFreq: 3.4, creaseAO: 0.22, seed: 303 });
    const cragFlankR = markNamedPart(makeMesh('ore_crag_flank_r', bakeConvexEdgeHighlight(makeFaceted(flankRRaw), 0.14), matRock));
    cragFlankR.position.set(-0.48 * L.wRatio * S, plinthTopY - 0.05 * S, -0.14 * S);
    cragFlankR.rotation.set(-0.04, 0.62, 0.07);
    animGroup.add(cragFlankR);

    const rearRaw = makeImplicitBlob([
        { op: 'add', a: [-0.05 * S, 0.12 * S, 0], b: [0.06 * S, L.rearH, -0.04 * S], r: [0.34 * L.wRatio * S, 0.17 * S] },
        { op: 'add', pos: [-0.18 * S, 0.36 * S, -0.08 * S], r: 0.22 * S },
        { op: 'sub', pos: [0.14 * S, 0.62 * S, -0.20 * S], r: 0.12 * S }
    ], { resolution: 14, blend: 0.15, noiseAmp: 0.024, noiseFreq: 3.5, creaseAO: 0.22, seed: 404 });
    const cragRear = markNamedPart(makeMesh('ore_crag_rear', bakeConvexEdgeHighlight(makeFaceted(rearRaw), 0.14), matRockDark));
    cragRear.position.set(-0.14 * L.wRatio * S, plinthTopY - 0.06 * S, -0.34 * S);
    cragRear.rotation.set(-0.08, 0.24, 0.04);
    animGroup.add(cragRear);

    // 3. Secondary Oxide Mineral Crust Collars (warm rust transition around iron seams)
    const oxideSpecs = [
        { name: 'oxide_crust_front', pos: [0.08 * L.wRatio * S, plinthTopY + 0.44 * S, 0.28 * S], rot: [0.24, 0.18, -0.35], sx: 1.35, sy: 0.72, sz: 0.68, r: 0.16 * S, seed: 11 },
        { name: 'oxide_crust_crown', pos: [-0.08 * L.wRatio * S, plinthTopY + 0.76 * S, 0.04 * S], rot: [-0.18, 0.42, 0.28], sx: 1.25, sy: 0.68, sz: 0.85, r: 0.15 * S, seed: 12 },
        { name: 'oxide_crust_rear', pos: [0.16 * L.wRatio * S, plinthTopY + 0.48 * S, -0.24 * S], rot: [-0.26, -0.35, 0.22], sx: 1.30, sy: 0.70, sz: 0.72, r: 0.15 * S, seed: 13 }
    ];
    for (const ox of oxideSpecs) {
        const oxRaw = makeSmoothBlob(ox.r, { wSeg: 7, hSeg: 6, amp: 0.16, scaleX: ox.sx, scaleY: ox.sy, scaleZ: ox.sz, seed: ox.seed });
        const oxMesh = makeMesh(ox.name, bakeConvexEdgeHighlight(makeFaceted(oxRaw), 0.10), matOxide);
        oxMesh.position.set(ox.pos[0], ox.pos[1], ox.pos[2]);
        oxMesh.rotation.set(ox.rot[0], ox.rot[1], ox.rot[2]);
        animGroup.add(oxMesh);
    }

    // 4. Faceted Metallic Iron Ore Veins & Protruding Nuggets (controlled by veinRichness)
    const hexPts = [];
    for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + 0.25;
        const rad = (k % 2 === 0 ? 1.0 : 0.84) * 0.11 * S;
        hexPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const prismGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(hexPts, 0.20 * S, 0.018 * S, { axis: 'z', bevelSegments: 1 })), 0.20);

    // Base recessed seams (always present, including 'depleted')
    const baseSeams = [
        { name: 'iron_seam_front_low', pos: [-0.14 * L.wRatio * S, plinthTopY + 0.30 * S, 0.31 * S], rot: [0.18, -0.32, 0.42], sc: [1.15, 0.88, 1.0] },
        { name: 'iron_seam_crown', pos: [0.06 * L.wRatio * S, plinthTopY + 0.84 * S, 0.04 * S], rot: [-0.62, 0.28, -0.30], sc: [1.05, 0.92, 1.05] },
        { name: 'iron_seam_flank_l', pos: [0.46 * L.wRatio * S, plinthTopY + 0.34 * S, 0.32 * S], rot: [0.22, 0.65, -0.24], sc: [0.95, 0.82, 0.95] },
        { name: 'iron_seam_rear', pos: [-0.12 * L.wRatio * S, plinthTopY + 0.56 * S, -0.44 * S], rot: [-0.28, Math.PI + 0.18, 0.34], sc: [1.10, 0.90, 1.0] }
    ];
    for (const s of baseSeams) {
        const m = markNamedPart(makeMesh(s.name, prismGeo, matIron));
        m.position.set(s.pos[0], s.pos[1], s.pos[2]);
        m.rotation.set(s.rot[0], s.rot[1], s.rot[2]);
        m.scale.set(s.sc[0], s.sc[1], s.sc[2]);
        animGroup.add(m);
    }

    // Standard tier protruding ore clusters
    if (L.isStandard) {
        const stdNuggets = [
            { name: 'iron_nugget_hero_f', pos: [0.12 * L.wRatio * S, plinthTopY + 0.48 * S, 0.32 * S], rot: [0.25, 0.22, -0.45], r: 0.135 * S, sx: 1.25, sy: 0.92, sz: 0.88, seed: 31 },
            { name: 'iron_nugget_shoulder', pos: [-0.26 * L.wRatio * S, plinthTopY + 0.52 * S, 0.18 * S], rot: [-0.14, -0.58, 0.36], r: 0.12 * S, sx: 1.15, sy: 0.88, sz: 0.95, seed: 32 },
            { name: 'iron_nugget_ridge_r', pos: [-0.46 * L.wRatio * S, plinthTopY + 0.36 * S, -0.02 * S], rot: [0.16, -1.12, 0.28], r: 0.115 * S, sx: 1.18, sy: 0.85, sz: 0.90, seed: 33 },
            { name: 'iron_nugget_back_hi', pos: [0.18 * L.wRatio * S, plinthTopY + 0.52 * S, -0.28 * S], rot: [-0.22, 2.55, -0.32], r: 0.13 * S, sx: 1.22, sy: 0.94, sz: 0.86, seed: 34 },
            { name: 'iron_nugget_top_crest', pos: [-0.06 * L.wRatio * S, plinthTopY + 0.96 * S, -0.08 * S], rot: [-0.88, 0.44, 0.18], r: 0.11 * S, sx: 1.12, sy: 0.90, sz: 0.92, seed: 35 }
        ];
        for (const n of stdNuggets) {
            const raw = makeSmoothBlob(n.r, { wSeg: 6, hSeg: 5, amp: 0.20, scaleX: n.sx, scaleY: n.sy, scaleZ: n.sz, seed: n.seed });
            const m = makeMesh(n.name, bakeConvexEdgeHighlight(makeFaceted(raw), 0.22), matIron);
            m.position.set(n.pos[0], n.pos[1], n.pos[2]);
            m.rotation.set(n.rot[0], n.rot[1], n.rot[2]);
            animGroup.add(m);
        }
    }

    // Rich motherlode tier: extra high-grade iron seams + loose mined ore chunks on plinth
    if (L.isRich) {
        const richSeams = [
            { name: 'iron_motherlode_1', pos: [0.24 * L.wRatio * S, plinthTopY + 0.66 * S, 0.14 * S], rot: [-0.18, 0.72, -0.52], sc: [1.18, 0.95, 1.15] },
            { name: 'iron_motherlode_2', pos: [-0.20 * L.wRatio * S, plinthTopY + 0.74 * S, -0.22 * S], rot: [-0.34, -2.42, 0.42], sc: [1.12, 0.92, 1.10] },
            { name: 'iron_motherlode_3', pos: [0.36 * L.wRatio * S, plinthTopY + 0.26 * S, -0.18 * S], rot: [0.12, 2.08, -0.26], sc: [1.05, 0.88, 1.05] }
        ];
        for (const rs of richSeams) {
            const m = makeMesh(rs.name, prismGeo, matIron);
            m.position.set(rs.pos[0], rs.pos[1], rs.pos[2]);
            m.rotation.set(rs.rot[0], rs.rot[1], rs.rot[2]);
            m.scale.set(rs.sc[0], rs.sc[1], rs.sc[2]);
            animGroup.add(m);
        }

        const looseChunks = [
            { name: 'mined_ore_chunk_1', pos: [0.22 * L.wRatio * S, plinthTopY + 0.055 * S, 0.52 * S], r: 0.085 * S, seed: 51 },
            { name: 'mined_ore_chunk_2', pos: [-0.26 * L.wRatio * S, plinthTopY + 0.048 * S, 0.48 * S], r: 0.072 * S, seed: 52 },
            { name: 'mined_ore_chunk_3', pos: [0.44 * L.wRatio * S, plinthTopY + 0.050 * S, -0.34 * S], r: 0.076 * S, seed: 53 }
        ];
        for (const ch of looseChunks) {
            const raw = makeSmoothBlob(ch.r, { wSeg: 6, hSeg: 5, amp: 0.22, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.1, seed: ch.seed });
            const m = makeMesh(ch.name, bakeConvexEdgeHighlight(makeFaceted(raw), 0.22), matIron);
            m.position.set(ch.pos[0], ch.pos[1], ch.pos[2]);
            m.rotation.set(0.12 * (rand() - 0.5), rand() * Math.PI, 0.12 * (rand() - 0.5));
            animGroup.add(m);
        }

        // Subtle localized mineral glint crystals (<= 10% accent rule)
        const glintGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.036 * S, { wSeg: 5, hSeg: 4, amp: 0.14, scaleX: 0.8, scaleY: 1.45, scaleZ: 0.8, seed: 61 })), 0.18);
        for (const [gi, gx, gy, gz, rx, rz] of [
            [1, 0.16 * L.wRatio * S, plinthTopY + 0.55 * S, 0.38 * S, 0.35, -0.25],
            [2, -0.18 * L.wRatio * S, plinthTopY + 0.68 * S, -0.34 * S, -0.38, 0.22]
        ]) {
            const gl = makeMesh(`ore_glint_crystal_${gi}`, glintGeo, matGlow, false);
            gl.position.set(gx, gy, gz);
            gl.rotation.set(rx, 0.4 * gi, rz);
            animGroup.add(gl);
        }
        glintGeo.dispose();
    }
    prismGeo.dispose();

    // 5. Ground Scatter Scree Stones & Plump Vinyl Moss Tufts (strictly clamped inside plinth)
    const screeSpecs = [
        { name: 'scree_stone_1', pos: [0.58 * L.wRatio * S, plinthTopY + 0.045 * S, 0.36 * S], r: 0.095 * S, seed: 71 },
        { name: 'scree_stone_2', pos: [-0.56 * L.wRatio * S, plinthTopY + 0.052 * S, 0.28 * S], r: 0.105 * S, seed: 72 },
        { name: 'scree_stone_3', pos: [-0.46 * L.wRatio * S, plinthTopY + 0.048 * S, -0.46 * S], r: 0.098 * S, seed: 73 },
        { name: 'scree_stone_4', pos: [0.18 * L.wRatio * S, plinthTopY + 0.044 * S, -0.54 * S], r: 0.088 * S, seed: 74 }
    ];
    for (const sc of screeSpecs) {
        const raw = makeSmoothBlob(sc.r, { wSeg: 6, hSeg: 5, amp: 0.18, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.15, seed: sc.seed });
        const m = makeMesh(sc.name, bakeConvexEdgeHighlight(makeFaceted(raw), 0.12), matRockDark);
        m.position.set(sc.pos[0], sc.pos[1], sc.pos[2]);
        m.rotation.set(0.08 * (rand() - 0.5), rand() * Math.PI, 0.08 * (rand() - 0.5));
        animGroup.add(m);
    }

    const mossSpecs = [
        { name: 'moss_tuft_1', pos: [-0.36 * L.wRatio * S, plinthTopY + 0.08 * S, 0.38 * S], r: 0.11 * S, sx: 1.35, sy: 0.62, sz: 1.1, seed: 81 },
        { name: 'moss_tuft_2', pos: [0.34 * L.wRatio * S, plinthTopY + 0.14 * S, -0.38 * S], r: 0.12 * S, sx: 1.25, sy: 0.65, sz: 1.15, seed: 82 },
        { name: 'moss_tuft_3', pos: [-0.40 * L.wRatio * S, plinthTopY + 0.42 * S, -0.22 * S], r: 0.09 * S, sx: 1.2, sy: 0.58, sz: 1.0, seed: 83 }
    ];
    for (const ms of mossSpecs) {
        const m = makeMesh(ms.name, makeSmoothBlob(ms.r, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: ms.seed }), matMoss);
        m.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
        animGroup.add(m);
    }

    // 6. Hero Asymmetric Prospector Gear (Wedged Pickaxe + Survey Stake & Cave Lantern + 512px Assay Plaque)
    if (L.hasGear) {
        // 6A. Wedged Miner's Pickaxe embedded into right-front iron seam
        const pickBase = [0.22 * L.wRatio * S, plinthTopY + 0.64 * S, 0.18 * S];
        const pickEnd = [0.64 * L.wRatio * S, plinthTopY + 1.08 * S, 0.40 * S];
        const pickHandle = markNamedPart(makeMesh('miners_pickaxe_handle', makeTaperedTube([
            pickBase,
            [0.42 * L.wRatio * S, plinthTopY + 0.87 * S, 0.30 * S],
            pickEnd
        ], [0.028 * S, 0.025 * S, 0.030 * S], 10, 8), matWood));
        animGroup.add(pickHandle);

        const pickCollar = makeMesh('miners_pickaxe_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.09 * S, 0.09 * S, 0.02 * S, 2, 2.5)), matDarkIron);
        pickCollar.position.set(pickBase[0] + 0.04 * S, pickBase[1] + 0.04 * S, pickBase[2] + 0.02 * S);
        pickCollar.rotation.set(0.32, 0.45, -0.78);
        animGroup.add(pickCollar);

        const pickHeadPts = [
            [-0.24 * S, -0.05 * S],
            [-0.08 * S, 0.045 * S],
            [0.08 * S, 0.045 * S],
            [0.24 * S, -0.05 * S],
            [0.22 * S, -0.075 * S],
            [0.06 * S, -0.01 * S],
            [-0.06 * S, -0.01 * S],
            [-0.22 * S, -0.075 * S]
        ];
        const pickHead = markNamedPart(makeMesh('miners_pickaxe_head', bakeConvexEdgeHighlight(makeBeveledExtrude(pickHeadPts, 0.048 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 })), matDarkIron));
        pickHead.position.set(pickBase[0] + 0.04 * S, pickBase[1] + 0.04 * S, pickBase[2] + 0.02 * S);
        pickHead.rotation.set(0.32, 0.45, -0.78);
        animGroup.add(pickHead);

        const ferruleGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.036 * S, 0.045 * S], [0, 0.045 * S]
        ], 10);
        const pickPommel = makeMesh('miners_pickaxe_pommel', ferruleGeo, matBrass);
        pickPommel.position.set(pickEnd[0], pickEnd[1], pickEnd[2]);
        pickPommel.rotation.set(0.45, 0.25, -0.68);
        animGroup.add(pickPommel);
        ferruleGeo.dispose();

        // 6B. Prospector's Survey Stake + Hanging Brass Lantern + Assay Sign (clamped inside plinth)
        const stakeX = -0.54 * L.wRatio * S;
        const stakeZ = 0.42 * S;
        const stakeH = 0.74 * S;
        const stake = markNamedPart(makeMesh('mining_survey_stake', makeRoundedBox(0.08 * S, stakeH, 0.08 * S, 0.018 * S, 2, 2.5, 0.86), matWood));
        stake.position.set(stakeX, plinthTopY + stakeH * 0.5 - 0.03 * S, stakeZ);
        stake.rotation.set(0.04, 0.22, 0.05);
        animGroup.add(stake);

        const hookTopY = plinthTopY + stakeH - 0.08 * S;
        const lanternX = stakeX + 0.19 * S;
        const lanternZ = stakeZ + 0.06 * S;
        makeStrutBetween('lantern_hook_arm', [stakeX, hookTopY, stakeZ], [lanternX, hookTopY, lanternZ], 0.016 * S, matDarkIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_hang_link', [lanternX, hookTopY, lanternZ], [lanternX, hookTopY - 0.11 * S, lanternZ], 0.011 * S, matDarkIron, { parent: animGroup, embed: 0.015 * S });

        const lantCapY = hookTopY - 0.13 * S;
        const lantBaseY = lantCapY - 0.16 * S;
        const lantCap = makeMesh('cave_lantern_cap', makeLatheProfile([
            [0, 0], [0.085 * S, 0], [0.062 * S, 0.045 * S], [0.024 * S, 0.075 * S], [0, 0.08 * S]
        ], 10), matBrass);
        lantCap.position.set(lanternX, lantCapY, lanternZ);
        animGroup.add(lantCap);

        const lantBase = makeMesh('cave_lantern_base', makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.078 * S, 0.036 * S], [0, 0.036 * S]
        ], 10), matBrass);
        lantBase.position.set(lanternX, lantBaseY, lanternZ);
        animGroup.add(lantBase);

        const lantCore = markNamedPart(makeMesh('cave_lantern_core', makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.92, scaleY: 1.35, scaleZ: 0.92, seed: 91 }), matGlow, false));
        lantCore.position.set(lanternX, lantBaseY + 0.095 * S, lanternZ);
        animGroup.add(lantCore);

        const rCage = 0.064 * S;
        for (let ci = 0; ci < 3; ci++) {
            const ang = (ci / 3) * Math.PI * 2 + 0.35;
            const cx = lanternX + Math.cos(ang) * rCage;
            const cz = lanternZ + Math.sin(ang) * rCage;
            makeStrutBetween(`cave_lantern_bar_${ci + 1}`, [cx, lantBaseY + 0.025 * S, cz], [cx, lantCapY + 0.01 * S, cz], 0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
        }

        // 512px Assay Plaque Decal bolted to stake
        const plaque = markNamedPart(makeMesh('assay_sign_plaque', makeRoundedBox(0.24 * S, 0.16 * S, 0.032 * S, 0.01 * S, 2, 2.5), matWood));
        plaque.position.set(stakeX + 0.01 * S, plinthTopY + 0.36 * S, stakeZ + 0.048 * S);
        plaque.rotation.y = 0.22;
        animGroup.add(plaque);

        const assayMat = makeCanvasDecal('mat_ore_assay_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#4B321C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#E8D8BE';
            ctx2d.font = 'bold 118px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('Fe-56', w * 0.5, h * 0.40, w - 80);
            ctx2d.fillStyle = '#D4A24C';
            ctx2d.font = 'bold 58px sans-serif';
            ctx2d.fillText('IRON VEIN', w * 0.5, h * 0.74, w - 80);
        }, { width: 512, height: 340, roughness: 0.56, metalness: 0.10 });
        mountSurfaceDecal('assay_sign_label', plaque, assayMat, [0.20 * S, 0.13 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    // 7. Standard Sockets & Low-Poly Analytical Colliders
    addSocket('front_entry', animGroup, [0, plinthTopY, L.plinthRz + 0.12 * S], [0, 0, 0], { accepts: ['tool', 'vfx_impact'] });
    addSocket('top_stack', animGroup, [0, plinthTopY + L.mainH * 0.88, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([cragMain, cragFlankL, cragFlankR, cragRear], { name: 'col_ore_rock_mass', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(plinth, { name: 'col_ore_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}