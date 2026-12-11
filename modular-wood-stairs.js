// Asset: modular_wood_stairs | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m-locked artisan timber staircase with sloped carriage stringers, rear X-bracing, optional balustrades & wrought-iron lantern.

export const meta = {
    id: 'modular_wood_stairs',
    name: 'Modular Wood Stairs',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_stairs', 'tiling_width'],
    sceneTags: ['wood', 'stairs', 'modular', 'timber', 'architecture', 'cottage', 'tavern'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'aged_cedar', 'dark_walnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.5, max: 2.5, step: 0.25 },
        stepCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 10, step: 2 },
        railingStyle: { type: 'select', group: 'structure', default: 'both_sides', options: ['both_sides', 'left_only', 'open_steps'] },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Oak Timber Stairs',
            values: { colorway: 'warm_oak', accentColor: '', stairHeight: 2.0, stepCount: 8, railingStyle: 'both_sides', hasLanternPost: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Open Steps',
            values: { colorway: 'warm_oak', accentColor: '', stairHeight: 1.5, stepCount: 6, railingStyle: 'open_steps', hasLanternPost: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Walnut Grand Flight',
            values: { colorway: 'dark_walnut', accentColor: '', stairHeight: 2.5, stepCount: 10, railingStyle: 'both_sides', hasLanternPost: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Landing',
            values: { colorway: 'warm_oak', accentColor: '#FF9E2C', stairHeight: 2.0, stepCount: 8, railingStyle: 'left_only', hasLanternPost: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Cedar Wall-Side Flight',
            values: { colorway: 'aged_cedar', accentColor: '#3FB950', stairHeight: 2.25, stepCount: 8, railingStyle: 'left_only', hasLanternPost: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_wood_floor_2m', 'modular_wood_balcony_rail', 'modular_timber_wall_2m', 'modular_wood_landing_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'aged_cedar', 'dark_walnut'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairHeight = clamp(options.stairHeight, 1.5, 2.5, 2.0);
    const stepCount = clampInt(options.stepCount, 6, 10, 8);
    const railingStyle = pick(options.railingStyle, ['both_sides', 'left_only', 'open_steps'], 'both_sides');
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairHeight, stepCount, railingStyle, hasLanternPost, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_oak: { wood: '#9C6B3F', trim: '#6E4726', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
        aged_cedar: { wood: '#A86442', trim: '#6D3E29', stone: '#837E76', iron: '#363A40', brass: '#C79B52', glow: '#FF9E2C' },
        dark_walnut: { wood: '#6B4830', trim: '#472E1E', stone: '#686E78', iron: '#2F343C', brass: '#D8AB56', glow: '#FFAE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        width: 2.0,
        runD: 2.0,
        stairH: stairHeight,
        steps: stepCount,
        riserH: stairHeight / stepCount,
        treadD: 2.0 / stepCount,
        treadThick: 0.056,
        riserThick: 0.036,
        stringerX: 0.89,
        stringerW: 0.11,
        newelX: 0.90,
        newelW: 0.115,
        newelH: 0.96,
        railH: 0.86,
        sillH: 0.075,
        rearPostZ: -0.88,
        slopeAngle: Math.atan2(stairHeight, 2.0)
    });

    const smooth = roleProfile.smoothness || 2.4;

    const matWood = makeMat('mat_stair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, aoYRange: [0, L.stairH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_stair_trim', 'wood_natural', {
        color: pal.trim, roughness: 0.78, metalness: 0.03, aoYRange: [0, L.stairH], weathering: 'subtle'
    });
    const matStone = makeMat('mat_stair_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.stairH]
    });
    const matIron = makeMat('mat_stair_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_stair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_stair_glass', 'glass_clear', {
        color: '#DDF2FF', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_stair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_stair_guild_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#4B321E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F5E4C3';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GUILD TIMBER', w * 0.5, h * 0.38, w - 48);
        ctx.font = 'bold 30px monospace';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('2M · MODULE', w * 0.5, h * 0.68, w - 48);
    }, { width: 512, height: 256, roughness: 0.58, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stair_wood) matByName.mat_stair_wood.color.set(p.wood);
        if (matByName.mat_stair_trim) matByName.mat_stair_trim.color.set(p.trim);
        if (matByName.mat_stair_stone) matByName.mat_stair_stone.color.set(p.stone);
        if (matByName.mat_stair_iron) matByName.mat_stair_iron.color.set(p.iron);
        if (matByName.mat_stair_brass) matByName.mat_stair_brass.color.set(p.brass);
        if (matByName.mat_stair_glow) {
            matByName.mat_stair_glow.color.set(g);
            setDayEmissive(matByName.mat_stair_glow, g, 0.32);
            setNightEmissive(matByName.mat_stair_glow, g, 1.55);
        }
    });

    // 1. Stone Ground Plinths (Exact 2.000m mating width with flat X faces)
    const frontSill = markNamedPart(makeMesh(
        'base_stone_sill_front',
        makeRoundedBox(L.width, L.sillH, 0.24, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    frontSill.position.set(0, L.sillH * 0.5, 0.88);
    animGroup.add(frontSill);

    const rearPlinth = markNamedPart(makeMesh(
        'base_stone_plinth_rear',
        makeRoundedBox(L.width, 0.14, 0.28, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    rearPlinth.position.set(0, 0.07, L.rearPostZ);
    animGroup.add(rearPlinth);

    const footingGeo = makeRoundedBox(0.20, 0.09, 1.56, 0.012, 1, smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const foot = makeMesh(`base_stone_footing_${tag}`, footingGeo, matStone);
        foot.position.set(sgn * L.stringerX, 0.045, 0.0);
        animGroup.add(foot);
    }
    footingGeo.dispose();

    // 2. Sculpted Sloped Carriage Stringers (Left, Right, Center)
    const stringerPts = [
        [-0.96, 0.06],
        [0.96, 0.06],
        [0.96, Math.max(0.14, L.riserH * 0.65)],
        [-0.78, L.stairH - L.treadThick - 0.02],
        [-0.96, L.stairH - L.treadThick - 0.02]
    ];
    const sideStringerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stringerPts, L.stringerW, 0.010, { axis: 'x', cornerRadius: 0.014 }));
    for (const [tag, sx] of [['l', L.stringerX], ['r', -L.stringerX], ['center', 0]]) {
        const st = markNamedPart(makeMesh(`carriage_stringer_${tag}`, sideStringerGeo, matTrim));
        st.position.set(sx, 0, 0);
        animGroup.add(st);
    }
    sideStringerGeo.dispose();

    // 3. Treads, Inset Risers & Chunky Iron Nosing Cleats
    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.width, L.treadThick, L.treadD + 0.036, 0.012,
        { segments: 1, smoothness: smooth, flatAxes: ['x'] }
    ));
    const riserHNet = Math.max(0.06, L.riserH - L.treadThick);
    const riserGeo = makeRoundedBox(L.width - 0.024, riserHNet, L.riserThick, 0.008, 1, smooth);
    const cleatGeo = makeRoundedBox(0.075, 0.032, 0.046, 0.006, 1, 2.6);

    for (let i = 0; i < L.steps; i++) {
        const zFront = 1.0 - i * L.treadD;
        const zCenter = zFront - L.treadD * 0.5;
        const yTop = (i + 1) * L.riserH;

        const tread = markNamedPart(makeMesh(`stair_tread_${i + 1}`, treadGeo, matWood));
        const microTilt = (rand() - 0.5) * 0.012;
        tread.position.set(0, yTop - L.treadThick * 0.5, zCenter);
        tread.rotation.x = microTilt;
        animGroup.add(tread);

        const riser = makeMesh(`stair_riser_${i + 1}`, riserGeo, matTrim);
        riser.position.set(0, i * L.riserH + riserHNet * 0.5, zFront - L.riserThick * 0.5 - 0.018);
        animGroup.add(riser);

        if (i % 2 === 0 || i === L.steps - 1) {
            for (const sgn of [-1, 1]) {
                const cTag = sgn > 0 ? 'l' : 'r';
                const cleat = makeMesh(`tread_cleat_${i + 1}_${cTag}`, cleatGeo, matIron);
                cleat.position.set(sgn * 0.74, yTop - L.treadThick * 0.52, zFront + 0.004);
                animGroup.add(cleat);
            }
        }
    }
    treadGeo.dispose();
    riserGeo.dispose();
    cleatGeo.dispose();

    // 4. Rear Timber Support Frame, X-Bracing & Back Alcove (Back-3/4 Polish)
    const rearPostH = L.stairH - 0.14;
    const rearPostGeo = makeRoundedBox(0.125, rearPostH, 0.125, 0.014, 1, smooth);
    for (const [tag, px] of [['l', L.stringerX], ['r', -L.stringerX], ['center', 0]]) {
        const post = markNamedPart(makeMesh(`rear_support_post_${tag}`, rearPostGeo, matTrim));
        post.position.set(px, 0.10 + rearPostH * 0.5, L.rearPostZ);
        animGroup.add(post);
    }
    rearPostGeo.dispose();

    const rearHeader = markNamedPart(makeMesh(
        'rear_header_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.016, 0.15, 0.15, 0.014, 1, smooth)),
        matTrim
    ));
    rearHeader.position.set(0, L.stairH - 0.14, L.rearPostZ);
    animGroup.add(rearHeader);

    const rearMidTie = makeMesh(
        'rear_mid_tie_beam',
        makeRoundedBox(L.width - 0.024, 0.10, 0.11, 0.012, 1, smooth),
        matWood
    );
    rearMidTie.position.set(0, L.stairH * 0.46, L.rearPostZ);
    animGroup.add(rearMidTie);

    // Diagonal timber X-braces across left and right rear bays
    const braceBotY = 0.18;
    const braceTopY = L.stairH - 0.20;
    makeStrutBetween('rear_brace_l_1', [L.stringerX - 0.04, braceBotY, L.rearPostZ], [0.04, braceTopY, L.rearPostZ], 0.036, matWood, { embed: 0.025, parent: animGroup });
    makeStrutBetween('rear_brace_l_2', [0.04, braceBotY, L.rearPostZ], [L.stringerX - 0.04, braceTopY, L.rearPostZ], 0.036, matWood, { embed: 0.025, parent: animGroup });
    makeStrutBetween('rear_brace_r_1', [-L.stringerX + 0.04, braceBotY, L.rearPostZ], [-0.04, braceTopY, L.rearPostZ], 0.036, matWood, { embed: 0.025, parent: animGroup });
    makeStrutBetween('rear_brace_r_2', [-0.04, braceBotY, L.rearPostZ], [-L.stringerX + 0.04, braceTopY, L.rearPostZ], 0.036, matWood, { embed: 0.025, parent: animGroup });

    // Iron gusset plates & chunky rivets at rear frame intersections
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.18, 0.165, 0.010, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(0.016, 8, 6);
    for (const [gIdx, gx] of [[1, L.stringerX], [2, 0], [3, -L.stringerX]]) {
        const gPlate = makeMesh(`rear_iron_gusset_${gIdx}`, gussetGeo, matIron);
        gPlate.position.set(gx, L.stairH - 0.14, L.rearPostZ);
        animGroup.add(gPlate);

        const rBack = makeMesh(`rear_gusset_rivet_${gIdx}`, rivetGeo, matBrass);
        rBack.position.set(gx, L.stairH - 0.14, L.rearPostZ - 0.088);
        animGroup.add(rBack);
    }
    gussetGeo.dispose();
    rivetGeo.dispose();

    // Recessed under-stair timber storage panel (back face detail)
    const underPanelH = Math.max(0.55, L.stairH * 0.36);
    const underPanel = makeMesh(
        'under_stair_wainscot_panel',
        makeRecessedPanel(L.stringerX * 1.84, underPanelH, 0.08, 0.07, 0.035, 0.008, { face: '-z' }),
        matWood
    );
    underPanel.position.set(0, 0.14 + underPanelH * 0.5, L.rearPostZ + 0.14);
    animGroup.add(underPanel);

    // Guild carpenter plaque mounted on rear header beam (-Z face)
    mountSurfaceDecal('guild_plaque_decal', rearHeader, matPlaque, [0.38, 0.11], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 5. Balustrades, Turned Balusters & Brass Finials
    const activeSides = railingStyle === 'both_sides' ? [-1, 1] : (railingStyle === 'left_only' ? [1] : []);
    const finialProfile = [
        [0, 0.0], [0.068, 0.0], [0.068, 0.022], [0.044, 0.042],
        [0.056, 0.078], [0.042, 0.118], [0.016, 0.148], [0, 0.158]
    ];
    const finialGeo = makeLatheProfile(finialProfile, 12);
    const balusterProfile = [
        [0, 0.0], [0.024, 0.0], [0.024, 0.09], [0.015, 0.18],
        [0.028, 0.36], [0.015, 0.54], [0.024, 0.64], [0, 0.64]
    ];
    const balusterGeo = makeLatheProfile(balusterProfile, 10);
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelW + 0.032, 0.07, L.newelW + 0.032, 0.008, 1, 2.6));

    for (const sgn of activeSides) {
        const tag = sgn > 0 ? 'l' : 'r';
        const nx = sgn * L.newelX;

        // Bottom & Top Newel Posts
        const botNewel = markNamedPart(makeMesh(
            `newel_post_bot_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.newelW, L.newelH, L.newelW, 0.014, 1, smooth)),
            matTrim
        ));
        botNewel.position.set(nx, L.sillH + L.newelH * 0.5 - 0.02, 0.90);
        animGroup.add(botNewel);

        const botCollar = makeMesh(`newel_collar_bot_${tag}`, collarGeo, matIron);
        botCollar.position.set(nx, L.sillH + 0.04, 0.90);
        animGroup.add(botCollar);

        if (!(hasLanternPost && sgn > 0)) {
            const botFinial = makeMesh(`newel_finial_bot_${tag}`, finialGeo, matBrass);
            botFinial.position.set(nx, L.sillH + L.newelH - 0.025, 0.90);
            animGroup.add(botFinial);
        }

        const topNewelBaseY = L.stairH - 0.06;
        const topNewel = markNamedPart(makeMesh(
            `newel_post_top_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.newelW, L.newelH, L.newelW, 0.014, 1, smooth)),
            matTrim
        ));
        topNewel.position.set(nx, topNewelBaseY + L.newelH * 0.5, -0.90);
        animGroup.add(topNewel);

        const topCollar = makeMesh(`newel_collar_top_${tag}`, collarGeo, matIron);
        topCollar.position.set(nx, topNewelBaseY + 0.05, -0.90);
        animGroup.add(topCollar);

        const topFinial = makeMesh(`newel_finial_top_${tag}`, finialGeo, matBrass);
        topFinial.position.set(nx, topNewelBaseY + L.newelH - 0.005, -0.90);
        animGroup.add(topFinial);

        // Sloped Top Handrail & Lower Rail
        const railBotY = L.sillH + L.railH - 0.02;
        const railTopY = topNewelBaseY + L.railH;
        const railLen = Math.hypot(1.80, railTopY - railBotY);
        const railAngle = Math.atan2(railTopY - railBotY, 1.80);

        const handrail = markNamedPart(makeMesh(
            `stair_handrail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.068, railLen + 0.04, 0.016, 1, smooth)),
            matWood
        ));
        handrail.position.set(nx, (railBotY + railTopY) * 0.5, 0);
        handrail.rotation.x = railAngle;
        animGroup.add(handrail);

        const lowRail = makeMesh(
            `stair_low_rail_${tag}`,
            makeRoundedBox(0.054, 0.046, railLen + 0.02, 0.010, 1, smooth),
            matTrim
        );
        lowRail.position.set(nx, (railBotY + railTopY) * 0.5 - 0.62, 0);
        lowRail.rotation.x = railAngle;
        animGroup.add(lowRail);

        // Turned Balusters along the slope
        const balusterCount = 5;
        for (let b = 0; b < balusterCount; b++) {
            const frac = (b + 1) / (balusterCount + 1);
            const bz = 0.90 - frac * 1.80;
            const byBot = railBotY + frac * (railTopY - railBotY) - 0.63;
            const bal = makeMesh(`stair_baluster_${tag}_${b + 1}`, balusterGeo, matWood);
            bal.position.set(nx, byBot, bz);
            animGroup.add(bal);
        }
    }
    finialGeo.dispose();
    balusterGeo.dispose();
    collarGeo.dispose();

    // 6. Optional Wrought-Iron Newel Lantern Post (Asymmetric Hero Accent on +X Front)
    if (hasLanternPost) {
        const hasLeftNewel = activeSides.includes(1);
        const postX = L.newelX;
        const postZ = 0.90;
        const mountBaseY = hasLeftNewel ? (L.sillH + L.newelH - 0.03) : (L.sillH + 0.84);

        if (!hasLeftNewel) {
            const bollard = markNamedPart(makeMesh(
                'lantern_bollard_post',
                bakeConvexEdgeHighlight(makeRoundedBox(L.newelW, 0.88, L.newelW, 0.014, 1, smooth)),
                matTrim
            ));
            bollard.position.set(postX, L.sillH + 0.42, postZ);
            animGroup.add(bollard);
        }

        const crookPts = [
            [postX, mountBaseY - 0.02, postZ],
            [postX, mountBaseY + 0.34, postZ],
            [postX - 0.04, mountBaseY + 0.52, postZ - 0.02],
            [postX - 0.16, mountBaseY + 0.54, postZ - 0.04],
            [postX - 0.21, mountBaseY + 0.44, postZ - 0.04]
        ];
        const crookMesh = markNamedPart(makeMesh(
            'lantern_iron_crook',
            makeTaperedTube(crookPts, [0.024, 0.020, 0.016, 0.014, 0.012], 14, 8),
            matIron
        ));
        animGroup.add(crookMesh);

        const lx = postX - 0.21;
        const ly = mountBaseY + 0.30;
        const lz = postZ - 0.04;

        const capProfile = [
            [0, 0.12], [0.022, 0.11], [0.095, 0.04], [0.105, 0.02], [0.088, 0.0], [0, 0.0]
        ];
        const lanternCap = markNamedPart(makeMesh('lantern_roof_cap', makeLatheProfile(capProfile, 8), matIron));
        lanternCap.position.set(lx, ly + 0.06, lz);
        animGroup.add(lanternCap);

        const lanternBase = makeMesh('lantern_base_dish', makeRoundedBox(0.14, 0.032, 0.14, 0.008, 1, 2.5), matBrass);
        lanternBase.position.set(lx, ly - 0.09, lz);
        animGroup.add(lanternBase);

        const lanternGlass = makeMesh('lantern_glass_body', makeRoundedBox(0.12, 0.14, 0.12, 0.012, 1, 2.4), matGlass, false);
        lanternGlass.position.set(lx, ly - 0.01, lz);
        animGroup.add(lanternGlass);

        const lanternCore = markNamedPart(makeMesh('lantern_candle_core', new THREE.OctahedronGeometry(0.042, 0), matGlow, false));
        lanternCore.position.set(lx, ly - 0.015, lz);
        animGroup.add(lanternCore);

        const cageRibGeo = makeRoundedBox(0.016, 0.16, 0.016, 0.004, 1, 2.5);
        for (const [ri, [rx, rz]] of [[1, [0.062, 0.062]], [2, [-0.062, 0.062]], [3, [0.062, -0.062]], [4, [-0.062, -0.062]]]) {
            const rib = makeMesh(`lantern_cage_rib_${ri}`, cageRibGeo, matIron);
            rib.position.set(lx + rx, ly - 0.01, lz + rz);
            animGroup.add(rib);
        }
        cageRibGeo.dispose();
    }

    // 7. Standard 2m Modular Snap Sockets & OBB Walkable Ramp Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('entry_port', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_floor'] });
    addSocket('exit_port', animGroup, [0, L.stairH, -1.0], [0, Math.PI, 0], { accepts: ['modular_floor'] });

    const rampLen = Math.hypot(L.runD, L.stairH);
    addCollider({
        name: 'col_stair_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH * 0.5 - 0.08, 0],
        rot: [L.slopeAngle, 0, 0],
        halfExtents: [L.width * 0.5, 0.14, rampLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_rear_support',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH * 0.5, L.rearPostZ],
        halfExtents: [L.width * 0.49, L.stairH * 0.5, 0.14],
        layer: 'architecture'
    });
    for (const sgn of activeSides) {
        const tag = sgn > 0 ? 'l' : 'r';
        addCollider({
            name: `col_railing_${tag}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * L.newelX, L.stairH * 0.5 + 0.42, 0],
            rot: [L.slopeAngle, 0, 0],
            halfExtents: [0.07, 0.46, rampLen * 0.5],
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
        alignMode: 'locked',
        rigMetrics: {}
    });
}