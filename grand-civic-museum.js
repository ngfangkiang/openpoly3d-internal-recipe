// Asset: grand_civic_museum | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental neoclassical civic museum landmark with colonnaded portico, ribbed rotunda dome,
// rear gallery apse, asymmetric plaza armillary monument, exhibition banners, and night uplighting.

export const meta = {
    id: 'grand_civic_museum',
    name: 'Grand Civic Museum Landmark',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 12.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'civic_museum', 'night_beacon'],
    sceneTags: ['museum', 'landmark', 'civic', 'neoclassical', 'dome', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_bronze', options: ['limestone_bronze', 'marble_verdigris', 'sandstone_gilded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        hasBanners: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Limestone Grand Museum',
            values: { colorway: 'limestone_bronze', accentColor: '', domeRatio: 1.0, hasBanners: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Classic Heritage Hall',
            values: { colorway: 'sandstone_gilded', accentColor: '', domeRatio: 0.88, hasBanners: false, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Imperial Verdigris Rotunda',
            values: { colorway: 'marble_verdigris', accentColor: '', domeRatio: 1.16, hasBanners: true, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Gala Illumination',
            values: { colorway: 'limestone_bronze', accentColor: '#FF9E2C', domeRatio: 1.04, hasBanners: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimalist Marble Gallery',
            values: { colorway: 'marble_verdigris', accentColor: '#00E5FF', domeRatio: 0.96, hasBanners: false, hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['museum_display_pedestal', 'civic_plaza_fountain', 'classical_sculpture_plinth', 'city_boulevard_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_bronze', 'marble_verdigris', 'sandstone_gilded'], 'limestone_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeRatio = clamp(options.domeRatio, 0.88, 1.16, 1.0);
    const hasBanners = options.hasBanners !== undefined ? Boolean(options.hasBanners) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, domeRatio, hasBanners, hasFloodlights, nightMode, scale: S });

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
        limestone_bronze: { stone: '#E6DEC8', plinth: '#565D68', dome: '#4E6B62', metal: '#D4A24C', banner: '#B83444', glass: '#8FD3F4', glow: '#FF9E2C' },
        marble_verdigris: { stone: '#F1EFEA', plinth: '#4A525D', dome: '#468A7C', metal: '#C9B178', banner: '#2B5EA8', glass: '#9CE0FA', glow: '#FFE08A' },
        sandstone_gilded: { stone: '#D7B98A', plinth: '#5C4A3C', dome: '#5D4C3E', metal: '#DFA84A', banner: '#2E7855', glass: '#90C8E0', glow: '#FFAE38' }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        domeRatio,
        terraceW: 22.4 * S,
        terraceD: 16.8 * S,
        terraceH: 0.72 * S,
        plinthW: 20.6 * S,
        plinthD: 15.0 * S,
        plinthH: 1.48 * S,
        deckY: 2.16 * S,
        hallW: 11.4 * S,
        hallD: 11.4 * S,
        hallH: 9.30 * S,
        hallTopY: 11.42 * S,
        wingW: 5.2 * S,
        wingD: 9.0 * S,
        wingH: 7.70 * S,
        wingOffsetX: 7.75 * S,
        porticoZ: 7.02 * S,
        colH: 7.25 * S,
        rCol: 0.42 * S,
        atticW: 8.6 * S,
        atticH: 1.75 * S,
        rDrum: 3.85 * S,
        drumH: 4.85 * S * domeRatio,
        rDome: 3.74 * S,
        domeH: 4.45 * S * domeRatio,
        rLantern: 1.12 * S,
        lanternH: 1.85 * S * domeRatio,
        spireH: 1.65 * S * domeRatio,
        rApse: 3.35 * S,
        apseH: 8.20 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_mus_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matPlinth = makeMat('mat_mus_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matDome = makeMat('mat_mus_dome', 'secondary_trim', {
        color: pal.dome, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_mus_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBanner = makeMat('mat_mus_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_mus_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.08,
        dayEmissive: pal.glass, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matGlow = makeMat('mat_mus_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matSign = makeCanvasDecal('mat_mus_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A2F38';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.stone;
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = pal.metal;
        ctx2d.font = 'bold 54px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GRAND MUSEUM', w * 0.5, h * 0.52, w - 76);
    }, {
        width: 512, height: 144,
        roughness: 0.42, metalness: 0.25,
        dayEmissive: pal.metal, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mus_stone) matByName.mat_mus_stone.color.set(p.stone);
        if (matByName.mat_mus_plinth) matByName.mat_mus_plinth.color.set(p.plinth);
        if (matByName.mat_mus_dome) matByName.mat_mus_dome.color.set(p.dome);
        if (matByName.mat_mus_metal) matByName.mat_mus_metal.color.set(p.metal);
        if (matByName.mat_mus_banner) matByName.mat_mus_banner.color.set(p.banner);
        if (matByName.mat_mus_glass) {
            matByName.mat_mus_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_mus_glass, p.glass, 0.08);
            setNightEmissive(matByName.mat_mus_glass, g, 0.85);
        }
        if (matByName.mat_mus_glow) {
            matByName.mat_mus_glow.color.set(g);
            setDayEmissive(matByName.mat_mus_glow, g, 0.35);
            setNightEmissive(matByName.mat_mus_glow, g, 1.65);
        }
        if (matByName.mat_mus_sign) {
            setDayEmissive(matByName.mat_mus_sign, p.metal, 0.16);
            setNightEmissive(matByName.mat_mus_sign, g, 1.15);
        }
    });

    const baseGroup = makeGroup('museum_base_group');
    const hallGroup = makeGroup('museum_hall_group');
    const rotundaGroup = makeGroup('museum_rotunda_group');
    animGroup.add(baseGroup, hallGroup, rotundaGroup);

    // 1. Stepped Plaza Terrace, Stylobate Plinth & Grand Staircase
    const terrace = markNamedPart(makeMesh('museum_plaza_terrace', makeRoundedBox(L.terraceW, L.terraceH, L.terraceD, 0.12 * S, 2, L.smooth), matPlinth));
    terrace.position.set(0, L.terraceH * 0.5, 0);
    baseGroup.add(terrace);

    const plinth = markNamedPart(makeMesh('museum_stylobate_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, L.smooth), matStone));
    plinth.position.set(0, L.terraceH + L.plinthH * 0.5 - 0.04 * S, 0);
    baseGroup.add(plinth);

    const stairW = 8.4 * S;
    for (let si = 0; si < 4; si++) {
        const sh = (L.deckY - 0.04 * S) * ((4 - si) / 4);
        const sd = 0.68 * S;
        const step = makeMesh(`museum_front_stair_${si + 1}`, makeRoundedBox(stairW - si * 0.04 * S, sh, sd, 0.05 * S, 1, L.smooth), matStone);
        step.position.set(0, sh * 0.5, L.plinthD * 0.5 + sd * (si + 0.5) - 0.04 * S);
        baseGroup.add(step);
    }

    const cheekGeo = makeRoundedBox(0.95 * S, L.deckY + 0.32 * S, 2.95 * S, 0.08 * S, 1, L.smooth);
    const cheekCapGeo = makeRoundedBox(1.12 * S, 0.24 * S, 3.12 * S, 0.06 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const cheek = makeMesh(`museum_stair_cheek_${side}`, cheekGeo, matPlinth);
        cheek.position.set(sx * (stairW * 0.5 + 0.56 * S), (L.deckY + 0.32 * S) * 0.5, L.plinthD * 0.5 + 1.38 * S);
        const cap = makeMesh(`museum_stair_cheek_cap_${side}`, cheekCapGeo, matStone);
        cap.position.set(cheek.position.x, L.deckY + 0.38 * S, cheek.position.z);
        baseGroup.add(cheek, cap);
    }
    cheekGeo.dispose(); cheekCapGeo.dispose();

    // 2. Main Central Hall, Flanking Exhibition Wings & Roof Skylights
    const centralHall = markNamedPart(makeMesh('museum_central_hall', bakeConvexEdgeHighlight(makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.14 * S, 2, L.smooth)), matStone));
    centralHall.position.set(0, L.deckY + L.hallH * 0.5 - 0.04 * S, -0.35 * S);
    hallGroup.add(centralHall);

    const centralFrieze = markNamedPart(makeMesh('museum_central_frieze', makeRoundedBox(L.hallW + 0.56 * S, 0.72 * S, L.hallD + 0.56 * S, 0.09 * S, 1, L.smooth), matPlinth));
    centralFrieze.position.set(0, L.hallTopY - 0.24 * S, -0.35 * S);
    const centralParapet = makeMesh('museum_central_parapet', makeRoundedBox(L.hallW - 0.44 * S, 0.64 * S, L.hallD - 0.44 * S, 0.08 * S, 1, L.smooth), matStone);
    centralParapet.position.set(0, L.hallTopY + 0.34 * S, -0.35 * S);
    hallGroup.add(centralFrieze, centralParapet);

    const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingW, L.wingH, L.wingD, 0.12 * S, 2, L.smooth));
    const wingCorniceGeo = makeRoundedBox(L.wingW + 0.46 * S, 0.54 * S, L.wingD + 0.46 * S, 0.08 * S, 1, L.smooth);
    const wingBaseBandGeo = makeRoundedBox(L.wingW + 0.24 * S, 0.65 * S, L.wingD + 0.24 * S, 0.07 * S, 1, L.smooth);
    const skylightFrameGeo = makeRoundedBox(L.wingW * 0.64, 0.52 * S, L.wingD * 0.66, 0.07 * S, 1, L.smooth);
    const skylightGlassGeo = makeRoundedBox(L.wingW * 0.56, 0.44 * S, L.wingD * 0.58, 0.08 * S, 1, L.smooth, 0.65);

    const winFrameGeo = makeRecessedPanel(1.38 * S, 3.65 * S, 0.42 * S, 0.18 * S, 0.24 * S, 0.04 * S);
    const winGlassGeo = makeRoundedBox(0.98 * S, 3.22 * S, 0.14 * S, 0.03 * S, 1, L.smooth);
    const winSillGeo = makeRoundedBox(1.56 * S, 0.22 * S, 0.52 * S, 0.04 * S, 1, L.smooth);
    const pilasterGeo = makeRoundedBox(0.56 * S, L.wingH - 0.55 * S, 0.42 * S, 0.06 * S, 1, L.smooth);

    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const wx = sx * L.wingOffsetX;
        const wz = -0.55 * S;
        const wing = markNamedPart(makeMesh(`museum_wing_${side}`, wingGeo, matStone));
        wing.position.set(wx, L.deckY + L.wingH * 0.5 - 0.04 * S, wz);
        const cornice = makeMesh(`museum_wing_cornice_${side}`, wingCorniceGeo, matPlinth);
        cornice.position.set(wx, L.deckY + L.wingH - 0.18 * S, wz);
        const baseBand = makeMesh(`museum_wing_baseband_${side}`, wingBaseBandGeo, matPlinth);
        baseBand.position.set(wx, L.deckY + 0.30 * S, wz);
        const skyFrame = makeMesh(`museum_wing_skylight_frame_${side}`, skylightFrameGeo, matMetal);
        skyFrame.position.set(wx, L.deckY + L.wingH + 0.22 * S, wz);
        const skyGlass = makeMesh(`museum_wing_skylight_glass_${side}`, skylightGlassGeo, matGlass, false);
        skyGlass.position.set(wx, L.deckY + L.wingH + 0.62 * S, wz);
        hallGroup.add(wing, cornice, baseBand, skyFrame, skyGlass);

        // Front & Back Exhibition Windows on Wings
        for (const sz of [1, -1]) {
            const ftag = sz > 0 ? 'f' : 'b';
            for (const [wi, dx] of [[-1.12 * S], [1.12 * S]].map((v, idx) => [idx + 1, v[0]])) {
                const winX = wx + dx;
                const winY = L.deckY + L.wingH * 0.52;
                const winZ = wz + sz * (L.wingD * 0.5 + 0.04 * S);
                const wf = makeMesh(`museum_wing_win_${side}_${ftag}_${wi}`, winFrameGeo, matStone);
                wf.position.set(winX, winY, winZ);
                if (sz < 0) wf.rotation.y = Math.PI;
                const wg = makeMesh(`museum_wing_glass_${side}_${ftag}_${wi}`, winGlassGeo, matGlass, false);
                wg.position.set(winX, winY, winZ + sz * 0.02 * S);
                const ws = makeMesh(`museum_wing_sill_${side}_${ftag}_${wi}`, winSillGeo, matPlinth);
                ws.position.set(winX, winY - 1.92 * S, winZ + sz * 0.06 * S);
                hallGroup.add(wf, wg, ws);
            }
            const pil = makeMesh(`museum_wing_pilaster_${side}_${ftag}`, pilasterGeo, matStone);
            pil.position.set(wx, L.deckY + L.wingH * 0.49, wz + sz * (L.wingD * 0.5 + 0.06 * S));
            hallGroup.add(pil);
        }

        // Outer Side Gallery Window (+X / -X)
        const sideWinFrame = makeMesh(`museum_wing_side_win_${side}`, makeRecessedPanel(0.42 * S, 3.65 * S, 2.20 * S, 0.20 * S, 0.24 * S, 0.04 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matStone);
        sideWinFrame.position.set(wx + sx * (L.wingW * 0.5 + 0.04 * S), L.deckY + L.wingH * 0.52, wz);
        const sideWinGlass = makeMesh(`museum_wing_side_glass_${side}`, makeRoundedBox(0.14 * S, 3.20 * S, 1.78 * S, 0.03 * S, 1, L.smooth), matGlass, false);
        sideWinGlass.position.set(wx + sx * (L.wingW * 0.5 + 0.06 * S), L.deckY + L.wingH * 0.52, wz);
        hallGroup.add(sideWinFrame, sideWinGlass);
    }
    wingGeo.dispose(); wingCorniceGeo.dispose(); wingBaseBandGeo.dispose();
    skylightFrameGeo.dispose(); skylightGlassGeo.dispose();
    winFrameGeo.dispose(); winGlassGeo.dispose(); winSillGeo.dispose(); pilasterGeo.dispose();

    // 3. Rear Semicircular Gallery Apse (-Z Back-3/4 Polish)
    const apseZ = -0.35 * S - L.hallD * 0.5 + 0.45 * S;
    const apseGeo = makeLatheProfile([
        [0, 0],
        [L.rApse + 0.20 * S, 0],
        [L.rApse + 0.20 * S, 0.65 * S],
        [L.rApse, 0.72 * S],
        [L.rApse, L.apseH - 0.55 * S],
        [L.rApse + 0.28 * S, L.apseH - 0.42 * S],
        [L.rApse + 0.28 * S, L.apseH],
        [0, L.apseH]
    ], lodSeg(20, 12));
    const apse = markNamedPart(makeMesh('museum_rear_apse', apseGeo, matStone));
    apse.position.set(0, L.deckY - 0.04 * S, apseZ);
    hallGroup.add(apse);
    apseGeo.dispose();

    const apseCapGeo = makeLatheProfile([
        [0, 0],
        [L.rApse - 0.08 * S, 0],
        [L.rApse * 0.78, 0.85 * S],
        [L.rApse * 0.36, 1.38 * S],
        [0, 1.56 * S]
    ], lodSeg(18, 12));
    const apseCap = makeMesh('museum_rear_apse_roof', apseCapGeo, matDome);
    apseCap.position.set(0, L.deckY + L.apseH - 0.08 * S, apseZ);
    hallGroup.add(apseCap);
    apseCapGeo.dispose();

    const apseWinGeo = makeRoundedBox(0.88 * S, 3.15 * S, 0.26 * S, 0.05 * S, 1, L.smooth);
    for (const [ai, angDeg] of [[1, -40], [2, 0], [3, 40]]) {
        const rad = (angDeg * Math.PI) / 180;
        const aw = makeMesh(`museum_apse_win_${ai}`, apseWinGeo, matGlass, false);
        aw.position.set(Math.sin(rad) * (L.rApse - 0.02 * S), L.deckY + L.apseH * 0.52, apseZ - Math.cos(rad) * (L.rApse - 0.02 * S));
        aw.rotation.y = -rad;
        hallGroup.add(aw);
    }
    apseWinGeo.dispose();

    // 4. Grand Neoclassical Portico, Columns, Pediment & Recessed Entrance Vestibule (+Z)
    const entryAlcove = markNamedPart(makeMesh('museum_entrance_vestibule', makeRecessedPanel(3.60 * S, 4.75 * S, 0.74 * S, 0.36 * S, 0.48 * S, 0.06 * S), matPlinth));
    entryAlcove.position.set(0, L.deckY + 2.34 * S, -0.35 * S + L.hallD * 0.5 + 0.08 * S);
    hallGroup.add(entryAlcove);

    const doorPanelGeo = makeRoundedBox(1.36 * S, 3.85 * S, 0.18 * S, 0.04 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        const door = makeMesh(`museum_bronze_door_${sx > 0 ? 'l' : 'r'}`, doorPanelGeo, matMetal);
        door.position.set(sx * 0.71 * S, L.deckY + 1.98 * S, entryAlcove.position.z - 0.06 * S);
        hallGroup.add(door);
    }
    doorPanelGeo.dispose();

    const fanlight = makeMesh('museum_entrance_fanlight', makeRoundedBox(2.72 * S, 0.58 * S, 0.14 * S, 0.04 * S, 1, L.smooth), matGlass, false);
    fanlight.position.set(0, L.deckY + 4.18 * S, entryAlcove.position.z - 0.04 * S);
    hallGroup.add(fanlight);

    const colProfileGeo = makeLatheProfile([
        [0, 0],
        [L.rCol * 1.48, 0],
        [L.rCol * 1.48, 0.34 * S],
        [L.rCol * 1.24, 0.54 * S],
        [L.rCol * 1.04, 0.72 * S],
        [L.rCol * 0.96, L.colH * 0.52],
        [L.rCol * 0.86, L.colH - 0.62 * S],
        [L.rCol * 1.18, L.colH - 0.34 * S],
        [L.rCol * 1.44, L.colH - 0.24 * S],
        [L.rCol * 1.44, L.colH],
        [0, L.colH]
    ], lodSeg(14, 10));

    const colXs = [-4.45 * S, -2.80 * S, -1.25 * S, 1.25 * S, 2.80 * S, 4.45 * S];
    for (const [ci, cx] of colXs.entries()) {
        const col = makeMesh(`museum_portico_column_${ci + 1}`, colProfileGeo, matStone);
        col.position.set(cx, L.deckY - 0.04 * S, L.porticoZ);
        hallGroup.add(col);
    }
    colProfileGeo.dispose();

    const architrave = markNamedPart(makeMesh('museum_portico_architrave', makeRoundedBox(10.6 * S, 0.88 * S, 2.55 * S, 0.08 * S, 1, L.smooth), matStone));
    architrave.position.set(0, L.deckY + L.colH + 0.36 * S, L.porticoZ - 0.42 * S);
    hallGroup.add(architrave);

    mountSurfaceDecal('museum_entablature_sign', architrave, matSign, [6.2 * S, 0.56 * S], {
        face: '+z',
        surfaceOffset: 0.020 * S,
        parent: hallGroup
    });

    const pedW = 11.2 * S;
    const pedH = 2.55 * S;
    const pedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-pedW * 0.5, 0],
        [pedW * 0.5, 0],
        [0, pedH]
    ], 2.40 * S, 0.12 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.08 * S }));
    const pediment = markNamedPart(makeMesh('museum_portico_pediment', pedGeo, matStone));
    pediment.position.set(0, L.deckY + L.colH + 0.76 * S, L.porticoZ - 0.42 * S);
    hallGroup.add(pediment);
    pedGeo.dispose();

    const tympGeo = makeBeveledExtrude([
        [-pedW * 0.36, 0.22 * S],
        [pedW * 0.36, 0.22 * S],
        [0, pedH - 0.38 * S]
    ], 0.28 * S, 0.04 * S, { axis: 'z', bevelSegments: 1 });
    const tympanum = makeMesh('museum_pediment_tympanum', tympGeo, matPlinth);
    tympanum.position.set(0, L.deckY + L.colH + 0.76 * S, L.porticoZ + 0.82 * S);
    hallGroup.add(tympanum);
    tympGeo.dispose();

    const emblemGeo = makeLatheProfile([
        [0, 0],
        [0.64 * S, 0],
        [0.64 * S, 0.14 * S],
        [0.44 * S, 0.24 * S],
        [0, 0.28 * S]
    ], lodSeg(14, 10));
    emblemGeo.rotateX(Math.PI * 0.5);
    const emblem = makeMesh('museum_pediment_emblem', emblemGeo, matMetal);
    emblem.position.set(0, L.deckY + L.colH + 1.66 * S, L.porticoZ + 0.94 * S);
    hallGroup.add(emblem);
    emblemGeo.dispose();

    // 5. Monumental Rotunda Attic, Colonnaded Drum, Ribbed Dome, Lantern & Spire
    const atticBaseY = L.hallTopY - 0.06 * S;
    const attic = markNamedPart(makeMesh('museum_rotunda_attic', makeRoundedBox(L.atticW, L.atticH, L.atticW, 0.14 * S, 2, L.smooth), matStone));
    attic.position.set(0, atticBaseY + L.atticH * 0.5, -0.35 * S);
    const atticCornice = makeMesh('museum_rotunda_attic_cornice', makeRoundedBox(L.atticW + 0.48 * S, 0.42 * S, L.atticW + 0.48 * S, 0.08 * S, 1, L.smooth), matPlinth);
    atticCornice.position.set(0, atticBaseY + L.atticH - 0.14 * S, -0.35 * S);
    rotundaGroup.add(attic, atticCornice);

    const drumBaseY = atticBaseY + L.atticH - 0.06 * S;
    const drumGeo = makeLatheProfile([
        [0, 0],
        [L.rDrum + 0.24 * S, 0],
        [L.rDrum + 0.24 * S, 0.48 * S],
        [L.rDrum, 0.56 * S],
        [L.rDrum, L.drumH - 0.52 * S],
        [L.rDrum + 0.34 * S, L.drumH - 0.38 * S],
        [L.rDrum + 0.34 * S, L.drumH],
        [0, L.drumH]
    ], lodSeg(24, 16));
    const drum = markNamedPart(makeMesh('museum_rotunda_drum', drumGeo, matStone));
    drum.position.set(0, drumBaseY, -0.35 * S);
    rotundaGroup.add(drum);
    drumGeo.dispose();

    const drumColGeo = makeLatheProfile([
        [0, 0],
        [0.34 * S, 0],
        [0.26 * S, 0.32 * S],
        [0.24 * S, L.drumH - 0.85 * S],
        [0.34 * S, L.drumH - 0.58 * S],
        [0, L.drumH - 0.58 * S]
    ], lodSeg(10, 8));
    const drumWinGeo = makeRoundedBox(0.92 * S, L.drumH * 0.54, 0.24 * S, 0.04 * S, 1, L.smooth);
    for (let di = 0; di < 8; di++) {
        const ang = (di / 8) * Math.PI * 2;
        const dc = makeMesh(`museum_drum_column_${di + 1}`, drumColGeo, matStone);
        dc.position.set(Math.sin(ang) * (L.rDrum + 0.16 * S), drumBaseY + 0.36 * S, -0.35 * S + Math.cos(ang) * (L.rDrum + 0.16 * S));
        rotundaGroup.add(dc);

        const winAng = ang + Math.PI / 8;
        const dw = makeMesh(`museum_drum_clerestory_${di + 1}`, drumWinGeo, matGlass, false);
        dw.position.set(Math.sin(winAng) * (L.rDrum - 0.02 * S), drumBaseY + L.drumH * 0.50, -0.35 * S + Math.cos(winAng) * (L.rDrum - 0.02 * S));
        dw.rotation.y = winAng;
        rotundaGroup.add(dw);
    }
    drumColGeo.dispose(); drumWinGeo.dispose();

    const domeBaseY = drumBaseY + L.drumH - 0.06 * S;
    const domePts = [[0, 0], [L.rDome, 0]];
    const domeSteps = 8;
    for (let i = 1; i <= domeSteps; i++) {
        const t = i / domeSteps;
        const theta = t * Math.PI * 0.48;
        const rx = Math.max(L.rLantern * 0.88, L.rDome * Math.cos(theta));
        const ry = L.domeH * Math.sin(theta);
        domePts.push([rx, ry]);
    }
    domePts.push([0, L.domeH]);
    const domeGeo = makeLatheProfile(domePts, lodSeg(24, 16));
    const dome = markNamedPart(makeMesh('museum_rotunda_dome', domeGeo, matDome));
    dome.position.set(0, domeBaseY, -0.35 * S);
    rotundaGroup.add(dome);
    domeGeo.dispose();

    const collarGeo = wrapRibbonOnSurface(() => L.rDome + 0.06 * S, domeBaseY + 0.18 * S, domeBaseY + 0.56 * S, {
        turns: 1.0, samples: 24, thickness: 0.14 * S, width: 0.28 * S, embed: 0.02 * S
    });
    const collarRibbon = makeMesh('museum_dome_collar_band', collarGeo, matMetal);
    collarRibbon.position.set(0, 0, -0.35 * S);
    rotundaGroup.add(collarRibbon);
    collarGeo.dispose();

    for (let ri = 0; ri < 8; ri++) {
        const ang = (ri / 8) * Math.PI * 2;
        const ribCurve = [];
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const theta = t * Math.PI * 0.47;
            const rad = Math.max(L.rLantern * 0.94, L.rDome * Math.cos(theta)) + 0.04 * S;
            ribCurve.push([Math.sin(ang) * rad, domeBaseY + L.domeH * Math.sin(theta), -0.35 * S + Math.cos(ang) * rad]);
        }
        const ribGeo = makeTaperedTube(ribCurve, [0.15 * S, 0.13 * S, 0.10 * S], 10, 6);
        rotundaGroup.add(makeMesh(`museum_dome_rib_${ri + 1}`, ribGeo, matMetal));
        ribGeo.dispose();
    }

    const lanternBaseY = domeBaseY + L.domeH - 0.14 * S;
    const lanternCoreGeo = makeLatheProfile([
        [0, 0],
        [L.rLantern * 0.84, 0],
        [L.rLantern * 0.84, L.lanternH * 0.82],
        [0, L.lanternH * 0.82]
    ], lodSeg(14, 10));
    const lanternCore = markNamedPart(makeMesh('museum_lantern_core', lanternCoreGeo, matGlow, false));
    lanternCore.position.set(0, lanternBaseY + 0.16 * S, -0.35 * S);
    rotundaGroup.add(lanternCore);
    lanternCoreGeo.dispose();

    const lanternCapGeo = makeLatheProfile([
        [0, 0],
        [L.rLantern * 1.18, 0],
        [L.rLantern * 1.18, 0.24 * S],
        [L.rLantern * 0.78, 0.56 * S],
        [L.rLantern * 0.26, 0.82 * S],
        [0, 0.92 * S]
    ], lodSeg(16, 10));
    const lanternCap = markNamedPart(makeMesh('museum_lantern_cupola', lanternCapGeo, matDome));
    lanternCap.position.set(0, lanternBaseY + L.lanternH - 0.12 * S, -0.35 * S);
    rotundaGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const mullionGeo = makeRoundedBox(0.20 * S, L.lanternH, 0.20 * S, 0.04 * S, 1, L.smooth);
    for (let mi = 0; mi < 4; mi++) {
        const ang = (mi / 4) * Math.PI * 2 + Math.PI * 0.25;
        const mul = makeMesh(`museum_lantern_mullion_${mi + 1}`, mullionGeo, matMetal);
        mul.position.set(Math.sin(ang) * L.rLantern, lanternBaseY + L.lanternH * 0.5, -0.35 * S + Math.cos(ang) * L.rLantern);
        rotundaGroup.add(mul);
    }
    mullionGeo.dispose();

    const spireBaseY = lanternBaseY + L.lanternH + 0.70 * S;
    const spireGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.16 * S, L.spireH * 0.42],
        [0.07 * S, L.spireH],
        [0, L.spireH]
    ], lodSeg(10, 8));
    const spire = markNamedPart(makeMesh('museum_finial_spire', spireGeo, matMetal));
    spire.position.set(0, spireBaseY, -0.35 * S);
    rotundaGroup.add(spire);
    spireGeo.dispose();

    const roofTipY = spireBaseY + L.spireH + 0.16 * S;
    const beacon = markNamedPart(makeMesh('museum_finial_beacon', new THREE.SphereGeometry(0.24 * S, 10, 8), matGlow, false));
    beacon.position.set(0, roofTipY, -0.35 * S);
    rotundaGroup.add(beacon);

    // 6. Hero Asymmetry: Left Plaza Commemorative Bronze Armillary Monument
    const monGroup = makeGroup('museum_armillary_monument');
    const monPed = markNamedPart(makeMesh('museum_armillary_pedestal', makeRoundedBox(1.55 * S, 1.85 * S, 1.55 * S, 0.09 * S, 1, L.smooth, 0.88), matStone));
    monPed.position.set(0, 0.925 * S, 0);
    const monRing1 = makeMesh('museum_armillary_ring_outer', new THREE.TorusGeometry(0.76 * S, 0.09 * S, 8, 18), matMetal);
    monRing1.position.set(0, 2.55 * S, 0);
    monRing1.rotation.set(0.32, 0.45, 0.24);
    const monRing2 = makeMesh('museum_armillary_ring_inner', new THREE.TorusGeometry(0.56 * S, 0.08 * S, 8, 16), matMetal);
    monRing2.position.set(0, 2.55 * S, 0);
    monRing2.rotation.set(-0.48, -0.35, 0.62);
    const monCore = makeMesh('museum_armillary_orb', new THREE.SphereGeometry(0.26 * S, 10, 8), matDome);
    monCore.position.set(0, 2.55 * S, 0);
    monGroup.add(monPed, monRing1, monRing2, monCore);
    placeOnPlinth(monGroup, plinth, { xRatio: -0.78, zRatio: 0.72, margin: 0.35 * S, embed: 0.04 * S });
    baseGroup.add(monGroup);

    // 7. Structure Knob: Exhibition Banners & Right Ceremonial Flagpole
    if (hasBanners) {
        const bannerGeo = makeSubdividedSheet(0.82 * S, 3.65 * S, 0.05 * S, { segX: 4, segY: 6, bottomWidthRatio: 0.84, curveZ: 0.08 * S, centered: true });
        const rodGeo = makeRoundedBox(1.06 * S, 0.12 * S, 0.12 * S, 0.03 * S, 1, L.smooth);
        const bannerXs = [-3.62 * S, -2.02 * S, 2.02 * S, 3.62 * S];
        for (const [bi, bx] of bannerXs.entries()) {
            const bMesh = makeMesh(`museum_exhibition_banner_${bi + 1}`, bannerGeo, matBanner);
            bMesh.position.set(bx, L.deckY + L.colH * 0.56, L.porticoZ + 0.08 * S);
            const rod = makeMesh(`museum_banner_rod_${bi + 1}`, rodGeo, matMetal);
            rod.position.set(bx, L.deckY + L.colH * 0.56 + 1.84 * S, L.porticoZ + 0.08 * S);
            hallGroup.add(bMesh, rod);
        }
        bannerGeo.dispose(); rodGeo.dispose();

        const poleGroup = makeGroup('museum_ceremonial_flagpole');
        const poleBase = makeMesh('museum_flagpole_base', makeRoundedBox(0.92 * S, 0.72 * S, 0.92 * S, 0.08 * S, 1, L.smooth), matPlinth);
        poleBase.position.set(0, 0.36 * S, 0);
        const poleMast = makeMesh('museum_flagpole_mast', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.06 * S, 8.4 * S], [0, 8.4 * S]], 10), matMetal);
        poleMast.position.set(0, 0.65 * S, 0);
        const pennantGeo = makeSubdividedSheet(1.95 * S, 1.05 * S, 0.04 * S, { segX: 6, segY: 4, bottomWidthRatio: 0.72, curveZ: 0.14 * S, centered: true });
        const pennant = markNamedPart(makeMesh('museum_ceremonial_pennant', pennantGeo, matBanner));
        pennant.position.set(1.02 * S, 8.25 * S, 0);
        poleGroup.add(poleBase, poleMast, pennant);
        pennantGeo.dispose();
        placeOnPlinth(poleGroup, plinth, { xRatio: 0.80, zRatio: 0.74, margin: 0.35 * S, embed: 0.04 * S });
        baseGroup.add(poleGroup);
    }

    // 8. Structure Knob: Architectural Plinth Floodlights
    if (hasFloodlights) {
        const postGeo = makeRoundedBox(0.56 * S, 1.05 * S, 0.56 * S, 0.08 * S, 1, L.smooth);
        const hoodGeo = makeRoundedBox(0.68 * S, 0.24 * S, 0.68 * S, 0.05 * S, 1, L.smooth);
        const lensGeo = new THREE.SphereGeometry(0.22 * S, 8, 6);
        const corners = [[-0.90, 0.88], [0.90, 0.88], [-0.90, -0.88], [0.90, -0.88]];
        for (const [fi, [fx, fz]] of corners.entries()) {
            const post = makeMesh(`museum_floodlight_post_${fi + 1}`, postGeo, matPlinth);
            placeOnPlinth(post, terrace, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.04 * S });
            const hood = makeMesh(`museum_floodlight_hood_${fi + 1}`, hoodGeo, matMetal);
            hood.position.set(post.position.x, post.position.y + 0.58 * S, post.position.z);
            const lens = makeMesh(`museum_floodlight_lens_${fi + 1}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.42 * S, post.position.z);
            baseGroup.add(post, hood, lens);
        }
        postGeo.dispose(); hoodGeo.dispose(); lensGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.deckY, L.plinthD * 0.5 + 2.85 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofTipY + 0.35 * S, -0.35 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_museum_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(hallGroup, { name: 'col_museum_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rotundaGroup, { name: 'col_museum_rotunda', type: 'box', parentNode: animGroup, layer: 'architecture' });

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