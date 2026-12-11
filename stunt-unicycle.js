// Asset: stunt_unicycle | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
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
    affordances: ['driveable_vehicle', 'rideable_unicycle', 'stunt_prop'],
    sceneTags: ['vehicle', 'unicycle', 'one_wheel', 'circus', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'circus_crimson', options: ['circus_crimson', 'street_cobalt', 'mint_vintage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelSize: { type: 'number', group: 'proportion', default: 0.34, min: 0.28, max: 0.42, step: 0.02 },
        hasFenderAndLamp: { type: 'boolean', group: 'structure', default: true },
        hasStuntPegs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Circus Stunt', values: { colorway: 'circus_crimson', accentColor: '', wheelSize: 0.34, hasFenderAndLamp: true, hasStuntPegs: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Trials Stripped', values: { colorway: 'street_cobalt', accentColor: '', wheelSize: 0.28, hasFenderAndLamp: false, hasStuntPegs: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tall Giraffe Tourer', values: { colorway: 'mint_vintage', accentColor: '', wheelSize: 0.42, hasFenderAndLamp: true, hasStuntPegs: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Commuter', values: { colorway: 'street_cobalt', accentColor: '#00E5FF', wheelSize: 0.36, hasFenderAndLamp: true, hasStuntPegs: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Freestyle BMX', values: { colorway: 'circus_crimson', accentColor: '#FF9E2C', wheelSize: 0.38, hasFenderAndLamp: false, hasStuntPegs: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['circus_juggling_pins', 'street_bmx_ramp', 'vintage_tandem_bicycle', 'unicycle_balance_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['circus_crimson', 'street_cobalt', 'mint_vintage'], 'circus_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelSize = clamp(options.wheelSize, 0.28, 0.42, 0.34);
    const hasFenderAndLamp = options.hasFenderAndLamp !== undefined ? Boolean(options.hasFenderAndLamp) : true;
    const hasStuntPegs = options.hasStuntPegs !== undefined ? Boolean(options.hasStuntPegs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelSize, hasFenderAndLamp, hasStuntPegs, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        circus_crimson: { frame: '#C93B4B', saddle: '#5A3A22', sidewall: '#FFF6E5', brass: '#D4A24C', dark: '#2B303A', light: '#FF9E2C' },
        street_cobalt: { frame: '#2F6FD6', saddle: '#252A34', sidewall: '#DDE6F0', brass: '#E2A83B', dark: '#1E232B', light: '#00E5FF' },
        mint_vintage: { frame: '#3B8C5A', saddle: '#7A4B2A', sidewall: '#F7EBD2', brass: '#D4A24C', dark: '#2F363B', light: '#FFE066' }
    };
    const pal = PALETTES[colorway] || PALETTES.circus_crimson;
    const lightHex = resolveHex(accentColor, pal.light);

    const rWheel = wheelSize * S;
    const tireHalfW = 0.042 * S;
    const rRimOuter = rWheel - 0.056 * S;
    const rRimInner = rWheel - 0.082 * S;
    const forkHalfW = tireHalfW + 0.036 * S;
    const crownY = rWheel * 2.0 + 0.058 * S;
    const clampY = crownY + 0.165 * S;
    const saddleBaseY = clampY + 0.205 * S;
    const saddleTopY = saddleBaseY + 0.088 * S;
    const crankX = forkHalfW + 0.036 * S;
    const crankLen = Math.min(rWheel * 0.44, 0.155 * S);
    const pedalX = crankX + 0.062 * S;

    const L = strictLayout({
        S, rWheel, tireHalfW, rRimOuter, rRimInner,
        rHub: 0.032 * S, hubFlangeX: 0.032 * S,
        forkHalfW, crownHalfW: forkHalfW * 0.88, crownY,
        crownH: 0.046 * S, crownD: 0.064 * S,
        rTube: 0.022 * S, rPost: 0.016 * S,
        clampY, saddleBaseY, saddleTopY,
        crankX, crankLen, pedalX,
        pedalW: 0.084 * S, pedalH: 0.026 * S, pedalD: 0.092 * S, pedalHalfH: 0.013 * S,
        rLamp: 0.038 * S, rPeg: 0.019 * S, pegLen: 0.088 * S
    });

    const matFrame = makeMat('mat_uni_frame', 'primary_surface', { color: pal.frame, roughness: 0.24, metalness: 0.16, hdrClearcoat: 0.78 });
    const matSaddle = makeMat('mat_uni_saddle', 'cloth_accent', { color: pal.saddle, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matTire = makeMat('mat_uni_tire', 'secondary_trim', { color: '#22262E', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRubber = makeMat('mat_uni_rubber', 'secondary_trim', { color: '#252A32', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matSidewall = makeMat('mat_uni_sidewall', 'secondary_trim', { color: pal.sidewall, roughness: 0.76, metalness: 0.02, aoAxis: 'radial_x' });
    const matChromeWheel = makeMat('mat_uni_chrome_wheel', 'metal_hardware', { color: '#D2DCE6', roughness: 0.18, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_uni_chrome', 'metal_hardware', { color: '#D2DCE6', roughness: 0.18, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_uni_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matDarkMetal = makeMat('mat_uni_dark_metal', 'metal_hardware', { color: pal.dark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82 });
    const matDarkWheel = makeMat('mat_uni_dark_wheel', 'metal_hardware', { color: pal.dark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82, aoAxis: 'radial_x' });
    const matHeadlight = makeMat('mat_uni_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.10, metalness: 0.08,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_uni_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.12, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAmber = makeMat('mat_uni_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05, aoAxis: 'radial_x',
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15, nightUseAccent: false
    });

    const matCrownBadge = makeCanvasDecal('decal_crown_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        ctx.beginPath();
        ctx.roundRect(18, 36, w - 36, h - 72, 42);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 18;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 148px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('UNI-1', w * 0.5, h * 0.52, w - 96);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.circus_crimson;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_uni_frame) matByName.mat_uni_frame.color.set(p.frame);
        if (matByName.mat_uni_saddle) matByName.mat_uni_saddle.color.set(p.saddle);
        if (matByName.mat_uni_sidewall) matByName.mat_uni_sidewall.color.set(p.sidewall);
        if (matByName.mat_uni_brass) matByName.mat_uni_brass.color.set(p.brass);
        if (matByName.mat_uni_dark_metal) matByName.mat_uni_dark_metal.color.set(p.dark);
        if (matByName.mat_uni_dark_wheel) matByName.mat_uni_dark_wheel.color.set(p.dark);
        if (matByName.mat_uni_headlight) {
            matByName.mat_uni_headlight.color.set(lx);
            setDayEmissive(matByName.mat_uni_headlight, lx, 0.25);
            setNightEmissive(matByName.mat_uni_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] }
    }));

    const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_pivot', chassisPivot, [0, L.rWheel, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));

    // Tire (closed watertight profile around Y, rotated to X axle)
    const tW = L.tireHalfW;
    const tireGeo = makeLatheProfile([
        [L.rRimOuter - 0.004 * S, -tW * 0.68],
        [L.rRimOuter + 0.018 * S, -tW * 0.98],
        [L.rWheel - 0.016 * S, -tW * 0.88],
        [L.rWheel, -tW * 0.34],
        [L.rWheel, tW * 0.34],
        [L.rWheel - 0.016 * S, tW * 0.88],
        [L.rRimOuter + 0.018 * S, tW * 0.98],
        [L.rRimOuter - 0.004 * S, tW * 0.68],
        [L.rRimOuter - 0.004 * S, -tW * 0.68]
    ], 28);
    tireGeo.rotateZ(-Math.PI * 0.5);
    wheelPivot.add(markNamedPart(makeMesh('tire_main', tireGeo, matTire)));
    tireGeo.dispose();

    // 16 chunky rounded tread blocks around circumference
    const treadGeo = makeRoundedBox(tW * 1.48, 0.018 * S, 0.036 * S, 0.005 * S, 1, 2.4);
    for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        const tread = makeMesh(`tread_block_${i}`, treadGeo, matTire);
        tread.position.set(0, Math.cos(ang) * (L.rWheel - 0.004 * S), Math.sin(ang) * (L.rWheel - 0.004 * S));
        tread.rotation.x = ang;
        wheelPivot.add(tread);
    }
    treadGeo.dispose();

    // Sidewall accent rings
    const swGeo = new THREE.TorusGeometry((L.rRimOuter + L.rWheel) * 0.495, 0.006 * S, 6, 24);
    swGeo.rotateY(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const ring = makeMesh(`sidewall_ring_${sgn > 0 ? 'l' : 'r'}`, swGeo, matSidewall);
        ring.position.set(sgn * (tW * 0.86), 0, 0);
        wheelPivot.add(ring);
    }
    swGeo.dispose();

    // Deep-dish alloy rim
    const rimW = tW * 0.72;
    const rimGeo = makeLatheProfile([
        [L.rRimInner, -rimW * 0.72],
        [L.rRimOuter + 0.004 * S, -rimW],
        [L.rRimOuter + 0.004 * S, -rimW * 0.78],
        [L.rRimInner + 0.010 * S, -rimW * 0.55],
        [L.rRimInner + 0.010 * S, rimW * 0.55],
        [L.rRimOuter + 0.004 * S, rimW * 0.78],
        [L.rRimOuter + 0.004 * S, rimW],
        [L.rRimInner, rimW * 0.72],
        [L.rRimInner, -rimW * 0.72]
    ], 28);
    rimGeo.rotateZ(-Math.PI * 0.5);
    wheelPivot.add(markNamedPart(makeMesh('wheel_rim', rimGeo, matChromeWheel)));
    rimGeo.dispose();

    // Valve stem + brass cap
    const valveStem = makeMesh('valve_stem', makeLatheProfile([[0, 0], [0.005 * S, 0], [0.005 * S, 0.032 * S], [0, 0.032 * S]], 8), matDarkWheel);
    valveStem.position.set(0, -(L.rRimInner + 0.004 * S), 0);
    const valveCap = makeMesh('valve_cap', makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.014 * S], [0, 0.014 * S]], 8), matBrass);
    valveCap.position.set(0, -(L.rRimInner - 0.026 * S), 0);
    wheelPivot.add(valveStem, valveCap);

    // Central forged hub, flanges & axle shaft
    const hubGeo = makeLatheProfile([
        [0, -L.crankX - 0.010 * S],
        [0.014 * S, -L.crankX - 0.010 * S],
        [0.014 * S, -L.hubFlangeX - 0.008 * S],
        [L.rHub, -L.hubFlangeX - 0.008 * S],
        [L.rHub, -L.hubFlangeX + 0.004 * S],
        [L.rHub * 0.62, -L.hubFlangeX + 0.006 * S],
        [L.rHub * 0.62, L.hubFlangeX - 0.006 * S],
        [L.rHub, L.hubFlangeX - 0.004 * S],
        [L.rHub, L.hubFlangeX + 0.008 * S],
        [0.014 * S, L.hubFlangeX + 0.008 * S],
        [0.014 * S, L.crankX + 0.010 * S],
        [0, L.crankX + 0.010 * S]
    ], 18);
    hubGeo.rotateZ(-Math.PI * 0.5);
    wheelPivot.add(markNamedPart(makeMesh('wheel_hub', hubGeo, matChromeWheel)));
    hubGeo.dispose();

    // 12 radial cross-laced spokes (6 left, 6 right)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (let i = 0; i < 6; i++) {
            const angA = ((i + (sgn > 0 ? 0 : 0.5)) / 6) * Math.PI * 2;
            const angB = angA + (i % 2 === 0 ? 0.28 : -0.28);
            const pA = [sgn * L.hubFlangeX, Math.cos(angA) * (L.rHub * 0.82), Math.sin(angA) * (L.rHub * 0.82)];
            const pB = [sgn * 0.004 * S, Math.cos(angB) * (L.rRimInner + 0.008 * S), Math.sin(angB) * (L.rRimInner + 0.008 * S)];
            makeStrutBetween(`spoke_${side}_${i}`, pA, pB, 0.0042 * S, matChromeWheel, { embed: 0.006 * S, radialSeg: 6, parent: wheelPivot });
        }
    }

    // Forged crank arms (180 deg opposed) + articulated pedals
    const crankPts = [
        [-0.022 * S, -0.018 * S],
        [L.crankLen + 0.018 * S, -0.013 * S],
        [L.crankLen + 0.022 * S, 0],
        [L.crankLen + 0.018 * S, 0.013 * S],
        [-0.022 * S, 0.018 * S],
        [-0.026 * S, 0]
    ];
    const crankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crankPts, 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }));
    const boltGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.012 * S], [0.008 * S, 0.016 * S], [0, 0.016 * S]], 6);
    boltGeo.rotateZ(-Math.PI * 0.5);
    const pedalBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedalW, L.pedalH, L.pedalD, 0.006 * S, 2, 2.4));
    const gripStripGeo = makeRoundedBox(L.pedalW * 0.86, 0.007 * S, L.pedalD * 0.24, 0.002 * S, 1, 2.2);
    const reflGeo = makeRoundedBox(L.pedalW * 0.56, L.pedalH * 0.48, 0.008 * S, 0.002 * S, 1, 2.2);

    const pedalPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeMesh(`crank_arm_${side}`, crankGeo, matChromeWheel);
        arm.position.set(sgn * L.crankX, 0, 0);
        if (sgn < 0) arm.rotation.x = Math.PI;
        const bolt = makeMesh(`crank_bolt_${side}`, boltGeo, matDarkWheel);
        bolt.position.set(sgn * (L.crankX + 0.006 * S), 0, 0);
        if (sgn < 0) bolt.rotation.y = Math.PI;
        wheelPivot.add(arm, bolt);

        const pPivot = markNamedPart(mountPivotAtLocal(`pedal_${side}_pivot`, wheelPivot, [sgn * L.pedalX, 0, sgn * L.crankLen], {
            role: 'pedal_spin', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        pedalPivots[side] = pPivot;

        makeStrutBetween(`pedal_spindle_${side}`, [-sgn * (L.pedalX - L.crankX), 0, 0], [0, 0, 0], 0.008 * S, matChromeWheel, { embed: 0.010 * S, radialSeg: 8, parent: pPivot });
        pPivot.add(makeMesh(`pedal_body_${side}`, pedalBodyGeo, matDarkWheel));

        for (const zOff of [-L.pedalD * 0.28, L.pedalD * 0.28]) {
            const gTop = makeMesh(`pedal_grip_top_${side}_${zOff > 0 ? 'f' : 'b'}`, gripStripGeo, matTire);
            gTop.position.set(0, L.pedalHalfH + 0.002 * S, zOff);
            const gBot = makeMesh(`pedal_grip_bot_${side}_${zOff > 0 ? 'f' : 'b'}`, gripStripGeo, matTire);
            gBot.position.set(0, -(L.pedalHalfH + 0.002 * S), zOff);
            pPivot.add(gTop, gBot);
        }
        const refl = makeMesh(`pedal_reflector_${side}`, reflGeo, matAmber, false);
        refl.position.set(0, 0, sgn * (L.pedalD * 0.5 + 0.002 * S));
        pPivot.add(refl);
    }
    crankGeo.dispose();
    boltGeo.dispose();
    pedalBodyGeo.dispose();
    gripStripGeo.dispose();
    reflGeo.dispose();

    // Bearing housings + curved fork blades
    const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.068 * S, 0.056 * S, 0.010 * S, 2, 2.4));
    const capBoltGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.006 * S, 0.016 * S], [0, 0.016 * S]], 6);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const housing = makeMesh(`bearing_housing_${side}`, bearingGeo, matDarkMetal);
        housing.position.set(sgn * L.forkHalfW, L.rWheel, 0);
        const capBolt = makeMesh(`bearing_bolt_${side}`, capBoltGeo, matChrome);
        capBolt.position.set(sgn * L.forkHalfW, L.rWheel - 0.044 * S, 0);
        chassisPivot.add(housing, capBolt);

        const forkPts = [
            [sgn * L.forkHalfW, L.rWheel + 0.016 * S, 0],
            [sgn * (L.forkHalfW + 0.006 * S), L.rWheel + L.rWheel * 0.56, 0],
            [sgn * L.crownHalfW, L.crownY - 0.010 * S, 0]
        ];
        const bladeGeo = makeTaperedTube(forkPts, [0.017 * S, 0.019 * S, 0.021 * S], 14, 12, { capEnds: true });
        chassisPivot.add(markNamedPart(makeMesh(`fork_blade_${side}`, bladeGeo, matFrame)));
        bladeGeo.dispose();

        const gusset = makeMesh(`crown_gusset_${side}`, makeRoundedBox(0.030 * S, 0.042 * S, 0.056 * S, 0.008 * S, 2, 2.4), matFrame);
        gusset.position.set(sgn * (L.crownHalfW - 0.004 * S), L.crownY - 0.016 * S, 0);
        chassisPivot.add(gusset);
    }
    bearingGeo.dispose();
    capBoltGeo.dispose();

    // Flat-top fork crown + badge decal
    const crownMesh = markNamedPart(makeMesh('fork_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.crownHalfW * 2.18, L.crownH, L.crownD, 0.012 * S, 2, 2.5)), matFrame));
    crownMesh.position.set(0, L.crownY, 0);
    chassisPivot.add(crownMesh);
    mountSurfaceDecal('crown_badge_decal', crownMesh, matCrownBadge, [L.crownHalfW * 1.15, L.crownH * 0.72], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    // Seat tube, quick-release clamp (hero asymmetry), telescoping chrome seatpost
    const seatTubeH = L.clampY - L.crownY + 0.024 * S;
    const seatTubeGeo = makeLatheProfile([
        [0, 0], [L.rTube * 1.18, 0], [L.rTube * 1.12, 0.018 * S],
        [L.rTube, 0.032 * S], [L.rTube, seatTubeH], [0, seatTubeH]
    ], 16);
    const seatTube = markNamedPart(makeMesh('seat_tube', seatTubeGeo, matFrame));
    seatTube.position.set(0, L.crownY + 0.008 * S, 0);
    chassisPivot.add(seatTube);
    seatTubeGeo.dispose();

    const clampCollarGeo = makeLatheProfile([
        [0, 0], [L.rTube * 1.32, 0], [L.rTube * 1.36, 0.008 * S],
        [L.rTube * 1.36, 0.036 * S], [L.rTube * 1.24, 0.042 * S], [0, 0.042 * S]
    ], 16);
    const clampCollar = makeMesh('seat_clamp_collar', clampCollarGeo, matDarkMetal);
    clampCollar.position.set(0, L.clampY, 0);
    chassisPivot.add(clampCollar);
    clampCollarGeo.dispose();

    // Asymmetric quick-release lever on +X, tension nut on -X
    const qrLeverGeo = makeTaperedTube([
        [L.rTube * 1.15, L.clampY + 0.021 * S, -0.014 * S],
        [L.rTube * 1.85, L.clampY + 0.024 * S, -0.028 * S],
        [L.rTube * 2.45, L.clampY + 0.032 * S, -0.056 * S]
    ], [0.007 * S, 0.006 * S, 0.009 * S], 10, 8, { capEnds: true });
    chassisPivot.add(makeMesh('qr_lever', qrLeverGeo, matBrass));
    qrLeverGeo.dispose();
    const qrNut = makeMesh('qr_nut', makeRoundedBox(0.018 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.2), matBrass);
    qrNut.position.set(-(L.rTube * 1.38), L.clampY + 0.021 * S, -0.014 * S);
    chassisPivot.add(qrNut);

    const postH = L.saddleBaseY - L.clampY + 0.030 * S;
    const seatPostGeo = makeLatheProfile([[0, 0], [L.rPost, 0], [L.rPost, postH], [0, postH]], 16);
    const seatPost = markNamedPart(makeMesh('seat_post', seatPostGeo, matChrome));
    seatPost.position.set(0, L.clampY + 0.012 * S, 0);
    chassisPivot.add(seatPost);
    seatPostGeo.dispose();

    // Saddle mounting bracket + dual suspension coil springs
    const saddleBracket = makeMesh('saddle_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, 0.145 * S, 0.006 * S, 2, 2.4)), matDarkMetal);
    saddleBracket.position.set(0, L.saddleBaseY + 0.010 * S, -0.008 * S);
    chassisPivot.add(saddleBracket);

    const springGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.021 * S, 0.010 * S], [0.015 * S, 0.018 * S],
        [0.021 * S, 0.026 * S], [0.015 * S, 0.034 * S], [0.020 * S, 0.044 * S], [0, 0.044 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const sp = makeMesh(`saddle_spring_${sgn > 0 ? 'l' : 'r'}`, springGeo, matChrome);
        sp.position.set(sgn * 0.042 * S, L.saddleBaseY + 0.016 * S, -0.068 * S);
        chassisPivot.add(sp);
    }
    springGeo.dispose();

    // Banana-curved ergonomic unicycle saddle (shell + plump leather cushion)
    const saddlePath = [
        [0, L.saddleBaseY + 0.098 * S, -0.185 * S],
        [0, L.saddleBaseY + 0.064 * S, -0.092 * S],
        [0, L.saddleBaseY + 0.052 * S, 0.0],
        [0, L.saddleBaseY + 0.066 * S, 0.096 * S],
        [0, L.saddleBaseY + 0.098 * S, 0.188 * S]
    ];
    const saddleStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.088 * S, scaleY: 0.024 * S },
        { t: 0.25, profile: 'circle', scaleX: 0.098 * S, scaleY: 0.034 * S },
        { t: 0.5, profile: 'circle', scaleX: 0.064 * S, scaleY: 0.034 * S },
        { t: 0.75, profile: 'circle', scaleX: 0.056 * S, scaleY: 0.032 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.058 * S, scaleY: 0.024 * S }
    ];
    const saddleGeo = makeLoftSurface(saddlePath, saddleStations, {
        tubularSeg: 18, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    chassisPivot.add(markNamedPart(makeMesh('saddle_cushion', saddleGeo, matSaddle)));
    saddleGeo.dispose();

    const shellPath = saddlePath.map(([x, y, z]) => [x, y - 0.014 * S, z]);
    const shellStations = saddleStations.map((st) => ({ t: st.t, profile: 'circle', scaleX: st.scaleX * 0.94, scaleY: st.scaleY * 0.62 }));
    const shellGeo = makeLoftSurface(shellPath, shellStations, {
        tubularSeg: 14, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    chassisPivot.add(makeMesh('saddle_shell', shellGeo, matDarkMetal));
    shellGeo.dispose();

    // Front & rear rubber scuff bumpers (iconic unicycle saddle caps)
    const frontBumper = makeMesh('saddle_front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.044 * S, 0.052 * S, 0.014 * S, 2, 2.5)), matRubber);
    frontBumper.position.set(0, L.saddleBaseY + 0.096 * S, 0.196 * S);
    frontBumper.rotation.x = -0.32;
    const rearBumper = makeMesh('saddle_rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(0.146 * S, 0.044 * S, 0.054 * S, 0.014 * S, 2, 2.5)), matRubber);
    rearBumper.position.set(0, L.saddleBaseY + 0.096 * S, -0.194 * S);
    rearBumper.rotation.x = 0.30;
    chassisPivot.add(frontBumper, rearBumper);

    // Hero Asymmetry: Under-saddle buckled leather tool pouch (offset slightly right -X, rear -Z)
    const pouchBody = makeMesh('saddle_tool_pouch', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.058 * S, 0.068 * S, 0.014 * S, 2, 2.4)), matSaddle);
    pouchBody.position.set(-0.044 * S, L.saddleBaseY + 0.022 * S, -0.132 * S);
    pouchBody.rotation.set(0.22, -0.18, 0.12);
    const pouchFlap = makeMesh('pouch_flap', makeRoundedBox(0.092 * S, 0.020 * S, 0.072 * S, 0.008 * S, 1, 2.4), matSaddle);
    pouchFlap.position.set(-0.046 * S, L.saddleBaseY + 0.046 * S, -0.136 * S);
    pouchFlap.rotation.set(0.22, -0.18, 0.12);
    const pouchBuckle = makeMesh('pouch_buckle', makeRoundedBox(0.022 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.2), matBrass);
    pouchBuckle.position.set(-0.050 * S, L.saddleBaseY + 0.026 * S, -0.168 * S);
    pouchBuckle.rotation.set(0.22, -0.18, 0.12);
    chassisPivot.add(pouchBody, pouchFlap, pouchBuckle);

    // Structure Knob 1: Rear curved mudguard fender + twin stays + vintage headlamp + taillight
    if (hasFenderAndLamp) {
        const fR = L.rWheel + 0.038 * S;
        const fenderPts = [];
        for (let i = 0; i <= 10; i++) {
            const ang = -0.14 - (i / 10) * 1.48;
            fenderPts.push([0, L.rWheel + Math.cos(ang) * fR, Math.sin(ang) * fR]);
        }
        const fenderGeo = makeTaperedTube(fenderPts, 0.048 * S, 18, 10, {
            profile: 'strap', aspect: 0.24, normalHint: [0, 1, 0], capEnds: true
        });
        chassisPivot.add(markNamedPart(makeMesh('rear_fender', fenderGeo, matFrame)));
        fenderGeo.dispose();

        const tailPt = fenderPts[fenderPts.length - 2];
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            makeStrutBetween(`fender_stay_${side}`, [sgn * L.forkHalfW, L.rWheel, -0.012 * S], [sgn * 0.036 * S, tailPt[1], tailPt[2]], 0.005 * S, matChrome, { embed: 0.008 * S, radialSeg: 6, parent: chassisPivot });
        }

        // Front vintage bullet headlamp mounted on upper seat tube (clear of fork crown decal!)
        const lampY = L.crownY + 0.095 * S;
        const lampZ = 0.088 * S;
        makeStrutBetween('headlamp_bracket', [0, lampY - 0.010 * S, 0], [0, lampY, lampZ - 0.018 * S], 0.008 * S, matChrome, { embed: 0.010 * S, radialSeg: 8, parent: chassisPivot });
        const lampHousingGeo = makeLatheProfile([
            [0, -0.048 * S], [L.rLamp * 0.56, -0.042 * S], [L.rLamp * 0.96, -0.016 * S],
            [L.rLamp, 0.022 * S], [L.rLamp * 0.88, 0.026 * S], [0, 0.026 * S]
        ], 16);
        lampHousingGeo.rotateX(Math.PI * 0.5);
        const lampHousing = markNamedPart(makeMesh('headlamp_housing', lampHousingGeo, matFrame));
        lampHousing.position.set(0, lampY, lampZ);
        lampHousingGeo.dispose();

        const bezelGeo = new THREE.TorusGeometry(L.rLamp * 0.96, 0.006 * S, 6, 18);
        const lampBezel = makeMesh('headlamp_bezel', bezelGeo, matBrass);
        lampBezel.position.set(0, lampY, lampZ + 0.024 * S);
        bezelGeo.dispose();

        const lensGeo = makeLatheProfile([[0, 0], [L.rLamp * 0.88, 0], [L.rLamp * 0.72, 0.012 * S], [0, 0.016 * S]], 16);
        lensGeo.rotateX(Math.PI * 0.5);
        const lampLens = makeMesh('headlamp_lens', lensGeo, matHeadlight, false);
        lampLens.position.set(0, lampY, lampZ + 0.022 * S);
        lensGeo.dispose();
        chassisPivot.add(lampHousing, lampBezel, lampLens);

        // Rear taillight mounted on fender rear arc
        const tlPt = fenderPts[7];
        const tlHousing = makeMesh('taillight_housing', makeRoundedBox(0.040 * S, 0.032 * S, 0.028 * S, 0.008 * S, 2, 2.4), matDarkMetal);
        tlHousing.position.set(0, tlPt[1] + 0.006 * S, tlPt[2] - 0.016 * S);
        tlHousing.rotation.x = 0.45;
        const tlLens = makeMesh('taillight_lens', makeRoundedBox(0.030 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.4), matTaillight, false);
        tlLens.position.set(0, tlPt[1] + 0.002 * S, tlPt[2] - 0.028 * S);
        tlLens.rotation.x = 0.45;
        chassisPivot.add(tlHousing, tlLens);
    }

    // Structure Knob 2: Crown stunt pegs, grip pads & extended front trick grab handle
    if (hasStuntPegs) {
        const pegGeo = makeLatheProfile([
            [0, 0], [L.rPeg, 0], [L.rPeg, L.pegLen * 0.25], [L.rPeg * 0.88, L.pegLen * 0.30],
            [L.rPeg, L.pegLen * 0.35], [L.rPeg, L.pegLen * 0.65], [L.rPeg * 0.88, L.pegLen * 0.70],
            [L.rPeg, L.pegLen * 0.75], [L.rPeg, L.pegLen * 0.94], [L.rPeg * 0.76, L.pegLen], [0, L.pegLen]
        ], 14);
        pegGeo.rotateZ(-Math.PI * 0.5);
        const padGeo = makeRoundedBox(L.crownHalfW * 0.64, 0.008 * S, L.crownD * 0.76, 0.003 * S, 1, 2.2);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const peg = markNamedPart(makeMesh(`stunt_peg_${side}`, pegGeo, matChrome));
            peg.position.set(sgn * (L.crownHalfW * 0.96), L.crownY, 0);
            if (sgn < 0) peg.rotation.y = Math.PI;
            const pad = makeMesh(`crown_grip_${side}`, padGeo, matRubber);
            pad.position.set(sgn * (L.crownHalfW * 0.62), L.crownY + L.crownH * 0.5 + 0.003 * S, 0);
            chassisPivot.add(peg, pad);
        }
        pegGeo.dispose();
        padGeo.dispose();

        // Front freestyle grab loop under saddle nose
        const grabPts = [
            [-0.036 * S, L.saddleBaseY + 0.072 * S, 0.165 * S],
            [-0.042 * S, L.saddleBaseY + 0.068 * S, 0.242 * S],
            [0, L.saddleBaseY + 0.072 * S, 0.256 * S],
            [0.042 * S, L.saddleBaseY + 0.068 * S, 0.242 * S],
            [0.036 * S, L.saddleBaseY + 0.072 * S, 0.165 * S]
        ];
        const grabGeo = makeTaperedTube(grabPts, 0.009 * S, 16, 8, { capEnds: true });
        chassisPivot.add(markNamedPart(makeMesh('stunt_grab_bar', grabGeo, matBrass)));
        grabGeo.dispose();
    }

    // Standard blind-plug sockets & analytical collider
    addSocket('driver_seat', chassisPivot, [0, L.saddleTopY, 0], [0, 0, 0], { accepts: ['character_driver', 'character_rider'] });
    addSocket('pedal_foot_l', pedalPivots.l, [0, L.pedalHalfH + 0.006 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
    addSocket('pedal_foot_r', pedalPivots.r, [0, L.pedalHalfH + 0.006 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });

    addAutoCollider(chassisPivot, { name: 'col_unicycle_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: 0 }
    });
}