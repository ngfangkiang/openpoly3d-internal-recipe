// Asset: isometric_rock_prop | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi isometric boulder outcrop with chiseled implicit-blob strata, moss cushions, runestone & crystals.

export const meta = {
    id: 'isometric_rock_prop',
    name: 'Isometric Rock Prop',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_scatter', 'cover_prop', 'night_glow_accents'],
    sceneTags: ['rock', 'boulder', 'isometric', 'nature', 'scatter', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_granite', options: ['mossy_granite', 'red_sandstone', 'obsidian_basalt', 'frost_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boulderHeight: { type: 'number', group: 'proportion', default: 0.95, min: 0.65, max: 1.25, step: 0.15 },
        hasRunestoneAndCrystals: { type: 'boolean', group: 'structure', default: true },
        foliageDensity: { type: 'select', group: 'structure', default: 'lush_ferns', options: ['none', 'moss_tufts', 'lush_ferns'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 }
    },
    presets: {
        default_hero: {
            label: 'Mossy Rune Outcrop',
            values: { colorway: 'mossy_granite', accentColor: '', boulderHeight: 0.95, hasRunestoneAndCrystals: true, foliageDensity: 'lush_ferns', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Pebble Cluster',
            values: { colorway: 'mossy_granite', accentColor: '', boulderHeight: 0.65, hasRunestoneAndCrystals: false, foliageDensity: 'none', nightMode: false, scale: 0.75 }
        },
        grand_max: {
            label: 'Grand Canyon Spire',
            values: { colorway: 'red_sandstone', accentColor: '', boulderHeight: 1.25, hasRunestoneAndCrystals: true, foliageDensity: 'lush_ferns', nightMode: false, scale: 1.35 }
        },
        night_or_state: {
            label: 'Obsidian Glow Shrine',
            values: { colorway: 'obsidian_basalt', accentColor: '#00E5FF', boulderHeight: 0.95, hasRunestoneAndCrystals: true, foliageDensity: 'moss_tufts', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Frost Slate Crag',
            values: { colorway: 'frost_slate', accentColor: '#FF9E2C', boulderHeight: 1.10, hasRunestoneAndCrystals: false, foliageDensity: 'moss_tufts', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mossy_forest_stump', 'isometric_grass_patch', 'crystal_ore_vein', 'ancient_waystone_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob, makeLatheProfile, makeImplicitBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeGroundFoliageClump, makeFoliageAlphaTexture, mountOnBounds,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_granite', 'red_sandstone', 'obsidian_basalt', 'frost_slate'], 'mossy_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boulderHeight = clamp(options.boulderHeight, 0.65, 1.25, 0.95);
    const hasRunestoneAndCrystals = options.hasRunestoneAndCrystals !== undefined ? Boolean(options.hasRunestoneAndCrystals) : true;
    const foliageDensity = pick(options.foliageDensity, ['none', 'moss_tufts', 'lush_ferns'], 'lush_ferns');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ colorway, accentColor, boulderHeight, hasRunestoneAndCrystals, foliageDensity, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_granite: { rockA: '#7A828E', rockB: '#626B78', earth: '#6E5540', moss: '#56A846', mossTip: '#7ED15B', cap: '#C93B4B', crystal: '#00E5FF' },
        red_sandstone: { rockA: '#B86B4B', rockB: '#944F35', earth: '#7D4C34', moss: '#7B9444', mossTip: '#A4BC5C', cap: '#D4823B', crystal: '#FF9E2C' },
        obsidian_basalt: { rockA: '#434A56', rockB: '#2E343E', earth: '#3A3A42', moss: '#3B7862', mossTip: '#54A688', cap: '#9B4DCA', crystal: '#00E5FF' },
        frost_slate: { rockA: '#8D9CAE', rockB: '#6E7D90', earth: '#5F6B7A', moss: '#D8EAF6', mossTip: '#EEF5FB', cap: '#4B82C3', crystal: '#7CE8FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_granite;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const hRatio = boulderHeight / 0.95;
    const L = strictLayout({
        S,
        hRatio,
        plinthW: 1.56 * S,
        plinthD: 1.46 * S,
        plinthH: 0.14 * S,
        turfH: 0.055 * S,
        heroH: boulderHeight * S,
        heroW: 0.86 * S,
        heroD: 0.78 * S,
        shoulderH: 0.56 * hRatio * S,
        slabH: 0.22 * S,
        buttressH: 0.48 * hRatio * S,
        hasRunestoneAndCrystals,
        hasMoss: foliageDensity !== 'none',
        hasFerns: foliageDensity === 'lush_ferns'
    });

    const matRockA = makeMat('mat_rock_primary', 'stone_mineral', {
        color: pal.rockA, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoBottom: 0.52
    });
    const matRockB = makeMat('mat_rock_secondary', 'stone_mineral', {
        color: pal.rockB, roughness: 0.84, metalness: 0.04, microKind: 'stone', weathering: 'subtle', aoBottom: 0.48
    });
    const matEarth = makeMat('mat_earth_base', 'stone_mineral', {
        color: pal.earth, roughness: 0.91, metalness: 0.02, microKind: 'stone', aoBottom: 0.46
    });
    const matMoss = makeMat('mat_moss_turf', 'primary_surface', {
        color: pal.moss, roughness: 0.78, metalness: 0.02, aoBottom: 0.54
    });
    const matShroomCap = makeMat('mat_mushroom_cap', 'organic_skin', {
        color: pal.cap, roughness: 0.44, metalness: 0.04, aoBottom: 0.62
    });
    const matShroomStem = makeMat('mat_mushroom_stem', 'organic_skin', {
        color: '#FFF6E5', roughness: 0.52, metalness: 0.02, aoBottom: 0.58
    });
    const matBrass = makeMat('mat_rune_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCrystal = makeMat('mat_crystal_gem', 'emissive_core', {
        color: crystalHex, roughness: 0.12, metalness: 0.18,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.18,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const runeDecalMat = makeCanvasDecal('mat_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#313742';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = crystalHex;
        ctx2d.lineWidth = Math.round(w * 0.045);
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.strokeRect(w * 0.10, h * 0.10, w * 0.80, h * 0.80);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.18);
        ctx2d.lineTo(w * 0.50, h * 0.82);
        ctx2d.moveTo(w * 0.50, h * 0.26);
        ctx2d.lineTo(w * 0.72, h * 0.42);
        ctx2d.lineTo(w * 0.50, h * 0.56);
        ctx2d.moveTo(w * 0.50, h * 0.44);
        ctx2d.lineTo(w * 0.28, h * 0.62);
        ctx2d.lineTo(w * 0.50, h * 0.76);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.50, h * 0.50, w * 0.055, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.12, transparent: false,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.15 : 0.15,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.15,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_rock_primary) matByName.mat_rock_primary.color.set(p.rockA);
        if (matByName.mat_rock_secondary) matByName.mat_rock_secondary.color.set(p.rockB);
        if (matByName.mat_earth_base) matByName.mat_earth_base.color.set(p.earth);
        if (matByName.mat_moss_turf) matByName.mat_moss_turf.color.set(p.moss);
        if (matByName.mat_mushroom_cap) matByName.mat_mushroom_cap.color.set(p.cap);
        if (matByName.mat_crystal_gem) {
            matByName.mat_crystal_gem.color.set(cHex);
            setDayEmissive(matByName.mat_crystal_gem, cHex, 0.18);
            setNightEmissive(matByName.mat_crystal_gem, cHex, 1.35);
        }
        if (matByName.mat_rune_decal) {
            setDayEmissive(matByName.mat_rune_decal, cHex, 0.15);
            setNightEmissive(matByName.mat_rune_decal, cHex, 1.15);
        }
    });

    const plinth = markNamedPart(makeMesh(
        'rock_earth_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.35, 0.90)),
        matEarth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthRim = makeMesh(
        'rock_plinth_rim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.10 * S, 0.05 * S, L.plinthD - 0.10 * S, 0.025 * S, 2, 2.4, 0.94)),
        matRockB
    );
    plinthRim.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(plinthRim);

    const deckY = L.plinthH + 0.032 * S;
    if (L.hasMoss) {
        const turfCap = markNamedPart(makeMesh(
            'rock_turf_cap',
            makeRoundedBox(L.plinthW - 0.16 * S, L.turfH, L.plinthD - 0.16 * S, 0.025 * S, 2, 2.35, 0.96),
            matMoss
        ));
        turfCap.position.set(0, deckY + L.turfH * 0.35, 0);
        animGroup.add(turfCap);
    }

    const heroGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.28 * L.heroH, 0], rx: 0.44 * L.heroW, ry: 0.34 * L.heroH, rz: 0.42 * L.heroD },
        { op: 'add', pos: [-0.08 * L.heroW, 0.58 * L.heroH, -0.04 * L.heroD], rx: 0.34 * L.heroW, ry: 0.30 * L.heroH, rz: 0.32 * L.heroD },
        { op: 'add', pos: [0.14 * L.heroW, 0.42 * L.heroH, 0.06 * L.heroD], rx: 0.28 * L.heroW, ry: 0.24 * L.heroH, rz: 0.26 * L.heroD },
        { op: 'add', pos: [-0.04 * L.heroW, 0.80 * L.heroH, -0.02 * L.heroD], rx: 0.22 * L.heroW, ry: 0.18 * L.heroH, rz: 0.20 * L.heroD },
        { op: 'sub', pos: [0.22 * L.heroW, 0.72 * L.heroH, 0.18 * L.heroD], r: 0.18 * S, k: 0.08 },
        { op: 'sub', pos: [-0.24 * L.heroW, 0.56 * L.heroH, -0.22 * L.heroD], r: 0.16 * S, k: 0.08 }
    ], { resolution: 22, blend: 0.09 * S, noiseAmp: 0.026 * S, noiseFreq: 3.4, seed: 17 })));
    const heroBoulder = markNamedPart(makeMesh('rock_hero_boulder', heroGeo, matRockA));
    heroBoulder.position.set(-0.04 * S, deckY - 0.02 * S, -0.04 * S);
    animGroup.add(heroBoulder);

    const shoulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.26 * L.shoulderH, 0], rx: 0.28 * S, ry: 0.28 * L.shoulderH, rz: 0.26 * S },
        { op: 'add', pos: [0.06 * S, 0.56 * L.shoulderH, -0.04 * S], rx: 0.21 * S, ry: 0.26 * L.shoulderH, rz: 0.20 * S },
        { op: 'sub', pos: [0.18 * S, 0.54 * L.shoulderH, 0.12 * S], r: 0.11 * S, k: 0.06 }
    ], { resolution: 18, blend: 0.07 * S, noiseAmp: 0.022 * S, noiseFreq: 4.1, seed: 31 })));
    const shoulderBoulder = markNamedPart(makeMesh('rock_shoulder_boulder', shoulderGeo, matRockB));
    shoulderBoulder.position.set(0.32 * S, deckY - 0.015 * S, -0.14 * S);
    shoulderBoulder.rotation.set(0.05, -0.35 + (rand() - 0.5) * 0.06, -0.08);
    animGroup.add(shoulderBoulder);

    const frontSlab = markNamedPart(makeMesh(
        'rock_front_slab',
        bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.05, seed: 43 }))),
        matRockB
    ));
    frontSlab.position.set(-0.18 * S, deckY + 0.07 * S, 0.38 * S);
    frontSlab.rotation.set(0.04, 0.22, -0.03);
    animGroup.add(frontSlab);

    const backButtress = markNamedPart(makeMesh(
        'rock_back_buttress',
        bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 0.92 * hRatio, scaleZ: 0.88, seed: 59 }))),
        matRockA
    ));
    backButtress.position.set(-0.16 * S, deckY + 0.17 * hRatio * S, -0.36 * S);
    backButtress.rotation.set(-0.08, -0.28, 0.05);
    animGroup.add(backButtress);

    const sideOutcrop = makeMesh(
        'rock_side_outcrop',
        bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.05, scaleY: 0.86 * hRatio, scaleZ: 1.12, seed: 71 }))),
        matRockB
    );
    sideOutcrop.position.set(-0.40 * S, deckY + 0.14 * hRatio * S, 0.04 * S);
    sideOutcrop.rotation.set(0.03, 0.42, 0.10);
    animGroup.add(sideOutcrop);

    const capLedge = makeMesh(
        'rock_cap_ledge',
        bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.46 * S, 0.11 * S, 0.36 * S, 0.035 * S, 2, 2.35, 0.86))),
        matRockB
    );
    capLedge.position.set(-0.06 * S, deckY + L.heroH * 0.64, -0.02 * S);
    capLedge.rotation.set(0.06, 0.18, -0.08);
    animGroup.add(capLedge);

    const strataGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.38 * S, 0.08 * S, 0.22 * S, 0.025 * S, 1, 2.4, 0.90)));
    for (const [si, sx, sy, sz, ry] of [
        [1, 0.10 * S, deckY + L.heroH * 0.34, 0.24 * S, 0.28],
        [2, -0.18 * S, deckY + L.heroH * 0.42, -0.26 * S, -0.36]
    ]) {
        const rib = makeMesh(`rock_strata_rib_${si}`, strataGeo, matRockB);
        rib.position.set(sx, sy, sz);
        rib.rotation.set(0.04, ry, -0.04);
        animGroup.add(rib);
    }
    strataGeo.dispose();

    const pebbleSpec = [
        [1, 0.46 * S, 0.34 * S, 0.095 * S, 1.25, 0.68, 1.05, matRockA],
        [2, 0.26 * S, 0.46 * S, 0.075 * S, 1.15, 0.72, 0.95, matRockB],
        [3, -0.48 * S, 0.34 * S, 0.088 * S, 1.20, 0.64, 1.10, matRockA],
        [4, -0.50 * S, -0.32 * S, 0.092 * S, 1.18, 0.70, 1.00, matRockB],
        [5, 0.18 * S, -0.48 * S, 0.084 * S, 1.30, 0.62, 0.96, matRockA],
        [6, 0.50 * S, -0.06 * S, 0.078 * S, 1.10, 0.74, 1.15, matRockB]
    ];
    for (const [pi, px, pz, rPebble, sx, sy, sz, pMat] of pebbleSpec) {
        const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rPebble, { wSeg: 8, hSeg: 6, amp: 0.11, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 80 + pi * 7 })));
        const peb = makeMesh(`rock_pebble_${pi}`, pGeo, pMat);
        peb.position.set(px, deckY + rPebble * sy * 0.52, pz);
        peb.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
        animGroup.add(peb);
    }

    if (L.hasRunestoneAndCrystals) {
        const runeTablet = markNamedPart(makeMesh(
            'rock_runestone_tablet',
            makeRecessedPanel(0.26 * S, 0.34 * S, 0.09 * S, 0.032 * S, 0.036 * S, 0.012 * S),
            matRockB
        ));
        mountOnBounds(runeTablet, heroBoulder, '+z', 0.03 * S, [0.06 * S, -0.08 * S, 0], animGroup);
        runeTablet.rotation.set(-0.14, 0.18, -0.04);

        mountSurfaceDecal('rock_rune_decal', runeTablet, runeDecalMat, [0.18 * S, 0.25 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.036 * S, surfaceOffset: 0.0045 * S, parent: runeTablet
        });

        const pinGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.012 * S], [0.010 * S, 0.022 * S], [0, 0.024 * S]], 8);
        for (const [side, px] of [['l', -0.095 * S], ['r', 0.095 * S]]) {
            const pin = makeMesh(`rock_rune_pin_${side}`, pinGeo, matBrass);
            pin.position.set(px, 0.13 * S, 0.038 * S);
            pin.rotation.x = Math.PI * 0.5;
            runeTablet.add(pin);
        }
        pinGeo.dispose();

        const crystalSpecs = [
            [1, -0.34 * S, deckY + 0.12 * S, 0.24 * S, 0.055 * S, 0.30 * S, 0.18, 0.4, 0.24],
            [2, -0.44 * S, deckY + 0.08 * S, 0.18 * S, 0.042 * S, 0.22 * S, -0.10, 1.1, 0.38],
            [3, -0.28 * S, deckY + 0.09 * S, 0.30 * S, 0.036 * S, 0.17 * S, 0.26, -0.5, 0.14]
        ];
        for (const [ci, cx, cy, cz, rCrystal, cH, rx, ry, rz] of crystalSpecs) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [rCrystal * 0.85, 0], [rCrystal, cH * 0.68], [rCrystal * 0.42, cH * 0.90], [0, cH]
            ], 6)));
            const crys = markNamedPart(makeMesh(`rock_crystal_${ci}`, cGeo, matCrystal));
            crys.position.set(cx, cy, cz);
            crys.rotation.set(rx, ry, rz);
            animGroup.add(crys);
        }
    }

    if (L.hasMoss) {
        const mossPads = [
            [1, -0.06 * S, deckY + L.heroH * 0.84, -0.03 * S, 0.18 * S, 1.35, 0.48, 1.15],
            [2, 0.30 * S, deckY + L.shoulderH * 0.72, -0.12 * S, 0.14 * S, 1.25, 0.45, 1.10],
            [3, -0.16 * S, deckY + 0.34 * hRatio * S, -0.36 * S, 0.13 * S, 1.20, 0.46, 1.08],
            [4, 0.04 * S, deckY + 0.03 * S, 0.44 * S, 0.12 * S, 1.40, 0.42, 1.05]
        ];
        for (const [mi, mx, my, mz, rPad, sx, sy, sz] of mossPads) {
            const mGeo = makeSmoothBlob(rPad, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 120 + mi * 11 });
            const pad = makeMesh(`rock_moss_pad_${mi}`, mGeo, matMoss);
            pad.position.set(mx, my, mz);
            pad.rotation.y = rand() * Math.PI;
            animGroup.add(pad);
        }

        const shroomSpecs = [
            [1, 0.36 * S, 0.24 * S, 0.065 * S, 0.12 * S, 0.06, -0.08],
            [2, 0.44 * S, 0.18 * S, 0.048 * S, 0.085 * S, -0.05, 0.12],
            [3, 0.32 * S, 0.14 * S, 0.038 * S, 0.068 * S, 0.08, 0.06]
        ];
        for (const [si, sx, sz, rCap, sH, tx, tz] of shroomSpecs) {
            const rStem = rCap * 0.32;
            const stemGeo = makeLatheProfile([[0, 0], [rStem * 1.18, 0], [rStem * 0.85, sH * 0.65], [rStem * 0.72, sH], [0, sH]], 10);
            const capGeo = makeLatheProfile([
                [0, sH * 0.82], [rCap * 0.92, sH * 0.82], [rCap, sH * 0.94], [rCap * 0.72, sH * 1.32], [rCap * 0.28, sH * 1.48], [0, sH * 1.50]
            ], 12);
            const stem = makeMesh(`rock_mushroom_stem_${si}`, stemGeo, matShroomStem);
            const cap = makeMesh(`rock_mushroom_cap_${si}`, capGeo, matShroomCap);
            stem.position.set(sx, deckY + 0.01 * S, sz);
            cap.position.set(sx, deckY + 0.01 * S, sz);
            stem.rotation.set(tx, 0, tz);
            cap.rotation.set(tx, 0, tz);
            animGroup.add(stem, cap);
        }
    }

    if (L.hasFerns) {
        const fernMat = makeMat('mat_fern_cards', 'primary_surface', {
            color: '#FFFFFF',
            map: makeFoliageAlphaTexture('fern_frond', { size: 256, seed: 21, baseColor: pal.moss, tipColor: pal.mossTip }),
            alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.68, metalness: 0.02, aoBottom: 0.48
        });
        const grassMat = makeMat('mat_grass_cards', 'primary_surface', {
            color: '#FFFFFF',
            map: makeFoliageAlphaTexture('grass_tuft', { size: 256, seed: 29, baseColor: pal.moss, tipColor: pal.mossTip }),
            alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.70, metalness: 0.02, aoBottom: 0.48
        });
        for (const [fi, fx, fz, fw, fh, ry] of [
            [1, 0.42 * S, -0.34 * S, 0.26 * S, 0.24 * S, 0.4],
            [2, -0.44 * S, -0.18 * S, 0.24 * S, 0.22 * S, -0.8]
        ]) {
            const fern = makeGroundFoliageClump(`rock_fern_clump_${fi}`, fernMat, { blades: 5, width: fw, height: fh, tiltDeg: 34 });
            fern.position.set(fx, deckY + 0.015 * S, fz);
            fern.rotation.y = ry;
            animGroup.add(fern);
        }
        for (const [gi, gx, gz, gw, gh, ry] of [
            [1, -0.34 * S, 0.44 * S, 0.20 * S, 0.18 * S, 0.2],
            [2, 0.12 * S, -0.44 * S, 0.22 * S, 0.19 * S, 1.1]
        ]) {
            const grass = makeGroundFoliageClump(`rock_grass_clump_${gi}`, grassMat, { blades: 6, width: gw, height: gh, tiltDeg: 24 });
            grass.position.set(gx, deckY + 0.015 * S, gz);
            grass.rotation.y = ry;
            animGroup.add(grass);
        }
    }

    addSocket('top_stack', animGroup, [-0.04 * S, deckY + L.heroH * 0.94, -0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [-0.18 * S, deckY + 0.18 * S, 0.40 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinth, heroBoulder, shoulderBoulder, frontSlab, backButtress], {
        name: 'col_rock_outcrop', type: 'box', parentNode: animGroup, layer: 'terrain'
    });
    addAutoCollider(heroBoulder, {
        name: 'col_rock_peak', type: 'sphere', parentNode: animGroup, layer: 'terrain'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}