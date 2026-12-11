// Asset: takoyaki_grill_stall | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'takoyaki_grill_stall',
    name: 'Takoyaki Grill Stall',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['stall', 'takoyaki', 'yatai', 'japan', 'festival', 'food_booth', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'matsuri_crimson', options: ['matsuri_crimson', 'indigo_yatai', 'matcha_wood'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stallWidth: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.4, step: 0.2 },
        roofStyle: { type: 'select', group: 'structure', default: 'kawara_flared', options: ['kawara_flared', 'festival_awning'] },
        hasLanternsAndStools: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Matsuri Takoyaki Yatai', values: { colorway: 'matsuri_crimson', accentColor: '', stallWidth: 2.8, roofStyle: 'kawara_flared', hasLanternsAndStools: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Alley Booth', values: { colorway: 'matcha_wood', accentColor: '', stallWidth: 2.4, roofStyle: 'kawara_flared', hasLanternsAndStools: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Indigo Yatai', values: { colorway: 'indigo_yatai', accentColor: '', stallWidth: 3.4, roofStyle: 'kawara_flared', hasLanternsAndStools: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Lantern Matsuri', values: { colorway: 'matsuri_crimson', accentColor: '#FF9E2C', stallWidth: 3.0, roofStyle: 'kawara_flared', hasLanternsAndStools: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Festive Awning Stall', values: { colorway: 'indigo_yatai', accentColor: '#FF6B4A', stallWidth: 2.8, roofStyle: 'festival_awning', hasLanternsAndStools: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ramen_noodle_cart', 'matsuri_chochin_arch', 'japanese_paper_lantern_post', 'bamboo_tea_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['matsuri_crimson', 'indigo_yatai', 'matcha_wood'], 'matsuri_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stallWidth = clamp(options.stallWidth, 2.4, 3.4, 2.8);
    const roofStyle = pick(options.roofStyle, ['kawara_flared', 'festival_awning'], 'kawara_flared');
    const hasLanternsAndStools = options.hasLanternsAndStools !== undefined ? Boolean(options.hasLanternsAndStools) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stallWidth, roofStyle, hasLanternsAndStools, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        matsuri_crimson: { cedar: '#A66F42', darkWood: '#5E3B22', noren: '#C93B4B', roof: '#363E4A', stone: '#78808C', glow: '#FF9E2C', awning: '#D9434F' },
        indigo_yatai: { cedar: '#9B6B43', darkWood: '#4E3422', noren: '#2A4E82', roof: '#2E3642', stone: '#707884', glow: '#FFB84D', awning: '#2F5C9A' },
        matcha_wood: { cedar: '#B07D4A', darkWood: '#5A4128', noren: '#3B7A54', roof: '#3E4644', stone: '#7A807C', glow: '#FFA93A', awning: '#448B60' }
    };
    const pal = PALETTES[colorway] || PALETTES.matsuri_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (stallWidth + 1.18) * S,
        plinthH: 0.20 * S,
        plinthD: 2.92 * S,
        deckH: 0.08 * S,
        stallW: stallWidth * S,
        stallD: 1.64 * S,
        postH: 2.16 * S,
        postSize: 0.14 * S,
        counterH: 0.88 * S,
        counterD: 0.72 * S,
        roofW: (stallWidth + 0.80) * S,
        roofD: 2.54 * S,
        pitchH: 0.96 * S,
        roofThick: 0.14 * S,
        roofSag: (roleProfile.roofSag || 0.12) * S,
        signW: Math.min(1.68, stallWidth * 0.56) * S,
        signH: 0.44 * S,
        rStool: 0.16 * S,
        rLantern: 0.15 * S,
        rFlue: 0.085 * S
    });

    const matStone = makeMat('mat_stall_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matCedar = makeMat('mat_stall_cedar', 'wood_natural', { color: pal.cedar, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
    const matDarkWood = makeMat('mat_stall_darkwood', 'wood_natural', { color: pal.darkWood, roughness: 0.72, metalness: 0.02 });
    const matRoof = makeMat('mat_stall_roof', 'primary_surface', {
        color: roofStyle === 'festival_awning' ? pal.awning : pal.roof,
        roughness: roofStyle === 'festival_awning' ? 0.80 : 0.62,
        metalness: roofStyle === 'festival_awning' ? 0.02 : 0.06,
        microKind: roofStyle === 'festival_awning' ? 'cloth_fold' : 'roof_tiles'
    });
    const matNoren = makeMat('mat_stall_noren', 'cloth_accent', { color: pal.noren, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matCream = makeMat('mat_stall_cream', 'secondary_trim', { color: '#FFF4E0', roughness: 0.36, metalness: 0.02 });
    const matCastIron = makeMat('mat_stall_castiron', 'metal_hardware', { color: '#32373F', roughness: 0.38, metalness: 0.54, hdrMetalness: 0.82 });
    const matBrass = makeMat('mat_stall_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matBatter = makeMat('mat_stall_batter', 'primary_surface', { color: '#D98E3E', roughness: 0.52, metalness: 0.02 });
    const matSauce = makeMat('mat_stall_sauce', 'secondary_trim', { color: '#4A2212', roughness: 0.16, metalness: 0.04 });
    const matLantern = makeMat('mat_stall_lantern', 'emissive_core', {
        color: '#FF5A45', roughness: 0.24, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matEmber = makeMat('mat_stall_ember', 'emissive_core', {
        color: '#FF6E24', roughness: 0.28, metalness: 0.02,
        emissive: '#FF7A28', emissiveIntensity: nightMode ? 1.15 : 0.24,
        dayEmissive: '#FF7A28', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF7A28', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.matsuri_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stall_cedar) matByName.mat_stall_cedar.color.set(p.cedar);
        if (matByName.mat_stall_darkwood) matByName.mat_stall_darkwood.color.set(p.darkWood);
        if (matByName.mat_stall_noren) matByName.mat_stall_noren.color.set(p.noren);
        if (matByName.mat_stall_stone) matByName.mat_stall_stone.color.set(p.stone);
        if (matByName.mat_stall_roof) matByName.mat_stall_roof.color.set(applied.roofStyle === 'festival_awning' ? p.awning : p.roof);
        if (matByName.mat_stall_lantern) {
            setDayEmissive(matByName.mat_stall_lantern, g, 0.22);
            setNightEmissive(matByName.mat_stall_lantern, g, 1.45);
        }
    });

    const plinth = markNamedPart(makeMesh('stall_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckY = L.plinthH + L.deckH - 0.014 * S;
    const deck = markNamedPart(makeMesh('stall_timber_deck', makeRoundedBox(L.stallW + 0.22 * S, L.deckH, L.stallD + 0.24 * S, 0.03 * S, 2, 2.45), matDarkWood));
    deck.position.set(0, deckY - L.deckH * 0.5, 0);
    animGroup.add(deck);

    const postBaseY = deckY - 0.02 * S;
    const eaveY = postBaseY + L.postH;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, L.postH, L.postSize, 0.026 * S, 2, 2.5));
    const shoeGeo = makeRoundedBox(L.postSize + 0.036 * S, 0.14 * S, L.postSize + 0.036 * S, 0.018 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.stallW * 0.5 - L.postSize * 0.5);
            const pz = sz * (L.stallD * 0.5 - L.postSize * 0.5);
            const post = makeMesh(`stall_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matDarkWood);
            post.position.set(px, postBaseY + L.postH * 0.5, pz);
            const shoe = makeMesh(`post_shoe_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matCastIron);
            shoe.position.set(px, deckY + 0.055 * S, pz);
            animGroup.add(post, shoe);
        }
    }
    postGeo.dispose();
    shoeGeo.dispose();

    const counterZ = L.stallD * 0.5 - L.counterD * 0.5 - 0.02 * S;
    const counterBodyW = L.stallW - L.postSize * 1.4;
    const counterBody = markNamedPart(makeMesh('counter_front_body', makeRoundedBox(counterBodyW, L.counterH - 0.06 * S, L.counterD, 0.03 * S, 2, 2.45, 0.96), matCedar));
    counterBody.position.set(0, deckY + (L.counterH - 0.06 * S) * 0.5 - 0.01 * S, counterZ);
    animGroup.add(counterBody);

    const battenCount = Math.max(5, Math.round(stallWidth * 2.5));
    const battenGeo = makeRoundedBox(0.055 * S, L.counterH - 0.14 * S, 0.04 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < battenCount; i++) {
        const bx = -counterBodyW * 0.44 + (i / (battenCount - 1)) * (counterBodyW * 0.88);
        const bat = makeMesh(`counter_batten_${i + 1}`, battenGeo, matDarkWood);
        bat.position.set(bx, deckY + (L.counterH - 0.08 * S) * 0.5, counterZ + L.counterD * 0.5 + 0.008 * S);
        animGroup.add(bat);
    }
    battenGeo.dispose();

    const counterTopY = deckY + L.counterH;
    const counterTopD = L.counterD + 0.24 * S;
    const counterTopZ = counterZ + 0.08 * S;
    const counterTop = markNamedPart(makeMesh('counter_top_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.stallW + 0.08 * S, 0.085 * S, counterTopD, 0.024 * S, 2, 2.4)), matCedar));
    counterTop.position.set(0, counterTopY - 0.04 * S, counterTopZ);
    animGroup.add(counterTop);

    const sideApronGeo = makeRoundedBox(0.10 * S, L.counterH - 0.08 * S, L.stallD - L.postSize * 2.1, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const sideApron = makeMesh(`stall_side_apron_${sx > 0 ? 'l' : 'r'}`, sideApronGeo, matCedar);
        sideApron.position.set(sx * (L.stallW * 0.5 - L.postSize * 0.5), deckY + (L.counterH - 0.08 * S) * 0.5, 0);
        animGroup.add(sideApron);
    }
    sideApronGeo.dispose();

    const rearCabW = L.stallW - L.postSize * 2.15;
    const rearCabD = 0.40 * S;
    const rearCabH = 0.86 * S;
    const rearCabZ = -L.stallD * 0.5 + rearCabD * 0.5 + 0.04 * S;
    const rearCabinet = markNamedPart(makeMesh('rear_prep_cabinet', makeRecessedPanel(rearCabW, rearCabH, rearCabD, 0.07 * S, 0.24 * S, 0.02 * S, { face: '+z' }), matDarkWood));
    rearCabinet.position.set(0, deckY + rearCabH * 0.5 - 0.01 * S, rearCabZ);
    animGroup.add(rearCabinet);

    const rearBackPanel = makeMesh('rear_wood_wall', makeRoundedBox(rearCabW + 0.04 * S, L.postH - 0.36 * S, 0.07 * S, 0.02 * S, 2, 2.5), matCedar);
    rearBackPanel.position.set(0, deckY + (L.postH - 0.36 * S) * 0.5, -L.stallD * 0.5 + 0.045 * S);
    animGroup.add(rearBackPanel);

    const rearShelfY = deckY + 1.44 * S;
    const rearShelf = makeMesh('rear_upper_shelf', makeRoundedBox(rearCabW - 0.04 * S, 0.06 * S, 0.28 * S, 0.016 * S, 1, 2.5), matDarkWood);
    rearShelf.position.set(0, rearShelfY, -L.stallD * 0.5 + 0.20 * S);
    animGroup.add(rearShelf);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`shelf_brace_${sx > 0 ? 'l' : 'r'}`, [sx * (rearCabW * 0.36), rearShelfY - 0.24 * S, -L.stallD * 0.5 + 0.06 * S], [sx * (rearCabW * 0.36), rearShelfY - 0.02 * S, -L.stallD * 0.5 + 0.30 * S], 0.024 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
    }

    const jarGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.08 * S, 0.08 * S], [0.072 * S, 0.16 * S], [0.042 * S, 0.20 * S], [0.046 * S, 0.23 * S], [0, 0.23 * S]], 12);
    for (const [ji, jx] of [[-0.55 * S], [-0.32 * S], [0.42 * S]].entries()) {
        const jar = makeMesh(`rear_ceramic_jar_${ji + 1}`, jarGeo, ji === 1 ? matSauce : matCream);
        jar.position.set(jx, rearShelfY + 0.025 * S, -L.stallD * 0.5 + 0.20 * S);
        animGroup.add(jar);
    }
    jarGeo.dispose();

    const tankGeo = makeLatheProfile([[0, 0], [0.15 * S, 0], [0.16 * S, 0.06 * S], [0.16 * S, 0.44 * S], [0.11 * S, 0.52 * S], [0.045 * S, 0.56 * S], [0, 0.56 * S]], 14);
    const gasTank = makeMesh('rear_fuel_canister', tankGeo, matCastIron);
    gasTank.position.set(-L.stallW * 0.30, deckY - 0.01 * S, -L.stallD * 0.5 - 0.22 * S);
    const tankValve = makeMesh('fuel_brass_valve', makeRoundedBox(0.09 * S, 0.08 * S, 0.09 * S, 0.018 * S, 1, 2.5), matBrass);
    tankValve.position.set(-L.stallW * 0.30, deckY + 0.57 * S, -L.stallD * 0.5 - 0.22 * S);
    animGroup.add(gasTank, tankValve);
    tankGeo.dispose();
    makeStrutBetween('fuel_supply_pipe', [-L.stallW * 0.30, deckY + 0.56 * S, -L.stallD * 0.5 - 0.20 * S], [-L.stallW * 0.26, deckY + 0.56 * S, -L.stallD * 0.5 + 0.05 * S], 0.018 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

    const grillW = 0.96 * S;
    const grillH = 0.18 * S;
    const grillD = 0.56 * S;
    const grillX = -0.22 * S;
    const grillZ = counterZ - 0.02 * S;
    const grillBody = markNamedPart(makeMesh('takoyaki_grill_housing', makeRecessedPanel(grillW, grillH, grillD, 0.065 * S, 0.055 * S, 0.018 * S, { face: '+y' }), matCastIron));
    grillBody.position.set(grillX, counterTopY + grillH * 0.5 - 0.012 * S, grillZ);
    animGroup.add(grillBody);

    const emberStrip = makeMesh('grill_ember_strip', makeRoundedBox(grillW - 0.18 * S, 0.036 * S, 0.04 * S, 0.01 * S, 1, 2.5), matEmber, false);
    emberStrip.position.set(grillX, counterTopY + 0.055 * S, grillZ + grillD * 0.5 - 0.008 * S);
    animGroup.add(emberStrip);

    const dialGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.036 * S], [0.024 * S, 0.044 * S], [0, 0.044 * S]], 10);
    for (const dx of [-0.26 * S, 0.0, 0.26 * S]) {
        const dial = makeMesh(`grill_dial_${dx < 0 ? 'r' : dx > 0 ? 'l' : 'c'}`, dialGeo, matBrass);
        dial.rotation.x = Math.PI * 0.5;
        dial.position.set(grillX + dx, counterTopY + 0.115 * S, grillZ + grillD * 0.5 - 0.006 * S);
        animGroup.add(dial);
    }
    dialGeo.dispose();

    const plateY = counterTopY + grillH - 0.052 * S;
    const grillPlate = markNamedPart(makeMesh('takoyaki_iron_plate', makeRoundedBox(grillW - 0.14 * S, 0.04 * S, grillD - 0.14 * S, 0.014 * S, 1, 2.5), matCastIron));
    grillPlate.position.set(grillX, plateY, grillZ);
    animGroup.add(grillPlate);

    const ballGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0 });
    const glazeGeo = makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.05, scaleY: 0.45, scaleZ: 1.05 });
    for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 4; col++) {
            const bx = grillX - 0.27 * S + col * 0.18 * S;
            const bz = grillZ - 0.10 * S + row * 0.20 * S;
            const ball = makeMesh(`tako_ball_${row}_${col}`, ballGeo, matBatter);
            ball.position.set(bx, plateY + 0.032 * S, bz);
            ball.rotation.y = rand() * Math.PI;
            animGroup.add(ball);
            if ((row + col) % 2 === 0) {
                const glaze = makeMesh(`tako_glaze_${row}_${col}`, glazeGeo, matSauce);
                glaze.position.set(bx, plateY + 0.068 * S, bz);
                animGroup.add(glaze);
            }
        }
    }

    const boatPts = [[-0.14 * S, 0], [0.14 * S, 0], [0.18 * S, 0.048 * S], [-0.18 * S, 0.048 * S]];
    const boatGeo = makeBeveledExtrude(boatPts, 0.14 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.01 * S });
    const servingBoat = markNamedPart(makeMesh('takoyaki_serving_boat', boatGeo, matCedar));
    servingBoat.position.set(0.56 * S, counterTopY - 0.004 * S, counterTopZ + 0.14 * S);
    servingBoat.rotation.y = -0.18;
    animGroup.add(servingBoat);
    boatGeo.dispose();

    for (let k = -1; k <= 1; k++) {
        const sb = makeMesh(`served_tako_${k + 2}`, ballGeo, matBatter);
        sb.position.set(0.56 * S + k * 0.082 * S, counterTopY + 0.068 * S, counterTopZ + 0.14 * S + k * 0.015 * S);
        const sg = makeMesh(`served_glaze_${k + 2}`, glazeGeo, matSauce);
        sg.position.set(0.56 * S + k * 0.082 * S, counterTopY + 0.104 * S, counterTopZ + 0.14 * S + k * 0.015 * S);
        animGroup.add(sb, sg);
    }
    ballGeo.dispose();
    glazeGeo.dispose();

    const bottleGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.048 * S, 0.14 * S], [0.022 * S, 0.19 * S], [0.010 * S, 0.24 * S], [0, 0.24 * S]], 12);
    const sauceBottle = makeMesh('takoyaki_sauce_bottle', bottleGeo, matSauce);
    sauceBottle.position.set(0.86 * S, counterTopY - 0.004 * S, counterTopZ - 0.04 * S);
    const mayoBottle = makeMesh('takoyaki_mayo_bottle', bottleGeo, matCream);
    mayoBottle.position.set(0.72 * S, counterTopY - 0.004 * S, counterTopZ - 0.10 * S);
    animGroup.add(sauceBottle, mayoBottle);
    bottleGeo.dispose();

    const prepTray = makeMesh('utensil_prep_tray', makeRoundedBox(0.30 * S, 0.032 * S, 0.22 * S, 0.01 * S, 1, 2.5), matBrass);
    prepTray.position.set(0.42 * S, counterTopY + 0.012 * S, grillZ - 0.04 * S);
    animGroup.add(prepTray);
    makeStrutBetween('tako_pick_1', [0.32 * S, counterTopY + 0.032 * S, grillZ - 0.09 * S], [0.52 * S, counterTopY + 0.036 * S, grillZ - 0.05 * S], 0.009 * S, matCastIron, { parent: animGroup, embed: 0.006 * S });
    makeStrutBetween('tako_pick_2', [0.33 * S, counterTopY + 0.032 * S, grillZ + 0.01 * S], [0.53 * S, counterTopY + 0.036 * S, grillZ + 0.03 * S], 0.009 * S, matCastIron, { parent: animGroup, embed: 0.006 * S });

    const frontBeam = makeMesh('front_eave_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.stallW + 0.18 * S, 0.14 * S, 0.16 * S, 0.025 * S, 2, 2.5)), matDarkWood);
    frontBeam.position.set(0, eaveY - 0.05 * S, L.stallD * 0.5 - L.postSize * 0.5);
    const rearBeam = makeMesh('rear_eave_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.stallW + 0.18 * S, 0.14 * S, 0.16 * S, 0.025 * S, 2, 2.5)), matDarkWood);
    rearBeam.position.set(0, eaveY - 0.05 * S, -(L.stallD * 0.5 - L.postSize * 0.5));
    animGroup.add(frontBeam, rearBeam);

    const norenCount = 4;
    const norenSpan = L.stallW - L.postSize * 2.2;
    const norenPanelW = (norenSpan / norenCount) - 0.045 * S;
    const norenH = 0.44 * S;
    const norenGeo = makeSubdividedSheet(norenPanelW, norenH, 0.018 * S, { segX: 4, segY: 6, curveZ: 0.035 * S, pleatAmp: 0.010 * S, pleatCount: 2, centered: false });
    for (let i = 0; i < norenCount; i++) {
        const nx = -norenSpan * 0.5 + (i + 0.5) * (norenSpan / norenCount);
        const np = makeMesh(`noren_curtain_${i + 1}`, norenGeo, matNoren);
        np.position.set(nx, eaveY - 0.10 * S, L.stallD * 0.5 - 0.02 * S);
        np.receiveShadow = false;
        animGroup.add(np);
    }
    norenGeo.dispose();

    const roofBaseY = eaveY - 0.04 * S;
    let roofTopY = roofBaseY + L.pitchH + 0.16 * S;

    if (roofStyle === 'kawara_flared') {
        const roofMesh = markNamedPart(makeMesh('stall_kawara_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, roofBaseY, 0);
        animGroup.add(roofMesh);

        const ridgeBeam = makeMesh('roof_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.18 * S, 0.20 * S, 0.036 * S, 2, 2.5)), matDarkWood);
        ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.04 * S, 0);
        animGroup.add(ridgeBeam);

        const finialGeo = makeRoundedBox(0.14 * S, 0.24 * S, 0.22 * S, 0.03 * S, 2, 2.4, 0.78);
        for (const sx of [-1, 1]) {
            const fin = makeMesh(`ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            fin.position.set(sx * (L.roofW * 0.5 + 0.04 * S), roofBaseY + L.pitchH + 0.08 * S, 0);
            animGroup.add(fin);
        }
        finialGeo.dispose();

        const gHalfD = L.stallD * 0.48;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.stallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.12 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.018 * S });
        for (const sx of [-1, 1]) {
            const g = makeMesh(`stall_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matCedar);
            g.position.set(sx * (L.stallW * 0.46), roofBaseY, 0);
            animGroup.add(g);
        }
        gableGeo.dispose();
    } else {
        const awningSlope = 0.24;
        const awningMain = markNamedPart(makeMesh('stall_festival_awning', makeRoundedBox(L.roofW, 0.14 * S, L.roofD + 0.12 * S, 0.04 * S, 2, 2.4), matRoof));
        awningMain.position.set(0, roofBaseY + 0.34 * S, 0.08 * S);
        awningMain.rotation.x = awningSlope;
        animGroup.add(awningMain);

        const stripeGeo = makeRoundedBox(0.24 * S, 0.155 * S, L.roofD + 0.08 * S, 0.03 * S, 1, 2.5);
        const stripeCount = Math.max(3, Math.floor(stallWidth));
        for (let i = 0; i < stripeCount; i++) {
            const sx = -L.roofW * 0.36 + (i / (stripeCount - 1)) * (L.roofW * 0.72);
            const stripe = makeMesh(`awning_stripe_${i + 1}`, stripeGeo, matCream);
            stripe.position.set(sx, roofBaseY + 0.345 * S, 0.08 * S);
            stripe.rotation.x = awningSlope;
            animGroup.add(stripe);
        }
        stripeGeo.dispose();

        const valance = makeMesh('awning_front_valance', makeSubdividedSheet(L.roofW - 0.04 * S, 0.26 * S, 0.024 * S, { segX: 12, segY: 3, pleatAmp: 0.016 * S, pleatCount: 8, centered: false }), matNoren);
        valance.position.set(0, roofBaseY + 0.04 * S, L.roofD * 0.5 + 0.08 * S);
        valance.receiveShadow = false;
        animGroup.add(valance);
        roofTopY = roofBaseY + 0.68 * S;
    }

    const signBoard = markNamedPart(makeMesh('stall_festival_sign', bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, 0.10 * S, 0.025 * S, 2, 2.5)), matDarkWood));
    signBoard.position.set(0, roofBaseY + 0.36 * S, L.roofD * 0.5 + 0.02 * S);
    animGroup.add(signBoard);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`sign_mount_${sx > 0 ? 'l' : 'r'}`, [sx * (L.signW * 0.34), roofBaseY + 0.28 * S, L.stallD * 0.5 - 0.04 * S], [sx * (L.signW * 0.34), roofBaseY + 0.34 * S, L.roofD * 0.5], 0.028 * S, matCastIron, { parent: animGroup, embed: 0.025 * S });
    }

    const signDecalMat = makeCanvasDecal('mat_takoyaki_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF4E0';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.noren;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.save();
        ctx2d.translate(16, 16);
        drawCivilizationMotif(ctx2d, h - 32, h - 32, 'east_asian_wadang', { bgColor: pal.noren, primaryColor: '#FFF4E0', accentColor: '#E6B84C' });
        ctx2d.restore();
        ctx2d.fillStyle = '#2B1B12';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TAKOYAKI', w * 0.62, h * 0.42, w * 0.62);
        ctx2d.fillStyle = pal.noren;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('HOT OCTOPUS GRILL', w * 0.62, h * 0.74, w * 0.62);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.04 });
    mountSurfaceDecal('stall_sign_graphic', signBoard, signDecalMat, [L.signW * 0.90, L.signH * 0.84], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    const hoodX = grillX;
    const hoodZ = grillZ - 0.04 * S;
    const hoodY = eaveY - 0.24 * S;
    const exhaustHood = markNamedPart(makeMesh('grill_exhaust_hood', makeRoundedBox(grillW * 0.84, 0.26 * S, grillD * 0.86, 0.04 * S, 2, 2.4, 0.56), matCastIron));
    exhaustHood.position.set(hoodX, hoodY, hoodZ);
    animGroup.add(exhaustHood);

    const flueTopY = roofTopY + 0.34 * S;
    const flueH = flueTopY - hoodY;
    const flueGeo = makeLatheProfile([[0, 0], [L.rFlue, 0], [L.rFlue, flueH], [L.rFlue * 1.24, flueH], [L.rFlue * 1.24, flueH + 0.05 * S], [0, flueH + 0.05 * S]], 12);
    const exhaustFlue = markNamedPart(makeMesh('grill_exhaust_flue', flueGeo, matCastIron));
    exhaustFlue.position.set(hoodX, hoodY + 0.06 * S, hoodZ);
    animGroup.add(exhaustFlue);
    flueGeo.dispose();

    const capGeo = makeLatheProfile([[0, 0], [L.rFlue * 1.75, 0], [L.rFlue * 1.55, 0.04 * S], [0.015 * S, 0.13 * S], [0, 0.13 * S]], 12);
    const flueCap = makeMesh('exhaust_rain_cap', capGeo, matBrass);
    flueCap.position.set(hoodX, flueTopY + 0.12 * S, hoodZ);
    animGroup.add(flueCap);
    capGeo.dispose();
    for (const ang of [0, Math.PI * 0.66, Math.PI * 1.33]) {
        const sx = Math.cos(ang) * L.rFlue * 0.95;
        const sz = Math.sin(ang) * L.rFlue * 0.95;
        makeStrutBetween(`flue_cap_leg_${Math.round(ang * 10)}`, [hoodX + sx, flueTopY + 0.04 * S, hoodZ + sz], [hoodX + sx, flueTopY + 0.14 * S, hoodZ + sz], 0.010 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
    }

    if (hasLanternsAndStools) {
        const lanternGeo = makeLatheProfile([
            [0, 0], [0.06 * S, 0], [0.065 * S, 0.04 * S], [L.rLantern * 0.85, 0.09 * S],
            [L.rLantern, 0.20 * S], [L.rLantern * 0.98, 0.30 * S], [L.rLantern * 0.78, 0.39 * S],
            [0.065 * S, 0.43 * S], [0.06 * S, 0.46 * S], [0, 0.46 * S]
        ], 14);
        const capRingGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.045 * S], [0, 0.045 * S]], 12);
        const lanternAnchors = [
            ['l', L.stallW * 0.5 + 0.24 * S, eaveY - 0.54 * S, L.stallD * 0.5 + 0.16 * S],
            ['r', -(L.stallW * 0.5 + 0.24 * S), eaveY - 0.44 * S, L.stallD * 0.5 + 0.16 * S]
        ];
        for (const [side, lx, ly, lz] of lanternAnchors) {
            const postX = (side === 'l' ? 1 : -1) * (L.stallW * 0.5 - L.postSize * 0.5);
            const armY = ly + 0.52 * S;
            makeStrutBetween(`lantern_bracket_${side}`, [postX, armY, L.stallD * 0.5 - L.postSize * 0.5], [lx, armY, lz], 0.022 * S, matCastIron, { parent: animGroup, embed: 0.025 * S });
            makeStrutBetween(`lantern_cord_${side}`, [lx, armY, lz], [lx, ly + 0.44 * S, lz], 0.010 * S, matCastIron, { parent: animGroup, embed: 0.015 * S });
            const lantern = markNamedPart(makeMesh(`chochin_lantern_${side}`, lanternGeo, matLantern));
            lantern.position.set(lx, ly, lz);
            const topCap = makeMesh(`lantern_topcap_${side}`, capRingGeo, matDarkWood);
            topCap.position.set(lx, ly + 0.42 * S, lz);
            const botCap = makeMesh(`lantern_botcap_${side}`, capRingGeo, matDarkWood);
            botCap.position.set(lx, ly - 0.01 * S, lz);
            animGroup.add(lantern, topCap, botCap);
        }
        lanternGeo.dispose();
        capRingGeo.dispose();

        const stoolZ = Math.min(L.plinthD * 0.5 - L.rStool - 0.08 * S, counterTopZ + counterTopD * 0.5 + 0.26 * S);
        const stoolH = 0.48 * S;
        const seatGeo = makeLatheProfile([[0, 0], [L.rStool * 0.94, 0], [L.rStool, 0.03 * S], [L.rStool, 0.065 * S], [L.rStool * 0.92, 0.08 * S], [0, 0.08 * S]], 14);
        for (const [si, sx] of [[-0.58 * S], [0.46 * S]].entries()) {
            const seat = markNamedPart(makeMesh(`customer_stool_${si + 1}`, seatGeo, matCedar));
            seat.position.set(sx, L.plinthH + stoolH - 0.08 * S, stoolZ);
            animGroup.add(seat);
            for (const lx of [-0.085 * S, 0.085 * S]) {
                for (const lz of [-0.085 * S, 0.085 * S]) {
                    makeStrutBetween(`stool_${si + 1}_leg_${lx > 0 ? 'l' : 'r'}_${lz > 0 ? 'f' : 'b'}`, [sx + lx * 1.18, L.plinthH - 0.01 * S, stoolZ + lz * 1.18], [sx + lx * 0.82, L.plinthH + stoolH - 0.06 * S, stoolZ + lz * 0.82], 0.022 * S, matDarkWood, { parent: animGroup, embed: 0.015 * S });
                }
            }
        }
        seatGeo.dispose();

        const menuX = Math.min(L.plinthW * 0.5 - 0.24 * S, L.stallW * 0.5 + 0.28 * S);
        const menuZ = Math.min(L.plinthD * 0.5 - 0.26 * S, 0.54 * S);
        const menuBoard = markNamedPart(makeMesh('side_menu_board', makeRoundedBox(0.38 * S, 0.64 * S, 0.055 * S, 0.016 * S, 2, 2.5), matDarkWood));
        menuBoard.position.set(menuX, L.plinthH + 0.36 * S, menuZ);
        menuBoard.rotation.set(-0.18, -0.32, 0);
        const menuBackLeg = makeMesh('side_menu_prop', makeRoundedBox(0.32 * S, 0.58 * S, 0.04 * S, 0.012 * S, 1, 2.5), matDarkWood);
        menuBackLeg.position.set(menuX - 0.05 * S, L.plinthH + 0.32 * S, menuZ - 0.14 * S);
        menuBackLeg.rotation.set(0.24, -0.32, 0);
        animGroup.add(menuBoard, menuBackLeg);

        const menuDecalMat = makeCanvasDecal('mat_menu_board_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#2B2420';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E6B84C';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FF9E2C';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('MENU', w * 0.5, 68, w - 40);
            ctx2d.fillStyle = '#FFF4E0';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.fillText('6 PCS  500Y', w * 0.5, 165, w - 36);
            ctx2d.fillText('8 PCS  650Y', w * 0.5, 240, w - 36);
            ctx2d.fillText('CHEESE 700Y', w * 0.5, 315, w - 36);
            ctx2d.fillStyle = '#FF6B4A';
            ctx2d.fillText('FRESH HOT!', w * 0.5, 420, w - 36);
        }, { width: 256, height: 512, roughness: 0.44, metalness: 0.04 });
        mountSurfaceDecal('side_menu_graphic', menuBoard, menuDecalMat, [0.32 * S, 0.54 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.06 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0.56 * S, counterTopY + 0.01 * S, counterTopZ + 0.14 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('vfx_exhaust', animGroup, [hoodX, flueTopY + 0.24 * S, hoodZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_stall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_stall_counter',
        type: 'box',
        parentNode: animGroup,
        center: [0, deckY + L.counterH * 0.5, counterZ],
        halfExtents: [L.stallW * 0.5, L.counterH * 0.5, counterTopD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}