// Asset: train_station_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m railway platform safety fence with hinged staff access gate, signage & warning beacon.
// Strict 2.000m locked snap grid, shared world-height AO, zero coplanar Z-fighting.

export const meta = {
    id: 'train_station_fence',
    name: 'Train Station Platform Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'safety_barrier', 'tiling_wall'],
    sceneTags: ['train_station', 'railway', 'platform', 'fence', 'barrier', 'modular', 'transit', 'gate'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_iron', options: ['heritage_iron', 'metro_cobalt', 'express_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 1.35, min: 1.10, max: 1.65, step: 0.05 },
        picketCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'beacon_sign', options: ['plain_rail', 'sign_board', 'beacon_sign'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Heritage Platform Barrier',
            values: { colorway: 'heritage_iron', accentColor: '', wallHeight: 1.35, picketCount: 5, topTrimStyle: 'beacon_sign', openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Rail Guard',
            values: { colorway: 'heritage_iron', accentColor: '', wallHeight: 1.10, picketCount: 3, topTrimStyle: 'plain_rail', openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Metro Gate Open',
            values: { colorway: 'metro_cobalt', accentColor: '', wallHeight: 1.65, picketCount: 7, topTrimStyle: 'beacon_sign', openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Transit Beacon',
            values: { colorway: 'metro_cobalt', accentColor: '#FF9E2C', wallHeight: 1.40, picketCount: 5, topTrimStyle: 'beacon_sign', openAmount: 0.3, nightMode: true }
        },
        alt_silhouette: {
            label: 'Express Crimson Sign',
            values: { colorway: 'express_crimson', accentColor: '#00E5FF', wallHeight: 1.25, picketCount: 4, topTrimStyle: 'sign_board', openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['railway_platform_bench', 'station_departure_board', 'metro_ticket_turnstile', 'railway_overhead_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_iron', 'metro_cobalt', 'express_crimson'], 'heritage_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.10, 1.65, 1.35);
    const picketCount = clampInt(options.picketCount, 3, 7, 5);
    const topTrimStyle = pick(options.topTrimStyle, ['plain_rail', 'sign_board', 'beacon_sign'], 'beacon_sign');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, picketCount, topTrimStyle, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        heritage_iron: {
            concrete: '#828992',
            steel: '#3B4552',
            iron: '#2B313A',
            brass: '#D4A24C',
            hazard: '#E5B23A',
            signBg: '#1D2D44',
            signText: '#FFF6E5',
            beacon: '#FF9E2C'
        },
        metro_cobalt: {
            concrete: '#9299A3',
            steel: '#2F6FD6',
            iron: '#343C47',
            brass: '#B8C4D0',
            hazard: '#F2C12E',
            signBg: '#18345E',
            signText: '#EEF5FB',
            beacon: '#00E5FF'
        },
        express_crimson: {
            concrete: '#8C857B',
            steel: '#8E2B38',
            iron: '#32363E',
            brass: '#D4A24C',
            hazard: '#E8A838',
            signBg: '#4A1822',
            signText: '#FFF6E5',
            beacon: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_iron;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const hasSignBoard = topTrimStyle === 'sign_board' || topTrimStyle === 'beacon_sign';
    const hasBeacon = topTrimStyle === 'beacon_sign';

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        plinthH: 0.22,
        plinthD: 0.28,
        postW: 0.128,
        postD: 0.146,
        postLeftX: -0.930,
        postMidX: 0.100,
        postRightX: 0.930,
        railH: 0.068,
        railD: 0.088,
        kickH: 0.28,
        gateClearance: 0.018,
        picketCount,
        hasSignBoard,
        hasBeacon,
        smoothness: roleProfile.smoothness || 2.4
    });

    const postBaseY = L.plinthH - 0.018;
    const postH = L.wallH - postBaseY - 0.06;
    const railTopY = L.wallH - 0.095;
    const railBotY = L.plinthH + 0.075;
    const railMidY = railBotY + L.kickH + 0.04;
    const fixedSpanStart = L.postLeftX + L.postW * 0.5;
    const fixedSpanEnd = L.postMidX - L.postW * 0.5;
    const fixedSpanW = fixedSpanEnd - fixedSpanStart;
    const fixedCenterX = (fixedSpanStart + fixedSpanEnd) * 0.5;

    const gateOpenStart = L.postMidX + L.postW * 0.5;
    const gateOpenEnd = L.postRightX - L.postW * 0.5;
    const gateClearW = gateOpenEnd - gateOpenStart;
    const gateLeafW = gateClearW - L.gateClearance * 2.0;
    const gateH = railTopY - L.plinthH + 0.01;

    const matConcrete = makeMat('mat_station_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_fence_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.64,
        aoYRange: [0, L.wallH], microKind: 'metal', weathering: 'subtle'
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        aoYRange: [0, L.wallH], microKind: 'metal'
    });
    const matBrass = makeMat('mat_brass_trim', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matHazard = makeMat('mat_hazard_paint', 'secondary_trim', {
        color: pal.hazard, roughness: 0.52, metalness: 0.06, aoYRange: [0, L.wallH]
    });
    const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.30,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_station_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(24, 24, w - 48, 34);
        ctx.fillStyle = '#1A1F26';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PLATFORM 2  ·  TRACK B', w * 0.5, 42, w - 64);
        ctx.fillStyle = pal.signText;
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('STAND BEHIND LINE', w * 0.5, h * 0.58, w - 60);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('AUTHORIZED ACCESS GATE  →', w * 0.5, h * 0.83, w - 64);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.08, transparent: false });

    const matGateDecal = makeCanvasDecal('mat_gate_caution_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1B2028';
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 20, 0);
            ctx.lineTo(i - 28, h);
            ctx.lineTo(i - 48, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(36, 36, w - 72, h - 72);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 6;
        ctx.strokeRect(42, 42, w - 84, h - 84);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STAFF ONLY', w * 0.5, h * 0.5, w - 104);
    }, { width: 384, height: 192, roughness: 0.42, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_iron;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_station_concrete) matByName.mat_station_concrete.color.set(p.concrete);
        if (matByName.mat_fence_steel) matByName.mat_fence_steel.color.set(p.steel);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_hazard_paint) matByName.mat_hazard_paint.color.set(p.hazard);
        if (matByName.mat_beacon_core) {
            matByName.mat_beacon_core.color.set(bHex);
            setDayEmissive(matByName.mat_beacon_core, bHex, 0.30);
            setNightEmissive(matByName.mat_beacon_core, bHex, 1.65);
        }
    });

    // 1. Primary 2.000m Concrete Curb & Safety Strips
    const plinthCurb = markNamedPart(makeMesh(
        'plinth_curb',
        makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.014, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matConcrete
    ));
    plinthCurb.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthCurb);

    const hazardStrip = markNamedPart(makeMesh(
        'curb_hazard_strip',
        makeRoundedBox(L.wallW - 0.008, 0.016, 0.054, 0.004, { segments: 1, smoothness: 2.3 }),
        matHazard
    ));
    hazardStrip.position.set(0, L.plinthH + 0.006, L.plinthD * 0.5 - 0.036);
    animGroup.add(hazardStrip);

    const rearKickLip = makeMesh(
        'curb_rear_lip',
        makeRoundedBox(L.wallW - 0.008, 0.014, 0.042, 0.004, { segments: 1, smoothness: 2.3 }),
        matIron
    );
    rearKickLip.position.set(0, L.plinthH + 0.005, -L.plinthD * 0.5 + 0.032);
    animGroup.add(rearKickLip);

    const drainGeo = makeRecessedPanel(0.26, 0.11, 0.036, 0.022, 0.018, 0.005);
    for (const [di, dx] of [[-0.45], [0.54]].entries()) {
        const drain = makeMesh(`curb_drain_grate_${di + 1}`, drainGeo, matIron);
        drain.position.set(dx[0], L.plinthH * 0.48, L.plinthD * 0.5 + 0.006);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    // 2. Three Structural Posts, Bolted Flanges & Watertight Brass Finials
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.016, { segments: 2, smoothness: L.smoothness }));
    const flangeGeo = makeRoundedBox(L.postW + 0.006, 0.034, L.postD + 0.056, 0.008, { segments: 1, smoothness: 2.4 });
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.006, 0.042, L.postD + 0.024, 0.009, { segments: 1, smoothness: 2.5 }));
    const finialGeo = makeLatheProfile([
        [0, 0], [0.044, 0], [0.044, 0.014], [0.030, 0.026], [0.036, 0.052], [0.018, 0.074], [0, 0.082]
    ], 12);
    const rBolt = 0.012;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.022, 6);

    const postSpecs = [
        { tag: 'l', x: L.postLeftX },
        { tag: 'mid', x: L.postMidX },
        { tag: 'r', x: L.postRightX }
    ];
    for (const ps of postSpecs) {
        const post = markNamedPart(makeMesh(`post_${ps.tag}`, postGeo, matSteel));
        post.position.set(ps.x, postBaseY + postH * 0.5, 0);
        animGroup.add(post);

        const flange = makeMesh(`post_base_${ps.tag}`, flangeGeo, matIron);
        flange.position.set(ps.x, L.plinthH + 0.014, 0);
        animGroup.add(flange);

        for (const [bi, bz] of [-0.072, 0.072].entries()) {
            const bolt = makeMesh(`post_bolt_${ps.tag}_${bi + 1}`, boltGeo, matBrass);
            bolt.position.set(ps.x, L.plinthH + 0.036, bz);
            animGroup.add(bolt);
        }

        const capY = postBaseY + postH + 0.014;
        const cap = markNamedPart(makeMesh(`post_cap_${ps.tag}`, capGeo, matIron));
        cap.position.set(ps.x, capY, 0);
        animGroup.add(cap);

        const finial = makeMesh(`post_finial_${ps.tag}`, finialGeo, matBrass);
        finial.position.set(ps.x, capY + 0.016, 0);
        animGroup.add(finial);
    }
    postGeo.dispose();
    flangeGeo.dispose();
    capGeo.dispose();
    finialGeo.dispose();
    boltGeo.dispose();

    // 3. Fixed Left Fence Bay Rails, Kickplate, Pickets & Mating Stubs
    const fixedTopSpan = L.postMidX - (-1.0);
    const railTopFixed = markNamedPart(makeMesh(
        'rail_top_fixed',
        makeRoundedBox(fixedTopSpan, L.railH, L.railD, 0.014, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matSteel
    ));
    railTopFixed.position.set(-1.0 + fixedTopSpan * 0.5, railTopY, 0);
    animGroup.add(railTopFixed);

    const rightStubW = 1.0 - L.postRightX;
    const railStubR = makeMesh(
        'rail_stub_r',
        makeRoundedBox(rightStubW, L.railH, L.railD, 0.014, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matSteel
    );
    railStubR.position.set(L.postRightX + rightStubW * 0.5, railTopY, 0);
    animGroup.add(railStubR);

    const railMidFixed = makeMesh(
        'rail_mid_fixed',
        makeRoundedBox(fixedSpanW + 0.024, 0.048, L.railD - 0.016, 0.010, { segments: 1, smoothness: 2.4 }),
        matIron
    );
    railMidFixed.position.set(fixedCenterX, railMidY, 0);
    animGroup.add(railMidFixed);

    const railBotFixed = makeMesh(
        'rail_bot_fixed',
        makeRoundedBox(fixedSpanW + 0.024, 0.052, L.railD - 0.016, 0.010, { segments: 1, smoothness: 2.4 }),
        matIron
    );
    railBotFixed.position.set(fixedCenterX, railBotY, 0);
    animGroup.add(railBotFixed);

    const kickPlate = markNamedPart(makeMesh(
        'kickplate_fixed',
        makeRecessedPanel(fixedSpanW - 0.01, L.kickH + 0.02, 0.044, 0.036, 0.014, 0.006),
        matSteel
    ));
    kickPlate.position.set(fixedCenterX, (railBotY + railMidY) * 0.5, 0);
    animGroup.add(kickPlate);

    const picketH = railTopY - railMidY + 0.016;
    const picketGeo = makeRoundedBox(0.032, picketH, 0.032, 0.007, { segments: 1, smoothness: 2.3 });
    const collarGeo = makeRoundedBox(0.048, 0.044, 0.048, 0.008, { segments: 1, smoothness: 2.4 });
    const picketStep = fixedSpanW / (L.picketCount + 1);
    for (let i = 0; i < L.picketCount; i++) {
        const px = fixedSpanStart + picketStep * (i + 1);
        const picket = makeMesh(`picket_fixed_${i + 1}`, picketGeo, matIron);
        picket.position.set(px, (railTopY + railMidY) * 0.5, 0);
        animGroup.add(picket);

        const collar = makeMesh(`picket_collar_${i + 1}`, collarGeo, matBrass);
        collar.position.set(px, railMidY + picketH * 0.52, 0);
        animGroup.add(collar);
    }
    picketGeo.dispose();
    collarGeo.dispose();

    const gussetGeo = makeBeveledExtrude([[0, 0], [0.09, 0], [0, -0.09]], 0.028, 0.005, { axis: 'z', cornerRadius: 0.006 });
    const gussetL = makeMesh('fixed_gusset_l', gussetGeo, matIron);
    gussetL.position.set(fixedSpanStart - 0.008, railTopY - 0.024, 0);
    animGroup.add(gussetL);
    const gussetR = makeMesh('fixed_gusset_r', gussetGeo, matIron);
    gussetR.rotation.y = Math.PI;
    gussetR.position.set(fixedSpanEnd + 0.008, railTopY - 0.024, 0);
    animGroup.add(gussetR);
    gussetGeo.dispose();

    // 4. Hinged Platform Service Gate (Hollow Bay, Swings Outward +Z)
    const doorPivot = markNamedPart(mountPivotAtLocal(
        'door_l_pivot',
        animGroup,
        [gateOpenStart + L.gateClearance, L.plinthH + 0.02, 0.018],
        {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-105, 0] },
            defaultOpenRatio: openAmount
        }
    ));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

    const rHinge = 0.018;
    const hingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.072, 10);
    for (const [hi, hy] of [0.18, gateH - 0.16].entries()) {
        const hinge = makeMesh(`gate_hinge_knuckle_${hi + 1}`, hingeGeo, matBrass);
        hinge.position.set(gateOpenStart + L.gateClearance, L.plinthH + 0.02 + hy, 0.018);
        animGroup.add(hinge);
    }
    hingeGeo.dispose();

    const stileW = 0.048;
    const gateFrameD = 0.056;
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, gateH, gateFrameD, 0.009, { segments: 1, smoothness: 2.4 }));
    const gateStileL = markNamedPart(makeMesh('gate_stile_l', stileGeo, matSteel));
    gateStileL.position.set(stileW * 0.5, gateH * 0.5, -0.018);
    doorOff.add(gateStileL);

    const gateStileR = markNamedPart(makeMesh('gate_stile_r', stileGeo, matSteel));
    gateStileR.position.set(gateLeafW - stileW * 0.5, gateH * 0.5, -0.018);
    doorOff.add(gateStileR);
    stileGeo.dispose();

    const gateInnerW = gateLeafW - stileW * 2.0 + 0.016;
    const gateRailGeo = makeRoundedBox(gateInnerW, 0.052, gateFrameD - 0.010, 0.009, { segments: 1, smoothness: 2.4 });
    const gateRailTop = makeMesh('gate_rail_top', gateRailGeo, matSteel);
    gateRailTop.position.set(gateLeafW * 0.5, gateH - 0.032, -0.018);
    doorOff.add(gateRailTop);

    const gateRailBot = makeMesh('gate_rail_bot', gateRailGeo, matSteel);
    gateRailBot.position.set(gateLeafW * 0.5, 0.055, -0.018);
    doorOff.add(gateRailBot);
    gateRailGeo.dispose();

    const gatePicketCount = Math.max(2, Math.floor(L.picketCount * 0.6));
    const gatePicketH = gateH - 0.095;
    const gatePicketGeo = makeRoundedBox(0.028, gatePicketH, 0.028, 0.006, { segments: 1, smoothness: 2.3 });
    const gateStep = (gateLeafW - stileW * 2.0) / (gatePicketCount + 1);
    for (let i = 0; i < gatePicketCount; i++) {
        const gp = makeMesh(`gate_picket_${i + 1}`, gatePicketGeo, matIron);
        gp.position.set(stileW + gateStep * (i + 1), gateH * 0.5 + 0.01, -0.018);
        doorOff.add(gp);
    }
    gatePicketGeo.dispose();

    const gateSignPlate = markNamedPart(makeMesh(
        'gate_warning_plate',
        makeRoundedBox(gateLeafW - stileW * 1.4, 0.21, 0.044, 0.007, { segments: 1, smoothness: 2.3 }),
        matIron
    ));
    gateSignPlate.position.set(gateLeafW * 0.5, gateH * 0.56, -0.018);
    doorOff.add(gateSignPlate);

    mountSurfaceDecal('decal_gate_caution_front', gateSignPlate, matGateDecal, [gateLeafW - stileW * 1.8, 0.17], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: doorOff
    });
    mountSurfaceDecal('decal_gate_caution_back', gateSignPlate, matGateDecal, [gateLeafW - stileW * 1.8, 0.17], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: doorOff
    });

    const latchBox = makeMesh('gate_latch_box', makeRoundedBox(0.072, 0.14, 0.078, 0.008, { segments: 1, smoothness: 2.4 }), matIron);
    latchBox.position.set(gateLeafW - 0.056, gateH * 0.56, -0.018);
    doorOff.add(latchBox);

    const handleGeo = makeRoundedBox(0.11, 0.026, 0.024, 0.006, { segments: 1, smoothness: 2.4 });
    for (const [hsi, hsz] of [0.038, -0.074].entries()) {
        const handle = makeMesh(`gate_handle_bar_${hsi + 1}`, handleGeo, matBrass);
        handle.position.set(gateLeafW - 0.095, gateH * 0.56, hsz);
        doorOff.add(handle);
    }
    handleGeo.dispose();

    const strikePlate = makeMesh('post_r_strike', makeRoundedBox(0.024, 0.15, 0.064, 0.005, { segments: 1, smoothness: 2.4 }), matBrass);
    strikePlate.position.set(gateOpenEnd - 0.006, L.plinthH + 0.02 + gateH * 0.56, 0);
    animGroup.add(strikePlate);

    // 5. Optional Station Signage Board & Transit Warning Beacon
    if (L.hasSignBoard) {
        const signW = Math.min(0.84, fixedSpanW - 0.06);
        const signH = 0.34;
        const signY = railTopY + 0.25;
        const signFrame = markNamedPart(makeMesh(
            'station_sign_frame',
            makeRecessedPanel(signW, signH, 0.056, 0.028, 0.012, 0.007),
            matIron
        ));
        signFrame.position.set(fixedCenterX, signY, 0);
        animGroup.add(signFrame);

        for (const [bi, bx] of [fixedCenterX - signW * 0.34, fixedCenterX + signW * 0.34].entries()) {
            makeStrutBetween(
                `sign_bracket_${bi + 1}`,
                [bx, railTopY + 0.01, 0],
                [bx, signY - signH * 0.5 + 0.015, 0],
                0.018,
                matIron,
                { embed: 0.016, parent: animGroup }
            );
        }

        mountSurfaceDecal('decal_station_front', signFrame, matSignDecal, [signW - 0.064, signH - 0.064], {
            face: '+z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.012, conformToSurface: 'auto', parent: animGroup
        });
        mountSurfaceDecal('decal_station_back', signFrame, matSignDecal, [signW - 0.064, signH - 0.064], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    if (L.hasBeacon) {
        const beaconX = L.postLeftX + 0.09;
        const beaconY = L.wallH + 0.16;
        makeStrutBetween(
            'beacon_arm',
            [L.postLeftX, L.wallH - 0.06, 0],
            [beaconX, beaconY - 0.04, 0],
            0.016,
            matIron,
            { embed: 0.018, parent: animGroup }
        );

        const beaconBaseGeo = makeLatheProfile([
            [0, 0], [0.052, 0], [0.052, 0.028], [0.044, 0.040], [0, 0.040]
        ], 14);
        const beaconBase = markNamedPart(makeMesh('beacon_housing_base', beaconBaseGeo, matIron));
        beaconBase.position.set(beaconX, beaconY - 0.045, 0);
        animGroup.add(beaconBase);
        beaconBaseGeo.dispose();

        const beaconLensGeo = makeLatheProfile([
            [0, 0], [0.040, 0], [0.044, 0.032], [0.042, 0.078], [0.030, 0.102], [0, 0.108]
        ], 14);
        const beaconLens = markNamedPart(makeMesh('beacon_lens', beaconLensGeo, matBeacon, false));
        beaconLens.position.set(beaconX, beaconY - 0.008, 0);
        animGroup.add(beaconLens);
        beaconLensGeo.dispose();

        const beaconHoodGeo = makeLatheProfile([
            [0, 0], [0.056, 0], [0.046, 0.022], [0.020, 0.034], [0, 0.036]
        ], 14);
        const beaconHood = makeMesh('beacon_hood', beaconHoodGeo, matBrass);
        beaconHood.position.set(beaconX, beaconY + 0.092, 0);
        animGroup.add(beaconHood);
        beaconHoodGeo.dispose();

        const rBeaconCage = 0.048;
        const cageGeo = new THREE.TorusGeometry(rBeaconCage, 0.006, 6, 14);
        for (const [ci, cy] of [beaconY + 0.022, beaconY + 0.064].entries()) {
            const cage = makeMesh(`beacon_cage_${ci + 1}`, cageGeo, matIron);
            cage.rotation.x = Math.PI * 0.5;
            cage.position.set(beaconX, cy, 0);
            animGroup.add(cage);
        }
        cageGeo.dispose();
    }

    // 6. Standard Modular 2m Snap Sockets & Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [fixedCenterX, railMidY + 0.24, L.railD * 0.5 + 0.015], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthCurb, railTopFixed, kickPlate], {
        name: 'col_fence_fixed', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([gateStileL, gateStileR, gateSignPlate], {
        name: 'col_fence_gate', type: 'box', parentNode: doorOff, layer: 'architecture'
    });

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