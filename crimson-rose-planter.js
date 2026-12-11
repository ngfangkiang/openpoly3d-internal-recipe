// Asset: crimson_rose_planter | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi garden planter with layered crimson rose blooms, asymmetric wrought-iron trellis & warm night lantern.

export const meta = {
    id: 'crimson_rose_planter',
    name: 'Crimson Rose Planter',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['garden_foliage', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['planter', 'rose', 'crimson', 'flower', 'garden', 'botanical', 'trellis', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_crimson', options: ['terracotta_crimson', 'ivory_royal', 'slate_velvet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        planterWidth: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.55, step: 0.1 },
        bloomCount: { type: 'number', group: 'structure', default: 7, min: 4, max: 11, step: 1 },
        hasTrellisAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Rose Planter', values: { colorway: 'terracotta_crimson', accentColor: '', planterWidth: 1.15, bloomCount: 7, hasTrellisAndLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Window Box', values: { colorway: 'terracotta_crimson', accentColor: '', planterWidth: 0.85, bloomCount: 4, hasTrellisAndLantern: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Estate Rose Urn', values: { colorway: 'ivory_royal', accentColor: '', planterWidth: 1.55, bloomCount: 11, hasTrellisAndLantern: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Lantern Lit Rose Bower', values: { colorway: 'slate_velvet', accentColor: '#FF9E2C', planterWidth: 1.25, bloomCount: 8, hasTrellisAndLantern: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Low Courtyard Box', values: { colorway: 'ivory_royal', accentColor: '#FF3B6B', planterWidth: 1.35, bloomCount: 9, hasTrellisAndLantern: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stone_garden_bench', 'wrought_iron_garden_arch', 'terracotta_herb_pots', 'brass_watering_can'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_crimson', 'ivory_royal', 'slate_velvet'], 'terracotta_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const planterWidth = clamp(options.planterWidth, 0.85, 1.55, 1.15);
    const bloomCount = clampInt(options.bloomCount, 4, 11, 7);
    const hasTrellisAndLantern = options.hasTrellisAndLantern !== undefined ? Boolean(options.hasTrellisAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, planterWidth, bloomCount, hasTrellisAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_crimson: {
            stone: '#7C828C', body: '#B56345', trim: '#C97B5A',
            petal: '#C9243A', petalDeep: '#841224', foliage: '#2E6F40', foliageLight: '#4F9A52', glow: '#FF9E2C'
        },
        ivory_royal: {
            stone: '#8B8982', body: '#EAE1D2', trim: '#D6C8B2',
            petal: '#B81D38', petalDeep: '#720F20', foliage: '#2B6842', foliageLight: '#4B8E56', glow: '#FFB84D'
        },
        slate_velvet: {
            stone: '#525964', body: '#5D6673', trim: '#75808F',
            petal: '#D4264B', petalDeep: '#7D0E2B', foliage: '#265D3B', foliageLight: '#43844E', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (planterWidth + 0.16) * S,
        plinthH: 0.085 * S,
        plinthD: 0.78 * S,
        boxW: planterWidth * S,
        boxH: 0.48 * S,
        boxD: 0.62 * S,
        wallThick: 0.075 * S,
        cavityDepth: 0.16 * S,
        rimW: (planterWidth + 0.08) * S,
        rimH: 0.075 * S,
        rimD: 0.70 * S,
        plaqueW: Math.min(0.42, planterWidth * 0.38) * S,
        plaqueH: 0.16 * S,
        plaqueD: 0.024 * S,
        trellisH: 1.05 * S,
        trellisW: (planterWidth - 0.16) * S,
        rBloom: 0.078 * S,
        rBud: 0.040 * S,
        rPost: 0.020 * S,
        rLantern: 0.058 * S,
        rRivet: 0.015 * S
    });

    const matStone = makeMat('mat_planter_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matBody = makeMat('mat_planter_body', 'stone_mineral', { color: pal.body, roughness: 0.82, metalness: 0.02 });
    const matTrim = makeMat('mat_planter_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04 });
    const matSoil = makeMat('mat_planter_soil', 'stone_mineral', { color: '#463325', roughness: 0.92, metalness: 0.0 });
    const matPebble = makeMat('mat_planter_pebble', 'stone_mineral', { color: '#9BA0A6', roughness: 0.84, metalness: 0.02 });
    const matStem = makeMat('mat_rose_stem', 'wood_natural', { color: '#4B5E36', roughness: 0.76, metalness: 0.02, microKind: 'bark' });
    const matFoliage = makeMat('mat_rose_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.54, metalness: 0.02 });
    const matFoliageLight = makeMat('mat_rose_foliage_light', 'primary_surface', { color: pal.foliageLight, roughness: 0.48, metalness: 0.02 });
    const matPetal = makeMat('mat_rose_petal', 'cloth_accent', { color: pal.petal, roughness: 0.40, metalness: 0.04 });
    const matPetalDeep = makeMat('mat_rose_petal_deep', 'cloth_accent', { color: pal.petalDeep, roughness: 0.44, metalness: 0.04 });
    const matIron = makeMat('mat_planter_iron', 'metal_hardware', { color: '#343A44', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_planter_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#C8ECFF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.34, depthWrite: false });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_planter_stone) matByName.mat_planter_stone.color.set(p.stone);
        if (matByName.mat_planter_body) matByName.mat_planter_body.color.set(p.body);
        if (matByName.mat_planter_trim) matByName.mat_planter_trim.color.set(p.trim);
        if (matByName.mat_rose_petal) matByName.mat_rose_petal.color.set(p.petal);
        if (matByName.mat_rose_petal_deep) matByName.mat_rose_petal_deep.color.set(p.petalDeep);
        if (matByName.mat_rose_foliage) matByName.mat_rose_foliage.color.set(p.foliage);
        if (matByName.mat_rose_foliage_light) matByName.mat_rose_foliage_light.color.set(p.foliageLight);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('planter_vessel_group');
    animGroup.add(baseGroup);

    const plinth = markNamedPart(makeMesh('planter_stone_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.025 * S, 2, 2.4, 0.95), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinth);

    const boxBaseY = L.plinthH - 0.015 * S;
    const planterBox = markNamedPart(makeMesh('planter_main_box', makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallThick, L.cavityDepth, 0.018 * S, { upAxis: '+y' }), matBody));
    planterBox.position.set(0, boxBaseY + L.boxH * 0.5, 0);
    baseGroup.add(planterBox);

    const baseMolding = makeMesh('planter_base_molding', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.044 * S, 0.068 * S, L.boxD + 0.044 * S, 0.018 * S, 2, 2.45)), matTrim);
    baseMolding.position.set(0, boxBaseY + 0.038 * S, 0);
    baseGroup.add(baseMolding);

    const rimTopY = boxBaseY + L.boxH + 0.018 * S;
    const rimCollar = markNamedPart(makeMesh('planter_rim_collar', bakeConvexEdgeHighlight(makeRecessedPanel(L.rimW, L.rimH, L.rimD, L.wallThick + 0.028 * S, L.rimH * 0.78, 0.016 * S, { upAxis: '+y', omitBack: true })), matTrim));
    rimCollar.position.set(0, rimTopY - L.rimH * 0.5, 0);
    baseGroup.add(rimCollar);

    const pilasterH = L.boxH - 0.095 * S;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, pilasterH, 0.082 * S, 0.016 * S, 2, 2.5));
    const rivetGeo = makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet * 0.92, L.rRivet * 0.55], [0, L.rRivet * 0.85]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.boxW * 0.5 - 0.018 * S);
            const pz = sz * (L.boxD * 0.5 - 0.018 * S);
            const pil = makeMesh(`planter_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matTrim);
            pil.position.set(px, boxBaseY + L.boxH * 0.5, pz);
            baseGroup.add(pil);

            for (const ry of [-pilasterH * 0.34, pilasterH * 0.34]) {
                const rv = makeMesh(`planter_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
                rv.position.set(px, boxBaseY + L.boxH * 0.5 + ry, pz + sz * 0.036 * S);
                rv.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                baseGroup.add(rv);
            }
        }
    }
    pilasterGeo.dispose();
    rivetGeo.dispose();

    const sideBandGeo = makeRoundedBox(L.boxW - 0.18 * S, 0.042 * S, 0.022 * S, 0.008 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const band = makeMesh(`planter_trim_band_${sz > 0 ? 'f' : 'b'}`, sideBandGeo, matBrass);
        band.position.set(0, boxBaseY + L.boxH * 0.24, sz * (L.boxD * 0.5 + 0.006 * S));
        baseGroup.add(band);
    }
    sideBandGeo.dispose();

    const endPanelGeo = makeRoundedBox(0.024 * S, L.boxH * 0.46, L.boxD - 0.22 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const ep = makeMesh(`planter_side_panel_${sx > 0 ? 'l' : 'r'}`, endPanelGeo, matTrim);
        ep.position.set(sx * (L.boxW * 0.5 + 0.006 * S), boxBaseY + L.boxH * 0.52, 0);
        baseGroup.add(ep);
    }
    endPanelGeo.dispose();

    const plaquePlate = markNamedPart(makeMesh('planter_brass_plaque', bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.008 * S, 2, 2.5)), matBrass));
    plaquePlate.position.set(0, boxBaseY + L.boxH * 0.58, L.boxD * 0.5 + L.plaqueD * 0.5 - 0.004 * S);
    baseGroup.add(plaquePlate);

    const plaqueMat = makeCanvasDecal('mat_planter_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3B2818';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = Math.max(4, Math.round(h * 0.05));
        ctx2d.strokeRect(w * 0.04, h * 0.08, w * 0.92, h * 0.84);
        ctx2d.fillStyle = '#C9243A';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.16, h * 0.5, h * 0.20, 0, Math.PI * 2);
        ctx2d.arc(w * 0.84, h * 0.5, h * 0.20, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF3D6';
        ctx2d.font = `bold ${Math.round(h * 0.28)}px serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ROSA CRIMSON', w * 0.5, h * 0.52, w * 0.56);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.22, transparent: false });
    mountSurfaceDecal('planter_plaque_decal', plaquePlate, plaqueMat, [L.plaqueW * 0.88, L.plaqueH * 0.80], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const soilSurfaceY = boxBaseY + L.boxH - 0.055 * S;
    const soilMound = markNamedPart(makeMesh('planter_soil_mound', makeSmoothBlob(0.24 * S, {
        wSeg: 12, hSeg: 8, amp: 0.05,
        scaleX: (L.boxW - L.wallThick * 2.15) / (0.48 * S),
        scaleY: 0.42,
        scaleZ: (L.boxD - L.wallThick * 2.15) / (0.48 * S),
        seed: 19
    }), matSoil));
    soilMound.position.set(0, soilSurfaceY - 0.02 * S, 0);
    baseGroup.add(soilMound);

    const pebbleGeo = makeSmoothBlob(0.032 * S, { wSeg: 7, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.05, seed: 31 });
    for (const [pi, px, pz] of [
        [1, -L.boxW * 0.28, L.boxD * 0.16],
        [2, L.boxW * 0.24, L.boxD * 0.14],
        [3, -L.boxW * 0.14, -L.boxD * 0.15],
        [4, L.boxW * 0.29, -L.boxD * 0.12]
    ]) {
        const peb = makeMesh(`planter_pebble_${pi}`, pebbleGeo, matPebble);
        peb.position.set(px, soilSurfaceY + 0.015 * S, pz);
        peb.rotation.set(0, (rand() - 0.5) * 1.4, (rand() - 0.5) * 0.12);
        baseGroup.add(peb);
    }
    pebbleGeo.dispose();

    const foliageGroup = makeGroup('rose_bush_canopy_group');
    animGroup.add(foliageGroup);

    const spanX = Math.max(0.22 * S, L.boxW * 0.36);
    const spanZ = L.boxD * 0.20;
    const stemSeeds = [
        [-spanX * 0.65, 0.02 * S, 0.24 * S, -0.05 * S],
        [0, 0.04 * S, 0.34 * S, 0.02 * S],
        [spanX * 0.62, -0.03 * S, 0.26 * S, 0.04 * S],
        [-spanX * 0.25, -spanZ * 0.65, 0.30 * S, -0.04 * S],
        [spanX * 0.28, spanZ * 0.55, 0.22 * S, 0.03 * S]
    ];
    for (const [si, [sx, sz, sh, leanX]] of stemSeeds.entries()) {
        const pts = [
            [sx * 0.7, soilSurfaceY - 0.04 * S, sz * 0.7],
            [sx + leanX * 0.5, soilSurfaceY + sh * 0.48, sz + (rand() - 0.5) * 0.04 * S],
            [sx + leanX, soilSurfaceY + sh, sz]
        ];
        const stem = makeMesh(`rose_cane_${si + 1}`, makeTaperedTube(pts, [0.024 * S, 0.018 * S, 0.012 * S], 7, 6), matStem);
        foliageGroup.add(stem);
    }

    const puffSpecs = [
        { x: 0, y: 0.24 * S, z: 0.01 * S, r: 0.22 * S, sx: 1.35, sy: 0.88, sz: 1.05, light: false },
        { x: -spanX * 0.68, y: 0.18 * S, z: 0.04 * S, r: 0.19 * S, sx: 1.18, sy: 0.84, sz: 1.02, light: false },
        { x: spanX * 0.66, y: 0.19 * S, z: -0.03 * S, r: 0.19 * S, sx: 1.20, sy: 0.86, sz: 1.04, light: false },
        { x: -spanX * 0.26, y: 0.29 * S, z: -0.06 * S, r: 0.17 * S, sx: 1.12, sy: 0.92, sz: 1.00, light: true },
        { x: spanX * 0.28, y: 0.27 * S, z: 0.07 * S, r: 0.16 * S, sx: 1.14, sy: 0.88, sz: 0.96, light: true },
        { x: 0.04 * S, y: 0.15 * S, z: -spanZ * 0.72, r: 0.16 * S, sx: 1.22, sy: 0.78, sz: 0.92, light: false },
        { x: -0.05 * S, y: 0.14 * S, z: spanZ * 0.76, r: 0.15 * S, sx: 1.18, sy: 0.76, sz: 0.90, light: true }
    ];
    for (const [fi, pf] of puffSpecs.entries()) {
        const puffGeo = makeSmoothBlob(pf.r, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: pf.sx, scaleY: pf.sy, scaleZ: pf.sz, seed: 41 + fi * 7 });
        const puff = makeMesh(`rose_foliage_puff_${fi + 1}`, puffGeo, pf.light ? matFoliageLight : matFoliage);
        puff.position.set(pf.x, soilSurfaceY + pf.y, pf.z);
        puff.rotation.set((rand() - 0.5) * 0.10, (rand() - 0.5) * 0.40, (rand() - 0.5) * 0.10);
        foliageGroup.add(puff);
    }

    const calyxGeo = makeLatheProfile([
        [0, -0.015 * S], [0.016 * S, -0.010 * S], [L.rBloom * 0.58, 0.012 * S],
        [L.rBloom * 0.42, 0.022 * S], [0, 0.016 * S]
    ], 8);
    const outerRoseGeo = makeLatheProfile([
        [0, 0], [L.rBloom * 0.52, 0.008 * S], [L.rBloom * 0.96, 0.036 * S],
        [L.rBloom * 1.02, 0.072 * S], [L.rBloom * 0.78, 0.094 * S],
        [L.rBloom * 0.56, 0.068 * S], [0, 0.048 * S]
    ], 10);
    const innerHeartGeo = makeLatheProfile([
        [0, 0.036 * S], [L.rBloom * 0.46, 0.044 * S], [L.rBloom * 0.54, 0.082 * S],
        [L.rBloom * 0.34, 0.104 * S], [0, 0.096 * S]
    ], 8);
    const budGeo = makeLatheProfile([
        [0, 0], [L.rBud * 0.68, 0.014 * S], [L.rBud * 0.84, 0.042 * S],
        [L.rBud * 0.42, 0.074 * S], [0, 0.084 * S]
    ], 8);

    const bloomSlots = [
        [0.02 * S, 0.38 * S, 0.04 * S, 0.18, 0.0, 1.06],
        [-spanX * 0.72, 0.28 * S, 0.14 * S, 0.42, -0.45, 0.96],
        [spanX * 0.68, 0.30 * S, 0.12 * S, 0.38, 0.48, 0.98],
        [-spanX * 0.28, 0.39 * S, -0.10 * S, -0.26, -0.35, 0.94],
        [spanX * 0.30, 0.35 * S, 0.16 * S, 0.44, 0.25, 0.92],
        [-spanX * 0.88, 0.20 * S, -0.06 * S, 0.24, -1.15, 0.86],
        [spanX * 0.85, 0.22 * S, -0.08 * S, 0.22, 1.18, 0.88],
        [0.0, 0.26 * S, -spanZ * 0.95, -0.48, 0.05, 0.92],
        [-spanX * 0.42, 0.24 * S, 0.20 * S, 0.54, -0.22, 0.86],
        [spanX * 0.45, 0.26 * S, -spanZ * 0.78, -0.42, 0.55, 0.88],
        [-spanX * 0.12, 0.32 * S, 0.21 * S, 0.52, 0.12, 0.90]
    ];

    for (let bi = 0; bi < bloomCount; bi++) {
        const [bx, by, bz, tiltX, yawY, sc] = bloomSlots[bi % bloomSlots.length];
        const roseNode = makeGroup(`crimson_rose_${bi + 1}`);
        roseNode.position.set(bx, soilSurfaceY + by, bz);
        roseNode.rotation.set(tiltX, yawY, (rand() - 0.5) * 0.25);
        roseNode.scale.setScalar(sc);
        const calyx = makeMesh(`rose_calyx_${bi + 1}`, calyxGeo, matStem);
        const outer = makeMesh(`rose_petals_${bi + 1}`, outerRoseGeo, matPetal);
        const heart = makeMesh(`rose_heart_${bi + 1}`, innerHeartGeo, matPetalDeep);
        roseNode.add(calyx, outer, heart);
        foliageGroup.add(roseNode);
        if (bi === 0) markNamedPart(outer);
    }

    const budSlots = [
        [-spanX * 0.52, 0.35 * S, 0.06 * S, 0.32, -0.5],
        [spanX * 0.52, 0.36 * S, -0.02 * S, -0.28, 0.6],
        [0.14 * S, 0.41 * S, -0.14 * S, -0.35, 0.2],
        [-0.18 * S, 0.24 * S, -spanZ * 0.85, -0.45, -0.4]
    ];
    for (const [ui, [ux, uy, uz, rx, ry]] of budSlots.entries()) {
        const bud = makeMesh(`crimson_rosebud_${ui + 1}`, budGeo, matPetalDeep);
        bud.position.set(ux, soilSurfaceY + uy, uz);
        bud.rotation.set(rx, ry, 0);
        foliageGroup.add(bud);
    }

    const fairyBulbGeo = makeSmoothBlob(0.017 * S, { wSeg: 7, hSeg: 6, amp: 0.04, seed: 73 });
    for (const [gi, gx, gy, gz] of [
        [1, -spanX * 0.46, 0.31 * S, 0.16 * S],
        [2, spanX * 0.42, 0.33 * S, 0.12 * S],
        [3, -0.06 * S, 0.36 * S, -0.14 * S]
    ]) {
        const bulb = makeMesh(`bush_fairy_light_${gi}`, fairyBulbGeo, matGlow, false);
        bulb.position.set(gx, soilSurfaceY + gy, gz);
        foliageGroup.add(bulb);
    }
    fairyBulbGeo.dispose();

    let topMountY = soilSurfaceY + 0.48 * S;
    let trellisGroup = null;

    if (hasTrellisAndLantern) {
        trellisGroup = makeGroup('trellis_and_lantern_group');
        animGroup.add(trellisGroup);

        const tz = -L.boxD * 0.5 + L.wallThick * 0.52;
        const postBotY = soilSurfaceY - 0.05 * S;
        const postTopY = rimTopY + L.trellisH * 0.72;
        const halfTW = L.trellisW * 0.5;
        const archPeakY = rimTopY + L.trellisH;
        topMountY = archPeakY + 0.04 * S;

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`trellis_post_${sgn > 0 ? 'l' : 'r'}`, [sgn * halfTW, postBotY, tz], [sgn * halfTW, postTopY, tz], L.rPost, matIron, { parent: trellisGroup, embed: 0.02 * S });
        }

        const archPts = [];
        const archSteps = 10;
        for (let k = 0; k <= archSteps; k++) {
            const ang = Math.PI - (k / archSteps) * Math.PI;
            archPts.push([
                Math.cos(ang) * halfTW,
                postTopY + Math.sin(ang) * (archPeakY - postTopY),
                tz
            ]);
        }
        const archMesh = markNamedPart(makeMesh('trellis_iron_arch', makeTaperedTube(archPts, L.rPost, 14, 7), matIron));
        trellisGroup.add(archMesh);

        const barH1 = rimTopY + L.trellisH * 0.26;
        const barH2 = rimTopY + L.trellisH * 0.52;
        makeStrutBetween('trellis_rail_low', [-halfTW, barH1, tz + 0.010 * S], [halfTW, barH1, tz + 0.010 * S], L.rPost * 0.65, matIron, { parent: trellisGroup, embed: 0.015 * S });
        makeStrutBetween('trellis_rail_high', [-halfTW, barH2, tz + 0.010 * S], [halfTW, barH2, tz + 0.010 * S], L.rPost * 0.65, matIron, { parent: trellisGroup, embed: 0.015 * S });
        makeStrutBetween('trellis_diag_a', [-halfTW * 0.92, barH1, tz - 0.010 * S], [halfTW * 0.92, barH2, tz - 0.010 * S], L.rPost * 0.52, matIron, { parent: trellisGroup, embed: 0.015 * S });
        makeStrutBetween('trellis_diag_b', [halfTW * 0.92, barH1, tz + 0.022 * S], [-halfTW * 0.92, barH2, tz + 0.022 * S], L.rPost * 0.52, matIron, { parent: trellisGroup, embed: 0.015 * S });

        const finial = makeMesh('trellis_brass_finial', makeLatheProfile([
            [0, 0], [0.022 * S, 0.010 * S], [0.032 * S, 0.038 * S], [0.014 * S, 0.072 * S], [0, 0.095 * S]
        ], 8), matBrass);
        finial.position.set(0, archPeakY - 0.012 * S, tz);
        trellisGroup.add(finial);

        const vinePts = [
            [-halfTW * 0.82, soilSurfaceY + 0.14 * S, tz + 0.04 * S],
            [-halfTW * 0.96, barH1 + 0.04 * S, tz + 0.035 * S],
            [-halfTW * 0.74, barH2 + 0.06 * S, tz + 0.038 * S],
            [-halfTW * 0.25, archPeakY - 0.06 * S, tz + 0.036 * S]
        ];
        const vineMesh = makeMesh('trellis_climbing_vine', makeTaperedTube(vinePts, [0.016 * S, 0.014 * S, 0.011 * S, 0.008 * S], 12, 6), matStem);
        trellisGroup.add(vineMesh);

        for (const [ci, [cx, cy, cz, rx, ry]] of [
            [1, [-halfTW * 0.86, barH2 + 0.02 * S, tz + 0.055 * S, 0.65, -0.2]],
            [2, [-halfTW * 0.34, archPeakY - 0.07 * S, tz + 0.055 * S, 0.55, 0.15]]
        ]) {
            const cRose = makeGroup(`trellis_climb_rose_${ci}`);
            cRose.position.set(cx, cy, cz);
            cRose.rotation.set(rx, ry, 0);
            cRose.scale.setScalar(0.82);
            cRose.add(makeMesh(`climb_calyx_${ci}`, calyxGeo, matStem), makeMesh(`climb_petal_${ci}`, outerRoseGeo, matPetal), makeMesh(`climb_heart_${ci}`, innerHeartGeo, matPetalDeep));
            trellisGroup.add(cRose);
        }

        const hookBaseX = halfTW;
        const hookBaseY = postTopY - 0.06 * S;
        const lanternX = halfTW + 0.16 * S;
        const lanternTopY = hookBaseY + 0.04 * S;
        const hookPts = [
            [hookBaseX - 0.01 * S, hookBaseY, tz],
            [hookBaseX + 0.08 * S, hookBaseY + 0.09 * S, tz + 0.05 * S],
            [lanternX, lanternTopY + 0.06 * S, tz + 0.10 * S],
            [lanternX, lanternTopY + 0.01 * S, tz + 0.10 * S]
        ];
        const hookArm = makeMesh('lantern_shepherd_arm', makeTaperedTube(hookPts, L.rPost * 0.62, 10, 6), matIron);
        trellisGroup.add(hookArm);

        const lanternZ = tz + 0.10 * S;
        const lanternCenterY = lanternTopY - 0.11 * S;
        makeStrutBetween('lantern_hang_chain', [lanternX, lanternTopY + 0.02 * S, lanternZ], [lanternX, lanternCenterY + 0.065 * S, lanternZ], 0.008 * S, matBrass, { parent: trellisGroup, embed: 0.01 * S });

        const capGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.15, 0.006 * S], [L.rLantern * 0.85, 0.036 * S],
            [L.rLantern * 0.34, 0.054 * S], [0, 0.062 * S]
        ], 10);
        const lanternCap = markNamedPart(makeMesh('garden_lantern_cap', capGeo, matBrass));
        lanternCap.position.set(lanternX, lanternCenterY + 0.045 * S, lanternZ);
        trellisGroup.add(lanternCap);

        const baseCapGeo = makeLatheProfile([
            [0, -0.024 * S], [L.rLantern * 0.68, -0.018 * S], [L.rLantern * 1.04, 0.008 * S], [0, 0.010 * S]
        ], 10);
        const lanternBase = makeMesh('garden_lantern_base', baseCapGeo, matBrass);
        lanternBase.position.set(lanternX, lanternCenterY - 0.055 * S, lanternZ);
        trellisGroup.add(lanternBase);

        const glassGeo = makeLatheProfile([
            [0, -0.050 * S], [L.rLantern * 0.86, -0.050 * S], [L.rLantern * 0.94, 0],
            [L.rLantern * 0.86, 0.050 * S], [0, 0.050 * S]
        ], 10);
        const lanternGlass = makeMesh('garden_lantern_glass', glassGeo, matGlass, false);
        lanternGlass.position.set(lanternX, lanternCenterY, lanternZ);
        trellisGroup.add(lanternGlass);

        const glowCore = makeMesh('garden_lantern_core', makeSmoothBlob(L.rLantern * 0.44, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.25, seed: 89 }), matGlow, false);
        glowCore.position.set(lanternX, lanternCenterY - 0.004 * S, lanternZ);
        trellisGroup.add(glowCore);

        capGeo.dispose();
        baseCapGeo.dispose();
        glassGeo.dispose();
    }

    calyxGeo.dispose();
    outerRoseGeo.dispose();
    innerHeartGeo.dispose();
    budGeo.dispose();

    addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, topMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_planter_vessel', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(foliageGroup, { name: 'col_rose_canopy', type: 'box', parentNode: animGroup, layer: 'foliage' });
    if (trellisGroup) {
        addAutoCollider(trellisGroup, { name: 'col_trellis_arch', type: 'box', parentNode: animGroup, layer: 'architecture' });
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