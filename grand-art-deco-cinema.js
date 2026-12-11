// Asset: grand_art_deco_cinema | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'grand_art_deco_cinema',
    name: 'Grand Art Deco Cinema Landmark',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'public_venue'],
    sceneTags: ['cinema', 'theater', 'landmark', 'art_deco', 'marquee', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_gold', options: ['crimson_gold', 'midnight_cyan', 'cream_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        hasSidePosters: { type: 'boolean', group: 'structure', default: true },
        hasRoofSpotlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Gold Palace',
            values: { colorway: 'crimson_gold', accentColor: '', towerHeightRatio: 1.0, hasSidePosters: true, hasRoofSpotlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Classic Matinee Theater',
            values: { colorway: 'cream_amber', accentColor: '', towerHeightRatio: 0.92, hasSidePosters: false, hasRoofSpotlights: false, nightMode: false, scale: 0.94 }
        },
        grand_max: {
            label: 'Grand Premiere Landmark',
            values: { colorway: 'crimson_gold', accentColor: '#FF9E2C', towerHeightRatio: 1.16, hasSidePosters: true, hasRoofSpotlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Midnight Neon Premiere',
            values: { colorway: 'midnight_cyan', accentColor: '#00E5FF', towerHeightRatio: 1.04, hasSidePosters: true, hasRoofSpotlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Noir Deco Cinema',
            values: { colorway: 'midnight_cyan', accentColor: '#FF3B6B', towerHeightRatio: 1.08, hasSidePosters: true, hasRoofSpotlights: false, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['art_deco_ticket_kiosk', 'vintage_movie_poster_stand', 'city_premiere_limousine', 'neon_cinema_streetlamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeFaceted,
        makeStrutBetween, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_gold', 'midnight_cyan', 'cream_amber'], 'crimson_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeightRatio = clamp(options.towerHeightRatio, 0.88, 1.16, 1.0);
    const hasSidePosters = options.hasSidePosters !== undefined ? Boolean(options.hasSidePosters) : true;
    const hasRoofSpotlights = options.hasRoofSpotlights !== undefined ? Boolean(options.hasRoofSpotlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeightRatio, hasSidePosters, hasRoofSpotlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crimson_gold: { wall: '#EFE4D2', stone: '#3A3E48', trim: '#D4A24C', velvet: '#B82E3E', iron: '#2A303A', glow: '#FF9E2C' },
        midnight_cyan: { wall: '#2E3646', stone: '#1D222C', trim: '#C2CDD8', velvet: '#2F6FD6', iron: '#181C24', glow: '#00E5FF' },
        cream_amber: { wall: '#E8DEC8', stone: '#585046', trim: '#C98A3E', velvet: '#8C3B32', iron: '#3A332C', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        plinthW: 15.8 * S,
        plinthH: 0.90 * S,
        plinthD: 18.6 * S,
        hallW: 13.6 * S,
        hallH: 12.6 * S,
        hallD: 15.2 * S,
        hallZ: -0.6 * S,
        atticW: 12.4 * S,
        atticH: 3.1 * S,
        atticD: 14.0 * S,
        marqueeW: 9.6 * S,
        marqueeH: 1.85 * S,
        marqueeD: 3.6 * S,
        marqueeY: 5.55 * S,
        towerW: 3.8 * S,
        towerH: 8.2 * S * towerHeightRatio,
        towerD: 3.2 * S,
        spireH: 2.2 * S * towerHeightRatio,
        hasSidePosters: hasSidePosters ? 1 : 0,
        hasRoofSpotlights: hasRoofSpotlights ? 1 : 0
    });

    const hallBaseY = L.plinthH - 0.04 * S;
    const hallTopY = hallBaseY + L.hallH;
    const hallFrontZ = L.hallZ + L.hallD * 0.5;
    const hallRearZ = L.hallZ - L.hallD * 0.5;
    const atticTopY = hallTopY + L.atticH - 0.04 * S;
    const towerZ = hallFrontZ - L.towerD * 0.42;
    const towerTopY = atticTopY + L.towerH - 0.06 * S;

    const matWall = makeMat('mat_cinema_wall', 'stone_mineral', { color: pal.wall, roughness: 0.86, metalness: 0.02 });
    const matStone = makeMat('mat_cinema_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.04 });
    const matBrass = makeMat('mat_cinema_brass', 'metal_hardware', { color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_cinema_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82 });
    const matVelvet = makeMat('mat_cinema_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_cinema_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_cinema_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cinema_wall) matByName.mat_cinema_wall.color.set(p.wall);
        if (matByName.mat_cinema_stone) matByName.mat_cinema_stone.color.set(p.stone);
        if (matByName.mat_cinema_brass) matByName.mat_cinema_brass.color.set(p.trim);
        if (matByName.mat_cinema_iron) matByName.mat_cinema_iron.color.set(p.iron);
        if (matByName.mat_cinema_velvet) matByName.mat_cinema_velvet.color.set(p.velvet);
        if (matByName.mat_cinema_glow) {
            matByName.mat_cinema_glow.color.set(g);
            setDayEmissive(matByName.mat_cinema_glow, g, 0.35);
            setNightEmissive(matByName.mat_cinema_glow, g, 1.65);
        }
        for (const dName of ['mat_cinema_marquee_front', 'mat_cinema_marquee_side', 'mat_cinema_blade_sign', 'mat_cinema_poster_l', 'mat_cinema_poster_r']) {
            if (matByName[dName]) {
                setDayEmissive(matByName[dName], g, 0.24);
                setNightEmissive(matByName[dName], g, 1.25);
            }
        }
    });

    // 1. Plinth, Sidewalk Terrace & Red Carpet
    const plinth = markNamedPart(makeMesh('cinema_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, L.smooth), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const stepSlab = makeMesh('cinema_entry_step', makeRoundedBox(8.6 * S, 0.42 * S, 2.2 * S, 0.08 * S, 1, L.smooth), matWall);
    stepSlab.position.set(0, 0.21 * S, L.plinthD * 0.5 + 0.65 * S);
    animGroup.add(stepSlab);

    const carpet = markNamedPart(makeMesh('cinema_red_carpet', makeRoundedBox(4.0 * S, 0.06 * S, 4.4 * S, 0.02 * S, 1, L.smooth), matVelvet));
    carpet.position.set(0, L.plinthH + 0.03 * S, hallFrontZ + 1.55 * S);
    animGroup.add(carpet);

    const carpetTrimGeo = makeRoundedBox(0.14 * S, 0.08 * S, 4.44 * S, 0.02 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        const cTrim = makeMesh(`cinema_carpet_trim_${sx > 0 ? 'l' : 'r'}`, carpetTrimGeo, matBrass);
        cTrim.position.set(sx * 2.04 * S, L.plinthH + 0.04 * S, hallFrontZ + 1.55 * S);
        animGroup.add(cTrim);
    }
    carpetTrimGeo.dispose();

    // 2. Main Auditorium Hall, Dado Band & Cornices
    const hallBody = markNamedPart(makeMesh('cinema_main_hall', bakeConvexEdgeHighlight(makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.18 * S, 2, L.smooth)), matWall));
    hallBody.position.set(0, hallBaseY + L.hallH * 0.5, L.hallZ);
    animGroup.add(hallBody);

    const dadoBand = makeMesh('cinema_base_dado', makeRoundedBox(L.hallW + 0.24 * S, 1.65 * S, L.hallD + 0.24 * S, 0.10 * S, 1, L.smooth), matStone);
    dadoBand.position.set(0, hallBaseY + 0.82 * S, L.hallZ);
    animGroup.add(dadoBand);

    const mainCornice = markNamedPart(makeMesh('cinema_main_cornice', makeRoundedBox(L.hallW + 0.58 * S, 0.56 * S, L.hallD + 0.58 * S, 0.10 * S, 1, L.smooth), matBrass));
    mainCornice.position.set(0, hallTopY - 0.18 * S, L.hallZ);
    animGroup.add(mainCornice);

    const midBand = makeMesh('cinema_facade_belt', makeRoundedBox(L.hallW + 0.34 * S, 0.34 * S, L.hallD + 0.34 * S, 0.06 * S, 1, L.smooth), matBrass);
    midBand.position.set(0, hallBaseY + 7.2 * S, L.hallZ);
    animGroup.add(midBand);

    // 3. Recessed Grand Lobby Vestibule, Doors & Art Deco Ticket Booth
    const lobbyVestibule = markNamedPart(makeMesh(
        'cinema_lobby_vestibule',
        makeRecessedPanel(6.2 * S, 4.1 * S, 1.15 * S, 0.42 * S, 0.85 * S, 0.08 * S, { upAxis: '+z' }),
        matStone
    ));
    lobbyVestibule.position.set(0, hallBaseY + 2.08 * S, hallFrontZ + 0.36 * S);
    animGroup.add(lobbyVestibule);

    const doorFrameGeo = makeRoundedBox(1.38 * S, 3.1 * S, 0.16 * S, 0.04 * S, 1, L.smooth);
    const doorGlassGeo = makeRoundedBox(1.06 * S, 2.55 * S, 0.08 * S, 0.02 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        const dFrame = makeMesh(`cinema_entry_door_${sx > 0 ? 'l' : 'r'}`, doorFrameGeo, matBrass);
        dFrame.position.set(sx * 1.92 * S, hallBaseY + 1.62 * S, hallFrontZ + 0.22 * S);
        animGroup.add(dFrame);

        const dGlass = makeMesh(`cinema_entry_glass_${sx > 0 ? 'l' : 'r'}`, doorGlassGeo, matGlass, false);
        dGlass.position.set(sx * 1.92 * S, hallBaseY + 1.72 * S, hallFrontZ + 0.28 * S);
        animGroup.add(dGlass);
    }
    doorFrameGeo.dispose();
    doorGlassGeo.dispose();

    const boothBase = markNamedPart(makeMesh('cinema_ticket_booth_base', makeRoundedBox(1.95 * S, 1.35 * S, 1.75 * S, 0.14 * S, 2, L.smooth), matVelvet));
    boothBase.position.set(0, hallBaseY + 0.68 * S, hallFrontZ + 1.05 * S);
    animGroup.add(boothBase);

    const boothCounter = makeMesh('cinema_ticket_booth_counter', makeRoundedBox(2.22 * S, 0.18 * S, 2.02 * S, 0.05 * S, 1, L.smooth), matBrass);
    boothCounter.position.set(0, hallBaseY + 1.38 * S, hallFrontZ + 1.05 * S);
    animGroup.add(boothCounter);

    const boothGlass = makeMesh('cinema_ticket_booth_glass', makeRoundedBox(1.78 * S, 1.55 * S, 1.58 * S, 0.10 * S, 1, L.smooth), matGlass, false);
    boothGlass.position.set(0, hallBaseY + 2.22 * S, hallFrontZ + 1.05 * S);
    animGroup.add(boothGlass);

    const boothCap = makeMesh('cinema_ticket_booth_cap', makeRoundedBox(2.15 * S, 0.36 * S, 1.95 * S, 0.08 * S, 1, L.smooth), matBrass);
    boothCap.position.set(0, hallBaseY + 3.12 * S, hallFrontZ + 1.05 * S);
    animGroup.add(boothCap);

    const boothLamp = makeMesh('cinema_ticket_booth_lamp', new THREE.SphereGeometry(0.24 * S, 10, 8), matGlow, false);
    boothLamp.position.set(0, hallBaseY + 2.68 * S, hallFrontZ + 1.05 * S);
    animGroup.add(boothLamp);

    // 4. Cantilevered Art Deco Marquee Canopy & 512px Signage
    const marqueeBox = markNamedPart(makeMesh('cinema_marquee_canopy', bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeW, L.marqueeH, L.marqueeD, 0.12 * S, 2, L.smooth)), matIron));
    marqueeBox.position.set(0, L.marqueeY, hallFrontZ + L.marqueeD * 0.45);
    animGroup.add(marqueeBox);

    const marqueeCrown = makeMesh('cinema_marquee_crown', makeRoundedBox(L.marqueeW + 0.36 * S, 0.32 * S, L.marqueeD + 0.32 * S, 0.06 * S, 1, L.smooth), matBrass);
    marqueeCrown.position.set(0, L.marqueeY + L.marqueeH * 0.5 + 0.10 * S, hallFrontZ + L.marqueeD * 0.45);
    animGroup.add(marqueeCrown);

    const marqueeLip = makeMesh('cinema_marquee_soffit_lip', makeRoundedBox(L.marqueeW + 0.24 * S, 0.22 * S, L.marqueeD + 0.22 * S, 0.05 * S, 1, L.smooth), matBrass);
    marqueeLip.position.set(0, L.marqueeY - L.marqueeH * 0.5 - 0.06 * S, hallFrontZ + L.marqueeD * 0.45);
    animGroup.add(marqueeLip);

    for (const sx of [-1, 1]) {
        const tieRod = makeStrutBetween(
            `cinema_marquee_tie_rod_${sx > 0 ? 'l' : 'r'}`,
            [sx * 3.8 * S, L.marqueeY + L.marqueeH * 0.48, hallFrontZ + L.marqueeD * 0.72],
            [sx * 3.8 * S, L.marqueeY + 3.4 * S, hallFrontZ - 0.04 * S],
            0.09 * S,
            matBrass,
            { embed: 0.06 * S, parent: animGroup }
        );
        markNamedPart(tieRod);
    }

    const rBulb = 0.11 * S;
    const bulbGeo = new THREE.SphereGeometry(rBulb, 8, 6);
    for (let bi = 0; bi < 7; bi++) {
        const bx = (-3.9 + bi * 1.3) * S;
        const bulb = makeMesh(`cinema_marquee_bulb_${bi + 1}`, bulbGeo, matGlow, false);
        bulb.position.set(bx, L.marqueeY - L.marqueeH * 0.5 - 0.16 * S, hallFrontZ + L.marqueeD * 0.86);
        animGroup.add(bulb);
    }
    bulbGeo.dispose();

    const matMarqueeFront = makeCanvasDecal('mat_cinema_marquee_front', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF7E4';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#1E222B';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('NOW SHOWING', w * 0.5, h * 0.33, w - 56);
        ctx2d.fillStyle = '#B82E3E';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('GRAND CINEMA', w * 0.5, h * 0.69, w - 56);
    }, {
        width: 512, height: 192, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('cinema_marquee_sign_front', marqueeBox, matMarqueeFront, [L.marqueeW * 0.90, L.marqueeH * 0.76], {
        face: '+z', surfaceOffset: 0.022 * S, parent: animGroup
    });

    const matMarqueeSide = makeCanvasDecal('mat_cinema_marquee_side', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF7E4';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#1E222B';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PREMIERE', w * 0.5, h * 0.36, w - 44);
        ctx2d.fillStyle = '#B82E3E';
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.fillText('TONIGHT 8PM', w * 0.5, h * 0.68, w - 44);
    }, {
        width: 384, height: 192, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('cinema_marquee_sign_l', marqueeBox, matMarqueeSide, [L.marqueeD * 0.84, L.marqueeH * 0.74], {
        face: '+x', surfaceOffset: 0.022 * S, parent: animGroup
    });
    mountSurfaceDecal('cinema_marquee_sign_r', marqueeBox, matMarqueeSide, [L.marqueeD * 0.84, L.marqueeH * 0.74], {
        face: '-x', surfaceOffset: 0.022 * S, parent: animGroup
    });

    // 5. Vertical Art Deco Pilasters & Upper Facade Windows (All 4 Sides)
    const pilFrontGeo = makeRoundedBox(0.68 * S, L.hallH - 0.8 * S, 0.52 * S, 0.08 * S, 1, L.smooth);
    for (const px of [-5.8, -3.9, 3.9, 5.8]) {
        const pilF = makeMesh(`cinema_pilaster_f_${px > 0 ? 'l' : 'r'}_${Math.round(Math.abs(px))}`, pilFrontGeo, matStone);
        pilF.position.set(px * S, hallBaseY + L.hallH * 0.5, hallFrontZ + 0.08 * S);
        animGroup.add(pilF);

        const pilB = makeMesh(`cinema_pilaster_b_${px > 0 ? 'l' : 'r'}_${Math.round(Math.abs(px))}`, pilFrontGeo, matStone);
        pilB.position.set(px * S, hallBaseY + L.hallH * 0.5, hallRearZ - 0.08 * S);
        animGroup.add(pilB);
    }
    pilFrontGeo.dispose();

    const pilSideGeo = makeRoundedBox(0.52 * S, L.hallH - 0.8 * S, 0.72 * S, 0.08 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        for (const pz of [-5.2, -1.7, 1.8, 5.2]) {
            const pilS = makeMesh(`cinema_pilaster_s_${sx > 0 ? 'l' : 'r'}_${Math.round(pz + 6)}`, pilSideGeo, matStone);
            pilS.position.set(sx * (L.hallW * 0.5 + 0.08 * S), hallBaseY + L.hallH * 0.5, L.hallZ + pz * S);
            animGroup.add(pilS);
        }
    }
    pilSideGeo.dispose();

    const upperWinGeo = makeRecessedPanel(1.35 * S, 3.2 * S, 0.36 * S, 0.16 * S, 0.22 * S, 0.04 * S, { upAxis: '+z' });
    const upperGlassGeo = makeRoundedBox(0.95 * S, 2.75 * S, 0.10 * S, 0.02 * S, 1, L.smooth);
    for (const wx of [-4.85, 0, 4.85]) {
        const uWin = makeMesh(`cinema_upper_win_${wx === 0 ? 'c' : (wx > 0 ? 'l' : 'r')}`, upperWinGeo, matBrass);
        uWin.position.set(wx * S, hallBaseY + 9.55 * S, hallFrontZ + 0.08 * S);
        animGroup.add(uWin);

        const uGlass = makeMesh(`cinema_upper_win_glass_${wx === 0 ? 'c' : (wx > 0 ? 'l' : 'r')}`, upperGlassGeo, matGlow, false);
        uGlass.position.set(wx * S, hallBaseY + 9.55 * S, hallFrontZ + 0.10 * S);
        animGroup.add(uGlass);
    }
    upperWinGeo.dispose();
    upperGlassGeo.dispose();

    // 6. Back-3/4 Emergency Exit Alcove & Rooftop Asymmetric Projection Penthouse
    const rearExit = markNamedPart(makeMesh(
        'cinema_rear_exit_alcove',
        makeRecessedPanel(3.4 * S, 3.0 * S, 0.72 * S, 0.28 * S, 0.48 * S, 0.06 * S, { upAxis: '-z' }),
        matStone
    ));
    rearExit.position.set(0, hallBaseY + 1.55 * S, hallRearZ - 0.18 * S);
    animGroup.add(rearExit);

    const rearCanopy = makeMesh('cinema_rear_exit_hood', makeRoundedBox(4.0 * S, 0.32 * S, 1.15 * S, 0.06 * S, 1, L.smooth), matIron);
    rearCanopy.position.set(0, hallBaseY + 3.25 * S, hallRearZ - 0.55 * S);
    animGroup.add(rearCanopy);

    const attic = markNamedPart(makeMesh('cinema_attic_parapet', bakeConvexEdgeHighlight(makeRoundedBox(L.atticW, L.atticH, L.atticD, 0.14 * S, 2, L.smooth, 0.96)), matWall));
    attic.position.set(0, hallTopY + L.atticH * 0.5 - 0.04 * S, L.hallZ);
    animGroup.add(attic);

    const atticTrim = makeMesh('cinema_attic_cornice', makeRoundedBox(L.atticW + 0.38 * S, 0.34 * S, L.atticD + 0.38 * S, 0.06 * S, 1, L.smooth), matBrass);
    atticTrim.position.set(0, atticTopY - 0.14 * S, L.hallZ);
    animGroup.add(atticTrim);

    // Asymmetric rooftop projection / HVAC mechanical penthouse & acoustic skylight ridge
    const penthouse = markNamedPart(makeMesh('cinema_rooftop_penthouse', makeRoundedBox(4.4 * S, 2.3 * S, 4.8 * S, 0.12 * S, 2, L.smooth), matStone));
    penthouse.position.set(-2.9 * S, atticTopY + 1.10 * S, hallRearZ + 3.6 * S);
    animGroup.add(penthouse);

    const penthouseLouver = makeMesh('cinema_penthouse_louver', makeRecessedPanel(2.6 * S, 1.15 * S, 0.32 * S, 0.16 * S, 0.20 * S, 0.04 * S, { upAxis: '-z' }), matIron);
    penthouseLouver.position.set(-2.9 * S, atticTopY + 1.18 * S, hallRearZ + 1.18 * S);
    animGroup.add(penthouseLouver);

    const ductGeo = makeRoundedBox(0.75 * S, 0.95 * S, 0.75 * S, 0.08 * S, 1, L.smooth);
    for (const dx of [-3.8, -2.0]) {
        const duct = makeMesh(`cinema_roof_duct_${dx < -3 ? '1' : '2'}`, ductGeo, matIron);
        duct.position.set(dx * S, atticTopY + 2.55 * S, hallRearZ + 3.6 * S);
        animGroup.add(duct);
    }
    ductGeo.dispose();

    const skylightRidge = markNamedPart(makeMesh('cinema_roof_skylight_ridge', makeRoundedBox(3.4 * S, 1.05 * S, 6.4 * S, 0.12 * S, 1, L.smooth, 0.78), matBrass));
    skylightRidge.position.set(2.4 * S, atticTopY + 0.48 * S, L.hallZ - 1.2 * S);
    animGroup.add(skylightRidge);

    // 7. Iconic Art Deco Vertical CINEMA Tower, Blade Sign & Spire Beacon
    const towerBase = markNamedPart(makeMesh('cinema_crown_tower', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.14 * S, 2, L.smooth, 0.74)), matWall));
    towerBase.position.set(0, atticTopY + L.towerH * 0.5 - 0.06 * S, towerZ);
    animGroup.add(towerBase);

    const towerCollar = makeMesh('cinema_tower_collar', makeRoundedBox(L.towerW * 0.84, 0.48 * S, L.towerD * 0.84, 0.08 * S, 1, L.smooth), matBrass);
    towerCollar.position.set(0, towerTopY - 0.18 * S, towerZ);
    animGroup.add(towerCollar);

    const bladeSign = markNamedPart(makeMesh('cinema_vertical_blade_sign', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, L.towerH * 0.84, 2.25 * S, 0.08 * S, 2, L.smooth)), matVelvet));
    bladeSign.position.set(0, atticTopY + L.towerH * 0.46, towerZ + L.towerD * 0.62);
    animGroup.add(bladeSign);

    const bladeFrame = makeMesh('cinema_blade_sign_frame', makeRoundedBox(0.76 * S, L.towerH * 0.87, 0.24 * S, 0.05 * S, 1, L.smooth), matBrass);
    bladeFrame.position.set(0, atticTopY + L.towerH * 0.46, towerZ + L.towerD * 0.62 + 1.06 * S);
    animGroup.add(bladeFrame);

    const matBladeSign = makeCanvasDecal('mat_cinema_blade_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        const letters = ['C', 'I', 'N', 'E', 'M', 'A'];
        ctx2d.fillStyle = '#FFF7E4';
        ctx2d.font = 'bold 68px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        for (let li = 0; li < letters.length; li++) {
            ctx2d.fillText(letters[li], w * 0.5, h * (0.12 + li * 0.152), w - 32);
        }
    }, {
        width: 192, height: 512, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35
    });
    mountSurfaceDecal('cinema_blade_decal_l', bladeSign, matBladeSign, [1.82 * S, L.towerH * 0.76], {
        face: '+x', surfaceOffset: 0.022 * S, parent: animGroup
    });
    mountSurfaceDecal('cinema_blade_decal_r', bladeSign, matBladeSign, [1.82 * S, L.towerH * 0.76], {
        face: '-x', surfaceOffset: 0.022 * S, parent: animGroup
    });

    const towerFinGeo = makeRoundedBox(0.28 * S, L.towerH * 0.76, 1.35 * S, 0.06 * S, 1, L.smooth, 0.62);
    for (const sx of [-1, 1]) {
        const tFin = makeMesh(`cinema_tower_fin_${sx > 0 ? 'l' : 'r'}`, towerFinGeo, matBrass);
        tFin.position.set(sx * (L.towerW * 0.44), atticTopY + L.towerH * 0.42, towerZ);
        animGroup.add(tFin);
    }
    towerFinGeo.dispose();

    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.towerW * 0.36, L.spireH, 4)));
    spireGeo.rotateY(Math.PI * 0.25);
    const spire = markNamedPart(makeMesh('cinema_art_deco_spire', spireGeo, matBrass));
    spire.position.set(0, towerTopY + L.spireH * 0.5 - 0.06 * S, towerZ);
    animGroup.add(spire);
    spireGeo.dispose();

    const rBeacon = 0.28 * S;
    const beacon = markNamedPart(makeMesh('cinema_spire_beacon', new THREE.SphereGeometry(rBeacon, 10, 8), matGlow, false));
    beacon.position.set(0, towerTopY + L.spireH + 0.16 * S, towerZ);
    animGroup.add(beacon);

    // 8. Corner Plinth Bollards (Always Present)
    const bollardGeo = makeRoundedBox(0.46 * S, 1.05 * S, 0.46 * S, 0.06 * S, 1, L.smooth);
    for (const [bx, bz] of [[-0.86, 0.88], [0.86, 0.88], [-0.86, -0.88], [0.86, -0.88]]) {
        const bol = makeMesh(`cinema_plinth_bollard_${bx > 0 ? 'l' : 'r'}_${bz > 0 ? 'f' : 'b'}`, bollardGeo, matBrass);
        placeOnPlinth(bol, plinth, { xRatio: bx, zRatio: bz, margin: 0.25 * S, embed: 0.04 * S });
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // 9. Conditional Structure Knob A: Flanking Illuminated Movie Poster Showcases & Velvet Stanchions
    if (hasSidePosters) {
        const posterCabGeo = makeRecessedPanel(1.75 * S, 2.55 * S, 0.34 * S, 0.16 * S, 0.18 * S, 0.04 * S, { upAxis: '+z' });
        const matPosterL = makeCanvasDecal('mat_cinema_poster_l', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1E2942';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#FF9E2C';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.42, w * 0.26, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFF7E4';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('STARLIGHT', w * 0.5, h * 0.80, w - 32);
        }, {
            width: 256, height: 384, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15
        });
        const matPosterR = makeCanvasDecal('mat_cinema_poster_r', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#4A1E2C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#D4A24C';
            ctx2d.fillRect(w * 0.24, h * 0.22, w * 0.52, h * 0.38);
            ctx2d.fillStyle = '#FFF7E4';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('METROPOLIS', w * 0.5, h * 0.80, w - 32);
        }, {
            width: 256, height: 384, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15
        });

        for (const [sx, tag, pMat] of [[1, 'l', matPosterL], [-1, 'r', matPosterR]]) {
            const cab = markNamedPart(makeMesh(`cinema_poster_cabinet_${tag}`, posterCabGeo, matBrass));
            cab.position.set(sx * 4.85 * S, hallBaseY + 2.35 * S, hallFrontZ + 0.14 * S);
            animGroup.add(cab);
            mountSurfaceDecal(`cinema_poster_art_${tag}`, cab, pMat, [1.34 * S, 2.12 * S], {
                face: '+z', surfaceOffset: 0.020 * S, parent: animGroup
            });
        }
        posterCabGeo.dispose();

        const stanchionGeo = makeRoundedBox(0.18 * S, 0.96 * S, 0.18 * S, 0.04 * S, 1, L.smooth);
        for (const sx of [-1, 1]) {
            const stFront = makeMesh(`cinema_stanchion_${sx > 0 ? 'l' : 'r'}_f`, stanchionGeo, matBrass);
            stFront.position.set(sx * 2.32 * S, L.plinthH + 0.46 * S, hallFrontZ + 3.25 * S);
            const stMid = makeMesh(`cinema_stanchion_${sx > 0 ? 'l' : 'r'}_m`, stanchionGeo, matBrass);
            stMid.position.set(sx * 2.32 * S, L.plinthH + 0.46 * S, hallFrontZ + 1.85 * S);
            animGroup.add(stFront, stMid);
            makeStrutBetween(
                `cinema_velvet_rope_${sx > 0 ? 'l' : 'r'}`,
                [sx * 2.32 * S, L.plinthH + 0.82 * S, hallFrontZ + 1.85 * S],
                [sx * 2.32 * S, L.plinthH + 0.82 * S, hallFrontZ + 3.25 * S],
                0.05 * S,
                matVelvet,
                { embed: 0.03 * S, parent: animGroup }
            );
        }
        stanchionGeo.dispose();
    }

    // 10. Conditional Structure Knob B: Rooftop Premiere Searchlight Pods & Crown Wings
    if (hasRoofSpotlights) {
        const rSpot = 0.46 * S;
        const podBaseGeo = makeRoundedBox(1.15 * S, 0.72 * S, 1.15 * S, 0.10 * S, 1, L.smooth);
        const podDrumGeo = new THREE.CylinderGeometry(rSpot, rSpot * 0.88, 1.05 * S, 10);
        const podLensGeo = new THREE.SphereGeometry(rSpot * 0.72, 10, 8);
        const wingFinGeo = makeRoundedBox(1.85 * S, 2.25 * S, 0.42 * S, 0.08 * S, 1, L.smooth, 0.65);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const podBase = markNamedPart(makeMesh(`cinema_spotlight_base_${tag}`, podBaseGeo, matIron));
            podBase.position.set(sx * 4.65 * S, atticTopY + 0.34 * S, towerZ + 0.25 * S);
            animGroup.add(podBase);

            const podDrum = makeMesh(`cinema_spotlight_drum_${tag}`, podDrumGeo, matBrass);
            podDrum.position.set(sx * 4.65 * S, atticTopY + 1.02 * S, towerZ + 0.25 * S);
            podDrum.rotation.set(0.32, 0, -sx * 0.28);
            animGroup.add(podDrum);

            const podLens = makeMesh(`cinema_spotlight_lens_${tag}`, podLensGeo, matGlow, false);
            podLens.position.set(sx * 4.78 * S, atticTopY + 1.44 * S, towerZ + 0.40 * S);
            animGroup.add(podLens);

            const wingFin = makeMesh(`cinema_crown_wing_${tag}`, wingFinGeo, matBrass);
            wingFin.position.set(sx * (L.towerW * 0.74), atticTopY + 1.05 * S, towerZ);
            animGroup.add(wingFin);
        }
        podBaseGeo.dispose();
        podDrumGeo.dispose();
        podLensGeo.dispose();
        wingFinGeo.dispose();
    }

    // 11. Sockets & Analytical Architecture Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, hallFrontZ + 3.55 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, towerTopY + L.spireH + 0.55 * S, towerZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinth, hallBody, attic], { name: 'col_cinema_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([marqueeBox, marqueeCrown], { name: 'col_cinema_marquee', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([towerBase, bladeSign, spire], { name: 'col_cinema_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}