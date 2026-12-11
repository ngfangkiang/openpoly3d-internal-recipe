// Asset: stunt_unicycle | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Single-wheel freestyle & circus unicycle with direct-drive cranks, counter-rotating pedals,
// contoured banana saddle, CNC fork crown, 512px head badge, and optional street stunt kit.

export const meta = {
    id: 'stunt_unicycle',
    name: 'Stunt Unicycle',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rideable_prop'],
    sceneTags: ['vehicle', 'unicycle', 'bicycle', 'circus', 'stunt', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'circus_crimson', options: ['circus_crimson', 'street_teal', 'trials_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelSize: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        seatHeight: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.72, step: 0.04 },
        hasStuntKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Circus Crimson',
            values: { colorway: 'circus_crimson', accentColor: '', wheelSize: 0.36, seatHeight: 0.56, hasStuntKit: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Street 20"',
            values: { colorway: 'street_teal', accentColor: '', wheelSize: 0.28, seatHeight: 0.44, hasStuntKit: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Tall Trials 32"',
            values: { colorway: 'trials_gold', accentColor: '', wheelSize: 0.44, seatHeight: 0.72, hasStuntKit: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Street Cruiser',
            values: { colorway: 'street_teal', accentColor: '#00E5FF', wheelSize: 0.36, seatHeight: 0.60, hasStuntKit: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimalist Track',
            values: { colorway: 'circus_crimson', accentColor: '#FF9E2C', wheelSize: 0.40, seatHeight: 0.52, hasStuntKit: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['circus_juggling_pins', 'street_skate_ramp', 'vintage_penny_farthing', 'performer_top_hat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['circus_crimson', 'street_teal', 'trials_gold'], 'circus_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelSize = clamp(options.wheelSize, 0.28, 0.44, 0.36);
    const seatHeight = clamp(options.seatHeight, 0.44, 0.72, 0.56);
    const hasStuntKit = options.hasStuntKit !== undefined ? Boolean(options.hasStuntKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelSize, seatHeight, hasStuntKit, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        circus_crimson: { frame: '#C93B4B', accent: '#D4A24C', leather: '#5A3A22', trim: '#2A2F38', light: '#FF9E2C' },
        street_teal: { frame: '#1F8A8C', accent: '#00E5FF', leather: '#323842', trim: '#22262E', light: '#00E5FF' },
        trials_gold: { frame: '#D4A24C', accent: '#E63946', leather: '#4A3120', trim: '#252930', light: '#FFBE0B' }
    };
    const pal = PALETTES[colorway] || PALETTES.circus_crimson;
    const accentHex = resolveHex(accentColor, pal.accent);
    const lightHex = resolveHex(accentColor, pal.light);

    const rWheel = wheelSize * S;
    const tireW = 0.082 * S;
    const crownY = rWheel * 2.0 + 0.058 * S;
    const forkHalfW = tireW * 0.5 + 0.048 * S;
    const crankX = forkHalfW + 0.036 * S;
    const pedalW = 0.105 * S;

    const L = strictLayout({
        S,
        rWheel,
        tireW,
        rTireInner: rWheel - 0.056 * S,
        rRimOuter: rWheel - 0.048 * S,
        rRimInner: rWheel - 0.080 * S,
        rHub: 0.036 * S,
        rFlange: 0.048 * S,
        flangeX: 0.034 * S,
        forkHalfW,
        crownHalfW: forkHalfW * 0.88,
        crownY,
        crankX,
        crankLen: rWheel * 0.42,
        pedalW,
        pedalX: crankX + 0.022 * S + pedalW * 0.5,
        postBaseY: crownY + 0.055 * S,
        saddleBaseY: crownY + seatHeight * S,
        saddleTopY: crownY + seatHeight * S + 0.072 * S,
        rPost: 0.018 * S,
        rForkTube: 0.019 * S,
        hasStuntKit
    });

    const matFrame = makeMat('mat_uni_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.24, metalness: 0.16,
        hdrClearcoat: 0.82, hdrClearcoatRoughness: 0.14
    });
    const matTrim = makeMat('mat_uni_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'rubber'
    });
    const matLeather = makeMat('mat_uni_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matBrass = makeMat('mat_uni_brass', 'metal_hardware', {
        color: accentHex, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_uni_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matAlloy = makeMat('mat_uni_alloy', 'metal_hardware', {
        color: '#A8B4C2', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });

    // Wheel-local spinning materials enforce radial_x AO so shadows never flip during Drive roll
    const matTire = makeMat('mat_uni_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_uni_rim', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRimStripe = makeMat('mat_uni_rim_stripe', 'primary_surface', {
        color: accentHex, roughness: 0.28, metalness: 0.24, aoAxis: 'radial_x'
    });
    const matSpoke = makeMat('mat_uni_spoke', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94, aoAxis: 'radial_x'
    });
    const matCrank = makeMat('mat_uni_crank', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matReflector = makeMat('mat_uni_reflector', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.06, aoAxis: 'radial_x',
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.1 : 0.18,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.1, nightUseAccent: false
    });
    const matHeadLight = makeMat('mat_uni_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_uni_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matBadgeDecal = makeCanvasDecal('mat_uni_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.frame;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.68, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('UNI', cx, cy - h * 0.04, w * 0.56);
        ctx.fillStyle = accentHex;
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.fillText('PRO-1', cx, cy + h * 0.18, w * 0.52);
    }, { width: roleProfile.decalRes || 512, height: roleProfile.decalRes || 512, clipCircle: true, roughness: 0.28, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.circus_crimson;
        const ax = rHex(applied.accentColor, p.accent);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_uni_frame) matByName.mat_uni_frame.color.set(p.frame);
        if (matByName.mat_uni_leather) matByName.mat_uni_leather.color.set(p.leather);
        if (matByName.mat_uni_brass) matByName.mat_uni_brass.color.set(ax);
        if (matByName.mat_uni_rim_stripe) matByName.mat_uni_rim_stripe.color.set(ax);
        if (matByName.mat_uni_headlight) {
            matByName.mat_uni_headlight.color.set(lx);
            setDayEmissive(matByName.mat_uni_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_uni_headlight, lx, 1.55);
        }
    });

    // ---- Single-Root Kinematic Hierarchy ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 18], z: [-18, 18] }
    }));

    const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_pivot', chassisPivot, [0, L.rWheel, 0], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));

    // ---- 1. Wheel Assembly (Tire, Treads, Deep Rim, Hub, 12 Spokes, Valve, Cranks & Pedals) ----
    const rCarcass = L.rWheel - 0.011 * S;
    const hwTire = L.tireW * 0.5;
    const tireGeo = makeLatheProfile([
        [L.rTireInner, -hwTire * 0.68],
        [L.rTireInner + 0.012 * S, -hwTire * 0.94],
        [rCarcass - 0.018 * S, -hwTire],
        [rCarcass - 0.004 * S, -hwTire * 0.72],
        [rCarcass, -hwTire * 0.32],
        [rCarcass, hwTire * 0.32],
        [rCarcass - 0.004 * S, hwTire * 0.72],
        [rCarcass - 0.018 * S, hwTire],
        [L.rTireInner + 0.012 * S, hwTire * 0.94],
        [L.rTireInner, hwTire * 0.68],
        [L.rTireInner, -hwTire * 0.68]
    ], 24);
    tireGeo.rotateZ(Math.PI * 0.5);
    wheelPivot.add(markNamedPart(makeMesh('wheel_tire_carcass', tireGeo, matTire)));
    tireGeo.dispose();

    const treadCount = 12;
    const treadGeo = makeRoundedBox(L.tireW * 0.78, 0.024 * S, 0.044 * S, 0.006 * S, 1, 2.4);
    for (let i = 0; i < treadCount; i++) {
        const ang = (i / treadCount) * Math.PI * 2;
        const tread = makeMesh(`wheel_tread_${i}`, treadGeo, matTire);
        const rBlock = rCarcass - 0.001 * S;
        tread.position.set(0, Math.cos(ang) * rBlock, Math.sin(ang) * rBlock);
        tread.rotation.x = ang;
        wheelPivot.add(tread);
    }
    treadGeo.dispose();

    const hwRim = L.tireW * 0.42;
    const rimGeo = makeLatheProfile([
        [L.rRimInner, -hwRim * 0.55],
        [L.rRimOuter - 0.012 * S, -hwRim],
        [L.rRimOuter, -hwRim * 0.92],
        [L.rRimOuter, hwRim * 0.92],
        [L.rRimOuter - 0.012 * S, hwRim],
        [L.rRimInner, hwRim * 0.55],
        [L.rRimInner, -hwRim * 0.55]
    ], 24);
    rimGeo.rotateZ(Math.PI * 0.5);
    wheelPivot.add(markNamedPart(makeMesh('wheel_rim_alloy', rimGeo, matRim)));
    rimGeo.dispose();

    const rStripeMid = (L.rRimInner + L.rRimOuter) * 0.5;
    const stripeGeo = makeLatheProfile([
        [rStripeMid - 0.006 * S, -0.004 * S],
        [rStripeMid + 0.006 * S, -0.004 * S],
        [rStripeMid + 0.006 * S, 0.004 * S],
        [rStripeMid - 0.006 * S, 0.004 * S],
        [rStripeMid - 0.006 * S, -0.004 * S]
    ], 24);
    stripeGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const stripe = makeMesh(`wheel_rim_stripe_${sgn > 0 ? 'l' : 'r'}`, stripeGeo, matRimStripe);
        stripe.position.x = sgn * (hwRim * 0.86);
        wheelPivot.add(stripe);
    }
    stripeGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -(L.flangeX + 0.018 * S)],
        [L.rHub * 0.72, -(L.flangeX + 0.018 * S)],
        [L.rHub * 0.72, -(L.flangeX + 0.005 * S)],
        [L.rFlange, -(L.flangeX + 0.005 * S)],
        [L.rFlange, -(L.flangeX - 0.006 * S)],
        [L.rHub * 0.78, -(L.flangeX - 0.009 * S)],
        [L.rHub * 0.78, L.flangeX - 0.009 * S],
        [L.rFlange, L.flangeX - 0.006 * S],
        [L.rFlange, L.flangeX + 0.005 * S],
        [L.rHub * 0.72, L.flangeX + 0.005 * S],
        [L.rHub * 0.72, L.flangeX + 0.018 * S],
        [0, L.flangeX + 0.018 * S]
    ], 18);
    hubGeo.rotateZ(Math.PI * 0.5);
    wheelPivot.add(markNamedPart(makeMesh('wheel_hub_shell', hubGeo, matRim)));
    hubGeo.dispose();

    const axleHalfX = L.crankX + 0.016 * S;
    const axleGeo = makeLatheProfile([
        [0, -axleHalfX],
        [0.015 * S, -axleHalfX],
        [0.015 * S, axleHalfX],
        [0, axleHalfX]
    ], 12);
    axleGeo.rotateZ(Math.PI * 0.5);
    wheelPivot.add(makeMesh('wheel_axle_shaft', axleGeo, matSpoke));
    axleGeo.dispose();

    const spokeCount = 12;
    for (let i = 0; i < spokeCount; i++) {
        const sgn = i % 2 === 0 ? 1 : -1;
        const angHub = (i / spokeCount) * Math.PI * 2;
        const angRim = angHub + sgn * 0.24;
        const pHub = [sgn * L.flangeX, Math.cos(angHub) * (L.rFlange - 0.006 * S), Math.sin(angHub) * (L.rFlange - 0.006 * S)];
        const pRim = [0, Math.cos(angRim) * (L.rRimInner + 0.005 * S), Math.sin(angRim) * (L.rRimInner + 0.005 * S)];
        makeStrutBetween(`wheel_spoke_${i}`, pHub, pRim, 0.0042 * S, matSpoke, { embed: 0.006 * S, radialSeg: 6, parent: wheelPivot });
    }

    const valveGeo = makeLatheProfile([
        [0, 0], [0.006 * S, 0], [0.006 * S, 0.028 * S], [0.008 * S, 0.032 * S], [0.008 * S, 0.042 * S], [0, 0.042 * S]
    ], 8);
    const valveMesh = makeMesh('wheel_valve_stem', valveGeo, matBrass);
    valveMesh.position.set(0, -(L.rRimInner - 0.004 * S), 0);
    wheelPivot.add(valveMesh);
    valveGeo.dispose();

    // Direct-drive crank arms (180 deg apart) + counter-rotating pedal pivots
    const crankPts = [
        [-0.020 * S, -0.022 * S],
        [0.020 * S, -0.022 * S],
        [0.015 * S, L.crankLen + 0.018 * S],
        [-0.015 * S, L.crankLen + 0.018 * S]
    ];
    const crankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crankPts, 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }));
    const boltGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.012 * S], [0, 0.012 * S]], 8);
    boltGeo.rotateZ(Math.PI * 0.5);

    const pedalBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedalW, 0.024 * S, 0.092 * S, 0.006 * S, 2, 2.5));
    const pedalRefGeo = makeRoundedBox(L.pedalW * 0.68, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.6);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const crank = makeMesh(`crank_arm_${side}`, crankGeo, matCrank);
        crank.position.set(sgn * L.crankX, 0, 0);
        if (side === 'r') crank.rotation.x = Math.PI;
        wheelPivot.add(markNamedPart(crank));

        const cBolt = makeMesh(`crank_bolt_${side}`, boltGeo, matSpoke);
        cBolt.position.set(sgn * (L.crankX + 0.008 * S), 0, 0);
        wheelPivot.add(cBolt);

        const pedalY = sgn * L.crankLen;
        const pPivot = markNamedPart(mountPivotAtLocal(`pedal_${side}_pivot`, wheelPivot, [sgn * L.pedalX, pedalY, 0], {
            role: 'pedal_level', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        pPivot.add(makeMesh(`pedal_body_${side}`, pedalBodyGeo, matTrim));
        makeStrutBetween(`pedal_spindle_${side}`, [-sgn * (L.pedalW * 0.5 + 0.024 * S), 0, 0], [sgn * L.pedalW * 0.35, 0, 0], 0.008 * S, matSpoke, { embed: 0.006 * S, radialSeg: 8, parent: pPivot });
        for (const rSgn of [-1, 1]) {
            const ref = makeMesh(`pedal_reflector_${side}_${rSgn > 0 ? 'f' : 'r'}`, pedalRefGeo, matReflector, false);
            ref.position.set(0, 0, rSgn * 0.047 * S);
            pPivot.add(ref);
        }
        addSocket(`foot_ik_${side}`, pPivot, [0, 0.014 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
    }
    crankGeo.dispose();
    boltGeo.dispose();
    pedalBodyGeo.dispose();
    pedalRefGeo.dispose();

    // ---- 2. Fork, Bearing Housings, CNC Crown & Head Badge ----
    const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.056 * S, 0.062 * S, 0.009 * S, 2, 2.5));
    const capGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.064 * S, 0.006 * S, 1, 2.5);
    const bBoltGeo = makeLatheProfile([[0, 0], [0.0055 * S, 0], [0.0055 * S, 0.014 * S], [0, 0.014 * S]], 6);
    const gussetGeo = makeRoundedBox(0.046 * S, 0.042 * S, 0.056 * S, 0.008 * S, 2, 2.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bHost = makeMesh(`bearing_housing_${side}`, bearingGeo, matAlloy);
        bHost.position.set(sgn * L.forkHalfW, L.rWheel + 0.012 * S, 0);
        chassisPivot.add(markNamedPart(bHost));

        const bCap = makeMesh(`bearing_cap_${side}`, capGeo, matTrim);
        bCap.position.set(sgn * L.forkHalfW, L.rWheel - 0.022 * S, 0);
        chassisPivot.add(bCap);

        for (const zSgn of [-1, 1]) {
            const bBolt = makeMesh(`bearing_bolt_${side}_${zSgn > 0 ? 'f' : 'r'}`, bBoltGeo, matChrome);
            bBolt.position.set(sgn * L.forkHalfW, L.rWheel - 0.036 * S, zSgn * 0.020 * S);
            chassisPivot.add(bBolt);
        }

        const legPts = [
            [sgn * L.forkHalfW, L.rWheel + 0.028 * S, 0],
            [sgn * (L.forkHalfW + 0.006 * S), L.rWheel + (L.crownY - L.rWheel) * 0.42, 0],
            [sgn * (L.crownHalfW + 0.008 * S), L.crownY - 0.045 * S, 0],
            [sgn * L.crownHalfW, L.crownY, 0]
        ];
        const legGeo = makeTaperedTube(legPts, [L.rForkTube * 0.96, L.rForkTube * 1.08, L.rForkTube * 1.12, L.rForkTube], 12, 10, {
            profile: 'round', capEnds: true
        });
        chassisPivot.add(markNamedPart(makeMesh(`fork_blade_${side}`, legGeo, matFrame)));
        legGeo.dispose();

        const gusset = makeMesh(`fork_gusset_${side}`, gussetGeo, matFrame);
        gusset.position.set(sgn * L.crownHalfW, L.crownY - 0.010 * S, 0);
        chassisPivot.add(gusset);
    }
    bearingGeo.dispose();
    capGeo.dispose();
    bBoltGeo.dispose();
    gussetGeo.dispose();

    const crownW = L.crownHalfW * 2.0 + 0.052 * S;
    const crownMesh = markNamedPart(makeMesh(
        'fork_crown_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(crownW, 0.044 * S, 0.062 * S, 0.011 * S, 2, 2.5)),
        matFrame
    ));
    crownMesh.position.set(0, L.crownY, 0);
    chassisPivot.add(crownMesh);

    const crownGrip = makeMesh(
        'fork_crown_grip_pad',
        makeRoundedBox(crownW * 0.86, 0.010 * S, 0.048 * S, 0.003 * S, 1, 2.6),
        matTrim
    );
    crownGrip.position.set(0, L.crownY + 0.024 * S, 0);
    chassisPivot.add(crownGrip);

    // Front circular head badge with 512px emblem decal
    const badgePlateGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.008 * S], [0.022 * S, 0.011 * S], [0, 0.011 * S]], 16);
    badgePlateGeo.rotateX(Math.PI * 0.5);
    const badgePlate = makeMesh('head_badge_plate', badgePlateGeo, matBrass);
    badgePlate.position.set(0, L.crownY + 0.048 * S, 0.022 * S);
    chassisPivot.add(badgePlate);
    badgePlateGeo.dispose();

    const seatTubeStub = makeMesh(
        'seat_tube_collar',
        makeLatheProfile([[0, 0], [L.rPost + 0.010 * S, 0], [L.rPost + 0.010 * S, 0.088 * S], [0, 0.088 * S]], 14),
        matFrame
    );
    seatTubeStub.position.set(0, L.crownY + 0.012 * S, 0);
    chassisPivot.add(seatTubeStub);

    mountSurfaceDecal('head_badge_decal', badgePlate, matBadgeDecal, [0.042 * S, 0.042 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    const clampMesh = makeMesh(
        'seatpost_qr_clamp',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.058 * S, 0.009 * S, 2, 2.5)),
        matBrass
    );
    clampMesh.position.set(0, L.crownY + 0.098 * S, 0);
    chassisPivot.add(markNamedPart(clampMesh));

    // Asymmetric left-side quick-release lever
    const qrLever = makeMesh(
        'seatpost_qr_lever',
        makeRoundedBox(0.056 * S, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.6),
        matChrome
    );
    qrLever.position.set(0.046 * S, L.crownY + 0.098 * S, -0.016 * S);
    qrLever.rotation.y = 0.28;
    chassisPivot.add(qrLever);

    // ---- 3. Telescoping Seatpost & Contoured Banana Saddle ----
    const seatPostPivot = markNamedPart(mountPivotAtLocal('seat_post_pivot', chassisPivot, [0, L.postBaseY, 0], {
        role: 'seat_adjust', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08 * S, 0.10 * S] }, defaultOpenRatio: 0
    }));

    const postLen = (L.saddleBaseY - L.postBaseY) + 0.025 * S;
    const postMesh = markNamedPart(makeMesh(
        'seat_post_shaft',
        makeLatheProfile([[0, -0.020 * S], [L.rPost, -0.020 * S], [L.rPost, postLen], [0, postLen]], 14),
        matChrome
    ));
    seatPostPivot.add(postMesh);

    const saddleLocalY = L.saddleBaseY - L.postBaseY;
    const railBracket = makeMesh(
        'saddle_rail_bracket',
        bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.024 * S, 0.128 * S, 0.006 * S, 2, 2.5)),
        matAlloy
    );
    railBracket.position.set(0, saddleLocalY + 0.008 * S, 0);
    seatPostPivot.add(railBracket);

    // Contoured banana-profile unicycle saddle lofted along Z (-0.17*S rear -> +0.16*S front)
    const ovalPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ovalPts.push([Math.cos(a), Math.sin(a) * 0.78]);
    }
    const saddlePath = [
        [0, saddleLocalY + 0.078 * S, -0.175 * S],
        [0, saddleLocalY + 0.036 * S, -0.075 * S],
        [0, saddleLocalY + 0.026 * S, 0.015 * S],
        [0, saddleLocalY + 0.052 * S, 0.105 * S],
        [0, saddleLocalY + 0.074 * S, 0.165 * S]
    ];
    const saddleShellGeo = makeLoftSurface(saddlePath, [
        { t: 0.0, profile: ovalPts, scaleX: 0.086 * S, scaleY: 0.024 * S },
        { t: 0.30, profile: ovalPts, scaleX: 0.078 * S, scaleY: 0.028 * S },
        { t: 0.58, profile: ovalPts, scaleX: 0.058 * S, scaleY: 0.026 * S },
        { t: 0.85, profile: ovalPts, scaleX: 0.052 * S, scaleY: 0.024 * S },
        { t: 1.0, profile: ovalPts, scaleX: 0.048 * S, scaleY: 0.022 * S }
    ], { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    seatPostPivot.add(markNamedPart(makeMesh('saddle_shell_base', saddleShellGeo, matTrim)));
    saddleShellGeo.dispose();

    const cushionPath = saddlePath.map(([x, y, z]) => [x, y + 0.015 * S, z]);
    const cushionGeo = makeLoftSurface(cushionPath, [
        { t: 0.0, profile: ovalPts, scaleX: 0.080 * S, scaleY: 0.022 * S },
        { t: 0.30, profile: ovalPts, scaleX: 0.074 * S, scaleY: 0.026 * S },
        { t: 0.58, profile: ovalPts, scaleX: 0.054 * S, scaleY: 0.024 * S },
        { t: 0.85, profile: ovalPts, scaleX: 0.048 * S, scaleY: 0.022 * S },
        { t: 1.0, profile: ovalPts, scaleX: 0.044 * S, scaleY: 0.020 * S }
    ], { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    seatPostPivot.add(markNamedPart(makeMesh('saddle_cushion_pad', cushionGeo, matLeather)));
    cushionGeo.dispose();

    const frontBumper = makeMesh(
        'saddle_front_grab_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.046 * S, 0.068 * S, 0.014 * S, 2, 2.5)),
        matTrim
    );
    frontBumper.position.set(0, saddleLocalY + 0.072 * S, 0.175 * S);
    frontBumper.rotation.x = -0.22;
    const rearBumper = makeMesh(
        'saddle_rear_scuff_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(0.168 * S, 0.048 * S, 0.062 * S, 0.014 * S, 2, 2.5)),
        matTrim
    );
    rearBumper.position.set(0, saddleLocalY + 0.076 * S, -0.180 * S);
    rearBumper.rotation.x = 0.24;
    seatPostPivot.add(markNamedPart(frontBumper), markNamedPart(rearBumper));

    // ---- 4. Optional Street / Stunt Kit (Structure Knob) ----
    if (L.hasStuntKit) {
        // Curved mini mudguard fender arch with twin stays (strictly clear of tire & crown)
        const fenderPts = [];
        const rFender = L.rWheel + 0.028 * S;
        for (let i = 0; i <= 8; i++) {
            const ang = (-0.66 + (i / 8) * 1.32);
            fenderPts.push([0, L.rWheel + Math.cos(ang) * rFender, Math.sin(ang) * rFender]);
        }
        const fenderGeo = makeTaperedTube(fenderPts, L.tireW * 0.56, 12, 10, {
            profile: 'd_trim', aspect: 0.24, normalHint: [0, 1, 0], capEnds: true
        });
        chassisPivot.add(markNamedPart(makeMesh('stunt_mini_fender', fenderGeo, matFrame)));
        fenderGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `fender_stay_${tag}`,
                [sgn * L.crownHalfW, L.crownY - 0.030 * S, 0],
                [sgn * (L.tireW * 0.36), L.rWheel + Math.cos(0.56) * rFender, -Math.sin(0.56) * rFender],
                0.005 * S, matChrome, { embed: 0.008 * S, radialSeg: 6, parent: chassisPivot }
            );
        }

        // Front compact LED headlight pod on crown
        const hlBracket = makeMesh('headlight_bracket', makeRoundedBox(0.024 * S, 0.026 * S, 0.044 * S, 0.005 * S, 1, 2.5), matAlloy);
        hlBracket.position.set(0, L.crownY - 0.004 * S, 0.044 * S);
        const hlBodyGeo = makeLatheProfile([[0, 0], [0.026 * S, 0.004 * S], [0.030 * S, 0.028 * S], [0.030 * S, 0.056 * S], [0, 0.056 * S]], 14);
        hlBodyGeo.rotateX(Math.PI * 0.5);
        const hlBody = makeMesh('headlight_housing', hlBodyGeo, matTrim);
        hlBody.position.set(0, L.crownY - 0.002 * S, 0.038 * S);
        hlBodyGeo.dispose();
        const hlLensGeo = makeLatheProfile([[0, 0], [0.025 * S, 0], [0.023 * S, 0.010 * S], [0, 0.012 * S]], 14);
        hlLensGeo.rotateX(Math.PI * 0.5);
        const hlLens = makeMesh('headlight_lens', hlLensGeo, matHeadLight, false);
        hlLens.position.set(0, L.crownY - 0.002 * S, 0.092 * S);
        hlLensGeo.dispose();
        chassisPivot.add(hlBracket, markNamedPart(hlBody), hlLens);

        // Rear LED taillight pod under rear saddle bumper
        const tlBody = makeMesh('taillight_housing', makeRoundedBox(0.072 * S, 0.026 * S, 0.030 * S, 0.007 * S, 1, 2.5), matTrim);
        tlBody.position.set(0, saddleLocalY + 0.048 * S, -0.178 * S);
        const tlLens = makeMesh('taillight_lens', makeRoundedBox(0.056 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(0, saddleLocalY + 0.048 * S, -0.192 * S);
        seatPostPivot.add(tlBody, tlLens);

        // Asymmetric hero accent 1: leather mini tool pouch strapped to right (-X) upper fork blade
        const pouchX = -(L.crownHalfW + 0.026 * S);
        const pouchY = L.crownY - 0.092 * S;
        const pouchBody = makeMesh('fork_tool_pouch', bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.098 * S, 0.072 * S, 0.012 * S, 2, 2.4)), matLeather);
        pouchBody.position.set(pouchX, pouchY, -0.004 * S);
        pouchBody.rotation.z = -0.06;
        const pouchFlap = makeMesh('fork_pouch_flap', makeRoundedBox(0.050 * S, 0.034 * S, 0.076 * S, 0.010 * S, 1, 2.4), matLeather);
        pouchFlap.position.set(pouchX - 0.003 * S, pouchY + 0.034 * S, -0.004 * S);
        const pouchBuckle = makeMesh('fork_pouch_buckle', makeRoundedBox(0.010 * S, 0.020 * S, 0.018 * S, 0.003 * S, 1, 2.6), matBrass);
        pouchBuckle.position.set(pouchX - 0.026 * S, pouchY + 0.018 * S, -0.004 * S);
        chassisPivot.add(markNamedPart(pouchBody), pouchFlap, pouchBuckle);

        // Asymmetric hero accent 2: classic brass bell mounted on left (+X) fork shoulder
        const bellX = L.crownHalfW + 0.008 * S;
        const bellY = L.crownY + 0.026 * S;
        const bellDomeGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.012 * S], [0.018 * S, 0.024 * S], [0.008 * S, 0.029 * S], [0, 0.030 * S]], 14);
        const bellDome = makeMesh('circus_bell_dome', bellDomeGeo, matBrass);
        bellDome.position.set(bellX, bellY, 0.012 * S);
        bellDomeGeo.dispose();
        const bellHammer = makeMesh('circus_bell_hammer', makeRoundedBox(0.024 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.6), matTrim);
        bellHammer.position.set(bellX + 0.022 * S, bellY + 0.008 * S, 0.012 * S);
        chassisPivot.add(markNamedPart(bellDome), bellHammer);
    }

    // ---- Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.saddleTopY, -0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_unicycle_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: 0,
            seatHeight: Number(L.saddleTopY.toFixed(4))
        }
    });
}