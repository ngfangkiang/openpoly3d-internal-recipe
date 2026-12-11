// Asset: modular_wood_post | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (static_diorama) | 2.000m Grid-Locked Timber Post & Rail Section
// Features: Stone plinth, forged iron straps, mortised 2m flush rails, optional hanging lantern

export const meta = {
    id: 'modular_wood_post',
    name: 'Modular Wood Post',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.0,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['modular_2m_snap', 'boundary_fence', 'tiling_wall', 'night_lantern'],
    sceneTags: ['wood', 'post', 'fence', 'modular', 'boundary', 'timber', 'village', 'cozy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'weathered_pine', 'dark_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        postHeight: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.0, step: 0.2 },
        railRows: { type: 'number', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'pyramid_cap', options: ['pyramid_cap', 'flat_iron_cap', 'chamfer_crown'] },
        hasLanternBracket: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Oak Lantern Post',
            values: { colorway: 'warm_oak', accentColor: '', postHeight: 1.6, railRows: 2, topTrimStyle: 'pyramid_cap', hasLanternBracket: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Pine Rail Post',
            values: { colorway: 'weathered_pine', accentColor: '', postHeight: 1.2, railRows: 2, topTrimStyle: 'flat_iron_cap', hasLanternBracket: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Cedar 3-Rail Post',
            values: { colorway: 'dark_cedar', accentColor: '', postHeight: 2.0, railRows: 3, topTrimStyle: 'chamfer_crown', hasLanternBracket: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Trail Post Night',
            values: { colorway: 'warm_oak', accentColor: '#FF9E2C', postHeight: 1.8, railRows: 2, topTrimStyle: 'pyramid_cap', hasLanternBracket: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Pine 3-Rail Iron Cap',
            values: { colorway: 'weathered_pine', accentColor: '#00E5FF', postHeight: 1.4, railRows: 3, topTrimStyle: 'flat_iron_cap', hasLanternBracket: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_wood_gate', 'modular_wood_corner_post', 'modular_stone_low_wall', 'wooden_waypost_sign'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'weathered_pine', 'dark_cedar'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const postHeight = clamp(options.postHeight, 1.2, 2.0, 1.6);
    const railRows = clampInt(options.railRows, 2, 3, 2);
    const topTrimStyle = pick(options.topTrimStyle, ['pyramid_cap', 'flat_iron_cap', 'chamfer_crown'], 'pyramid_cap');
    const hasLanternBracket = options.hasLanternBracket !== undefined ? Boolean(options.hasLanternBracket) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, postHeight, railRows, topTrimStyle, hasLanternBracket, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_oak: { post: '#9C6B3F', rail: '#7A512E', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
        weathered_pine: { post: '#A88966', rail: '#7E674E', stone: '#868D96', iron: '#434B54', brass: '#C8A35A', glow: '#FF9E2C' },
        dark_cedar: { post: '#6E4726', rail: '#50321B', stone: '#68707A', iron: '#30363E', brass: '#D9A74E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.65, 2.4);
    const capHeight = topTrimStyle === 'flat_iron_cap' ? 0.08 : 0.16;

    const L = strictLayout({
        spanW: 2.0,
        postH: postHeight,
        postW: 0.22,
        postD: 0.22,
        plinthW: 0.38,
        plinthH: 0.16,
        plinthCollarW: 0.31,
        plinthCollarH: 0.06,
        capH: capHeight,
        railH: 0.105,
        railD: 0.082,
        stakeX: 0.56,
        stakeW: 0.096,
        stakeD: 0.114,
        railBotY: 0.38,
        railTopY: Math.min(postHeight - 0.34, 1.24),
        lanternArmX: 0.34,
        lanternAnchorY: postHeight - 0.26,
        rRivet: 0.014,
        rFinial: 0.044,
        rLantern: 0.068
    });

    const matPostWood = makeMat('mat_post_wood', 'wood_natural', {
        color: pal.post,
        roughness: 0.72,
        metalness: 0.02,
        aoYRange: [0, L.postH],
        microTexture: true,
        microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matRailWood = makeMat('mat_rail_wood', 'wood_natural', {
        color: pal.rail,
        roughness: 0.78,
        metalness: 0.02,
        aoYRange: [0, L.postH],
        microTexture: true,
        microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.postH]
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.12,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_post_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#5A3A22';
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.72, h * 0.54);
        ctx.lineTo(w * 0.5, h * 0.76);
        ctx.lineTo(w * 0.28, h * 0.54);
        ctx.closePath();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N', w * 0.5, h * 0.52, w * 0.45);
        for (const [nx, ny] of [[42, 42], [w - 42, 42], [42, h - 42], [w - 42, h - 42]]) {
            ctx.beginPath();
            ctx.arc(nx, ny, 9, 0, Math.PI * 2);
            ctx.fillStyle = '#3A414A';
            ctx.fill();
        }
    }, { width: 256, height: 256, roughness: 0.64, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_post_wood) matByName.mat_post_wood.color.set(p.post);
        if (matByName.mat_rail_wood) matByName.mat_rail_wood.color.set(p.rail);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_lantern_core, g, 0.25);
            setNightEmissive(matByName.mat_lantern_core, g, 1.65);
        }
    });

    // 1. Stone Plinth Footing & Corner Bolsters
    const plinthBase = markNamedPart(makeMesh(
        'plinth_stone_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.022, 2, smoothVal, 0.92)),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthCollar = markNamedPart(makeMesh(
        'plinth_stone_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthCollarW, L.plinthCollarH, L.plinthCollarW, 0.014, 2, smoothVal, 0.94)),
        matStone
    ));
    plinthCollar.position.set(0, L.plinthH + L.plinthCollarH * 0.5 - 0.01, 0);
    animGroup.add(plinthCollar);

    const bolsterGeo = makeRoundedBox(0.085, 0.095, 0.085, 0.012, 1, smoothVal, 0.78);
    for (const [tag, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
        const bolster = makeMesh(`plinth_corner_bolster_${tag}`, bolsterGeo, matStone);
        bolster.position.set(sx * (L.plinthW * 0.5 - 0.048), 0.048, sz * (L.plinthW * 0.5 - 0.048));
        animGroup.add(bolster);
    }
    bolsterGeo.dispose();

    // 2. Hero Central Timber Post Shaft
    const shaftBotY = L.plinthH - 0.02;
    const shaftTopY = L.postH - L.capH;
    const shaftH = shaftTopY - shaftBotY;
    const postShaft = markNamedPart(makeMesh(
        'post_main_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.postW, shaftH, L.postD, 0.020, 2, smoothVal, 0.97)),
        matPostWood
    ));
    postShaft.position.set(0, shaftBotY + shaftH * 0.5, 0);
    animGroup.add(postShaft);

    // Front Trail Plaque Board + Surface Decal, Back Iron Spine Plate
    const plaqueY = shaftTopY - 0.24;
    const signBoard = markNamedPart(makeMesh(
        'post_sign_board',
        makeRoundedBox(0.155, 0.175, 0.024, 0.008, 1, smoothVal),
        matRailWood
    ));
    signBoard.position.set(0, plaqueY, L.postD * 0.5 + 0.004);
    animGroup.add(signBoard);
    mountSurfaceDecal('post_trail_plaque', signBoard, decalCrest, [0.135, 0.155], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const backSpine = markNamedPart(makeMesh(
        'post_back_iron_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068, shaftH * 0.58, 0.022, 0.007, 1, 2.5)),
        matIron
    ));
    backSpine.position.set(0, shaftBotY + shaftH * 0.52, -(L.postD * 0.5 + 0.004));
    animGroup.add(backSpine);

    // 3. Forged Iron Post Collars & Chunky 1.5x Rivets
    const collarYs = [shaftBotY + 0.10, shaftTopY - 0.06];
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032, 0.064, L.postD + 0.032, 0.010, 1, 2.6));
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.018, 7);
    rivetGeo.rotateX(Math.PI * 0.5);

    let rivetIdx = 0;
    for (let ci = 0; ci < collarYs.length; ci++) {
        const cy = collarYs[ci];
        const collar = markNamedPart(makeMesh(`post_iron_collar_${ci === 0 ? 'bot' : 'top'}`, collarGeo, matIron));
        collar.position.set(0, cy, 0);
        animGroup.add(collar);

        for (const sz of [1, -1]) {
            for (const sx of [-1, 1]) {
                rivetIdx += 1;
                const rivet = makeMesh(`post_rivet_${rivetIdx}`, rivetGeo, matBrass);
                rivet.position.set(sx * 0.064, cy, sz * (L.postD * 0.5 + 0.018));
                animGroup.add(rivet);
            }
        }
    }
    collarGeo.dispose();
    rivetGeo.dispose();

    // 4. Sculpted Top Cap (Driven by topTrimStyle)
    const capNeck = markNamedPart(makeMesh(
        'post_cap_neck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.048, 0.042, L.postD + 0.048, 0.010, 1, smoothVal)),
        matRailWood
    ));
    capNeck.position.set(0, shaftTopY + 0.014, 0);
    animGroup.add(capNeck);

    if (topTrimStyle === 'pyramid_cap') {
        const pyrGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.088, 0.088, L.postD + 0.088, 0.014, 2, 2.3, 0.34));
        const pyrCap = markNamedPart(makeMesh('post_cap_head', pyrGeo, matPostWood));
        pyrCap.position.set(0, shaftTopY + 0.072, 0);
        animGroup.add(pyrCap);

        const finGeo = makeLatheProfile([
            [0, 0],
            [L.rFinial * 0.72, 0.008],
            [L.rFinial, 0.032],
            [L.rFinial * 0.85, 0.056],
            [L.rFinial * 0.32, 0.072],
            [0, 0.078]
        ], 10);
        const finial = markNamedPart(makeMesh('post_cap_finial', finGeo, matBrass));
        finial.position.set(0, shaftTopY + 0.106, 0);
        animGroup.add(finial);
    } else if (topTrimStyle === 'flat_iron_cap') {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.076, 0.046, L.postD + 0.076, 0.012, 2, 2.5, 0.90));
        const ironCap = markNamedPart(makeMesh('post_cap_head', plateGeo, matIron));
        ironCap.position.set(0, shaftTopY + 0.050, 0);
        animGroup.add(ironCap);

        const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.026, 0.085, 0.008, 1, 2.4));
        const boss = markNamedPart(makeMesh('post_cap_finial', bossGeo, matBrass));
        boss.position.set(0, shaftTopY + 0.078, 0);
        animGroup.add(boss);
    } else {
        const crownLow = markNamedPart(makeMesh(
            'post_cap_head',
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.095, 0.068, L.postD + 0.095, 0.014, 2, smoothVal, 0.86)),
            matPostWood
        ));
        crownLow.position.set(0, shaftTopY + 0.062, 0);
        animGroup.add(crownLow);

        const crownFinial = markNamedPart(makeMesh(
            'post_cap_finial',
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 0.62, 0.072, L.postD * 0.62, 0.014, 2, smoothVal, 0.56)),
            matBrass
        ));
        crownFinial.position.set(0, shaftTopY + 0.124, 0);
        animGroup.add(crownFinial);
    }

    // 5. Seamless 2.000m Horizontal Timber Rails (Flat X-Ends at x = +-1.000m)
    const railYs = [];
    for (let i = 0; i < railRows; i++) {
        const t = railRows === 1 ? 0.5 : i / (railRows - 1);
        railYs.push(L.railBotY + t * (L.railTopY - L.railBotY));
    }

    const railGeo = makeRoundedBox(L.spanW, L.railH, L.railD, 0.012, {
        segments: 2,
        smoothness: smoothVal,
        flatAxes: ['x']
    });
    const tenonClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, L.railH + 0.026, L.railD + 0.024, 0.008, 1, 2.6));

    for (let ri = 0; ri < railYs.length; ri++) {
        const ry = railYs[ri];
        const rail = markNamedPart(makeMesh(`rail_bar_${ri + 1}`, railGeo, matRailWood));
        rail.position.set(0, ry, 0);
        animGroup.add(rail);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const clampMesh = makeMesh(`rail_tenon_collar_${tag}_${ri + 1}`, tenonClampGeo, matIron);
            clampMesh.position.set(sgn * (L.postW * 0.5 + 0.022), ry, 0);
            animGroup.add(clampMesh);
        }
    }
    railGeo.dispose();
    tenonClampGeo.dispose();

    // 6. Diagonal Timber Knee Braces & Intermediate Fence Stakes (Inboard of |x| <= 0.85m)
    const braceBotY = railYs[0] + 0.05;
    const braceTopY = railYs[railYs.length - 1] - 0.01;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `brace_strut_${tag}`,
            [sgn * (L.postW * 0.42), braceBotY, 0],
            [sgn * 0.44, braceTopY, 0],
            [0.030, 0.026],
            matPostWood,
            { embed: 0.022, radialSeg: 8, parent: animGroup }
        );
    }

    const stakeH = L.railTopY + 0.16;
    const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stakeW, stakeH, L.stakeD, 0.014, 2, smoothVal, 0.90));
    const stakeFootGeo = makeRoundedBox(L.stakeW + 0.032, 0.075, L.stakeD + 0.032, 0.010, 1, smoothVal);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tiltZ = (rand() - 0.5) * 0.035;
        const stake = markNamedPart(makeMesh(`picket_stake_${tag}`, stakeGeo, matPostWood));
        stake.position.set(sgn * L.stakeX, stakeH * 0.5, 0);
        stake.rotation.z = tiltZ;
        animGroup.add(stake);

        const stakeFoot = makeMesh(`picket_stake_foot_${tag}`, stakeFootGeo, matIron);
        stakeFoot.position.set(sgn * L.stakeX, 0.038, 0);
        animGroup.add(stakeFoot);
    }
    stakeGeo.dispose();
    stakeFootGeo.dispose();

    // 7. Optional Asymmetric Hanging Lantern Bracket (+X Side, Inboard of x = 0.52m)
    if (hasLanternBracket) {
        const wallMount = markNamedPart(makeMesh(
            'lantern_mount_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.22, 0.078, 0.008, 1, 2.5)),
            matIron
        ));
        wallMount.position.set(L.postW * 0.5 + 0.006, L.lanternAnchorY - 0.06, 0);
        animGroup.add(wallMount);

        makeStrutBetween(
            'lantern_arm_top',
            [L.postW * 0.46, L.lanternAnchorY, 0],
            [L.lanternArmX + 0.02, L.lanternAnchorY, 0],
            0.016,
            matIron,
            { embed: 0.018, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            'lantern_arm_brace',
            [L.postW * 0.46, L.lanternAnchorY - 0.14, 0],
            [L.lanternArmX - 0.06, L.lanternAnchorY - 0.006, 0],
            0.012,
            matIron,
            { embed: 0.016, radialSeg: 7, parent: animGroup }
        );

        const hookRingGeo = new THREE.TorusGeometry(0.022, 0.006, 6, 12);
        const hookRing = makeMesh('lantern_hook_ring', hookRingGeo, matBrass);
        hookRing.position.set(L.lanternArmX, L.lanternAnchorY - 0.026, 0);
        animGroup.add(hookRing);
        hookRingGeo.dispose();

        const lanCenterY = L.lanternAnchorY - 0.145;
        const hoodGeo = makeLatheProfile([
            [0, 0.078],
            [0.022, 0.072],
            [L.rLantern * 1.18, 0.018],
            [L.rLantern * 1.18, 0],
            [0, 0]
        ], 10);
        const lanHood = markNamedPart(makeMesh('lantern_hood', hoodGeo, matIron));
        lanHood.position.set(L.lanternArmX, lanCenterY + 0.048, 0);
        animGroup.add(lanHood);

        const baseGeo = makeLatheProfile([
            [0, 0],
            [L.rLantern * 0.88, 0.008],
            [L.rLantern * 1.04, 0.032],
            [0, 0.036]
        ], 10);
        const lanBase = markNamedPart(makeMesh('lantern_base', baseGeo, matIron));
        lanBase.position.set(L.lanternArmX, lanCenterY - 0.095, 0);
        animGroup.add(lanBase);

        const glassGeo = new THREE.CylinderGeometry(L.rLantern * 0.86, L.rLantern * 0.72, 0.112, 10);
        const lanGlass = makeMesh('lantern_glass', glassGeo, matGlass, false);
        lanGlass.position.set(L.lanternArmX, lanCenterY - 0.006, 0);
        animGroup.add(lanGlass);
        glassGeo.dispose();

        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));
        const lanCore = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matGlow, false));
        lanCore.position.set(L.lanternArmX, lanCenterY - 0.012, 0);
        animGroup.add(lanCore);

        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci + 0.5) * Math.PI * 0.5;
            const cx = Math.cos(ang) * L.rLantern * 0.96;
            const cz = Math.sin(ang) * L.rLantern * 0.96;
            makeStrutBetween(
                `lantern_cage_bar_${ci + 1}`,
                [L.lanternArmX + cx, lanCenterY - 0.068, cz],
                [L.lanternArmX + cx, lanCenterY + 0.056, cz],
                0.006,
                matBrass,
                { embed: 0.010, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // 8. Standard 2m Modular Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('post_top', animGroup, [0, L.postH, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_post_main',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.postH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.postH * 0.5, L.plinthW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_fence_rails',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.railBotY + L.railTopY) * 0.5, 0],
        halfExtents: [L.spanW * 0.5, (L.railTopY - L.railBotY + L.railH) * 0.5, L.stakeD * 0.5],
        layer: 'architecture'
    });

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