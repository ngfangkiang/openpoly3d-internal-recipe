// Asset: ramen_yatai_food_cart | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Miniature Diorama: Wheeled Japanese Ramen Yatai Stall with Flared Tile Roof, Split Noren, Stools, Chochin Lanterns & Broth Cauldron

export const meta = {
    id: 'ramen_yatai_food_cart',
    name: 'Ramen Yatai Food Cart',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['food_stall', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['building', 'ramen', 'yatai', 'food_cart', 'feudal_japan', 'japanese', 'street_food', 'vinyl_chibi'],
    region: ['jp'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_cedar', options: ['crimson_cedar', 'indigo_cypress', 'matcha_bamboo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cartWidth: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.3, step: 0.15 },
        hasStoolsAndLanterns: { type: 'boolean', group: 'structure', default: true },
        hasSteamerAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Cedar Yatai',
            values: { colorway: 'crimson_cedar', accentColor: '', cartWidth: 2.8, hasStoolsAndLanterns: true, hasSteamerAndBanner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Alley Cart',
            values: { colorway: 'crimson_cedar', accentColor: '', cartWidth: 2.4, hasStoolsAndLanterns: false, hasSteamerAndBanner: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Festival Stall',
            values: { colorway: 'indigo_cypress', accentColor: '', cartWidth: 3.3, hasStoolsAndLanterns: true, hasSteamerAndBanner: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Lantern Yatai',
            values: { colorway: 'crimson_cedar', accentColor: '#FF9E2C', cartWidth: 2.95, hasStoolsAndLanterns: true, hasSteamerAndBanner: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Matcha Tea & Noodle Cart',
            values: { colorway: 'matcha_bamboo', accentColor: '#FF9E2C', cartWidth: 2.65, hasStoolsAndLanterns: true, hasSteamerAndBanner: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['japanese_lantern_post', 'ramen_bowl_hero', 'wooden_izakaya_stool', 'torii_shrine_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSubdividedSheet,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_cedar', 'indigo_cypress', 'matcha_bamboo'], 'crimson_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cartWidth = clamp(options.cartWidth, 2.4, 3.3, 2.8);
    const hasStoolsAndLanterns = options.hasStoolsAndLanterns !== undefined ? Boolean(options.hasStoolsAndLanterns) : true;
    const hasSteamerAndBanner = options.hasSteamerAndBanner !== undefined ? Boolean(options.hasSteamerAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cartWidth, hasStoolsAndLanterns, hasSteamerAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_cedar: {
            cedar: '#A67242', darkWood: '#5D3A21', roof: '#364152', cloth: '#C43844',
            clothTrim: '#FFF5E1', stone: '#767D87', bowl: '#2B323D', glow: '#FF9E2C'
        },
        indigo_cypress: {
            cedar: '#B48454', darkWood: '#4E3422', roof: '#2E3A4A', cloth: '#2B4E84',
            clothTrim: '#F6EEDB', stone: '#6D7682', bowl: '#7B2B33', glow: '#FFAF38'
        },
        matcha_bamboo: {
            cedar: '#B9925B', darkWood: '#563D25', roof: '#3B4A40', cloth: '#3D7A52',
            clothTrim: '#FFF6E3', stone: '#7C8078', bowl: '#3C352E', glow: '#FFB845'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (cartWidth + 1.25) * S,
        plinthH: 0.18 * S,
        plinthD: 2.75 * S,
        bodyW: cartWidth * S,
        bodyH: 0.86 * S,
        bodyD: 1.12 * S,
        rWheel: 0.34 * S,
        wheelThick: 0.11 * S,
        counterW: (cartWidth + 0.24) * S,
        counterH: 0.10 * S,
        counterD: 1.46 * S,
        postH: 1.18 * S,
        postSize: 0.11 * S,
        roofW: (cartWidth + 0.72) * S,
        roofD: 1.98 * S,
        pitchH: 0.78 * S,
        roofThick: 0.11 * S,
        roofSag: (roleProfile.roofSag || 0.12) * S,
        hasStoolsAndLanterns,
        hasSteamerAndBanner
    });

    const matStone = makeMat('mat_yatai_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matCedar = makeMat('mat_yatai_cedar', 'wood_natural', { color: pal.cedar, roughness: 0.72, metalness: 0.02 });
    const matDarkWood = makeMat('mat_yatai_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.02 });
    const matRoof = makeMat('mat_yatai_roof', 'primary_surface', { color: pal.roof, roughness: 0.42, metalness: 0.08, microKind: 'roof_tiles' });
    const matCloth = makeMat('mat_yatai_noren', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matBamboo = makeMat('mat_yatai_bamboo', 'secondary_trim', { color: '#C9A86A', roughness: 0.62, metalness: 0.02 });
    const matIron = makeMat('mat_yatai_iron', 'metal_hardware', { color: '#343A42', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_yatai_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matCeramic = makeMat('mat_yatai_ceramic', 'primary_surface', { color: pal.bowl, roughness: 0.18, metalness: 0.06 });
    const matBroth = makeMat('mat_yatai_broth', 'secondary_trim', { color: '#D98636', roughness: 0.14, metalness: 0.04 });
    const matSteam = makeMat('mat_yatai_steam', 'cloth_accent', { color: '#F6F2EA', roughness: 0.88, metalness: 0.0 });
    const matLanternGlow = makeMat('mat_yatai_lantern_glow', 'emissive_core', {
        color: '#FFF2D6', roughness: 0.16, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHearthGlow = makeMat('mat_yatai_hearth_glow', 'emissive_core', {
        color: '#FF6B2B', roughness: 0.24, metalness: 0.04,
        emissive: '#FF6B2B', emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: '#FF6B2B', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FF6B2B', nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_yatai_cedar) matByName.mat_yatai_cedar.color.set(p.cedar);
        if (matByName.mat_yatai_dark_wood) matByName.mat_yatai_dark_wood.color.set(p.darkWood);
        if (matByName.mat_yatai_roof) matByName.mat_yatai_roof.color.set(p.roof);
        if (matByName.mat_yatai_noren) matByName.mat_yatai_noren.color.set(p.cloth);
        if (matByName.mat_yatai_stone) matByName.mat_yatai_stone.color.set(p.stone);
        if (matByName.mat_yatai_ceramic) matByName.mat_yatai_ceramic.color.set(p.bowl);
        if (matByName.mat_yatai_lantern_glow) {
            setDayEmissive(matByName.mat_yatai_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_yatai_lantern_glow, g, 1.55);
        }
    });

    // 1. Cobblestone Diorama Plinth
    const plinth = markNamedPart(makeMesh('yatai_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const curbInset = makeMesh('yatai_plinth_top_slab', makeRoundedBox(L.plinthW - 0.14 * S, 0.04 * S, L.plinthD - 0.14 * S, 0.02 * S, 1, 2.5), matStone);
    curbInset.position.set(0, L.plinthH + 0.01 * S, 0);
    animGroup.add(curbInset);

    const floorY = L.plinthH + 0.025 * S;
    const cartZ = -0.18 * S;
    const chassisBotY = floorY + 0.22 * S;

    // 2. Cart Undercarriage, Spoked Wheels & Support Legs
    const chassisRail = markNamedPart(makeMesh('yatai_chassis_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.10 * S, 0.12 * S, L.bodyD + 0.06 * S, 0.025 * S, 2, 2.5)), matDarkWood));
    chassisRail.position.set(0, chassisBotY + 0.05 * S, cartZ);
    animGroup.add(chassisRail);

    const wheelY = floorY + L.rWheel - 0.015 * S;
    const wheelZ = cartZ - 0.08 * S;
    const wheelRimGeo = makeLatheProfile([
        [L.rWheel - 0.065 * S, -L.wheelThick * 0.48],
        [L.rWheel, -L.wheelThick * 0.44],
        [L.rWheel, L.wheelThick * 0.44],
        [L.rWheel - 0.065 * S, L.wheelThick * 0.48],
        [L.rWheel - 0.065 * S, -L.wheelThick * 0.48]
    ], 24);
    const wheelTireGeo = makeLatheProfile([
        [L.rWheel - 0.014 * S, -L.wheelThick * 0.50],
        [L.rWheel + 0.014 * S, -L.wheelThick * 0.46],
        [L.rWheel + 0.014 * S, L.wheelThick * 0.46],
        [L.rWheel - 0.014 * S, L.wheelThick * 0.50],
        [L.rWheel - 0.014 * S, -L.wheelThick * 0.50]
    ], 24);
    const wheelHubGeo = makeLatheProfile([
        [0, -0.075 * S], [0.085 * S, -0.075 * S], [0.095 * S, -0.04 * S],
        [0.095 * S, 0.04 * S], [0.085 * S, 0.075 * S], [0, 0.075 * S]
    ], 16);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wx = sgn * (L.bodyW * 0.5 + 0.11 * S);
        const wRim = markNamedPart(makeMesh(`cart_wheel_${tag}`, wheelRimGeo, matDarkWood));
        wRim.position.set(wx, wheelY, wheelZ);
        wRim.rotation.z = Math.PI * 0.5;
        const wTire = makeMesh(`cart_tire_${tag}`, wheelTireGeo, matIron);
        wTire.position.set(wx, wheelY, wheelZ);
        wTire.rotation.z = Math.PI * 0.5;
        const wHub = makeMesh(`cart_hub_${tag}`, wheelHubGeo, matBrass);
        wHub.position.set(wx, wheelY, wheelZ);
        wHub.rotation.z = Math.PI * 0.5;
        animGroup.add(wRim, wTire, wHub);

        for (let k = 0; k < 6; k++) {
            const ang = (k / 6) * Math.PI * 2;
            const sy = wheelY + Math.sin(ang) * (L.rWheel - 0.045 * S);
            const sz = wheelZ + Math.cos(ang) * (L.rWheel - 0.045 * S);
            makeStrutBetween(`wheel_spoke_${tag}_${k + 1}`, [wx, wheelY, wheelZ], [wx, sy, sz], 0.022 * S, matCedar, { parent: animGroup, embed: 0.015 * S });
        }
    }
    makeStrutBetween('cart_axle_shaft', [-(L.bodyW * 0.5 + 0.11 * S), wheelY, wheelZ], [L.bodyW * 0.5 + 0.11 * S, wheelY, wheelZ], 0.036 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    wheelRimGeo.dispose(); wheelTireGeo.dispose(); wheelHubGeo.dispose();

    // Front support legs & rear pull handles (clamped cleanly inside plinth)
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.28 * S, 0.10 * S, 0.02 * S, 1, 2.5));
    const footShoeGeo = makeRoundedBox(0.13 * S, 0.06 * S, 0.13 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const lx = sgn * (L.bodyW * 0.42);
        const lz = cartZ + L.bodyD * 0.40;
        const leg = makeMesh(`cart_front_leg_${sgn > 0 ? 'l' : 'r'}`, legGeo, matDarkWood);
        leg.position.set(lx, floorY + 0.12 * S, lz);
        const shoe = makeMesh(`cart_front_shoe_${sgn > 0 ? 'l' : 'r'}`, footShoeGeo, matIron);
        shoe.position.set(lx, floorY + 0.02 * S, lz);
        animGroup.add(leg, shoe);
    }
    legGeo.dispose(); footShoeGeo.dispose();

    const handleZStart = cartZ - L.bodyD * 0.46;
    const handleZEnd = Math.max(-(L.plinthD * 0.5 - 0.14 * S), cartZ - L.bodyD * 0.5 - 0.42 * S);
    for (const sgn of [-1, 1]) {
        const hx = sgn * (L.bodyW * 0.34);
        makeStrutBetween(`cart_pull_handle_${sgn > 0 ? 'l' : 'r'}`, [hx, chassisBotY + 0.08 * S, handleZStart], [hx, chassisBotY + 0.24 * S, handleZEnd], 0.028 * S, matDarkWood, { parent: animGroup, embed: 0.025 * S });
    }
    makeStrutBetween('cart_pull_crossbar', [-L.bodyW * 0.34, chassisBotY + 0.24 * S, handleZEnd + 0.03 * S], [L.bodyW * 0.34, chassisBotY + 0.24 * S, handleZEnd + 0.03 * S], 0.024 * S, matBamboo, { parent: animGroup, embed: 0.02 * S });

    // 3. Lower Yatai Cabinet, Recessed Panels & Serving Counter
    const bodyBaseY = chassisBotY + 0.08 * S;
    const lowerBody = markNamedPart(makeMesh('yatai_lower_body', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.04 * S, 2, 2.45, 0.97), matCedar));
    lowerBody.position.set(0, bodyBaseY + L.bodyH * 0.5, cartZ);
    animGroup.add(lowerBody);

    const apronW = (L.bodyW - 0.26 * S) * 0.48;
    const apronGeo = makeRecessedPanel(apronW, L.bodyH * 0.74, 0.10 * S, 0.06 * S, 0.05 * S, 0.012 * S);
    for (const sgn of [-1, 1]) {
        const frontPanel = makeMesh(`yatai_front_panel_${sgn > 0 ? 'l' : 'r'}`, apronGeo, matDarkWood);
        frontPanel.position.set(sgn * (apronW * 0.5 + 0.04 * S), bodyBaseY + L.bodyH * 0.5, cartZ + L.bodyD * 0.5 + 0.015 * S);
        const backPanel = makeMesh(`yatai_back_panel_${sgn > 0 ? 'l' : 'r'}`, apronGeo, matDarkWood);
        backPanel.position.set(sgn * (apronW * 0.5 + 0.04 * S), bodyBaseY + L.bodyH * 0.5, cartZ - L.bodyD * 0.5 - 0.015 * S);
        backPanel.rotation.y = Math.PI;
        animGroup.add(frontPanel, backPanel);
    }
    apronGeo.dispose();

    const counterY = bodyBaseY + L.bodyH + L.counterH * 0.5 - 0.015 * S;
    const counterZ = cartZ + 0.14 * S;
    const counterTop = markNamedPart(makeMesh('yatai_counter_top', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW, L.counterH, L.counterD, 0.03 * S, 2, 2.45)), matCedar));
    counterTop.position.set(0, counterY, counterZ);
    animGroup.add(counterTop);
    const counterSurfaceY = counterY + L.counterH * 0.5;

    // Counter support brackets under front overhang
    for (const bx of [-L.bodyW * 0.36, 0, L.bodyW * 0.36]) {
        makeStrutBetween(`counter_corbel_${bx === 0 ? 'c' : (bx > 0 ? 'l' : 'r')}`, [bx, counterY - 0.22 * S, cartZ + L.bodyD * 0.48], [bx, counterY - 0.03 * S, counterZ + L.counterD * 0.42], 0.028 * S, matDarkWood, { parent: animGroup, embed: 0.025 * S });
    }

    // 4. Timber Corner Posts, Back Prep Wall, Chimney Vent & Menu Board
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, L.postH + 0.06 * S, L.postSize, 0.02 * S, 1, 2.55));
    const postBaseY = counterSurfaceY - 0.03 * S;
    const eaveY = counterSurfaceY + L.postH;
    const postX = L.bodyW * 0.47;
    const postFrontZ = cartZ + L.bodyD * 0.46;
    const postBackZ = cartZ - L.bodyD * 0.46;
    for (const sx of [-1, 1]) {
        for (const [sz, zPos, zTag] of [[1, postFrontZ, 'f'], [-1, postBackZ, 'b']]) {
            const p = makeMesh(`yatai_post_${sx > 0 ? 'l' : 'r'}_${zTag}`, postGeo, matDarkWood);
            p.position.set(sx * postX, postBaseY + L.postH * 0.5, zPos);
            animGroup.add(p);
            if (sz > 0) {
                makeStrutBetween(`eave_brace_${sx > 0 ? 'l' : 'r'}`, [sx * postX, eaveY - 0.32 * S, zPos], [sx * (postX - 0.28 * S), eaveY - 0.04 * S, zPos], 0.026 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
            }
        }
    }
    postGeo.dispose();

    // Upper tie beams & back wooden slat screen (rich back_34 detail)
    const frontLintel = makeMesh('yatai_front_lintel', makeRoundedBox(L.bodyW + 0.16 * S, 0.11 * S, 0.12 * S, 0.02 * S, 1, 2.5), matDarkWood);
    frontLintel.position.set(0, eaveY - 0.04 * S, postFrontZ);
    const backLintel = makeMesh('yatai_back_lintel', makeRoundedBox(L.bodyW + 0.16 * S, 0.11 * S, 0.12 * S, 0.02 * S, 1, 2.5), matDarkWood);
    backLintel.position.set(0, eaveY - 0.04 * S, postBackZ);
    animGroup.add(frontLintel, backLintel);

    const backWallH = L.postH * 0.56;
    const backScreen = markNamedPart(makeMesh('yatai_back_screen', makeRecessedPanel(L.bodyW - 0.16 * S, backWallH, 0.08 * S, 0.07 * S, 0.035 * S, 0.012 * S), matCedar));
    backScreen.position.set(0, counterSurfaceY + backWallH * 0.5 - 0.01 * S, postBackZ);
    animGroup.add(backScreen);

    const backShelf = makeMesh('yatai_back_prep_shelf', makeRoundedBox(L.bodyW * 0.62, 0.05 * S, 0.24 * S, 0.015 * S, 1, 2.5), matCedar);
    backShelf.position.set(0.18 * S, counterSurfaceY + backWallH * 0.52, postBackZ + 0.14 * S);
    animGroup.add(backShelf);

    // Asymmetric rear-right iron exhaust chimney (breaks silhouette symmetrically)
    const flueX = -postX + 0.28 * S;
    const flueZ = postBackZ - 0.02 * S;
    const flueH = L.postH + L.pitchH + 0.28 * S;
    const fluePipe = markNamedPart(makeMesh('yatai_exhaust_flue', makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.068 * S, flueH * 0.72], [0.062 * S, flueH], [0, flueH]
    ], 14), matIron));
    fluePipe.position.set(flueX, counterSurfaceY - 0.02 * S, flueZ);
    const flueCap = makeMesh('yatai_flue_cap', makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.11 * S, 0.04 * S], [0.02 * S, 0.09 * S], [0, 0.09 * S]
    ], 14), matIron);
    flueCap.position.set(flueX, counterSurfaceY + flueH + 0.04 * S, flueZ);
    makeStrutBetween('flue_cap_strut_l', [flueX - 0.045 * S, counterSurfaceY + flueH - 0.02 * S, flueZ], [flueX - 0.06 * S, counterSurfaceY + flueH + 0.05 * S, flueZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.01 * S });
    makeStrutBetween('flue_cap_strut_r', [flueX + 0.045 * S, counterSurfaceY + flueH - 0.02 * S, flueZ], [flueX + 0.06 * S, counterSurfaceY + flueH + 0.05 * S, flueZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.01 * S });
    animGroup.add(fluePipe, flueCap);

    // 5. Sweeping East Asian Flared Tile Roof (ridgeAxis: 'x') + Gables + Ornate Ridge
    const roofBaseY = eaveY - 0.03 * S;
    const roofZ = cartZ + 0.05 * S;
    const roofMesh = markNamedPart(makeMesh('yatai_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, roofZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('yatai_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.14 * S, 0.14 * S, 0.16 * S, 0.03 * S, 2, 2.5)), matDarkWood);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.04 * S, roofZ);
    animGroup.add(ridgeBeam);

    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.24 * S, 0.22 * S, 0.03 * S, 2, 2.45));
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`yatai_onigawara_${sgn > 0 ? 'l' : 'r'}`, endCapGeo, matRoof);
        cap.position.set(sgn * (L.roofW * 0.5 + 0.06 * S), roofBaseY + L.pitchH + 0.08 * S, roofZ);
        cap.rotation.z = -sgn * 0.16;
        animGroup.add(cap);
    }
    endCapGeo.dispose();

    const gHalfD = L.bodyD * 0.48;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.bodyW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.12 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.015 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`yatai_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCedar);
        g.position.set(sgn * (L.bodyW * 0.45), roofBaseY, roofZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Civilization Motif Medallion on Front Gable Lintel
    const wadangMat = makeCanvasDecal('mat_yatai_wadang', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: pal.darkWood, primaryColor: '#E6B84C', accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16, clipCircle: true });
    const crestPlaque = makeMesh('yatai_eave_plaque', makeLatheProfile([[0, -0.025 * S], [0.16 * S, -0.025 * S], [0.16 * S, 0.025 * S], [0, 0.025 * S]], 18), matDarkWood);
    crestPlaque.position.set(0, roofBaseY + L.pitchH * 0.56, roofZ + L.roofD * 0.34);
    crestPlaque.rotation.x = Math.PI * 0.5 - 0.42;
    animGroup.add(crestPlaque);
    mountSurfaceDecal('yatai_eave_medallion', crestPlaque, wadangMat, [0.28 * S, 0.28 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup });

    // 6. Split Fabric Noren Curtain with Ramen Calligraphy Decal
    const norenRodZ = postFrontZ + 0.10 * S;
    const norenRodY = eaveY - 0.14 * S;
    makeStrutBetween('noren_bamboo_rod', [-L.bodyW * 0.49, norenRodY, norenRodZ], [L.bodyW * 0.49, norenRodY, norenRodZ], 0.022 * S, matBamboo, { parent: animGroup, embed: 0.02 * S });

    const norenMatDecal = makeCanvasDecal('mat_yatai_noren_text', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.clothTrim;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.clothTrim;
        ctx2d.font = 'bold 124px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('拉麺', w * 0.5, h * 0.52, w * 0.62);
    }, { width: 512, height: 512, roughness: 0.80, metalness: 0.0 });

    const norenCount = 4;
    const norenSpan = L.bodyW * 0.84;
    const norenW = (norenSpan / norenCount) - 0.04 * S;
    const norenH = 0.46 * S;
    const norenGeo = makeSubdividedSheet(norenW, norenH, 0.018 * S, { segX: 6, segY: 8, curveZ: 0.03 * S, pleatAmp: 0.008 * S, pleatCount: 2, centered: false });
    for (let i = 0; i < norenCount; i++) {
        const nx = -norenSpan * 0.5 + (i + 0.5) * (norenSpan / norenCount);
        const panel = markNamedPart(makeMesh(`yatai_noren_${i + 1}`, norenGeo, matCloth));
        panel.position.set(nx, norenRodY + 0.01 * S, norenRodZ);
        panel.rotation.x = -0.05 + (rand() - 0.5) * 0.04;
        animGroup.add(panel);
        if (i === 1 || i === 2) {
            mountSurfaceDecal(`noren_crest_${i + 1}`, panel, norenMatDecal, [norenW * 0.72, norenW * 0.72], { face: '+z', offsetUV: [0, -0.02 * S], surfaceOffset: 0.006 * S, parent: animGroup });
        }
    }
    norenGeo.dispose();

    // 7. Countertop Ramen Bowls, Chopsticks & Wooden Menu Sign
    const rBowl = 0.13 * S;
    const bowlGeo = makeLatheProfile([
        [0, 0], [rBowl * 0.52, 0], [rBowl * 0.56, 0.02 * S],
        [rBowl * 0.92, 0.08 * S], [rBowl, 0.12 * S], [rBowl * 0.90, 0.12 * S],
        [rBowl * 0.74, 0.05 * S], [0, 0.04 * S]
    ], 18);
    const brothGeo = makeLatheProfile([[0, 0], [rBowl * 0.86, 0], [rBowl * 0.86, 0.015 * S], [0, 0.015 * S]], 16);
    const eggGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.15, scaleY: 0.65, scaleZ: 0.9 });

    for (const [bi, bx, bz] of [[1, 0.42 * S, counterZ + 0.34 * S], [2, -0.18 * S, counterZ + 0.36 * S]]) {
        const bowl = markNamedPart(makeMesh(`ramen_bowl_${bi}`, bowlGeo, matCeramic));
        bowl.position.set(bx, counterSurfaceY - 0.005 * S, bz);
        const broth = makeMesh(`ramen_broth_${bi}`, brothGeo, matBroth);
        broth.position.set(bx, counterSurfaceY + 0.078 * S, bz);
        const egg = makeMesh(`ramen_egg_${bi}`, eggGeo, matSteam);
        egg.position.set(bx + 0.03 * S, counterSurfaceY + 0.095 * S, bz + 0.02 * S);
        animGroup.add(bowl, broth, egg);
        makeStrutBetween(`chopstick_${bi}_a`, [bx - 0.11 * S, counterSurfaceY + 0.122 * S, bz + 0.04 * S], [bx + 0.12 * S, counterSurfaceY + 0.122 * S, bz + 0.07 * S], 0.007 * S, matBamboo, { parent: animGroup, embed: 0.005 * S });
        makeStrutBetween(`chopstick_${bi}_b`, [bx - 0.11 * S, counterSurfaceY + 0.122 * S, bz + 0.06 * S], [bx + 0.12 * S, counterSurfaceY + 0.122 * S, bz + 0.095 * S], 0.007 * S, matBamboo, { parent: animGroup, embed: 0.005 * S });
    }
    bowlGeo.dispose(); brothGeo.dispose(); eggGeo.dispose();

    const menuDecalMat = makeCanvasDecal('mat_yatai_menu', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E8D5B5';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.darkWood;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#2B1F16';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RAMEN', w * 0.5, 92, w * 0.8);
        ctx2d.fillStyle = pal.cloth;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('SHOYU  800', w * 0.5, 178, w * 0.82);
        ctx2d.fillText('MISO   850', w * 0.5, 244, w * 0.82);
        ctx2d.fillText('TONKOTSU 900', w * 0.5, 310, w * 0.82);
    }, { width: 512, height: 384, roughness: 0.72, metalness: 0.02, transparent: false });

    const menuBoard = markNamedPart(makeMesh('yatai_menu_board', makeRoundedBox(0.56 * S, 0.40 * S, 0.045 * S, 0.012 * S, 1, 2.5), matDarkWood));
    menuBoard.position.set(0.35 * S, counterSurfaceY + backWallH * 0.65, postBackZ + 0.06 * S);
    animGroup.add(menuBoard);
    mountSurfaceDecal('yatai_menu_face', menuBoard, menuDecalMat, [0.48 * S, 0.34 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    // 8. Structure Knob 1: Counter Stools, Hanging Chochin Lanterns & Corner Lantern Post
    if (L.hasStoolsAndLanterns) {
        const stoolH = 0.52 * S;
        const stoolZ = Math.min(L.plinthD * 0.5 - 0.28 * S, counterZ + L.counterD * 0.5 + 0.32 * S);
        const seatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.065 * S, 0.32 * S, 0.02 * S, 2, 2.45));
        const stoolXs = [-L.bodyW * 0.30, 0.02 * S, L.bodyW * 0.32];
        for (let si = 0; si < stoolXs.length; si++) {
            const sx = stoolXs[si];
            const yawJitter = (rand() - 0.5) * 0.14;
            const seat = markNamedPart(makeMesh(`yatai_stool_${si + 1}`, seatGeo, matCedar));
            seat.position.set(sx, floorY + stoolH, stoolZ);
            seat.rotation.y = yawJitter;
            animGroup.add(seat);
            for (const lx of [-1, 1]) {
                for (const lz of [-1, 1]) {
                    const topPt = [sx + lx * 0.12 * S, floorY + stoolH - 0.02 * S, stoolZ + lz * 0.10 * S];
                    const botPt = [sx + lx * 0.15 * S, floorY - 0.01 * S, stoolZ + lz * 0.13 * S];
                    makeStrutBetween(`stool_${si + 1}_leg_${lx > 0 ? 'l' : 'r'}_${lz > 0 ? 'f' : 'b'}`, topPt, botPt, 0.022 * S, matDarkWood, { parent: animGroup, embed: 0.015 * S });
                }
            }
            makeStrutBetween(`stool_${si + 1}_rung_f`, [sx - 0.135 * S, floorY + 0.16 * S, stoolZ + 0.115 * S], [sx + 0.135 * S, floorY + 0.16 * S, stoolZ + 0.115 * S], 0.016 * S, matDarkWood, { parent: animGroup, embed: 0.015 * S });
            makeStrutBetween(`stool_${si + 1}_rung_b`, [sx - 0.135 * S, floorY + 0.16 * S, stoolZ - 0.115 * S], [sx + 0.135 * S, floorY + 0.16 * S, stoolZ - 0.115 * S], 0.016 * S, matDarkWood, { parent: animGroup, embed: 0.015 * S });
        }
        seatGeo.dispose();

        // Twin Hanging Paper Chochin Lanterns
        const rLantern = 0.145 * S;
        const lanternGeo = makeLatheProfile([
            [0, -0.18 * S], [rLantern * 0.52, -0.18 * S], [rLantern * 0.88, -0.12 * S],
            [rLantern, -0.04 * S], [rLantern * 0.94, 0], [rLantern, 0.04 * S],
            [rLantern * 0.88, 0.12 * S], [rLantern * 0.52, 0.18 * S], [0, 0.18 * S]
        ], 18);
        const capGeo = makeLatheProfile([[0, -0.022 * S], [rLantern * 0.58, -0.022 * S], [rLantern * 0.58, 0.022 * S], [0, 0.022 * S]], 16);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * (L.bodyW * 0.48 + 0.10 * S);
            const lz = postFrontZ + 0.24 * S;
            const ly = eaveY - 0.34 * S;
            makeStrutBetween(`lantern_hook_${tag}`, [sgn * postX, eaveY - 0.06 * S, postFrontZ], [lx, eaveY - 0.06 * S, lz], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`lantern_cord_${tag}`, [lx, eaveY - 0.06 * S, lz], [lx, ly + 0.18 * S, lz], 0.010 * S, matIron, { parent: animGroup, embed: 0.015 * S });
            const body = markNamedPart(makeMesh(`chochin_lantern_${tag}`, lanternGeo, matLanternGlow, false));
            body.position.set(lx, ly, lz);
            const capTop = makeMesh(`chochin_cap_top_${tag}`, capGeo, matDarkWood);
            capTop.position.set(lx, ly + 0.185 * S, lz);
            const capBot = makeMesh(`chochin_cap_bot_${tag}`, capGeo, matDarkWood);
            capBot.position.set(lx, ly - 0.185 * S, lz);
            animGroup.add(body, capTop, capBot);
        }
        lanternGeo.dispose(); capGeo.dispose();

        // Asymmetric Front-Left Wooden Lantern Signpost (clamped strictly inside plinth)
        const postStandX = Math.min(L.plinthW * 0.5 - 0.24 * S, L.bodyW * 0.5 + 0.42 * S);
        const postStandZ = Math.min(L.plinthD * 0.5 - 0.28 * S, counterZ + L.counterD * 0.5 + 0.10 * S);
        const standH = 1.48 * S;
        const standBase = makeMesh('lantern_post_base', makeRoundedBox(0.28 * S, 0.12 * S, 0.28 * S, 0.025 * S, 1, 2.5), matStone);
        standBase.position.set(postStandX, floorY + 0.045 * S, postStandZ);
        const standShaft = markNamedPart(makeMesh('lantern_post_mast', makeRoundedBox(0.09 * S, standH, 0.09 * S, 0.018 * S, 1, 2.5), matDarkWood));
        standShaft.position.set(postStandX, floorY + standH * 0.5 + 0.04 * S, postStandZ);
        const lampBox = makeMesh('lantern_post_glow', makeRoundedBox(0.22 * S, 0.28 * S, 0.22 * S, 0.025 * S, 1, 2.4), matLanternGlow, false);
        lampBox.position.set(postStandX, floorY + standH + 0.14 * S, postStandZ);
        const lampRoof = makeMesh('lantern_post_cap', makeFlaredRoof(0.40 * S, 0.16 * S, 0.40 * S, 0.04 * S, 0.03 * S, { ridgeAxis: 'x' }), matRoof);
        lampRoof.position.set(postStandX, floorY + standH + 0.27 * S, postStandZ);
        animGroup.add(standBase, standShaft, lampBox, lampRoof);
    }

    // 9. Structure Knob 2: Steaming Broth Cauldron, Side Nobori Banner & Sake Barrel
    if (L.hasSteamerAndBanner) {
        const potX = -L.bodyW * 0.30;
        const potZ = counterZ - 0.14 * S;
        const cauldronGeo = makeLatheProfile([
            [0, 0], [0.18 * S, 0], [0.22 * S, 0.09 * S],
            [0.21 * S, 0.20 * S], [0.24 * S, 0.23 * S], [0.20 * S, 0.23 * S],
            [0.18 * S, 0.08 * S], [0, 0.06 * S]
        ], 20);
        const cauldron = markNamedPart(makeMesh('yatai_broth_cauldron', cauldronGeo, matIron));
        cauldron.position.set(potX, counterSurfaceY - 0.01 * S, potZ);
        const hearthRing = makeMesh('yatai_hearth_coals', makeLatheProfile([[0, 0], [0.19 * S, 0], [0.19 * S, 0.04 * S], [0, 0.04 * S]], 16), matHearthGlow, false);
        hearthRing.position.set(potX, counterSurfaceY + 0.01 * S, potZ);
        const potBroth = makeMesh('cauldron_broth_top', makeLatheProfile([[0, 0], [0.19 * S, 0], [0.19 * S, 0.02 * S], [0, 0.02 * S]], 16), matBroth);
        potBroth.position.set(potX, counterSurfaceY + 0.18 * S, potZ);
        const potLid = makeMesh('cauldron_wood_lid', makeRoundedBox(0.24 * S, 0.035 * S, 0.34 * S, 0.012 * S, 1, 2.5), matCedar);
        potLid.position.set(potX - 0.08 * S, counterSurfaceY + 0.24 * S, potZ);
        potLid.rotation.z = 0.22;
        animGroup.add(cauldron, hearthRing, potBroth, potLid);
        cauldronGeo.dispose();

        // Stylized vinyl steam puffs rising from broth pot
        for (const [pi, px, py, pz, pr] of [
            [1, potX + 0.06 * S, counterSurfaceY + 0.34 * S, potZ + 0.02 * S, 0.075 * S],
            [2, potX + 0.10 * S, counterSurfaceY + 0.48 * S, potZ - 0.02 * S, 0.095 * S],
            [3, potX + 0.05 * S, counterSurfaceY + 0.64 * S, potZ + 0.01 * S, 0.065 * S]
        ]) {
            const puff = makeMesh(`cauldron_steam_${pi}`, makeSmoothBlob(pr, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.1, scaleY: 0.9, scaleZ: 1.05 }), matSteam, false);
            puff.position.set(px, py, pz);
            puff.userData.allowFloat = true;
            animGroup.add(puff);
        }

        // Asymmetric Right-Side Nobori Ramen Banner Flag (clamped strictly inside plinth)
        const flagX = Math.max(-(L.plinthW * 0.5 - 0.20 * S), -(L.bodyW * 0.5 + 0.38 * S));
        const flagZ = cartZ + 0.16 * S;
        const poleH = 2.38 * S;
        const flagBase = makeMesh('nobori_stand_base', makeRoundedBox(0.24 * S, 0.10 * S, 0.24 * S, 0.02 * S, 1, 2.5), matStone);
        flagBase.position.set(flagX, floorY + 0.04 * S, flagZ);
        animGroup.add(flagBase);
        makeStrutBetween('nobori_pole_v', [flagX, floorY + 0.04 * S, flagZ], [flagX, floorY + poleH, flagZ], 0.022 * S, matBamboo, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('nobori_pole_h', [flagX, floorY + poleH - 0.04 * S, flagZ], [flagX, floorY + poleH - 0.04 * S, flagZ + 0.52 * S], 0.018 * S, matBamboo, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween('nobori_brace_cart', [flagX, floorY + 0.85 * S, flagZ], [-L.bodyW * 0.48, floorY + 0.85 * S, flagZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const bannerW = 0.48 * S;
        const bannerH = 1.28 * S;
        const bannerGeo = makeSubdividedSheet(bannerW, bannerH, 0.016 * S, { segX: 6, segY: 10, curveZ: 0.03 * S, pleatAmp: 0.012 * S, pleatCount: 2, centered: false });
        const bannerMesh = markNamedPart(makeMesh('yatai_nobori_flag', bannerGeo, matCloth));
        bannerMesh.position.set(flagX, floorY + poleH - 0.05 * S, flagZ + bannerW * 0.5 + 0.02 * S);
        bannerMesh.rotation.y = -Math.PI * 0.5;
        animGroup.add(bannerMesh);
        bannerGeo.dispose();

        const bannerDecalMat = makeCanvasDecal('mat_yatai_banner_text', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = pal.clothTrim;
            ctx2d.font = 'bold 126px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('ラ', w * 0.5, h * 0.22, w * 0.72);
            ctx2d.fillText('ー', w * 0.5, h * 0.42, w * 0.72);
            ctx2d.fillText('メ', w * 0.5, h * 0.62, w * 0.72);
            ctx2d.fillText('ン', w * 0.5, h * 0.82, w * 0.72);
        }, { width: 256, height: 512, roughness: 0.82, metalness: 0.0 });
        mountSurfaceDecal('nobori_flag_face', bannerMesh, bannerDecalMat, [bannerW * 0.78, bannerH * 0.84], { face: '+z', offsetUV: [0, 0], surfaceOffset: 0.006 * S, parent: animGroup });

        // Rear-Left Sake Barrel (adds asymmetric back_34 storytelling, clamped inside plinth)
        const rBarrel = 0.21 * S;
        const barrelH = 0.44 * S;
        const barrelX = Math.min(L.plinthW * 0.5 - rBarrel - 0.08 * S, L.bodyW * 0.5 + 0.32 * S);
        const barrelZ = Math.max(-(L.plinthD * 0.5 - rBarrel - 0.08 * S), cartZ - L.bodyD * 0.36);
        const barrelGeo = makeLatheProfile([
            [0, 0], [rBarrel * 0.88, 0], [rBarrel, barrelH * 0.25],
            [rBarrel * 1.03, barrelH * 0.5], [rBarrel, barrelH * 0.75],
            [rBarrel * 0.88, barrelH], [0, barrelH]
        ], 18);
        const barrel = markNamedPart(makeMesh('yatai_sake_barrel', barrelGeo, matBamboo));
        barrel.position.set(barrelX, floorY - 0.01 * S, barrelZ);
        animGroup.add(barrel);
        barrelGeo.dispose();

        const barrelCrestMat = makeCanvasDecal('mat_sake_barrel_crest', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: '#F2E5C9', primaryColor: pal.cloth, accentColor: pal.darkWood });
        }, { width: 256, height: 256, roughness: 0.65, metalness: 0.02, clipCircle: true });
        mountSurfaceDecal('sake_barrel_lid_crest', barrel, barrelCrestMat, [rBarrel * 1.48, rBarrel * 1.48], { face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, floorY, L.plinthD * 0.5 - 0.14 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.14 * S, roofZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('counter_slot_1', animGroup, [0.05 * S, counterSurfaceY, counterZ + 0.36 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('counter_slot_2', animGroup, [-0.58 * S, counterSurfaceY, counterZ + 0.36 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_yatai_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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