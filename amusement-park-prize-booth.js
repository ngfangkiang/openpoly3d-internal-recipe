// Asset: amusement_park_prize_booth | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Carnival Prize Booth with Striped Flared Roof, Recessed Prize Shelves, Marquee Sign & Balloon Post.

export const meta = {
    id: 'amusement_park_prize_booth',
    name: 'Amusement Park Prize Booth',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'booth', 'amusement_park', 'carnival', 'prize', 'kiosk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carnival_crimson', options: ['carnival_crimson', 'boardwalk_azure', 'mint_carousel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 3.8, min: 3.2, max: 4.4, step: 0.3 },
        hasMarqueeAndBalloonPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carnival Crimson Booth', values: { colorway: 'carnival_crimson', accentColor: '', footprintWidth: 3.8, hasMarqueeAndBalloonPost: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mini Stall', values: { colorway: 'carnival_crimson', accentColor: '', footprintWidth: 3.2, hasMarqueeAndBalloonPost: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Boardwalk Pavilion', values: { colorway: 'boardwalk_azure', accentColor: '', footprintWidth: 4.4, hasMarqueeAndBalloonPost: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Twilight Marquee Glow', values: { colorway: 'mint_carousel', accentColor: '#FF9E2C', footprintWidth: 3.8, hasMarqueeAndBalloonPost: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Open-Roof Kiosk', values: { colorway: 'boardwalk_azure', accentColor: '#FF3B6B', footprintWidth: 4.1, hasMarqueeAndBalloonPost: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carnival_ticket_kiosk', 'amusement_ring_toss_stand', 'popcorn_cotton_candy_cart', 'carousel_lamp_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carnival_crimson', 'boardwalk_azure', 'mint_carousel'], 'carnival_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.2, 4.4, 3.8);
    const hasMarqueeAndBalloonPost = options.hasMarqueeAndBalloonPost !== undefined ? Boolean(options.hasMarqueeAndBalloonPost) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasMarqueeAndBalloonPost, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carnival_crimson: { primary: '#C93B4B', cream: '#FFF4E0', wood: '#9C6B3F', stone: '#7C8490', accent: '#2F6FD6', plush: '#E8A87C', balloonA: '#FF3B6B', balloonB: '#2F6FD6', balloonC: '#FFBE42', glow: '#FF9E2C' },
        boardwalk_azure: { primary: '#2F6FD6', cream: '#FFF6E8', wood: '#8B5E38', stone: '#75808C', accent: '#C93B4B', plush: '#F2B880', balloonA: '#00C2E0', balloonB: '#FF5A79', balloonC: '#FFD166', glow: '#FFB347' },
        mint_carousel: { primary: '#3B9C7A', cream: '#FFF7EC', wood: '#966842', stone: '#7D8682', accent: '#E66A86', plush: '#F4C6A8', balloonA: '#FF6B8B', balloonB: '#FFD166', balloonC: '#5CC8FF', glow: '#FFAE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.carnival_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.14) * S,
        plinthH: 0.22 * S,
        plinthD: 4.10 * S,
        wallW: footprintWidth * S,
        wallD: 2.60 * S,
        counterH: 1.06 * S,
        counterThick: 0.13 * S,
        upperH: 1.48 * S,
        totalWallH: 2.54 * S,
        wallBaseY: 0.20 * S,
        counterTopY: 1.26 * S,
        roofW: (footprintWidth + 0.86) * S,
        roofD: 3.55 * S,
        pitchH: 1.38 * S,
        roofThick: 0.15 * S,
        roofSag: 0.11 * S,
        roofBaseY: 2.68 * S,
        marqueeW: Math.min(footprintWidth * 0.72, 2.75) * S,
        marqueeH: 0.64 * S,
        postSize: 0.20 * S,
        backWallThick: 0.20 * S,
        sideWallThick: 0.18 * S,
        hasMarqueeAndBalloonPost
    });

    const matStone = makeMat('mat_booth_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matPrimary = makeMat('mat_booth_primary', 'primary_surface', { color: pal.primary, roughness: 0.72, metalness: 0.03 });
    const matCream = makeMat('mat_booth_cream', 'secondary_trim', { color: pal.cream, roughness: 0.66, metalness: 0.02 });
    const matWood = makeMat('mat_booth_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matRoof = makeMat('mat_booth_roof', 'cloth_accent', { color: pal.primary, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matRoofStripe = makeMat('mat_booth_roof_stripe', 'cloth_accent', { color: pal.cream, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matAccent = makeMat('mat_booth_accent', 'secondary_trim', { color: pal.accent, roughness: 0.52, metalness: 0.06 });
    const matBrass = makeMat('mat_booth_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_booth_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matPlush = makeMat('mat_booth_plush', 'cloth_accent', { color: pal.plush, roughness: 0.84, metalness: 0.01 });
    const matBalloonA = makeMat('mat_booth_balloon_a', 'primary_surface', { color: pal.balloonA, roughness: 0.14, metalness: 0.08 });
    const matBalloonB = makeMat('mat_booth_balloon_b', 'primary_surface', { color: pal.balloonB, roughness: 0.14, metalness: 0.08 });
    const matBalloonC = makeMat('mat_booth_balloon_c', 'primary_surface', { color: pal.balloonC, roughness: 0.14, metalness: 0.08 });
    const matGlow = makeMat('mat_booth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carnival_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_booth_primary) matByName.mat_booth_primary.color.set(p.primary);
        if (matByName.mat_booth_cream) matByName.mat_booth_cream.color.set(p.cream);
        if (matByName.mat_booth_wood) matByName.mat_booth_wood.color.set(p.wood);
        if (matByName.mat_booth_stone) matByName.mat_booth_stone.color.set(p.stone);
        if (matByName.mat_booth_roof) matByName.mat_booth_roof.color.set(p.primary);
        if (matByName.mat_booth_roof_stripe) matByName.mat_booth_roof_stripe.color.set(p.cream);
        if (matByName.mat_booth_accent) matByName.mat_booth_accent.color.set(p.accent);
        if (matByName.mat_booth_plush) matByName.mat_booth_plush.color.set(p.plush);
        if (matByName.mat_booth_balloon_a) matByName.mat_booth_balloon_a.color.set(p.balloonA);
        if (matByName.mat_booth_balloon_b) matByName.mat_booth_balloon_b.color.set(p.balloonB);
        if (matByName.mat_booth_balloon_c) matByName.mat_booth_balloon_c.color.set(p.balloonC);
        if (matByName.mat_booth_glow) {
            matByName.mat_booth_glow.color.set(g);
            setDayEmissive(matByName.mat_booth_glow, g, 0.26);
            setNightEmissive(matByName.mat_booth_glow, g, 1.55);
        }
    });

    // 1. Plinth & Boardwalk Steps
    const plinth = markNamedPart(makeMesh('booth_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const frontStep = makeMesh('booth_front_step', makeRoundedBox(L.wallW * 0.72, 0.10 * S, 0.44 * S, 0.025 * S, 2, 2.45), matWood);
    frontStep.position.set(0, L.plinthH + 0.04 * S, L.wallD * 0.5 + 0.30 * S);
    animGroup.add(frontStep);

    const rearStep = makeMesh('booth_rear_step', makeRoundedBox(1.16 * S, 0.10 * S, 0.36 * S, 0.025 * S, 2, 2.45), matStone);
    rearStep.position.set(0, L.plinthH + 0.04 * S, -(L.wallD * 0.5 + 0.24 * S));
    animGroup.add(rearStep);

    // 2. Lower Booth Counter Base & Wainscot Panels
    const counterBase = markNamedPart(makeMesh('booth_counter_base', makeRoundedBox(L.wallW, L.counterH, L.wallD, 0.05 * S, 2, 2.45, 0.96), matPrimary));
    counterBase.position.set(0, L.wallBaseY + L.counterH * 0.5, 0);
    animGroup.add(counterBase);

    const baseSkirt = makeMesh('booth_base_skirt', makeRoundedBox(L.wallW + 0.10 * S, 0.22 * S, L.wallD + 0.10 * S, 0.04 * S, 2, 2.5), matCream);
    baseSkirt.position.set(0, L.wallBaseY + 0.11 * S, 0);
    animGroup.add(baseSkirt);

    const frontPanelCount = 3;
    const frontPanelW = (L.wallW - 0.56 * S) / frontPanelCount - 0.08 * S;
    const frontPanelGeo = makeRecessedPanel(frontPanelW, 0.64 * S, 0.08 * S, 0.06 * S, 0.04 * S, 0.014 * S);
    for (let i = 0; i < frontPanelCount; i++) {
        const px = (-1 + i) * (frontPanelW + 0.10 * S);
        const fp = makeMesh(`booth_front_wainscot_${i + 1}`, frontPanelGeo, matCream);
        fp.position.set(px, L.wallBaseY + 0.60 * S, L.wallD * 0.5 + 0.018 * S);
        animGroup.add(fp);
    }
    frontPanelGeo.dispose();

    const frontPlaque = markNamedPart(makeMesh('booth_front_plaque', makeRoundedBox(frontPanelW * 0.88, 0.44 * S, 0.05 * S, 0.014 * S, 2, 2.5), matAccent));
    frontPlaque.position.set(0, L.wallBaseY + 0.60 * S, L.wallD * 0.5 + 0.052 * S);
    animGroup.add(frontPlaque);

    const frontBannerMat = makeCanvasDecal('mat_booth_front_banner', (ctx, w, h) => {
        ctx.fillStyle = pal.accent;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FFD166';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#FFF7E8';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WIN BIG!', w * 0.5, h * 0.40, w - 72);
        ctx.fillStyle = '#FFD166';
        ctx.font = 'bold 38px sans-serif';
        ctx.fillText('★ 3 RINGS · 1 TICKET ★', w * 0.5, h * 0.72, w - 72);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.08, transparent: false });
    mountSurfaceDecal('booth_front_banner_decal', frontPlaque, frontBannerMat, [frontPanelW * 0.80, 0.36 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    // 3. Serving Countertop Ledge
    const counterTop = markNamedPart(makeMesh('booth_countertop', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.26 * S, L.counterThick, L.wallD + 0.36 * S, 0.035 * S, 2, 2.45)), matWood));
    counterTop.position.set(0, L.counterTopY, 0.06 * S);
    animGroup.add(counterTop);

    // 4. Corner Columns, Tapered Side Walls, Back Wall & Rear Service Door (Back-3/4 Polish)
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, L.totalWallH + 0.04 * S, L.postSize, 0.03 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const col = makeMesh(`booth_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matCream);
            col.position.set(sx * (L.wallW * 0.5 - 0.05 * S), L.wallBaseY + L.totalWallH * 0.5, sz * (L.wallD * 0.5 - 0.05 * S));
            animGroup.add(col);
        }
    }
    postGeo.dispose();

    const backWall = markNamedPart(makeMesh('booth_back_wall', makeRoundedBox(L.wallW - 0.12 * S, L.upperH + 0.08 * S, L.backWallThick, 0.04 * S, 2, 2.45), matPrimary));
    backWall.position.set(0, L.counterTopY + L.upperH * 0.5, -(L.wallD * 0.5 - L.backWallThick * 0.5));
    animGroup.add(backWall);

    const sideWallGeo = makeRoundedBox(L.sideWallThick, L.upperH + 0.08 * S, L.wallD * 0.54, 0.035 * S, 2, 2.45);
    for (const sx of [-1, 1]) {
        const sw = makeMesh(`booth_side_wall_${sx > 0 ? 'l' : 'r'}`, sideWallGeo, matPrimary);
        sw.position.set(sx * (L.wallW * 0.5 - L.sideWallThick * 0.5), L.counterTopY + L.upperH * 0.5, -L.wallD * 0.21);
        animGroup.add(sw);
    }
    sideWallGeo.dispose();

    const frontHeader = makeMesh('booth_front_header', makeRoundedBox(L.wallW + 0.06 * S, 0.24 * S, 0.22 * S, 0.03 * S, 2, 2.5), matCream);
    frontHeader.position.set(0, L.roofBaseY - 0.12 * S, L.wallD * 0.5 - 0.05 * S);
    animGroup.add(frontHeader);

    const rearDoor = markNamedPart(makeMesh('booth_rear_door', makeRecessedPanel(0.92 * S, 1.82 * S, 0.14 * S, 0.08 * S, 0.09 * S, 0.018 * S), matWood));
    rearDoor.position.set(0, L.wallBaseY + 0.91 * S, -(L.wallD * 0.5 + 0.03 * S));
    rearDoor.rotation.y = Math.PI;
    animGroup.add(rearDoor);

    const rearHandle = makeMesh('booth_rear_handle', makeRoundedBox(0.05 * S, 0.16 * S, 0.08 * S, 0.012 * S, 1, 2.5), matBrass);
    rearHandle.position.set(-0.28 * S, L.wallBaseY + 0.96 * S, -(L.wallD * 0.5 + 0.09 * S));
    animGroup.add(rearHandle);

    const utilBox = makeMesh('booth_rear_utility_box', makeRoundedBox(0.42 * S, 0.52 * S, 0.18 * S, 0.025 * S, 2, 2.5), matIron);
    utilBox.position.set(L.wallW * 0.30, L.wallBaseY + 1.24 * S, -(L.wallD * 0.5 + 0.07 * S));
    animGroup.add(utilBox);
    makeStrutBetween('booth_rear_conduit', [L.wallW * 0.30, L.wallBaseY + 0.18 * S, -(L.wallD * 0.5 + 0.05 * S)], [L.wallW * 0.30, L.wallBaseY + 1.04 * S, -(L.wallD * 0.5 + 0.05 * S)], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    const rearLanternX = -L.wallW * 0.28;
    const rearLanternY = L.wallBaseY + 1.86 * S;
    makeStrutBetween('booth_rear_lantern_arm', [rearLanternX, rearLanternY + 0.14 * S, -(L.wallD * 0.5 - 0.02 * S)], [rearLanternX, rearLanternY + 0.14 * S, -(L.wallD * 0.5 + 0.24 * S)], 0.022 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    const rearLanternCap = makeMesh('booth_rear_lantern_cap', makeLatheProfile([[0, 0], [0.12 * S, 0], [0.06 * S, 0.09 * S], [0, 0.11 * S]], 10), matBrass);
    rearLanternCap.position.set(rearLanternX, rearLanternY + 0.05 * S, -(L.wallD * 0.5 + 0.22 * S));
    const rearLanternGlobe = makeMesh('booth_rear_lantern_glow', makeLatheProfile([[0, 0], [0.07 * S, 0.02 * S], [0.09 * S, 0.10 * S], [0.06 * S, 0.17 * S], [0, 0.18 * S]], 10), matGlow, false);
    rearLanternGlobe.position.set(rearLanternX, rearLanternY - 0.11 * S, -(L.wallD * 0.5 + 0.22 * S));
    animGroup.add(rearLanternCap, rearLanternGlobe);

    // 5. Interior Prize Display Shelves & Chunky Vinyl Chibi Prizes
    const shelfZ = -(L.wallD * 0.5 - L.backWallThick - 0.20 * S);
    const shelfW = L.wallW - 0.64 * S;
    const shelfGeo = makeRoundedBox(shelfW, 0.07 * S, 0.36 * S, 0.018 * S, 2, 2.5);
    const shelfY1 = L.counterTopY + 0.42 * S;
    const shelfY2 = L.counterTopY + 0.94 * S;
    for (const [idx, sy] of [[1, shelfY1], [2, shelfY2]]) {
        const sh = markNamedPart(makeMesh(`booth_prize_shelf_${idx}`, shelfGeo, matWood));
        sh.position.set(0, sy, shelfZ);
        animGroup.add(sh);
        for (const sx of [-1, 1]) {
            makeStrutBetween(`shelf_bracket_${idx}_${sx > 0 ? 'l' : 'r'}`, [sx * shelfW * 0.38, sy - 0.18 * S, -(L.wallD * 0.5 - L.backWallThick + 0.02 * S)], [sx * shelfW * 0.38, sy - 0.02 * S, shelfZ + 0.10 * S], 0.022 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        }
    }
    shelfGeo.dispose();

    // Top Shelf Prizes: Golden Trophy + Vinyl Plush Bear + Star Cushion
    const trophyGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.09 * S, 0.04 * S], [0.035 * S, 0.08 * S],
        [0.035 * S, 0.15 * S], [0.12 * S, 0.22 * S], [0.14 * S, 0.34 * S],
        [0.10 * S, 0.35 * S], [0, 0.32 * S]
    ], 14);
    const trophy = markNamedPart(makeMesh('prize_golden_trophy', trophyGeo, matBrass));
    trophy.position.set(0, shelfY2 + 0.025 * S, shelfZ);
    animGroup.add(trophy);

    const bearX = -shelfW * 0.30;
    const bearY = shelfY2 + 0.025 * S;
    const bearBody = makeMesh('prize_plush_bear_body', makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 1.12, scaleZ: 0.92 }), matPlush);
    bearBody.position.set(bearX, bearY + 0.13 * S, shelfZ);
    const bearHead = makeMesh('prize_plush_bear_head', makeSmoothBlob(0.12 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.08, scaleY: 0.98, scaleZ: 1.0 }), matPlush);
    bearHead.position.set(bearX, bearY + 0.32 * S, shelfZ + 0.01 * S);
    const earGeo = makeSmoothBlob(0.045 * S, { wSeg: 8, hSeg: 6, amp: 0.02 });
    for (const sx of [-1, 1]) {
        const ear = makeMesh(`prize_plush_bear_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matPlush);
        ear.position.set(bearX + sx * 0.095 * S, bearY + 0.41 * S, shelfZ + 0.01 * S);
        animGroup.add(ear);
    }
    earGeo.dispose();
    animGroup.add(bearBody, bearHead);

    const starPts = [];
    for (let k = 0; k < 10; k++) {
        const ang = (k / 10) * Math.PI * 2 + Math.PI * 0.5;
        const rStar = k % 2 === 0 ? 0.17 * S : 0.08 * S;
        starPts.push([Math.cos(ang) * rStar, Math.sin(ang) * rStar]);
    }
    const starPrize = makeMesh('prize_star_cushion', makeBeveledExtrude(starPts, 0.09 * S, 0.02 * S, { cornerRadius: 0.015 * S }), matBalloonC);
    starPrize.position.set(shelfW * 0.30, shelfY2 + 0.18 * S, shelfZ);
    animGroup.add(starPrize);

    // Lower Shelf Prizes: Gift Boxes + Giant Lollipop + Vinyl Orb
    const gift1 = makeMesh('prize_gift_box_1', makeRoundedBox(0.28 * S, 0.24 * S, 0.24 * S, 0.025 * S, 2, 2.5), matAccent);
    gift1.position.set(-shelfW * 0.28, shelfY1 + 0.14 * S, shelfZ);
    const giftRibbon = makeMesh('prize_gift_ribbon', makeRoundedBox(0.30 * S, 0.05 * S, 0.26 * S, 0.01 * S, 1, 2.5), matBrass);
    giftRibbon.position.set(-shelfW * 0.28, shelfY1 + 0.14 * S, shelfZ);
    const gift2 = makeMesh('prize_gift_box_2', makeRoundedBox(0.22 * S, 0.20 * S, 0.22 * S, 0.02 * S, 2, 2.5), matBalloonB);
    gift2.position.set(shelfW * 0.02, shelfY1 + 0.12 * S, shelfZ);
    gift2.rotation.y = 0.22;
    const lolliBase = makeMesh('prize_lollipop_stand', makeLatheProfile([[0, 0], [0.08 * S, 0], [0.06 * S, 0.05 * S], [0, 0.05 * S]], 10), matCream);
    lolliBase.position.set(shelfW * 0.30, shelfY1 + 0.025 * S, shelfZ);
    makeStrutBetween('prize_lollipop_stick', [shelfW * 0.30, shelfY1 + 0.06 * S, shelfZ], [shelfW * 0.30, shelfY1 + 0.28 * S, shelfZ], 0.016 * S, matCream, { parent: animGroup, embed: 0.02 * S });
    const lolliHead = makeMesh('prize_lollipop_head', makeLatheProfile([[0, 0], [0.12 * S, 0.02 * S], [0.12 * S, 0.06 * S], [0, 0.08 * S]], 14), matBalloonA);
    lolliHead.position.set(shelfW * 0.30, shelfY1 + 0.30 * S, shelfZ - 0.04 * S);
    lolliHead.rotation.x = Math.PI * 0.5;
    animGroup.add(gift1, giftRibbon, gift2, lolliBase, lolliHead);

    // Countertop Carnival Game Props: Target Can Pyramid + Brass Bell
    const canGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.058 * S, 0.13 * S], [0.052 * S, 0.14 * S], [0, 0.14 * S]], 10);
    const canBaseX = -L.wallW * 0.24;
    const canBaseZ = L.wallD * 0.5 - 0.04 * S;
    const canBaseY = L.counterTopY + L.counterThick * 0.5 - 0.005 * S;
    for (const [ci, dx, dy] of [[1, -0.065 * S, 0], [2, 0.065 * S, 0], [3, 0, 0.138 * S]]) {
        const can = makeMesh(`counter_target_can_${ci}`, canGeo, ci === 3 ? matAccent : matCream);
        can.position.set(canBaseX + dx, canBaseY + dy, canBaseZ);
        animGroup.add(can);
    }
    canGeo.dispose();

    const bellGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.075 * S, 0.05 * S], [0.04 * S, 0.09 * S], [0.02 * S, 0.11 * S], [0, 0.115 * S]], 12);
    const serviceBell = makeMesh('counter_service_bell', bellGeo, matBrass);
    serviceBell.position.set(L.wallW * 0.26, canBaseY, canBaseZ + 0.04 * S);
    animGroup.add(serviceBell);

    // 6. Chunky Flared Carnival Roof, Gables, Striped Ribs & Scalloped Front Awning
    const roofMesh = markNamedPart(makeMesh('booth_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sx of [-1, 1]) {
        const gMesh = makeMesh(`booth_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matCream);
        gMesh.position.set(sx * (L.wallW * 0.5 - 0.10 * S), L.roofBaseY, 0);
        animGroup.add(gMesh);
    }
    gableGeo.dispose();

    // Alternating Cream Carnival Roof Stripe Ribs (Top-Down Readability)
    const stripeCount = 5;
    for (let si = 0; si < stripeCount; si++) {
        const sx = -L.roofW * 0.38 + (si / (stripeCount - 1)) * (L.roofW * 0.76);
        const ribPts = [];
        for (let k = 0; k <= 8; k++) {
            const rz = -L.roofD * 0.48 + (k / 8) * (L.roofD * 0.96);
            const ry = L.roofBaseY + evalFlaredRoofY(sx, rz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.5 + 0.022 * S;
            ribPts.push([sx, ry, rz]);
        }
        const ribGeo = makeTaperedTube(ribPts, 0.14 * S, 12, 6, { profile: 'd_trim', aspect: 0.32, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`booth_roof_stripe_${si + 1}`, ribGeo, matRoofStripe));
    }

    const ridgeBeam = makeMesh('booth_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.14 * S, 0.18 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matBrass);
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.07 * S, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([[0, 0], [0.09 * S, 0.04 * S], [0.06 * S, 0.14 * S], [0.08 * S, 0.22 * S], [0, 0.30 * S]], 10);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`booth_ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sx * (L.roofW * 0.5 + 0.04 * S), L.roofBaseY + L.pitchH + 0.14 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    // Front Scalloped Carnival Valance + Warm Under-Eave Bulbs
    const valanceCount = Math.max(6, Math.round(footprintWidth * 2));
    const tabW = (L.roofW - 0.12 * S) / valanceCount;
    const tabGeo = makeRoundedBox(tabW * 0.92, 0.26 * S, 0.08 * S, 0.03 * S, 2, 2.4);
    const valanceZ = L.roofD * 0.5 - 0.06 * S;
    const valanceY = L.roofBaseY - 0.14 * S;
    for (let vi = 0; vi < valanceCount; vi++) {
        const vx = -L.roofW * 0.5 + 0.06 * S + (vi + 0.5) * tabW;
        const tab = makeMesh(`booth_valance_tab_${vi + 1}`, tabGeo, vi % 2 === 0 ? matRoof : matRoofStripe);
        tab.position.set(vx, valanceY, valanceZ);
        animGroup.add(tab);
    }
    tabGeo.dispose();

    const bulbGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.01 });
    const eaveBulbCount = 5;
    for (let bi = 0; bi < eaveBulbCount; bi++) {
        const bx = -L.wallW * 0.40 + (bi / (eaveBulbCount - 1)) * (L.wallW * 0.80);
        const bulb = makeMesh(`booth_eave_bulb_${bi + 1}`, bulbGeo, matGlow, false);
        bulb.position.set(bx, L.roofBaseY - 0.16 * S, L.wallD * 0.5 + 0.09 * S);
        animGroup.add(bulb);
    }

    // Left-Side Hanging Ticket Sign (Asymmetric Accent Always Active)
    const signX = -(L.wallW * 0.5 + 0.28 * S);
    const signZ = L.wallD * 0.26;
    const bracketY = L.roofBaseY - 0.26 * S;
    makeStrutBetween('booth_ticket_bracket', [-(L.wallW * 0.5 - 0.04 * S), bracketY, signZ], [signX - 0.24 * S, bracketY, signZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    const ticketBoard = markNamedPart(makeMesh('booth_ticket_sign', makeRoundedBox(0.56 * S, 0.36 * S, 0.08 * S, 0.02 * S, 2, 2.5), matCream));
    ticketBoard.position.set(signX, bracketY - 0.34 * S, signZ);
    animGroup.add(ticketBoard);
    for (const dx of [-0.16 * S, 0.16 * S]) {
        makeStrutBetween(`booth_ticket_chain_${dx > 0 ? 'l' : 'r'}`, [signX + dx, bracketY, signZ], [signX + dx, bracketY - 0.18 * S, signZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    }
    const ticketMat = makeCanvasDecal('mat_booth_ticket_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 14;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.primary;
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TICKETS', w * 0.5, h * 0.52, w - 56);
    }, { width: 256, height: 160, roughness: 0.40, metalness: 0.05, transparent: false });
    mountSurfaceDecal('booth_ticket_sign_decal', ticketBoard, ticketMat, [0.46 * S, 0.28 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    // 7. Structure Knob: Top Carnival Marquee Sign + Right-Side Balloon Post
    let roofMountY = L.roofBaseY + L.pitchH + 0.18 * S;
    if (L.hasMarqueeAndBalloonPost) {
        const marqueeBaseY = L.roofBaseY + L.pitchH + 0.14 * S;
        const marqueeCenterY = marqueeBaseY + L.marqueeH * 0.5 + 0.12 * S;
        const marqueeZ = 0.26 * S;

        for (const sx of [-1, 1]) {
            const px = sx * L.marqueeW * 0.34;
            makeStrutBetween(`marquee_post_${sx > 0 ? 'l' : 'r'}`, [px, L.roofBaseY + L.pitchH - 0.18 * S, marqueeZ], [px, marqueeBaseY + 0.18 * S, marqueeZ], 0.042 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
        }

        const marqueeFrame = markNamedPart(makeMesh('booth_marquee_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeW, L.marqueeH, 0.18 * S, 0.05 * S, 2, 2.45)), matAccent));
        marqueeFrame.position.set(0, marqueeCenterY, marqueeZ);
        animGroup.add(marqueeFrame);

        const marqueeDecalMat = makeCanvasDecal('mat_booth_marquee_decal', (ctx, w, h) => {
            ctx.fillStyle = pal.cream;
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = pal.primary;
            ctx.lineWidth = 18;
            ctx.strokeRect(18, 18, w - 36, h - 36);
            ctx.fillStyle = pal.primary;
            ctx.font = 'bold 116px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('★ PRIZES ★', w * 0.5, h * 0.53, w - 80);
        }, { width: 512, height: 192, roughness: 0.32, metalness: 0.08, transparent: false });
        mountSurfaceDecal('booth_marquee_text', marqueeFrame, marqueeDecalMat, [L.marqueeW * 0.86, L.marqueeH * 0.72], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

        const marqueeBulbs = 6;
        for (let mi = 0; mi < marqueeBulbs; mi++) {
            const mx = -L.marqueeW * 0.42 + (mi / (marqueeBulbs - 1)) * (L.marqueeW * 0.84);
            const mbTop = makeMesh(`marquee_bulb_top_${mi + 1}`, bulbGeo, matGlow, false);
            mbTop.position.set(mx, marqueeCenterY + L.marqueeH * 0.48, marqueeZ + 0.08 * S);
            animGroup.add(mbTop);
        }

        const topStar = markNamedPart(makeMesh('booth_marquee_star', makeBeveledExtrude(starPts, 0.10 * S, 0.02 * S, { cornerRadius: 0.015 * S }), matBrass));
        topStar.position.set(0, marqueeCenterY + L.marqueeH * 0.5 + 0.14 * S, marqueeZ);
        animGroup.add(topStar);
        roofMountY = marqueeCenterY + L.marqueeH * 0.5 + 0.32 * S;

        // Asymmetric Right-Side Balloon Post (Clamped Inside Plinth Footprint)
        const postX = L.wallW * 0.5 + 0.30 * S;
        const postZ = L.wallD * 0.34;
        const postBase = makeMesh('balloon_post_base', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.13 * S, 0.08 * S], [0.06 * S, 0.14 * S], [0, 0.14 * S]], 12), matBrass);
        postBase.position.set(postX, L.plinthH - 0.01 * S, postZ);
        animGroup.add(postBase);
        const postTopY = L.plinthH + 1.56 * S;
        makeStrutBetween('balloon_post_shaft', [postX, L.plinthH + 0.08 * S, postZ], [postX, postTopY, postZ], 0.032 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const balloonGeo = makeSmoothBlob(0.22 * S, { wSeg: 12, hSeg: 10, amp: 0.025, scaleX: 0.94, scaleY: 1.18, scaleZ: 0.94 });
        const balloonSpecs = [
            { name: 'balloon_red', dx: -0.14 * S, dy: 0.56 * S, dz: 0.08 * S, mat: matBalloonA },
            { name: 'balloon_blue', dx: 0.15 * S, dy: 0.68 * S, dz: -0.06 * S, mat: matBalloonB },
            { name: 'balloon_gold', dx: 0.02 * S, dy: 0.84 * S, dz: 0.05 * S, mat: matBalloonC }
        ];
        for (const bs of balloonSpecs) {
            const bx = postX + bs.dx;
            const by = postTopY + bs.dy;
            const bz = postZ + bs.dz;
            makeStrutBetween(`${bs.name}_string`, [postX, postTopY - 0.02 * S, postZ], [bx, by - 0.22 * S, bz], 0.009 * S, matCream, { parent: animGroup, embed: 0.02 * S });
            const bMesh = markNamedPart(makeMesh(bs.name, balloonGeo, bs.mat));
            bMesh.position.set(bx, by, bz);
            animGroup.add(bMesh);
        }
        balloonGeo.dispose();
    }
    bulbGeo.dispose();

    // 8. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.wallD * 0.5 + 0.56 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, L.counterTopY + L.counterThick * 0.5, L.wallD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinth, counterBase, counterTop, backWall], { name: 'col_booth_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([roofMesh, ridgeBeam], { name: 'col_booth_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}