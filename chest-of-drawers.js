// Asset: chest_of_drawers | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Cozy artisan wooden chest of drawers with recessed carcass, turned splayed legs,
// prismatic sliding drawers, brass hardware, rear paneled detailing, and optional tabletop lamp & vanity mirror.

export const meta = {
    id: 'chest_of_drawers',
    name: 'Chest of Drawers',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['chest_of_drawers', 'dresser', 'furniture', 'interior', 'bedroom', 'storage', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_walnut', options: ['warm_walnut', 'nordic_oak', 'sage_lacquer'] },
        widthSpan: { type: 'number', group: 'proportion', default: 0.96, min: 0.76, max: 1.20, step: 0.08 },
        drawerCount: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasTopDecor: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut 4-Drawer', values: { colorway: 'warm_walnut', widthSpan: 0.96, drawerCount: 4, hasTopDecor: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic 3-Tier', values: { colorway: 'nordic_oak', widthSpan: 0.76, drawerCount: 3, hasTopDecor: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Tallboy', values: { colorway: 'warm_walnut', widthSpan: 1.20, drawerCount: 5, hasTopDecor: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Cozy Bedside Night', values: { colorway: 'sage_lacquer', widthSpan: 1.04, drawerCount: 4, hasTopDecor: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Sage Lowboy', values: { colorway: 'sage_lacquer', widthSpan: 1.12, drawerCount: 3, hasTopDecor: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['bedside_nightstand', 'wooden_wardrobe_closet', 'upholstered_vanity_stool', 'woven_laundry_hamper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_walnut', 'nordic_oak', 'sage_lacquer'], 'warm_walnut');
    const widthSpan = clamp(options.widthSpan, 0.76, 1.20, 0.96);
    const drawerCount = clampInt(options.drawerCount, 3, 5, 4);
    const hasTopDecor = options.hasTopDecor !== undefined ? Boolean(options.hasTopDecor) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, drawerCount, hasTopDecor, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_walnut: {
            body: '#8B5A32', trim: '#5E3B1F', topWood: '#7A4C28', interior: '#D4B483',
            hardware: '#D4A24C', ceramic: '#E8D9C5', linen: '#F5EFE2', cloth: '#C95B4B',
            mirror: '#A2D4EC', glow: '#FF9E2C', bodyRough: 0.72
        },
        nordic_oak: {
            body: '#C9A474', trim: '#9A7448', topWood: '#BE9562', interior: '#E5CFA8',
            hardware: '#B8C4D0', ceramic: '#3E6589', linen: '#F7F4EC', cloth: '#4C7A62',
            mirror: '#ADDDF2', glow: '#FFE599', bodyRough: 0.74
        },
        sage_lacquer: {
            body: '#5E7D6B', trim: '#445C4E', topWood: '#8D623C', interior: '#DCC49E',
            hardware: '#D4A24C', ceramic: '#EFE3CF', linen: '#F8F2E4', cloth: '#D17A54',
            mirror: '#A4D6EE', glow: '#FFA840', bodyRough: 0.48
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_walnut;
    const sm = roleProfile.smoothness || 2.35;

    const cabW = widthSpan * S;
    const cabD = 0.48 * S;
    const legH = 0.14 * S;
    const plinthH = 0.052 * S;
    const tierH = 0.205 * S;
    const dividerH = 0.024 * S;
    const bodyH = drawerCount * tierH + (drawerCount + 1) * dividerH;
    const topThick = 0.048 * S;
    const topY = legH + plinthH + bodyH + topThick;
    const wallT = 0.036 * S;
    const drawerW = cabW - wallT * 2 - 0.016 * S;
    const drawerH = tierH - 0.016 * S;
    const drawerD = cabD - wallT - 0.042 * S;
    const drawerStroke = Math.min(0.28 * S, drawerD * 0.68);

    const L = strictLayout({
        S, cabW, cabD, legH, plinthH, tierH, dividerH, bodyH, topThick, topY,
        wallT, drawerW, drawerH, drawerD, drawerStroke,
        bodyBotY: legH + plinthH,
        bodyCenterY: legH + plinthH + bodyH * 0.5
    });

    const matBody = makeMat('mat_dresser_body', 'wood_natural', { color: pal.body, roughness: pal.bodyRough, metalness: 0.02 });
    const matTrim = makeMat('mat_dresser_trim', 'secondary_trim', { color: pal.trim, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matTopWood = makeMat('mat_dresser_top', 'wood_natural', { color: pal.topWood, roughness: 0.70, metalness: 0.03 });
    const matInterior = makeMat('mat_dresser_interior', 'wood_natural', { color: pal.interior, roughness: 0.80, metalness: 0.02 });
    const matHardware = makeMat('mat_dresser_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matCeramic = makeMat('mat_dresser_ceramic', 'cloth_accent', { color: pal.ceramic, roughness: 0.42, metalness: 0.04 });
    const matLinen = makeMat('mat_dresser_linen', 'cloth_accent', { color: pal.linen, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matCloth = makeMat('mat_dresser_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matMirror = makeMat('mat_dresser_mirror', 'glass_clear', { color: pal.mirror, roughness: 0.08, metalness: 0.42, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_dresser_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matMakerDecal = makeCanvasDecal('mat_dresser_maker_plate', (ctx, w, h) => {
        ctx.fillStyle = '#3B2A1A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.03);
        ctx.strokeRect(w * 0.06, h * 0.10, w * 0.88, h * 0.80);
        ctx.fillStyle = '#F2D694';
        ctx.font = `bold ${Math.round(h * 0.26)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTISAN WORKSHOP', w * 0.5, h * 0.40, w * 0.78);
        ctx.font = `${Math.round(h * 0.18)}px Georgia, serif`;
        ctx.fillText('EST. 1924 · HANDCRAFTED', w * 0.5, h * 0.68, w * 0.76);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
        if (matByName.mat_dresser_body) {
            matByName.mat_dresser_body.color.set(p.body);
            setBasePbr(matByName.mat_dresser_body, { roughness: p.bodyRough });
        }
        if (matByName.mat_dresser_trim) matByName.mat_dresser_trim.color.set(p.trim);
        if (matByName.mat_dresser_top) matByName.mat_dresser_top.color.set(p.topWood);
        if (matByName.mat_dresser_interior) matByName.mat_dresser_interior.color.set(p.interior);
        if (matByName.mat_dresser_hardware) matByName.mat_dresser_hardware.color.set(p.hardware);
        if (matByName.mat_dresser_ceramic) matByName.mat_dresser_ceramic.color.set(p.ceramic);
        if (matByName.mat_dresser_cloth) matByName.mat_dresser_cloth.color.set(p.cloth);
        if (matByName.mat_dresser_glow) {
            matByName.mat_dresser_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_dresser_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_dresser_glow, p.glow, 1.55);
        }
    });

    // 1. Turned splayed legs, brass ferrules, and continuous stretchers
    const legGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.021 * S, 0.036 * S], [0.033 * S, L.legH + 0.022 * S], [0, L.legH + 0.022 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.019 * S, 0], [0.023 * S, 0.044 * S], [0, 0.044 * S]
    ], 10);
    const legInsetX = L.cabW * 0.5 - 0.068 * S;
    const legInsetZ = L.cabD * 0.5 - 0.062 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`dresser_leg_${tag}`, legGeo, matTopWood));
            leg.position.set(sx * legInsetX, 0, sz * legInsetZ);
            const fer = makeMesh(`dresser_ferrule_${tag}`, ferruleGeo, matHardware);
            fer.position.set(sx * legInsetX, 0, sz * legInsetZ);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `dresser_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legInsetX, 0.075 * S, -legInsetZ],
            [sx * legInsetX, 0.075 * S, legInsetZ],
            0.013 * S, matTrim, { parent: animGroup, embed: 0.014 * S }
        );
    }
    makeStrutBetween(
        'dresser_stretcher_rear',
        [-legInsetX, 0.075 * S, -legInsetZ],
        [legInsetX, 0.075 * S, -legInsetZ],
        0.013 * S, matTrim, { parent: animGroup, embed: 0.014 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Plinth, recessed carcass sides, detailed rear panel, dividers, and overhanging top
    const plinth = markNamedPart(makeMesh(
        'dresser_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016 * S, L.plinthH, L.cabD + 0.014 * S, 0.011 * S, 2, sm)),
        matTrim
    ));
    plinth.position.set(0, L.legH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = markNamedPart(makeMesh(
            `dresser_side_${tag}`,
            makeRecessedPanel(L.wallT, L.bodyH, L.cabD, 0.038 * S, 0.011 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matBody
        ));
        sidePanel.position.set(sgn * (L.cabW * 0.5 - L.wallT * 0.5), L.bodyCenterY, 0);
        animGroup.add(sidePanel);
    }

    const backPanel = markNamedPart(makeMesh(
        'dresser_back_panel',
        makeRecessedPanel(L.cabW - L.wallT * 2 + 0.012 * S, L.bodyH, L.wallT, 0.048 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }),
        matTrim
    ));
    backPanel.position.set(0, L.bodyCenterY, -L.cabD * 0.5 + L.wallT * 0.5);
    animGroup.add(backPanel);

    // Rear maker's plaque & anti-tip wall brackets for back_34 visual richness
    const makerPlaque = makeMesh('dresser_maker_plaque', makeRoundedBox(0.18 * S, 0.088 * S, 0.010 * S, 0.003 * S, 1, 2.5), matHardware);
    mountOnBounds(makerPlaque, backPanel, '-z', 0.002 * S, [0, L.bodyH * 0.24, 0], animGroup);
    mountSurfaceDecal('dresser_maker_decal', makerPlaque, matMakerDecal, [0.16 * S, 0.074 * S], { face: '-z', surfaceOffset: 0.0035 * S });

    for (const sgn of [-1, 1]) {
        const bracket = makeMesh(`dresser_rear_bracket_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.075 * S, 0.016 * S, 0.004 * S, 1, 2.5), matHardware);
        bracket.position.set(sgn * (L.cabW * 0.34), L.bodyBotY + L.bodyH - 0.055 * S, -L.cabD * 0.5 - 0.004 * S);
        animGroup.add(bracket);
    }

    const innerSpanW = L.cabW - L.wallT * 2 + 0.012 * S;
    const dividerD = L.cabD - L.wallT - 0.010 * S;
    for (let i = 0; i <= drawerCount; i++) {
        const divY = L.bodyBotY + L.dividerH * 0.5 + i * (L.tierH + L.dividerH);
        const divider = makeMesh(
            `dresser_divider_${i}`,
            makeRoundedBox(innerSpanW, L.dividerH, dividerD, 0.005 * S, 1, 2.5),
            matTrim
        );
        divider.position.set(0, divY, L.wallT * 0.5);
        animGroup.add(divider);
    }

    const crownMolding = makeMesh(
        'dresser_crown_molding',
        makeRoundedBox(L.cabW + 0.024 * S, 0.022 * S, L.cabD + 0.020 * S, 0.008 * S, 1, 2.4),
        matTrim
    );
    crownMolding.position.set(0, L.topY - L.topThick - 0.006 * S, 0);
    const topSlab = markNamedPart(makeMesh(
        'dresser_top_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.052 * S, L.topThick, L.cabD + 0.048 * S, 0.015 * S, 2, sm)),
        matTopWood
    ));
    topSlab.position.set(0, L.topY - L.topThick * 0.5, 0);
    animGroup.add(crownMolding, topSlab);

    // 3. Articulated sliding drawers (prismatic_slide) with recessed Shaker fronts & turned brass knobs
    const knobGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.008 * S, 0.014 * S], [0.020 * S, 0.024 * S],
        [0.019 * S, 0.032 * S], [0.009 * S, 0.036 * S], [0, 0.036 * S]
    ], 10);
    const backplateGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.021 * S, 0.006 * S], [0, 0.006 * S]
    ], 10);

    let topDrawerOff = null;
    let secondDrawerOff = null;
    const knobSpreadX = L.drawerW * 0.28;

    for (let idx = 0; idx < drawerCount; idx++) {
        const tierNum = idx + 1; // 1 = top drawer, drawerCount = bottom drawer
        const fromBottom = drawerCount - 1 - idx;
        const bayCenterY = L.bodyBotY + L.dividerH + L.tierH * 0.5 + fromBottom * (L.tierH + L.dividerH);
        const tierOpenRatio = idx === 0 ? openAmount : (idx === 1 ? openAmount * 0.45 : (idx === 2 ? openAmount * 0.15 : 0));

        const drawerPivot = markNamedPart(mountPivotAtLocal(
            `drawer_${tierNum}_pivot`,
            animGroup,
            [0, bayCenterY, L.cabD * 0.5 - 0.014 * S],
            {
                role: 'drawer_slide',
                kind: 'prismatic_slide',
                axes: ['z'],
                limitsMeters: { z: [0, L.drawerStroke] },
                defaultOpenRatio: tierOpenRatio
            }
        ));
        const drawerOff = makeOffsetGroup(drawerPivot, `drawer_${tierNum}_offset`, { pos: [0, 0, tierOpenRatio * L.drawerStroke] });
        if (tierNum === 1) topDrawerOff = drawerOff;
        if (tierNum === 2) secondDrawerOff = drawerOff;

        const drawerBox = markNamedPart(makeMesh(
            `drawer_${tierNum}_box`,
            makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
            matInterior
        ));
        drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.006 * S);

        const drawerFront = makeMesh(
            `drawer_${tierNum}_front`,
            bakeConvexEdgeHighlight(makeRecessedPanel(L.drawerW + 0.012 * S, L.drawerH + 0.008 * S, 0.026 * S, 0.026 * S, 0.008 * S, 0.006 * S, { upAxis: '+z' })),
            matBody
        );
        drawerFront.position.set(0, 0, 0.002 * S);
        drawerOff.add(drawerBox, drawerFront);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const plate = makeMesh(`drawer_${tierNum}_plate_${sideTag}`, backplateGeo, matHardware);
            plate.rotation.x = Math.PI * 0.5;
            plate.position.set(sgn * knobSpreadX, 0, 0.014 * S);
            const knob = makeMesh(`drawer_${tierNum}_knob_${sideTag}`, knobGeo, matHardware);
            knob.rotation.x = Math.PI * 0.5;
            knob.position.set(sgn * knobSpreadX, 0, 0.016 * S);
            drawerOff.add(plate, knob);
        }

        if (tierNum === 1) {
            const keyhole = makeMesh('drawer_1_keyhole', makeRoundedBox(0.018 * S, 0.032 * S, 0.008 * S, 0.004 * S, 1, 2.5), matHardware);
            keyhole.position.set(0, 0.004 * S, 0.015 * S);
            // Folded cozy sweater stack inside the top drawer
            const foldA = makeMesh('drawer_1_folded_cloth_a', makeRoundedBox(L.drawerW * 0.42, 0.048 * S, L.drawerD * 0.56, 0.016 * S, 2, 2.2), matCloth);
            foldA.position.set(-L.drawerW * 0.18, -L.drawerH * 0.16, -L.drawerD * 0.48);
            foldA.rotation.y = (rand() - 0.5) * 0.07;
            const foldB = makeMesh('drawer_1_folded_cloth_b', makeRoundedBox(L.drawerW * 0.34, 0.040 * S, L.drawerD * 0.48, 0.014 * S, 2, 2.2), matLinen);
            foldB.position.set(L.drawerW * 0.22, -L.drawerH * 0.20, -L.drawerD * 0.50);
            foldB.rotation.y = (rand() - 0.5) * 0.09;
            drawerOff.add(keyhole, foldA, foldB);
        }
    }
    knobGeo.dispose();
    backplateGeo.dispose();

    // 4. Optional asymmetric tabletop decor: ceramic bedside lamp + brass vanity mirror + trinket books
    if (hasTopDecor) {
        const lampX = -L.cabW * 0.30;
        const lampZ = -L.cabD * 0.08;
        const lampBaseGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.078 * S, 0.055 * S], [0.074 * S, 0.115 * S],
            [0.034 * S, 0.165 * S], [0.026 * S, 0.185 * S], [0, 0.185 * S]
        ], 14);
        const lampBase = markNamedPart(makeMesh('dresser_lamp_base', lampBaseGeo, matCeramic));
        lampBase.position.set(lampX, L.topY - 0.004 * S, lampZ);

        const lampNeckGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.016 * S, 0.048 * S], [0, 0.048 * S]], 10);
        const lampNeck = makeMesh('dresser_lamp_neck', lampNeckGeo, matHardware);
        lampNeck.position.set(lampX, L.topY + 0.175 * S, lampZ);

        const shadeGeo = makeLatheProfile([
            [0.068 * S, 0.16 * S], [0.116 * S, 0], [0.106 * S, 0], [0.060 * S, 0.155 * S], [0.068 * S, 0.16 * S]
        ], 16);
        const lampShade = markNamedPart(makeMesh('dresser_lamp_shade', shadeGeo, matLinen));
        lampShade.position.set(lampX, L.topY + 0.195 * S, lampZ);

        const lampBulb = makeMesh('dresser_lamp_bulb', new THREE.SphereGeometry(0.034 * S, 10, 8), matGlow, false);
        lampBulb.position.set(lampX, L.topY + 0.255 * S, lampZ);

        const finialGeo = makeLatheProfile([[0, 0], [0.012 * S, 0.010 * S], [0.005 * S, 0.028 * S], [0, 0.028 * S]], 8);
        const lampFinial = makeMesh('dresser_lamp_finial', finialGeo, matHardware);
        lampFinial.position.set(lampX, L.topY + 0.352 * S, lampZ);

        animGroup.add(lampBase, lampNeck, lampShade, lampBulb, lampFinial);
        lampBaseGeo.dispose();
        lampNeckGeo.dispose();
        shadeGeo.dispose();
        finialGeo.dispose();

        // Standing brass vanity mirror on right-rear
        const mirX = L.cabW * 0.24;
        const mirZ = -L.cabD * 0.12;
        const mirrorStand = makeMesh('dresser_mirror_stand', makeRoundedBox(0.24 * S, 0.022 * S, 0.10 * S, 0.008 * S, 2, 2.4), matTopWood);
        mirrorStand.position.set(mirX, L.topY + 0.009 * S, mirZ);
        mirrorStand.rotation.y = -0.22;

        const mirrorFrame = markNamedPart(makeMesh(
            'dresser_mirror_frame',
            bakeConvexEdgeHighlight(makeRecessedPanel(0.24 * S, 0.30 * S, 0.024 * S, 0.022 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' })),
            matHardware
        ));
        mirrorFrame.position.set(mirX, L.topY + 0.165 * S, mirZ - 0.008 * S);
        mirrorFrame.rotation.set(-0.08, -0.22, 0);

        const mirrorGlass = makeMesh('dresser_mirror_glass', makeRoundedBox(0.192 * S, 0.252 * S, 0.008 * S, 0.003 * S, 1, 2.5), matMirror);
        mirrorGlass.position.set(0, 0, 0.002 * S);
        mirrorFrame.add(mirrorGlass);

        // Small stacked hardcover books near front-center
        const bookX = L.cabW * 0.04;
        const bookZ = L.cabD * 0.14;
        const book1 = makeMesh('dresser_book_bottom', makeRoundedBox(0.16 * S, 0.028 * S, 0.12 * S, 0.006 * S, 1, 2.4), matCloth);
        book1.position.set(bookX, L.topY + 0.012 * S, bookZ);
        book1.rotation.y = 0.14 + (rand() - 0.5) * 0.06;
        const book2 = makeMesh('dresser_book_top', makeRoundedBox(0.14 * S, 0.024 * S, 0.105 * S, 0.005 * S, 1, 2.4), matCeramic);
        book2.position.set(bookX + 0.006 * S, L.topY + 0.036 * S, bookZ - 0.004 * S);
        book2.rotation.y = -0.18 + (rand() - 0.5) * 0.06;

        animGroup.add(mirrorStand, mirrorFrame, book1, book2);
    }

    // 5. Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (topDrawerOff) {
        addSocket('interior_socket', topDrawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    if (secondDrawerOff) {
        addSocket('slot_1', secondDrawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addAutoCollider(animGroup, { name: 'col_chest_of_drawers', type: 'box', parentNode: animGroup, layer: 'prop' });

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