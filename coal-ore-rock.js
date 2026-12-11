// Asset: coal_ore_rock | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi chiseled host boulder on flat-bottomed earth mound with faceted anthracite coal veins, ember fissures, and asymmetric mining wedge/stake accents.
// Rig: static_diorama (anim_root only) | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'coal_ore_rock',
    name: 'Coal Ore Rock',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['harvestable_node', 'ground_scatter', 'ember_glow'],
    sceneTags: ['coal', 'ore', 'rock', 'mining', 'resource', 'boulder', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_anthracite', options: ['granite_anthracite', 'shale_bituminous', 'sandstone_coke'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boulderHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.78, max: 1.32, step: 0.09 },
        veinRichness: { type: 'select', group: 'structure', default: 'rich', options: ['sparse', 'rich', 'abundant'] },
        hasMiningDetails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rich Granite Coal Vein', values: { colorway: 'granite_anthracite', accentColor: '', boulderHeight: 1.05, veinRichness: 'rich', hasMiningDetails: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Shale Outcrop', values: { colorway: 'shale_bituminous', accentColor: '', boulderHeight: 0.78, veinRichness: 'sparse', hasMiningDetails: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Abundant Motherlode', values: { colorway: 'granite_anthracite', accentColor: '', boulderHeight: 1.32, veinRichness: 'abundant', hasMiningDetails: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Smoldering Seam', values: { colorway: 'shale_bituminous', accentColor: '#FF6B1A', boulderHeight: 1.14, veinRichness: 'abundant', hasMiningDetails: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sandstone Coal Node', values: { colorway: 'sandstone_coke', accentColor: '#FF9E2C', boulderHeight: 0.96, veinRichness: 'rich', hasMiningDetails: false, nightMode: false, scale: 1.10 } }
    },
    relatedAssets: ['iron_ore_rock', 'miners_pickaxe', 'wooden_ore_cart', 'camp_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_anthracite', 'shale_bituminous', 'sandstone_coke'], 'granite_anthracite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boulderHeight = clamp(options.boulderHeight, 0.78, 1.32, 1.05);
    const veinRichness = pick(options.veinRichness, ['sparse', 'rich', 'abundant'], 'rich');
    const hasMiningDetails = options.hasMiningDetails !== undefined ? Boolean(options.hasMiningDetails) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, boulderHeight, veinRichness, hasMiningDetails, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        granite_anthracite: {
            rockBase: '#78808C',
            rockStrata: '#5A616D',
            dirt: '#594D43',
            coal: '#1B1F26',
            moss: '#4D8C46',
            ember: '#FF7A24'
        },
        shale_bituminous: {
            rockBase: '#636A75',
            rockStrata: '#474D57',
            dirt: '#4A433E',
            coal: '#161920',
            moss: '#3E7A4B',
            ember: '#FF5E1A'
        },
        sandstone_coke: {
            rockBase: '#9C8468',
            rockStrata: '#7B654D',
            dirt: '#6E5A44',
            coal: '#202229',
            moss: '#688F45',
            ember: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_anthracite;
    const glowHex = resolveHex(accentColor, pal.ember);

    const hRatio = boulderHeight / 1.05;
    const L = strictLayout({
        S,
        boulderH: boulderHeight * S,
        rBoulder: 0.64 * S * (0.86 + 0.14 * hRatio),
        rMound: 0.92 * S * (0.90 + 0.10 * hRatio),
        moundH: 0.15 * S,
        veinTier: veinRichness === 'abundant' ? 3 : (veinRichness === 'rich' ? 2 : 1),
        hasMiningDetails: hasMiningDetails ? 1 : 0
    });

    const matRockBase = makeMat('mat_coal_rock_base', 'stone_mineral', {
        color: pal.rockBase,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoBottom: 0.44,
        aoTop: 1.04
    });
    const matRockStrata = makeMat('mat_coal_rock_strata', 'secondary_trim', {
        color: pal.rockStrata,
        roughness: 0.86,
        metalness: 0.03,
        microKind: 'stone',
        weathering: 'subtle',
        aoBottom: 0.42,
        aoTop: 1.02
    });
    const matDirt = makeMat('mat_coal_dirt_mound', 'primary_surface', {
        color: pal.dirt,
        roughness: 0.92,
        metalness: 0.01,
        microKind: 'stone',
        aoBottom: 0.48,
        aoTop: 1.0
    });
    const matCoal = makeMat('mat_coal_ore_seam', 'stone_mineral', {
        color: pal.coal,
        roughness: 0.28,
        metalness: 0.16,
        hdrClearcoat: 0.35,
        hdrClearcoatRoughness: 0.24,
        microKind: 'stone',
        aoBottom: 0.56,
        aoTop: 1.06
    });
    const matEmber = makeMat('mat_coal_ember_vein', 'emissive_core', {
        color: glowHex,
        roughness: 0.18,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.06,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matIron = makeMat('mat_mining_iron', 'metal_hardware', {
        color: '#3A414A',
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_mining_wood', 'wood_natural', {
        color: '#8C5E36',
        roughness: 0.74,
        metalness: 0.02
    });
    const matMoss = makeMat('mat_rock_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.84,
        metalness: 0.02
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_anthracite;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_coal_rock_base) matByName.mat_coal_rock_base.color.set(p.rockBase);
        if (matByName.mat_coal_rock_strata) matByName.mat_coal_rock_strata.color.set(p.rockStrata);
        if (matByName.mat_coal_dirt_mound) matByName.mat_coal_dirt_mound.color.set(p.dirt);
        if (matByName.mat_coal_ore_seam) matByName.mat_coal_ore_seam.color.set(p.coal);
        if (matByName.mat_rock_moss) matByName.mat_rock_moss.color.set(p.moss);
        if (matByName.mat_coal_ember_vein) {
            matByName.mat_coal_ember_vein.color.set(g);
            setDayEmissive(matByName.mat_coal_ember_vein, g, 0.06);
            setNightEmissive(matByName.mat_coal_ember_vein, g, 1.55);
        }
    });

    // 1. Flat-bottomed earth & coal-dust diorama mound (y >= 0)
    const moundProfile = [
        [0, 0],
        [L.rMound, 0],
        [L.rMound * 0.98, L.moundH * 0.28],
        [L.rMound * 0.84, L.moundH * 0.72],
        [L.rMound * 0.56, L.moundH * 0.96],
        [0, L.moundH]
    ];
    const moundGeo = bakeConvexEdgeHighlight(makeLatheProfile(moundProfile, lodSeg(18, 12), [1.06, 1.0, 0.96], 42), 0.08);
    const moundMesh = markNamedPart(makeMesh('coal_earth_mound', moundGeo, matDirt));
    moundMesh.position.set(0, 0, 0);
    animGroup.add(moundMesh);

    // 2. Primary hero host boulder via porous chiseled makeImplicitBlob
    const rB = L.rBoulder;
    const hB = L.boulderH;
    const blobPrims = [
        { op: 'add', pos: [0, hB * 0.44, 0], rx: rB * 0.96, ry: hB * 0.44, rz: rB * 0.88 },
        { op: 'add', pos: [-rB * 0.26, hB * 0.66, -rB * 0.12], rx: rB * 0.62, ry: hB * 0.36, rz: rB * 0.58 },
        { op: 'add', pos: [rB * 0.32, hB * 0.34, rB * 0.22], rx: rB * 0.56, ry: hB * 0.30, rz: rB * 0.52 },
        { op: 'add', pos: [rB * 0.12, hB * 0.54, -rB * 0.30], rx: rB * 0.54, ry: hB * 0.34, rz: rB * 0.48 },
        { op: 'sub', pos: [rB * 0.58, hB * 0.72, rB * 0.48], r: rB * 0.34 },
        { op: 'sub', pos: [-rB * 0.64, hB * 0.32, rB * 0.54], r: rB * 0.28 }
    ];
    const hostGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeImplicitBlob(blobPrims, {
            resolution: lodSeg(20, 14),
            blend: 0.16,
            noiseAmp: 0.028 * S,
            noiseFreq: 2.3,
            creaseAO: 0.34,
            seed: 41
        })),
        0.15
    );
    const hostBoulder = markNamedPart(makeMesh('coal_host_boulder', hostGeo, matRockBase));
    hostBoulder.position.set(0, L.moundH * 0.25, 0);
    animGroup.add(hostBoulder);

    // 3. Secondary flanking rock buttresses & layered strata ledges (360-degree silhouette polish)
    const buttressSpecs = [
        { name: 'coal_buttress_fl', r: 0.30 * S, sx: 1.18, sy: 0.82, sz: 0.96, pos: [-rB * 0.66, L.moundH * 0.22 + 0.16 * S, rB * 0.42], rot: [0.12, 0.42, 0.14], seed: 11 },
        { name: 'coal_buttress_r', r: 0.28 * S, sx: 1.05, sy: 0.94, sz: 1.16, pos: [rB * 0.70, L.moundH * 0.22 + 0.18 * S, -rB * 0.08], rot: [-0.08, -0.35, -0.16], seed: 17 },
        { name: 'coal_buttress_back', r: 0.34 * S, sx: 1.24, sy: 0.88, sz: 0.92, pos: [-rB * 0.14, L.moundH * 0.22 + 0.22 * S, -rB * 0.66], rot: [-0.14, 0.24, 0.06], seed: 23 }
    ];
    for (const b of buttressSpecs) {
        const bGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeSmoothBlob(b.r, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.15, freq: 2.1, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: b.seed })),
            0.14
        );
        const bMesh = markNamedPart(makeMesh(b.name, bGeo, matRockStrata));
        bMesh.position.set(b.pos[0], b.pos[1], b.pos[2]);
        bMesh.rotation.set(b.rot[0], b.rot[1], b.rot[2]);
        animGroup.add(bMesh);
    }

    const ledgeL = makeMesh('coal_strata_ledge_l', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.18 * S, 0.38 * S, 0.04 * S, 2, 2.35, 0.88), 0.12), matRockStrata);
    ledgeL.position.set(-rB * 0.46, hB * 0.42, -rB * 0.18);
    ledgeL.rotation.set(0.06, 0.38, 0.12);
    const ledgeB = makeMesh('coal_strata_ledge_b', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.16 * S, 0.34 * S, 0.04 * S, 2, 2.35, 0.90), 0.12), matRockStrata);
    ledgeB.position.set(rB * 0.20, hB * 0.62, -rB * 0.42);
    ledgeB.rotation.set(-0.10, -0.26, -0.08);
    animGroup.add(ledgeL, ledgeB);

    // 4. Faceted anthracite coal ore chunks embedded across all faces
    const coalChunks = [
        // Tier 1: Sparse (5 core hero seams visible from all 4 views)
        { tier: 1, name: 'coal_vein_front_hero', r: 0.21 * S, sx: 1.28, sy: 0.94, sz: 0.88, pos: [rB * 0.06, hB * 0.56, rB * 0.68], rot: [0.22, 0.18, -0.14], seed: 101 },
        { tier: 1, name: 'coal_vein_front_l', r: 0.18 * S, sx: 1.12, sy: 1.06, sz: 0.86, pos: [-rB * 0.52, hB * 0.44, rB * 0.48], rot: [0.16, -0.58, 0.22], seed: 102 },
        { tier: 1, name: 'coal_vein_right_sh', r: 0.19 * S, sx: 0.92, sy: 1.16, sz: 1.10, pos: [rB * 0.64, hB * 0.46, rB * 0.16], rot: [-0.12, 0.72, -0.28], seed: 103 },
        { tier: 1, name: 'coal_vein_crown', r: 0.20 * S, sx: 1.24, sy: 0.84, sz: 1.02, pos: [-rB * 0.18, hB * 0.92, -rB * 0.04], rot: [0.10, 0.44, 0.18], seed: 104 },
        { tier: 1, name: 'coal_vein_rear_hero', r: 0.21 * S, sx: 1.22, sy: 0.96, sz: 0.86, pos: [rB * 0.14, hB * 0.58, -rB * 0.64], rot: [-0.24, -0.32, 0.12], seed: 105 },
        // Tier 2: Rich (+4 seams)
        { tier: 2, name: 'coal_vein_front_low', r: 0.15 * S, sx: 1.20, sy: 0.86, sz: 0.92, pos: [-rB * 0.16, hB * 0.26, rB * 0.72], rot: [0.30, -0.22, 0.08], seed: 106 },
        { tier: 2, name: 'coal_vein_upper_fr', r: 0.16 * S, sx: 1.08, sy: 1.02, sz: 0.94, pos: [rB * 0.34, hB * 0.76, rB * 0.34], rot: [-0.18, 0.52, -0.20], seed: 107 },
        { tier: 2, name: 'coal_vein_rear_l', r: 0.17 * S, sx: 1.15, sy: 0.90, sz: 0.95, pos: [-rB * 0.54, hB * 0.62, -rB * 0.42], rot: [-0.14, -0.82, 0.18], seed: 108 },
        { tier: 2, name: 'coal_vein_rear_low', r: 0.15 * S, sx: 1.18, sy: 0.82, sz: 0.90, pos: [rB * 0.44, hB * 0.30, -rB * 0.54], rot: [-0.22, 0.64, -0.10], seed: 109 },
        // Tier 3: Abundant (+4 crowning & cluster seams)
        { tier: 3, name: 'coal_vein_crest_top', r: 0.17 * S, sx: 1.10, sy: 1.12, sz: 0.92, pos: [-rB * 0.02, hB * 0.99, rB * 0.18], rot: [0.14, -0.36, -0.16], seed: 110 },
        { tier: 3, name: 'coal_vein_flank_l', r: 0.15 * S, sx: 0.90, sy: 1.14, sz: 1.08, pos: [-rB * 0.70, hB * 0.52, rB * 0.02], rot: [0.08, -0.18, 0.32], seed: 111 },
        { tier: 3, name: 'coal_vein_flank_r', r: 0.16 * S, sx: 1.04, sy: 0.94, sz: 1.12, pos: [rB * 0.56, hB * 0.62, -rB * 0.28], rot: [-0.16, 0.86, -0.24], seed: 112 },
        { tier: 3, name: 'coal_vein_front_mid_r', r: 0.14 * S, sx: 1.16, sy: 0.88, sz: 0.88, pos: [rB * 0.42, hB * 0.32, rB * 0.58], rot: [0.24, 0.40, -0.14], seed: 113 }
    ];
    for (const c of coalChunks) {
        if (c.tier > L.veinTier) continue;
        const cGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeSmoothBlob(c.r, { wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.6, scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz, seed: c.seed })),
            0.22
        );
        const cMesh = makeMesh(c.name, cGeo, matCoal);
        if (c.tier === 1) markNamedPart(cMesh);
        cMesh.position.set(c.pos[0], c.pos[1], c.pos[2]);
        cMesh.rotation.set(c.rot[0], c.rot[1], c.rot[2]);
        animGroup.add(cMesh);
    }

    // 5. Localized smoldering ember fissures tucked into primary coal pockets (<= 8% accent budget)
    const emberSpecs = [
        { name: 'coal_ember_core_f', w: 0.16 * S, h: 0.045 * S, d: 0.06 * S, pos: [rB * 0.06, hB * 0.48, rB * 0.78], rot: [0.18, 0.16, -0.26] },
        { name: 'coal_ember_core_r', w: 0.14 * S, h: 0.04 * S, d: 0.055 * S, pos: [rB * 0.68, hB * 0.42, rB * 0.18], rot: [-0.12, 1.18, 0.20] },
        { name: 'coal_ember_core_b', w: 0.15 * S, h: 0.04 * S, d: 0.055 * S, pos: [rB * 0.14, hB * 0.54, -rB * 0.72], rot: [-0.20, 0.12, 0.24] }
    ];
    for (const e of emberSpecs) {
        const eMesh = makeMesh(e.name, makeRoundedBox(e.w, e.h, e.d, 0.012 * S, 1, 2.5), matEmber, false);
        eMesh.position.set(e.pos[0], e.pos[1], e.pos[2]);
        eMesh.rotation.set(e.rot[0], e.rot[1], e.rot[2]);
        animGroup.add(eMesh);
    }

    // 6. Sheltered vinyl moss tufts for natural biome storytelling
    const mossGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.10, seed: 77 });
    const moss1 = makeMesh('rock_moss_tuft_1', mossGeo, matMoss);
    moss1.position.set(-rB * 0.48, L.moundH + 0.02 * S, -rB * 0.46);
    moss1.rotation.y = 0.4;
    const moss2 = makeMesh('rock_moss_tuft_2', mossGeo, matMoss);
    moss2.position.set(-rB * 0.64, L.moundH + 0.01 * S, -rB * 0.24);
    moss2.scale.setScalar(0.76);
    animGroup.add(moss1, moss2);
    mossGeo.dispose();

    // 7. Asymmetric Hero Mining Details (iron wedge, survey stake with decal tag, loose coal cobbles)
    if (hasMiningDetails) {
        // Forged iron splitting wedge driven into upper-right rock crevice
        const wedgePts = [
            [-0.036 * S, 0],
            [0.036 * S, 0],
            [0.052 * S, 0.22 * S],
            [-0.052 * S, 0.22 * S]
        ];
        const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, 0.048 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S }), 0.18);
        const wedgeMesh = markNamedPart(makeMesh('mining_iron_wedge', wedgeGeo, matIron));
        wedgeMesh.position.set(rB * 0.36, hB * 0.68, rB * 0.46);
        wedgeMesh.rotation.set(0.36, 0.42, -0.44);
        animGroup.add(wedgeMesh);

        const wedgeCap = makeMesh('mining_wedge_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.036 * S, 0.068 * S, 0.010 * S, 2, 2.4), 0.16), matIron);
        wedgeCap.position.set(0, 0.22 * S, 0);
        wedgeMesh.add(wedgeCap);

        // Timber mining survey stake driven inside front-left mound footprint
        const stakeX = -L.rMound * 0.62;
        const stakeZ = L.rMound * 0.54;
        const stakeH = 0.54 * S;
        const stakeMesh = markNamedPart(makeMesh('mining_survey_stake', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, stakeH, 0.072 * S, 0.014 * S, 2, 2.4, 0.92), 0.10), matWood));
        stakeMesh.position.set(stakeX, L.moundH * 0.40 + stakeH * 0.5, stakeZ);
        stakeMesh.rotation.set(0.08, 0.48, 0.10);
        animGroup.add(stakeMesh);

        const stakeBand = makeMesh('mining_stake_band', makeRoundedBox(0.082 * S, 0.034 * S, 0.082 * S, 0.008 * S, 1, 2.5), matIron);
        stakeBand.position.set(0, stakeH * 0.38, 0);
        stakeMesh.add(stakeBand);

        const claimTag = markNamedPart(makeMesh('mining_claim_tag', makeRoundedBox(0.24 * S, 0.14 * S, 0.026 * S, 0.008 * S, 2, 2.4), matWood));
        claimTag.position.set(0.04 * S, stakeH * 0.22, 0.046 * S);
        claimTag.rotation.z = -0.06;
        stakeMesh.add(claimTag);

        const claimDecalMat = makeCanvasDecal('mat_mining_claim_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#3B2818';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#F2E5CE';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('COAL-04', w * 0.5, h * 0.52, w * 0.80);
        }, { width: 256, height: 148, roughness: 0.62, metalness: 0.04, transparent: false });
        mountSurfaceDecal('mining_claim_label', claimTag, claimDecalMat, [0.20 * S, 0.11 * S], { face: '+z', surfaceOffset: 0.0045, parent: claimTag });

        // Loose chipped coal & stone cobbles resting cleanly inside mound apron
        const cobbleSpecs = [
            { name: 'coal_cobble_1', r: 0.095 * S, pos: [rB * 0.44, L.moundH * 0.72 + 0.03 * S, L.rMound * 0.66], coal: true, seed: 201 },
            { name: 'coal_cobble_2', r: 0.075 * S, pos: [rB * 0.16, L.moundH * 0.68 + 0.025 * S, L.rMound * 0.74], coal: true, seed: 202 },
            { name: 'coal_cobble_3', r: 0.088 * S, pos: [-rB * 0.26, L.moundH * 0.66 + 0.028 * S, L.rMound * 0.70], coal: false, seed: 203 },
            { name: 'coal_cobble_4', r: 0.082 * S, pos: [L.rMound * 0.62, L.moundH * 0.62 + 0.026 * S, -rB * 0.36], coal: true, seed: 204 }
        ];
        for (const cb of cobbleSpecs) {
            const cbGeo = bakeConvexEdgeHighlight(
                makeFaceted(makeSmoothBlob(cb.r, { wSeg: 6, hSeg: 5, amp: 0.18, scaleX: 1.22, scaleY: 0.76, scaleZ: 1.04, seed: cb.seed })),
                0.18
            );
            const cbMesh = makeMesh(cb.name, cbGeo, cb.coal ? matCoal : matRockStrata);
            cbMesh.position.set(cb.pos[0], cb.pos[1], cb.pos[2]);
            cbMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
            animGroup.add(cbMesh);
        }
    }

    // 8. Hardware Sockets & Analytical Colliders
    addSocket('harvest_point', animGroup, [0, hB * 0.52, rB * 0.88], [0, 0, 0], { accepts: ['tool', 'vfx_impact'] });
    addSocket('top_stack', animGroup, [0, hB + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_coal_ore_main', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_coal_ore_crown',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, hB * 0.54, 0],
        radius: rB * 0.90,
        layer: 'terrain'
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