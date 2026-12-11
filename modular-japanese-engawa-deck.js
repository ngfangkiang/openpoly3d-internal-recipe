// Asset: modular_japanese_engawa_deck | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m seamless modular Japanese engawa veranda deck with sliding shoji doors, recessed tatami alcove, eave rafters, and lantern.

export const meta = {
    id: 'modular_japanese_engawa_deck',
    name: 'Modular Japanese Engawa Deck',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'sliding_shoji_door', 'seating_veranda', 'tiling_wall'],
    sceneTags: ['japanese', 'engawa', 'veranda', 'deck', 'shoji', 'modular', 'timber', 'traditional'],
    region: ['japan'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hinoki_warm', options: ['hinoki_warm', 'yakisugi_dark', 'kyoto_vermilion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.6, max: 3.2, step: 0.2 },
        railingStyle: { type: 'select', group: 'structure', default: 'low_koran', options: ['low_koran', 'open_edge', 'bamboo_screen'] },
        hasLantern: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Hinoki Engawa Veranda', values: { colorway: 'hinoki_warm', accentColor: '', wallHeight: 2.8, railingStyle: 'low_koran', hasLantern: true, openAmount: 0.35, nightMode: false } },
        compact_min: { label: 'Low Open Garden Deck', values: { colorway: 'hinoki_warm', accentColor: '', wallHeight: 2.6, railingStyle: 'open_edge', hasLantern: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Kyoto Temple Veranda', values: { colorway: 'kyoto_vermilion', accentColor: '#E5B24C', wallHeight: 3.2, railingStyle: 'low_koran', hasLantern: true, openAmount: 0.65, nightMode: false } },
        night_or_state: { label: 'Lantern-Lit Evening Engawa', values: { colorway: 'hinoki_warm', accentColor: '#FF9E2C', wallHeight: 2.8, railingStyle: 'open_edge', hasLantern: true, openAmount: 0.75, nightMode: true } },
        alt_silhouette: { label: 'Yakisugi Bamboo Privacy Deck', values: { colorway: 'yakisugi_dark', accentColor: '#76A665', wallHeight: 3.0, railingStyle: 'bamboo_screen', hasLantern: true, openAmount: 0.45, nightMode: false } }
    },
    relatedAssets: ['japanese_engawa_corner_deck', 'japanese_shoji_tatami_wall', 'japanese_stone_garden_lantern', 'japanese_tea_tray_chabudai'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hinoki_warm', 'yakisugi_dark', 'kyoto_vermilion'], 'hinoki_warm');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.2, 2.8);
    const railingStyle = pick(options.railingStyle, ['low_koran', 'open_edge', 'bamboo_screen'], 'low_koran');
    const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, railingStyle, hasLantern, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hinoki_warm: {
            deckWood: '#B98752', frameWood: '#6E4726', darkWood: '#462E1B',
            stone: '#777F88', washi: '#F6EEDF', tatami: '#B8B078',
            bamboo: '#8AA45B', roofTile: '#3B424D', brass: '#D4A24C',
            iron: '#363C44', lantern: '#FFAE42'
        },
        yakisugi_dark: {
            deckWood: '#7A593C', frameWood: '#3B3028', darkWood: '#27201B',
            stone: '#656D76', washi: '#F2E8D5', tatami: '#A49E6C',
            bamboo: '#6E884E', roofTile: '#2D333C', brass: '#C99846',
            iron: '#2B3037', lantern: '#FF9E2C'
        },
        kyoto_vermilion: {
            deckWood: '#A87444', frameWood: '#A8382B', darkWood: '#4C281E',
            stone: '#7B828A', washi: '#FAF3E3', tatami: '#C0B77A',
            bamboo: '#839D54', roofTile: '#363E49', brass: '#DEB052',
            iron: '#32373F', lantern: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hinoki_warm;
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const L = strictLayout({
        tileW: 2.0,
        wallH: wallHeight,
        deckH: 0.46,
        deckThick: 0.064,
        deckFrontZ: 0.72,
        deckRearZ: -0.76,
        deckDepth: 1.48,
        shojiZ: -0.34,
        vestibuleRearZ: -0.74,
        vestibuleDepth: 0.34,
        postX: 0.88,
        postW: 0.11,
        doorOpeningW: 1.64,
        doorLeafW: 0.84,
        doorH: Math.min(1.82, wallHeight - 0.82),
        doorThick: 0.028,
        slideMaxX: 0.74,
        eaveH: 0.24,
        railingH: 0.48,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
    });

    const matDeck = makeMat('mat_engawa_deck', 'wood_natural', {
        color: pal.deckWood, roughness: 0.70, metalness: 0.02,
        microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matFrame = makeMat('mat_engawa_frame', 'wood_natural', {
        color: pal.frameWood, roughness: 0.74, metalness: 0.02,
        microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matDarkWood = makeMat('mat_engawa_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.03,
        microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_engawa_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, L.deckH + 0.12]
    });
    const matRoof = makeMat('mat_engawa_roof', 'stone_mineral', {
        color: pal.roofTile, roughness: 0.82, metalness: 0.05,
        microKind: 'roof_tiles', aoYRange: [L.wallH - 0.45, L.wallH + 0.18]
    });
    const matTatami = makeMat('mat_engawa_tatami', 'cloth_accent', {
        color: pal.tatami, roughness: 0.84, metalness: 0.0,
        microKind: 'woven_basket'
    });
    const matBamboo = makeMat('mat_engawa_bamboo', 'primary_surface', {
        color: pal.bamboo, roughness: 0.56, metalness: 0.02,
        microKind: 'wood'
    });
    const matWashi = makeMat('mat_engawa_washi', 'primary_surface', {
        color: pal.washi, roughness: 0.62, metalness: 0.0,
        emissive: lanternHex, emissiveIntensity: nightMode ? 0.42 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: lanternHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const matBrass = makeMat('mat_engawa_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_engawa_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matLantern = makeMat('mat_engawa_lantern', 'emissive_core', {
        color: '#FFF3D6', roughness: 0.22, metalness: 0.02,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.22,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('decal_engawa_mon', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: pal.darkWood,
            primaryColor: pal.brass,
            accentColor: pal.washi,
            transparentBg: false
        });
    }, {
        size: 256, clipCircle: true, roughness: 0.45, metalness: 0.25,
        fallbackColor: pal.brass
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hinoki_warm;
        const lHex = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_engawa_deck) matByName.mat_engawa_deck.color.set(p.deckWood);
        if (matByName.mat_engawa_frame) matByName.mat_engawa_frame.color.set(p.frameWood);
        if (matByName.mat_engawa_dark_wood) matByName.mat_engawa_dark_wood.color.set(p.darkWood);
        if (matByName.mat_engawa_stone) matByName.mat_engawa_stone.color.set(p.stone);
        if (matByName.mat_engawa_roof) matByName.mat_engawa_roof.color.set(p.roofTile);
        if (matByName.mat_engawa_tatami) matByName.mat_engawa_tatami.color.set(p.tatami);
        if (matByName.mat_engawa_bamboo) matByName.mat_engawa_bamboo.color.set(p.bamboo);
        if (matByName.mat_engawa_brass) matByName.mat_engawa_brass.color.set(p.brass);
        if (matByName.mat_engawa_washi) {
            matByName.mat_engawa_washi.color.set(p.washi);
            setDayEmissive(matByName.mat_engawa_washi, '#000000', 0.0);
            setNightEmissive(matByName.mat_engawa_washi, lHex, 0.42);
        }
        if (matByName.mat_engawa_lantern) {
            setDayEmissive(matByName.mat_engawa_lantern, lHex, 0.22);
            setNightEmissive(matByName.mat_engawa_lantern, lHex, 1.55);
        }
    });

    // --- 1. Foundation Stones, Under-Deck Stilts & Crossbeams ---
    const footingCoords = [
        [-0.78, 0.56, 'fl'], [0.78, 0.56, 'fr'],
        [-0.78, -0.58, 'rl'], [0.78, -0.58, 'rr']
    ];
    const stiltH = L.deckH - L.deckThick - 0.07;
    const stiltGeo = makeRoundedBox(0.11, stiltH + 0.04, 0.11, 0.012, 1, L.smoothness);
    for (let i = 0; i < footingCoords.length; i++) {
        const [fx, fz, tag] = footingCoords[i];
        const stoneGeo = makeSmoothBlob(0.11, { wSeg: 10, hSeg: 8, amp: 0.014, freq: 2.2, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.15, seed: 40 + i * 7 });
        const stone = makeMesh(`foundation_stone_${tag}`, stoneGeo, matStone);
        stone.position.set(fx, 0.055, fz);
        animGroup.add(stone);
        stoneGeo.dispose();

        const stilt = makeMesh(`underdeck_stilt_${tag}`, stiltGeo, matDarkWood);
        stilt.position.set(fx, 0.07 + stiltH * 0.5, fz);
        animGroup.add(stilt);
    }
    stiltGeo.dispose();

    const beamGeo = makeRoundedBox(L.tileW, 0.095, 0.09, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    for (const [tag, bz] of [['front', 0.56], ['rear', -0.58]]) {
        const beam = makeMesh(`underdeck_beam_${tag}`, beamGeo, matDarkWood);
        beam.position.set(0, L.deckH - L.deckThick - 0.048, bz);
        animGroup.add(beam);
    }
    beamGeo.dispose();

    const underSkirt = markNamedPart(makeMesh(
        'underdeck_shadow_skirt',
        makeRoundedBox(L.tileW, L.deckH - L.deckThick - 0.02, 0.08, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matDarkWood
    ));
    underSkirt.position.set(0, (L.deckH - L.deckThick - 0.02) * 0.5, 0.34);
    animGroup.add(underSkirt);

    // --- 2. 2.000m Seamless Engawa Timber Deck Planks & Front Kamachi Fascia ---
    const plankCount = 5;
    const deckSpanZ = L.deckFrontZ - 0.09 - L.shojiZ;
    const plankD = deckSpanZ / plankCount;
    for (let i = 0; i < plankCount; i++) {
        const pz = L.shojiZ + plankD * (i + 0.5);
        const microY = (i % 2 === 0 ? 0.0015 : -0.0015);
        const plank = markNamedPart(makeMesh(
            `engawa_deck_plank_${i + 1}`,
            makeRoundedBox(L.tileW, L.deckThick, plankD - 0.007, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
            matDeck
        ));
        plank.position.set(0, L.deckH - L.deckThick * 0.5 + microY, pz);
        animGroup.add(plank);
    }

    const kamachi = markNamedPart(makeMesh(
        'engawa_front_kamachi',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tileW, L.deckThick + 0.018, 0.095, 0.014, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] })),
        matFrame
    ));
    kamachi.position.set(0, L.deckH - (L.deckThick + 0.018) * 0.5 + 0.004, L.deckFrontZ - 0.042);
    animGroup.add(kamachi);

    // Front Kutsunugi-ishi stepping stone (asymmetric hero accent, strictly inboard)
    const stepStoneGeo = makeSmoothBlob(0.24, { wSeg: 14, hSeg: 10, amp: 0.018, freq: 2.0, scaleX: 1.48, scaleY: 0.42, scaleZ: 0.88, seed: 91 });
    const stepStone = markNamedPart(makeMesh('kutsunugi_stepping_stone', stepStoneGeo, matStone));
    stepStone.position.set(-0.26, 0.085, L.deckFrontZ + 0.18);
    stepStone.rotation.y = 0.06;
    animGroup.add(stepStone);
    stepStoneGeo.dispose();

    const stepCap = makeMesh(
        'kutsunugi_stone_flat_top',
        makeRoundedBox(0.54, 0.036, 0.28, 0.014, 1, 2.4),
        matStone
    );
    stepCap.position.set(-0.26, 0.175, L.deckFrontZ + 0.18);
    stepCap.rotation.y = 0.06;
    animGroup.add(stepCap);

    // --- 3. Structural Timber Columns (Front Eave Posts & Rear Shoji Posts) ---
    const fullPostH = L.wallH - L.deckH - L.eaveH + 0.04;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, fullPostH, L.postW, 0.012, 1, L.smoothness));
    const rearPostGeo = makeRoundedBox(L.postW, L.wallH - L.eaveH + 0.04, L.postW, 0.012, 1, L.smoothness);
    const collarGeo = makeRoundedBox(L.postW + 0.026, 0.045, L.postW + 0.026, 0.008, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const frontPost = markNamedPart(makeMesh(`engawa_front_post_${tag}`, postGeo, matFrame));
        frontPost.position.set(px, L.deckH + fullPostH * 0.5 - 0.02, L.deckFrontZ - 0.09);
        animGroup.add(frontPost);

        const collar = makeMesh(`front_post_collar_${tag}`, collarGeo, matBrass);
        collar.position.set(px, L.deckH + 0.022, L.deckFrontZ - 0.09);
        animGroup.add(collar);

        const rearPost = markNamedPart(makeMesh(`engawa_rear_post_${tag}`, rearPostGeo, matFrame));
        rearPost.position.set(px, (L.wallH - L.eaveH) * 0.5, L.shojiZ);
        animGroup.add(rearPost);
    }
    postGeo.dispose();
    rearPostGeo.dispose();
    collarGeo.dispose();

    // --- 4. Recessed Tatami Interior Alcove & Shoji Track Frame ---
    const alcoveH = L.doorH + 0.08;
    const vestibule = markNamedPart(makeMesh(
        'tatami_interior_vestibule',
        makeRecessedPanel(L.tileW, alcoveH, L.vestibuleDepth, 0.08, 0.24, 0.008, { upAxis: '+z' }),
        matDarkWood
    ));
    vestibule.position.set(0, L.deckH + alcoveH * 0.5 - 0.02, L.shojiZ - L.vestibuleDepth * 0.5 - 0.03);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const tatamiFloor = markNamedPart(makeMesh(
        'interior_tatami_mat',
        makeRoundedBox(L.doorOpeningW + 0.04, 0.044, 0.28, 0.006, 1, 2.5),
        matTatami
    ));
    tatamiFloor.position.set(0, L.deckH + 0.012, L.shojiZ - 0.16);
    animGroup.add(tatamiFloor);

    const tatamiBorder = makeMesh(
        'interior_tatami_heri',
        makeRoundedBox(L.doorOpeningW + 0.04, 0.046, 0.028, 0.004, 1, 2.5),
        matDarkWood
    );
    tatamiBorder.position.set(0, L.deckH + 0.013, L.shojiZ - 0.048);
    animGroup.add(tatamiBorder);

    // Shoji bottom sill (shikii) & top lintel (kamoi) spanning full 2.000m flat on X
    const shikii = markNamedPart(makeMesh(
        'shoji_shikii_sill',
        makeRoundedBox(L.tileW, 0.048, 0.125, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matFrame
    ));
    shikii.position.set(0, L.deckH + 0.02, L.shojiZ);
    animGroup.add(shikii);

    const kamoiY = L.deckH + 0.044 + L.doorH + 0.04;
    const kamoi = markNamedPart(makeMesh(
        'shoji_kamoi_lintel',
        makeRoundedBox(L.tileW, 0.082, 0.135, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matFrame
    ));
    kamoi.position.set(0, kamoiY, L.shojiZ);
    animGroup.add(kamoi);

    // Upper Ranma decorative lattice transom between kamoi and eave beam
    const ranmaBotY = kamoiY + 0.041;
    const ranmaTopY = L.wallH - L.eaveH;
    const ranmaH = Math.max(0.14, ranmaTopY - ranmaBotY);
    const ranmaBack = makeMesh(
        'shoji_ranma_backdrop',
        makeRoundedBox(L.tileW, ranmaH, 0.06, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matDarkWood
    );
    ranmaBack.position.set(0, ranmaBotY + ranmaH * 0.5, L.shojiZ - 0.025);
    animGroup.add(ranmaBack);

    const slatGeo = makeRoundedBox(0.022, ranmaH - 0.02, 0.026, 0.004, 1, 2.5);
    for (let i = -5; i <= 5; i++) {
        if (Math.abs(i) <= 1) continue;
        const slat = makeMesh(`ranma_slat_${i + 6}`, slatGeo, matDeck);
        slat.position.set(i * 0.155, ranmaBotY + ranmaH * 0.5, L.shojiZ + 0.022);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // Central Mon Crest Medallion on the Ranma Transom
    const rPlaque = Math.min(0.105, ranmaH * 0.42);
    const plaqueGeo = new THREE.CylinderGeometry(rPlaque, rPlaque * 1.04, 0.026, 18);
    plaqueGeo.rotateX(Math.PI * 0.5);
    const crestPlaque = markNamedPart(makeMesh('ranma_crest_plaque', plaqueGeo, matDarkWood));
    crestPlaque.position.set(0, ranmaBotY + ranmaH * 0.5, L.shojiZ + 0.022);
    animGroup.add(crestPlaque);
    plaqueGeo.dispose();

    const decalD = rPlaque * 1.72;
    mountSurfaceDecal('ranma_crest_decal', crestPlaque, crestDecalMat, [decalD, decalD], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Rear Exterior Yakisugi Backing Battens (Back-3/4 Polish)
    const rearWallH = L.wallH - L.eaveH;
    const rearSiding = makeMesh(
        'rear_exterior_siding',
        makeRoundedBox(L.tileW, rearWallH, 0.04, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matDarkWood
    );
    rearSiding.position.set(0, rearWallH * 0.5, L.vestibuleRearZ - 0.01);
    animGroup.add(rearSiding);

    const battenGeo = makeRoundedBox(0.048, rearWallH - 0.08, 0.024, 0.005, 1, 2.4);
    for (let i = -3; i <= 3; i++) {
        const batten = makeMesh(`rear_batten_${i + 4}`, battenGeo, matFrame);
        batten.position.set(i * 0.28, rearWallH * 0.5, L.vestibuleRearZ - 0.036);
        animGroup.add(batten);
    }
    battenGeo.dispose();

    // --- 5. Articulated Sliding Shoji Doors (Prismatic Slide Joints) ---
    const doorBaseY = L.deckH + 0.042;
    const stileW = 0.046;
    const kickH = 0.24;
    const paperW = L.doorLeafW - stileW * 2;
    const paperH = L.doorH - kickH - stileW * 1.2;

    const buildShojiLeaf = (tag, hostGroup, leafCenterX) => {
        const leafStileGeo = makeRoundedBox(stileW, L.doorH, L.doorThick, 0.005, 1, 2.4);
        for (const [sTag, sx] of [['l', -L.doorLeafW * 0.5 + stileW * 0.5], ['r', L.doorLeafW * 0.5 - stileW * 0.5]]) {
            const stile = makeMesh(`shoji_${tag}_stile_${sTag}`, leafStileGeo, matDeck);
            stile.position.set(leafCenterX + sx, L.doorH * 0.5, 0);
            hostGroup.add(stile);
        }
        leafStileGeo.dispose();

        const topRail = makeMesh(`shoji_${tag}_top_rail`, makeRoundedBox(paperW, stileW, L.doorThick, 0.005, 1, 2.4), matDeck);
        topRail.position.set(leafCenterX, L.doorH - stileW * 0.5, 0);
        hostGroup.add(topRail);

        const kickBoard = makeMesh(`shoji_${tag}_kickboard`, makeRoundedBox(paperW, kickH, L.doorThick - 0.004, 0.005, 1, 2.4), matFrame);
        kickBoard.position.set(leafCenterX, kickH * 0.5, 0);
        hostGroup.add(kickBoard);

        const washi = markNamedPart(makeMesh(
            `shoji_${tag}_washi`,
            makeRoundedBox(paperW + 0.006, paperH + 0.006, 0.008, 0.002, 1, 2.2),
            matWashi
        ));
        washi.position.set(leafCenterX, kickH + paperH * 0.5, 0);
        hostGroup.add(washi);

        const vMullionGeo = makeRoundedBox(0.015, paperH, 0.018, 0.003, 1, 2.3);
        for (let vi = -1; vi <= 1; vi++) {
            const vm = makeMesh(`shoji_${tag}_vmullion_${vi + 2}`, vMullionGeo, matDeck);
            vm.position.set(leafCenterX + vi * (paperW * 0.26), kickH + paperH * 0.5, 0);
            hostGroup.add(vm);
        }
        vMullionGeo.dispose();

        const hMullionGeo = makeRoundedBox(paperW, 0.015, 0.018, 0.003, 1, 2.3);
        for (let hi = 1; hi <= 3; hi++) {
            const hm = makeMesh(`shoji_${tag}_hmullion_${hi}`, hMullionGeo, matDeck);
            hm.position.set(leafCenterX, kickH + (paperH * hi) / 4, 0);
            hostGroup.add(hm);
        }
        hMullionGeo.dispose();

        const pullX = leafCenterX + (tag === 'l' ? -L.doorLeafW * 0.5 + 0.095 : L.doorLeafW * 0.5 - 0.095);
        const hikite = makeMesh(`shoji_${tag}_hikite_pull`, makeRoundedBox(0.036, 0.088, 0.036, 0.006, 1, 2.5), matBrass);
        hikite.position.set(pullX, 0.88, 0);
        hostGroup.add(hikite);
    };

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [0, doorBaseY, L.shojiZ + 0.022], {
        role: 'door_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['x'],
        slideAxis: [1, 0, 0], limitsMeters: { x: [0, L.slideMaxX] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_slide_offset', { rot: [0, 0, 0], pos: [openAmount * L.slideMaxX, 0, 0] });
    buildShojiLeaf('l', doorLOff, -L.doorOpeningW * 0.5 + L.doorLeafW * 0.5);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [0, doorBaseY, L.shojiZ - 0.022], {
        role: 'door_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['x'],
        slideAxis: [-1, 0, 0], limitsMeters: { x: [-L.slideMaxX, 0] }, defaultOpenRatio: 0
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
    buildShojiLeaf('r', doorROff, L.doorOpeningW * 0.5 - L.doorLeafW * 0.5);

    // --- 6. Overhead Eave Beam, Exposed Rafters & Sloped Tile Roof Cap ---
    const eaveBaseY = L.wallH - L.eaveH;
    const frontBeam = markNamedPart(makeMesh(
        'eave_front_girder',
        makeRoundedBox(L.tileW, 0.11, 0.13, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matFrame
    ));
    frontBeam.position.set(0, eaveBaseY + 0.055, L.deckFrontZ - 0.09);
    animGroup.add(frontBeam);

    const rafterCount = 5;
    const rafterLen = L.deckDepth + 0.24;
    const rafterGeo = makeRoundedBox(0.058, 0.068, rafterLen, 0.008, 1, 2.4);
    for (let i = 0; i < rafterCount; i++) {
        const rx = -0.84 + i * 0.42;
        const rafter = makeMesh(`eave_rafter_${i + 1}`, rafterGeo, matDeck);
        rafter.position.set(rx, eaveBaseY + 0.145, 0.04);
        rafter.rotation.x = 0.07;
        animGroup.add(rafter);
    }
    rafterGeo.dispose();

    const roofDeck = markNamedPart(makeMesh(
        'eave_tile_roof_slab',
        makeRoundedBox(L.tileW, 0.09, L.deckDepth + 0.30, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matRoof
    ));
    roofDeck.position.set(0, L.wallH - 0.03, 0.04);
    roofDeck.rotation.x = 0.07;
    animGroup.add(roofDeck);

    const roofRidge = makeMesh(
        'eave_roof_fascia_trim',
        makeRoundedBox(L.tileW, 0.055, 0.075, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matRoof
    );
    roofRidge.position.set(0, L.wallH - 0.088, L.deckFrontZ + 0.16);
    animGroup.add(roofRidge);

    // --- 7. Structure Knob A: Front Railing / Bamboo Privacy Screen ---
    if (railingStyle === 'low_koran') {
        const railZ = L.deckFrontZ - 0.09;
        const railSpanW = L.postX * 2 - L.postW - 0.008;
        const topRail = markNamedPart(makeMesh(
            'koran_top_handrail',
            bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, 0.056, 0.078, 0.014, 1, L.smoothness)),
            matFrame
        ));
        topRail.position.set(0, L.deckH + L.railingH, railZ);
        animGroup.add(topRail);

        const midRail = makeMesh(
            'koran_mid_rail',
            makeRoundedBox(railSpanW, 0.040, 0.052, 0.008, 1, 2.5),
            matDeck
        );
        midRail.position.set(0, L.deckH + L.railingH * 0.52, railZ);
        animGroup.add(midRail);

        const balusterGeo = makeRoundedBox(0.052, L.railingH, 0.052, 0.008, 1, 2.5);
        for (const [bi, bx] of [[1, -0.44], [2, 0.0], [3, 0.44]]) {
            const bal = makeMesh(`koran_baluster_${bi}`, balusterGeo, matFrame);
            bal.position.set(bx, L.deckH + L.railingH * 0.5, railZ);
            animGroup.add(bal);
        }
        balusterGeo.dispose();

        const giboshiGeo = makeLatheProfile([
            [0, 0], [0.036, 0], [0.038, 0.022], [0.026, 0.042],
            [0.034, 0.068], [0.022, 0.092], [0.005, 0.112], [0, 0.116]
        ], 14);
        for (const [gi, gx] of [['l', -0.44], ['r', 0.44]]) {
            const finial = markNamedPart(makeMesh(`koran_giboshi_${gi}`, giboshiGeo, matBrass));
            finial.position.set(gx, L.deckH + L.railingH + 0.026, railZ);
            animGroup.add(finial);
        }
        giboshiGeo.dispose();
    } else if (railingStyle === 'bamboo_screen') {
        const scrX0 = 0.18;
        const scrW = 0.64;
        const scrH = 1.24;
        const scrZ = L.deckFrontZ - 0.09;

        const scrTop = makeMesh('bamboo_screen_top_bar', makeRoundedBox(scrW, 0.042, 0.048, 0.008, 1, 2.4), matDarkWood);
        scrTop.position.set(scrX0 + scrW * 0.5, L.deckH + scrH, scrZ);
        animGroup.add(scrTop);

        const scrBot = makeMesh('bamboo_screen_bot_bar', makeRoundedBox(scrW, 0.042, 0.048, 0.008, 1, 2.4), matDarkWood);
        scrBot.position.set(scrX0 + scrW * 0.5, L.deckH + 0.03, scrZ);
        animGroup.add(scrBot);

        const rBamboo = 0.018;
        const poleGeo = new THREE.CylinderGeometry(rBamboo, rBamboo * 1.05, scrH - 0.04, 10);
        for (let i = 0; i < 6; i++) {
            const px = scrX0 + 0.06 + i * 0.104;
            const pole = makeMesh(`bamboo_screen_pole_${i + 1}`, poleGeo, matBamboo);
            pole.position.set(px, L.deckH + scrH * 0.5, scrZ);
            pole.rotation.z = (rand() - 0.5) * 0.025;
            animGroup.add(pole);
        }
        poleGeo.dispose();

        const crossTieGeo = makeRoundedBox(scrW - 0.02, 0.024, 0.056, 0.005, 1, 2.3);
        for (const [ti, ty] of [[1, 0.42], [2, 0.86]]) {
            const tie = makeMesh(`bamboo_screen_tie_${ti}`, crossTieGeo, matDarkWood);
            tie.position.set(scrX0 + scrW * 0.5, L.deckH + ty, scrZ);
            animGroup.add(tie);
        }
        crossTieGeo.dispose();
    }

    // --- 8. Structure Knob B: Hanging Chochin Paper Lantern ---
    if (hasLantern) {
        const lanX = 0.58;
        const lanZ = L.deckFrontZ - 0.09;
        const hookTopY = eaveBaseY + 0.01;

        const hookStem = makeMesh('lantern_iron_hook', makeRoundedBox(0.024, 0.16, 0.024, 0.006, 1, 2.4), matIron);
        hookStem.position.set(lanX, hookTopY - 0.075, lanZ);
        animGroup.add(hookStem);

        const lanCenterY = hookTopY - 0.30;
        const rLantern = 0.105;
        const lanternGeo = makeLatheProfile([
            [0, -0.145], [0.058, -0.145], [0.092, -0.095], [rLantern, -0.035],
            [rLantern * 1.02, 0.0], [rLantern, 0.035], [0.092, 0.095], [0.058, 0.145], [0, 0.145]
        ], 16);
        const lanternBody = markNamedPart(makeMesh('chochin_lantern_body', lanternGeo, matLantern, false));
        lanternBody.position.set(lanX, lanCenterY, lanZ);
        animGroup.add(lanternBody);
        lanternGeo.dispose();

        const capGeo = new THREE.CylinderGeometry(0.064, 0.068, 0.028, 14);
        const topCap = makeMesh('chochin_lantern_cap_top', capGeo, matDarkWood);
        topCap.position.set(lanX, lanCenterY + 0.148, lanZ);
        const botCap = makeMesh('chochin_lantern_cap_bot', capGeo, matDarkWood);
        botCap.position.set(lanX, lanCenterY - 0.148, lanZ);
        animGroup.add(topCap, botCap);
        capGeo.dispose();

        const tasselGeo = new THREE.ConeGeometry(0.022, 0.095, 8);
        const tassel = makeMesh('chochin_lantern_tassel', tasselGeo, matBrass);
        tassel.position.set(lanX, lanCenterY - 0.205, lanZ);
        animGroup.add(tassel);
        tasselGeo.dispose();
    }

    // --- 9. Standard Sockets & Analytical Colliders ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('seat_point', animGroup, [-0.26, L.deckH, L.deckFrontZ - 0.16], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('top_stack', animGroup, [0.32, L.deckH, 0.12], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_engawa_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckH * 0.5, -0.02], halfExtents: [1.0, L.deckH * 0.5, L.deckDepth * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_engawa_rear_wall', type: 'box', parentNode: animGroup,
        center: [0, L.wallH * 0.5, L.shojiZ - 0.20], halfExtents: [1.0, L.wallH * 0.5, 0.22],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_engawa_eave', type: 'box', parentNode: animGroup,
        center: [0, L.wallH - L.eaveH * 0.5, 0.04], halfExtents: [1.0, L.eaveH * 0.5, L.deckDepth * 0.5 + 0.12],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}