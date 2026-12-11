// Asset: pastel_ice_cream_stand | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Vinyl-chibi retail ice cream stand with articulated glass freezer lid, sliding rear cash drawer,
// flared striped awning, rooftop soft-serve mascot, and localized warm night fairy lights.

export const meta = {
    id: 'pastel_ice_cream_stand',
    name: 'Pastel Ice Cream Stand',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['retail_kiosk', 'openable_freezer', 'openable_drawer', 'surface_placement', 'night_signage'],
    sceneTags: ['ice_cream', 'stand', 'kiosk', 'retail', 'shop', 'food', 'dessert', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_cream', options: ['strawberry_cream', 'mint_pistachio', 'berry_sorbet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.50, max: 2.10, step: 0.15 },
        hasMenuBoardAndMascot: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Strawberry Cream Stand', values: { colorway: 'strawberry_cream', accentColor: '', widthSpan: 1.80, hasMenuBoardAndMascot: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mint Cart', values: { colorway: 'mint_pistachio', accentColor: '', widthSpan: 1.50, hasMenuBoardAndMascot: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Berry Parlor', values: { colorway: 'berry_sorbet', accentColor: '', widthSpan: 2.10, hasMenuBoardAndMascot: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Evening Gelato Kiosk', values: { colorway: 'strawberry_cream', accentColor: '#FF9E2C', widthSpan: 1.65, hasMenuBoardAndMascot: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Mint Counter', values: { colorway: 'mint_pistachio', accentColor: '#00E5FF', widthSpan: 1.95, hasMenuBoardAndMascot: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gelato_patio_table_set', 'waffle_cone_display_rack', 'retro_milkshake_blender', 'pastel_menu_easel_sign'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_cream', 'mint_pistachio', 'berry_sorbet'], 'strawberry_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.50, 2.10, 1.80);
    const hasMenuBoardAndMascot = options.hasMenuBoardAndMascot !== undefined ? Boolean(options.hasMenuBoardAndMascot) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasMenuBoardAndMascot, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_cream: {
            body: '#FFF3E4', stripe: '#F26B8A', wood: '#B87D4B', dark: '#3D3542',
            brass: '#D8A64E', steel: '#B9C7D4', scoopA: '#FF7FA0', scoopB: '#FFF5D6', scoopC: '#7FE0B8', glow: '#FF9E2C'
        },
        mint_pistachio: {
            body: '#F4FBF6', stripe: '#4FB896', wood: '#C48D5A', dark: '#2F3D3B',
            brass: '#D6A44A', steel: '#B6C6D2', scoopA: '#78DFB0', scoopB: '#FFF6DE', scoopC: '#FFB07C', glow: '#FFE066'
        },
        berry_sorbet: {
            body: '#FBF2FA', stripe: '#8D5FD3', wood: '#A86E42', dark: '#352D46',
            brass: '#E0AE56', steel: '#BCC8D6', scoopA: '#B07CFF', scoopB: '#FF82A9', scoopC: '#FFF1C9', glow: '#FF7AD9'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const standW = widthSpan * S;
    const standD = 0.94 * S;
    const freezerW = Math.min(standW * 0.54, 1.02 * S);
    const freezerD = 0.54 * S;
    const L = strictLayout({
        S,
        standW,
        standD,
        footH: 0.045 * S,
        plinthH: 0.095 * S,
        counterH: 0.82 * S,
        topThick: 0.065 * S,
        bodyH: 0.64 * S,
        canopyY: 2.16 * S,
        roofW: standW + 0.34 * S,
        roofD: standD + 0.36 * S,
        pitchH: 0.42 * S,
        roofThick: 0.08 * S,
        roofSag: 0.05 * S,
        postW: 0.072 * S,
        freezerW,
        freezerD,
        freezerH: 0.20 * S,
        freezerX: -standW * 0.16,
        freezerZ: 0.04 * S,
        drawerW: 0.46 * S,
        drawerH: 0.16 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.26 * S,
        maxLidOpenRad: (62 * Math.PI) / 180,
        hasMenuBoardAndMascot
    });

    const matBody = makeMat('mat_stand_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_stand_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matDark = makeMat('mat_stand_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.84, metalness: 0.04
    });
    const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_stand_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_stand_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matScoopA = makeMat('mat_scoop_a', 'organic_skin', { color: pal.scoopA, roughness: 0.42, metalness: 0.02 });
    const matScoopB = makeMat('mat_scoop_b', 'organic_skin', { color: pal.scoopB, roughness: 0.44, metalness: 0.02 });
    const matScoopC = makeMat('mat_scoop_c', 'organic_skin', { color: pal.scoopC, roughness: 0.42, metalness: 0.02 });
    const matCone = makeMat('mat_waffle_cone', 'wood_natural', {
        color: '#D99B52', roughness: 0.76, metalness: 0.02, microKind: 'woven_basket'
    });
    const matCherry = makeMat('mat_cherry_glaze', 'emissive_core', {
        color: '#E62E4D', roughness: 0.14, metalness: 0.06,
        emissive: '#E62E4D', emissiveIntensity: 0.08, dayEmissive: '#E62E4D', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FF3B6B', nightEmissiveIntensity: 0.45
    });
    const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const frontSignMat = makeCanvasDecal('mat_front_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.body;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.beginPath();
        ctx2d.arc(82, h * 0.5, 42, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.scoopB;
        ctx2d.beginPath();
        ctx2d.arc(82, h * 0.44, 24, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.dark;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GELATO', w * 0.58, h * 0.38, w * 0.68);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('& WAFFLE CONES', w * 0.58, h * 0.68, w * 0.68);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.06, transparent: false });

    const posScreenMat = makeCanvasDecal('mat_pos_screen_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#182430';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#38F2B8';
        ctx2d.font = 'bold 64px monospace';
        ctx2d.textAlign = 'right';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('$4.50', w - 26, h * 0.44, w - 52);
        ctx2d.fillStyle = '#9AD8FF';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('2 SCOOPS · READY', w - 26, h * 0.78, w - 52);
    }, {
        width: 256, height: 160, roughness: 0.14, metalness: 0.08, transparent: false,
        emissive: '#38F2B8', emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: '#38F2B8', dayEmissiveIntensity: 0.25,
        nightEmissive: '#38F2B8', nightEmissiveIntensity: 0.95
    });

    const menuBoardMat = makeCanvasDecal('mat_menu_board_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2F36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFF3E4';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFD166';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TODAY MENU', w * 0.5, 68, w - 48);
        ctx2d.fillStyle = '#FFF5E4';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('1 Scoop', 34, 136, 150);
        ctx2d.fillText('2 Scoops', 34, 186, 150);
        ctx2d.fillText('Sundae', 34, 236, 150);
        ctx2d.fillStyle = '#FF99B8';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('$3.00', w - 34, 136, 110);
        ctx2d.fillText('$4.50', w - 34, 186, 110);
        ctx2d.fillText('$6.00', w - 34, 236, 110);
    }, { width: 256, height: 320, roughness: 0.78, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stand_body) matByName.mat_stand_body.color.set(p.body);
        if (matByName.mat_stand_stripe) matByName.mat_stand_stripe.color.set(p.stripe);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_dark) matByName.mat_stand_dark.color.set(p.dark);
        if (matByName.mat_scoop_a) matByName.mat_scoop_a.color.set(p.scoopA);
        if (matByName.mat_scoop_b) matByName.mat_scoop_b.color.set(p.scoopB);
        if (matByName.mat_scoop_c) matByName.mat_scoop_c.color.set(p.scoopC);
        if (matByName.mat_stand_glow) {
            matByName.mat_stand_glow.color.set(g);
            setDayEmissive(matByName.mat_stand_glow, g, 0.22);
            setNightEmissive(matByName.mat_stand_glow, g, 1.55);
        }
        if (matByName.mat_pos_screen_decal) {
            setDayEmissive(matByName.mat_pos_screen_decal, '#38F2B8', 0.25);
            setNightEmissive(matByName.mat_pos_screen_decal, '#38F2B8', 0.95);
        }
    });

    const cabinetGroup = makeGroup('stand_cabinet_group');
    animGroup.add(cabinetGroup);

    const footGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.044 * S, 0.024 * S], [0.034 * S, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            foot.position.set(sx * (L.standW * 0.45), 0, sz * (L.standD * 0.43));
            cabinetGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthBaseY = L.footH;
    const plinth = markNamedPart(makeMesh('stand_base_plinth', makeRoundedBox(L.standW + 0.05 * S, L.plinthH, L.standD + 0.05 * S, 0.026 * S, 2, 2.4), matDark));
    plinth.position.set(0, plinthBaseY + L.plinthH * 0.5, 0);
    cabinetGroup.add(plinth);

    const bodyBaseY = plinthBaseY + L.plinthH - 0.012 * S;
    const cabinetBody = markNamedPart(makeMesh('stand_cabinet_body', makeRoundedBox(L.standW, L.bodyH, L.standD, 0.036 * S, 2, 2.45, 0.98), matBody));
    cabinetBody.position.set(0, bodyBaseY + L.bodyH * 0.5, 0);
    cabinetGroup.add(cabinetBody);

    const bayCount = 3;
    const bayGap = 0.04 * S;
    const bayW = (L.standW - 0.16 * S - bayGap * (bayCount - 1)) / bayCount;
    const bayH = L.bodyH * 0.72;
    const bayGeo = makeRecessedPanel(bayW, bayH, 0.042 * S, 0.032 * S, 0.020 * S, 0.008 * S);
    for (let i = 0; i < bayCount; i++) {
        const bx = -((bayCount - 1) * 0.5) * (bayW + bayGap) + i * (bayW + bayGap);
        const bay = makeMesh(`front_wainscot_bay_${i + 1}`, bayGeo, i === 1 ? matStripe : matBody);
        bay.position.set(bx, bodyBaseY + L.bodyH * 0.48, L.standD * 0.5 + 0.008 * S);
        cabinetGroup.add(bay);
    }
    bayGeo.dispose();

    const sideBayGeo = makeRecessedPanel(L.standD - 0.18 * S, bayH, 0.042 * S, 0.032 * S, 0.020 * S, 0.008 * S);
    for (const sgn of [-1, 1]) {
        const sb = makeMesh(`side_wainscot_${sgn > 0 ? 'l' : 'r'}`, sideBayGeo, matStripe);
        sb.position.set(sgn * (L.standW * 0.5 + 0.008 * S), bodyBaseY + L.bodyH * 0.48, 0);
        sb.rotation.y = sgn * Math.PI * 0.5;
        cabinetGroup.add(sb);
    }
    sideBayGeo.dispose();

    const signPlaque = markNamedPart(makeMesh('front_sign_plaque', bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.54, 0.28 * S, 0.032 * S, 0.012 * S, 2, 2.5)), matBrass));
    mountOnBounds(signPlaque, cabinetBody, '+z', -0.024 * S, [0, 0.04 * S, 0], cabinetGroup);
    mountSurfaceDecal('front_sign_face', signPlaque, frontSignMat, [L.standW * 0.50, 0.24 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: cabinetGroup
    });

    const rearVentFrame = markNamedPart(makeMesh('rear_chiller_vent', makeRecessedPanel(L.standW * 0.42, 0.34 * S, 0.046 * S, 0.028 * S, 0.024 * S, 0.008 * S), matSteel));
    rearVentFrame.rotation.y = Math.PI;
    rearVentFrame.position.set(-L.standW * 0.22, bodyBaseY + L.bodyH * 0.44, -L.standD * 0.5 - 0.006 * S);
    cabinetGroup.add(rearVentFrame);

    const louverGeo = makeRoundedBox(L.standW * 0.34, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.6);
    for (let li = 0; li < 4; li++) {
        const lv = makeMesh(`rear_vent_louver_${li + 1}`, louverGeo, matDark);
        lv.position.set(-L.standW * 0.22, bodyBaseY + L.bodyH * 0.30 + li * 0.068 * S, -L.standD * 0.5 - 0.016 * S);
        lv.rotation.x = 0.32;
        cabinetGroup.add(lv);
    }
    louverGeo.dispose();

    const drawerX = L.standW * 0.24;
    const drawerY = bodyBaseY + L.bodyH * 0.72;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [drawerX, drawerY, -L.standD * 0.5 - 0.006 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('rear_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh('rear_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.016 * S, 0.028 * S, 0.008 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, -0.010 * S);
    const drawerPull = makeMesh('rear_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, -0.030 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    const counterTop = markNamedPart(makeMesh('stand_countertop', bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.14 * S, L.topThick, L.standD + 0.14 * S, 0.022 * S, 2, 2.4)), matWood));
    counterTop.position.set(0, L.counterH - L.topThick * 0.5, 0);
    cabinetGroup.add(counterTop);

    const parcelLedge = makeMesh('front_parcel_ledge', makeRoundedBox(L.standW * 0.76, 0.040 * S, 0.16 * S, 0.014 * S, 2, 2.5), matWood);
    parcelLedge.position.set(0, L.counterH - 0.12 * S, L.standD * 0.5 + 0.08 * S);
    cabinetGroup.add(parcelLedge);
    for (const sgn of [-1, 1]) {
        const bx = sgn * (L.standW * 0.28);
        makeStrutBetween(`parcel_bracket_${sgn > 0 ? 'l' : 'r'}`, [bx, L.counterH - 0.28 * S, L.standD * 0.5], [bx, L.counterH - 0.13 * S, L.standD * 0.5 + 0.12 * S], 0.016 * S, matBrass, { parent: cabinetGroup, embed: 0.018 * S });
    }

    const freezerBaseY = L.counterH - 0.012 * S;
    const freezerTub = markNamedPart(makeMesh('freezer_chiller_tub', makeRecessedPanel(L.freezerW, L.freezerH, L.freezerD, 0.040 * S, L.freezerH * 0.74, 0.012 * S, { upAxis: '+y' }), matSteel));
    freezerTub.position.set(L.freezerX, freezerBaseY + L.freezerH * 0.5, L.freezerZ);
    cabinetGroup.add(freezerTub);

    const freezerTrim = makeMesh('freezer_front_trim', makeRoundedBox(L.freezerW + 0.024 * S, 0.034 * S, L.freezerD + 0.024 * S, 0.010 * S, 2, 2.5), matStripe);
    freezerTrim.position.set(L.freezerX, freezerBaseY + 0.024 * S, L.freezerZ);
    cabinetGroup.add(freezerTrim);

    const panCols = 3;
    const panRows = 2;
    const panW = (L.freezerW - 0.12 * S) / panCols - 0.016 * S;
    const panD = (L.freezerD - 0.12 * S) / panRows - 0.016 * S;
    const panGeo = makeRoundedBox(panW, 0.075 * S, panD, 0.010 * S, 1, 2.6);
    const scoopMats = [matScoopA, matScoopB, matScoopC];
    for (let r = 0; r < panRows; r++) {
        for (let c = 0; c < panCols; c++) {
            const idx = r * panCols + c;
            const px = L.freezerX + (c - 1) * (panW + 0.016 * S);
            const pz = L.freezerZ + (r - 0.5) * (panD + 0.018 * S);
            const pan = makeMesh(`gelato_pan_${idx + 1}`, panGeo, matSteel);
            pan.position.set(px, freezerBaseY + 0.072 * S, pz);
            const moundGeo = makeSmoothBlob(Math.min(panW, panD) * 0.44, {
                wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05, seed: idx + 11
            });
            const mound = makeMesh(`gelato_mound_${idx + 1}`, moundGeo, scoopMats[idx % 3]);
            mound.position.set(px, freezerBaseY + 0.118 * S, pz);
            cabinetGroup.add(pan, mound);
            moundGeo.dispose();
        }
    }
    panGeo.dispose();

    const lidHingeY = freezerBaseY + L.freezerH + 0.006 * S;
    const lidHingeZ = L.freezerZ - L.freezerD * 0.5 + 0.020 * S;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.freezerX, lidHingeY, lidHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-62, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * L.maxLidOpenRad, 0, 0] });

    const lidFrameW = L.freezerW + 0.020 * S;
    const lidFrameD = L.freezerD + 0.012 * S;
    const railT = 0.028 * S;
    const lidBackRail = makeMesh('freezer_lid_rail_back', makeRoundedBox(lidFrameW, railT, 0.036 * S, 0.008 * S, 1, 2.5), matBrass);
    lidBackRail.position.set(0, railT * 0.5, 0.012 * S);
    const lidFrontRail = makeMesh('freezer_lid_rail_front', makeRoundedBox(lidFrameW, railT, 0.036 * S, 0.008 * S, 1, 2.5), matBrass);
    lidFrontRail.position.set(0, railT * 0.5, lidFrameD - 0.020 * S);
    const sideRailGeo = makeRoundedBox(0.036 * S, railT, lidFrameD - 0.044 * S, 0.008 * S, 1, 2.5);
    const lidSideL = makeMesh('freezer_lid_rail_l', sideRailGeo, matBrass);
    lidSideL.position.set(lidFrameW * 0.5 - 0.018 * S, railT * 0.5, lidFrameD * 0.5 - 0.004 * S);
    const lidSideR = makeMesh('freezer_lid_rail_r', sideRailGeo, matBrass);
    lidSideR.position.set(-(lidFrameW * 0.5 - 0.018 * S), railT * 0.5, lidFrameD * 0.5 - 0.004 * S);
    sideRailGeo.dispose();

    const lidGlass = markNamedPart(makeMesh('freezer_lid_glass', makeRoundedBox(lidFrameW - 0.068 * S, 0.012 * S, lidFrameD - 0.068 * S, 0.004 * S, 1, 2.6), matGlass, false));
    lidGlass.position.set(0, railT * 0.52, lidFrameD * 0.5 - 0.004 * S);
    const lidHandle = makeMesh('freezer_lid_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.024 * S, 0.032 * S, 0.008 * S, 2, 2.5)), matBrass);
    lidHandle.position.set(0, railT + 0.010 * S, lidFrameD - 0.016 * S);
    lidOff.add(lidBackRail, lidFrontRail, lidSideL, lidSideR, lidGlass, lidHandle);

    const posX = L.standW * 0.28;
    const posZ = -0.06 * S;
    const posBase = markNamedPart(makeMesh('counter_pos_base', makeRoundedBox(0.24 * S, 0.14 * S, 0.22 * S, 0.022 * S, 2, 2.45), matBody));
    posBase.position.set(posX, L.counterH + 0.065 * S, posZ);
    const posScreen = makeMesh('counter_pos_screen', makeRoundedBox(0.20 * S, 0.13 * S, 0.036 * S, 0.010 * S, 2, 2.5), matDark);
    posScreen.position.set(posX, L.counterH + 0.18 * S, posZ - 0.03 * S);
    posScreen.rotation.x = -0.26;
    cabinetGroup.add(posBase, posScreen);
    mountSurfaceDecal('counter_pos_display', posScreen, posScreenMat, [0.16 * S, 0.10 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: cabinetGroup
    });

    const coneStandX = L.standW * 0.34;
    const coneStandZ = 0.22 * S;
    const coneRackBase = makeMesh('cone_rack_base', makeRoundedBox(0.24 * S, 0.026 * S, 0.12 * S, 0.010 * S, 2, 2.5), matWood);
    coneRackBase.position.set(coneStandX, L.counterH + 0.012 * S, coneStandZ);
    cabinetGroup.add(coneRackBase);
    const coneGeo = makeLatheProfile([[0, 0], [0.008 * S, 0.01 * S], [0.030 * S, 0.115 * S], [0, 0.115 * S]], 10);
    for (let ci = 0; ci < 3; ci++) {
        const cx = coneStandX + (ci - 1) * 0.068 * S;
        const cone = makeMesh(`waffle_cone_${ci + 1}`, coneGeo, matCone);
        cone.position.set(cx, L.counterH + 0.020 * S, coneStandZ);
        cabinetGroup.add(cone);
    }
    coneGeo.dispose();

    const canopyGroup = makeGroup('stand_canopy_group');
    animGroup.add(canopyGroup);

    const postX = L.standW * 0.5 - 0.065 * S;
    const postZ = L.standD * 0.5 - 0.065 * S;
    const postH = L.canopyY - L.counterH + 0.06 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.016 * S, 2, 2.5));
    const collarGeo = makeRoundedBox(L.postW + 0.032 * S, 0.045 * S, L.postW + 0.032 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const post = markNamedPart(makeMesh(`canopy_post_${tag}`, postGeo, matBody));
            post.position.set(sx * postX, L.counterH + postH * 0.5 - 0.02 * S, sz * postZ);
            const col = makeMesh(`canopy_collar_${tag}`, collarGeo, matBrass);
            col.position.set(sx * postX, L.counterH + 0.020 * S, sz * postZ);
            canopyGroup.add(post, col);
        }
    }
    postGeo.dispose(); collarGeo.dispose();

    const beamY = L.canopyY - 0.04 * S;
    const frontBeam = makeMesh('canopy_beam_front', makeRoundedBox(postX * 2 + L.postW, 0.070 * S, 0.070 * S, 0.014 * S, 2, 2.5), matWood);
    frontBeam.position.set(0, beamY, postZ);
    const backBeam = makeMesh('canopy_beam_back', makeRoundedBox(postX * 2 + L.postW, 0.070 * S, 0.070 * S, 0.014 * S, 2, 2.5), matWood);
    backBeam.position.set(0, beamY, -postZ);
    canopyGroup.add(frontBeam, backBeam);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideBeam = makeMesh(`canopy_beam_${tag}`, makeRoundedBox(0.070 * S, 0.070 * S, postZ * 2 + L.postW, 0.014 * S, 2, 2.5), matWood);
        sideBeam.position.set(sx * postX, beamY, 0);
        canopyGroup.add(sideBeam);
        makeStrutBetween(`canopy_brace_f_${tag}`, [sx * postX, beamY - 0.24 * S, postZ], [sx * (postX - 0.24 * S), beamY, postZ], 0.018 * S, matBrass, { parent: canopyGroup, embed: 0.02 * S });
        makeStrutBetween(`canopy_brace_b_${tag}`, [sx * postX, beamY - 0.24 * S, -postZ], [sx * (postX - 0.24 * S), beamY, -postZ], 0.018 * S, matBrass, { parent: canopyGroup, embed: 0.02 * S });
    }

    const roofBaseY = L.canopyY;
    const awningRoof = markNamedPart(makeMesh('awning_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matBody));
    awningRoof.position.set(0, roofBaseY, 0);
    canopyGroup.add(awningRoof);

    const ridgeCap = makeMesh('awning_ridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.06 * S, 0.075 * S, 0.095 * S, 0.022 * S, 2, 2.5)), matStripe);
    ridgeCap.position.set(0, roofBaseY + L.pitchH + 0.03 * S, 0);
    canopyGroup.add(ridgeCap);

    const gHalfD = postZ + 0.02 * S;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(postX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.06 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.015 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`awning_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matBody);
        g.position.set(sgn * (postX - 0.01 * S), roofBaseY, 0);
        canopyGroup.add(g);
    }
    gableGeo.dispose();

    const stripeCount = 7;
    const stripePitch = (L.roofW - 0.14 * S) / stripeCount;
    const stripeW = stripePitch * 0.56;
    const slopeLen = Math.hypot(L.roofD * 0.5, L.pitchH);
    const slopeAng = Math.atan2(L.pitchH, L.roofD * 0.5);
    const stripeGeo = makeRoundedBox(stripeW, 0.032 * S, slopeLen * 0.94, 0.010 * S, 1, 2.5);
    const scallopGeo = makeRoundedBox(stripePitch * 0.92, 0.14 * S, 0.036 * S, 0.034 * S, 2, 2.2);
    for (let si = 0; si < stripeCount; si++) {
        const sx = -((stripeCount - 1) * 0.5) * stripePitch + si * stripePitch;
        const isColor = si % 2 === 0;
        if (isColor) {
            for (const sz of [-1, 1]) {
                const st = makeMesh(`awning_stripe_${si + 1}_${sz > 0 ? 'f' : 'b'}`, stripeGeo, matStripe);
                st.position.set(sx, roofBaseY + L.pitchH * 0.52 + 0.026 * S, sz * L.roofD * 0.25);
                st.rotation.x = sz * slopeAng;
                canopyGroup.add(st);
            }
        }
        for (const sz of [-1, 1]) {
            const sc = makeMesh(`awning_scallop_${si + 1}_${sz > 0 ? 'f' : 'b'}`, scallopGeo, isColor ? matStripe : matBody);
            sc.position.set(sx, roofBaseY - 0.045 * S, sz * (L.roofD * 0.49));
            canopyGroup.add(sc);
        }
    }
    stripeGeo.dispose(); scallopGeo.dispose();

    const roofTopY = roofBaseY + L.pitchH + 0.065 * S;
    if (L.hasMenuBoardAndMascot) {
        const mascotBase = markNamedPart(makeMesh('mascot_cone_plinth', makeRoundedBox(0.46 * S, 0.07 * S, 0.46 * S, 0.020 * S, 2, 2.4), matBrass));
        mascotBase.position.set(0, roofTopY + 0.025 * S, 0);
        canopyGroup.add(mascotBase);

        const bigConeGeo = makeLatheProfile([
            [0, 0], [0.045 * S, 0.02 * S], [0.165 * S, 0.36 * S], [0.180 * S, 0.40 * S], [0, 0.40 * S]
        ], 14);
        const bigCone = markNamedPart(makeMesh('mascot_waffle_cone', bigConeGeo, matCone));
        bigCone.position.set(0, roofTopY + 0.045 * S, 0);
        canopyGroup.add(bigCone);
        bigConeGeo.dispose();

        const scoop1Geo = makeSmoothBlob(0.185 * S, { wSeg: 14, hSeg: 10, amp: 0.09, scaleX: 1.08, scaleY: 0.88, scaleZ: 1.08, seed: 3 });
        const scoop1 = makeMesh('mascot_scoop_bottom', scoop1Geo, matScoopB);
        scoop1.position.set(0, roofTopY + 0.46 * S, 0);
        const scoop2Geo = makeSmoothBlob(0.145 * S, { wSeg: 14, hSeg: 10, amp: 0.10, scaleX: 1.04, scaleY: 0.90, scaleZ: 1.04, seed: 7 });
        const scoop2 = makeMesh('mascot_scoop_top', scoop2Geo, matScoopA);
        scoop2.position.set(-0.02 * S, roofTopY + 0.65 * S, 0.015 * S);
        const cherry = makeMesh('mascot_cherry', new THREE.SphereGeometry(0.052 * S, 10, 8), matCherry);
        cherry.position.set(-0.03 * S, roofTopY + 0.79 * S, 0.02 * S);
        canopyGroup.add(scoop1, scoop2, cherry);
        scoop1Geo.dispose(); scoop2Geo.dispose();

        const bulbGeo = new THREE.SphereGeometry(0.032 * S, 8, 6);
        const sockGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.026 * S, 8);
        const bulbCount = 5;
        for (let bi = 0; bi < bulbCount; bi++) {
            const bx = -((bulbCount - 1) * 0.5) * (L.standW * 0.21) + bi * (L.standW * 0.21);
            const sagY = Math.sin((bi / (bulbCount - 1)) * Math.PI) * 0.045 * S;
            const sock = makeMesh(`fairy_socket_${bi + 1}`, sockGeo, matBrass);
            sock.position.set(bx, beamY - 0.045 * S - sagY, postZ + 0.028 * S);
            const bulb = makeMesh(`fairy_bulb_${bi + 1}`, bulbGeo, matGlow, false);
            bulb.position.set(bx, beamY - 0.078 * S - sagY, postZ + 0.028 * S);
            canopyGroup.add(sock, bulb);
        }
        bulbGeo.dispose(); sockGeo.dispose();

        const easelGroup = makeGroup('menu_easel_group');
        const ex = L.standW * 0.5 + 0.36 * S;
        const ez = 0.20 * S;
        easelGroup.position.set(ex, 0, ez);
        easelGroup.rotation.y = -0.34;
        animGroup.add(easelGroup);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`easel_leg_f_${tag}`, [sgn * 0.21 * S, 0.005 * S, 0.16 * S], [sgn * 0.21 * S, 0.78 * S, 0], 0.018 * S, matWood, { parent: easelGroup, embed: 0.010 * S });
            makeStrutBetween(`easel_leg_b_${tag}`, [sgn * 0.21 * S, 0.005 * S, -0.16 * S], [sgn * 0.21 * S, 0.78 * S, 0], 0.018 * S, matWood, { parent: easelGroup, embed: 0.010 * S });
        }
        const easelTopBar = makeMesh('easel_top_hinge', makeRoundedBox(0.46 * S, 0.042 * S, 0.056 * S, 0.012 * S, 1, 2.5), matBrass);
        easelTopBar.position.set(0, 0.78 * S, 0);
        const easelBoard = markNamedPart(makeMesh('menu_chalkboard', makeRoundedBox(0.42 * S, 0.52 * S, 0.036 * S, 0.010 * S, 2, 2.5), matWood));
        easelBoard.position.set(0, 0.46 * S, 0.072 * S);
        easelBoard.rotation.x = -0.20;
        easelGroup.add(easelTopBar, easelBoard);
        mountSurfaceDecal('menu_chalkboard_face', easelBoard, menuBoardMat, [0.36 * S, 0.46 * S], {
            face: '+z', surfaceOffset: 0.0045, parent: easelGroup
        });
        addAutoCollider(easelGroup, { name: 'col_menu_easel', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    addSocket('tabletop_center', animGroup, [L.standW * 0.24, L.counterH, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [L.freezerX, freezerBaseY + 0.12 * S, L.freezerZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', drawerOff, [0, -0.02 * S, L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', lidOff, [0, railT + 0.006 * S, lidFrameD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(cabinetGroup, { name: 'col_stand_cabinet', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(canopyGroup, { name: 'col_stand_canopy', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}