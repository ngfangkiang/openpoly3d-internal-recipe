// Asset: bakery_bread_rack | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Ergonomic retail bakery display rack with angled slatted shelves, artisan loaves, hinged pastry guard, and sliding storage drawer.

export const meta = {
    id: 'bakery_bread_rack',
    name: 'Artisan Bakery Bread Rack',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['retail_display', 'openable_drawer', 'hinged_guard', 'surface_placement'],
    sceneTags: ['bakery', 'bread_rack', 'display_shelf', 'retail_shop', 'furniture', 'wood', 'pastry', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'artisan_oak', options: ['artisan_oak', 'parisian_cream', 'bistro_espresso'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.45, step: 0.05 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Oak Bakery', values: { colorway: 'artisan_oak', accentColor: '', widthSpan: 1.20, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pastry Stand', values: { colorway: 'parisian_cream', accentColor: '', widthSpan: 0.95, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Bistro Rack', values: { colorway: 'bistro_espresso', accentColor: '', widthSpan: 1.45, shelfTiers: 4, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Warm Display', values: { colorway: 'artisan_oak', accentColor: '#FF9E2C', widthSpan: 1.20, shelfTiers: 3, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Low Boulangerie', values: { colorway: 'parisian_cream', accentColor: '#FFB84D', widthSpan: 1.35, shelfTiers: 2, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bakery_pastry_counter', 'artisan_bread_oven', 'cafe_espresso_bar', 'vintage_cash_register'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['artisan_oak', 'parisian_cream', 'bistro_espresso'], 'artisan_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.95, 1.45, 1.20);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        artisan_oak: { wood: '#9C6B3F', trim: '#6E4726', iron: '#353B44', brass: '#D4A24C', linen: '#F5ECD8', chalk: '#262C33', glow: '#FF9E2C' },
        parisian_cream: { wood: '#E6D8C3', trim: '#B38B5D', iron: '#4B525E', brass: '#D9AE5B', linen: '#FFF6E8', chalk: '#283630', glow: '#FFB84D' },
        bistro_espresso: { wood: '#5A3A24', trim: '#3B2517', iron: '#272B33', brass: '#C9963E', linen: '#EDE0C8', chalk: '#1F2329', glow: '#FF8C32' }
    };
    const pal = PALETTES[colorway] || PALETTES.artisan_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierStepY = 0.30 * S;
    const baseLegH = 0.14 * S;
    const baseCabH = 0.40 * S;
    const counterThick = 0.048 * S;
    const counterTopY = baseLegH + baseCabH + counterThick;
    const upperStartY = counterTopY + 0.18 * S;
    const rackTopY = upperStartY + shelfTiers * tierStepY + 0.12 * S;
    const canopyH = 0.22 * S;

    const L = strictLayout({
        S,
        shelfTiers,
        rackW: widthSpan * S,
        rackD: 0.56 * S,
        baseLegH,
        baseCabH,
        counterThick,
        counterTopY,
        drawerW: (widthSpan - 0.18) * S,
        drawerH: 0.26 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.28 * S,
        postW: 0.036 * S,
        postInsetX: 0.045 * S,
        tierStepY,
        upperStartY,
        rackTopY,
        canopyH,
        canopyTopY: rackTopY + canopyH,
        signW: Math.min(widthSpan * 0.72, 0.86) * S,
        signH: 0.15 * S,
        shelfD: 0.40 * S,
        shelfTiltX: 0.13
    });

    const smooth = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.45);
    const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matTrim = makeMat('mat_rack_trim', 'secondary_trim', { color: pal.trim, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matIron = makeMat('mat_rack_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle' });
    const matBrass = makeMat('mat_rack_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matWicker = makeMat('mat_rack_wicker', 'wood_natural', { color: '#C69758', roughness: 0.86, metalness: 0.0, microKind: 'woven_basket' });
    const matCrust = makeMat('mat_bread_crust', 'primary_surface', { color: '#C9823A', roughness: 0.78, metalness: 0.0, microKind: 'cork' });
    const matPastry = makeMat('mat_pastry_glaze', 'primary_surface', { color: '#DF9B47', roughness: 0.42, metalness: 0.02 });
    const matFlour = makeMat('mat_bread_flour', 'cloth_accent', { color: '#F6EBD4', roughness: 0.90, metalness: 0.0 });
    const matLinen = makeMat('mat_linen_cloth', 'cloth_accent', { color: pal.linen, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matChalk = makeMat('mat_sign_chalk', 'secondary_trim', { color: pal.chalk, roughness: 0.84, metalness: 0.02 });
    const matGlass = makeMat('mat_pastry_glass', 'glass_clear', {
        color: '#DDF3FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_bakery_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_bakery_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#232A2F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8C67D';
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = 'rgba(232, 198, 125, 0.45)';
        ctx.lineWidth = 2;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#FFF7E6';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.fillText('BOULANGERIE', w * 0.5, h * 0.40, w - 72);
        ctx.fillStyle = '#F2C166';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('FRESH ARTISAN BREADS & PASTRIES', w * 0.5, h * 0.72, w - 76);
        for (const sgn of [-1, 1]) {
            const cx = w * 0.5 + sgn * 195;
            ctx.fillStyle = '#F2C166';
            for (let k = 0; k < 3; k++) {
                ctx.beginPath();
                ctx.ellipse(cx + sgn * k * 8, h * 0.40 - 12 + k * 10, 7, 3.5, sgn * 0.5, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }, { width: 512, height: 192, roughness: 0.80, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
        if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
        if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
        if (matByName.mat_linen_cloth) matByName.mat_linen_cloth.color.set(p.linen);
        if (matByName.mat_sign_chalk) matByName.mat_sign_chalk.color.set(p.chalk);
        if (matByName.mat_bakery_glow) {
            matByName.mat_bakery_glow.color.set(g);
            setDayEmissive(matByName.mat_bakery_glow, g, 0.20);
            setNightEmissive(matByName.mat_bakery_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('rack_base_assembly');
    const upperGroup = makeGroup('rack_upper_assembly');
    animGroup.add(baseGroup, upperGroup);

    // 1. Turned Legs & Brass Ferrules (embedded 0.02*S into base cabinet)
    const legGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.045 * S],
        [0.036 * S, 0.10 * S], [0.032 * S, L.baseLegH + 0.02 * S], [0, L.baseLegH + 0.02 * S]
    ], lodSeg(10, 8));
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.048 * S], [0, 0.048 * S]
    ], lodSeg(10, 8));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.rackW * 0.5 - 0.075 * S);
            const lz = sz * (L.rackD * 0.5 - 0.075 * S);
            const leg = markNamedPart(makeMesh(`rack_leg_${tag}`, legGeo, matTrim));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`rack_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            baseGroup.add(leg, fer);
        }
        makeStrutBetween(`base_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.rackW * 0.5 - 0.075 * S), 0.065 * S, -L.rackD * 0.5 + 0.075 * S],
            [sx * (L.rackW * 0.5 - 0.075 * S), 0.065 * S, L.rackD * 0.5 - 0.075 * S],
            0.012 * S, matIron, { parent: baseGroup, embed: 0.012 * S });
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Lower Storage Cabinet Body (Recessed Front Bay + Detailed Louvered Rear Panel)
    const cabCenterY = L.baseLegH + L.baseCabH * 0.5;
    const cabShell = markNamedPart(makeMesh('rack_base_cabinet',
        makeRecessedPanel(L.rackW - 0.02 * S, L.baseCabH, L.rackD - 0.02 * S, 0.075 * S, L.rackD - 0.10 * S, 0.012 * S, { upAxis: '+z' }),
        matWood));
    cabShell.position.set(0, cabCenterY, 0);
    baseGroup.add(cabShell);

    for (const sx of [-1, 1]) {
        const sidePanel = makeMesh(`cab_side_wainscot_${sx > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.022 * S, L.baseCabH - 0.08 * S, L.rackD - 0.12 * S, 0.032 * S, 0.012 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matTrim);
        sidePanel.position.set(sx * (L.rackW * 0.5 - 0.006 * S), cabCenterY, 0);
        baseGroup.add(sidePanel);
    }

    const rearPanel = markNamedPart(makeMesh('cab_rear_service_panel',
        makeRecessedPanel(L.rackW - 0.14 * S, L.baseCabH - 0.08 * S, 0.026 * S, 0.035 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matTrim));
    rearPanel.position.set(0, cabCenterY, -L.rackD * 0.5 + 0.004 * S);
    baseGroup.add(rearPanel);
    for (let k = 0; k < 4; k++) {
        const slat = makeMesh(`cab_rear_louver_${k}`, makeRoundedBox(L.rackW - 0.24 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5), matWood);
        slat.position.set(0, cabCenterY - 0.08 * S + k * 0.052 * S, -L.rackD * 0.5 - 0.004 * S);
        slat.rotation.x = 0.22;
        baseGroup.add(slat);
    }

    // 3. Sliding Lower Bakery Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_storage_pivot', animGroup, [0, cabCenterY, L.rackD * 0.5 - 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('rack_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matWicker));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('rack_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.022 * S, 0.028 * S, 0.009 * S, 2, smooth)),
        matTrim);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh('rack_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.026 * S, 0.026 * S, 0.008 * S, 1, 2.5)),
        matBrass);
    drawerPull.position.set(0, 0.02 * S, 0.028 * S);
    const drawerLinen = makeMesh('drawer_folded_linen',
        makeRoundedBox(L.drawerW * 0.42, 0.055 * S, L.drawerD * 0.62, 0.014 * S, 1, 2.2),
        matLinen);
    drawerLinen.position.set(-L.drawerW * 0.22, -L.drawerH * 0.16, -L.drawerD * 0.5);
    const drawerSpareLoaf = makeMesh('drawer_spare_loaf',
        makeRoundedBox(L.drawerW * 0.36, 0.085 * S, 0.16 * S, 0.036 * S, 2, 2.2),
        matCrust);
    drawerSpareLoaf.position.set(L.drawerW * 0.20, -L.drawerH * 0.10, -L.drawerD * 0.48);
    drawerSpareLoaf.rotation.y = 0.18;
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerLinen, drawerSpareLoaf);

    // 4. Butcher-Block Countertop Deck
    const counterMesh = markNamedPart(makeMesh('rack_countertop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.04 * S, L.counterThick, L.rackD + 0.04 * S, 0.016 * S, 2, smooth)),
        matWood));
    counterMesh.position.set(0, L.counterTopY - L.counterThick * 0.5, 0);
    baseGroup.add(counterMesh);

    // 5. Upper Wrought-Iron Frame Uprights, Side Braces & Slatted Backboard
    const postH = L.rackTopY - L.counterTopY + 0.045 * S;
    const postCenterY = L.counterTopY + postH * 0.5 - 0.02 * S;
    const postX = L.rackW * 0.5 - L.postInsetX;
    const postFrontZ = L.rackD * 0.5 - 0.08 * S;
    const postRearZ = -L.rackD * 0.5 + 0.055 * S;

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * postX;
        const postF = markNamedPart(makeMesh(`rack_post_front_${tag}`,
            makeRoundedBox(L.postW, postH, L.postW, 0.008 * S, 1, 2.5), matIron));
        postF.position.set(px, postCenterY, postFrontZ);
        const postB = markNamedPart(makeMesh(`rack_post_rear_${tag}`,
            makeRoundedBox(L.postW, postH, L.postW, 0.008 * S, 1, 2.5), matIron));
        postB.position.set(px, postCenterY, postRearZ);
        const collarF = makeMesh(`post_collar_f_${tag}`, makeRoundedBox(L.postW + 0.012 * S, 0.026 * S, L.postW + 0.012 * S, 0.006 * S, 1, 2.5), matBrass);
        collarF.position.set(px, L.counterTopY + 0.012 * S, postFrontZ);
        const collarB = makeMesh(`post_collar_b_${tag}`, makeRoundedBox(L.postW + 0.012 * S, 0.026 * S, L.postW + 0.012 * S, 0.006 * S, 1, 2.5), matBrass);
        collarB.position.set(px, L.counterTopY + 0.012 * S, postRearZ);
        upperGroup.add(postF, postB, collarF, collarB);

        makeStrutBetween(`side_brace_diag_a_${tag}`, [px, L.counterTopY + 0.08 * S, postRearZ], [px, L.rackTopY - 0.08 * S, postFrontZ], 0.009 * S, matIron, { parent: upperGroup, embed: 0.012 * S });
        makeStrutBetween(`side_brace_diag_b_${tag}`, [px, L.counterTopY + 0.08 * S, postFrontZ], [px, L.rackTopY - 0.08 * S, postRearZ], 0.009 * S, matIron, { parent: upperGroup, embed: 0.012 * S });
    }

    const backBoardH = L.rackTopY - L.counterTopY - 0.02 * S;
    const backBoard = markNamedPart(makeMesh('rack_backboard',
        makeRecessedPanel(L.rackW - 0.11 * S, backBoardH, 0.026 * S, 0.032 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matWood));
    backBoard.position.set(0, L.counterTopY + backBoardH * 0.5, postRearZ - 0.012 * S);
    upperGroup.add(backBoard);

    const rearRailY = L.counterTopY + backBoardH * 0.55;
    makeStrutBetween('rear_brass_hook_bar', [-postX + 0.08 * S, rearRailY, postRearZ - 0.042 * S], [postX - 0.08 * S, rearRailY, postRearZ - 0.042 * S], 0.009 * S, matBrass, { parent: upperGroup, embed: 0.005 * S });
    for (const sx of [-1, 1]) {
        makeStrutBetween(`rear_rail_standoff_${sx > 0 ? 'l' : 'r'}`,
            [sx * (postX - 0.10 * S), rearRailY, postRearZ - 0.016 * S],
            [sx * (postX - 0.10 * S), rearRailY, postRearZ - 0.044 * S],
            0.008 * S, matIron, { parent: upperGroup, embed: 0.008 * S });
    }

    // 6. Angled Slatted Bread Display Shelves & Artisan Baked Goods
    const innerW = L.rackW - L.postInsetX * 2 - L.postW - 0.02 * S;
    const baguetteGeo = makeTaperedTube([[0, 0, -0.16 * S], [0, 0.008 * S, 0], [0, 0, 0.16 * S]], [0.018 * S, 0.032 * S, 0.018 * S], 8, 8);
    const croissantGeo = makeTaperedTube([
        [-0.065 * S, 0, 0.025 * S], [-0.032 * S, 0.014 * S, -0.016 * S],
        [0, 0.020 * S, -0.024 * S], [0.032 * S, 0.014 * S, -0.016 * S], [0.065 * S, 0, 0.025 * S]
    ], [0.010 * S, 0.024 * S, 0.030 * S, 0.024 * S, 0.010 * S], 10, 8);
    const bunGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.048 * S, 0.022 * S], [0.038 * S, 0.046 * S], [0.016 * S, 0.056 * S], [0, 0.058 * S]
    ], lodSeg(10, 8));

    let guardTierY = L.upperStartY + L.tierStepY;
    for (let t = 0; t < L.shelfTiers; t++) {
        const sy = L.upperStartY + t * L.tierStepY;
        const shelfPivotGroup = makeGroup(`shelf_tier_${t + 1}`);
        shelfPivotGroup.position.set(0, sy, 0.01 * S);
        shelfPivotGroup.rotation.x = L.shelfTiltX;
        upperGroup.add(shelfPivotGroup);

        const tray = markNamedPart(makeMesh(`rack_shelf_tray_${t + 1}`,
            makeRecessedPanel(innerW, 0.042 * S, L.shelfD, 0.022 * S, 0.024 * S, 0.006 * S, { upAxis: '+y' }),
            matWood));
        shelfPivotGroup.add(tray);

        const linenPad = makeMesh(`shelf_linen_${t + 1}`,
            makeRoundedBox(innerW - 0.06 * S, 0.008 * S, L.shelfD - 0.06 * S, 0.003 * S, 1, 2.4),
            matLinen);
        linenPad.position.set(0, 0.002 * S, 0);
        shelfPivotGroup.add(linenPad);

        makeStrutBetween(`shelf_brass_rail_${t + 1}`,
            [-innerW * 0.48, 0.046 * S, L.shelfD * 0.5 - 0.012 * S],
            [innerW * 0.48, 0.046 * S, L.shelfD * 0.5 - 0.012 * S],
            0.007 * S, matBrass, { parent: shelfPivotGroup, embed: 0.006 * S });

        const tagCard = makeMesh(`shelf_price_tag_${t + 1}`,
            makeRoundedBox(0.11 * S, 0.038 * S, 0.010 * S, 0.003 * S, 1, 2.5), matChalk);
        tagCard.position.set(-innerW * 0.28 + (t % 2) * innerW * 0.56, 0.012 * S, L.shelfD * 0.5 + 0.006 * S);
        shelfPivotGroup.add(tagCard);

        for (const sx of [-1, 1]) {
            makeStrutBetween(`shelf_bracket_${t + 1}_${sx > 0 ? 'l' : 'r'}`,
                [sx * postX, sy - 0.05 * S, postRearZ],
                [sx * postX, sy - 0.02 * S, postFrontZ],
                0.010 * S, matIron, { parent: upperGroup, embed: 0.012 * S });
        }

        const cols = Math.max(3, Math.round(widthSpan * 3.0));
        const spanW = innerW - 0.14 * S;
        for (let c = 0; c < cols; c++) {
            const u = cols > 1 ? c / (cols - 1) - 0.5 : 0;
            const bx = u * spanW;
            const jitterYaw = (rand() - 0.5) * 0.24;
            if (t === 0) {
                const bouleGeo = makeSmoothBlob(0.082 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: 1.12, scaleY: 0.68, scaleZ: 1.0, seed: 11 + c * 7 });
                const boule = makeMesh(`bread_boule_${c}`, bouleGeo, matCrust);
                boule.position.set(bx, 0.048 * S, (c % 2 === 0 ? -0.02 : 0.03) * S);
                boule.rotation.y = jitterYaw;
                const scoreDust = makeMesh(`bread_flour_top_${c}`, makeRoundedBox(0.075 * S, 0.010 * S, 0.048 * S, 0.004 * S, 1, 2.2), matFlour);
                scoreDust.position.set(bx, 0.098 * S, (c % 2 === 0 ? -0.02 : 0.03) * S);
                scoreDust.rotation.y = jitterYaw + 0.3;
                shelfPivotGroup.add(boule, scoreDust);
                bouleGeo.dispose();
            } else if (t === 1) {
                const croiss = makeMesh(`pastry_croissant_${c}`, croissantGeo, matPastry);
                croiss.position.set(bx, 0.024 * S, 0.04 * S);
                croiss.rotation.y = jitterYaw;
                const bun = makeMesh(`pastry_bun_${c}`, bunGeo, matPastry);
                bun.position.set(bx * 0.92, 0.004 * S, -0.08 * S);
                const glaze = makeMesh(`pastry_glaze_${c}`, makeRoundedBox(0.045 * S, 0.010 * S, 0.045 * S, 0.005 * S, 1, 2.3), matFlour);
                glaze.position.set(bx * 0.92, 0.060 * S, -0.08 * S);
                shelfPivotGroup.add(croiss, bun, glaze);
            } else if (t === 2) {
                const bag = makeMesh(`bread_baguette_${c}`, baguetteGeo, matCrust);
                bag.position.set(bx, 0.032 * S, 0.01 * S);
                bag.rotation.set(0.06, jitterYaw * 0.6, 0);
                shelfPivotGroup.add(bag);
            } else {
                const loaf = makeMesh(`bread_brioche_${c}`, makeRoundedBox(0.15 * S, 0.085 * S, 0.11 * S, 0.032 * S, 2, 2.2), matPastry);
                loaf.position.set(bx, 0.045 * S, 0);
                loaf.rotation.y = jitterYaw;
                shelfPivotGroup.add(loaf);
            }
        }

        addSocket(`shelf_slot_${t + 1}`, animGroup, [0, sy + 0.05 * S, 0.04 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    baguetteGeo.dispose();
    croissantGeo.dispose();
    bunGeo.dispose();

    // 7. Hinged Clear-Glass Pastry Sneeze-Guard Flap (lid_pivot on Tier 2 front header)
    const guardW = innerW - 0.02 * S;
    const guardH = 0.21 * S;
    const guardHingeY = guardTierY + 0.195 * S;
    const guardHingeZ = postFrontZ + 0.016 * S;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, guardHingeY, guardHingeZ], {
        role: 'pastry_guard_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-82, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.12, 0, 0] });
    const hingeBar = makeMesh('guard_hinge_bar', makeRoundedBox(guardW + 0.04 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5), matBrass);
    hingeBar.position.set(0, guardHingeY, guardHingeZ - 0.008 * S);
    upperGroup.add(hingeBar);

    const guardGlass = markNamedPart(makeMesh('pastry_guard_glass',
        makeRoundedBox(guardW, guardH, 0.010 * S, 0.003 * S, 1, 2.6), matGlass, false));
    guardGlass.position.set(0, -guardH * 0.5, 0.006 * S);
    const guardFrameBot = makeMesh('pastry_guard_trim_bot',
        makeRoundedBox(guardW + 0.008 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
    guardFrameBot.position.set(0, -guardH, 0.006 * S);
    const guardHandle = makeMesh('pastry_guard_handle',
        makeRoundedBox(0.11 * S, 0.016 * S, 0.026 * S, 0.006 * S, 1, 2.5), matBrass);
    guardHandle.position.set(0, -guardH + 0.006 * S, 0.024 * S);
    lidOff.add(guardGlass, guardFrameBot, guardHandle);

    // 8. Top Canopy Header, Bakery Chalkboard Sign & Warm Display Strip Light
    const canopyHeader = markNamedPart(makeMesh('rack_canopy_header',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.06 * S, L.canopyH, L.rackD + 0.05 * S, 0.018 * S, 2, smooth)),
        matTrim));
    canopyHeader.position.set(0, L.rackTopY + L.canopyH * 0.5, 0);
    const canopyCap = makeMesh('rack_canopy_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.11 * S, 0.038 * S, L.rackD + 0.10 * S, 0.012 * S, 2, smooth)),
        matWood);
    canopyCap.position.set(0, L.canopyTopY + 0.014 * S, 0);
    upperGroup.add(canopyHeader, canopyCap);

    const finialGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.024 * S, 0.028 * S], [0.012 * S, 0.052 * S], [0, 0.058 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const fin = makeMesh(`canopy_finial_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finialGeo, matBrass);
            fin.position.set(sx * (L.rackW * 0.5 - 0.01 * S), L.canopyTopY + 0.026 * S, sz * (L.rackD * 0.5 - 0.01 * S));
            upperGroup.add(fin);
        }
    }
    finialGeo.dispose();

    const signBoard = markNamedPart(makeMesh('bakery_sign_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, 0.024 * S, 0.008 * S, 2, 2.5)),
        matBrass));
    mountOnBounds(signBoard, canopyHeader, '+z', 0.002 * S, [0, 0, 0], upperGroup);
    mountSurfaceDecal('bakery_sign_decal', signBoard, matSignDecal, [L.signW * 0.92, L.signH * 0.84], {
        face: '+z', surfaceOffset: 0.0045
    });

    const lightBar = markNamedPart(makeMesh('canopy_light_strip',
        makeRoundedBox(innerW * 0.86, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.5), matGlow, false));
    lightBar.position.set(0, L.rackTopY - 0.006 * S, postFrontZ - 0.08 * S);
    const lightHousing = makeMesh('canopy_light_housing',
        makeRoundedBox(innerW * 0.88, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.5), matIron);
    lightHousing.position.set(0, L.rackTopY + 0.004 * S, postFrontZ - 0.08 * S);
    upperGroup.add(lightBar, lightHousing);

    // 9. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.counterTopY, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0.01 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.canopyTopY + 0.033 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_rack_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(upperGroup, { name: 'col_rack_upper', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}