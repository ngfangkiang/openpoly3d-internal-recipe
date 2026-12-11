// Asset: snow_watchtower | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Arctic Watchtower with tapered stone-timber shaft, corbeled deck, flared snow roof, and asymmetric beacon.
// Rig: static_diorama | Sockets: front_entry, roof_mount, mount_point_1, vfx_emitter

export const meta = {
    id: 'snow_watchtower',
    name: 'Snow Watchtower',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'watchtower_beacon'],
    sceneTags: ['building', 'watchtower', 'snow', 'arctic', 'tundra', 'winter', 'tower', 'outpost', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frost_pine', options: ['frost_pine', 'glacier_slate', 'hearth_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 5.4, min: 4.4, max: 6.6, step: 0.55 },
        hasBeaconAndBanner: { type: 'boolean', group: 'structure', default: true },
        snowDepth: { type: 'select', group: 'structure', default: 'heavy', options: ['light', 'heavy'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Frost Pine Outpost',
            values: { colorway: 'frost_pine', accentColor: '', towerHeight: 5.4, hasBeaconAndBanner: true, snowDepth: 'heavy', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Frontier Post',
            values: { colorway: 'frost_pine', accentColor: '', towerHeight: 4.4, hasBeaconAndBanner: false, snowDepth: 'light', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Glacier Spire',
            values: { colorway: 'glacier_slate', accentColor: '', towerHeight: 6.6, hasBeaconAndBanner: true, snowDepth: 'heavy', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Beacon Night Watch',
            values: { colorway: 'hearth_crimson', accentColor: '#FF9E2C', towerHeight: 5.4, hasBeaconAndBanner: true, snowDepth: 'light', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Snowbound Sentinel',
            values: { colorway: 'glacier_slate', accentColor: '#00E5FF', towerHeight: 6.0, hasBeaconAndBanner: false, snowDepth: 'heavy', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arctic_timber_cabin', 'snow_pine_cluster', 'frost_signal_brazier', 'tundra_supply_sled'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frost_pine', 'glacier_slate', 'hearth_crimson'], 'frost_pine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.4, 6.6, 5.4);
    const hasBeaconAndBanner = options.hasBeaconAndBanner !== undefined ? Boolean(options.hasBeaconAndBanner) : true;
    const snowDepth = pick(options.snowDepth, ['light', 'heavy'], 'heavy');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);
    const isHeavySnow = snowDepth === 'heavy';

    setAppliedOptions({ colorway, accentColor, towerHeight, hasBeaconAndBanner, snowDepth, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway, season: 'winter'
    });

    const PALETTES = {
        frost_pine: {
            stone: '#737E8C', timber: '#6E492B', timberDark: '#4D321C',
            plaster: '#DCE4EC', roof: '#2E5B4E', banner: '#2E6FD6', snow: '#EEF5FB', glow: '#FF9E2C'
        },
        glacier_slate: {
            stone: '#6B7B8E', timber: '#5B4535', timberDark: '#3E2E22',
            plaster: '#D4E0EC', roof: '#344B68', banner: '#3B8C8C', snow: '#F0F7FD', glow: '#66E0FF'
        },
        hearth_crimson: {
            stone: '#767982', timber: '#683F26', timberDark: '#482A18',
            plaster: '#E8DFD2', roof: '#8A323C', banner: '#C93B4B', snow: '#F2F6FA', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.frost_pine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const snowCapH = (isHeavySnow ? 0.14 : 0.08) * S;
    const stoneH = Math.min(1.65, towerHeight * 0.32) * S;
    const shaftH = (towerHeight * 0.44) * S;
    const deckFloorH = 0.24 * S;
    const galleryH = 1.48 * S;
    const pitchH = 1.72 * S;

    const L = strictLayout({
        S,
        plinthW: 4.35 * S, plinthH, plinthD: 4.35 * S,
        snowCapH,
        stoneW: 2.55 * S, stoneH, stoneD: 2.55 * S, stoneTaper: 0.90,
        shaftW: 2.18 * S, shaftH, shaftD: 2.18 * S, shaftTaper: 0.92,
        deckW: 2.86 * S, deckD: 2.86 * S, deckFloorH,
        galleryH, parapetH: 0.86 * S,
        roofW: 3.55 * S, roofD: 3.55 * S, pitchH, roofThick: 0.16 * S, roofSag: 0.11 * S,
        hasBeaconAndBanner, isHeavySnow
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matSnow = makeMat('mat_tower_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.84, metalness: 0.02, aoMode: 'cool'
    });
    const matTimber = makeMat('mat_tower_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03
    });
    const matTimberDark = makeMat('mat_tower_timber_dark', 'wood_natural', {
        color: pal.timberDark, roughness: 0.78, metalness: 0.03
    });
    const matPlaster = makeMat('mat_tower_plaster', 'secondary_trim', {
        color: pal.plaster, roughness: 0.86, metalness: 0.02
    });
    const matRoof = makeMat('mat_tower_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.60, metalness: 0.06, microKind: 'roof_tiles'
    });
    const matBanner = makeMat('mat_tower_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matIce = makeMat('mat_tower_ice', 'glass_clear', {
        color: '#B8E8FF', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frost_pine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_timber) matByName.mat_tower_timber.color.set(p.timber);
        if (matByName.mat_tower_timber_dark) matByName.mat_tower_timber_dark.color.set(p.timberDark);
        if (matByName.mat_tower_plaster) matByName.mat_tower_plaster.color.set(p.plaster);
        if (matByName.mat_tower_roof) matByName.mat_tower_roof.color.set(p.roof);
        if (matByName.mat_tower_banner) matByName.mat_tower_banner.color.set(p.banner);
        if (matByName.mat_tower_snow) matByName.mat_tower_snow.color.set(p.snow);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.22);
            setNightEmissive(matByName.mat_tower_glow, g, 1.55);
        }
    });

    // 1. Stepped Stone & Snow Diorama Plinth
    const plinth = markNamedPart(makeMesh('watchtower_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.35), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const snowPadW = L.plinthW - 0.16 * S;
    const snowPadD = L.plinthD - 0.16 * S;
    const snowCap = markNamedPart(makeMesh('watchtower_snow_cap', makeRoundedBox(snowPadW, L.snowCapH + 0.04 * S, snowPadD, 0.06 * S, 2, 2.25), matSnow));
    snowCap.position.set(0, L.plinthH + (L.snowCapH - 0.04 * S) * 0.5, 0);
    animGroup.add(snowCap);

    const groundTopY = L.plinthH + L.snowCapH;
    const stoneBaseY = groundTopY - 0.04 * S;

    // 2. Battered Stone Foundation + Chunky Corner Quoins
    const stoneBase = markNamedPart(makeMesh('watchtower_stone_base', makeRoundedBox(L.stoneW, L.stoneH, L.stoneD, 0.07 * S, 2, 2.45, L.stoneTaper), matStone));
    stoneBase.position.set(0, stoneBaseY + L.stoneH * 0.5, 0);
    animGroup.add(stoneBase);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.32 * S, 0.04 * S, 1, 2.4));
    for (let qi = 0; qi < 3; qi++) {
        const qy = stoneBaseY + (0.24 + qi * 0.44) * S;
        const frac = (qy - stoneBaseY) / L.stoneH;
        const tq = 1 - (1 - L.stoneTaper) * frac;
        const qx = L.stoneW * 0.5 * tq - 0.08 * S;
        const qz = L.stoneD * 0.5 * tq - 0.08 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const q = makeMesh(`stone_quoin_${qi}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStone);
                q.position.set(sx * qx, qy, sz * qz);
                q.rotation.y = (rand() - 0.5) * 0.05;
                animGroup.add(q);
            }
        }
    }
    quoinGeo.dispose();

    const stoneCollarY = stoneBaseY + L.stoneH;
    const stoneCollar = makeMesh('watchtower_stone_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.stoneW * L.stoneTaper + 0.22 * S, 0.16 * S, L.stoneD * L.stoneTaper + 0.22 * S, 0.04 * S, 2, 2.4)), matStone);
    stoneCollar.position.set(0, stoneCollarY, 0);
    animGroup.add(stoneCollar);

    // 3. Tapered Upper Timber-Plaster Shaft + Corner Posts + Mid Belt
    const shaftBaseY = stoneCollarY + 0.04 * S;
    const shaftMesh = markNamedPart(makeMesh('watchtower_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.06 * S, 2, 2.45, L.shaftTaper), matPlaster));
    shaftMesh.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const shaftTopY = shaftBaseY + L.shaftH;
    const shaftTopW = L.shaftW * L.shaftTaper;
    const shaftTopD = L.shaftD * L.shaftTaper;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `shaft_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.shaftW * 0.48), shaftBaseY - 0.02 * S, sz * (L.shaftD * 0.48)],
                [sx * (shaftTopW * 0.48), shaftTopY + 0.04 * S, sz * (shaftTopD * 0.48)],
                0.105 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
            );
        }
    }

    const midBeltY = shaftBaseY + L.shaftH * 0.48;
    const midTaper = 1 - (1 - L.shaftTaper) * 0.48;
    const midBelt = makeMesh('shaft_timber_belt', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * midTaper + 0.14 * S, 0.16 * S, L.shaftD * midTaper + 0.14 * S, 0.03 * S, 2, 2.5)), matTimberDark);
    midBelt.position.set(0, midBeltY, 0);
    animGroup.add(midBelt);

    // 4. Recessed Entry Door (+Z), Steps, Awning & 512px Heraldry Crest
    const doorH = Math.min(1.32 * S, L.stoneH * 0.84);
    const doorW = 0.94 * S;
    const doorD = 0.24 * S;
    const doorBotY = stoneBaseY + 0.06 * S;
    const doorZWall = L.stoneD * 0.5 * (1 - (1 - L.stoneTaper) * ((doorBotY - stoneBaseY) / L.stoneH));
    const doorCenterZ = doorZWall + 0.10 * S;
    const doorFrame = markNamedPart(makeMesh('watchtower_front_door', makeRecessedPanel(doorW, doorH, doorD, 0.09 * S, 0.16 * S, 0.02 * S), matTimber));
    doorFrame.position.set(0, doorBotY + doorH * 0.5, doorCenterZ);
    animGroup.add(doorFrame);

    const doorPanel = makeMesh('watchtower_door_leaf', makeRoundedBox(doorW - 0.20 * S, doorH - 0.20 * S, 0.05 * S, 0.015 * S, 1, 2.5), matTimberDark);
    doorPanel.position.set(0, doorBotY + doorH * 0.5, doorCenterZ + 0.01 * S);
    animGroup.add(doorPanel);

    for (const hy of [-0.26 * S, 0.26 * S]) {
        const strap = makeMesh(`door_strap_${hy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.56 * S, 0.07 * S, 0.035 * S, 0.01 * S, 1, 2.5), matIron);
        strap.position.set(-0.08 * S, doorBotY + doorH * 0.5 + hy, doorCenterZ + 0.05 * S);
        animGroup.add(strap);
    }
    const doorRing = makeMesh('door_ring_pull', makeLatheProfile([[0, -0.02 * S], [0.055 * S, -0.02 * S], [0.055 * S, 0.02 * S], [0, 0.02 * S]], 10), matBrass);
    doorRing.rotation.x = Math.PI * 0.5;
    doorRing.position.set(0.22 * S, doorBotY + doorH * 0.46, doorCenterZ + 0.055 * S);
    animGroup.add(doorRing);

    // Entry steps strictly inside plinth footprint and cleanly stepped
    const step1 = makeMesh('entry_step_upper', makeRoundedBox(1.18 * S, 0.14 * S, 0.40 * S, 0.03 * S, 2, 2.4), matStone);
    step1.position.set(0, groundTopY + 0.05 * S, doorCenterZ + 0.22 * S);
    const step2 = makeMesh('entry_step_lower', makeRoundedBox(1.34 * S, 0.09 * S, 0.34 * S, 0.025 * S, 2, 2.4), matStone);
    step2.position.set(0, groundTopY + 0.025 * S, doorCenterZ + 0.48 * S);
    animGroup.add(step1, step2);

    const awningY = doorBotY + doorH + 0.14 * S;
    const doorAwning = makeMesh('watchtower_door_awning', makeRoundedBox(1.36 * S, 0.11 * S, 0.64 * S, 0.03 * S, 2, 2.4), matRoof);
    doorAwning.position.set(0, awningY, doorCenterZ + 0.22 * S);
    doorAwning.rotation.x = 0.28;
    animGroup.add(doorAwning);
    if (isHeavySnow) {
        const awningSnow = makeMesh('door_awning_snow', makeRoundedBox(1.26 * S, 0.08 * S, 0.54 * S, 0.035 * S, 2, 2.2), matSnow);
        awningSnow.position.set(0, awningY + 0.075 * S, doorCenterZ + 0.22 * S);
        awningSnow.rotation.x = 0.28;
        animGroup.add(awningSnow);
    }
    for (const sx of [-1, 1]) {
        makeStrutBetween(`awning_brace_${sx > 0 ? 'l' : 'r'}`, [sx * 0.52 * S, awningY - 0.36 * S, doorZWall - 0.02 * S], [sx * 0.52 * S, awningY - 0.05 * S, doorCenterZ + 0.44 * S], 0.04 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    const crestMat = makeCanvasDecal('mat_tower_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timberDark, primaryColor: '#E8C56A', accentColor: pal.banner });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18 });
    mountSurfaceDecal('watchtower_lintel_crest', doorFrame, crestMat, [0.36 * S, 0.36 * S], { face: '+z', offsetUV: [0, doorH * 0.5 + 0.24 * S], surfaceOffset: 0.015 * S, parent: animGroup });

    // 5. Recessed Arrow-Slit Watch Windows on All 4 Shaft Faces
    const winY = shaftBaseY + L.shaftH * 0.72;
    const winTaper = 1 - (1 - L.shaftTaper) * 0.72;
    const slopeZ = Math.atan2(L.shaftD * 0.5 * (1 - L.shaftTaper), L.shaftH);
    const slopeX = Math.atan2(L.shaftW * 0.5 * (1 - L.shaftTaper), L.shaftH);
    const winFrameGeo = makeRecessedPanel(0.56 * S, 0.78 * S, 0.18 * S, 0.07 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.38 * S, 0.60 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.68 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const winSnowGeo = makeRoundedBox(0.60 * S, 0.06 * S, 0.18 * S, 0.025 * S, 1, 2.2);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, 0, L.shaftD * 0.5 * winTaper + 0.04 * S, 0, -slopeZ],
        [2, 0, -(L.shaftD * 0.5 * winTaper + 0.04 * S), Math.PI, -slopeZ],
        [3, L.shaftW * 0.5 * winTaper + 0.04 * S, 0, Math.PI * 0.5, -slopeX],
        [4, -(L.shaftW * 0.5 * winTaper + 0.04 * S), 0, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`shaft_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`shaft_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`shaft_win_sill_${wi}`, winSillGeo, matTimberDark);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.39 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
        if (isHeavySnow) {
            const wsn = makeMesh(`shaft_win_snow_${wi}`, winSnowGeo, matSnow);
            wsn.position.set(wx + Math.sin(ry) * 0.05 * S, winY - 0.33 * S, wz + Math.cos(ry) * 0.05 * S);
            wsn.rotation.y = ry;
            animGroup.add(wsn);
        }
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winSillGeo.dispose(); winSnowGeo.dispose();

    // 6. Rear Exterior Timber Climbing Ladder (-Z Back-3/4 Detail)
    const ladderZBot = -(L.stoneD * 0.5 + 0.14 * S);
    const ladderZTop = -(shaftTopD * 0.5 + 0.12 * S);
    const ladderBotY = groundTopY - 0.02 * S;
    const ladderTopY = shaftTopY + 0.02 * S;
    for (const sx of [-1, 1]) {
        makeStrutBetween(`rear_ladder_rail_${sx > 0 ? 'l' : 'r'}`, [sx * 0.24 * S, ladderBotY, ladderZBot], [sx * 0.24 * S, ladderTopY, ladderZTop], 0.035 * S, matTimberDark, { parent: animGroup, embed: 0.02 * S });
    }
    const rungCount = Math.max(5, Math.round((ladderTopY - ladderBotY) / (0.48 * S)));
    for (let ri = 0; ri < rungCount; ri++) {
        const frac = (ri + 0.5) / rungCount;
        const ry = ladderBotY + frac * (ladderTopY - ladderBotY);
        const rz = ladderZBot + frac * (ladderZTop - ladderZBot);
        makeStrutBetween(`rear_ladder_rung_${ri + 1}`, [-0.24 * S, ry, rz], [0.24 * S, ry, rz], 0.024 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    }

    // 7. Corbeled Cantilevered Watch Deck & Parapet Gallery
    const deckFloorY = shaftTopY + L.deckFloorH * 0.5 - 0.02 * S;
    const deckTopY = deckFloorY + L.deckFloorH * 0.5;
    const deckFloor = markNamedPart(makeMesh('watchtower_deck_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckFloorH, L.deckD, 0.05 * S, 2, 2.45)), matTimber));
    deckFloor.position.set(0, deckFloorY, 0);
    animGroup.add(deckFloor);

    // 8 diagonal timber corbel struts under cantilevered deck
    for (const sgn of [-1, 1]) {
        for (const off of [-0.62 * S, 0.62 * S]) {
            makeStrutBetween(`deck_corbel_z_${sgn > 0 ? 'f' : 'b'}_${off > 0 ? 'l' : 'r'}`, [off, shaftTopY - 0.62 * S, sgn * (shaftTopD * 0.47)], [off, deckFloorY - 0.04 * S, sgn * (L.deckD * 0.44)], 0.062 * S, matTimberDark, { parent: animGroup, embed: 0.04 * S });
            makeStrutBetween(`deck_corbel_x_${sgn > 0 ? 'l' : 'r'}_${off > 0 ? 'f' : 'b'}`, [sgn * (shaftTopW * 0.47), shaftTopY - 0.62 * S, off], [sgn * (L.deckW * 0.44), deckFloorY - 0.04 * S, off], 0.062 * S, matTimberDark, { parent: animGroup, embed: 0.04 * S });
        }
    }

    // 4 Full-Height Corner Gallery Posts (no co-located newels)
    const gPostX = L.deckW * 0.44;
    const gPostZ = L.deckD * 0.44;
    const gPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.galleryH + 0.08 * S, 0.20 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const gp = makeMesh(`gallery_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, gPostGeo, matTimber);
            gp.position.set(sx * gPostX, deckTopY + L.galleryH * 0.5 - 0.02 * S, sz * gPostZ);
            animGroup.add(gp);
        }
    }
    gPostGeo.dispose();

    // Parapet Walls & Handrails Trimmed Cleanly Between Corner Posts (Zero Coplanar Overlap)
    const spanX = gPostX * 2 - 0.22 * S;
    const spanZ = gPostZ * 2 - 0.22 * S;
    const paraPanelXGeo = makeRoundedBox(spanX, L.parapetH * 0.72, 0.14 * S, 0.025 * S, 1, 2.5);
    const paraPanelZGeo = makeRoundedBox(0.14 * S, L.parapetH * 0.72, spanZ, 0.025 * S, 1, 2.5);
    const railXGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanX + 0.04 * S, 0.10 * S, 0.22 * S, 0.025 * S, 1, 2.4));
    const railZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.10 * S, spanZ + 0.04 * S, 0.025 * S, 1, 2.4));
    const snowRailXGeo = makeRoundedBox(spanX - 0.04 * S, 0.07 * S, 0.18 * S, 0.03 * S, 1, 2.2);
    const snowRailZGeo = makeRoundedBox(0.18 * S, 0.07 * S, spanZ - 0.04 * S, 0.03 * S, 1, 2.2);

    for (const sz of [-1, 1]) {
        const pp = makeMesh(`parapet_wall_${sz > 0 ? 'f' : 'b'}`, paraPanelXGeo, matTimberDark);
        pp.position.set(0, deckTopY + L.parapetH * 0.36, sz * gPostZ);
        const hr = makeMesh(`parapet_rail_${sz > 0 ? 'f' : 'b'}`, railXGeo, matTimber);
        hr.position.set(0, deckTopY + L.parapetH * 0.78, sz * gPostZ);
        animGroup.add(pp, hr);
        if (isHeavySnow) {
            const sr = makeMesh(`parapet_snow_${sz > 0 ? 'f' : 'b'}`, snowRailXGeo, matSnow);
            sr.position.set(0, deckTopY + L.parapetH * 0.86, sz * gPostZ);
            animGroup.add(sr);
        }
    }
    for (const sx of [-1, 1]) {
        const pp = makeMesh(`parapet_wall_${sx > 0 ? 'l' : 'r'}`, paraPanelZGeo, matTimberDark);
        pp.position.set(sx * gPostX, deckTopY + L.parapetH * 0.36, 0);
        const hr = makeMesh(`parapet_rail_${sx > 0 ? 'l' : 'r'}`, railZGeo, matTimber);
        hr.position.set(sx * gPostX, deckTopY + L.parapetH * 0.78, 0);
        animGroup.add(pp, hr);
        if (isHeavySnow) {
            const sr = makeMesh(`parapet_snow_${sx > 0 ? 'l' : 'r'}`, snowRailZGeo, matSnow);
            sr.position.set(sx * gPostX, deckTopY + L.parapetH * 0.86, 0);
            animGroup.add(sr);
        }
    }
    paraPanelXGeo.dispose(); paraPanelZGeo.dispose(); railXGeo.dispose(); railZGeo.dispose(); snowRailXGeo.dispose(); snowRailZGeo.dispose();

    // Central Lookout Cabin Core inside Gallery (gives visual depth & warm glowing watch windows)
    const cabinCore = makeMesh('gallery_inner_core', makeRoundedBox(L.deckW * 0.56, L.galleryH + 0.04 * S, L.deckD * 0.56, 0.05 * S, 2, 2.45), matPlaster);
    cabinCore.position.set(0, deckTopY + L.galleryH * 0.5, 0);
    animGroup.add(cabinCore);
    const cabinGlow = makeMesh('gallery_lantern_band', makeRoundedBox(L.deckW * 0.58, 0.44 * S, L.deckD * 0.58, 0.03 * S, 1, 2.5), matGlow, false);
    cabinGlow.position.set(0, deckTopY + L.galleryH * 0.62, 0);
    animGroup.add(cabinGlow);

    // 8. Flared Nordic Roof (ridgeAxis: 'x'), Gables, Snow Mantle, Spire & Front Eaves Lantern
    const roofBaseY = deckTopY + L.galleryH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('watchtower_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    // Snow Mantle clearly offset above roof tiles (zero Z-fighting)
    const roofSnowThick = (isHeavySnow ? 0.14 : 0.07) * S;
    const roofSnow = markNamedPart(makeMesh('watchtower_roof_snow', makeFlaredRoof(L.roofW - 0.08 * S, L.pitchH, L.roofD - 0.08 * S, roofSnowThick, L.roofSag, { ridgeAxis: 'x' }), matSnow));
    roofSnow.position.set(0, roofBaseY + (isHeavySnow ? 0.095 : 0.065) * S, 0);
    animGroup.add(roofSnow);

    // Gable Walls matched strictly to evalFlaredRoofY(..., 'x') + 0.03*S embed
    const gHalfD = L.deckD * 0.43;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.deckW * 0.42, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`watchtower_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
        g.position.set(sgn * (L.deckW * 0.40), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const ridgeY = roofBaseY + L.pitchH + (isHeavySnow ? 0.16 : 0.12) * S;
    const ridgeBeam = makeMesh('watchtower_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTimberDark);
    ridgeBeam.position.set(0, ridgeY, 0);
    animGroup.add(ridgeBeam);

    // Watertight Iron/Brass Roof Weather-Spire
    const spireGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.12 * S, 0.08 * S], [0.05 * S, 0.22 * S],
        [0.09 * S, 0.34 * S], [0.04 * S, 0.46 * S], [0.022 * S, 0.92 * S], [0, 1.02 * S]
    ], 12);
    const roofSpire = markNamedPart(makeMesh('watchtower_roof_spire', spireGeo, matIron));
    roofSpire.position.set(0, ridgeY + 0.06 * S, 0);
    animGroup.add(roofSpire);

    const spireOrb = makeMesh('roof_spire_orb', makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.0 }), matBrass);
    spireOrb.position.set(0, ridgeY + 0.40 * S, 0);
    animGroup.add(spireOrb);

    // Front Eaves Hanging Watch Lantern
    const lanternPos = [0, roofBaseY - 0.14 * S, L.roofD * 0.42];
    makeStrutBetween('eaves_lantern_chain', [0, roofBaseY + 0.06 * S, L.roofD * 0.42], [0, lanternPos[1] + 0.14 * S, L.roofD * 0.42], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lanternCap = makeMesh('eaves_lantern_cap', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.09 * S, 0.11 * S], [0, 0.14 * S]], 8), matIron);
    lanternCap.position.set(lanternPos[0], lanternPos[1] + 0.08 * S, lanternPos[2]);
    const lanternCore = makeMesh('eaves_lantern_core', makeRoundedBox(0.18 * S, 0.22 * S, 0.18 * S, 0.03 * S, 1, 2.4), matGlow, false);
    lanternCore.position.set(lanternPos[0], lanternPos[1] - 0.02 * S, lanternPos[2]);
    const lanternBase = makeMesh('eaves_lantern_base', makeRoundedBox(0.22 * S, 0.06 * S, 0.22 * S, 0.015 * S, 1, 2.4), matIron);
    lanternBase.position.set(lanternPos[0], lanternPos[1] - 0.14 * S, lanternPos[2]);
    animGroup.add(lanternCap, lanternCore, lanternBase);

    // 9. Heavy Snow Details: Eaves Icicles + Plinth Snowdrifts & Frost Boulders (Strictly Clamped)
    if (isHeavySnow) {
        const icicleGeo = makeLatheProfile([[0, -0.34 * S], [0.022 * S, -0.18 * S], [0.048 * S, 0], [0, 0.02 * S]], 7);
        for (const sz of [-1, 1]) {
            for (const ix of [-1.15 * S, -0.45 * S, 0.55 * S, 1.22 * S]) {
                const ic = makeMesh(`roof_icicle_${sz > 0 ? 'f' : 'b'}_${Math.round((ix + 2) * 10)}`, icicleGeo, matIce, false);
                ic.position.set(ix, roofBaseY - 0.04 * S, sz * (L.roofD * 0.46));
                ic.scale.set(1, 0.75 + rand() * 0.45, 1);
                animGroup.add(ic);
            }
        }
        icicleGeo.dispose();
    }

    const driftGeo = makeSmoothBlob(0.46 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.15 });
    const rockGeo = makeFaceted(makeSmoothBlob(0.28 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.2, scaleY: 0.78, scaleZ: 1.0 }));
    const driftCoords = isHeavySnow
        ? [[-1.38 * S, 1.32 * S], [1.42 * S, 1.25 * S], [-1.35 * S, -1.35 * S], [1.38 * S, -1.28 * S]]
        : [[-1.36 * S, 1.30 * S], [1.36 * S, -1.26 * S]];
    for (let di = 0; di < driftCoords.length; di++) {
        const [dx, dz] = driftCoords[di];
        const drift = makeMesh(`plinth_snowdrift_${di + 1}`, driftGeo, matSnow);
        drift.position.set(dx, groundTopY + 0.10 * S, dz);
        drift.rotation.y = rand() * Math.PI;
        animGroup.add(drift);
    }
    for (const [ri, rx, rz] of [[1, -1.52 * S, 0.65 * S], [2, 1.48 * S, -0.58 * S]]) {
        const rock = makeMesh(`plinth_frost_rock_${ri}`, rockGeo, matStone);
        rock.position.set(rx, groundTopY + 0.11 * S, rz);
        rock.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
        animGroup.add(rock);
    }
    driftGeo.dispose(); rockGeo.dispose();

    // 10. Hero Asymmetric Accents (Structure Knob: hasBeaconAndBanner)
    let emitterPos = [lanternPos[0], lanternPos[1] - 0.02 * S, lanternPos[2]];
    if (hasBeaconAndBanner) {
        // A. Asymmetric Cantilevered Signal Brazier (+X gallery side)
        const brazierX = gPostX + 0.68 * S;
        const brazierY = deckTopY + L.galleryH * 0.66;
        const brazierZ = gPostZ * 0.45;
        makeStrutBetween('brazier_crane_arm', [gPostX - 0.04 * S, brazierY + 0.42 * S, brazierZ], [brazierX + 0.14 * S, brazierY + 0.42 * S, brazierZ], 0.042 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('brazier_crane_brace', [gPostX - 0.04 * S, brazierY - 0.16 * S, brazierZ], [brazierX - 0.06 * S, brazierY + 0.40 * S, brazierZ], 0.034 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        for (const dz of [-0.14 * S, 0.14 * S]) {
            makeStrutBetween(`brazier_chain_${dz > 0 ? 'f' : 'b'}`, [brazierX, brazierY + 0.42 * S, brazierZ + dz * 0.5], [brazierX, brazierY + 0.08 * S, brazierZ + dz], 0.015 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
        const bowlGeo = makeLatheProfile([
            [0, -0.18 * S], [0.10 * S, -0.16 * S], [0.22 * S, -0.05 * S],
            [0.26 * S, 0.08 * S], [0.21 * S, 0.08 * S], [0.17 * S, -0.02 * S], [0, -0.06 * S]
        ], 12);
        const brazierBowl = markNamedPart(makeMesh('signal_brazier_bowl', bowlGeo, matIron));
        brazierBowl.position.set(brazierX, brazierY, brazierZ);
        const brazierEmber = makeMesh('signal_brazier_ember', makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 }), matGlow, false);
        brazierEmber.position.set(brazierX, brazierY + 0.06 * S, brazierZ);
        animGroup.add(brazierBowl, brazierEmber);
        emitterPos = [brazierX, brazierY + 0.12 * S, brazierZ];

        // B. Asymmetric Windswept Outpost Banner (-X upper shaft)
        const bannerPoleY = shaftBaseY + L.shaftH * 0.82;
        const bannerPoleX0 = -(L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * 0.82) - 0.04 * S);
        const bannerPoleX1 = bannerPoleX0 - 0.82 * S;
        makeStrutBetween('banner_pole', [bannerPoleX0, bannerPoleY, 0.24 * S], [bannerPoleX1, bannerPoleY, 0.24 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        const bannerMidX = (bannerPoleX0 + bannerPoleX1) * 0.5 - 0.05 * S;
        const bannerGeo = makeSubdividedSheet(0.58 * S, 1.18 * S, 0.03 * S, {
            segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.76,
            curveZ: 0.08 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        const bannerMesh = markNamedPart(makeMesh('outpost_wind_banner', bannerGeo, matBanner));
        bannerMesh.position.set(bannerMidX, bannerPoleY - 0.04 * S, 0.24 * S);
        animGroup.add(bannerMesh);

        const bannerEmblemMat = makeCanvasDecal('mat_banner_emblem', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.banner, primaryColor: '#F5E4B8', accentColor: pal.roof });
        }, { width: 512, height: 512, roughness: 0.62, metalness: 0.08 });
        mountSurfaceDecal('banner_emblem_decal', bannerMesh, bannerEmblemMat, [0.38 * S, 0.38 * S], { face: '+z', offsetUV: [0, 0.12 * S], surfaceOffset: 0.014 * S, parent: animGroup });

        // C. Asymmetric Firewood Lean-To Stack (+X stone base, clamped inside plinth)
        const stackX = L.stoneW * 0.5 + 0.30 * S;
        const stackZ = 0.08 * S;
        const logGeo = makeLatheProfile([[0, -0.34 * S], [0.09 * S, -0.34 * S], [0.09 * S, 0.34 * S], [0, 0.34 * S]], 8);
        for (const [li, lx, ly] of [
            [1, stackX - 0.08 * S, groundTopY + 0.08 * S],
            [2, stackX + 0.12 * S, groundTopY + 0.08 * S],
            [3, stackX + 0.02 * S, groundTopY + 0.22 * S]
        ]) {
            const log = makeMesh(`firewood_log_${li}`, logGeo, matTimber);
            log.rotation.x = Math.PI * 0.5;
            log.rotation.z = (rand() - 0.5) * 0.08;
            log.position.set(lx, ly, stackZ);
            animGroup.add(log);
        }
        logGeo.dispose();
        const leantoRoof = makeMesh('firewood_leanto_roof', makeRoundedBox(0.64 * S, 0.08 * S, 0.88 * S, 0.02 * S, 1, 2.4), matTimberDark);
        leantoRoof.position.set(stackX + 0.02 * S, groundTopY + 0.58 * S, stackZ);
        leantoRoof.rotation.z = -0.32;
        animGroup.add(leantoRoof);
        for (const dz of [-0.34 * S, 0.34 * S]) {
            makeStrutBetween(`leanto_post_${dz > 0 ? 'f' : 'b'}`, [stackX + 0.26 * S, groundTopY - 0.02 * S, stackZ + dz], [stackX + 0.26 * S, groundTopY + 0.50 * S, stackZ + dz], 0.032 * S, matTimberDark, { parent: animGroup, embed: 0.02 * S });
        }
    }

    // 11. Standard Hardware Sockets & Colliders
    addSocket('front_entry', animGroup, [0, groundTopY, doorCenterZ + 0.56 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, ridgeY + 0.22 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, deckTopY + L.parapetH + 0.06 * S, gPostZ], [0, 0, 0], { accepts: ['prop_small', 'weapon_ranged'] });
    addSocket('vfx_emitter', animGroup, emitterPos, [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinth, stoneBase, shaftMesh], { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([deckFloor, cabinCore], { name: 'col_tower_gallery', type: 'box', parentNode: animGroup, layer: 'architecture' });

    const roofSlopeRad = Math.atan2(L.pitchH, L.roofD * 0.5);
    const roofSlopeLen = Math.hypot(L.pitchH, L.roofD * 0.5);
    for (const sgn of [-1, 1]) {
        addCollider({
            name: `col_roof_${sgn > 0 ? 'front' : 'back'}`,
            type: 'box',
            parentNode: animGroup,
            center: [0, roofBaseY + L.pitchH * 0.52, sgn * (L.roofD * 0.24)],
            rot: [sgn * roofSlopeRad, 0, 0],
            halfExtents: [L.roofW * 0.5, L.roofThick * 0.85, roofSlopeLen * 0.52],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}