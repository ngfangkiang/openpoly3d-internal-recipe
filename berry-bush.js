// Asset: berry_bush | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-chibi wild berry bush diorama with layered cloud-puff foliage, branching woody stems, glossy berries, and localized blossom glow.
export const meta = {
    id: 'berry_bush',
    name: 'Stylized Berry Bush',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'harvestable_berries', 'nature_scatter'],
    sceneTags: ['berry', 'bush', 'shrub', 'foliage', 'nature', 'forage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'summer_crimson', options: ['summer_crimson', 'autumn_amber', 'frost_blueberry', 'twilight_glow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        growthStage: { type: 'select', group: 'structure', default: 'abundant', options: ['sprout', 'abundant', 'overgrown'] },
        hasBerriesAndBlossoms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Summer Crimson Bush', values: { season: 'summer_crimson', accentColor: '', foliageSpread: 1.0, growthStage: 'abundant', hasBerriesAndBlossoms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Forest Sprout', values: { season: 'summer_crimson', accentColor: '', foliageSpread: 0.80, growthStage: 'sprout', hasBerriesAndBlossoms: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Overgrown Autumn Hedgerow', values: { season: 'autumn_amber', accentColor: '', foliageSpread: 1.25, growthStage: 'overgrown', hasBerriesAndBlossoms: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Twilight Firefly Shrub', values: { season: 'twilight_glow', accentColor: '#FF3B6B', foliageSpread: 1.05, growthStage: 'abundant', hasBerriesAndBlossoms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frosted Winter Thicket', values: { season: 'frost_blueberry', accentColor: '#5EA8FF', foliageSpread: 1.15, growthStage: 'overgrown', hasBerriesAndBlossoms: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['forest_oak_tree', 'mossy_forest_boulder', 'wooden_forager_basket', 'glowing_forest_mushroom'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeSmoothBlob, makeTaperedTube, makeLatheProfile, makeBeveledExtrude,
        makeFaceted, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['summer_crimson', 'autumn_amber', 'frost_blueberry', 'twilight_glow'], 'summer_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.80, 1.25, 1.0);
    const growthStage = pick(options.growthStage, ['sprout', 'abundant', 'overgrown'], 'abundant');
    const hasBerriesAndBlossoms = options.hasBerriesAndBlossoms !== undefined ? Boolean(options.hasBerriesAndBlossoms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ season, accentColor, foliageSpread, growthStage, hasBerriesAndBlossoms, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        summer_crimson: {
            leafMain: '#4EA346', leafDeep: '#2C6E3B', leafTip: '#79C455',
            berry: '#D62D46', blossom: '#FFF6E5', glow: '#FFB84D',
            wood: '#6E4726', soil: '#5E4632', moss: '#4C8B42', pebble: '#7A828E'
        },
        autumn_amber: {
            leafMain: '#C96D2E', leafDeep: '#843F22', leafTip: '#E89B3C',
            berry: '#B3243B', blossom: '#FFE9C2', glow: '#FF9E2C',
            wood: '#5C3A21', soil: '#5A4230', moss: '#8B7936', pebble: '#807A74'
        },
        frost_blueberry: {
            leafMain: '#3D7C72', leafDeep: '#244F52', leafTip: '#76B2A8',
            berry: '#3A6FD8', blossom: '#EEF5FB', glow: '#66D9FF',
            wood: '#5E4B3E', soil: '#596068', moss: '#6A948A', pebble: '#8A95A2'
        },
        twilight_glow: {
            leafMain: '#2E6F5E', leafDeep: '#1D4446', leafTip: '#4FA88B',
            berry: '#D93870', blossom: '#F5E8FF', glow: '#FF3B6B',
            wood: '#4B3736', soil: '#443B46', moss: '#3B6E68', pebble: '#6B6E7D'
        }
    };
    const pal = PALETTES[season] || PALETTES.summer_crimson;
    const berryHex = resolveHex(accentColor, pal.berry);
    const glowHex = resolveHex(accentColor, pal.glow);

    const stageHeightMul = growthStage === 'sprout' ? 0.80 : (growthStage === 'overgrown' ? 1.16 : 1.0);
    const stageSpreadMul = growthStage === 'sprout' ? 0.86 : (growthStage === 'overgrown' ? 1.14 : 1.0);
    const spread = foliageSpread * stageSpreadMul;

    const L = strictLayout({
        S,
        spread,
        stageHeightMul,
        rMound: 0.48 * S * spread,
        moundH: 0.15 * S,
        stemBaseY: 0.06 * S,
        stemTopY: 0.42 * S * stageHeightMul,
        rStemBase: 0.052 * S,
        rStemTip: 0.024 * S,
        rCore: 0.34 * S * spread,
        coreY: 0.44 * S * stageHeightMul,
        rLobe: 0.25 * S * spread,
        rCrown: 0.20 * S * spread,
        rBerry: 0.042 * S,
        rBlossom: 0.058 * S,
        rPebble: 0.082 * S
    });

    const matSoil = makeMat('mat_bush_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.02, aoMode: 'warm', aoBottom: 0.52, aoTop: 1.0
    });
    const matMoss = makeMat('mat_bush_moss', 'secondary_trim', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, aoMode: 'warm', aoBottom: 0.56, aoTop: 1.04
    });
    const matWood = makeMat('mat_bush_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.82, metalness: 0.02, microKind: 'bark', aoMode: 'warm', aoBottom: 0.55, aoTop: 1.0
    });
    const matPebble = makeMat('mat_bush_pebble', 'stone_mineral', {
        color: pal.pebble, roughness: 0.88, metalness: 0.02, aoMode: 'cool', aoBottom: 0.62, aoTop: 1.04
    });
    const matLeafMain = makeMat('mat_bush_leaf_main', 'primary_surface', {
        color: pal.leafMain, roughness: 0.54, metalness: 0.02, aoMode: 'warm', aoBottom: 0.58, aoTop: 1.08
    });
    const matLeafDeep = makeMat('mat_bush_leaf_deep', 'secondary_trim', {
        color: pal.leafDeep, roughness: 0.62, metalness: 0.02, aoMode: 'warm', aoBottom: 0.50, aoTop: 1.02
    });
    const matLeafTip = makeMat('mat_bush_leaf_tip', 'cloth_accent', {
        color: pal.leafTip, roughness: 0.44, metalness: 0.03, aoMode: 'warm', aoBottom: 0.68, aoTop: 1.10
    });
    const matBerry = makeMat('mat_bush_berry', 'organic_skin', {
        color: berryHex, roughness: 0.14, metalness: 0.06, clearcoat: 0.65, clearcoatRoughness: 0.12,
        surfaceFinish: 'glossy', aoMode: 'warm', aoBottom: 0.72, aoTop: 1.08
    });
    const matBlossom = makeMat('mat_bush_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.46, metalness: 0.02, aoMode: 'warm', aoBottom: 0.76, aoTop: 1.06
    });
    const matNectarGlow = makeMat('mat_bush_nectar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.38 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.38, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.summer_crimson;
        const bHex = rHex(applied.accentColor, p.berry);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bush_soil) matByName.mat_bush_soil.color.set(p.soil);
        if (matByName.mat_bush_moss) matByName.mat_bush_moss.color.set(p.moss);
        if (matByName.mat_bush_wood) matByName.mat_bush_wood.color.set(p.wood);
        if (matByName.mat_bush_pebble) matByName.mat_bush_pebble.color.set(p.pebble);
        if (matByName.mat_bush_leaf_main) matByName.mat_bush_leaf_main.color.set(p.leafMain);
        if (matByName.mat_bush_leaf_deep) matByName.mat_bush_leaf_deep.color.set(p.leafDeep);
        if (matByName.mat_bush_leaf_tip) matByName.mat_bush_leaf_tip.color.set(p.leafTip);
        if (matByName.mat_bush_berry) matByName.mat_bush_berry.color.set(bHex);
        if (matByName.mat_bush_blossom) matByName.mat_bush_blossom.color.set(p.blossom);
        if (matByName.mat_bush_nectar_glow) {
            matByName.mat_bush_nectar_glow.color.set(gHex);
            setDayEmissive(matByName.mat_bush_nectar_glow, gHex, 0.16);
            setNightEmissive(matByName.mat_bush_nectar_glow, gHex, 1.38);
        }
    });

    const baseGroup = makeGroup('bush_base_group');
    const canopyGroup = makeGroup('bush_canopy_group');
    animGroup.add(baseGroup, canopyGroup);

    // 1. Grounded soil mound & stepped mossy rim
    const soilMoundGeo = makeSmoothBlob(L.rMound, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 7), amp: 0.08, freq: 2.2,
        scaleX: 1.08, scaleY: 0.30, scaleZ: 1.02, seed: 11
    });
    const soilMound = markNamedPart(makeMesh('bush_soil_mound', soilMoundGeo, matSoil));
    soilMound.position.set(0, L.moundH * 0.62, 0);
    baseGroup.add(soilMound);

    const mossSkirtGeo = makeSmoothBlob(L.rMound * 0.86, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.11, freq: 2.8,
        scaleX: 1.12, scaleY: 0.24, scaleZ: 1.06, seed: 23
    });
    const mossSkirt = markNamedPart(makeMesh('bush_moss_rim', mossSkirtGeo, matMoss));
    mossSkirt.position.set(0.02 * S, L.moundH * 0.88, -0.01 * S);
    baseGroup.add(mossSkirt);

    // 2. Branching woody stems emerging from soil into canopy
    const stemSpecs = [
        { ang: 0.35, lean: 0.15, hMul: 1.02 },
        { ang: 2.45, lean: 0.18, hMul: 0.96 },
        { ang: 4.55, lean: 0.14, hMul: 1.00 }
    ];
    if (growthStage !== 'sprout') {
        stemSpecs.push({ ang: 1.45, lean: 0.22, hMul: 0.88 });
        stemSpecs.push({ ang: 5.50, lean: 0.20, hMul: 0.92 });
    }
    for (const [si, st] of stemSpecs.entries()) {
        const cx = Math.cos(st.ang), cz = Math.sin(st.ang);
        const rOut = st.lean * S * spread;
        const topY = L.stemTopY * st.hMul;
        const pts = [
            [cx * 0.04 * S, L.stemBaseY, cz * 0.04 * S],
            [cx * rOut * 0.55, L.stemBaseY + (topY - L.stemBaseY) * 0.45, cz * rOut * 0.55],
            [cx * rOut, topY, cz * rOut]
        ];
        const stemGeo = makeTaperedTube(pts, [L.rStemBase, L.rStemBase * 0.72, L.rStemTip], lodSeg(8, 5), lodSeg(7, 5), { capEnds: true });
        const stem = makeMesh(`bush_wood_stem_${si + 1}`, stemGeo, matWood);
        if (si === 0) markNamedPart(stem);
        baseGroup.add(stem);
    }

    // 3. Asymmetric diorama pebbles, weathered root twig & grass tufts
    const pebbleDefs = [
        { x: 0.36 * S * spread, z: 0.24 * S * spread, r: L.rPebble * 1.10, sx: 1.25, sy: 0.68, sz: 0.96, ry: 0.45, sd: 31 },
        { x: 0.24 * S * spread, z: 0.36 * S * spread, r: L.rPebble * 0.76, sx: 1.08, sy: 0.64, sz: 1.15, ry: -0.60, sd: 47 }
    ];
    if (growthStage !== 'sprout') {
        pebbleDefs.push({ x: -0.34 * S * spread, z: -0.26 * S * spread, r: L.rPebble * 0.92, sx: 1.18, sy: 0.65, sz: 1.02, ry: 1.10, sd: 59 });
    }
    for (const [pi, pb] of pebbleDefs.entries()) {
        const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(pb.r, {
            wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.4, scaleX: pb.sx, scaleY: pb.sy, scaleZ: pb.sz, seed: pb.sd
        })), 0.10, 0.35);
        const peb = makeMesh(`bush_pebble_${pi + 1}`, pGeo, matPebble);
        peb.position.set(pb.x, L.moundH * 0.55 + pb.r * pb.sy * 0.32, pb.z);
        peb.rotation.y = pb.ry;
        if (pi === 0) markNamedPart(peb);
        baseGroup.add(peb);
    }

    if (growthStage !== 'sprout') {
        const twigGeo = makeTaperedTube([
            [-0.14 * S * spread, L.moundH * 0.72, 0.22 * S * spread],
            [-0.28 * S * spread, L.moundH * 0.66, 0.33 * S * spread],
            [-0.43 * S * spread, L.moundH * 0.52, 0.36 * S * spread]
        ], [0.028 * S, 0.022 * S, 0.013 * S], 7, 6, { capEnds: true });
        const twig = markNamedPart(makeMesh('bush_fallen_twig', twigGeo, matWood));
        baseGroup.add(twig);
    }

    const grassBladePts = [
        [-0.022 * S, 0], [0.022 * S, 0], [0.014 * S, 0.095 * S], [0, 0.165 * S], [-0.014 * S, 0.095 * S]
    ];
    const grassGeo = makeBeveledExtrude(grassBladePts, 0.012 * S, 0.004 * S, { cornerRadius: 0.004 * S, bevelSegments: 1 });
    const grassAngles = growthStage === 'sprout' ? [0.25, 2.30, 4.40] : [0.20, 1.55, 2.85, 4.15, 5.35];
    for (const [gi, ga] of grassAngles.entries()) {
        const gr = L.rMound * (0.78 + (gi % 2) * 0.08);
        const blade = makeMesh(`bush_grass_tuft_${gi + 1}`, grassGeo, gi % 2 === 0 ? matLeafMain : matLeafTip);
        blade.position.set(Math.cos(ga) * gr, L.moundH * 0.48, Math.sin(ga) * gr);
        blade.rotation.set(0.24 + (rand() - 0.5) * 0.12, -ga + Math.PI * 0.5, (rand() - 0.5) * 0.18);
        baseGroup.add(blade);
    }
    grassGeo.dispose();

    // 4. Layered cloud-puff vinyl canopies (Big-Medium-Small organic massing)
    const canopyLobes = [];
    const addLobe = (name, x, y, z, r, sx, sy, sz, mat, sd, named = false) => {
        const geo = makeSmoothBlob(r, {
            wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 7), amp: 0.12, freq: 2.3,
            scaleX: sx, scaleY: sy, scaleZ: sz, seed: sd
        });
        const mesh = makeMesh(name, geo, mat);
        mesh.position.set(x, y, z);
        mesh.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI * 2, (rand() - 0.5) * 0.10);
        if (named) markNamedPart(mesh);
        canopyGroup.add(mesh);
        canopyLobes.push({ name, pos: [x, y, z], r, sx, sy, sz, mesh });
    };

    // Core mass
    addLobe('bush_canopy_core', 0, L.coreY, 0, L.rCore, 1.12, 0.92, 1.08, matLeafMain, 101, true);

    // Lower/mid perimeter lobes (full 360° coverage for front_34, back_34, and top_down)
    const midCount = growthStage === 'sprout' ? 4 : (growthStage === 'overgrown' ? 6 : 5);
    for (let i = 0; i < midCount; i++) {
        const ang = (i / midCount) * Math.PI * 2 + 0.28;
        const dist = L.rCore * (0.64 + (i % 2) * 0.10);
        const ly = L.coreY * (0.78 + (i % 2) * 0.12);
        const rL = L.rLobe * (0.94 + ((i + 1) % 3) * 0.08);
        const matL = i % 2 === 0 ? matLeafDeep : matLeafMain;
        addLobe(
            `bush_canopy_lobe_${i + 1}`,
            Math.cos(ang) * dist, ly, Math.sin(ang) * dist,
            rL, 1.14, 0.88, 1.06, matL, 120 + i * 17, i === 0
        );
    }

    // Upper asymmetric sunlit crown puffs
    const crownSpecs = [
        { x: -0.10 * S * spread, y: L.coreY + L.rCore * 0.62, z: 0.08 * S * spread, r: L.rCrown * 1.08, mat: matLeafTip, sd: 211 },
        { x: 0.14 * S * spread, y: L.coreY + L.rCore * 0.50, z: -0.09 * S * spread, r: L.rCrown * 0.96, mat: matLeafMain, sd: 229 }
    ];
    if (growthStage === 'overgrown') {
        crownSpecs.push({ x: -0.18 * S * spread, y: L.coreY + L.rCore * 0.44, z: -0.14 * S * spread, r: L.rCrown * 0.92, mat: matLeafTip, sd: 241 });
        crownSpecs.push({ x: 0.22 * S * spread, y: L.coreY + L.rCore * 0.26, z: 0.18 * S * spread, r: L.rCrown * 0.88, mat: matLeafTip, sd: 257 });
    }
    for (const [ci, cs] of crownSpecs.entries()) {
        addLobe(`bush_canopy_crown_${ci + 1}`, cs.x, cs.y, cs.z, cs.r, 1.12, 0.86, 1.08, cs.mat, cs.sd, ci === 0);
    }

    // 5. Sculpted chunky vinyl leaf sprigs breaking the round silhouette
    const leafPts = [
        [0, 0], [0.052 * S, 0.042 * S], [0.068 * S, 0.118 * S], [0.040 * S, 0.190 * S],
        [0, 0.235 * S], [-0.040 * S, 0.190 * S], [-0.068 * S, 0.118 * S], [-0.052 * S, 0.042 * S]
    ];
    const leafGeo = makeBeveledExtrude(leafPts, 0.016 * S, 0.005 * S, { cornerRadius: 0.010 * S, bevelSegments: 2 });
    const sprigCount = growthStage === 'sprout' ? 6 : (growthStage === 'overgrown' ? 10 : 8);
    for (let li = 0; li < sprigCount; li++) {
        const host = canopyLobes[(li + 1) % canopyLobes.length];
        const ang = (li / sprigCount) * Math.PI * 2 + 0.55;
        const elev = 0.22 + (li % 3) * 0.24;
        const dx = Math.cos(ang) * Math.cos(elev);
        const dy = Math.sin(elev);
        const dz = Math.sin(ang) * Math.cos(elev);
        const sprig = makeMesh(`bush_leaf_sprig_${li + 1}`, leafGeo, li % 2 === 0 ? matLeafTip : matLeafMain);
        sprig.position.set(
            host.pos[0] + dx * host.r * host.sx * 0.78,
            host.pos[1] + dy * host.r * host.sy * 0.78,
            host.pos[2] + dz * host.r * host.sz * 0.78
        );
        sprig.lookAt(sprig.position.x + dx, sprig.position.y + dy + 0.35, sprig.position.z + dz);
        sprig.rotateX(0.45);
        if (li === 0) markNamedPart(sprig);
        canopyGroup.add(sprig);
    }
    leafGeo.dispose();

    // 6. Glossy vinyl berry clusters, five-petal blossoms & localized nectar glow
    if (hasBerriesAndBlossoms) {
        const rB = L.rBerry;
        const berryGeo = makeLatheProfile([
            [0, -rB * 0.92],
            [rB * 0.58, -rB * 0.78],
            [rB * 0.98, -rB * 0.26],
            [rB * 1.02, rB * 0.16],
            [rB * 0.84, rB * 0.62],
            [rB * 0.42, rB * 0.90],
            [0, rB * 0.95]
        ], lodSeg(10, 6));

        const calyxGeo = makeLatheProfile([
            [0, 0], [rB * 0.44, 0.004 * S], [rB * 0.32, 0.016 * S], [0, 0.018 * S]
        ], 6);

        const clusterDefs = [
            { lobeIdx: 1, az: 0.45, el: 0.30, berries: 3 },
            { lobeIdx: 2, az: 1.70, el: 0.26, berries: 3 },
            { lobeIdx: 3, az: 2.95, el: 0.28, berries: 2 },
            { lobeIdx: 4, az: 4.20, el: 0.32, berries: 3 },
            { lobeIdx: 0, az: 0.95, el: 0.72, berries: 3 },
            { lobeIdx: 5 % canopyLobes.length, az: 5.35, el: 0.24, berries: 2 }
        ];
        if (growthStage === 'overgrown') {
            clusterDefs.push({ lobeIdx: 6 % canopyLobes.length, az: 0.12, el: 0.55, berries: 3 });
            clusterDefs.push({ lobeIdx: 7 % canopyLobes.length, az: 3.60, el: 0.62, berries: 3 });
        }

        let bIdx = 0;
        for (const [ci, cd] of clusterDefs.entries()) {
            const host = canopyLobes[cd.lobeIdx % canopyLobes.length];
            const dx = Math.cos(cd.az) * Math.cos(cd.el);
            const dy = Math.sin(cd.el);
            const dz = Math.sin(cd.az) * Math.cos(cd.el);
            const cx = host.pos[0] + dx * host.r * host.sx * 0.88;
            const cy = host.pos[1] + dy * host.r * host.sy * 0.88;
            const cz = host.pos[2] + dz * host.r * host.sz * 0.88;

            const tx = -Math.sin(cd.az), tz = Math.cos(cd.az);
            const offsets = cd.berries === 3
                ? [[0, 0.020 * S, 0], [tx * 0.044 * S, -0.022 * S, tz * 0.044 * S], [-tx * 0.044 * S, -0.018 * S, -tz * 0.044 * S]]
                : [[tx * 0.028 * S, 0.010 * S, tz * 0.028 * S], [-tx * 0.028 * S, -0.014 * S, -tz * 0.028 * S]];

            for (const [ox, oy, oz] of offsets) {
                bIdx += 1;
                const berry = makeMesh(`bush_berry_${bIdx}`, berryGeo, matBerry);
                berry.position.set(cx + ox, cy + oy, cz + oz);
                berry.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI * 2, (rand() - 0.5) * 0.35);
                if (bIdx === 1) markNamedPart(berry);
                canopyGroup.add(berry);

                if (bIdx % 2 === 1) {
                    const calyx = makeMesh(`bush_berry_calyx_${bIdx}`, calyxGeo, matLeafDeep);
                    calyx.position.set(cx + ox, cy + oy + rB * 0.80, cz + oz);
                    canopyGroup.add(calyx);
                }
            }
            if (ci === 0) {
                // Fallen berries resting on the front soil mound
                for (const [fi, fx, fz] of [[1, 0.12 * S * spread, 0.39 * S * spread], [2, 0.04 * S * spread, 0.43 * S * spread]]) {
                    const fb = makeMesh(`bush_fallen_berry_${fi}`, berryGeo, matBerry);
                    fb.position.set(fx, L.moundH * 0.52 + rB * 0.42, fz);
                    fb.rotation.set(0.42 * fi, 0.9 * fi, 0.25);
                    baseGroup.add(fb);
                }
            }
        }
        berryGeo.dispose();
        calyxGeo.dispose();

        // Five-petal blossoms with localized glowing nectar cores
        const petalPts = [];
        const petalSteps = 10;
        for (let k = 0; k < petalSteps; k++) {
            const a = (k / petalSteps) * Math.PI * 2;
            const rad = (k % 2 === 0 ? 1.0 : 0.46) * L.rBlossom;
            petalPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        const blossomGeo = makeBeveledExtrude(petalPts, 0.012 * S, 0.004 * S, { cornerRadius: 0.005 * S, bevelSegments: 1 });
        const coreGeo = makeLatheProfile([
            [0, -0.016 * S], [0.020 * S, -0.008 * S], [0.022 * S, 0.008 * S], [0, 0.020 * S]
        ], 8);

        const blossomDefs = [
            { lobeIdx: canopyLobes.length - 2, az: 0.65, el: 0.62 },
            { lobeIdx: canopyLobes.length - 1, az: 2.35, el: 0.58 },
            { lobeIdx: 1, az: 1.10, el: 0.42 },
            { lobeIdx: 3, az: 3.95, el: 0.44 }
        ];
        if (growthStage === 'overgrown') {
            blossomDefs.push({ lobeIdx: 0, az: 5.10, el: 0.78 });
        }
        for (const [bi, bd] of blossomDefs.entries()) {
            const host = canopyLobes[bd.lobeIdx % canopyLobes.length];
            const dx = Math.cos(bd.az) * Math.cos(bd.el);
            const dy = Math.sin(bd.el);
            const dz = Math.sin(bd.az) * Math.cos(bd.el);
            const bx = host.pos[0] + dx * host.r * host.sx * 0.90;
            const by = host.pos[1] + dy * host.r * host.sy * 0.90;
            const bz = host.pos[2] + dz * host.r * host.sz * 0.90;

            const flower = makeMesh(`bush_blossom_${bi + 1}`, blossomGeo, matBlossom);
            flower.position.set(bx, by, bz);
            flower.lookAt(bx + dx, by + dy, bz + dz);
            if (bi === 0) markNamedPart(flower);
            canopyGroup.add(flower);

            const stamen = makeMesh(`bush_nectar_core_${bi + 1}`, coreGeo, matNectarGlow, false);
            stamen.position.set(bx + dx * 0.010 * S, by + dy * 0.010 * S, bz + dz * 0.010 * S);
            stamen.lookAt(bx + dx * 2, by + dy * 2, bz + dz * 2);
            canopyGroup.add(stamen);
        }
        blossomGeo.dispose();
        coreGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    const crownTopY = L.coreY + L.rCore * 0.95 + L.rCrown * 0.65;
    addSocket('front_entry', animGroup, [0, L.moundH * 0.65, L.rMound * 1.02], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, crownTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(canopyGroup, { name: 'col_bush_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(baseGroup, { name: 'col_bush_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}