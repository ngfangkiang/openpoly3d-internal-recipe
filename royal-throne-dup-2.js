// Asset: royal_throne | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (secret under-seat regalia drawer)
// Style: vinyl_chibi gilded royal seating with tufted velvet, wainscoted rear, and optional lantern sconces

export const meta = {
    id: 'royal_throne',
    name: 'Royal Sovereign Throne',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_throne', 'openable_drawer', 'royal_focal_piece'],
    sceneTags: ['throne', 'royal', 'chair', 'furniture', 'palace', 'interior', 'gilded', 'velvet', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_gold', options: ['crimson_gold', 'sapphire_silver', 'obsidian_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backHeight: { type: 'number', group: 'proportion', default: 1.85, min: 1.50, max: 2.25, step: 0.15 },
        hasRoyalSconces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Gold Sovereign', values: { colorway: 'crimson_gold', accentColor: '', backHeight: 1.85, hasRoyalSconces: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sapphire Noble Seat', values: { colorway: 'sapphire_silver', accentColor: '', backHeight: 1.50, hasRoyalSconces: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Obsidian Throne', values: { colorway: 'obsidian_amber', accentColor: '', backHeight: 2.25, hasRoyalSconces: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Audience Hall', values: { colorway: 'crimson_gold', accentColor: '#FF9E2C', backHeight: 1.95, hasRoyalSconces: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Silver Court Chair', values: { colorway: 'sapphire_silver', accentColor: '#00E5FF', backHeight: 1.70, hasRoyalSconces: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['royal_velvet_footstool', 'gilded_candelabra_stand', 'palace_heraldic_banner', 'crown_display_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_gold', 'sapphire_silver', 'obsidian_amber'], 'crimson_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backHeight = clamp(options.backHeight, 1.50, 2.25, 1.85);
    const hasRoyalSconces = options.hasRoyalSconces !== undefined ? Boolean(options.hasRoyalSconces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, backHeight, hasRoyalSconces, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_gold: { wood: '#5E3422', velvet: '#A62639', gold: '#D4A24C', iron: '#38343A', piping: '#F5E6C8', glow: '#FF9E2C' },
        sapphire_silver: { wood: '#3D3542', velvet: '#244F9E', gold: '#C4CED8', iron: '#464E59', piping: '#EEF3F8', glow: '#00E5FF' },
        obsidian_amber: { wood: '#2B282E', velvet: '#642442', gold: '#C8923E', iron: '#252930', piping: '#E8C476', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: 0.86 * S,
        seatD: 0.72 * S,
        legH: 0.21 * S,
        apronBotY: 0.19 * S,
        apronH: 0.16 * S,
        seatBaseY: 0.35 * S,
        cushionH: 0.12 * S,
        seatTopY: 0.46 * S,
        armY: 0.70 * S,
        backH: backHeight * S,
        pillarW: 0.085 * S,
        backZ: -0.295 * S,
        drawerW: 0.50 * S,
        drawerH: 0.115 * S,
        drawerD: 0.54 * S,
        drawerStroke: 0.30 * S,
        rButton: 0.014 * S,
        rGem: 0.026 * S,
        rMedallion: 0.075 * S,
        hasRoyalSconces
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

    const matWood = makeMat('mat_throne_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_throne_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGold = makeMat('mat_throne_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matIron = makeMat('mat_throne_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matPiping = makeMat('mat_throne_piping', 'primary_surface', {
        color: pal.piping, roughness: 0.76, metalness: 0.02, microKind: 'cloth'
    });
    const matGlass = makeMat('mat_throne_glass', 'glass_clear', {
        color: '#D8EEFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_throne_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_throne_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.velvet, primaryColor: pal.gold, accentColor: pal.piping, transparentBg: false
        });
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_throne_wood) matByName.mat_throne_wood.color.set(p.wood);
        if (matByName.mat_throne_velvet) matByName.mat_throne_velvet.color.set(p.velvet);
        if (matByName.mat_throne_gold) matByName.mat_throne_gold.color.set(p.gold);
        if (matByName.mat_throne_iron) matByName.mat_throne_iron.color.set(p.iron);
        if (matByName.mat_throne_piping) matByName.mat_throne_piping.color.set(p.piping);
        if (matByName.mat_throne_glow) {
            matByName.mat_throne_glow.color.set(g);
            setDayEmissive(matByName.mat_throne_glow, g, 0.25);
            setNightEmissive(matByName.mat_throne_glow, g, 1.55);
        }
    });

    // 1. Turned baroque legs, brass sabots & continuous H-stretchers
    const legGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.048 * S, 0.035 * S], [0.032 * S, 0.075 * S],
        [0.044 * S, 0.125 * S], [0.036 * S, 0.175 * S], [0.046 * S, L.legH + 0.02 * S], [0, L.legH + 0.02 * S]
    ], 12);
    const sabotGeo = makeLatheProfile([
        [0, 0], [0.040 * S, 0], [0.052 * S, 0.036 * S], [0.038 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const legX = L.seatW * 0.5 - 0.075 * S;
    const legZ = L.seatD * 0.5 - 0.075 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`throne_leg_${tag}`, legGeo, matWood));
            leg.position.set(sx * legX, 0, sz * legZ);
            const sabot = makeMesh(`throne_sabot_${tag}`, sabotGeo, matGold);
            sabot.position.set(sx * legX, 0, sz * legZ);
            animGroup.add(leg, sabot);
        }
        makeStrutBetween(
            `throne_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, 0.105 * S, -legZ], [sx * legX, 0.105 * S, legZ],
            0.018 * S, matWood, { parent: animGroup, embed: 0.015 * S }
        );
    }
    makeStrutBetween('throne_stretcher_rear', [-legX, 0.105 * S, -legZ], [legX, 0.105 * S, -legZ], 0.019 * S, matWood, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('throne_stretcher_mid', [-legX, 0.105 * S, 0], [legX, 0.105 * S, 0], 0.017 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    legGeo.dispose();
    sabotGeo.dispose();

    // 2. Seat apron box (hollow cavity for under-seat regalia drawer)
    const apronCenterY = L.apronBotY + L.apronH * 0.5;
    const seatDeck = markNamedPart(makeMesh('throne_seat_deck', makeRoundedBox(L.seatW, 0.036 * S, L.seatD, 0.012 * S, 2, smoothVal), matWood));
    seatDeck.position.set(0, L.seatBaseY - 0.014 * S, 0);
    const apronFloor = makeMesh('throne_apron_floor', makeRoundedBox(L.seatW - 0.04 * S, 0.026 * S, L.seatD - 0.04 * S, 0.008 * S, 1, 2.5), matWood);
    apronFloor.position.set(0, L.apronBotY + 0.013 * S, 0);
    const apronBack = markNamedPart(makeMesh('throne_apron_back', makeRecessedPanel(L.seatW - 0.08 * S, L.apronH, 0.045 * S, 0.024 * S, 0.018 * S, 0.006 * S), matWood));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronCenterY, -L.seatD * 0.5 + 0.032 * S);
    animGroup.add(seatDeck, apronFloor, apronBack);

    const sideCheekW = (L.seatW - L.drawerW - 0.04 * S) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`throne_apron_side_${tag}`, makeRecessedPanel(0.048 * S, L.apronH, L.seatD - 0.06 * S, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWood);
        sideApron.position.set(sgn * (L.seatW * 0.5 - 0.034 * S), apronCenterY, 0);
        const frontCheek = makeMesh(`throne_front_cheek_${tag}`, makeRoundedBox(sideCheekW, L.apronH, 0.045 * S, 0.008 * S, 1, 2.5), matWood);
        frontCheek.position.set(sgn * (L.drawerW * 0.5 + sideCheekW * 0.5 + 0.014 * S), apronCenterY, L.seatD * 0.5 - 0.032 * S);
        const trimBracket = makeMesh(`throne_apron_trim_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.apronH - 0.025 * S, 0.018 * S, 0.006 * S, 1, 2.5)), matGold);
        trimBracket.position.set(sgn * (L.seatW * 0.5 - 0.04 * S), apronCenterY, L.seatD * 0.5 - 0.006 * S);
        animGroup.add(sideApron, frontCheek, trimBracket);
    }

    // 3. Secret Under-Seat Royal Regalia Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_regalia_pivot', animGroup, [0, apronCenterY, L.seatD * 0.5 - 0.04 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('throne_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerLiner = makeMesh('throne_drawer_liner', makeRoundedBox(L.drawerW - 0.056 * S, 0.012 * S, L.drawerD - 0.056 * S, 0.004 * S, 1, 2.5), matVelvet);
    drawerLiner.position.set(0, -L.drawerH * 0.34, -L.drawerD * 0.5);
    const drawerFront = makeMesh('throne_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.008 * S, 2, smoothVal)), matWood);
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerTrim = makeMesh('throne_drawer_gold_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW - 0.04 * S, L.drawerH - 0.028 * S, 0.010 * S, 0.004 * S, 1, 2.5)), matGold);
    drawerTrim.position.set(0, 0, 0.024 * S);
    const drawerPull = makeMesh('throne_drawer_pull', makeLatheProfile([
        [0, -0.022 * S], [0.024 * S, -0.018 * S], [0.028 * S, 0], [0.018 * S, 0.022 * S], [0, 0.024 * S]
    ], 10), matGold);
    drawerPull.rotation.x = Math.PI * 0.5;
    drawerPull.position.set(0, 0, 0.036 * S);
    drawerOff.add(drawerBox, drawerLiner, drawerFront, drawerTrim, drawerPull);

    // 4. Plump Tufted Velvet Seat Cushion
    const seatCushion = markNamedPart(makeMesh('throne_seat_cushion', makeRoundedBox(L.seatW - 0.11 * S, L.cushionH, L.seatD - 0.09 * S, 0.045 * S, 3, 2.2), matVelvet));
    seatCushion.position.set(0, L.seatBaseY + L.cushionH * 0.44, 0.02 * S);
    const seatPiping = makeMesh('throne_seat_piping', makeRoundedBox(L.seatW - 0.095 * S, 0.020 * S, L.seatD - 0.075 * S, 0.009 * S, 2, 2.4), matPiping);
    seatPiping.position.set(0, L.seatBaseY + 0.008 * S, 0.02 * S);
    animGroup.add(seatCushion, seatPiping);

    const btnGeo = new THREE.SphereGeometry(L.rButton, 8, 6);
    for (const bx of [-0.17 * S, 0.17 * S]) {
        for (const bz of [-0.08 * S, 0.12 * S]) {
            const btn = makeMesh(`throne_seat_tuft_${bx > 0 ? 'l' : 'r'}_${bz > 0 ? 'f' : 'b'}`, btnGeo, matGold);
            btn.position.set(bx, L.seatTopY - 0.004 * S, bz);
            btn.scale.set(1, 0.55, 1);
            animGroup.add(btn);
        }
    }

    // 5. Sculpted Armrests, Baluster Supports & Scroll Volutes
    const armX = L.seatW * 0.5 - 0.055 * S;
    const armFrontZ = L.seatD * 0.5 - 0.085 * S;
    const armPostH = L.armY - L.seatBaseY + 0.02 * S;
    const armPostGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.042 * S, 0.04 * S], [0.028 * S, armPostH * 0.45],
        [0.038 * S, armPostH * 0.78], [0.032 * S, armPostH], [0, armPostH]
    ], 10);
    const voluteGeo = makeLatheProfile([
        [0, -0.052 * S], [0.042 * S, -0.046 * S], [0.048 * S, 0], [0.042 * S, 0.046 * S], [0, 0.052 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`throne_arm_post_${tag}`, armPostGeo, matWood));
        post.position.set(sgn * armX, L.seatBaseY - 0.018 * S, armFrontZ);
        const armRail = markNamedPart(makeMesh(`throne_arm_rail_${tag}`, makeRoundedBox(0.095 * S, 0.068 * S, L.seatD - 0.04 * S, 0.024 * S, 2, smoothVal), matWood));
        armRail.position.set(sgn * armX, L.armY, 0.01 * S);
        const armPad = makeMesh(`throne_arm_pad_${tag}`, makeRoundedBox(0.072 * S, 0.034 * S, L.seatD - 0.22 * S, 0.015 * S, 2, 2.2), matVelvet);
        armPad.position.set(sgn * armX, L.armY + 0.038 * S, 0.01 * S);
        const volute = makeMesh(`throne_arm_volute_${tag}`, voluteGeo, matGold);
        volute.rotation.z = Math.PI * 0.5;
        volute.position.set(sgn * armX, L.armY + 0.006 * S, armFrontZ + 0.036 * S);
        const sidePanel = makeMesh(`throne_arm_panel_${tag}`, makeRecessedPanel(0.034 * S, armPostH - 0.07 * S, L.seatD - 0.26 * S, 0.024 * S, 0.012 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWood);
        sidePanel.position.set(sgn * armX, L.seatBaseY + armPostH * 0.48, -0.02 * S);
        animGroup.add(post, armRail, armPad, volute, sidePanel);
    }
    armPostGeo.dispose();
    voluteGeo.dispose();

    // 6. Towering Royal Backrest, Rear Wainscoting & Tufted Velvet Cushion
    const pillarBotY = L.apronBotY;
    const pillarTopY = L.backH - 0.22 * S;
    const pillarH = pillarTopY - pillarBotY;
    const backPanelBotY = L.seatBaseY - 0.02 * S;
    const backPanelTopY = pillarTopY - 0.04 * S;
    const backPanelH = backPanelTopY - backPanelBotY;
    const backPanelW = L.seatW - L.pillarW * 1.65;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pillar = markNamedPart(makeMesh(`throne_back_pillar_${tag}`, makeRoundedBox(L.pillarW, pillarH, L.pillarW, 0.018 * S, 2, smoothVal), matWood));
        pillar.position.set(sgn * armX, pillarBotY + pillarH * 0.5, L.backZ);
        animGroup.add(pillar);
        for (const collarFrac of [0.35, 0.72, 0.96]) {
            const collar = makeMesh(`throne_pillar_collar_${tag}_${Math.round(collarFrac * 100)}`, bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.022 * S, 0.036 * S, L.pillarW + 0.022 * S, 0.008 * S, 1, 2.5)), matGold);
            collar.position.set(sgn * armX, pillarBotY + pillarH * collarFrac, L.backZ);
            animGroup.add(collar);
        }
    }

    const backFrame = markNamedPart(makeMesh('throne_back_frame', makeRecessedPanel(backPanelW, backPanelH, 0.072 * S, 0.056 * S, 0.026 * S, 0.010 * S), matWood));
    backFrame.rotation.y = Math.PI;
    backFrame.position.set(0, backPanelBotY + backPanelH * 0.5, L.backZ);
    const backGoldTrim = makeMesh('throne_back_rear_trim', bakeConvexEdgeHighlight(makeRoundedBox(backPanelW - 0.14 * S, 0.034 * S, 0.018 * S, 0.006 * S, 1, 2.5)), matGold);
    backGoldTrim.position.set(0, backPanelBotY + backPanelH * 0.5, L.backZ - 0.038 * S);
    const backCushion = markNamedPart(makeMesh('throne_back_cushion', makeRoundedBox(backPanelW - 0.07 * S, backPanelH - 0.09 * S, 0.092 * S, 0.038 * S, 3, 2.2), matVelvet));
    backCushion.position.set(0, backPanelBotY + backPanelH * 0.5, L.backZ + 0.044 * S);
    animGroup.add(backFrame, backGoldTrim, backCushion);

    const tuftRows = [0.28, 0.52, 0.76];
    for (const [rIdx, frac] of tuftRows.entries()) {
        const ty = backPanelBotY + backPanelH * frac;
        for (const bx of [-0.15 * S, 0.15 * S]) {
            const tBtn = makeMesh(`throne_back_tuft_${rIdx}_${bx > 0 ? 'l' : 'r'}`, btnGeo, matGold);
            tBtn.position.set(bx, ty, L.backZ + 0.092 * S);
            tBtn.scale.set(1, 1, 0.55);
            animGroup.add(tBtn);
        }
    }
    btnGeo.dispose();

    // 7. Royal Arch Pediment, Crown Crest & Heraldic Medallion
    const pedW = backPanelW * 0.52;
    const pedPts = [
        [-pedW, 0], [pedW, 0], [pedW * 0.92, 0.11 * S],
        [pedW * 0.55, 0.21 * S], [0, 0.27 * S],
        [-pedW * 0.55, 0.21 * S], [-pedW * 0.92, 0.11 * S]
    ];
    const pediment = markNamedPart(makeMesh('throne_pediment_arch', makeBeveledExtrude(pedPts, 0.078 * S, 0.014 * S, { cornerRadius: 0.025 * S }), matWood));
    pediment.position.set(0, backPanelTopY - 0.025 * S, L.backZ);
    animGroup.add(pediment);

    const crownPts = [
        [-0.17 * S, 0], [0.17 * S, 0], [0.20 * S, 0.15 * S], [0.11 * S, 0.09 * S],
        [0.06 * S, 0.18 * S], [0, 0.23 * S], [-0.06 * S, 0.18 * S],
        [-0.11 * S, 0.09 * S], [-0.20 * S, 0.15 * S]
    ];
    const crownCrest = markNamedPart(makeMesh('throne_crown_crest', bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.036 * S, 0.008 * S, { cornerRadius: 0.008 * S })), matGold));
    crownCrest.position.set(0, L.backH - 0.23 * S, L.backZ + 0.012 * S);
    const crownGem = makeMesh('throne_crown_gem', new THREE.OctahedronGeometry(L.rGem, 1), matGlow);
    crownGem.position.set(0, L.backH - 0.145 * S, L.backZ + 0.036 * S);
    crownGem.scale.set(1.0, 1.25, 0.65);
    animGroup.add(crownCrest, crownGem);

    const medFrameGeo = makeLatheProfile([
        [0, 0], [L.rMedallion + 0.012 * S, 0], [L.rMedallion + 0.012 * S, 0.022 * S], [0, 0.022 * S]
    ], 16);
    medFrameGeo.rotateX(Math.PI * 0.5);
    const medFrame = markNamedPart(makeMesh('throne_heraldry_medallion', medFrameGeo, matGold));
    mountOnBounds(medFrame, pediment, '+z', 0.004 * S, [0, -0.02 * S, 0], animGroup);
    mountSurfaceDecal('throne_heraldry_face', medFrame, matCrestDecal, [L.rMedallion * 1.82, L.rMedallion * 1.82], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });
    medFrameGeo.dispose();

    // 8. Structure Toggle: Twin Royal Lantern Sconces vs Clean Turned Finials
    const finialBaseY = pillarTopY - 0.01 * S;
    if (hasRoyalSconces) {
        const spireGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.052 * S, 0.035 * S], [0.026 * S, 0.085 * S],
            [0.038 * S, 0.125 * S], [0.012 * S, 0.19 * S], [0, 0.21 * S]
        ], 10);
        const lanternBaseGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.054 * S, 0.028 * S], [0.046 * S, 0.045 * S], [0, 0.045 * S]
        ], 10);
        const lanternCapGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.048 * S, 0.022 * S], [0.018 * S, 0.072 * S], [0, 0.085 * S]
        ], 10);
        const glassGeo = new THREE.CylinderGeometry(0.038 * S, 0.034 * S, 0.105 * S, 8, 1, false);
        const flameGeo = new THREE.OctahedronGeometry(0.022 * S, 1);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const spire = markNamedPart(makeMesh(`throne_pillar_spire_${tag}`, spireGeo, matGold));
            spire.position.set(sgn * armX, finialBaseY, L.backZ);
            animGroup.add(spire);

            const sconceY = pillarTopY - 0.24 * S;
            const sconceX = sgn * (armX + 0.155 * S);
            const sconceZ = L.backZ + 0.04 * S;
            const armPts = [
                [sgn * armX, sconceY - 0.06 * S, L.backZ],
                [sgn * (armX + 0.085 * S), sconceY - 0.085 * S, L.backZ + 0.02 * S],
                [sconceX, sconceY - 0.015 * S, sconceZ]
            ];
            const bracket = markNamedPart(makeMesh(`throne_sconce_arm_${tag}`, makeTaperedTube(armPts, [0.015 * S, 0.012 * S, 0.014 * S], 10, 8), matGold));
            const lBase = makeMesh(`throne_lantern_base_${tag}`, lanternBaseGeo, matGold);
            lBase.position.set(sconceX, sconceY - 0.02 * S, sconceZ);
            const lGlass = makeMesh(`throne_lantern_glass_${tag}`, glassGeo, matGlass, false);
            lGlass.position.set(sconceX, sconceY + 0.072 * S, sconceZ);
            const lCore = makeMesh(`throne_lantern_core_${tag}`, flameGeo, matGlow, false);
            lCore.position.set(sconceX, sconceY + 0.070 * S, sconceZ);
            lCore.scale.set(0.85, 1.35, 0.85);
            const lCap = makeMesh(`throne_lantern_cap_${tag}`, lanternCapGeo, matGold);
            lCap.position.set(sconceX, sconceY + 0.120 * S, sconceZ);
            animGroup.add(bracket, lBase, lGlass, lCore, lCap);
        }
        spireGeo.dispose();
        lanternBaseGeo.dispose();
        lanternCapGeo.dispose();
        glassGeo.dispose();
        flameGeo.dispose();
    } else {
        const acornGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.048 * S, 0.045 * S], [0.040 * S, 0.088 * S],
            [0.018 * S, 0.115 * S], [0, 0.125 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const finial = markNamedPart(makeMesh(`throne_pillar_finial_${tag}`, acornGeo, matGold));
            finial.position.set(sgn * armX, finialBaseY, L.backZ);
            animGroup.add(finial);
        }
        acornGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.backH, L.backZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addCollider({
        name: 'col_throne_seat', type: 'box', parentNode: animGroup,
        center: [0, L.armY * 0.5, 0], halfExtents: [L.seatW * 0.52, L.armY * 0.5, L.seatD * 0.52], layer: 'prop'
    });
    addCollider({
        name: 'col_throne_back', type: 'box', parentNode: animGroup,
        center: [0, L.backH * 0.5, L.backZ], halfExtents: [L.seatW * 0.52, L.backH * 0.5, 0.11 * S], layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}