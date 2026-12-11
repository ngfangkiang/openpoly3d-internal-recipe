// Asset: pulley_cable_tower | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Blueprint: Single-column commercial gym pulley cable tower with cast-iron weight stack,
// sliding carriage (prismatic_slide), swiveling pulley stirrup (lever_pivot), and optional lat boom.

export const meta = {
    id: 'pulley_cable_tower',
    name: 'Pulley Cable Tower',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gym_equipment', 'cable_pulley', 'adjustable_carriage'],
    sceneTags: ['gym', 'fitness', 'pulley', 'cable_tower', 'weight_stack', 'industrial', 'workout'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'matte_crimson', options: ['matte_crimson', 'studio_slate', 'cobalt_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plateCount: { type: 'number', group: 'proportion', default: 10, min: 6, max: 14, step: 2 },
        hasTopLatBar: { type: 'boolean', group: 'structure', default: true },
        carriageHeight: { type: 'number', group: 'state', default: 0.55, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Crimson Tower', values: { colorway: 'matte_crimson', accentColor: '', plateCount: 10, hasTopLatBar: true, carriageHeight: 0.55, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Studio Stack', values: { colorway: 'studio_slate', accentColor: '', plateCount: 6, hasTopLatBar: false, carriageHeight: 0.25, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Pro Lat Tower', values: { colorway: 'cobalt_iron', accentColor: '', plateCount: 14, hasTopLatBar: true, carriageHeight: 0.85, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Gym Active', values: { colorway: 'matte_crimson', accentColor: '#00E5FF', plateCount: 12, hasTopLatBar: true, carriageHeight: 0.40, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Wall Column', values: { colorway: 'studio_slate', accentColor: '#FF9E2C', plateCount: 8, hasTopLatBar: false, carriageHeight: 0.70, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['adjustable_weight_bench', 'olympic_barbell_rack', 'commercial_treadmill', 'hex_dumbbell_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['matte_crimson', 'studio_slate', 'cobalt_iron'], 'matte_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plateCount = clampInt(options.plateCount, 6, 14, 10);
    const hasTopLatBar = options.hasTopLatBar !== undefined ? Boolean(options.hasTopLatBar) : true;
    const carriageHeight = clamp(options.carriageHeight, 0.0, 1.0, 0.55);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, plateCount, hasTopLatBar, carriageHeight, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        matte_crimson: { frame: '#343A44', shroud: '#262B34', iron: '#454C58', accent: '#C93B4B', chrome: '#C8D3DE', rubber: '#22252B', glow: '#FF5252' },
        studio_slate: { frame: '#4A5260', shroud: '#2E343E', iron: '#3B424D', accent: '#D4A24C', chrome: '#D4DEE8', rubber: '#20242A', glow: '#FF9E2C' },
        cobalt_iron: { frame: '#2E3B4E', shroud: '#232C3B', iron: '#46505E', accent: '#2F6FD6', chrome: '#CFD9E4', rubber: '#1F2329', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.matte_crimson;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const towerH = 2.16 * S;
    const trolleyMinY = 0.42 * S;
    const trolleyMaxY = towerH - 0.36 * S;
    const L = strictLayout({
        S,
        towerH,
        baseW: 0.86 * S,
        baseD: 0.92 * S,
        footH: 0.028 * S,
        railH: 0.070 * S,
        railW: 0.068 * S,
        rearZ: -0.34 * S,
        stackZ: -0.16 * S,
        frontColZ: 0.18 * S,
        frontFootZ: 0.42 * S,
        rearColX: 0.24 * S,
        colW: 0.074 * S,
        frontColW: 0.088 * S,
        frontColD: 0.088 * S,
        crownY: towerH - 0.085 * S,
        crownH: 0.13 * S,
        topPulleyY: towerH - 0.19 * S,
        lowPulleyY: 0.19 * S,
        rPulley: 0.066 * S,
        rGuideRod: 0.014 * S,
        rCable: 0.0055 * S,
        plateCount,
        plateW: 0.34 * S,
        plateH: 0.044 * S,
        plateD: 0.145 * S,
        plateGap: 0.004 * S,
        platePitch: 0.048 * S,
        stackBaseY: 0.145 * S,
        headPlateH: 0.056 * S,
        trolleyMinY,
        trolleyMaxY,
        trolleyTravel: trolleyMaxY - trolleyMinY,
        carriageY: trolleyMinY + carriageHeight * (trolleyMaxY - trolleyMinY),
        carriagePulleyZ: 0.125 * S,
        boomTipZ: 0.56 * S,
        boomPulleyY: towerH - 0.18 * S,
        hasTopLatBar: hasTopLatBar ? 1 : 0
    });

    const smooth = roleProfile.smoothness || 2.55;
    const matFrame = makeMat('mat_tower_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.38, hdrMetalness: 0.68,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matShroud = makeMat('mat_tower_shroud', 'secondary_trim', {
        color: pal.shroud, roughness: 0.52, metalness: 0.30, hdrMetalness: 0.56,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_tower_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.68, metalness: 0.34, hdrMetalness: 0.60, microKind: 'metal'
    });
    const matChrome = makeMat('mat_tower_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPulley = makeMat('mat_tower_pulley', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matAccent = makeMat('mat_tower_accent', 'metal_hardware', {
        color: accentHex, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_tower_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.matte_crimson;
        const a = rHex(applied.accentColor, p.accent);
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_frame) matByName.mat_tower_frame.color.set(p.frame);
        if (matByName.mat_tower_shroud) matByName.mat_tower_shroud.color.set(p.shroud);
        if (matByName.mat_tower_iron) matByName.mat_tower_iron.color.set(p.iron);
        if (matByName.mat_tower_accent) matByName.mat_tower_accent.color.set(a);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.25);
            setNightEmissive(matByName.mat_tower_glow, g, 1.55);
        }
    });

    // ---- 1. Heavy H-Frame Base, Outriggers & Rubber Foot Pads ----
    const baseGroup = animGroup;
    const railCenterY = L.footH + L.railH * 0.5;
    const rearBeam = markNamedPart(makeMesh(
        'tower_base_rear_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.railH, L.railW, 0.012 * S, 2, smooth)),
        matFrame
    ));
    rearBeam.position.set(0, railCenterY, L.rearZ);
    baseGroup.add(rearBeam);

    const midBeam = makeMesh(
        'tower_base_mid_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.72, L.railH - 0.008 * S, L.railW, 0.010 * S, 2, smooth)),
        matFrame
    );
    midBeam.position.set(0, railCenterY, L.frontColZ);
    baseGroup.add(midBeam);

    const sideRailLen = L.frontColZ - L.rearZ + 0.02 * S;
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH - 0.012 * S, sideRailLen, 0.010 * S, 2, smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`tower_base_side_rail_${tag}`, sideRailGeo, matFrame);
        rail.position.set(sgn * L.rearColX, railCenterY, (L.rearZ + L.frontColZ) * 0.5);
        baseGroup.add(rail);
    }
    sideRailGeo.dispose();

    const frontSpine = makeMesh(
        'tower_base_front_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frontColW + 0.02 * S, L.railH - 0.010 * S, L.frontFootZ - L.frontColZ + 0.06 * S, 0.010 * S, 2, smooth)),
        matFrame
    );
    frontSpine.position.set(0, railCenterY, (L.frontColZ + L.frontFootZ) * 0.5);
    baseGroup.add(frontSpine);

    const footBrace = markNamedPart(makeMesh(
        'tower_lowrow_footplate',
        makeRoundedBox(0.36 * S, 0.032 * S, 0.14 * S, 0.010 * S, 2, 2.4),
        matRubber
    ));
    footBrace.position.set(0, railCenterY + 0.038 * S, L.frontFootZ - 0.03 * S);
    footBrace.rotation.x = -0.35;
    baseGroup.add(footBrace);

    const padGeo = makeRoundedBox(0.11 * S, L.footH + 0.006 * S, 0.11 * S, 0.008 * S, 1, 2.4);
    const footCoords = [
        ['rl', L.baseW * 0.44, L.rearZ],
        ['rr', -L.baseW * 0.44, L.rearZ],
        ['fl', L.baseW * 0.30, L.frontColZ],
        ['fr', -L.baseW * 0.30, L.frontColZ],
        ['fc', 0, L.frontFootZ]
    ];
    for (const [tag, fx, fz] of footCoords) {
        const pad = makeMesh(`tower_rubber_foot_${tag}`, padGeo, matRubber);
        pad.position.set(fx, L.footH * 0.5, fz);
        baseGroup.add(pad);
    }
    padGeo.dispose();

    const stackPlinth = makeMesh(
        'tower_stack_plinth',
        makeRoundedBox(L.plateW + 0.08 * S, 0.056 * S, L.plateD + 0.08 * S, 0.012 * S, 2, smooth),
        matShroud
    );
    stackPlinth.position.set(0, L.footH + L.railH - 0.004 * S, L.stackZ);
    baseGroup.add(stackPlinth);

    // ---- 2. Structural Uprights, Shroud Panels & Chrome Guide Rods ----
    const colH = L.crownY - (L.footH + L.railH * 0.5);
    const colCenterY = (L.footH + L.railH * 0.5) + colH * 0.5;
    const rearColGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, colH, L.colW, 0.012 * S, 2, smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const col = markNamedPart(makeMesh(`tower_rear_upright_${tag}`, rearColGeo, matFrame));
        col.position.set(sgn * L.rearColX, colCenterY, L.rearZ + 0.02 * S);
        baseGroup.add(col);
    }
    rearColGeo.dispose();

    const frontCol = markNamedPart(makeMesh(
        'tower_front_carriage_column',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frontColW, colH, L.frontColD, 0.014 * S, 2, smooth)),
        matChrome
    ));
    frontCol.position.set(0, colCenterY, L.frontColZ);
    baseGroup.add(frontCol);

    const matIndexStrip = makeCanvasDecal('mat_tower_index_strip', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.textAlign = 'center';
        for (let i = 1; i <= 14; i++) {
            const py = h - (i / 15) * h;
            ctx2d.fillStyle = '#525964';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, py, 6, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = i % 2 === 0 ? accentHex : '#DCE4EC';
            ctx2d.fillText(String(i), w * 0.24, py + 7, w * 0.35);
        }
    }, { width: 128, height: 512, roughness: 0.42, metalness: 0.20 });
    mountSurfaceDecal('tower_height_numbers', frontCol, matIndexStrip, [0.056 * S, colH * 0.80], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: baseGroup
    });

    // Rear perforated shroud + louvers for rich BACK 3/4 view
    const shroudH = colH * 0.86;
    const shroudY = L.stackBaseY + shroudH * 0.5;
    const rearShroud = markNamedPart(makeMesh(
        'tower_rear_shroud',
        makeRecessedPanel(L.rearColX * 2 - L.colW * 0.65, shroudH, 0.036 * S, 0.032 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }),
        matShroud
    ));
    rearShroud.position.set(0, shroudY, L.rearZ + 0.02 * S);
    baseGroup.add(rearShroud);

    const louverGeo = makeRoundedBox(L.rearColX * 1.48, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.5);
    for (let lv = 0; lv < 5; lv++) {
        const slat = makeMesh(`tower_rear_louver_${lv + 1}`, louverGeo, matFrame);
        slat.position.set(0, shroudY + shroudH * 0.24 - lv * 0.046 * S, L.rearZ - 0.008 * S);
        slat.rotation.x = 0.28;
        baseGroup.add(slat);
    }
    louverGeo.dispose();

    // Side protective shrouds with exercise placard on +X
    const sideShroudGeo = makeRecessedPanel(0.032 * S, shroudH * 0.92, 0.28 * S, 0.028 * S, 0.014 * S, 0.005 * S, { upAxis: '+x' });
    const sideShroudL = markNamedPart(makeMesh('tower_side_shroud_l', sideShroudGeo, matShroud));
    sideShroudL.position.set(L.rearColX + 0.008 * S, shroudY, L.stackZ - 0.03 * S);
    baseGroup.add(sideShroudL);
    sideShroudGeo.dispose();

    const sideShroudRGeo = makeRecessedPanel(0.032 * S, shroudH * 0.92, 0.28 * S, 0.028 * S, 0.014 * S, 0.005 * S, { upAxis: '-x' });
    const sideShroudR = markNamedPart(makeMesh('tower_side_shroud_r', sideShroudRGeo, matShroud));
    sideShroudR.position.set(-(L.rearColX + 0.008 * S), shroudY, L.stackZ - 0.03 * S);
    baseGroup.add(sideShroudR);
    sideShroudRGeo.dispose();

    const matPlacard = makeCanvasDecal('mat_tower_placard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = accentHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = accentHex;
        ctx2d.fillRect(18, 18, w - 36, 46);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CABLE PULLEY TOWER', w * 0.5, 49, w - 48);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 16px sans-serif';
        ctx2d.fillText('1. SET CARRIAGE PIN', w * 0.5, 110, w - 44);
        ctx2d.fillText('2. SELECT STACK LOAD', w * 0.5, 152, w - 44);
        ctx2d.fillText('3. ENGAGE CORE & PULL', w * 0.5, 194, w - 44);
        ctx2d.fillStyle = '#9AA6B4';
        ctx2d.font = '14px sans-serif';
        ctx2d.fillText('MAX LOAD: 120 KG / 265 LB', w * 0.5, 250, w - 44);
    }, { width: 256, height: 320, roughness: 0.34, metalness: 0.12 });
    mountSurfaceDecal('tower_exercise_placard', sideShroudL, matPlacard, [0.20 * S, 0.25 * S], {
        face: '+x', offsetUV: [0, 0.18 * S], surfaceOffset: 0.005 * S, parent: baseGroup
    });

    // Twin chrome guide rods + bottom rubber bumpers
    const rodH = L.crownY - L.stackBaseY;
    const rodGeo = makeLatheProfile([[0, 0], [L.rGuideRod, 0], [L.rGuideRod, rodH], [0, rodH]], 10);
    const bumperGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.030 * S, 0.028 * S], [0, 0.028 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rod = makeMesh(`tower_guide_rod_${tag}`, rodGeo, matChrome);
        rod.position.set(sgn * 0.11 * S, L.stackBaseY - 0.02 * S, L.stackZ);
        const bmp = makeMesh(`tower_stack_bumper_${tag}`, bumperGeo, matRubber);
        bmp.position.set(sgn * 0.11 * S, L.stackBaseY - 0.024 * S, L.stackZ);
        baseGroup.add(rod, bmp);
    }
    rodGeo.dispose();
    bumperGeo.dispose();

    // ---- 3. Cast-Iron Weight Stack & Asymmetric Selector Pin ----
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.008 * S, 1, 2.5));
    for (let i = 0; i < plateCount; i++) {
        const py = L.stackBaseY + L.plateH * 0.5 + i * L.platePitch;
        const plate = makeMesh(`tower_weight_plate_${i + 1}`, plateGeo, i === plateCount - 1 ? matAccent : matIron);
        plate.position.set(0, py, L.stackZ);
        baseGroup.add(plate);
    }
    plateGeo.dispose();

    const stackTopY = L.stackBaseY + plateCount * L.platePitch;
    const headPlate = markNamedPart(makeMesh(
        'tower_selector_head_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plateW * 0.92, L.headPlateH, L.plateD * 0.94, 0.010 * S, 2, 2.5)),
        matShroud
    ));
    headPlate.position.set(0, stackTopY + L.headPlateH * 0.5, L.stackZ);
    baseGroup.add(headPlate);

    const pinRow = Math.min(plateCount - 2, Math.max(2, Math.floor(plateCount * 0.5)));
    const pinY = L.stackBaseY + L.plateH * 0.5 + pinRow * L.platePitch;
    const pinGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.06 * S], [0.028 * S, 0.065 * S], [0.028 * S, 0.095 * S], [0, 0.098 * S]], 10);
    pinGeo.rotateX(Math.PI * 0.5);
    const selectorPin = markNamedPart(makeMesh('tower_weight_selector_pin', pinGeo, matAccent));
    selectorPin.position.set(0, pinY, L.stackZ + L.plateD * 0.5 - 0.01 * S);
    baseGroup.add(selectorPin);
    pinGeo.dispose();

    // ---- 4. Top Crown Header, Digital Readout & Overhead Pulley Bridge ----
    const crownD = (L.frontColZ - L.rearZ) + 0.14 * S;
    const crownZ = (L.rearZ + L.frontColZ) * 0.5;
    const crownCap = markNamedPart(makeMesh(
        'tower_crown_header',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rearColX * 2 + 0.14 * S, L.crownH, crownD, 0.018 * S, 2, smooth)),
        matFrame
    ));
    crownCap.position.set(0, L.crownY, crownZ);
    baseGroup.add(crownCap);

    const ledStrip = makeMesh(
        'tower_crown_led_strip',
        makeRoundedBox(L.rearColX * 1.4, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5),
        matGlow,
        false
    );
    ledStrip.position.set(0, L.crownY + L.crownH * 0.28, crownZ + crownD * 0.5 + 0.002 * S);
    baseGroup.add(ledStrip);

    const matDisplay = makeCanvasDecal('mat_tower_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(`${plateCount * 5} KG`, w * 0.5, h * 0.52, w - 32);
        ctx2d.fillStyle = '#C8D6E5';
        ctx2d.font = 'bold 16px sans-serif';
        ctx2d.fillText('RATIO 2:1  //  READY', w * 0.5, h * 0.80, w - 32);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.16, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    mountSurfaceDecal('tower_crown_display', crownCap, matDisplay, [0.24 * S, 0.072 * S], {
        face: '+z', offsetUV: [0, -0.012 * S], surfaceOffset: 0.005 * S, parent: baseGroup
    });

    // Reusable V-groove pulley sheave (axle along local X -> aoAxis: 'radial_x')
    const sheaveGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rPulley, -0.018 * S],
        [L.rPulley, -0.010 * S],
        [L.rPulley * 0.78, 0],
        [L.rPulley, 0.010 * S],
        [L.rPulley, 0.018 * S],
        [0, 0.018 * S]
    ], 16);
    sheaveGeo.rotateZ(Math.PI * 0.5);

    const clevisCheekGeo = makeRoundedBox(0.012 * S, 0.12 * S, 0.08 * S, 0.004 * S, 1, 2.5);
    const pulleyLocations = [
        ['top_rear', 0, L.topPulleyY, L.stackZ],
        ['top_front', 0, L.topPulleyY, L.frontColZ + 0.04 * S],
        ['low_row', 0, L.lowPulleyY, L.frontColZ + L.carriagePulleyZ]
    ];
    for (const [tag, px, py, pz] of pulleyLocations) {
        const wheel = markNamedPart(makeMesh(`tower_pulley_${tag}`, sheaveGeo, matPulley));
        wheel.position.set(px, py, pz);
        baseGroup.add(wheel);
        for (const sgn of [-1, 1]) {
            const cheek = makeMesh(`tower_clevis_${tag}_${sgn > 0 ? 'l' : 'r'}`, clevisCheekGeo, matShroud);
            cheek.position.set(px + sgn * 0.028 * S, py + (tag === 'low_row' ? -0.02 * S : 0.03 * S), pz);
            baseGroup.add(cheek);
        }
    }

    // ---- 5. Sliding Adjustable Pulley Carriage (prismatic_slide) & Swiveling Handle (lever_pivot) ----
    const carriagePivot = markNamedPart(mountPivotAtLocal('drawer_carriage_pivot', baseGroup, [0, L.trolleyMinY, L.frontColZ], {
        role: 'carriage_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.trolleyTravel] }, defaultOpenRatio: carriageHeight
    }));
    const carriageOff = makeOffsetGroup(carriagePivot, 'carriage_slide_offset', {
        pos: [0, carriageHeight * L.trolleyTravel, 0]
    });

    const trolleySleeve = markNamedPart(makeMesh(
        'tower_carriage_sleeve',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frontColW + 0.044 * S, 0.19 * S, L.frontColD + 0.044 * S, 0.014 * S, 2, smooth)),
        matFrame
    ));
    carriageOff.add(trolleySleeve);

    const pullPinGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.045 * S], [0.026 * S, 0.052 * S], [0.026 * S, 0.088 * S], [0, 0.092 * S]], 10);
    pullPinGeo.rotateZ(-Math.PI * 0.5);
    const carriagePin = makeMesh('tower_carriage_pop_pin', pullPinGeo, matAccent);
    carriagePin.position.set(L.frontColW * 0.5 + 0.015 * S, 0.03 * S, 0);
    carriageOff.add(carriagePin);
    pullPinGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', carriageOff, [0, 0, L.carriagePulleyZ], {
        role: 'pulley_swivel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-75, 75] }
    }));
    const swivelArm = makeMesh(
        'tower_carriage_swivel_bracket',
        makeRoundedBox(0.068 * S, 0.11 * S, 0.12 * S, 0.010 * S, 2, smooth),
        matShroud
    );
    swivelArm.position.set(0, 0, -0.045 * S);
    const carriagePulley = markNamedPart(makeMesh('tower_pulley_carriage', sheaveGeo, matPulley));
    leverPivot.add(swivelArm, carriagePulley);

    // Rubber stopper ball + ergonomic D-ring stirrup handle hanging from swivel pulley
    const stopBall = makeMesh('tower_cable_stopper', new THREE.SphereGeometry(0.026 * S, 10, 8), matRubber);
    stopBall.position.set(0, -0.065 * S, 0.068 * S);
    const stirrupGeo = makeTaperedTube([
        [0, -0.075 * S, 0.075 * S],
        [0.065 * S, -0.14 * S, 0.11 * S],
        [0.065 * S, -0.22 * S, 0.12 * S],
        [-0.065 * S, -0.22 * S, 0.12 * S],
        [-0.065 * S, -0.14 * S, 0.11 * S],
        [0, -0.075 * S, 0.075 * S]
    ], 0.008 * S, 18, 8);
    const stirrup = makeMesh('tower_stirrup_frame', stirrupGeo, matChrome);
    const gripGeo = makeLatheProfile([[0, -0.058 * S], [0.016 * S, -0.058 * S], [0.018 * S, 0], [0.016 * S, 0.058 * S], [0, 0.058 * S]], 10);
    gripGeo.rotateZ(Math.PI * 0.5);
    const stirrupGrip = markNamedPart(makeMesh('tower_stirrup_grip', gripGeo, matRubber));
    stirrupGrip.position.set(0, -0.22 * S, 0.12 * S);
    leverPivot.add(stopBall, stirrup, stirrupGrip);
    stirrupGeo.dispose();
    gripGeo.dispose();

    // ---- 6. Continuous Coated Steel Cable Routing ----
    makeStrutBetween('tower_cable_stack_rise', [0, stackTopY + L.headPlateH - 0.01 * S, L.stackZ], [0, L.topPulleyY, L.stackZ], L.rCable, matRubber, { parent: baseGroup, embed: 0.005 * S });
    makeStrutBetween('tower_cable_crown_span', [0, L.topPulleyY + L.rPulley * 0.88, L.stackZ], [0, L.topPulleyY + L.rPulley * 0.88, L.frontColZ + 0.04 * S], L.rCable, matRubber, { parent: baseGroup, embed: 0.005 * S });
    makeStrutBetween('tower_cable_front_upper', [0, L.topPulleyY, L.frontColZ + 0.095 * S], [0, L.carriageY + 0.03 * S, L.frontColZ + L.carriagePulleyZ], L.rCable, matRubber, { parent: baseGroup, embed: 0.005 * S });
    makeStrutBetween('tower_cable_front_lower', [0, L.carriageY - 0.03 * S, L.frontColZ + L.carriagePulleyZ], [0, L.lowPulleyY, L.frontColZ + L.carriagePulleyZ], L.rCable, matRubber, { parent: baseGroup, embed: 0.005 * S });

    // ---- 7. Optional Overhead Lat-Pulldown Boom, Wide Lat Bar & Pull-Up Horns ----
    let boomMesh = null;
    if (hasTopLatBar) {
        const boomLen = L.boomTipZ - L.frontColZ + 0.08 * S;
        boomMesh = markNamedPart(makeMesh(
            'tower_lat_overhead_boom',
            bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.082 * S, boomLen, 0.012 * S, 2, smooth)),
            matFrame
        ));
        boomMesh.position.set(0, L.crownY, (L.frontColZ + L.boomTipZ) * 0.5);
        baseGroup.add(boomMesh);

        makeStrutBetween(
            'tower_lat_boom_gusset',
            [0, L.crownY - 0.24 * S, L.frontColZ + 0.02 * S],
            [0, L.crownY - 0.02 * S, L.frontColZ + 0.24 * S],
            0.022 * S, matFrame, { parent: baseGroup, embed: 0.02 * S }
        );

        const boomPulley = markNamedPart(makeMesh('tower_pulley_lat_boom', sheaveGeo, matPulley));
        boomPulley.position.set(0, L.boomPulleyY, L.boomTipZ - 0.04 * S);
        baseGroup.add(boomPulley);
        for (const sgn of [-1, 1]) {
            const cheek = makeMesh(`tower_clevis_boom_${sgn > 0 ? 'l' : 'r'}`, clevisCheekGeo, matShroud);
            cheek.position.set(sgn * 0.028 * S, L.boomPulleyY + 0.04 * S, L.boomTipZ - 0.04 * S);
            baseGroup.add(cheek);
        }

        makeStrutBetween('tower_cable_boom_span', [0, L.topPulleyY + L.rPulley * 0.85, L.frontColZ + 0.04 * S], [0, L.boomPulleyY + L.rPulley * 0.85, L.boomTipZ - 0.04 * S], L.rCable, matRubber, { parent: baseGroup });
        const latDropY = L.boomPulleyY - 0.25 * S;
        makeStrutBetween('tower_cable_lat_drop', [0, L.boomPulleyY, L.boomTipZ - 0.04 * S], [0, latDropY, L.boomTipZ - 0.04 * S], L.rCable, matRubber, { parent: baseGroup });

        const latStop = makeMesh('tower_lat_stopper', new THREE.SphereGeometry(0.026 * S, 10, 8), matRubber);
        latStop.position.set(0, latDropY + 0.04 * S, L.boomTipZ - 0.04 * S);
        baseGroup.add(latStop);

        const latBarGeo = makeTaperedTube([
            [-0.44 * S, latDropY - 0.07 * S, L.boomTipZ - 0.04 * S],
            [-0.24 * S, latDropY, L.boomTipZ - 0.04 * S],
            [0, latDropY, L.boomTipZ - 0.04 * S],
            [0.24 * S, latDropY, L.boomTipZ - 0.04 * S],
            [0.44 * S, latDropY - 0.07 * S, L.boomTipZ - 0.04 * S]
        ], 0.014 * S, 20, 8);
        const latBar = markNamedPart(makeMesh('tower_lat_pulldown_bar', latBarGeo, matChrome));
        baseGroup.add(latBar);
        latBarGeo.dispose();

        const latGripGeo = makeLatheProfile([[0, -0.09 * S], [0.019 * S, -0.09 * S], [0.019 * S, 0.09 * S], [0, 0.09 * S]], 10);
        latGripGeo.rotateZ(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const grip = makeMesh(`tower_lat_grip_${sgn > 0 ? 'l' : 'r'}`, latGripGeo, matRubber);
            grip.position.set(sgn * 0.34 * S, latDropY - 0.036 * S, L.boomTipZ - 0.04 * S);
            grip.rotation.z = -sgn * 0.34;
            baseGroup.add(grip);

            // Angled pull-up horn grips flanking the crown
            const hornGeo = makeTaperedTube([
                [sgn * 0.24 * S, L.crownY, L.frontColZ + 0.02 * S],
                [sgn * 0.36 * S, L.crownY + 0.03 * S, L.frontColZ + 0.14 * S],
                [sgn * 0.42 * S, L.crownY + 0.01 * S, L.frontColZ + 0.26 * S]
            ], 0.016 * S, 12, 8);
            baseGroup.add(makeMesh(`tower_pullup_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matRubber));
            hornGeo.dispose();
        }
        latGripGeo.dispose();
    }

    sheaveGeo.dispose();
    clevisCheekGeo.dispose();

    // ---- 8. Asymmetric Side Accessory Hook & Coiled Tricep Rope (-X) ----
    const hookPlate = makeMesh('tower_accessory_hook_plate', makeRoundedBox(0.022 * S, 0.14 * S, 0.06 * S, 0.005 * S, 1, 2.5), matAccent);
    hookPlate.position.set(-(L.rearColX + 0.032 * S), 1.32 * S, L.stackZ + 0.06 * S);
    const hookPeg = makeMesh('tower_accessory_hook_peg', makeRoundedBox(0.075 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5), matChrome);
    hookPeg.position.set(-(L.rearColX + 0.065 * S), 1.33 * S, L.stackZ + 0.06 * S);
    baseGroup.add(hookPlate, hookPeg);

    const ropeGeo = makeTaperedTube([
        [-(L.rearColX + 0.075 * S), 1.32 * S, L.stackZ + 0.06 * S],
        [-(L.rearColX + 0.095 * S), 1.18 * S, L.stackZ + 0.11 * S],
        [-(L.rearColX + 0.088 * S), 0.98 * S, L.stackZ + 0.13 * S]
    ], 0.014 * S, 14, 8);
    const ropeEnd = makeMesh('tower_tricep_rope_end', makeRoundedBox(0.042 * S, 0.048 * S, 0.042 * S, 0.008 * S, 1, 2.4), matRubber);
    ropeEnd.position.set(-(L.rearColX + 0.088 * S), 0.96 * S, L.stackZ + 0.13 * S);
    baseGroup.add(makeMesh('tower_tricep_rope', ropeGeo, matRubber), ropeEnd);
    ropeGeo.dispose();

    // Chunky structural hex bolts on base frame
    const boltGeo = makeRoundedBox(0.026 * S, 0.018 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [L.rearZ, L.frontColZ]) {
            const bolt = makeMesh(`tower_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * L.rearColX, railCenterY + L.railH * 0.5 + 0.006 * S, sz);
            baseGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('interior_socket', leverPivot, [0, -0.22 * S, 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('slot_1', baseGroup, [-(L.rearColX + 0.08 * S), 1.33 * S, L.stackZ + 0.06 * S], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', baseGroup, [0, L.crownY + L.crownH * 0.5, crownZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([rearBeam, frontSpine, stackPlinth], { name: 'col_tower_base', type: 'box', parentNode: baseGroup, layer: 'prop' });
    addAutoCollider([rearShroud, frontCol, crownCap], { name: 'col_tower_column', type: 'box', parentNode: baseGroup, layer: 'prop' });
    if (boomMesh) {
        addAutoCollider(boomMesh, { name: 'col_tower_lat_boom', type: 'box', parentNode: baseGroup, layer: 'prop' });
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