// Asset: arena_jungle_bush | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-chibi MOBA arena jungle stealth bush with layered cloud-puff canopies, sculpted tropical fronds, exposed roots, and asymmetric runestone & bioluminescent blooms.

export const meta = {
    id: 'arena_jungle_bush',
    name: 'Arena Jungle Bush',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['stealth_cover', 'foliage_cluster', 'night_bioluminescence'],
    sceneTags: ['bush', 'jungle', 'arena', 'moba', 'foliage', 'nature', 'tropical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'lush_emerald', options: ['lush_emerald', 'autumn_amber', 'twilight_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        canopyTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasRunestoneAndBlooms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Jungle Cover', values: { season: 'lush_emerald', accentColor: '', foliageSpread: 1.0, canopyTiers: 2, hasRunestoneAndBlooms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scrub Bush', values: { season: 'lush_emerald', accentColor: '', foliageSpread: 0.85, canopyTiers: 1, hasRunestoneAndBlooms: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Autumn Thicket', values: { season: 'autumn_amber', accentColor: '', foliageSpread: 1.2, canopyTiers: 3, hasRunestoneAndBlooms: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Twilight Spore Bush', values: { season: 'twilight_jade', accentColor: '#00E5FF', foliageSpread: 1.05, canopyTiers: 2, hasRunestoneAndBlooms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Crown Thicket', values: { season: 'autumn_amber', accentColor: '#FF9E2C', foliageSpread: 1.15, canopyTiers: 3, hasRunestoneAndBlooms: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['arena_jungle_totem', 'arena_healing_shrine', 'tropical_monstera_cluster', 'mossy_jungle_boulder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
        makeTaperedTube, makeLatheProfile, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['lush_emerald', 'autumn_amber', 'twilight_jade'], 'lush_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.25, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 1, 3, 2);
    const hasRunestoneAndBlooms = options.hasRunestoneAndBlooms !== undefined ? Boolean(options.hasRunestoneAndBlooms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ season, accentColor, foliageSpread, canopyTiers, hasRunestoneAndBlooms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        lush_emerald: {
            soil: '#5E4430', bark: '#6E4A2D', moss: '#4A8C3F', stone: '#737D87',
            leafDeep: '#255E38', leafMid: '#3C8C48', leafTip: '#68B84A', frond: '#347E44',
            petal: '#FF6B7A', mushroom: '#D97B48', glow: '#FFE159'
        },
        autumn_amber: {
            soil: '#5A3E2A', bark: '#644026', moss: '#6E7F34', stone: '#7C7A74',
            leafDeep: '#8A3E22', leafMid: '#C46428', leafTip: '#E59A38', frond: '#A85224',
            petal: '#FFD166', mushroom: '#C44D34', glow: '#FF9E2C'
        },
        twilight_jade: {
            soil: '#3D3846', bark: '#4D3C4A', moss: '#2E6E64', stone: '#646D7E',
            leafDeep: '#1D4B4E', leafMid: '#2B7A72', leafTip: '#4AA898', frond: '#246864',
            petal: '#C46DFF', mushroom: '#5A84C8', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.lush_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spread: foliageSpread,
        canopyTiers,
        moundRx: 1.08 * foliageSpread * S,
        moundRz: 0.96 * foliageSpread * S,
        moundH: 0.24 * S,
        coreY: 0.56 * S,
        rPuffBase: 0.50 * foliageSpread * S,
        rPuffMid: 0.44 * foliageSpread * S,
        rPuffTop: 0.36 * foliageSpread * S,
        frondLen: 0.68 * foliageSpread * S,
        frondW: 0.34 * S,
        stoneW: 0.46 * S,
        stoneH: 0.72 * S,
        stoneD: 0.30 * S
    });

    const matSoil = makeMat('mat_bush_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02, aoBottom: 0.52, microKind: 'stone' });
    const matBark = makeMat('mat_bush_bark', 'wood_natural', { color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark' });
    const matMoss = makeMat('mat_bush_moss', 'primary_surface', { color: pal.moss, roughness: 0.82, metalness: 0.02, aoBottom: 0.58 });
    const matStone = makeMat('mat_bush_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset, microKind: 'stone' });
    const matLeafDeep = makeMat('mat_bush_leaf_deep', 'primary_surface', { color: pal.leafDeep, roughness: 0.68, metalness: 0.02, aoBottom: 0.50 });
    const matLeafMid = makeMat('mat_bush_leaf_mid', 'primary_surface', { color: pal.leafMid, roughness: 0.56, metalness: 0.03, aoBottom: 0.58 });
    const matLeafTip = makeMat('mat_bush_leaf_tip', 'secondary_trim', { color: pal.leafTip, roughness: 0.46, metalness: 0.04, aoBottom: 0.66 });
    const matFrond = makeMat('mat_bush_frond', 'secondary_trim', { color: pal.frond, roughness: 0.44, metalness: 0.04, aoBottom: 0.56 });
    const matPetal = makeMat('mat_bush_petal', 'cloth_accent', { color: pal.petal, roughness: 0.36, metalness: 0.05 });
    const matMushroom = makeMat('mat_bush_mushroom', 'organic_skin', { color: pal.mushroom, roughness: 0.42, metalness: 0.04 });
    const matGlow = makeMat('mat_bush_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.lush_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bush_soil) matByName.mat_bush_soil.color.set(p.soil);
        if (matByName.mat_bush_bark) matByName.mat_bush_bark.color.set(p.bark);
        if (matByName.mat_bush_moss) matByName.mat_bush_moss.color.set(p.moss);
        if (matByName.mat_bush_stone) matByName.mat_bush_stone.color.set(p.stone);
        if (matByName.mat_bush_leaf_deep) matByName.mat_bush_leaf_deep.color.set(p.leafDeep);
        if (matByName.mat_bush_leaf_mid) matByName.mat_bush_leaf_mid.color.set(p.leafMid);
        if (matByName.mat_bush_leaf_tip) matByName.mat_bush_leaf_tip.color.set(p.leafTip);
        if (matByName.mat_bush_frond) matByName.mat_bush_frond.color.set(p.frond);
        if (matByName.mat_bush_petal) matByName.mat_bush_petal.color.set(p.petal);
        if (matByName.mat_bush_mushroom) matByName.mat_bush_mushroom.color.set(p.mushroom);
        if (matByName.mat_bush_glow) {
            matByName.mat_bush_glow.color.set(g);
            setDayEmissive(matByName.mat_bush_glow, g, 0.28);
            setNightEmissive(matByName.mat_bush_glow, g, 1.55);
        }
    });

    // 1. Grounded Mossy Earth Mound & Stepped Moss Collar
    const moundGeo = makeSmoothBlob(1.0, {
        wSeg: 16, hSeg: 10, amp: 0.06, freq: 2.2,
        scaleX: L.moundRx, scaleY: L.moundH * 0.56, scaleZ: L.moundRz, seed: 11
    });
    const moundMesh = markNamedPart(makeMesh('bush_soil_mound', moundGeo, matSoil));
    moundMesh.position.set(0, L.moundH * 0.54, 0);
    animGroup.add(moundMesh);

    const mossGeo = makeSmoothBlob(1.0, {
        wSeg: 14, hSeg: 8, amp: 0.08, freq: 2.8,
        scaleX: L.moundRx * 0.88, scaleY: L.moundH * 0.34, scaleZ: L.moundRz * 0.86, seed: 23
    });
    const mossCollar = markNamedPart(makeMesh('bush_moss_collar', mossGeo, matMoss));
    mossCollar.position.set(-0.04 * S, L.moundH * 0.86, -0.02 * S);
    animGroup.add(mossCollar);

    // 2. Chunky Twisted Jungle Roots & Internal Woody Stems (Visible at Base & Back-3/4)
    const rootDefs = [
        { name: 'bush_root_front_l', pts: [[-0.08 * S, L.moundH * 1.15, 0.04 * S], [0.32 * L.moundRx, L.moundH * 0.92, 0.28 * L.moundRz], [0.68 * L.moundRx, L.moundH * 0.38, 0.52 * L.moundRz]], r: [0.11 * S, 0.075 * S, 0.032 * S] },
        { name: 'bush_root_front_r', pts: [[0.06 * S, L.moundH * 1.12, 0.06 * S], [-0.34 * L.moundRx, L.moundH * 0.86, 0.34 * L.moundRz], [-0.72 * L.moundRx, L.moundH * 0.34, 0.48 * L.moundRz]], r: [0.105 * S, 0.07 * S, 0.03 * S] },
        { name: 'bush_root_back_arch', pts: [[-0.04 * S, L.moundH * 1.20, -0.10 * S], [-0.18 * L.moundRx, L.moundH * 1.18, -0.46 * L.moundRz], [-0.36 * L.moundRx, L.moundH * 0.36, -0.74 * L.moundRz]], r: [0.115 * S, 0.08 * S, 0.035 * S] },
        { name: 'bush_stem_core_a', pts: [[0, L.moundH * 0.72, 0], [0.14 * S, L.coreY, 0.08 * S], [0.22 * S, L.coreY + 0.34 * S, 0.04 * S]], r: [0.11 * S, 0.085 * S, 0.055 * S] },
        { name: 'bush_stem_core_b', pts: [[-0.06 * S, L.moundH * 0.72, -0.04 * S], [-0.22 * S, L.coreY + 0.06 * S, -0.10 * S], [-0.28 * S, L.coreY + 0.38 * S, -0.14 * S]], r: [0.105 * S, 0.08 * S, 0.05 * S] }
    ];
    for (const rd of rootDefs) {
        const tubeGeo = makeTaperedTube(rd.pts, rd.r, 10, 7, { capEnds: true });
        animGroup.add(makeMesh(rd.name, tubeGeo, matBark));
    }

    // 3. Layered Plump Cloud-Puff Vinyl Canopies (Tier 1 Base + Tier 2 Mid + Tier 3 Grand Crown)
    const lowerPuffs = [
        { name: 'bush_canopy_base_fl', pos: [0.46 * L.moundRx, L.moundH + 0.34 * S, 0.34 * L.moundRz], r: L.rPuffBase * 0.94, sc: [1.14, 0.86, 1.06], seed: 31, mat: matLeafDeep },
        { name: 'bush_canopy_base_fr', pos: [-0.48 * L.moundRx, L.moundH + 0.32 * S, 0.28 * L.moundRz], r: L.rPuffBase * 0.98, sc: [1.12, 0.88, 1.08], seed: 37, mat: matLeafDeep },
        { name: 'bush_canopy_base_bl', pos: [0.38 * L.moundRx, L.moundH + 0.38 * S, -0.38 * L.moundRz], r: L.rPuffBase * 1.02, sc: [1.10, 0.92, 1.12], seed: 41, mat: matLeafDeep },
        { name: 'bush_canopy_base_br', pos: [-0.42 * L.moundRx, L.moundH + 0.36 * S, -0.36 * L.moundRz], r: L.rPuffBase * 0.96, sc: [1.15, 0.88, 1.05], seed: 47, mat: matLeafDeep }
    ];
    for (const p of lowerPuffs) {
        const g = makeSmoothBlob(p.r, { wSeg: 14, hSeg: 10, amp: 0.11, freq: 2.5, scaleX: p.sc[0], scaleY: p.sc[1], scaleZ: p.sc[2], seed: p.seed });
        const m = markNamedPart(makeMesh(p.name, g, p.mat));
        m.position.set(p.pos[0], p.pos[1], p.pos[2]);
        m.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        animGroup.add(m);
    }

    const midPuffs = [
        { name: 'bush_canopy_mid_center', pos: [0.02 * S, L.moundH + 0.64 * S, 0.04 * S], r: L.rPuffMid * 1.16, sc: [1.16, 0.94, 1.12], seed: 53, mat: matLeafMid },
        { name: 'bush_canopy_mid_l', pos: [0.34 * L.moundRx, L.moundH + 0.62 * S, -0.08 * L.moundRz], r: L.rPuffMid * 0.96, sc: [1.08, 0.92, 1.04], seed: 59, mat: matLeafMid }
    ];
    if (canopyTiers >= 2) {
        midPuffs.push(
            { name: 'bush_canopy_mid_r', pos: [-0.36 * L.moundRx, L.moundH + 0.66 * S, 0.06 * L.moundRz], r: L.rPuffMid * 0.94, sc: [1.06, 0.96, 1.08], seed: 61, mat: matLeafMid },
            { name: 'bush_canopy_crown_tip', pos: [-0.08 * S, L.moundH + 0.96 * S, -0.06 * S], r: L.rPuffTop * 1.04, sc: [1.12, 0.88, 1.08], seed: 67, mat: matLeafTip }
        );
    }
    if (canopyTiers >= 3) {
        midPuffs.push(
            { name: 'bush_canopy_grand_crest', pos: [0.16 * S, L.moundH + 1.18 * S, 0.04 * S], r: L.rPuffTop * 0.92, sc: [1.05, 0.94, 1.02], seed: 73, mat: matLeafTip },
            { name: 'bush_canopy_grand_back', pos: [-0.22 * S, L.moundH + 1.04 * S, -0.26 * L.moundRz], r: L.rPuffTop * 0.88, sc: [1.08, 0.90, 1.04], seed: 79, mat: matLeafMid }
        );
    }
    for (const p of midPuffs) {
        const g = makeSmoothBlob(p.r, { wSeg: 14, hSeg: 10, amp: 0.12, freq: 2.7, scaleX: p.sc[0], scaleY: p.sc[1], scaleZ: p.sc[2], seed: p.seed });
        const m = markNamedPart(makeMesh(p.name, g, p.mat));
        m.position.set(p.pos[0], p.pos[1], p.pos[2]);
        m.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        animGroup.add(m);
    }

    // 4. Sculpted Broad Tropical Jungle Fronds (Curved 3D Blades Framing All 360° Views)
    const frondCount = 6 + canopyTiers * 2;
    const frondGeo = makeCurvedPatch(L.frondW, L.frondLen, 0.024 * S, 0.55, 0.72, { segX: 4, segY: 5, oval: 0.78 });
    for (let i = 0; i < frondCount; i++) {
        const ang = (i / frondCount) * Math.PI * 2 + 0.24;
        const isUpper = i % 2 === 1 && canopyTiers >= 2;
        const rRing = (isUpper ? 0.52 : 0.72) * L.moundRx;
        const fy = L.moundH + (isUpper ? 0.68 : 0.30) * S;
        const fm = makeMesh(`jungle_frond_${i + 1}`, frondGeo, isUpper ? matLeafTip : matFrond);
        fm.position.set(Math.sin(ang) * rRing, fy, Math.cos(ang) * rRing * (L.moundRz / L.moundRx));
        fm.rotation.order = 'YXZ';
        fm.rotation.set(isUpper ? 0.62 : 0.88, ang, (rand() - 0.5) * 0.14);
        animGroup.add(fm);
    }
    frondGeo.dispose();

    // 5. Grounded Mossy River Pebbles (Non-Overlapping Perimeter Details)
    const pebbleDefs = [
        [-0.78 * L.moundRx, 0.09 * S, 0.36 * L.moundRz, 0.14 * S, [1.2, 0.68, 1.0]],
        [0.14 * L.moundRx, 0.08 * S, 0.78 * L.moundRz, 0.12 * S, [1.3, 0.62, 0.92]],
        [0.64 * L.moundRx, 0.09 * S, -0.58 * L.moundRz, 0.15 * S, [1.15, 0.72, 1.05]]
    ];
    for (let i = 0; i < pebbleDefs.length; i++) {
        const [px, py, pz, rPeb, sc] = pebbleDefs[i];
        const pGeo = makeFaceted(makeSmoothBlob(rPeb, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: sc[0], scaleY: sc[1], scaleZ: sc[2], seed: 91 + i * 7 }));
        const pm = makeMesh(`bush_pebble_${i + 1}`, pGeo, matStone);
        pm.position.set(px, py, pz);
        pm.rotation.y = rand() * Math.PI;
        animGroup.add(pm);
    }

    // 6. Hero Asymmetric Accents: Ancient Arena Runestone + Bioluminescent Blossoms + Back-Side Shelf Mushrooms
    let runestoneGroup = null;
    if (hasRunestoneAndBlooms) {
        runestoneGroup = makeGroup('arena_runestone_group');
        const stoneX = 0.66 * L.moundRx;
        const stoneZ = 0.44 * L.moundRz;
        runestoneGroup.position.set(stoneX, L.moundH * 0.58, stoneZ);
        runestoneGroup.rotation.set(0.04, 0.52, -0.05);
        animGroup.add(runestoneGroup);

        const monolithGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stoneW, L.stoneH, L.stoneD, 0.06 * S, 2, 2.35, 0.82));
        const monolithMesh = markNamedPart(makeMesh('arena_runestone', monolithGeo, matStone));
        monolithMesh.position.set(0, L.stoneH * 0.48, 0);
        runestoneGroup.add(monolithMesh);

        const capMossGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.35, scaleY: 0.52, scaleZ: 0.95, seed: 103 });
        const capMoss = makeMesh('runestone_moss_cap', capMossGeo, matMoss);
        capMoss.position.set(-0.04 * S, L.stoneH * 0.92, -0.01 * S);
        runestoneGroup.add(capMoss);

        // Recessed Rune Plaque Seated Proud of Tapered Front Face
        const plaqueW = L.stoneW * 0.58;
        const plaqueH = L.stoneH * 0.50;
        const plaqueD = 0.065 * S;
        const plaqueY = L.stoneH * 0.50;
        const stoneFrontZAtPlaque = L.stoneD * 0.5 * (1 - 0.18 * (plaqueY / L.stoneH));
        const plaqueGeo = makeRecessedPanel(plaqueW, plaqueH, plaqueD, 0.032 * S, 0.024 * S, 0.008 * S);
        const plaqueMesh = markNamedPart(makeMesh('runestone_rune_plaque', plaqueGeo, matStone));
        plaqueMesh.position.set(0, plaqueY, stoneFrontZAtPlaque + plaqueD * 0.5 - 0.012 * S);
        runestoneGroup.add(plaqueMesh);

        const runeDecalMat = makeCanvasDecal('mat_arena_rune_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: '#2B323C', primaryColor: glowHex, accentColor: '#E6F4F1'
            });
        }, {
            width: 512, height: 512, roughness: 0.24, metalness: 0.12,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
        });
        mountSurfaceDecal('runestone_rune_decal', plaqueMesh, runeDecalMat, [plaqueW * 0.72, plaqueH * 0.76], {
            face: '+z', insideRecess: true, surfaceOffset: 0.0045, parent: runestoneGroup
        });

        // Glowing Jungle Blossoms (Front, Top-Crown & Left Flank)
        const bloomCoords = [
            { pos: [-0.52 * L.moundRx, L.moundH + 0.54 * S, 0.44 * L.moundRz], rot: [0.68, -0.78, 0] },
            { pos: [0.18 * L.moundRx, L.moundH + (canopyTiers >= 2 ? 0.96 : 0.74) * S, 0.26 * L.moundRz], rot: [0.35, 0.32, 0] },
            { pos: [-0.14 * L.moundRx, L.moundH + 0.76 * S, -0.46 * L.moundRz], rot: [-0.56, 0.18, 0] }
        ];
        const petalGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.35, scaleY: 0.44, scaleZ: 0.85, seed: 115 });
        const coreGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 0.95, scaleZ: 1.0, seed: 121 });
        for (let b = 0; b < bloomCoords.length; b++) {
            const bg = makeGroup(`jungle_blossom_${b + 1}`);
            bg.position.set(bloomCoords[b].pos[0], bloomCoords[b].pos[1], bloomCoords[b].pos[2]);
            bg.rotation.set(bloomCoords[b].rot[0], bloomCoords[b].rot[1], bloomCoords[b].rot[2]);
            for (let k = 0; k < 5; k++) {
                const pa = (k / 5) * Math.PI * 2;
                const pet = makeMesh(`blossom_${b + 1}_petal_${k + 1}`, petalGeo, matPetal);
                pet.position.set(Math.cos(pa) * 0.072 * S, 0, Math.sin(pa) * 0.072 * S);
                pet.rotation.y = -pa;
                bg.add(pet);
            }
            const core = makeMesh(`blossom_${b + 1}_core`, coreGeo, matGlow, false);
            core.position.set(0, 0.022 * S, 0);
            bg.add(core);
            animGroup.add(bg);
        }
        petalGeo.dispose();
        coreGeo.dispose();

        // Back-3/4 Bioluminescent Mushroom Cluster Seated on Rear-Left Soil Mound
        const mushProfile = [
            [0, 0], [0.032 * S, 0], [0.026 * S, 0.08 * S], [0.022 * S, 0.14 * S],
            [0.095 * S, 0.145 * S], [0.088 * S, 0.19 * S], [0.048 * S, 0.22 * S], [0, 0.23 * S]
        ];
        const mushGeo = makeLatheProfile(mushProfile, 12);
        const mushDefs = [
            { pos: [-0.56 * L.moundRx, L.moundH * 0.52, -0.58 * L.moundRz], sc: 1.05, tilt: [0.10, 0.4, -0.14] },
            { pos: [-0.42 * L.moundRx, L.moundH * 0.56, -0.68 * L.moundRz], sc: 0.78, tilt: [-0.12, 1.1, 0.10] },
            { pos: [-0.64 * L.moundRx, L.moundH * 0.44, -0.44 * L.moundRz], sc: 0.66, tilt: [0.14, -0.6, -0.08] }
        ];
        for (let m = 0; m < mushDefs.length; m++) {
            const md = mushDefs[m];
            const mesh = makeMesh(`bush_mushroom_${m + 1}`, mushGeo, m === 1 ? matGlow : matMushroom);
            mesh.position.set(md.pos[0], md.pos[1], md.pos[2]);
            mesh.scale.setScalar(md.sc);
            mesh.rotation.set(md.tilt[0], md.tilt[1], md.tilt[2]);
            animGroup.add(mesh);
        }
        mushGeo.dispose();
    }

    // 7. Standard Sockets & Colliders
    addSocket('tile_center', animGroup, [0, L.moundH * 0.92, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, 0, L.moundRz + 0.12 * S], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_bush_foliage', type: 'box', parentNode: animGroup, layer: 'foliage' });
    if (runestoneGroup) {
        addAutoCollider(runestoneGroup, { name: 'col_bush_runestone', type: 'box', parentNode: animGroup, layer: 'terrain' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}