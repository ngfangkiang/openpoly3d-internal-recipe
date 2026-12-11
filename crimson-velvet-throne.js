// Asset: crimson_velvet_throne | Pack: interior | OpenPoly3D V1.0 Recipe
// Royal vinyl-chibi sculpted crimson velvet throne with carved mahogany frame, gilded filigree, tufted upholstery, heraldic medallions, and optional crown crest & crystal sconces.

export const meta = {
    id: 'crimson_velvet_throne',
    name: 'Crimson Velvet Throne',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'royal_throne', 'diorama_focal'],
    sceneTags: ['throne', 'royal', 'crimson', 'velvet', 'gilded', 'furniture', 'seating', 'castle', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'imperial_sapphire', 'obsidian_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backHeight: { type: 'number', group: 'proportion', default: 1.68, min: 1.35, max: 2.05, step: 0.10 },
        hasCrownCanopy: { type: 'boolean', group: 'structure', default: true },
        hasSideLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Royal Crimson Sovereign', values: { colorway: 'royal_crimson', accentColor: '', backHeight: 1.68, hasCrownCanopy: true, hasSideLanterns: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Council Seat', values: { colorway: 'royal_crimson', accentColor: '', backHeight: 1.35, hasCrownCanopy: false, hasSideLanterns: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Imperial High Seat', values: { colorway: 'imperial_sapphire', accentColor: '', backHeight: 2.05, hasCrownCanopy: true, hasSideLanterns: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Candlelit Obsidian Throne', values: { colorway: 'obsidian_amethyst', accentColor: '#FF3B6B', backHeight: 1.78, hasCrownCanopy: true, hasSideLanterns: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sapphire Crowned Seat', values: { colorway: 'imperial_sapphire', accentColor: '#00E5FF', backHeight: 1.55, hasCrownCanopy: true, hasSideLanterns: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['gilded_royal_footstool', 'ornate_castle_candelabra', 'heraldic_wall_tapestry', 'royal_velvet_carpet_runner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'imperial_sapphire', 'obsidian_amethyst'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backHeight = clamp(options.backHeight, 1.35, 2.05, 1.68);
    const hasCrownCanopy = options.hasCrownCanopy !== undefined ? Boolean(options.hasCrownCanopy) : true;
    const hasSideLanterns = options.hasSideLanterns !== undefined ? Boolean(options.hasSideLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, backHeight, hasCrownCanopy, hasSideLanterns, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_crimson: { velvet: '#8F172A', velvetTrim: '#5B0C1B', wood: '#4E2918', gold: '#D8A642', goldDark: '#9A6F26', gem: '#FF3B6B', glass: '#FFF3D6' },
        imperial_sapphire: { velvet: '#1D3E78', velvetTrim: '#11254D', wood: '#432A1B', gold: '#DFB24E', goldDark: '#A0782C', gem: '#00E5FF', glass: '#E5F7FF' },
        obsidian_amethyst: { velvet: '#4A1D5E', velvetTrim: '#2D0F3B', wood: '#2B252E', gold: '#C99B49', goldDark: '#7C5D2A', gem: '#FF9E2C', glass: '#FFEED4' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;
    const glowHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        seatW: 0.78 * S,
        seatD: 0.66 * S,
        seatH: 0.46 * S,
        apronH: 0.13 * S,
        apronY: 0.315 * S,
        cushionH: 0.115 * S,
        legH: 0.30 * S,
        legX: 0.31 * S,
        legZ: 0.25 * S,
        stretcherY: 0.115 * S,
        backW: 0.74 * S,
        backH: backHeight * S,
        backThick: 0.105 * S,
        backZ: -0.265 * S,
        armH: 0.71 * S,
        armX: 0.335 * S,
        rPost: 0.040 * S,
        rButton: 0.015 * S,
        rMedallion: 0.095 * S,
        rGem: 0.044 * S,
        hasCrownCanopy,
        hasSideLanterns
    });

    const smooth = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.35);

    const matVelvet = makeMat('mat_throne_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm', aoBottom: 0.68, aoTop: 1.06
    });
    const matVelvetTrim = makeMat('mat_throne_velvet_trim', 'secondary_trim', {
        color: pal.velvetTrim, roughness: 0.80, metalness: 0.04,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matWood = makeMat('mat_throne_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.04,
        microKind: 'wood', aoMode: 'warm'
    });
    const matGold = makeMat('mat_throne_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGoldDark = makeMat('mat_throne_gold_dark', 'metal_hardware', {
        color: pal.goldDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGem = makeMat('mat_throne_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGlass = makeMat('mat_throne_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.44, depthWrite: false
    });

    const matCrestDecal = makeCanvasDecal('mat_throne_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.velvetTrim, primaryColor: pal.gold, accentColor: glowHex, transparentBg: false
        });
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = Math.round(w * 0.045);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        ctx.moveTo(w * 0.30, h * 0.60);
        ctx.lineTo(w * 0.34, h * 0.36);
        ctx.lineTo(w * 0.43, h * 0.47);
        ctx.lineTo(w * 0.50, h * 0.30);
        ctx.lineTo(w * 0.57, h * 0.47);
        ctx.lineTo(w * 0.66, h * 0.36);
        ctx.lineTo(w * 0.70, h * 0.60);
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(w * 0.30, h * 0.63, w * 0.40, h * 0.07);
    }, { size: 512, roughness: 0.35, metalness: 0.35, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_throne_velvet) matByName.mat_throne_velvet.color.set(p.velvet);
        if (matByName.mat_throne_velvet_trim) matByName.mat_throne_velvet_trim.color.set(p.velvetTrim);
        if (matByName.mat_throne_wood) matByName.mat_throne_wood.color.set(p.wood);
        if (matByName.mat_throne_gold) matByName.mat_throne_gold.color.set(p.gold);
        if (matByName.mat_throne_gold_dark) matByName.mat_throne_gold_dark.color.set(p.goldDark);
        if (matByName.mat_throne_glass) matByName.mat_throne_glass.color.set(p.glass);
        if (matByName.mat_throne_gem) {
            matByName.mat_throne_gem.color.set(g);
            setDayEmissive(matByName.mat_throne_gem, g, 0.22);
            setNightEmissive(matByName.mat_throne_gem, g, 1.45);
        }
    });

    const seatColliderNodes = [];
    const backColliderNodes = [];

    // 1. Turned Baluster Legs, Gilded Claw Ferrules & H-Stretcher Base
    const legGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.044 * S, 0.035 * S], [0.028 * S, 0.075 * S],
        [0.042 * S, 0.135 * S], [0.032 * S, 0.185 * S], [0.046 * S, 0.245 * S],
        [0.042 * S, L.legH], [0, L.legH]
    ], 12);
    const pawGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.052 * S, 0.025 * S], [0.044 * S, 0.052 * S],
        [0.034 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legX;
            const lz = sz * L.legZ;
            const leg = markNamedPart(makeMesh(`throne_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const paw = makeMesh(`throne_paw_ferrule_${tag}`, pawGeo, matGold);
            paw.position.set(lx, 0, lz);
            animGroup.add(leg, paw);
            seatColliderNodes.push(leg);
        }
        makeStrutBetween(
            `throne_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.legX, L.stretcherY, -L.legZ],
            [sx * L.legX, L.stretcherY, L.legZ],
            0.022 * S, matWood, { parent: animGroup, embed: 0.02 * S, radialSeg: 10 }
        );
    }
    legGeo.dispose();
    pawGeo.dispose();

    makeStrutBetween(
        'throne_stretcher_cross',
        [-L.legX, L.stretcherY, 0],
        [L.legX, L.stretcherY, 0],
        0.024 * S, matGoldDark, { parent: animGroup, embed: 0.022 * S, radialSeg: 10 }
    );
    const bossGeo = makeLatheProfile([
        [0, -0.024 * S], [0.046 * S, -0.020 * S], [0.058 * S, 0],
        [0.046 * S, 0.020 * S], [0, 0.024 * S]
    ], 12);
    const centerBoss = makeMesh('throne_stretcher_boss', bakeConvexEdgeHighlight(bossGeo), matGold);
    centerBoss.position.set(0, L.stretcherY, 0);
    animGroup.add(centerBoss);

    // 2. Carved Seat Apron, Gilded Moldings, Valance & Plush Tufted Velvet Cushion
    const apron = markNamedPart(makeMesh(
        'throne_seat_apron',
        makeRoundedBox(L.seatW, L.apronH, L.seatD, 0.022 * S, 2, smooth),
        matWood
    ));
    apron.position.set(0, L.apronY, 0);
    animGroup.add(apron);
    seatColliderNodes.push(apron);

    const apronTrimBot = makeMesh(
        'throne_apron_trim_bot',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.022 * S, 0.026 * S, L.seatD + 0.022 * S, 0.009 * S, 2, 2.5)),
        matGold
    );
    apronTrimBot.position.set(0, L.apronY - L.apronH * 0.5 + 0.014 * S, 0);
    const apronTrimTop = makeMesh(
        'throne_apron_trim_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.018 * S, 0.024 * S, L.seatD + 0.018 * S, 0.008 * S, 2, 2.5)),
        matGold
    );
    apronTrimTop.position.set(0, L.apronY + L.apronH * 0.5 - 0.012 * S, 0);
    animGroup.add(apronTrimBot, apronTrimTop);

    const valancePts = [
        [-0.27 * S, 0.025 * S], [0.27 * S, 0.025 * S], [0.25 * S, -0.032 * S],
        [0.14 * S, -0.022 * S], [0.06 * S, -0.055 * S], [0, -0.068 * S],
        [-0.06 * S, -0.055 * S], [-0.14 * S, -0.022 * S], [-0.25 * S, -0.032 * S]
    ];
    const frontValance = makeMesh(
        'throne_front_valance',
        bakeConvexEdgeHighlight(makeBeveledExtrude(valancePts, 0.026 * S, 0.007 * S, { cornerRadius: 0.012 * S, bevelSegments: 2 })),
        matGold
    );
    frontValance.position.set(0, L.apronY - L.apronH * 0.5 - 0.004 * S, L.seatD * 0.5 - 0.002 * S);
    animGroup.add(frontValance);

    const cushionW = L.seatW - 0.11 * S;
    const cushionD = L.seatD - 0.08 * S;
    const seatCushion = markNamedPart(makeMesh(
        'throne_seat_cushion',
        makeRoundedBox(cushionW, L.cushionH, cushionD, 0.048 * S, 3, 2.18),
        matVelvet
    ));
    seatCushion.position.set(0, L.seatH - L.cushionH * 0.5, 0.025 * S);
    animGroup.add(seatCushion);
    seatColliderNodes.push(seatCushion);

    const hwC = cushionW * 0.47;
    const hdC = cushionD * 0.46;
    const pipingPts = [
        [-hwC, L.seatH - 0.028 * S, 0.025 * S + hdC],
        [0, L.seatH - 0.026 * S, 0.025 * S + hdC + 0.012 * S],
        [hwC, L.seatH - 0.028 * S, 0.025 * S + hdC],
        [hwC, L.seatH - 0.028 * S, 0.025 * S - hdC],
        [-hwC, L.seatH - 0.028 * S, 0.025 * S - hdC]
    ];
    const seatPiping = makeMesh(
        'throne_seat_piping',
        makeTaperedTube(pipingPts, 0.011 * S, 24, 8, { closed: true }),
        matGoldDark
    );
    animGroup.add(seatPiping);

    const btnGeo = makeLatheProfile([
        [0, 0], [L.rButton, 0], [L.rButton * 0.92, 0.008 * S], [0, 0.013 * S]
    ], 10);
    for (const [ix, bx] of [-0.16 * S, 0, 0.16 * S].entries()) {
        for (const [iz, bz] of [-0.07 * S, 0.11 * S].entries()) {
            const btn = makeMesh(`throne_seat_tuft_${ix}_${iz}`, btnGeo, matGold);
            btn.position.set(bx, L.seatH - 0.005 * S, bz);
            animGroup.add(btn);
        }
    }

    const tasselGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.005 * S], [0.016 * S, 0.055 * S], [0.022 * S, 0.070 * S],
        [0.012 * S, 0.088 * S], [0, 0.095 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tassel = makeMesh(`throne_front_tassel_${sgn > 0 ? 'l' : 'r'}`, tasselGeo, matGold);
        tassel.position.set(sgn * (L.seatW * 0.5 - 0.04 * S), L.apronY - 0.095 * S, L.seatD * 0.5 + 0.006 * S);
        animGroup.add(tassel);
    }
    tasselGeo.dispose();

    // 3. Sculpted Armrests, Velvet Arm Pads & Turned Front Supports
    const armSupportGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.026 * S, 0.06 * S], [0.038 * S, 0.15 * S],
        [0.024 * S, 0.24 * S], [0.036 * S, 0.31 * S], [0, 0.31 * S]
    ], 12);
    const armScrollGeo = makeLatheProfile([
        [0, -0.044 * S], [0.046 * S, -0.040 * S], [0.052 * S, 0],
        [0.046 * S, 0.040 * S], [0, 0.044 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * L.armX;
        const armRail = markNamedPart(makeMesh(
            `throne_arm_rail_${tag}`,
            makeRoundedBox(0.095 * S, 0.064 * S, L.seatD - 0.06 * S, 0.022 * S, 2, smooth),
            matWood
        ));
        armRail.position.set(ax, L.armH - 0.032 * S, 0.01 * S);

        const armScroll = makeMesh(`throne_arm_volute_${tag}`, bakeConvexEdgeHighlight(armScrollGeo), matGold);
        armScroll.rotation.z = Math.PI * 0.5;
        armScroll.position.set(ax, L.armH - 0.032 * S, L.seatD * 0.5 - 0.02 * S);

        const armPad = markNamedPart(makeMesh(
            `throne_arm_pad_${tag}`,
            makeRoundedBox(0.082 * S, 0.042 * S, L.seatD - 0.18 * S, 0.020 * S, 2, 2.18),
            matVelvet
        ));
        armPad.position.set(ax, L.armH + 0.008 * S, -0.01 * S);

        const armSupport = makeMesh(`throne_arm_support_${tag}`, armSupportGeo, matWood);
        armSupport.position.set(ax, L.apronY + L.apronH * 0.35, L.seatD * 0.5 - 0.08 * S);

        const armCollar = makeMesh(
            `throne_arm_collar_${tag}`,
            makeRoundedBox(0.088 * S, 0.024 * S, 0.088 * S, 0.008 * S, 1, 2.5),
            matGold
        );
        armCollar.position.set(ax, L.armH - 0.065 * S, L.seatD * 0.5 - 0.08 * S);

        const sidePanel = makeMesh(
            `throne_side_panel_${tag}`,
            makeRecessedPanel(0.042 * S, L.armH - L.apronY - 0.10 * S, L.seatD - 0.18 * S, 0.028 * S, 0.014 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        );
        sidePanel.position.set(ax, (L.armH + L.apronY) * 0.5 - 0.02 * S, -0.02 * S);

        animGroup.add(armRail, armScroll, armPad, armSupport, armCollar, sidePanel);
        seatColliderNodes.push(armRail, armPad);
    }
    armSupportGeo.dispose();
    armScrollGeo.dispose();

    // 4. Tall Arched Royal Backrest (Front Plush Tufting + Rear Wainscoting)
    const backSpanH = L.backH - L.apronY;
    const hwB = L.backW * 0.5;
    const archStart = backSpanH - 0.28 * S;
    const backFramePts = [
        [-hwB, 0], [hwB, 0], [hwB, archStart],
        [hwB * 0.84, backSpanH - 0.14 * S],
        [hwB * 0.48, backSpanH - 0.04 * S],
        [0, backSpanH],
        [-hwB * 0.48, backSpanH - 0.04 * S],
        [-hwB * 0.84, backSpanH - 0.14 * S],
        [-hwB, archStart]
    ];
    const backFrame = markNamedPart(makeMesh(
        'throne_back_frame',
        makeBeveledExtrude(backFramePts, L.backThick, 0.016 * S, { cornerRadius: 0.024 * S, bevelSegments: 2 }),
        matWood
    ));
    backFrame.position.set(0, L.apronY, L.backZ);
    animGroup.add(backFrame);
    backColliderNodes.push(backFrame);

    const trimInset = 0.052 * S;
    const hwT = hwB - trimInset;
    const backGoldPts = [
        [-hwT, 0.08 * S], [hwT, 0.08 * S], [hwT, archStart - 0.02 * S],
        [hwT * 0.82, backSpanH - 0.17 * S],
        [hwT * 0.45, backSpanH - 0.08 * S],
        [0, backSpanH - 0.045 * S],
        [-hwT * 0.45, backSpanH - 0.08 * S],
        [-hwT * 0.82, backSpanH - 0.17 * S],
        [-hwT, archStart - 0.02 * S]
    ];
    const backGoldFrame = makeMesh(
        'throne_back_gold_molding',
        bakeConvexEdgeHighlight(makeBeveledExtrude(backGoldPts, 0.026 * S, 0.008 * S, { cornerRadius: 0.020 * S, bevelSegments: 2 })),
        matGold
    );
    backGoldFrame.position.set(0, L.apronY, L.backZ + L.backThick * 0.5 + 0.004 * S);
    animGroup.add(backGoldFrame);

    const cushionInset = 0.088 * S;
    const hwV = hwB - cushionInset;
    const backVelvetPts = [
        [-hwV, 0.11 * S], [hwV, 0.11 * S], [hwV, archStart - 0.04 * S],
        [hwV * 0.80, backSpanH - 0.20 * S],
        [hwV * 0.44, backSpanH - 0.12 * S],
        [0, backSpanH - 0.085 * S],
        [-hwV * 0.44, backSpanH - 0.12 * S],
        [-hwV * 0.80, backSpanH - 0.20 * S],
        [-hwV, archStart - 0.04 * S]
    ];
    const backCushion = markNamedPart(makeMesh(
        'throne_back_velvet_cushion',
        makeBeveledExtrude(backVelvetPts, 0.056 * S, 0.022 * S, { cornerRadius: 0.022 * S, bevelSegments: 2 }),
        matVelvet
    ));
    backCushion.position.set(0, L.apronY, L.backZ + L.backThick * 0.5 + 0.018 * S);
    animGroup.add(backCushion);
    backColliderNodes.push(backCushion);

    const tuftStartY = L.seatH + 0.14 * S;
    const tuftEndY = L.backH - 0.36 * S;
    const tuftRows = 3;
    for (let r = 0; r < tuftRows; r++) {
        const ty = tuftStartY + (tuftEndY - tuftStartY) * (r / Math.max(1, tuftRows - 1));
        const rowXs = r % 2 === 0 ? [-0.15 * S, 0, 0.15 * S] : [-0.085 * S, 0.085 * S];
        for (const [ci, tx] of rowXs.entries()) {
            const bTuft = makeMesh(`throne_back_tuft_${r}_${ci}`, btnGeo, matGold);
            bTuft.rotation.x = Math.PI * 0.5;
            bTuft.position.set(tx, ty, L.backZ + L.backThick * 0.5 + 0.045 * S);
            animGroup.add(bTuft);
        }
    }
    btnGeo.dispose();

    // Front Heraldic Crest Medallion + 512px Circular Decal
    const medGeo = makeLatheProfile([
        [0, 0], [L.rMedallion * 1.08, 0], [L.rMedallion * 1.12, 0.012 * S],
        [L.rMedallion, 0.024 * S], [0, 0.024 * S]
    ], 18);
    const frontMedallion = markNamedPart(makeMesh('throne_front_crest_medallion', bakeConvexEdgeHighlight(medGeo), matGold));
    frontMedallion.rotation.x = Math.PI * 0.5;
    frontMedallion.position.set(0, L.backH - 0.24 * S, L.backZ + L.backThick * 0.5 + 0.036 * S);
    animGroup.add(frontMedallion);

    mountSurfaceDecal(
        'throne_front_heraldry_decal', frontMedallion, matCrestDecal,
        [L.rMedallion * 1.72, L.rMedallion * 1.72],
        { face: '+z', shape: 'circle', surfaceOffset: 0.0045 }
    );

    // Rear Ornate Wainscoting & Royal Seal (Back 3/4 Polish)
    const rearPanelH = (L.backH - L.seatH) * 0.72;
    const rearPanelY = L.seatH + rearPanelH * 0.5 + 0.04 * S;
    const rearWainscot = markNamedPart(makeMesh(
        'throne_rear_wainscoting',
        makeRecessedPanel(L.backW * 0.72, rearPanelH, 0.032 * S, 0.038 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    ));
    rearWainscot.position.set(0, rearPanelY, L.backZ - L.backThick * 0.5 - 0.010 * S);
    animGroup.add(rearWainscot);

    for (const sgn of [-1, 1]) {
        const rearRib = makeMesh(
            `throne_rear_gilded_rib_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.024 * S, rearPanelH - 0.08 * S, 0.018 * S, 0.005 * S, 1, 2.5),
            matGoldDark
        );
        rearRib.position.set(sgn * (L.backW * 0.16), rearPanelY, L.backZ - L.backThick * 0.5 - 0.018 * S);
        animGroup.add(rearRib);
    }

    const rearMedallion = makeMesh('throne_rear_royal_seal', bakeConvexEdgeHighlight(medGeo), matGold);
    rearMedallion.rotation.x = -Math.PI * 0.5;
    rearMedallion.position.set(0, L.backH - 0.28 * S, L.backZ - L.backThick * 0.5 - 0.018 * S);
    animGroup.add(rearMedallion);

    mountSurfaceDecal(
        'throne_rear_heraldry_decal', rearMedallion, matCrestDecal,
        [L.rMedallion * 1.72, L.rMedallion * 1.72],
        { face: '-z', shape: 'circle', surfaceOffset: 0.0045 }
    );
    medGeo.dispose();

    // 5. Flanking Turned Backrest Pillars & Top Finials or Crystal Sconce Lanterns
    const pillarH = L.backH - 0.15 * S - L.apronY;
    const pillarGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.15, 0], [L.rPost * 0.92, 0.08 * S],
        [L.rPost * 1.05, pillarH * 0.45], [L.rPost * 0.88, pillarH * 0.82],
        [L.rPost * 1.12, pillarH], [0, pillarH]
    ], 12);
    const orbFinialGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.022 * S, 0.025 * S], [0.048 * S, 0.072 * S],
        [0.038 * S, 0.115 * S], [0.014 * S, 0.145 * S], [0, 0.162 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.backW * 0.5 + 0.012 * S);
        const pillarTopY = L.apronY + pillarH;
        const pillar = markNamedPart(makeMesh(`throne_back_pillar_${tag}`, pillarGeo, matWood));
        pillar.position.set(px, L.apronY, L.backZ);
        animGroup.add(pillar);
        backColliderNodes.push(pillar);

        for (const ringFrac of [0.22, 0.62, 0.95]) {
            const ring = makeMesh(
                `throne_pillar_ring_${tag}_${Math.round(ringFrac * 100)}`,
                makeRoundedBox(L.rPost * 2.35, 0.022 * S, L.rPost * 2.35, 0.008 * S, 1, 2.5),
                matGold
            );
            ring.position.set(px, L.apronY + pillarH * ringFrac, L.backZ);
            animGroup.add(ring);
        }

        if (hasSideLanterns) {
            const lBaseGeo = makeLatheProfile([
                [0, 0], [0.056 * S, 0], [0.064 * S, 0.022 * S], [0.046 * S, 0.042 * S], [0, 0.042 * S]
            ], 12);
            const lBase = markNamedPart(makeMesh(`throne_lantern_base_${tag}`, bakeConvexEdgeHighlight(lBaseGeo), matGold));
            lBase.position.set(px, pillarTopY - 0.012 * S, L.backZ);
            animGroup.add(lBase);
            lBaseGeo.dispose();

            const lGlassGeo = makeLatheProfile([
                [0, 0], [0.040 * S, 0], [0.050 * S, 0.075 * S], [0.042 * S, 0.135 * S], [0, 0.135 * S]
            ], 12);
            const lGlass = makeMesh(`throne_lantern_glass_${tag}`, lGlassGeo, matGlass, false);
            lGlass.position.set(px, pillarTopY + 0.024 * S, L.backZ);
            animGroup.add(lGlass);
            lGlassGeo.dispose();

            const lCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
            const lCore = makeMesh(`throne_lantern_core_${tag}`, lCoreGeo, matGem, false);
            lCore.scale.set(0.85, 1.45, 0.85);
            lCore.position.set(px, pillarTopY + 0.092 * S, L.backZ);
            animGroup.add(lCore);

            const lCapGeo = makeLatheProfile([
                [0, 0], [0.062 * S, 0], [0.048 * S, 0.028 * S], [0.024 * S, 0.058 * S], [0, 0.088 * S]
            ], 12);
            const lCap = makeMesh(`throne_lantern_cap_${tag}`, bakeConvexEdgeHighlight(lCapGeo), matGold);
            lCap.position.set(px, pillarTopY + 0.155 * S, L.backZ);
            animGroup.add(lCap);
            lCapGeo.dispose();

            for (const ang of [0.785, 2.356, 3.927, 5.498]) {
                const cx = Math.cos(ang) * 0.048 * S;
                const cz = Math.sin(ang) * 0.048 * S;
                makeStrutBetween(
                    `throne_lantern_bar_${tag}_${Math.round(ang * 10)}`,
                    [px + cx * 0.9, pillarTopY + 0.022 * S, L.backZ + cz * 0.9],
                    [px + cx, pillarTopY + 0.160 * S, L.backZ + cz],
                    0.005 * S, matGoldDark, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 }
                );
            }
        } else {
            const finial = markNamedPart(makeMesh(`throne_pillar_finial_${tag}`, bakeConvexEdgeHighlight(orbFinialGeo), matGold));
            finial.position.set(px, pillarTopY - 0.012 * S, L.backZ);
            animGroup.add(finial);
        }
    }
    pillarGeo.dispose();
    orbFinialGeo.dispose();

    // 6. Optional Sculpted Royal Crown Crest & Faceted Ruby Jewel
    if (hasCrownCanopy) {
        const crownPts = [
            [-0.17 * S, 0], [0.17 * S, 0], [0.21 * S, 0.14 * S],
            [0.12 * S, 0.08 * S], [0.09 * S, 0.19 * S], [0.04 * S, 0.11 * S],
            [0, 0.24 * S], [-0.04 * S, 0.11 * S], [-0.09 * S, 0.19 * S],
            [-0.12 * S, 0.08 * S], [-0.21 * S, 0.14 * S]
        ];
        const crownCrest = markNamedPart(makeMesh(
            'throne_crown_crest',
            bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.056 * S, 0.010 * S, { cornerRadius: 0.008 * S, bevelSegments: 2 })),
            matGold
        ));
        crownCrest.position.set(0, L.backH - 0.035 * S, L.backZ);
        animGroup.add(crownCrest);
        backColliderNodes.push(crownCrest);

        const bezelGeo = makeLatheProfile([
            [0, 0], [L.rGem * 1.32, 0], [L.rGem * 1.25, 0.018 * S], [L.rGem * 0.95, 0.026 * S], [0, 0.020 * S]
        ], 12);
        const gemBezel = makeMesh('throne_crown_gem_bezel', bakeConvexEdgeHighlight(bezelGeo), matGoldDark);
        gemBezel.rotation.x = Math.PI * 0.5;
        gemBezel.position.set(0, L.backH + 0.042 * S, L.backZ + 0.022 * S);

        const crownGem = markNamedPart(makeMesh(
            'throne_crown_ruby',
            bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0))),
            matGem
        ));
        crownGem.scale.set(0.95, 1.25, 0.72);
        crownGem.position.set(0, L.backH + 0.042 * S, L.backZ + 0.042 * S);
        animGroup.add(gemBezel, crownGem);
        bezelGeo.dispose();

        for (const sgn of [-1, 1]) {
            const scrollPts = [
                [sgn * 0.14 * S, L.backH - 0.04 * S, L.backZ],
                [sgn * 0.24 * S, L.backH - 0.03 * S, L.backZ + 0.006 * S],
                [sgn * 0.30 * S, L.backH - 0.09 * S, L.backZ + 0.004 * S],
                [sgn * 0.26 * S, L.backH - 0.13 * S, L.backZ]
            ];
            const volute = makeMesh(
                `throne_crown_scroll_${sgn > 0 ? 'l' : 'r'}`,
                makeTaperedTube(scrollPts, [0.022 * S, 0.018 * S, 0.014 * S, 0.010 * S], 14, 8),
                matGold
            );
            animGroup.add(volute);
        }
    }

    // 7. Standard Ergonomic Seating Socket & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatH, 0.04 * S], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver', 'prop_small']
    });
    addAutoCollider(seatColliderNodes, { name: 'col_throne_seat', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backColliderNodes, { name: 'col_throne_back', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}