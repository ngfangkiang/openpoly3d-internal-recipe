// Asset: rotating_beacon_light | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Industrial rotating safety beacon with dual parabolic reflector, Fresnel dome, wire guard cage, and conduit box.

export const meta = {
    id: 'rotating_beacon_light',
    name: 'Rotating Beacon Light',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['beacon', 'warning_light', 'strobe', 'factory', 'machinery', 'industrial', 'safety'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'emergency_red', 'security_blue', 'cleanroom_cyan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasProtectiveCage: { type: 'boolean', group: 'structure', default: true },
        hasConduitBox: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Amber Beacon', values: { colorway: 'hazard_amber', accentColor: '', domeHeight: 1.0, hasProtectiveCage: true, hasConduitBox: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Strobe', values: { colorway: 'security_blue', accentColor: '', domeHeight: 0.80, hasProtectiveCage: false, hasConduitBox: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Heavy Red Industrial', values: { colorway: 'emergency_red', accentColor: '', domeHeight: 1.25, hasProtectiveCage: true, hasConduitBox: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Night Alert Active', values: { colorway: 'emergency_red', accentColor: '#FF3B6B', domeHeight: 1.05, hasProtectiveCage: true, hasConduitBox: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cleanroom Tall Beacon', values: { colorway: 'cleanroom_cyan', accentColor: '#00E5FF', domeHeight: 1.15, hasProtectiveCage: false, hasConduitBox: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['industrial_warning_siren', 'factory_control_panel', 'safety_barrier_gate', 'overhead_gantry_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'emergency_red', 'security_blue', 'cleanroom_cyan'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeHeight = clamp(options.domeHeight, 0.80, 1.25, 1.0);
    const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
    const hasConduitBox = options.hasConduitBox !== undefined ? Boolean(options.hasConduitBox) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, domeHeight, hasProtectiveCage, hasConduitBox, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_amber: { housing: '#3A414A', dome: '#FF9E2C', bulb: '#FFD166', badge: '#E6A817', led: '#3FB950' },
        emergency_red: { housing: '#323842', dome: '#E63946', bulb: '#FF6B6B', badge: '#C93B4B', led: '#FF9E2C' },
        security_blue: { housing: '#3D4654', dome: '#2F6FD6', bulb: '#6EC1FF', badge: '#2F6FD6', led: '#00E5FF' },
        cleanroom_cyan: { housing: '#525B68', dome: '#00C8E8', bulb: '#7CF3FF', badge: '#00B8D4', led: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const domeHex = resolveHex(accentColor, pal.dome);
    const bulbHex = resolveHex(accentColor, pal.bulb);

    const padH = 0.032 * S;
    const flangeH = 0.056 * S;
    const housingH = 0.25 * S;
    const collarH = 0.052 * S;
    const domeH = 0.36 * domeHeight * S;
    const flangeTopY = padH + flangeH;
    const housingTopY = flangeTopY + housingH;
    const domeBaseY = housingTopY + collarH * 0.72;
    const domeTopY = domeBaseY + domeH;
    const rHousing = 0.195 * S;
    const rDome = 0.162 * S;

    const L = strictLayout({
        S,
        domeHeight,
        padH,
        flangeH,
        housingH,
        collarH,
        domeH,
        flangeTopY,
        housingTopY,
        domeBaseY,
        domeTopY,
        rPad: 0.258 * S,
        rFlange: 0.244 * S,
        rBoltRing: 0.214 * S,
        rHousing,
        rCollar: 0.204 * S,
        rDome,
        rCage: rDome + 0.026 * S,
        rotorY: domeBaseY + 0.018 * S,
        rRotor: 0.118 * S,
        rBulb: 0.034 * S,
        boxW: 0.135 * S,
        boxH: 0.175 * S,
        boxD: 0.145 * S,
        boxCenterX: -(rHousing + 0.088 * S),
        boxCenterY: flangeTopY + housingH * 0.50,
        portY: flangeTopY + housingH * 0.46
    });

    const matRubber = makeMat('mat_beacon_rubber', 'stone_mineral', {
        color: '#22262D', roughness: 0.88, metalness: 0.02, microKind: 'rubber', weathering: 'subtle'
    });
    const matHousing = makeMat('mat_beacon_housing', 'metal_hardware', {
        color: pal.housing, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_beacon_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_beacon_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRotorHub = makeMat('mat_beacon_rotor_hub', 'metal_hardware', {
        color: '#48505C', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_y'
    });
    const matReflector = makeMat('mat_beacon_reflector', 'metal_hardware', {
        color: '#E6EEF6', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matDome = makeMat('mat_beacon_dome', 'glass_clear', {
        color: domeHex, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false,
        transparentLayer: 'outer', renderOrder: 6,
        emissive: domeHex, emissiveIntensity: nightMode ? 0.42 : 0.10,
        dayEmissive: domeHex, dayEmissiveIntensity: 0.10,
        nightEmissive: domeHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const matBulb = makeMat('mat_beacon_bulb', 'emissive_core', {
        color: bulbHex, roughness: 0.12, metalness: 0.06, aoAxis: 'radial_y',
        emissive: bulbHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: bulbHex, dayEmissiveIntensity: 0.45,
        nightEmissive: bulbHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matLed = makeMat('mat_beacon_status_led', 'emissive_core', {
        color: pal.led, roughness: 0.14, metalness: 0.06,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.45
    });
    const matSwitchRed = makeMat('mat_beacon_switch_red', 'secondary_trim', {
        color: '#C93B4B', roughness: 0.36, metalness: 0.08
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const dHex = rHex(applied.accentColor, p.dome);
        const bHex = rHex(applied.accentColor, p.bulb);
        if (matByName.mat_beacon_housing) matByName.mat_beacon_housing.color.set(p.housing);
        if (matByName.mat_beacon_dome) {
            matByName.mat_beacon_dome.color.set(dHex);
            setDayEmissive(matByName.mat_beacon_dome, dHex, 0.10);
            setNightEmissive(matByName.mat_beacon_dome, dHex, 0.42);
        }
        if (matByName.mat_beacon_bulb) {
            matByName.mat_beacon_bulb.color.set(bHex);
            setDayEmissive(matByName.mat_beacon_bulb, bHex, 0.45);
            setNightEmissive(matByName.mat_beacon_bulb, bHex, 1.85);
        }
        if (matByName.mat_beacon_status_led) {
            matByName.mat_beacon_status_led.color.set(p.led);
            setDayEmissive(matByName.mat_beacon_status_led, p.led, 0.28);
            setNightEmissive(matByName.mat_beacon_status_led, p.led, 1.45);
        }
    });

    const segMain = lodSeg(24, 14);
    const segSmall = lodSeg(12, 8);

    // 1. Rubber isolation gasket & cast mounting flange
    const padGeo = makeLatheProfile([
        [0, 0], [L.rPad * 0.96, 0], [L.rPad, L.padH * 0.32],
        [L.rPad, L.padH * 0.78], [L.rPad * 0.94, L.padH], [0, L.padH]
    ], segMain);
    const rubberPad = markNamedPart(makeMesh('beacon_rubber_pad', padGeo, matRubber));
    animGroup.add(rubberPad);

    const flangeGeo = makeLatheProfile([
        [0, L.padH - 0.004 * S], [L.rFlange, L.padH - 0.004 * S],
        [L.rFlange, L.padH + L.flangeH * 0.62], [L.rFlange * 0.92, L.flangeTopY],
        [L.rHousing * 1.04, L.flangeTopY], [0, L.flangeTopY]
    ], segMain);
    const mountFlange = markNamedPart(makeMesh('beacon_mount_flange', bakeConvexEdgeHighlight(flangeGeo), matHousing));
    animGroup.add(mountFlange);

    const washerGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.026 * S, 0.010 * S], [0, 0.010 * S]
    ], 10);
    const boltGeo = makeLatheProfile([
        [0, 0.008 * S], [0.018 * S, 0.008 * S], [0.018 * S, 0.030 * S], [0.014 * S, 0.036 * S], [0, 0.036 * S]
    ], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const bx = Math.cos(ang) * L.rBoltRing;
        const bz = Math.sin(ang) * L.rBoltRing;
        const washer = makeMesh(`beacon_anchor_washer_${i + 1}`, washerGeo, matBrass);
        washer.position.set(bx, L.flangeTopY - 0.010 * S, bz);
        const bolt = makeMesh(`beacon_anchor_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(bx, L.flangeTopY - 0.008 * S, bz);
        animGroup.add(washer, bolt);
    }
    washerGeo.dispose();
    boltGeo.dispose();

    // 2. Die-cast motor housing, radial cooling fins, and lens clamp collar
    const housingGeo = makeLatheProfile([
        [0, L.flangeTopY - 0.008 * S],
        [L.rHousing * 1.03, L.flangeTopY - 0.008 * S],
        [L.rHousing * 1.01, L.flangeTopY + L.housingH * 0.16],
        [L.rHousing * 0.98, L.flangeTopY + L.housingH * 0.82],
        [L.rHousing * 1.01, L.housingTopY],
        [0, L.housingTopY]
    ], segMain);
    const motorHousing = markNamedPart(makeMesh('beacon_motor_housing', bakeConvexEdgeHighlight(housingGeo), matHousing));
    animGroup.add(motorHousing);

    const finGeo = makeRoundedBox(0.022 * S, L.housingH * 0.72, 0.036 * S, 0.006 * S, 1, 2.5);
    const finAnglesDeg = [42, 78, 132, 162, 198, 228, 318];
    for (let i = 0; i < finAnglesDeg.length; i++) {
        const rad = (finAnglesDeg[i] * Math.PI) / 180;
        const fin = makeMesh(`beacon_cooling_fin_${i + 1}`, finGeo, matHousing);
        fin.position.set(
            Math.sin(rad) * (L.rHousing - 0.002 * S),
            L.flangeTopY + L.housingH * 0.48,
            Math.cos(rad) * (L.rHousing - 0.002 * S)
        );
        fin.rotation.y = rad;
        animGroup.add(fin);
    }
    finGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, L.housingTopY - 0.008 * S],
        [L.rCollar, L.housingTopY - 0.008 * S],
        [L.rCollar, L.housingTopY + L.collarH * 0.68],
        [L.rDome + 0.016 * S, L.housingTopY + L.collarH],
        [L.rDome - 0.006 * S, L.housingTopY + L.collarH],
        [L.rDome - 0.006 * S, L.domeBaseY],
        [0, L.domeBaseY]
    ], segMain);
    const clampCollar = markNamedPart(makeMesh('beacon_clamp_collar', bakeConvexEdgeHighlight(collarGeo), matSteel));
    animGroup.add(clampCollar);

    const latchGeo = makeRoundedBox(0.032 * S, 0.068 * S, 0.024 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const latch = makeMesh(`beacon_clamp_latch_${i + 1}`, latchGeo, matBrass);
        latch.position.set(
            Math.sin(ang) * (L.rCollar + 0.004 * S),
            L.housingTopY + L.collarH * 0.22,
            Math.cos(ang) * (L.rCollar + 0.004 * S)
        );
        latch.rotation.y = ang;
        animGroup.add(latch);
    }
    latchGeo.dispose();

    // Front hazard nameplate + status LED on +Z
    const plateFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.088 * S, 0.024 * S, 0.006 * S, 1, 2.5));
    const plateFrame = markNamedPart(makeMesh('beacon_nameplate_frame', plateFrameGeo, matSteel));
    plateFrame.position.set(0, L.flangeTopY + L.housingH * 0.50, L.rHousing + 0.002 * S);
    animGroup.add(plateFrame);

    const matNameplate = makeCanvasDecal('mat_beacon_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1A1E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.badge;
        ctx2d.fillRect(0, 0, w, 26);
        ctx2d.fillRect(0, h - 22, w, 22);
        ctx2d.fillStyle = '#181C24';
        for (let x = -24; x < w + 24; x += 32) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 14, 0);
            ctx2d.lineTo(x + 2, 26); ctx2d.lineTo(x - 12, 26);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAUTION 24V', w * 0.5, h * 0.46, w - 24);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillText('ROTARY BEACON', w * 0.5, h * 0.72, w - 24);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.12 });
    mountSurfaceDecal('beacon_nameplate_decal', plateFrame, matNameplate, [0.138 * S, 0.072 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const ledBezelGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.014 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]], 10);
    ledBezelGeo.rotateX(Math.PI * 0.5);
    const ledBezel = makeMesh('beacon_status_led_bezel', ledBezelGeo, matBrass);
    ledBezel.position.set(0.056 * S, L.flangeTopY + L.housingH * 0.80, L.rHousing - 0.004 * S);
    const ledBulb = makeMesh('beacon_status_led', new THREE.SphereGeometry(0.011 * S, 8, 6), matLed, false);
    ledBulb.position.set(0.056 * S, L.flangeTopY + L.housingH * 0.80, L.rHousing + 0.012 * S);
    animGroup.add(ledBezel, ledBulb);

    // 3. Internal rotating dual parabolic reflector assembly (zeroed rotor_pivot, radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 90, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const platterGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rRotor, -0.014 * S], [L.rRotor, 0.016 * S],
        [L.rRotor * 0.86, 0.026 * S], [0, 0.026 * S]
    ], segMain);
    rotorPivot.add(markNamedPart(makeMesh('beacon_rotor_platter', platterGeo, matRotorHub)));

    const spindleGeo = makeLatheProfile([
        [0, 0.020 * S], [0.034 * S, 0.020 * S], [0.028 * S, 0.068 * S],
        [0.036 * S, 0.080 * S], [0.036 * S, 0.102 * S], [0, 0.102 * S]
    ], segSmall);
    rotorPivot.add(makeMesh('beacon_bulb_socket', spindleGeo, matRotorHub));

    const bulbCenterY = 0.102 * S + L.rBulb * 1.15;
    const bulbGeo = makeLatheProfile([
        [0, 0.098 * S], [0.022 * S, 0.104 * S], [L.rBulb, bulbCenterY - 0.008 * S],
        [L.rBulb * 0.96, bulbCenterY + 0.024 * S], [L.rBulb * 0.52, bulbCenterY + 0.048 * S],
        [0, bulbCenterY + 0.054 * S]
    ], segSmall);
    const bulbCore = markNamedPart(makeMesh('beacon_bulb_core', bulbGeo, matBulb, false));
    rotorPivot.add(bulbCore);

    const yokeGeo = makeRoundedBox(0.032 * S, 0.022 * S, L.rRotor * 1.66, 0.006 * S, 1, 2.5);
    const yoke = makeMesh('beacon_reflector_yoke', yokeGeo, matRotorHub);
    yoke.position.set(0, 0.032 * S, 0);
    rotorPivot.add(yoke);

    const dishH = Math.min(L.domeH * 0.56, 0.185 * S);
    const dishW = 0.118 * S;
    const dishGeo = makeCurvedPatch(dishW, dishH, 0.010 * S, 0.034 * S, 0.022 * S, { segX: 8, segY: 8, oval: 0.72 });
    const braceGeo = makeRoundedBox(0.024 * S, dishH * 0.72, 0.018 * S, 0.004 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const dish = makeMesh(`beacon_reflector_dish_${tag}`, dishGeo, matReflector);
        dish.position.set(0, bulbCenterY + 0.014 * S, sgn * (L.rRotor * 0.64));
        dish.rotation.y = sgn > 0 ? Math.PI : 0;
        const brace = makeMesh(`beacon_reflector_brace_${tag}`, braceGeo, matRotorHub);
        brace.position.set(0, 0.036 * S + dishH * 0.34, sgn * (L.rRotor * 0.76));
        rotorPivot.add(dish, brace);
    }
    dishGeo.dispose();
    braceGeo.dispose();

    // 4. Translucent fluted Fresnel glass dome (watertight lathe, FrontSide, depthWrite: false)
    const domePts = [[0, L.domeBaseY - 0.008 * S], [L.rDome, L.domeBaseY - 0.008 * S]];
    const fluteBands = 5;
    const cylTopY = L.domeBaseY + L.domeH * 0.62;
    for (let b = 0; b < fluteBands; b++) {
        const yA = L.domeBaseY + (cylTopY - L.domeBaseY) * (b / fluteBands);
        const yM = L.domeBaseY + (cylTopY - L.domeBaseY) * ((b + 0.5) / fluteBands);
        const taperA = 1.0 - 0.04 * (b / fluteBands);
        const taperM = 1.0 - 0.04 * ((b + 0.5) / fluteBands);
        domePts.push([L.rDome * taperA, yA]);
        domePts.push([L.rDome * taperM + 0.005 * S, yM]);
    }
    const capSteps = 7;
    const capBaseR = L.rDome * 0.96;
    const capH = L.domeTopY - cylTopY;
    for (let s = 0; s <= capSteps; s++) {
        const t = s / capSteps;
        const ang = t * Math.PI * 0.5;
        const rx = s === capSteps ? 0 : Math.cos(ang) * capBaseR;
        const ry = cylTopY + Math.sin(ang) * capH;
        domePts.push([rx, ry]);
    }
    const fresnelDome = markNamedPart(makeMesh('beacon_fresnel_dome', makeLatheProfile(domePts, segMain), matDome, false));
    animGroup.add(fresnelDome);

    // 5. Optional protective steel wire guard cage
    if (hasProtectiveCage) {
        const clipGeo = makeRoundedBox(0.032 * S, 0.036 * S, 0.032 * S, 0.006 * S, 1, 2.5);
        const cageTopY = L.domeTopY + 0.032 * S;
        const rCrown = 0.038 * S;
        for (let i = 0; i < 4; i++) {
            const ang = i * (Math.PI * 0.5);
            const sx = Math.sin(ang);
            const sz = Math.cos(ang);
            const clip = makeMesh(`beacon_cage_clip_${i + 1}`, clipGeo, matSteel);
            clip.position.set(sx * L.rCage, L.housingTopY + L.collarH * 0.55, sz * L.rCage);
            clip.rotation.y = ang;
            animGroup.add(clip);

            const ribPts = [
                [sx * L.rCage, L.housingTopY + L.collarH * 0.55, sz * L.rCage],
                [sx * L.rCage, L.domeBaseY + L.domeH * 0.34, sz * L.rCage],
                [sx * (L.rCage * 0.98), L.domeBaseY + L.domeH * 0.66, sz * (L.rCage * 0.98)],
                [sx * (L.rCage * 0.66), L.domeTopY + 0.012 * S, sz * (L.rCage * 0.66)],
                [sx * rCrown, cageTopY, sz * rCrown]
            ];
            const ribGeo = makeTaperedTube(ribPts, 0.011 * S, lodSeg(14, 8), 8, { profile: 'round', capEnds: true });
            animGroup.add(makeMesh(`beacon_cage_rib_${i + 1}`, ribGeo, matSteel));
        }
        clipGeo.dispose();

        for (let r = 0; r < 2; r++) {
            const frac = r === 0 ? 0.30 : 0.62;
            const ringR = L.rCage * (r === 0 ? 1.0 : 0.985);
            const ringGeo = new THREE.TorusGeometry(ringR, 0.010 * S, 8, segMain);
            ringGeo.rotateX(Math.PI * 0.5);
            const ringMesh = makeMesh(`beacon_cage_ring_${r + 1}`, ringGeo, matSteel);
            ringMesh.position.set(0, L.domeBaseY + L.domeH * frac, 0);
            animGroup.add(ringMesh);
            ringGeo.dispose();
        }

        const crownGeo = makeLatheProfile([
            [0, cageTopY - 0.012 * S], [rCrown + 0.014 * S, cageTopY - 0.012 * S],
            [rCrown + 0.014 * S, cageTopY + 0.012 * S], [rCrown * 0.55, cageTopY + 0.024 * S],
            [0, cageTopY + 0.024 * S]
        ], segSmall);
        animGroup.add(markNamedPart(makeMesh('beacon_cage_crown', bakeConvexEdgeHighlight(crownGeo), matBrass)));
    }

    // 6. Optional asymmetric side conduit junction box + pipe ports
    let portAX = -(L.rHousing + 0.056 * S);
    const portBX = L.rHousing + 0.056 * S;

    const portBossGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.018 * S], [0.032 * S, 0.018 * S],
        [0.032 * S, 0.058 * S], [0.022 * S, 0.058 * S], [0, 0.058 * S]
    ], segSmall);
    const rightBoss = markNamedPart(makeMesh('beacon_port_boss_r', portBossGeo, matBrass));
    rightBoss.rotation.z = -Math.PI * 0.5;
    rightBoss.position.set(L.rHousing - 0.006 * S, L.portY, 0);
    animGroup.add(rightBoss);

    if (hasConduitBox) {
        const neckGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.042 * S, 0.056 * S], [0, 0.056 * S]
        ], segSmall);
        const conduitNeck = makeMesh('beacon_conduit_neck', neckGeo, matSteel);
        conduitNeck.rotation.z = Math.PI * 0.5;
        conduitNeck.position.set(-(L.rHousing - 0.012 * S), L.boxCenterY, 0);
        animGroup.add(conduitNeck);

        const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.016 * S, 2, 2.5));
        const jbox = markNamedPart(makeMesh('beacon_conduit_box', jboxGeo, matHousing));
        jbox.position.set(L.boxCenterX, L.boxCenterY, 0);
        animGroup.add(jbox);

        const switchBayGeo = makeRecessedPanel(0.084 * S, 0.092 * S, 0.022 * S, 0.012 * S, 0.012 * S, 0.004 * S, { face: '+z' });
        const switchBay = makeMesh('beacon_switch_panel', switchBayGeo, matSteel);
        switchBay.position.set(L.boxCenterX, L.boxCenterY - 0.012 * S, L.boxD * 0.5 + 0.004 * S);
        animGroup.add(switchBay);

        const toggleGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.013 * S, 0.032 * S], [0, 0.036 * S]], 8);
        const toggleLever = makeMesh('beacon_toggle_lever', toggleGeo, matSwitchRed);
        toggleLever.position.set(L.boxCenterX, L.boxCenterY - 0.012 * S, L.boxD * 0.5 + 0.008 * S);
        toggleLever.rotation.x = Math.PI * 0.36;
        animGroup.add(toggleLever);

        const matDial = makeCanvasDecal('mat_beacon_volt_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181C24';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = pal.badge;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.font = 'bold 26px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('24V', w * 0.5, h * 0.78, w * 0.65);
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: pal.badge, dayEmissiveIntensity: 0.22, nightEmissive: pal.badge, nightEmissiveIntensity: 1.15 });
        const dialCapGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.016 * S], [0, 0.016 * S]], segSmall);
        const dialCap = makeMesh('beacon_volt_bezel', dialCapGeo, matBrass);
        dialCap.position.set(L.boxCenterX, L.boxCenterY + L.boxH * 0.5 - 0.004 * S, 0);
        animGroup.add(dialCap);
        mountSurfaceDecal('beacon_volt_dial', dialCap, matDial, [0.074 * S, 0.074 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const leftGland = markNamedPart(makeMesh('beacon_port_boss_l', portBossGeo, matBrass));
        leftGland.rotation.z = Math.PI * 0.5;
        leftGland.position.set(L.boxCenterX - L.boxW * 0.5 + 0.006 * S, L.boxCenterY, 0);
        animGroup.add(leftGland);
        portAX = L.boxCenterX - L.boxW * 0.5 - 0.052 * S;
    } else {
        const leftBoss = markNamedPart(makeMesh('beacon_port_boss_l', portBossGeo, matBrass));
        leftBoss.rotation.z = Math.PI * 0.5;
        leftBoss.position.set(-(L.rHousing - 0.006 * S), L.portY, 0);
        animGroup.add(leftBoss);
    }
    portBossGeo.dispose();

    // 7. Standard sockets & analytical colliders
    addSocket('port_a', animGroup, [portAX, hasConduitBox ? L.boxCenterY : L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [portBX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([rubberPad, mountFlange, motorHousing, clampCollar], {
        name: 'col_beacon_base', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism'
    });
    addAutoCollider(fresnelDome, {
        name: 'col_beacon_dome', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}