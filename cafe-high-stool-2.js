// Asset: cafe_high_stool | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan vinyl-chibi cafe high stool with splayed turned legs, brass footrest ring,
// swivel tufted cushion, optional bentwood backrest with rear brass plaque, and under-seat bag hook.

export const meta = {
    id: 'cafe_high_stool',
    name: 'Cafe High Stool',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_stool', 'swivel_seat', 'surface_placement'],
    sceneTags: ['cafe', 'high_stool', 'bar_stool', 'seating', 'furniture', 'interior', 'wood', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_cognac', options: ['walnut_cognac', 'espresso_sage', 'nordic_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatHeight: { type: 'number', group: 'proportion', default: 0.72, min: 0.64, max: 0.78, step: 0.02 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        swivelAngle: { type: 'number', group: 'state', default: 0, min: -45, max: 45, step: 15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Cognac High Stool', values: { colorway: 'walnut_cognac', accentColor: '', seatHeight: 0.72, hasBackrest: true, swivelAngle: 0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Counter Stool', values: { colorway: 'nordic_cream', accentColor: '', seatHeight: 0.64, hasBackrest: false, swivelAngle: 0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Tall Espresso Bar Stool', values: { colorway: 'espresso_sage', accentColor: '', seatHeight: 0.78, hasBackrest: true, swivelAngle: 30, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Roastery Glow', values: { colorway: 'walnut_cognac', accentColor: '#FF9E2C', seatHeight: 0.74, hasBackrest: true, swivelAngle: -15, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Backless Bistro Stool', values: { colorway: 'espresso_sage', accentColor: '#00E5FF', seatHeight: 0.70, hasBackrest: false, swivelAngle: 15, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cafe_round_bistro_table', 'espresso_bar_counter', 'vintage_pendant_lamp', 'cafe_menu_chalkboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_cognac', 'espresso_sage', 'nordic_cream'], 'walnut_cognac');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatHeight = clamp(options.seatHeight, 0.64, 0.78, 0.72);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const swivelAngle = clamp(options.swivelAngle, -45, 45, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatHeight, hasBackrest, swivelAngle, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_cognac: { wood: '#7D4E2B', cushion: '#A95C34', piping: '#5A311B', brass: '#D4A24C', iron: '#353B44', glow: '#FF9E2C', micro: 'leather' },
        espresso_sage: { wood: '#4A3122', cushion: '#4B6B58', piping: '#2F4337', brass: '#CFA052', iron: '#2A2F37', glow: '#FFB85C', micro: 'cloth_fold' },
        nordic_cream: { wood: '#D2B184', cushion: '#EDE3D2', piping: '#A68964', brass: '#C6B38E', iron: '#4B535E', glow: '#FFE599', micro: 'cloth_fold' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_cognac;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatH = seatHeight * S;
    const cushionH = 0.068 * S;
    const panH = 0.036 * S;
    const swivelY = seatH - cushionH - panH;
    const legTopY = swivelY - 0.016 * S;
    const rLegTop = 0.118 * S;
    const rLegBot = 0.218 * S;
    const footrestY = seatH * 0.34;
    const tFoot = footrestY / legTopY;
    const rFootrest = rLegBot + (rLegTop - rLegBot) * tFoot;
    const braceY = swivelY - 0.145 * S;
    const tBrace = braceY / legTopY;
    const rBrace = rLegBot + (rLegTop - rLegBot) * tBrace;

    const L = strictLayout({
        S, seatH, cushionH, panH, swivelY, legTopY,
        rSeat: 0.195 * S, rPan: 0.190 * S, rHub: 0.142 * S,
        rLegTop, rLegBot, footrestY, rFootrest, braceY, rBrace,
        backW: 0.355 * S, backH: 0.155 * S, backLiftY: 0.235 * S,
        hasBackrest: hasBackrest ? 1 : 0,
        swivelRad: THREE.MathUtils.degToRad(swivelAngle)
    });

    const matWood = makeMat('mat_stool_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matCushion = makeMat('mat_stool_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.78, metalness: 0.02, microKind: pal.micro
    });
    const matPiping = makeMat('mat_stool_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.66, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_stool_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_stool_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_stool_rubber', 'secondary_trim', {
        color: '#26292E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_stool_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_stool_badge', (ctx, w, h) => {
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6BD6A';
        ctx.lineWidth = Math.max(4, Math.round(w * 0.035));
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2D086';
        ctx.font = `bold ${Math.round(h * 0.24)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAFE BISTRO', w * 0.5, h * 0.38, w * 0.80);
        ctx.font = `bold ${Math.round(h * 0.17)}px sans-serif`;
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('ROASTERY · 24', w * 0.5, h * 0.68, w * 0.78);
    }, { width: 256, height: 160, roughness: 0.32, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_cognac;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stool_wood) matByName.mat_stool_wood.color.set(p.wood);
        if (matByName.mat_stool_cushion) matByName.mat_stool_cushion.color.set(p.cushion);
        if (matByName.mat_stool_piping) matByName.mat_stool_piping.color.set(p.piping);
        if (matByName.mat_stool_brass) matByName.mat_stool_brass.color.set(p.brass);
        if (matByName.mat_stool_iron) matByName.mat_stool_iron.color.set(p.iron);
        if (matByName.mat_stool_glow) {
            matByName.mat_stool_glow.color.set(g);
            setDayEmissive(matByName.mat_stool_glow, g, 0.08);
            setNightEmissive(matByName.mat_stool_glow, g, 1.45);
        }
    });

    // ---- 1. Static Splayed Base, Footrest Ring & Under-Seat Apron ----
    const upAxis = new THREE.Vector3(0, 1, 0);
    const legAngles = [
        { tag: 'fl', ang: Math.PI * 0.25 },
        { tag: 'fr', ang: -Math.PI * 0.25 },
        { tag: 'bl', ang: Math.PI * 0.75 },
        { tag: 'br', ang: -Math.PI * 0.75 }
    ];

    const legSpan = Math.hypot(L.rLegBot - L.rLegTop, L.legTopY);
    const legGeo = makeLatheProfile([
        [0, 0.010 * S], [0.015 * S, 0.010 * S], [0.017 * S, 0.085 * S],
        [0.021 * S, legSpan * 0.55], [0.025 * S, legSpan + 0.014 * S], [0, legSpan + 0.014 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0.012 * S], [0.018 * S, 0.012 * S], [0.0205 * S, 0.082 * S], [0, 0.082 * S]
    ], 12);
    const glideGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.019 * S, 0.009 * S], [0.016 * S, 0.017 * S], [0, 0.017 * S]
    ], 10);
    const collarGeo = makeLatheProfile([
        [0, -0.016 * S], [0.024 * S, -0.016 * S], [0.026 * S, 0], [0.024 * S, 0.016 * S], [0, 0.016 * S]
    ], 10);

    const legBracePts = [];
    for (const item of legAngles) {
        const sx = Math.sin(item.ang);
        const sz = Math.cos(item.ang);
        const pBot = new THREE.Vector3(sx * L.rLegBot, 0, sz * L.rLegBot);
        const pTop = new THREE.Vector3(sx * L.rLegTop, L.legTopY, sz * L.rLegTop);
        const dir = new THREE.Vector3().subVectors(pTop, pBot).normalize();
        const q = new THREE.Quaternion().setFromUnitVectors(upAxis, dir);

        const leg = markNamedPart(makeMesh(`stool_leg_${item.tag}`, legGeo, matWood));
        leg.position.copy(pBot);
        leg.quaternion.copy(q);

        const ferrule = makeMesh(`stool_ferrule_${item.tag}`, ferruleGeo, matBrass);
        ferrule.position.copy(pBot);
        ferrule.quaternion.copy(q);

        const glide = makeMesh(`stool_glide_${item.tag}`, glideGeo, matRubber);
        glide.position.set(pBot.x, 0, pBot.z);

        const collar = makeMesh(`stool_footrest_collar_${item.tag}`, collarGeo, matBrass);
        collar.position.set(sx * L.rFootrest, L.footrestY, sz * L.rFootrest);
        collar.quaternion.copy(q);

        animGroup.add(leg, ferrule, glide, collar);
        legBracePts.push([sx * L.rBrace, L.braceY, sz * L.rBrace]);
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    glideGeo.dispose();
    collarGeo.dispose();

    // Circular Brass Footrest Ring & Front Scuff Plate
    const ringPts = [];
    const ringSegs = 24;
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        ringPts.push([Math.sin(a) * L.rFootrest, L.footrestY, Math.cos(a) * L.rFootrest]);
    }
    const footrestRing = markNamedPart(makeMesh(
        'stool_footrest_ring',
        makeTaperedTube(ringPts, 0.0115 * S, 28, 10, { closed: true }),
        matBrass
    ));
    animGroup.add(footrestRing);

    const scuffPts = [];
    for (let i = -4; i <= 4; i++) {
        const a = (i / 4) * 0.42;
        scuffPts.push([Math.sin(a) * (L.rFootrest + 0.002 * S), L.footrestY + 0.004 * S, Math.cos(a) * (L.rFootrest + 0.002 * S)]);
    }
    const scuffGuard = makeMesh(
        'stool_footrest_scuff',
        makeTaperedTube(scuffPts, 0.0135 * S, 12, 8, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0] }),
        matIron
    );
    animGroup.add(scuffGuard);

    // Upper Cross-Stretchers (offset by 8mm vertically to avoid coplanar intersection)
    makeStrutBetween('stool_stretcher_a', legBracePts[0], legBracePts[3], 0.013 * S, matWood, { parent: animGroup, embed: 0.016 * S });
    const braceB0 = [legBracePts[1][0], legBracePts[1][1] - 0.008 * S, legBracePts[1][2]];
    const braceB1 = [legBracePts[2][0], legBracePts[2][1] - 0.008 * S, legBracePts[2][2]];
    makeStrutBetween('stool_stretcher_b', braceB0, braceB1, 0.013 * S, matWood, { parent: animGroup, embed: 0.016 * S });

    const stretcherHub = makeMesh(
        'stool_stretcher_hub',
        makeLatheProfile([[0, -0.020 * S], [0.032 * S, -0.020 * S], [0.036 * S, 0], [0.030 * S, 0.018 * S], [0, 0.018 * S]], 12),
        matBrass
    );
    stretcherHub.position.set(0, L.braceY - 0.004 * S, 0);
    animGroup.add(stretcherHub);

    // Under-Seat Wooden Apron Collar & Wrought-Iron Swivel Bearing Plate
    const apronBase = markNamedPart(makeMesh(
        'stool_apron_base',
        makeLatheProfile([
            [0, -0.044 * S], [L.rHub * 0.84, -0.044 * S], [L.rHub, -0.026 * S],
            [L.rHub * 0.96, -0.006 * S], [0, -0.006 * S]
        ], 16),
        matWood
    ));
    apronBase.position.set(0, L.swivelY, 0);
    const swivelPlate = markNamedPart(makeMesh(
        'stool_swivel_plate',
        makeLatheProfile([
            [0, -0.012 * S], [L.rHub * 0.72, -0.012 * S], [L.rHub * 0.74, 0.004 * S], [0, 0.004 * S]
        ], 16),
        matIron
    ));
    swivelPlate.position.set(0, L.swivelY, 0);
    animGroup.add(apronBase, swivelPlate);

    const boltGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0.006 * S, 0.012 * S], [0, 0.012 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const bolt = makeMesh(`stool_swivel_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.sin(a) * L.rHub * 0.62, L.swivelY - 0.048 * S, Math.cos(a) * L.rHub * 0.62);
        bolt.rotation.x = Math.PI;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // Subtle Localized Under-Seat Night Ambiance LED Ring
    const ledPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        ledPts.push([Math.sin(a) * (L.rHub * 0.88), L.swivelY - 0.010 * S, Math.cos(a) * (L.rHub * 0.88)]);
    }
    const nightLedRing = makeMesh(
        'stool_night_led_ring',
        makeTaperedTube(ledPts, 0.0045 * S, 24, 6, { closed: true }),
        matGlow,
        false
    );
    animGroup.add(nightLedRing);

    // ---- 2. Swivel Seat Assembly (Zeroed Pivot + Offset Sink) ----
    const seatSwivelPivot = markNamedPart(mountPivotAtLocal('seat_swivel_pivot', animGroup, [0, L.swivelY, 0], {
        role: 'seat_swivel', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    }));
    const seatOffset = makeOffsetGroup(seatSwivelPivot, 'seat_swivel_offset', { rot: [0, L.swivelRad, 0] });

    const seatPan = markNamedPart(makeMesh(
        'stool_seat_pan',
        makeLatheProfile([
            [0, -0.004 * S], [L.rPan * 0.80, -0.004 * S], [L.rPan * 0.96, 0.008 * S],
            [L.rPan, L.panH * 0.65], [L.rPan * 0.97, L.panH], [0, L.panH]
        ], 24),
        matWood
    ));
    seatOffset.add(seatPan);

    const cushionBaseY = L.panH - 0.005 * S;
    const cushionTopY = L.panH + L.cushionH;
    const seatCushion = markNamedPart(makeMesh(
        'stool_seat_cushion',
        makeLatheProfile([
            [0, cushionBaseY], [L.rSeat * 0.95, cushionBaseY],
            [L.rSeat * 1.02, cushionBaseY + L.cushionH * 0.35],
            [L.rSeat * 1.00, cushionBaseY + L.cushionH * 0.72],
            [L.rSeat * 0.82, cushionTopY - 0.004 * S],
            [L.rSeat * 0.35, cushionTopY],
            [0.022 * S, cushionTopY - 0.007 * S],
            [0, cushionTopY - 0.009 * S]
        ], 24),
        matCushion
    ));
    seatOffset.add(seatCushion);

    // Contrast Welt Piping Rings & Center Tuft Button
    const pipeBotPts = [];
    const pipeTopPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        pipeBotPts.push([Math.sin(a) * (L.rSeat * 0.99), cushionBaseY + 0.007 * S, Math.cos(a) * (L.rSeat * 0.99)]);
        pipeTopPts.push([Math.sin(a) * (L.rSeat * 0.93), cushionTopY - 0.011 * S, Math.cos(a) * (L.rSeat * 0.93)]);
    }
    const pipingBot = makeMesh('stool_cushion_piping_bot', makeTaperedTube(pipeBotPts, 0.0055 * S, 24, 6, { closed: true }), matPiping);
    const pipingTop = makeMesh('stool_cushion_piping_top', makeTaperedTube(pipeTopPts, 0.0050 * S, 24, 6, { closed: true }), matPiping);
    const tuftButton = makeMesh(
        'stool_cushion_button',
        makeLatheProfile([[0, -0.004 * S], [0.018 * S, -0.002 * S], [0.019 * S, 0.005 * S], [0.012 * S, 0.010 * S], [0, 0.011 * S]], 12),
        matPiping
    );
    tuftButton.position.set(0, cushionTopY - 0.010 * S, 0);
    seatOffset.add(pipingBot, pipingTop, tuftButton);

    // Asymmetric Forged-Brass Under-Seat Bag Hook (Right Side -X)
    const hookPlate = makeMesh(
        'stool_bag_hook_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.010 * S, 0.056 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    hookPlate.position.set(-L.rPan * 0.78, -0.004 * S, 0.02 * S);
    const hookPts = [
        [-L.rPan * 0.78, -0.004 * S, 0.02 * S],
        [-L.rPan * 0.94, -0.014 * S, 0.02 * S],
        [-L.rPan * 0.98, -0.044 * S, 0.02 * S],
        [-L.rPan * 0.92, -0.060 * S, 0.02 * S],
        [-L.rPan * 0.84, -0.050 * S, 0.02 * S]
    ];
    const bagHook = markNamedPart(makeMesh(
        'stool_bag_hook',
        makeTaperedTube(hookPts, [0.007 * S, 0.0065 * S, 0.006 * S, 0.0065 * S, 0.0085 * S], 14, 8),
        matBrass
    ));
    seatOffset.add(hookPlate, bagHook);

    // ---- 3. Conditional Curved Bentwood Backrest OR Rear Rim Medallion ----
    if (L.hasBackrest) {
        const backCenterY = L.panH + L.cushionH + L.backLiftY * 0.62;
        const backZ = -(L.rSeat + 0.036 * S);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.095 * S;
            const stayPts = [
                [sx * 0.85, 0.004 * S, -L.rPan * 0.56],
                [sx * 0.95, 0.002 * S, -L.rPan * 0.96],
                [sx, L.panH + 0.035 * S, backZ - 0.012 * S],
                [sx, backCenterY - 0.030 * S, backZ - 0.010 * S],
                [sx, backCenterY + 0.024 * S, backZ + 0.002 * S]
            ];
            const stay = markNamedPart(makeMesh(
                `stool_back_stay_${tag}`,
                makeTaperedTube(stayPts, 0.011 * S, 16, 8, { profile: 'strap', aspect: 0.55, normalHint: [0, 0, -1] }),
                matBrass
            ));
            const bracket = makeMesh(
                `stool_back_bracket_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.014 * S, 0.068 * S, 0.004 * S, 1, 2.5)),
                matIron
            );
            bracket.position.set(sx * 0.88, -0.002 * S, -L.rPan * 0.66);

            const acornNut = makeMesh(
                `stool_back_bolt_${tag}`,
                makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.008 * S], [0.007 * S, 0.015 * S], [0, 0.016 * S]], 8),
                matBrass
            );
            acornNut.position.set(sx, backCenterY, backZ - 0.016 * S);
            acornNut.rotation.x = -Math.PI * 0.5;
            seatOffset.add(stay, bracket, acornNut);
        }

        const backrestWood = markNamedPart(makeMesh(
            'stool_backrest_wood',
            makeCurvedPatch(L.backW, L.backH, 0.022 * S, -0.34, 0.03, { segX: 14, segY: 6, oval: 0.32 }),
            matWood
        ));
        backrestWood.position.set(0, backCenterY, backZ);

        const backrestPad = markNamedPart(makeMesh(
            'stool_backrest_pad',
            makeCurvedPatch(L.backW * 0.82, L.backH * 0.74, 0.018 * S, -0.34, 0.02, { segX: 12, segY: 5, oval: 0.36 }),
            matCushion
        ));
        backrestPad.position.set(0, backCenterY, backZ + 0.016 * S);

        const backPlaque = makeMesh(
            'stool_back_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.054 * S, 0.010 * S, 0.004 * S, 1, 2.5)),
            matBrass
        );
        seatOffset.add(backrestWood, backrestPad);
        mountOnBounds(backPlaque, backrestWood, '-z', 0.002 * S, [0, 0, 0], seatOffset);
        mountSurfaceDecal('stool_back_decal', backPlaque, matBadge, [0.076 * S, 0.044 * S], { face: '-z', surfaceOffset: 0.0045 });
    } else {
        const rimPlate = makeMesh(
            'stool_rear_badge_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.028 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
            matBrass
        );
        rimPlate.position.set(0, L.panH * 0.55, -(L.rPan - 0.001 * S));
        seatOffset.add(rimPlate);
        mountSurfaceDecal('stool_rear_decal', rimPlate, matBadge, [0.068 * S, 0.022 * S], { face: '-z', surfaceOffset: 0.0045 });
    }

    // ---- 4. Sockets & Analytical Colliders ----
    addSocket('seat_point', seatOffset, [0, cushionTopY, 0], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('bag_hook_slot', seatOffset, [-L.rPan * 0.92, -0.050 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_stool_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(seatOffset, { name: 'col_stool_seat', type: 'box', parentNode: seatOffset, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}