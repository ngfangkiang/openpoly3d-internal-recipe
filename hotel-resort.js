// Asset: hotel_resort | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (Civilization / Biome Building Diorama) | Rig: static_diorama

export const meta = {
    id: 'hotel_resort',
    name: 'Tropical Lagoon Hotel Resort',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'hotel', 'resort', 'tropical', 'villa', 'vacation', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_breeze', options: ['coral_breeze', 'bamboo_lagoon', 'royal_hibiscus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        floors: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.0, step: 0.4 },
        hasPoolAndCabana: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Coral Breeze Grand Resort',
            values: { colorway: 'coral_breeze', accentColor: '', floors: 2, footprintWidth: 5.2, hasPoolAndCabana: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Cozy Beach Bungalow',
            values: { colorway: 'bamboo_lagoon', accentColor: '', floors: 1, footprintWidth: 4.4, hasPoolAndCabana: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Royal Hibiscus Palace Hotel',
            values: { colorway: 'royal_hibiscus', accentColor: '', floors: 3, footprintWidth: 6.0, hasPoolAndCabana: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Starlight Lagoon Resort',
            values: { colorway: 'coral_breeze', accentColor: '#FF9E2C', floors: 2, footprintWidth: 5.6, hasPoolAndCabana: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bamboo Retreat Lodge',
            values: { colorway: 'bamboo_lagoon', accentColor: '#00E5FF', floors: 2, footprintWidth: 4.8, hasPoolAndCabana: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['beach_cabana_lounger', 'tropical_palm_cluster', 'tiki_torch_lantern', 'wooden_pier_boardwalk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        placeOnPlinth, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_breeze', 'bamboo_lagoon', 'royal_hibiscus'], 'coral_breeze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const floors = clampInt(options.floors, 1, 3, 2);
    const footprintWidth = clamp(options.footprintWidth, 4.4, 6.0, 5.2);
    const hasPoolAndCabana = options.hasPoolAndCabana !== undefined ? Boolean(options.hasPoolAndCabana) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, floors, footprintWidth, hasPoolAndCabana, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        coral_breeze: {
            stucco: '#FFF6E5',
            timber: '#8C5832',
            stone: '#D8C39E',
            roof: '#D96B43',
            trim: '#2F6FD6',
            water: '#00E5FF',
            foliage: '#48A842',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        bamboo_lagoon: {
            stucco: '#F4ECD8',
            timber: '#6E4726',
            stone: '#B8B2A6',
            roof: '#3B8C5A',
            trim: '#C98A3B',
            water: '#2CD4D9',
            foliage: '#56A846',
            brass: '#D4A24C',
            glow: '#FFBE42'
        },
        royal_hibiscus: {
            stucco: '#FAF0E6',
            timber: '#5A3620',
            stone: '#C6B8A8',
            roof: '#C93B4B',
            trim: '#D4A24C',
            water: '#42B8FF',
            foliage: '#2E6F40',
            brass: '#E6B84C',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_breeze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const floorH = 2.05 * S;
    const wallH = (0.45 + floors * 2.05) * S;
    const wallW = footprintWidth * S;
    const wallD = 3.6 * S;

    const L = strictLayout({
        S,
        floors,
        hasPoolAndCabana,
        wallTaper: roleProfile.wallTaper || 0.94,
        plinthW: (footprintWidth + 2.1) * S,
        plinthH: 0.28 * S,
        plinthD: 5.8 * S,
        deckW: (footprintWidth + 1.55) * S,
        deckH: 0.14 * S,
        deckD: 5.2 * S,
        floorH,
        wallW,
        wallH,
        wallD,
        roofW: (footprintWidth + 0.95) * S,
        roofD: 4.45 * S,
        pitchH: 1.65 * S,
        roofThick: 0.16 * S,
        roofSag: 0.12 * S,
        lobbyW: 1.56 * S,
        lobbyH: 1.82 * S,
        lobbyD: 0.28 * S,
        poolW: 1.85 * S,
        poolD: 1.25 * S,
        poolH: 0.22 * S
    });

    const matStucco = makeMat('mat_resort_stucco', 'primary_surface', {
        color: pal.stucco, roughness: 0.86, metalness: 0.02, weathering: 'subtle'
    });
    const matTimber = makeMat('mat_resort_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matStone = makeMat('mat_resort_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matRoof = makeMat('mat_resort_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.58, metalness: 0.05, microKind: 'roof_tiles'
    });
    const matTrim = makeMat('mat_resort_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.68, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_resort_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matFoliage = makeMat('mat_resort_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.82, metalness: 0.02
    });
    const matWater = makeMat('mat_resort_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12,
        emissive: pal.water, emissiveIntensity: nightMode ? 0.55 : 0.14,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.water, nightEmissiveIntensity: 0.55
    });
    const matGlow = makeMat('mat_resort_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_breeze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_resort_stucco) matByName.mat_resort_stucco.color.set(p.stucco);
        if (matByName.mat_resort_timber) matByName.mat_resort_timber.color.set(p.timber);
        if (matByName.mat_resort_stone) matByName.mat_resort_stone.color.set(p.stone);
        if (matByName.mat_resort_roof) matByName.mat_resort_roof.color.set(p.roof);
        if (matByName.mat_resort_trim) matByName.mat_resort_trim.color.set(p.trim);
        if (matByName.mat_resort_brass) matByName.mat_resort_brass.color.set(p.brass);
        if (matByName.mat_resort_foliage) matByName.mat_resort_foliage.color.set(p.foliage);
        if (matByName.mat_resort_water) {
            matByName.mat_resort_water.color.set(p.water);
            setDayEmissive(matByName.mat_resort_water, p.water, 0.14);
            setNightEmissive(matByName.mat_resort_water, p.water, 0.55);
        }
        if (matByName.mat_resort_window_glow) {
            matByName.mat_resort_window_glow.color.set(g);
            setDayEmissive(matByName.mat_resort_window_glow, g, 0.24);
            setNightEmissive(matByName.mat_resort_window_glow, g, 1.55);
        }
    });

    // 1. Primary Massing: Stepped Island Sandstone Plinth, Timber Deck & Tapered Hotel Corps
    const plinth = markNamedPart(makeMesh(
        'resort_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckBaseY = L.plinthH - 0.015 * S;
    const terraceDeck = markNamedPart(makeMesh(
        'resort_terrace_deck',
        makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.45),
        matTimber
    ));
    terraceDeck.position.set(0, deckBaseY + L.deckH * 0.5, 0.08 * S);
    animGroup.add(terraceDeck);

    const wallBaseY = deckBaseY + L.deckH - 0.02 * S;
    const wallCenterZ = -0.38 * S;
    const mainWalls = markNamedPart(makeMesh(
        'resort_main_walls',
        makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper),
        matStucco
    ));
    mainWalls.position.set(0, wallBaseY + L.wallH * 0.5, wallCenterZ);
    animGroup.add(mainWalls);

    const dadoH = 0.54 * S;
    const stoneDado = makeMesh(
        'resort_stone_dado',
        makeRoundedBox(L.wallW + 0.10 * S, dadoH, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5),
        matStone
    );
    stoneDado.position.set(0, wallBaseY + dadoH * 0.5, wallCenterZ);
    animGroup.add(stoneDado);

    // Corner timber pilasters
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.wallH + 0.04 * S, 0.22 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`resort_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.47), wallBaseY + L.wallH * 0.5, wallCenterZ + sz * (L.wallD * 0.47));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    // Flared Tropical Hip-Gable Roof (ridgeAxis: 'x' for +Z front building)
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh(
        'resort_flared_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    roofMesh.position.set(0, roofBaseY, wallCenterZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh(
        'resort_ridge_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)),
        matTimber
    );
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, wallCenterZ);
    animGroup.add(ridgeBeam);

    const finialGeo = makeRoundedBox(0.18 * S, 0.36 * S, 0.18 * S, 0.04 * S, 1, 2.5, 0.65);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`resort_ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sx * (L.roofW * 0.48), roofBaseY + L.pitchH + 0.26 * S, wallCenterZ);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    // Watertight Gable Walls with evalFlaredRoofY(..., 'x') + 0.03 * S embed
    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`resort_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matStucco);
        g.position.set(sgn * (L.wallW * 0.44), roofBaseY, wallCenterZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // 2. Secondary Massing: Grand Porte-Cochere Lobby Vestibule, Steps & Wrap-Around Balconies
    const lobbyX = -0.42 * S;
    const frontWallOuterZ = wallCenterZ + L.wallD * 0.5;
    const lobbyFrame = markNamedPart(makeMesh(
        'resort_lobby_vestibule',
        makeRecessedPanel(L.lobbyW, L.lobbyH, L.lobbyD, 0.12 * S, 0.19 * S, 0.022 * S),
        matTimber
    ));
    lobbyFrame.position.set(lobbyX, wallBaseY + L.lobbyH * 0.5, frontWallOuterZ + 0.05 * S);
    animGroup.add(lobbyFrame);

    const lobbyGlass = makeMesh(
        'resort_lobby_glass_door',
        makeRoundedBox(L.lobbyW - 0.34 * S, L.lobbyH - 0.28 * S, 0.05 * S, 0.015 * S, 1, 2.5),
        matGlow,
        false
    );
    lobbyGlass.position.set(lobbyX, wallBaseY + L.lobbyH * 0.48, frontWallOuterZ + 0.02 * S);
    animGroup.add(lobbyGlass);

    const canopyZ = frontWallOuterZ + 0.52 * S;
    const canopyRoof = markNamedPart(makeMesh(
        'resort_porte_cochere_roof',
        makeRoundedBox(1.96 * S, 0.14 * S, 1.05 * S, 0.04 * S, 2, 2.45),
        matTrim
    ));
    canopyRoof.position.set(lobbyX, wallBaseY + L.lobbyH + 0.14 * S, canopyZ);
    canopyRoof.rotation.x = 0.18;
    animGroup.add(canopyRoof);

    const colH = L.lobbyH + 0.08 * S;
    const colGeo = makeRoundedBox(0.14 * S, colH, 0.14 * S, 0.03 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const colX = lobbyX + sgn * 0.78 * S;
        const col = makeMesh(`resort_canopy_col_${sgn > 0 ? 'l' : 'r'}`, colGeo, matTimber);
        col.position.set(colX, wallBaseY + colH * 0.5, canopyZ + 0.34 * S);
        animGroup.add(col);

        makeStrutBetween(
            `resort_canopy_brace_${sgn > 0 ? 'l' : 'r'}`,
            [colX, wallBaseY + L.lobbyH - 0.38 * S, frontWallOuterZ - 0.02 * S],
            [colX, wallBaseY + L.lobbyH + 0.04 * S, canopyZ + 0.28 * S],
            0.042 * S,
            matTimber,
            { parent: animGroup, embed: 0.03 * S }
        );
    }
    colGeo.dispose();

    // Stepped entry stairs clamped inside plinth
    const step1 = makeMesh('resort_entry_step_1', makeRoundedBox(1.82 * S, 0.12 * S, 0.46 * S, 0.03 * S, 1, 2.45), matStone);
    step1.position.set(lobbyX, L.plinthH + 0.05 * S, frontWallOuterZ + 1.02 * S);
    const step2 = makeMesh('resort_entry_step_2', makeRoundedBox(1.58 * S, 0.09 * S, 0.36 * S, 0.025 * S, 1, 2.45), matStone);
    step2.position.set(lobbyX, L.plinthH + 0.13 * S, frontWallOuterZ + 0.78 * S);
    animGroup.add(step1, step2);

    // 512px Maritime Resort Crest Decal above Porte-Cochere
    const crestMat = makeCanvasDecal('mat_resort_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.timber,
            primaryColor: pal.brass,
            accentColor: pal.water
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal(
        'resort_lobby_crest',
        lobbyFrame,
        crestMat,
        [0.52 * S, 0.52 * S],
        { face: '+z', offsetUV: [0, 0.58 * S], surfaceOffset: 0.012 * S, parent: animGroup }
    );

    // Multi-story Resort Windows & Balcony Bands
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.92 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.72 * S, 0.04 * S, 0.01 * S, 1, 2.55);
    const sillGeo = makeRoundedBox(0.96 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    for (let fl = 0; fl < L.floors; fl++) {
        const winY = wallBaseY + (1.22 + fl * 1.98) * S;
        const tFrac = (winY - wallBaseY) / L.wallH;
        const taperAtY = 1 - (1 - L.wallTaper) * tFrac;
        const zFace = L.wallD * 0.5 * taperAtY + 0.02 * S;
        const xFace = L.wallW * 0.5 * taperAtY + 0.02 * S;

        const winPlacements = [
            [1, 1.18 * S, wallCenterZ + zFace, 0, -slopeZ],
            [2, -1.62 * S, wallCenterZ + zFace, 0, -slopeZ],
            [3, 1.05 * S, wallCenterZ - zFace, Math.PI, -slopeZ],
            [4, -1.05 * S, wallCenterZ - zFace, Math.PI, -slopeZ],
            [5, xFace, wallCenterZ, Math.PI * 0.5, -slopeX],
            [6, -xFace, wallCenterZ, -Math.PI * 0.5, -slopeX]
        ];

        for (const [wi, wx, wz, ry, tilt] of winPlacements) {
            if (fl === 0 && wi === 2) continue; // Keep clear of front lobby canopy on ground floor
            const tag = `f${fl + 1}_w${wi}`;
            const wf = makeMesh(`resort_win_frame_${tag}`, winFrameGeo, matTimber);
            wf.position.set(wx, winY, wz);
            wf.rotation.set(0, ry, 0);
            wf.rotateX(tilt);

            const wg = makeMesh(`resort_win_glass_${tag}`, winGlassGeo, matGlow, false);
            wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
            wg.rotation.set(0, ry, 0);
            wg.rotateX(tilt);

            const ws = makeMesh(`resort_win_sill_${tag}`, sillGeo, matStone);
            ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.45 * S, wz + Math.cos(ry) * 0.04 * S);
            ws.rotation.y = ry;

            animGroup.add(wf, wg, ws);
        }

        if (fl >= 1) {
            const bandY = wallBaseY + fl * 1.98 * S + 0.18 * S;
            const bandTaper = 1 - (1 - L.wallTaper) * ((bandY - wallBaseY) / L.wallH);
            const balcSlab = makeMesh(
                `resort_balcony_slab_f${fl + 1}`,
                makeRoundedBox(L.wallW * bandTaper + 0.34 * S, 0.12 * S, L.wallD * bandTaper + 0.38 * S, 0.03 * S, 1, 2.5),
                matStone
            );
            balcSlab.position.set(0, bandY, wallCenterZ + 0.06 * S);
            animGroup.add(balcSlab);
        }
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();

    // 3. Tertiary & Hero Asymmetric Focal Details (Cupola Belvedere, Hanging Sign & Planters)
    const cupX = L.wallW * 0.26;
    const cupZ = wallCenterZ - 0.12 * S;
    const cupBaseY = roofBaseY + L.pitchH * 0.68;
    const cupolaBase = markNamedPart(makeMesh(
        'resort_cupola_base',
        makeRoundedBox(0.92 * S, 0.88 * S, 0.92 * S, 0.05 * S, 2, 2.5, 0.92),
        matStucco
    ));
    cupolaBase.position.set(cupX, cupBaseY + 0.44 * S, cupZ);

    const cupolaLantern = makeMesh(
        'resort_cupola_lantern',
        makeRoundedBox(0.66 * S, 0.46 * S, 0.66 * S, 0.03 * S, 1, 2.5),
        matGlow,
        false
    );
    cupolaLantern.position.set(cupX, cupBaseY + 0.56 * S, cupZ);

    const cupolaRoof = makeMesh(
        'resort_cupola_roof',
        makeFlaredRoof(1.22 * S, 0.56 * S, 1.22 * S, 0.10 * S, 0.08 * S, { ridgeAxis: 'x' }),
        matRoof
    );
    cupolaRoof.position.set(cupX, cupBaseY + 0.84 * S, cupZ);
    animGroup.add(cupolaBase, cupolaLantern, cupolaRoof);

    // Asymmetric Hanging Resort Signboard bridged with twin brass chains
    const signX = L.wallW * 0.38;
    const signBracketY = wallBaseY + 1.92 * S;
    const signZ0 = frontWallOuterZ - 0.05 * S;
    const signZ1 = frontWallOuterZ + 0.66 * S;
    makeStrutBetween(
        'resort_sign_bracket',
        [signX, signBracketY, signZ0],
        [signX, signBracketY, signZ1],
        0.032 * S,
        matBrass,
        { parent: animGroup, embed: 0.03 * S }
    );
    const signBoard = markNamedPart(makeMesh(
        'resort_sign_board',
        makeRoundedBox(0.11 * S, 0.46 * S, 0.62 * S, 0.022 * S, 2, 2.5),
        matTimber
    ));
    const signCenterZ = signZ0 + 0.40 * S;
    signBoard.position.set(signX, signBracketY - 0.42 * S, signCenterZ);
    animGroup.add(signBoard);

    for (const dz of [-0.18 * S, 0.18 * S]) {
        makeStrutBetween(
            `resort_sign_chain_${dz > 0 ? 'f' : 'b'}`,
            [signX, signBracketY, signCenterZ + dz],
            [signX, signBracketY - 0.22 * S, signCenterZ + dz],
            0.014 * S,
            matBrass,
            { parent: animGroup, embed: 0.02 * S }
        );
    }

    const signDecalMat = makeCanvasDecal('mat_resort_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.timber;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = pal.stucco;
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RESORT', w * 0.5, h * 0.5, w - 56);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.15 });
    mountSurfaceDecal(
        'resort_sign_face_r',
        signBoard,
        signDecalMat,
        [0.52 * S, 0.34 * S],
        { face: '+x', surfaceOffset: 0.008 * S, parent: animGroup }
    );

    // Tropical Planter Boxes & Cloud-Puff Foliage Shrubs (clamped inside terrace deck)
    const planterGeo = makeRoundedBox(0.86 * S, 0.28 * S, 0.48 * S, 0.04 * S, 1, 2.5);
    const shrubGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.85, scaleZ: 1.05 });
    const planterY = deckBaseY + L.deckH + 0.12 * S;
    for (const [pi, px, pz] of [
        [1, -L.wallW * 0.38, frontWallOuterZ + 0.34 * S],
        [2, L.wallW * 0.24, frontWallOuterZ + 0.34 * S]
    ]) {
        const planter = makeMesh(`resort_planter_${pi}`, planterGeo, matStone);
        planter.position.set(px, planterY, pz);
        const shrubA = makeMesh(`resort_shrub_${pi}a`, shrubGeo, matFoliage);
        shrubA.position.set(px - 0.16 * S, planterY + 0.22 * S, pz);
        const shrubB = makeMesh(`resort_shrub_${pi}b`, shrubGeo, matFoliage);
        shrubB.position.set(px + 0.16 * S, planterY + 0.20 * S, pz);
        animGroup.add(planter, shrubA, shrubB);
    }
    planterGeo.dispose();
    shrubGeo.dispose();

    // 4. Structure Knob Feature: Infinity Lagoon Pool, Cabana Lounger & Sculpted Palm Tree
    if (L.hasPoolAndCabana) {
        const poolX = 1.05 * S;
        const poolZ = frontWallOuterZ + 1.12 * S;
        const poolBaseY = deckBaseY + L.deckH - 0.02 * S;

        const poolCurb = markNamedPart(makeMesh(
            'resort_pool_curb',
            makeRecessedPanel(L.poolW, L.poolD, L.poolH, 0.14 * S, 0.14 * S, 0.025 * S, { upAxis: '+y' }),
            matStone
        ));
        poolCurb.position.set(poolX, poolBaseY + L.poolH * 0.5, poolZ);
        animGroup.add(poolCurb);

        const poolWater = markNamedPart(makeMesh(
            'resort_pool_water',
            makeRoundedBox(L.poolW - 0.30 * S, 0.10 * S, L.poolD - 0.30 * S, 0.02 * S, 1, 2.5),
            matWater,
            false
        ));
        poolWater.position.set(poolX, poolBaseY + 0.09 * S, poolZ);
        animGroup.add(poolWater);

        // Poolside Sun Lounger & Parasol on Terrace Deck
        const loungerX = poolX - 1.28 * S;
        const loungerZ = poolZ + 0.08 * S;
        const loungerBase = makeMesh(
            'resort_lounger_base',
            makeRoundedBox(0.52 * S, 0.14 * S, 0.88 * S, 0.03 * S, 1, 2.5),
            matTimber
        );
        loungerBase.position.set(loungerX, poolBaseY + 0.07 * S, loungerZ);

        const loungerBack = makeMesh(
            'resort_lounger_cushion',
            makeRoundedBox(0.46 * S, 0.10 * S, 0.38 * S, 0.03 * S, 1, 2.5),
            matTrim
        );
        loungerBack.position.set(loungerX, poolBaseY + 0.20 * S, loungerZ - 0.24 * S);
        loungerBack.rotation.x = 0.48;
        animGroup.add(loungerBase, loungerBack);

        // Sculpted Bowed Palm Tree & Cloud-Puff Crown inside Plinth Bounds
        const palmBaseX = -(L.plinthW * 0.5 - 0.72 * S);
        const palmBaseZ = frontWallOuterZ + 1.05 * S;
        const palmPts = [
            [palmBaseX, deckBaseY, palmBaseZ],
            [palmBaseX - 0.18 * S, deckBaseY + 0.95 * S, palmBaseZ + 0.12 * S],
            [palmBaseX - 0.28 * S, deckBaseY + 1.95 * S, palmBaseZ + 0.22 * S],
            [palmBaseX - 0.16 * S, deckBaseY + 2.85 * S, palmBaseZ + 0.28 * S]
        ];
        const palmTrunk = markNamedPart(makeMesh(
            'resort_palm_trunk',
            makeTaperedTube(palmPts, [0.22 * S, 0.16 * S, 0.13 * S, 0.10 * S], 12, 8),
            matTimber
        ));
        animGroup.add(palmTrunk);

        const crownTop = palmPts[3];
        const frondBlobGeo = makeSmoothBlob(0.44 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.45, scaleY: 0.52, scaleZ: 0.95 });
        for (const [fi, ox, oy, oz, ry] of [
            [1, 0, 0.12 * S, 0, 0],
            [2, 0.34 * S, -0.02 * S, 0.18 * S, 0.6],
            [3, -0.34 * S, -0.02 * S, 0.16 * S, -0.6],
            [4, 0, -0.04 * S, -0.34 * S, 1.57]
        ]) {
            const frond = makeMesh(`resort_palm_crown_${fi}`, frondBlobGeo, matFoliage);
            frond.position.set(crownTop[0] + ox, crownTop[1] + oy, crownTop[2] + oz);
            frond.rotation.y = ry;
            animGroup.add(frond);
        }
        frondBlobGeo.dispose();

        // Plinth-clamped Resort Bollard Lantern
        const bollard = makeMesh(
            'resort_pathway_bollard',
            makeRoundedBox(0.24 * S, 0.52 * S, 0.24 * S, 0.04 * S, 1, 2.5),
            matBrass
        );
        placeOnPlinth(bollard, plinth, { xRatio: -0.28, zRatio: 0.82, margin: 0.22 * S, embed: 0.03 * S });
        animGroup.add(bollard);
    }

    // 5. Sockets & Analytical Colliders (Building Bounded-Autonomy Protocol)
    addSocket(
        'front_entry',
        animGroup,
        [lobbyX, L.plinthH, frontWallOuterZ + 1.15 * S],
        [0, 0, 0],
        { accepts: ['character_rider', 'prop_small'] }
    );
    addSocket(
        'roof_mount',
        animGroup,
        [0, roofBaseY + L.pitchH + 0.18 * S, wallCenterZ],
        [0, 0, 0],
        { accepts: ['prop_small', 'vfx_status'] }
    );

    addAutoCollider(animGroup, {
        name: 'col_hotel_resort_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });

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