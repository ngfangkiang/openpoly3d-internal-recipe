// Asset: gothic_throne_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'gothic_throne_chair',
    name: 'Gothic Throne Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_throne', 'openable_drawer', 'royal_focal_prop'],
    sceneTags: ['throne', 'chair', 'gothic', 'medieval', 'royal', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_ebony', options: ['crimson_ebony', 'obsidian_amethyst', 'cathedral_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backHeight: { type: 'number', group: 'proportion', default: 1.85, min: 1.50, max: 2.20, step: 0.10 },
        hasCandelabraSconces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Ebony Throne', values: { colorway: 'crimson_ebony', accentColor: '', backHeight: 1.85, hasCandelabraSconces: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Chapel Seat', values: { colorway: 'cathedral_gold', accentColor: '', backHeight: 1.50, hasCandelabraSconces: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Sovereign Spire', values: { colorway: 'obsidian_amethyst', accentColor: '', backHeight: 2.20, hasCandelabraSconces: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Vigil', values: { colorway: 'crimson_ebony', accentColor: '#FF9E2C', backHeight: 1.95, hasCandelabraSconces: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amethyst Lord Chair', values: { colorway: 'obsidian_amethyst', accentColor: '#B84DFF', backHeight: 1.75, hasCandelabraSconces: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_banquet_table', 'gothic_candelabra_stand', 'gothic_stained_glass_arch', 'royal_velvet_footstool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_ebony', 'obsidian_amethyst', 'cathedral_gold'], 'crimson_ebony');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backHeight = clamp(options.backHeight, 1.50, 2.20, 1.85);
    const hasCandelabraSconces = options.hasCandelabraSconces !== undefined ? Boolean(options.hasCandelabraSconces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, backHeight, hasCandelabraSconces, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_ebony: { wood: '#2B2226', velvet: '#8C1D2C', brass: '#D4A24C', iron: '#343A42', gem: '#E0243C', glow: '#FF9E2C', wax: '#F2E8D5' },
        obsidian_amethyst: { wood: '#23242D', velvet: '#532B6E', brass: '#C0C8D4', iron: '#2A2F38', gem: '#A84BFF', glow: '#C77DFF', wax: '#EAE4F2' },
        cathedral_gold: { wood: '#4E3422', velvet: '#1F4E46', brass: '#E2B454', iron: '#3A3D42', gem: '#2DD4BF', glow: '#FFBA49', wax: '#FFF4DC' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_ebony;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: 0.72 * S,
        seatD: 0.64 * S,
        seatY: 0.46 * S,
        cushionH: 0.105 * S,
        apronH: 0.175 * S,
        legH: 0.24 * S,
        armY: 0.72 * S,
        armW: 0.088 * S,
        backW: 0.74 * S,
        backH: backHeight * S,
        backThick: 0.095 * S,
        backZ: -0.285 * S,
        pillarW: 0.082 * S,
        drawerW: 0.48 * S,
        drawerH: 0.125 * S,
        drawerD: 0.46 * S,
        drawerStroke: 0.28 * S,
        stretcherY: 0.115 * S,
        rPost: 0.036 * S,
        rFinial: 0.044 * S,
        rCrest: 0.092 * S,
        rCandle: 0.017 * S
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const weather = roleProfile.weatheringPreset || 'subtle';

    const matWood = makeMat('mat_throne_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.04, weathering: weather, aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_throne_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_throne_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, weathering: weather
    });
    const matIron = makeMat('mat_throne_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, weathering: weather
    });
    const matWax = makeMat('mat_throne_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.58, metalness: 0.0
    });
    const matGem = makeMat('mat_throne_gem', 'glass_clear', {
        color: pal.gem, roughness: 0.10, metalness: 0.18, hdrClearcoat: 0.85,
        emissive: pal.gem, emissiveIntensity: nightMode ? 0.95 : 0.14,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.gem, nightEmissiveIntensity: 0.95
    });
    const matGlow = makeMat('mat_throne_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_throne_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.velvet, primaryColor: pal.brass, accentColor: pal.wood, transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, roughness: 0.34, metalness: 0.35, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_ebony;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_throne_wood) matByName.mat_throne_wood.color.set(p.wood);
        if (matByName.mat_throne_velvet) matByName.mat_throne_velvet.color.set(p.velvet);
        if (matByName.mat_throne_brass) matByName.mat_throne_brass.color.set(p.brass);
        if (matByName.mat_throne_iron) matByName.mat_throne_iron.color.set(p.iron);
        if (matByName.mat_throne_wax) matByName.mat_throne_wax.color.set(p.wax);
        if (matByName.mat_throne_gem) {
            matByName.mat_throne_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_throne_gem, p.gem, 0.14);
            setNightEmissive(matByName.mat_throne_gem, p.gem, 0.95);
        }
        if (matByName.mat_throne_glow) {
            matByName.mat_throne_glow.color.set(g);
            setDayEmissive(matByName.mat_throne_glow, g, 0.28);
            setNightEmissive(matByName.mat_throne_glow, g, 1.60);
        }
    });

    const legX = L.seatW * 0.5 - 0.042 * S;
    const legZf = L.seatD * 0.5 - 0.048 * S;
    const legZb = L.backZ;
    const apronBotY = L.legH - 0.02 * S;
    const apronCenterY = apronBotY + L.apronH * 0.5;
    const seatDeckY = apronBotY + L.apronH;

    // 1. Turned Gothic Legs, Brass Claw Feet & Continuous H-Stretcher Frame
    const legGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.044 * S, 0.032 * S], [0.030 * S, 0.068 * S],
        [0.038 * S, 0.12 * S], [0.028 * S, 0.17 * S], [0.040 * S, L.legH + 0.025 * S], [0, L.legH + 0.025 * S]
    ], 12);
    const footRingGeo = makeLatheProfile([
        [0, 0], [0.041 * S, 0], [0.047 * S, 0.028 * S], [0.036 * S, 0.042 * S], [0, 0.042 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const lz = sz > 0 ? legZf : legZb;
            const leg = markNamedPart(makeMesh(`throne_leg_${sTag}_${zTag}`, legGeo, matWood));
            leg.position.set(sx * legX, 0, lz);
            const foot = makeMesh(`throne_foot_cap_${sTag}_${zTag}`, footRingGeo, matBrass);
            foot.position.set(sx * legX, 0, lz);
            animGroup.add(leg, foot);
        }
        makeStrutBetween(`throne_stretcher_side_${sTag}`, [sx * legX, L.stretcherY, legZb], [sx * legX, L.stretcherY, legZf], 0.022 * S, matWood, { parent: animGroup, embed: 0.02 * S });
        const strap = makeMesh(`throne_stretcher_band_${sTag}`, makeRoundedBox(0.056 * S, 0.056 * S, 0.056 * S, 0.008 * S, 1, 2.5), matIron);
        strap.position.set(sx * legX, L.stretcherY, legZf);
        animGroup.add(strap);
    }
    makeStrutBetween('throne_stretcher_cross', [-legX, L.stretcherY, 0.02 * S], [legX, L.stretcherY, 0.02 * S], 0.024 * S, matWood, { parent: animGroup, embed: 0.025 * S });
    makeStrutBetween('throne_stretcher_rear', [-legX, L.stretcherY, legZb], [legX, L.stretcherY, legZb], 0.022 * S, matWood, { parent: animGroup, embed: 0.02 * S });
    const crossBoss = makeMesh('throne_stretcher_boss', makeRoundedBox(0.085 * S, 0.068 * S, 0.068 * S, 0.012 * S, 2, 2.4), matBrass);
    crossBoss.position.set(0, L.stretcherY, 0.02 * S);
    animGroup.add(crossBoss);
    legGeo.dispose();
    footRingGeo.dispose();

    // 2. Seat Apron Box with Recessed Front Drawer Cavity & Wainscoted Sides/Rear
    const seatBaseDeck = markNamedPart(makeMesh('throne_seat_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.04 * S, 0.044 * S, L.seatD + 0.02 * S, 0.012 * S, 2, smooth)), matWood));
    seatBaseDeck.position.set(0, seatDeckY - 0.01 * S, 0.01 * S);
    const apronBottomSlab = makeMesh('throne_apron_floor', makeRoundedBox(L.seatW - 0.04 * S, 0.026 * S, L.seatD - 0.04 * S, 0.006 * S, 1, 2.5), matWood);
    apronBottomSlab.position.set(0, apronBotY + 0.013 * S, 0.01 * S);
    const apronBackPanel = makeMesh('throne_apron_back', makeRecessedPanel(L.seatW - 0.06 * S, L.apronH, 0.036 * S, 0.024 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }), matWood);
    apronBackPanel.position.set(0, apronCenterY, legZb + 0.01 * S);
    animGroup.add(seatBaseDeck, apronBottomSlab, apronBackPanel);

    const sideApronD = L.seatD - 0.06 * S;
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const face = sx > 0 ? '+x' : '-x';
        const sideApron = markNamedPart(makeMesh(`throne_apron_side_${sTag}`, makeRecessedPanel(0.038 * S, L.apronH, sideApronD, 0.024 * S, 0.016 * S, 0.005 * S, { upAxis: face }), matWood));
        sideApron.position.set(sx * (L.seatW * 0.5 - 0.025 * S), apronCenterY, 0.01 * S);
        const frontStile = makeMesh(`throne_front_stile_${sTag}`, makeRoundedBox(0.098 * S, L.apronH, 0.038 * S, 0.008 * S, 1, 2.5), matWood);
        frontStile.position.set(sx * (L.seatW * 0.5 - 0.068 * S), apronCenterY, legZf);
        const cornerBracket = makeMesh(`throne_corner_iron_${sTag}`, makeRoundedBox(0.044 * S, 0.095 * S, 0.048 * S, 0.006 * S, 1, 2.6), matIron);
        cornerBracket.position.set(sx * (L.seatW * 0.5 - 0.024 * S), apronCenterY, legZf + 0.006 * S);
        animGroup.add(sideApron, frontStile, cornerBracket);
    }

    // 3. Under-Seat Secret Relic Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_relic_pivot', animGroup, [0, apronCenterY, legZf + 0.004 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_relic_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('throne_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.006 * S);
    const drawerLiner = makeMesh('throne_drawer_liner', makeRoundedBox(L.drawerW - 0.046 * S, 0.012 * S, L.drawerD - 0.046 * S, 0.004 * S, 1, 2.5), matVelvet);
    drawerLiner.position.set(0, -L.drawerH * 0.34, -L.drawerD * 0.5 - 0.006 * S);
    const drawerFront = makeMesh('throne_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.026 * S, 0.008 * S, 2, smooth)), matWood);
    drawerFront.position.set(0, 0, 0.006 * S);
    const pullPlate = makeMesh('throne_drawer_escutcheon', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.046 * S, 0.012 * S, 0.005 * S, 1, 2.5)), matBrass);
    pullPlate.position.set(0, 0, 0.020 * S);
    const pullRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 16);
    const pullRing = makeMesh('throne_drawer_pull_ring', pullRingGeo, matBrass);
    pullRing.position.set(0, -0.012 * S, 0.029 * S);
    pullRing.rotation.x = 0.24;
    drawerOff.add(drawerBox, drawerLiner, drawerFront, pullPlate, pullRing);
    pullRingGeo.dispose();

    // 4. Plump Tufted Velvet Seat Cushion
    const seatCushion = markNamedPart(makeMesh('throne_seat_cushion', makeRoundedBox(L.seatW - 0.06 * S, L.cushionH, L.seatD - 0.08 * S, 0.044 * S, 3, 2.2), matVelvet));
    seatCushion.position.set(0, L.seatY - L.cushionH * 0.5, 0.03 * S);
    animGroup.add(seatCushion);

    const tuftGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tuft = makeMesh(`throne_seat_tuft_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tuftGeo, matBrass);
            tuft.scale.set(1.0, 0.55, 1.0);
            tuft.position.set(sx * 0.14 * S, L.seatY - 0.003 * S, 0.03 * S + sz * 0.11 * S);
            animGroup.add(tuft);
        }
    }
    tuftGeo.dispose();

    // 5. Sculpted Gothic Armrests, Side Tracery Panels & Lion-Claw Finials
    const armPostH = L.armY - seatDeckY + 0.02 * S;
    const armPostGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.040 * S, 0.04 * S], [0.026 * S, armPostH * 0.38],
        [0.038 * S, armPostH * 0.65], [0.028 * S, armPostH * 0.85], [0.036 * S, armPostH], [0, armPostH]
    ], 12);
    const armFinialGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.040 * S, 0.028 * S], [0.022 * S, 0.062 * S], [0, 0.078 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const face = sx > 0 ? '+x' : '-x';
        const ax = sx * (L.seatW * 0.5 + 0.012 * S);

        const armPost = markNamedPart(makeMesh(`throne_arm_post_${sTag}`, armPostGeo, matWood));
        armPost.position.set(ax, seatDeckY - 0.015 * S, legZf - 0.02 * S);

        const armPanel = makeMesh(`throne_arm_side_panel_${sTag}`, makeRecessedPanel(0.034 * S, armPostH - 0.04 * S, L.seatD - 0.14 * S, 0.026 * S, 0.014 * S, 0.005 * S, { upAxis: face }), matWood);
        armPanel.position.set(ax, seatDeckY + armPostH * 0.46, 0.01 * S);

        const armRail = markNamedPart(makeMesh(`throne_armrest_${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.armW, 0.052 * S, L.seatD + 0.04 * S, 0.018 * S, 2, smooth)), matWood));
        armRail.position.set(ax, L.armY, 0.015 * S);

        const armPad = makeMesh(`throne_arm_pad_${sTag}`, makeRoundedBox(L.armW * 0.72, 0.028 * S, L.seatD * 0.56, 0.012 * S, 2, 2.2), matVelvet);
        armPad.position.set(ax, L.armY + 0.030 * S, -0.01 * S);

        const armFinial = makeMesh(`throne_arm_finial_${sTag}`, armFinialGeo, matBrass);
        armFinial.position.set(ax, L.armY + 0.018 * S, legZf + 0.025 * S);
        armFinial.rotation.x = 0.25;

        animGroup.add(armPost, armPanel, armRail, armPad, armFinial);
    }
    armPostGeo.dispose();
    armFinialGeo.dispose();

    // 6. High Gothic Backrest, Flanking Buttress Spires & Lancet Arch Crown
    const pillarTopY = L.backH * 0.84;
    const pillarH = pillarTopY - seatDeckY + 0.04 * S;
    const spireH = L.backH * 0.17;
    const spireGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.052 * S, spireH * 0.16], [0.034 * S, spireH * 0.32],
        [0.038 * S, spireH * 0.52], [0.016 * S, spireH * 0.82], [0.004 * S, spireH], [0, spireH]
    ], 8);
    const collarGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.058 * S, 0.022 * S], [0.046 * S, 0.036 * S], [0, 0.036 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const px = sx * (L.backW * 0.5);
        const pillar = markNamedPart(makeMesh(`throne_back_pillar_${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, pillarH, L.backThick + 0.018 * S, 0.014 * S, 2, smooth)), matWood));
        pillar.position.set(px, seatDeckY + pillarH * 0.5 - 0.02 * S, L.backZ);

        const spire = markNamedPart(makeMesh(`throne_spire_${sTag}`, spireGeo, matWood));
        spire.position.set(px, pillarTopY - 0.01 * S, L.backZ);

        const collar = makeMesh(`throne_spire_collar_${sTag}`, collarGeo, matBrass);
        collar.position.set(px, pillarTopY - 0.012 * S, L.backZ);

        const midBand = makeMesh(`throne_pillar_band_${sTag}`, makeRoundedBox(L.pillarW + 0.016 * S, 0.036 * S, L.backThick + 0.030 * S, 0.006 * S, 1, 2.5), matIron);
        midBand.position.set(px, L.armY + 0.34 * S, L.backZ);

        animGroup.add(pillar, spire, collar, midBand);
    }
    spireGeo.dispose();
    collarGeo.dispose();

    // Pointed Gothic Ogive Arch Frame (makeBeveledExtrude along Z)
    const archBaseY = seatDeckY - 0.01 * S;
    const archSpringY = pillarTopY - 0.16 * S;
    const archPeakY = L.backH - 0.08 * S;
    const halfArchW = L.backW * 0.5 - 0.01 * S;
    const archPts = [
        [-halfArchW, archBaseY],
        [halfArchW, archBaseY],
        [halfArchW, archSpringY],
        [halfArchW * 0.78, archSpringY + (archPeakY - archSpringY) * 0.45],
        [halfArchW * 0.40, archSpringY + (archPeakY - archSpringY) * 0.80],
        [0, archPeakY],
        [-halfArchW * 0.40, archSpringY + (archPeakY - archSpringY) * 0.80],
        [-halfArchW * 0.78, archSpringY + (archPeakY - archSpringY) * 0.45],
        [-halfArchW, archSpringY]
    ];
    const backSlabGeo = makeBeveledExtrude(archPts, L.backThick, 0.014 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 });
    const backSlab = markNamedPart(makeMesh('throne_back_arch', bakeConvexEdgeHighlight(backSlabGeo), matWood));
    backSlab.position.set(0, 0, L.backZ);
    animGroup.add(backSlab);
    backSlabGeo.dispose();

    // Plush Velvet Backrest Cushion & Gothic Tracery Ribs
    const backPadH = archSpringY - L.seatY + 0.10 * S;
    const backPadCenterY = L.seatY + backPadH * 0.5 - 0.02 * S;
    const backCushion = markNamedPart(makeMesh('throne_back_cushion', makeRoundedBox(L.backW - 0.14 * S, backPadH, 0.072 * S, 0.032 * S, 3, 2.2), matVelvet));
    backCushion.position.set(0, backPadCenterY, L.backZ + L.backThick * 0.5 + 0.018 * S);
    animGroup.add(backCushion);

    // Front Gothic Lancet Tracery Struts framing upper cushion
    const traceryY0 = backPadCenterY + backPadH * 0.20;
    const traceryPeakY = archPeakY - 0.12 * S;
    const traceryZ = L.backZ + L.backThick * 0.5 + 0.036 * S;
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`throne_tracery_arch_${sTag}`, [sx * (L.backW * 0.34), traceryY0, traceryZ], [0, traceryPeakY, traceryZ - 0.016 * S], 0.014 * S, matBrass, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween(`throne_tracery_rib_${sTag}`, [sx * (L.backW * 0.20), L.seatY + 0.04 * S, traceryZ + 0.016 * S], [sx * (L.backW * 0.20), traceryY0 + 0.06 * S, traceryZ + 0.012 * S], 0.011 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
    }

    // Crown Finial Spire, Cut Gem Cabochon & Heraldic Crest Medallion Decal
    const crownFinialGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.050 * S, 0.035 * S], [0.024 * S, 0.08 * S],
        [0.036 * S, 0.125 * S], [0.014 * S, 0.18 * S], [0.004 * S, 0.22 * S], [0, 0.22 * S]
    ], 10);
    const crownFinial = markNamedPart(makeMesh('throne_crown_finial', crownFinialGeo, matBrass));
    crownFinial.position.set(0, archPeakY - 0.03 * S, L.backZ);
    const crownCross = makeMesh('throne_crown_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matBrass);
    crownCross.position.set(0, archPeakY + 0.085 * S, L.backZ);
    const crownGem = markNamedPart(makeMesh('throne_crown_gem', new THREE.OctahedronGeometry(0.036 * S, 1), matGem));
    crownGem.scale.set(0.85, 1.15, 0.60);
    crownGem.position.set(0, archPeakY - 0.11 * S, L.backZ + L.backThick * 0.5 + 0.020 * S);
    animGroup.add(crownFinial, crownCross, crownGem);
    crownFinialGeo.dispose();

    const crestY = archSpringY + (archPeakY - archSpringY) * 0.28;
    const crestDiscGeo = makeLatheProfile([
        [0, 0], [L.rCrest, 0], [L.rCrest, 0.018 * S], [L.rCrest * 0.90, 0.024 * S], [0, 0.024 * S]
    ], 20);
    const crestMedallion = markNamedPart(makeMesh('throne_heraldic_medallion', crestDiscGeo, matBrass));
    crestMedallion.rotation.x = Math.PI * 0.5;
    crestMedallion.position.set(0, crestY, L.backZ + L.backThick * 0.5 + 0.004 * S);
    animGroup.add(crestMedallion);
    crestDiscGeo.dispose();

    const decalDiam = L.rCrest * 1.72;
    mountSurfaceDecal('throne_crest_decal', crestMedallion, matCrestDecal, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    // 7. Back-3/4 Architectural Wainscoting & Forged Iron Straps (-Z Polish)
    const rearWainscotH = backPadH + 0.12 * S;
    const rearWainscot = markNamedPart(makeMesh('throne_rear_wainscot', makeRecessedPanel(L.backW - 0.12 * S, rearWainscotH, 0.036 * S, 0.042 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }), matWood));
    rearWainscot.position.set(0, backPadCenterY + 0.02 * S, L.backZ - L.backThick * 0.5 - 0.008 * S);
    const rearPlaque = makeMesh('throne_rear_crest_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.12 * S, 0.016 * S, 0.006 * S, 1, 2.5)), matBrass);
    rearPlaque.position.set(0, crestY - 0.06 * S, L.backZ - L.backThick * 0.5 - 0.006 * S);
    animGroup.add(rearWainscot, rearPlaque);

    for (const sy of [L.seatY + 0.18 * S, L.armY + 0.34 * S]) {
        const rearStrap = makeMesh(`throne_rear_strap_${sy > 0.8 * S ? 'top' : 'low'}`, makeRoundedBox(L.backW - 0.04 * S, 0.034 * S, 0.014 * S, 0.004 * S, 1, 2.5), matIron);
        rearStrap.position.set(0, sy, L.backZ - L.backThick * 0.5 - 0.024 * S);
        animGroup.add(rearStrap);
    }

    // 8. Structure Knob: Twin Wrought-Iron Candelabra Sconces
    if (hasCandelabraSconces) {
        const sconceY = pillarTopY - 0.28 * S;
        const dripCupGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.046 * S, 0.018 * S], [0.040 * S, 0.024 * S], [0.018 * S, 0.010 * S], [0, 0.010 * S]
        ], 12);
        const candleGeo = makeLatheProfile([
            [0, 0], [L.rCandle, 0], [L.rCandle * 0.94, 0.105 * S], [L.rCandle * 0.72, 0.115 * S], [0, 0.115 * S]
        ], 10);
        const flameGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0.012 * S], [0.012 * S, 0.024 * S], [0.005 * S, 0.042 * S], [0, 0.052 * S]
        ], 8);

        for (const sx of [-1, 1]) {
            const sTag = sx > 0 ? 'l' : 'r';
            const px = sx * (L.backW * 0.5 + 0.028 * S);
            const armPts = [
                [px, sconceY - 0.02 * S, L.backZ + 0.01 * S],
                [px + sx * 0.08 * S, sconceY - 0.04 * S, L.backZ + 0.06 * S],
                [px + sx * 0.14 * S, sconceY + 0.03 * S, L.backZ + 0.11 * S]
            ];
            const sconceArmGeo = makeTaperedTube(armPts, [0.013 * S, 0.011 * S, 0.010 * S], 10, 8);
            const sconceArm = markNamedPart(makeMesh(`throne_sconce_arm_${sTag}`, sconceArmGeo, matIron));
            animGroup.add(sconceArm);
            sconceArmGeo.dispose();

            const tipX = px + sx * 0.14 * S;
            const tipY = sconceY + 0.025 * S;
            const tipZ = L.backZ + 0.11 * S;
            const cup = makeMesh(`throne_sconce_cup_${sTag}`, dripCupGeo, matBrass);
            cup.position.set(tipX, tipY, tipZ);

            const tiltZ = (rand() - 0.5) * 0.06;
            const candle = makeMesh(`throne_sconce_candle_${sTag}`, candleGeo, matWax);
            candle.position.set(tipX, tipY + 0.008 * S, tipZ);
            candle.rotation.z = tiltZ;

            const flame = makeMesh(`throne_sconce_flame_${sTag}`, flameGeo, matGlow, false);
            flame.position.set(tipX - Math.sin(tiltZ) * 0.115 * S, tipY + 0.122 * S, tipZ);

            animGroup.add(cup, candle, flame);
        }
        dripCupGeo.dispose();
        candleGeo.dispose();
        flameGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatY, 0.03 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_throne_seat_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.armY * 0.52, 0.01 * S],
        halfExtents: [L.seatW * 0.56, L.armY * 0.52, L.seatD * 0.54],
        layer: 'prop'
    });
    addCollider({
        name: 'col_throne_backrest',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.backH * 0.5, L.backZ],
        halfExtents: [L.backW * 0.54, L.backH * 0.5, L.backThick * 0.72],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}