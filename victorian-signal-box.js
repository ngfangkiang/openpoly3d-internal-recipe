// Asset: victorian_signal_box | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Two-story Victorian railway signal box with brick locking room, glazed operating cabin,
// external wooden staircase, pitched slate roof, and articulated trackside semaphore signal.

export const meta = {
    id: 'victorian_signal_box',
    name: 'Victorian Railway Signal Box',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'articulated_signal'],
    sceneTags: ['building', 'signal_box', 'railway', 'victorian', 'tower', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_crimson', options: ['heritage_crimson', 'gwr_cream_green', 'midnight_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        hasSemaphoreAndChimney: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Crimson Box', values: { colorway: 'heritage_crimson', accentColor: '', footprintWidth: 4.2, hasSemaphoreAndChimney: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Branch Line Post', values: { colorway: 'gwr_cream_green', accentColor: '', footprintWidth: 3.6, hasSemaphoreAndChimney: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Mainline Junction', values: { colorway: 'heritage_crimson', accentColor: '', footprintWidth: 4.8, hasSemaphoreAndChimney: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Signal', values: { colorway: 'midnight_slate', accentColor: '#FF9E2C', footprintWidth: 4.5, hasSemaphoreAndChimney: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Depot Cabin Bare', values: { colorway: 'gwr_cream_green', accentColor: '#3FE070', footprintWidth: 4.2, hasSemaphoreAndChimney: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['victorian_station_canopy', 'railway_water_tower', 'cast_iron_footbridge', 'vintage_steam_locomotive'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_crimson', 'gwr_cream_green', 'midnight_slate'], 'heritage_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const hasSemaphoreAndChimney = options.hasSemaphoreAndChimney !== undefined ? Boolean(options.hasSemaphoreAndChimney) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasSemaphoreAndChimney, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_crimson: {
            brick: '#9B483E', stone: '#7C828C', timber: '#F2E7D3', trim: '#8F2D36',
            roof: '#3B4859', iron: '#353B45', brass: '#D4A24C', glow: '#FF9E2C', lamp: '#3FE070'
        },
        gwr_cream_green: {
            brick: '#A65D46', stone: '#868A84', timber: '#F5EBD6', trim: '#2E6347',
            roof: '#46525E', iron: '#343B40', brass: '#D8A84E', glow: '#FFAC38', lamp: '#3FE070'
        },
        midnight_slate: {
            brick: '#7E4A47', stone: '#68717D', timber: '#E6DFD1', trim: '#2F4666',
            roof: '#2C3747', iron: '#2F353F', brass: '#CFA04A', glow: '#FF9E2C', lamp: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);
    const lampHex = resolveHex(accentColor, pal.lamp);

    const wallW = footprintWidth * S;
    const wallD = 2.9 * S;
    const plinthH = 0.24 * S;
    const wallBaseY = plinthH - 0.02 * S;
    const lowerH = 1.92 * S;
    const beltY = wallBaseY + lowerH;
    const upperW = wallW * 0.96;
    const upperD = wallD * 0.96;
    const upperH = 1.72 * S;
    const upperBaseY = beltY + 0.06 * S;
    const roofBaseY = upperBaseY + upperH - 0.06 * S;
    const roofW = upperW + 0.94 * S;
    const roofD = upperD + 0.96 * S;
    const pitchH = 1.46 * S;

    const L = strictLayout({
        S,
        wallTaper: roleProfile.wallTaper || 0.95,
        plinthW: (footprintWidth + 2.0) * S,
        plinthH,
        plinthD: wallD + 1.8 * S,
        wallW,
        wallD,
        wallBaseY,
        lowerH,
        beltY,
        upperW,
        upperD,
        upperH,
        upperBaseY,
        wainscotH: 0.62 * S,
        windowBandH: 0.92 * S,
        roofBaseY,
        roofW,
        roofD,
        pitchH,
        roofThick: 0.15 * S,
        roofSag: 0.08 * S,
        doorX: -wallW * 0.18,
        landW: 0.74 * S,
        landD: 0.96 * S,
        landX: -(wallW * 0.5 + 0.38 * S),
        landZ: -0.34 * S,
        semX: wallW * 0.5 + 0.52 * S,
        semZ: wallD * 0.5 + 0.34 * S,
        semPostH: 4.55 * S,
        rPost: 0.085 * S,
        rFinial: 0.075 * S,
        rBell: 0.11 * S
    });

    const matBrick = makeMat('mat_sig_brick', 'stone_mineral', { color: pal.brick, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matStone = makeMat('mat_sig_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matTimber = makeMat('mat_sig_timber', 'primary_surface', { color: pal.timber, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matTrim = makeMat('mat_sig_trim', 'secondary_trim', { color: pal.trim, roughness: 0.68, metalness: 0.04, microKind: 'wood' });
    const matDarkWood = makeMat('mat_sig_darkwood', 'wood_natural', { color: '#6E4726', roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matRoof = makeMat('mat_sig_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_sig_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_sig_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90 });
    const matWhitePaint = makeMat('mat_sig_white', 'secondary_trim', { color: '#F3EFE6', roughness: 0.52, metalness: 0.04 });
    const matTerra = makeMat('mat_sig_terracotta', 'stone_mineral', { color: '#B85D3B', roughness: 0.84, metalness: 0.02 });
    const matGrass = makeMat('mat_sig_foliage', 'primary_surface', { color: '#4E9A44', roughness: 0.86, metalness: 0.02 });
    const matGlass = makeMat('mat_sig_glass', 'glass_clear', {
        color: '#9FD8F5', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_sig_glow', 'emissive_core', {
        color: glowHex, roughness: 0.20, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matLamp = makeMat('mat_sig_lamp', 'emissive_core', {
        color: lampHex, roughness: 0.12, metalness: 0.06,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.45,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_crimson;
        const g = rHex(applied.accentColor, p.glow);
        const l = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_sig_brick) matByName.mat_sig_brick.color.set(p.brick);
        if (matByName.mat_sig_stone) matByName.mat_sig_stone.color.set(p.stone);
        if (matByName.mat_sig_timber) matByName.mat_sig_timber.color.set(p.timber);
        if (matByName.mat_sig_trim) matByName.mat_sig_trim.color.set(p.trim);
        if (matByName.mat_sig_roof) matByName.mat_sig_roof.color.set(p.roof);
        if (matByName.mat_sig_iron) matByName.mat_sig_iron.color.set(p.iron);
        if (matByName.mat_sig_brass) matByName.mat_sig_brass.color.set(p.brass);
        if (matByName.mat_sig_glow) {
            matByName.mat_sig_glow.color.set(g);
            setDayEmissive(matByName.mat_sig_glow, g, 0.18);
            setNightEmissive(matByName.mat_sig_glow, g, 1.35);
        }
        if (matByName.mat_sig_lamp) {
            matByName.mat_sig_lamp.color.set(l);
            setDayEmissive(matByName.mat_sig_lamp, l, 0.45);
            setNightEmissive(matByName.mat_sig_lamp, l, 1.85);
        }
    });

    // 1. Stepped Ballast & Cobble Plinth
    const plinth = markNamedPart(makeMesh('signal_box_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const ballastPad = makeMesh('signal_box_ballast_pad', makeRoundedBox(L.wallW + 0.42 * S, 0.08 * S, L.wallD + 0.42 * S, 0.03 * S, 2, 2.5), matStone);
    ballastPad.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(ballastPad);

    // 2. Lower Floor: Brick Locking Room
    const lowerWall = markNamedPart(makeMesh('locking_room_brick_base', makeRoundedBox(L.wallW, L.lowerH, L.wallD, 0.06 * S, 2, 2.45, 0.96), matBrick));
    lowerWall.position.set(0, L.wallBaseY + L.lowerH * 0.5, 0);
    animGroup.add(lowerWall);

    const dadoBase = makeMesh('locking_room_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, 0.44 * S, L.wallD + 0.10 * S, 0.04 * S, 2, 2.5), matStone);
    dadoBase.position.set(0, L.wallBaseY + 0.22 * S, 0);
    animGroup.add(dadoBase);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, 0.24 * S, 0.025 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            for (let q = 0; q < 4; q++) {
                const qy = L.wallBaseY + 0.56 * S + q * 0.36 * S;
                const taperQ = 1 - 0.04 * ((qy - L.wallBaseY) / L.lowerH);
                const quoin = makeMesh(`corner_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${q}`, quoinGeo, matStone);
                quoin.position.set(sx * (L.wallW * 0.5 * taperQ - 0.04 * S), qy, sz * (L.wallD * 0.5 * taperQ - 0.04 * S));
                animGroup.add(quoin);
            }
        }
    }
    quoinGeo.dispose();

    // Lower Front Service Door (recessed panel alcove)
    const doorFrame = markNamedPart(makeMesh('locking_room_door', makeRecessedPanel(0.96 * S, 1.54 * S, 0.24 * S, 0.09 * S, 0.16 * S, 0.02 * S), matTrim));
    doorFrame.position.set(L.doorX, L.wallBaseY + 0.77 * S, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(doorFrame);

    const doorLintel = makeMesh('door_stone_lintel', bakeConvexEdgeHighlight(makeRoundedBox(1.14 * S, 0.15 * S, 0.26 * S, 0.025 * S, 1, 2.5)), matStone);
    doorLintel.position.set(L.doorX, L.wallBaseY + 1.59 * S, L.wallD * 0.5 + 0.05 * S);
    animGroup.add(doorLintel);

    const doorStep = makeMesh('door_stone_step', makeRoundedBox(1.16 * S, 0.12 * S, 0.42 * S, 0.03 * S, 1, 2.5), matStone);
    doorStep.position.set(L.doorX, L.plinthH + 0.04 * S, L.wallD * 0.5 + 0.22 * S);
    animGroup.add(doorStep);

    const doorHandle = makeMesh('door_brass_handle', makeRoundedBox(0.05 * S, 0.16 * S, 0.07 * S, 0.015 * S, 1, 2.4), matBrass);
    doorHandle.position.set(L.doorX + 0.28 * S, L.wallBaseY + 0.78 * S, L.wallD * 0.5 + 0.14 * S);
    animGroup.add(doorHandle);

    // Lower Front & Rear Rodding Vent Hatches + Locking Room Windows
    const roddingBox = markNamedPart(makeMesh('signal_rodding_hatch', makeRecessedPanel(1.02 * S, 0.56 * S, 0.22 * S, 0.08 * S, 0.12 * S, 0.018 * S), matIron));
    roddingBox.position.set(L.wallW * 0.24, L.wallBaseY + 0.46 * S, L.wallD * 0.5 + 0.05 * S);
    animGroup.add(roddingBox);

    for (let ri = 0; ri < 3; ri++) {
        const rx = L.wallW * 0.24 + (ri - 1) * 0.24 * S;
        makeStrutBetween(`rodding_bar_${ri}`, [rx, L.wallBaseY + 0.34 * S, L.wallD * 0.5 + 0.06 * S], [rx, L.plinthH + 0.04 * S, L.wallD * 0.5 + 0.52 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }

    const lowWinGeo = makeRecessedPanel(0.76 * S, 0.62 * S, 0.18 * S, 0.07 * S, 0.10 * S, 0.015 * S);
    const lowGlowGeo = makeRoundedBox(0.56 * S, 0.44 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (const [wi, wx, wz, ry] of [
        [1, L.wallW * 0.24, L.wallD * 0.5 + 0.02 * S, 0],
        [2, -L.wallW * 0.22, -(L.wallD * 0.5 + 0.02 * S), Math.PI],
        [3, L.wallW * 0.22, -(L.wallD * 0.5 + 0.02 * S), Math.PI]
    ]) {
        const lwf = makeMesh(`locking_win_frame_${wi}`, lowWinGeo, matTrim);
        lwf.position.set(wx, L.wallBaseY + 1.24 * S, wz);
        lwf.rotation.y = ry;
        const lwg = makeMesh(`locking_win_glow_${wi}`, lowGlowGeo, matGlow, false);
        lwg.position.set(wx, L.wallBaseY + 1.24 * S, wz + (ry === 0 ? 0.015 * S : -0.015 * S));
        lwg.rotation.y = ry;
        animGroup.add(lwf, lwg);
    }
    lowWinGeo.dispose(); lowGlowGeo.dispose();

    // Rear Conduit Pipes (for rich back_34 view)
    for (const cx of [-L.wallW * 0.38, -L.wallW * 0.31]) {
        makeStrutBetween(`rear_conduit_${cx < -L.wallW * 0.34 ? 'a' : 'b'}`, [cx, L.wallBaseY + 0.14 * S, -(L.wallD * 0.5 + 0.06 * S)], [cx, L.beltY + 0.12 * S, -(L.wallD * 0.5 + 0.06 * S)], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }

    // Stringcourse Belt Course between Lower & Upper Floor
    const beltLedge = markNamedPart(makeMesh('signal_box_belt_course', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.24 * S, 0.16 * S, L.wallD + 0.24 * S, 0.035 * S, 2, 2.5)), matTrim));
    beltLedge.position.set(0, L.beltY + 0.04 * S, 0);
    animGroup.add(beltLedge);

    // 3. Upper Floor: Timber Operating Cabin & Wrap-Around Observation Windows
    const wainscot = markNamedPart(makeMesh('cabin_timber_wainscot', makeRoundedBox(L.upperW, L.wainscotH, L.upperD, 0.045 * S, 2, 2.45), matTimber));
    wainscot.position.set(0, L.upperBaseY + L.wainscotH * 0.5, 0);
    animGroup.add(wainscot);

    const winBandY = L.upperBaseY + L.wainscotH + L.windowBandH * 0.5 - 0.02 * S;
    const upperCore = markNamedPart(makeMesh('cabin_interior_glow_core', makeRoundedBox(L.upperW - 0.18 * S, L.windowBandH - 0.04 * S, L.upperD - 0.18 * S, 0.03 * S, 1, 2.5), matGlow, false));
    upperCore.position.set(0, winBandY, 0);
    animGroup.add(upperCore);

    const glassBand = markNamedPart(makeMesh('cabin_observation_glass', makeRoundedBox(L.upperW - 0.08 * S, L.windowBandH - 0.02 * S, L.upperD - 0.08 * S, 0.025 * S, 1, 2.5), matGlass, false));
    glassBand.position.set(0, winBandY, 0);
    animGroup.add(glassBand);

    const upperFascia = makeMesh('cabin_upper_fascia', makeRoundedBox(L.upperW + 0.08 * S, 0.24 * S, L.upperD + 0.08 * S, 0.035 * S, 2, 2.5), matTrim);
    upperFascia.position.set(0, L.upperBaseY + L.upperH - 0.12 * S, 0);
    animGroup.add(upperFascia);

    // Corner Timber Posts & Window Mullions (cleanly proud of glass)
    const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.upperH + 0.04 * S, 0.18 * S, 0.028 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cp = makeMesh(`cabin_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matTrim);
            cp.position.set(sx * (L.upperW * 0.5 - 0.02 * S), L.upperBaseY + L.upperH * 0.5, sz * (L.upperD * 0.5 - 0.02 * S));
            animGroup.add(cp);
        }
    }
    cornerPostGeo.dispose();

    const mullionGeo = makeRoundedBox(0.08 * S, L.windowBandH + 0.06 * S, 0.09 * S, 0.015 * S, 1, 2.5);
    const frontCols = 4;
    for (const sz of [-1, 1]) {
        for (let m = 1; m < frontCols; m++) {
            const mx = -L.upperW * 0.5 + (m / frontCols) * L.upperW;
            const mul = makeMesh(`cabin_mullion_${sz > 0 ? 'f' : 'b'}_${m}`, mullionGeo, matTimber);
            mul.position.set(mx, winBandY, sz * (L.upperD * 0.5 - 0.01 * S));
            animGroup.add(mul);
        }
    }
    for (const sx of [-1, 1]) {
        for (const mz of [-L.upperD * 0.18, L.upperD * 0.18]) {
            const mul = makeMesh(`cabin_mullion_${sx > 0 ? 'l' : 'r'}_${mz > 0 ? 'f' : 'b'}`, mullionGeo, matTimber);
            mul.position.set(sx * (L.upperW * 0.5 - 0.01 * S), winBandY, mz);
            animGroup.add(mul);
        }
    }
    mullionGeo.dispose();

    // Horizontal Window Sill & Mid Transom Rail
    const winSill = makeMesh('cabin_window_sill', makeRoundedBox(L.upperW + 0.14 * S, 0.09 * S, L.upperD + 0.14 * S, 0.02 * S, 1, 2.5), matTrim);
    winSill.position.set(0, L.upperBaseY + L.wainscotH, 0);
    const winTransom = makeMesh('cabin_window_transom', makeRoundedBox(L.upperW + 0.05 * S, 0.06 * S, L.upperD + 0.05 * S, 0.012 * S, 1, 2.5), matTimber);
    winTransom.position.set(0, winBandY + 0.14 * S, 0);
    animGroup.add(winSill, winTransom);

    // Signal Box Nameboard & 512px Canvas Decal
    const nameBoard = markNamedPart(makeMesh('signal_box_nameboard', bakeConvexEdgeHighlight(makeRoundedBox(L.upperW * 0.68, 0.34 * S, 0.09 * S, 0.02 * S, 2, 2.5)), matTrim));
    nameBoard.position.set(0, L.upperBaseY + 0.30 * S, L.upperD * 0.5 + 0.05 * S);
    animGroup.add(nameBoard);

    const nameDecalMat = makeCanvasDecal('mat_sig_nameboard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F7F1E3';
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('NORTH JUNCTION · BOX 4', w * 0.5, h * 0.52, w * 0.86);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('signal_box_name_decal', nameBoard, nameDecalMat, [L.upperW * 0.62, 0.27 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    // Rear Heraldic Railway Plaque
    const rearPlaque = makeMesh('signal_box_rear_plaque', makeRoundedBox(0.64 * S, 0.64 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTrim);
    rearPlaque.position.set(0, L.upperBaseY + 0.31 * S, -(L.upperD * 0.5 + 0.04 * S));
    animGroup.add(rearPlaque);

    const crestDecalMat = makeCanvasDecal('mat_sig_rear_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.trim, primaryColor: '#E6B84C', accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.16 });
    mountSurfaceDecal('signal_box_rear_crest', rearPlaque, crestDecalMat, [0.54 * S, 0.54 * S], { face: '-z', surfaceOffset: 0.005 * S, parent: animGroup });

    // 4. Overhanging Pitched Slate Roof & Gables (ridgeAxis: 'x')
    const roofMesh = markNamedPart(makeMesh('signal_box_slate_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('signal_box_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.20 * S, 0.22 * S, 0.035 * S, 2, 2.5)), matTrim);
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    // Gable Wall Fills (exact evalFlaredRoofY match with 'x' ridgeAxis + 0.03*S embed)
    const gHalfD = L.upperD * 0.48;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.upperW * 0.48, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`signal_box_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
        g.position.set(sgn * (L.upperW * 0.46), L.roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Turned Victorian Gable Finials (watertight closed lathe)
    const finialGeo = makeLatheProfile([
        [0, 0], [L.rFinial * 0.9, 0], [L.rFinial * 0.72, 0.14 * S],
        [L.rFinial * 1.15, 0.24 * S], [L.rFinial * 0.48, 0.36 * S],
        [L.rFinial * 0.65, 0.48 * S], [L.rFinial * 0.18, 0.68 * S], [0, 0.76 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`roof_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sgn * (L.roofW * 0.47), L.roofBaseY + L.pitchH + 0.10 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    // Eaves Support Brackets
    for (const sz of [-1, 1]) {
        for (const bx of [-L.upperW * 0.36, 0, L.upperW * 0.36]) {
            makeStrutBetween(
                `eaves_bracket_${sz > 0 ? 'f' : 'b'}_${bx > 0.01 ? 'l' : bx < -0.01 ? 'r' : 'c'}`,
                [bx, L.roofBaseY - 0.34 * S, sz * (L.upperD * 0.5)],
                [bx, L.roofBaseY - 0.02 * S, sz * (L.upperD * 0.5 + 0.36 * S)],
                0.036 * S, matTrim, { parent: animGroup, embed: 0.025 * S }
            );
        }
    }

    // 5. External Wooden Staircase & Upper Operating Door (Right Side -X, strictly inside plinth)
    const upperDoor = markNamedPart(makeMesh('cabin_side_door', makeRecessedPanel(0.20 * S, 1.48 * S, 0.80 * S, 0.07 * S, 0.12 * S, 0.018 * S, { upAxis: '-x' }), matTrim));
    upperDoor.position.set(-(L.upperW * 0.5 + 0.03 * S), L.upperBaseY + 0.74 * S, L.landZ);
    animGroup.add(upperDoor);

    const landingDeck = markNamedPart(makeMesh('stair_landing_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.landW, 0.12 * S, L.landD, 0.025 * S, 1, 2.5)), matDarkWood));
    landingDeck.position.set(L.landX, L.beltY + 0.02 * S, L.landZ);
    animGroup.add(landingDeck);

    const stairColliders = [landingDeck];
    const landOuterX = L.landX - L.landW * 0.42;
    const landBackZ = L.landZ - L.landD * 0.42;
    const landFrontZ = L.landZ + L.landD * 0.42;

    // Support Posts under Landing (planted into plinth)
    for (const pz of [landBackZ, landFrontZ]) {
        const post = makeStrutBetween(`landing_post_${pz > L.landZ ? 'f' : 'b'}`, [landOuterX, L.plinthH, pz], [landOuterX, L.beltY + 0.02 * S, pz], 0.055 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
        stairColliders.push(post);
    }
    makeStrutBetween('landing_brace_a', [-(L.wallW * 0.5), L.wallBaseY + 1.12 * S, landBackZ], [landOuterX, L.beltY - 0.02 * S, landBackZ], 0.042 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('landing_brace_b', [-(L.wallW * 0.5), L.wallBaseY + 1.12 * S, landFrontZ], [landOuterX, L.beltY - 0.02 * S, landFrontZ], 0.042 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });

    // Landing Guardrail
    const railTopY = L.beltY + 0.92 * S;
    const postTopA = [landOuterX, railTopY, landBackZ];
    const postTopB = [landOuterX, railTopY, landFrontZ];
    const wallRailBack = [-(L.upperW * 0.5), railTopY, landBackZ];
    makeStrutBetween('land_newel_back', [landOuterX, L.beltY + 0.02 * S, landBackZ], postTopA, 0.042 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('land_newel_front', [landOuterX, L.beltY + 0.02 * S, landFrontZ], postTopB, 0.042 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('land_rail_side', postTopA, postTopB, 0.032 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('land_rail_back', wallRailBack, postTopA, 0.032 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('land_baluster_mid', [landOuterX, L.beltY + 0.02 * S, L.landZ], [landOuterX, railTopY, L.landZ], 0.022 * S, matTrim, { parent: animGroup, embed: 0.02 * S });

    // 6 Non-Overlapping Stair Treads + Twin Stringers + Angled Handrail
    const stairBotZ = L.wallD * 0.5 + 0.44 * S;
    const stairRunZ = stairBotZ - landFrontZ;
    const stairRiseY = L.beltY - L.plinthH;
    const stepCount = 6;
    const treadGeo = makeRoundedBox(L.landW - 0.06 * S, 0.065 * S, (stairRunZ / stepCount) * 0.92, 0.014 * S, 1, 2.5);
    for (let st = 0; st < stepCount; st++) {
        const frac = (st + 0.5) / stepCount;
        const sy = L.beltY - frac * stairRiseY;
        const sz = landFrontZ + frac * stairRunZ;
        const tread = makeMesh(`stair_tread_${st + 1}`, treadGeo, matDarkWood);
        tread.position.set(L.landX, sy, sz);
        animGroup.add(tread);
        stairColliders.push(tread);
    }
    treadGeo.dispose();

    const strInnerX = L.landX + L.landW * 0.40;
    const strOuterX = landOuterX;
    for (const [si, sx] of [[1, strInnerX], [2, strOuterX]]) {
        const str = makeStrutBetween(`stair_stringer_${si}`, [sx, L.beltY - 0.04 * S, landFrontZ], [sx, L.plinthH + 0.04 * S, stairBotZ], 0.045 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
        stairColliders.push(str);
    }
    const botNewelTop = [strOuterX, L.plinthH + 0.90 * S, stairBotZ];
    makeStrutBetween('stair_newel_bot', [strOuterX, L.plinthH, stairBotZ], botNewelTop, 0.042 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('stair_handrail', postTopB, botNewelTop, 0.032 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
    for (let b = 1; b <= 3; b++) {
        const bf = b / 4;
        const bz = landFrontZ + bf * stairRunZ;
        const byBot = L.beltY - bf * stairRiseY;
        const byTop = railTopY - bf * (railTopY - botNewelTop[1]);
        makeStrutBetween(`stair_baluster_${b}`, [strOuterX, byBot, bz], [strOuterX, byTop, bz], 0.020 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
    }

    // 6. Trackside Brass Signal Bell & Plinth Shrubbery
    const bellBracket = makeStrutBetween('signal_bell_arm', [L.wallW * 0.34, L.beltY - 0.18 * S, L.wallD * 0.5], [L.wallW * 0.34, L.beltY - 0.18 * S, L.wallD * 0.5 + 0.28 * S], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    const bellGeo = makeLatheProfile([
        [0, 0], [L.rBell * 0.95, 0], [L.rBell * 0.80, 0.06 * S],
        [L.rBell * 0.58, 0.14 * S], [L.rBell * 0.34, 0.20 * S], [0, 0.22 * S]
    ], 12);
    const bellMesh = markNamedPart(makeMesh('brass_signal_bell', bellGeo, matBrass));
    bellMesh.position.set(L.wallW * 0.34, L.beltY - 0.42 * S, L.wallD * 0.5 + 0.24 * S);
    animGroup.add(bellMesh);
    bellGeo.dispose();

    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.78, scaleZ: 1.12 });
    for (const [bi, bx, bz] of [
        [1, L.wallW * 0.5 + 0.46 * S, -(L.wallD * 0.5 + 0.22 * S)],
        [2, -(L.wallW * 0.5 + 0.36 * S), -(L.wallD * 0.5 + 0.26 * S)]
    ]) {
        const bush = makeMesh(`plinth_shrub_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.16 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 7. Hero Asymmetric Structure: Brick Chimney Stack & Articulated Semaphore Signal Post
    if (hasSemaphoreAndChimney) {
        // Tall Victorian Brick Chimney + Twin Terracotta Pots (rear-left +X, -Z)
        const chimX = L.upperW * 0.34;
        const chimZ = -L.upperD * 0.32;
        const chimH = L.lowerH + L.upperH + L.pitchH + 0.56 * S;
        const chimney = markNamedPart(makeMesh('signal_box_chimney', makeRoundedBox(0.64 * S, chimH, 0.64 * S, 0.045 * S, 2, 2.5, 0.90), matBrick));
        chimney.position.set(chimX, L.wallBaseY + chimH * 0.5, chimZ);
        const chimCrown = makeMesh('chimney_corbel_crown', makeRoundedBox(0.80 * S, 0.18 * S, 0.80 * S, 0.035 * S, 2, 2.5), matStone);
        chimCrown.position.set(chimX, L.wallBaseY + chimH + 0.06 * S, chimZ);
        animGroup.add(chimney, chimCrown);

        const potGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.10 * S, 0.26 * S],
            [0.125 * S, 0.32 * S], [0.095 * S, 0.36 * S], [0, 0.36 * S]
        ], 10);
        for (const dx of [-0.16 * S, 0.16 * S]) {
            const pot = makeMesh(`chimney_pot_${dx > 0 ? 'l' : 'r'}`, potGeo, matTerra);
            pot.position.set(chimX + dx, L.wallBaseY + chimH + 0.14 * S, chimZ);
            animGroup.add(pot);
        }
        potGeo.dispose();

        // Trackside Semaphore Signal Post (front-left +X, +Z, strictly inside plinth)
        const semBase = makeMesh('semaphore_iron_base', makeRoundedBox(0.38 * S, 0.22 * S, 0.38 * S, 0.03 * S, 1, 2.5), matIron);
        semBase.position.set(L.semX, L.plinthH + 0.09 * S, L.semZ);
        const semPost = markNamedPart(makeMesh('semaphore_signal_post', makeRoundedBox(L.rPost * 2, L.semPostH, L.rPost * 2, 0.025 * S, 1, 2.5, 0.72), matWhitePaint));
        semPost.position.set(L.semX, L.plinthH + L.semPostH * 0.5, L.semZ);
        const semFinialGeo = makeLatheProfile([
            [0, 0], [0.08 * S, 0], [0.095 * S, 0.08 * S],
            [0.04 * S, 0.22 * S], [0, 0.36 * S]
        ], 10);
        const semFinial = makeMesh('semaphore_post_finial', semFinialGeo, matBrass);
        semFinial.position.set(L.semX, L.plinthH + L.semPostH - 0.02 * S, L.semZ);
        animGroup.add(semBase, semPost, semFinial);
        semFinialGeo.dispose();

        // Rear Service Ladder on Semaphore Post
        const ladZ = L.semZ - L.rPost - 0.06 * S;
        for (const lx of [-0.07 * S, 0.07 * S]) {
            makeStrutBetween(`sem_ladder_rail_${lx > 0 ? 'l' : 'r'}`, [L.semX + lx, L.plinthH + 0.08 * S, ladZ], [L.semX + lx, L.plinthH + L.semPostH - 0.42 * S, ladZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
        for (let r = 0; r < 8; r++) {
            const ry = L.plinthH + 0.42 * S + r * 0.46 * S;
            makeStrutBetween(`sem_ladder_rung_${r}`, [L.semX - 0.07 * S, ry, ladZ], [L.semX + 0.07 * S, ry, ladZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.012 * S });
        }

        // Signal Lamp Housing (mounted on -Z rear side of post, clear of rotating arm on +Z)
        const armPivotY = L.plinthH + L.semPostH - 0.44 * S;
        const lampHousing = markNamedPart(makeMesh('semaphore_lamp_housing', makeRoundedBox(0.22 * S, 0.28 * S, 0.22 * S, 0.03 * S, 1, 2.5), matIron));
        lampHousing.position.set(L.semX, armPivotY - 0.04 * S, L.semZ - L.rPost - 0.14 * S);
        const lampLens = makeMesh('semaphore_lamp_lens', makeRoundedBox(0.12 * S, 0.12 * S, 0.06 * S, 0.02 * S, 1, 2.5), matLamp, false);
        lampLens.position.set(L.semX, armPivotY - 0.04 * S, L.semZ + L.rPost + 0.02 * S);
        animGroup.add(lampHousing, lampLens);

        // Articulated Semaphore Arm Pivot (zeroed rest pose, Z-axis hinge)
        const semArmPivot = mountPivotAtLocal('semaphore_arm_pivot', animGroup, [L.semX, armPivotY, L.semZ + L.rPost + 0.09 * S], {
            role: 'semaphore_blade',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-45, 0] }
        });
        const armHub = makeMesh('semaphore_arm_hub', makeRoundedBox(0.14 * S, 0.18 * S, 0.09 * S, 0.02 * S, 1, 2.5), matIron);
        const armBlade = markNamedPart(makeMesh('semaphore_signal_blade', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.22 * S, 0.045 * S, 0.012 * S, 1, 2.5)), matWhitePaint));
        armBlade.position.set(0.56 * S, 0, 0.02 * S);
        const armCounterweight = makeMesh('semaphore_counterweight', makeRoundedBox(0.24 * S, 0.16 * S, 0.06 * S, 0.02 * S, 1, 2.5), matIron);
        armCounterweight.position.set(-0.18 * S, -0.02 * S, 0);
        semArmPivot.add(armHub, armBlade, armCounterweight);

        const bladeDecalMat = makeCanvasDecal('mat_sig_blade', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#C93B4B';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#F7F1E3';
            ctx2d.fillRect(w * 0.68, 0, w * 0.14, h);
        }, { width: 256, height: 64, roughness: 0.44, metalness: 0.08 });
        mountSurfaceDecal('semaphore_blade_front', armBlade, bladeDecalMat, [1.14 * S, 0.20 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: semArmPivot });
        mountSurfaceDecal('semaphore_blade_back', armBlade, bladeDecalMat, [1.14 * S, 0.20 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: semArmPivot });

        addAutoCollider([semBase, semPost], { name: 'col_semaphore_post', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    // 8. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH, L.wallD * 0.5 + 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.34, L.beltY + 0.12 * S, L.wallD * 0.5 + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, lowerWall, wainscot, upperCore, roofMesh], { name: 'col_signal_box_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(stairColliders, { name: 'col_signal_box_stairs', type: 'box', parentNode: animGroup, layer: 'architecture' });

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