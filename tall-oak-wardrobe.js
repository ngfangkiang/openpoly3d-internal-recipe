// Asset: tall_oak_wardrobe | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'tall_oak_wardrobe',
    name: 'Tall Oak Wardrobe',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['wardrobe', 'armoire', 'cabinet', 'oak', 'wood', 'bedroom', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'honey_oak', options: ['honey_oak', 'smoked_oak', 'nordic_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.12, min: 0.92, max: 1.36, step: 0.08 },
        hasCrownArch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Honey Oak Heirloom', values: { colorway: 'honey_oak', accentColor: '', widthSpan: 1.12, hasCrownArch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Ash Closet', values: { colorway: 'nordic_ash', accentColor: '', widthSpan: 0.92, hasCrownArch: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Armoire', values: { colorway: 'smoked_oak', accentColor: '', widthSpan: 1.36, hasCrownArch: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Warm Dressing Glow', values: { colorway: 'honey_oak', accentColor: '#FF9E2C', widthSpan: 1.16, hasCrownArch: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Flat-Top Nordic Oak', values: { colorway: 'nordic_ash', accentColor: '#00E5FF', widthSpan: 1.24, hasCrownArch: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['oak_bedside_nightstand', 'oak_chest_of_drawers', 'upholstered_bedroom_bench', 'full_length_oak_mirror'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['honey_oak', 'smoked_oak', 'nordic_ash'], 'honey_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.92, 1.36, 1.12);
    const hasCrownArch = options.hasCrownArch !== undefined ? Boolean(options.hasCrownArch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCrownArch, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        honey_oak: { oak: '#9C6B3F', oakDark: '#6E4726', oakInner: '#C69B6D', brass: '#D4A24C', iron: '#3A414A', cloth: '#FFF6E5', coat: '#2F6FD6', sweater: '#C93B4B', basket: '#C7A26B', glow: '#FF9E2C' },
        smoked_oak: { oak: '#5E422C', oakDark: '#3E2A1B', oakInner: '#8E6B4B', brass: '#C99642', iron: '#2A2F37', cloth: '#E6DEC8', coat: '#3B8C5A', sweater: '#A8423B', basket: '#9B7D54', glow: '#FFB347' },
        nordic_ash: { oak: '#C9A87C', oakDark: '#9A7850', oakInner: '#DEC49E', brass: '#B8C4D0', iron: '#48505C', cloth: '#F4F7FA', coat: '#4A6FA5', sweater: '#D97B48', basket: '#D8BF96', glow: '#FFF0A8' }
    };
    const pal = PALETTES[colorway] || PALETTES.honey_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cabW = widthSpan * S;
    const cabD = 0.58 * S;
    const wallT = 0.036 * S;
    const backT = 0.030 * S;
    const legH = 0.13 * S;
    const plinthH = 0.08 * S;
    const drawerBayH = 0.34 * S;
    const midRailH = 0.036 * S;
    const upperH = 1.32 * S;
    const friezeH = 0.070 * S;
    const corniceH = 0.052 * S;

    const plinthBotY = legH;
    const drawerBotY = plinthBotY + plinthH;
    const midRailBotY = drawerBotY + drawerBayH;
    const upperBotY = midRailBotY + midRailH;
    const friezeBotY = upperBotY + upperH;
    const corniceBotY = friezeBotY + friezeH;
    const topDeckY = corniceBotY + corniceH;

    const L = strictLayout({
        S, cabW, cabD, wallT, backT, legH, plinthH, drawerBayH, midRailH, upperH, friezeH, corniceH,
        plinthBotY, drawerBotY, midRailBotY, upperBotY, friezeBotY, corniceBotY, topDeckY,
        plinthY: plinthBotY + plinthH * 0.5,
        drawerBayY: drawerBotY + drawerBayH * 0.5,
        midRailY: midRailBotY + midRailH * 0.5,
        upperY: upperBotY + upperH * 0.5,
        friezeY: friezeBotY + friezeH * 0.5,
        corniceY: corniceBotY + corniceH * 0.5,
        innerW: cabW - wallT * 2,
        innerD: cabD - backT,
        drawerW: cabW - wallT * 2 - 0.018 * S,
        drawerH: drawerBayH - wallT * 2 - 0.018 * S,
        drawerD: cabD - backT - 0.045 * S,
        drawerStroke: 0.34 * S,
        doorW: (cabW - 0.044 * S) * 0.5,
        doorH: upperH - 0.024 * S,
        doorT: 0.028 * S,
        doorHingeX: cabW * 0.5 - 0.018 * S,
        doorHingeZ: cabD * 0.5 + 0.018 * S,
        shelfY: upperBotY + upperH * 0.72,
        rodY: upperBotY + upperH * 0.72 - 0.085 * S,
        smooth: roleProfile.smoothness || 2.45,
        bevSeg: roleProfile.bevelSegments || 2,
        hasCrownArch
    });

    const matOak = makeMat('mat_oak_primary', 'wood_natural', {
        color: pal.oak, roughness: 0.72, metalness: 0.02,
        microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matOakDark = makeMat('mat_oak_dark', 'secondary_trim', {
        color: pal.oakDark, roughness: 0.76, metalness: 0.02,
        microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matOakInner = makeMat('mat_oak_inner', 'wood_natural', {
        color: pal.oakInner, roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_iron_hw', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85
    });
    const matCloth = makeMat('mat_linen_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matCoat = makeMat('mat_coat_cloth', 'cloth_accent', {
        color: pal.coat, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matSweater = makeMat('mat_sweater_cloth', 'cloth_accent', {
        color: pal.sweater, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matBasket = makeMat('mat_basket_weave', 'primary_surface', {
        color: pal.basket, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
    });
    const matMirror = makeMat('mat_vanity_mirror', 'glass_clear', {
        color: '#DCECF7', roughness: 0.09, metalness: 0.44, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_interior_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('decal_oak_maker_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5DCA0';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OAKWOOD CRAFT', w * 0.5, h * 0.40, w - 48);
        ctx.font = '600 20px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('EST. 1924 · SOLID OAK', w * 0.5, h * 0.72, w - 56);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.honey_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_oak_primary) matByName.mat_oak_primary.color.set(p.oak);
        if (matByName.mat_oak_dark) matByName.mat_oak_dark.color.set(p.oakDark);
        if (matByName.mat_oak_inner) matByName.mat_oak_inner.color.set(p.oakInner);
        if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
        if (matByName.mat_iron_hw) matByName.mat_iron_hw.color.set(p.iron);
        if (matByName.mat_linen_cloth) matByName.mat_linen_cloth.color.set(p.cloth);
        if (matByName.mat_coat_cloth) matByName.mat_coat_cloth.color.set(p.coat);
        if (matByName.mat_sweater_cloth) matByName.mat_sweater_cloth.color.set(p.sweater);
        if (matByName.mat_basket_weave) matByName.mat_basket_weave.color.set(p.basket);
        if (matByName.mat_interior_led) {
            matByName.mat_interior_led.color.set(g);
            setDayEmissive(matByName.mat_interior_led, g, 0.18);
            setNightEmissive(matByName.mat_interior_led, g, 1.45);
        }
    });

    const bodyGroup = makeGroup('wardrobe_body_group');
    animGroup.add(bodyGroup);

    // 1. Turned Bun Feet & Molded Plinth Base
    const legGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.020 * S],
        [0.044 * S, 0.062 * S], [0.036 * S, 0.105 * S],
        [0.042 * S, L.legH + 0.018 * S], [0, L.legH + 0.018 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.030 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.cabW * 0.5 - 0.085 * S);
            const lz = sz * (L.cabD * 0.5 - 0.085 * S);
            const leg = markNamedPart(makeMesh(`wardrobe_foot_${tag}`, legGeo, matOakDark));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`wardrobe_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            bodyGroup.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const plinthMesh = markNamedPart(makeMesh(
        'wardrobe_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, L.plinthH, L.cabD + 0.036 * S, 0.012 * S, L.bevSeg, L.smooth)),
        matOakDark
    ));
    plinthMesh.position.set(0, L.plinthY, 0);
    bodyGroup.add(plinthMesh);

    // 2. Lower Drawer Bay Carcass & Mid-Rail Molding
    const drawerCarcass = markNamedPart(makeMesh(
        'wardrobe_drawer_carcass',
        makeRecessedPanel(L.cabW, L.drawerBayH, L.cabD, L.wallT, L.cabD - L.backT, 0.010 * S, { upAxis: '+z' }),
        matOak
    ));
    drawerCarcass.position.set(0, L.drawerBayY, 0);
    bodyGroup.add(drawerCarcass);

    const midRailMesh = markNamedPart(makeMesh(
        'wardrobe_mid_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.026 * S, L.midRailH, L.cabD + 0.026 * S, 0.010 * S, L.bevSeg, L.smooth)),
        matOakDark
    ));
    midRailMesh.position.set(0, L.midRailY, 0);
    bodyGroup.add(midRailMesh);

    // 3. Upper Hanging Cabinet Carcass (True Hollow Cavity)
    const upperCarcass = markNamedPart(makeMesh(
        'wardrobe_upper_carcass',
        makeRecessedPanel(L.cabW, L.upperH, L.cabD, L.wallT, L.cabD - L.backT, 0.010 * S, { upAxis: '+z' }),
        matOak
    ));
    upperCarcass.position.set(0, L.upperY, 0);
    bodyGroup.add(upperCarcass);

    // Side Wainscoting Frames (+X / -X) & Corner Brass Brackets
    const sidePanelH = L.upperH - 0.14 * S;
    const sidePanelD = L.cabD - 0.12 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideWainscot = makeMesh(
            `wardrobe_side_panel_${tag}`,
            makeRecessedPanel(0.016 * S, sidePanelH, sidePanelD, 0.048 * S, 0.010 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matOakDark
        );
        sideWainscot.position.set(sx * (L.cabW * 0.5 + 0.006 * S), L.upperY, 0);
        bodyGroup.add(sideWainscot);
    }

    // Rear Service Panel (-Z) + Louvered Vent Slats + Anti-Tip Wall Bracket
    const rearPanel = markNamedPart(makeMesh(
        'wardrobe_rear_service_panel',
        makeRecessedPanel(L.cabW - 0.10 * S, L.upperH - 0.12 * S, 0.016 * S, 0.055 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }),
        matOakDark
    ));
    rearPanel.position.set(0, L.upperY, -L.cabD * 0.5 - 0.006 * S);
    const rearCrossBrace = makeMesh(
        'wardrobe_rear_cross_brace',
        makeRoundedBox(L.cabW - 0.14 * S, 0.055 * S, 0.018 * S, 0.005 * S, 1, L.smooth),
        matOak
    );
    rearCrossBrace.position.set(0, L.upperY, -L.cabD * 0.5 - 0.012 * S);
    bodyGroup.add(rearPanel, rearCrossBrace);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(
            `wardrobe_rear_louver_${i + 1}`,
            makeRoundedBox(L.cabW * 0.42, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.4),
            matOak
        );
        louver.position.set(0, L.upperBotY + L.upperH * 0.78 + i * 0.030 * S, -L.cabD * 0.5 - 0.010 * S);
        louver.rotation.x = 0.28;
        bodyGroup.add(louver);
    }

    const antiTipBracket = makeMesh(
        'wardrobe_rear_antitip_bracket',
        makeRoundedBox(0.14 * S, 0.032 * S, 0.026 * S, 0.005 * S, 1, 2.5),
        matIron
    );
    antiTipBracket.position.set(0, L.friezeY, -L.cabD * 0.5 - 0.018 * S);
    bodyGroup.add(antiTipBracket);

    // 4. Upper Frieze, Maker Plaque & Stepped Cornice
    const friezeMesh = markNamedPart(makeMesh(
        'wardrobe_frieze_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.028 * S, L.friezeH, L.cabD + 0.028 * S, 0.010 * S, L.bevSeg, L.smooth)),
        matOakDark
    ));
    friezeMesh.position.set(0, L.friezeY, 0);
    bodyGroup.add(friezeMesh);

    const plaqueFrame = makeMesh(
        'wardrobe_maker_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.048 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    mountOnBounds(plaqueFrame, friezeMesh, '+z', 0.002 * S, [0, 0, 0], bodyGroup);
    mountSurfaceDecal('wardrobe_maker_plaque_decal', plaqueFrame, matPlaqueDecal, [0.18 * S, 0.040 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bodyGroup
    });

    const corniceMesh = markNamedPart(makeMesh(
        'wardrobe_crown_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.092 * S, L.corniceH, L.cabD + 0.084 * S, 0.014 * S, L.bevSeg, L.smooth)),
        matOak
    ));
    corniceMesh.position.set(0, L.corniceY, 0);
    bodyGroup.add(corniceMesh);

    // Optional Carved Crown Pediment Arch + Finial + Top Woven Hatbox (Structure Knob)
    if (hasCrownArch) {
        const archHalfW = L.cabW * 0.34;
        const archH = 0.115 * S;
        const archPts = [
            [-archHalfW, 0], [-archHalfW * 0.85, archH * 0.35], [-archHalfW * 0.45, archH * 0.82],
            [0, archH], [archHalfW * 0.45, archH * 0.82], [archHalfW * 0.85, archH * 0.35], [archHalfW, 0]
        ];
        const archMesh = markNamedPart(makeMesh(
            'wardrobe_crown_arch',
            bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 2 })),
            matOakDark
        ));
        archMesh.position.set(0, L.topDeckY - 0.008 * S, L.cabD * 0.5 - 0.025 * S);
        bodyGroup.add(archMesh);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.022 * S, 0.018 * S],
            [0.032 * S, 0.048 * S], [0.014 * S, 0.072 * S], [0, 0.086 * S]
        ], 12);
        const finial = makeMesh('wardrobe_crown_finial', finialGeo, matBrass);
        finial.position.set(0, L.topDeckY + archH - 0.016 * S, L.cabD * 0.5 - 0.025 * S);
        bodyGroup.add(finial);
        finialGeo.dispose();

        // Asymmetric top woven storage hatbox resting on top deck
        const boxX = -L.cabW * 0.27;
        const hatboxBase = makeMesh(
            'wardrobe_top_hatbox',
            makeRoundedBox(0.28 * S, 0.14 * S, 0.24 * S, 0.024 * S, 2, 2.3),
            matBasket
        );
        hatboxBase.position.set(boxX, L.topDeckY + 0.066 * S, -0.02 * S);
        hatboxBase.rotation.y = 0.14;
        const hatboxLid = makeMesh(
            'wardrobe_top_hatbox_lid',
            makeRoundedBox(0.30 * S, 0.032 * S, 0.26 * S, 0.012 * S, 2, 2.4),
            matOakDark
        );
        hatboxLid.position.set(boxX, L.topDeckY + 0.142 * S, -0.02 * S);
        hatboxLid.rotation.y = 0.14;
        bodyGroup.add(hatboxBase, hatboxLid);
    }

    // 5. Interior Shelf, Hanging Rod, Garments & Warm LED Strip
    const shelfD = L.innerD - 0.035 * S;
    const shelfZ = -L.cabD * 0.5 + L.backT + shelfD * 0.5;
    const innerShelf = markNamedPart(makeMesh(
        'wardrobe_inner_shelf',
        makeRoundedBox(L.innerW + 0.012 * S, 0.026 * S, shelfD, 0.006 * S, 1, 2.5),
        matOakInner
    ));
    innerShelf.position.set(0, L.shelfY, shelfZ);
    bodyGroup.add(innerShelf);

    // Folded linen blankets on upper shelf
    for (let i = 0; i < 2; i++) {
        const blanket = makeMesh(
            `wardrobe_folded_linen_${i + 1}`,
            makeRoundedBox(0.28 * S, 0.072 * S, 0.26 * S, 0.022 * S, 2, 2.2),
            i === 0 ? matCloth : matSweater
        );
        blanket.position.set(L.innerW * 0.22, L.shelfY + 0.046 * S + i * 0.070 * S, shelfZ + 0.02 * S);
        blanket.rotation.y = (i === 0 ? 0.06 : -0.09);
        bodyGroup.add(blanket);
    }

    // Brass hanging rod + side flange brackets
    const rRod = 0.014 * S;
    makeStrutBetween(
        'wardrobe_hanging_rod',
        [-L.innerW * 0.5, L.rodY, 0.01 * S],
        [L.innerW * 0.5, L.rodY, 0.01 * S],
        rRod, matBrass, { parent: bodyGroup, embed: 0.012 * S }
    );
    const flangeGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.016 * S], [0, 0.016 * S]], 10);
    for (const sx of [-1, 1]) {
        const flange = makeMesh(`wardrobe_rod_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matBrass);
        flange.position.set(sx * (L.innerW * 0.5 - 0.006 * S), L.rodY, 0.01 * S);
        flange.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        bodyGroup.add(flange);
    }
    flangeGeo.dispose();

    // 3 Stylized Hanging Garments on Wooden Hangers
    const garmentMats = [matCoat, matCloth, matSweater];
    const garmentLengths = [0.76 * S, 0.62 * S, 0.68 * S];
    for (let i = 0; i < 3; i++) {
        const gx = (-0.26 + i * 0.24) * L.innerW;
        const tiltY = (rand() - 0.5) * 0.09;
        const hanger = makeMesh(
            `wardrobe_hanger_${i + 1}`,
            makeRoundedBox(0.022 * S, 0.055 * S, 0.34 * S, 0.008 * S, 1, 2.4),
            matOakInner
        );
        hanger.position.set(gx, L.rodY - 0.032 * S, 0.01 * S);
        hanger.rotation.y = tiltY;
        const gLen = garmentLengths[i];
        const garment = makeMesh(
            `wardrobe_garment_${i + 1}`,
            makeRoundedBox(0.068 * S, gLen, 0.36 * S, 0.024 * S, 2, 2.2, 0.88),
            garmentMats[i]
        );
        garment.position.set(gx, L.rodY - 0.048 * S - gLen * 0.5, 0.01 * S);
        garment.rotation.y = tiltY;
        bodyGroup.add(hanger, garment);
    }

    // Recessed Interior Warm LED Strip (<= 10% accent area)
    const ledBar = makeMesh(
        'wardrobe_interior_led_strip',
        makeRoundedBox(L.innerW * 0.72, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.5),
        matGlow, false
    );
    ledBar.position.set(0, L.upperBotY + L.upperH - L.wallT - 0.010 * S, L.cabD * 0.5 - 0.065 * S);
    bodyGroup.add(ledBar);

    // 6. Articulated Base Drawer (Prismatic Slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_base_pivot', animGroup, [0, L.drawerBayY, L.cabD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_base_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'wardrobe_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.80, 0.006 * S, { upAxis: '+y' }),
        matOakInner
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.006 * S);

    const drawerFront = makeMesh(
        'wardrobe_drawer_front',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.cabW - 0.044 * S, L.drawerBayH - 0.024 * S, 0.026 * S, 0.046 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' })),
        matOak
    );
    drawerFront.position.set(0, 0, 0.015 * S);

    const drawerLinen = makeMesh(
        'wardrobe_drawer_linen_stack',
        makeRoundedBox(L.drawerW * 0.58, L.drawerH * 0.45, L.drawerD * 0.68, 0.018 * S, 2, 2.2),
        matCloth
    );
    drawerLinen.position.set(-L.drawerW * 0.12, -L.drawerH * 0.14, -L.drawerD * 0.5);
    drawerOff.add(drawerBox, drawerFront, drawerLinen);

    const knobGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.010 * S, 0.016 * S],
        [0.022 * S, 0.028 * S], [0.018 * S, 0.036 * S], [0, 0.038 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const pull = makeMesh(`wardrobe_drawer_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matBrass);
        pull.position.set(sx * (L.cabW * 0.26), 0, 0.026 * S);
        pull.rotation.x = Math.PI * 0.5;
        drawerOff.add(pull);
    }

    // 7. Articulated Front Double Doors (Outward +Z Swing)
    const maxDoorDeg = 108;
    const openRad = THREE.MathUtils.degToRad(openAmount * maxDoorDeg);
    const hingeGeo = makeLatheProfile([
        [0, -0.028 * S], [0.011 * S, -0.028 * S], [0.013 * S, 0],
        [0.011 * S, 0.028 * S], [0, 0.028 * S]
    ], 10);

    for (const sgn of [1, -1]) {
        const isLeft = sgn > 0;
        const tag = isLeft ? 'l' : 'r';
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * L.doorHingeX, L.upperY, L.doorHingeZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: isLeft ? [0, maxDoorDeg] : [-maxDoorDeg, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
            rot: [0, isLeft ? openRad : -openRad, 0]
        });

        const panelCX = -sgn * (L.doorW * 0.5);
        const doorPanel = markNamedPart(makeMesh(
            `wardrobe_door_panel_${tag}`,
            bakeConvexEdgeHighlight(makeRecessedPanel(L.doorW, L.doorH, L.doorT, 0.062 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' })),
            matOak
        ));
        doorPanel.position.set(panelCX, 0, 0);

        const midBar = makeMesh(
            `wardrobe_door_midrail_${tag}`,
            makeRoundedBox(L.doorW - 0.09 * S, 0.052 * S, 0.016 * S, 0.005 * S, 1, L.smooth),
            matOakDark
        );
        midBar.position.set(panelCX, -L.doorH * 0.14, L.doorT * 0.22);

        const escutcheon = makeMesh(
            `wardrobe_door_escutcheon_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.088 * S, 0.008 * S, 0.004 * S, 1, 2.5)),
            matBrass
        );
        escutcheon.position.set(-sgn * (L.doorW - 0.052 * S), -L.doorH * 0.06, L.doorT * 0.5 + 0.004 * S);

        const doorKnob = makeMesh(`wardrobe_door_knob_${tag}`, knobGeo, matBrass);
        doorKnob.position.set(-sgn * (L.doorW - 0.052 * S), -L.doorH * 0.04, L.doorT * 0.5 + 0.006 * S);
        doorKnob.rotation.x = Math.PI * 0.5;

        doorOff.add(doorPanel, midBar, escutcheon, doorKnob);

        // Inner Vanity Mirror on Left Door (revealed when opened)
        if (isLeft) {
            const mirrorFrame = makeMesh(
                'wardrobe_inner_mirror_frame',
                makeRoundedBox(L.doorW * 0.68, L.doorH * 0.58, 0.012 * S, 0.006 * S, 1, 2.5),
                matOakDark
            );
            mirrorFrame.position.set(panelCX, L.doorH * 0.10, -L.doorT * 0.5 - 0.005 * S);
            const mirrorGlass = makeMesh(
                'wardrobe_inner_mirror_glass',
                makeRoundedBox(L.doorW * 0.60, L.doorH * 0.52, 0.008 * S, 0.003 * S, 1, 2.5),
                matMirror
            );
            mirrorGlass.position.set(panelCX, L.doorH * 0.10, -L.doorT * 0.5 - 0.010 * S);
            doorOff.add(mirrorFrame, mirrorGlass);
        }

        // Twin Brass Barrel Hinges along Hinge Axis
        for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
            const hinge = makeMesh(`wardrobe_hinge_${tag}_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matBrass);
            hinge.position.set(sgn * L.doorHingeX, L.upperY + hy, L.doorHingeZ);
            bodyGroup.add(hinge);
        }
    }
    knobGeo.dispose();
    hingeGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('top_stack', animGroup, [0, L.topDeckY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.shelfY + 0.014 * S, shelfZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(bodyGroup, { name: 'col_wardrobe_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_wardrobe_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}