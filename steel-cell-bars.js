// Asset: steel_cell_bars | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Modular 2m heavy steel cell bar wall with articulated barred gate, deadbolt lever, meal hatch & bulkhead cage light.

export const meta = {
    id: 'steel_cell_bars',
    name: 'Steel Cell Bars',
    pack: 'prison_escape',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['prison', 'jail', 'cell', 'bars', 'steel', 'modular', 'gate', 'industrial', 'security'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cold_steel', options: ['cold_steel', 'rusted_block', 'high_sec_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        barCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        hasSecurityLight: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cold Steel Cell Block', values: { colorway: 'cold_steel', accentColor: '', wallHeight: 3.0, barCount: 7, hasSecurityLight: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Cell Grate', values: { colorway: 'cold_steel', accentColor: '', wallHeight: 2.6, barCount: 5, hasSecurityLight: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'High-Sec Open Cell', values: { colorway: 'high_sec_slate', accentColor: '', wallHeight: 3.4, barCount: 9, hasSecurityLight: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Lockdown Night Shift', values: { colorway: 'high_sec_slate', accentColor: '#FF9E2C', wallHeight: 3.0, barCount: 9, hasSecurityLight: true, openAmount: 0.2, nightMode: true } },
        alt_silhouette: { label: 'Rusted Old Block', values: { colorway: 'rusted_block', accentColor: '#00E5FF', wallHeight: 3.2, barCount: 5, hasSecurityLight: true, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['prison_bunk_bed', 'cell_block_concrete_wall', 'security_control_console', 'prison_courtyard_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cold_steel', 'rusted_block', 'high_sec_slate'], 'cold_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const barCount = clampInt(options.barCount, 5, 9, 7);
    const hasSecurityLight = options.hasSecurityLight !== undefined ? Boolean(options.hasSecurityLight) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, barCount, hasSecurityLight, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cold_steel: {
            concrete: '#767E8A', concreteTrim: '#565E6A', steel: '#9AA6B4',
            darkIron: '#363D47', brass: '#D4A24C', hazard: '#D99B26', glow: '#FF9E2C',
            signBg: '#262C34', signText: '#EEF3F8'
        },
        rusted_block: {
            concrete: '#7C776E', concreteTrim: '#5B554C', steel: '#7D6A5D',
            darkIron: '#3F342E', brass: '#B8843E', hazard: '#C76928', glow: '#FF8A3D',
            signBg: '#322923', signText: '#F0E4D2'
        },
        high_sec_slate: {
            concrete: '#58616E', concreteTrim: '#3C434E', steel: '#6D7A8A',
            darkIron: '#252B33', brass: '#C9A452', hazard: '#E0A82E', glow: '#00E5FF',
            signBg: '#1C222B', signText: '#DCE7F2'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cold_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const threshH = 0.06;
    const corniceH = 0.14;
    const lintelH = 0.32;
    const pierW = 0.28;
    const openW = 2.0 - pierW * 2;
    const mullionW = 0.088;
    const gateW = 0.88;
    const fixedW = openW - gateW - mullionW;
    const openingTopY = wallHeight - corniceH - lintelH;
    const gateH = Math.min(2.12, openingTopY - threshH - 0.04);
    const gateBarCount = Math.max(3, Math.round(barCount * 0.6));
    const fixedBarCount = Math.max(2, barCount - gateBarCount);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH: 0.34,
        threshH,
        corniceH,
        lintelH,
        pierW,
        openW,
        mullionW,
        gateW,
        fixedW,
        openingTopY,
        gateH,
        gateBarCount,
        fixedBarCount,
        rBar: 0.021,
        rCollar: 0.032,
        rRivet: 0.013,
        rConduit: 0.016,
        rBulb: 0.048,
        smoothness: roleProfile.smoothness || 2.5,
        hasSecurityLight
    });

    const matConcrete = makeMat('mat_cell_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matConcreteTrim = makeMat('mat_cell_concrete_trim', 'stone_mineral', {
        color: pal.concreteTrim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_cell_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.29, metalness: 0.56, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matDarkIron = makeMat('mat_cell_dark_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.82,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_cell_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matHazard = makeMat('mat_cell_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.56, metalness: 0.08
    });
    const matGlass = makeMat('mat_cell_glass', 'glass_clear', {
        color: '#CBE8F6', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_cell_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_cell_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(0, 0, w, h * 0.18);
        ctx.fillRect(0, h * 0.82, w, h * 0.18);
        ctx.fillStyle = '#181C22';
        for (let sx = -h; sx < w + h; sx += 36) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + 18, 0);
            ctx.lineTo(sx + 4, h * 0.18);
            ctx.lineTo(sx - 14, h * 0.18);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = pal.signText;
        ctx.lineWidth = 4;
        ctx.strokeRect(10, h * 0.22, w - 20, h * 0.56);
        ctx.fillStyle = pal.signText;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CELL B-04', w * 0.5, h * 0.52, w - 36);
    }, { width: 512, height: 192, roughness: 0.48, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cold_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cell_concrete) matByName.mat_cell_concrete.color.set(p.concrete);
        if (matByName.mat_cell_concrete_trim) matByName.mat_cell_concrete_trim.color.set(p.concreteTrim);
        if (matByName.mat_cell_steel) matByName.mat_cell_steel.color.set(p.steel);
        if (matByName.mat_cell_dark_iron) matByName.mat_cell_dark_iron.color.set(p.darkIron);
        if (matByName.mat_cell_brass) matByName.mat_cell_brass.color.set(p.brass);
        if (matByName.mat_cell_hazard) matByName.mat_cell_hazard.color.set(p.hazard);
        if (matByName.mat_cell_glow) {
            matByName.mat_cell_glow.color.set(g);
            setDayEmissive(matByName.mat_cell_glow, g, 0.30);
            setNightEmissive(matByName.mat_cell_glow, g, 1.65);
        }
    });

    // ---- 1. Primary Structural Concrete Piers, Threshold, Lintel & Cornice (Locked 2.000m Grid) ----
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.pierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.pierW - 0.012, L.dadoH, L.wallD + 0.036, 0.012, 1, L.smoothness);
    const armorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, pierH - L.dadoH - 0.06, L.wallD + 0.022, 0.008, 1, 2.6));
    const topPlateGeo = makeRoundedBox(L.pierW - 0.04, 0.018, L.wallD - 0.04, 0.006, 1, 2.6);

    const pierMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const px = sgn * (L.wallW * 0.5 - L.pierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(px, pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matConcreteTrim);
        dado.position.set(px - sgn * 0.006, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const armor = makeMesh(`pier_steel_jamb_${tag}`, armorGeo, matDarkIron);
        armor.position.set(sgn * (L.openW * 0.5 + 0.042), L.dadoH + (pierH - L.dadoH - 0.06) * 0.5, 0);
        animGroup.add(armor);

        const topPlate = makeMesh(`pier_anchor_plate_${tag}`, topPlateGeo, matDarkIron);
        topPlate.position.set(px, L.wallH - 0.004, 0);
        animGroup.add(topPlate);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    armorGeo.dispose();
    topPlateGeo.dispose();

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }), matConcreteTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const lintel = markNamedPart(makeMesh('wall_lintel_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.openW + 0.02, L.lintelH, L.wallD - 0.02, 0.010, 1, 2.6)), matDarkIron));
    lintel.position.set(0, L.openingTopY + L.lintelH * 0.5, 0);
    animGroup.add(lintel);

    const lintelFlangeBot = makeMesh('lintel_flange_bot', makeRoundedBox(L.openW + 0.04, 0.036, L.wallD + 0.024, 0.006, 1, 2.6), matSteel);
    lintelFlangeBot.position.set(0, L.openingTopY + 0.018, 0);
    animGroup.add(lintelFlangeBot);

    const threshold = markNamedPart(makeMesh('wall_threshold', makeRoundedBox(L.openW, L.threshH, L.wallD - 0.02, 0.008, 1, 2.6), matConcreteTrim));
    threshold.position.set(0, L.threshH * 0.5, 0);
    animGroup.add(threshold);

    const threshPlate = makeMesh('threshold_steel_sill', makeRoundedBox(L.openW - 0.02, 0.016, 0.14, 0.004, 1, 2.6), matDarkIron);
    threshPlate.position.set(0, L.threshH + 0.004, 0);
    animGroup.add(threshPlate);

    mountSurfaceDecal('cell_sign_front', lintel, matSignDecal, [0.46, 0.17], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [-0.22, 0.01]
    });
    mountSurfaceDecal('cell_sign_back', lintel, matSignDecal, [0.46, 0.17], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0.22, 0.01]
    });

    // ---- 2. Lock Mullion Post & Fixed Barred Partition (Right Side of Opening) ----
    const mullionX = -L.openW * 0.5 + L.gateW + L.mullionW * 0.5;
    const mullionH = L.openingTopY - L.threshH + 0.02;
    const mullion = markNamedPart(makeMesh('cell_lock_mullion', bakeConvexEdgeHighlight(makeRoundedBox(L.mullionW, mullionH, 0.11, 0.010, 1, 2.6)), matDarkIron));
    mullion.position.set(mullionX, L.threshH + mullionH * 0.5 - 0.01, 0);
    animGroup.add(mullion);

    const strikeBox = makeMesh('mullion_strike_housing', makeRoundedBox(0.068, 0.24, 0.128, 0.008, 1, 2.6), matSteel);
    strikeBox.position.set(mullionX - 0.022, 1.04, 0);
    animGroup.add(strikeBox);

    const statusLed = makeMesh('mullion_status_led', makeRoundedBox(0.022, 0.022, 0.016, 0.005, 1, 2.4), matGlow, false);
    statusLed.position.set(mullionX, 1.24, 0.058);
    animGroup.add(statusLed);

    const fixedLeftX = mullionX + L.mullionW * 0.5;
    const fixedRightX = L.openW * 0.5;
    const fixedCenterX = (fixedLeftX + fixedRightX) * 0.5;
    const fixedSpanW = fixedRightX - fixedLeftX;

    const fixedRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(fixedSpanW + 0.02, 0.052, 0.072, 0.007, 1, 2.6));
    const fixedRailYs = [L.threshH + 0.16, 1.06, L.openingTopY - 0.16];
    for (let i = 0; i < fixedRailYs.length; i++) {
        const rail = makeMesh(`fixed_bar_rail_${i + 1}`, fixedRailGeo, matDarkIron);
        rail.position.set(fixedCenterX, fixedRailYs[i], 0);
        animGroup.add(rail);
    }
    fixedRailGeo.dispose();

    const makeVerticalBarGeo = (barLen) => makeLatheProfile([
        [0, 0],
        [L.rBar * 1.15, 0],
        [L.rBar * 1.15, 0.022],
        [L.rBar, 0.032],
        [L.rBar, barLen - 0.032],
        [L.rBar * 1.15, barLen - 0.022],
        [L.rBar * 1.15, barLen],
        [0, barLen]
    ], 10);

    const fixedBarLen = L.openingTopY - L.threshH + 0.02;
    const fixedBarGeo = makeVerticalBarGeo(fixedBarLen);
    const collarGeo = makeLatheProfile([
        [0, -0.022], [L.rCollar, -0.022], [L.rCollar * 1.08, 0], [L.rCollar, 0.022], [0, 0.022]
    ], 10);

    const fixedMeshes = [mullion];
    for (let i = 0; i < L.fixedBarCount; i++) {
        const u = (i + 1) / (L.fixedBarCount + 1);
        const bx = fixedLeftX + u * fixedSpanW;
        const bar = makeMesh(`fixed_steel_bar_${i + 1}`, fixedBarGeo, matSteel);
        bar.position.set(bx, L.threshH - 0.01, 0);
        animGroup.add(bar);
        fixedMeshes.push(bar);

        const collar = makeMesh(`fixed_bar_collar_${i + 1}`, collarGeo, matDarkIron);
        collar.position.set(bx, 1.06, 0);
        animGroup.add(collar);
    }
    fixedBarGeo.dispose();

    // ---- 3. Upper Transom Grille (Above Gate When Wall Is Tall) ----
    const transomBotY = L.threshH + L.gateH + 0.02;
    const transomH = L.openingTopY - transomBotY;
    const gateLeftX = -L.openW * 0.5;
    const gateRightX = mullionX - L.mullionW * 0.5;
    const gateCenterX = (gateLeftX + gateRightX) * 0.5;

    const transomBeam = makeMesh('gate_transom_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.gateW + 0.03, 0.056, 0.096, 0.008, 1, 2.6)), matDarkIron);
    transomBeam.position.set(gateCenterX, transomBotY + 0.028, 0);
    animGroup.add(transomBeam);

    if (transomH > 0.08) {
        const transBarGeo = makeVerticalBarGeo(transomH);
        for (let i = 0; i < L.gateBarCount; i++) {
            const u = (i + 1) / (L.gateBarCount + 1);
            const tx = gateLeftX + u * L.gateW;
            const tBar = makeMesh(`transom_bar_${i + 1}`, transBarGeo, matSteel);
            tBar.position.set(tx, transomBotY + 0.01, 0);
            animGroup.add(tBar);
        }
        transBarGeo.dispose();
    }

    // ---- 4. Articulated Cell Bar Gate (`door_l_pivot` -> `door_open_offset`) ----
    const hingeX = gateLeftX + 0.032;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, L.threshH + 0.01, 0.028], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const leafW = L.gateW - 0.052;
    const leafH = L.gateH - 0.02;
    const stileW = 0.052;
    const frameD = 0.062;
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, leafH, frameD, 0.008, 1, 2.6));

    const hingeStile = markNamedPart(makeMesh('gate_stile_hinge', stileGeo, matDarkIron));
    hingeStile.position.set(stileW * 0.5, leafH * 0.5, -0.028);
    doorOff.add(hingeStile);

    const latchStile = makeMesh('gate_stile_latch', stileGeo, matDarkIron);
    latchStile.position.set(leafW - stileW * 0.5, leafH * 0.5, -0.028);
    doorOff.add(latchStile);
    stileGeo.dispose();

    const gateRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW - stileW * 1.6, 0.056, frameD + 0.008, 0.008, 1, 2.6));
    const gateRailYs = [0.09, 0.98, leafH - 0.06];
    for (let i = 0; i < gateRailYs.length; i++) {
        const rail = makeMesh(`gate_rail_${i + 1}`, gateRailGeo, matDarkIron);
        rail.position.set(leafW * 0.5, gateRailYs[i], -0.028);
        doorOff.add(rail);
    }
    gateRailGeo.dispose();

    const gateBarGeo = makeVerticalBarGeo(leafH - 0.14);
    for (let i = 0; i < L.gateBarCount; i++) {
        const u = (i + 1) / (L.gateBarCount + 1);
        const bx = stileW + u * (leafW - stileW * 2);
        const bar = makeMesh(`gate_steel_bar_${i + 1}`, gateBarGeo, matSteel);
        bar.position.set(bx, 0.07, -0.028);
        doorOff.add(bar);

        const gCollar = makeMesh(`gate_bar_collar_${i + 1}`, collarGeo, matDarkIron);
        gCollar.position.set(bx, 0.98, -0.028);
        doorOff.add(gCollar);
    }
    gateBarGeo.dispose();
    collarGeo.dispose();

    // Barrel hinges bridging left pier jamb to gate hinge stile
    const hingeKnuckleGeo = makeLatheProfile([
        [0, -0.048], [0.024, -0.048], [0.028, -0.036], [0.028, 0.036], [0.024, 0.048], [0, 0.048]
    ], 10);
    for (const [hi, hy] of [[1, 0.34], [2, leafH * 0.5], [3, leafH - 0.30]]) {
        const knuckle = makeMesh(`gate_hinge_knuckle_${hi}`, hingeKnuckleGeo, matBrass);
        knuckle.position.set(0, hy, 0);
        doorOff.add(knuckle);
    }
    hingeKnuckleGeo.dispose();

    // Heavy riveted deadbolt lock box & articulated lever on gate
    const lockBox = markNamedPart(makeMesh('gate_lock_box', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.24, 0.092, 0.010, 1, 2.6)), matDarkIron));
    lockBox.position.set(leafW - 0.10, 0.98, -0.028);
    doorOff.add(lockBox);

    const keyholePlate = makeMesh('gate_keyhole_plate', makeRoundedBox(0.058, 0.088, 0.104, 0.006, 1, 2.5), matBrass);
    keyholePlate.position.set(leafW - 0.10, 1.00, -0.028);
    doorOff.add(keyholePlate);

    const deadbolt = makeMesh('gate_deadbolt_tongue', makeRoundedBox(0.056, 0.042, 0.032, 0.005, 1, 2.6), matBrass);
    deadbolt.position.set(leafW + 0.012, 0.98, -0.028);
    doorOff.add(deadbolt);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', doorOff, [leafW - 0.13, 0.91, 0.022], {
        role: 'latch_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-45, 0] }, defaultOpenRatio: openAmount > 0.05 ? 0.6 : 0.0
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, openAmount > 0.05 ? -0.45 : 0] });
    const leverArm = makeMesh('gate_lock_lever', makeRoundedBox(0.11, 0.026, 0.028, 0.006, 1, 2.5), matBrass);
    leverArm.position.set(-0.045, 0, 0.012);
    leverOff.add(leverArm);

    // Meal / cuff pass-through slot with hinged steel hatch flap
    const slotFrame = makeMesh('gate_meal_slot_frame', makeRoundedBox(0.28, 0.15, 0.086, 0.008, 1, 2.6), matDarkIron);
    slotFrame.position.set(leafW * 0.42, 0.84, -0.028);
    doorOff.add(slotFrame);

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', doorOff, [leafW * 0.42, 0.78, 0.018], {
        role: 'meal_hatch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 95] }, defaultOpenRatio: 0.0
    }));
    const hatchFlap = makeMesh('gate_meal_hatch_flap', makeRoundedBox(0.24, 0.108, 0.018, 0.005, 1, 2.6), matSteel);
    hatchFlap.position.set(0, 0.054, 0.008);
    hatchPivot.add(hatchFlap);

    const hatchKnob = makeMesh('gate_meal_hatch_knob', makeRoundedBox(0.06, 0.020, 0.022, 0.005, 1, 2.5), matBrass);
    hatchKnob.position.set(0, 0.084, 0.022);
    hatchPivot.add(hatchKnob);

    // ---- 5. Tertiary Industrial Hardware, Conduit, Back Junction Box & Security Bulkhead Light ----
    const rivetGeo = makeLatheProfile([
        [0, 0], [L.rRivet, 0], [L.rRivet, 0.010], [L.rRivet * 0.72, 0.016], [0, 0.016]
    ], 6);
    const rivetXs = [-0.64, -0.32, 0.32, 0.64];
    for (let i = 0; i < rivetXs.length; i++) {
        for (const zSgn of [-1, 1]) {
            const rv = makeMesh(`lintel_rivet_${i + 1}_${zSgn > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
            rv.rotation.x = zSgn * Math.PI * 0.5;
            rv.position.set(rivetXs[i], L.openingTopY + L.lintelH * 0.78, zSgn * (L.wallD * 0.5 - 0.012));
            animGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    // Vertical electrical conduit on right pier (+Z) & maintenance junction box on left pier (-Z) for 4-view richness
    const conduitH = L.wallH - L.dadoH - L.corniceH - 0.08;
    const conduitGeo = makeLatheProfile([
        [0, 0], [L.rConduit, 0], [L.rConduit, conduitH], [0, conduitH]
    ], 8);
    const conduit = makeMesh('pier_conduit_pipe', conduitGeo, matSteel);
    conduit.position.set(L.openW * 0.5 + 0.16, L.dadoH + 0.04, L.wallD * 0.5 + 0.014);
    animGroup.add(conduit);
    conduitGeo.dispose();

    const backJunction = markNamedPart(makeMesh('back_junction_box', makeRoundedBox(0.14, 0.20, 0.072, 0.008, 1, 2.6), matDarkIron));
    backJunction.position.set(-L.openW * 0.5 - 0.14, 1.48, -L.wallD * 0.5 - 0.028);
    animGroup.add(backJunction);

    const backHazardStrip = makeMesh('back_junction_strip', makeRoundedBox(0.11, 0.028, 0.016, 0.004, 1, 2.5), matHazard);
    backHazardStrip.position.set(-L.openW * 0.5 - 0.14, 1.54, -L.wallD * 0.5 - 0.060);
    animGroup.add(backHazardStrip);

    if (L.hasSecurityLight) {
        const lampX = 0.38;
        const lampY = L.openingTopY + L.lintelH * 0.5;
        const lampZ = L.wallD * 0.5 - 0.01;

        const lampBase = markNamedPart(makeMesh('security_lamp_base', makeRoundedBox(0.18, 0.14, 0.056, 0.010, 1, 2.5), matDarkIron));
        lampBase.position.set(lampX, lampY, lampZ + 0.020);
        animGroup.add(lampBase);

        const bulbGeo = makeLatheProfile([
            [0, 0], [L.rBulb * 0.85, 0], [L.rBulb, 0.024], [L.rBulb * 0.82, 0.056], [L.rBulb * 0.40, 0.074], [0, 0.080]
        ], 10);
        const lampBulb = makeMesh('security_lamp_bulb', bulbGeo, matGlow, false);
        lampBulb.rotation.x = Math.PI * 0.5;
        lampBulb.position.set(lampX, lampY, lampZ + 0.036);
        animGroup.add(lampBulb);
        bulbGeo.dispose();

        const domeGeo = makeLatheProfile([
            [0, 0], [L.rBulb * 1.18, 0], [L.rBulb * 1.24, 0.032], [L.rBulb * 1.05, 0.072], [L.rBulb * 0.52, 0.098], [0, 0.106]
        ], 12);
        const lampDome = makeMesh('security_lamp_glass', domeGeo, matGlass, false);
        lampDome.rotation.x = Math.PI * 0.5;
        lampDome.position.set(lampX, lampY, lampZ + 0.038);
        animGroup.add(lampDome);
        domeGeo.dispose();

        const cageRingGeo = new THREE.TorusGeometry(L.rBulb * 1.32, 0.008, 6, 12);
        const cageRing = makeMesh('security_lamp_cage_ring', cageRingGeo, matSteel);
        cageRing.position.set(lampX, lampY, lampZ + 0.096);
        animGroup.add(cageRing);
        cageRingGeo.dispose();

        const cageBarGeo = makeRoundedBox(0.014, 0.15, 0.016, 0.004, 1, 2.5);
        for (const [ci, cx] of [[1, -0.042], [2, 0.042]]) {
            const cBar = makeMesh(`security_lamp_cage_bar_${ci}`, cageBarGeo, matSteel);
            cBar.position.set(lampX + cx, lampY, lampZ + 0.128);
            animGroup.add(cBar);
        }
        cageBarGeo.dispose();
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [L.openW * 0.5 + 0.14, 1.48, L.wallD * 0.5 + 0.010], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierMeshes[0], { name: 'col_pier_left', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([pierMeshes[1], ...fixedMeshes], { name: 'col_fixed_right', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([lintel, cornice], { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorOff, { name: 'col_gate_leaf', type: 'box', parentNode: doorOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}