// Asset: cozy_bistro_restaurant | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Miniature Collector's Bistro Restaurant Building (1–2 Floors + Patio & Exhaust)
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'cozy_bistro_restaurant',
    name: 'Cozy Bistro Restaurant Building',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'restaurant', 'bistro', 'cafe', 'shop', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_cream', options: ['terracotta_cream', 'sage_bistro', 'navy_patisserie'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        floors: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasPatioAndExhaust: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Corner Bistro', values: { colorway: 'terracotta_cream', accentColor: '', footprintWidth: 4.8, floors: 2, hasPatioAndExhaust: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Espresso Cafe', values: { colorway: 'sage_bistro', accentColor: '', footprintWidth: 4.2, floors: 1, hasPatioAndExhaust: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Patisserie House', values: { colorway: 'navy_patisserie', accentColor: '', footprintWidth: 5.4, floors: 2, hasPatioAndExhaust: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Candlelit Dinner Bistro', values: { colorway: 'terracotta_cream', accentColor: '#FF9E2C', footprintWidth: 5.1, floors: 2, hasPatioAndExhaust: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Single-Story Patio Cafe', values: { colorway: 'sage_bistro', accentColor: '#FFBE42', footprintWidth: 4.5, floors: 1, hasPatioAndExhaust: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bistro_patio_table_set', 'artisan_bakery_display_counter', 'street_vintage_lamp_post', 'gourmet_chef_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_cream', 'sage_bistro', 'navy_patisserie'], 'terracotta_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.4, 4.8);
    const floors = clampInt(options.floors, 1, 2, 2);
    const hasPatioAndExhaust = options.hasPatioAndExhaust !== undefined ? Boolean(options.hasPatioAndExhaust) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, floors, hasPatioAndExhaust, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_cream: { plaster: '#F5EBDC', timber: '#6E4726', stone: '#7C828C', roof: '#B84B39', awning: '#C93B4B', awningStripe: '#FFF6E5', glow: '#FF9E2C' },
        sage_bistro: { plaster: '#EFECE2', timber: '#5B3E26', stone: '#727A76', roof: '#3B6E52', awning: '#2F6F4E', awningStripe: '#FAF3E3', glow: '#FFBE42' },
        navy_patisserie: { plaster: '#F2EEE9', timber: '#4B3629', stone: '#68707C', roof: '#344966', awning: '#2F5FA8', awningStripe: '#FFF8EC', glow: '#FFAD3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const floor1H = 2.65 * S;
    const floor2H = floors === 2 ? 2.15 * S : 0;
    const wallH = floor1H + floor2H;
    const plinthH = 0.24 * S;
    const wallBaseY = plinthH - 0.02 * S;
    const roofBaseY = wallBaseY + wallH - 0.06 * S;
    const bldgZ = -0.40 * S;

    const L = strictLayout({
        S,
        floors,
        taper: 0.94,
        plinthW: (footprintWidth + 1.36) * S,
        plinthH,
        plinthD: 5.45 * S,
        bldgZ,
        wallW: footprintWidth * S,
        floor1H,
        floor2H,
        wallH,
        wallD: 3.50 * S,
        wallBaseY,
        roofW: (footprintWidth + 0.92) * S,
        roofD: 4.35 * S,
        pitchH: 1.78 * S,
        roofThick: 0.16 * S,
        roofSag: Math.min(0.11, roleProfile.roofSag || 0.09) * S,
        roofBaseY
    });

    const matPlaster = makeMat('mat_rest_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02, microKind: 'stone' });
    const matStone = makeMat('mat_rest_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matTimber = makeMat('mat_rest_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matRoof = makeMat('mat_rest_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matAwning = makeMat('mat_rest_awning', 'cloth_accent', { color: pal.awning, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matAwningStripe = makeMat('mat_rest_awning_stripe', 'cloth_accent', { color: pal.awningStripe, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_rest_iron', 'metal_hardware', { color: '#383E48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matBrass = makeMat('mat_rest_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, microKind: 'metal' });
    const matFoliage = makeMat('mat_rest_foliage', 'primary_surface', { color: '#4E9E44', roughness: 0.82, metalness: 0.02 });
    const matGlow = makeMat('mat_rest_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rest_plaster) matByName.mat_rest_plaster.color.set(p.plaster);
        if (matByName.mat_rest_timber) matByName.mat_rest_timber.color.set(p.timber);
        if (matByName.mat_rest_roof) matByName.mat_rest_roof.color.set(p.roof);
        if (matByName.mat_rest_awning) matByName.mat_rest_awning.color.set(p.awning);
        if (matByName.mat_rest_awning_stripe) matByName.mat_rest_awning_stripe.color.set(p.awningStripe);
        if (matByName.mat_rest_glow) {
            matByName.mat_rest_glow.color.set(g);
            setDayEmissive(matByName.mat_rest_glow, g, 0.22);
            setNightEmissive(matByName.mat_rest_glow, g, 1.50);
        }
    });

    const evalWallTaper = (yVal) => 1 - (1 - L.taper) * Math.max(0, Math.min(1, (yVal - L.wallBaseY) / L.wallH));
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.taper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.taper), L.wallH);

    const plinth = markNamedPart(makeMesh('restaurant_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const patioDeck = makeMesh('restaurant_patio_deck', makeRoundedBox(L.plinthW - 0.36 * S, 0.06 * S, L.plinthD - 0.36 * S, 0.03 * S, 1, 2.5), matPlaster);
    patioDeck.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(patioDeck);

    const wallMesh = markNamedPart(makeMesh('restaurant_walls_main', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.taper), matPlaster));
    wallMesh.position.set(0, L.wallBaseY + L.wallH * 0.5, L.bldgZ);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh('restaurant_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, 0.62 * S, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, L.wallBaseY + 0.31 * S, L.bldgZ);
    animGroup.add(stoneDado);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.02 * S, 0.24 * S, 0.03 * S, 1, 2.55, L.taper));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`bistro_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matTimber);
            pil.position.set(sx * (L.wallW * 0.48), L.wallBaseY + L.wallH * 0.5, L.bldgZ + sz * (L.wallD * 0.48));
            animGroup.add(pil);
        }
    }
    pilasterGeo.dispose();

    const roofMesh = markNamedPart(makeMesh('restaurant_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, L.roofBaseY, L.bldgZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('restaurant_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.06 * S, L.bldgZ);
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
        const g = makeMesh(`restaurant_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.wallW * 0.44), L.roofBaseY, L.bldgZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const roofVentBase = makeMesh('roof_vent_base', makeRoundedBox(0.62 * S, 0.34 * S, 0.62 * S, 0.04 * S, 1, 2.5), matIron);
    roofVentBase.position.set(L.wallW * 0.18, L.roofBaseY + L.pitchH * 0.62, L.bldgZ - L.wallD * 0.14);
    const roofVentCap = makeMesh('roof_vent_cap', makeRoundedBox(0.76 * S, 0.10 * S, 0.76 * S, 0.03 * S, 1, 2.5), matBrass);
    roofVentCap.position.set(L.wallW * 0.18, L.roofBaseY + L.pitchH * 0.62 + 0.22 * S, L.bldgZ - L.wallD * 0.14);
    animGroup.add(roofVentBase, roofVentCap);

    const frontWallZ = L.bldgZ + L.wallD * 0.5;
    const doorX = -L.wallW * 0.24;
    const doorFrame = markNamedPart(makeMesh('restaurant_front_door', makeRecessedPanel(1.22 * S, 1.88 * S, 0.26 * S, 0.11 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(doorX, L.wallBaseY + 0.94 * S, frontWallZ + 0.05 * S);
    animGroup.add(doorFrame);

    const doorStep = makeMesh('restaurant_door_step', makeRoundedBox(1.42 * S, 0.12 * S, 0.42 * S, 0.03 * S, 1, 2.5), matStone);
    doorStep.position.set(doorX, L.plinthH + 0.06 * S, frontWallZ + 0.20 * S);
    animGroup.add(doorStep);

    const doorGlassGeo = makeRoundedBox(0.38 * S, 0.76 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const handleGeo = makeRoundedBox(0.035 * S, 0.26 * S, 0.05 * S, 0.012 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const dg = makeMesh(`door_glass_${sgn > 0 ? 'l' : 'r'}`, doorGlassGeo, matGlow, false);
        dg.position.set(doorX + sgn * 0.24 * S, L.wallBaseY + 1.24 * S, frontWallZ + 0.07 * S);
        const dh = makeMesh(`door_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matBrass);
        dh.position.set(doorX + sgn * 0.07 * S, L.wallBaseY + 0.88 * S, frontWallZ + 0.14 * S);
        animGroup.add(dg, dh);
    }
    doorGlassGeo.dispose(); handleGeo.dispose();

    const sconceArmGeo = makeRoundedBox(0.10 * S, 0.14 * S, 0.16 * S, 0.02 * S, 1, 2.5);
    const sconceCapGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.06 * S, 0.08 * S], [0, 0.09 * S]], 10);
    const sconceGlowGeo = new THREE.SphereGeometry(0.075 * S, 8, 6);
    for (const sgn of [-1, 1]) {
        const sx = doorX + sgn * 0.74 * S;
        const sy = L.wallBaseY + 1.56 * S;
        const sz = frontWallZ + 0.08 * S;
        const arm = makeMesh(`wall_sconce_arm_${sgn > 0 ? 'l' : 'r'}`, sconceArmGeo, matIron);
        arm.position.set(sx, sy, sz);
        const cap = makeMesh(`wall_sconce_cap_${sgn > 0 ? 'l' : 'r'}`, sconceCapGeo, matBrass);
        cap.position.set(sx, sy + 0.05 * S, sz + 0.06 * S);
        const bulb = makeMesh(`wall_sconce_glow_${sgn > 0 ? 'l' : 'r'}`, sconceGlowGeo, matGlow, false);
        bulb.position.set(sx, sy - 0.01 * S, sz + 0.06 * S);
        animGroup.add(arm, cap, bulb);
    }
    sconceArmGeo.dispose(); sconceCapGeo.dispose(); sconceGlowGeo.dispose();

    const winX = L.wallW * 0.21;
    const win1Y = L.wallBaseY + 1.24 * S;
    const taperWin1 = evalWallTaper(win1Y);
    const frontWinZ = L.bldgZ + L.wallD * 0.5 * taperWin1 + 0.04 * S;
    const picWin = markNamedPart(makeMesh('bistro_front_window', makeRecessedPanel(1.66 * S, 1.18 * S, 0.22 * S, 0.10 * S, 0.14 * S, 0.02 * S), matTimber));
    picWin.position.set(winX, win1Y, frontWinZ);
    picWin.rotation.x = -slopeZ;
    const picGlass = makeMesh('bistro_front_window_glass', makeRoundedBox(1.42 * S, 0.94 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    picGlass.position.set(winX, win1Y, frontWinZ + 0.02 * S);
    picGlass.rotation.x = -slopeZ;
    const picMullionV = makeMesh('bistro_front_mullion_v', makeRoundedBox(0.06 * S, 0.96 * S, 0.06 * S, 0.01 * S, 1, 2.5), matTimber);
    picMullionV.position.set(winX, win1Y, frontWinZ + 0.055 * S);
    picMullionV.rotation.x = -slopeZ;
    const picSill = makeMesh('bistro_front_window_sill', makeRoundedBox(1.82 * S, 0.10 * S, 0.28 * S, 0.02 * S, 1, 2.5), matTimber);
    picSill.position.set(winX, win1Y - 0.60 * S, frontWinZ + 0.06 * S);
    animGroup.add(picWin, picGlass, picMullionV, picSill);

    const planterBox = makeMesh('front_planter_box', makeRoundedBox(1.52 * S, 0.26 * S, 0.30 * S, 0.03 * S, 1, 2.5), matTimber);
    planterBox.position.set(winX, win1Y - 0.44 * S, frontWinZ + 0.14 * S);
    animGroup.add(planterBox);
    const herbGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.85, scaleZ: 1.05 });
    for (const [hi, dx] of [[1, -0.46 * S], [2, 0], [3, 0.46 * S]]) {
        const herb = makeMesh(`front_planter_bush_${hi}`, herbGeo, matFoliage);
        herb.position.set(winX + dx, win1Y - 0.24 * S, frontWinZ + 0.15 * S);
        animGroup.add(herb);
    }
    herbGeo.dispose();

    const awningW = L.wallW * 0.88;
    const awningY = L.wallBaseY + 2.12 * S;
    const awningZ = L.bldgZ + L.wallD * 0.5 * evalWallTaper(awningY) + 0.42 * S;
    const stripeCount = 7;
    const stripeW = awningW / stripeCount;
    const stripeGeo = makeRoundedBox(stripeW - 0.012 * S, 0.11 * S, 0.92 * S, 0.025 * S, 1, 2.5);
    const valanceGeo = makeRoundedBox(stripeW - 0.012 * S, 0.18 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    for (let si = 0; si < stripeCount; si++) {
        const sx = -awningW * 0.5 + (si + 0.5) * stripeW;
        const sMat = si % 2 === 0 ? matAwning : matAwningStripe;
        const seg = makeMesh(`bistro_awning_seg_${si + 1}`, stripeGeo, sMat);
        seg.position.set(sx, awningY, awningZ);
        seg.rotation.x = 0.32;
        const val = makeMesh(`bistro_awning_valance_${si + 1}`, valanceGeo, sMat);
        val.position.set(sx, awningY - 0.20 * S, awningZ + 0.42 * S);
        animGroup.add(seg, val);
    }
    stripeGeo.dispose(); valanceGeo.dispose();

    for (const sgn of [-1, 1]) {
        const bx = sgn * (awningW * 0.44);
        makeStrutBetween(
            `awning_brace_${sgn > 0 ? 'l' : 'r'}`,
            [bx, awningY - 0.46 * S, frontWallZ - 0.02 * S],
            [bx, awningY - 0.08 * S, awningZ + 0.32 * S],
            0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const fasciaBoardY = L.wallBaseY + 2.48 * S;
    const fasciaZ = L.bldgZ + L.wallD * 0.5 * evalWallTaper(fasciaBoardY) + 0.06 * S;
    const fasciaBoard = markNamedPart(makeMesh('bistro_fascia_board', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * 0.72, 0.46 * S, 0.12 * S, 0.025 * S, 1, 2.5)), matTimber));
    fasciaBoard.position.set(0, fasciaBoardY, fasciaZ);
    animGroup.add(fasciaBoard);

    const matSignDecal = makeCanvasDecal('mat_bistro_fascia_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#241B15';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 58px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LA MAISON BISTRO', w * 0.5, h * 0.46, w - 68);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('CAFE  •  KITCHEN  •  BAKERY', w * 0.5, h * 0.78, w - 84);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.14, dayEmissive: '#FFE4B5', dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 1.05 });
    mountSurfaceDecal('bistro_facade_sign_decal', fasciaBoard, matSignDecal, [L.wallW * 0.66, 0.38 * S], { face: '+z', surfaceOffset: 0.012 * S, parent: animGroup });

    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.92 * S, 0.18 * S, 0.08 * S, 0.11 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.72 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.96 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);

    const sideWinY = L.wallBaseY + 1.44 * S;
    const taperSide1 = evalWallTaper(sideWinY);
    for (const [wi, wx, wz, ry, tilt] of [
        ['side_l', L.wallW * 0.5 * taperSide1 + 0.03 * S, L.bldgZ + 0.15 * S, Math.PI * 0.5, -slopeX],
        ['side_r', -(L.wallW * 0.5 * taperSide1 + 0.03 * S), L.bldgZ + 0.15 * S, -Math.PI * 0.5, -slopeX],
        ['rear_1', 0.85 * S, L.bldgZ - (L.wallD * 0.5 * taperSide1 + 0.03 * S), Math.PI, -slopeZ]
    ]) {
        const wf = makeMesh(`bistro_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, sideWinY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`bistro_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, sideWinY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`bistro_win_sill_${wi}`, winSillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, sideWinY - 0.46 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }

    const rearWallZ = L.bldgZ - L.wallD * 0.5;
    const rearDoor = makeMesh('rear_service_door', makeRecessedPanel(0.92 * S, 1.68 * S, 0.22 * S, 0.09 * S, 0.14 * S, 0.02 * S), matIron);
    rearDoor.position.set(-0.92 * S, L.wallBaseY + 0.84 * S, rearWallZ - 0.04 * S);
    rearDoor.rotation.y = Math.PI;
    const rearCanopy = makeMesh('rear_service_awning', makeRoundedBox(1.16 * S, 0.09 * S, 0.48 * S, 0.02 * S, 1, 2.5), matIron);
    rearCanopy.position.set(-0.92 * S, L.wallBaseY + 1.82 * S, rearWallZ - 0.24 * S);
    rearCanopy.rotation.x = -0.22;
    const acUnit = makeMesh('rear_ac_unit', makeRecessedPanel(0.68 * S, 0.46 * S, 0.34 * S, 0.06 * S, 0.06 * S, 0.02 * S), matStone);
    acUnit.position.set(0.85 * S, L.wallBaseY + 0.56 * S, rearWallZ - 0.20 * S);
    acUnit.rotation.y = Math.PI;
    animGroup.add(rearDoor, rearCanopy, acUnit);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `ac_bracket_${sgn > 0 ? 'l' : 'r'}`,
            [0.85 * S + sgn * 0.24 * S, L.wallBaseY + 0.34 * S, rearWallZ + 0.02 * S],
            [0.85 * S + sgn * 0.24 * S, L.wallBaseY + 0.34 * S, rearWallZ - 0.32 * S],
            0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S }
        );
    }

    if (floors === 2) {
        const midCorniceY = L.wallBaseY + L.floor1H;
        const taperMid = evalWallTaper(midCorniceY);
        const midCornice = makeMesh('bistro_mid_cornice', makeRoundedBox(L.wallW * taperMid + 0.18 * S, 0.16 * S, L.wallD * taperMid + 0.18 * S, 0.03 * S, 1, 2.5), matTimber);
        midCornice.position.set(0, midCorniceY, L.bldgZ);
        animGroup.add(midCornice);

        const win2Y = midCorniceY + 1.08 * S;
        const taper2 = evalWallTaper(win2Y);
        for (const [ui, wx, wz, ry, tilt] of [
            ['f_l', -L.wallW * 0.22, L.bldgZ + L.wallD * 0.5 * taper2 + 0.03 * S, 0, -slopeZ],
            ['f_r', L.wallW * 0.22, L.bldgZ + L.wallD * 0.5 * taper2 + 0.03 * S, 0, -slopeZ],
            ['b_c', 0, L.bldgZ - (L.wallD * 0.5 * taper2 + 0.03 * S), Math.PI, -slopeZ],
            ['s_l', L.wallW * 0.5 * taper2 + 0.03 * S, L.bldgZ, Math.PI * 0.5, -slopeX],
            ['s_r', -(L.wallW * 0.5 * taper2 + 0.03 * S), L.bldgZ, -Math.PI * 0.5, -slopeX]
        ]) {
            const wf = makeMesh(`upper_win_frame_${ui}`, winFrameGeo, matTimber);
            wf.position.set(wx, win2Y, wz);
            wf.rotation.set(0, ry, 0);
            wf.rotateX(tilt);
            const wg = makeMesh(`upper_win_glass_${ui}`, winGlassGeo, matGlow, false);
            wg.position.set(wx + Math.sin(ry) * 0.02 * S, win2Y, wz + Math.cos(ry) * 0.02 * S);
            wg.rotation.set(0, ry, 0);
            wg.rotateX(tilt);
            const ws = makeMesh(`upper_win_sill_${ui}`, winSillGeo, matTimber);
            ws.position.set(wx + Math.sin(ry) * 0.04 * S, win2Y - 0.46 * S, wz + Math.cos(ry) * 0.04 * S);
            ws.rotation.y = ry;
            animGroup.add(wf, wg, ws);
        }

        const balcW = L.wallW * 0.72;
        const balcY = midCorniceY + 0.22 * S;
        const balcZ = L.bldgZ + L.wallD * 0.5 * taper2 + 0.24 * S;
        const balcDeck = makeMesh('upper_balcony_deck', makeRoundedBox(balcW, 0.10 * S, 0.46 * S, 0.02 * S, 1, 2.5), matStone);
        balcDeck.position.set(0, balcY, balcZ);
        const balcTopRail = makeMesh('upper_balcony_rail', makeRoundedBox(balcW - 0.04 * S, 0.05 * S, 0.05 * S, 0.015 * S, 1, 2.5), matIron);
        balcTopRail.position.set(0, balcY + 0.46 * S, balcZ + 0.18 * S);
        animGroup.add(balcDeck, balcTopRail);

        const balusterGeo = makeRoundedBox(0.03 * S, 0.44 * S, 0.03 * S, 0.008 * S, 1, 2.5);
        for (let bi = 0; bi <= 8; bi++) {
            const bx = -balcW * 0.46 + (bi / 8) * (balcW * 0.92);
            const bal = makeMesh(`balcony_baluster_${bi + 1}`, balusterGeo, matIron);
            bal.position.set(bx, balcY + 0.24 * S, balcZ + 0.18 * S);
            animGroup.add(bal);
        }
        balusterGeo.dispose();
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `balcony_side_rail_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (balcW * 0.46), balcY + 0.46 * S, balcZ - 0.20 * S],
                [sgn * (balcW * 0.46), balcY + 0.46 * S, balcZ + 0.18 * S],
                0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S }
            );
        }
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winSillGeo.dispose();

    let exhaustTopY = L.roofBaseY + L.pitchH + 0.55 * S;
    let exhaustX = -L.wallW * 0.34;
    let exhaustZ = L.bldgZ - L.wallD * 0.24;

    if (hasPatioAndExhaust) {
        const stackH = L.wallH + L.pitchH + 0.52 * S;
        exhaustTopY = L.wallBaseY + stackH + 0.18 * S;
        const exhaustStack = markNamedPart(makeMesh('kitchen_exhaust_stack', makeRoundedBox(0.58 * S, stackH, 0.58 * S, 0.05 * S, 2, 2.5, 0.88), matStone));
        exhaustStack.position.set(exhaustX, L.wallBaseY + stackH * 0.5, exhaustZ);
        const exhaustCap = makeMesh('kitchen_exhaust_cap', makeRoundedBox(0.74 * S, 0.18 * S, 0.74 * S, 0.04 * S, 2, 2.5), matIron);
        exhaustCap.position.set(exhaustX, L.wallBaseY + stackH + 0.08 * S, exhaustZ);
        const exhaustFlue = makeMesh('kitchen_exhaust_flue', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.15 * S, 0.26 * S], [0.22 * S, 0.28 * S], [0, 0.34 * S]], 12), matBrass);
        exhaustFlue.position.set(exhaustX, L.wallBaseY + stackH + 0.14 * S, exhaustZ);
        animGroup.add(exhaustStack, exhaustCap, exhaustFlue);

        const signX = L.wallW * 0.52;
        const signArmY = L.wallBaseY + 2.28 * S;
        const signZ = frontWallZ + 0.48 * S;
        makeStrutBetween('hanging_sign_bracket', [signX - 0.12 * S, signArmY, frontWallZ - 0.04 * S], [signX + 0.52 * S, signArmY, signZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const hangingSign = markNamedPart(makeMesh('hanging_bistro_sign', makeRoundedBox(0.54 * S, 0.44 * S, 0.09 * S, 0.025 * S, 2, 2.5), matTimber));
        hangingSign.position.set(signX + 0.26 * S, signArmY - 0.44 * S, signZ - 0.14 * S);
        hangingSign.rotation.y = 0.58;
        animGroup.add(hangingSign);
        for (const dx of [-0.14 * S, 0.14 * S]) {
            const cx = signX + 0.26 * S + dx * Math.cos(0.58);
            const cz = signZ - 0.14 * S - dx * Math.sin(0.58);
            makeStrutBetween(`hanging_sign_chain_${dx > 0 ? 'l' : 'r'}`, [cx, signArmY - 0.01 * S, cz], [cx, signArmY - 0.24 * S, cz], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }

        const matHangingEmblem = makeCanvasDecal('mat_bistro_hanging_emblem', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.roof;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#FFF6E5';
            ctx2d.lineWidth = 10;
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 54px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('CAFE', w * 0.5, h * 0.52, w * 0.72);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.12 });
        mountSurfaceDecal('hanging_sign_emblem_f', hangingSign, matHangingEmblem, [0.34 * S, 0.34 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup });

        const deckTopY = L.plinthH + 0.04 * S;
        const patioZ = Math.min(L.plinthD * 0.5 - 0.58 * S, frontWallZ + 0.82 * S);
        const tableX = Math.min(L.plinthW * 0.5 - 0.78 * S, L.wallW * 0.24);

        const tableTop = markNamedPart(makeMesh('patio_table_top', makeLatheProfile([[0, 0], [0.42 * S, 0], [0.44 * S, 0.04 * S], [0.42 * S, 0.07 * S], [0, 0.07 * S]], 16), matTimber));
        tableTop.position.set(tableX, deckTopY + 0.72 * S, patioZ);
        const tablePedestal = makeMesh('patio_table_pedestal', makeLatheProfile([[0, 0], [0.24 * S, 0], [0.22 * S, 0.05 * S], [0.055 * S, 0.12 * S], [0.048 * S, 0.72 * S], [0, 0.72 * S]], 12), matIron);
        tablePedestal.position.set(tableX, deckTopY - 0.01 * S, patioZ);
        const candleBase = makeMesh('patio_candle_lamp', makeLatheProfile([[0, 0], [0.06 * S, 0], [0.05 * S, 0.05 * S], [0, 0.05 * S]], 10), matBrass);
        candleBase.position.set(tableX, deckTopY + 0.78 * S, patioZ);
        const candleGlow = makeMesh('patio_candle_glow', new THREE.SphereGeometry(0.045 * S, 8, 6), matGlow, false);
        candleGlow.position.set(tableX, deckTopY + 0.86 * S, patioZ);
        animGroup.add(tableTop, tablePedestal, candleBase, candleGlow);

        const seatGeo = makeRoundedBox(0.38 * S, 0.06 * S, 0.38 * S, 0.02 * S, 1, 2.5);
        const backGeo = makeRoundedBox(0.36 * S, 0.42 * S, 0.05 * S, 0.018 * S, 1, 2.5);
        const legGeo = makeRoundedBox(0.04 * S, 0.46 * S, 0.04 * S, 0.01 * S, 1, 2.5);
        for (const [ci, sgn] of [['l', -1], ['r', 1]]) {
            const cx = tableX + sgn * 0.56 * S;
            const cz = patioZ + 0.04 * S;
            const seat = makeMesh(`patio_chair_seat_${ci}`, seatGeo, matTimber);
            seat.position.set(cx, deckTopY + 0.44 * S, cz);
            const back = makeMesh(`patio_chair_back_${ci}`, backGeo, matTimber);
            back.position.set(cx + sgn * 0.17 * S, deckTopY + 0.66 * S, cz);
            back.rotation.y = Math.PI * 0.5;
            animGroup.add(seat, back);
            for (const lx of [-0.14 * S, 0.14 * S]) {
                for (const lz of [-0.14 * S, 0.14 * S]) {
                    const leg = makeMesh(`patio_chair_leg_${ci}_${lx > 0 ? 'p' : 'n'}_${lz > 0 ? 'f' : 'b'}`, legGeo, matIron);
                    leg.position.set(cx + lx, deckTopY + 0.22 * S, cz + lz);
                    animGroup.add(leg);
                }
            }
        }
        seatGeo.dispose(); backGeo.dispose(); legGeo.dispose();

        const easelX = Math.max(-(L.plinthW * 0.5 - 0.52 * S), -L.wallW * 0.42);
        const easelZ = Math.min(L.plinthD * 0.5 - 0.44 * S, frontWallZ + 0.72 * S);
        const easelFront = markNamedPart(makeMesh('patio_menu_easel_f', makeRoundedBox(0.46 * S, 0.72 * S, 0.05 * S, 0.015 * S, 1, 2.5), matTimber));
        easelFront.position.set(easelX, deckTopY + 0.35 * S, easelZ + 0.10 * S);
        easelFront.rotation.set(-0.24, 0.22, 0);
        const easelBack = makeMesh('patio_menu_easel_b', makeRoundedBox(0.46 * S, 0.72 * S, 0.05 * S, 0.015 * S, 1, 2.5), matTimber);
        easelBack.position.set(easelX - 0.04 * S, deckTopY + 0.35 * S, easelZ - 0.08 * S);
        easelBack.rotation.set(0.24, 0.22, 0);
        animGroup.add(easelFront, easelBack);

        const matMenuDecal = makeCanvasDecal('mat_bistro_menu_chalk', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#23282D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#FFF6E5';
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFBE42';
            ctx2d.font = 'bold 30px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('MENU', w * 0.5, 58, w - 36);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = '20px sans-serif';
            ctx2d.fillText('Soup & Bread', w * 0.5, 118, w - 36);
            ctx2d.fillText('Roast Chicken', w * 0.5, 162, w - 36);
            ctx2d.fillText('Fresh Tart', w * 0.5, 206, w - 36);
        }, { width: 256, height: 320, roughness: 0.78, metalness: 0.02 });
        mountSurfaceDecal('patio_menu_chalk_decal', easelFront, matMenuDecal, [0.38 * S, 0.58 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });
    }

    addSocket('front_entry', animGroup, [doorX, L.plinthH, frontWallZ + 0.42 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.20 * S, L.bldgZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, fasciaBoardY, fasciaZ + 0.08 * S], [0, 0, 0], { accepts: ['prop_small'] });
    if (hasPatioAndExhaust) {
        addSocket('vfx_exhaust', animGroup, [exhaustX, exhaustTopY, exhaustZ], [0, 0, 0], { accepts: ['vfx_status'] });
    }

    addAutoCollider([plinth, wallMesh], { name: 'col_restaurant_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_restaurant_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}