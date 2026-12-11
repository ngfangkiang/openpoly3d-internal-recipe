// Asset: open_grave_dirt_mound | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Victorian Gothic cemetery diorama: recessed open grave pit, sculpted implicit-blob dirt mound,
// optional carved headstone + exposed coffin, and gravedigger's shovel + wrought-iron night lantern.

export const meta = {
    id: 'open_grave_dirt_mound',
    name: 'Open Grave Dirt Mound',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['grave', 'cemetery', 'dirt_mound', 'victorian_gothic', 'headstone', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_loam', options: ['mossy_loam', 'autumn_clay', 'frost_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        moundHeight: { type: 'number', group: 'proportion', default: 0.58, min: 0.40, max: 0.78, step: 0.06 },
        hasShovelAndLantern: { type: 'boolean', group: 'structure', default: true },
        hasCoffinAndHeadstone: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mossy Gothic Plot',
            values: { colorway: 'mossy_loam', accentColor: '', moundHeight: 0.58, hasShovelAndLantern: true, hasCoffinAndHeadstone: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Freshly Dug Pit',
            values: { colorway: 'autumn_clay', accentColor: '', moundHeight: 0.40, hasShovelAndLantern: false, hasCoffinAndHeadstone: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Deep Excavated Grave',
            values: { colorway: 'mossy_loam', accentColor: '', moundHeight: 0.78, hasShovelAndLantern: true, hasCoffinAndHeadstone: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Lantern Vigil',
            values: { colorway: 'frost_ash', accentColor: '#FF9E2C', moundHeight: 0.64, hasShovelAndLantern: true, hasCoffinAndHeadstone: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Weathered Headstone Plot',
            values: { colorway: 'autumn_clay', accentColor: '#00E5FF', moundHeight: 0.52, hasShovelAndLantern: false, hasCoffinAndHeadstone: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['gothic_wrought_iron_gate', 'weathered_stone_mausoleum', 'cemetery_gas_lamppost', 'ornate_wooden_coffin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeFoliageAlphaTexture, makeGroundFoliageClump, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_loam', 'autumn_clay', 'frost_ash'], 'mossy_loam');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const moundHeight = clamp(options.moundHeight, 0.40, 0.78, 0.58);
    const hasShovelAndLantern = options.hasShovelAndLantern !== undefined ? Boolean(options.hasShovelAndLantern) : true;
    const hasCoffinAndHeadstone = options.hasCoffinAndHeadstone !== undefined ? Boolean(options.hasCoffinAndHeadstone) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, moundHeight, hasShovelAndLantern, hasCoffinAndHeadstone, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_loam: {
            soil: '#5E422E', soilDark: '#3B281B', turf: '#436B3F', turfTip: '#6A9454',
            stone: '#737B84', wood: '#6A472C', coffin: '#543521', glow: '#FF9E2C'
        },
        autumn_clay: {
            soil: '#764932', soilDark: '#4D2C1D', turf: '#6E6638', turfTip: '#9A884A',
            stone: '#807972', wood: '#754C2D', coffin: '#5D3922', glow: '#FFB347'
        },
        frost_ash: {
            soil: '#4F4D52', soilDark: '#312F35', turf: '#5E726B', turfTip: '#9BB0AC',
            stone: '#8B949E', wood: '#5A4B42', coffin: '#443731', glow: '#6BE4FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_loam;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 2.72 * S, plinthD: 2.96 * S, subH: 0.14 * S,
        pitX: -0.34 * S, pitZ: 0.14 * S,
        pitOuterW: 1.18 * S, pitOuterD: 1.98 * S, pitBorder: 0.14 * S,
        pitWallH: 0.34 * S, pitDepth: 0.25 * S,
        pitFloorY: 0.215 * S, pitLipY: 0.465 * S,
        turfTopY: 0.415 * S, turfH: 0.297 * S,
        moundX: 0.74 * S, moundZ: 0.06 * S, moundH: moundHeight * S,
        headstoneX: -0.34 * S, headstoneZ: -1.12 * S,
        headstoneW: 0.78 * S, headstoneH: 1.08 * S, headstoneD: 0.18 * S,
        hasShovelAndLantern, hasCoffinAndHeadstone,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matSoil = makeMat('mat_grave_soil', 'primary_surface', {
        color: pal.soil, roughness: 0.92, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matSoilDark = makeMat('mat_grave_soil_dark', 'secondary_trim', {
        color: pal.soilDark, roughness: 0.86, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matTurf = makeMat('mat_grave_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.88, metalness: 0.02, microKind: 'cloth'
    });
    const matStone = makeMat('mat_grave_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03, weathering: 'subtle'
    });
    const matWood = makeMat('mat_grave_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
    });
    const matCoffin = makeMat('mat_grave_coffin', 'wood_natural', {
        color: pal.coffin, roughness: 0.70, metalness: 0.04, weathering: 'subtle'
    });
    const matIron = makeMat('mat_grave_iron', 'metal_hardware', {
        color: '#343A42', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_grave_brass', 'metal_hardware', {
        color: '#C99844', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_grave_glass', 'glass_clear', {
        color: '#B8E0F2', roughness: 0.12, metalness: 0.15,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matWax = makeMat('mat_grave_wax', 'cloth_accent', {
        color: '#EFE4CC', roughness: 0.58, metalness: 0.02
    });
    const matGlow = makeMat('mat_grave_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 23, baseColor: pal.turf, tipColor: pal.turfTip
    });
    const matFoliage = makeMat('mat_grave_foliage', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, roughness: 0.82, metalness: 0.02,
        side: THREE.DoubleSide, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_loam;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_grave_soil) matByName.mat_grave_soil.color.set(p.soil);
        if (matByName.mat_grave_soil_dark) matByName.mat_grave_soil_dark.color.set(p.soilDark);
        if (matByName.mat_grave_turf) matByName.mat_grave_turf.color.set(p.turf);
        if (matByName.mat_grave_stone) matByName.mat_grave_stone.color.set(p.stone);
        if (matByName.mat_grave_wood) matByName.mat_grave_wood.color.set(p.wood);
        if (matByName.mat_grave_coffin) matByName.mat_grave_coffin.color.set(p.coffin);
        if (matByName.mat_grave_glow) {
            matByName.mat_grave_glow.color.set(g);
            setDayEmissive(matByName.mat_grave_glow, g, 0.24);
            setNightEmissive(matByName.mat_grave_glow, g, 1.55);
        }
    });

    // ---- 1. Plinth & Recessed Open Grave Pit ----
    const plinthGroup = makeGroup('grave_plinth_group');
    animGroup.add(plinthGroup);

    const subEarth = markNamedPart(makeMesh('grave_sub_earth', makeRoundedBox(L.plinthW, L.subH, L.plinthD, 0.08 * S, 2, 2.35), matSoilDark));
    subEarth.position.set(0, L.subH * 0.5, 0);
    plinthGroup.add(subEarth);

    const turfEast = makeMesh('grave_turf_east', makeRoundedBox(1.07 * S, L.turfH, 2.86 * S, 0.06 * S, 2, 2.35), matTurf);
    turfEast.position.set(0.775 * S, 0.118 * S + L.turfH * 0.5, 0);
    const turfWest = makeMesh('grave_turf_west', makeRoundedBox(0.39 * S, L.turfH, 2.86 * S, 0.06 * S, 2, 2.35), matTurf);
    turfWest.position.set(-1.115 * S, 0.118 * S + L.turfH * 0.5, 0);
    const turfNorthH = L.turfH + 0.014 * S;
    const turfNorth = makeMesh('grave_turf_north', makeRoundedBox(1.18 * S, turfNorthH, 0.59 * S, 0.05 * S, 2, 2.35), matTurf);
    turfNorth.position.set(L.pitX, 0.110 * S + turfNorthH * 0.5, -1.135 * S);
    const turfSouthH = L.turfH - 0.012 * S;
    const turfSouth = makeMesh('grave_turf_south', makeRoundedBox(1.18 * S, turfSouthH, 0.31 * S, 0.05 * S, 2, 2.35), matTurf);
    turfSouth.position.set(L.pitX, 0.110 * S + turfSouthH * 0.5, 1.275 * S);
    plinthGroup.add(turfEast, turfWest, turfNorth, turfSouth);

    const pitBasin = markNamedPart(makeMesh(
        'grave_pit_basin',
        makeRecessedPanel(L.pitOuterW, L.pitWallH, L.pitOuterD, L.pitBorder, L.pitDepth, 0.028 * S, { upAxis: '+y' }),
        matSoilDark
    ));
    pitBasin.position.set(L.pitX, 0.125 * S + L.pitWallH * 0.5, L.pitZ);
    plinthGroup.add(pitBasin);

    // Timber trench shoring stakes & side boards inside the pit
    const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.30 * S, 0.065 * S, 0.012 * S, 1, 2.5));
    const innerHalfW = L.pitOuterW * 0.5 - L.pitBorder - 0.036 * S;
    const innerHalfD = L.pitOuterD * 0.5 - L.pitBorder - 0.08 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const stake = makeMesh(`pit_stake_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stakeGeo, matWood);
            stake.position.set(L.pitX + sx * innerHalfW, L.pitFloorY + 0.13 * S, L.pitZ + sz * innerHalfD);
            stake.rotation.set((rand() - 0.5) * 0.06, 0, (rand() - 0.5) * 0.06);
            animGroup.add(stake);
        }
    }
    stakeGeo.dispose();

    const shoreBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.035 * S, 0.14 * S, L.pitOuterD - L.pitBorder * 2 - 0.06 * S, 0.008 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const board = makeMesh(`pit_shoring_board_${sx > 0 ? 'l' : 'r'}`, shoreBoardGeo, matWood);
        board.position.set(L.pitX + sx * (innerHalfW + 0.022 * S), L.pitFloorY + 0.15 * S, L.pitZ);
        animGroup.add(board);
    }
    shoreBoardGeo.dispose();

    const walkPlank = markNamedPart(makeMesh(
        'pit_cross_plank',
        bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.048 * S, 0.24 * S, 0.012 * S, 1, 2.5)),
        matWood
    ));
    walkPlank.position.set(L.pitX + 0.14 * S, L.pitLipY + 0.012 * S, L.pitZ + 0.72 * S);
    walkPlank.rotation.set(0.012, -0.18, -0.016);
    animGroup.add(walkPlank);

    // ---- 2. Sculpted Excavated Dirt Mound (Hero Organic Mass) ----
    const moundGroup = makeGroup('dirt_mound_group');
    animGroup.add(moundGroup);

    const moundGeo = makeImplicitBlob([
        { op: 'add', pos: [0, L.moundH * 0.34, 0], r: [0.46 * S, L.moundH * 0.58, 0.84 * S] },
        { op: 'add', pos: [-0.14 * S, L.moundH * 0.22, -0.34 * S], r: [0.36 * S, L.moundH * 0.42, 0.46 * S] },
        { op: 'add', pos: [0.10 * S, L.moundH * 0.24, 0.38 * S], r: [0.38 * S, L.moundH * 0.44, 0.48 * S] },
        { op: 'add', pos: [-0.04 * S, L.moundH * 0.62, -0.06 * S], r: [0.28 * S, L.moundH * 0.36, 0.42 * S] },
        { op: 'add', pos: [0.16 * S, L.moundH * 0.18, -0.10 * S], r: [0.30 * S, L.moundH * 0.32, 0.52 * S] }
    ], { resolution: 24, blend: 0.14 * S, noiseAmp: 0.032 * S, noiseFreq: 3.4, creaseAO: 0.35, seed: 41 });
    const moundMain = markNamedPart(makeMesh('dirt_mound_main', moundGeo, matSoil));
    moundMain.position.set(L.moundX, L.turfTopY - 0.05 * S, L.moundZ);
    moundGroup.add(moundMain);

    const spillF = makeMesh('dirt_spill_front', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.15, seed: 11 }), matSoilDark);
    spillF.position.set(L.moundX - 0.26 * S, L.turfTopY + 0.04 * S, L.moundZ + 0.72 * S);
    const spillB = makeMesh('dirt_spill_back', makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.50, scaleZ: 1.20, seed: 17 }), matSoilDark);
    spillB.position.set(L.moundX - 0.22 * S, L.turfTopY + 0.04 * S, L.moundZ - 0.74 * S);
    moundGroup.add(spillF, spillB);

    const clodSpecs = [
        [L.moundX - 0.42 * S, L.pitLipY + 0.015 * S, L.moundZ - 0.32 * S, 0.095 * S, 1],
        [L.moundX - 0.40 * S, L.pitLipY + 0.012 * S, L.moundZ + 0.38 * S, 0.085 * S, 2],
        [L.moundX + 0.34 * S, L.turfTopY + 0.03 * S, L.moundZ + 0.56 * S, 0.105 * S, 3],
        [L.moundX + 0.32 * S, L.turfTopY + 0.03 * S, L.moundZ - 0.58 * S, 0.090 * S, 4],
        [L.pitX - 0.52 * S, L.pitLipY + 0.012 * S, L.pitZ + 0.44 * S, 0.080 * S, 5]
    ];
    for (const [cx, cy, cz, rClod, ci] of clodSpecs) {
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rClod, { wSeg: 6, hSeg: 5, amp: 0.18, scaleX: 1.18, scaleY: 0.74, scaleZ: 1.05, seed: 30 + ci })));
        const clod = makeMesh(`dirt_clod_${ci}`, cGeo, ci % 2 === 0 ? matSoilDark : matSoil);
        clod.position.set(cx, cy, cz);
        clod.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
        moundGroup.add(clod);
    }

    // ---- 3. Optional Carved Gothic Headstone & Exposed Pit Coffin ----
    if (hasCoffinAndHeadstone) {
        const headstoneGroup = makeGroup('headstone_group');
        animGroup.add(headstoneGroup);

        const hsBaseY = L.turfTopY + 0.014 * S;
        const hsPlinth = makeMesh('headstone_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.headstoneW + 0.18 * S, 0.16 * S, L.headstoneD + 0.18 * S, 0.03 * S, 2, 2.5)), matStone);
        hsPlinth.position.set(L.headstoneX, hsBaseY + 0.06 * S, L.headstoneZ);
        headstoneGroup.add(hsPlinth);

        const hw = L.headstoneW * 0.5;
        const hh = L.headstoneH;
        const slabPts = [
            [-hw * 0.96, 0],
            [-hw, hh * 0.64],
            [-hw * 0.76, hh * 0.86],
            [-hw * 0.32, hh * 0.97],
            [0, hh],
            [hw * 0.32, hh * 0.97],
            [hw * 0.76, hh * 0.86],
            [hw, hh * 0.64],
            [hw * 0.96, 0]
        ];
        const slabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(slabPts, L.headstoneD, 0.025 * S, { axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2 }));
        const headstoneSlab = markNamedPart(makeMesh('headstone_slab', slabGeo, matStone));
        headstoneSlab.position.set(L.headstoneX, hsBaseY + 0.12 * S, L.headstoneZ);
        headstoneSlab.rotation.set(-0.025, 0.04, 0.032);
        headstoneGroup.add(headstoneSlab);

        const epitaphMat = makeCanvasDecal('mat_headstone_epitaph', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = 'rgba(38, 42, 48, 0.78)';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.roundRect(28, 28, w - 56, h - 56, 48);
            ctx2d.stroke();
            ctx2d.strokeStyle = 'rgba(220, 226, 234, 0.35)';
            ctx2d.lineWidth = 4;
            ctx2d.beginPath();
            ctx2d.roundRect(42, 42, w - 84, h - 84, 38);
            ctx2d.stroke();

            ctx2d.fillStyle = '#2B3038';
            ctx2d.textAlign = 'center';
            ctx2d.font = 'bold 92px Georgia, serif';
            ctx2d.fillText('R.I.P.', w * 0.5, h * 0.36, w - 110);

            ctx2d.strokeStyle = '#363C45';
            ctx2d.lineWidth = 8;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.24, h * 0.46);
            ctx2d.lineTo(w * 0.76, h * 0.46);
            ctx2d.stroke();

            ctx2d.font = '600 44px Georgia, serif';
            ctx2d.fillText('MDCCCLXXXIV', w * 0.5, h * 0.60, w - 120);
            ctx2d.font = 'italic 36px Georgia, serif';
            ctx2d.fillText('HERE LIES', w * 0.5, h * 0.74, w - 120);
        }, { width: 512, height: 512, roughness: 0.84, metalness: 0.04 });

        mountSurfaceDecal('headstone_epitaph_decal', headstoneSlab, epitaphMat, [L.headstoneW * 0.74, L.headstoneH * 0.62], {
            face: '+z', surfaceOffset: 0.005 * S, offsetUV: [0, 0.04 * S], parent: headstoneGroup
        });

        // Rear carved gothic cross for back_34 richness
        const backCrossV = makeMesh('headstone_back_cross_v', makeRoundedBox(0.075 * S, 0.44 * S, 0.036 * S, 0.01 * S, 1, 2.5), matStone);
        backCrossV.position.set(L.headstoneX, hsBaseY + 0.64 * S, L.headstoneZ - L.headstoneD * 0.5 - 0.006 * S);
        backCrossV.rotation.copy(headstoneSlab.rotation);
        const backCrossH = makeMesh('headstone_back_cross_h', makeRoundedBox(0.28 * S, 0.075 * S, 0.036 * S, 0.01 * S, 1, 2.5), matStone);
        backCrossH.position.set(L.headstoneX, hsBaseY + 0.73 * S, L.headstoneZ - L.headstoneD * 0.5 - 0.006 * S);
        backCrossH.rotation.copy(headstoneSlab.rotation);
        headstoneGroup.add(backCrossV, backCrossH);

        addAutoCollider(headstoneGroup, { name: 'col_headstone', type: 'box', parentNode: animGroup, layer: 'architecture' });

        // Exposed Hexagonal Gothic Coffin inside the pit
        const cofPts = [
            [-0.18 * S, -0.66 * S],
            [-0.31 * S, -0.18 * S],
            [-0.22 * S, 0.66 * S],
            [0.22 * S, 0.66 * S],
            [0.31 * S, -0.18 * S],
            [0.18 * S, -0.66 * S]
        ];
        const cofBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cofPts, 0.17 * S, 0.016 * S, { axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 2 }));
        const coffinBody = markNamedPart(makeMesh('grave_coffin_body', cofBodyGeo, matCoffin));
        coffinBody.position.set(L.pitX, L.pitFloorY + 0.075 * S, L.pitZ - 0.02 * S);
        coffinBody.rotation.y = 0.04;
        animGroup.add(coffinBody);

        const cofLidGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cofPts, 0.045 * S, 0.014 * S, { axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 2 }));
        const coffinLid = makeMesh('grave_coffin_lid', cofLidGeo, matWood);
        coffinLid.position.set(L.pitX + 0.045 * S, L.pitFloorY + 0.185 * S, L.pitZ - 0.04 * S);
        coffinLid.rotation.set(0.015, -0.07, -0.03);
        animGroup.add(coffinLid);

        const cofCrossV = makeMesh('coffin_brass_cross_v', makeRoundedBox(0.045 * S, 0.024 * S, 0.36 * S, 0.006 * S, 1, 2.5), matBrass);
        cofCrossV.position.set(L.pitX + 0.045 * S, L.pitFloorY + 0.214 * S, L.pitZ - 0.08 * S);
        cofCrossV.rotation.copy(coffinLid.rotation);
        const cofCrossH = makeMesh('coffin_brass_cross_h', makeRoundedBox(0.22 * S, 0.024 * S, 0.045 * S, 0.006 * S, 1, 2.5), matBrass);
        cofCrossH.position.set(L.pitX + 0.045 * S, L.pitFloorY + 0.214 * S, L.pitZ - 0.16 * S);
        cofCrossH.rotation.copy(coffinLid.rotation);
        animGroup.add(cofCrossV, cofCrossH);
    }

    // ---- 4. Optional Gravedigger's Shovel & Wrought-Iron Lantern Post ----
    if (hasShovelAndLantern) {
        const shovelGroup = makeGroup('gravedigger_shovel_group');
        shovelGroup.position.set(L.moundX + 0.04 * S, L.turfTopY + L.moundH * 0.72, L.moundZ - 0.06 * S);
        shovelGroup.rotation.set(0.14, 0.32, -0.22);
        animGroup.add(shovelGroup);

        const bladePts = [
            [-0.12 * S, 0.22 * S],
            [-0.13 * S, 0.06 * S],
            [-0.08 * S, -0.06 * S],
            [0, -0.14 * S],
            [0.08 * S, -0.06 * S],
            [0.13 * S, 0.06 * S],
            [0.12 * S, 0.22 * S]
        ];
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.012 * S }));
        const shovelBlade = markNamedPart(makeMesh('shovel_blade', bladeGeo, matIron));
        shovelBlade.position.set(0, -0.04 * S, 0);
        shovelGroup.add(shovelBlade);

        const collarGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.030 * S, 0.14 * S], [0, 0.14 * S]], 10);
        const shovelCollar = makeMesh('shovel_collar', collarGeo, matIron);
        shovelCollar.position.set(0, 0.16 * S, 0);
        shovelGroup.add(shovelCollar);

        const shaftGeo = makeTaperedTube([[0, 0.26 * S, 0], [0, 0.96 * S, 0]], [0.022 * S, 0.020 * S], 8, 8);
        const shovelShaft = markNamedPart(makeMesh('shovel_shaft', shaftGeo, matWood));
        shovelGroup.add(shovelShaft);

        const gripCross = makeMesh('shovel_grip_top', makeRoundedBox(0.17 * S, 0.036 * S, 0.036 * S, 0.012 * S, 1, 2.5), matWood);
        gripCross.position.set(0, 1.08 * S, 0);
        shovelGroup.add(gripCross);
        for (const sx of [-1, 1]) {
            makeStrutBetween(`shovel_grip_arm_${sx > 0 ? 'l' : 'r'}`, [sx * 0.02 * S, 0.94 * S, 0], [sx * 0.072 * S, 1.08 * S, 0], 0.013 * S, matIron, { parent: shovelGroup, embed: 0.012 * S });
        }
        const shovelRivet = makeMesh('shovel_brass_rivet', makeRoundedBox(0.038 * S, 0.032 * S, 0.042 * S, 0.008 * S, 1, 2.5), matBrass);
        shovelRivet.position.set(0, 0.22 * S, 0);
        shovelGroup.add(shovelRivet);

        // Wrought-iron Shepherd's Hook Lantern Post (clamped inside plinth)
        const postX = 1.02 * S;
        const postZ = 0.86 * S;
        const postBaseY = L.turfTopY - 0.02 * S;

        const postBase = makeMesh('lantern_post_base', makeLatheProfile([
            [0, 0], [0.10 * S, 0], [0.08 * S, 0.08 * S], [0.042 * S, 0.14 * S], [0, 0.14 * S]
        ], 8), matIron);
        postBase.position.set(postX, postBaseY, postZ);
        animGroup.add(postBase);

        const hookPts = [
            [postX, postBaseY + 0.10 * S, postZ],
            [postX, postBaseY + 1.12 * S, postZ],
            [postX - 0.02 * S, postBaseY + 1.32 * S, postZ - 0.04 * S],
            [postX - 0.16 * S, postBaseY + 1.40 * S, postZ - 0.10 * S],
            [postX - 0.28 * S, postBaseY + 1.30 * S, postZ - 0.14 * S]
        ];
        const hookMesh = markNamedPart(makeMesh('lantern_hook_post', makeTaperedTube(hookPts, [0.026 * S, 0.022 * S, 0.020 * S, 0.017 * S, 0.014 * S], 18, 8), matIron));
        animGroup.add(hookMesh);

        makeStrutBetween('lantern_scroll_brace', [postX, postBaseY + 1.04 * S, postZ], [postX - 0.18 * S, postBaseY + 1.36 * S, postZ - 0.11 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanX = postX - 0.28 * S;
        const lanZ = postZ - 0.14 * S;
        const lanTopY = postBaseY + 1.18 * S;
        makeStrutBetween('lantern_hang_chain', [lanX, postBaseY + 1.31 * S, lanZ], [lanX, lanTopY, lanZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanCap = makeMesh('lantern_cap', makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.095 * S, 0.07 * S], [0.032 * S, 0.12 * S], [0, 0.14 * S]
        ], 6), matIron);
        lanCap.position.set(lanX, lanTopY - 0.11 * S, lanZ);
        const lanGlass = makeMesh('lantern_glass', makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.102 * S, 0.19 * S], [0, 0.19 * S]
        ], 6), matGlass, false);
        lanGlass.position.set(lanX, lanTopY - 0.30 * S, lanZ);
        const lanBase = makeMesh('lantern_base', makeLatheProfile([
            [0, 0], [0.045 * S, 0], [0.105 * S, 0.045 * S], [0.098 * S, 0.075 * S], [0, 0.075 * S]
        ], 6), matIron);
        lanBase.position.set(lanX, lanTopY - 0.36 * S, lanZ);
        const lanCore = markNamedPart(makeMesh('lantern_flame_core', makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85 }), matGlow, false));
        lanCore.position.set(lanX, lanTopY - 0.22 * S, lanZ);
        animGroup.add(lanCap, lanGlass, lanBase, lanCore);
    }

    // ---- 5. Rear Wrought-Iron Corner Fence, Mossy Border Stones, Votives & Grass Tufts ----
    const fenceX1 = -1.16 * S, fenceZ1 = -1.24 * S;
    const fenceX2 = -1.16 * S, fenceZ2 = -0.34 * S;
    const fenceX3 = 0.56 * S, fenceZ3 = -1.24 * S;
    const postFinialGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.036 * S, 0.07 * S], [0.016 * S, 0.13 * S], [0, 0.16 * S]], 8);
    const fencePosts = [
        ['fence_post_nw', fenceX1, fenceZ1],
        ['fence_post_sw', fenceX2, fenceZ2],
        ['fence_post_ne', fenceX3, fenceZ3]
    ];
    for (const [pName, px, pz] of fencePosts) {
        const post = makeMesh(pName, bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.56 * S, 0.075 * S, 0.014 * S, 1, 2.5)), matIron);
        post.position.set(px, L.turfTopY + 0.25 * S, pz);
        const finial = makeMesh(`${pName}_finial`, postFinialGeo, matIron);
        finial.position.set(px, L.turfTopY + 0.52 * S, pz);
        animGroup.add(post, finial);
    }
    postFinialGeo.dispose();

    makeStrutBetween('fence_rail_west_top', [fenceX1, L.turfTopY + 0.44 * S, fenceZ1], [fenceX2, L.turfTopY + 0.44 * S, fenceZ2], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('fence_rail_west_bot', [fenceX1, L.turfTopY + 0.18 * S, fenceZ1], [fenceX2, L.turfTopY + 0.18 * S, fenceZ2], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('fence_rail_north_top', [fenceX1, L.turfTopY + 0.44 * S, fenceZ1], [fenceX3, L.turfTopY + 0.44 * S, fenceZ3], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('fence_rail_north_bot', [fenceX1, L.turfTopY + 0.18 * S, fenceZ1], [fenceX3, L.turfTopY + 0.18 * S, fenceZ3], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    // Mossy stone curb blocks around the plot corners
    const stoneSpecs = [
        [-1.08 * S, L.turfTopY + 0.05 * S, 0.88 * S, 0.18 * S, 0.14 * S, 0.26 * S, 0.12],
        [-0.84 * S, L.turfTopY + 0.04 * S, 1.24 * S, 0.26 * S, 0.12 * S, 0.16 * S, -0.08],
        [0.42 * S, L.turfTopY + 0.05 * S, 1.22 * S, 0.24 * S, 0.13 * S, 0.18 * S, 0.18],
        [1.06 * S, L.turfTopY + 0.05 * S, -1.04 * S, 0.22 * S, 0.14 * S, 0.22 * S, -0.22]
    ];
    for (let si = 0; si < stoneSpecs.length; si++) {
        const [sx, sy, sz, sw, sh, sd, sry] = stoneSpecs[si];
        const stGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(sw, sh, sd, 0.03 * S, 1, 2.3)));
        const stMesh = makeMesh(`mossy_curb_stone_${si + 1}`, stGeo, matStone);
        stMesh.position.set(sx, sy, sz);
        stMesh.rotation.set((rand() - 0.5) * 0.08, sry, (rand() - 0.5) * 0.08);
        animGroup.add(stMesh);
    }

    // Small votive candles on front-left curb stone (localized <= 10% night accent)
    for (const [ci, cx, cz, ch] of [[1, -1.06 * S, 0.85 * S, 0.11 * S], [2, -1.11 * S, 0.93 * S, 0.075 * S]]) {
        const candle = makeMesh(`votive_candle_${ci}`, makeLatheProfile([[0, 0], [0.024 * S, 0], [0.022 * S, ch], [0, ch]], 8), matWax);
        candle.position.set(cx, L.turfTopY + 0.10 * S, cz);
        const flame = makeMesh(`votive_flame_${ci}`, makeSmoothBlob(0.014 * S, { wSeg: 6, hSeg: 5, amp: 0.06, scaleX: 0.75, scaleY: 1.6, scaleZ: 0.75 }), matGlow, false);
        flame.position.set(cx, L.turfTopY + 0.10 * S + ch + 0.016 * S, cz);
        animGroup.add(candle, flame);
    }

    // Grounded cemetery grass tufts
    const tuftPositions = [
        [-1.12 * S, L.turfTopY - 0.01 * S, 0.18 * S, 0.26 * S, 0.24 * S],
        [-0.96 * S, L.turfTopY - 0.01 * S, -0.96 * S, 0.28 * S, 0.26 * S],
        [0.24 * S, L.turfTopY - 0.01 * S, -1.06 * S, 0.24 * S, 0.22 * S],
        [1.10 * S, L.turfTopY - 0.01 * S, -0.34 * S, 0.26 * S, 0.24 * S],
        [0.64 * S, L.turfTopY - 0.01 * S, 1.14 * S, 0.25 * S, 0.22 * S]
    ];
    for (let ti = 0; ti < tuftPositions.length; ti++) {
        const [tx, ty, tz, tw, th] = tuftPositions[ti];
        const tuft = makeGroundFoliageClump(`grave_grass_tuft_${ti + 1}`, matFoliage, {
            blades: 5, width: tw, height: th, tiltDeg: 20, shadow: false
        });
        tuft.position.set(tx, ty, tz);
        tuft.rotation.y = rand() * Math.PI * 2;
        animGroup.add(tuft);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [L.pitX, L.turfTopY, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [L.pitX, L.pitFloorY + (hasCoffinAndHeadstone ? 0.24 * S : 0.02 * S), L.pitZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [L.moundX, L.turfTopY + L.moundH * 0.92, L.moundZ], [0, 0, 0], { accepts: ['tool', 'prop_small', 'vfx_status'] });

    addAutoCollider(plinthGroup, { name: 'col_grave_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(moundGroup, { name: 'col_dirt_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}