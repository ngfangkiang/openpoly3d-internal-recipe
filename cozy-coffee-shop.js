// Asset: cozy_coffee_shop | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Archetype: #15 nature_structure (static_diorama) | Vinyl Chibi Artisan Corner Coffee Shop

export const meta = {
    id: 'cozy_coffee_shop',
    name: 'Artisan Corner Coffee Shop',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'coffee_shop', 'cafe', 'shop', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'espresso_cream', options: ['espresso_cream', 'matcha_sage', 'terracotta_roast'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'flared_gable', options: ['flared_gable', 'mansard_terrace'] },
        hasPatioAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Espresso Cream Cafe',
            values: { colorway: 'espresso_cream', accentColor: '', footprintWidth: 4.4, roofStyle: 'flared_gable', hasPatioAndSign: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Coffee Kiosk',
            values: { colorway: 'espresso_cream', accentColor: '', footprintWidth: 3.8, roofStyle: 'flared_gable', hasPatioAndSign: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Roastery Flagship',
            values: { colorway: 'terracotta_roast', accentColor: '', footprintWidth: 5.0, roofStyle: 'flared_gable', hasPatioAndSign: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Evening Matcha Terrace',
            values: { colorway: 'matcha_sage', accentColor: '#FF9E2C', footprintWidth: 4.4, roofStyle: 'mansard_terrace', hasPatioAndSign: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimalist Mansard Cafe',
            values: { colorway: 'matcha_sage', accentColor: '#FF9E2C', footprintWidth: 4.7, roofStyle: 'mansard_terrace', hasPatioAndSign: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['espresso_bar_counter', 'sidewalk_bistro_set', 'artisan_pastry_display', 'vintage_coffee_roaster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['espresso_cream', 'matcha_sage', 'terracotta_roast'], 'espresso_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const roofStyle = pick(options.roofStyle, ['flared_gable', 'mansard_terrace'], 'flared_gable');
    const hasPatioAndSign = options.hasPatioAndSign !== undefined ? Boolean(options.hasPatioAndSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasPatioAndSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        espresso_cream: {
            plaster: '#F4E8D6', wood: '#5E3B24', stone: '#7C7A76',
            roof: '#3B4C5E', awning: '#9E3B33', awningAlt: '#FFF6E5',
            ceramic: '#FFF8EE', glow: '#FF9E2C'
        },
        matcha_sage: {
            plaster: '#E7EFE3', wood: '#6B4A2D', stone: '#737B76',
            roof: '#2F5D4A', awning: '#3B7A57', awningAlt: '#FAF5E6',
            ceramic: '#F5FBF2', glow: '#FFB84D'
        },
        terracotta_roast: {
            plaster: '#F2DFC8', wood: '#4E2F1E', stone: '#807368',
            roof: '#8F3E2E', awning: '#C25934', awningAlt: '#FFF4E0',
            ceramic: '#FFF5E8', glow: '#FF9624'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.espresso_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.4) * S,
        plinthH: 0.24 * S,
        plinthD: 5.1 * S,
        wallW: footprintWidth * S,
        wallH: 2.6 * S,
        wallD: 3.3 * S,
        wallTaper: 0.94,
        roofW: (footprintWidth + 0.84) * S,
        roofD: 4.18 * S,
        pitchH: 1.72 * S,
        roofThick: 0.16 * S,
        roofSag: Math.min(0.12, roleProfile.roofSag || 0.09) * S,
        mansardH: 1.18 * S,
        doorX: -footprintWidth * 0.23 * S,
        bayX: footprintWidth * 0.16 * S
    });

    const matPlaster = makeMat('mat_cafe_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02 });
    const matWood = makeMat('mat_cafe_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matStone = makeMat('mat_cafe_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_cafe_roof', 'secondary_trim', { color: pal.roof, roughness: 0.60, metalness: 0.06, microKind: 'roof_tiles' });
    const matAwningA = makeMat('mat_cafe_awning_a', 'cloth_accent', { color: pal.awning, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matAwningB = makeMat('mat_cafe_awning_b', 'cloth_accent', { color: pal.awningAlt, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_cafe_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_cafe_iron', 'metal_hardware', { color: '#363C44', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matCeramic = makeMat('mat_cafe_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.16, metalness: 0.04 });
    const matCoffee = makeMat('mat_cafe_espresso', 'primary_surface', { color: '#3A2014', roughness: 0.14, metalness: 0.04 });
    const matFoliage = makeMat('mat_cafe_foliage', 'primary_surface', { color: '#4E9A44', roughness: 0.84, metalness: 0.02 });
    const matGlass = makeMat('mat_cafe_glass', 'glass_clear', {
        color: '#9AD8F5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_cafe_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.espresso_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cafe_plaster) matByName.mat_cafe_plaster.color.set(p.plaster);
        if (matByName.mat_cafe_wood) matByName.mat_cafe_wood.color.set(p.wood);
        if (matByName.mat_cafe_stone) matByName.mat_cafe_stone.color.set(p.stone);
        if (matByName.mat_cafe_roof) matByName.mat_cafe_roof.color.set(p.roof);
        if (matByName.mat_cafe_awning_a) matByName.mat_cafe_awning_a.color.set(p.awning);
        if (matByName.mat_cafe_awning_b) matByName.mat_cafe_awning_b.color.set(p.awningAlt);
        if (matByName.mat_cafe_ceramic) matByName.mat_cafe_ceramic.color.set(p.ceramic);
        if (matByName.mat_cafe_window_glow) {
            matByName.mat_cafe_window_glow.color.set(g);
            setDayEmissive(matByName.mat_cafe_window_glow, g, 0.22);
            setNightEmissive(matByName.mat_cafe_window_glow, g, 1.45);
        }
    });

    // 1. Stepped Sidewalk Plinth
    const plinth = markNamedPart(makeMesh('cafe_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthPad = makeMesh('cafe_plinth_terrace', makeRoundedBox(L.plinthW - 0.18 * S, 0.05 * S, L.plinthD - 0.18 * S, 0.02 * S, 2, 2.5), matPlaster);
    plinthPad.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(plinthPad);

    // 2. Main Tapered Cafe Structure & Framing
    const wallBaseY = L.plinthH + 0.01 * S;
    const wallMesh = markNamedPart(makeMesh('cafe_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh('cafe_stone_dado', makeRoundedBox(L.wallW + 0.09 * S, 0.54 * S, L.wallD + 0.09 * S, 0.04 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, wallBaseY + 0.27 * S, 0);
    animGroup.add(stoneDado);

    const topCornice = makeMesh('cafe_top_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.16 * S, 0.16 * S, L.wallD + 0.16 * S, 0.035 * S, 2, 2.5)), matWood);
    topCornice.position.set(0, wallBaseY + L.wallH - 0.06 * S, 0);
    animGroup.add(topCornice);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.02 * S, 0.20 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`cafe_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matWood);
            p.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    // 3. Roof Structure (Flared Gable OR Mansard Terrace)
    const roofBaseY = wallBaseY + L.wallH - 0.02 * S;
    let roofMain = null;
    let roofTopY = roofBaseY + L.pitchH;

    if (roofStyle === 'flared_gable') {
        roofMain = markNamedPart(makeMesh('cafe_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMain.position.set(0, roofBaseY, 0);
        animGroup.add(roofMain);

        const ridgeBeam = makeMesh('cafe_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.14 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matWood);
        ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
        animGroup.add(ridgeBeam);

        const gHalfD = L.wallD * 0.46;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`cafe_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
            g.position.set(sgn * (L.wallW * 0.44), roofBaseY, 0);
            animGroup.add(g);
        }
        gableGeo.dispose();

        // Front Roof Dormer Window
        const dormerBox = makeMesh('cafe_dormer_box', makeRoundedBox(1.06 * S, 0.78 * S, 0.96 * S, 0.04 * S, 2, 2.45), matPlaster);
        dormerBox.position.set(L.bayX * 0.45, roofBaseY + 0.68 * S, L.wallD * 0.27);
        const dormerCap = makeMesh('cafe_dormer_roof', makeRoundedBox(1.24 * S, 0.14 * S, 1.14 * S, 0.03 * S, 2, 2.45), matRoof);
        dormerCap.position.set(L.bayX * 0.45, roofBaseY + 1.10 * S, L.wallD * 0.29);
        dormerCap.rotation.x = 0.16;
        const dormerFrame = makeMesh('cafe_dormer_frame', makeRecessedPanel(0.68 * S, 0.50 * S, 0.14 * S, 0.07 * S, 0.08 * S, 0.015 * S), matWood);
        dormerFrame.position.set(L.bayX * 0.45, roofBaseY + 0.66 * S, L.wallD * 0.27 + 0.46 * S);
        const dormerGlow = makeMesh('cafe_dormer_glow', makeRoundedBox(0.50 * S, 0.34 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
        dormerGlow.position.set(L.bayX * 0.45, roofBaseY + 0.66 * S, L.wallD * 0.27 + 0.47 * S);
        animGroup.add(dormerBox, dormerCap, dormerFrame, dormerGlow);

        roofTopY = roofBaseY + L.pitchH + 0.16 * S;
    } else {
        roofMain = markNamedPart(makeMesh('cafe_mansard_roof', makeRoundedBox(L.wallW + 0.34 * S, L.mansardH, L.wallD + 0.34 * S, 0.08 * S, 2, 2.4, 0.80), matRoof));
        roofMain.position.set(0, roofBaseY + L.mansardH * 0.5, 0);
        animGroup.add(roofMain);

        const deckW = (L.wallW + 0.34 * S) * 0.78;
        const deckD = (L.wallD + 0.34 * S) * 0.78;
        const deckY = roofBaseY + L.mansardH;
        const deckSlab = makeMesh('cafe_terrace_deck', makeRoundedBox(deckW, 0.12 * S, deckD, 0.03 * S, 2, 2.5), matWood);
        deckSlab.position.set(0, deckY + 0.04 * S, 0);
        animGroup.add(deckSlab);

        const railY = deckY + 0.42 * S;
        const rx = deckW * 0.46, rz = deckD * 0.46;
        const corners = [[-rx, -rz], [rx, -rz], [rx, rz], [-rx, rz]];
        const rPostGeo = makeRoundedBox(0.08 * S, 0.40 * S, 0.08 * S, 0.015 * S, 1, 2.5);
        for (let i = 0; i < 4; i++) {
            const [cx, cz] = corners[i];
            const [nx, nz] = corners[(i + 1) % 4];
            const cp = makeMesh(`terrace_post_${i}`, rPostGeo, matIron);
            cp.position.set(cx, deckY + 0.24 * S, cz);
            animGroup.add(cp);
            makeStrutBetween(`terrace_rail_top_${i}`, [cx, railY, cz], [nx, railY, nz], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`terrace_rail_mid_${i}`, [cx, railY - 0.16 * S, cz], [nx, railY - 0.16 * S, nz], 0.016 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        }
        rPostGeo.dispose();

        const skyBase = makeMesh('cafe_skylight_curb', makeRoundedBox(1.36 * S, 0.24 * S, 1.06 * S, 0.03 * S, 2, 2.5), matWood);
        skyBase.position.set(-0.32 * S, deckY + 0.20 * S, -0.10 * S);
        const skyGlow = makeMesh('cafe_skylight_glow', makeRoundedBox(1.14 * S, 0.16 * S, 0.84 * S, 0.03 * S, 2, 2.4), matGlow, false);
        skyGlow.position.set(-0.32 * S, deckY + 0.34 * S, -0.10 * S);
        animGroup.add(skyBase, skyGlow);

        roofTopY = deckY + 0.10 * S;
    }

    // 4. Front Facade: Entrance Door, Bay Window, Striped Awning & Fascia Signboard
    const frontWallZ = L.wallD * 0.5;
    const doorFrame = markNamedPart(makeMesh('cafe_front_door', makeRecessedPanel(1.04 * S, 1.82 * S, 0.24 * S, 0.10 * S, 0.16 * S, 0.02 * S), matWood));
    doorFrame.position.set(L.doorX, wallBaseY + 0.91 * S, frontWallZ + 0.04 * S);
    const doorGlass = makeMesh('cafe_door_window', makeRoundedBox(0.58 * S, 0.72 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    doorGlass.position.set(L.doorX, wallBaseY + 1.24 * S, frontWallZ + 0.06 * S);
    const doorHandle = makeMesh('cafe_door_handle', makeRoundedBox(0.05 * S, 0.26 * S, 0.08 * S, 0.015 * S, 1, 2.5), matBrass);
    doorHandle.position.set(L.doorX + 0.32 * S, wallBaseY + 0.92 * S, frontWallZ + 0.12 * S);
    const doorStep = makeMesh('cafe_door_step', makeRoundedBox(1.22 * S, 0.10 * S, 0.36 * S, 0.025 * S, 2, 2.5), matStone);
    doorStep.position.set(L.doorX, L.plinthH + 0.05 * S, frontWallZ + 0.18 * S);
    animGroup.add(doorFrame, doorGlass, doorHandle, doorStep);

    // Wide Front Display Bay Window
    const bayW = Math.min(1.92, footprintWidth * 0.42) * S;
    const bayFrame = markNamedPart(makeMesh('cafe_bay_frame', makeRecessedPanel(bayW, 1.28 * S, 0.24 * S, 0.10 * S, 0.16 * S, 0.02 * S), matWood));
    bayFrame.position.set(L.bayX, wallBaseY + 1.18 * S, frontWallZ + 0.05 * S);
    const bayGlow = makeMesh('cafe_bay_glow', makeRoundedBox(bayW - 0.22 * S, 1.06 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    bayGlow.position.set(L.bayX, wallBaseY + 1.18 * S, frontWallZ + 0.03 * S);
    const bayGlass = makeMesh('cafe_bay_glass', makeRoundedBox(bayW - 0.20 * S, 1.08 * S, 0.02 * S, 0.005 * S, 1, 2.6), matGlass, false);
    bayGlass.position.set(L.bayX, wallBaseY + 1.18 * S, frontWallZ + 0.13 * S);
    const baySill = makeMesh('cafe_bay_sill', bakeConvexEdgeHighlight(makeRoundedBox(bayW + 0.18 * S, 0.11 * S, 0.36 * S, 0.025 * S, 2, 2.5)), matWood);
    baySill.position.set(L.bayX, wallBaseY + 0.54 * S, frontWallZ + 0.14 * S);
    const bayMullionV = makeMesh('cafe_bay_mullion_v', makeRoundedBox(0.06 * S, 1.10 * S, 0.06 * S, 0.01 * S, 1, 2.5), matWood);
    bayMullionV.position.set(L.bayX, wallBaseY + 1.18 * S, frontWallZ + 0.15 * S);
    const bayMullionH = makeMesh('cafe_bay_mullion_h', makeRoundedBox(bayW - 0.18 * S, 0.06 * S, 0.05 * S, 0.01 * S, 1, 2.5), matWood);
    bayMullionH.position.set(L.bayX, wallBaseY + 1.38 * S, frontWallZ + 0.12 * S);
    animGroup.add(bayFrame, bayGlow, bayGlass, baySill, bayMullionV, bayMullionH);

    // Striped Cafe Awning over Front Facade
    const awningW = L.wallW * 0.84;
    const stripeCount = 7;
    const stripeW = awningW / stripeCount;
    const awningY = wallBaseY + 1.98 * S;
    const awningZ = frontWallZ + 0.38 * S;
    const stripeGeo = makeRoundedBox(stripeW - 0.006 * S, 0.09 * S, 0.82 * S, 0.025 * S, 2, 2.4);
    const fringeGeo = makeRoundedBox(stripeW - 0.01 * S, 0.16 * S, 0.05 * S, 0.02 * S, 1, 2.5);
    for (let i = 0; i < stripeCount; i++) {
        const sx = -awningW * 0.5 + (i + 0.5) * stripeW;
        const mStripe = i % 2 === 0 ? matAwningA : matAwningB;
        const st = makeMesh(`cafe_awning_stripe_${i}`, stripeGeo, mStripe);
        st.position.set(sx, awningY, awningZ);
        st.rotation.x = 0.34;
        const fr = makeMesh(`cafe_awning_fringe_${i}`, fringeGeo, mStripe);
        fr.position.set(sx, awningY - 0.17 * S, awningZ + 0.38 * S);
        animGroup.add(st, fr);
    }
    stripeGeo.dispose();
    fringeGeo.dispose();
    for (const sgn of [-1, 1]) {
        const bx = sgn * (awningW * 0.45);
        makeStrutBetween(`awning_bracket_${sgn > 0 ? 'l' : 'r'}`, [bx, awningY - 0.44 * S, frontWallZ], [bx, awningY - 0.10 * S, awningZ + 0.32 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    }

    // Storefront Fascia Signboard with 512px Canvas Decal
    const fasciaW = L.wallW * 0.62;
    const fasciaBoard = markNamedPart(makeMesh('cafe_fascia_board', bakeConvexEdgeHighlight(makeRoundedBox(fasciaW, 0.44 * S, 0.14 * S, 0.03 * S, 2, 2.5)), matWood));
    fasciaBoard.position.set(0, wallBaseY + 2.34 * S, frontWallZ + 0.06 * S);
    animGroup.add(fasciaBoard);

    const fasciaDecalMat = makeCanvasDecal('mat_cafe_fascia_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3B2316';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E5B85C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 64px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ROAST & BREW', w * 0.5, h * 0.44, w - 72);
        ctx2d.fillStyle = '#E5B85C';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('ARTISAN COFFEE HOUSE', w * 0.5, h * 0.76, w - 96);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.14, transparent: false });
    mountSurfaceDecal('cafe_fascia_sign_decal', fasciaBoard, fasciaDecalMat, [fasciaW * 0.90, 0.34 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // Front Entrance Warm Sconce Lantern
    const lanternX = L.doorX - 0.64 * S;
    const lanternY = wallBaseY + 1.56 * S;
    makeStrutBetween('front_lantern_arm', [lanternX, lanternY + 0.12 * S, frontWallZ], [lanternX, lanternY + 0.12 * S, frontWallZ + 0.22 * S], 0.02 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lanternCap = makeMesh('cafe_front_lantern_cap', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.05 * S, 0.10 * S], [0, 0.12 * S]], 10), matIron);
    lanternCap.position.set(lanternX, lanternY + 0.04 * S, frontWallZ + 0.20 * S);
    const lanternCore = makeMesh('cafe_front_lantern_glow', makeRoundedBox(0.13 * S, 0.18 * S, 0.13 * S, 0.03 * S, 1, 2.4), matGlow, false);
    lanternCore.position.set(lanternX, lanternY - 0.04 * S, frontWallZ + 0.20 * S);
    animGroup.add(lanternCap, lanternCore);

    // 5. Side & Rear Windows, Flower Boxes, Back Service Door & Crates (Full 360° Detail)
    const winFrameGeo = makeRecessedPanel(0.86 * S, 0.88 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlowGeo = makeRoundedBox(0.66 * S, 0.68 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.98 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.46 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, L.wallW * 0.5 * taperAtWin + 0.02 * S, 0.15 * S, Math.PI * 0.5, -slopeX],
        [2, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0.15 * S, -Math.PI * 0.5, -slopeX],
        [3, 0.72 * S, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ]
    ]) {
        const wf = makeMesh(`cafe_win_frame_${wi}`, winFrameGeo, matWood);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`cafe_win_glow_${wi}`, winGlowGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.015 * S, winY, wz + Math.cos(ry) * 0.015 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`cafe_win_sill_${wi}`, sillGeo, matWood);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.44 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlowGeo.dispose();
    sillGeo.dispose();

    // Side Planter Boxes with Cloud-Puff Vinyl Foliage
    const planterGeo = makeRoundedBox(0.32 * S, 0.28 * S, 0.92 * S, 0.03 * S, 2, 2.5);
    const bushGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 0.95, scaleY: 0.85, scaleZ: 1.35 });
    for (const sgn of [-1, 1]) {
        const px = sgn * (L.wallW * 0.5 + 0.18 * S);
        const pBox = makeMesh(`cafe_side_planter_${sgn > 0 ? 'l' : 'r'}`, planterGeo, matWood);
        pBox.position.set(px, L.plinthH + 0.16 * S, 0.15 * S);
        const pBush = makeMesh(`cafe_side_bush_${sgn > 0 ? 'l' : 'r'}`, bushGeo, matFoliage);
        pBush.position.set(px, L.plinthH + 0.38 * S, 0.15 * S);
        animGroup.add(pBox, pBush);
    }
    planterGeo.dispose();
    bushGeo.dispose();

    // Back Service Door, Wooden Coffee Bean Crates & Rain Downspout
    const backDoor = makeMesh('cafe_back_service_door', makeRecessedPanel(0.92 * S, 1.66 * S, 0.20 * S, 0.09 * S, 0.12 * S, 0.02 * S), matWood);
    backDoor.position.set(-0.78 * S, wallBaseY + 0.84 * S, -L.wallD * 0.5 - 0.03 * S);
    backDoor.rotation.y = Math.PI;
    animGroup.add(backDoor);

    const crateA = makeMesh('cafe_back_crate_a', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.42 * S, 0.03 * S, 1, 2.5)), matWood);
    crateA.position.set(0.86 * S, L.plinthH + 0.22 * S, -L.wallD * 0.5 - 0.30 * S);
    crateA.rotation.y = 0.14;
    const crateB = makeMesh('cafe_back_crate_b', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.34 * S, 0.36 * S, 0.03 * S, 1, 2.5)), matWood);
    crateB.position.set(0.84 * S, L.plinthH + 0.58 * S, -L.wallD * 0.5 - 0.28 * S);
    crateB.rotation.y = -0.22;
    animGroup.add(crateA, crateB);

    makeStrutBetween('cafe_back_downspout', [L.wallW * 0.48, wallBaseY + 0.06 * S, -L.wallD * 0.5 - 0.06 * S], [L.wallW * 0.46, wallBaseY + L.wallH - 0.06 * S, -L.wallD * 0.5 - 0.06 * S], 0.038 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    // 6. Hero Asymmetric Accents: Rooftop Coffee Cup Sign, Roaster Chimney, Hanging Sign & Bistro Patio
    if (hasPatioAndSign) {
        // Asymmetric Roaster Flue Chimney (rear-right slope)
        const chimX = -L.wallW * 0.30;
        const chimZ = -L.wallD * 0.20;
        const chimH = (roofStyle === 'flared_gable' ? L.wallH + L.pitchH + 0.34 * S : L.wallH + L.mansardH + 0.62 * S);
        const chimney = markNamedPart(makeMesh('cafe_roaster_chimney', makeRoundedBox(0.56 * S, chimH, 0.56 * S, 0.05 * S, 2, 2.5, 0.90), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimBand = makeMesh('cafe_chimney_band', makeRoundedBox(0.62 * S, 0.12 * S, 0.62 * S, 0.025 * S, 1, 2.5), matBrass);
        chimBand.position.set(chimX, wallBaseY + chimH - 0.22 * S, chimZ);
        const chimCap = makeMesh('cafe_chimney_cap', makeRoundedBox(0.72 * S, 0.14 * S, 0.72 * S, 0.035 * S, 2, 2.5), matIron);
        chimCap.position.set(chimX, wallBaseY + chimH + 0.06 * S, chimZ);
        animGroup.add(chimney, chimBand, chimCap);

        // Giant Sculpted Rooftop Coffee Cup Sign (Hero Silhouette Focal Anchor)
        const cupX = L.wallW * 0.20;
        const cupZ = roofStyle === 'flared_gable' ? 0 : 0.22 * S;
        const cupPedY = roofTopY;
        const cupPedestal = makeMesh('cafe_roof_cup_pedestal', makeRoundedBox(0.82 * S, 0.22 * S, 0.82 * S, 0.04 * S, 2, 2.5), matWood);
        cupPedestal.position.set(cupX, cupPedY + 0.06 * S, cupZ);

        const rSaucer = 0.56 * S;
        const saucerGeo = makeLatheProfile([
            [0, 0], [rSaucer * 0.58, 0], [rSaucer, 0.09 * S], [rSaucer * 0.94, 0.13 * S], [rSaucer * 0.45, 0.06 * S], [0, 0.06 * S]
        ], 18);
        const saucerMesh = makeMesh('cafe_roof_saucer', saucerGeo, matCeramic);
        saucerMesh.position.set(cupX, cupPedY + 0.15 * S, cupZ);

        const rCup = 0.42 * S;
        const cupGeo = makeLatheProfile([
            [0, 0], [rCup * 0.55, 0], [rCup * 0.88, 0.22 * S], [rCup, 0.62 * S], [rCup * 0.92, 0.66 * S], [rCup * 0.82, 0.54 * S], [0, 0.54 * S]
        ], 18);
        const cupMesh = markNamedPart(makeMesh('cafe_roof_cup', cupGeo, matCeramic));
        cupMesh.position.set(cupX, cupPedY + 0.19 * S, cupZ);

        const coffeeFill = makeMesh('cafe_roof_espresso_fill', makeLatheProfile([[0, 0], [rCup * 0.84, 0], [rCup * 0.84, 0.05 * S], [0, 0.05 * S]], 16), matCoffee);
        coffeeFill.position.set(cupX, cupPedY + 0.72 * S, cupZ);

        const handlePts = [
            [cupX + rCup * 0.84, cupPedY + 0.68 * S, cupZ],
            [cupX + rCup * 1.38, cupPedY + 0.64 * S, cupZ],
            [cupX + rCup * 1.34, cupPedY + 0.36 * S, cupZ],
            [cupX + rCup * 0.78, cupPedY + 0.32 * S, cupZ]
        ];
        const cupHandle = makeMesh('cafe_roof_cup_handle', makeTaperedTube(handlePts, 0.065 * S, 12, 8), matCeramic);

        const steamA = makeMesh('cafe_roof_steam_a', makeTaperedTube([
            [cupX - 0.12 * S, cupPedY + 0.74 * S, cupZ],
            [cupX - 0.18 * S, cupPedY + 1.02 * S, cupZ + 0.05 * S],
            [cupX - 0.06 * S, cupPedY + 1.28 * S, cupZ - 0.04 * S],
            [cupX - 0.14 * S, cupPedY + 1.50 * S, cupZ]
        ], [0.048 * S, 0.042 * S, 0.032 * S, 0.016 * S], 12, 8), matBrass);
        const steamB = makeMesh('cafe_roof_steam_b', makeTaperedTube([
            [cupX + 0.12 * S, cupPedY + 0.74 * S, cupZ],
            [cupX + 0.20 * S, cupPedY + 0.98 * S, cupZ - 0.04 * S],
            [cupX + 0.08 * S, cupPedY + 1.22 * S, cupZ + 0.05 * S],
            [cupX + 0.16 * S, cupPedY + 1.40 * S, cupZ]
        ], [0.042 * S, 0.036 * S, 0.028 * S, 0.014 * S], 12, 8), matBrass);
        animGroup.add(cupPedestal, saucerMesh, cupMesh, coffeeFill, cupHandle, steamA, steamB);

        // Hanging Side Cafe Sign with Twin Iron Chains & 512px Cup Icon
        const signX = L.wallW * 0.5 + 0.44 * S;
        const signZ = L.wallD * 0.38;
        makeStrutBetween('cafe_sign_bracket', [L.wallW * 0.48, wallBaseY + 2.22 * S, signZ], [signX + 0.34 * S, wallBaseY + 2.22 * S, signZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('cafe_sign_brace', [L.wallW * 0.48, wallBaseY + 1.88 * S, signZ], [signX - 0.04 * S, wallBaseY + 2.22 * S, signZ], 0.020 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const hangBoard = markNamedPart(makeMesh('cafe_hanging_sign', makeRoundedBox(0.56 * S, 0.48 * S, 0.09 * S, 0.02 * S, 2, 2.5), matWood));
        hangBoard.position.set(signX, wallBaseY + 1.78 * S, signZ);
        animGroup.add(hangBoard);
        for (const dx of [-0.16 * S, 0.16 * S]) {
            makeStrutBetween(`cafe_sign_chain_${dx > 0 ? 'l' : 'r'}`, [signX + dx, wallBaseY + 2.22 * S, signZ], [signX + dx, wallBaseY + 2.00 * S, signZ], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        }
        const signIconMat = makeCanvasDecal('mat_cafe_hang_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#3B2316';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E5B85C';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(20, 20, w - 40, h - 40);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.beginPath();
            ctx2d.roundRect(148, 196, 200, 170, [16, 16, 76, 76]);
            ctx2d.fill();
            ctx2d.strokeStyle = '#FFF6E5';
            ctx2d.lineWidth = 24;
            ctx2d.beginPath();
            ctx2d.arc(356, 268, 44, -Math.PI * 0.45, Math.PI * 0.45);
            ctx2d.stroke();
            ctx2d.fillStyle = '#E5B85C';
            ctx2d.font = 'bold 54px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('CAFE', w * 0.5, 134, w - 80);
        }, { width: 512, height: 512, roughness: 0.36, metalness: 0.14, transparent: false });
        mountSurfaceDecal('cafe_hang_sign_front', hangBoard, signIconMat, [0.46 * S, 0.38 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });
        mountSurfaceDecal('cafe_hang_sign_back', hangBoard, signIconMat, [0.46 * S, 0.38 * S], { face: '-z', surfaceOffset: 0.006 * S, parent: animGroup });

        // Sidewalk Bistro Table, 2 Chairs & Coffee Mug (Strictly Clamped Inside Plinth Bounds)
        const tableX = L.wallW * 0.22;
        const tableZ = frontWallZ + 0.50 * S;
        const floorY = L.plinthH + 0.03 * S;
        const rTable = 0.32 * S;
        const bistroPed = makeMesh('cafe_bistro_pedestal', makeLatheProfile([
            [0, 0], [0.20 * S, 0], [0.16 * S, 0.06 * S], [0.045 * S, 0.14 * S], [0.045 * S, 0.64 * S], [0.14 * S, 0.68 * S], [0, 0.68 * S]
        ], 12), matIron);
        bistroPed.position.set(tableX, floorY, tableZ);
        const bistroTop = markNamedPart(makeMesh('cafe_bistro_tabletop', makeLatheProfile([
            [0, 0], [rTable, 0], [rTable, 0.05 * S], [0, 0.05 * S]
        ], 18), matWood));
        bistroTop.position.set(tableX, floorY + 0.66 * S, tableZ);
        const tableMug = makeMesh('cafe_bistro_mug', makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.048 * S, 0.09 * S], [0, 0.09 * S]
        ], 10), matCeramic);
        tableMug.position.set(tableX + 0.08 * S, floorY + 0.70 * S, tableZ - 0.05 * S);
        animGroup.add(bistroPed, bistroTop, tableMug);

        const seatGeo = makeRoundedBox(0.32 * S, 0.06 * S, 0.32 * S, 0.02 * S, 1, 2.5);
        const backGeo = makeRoundedBox(0.32 * S, 0.34 * S, 0.06 * S, 0.02 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const cx = tableX + sgn * 0.44 * S;
            const cSeat = makeMesh(`cafe_chair_seat_${sgn > 0 ? 'l' : 'r'}`, seatGeo, matWood);
            cSeat.position.set(cx, floorY + 0.42 * S, tableZ);
            const cBack = makeMesh(`cafe_chair_back_${sgn > 0 ? 'l' : 'r'}`, backGeo, matIron);
            cBack.position.set(cx + sgn * 0.14 * S, floorY + 0.60 * S, tableZ);
            cBack.rotation.y = Math.PI * 0.5;
            animGroup.add(cSeat, cBack);
            for (const lx of [-0.11 * S, 0.11 * S]) {
                for (const lz of [-0.11 * S, 0.11 * S]) {
                    makeStrutBetween(`cafe_chair_leg_${sgn > 0 ? 'l' : 'r'}_${lx > 0 ? 'p' : 'n'}_${lz > 0 ? 'f' : 'b'}`, [cx + lx, floorY, tableZ + lz], [cx + lx, floorY + 0.42 * S, tableZ + lz], 0.016 * S, matIron, { parent: animGroup, embed: 0.015 * S });
                }
            }
        }
        seatGeo.dispose();
        backGeo.dispose();

        // A-Frame Sidewalk Chalkboard Menu
        const cbX = -L.wallW * 0.37;
        const cbZ = frontWallZ + 0.52 * S;
        const cbFront = markNamedPart(makeMesh('cafe_chalkboard_front', makeRoundedBox(0.38 * S, 0.62 * S, 0.04 * S, 0.015 * S, 1, 2.5), matWood));
        cbFront.position.set(cbX, floorY + 0.30 * S, cbZ + 0.08 * S);
        cbFront.rotation.x = -0.22;
        const cbBack = makeMesh('cafe_chalkboard_back', makeRoundedBox(0.38 * S, 0.62 * S, 0.04 * S, 0.015 * S, 1, 2.5), matWood);
        cbBack.position.set(cbX, floorY + 0.30 * S, cbZ - 0.08 * S);
        cbBack.rotation.x = 0.22;
        animGroup.add(cbFront, cbBack);

        const menuDecalMat = makeCanvasDecal('mat_cafe_menu_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#262C30';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#FFF6E5';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(16, 16, w - 32, h - 32);
            ctx2d.fillStyle = '#FFBE55';
            ctx2d.font = 'bold 42px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('DAILY BREW', w * 0.5, 86, w - 56);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.fillText('ESPRESSO  $3', w * 0.5, 168, w - 56);
            ctx2d.fillText('OAT LATTE $4', w * 0.5, 224, w - 56);
            ctx2d.fillText('MATCHA    $5', w * 0.5, 280, w - 56);
            ctx2d.fillText('CROISSANT $4', w * 0.5, 336, w - 56);
        }, { width: 256, height: 384, roughness: 0.82, metalness: 0.02, transparent: false });
        mountSurfaceDecal('cafe_chalkboard_decal', cbFront, menuDecalMat, [0.30 * S, 0.48 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: cbFront });
    }

    // 7. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH + 0.03 * S, frontWallZ + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, [L.bayX, wallBaseY + 0.60 * S, frontWallZ + 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.5 + 0.06 * S, wallBaseY + 1.80 * S, L.wallD * 0.38], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_cafe_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallMesh, { name: 'col_cafe_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (roofMain) addAutoCollider(roofMain, { name: 'col_cafe_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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