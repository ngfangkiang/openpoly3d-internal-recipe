// Asset: burger_joint | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Retro Diner Burger Joint with Giant Rooftop Cheeseburger & Drive-Thru Patio

export const meta = {
    id: 'burger_joint',
    name: 'Retro Burger Joint',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'burger', 'diner', 'restaurant', 'shop', 'food', 'vinyl_chibi', 'diorama'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_crimson', options: ['classic_crimson', 'mint_diner', 'sunny_mustard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        hasDriveThruAndPatio: { type: 'boolean', group: 'structure', default: true },
        hasRoofBurgerSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Crimson Diner',
            values: { colorway: 'classic_crimson', accentColor: '', footprintWidth: 4.6, hasDriveThruAndPatio: true, hasRoofBurgerSign: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Mint Stand',
            values: { colorway: 'mint_diner', accentColor: '', footprintWidth: 4.0, hasDriveThruAndPatio: false, hasRoofBurgerSign: true, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Flagship Diner',
            values: { colorway: 'classic_crimson', accentColor: '', footprintWidth: 5.2, hasDriveThruAndPatio: true, hasRoofBurgerSign: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Neon Midnight Burger',
            values: { colorway: 'classic_crimson', accentColor: '#FF3B6B', footprintWidth: 4.3, hasDriveThruAndPatio: true, hasRoofBurgerSign: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sunny Patio Cafe',
            values: { colorway: 'sunny_mustard', accentColor: '#00E5FF', footprintWidth: 4.9, hasDriveThruAndPatio: true, hasRoofBurgerSign: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['retro_diner_stool', 'classic_cheeseburger_tray', 'neon_drive_thru_sign', 'vintage_food_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_crimson', 'mint_diner', 'sunny_mustard'], 'classic_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const hasDriveThruAndPatio = options.hasDriveThruAndPatio !== undefined ? Boolean(options.hasDriveThruAndPatio) : true;
    const hasRoofBurgerSign = options.hasRoofBurgerSign !== undefined ? Boolean(options.hasRoofBurgerSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasDriveThruAndPatio, hasRoofBurgerSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        classic_crimson: {
            primary: '#C93B4B',
            wall: '#FFF5E4',
            trimWhite: '#FAF2E8',
            neon: '#FF3B6B',
            windowGlow: '#FFAE42',
            umbrellaAlt: '#FFF5E4'
        },
        mint_diner: {
            primary: '#3B9C88',
            wall: '#FFF8EE',
            trimWhite: '#F4F7F5',
            neon: '#00E5FF',
            windowGlow: '#FFC25C',
            umbrellaAlt: '#FFF8EE'
        },
        sunny_mustard: {
            primary: '#D88E26',
            wall: '#FFF6E6',
            trimWhite: '#FAF3E4',
            neon: '#FF9E2C',
            windowGlow: '#FFD166',
            umbrellaAlt: '#FFF6E6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_crimson;
    const neonHex = resolveHex(accentColor, pal.neon);

    const wallW = footprintWidth * S;
    const wallH = 2.65 * S;
    const wallD = 3.20 * S;
    const plinthW = (footprintWidth + 2.30) * S;
    const plinthH = 0.24 * S;
    const plinthD = 5.30 * S;
    const curbW = (footprintWidth + 1.50) * S;
    const curbH = 0.10 * S;
    const curbD = 4.45 * S;
    const sidewalkTopY = plinthH + curbH - 0.015 * S;
    const wallBaseY = sidewalkTopY - 0.02 * S;
    const roofBaseY = wallBaseY + wallH - 0.04 * S;
    const parapetH = 0.56 * S;
    const roofTopY = roofBaseY + parapetH;

    const L = strictLayout({
        S,
        plinthW, plinthH, plinthD,
        curbW, curbH, curbD,
        sidewalkTopY,
        wallW, wallH, wallD,
        wallBaseY,
        roofBaseY, parapetH, roofTopY,
        wallTaper: Math.max(0.92, Math.min(0.96, roleProfile.wallTaper || 0.94)),
        rBurger: 0.78 * S,
        rUmbrella: 0.72 * S,
        rDuct: 0.16 * S,
        rSeed: 0.036 * S
    });

    const matAsphalt = makeMat('mat_bj_asphalt', 'stone_mineral', { color: '#2E333B', roughness: 0.90, metalness: 0.02 });
    const matConcrete = makeMat('mat_bj_concrete', 'stone_mineral', { color: '#CEC7BC', roughness: 0.86, metalness: 0.02 });
    const matWall = makeMat('mat_bj_wall', 'primary_surface', { color: pal.wall, roughness: 0.76, metalness: 0.02 });
    const matPrimary = makeMat('mat_bj_primary', 'primary_surface', { color: pal.primary, roughness: 0.42, metalness: 0.06 });
    const matTrimWhite = makeMat('mat_bj_trim_white', 'secondary_trim', { color: pal.trimWhite, roughness: 0.46, metalness: 0.04 });
    const matWood = makeMat('mat_bj_wood', 'wood_natural', { color: '#9C6B3F', roughness: 0.72, metalness: 0.02 });
    const matChrome = makeMat('mat_bj_chrome', 'metal_hardware', { color: '#C4CFD9', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkMetal = makeMat('mat_bj_dark_metal', 'metal_hardware', { color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84 });
    const matFoliage = makeMat('mat_bj_foliage', 'primary_surface', { color: '#56A846', roughness: 0.80, metalness: 0.02 });
    const matBun = makeMat('mat_bj_bun', 'organic_skin', { color: '#E29A45', roughness: 0.52, metalness: 0.02 });
    const matSesame = makeMat('mat_bj_sesame', 'secondary_trim', { color: '#FFF3D1', roughness: 0.50, metalness: 0.02 });
    const matPatty = makeMat('mat_bj_patty', 'secondary_trim', { color: '#5A3422', roughness: 0.78, metalness: 0.02 });
    const matCheese = makeMat('mat_bj_cheese', 'cloth_accent', { color: '#FFBF2E', roughness: 0.36, metalness: 0.04 });
    const matLettuce = makeMat('mat_bj_lettuce', 'primary_surface', { color: '#5BB847', roughness: 0.58, metalness: 0.02 });
    const matTomato = makeMat('mat_bj_tomato', 'cloth_accent', { color: '#D93838', roughness: 0.32, metalness: 0.04 });
    const matWindowGlow = makeMat('mat_bj_window_glow', 'emissive_core', {
        color: pal.windowGlow, roughness: 0.14, metalness: 0.08,
        emissive: pal.windowGlow, emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: pal.windowGlow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.windowGlow, nightEmissiveIntensity: 1.40
    });
    const matNeon = makeMat('mat_bj_neon', 'emissive_core', {
        color: neonHex, roughness: 0.12, metalness: 0.08,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.28,
        nightEmissive: neonHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
        const nHex = rHex(applied.accentColor, p.neon);
        if (matByName.mat_bj_primary) matByName.mat_bj_primary.color.set(p.primary);
        if (matByName.mat_bj_wall) matByName.mat_bj_wall.color.set(p.wall);
        if (matByName.mat_bj_trim_white) matByName.mat_bj_trim_white.color.set(p.trimWhite);
        if (matByName.mat_bj_window_glow) {
            matByName.mat_bj_window_glow.color.set(p.windowGlow);
            setDayEmissive(matByName.mat_bj_window_glow, p.windowGlow, 0.22);
            setNightEmissive(matByName.mat_bj_window_glow, p.windowGlow, 1.40);
        }
        if (matByName.mat_bj_neon) {
            matByName.mat_bj_neon.color.set(nHex);
            setDayEmissive(matByName.mat_bj_neon, nHex, 0.28);
            setNightEmissive(matByName.mat_bj_neon, nHex, 1.65);
        }
    });

    // 1. Plinth & Sidewalk Foundation
    const plinth = markNamedPart(makeMesh('diner_asphalt_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.4), matAsphalt));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const curb = markNamedPart(makeMesh('diner_sidewalk_curb', makeRoundedBox(L.curbW, L.curbH, L.curbD, 0.06 * S, 2, 2.45), matConcrete));
    curb.position.set(0, L.plinthH + L.curbH * 0.5 - 0.015 * S, 0.08 * S);
    animGroup.add(curb);

    // 2. Main Diner Building Shell & Retro Chrome Trim
    const wallMesh = markNamedPart(makeMesh('diner_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.12 * S, 2, 2.45, L.wallTaper), matWall));
    wallMesh.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const dadoH = 0.68 * S;
    const dado = makeMesh('diner_wainscot_dado', makeRoundedBox(L.wallW + 0.08 * S, dadoH, L.wallD + 0.08 * S, 0.08 * S, 2, 2.5, 0.985), matPrimary);
    dado.position.set(0, L.wallBaseY + dadoH * 0.5, 0);
    animGroup.add(dado);

    const beltMid = makeMesh('diner_chrome_belt_mid', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.14 * S, 0.11 * S, L.wallD + 0.14 * S, 0.03 * S, 2, 2.5)), matChrome);
    beltMid.position.set(0, L.wallBaseY + dadoH + 0.04 * S, 0);
    animGroup.add(beltMid);

    const roofSlab = markNamedPart(makeMesh('diner_roof_parapet', makeRoundedBox(L.wallW + 0.18 * S, L.parapetH, L.wallD + 0.18 * S, 0.09 * S, 2, 2.45), matPrimary));
    roofSlab.position.set(0, L.roofBaseY + L.parapetH * 0.5, 0);
    animGroup.add(roofSlab);

    const parapetCrown = makeMesh('diner_parapet_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.28 * S, 0.14 * S, L.wallD + 0.28 * S, 0.04 * S, 2, 2.5)), matChrome);
    parapetCrown.position.set(0, L.roofTopY - 0.04 * S, 0);
    animGroup.add(parapetCrown);

    const roofMembrane = makeMesh('diner_roof_membrane', makeRoundedBox(L.wallW - 0.22 * S, 0.08 * S, L.wallD - 0.22 * S, 0.03 * S, 1, 2.5), matAsphalt);
    roofMembrane.position.set(0, L.roofTopY + 0.01 * S, 0);
    animGroup.add(roofMembrane);

    // Localized neon accent tube along front parapet fascia
    const neonStrip = makeMesh('diner_front_neon_strip', makeRoundedBox(L.wallW * 0.86, 0.055 * S, 0.055 * S, 0.02 * S, 1, 2.5), matNeon, false);
    neonStrip.position.set(0, L.roofBaseY + 0.14 * S, (L.wallD + 0.18 * S) * 0.5 + 0.025 * S);
    animGroup.add(neonStrip);

    // 3. Front Facade: Recessed Entry Door, Panoramic Order Window & Striped Awning
    const doorX = -0.28 * L.wallW;
    const doorFrame = markNamedPart(makeMesh('diner_front_door_frame', makeRecessedPanel(1.12 * S, 1.88 * S, 0.28 * S, 0.10 * S, 0.20 * S, 0.022 * S), matChrome));
    doorFrame.position.set(doorX, L.wallBaseY + 0.94 * S, L.wallD * 0.5 + 0.03 * S);
    animGroup.add(doorFrame);

    const doorGlass = makeMesh('diner_front_door_glass', makeRoundedBox(0.84 * S, 1.56 * S, 0.04 * S, 0.015 * S, 1, 2.5), matWindowGlow, false);
    doorGlass.position.set(doorX, L.wallBaseY + 0.94 * S, L.wallD * 0.5 + 0.01 * S);
    animGroup.add(doorGlass);

    const handleGeo = makeRoundedBox(0.04 * S, 0.34 * S, 0.05 * S, 0.014 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const hMesh = makeMesh(`diner_door_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matChrome);
        hMesh.position.set(doorX + sgn * 0.08 * S, L.wallBaseY + 0.96 * S, L.wallD * 0.5 + 0.09 * S);
        animGroup.add(hMesh);
    }
    handleGeo.dispose();

    const winX = 0.20 * L.wallW;
    const winW = Math.min(2.05 * S, L.wallW * 0.44);
    const winY = L.wallBaseY + 1.38 * S;
    const winFrame = markNamedPart(makeMesh('diner_front_window_frame', makeRecessedPanel(winW, 1.10 * S, 0.22 * S, 0.09 * S, 0.14 * S, 0.02 * S), matChrome));
    winFrame.position.set(winX, winY, L.wallD * 0.5 + 0.02 * S);
    animGroup.add(winFrame);

    const winGlass = makeMesh('diner_front_window_glass', makeRoundedBox(winW - 0.22 * S, 0.88 * S, 0.04 * S, 0.015 * S, 1, 2.5), matWindowGlow, false);
    winGlass.position.set(winX, winY, L.wallD * 0.5 + 0.01 * S);
    animGroup.add(winGlass);

    const winSill = makeMesh('diner_front_window_sill', makeRoundedBox(winW + 0.14 * S, 0.10 * S, 0.30 * S, 0.025 * S, 1, 2.5), matChrome);
    winSill.position.set(winX, winY - 0.57 * S, L.wallD * 0.5 + 0.08 * S);
    animGroup.add(winSill);

    // Striped Retro Front Canopy Awning
    const awningW = L.wallW * 0.92;
    const awningD = 0.86 * S;
    const awningY = L.wallBaseY + 2.16 * S;
    const awningZ = L.wallD * 0.5 + awningD * 0.46;
    const awningBase = markNamedPart(makeMesh('diner_front_awning', makeRoundedBox(awningW, 0.13 * S, awningD, 0.035 * S, 2, 2.4), matTrimWhite));
    awningBase.position.set(0, awningY, awningZ);
    awningBase.rotation.x = 0.22;
    animGroup.add(awningBase);

    const stripeCount = 5;
    const stripeW = (awningW * 0.88) / (stripeCount * 2 - 1);
    const stripeGeo = makeRoundedBox(stripeW, 0.035 * S, awningD * 0.96, 0.01 * S, 1, 2.5);
    for (let i = 0; i < stripeCount; i++) {
        const sx = -awningW * 0.44 + stripeW * (i * 2 + 0.5);
        const st = makeMesh(`diner_awning_stripe_${i + 1}`, stripeGeo, matPrimary);
        st.position.set(sx, awningY + 0.068 * S, awningZ - 0.01 * S);
        st.rotation.x = 0.22;
        animGroup.add(st);
    }
    stripeGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `diner_awning_tie_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * awningW * 0.42, L.roofBaseY + 0.10 * S, L.wallD * 0.5],
            [sgn * awningW * 0.42, awningY - 0.02 * S, awningZ + awningD * 0.34],
            0.026 * S,
            matChrome,
            { parent: animGroup, embed: 0.03 * S }
        );
    }

    // 4. Hero 512px Front Marquee Signboard
    const marqueeBoard = markNamedPart(makeMesh('diner_marquee_board', makeRoundedBox(2.20 * S, 0.54 * S, 0.16 * S, 0.04 * S, 2, 2.5), matDarkMetal));
    marqueeBoard.position.set(0, L.roofBaseY + 0.36 * S, (L.wallD + 0.18 * S) * 0.5 + 0.06 * S);
    animGroup.add(marqueeBoard);

    const matMarqueeDecal = makeCanvasDecal('mat_bj_marquee_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232730';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFD166';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.primary;
        ctx2d.fillRect(22, 22, w - 44, h - 44);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BURGER JOINT', w * 0.5, h * 0.52, w - 64);
    }, {
        width: 512, height: 144, roughness: 0.30, metalness: 0.10, transparent: false,
        dayEmissive: '#FFE0A3', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFE0A3', nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('diner_marquee_sign_face', marqueeBoard, matMarqueeDecal, [2.04 * S, 0.44 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 5. Back Wall (-Z) & Rooftop Utility Details (4-View Polish)
    const backDoor = markNamedPart(makeMesh('diner_back_service_door', makeRecessedPanel(0.96 * S, 1.76 * S, 0.22 * S, 0.08 * S, 0.14 * S, 0.018 * S, { upAxis: '-z' }), matDarkMetal));
    backDoor.position.set(0.24 * L.wallW, L.wallBaseY + 0.88 * S, -L.wallD * 0.5 - 0.02 * S);
    animGroup.add(backDoor);

    const exhaustX = -0.30 * L.wallW;
    const exhaustZ = -L.wallD * 0.5 - 0.18 * S;
    const exhaustShaft = makeMesh('diner_exhaust_shaft', makeRoundedBox(0.34 * S, L.wallH * 0.84, 0.32 * S, 0.04 * S, 1, 2.5), matChrome);
    exhaustShaft.position.set(exhaustX, L.wallBaseY + L.wallH * 0.56, exhaustZ);
    animGroup.add(exhaustShaft);

    const exhaustElbow = makeMesh('diner_exhaust_elbow', makeRoundedBox(0.38 * S, 0.36 * S, 0.68 * S, 0.05 * S, 1, 2.5), matChrome);
    exhaustElbow.position.set(exhaustX, L.roofTopY + 0.16 * S, -L.wallD * 0.42);
    animGroup.add(exhaustElbow);

    const exhaustCap = makeMesh('diner_exhaust_vent_cap', makeLatheProfile([
        [0, 0], [L.rDuct * 1.15, 0], [L.rDuct * 1.15, 0.26 * S], [L.rDuct * 1.55, 0.30 * S],
        [L.rDuct * 1.45, 0.44 * S], [L.rDuct * 0.5, 0.52 * S], [0, 0.54 * S]
    ], 12), matChrome);
    exhaustCap.position.set(exhaustX, L.roofTopY + 0.26 * S, -L.wallD * 0.28);
    animGroup.add(exhaustCap);

    const hvacUnit = makeMesh('diner_roof_hvac', makeRoundedBox(0.84 * S, 0.44 * S, 0.68 * S, 0.05 * S, 2, 2.5), matDarkMetal);
    hvacUnit.position.set(0.28 * L.wallW, L.roofTopY + 0.22 * S, -0.24 * L.wallD);
    animGroup.add(hvacUnit);

    // 6. Front Sidewalk Planters & Trash Can (Clamped inside Plinth)
    const planterGeo = makeRoundedBox(0.56 * S, 0.38 * S, 0.56 * S, 0.06 * S, 2, 2.45);
    const bushGeo = makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 0.88, scaleZ: 1.15 });
    for (const [pi, px] of [[1, -L.wallW * 0.48], [2, L.wallW * 0.48]]) {
        const pz = L.wallD * 0.5 + 0.42 * S;
        const planter = makeMesh(`diner_planter_${pi}`, planterGeo, matConcrete);
        planter.position.set(px, L.sidewalkTopY + 0.18 * S, pz);
        const bush = makeMesh(`diner_planter_bush_${pi}`, bushGeo, matFoliage);
        bush.position.set(px, L.sidewalkTopY + 0.48 * S, pz);
        animGroup.add(planter, bush);
    }
    planterGeo.dispose();
    bushGeo.dispose();

    const binX = -L.wallW * 0.44;
    const binZ = L.wallD * 0.5 + 0.88 * S;
    const trashBin = makeMesh('diner_trash_bin', makeRoundedBox(0.36 * S, 0.58 * S, 0.36 * S, 0.06 * S, 2, 2.45, 0.92), matPrimary);
    trashBin.position.set(binX, L.plinthH + 0.28 * S, binZ);
    const trashLid = makeMesh('diner_trash_lid', makeLatheProfile([
        [0, 0], [0.18 * S, 0], [0.18 * S, 0.08 * S], [0.11 * S, 0.16 * S], [0, 0.18 * S]
    ], 10), matChrome);
    trashLid.position.set(binX, L.plinthH + 0.55 * S, binZ);
    animGroup.add(trashBin, trashLid);

    // 7. Optional Hero Giant 3D Rooftop Cheeseburger Sculpture
    if (hasRoofBurgerSign) {
        const bx = 0.04 * L.wallW;
        const bz = 0.06 * L.wallD;
        const cradleY = L.roofTopY + 0.34 * S;

        const cradleRing = markNamedPart(makeMesh('roof_burger_cradle', makeRoundedBox(1.16 * S, 0.14 * S, 1.16 * S, 0.04 * S, 2, 2.5), matDarkMetal));
        cradleRing.position.set(bx, cradleY, bz);
        animGroup.add(cradleRing);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `roof_burger_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [bx + sx * 0.56 * S, L.roofTopY, bz + sz * 0.56 * S],
                    [bx + sx * 0.42 * S, cradleY, bz + sz * 0.42 * S],
                    0.045 * S,
                    matChrome,
                    { parent: animGroup, embed: 0.03 * S }
                );
            }
        }

        const burgerBaseY = cradleY + 0.05 * S;
        const botBun = markNamedPart(makeMesh('roof_burger_bot_bun', makeLatheProfile([
            [0, 0], [L.rBurger * 0.82, 0], [L.rBurger * 0.96, 0.06 * S],
            [L.rBurger * 0.98, 0.18 * S], [L.rBurger * 0.92, 0.24 * S], [0, 0.24 * S]
        ], 16), matBun));
        botBun.position.set(bx, burgerBaseY, bz);
        animGroup.add(botBun);

        const lettuce = makeMesh('roof_burger_lettuce', makeSmoothBlob(L.rBurger * 1.04, {
            wSeg: 14, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.18, scaleZ: 1.0
        }), matLettuce);
        lettuce.position.set(bx, burgerBaseY + 0.26 * S, bz);
        animGroup.add(lettuce);

        const patty = markNamedPart(makeMesh('roof_burger_patty', makeLatheProfile([
            [0, 0], [L.rBurger * 0.95, 0], [L.rBurger * 1.02, 0.06 * S],
            [L.rBurger * 1.02, 0.22 * S], [L.rBurger * 0.95, 0.28 * S], [0, 0.28 * S]
        ], 16), matPatty));
        patty.position.set(bx, burgerBaseY + 0.28 * S, bz);
        animGroup.add(patty);

        const cheese = makeMesh('roof_burger_cheese', makeRoundedBox(L.rBurger * 1.56, 0.09 * S, L.rBurger * 1.56, 0.035 * S, 2, 2.4), matCheese);
        cheese.position.set(bx, burgerBaseY + 0.56 * S, bz);
        cheese.rotation.y = Math.PI * 0.25;
        animGroup.add(cheese);

        const tomato = makeMesh('roof_burger_tomato', makeLatheProfile([
            [0, 0], [L.rBurger * 0.88, 0], [L.rBurger * 0.92, 0.05 * S],
            [L.rBurger * 0.92, 0.11 * S], [L.rBurger * 0.88, 0.14 * S], [0, 0.14 * S]
        ], 14), matTomato);
        tomato.position.set(bx, burgerBaseY + 0.58 * S, bz);
        animGroup.add(tomato);

        const topBun = markNamedPart(makeMesh('roof_burger_top_bun', makeLatheProfile([
            [0, 0], [L.rBurger * 0.98, 0], [L.rBurger * 1.01, 0.10 * S],
            [L.rBurger * 0.94, 0.28 * S], [L.rBurger * 0.72, 0.46 * S],
            [L.rBurger * 0.36, 0.57 * S], [0, 0.60 * S]
        ], 16), matBun));
        topBun.position.set(bx, burgerBaseY + 0.70 * S, bz);
        animGroup.add(topBun);

        const seedGeo = makeSmoothBlob(L.rSeed, { wSeg: 6, hSeg: 5, amp: 0.04, scaleX: 1.5, scaleY: 0.65, scaleZ: 0.95 });
        for (let si = 0; si < 7; si++) {
            const ang = (si / 7) * Math.PI * 2 + 0.3;
            const ringR = (si === 0 ? 0.12 : 0.46) * L.rBurger;
            const sy = burgerBaseY + (si === 0 ? 1.28 : 1.15) * S;
            const seed = makeMesh(`roof_burger_seed_${si + 1}`, seedGeo, matSesame);
            seed.position.set(bx + Math.cos(ang) * ringR, sy, bz + Math.sin(ang) * ringR);
            seed.rotation.set(0.28 * Math.sin(ang), -ang, -0.28 * Math.cos(ang));
            animGroup.add(seed);
        }
        seedGeo.dispose();
    }

    // 8. Optional Side Drive-Thru Window + Menu Board (+X) & Outdoor Patio (-X)
    if (hasDriveThruAndPatio) {
        const dtWinY = L.wallBaseY + 1.38 * S;
        const dtFrame = markNamedPart(makeMesh('diner_drivethru_window', makeRecessedPanel(0.22 * S, 0.96 * S, 1.18 * S, 0.08 * S, 0.13 * S, 0.018 * S, { upAxis: '+x' }), matChrome));
        dtFrame.position.set(L.wallW * 0.5 + 0.01 * S, dtWinY, 0.10 * S);
        animGroup.add(dtFrame);

        const dtGlass = makeMesh('diner_drivethru_glass', makeRoundedBox(0.04 * S, 0.76 * S, 0.98 * S, 0.012 * S, 1, 2.5), matWindowGlow, false);
        dtGlass.position.set(L.wallW * 0.5 + 0.01 * S, dtWinY, 0.10 * S);
        animGroup.add(dtGlass);

        const dtCanopy = makeMesh('diner_drivethru_canopy', makeRoundedBox(0.76 * S, 0.11 * S, 1.52 * S, 0.03 * S, 2, 2.4), matPrimary);
        dtCanopy.position.set(L.wallW * 0.5 + 0.36 * S, L.wallBaseY + 2.08 * S, 0.10 * S);
        dtCanopy.rotation.z = -0.20;
        animGroup.add(dtCanopy);

        for (const sz of [-0.58 * S, 0.58 * S]) {
            makeStrutBetween(
                `dt_canopy_brace_${sz > 0 ? 'f' : 'b'}`,
                [L.wallW * 0.5, L.wallBaseY + 1.62 * S, 0.10 * S + sz],
                [L.wallW * 0.5 + 0.62 * S, L.wallBaseY + 1.98 * S, 0.10 * S + sz],
                0.026 * S,
                matChrome,
                { parent: animGroup, embed: 0.03 * S }
            );
        }

        // Standing Illuminated Drive-Thru Menu Board (clamped inside plinth)
        const menuX = Math.min(L.plinthW * 0.5 - 0.42 * S, L.wallW * 0.5 + 0.74 * S);
        const menuZ = -0.78 * S;
        const menuPost = makeMesh('diner_menu_post', makeRoundedBox(0.14 * S, 0.66 * S, 0.14 * S, 0.025 * S, 1, 2.5), matDarkMetal);
        menuPost.position.set(menuX, L.plinthH + 0.31 * S, menuZ);
        const menuBox = markNamedPart(makeMesh('diner_menu_board', makeRoundedBox(0.16 * S, 1.06 * S, 0.76 * S, 0.04 * S, 2, 2.5), matDarkMetal));
        menuBox.position.set(menuX, L.plinthH + 1.14 * S, menuZ);
        animGroup.add(menuPost, menuBox);

        const matMenuDecal = makeCanvasDecal('mat_bj_menu_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1E242E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = pal.primary;
            ctx2d.fillRect(14, 14, w - 28, 74);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('MENU', w * 0.5, 52, w - 40);
            ctx2d.fillStyle = '#FFD166';
            for (let row = 0; row < 4; row++) {
                ctx2d.fillRect(32, 118 + row * 68, w - 64, 24);
            }
        }, {
            width: 256, height: 384, roughness: 0.28, metalness: 0.08, transparent: false,
            dayEmissive: '#FFE8B6', dayEmissiveIntensity: 0.20,
            nightEmissive: '#FFE8B6', nightEmissiveIntensity: 1.10
        });
        mountSurfaceDecal('diner_menu_board_face', menuBox, matMenuDecal, [0.64 * S, 0.94 * S], {
            face: '+x', surfaceOffset: 0.008 * S, parent: animGroup
        });

        // Outdoor Patio Picnic Table & Striped Umbrella on -X side (clamped inside plinth)
        const patioX = -Math.min(L.plinthW * 0.5 - 0.62 * S, L.wallW * 0.5 + 0.64 * S);
        const patioZ = 0.22 * S;
        const tableTop = markNamedPart(makeMesh('patio_picnic_table', makeRoundedBox(0.68 * S, 0.08 * S, 1.18 * S, 0.025 * S, 2, 2.45), matWood));
        tableTop.position.set(patioX, L.plinthH + 0.68 * S, patioZ);
        animGroup.add(tableTop);

        const legGeo = makeRoundedBox(0.56 * S, 0.68 * S, 0.08 * S, 0.02 * S, 1, 2.5);
        for (const sz of [-0.42 * S, 0.42 * S]) {
            const leg = makeMesh(`patio_table_leg_${sz > 0 ? 'f' : 'b'}`, legGeo, matDarkMetal);
            leg.position.set(patioX, L.plinthH + 0.34 * S, patioZ + sz);
            animGroup.add(leg);
        }
        legGeo.dispose();

        const benchGeo = makeRoundedBox(0.24 * S, 0.07 * S, 1.16 * S, 0.02 * S, 1, 2.45);
        const benchLegGeo = makeRoundedBox(0.18 * S, 0.38 * S, 0.07 * S, 0.015 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const bxPos = patioX + sx * 0.48 * S;
            const bench = makeMesh(`patio_bench_${sx > 0 ? 'in' : 'out'}`, benchGeo, matWood);
            bench.position.set(bxPos, L.plinthH + 0.40 * S, patioZ);
            animGroup.add(bench);
            for (const sz of [-0.40 * S, 0.40 * S]) {
                const bLeg = makeMesh(`patio_bench_leg_${sx > 0 ? 'in' : 'out'}_${sz > 0 ? 'f' : 'b'}`, benchLegGeo, matDarkMetal);
                bLeg.position.set(bxPos, L.plinthH + 0.19 * S, patioZ + sz);
                animGroup.add(bLeg);
            }
        }
        benchGeo.dispose();
        benchLegGeo.dispose();

        const umbPole = makeMesh('patio_umbrella_pole', makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.032 * S, 1.88 * S], [0, 1.88 * S]
        ], 8), matChrome);
        umbPole.position.set(patioX, L.plinthH + 0.02 * S, patioZ);
        animGroup.add(umbPole);

        const umbCanopy = markNamedPart(makeMesh('patio_umbrella_canopy', makeLatheProfile([
            [0, 0.10 * S], [L.rUmbrella * 0.96, 0.02 * S], [L.rUmbrella, 0.08 * S],
            [L.rUmbrella * 0.65, 0.24 * S], [L.rUmbrella * 0.22, 0.36 * S], [0, 0.40 * S]
        ], 10), matPrimary));
        umbCanopy.position.set(patioX, L.plinthH + 1.56 * S, patioZ);
        animGroup.add(umbCanopy);
    }

    // 9. Standard Sockets & Physics Collider
    addSocket('front_entry', animGroup, [doorX, L.sidewalkTopY, L.wallD * 0.5 + 0.42 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, L.roofTopY + (hasRoofBurgerSign ? 1.85 * S : 0.16 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [0, L.roofBaseY + 0.36 * S, (L.wallD + 0.18 * S) * 0.5 + 0.16 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('vfx_exhaust', animGroup, [exhaustX, L.roofTopY + 0.82 * S, -L.wallD * 0.28], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_trail']
    });

    addAutoCollider(animGroup, { name: 'col_burger_joint_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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