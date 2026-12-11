// Asset: modular_cave_rock_wall_straight | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// 2m seamless modular cave rock wall with 3-tier strata, timber shoring, crystal veins & miner lantern

export const meta = {
    id: 'modular_cave_rock_wall_straight',
    name: 'Modular Cave Rock Wall Straight',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'mine_support'],
    sceneTags: ['cave', 'mining', 'rock', 'wall', 'modular', 'straight', 'underground'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'basalt_slate', options: ['basalt_slate', 'sandstone_cavern', 'obsidian_crystal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        rockRelief: { type: 'number', group: 'proportion', default: 0.16, min: 0.08, max: 0.24, step: 0.04 },
        timberSupport: { type: 'boolean', group: 'structure', default: true },
        hasOreVeins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Basalt Mine Wall',
            values: { colorway: 'basalt_slate', accentColor: '', wallHeight: 3.0, rockRelief: 0.16, timberSupport: true, hasOreVeins: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Cavern',
            values: { colorway: 'basalt_slate', accentColor: '', wallHeight: 2.6, rockRelief: 0.08, timberSupport: false, hasOreVeins: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Sandstone Shoring',
            values: { colorway: 'sandstone_cavern', accentColor: '', wallHeight: 3.4, rockRelief: 0.24, timberSupport: true, hasOreVeins: true, nightMode: false }
        },
        night_or_state: {
            label: 'Glowing Obsidian Vein',
            values: { colorway: 'obsidian_crystal', accentColor: '#00E5FF', wallHeight: 3.0, rockRelief: 0.20, timberSupport: true, hasOreVeins: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Natural Sandstone Vein',
            values: { colorway: 'sandstone_cavern', accentColor: '#FF9E2C', wallHeight: 3.2, rockRelief: 0.16, timberSupport: false, hasOreVeins: true, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_cave_rock_wall_corner',
        'modular_cave_tunnel_arch',
        'mining_ore_cart',
        'cave_crystal_cluster'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['basalt_slate', 'sandstone_cavern', 'obsidian_crystal'], 'basalt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const rockRelief = clamp(options.rockRelief, 0.08, 0.24, 0.16);
    const timberSupport = options.timberSupport !== undefined ? Boolean(options.timberSupport) : true;
    const hasOreVeins = options.hasOreVeins !== undefined ? Boolean(options.hasOreVeins) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, rockRelief, timberSupport, hasOreVeins, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        basalt_slate: {
            rockMain: '#636B78',
            rockDark: '#474E5A',
            rockLight: '#7E8796',
            wood: '#8A5C36',
            iron: '#363D47',
            brass: '#D4A24C',
            crystal: '#00D4FF',
            lantern: '#FF9E2C'
        },
        sandstone_cavern: {
            rockMain: '#B58E65',
            rockDark: '#876545',
            rockLight: '#CFA97E',
            wood: '#6E4726',
            iron: '#3D3A36',
            brass: '#D8A852',
            crystal: '#FF9E2C',
            lantern: '#FFB347'
        },
        obsidian_crystal: {
            rockMain: '#414654',
            rockDark: '#2C303B',
            rockLight: '#5A6174',
            wood: '#5C4030',
            iron: '#2E3440',
            brass: '#C99B4E',
            crystal: '#A654FF',
            lantern: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.basalt_slate;
    const crystalHex = resolveHex(accentColor, pal.crystal);
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.42,
        dadoH: 0.44,
        crownH: 0.34,
        relief: rockRelief,
        postW: 0.145,
        postX: 0.74,
        beamH: 0.15,
        rBolt: 0.015,
        rLantern: 0.068,
        rStalactite: 0.048,
        rCrystal: 0.044
    });

    const shaftH = L.wallH - L.dadoH - L.crownH;
    const shaftCenterY = L.dadoH + shaftH * 0.5;
    const browBottomY = L.wallH - L.crownH;
    const frontFaceZ = L.wallD * 0.5;
    const backFaceZ = -L.wallD * 0.5;

    const matRockMain = makeMat('mat_cave_rock_main', 'stone_mineral', {
        color: pal.rockMain, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matRockDark = makeMat('mat_cave_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.91, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matRockLight = makeMat('mat_cave_rock_light', 'stone_mineral', {
        color: pal.rockLight, roughness: 0.85, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_mine_timber', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_mine_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_mine_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCrystal = makeMat('mat_cave_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.14, metalness: 0.18,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.28,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
        color: lanternHex, roughness: 0.12, metalness: 0.05,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.70 : 0.42,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.42,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D8F1FF', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.36, depthWrite: false
    });

    const matPlaqueDecal = makeCanvasDecal('mat_mine_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3B281A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#E8B838';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h - 42);
            ctx2d.lineTo(i * 44 + 22, h - 42);
            ctx2d.lineTo(i * 44 + 4, h - 16);
            ctx2d.lineTo(i * 44 - 18, h - 16);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF3D6';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SEC-04', w * 0.5, h * 0.36, w - 48);
        ctx2d.fillStyle = '#D9B98B';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('DEEP VEIN', w * 0.5, h * 0.63, w - 48);
    }, { width: 256, height: 192, roughness: 0.72, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.basalt_slate;
        const cHex = rHex(applied.accentColor, p.crystal);
        const lHex = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_cave_rock_main) matByName.mat_cave_rock_main.color.set(p.rockMain);
        if (matByName.mat_cave_rock_dark) matByName.mat_cave_rock_dark.color.set(p.rockDark);
        if (matByName.mat_cave_rock_light) matByName.mat_cave_rock_light.color.set(p.rockLight);
        if (matByName.mat_mine_timber) matByName.mat_mine_timber.color.set(p.wood);
        if (matByName.mat_mine_iron) matByName.mat_mine_iron.color.set(p.iron);
        if (matByName.mat_mine_brass) matByName.mat_mine_brass.color.set(p.brass);
        if (matByName.mat_cave_crystal) {
            matByName.mat_cave_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_cave_crystal, cHex, 0.28);
            setNightEmissive(matByName.mat_cave_crystal, cHex, 1.50);
        }
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(lHex);
            setDayEmissive(matByName.mat_lantern_core, lHex, 0.42);
            setNightEmissive(matByName.mat_lantern_core, lHex, 1.70);
        }
    });

    // 1. Primary 3-Tier Seamless 2.000m Mating Structure (non-overlapping Y tiers, flatAxes: ['x'])
    const dadoGeo = makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: 2.3, flatAxes: ['x'] });
    const wallDado = markNamedPart(makeMesh('wall_base_dado', dadoGeo, matRockDark));
    wallDado.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(wallDado);
    dadoGeo.dispose();

    const coreGeo = makeRoundedBox(L.wallW, shaftH, L.wallD, 0.012, { segments: 1, smoothness: 2.3, flatAxes: ['x'] });
    const wallCore = markNamedPart(makeMesh('wall_core_shaft', coreGeo, matRockMain));
    wallCore.position.set(0, shaftCenterY, 0);
    animGroup.add(wallCore);
    coreGeo.dispose();

    const browGeo = makeRoundedBox(L.wallW, L.crownH, L.wallD + 0.10, 0.016, { segments: 1, smoothness: 2.3, flatAxes: ['x'] });
    const wallBrow = markNamedPart(makeMesh('wall_upper_brow', browGeo, matRockDark));
    wallBrow.position.set(0, browBottomY + L.crownH * 0.5, 0);
    animGroup.add(wallBrow);
    browGeo.dispose();

    // Recessed mid-wall geological strata niche (proud of core wall face, zero Z-fighting)
    const nicheD = 0.075;
    const nicheRecess = 0.052;
    const nicheGeo = makeRecessedPanel(0.96, Math.min(1.18, shaftH * 0.56), nicheD, 0.08, nicheRecess, 0.012, { face: '+z' });
    const wallNiche = markNamedPart(makeMesh('wall_rock_niche', nicheGeo, matRockDark));
    wallNiche.position.set(0.06, shaftCenterY + 0.04, frontFaceZ + nicheD * 0.5 - 0.012);
    animGroup.add(wallNiche);
    nicheGeo.dispose();

    // 2. Sculpted Rock Strata & Chiseled Boulders (Front +Z, Back -Z, Top +Y; all strictly |x| <= 0.94m)
    const frontRockSpecs = [
        { name: 'rock_stratum_front_1', x: -0.52, y: L.dadoH + shaftH * 0.24, r: 0.26, sx: 1.45, sy: 0.95, sz: 0.58 + L.relief * 1.4, mat: matRockMain, s: 11 },
        { name: 'rock_stratum_front_2', x: 0.48, y: L.dadoH + shaftH * 0.30, r: 0.24, sx: 1.50, sy: 0.88, sz: 0.54 + L.relief * 1.3, mat: matRockLight, s: 23 },
        { name: 'rock_stratum_front_3', x: -0.18, y: L.dadoH + shaftH * 0.72, r: 0.25, sx: 1.65, sy: 0.82, sz: 0.52 + L.relief * 1.4, mat: matRockLight, s: 37 },
        { name: 'rock_stratum_front_4', x: 0.56, y: L.dadoH + shaftH * 0.78, r: 0.21, sx: 1.35, sy: 0.92, sz: 0.50 + L.relief * 1.2, mat: matRockMain, s: 49 },
        { name: 'rock_stratum_front_5', x: -0.62, y: L.dadoH + shaftH * 0.66, r: 0.19, sx: 1.22, sy: 1.10, sz: 0.48 + L.relief * 1.1, mat: matRockDark, s: 61 },
        { name: 'rock_stratum_front_6', x: 0.02, y: L.dadoH + shaftH * 0.18, r: 0.21, sx: 1.60, sy: 0.72, sz: 0.46 + L.relief * 1.2, mat: matRockMain, s: 73 }
    ];
    for (const sp of frontRockSpecs) {
        const rawGeo = makeSmoothBlob(sp.r, { wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.2, scaleX: sp.sx, scaleY: sp.sy, scaleZ: sp.sz, seed: sp.s });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawGeo), 0.14, 0.34);
        const mesh = makeMesh(sp.name, rockGeo, sp.mat);
        mesh.position.set(sp.x, sp.y, frontFaceZ + L.relief * 0.16);
        mesh.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.10, (rand() - 0.5) * 0.08);
        animGroup.add(mesh);
        rockGeo.dispose();
    }

    const backRockSpecs = [
        { name: 'rock_stratum_back_1', x: -0.44, y: L.dadoH + shaftH * 0.34, r: 0.25, sx: 1.55, sy: 0.95, sz: 0.52 + L.relief * 1.2, mat: matRockMain, s: 83 },
        { name: 'rock_stratum_back_2', x: 0.46, y: L.dadoH + shaftH * 0.62, r: 0.24, sx: 1.48, sy: 0.92, sz: 0.50 + L.relief * 1.1, mat: matRockLight, s: 97 },
        { name: 'rock_stratum_back_3', x: -0.32, y: L.dadoH + shaftH * 0.78, r: 0.21, sx: 1.45, sy: 0.80, sz: 0.48 + L.relief * 1.0, mat: matRockDark, s: 109 },
        { name: 'rock_stratum_back_4', x: 0.22, y: L.dadoH + shaftH * 0.22, r: 0.22, sx: 1.62, sy: 0.76, sz: 0.48 + L.relief * 1.1, mat: matRockMain, s: 121 }
    ];
    for (const sp of backRockSpecs) {
        const rawGeo = makeSmoothBlob(sp.r, { wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.1, scaleX: sp.sx, scaleY: sp.sy, scaleZ: sp.sz, seed: sp.s });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawGeo), 0.12, 0.35);
        const mesh = makeMesh(sp.name, rockGeo, sp.mat);
        mesh.position.set(sp.x, sp.y, backFaceZ - L.relief * 0.14);
        mesh.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.10, (rand() - 0.5) * 0.08);
        animGroup.add(mesh);
        rockGeo.dispose();
    }

    // Top crown ridge boulders (rich top_down silhouette, strictly inside x in [-0.90, +0.90])
    const topCrownSpecs = [
        { name: 'rock_crown_cap_1', x: -0.50, z: 0.02, r: 0.19, sx: 1.55, sy: 0.62, sz: 1.15, mat: matRockLight, s: 137 },
        { name: 'rock_crown_cap_2', x: 0.08, z: -0.02, r: 0.21, sx: 1.65, sy: 0.68, sz: 1.20, mat: matRockMain, s: 149 },
        { name: 'rock_crown_cap_3', x: 0.58, z: 0.03, r: 0.17, sx: 1.38, sy: 0.58, sz: 1.08, mat: matRockDark, s: 163 }
    ];
    for (const sp of topCrownSpecs) {
        const rawGeo = makeSmoothBlob(sp.r, { wSeg: 7, hSeg: 5, amp: 0.16, freq: 2.3, scaleX: sp.sx, scaleY: sp.sy, scaleZ: sp.sz, seed: sp.s });
        const capGeo = bakeConvexEdgeHighlight(makeFaceted(rawGeo), 0.13, 0.34);
        const cap = makeMesh(sp.name, capGeo, sp.mat);
        cap.position.set(sp.x, L.wallH - 0.03, sp.z);
        cap.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.06);
        animGroup.add(cap);
        capGeo.dispose();
    }

    // Horizontal fractured rock ledges (2 secondary strata shelves)
    const ledgeProfile = [[-0.36, 0.05], [0.34, 0.065], [0.40, -0.04], [-0.38, -0.055]];
    const ledgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ledgeProfile, 0.14 + L.relief * 0.4, 0.014, { axis: 'z', cornerRadius: 0.014 }), 0.12, 0.35);
    const ledgeFront = makeMesh('rock_strata_ledge_front', ledgeGeo, matRockLight);
    ledgeFront.position.set(-0.26, L.dadoH + shaftH * 0.48, frontFaceZ + 0.02);
    ledgeFront.rotation.z = 0.045;
    animGroup.add(ledgeFront);

    const ledgeBack = makeMesh('rock_strata_ledge_back', ledgeGeo, matRockLight);
    ledgeBack.position.set(0.24, L.dadoH + shaftH * 0.50, backFaceZ - 0.02);
    ledgeBack.rotation.z = -0.04;
    animGroup.add(ledgeBack);
    ledgeGeo.dispose();

    // Base scree / talus boulders seated on floor (y >= 0, embedded into wall_base_dado)
    const screeSpecs = [
        { name: 'scree_boulder_1', x: -0.46, z: frontFaceZ + 0.09, r: 0.14, sx: 1.35, sy: 0.78, sz: 1.05, mat: matRockMain, s: 179 },
        { name: 'scree_boulder_2', x: 0.34, z: frontFaceZ + 0.11, r: 0.16, sx: 1.42, sy: 0.84, sz: 1.08, mat: matRockLight, s: 191 },
        { name: 'scree_boulder_3', x: -0.08, z: backFaceZ - 0.10, r: 0.15, sx: 1.38, sy: 0.80, sz: 1.02, mat: matRockDark, s: 211 },
        { name: 'scree_boulder_4', x: 0.52, z: backFaceZ - 0.09, r: 0.13, sx: 1.28, sy: 0.74, sz: 0.98, mat: matRockMain, s: 223 }
    ];
    for (const sp of screeSpecs) {
        const rawGeo = makeSmoothBlob(sp.r, { wSeg: 6, hSeg: 5, amp: 0.17, freq: 2.4, scaleX: sp.sx, scaleY: sp.sy, scaleZ: sp.sz, seed: sp.s });
        const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(rawGeo), 0.11, 0.36);
        const boulder = makeMesh(sp.name, boulderGeo, sp.mat);
        boulder.position.set(sp.x, sp.r * sp.sy * 0.72, sp.z);
        boulder.rotation.set(0, (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.06);
        animGroup.add(boulder);
        boulderGeo.dispose();
    }

    // Hanging cave stalactites under upper brow overhang (watertight LatheProfile + Faceted)
    const stalactiteSpecs = [
        { name: 'cave_stalactite_1', x: -0.34, z: frontFaceZ + 0.025, h: 0.28, rTop: L.rStalactite * 1.1 },
        { name: 'cave_stalactite_2', x: 0.26, z: frontFaceZ + 0.02, h: 0.22, rTop: L.rStalactite * 0.9 },
        { name: 'cave_stalactite_3', x: -0.14, z: backFaceZ - 0.022, h: 0.24, rTop: L.rStalactite * 0.95 }
    ];
    for (const st of stalactiteSpecs) {
        const pairs = [
            [0, -st.h],
            [st.rTop * 0.24, -st.h * 0.65],
            [st.rTop * 0.62, -st.h * 0.28],
            [st.rTop, 0.04],
            [0, 0.04]
        ];
        const stGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pairs, 6)), 0.12, 0.35);
        const stMesh = makeMesh(st.name, stGeo, matRockLight);
        stMesh.position.set(st.x, browBottomY + 0.02, st.z);
        animGroup.add(stMesh);
        stGeo.dispose();
    }

    // 3. Structure Option A: Heavy Mine-Shaft Timber Shoring + Iron Hardware + Miner Lantern + Stencil Plaque
    if (timberSupport) {
        const postH = browBottomY + 0.04;
        const postZ = frontFaceZ + 0.08 + L.relief * 0.22;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.014, 2, 2.5), 0.08, 0.38);
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024, 0.068, L.postW + 0.024, 0.008, 1, 2.7), 0.12, 0.32);
        const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.028, 6);
        boltGeo.rotateX(Math.PI * 0.5);

        let leftPostMesh = null;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.postX;

            const post = markNamedPart(makeMesh(`timber_post_${tag}`, postGeo, matWood));
            post.position.set(px, postH * 0.5, postZ);
            animGroup.add(post);
            if (sgn > 0) leftPostMesh = post;

            // Stone/iron footing shoe
            const shoe = makeMesh(`timber_shoe_${tag}`, strapGeo, matIron);
            shoe.position.set(px, 0.10, postZ);
            animGroup.add(shoe);

            // Upper iron collar strap
            const collar = makeMesh(`timber_collar_${tag}`, strapGeo, matIron);
            collar.position.set(px, browBottomY - L.beamH - 0.05, postZ);
            animGroup.add(collar);

            // Chunky iron bolts on collar
            const bolt = makeMesh(`timber_bolt_${tag}`, boltGeo, matIron);
            bolt.position.set(px, browBottomY - L.beamH - 0.05, postZ + L.postW * 0.5 + 0.014);
            animGroup.add(bolt);

            // Diagonal knee brace from post up into top lintel beam
            const braceA = [px - sgn * (L.postW * 0.35), browBottomY - L.beamH - 0.44, postZ];
            const braceB = [px - sgn * 0.38, browBottomY - L.beamH * 0.55, postZ];
            makeStrutBetween(`timber_brace_${tag}`, braceA, braceB, 0.048, matWood, { embed: 0.03, radialSeg: 6, parent: animGroup });
        }
        postGeo.dispose();
        strapGeo.dispose();
        boltGeo.dispose();

        // Top horizontal lintel beam spanning between posts (strictly |x| <= 0.88m)
        const beamW = L.postX * 2 + L.postW + 0.10;
        const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(beamW, L.beamH, L.postW + 0.02, 0.014, 2, 2.5), 0.08, 0.38);
        const topBeam = markNamedPart(makeMesh('timber_top_beam', beamGeo, matWood));
        topBeam.position.set(0, browBottomY - L.beamH * 0.5 + 0.02, postZ);
        animGroup.add(topBeam);
        beamGeo.dispose();

        // Wooden sector warning plaque mounted on the left timber post (+Z face)
        if (leftPostMesh) {
            const plaqueW = 0.24;
            const plaqueH = 0.18;
            const plaqueGeo = makeRoundedBox(plaqueW, plaqueH, 0.022, 0.006, 1, 2.6);
            const plaque = markNamedPart(makeMesh('mine_sector_plaque', plaqueGeo, matWood));
            plaque.position.set(L.postX, 1.48, postZ + L.postW * 0.5 + 0.008);
            animGroup.add(plaque);
            plaqueGeo.dispose();

            mountSurfaceDecal('mine_sector_decal', plaque, matPlaqueDecal, [plaqueW * 0.92, plaqueH * 0.90], {
                face: '+z',
                surfaceOffset: 0.0045,
                conformToSurface: 'auto',
                parent: animGroup
            });
        }

        // Asymmetric hanging brass miner's lantern on right timber post (-X side)
        const lanternX = -L.postX + 0.17;
        const lanternY = 1.76;
        const lanternZ = postZ + 0.06;

        makeStrutBetween(
            'lantern_hook_arm',
            [-L.postX, lanternY + 0.16, postZ],
            [lanternX, lanternY + 0.16, lanternZ],
            0.014,
            matIron,
            { embed: 0.025, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween(
            'lantern_hook_drop',
            [lanternX, lanternY + 0.16, lanternZ],
            [lanternX, lanternY + 0.08, lanternZ],
            0.010,
            matIron,
            { embed: 0.015, radialSeg: 6, parent: animGroup }
        );

        const capPairs = [
            [0, 0.095],
            [L.rLantern * 0.45, 0.082],
            [L.rLantern * 1.12, 0.045],
            [L.rLantern * 0.92, 0.032],
            [0, 0.032]
        ];
        const lanternCapGeo = makeLatheProfile(capPairs, 8);
        const lanternCap = markNamedPart(makeMesh('miner_lantern_cap', lanternCapGeo, matBrass));
        lanternCap.position.set(lanternX, lanternY, lanternZ);
        animGroup.add(lanternCap);
        lanternCapGeo.dispose();

        const basePairs = [
            [0, -0.105],
            [L.rLantern * 1.05, -0.105],
            [L.rLantern * 0.95, -0.072],
            [0, -0.072]
        ];
        const lanternBaseGeo = makeLatheProfile(basePairs, 8);
        const lanternBase = makeMesh('miner_lantern_base', lanternBaseGeo, matBrass);
        lanternBase.position.set(lanternX, lanternY, lanternZ);
        animGroup.add(lanternBase);
        lanternBaseGeo.dispose();

        const glassPairs = [
            [0, -0.074],
            [L.rLantern * 0.78, -0.074],
            [L.rLantern * 0.84, -0.02],
            [L.rLantern * 0.76, 0.035],
            [0, 0.035]
        ];
        const lanternGlassGeo = makeLatheProfile(glassPairs, 8);
        const lanternGlass = makeMesh('miner_lantern_glass', lanternGlassGeo, matGlass, false);
        lanternGlass.position.set(lanternX, lanternY, lanternZ);
        animGroup.add(lanternGlass);
        lanternGlassGeo.dispose();

        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.42, 0));
        const lanternCore = makeMesh('miner_lantern_core', coreGeo, matLanternCore, false);
        lanternCore.position.set(lanternX, lanternY - 0.02, lanternZ);
        animGroup.add(lanternCore);
        coreGeo.dispose();
    }

    // 4. Structure Option B: Glowing Mineral Crystal Clusters & Embedded Ore Nuggets
    if (hasOreVeins) {
        const crystalSpecs = [
            { name: 'crystal_prism_1', x: 0.14, y: shaftCenterY - 0.02, z: frontFaceZ + 0.04, h: 0.30, r: L.rCrystal * 1.15, rx: 0.58, ry: 0.18, rz: -0.32 },
            { name: 'crystal_prism_2', x: 0.24, y: shaftCenterY + 0.08, z: frontFaceZ + 0.03, h: 0.22, r: L.rCrystal * 0.85, rx: 0.48, ry: 0.32, rz: -0.58 },
            { name: 'crystal_prism_3', x: 0.04, y: shaftCenterY + 0.06, z: frontFaceZ + 0.03, h: 0.19, r: L.rCrystal * 0.78, rx: 0.65, ry: -0.22, rz: 0.24 },
            { name: 'crystal_prism_4', x: -0.36, y: L.dadoH + 0.18, z: frontFaceZ + 0.06, h: 0.24, r: L.rCrystal * 0.96, rx: 0.52, ry: -0.28, rz: 0.40 },
            { name: 'crystal_prism_5', x: -0.26, y: L.dadoH + 0.12, z: frontFaceZ + 0.07, h: 0.17, r: L.rCrystal * 0.74, rx: 0.68, ry: 0.15, rz: 0.12 },
            { name: 'crystal_prism_6', x: 0.28, y: shaftCenterY + 0.12, z: backFaceZ - 0.04, h: 0.24, r: L.rCrystal * 0.92, rx: -0.55, ry: 0.25, rz: -0.30 }
        ];
        for (const cr of crystalSpecs) {
            const cPairs = [
                [0, -0.05],
                [cr.r * 0.85, -0.05],
                [cr.r, cr.h * 0.64],
                [0, cr.h]
            ];
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(cPairs, 6)), 0.18, 0.28);
            const cMesh = markNamedPart(makeMesh(cr.name, cGeo, matCrystal));
            cMesh.position.set(cr.x, cr.y, cr.z);
            cMesh.rotation.set(cr.rx, cr.ry, cr.rz);
            animGroup.add(cMesh);
            cGeo.dispose();
        }

        const oreSpecs = [
            { name: 'ore_nugget_1', x: -0.14, y: shaftCenterY - 0.12, z: frontFaceZ + 0.045, r: 0.052 },
            { name: 'ore_nugget_2', x: 0.42, y: L.dadoH + 0.14, z: frontFaceZ + 0.055, r: 0.046 },
            { name: 'ore_nugget_3', x: -0.22, y: shaftCenterY + 0.24, z: backFaceZ - 0.045, r: 0.048 }
        ];
        for (const ore of oreSpecs) {
            const oGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(ore.r, 0)), 0.14, 0.32);
            const oMesh = makeMesh(ore.name, oGeo, matBrass);
            oMesh.position.set(ore.x, ore.y, ore.z);
            oMesh.scale.set(1.2, 0.85, 0.72);
            animGroup.add(oMesh);
            oGeo.dispose();
        }
    }

    // 5. Standard 2m Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, shaftCenterY + 0.10, frontFaceZ + L.relief * 0.45], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([wallDado, wallCore, wallBrow], {
        name: 'col_cave_wall_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });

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