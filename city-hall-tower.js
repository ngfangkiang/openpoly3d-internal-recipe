// Asset: city_hall_tower | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16D_world_landmark | Rig: static_diorama | Height: ~28.5m (scale 1.0)

export const meta = {
    id: 'city_hall_tower',
    name: 'Civic City Hall Clock Tower',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'civic_clocktower'],
    sceneTags: ['landmark', 'city_hall', 'clock_tower', 'civic', 'tower', 'architecture', 'monument'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_limestone', options: ['civic_limestone', 'heritage_brick', 'slate_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        tierSegments: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Civic Limestone Hall', values: { colorway: 'civic_limestone', accentColor: '', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Township Brick Tower', values: { colorway: 'heritage_brick', accentColor: '', spireRatio: 0.85, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Metropolitan Spire', values: { colorway: 'civic_limestone', accentColor: '#FFD166', spireRatio: 1.15, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Illuminated Belfry', values: { colorway: 'slate_copper', accentColor: '#FF9E2C', spireRatio: 1.05, tierSegments: 3, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Heritage Belfry', values: { colorway: 'heritage_brick', accentColor: '#00E5FF', spireRatio: 0.95, tierSegments: 4, hasFloodlights: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['civic_plaza_fountain', 'city_asphalt_avenue', 'metro_tram_stop', 'municipal_patrol_cruiser'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeSubdividedSheet, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_limestone', 'heritage_brick', 'slate_copper'], 'civic_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.85, 1.15, 1.0);
    const tierSegments = clampInt(options.tierSegments, 2, 4, 3);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        civic_limestone: { stone: '#E6DFD1', plinth: '#68707C', roof: '#3E7A6E', trim: '#D4A24C', dark: '#3A414A', banner: '#2F6FD6', window: '#FFBE62', beacon: '#FF5A36' },
        heritage_brick: { stone: '#B55B46', plinth: '#565C66', roof: '#374854', trim: '#CFA052', dark: '#363230', banner: '#C93B4B', window: '#FFCA6B', beacon: '#FF6B3B' },
        slate_copper: { stone: '#5C6676', plinth: '#363D47', roof: '#4A9684', trim: '#C8D2DC', dark: '#252A32', banner: '#3B8C5A', window: '#FFD27D', beacon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_limestone;
    const windowHex = resolveHex(accentColor, pal.window);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        tierSegments,
        plinthLowW: 11.8 * S,
        plinthLowH: 0.85 * S,
        plinthLowD: 10.8 * S,
        plinthUpW: 10.4 * S,
        plinthUpH: 1.15 * S,
        plinthUpD: 9.4 * S,
        hallW: 8.8 * S,
        hallH: 6.4 * S,
        hallD: 7.8 * S,
        shaftBaseW: 5.4 * S,
        tierH: 2.9 * S,
        belfryW: 5.1 * S,
        belfryH: 4.8 * S,
        lanternW: 3.4 * S,
        lanternH: 2.2 * S,
        domeH: 3.6 * S * spireRatio,
        spireH: 3.8 * S * spireRatio,
        rClock: 1.38 * S,
        rCol: 0.24 * S,
        rBell: 0.72 * S,
        rBeacon: 0.28 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matStone = makeMat('mat_ch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matPlinth = makeMat('mat_ch_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matDark = makeMat('mat_ch_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.74, metalness: 0.14
    });
    const matRoof = makeMat('mat_ch_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.74, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_ch_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBanner = makeMat('mat_ch_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matWindow = makeMat('mat_ch_window', 'emissive_core', {
        color: windowHex, roughness: 0.14, metalness: 0.10,
        emissive: windowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: windowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: windowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_ch_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.75 : 0.40,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.40,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_limestone;
        const wHex = rHex(applied.accentColor, p.window);
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_ch_stone) matByName.mat_ch_stone.color.set(p.stone);
        if (matByName.mat_ch_plinth) matByName.mat_ch_plinth.color.set(p.plinth);
        if (matByName.mat_ch_roof) matByName.mat_ch_roof.color.set(p.roof);
        if (matByName.mat_ch_trim) matByName.mat_ch_trim.color.set(p.trim);
        if (matByName.mat_ch_dark) matByName.mat_ch_dark.color.set(p.dark);
        if (matByName.mat_ch_banner) matByName.mat_ch_banner.color.set(p.banner);
        if (matByName.mat_ch_window) {
            matByName.mat_ch_window.color.set(wHex);
            setDayEmissive(matByName.mat_ch_window, wHex, 0.22);
            setNightEmissive(matByName.mat_ch_window, wHex, 1.35);
        }
        if (matByName.mat_ch_beacon) {
            matByName.mat_ch_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_ch_beacon, bHex, 0.40);
            setNightEmissive(matByName.mat_ch_beacon, bHex, 1.75);
        }
    });

    const baseGroup = [];
    const shaftGroup = [];
    const spireGroup = [];

    // 1. Stepped Civic Plinth & Ceremonial Steps
    const plinthLowGeo = makeRoundedBox(L.plinthLowW, L.plinthLowH, L.plinthLowD, 0.14 * S, 2, smooth);
    const plinthLow = markNamedPart(makeMesh('cityhall_plinth_lower', plinthLowGeo, matPlinth));
    plinthLow.position.set(0, L.plinthLowH * 0.5, 0);
    animGroup.add(plinthLow);
    baseGroup.push(plinthLow);
    plinthLowGeo.dispose();

    const plinthUpY = L.plinthLowH + L.plinthUpH * 0.5 - 0.03 * S;
    const plinthUpGeo = makeRoundedBox(L.plinthUpW, L.plinthUpH, L.plinthUpD, 0.14 * S, 2, smooth);
    const plinthUp = markNamedPart(makeMesh('cityhall_plinth_upper', plinthUpGeo, matPlinth));
    plinthUp.position.set(0, plinthUpY, 0);
    animGroup.add(plinthUp);
    baseGroup.push(plinthUp);
    plinthUpGeo.dispose();

    const plinthTopY = L.plinthLowH + L.plinthUpH - 0.03 * S;
    for (let si = 0; si < 3; si++) {
        const stepH = (plinthTopY / 3);
        const stepW = (4.6 + si * 0.52) * S;
        const stepD = 0.78 * S;
        const stepGeo = makeRoundedBox(stepW, stepH, stepD, 0.06 * S, 1, smooth);
        const stepMesh = makeMesh(`cityhall_front_step_${si + 1}`, stepGeo, matStone);
        stepMesh.position.set(0, plinthTopY - stepH * (si + 0.5), L.plinthUpD * 0.5 + (si + 0.42) * stepD * 0.92);
        animGroup.add(stepMesh);
        baseGroup.push(stepMesh);
        stepGeo.dispose();
    }

    // 2. Monumental Civic Hall Podium, Portico, Pediment & Rear Annex
    const hallCenterY = plinthTopY + L.hallH * 0.5 - 0.04 * S;
    const hallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.16 * S, 2, smooth, 0.96));
    const hallBody = markNamedPart(makeMesh('cityhall_podium_body', hallGeo, matStone));
    hallBody.position.set(0, hallCenterY, 0);
    animGroup.add(hallBody);
    baseGroup.push(hallBody);
    hallGeo.dispose();

    const hallTopY = plinthTopY + L.hallH - 0.04 * S;
    const hallCorniceGeo = makeRoundedBox(L.hallW + 0.62 * S, 0.48 * S, L.hallD + 0.62 * S, 0.09 * S, 1, smooth);
    const hallCornice = markNamedPart(makeMesh('cityhall_podium_cornice', hallCorniceGeo, matTrim));
    hallCornice.position.set(0, hallTopY + 0.16 * S, 0);
    animGroup.add(hallCornice);
    baseGroup.push(hallCornice);
    hallCorniceGeo.dispose();

    const hallParapetGeo = makeRoundedBox(L.hallW + 0.24 * S, 0.62 * S, L.hallD + 0.24 * S, 0.08 * S, 1, smooth);
    const hallParapet = makeMesh('cityhall_podium_parapet', hallParapetGeo, matStone);
    hallParapet.position.set(0, hallTopY + 0.64 * S, 0);
    animGroup.add(hallParapet);
    baseGroup.push(hallParapet);
    hallParapetGeo.dispose();

    // Front Entry Recessed Vestibule & Bronze Double Doors
    const entryGeo = makeRecessedPanel(3.4 * S, 3.6 * S, 0.85 * S, 0.34 * S, 0.56 * S, 0.06 * S, { upAxis: '+z' });
    const entryPortal = markNamedPart(makeMesh('cityhall_entry_vestibule', entryGeo, matDark));
    entryPortal.position.set(0, plinthTopY + 1.82 * S, L.hallD * 0.5 + 0.16 * S);
    animGroup.add(entryPortal);
    entryGeo.dispose();

    const doorGeo = makeRoundedBox(1.18 * S, 2.75 * S, 0.16 * S, 0.04 * S, 1, smooth);
    for (const [di, sx] of [-1, 1].entries()) {
        const door = makeMesh(`cityhall_bronze_door_${di === 0 ? 'r' : 'l'}`, doorGeo, matTrim);
        door.position.set(sx * 0.64 * S, plinthTopY + 1.48 * S, L.hallD * 0.5 + 0.14 * S);
        animGroup.add(door);
    }
    doorGeo.dispose();

    // Portico Columns, Entablature Frieze & Classical Pediment
    const colH = 4.65 * S;
    const colProfile = [
        [0, 0], [L.rCol * 1.48, 0], [L.rCol * 1.48, 0.24 * S], [L.rCol * 1.18, 0.42 * S],
        [L.rCol, 0.62 * S], [L.rCol * 0.90, colH - 0.55 * S], [L.rCol * 1.24, colH - 0.28 * S],
        [L.rCol * 1.42, colH - 0.12 * S], [L.rCol * 1.42, colH], [0, colH]
    ];
    const colGeo = makeLatheProfile(colProfile, 12);
    for (const [ci, cx] of [-2.45 * S, -1.05 * S, 1.05 * S, 2.45 * S].entries()) {
        const col = makeMesh(`cityhall_portico_column_${ci + 1}`, colGeo, matStone);
        col.position.set(cx, plinthTopY - 0.03 * S, L.hallD * 0.5 + 1.18 * S);
        animGroup.add(col);
    }
    colGeo.dispose();

    const friezeW = 5.8 * S;
    const friezeH = 0.88 * S;
    const friezeGeo = makeRoundedBox(friezeW, friezeH, 1.55 * S, 0.08 * S, 1, smooth);
    const friezeMesh = markNamedPart(makeMesh('cityhall_portico_frieze', friezeGeo, matStone));
    friezeMesh.position.set(0, plinthTopY + colH + friezeH * 0.44, L.hallD * 0.5 + 0.72 * S);
    animGroup.add(friezeMesh);
    friezeGeo.dispose();

    const pedimentPts = [[-3.15 * S, 0], [3.15 * S, 0], [0, 1.45 * S]];
    const pedimentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pedimentPts, 1.72 * S, 0.08 * S, { axis: 'z', bevelSegments: 2 }));
    const pediment = markNamedPart(makeMesh('cityhall_portico_pediment', pedimentGeo, matRoof));
    pediment.position.set(0, plinthTopY + colH + friezeH * 0.86, L.hallD * 0.5 + 0.72 * S);
    animGroup.add(pediment);
    pedimentGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_ch_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 58px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CITY HALL', w * 0.5, h * 0.42, w - 64);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('CIVIC TOWER · EST. 1924', w * 0.5, h * 0.76, w - 72);
    }, { width: 512, height: 160, dayEmissive: windowHex, dayEmissiveIntensity: 0.16, nightEmissive: windowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('cityhall_frieze_sign', friezeMesh, matPlaque, [3.6 * S, 0.64 * S], {
        face: '+z', surfaceOffset: 0.018 * S, parent: animGroup
    });

    // Side Hall Windows & Rear Ceremonial Balcony (Back-3/4 Polish)
    const hallWinFrameGeo = makeRoundedBox(0.28 * S, 2.2 * S, 1.15 * S, 0.05 * S, 1, smooth);
    const hallWinGlassGeo = makeRoundedBox(0.16 * S, 1.82 * S, 0.84 * S, 0.03 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        for (const [wi, wz] of [-1.85 * S, 0, 1.85 * S].entries()) {
            const wf = makeMesh(`cityhall_side_win_frame_${sx > 0 ? 'l' : 'r'}_${wi + 1}`, hallWinFrameGeo, matDark);
            wf.position.set(sx * (L.hallW * 0.5 + 0.04 * S), plinthTopY + 3.4 * S, wz);
            const wg = makeMesh(`cityhall_side_win_glass_${sx > 0 ? 'l' : 'r'}_${wi + 1}`, hallWinGlassGeo, matWindow, false);
            wg.position.set(sx * (L.hallW * 0.5 + 0.14 * S), plinthTopY + 3.4 * S, wz);
            animGroup.add(wf, wg);
        }
    }
    hallWinFrameGeo.dispose();
    hallWinGlassGeo.dispose();

    const rearAnnexGeo = makeRoundedBox(4.8 * S, 4.4 * S, 1.15 * S, 0.12 * S, 2, smooth);
    const rearAnnex = markNamedPart(makeMesh('cityhall_rear_annex', rearAnnexGeo, matStone));
    rearAnnex.position.set(0, plinthTopY + 2.18 * S, -(L.hallD * 0.5 + 0.42 * S));
    animGroup.add(rearAnnex);
    rearAnnexGeo.dispose();

    const rearBalconyGeo = makeRoundedBox(5.16 * S, 0.34 * S, 1.38 * S, 0.07 * S, 1, smooth);
    const rearBalcony = makeMesh('cityhall_rear_balcony', rearBalconyGeo, matTrim);
    rearBalcony.position.set(0, plinthTopY + 4.48 * S, -(L.hallD * 0.5 + 0.48 * S));
    animGroup.add(rearBalcony);
    rearBalconyGeo.dispose();

    const rearArchGeo = makeRoundedBox(1.25 * S, 2.1 * S, 0.22 * S, 0.05 * S, 1, smooth);
    for (const [ri, rx] of [-1.35 * S, 0, 1.35 * S].entries()) {
        const rWin = makeMesh(`cityhall_rear_window_${ri + 1}`, rearArchGeo, matWindow, false);
        rWin.position.set(rx, plinthTopY + 2.45 * S, -(L.hallD * 0.5 + 0.96 * S));
        animGroup.add(rWin);
    }
    rearArchGeo.dispose();

    // Hero Asymmetry: Left Civic Flagpole + Banner & Right Rear Weather Mast
    const flagBaseX = L.hallW * 0.40;
    const flagBaseZ = L.hallD * 0.40;
    const flagPoleTopY = hallTopY + 5.1 * S;
    const flagPole = markNamedPart(makeStrutBetween('cityhall_civic_flagpole', [flagBaseX, hallTopY + 0.65 * S, flagBaseZ], [flagBaseX, flagPoleTopY, flagBaseZ], [0.11 * S, 0.07 * S], matTrim, { embed: 0.15 * S, radialSeg: 8 }));
    animGroup.add(flagPole);

    const flagFinialGeo = new THREE.SphereGeometry(0.16 * S, 8, 6);
    const flagFinial = makeMesh('cityhall_flag_finial', flagFinialGeo, matTrim);
    flagFinial.position.set(flagBaseX, flagPoleTopY + 0.10 * S, flagBaseZ);
    animGroup.add(flagFinial);
    flagFinialGeo.dispose();

    const flagClothGeo = makeSubdividedSheet(2.15 * S, 1.25 * S, 0.03 * S, {
        segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.96, curveZ: 0.18 * S, pleatAmp: 0.06 * S, pleatCount: 2, centered: false
    });
    const flagCloth = markNamedPart(makeMesh('cityhall_civic_banner', flagClothGeo, matBanner));
    flagCloth.receiveShadow = false;
    flagCloth.position.set(flagBaseX + 1.08 * S, flagPoleTopY - 0.12 * S, flagBaseZ);
    flagCloth.rotation.y = -0.22;
    animGroup.add(flagCloth);
    flagClothGeo.dispose();

    const mastX = -L.hallW * 0.40;
    const mastZ = -L.hallD * 0.38;
    const mastTopY = hallTopY + 3.9 * S;
    const weatherMast = markNamedPart(makeStrutBetween('cityhall_weather_mast', [mastX, hallTopY + 0.65 * S, mastZ], [mastX, mastTopY, mastZ], [0.09 * S, 0.05 * S], matDark, { embed: 0.15 * S, radialSeg: 8 }));
    const mastCross1 = makeStrutBetween('cityhall_mast_cross_1', [mastX - 0.65 * S, mastTopY - 0.75 * S, mastZ], [mastX + 0.65 * S, mastTopY - 0.75 * S, mastZ], 0.04 * S, matTrim, { embed: 0.02 * S, radialSeg: 6 });
    const mastCross2 = makeStrutBetween('cityhall_mast_cross_2', [mastX, mastTopY - 0.35 * S, mastZ - 0.55 * S], [mastX, mastTopY - 0.35 * S, mastZ + 0.55 * S], 0.04 * S, matTrim, { embed: 0.02 * S, radialSeg: 6 });
    animGroup.add(weatherMast, mastCross1, mastCross2);

    // 3. Modular Multi-Tier Clock Tower Shaft (tierSegments: 2..4)
    let curY = hallTopY + 0.40 * S;
    const pilasterGeo = makeRoundedBox(0.58 * S, L.tierH - 0.24 * S, 0.58 * S, 0.07 * S, 1, smooth);
    const tierWinGeo = makeRoundedBox(0.76 * S, 1.55 * S, 0.18 * S, 0.04 * S, 1, smooth);

    for (let ti = 0; ti < L.tierSegments; ti++) {
        const taperFactor = 1.0 - ti * 0.045;
        const tw = L.shaftBaseW * taperFactor;
        const tierDrumGeo = bakeConvexEdgeHighlight(makeRoundedBox(tw, L.tierH, tw, 0.14 * S, 2, smooth, 0.96));
        const tierDrum = markNamedPart(makeMesh(`cityhall_shaft_tier_${ti + 1}`, tierDrumGeo, matStone));
        tierDrum.position.set(0, curY + L.tierH * 0.5, 0);
        animGroup.add(tierDrum);
        shaftGroup.push(tierDrum);
        tierDrumGeo.dispose();

        const bandW = tw + 0.46 * S;
        const bandGeo = makeRoundedBox(bandW, 0.36 * S, bandW, 0.07 * S, 1, smooth);
        const band = makeMesh(`cityhall_shaft_cornice_${ti + 1}`, bandGeo, matTrim);
        band.position.set(0, curY + L.tierH - 0.10 * S, 0);
        animGroup.add(band);
        bandGeo.dispose();

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pil = makeMesh(`cityhall_shaft_pilaster_${ti + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matPlinth);
                pil.position.set(sx * (tw * 0.46 + 0.10 * S), curY + L.tierH * 0.48, sz * (tw * 0.46 + 0.10 * S));
                animGroup.add(pil);
            }
        }

        const winOffset = tw * 0.5 + 0.05 * S;
        for (const [fi, fx, fz, fyRot] of [
            ['f', 0, winOffset, 0],
            ['b', 0, -winOffset, Math.PI],
            ['l', winOffset, 0, Math.PI * 0.5],
            ['r', -winOffset, 0, -Math.PI * 0.5]
        ]) {
            const win = makeMesh(`cityhall_shaft_win_${ti + 1}_${fi}`, tierWinGeo, matWindow, false);
            win.position.set(fx, curY + L.tierH * 0.50, fz);
            win.rotation.y = fyRot;
            animGroup.add(win);
        }

        curY += L.tierH - 0.04 * S;
    }
    pilasterGeo.dispose();
    tierWinGeo.dispose();

    // 4. Hero Belfry & 4-Sided Illuminated Clock Chamber
    const belfryCenterY = curY + L.belfryH * 0.5;
    const belfryGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.belfryW, L.belfryH, L.belfryW, 0.16 * S, 2, smooth));
    const belfryBody = markNamedPart(makeMesh('cityhall_clock_belfry', belfryGeo, matStone));
    belfryBody.position.set(0, belfryCenterY, 0);
    animGroup.add(belfryBody);
    shaftGroup.push(belfryBody);
    belfryGeo.dispose();

    const belfryTopY = curY + L.belfryH;
    const belfryCorniceGeo = makeRoundedBox(L.belfryW + 0.72 * S, 0.48 * S, L.belfryW + 0.72 * S, 0.09 * S, 1, smooth);
    const belfryCornice = markNamedPart(makeMesh('cityhall_belfry_cornice', belfryCorniceGeo, matTrim));
    belfryCornice.position.set(0, belfryTopY - 0.12 * S, 0);
    animGroup.add(belfryCornice);
    belfryCorniceGeo.dispose();

    // 4 Corner Belfry Turrets + Mini Cupola Caps
    const turretGeo = makeRoundedBox(0.92 * S, L.belfryH + 0.55 * S, 0.92 * S, 0.12 * S, 1, smooth);
    const turretCapProfile = [
        [0, 0], [0.56 * S, 0], [0.50 * S, 0.28 * S], [0.32 * S, 0.72 * S], [0.10 * S, 1.18 * S], [0, 1.32 * S]
    ];
    const turretCapGeo = makeLatheProfile(turretCapProfile, 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tx = sx * (L.belfryW * 0.48);
            const tz = sz * (L.belfryW * 0.48);
            const tur = makeMesh(`cityhall_belfry_turret_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, turretGeo, matPlinth);
            tur.position.set(tx, belfryCenterY + 0.22 * S, tz);
            const tCap = makeMesh(`cityhall_turret_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, turretCapGeo, matRoof);
            tCap.position.set(tx, belfryTopY + 0.42 * S, tz);
            animGroup.add(tur, tCap);
        }
    }
    turretGeo.dispose();
    turretCapGeo.dispose();

    // 4 Circular Clock Bezels & 512px Illuminated Clock Dial Decals
    const matClockDial = makeCanvasDecal('mat_ch_clock_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#2A303A';
        ctx2d.lineWidth = 14;
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let hi = 0; hi < 12; hi++) {
            const a = (hi / 12) * Math.PI * 2 - Math.PI * 0.5;
            const rIn = hi % 3 === 0 ? rad * 0.66 : rad * 0.74;
            ctx2d.strokeStyle = '#1E232B';
            ctx2d.lineWidth = hi % 3 === 0 ? 12 : 6;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
            ctx2d.lineTo(cx + Math.cos(a) * (rad * 0.84), cy + Math.sin(a) * (rad * 0.84));
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#1E232B';
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('XII', cx, cy - rad * 0.50, 96);
        ctx2d.fillText('VI', cx, cy + rad * 0.52, 80);
        ctx2d.fillText('III', cx + rad * 0.50, cy, 80);
        ctx2d.fillText('IX', cx - rad * 0.50, cy, 80);
        ctx2d.strokeStyle = '#1B2028';
        ctx2d.lineCap = 'round';
        ctx2d.lineWidth = 16;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx - rad * 0.34, cy - rad * 0.26);
        ctx2d.stroke();
        ctx2d.lineWidth = 11;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + rad * 0.38, cy - rad * 0.42);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true,
        dayEmissive: windowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: windowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const bezelProfile = [
        [0, 0], [L.rClock * 1.12, 0], [L.rClock * 1.12, 0.22 * S], [L.rClock * 1.02, 0.32 * S],
        [L.rClock * 0.96, 0.28 * S], [0, 0.28 * S]
    ];
    const bezelGeo = makeLatheProfile(bezelProfile, 20);
    const clockSideOffset = L.belfryW * 0.5 - 0.04 * S;
    const dialDiam = L.rClock * 1.78;

    for (const [tag, px, pz, rx, rz, decalFace] of [
        ['f', 0, clockSideOffset, Math.PI * 0.5, 0, '+z'],
        ['b', 0, -clockSideOffset, -Math.PI * 0.5, 0, '-z'],
        ['l', clockSideOffset, 0, 0, -Math.PI * 0.5, '+x'],
        ['r', -clockSideOffset, 0, 0, Math.PI * 0.5, '-x']
    ]) {
        const bezel = markNamedPart(makeMesh(`cityhall_clock_bezel_${tag}`, bezelGeo, matTrim));
        bezel.position.set(px, belfryCenterY, pz);
        bezel.rotation.set(rx, 0, rz);
        animGroup.add(bezel);
        mountSurfaceDecal(`cityhall_clock_face_${tag}`, bezel, matClockDial, [dialDiam, dialDiam], {
            face: decalFace, shape: 'circle', surfaceOffset: 0.020 * S, parent: animGroup
        });
    }
    bezelGeo.dispose();

    // 5. Open Bell Gallery / Lantern Arcade & Bronze Civic Bell
    const galleryBaseY = belfryTopY + 0.12 * S;
    const galleryFloorGeo = makeRoundedBox(L.lanternW + 0.55 * S, 0.42 * S, L.lanternW + 0.55 * S, 0.08 * S, 1, smooth);
    const galleryFloor = makeMesh('cityhall_bell_gallery_floor', galleryFloorGeo, matStone);
    galleryFloor.position.set(0, galleryBaseY + 0.21 * S, 0);
    animGroup.add(galleryFloor);
    spireGroup.push(galleryFloor);
    galleryFloorGeo.dispose();

    const galleryTopY = galleryBaseY + 0.42 * S + L.lanternH;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const gx = sx * (L.lanternW * 0.42);
            const gz = sz * (L.lanternW * 0.42);
            const gCol = makeStrutBetween(
                `cityhall_gallery_col_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [gx, galleryBaseY + 0.36 * S, gz], [gx, galleryTopY + 0.08 * S, gz],
                0.20 * S, matStone, { embed: 0.06 * S, radialSeg: 8 }
            );
            animGroup.add(gCol);
        }
    }

    const bellProfile = [
        [0, 0], [L.rBell * 0.18, 0], [L.rBell * 0.22, 0.16 * S], [L.rBell, 0.24 * S],
        [L.rBell * 0.84, 0.52 * S], [L.rBell * 0.58, 0.96 * S], [L.rBell * 0.42, 1.32 * S],
        [L.rBell * 0.24, 1.54 * S], [0, 1.62 * S]
    ];
    const bellGeo = makeLatheProfile(bellProfile, 14);
    const bellMesh = markNamedPart(makeMesh('cityhall_civic_bell', bellGeo, matTrim));
    bellMesh.position.set(0, galleryTopY - 1.68 * S, 0);
    animGroup.add(bellMesh);
    bellGeo.dispose();

    const galleryCapGeo = makeRoundedBox(L.lanternW + 0.78 * S, 0.44 * S, L.lanternW + 0.78 * S, 0.09 * S, 1, smooth);
    const galleryCap = makeMesh('cityhall_bell_gallery_cap', galleryCapGeo, matTrim);
    galleryCap.position.set(0, galleryTopY + 0.18 * S, 0);
    animGroup.add(galleryCap);
    galleryCapGeo.dispose();

    // 6. Copper Mansard Cupola Dome, Helical Ribbon Trim & Aviation Spire
    const domeBaseY = galleryTopY + 0.36 * S;
    const domeR = L.lanternW * 0.52;
    const domeProfile = [
        [0, 0], [domeR, 0], [domeR * 0.96, L.domeH * 0.22], [domeR * 0.76, L.domeH * 0.52],
        [domeR * 0.44, L.domeH * 0.80], [domeR * 0.22, L.domeH], [0, L.domeH]
    ];
    const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile(domeProfile, 16));
    const domeMesh = markNamedPart(makeMesh('cityhall_copper_dome', domeGeo, matRoof));
    domeMesh.position.set(0, domeBaseY, 0);
    animGroup.add(domeMesh);
    spireGroup.push(domeMesh);
    domeGeo.dispose();

    for (let ri = 0; ri < 4; ri++) {
        const ang = (ri / 4) * Math.PI * 2 + Math.PI * 0.25;
        const p0 = [Math.cos(ang) * domeR * 0.96, domeBaseY + 0.15 * S, Math.sin(ang) * domeR * 0.96];
        const p1 = [Math.cos(ang) * domeR * 0.28, domeBaseY + L.domeH - 0.12 * S, Math.sin(ang) * domeR * 0.28];
        animGroup.add(makeStrutBetween(`cityhall_dome_rib_${ri + 1}`, p0, p1, [0.10 * S, 0.06 * S], matTrim, { embed: 0.06 * S, radialSeg: 6 }));
    }

    const spireBaseY = domeBaseY + L.domeH - 0.06 * S;
    const spireProfile = [
        [0, 0], [domeR * 0.34, 0], [domeR * 0.24, L.spireH * 0.35],
        [domeR * 0.12, L.spireH * 0.78], [0.06 * S, L.spireH], [0, L.spireH]
    ];
    const spireGeo = makeLatheProfile(spireProfile, 12);
    const spireMesh = markNamedPart(makeMesh('cityhall_brass_spire', spireGeo, matTrim));
    spireMesh.position.set(0, spireBaseY, 0);
    animGroup.add(spireMesh);
    spireGroup.push(spireMesh);
    spireGeo.dispose();

    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => domeR * (0.34 - 0.24 * t) + 0.05 * S,
        spireBaseY + 0.25 * S, spireBaseY + L.spireH * 0.82,
        { turns: 2.0, samples: 28, thickness: 0.08 * S, width: 0.20 * S, embed: 0.02 * S }
    );
    animGroup.add(markNamedPart(makeMesh('cityhall_spire_helical_trim', ribbonGeo, matRoof)));
    ribbonGeo.dispose();

    const apexY = spireBaseY + L.spireH;
    const beaconGeo = new THREE.SphereGeometry(L.rBeacon, 10, 8);
    const beacon = markNamedPart(makeMesh('cityhall_aviation_beacon', beaconGeo, matBeacon, false));
    beacon.position.set(0, apexY + L.rBeacon * 0.72, 0);
    animGroup.add(beacon);
    spireGroup.push(beacon);
    beaconGeo.dispose();

    // 7. Plaza Brass Floodlights (hasFloodlights)
    if (hasFloodlights) {
        const postGeo = makeRoundedBox(0.52 * S, 1.05 * S, 0.52 * S, 0.08 * S, 1, smooth);
        const capGeo = makeRoundedBox(0.64 * S, 0.18 * S, 0.64 * S, 0.05 * S, 1, smooth);
        const lensGeo = new THREE.SphereGeometry(0.22 * S, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const tag = `${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`;
            const post = makeMesh(`cityhall_plaza_lamp_${tag}`, postGeo, matDark);
            placeOnPlinth(post, plinthUp, { xRatio: fx, zRatio: fz, margin: 0.30 * S, embed: 0.04 * S });
            const lCap = makeMesh(`cityhall_plaza_lamp_cap_${tag}`, capGeo, matTrim);
            lCap.position.set(post.position.x, post.position.y + 0.54 * S, post.position.z);
            const lens = makeMesh(`cityhall_plaza_lamp_lens_${tag}`, lensGeo, matWindow, false);
            lens.position.set(post.position.x, post.position.y + 0.68 * S, post.position.z);
            animGroup.add(post, lCap, lens);
        }
        postGeo.dispose();
        capGeo.dispose();
        lensGeo.dispose();
    }

    // 8. Standard Architectural Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, plinthTopY, L.hallD * 0.5 + 1.48 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, apexY + L.rBeacon * 1.6, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('wall_mount', animGroup, [0, plinthTopY + 3.85 * S, L.hallD * 0.5 + 0.58 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(baseGroup, { name: 'col_cityhall_podium', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftGroup, { name: 'col_cityhall_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(spireGroup, { name: 'col_cityhall_dome_spire', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}