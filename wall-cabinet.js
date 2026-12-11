// Asset: wall_cabinet | Pack: interior | OpenPoly3D V1.0 Recipe
// Artisan double-door wall cabinet with true recessed cavity, glazed shaker doors, brass hardware, and under-cabinet LED task lighting.
export const meta = {
    id: 'wall_cabinet',
    name: 'Artisan Wall Cabinet',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'wall', clearanceRadius: 0.60, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_doors', 'wall_mounted', 'surface_placement'],
    sceneTags: ['cabinet', 'wall_cabinet', 'furniture', 'interior', 'kitchen', 'storage', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_walnut', options: ['warm_walnut', 'sage_cream', 'nordic_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.90, min: 0.70, max: 1.10, step: 0.10 },
        shelfTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Glass Cabinet', values: { colorway: 'warm_walnut', accentColor: '', widthSpan: 0.90, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Single-Tier', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 0.70, shelfTiers: 1, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Sage Pantry', values: { colorway: 'sage_cream', accentColor: '', widthSpan: 1.10, shelfTiers: 3, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Warm Evening Task Light', values: { colorway: 'warm_walnut', accentColor: '#FF9E2C', widthSpan: 0.90, shelfTiers: 2, openAmount: 0.45, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Mid-Span Three-Tier Sage', values: { colorway: 'sage_cream', accentColor: '#FFF2A6', widthSpan: 1.00, shelfTiers: 3, openAmount: 0.25, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['kitchen_counter_island', 'artisan_bookshelf', 'ceramic_tea_set', 'wall_spice_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_walnut', 'sage_cream', 'nordic_oak'], 'warm_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.70, 1.10, 0.90);
    const shelfTiers = clampInt(options.shelfTiers, 1, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_walnut: { wood: '#8B5A33', woodDark: '#5E3B20', brass: '#D4A24C', steel: '#7D8794', ceramic: '#FFF4E4', accentCeramic: '#3B7A6C', glass: '#BFE4F5', glow: '#FF9E2C' },
        sage_cream: { wood: '#6F8A78', woodDark: '#4D6354', brass: '#D8AC5A', steel: '#8B95A2', ceramic: '#FFF7EA', accentCeramic: '#C9684B', glass: '#C7E8F7', glow: '#FFE39E' },
        nordic_oak: { wood: '#C9A272', woodDark: '#9A7449', brass: '#B8C4D0', steel: '#636D7A', ceramic: '#F4F7FA', accentCeramic: '#3A6FA8', glass: '#BCE0F2', glow: '#FFD27A' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const baseH = 0.032 * S;
    const cabW = widthSpan * S;
    const cabH = 0.76 * S;
    const cabD = 0.34 * S;
    const wallT = 0.024 * S;
    const backT = 0.018 * S;
    const crownH = 0.038 * S;
    const filletH = 0.018 * S;
    const cabBotY = baseH;
    const cabCenterY = cabBotY + cabH * 0.5;
    const cabTopY = cabBotY + cabH;
    const innerW = cabW - wallT * 2;
    const innerH = cabH - wallT * 2;
    const innerBotY = cabBotY + wallT;
    const innerBackZ = -cabD * 0.5 + backT;
    const doorGap = 0.008 * S;
    const doorW = (cabW - wallT * 0.6 - doorGap) * 0.5;
    const doorH = cabH - 0.016 * S;
    const doorThick = 0.024 * S;
    const doorHingeX = cabW * 0.5 - wallT * 0.3;
    const doorHingeZ = cabD * 0.5 + doorThick * 0.5 + 0.004 * S;

    const L = strictLayout({
        S, smoothVal, shelfTiers,
        baseH, cabW, cabH, cabD, wallT, backT, crownH, filletH,
        cabBotY, cabCenterY, cabTopY,
        crownTopY: cabTopY + filletH + crownH - 0.006 * S,
        innerW, innerH, innerBotY, innerBackZ,
        doorGap, doorW, doorH, doorThick, doorHingeX, doorHingeZ,
        maxOpenRad: THREE.MathUtils.degToRad(105),
        rKnob: 0.014 * S,
        rRail: 0.0075 * S,
        rPin: 0.0045 * S
    });

    const matWood = makeMat('mat_cab_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matWoodDark = makeMat('mat_cab_trim', 'secondary_trim', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matBrass = makeMat('mat_cab_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_cab_steel', 'metal_hardware', { color: pal.steel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86 });
    const matCeramic = makeMat('mat_cab_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.42, metalness: 0.04 });
    const matCeramicAccent = makeMat('mat_cab_ceramic_accent', 'cloth_accent', { color: pal.accentCeramic, roughness: 0.46, metalness: 0.04 });
    const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_cab_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_cab_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A1E15';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5E4C3';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER', w * 0.5, h * 0.42, w - 36);
        ctx.font = '600 18px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('EST. 1924', w * 0.5, h * 0.72, w - 44);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cab_wood) matByName.mat_cab_wood.color.set(p.wood);
        if (matByName.mat_cab_trim) matByName.mat_cab_trim.color.set(p.woodDark);
        if (matByName.mat_cab_brass) matByName.mat_cab_brass.color.set(p.brass);
        if (matByName.mat_cab_steel) matByName.mat_cab_steel.color.set(p.steel);
        if (matByName.mat_cab_ceramic) matByName.mat_cab_ceramic.color.set(p.ceramic);
        if (matByName.mat_cab_ceramic_accent) matByName.mat_cab_ceramic_accent.color.set(p.accentCeramic);
        if (matByName.mat_cab_glass) matByName.mat_cab_glass.color.set(p.glass);
        if (matByName.mat_cab_led) {
            matByName.mat_cab_led.color.set(g);
            setDayEmissive(matByName.mat_cab_led, g, 0.18);
            setNightEmissive(matByName.mat_cab_led, g, 1.55);
        }
    });

    // Primary Carcass with true recessed interior (+Z cavity)
    const carcassMesh = markNamedPart(makeMesh(
        'cabinet_carcass',
        makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.cabD - L.backT, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    carcassMesh.position.set(0, L.cabCenterY, 0);
    animGroup.add(carcassMesh);

    // Interior beadboard vertical back slats
    const slatCount = Math.max(4, Math.round(L.innerW / (0.14 * S)));
    for (let i = 1; i < slatCount; i++) {
        const sx = -L.innerW * 0.5 + (L.innerW * i) / slatCount;
        const rib = makeMesh(`interior_bead_rib_${i}`, makeRoundedBox(0.009 * S, L.innerH - 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.5), matWoodDark);
        rib.position.set(sx, L.cabCenterY, L.innerBackZ + 0.004 * S);
        animGroup.add(rib);
    }

    // Stepped Crown Molding & Top Cornice Cap (stepped cleanly off -Z back face)
    const crownFillet = markNamedPart(makeMesh(
        'cabinet_crown_fillet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.022 * S, L.filletH, L.cabD + 0.008 * S, 0.006 * S, 2, L.smoothVal)),
        matWoodDark
    ));
    crownFillet.position.set(0, L.cabTopY + L.filletH * 0.5 - 0.003 * S, 0.012 * S);
    const crownCap = markNamedPart(makeMesh(
        'cabinet_crown_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.052 * S, L.crownH, L.cabD + 0.028 * S, 0.010 * S, 2, L.smoothVal)),
        matWood
    ));
    crownCap.position.set(0, L.cabTopY + L.filletH + L.crownH * 0.5 - 0.006 * S, 0.020 * S);
    animGroup.add(crownFillet, crownCap);

    // Maker's Plaque cleanly mounted in front of Crown Cap via mountOnBounds + mountSurfaceDecal
    const plaqueFrame = makeMesh('cabinet_maker_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.030 * S, 0.010 * S, 0.003 * S, 1, 2.5)), matBrass);
    mountOnBounds(plaqueFrame, crownCap, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('cabinet_maker_decal', plaqueFrame, plaqueDecalMat, [0.100 * S, 0.022 * S], { face: '+z', surfaceOffset: 0.0025 * S });

    // Lower Base Valence & Side Corbel Brackets
    const baseValence = markNamedPart(makeMesh(
        'cabinet_base_valence',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, L.baseH, L.cabD + 0.010 * S, 0.008 * S, 2, L.smoothVal)),
        matWoodDark
    ));
    baseValence.position.set(0, L.baseH * 0.5, 0.013 * S);
    animGroup.add(baseValence);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const trimSide = makeMesh(`cabinet_side_trim_${tag}`, makeRoundedBox(0.014 * S, L.cabH - 0.06 * S, L.cabD - 0.06 * S, 0.005 * S, 1, 2.5), matWoodDark);
        trimSide.position.set(sgn * (L.cabW * 0.5 + 0.004 * S), L.cabCenterY, 0.004 * S);
        animGroup.add(trimSide);
    }

    // Localized Under-Cabinet LED Task Strip + Interior Ceiling Accent Light
    const underLedBar = markNamedPart(makeMesh(
        'under_cabinet_led_strip',
        makeRoundedBox(L.cabW * 0.62, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.5),
        matGlow, false
    ));
    underLedBar.position.set(0, L.baseH * 0.25, L.cabD * 0.5 - 0.045 * S);
    const innerPuck = makeMesh('interior_ceiling_led', new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.008 * S, 10), matGlow, false);
    innerPuck.position.set(0, L.cabTopY - L.wallT - 0.004 * S, 0.02 * S);
    animGroup.add(underLedBar, innerPuck);

    // Under-Cabinet Brass Utensil Rail tucked inside front-bottom shadow line
    const railSpan = L.cabW * 0.58;
    const railY = L.baseH * 0.42;
    const railZ = L.cabD * 0.5 - 0.095 * S;
    makeStrutBetween('under_utensil_rail', [-railSpan * 0.5, railY, railZ], [railSpan * 0.5, railY, railZ], L.rRail, matBrass, { parent: animGroup, embed: 0.006 * S });
    for (const sx of [-1, 1]) {
        const br = makeMesh(`under_rail_bracket_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, 0.024 * S, 0.020 * S, 0.004 * S, 1, 2.5), matBrass);
        br.position.set(sx * railSpan * 0.5, railY + 0.010 * S, railZ);
        animGroup.add(br);
    }

    // Rear Wall-Mount Paneling, French Cleat Rail & Keyhole Brackets (-Z Back Detail)
    const rearPanel = markNamedPart(makeMesh(
        'cabinet_rear_panel',
        makeRecessedPanel(L.cabW - 0.08 * S, L.cabH - 0.14 * S, 0.018 * S, 0.030 * S, 0.009 * S, 0.004 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    rearPanel.position.set(0, L.cabCenterY - 0.02 * S, -L.cabD * 0.5 - 0.003 * S);
    const frenchCleat = markNamedPart(makeMesh(
        'rear_french_cleat',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.10 * S, 0.062 * S, 0.022 * S, 0.005 * S, 2, 2.5)),
        matWood
    ));
    frenchCleat.position.set(0, L.cabTopY - 0.095 * S, -L.cabD * 0.5 - 0.008 * S);
    const cableChannel = makeMesh('rear_cable_channel', makeRoundedBox(0.036 * S, L.cabH * 0.34, 0.014 * S, 0.004 * S, 1, 2.5), matSteel);
    cableChannel.position.set(0, L.cabBotY + L.cabH * 0.18, -L.cabD * 0.5 - 0.005 * S);
    animGroup.add(rearPanel, frenchCleat, cableChannel);

    const screwGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.008 * S, 8);
    screwGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * (L.cabW * 0.5 - 0.085 * S);
        const by = L.cabTopY - 0.095 * S;
        const bracket = makeMesh(`rear_wall_bracket_${tag}`, makeRoundedBox(0.048 * S, 0.072 * S, 0.012 * S, 0.003 * S, 1, 2.5), matSteel);
        bracket.position.set(bx, by, -L.cabD * 0.5 - 0.018 * S);
        const scTop = makeMesh(`rear_screw_top_${tag}`, screwGeo, matBrass);
        scTop.position.set(bx, by + 0.020 * S, -L.cabD * 0.5 - 0.024 * S);
        const scBot = makeMesh(`rear_screw_bot_${tag}`, screwGeo, matBrass);
        scBot.position.set(bx, by - 0.020 * S, -L.cabD * 0.5 - 0.024 * S);
        animGroup.add(bracket, scTop, scBot);
    }
    screwGeo.dispose();

    // Interior Adjustable Shelves & Curated Ceramics (driven by shelfTiers 1..3)
    const shelfD = L.cabD - L.backT - 0.032 * S;
    const shelfZ = L.innerBackZ + shelfD * 0.5 + 0.006 * S;
    const shelfThick = 0.018 * S;
    const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.016 * S, 8);
    pinGeo.rotateZ(Math.PI * 0.5);

    const shelfSurfaceYs = [L.innerBotY];
    for (let t = 1; t <= L.shelfTiers; t++) {
        const sy = L.innerBotY + (L.innerH * t) / (L.shelfTiers + 1);
        const shelf = markNamedPart(makeMesh(
            `interior_shelf_${t}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.006 * S, shelfThick, shelfD, 0.005 * S, 1, 2.5)),
            matWood
        ));
        shelf.position.set(0, sy, shelfZ);
        animGroup.add(shelf);
        shelfSurfaceYs.push(sy + shelfThick * 0.5);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pin = makeMesh(`shelf_${t}_pin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pinGeo, matBrass);
                pin.position.set(sx * (L.innerW * 0.5 - 0.006 * S), sy - shelfThick * 0.5 - L.rPin * 0.6, shelfZ + sz * (shelfD * 0.34));
                animGroup.add(pin);
            }
        }
    }
    pinGeo.dispose();

    // Curated Interior Props seated cleanly on shelves
    const jarGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.048 * S, 0.035 * S], [0.044 * S, 0.095 * S], [0.034 * S, 0.115 * S], [0.038 * S, 0.125 * S], [0, 0.125 * S]], 12);
    const bowlGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.058 * S, 0.032 * S], [0.062 * S, 0.052 * S], [0.054 * S, 0.052 * S], [0.048 * S, 0.024 * S], [0, 0.014 * S]], 12);
    const mugGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.032 * S, 0.072 * S], [0.026 * S, 0.072 * S], [0.024 * S, 0.012 * S], [0, 0.012 * S]], 10);

    const botY = shelfSurfaceYs[0];
    const jarMain = makeMesh('prop_ceramic_jar_1', jarGeo, matCeramic);
    jarMain.position.set(-L.innerW * 0.28, botY, shelfZ - 0.01 * S);
    const jarLid = makeMesh('prop_ceramic_jar_1_lid', new THREE.SphereGeometry(0.014 * S, 8, 6), matBrass);
    jarLid.position.set(-L.innerW * 0.28, botY + 0.130 * S, shelfZ - 0.01 * S);
    const bowlLow = makeMesh('prop_ceramic_bowl_1', bowlGeo, matCeramicAccent);
    bowlLow.position.set(L.innerW * 0.22, botY, shelfZ + 0.01 * S);
    const bowlHigh = makeMesh('prop_ceramic_bowl_2', bowlGeo, matCeramic);
    bowlHigh.position.set(L.innerW * 0.22, botY + 0.028 * S, shelfZ + 0.01 * S);
    bowlHigh.rotation.y = (rand() - 0.5) * 0.35;
    animGroup.add(jarMain, jarLid, bowlLow, bowlHigh);

    if (shelfSurfaceYs.length >= 2) {
        const y1 = shelfSurfaceYs[1];
        const mug1 = makeMesh('prop_stoneware_mug_1', mugGeo, matCeramicAccent);
        mug1.position.set(-L.innerW * 0.24, y1, shelfZ + 0.01 * S);
        const mug2 = makeMesh('prop_stoneware_mug_2', mugGeo, matCeramic);
        mug2.position.set(-L.innerW * 0.08, y1, shelfZ - 0.02 * S);
        const book1 = makeMesh('prop_recipe_book_1', makeRoundedBox(0.026 * S, 0.135 * S, 0.145 * S, 0.004 * S, 1, 2.5), matCeramicAccent);
        book1.position.set(L.innerW * 0.24, y1 + 0.0675 * S, shelfZ);
        const book2 = makeMesh('prop_recipe_book_2', makeRoundedBox(0.024 * S, 0.128 * S, 0.140 * S, 0.004 * S, 1, 2.5), matWoodDark);
        book2.position.set(L.innerW * 0.19, y1 + 0.064 * S, shelfZ + 0.005 * S);
        book2.rotation.z = 0.07;
        animGroup.add(mug1, mug2, book1, book2);
    }
    if (shelfSurfaceYs.length >= 3) {
        const y2 = shelfSurfaceYs[2];
        const jar2 = makeMesh('prop_ceramic_jar_2', jarGeo, matCeramicAccent);
        jar2.scale.set(0.82, 0.78, 0.82);
        jar2.position.set(-L.innerW * 0.20, y2, shelfZ);
        const jar3 = makeMesh('prop_ceramic_jar_3', jarGeo, matCeramic);
        jar3.scale.set(0.75, 0.68, 0.75);
        jar3.position.set(L.innerW * 0.18, y2, shelfZ - 0.01 * S);
        animGroup.add(jar2, jar3);
    }
    if (shelfSurfaceYs.length >= 4) {
        const y3 = shelfSurfaceYs[3];
        const bowlTop = makeMesh('prop_ceramic_bowl_3', bowlGeo, matCeramic);
        bowlTop.scale.set(0.85, 0.85, 0.85);
        bowlTop.position.set(0, y3, shelfZ);
        animGroup.add(bowlTop);
    }
    jarGeo.dispose();
    bowlGeo.dispose();
    mugGeo.dispose();

    // Articulated Double Shaker Glass Doors (door_l_pivot at +X swings +Y outward; door_r_pivot at -X swings -Y outward)
    const stileW = 0.044 * S;
    const railH = 0.048 * S;
    const winW = L.doorW - stileW * 2;
    const winH = L.doorH - railH * 2;
    const knobGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.006 * S, 0.012 * S], [L.rKnob, 0.020 * S], [L.rKnob * 0.92, 0.028 * S], [0, 0.030 * S]], 10);
    knobGeo.rotateX(Math.PI * 0.5);
    const hingeBarrelGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.056 * S, 8);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivotName = `door_${tag}_pivot`;
        const openRotY = sgn * openAmount * L.maxOpenRad;
        const limitsY = sgn > 0 ? [0, 105] : [-105, 0];

        const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.doorHingeX, L.cabCenterY, L.doorHingeZ], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openRotY, 0] });

        // Leaf extends inward along -sgn * X from hinge origin x = 0
        const leafCenterX = -sgn * L.doorW * 0.5;
        const outerStileX = -sgn * stileW * 0.5;
        const innerStileX = -sgn * (L.doorW - stileW * 0.5);

        const outerStile = markNamedPart(makeMesh(`door_${tag}_stile_outer`, bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorThick, 0.006 * S, 2, L.smoothVal)), matWood));
        outerStile.position.set(outerStileX, 0, 0);
        const innerStile = makeMesh(`door_${tag}_stile_inner`, bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorThick, 0.006 * S, 2, L.smoothVal)), matWood);
        innerStile.position.set(innerStileX, 0, 0);
        const topRail = makeMesh(`door_${tag}_rail_top`, bakeConvexEdgeHighlight(makeRoundedBox(winW + 0.008 * S, railH, L.doorThick, 0.006 * S, 2, L.smoothVal)), matWood);
        topRail.position.set(leafCenterX, L.doorH * 0.5 - railH * 0.5, 0);
        const botRail = makeMesh(`door_${tag}_rail_bot`, bakeConvexEdgeHighlight(makeRoundedBox(winW + 0.008 * S, railH, L.doorThick, 0.006 * S, 2, L.smoothVal)), matWood);
        botRail.position.set(leafCenterX, -L.doorH * 0.5 + railH * 0.5, 0);

        // Clear recessed glass pane + stepped cross-mullions
        const glassPane = makeMesh(`door_${tag}_glass`, makeRoundedBox(winW + 0.010 * S, winH + 0.010 * S, 0.006 * S, 0.002 * S, 1, 2.5), matGlass, false);
        glassPane.position.set(leafCenterX, 0, -0.002 * S);
        const mullionH = makeMesh(`door_${tag}_mullion_h`, makeRoundedBox(winW + 0.008 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.5), matWoodDark);
        mullionH.position.set(leafCenterX, 0.04 * S, 0.005 * S);
        const mullionV = makeMesh(`door_${tag}_mullion_v`, makeRoundedBox(0.014 * S, winH + 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5), matWoodDark);
        mullionV.position.set(leafCenterX, 0, 0.004 * S);

        // Brass knob & backplate on inner meeting stile
        const backplate = makeMesh(`door_${tag}_backplate`, makeRoundedBox(0.022 * S, 0.056 * S, 0.006 * S, 0.003 * S, 1, 2.5), matBrass);
        backplate.position.set(innerStileX, -L.doorH * 0.16, L.doorThick * 0.5 + 0.003 * S);
        const knob = markNamedPart(makeMesh(`door_${tag}_knob`, knobGeo, matBrass));
        knob.position.set(innerStileX, -L.doorH * 0.16, L.doorThick * 0.5 + 0.004 * S);

        // Dual brass barrel hinges anchored right on hinge axis
        for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
            const hTag = hy > 0 ? 'top' : 'bot';
            const hinge = makeMesh(`door_${tag}_hinge_${hTag}`, hingeBarrelGeo, matBrass);
            hinge.position.set(0, hy, -L.doorThick * 0.32);
            doorOff.add(hinge);
        }

        doorOff.add(outerStile, innerStile, topRail, botRail, glassPane, mullionH, mullionV, backplate, knob);
    }
    knobGeo.dispose();
    hingeBarrelGeo.dispose();

    // Standard Hardware Interface Sockets & Analytical Collider
    addSocket('top_stack', animGroup, [0, L.crownTopY, 0.015 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.innerBotY + 0.004 * S, shelfZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('slot_1', animGroup, [-L.innerW * 0.25, L.innerBotY + 0.004 * S, shelfZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [L.innerW * 0.25, L.innerBotY + 0.004 * S, shelfZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([carcassMesh, crownCap, baseValence], {
        name: 'col_cabinet_body', type: 'box', parentNode: animGroup, layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}