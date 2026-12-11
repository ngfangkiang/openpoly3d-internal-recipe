// Asset: cafe_shelf_unit | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Boutique artisan cafe hutch with openable lower cabinet doors, sliding barista drawer, dynamic shelf tiers & night LED bars.

export const meta = {
    id: 'cafe_shelf_unit',
    name: 'Cafe Shelf Unit',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_display_case', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['cafe', 'coffee_shop', 'shelf', 'hutch', 'cabinet', 'retail', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'roasted_walnut', options: ['roasted_walnut', 'matcha_oak', 'espresso_iron'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.50, step: 0.05 },
        shelfTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasCafeProps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Roasted Walnut Cafe Hutch', values: { colorway: 'roasted_walnut', widthSpan: 1.20, shelfTiers: 3, hasCafeProps: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Matcha Shelf', values: { colorway: 'matcha_oak', widthSpan: 0.95, shelfTiers: 2, hasCafeProps: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Espresso Roastery', values: { colorway: 'espresso_iron', widthSpan: 1.50, shelfTiers: 4, hasCafeProps: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Warm Evening Bar', values: { colorway: 'roasted_walnut', widthSpan: 1.25, shelfTiers: 3, hasCafeProps: true, openAmount: 0.35, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Minimal Oak Display', values: { colorway: 'matcha_oak', widthSpan: 1.35, shelfTiers: 4, hasCafeProps: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cafe_espresso_counter', 'cafe_bistro_table', 'cafe_pastry_display', 'cafe_menu_chalkboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, rand, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['roasted_walnut', 'matcha_oak', 'espresso_iron'], 'roasted_walnut');
    const widthSpan = clamp(options.widthSpan, 0.95, 1.50, 1.20);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasCafeProps = options.hasCafeProps !== undefined ? Boolean(options.hasCafeProps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasCafeProps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        roasted_walnut: {
            wood: '#8A5A36', woodDark: '#5E3B21', iron: '#333942', brass: '#D4A24C',
            ceramic: '#F7EFE2', ceramicAlt: '#C96A4B', kraft: '#C9A276', coffee: '#3E2516',
            syrup: '#B85D19', leaf: '#4E8C4A', chalk: '#262C33', glow: '#FFB347'
        },
        matcha_oak: {
            wood: '#C8A476', woodDark: '#9A764A', iron: '#3E4A47', brass: '#D8B15C',
            ceramic: '#FAF6EE', ceramicAlt: '#638C64', kraft: '#D9BC94', coffee: '#4A3121',
            syrup: '#7AA352', leaf: '#5AA356', chalk: '#24302C', glow: '#FFE38E'
        },
        espresso_iron: {
            wood: '#5A4031', woodDark: '#3B281E', iron: '#252930', brass: '#C99846',
            ceramic: '#EFE9E0', ceramicAlt: '#B84A39', kraft: '#B8916A', coffee: '#2B1910',
            syrup: '#9E3E24', leaf: '#3D7846', chalk: '#1F2329', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.roasted_walnut;
    const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const unitW = widthSpan * S;
    const unitD = 0.48 * S;
    const legH = 0.14 * S;
    const counterThick = 0.044 * S;
    const counterTopY = 0.84 * S;
    const carcassH = counterTopY - counterThick - legH;
    const drawerBayH = 0.155 * S;
    const cabBayH = carcassH - drawerBayH - 0.045 * S;
    const shelfD = 0.32 * S;
    const tierH = 0.30 * S;
    const postW = 0.036 * S;
    const hutchH = shelfTiers * tierH + 0.18 * S;
    const topCrownY = counterTopY + hutchH;
    const shelfCenterZ = -unitD * 0.5 + shelfD * 0.5 + 0.035 * S;

    const L = strictLayout({
        S, unitW, unitD, legH, counterThick, counterTopY, carcassH,
        drawerBayH, cabBayH, shelfD, tierH, postW, hutchH, topCrownY, shelfCenterZ,
        shelfTiers, hasCafeProps,
        drawerW: unitW - 0.11 * S,
        drawerH: drawerBayH - 0.022 * S,
        drawerD: unitD - 0.09 * S,
        drawerStroke: 0.28 * S,
        cabInnerShelfY: legH + cabBayH * 0.50,
        doorW: (unitW - 0.10 * S) * 0.5 - 0.005 * S,
        doorH: cabBayH - 0.012 * S,
        doorThick: 0.024 * S
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_shelf_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matIron = makeMat('mat_shelf_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matCeramic = makeMat('mat_cafe_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.16, metalness: 0.05 });
    const matCeramicAlt = makeMat('mat_cafe_ceramic_alt', 'primary_surface', { color: pal.ceramicAlt, roughness: 0.18, metalness: 0.05 });
    const matKraft = makeMat('mat_cafe_kraft', 'secondary_trim', { color: pal.kraft, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matCork = makeMat('mat_cafe_cork', 'secondary_trim', { color: '#B5895A', roughness: 0.86, metalness: 0.01, microKind: 'cork' });
    const matCoffee = makeMat('mat_cafe_coffee', 'organic_skin', { color: pal.coffee, roughness: 0.58, metalness: 0.02 });
    const matSyrup = makeMat('mat_cafe_syrup', 'primary_surface', { color: pal.syrup, roughness: 0.14, metalness: 0.08 });
    const matLeaf = makeMat('mat_cafe_leaf', 'organic_skin', { color: pal.leaf, roughness: 0.64, metalness: 0.02 });
    const matChalk = makeMat('mat_cafe_chalkboard', 'stone_mineral', { color: pal.chalk, roughness: 0.88, metalness: 0.02 });
    const matGlass = makeMat('mat_cafe_glass', 'glass_clear', {
        color: '#DDF3FC', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_shelf_led', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    const menuDecalMat = makeCanvasDecal('mat_cafe_menu_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.chalk;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8D8B8';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = 'rgba(212,162,76,0.65)';
        ctx.lineWidth = 2;
        ctx.strokeRect(24, 24, w - 48, h - 48);

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 44px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROASTERY & BREW', w * 0.5, h * 0.36, w - 90);

        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(w * 0.24, h * 0.54, w * 0.52, 3);

        ctx.fillStyle = '#E6D6BC';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('ESPRESSO  ·  POUR OVER  ·  MATCHA', w * 0.5, h * 0.72, w - 90);
    }, {
        width: 512, height: 192, roughness: 0.84, metalness: 0.02, transparent: false
    });

    const bagLabelMat = makeCanvasDecal('mat_bean_bag_label', (ctx, w, h) => {
        ctx.fillStyle = '#FFF7EA';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#6E4726';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SINGLE', w * 0.5, h * 0.34, w - 40);
        ctx.fillText('ORIGIN', w * 0.5, h * 0.56, w - 40);
        ctx.fillStyle = '#C96A4B';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('DARK ROAST', w * 0.5, h * 0.78, w - 40);
    }, {
        width: 256, height: 256, roughness: 0.82, metalness: 0.02, transparent: false
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.roasted_walnut;
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_wood_dark) matByName.mat_shelf_wood_dark.color.set(p.woodDark);
        if (matByName.mat_shelf_iron) matByName.mat_shelf_iron.color.set(p.iron);
        if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.brass);
        if (matByName.mat_cafe_ceramic) matByName.mat_cafe_ceramic.color.set(p.ceramic);
        if (matByName.mat_cafe_ceramic_alt) matByName.mat_cafe_ceramic_alt.color.set(p.ceramicAlt);
        if (matByName.mat_cafe_kraft) matByName.mat_cafe_kraft.color.set(p.kraft);
        if (matByName.mat_cafe_syrup) matByName.mat_cafe_syrup.color.set(p.syrup);
        if (matByName.mat_shelf_led) {
            matByName.mat_shelf_led.color.set(p.glow);
            setDayEmissive(matByName.mat_shelf_led, p.glow, 0.18);
            setNightEmissive(matByName.mat_shelf_led, p.glow, 1.55);
        }
    });

    // ---- 1. LOWER CABINET BASE, LEGS & RECESSED CAVITIES ----
    const baseGroup = makeGroup('cabinet_base_group');
    animGroup.add(baseGroup);

    const legGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.020 * S, 0.042 * S], [0.030 * S, L.legH + 0.014 * S], [0, L.legH + 0.014 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.0185 * S, 0], [0.0225 * S, 0.048 * S], [0, 0.048 * S]
    ], 10);

    const legX = L.unitW * 0.5 - 0.075 * S;
    const legZ = L.unitD * 0.5 - 0.075 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`cabinet_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(sx * legX, 0, sz * legZ);
            const fer = makeMesh(`cabinet_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * legX, 0, sz * legZ);
            baseGroup.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const plinthFrame = markNamedPart(makeMesh(
        'cabinet_plinth_frame',
        makeRoundedBox(L.unitW - 0.02 * S, 0.042 * S, L.unitD - 0.02 * S, 0.010 * S, 2, sm),
        matIron
    ));
    plinthFrame.position.set(0, L.legH + 0.018 * S, 0);
    baseGroup.add(plinthFrame);

    // Lower double-door recessed cabinet bay (true +Z hollow cavity)
    const cabBayCenterY = L.legH + 0.030 * S + L.cabBayH * 0.5;
    const cabCarcass = markNamedPart(makeMesh(
        'cabinet_lower_cavity',
        makeRecessedPanel(L.unitW, L.cabBayH + 0.02 * S, L.unitD, 0.048 * S, L.unitD - 0.065 * S, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    cabCarcass.position.set(0, cabBayCenterY, 0);
    baseGroup.add(cabCarcass);

    const innerShelf = makeMesh(
        'cabinet_interior_shelf',
        makeRoundedBox(L.unitW - 0.11 * S, 0.020 * S, L.unitD - 0.10 * S, 0.005 * S, 1, 2.5),
        matWoodDark
    );
    innerShelf.position.set(0, L.cabInnerShelfY, -0.015 * S);
    baseGroup.add(innerShelf);

    // Upper drawer recessed housing bay (true +Z cavity)
    const drawerCenterY = L.counterTopY - L.counterThick - L.drawerBayH * 0.5 + 0.004 * S;
    const drawerHousing = markNamedPart(makeMesh(
        'cabinet_drawer_housing',
        makeRecessedPanel(L.unitW, L.drawerBayH + 0.012 * S, L.unitD, 0.046 * S, L.unitD - 0.065 * S, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    drawerHousing.position.set(0, drawerCenterY, 0);
    baseGroup.add(drawerHousing);

    // Rear lower wainscoting panel + cable grommet bar for BACK 3/4 detail
    const rearLowerPanel = makeMesh(
        'cabinet_rear_wainscot',
        makeRecessedPanel(L.unitW - 0.09 * S, L.carcassH - 0.08 * S, 0.028 * S, 0.036 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matWoodDark
    );
    rearLowerPanel.position.set(0, L.legH + L.carcassH * 0.5, -L.unitD * 0.5 - 0.008 * S);
    const rearCableBar = makeMesh(
        'cabinet_rear_cable_bar',
        makeRoundedBox(L.unitW * 0.56, 0.038 * S, 0.032 * S, 0.008 * S, 1, 2.5),
        matIron
    );
    rearCableBar.position.set(0, L.legH + 0.12 * S, -L.unitD * 0.5 - 0.022 * S);
    baseGroup.add(rearLowerPanel, rearCableBar);

    // Thick rounded countertop slab
    const counterSlab = markNamedPart(makeMesh(
        'cafe_countertop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.unitW + 0.044 * S, L.counterThick, L.unitD + 0.032 * S, 0.014 * S, 2, sm)),
        matWoodDark
    ));
    counterSlab.position.set(0, L.counterTopY - L.counterThick * 0.5, 0.006 * S);
    baseGroup.add(counterSlab);

    // ---- 2. ARTICULATED SLIDING BARISTA DRAWER (prismatic_slide) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_supply_pivot', animGroup,
        [0, drawerCenterY, L.unitD * 0.5 - 0.02 * S],
        { role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'cafe_drawer_tray',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerDivider = makeMesh(
        'cafe_drawer_divider',
        makeRoundedBox(0.014 * S, L.drawerH * 0.62, L.drawerD - 0.05 * S, 0.003 * S, 1, 2.4),
        matWood
    );
    drawerDivider.position.set(0, -L.drawerH * 0.08, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'cafe_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.008 * S, 2, sm)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.012 * S);

    const drawerPull = makeMesh(
        'cafe_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, 0, 0.032 * S);
    drawerOff.add(drawerBox, drawerDivider, drawerFront, drawerPull);

    // ---- 3. ARTICULATED HINGED DOUBLE CABINET DOORS ----
    const hingeX = L.unitW * 0.5 - 0.048 * S;
    const doorZ = L.unitD * 0.5 + 0.008 * S;
    const doorOpenRad = openAmount * 1.48;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const doorPivot = markNamedPart(mountPivotAtLocal(
            `door_${side}_pivot`, animGroup,
            [sgn * hingeX, cabBayCenterY, doorZ],
            {
                role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
                limitsDeg: side === 'l' ? { y: [0, 105] } : { y: [-105, 0] },
                defaultOpenRatio: openAmount
            }
        ));
        const doorOff = makeOffsetGroup(doorPivot, `door_${side}_offset`, {
            rot: [0, sgn * doorOpenRad, 0]
        });

        const doorPanel = markNamedPart(makeMesh(
            `cabinet_door_${side}`,
            makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.036 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' }),
            matWood
        ));
        doorPanel.position.set(-sgn * (L.doorW * 0.5), 0, L.doorThick * 0.5);

        const handleBar = makeMesh(
            `cabinet_door_handle_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.11 * S, 0.026 * S, 0.006 * S, 1, 2.5)),
            matBrass
        );
        handleBar.position.set(-sgn * (L.doorW - 0.042 * S), L.doorH * 0.14, L.doorThick + 0.014 * S);

        for (const hy of [-L.doorH * 0.30, L.doorH * 0.30]) {
            const hingePin = makeMesh(
                `cabinet_hinge_${side}_${hy > 0 ? 'top' : 'bot'}`,
                new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.042 * S, 8),
                matBrass
            );
            hingePin.position.set(0, hy, 0.008 * S);
            doorOff.add(hingePin);
        }
        doorOff.add(doorPanel, handleBar);
    }

    // ---- 4. UPPER OPEN CAFE HUTCH, DYNAMIC SHELF TIERS & SIGNBOARD ----
    const hutchGroup = makeGroup('hutch_upper_group');
    animGroup.add(hutchGroup);

    const postX = L.unitW * 0.5 - L.postW * 0.5 - 0.012 * S;
    const postFrontZ = L.shelfCenterZ + L.shelfD * 0.5 - L.postW * 0.5;
    const postBackZ = L.shelfCenterZ - L.shelfD * 0.5 + L.postW * 0.5;

    for (const sx of [-1, 1]) {
        for (const szTag of ['f', 'b']) {
            const pz = szTag === 'f' ? postFrontZ : postBackZ;
            const post = markNamedPart(makeMesh(
                `hutch_post_${sx > 0 ? 'l' : 'r'}_${szTag}`,
                makeRoundedBox(L.postW, L.hutchH + 0.025 * S, L.postW, 0.008 * S, 2, 2.5),
                matIron
            ));
            post.position.set(sx * postX, L.counterTopY + L.hutchH * 0.5 - 0.012 * S, pz);
            hutchGroup.add(post);
        }
        // Side cross-brace bars connecting front & back posts
        makeStrutBetween(
            `hutch_side_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * postX, L.counterTopY + 0.12 * S, postBackZ],
            [sx * postX, L.topCrownY - 0.14 * S, postFrontZ],
            0.008 * S, matIron, { parent: hutchGroup, embed: 0.012 * S }
        );
    }

    // Rear slatted/framed backboard (detailed on both +Z and -Z)
    const backPanelW = L.unitW - L.postW * 2 - 0.036 * S;
    const backPanelH = L.hutchH - 0.06 * S;
    const backPanel = markNamedPart(makeMesh(
        'hutch_backboard',
        makeRecessedPanel(backPanelW, backPanelH, 0.024 * S, 0.032 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }),
        matWood
    ));
    backPanel.position.set(0, L.counterTopY + backPanelH * 0.5 + 0.01 * S, postBackZ - 0.002 * S);
    hutchGroup.add(backPanel);

    // Rear X-brace iron struts behind backboard for rich BACK 3/4 silhouette
    makeStrutBetween(
        'hutch_rear_xbrace_a',
        [-postX, L.counterTopY + 0.08 * S, postBackZ - 0.018 * S],
        [postX, L.topCrownY - 0.10 * S, postBackZ - 0.018 * S],
        0.009 * S, matIron, { parent: hutchGroup, embed: 0.010 * S }
    );
    makeStrutBetween(
        'hutch_rear_xbrace_b',
        [postX, L.counterTopY + 0.08 * S, postBackZ - 0.018 * S],
        [-postX, L.topCrownY - 0.10 * S, postBackZ - 0.018 * S],
        0.009 * S, matIron, { parent: hutchGroup, embed: 0.010 * S }
    );

    // Dynamic shelf tiers (2..4) with brass gallery rails & under-shelf LED strips
    const shelfPlankW = L.unitW - L.postW * 2 - 0.016 * S;
    const shelfThick = 0.030 * S;
    const shelfTopYs = [];

    for (let i = 0; i < L.shelfTiers; i++) {
        const sy = L.counterTopY + (i + 1) * L.tierH;
        shelfTopYs.push(sy + shelfThick * 0.5);

        const plank = markNamedPart(makeMesh(
            `shelf_plank_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(shelfPlankW, shelfThick, L.shelfD - 0.012 * S, 0.008 * S, 2, sm)),
            matWood
        ));
        plank.position.set(0, sy, L.shelfCenterZ);
        hutchGroup.add(plank);

        // Front brass safety gallery rail
        const railY = sy + shelfThick * 0.5 + 0.028 * S;
        const railZ = L.shelfCenterZ + L.shelfD * 0.5 - 0.022 * S;
        makeStrutBetween(
            `shelf_rail_${i + 1}`,
            [-shelfPlankW * 0.48, railY, railZ],
            [shelfPlankW * 0.48, railY, railZ],
            0.0055 * S, matBrass, { parent: hutchGroup, embed: 0.006 * S }
        );
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `shelf_rail_post_${i + 1}_${sx > 0 ? 'l' : 'r'}`,
                [sx * shelfPlankW * 0.46, sy + shelfThick * 0.4, railZ],
                [sx * shelfPlankW * 0.46, railY, railZ],
                0.005 * S, matBrass, { parent: hutchGroup, embed: 0.006 * S }
            );
        }

        // Localized warm LED light strip tucked under shelf lip
        const ledBar = makeMesh(
            `shelf_led_strip_${i + 1}`,
            makeRoundedBox(shelfPlankW * 0.72, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4),
            matGlow, false
        );
        ledBar.position.set(0, sy - shelfThick * 0.5 - 0.004 * S, L.shelfCenterZ + L.shelfD * 0.28);
        hutchGroup.add(ledBar);

        addSocket(`shelf_slot_${i + 1}`, animGroup, [0, sy + shelfThick * 0.5, L.shelfCenterZ], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    // Top crown beam & Cafe Chalkboard Menu Header
    const crownCap = markNamedPart(makeMesh(
        'hutch_crown_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.unitW + 0.024 * S, 0.036 * S, L.shelfD + 0.036 * S, 0.010 * S, 2, sm)),
        matWoodDark
    ));
    crownCap.position.set(0, L.topCrownY - 0.018 * S, L.shelfCenterZ + 0.006 * S);
    hutchGroup.add(crownCap);

    const fasciaW = L.unitW - 0.04 * S;
    const fasciaH = 0.145 * S;
    const crownFascia = markNamedPart(makeMesh(
        'hutch_menu_fascia',
        makeRoundedBox(fasciaW, fasciaH, 0.032 * S, 0.008 * S, 2, sm),
        matIron
    ));
    crownFascia.position.set(0, L.topCrownY - 0.036 * S - fasciaH * 0.5, postFrontZ + 0.012 * S);
    hutchGroup.add(crownFascia);

    const signPlaqueW = fasciaW - 0.05 * S;
    const signPlaqueH = fasciaH - 0.026 * S;
    const signFrame = makeMesh(
        'hutch_menu_plaque',
        makeRoundedBox(signPlaqueW, signPlaqueH, 0.014 * S, 0.004 * S, 1, 2.5),
        matChalk
    );
    mountOnBounds(signFrame, crownFascia, '+z', 0.002 * S, [0, 0, 0], hutchGroup);
    mountSurfaceDecal('hutch_menu_decal', signFrame, menuDecalMat, [signPlaqueW * 0.94, signPlaqueH * 0.90], {
        face: '+z', surfaceOffset: 0.0045
    });

    // ---- 5. CURATED CAFE PROPS (COUNTERTOP & SHELVES) ----
    if (L.hasCafeProps) {
        const propsGroup = makeGroup('cafe_props_group');
        animGroup.add(propsGroup);

        // Countertop French Press Carafe (left side)
        const fpX = -L.unitW * 0.30;
        const fpZ = 0.04 * S;
        const rPress = 0.052 * S;
        const pressGlassGeo = makeLatheProfile([
            [0, 0], [rPress, 0], [rPress * 1.02, 0.16 * S], [rPress * 0.96, 0.175 * S], [0, 0.175 * S]
        ], 14);
        const pressCoffeeGeo = makeLatheProfile([
            [0, 0.012 * S], [rPress * 0.86, 0.012 * S], [rPress * 0.86, 0.115 * S], [0, 0.115 * S]
        ], 12);
        const pressLidGeo = makeLatheProfile([
            [0, 0.172 * S], [rPress * 1.06, 0.172 * S], [rPress * 0.94, 0.196 * S], [0.014 * S, 0.212 * S], [0.018 * S, 0.228 * S], [0, 0.232 * S]
        ], 12);

        const pressGlass = makeMesh('cafe_french_press_glass', pressGlassGeo, matGlass, false);
        pressGlass.position.set(fpX, L.counterTopY - 0.002 * S, fpZ);
        const pressCoffee = makeMesh('cafe_french_press_coffee', pressCoffeeGeo, matCoffee);
        pressCoffee.position.set(fpX, L.counterTopY - 0.002 * S, fpZ);
        const pressLid = makeMesh('cafe_french_press_lid', pressLidGeo, matBrass);
        pressLid.position.set(fpX, L.counterTopY - 0.002 * S, fpZ);
        const pressHandle = makeMesh('cafe_french_press_handle', makeRoundedBox(0.016 * S, 0.095 * S, 0.036 * S, 0.006 * S, 1, 2.4), matIron);
        pressHandle.position.set(fpX - rPress - 0.014 * S, L.counterTopY + 0.09 * S, fpZ);
        propsGroup.add(pressCoffee, pressGlass, pressLid, pressHandle);
        pressGlassGeo.dispose();
        pressCoffeeGeo.dispose();
        pressLidGeo.dispose();

        // Countertop Ceramic Mug Stack (right side)
        const rMug = 0.040 * S;
        const mugGeo = makeLatheProfile([
            [0, 0], [rMug * 0.86, 0], [rMug, 0.025 * S], [rMug * 1.02, 0.082 * S], [rMug * 0.88, 0.082 * S], [rMug * 0.84, 0.015 * S], [0, 0.015 * S]
        ], 12);
        const mugPositions = [
            [L.unitW * 0.24, L.counterTopY, 0.05 * S, matCeramic, 0.15],
            [L.unitW * 0.34, L.counterTopY, 0.02 * S, matCeramicAlt, -0.42],
            [L.unitW * 0.29, L.counterTopY + 0.078 * S, 0.035 * S, matCeramic, 0.85]
        ];
        mugPositions.forEach(([mx, my, mz, mMat, yaw], idx) => {
            const mug = makeMesh(`cafe_mug_${idx + 1}`, mugGeo, mMat);
            mug.position.set(mx, my - 0.002 * S, mz);
            mug.rotation.y = yaw;
            propsGroup.add(mug);
        });
        mugGeo.dispose();

        // Countertop wooden serving tray (center)
        const tray = makeMesh(
            'cafe_serving_tray',
            makeRecessedPanel(0.24 * S, 0.024 * S, 0.18 * S, 0.016 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' }),
            matWood
        );
        tray.position.set(-0.02 * S, L.counterTopY + 0.010 * S, 0.05 * S);
        tray.rotation.y = (rand() - 0.5) * 0.08;
        propsGroup.add(tray);

        // Reusable geometries for shelf merchandise
        const bagGeo = makeRoundedBox(0.115 * S, 0.185 * S, 0.074 * S, 0.014 * S, 2, 2.4, 0.82);
        const rJar = 0.048 * S;
        const jarGlassGeo = makeLatheProfile([
            [0, 0], [rJar, 0], [rJar * 1.03, 0.135 * S], [rJar * 0.84, 0.155 * S], [0, 0.155 * S]
        ], 12);
        const jarBeansGeo = makeLatheProfile([
            [0, 0.010 * S], [rJar * 0.86, 0.010 * S], [rJar * 0.86, 0.105 * S], [0, 0.105 * S]
        ], 10);
        const corkLidGeo = makeLatheProfile([
            [0, 0.148 * S], [rJar * 0.88, 0.148 * S], [rJar * 0.94, 0.174 * S], [0, 0.174 * S]
        ], 10);

        const rBottle = 0.032 * S;
        const bottleGlassGeo = makeLatheProfile([
            [0, 0], [rBottle, 0], [rBottle, 0.135 * S], [rBottle * 0.42, 0.175 * S], [rBottle * 0.42, 0.215 * S], [0, 0.215 * S]
        ], 12);
        const bottleCoreGeo = makeLatheProfile([
            [0, 0.010 * S], [rBottle * 0.84, 0.010 * S], [rBottle * 0.84, 0.125 * S], [0, 0.125 * S]
        ], 10);

        shelfTopYs.forEach((topY, tierIdx) => {
            const spanHalf = shelfPlankW * 0.36;
            const zMid = L.shelfCenterZ + 0.01 * S;

            if (tierIdx % 2 === 0) {
                // Craft coffee roast bags on left & center-left
                for (let b = 0; b < 2; b++) {
                    const bx = -spanHalf + b * 0.145 * S;
                    const bag = makeMesh(`shelf_${tierIdx + 1}_bean_bag_${b + 1}`, bagGeo, matKraft);
                    bag.position.set(bx, topY + 0.090 * S, zMid);
                    bag.rotation.y = (b === 0 ? 0.07 : -0.06);
                    propsGroup.add(bag);
                    mountSurfaceDecal(`bean_label_${tierIdx + 1}_${b + 1}`, bag, bagLabelMat, [0.076 * S, 0.088 * S], {
                        face: '+z', surfaceOffset: 0.0045
                    });
                }
                // Glass coffee canisters on right
                for (let j = 0; j < 2; j++) {
                    const jx = spanHalf * 0.35 + j * 0.125 * S;
                    const jBeans = makeMesh(`shelf_${tierIdx + 1}_jar_beans_${j + 1}`, jarBeansGeo, matCoffee);
                    jBeans.position.set(jx, topY - 0.002 * S, zMid);
                    const jGlass = makeMesh(`shelf_${tierIdx + 1}_jar_glass_${j + 1}`, jarGlassGeo, matGlass, false);
                    jGlass.position.set(jx, topY - 0.002 * S, zMid);
                    const jCork = makeMesh(`shelf_${tierIdx + 1}_jar_cork_${j + 1}`, corkLidGeo, matCork);
                    jCork.position.set(jx, topY - 0.002 * S, zMid);
                    propsGroup.add(jBeans, jGlass, jCork);
                }
            } else {
                // Flavor syrup bottles on left
                for (let s = 0; s < 3; s++) {
                    const sx = -spanHalf + s * 0.088 * S;
                    const bCore = makeMesh(`shelf_${tierIdx + 1}_syrup_core_${s + 1}`, bottleCoreGeo, s === 1 ? matCoffee : matSyrup);
                    bCore.position.set(sx, topY - 0.002 * S, zMid);
                    const bGlass = makeMesh(`shelf_${tierIdx + 1}_syrup_glass_${s + 1}`, bottleGlassGeo, matGlass, false);
                    bGlass.position.set(sx, topY - 0.002 * S, zMid);
                    const pumpCap = makeMesh(`shelf_${tierIdx + 1}_syrup_pump_${s + 1}`, makeRoundedBox(0.018 * S, 0.024 * S, 0.042 * S, 0.004 * S, 1, 2.4), matBrass);
                    pumpCap.position.set(sx, topY + 0.222 * S, zMid + 0.010 * S);
                    propsGroup.add(bCore, bGlass, pumpCap);
                }
                // Ceramic storage canister + asymmetric potted herb on right
                const canGeo = makeLatheProfile([
                    [0, 0], [0.056 * S, 0], [0.058 * S, 0.145 * S], [0.048 * S, 0.155 * S], [0, 0.155 * S]
                ], 12);
                const canister = makeMesh(`shelf_${tierIdx + 1}_ceramic_canister`, canGeo, matCeramicAlt);
                canister.position.set(spanHalf * 0.22, topY - 0.002 * S, zMid);
                propsGroup.add(canister);
                canGeo.dispose();

                const potGeo = makeLatheProfile([
                    [0, 0], [0.042 * S, 0], [0.056 * S, 0.095 * S], [0.060 * S, 0.105 * S], [0, 0.105 * S]
                ], 12);
                const potX = spanHalf * 0.88;
                const pot = makeMesh(`shelf_${tierIdx + 1}_herb_pot`, potGeo, matCeramic);
                pot.position.set(potX, topY - 0.002 * S, zMid);
                const foliage = makeMesh(`shelf_${tierIdx + 1}_herb_foliage`, makeSmoothBlob(0.058 * S, { scaleX: 1.15, scaleY: 0.92, scaleZ: 1.05, amp: 0.16, seed: 17 + tierIdx }), matLeaf);
                foliage.position.set(potX, topY + 0.132 * S, zMid);
                propsGroup.add(pot, foliage);
                potGeo.dispose();
            }
        });

        bagGeo.dispose();
        jarGlassGeo.dispose();
        jarBeansGeo.dispose();
        corkLidGeo.dispose();
        bottleGlassGeo.dispose();
        bottleCoreGeo.dispose();
    }

    // ---- 6. STANDARD SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('tabletop_center', animGroup, [0, L.counterTopY, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.cabInnerShelfY + 0.012 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.topCrownY, L.shelfCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_cafe_cabinet_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(hutchGroup, { name: 'col_cafe_hutch_upper', type: 'box', parentNode: animGroup, layer: 'prop' });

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