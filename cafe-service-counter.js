// Asset: cafe_service_counter | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'cafe_service_counter',
    name: 'Cafe Service Counter',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['service_counter', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['cafe', 'counter', 'coffee', 'retail', 'furniture', 'pastry', 'espresso', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'espresso_oak', options: ['espresso_oak', 'matcha_birch', 'bistro_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.45, max: 2.15, step: 0.10 },
        hasPastryVitrine: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Espresso Bar', values: { colorway: 'espresso_oak', accentColor: '', widthSpan: 1.80, hasPastryVitrine: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pour-Over Bar', values: { colorway: 'matcha_birch', accentColor: '', widthSpan: 1.45, hasPastryVitrine: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Bistro Counter', values: { colorway: 'bistro_slate', accentColor: '', widthSpan: 2.15, hasPastryVitrine: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Warm Vitrine', values: { colorway: 'espresso_oak', accentColor: '#FF9E2C', widthSpan: 1.70, hasPastryVitrine: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Minimalist Brew Bar', values: { colorway: 'matcha_birch', accentColor: '#00E5FF', widthSpan: 1.95, hasPastryVitrine: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cafe_bistro_stool', 'commercial_espresso_grinder', 'cafe_chalkboard_easel', 'cafe_pastry_menu_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['espresso_oak', 'matcha_birch', 'bistro_slate'], 'espresso_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.45, 2.15, 1.80);
    const hasPastryVitrine = options.hasPastryVitrine !== undefined ? Boolean(options.hasPastryVitrine) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasPastryVitrine, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        espresso_oak: { wood: '#8B5A32', trim: '#6B4222', marble: '#F3ECE0', frame: '#2E343D', brass: '#D4A24C', steel: '#C2CCD6', ceramic: '#FFF6E5', espresso: '#9E343E', glow: '#FF9E2C' },
        matcha_birch: { wood: '#D6B98C', trim: '#A98A5E', marble: '#F7F4EC', frame: '#3B4842', brass: '#CFA052', steel: '#CAD2DA', ceramic: '#E8F0E6', espresso: '#3B7A57', glow: '#FFE699' },
        bistro_slate: { wood: '#4A525E', trim: '#313740', marble: '#E6E8EC', frame: '#22262D', brass: '#D6A854', steel: '#B8C4D0', ceramic: '#F6F2EA', espresso: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.espresso_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const counterW = widthSpan * S;
    const counterD = 0.78 * S;
    const counterH = 0.84 * S;
    const plinthH = 0.095 * S;
    const topThick = 0.055 * S;
    const bodyH = counterH - plinthH - topThick;
    const sideThick = 0.052 * S;
    const innerW = counterW - sideThick * 2;
    const cabW = innerW * 0.56;
    const drawerBayW = innerW - cabW - 0.03 * S;
    const drawerW = drawerBayW - 0.05 * S;
    const drawerH = 0.14 * S;
    const drawerD = 0.44 * S;
    const vitrineW = counterW * 0.42;
    const vitrineD = counterD * 0.68;
    const vitrineH = 0.44 * S;

    const L = strictLayout({
        S,
        counterW,
        counterD,
        counterH,
        plinthH,
        topThick,
        bodyH,
        sideThick,
        innerW,
        cabW,
        drawerBayW,
        drawerW,
        drawerH,
        drawerD,
        drawerStroke: 0.30 * S,
        vitrineW,
        vitrineD,
        vitrineH,
        ledgeH: 0.14 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_cafe_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matTrimWood = makeMat('mat_cafe_trim_wood', 'wood_natural', { color: pal.trim, roughness: 0.76, metalness: 0.02 });
    const matMarble = makeMat('mat_cafe_marble', 'stone_mineral', { color: pal.marble, roughness: 0.36, metalness: 0.02, weathering: 'none' });
    const matFrame = makeMat('mat_cafe_frame', 'metal_hardware', { color: pal.frame, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82 });
    const matBrass = makeMat('mat_cafe_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_cafe_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matCeramic = makeMat('mat_cafe_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.38, metalness: 0.04 });
    const matEspresso = makeMat('mat_cafe_espresso', 'primary_surface', { color: pal.espresso, roughness: 0.30, metalness: 0.18, clearcoat: 0.35 });
    const matPastry = makeMat('mat_cafe_pastry', 'secondary_trim', { color: '#D99345', roughness: 0.78, metalness: 0.02, microKind: 'cork' });
    const matIcing = makeMat('mat_cafe_icing', 'cloth_accent', { color: '#F5B8C4', roughness: 0.44, metalness: 0.02 });
    const matGlass = makeMat('mat_cafe_glass', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.32,
        depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cafe_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_cafe_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#242930';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.014);
        ctx.strokeRect(w * 0.04, h * 0.08, w * 0.92, h * 0.84);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.28)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROASTERY CAFE', w * 0.5, h * 0.38, w * 0.82);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `600 ${Math.round(h * 0.15)}px sans-serif`;
        ctx.fillText('ESPRESSO  ·  PASTRY  ·  POUR OVER', w * 0.5, h * 0.68, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.05, transparent: false });

    const matPosDecal = makeCanvasDecal('mat_cafe_pos_decal', (ctx, w, h) => {
        ctx.fillStyle = '#18212B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#243447';
        ctx.fillRect(w * 0.04, h * 0.06, w * 0.92, h * 0.16);
        ctx.fillStyle = '#E8F3FF';
        ctx.font = `bold ${Math.round(h * 0.09)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('ORDER #108  ·  CAFE POS', w * 0.08, h * 0.14, w * 0.80);
        const tiles = ['#D4A24C', '#3B8C5A', '#C93B4B', '#2F6FD6', '#9C6B3F', '#6B5B95'];
        for (let i = 0; i < 6; i++) {
            const col = i % 3;
            const row = Math.floor(i / 3);
            ctx.fillStyle = tiles[i];
            ctx.fillRect(w * (0.06 + col * 0.22), h * (0.28 + row * 0.28), w * 0.19, h * 0.22);
        }
        ctx.fillStyle = '#202D3A';
        ctx.fillRect(w * 0.72, h * 0.28, w * 0.22, h * 0.60);
        ctx.fillStyle = '#00E5FF';
        ctx.font = `bold ${Math.round(h * 0.10)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('$14.50', w * 0.83, h * 0.76, w * 0.18);
    }, {
        width: 512, height: 320, roughness: 0.16, metalness: 0.05, transparent: false,
        dayEmissive: '#35506A', dayEmissiveIntensity: 0.35,
        nightEmissive: '#4FA8D8', nightEmissiveIntensity: 0.90
    });

    const matGaugeDecal = makeCanvasDecal('mat_cafe_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#F7F3E8';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#333A42';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.76, -Math.PI * 0.35, Math.PI * 0.15);
        ctx.stroke();
        ctx.strokeStyle = '#1E242B';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.58, cy - r * 0.32);
        ctx.stroke();
    }, { width: 128, height: 128, roughness: 0.20, metalness: 0.05, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.espresso_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cafe_wood) matByName.mat_cafe_wood.color.set(p.wood);
        if (matByName.mat_cafe_trim_wood) matByName.mat_cafe_trim_wood.color.set(p.trim);
        if (matByName.mat_cafe_marble) matByName.mat_cafe_marble.color.set(p.marble);
        if (matByName.mat_cafe_frame) matByName.mat_cafe_frame.color.set(p.frame);
        if (matByName.mat_cafe_brass) matByName.mat_cafe_brass.color.set(p.brass);
        if (matByName.mat_cafe_steel) matByName.mat_cafe_steel.color.set(p.steel);
        if (matByName.mat_cafe_ceramic) matByName.mat_cafe_ceramic.color.set(p.ceramic);
        if (matByName.mat_cafe_espresso) matByName.mat_cafe_espresso.color.set(p.espresso);
        if (matByName.mat_cafe_glow) {
            matByName.mat_cafe_glow.color.set(g);
            setDayEmissive(matByName.mat_cafe_glow, g, 0.30);
            setNightEmissive(matByName.mat_cafe_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('counter_base_group');
    animGroup.add(baseGroup);

    const plinth = markNamedPart(makeMesh('counter_plinth_base', makeRoundedBox(L.counterW - 0.04 * S, L.plinthH, L.counterD - 0.06 * S, 0.012 * S, 2, L.smooth), matFrame));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinth);

    const bodyCenterY = L.plinthH + L.bodyH * 0.5;
    const frontBulkheadD = L.counterD * 0.24;
    const frontBulkhead = markNamedPart(makeMesh('counter_front_bulkhead', makeRoundedBox(L.innerW + 0.01 * S, L.bodyH, frontBulkheadD, 0.014 * S, 2, L.smooth), matWood));
    frontBulkhead.position.set(0, bodyCenterY, L.counterD * 0.5 - frontBulkheadD * 0.5 - 0.02 * S);
    baseGroup.add(frontBulkhead);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`counter_side_cheek_${tag}`, makeRoundedBox(L.sideThick, L.bodyH + 0.012 * S, L.counterD - 0.01 * S, 0.014 * S, 2, L.smooth), matWood));
        cheek.position.set(sgn * (L.counterW * 0.5 - L.sideThick * 0.5), bodyCenterY, 0);
        const sideTrim = makeMesh(`counter_side_panel_${tag}`, makeRecessedPanel(0.022 * S, L.bodyH - 0.10 * S, L.counterD - 0.14 * S, 0.026 * S, 0.012 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrimWood);
        sideTrim.position.set(sgn * (L.counterW * 0.5 + 0.006 * S), bodyCenterY, 0);
        baseGroup.add(cheek, sideTrim);
    }

    const bayCount = 3;
    const totalBayW = L.counterW - 0.16 * S;
    const bayGap = 0.036 * S;
    const bayW = (totalBayW - bayGap * (bayCount - 1)) / bayCount;
    const bayH = L.bodyH - 0.09 * S;
    let centerBayMesh = null;
    for (let i = 0; i < bayCount; i++) {
        const bx = -totalBayW * 0.5 + bayW * 0.5 + i * (bayW + bayGap);
        const bay = makeMesh(`counter_wainscot_bay_${i + 1}`, makeRecessedPanel(bayW, bayH, 0.034 * S, 0.030 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }), matTrimWood);
        bay.position.set(bx, bodyCenterY, L.counterD * 0.5 - 0.014 * S);
        baseGroup.add(bay);
        if (i === 1) centerBayMesh = bay;
    }

    const plaqueW = Math.min(bayW * 0.94, 0.52 * S);
    const plaqueH = 0.24 * S;
    const plaqueFrame = markNamedPart(makeMesh('cafe_signboard_frame', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.008 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, centerBayMesh, '+z', -0.004 * S, [0, 0.06 * S, 0], baseGroup);
    mountSurfaceDecal('cafe_signboard_decal', plaqueFrame, matSignDecal, [plaqueW * 0.88, plaqueH * 0.82], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: baseGroup
    });

    const footRailY = 0.135 * S;
    const footRailZ = L.counterD * 0.5 + 0.085 * S;
    const rRail = 0.016 * S;
    const railSpan = L.counterW - 0.14 * S;
    makeStrutBetween('cafe_foot_rail', [-railSpan * 0.5, footRailY, footRailZ], [railSpan * 0.5, footRailY, footRailZ], rRail, matBrass, { parent: baseGroup, embed: 0.008 * S });
    for (const frac of [-0.46, 0, 0.46]) {
        const sx = railSpan * frac;
        const tag = frac < 0 ? 'r' : frac > 0 ? 'l' : 'c';
        makeStrutBetween(`foot_rail_bracket_${tag}`, [sx, footRailY, L.counterD * 0.5 - 0.04 * S], [sx, footRailY, footRailZ], 0.011 * S, matBrass, { parent: baseGroup, embed: 0.015 * S });
        makeStrutBetween(`foot_rail_post_${tag}`, [sx, 0.010 * S, footRailZ], [sx, footRailY, footRailZ], 0.011 * S, matBrass, { parent: baseGroup, embed: 0.008 * S });
        const flange = makeMesh(`foot_rail_flange_${tag}`, makeLatheProfile([[0.028 * S, 0], [0.028 * S, 0.012 * S], [0.015 * S, 0.018 * S], [0, 0.018 * S]], 10), matFrame);
        flange.position.set(sx, 0, footRailZ);
        baseGroup.add(flange);
    }

    const cabCenterX = L.innerW * 0.5 - L.cabW * 0.5 - 0.006 * S;
    const cabDepth = L.counterD * 0.66;
    const cabCavity = markNamedPart(makeMesh('rear_cabinet_cavity', makeRecessedPanel(L.cabW, L.bodyH - 0.016 * S, cabDepth, 0.028 * S, cabDepth * 0.80, 0.006 * S, { upAxis: '-z' }), matTrimWood));
    cabCavity.position.set(cabCenterX, bodyCenterY, -L.counterD * 0.5 + cabDepth * 0.5 + 0.012 * S);
    baseGroup.add(cabCavity);

    const innerShelf = makeMesh('rear_cabinet_shelf', makeRoundedBox(L.cabW - 0.07 * S, 0.022 * S, cabDepth * 0.72, 0.005 * S, 1, 2.5), matWood);
    innerShelf.position.set(cabCenterX, bodyCenterY - 0.02 * S, -L.counterD * 0.5 + cabDepth * 0.44);
    baseGroup.add(innerShelf);

    const cupStackGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.036 * S, 0.075 * S], [0.030 * S, 0.075 * S], [0.024 * S, 0.012 * S], [0, 0.012 * S]], 10);
    for (let i = 0; i < 3; i++) {
        const sc = makeMesh(`cabinet_cup_stack_${i + 1}`, cupStackGeo, matCeramic);
        sc.position.set(cabCenterX - L.cabW * 0.24 + i * 0.11 * S, bodyCenterY - 0.008 * S, -L.counterD * 0.5 + cabDepth * 0.44);
        baseGroup.add(sc);
    }
    cupStackGeo.dispose();

    const doorW = (L.cabW - 0.056 * S) * 0.5;
    const doorH = L.bodyH - 0.066 * S;
    const doorZ = -L.counterD * 0.5 + 0.014 * S;
    const maxDoorRad = openAmount * (Math.PI * 0.48);

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [cabCenterX + L.cabW * 0.5 - 0.026 * S, bodyCenterY, doorZ], {
        role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -maxDoorRad, 0] });
    const doorLPanel = makeMesh('rear_door_l_panel', makeRecessedPanel(doorW, doorH, 0.024 * S, 0.024 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }), matWood);
    doorLPanel.position.set(-doorW * 0.5, 0, -0.006 * S);
    const doorLPull = makeMesh('rear_door_l_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.11 * S, 0.024 * S, 0.005 * S, 1, 2.6)), matBrass);
    doorLPull.position.set(-doorW + 0.036 * S, 0.04 * S, -0.024 * S);
    doorLOff.add(doorLPanel, doorLPull);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [cabCenterX - L.cabW * 0.5 + 0.026 * S, bodyCenterY, doorZ], {
        role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 110] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, maxDoorRad, 0] });
    const doorRPanel = makeMesh('rear_door_r_panel', makeRecessedPanel(doorW, doorH, 0.024 * S, 0.024 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }), matWood);
    doorRPanel.position.set(doorW * 0.5, 0, -0.006 * S);
    const doorRPull = makeMesh('rear_door_r_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.11 * S, 0.024 * S, 0.005 * S, 1, 2.6)), matBrass);
    doorRPull.position.set(doorW - 0.036 * S, 0.04 * S, -0.024 * S);
    doorROff.add(doorRPanel, doorRPull);

    const leftBayX = -L.innerW * 0.5 + L.drawerBayW * 0.5 + 0.008 * S;
    const leftBayCavity = markNamedPart(makeMesh('rear_cubby_cavity', makeRecessedPanel(L.drawerBayW, L.bodyH - 0.016 * S, cabDepth, 0.024 * S, cabDepth * 0.80, 0.006 * S, { upAxis: '-z' }), matTrimWood));
    leftBayCavity.position.set(leftBayX, bodyCenterY, -L.counterD * 0.5 + cabDepth * 0.5 + 0.012 * S);
    baseGroup.add(leftBayCavity);

    const drawerY = L.counterH - L.topThick - L.drawerH * 0.5 - 0.036 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [leftBayX, drawerY, -L.counterD * 0.5 + 0.024 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'], slideAxis: [0, 0, -1],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('cash_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh('cash_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matFrame);
    drawerFront.position.set(0, 0, -0.006 * S);
    const drawerPull = makeMesh('cash_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, -0.024 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    const pitcherGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.04 * S], [0.036 * S, 0.125 * S], [0.030 * S, 0.125 * S], [0.038 * S, 0.02 * S], [0, 0.02 * S]], 12);
    const pitcher = makeMesh('barista_milk_pitcher', pitcherGeo, matSteel);
    pitcher.position.set(leftBayX - 0.07 * S, L.plinthH + 0.03 * S, -L.counterD * 0.5 + 0.18 * S);
    baseGroup.add(pitcher);
    pitcherGeo.dispose();

    const countertop = markNamedPart(makeMesh('counter_marble_top', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.05 * S, L.topThick, L.counterD + 0.05 * S, 0.018 * S, 2, 2.55)), matMarble));
    countertop.position.set(0, L.counterH - L.topThick * 0.5, 0);
    baseGroup.add(countertop);

    const ledgeW = L.counterW * 0.48;
    const ledgeD = 0.22 * S;
    const ledgeX = -L.counterW * 0.24;
    const ledgeZ = L.counterD * 0.5 - ledgeD * 0.42;
    const ledgeTopY = L.counterH + L.ledgeH;
    const pickupLedge = markNamedPart(makeMesh('customer_pickup_ledge', makeRoundedBox(ledgeW, 0.030 * S, ledgeD, 0.010 * S, 2, 2.5), matWood));
    pickupLedge.position.set(ledgeX, ledgeTopY - 0.015 * S, ledgeZ);
    baseGroup.add(pickupLedge);
    for (const sgn of [-1, 1]) {
        const px = ledgeX + sgn * (ledgeW * 0.40);
        makeStrutBetween(`pickup_ledge_post_${sgn > 0 ? 'l' : 'r'}`, [px, L.counterH - 0.008 * S, ledgeZ], [px, ledgeTopY - 0.018 * S, ledgeZ], 0.012 * S, matBrass, { parent: baseGroup, embed: 0.008 * S });
    }

    const espX = -L.counterW * 0.28;
    const espZ = -L.counterD * 0.08;
    const espW = 0.42 * S;
    const espH = 0.34 * S;
    const espD = 0.34 * S;
    const espGroup = makeGroup('espresso_machine_group');
    espGroup.position.set(espX, L.counterH, espZ);
    animGroup.add(espGroup);

    const espDrip = makeMesh('espresso_drip_tray', makeRecessedPanel(espW, 0.045 * S, espD, 0.018 * S, 0.022 * S, 0.005 * S, { upAxis: '+y' }), matSteel);
    espDrip.position.set(0, 0.022 * S, 0);
    const espBody = markNamedPart(makeMesh('espresso_main_body', bakeConvexEdgeHighlight(makeRoundedBox(espW - 0.01 * S, espH - 0.04 * S, espD * 0.62, 0.024 * S, 2, 2.4)), matEspresso));
    espBody.position.set(0, 0.04 * S + (espH - 0.04 * S) * 0.5, espD * 0.16);
    const espHead = makeMesh('espresso_group_head', makeRoundedBox(espW * 0.78, 0.085 * S, espD * 0.38, 0.016 * S, 2, 2.5), matSteel);
    espHead.position.set(0, espH - 0.065 * S, -espD * 0.20);
    const espRail = makeMesh('espresso_warmer_rail', makeRecessedPanel(espW - 0.04 * S, 0.028 * S, espD * 0.56, 0.010 * S, 0.020 * S, 0.004 * S, { upAxis: '+y' }), matBrass);
    espRail.position.set(0, espH + 0.010 * S, espD * 0.16);
    const espLed = makeMesh('espresso_status_led', makeRoundedBox(0.055 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlow, false);
    espLed.position.set(espW * 0.30, espH - 0.055 * S, -espD * 0.39);
    espGroup.add(espDrip, espBody, espHead, espRail, espLed);

    const rGauge = 0.028 * S;
    const gaugeGeo = makeLatheProfile([[0, 0], [rGauge, 0], [rGauge, 0.014 * S], [0, 0.014 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gBezel = makeMesh(`espresso_gauge_${tag}`, gaugeGeo, matBrass);
        gBezel.rotation.x = -Math.PI * 0.5;
        gBezel.position.set(sgn * 0.075 * S, espH - 0.065 * S, -espD * 0.385);
        espGroup.add(gBezel);
        mountSurfaceDecal(`espresso_gauge_face_${tag}`, gBezel, matGaugeDecal, [rGauge * 1.72, rGauge * 1.72], {
            face: '-z', shape: 'circle', surfaceOffset: 0.004, parent: espGroup
        });
        const portaCup = makeMesh(`espresso_portafilter_${tag}`, makeLatheProfile([[0, 0], [0.024 * S, 0], [0.028 * S, 0.032 * S], [0, 0.032 * S]], 10), matSteel);
        portaCup.position.set(sgn * 0.082 * S, espH - 0.132 * S, -espD * 0.24);
        const portaHandle = makeMesh(`espresso_handle_${tag}`, makeTaperedTube([[sgn * 0.082 * S, espH - 0.118 * S, -espD * 0.26], [sgn * 0.082 * S, espH - 0.132 * S, -espD * 0.44]], [0.009 * S, 0.014 * S], 6, 8), matTrimWood);
        espGroup.add(portaCup, portaHandle);
    }
    gaugeGeo.dispose();

    const posX = -L.counterW * 0.02;
    const posZ = -L.counterD * 0.08;
    const posStand = makeMesh('pos_terminal_stand', makeRoundedBox(0.11 * S, 0.024 * S, 0.12 * S, 0.008 * S, 2, 2.5), matFrame);
    posStand.position.set(posX, L.counterH + 0.012 * S, posZ);
    animGroup.add(posStand);
    makeStrutBetween('pos_terminal_neck', [posX, L.counterH + 0.018 * S, posZ], [posX, L.counterH + 0.145 * S, posZ + 0.015 * S], 0.014 * S, matFrame, { parent: animGroup, embed: 0.008 * S });
    const posScreen = markNamedPart(makeMesh('pos_terminal_screen', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.022 * S, 0.010 * S, 2, 2.5)), matFrame));
    posScreen.position.set(posX, L.counterH + 0.175 * S, posZ + 0.008 * S);
    posScreen.rotation.x = 0.42;
    animGroup.add(posScreen);
    mountSurfaceDecal('pos_screen_ui', posScreen, matPosDecal, [0.215 * S, 0.138 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: posScreen
    });

    const bellBase = makeMesh('service_bell_base', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.040 * S, 0.012 * S], [0.036 * S, 0.038 * S], [0.018 * S, 0.052 * S], [0, 0.054 * S]], 12), matBrass);
    bellBase.position.set(ledgeX + ledgeW * 0.34, ledgeTopY - 0.004 * S, ledgeZ);
    animGroup.add(bellBase);

    let vitrineGroup = null;
    if (hasPastryVitrine) {
        vitrineGroup = makeGroup('pastry_vitrine_group');
        const vx = L.counterW * 0.25;
        const vz = 0.02 * S;
        vitrineGroup.position.set(vx, L.counterH, vz);
        animGroup.add(vitrineGroup);

        const vBase = markNamedPart(makeMesh('vitrine_plinth_tray', makeRoundedBox(L.vitrineW, 0.044 * S, L.vitrineD, 0.012 * S, 2, 2.5), matFrame));
        vBase.position.set(0, 0.022 * S, 0);
        const vTop = makeMesh('vitrine_top_cap', makeRoundedBox(L.vitrineW + 0.012 * S, 0.028 * S, L.vitrineD * 0.84, 0.010 * S, 2, 2.5), matBrass);
        vTop.position.set(0, L.vitrineH - 0.014 * S, -L.vitrineD * 0.08);
        const vLedBar = makeMesh('vitrine_led_strip', makeRoundedBox(L.vitrineW - 0.08 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.5), matGlow, false);
        vLedBar.position.set(0, L.vitrineH - 0.032 * S, -L.vitrineD * 0.04);
        vitrineGroup.add(vBase, vTop, vLedBar);

        const postR = 0.010 * S;
        for (const sx of [-1, 1]) {
            const px = sx * (L.vitrineW * 0.5 - 0.014 * S);
            makeStrutBetween(`vitrine_post_b_${sx > 0 ? 'l' : 'r'}`, [px, 0.03 * S, -L.vitrineD * 0.5 + 0.014 * S], [px, L.vitrineH - 0.016 * S, -L.vitrineD * 0.5 + 0.014 * S], postR, matBrass, { parent: vitrineGroup, embed: 0.008 * S });
            makeStrutBetween(`vitrine_post_f_${sx > 0 ? 'l' : 'r'}`, [px, 0.03 * S, L.vitrineD * 0.5 - 0.014 * S], [px, L.vitrineH - 0.016 * S, L.vitrineD * 0.34 - 0.014 * S], postR, matBrass, { parent: vitrineGroup, embed: 0.008 * S });
        }

        const vGlassFront = makeMesh('vitrine_glass_front', makeRoundedBox(L.vitrineW - 0.032 * S, L.vitrineH - 0.06 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlass, false);
        vGlassFront.position.set(0, L.vitrineH * 0.5, L.vitrineD * 0.41);
        vGlassFront.rotation.x = -0.21;
        vitrineGroup.add(vGlassFront);

        for (const sx of [-1, 1]) {
            const sideGlass = makeMesh(`vitrine_glass_side_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.010 * S, L.vitrineH - 0.068 * S, L.vitrineD * 0.80, 0.003 * S, 1, 2.5), matGlass, false);
            sideGlass.position.set(sx * (L.vitrineW * 0.5 - 0.014 * S), L.vitrineH * 0.5, -L.vitrineD * 0.05);
            vitrineGroup.add(sideGlass);
        }

        const midShelfY = L.vitrineH * 0.50;
        const midShelf = makeMesh('vitrine_mid_shelf', makeRoundedBox(L.vitrineW - 0.056 * S, 0.014 * S, L.vitrineD * 0.68, 0.004 * S, 1, 2.5), matGlass, false);
        midShelf.position.set(0, midShelfY, -L.vitrineD * 0.04);
        vitrineGroup.add(midShelf);

        const trayLow = makeMesh('pastry_tray_lower', makeRoundedBox(L.vitrineW - 0.10 * S, 0.014 * S, L.vitrineD * 0.62, 0.005 * S, 1, 2.5), matCeramic);
        trayLow.position.set(0, 0.048 * S, 0);
        vitrineGroup.add(trayLow);

        const croissantGeo = makeTaperedTube([[-0.042 * S, 0.012 * S, 0.016 * S], [-0.018 * S, 0.028 * S, -0.006 * S], [0.018 * S, 0.028 * S, -0.006 * S], [0.042 * S, 0.012 * S, 0.016 * S]], [0.010 * S, 0.024 * S, 0.024 * S, 0.010 * S], 8, 8);
        for (let i = 0; i < 3; i++) {
            const cr = makeMesh(`pastry_croissant_${i + 1}`, croissantGeo, matPastry);
            cr.position.set((-0.26 + i * 0.26) * L.vitrineW, 0.054 * S, 0.01 * S);
            cr.rotation.y = (rand() - 0.5) * 0.25;
            vitrineGroup.add(cr);
        }
        croissantGeo.dispose();

        const cakeBaseGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.038 * S, 0.036 * S], [0, 0.036 * S]], 10);
        const cakeTopGeo = makeLatheProfile([[0, 0.030 * S], [0.040 * S, 0.036 * S], [0.028 * S, 0.062 * S], [0, 0.070 * S]], 10);
        for (let i = 0; i < 3; i++) {
            const cx = (-0.25 + i * 0.25) * L.vitrineW;
            const cb = makeMesh(`pastry_cupcake_base_${i + 1}`, cakeBaseGeo, matPastry);
            cb.position.set(cx, midShelfY + 0.005 * S, -0.02 * S);
            const ct = makeMesh(`pastry_cupcake_icing_${i + 1}`, cakeTopGeo, matIcing);
            ct.position.set(cx, midShelfY + 0.005 * S, -0.02 * S);
            vitrineGroup.add(cb, ct);
        }
        cakeBaseGeo.dispose();
        cakeTopGeo.dispose();
    } else {
        const brewX = L.counterW * 0.24;
        const brewTray = markNamedPart(makeMesh('pourover_wood_tray', makeRoundedBox(L.counterW * 0.34, 0.022 * S, 0.34 * S, 0.008 * S, 2, 2.5), matWood));
        brewTray.position.set(brewX, L.counterH + 0.011 * S, 0.02 * S);
        const kettleGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.062 * S, 0.095 * S], [0.044 * S, 0.135 * S], [0.048 * S, 0.145 * S], [0.014 * S, 0.162 * S], [0, 0.164 * S]], 12);
        const kettle = makeMesh('pourover_kettle_body', kettleGeo, matBrass);
        kettle.position.set(brewX - 0.09 * S, L.counterH + 0.020 * S, 0.02 * S);
        const spout = makeMesh('pourover_kettle_spout', makeTaperedTube([[brewX - 0.03 * S, L.counterH + 0.048 * S, 0.02 * S], [brewX + 0.025 * S, L.counterH + 0.115 * S, 0.02 * S], [brewX + 0.055 * S, L.counterH + 0.145 * S, 0.02 * S]], [0.010 * S, 0.007 * S, 0.005 * S], 8, 8), matBrass);
        const carafeGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.064 * S, 0.035 * S], [0.036 * S, 0.115 * S], [0.054 * S, 0.165 * S], [0, 0.165 * S]], 12);
        const carafe = makeMesh('pourover_glass_carafe', carafeGeo, matCeramic);
        carafe.position.set(brewX + 0.10 * S, L.counterH + 0.020 * S, 0.02 * S);
        animGroup.add(brewTray, kettle, spout, carafe);
        kettleGeo.dispose();
        carafeGeo.dispose();
    }

    addSocket('tabletop_center', animGroup, [-L.counterW * 0.06, L.counterH, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [L.counterW * 0.25, hasPastryVitrine ? L.counterH + L.vitrineH : L.counterH + 0.022 * S, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [ledgeX, ledgeTopY, ledgeZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(baseGroup, { name: 'col_counter_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (vitrineGroup) {
        addAutoCollider(vitrineGroup, { name: 'col_vitrine_case', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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