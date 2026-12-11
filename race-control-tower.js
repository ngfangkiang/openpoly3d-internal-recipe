// Asset: race_control_tower | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Height: 24-34m
export const meta = {
    id: 'race_control_tower',
    name: 'Grand Prix Race Control Tower',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'race_timing'],
    sceneTags: ['racing', 'motorsport', 'control_tower', 'landmark', 'grand_prix', 'pit_lane', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gp_crimson', options: ['gp_crimson', 'carbon_cobalt', 'endurance_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 },
        tierSegments: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.05, step: 0.01 }
    },
    presets: {
        default_hero: { label: 'Grand Prix Crimson', values: { colorway: 'gp_crimson', accentColor: '', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Club Circuit Tower', values: { colorway: 'endurance_gold', accentColor: '', spireRatio: 0.9, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Championship Megatower', values: { colorway: 'gp_crimson', accentColor: '', spireRatio: 1.1, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.05 } },
        night_or_state: { label: 'Night Street Circuit', values: { colorway: 'carbon_cobalt', accentColor: '#00E5FF', spireRatio: 1.05, tierSegments: 3, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Aero Telemetry Spire', values: { colorway: 'carbon_cobalt', accentColor: '#FF9E2C', spireRatio: 1.05, tierSegments: 4, hasFloodlights: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['pit_lane_garage_bay', 'starting_grid_gantry', 'grandstand_bleacher_block', 'formula_race_car'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gp_crimson', 'carbon_cobalt', 'endurance_gold'], 'gp_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.1, 1.0);
    const tierSegments = clampInt(options.tierSegments, 2, 4, 3);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.92, 1.05, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        gp_crimson: { concrete: '#E6E9EE', livery: '#C93B4B', carbon: '#2E333B', steel: '#B8C4D0', glow: '#FF3B30', flood: '#FFF2D6' },
        carbon_cobalt: { concrete: '#D8DFE8', livery: '#2F6FD6', carbon: '#242A34', steel: '#C2CDD8', glow: '#00E5FF', flood: '#E8F7FF' },
        endurance_gold: { concrete: '#E8E3D9', livery: '#D4A24C', carbon: '#32363E', steel: '#B8C4D0', glow: '#FF9E2C', flood: '#FFF3D1' }
    };
    const pal = PALETTES[colorway] || PALETTES.gp_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tierSegments,
        hasFloodlights,
        plinthW: 11.4 * S,
        plinthD: 10.6 * S,
        plinthH: 1.6 * S,
        lobbyW: 8.2 * S,
        lobbyD: 7.6 * S,
        lobbyH: 4.6 * S,
        shaftW: 4.5 * S,
        shaftD: 4.8 * S,
        shaftH: (10.6 + tierSegments * 1.1) * S * spireRatio,
        cabW: 7.4 * S,
        cabD: 6.8 * S,
        cabH: 3.8 * S,
        roofW: 8.6 * S,
        roofD: 7.8 * S,
        roofH: 1.3 * S,
        spireH: 3.8 * S * spireRatio,
        boardW: 2.35 * S,
        boardD: 0.72 * S,
        boardH: 9.8 * S * spireRatio,
        elevW: 1.85 * S,
        elevD: 2.15 * S
    });

    const matConcrete = makeMat('mat_rc_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matLivery = makeMat('mat_rc_livery', 'primary_surface', {
        color: pal.livery, roughness: 0.42, metalness: 0.08,
        clearcoat: 0.35, clearcoatRoughness: 0.24
    });
    const matCarbon = makeMat('mat_rc_carbon', 'secondary_trim', {
        color: pal.carbon, roughness: 0.58, metalness: 0.14,
        microTexture: true, microKind: 'carbon_weave'
    });
    const matSteel = makeMat('mat_rc_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkInner = makeMat('mat_rc_inner', 'secondary_trim', {
        color: '#1C2028', roughness: 0.86, metalness: 0.04
    });
    const matCurbWhite = makeMat('mat_rc_curb_white', 'stone_mineral', {
        color: '#F2F4F7', roughness: 0.84, metalness: 0.02
    });
    const matGlass = makeMat('mat_rc_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_rc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.7 : 0.4,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.4,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.7, nightUseAccent: true
    });
    const matFlood = makeMat('mat_rc_flood', 'emissive_core', {
        color: pal.flood, roughness: 0.12, metalness: 0.06,
        emissive: pal.flood, emissiveIntensity: nightMode ? 1.8 : 0.25,
        dayEmissive: pal.flood, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.flood, nightEmissiveIntensity: 1.8
    });
    const matStartRed = makeMat('mat_rc_start_light', 'emissive_core', {
        color: '#FF2E2E', roughness: 0.12, metalness: 0.08,
        emissive: '#FF2E2E', emissiveIntensity: nightMode ? 1.9 : 0.55,
        dayEmissive: '#FF2E2E', dayEmissiveIntensity: 0.55,
        nightEmissive: '#FF2E2E', nightEmissiveIntensity: 1.9
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gp_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rc_concrete) matByName.mat_rc_concrete.color.set(p.concrete);
        if (matByName.mat_rc_livery) matByName.mat_rc_livery.color.set(p.livery);
        if (matByName.mat_rc_carbon) matByName.mat_rc_carbon.color.set(p.carbon);
        if (matByName.mat_rc_steel) matByName.mat_rc_steel.color.set(p.steel);
        if (matByName.mat_rc_glow) {
            matByName.mat_rc_glow.color.set(g);
            setDayEmissive(matByName.mat_rc_glow, g, 0.4);
            setNightEmissive(matByName.mat_rc_glow, g, 1.7);
        }
        if (matByName.mat_rc_flood) {
            matByName.mat_rc_flood.color.set(p.flood);
            setDayEmissive(matByName.mat_rc_flood, p.flood, 0.25);
            setNightEmissive(matByName.mat_rc_flood, p.flood, 1.8);
        }
    });

    // 1. Stepped Paddock Plinth & Motorsport Rumble Curbs
    const plinthPad = markNamedPart(makeMesh('tower_plinth_pad', makeRoundedBox(L.plinthW + 1.1 * S, 0.46 * S, L.plinthD + 1.1 * S, 0.10 * S, 1, 2.4), matCarbon));
    plinthPad.position.set(0, 0.23 * S, 0);
    animGroup.add(plinthPad);

    const plinth = markNamedPart(makeMesh('tower_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.16 * S, 2, 2.45), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const curbGeo = makeRoundedBox(1.18 * S, 0.34 * S, 0.62 * S, 0.06 * S, 1, 2.4);
    for (let ci = 0; ci < 8; ci++) {
        const cx = (-3.5 + ci) * 1.24 * S;
        const curb = makeMesh(`tower_rumble_curb_${ci + 1}`, curbGeo, ci % 2 === 0 ? matLivery : matCurbWhite);
        curb.position.set(cx, 0.44 * S, L.plinthD * 0.5 + 0.26 * S);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // 2. Ground-Floor Race Operations & Media Lobby
    const lobbyBaseY = L.plinthH - 0.04 * S;
    const lobbyCore = markNamedPart(makeMesh('tower_lobby_core', bakeConvexEdgeHighlight(makeRoundedBox(L.lobbyW, L.lobbyH, L.lobbyD, 0.18 * S, 2, 2.45, 0.96)), matConcrete));
    lobbyCore.position.set(0, lobbyBaseY + L.lobbyH * 0.5, 0);
    animGroup.add(lobbyCore);

    const lobbyFascia = markNamedPart(makeMesh('tower_lobby_fascia', makeRoundedBox(L.lobbyW + 0.44 * S, 1.15 * S, L.lobbyD + 0.44 * S, 0.12 * S, 2, 2.4), matCarbon));
    lobbyFascia.position.set(0, lobbyBaseY + L.lobbyH - 0.48 * S, 0);
    animGroup.add(lobbyFascia);

    const lobbyStripe = makeMesh('tower_lobby_livery_stripe', makeRoundedBox(L.lobbyW + 0.54 * S, 0.26 * S, L.lobbyD + 0.54 * S, 0.05 * S, 1, 2.4), matLivery);
    lobbyStripe.position.set(0, lobbyBaseY + L.lobbyH - 0.98 * S, 0);
    animGroup.add(lobbyStripe);

    const entryPortal = markNamedPart(makeMesh('tower_entry_vestibule', makeRecessedPanel(3.1 * S, 2.65 * S, 0.85 * S, 0.30 * S, 0.52 * S, 0.05 * S), matCarbon));
    entryPortal.position.set(0, lobbyBaseY + 1.34 * S, L.lobbyD * 0.5 + 0.14 * S);
    animGroup.add(entryPortal);

    const entryCanopy = makeMesh('tower_entry_canopy', makeRoundedBox(4.0 * S, 0.24 * S, 1.75 * S, 0.06 * S, 1, 2.4), matSteel);
    entryCanopy.position.set(0, lobbyBaseY + 2.86 * S, L.lobbyD * 0.5 + 0.72 * S);
    animGroup.add(entryCanopy);

    for (const sx of [-1, 1]) {
        makeStrutBetween(`tower_canopy_tie_${sx > 0 ? 'l' : 'r'}`,
            [sx * 1.65 * S, lobbyBaseY + 3.72 * S, L.lobbyD * 0.5 - 0.05 * S],
            [sx * 1.65 * S, lobbyBaseY + 2.88 * S, L.lobbyD * 0.5 + 1.38 * S],
            0.07 * S, matSteel, { embed: 0.05 * S, radialSeg: 8, parent: animGroup });
    }

    const buttressGeo = makeRoundedBox(0.82 * S, L.lobbyH - 0.4 * S, 0.82 * S, 0.10 * S, 1, 2.4, 0.84);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bt = makeMesh(`tower_lobby_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matCarbon);
            bt.position.set(sx * (L.lobbyW * 0.48), lobbyBaseY + L.lobbyH * 0.46, sz * (L.lobbyD * 0.48));
            animGroup.add(bt);
        }
    }
    buttressGeo.dispose();

    // Rear (-Z) mechanical chiller bay & service door for back_34 polish
    const rearServiceDoor = makeMesh('tower_rear_service_bay', makeRecessedPanel(2.4 * S, 2.2 * S, 0.72 * S, 0.24 * S, 0.40 * S, 0.05 * S, { face: '-z' }), matCarbon);
    rearServiceDoor.position.set(-1.3 * S, lobbyBaseY + 1.12 * S, -L.lobbyD * 0.5 - 0.12 * S);
    const rearChiller = makeMesh('tower_rear_chiller_unit', makeRoundedBox(2.2 * S, 1.85 * S, 1.25 * S, 0.10 * S, 1, 2.4), matSteel);
    rearChiller.position.set(1.65 * S, lobbyBaseY + 0.94 * S, -L.lobbyD * 0.5 - 0.58 * S);
    const rearFanRing = makeMesh('tower_rear_chiller_grille', makeRoundedBox(1.65 * S, 1.15 * S, 0.14 * S, 0.04 * S, 1, 2.4), matDarkInner);
    rearFanRing.position.set(1.65 * S, lobbyBaseY + 1.02 * S, -L.lobbyD * 0.5 - 1.18 * S);
    animGroup.add(rearServiceDoor, rearChiller, rearFanRing);

    const matSignage = makeCanvasDecal('mat_rc_signage', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1F26';
        ctx2d.fillRect(0, 0, w, h);
        const sq = 22;
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 4; c++) {
                ctx2d.fillStyle = (r + c) % 2 === 0 ? '#FFFFFF' : '#1B1F26';
                ctx2d.fillRect(18 + c * sq, 26 + r * sq, sq, sq);
                ctx2d.fillRect(w - 18 - (c + 1) * sq, 26 + r * sq, sq, sq);
            }
        }
        ctx2d.strokeStyle = pal.livery;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RACE CONTROL', w * 0.5, h * 0.52, w - 230);
    }, { width: 512, height: 128, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.1 });
    mountSurfaceDecal('tower_facade_signage', lobbyFascia, matSignage, [4.9 * S, 0.90 * S], { face: '+z', surfaceOffset: 0.025 * S, parent: animGroup });

    // 3. Central Pylon Shaft & Asymmetric Side Cores
    const shaftBaseY = lobbyBaseY + L.lobbyH - 0.10 * S;
    const mainShaft = markNamedPart(makeMesh('tower_main_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.22 * S, 2, 2.5, 0.90)), matConcrete));
    mainShaft.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(mainShaft);

    // Structural rear spine rib on -Z face
    const rearSpine = makeMesh('tower_rear_spine_rib', makeRoundedBox(1.15 * S, L.shaftH * 0.94, 0.58 * S, 0.08 * S, 1, 2.4, 0.92), matCarbon);
    rearSpine.position.set(0, shaftBaseY + L.shaftH * 0.48, -L.shaftD * 0.5 - 0.16 * S);
    animGroup.add(rearSpine);

    // Hero Asymmetry #1 (+X): External Cantilevered Race Leaderboard Pylon
    const boardX = L.shaftW * 0.5 + L.boardW * 0.5 + 0.72 * S;
    const boardY = shaftBaseY + L.shaftH * 0.46;
    const boardBody = markNamedPart(makeMesh('tower_leaderboard_pylon', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.10 * S, 2, 2.4)), matCarbon));
    boardBody.position.set(boardX, boardY, 0.55 * S);
    animGroup.add(boardBody);

    const boardCrown = makeMesh('tower_leaderboard_cap', makeRoundedBox(L.boardW + 0.18 * S, 0.36 * S, L.boardD + 0.18 * S, 0.06 * S, 1, 2.4), matLivery);
    boardCrown.position.set(boardX, boardY + L.boardH * 0.5 + 0.12 * S, 0.55 * S);
    animGroup.add(boardCrown);

    for (const frac of [0.16, 0.50, 0.84]) {
        const by = boardY - L.boardH * 0.5 + L.boardH * frac;
        makeStrutBetween(`tower_board_bridge_${Math.round(frac * 100)}`,
            [L.shaftW * 0.42, by, 0.55 * S],
            [boardX - L.boardW * 0.42, by, 0.55 * S],
            0.14 * S, matSteel, { embed: 0.08 * S, radialSeg: 8, parent: animGroup });
    }

    const matLeaderboard = makeCanvasDecal('mat_rc_leaderboard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#10141C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.livery;
        ctx2d.fillRect(14, 14, w - 28, 66);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LAP 48 / 57', w * 0.5, 48, w - 44);
        const rows = [
            ['1', 'VER', '#FF3B30'], ['2', 'HAM', '#00E5FF'], ['3', 'LEC', '#FF9E2C'],
            ['4', 'NOR', '#FFBE42'], ['5', 'PIA', '#FFBE42'], ['6', 'SAI', '#FF3B30'],
            ['7', 'RUS', '#00E5FF'], ['8', 'ALO', '#3B8C5A']
        ];
        ctx2d.font = 'bold 30px monospace';
        for (let i = 0; i < rows.length; i++) {
            const ry = 104 + i * 48;
            ctx2d.fillStyle = i % 2 === 0 ? '#1A2130' : '#141924';
            ctx2d.fillRect(14, ry, w - 28, 40);
            ctx2d.fillStyle = rows[i][2];
            ctx2d.fillRect(18, ry + 6, 10, 28);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.textAlign = 'left';
            ctx2d.fillText(`P${rows[i][0]}  ${rows[i][1]}`, 42, ry + 21, w - 80);
            ctx2d.fillStyle = '#9FB4C8';
            ctx2d.textAlign = 'right';
            ctx2d.fillText(`+${(i * 0.42).toFixed(2)}`, w - 24, ry + 21, 95);
        }
    }, { width: 256, height: 512, transparent: false, dayEmissive: '#DDEEFF', dayEmissiveIntensity: 0.45, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.35 });
    mountSurfaceDecal('tower_leaderboard_screen', boardBody, matLeaderboard, [L.boardW * 0.86, L.boardH * 0.90], { face: '+z', surfaceOffset: 0.025 * S, parent: animGroup });

    // Right (-X): External Glass-Backed Express Elevator Core
    const elevX = -L.shaftW * 0.5 - L.elevW * 0.44;
    const elevH = L.shaftH * 0.94;
    const elevCore = markNamedPart(makeMesh('tower_elevator_shaft', makeRoundedBox(L.elevW, elevH, L.elevD, 0.10 * S, 1, 2.4), matDarkInner));
    elevCore.position.set(elevX, shaftBaseY + elevH * 0.5, -0.15 * S);
    const elevGlass = makeMesh('tower_elevator_glass', makeRoundedBox(L.elevW * 0.86, elevH * 0.92, L.elevD + 0.12 * S, 0.08 * S, 1, 2.4), matGlass, false);
    elevGlass.position.set(elevX, shaftBaseY + elevH * 0.5, -0.15 * S);
    animGroup.add(elevCore, elevGlass);

    const elevRibGeo = makeRoundedBox(L.elevW + 0.20 * S, 0.24 * S, L.elevD + 0.24 * S, 0.05 * S, 1, 2.4);
    for (let ri = 0; ri < 4; ri++) {
        const rib = makeMesh(`tower_elev_rib_${ri + 1}`, elevRibGeo, matSteel);
        rib.position.set(elevX, shaftBaseY + elevH * (0.18 + ri * 0.22), -0.15 * S);
        animGroup.add(rib);
    }
    elevRibGeo.dispose();

    // 4. Dynamic Multi-Tier Cantilevered Steward & VIP Observation Decks (tierSegments: 2..4)
    const deckStartY = shaftBaseY + L.shaftH * 0.22;
    const deckSpanY = L.shaftH * 0.68;
    const tierStepY = deckSpanY / L.tierSegments;
    const railPostGeo = makeRoundedBox(0.14 * S, 0.95 * S, 0.14 * S, 0.03 * S, 1, 2.4);

    for (let ti = 0; ti < L.tierSegments; ti++) {
        const ty = deckStartY + ti * tierStepY;
        const deckW = (5.8 + ti * 0.34) * S;
        const deckD = (5.6 + ti * 0.26) * S;

        const slab = markNamedPart(makeMesh(`tower_vip_deck_slab_${ti + 1}`, makeRoundedBox(deckW, 0.44 * S, deckD, 0.10 * S, 2, 2.4), matConcrete));
        slab.position.set(0, ty, 0);
        const fascia = makeMesh(`tower_vip_deck_fascia_${ti + 1}`, makeRoundedBox(deckW + 0.12 * S, 0.22 * S, deckD + 0.12 * S, 0.05 * S, 1, 2.4), matLivery);
        fascia.position.set(0, ty - 0.10 * S, 0);
        const railTop = makeMesh(`tower_vip_deck_rail_${ti + 1}`, makeRoundedBox(deckW - 0.18 * S, 0.12 * S, deckD - 0.18 * S, 0.04 * S, 1, 2.4), matSteel);
        railTop.position.set(0, ty + 1.02 * S, 0);
        const galleryGlass = makeMesh(`tower_vip_deck_glass_${ti + 1}`, makeRoundedBox(deckW - 0.64 * S, 1.35 * S, deckD - 0.64 * S, 0.10 * S, 1, 2.4), matGlass, false);
        galleryGlass.position.set(0, ty + 0.92 * S, 0);
        animGroup.add(slab, fascia, railTop, galleryGlass);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const post = makeMesh(`tower_vip_post_${ti + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, railPostGeo, matSteel);
                post.position.set(sx * (deckW * 0.5 - 0.16 * S), ty + 0.62 * S, sz * (deckD * 0.5 - 0.16 * S));
                animGroup.add(post);
                makeStrutBetween(`tower_vip_brace_${ti + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [sx * (L.shaftW * 0.44), ty - 1.15 * S, sz * (L.shaftD * 0.44)],
                    [sx * (deckW * 0.45), ty - 0.12 * S, sz * (deckD * 0.45)],
                    0.10 * S, matSteel, { embed: 0.06 * S, radialSeg: 8, parent: animGroup });
            }
        }
    }
    railPostGeo.dispose();

    // 5. Top 360-Degree Flared Race Director Control Cab & Aerodynamic Roof
    const cabBaseY = shaftBaseY + L.shaftH - 0.08 * S;
    const cabFloor = markNamedPart(makeMesh('tower_cab_floor_plinth', makeRoundedBox(L.cabW, 0.72 * S, L.cabD, 0.14 * S, 2, 2.45, 1.08), matCarbon));
    cabFloor.position.set(0, cabBaseY + 0.36 * S, 0);
    animGroup.add(cabFloor);

    const cabInnerCore = makeMesh('tower_cab_console_core', makeRoundedBox(L.cabW * 0.64, L.cabH * 0.62, L.cabD * 0.64, 0.12 * S, 1, 2.4), matDarkInner);
    cabInnerCore.position.set(0, cabBaseY + 0.72 * S + L.cabH * 0.31, 0);
    const cabConsoleGlow = makeMesh('tower_cab_console_strip', makeRoundedBox(L.cabW * 0.68, 0.24 * S, L.cabD * 0.68, 0.04 * S, 1, 2.4), matGlow, false);
    cabConsoleGlow.position.set(0, cabBaseY + 1.48 * S, 0);
    animGroup.add(cabInnerCore, cabConsoleGlow);

    const cabGlass = markNamedPart(makeMesh('tower_cab_panoramic_glass', makeRoundedBox(L.cabW * 0.96, L.cabH - 0.68 * S, L.cabD * 0.96, 0.22 * S, 2, 2.45, 1.18), matGlass, false));
    cabGlass.position.set(0, cabBaseY + 0.68 * S + (L.cabH - 0.68 * S) * 0.5, 0);
    animGroup.add(cabGlass);

    for (const [px, pz] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 1], [0, -1], [1, 0], [-1, 0]]) {
        const bx = px * L.cabW * 0.45;
        const bz = pz * L.cabD * 0.45;
        makeStrutBetween(`tower_cab_mullion_${px + 1}_${pz + 1}`,
            [bx, cabBaseY + 0.64 * S, bz],
            [bx * 1.17, cabBaseY + L.cabH + 0.08 * S, bz * 1.17],
            0.12 * S, matCarbon, { embed: 0.08 * S, radialSeg: 8, parent: animGroup });
    }

    // Pit-Lane 5-Light Race Start Gantry under Front Cab Overhang (+Z)
    const startBar = markNamedPart(makeMesh('tower_start_light_bar', makeRoundedBox(4.4 * S, 0.68 * S, 0.52 * S, 0.08 * S, 1, 2.4), matCarbon));
    startBar.position.set(0, cabBaseY + 0.16 * S, L.cabD * 0.5 + 0.34 * S);
    animGroup.add(startBar);

    const lightHoodGeo = makeRoundedBox(0.58 * S, 0.52 * S, 0.24 * S, 0.05 * S, 1, 2.4);
    const lightLensGeo = new THREE.SphereGeometry(0.18 * S, 10, 8);
    for (let li = 0; li < 5; li++) {
        const lx = (-2 + li) * 0.82 * S;
        const hood = makeMesh(`tower_start_hood_${li + 1}`, lightHoodGeo, matSteel);
        hood.position.set(lx, cabBaseY + 0.16 * S, L.cabD * 0.5 + 0.62 * S);
        const lens = makeMesh(`tower_start_lens_${li + 1}`, lightLensGeo, matStartRed, false);
        lens.position.set(lx, cabBaseY + 0.16 * S, L.cabD * 0.5 + 0.72 * S);
        animGroup.add(hood, lens);
    }
    lightHoodGeo.dispose(); lightLensGeo.dispose();

    // Swept Aerodynamic Roof Canopy & Top-Down Detail
    const roofBaseY = cabBaseY + L.cabH - 0.04 * S;
    const roofCanopy = markNamedPart(makeMesh('tower_roof_canopy', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofD, 0.22 * S, 2, 2.5, 0.88)), matConcrete));
    roofCanopy.position.set(0, roofBaseY + L.roofH * 0.5, 0);
    const roofTrim = makeMesh('tower_roof_livery_rim', makeRoundedBox(L.roofW + 0.16 * S, 0.26 * S, L.roofD + 0.16 * S, 0.06 * S, 1, 2.4), matLivery);
    roofTrim.position.set(0, roofBaseY + 0.24 * S, 0);
    const roofDeckPad = makeMesh('tower_roof_deck_pad', makeRoundedBox(L.roofW * 0.76, 0.22 * S, L.roofD * 0.76, 0.08 * S, 1, 2.4), matCarbon);
    roofDeckPad.position.set(0, roofBaseY + L.roofH + 0.06 * S, 0);
    animGroup.add(roofCanopy, roofTrim, roofDeckPad);

    // 6. Hero Asymmetry #2: Communications Spire, Telemetry Radome & Aviation Beacon
    const roofTopY = roofBaseY + L.roofH + 0.14 * S;
    const spireLatheGeo = makeLatheProfile([
        [0, 0],
        [0.48 * S, 0],
        [0.42 * S, 0.55 * S],
        [0.24 * S, L.spireH * 0.45],
        [0.14 * S, L.spireH * 0.88],
        [0.08 * S, L.spireH],
        [0, L.spireH]
    ], 12);
    const spireMast = markNamedPart(makeMesh('tower_comms_spire', spireLatheGeo, matSteel));
    spireMast.position.set(0.75 * S, roofTopY - 0.08 * S, -0.35 * S);
    animGroup.add(spireMast);
    spireLatheGeo.dispose();

    const spireTopY = roofTopY - 0.08 * S + L.spireH;
    const beacon = markNamedPart(makeMesh('tower_aviation_beacon', new THREE.SphereGeometry(0.28 * S, 10, 8), matGlow, false));
    beacon.position.set(0.75 * S, spireTopY + 0.16 * S, -0.35 * S);
    animGroup.add(beacon);

    const spireDish = makeMesh('tower_spire_dish_ring', makeRoundedBox(1.25 * S, 0.18 * S, 1.25 * S, 0.05 * S, 1, 2.4), matLivery);
    spireDish.position.set(0.75 * S, roofTopY + L.spireH * 0.52, -0.35 * S);
    animGroup.add(spireDish);

    for (const [gx, gz] of [[-1.1, 1.0], [1.1, 1.0], [0, -1.2]]) {
        makeStrutBetween(`tower_spire_guy_${gx}_${gz}`,
            [0.75 * S + gx * S, roofTopY - 0.04 * S, -0.35 * S + gz * S],
            [0.75 * S, roofTopY + L.spireH * 0.48, -0.35 * S],
            0.055 * S, matSteel, { embed: 0.05 * S, radialSeg: 6, parent: animGroup });
    }

    // Offset Telemetry Radome (-X roof side) + Twin HVAC Units
    const radomeBase = makeMesh('tower_radome_pedestal', makeRoundedBox(1.35 * S, 0.65 * S, 1.35 * S, 0.08 * S, 1, 2.4), matSteel);
    radomeBase.position.set(-2.05 * S, roofTopY + 0.28 * S, -0.75 * S);
    const radomeSphere = markNamedPart(makeMesh('tower_telemetry_radome', new THREE.SphereGeometry(0.86 * S, 14, 10), matConcrete));
    radomeSphere.position.set(-2.05 * S, roofTopY + 1.12 * S, -0.75 * S);
    const roofHvac = makeMesh('tower_roof_hvac_unit', makeRoundedBox(1.85 * S, 0.72 * S, 1.35 * S, 0.08 * S, 1, 2.4), matSteel);
    roofHvac.position.set(-1.35 * S, roofTopY + 0.32 * S, 1.45 * S);
    animGroup.add(radomeBase, radomeSphere, roofHvac);

    // 7. Optional Structure Knob: Pit-Lane Plinth Floodlights & Rooftop Trackside Banks
    if (L.hasFloodlights) {
        const stanchionGeo = makeRoundedBox(0.46 * S, 1.45 * S, 0.46 * S, 0.07 * S, 1, 2.4);
        const headGeo = makeRoundedBox(0.84 * S, 0.42 * S, 0.36 * S, 0.05 * S, 1, 2.4);
        const lensGeo = makeRoundedBox(0.70 * S, 0.28 * S, 0.12 * S, 0.03 * S, 1, 2.4);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const post = makeMesh(`tower_plinth_flood_post_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, stanchionGeo, matCarbon);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.05 * S });
            animGroup.add(post);

            const head = makeMesh(`tower_plinth_flood_head_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, headGeo, matSteel);
            head.position.set(post.position.x, post.position.y + 0.82 * S, post.position.z);
            head.rotation.x = fz > 0 ? -0.35 : 0.35;
            const lens = makeMesh(`tower_plinth_flood_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lensGeo, matFlood, false);
            lens.position.set(post.position.x, post.position.y + 0.82 * S, post.position.z + (fz > 0 ? -0.18 * S : 0.18 * S));
            lens.rotation.x = head.rotation.x;
            animGroup.add(head, lens);
        }

        for (const sx of [-1, 1]) {
            const bank = makeMesh(`tower_roof_flood_bank_${sx > 0 ? 'l' : 'r'}`, headGeo, matCarbon);
            bank.position.set(sx * 2.55 * S, roofTopY + 0.38 * S, L.roofD * 0.38);
            bank.rotation.x = 0.28;
            const rLens = makeMesh(`tower_roof_flood_lens_${sx > 0 ? 'l' : 'r'}`, lensGeo, matFlood, false);
            rLens.position.set(sx * 2.55 * S, roofTopY + 0.36 * S, L.roofD * 0.38 + 0.18 * S);
            rLens.rotation.x = 0.28;
            animGroup.add(bank, rLens);
        }
        stanchionGeo.dispose(); headGeo.dispose(); lensGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.lobbyD * 0.5 + 0.85 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_mount', animGroup, [0.75 * S, spireTopY + 0.45 * S, -0.35 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('wall_mount', animGroup, [0, lobbyBaseY + 3.45 * S, L.lobbyD * 0.5 + 0.32 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinthPad, plinth, lobbyCore], { name: 'col_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([mainShaft, boardBody, elevCore], { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([cabFloor, cabGlass, roofCanopy, spireMast], { name: 'col_tower_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });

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