// Asset: bakery_apron_rack | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Artisan bakery standing apron rack with pleated hanging aprons, sliding linen drawer, top proofing shelf & warm sconce sign.
export const meta = {
    id: 'bakery_apron_rack',
    name: 'Bakery Apron Rack',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['garment_rack', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bakery', 'apron', 'rack', 'retail', 'shop', 'wood', 'cloth', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_brioche', options: ['warm_brioche', 'french_patisserie', 'espresso_roastery'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.50, step: 0.05 },
        apronCount: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasSignLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Brioche Rack', values: { colorway: 'warm_brioche', widthSpan: 1.20, apronCount: 3, hasSignLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Patisserie', values: { colorway: 'french_patisserie', widthSpan: 0.95, apronCount: 2, hasSignLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Roastery Station', values: { colorway: 'espresso_roastery', widthSpan: 1.50, apronCount: 4, hasSignLamp: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Early Morning Bake', values: { colorway: 'warm_brioche', widthSpan: 1.25, apronCount: 3, hasSignLamp: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Linen Rack', values: { colorway: 'french_patisserie', widthSpan: 1.35, apronCount: 4, hasSignLamp: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_bread_display_case', 'bakery_pastry_counter', 'wooden_rolling_pin_cart', 'chalkboard_menu_easel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_brioche', 'french_patisserie', 'espresso_roastery'], 'warm_brioche');
    const widthSpan = clamp(options.widthSpan, 0.95, 1.50, 1.20);
    const apronCount = clampInt(options.apronCount, 2, 4, 3);
    const hasSignLamp = options.hasSignLamp !== undefined ? Boolean(options.hasSignLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, apronCount, hasSignLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_brioche: {
            wood: '#9C6B3F', woodDark: '#6E4726', apronMain: '#F7EFE1', apronAlt: '#C86D4A',
            ribbon: '#5A3A22', brass: '#D4A24C', iron: '#3A414A', ceramic: '#FFF6E5',
            basket: '#D2A66E', bread: '#C8843C', glow: '#FF9E2C', signBg: '#4A311E'
        },
        french_patisserie: {
            wood: '#D6B78D', woodDark: '#A37E52', apronMain: '#FFF9F0', apronAlt: '#5C8EA8',
            ribbon: '#C93B4B', brass: '#D9AE5B', iron: '#4B5563', ceramic: '#F2E8DC',
            basket: '#DCBC88', bread: '#D19149', glow: '#FFD17A', signBg: '#2F4858'
        },
        espresso_roastery: {
            wood: '#5C3D28', woodDark: '#3B2518', apronMain: '#E8DCC8', apronAlt: '#3B6E52',
            ribbon: '#2E231D', brass: '#C99542', iron: '#292E36', ceramic: '#E5DFD5',
            basket: '#BA915C', bread: '#B57332', glow: '#FF9E2C', signBg: '#261B15'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_brioche;

    const L = strictLayout({
        S,
        rackW: widthSpan * S,
        rackD: 0.54 * S,
        legH: 0.14 * S,
        cabH: 0.34 * S,
        cabTopY: 0.48 * S,
        uprightH: 1.08 * S,
        topShelfY: 1.56 * S,
        topShelfThick: 0.042 * S,
        postW: 0.056 * S,
        postD: 0.058 * S,
        rodY: 1.38 * S,
        rodZ: 0.03 * S,
        rRod: 0.015 * S,
        drawerW: (widthSpan - 0.18) * S,
        drawerH: 0.22 * S,
        drawerD: 0.40 * S,
        drawerStroke: 0.28 * S,
        apronCount,
        hasSignLamp,
        signW: Math.min(widthSpan * 0.72, 0.88) * S,
        signH: 0.20 * S,
        signY: 1.76 * S
    });

    const smooth = roleProfile.smoothness || 2.35;
    const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_rack_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matApronMain = makeMat('mat_apron_main', 'cloth_accent', { color: pal.apronMain, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matApronAlt = makeMat('mat_apron_alt', 'primary_surface', { color: pal.apronAlt, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold' });
    const matRibbon = makeMat('mat_apron_ribbon', 'cloth_accent', { color: pal.ribbon, roughness: 0.82, metalness: 0.02, microKind: 'cloth' });
    const matBrass = makeMat('mat_rack_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_rack_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matCeramic = makeMat('mat_flour_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.26, metalness: 0.04, clearcoat: 0.45 });
    const matBasket = makeMat('mat_proofing_basket', 'wood_natural', { color: pal.basket, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket' });
    const matBread = makeMat('mat_bakery_bread', 'organic_skin', { color: pal.bread, roughness: 0.80, metalness: 0.01, microKind: 'cork' });
    const matLampGlow = makeMat('mat_sconce_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
    });

    const matApronEmblem = makeCanvasDecal('mat_apron_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#C86D4A';
        ctx.beginPath();
        ctx.ellipse(cx, cy - 18, 42, 22, -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 4;
        for (let i = -1; i <= 1; i++) {
            ctx.beginPath();
            ctx.moveTo(cx + i * 16 - 6, cy - 30);
            ctx.lineTo(cx + i * 16 + 6, cy - 6);
            ctx.stroke();
        }
        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOULANGERIE', cx, cy + 28, w * 0.68);
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('EST. 1924', cx, cy + 54, w * 0.52);
    }, { size: 256, roughness: 0.84, metalness: 0.0, clipCircle: true });

    const matSignDecal = makeCanvasDecal('mat_bakery_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 50px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTISAN BAKERY', w * 0.5, h * 0.42, w - 96);
        ctx.fillStyle = '#E6C27A';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('FRESH APRONS  •  LINENS', w * 0.5, h * 0.72, w - 120);
    }, {
        width: 512, height: 192, roughness: 0.55, metalness: 0.04, transparent: false,
        dayEmissive: '#332214', dayEmissiveIntensity: 0.06,
        nightEmissive: '#FFBE6B', nightEmissiveIntensity: 0.35
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_brioche;
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
        if (matByName.mat_apron_main) matByName.mat_apron_main.color.set(p.apronMain);
        if (matByName.mat_apron_alt) matByName.mat_apron_alt.color.set(p.apronAlt);
        if (matByName.mat_apron_ribbon) matByName.mat_apron_ribbon.color.set(p.ribbon);
        if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
        if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
        if (matByName.mat_flour_ceramic) matByName.mat_flour_ceramic.color.set(p.ceramic);
        if (matByName.mat_proofing_basket) matByName.mat_proofing_basket.color.set(p.basket);
        if (matByName.mat_bakery_bread) matByName.mat_bakery_bread.color.set(p.bread);
        if (matByName.mat_sconce_glow) {
            matByName.mat_sconce_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_sconce_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_sconce_glow, p.glow, 1.45);
        }
    });

    // 1. Turned Legs, Brass Ferrules & Continuous Lower Stretchers
    const legGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.024 * S, 0.04 * S], [0.030 * S, 0.09 * S],
        [0.036 * S, L.legH + 0.015 * S], [0, L.legH + 0.015 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.021 * S, 0], [0.025 * S, 0.042 * S], [0, 0.042 * S]
    ], 12);
    const legHalfX = L.rackW * 0.5 - 0.065 * S;
    const legHalfZ = L.rackD * 0.5 - 0.065 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legHalfX;
            const lz = sz * legHalfZ;
            const leg = markNamedPart(makeMesh(`rack_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`rack_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `rack_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legHalfX, 0.075 * S, -legHalfZ],
            [sx * legHalfX, 0.075 * S, legHalfZ],
            0.014 * S, matIron, { parent: animGroup, embed: 0.016 * S }
        );
    }
    makeStrutBetween('rack_rear_stretcher', [-legHalfX, 0.075 * S, -legHalfZ], [legHalfX, 0.075 * S, -legHalfZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.016 * S });
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Lower Storage Cabinet with Recessed Front Bay & Rear Wainscoting
    const cabCenterY = L.legH + L.cabH * 0.5;
    const cabBody = markNamedPart(makeMesh(
        'rack_lower_cabinet',
        makeRecessedPanel(L.rackW - 0.04 * S, L.cabH, L.rackD - 0.04 * S, 0.055 * S, L.drawerD + 0.02 * S, 0.010 * S, { upAxis: '+z' }),
        matWood
    ));
    cabBody.position.set(0, cabCenterY, 0);
    animGroup.add(cabBody);

    const cabTop = markNamedPart(makeMesh(
        'rack_lower_counter',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.03 * S, 0.038 * S, L.rackD + 0.02 * S, 0.012 * S, 2, smooth)),
        matWoodDark
    ));
    cabTop.position.set(0, L.cabTopY + 0.012 * S, 0);
    animGroup.add(cabTop);

    const rearCabPanel = makeMesh(
        'rack_rear_lower_wainscot',
        makeRecessedPanel(L.rackW - 0.14 * S, L.cabH - 0.06 * S, 0.024 * S, 0.026 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matWoodDark
    );
    rearCabPanel.position.set(0, cabCenterY, -(L.rackD - 0.04 * S) * 0.5 - 0.008 * S);
    animGroup.add(rearCabPanel);

    // 3. Sliding Linen & Oven-Mitt Drawer (Zeroed Rest Pose + Prismatic Slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_linen_pivot', animGroup, [0, cabCenterY, (L.rackD - 0.04 * S) * 0.5 - 0.01 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'rack_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'rack_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.018 * S, 0.024 * S, 0.008 * S, 2, smooth)),
        matWoodDark
    );
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh(
        'rack_drawer_brass_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.024 * S, 0.026 * S, 0.008 * S, 2, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, 0, 0.028 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // Rolled spare kitchen towels nested cleanly inside the hollow drawer
    const towelRollGeo = makeLatheProfile([
        [0, -0.11 * S], [0.042 * S, -0.11 * S], [0.046 * S, 0], [0.042 * S, 0.11 * S], [0, 0.11 * S]
    ], 12);
    for (let i = 0; i < 3; i++) {
        const tx = (i - 1) * (L.drawerW * 0.27);
        const roll = makeMesh(`drawer_rolled_towel_${i + 1}`, towelRollGeo, i === 1 ? matApronAlt : matApronMain);
        roll.rotation.set(Math.PI * 0.5, (rand() - 0.5) * 0.08, 0);
        roll.position.set(tx, -0.025 * S, -L.drawerD * 0.48);
        drawerOff.add(roll);
    }
    towelRollGeo.dispose();

    // 4. Vertical Uprights, Rear Slatted Backboard & Cross Bracing
    const postX = L.rackW * 0.5 - 0.065 * S;
    const postZ = -0.02 * S;
    const postCenterY = L.cabTopY + L.uprightH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(
            `rack_upright_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.uprightH + 0.02 * S, L.postD, 0.012 * S, 2, smooth)),
            matWood
        ));
        post.position.set(sgn * postX, postCenterY, postZ);
        animGroup.add(post);

        const capCollar = makeMesh(
            `rack_post_collar_${tag}`,
            makeRoundedBox(L.postW + 0.018 * S, 0.028 * S, L.postD + 0.018 * S, 0.006 * S, 1, 2.5),
            matBrass
        );
        capCollar.position.set(sgn * postX, L.cabTopY + 0.042 * S, postZ);
        animGroup.add(capCollar);

        // Diagonal brass gusset under top shelf
        makeStrutBetween(
            `rack_shelf_bracket_${tag}`,
            [sgn * postX, L.topShelfY - 0.22 * S, postZ],
            [sgn * (postX - 0.16 * S), L.topShelfY - 0.01 * S, postZ],
            0.011 * S, matIron, { parent: animGroup, embed: 0.016 * S }
        );
    }

    // Upper rear rail + slatted back panel + X-brace for rich Back 3/4 detail
    const backRailZ = postZ - L.postD * 0.5 - 0.012 * S;
    const upperBackRail = markNamedPart(makeMesh(
        'rack_upper_back_rail',
        makeRoundedBox(L.rackW - 0.10 * S, 0.095 * S, 0.026 * S, 0.007 * S, 2, smooth),
        matWoodDark
    ));
    upperBackRail.position.set(0, L.rodY + 0.05 * S, backRailZ);
    animGroup.add(upperBackRail);

    const midBackRail = makeMesh(
        'rack_mid_back_rail',
        makeRoundedBox(L.rackW - 0.10 * S, 0.065 * S, 0.024 * S, 0.006 * S, 1, smooth),
        matWoodDark
    );
    midBackRail.position.set(0, L.cabTopY + 0.36 * S, backRailZ);
    animGroup.add(midBackRail);

    makeStrutBetween('rack_rear_xbrace_a', [-postX + 0.02 * S, L.cabTopY + 0.06 * S, backRailZ - 0.014 * S], [postX - 0.02 * S, L.rodY + 0.03 * S, backRailZ - 0.014 * S], 0.009 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('rack_rear_xbrace_b', [postX - 0.02 * S, L.cabTopY + 0.06 * S, backRailZ - 0.014 * S], [-postX + 0.02 * S, L.rodY + 0.03 * S, backRailZ - 0.014 * S], 0.009 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    // 5. Horizontal Brass Hanging Rod & Flanges
    const rodMesh = markNamedPart(makeStrutBetween(
        'rack_hanging_rod',
        [-postX, L.rodY, L.rodZ],
        [postX, L.rodY, L.rodZ],
        L.rRod, matBrass, { parent: animGroup, embed: 0.018 * S, radialSeg: 12 }
    ));
    const flangeGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.028 * S, 0.016 * S], [0.019 * S, 0.024 * S], [0, 0.024 * S]], 12);
    for (const sgn of [-1, 1]) {
        const flange = makeMesh(`rack_rod_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matBrass);
        flange.rotation.z = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        flange.position.set(sgn * (postX - L.postW * 0.5 + 0.006 * S), L.rodY, L.rodZ);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // 6. Hanging Pleated Bakery Aprons (apronCount: 2..4)
    const usableSpan = L.rackW - 0.28 * S;
    const apronW = Math.min(usableSpan / apronCount - 0.04 * S, 0.30 * S);
    const apronH = 0.66 * S;
    const hookCurvePts = [
        [0, 0.022 * S, 0],
        [0, 0.022 * S, 0.022 * S],
        [0, -0.018 * S, 0.026 * S],
        [0, -0.048 * S, 0.010 * S],
        [0, -0.036 * S, 0.034 * S]
    ];
    const hookGeo = makeTaperedTube(hookCurvePts, 0.0055 * S, 10, 6);
    const strapGeo = makeTaperedTube([
        [-apronW * 0.24, -0.10 * S, 0.018 * S],
        [-apronW * 0.14, -0.03 * S, 0.024 * S],
        [0, 0.0, 0.026 * S],
        [apronW * 0.14, -0.03 * S, 0.024 * S],
        [apronW * 0.24, -0.10 * S, 0.018 * S]
    ], 0.0075 * S, 12, 6, { profile: 'strap', aspect: 0.45 });

    const centerIdx = Math.floor(apronCount * 0.5);
    for (let i = 0; i < apronCount; i++) {
        const frac = apronCount === 1 ? 0.5 : i / (apronCount - 1);
        const ax = (frac - 0.5) * (usableSpan - apronW * 0.65);
        const apronGrp = markNamedPart(makeGroup(`hanging_apron_${i + 1}`));
        apronGrp.position.set(ax, L.rodY, L.rodZ);
        apronGrp.rotation.set(0, (rand() - 0.5) * 0.09, (rand() - 0.5) * 0.045);
        animGroup.add(apronGrp);

        const hook = makeMesh(`apron_hook_${i + 1}`, hookGeo, matBrass);
        apronGrp.add(hook);

        const strap = makeMesh(`apron_neck_strap_${i + 1}`, strapGeo, matRibbon);
        strap.position.set(0, -0.040 * S, 0);
        apronGrp.add(strap);

        const matCloth = (i % 2 === 1) ? matApronAlt : matApronMain;
        const bodyGeo = makeSubdividedSheet(apronW, apronH, 0.012 * S, {
            segX: 8, segY: 8, topWidthRatio: 0.68, bottomWidthRatio: 1.16,
            curveZ: 0.022 * S, slopeZ: 0.014 * S, wrapCurvX: 0.55,
            pleatAmp: 0.008 * S, pleatCount: 3, centered: false
        });
        const apronBody = makeMesh(`apron_cloth_body_${i + 1}`, bodyGeo, matCloth);
        apronBody.position.set(0, -0.13 * S, 0.022 * S);
        apronGrp.add(apronBody);

        const waistBand = makeMesh(
            `apron_waist_tie_${i + 1}`,
            makeRoundedBox(apronW * 0.94, 0.026 * S, 0.018 * S, 0.006 * S, 1, 2.5),
            matRibbon
        );
        waistBand.position.set(0, -0.13 * S - apronH * 0.36, 0.042 * S);
        apronGrp.add(waistBand);

        const pocket = makeMesh(
            `apron_pocket_${i + 1}`,
            makeRoundedBox(apronW * 0.54, 0.13 * S, 0.018 * S, 0.006 * S, 2, 2.4),
            i % 2 === 1 ? matApronMain : matApronAlt
        );
        pocket.position.set(0, -0.13 * S - apronH * 0.58, 0.048 * S);
        apronGrp.add(pocket);

        if (i === centerIdx) {
            mountSurfaceDecal('apron_hero_emblem', apronBody, matApronEmblem, [apronW * 0.44, apronW * 0.44], {
                face: '+z', shape: 'circle', surfaceOffset: 0.005, offsetUV: [0, apronH * 0.30], conformToSurface: 'auto'
            });
        }
    }
    hookGeo.dispose();
    strapGeo.dispose();

    // 7. Asymmetric Side Accessories: Right Towel Rail + Left Quilted Oven Mitt
    const sideBarX = -postX - L.postW * 0.5;
    makeStrutBetween('side_towel_rail_arm_f', [sideBarX, 0.96 * S, 0.10 * S], [sideBarX - 0.075 * S, 0.96 * S, 0.10 * S], 0.008 * S, matBrass, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('side_towel_rail_arm_b', [sideBarX, 0.96 * S, -0.10 * S], [sideBarX - 0.075 * S, 0.96 * S, -0.10 * S], 0.008 * S, matBrass, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('side_towel_rail_bar', [sideBarX - 0.075 * S, 0.96 * S, -0.11 * S], [sideBarX - 0.075 * S, 0.96 * S, 0.11 * S], 0.009 * S, matBrass, { parent: animGroup, embed: 0.012 * S });

    const sideTowelGeo = makeSubdividedSheet(0.17 * S, 0.28 * S, 0.010 * S, {
        segX: 6, segY: 6, topWidthRatio: 0.92, bottomWidthRatio: 1.06,
        curveZ: 0.014 * S, pleatAmp: 0.005 * S, pleatCount: 2, centered: false
    });
    const sideTowel = markNamedPart(makeMesh('side_draped_towel', sideTowelGeo, matApronAlt));
    sideTowel.rotation.y = -Math.PI * 0.5;
    sideTowel.position.set(sideBarX - 0.082 * S, 0.965 * S, 0);
    animGroup.add(sideTowel);

    const leftPegX = postX + L.postW * 0.5;
    makeStrutBetween('side_mitt_peg', [leftPegX, 1.08 * S, postZ], [leftPegX + 0.065 * S, 1.10 * S, postZ], 0.009 * S, matBrass, { parent: animGroup, embed: 0.014 * S });
    const mittGrp = markNamedPart(makeGroup('hanging_oven_mitt'));
    mittGrp.position.set(leftPegX + 0.055 * S, 1.09 * S, postZ);
    mittGrp.rotation.z = 0.08;
    const mittBody = makeMesh('oven_mitt_palm', makeRoundedBox(0.044 * S, 0.21 * S, 0.115 * S, 0.020 * S, 2, 2.2), matApronAlt);
    mittBody.position.set(0, -0.12 * S, 0);
    const mittThumb = makeMesh('oven_mitt_thumb', makeRoundedBox(0.036 * S, 0.075 * S, 0.048 * S, 0.015 * S, 2, 2.2), matApronAlt);
    mittThumb.position.set(0, -0.135 * S, 0.068 * S);
    mittThumb.rotation.x = -0.45;
    const mittCuff = makeMesh('oven_mitt_cuff', makeRoundedBox(0.048 * S, 0.036 * S, 0.120 * S, 0.010 * S, 1, 2.4), matApronMain);
    mittCuff.position.set(0, -0.022 * S, 0);
    mittGrp.add(mittBody, mittThumb, mittCuff);
    animGroup.add(mittGrp);

    // 8. Top Proofing Shelf, Brass Gallery Rail & Artisan Bakery Props
    const topShelf = markNamedPart(makeMesh(
        'rack_top_shelf',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.06 * S, L.topShelfThick, L.rackD * 0.72, 0.012 * S, 2, smooth)),
        matWoodDark
    ));
    topShelf.position.set(0, L.topShelfY, postZ + 0.01 * S);
    animGroup.add(topShelf);

    const shelfTopY = L.topShelfY + L.topShelfThick * 0.5;
    const railY = shelfTopY + 0.065 * S;
    const railBackZ = postZ + 0.01 * S - L.rackD * 0.36 + 0.025 * S;
    const railHalfX = L.rackW * 0.5;
    makeStrutBetween('shelf_gallery_back', [-railHalfX, railY, railBackZ], [railHalfX, railY, railBackZ], 0.007 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`shelf_gallery_post_${tag}`, [sgn * railHalfX, shelfTopY - 0.006 * S, railBackZ], [sgn * railHalfX, railY + 0.008 * S, railBackZ], 0.008 * S, matBrass, { parent: animGroup });
        makeStrutBetween(`shelf_gallery_side_${tag}`, [sgn * railHalfX, railY, railBackZ], [sgn * railHalfX, railY, postZ + L.rackD * 0.24], 0.007 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
        makeStrutBetween(`shelf_gallery_front_post_${tag}`, [sgn * railHalfX, shelfTopY - 0.006 * S, postZ + L.rackD * 0.24], [sgn * railHalfX, railY + 0.008 * S, postZ + L.rackD * 0.24], 0.008 * S, matBrass, { parent: animGroup });
    }

    // Proofing Basket (Banneton) with Artisan Loaves
    const basketX = -L.rackW * 0.24;
    const basketGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.135 * S, 0.085 * S], [0.140 * S, 0.115 * S],
        [0.124 * S, 0.115 * S], [0.118 * S, 0.080 * S], [0.095 * S, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const basket = markNamedPart(makeMesh('shelf_proofing_basket', basketGeo, matBasket));
    basket.position.set(basketX, shelfTopY - 0.004 * S, postZ + 0.02 * S);
    animGroup.add(basket);
    basketGeo.dispose();

    const loafGeo = makeLatheProfile([
        [0, -0.085 * S], [0.036 * S, -0.068 * S], [0.048 * S, 0], [0.036 * S, 0.068 * S], [0, 0.085 * S]
    ], 12);
    for (let b = 0; b < 2; b++) {
        const loaf = makeMesh(`shelf_artisan_loaf_${b + 1}`, loafGeo, matBread);
        loaf.position.set(basketX + (b === 0 ? -0.042 : 0.044) * S, shelfTopY + 0.092 * S, postZ + (b === 0 ? 0.005 : 0.035) * S);
        loaf.rotation.set(0.18, b === 0 ? 0.35 : -0.45, b === 0 ? 0.32 : -0.26);
        animGroup.add(loaf);
    }
    loafGeo.dispose();

    // Glazed Ceramic Flour Jar with Cork Stopper
    const jarX = L.rackW * 0.26;
    const jarGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.082 * S, 0.06 * S], [0.078 * S, 0.145 * S],
        [0.056 * S, 0.175 * S], [0.064 * S, 0.192 * S], [0, 0.192 * S]
    ], 14);
    const jar = markNamedPart(makeMesh('shelf_flour_jar', jarGeo, matCeramic));
    jar.position.set(jarX, shelfTopY - 0.004 * S, postZ + 0.01 * S);
    const corkGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.052 * S, 0.034 * S], [0, 0.034 * S]], 12);
    const cork = makeMesh('shelf_flour_jar_cork', corkGeo, matBasket);
    cork.position.set(jarX, shelfTopY + 0.184 * S, postZ + 0.01 * S);
    animGroup.add(jar, cork);
    jarGeo.dispose();
    corkGeo.dispose();

    // 9. Optional Header Signboard & Twin Warm Gooseneck Sconce Lamps
    if (hasSignLamp) {
        const signStanchionX = L.signW * 0.36;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `sign_stanchion_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * signStanchionX, shelfTopY - 0.010 * S, railBackZ + 0.02 * S],
                [sgn * signStanchionX, L.signY - L.signH * 0.38, railBackZ + 0.02 * S],
                0.011 * S, matIron, { parent: animGroup }
            );
        }
        const signBoard = markNamedPart(makeMesh(
            'bakery_header_signboard',
            bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, 0.034 * S, 0.010 * S, 2, smooth)),
            matWoodDark
        ));
        signBoard.position.set(0, L.signY, railBackZ + 0.02 * S);
        animGroup.add(signBoard);

        mountSurfaceDecal('bakery_header_sign_face', signBoard, matSignDecal, [L.signW * 0.90, L.signH * 0.84], {
            face: '+z', surfaceOffset: 0.0045
        });

        const shadeGeo = makeLatheProfile([
            [0.016 * S, 0.062 * S], [0.064 * S, 0], [0.056 * S, 0], [0.014 * S, 0.056 * S]
        ], 14);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * (L.signW * 0.30);
            const armGeo = makeTaperedTube([
                [lx, L.signY + L.signH * 0.30, railBackZ + 0.03 * S],
                [lx, L.signY + L.signH * 0.65, railBackZ + 0.12 * S],
                [lx, L.signY + L.signH * 0.56, railBackZ + 0.21 * S]
            ], 0.0075 * S, 10, 6);
            const arm = makeMesh(`sconce_arm_${tag}`, armGeo, matBrass);
            const shade = makeMesh(`sconce_shade_${tag}`, shadeGeo, matIron);
            shade.position.set(lx, L.signY + L.signH * 0.42, railBackZ + 0.22 * S);
            shade.rotation.x = 0.24;
            const bulb = makeMesh(`sconce_bulb_${tag}`, new THREE.SphereGeometry(0.024 * S, 10, 8), matLampGlow, false);
            bulb.position.set(lx, L.signY + L.signH * 0.44, railBackZ + 0.225 * S);
            animGroup.add(arm, shade, bulb);
        }
        shadeGeo.dispose();
    }

    // 10. Strongly-Bound Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.cabTopY + 0.031 * S, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, shelfTopY, postZ + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', rodMesh, [0, -L.rRod, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_drawer_linen', type: 'box', parentNode: drawerOff, layer: 'prop' });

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