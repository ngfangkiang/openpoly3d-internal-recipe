// Asset: ramen_street_cart | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Japanese Yatai Ramen Street Cart — Vinyl-Chibi Miniature Diorama (Archetype #15)

export const meta = {
    id: 'ramen_street_cart',
    name: 'Ramen Street Cart',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['ramen', 'yatai', 'street_cart', 'food_stall', 'feudal_japan', 'lantern', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hinoki_crimson', options: ['hinoki_crimson', 'midnight_indigo', 'matcha_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cartWidth: { type: 'number', group: 'proportion', default: 2.3, min: 1.9, max: 2.7, step: 0.2 },
        hasStoolsAndLanterns: { type: 'boolean', group: 'structure', default: true },
        hasRoofSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hinoki Crimson Yatai', values: { colorway: 'hinoki_crimson', accentColor: '', cartWidth: 2.3, hasStoolsAndLanterns: true, hasRoofSign: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Alley Cart', values: { colorway: 'hinoki_crimson', accentColor: '', cartWidth: 1.9, hasStoolsAndLanterns: false, hasRoofSign: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Festival Stall', values: { colorway: 'matcha_gold', accentColor: '', cartWidth: 2.7, hasStoolsAndLanterns: true, hasRoofSign: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Lantern Yatai', values: { colorway: 'midnight_indigo', accentColor: '#FF9E2C', cartWidth: 2.3, hasStoolsAndLanterns: true, hasRoofSign: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Signboard Cart', values: { colorway: 'matcha_gold', accentColor: '#FF7A2F', cartWidth: 2.5, hasStoolsAndLanterns: false, hasRoofSign: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['japanese_ramen_bowl', 'paper_chochin_lantern', 'wooden_izakaya_stool', 'feudal_market_stall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hinoki_crimson', 'midnight_indigo', 'matcha_gold'], 'hinoki_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cartWidth = clamp(options.cartWidth, 1.9, 2.7, 2.3);
    const hasStoolsAndLanterns = options.hasStoolsAndLanterns !== undefined ? Boolean(options.hasStoolsAndLanterns) : true;
    const hasRoofSign = options.hasRoofSign !== undefined ? Boolean(options.hasRoofSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cartWidth, hasStoolsAndLanterns, hasRoofSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hinoki_crimson: {
            woodLight: '#C8925A', woodDark: '#6A4024', roof: '#34404E',
            noren: '#B8333A', ceramic: '#F4EDE1', broth: '#C97B2E',
            glow: '#FF9E2C', lantern: '#E8483C'
        },
        midnight_indigo: {
            woodLight: '#B48252', woodDark: '#4D301E', roof: '#263140',
            noren: '#274978', ceramic: '#E8EDF2', broth: '#D18232',
            glow: '#FFAE38', lantern: '#F26444'
        },
        matcha_gold: {
            woodLight: '#CFA068', woodDark: '#5E3D22', roof: '#2E4F3E',
            noren: '#3B6E4C', ceramic: '#F5F0E4', broth: '#C67E28',
            glow: '#FFBE42', lantern: '#E85D38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hinoki_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rWheel = 0.36 * S;
    const L = strictLayout({
        S,
        rWheel,
        tireW: 0.085 * S,
        chassisBotY: rWheel + 0.05 * S,
        bodyW: cartWidth * S,
        bodyH: 0.56 * S,
        bodyD: 1.08 * S,
        counterY: rWheel + 0.62 * S,
        counterW: (cartWidth + 0.28) * S,
        counterD: 1.38 * S,
        counterThick: 0.075 * S,
        counterFrontZ: 0.69 * S,
        eaveY: rWheel + 1.66 * S,
        roofW: (cartWidth + 0.72) * S,
        roofD: 1.98 * S,
        pitchH: 0.58 * S,
        roofThick: 0.10 * S,
        roofSag: Math.max(0.08, roleProfile.roofSag || 0.11) * S,
        postSize: 0.095 * S,
        wheelX: (cartWidth * 0.5 + 0.10) * S,
        wheelZ: 0.04 * S,
        rPot: 0.22 * S,
        rBowl: 0.105 * S,
        rLantern: 0.115 * S,
        rStool: 0.18 * S,
        rPipe: 0.055 * S,
        hasStoolsAndLanterns,
        hasRoofSign
    });

    const matWoodLight = makeMat('mat_cart_hinoki', 'wood_natural', { color: pal.woodLight, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle' });
    const matWoodDark = makeMat('mat_cart_cedar', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03, weathering: roleProfile.weatheringPreset || 'subtle' });
    const matRoof = makeMat('mat_cart_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.06, microKind: 'roof_tiles' });
    const matNoren = makeMat('mat_cart_noren', 'cloth_accent', { color: pal.noren, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_cart_iron', 'metal_hardware', { color: '#343A42', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_cart_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matCeramic = makeMat('mat_cart_ceramic', 'secondary_trim', { color: pal.ceramic, roughness: 0.14, metalness: 0.06 });
    const matBroth = makeMat('mat_cart_broth', 'organic_skin', { color: pal.broth, roughness: 0.16, metalness: 0.04 });
    const matGarnish = makeMat('mat_cart_garnish', 'primary_surface', { color: '#4E9A42', roughness: 0.44, metalness: 0.02 });
    const matPork = makeMat('mat_cart_pork', 'organic_skin', { color: '#C87E5E', roughness: 0.38, metalness: 0.02 });
    const matLanternGlow = makeMat('mat_cart_lantern_glow', 'emissive_core', {
        color: pal.lantern, roughness: 0.22, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBulbGlow = makeMat('mat_cart_bulb_glow', 'emissive_core', {
        color: '#FFF4D8', roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hinoki_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cart_hinoki) matByName.mat_cart_hinoki.color.set(p.woodLight);
        if (matByName.mat_cart_cedar) matByName.mat_cart_cedar.color.set(p.woodDark);
        if (matByName.mat_cart_roof) matByName.mat_cart_roof.color.set(p.roof);
        if (matByName.mat_cart_noren) matByName.mat_cart_noren.color.set(p.noren);
        if (matByName.mat_cart_ceramic) matByName.mat_cart_ceramic.color.set(p.ceramic);
        if (matByName.mat_cart_lantern_glow) {
            matByName.mat_cart_lantern_glow.color.set(p.lantern);
            setDayEmissive(matByName.mat_cart_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_cart_lantern_glow, g, 1.55);
        }
        if (matByName.mat_cart_bulb_glow) {
            setDayEmissive(matByName.mat_cart_bulb_glow, g, 0.18);
            setNightEmissive(matByName.mat_cart_bulb_glow, g, 1.75);
        }
    });

    // ---- 1. Chassis, Support Legs & Spoked Cart Wheels ----
    const bodyCenterY = L.chassisBotY + L.bodyH * 0.5;
    const bodyMesh = markNamedPart(makeMesh('cart_cabinet_body', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.035 * S, 2, 2.45, 0.96), matWoodLight));
    bodyMesh.position.set(0, bodyCenterY, 0);
    animGroup.add(bodyMesh);

    const chassisFrame = makeMesh('cart_chassis_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.08 * S, 0.09 * S, L.bodyD + 0.08 * S, 0.02 * S, 2, 2.5)), matWoodDark);
    chassisFrame.position.set(0, L.chassisBotY + 0.02 * S, 0);
    animGroup.add(chassisFrame);

    // Front recessed wood slat panel (+Z) & rear chef storage cabinet doors (-Z)
    const frontPanel = makeMesh('cart_front_panel', makeRecessedPanel(L.bodyW - 0.28 * S, L.bodyH - 0.16 * S, 0.09 * S, 0.06 * S, 0.045 * S, 0.012 * S), matWoodDark);
    frontPanel.position.set(0, bodyCenterY, L.bodyD * 0.5 + 0.01 * S);
    animGroup.add(frontPanel);

    const slatGeo = makeRoundedBox(0.055 * S, L.bodyH - 0.28 * S, 0.025 * S, 0.008 * S, 1, 2.5);
    const slatCount = Math.max(5, Math.round(cartWidth * 3));
    for (let i = 0; i < slatCount; i++) {
        const u = (i + 0.5) / slatCount - 0.5;
        const slat = makeMesh(`cart_front_slat_${i + 1}`, slatGeo, matWoodLight);
        slat.position.set(u * (L.bodyW - 0.44 * S), bodyCenterY, L.bodyD * 0.5 + 0.015 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const rearDoorGeo = makeRecessedPanel(L.bodyW * 0.40, L.bodyH - 0.18 * S, 0.07 * S, 0.045 * S, 0.035 * S, 0.01 * S, { face: '-z' });
    const pullGeo = makeRoundedBox(0.03 * S, 0.10 * S, 0.035 * S, 0.008 * S, 1, 2.5);
    for (const [idx, sx] of [-1, 1].entries()) {
        const door = makeMesh(`cart_rear_door_${idx + 1}`, rearDoorGeo, matWoodDark);
        door.position.set(sx * L.bodyW * 0.23, bodyCenterY, -(L.bodyD * 0.5 + 0.01 * S));
        const pull = makeMesh(`cart_rear_pull_${idx + 1}`, pullGeo, matBrass);
        pull.position.set(sx * L.bodyW * 0.08, bodyCenterY + 0.03 * S, -(L.bodyD * 0.5 + 0.055 * S));
        animGroup.add(door, pull);
    }
    rearDoorGeo.dispose();
    pullGeo.dispose();

    // Grounded support legs (4 corners inside wheel track, y = 0 to chassis)
    const legH = L.chassisBotY + 0.03 * S;
    const legGeo = makeRoundedBox(0.085 * S, legH, 0.085 * S, 0.015 * S, 1, 2.5);
    const shoeGeo = makeRoundedBox(0.105 * S, 0.055 * S, 0.105 * S, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const lx = sx * (L.bodyW * 0.42);
            const lz = sz * (L.bodyD * 0.40);
            const leg = makeMesh(`cart_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, legGeo, matWoodDark);
            leg.position.set(lx, legH * 0.5, lz);
            const shoe = makeMesh(`cart_leg_shoe_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matIron);
            shoe.position.set(lx, 0.028 * S, lz);
            animGroup.add(leg, shoe);
        }
    }
    legGeo.dispose();
    shoeGeo.dispose();

    // Axle + 2 Spoked Wooden Yatai Wheels touching y = 0
    makeStrutBetween('cart_main_axle', [-L.wheelX - 0.04 * S, L.rWheel, L.wheelZ], [L.wheelX + 0.04 * S, L.rWheel, L.wheelZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    const rimProfile = [
        [L.rWheel - 0.065 * S, -L.tireW * 0.46],
        [L.rWheel, -L.tireW * 0.42],
        [L.rWheel, L.tireW * 0.42],
        [L.rWheel - 0.065 * S, L.tireW * 0.46],
        [L.rWheel - 0.065 * S, -L.tireW * 0.46]
    ];
    const wheelRimGeo = makeLatheProfile(rimProfile, 24);
    const ironBandGeo = makeLatheProfile([
        [L.rWheel - 0.01 * S, -L.tireW * 0.44],
        [L.rWheel + 0.008 * S, -L.tireW * 0.40],
        [L.rWheel + 0.008 * S, L.tireW * 0.40],
        [L.rWheel - 0.01 * S, L.tireW * 0.44],
        [L.rWheel - 0.01 * S, -L.tireW * 0.44]
    ], 24);
    const hubGeo = makeLatheProfile([
        [0, -L.tireW * 0.65],
        [0.085 * S, -L.tireW * 0.60],
        [0.095 * S, 0],
        [0.085 * S, L.tireW * 0.60],
        [0.055 * S, L.tireW * 0.78],
        [0, L.tireW * 0.80]
    ], 16);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const wx = sx * L.wheelX;
        const rim = markNamedPart(makeMesh(`cart_wheel_rim_${sideTag}`, wheelRimGeo, matWoodDark));
        rim.position.set(wx, L.rWheel, L.wheelZ);
        rim.rotation.z = -Math.PI * 0.5;
        const band = makeMesh(`cart_wheel_band_${sideTag}`, ironBandGeo, matIron);
        band.position.set(wx, L.rWheel, L.wheelZ);
        band.rotation.z = -Math.PI * 0.5;
        const hub = makeMesh(`cart_wheel_hub_${sideTag}`, hubGeo, matBrass);
        hub.position.set(wx, L.rWheel, L.wheelZ);
        hub.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(rim, band, hub);

        for (let sp = 0; sp < 8; sp++) {
            const ang = (sp / 8) * Math.PI * 2;
            const sy = L.rWheel + Math.sin(ang) * (L.rWheel - 0.05 * S);
            const sz = L.wheelZ + Math.cos(ang) * (L.rWheel - 0.05 * S);
            makeStrutBetween(`cart_spoke_${sideTag}_${sp + 1}`, [wx, L.rWheel, L.wheelZ], [wx, sy, sz], 0.018 * S, matWoodLight, { parent: animGroup, embed: 0.02 * S });
        }
    }
    wheelRimGeo.dispose();
    ironBandGeo.dispose();
    hubGeo.dispose();

    // Hero Asymmetry #1: Twin Curved Push Handles on -X side
    for (const [hi, hz] of [-0.30 * S, 0.30 * S].entries()) {
        const handlePts = [
            [-L.bodyW * 0.45, L.chassisBotY + 0.14 * S, hz],
            [-L.bodyW * 0.5 - 0.24 * S, L.chassisBotY + 0.20 * S, hz],
            [-L.bodyW * 0.5 - 0.52 * S, L.chassisBotY + 0.34 * S, hz],
            [-L.bodyW * 0.5 - 0.72 * S, L.chassisBotY + 0.40 * S, hz]
        ];
        const shaft = markNamedPart(makeMesh(`cart_push_handle_${hi + 1}`, makeTaperedTube(handlePts, [0.032 * S, 0.03 * S, 0.026 * S, 0.024 * S], 12, 8), matWoodDark));
        animGroup.add(shaft);
    }
    makeStrutBetween('cart_push_crossbar', [-L.bodyW * 0.5 - 0.64 * S, L.chassisBotY + 0.38 * S, -0.32 * S], [-L.bodyW * 0.5 - 0.64 * S, L.chassisBotY + 0.38 * S, 0.32 * S], 0.022 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

    // ---- 2. Serving Counter, Cooking Well & Ramen Storytelling Props ----
    const counterMesh = markNamedPart(makeMesh('cart_counter_top', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW, L.counterThick, L.counterD, 0.025 * S, 2, 2.4)), matWoodLight));
    counterMesh.position.set(0, L.counterY, 0.08 * S);
    animGroup.add(counterMesh);

    const counterTopY = L.counterY + L.counterThick * 0.5;
    for (const sx of [-1, 1]) {
        const bx = sx * (L.bodyW * 0.36);
        makeStrutBetween(`counter_brace_${sx > 0 ? 'l' : 'r'}`, [bx, L.chassisBotY + 0.26 * S, L.bodyD * 0.48], [bx, L.counterY - 0.02 * S, L.counterFrontZ - 0.06 * S], 0.032 * S, matWoodDark, { parent: animGroup, embed: 0.025 * S });
    }

    // Recessed Iron Stove & Steaming Ramen Broth Cauldron
    const stoveX = -L.bodyW * 0.22;
    const stoveZ = -0.14 * S;
    const stoveBase = markNamedPart(makeMesh('cart_stove_base', makeRecessedPanel(0.56 * S, 0.07 * S, 0.54 * S, 0.06 * S, 0.04 * S, 0.012 * S, { upAxis: '+y' }), matIron));
    stoveBase.position.set(stoveX, counterTopY + 0.025 * S, stoveZ);
    animGroup.add(stoveBase);

    const potMesh = markNamedPart(makeMesh('cart_broth_pot', makeLatheProfile([
        [0, 0],
        [L.rPot * 0.88, 0.01 * S],
        [L.rPot, 0.08 * S],
        [L.rPot * 0.96, 0.22 * S],
        [L.rPot * 1.06, 0.25 * S],
        [L.rPot * 0.90, 0.25 * S],
        [L.rPot * 0.88, 0.19 * S],
        [0, 0.19 * S]
    ], 20), matIron));
    potMesh.position.set(stoveX, counterTopY + 0.04 * S, stoveZ);
    animGroup.add(potMesh);

    const brothSurface = makeMesh('cart_broth_surface', makeLatheProfile([
        [0, 0], [L.rPot * 0.87, 0], [L.rPot * 0.87, 0.018 * S], [0, 0.02 * S]
    ], 18), matBroth);
    brothSurface.position.set(stoveX, counterTopY + 0.23 * S, stoveZ);
    animGroup.add(brothSurface);

    makeStrutBetween('cart_broth_ladle', [stoveX - 0.05 * S, counterTopY + 0.22 * S, stoveZ], [stoveX + 0.24 * S, counterTopY + 0.42 * S, stoveZ - 0.12 * S], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

    // Bamboo Steamer (Seiro) Stack on right chef side (+X)
    const steamerX = L.bodyW * 0.26;
    const steamerZ = -0.16 * S;
    const steamerGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.165 * S, 0.085 * S], [0.155 * S, 0.09 * S],
        [0.165 * S, 0.175 * S], [0.15 * S, 0.185 * S], [0.162 * S, 0.23 * S],
        [0.09 * S, 0.25 * S], [0, 0.255 * S]
    ], 18);
    const steamer = markNamedPart(makeMesh('cart_bamboo_steamer', steamerGeo, matWoodLight));
    steamer.position.set(steamerX, counterTopY - 0.005 * S, steamerZ);
    animGroup.add(steamer);

    // 2 Served Ramen Bowls + Garnish + Chopstick Cup on Front Serving Counter (+Z)
    const bowlGeo = makeLatheProfile([
        [0, 0], [L.rBowl * 0.56, 0], [L.rBowl * 0.62, 0.022 * S],
        [L.rBowl * 0.96, 0.085 * S], [L.rBowl, 0.105 * S],
        [L.rBowl * 0.90, 0.105 * S], [L.rBowl * 0.82, 0.068 * S], [0, 0.066 * S]
    ], 18);
    const bowlSoupGeo = makeLatheProfile([
        [0, 0], [L.rBowl * 0.84, 0], [L.rBowl * 0.84, 0.012 * S], [0, 0.014 * S]
    ], 16);
    const chashuGeo = makeRoundedBox(0.055 * S, 0.012 * S, 0.048 * S, 0.005 * S, 1, 2.4);
    const scallionGeo = makeRoundedBox(0.032 * S, 0.014 * S, 0.032 * S, 0.006 * S, 1, 2.4);

    for (const [bi, bx] of [-0.42 * S, 0.26 * S].entries()) {
        const bz = L.counterFrontZ - 0.20 * S;
        const bowl = markNamedPart(makeMesh(`cart_ramen_bowl_${bi + 1}`, bowlGeo, matCeramic));
        bowl.position.set(bx, counterTopY - 0.004 * S, bz);
        const soup = makeMesh(`cart_ramen_soup_${bi + 1}`, bowlSoupGeo, matBroth);
        soup.position.set(bx, counterTopY + 0.070 * S, bz);
        const pork = makeMesh(`cart_ramen_chashu_${bi + 1}`, chashuGeo, matPork);
        pork.position.set(bx - 0.024 * S, counterTopY + 0.084 * S, bz - 0.01 * S);
        pork.rotation.y = (rand() - 0.5) * 0.4;
        const sc = makeMesh(`cart_ramen_scallion_${bi + 1}`, scallionGeo, matGarnish);
        sc.position.set(bx + 0.026 * S, counterTopY + 0.085 * S, bz + 0.014 * S);
        animGroup.add(bowl, soup, pork, sc);
        makeStrutBetween(`cart_chopstick_${bi + 1}`, [bx - 0.11 * S, counterTopY + 0.108 * S, bz + 0.055 * S], [bx + 0.11 * S, counterTopY + 0.108 * S, bz + 0.038 * S], 0.005 * S, matWoodDark, { parent: animGroup, embed: 0.005 * S });
    }
    bowlGeo.dispose();
    bowlSoupGeo.dispose();
    chashuGeo.dispose();
    scallionGeo.dispose();

    // Condiment Cruet & Chopstick Holder Cup
    const cupX = 0.62 * S, cupZ = L.counterFrontZ - 0.22 * S;
    const chopCup = makeMesh('cart_chopstick_cup', makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.048 * S, 0.11 * S], [0.038 * S, 0.11 * S], [0.035 * S, 0.04 * S], [0, 0.04 * S]
    ], 14), matWoodDark);
    chopCup.position.set(cupX, counterTopY - 0.004 * S, cupZ);
    const soyBottle = makeMesh('cart_soy_cruet', makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.038 * S, 0.055 * S], [0.018 * S, 0.10 * S], [0.024 * S, 0.12 * S], [0, 0.125 * S]
    ], 14), matCeramic);
    soyBottle.position.set(cupX + 0.11 * S, counterTopY - 0.004 * S, cupZ - 0.02 * S);
    animGroup.add(chopCup, soyBottle);

    // ---- 3. Corner Pillars, Flared East Asian Roof, Gables & Noren Curtains ----
    const pillarH = L.eaveY - counterTopY + 0.12 * S;
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, pillarH, L.postSize, 0.018 * S, 1, 2.55));
    const postX = L.bodyW * 0.46;
    const postZ = L.bodyD * 0.44;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pillar = makeMesh(`cart_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matWoodDark);
            pillar.position.set(sx * postX, counterTopY + pillarH * 0.5 - 0.04 * S, sz * postZ);
            animGroup.add(pillar);
        }
    }
    pillarGeo.dispose();

    // Upper Eave Beams & Diagonal Knee Braces
    const beamXGeo = makeRoundedBox(L.bodyW + 0.16 * S, 0.095 * S, 0.10 * S, 0.018 * S, 1, 2.5);
    const beamZGeo = makeRoundedBox(0.10 * S, 0.095 * S, L.bodyD + 0.16 * S, 0.018 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const bx = makeMesh(`cart_eave_beam_${sz > 0 ? 'f' : 'b'}`, beamXGeo, matWoodDark);
        bx.position.set(0, L.eaveY, sz * postZ);
        animGroup.add(bx);
    }
    for (const sx of [-1, 1]) {
        const bz = makeMesh(`cart_eave_side_beam_${sx > 0 ? 'l' : 'r'}`, beamZGeo, matWoodDark);
        bz.position.set(sx * postX, L.eaveY, 0);
        animGroup.add(bz);
        makeStrutBetween(`cart_eave_brace_${sx > 0 ? 'l' : 'r'}`, [sx * postX, L.eaveY - 0.30 * S, postZ], [sx * (postX - 0.28 * S), L.eaveY, postZ], 0.026 * S, matWoodDark, { parent: animGroup, embed: 0.02 * S });
    }
    beamXGeo.dispose();
    beamZGeo.dispose();

    // Under-Eave Warm Chef Work Light Bulb
    const lampShade = makeMesh('cart_work_lamp_shade', makeLatheProfile([
        [0, 0.09 * S], [0.03 * S, 0.09 * S], [0.11 * S, 0.02 * S], [0.12 * S, 0], [0.10 * S, 0], [0.02 * S, 0.07 * S], [0, 0.07 * S]
    ], 16), matIron);
    lampShade.position.set(0, L.eaveY - 0.18 * S, 0.06 * S);
    const lampBulb = makeMesh('cart_work_lamp_bulb', makeLatheProfile([
        [0, 0], [0.038 * S, 0.018 * S], [0.042 * S, 0.048 * S], [0.022 * S, 0.075 * S], [0, 0.08 * S]
    ], 14), matBulbGlow, false);
    lampBulb.position.set(0, L.eaveY - 0.20 * S, 0.06 * S);
    makeStrutBetween('cart_work_lamp_cord', [0, L.eaveY + 0.04 * S, 0.06 * S], [0, L.eaveY - 0.10 * S, 0.06 * S], 0.01 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    animGroup.add(lampShade, lampBulb);

    // Sweeping Flared Japanese Tile Roof (ridgeAxis: 'x' for +Z front eave)
    const roofBaseY = L.eaveY + 0.03 * S;
    const roofMesh = markNamedPart(makeMesh('cart_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('cart_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.13 * S, 0.15 * S, 0.025 * S, 2, 2.5)), matWoodDark);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.04 * S, 0);
    animGroup.add(ridgeBeam);

    // Decorative Upturned Ridge End Caps (Onigawara Finials)
    const finialGeo = makeBeveledExtrude([
        [-0.08 * S, 0], [0.08 * S, 0], [0.10 * S, 0.14 * S], [0.04 * S, 0.22 * S], [-0.04 * S, 0.22 * S], [-0.10 * S, 0.14 * S]
    ], 0.08 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.016 * S });
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`cart_ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sx * (L.roofW * 0.5 + 0.03 * S), roofBaseY + L.pitchH + 0.02 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    // Left & Right Gable Infills matching evalFlaredRoofY(..., 'x')
    const gHalfD = L.bodyD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(postX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.08 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.015 * S });
    for (const sx of [-1, 1]) {
        const g = makeMesh(`cart_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matWoodLight);
        g.position.set(sx * postX, roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Front Noren Split Curtains (+Z Eave) + 512px Civilization Motif Decals
    const norenRodZ = postZ + 0.09 * S;
    const norenRodY = L.eaveY - 0.06 * S;
    makeStrutBetween('cart_noren_rod', [-postX - 0.08 * S, norenRodY, norenRodZ], [postX + 0.08 * S, norenRodY, norenRodZ], 0.016 * S, matWoodLight, { parent: animGroup, embed: 0.02 * S });

    const norenCrestMat = makeCanvasDecal('mat_cart_noren_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.noren, primaryColor: '#FFF6E5', accentColor: '#E8B84C', transparentBg: true
        });
    }, { width: 512, height: 512, roughness: 0.82, metalness: 0.02 });

    const norenCount = 4;
    const norenSpanW = L.bodyW * 0.86;
    const panelW = (norenSpanW / norenCount) - 0.035 * S;
    const panelH = 0.36 * S;
    const norenGeo = makeSubdividedSheet(panelW, panelH, 0.014 * S, {
        segX: 5, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 1.02,
        curveZ: 0.022 * S, wrapCurvX: 0.25, pleatAmp: 0.006 * S, pleatCount: 2, centered: false
    });
    for (let ni = 0; ni < norenCount; ni++) {
        const nx = -norenSpanW * 0.5 + (ni + 0.5) * (norenSpanW / norenCount);
        const nMesh = markNamedPart(makeMesh(`cart_noren_${ni + 1}`, norenGeo, matNoren));
        nMesh.position.set(nx, norenRodY - 0.01 * S, norenRodZ);
        nMesh.rotation.x = -0.05 + (rand() - 0.5) * 0.04;
        animGroup.add(nMesh);
        if (ni === 1 || ni === 2) {
            mountSurfaceDecal(`cart_noren_crest_${ni + 1}`, nMesh, norenCrestMat, [panelW * 0.68, panelW * 0.68], {
                face: '+z', offsetUV: [0, -0.02 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
            });
        }
    }
    norenGeo.dispose();

    // Hero Asymmetry #2: Cast-Iron Stovepipe Chimney (+X rear corner)
    const pipeX = postX + 0.14 * S;
    const pipeZ = -postZ + 0.08 * S;
    const pipePts = [
        [postX - 0.05 * S, counterTopY + 0.18 * S, pipeZ],
        [pipeX, counterTopY + 0.28 * S, pipeZ],
        [pipeX, L.eaveY + L.pitchH + 0.22 * S, pipeZ]
    ];
    const chimneyPipe = markNamedPart(makeMesh('cart_stovepipe', makeTaperedTube(pipePts, [L.rPipe, L.rPipe * 0.96, L.rPipe * 0.92], 14, 10), matIron));
    const chimneyCap = makeMesh('cart_stovepipe_cap', makeLatheProfile([
        [0, 0.08 * S], [L.rPipe * 1.65, 0.01 * S], [L.rPipe * 1.55, 0], [0, 0.055 * S]
    ], 14), matIron);
    chimneyCap.position.set(pipeX, L.eaveY + L.pitchH + 0.24 * S, pipeZ);
    makeStrutBetween('cart_stovepipe_bracket', [postX, L.eaveY - 0.12 * S, pipeZ], [pipeX, L.eaveY - 0.12 * S, pipeZ], 0.018 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    animGroup.add(chimneyPipe, chimneyCap);

    // ---- 4. Optional Structure #1: Counter Stools, Chochin Lanterns & Hanging Menu ----
    if (L.hasStoolsAndLanterns) {
        const stoolH = 0.48 * S;
        const stoolSeatGeo = makeLatheProfile([
            [0, 0], [L.rStool * 0.94, 0], [L.rStool, 0.025 * S], [L.rStool * 0.98, 0.055 * S], [0, 0.058 * S]
        ], 18);
        const stoolZ = L.counterFrontZ + 0.34 * S;
        for (const [si, sx] of [-0.52 * S, 0.52 * S].entries()) {
            const seat = markNamedPart(makeMesh(`cart_stool_seat_${si + 1}`, stoolSeatGeo, matWoodLight));
            seat.position.set(sx, stoolH - 0.055 * S, stoolZ);
            animGroup.add(seat);
            for (let li = 0; li < 4; li++) {
                const ang = (li / 4) * Math.PI * 2 + Math.PI * 0.25;
                const tx = sx + Math.cos(ang) * L.rStool * 0.62;
                const tz = stoolZ + Math.sin(ang) * L.rStool * 0.62;
                const bx = sx + Math.cos(ang) * L.rStool * 0.96;
                const bz = stoolZ + Math.sin(ang) * L.rStool * 0.96;
                makeStrutBetween(`cart_stool_${si + 1}_leg_${li + 1}`, [bx, 0, bz], [tx, stoolH - 0.04 * S, tz], 0.02 * S, matWoodDark, { parent: animGroup, embedA: 0, embedB: 0.02 * S });
            }
            const ringPts = [];
            for (let rk = 0; rk <= 12; rk++) {
                const a = (rk / 12) * Math.PI * 2;
                ringPts.push([sx + Math.cos(a) * L.rStool * 0.78, 0.18 * S, stoolZ + Math.sin(a) * L.rStool * 0.78]);
            }
            const footRing = makeMesh(`cart_stool_ring_${si + 1}`, makeTaperedTube(ringPts, 0.012 * S, 16, 6, { closed: true }), matWoodDark);
            animGroup.add(footRing);
        }
        stoolSeatGeo.dispose();

        // Twin Hanging Chochin Paper Lanterns at Front Eave Corners
        const lanternGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0.005 * S], [L.rLantern * 0.88, 0.06 * S],
            [L.rLantern, 0.14 * S], [L.rLantern * 0.94, 0.22 * S],
            [0.058 * S, 0.28 * S], [0, 0.285 * S]
        ], 18);
        const capGeo = makeLatheProfile([
            [0, 0], [0.064 * S, 0], [0.064 * S, 0.028 * S], [0, 0.03 * S]
        ], 14);
        const lanternZ = L.roofD * 0.44;
        const lanternTopY = L.eaveY - 0.06 * S;
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const lx = sx * (L.bodyW * 0.5 + 0.14 * S);
            makeStrutBetween(`cart_lantern_cord_${tag}`, [lx, L.eaveY + 0.08 * S, lanternZ], [lx, lanternTopY - 0.04 * S, lanternZ], 0.01 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            const lBody = markNamedPart(makeMesh(`cart_chochin_lantern_${tag}`, lanternGeo, matLanternGlow, false));
            lBody.position.set(lx, lanternTopY - 0.32 * S, lanternZ);
            const capTop = makeMesh(`cart_lantern_cap_top_${tag}`, capGeo, matWoodDark);
            capTop.position.set(lx, lanternTopY - 0.05 * S, lanternZ);
            const capBot = makeMesh(`cart_lantern_cap_bot_${tag}`, capGeo, matWoodDark);
            capBot.position.set(lx, lanternTopY - 0.345 * S, lanternZ);
            animGroup.add(lBody, capTop, capBot);
        }
        lanternGeo.dispose();
        capGeo.dispose();

        // Asymmetric +X Hanging Specials Menu Board
        const menuX = postX + 0.24 * S;
        const menuZ = 0.14 * S;
        makeStrutBetween('cart_menu_arm', [postX, L.eaveY - 0.08 * S, menuZ], [menuX + 0.08 * S, L.eaveY - 0.08 * S, menuZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const menuBoard = markNamedPart(makeMesh('cart_menu_board', makeRoundedBox(0.055 * S, 0.48 * S, 0.34 * S, 0.012 * S, 2, 2.5), matWoodDark));
        menuBoard.position.set(menuX, L.eaveY - 0.42 * S, menuZ);
        animGroup.add(menuBoard);
        for (const dz of [-0.10 * S, 0.10 * S]) {
            makeStrutBetween(`cart_menu_chain_${dz > 0 ? 'f' : 'b'}`, [menuX, L.eaveY - 0.08 * S, menuZ + dz], [menuX, L.eaveY - 0.18 * S, menuZ + dz], 0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
        }
        const menuDecalMat = makeCanvasDecal('mat_cart_menu_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#2A2522';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E8B84C';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 64px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('MENU', w * 0.5, 118, w - 72);
            ctx2d.fillStyle = '#FFAE38';
            ctx2d.font = 'bold 48px sans-serif';
            ctx2d.fillText('SHOYU', w * 0.5, 224, w - 72);
            ctx2d.fillText('MISO', w * 0.5, 314, w - 72);
            ctx2d.fillText('TONKOTSU', w * 0.5, 404, w - 72);
        }, { width: 512, height: 512, roughness: 0.52, metalness: 0.04 });
        mountSurfaceDecal('cart_menu_face', menuBoard, menuDecalMat, [0.28 * S, 0.40 * S], { face: '+x', surfaceOffset: 0.005 * S, parent: animGroup });
    }

    // ---- 5. Optional Structure #2: Rooftop Illuminated Wooden Signboard ----
    if (L.hasRoofSign) {
        const signW = L.bodyW * 0.58;
        const signH = 0.38 * S;
        const signY = roofBaseY + L.pitchH + 0.30 * S;
        const signZ = 0.18 * S;
        const signBoard = markNamedPart(makeMesh('cart_roof_sign', makeRecessedPanel(signW, signH, 0.09 * S, 0.045 * S, 0.03 * S, 0.012 * S), matWoodDark));
        signBoard.position.set(0, signY, signZ);
        animGroup.add(signBoard);

        for (const sx of [-1, 1]) {
            const px = sx * (signW * 0.34);
            makeStrutBetween(`cart_roof_sign_post_${sx > 0 ? 'l' : 'r'}`, [px, roofBaseY + L.pitchH - 0.06 * S, 0.06 * S], [px, signY - signH * 0.42, signZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        }

        const roofSignMat = makeCanvasDecal('mat_cart_roof_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.noren;
            ctx2d.lineWidth = 16;
            ctx2d.strokeRect(16, 16, w - 32, h - 32);
            ctx2d.fillStyle = '#2A1E1A';
            ctx2d.font = 'bold 112px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('RAMEN', w * 0.5, 166, w - 80);
            ctx2d.fillStyle = pal.noren;
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('YATAI NOODLE BAR', w * 0.5, 224, w - 80);
        }, {
            width: 512, height: 256, roughness: 0.36, metalness: 0.06,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.45
        });
        mountSurfaceDecal('cart_roof_sign_front', signBoard, roofSignMat, [signW - 0.11 * S, signH - 0.10 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.028 * S, surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, 0, L.counterFrontZ + 0.62 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + (L.hasRoofSign ? 0.52 * S : 0.12 * S), 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, counterTopY, L.counterFrontZ - 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('vfx_exhaust', animGroup, [pipeX, L.eaveY + L.pitchH + 0.32 * S, pipeZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([bodyMesh, counterMesh], { name: 'col_cart_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_cart_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}