// Asset: cozy_corner_cafe | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Vinyl-chibi miniature corner cafe building with flared mansard/terrace roof, striped awning, patio bistro set & 512px signage.

export const meta = {
    id: 'cozy_corner_cafe',
    name: 'Cozy Corner Cafe Building',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'cafe', 'coffee_shop', 'bistro', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'latte_terracotta', options: ['latte_terracotta', 'matcha_cream', 'espresso_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'mansard_flared', options: ['mansard_flared', 'patio_terrace'] },
        hasPatioAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Latte Corner Cafe',
            values: { colorway: 'latte_terracotta', accentColor: '', footprintWidth: 4.6, roofStyle: 'mansard_flared', hasPatioAndSign: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mini Matcha Kiosk',
            values: { colorway: 'matcha_cream', accentColor: '', footprintWidth: 4.0, roofStyle: 'mansard_flared', hasPatioAndSign: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Espresso Bistro',
            values: { colorway: 'espresso_navy', accentColor: '', footprintWidth: 5.2, roofStyle: 'mansard_flared', hasPatioAndSign: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Evening Rooftop Cafe',
            values: { colorway: 'latte_terracotta', accentColor: '#FF9E2C', footprintWidth: 4.6, roofStyle: 'patio_terrace', hasPatioAndSign: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Terrace Patisserie',
            values: { colorway: 'matcha_cream', accentColor: '#FFBE42', footprintWidth: 4.9, roofStyle: 'patio_terrace', hasPatioAndSign: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['espresso_counter_bar', 'bistro_patio_table_set', 'street_cafe_lamp_post', 'delivery_coffee_scooter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['latte_terracotta', 'matcha_cream', 'espresso_navy'], 'latte_terracotta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const roofStyle = pick(options.roofStyle, ['mansard_flared', 'patio_terrace'], 'mansard_flared');
    const hasPatioAndSign = options.hasPatioAndSign !== undefined ? Boolean(options.hasPatioAndSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasPatioAndSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        latte_terracotta: {
            plaster: '#F4EAD8',
            timber: '#6F482B',
            stone: '#7C828C',
            roof: '#B6523C',
            awningA: '#C84B3B',
            awningB: '#FFF5E4',
            ceramic: '#E97A5B',
            glow: '#FF9E2C'
        },
        matcha_cream: {
            plaster: '#F5F1E3',
            timber: '#7A5434',
            stone: '#747E7A',
            roof: '#3C7A57',
            awningA: '#438961',
            awningB: '#FFF8EB',
            ceramic: '#69A87E',
            glow: '#FFBE42'
        },
        espresso_navy: {
            plaster: '#ECE6DC',
            timber: '#4E3422',
            stone: '#666E7B',
            roof: '#364F6B',
            awningA: '#2F4D72',
            awningB: '#F7EFE2',
            ceramic: '#D4A24C',
            glow: '#FFB13B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.latte_terracotta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = Math.min(0.94, Math.max(0.91, roleProfile.wallTaper || 0.94));
    const L = strictLayout({
        S,
        wallTaper,
        plinthW: (footprintWidth + 1.45) * S,
        plinthH: 0.24 * S,
        plinthD: 5.35 * S,
        bldgZ: -0.48 * S,
        wallW: footprintWidth * S,
        wallH: 2.72 * S,
        wallD: 3.45 * S,
        dadoH: 0.64 * S,
        roofW: (footprintWidth + 0.86) * S,
        roofD: 4.28 * S,
        pitchH: 1.65 * S,
        roofThick: 0.16 * S,
        roofSag: 0.09 * S,
        parapetH: 0.56 * S,
        doorX: -(footprintWidth * 0.27) * S,
        winFrontX: (footprintWidth * 0.19) * S
    });

    const matPlaster = makeMat('mat_cafe_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02, aoMode: 'warm' });
    const matStone = makeMat('mat_cafe_stone', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02 });
    const matTimber = makeMat('mat_cafe_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03 });
    const matRoof = makeMat('mat_cafe_roof', 'primary_surface', { color: pal.roof, roughness: 0.58, metalness: 0.06, microKind: 'roof_tiles' });
    const matAwningA = makeMat('mat_cafe_awning_a', 'cloth_accent', { color: pal.awningA, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matAwningB = makeMat('mat_cafe_awning_b', 'cloth_accent', { color: pal.awningB, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_cafe_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_cafe_iron', 'metal_hardware', { color: '#373D47', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matCeramic = makeMat('mat_cafe_ceramic', 'secondary_trim', { color: pal.ceramic, roughness: 0.24, metalness: 0.06 });
    const matCream = makeMat('mat_cafe_cream', 'secondary_trim', { color: '#FFF7E8', roughness: 0.34, metalness: 0.02 });
    const matFoliage = makeMat('mat_cafe_foliage', 'primary_surface', { color: '#56A846', roughness: 0.82, metalness: 0.02 });
    const matGlow = makeMat('mat_cafe_window_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.latte_terracotta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cafe_plaster) matByName.mat_cafe_plaster.color.set(p.plaster);
        if (matByName.mat_cafe_timber) matByName.mat_cafe_timber.color.set(p.timber);
        if (matByName.mat_cafe_stone) matByName.mat_cafe_stone.color.set(p.stone);
        if (matByName.mat_cafe_roof) matByName.mat_cafe_roof.color.set(p.roof);
        if (matByName.mat_cafe_awning_a) matByName.mat_cafe_awning_a.color.set(p.awningA);
        if (matByName.mat_cafe_awning_b) matByName.mat_cafe_awning_b.color.set(p.awningB);
        if (matByName.mat_cafe_ceramic) matByName.mat_cafe_ceramic.color.set(p.ceramic);
        if (matByName.mat_cafe_window_glow) {
            matByName.mat_cafe_window_glow.color.set(g);
            setDayEmissive(matByName.mat_cafe_window_glow, g, 0.24);
            setNightEmissive(matByName.mat_cafe_window_glow, g, 1.45);
        }
    });

    const evalWallTaper = (yFromWallBase) => 1 - (1 - L.wallTaper) * Math.max(0, Math.min(1, yFromWallBase / L.wallH));

    // 1. Plinth & Sidewalk Curb
    const plinth = markNamedPart(makeMesh('cafe_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const patioDeck = makeMesh('cafe_patio_inlay', makeRoundedBox(L.plinthW - 0.34 * S, 0.04 * S, L.plinthD - 0.34 * S, 0.02 * S, 1, 2.5), matPlaster);
    patioDeck.position.set(0, L.plinthH + 0.01 * S, 0);
    animGroup.add(patioDeck);

    // 2. Main Tapered Building Shell, Stone Dado, Corner Pilasters & Cornice
    const wallBaseY = L.plinthH - 0.01 * S;
    const wallMesh = markNamedPart(makeMesh('cafe_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, L.bldgZ);
    animGroup.add(wallMesh);

    const dadoMesh = makeMesh('cafe_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, L.dadoH, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone);
    dadoMesh.position.set(0, wallBaseY + L.dadoH * 0.5, L.bldgZ);
    animGroup.add(dadoMesh);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.04 * S, 0.24 * S, 0.035 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`cafe_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matTimber);
            pil.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, L.bldgZ + sz * (L.wallD * 0.48));
            animGroup.add(pil);
        }
    }
    pilasterGeo.dispose();

    const corniceY = wallBaseY + L.wallH - 0.08 * S;
    const topWallW = L.wallW * L.wallTaper;
    const topWallD = L.wallD * L.wallTaper;
    const cornice = markNamedPart(makeMesh('cafe_upper_cornice', bakeConvexEdgeHighlight(makeRoundedBox(topWallW + 0.24 * S, 0.18 * S, topWallD + 0.24 * S, 0.04 * S, 2, 2.5)), matTimber));
    cornice.position.set(0, corniceY, L.bldgZ);
    animGroup.add(cornice);

    // 3. Front Entrance Door Vestibule & Entry Lantern
    const frontWallHalfZ = L.wallD * 0.5;
    const doorD = 0.26 * S;
    const doorZ = L.bldgZ + frontWallHalfZ + 0.05 * S;
    const doorFrame = markNamedPart(makeMesh('cafe_front_door_frame', makeRecessedPanel(1.10 * S, 1.88 * S, doorD, 0.11 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(L.doorX, wallBaseY + 0.94 * S, doorZ);
    animGroup.add(doorFrame);

    const doorGlass = makeMesh('cafe_door_glass', makeRoundedBox(0.68 * S, 0.84 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    doorGlass.position.set(L.doorX, wallBaseY + 1.24 * S, doorZ + 0.01 * S);
    animGroup.add(doorGlass);

    const doorHandle = makeMesh('cafe_door_handle', makeRoundedBox(0.05 * S, 0.24 * S, 0.07 * S, 0.018 * S, 1, 2.4), matBrass);
    doorHandle.position.set(L.doorX + 0.34 * S, wallBaseY + 0.90 * S, doorZ + 0.10 * S);
    animGroup.add(doorHandle);

    const doorStep = makeMesh('cafe_door_step', makeRoundedBox(1.24 * S, 0.11 * S, 0.36 * S, 0.025 * S, 1, 2.5), matStone);
    doorStep.position.set(L.doorX, L.plinthH + 0.055 * S, doorZ + 0.20 * S);
    animGroup.add(doorStep);

    // Wall Lantern left of entrance
    const lanternX = L.doorX - 0.72 * S;
    const lanternY = wallBaseY + 1.72 * S;
    const lanternWallZ = L.bldgZ + frontWallHalfZ * evalWallTaper(1.72 * S);
    makeStrutBetween('cafe_lantern_bracket', [lanternX, lanternY + 0.14 * S, lanternWallZ - 0.02 * S], [lanternX, lanternY + 0.14 * S, lanternWallZ + 0.26 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lanternCap = makeMesh('cafe_lantern_cap', makeLatheProfile([[0, 0.09 * S], [0.11 * S, 0.02 * S], [0.12 * S, 0], [0, 0]], 10), matIron);
    lanternCap.position.set(lanternX, lanternY + 0.05 * S, lanternWallZ + 0.23 * S);
    const lanternGlobe = makeMesh('cafe_lantern_globe', makeSmoothBlob(0.09 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleY: 1.25 }), matGlow, false);
    lanternGlobe.position.set(lanternX, lanternY - 0.05 * S, lanternWallZ + 0.23 * S);
    animGroup.add(lanternCap, lanternGlobe);

    // 4. Wide Front Display Window, Mullions, Planter Box & Striped Awning
    const winW = clamp(L.wallW * 0.42, 1.45 * S, 2.15 * S, 1.85 * S);
    const winH = 1.22 * S;
    const winY = wallBaseY + 1.28 * S;
    const winBotTaper = evalWallTaper(winY - winH * 0.5 - wallBaseY);
    const winZ = L.bldgZ + frontWallHalfZ * winBotTaper + 0.06 * S;
    const frontSlopeZ = Math.atan2(frontWallHalfZ * (1 - L.wallTaper), L.wallH);

    const frontWinFrame = markNamedPart(makeMesh('cafe_display_window_frame', makeRecessedPanel(winW, winH, 0.20 * S, 0.09 * S, 0.12 * S, 0.018 * S), matTimber));
    frontWinFrame.position.set(L.winFrontX, winY, winZ);
    frontWinFrame.rotation.x = -frontSlopeZ;
    animGroup.add(frontWinFrame);

    const frontWinGlass = makeMesh('cafe_display_window_glass', makeRoundedBox(winW - 0.22 * S, winH - 0.22 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    frontWinGlass.position.set(L.winFrontX, winY, winZ + 0.01 * S);
    frontWinGlass.rotation.x = -frontSlopeZ;
    animGroup.add(frontWinGlass);

    const mullionV = makeMesh('cafe_display_mullion_v', makeRoundedBox(0.055 * S, winH - 0.18 * S, 0.055 * S, 0.012 * S, 1, 2.5), matTimber);
    mullionV.position.set(L.winFrontX, winY, winZ + 0.048 * S);
    mullionV.rotation.x = -frontSlopeZ;
    const mullionH = makeMesh('cafe_display_mullion_h', makeRoundedBox(winW - 0.18 * S, 0.055 * S, 0.048 * S, 0.012 * S, 1, 2.5), matTimber);
    mullionH.position.set(L.winFrontX, winY + 0.14 * S, winZ + 0.056 * S);
    mullionH.rotation.x = -frontSlopeZ;
    animGroup.add(mullionV, mullionH);

    const frontWinSill = makeMesh('cafe_display_window_sill', makeRoundedBox(winW + 0.16 * S, 0.10 * S, 0.28 * S, 0.025 * S, 1, 2.5), matTimber);
    frontWinSill.position.set(L.winFrontX, winY - winH * 0.5 - 0.04 * S, winZ + 0.06 * S);
    animGroup.add(frontWinSill);

    // Window Planter Box with Cloud-Puff Foliage
    const planterBox = markNamedPart(makeMesh('cafe_window_planter', makeRoundedBox(winW - 0.18 * S, 0.22 * S, 0.26 * S, 0.03 * S, 2, 2.4), matCeramic));
    planterBox.position.set(L.winFrontX, winY - winH * 0.5 - 0.16 * S, winZ + 0.16 * S);
    animGroup.add(planterBox);
    const leafPuffGeo = makeSmoothBlob(0.14 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.25, scaleY: 0.85, scaleZ: 1.05 });
    for (let i = -2; i <= 2; i++) {
        const puff = makeMesh(`cafe_planter_leaf_${i + 3}`, leafPuffGeo, matFoliage);
        puff.position.set(L.winFrontX + i * ((winW - 0.42 * S) * 0.23), winY - winH * 0.5 - 0.01 * S, winZ + 0.18 * S);
        animGroup.add(puff);
    }
    leafPuffGeo.dispose();

    // Striped Scalloped Cafe Awning over Display Window
    const awningStripes = 7;
    const awningTotalW = winW + 0.34 * S;
    const stripeW = awningTotalW / awningStripes;
    const awningY = wallBaseY + 2.02 * S;
    const awningBaseZ = L.bldgZ + frontWallHalfZ * evalWallTaper(2.02 * S);
    const stripeGeo = makeRoundedBox(stripeW - 0.008 * S, 0.075 * S, 0.82 * S, 0.02 * S, 1, 2.4);
    const valanceGeo = makeRoundedBox(stripeW - 0.008 * S, 0.16 * S, 0.06 * S, 0.022 * S, 1, 2.4);
    for (let i = 0; i < awningStripes; i++) {
        const sx = L.winFrontX - awningTotalW * 0.5 + stripeW * (i + 0.5);
        const aMat = i % 2 === 0 ? matAwningA : matAwningB;
        const slat = makeMesh(`cafe_awning_stripe_${i + 1}`, stripeGeo, aMat);
        slat.position.set(sx, awningY, awningBaseZ + 0.36 * S);
        slat.rotation.x = 0.38;
        const val = makeMesh(`cafe_awning_valance_${i + 1}`, valanceGeo, aMat);
        val.position.set(sx, awningY - 0.21 * S, awningBaseZ + 0.72 * S);
        animGroup.add(slat, val);
    }
    stripeGeo.dispose();
    valanceGeo.dispose();

    for (const sgn of [-1, 1]) {
        const armX = L.winFrontX + sgn * (awningTotalW * 0.45);
        makeStrutBetween(`cafe_awning_strut_${sgn > 0 ? 'l' : 'r'}`, [armX, awningY - 0.36 * S, awningBaseZ - 0.02 * S], [armX, awningY - 0.16 * S, awningBaseZ + 0.68 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    }

    // 5. Front Fascia Signboard with 512px Canvas Decal
    const fasciaW = L.wallW * 0.68;
    const fasciaH = 0.46 * S;
    const fasciaY = wallBaseY + 2.38 * S;
    const fasciaZ = L.bldgZ + frontWallHalfZ * evalWallTaper(2.38 * S) + 0.08 * S;
    const fasciaBoard = markNamedPart(makeMesh('cafe_fascia_signboard', bakeConvexEdgeHighlight(makeRoundedBox(fasciaW, fasciaH, 0.12 * S, 0.03 * S, 2, 2.5)), matTimber));
    fasciaBoard.position.set(0, fasciaY, fasciaZ);
    animGroup.add(fasciaBoard);

    const fasciaDecalMat = makeCanvasDecal('mat_cafe_fascia_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B221D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        // Coffee cup icon on left
        ctx2d.fillStyle = '#FFF5E4';
        ctx2d.beginPath();
        ctx2d.roundRect(42, 46, 54, 48, [4, 4, 20, 20]);
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF5E4';
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.arc(98, 68, 12, -Math.PI * 0.5, Math.PI * 0.5);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(58, 36); ctx2d.quadraticCurveTo(52, 26, 62, 18);
        ctx2d.moveTo(76, 36); ctx2d.quadraticCurveTo(70, 26, 80, 18);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CORNER CAFE', w * 0.58, h * 0.44, w * 0.72);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('ESPRESSO  •  PASTRY', w * 0.58, h * 0.76, w * 0.68);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.14 });
    mountSurfaceDecal('cafe_fascia_sign_decal', fasciaBoard, fasciaDecalMat, [fasciaW - 0.10 * S, fasciaH - 0.08 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // 6. Side & Rear Windows + Back Service Door + Exhaust Duct (4-View Polish)
    const sideWinFrameGeo = makeRecessedPanel(0.88 * S, 0.96 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const sideWinGlassGeo = makeRoundedBox(0.68 * S, 0.76 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sideSillGeo = makeRoundedBox(1.00 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const sideWinY = wallBaseY + 1.48 * S;
    const taperSide = evalWallTaper(sideWinY - 0.48 * S - wallBaseY);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, L.wallW * 0.5 * taperSide + 0.04 * S, L.bldgZ + 0.12 * S, Math.PI * 0.5, -slopeX],
        [2, -(L.wallW * 0.5 * taperSide + 0.04 * S), L.bldgZ + 0.35 * S, -Math.PI * 0.5, -slopeX],
        [3, -0.75 * S, L.bldgZ - (frontWallHalfZ * taperSide + 0.04 * S), Math.PI, -frontSlopeZ]
    ]) {
        const wf = makeMesh(`cafe_side_win_frame_${wi}`, sideWinFrameGeo, matTimber);
        wf.position.set(wx, sideWinY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`cafe_side_win_glass_${wi}`, sideWinGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.015 * S, sideWinY, wz + Math.cos(ry) * 0.015 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`cafe_side_win_sill_${wi}`, sideSillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, sideWinY - 0.49 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    sideWinFrameGeo.dispose();
    sideWinGlassGeo.dispose();
    sideSillGeo.dispose();

    // Rear service door & roaster exhaust unit on -Z
    const backWallZ = L.bldgZ - frontWallHalfZ - 0.04 * S;
    const backDoor = makeMesh('cafe_back_service_door', makeRecessedPanel(0.92 * S, 1.76 * S, 0.22 * S, 0.09 * S, 0.14 * S, 0.018 * S), matTimber);
    backDoor.position.set(0.85 * S, wallBaseY + 0.88 * S, backWallZ);
    backDoor.rotation.y = Math.PI;
    animGroup.add(backDoor);

    const acBox = makeMesh('cafe_back_roaster_vent', makeRecessedPanel(0.68 * S, 0.54 * S, 0.34 * S, 0.07 * S, 0.10 * S, 0.02 * S), matIron);
    acBox.position.set(-0.75 * S, wallBaseY + 0.42 * S, backWallZ - 0.12 * S);
    acBox.rotation.y = Math.PI;
    animGroup.add(acBox);

    const exhaustPipe = makeMesh('cafe_back_exhaust_pipe', makeTaperedTube([
        [-0.75 * S, wallBaseY + 0.66 * S, backWallZ - 0.12 * S],
        [-0.75 * S, wallBaseY + 1.55 * S, backWallZ - 0.10 * S],
        [-0.75 * S, wallBaseY + 2.48 * S, backWallZ - 0.04 * S]
    ], [0.075 * S, 0.07 * S, 0.07 * S], 12, 8), matBrass);
    animGroup.add(exhaustPipe);

    // Side Chalkboard Menu on -X Wall + Coffee Crate
    const menuWallX = -(L.wallW * 0.5 * evalWallTaper(1.15 * S) + 0.04 * S);
    const menuBoard = makeMesh('cafe_side_menu_board', makeRoundedBox(0.08 * S, 0.92 * S, 0.68 * S, 0.02 * S, 1, 2.5), matTimber);
    menuBoard.position.set(menuWallX, wallBaseY + 1.18 * S, L.bldgZ - 0.72 * S);
    animGroup.add(menuBoard);
    const menuDecalMat = makeCanvasDecal('mat_cafe_menu_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DAILY BREW', w * 0.5, 62, w * 0.8);
        ctx2d.fillStyle = '#E6C78A';
        ctx2d.font = '24px sans-serif';
        ctx2d.fillText('LATTE · MOCHA', w * 0.5, 130, w * 0.8);
        ctx2d.fillText('CROISSANT', w * 0.5, 182, w * 0.8);
    }, { width: 256, height: 256, roughness: 0.68, metalness: 0.04 });
    mountSurfaceDecal('cafe_side_menu_decal', menuBoard, menuDecalMat, [0.58 * S, 0.80 * S], { face: '-x', surfaceOffset: 0.008 * S, parent: animGroup });

    const crateX = Math.max(-(L.plinthW * 0.5 - 0.34 * S), -(L.wallW * 0.5 + 0.34 * S));
    const crate = makeMesh('cafe_coffee_crate', makeRoundedBox(0.48 * S, 0.42 * S, 0.56 * S, 0.03 * S, 1, 2.5), matTimber);
    crate.position.set(crateX, L.plinthH + 0.21 * S, L.bldgZ - 0.72 * S);
    animGroup.add(crate);

    // 7. Roof Architecture (2 Distinct Silhouettes: Flared Mansard vs Rooftop Patio Terrace)
    const roofBaseY = wallBaseY + L.wallH - 0.05 * S;
    let roofPeakY = roofBaseY + L.pitchH + 0.16 * S;

    if (roofStyle === 'mansard_flared') {
        const roofMesh = markNamedPart(makeMesh('cafe_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, roofBaseY, L.bldgZ);
        animGroup.add(roofMesh);

        const ridgeBeam = makeMesh('cafe_roof_ridge', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTimber);
        ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, L.bldgZ);
        animGroup.add(ridgeBeam);

        const gHalfD = L.wallD * 0.46;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.wallW * 0.45, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const gable = makeMesh(`cafe_roof_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
            gable.position.set(sgn * (L.wallW * 0.44), roofBaseY, L.bldgZ);
            animGroup.add(gable);
        }
        gableGeo.dispose();

        // Cute Front Dormer Window on +Z Slope
        const dormZ = L.bldgZ + L.wallD * 0.28;
        const dormY = roofBaseY + 0.66 * S;
        const dormBody = markNamedPart(makeMesh('cafe_roof_dormer', makeRoundedBox(1.06 * S, 0.86 * S, 1.05 * S, 0.04 * S, 2, 2.45), matPlaster));
        dormBody.position.set(0, dormY, dormZ);
        const dormRoof = makeMesh('cafe_dormer_cap', makeFlaredRoof(1.26 * S, 0.42 * S, 1.24 * S, 0.10 * S, 0.03 * S, { ridgeAxis: 'z' }), matRoof);
        dormRoof.position.set(0, dormY + 0.40 * S, dormZ + 0.06 * S);
        const dormWin = makeMesh('cafe_dormer_win', makeRecessedPanel(0.64 * S, 0.56 * S, 0.14 * S, 0.06 * S, 0.08 * S, 0.014 * S), matTimber);
        dormWin.position.set(0, dormY + 0.02 * S, dormZ + 0.52 * S);
        const dormGlass = makeMesh('cafe_dormer_glass', makeRoundedBox(0.48 * S, 0.40 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
        dormGlass.position.set(0, dormY + 0.02 * S, dormZ + 0.53 * S);
        animGroup.add(dormBody, dormRoof, dormWin, dormGlass);
    } else {
        // Flat Rooftop Terrace with Parapet, Pergola & Giant Vinyl Coffee Cup Signifier
        const slabY = roofBaseY + 0.06 * S;
        const roofSlab = markNamedPart(makeMesh('cafe_terrace_slab', makeRoundedBox(topWallW + 0.08 * S, 0.14 * S, topWallD + 0.08 * S, 0.03 * S, 2, 2.5), matStone));
        roofSlab.position.set(0, slabY, L.bldgZ);
        animGroup.add(roofSlab);

        const paraY = slabY + 0.07 * S + L.parapetH * 0.5;
        const paraFront = makeMesh('cafe_parapet_f', makeRoundedBox(topWallW - 0.02 * S, L.parapetH, 0.18 * S, 0.03 * S, 1, 2.5), matPlaster);
        paraFront.position.set(0, paraY, L.bldgZ + topWallD * 0.5 - 0.11 * S);
        const paraBack = makeMesh('cafe_parapet_b', makeRoundedBox(topWallW - 0.02 * S, L.parapetH, 0.18 * S, 0.03 * S, 1, 2.5), matPlaster);
        paraBack.position.set(0, paraY, L.bldgZ - topWallD * 0.5 + 0.11 * S);
        const paraLeft = makeMesh('cafe_parapet_l', makeRoundedBox(0.18 * S, L.parapetH, topWallD - 0.40 * S, 0.03 * S, 1, 2.5), matPlaster);
        paraLeft.position.set(topWallW * 0.5 - 0.11 * S, paraY, L.bldgZ);
        const paraRight = makeMesh('cafe_parapet_r', makeRoundedBox(0.18 * S, L.parapetH, topWallD - 0.40 * S, 0.03 * S, 1, 2.5), matPlaster);
        paraRight.position.set(-(topWallW * 0.5 - 0.11 * S), paraY, L.bldgZ);
        animGroup.add(paraFront, paraBack, paraLeft, paraRight);

        // Rear Rooftop Pergola Frame
        const pergPostGeo = makeRoundedBox(0.14 * S, 1.38 * S, 0.14 * S, 0.025 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-0.95 * S, 0.15 * S]) {
                const pp = makeMesh(`cafe_pergola_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pergPostGeo, matTimber);
                pp.position.set(sx * (topWallW * 0.36), slabY + 0.72 * S, L.bldgZ + sz);
                animGroup.add(pp);
            }
        }
        pergPostGeo.dispose();

        const slatGeo = makeRoundedBox(topWallW * 0.84, 0.09 * S, 0.12 * S, 0.02 * S, 1, 2.5);
        for (let k = 0; k < 5; k++) {
            const beam = makeMesh(`cafe_pergola_beam_${k + 1}`, slatGeo, matTimber);
            beam.position.set(0, slabY + 1.44 * S, L.bldgZ - 0.95 * S + k * 0.28 * S);
            animGroup.add(beam);
        }
        slatGeo.dispose();

        // Giant Rooftop Ceramic Coffee Cup Sculpture (Hero Focal Anchor)
        const cupY = slabY + 0.08 * S;
        const cupZ = L.bldgZ + 0.68 * S;
        const cupSaucer = makeMesh('cafe_roof_saucer', makeLatheProfile([[0, 0], [0.68 * S, 0], [0.84 * S, 0.12 * S], [0.58 * S, 0.14 * S], [0, 0.08 * S]], 18), matCream);
        cupSaucer.position.set(-0.22 * S, cupY, cupZ);
        const cupBody = markNamedPart(makeMesh('cafe_roof_cup', makeLatheProfile([[0, 0.06 * S], [0.44 * S, 0.08 * S], [0.56 * S, 0.42 * S], [0.62 * S, 0.96 * S], [0.54 * S, 0.98 * S], [0, 0.88 * S]], 18), matCeramic));
        cupBody.position.set(-0.22 * S, cupY, cupZ);
        const cupHandle = makeMesh('cafe_roof_cup_handle', makeTaperedTube([
            [0.32 * S, cupY + 0.76 * S, cupZ],
            [0.64 * S, cupY + 0.66 * S, cupZ],
            [0.62 * S, cupY + 0.34 * S, cupZ],
            [0.24 * S, cupY + 0.24 * S, cupZ]
        ], [0.065 * S, 0.07 * S, 0.065 * S, 0.06 * S], 12, 8), matCeramic);
        const steamPuff = makeMesh('cafe_roof_steam', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 1.35, scaleZ: 0.95 }), matCream);
        steamPuff.position.set(-0.22 * S, cupY + 1.16 * S, cupZ);
        animGroup.add(cupSaucer, cupBody, cupHandle, steamPuff);

        roofPeakY = slabY + 1.52 * S;
    }

    // 8. Potted Corner Shrubs (Clamped strictly inside Plinth)
    const potGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.22 * S, 0.34 * S], [0.24 * S, 0.38 * S], [0.18 * S, 0.38 * S], [0, 0.32 * S]], 12);
    const shrubGeo = makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.08, scaleY: 1.12, scaleZ: 1.08 });
    const cornerX = L.plinthW * 0.5 - 0.42 * S;
    const cornerFrontZ = L.plinthD * 0.5 - 0.44 * S;
    const cornerBackZ = -(L.plinthD * 0.5 - 0.44 * S);
    for (const [pi, px, pz] of [
        [1, -cornerX, cornerFrontZ],
        [2, cornerX, cornerBackZ],
        [3, -cornerX, cornerBackZ]
    ]) {
        const pot = makeMesh(`cafe_corner_pot_${pi}`, potGeo, matCeramic);
        pot.position.set(px, L.plinthH, pz);
        const shrub = makeMesh(`cafe_corner_shrub_${pi}`, shrubGeo, matFoliage);
        shrub.position.set(px, L.plinthH + 0.52 * S, pz);
        animGroup.add(pot, shrub);
    }
    potGeo.dispose();
    shrubGeo.dispose();

    // 9. Hero Asymmetry: Roaster Chimney, Hanging Espresso Sign & Sidewalk Bistro Table Set
    if (hasPatioAndSign) {
        // Rear-Right Roaster Chimney
        const chimX = L.wallW * 0.31;
        const chimZ = L.bldgZ - L.wallD * 0.25;
        const chimH = (roofStyle === 'mansard_flared' ? L.wallH + L.pitchH + 0.32 * S : L.wallH + 1.48 * S);
        const chimney = markNamedPart(makeMesh('cafe_roaster_chimney', makeRoundedBox(0.58 * S, chimH, 0.58 * S, 0.05 * S, 2, 2.5, 0.90), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCowl = makeMesh('cafe_chimney_cowl', makeRoundedBox(0.72 * S, 0.16 * S, 0.72 * S, 0.04 * S, 2, 2.5), matBrass);
        chimCowl.position.set(chimX, wallBaseY + chimH + 0.06 * S, chimZ);
        animGroup.add(chimney, chimCowl);

        // Projecting Hanging Espresso Sign on Front-Right Corner (+X, +Z)
        const signX = L.wallW * 0.46;
        const signWallZ = L.bldgZ + frontWallHalfZ * evalWallTaper(2.22 * S);
        const signCenterZ = signWallZ + 0.48 * S;
        makeStrutBetween('cafe_sign_arm', [signX, wallBaseY + 2.24 * S, signWallZ - 0.02 * S], [signX, wallBaseY + 2.24 * S, signCenterZ + 0.36 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('cafe_sign_brace', [signX, wallBaseY + 1.94 * S, signWallZ - 0.02 * S], [signX, wallBaseY + 2.24 * S, signCenterZ - 0.06 * S], 0.020 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const signDiscGeo = makeLatheProfile([[0, -0.045 * S], [0.30 * S, -0.045 * S], [0.32 * S, 0], [0.30 * S, 0.045 * S], [0, 0.045 * S]], 18);
        signDiscGeo.rotateZ(Math.PI * 0.5);
        const signBoard = markNamedPart(makeMesh('cafe_hanging_sign', signDiscGeo, matBrass));
        signBoard.position.set(signX, wallBaseY + 1.72 * S, signCenterZ);
        animGroup.add(signBoard);

        for (const dz of [-0.14 * S, 0.14 * S]) {
            makeStrutBetween(`cafe_sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, wallBaseY + 2.24 * S, signCenterZ + dz], [signX, wallBaseY + 2.00 * S, signCenterZ + dz], 0.012 * S, matIron, { parent: animGroup, embed: 0.018 * S });
        }

        const badgeDecalMat = makeCanvasDecal('mat_cafe_badge_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#3B261C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E6B84C';
            ctx2d.lineWidth = 16;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFF5E4';
            ctx2d.beginPath();
            ctx2d.roundRect(w * 0.28, h * 0.38, w * 0.44, h * 0.34, [6, 6, 36, 36]);
            ctx2d.fill();
            ctx2d.strokeStyle = '#FFF5E4';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.74, h * 0.54, w * 0.08, -Math.PI * 0.5, Math.PI * 0.5);
            ctx2d.stroke();
            ctx2d.fillStyle = '#E6B84C';
            ctx2d.font = 'bold 42px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('CAFE', w * 0.5, h * 0.28, w * 0.62);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.16 });
        mountSurfaceDecal('cafe_sign_face_l', signBoard, badgeDecalMat, [0.54 * S, 0.54 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup });
        mountSurfaceDecal('cafe_sign_face_r', signBoard, badgeDecalMat, [0.54 * S, 0.54 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup });

        // Sidewalk Bistro Table + 2 Chairs + Ceramic Cup (Strictly Clamped inside Plinth)
        const tableX = Math.min(L.plinthW * 0.5 - 0.92 * S, L.winFrontX + 0.12 * S);
        const tableZ = Math.min(L.plinthD * 0.5 - 0.68 * S, L.bldgZ + frontWallHalfZ + 0.95 * S);
        const tableBaseY = L.plinthH;

        const tablePedestal = makeMesh('cafe_bistro_table_base', makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.22 * S, 0.06 * S], [0.05 * S, 0.10 * S],
            [0.045 * S, 0.68 * S], [0.16 * S, 0.72 * S], [0, 0.72 * S]
        ], 14), matIron);
        tablePedestal.position.set(tableX, tableBaseY, tableZ);

        const tableTop = markNamedPart(makeMesh('cafe_bistro_table_top', makeLatheProfile([
            [0, 0], [0.42 * S, 0], [0.44 * S, 0.03 * S], [0.42 * S, 0.06 * S], [0, 0.06 * S]
        ], 18), matCream));
        tableTop.position.set(tableX, tableBaseY + 0.70 * S, tableZ);

        const miniCup = makeMesh('cafe_table_espresso_cup', makeLatheProfile([
            [0, 0], [0.065 * S, 0], [0.075 * S, 0.10 * S], [0.06 * S, 0.105 * S], [0, 0.08 * S]
        ], 10), matCeramic);
        miniCup.position.set(tableX - 0.10 * S, tableBaseY + 0.76 * S, tableZ + 0.06 * S);
        animGroup.add(tablePedestal, tableTop, miniCup);

        const seatGeo = makeLatheProfile([[0, 0], [0.20 * S, 0], [0.21 * S, 0.045 * S], [0, 0.045 * S]], 12);
        const backGeo = makeRoundedBox(0.34 * S, 0.32 * S, 0.045 * S, 0.015 * S, 1, 2.4);
        for (const [ci, side] of [[1, -1], [2, 1]]) {
            const cx = tableX + side * 0.56 * S;
            const cz = tableZ + 0.04 * S;
            const seat = makeMesh(`cafe_chair_seat_${ci}`, seatGeo, matTimber);
            seat.position.set(cx, tableBaseY + 0.44 * S, cz);
            const back = makeMesh(`cafe_chair_back_${ci}`, backGeo, matIron);
            back.position.set(cx + side * 0.18 * S, tableBaseY + 0.72 * S, cz);
            back.rotation.y = Math.PI * 0.5;
            animGroup.add(seat, back);
            for (const lx of [-0.12 * S, 0.12 * S]) {
                for (const lz of [-0.12 * S, 0.12 * S]) {
                    makeStrutBetween(`cafe_chair_${ci}_leg_${lx > 0 ? 'l' : 'r'}_${lz > 0 ? 'f' : 'b'}`, [cx + lx, tableBaseY, cz + lz], [cx + lx * 0.85, tableBaseY + 0.45 * S, cz + lz * 0.85], 0.016 * S, matIron, { parent: animGroup, embed: 0.012 * S });
                }
            }
        }
        seatGeo.dispose();
        backGeo.dispose();
    }

    // 10. Sockets & Analytical Collider
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH, doorZ + 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofPeakY, L.bldgZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, [L.winFrontX, winY - winH * 0.5 + 0.02 * S, winZ + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_cafe_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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