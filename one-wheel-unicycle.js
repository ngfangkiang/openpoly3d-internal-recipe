// Asset: one_wheel_unicycle | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Single-wheel acrobatic & street unicycle with spoked hub, articulated pedals,
// banana saddle, crown badge decal, optional mudguard/lights, and stunt pegs.

export const meta = {
    id: 'one_wheel_unicycle',
    name: 'One-Wheel Unicycle',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_vehicle', 'rolling_wheel', 'adjustable_seatpost'],
    sceneTags: ['vehicle', 'unicycle', 'one_wheel', 'circus', 'street', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'circus_crimson', options: ['circus_crimson', 'street_cobalt', 'stealth_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelDiameter: { type: 'number', group: 'proportion', default: 0.62, min: 0.50, max: 0.74, step: 0.04 },
        hasLightKit: { type: 'boolean', group: 'structure', default: true },
        hasStuntPegs: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Circus Classic', values: { colorway: 'circus_crimson', accentColor: '', wheelDiameter: 0.62, hasLightKit: true, hasStuntPegs: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: '20" Trials Mini', values: { colorway: 'street_cobalt', accentColor: '', wheelDiameter: 0.50, hasLightKit: false, hasStuntPegs: true, nightMode: false, scale: 0.9 } },
        grand_max: { label: '29" Touring Cruiser', values: { colorway: 'circus_crimson', accentColor: '', wheelDiameter: 0.74, hasLightKit: true, hasStuntPegs: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Street Rider', values: { colorway: 'stealth_carbon', accentColor: '#00E5FF', wheelDiameter: 0.66, hasLightKit: true, hasStuntPegs: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Freestyle Stunt', values: { colorway: 'street_cobalt', accentColor: '#FF9E2C', wheelDiameter: 0.58, hasLightKit: false, hasStuntPegs: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['street_trick_ramp', 'acrobat_juggling_pins', 'vinyl_circus_performer', 'urban_bike_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeLoftSurface,
        makeRecessedPanel, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['circus_crimson', 'street_cobalt', 'stealth_carbon'], 'circus_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelDiameter = clamp(options.wheelDiameter, 0.50, 0.74, 0.62);
    const hasLightKit = options.hasLightKit !== undefined ? Boolean(options.hasLightKit) : true;
    const hasStuntPegs = options.hasStuntPegs !== undefined ? Boolean(options.hasStuntPegs) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelDiameter, hasLightKit, hasStuntPegs, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        circus_crimson: { frame: '#C93B4B', saddle: '#5A3A22', trim: '#262B34', rim: '#C6D0DC', brass: '#D4A24C', light: '#FFF3C4' },
        street_cobalt: { frame: '#2F6FD6', saddle: '#2B303A', trim: '#20242C', rim: '#B8C4D0', brass: '#FF9E2C', light: '#00E5FF' },
        stealth_carbon: { frame: '#2E3440', saddle: '#1F232A', trim: '#171A20', rim: '#7E8896', brass: '#00E5FF', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.circus_crimson;
    const lightHex = resolveHex(accentColor, pal.light);
    const accentHex = resolveHex(accentColor, pal.brass);

    const rWheelRaw = wheelDiameter * 0.5 * S;
    const rTireTubeRaw = Math.max(0.036 * S, rWheelRaw * 0.145);
    const rRimOuterRaw = rWheelRaw - rTireTubeRaw * 1.18;
    const rRimInnerRaw = rRimOuterRaw - 0.022 * S;
    const crownYRaw = rWheelRaw * 2 + 0.056 * S;
    const seatTubeH = 0.115 * S;
    const seatClampYRaw = crownYRaw + seatTubeH;
    const seatpostLenRaw = 0.21 * S;

    const L = strictLayout({
        S,
        rWheel: rWheelRaw,
        rTireTube: rTireTubeRaw,
        tireHalfW: rTireTubeRaw * 0.94,
        rRimOuter: rRimOuterRaw,
        rRimInner: rRimInnerRaw,
        rimHalfW: rTireTubeRaw * 0.64,
        rHub: 0.024 * S,
        rHubFlange: 0.042 * S,
        hubHalfW: 0.046 * S,
        forkHalfW: rTireTubeRaw + 0.038 * S,
        crownY: crownYRaw,
        crownW: (rTireTubeRaw + 0.038 * S) * 2 + 0.034 * S,
        crownH: 0.036 * S,
        crownD: 0.056 * S,
        seatTubeH,
        seatClampY: seatClampYRaw,
        rSeatTube: 0.020 * S,
        rSeatpost: 0.0155 * S,
        seatpostLen: seatpostLenRaw,
        crankX: rTireTubeRaw + 0.058 * S,
        crankLen: Math.min(0.145 * S, rWheelRaw * 0.45),
        pedalX: rTireTubeRaw + 0.072 * S,
        pedalW: 0.092 * S,
        pedalH: 0.022 * S,
        pedalD: 0.078 * S,
        saddleLen: 0.31 * S,
        saddleW: 0.128 * S,
        saddleTopLocalY: seatpostLenRaw + 0.064 * S,
        saddleWorldY: seatClampYRaw + seatpostLenRaw + 0.064 * S,
        hasLightKit,
        hasStuntPegs
    });

    const matFrame = makeMat('mat_uni_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.24, metalness: 0.16, hdrClearcoat: 0.78
    });
    const matSaddle = makeMat('mat_uni_saddle', 'cloth_accent', {
        color: pal.saddle, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matTrim = makeMat('mat_uni_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.05, microKind: 'knurled_grip'
    });
    const matTire = makeMat('mat_uni_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_uni_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_uni_chrome', 'metal_hardware', {
        color: '#D8E0E8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matChromeWheel = makeMat('mat_uni_chrome_wheel', 'metal_hardware', {
        color: '#D2DCE6', roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matAccentMetal = makeMat('mat_uni_accent', 'metal_hardware', {
        color: accentHex, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matAccentStatic = makeMat('mat_uni_accent_static', 'metal_hardware', {
        color: accentHex, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matHeadlight = makeMat('mat_uni_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_uni_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matReflector = makeMat('mat_uni_reflector', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.08, aoAxis: 'radial_x',
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 0.95 : 0.14,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.14,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.95, nightUseAccent: false
    });

    const badgeDecalMat = makeCanvasDecal('mat_uni_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232C';
        ctx.beginPath();
        ctx.roundRect(18, 18, w - 36, h - 36, 26);
        ctx.fill();
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(106, h * 0.5, 48, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.arc(106, h * 0.5, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('UNI-1', 178, h * 0.42, w - 210);
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('PRO SERIES', 180, h * 0.70, w - 210);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.circus_crimson;
        const lx = rHex(applied.accentColor, p.light);
        const ax = rHex(applied.accentColor, p.brass);
        if (matByName.mat_uni_frame) matByName.mat_uni_frame.color.set(p.frame);
        if (matByName.mat_uni_saddle) matByName.mat_uni_saddle.color.set(p.saddle);
        if (matByName.mat_uni_trim) matByName.mat_uni_trim.color.set(p.trim);
        if (matByName.mat_uni_rim) matByName.mat_uni_rim.color.set(p.rim);
        if (matByName.mat_uni_accent) matByName.mat_uni_accent.color.set(ax);
        if (matByName.mat_uni_accent_static) matByName.mat_uni_accent_static.color.set(ax);
        if (matByName.mat_uni_headlight) {
            matByName.mat_uni_headlight.color.set(lx);
            setDayEmissive(matByName.mat_uni_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_uni_headlight, lx, 1.55);
        }
    });

    // ---- 1. Single-Root Chassis Pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 15], z: [-15, 15] }
    }));

    // ---- 2. Main Wheel Pivot (Rolls around X) ----
    const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_main_pivot', chassisPivot, [0, L.rWheel, 0], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));

    // Sculpted Tire (Lathe rotated onto X axle so radial_x AO aligns perfectly)
    const rTireMajor = L.rWheel - L.rTireTube;
    const tireProf = [];
    const tireSegProf = 12;
    for (let i = 0; i <= tireSegProf; i++) {
        const a = (i / tireSegProf) * Math.PI * 2;
        const rx = rTireMajor + Math.cos(a) * L.rTireTube;
        const ry = Math.sin(a) * L.tireHalfW;
        tireProf.push([Math.max(0.01 * S, rx), ry]);
    }
    const tireGeo = makeLatheProfile(tireProf, lodSeg(28, 18), null, 38);
    tireGeo.rotateZ(Math.PI * 0.5);
    wheelPivot.add(markNamedPart(makeMesh('unicycle_tire', tireGeo, matTire)));
    tireGeo.dispose();

    // Chunky Tire Tread Lugs (14 radial blocks)
    const treadCount = 14;
    const treadGeo = makeRoundedBox(L.tireHalfW * 1.42, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.4);
    for (let i = 0; i < treadCount; i++) {
        const ang = (i / treadCount) * Math.PI * 2;
        const lug = makeMesh(`tire_tread_${i}`, treadGeo, matTire);
        const rLug = L.rWheel - 0.004 * S;
        lug.position.set(0, Math.cos(ang) * rLug, Math.sin(ang) * rLug);
        lug.rotation.x = ang;
        wheelPivot.add(lug);
    }
    treadGeo.dispose();

    // Double-Wall Alloy Rim + Reflective Rim Accent Band
    const rimGeo = makeLatheProfile([
        [L.rRimInner, -L.rimHalfW * 0.72],
        [L.rRimOuter, -L.rimHalfW],
        [L.rRimOuter, L.rimHalfW],
        [L.rRimInner, L.rimHalfW * 0.72],
        [L.rRimInner, -L.rimHalfW * 0.72]
    ], lodSeg(24, 16), null, 28);
    rimGeo.rotateZ(Math.PI * 0.5);
    wheelPivot.add(markNamedPart(makeMesh('wheel_rim', rimGeo, matRim)));
    rimGeo.dispose();

    const rimStripeGeo = new THREE.TorusGeometry((L.rRimOuter + L.rRimInner) * 0.5, 0.0045 * S, 6, lodSeg(24, 16));
    rimStripeGeo.rotateY(Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stripe = makeMesh(`rim_accent_band_${side}`, rimStripeGeo, matAccentMetal, false);
        stripe.position.set(sgn * (L.rimHalfW * 0.88), 0, 0);
        wheelPivot.add(stripe);
    }
    rimStripeGeo.dispose();

    // Central Forged Hub & Flanges
    const hubGeo = makeLatheProfile([
        [0, -L.hubHalfW - 0.01 * S],
        [L.rHub, -L.hubHalfW - 0.01 * S],
        [L.rHub, L.hubHalfW + 0.01 * S],
        [0, L.hubHalfW + 0.01 * S]
    ], lodSeg(14, 10), null, 24);
    hubGeo.rotateZ(Math.PI * 0.5);
    wheelPivot.add(markNamedPart(makeMesh('wheel_hub_core', hubGeo, matChromeWheel)));
    hubGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, -0.006 * S],
        [L.rHubFlange, -0.006 * S],
        [L.rHubFlange, 0.006 * S],
        [0, 0.006 * S]
    ], lodSeg(16, 10), null, 22);
    flangeGeo.rotateZ(Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fl = makeMesh(`hub_flange_${side}`, flangeGeo, matRim);
        fl.position.set(sgn * (L.hubHalfW * 0.72), 0, 0);
        wheelPivot.add(fl);
    }
    flangeGeo.dispose();

    // 12 Alternating Tension Spokes
    const spokeCount = 12;
    for (let i = 0; i < spokeCount; i++) {
        const ang = (i / spokeCount) * Math.PI * 2;
        const sgn = i % 2 === 0 ? 1 : -1;
        const pHub = [sgn * (L.hubHalfW * 0.72), Math.cos(ang) * (L.rHubFlange * 0.84), Math.sin(ang) * (L.rHubFlange * 0.84)];
        const angRim = ang + sgn * 0.22;
        const pRim = [0, Math.cos(angRim) * (L.rRimInner + 0.004 * S), Math.sin(angRim) * (L.rRimInner + 0.004 * S)];
        makeStrutBetween(`wheel_spoke_${i}`, pHub, pRim, 0.0032 * S, matChromeWheel, {
            embed: 0.006 * S, radialSeg: 6, parent: wheelPivot
        });
    }

    // Asymmetric Brass Air Valve Stem + Cap (Hero Asymmetry)
    const valveAng = 0.65;
    const pValveBase = [0, Math.cos(valveAng) * (L.rRimInner + 0.004 * S), Math.sin(valveAng) * (L.rRimInner + 0.004 * S)];
    const pValveTip = [0, Math.cos(valveAng) * (L.rRimInner - 0.028 * S), Math.sin(valveAng) * (L.rRimInner - 0.028 * S)];
    makeStrutBetween('valve_stem', pValveBase, pValveTip, 0.0042 * S, matAccentMetal, { embed: 0.005 * S, radialSeg: 6, parent: wheelPivot });
    const valveCap = makeMesh('valve_cap', makeRoundedBox(0.011 * S, 0.012 * S, 0.011 * S, 0.003 * S, 1, 2.5), matTrim);
    valveCap.position.set(pValveTip[0], pValveTip[1], pValveTip[2]);
    wheelPivot.add(valveCap);

    // Forged Crank Arms (180° Opposed) & Articulated Pedal Pivots
    const crankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.crankLen + 0.036 * S, 0.030 * S, 0.006 * S, 2, 2.4));
    const boltGeo = makeLatheProfile([[0, -0.008 * S], [0.012 * S, -0.008 * S], [0.012 * S, 0.008 * S], [0, 0.008 * S]], 8);
    boltGeo.rotateZ(Math.PI * 0.5);
    const pedalBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedalW, L.pedalH, L.pedalD, 0.006 * S, 2, 2.4));
    const pedalRefGeo = makeRoundedBox(L.pedalW * 0.64, L.pedalH * 0.44, 0.008 * S, 0.002 * S, 1, 2.5);

    const pedalPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const armDir = sgn; // left crank up (+Y), right crank down (-Y)
        const arm = markNamedPart(makeMesh(`crank_arm_${side}`, crankGeo, matChromeWheel));
        arm.position.set(sgn * L.crankX, armDir * L.crankLen * 0.5, 0);
        wheelPivot.add(arm);

        const cBolt = makeMesh(`crank_bolt_${side}`, boltGeo, matAccentMetal);
        cBolt.position.set(sgn * (L.crankX + 0.008 * S), 0, 0);
        wheelPivot.add(cBolt);

        const pPivot = markNamedPart(mountPivotAtLocal(`pedal_${side}_pivot`, wheelPivot, [sgn * L.pedalX, armDir * L.crankLen, 0], {
            role: 'pedal_level', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        pedalPivots[side] = pPivot;

        makeStrutBetween(`pedal_spindle_${side}`, [-sgn * 0.022 * S, 0, 0], [sgn * (L.pedalW * 0.52), 0, 0], 0.0065 * S, matChromeWheel, {
            embed: 0.006 * S, radialSeg: 6, parent: pPivot
        });
        const pBody = makeMesh(`pedal_body_${side}`, pedalBodyGeo, matTrim);
        pBody.position.set(sgn * (L.pedalW * 0.48), 0, 0);
        pPivot.add(pBody);

        for (const zSgn of [-1, 1]) {
            const ref = makeMesh(`pedal_reflector_${side}_${zSgn > 0 ? 'f' : 'r'}`, pedalRefGeo, matReflector, false);
            ref.position.set(sgn * (L.pedalW * 0.48), 0, zSgn * (L.pedalD * 0.5 + 0.002 * S));
            pPivot.add(ref);
        }
    }
    crankGeo.dispose();
    boltGeo.dispose();
    pedalBodyGeo.dispose();
    pedalRefGeo.dispose();

    // ---- 3. Fork, Axle Bridge, Dropouts & Crown Frame ----
    makeStrutBetween('axle_shaft', [-L.crankX - 0.006 * S, L.rWheel, 0], [L.crankX + 0.006 * S, L.rWheel, 0], 0.011 * S, matChrome, {
        embed: 0.006 * S, radialSeg: 8, parent: chassisPivot
    });

    const dropoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.056 * S, 0.048 * S, 0.008 * S, 2, 2.4));
    const dropoutCapGeo = makeRoundedBox(0.028 * S, 0.018 * S, 0.050 * S, 0.005 * S, 1, 2.4);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const drop = makeMesh(`dropout_housing_${side}`, dropoutGeo, matChrome);
        drop.position.set(sgn * L.forkHalfW, L.rWheel, 0);
        const cap = makeMesh(`dropout_cap_${side}`, dropoutCapGeo, matTrim);
        cap.position.set(sgn * L.forkHalfW, L.rWheel - 0.024 * S, 0);
        chassisPivot.add(drop, cap);

        const forkPts = [
            [sgn * L.forkHalfW, L.rWheel + 0.008 * S, 0],
            [sgn * (L.forkHalfW + 0.008 * S), L.rWheel * 1.48, 0],
            [sgn * (L.forkHalfW + 0.004 * S), L.rWheel * 1.84, 0],
            [sgn * (L.crownW * 0.41), L.crownY - 0.006 * S, 0]
        ];
        const bladeGeo = makeTaperedTube(forkPts, [0.015 * S, 0.017 * S, 0.018 * S, 0.019 * S], 14, 10, { capEnds: true });
        chassisPivot.add(markNamedPart(makeMesh(`fork_blade_${side}`, bladeGeo, matFrame)));
        bladeGeo.dispose();

        const gusset = makeMesh(`fork_gusset_${side}`, makeRoundedBox(0.024 * S, 0.036 * S, 0.034 * S, 0.006 * S, 1, 2.4), matFrame);
        gusset.position.set(sgn * (L.crownW * 0.34), L.crownY - 0.022 * S, 0);
        chassisPivot.add(gusset);
    }
    dropoutGeo.dispose();
    dropoutCapGeo.dispose();

    const forkCrown = markNamedPart(makeMesh(
        'fork_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.009 * S, 2, 2.4)),
        matFrame
    ));
    forkCrown.position.set(0, L.crownY, 0);
    chassisPivot.add(forkCrown);

    const gripPad = makeMesh('crown_grip_pad', makeRoundedBox(L.crownW * 0.86, 0.009 * S, L.crownD * 0.84, 0.003 * S, 1, 2.5), matTrim);
    gripPad.position.set(0, L.crownY + L.crownH * 0.5 + 0.002 * S, 0);
    chassisPivot.add(gripPad);

    mountSurfaceDecal('crown_badge_decal', forkCrown, badgeDecalMat, [L.crownW * 0.42, L.crownH * 0.78], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    // Seat Tube & Asymmetric Quick-Release Collar
    const seatTubeGeo = makeLatheProfile([
        [0, 0], [L.rSeatTube, 0], [L.rSeatTube, L.seatTubeH + 0.012 * S], [0, L.seatTubeH + 0.012 * S]
    ], lodSeg(14, 10));
    const seatTube = makeMesh('seat_tube', seatTubeGeo, matFrame);
    seatTube.position.set(0, L.crownY + L.crownH * 0.35, 0);
    chassisPivot.add(seatTube);
    seatTubeGeo.dispose();

    const clampCollarGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rSeatTube + 0.007 * S, -0.016 * S], [L.rSeatTube + 0.007 * S, 0.016 * S], [0, 0.016 * S]
    ], lodSeg(14, 10));
    const seatClamp = markNamedPart(makeMesh('seat_clamp_collar', clampCollarGeo, matAccentStatic));
    seatClamp.position.set(0, L.seatClampY, 0);
    chassisPivot.add(seatClamp);
    clampCollarGeo.dispose();

    const qrLeverPts = [
        [L.rSeatTube + 0.004 * S, L.seatClampY, -0.012 * S],
        [L.rSeatTube + 0.026 * S, L.seatClampY, -0.024 * S],
        [L.rSeatTube + 0.044 * S, L.seatClampY + 0.006 * S, -0.044 * S]
    ];
    const qrGeo = makeTaperedTube(qrLeverPts, [0.006 * S, 0.007 * S, 0.0085 * S], 8, 8, { capEnds: true });
    chassisPivot.add(makeMesh('seat_qr_lever', qrGeo, matChrome));
    qrGeo.dispose();

    // ---- 4. Telescoping Seatpost Pivot & Banana Saddle ----
    const seatpostPivot = markNamedPart(mountPivotAtLocal('seatpost_pivot', chassisPivot, [0, L.seatClampY, 0], {
        role: 'seatpost_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.06 * S, 0.10 * S] }
    }));

    const postGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rSeatpost, -0.04 * S], [L.rSeatpost, L.seatpostLen + 0.012 * S], [0, L.seatpostLen + 0.012 * S]
    ], lodSeg(14, 10));
    seatpostPivot.add(markNamedPart(makeMesh('seatpost_shaft', postGeo, matChrome)));
    postGeo.dispose();

    const railBracket = makeMesh('saddle_rail_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.026 * S, 0.115 * S, 0.006 * S, 2, 2.4)), matTrim);
    railBracket.position.set(0, L.seatpostLen + 0.014 * S, 0);
    seatpostPivot.add(railBracket);

    // Contoured Banana Saddle via Loft Surface along Z
    const saddlePath = [
        [0, L.seatpostLen + 0.072 * S, -L.saddleLen * 0.50],
        [0, L.seatpostLen + 0.042 * S, -L.saddleLen * 0.22],
        [0, L.seatpostLen + 0.036 * S, 0],
        [0, L.seatpostLen + 0.046 * S, L.saddleLen * 0.24],
        [0, L.seatpostLen + 0.076 * S, L.saddleLen * 0.50]
    ];
    const saddleStations = [
        { t: 0.0, profile: 'd_trim', scaleX: L.saddleW * 0.44, scaleY: 0.026 * S },
        { t: 0.25, profile: 'd_trim', scaleX: L.saddleW * 0.54, scaleY: 0.032 * S },
        { t: 0.50, profile: 'd_trim', scaleX: L.saddleW * 0.42, scaleY: 0.028 * S },
        { t: 0.78, profile: 'd_trim', scaleX: L.saddleW * 0.34, scaleY: 0.027 * S },
        { t: 1.0, profile: 'd_trim', scaleX: L.saddleW * 0.28, scaleY: 0.024 * S }
    ];
    const saddleCushionGeo = makeLoftSurface(saddlePath, saddleStations, {
        tubularSeg: lodSeg(16, 10), radialSeg: lodSeg(14, 10),
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    seatpostPivot.add(markNamedPart(makeMesh('saddle_cushion', saddleCushionGeo, matSaddle)));
    saddleCushionGeo.dispose();

    const saddleBaseGeo = makeLoftSurface(
        saddlePath.map(([x, y, z]) => [x, y - 0.012 * S, z]),
        saddleStations.map((st) => ({ t: st.t, profile: 'rect', scaleX: st.scaleX * 0.88, scaleY: 0.014 * S })),
        { tubularSeg: lodSeg(12, 8), radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );
    seatpostPivot.add(makeMesh('saddle_base_shell', saddleBaseGeo, matTrim));
    saddleBaseGeo.dispose();

    const stripeGeo = makeTaperedTube(
        saddlePath.map(([x, y, z]) => [x, y + 0.018 * S, z]),
        [0.010 * S, 0.012 * S, 0.011 * S, 0.010 * S, 0.008 * S],
        12, 6, { profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0], capEnds: true }
    );
    seatpostPivot.add(makeMesh('saddle_center_stripe', stripeGeo, matFrame));
    stripeGeo.dispose();

    // Front Trick Grab Handle & Rear Scuff Bumper
    const handlePts = [
        [0, L.seatpostLen + 0.068 * S, L.saddleLen * 0.44],
        [0, L.seatpostLen + 0.080 * S, L.saddleLen * 0.58],
        [0, L.seatpostLen + 0.056 * S, L.saddleLen * 0.62],
        [0, L.seatpostLen + 0.038 * S, L.saddleLen * 0.44]
    ];
    const grabGeo = makeTaperedTube(handlePts, 0.0115 * S, 12, 8, { capEnds: true });
    seatpostPivot.add(markNamedPart(makeMesh('saddle_grab_handle', grabGeo, matTrim)));
    grabGeo.dispose();

    const rearBumper = makeMesh('saddle_rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.saddleW * 0.78, 0.036 * S, 0.032 * S, 0.010 * S, 2, 2.4)), matTrim);
    rearBumper.position.set(0, L.seatpostLen + 0.072 * S, -L.saddleLen * 0.50);
    seatpostPivot.add(rearBumper);

    // ---- 5. Optional Structure: Mudguard Fender + Headlight & Taillight Kit ----
    if (L.hasLightKit) {
        const fenderPts = [];
        const fenderR = L.rWheel + 0.026 * S;
        for (let i = 0; i <= 10; i++) {
            const a = -0.18 - (i / 10) * 1.18; // spans from crown aft over rear tire
            fenderPts.push([0, L.rWheel + Math.cos(a) * fenderR, Math.sin(a) * fenderR]);
        }
        const fenderGeo = makeTaperedTube(fenderPts, L.tireHalfW * 1.16, 14, 8, {
            profile: 'strap', aspect: 0.16, normalHint: [1, 0, 0], capEnds: true
        });
        chassisPivot.add(markNamedPart(makeMesh('mudguard_fender', fenderGeo, matFrame)));
        fenderGeo.dispose();

        const stayEndAng = -1.24;
        const stayEndY = L.rWheel + Math.cos(stayEndAng) * (fenderR - 0.004 * S);
        const stayEndZ = Math.sin(stayEndAng) * (fenderR - 0.004 * S);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            makeStrutBetween(
                `fender_stay_${side}`,
                [sgn * L.forkHalfW, L.rWheel + 0.012 * S, -0.012 * S],
                [sgn * (L.tireHalfW * 0.96), stayEndY, stayEndZ],
                0.0042 * S, matChrome, { embed: 0.008 * S, radialSeg: 6, parent: chassisPivot }
            );
        }

        // Front LED Headlight Pod on Fork Crown
        const hlBracket = makeMesh('headlight_bracket', makeRoundedBox(0.024 * S, 0.024 * S, 0.044 * S, 0.004 * S, 1, 2.4), matTrim);
        hlBracket.position.set(0, L.crownY + 0.016 * S, L.crownD * 0.5 + 0.014 * S);
        const hlHousing = makeMesh('headlight_housing', makeRecessedPanel(0.068 * S, 0.042 * S, 0.046 * S, 0.008 * S, 0.014 * S, 0.004 * S), matTrim);
        hlHousing.position.set(0, L.crownY + 0.022 * S, L.crownD * 0.5 + 0.042 * S);
        const hlLens = makeMesh('headlight_lens', makeRoundedBox(0.052 * S, 0.026 * S, 0.012 * S, 0.004 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(0, L.crownY + 0.022 * S, L.crownD * 0.5 + 0.064 * S);
        chassisPivot.add(hlBracket, hlHousing, hlLens);

        // Rear Under-Saddle Taillight Bar
        const tlBracket = makeMesh('taillight_bracket', makeRoundedBox(0.026 * S, 0.022 * S, 0.048 * S, 0.004 * S, 1, 2.4), matTrim);
        tlBracket.position.set(0, L.seatpostLen + 0.042 * S, -L.saddleLen * 0.36);
        const tlHousing = makeMesh('taillight_housing', makeRecessedPanel(0.072 * S, 0.028 * S, 0.028 * S, 0.006 * S, 0.010 * S, 0.003 * S), matTrim);
        tlHousing.rotation.y = Math.PI;
        tlHousing.position.set(0, L.seatpostLen + 0.042 * S, -L.saddleLen * 0.44);
        const tlLens = makeMesh('taillight_lens', makeRoundedBox(0.056 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(0, L.seatpostLen + 0.042 * S, -L.saddleLen * 0.456);
        seatpostPivot.add(tlBracket, tlHousing, tlLens);
    }

    // ---- 6. Optional Structure: Knurled Stunt Pegs & Asymmetric Mini Air Pump ----
    if (L.hasStuntPegs) {
        const pegGeo = makeLatheProfile([
            [0, 0], [0.019 * S, 0], [0.019 * S, 0.072 * S], [0.016 * S, 0.078 * S], [0, 0.078 * S]
        ], lodSeg(12, 8), null, 22);
        const pegCapGeo = makeLatheProfile([
            [0, 0], [0.015 * S, 0], [0.015 * S, 0.008 * S], [0, 0.008 * S]
        ], 10);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const peg = markNamedPart(makeMesh(`stunt_peg_${side}`, pegGeo, matTrim));
            peg.rotation.z = -sgn * Math.PI * 0.5;
            peg.position.set(sgn * (L.forkHalfW + 0.006 * S), L.rWheel + 0.046 * S, -0.008 * S);
            const pCap = makeMesh(`stunt_peg_cap_${side}`, pegCapGeo, matAccentStatic);
            pCap.rotation.z = -sgn * Math.PI * 0.5;
            pCap.position.set(sgn * (L.forkHalfW + 0.082 * S), L.rWheel + 0.046 * S, -0.008 * S);
            chassisPivot.add(peg, pCap);
        }
        pegGeo.dispose();
        pegCapGeo.dispose();

        // Asymmetric Mini Air Pump mounted to Right Fork Blade (-X)
        const pumpX = -(L.forkHalfW + 0.024 * S);
        const pumpY0 = L.rWheel * 1.24;
        const pumpY1 = L.rWheel * 1.66;
        makeStrutBetween('mini_pump_body', [pumpX, pumpY0, -0.018 * S], [pumpX, pumpY1, -0.018 * S], 0.012 * S, matAccentStatic, {
            embed: 0.004 * S, radialSeg: 10, parent: chassisPivot
        });
        const pumpHandle = makeMesh('mini_pump_handle', makeRoundedBox(0.026 * S, 0.024 * S, 0.046 * S, 0.006 * S, 1, 2.4), matTrim);
        pumpHandle.position.set(pumpX, pumpY1 + 0.014 * S, -0.018 * S);
        chassisPivot.add(pumpHandle);

        for (const [tag, py] of [['t', pumpY1 - 0.03 * S], ['b', pumpY0 + 0.03 * S]]) {
            const strap = makeMesh(`mini_pump_strap_${tag}`, makeRoundedBox(0.036 * S, 0.014 * S, 0.034 * S, 0.004 * S, 1, 2.4), matTrim);
            strap.position.set(-(L.forkHalfW + 0.014 * S), py, -0.010 * S);
            chassisPivot.add(strap);
        }
    }

    // ---- 7. Sockets & Analytical Collider ----
    addSocket('driver_seat', seatpostPivot, [0, L.saddleTopLocalY, 0], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider']
    });
    addSocket('foot_ik_l', pedalPivots.l, [L.pedalW * 0.48, L.pedalH * 0.5 + 0.004 * S, 0], [0, 0, 0], {
        accepts: ['character_foot_ik']
    });
    addSocket('foot_ik_r', pedalPivots.r, [-L.pedalW * 0.48, L.pedalH * 0.5 + 0.004 * S, 0], [0, 0, 0], {
        accepts: ['character_foot_ik']
    });

    addAutoCollider(chassisPivot, {
        name: 'col_unicycle_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: 0,
            seatHeight: Number(L.saddleWorldY.toFixed(4))
        }
    });
}