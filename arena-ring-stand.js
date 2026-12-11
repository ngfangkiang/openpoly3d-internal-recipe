// Asset: arena_ring_stand | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Tiered stylized arena ring spectator stand with central aisle, rear steel truss, VIP corner box, and cantilevered floodlight canopy.
// Zero-Z-fighting stepped risers, 512px sponsor & scoreboard decals, skinned corner pennant, and modular snap sockets.

export const meta = {
    id: 'arena_ring_stand',
    name: 'Arena Ring Stand',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['arena', 'ring', 'stand', 'grandstand', 'bleacher', 'stage', 'tournament', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'champion_crimson', options: ['champion_crimson', 'cobalt_league', 'emerald_clash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        standWidth: { type: 'number', group: 'proportion', default: 5.2, min: 4.2, max: 6.2, step: 0.5 },
        tierCount: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasCanopyAndScoreboard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Champion Arena Stand',
            values: { colorway: 'champion_crimson', accentColor: '', standWidth: 5.2, tierCount: 4, hasCanopyAndScoreboard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Ringside Bleacher',
            values: { colorway: 'cobalt_league', accentColor: '', standWidth: 4.2, tierCount: 3, hasCanopyAndScoreboard: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Championship Tier',
            values: { colorway: 'champion_crimson', accentColor: '#FF9E2C', standWidth: 6.2, tierCount: 5, hasCanopyAndScoreboard: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Floodlit Main Event',
            values: { colorway: 'cobalt_league', accentColor: '#00E5FF', standWidth: 5.7, tierCount: 4, hasCanopyAndScoreboard: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Air 5-Tier Stand',
            values: { colorway: 'emerald_clash', accentColor: '#FF3B6B', standWidth: 5.2, tierCount: 5, hasCanopyAndScoreboard: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['boxing_arena_ring', 'arena_corner_turnbuckle', 'stadium_floodlight_tower', 'ringside_announcer_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, makeBonePivot, registerJoint, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addSocketArray, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['champion_crimson', 'cobalt_league', 'emerald_clash'], 'champion_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const standWidth = clamp(options.standWidth, 4.2, 6.2, 5.2);
    const tierCount = clampInt(options.tierCount, 3, 5, 4);
    const hasCanopyAndScoreboard = options.hasCanopyAndScoreboard !== undefined ? Boolean(options.hasCanopyAndScoreboard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, standWidth, tierCount, hasCanopyAndScoreboard, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        champion_crimson: { seat: '#C93B4B', trim: '#D4A24C', canopy: '#2D3748', concrete: '#7D8591', steel: '#3A414A', wood: '#9C6B3F', cloth: '#C93B4B', glow: '#FF9E2C' },
        cobalt_league: { seat: '#2F6FD6', trim: '#E5EEF8', canopy: '#24344D', concrete: '#77818F', steel: '#363F4C', wood: '#8E623C', cloth: '#2F6FD6', glow: '#00E5FF' },
        emerald_clash: { seat: '#2F8A57', trim: '#E6B84C', canopy: '#253B34', concrete: '#78827E', steel: '#37403E', wood: '#94663B', cloth: '#2F8A57', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.champion_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stepH = 0.44 * S;
    const stepD = 0.68 * S;
    const frontApronD = 0.72 * S;
    const rearDeckD = 0.58 * S;
    const totalDepth = frontApronD + tierCount * stepD + rearDeckD;

    const L = strictLayout({
        S,
        tierCount,
        hasCanopyAndScoreboard,
        standW: standWidth * S,
        plinthW: (standWidth + 0.56) * S,
        plinthH: 0.24 * S,
        plinthD: totalDepth + 0.44 * S,
        deckY: 0.22 * S,
        stepH,
        stepD,
        frontApronD,
        rearDeckD,
        totalDepth,
        frontZ: totalDepth * 0.5,
        rearZ: -totalDepth * 0.5,
        aisleW: 1.06 * S,
        wallThick: 0.20 * S,
        railH: 0.86 * S,
        topTierY: 0.22 * S + tierCount * stepH,
        canopyClearH: 1.95 * S,
        rPost: 0.042 * S,
        rMast: 0.115 * S,
        rTruss: 0.036 * S
    });

    const sm = roleProfile.smoothness || 2.4;
    const matConcrete = makeMat('mat_stand_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02 });
    const matSeat = makeMat('mat_stand_seat', 'primary_surface', { color: pal.seat, roughness: 0.46, metalness: 0.04 });
    const matTrim = makeMat('mat_stand_trim', 'secondary_trim', { color: pal.trim, roughness: 0.40, metalness: 0.08 });
    const matCanopy = makeMat('mat_stand_canopy', 'primary_surface', { color: pal.canopy, roughness: 0.54, metalness: 0.08, microKind: 'panel_lines' });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matSteel = makeMat('mat_stand_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_stand_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matCloth = makeMat('mat_stand_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const sponsorDecalMat = makeCanvasDecal('mat_stand_sponsor_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E242E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.seat;
        ctx.fillRect(0, 0, w, h * 0.16);
        ctx.fillRect(0, h * 0.84, w, h * 0.16);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARENA CHAMPIONSHIP', w * 0.5, h * 0.44, w - 56);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('RINGSIDE SECTION A', w * 0.5, h * 0.70, w - 64);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.12 });

    const scoreboardDecalMat = makeCanvasDecal('mat_stand_scoreboard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141923';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.seat;
        ctx.fillRect(28, 28, 130, h - 56);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(w - 158, 28, 130, h - 56);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 58px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('03', 93, h * 0.54, 116);
        ctx.fillText('02', w - 93, h * 0.54, 116);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 46px monospace';
        ctx.fillText('RD 04', w * 0.5, h * 0.38, 180);
        ctx.fillStyle = '#E5EEF8';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('02:45', w * 0.5, h * 0.68, 180);
    }, {
        width: 512, height: 192, roughness: 0.22, metalness: 0.10, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const pressScreenMat = makeCanvasDecal('mat_stand_press_screen', (ctx, w, h) => {
        ctx.fillStyle = '#152030';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = glowHex;
        ctx.fillRect(16, 16, w - 32, 24);
        ctx.fillStyle = '#E5EEF8';
        ctx.font = 'bold 30px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('LIVE RING CAM', 24, 72, w - 48);
        ctx.fillStyle = '#56A846';
        ctx.fillRect(24, 108, 120, 18);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(24, 138, 170, 18);
    }, {
        width: 256, height: 192, roughness: 0.20, metalness: 0.10, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 0.90, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.champion_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stand_seat) matByName.mat_stand_seat.color.set(p.seat);
        if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
        if (matByName.mat_stand_canopy) matByName.mat_stand_canopy.color.set(p.canopy);
        if (matByName.mat_stand_cloth) matByName.mat_stand_cloth.color.set(p.cloth);
        if (matByName.mat_stand_glow) {
            matByName.mat_stand_glow.color.set(g);
            setDayEmissive(matByName.mat_stand_glow, g, 0.26);
            setNightEmissive(matByName.mat_stand_glow, g, 1.55);
        }
        if (matByName.mat_stand_scoreboard_decal) {
            setDayEmissive(matByName.mat_stand_scoreboard_decal, g, 0.24);
            setNightEmissive(matByName.mat_stand_scoreboard_decal, g, 0.95);
        }
        if (matByName.mat_stand_press_screen) {
            setDayEmissive(matByName.mat_stand_press_screen, g, 0.20);
            setNightEmissive(matByName.mat_stand_press_screen, g, 0.90);
        }
    });

    // 1. Grounded Arena Plinth & Front Ringside Curb
    const plinth = markNamedPart(makeMesh('stand_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, sm), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apronTrim = makeMesh('stand_front_curb', makeRoundedBox(L.standW + 0.28 * S, 0.08 * S, 0.22 * S, 0.025 * S, 2, sm), matTrim);
    apronTrim.position.set(0, L.deckY + 0.04 * S, L.frontZ + 0.08 * S);
    animGroup.add(apronTrim);

    // 2. Ringside Front Parapet Barrier (Split around central entry aisle)
    const wingW = (L.standW - L.aisleW) * 0.5;
    const wingCenterX = (L.aisleW + wingW) * 0.5;
    const barrierH = 0.78 * S;
    const barrierD = 0.22 * S;
    const barrierZ = L.frontZ - 0.16 * S;
    const barrierGeo = makeRecessedPanel(wingW - 0.12 * S, barrierH, barrierD, 0.08 * S, 0.05 * S, 0.02 * S);
    const barrierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(wingW - 0.04 * S, 0.09 * S, barrierD + 0.08 * S, 0.03 * S, 2, sm));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wall = markNamedPart(makeMesh(`front_barrier_${tag}`, barrierGeo, matConcrete));
        wall.position.set(sgn * wingCenterX, L.deckY + barrierH * 0.5 - 0.01 * S, barrierZ);
        animGroup.add(wall);

        const cap = makeMesh(`front_barrier_cap_${tag}`, barrierCapGeo, matTrim);
        cap.position.set(sgn * wingCenterX, L.deckY + barrierH + 0.035 * S, barrierZ);
        animGroup.add(cap);

        mountSurfaceDecal(`front_sponsor_panel_${tag}`, wall, sponsorDecalMat, [(wingW - 0.30 * S), barrierH * 0.72], {
            face: '+z', insideRecess: true, recessDepth: 0.05 * S, surfaceOffset: 0.008 * S, parent: animGroup
        });

        const bollard = makeMesh(`entry_bollard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, barrierH + 0.16 * S, 0.24 * S, 0.04 * S, 2, sm)), matSteel);
        bollard.position.set(sgn * (L.aisleW * 0.5 + 0.06 * S), L.deckY + (barrierH + 0.16 * S) * 0.5 - 0.01 * S, barrierZ + 0.03 * S);
        animGroup.add(bollard);

        const bollardLamp = makeMesh(`entry_bollard_lamp_${tag}`, makeRoundedBox(0.12 * S, 0.06 * S, 0.14 * S, 0.02 * S, 1, 2.5), matGlow, false);
        bollardLamp.position.set(sgn * (L.aisleW * 0.5 + 0.06 * S), L.deckY + barrierH + 0.17 * S, barrierZ + 0.03 * S);
        animGroup.add(bollardLamp);
    }
    barrierGeo.dispose();
    barrierCapGeo.dispose();

    // 3. Stepped Tiered Risers, Bleacher Benches, Under-Bench Brackets & Central Aisle Stairs
    const firstTierFrontZ = L.frontZ - L.frontApronD;
    const benchW = wingW - 0.18 * S;
    const seatGeo = bakeConvexEdgeHighlight(makeRoundedBox(benchW, 0.09 * S, 0.34 * S, 0.03 * S, 2, sm));
    const backrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(benchW - 0.04 * S, 0.26 * S, 0.08 * S, 0.025 * S, 2, sm));
    const bracketGeo = makeRoundedBox(0.08 * S, 0.26 * S, 0.26 * S, 0.015 * S, 1, 2.5);
    const stairTreadGeo = makeRoundedBox(L.aisleW - 0.10 * S, 0.10 * S, L.stepD * 0.52, 0.02 * S, 1, sm);
    const stairNoseGeo = makeRoundedBox(L.aisleW - 0.14 * S, 0.03 * S, 0.05 * S, 0.01 * S, 1, 2.5);

    for (let i = 0; i < L.tierCount; i++) {
        const tierTopY = L.deckY + (i + 1) * L.stepH;
        const tierZFront = firstTierFrontZ - i * L.stepD;
        const tierZCenter = tierZFront - L.stepD * 0.5;
        const riserH = (i + 1) * L.stepH;

        // Concrete stepped deck slab (stepped widths to prevent coplanar overlap)
        const riserBlock = makeMesh(`tier_riser_${i + 1}`, makeRoundedBox(L.standW - 0.06 * S - i * 0.016 * S, riserH, L.stepD - 0.02 * S, 0.03 * S, 1, sm), matConcrete);
        riserBlock.position.set(0, L.deckY + riserH * 0.5 - 0.01 * S, tierZCenter);
        animGroup.add(riserBlock);

        // Two half-steps in the central aisle per tier
        for (let sub = 0; sub < 2; sub++) {
            const subY = L.deckY + i * L.stepH + (sub + 1) * (L.stepH * 0.5);
            const subZ = tierZFront - (sub * 0.5 + 0.25) * L.stepD;
            const tread = makeMesh(`aisle_step_${i + 1}_${sub + 1}`, stairTreadGeo, matWood);
            tread.position.set(0, subY - 0.04 * S, subZ + 0.02 * S);
            animGroup.add(tread);

            const nose = makeMesh(`aisle_nose_${i + 1}_${sub + 1}`, stairNoseGeo, i === 0 && sub === 0 ? matGlow : matTrim, false);
            nose.position.set(0, subY + 0.006 * S, subZ + L.stepD * 0.25 + 0.025 * S);
            animGroup.add(nose);
        }

        // Left & Right bleacher benches (top tier gets VIP trim backrest)
        const isVipRow = i === L.tierCount - 1;
        const seatMat = isVipRow ? matTrim : matSeat;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const seat = markNamedPart(makeMesh(`bench_seat_${i + 1}_${tag}`, seatGeo, seatMat));
            seat.position.set(sgn * wingCenterX, tierTopY + 0.24 * S, tierZCenter - 0.04 * S);
            animGroup.add(seat);

            const back = makeMesh(`bench_back_${i + 1}_${tag}`, backrestGeo, isVipRow ? matSeat : matWood);
            back.position.set(sgn * wingCenterX, tierTopY + 0.44 * S, tierZCenter - 0.22 * S);
            back.rotation.x = -0.14;
            animGroup.add(back);

            for (const bxOff of [-benchW * 0.36, 0, benchW * 0.36]) {
                const brk = makeMesh(`bench_leg_${i + 1}_${tag}_${bxOff > 0 ? 'o' : (bxOff < 0 ? 'i' : 'm')}`, bracketGeo, matSteel);
                brk.position.set(sgn * wingCenterX + bxOff, tierTopY + 0.11 * S, tierZCenter - 0.06 * S);
                animGroup.add(brk);
            }
        }
    }
    seatGeo.dispose();
    backrestGeo.dispose();
    bracketGeo.dispose();
    stairTreadGeo.dispose();
    stairNoseGeo.dispose();

    // Central Aisle Handrail
    const aisleStartY = L.deckY + 0.18 * S;
    const aisleEndY = L.topTierY + 0.10 * S;
    const aisleStartZ = firstTierFrontZ + 0.10 * S;
    const aisleEndZ = firstTierFrontZ - L.tierCount * L.stepD + 0.14 * S;
    makeStrutBetween('aisle_rail_post_front', [0, L.deckY - 0.02 * S, aisleStartZ], [0, aisleStartY + 0.72 * S, aisleStartZ], L.rPost * 0.9, matSteel, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('aisle_rail_post_rear', [0, L.topTierY - 0.04 * S, aisleEndZ], [0, aisleEndY + 0.74 * S, aisleEndZ], L.rPost * 0.9, matSteel, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('aisle_rail_bar', [0, aisleStartY + 0.70 * S, aisleStartZ], [0, aisleEndY + 0.72 * S, aisleEndZ], L.rPost * 0.8, matBrass, { parent: animGroup, embed: 0.02 * S });

    // 4. Sloped Side Stringer Walls & Safety Balustrades (axis: 'x', u -> +Z, v -> +Y)
    const backWalkZFront = firstTierFrontZ - L.tierCount * L.stepD;
    const stringerPts = [
        [L.rearZ + 0.04 * S, L.deckY - 0.02 * S],
        [L.frontZ - 0.04 * S, L.deckY - 0.02 * S],
        [L.frontZ - 0.04 * S, L.deckY + 0.54 * S],
        [firstTierFrontZ + 0.04 * S, L.deckY + L.stepH + 0.24 * S],
        [backWalkZFront, L.topTierY + 0.34 * S],
        [L.rearZ + 0.04 * S, L.topTierY + 0.34 * S]
    ];
    const stringerGeo = makeBeveledExtrude(stringerPts, L.wallThick, 0.025 * S, { axis: 'x', cornerRadius: 0.03 * S });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.standW * 0.5 + L.wallThick * 0.42);
        const stringer = markNamedPart(makeMesh(`side_stringer_${tag}`, stringerGeo, matConcrete));
        stringer.position.set(sx, 0, 0);
        animGroup.add(stringer);

        // Side safety railing along the stepped edge
        const railFrontZ = firstTierFrontZ - 0.06 * S;
        const railRearZ = L.rearZ + 0.32 * S;
        const railFrontY = L.deckY + L.stepH + 0.22 * S;
        const railRearY = L.topTierY + 0.32 * S;
        const rTopOffset = 0.62 * S;
        makeStrutBetween(`side_rail_top_${tag}`, [sx, railFrontY + rTopOffset, railFrontZ], [sx, railRearY + rTopOffset, railRearZ], L.rPost * 0.85, matSteel, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`side_rail_mid_${tag}`, [sx, railFrontY + rTopOffset * 0.52, railFrontZ], [sx, railRearY + rTopOffset * 0.52, railRearZ], L.rPost * 0.55, matBrass, { parent: animGroup, embed: 0.02 * S });
        for (let p = 0; p <= 3; p++) {
            const t = p / 3;
            const pz = railFrontZ + (railRearZ - railFrontZ) * t;
            const py = railFrontY + (railRearY - railFrontY) * t;
            makeStrutBetween(`side_baluster_${tag}_${p + 1}`, [sx, py - 0.04 * S, pz], [sx, py + rTopOffset, pz], L.rPost * 0.72, matSteel, { parent: animGroup, embed: 0.02 * S });
        }
    }
    stringerGeo.dispose();

    // 5. Rear Concourse Deck, Back Guardrail, Steel Truss Frame & Ticket Alcove (Back-3/4 Polish)
    const rearDeck = markNamedPart(makeMesh('rear_concourse_deck', makeRoundedBox(L.standW + 0.04 * S, 0.22 * S, L.rearDeckD + 0.06 * S, 0.03 * S, 2, sm), matConcrete));
    rearDeck.position.set(0, L.topTierY - 0.11 * S, L.rearZ + L.rearDeckD * 0.5);
    animGroup.add(rearDeck);

    const rearRailZ = L.rearZ + 0.14 * S;
    const rearRailTopY = L.topTierY + L.railH;
    makeStrutBetween('rear_guardrail_top', [-(L.standW * 0.46), rearRailTopY, rearRailZ], [L.standW * 0.46, rearRailTopY, rearRailZ], L.rPost * 0.9, matSteel, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('rear_guardrail_mid', [-(L.standW * 0.46), L.topTierY + L.railH * 0.5, rearRailZ], [L.standW * 0.46, L.topTierY + L.railH * 0.5, rearRailZ], L.rPost * 0.55, matBrass, { parent: animGroup, embed: 0.02 * S });

    // Rear structural steel columns & offset diagonal cross-bracing
    const colXs = [-L.standW * 0.42, -L.standW * 0.15, L.standW * 0.15, L.standW * 0.42];
    const colH = L.topTierY - L.deckY;
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, colH + 0.06 * S, 0.20 * S, 0.03 * S, 1, sm, 0.94));
    for (let ci = 0; ci < colXs.length; ci++) {
        const cx = colXs[ci];
        const col = makeMesh(`rear_support_col_${ci + 1}`, colGeo, matSteel);
        col.position.set(cx, L.deckY + colH * 0.5 - 0.01 * S, L.rearZ + 0.16 * S);
        animGroup.add(col);
        makeStrutBetween(`rear_rail_post_${ci + 1}`, [cx, L.topTierY - 0.04 * S, rearRailZ], [cx, rearRailTopY, rearRailZ], L.rPost * 0.85, matSteel, { parent: animGroup, embed: 0.02 * S });
    }
    colGeo.dispose();

    // Diagonal cross-braces between outer rear columns (offset in Z so X-bars never Z-fight)
    for (const [bi, xA, xB] of [[1, colXs[0], colXs[1]], [2, colXs[2], colXs[3]]]) {
        const zBrace = L.rearZ + 0.16 * S;
        makeStrutBetween(`rear_xbrace_a_${bi}`, [xA, L.deckY + 0.12 * S, zBrace - 0.024 * S], [xB, L.topTierY - 0.18 * S, zBrace - 0.024 * S], L.rTruss, matSteel, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween(`rear_xbrace_b_${bi}`, [xB, L.deckY + 0.12 * S, zBrace + 0.024 * S], [xA, L.topTierY - 0.18 * S, zBrace + 0.024 * S], L.rTruss, matSteel, { parent: animGroup, embed: 0.025 * S });
    }

    // Center-rear ticket / equipment booth recessed into under-stand space
    const boothW = (colXs[2] - colXs[1]) - 0.12 * S;
    const boothH = Math.min(1.42 * S, colH - 0.18 * S);
    const boothD = 0.68 * S;
    const boothZ = L.rearZ + 0.14 * S + boothD * 0.5;
    const booth = markNamedPart(makeMesh('rear_ticket_booth', makeRecessedPanel(boothW, boothH, boothD, 0.10 * S, 0.14 * S, 0.02 * S, { upAxis: '-z' }), matCanopy));
    booth.position.set(0, L.deckY + boothH * 0.5 - 0.01 * S, boothZ);
    animGroup.add(booth);

    const boothWin = makeMesh('rear_booth_window', makeRoundedBox(boothW - 0.28 * S, boothH * 0.44, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    boothWin.position.set(0, L.deckY + boothH * 0.62, L.rearZ + 0.22 * S);
    animGroup.add(boothWin);

    const boothCounter = makeMesh('rear_booth_counter', makeRoundedBox(boothW + 0.06 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, sm), matWood);
    boothCounter.position.set(0, L.deckY + boothH * 0.36, L.rearZ + 0.10 * S);
    animGroup.add(boothCounter);

    // 6. Hero Asymmetry: Left (+X) VIP Press Box + Skinned Pennant Flag | Right (-X) Ringside Bell Kiosk
    const pressX = L.standW * 0.5 - 0.42 * S;
    const pressZ = L.frontZ - 0.38 * S;
    const pressDesk = markNamedPart(makeMesh('vip_press_desk', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.62 * S, 0.52 * S, 0.04 * S, 2, sm)), matWood));
    pressDesk.position.set(pressX, L.deckY + 0.31 * S, pressZ);
    animGroup.add(pressDesk);

    const pressMonitor = makeMesh('vip_press_monitor', makeRoundedBox(0.42 * S, 0.30 * S, 0.08 * S, 0.02 * S, 1, sm), matSteel);
    pressMonitor.position.set(pressX - 0.12 * S, L.deckY + 0.76 * S, pressZ + 0.04 * S);
    pressMonitor.rotation.y = -0.25;
    animGroup.add(pressMonitor);
    mountSurfaceDecal('vip_press_screen_decal', pressMonitor, pressScreenMat, [0.34 * S, 0.22 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    makeStrutBetween('vip_mic_stand', [pressX + 0.22 * S, L.deckY + 0.60 * S, pressZ + 0.06 * S], [pressX + 0.18 * S, L.deckY + 0.90 * S, pressZ + 0.12 * S], 0.018 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    const micHead = makeMesh('vip_mic_capsule', makeRoundedBox(0.07 * S, 0.11 * S, 0.07 * S, 0.025 * S, 1, 2.5), matSteel);
    micHead.position.set(pressX + 0.18 * S, L.deckY + 0.92 * S, pressZ + 0.12 * S);
    animGroup.add(micHead);

    // Skinned Championship Pennant on Upper-Left Corner (+X, -Z)
    const poleX = L.standW * 0.5 + 0.08 * S;
    const poleZ = L.rearZ + 0.22 * S;
    const poleTopY = L.topTierY + 1.85 * S;
    makeStrutBetween('corner_flag_pole', [poleX, L.topTierY - 0.06 * S, poleZ], [poleX, poleTopY, poleZ], 0.036 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
    const poleFinial = makeMesh('corner_flag_finial', makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.04 * S, 2, 2.5), matBrass);
    poleFinial.position.set(poleX, poleTopY + 0.05 * S, poleZ);
    animGroup.add(poleFinial);

    const flagPivot = makeBonePivot('flag_pivot', animGroup, [poleX + 0.02 * S, poleTopY - 0.24 * S, poleZ], {
        role: 'cloth_flag', kind: 'skinned_bone', order: 'YXZ', axes: ['y', 'z'], limitsDeg: { y: [-35, 35], z: [-18, 18] }
    });
    const flagW = 0.88 * S;
    const flagH = 0.42 * S;
    const flagGeo = makeSubdividedSheet(flagW, flagH, 0.012 * S, { segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.86, curveZ: 0.06 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false });
    flagGeo.rotateZ(-Math.PI * 0.5);
    flagGeo.translate(0, flagH * 0.5, 0);
    const flagRig = bindAutoSkinByAxis('arena_pennant_flag', flagGeo, matCloth, {
        boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot, ignoreGroundAlign: true
    });
    flagRig.mesh.receiveShadow = false;
    for (let bi = 0; bi < flagRig.bones.length; bi++) {
        registerJoint(flagRig.bones[bi], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-28, 28], z: [-16, 16] }
        });
    }

    // Right-side (-X) Asymmetric Ringside Bell Post & Equipment Caddy
    const bellX = -(L.standW * 0.5 - 0.36 * S);
    const bellZ = L.frontZ - 0.36 * S;
    const bellStand = markNamedPart(makeMesh('ringside_bell_caddy', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.66 * S, 0.44 * S, 0.04 * S, 2, sm)), matSteel));
    bellStand.position.set(bellX, L.deckY + 0.33 * S, bellZ);
    animGroup.add(bellStand);
    const bellDome = makeMesh('ringside_brass_bell', makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.07 * S, 2, 2.6, 0.68), matBrass);
    bellDome.position.set(bellX, L.deckY + 0.72 * S, bellZ);
    animGroup.add(bellDome);

    // 7. Cantilevered Arena Canopy, Overhead Floodlight Truss & Championship Scoreboard
    let roofMountY = L.topTierY + 0.14 * S;
    if (L.hasCanopyAndScoreboard) {
        const canopyBaseY = L.topTierY + L.canopyClearH;
        const canopyD = L.totalDepth * 0.76;
        const canopyZ = L.rearZ + canopyD * 0.5 + 0.08 * S;
        const canopyW = L.standW + 0.64 * S;
        const mastZ = L.rearZ + 0.24 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const mx = sgn * (L.standW * 0.46);
            // Main vertical steel mast rising from rear deck to canopy
            const mastH = canopyBaseY - L.deckY + 0.18 * S;
            const mast = markNamedPart(makeMesh(`canopy_mast_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.rMast * 2, mastH, L.rMast * 2, 0.03 * S, 2, sm)), matSteel));
            mast.position.set(mx, L.deckY + mastH * 0.5 - 0.02 * S, mastZ);
            animGroup.add(mast);

            // Cantilever roof girder + angled knee strut
            makeStrutBetween(`canopy_girder_${tag}`, [mx, canopyBaseY - 0.04 * S, mastZ], [mx, canopyBaseY + 0.04 * S, canopyZ + canopyD * 0.48], L.rMast * 0.68, matSteel, { parent: animGroup, embed: 0.04 * S });
            makeStrutBetween(`canopy_knee_strut_${tag}`, [mx, canopyBaseY - 0.82 * S, mastZ + 0.06 * S], [mx, canopyBaseY - 0.02 * S, canopyZ + canopyD * 0.18], L.rTruss * 1.4, matBrass, { parent: animGroup, embed: 0.04 * S });
        }

        // Flared stylized stadium canopy roof (ridgeAxis: 'x' so front/back eaves face +Z/-Z)
        const canopyPitchH = 0.54 * S;
        const canopyRoof = markNamedPart(makeMesh('arena_canopy_roof', makeFlaredRoof(canopyW, canopyPitchH, canopyD, 0.14 * S, 0.06 * S, { ridgeAxis: 'x' }), matCanopy));
        canopyRoof.position.set(0, canopyBaseY, canopyZ);
        animGroup.add(canopyRoof);

        const canopyTrimFront = makeMesh('canopy_front_fascia', bakeConvexEdgeHighlight(makeRoundedBox(canopyW + 0.08 * S, 0.16 * S, 0.14 * S, 0.03 * S, 2, sm)), matTrim);
        canopyTrimFront.position.set(0, canopyBaseY + 0.02 * S, canopyZ + canopyD * 0.5 + 0.02 * S);
        animGroup.add(canopyTrimFront);

        // Overhead Floodlight Truss & 3 Chunky Arena Floodlights
        const lightZ = canopyZ + canopyD * 0.5 + 0.10 * S;
        const lightY = canopyBaseY - 0.18 * S;
        makeStrutBetween('floodlight_truss_bar', [-(L.standW * 0.44), lightY, lightZ], [L.standW * 0.44, lightY, lightZ], L.rTruss * 1.15, matSteel, { parent: animGroup, embed: 0.03 * S });
        const lampBoxGeo = makeRecessedPanel(0.44 * S, 0.24 * S, 0.22 * S, 0.05 * S, 0.06 * S, 0.02 * S);
        const lampLensGeo = makeRoundedBox(0.32 * S, 0.14 * S, 0.04 * S, 0.01 * S, 1, 2.5);
        for (const [li, lx] of [[1, -L.standW * 0.34], [2, 0], [3, L.standW * 0.34]]) {
            makeStrutBetween(`floodlight_hanger_${li}`, [lx, canopyBaseY + 0.02 * S, lightZ - 0.06 * S], [lx, lightY + 0.08 * S, lightZ], 0.026 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
            const housing = markNamedPart(makeMesh(`arena_floodlight_${li}`, lampBoxGeo, matSteel));
            housing.position.set(lx, lightY - 0.08 * S, lightZ + 0.04 * S);
            housing.rotation.x = 0.42;
            animGroup.add(housing);

            const lens = makeMesh(`arena_floodlight_lens_${li}`, lampLensGeo, matGlow, false);
            lens.position.set(lx, lightY - 0.11 * S, lightZ + 0.11 * S);
            lens.rotation.x = 0.42;
            animGroup.add(lens);
        }
        lampBoxGeo.dispose();
        lampLensGeo.dispose();

        // Center-Top Championship Scoreboard Marquee
        const sbW = 2.08 * S;
        const sbH = 0.78 * S;
        const sbD = 0.26 * S;
        const sbY = canopyBaseY + canopyPitchH + sbH * 0.46;
        const sbZ = canopyZ + canopyD * 0.22;
        const scoreboard = markNamedPart(makeMesh('arena_scoreboard', makeRecessedPanel(sbW, sbH, sbD, 0.09 * S, 0.06 * S, 0.025 * S), matSteel));
        scoreboard.position.set(0, sbY, sbZ);
        animGroup.add(scoreboard);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`scoreboard_mount_${sgn > 0 ? 'l' : 'r'}`, [sgn * sbW * 0.32, canopyBaseY + canopyPitchH * 0.45, sbZ], [sgn * sbW * 0.32, sbY - sbH * 0.42, sbZ], 0.055 * S, matSteel, { parent: animGroup, embed: 0.04 * S });
        }
        mountSurfaceDecal('arena_scoreboard_face', scoreboard, scoreboardDecalMat, [sbW - 0.20 * S, sbH - 0.18 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.06 * S, surfaceOffset: 0.006 * S, parent: animGroup
        });

        roofMountY = sbY + sbH * 0.5 + 0.04 * S;
    }

    // 8. Standard Sockets & High-Capacity Spectator Seat Socket Array
    addSocket('front_entry', animGroup, [0, L.deckY, L.frontZ + 0.18 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, L.hasCanopyAndScoreboard ? L.rearZ + L.totalDepth * 0.42 : L.rearZ + 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [L.plinthW * 0.5, L.deckY, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [-L.plinthW * 0.5, L.deckY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    const seatsPerWing = Math.max(2, Math.floor(benchW / (0.68 * S)));
    addSocketArray({
        baseName: 'seat_point_l',
        parent: animGroup,
        origin: [L.aisleW * 0.5 + 0.42 * S, L.deckY + L.stepH + 0.30 * S, firstTierFrontZ - L.stepD * 0.5],
        step: [0.64 * S, L.stepH, -L.stepD],
        counts: [seatsPerWing, L.tierCount, 1],
        rot: [0, 0, 0],
        accepts: ['character_rider'],
        description: 'Left-wing spectator bleacher seating grid facing +Z ring'
    });
    addSocketArray({
        baseName: 'seat_point_r',
        parent: animGroup,
        origin: [-(L.aisleW * 0.5 + 0.42 * S), L.deckY + L.stepH + 0.30 * S, firstTierFrontZ - L.stepD * 0.5],
        step: [-0.64 * S, L.stepH, -L.stepD],
        counts: [seatsPerWing, L.tierCount, 1],
        rot: [0, 0, 0],
        accepts: ['character_rider'],
        description: 'Right-wing spectator bleacher seating grid facing +Z ring'
    });

    // 9. Low-Poly Analytical Colliders (Plinth + Sloped Seating OBB + Optional Canopy)
    addAutoCollider(plinth, { name: 'col_stand_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    const slopeAngle = Math.atan2(L.stepH, L.stepD);
    addCollider({
        name: 'col_stand_tiers',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckY + L.tierCount * L.stepH * 0.52, firstTierFrontZ - L.tierCount * L.stepD * 0.5],
        rot: [slopeAngle, 0, 0],
        halfExtents: [L.standW * 0.52, 0.42 * S, Math.hypot(L.tierCount * L.stepH, L.tierCount * L.stepD) * 0.52],
        layer: 'architecture'
    });
    if (L.hasCanopyAndScoreboard) {
        addCollider({
            name: 'col_stand_canopy',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.topTierY + L.canopyClearH + 0.36 * S, L.rearZ + L.totalDepth * 0.42],
            halfExtents: [(L.standW + 0.64 * S) * 0.5, 0.48 * S, L.totalDepth * 0.38],
            layer: 'architecture'
        });
    }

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