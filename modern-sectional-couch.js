// Asset: modern_sectional_couch | Pack: interior | OpenPoly3D V1.0 Recipe
// L-shaped modern sectional sofa with turned wood plinth, plump G2 cushions, rear slatted backrest & sliding under-chaise storage drawer.
export const meta = {
    id: 'modern_sectional_couch',
    name: 'Modern Sectional Couch',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'openable_drawer', 'surface_placement'],
    sceneTags: ['couch', 'sofa', 'sectional', 'furniture', 'interior', 'lounge', 'living_room', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oatmeal_walnut', options: ['oatmeal_walnut', 'sage_oak', 'charcoal_brass', 'terracotta_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.50, min: 2.20, max: 2.80, step: 0.15 },
        hasThrowSet: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oatmeal Walnut Lounge', values: { colorway: 'oatmeal_walnut', accentColor: '', widthSpan: 2.50, hasThrowSet: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Studio Sofa', values: { colorway: 'sage_oak', accentColor: '', widthSpan: 2.20, hasThrowSet: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Storage', values: { colorway: 'charcoal_brass', accentColor: '', widthSpan: 2.80, hasThrowSet: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Cove Glow', values: { colorway: 'oatmeal_walnut', accentColor: '#FF9E2C', widthSpan: 2.65, hasThrowSet: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Terracotta Minimal', values: { colorway: 'terracotta_ash', accentColor: '#FFF2A6', widthSpan: 2.35, hasThrowSet: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['modern_coffee_table', 'midcentury_floor_lamp', 'woven_lounge_rug', 'floating_media_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oatmeal_walnut', 'sage_oak', 'charcoal_brass', 'terracotta_ash'], 'oatmeal_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 2.20, 2.80, 2.50);
    const hasThrowSet = options.hasThrowSet !== undefined ? Boolean(options.hasThrowSet) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasThrowSet, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oatmeal_walnut: { fabric: '#DDD2C2', pillow: '#B85D43', throwCloth: '#486058', wood: '#6E4726', metal: '#D4A24C', ceramic: '#FFF6E5', glow: '#FF9E2C' },
        sage_oak: { fabric: '#7D9282', pillow: '#E6D5B8', throwCloth: '#C97B53', wood: '#B88D5E', metal: '#B8C4D0', ceramic: '#F4F1EA', glow: '#FFE4A3' },
        charcoal_brass: { fabric: '#3E444E', pillow: '#C98A3C', throwCloth: '#8C96A4', wood: '#4A3321', metal: '#D4A24C', ceramic: '#E5EBF2', glow: '#FFAE42' },
        terracotta_ash: { fabric: '#B66249', pillow: '#E8DEC8', throwCloth: '#3B4D59', wood: '#C9AE8B', metal: '#3A414A', ceramic: '#FFF6E5', glow: '#FFB85C' }
    };
    const pal = PALETTES[colorway] || PALETTES.oatmeal_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalW = widthSpan * S;
    const halfW = totalW * 0.5;
    const armW = 0.18 * S;
    const innerW = totalW - 2 * armW;
    const chaiseW = Math.min(0.92 * S, innerW * 0.40);
    const mainSeatSpanW = innerW - chaiseW;
    const mainD = 0.94 * S;
    const chaiseD = 1.62 * S;
    const zBack = -0.48 * S;
    const backThick = 0.16 * S;
    const zMainFront = zBack + mainD;
    const zChaiseFront = zBack + chaiseD;
    const legH = 0.14 * S;
    const plinthWoodH = 0.065 * S;
    const deckUphH = 0.085 * S;
    const deckTopY = legH + plinthWoodH + deckUphH;
    const seatCushH = 0.148 * S;
    const seatTopY = deckTopY + seatCushH - 0.008 * S;
    const armTopY = 0.62 * S;
    const backTopY = 0.78 * S;
    const chaiseOuterX = -halfW;
    const chaiseInnerX = -halfW + armW + chaiseW;
    const chaiseCenterX = -halfW + armW + chaiseW * 0.5;
    const mainCenterX = chaiseInnerX + mainSeatSpanW * 0.5;
    const drawerW = chaiseW - 0.06 * S;
    const drawerH = 0.115 * S;
    const drawerD = (chaiseD - mainD) - 0.08 * S;

    const L = strictLayout({
        S, totalW, halfW, armW, innerW, chaiseW, mainSeatSpanW,
        mainD, chaiseD, zBack, backThick, zMainFront, zChaiseFront,
        mainCenterZ: zBack + mainD * 0.5,
        chaiseCenterZ: zBack + chaiseD * 0.5,
        chaiseExtD: chaiseD - mainD,
        legH, plinthWoodH, deckUphH, deckTopY, seatCushH, seatTopY,
        armTopY, backTopY, chaiseOuterX, chaiseInnerX, chaiseCenterX, mainCenterX,
        drawerW, drawerH, drawerD,
        drawerY: legH + drawerH * 0.5 + 0.008 * S,
        drawerStroke: 0.42 * S,
        smooth: clamp(roleProfile.smoothness, 2.15, 2.50, 2.25)
    });

    const matFabric = makeMat('mat_couch_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.86, metalness: 0.02,
        microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matPillow = makeMat('mat_couch_pillow', 'cloth_accent', {
        color: pal.pillow, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', weathering: 'none'
    });
    const matThrow = makeMat('mat_couch_throw', 'cloth_accent', {
        color: pal.throwCloth, roughness: 0.90, metalness: 0.01,
        microKind: 'cloth', weathering: 'none'
    });
    const matWood = makeMat('mat_couch_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03,
        microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_couch_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_couch_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.14, metalness: 0.08
    });
    const matCoffee = makeMat('mat_couch_coffee', 'secondary_trim', {
        color: '#3B2314', roughness: 0.12, metalness: 0.05
    });
    const matLed = makeMat('mat_couch_led', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oatmeal_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_couch_fabric) matByName.mat_couch_fabric.color.set(p.fabric);
        if (matByName.mat_couch_pillow) matByName.mat_couch_pillow.color.set(p.pillow);
        if (matByName.mat_couch_throw) matByName.mat_couch_throw.color.set(p.throwCloth);
        if (matByName.mat_couch_wood) matByName.mat_couch_wood.color.set(p.wood);
        if (matByName.mat_couch_metal) matByName.mat_couch_metal.color.set(p.metal);
        if (matByName.mat_couch_ceramic) matByName.mat_couch_ceramic.color.set(p.ceramic);
        if (matByName.mat_couch_led) {
            matByName.mat_couch_led.color.set(g);
            setDayEmissive(matByName.mat_couch_led, g, 0.12);
            setNightEmissive(matByName.mat_couch_led, g, 1.45);
        }
    });

    // 1. Primary Wood Plinth & Recessed Chaise Bay (True Hollow Cavity for Storage Drawer)
    const plinthMain = markNamedPart(makeMesh(
        'couch_plinth_main',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW, L.plinthWoodH, L.mainD, 0.012 * S, 2, 2.55)),
        matWood
    ));
    plinthMain.position.set(0, L.legH + L.plinthWoodH * 0.5, L.mainCenterZ);

    const deckMain = markNamedPart(makeMesh(
        'couch_deck_main',
        makeRoundedBox(L.totalW - 0.016 * S, L.deckUphH, L.mainD - 0.016 * S, 0.016 * S, 2, 2.4),
        matFabric
    ));
    deckMain.position.set(0, L.legH + L.plinthWoodH + L.deckUphH * 0.5 - 0.004 * S, L.mainCenterZ);
    animGroup.add(plinthMain, deckMain);

    const chaiseBaySideW = 0.055 * S;
    const chaiseBayH = L.plinthWoodH + L.deckUphH - 0.036 * S;
    const chaiseExtCenterZ = L.zMainFront + L.chaiseExtD * 0.5;
    const chaiseSideRailL = makeMesh(
        'couch_chaise_rail_inner',
        bakeConvexEdgeHighlight(makeRoundedBox(chaiseBaySideW, chaiseBayH, L.chaiseExtD + 0.02 * S, 0.010 * S, 2, 2.55)),
        matWood
    );
    chaiseSideRailL.position.set(L.chaiseInnerX - chaiseBaySideW * 0.5, L.legH + chaiseBayH * 0.5, chaiseExtCenterZ - 0.01 * S);

    const chaiseSideRailR = makeMesh(
        'couch_chaise_rail_outer',
        bakeConvexEdgeHighlight(makeRoundedBox(L.armW, chaiseBayH, L.chaiseExtD + 0.02 * S, 0.010 * S, 2, 2.55)),
        matWood
    );
    chaiseSideRailR.position.set(L.chaiseOuterX + L.armW * 0.5, L.legH + chaiseBayH * 0.5, chaiseExtCenterZ - 0.01 * S);

    const chaiseTopDeck = markNamedPart(makeMesh(
        'couch_chaise_top_deck',
        makeRoundedBox(L.chaiseW + L.armW - 0.014 * S, 0.044 * S, L.chaiseExtD + 0.02 * S, 0.012 * S, 2, 2.45),
        matFabric
    ));
    chaiseTopDeck.position.set(L.chaiseOuterX + (L.chaiseW + L.armW) * 0.5, L.deckTopY - 0.022 * S, chaiseExtCenterZ - 0.01 * S);
    animGroup.add(chaiseSideRailL, chaiseSideRailR, chaiseTopDeck);

    // 2. Turned Splayed Wood Legs + Brass Ferrules + Outer Tie Stretchers
    const legGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.021 * S, 0.035 * S], [0.032 * S, L.legH + 0.015 * S], [0, L.legH + 0.015 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.019 * S, 0], [0.023 * S, 0.048 * S], [0, 0.048 * S]
    ], 10);
    const legCoords = [
        ['rl', L.halfW - 0.09 * S, L.zBack + 0.09 * S],
        ['rm', 0, L.zBack + 0.09 * S],
        ['rr', -L.halfW + 0.09 * S, L.zBack + 0.09 * S],
        ['fl', L.halfW - 0.09 * S, L.zMainFront - 0.09 * S],
        ['fm', L.chaiseInnerX + 0.08 * S, L.zMainFront - 0.09 * S],
        ['cfr', -L.halfW + 0.09 * S, L.zChaiseFront - 0.09 * S],
        ['cfl', L.chaiseInnerX - 0.03 * S, L.zChaiseFront - 0.09 * S]
    ];
    for (const [tag, lx, lz] of legCoords) {
        const leg = markNamedPart(makeMesh(`couch_leg_${tag}`, legGeo, matWood));
        leg.position.set(lx, 0, lz);
        const fer = makeMesh(`couch_ferrule_${tag}`, ferruleGeo, matMetal);
        fer.position.set(lx, 0, lz);
        animGroup.add(leg, fer);
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    makeStrutBetween('couch_stretcher_l', [L.halfW - 0.09 * S, 0.065 * S, L.zBack + 0.09 * S], [L.halfW - 0.09 * S, 0.065 * S, L.zMainFront - 0.09 * S], 0.010 * S, matMetal, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('couch_stretcher_r', [-L.halfW + 0.09 * S, 0.065 * S, L.zBack + 0.09 * S], [-L.halfW + 0.09 * S, 0.065 * S, L.zChaiseFront - 0.09 * S], 0.010 * S, matMetal, { parent: animGroup, embed: 0.015 * S });

    // 3. Sliding Under-Chaise Storage Drawer (prismatic_slide, zeroed pivot)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_chaise_pivot', animGroup, [L.chaiseCenterX, L.drawerY, L.zChaiseFront - 0.022 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_chaise_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'couch_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'couch_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.018 * S, 0.022 * S, 0.007 * S, 2, 2.55)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.008 * S);

    const drawerPull = makeMesh(
        'couch_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6)),
        matMetal
    );
    drawerPull.position.set(0, 0.012 * S, 0.026 * S);

    const drawerLinen = makeMesh(
        'couch_drawer_linen',
        makeRoundedBox(L.drawerW * 0.62, 0.048 * S, L.drawerD * 0.54, 0.016 * S, 2, 2.2),
        matThrow
    );
    drawerLinen.position.set(-L.drawerW * 0.08, -L.drawerH * 0.14, -L.drawerD * 0.52);
    drawerLinen.rotation.y = 0.08;
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerLinen);

    // 4. Sculpted Backrest Shell, Rear Architectural Timber Slats (Back 3/4 Polish) & Track Armrests
    const backShellH = L.backTopY - L.deckTopY + 0.04 * S;
    const backShell = markNamedPart(makeMesh(
        'couch_backrest_shell',
        makeRoundedBox(L.totalW, backShellH, L.backThick, 0.036 * S, 2, 2.35),
        matFabric
    ));
    backShell.position.set(0, L.deckTopY + backShellH * 0.5 - 0.02 * S, L.zBack + L.backThick * 0.5);
    animGroup.add(backShell);

    const rearPanelW = L.totalW - 0.14 * S;
    const rearPanelH = backShellH - 0.10 * S;
    const rearWoodFrame = markNamedPart(makeMesh(
        'couch_rear_panel',
        makeRecessedPanel(rearPanelW, rearPanelH, 0.024 * S, 0.032 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matWood
    ));
    rearWoodFrame.position.set(0, L.deckTopY + backShellH * 0.5 - 0.02 * S, L.zBack - 0.006 * S);

    const rearBrassBar = makeMesh(
        'couch_rear_brass_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(rearPanelW - 0.08 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.6)),
        matMetal
    );
    rearBrassBar.position.set(0, L.deckTopY + backShellH * 0.5 - 0.02 * S, L.zBack - 0.018 * S);
    animGroup.add(rearWoodFrame, rearBrassBar);

    const slatCount = 5;
    for (let i = 0; i < slatCount; i++) {
        const u = (i / (slatCount - 1)) - 0.5;
        const slat = makeMesh(
            `couch_rear_slat_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, rearPanelH - 0.06 * S, 0.012 * S, 0.004 * S, 1, 2.6)),
            matWood
        );
        slat.position.set(u * (rearPanelW - 0.24 * S), L.deckTopY + backShellH * 0.5 - 0.02 * S, L.zBack - 0.012 * S);
        animGroup.add(slat);
    }

    const armH = L.armTopY - L.deckTopY + 0.03 * S;
    const armL = markNamedPart(makeMesh(
        'couch_arm_l',
        makeRoundedBox(L.armW, armH, L.mainD - 0.02 * S, 0.034 * S, 2, 2.3),
        matFabric
    ));
    armL.position.set(L.halfW - L.armW * 0.5, L.deckTopY + armH * 0.5 - 0.015 * S, L.mainCenterZ + 0.005 * S);

    const armR = markNamedPart(makeMesh(
        'couch_arm_r',
        makeRoundedBox(L.armW, armH, L.mainD + 0.18 * S, 0.034 * S, 2, 2.3),
        matFabric
    ));
    armR.position.set(-L.halfW + L.armW * 0.5, L.deckTopY + armH * 0.5 - 0.015 * S, L.zBack + (L.mainD + 0.18 * S) * 0.5 + 0.005 * S);
    animGroup.add(armL, armR);

    // 5. Plump G2 Seat & Backrest Cushions + Tufted Button Accents
    const seatCushW = L.mainSeatSpanW * 0.5 - 0.012 * S;
    const seatCushD = L.mainD - L.backThick + 0.03 * S;
    const seatCushZ = L.zBack + L.backThick + seatCushD * 0.5 - 0.02 * S;
    const tuftGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);

    for (let i = 0; i < 2; i++) {
        const cx = L.chaiseInnerX + (i + 0.5) * (L.mainSeatSpanW * 0.5);
        const cush = markNamedPart(makeMesh(
            `couch_seat_main_${i + 1}`,
            makeRoundedBox(seatCushW, L.seatCushH, seatCushD, 0.052 * S, 3, L.smooth),
            matFabric
        ));
        cush.position.set(cx, L.deckTopY + L.seatCushH * 0.5 - 0.008 * S, seatCushZ);
        animGroup.add(cush);

        for (const sx of [-1, 1]) {
            const tuft = makeMesh(`couch_tuft_m${i + 1}_${sx > 0 ? 'l' : 'r'}`, tuftGeo, matPillow, false);
            tuft.scale.set(1, 0.45, 1);
            tuft.position.set(cx + sx * seatCushW * 0.22, L.seatTopY - 0.004 * S, seatCushZ);
            animGroup.add(tuft);
        }
    }

    const chaiseCushD = L.chaiseD - L.backThick + 0.025 * S;
    const chaiseCushZ = L.zBack + L.backThick + chaiseCushD * 0.5 - 0.02 * S;
    const chaiseCush = markNamedPart(makeMesh(
        'couch_seat_chaise',
        makeRoundedBox(L.chaiseW - 0.014 * S, L.seatCushH, chaiseCushD, 0.054 * S, 3, L.smooth),
        matFabric
    ));
    chaiseCush.position.set(L.chaiseCenterX, L.deckTopY + L.seatCushH * 0.5 - 0.008 * S, chaiseCushZ);
    animGroup.add(chaiseCush);

    for (const tz of [-0.28 * S, 0.14 * S, 0.56 * S]) {
        const tuft = makeMesh(`couch_tuft_ch_${tz > 0 ? (tz > 0.3 * S ? 'f' : 'm') : 'b'}`, tuftGeo, matPillow, false);
        tuft.scale.set(1, 0.45, 1);
        tuft.position.set(L.chaiseCenterX, L.seatTopY - 0.004 * S, chaiseCushZ + tz - 0.12 * S);
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    const backCushH = 0.41 * S;
    const backCushD = 0.19 * S;
    const backCushSpecs = [
        ['1', L.chaiseCenterX, L.chaiseW - 0.025 * S],
        ['2', L.chaiseInnerX + L.mainSeatSpanW * 0.25, seatCushW - 0.012 * S],
        ['3', L.chaiseInnerX + L.mainSeatSpanW * 0.75, seatCushW - 0.012 * S]
    ];
    for (const [idx, bx, bw] of backCushSpecs) {
        const bc = markNamedPart(makeMesh(
            `couch_back_cush_${idx}`,
            makeRoundedBox(bw, backCushH, backCushD, 0.058 * S, 3, 2.15),
            matFabric
        ));
        bc.position.set(bx, L.seatTopY + backCushH * 0.44, L.zBack + L.backThick + backCushD * 0.42);
        bc.rotation.x = -0.15;
        animGroup.add(bc);
    }

    // 6. Optional Throw Pillows, Draped Knit Blanket & Clip-On Walnut Arm Tray + Ceramic Mug
    if (hasThrowSet) {
        const pillowSpecs = [
            ['1', L.halfW - L.armW - 0.20 * S, L.seatTopY + 0.155 * S, L.zBack + L.backThick + 0.22 * S, [-0.22, -0.42, 0.08], matPillow],
            ['2', L.chaiseInnerX + 0.08 * S, L.seatTopY + 0.145 * S, L.zBack + L.backThick + 0.23 * S, [-0.18, 0.16, -0.06], matThrow],
            ['3', -L.halfW + L.armW + 0.21 * S, L.seatTopY + 0.155 * S, L.zBack + L.backThick + 0.23 * S, [-0.20, 0.38, -0.09], matPillow]
        ];
        for (const [idx, px, py, pz, rot, mat] of pillowSpecs) {
            const pMesh = markNamedPart(makeMesh(
                `couch_pillow_${idx}`,
                makeRoundedBox(0.34 * S, 0.31 * S, 0.12 * S, 0.048 * S, 3, 2.15),
                mat
            ));
            pMesh.position.set(px, py, pz);
            pMesh.rotation.set(rot[0], rot[1] + (rand() - 0.5) * 0.06, rot[2]);
            animGroup.add(pMesh);
        }

        const throwLap = markNamedPart(makeMesh(
            'couch_throw_lap',
            makeRoundedBox(L.chaiseW * 0.56, 0.028 * S, 0.44 * S, 0.012 * S, 2, 2.2),
            matThrow
        ));
        throwLap.position.set(L.chaiseCenterX - L.chaiseW * 0.12, L.seatTopY + 0.008 * S, L.zChaiseFront - 0.24 * S);
        throwLap.rotation.y = 0.04;

        const throwDrapeGeo = makeSubdividedSheet(L.chaiseW * 0.55, 0.28 * S, 0.022 * S, {
            segX: 10, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 1.06,
            curveZ: 0.018 * S, pleatAmp: 0.008 * S, pleatCount: 4, centered: false
        });
        const throwDrape = makeMesh('couch_throw_drape', throwDrapeGeo, matThrow);
        throwDrape.position.set(L.chaiseCenterX - L.chaiseW * 0.12, L.seatTopY + 0.004 * S, L.zChaiseFront + 0.006 * S);
        throwDrape.rotation.y = 0.04;
        animGroup.add(throwLap, throwDrape);

        const trayX = L.halfW - L.armW * 0.5;
        const trayZ = L.mainCenterZ + 0.08 * S;
        const trayW = L.armW + 0.044 * S;
        const trayD = 0.34 * S;
        const trayTop = markNamedPart(makeMesh(
            'couch_arm_tray_top',
            bakeConvexEdgeHighlight(makeRoundedBox(trayW, 0.020 * S, trayD, 0.006 * S, 2, 2.55)),
            matWood
        ));
        trayTop.position.set(trayX, L.armTopY + 0.010 * S, trayZ);

        const trayFlangeL = makeMesh('couch_arm_tray_flange_l', makeRoundedBox(0.016 * S, 0.095 * S, trayD - 0.016 * S, 0.005 * S, 1, 2.55), matWood);
        trayFlangeL.position.set(trayX + trayW * 0.5 - 0.008 * S, L.armTopY - 0.040 * S, trayZ);
        const trayFlangeR = makeMesh('couch_arm_tray_flange_r', makeRoundedBox(0.016 * S, 0.095 * S, trayD - 0.016 * S, 0.005 * S, 1, 2.55), matWood);
        trayFlangeR.position.set(trayX - trayW * 0.5 + 0.008 * S, L.armTopY - 0.040 * S, trayZ);
        animGroup.add(trayTop, trayFlangeL, trayFlangeR);

        const mugY = L.armTopY + 0.018 * S;
        const mugZ = trayZ + 0.03 * S;
        const mugGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.040 * S, 0.088 * S], [0.035 * S, 0.092 * S],
            [0.031 * S, 0.086 * S], [0.029 * S, 0.014 * S], [0, 0.014 * S]
        ], 12);
        const mugBody = markNamedPart(makeMesh('couch_mug_body', mugGeo, matCeramic));
        mugBody.position.set(trayX, mugY, mugZ);
        mugGeo.dispose();

        const mugHandleGeo = makeTaperedTube([
            [0.035 * S, 0.072 * S, 0], [0.062 * S, 0.066 * S, 0],
            [0.064 * S, 0.034 * S, 0], [0.035 * S, 0.026 * S, 0]
        ], 0.007 * S, 8, 6);
        const mugHandle = makeMesh('couch_mug_handle', mugHandleGeo, matCeramic);
        mugHandle.position.set(trayX, mugY, mugZ);

        const coffeeDiskGeo = makeLatheProfile([[0, 0], [0.031 * S, 0], [0.031 * S, 0.008 * S], [0, 0.008 * S]], 10);
        const coffeeDisk = makeMesh('couch_mug_coffee', coffeeDiskGeo, matCoffee, false);
        coffeeDisk.position.set(trayX, mugY + 0.074 * S, mugZ);
        coffeeDiskGeo.dispose();
        animGroup.add(mugBody, mugHandle, coffeeDisk);
    }

    // 7. Localized Warm Ambient Under-Plinth Cove LED Strip (<= 10% Night Accent)
    const ledMain = makeMesh(
        'couch_led_strip_main',
        makeRoundedBox(L.mainSeatSpanW * 0.86, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5),
        matLed, false
    );
    ledMain.position.set(L.mainCenterX, L.legH - 0.005 * S, L.zMainFront - 0.035 * S);

    const ledSide = makeMesh(
        'couch_led_strip_chaise',
        makeRoundedBox(0.014 * S, 0.012 * S, L.chaiseExtD * 0.72, 0.004 * S, 1, 2.5),
        matLed, false
    );
    ledSide.position.set(L.chaiseOuterX + 0.035 * S, L.legH - 0.005 * S, chaiseExtCenterZ);
    animGroup.add(ledMain, ledSide);

    // 8. Standard Sockets & 2-Box L-Shape Analytical Colliders
    addSocket('seat_point', animGroup, [L.mainCenterX, L.seatTopY, L.mainCenterZ + 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('seat_point_2', animGroup, [L.chaiseCenterX, L.seatTopY, L.chaiseCenterZ + 0.08 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cup_slot', animGroup, [L.halfW - L.armW * 0.5, L.armTopY + (hasThrowSet ? 0.020 * S : 0), L.mainCenterZ - 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_couch_main',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.backTopY * 0.5, L.mainCenterZ],
        halfExtents: [L.halfW, L.backTopY * 0.5, L.mainD * 0.5],
        layer: 'prop'
    });
    addCollider({
        name: 'col_couch_chaise',
        type: 'box',
        parentNode: animGroup,
        center: [L.chaiseOuterX + (L.chaiseW + L.armW) * 0.5, L.seatTopY * 0.5, chaiseExtCenterZ],
        halfExtents: [(L.chaiseW + L.armW) * 0.5, L.seatTopY * 0.5, L.chaiseExtD * 0.5],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}