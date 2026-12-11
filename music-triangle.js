// Asset: music_triangle | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Orchestral percussion triangle stand with resonant open-corner steel bar, swinging suspension pivot, felt beater tray, sliding drawer & optional stage lamp.

export const meta = {
    id: 'music_triangle',
    name: 'Concert Percussion Triangle',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['percussion_instrument', 'openable_drawer', 'surface_placement'],
    sceneTags: ['triangle', 'percussion', 'music', 'stage', 'orchestra', 'stand', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'concert_brass', options: ['concert_brass', 'studio_chrome', 'midnight_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        triangleSize: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.03 },
        hasStageLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Concert Brass Stand', values: { colorway: 'concert_brass', accentColor: '', triangleSize: 0.24, hasStageLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Practice Rig', values: { colorway: 'studio_chrome', accentColor: '', triangleSize: 0.18, hasStageLamp: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Symphony Grand Open', values: { colorway: 'concert_brass', accentColor: '', triangleSize: 0.30, hasStageLamp: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Orchestra Pit Night', values: { colorway: 'midnight_ebony', accentColor: '#FF9E2C', triangleSize: 0.24, hasStageLamp: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimal Chrome Studio', values: { colorway: 'studio_chrome', accentColor: '#00E5FF', triangleSize: 0.27, hasStageLamp: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['music_stage_mic_stand', 'concert_music_lectern', 'orchestral_snare_stand', 'stage_monitor_wedge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['concert_brass', 'studio_chrome', 'midnight_ebony'], 'concert_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const triangleSize = clamp(options.triangleSize, 0.18, 0.30, 0.24);
    const hasStageLamp = options.hasStageLamp !== undefined ? Boolean(options.hasStageLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, triangleSize, hasStageLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        concert_brass: { wood: '#7A4F2B', frame: '#2E333B', hardware: '#D4A24C', steel: '#DCE4EC', felt: '#8F2D3A', cord: '#FFF6E5', glow: '#FF9E2C' },
        studio_chrome: { wood: '#B8956A', frame: '#3A414A', hardware: '#B8C4D0', steel: '#E6EEF5', felt: '#2F6FD6', cord: '#2E333B', glow: '#00E5FF' },
        midnight_ebony: { wood: '#353A44', frame: '#22262E', hardware: '#D4A24C', steel: '#CFD8E2', felt: '#3B8C5A', cord: '#E2C285', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.concert_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const triSide = triangleSize * S;
    const triH = triSide * 0.8660254;
    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.4,
        triSide,
        triH,
        rTriBar: 0.0085 * S,
        rMastLow: 0.022 * S,
        rMastHigh: 0.015 * S,
        rHub: 0.056 * S,
        rFoot: 0.024 * S,
        legSpread: 0.28 * S,
        hubY: 0.14 * S,
        trayTopY: 0.76 * S,
        trayW: 0.44 * S,
        trayH: 0.095 * S,
        trayD: 0.30 * S,
        mastZ: -0.10 * S,
        mastTopY: 1.25 * S,
        boomZ: 0.055 * S,
        clipY: 1.20 * S,
        cordLen: 0.048 * S,
        drawerW: 0.34 * S,
        drawerH: 0.056 * S,
        drawerD: 0.22 * S,
        drawerStroke: 0.15 * S,
        rBeater: 0.0048 * S,
        beaterLen: 0.22 * S
    });

    const matWood = makeMat('mat_tri_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matFrame = makeMat('mat_tri_frame', 'primary_surface', { color: pal.frame, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82 });
    const matHardware = makeMat('mat_tri_brass', 'metal_hardware', { color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_tri_steel', 'metal_hardware', { color: pal.steel, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92, clearcoat: 0.35, clearcoatRoughness: 0.14 });
    const matFelt = makeMat('mat_tri_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matRubber = makeMat('mat_tri_rubber', 'secondary_trim', { color: '#242830', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matCord = makeMat('mat_tri_cord', 'cloth_accent', { color: pal.cord, roughness: 0.80, metalness: 0.02, microKind: 'woven_basket' });
    const matGlow = makeMat('mat_tri_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueDecal = makeCanvasDecal('mat_tri_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B241A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5B964';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F6DDA0';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CONCERT TRIANGLE', w * 0.5, h * 0.38, w - 36);
        ctx.fillStyle = '#D4A24C';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('SERIES I · 440 Hz STEEL', w * 0.5, h * 0.70, w - 36);
    }, { width: 512, height: 128, roughness: 0.28, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.concert_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tri_wood) matByName.mat_tri_wood.color.set(p.wood);
        if (matByName.mat_tri_frame) matByName.mat_tri_frame.color.set(p.frame);
        if (matByName.mat_tri_brass) matByName.mat_tri_brass.color.set(p.hardware);
        if (matByName.mat_tri_steel) matByName.mat_tri_steel.color.set(p.steel);
        if (matByName.mat_tri_felt) matByName.mat_tri_felt.color.set(p.felt);
        if (matByName.mat_tri_cord) matByName.mat_tri_cord.color.set(p.cord);
        if (matByName.mat_tri_glow) {
            matByName.mat_tri_glow.color.set(g);
            setDayEmissive(matByName.mat_tri_glow, g, 0.22);
            setNightEmissive(matByName.mat_tri_glow, g, 1.55);
        }
    });

    // ---- 1. Weighted Tripod Base & Telescoping Percussion Mast ----
    const hubGeo = makeLatheProfile([
        [0, 0.08 * S], [L.rHub * 0.72, 0.08 * S], [L.rHub, 0.11 * S],
        [L.rHub * 0.94, 0.18 * S], [L.rHub * 0.62, 0.21 * S], [0, 0.21 * S]
    ], 16);
    const tripodHub = markNamedPart(makeMesh('stand_tripod_hub', hubGeo, matFrame));
    tripodHub.position.set(0, 0, L.mastZ);
    animGroup.add(tripodHub);
    hubGeo.dispose();

    const hubCollarGeo = makeLatheProfile([
        [0, 0.20 * S], [L.rMastLow * 1.65, 0.20 * S], [L.rMastLow * 1.72, 0.24 * S],
        [L.rMastLow * 1.45, 0.26 * S], [0, 0.26 * S]
    ], 14);
    const hubCollar = makeMesh('stand_hub_collar', hubCollarGeo, matHardware);
    hubCollar.position.set(0, 0, L.mastZ);
    animGroup.add(hubCollar);
    hubCollarGeo.dispose();

    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 1.05, 0], [L.rFoot, 0.018 * S],
        [L.rFoot * 0.72, 0.036 * S], [0, 0.036 * S]
    ], 12);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
        const fx = Math.cos(ang) * L.legSpread;
        const fz = L.mastZ + Math.sin(ang) * L.legSpread;
        const foot = markNamedPart(makeMesh(`stand_foot_${i + 1}`, footGeo, matRubber));
        foot.position.set(fx, 0, fz);
        animGroup.add(foot);
        makeStrutBetween(
            `stand_tripod_leg_${i + 1}`,
            [Math.cos(ang) * (L.rHub * 0.7), L.hubY, L.mastZ + Math.sin(ang) * (L.rHub * 0.7)],
            [fx, 0.024 * S, fz],
            [0.016 * S, 0.013 * S], matFrame, { parent: animGroup, embed: 0.014 * S }
        );
        makeStrutBetween(
            `stand_tripod_brace_${i + 1}`,
            [Math.cos(ang) * (L.rHub * 0.5), 0.095 * S, L.mastZ + Math.sin(ang) * (L.rHub * 0.5)],
            [fx * 0.56, 0.068 * S, L.mastZ + (fz - L.mastZ) * 0.56],
            0.008 * S, matHardware, { parent: animGroup, embed: 0.012 * S }
        );
    }
    footGeo.dispose();

    const mastLowGeo = makeLatheProfile([
        [0, 0.18 * S], [L.rMastLow, 0.18 * S], [L.rMastLow, L.trayTopY + 0.02 * S], [0, L.trayTopY + 0.02 * S]
    ], 14);
    const mastLow = markNamedPart(makeMesh('stand_mast_lower', mastLowGeo, matFrame));
    mastLow.position.set(0, 0, L.mastZ);
    animGroup.add(mastLow);
    mastLowGeo.dispose();

    const mastHighGeo = makeLatheProfile([
        [0, L.trayTopY - 0.02 * S], [L.rMastHigh, L.trayTopY - 0.02 * S],
        [L.rMastHigh, L.mastTopY], [0, L.mastTopY]
    ], 14);
    const mastHigh = markNamedPart(makeMesh('stand_mast_upper', mastHighGeo, matSteel));
    mastHigh.position.set(0, 0, L.mastZ);
    animGroup.add(mastHigh);
    mastHighGeo.dispose();

    const clutchGeo = makeLatheProfile([
        [0, L.trayTopY + 0.01 * S], [L.rMastLow * 1.42, L.trayTopY + 0.01 * S],
        [L.rMastLow * 1.48, L.trayTopY + 0.055 * S], [L.rMastHigh * 1.35, L.trayTopY + 0.075 * S], [0, L.trayTopY + 0.075 * S]
    ], 14);
    const mastClutch = makeMesh('stand_height_clutch', clutchGeo, matHardware);
    mastClutch.position.set(0, 0, L.mastZ);
    animGroup.add(mastClutch);
    clutchGeo.dispose();

    const knobGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.017 * S, 0.018 * S], [0.013 * S, 0.032 * S], [0, 0.032 * S]
    ], 10);
    const clutchKnob = makeMesh('stand_clutch_thumbscrew', knobGeo, matRubber);
    clutchKnob.position.set(L.rMastLow * 1.25, L.trayTopY + 0.036 * S, L.mastZ);
    clutchKnob.rotation.z = -Math.PI * 0.5;
    animGroup.add(clutchKnob);

    // ---- 2. Orchestral Percussion Tray, Felt Liner, Plaque & Rear Service Trim ----
    const trayCenterY = L.trayTopY - L.trayH * 0.5;
    const trayBody = markNamedPart(makeMesh(
        'percussion_tray_body',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.024 * S, 0.024 * S, 0.008 * S, { upAxis: '+y' })),
        matWood
    ));
    trayBody.position.set(0, trayCenterY, 0);
    animGroup.add(trayBody);

    const feltMat = makeMesh(
        'percussion_tray_felt',
        makeRoundedBox(L.trayW - 0.058 * S, 0.008 * S, L.trayD - 0.058 * S, 0.004 * S, 1, 2.5),
        matFelt
    );
    feltMat.position.set(0, L.trayTopY - 0.020 * S, 0);
    animGroup.add(feltMat);

    const trayBracket = makeMesh('tray_mast_bracket', makeRoundedBox(0.08 * S, 0.068 * S, 0.095 * S, 0.010 * S, 2, L.smooth), matFrame);
    trayBracket.position.set(0, trayCenterY - 0.02 * S, L.mastZ);
    animGroup.add(trayBracket);

    const rearPanel = makeMesh(
        'tray_rear_service_panel',
        makeRecessedPanel(L.trayW * 0.68, L.trayH * 0.62, 0.018 * S, 0.012 * S, 0.008 * S, 0.004 * S),
        matFrame
    );
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, trayCenterY, -L.trayD * 0.5 - 0.002 * S);
    animGroup.add(rearPanel);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cornerCap = makeMesh(`tray_corner_trim_${tag}`, makeRoundedBox(0.028 * S, L.trayH * 0.82, 0.032 * S, 0.006 * S, 1, 2.5), matHardware);
        cornerCap.position.set(sx * (L.trayW * 0.5 - 0.008 * S), trayCenterY, L.trayD * 0.5 - 0.008 * S);
        const sideRail = makeMesh(`tray_side_rail_${tag}`, makeRoundedBox(0.012 * S, 0.018 * S, L.trayD * 0.72, 0.004 * S, 1, 2.5), matHardware);
        sideRail.position.set(sx * (L.trayW * 0.5 + 0.002 * S), L.trayTopY - 0.018 * S, 0);
        animGroup.add(cornerCap, sideRail);
    }

    const plaqueFrame = makeMesh('tray_front_plaque', makeRoundedBox(0.16 * S, 0.028 * S, 0.010 * S, 0.003 * S, 1, 2.5), matHardware);
    mountOnBounds(plaqueFrame, trayBody, '+z', 0.001 * S, [0, L.trayH * 0.28, 0], animGroup);
    mountSurfaceDecal('tray_plaque_text', plaqueFrame, plaqueDecal, [0.146 * S, 0.022 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // ---- 3. Prismatic Sliding Accessory Drawer (Spare Beaters & Cords) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_beater_pivot', animGroup, [0, trayCenterY - 0.014 * S, L.trayD * 0.5 - 0.006 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_beater_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'beater_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.76, 0.004 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'beater_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.008 * S, 0.016 * S, 0.005 * S, 2, L.smooth)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.004 * S);

    const drawerPull = makeMesh(
        'beater_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5)),
        matHardware
    );
    drawerPull.position.set(0, 0, 0.018 * S);

    const spareBeater = makeMesh('drawer_spare_beater', makeRoundedBox(0.18 * S, 0.009 * S, 0.009 * S, 0.004 * S, 1, 2.5), matHardware);
    spareBeater.position.set(-0.02 * S, -0.008 * S, -L.drawerD * 0.45);
    spareBeater.rotation.y = 0.08;
    drawerOff.add(drawerBox, drawerFront, drawerPull, spareBeater);

    // ---- 4. Cantilevered Boom Arm & Spring-Loaded Triangle Clip ----
    const boomPivotCap = makeMesh('boom_mast_crown', makeRoundedBox(0.056 * S, 0.052 * S, 0.058 * S, 0.012 * S, 2, L.smooth), matFrame);
    boomPivotCap.position.set(0, L.mastTopY - 0.012 * S, L.mastZ);
    animGroup.add(boomPivotCap);

    const boomKnob = makeMesh('boom_lock_knob', knobGeo, matHardware);
    boomKnob.position.set(-0.026 * S, L.mastTopY - 0.012 * S, L.mastZ);
    boomKnob.rotation.z = Math.PI * 0.5;
    animGroup.add(boomKnob);
    knobGeo.dispose();

    makeStrutBetween(
        'boom_cantilever_arm',
        [0, L.mastTopY - 0.012 * S, L.mastZ - 0.04 * S],
        [0, L.mastTopY - 0.012 * S, L.boomZ + 0.018 * S],
        0.011 * S, matSteel, { parent: animGroup, embed: 0.010 * S }
    );

    const boomCounterweight = makeMesh('boom_rear_counterweight', makeRoundedBox(0.036 * S, 0.036 * S, 0.050 * S, 0.010 * S, 2, L.smooth), matHardware);
    boomCounterweight.position.set(0, L.mastTopY - 0.012 * S, L.mastZ - 0.058 * S);
    animGroup.add(boomCounterweight);

    const clipBlock = markNamedPart(makeMesh('triangle_suspension_clip', bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.042 * S, 0.036 * S, 0.008 * S, 2, L.smooth)), matHardware));
    clipBlock.position.set(0, L.clipY + 0.022 * S, L.boomZ);
    animGroup.add(clipBlock);

    // ---- 5. Hinged Suspension Pivot & Hero Open-Corner Resonant Steel Triangle ----
    const trianglePivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.clipY, L.boomZ], {
        role: 'triangle_swing', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-28, 28], z: [-32, 32] }, defaultOpenRatio: openAmount
    }));
    const triangleOff = makeOffsetGroup(trianglePivot, 'triangle_swing_offset', { rot: [openAmount * 0.10, 0, openAmount * 0.24] });

    const cordPts = [
        [0, 0.012 * S, 0],
        [0.010 * S, -L.cordLen * 0.5, 0],
        [0, -L.cordLen - 0.010 * S, 0],
        [-0.010 * S, -L.cordLen * 0.5, 0],
        [0, 0.012 * S, 0]
    ];
    const cordMesh = markNamedPart(makeMesh('triangle_suspension_cord', makeTaperedTube(cordPts, 0.0032 * S, 18, 8), matCord));
    triangleOff.add(cordMesh);

    const apexY = -L.cordLen;
    const botY = apexY - L.triH;
    const halfW = L.triSide * 0.5;
    const gap = 0.022 * S;
    const triPts = [
        [-halfW + gap * 1.15, botY, 0],
        [-halfW * 0.35, botY, 0],
        [halfW * 0.35, botY, 0],
        [halfW * 0.86, botY, 0],
        [halfW * 0.99, botY + 0.012 * S, 0],
        [halfW * 0.94, botY + 0.034 * S, 0],
        [halfW * 0.48, apexY - L.triH * 0.50, 0],
        [halfW * 0.09, apexY - 0.026 * S, 0],
        [0, apexY, 0],
        [-halfW * 0.09, apexY - 0.026 * S, 0],
        [-halfW * 0.48, apexY - L.triH * 0.50, 0],
        [-halfW * 0.92, botY + gap * 1.35, 0]
    ];
    const heroTriangle = markNamedPart(makeMesh(
        'hero_steel_triangle',
        bakeConvexEdgeHighlight(makeTaperedTube(triPts, L.rTriBar, 54, 12, { capEnds: true })),
        matSteel
    ));
    triangleOff.add(heroTriangle);

    for (const [endName, pt] of [['triangle_tip_lower', triPts[0]], ['triangle_tip_upper', triPts[triPts.length - 1]]]) {
        const cap = makeMesh(endName, new THREE.SphereGeometry(L.rTriBar * 0.96, 8, 6), matHardware);
        cap.position.set(pt[0], pt[1], pt[2]);
        triangleOff.add(cap);
    }

    // ---- 6. Hero Percussion Beater & Felt Cradle on Tray ----
    const cradleX = -L.trayW * 0.24;
    const cradleL = makeMesh('beater_cradle_front', makeRoundedBox(0.052 * S, 0.020 * S, 0.018 * S, 0.005 * S, 1, 2.5), matHardware);
    cradleL.position.set(cradleX, L.trayTopY - 0.008 * S, 0.065 * S);
    const cradleR = makeMesh('beater_cradle_rear', makeRoundedBox(0.052 * S, 0.020 * S, 0.018 * S, 0.005 * S, 1, 2.5), matHardware);
    cradleR.position.set(cradleX, L.trayTopY - 0.008 * S, -0.055 * S);
    animGroup.add(cradleL, cradleR);

    const beaterGroup = markNamedPart(K.makeGroup('hero_percussion_beater'));
    beaterGroup.position.set(cradleX, L.trayTopY + 0.006 * S, 0.005 * S);
    beaterGroup.rotation.y = 0.06;
    const beaterShaft = makeMesh('beater_steel_rod', makeRoundedBox(L.rBeater * 2, L.rBeater * 2, L.beaterLen, L.rBeater * 0.9, 2, 2.5), matSteel);
    const beaterGrip = makeMesh('beater_rubber_grip', makeRoundedBox(0.017 * S, 0.017 * S, 0.088 * S, 0.007 * S, 2, 2.5), matRubber);
    beaterGrip.position.set(0, 0, L.beaterLen * 0.30);
    const beaterFerrule = makeMesh('beater_brass_ferrule', makeRoundedBox(0.015 * S, 0.015 * S, 0.018 * S, 0.004 * S, 1, 2.5), matHardware);
    beaterFerrule.position.set(0, 0, L.beaterLen * 0.08);
    const beaterTip = makeMesh('beater_strike_tip', new THREE.SphereGeometry(L.rBeater * 1.45, 10, 8), matHardware);
    beaterTip.position.set(0, 0, -L.beaterLen * 0.50);
    beaterGroup.add(beaterShaft, beaterGrip, beaterFerrule, beaterTip);
    animGroup.add(beaterGroup);

    // ---- 7. Optional Clip-On Gooseneck Stage Lamp (Structure Knob + Night Accent) ----
    if (hasStageLamp) {
        const lampX = L.trayW * 0.34;
        const lampZ = -L.trayD * 0.42;
        const lampClamp = markNamedPart(makeMesh('stage_lamp_clamp', makeRoundedBox(0.052 * S, 0.044 * S, 0.048 * S, 0.008 * S, 2, L.smooth), matFrame));
        lampClamp.position.set(lampX, L.trayTopY + 0.008 * S, lampZ);
        animGroup.add(lampClamp);

        const neckPts = [
            [lampX, L.trayTopY + 0.025 * S, lampZ],
            [lampX + 0.04 * S, L.trayTopY + 0.16 * S, lampZ - 0.03 * S],
            [lampX + 0.02 * S, L.trayTopY + 0.28 * S, lampZ + 0.04 * S],
            [lampX - 0.05 * S, L.trayTopY + 0.31 * S, lampZ + 0.11 * S]
        ];
        const lampNeck = makeMesh('stage_lamp_gooseneck', makeTaperedTube(neckPts, 0.0065 * S, 22, 8), matFrame);
        animGroup.add(lampNeck);

        const headPos = neckPts[neckPts.length - 1];
        const lampHood = markNamedPart(makeMesh('stage_lamp_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.038 * S, 0.008 * S, 2, L.smooth)), matFrame));
        lampHood.position.set(headPos[0] - 0.02 * S, headPos[1], headPos[2] + 0.012 * S);
        lampHood.rotation.set(0.35, -0.35, 0.12);
        const lampLens = makeMesh('stage_lamp_led_bar', makeRoundedBox(0.088 * S, 0.008 * S, 0.020 * S, 0.003 * S, 1, 2.5), matGlow, false);
        lampLens.position.set(0, -0.011 * S, 0);
        lampHood.add(lampLens);
        animGroup.add(lampHood);
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.trayTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.trayW * 0.24, L.trayTopY + 0.004 * S, 0.02 * S], [0, 0, 0], { accepts: ['tool', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_triangle_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_triangle_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}