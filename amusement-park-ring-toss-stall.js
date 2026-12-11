// Asset: amusement_park_ring_toss_stall | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi carnival ring toss booth with striped flared roof, marquee bulbs, tiered bottle grid, toss rings, prize shelf & asymmetric balloons.
// Rig: static_diorama (bottom-center, front +Z) | Knobs: colorway, accentColor, stallWidth, bottleRows, hasPrizeAndBalloons, nightMode, scale

export const meta = {
    id: 'amusement_park_ring_toss_stall',
    name: 'Amusement Park Ring Toss Stall',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['amusement_park', 'carnival', 'ring_toss', 'stall', 'booth', 'fairground', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_crimson', options: ['classic_crimson', 'pastel_mint', 'royal_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stallWidth: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.2, step: 0.3 },
        bottleRows: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasPrizeAndBalloons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Carnival Stall',
            values: { colorway: 'classic_crimson', accentColor: '', stallWidth: 3.6, bottleRows: 3, hasPrizeAndBalloons: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mini Fair Kiosk',
            values: { colorway: 'pastel_mint', accentColor: '', stallWidth: 3.0, bottleRows: 2, hasPrizeAndBalloons: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Midway Booth',
            values: { colorway: 'royal_cobalt', accentColor: '', stallWidth: 4.2, bottleRows: 4, hasPrizeAndBalloons: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Midway Glow',
            values: { colorway: 'classic_crimson', accentColor: '#FF9E2C', stallWidth: 3.6, bottleRows: 4, hasPrizeAndBalloons: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Mint Pavilion',
            values: { colorway: 'pastel_mint', accentColor: '#FF9E2C', stallWidth: 3.9, bottleRows: 2, hasPrizeAndBalloons: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['carnival_popcorn_cart', 'ferris_wheel_miniature', 'amusement_ticket_booth', 'carousel_music_pavilion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_crimson', 'pastel_mint', 'royal_cobalt'], 'classic_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stallWidth = clamp(options.stallWidth, 3.0, 4.2, 3.6);
    const bottleRows = clampInt(options.bottleRows, 2, 4, 3);
    const hasPrizeAndBalloons = options.hasPrizeAndBalloons !== undefined ? Boolean(options.hasPrizeAndBalloons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stallWidth, bottleRows, hasPrizeAndBalloons, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_crimson: {
            primary: '#C93B4B', cream: '#FFF6E5', wood: '#9C6B3F', darkWood: '#6E4726',
            stone: '#7A828E', brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C',
            bottleA: '#2AA89B', bottleB: '#E88B2E', bottleC: '#D6456B',
            ringA: '#F4C430', ringB: '#2F6FD6', ringC: '#E54B4B',
            plush: '#C9895B', balloonA: '#E54B4B', balloonB: '#2F6FD6', balloonC: '#F4C430'
        },
        pastel_mint: {
            primary: '#3B9C86', cream: '#FFF8EC', wood: '#A8794C', darkWood: '#734E2E',
            stone: '#838C96', brass: '#D9AC54', iron: '#414954', glow: '#FFBE42',
            bottleA: '#FF758F', bottleB: '#52B2CF', bottleC: '#F4B942',
            ringA: '#FF6B6B', ringB: '#FFD166', ringC: '#4D96FF',
            plush: '#D99B72', balloonA: '#FF758F', balloonB: '#FFD166', balloonC: '#6EC6FF'
        },
        royal_cobalt: {
            primary: '#2F6FD6', cream: '#F9F3E6', wood: '#926239', darkWood: '#633F21',
            stone: '#727A87', brass: '#D8A84E', iron: '#353C45', glow: '#FF9E2C',
            bottleA: '#E65C4F', bottleB: '#3FB984', bottleC: '#F2B830',
            ringA: '#FF5A5F', ringB: '#F7C948', ringC: '#44CF9C',
            plush: '#BE7F52', balloonA: '#F7C948', balloonB: '#FF5A5F', balloonC: '#4CC9F0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        stallWidth,
        bottleRows,
        hasPrizeAndBalloons,
        plinthW: (stallWidth + 0.96) * S,
        plinthH: 0.18 * S,
        plinthD: 3.12 * S,
        deckH: 0.10 * S,
        boothW: stallWidth * S,
        boothD: 2.12 * S,
        boothCenterZ: -0.14 * S,
        wallH: 2.46 * S,
        counterH: 1.00 * S,
        counterD: 0.62 * S,
        roofW: (stallWidth + 0.72) * S,
        roofD: 2.86 * S,
        pitchH: 1.28 * S,
        roofThick: 0.14 * S,
        roofSag: Math.min(0.09, Math.max(0.06, roleProfile.roofSag || 0.08)) * S,
        rBulb: 0.046 * S,
        rBottle: 0.056 * S,
        rRing: 0.095 * S,
        rFinial: 0.085 * S,
        rBalloon: 0.165 * S
    });

    const deckTopY = L.plinthH + L.deckH - 0.015 * S;
    const boothFrontZ = L.boothCenterZ + L.boothD * 0.5;
    const boothBackZ = L.boothCenterZ - L.boothD * 0.5;
    const roofBaseY = deckTopY + L.wallH - 0.04 * S;

    const matPrimary = makeMat('mat_stall_primary', 'primary_surface', { color: pal.primary, roughness: 0.44, metalness: 0.04 });
    const matCream = makeMat('mat_stall_cream', 'secondary_trim', { color: pal.cream, roughness: 0.48, metalness: 0.03 });
    const matWood = makeMat('mat_stall_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matDarkWood = makeMat('mat_stall_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.03, microKind: 'wood' });
    const matStone = makeMat('mat_stall_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matBrass = makeMat('mat_stall_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_stall_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84 });
    const matBottleA = makeMat('mat_stall_bottle_a', 'glass_clear', { color: pal.bottleA, roughness: 0.14, metalness: 0.12 });
    const matBottleB = makeMat('mat_stall_bottle_b', 'glass_clear', { color: pal.bottleB, roughness: 0.14, metalness: 0.12 });
    const matBottleC = makeMat('mat_stall_bottle_c', 'glass_clear', { color: pal.bottleC, roughness: 0.14, metalness: 0.12 });
    const matRingA = makeMat('mat_stall_ring_a', 'cloth_accent', { color: pal.ringA, roughness: 0.36, metalness: 0.05 });
    const matRingB = makeMat('mat_stall_ring_b', 'cloth_accent', { color: pal.ringB, roughness: 0.36, metalness: 0.05 });
    const matRingC = makeMat('mat_stall_ring_c', 'cloth_accent', { color: pal.ringC, roughness: 0.36, metalness: 0.05 });
    const matPlush = makeMat('mat_stall_plush', 'organic_skin', { color: pal.plush, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matBalloonA = makeMat('mat_stall_balloon_a', 'cloth_accent', { color: pal.balloonA, roughness: 0.16, metalness: 0.08 });
    const matBalloonB = makeMat('mat_stall_balloon_b', 'cloth_accent', { color: pal.balloonB, roughness: 0.16, metalness: 0.08 });
    const matBalloonC = makeMat('mat_stall_balloon_c', 'cloth_accent', { color: pal.balloonC, roughness: 0.16, metalness: 0.08 });
    const matGlow = makeMat('mat_stall_marquee_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const marqueeDecalMat = makeCanvasDecal('mat_stall_marquee_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.cream;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.primary;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(28, 28, w - 56, h - 56);
        ctx2d.fillStyle = pal.primary;
        ctx2d.font = '900 76px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RING TOSS', w * 0.5, h * 0.52, w - 120);
        for (const sx of [64, w - 64]) {
            ctx2d.fillStyle = pal.brass;
            ctx2d.beginPath();
            ctx2d.arc(sx, h * 0.5, 22, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = pal.cream;
            ctx2d.beginPath();
            ctx2d.arc(sx, h * 0.5, 11, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.08, transparent: false });

    const ticketDecalMat = makeCanvasDecal('mat_stall_ticket_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.primary;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.cream;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.cream;
        ctx2d.font = '800 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('3 RINGS', w * 0.5, h * 0.38, w - 48);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = '800 44px sans-serif';
        ctx2d.fillText('WIN PRIZES!', w * 0.5, h * 0.70, w - 48);
    }, { width: 256, height: 192, roughness: 0.42, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stall_primary) matByName.mat_stall_primary.color.set(p.primary);
        if (matByName.mat_stall_cream) matByName.mat_stall_cream.color.set(p.cream);
        if (matByName.mat_stall_wood) matByName.mat_stall_wood.color.set(p.wood);
        if (matByName.mat_stall_dark_wood) matByName.mat_stall_dark_wood.color.set(p.darkWood);
        if (matByName.mat_stall_bottle_a) matByName.mat_stall_bottle_a.color.set(p.bottleA);
        if (matByName.mat_stall_bottle_b) matByName.mat_stall_bottle_b.color.set(p.bottleB);
        if (matByName.mat_stall_bottle_c) matByName.mat_stall_bottle_c.color.set(p.bottleC);
        if (matByName.mat_stall_ring_a) matByName.mat_stall_ring_a.color.set(p.ringA);
        if (matByName.mat_stall_ring_b) matByName.mat_stall_ring_b.color.set(p.ringB);
        if (matByName.mat_stall_ring_c) matByName.mat_stall_ring_c.color.set(p.ringC);
        if (matByName.mat_stall_balloon_a) matByName.mat_stall_balloon_a.color.set(p.balloonA);
        if (matByName.mat_stall_balloon_b) matByName.mat_stall_balloon_b.color.set(p.balloonB);
        if (matByName.mat_stall_balloon_c) matByName.mat_stall_balloon_c.color.set(p.balloonC);
        if (matByName.mat_stall_marquee_glow) {
            matByName.mat_stall_marquee_glow.color.set(g);
            setDayEmissive(matByName.mat_stall_marquee_glow, g, 0.24);
            setNightEmissive(matByName.mat_stall_marquee_glow, g, 1.55);
        }
    });

    // ---- 1. Stepped Plinth & Boardwalk Deck ----
    const plinthMesh = markNamedPart(makeMesh('stall_stone_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.4), matStone));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const deckMesh = markNamedPart(makeMesh('stall_wood_deck', makeRoundedBox(L.plinthW - 0.18 * S, L.deckH, L.plinthD - 0.18 * S, 0.03 * S, 2, 2.45), matWood));
    deckMesh.position.set(0, L.plinthH + L.deckH * 0.5 - 0.015 * S, 0);
    animGroup.add(deckMesh);

    // ---- 2. Booth Counter, Wainscoting & Corner Posts ----
    const counterBody = markNamedPart(makeMesh('stall_front_counter', makeRoundedBox(L.boothW, L.counterH, L.counterD, 0.04 * S, 2, 2.45), matPrimary));
    counterBody.position.set(0, deckTopY + L.counterH * 0.5 - 0.015 * S, boothFrontZ - L.counterD * 0.5);
    animGroup.add(counterBody);

    const counterTop = markNamedPart(makeMesh('stall_counter_top', bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.24 * S, 0.10 * S, L.counterD + 0.18 * S, 0.03 * S, 2, 2.4)), matWood));
    counterTop.position.set(0, deckTopY + L.counterH + 0.025 * S, boothFrontZ - L.counterD * 0.5 + 0.04 * S);
    animGroup.add(counterTop);

    const kickPlate = makeMesh('stall_brass_kickplate', bakeConvexEdgeHighlight(makeRoundedBox(L.boothW - 0.08 * S, 0.08 * S, 0.04 * S, 0.012 * S, 1, 2.5)), matBrass);
    kickPlate.position.set(0, deckTopY + 0.04 * S, boothFrontZ + 0.012 * S);
    animGroup.add(kickPlate);

    const panelCount = Math.max(3, Math.round(L.stallWidth / 0.9));
    const panelSpan = (L.boothW - 0.34 * S) / panelCount;
    const wainscotGeo = makeRecessedPanel(panelSpan - 0.06 * S, L.counterH * 0.68, 0.07 * S, 0.055 * S, 0.035 * S, 0.012 * S);
    for (let i = 0; i < panelCount; i++) {
        const px = -((panelCount - 1) * 0.5) * panelSpan + i * panelSpan;
        const pMat = i % 2 === 0 ? matCream : matPrimary;
        const wp = makeMesh(`counter_panel_${i + 1}`, wainscotGeo, pMat);
        wp.position.set(px, deckTopY + L.counterH * 0.52, boothFrontZ + 0.024 * S);
        animGroup.add(wp);
    }
    wainscotGeo.dispose();

    // Side half-walls and back wall (tapered subtly)
    const sideWallLen = L.boothD - L.counterD + 0.06 * S;
    const sideWallGeo = makeRoundedBox(0.16 * S, L.counterH, sideWallLen, 0.03 * S, 1, 2.45);
    for (const sgn of [-1, 1]) {
        const sw = makeMesh(`stall_side_wall_${sgn > 0 ? 'l' : 'r'}`, sideWallGeo, matCream);
        sw.position.set(sgn * (L.boothW * 0.5 - 0.09 * S), deckTopY + L.counterH * 0.5 - 0.015 * S, boothBackZ + sideWallLen * 0.5 + 0.02 * S);
        animGroup.add(sw);
    }
    sideWallGeo.dispose();

    const backWall = markNamedPart(makeMesh('stall_back_wall', makeRoundedBox(L.boothW, L.wallH, 0.18 * S, 0.04 * S, 2, 2.45, 0.96), matCream));
    backWall.position.set(0, deckTopY + L.wallH * 0.5 - 0.015 * S, boothBackZ + 0.09 * S);
    animGroup.add(backWall);

    // Back-wall vertical stripe trim & rear service door + utility box (back_34 detail)
    const backDoor = markNamedPart(makeMesh('stall_rear_service_door', makeRecessedPanel(0.86 * S, 1.66 * S, 0.14 * S, 0.08 * S, 0.07 * S, 0.016 * S, { upAxis: '-z' }), matDarkWood));
    backDoor.position.set(-L.boothW * 0.22, deckTopY + 0.84 * S, boothBackZ - 0.02 * S);
    animGroup.add(backDoor);

    const rearHandle = makeMesh('rear_door_handle', makeRoundedBox(0.05 * S, 0.14 * S, 0.06 * S, 0.015 * S, 1, 2.4), matBrass);
    rearHandle.position.set(-L.boothW * 0.22 + 0.28 * S, deckTopY + 0.88 * S, boothBackZ - 0.09 * S);
    animGroup.add(rearHandle);

    const utilityBox = makeMesh('rear_utility_box', makeRecessedPanel(0.42 * S, 0.52 * S, 0.14 * S, 0.045 * S, 0.04 * S, 0.012 * S, { upAxis: '-z' }), matIron);
    utilityBox.position.set(L.boothW * 0.26, deckTopY + 1.32 * S, boothBackZ - 0.04 * S);
    animGroup.add(utilityBox);
    makeStrutBetween('rear_conduit_pipe', [L.boothW * 0.26, deckTopY + 0.02 * S, boothBackZ - 0.04 * S], [L.boothW * 0.26, deckTopY + 1.10 * S, boothBackZ - 0.04 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    // Corner timber posts & upper side rails
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.wallH + 0.06 * S, 0.18 * S, 0.03 * S, 1, 2.5));
    const postCapGeo = makeRoundedBox(0.24 * S, 0.10 * S, 0.24 * S, 0.025 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.boothW * 0.5 - 0.08 * S);
            const pz = L.boothCenterZ + sz * (L.boothD * 0.5 - 0.08 * S);
            const post = makeMesh(`stall_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matDarkWood);
            post.position.set(px, deckTopY + L.wallH * 0.5 - 0.01 * S, pz);
            animGroup.add(post);
            const cap = makeMesh(`stall_post_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postCapGeo, matBrass);
            cap.position.set(px, deckTopY + L.wallH - 0.06 * S, pz);
            animGroup.add(cap);
        }
        makeStrutBetween(`side_brace_${sx > 0 ? 'l' : 'r'}`, [sx * (L.boothW * 0.5 - 0.08 * S), deckTopY + L.wallH - 0.58 * S, boothFrontZ - 0.08 * S], [sx * (L.boothW * 0.5 - 0.08 * S), deckTopY + L.wallH - 0.10 * S, boothFrontZ - 0.58 * S], 0.038 * S, matDarkWood, { parent: animGroup, embed: 0.025 * S });
    }
    postGeo.dispose();
    postCapGeo.dispose();

    // ---- 3. Flared Striped Carnival Roof, Gables & Scalloped Valance ----
    const roofMesh = markNamedPart(makeMesh('stall_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matPrimary));
    roofMesh.position.set(0, roofBaseY, L.boothCenterZ);
    animGroup.add(roofMesh);

    // Cream carnival stripe ribs proud of roof slopes (top_down, front_34 & back_34 pop)
    const stripeCount = Math.max(4, Math.round(L.stallWidth * 1.4));
    const stripeStepX = (L.roofW - 0.36 * S) / (stripeCount - 1);
    const slopeHalfD = L.roofD * 0.48;
    const stripePts = [];
    for (let k = 0; k <= 8; k++) {
        const gz = -slopeHalfD + (k / 8) * slopeHalfD * 2;
        const gy = evalFlaredRoofY(0, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.5 + 0.018 * S;
        stripePts.push([gz, gy]);
    }
    for (let k = 8; k >= 0; k--) {
        const gz = -slopeHalfD + (k / 8) * slopeHalfD * 2;
        const gy = evalFlaredRoofY(0, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.5 - 0.022 * S;
        stripePts.push([gz, gy]);
    }
    const stripeGeo = makeBeveledExtrude(stripePts, 0.20 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.01 * S });
    for (let si = 0; si < stripeCount; si++) {
        const sx = -((stripeCount - 1) * 0.5) * stripeStepX + si * stripeStepX;
        const st = makeMesh(`roof_stripe_${si + 1}`, stripeGeo, matCream);
        st.position.set(sx, roofBaseY, L.boothCenterZ);
        animGroup.add(st);
    }
    stripeGeo.dispose();

    // Left & right gable walls conformed to evalFlaredRoofY(..., 'x')
    const gHalfD = L.boothD * 0.48;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.boothW * 0.48, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.015 * S });
    for (const sgn of [-1, 1]) {
        const gm = makeMesh(`stall_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCream);
        gm.position.set(sgn * (L.boothW * 0.5 - 0.08 * S), roofBaseY, L.boothCenterZ);
        animGroup.add(gm);
    }
    gableGeo.dispose();

    // Ridge beam, brass finials & center pennant flag
    const ridgeBeam = makeMesh('stall_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.10 * S, 0.16 * S, 0.18 * S, 0.035 * S, 2, 2.5)), matBrass);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.08 * S, L.boothCenterZ);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([
        [0, 0], [L.rFinial * 0.72, 0.02 * S], [L.rFinial * 0.55, 0.09 * S],
        [L.rFinial, 0.18 * S], [L.rFinial * 0.85, 0.25 * S], [0.02 * S, 0.34 * S], [0, 0.38 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`roof_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sgn * (L.roofW * 0.48), roofBaseY + L.pitchH + 0.12 * S, L.boothCenterZ);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    makeStrutBetween('roof_pennant_pole', [0, roofBaseY + L.pitchH + 0.10 * S, L.boothCenterZ], [0, roofBaseY + L.pitchH + 0.82 * S, L.boothCenterZ], 0.022 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
    const pennantGeo = makeBeveledExtrude([[0, 0], [0.52 * S, 0.11 * S], [0, 0.24 * S]], 0.03 * S, 0.008 * S, { cornerRadius: 0.015 * S });
    const pennantMesh = markNamedPart(makeMesh('roof_pennant_flag', pennantGeo, matPrimary));
    pennantMesh.position.set(0.01 * S, roofBaseY + L.pitchH + 0.54 * S, L.boothCenterZ);
    pennantMesh.rotation.y = 0.18;
    animGroup.add(pennantMesh);

    // Scalloped front & rear valance tabs
    const tabCount = Math.max(8, Math.round(L.roofW / (0.34 * S)));
    const tabW = (L.roofW - 0.12 * S) / tabCount;
    const tabGeo = makeRoundedBox(tabW * 0.92, 0.24 * S, 0.06 * S, 0.04 * S, 1, 2.3);
    for (const sz of [-1, 1]) {
        const valZ = L.boothCenterZ + sz * (L.roofD * 0.5 - 0.05 * S);
        for (let ti = 0; ti < tabCount; ti++) {
            const tx = -((tabCount - 1) * 0.5) * tabW + ti * tabW;
            const tab = makeMesh(`valance_tab_${sz > 0 ? 'f' : 'b'}_${ti + 1}`, tabGeo, ti % 2 === 0 ? matPrimary : matCream);
            tab.position.set(tx, roofBaseY - 0.09 * S, valZ);
            animGroup.add(tab);
        }
    }
    tabGeo.dispose();

    // ---- 4. Illuminated Marquee Signboard & Bulbs ----
    const marqueeW = Math.min(L.boothW * 0.80, 2.75 * S);
    const marqueeH = 0.72 * S;
    const marqueeZ = L.boothCenterZ + L.roofD * 0.5 + 0.04 * S;
    const marqueeY = roofBaseY + 0.42 * S;
    const marqueeFrame = markNamedPart(makeMesh('stall_marquee_board', bakeConvexEdgeHighlight(makeRoundedBox(marqueeW, marqueeH, 0.16 * S, 0.04 * S, 2, 2.45)), matBrass));
    marqueeFrame.position.set(0, marqueeY, marqueeZ);
    animGroup.add(marqueeFrame);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`marquee_strut_${sgn > 0 ? 'l' : 'r'}`, [sgn * marqueeW * 0.36, marqueeY, marqueeZ - 0.06 * S], [sgn * marqueeW * 0.36, marqueeY - 0.08 * S, L.boothCenterZ + L.roofD * 0.24], 0.032 * S, matIron, { parent: animGroup, embed: 0.04 * S });
    }
    mountSurfaceDecal('marquee_sign_decal', marqueeFrame, marqueeDecalMat, [marqueeW * 0.90, marqueeH * 0.82], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    const bulbGeo = new THREE.SphereGeometry(L.rBulb, 10, 8);
    const bulbCols = Math.max(6, Math.round(marqueeW / (0.34 * S)));
    for (let bi = 0; bi < bulbCols; bi++) {
        const bx = -marqueeW * 0.44 + (bi / (bulbCols - 1)) * marqueeW * 0.88;
        for (const sy of [-1, 1]) {
            const bulb = makeMesh(`marquee_bulb_${sy > 0 ? 't' : 'b'}_${bi + 1}`, bulbGeo, matGlow, false);
            bulb.position.set(bx, marqueeY + sy * (marqueeH * 0.46), marqueeZ + 0.095 * S);
            animGroup.add(bulb);
        }
    }
    // Under-eaves warm carnival string bulbs
    for (let ei = 0; ei < 4; ei++) {
        const ex = -L.boothW * 0.36 + (ei / 3) * L.boothW * 0.72;
        const eb = makeMesh(`eave_bulb_${ei + 1}`, bulbGeo, matGlow, false);
        eb.position.set(ex, roofBaseY - 0.14 * S, boothFrontZ - 0.04 * S);
        animGroup.add(eb);
    }
    bulbGeo.dispose();

    // ---- 5. Tiered Ring Toss Bottle Deck, Target Bottles & Toss Rings ----
    const tableW = L.boothW - 0.48 * S;
    const tableD = L.boothD - L.counterD - 0.36 * S;
    const tableCenterZ = boothBackZ + 0.18 * S + tableD * 0.5 + 0.04 * S;
    const tableBaseH = 0.86 * S;
    const playTable = markNamedPart(makeMesh('ring_toss_play_table', makeRoundedBox(tableW, tableBaseH, tableD, 0.04 * S, 2, 2.45), matDarkWood));
    playTable.position.set(0, deckTopY + tableBaseH * 0.5 - 0.015 * S, tableCenterZ);
    animGroup.add(playTable);

    const bottleGeo = makeLatheProfile([
        [0, 0], [L.rBottle, 0], [L.rBottle, 0.16 * S], [L.rBottle * 0.84, 0.22 * S],
        [L.rBottle * 0.38, 0.28 * S], [L.rBottle * 0.38, 0.36 * S],
        [L.rBottle * 0.48, 0.38 * S], [L.rBottle * 0.36, 0.40 * S], [0, 0.40 * S]
    ], 10);
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.022 * S, 8, 16);
    const bottleMats = [matBottleA, matBottleB, matBottleC];
    const ringMats = [matRingA, matRingB, matRingC];

    const bottleCols = Math.max(4, Math.min(6, Math.round(tableW / (0.48 * S))));
    const stepBaseY = deckTopY + tableBaseH - 0.02 * S;
    const rowStepD = (tableD - 0.14 * S) / L.bottleRows;
    const colSpanX = tableW - 0.38 * S;

    for (let r = 0; r < L.bottleRows; r++) {
        const tierH = (0.06 + r * 0.065) * S;
        const rowZ = (tableCenterZ + tableD * 0.5 - 0.08 * S) - (r + 0.5) * rowStepD;
        const riser = makeMesh(`bottle_riser_row_${r + 1}`, makeRoundedBox(tableW - 0.08 * S, tierH, rowStepD - 0.02 * S, 0.02 * S, 1, 2.5), r % 2 === 0 ? matCream : matPrimary);
        riser.position.set(0, stepBaseY + tierH * 0.5, rowZ);
        animGroup.add(riser);

        const bottleY = stepBaseY + tierH - 0.008 * S;
        for (let c = 0; c < bottleCols; c++) {
            const bx = -colSpanX * 0.5 + (c / Math.max(1, bottleCols - 1)) * colSpanX;
            const bMat = bottleMats[(r + c) % bottleMats.length];
            const bottle = makeMesh(`target_bottle_${r + 1}_${c + 1}`, bottleGeo, bMat);
            bottle.position.set(bx, bottleY, rowZ);
            animGroup.add(bottle);

            // Landed toss rings hooked around select bottles
            if ((r === 0 && c === 1) || (r === 1 && c === bottleCols - 2) || (r === L.bottleRows - 1 && c === Math.floor(bottleCols / 2))) {
                const landedRing = makeMesh(`landed_ring_${r + 1}_${c + 1}`, ringGeo, ringMats[(r + c) % ringMats.length]);
                landedRing.position.set(bx, bottleY + 0.24 * S, rowZ);
                landedRing.rotation.set(Math.PI * 0.5 + (rand() - 0.5) * 0.22, (rand() - 0.5) * 0.3, 0);
                animGroup.add(landedRing);
            }
        }
    }
    bottleGeo.dispose();

    // Stacks of ready-to-throw rings resting on the front counter top
    const counterTopY = deckTopY + L.counterH + 0.075 * S;
    for (let stackIdx = 0; stackIdx < 2; stackIdx++) {
        const sx = stackIdx === 0 ? -L.boothW * 0.32 : L.boothW * 0.30;
        const sz = boothFrontZ - L.counterD * 0.45 + 0.04 * S;
        for (let ri = 0; ri < 3; ri++) {
            const tr = makeMesh(`counter_ring_${stackIdx + 1}_${ri + 1}`, ringGeo, ringMats[(stackIdx + ri) % ringMats.length]);
            tr.position.set(sx + (rand() - 0.5) * 0.03 * S, counterTopY + 0.022 * S + ri * 0.042 * S, sz + (rand() - 0.5) * 0.03 * S);
            tr.rotation.set(Math.PI * 0.5, 0, rand() * Math.PI);
            animGroup.add(tr);
        }
    }
    ringGeo.dispose();

    // ---- 6. Interior Back Prize Shelf & Asymmetric Carnival Props ----
    const shelfY = deckTopY + 1.66 * S;
    const shelfZ = boothBackZ + 0.34 * S;
    const prizeShelf = markNamedPart(makeMesh('stall_prize_shelf', makeRoundedBox(L.boothW - 0.46 * S, 0.07 * S, 0.36 * S, 0.02 * S, 1, 2.5), matWood));
    prizeShelf.position.set(0, shelfY, shelfZ);
    animGroup.add(prizeShelf);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`shelf_bracket_${sgn > 0 ? 'l' : 'r'}`, [sgn * (L.boothW * 0.34), shelfY - 0.24 * S, boothBackZ + 0.16 * S], [sgn * (L.boothW * 0.34), shelfY - 0.02 * S, shelfZ + 0.10 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }

    // Front-left asymmetric ticket/ring sign box clamped strictly inside plinth bounds
    const signBoxX = Math.min(L.plinthW * 0.5 - 0.34 * S, L.boothW * 0.5 + 0.22 * S);
    const signBoxZ = Math.min(L.plinthD * 0.5 - 0.36 * S, boothFrontZ + 0.12 * S);
    const ticketStand = markNamedPart(makeMesh('side_ticket_stand', makeRoundedBox(0.42 * S, 0.78 * S, 0.34 * S, 0.03 * S, 2, 2.45), matDarkWood));
    ticketStand.position.set(signBoxX, deckTopY + 0.38 * S, signBoxZ);
    animGroup.add(ticketStand);
    mountSurfaceDecal('ticket_stand_plaque', ticketStand, ticketDecalMat, [0.34 * S, 0.26 * S], { face: '+z', offsetUV: [0, 0.14 * S], surfaceOffset: 0.008 * S, parent: animGroup });

    if (L.hasPrizeAndBalloons) {
        const shelfTopY = shelfY + 0.03 * S;
        // Center golden trophy cup on prize shelf
        const trophyGeo = makeLatheProfile([
            [0, 0], [0.10 * S, 0], [0.09 * S, 0.04 * S], [0.035 * S, 0.07 * S],
            [0.035 * S, 0.14 * S], [0.11 * S, 0.22 * S], [0.12 * S, 0.34 * S],
            [0.09 * S, 0.34 * S], [0.07 * S, 0.22 * S], [0, 0.20 * S]
        ], 12);
        const trophy = markNamedPart(makeMesh('prize_golden_trophy', trophyGeo, matBrass));
        trophy.position.set(0, shelfTopY, shelfZ);
        animGroup.add(trophy);
        trophyGeo.dispose();

        // Two cute vinyl plush bears flanking the trophy
        const bearBodyGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 1.15, scaleZ: 0.92 });
        const bearHeadGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.05, scaleY: 0.98, scaleZ: 0.96 });
        const bearEarGeo = new THREE.SphereGeometry(0.038 * S, 8, 6);
        for (const sgn of [-1, 1]) {
            const bx = sgn * Math.min(0.86 * S, L.boothW * 0.26);
            const bBody = makeMesh(`prize_plush_body_${sgn > 0 ? 'l' : 'r'}`, bearBodyGeo, matPlush);
            bBody.position.set(bx, shelfTopY + 0.14 * S, shelfZ);
            const bHead = makeMesh(`prize_plush_head_${sgn > 0 ? 'l' : 'r'}`, bearHeadGeo, matPlush);
            bHead.position.set(bx, shelfTopY + 0.34 * S, shelfZ + 0.01 * S);
            const earL = makeMesh(`prize_plush_ear_l_${sgn > 0 ? 'l' : 'r'}`, bearEarGeo, matPlush);
            earL.position.set(bx + 0.075 * S, shelfTopY + 0.43 * S, shelfZ);
            const earR = makeMesh(`prize_plush_ear_r_${sgn > 0 ? 'l' : 'r'}`, bearEarGeo, matPlush);
            earR.position.set(bx - 0.075 * S, shelfTopY + 0.43 * S, shelfZ);
            animGroup.add(bBody, bHead, earL, earR);
        }
        bearBodyGeo.dispose();
        bearHeadGeo.dispose();
        bearEarGeo.dispose();

        // Hero asymmetric carnival balloon cluster on front-right (-X) plinth corner
        const balBaseX = -Math.min(L.plinthW * 0.5 - 0.34 * S, L.boothW * 0.5 + 0.22 * S);
        const balBaseZ = Math.min(L.plinthD * 0.5 - 0.36 * S, boothFrontZ + 0.14 * S);
        const balWeight = markNamedPart(makeMesh('balloon_weight_base', makeLatheProfile([
            [0, 0], [0.15 * S, 0], [0.13 * S, 0.08 * S], [0.07 * S, 0.16 * S], [0, 0.18 * S]
        ], 10), matBrass));
        balWeight.position.set(balBaseX, deckTopY - 0.01 * S, balBaseZ);
        animGroup.add(balWeight);

        const balloonGeo = makeLatheProfile([
            [0, 0], [0.025 * S, 0.015 * S], [L.rBalloon * 0.42, 0.08 * S],
            [L.rBalloon * 0.96, 0.20 * S], [L.rBalloon, 0.30 * S],
            [L.rBalloon * 0.72, 0.40 * S], [0, 0.44 * S]
        ], 12);
        const balDefs = [
            { dx: 0.0, dy: 1.56 * S, dz: 0.0, mat: matBalloonA, rx: 0.08, rz: -0.06 },
            { dx: -0.18 * S, dy: 1.38 * S, dz: 0.08 * S, mat: matBalloonB, rx: -0.06, rz: 0.12 },
            { dx: 0.16 * S, dy: 1.34 * S, dz: -0.07 * S, mat: matBalloonC, rx: 0.05, rz: -0.14 },
            { dx: -0.04 * S, dy: 1.18 * S, dz: 0.15 * S, mat: matBalloonA, rx: 0.12, rz: 0.04 }
        ];
        balDefs.forEach((bd, idx) => {
            const bx = balBaseX + bd.dx;
            const by = deckTopY + bd.dy;
            const bz = balBaseZ + bd.dz;
            makeStrutBetween(`balloon_string_${idx + 1}`, [balBaseX, deckTopY + 0.14 * S, balBaseZ], [bx, by + 0.02 * S, bz], 0.008 * S, matCream, { parent: animGroup, embed: 0.015 * S });
            const bm = makeMesh(`carnival_balloon_${idx + 1}`, balloonGeo, bd.mat);
            bm.position.set(bx, by, bz);
            bm.rotation.set(bd.rx, 0, bd.rz);
            animGroup.add(bm);
        });
        balloonGeo.dispose();
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, deckTopY, L.plinthD * 0.5 - 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.18 * S, L.boothCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, counterTopY, boothFrontZ - L.counterD * 0.45 + 0.04 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinthMesh, deckMesh, counterBody, backWall], { name: 'col_stall_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_stall_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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