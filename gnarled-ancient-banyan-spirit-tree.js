// Asset: gnarled_ancient_banyan_spirit_tree | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Blueprint: Ancient Banyan Spirit Tree — tiered mossy stone plinth, branching bark trunk with
// flared buttress & hanging aerial prop roots, layered vinyl cloud canopy, and root-hollow spirit shrine.

export const meta = {
    id: 'gnarled_ancient_banyan_spirit_tree',
    name: 'Gnarled Ancient Banyan Spirit Tree',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_foliage', 'night_bioluminescence', 'spirit_shrine', 'equippable_sockets'],
    sceneTags: ['tree', 'banyan', 'spirit_tree', 'ancient', 'forest', 'shrine', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_spirit', options: ['emerald_spirit', 'sakura_spirit', 'autumn_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.4, step: 0.2 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasSpiritShrineAndLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Spirit Banyan',
            values: { colorway: 'emerald_spirit', accentColor: '', trunkHeight: 3.6, foliageSpread: 1.0, hasSpiritShrineAndLanterns: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Grove Sapling',
            values: { colorway: 'emerald_spirit', accentColor: '', trunkHeight: 3.0, foliageSpread: 0.85, hasSpiritShrineAndLanterns: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Autumn Sovereign',
            values: { colorway: 'autumn_amber', accentColor: '', trunkHeight: 4.4, foliageSpread: 1.2, hasSpiritShrineAndLanterns: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Sakura Shrine',
            values: { colorway: 'sakura_spirit', accentColor: '#00E5FF', trunkHeight: 3.8, foliageSpread: 1.05, hasSpiritShrineAndLanterns: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wild Blossom Canopy',
            values: { colorway: 'sakura_spirit', accentColor: '#FF9E2C', trunkHeight: 3.4, foliageSpread: 1.15, hasSpiritShrineAndLanterns: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'spirit_grove_lantern_shrine',
        'mossy_banyan_root_bridge',
        'glowing_forest_spirit_wisp',
        'ancient_elven_waystone'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, makeFaceted, makeFlaredRoof,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeStrutBetween, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_spirit', 'sakura_spirit', 'autumn_amber'], 'emerald_spirit');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.0, 4.4, 3.6);
    const foliageSpread = clamp(options.foliageSpread, 0.85, 1.2, 1.0);
    const hasSpiritShrineAndLanterns = options.hasSpiritShrineAndLanterns !== undefined ? Boolean(options.hasSpiritShrineAndLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, foliageSpread, hasSpiritShrineAndLanterns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_spirit: {
            bark: '#6B4E38', barkDark: '#4D3626', moss: '#4E9A48',
            foliageMain: '#388E4A', foliageAccent: '#6BC25A', foliageDeep: '#256438',
            stone: '#7A838C', shrineWood: '#785032', brass: '#D4A24C',
            vine: '#4B8E44', glow: '#00E5FF', mushroom: '#7AE8FF'
        },
        sakura_spirit: {
            bark: '#6E5B54', barkDark: '#4E3F3B', moss: '#5A9E54',
            foliageMain: '#E88AA4', foliageAccent: '#F8BBD0', foliageDeep: '#C65B7C',
            stone: '#848894', shrineWood: '#6E4538', brass: '#DCAC56',
            vine: '#64A258', glow: '#FF3B6B', mushroom: '#FF85A8'
        },
        autumn_amber: {
            bark: '#5E402A', barkDark: '#3F2A1B', moss: '#6D8E3E',
            foliageMain: '#D87A2E', foliageAccent: '#F0B240', foliageDeep: '#A64624',
            stone: '#7C7A74', shrineWood: '#6A4224', brass: '#CFA044',
            vine: '#7E8C38', glow: '#FF9E2C', mushroom: '#FFC266'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_spirit;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 2.25 * S,
        plinthH: 0.28 * S,
        moundH: 0.30 * S,
        moundTopY: 0.50 * S,
        trunkH: trunkHeight * S,
        rTrunk: 0.44 * S,
        spread: foliageSpread,
        shrineZ: 0.96 * S,
        shrineW: 0.72 * S,
        shrineH: 0.96 * S,
        shrineD: 0.44 * S,
        shrinePedestalTopY: 0.56 * S,
        lanternPostX: -1.26 * S,
        lanternPostZ: 1.06 * S,
        crownTopY: (trunkHeight + 1.45) * S
    });

    const matStone = makeMat('mat_banyan_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matBark = makeMat('mat_banyan_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matRoot = makeMat('mat_banyan_root', 'wood_natural', {
        color: pal.barkDark, roughness: 0.84, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matMoss = makeMat('mat_banyan_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02, aoMode: 'warm'
    });
    const matFoliageMain = makeMat('mat_banyan_foliage_main', 'primary_surface', {
        color: pal.foliageMain, roughness: 0.74, metalness: 0.02, aoMode: 'warm', aoBottom: 0.56, aoTop: 1.05
    });
    const matFoliageAccent = makeMat('mat_banyan_foliage_accent', 'secondary_trim', {
        color: pal.foliageAccent, roughness: 0.68, metalness: 0.02, aoMode: 'warm', aoBottom: 0.64, aoTop: 1.08
    });
    const matFoliageDeep = makeMat('mat_banyan_foliage_deep', 'secondary_trim', {
        color: pal.foliageDeep, roughness: 0.78, metalness: 0.02, aoMode: 'warm', aoBottom: 0.52, aoTop: 1.0
    });
    const matVine = makeMat('mat_banyan_vine', 'cloth_accent', {
        color: pal.vine, roughness: 0.76, metalness: 0.02
    });
    const matShrineWood = makeMat('mat_banyan_shrine_wood', 'wood_natural', {
        color: pal.shrineWood, roughness: 0.70, metalness: 0.03
    });
    const matBrass = makeMat('mat_banyan_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_banyan_glass', 'glass_clear', {
        color: '#D8F4FF', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false
    });
    const matEmissive = makeMat('mat_banyan_spirit_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matEmissive, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.15] });

    const matMushroom = makeMat('mat_banyan_mushroom', 'emissive_core', {
        color: pal.mushroom, roughness: 0.34, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, seed: seed + 17, baseColor: pal.foliageDeep, tipColor: pal.foliageAccent });
    const matFern = makeMat('mat_banyan_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.78, metalness: 0.02, aoBottom: 0.48
    });

    const runeDecalMat = makeCanvasDecal('mat_banyan_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.stone, primaryColor: '#E6C66E', accentColor: glowHex
        });
    }, {
        width: 512, height: 512, roughness: 0.42, metalness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.72, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_spirit;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_banyan_bark) matByName.mat_banyan_bark.color.set(p.bark);
        if (matByName.mat_banyan_root) matByName.mat_banyan_root.color.set(p.barkDark);
        if (matByName.mat_banyan_moss) matByName.mat_banyan_moss.color.set(p.moss);
        if (matByName.mat_banyan_foliage_main) matByName.mat_banyan_foliage_main.color.set(p.foliageMain);
        if (matByName.mat_banyan_foliage_accent) matByName.mat_banyan_foliage_accent.color.set(p.foliageAccent);
        if (matByName.mat_banyan_foliage_deep) matByName.mat_banyan_foliage_deep.color.set(p.foliageDeep);
        if (matByName.mat_banyan_stone) matByName.mat_banyan_stone.color.set(p.stone);
        if (matByName.mat_banyan_shrine_wood) matByName.mat_banyan_shrine_wood.color.set(p.shrineWood);
        if (matByName.mat_banyan_vine) matByName.mat_banyan_vine.color.set(p.vine);
        if (matByName.mat_banyan_spirit_glow) {
            matByName.mat_banyan_spirit_glow.color.set(g);
            setDayEmissive(matByName.mat_banyan_spirit_glow, g, 0.30);
            setNightEmissive(matByName.mat_banyan_spirit_glow, g, 1.55);
        }
        if (matByName.mat_banyan_mushroom) {
            matByName.mat_banyan_mushroom.color.set(p.mushroom);
            setDayEmissive(matByName.mat_banyan_mushroom, g, 0.16);
            setNightEmissive(matByName.mat_banyan_mushroom, g, 1.15);
        }
        if (matByName.mat_banyan_rune_decal) {
            setDayEmissive(matByName.mat_banyan_rune_decal, g, 0.12);
            setNightEmissive(matByName.mat_banyan_rune_decal, g, 0.72);
        }
    });

    // 1. Tiered Diorama Stone Plinth & Mossy Earth Mound (y >= 0)
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, 0.05 * S],
        [L.rPlinth * 0.99, L.plinthH - 0.05 * S],
        [L.rPlinth * 0.94, L.plinthH],
        [0, L.plinthH]
    ], lodSeg(18, 12));
    const plinthMesh = markNamedPart(makeMesh('banyan_stone_plinth', plinthGeo, matStone));
    animGroup.add(plinthMesh);

    const rMound = L.rPlinth * 0.89;
    const moundGeo = makeLatheProfile([
        [0, L.plinthH - 0.03 * S],
        [rMound, L.plinthH - 0.03 * S],
        [rMound * 0.98, L.plinthH + 0.08 * S],
        [rMound * 0.76, L.plinthH + 0.21 * S],
        [rMound * 0.42, L.moundTopY],
        [0, L.moundTopY + 0.04 * S]
    ], lodSeg(18, 12));
    const moundMesh = markNamedPart(makeMesh('banyan_moss_mound', moundGeo, matMoss));
    animGroup.add(moundMesh);

    // Perimeter mossy boulders & front stepping stones clamped strictly inside plinth
    const boulderAngles = [-2.55, -1.85, -0.78, 0.62, 1.48, 2.28];
    boulderAngles.forEach((ang, idx) => {
        const rStone = (0.20 + (idx % 3) * 0.055) * S;
        const dist = L.rPlinth * 0.76 - rStone * 0.35;
        const bGeo = makeFaceted(makeSmoothBlob(rStone, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.08, seed: seed + idx * 11
        }));
        const stone = makeMesh(`banyan_border_stone_${idx + 1}`, bakeConvexEdgeHighlight(bGeo, 0.08), matStone);
        stone.position.set(Math.sin(ang) * dist, L.plinthH + rStone * 0.32, Math.cos(ang) * dist);
        stone.rotation.set((rand() - 0.5) * 0.12, ang + rand() * 0.8, (rand() - 0.5) * 0.12);
        animGroup.add(stone);
    });

    for (const [si, sx, sz, sw, sd] of [
        [1, 0.04 * S, 1.54 * S, 0.56 * S, 0.34 * S],
        [2, -0.14 * S, 1.88 * S, 0.46 * S, 0.28 * S]
    ]) {
        const step = makeMesh(`banyan_step_slab_${si}`, makeRoundedBox(sw, 0.11 * S, sd, 0.035 * S, 2, 2.5), matStone);
        step.position.set(sx, L.plinthH + 0.06 * S, sz);
        step.rotation.y = (si === 1 ? 0.06 : -0.10);
        animGroup.add(step);
    }

    // 2. Branching Ancient Banyan Trunk + Gnarled Buttress Roots + Aerial Prop Roots
    const treeBaseY = L.moundTopY - 0.10 * S;
    const tree = makeBranchingTree('banyan_main_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunk,
        rootFlare: 1.75,
        branchCount: 6,
        subBranches: 2,
        lean: 0.12,
        seed: seed + 31
    });
    tree.group.position.set(0, treeBaseY, -0.06 * S);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    // 5 Heavy gnarled buttress roots radiating cleanly into the mossy mound
    const buttressAngles = [0.68, 1.88, 2.95, -2.18, -0.78];
    buttressAngles.forEach((ang, idx) => {
        const reach = (1.18 + (idx % 2) * 0.24) * S;
        const startY = treeBaseY + L.trunkH * (0.28 + (idx % 3) * 0.05);
        const midAng = ang + (idx % 2 === 0 ? 0.18 : -0.16);
        const pts = [
            [Math.sin(ang) * L.rTrunk * 0.45, startY, -0.06 * S + Math.cos(ang) * L.rTrunk * 0.45],
            [Math.sin(midAng) * reach * 0.48, treeBaseY + 0.42 * S, -0.06 * S + Math.cos(midAng) * reach * 0.48],
            [Math.sin(ang) * reach * 0.82, L.moundTopY + 0.04 * S, -0.06 * S + Math.cos(ang) * reach * 0.82],
            [Math.sin(ang) * reach, L.plinthH + 0.02 * S, -0.06 * S + Math.cos(ang) * reach]
        ];
        const rGeo = makeTaperedTube(pts, [0.22 * S, 0.16 * S, 0.11 * S, 0.07 * S], lodSeg(12, 8), lodSeg(8, 6), { capEnds: true });
        const rootMesh = makeMesh(`banyan_buttress_root_${idx + 1}`, rGeo, matRoot);
        animGroup.add(rootMesh);
    });

    // Signature Banyan Aerial Prop Roots descending from spreading limbs to the mossy mound
    const aerialAngles = [-2.65, -1.52, -0.88, 0.82, 1.56, 2.48];
    aerialAngles.forEach((ang, idx) => {
        const radial = Math.min(L.rPlinth * 0.72, (1.02 + (idx % 3) * 0.18) * L.spread * S);
        const topY = treeBaseY + L.trunkH * (0.72 + (idx % 2) * 0.11);
        const botY = L.plinthH + 0.04 * S;
        const midY = (topY + botY) * 0.52;
        const swayX = Math.sin(ang + 1.2) * 0.12 * S;
        const swayZ = Math.cos(ang + 1.2) * 0.12 * S;
        const pts = [
            [Math.sin(ang) * radial * 0.82, topY, -0.06 * S + Math.cos(ang) * radial * 0.82],
            [Math.sin(ang) * radial * 0.96 + swayX, midY + 0.35 * S, -0.06 * S + Math.cos(ang) * radial * 0.96 + swayZ],
            [Math.sin(ang) * radial * 1.02 - swayX * 0.5, midY - 0.35 * S, -0.06 * S + Math.cos(ang) * radial * 1.02 - swayZ * 0.5],
            [Math.sin(ang) * radial * 0.98, botY, -0.06 * S + Math.cos(ang) * radial * 0.98]
        ];
        const rAerial = (0.068 + (idx % 2) * 0.018) * S;
        const aerialGeo = makeTaperedTube(pts, [rAerial * 1.25, rAerial * 0.92, rAerial * 0.98, rAerial * 1.35], lodSeg(12, 8), lodSeg(7, 5), { capEnds: true });
        const aerialMesh = makeMesh(`banyan_aerial_root_${idx + 1}`, aerialGeo, matRoot);
        animGroup.add(aerialMesh);
    });

    // Coiling spirit vine hugging the ancient trunk
    const vineY0 = treeBaseY + 0.25 * S;
    const vineY1 = treeBaseY + L.trunkH * 0.66;
    const vineGeo = wrapRibbonOnSurface(
        (y, t) => L.rTrunk * (1.28 - 0.42 * t),
        vineY0, vineY1,
        { turns: 1.65, samples: 28, thickness: 0.055 * S, width: 0.075 * S, embed: 0.018 * S, startDeg: 35, profile: 'round' }
    );
    const vineMesh = markNamedPart(makeMesh('banyan_trunk_vine', vineGeo, matVine));
    vineMesh.position.set(0, 0, -0.06 * S);
    animGroup.add(vineMesh);

    // 3. Layered Vinyl Chibi Cloud-Puff Banyan Canopy
    const cCenter = [
        tree.canopyCenter[0],
        treeBaseY + tree.canopyCenter[1],
        -0.06 * S + tree.canopyCenter[2]
    ];
    const rCrownMain = 1.48 * L.spread * S;
    const crownMainGeo = makeSmoothBlob(rCrownMain, {
        wSeg: lodSeg(16, 10), hSeg: lodSeg(12, 8), amp: 0.13, freq: 2.2,
        scaleX: 1.24, scaleY: 0.64, scaleZ: 1.18, seed: seed + 41
    });
    const crownMain = markNamedPart(makeMesh('banyan_canopy_crown', crownMainGeo, matFoliageMain));
    crownMain.position.set(cCenter[0], cCenter[1] + 0.36 * S, cCenter[2]);
    animGroup.add(crownMain);

    const canopyMats = [matFoliageMain, matFoliageAccent, matFoliageDeep];
    const boughPuffs = [
        { ang: 0.35, dist: 1.32, dy: -0.04, r: 0.96, sx: 1.22, sy: 0.62, sz: 1.10, m: 1 },
        { ang: 1.48, dist: 1.44, dy: -0.12, r: 1.02, sx: 1.26, sy: 0.60, sz: 1.12, m: 0 },
        { ang: 2.62, dist: 1.36, dy: 0.04, r: 0.98, sx: 1.18, sy: 0.66, sz: 1.16, m: 2 },
        { ang: -2.42, dist: 1.40, dy: -0.08, r: 1.04, sx: 1.24, sy: 0.62, sz: 1.14, m: 1 },
        { ang: -1.18, dist: 1.38, dy: 0.08, r: 0.94, sx: 1.20, sy: 0.64, sz: 1.10, m: 0 },
        { ang: -0.42, dist: 0.88, dy: 0.56, r: 0.84, sx: 1.16, sy: 0.68, sz: 1.12, m: 1 },
        { ang: 2.05, dist: 0.82, dy: 0.62, r: 0.78, sx: 1.18, sy: 0.66, sz: 1.14, m: 0 }
    ];
    boughPuffs.forEach((bp, idx) => {
        const px = cCenter[0] + Math.sin(bp.ang) * bp.dist * L.spread * S;
        const py = cCenter[1] + bp.dy * S;
        const pz = cCenter[2] + Math.cos(bp.ang) * bp.dist * L.spread * S;
        const pGeo = makeSmoothBlob(bp.r * L.spread * S, {
            wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.14, freq: 2.4,
            scaleX: bp.sx, scaleY: bp.sy, scaleZ: bp.sz, seed: seed + 53 + idx * 7
        });
        const puff = makeMesh(`banyan_canopy_puff_${idx + 1}`, pGeo, canopyMats[bp.m]);
        puff.position.set(px, py, pz);
        puff.rotation.y = bp.ang * 0.5;
        animGroup.add(puff);
    });

    // Hanging canopy moss festoons embedded into outer puff undersides
    const festoonGeo = makeLatheProfile([
        [0, 0],
        [0.025 * S, 0.08 * S],
        [0.075 * S, 0.28 * S],
        [0.095 * S, 0.52 * S],
        [0.065 * S, 0.64 * S],
        [0, 0.66 * S]
    ], 8);
    const festoonAngles = [-2.2, -0.95, 0.52, 1.75, 2.75];
    festoonAngles.forEach((ang, idx) => {
        const fDist = (1.52 + (idx % 2) * 0.16) * L.spread * S;
        const fest = makeMesh(`banyan_moss_festoon_${idx + 1}`, festoonGeo, matVine);
        fest.position.set(
            cCenter[0] + Math.sin(ang) * fDist,
            cCenter[1] - 0.74 * S,
            cCenter[2] + Math.cos(ang) * fDist
        );
        fest.rotation.z = (rand() - 0.5) * 0.12;
        animGroup.add(fest);
    });
    festoonGeo.dispose();

    // 4. Grounded Understory Ferns & Bioluminescent Root Mushrooms
    const fernPositions = [
        [-0.96 * S, 0.44 * S, 0.4],
        [1.12 * S, 0.58 * S, -0.6],
        [-1.08 * S, -0.92 * S, 2.1],
        [0.92 * S, -1.04 * S, -2.4]
    ];
    fernPositions.forEach(([fx, fz, fyaw], idx) => {
        const fern = makeGroundFoliageClump(`banyan_fern_clump_${idx + 1}`, matFern, {
            blades: 7, width: 0.24 * S, height: 0.44 * S, tiltDeg: 38
        });
        fern.position.set(fx, L.plinthH + 0.12 * S, fz);
        fern.rotation.y = fyaw;
        animGroup.add(fern);
    });

    const mushStemGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.028 * S, 0.11 * S], [0.022 * S, 0.18 * S], [0, 0.19 * S]
    ], 8);
    const mushCapGeo = makeLatheProfile([
        [0, 0.15 * S], [0.095 * S, 0.16 * S], [0.088 * S, 0.22 * S], [0.045 * S, 0.26 * S], [0, 0.27 * S]
    ], 10);
    const mushSpots = [
        [0.78 * S, 0.88 * S, 1.05],
        [0.94 * S, 0.74 * S, 0.78],
        [-0.84 * S, -0.78 * S, 0.95],
        [0.64 * S, -0.96 * S, 0.85]
    ];
    mushSpots.forEach(([mx, mz, ms], idx) => {
        const stem = makeMesh(`banyan_mush_stem_${idx + 1}`, mushStemGeo, matStone);
        const cap = makeMesh(`banyan_mush_cap_${idx + 1}`, mushCapGeo, matMushroom);
        const my = L.plinthH + 0.13 * S;
        stem.position.set(mx, my, mz);
        cap.position.set(mx, my, mz);
        stem.scale.setScalar(ms);
        cap.scale.setScalar(ms);
        animGroup.add(stem, cap);
    });
    mushStemGeo.dispose();
    mushCapGeo.dispose();

    // 5. Optional Hero Spirit Shrine Alcove, Core Crystal, Garden Lantern & Hanging Spirit Lanterns
    if (hasSpiritShrineAndLanterns) {
        // Stepped shrine plinth nestled at front root fork
        const shrineBase = makeMesh('banyan_shrine_pedestal', makeRoundedBox(L.shrineW + 0.18 * S, 0.18 * S, L.shrineD + 0.18 * S, 0.04 * S, 2, 2.5), matStone);
        shrineBase.position.set(0, L.shrinePedestalTopY - 0.09 * S, L.shrineZ);
        animGroup.add(shrineBase);

        const shrineBody = markNamedPart(makeMesh(
            'banyan_spirit_shrine',
            makeRecessedPanel(L.shrineW, L.shrineH, L.shrineD, 0.10 * S, 0.18 * S, 0.025 * S),
            matShrineWood
        ));
        shrineBody.position.set(0, L.shrinePedestalTopY + L.shrineH * 0.5 - 0.02 * S, L.shrineZ);
        animGroup.add(shrineBody);

        const shrineRoofY = L.shrinePedestalTopY + L.shrineH - 0.04 * S;
        const shrineRoof = markNamedPart(makeMesh(
            'banyan_shrine_roof',
            makeFlaredRoof(L.shrineW + 0.34 * S, 0.36 * S, L.shrineD + 0.30 * S, 0.09 * S, 0.06 * S, { ridgeAxis: 'x' }),
            matStone
        ));
        shrineRoof.position.set(0, shrineRoofY, L.shrineZ);
        animGroup.add(shrineRoof);

        const shrineFinial = makeMesh('banyan_shrine_finial', makeLatheProfile([
            [0, 0], [0.08 * S, 0], [0.06 * S, 0.08 * S], [0.09 * S, 0.14 * S], [0.03 * S, 0.22 * S], [0, 0.24 * S]
        ], 10), matBrass);
        shrineFinial.position.set(0, shrineRoofY + 0.34 * S, L.shrineZ);
        animGroup.add(shrineFinial);

        // Energy core crystal inside shrine alcove on standard core_pivot
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.shrinePedestalTopY + L.shrineH * 0.46, L.shrineZ + 0.06 * S], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 0.7 }
        });
        const coreCrystalGeo = makeFaceted(makeLatheProfile([
            [0, -0.18 * S], [0.09 * S, -0.04 * S], [0.11 * S, 0.04 * S], [0, 0.20 * S]
        ], 6));
        const coreCrystal = markNamedPart(makeMesh('banyan_spirit_core', coreCrystalGeo, matEmissive, false));
        corePivot.add(coreCrystal);

        const coreRing = makeMesh('banyan_shrine_brass_ring', makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.15 * S, 0.04 * S], [0.11 * S, 0.06 * S], [0, 0.06 * S]
        ], 12), matBrass);
        coreRing.position.set(0, L.shrinePedestalTopY + 0.08 * S, L.shrineZ + 0.06 * S);
        animGroup.add(coreRing);

        // Carved Elven Filigree Rune Tablet (proud of stone, mounted on right-front mound)
        const tabletMesh = markNamedPart(makeMesh('banyan_rune_tablet', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.68 * S, 0.14 * S, 0.03 * S, 2, 2.5, 0.90)), matStone));
        tabletMesh.position.set(0.98 * S, L.plinthH + 0.40 * S, 1.12 * S);
        tabletMesh.rotation.y = -0.32;
        animGroup.add(tabletMesh);
        mountSurfaceDecal('banyan_rune_motif', tabletMesh, runeDecalMat, [0.34 * S, 0.48 * S], {
            face: '+z', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: animGroup
        });

        // Asymmetric Stone Spirit Garden Lantern (left-front, clamped inside plinth)
        const lx = L.lanternPostX, lz = L.lanternPostZ;
        const lBaseY = L.plinthH + 0.06 * S;
        const lanternStand = markNamedPart(makeMesh('banyan_stone_lantern_stand', makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.22 * S, 0.09 * S], [0.10 * S, 0.16 * S],
            [0.09 * S, 0.62 * S], [0.20 * S, 0.70 * S], [0.22 * S, 0.76 * S], [0, 0.76 * S]
        ], 10), matStone));
        lanternStand.position.set(lx, lBaseY, lz);
        animGroup.add(lanternStand);

        const lanternCore = makeMesh('banyan_stone_lantern_glow', makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.03 * S, 2, 2.4), matEmissive, false);
        lanternCore.position.set(lx, lBaseY + 0.88 * S, lz);
        const lanternGlass = makeMesh('banyan_stone_lantern_glass', makeRoundedBox(0.24 * S, 0.28 * S, 0.24 * S, 0.03 * S, 2, 2.4), matGlass, false);
        lanternGlass.position.set(lx, lBaseY + 0.88 * S, lz);
        const lanternCap = makeMesh('banyan_stone_lantern_cap', makeLatheProfile([
            [0, 0], [0.32 * S, 0.02 * S], [0.26 * S, 0.11 * S], [0.08 * S, 0.22 * S], [0, 0.26 * S]
        ], 8), matStone);
        lanternCap.position.set(lx, lBaseY + 1.01 * S, lz);
        animGroup.add(lanternCore, lanternGlass, lanternCap);

        // 2 Hanging Brass Spirit Lanterns physically chained to outer canopy boughs
        const hangingSpecs = [
            { tag: 'l', x: 1.48 * L.spread * S, z: 0.72 * L.spread * S, anchorY: cCenter[1] - 0.18 * S, drop: 0.78 * S },
            { tag: 'r', x: -1.42 * L.spread * S, z: -0.58 * L.spread * S, anchorY: cCenter[1] - 0.14 * S, drop: 0.84 * S }
        ];
        const capGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.11 * S, 0.06 * S], [0.04 * S, 0.10 * S], [0, 0.11 * S]], 10);
        const orbGeo = makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleY: 1.25 });
        const glassShellGeo = makeSmoothBlob(0.125 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleY: 1.28 });
        hangingSpecs.forEach((hs) => {
            const lanternY = hs.anchorY - hs.drop;
            makeStrutBetween(
                `banyan_lantern_chain_${hs.tag}`,
                [hs.x, hs.anchorY + 0.16 * S, hs.z],
                [hs.x, lanternY + 0.14 * S, hs.z],
                0.015 * S, matBrass, { parent: animGroup, embed: 0.03 * S }
            );
            const hCap = makeMesh(`banyan_hang_lantern_cap_${hs.tag}`, capGeo, matBrass);
            hCap.position.set(hs.x, lanternY + 0.10 * S, hs.z);
            const hOrb = makeMesh(`banyan_hang_lantern_orb_${hs.tag}`, orbGeo, matEmissive, false);
            hOrb.position.set(hs.x, lanternY, hs.z);
            const hGlass = makeMesh(`banyan_hang_lantern_glass_${hs.tag}`, glassShellGeo, matGlass, false);
            hGlass.position.set(hs.x, lanternY, hs.z);
            const hBot = makeMesh(`banyan_hang_lantern_base_${hs.tag}`, capGeo, matBrass);
            hBot.position.set(hs.x, lanternY - 0.11 * S, hs.z);
            hBot.rotation.x = Math.PI;
            animGroup.add(hCap, hOrb, hGlass, hBot);
        });
        capGeo.dispose();
        orbGeo.dispose();
        glassShellGeo.dispose();
    }

    // 6. Standard Hardware Sockets & Low-Poly Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.12 * S, L.rPlinth * 0.84], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [cCenter[0], cCenter[1] + 0.36 * S + rCrownMain * 0.64, cCenter[2]], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    if (hasSpiritShrineAndLanterns) {
        addSocket('tabletop_center', animGroup, [0, L.shrinePedestalTopY + 0.02 * S, L.shrineZ + L.shrineD * 0.5 + 0.08 * S], [0, 0, 0], {
            accepts: ['pickup', 'prop_small']
        });
    }

    addAutoCollider(plinthMesh, { name: 'col_banyan_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_banyan_trunk', type: 'capsule', parentNode: animGroup,
        center: [0, treeBaseY + L.trunkH * 0.5, -0.06 * S],
        radius: L.rTrunk * 1.45, height: L.trunkH, axis: 'y', layer: 'foliage'
    });
    addCollider({
        name: 'col_banyan_canopy', type: 'sphere', parentNode: animGroup,
        center: [cCenter[0], cCenter[1] + 0.15 * S, cCenter[2]],
        radius: rCrownMain * 1.12, layer: 'foliage'
    });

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