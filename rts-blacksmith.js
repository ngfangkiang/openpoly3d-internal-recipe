// Asset: rts_blacksmith | Pack: rts_base | OpenPoly3D V1.0 Recipe
// RTS Blacksmith Forge: tapered half-timbered workshop, blast furnace & chimney, open anvil bay, faction banner.
// Rig: static_diorama + skinned faction banner | 4-view vinyl_chibi diorama polish.

export const meta = {
    id: 'rts_blacksmith',
    name: 'RTS Blacksmith Forge',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.7, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'forge_glow', 'equippable_sockets'],
    sceneTags: ['building', 'rts', 'blacksmith', 'forge', 'anvil', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_iron', options: ['royal_iron', 'crimson_legion', 'emerald_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'flared_gabled', options: ['flared_gabled', 'fortified_battlement'] },
        hasForgeYardProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Iron Forge', values: { colorway: 'royal_iron', accentColor: '', footprintWidth: 4.6, roofStyle: 'flared_gabled', hasForgeYardProps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Smithy', values: { colorway: 'royal_iron', accentColor: '', footprintWidth: 4.0, roofStyle: 'flared_gabled', hasForgeYardProps: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Citadel Armory', values: { colorway: 'crimson_legion', accentColor: '', footprintWidth: 5.2, roofStyle: 'fortified_battlement', hasForgeYardProps: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Hearth', values: { colorway: 'emerald_vanguard', accentColor: '#FF7A1A', footprintWidth: 4.6, roofStyle: 'flared_gabled', hasForgeYardProps: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Fortified Bastion Forge', values: { colorway: 'crimson_legion', accentColor: '#FF9E2C', footprintWidth: 4.9, roofStyle: 'fortified_battlement', hasForgeYardProps: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_barracks', 'rts_watch_tower', 'rts_lumber_mill', 'rts_gold_mine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_iron', 'crimson_legion', 'emerald_vanguard'], 'royal_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const roofStyle = pick(options.roofStyle, ['flared_gabled', 'fortified_battlement'], 'flared_gabled');
    const hasForgeYardProps = options.hasForgeYardProps !== undefined ? Boolean(options.hasForgeYardProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasForgeYardProps, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_iron: { plaster: '#EAE0CE', timber: '#684426', stone: '#6E7682', darkStone: '#4D545E', roof: '#34527A', banner: '#2F6FD6', trim: '#D4A24C', glow: '#FF8A24', winGlow: '#FFAE42' },
        crimson_legion: { plaster: '#EFE3D5', timber: '#58351E', stone: '#686E78', darkStone: '#494E57', roof: '#8B2E38', banner: '#C93B4B', trim: '#E0AE4E', glow: '#FF6B1A', winGlow: '#FFA238' },
        emerald_vanguard: { plaster: '#E7E4D5', timber: '#5C3E24', stone: '#66726D', darkStone: '#48524E', roof: '#2E6648', banner: '#3B8C5A', trim: '#D9A84E', glow: '#FF7E22', winGlow: '#FFBC48' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_iron;
    const glowHex = resolveHex(accentColor, pal.glow);
    const winGlowHex = resolveHex(accentColor, pal.winGlow);

    const hallW = footprintWidth * 0.64 * S;
    const hallD = 3.05 * S;
    const hallH = 2.48 * S;
    const hallX = -0.62 * S;
    const hallZ = -0.42 * S;
    const furnaceW = 1.44 * S;
    const furnaceD = 1.62 * S;
    const furnaceH = 2.14 * S;
    const furnaceX = hallX + hallW * 0.5 + furnaceW * 0.5 - 0.14 * S;
    const furnaceZ = hallZ - 0.22 * S;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH: 0.24 * S,
        plinthD: 5.2 * S,
        wallBaseY: 0.22 * S,
        hallW, hallD, hallH, hallX, hallZ,
        wallTaper: roleProfile.wallTaper || 0.94,
        roofW: hallW + 0.78 * S,
        roofD: hallD + 0.78 * S,
        pitchH: 1.72 * S,
        roofThick: 0.16 * S,
        roofSag: 0.10 * S,
        furnaceW, furnaceD, furnaceH, furnaceX, furnaceZ,
        chimneyW: 0.92 * S,
        chimneyH: 2.55 * S,
        bayX: furnaceX + 0.04 * S,
        bayZ: furnaceZ + furnaceD * 0.5 + 0.78 * S,
        bayW: 1.64 * S,
        bayD: 1.66 * S,
        bayH: 1.98 * S
    });

    const matPlaster = makeMat('mat_bs_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02, weathering: 'subtle' });
    const matTimber = makeMat('mat_bs_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03, weathering: 'subtle' });
    const matStone = makeMat('mat_bs_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matDarkStone = makeMat('mat_bs_dark_stone', 'stone_mineral', { color: pal.darkStone, roughness: 0.90, metalness: 0.03, weathering: 'subtle' });
    const matRoof = makeMat('mat_bs_roof', 'primary_surface', { color: pal.roof, roughness: 0.58, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_bs_iron', 'metal_hardware', { color: '#39404A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matSteel = makeMat('mat_bs_steel', 'metal_hardware', { color: '#B4C0CC', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_bs_brass', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matBanner = makeMat('mat_bs_banner', 'cloth_accent', { color: pal.banner, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matLeather = makeMat('mat_bs_leather', 'secondary_trim', { color: '#5A3A22', roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matCoal = makeMat('mat_bs_coal', 'stone_mineral', { color: '#26292E', roughness: 0.92, metalness: 0.04 });
    const matWater = makeMat('mat_bs_water', 'glass_clear', { color: '#4FA8C8', roughness: 0.12, metalness: 0.14 });
    const matForgeCore = makeMat('mat_bs_forge_core', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matWinGlow = makeMat('mat_bs_win_glow', 'emissive_core', {
        color: winGlowHex, roughness: 0.16, metalness: 0.05,
        emissive: winGlowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: winGlowHex, dayEmissiveIntensity: 0.22, nightEmissive: winGlowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_iron;
        const g = rHex(applied.accentColor, p.glow);
        const wg = rHex(applied.accentColor, p.winGlow);
        if (matByName.mat_bs_plaster) matByName.mat_bs_plaster.color.set(p.plaster);
        if (matByName.mat_bs_timber) matByName.mat_bs_timber.color.set(p.timber);
        if (matByName.mat_bs_stone) matByName.mat_bs_stone.color.set(p.stone);
        if (matByName.mat_bs_dark_stone) matByName.mat_bs_dark_stone.color.set(p.darkStone);
        if (matByName.mat_bs_roof) matByName.mat_bs_roof.color.set(p.roof);
        if (matByName.mat_bs_banner) matByName.mat_bs_banner.color.set(p.banner);
        if (matByName.mat_bs_brass) matByName.mat_bs_brass.color.set(p.trim);
        if (matByName.mat_bs_forge_core) {
            matByName.mat_bs_forge_core.color.set(g);
            setDayEmissive(matByName.mat_bs_forge_core, g, 0.95);
            setNightEmissive(matByName.mat_bs_forge_core, g, 1.85);
        }
        if (matByName.mat_bs_win_glow) {
            matByName.mat_bs_win_glow.color.set(wg);
            setDayEmissive(matByName.mat_bs_win_glow, wg, 0.22);
            setNightEmissive(matByName.mat_bs_win_glow, wg, 1.45);
        }
    });

    // 1. Grounded Cobble Diorama Plinth & Stepped Forecourt Pad
    const plinth = markNamedPart(makeMesh('blacksmith_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matDarkStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const cobblePad = makeMesh('blacksmith_forecourt_pad', makeRoundedBox(L.plinthW - 0.36 * S, 0.05 * S, L.plinthD - 0.36 * S, 0.03 * S, 2, 2.5), matStone);
    cobblePad.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(cobblePad);

    // 2. Main Half-Timbered Workshop Hall
    const hallWalls = markNamedPart(makeMesh('blacksmith_hall_walls', makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    hallWalls.position.set(L.hallX, L.wallBaseY + L.hallH * 0.5, L.hallZ);
    animGroup.add(hallWalls);

    const stoneDado = makeMesh('blacksmith_stone_dado', makeRoundedBox(L.hallW + 0.09 * S, 0.64 * S, L.hallD + 0.09 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(L.hallX, L.wallBaseY + 0.32 * S, L.hallZ);
    animGroup.add(stoneDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.hallH + 0.04 * S, 0.22 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`hall_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(L.hallX + sx * (L.hallW * 0.47), L.wallBaseY + L.hallH * 0.5, L.hallZ + sz * (L.hallD * 0.47));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    const beltBeamFront = makeMesh('hall_timber_belt_f', makeRoundedBox(L.hallW + 0.06 * S, 0.16 * S, 0.14 * S, 0.025 * S, 1, 2.5), matTimber);
    beltBeamFront.position.set(L.hallX, L.wallBaseY + L.hallH - 0.16 * S, L.hallZ + L.hallD * 0.475);
    const beltBeamBack = makeMesh('hall_timber_belt_b', makeRoundedBox(L.hallW + 0.06 * S, 0.16 * S, 0.14 * S, 0.025 * S, 1, 2.5), matTimber);
    beltBeamBack.position.set(L.hallX, L.wallBaseY + L.hallH - 0.16 * S, L.hallZ - L.hallD * 0.475);
    animGroup.add(beltBeamFront, beltBeamBack);

    // 3. Roof Structure (Flared Gabled OR Fortified Battlement)
    const roofBaseY = L.wallBaseY + L.hallH - 0.06 * S;
    let roofPeakY = roofBaseY + L.pitchH + 0.14 * S;

    if (roofStyle === 'flared_gabled') {
        const roofMesh = markNamedPart(makeMesh('blacksmith_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(L.hallX, roofBaseY, L.hallZ);
        animGroup.add(roofMesh);

        const ridgeBeam = makeMesh('blacksmith_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.14 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
        ridgeBeam.position.set(L.hallX, roofBaseY + L.pitchH + 0.06 * S, L.hallZ);
        animGroup.add(ridgeBeam);

        for (const sx of [-1, 1]) {
            const cap = makeMesh(`ridge_iron_cap_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.28 * S, 0.28 * S, 0.03 * S, 1, 2.5), matIron);
            cap.position.set(L.hallX + sx * (L.roofW * 0.5 + 0.04 * S), roofBaseY + L.pitchH + 0.08 * S, L.hallZ);
            animGroup.add(cap);
        }

        const gHalfD = L.hallD * 0.46;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.hallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`hall_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
            g.position.set(L.hallX + sgn * (L.hallW * 0.44), roofBaseY, L.hallZ);
            animGroup.add(g);
        }
        gableGeo.dispose();

        // Top-down roof dormer vent for silhouette interest
        const dormerBox = makeMesh('roof_dormer_vent', makeRoundedBox(0.76 * S, 0.56 * S, 0.72 * S, 0.04 * S, 2, 2.5), matTimber);
        dormerBox.position.set(L.hallX - 0.35 * S, roofBaseY + 0.88 * S, L.hallZ + 0.68 * S);
        const dormerCap = makeMesh('roof_dormer_cap', makeRoundedBox(0.92 * S, 0.12 * S, 0.88 * S, 0.03 * S, 2, 2.4), matRoof);
        dormerCap.position.set(L.hallX - 0.35 * S, roofBaseY + 1.18 * S, L.hallZ + 0.72 * S);
        dormerCap.rotation.x = 0.24;
        const dormerGlow = makeMesh('roof_dormer_glow', makeRoundedBox(0.46 * S, 0.28 * S, 0.06 * S, 0.01 * S, 1, 2.5), matWinGlow, false);
        dormerGlow.position.set(L.hallX - 0.35 * S, roofBaseY + 0.88 * S, L.hallZ + 1.03 * S);
        animGroup.add(dormerBox, dormerCap, dormerGlow);
    } else {
        const deckW = L.hallW + 0.34 * S;
        const deckD = L.hallD + 0.34 * S;
        const roofDeck = markNamedPart(makeMesh('blacksmith_battlement_deck', makeRoundedBox(deckW, 0.26 * S, deckD, 0.05 * S, 2, 2.45), matDarkStone));
        roofDeck.position.set(L.hallX, roofBaseY + 0.13 * S, L.hallZ);
        animGroup.add(roofDeck);

        const innerDeck = makeMesh('blacksmith_battlement_floor', makeRoundedBox(deckW - 0.42 * S, 0.10 * S, deckD - 0.42 * S, 0.03 * S, 1, 2.5), matRoof);
        innerDeck.position.set(L.hallX, roofBaseY + 0.27 * S, L.hallZ);
        animGroup.add(innerDeck);

        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.24 * S, 0.035 * S, 2, 2.5));
        const merlonY = roofBaseY + 0.44 * S;
        for (const sz of [-1, 1]) {
            for (let i = -1; i <= 1; i++) {
                const m = makeMesh(`merlon_${sz > 0 ? 'f' : 'b'}_${i + 2}`, merlonGeo, matStone);
                m.position.set(L.hallX + i * (deckW * 0.34), merlonY, L.hallZ + sz * (deckD * 0.5 - 0.14 * S));
                animGroup.add(m);
            }
        }
        const sideMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.42 * S, 0.46 * S, 0.035 * S, 2, 2.5));
        for (const sx of [-1, 1]) {
            for (const dz of [-0.62 * S, 0.62 * S]) {
                const m = makeMesh(`merlon_side_${sx > 0 ? 'l' : 'r'}_${dz > 0 ? 'f' : 'b'}`, sideMerlonGeo, matStone);
                m.position.set(L.hallX + sx * (deckW * 0.5 - 0.14 * S), merlonY, L.hallZ + dz);
                animGroup.add(m);
            }
        }
        merlonGeo.dispose();
        sideMerlonGeo.dispose();

        // Raised armored skylight cupola
        const cupola = markNamedPart(makeMesh('blacksmith_skylight_cupola', makeRoundedBox(1.28 * S, 0.62 * S, 1.18 * S, 0.05 * S, 2, 2.45, 0.92), matStone));
        cupola.position.set(L.hallX, roofBaseY + 0.58 * S, L.hallZ);
        const cupolaRoof = makeMesh('blacksmith_cupola_roof', makeRoundedBox(1.52 * S, 0.24 * S, 1.42 * S, 0.05 * S, 2, 2.4, 0.82), matRoof);
        cupolaRoof.position.set(L.hallX, roofBaseY + 0.98 * S, L.hallZ);
        const cupolaGlow = makeMesh('blacksmith_cupola_glow', makeRoundedBox(1.32 * S, 0.24 * S, 1.22 * S, 0.02 * S, 1, 2.5), matWinGlow, false);
        cupolaGlow.position.set(L.hallX, roofBaseY + 0.62 * S, L.hallZ);
        animGroup.add(cupola, cupolaRoof, cupolaGlow);
        roofPeakY = roofBaseY + 1.12 * S;
    }

    // 4. Front Recessed Workshop Door, Porch Awning & Heraldry Crest
    const doorX = L.hallX - 0.24 * S;
    const doorZ = L.hallZ + L.hallD * 0.5 + 0.03 * S;
    const doorFrame = markNamedPart(makeMesh('blacksmith_front_door', makeRecessedPanel(1.12 * S, 1.70 * S, 0.24 * S, 0.11 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(doorX, L.wallBaseY + 0.85 * S, doorZ);
    animGroup.add(doorFrame);

    for (const dy of [-0.38 * S, 0.28 * S]) {
        const strap = makeMesh(`door_iron_strap_${dy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.82 * S, 0.07 * S, 0.04 * S, 0.01 * S, 1, 2.5), matIron);
        strap.position.set(doorX, L.wallBaseY + 0.85 * S + dy, doorZ - 0.02 * S);
        animGroup.add(strap);
    }

    const porchAwning = makeMesh('blacksmith_porch_awning', makeRoundedBox(1.56 * S, 0.12 * S, 0.72 * S, 0.03 * S, 2, 2.4), matRoof);
    porchAwning.position.set(doorX, L.wallBaseY + 1.88 * S, doorZ + 0.30 * S);
    porchAwning.rotation.x = 0.28;
    animGroup.add(porchAwning);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`porch_brace_${sx > 0 ? 'l' : 'r'}`, [doorX + sx * 0.60 * S, L.wallBaseY + 1.38 * S, doorZ - 0.04 * S], [doorX + sx * 0.60 * S, L.wallBaseY + 1.78 * S, doorZ + 0.54 * S], 0.045 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    const heraldryMat = makeCanvasDecal('mat_bs_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.banner });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18 });
    mountSurfaceDecal('blacksmith_lintel_crest', doorFrame, heraldryMat, [0.44 * S, 0.44 * S], { face: '+z', offsetUV: [0, 0.58 * S], surfaceOffset: 0.012 * S, parent: animGroup });

    // 5. Sloped Glowing Windows (Front-Right, Back, Left Side)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.82 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.62 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.88 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = L.wallBaseY + 1.44 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - L.wallBaseY) / L.hallH);
    const slopeZ = Math.atan2(L.hallD * 0.5 * (1 - L.wallTaper), L.hallH);
    const slopeX = Math.atan2(L.hallW * 0.5 * (1 - L.wallTaper), L.hallH);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, L.hallX + L.hallW * 0.26, L.hallZ + L.hallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, L.hallX, L.hallZ - L.hallD * 0.5 * taperAtWin - 0.02 * S, Math.PI, -slopeZ],
        [3, L.hallX - L.hallW * 0.5 * taperAtWin - 0.02 * S, L.hallZ, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`bs_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`bs_win_glass_${wi}`, winGlassGeo, matWinGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`bs_win_sill_${wi}`, sillGeo, matStone);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.42 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose();

    // 6. Hero Asymmetric Massing: Stone Blast Furnace, Glowing Hearth & Iron-Banded Chimney
    const furnaceBody = markNamedPart(makeMesh('blacksmith_furnace', makeRoundedBox(L.furnaceW, L.furnaceH, L.furnaceD, 0.07 * S, 2, 2.45, 0.90), matStone));
    furnaceBody.position.set(L.furnaceX, L.wallBaseY + L.furnaceH * 0.5, L.furnaceZ);
    animGroup.add(furnaceBody);

    const furnaceBaseTrim = makeMesh('furnace_base_trim', makeRoundedBox(L.furnaceW + 0.12 * S, 0.42 * S, L.furnaceD + 0.12 * S, 0.05 * S, 2, 2.5), matDarkStone);
    furnaceBaseTrim.position.set(L.furnaceX, L.wallBaseY + 0.21 * S, L.furnaceZ);
    animGroup.add(furnaceBaseTrim);

    // Recessed glowing hearth opening on front (+Z) of furnace
    const hearthZ = L.furnaceZ + L.furnaceD * 0.5 * 0.94 + 0.05 * S;
    const hearthY = L.wallBaseY + 0.92 * S;
    const hearthFrame = markNamedPart(makeMesh('forge_hearth_frame', makeRecessedPanel(0.96 * S, 0.92 * S, 0.24 * S, 0.12 * S, 0.16 * S, 0.025 * S), matDarkStone));
    hearthFrame.position.set(L.furnaceX, hearthY, hearthZ);
    animGroup.add(hearthFrame);

    const hearthGlowBack = makeMesh('forge_hearth_embers', makeRoundedBox(0.70 * S, 0.64 * S, 0.08 * S, 0.02 * S, 1, 2.5), matForgeCore, false);
    hearthGlowBack.position.set(L.furnaceX, hearthY - 0.02 * S, hearthZ - 0.03 * S);
    animGroup.add(hearthGlowBack);

    const coalGlowGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.0 });
    for (const dx of [-0.18 * S, 0.0, 0.18 * S]) {
        const ember = makeMesh(`forge_ember_${dx > 0 ? 'r' : dx < 0 ? 'l' : 'c'}`, coalGlowGeo, matForgeCore, false);
        ember.position.set(L.furnaceX + dx, hearthY - 0.26 * S, hearthZ + 0.04 * S);
        animGroup.add(ember);
    }
    coalGlowGeo.dispose();

    const hearthApron = makeMesh('forge_hearth_apron', makeRoundedBox(1.10 * S, 0.14 * S, 0.36 * S, 0.03 * S, 2, 2.5), matDarkStone);
    hearthApron.position.set(L.furnaceX, hearthY - 0.46 * S, hearthZ + 0.08 * S);
    animGroup.add(hearthApron);

    // Hearth iron grate bars physically bridged to top & bottom frame
    for (const gx of [-0.22 * S, 0, 0.22 * S]) {
        makeStrutBetween(`hearth_grate_${gx > 0 ? 'r' : gx < 0 ? 'l' : 'c'}`, [L.furnaceX + gx, hearthY - 0.38 * S, hearthZ + 0.08 * S], [L.furnaceX + gx, hearthY + 0.36 * S, hearthZ + 0.08 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }

    // Tall tapered stone chimney stack + iron collars + rain hood
    const chimBaseY = L.wallBaseY + L.furnaceH - 0.14 * S;
    const chimZ = L.furnaceZ - 0.06 * S;
    const chimney = markNamedPart(makeMesh('blacksmith_chimney', makeRoundedBox(L.chimneyW, L.chimneyH, L.chimneyW, 0.06 * S, 2, 2.45, 0.84), matStone));
    chimney.position.set(L.furnaceX, chimBaseY + L.chimneyH * 0.5, chimZ);
    animGroup.add(chimney);

    for (const [ci, frac] of [[1, 0.34], [2, 0.72]]) {
        const bandW = L.chimneyW * (1 - 0.16 * frac) + 0.08 * S;
        const band = makeMesh(`chimney_iron_band_${ci}`, bakeConvexEdgeHighlight(makeRoundedBox(bandW, 0.12 * S, bandW, 0.02 * S, 1, 2.5)), matIron);
        band.position.set(L.furnaceX, chimBaseY + L.chimneyH * frac, chimZ);
        animGroup.add(band);
    }

    const chimTopY = chimBaseY + L.chimneyH;
    const chimCap = makeMesh('blacksmith_chimney_cap', makeRoundedBox(L.chimneyW * 0.96, 0.18 * S, L.chimneyW * 0.96, 0.04 * S, 2, 2.5), matDarkStone);
    chimCap.position.set(L.furnaceX, chimTopY + 0.06 * S, chimZ);
    animGroup.add(chimCap);

    const chimFlueGlow = makeMesh('chimney_flue_glow', makeRoundedBox(L.chimneyW * 0.52, 0.08 * S, L.chimneyW * 0.52, 0.02 * S, 1, 2.5), matForgeCore, false);
    chimFlueGlow.position.set(L.furnaceX, chimTopY + 0.14 * S, chimZ);
    animGroup.add(chimFlueGlow);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(`chimney_hood_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [L.furnaceX + sx * 0.30 * S, chimTopY + 0.14 * S, chimZ + sz * 0.30 * S], [L.furnaceX + sx * 0.30 * S, chimTopY + 0.48 * S, chimZ + sz * 0.30 * S], 0.03 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
    }
    const chimHood = makeMesh('chimney_iron_hood', makeRoundedBox(L.chimneyW * 1.06, 0.16 * S, L.chimneyW * 1.06, 0.04 * S, 2, 2.4, 0.58), matIron);
    chimHood.position.set(L.furnaceX, chimTopY + 0.54 * S, chimZ);
    animGroup.add(chimHood);

    // Side Forge Bellows mounted to outer (+X) furnace wall
    const belX = L.furnaceX + L.furnaceW * 0.5 + 0.32 * S;
    const belY = L.wallBaseY + 0.88 * S;
    const bellowsStand = makeMesh('bellows_stand', makeRoundedBox(0.32 * S, 0.72 * S, 0.44 * S, 0.03 * S, 1, 2.5), matTimber);
    bellowsStand.position.set(belX, L.wallBaseY + 0.36 * S, L.furnaceZ);
    const bellowsBag = markNamedPart(makeMesh('forge_bellows', makeRoundedBox(0.56 * S, 0.32 * S, 0.66 * S, 0.06 * S, 2, 2.4, 0.84), matLeather));
    bellowsBag.position.set(belX, belY, L.furnaceZ);
    bellowsBag.rotation.z = -0.18;
    const bellowsBoardTop = makeMesh('bellows_board_top', makeRoundedBox(0.62 * S, 0.07 * S, 0.72 * S, 0.02 * S, 1, 2.5), matTimber);
    bellowsBoardTop.position.set(belX, belY + 0.16 * S, L.furnaceZ);
    bellowsBoardTop.rotation.z = -0.22;
    animGroup.add(bellowsStand, bellowsBag, bellowsBoardTop);
    makeStrutBetween('bellows_nozzle_pipe', [belX - 0.18 * S, belY - 0.02 * S, L.furnaceZ], [L.furnaceX + L.furnaceW * 0.42, belY - 0.04 * S, L.furnaceZ], 0.055 * S, matIron, { parent: animGroup, embed: 0.04 * S });

    // 7. Open-Air Forge Canopy, Hero Anvil & Quenching Trough
    const canopyPostZ = L.bayZ + L.bayD * 0.42;
    const canopyTopY = L.wallBaseY + L.bayH;
    for (const sx of [-1, 1]) {
        const px = L.bayX + sx * (L.bayW * 0.44);
        const post = makeMesh(`canopy_post_${sx > 0 ? 'r' : 'l'}`, makeRoundedBox(0.16 * S, L.bayH, 0.16 * S, 0.025 * S, 1, 2.55), matTimber);
        post.position.set(px, L.wallBaseY + L.bayH * 0.5, canopyPostZ);
        const footing = makeMesh(`canopy_foot_${sx > 0 ? 'r' : 'l'}`, makeRoundedBox(0.26 * S, 0.18 * S, 0.26 * S, 0.03 * S, 1, 2.5), matDarkStone);
        footing.position.set(px, L.wallBaseY + 0.09 * S, canopyPostZ);
        animGroup.add(post, footing);
        makeStrutBetween(`canopy_brace_${sx > 0 ? 'r' : 'l'}`, [px, canopyTopY - 0.48 * S, canopyPostZ], [px, canopyTopY - 0.04 * S, canopyPostZ - 0.42 * S], 0.04 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }
    const canopyBeam = makeMesh('canopy_front_beam', makeRoundedBox(L.bayW + 0.16 * S, 0.15 * S, 0.16 * S, 0.025 * S, 1, 2.5), matTimber);
    canopyBeam.position.set(L.bayX, canopyTopY - 0.04 * S, canopyPostZ);
    const canopyRoof = markNamedPart(makeMesh('forge_canopy_roof', makeRoundedBox(L.bayW + 0.34 * S, 0.14 * S, L.bayD + 0.28 * S, 0.04 * S, 2, 2.4), matRoof));
    canopyRoof.position.set(L.bayX, canopyTopY + 0.16 * S, L.bayZ - 0.04 * S);
    canopyRoof.rotation.x = 0.22;
    animGroup.add(canopyBeam, canopyRoof);

    // Hero Anvil on Oak Stump Block
    const anvilX = L.bayX - 0.16 * S;
    const anvilZ = L.bayZ + 0.08 * S;
    const stumpGeo = makeLatheProfile([[0, 0], [0.34 * S, 0], [0.30 * S, 0.18 * S], [0.27 * S, 0.54 * S], [0.26 * S, 0.58 * S], [0, 0.58 * S]], 12);
    const anvilStump = makeMesh('anvil_oak_stump', stumpGeo, matTimber);
    anvilStump.position.set(anvilX, L.plinthH + 0.02 * S, anvilZ);
    const stumpBand = makeMesh('anvil_stump_band', makeLatheProfile([[0, 0], [0.295 * S, 0], [0.295 * S, 0.08 * S], [0, 0.08 * S]], 12), matIron);
    stumpBand.position.set(anvilX, L.plinthH + 0.42 * S, anvilZ);
    animGroup.add(anvilStump, stumpBand);

    const anvilPts = [
        [-0.36 * S, 0], [0.32 * S, 0], [0.26 * S, 0.12 * S], [0.16 * S, 0.16 * S],
        [0.18 * S, 0.30 * S], [0.46 * S, 0.40 * S], [0.18 * S, 0.44 * S],
        [-0.38 * S, 0.44 * S], [-0.40 * S, 0.32 * S], [-0.22 * S, 0.26 * S],
        [-0.22 * S, 0.14 * S], [-0.32 * S, 0.10 * S]
    ];
    const anvilGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(anvilPts, 0.28 * S, 0.024 * S, { axis: 'z', cornerRadius: 0.015 * S }));
    const anvilMesh = markNamedPart(makeMesh('blacksmith_anvil', anvilGeo, matIron));
    anvilMesh.position.set(anvilX, L.plinthH + 0.58 * S, anvilZ);
    animGroup.add(anvilMesh);

    const hotIngot = makeMesh('anvil_hot_ingot', makeRoundedBox(0.26 * S, 0.06 * S, 0.11 * S, 0.015 * S, 1, 2.5), matForgeCore, false);
    hotIngot.position.set(anvilX - 0.04 * S, L.plinthH + 1.04 * S, anvilZ);
    hotIngot.rotation.y = 0.24;
    const hammerHead = makeMesh('smith_hammer_head', makeRoundedBox(0.14 * S, 0.08 * S, 0.08 * S, 0.015 * S, 1, 2.5), matSteel);
    hammerHead.position.set(anvilX - 0.24 * S, L.plinthH + 1.06 * S, anvilZ + 0.04 * S);
    hammerHead.rotation.y = -0.55;
    makeStrutBetween('smith_hammer_handle', [anvilX - 0.24 * S, L.plinthH + 1.06 * S, anvilZ + 0.04 * S], [anvilX - 0.36 * S, L.plinthH + 1.05 * S, anvilZ - 0.22 * S], 0.02 * S, matTimber, { parent: animGroup, embed: 0.015 * S });
    animGroup.add(hotIngot, hammerHead);

    // Quenching Water Trough
    const troughX = L.bayX + 0.52 * S;
    const troughZ = L.bayZ + 0.18 * S;
    const troughMesh = markNamedPart(makeMesh('quench_trough', makeRecessedPanel(0.46 * S, 0.54 * S, 0.78 * S, 0.06 * S, 0.16 * S, 0.02 * S, { upAxis: '+y' }), matTimber));
    troughMesh.position.set(troughX, L.plinthH + 0.29 * S, troughZ);
    const troughWater = makeMesh('quench_water', makeRoundedBox(0.32 * S, 0.04 * S, 0.64 * S, 0.01 * S, 1, 2.5), matWater, false);
    troughWater.position.set(troughX, L.plinthH + 0.46 * S, troughZ);
    animGroup.add(troughMesh, troughWater);

    // 8. Skinned RTS Faction War Banner (Front-Left Corner of Plinth)
    const poleX = L.hallX - L.hallW * 0.5 - 0.26 * S;
    const poleZ = L.hallZ + L.hallD * 0.5 - 0.10 * S;
    const poleH = 3.55 * S;
    makeStrutBetween('banner_flagpole', [poleX, L.plinthH, poleZ], [poleX, L.plinthH + poleH, poleZ], 0.045 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
    const poleBase = makeMesh('banner_pole_base', makeRoundedBox(0.28 * S, 0.20 * S, 0.28 * S, 0.03 * S, 1, 2.5), matDarkStone);
    poleBase.position.set(poleX, L.plinthH + 0.10 * S, poleZ);
    const poleFinial = makeMesh('banner_pole_finial', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 1.5 }), matBrass);
    poleFinial.position.set(poleX, L.plinthH + poleH + 0.08 * S, poleZ);
    makeStrutBetween('banner_crossbar', [poleX - 0.04 * S, L.plinthH + poleH - 0.16 * S, poleZ], [poleX + 0.76 * S, L.plinthH + poleH - 0.16 * S, poleZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    animGroup.add(poleBase, poleFinial);

    const flagGeo = makeSubdividedSheet(0.66 * S, 1.16 * S, 0.024 * S, {
        segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.68,
        curveZ: 0.08 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
    });
    const flagRig = bindAutoSkinByAxis('flag_banner', flagGeo, matBanner, {
        boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: animGroup
    });
    flagRig.group.position.set(poleX + 0.38 * S, L.plinthH + poleH - 0.18 * S, poleZ);
    flagRig.mesh.receiveShadow = false;

    // 9. Back-3/4 Details: Rear Firewood Stack, Lean-to Eave & Water Barrel
    const rearZ = L.hallZ - L.hallD * 0.5 - 0.24 * S;
    const woodRackFrame = makeMesh('rear_firewood_rack', makeRoundedBox(1.24 * S, 0.08 * S, 0.42 * S, 0.02 * S, 1, 2.5), matTimber);
    woodRackFrame.position.set(L.hallX - 0.35 * S, L.plinthH + 0.06 * S, rearZ);
    animGroup.add(woodRackFrame);

    const logGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.09 * S, 0.38 * S], [0, 0.38 * S]], 8);
    for (let row = 0; row < 2; row++) {
        const count = row === 0 ? 5 : 4;
        for (let i = 0; i < count; i++) {
            const log = makeMesh(`rear_log_${row}_${i}`, logGeo, matTimber);
            const lx = L.hallX - 0.35 * S + (i - (count - 1) * 0.5) * 0.21 * S;
            const ly = L.plinthH + 0.18 * S + row * 0.16 * S;
            log.position.set(lx, ly, rearZ - 0.19 * S);
            log.rotation.x = Math.PI * 0.5;
            log.rotation.z = (rand() - 0.5) * 0.08;
            animGroup.add(log);
        }
    }
    logGeo.dispose();

    const rearBarrelGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.28 * S, 0.28 * S], [0.28 * S, 0.52 * S], [0.22 * S, 0.74 * S], [0, 0.74 * S]], 12);
    const rearBarrel = makeMesh('rear_water_barrel', rearBarrelGeo, matTimber);
    rearBarrel.position.set(L.hallX + 0.72 * S, L.plinthH + 0.02 * S, rearZ);
    const rearButtress = makeMesh('rear_stone_buttress', makeRoundedBox(0.36 * S, 1.55 * S, 0.44 * S, 0.04 * S, 2, 2.5, 0.74), matStone);
    rearButtress.position.set(L.furnaceX - 0.18 * S, L.wallBaseY + 0.775 * S, L.furnaceZ - L.furnaceD * 0.5 - 0.12 * S);
    animGroup.add(rearBarrel, rearButtress);

    // 10. Optional Forge Yard Props (Weapon Rack, Grindstone, Hanging Sign, Coal Tub)
    if (hasForgeYardProps) {
        // Weapon Rack (Front-Left Forecourt)
        const rackX = L.hallX - L.hallW * 0.26;
        const rackZ = L.hallZ + L.hallD * 0.5 + 0.78 * S;
        const rackBase = markNamedPart(makeMesh('forge_weapon_rack', makeRoundedBox(1.12 * S, 0.12 * S, 0.42 * S, 0.025 * S, 1, 2.5), matTimber));
        rackBase.position.set(rackX, L.plinthH + 0.08 * S, rackZ);
        animGroup.add(rackBase);
        for (const sx of [-1, 1]) {
            makeStrutBetween(`rack_post_${sx > 0 ? 'r' : 'l'}`, [rackX + sx * 0.48 * S, L.plinthH + 0.10 * S, rackZ], [rackX + sx * 0.48 * S, L.plinthH + 1.04 * S, rackZ], 0.04 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }
        makeStrutBetween('rack_top_bar', [rackX - 0.50 * S, L.plinthH + 0.88 * S, rackZ], [rackX + 0.50 * S, L.plinthH + 0.88 * S, rackZ], 0.035 * S, matTimber, { parent: animGroup, embed: 0.02 * S });

        for (const [si, dx] of [[1, -0.26 * S], [2, -0.02 * S]]) {
            const blade = makeMesh(`rack_sword_blade_${si}`, makeRoundedBox(0.08 * S, 0.76 * S, 0.025 * S, 0.008 * S, 1, 2.5, 0.55), matSteel);
            blade.position.set(rackX + dx, L.plinthH + 0.56 * S, rackZ + 0.04 * S);
            blade.rotation.x = -0.10;
            const guard = makeMesh(`rack_sword_guard_${si}`, makeRoundedBox(0.22 * S, 0.05 * S, 0.05 * S, 0.01 * S, 1, 2.5), matBrass);
            guard.position.set(rackX + dx, L.plinthH + 0.92 * S, rackZ + 0.01 * S);
            animGroup.add(blade, guard);
        }
        const shieldGeo = makeLatheProfile([[0, 0], [0.28 * S, 0], [0.28 * S, 0.05 * S], [0.10 * S, 0.09 * S], [0, 0.10 * S]], 12);
        const rackShield = makeMesh('rack_round_shield', shieldGeo, matBanner);
        rackShield.position.set(rackX + 0.28 * S, L.plinthH + 0.50 * S, rackZ + 0.08 * S);
        rackShield.rotation.x = Math.PI * 0.5 - 0.18;
        const shieldBoss = makeMesh('rack_shield_boss', makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
        shieldBoss.position.set(rackX + 0.28 * S, L.plinthH + 0.50 * S, rackZ + 0.16 * S);
        animGroup.add(rackShield, shieldBoss);

        // Foot-Powered Grindstone (Front-Center)
        const grindX = L.hallX + 0.72 * S;
        const grindZ = L.hallZ + L.hallD * 0.5 + 0.78 * S;
        const grindBase = makeMesh('grindstone_frame', makeRoundedBox(0.68 * S, 0.10 * S, 0.46 * S, 0.02 * S, 1, 2.5), matTimber);
        grindBase.position.set(grindX, L.plinthH + 0.07 * S, grindZ);
        for (const sx of [-1, 1]) {
            makeStrutBetween(`grind_leg_${sx > 0 ? 'r' : 'l'}`, [grindX + sx * 0.24 * S, L.plinthH + 0.08 * S, grindZ], [grindX + sx * 0.20 * S, L.plinthH + 0.56 * S, grindZ], 0.04 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }
        const wheelGeo = makeLatheProfile([[0, -0.09 * S], [0.30 * S, -0.09 * S], [0.30 * S, 0.09 * S], [0, 0.09 * S]], 16);
        const grindWheel = markNamedPart(makeMesh('forge_grindstone', wheelGeo, matStone));
        grindWheel.position.set(grindX, L.plinthH + 0.52 * S, grindZ);
        grindWheel.rotation.z = Math.PI * 0.5;
        makeStrutBetween('grind_axle', [grindX - 0.28 * S, L.plinthH + 0.52 * S, grindZ], [grindX + 0.32 * S, L.plinthH + 0.52 * S, grindZ], 0.025 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        animGroup.add(grindBase, grindWheel);

        // Coal Tub near Furnace Hearth
        const tubX = L.furnaceX - 0.52 * S;
        const tubZ = L.furnaceZ + L.furnaceD * 0.5 + 0.34 * S;
        const coalTub = makeMesh('forge_coal_tub', makeLatheProfile([[0, 0], [0.24 * S, 0], [0.28 * S, 0.36 * S], [0, 0.36 * S]], 10), matTimber);
        coalTub.position.set(tubX, L.plinthH + 0.02 * S, tubZ);
        const coalHeap = makeMesh('forge_coal_heap', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleY: 0.65 }), matCoal);
        coalHeap.position.set(tubX, L.plinthH + 0.36 * S, tubZ);
        animGroup.add(coalTub, coalHeap);

        // Hanging Anvil Signboard with Twin Iron Chains & 512px Painted Crest
        const signX = L.hallX + L.hallW * 0.44;
        const signWallZ = L.hallZ + L.hallD * 0.5;
        const signBoardZ = signWallZ + 0.44 * S;
        makeStrutBetween('sign_bracket_arm', [signX, L.wallBaseY + 2.12 * S, signWallZ - 0.06 * S], [signX, L.wallBaseY + 2.12 * S, signBoardZ + 0.32 * S], 0.03 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('blacksmith_hanging_sign', makeRoundedBox(0.10 * S, 0.48 * S, 0.64 * S, 0.02 * S, 2, 2.5), matTimber));
        signBoard.position.set(signX, L.wallBaseY + 1.66 * S, signBoardZ);
        animGroup.add(signBoard);
        for (const dz of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, L.wallBaseY + 2.12 * S, signBoardZ + dz], [signX, L.wallBaseY + 1.88 * S, signBoardZ + dz], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }

        const signDecalMat = makeCanvasDecal('mat_bs_sign_anvil', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.timber;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E6B84C';
            ctx2d.lineWidth = 18;
            ctx2d.strokeRect(22, 22, w - 44, h - 44);
            ctx2d.fillStyle = '#F2C14E';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.18, h * 0.44);
            ctx2d.lineTo(w * 0.84, h * 0.44);
            ctx2d.lineTo(w * 0.68, h * 0.56);
            ctx2d.lineTo(w * 0.64, h * 0.74);
            ctx2d.lineTo(w * 0.74, h * 0.82);
            ctx2d.lineTo(w * 0.26, h * 0.82);
            ctx2d.lineTo(w * 0.36, h * 0.74);
            ctx2d.lineTo(w * 0.34, h * 0.56);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('FORGE', w * 0.5, h * 0.30, w * 0.76);
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.15 });
        mountSurfaceDecal('sign_decal_l', signBoard, signDecalMat, [0.54 * S, 0.38 * S], { face: '+x', surfaceOffset: 0.008 * S, parent: animGroup });
        mountSurfaceDecal('sign_decal_r', signBoard, signDecalMat, [0.54 * S, 0.38 * S], { face: '-x', surfaceOffset: 0.008 * S, parent: animGroup });
    }

    // 11. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [doorX, L.plinthH, doorZ + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.hallX, roofPeakY + 0.04 * S, L.hallZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [L.furnaceX, chimTopY + 0.64 * S, chimZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });
    addSocket('wall_mount', animGroup, [L.hallX - L.hallW * 0.36, L.wallBaseY + 1.50 * S, doorZ + 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'shield'] });

    addAutoCollider([hallWalls, stoneDado], { name: 'col_blacksmith_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([furnaceBody, chimney], { name: 'col_blacksmith_furnace', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(plinth, { name: 'col_blacksmith_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}