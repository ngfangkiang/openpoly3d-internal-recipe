// Asset: carnival_game_booth | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Fairground Minigame Booth — Striped Canopy / Marquee, Knockdown Targets, Prize Rack & Night Bulbs

export const meta = {
    id: 'carnival_game_booth',
    name: 'Carnival Game Booth',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['carnival', 'booth', 'stall', 'fairground', 'minigame', 'kiosk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_crimson', options: ['classic_crimson', 'royal_fairground', 'boardwalk_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boothWidth: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.0, step: 0.3 },
        canopyStyle: { type: 'select', group: 'structure', default: 'tent_peak', options: ['tent_peak', 'flat_marquee'] },
        hasPrizeRackAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Crimson Tent', values: { colorway: 'classic_crimson', accentColor: '', boothWidth: 3.4, canopyStyle: 'tent_peak', hasPrizeRackAndSign: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Kiosk', values: { colorway: 'classic_crimson', accentColor: '', boothWidth: 2.8, canopyStyle: 'flat_marquee', hasPrizeRackAndSign: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Midway', values: { colorway: 'royal_fairground', accentColor: '', boothWidth: 4.0, canopyStyle: 'tent_peak', hasPrizeRackAndSign: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Boardwalk Night Marquee', values: { colorway: 'boardwalk_mint', accentColor: '#FF9E2C', boothWidth: 3.4, canopyStyle: 'flat_marquee', hasPrizeRackAndSign: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Royal Marquee', values: { colorway: 'royal_fairground', accentColor: '#00E5FF', boothWidth: 3.7, canopyStyle: 'flat_marquee', hasPrizeRackAndSign: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carnival_ring_toss_prop', 'fairground_popcorn_cart', 'carousel_hero_ride', 'festival_ticket_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_crimson', 'royal_fairground', 'boardwalk_mint'], 'classic_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boothWidth = clamp(options.boothWidth, 2.8, 4.0, 3.4);
    const canopyStyle = pick(options.canopyStyle, ['tent_peak', 'flat_marquee'], 'tent_peak');
    const hasPrizeRackAndSign = options.hasPrizeRackAndSign !== undefined ? Boolean(options.hasPrizeRackAndSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boothWidth, canopyStyle, hasPrizeRackAndSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_crimson: {
            primary: '#C93B4B', cream: '#FFF4E0', wood: '#9C6B3F', darkWood: '#6B4423',
            plinth: '#7A808B', accent: '#2F6FD6', prize: '#E8A838', glow: '#FF9E2C'
        },
        royal_fairground: {
            primary: '#2F6FD6', cream: '#F9F3E4', wood: '#8D5F38', darkWood: '#5A3A20',
            plinth: '#727986', accent: '#C93B4B', prize: '#F2B63D', glow: '#FFBE42'
        },
        boardwalk_mint: {
            primary: '#2F9B7E', cream: '#FFF6E8', wood: '#A27347', darkWood: '#6E4A29',
            plinth: '#7E848C', accent: '#E85D75', prize: '#FFD166', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = boothWidth * S;
    const wallD = 2.02 * S;
    const plinthH = 0.22 * S;
    const counterH = 1.02 * S;
    const postH = 2.46 * S;
    const roofW = wallW + 0.68 * S;
    const roofD = wallD + 0.74 * S;
    const pitchH = 1.18 * S;

    const L = strictLayout({
        S,
        plinthW: wallW + 1.08 * S,
        plinthH,
        plinthD: wallD + 1.04 * S,
        wallW,
        wallD,
        counterH,
        counterTopH: 0.11 * S,
        counterTopY: plinthH - 0.02 * S + counterH + 0.055 * S,
        postH,
        postSize: 0.16 * S,
        fasciaH: 0.34 * S,
        roofBaseY: plinthH - 0.02 * S + postH,
        roofW,
        roofD,
        pitchH,
        roofThick: 0.14 * S,
        roofSag: 0.09 * S,
        wallBaseY: plinthH - 0.02 * S
    });

    const matPlinth = makeMat('mat_booth_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matWood = makeMat('mat_booth_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matDarkWood = makeMat('mat_booth_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.02 });
    const matPrimary = makeMat('mat_booth_primary', 'cloth_accent', { color: pal.primary, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold' });
    const matCream = makeMat('mat_booth_cream', 'secondary_trim', { color: pal.cream, roughness: 0.46, metalness: 0.04 });
    const matBrass = makeMat('mat_booth_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_booth_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matAccent = makeMat('mat_booth_accent', 'primary_surface', { color: pal.accent, roughness: 0.18, metalness: 0.08 });
    const matPrize = makeMat('mat_booth_prize', 'organic_skin', { color: pal.prize, roughness: 0.42, metalness: 0.04 });
    const matGlow = makeMat('mat_booth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_booth_primary) matByName.mat_booth_primary.color.set(p.primary);
        if (matByName.mat_booth_cream) matByName.mat_booth_cream.color.set(p.cream);
        if (matByName.mat_booth_wood) matByName.mat_booth_wood.color.set(p.wood);
        if (matByName.mat_booth_dark_wood) matByName.mat_booth_dark_wood.color.set(p.darkWood);
        if (matByName.mat_booth_accent) matByName.mat_booth_accent.color.set(p.accent);
        if (matByName.mat_booth_prize) matByName.mat_booth_prize.color.set(p.prize);
        if (matByName.mat_booth_glow) {
            matByName.mat_booth_glow.color.set(g);
            setDayEmissive(matByName.mat_booth_glow, g, 0.25);
            setNightEmissive(matByName.mat_booth_glow, g, 1.55);
        }
    });

    // 1. Plinth & Stepped Boardwalk Deck
    const plinth = markNamedPart(makeMesh('booth_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.45), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const floorDeck = makeMesh('booth_floor_deck', makeRoundedBox(L.wallW + 0.24 * S, 0.08 * S, L.wallD + 0.24 * S, 0.025 * S, 2, 2.5), matDarkWood);
    floorDeck.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(floorDeck);

    const frontStep = makeMesh('booth_front_step', makeRoundedBox(L.wallW * 0.62, 0.10 * S, 0.34 * S, 0.025 * S, 2, 2.45), matWood);
    frontStep.position.set(0, L.plinthH + 0.03 * S, L.wallD * 0.5 + 0.24 * S);
    animGroup.add(frontStep);

    // 2. Lower Booth Counter Walls (Front, Left, Right) & Full Back Wall
    const wallThick = 0.18 * S;
    const frontWall = markNamedPart(makeMesh('booth_front_counter_wall', makeRoundedBox(L.wallW, L.counterH, wallThick, 0.035 * S, 2, 2.45, 0.96), matPrimary));
    frontWall.position.set(0, L.wallBaseY + L.counterH * 0.5, L.wallD * 0.5 - wallThick * 0.5);
    animGroup.add(frontWall);

    const sideWallLen = L.wallD - wallThick * 1.4;
    const sideWallGeo = makeRoundedBox(wallThick, L.counterH, sideWallLen, 0.035 * S, 2, 2.45, 0.96);
    for (const sgn of [-1, 1]) {
        const sw = makeMesh(`booth_side_wall_${sgn > 0 ? 'l' : 'r'}`, sideWallGeo, matPrimary);
        sw.position.set(sgn * (L.wallW * 0.5 - wallThick * 0.5), L.wallBaseY + L.counterH * 0.5, 0);
        animGroup.add(sw);
    }
    sideWallGeo.dispose();

    const backWall = markNamedPart(makeMesh('booth_back_wall', makeRoundedBox(L.wallW, L.postH, wallThick, 0.04 * S, 2, 2.45, 0.96), matWood));
    backWall.position.set(0, L.wallBaseY + L.postH * 0.5, -(L.wallD * 0.5 - wallThick * 0.5));
    animGroup.add(backWall);

    // Front Wainscot Recessed Trim Panels (Stepped proudly in front of tapered wall)
    const frontPanelCount = 3;
    const panelW = (L.wallW - 0.56 * S) / frontPanelCount - 0.08 * S;
    const frontRecessGeo = makeRecessedPanel(panelW, L.counterH * 0.68, 0.09 * S, 0.055 * S, 0.045 * S, 0.012 * S);
    for (let i = 0; i < frontPanelCount; i++) {
        const px = -((frontPanelCount - 1) * 0.5) * (panelW + 0.08 * S) + i * (panelW + 0.08 * S);
        const fp = makeMesh(`booth_wainscot_front_${i + 1}`, frontRecessGeo, matCream);
        fp.position.set(px, L.wallBaseY + L.counterH * 0.48, L.wallD * 0.5 + 0.025 * S);
        animGroup.add(fp);
    }
    frontRecessGeo.dispose();

    // Side Wainscot Recessed Panels
    const sideRecessGeo = makeRecessedPanel(0.09 * S, L.counterH * 0.66, sideWallLen * 0.66, 0.055 * S, 0.042 * S, 0.012 * S, { upAxis: '+x' });
    const sideRecessGeoR = makeRecessedPanel(0.09 * S, L.counterH * 0.66, sideWallLen * 0.66, 0.055 * S, 0.042 * S, 0.012 * S, { upAxis: '-x' });
    const swPanelL = makeMesh('booth_wainscot_side_l', sideRecessGeo, matCream);
    swPanelL.position.set(L.wallW * 0.5 + 0.025 * S, L.wallBaseY + L.counterH * 0.48, 0);
    const swPanelR = makeMesh('booth_wainscot_side_r', sideRecessGeoR, matCream);
    swPanelR.position.set(-(L.wallW * 0.5 + 0.025 * S), L.wallBaseY + L.counterH * 0.48, 0);
    animGroup.add(swPanelL, swPanelR);
    sideRecessGeo.dispose();
    sideRecessGeoR.dispose();

    // Back Exterior Detail (Service Door, Brass Handle, Battens & Utility Box for back_34 polish)
    const serviceDoor = markNamedPart(makeMesh('booth_back_service_door', makeRecessedPanel(0.86 * S, 1.66 * S, 0.14 * S, 0.08 * S, 0.07 * S, 0.015 * S, { upAxis: '-z' }), matDarkWood));
    serviceDoor.position.set(-L.wallW * 0.18, L.wallBaseY + 0.85 * S, -(L.wallD * 0.5 + 0.03 * S));
    animGroup.add(serviceDoor);

    const doorKnob = makeMesh('booth_back_door_knob', makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
    doorKnob.position.set(-L.wallW * 0.18 + 0.28 * S, L.wallBaseY + 0.86 * S, -(L.wallD * 0.5 + 0.10 * S));
    animGroup.add(doorKnob);

    const utilityBox = makeMesh('booth_back_utility_box', makeRecessedPanel(0.42 * S, 0.54 * S, 0.14 * S, 0.04 * S, 0.04 * S, 0.012 * S, { upAxis: '-z' }), matIron);
    utilityBox.position.set(L.wallW * 0.26, L.wallBaseY + 1.32 * S, -(L.wallD * 0.5 + 0.04 * S));
    animGroup.add(utilityBox);
    makeStrutBetween('booth_back_conduit', [L.wallW * 0.26, L.wallBaseY + 1.56 * S, -(L.wallD * 0.5 + 0.04 * S)], [L.wallW * 0.26, L.roofBaseY - 0.04 * S, -(L.wallD * 0.5 + 0.04 * S)], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    // 3. Serving Countertop & Corbel Brackets
    const counterSlab = markNamedPart(makeMesh('booth_countertop', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.24 * S, L.counterTopH, 0.52 * S, 0.03 * S, 2, 2.45)), matWood));
    counterSlab.position.set(0, L.counterTopY, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(counterSlab);

    const sideCounterGeo = makeRoundedBox(0.32 * S, L.counterTopH - 0.012 * S, sideWallLen + 0.06 * S, 0.025 * S, 2, 2.45);
    for (const sgn of [-1, 1]) {
        const sc = makeMesh(`booth_side_ledge_${sgn > 0 ? 'l' : 'r'}`, sideCounterGeo, matWood);
        sc.position.set(sgn * (L.wallW * 0.5 - 0.04 * S), L.counterTopY - 0.008 * S, -0.06 * S);
        animGroup.add(sc);
    }
    sideCounterGeo.dispose();

    for (const cx of [-L.wallW * 0.36, 0, L.wallW * 0.36]) {
        makeStrutBetween(`counter_corbel_${cx === 0 ? 'c' : cx > 0 ? 'l' : 'r'}`, [cx, L.counterTopY - 0.28 * S, L.wallD * 0.5 - 0.04 * S], [cx, L.counterTopY - 0.03 * S, L.wallD * 0.5 + 0.22 * S], 0.032 * S, matDarkWood, { parent: animGroup, embed: 0.025 * S });
    }

    // 4. Four Corner Structural Posts + Brass Collars
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, L.postH + 0.06 * S, L.postSize, 0.028 * S, 2, 2.5));
    const collarGeo = makeRoundedBox(L.postSize + 0.048 * S, 0.10 * S, L.postSize + 0.048 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.wallW * 0.5 - L.postSize * 0.42);
            const pz = sz * (L.wallD * 0.5 - L.postSize * 0.42);
            const post = makeMesh(`booth_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matCream);
            post.position.set(px, L.wallBaseY + L.postH * 0.5, pz);
            const collar = makeMesh(`booth_post_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matBrass);
            collar.position.set(px, L.plinthH + 0.09 * S, pz);
            animGroup.add(post, collar);
        }
    }
    postGeo.dispose();
    collarGeo.dispose();

    // 5. Interior Minigame Stage (Target Shelves, Milk Bottles, Throwing Balls, Bullseye & Hanging Prizes)
    const shelfZ = -(L.wallD * 0.5 - 0.36 * S);
    const shelfY = L.wallBaseY + 1.06 * S;
    const shelfBoard = markNamedPart(makeMesh('game_target_shelf', makeRoundedBox(L.wallW - 0.52 * S, 0.09 * S, 0.36 * S, 0.02 * S, 2, 2.5), matWood));
    shelfBoard.position.set(0, shelfY, shelfZ);
    animGroup.add(shelfBoard);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`shelf_leg_${sx > 0 ? 'l' : 'r'}`, [sx * (L.wallW * 0.34), L.plinthH + 0.04 * S, shelfZ], [sx * (L.wallW * 0.34), shelfY, shelfZ], 0.04 * S, matDarkWood, { parent: animGroup, embed: 0.025 * S });
    }

    // Watertight Lathe Milk Bottles (2 Pyramids of 3)
    const bottlePts = [
        [0, 0], [0.052 * S, 0], [0.056 * S, 0.03 * S], [0.054 * S, 0.14 * S],
        [0.032 * S, 0.19 * S], [0.028 * S, 0.23 * S], [0.035 * S, 0.245 * S], [0, 0.245 * S]
    ];
    const bottleGeo = makeLatheProfile(bottlePts, 10);
    const bottleStackOffsets = [
        [-0.062 * S, 0], [0.062 * S, 0], [0, 0.24 * S]
    ];
    for (const [grpIdx, gx] of [-L.wallW * 0.25, L.wallW * 0.25].entries()) {
        for (const [bIdx, [dx, dy]] of bottleStackOffsets.entries()) {
            const bottle = makeMesh(`target_bottle_${grpIdx + 1}_${bIdx + 1}`, bottleGeo, bIdx === 2 ? matAccent : matCream);
            bottle.position.set(gx + dx, shelfY + 0.04 * S + dy, shelfZ + 0.02 * S);
            animGroup.add(bottle);
        }
    }
    bottleGeo.dispose();

    // Throwing Balls on Front Countertop
    const rBall = 0.056 * S;
    const ballGeo = makeSmoothBlob(rBall, { wSeg: 10, hSeg: 8, amp: 0.02 });
    for (const [idx, [bx, bz]] of [[-0.22 * S, 0.06 * S], [-0.08 * S, 0.12 * S], [0.07 * S, 0.05 * S]].entries()) {
        const ball = makeMesh(`throw_ball_${idx + 1}`, ballGeo, idx === 1 ? matAccent : matPrimary);
        ball.position.set(bx, L.counterTopY + L.counterTopH * 0.5 + rBall * 0.86, L.wallD * 0.5 + bz);
        animGroup.add(ball);
    }
    ballGeo.dispose();

    // Circular Bullseye Target on Inner Back Wall
    const rTarget = 0.34 * S;
    const targetDiscPts = [[0, 0], [rTarget, 0], [rTarget, 0.05 * S], [rTarget * 0.92, 0.065 * S], [0, 0.065 * S]];
    const targetDiscGeo = makeLatheProfile(targetDiscPts, 18);
    targetDiscGeo.rotateX(Math.PI * 0.5);
    const targetDisc = markNamedPart(makeMesh('game_bullseye_target', targetDiscGeo, matCream));
    targetDisc.position.set(0, shelfY + 0.56 * S, -(L.wallD * 0.5 - wallThick - 0.01 * S));
    animGroup.add(targetDisc);

    const bullseyeMat = makeCanvasDecal('mat_bullseye_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        const rings = [
            [0.48, '#FFF4E0'], [0.38, pal.primary], [0.28, '#FFF4E0'],
            [0.18, pal.accent], [0.09, '#F2B63D']
        ];
        for (const [rad, col] of rings) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * rad, 0, Math.PI * 2);
            ctx2d.fillStyle = col;
            ctx2d.fill();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.04 });
    mountSurfaceDecal('game_bullseye_decal', targetDisc, bullseyeMat, [rTarget * 1.72, rTarget * 1.72], { face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup });

    // Overhead Prize Rail & Suspended Plushies / Stars
    const prizeRailY = L.roofBaseY - 0.22 * S;
    makeStrutBetween('prize_rail_bar', [-L.wallW * 0.44, prizeRailY, 0.05 * S], [L.wallW * 0.44, prizeRailY, 0.05 * S], 0.022 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
    const plushGeo = makeSmoothBlob(0.13 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.92, scaleY: 1.15, scaleZ: 0.85 });
    for (const [pi, px] of [-L.wallW * 0.28, 0, L.wallW * 0.28].entries()) {
        makeStrutBetween(`prize_cord_${pi + 1}`, [px, prizeRailY, 0.05 * S], [px, prizeRailY - 0.24 * S, 0.05 * S], 0.008 * S, matCream, { parent: animGroup, embed: 0.015 * S });
        const plush = makeMesh(`hanging_prize_${pi + 1}`, plushGeo, pi === 1 ? matAccent : matPrize);
        plush.position.set(px, prizeRailY - 0.34 * S, 0.05 * S);
        animGroup.add(plush);
    }
    plushGeo.dispose();

    // 6. Upper Fascia, Scalloped Valance, Marquee Sign & Bulb Row
    const fascia = markNamedPart(makeMesh('booth_fascia_frame', makeRoundedBox(L.wallW + 0.26 * S, L.fasciaH, L.wallD + 0.26 * S, 0.04 * S, 2, 2.45), matPrimary));
    fascia.position.set(0, L.roofBaseY + L.fasciaH * 0.5 - 0.04 * S, 0);
    animGroup.add(fascia);

    // Front Scalloped Valance Tabs
    const tabCount = Math.max(6, Math.round(boothWidth * 2.5));
    const tabW = (L.wallW + 0.14 * S) / tabCount;
    const tabGeo = makeRoundedBox(tabW * 0.86, 0.18 * S, 0.06 * S, 0.028 * S, 2, 2.3);
    for (let t = 0; t < tabCount; t++) {
        const tx = -((tabCount - 1) * 0.5) * tabW + t * tabW;
        const tab = makeMesh(`valance_front_${t + 1}`, tabGeo, t % 2 === 0 ? matCream : matPrimary);
        tab.position.set(tx, L.roofBaseY - 0.08 * S, L.wallD * 0.5 + 0.11 * S);
        animGroup.add(tab);
    }
    tabGeo.dispose();

    // Front Marquee Signboard + 512px Canvas Decal
    const marqueeW = L.wallW * 0.78;
    const marqueeH = 0.56 * S;
    const marqueeBoard = markNamedPart(makeMesh('booth_marquee_board', makeRecessedPanel(marqueeW, marqueeH, 0.14 * S, 0.055 * S, 0.03 * S, 0.015 * S), matBrass));
    marqueeBoard.position.set(0, L.roofBaseY + L.fasciaH + marqueeH * 0.36, L.wallD * 0.5 + 0.14 * S);
    animGroup.add(marqueeBoard);

    const marqueeDecalMat = makeCanvasDecal('mat_marquee_banner', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.cream;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.primary;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.primary;
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CARNIVAL', w * 0.5, h * 0.36, w - 80);
        ctx2d.fillStyle = pal.accent;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('PLAY & WIN!', w * 0.5, h * 0.72, w - 90);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.08 });
    mountSurfaceDecal('booth_marquee_decal', marqueeBoard, marqueeDecalMat, [marqueeW * 0.84, marqueeH * 0.78], { face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup });

    // Front Marquee Emissive Bulbs (Localized <= 10% accent budget)
    const rBulb = 0.044 * S;
    const bulbGeo = makeSmoothBlob(rBulb, { wSeg: 8, hSeg: 6, amp: 0.015 });
    const bulbCount = 9;
    for (let b = 0; b < bulbCount; b++) {
        const bx = -((bulbCount - 1) * 0.5) * ((L.wallW + 0.04 * S) / bulbCount) + b * ((L.wallW + 0.04 * S) / bulbCount);
        const bulb = makeMesh(`marquee_bulb_${b + 1}`, bulbGeo, matGlow, false);
        bulb.position.set(bx, L.roofBaseY + L.fasciaH * 0.44, L.wallD * 0.5 + 0.16 * S);
        animGroup.add(bulb);
    }
    bulbGeo.dispose();

    // 7. Canopy Roof (`tent_peak` vs `flat_marquee`)
    let roofPeakY = L.roofBaseY + L.fasciaH;
    if (canopyStyle === 'tent_peak') {
        const tentBaseY = L.roofBaseY + L.fasciaH - 0.08 * S;
        const tentRoof = markNamedPart(makeMesh('booth_tent_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matPrimary));
        tentRoof.position.set(0, tentBaseY, 0);
        animGroup.add(tentRoof);

        // Cream Alternating Stripes Along Roof Slope (Step cleanly proud of tent surface)
        const stripeCount = 5;
        const stripeW = (L.roofW * 0.82) / (stripeCount * 2 - 1);
        for (let s = 0; s < stripeCount; s++) {
            const sx = -L.roofW * 0.38 + s * (L.roofW * 0.76 / (stripeCount - 1));
            for (const szDir of [-1, 1]) {
                const zMid = szDir * L.roofD * 0.25;
                const yTop = evalFlaredRoofY(sx, 0, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
                const yEave = evalFlaredRoofY(sx, szDir * L.roofD * 0.48, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
                const slopeLen = Math.hypot(L.roofD * 0.48, yTop - yEave);
                const slopeAng = Math.atan2(yTop - yEave, L.roofD * 0.48);
                const stripe = makeMesh(`tent_stripe_${s + 1}_${szDir > 0 ? 'f' : 'b'}`, makeRoundedBox(stripeW * 0.82, 0.045 * S, slopeLen * 0.96, 0.012 * S, 1, 2.4), matCream);
                stripe.position.set(sx, tentBaseY + (yTop + yEave) * 0.5 + 0.085 * S, zMid);
                stripe.rotation.x = szDir * slopeAng;
                animGroup.add(stripe);
            }
        }

        // Closed Gable Ends Matching Flared Roof Slope
        const gHalfD = L.wallD * 0.48;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.wallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const gb = makeMesh(`booth_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCream);
            gb.position.set(sgn * (L.wallW * 0.46), tentBaseY, 0);
            animGroup.add(gb);
        }
        gableGeo.dispose();

        // Ridge Beam + Brass Finial Spire + Pennant Flag
        const ridgeBeam = makeMesh('booth_ridge_beam', makeRoundedBox(L.roofW + 0.08 * S, 0.14 * S, 0.16 * S, 0.03 * S, 2, 2.5), matBrass);
        ridgeBeam.position.set(0, tentBaseY + L.pitchH + 0.05 * S, 0);
        animGroup.add(ridgeBeam);

        const poleTopY = tentBaseY + L.pitchH + 0.68 * S;
        makeStrutBetween('tent_finial_pole', [0, tentBaseY + L.pitchH + 0.02 * S, 0], [0, poleTopY, 0], [0.028 * S, 0.018 * S], matBrass, { parent: animGroup, embed: 0.03 * S });
        const finialOrb = makeMesh('tent_finial_orb', makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matBrass);
        finialOrb.position.set(0, poleTopY + 0.04 * S, 0);
        animGroup.add(finialOrb);

        const pennantGeo = makeSubdividedSheet(0.46 * S, 0.22 * S, 0.016 * S, { segX: 6, segY: 2, topWidthRatio: 1.0, bottomWidthRatio: 0.18, curveZ: 0.05 * S, centered: false });
        const pennant = markNamedPart(makeMesh('tent_pennant_flag', pennantGeo, matAccent));
        pennant.receiveShadow = false;
        pennant.position.set(0.015 * S, poleTopY - 0.04 * S, 0);
        pennant.rotation.z = -Math.PI * 0.5;
        animGroup.add(pennant);

        roofPeakY = poleTopY + 0.08 * S;
    } else {
        // Flat Stepped Art-Deco Boardwalk Marquee Crown
        const deckY = L.roofBaseY + L.fasciaH + 0.04 * S;
        const deck = markNamedPart(makeMesh('marquee_roof_deck', makeRoundedBox(L.roofW * 0.96, 0.14 * S, L.roofD * 0.94, 0.035 * S, 2, 2.45), matCream));
        deck.position.set(0, deckY, 0);
        const crown = makeMesh('marquee_crown_tier', makeRoundedBox(L.roofW * 0.72, 0.22 * S, L.roofD * 0.68, 0.04 * S, 2, 2.45), matPrimary);
        crown.position.set(0, deckY + 0.17 * S, 0);
        animGroup.add(deck, crown);

        // Sculpted 5-Point Starburst Crest on Top
        const starPts = [];
        for (let k = 0; k < 10; k++) {
            const ang = (k / 10) * Math.PI * 2 + Math.PI * 0.5;
            const rStar = (k % 2 === 0 ? 0.34 : 0.15) * S;
            starPts.push([Math.cos(ang) * rStar, Math.sin(ang) * rStar]);
        }
        const starCrest = markNamedPart(makeMesh('marquee_star_crest', makeBeveledExtrude(starPts, 0.10 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.015 * S }), matBrass));
        starCrest.position.set(0, deckY + 0.52 * S, L.wallD * 0.34);
        animGroup.add(starCrest);
        makeStrutBetween('marquee_star_pedestal', [0, deckY + 0.24 * S, L.wallD * 0.34], [0, deckY + 0.42 * S, L.wallD * 0.34], 0.036 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        roofPeakY = deckY + 0.86 * S;
    }

    // 8. Hero Asymmetric Accents: Side Prize Barrel + Balloons (+X) & Hanging Ticket Sign (-X)
    if (hasPrizeRackAndSign) {
        // Right Side (-X): Hanging Ticket Signboard on Iron Bracket + Twin Chains
        const signAnchorX = -(L.wallW * 0.5 - 0.02 * S);
        const signArmEndX = signAnchorX - 0.46 * S;
        const signY = L.roofBaseY - 0.24 * S;
        const signZ = L.wallD * 0.5 - 0.08 * S;
        makeStrutBetween('ticket_sign_bracket', [signAnchorX, signY, signZ], [signArmEndX, signY, signZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        const ticketBoard = markNamedPart(makeMesh('booth_ticket_sign', makeRoundedBox(0.38 * S, 0.28 * S, 0.07 * S, 0.018 * S, 2, 2.45), matCream));
        ticketBoard.position.set(signAnchorX - 0.25 * S, signY - 0.28 * S, signZ);
        animGroup.add(ticketBoard);
        for (const dx of [-0.11 * S, 0.11 * S]) {
            makeStrutBetween(`ticket_chain_${dx > 0 ? 'i' : 'o'}`, [signAnchorX - 0.25 * S + dx, signY, signZ], [signAnchorX - 0.25 * S + dx, signY - 0.14 * S, signZ], 0.01 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }

        const ticketDecalMat = makeCanvasDecal('mat_ticket_sign', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.prize;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.darkWood;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = pal.darkWood;
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('1 TICKET', w * 0.5, h * 0.52, w - 40);
        }, { width: 256, height: 192, roughness: 0.44, metalness: 0.06 });
        mountSurfaceDecal('booth_ticket_decal', ticketBoard, ticketDecalMat, [0.32 * S, 0.22 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

        // Left Side (+X): Clamped Inside Plinth Footprint — Wooden Prize Barrel & Tethered Carnival Balloons
        const barrelX = Math.min(L.wallW * 0.5 + 0.26 * S, L.plinthW * 0.5 - 0.24 * S);
        const barrelZ = L.wallD * 0.5 - 0.22 * S;
        const barrelPts = [
            [0, 0], [0.16 * S, 0], [0.21 * S, 0.16 * S], [0.22 * S, 0.32 * S],
            [0.20 * S, 0.48 * S], [0.17 * S, 0.56 * S], [0, 0.56 * S]
        ];
        const barrel = markNamedPart(makeMesh('side_prize_barrel', makeLatheProfile(barrelPts, 14), matWood));
        barrel.position.set(barrelX, L.plinthH - 0.01 * S, barrelZ);
        animGroup.add(barrel);

        const hoopGeo = makeRoundedBox(0.45 * S, 0.04 * S, 0.45 * S, 0.16 * S, 2, 2.2);
        for (const hy of [0.16 * S, 0.42 * S]) {
            const hoop = makeMesh(`barrel_hoop_${hy > 0.3 * S ? 'top' : 'bot'}`, hoopGeo, matIron);
            hoop.position.set(barrelX, L.plinthH + hy, barrelZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        // 3 Plump Tethered Carnival Balloons
        const rBalloon = 0.15 * S;
        const balloonGeo = makeSmoothBlob(rBalloon, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.94, scaleY: 1.18, scaleZ: 0.94 });
        const balloonSpecs = [
            [barrelX + 0.04 * S, L.plinthH + 1.56 * S, barrelZ + 0.06 * S, matPrimary],
            [barrelX - 0.10 * S, L.plinthH + 1.72 * S, barrelZ - 0.06 * S, matAccent],
            [barrelX + 0.12 * S, L.plinthH + 1.84 * S, barrelZ - 0.04 * S, matPrize]
        ];
        for (const [bi, [bx, by, bz, bMat]] of balloonSpecs.entries()) {
            makeStrutBetween(`balloon_string_${bi + 1}`, [barrelX, L.plinthH + 0.54 * S, barrelZ], [bx, by - rBalloon * 0.9, bz], 0.009 * S, matCream, { parent: animGroup, embed: 0.015 * S });
            const balloon = makeMesh(`carnival_balloon_${bi + 1}`, balloonGeo, bMat);
            balloon.position.set(bx, by, bz);
            animGroup.add(balloon);
        }
        balloonGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Collider
    addSocket('front_entry', animGroup, [0, L.plinthH, L.wallD * 0.5 + 0.44 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('roof_mount', animGroup, [0, roofPeakY + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, L.counterTopY + L.counterTopH * 0.5 + 0.01 * S, L.wallD * 0.5 + 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_carnival_booth_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}