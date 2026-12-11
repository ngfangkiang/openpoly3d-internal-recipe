// Asset: manual_wheelchair | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Clinical manual wheelchair with X-brace chassis, spoked drive wheels, swivel casters, hinged footrests, and optional IV pole.

export const meta = {
    id: 'manual_wheelchair',
    name: 'Manual Wheelchair',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'medical_mobility', 'rolling_wheels', 'flip_up_footrests'],
    sceneTags: ['wheelchair', 'hospital', 'clinic', 'medical', 'chair', 'mobility', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_navy', options: ['clinical_navy', 'sport_titanium', 'classic_chrome'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.48, min: 0.40, max: 0.58, step: 0.04 },
        hasIvPole: { type: 'boolean', group: 'structure', default: true },
        footrestFlip: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Ward Wheelchair', values: { colorway: 'clinical_navy', accentColor: '', seatWidth: 0.48, hasIvPole: true, footrestFlip: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Transport Chair', values: { colorway: 'classic_chrome', accentColor: '', seatWidth: 0.40, hasIvPole: false, footrestFlip: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Rehab Cruiser', values: { colorway: 'sport_titanium', accentColor: '', seatWidth: 0.58, hasIvPole: true, footrestFlip: 0.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Ward Standby', values: { colorway: 'clinical_navy', accentColor: '#00E5FF', seatWidth: 0.52, hasIvPole: true, footrestFlip: 0.75, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Active Sport Frame', values: { colorway: 'sport_titanium', accentColor: '#FF9E2C', seatWidth: 0.44, hasIvPole: false, footrestFlip: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hospital_adjustable_bed', 'medical_iv_drip_stand', 'clinic_rolling_cart', 'hospital_privacy_screen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_navy', 'sport_titanium', 'classic_chrome'], 'clinical_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.40, 0.58, 0.48);
    const hasIvPole = options.hasIvPole !== undefined ? Boolean(options.hasIvPole) : true;
    const footrestFlip = clamp(options.footrestFlip, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasIvPole, footrestFlip, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const PALETTES = {
        clinical_navy: { frame: '#DCE4EC', chrome: '#C4CFD9', fabric: '#2B4E7E', plastic: '#39424E', rubber: '#262B32', glow: '#00E5FF', liquid: '#B8ECFF' },
        sport_titanium: { frame: '#4B5563', chrome: '#B8C4D0', fabric: '#C93B4B', plastic: '#2D333B', rubber: '#22262C', glow: '#FF9E2C', liquid: '#A6F0D8' },
        classic_chrome: { frame: '#B8C4D0', chrome: '#D5DEE6', fabric: '#3B6E5C', plastic: '#3E4652', rubber: '#2A2F37', glow: '#56E39F', liquid: '#C6F2FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_navy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.44 * S,
        seatY: 0.48 * S,
        seatZ: 0.02 * S,
        seatThick: 0.055 * S,
        frameX: (seatWidth * 0.5 + 0.018) * S,
        rTube: 0.014 * S,
        rRearWheel: 0.30 * S,
        rRearTireTube: 0.019 * S,
        rPushRim: 0.252 * S,
        rearAxleZ: -0.15 * S,
        rearWheelX: (seatWidth * 0.5 + 0.088) * S,
        rFrontCaster: 0.095 * S,
        rCasterTireTube: 0.015 * S,
        casterStemY: 0.23 * S,
        casterStemZ: 0.28 * S,
        casterTrailZ: -0.026 * S,
        backTopY: 0.92 * S,
        backZ: -0.20 * S,
        armY: 0.70 * S,
        footY: 0.12 * S,
        footZ: 0.41 * S,
        hasIvPole
    });

    const matFrame = makeMat('mat_wc_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_wc_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matFabric = makeMat('mat_wc_upholstery', 'cloth_accent', {
        color: pal.fabric, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPlastic = makeMat('mat_wc_plastic', 'secondary_trim', {
        color: pal.plastic, roughness: 0.46, metalness: 0.04
    });
    const matRubber = makeMat('mat_wc_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTire = makeMat('mat_wc_tire', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_wc_glass', 'glass_clear', {
        color: '#E6F7FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.48, depthWrite: false
    });
    const matLiquid = makeMat('mat_wc_liquid', 'secondary_trim', {
        color: pal.liquid, roughness: 0.16, metalness: 0.05
    });
    const matGlow = makeMat('mat_wc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matChartDecal = makeCanvasDecal('mat_wc_chart_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F6F8FA';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2B4E7E';
        ctx.fillRect(0, 0, w, h * 0.20);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('WARD MOBILITY', w * 0.5, h * 0.14, w * 0.88);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(w * 0.10, h * 0.28, w * 0.14, h * 0.05);
        ctx.fillRect(w * 0.145, h * 0.235, w * 0.05, h * 0.14);
        ctx.fillStyle = '#39424E';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('UNIT #04-B', w * 0.30, h * 0.32, w * 0.60);
        ctx.fillStyle = '#B8C4D0';
        for (let i = 0; i < 4; i++) {
            ctx.fillRect(w * 0.10, h * (0.46 + i * 0.11), w * (i === 3 ? 0.52 : 0.80), h * 0.045);
        }
    }, { width: 256, height: 256, roughness: 0.65, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_navy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wc_frame) matByName.mat_wc_frame.color.set(p.frame);
        if (matByName.mat_wc_chrome) matByName.mat_wc_chrome.color.set(p.chrome);
        if (matByName.mat_wc_upholstery) matByName.mat_wc_upholstery.color.set(p.fabric);
        if (matByName.mat_wc_plastic) matByName.mat_wc_plastic.color.set(p.plastic);
        if (matByName.mat_wc_rubber) matByName.mat_wc_rubber.color.set(p.rubber);
        if (matByName.mat_wc_tire) matByName.mat_wc_tire.color.set(p.rubber);
        if (matByName.mat_wc_liquid) matByName.mat_wc_liquid.color.set(p.liquid);
        if (matByName.mat_wc_glow) {
            matByName.mat_wc_glow.color.set(g);
            setDayEmissive(matByName.mat_wc_glow, g, 0.20);
            setNightEmissive(matByName.mat_wc_glow, g, 1.45);
        }
    });

    const ringPtsYZ = (radius, count) => {
        const pts = [];
        for (let i = 0; i < count; i++) {
            const a = (i / count) * Math.PI * 2;
            pts.push([0, Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    // 1. Primary Ergonomic Seat & Contoured Backrest
    const seatBase = makeMesh('wc_seat_sling', makeRoundedBox(L.seatW, 0.022 * S, L.seatD, 0.008 * S, 2, smooth), matPlastic);
    seatBase.position.set(0, L.seatY - L.seatThick * 0.5 - 0.006 * S, L.seatZ);
    const seatCushion = markNamedPart(makeMesh('wc_seat_cushion', makeRoundedBox(L.seatW - 0.012 * S, L.seatThick, L.seatD - 0.012 * S, 0.024 * S, 3, 2.25), matFabric));
    seatCushion.position.set(0, L.seatY, L.seatZ);
    animGroup.add(seatBase, seatCushion);

    const backH = 0.40 * S;
    const backCenterY = L.seatY + 0.23 * S;
    const backSling = markNamedPart(makeMesh('wc_backrest_sling', makeRoundedBox(L.seatW + 0.01 * S, backH, 0.042 * S, 0.018 * S, 3, 2.25), matFabric));
    backSling.position.set(0, backCenterY, L.backZ);
    backSling.rotation.x = -0.09;
    const lumbarPad = makeMesh('wc_lumbar_pad', makeRoundedBox(L.seatW - 0.06 * S, 0.14 * S, 0.032 * S, 0.014 * S, 2, 2.2), matFabric);
    lumbarPad.position.set(0, L.seatY + 0.12 * S, L.backZ + 0.024 * S);
    lumbarPad.rotation.x = -0.09;
    animGroup.add(backSling, lumbarPad);

    // Rear backrest detail: stitched chart pouch, clipboard with 256px medical decal, and safety LED bar
    const rearPouch = markNamedPart(makeMesh('wc_rear_pouch', makeRoundedBox(L.seatW * 0.72, 0.22 * S, 0.036 * S, 0.012 * S, 2, 2.3), matFabric));
    rearPouch.position.set(0, backCenterY - 0.03 * S, L.backZ - 0.030 * S);
    rearPouch.rotation.x = -0.09;
    const pouchTrim = makeMesh('wc_rear_pouch_trim', makeRoundedBox(L.seatW * 0.73, 0.018 * S, 0.040 * S, 0.006 * S, 1, 2.5), matPlastic);
    pouchTrim.position.set(0, backCenterY + 0.075 * S, L.backZ - 0.040 * S);
    pouchTrim.rotation.x = -0.09;
    const clipboard = markNamedPart(makeMesh('wc_rear_clipboard', makeRoundedBox(0.19 * S, 0.24 * S, 0.012 * S, 0.005 * S, 1, 2.5), matPlastic));
    clipboard.position.set(0.03 * S, backCenterY + 0.045 * S, L.backZ - 0.034 * S);
    clipboard.rotation.set(-0.09, 0, -0.05);
    const clipHardware = makeMesh('wc_clipboard_clip', makeRoundedBox(0.065 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.5), matChrome);
    clipHardware.position.set(0, 0.105 * S, -0.004 * S);
    clipboard.add(clipHardware);
    animGroup.add(rearPouch, pouchTrim, clipboard);

    mountSurfaceDecal('wc_chart_decal', clipboard, matChartDecal, [0.16 * S, 0.19 * S], {
        face: '-z', surfaceOffset: 0.004 * S, offsetUV: [0, -0.01 * S]
    });

    const rearCrossBar = makeStrutBetween('wc_rear_upper_bar', [-L.frameX, L.seatY + 0.04 * S, L.backZ - 0.02 * S], [L.frameX, L.seatY + 0.04 * S, L.backZ - 0.02 * S], 0.012 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
    const safetyHousing = makeMesh('wc_safety_led_housing', makeRoundedBox(L.seatW * 0.44, 0.024 * S, 0.022 * S, 0.007 * S, 1, 2.5), matPlastic);
    safetyHousing.position.set(0, L.seatY + 0.04 * S, L.backZ - 0.034 * S);
    const safetyLed = makeMesh('wc_safety_led_strip', makeRoundedBox(L.seatW * 0.36, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.5), matGlow, false);
    safetyLed.position.set(0, L.seatY + 0.04 * S, L.backZ - 0.044 * S);
    animGroup.add(rearCrossBar, safetyHousing, safetyLed);

    // 2. Tubular Side Frames, Push Handles, Armrests, Side Guards & X-Brace Folding Chassis
    const gripGeo = makeLatheProfile([
        [0, 0], [0.019 * S, 0], [0.021 * S, 0.018 * S], [0.018 * S, 0.055 * S],
        [0.020 * S, 0.095 * S], [0.017 * S, 0.115 * S], [0, 0.12 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.frameX;

        // Rear push cane curving smoothly back into ergonomic handle
        const canePts = [
            [fx, 0.22 * S, L.rearAxleZ - 0.02 * S],
            [fx, L.seatY - 0.03 * S, L.backZ + 0.01 * S],
            [fx, L.backTopY - 0.02 * S, L.backZ - 0.04 * S],
            [fx, L.backTopY, L.backZ - 0.15 * S]
        ];
        const cane = markNamedPart(makeMesh(`wc_push_cane_${tag}`, makeTaperedTube(canePts, L.rTube, 18, 10), matFrame));
        const grip = makeMesh(`wc_push_grip_${tag}`, gripGeo, matRubber);
        grip.position.set(fx, L.backTopY, L.backZ - 0.11 * S);
        grip.rotation.x = -Math.PI * 0.5;
        animGroup.add(cane, grip);

        // Upper seat rail, lower frame rail, front down-tube & footrest hanger
        makeStrutBetween(`wc_seat_rail_${tag}`, [fx, L.seatY - 0.04 * S, L.backZ], [fx, L.seatY - 0.04 * S, 0.25 * S], L.rTube, matFrame, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween(`wc_lower_rail_${tag}`, [fx, 0.22 * S, L.rearAxleZ - 0.02 * S], [fx, 0.22 * S, L.casterStemZ], L.rTube, matFrame, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween(`wc_front_post_${tag}`, [fx, L.seatY - 0.04 * S, 0.25 * S], [fx, L.casterStemY, L.casterStemZ], L.rTube, matFrame, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween(`wc_foot_hanger_${tag}`, [fx, L.casterStemY + 0.02 * S, L.casterStemZ - 0.01 * S], [fx, L.footY, L.footZ], L.rTube * 0.88, matChrome, { parent: animGroup, embed: 0.014 * S });

        // Armrest loop & padded armrest cushion
        const armLoopPts = [
            [fx + sgn * 0.016 * S, L.seatY - 0.02 * S, L.backZ + 0.02 * S],
            [fx + sgn * 0.016 * S, L.armY - 0.018 * S, L.backZ + 0.03 * S],
            [fx + sgn * 0.016 * S, L.armY - 0.018 * S, 0.22 * S],
            [fx + sgn * 0.016 * S, L.seatY - 0.02 * S, 0.23 * S]
        ];
        const armTube = makeMesh(`wc_arm_tube_${tag}`, makeTaperedTube(armLoopPts, 0.011 * S, 18, 8), matChrome);
        const armPad = markNamedPart(makeMesh(`wc_arm_pad_${tag}`, makeRoundedBox(0.052 * S, 0.032 * S, 0.34 * S, 0.012 * S, 2, 2.3), matRubber));
        armPad.position.set(fx + sgn * 0.016 * S, L.armY, 0.02 * S);
        animGroup.add(armTube, armPad);

        // Side clothing guard panel (inboard of rear wheel with clean clearance)
        const sideGuard = makeMesh(`wc_side_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.15 * S, 0.36 * S, 0.006 * S, 2, smooth)), matPlastic);
        sideGuard.position.set(fx + sgn * 0.012 * S, L.seatY + 0.075 * S, -0.01 * S);
        animGroup.add(sideGuard);

        // Rear axle sleeve bridging side frame into rear wheel hub
        makeStrutBetween(`wc_rear_axle_${tag}`, [fx - sgn * 0.01 * S, L.rRearWheel, L.rearAxleZ], [sgn * L.rearWheelX, L.rRearWheel, L.rearAxleZ], 0.016 * S, matChrome, { parent: animGroup, embed: 0.018 * S });
        const axlePlate = makeMesh(`wc_axle_plate_${tag}`, makeRoundedBox(0.024 * S, 0.11 * S, 0.08 * S, 0.007 * S, 1, 2.5), matPlastic);
        axlePlate.position.set(fx, L.rRearWheel - 0.02 * S, L.rearAxleZ);
        animGroup.add(axlePlate);

        // Anti-tip rear stabilizer bar + tiny roller
        makeStrutBetween(`wc_antitip_bar_${tag}`, [fx, 0.22 * S, L.rearAxleZ - 0.02 * S], [fx, 0.055 * S, L.rearAxleZ - 0.18 * S], 0.010 * S, matChrome, { parent: animGroup, embed: 0.012 * S });
        const tipRoller = makeMesh(`wc_antitip_roller_${tag}`, makeRoundedBox(0.024 * S, 0.044 * S, 0.044 * S, 0.018 * S, 2, 2.2), matRubber);
        tipRoller.position.set(fx, 0.050 * S, L.rearAxleZ - 0.185 * S);
        animGroup.add(tipRoller);
    }
    gripGeo.dispose();

    // Folding X-Brace cross-struts (offset in Z to prevent coplanar intersection) + center pivot bolt
    makeStrutBetween('wc_xbrace_a', [-L.frameX, 0.22 * S, 0.03 * S], [L.frameX, L.seatY - 0.05 * S, 0.03 * S], 0.013 * S, matChrome, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('wc_xbrace_b', [L.frameX, 0.22 * S, -0.005 * S], [-L.frameX, L.seatY - 0.05 * S, -0.005 * S], 0.013 * S, matChrome, { parent: animGroup, embed: 0.015 * S });
    const xPin = makeMesh('wc_xbrace_pin', makeRoundedBox(0.034 * S, 0.034 * S, 0.068 * S, 0.012 * S, 2, 2.3), matPlastic);
    xPin.position.set(0, (0.22 + (L.seatY / S - 0.05)) * 0.5 * S, 0.012 * S);
    animGroup.add(xPin);

    // 3. Large Spoked Rear Drive Wheels (wheel_rl_pivot, wheel_rr_pivot) with Push Rims
    const rearTireGeo = makeTaperedTube(ringPtsYZ(L.rRearWheel - L.rRearTireTube, 22), L.rRearTireTube, 24, 10, { closed: true });
    const rearRimGeo = makeTaperedTube(ringPtsYZ(L.rRearWheel - L.rRearTireTube * 2.1, 22), 0.012 * S, 24, 8, { closed: true });
    const pushRimGeo = makeTaperedTube(ringPtsYZ(L.rPushRim, 20), 0.0085 * S, 22, 8, { closed: true });
    const hubGeo = makeLatheProfile([
        [0, -0.026 * S], [0.032 * S, -0.026 * S], [0.036 * S, -0.016 * S],
        [0.024 * S, 0], [0.036 * S, 0.016 * S], [0.032 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    hubGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'rl' : 'rr';
        const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sgn * L.rearWheelX, L.rRearWheel, L.rearAxleZ], {
            role: 'wheel_roll', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const tire = makeMesh(`wc_rear_tire_${tag}`, rearTireGeo, matTire);
        const rim = makeMesh(`wc_rear_rim_${tag}`, rearRimGeo, matChrome);
        const hub = makeMesh(`wc_rear_hub_${tag}`, hubGeo, matPlastic);
        const pushRim = makeMesh(`wc_push_rim_${tag}`, pushRimGeo, matChrome);
        pushRim.position.x = sgn * 0.032 * S;
        wheelPivot.add(tire, rim, hub, pushRim);

        const spokeR = L.rRearWheel - L.rRearTireTube * 2.1;
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            const sy = Math.cos(ang) * spokeR;
            const sz = Math.sin(ang) * spokeR;
            const hubSide = (i % 2 === 0 ? 1 : -1) * 0.015 * S;
            makeStrutBetween(`wc_spoke_${tag}_${i}`, [hubSide, 0, 0], [0, sy, sz], 0.0032 * S, matChrome, { parent: wheelPivot, embed: 0.008 * S, radialSeg: 5 });
        }
        for (let j = 0; j < 6; j++) {
            const ang = (j / 6) * Math.PI * 2;
            makeStrutBetween(
                `wc_push_standoff_${tag}_${j}`,
                [0, Math.cos(ang) * L.rPushRim, Math.sin(ang) * L.rPushRim],
                [sgn * 0.032 * S, Math.cos(ang) * L.rPushRim, Math.sin(ang) * L.rPushRim],
                0.005 * S, matPlastic, { parent: wheelPivot, embed: 0.005 * S, radialSeg: 5 }
            );
        }
    }
    rearTireGeo.dispose(); rearRimGeo.dispose(); pushRimGeo.dispose(); hubGeo.dispose();

    // 4. Front Swivel Casters (steer_fl/fr_pivot -> wheel_fl/fr_pivot)
    const casterTireGeo = makeTaperedTube(ringPtsYZ(L.rFrontCaster - L.rCasterTireTube, 16), L.rCasterTireTube, 18, 8, { closed: true });
    const casterHubGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rFrontCaster - L.rCasterTireTube * 1.6, -0.016 * S],
        [L.rFrontCaster - L.rCasterTireTube * 1.6, 0.016 * S], [0, 0.016 * S]
    ], 12);
    casterHubGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'fl' : 'fr';
        const sx = sgn * L.frameX;
        const stemCollar = makeMesh(`wc_caster_collar_${tag}`, makeRoundedBox(0.038 * S, 0.056 * S, 0.038 * S, 0.012 * S, 2, 2.3), matPlastic);
        stemCollar.position.set(sx, L.casterStemY, L.casterStemZ);
        animGroup.add(stemCollar);

        const steerPivot = markNamedPart(mountPivotAtLocal(`steer_${tag}_pivot`, animGroup, [sx, L.casterStemY - 0.025 * S, L.casterStemZ], {
            role: 'caster_swivel', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-180, 180] }
        }));
        const forkCrown = makeMesh(`wc_fork_crown_${tag}`, makeRoundedBox(0.056 * S, 0.022 * S, 0.046 * S, 0.008 * S, 1, 2.5), matChrome);
        forkCrown.position.set(0, -0.012 * S, -0.006 * S);
        steerPivot.add(forkCrown);

        const axleLocalY = L.rFrontCaster - (L.casterStemY - 0.025 * S);
        for (const fSgn of [-1, 1]) {
            makeStrutBetween(`wc_fork_blade_${tag}_${fSgn > 0 ? 'l' : 'r'}`, [fSgn * 0.022 * S, -0.012 * S, -0.004 * S], [fSgn * 0.022 * S, axleLocalY, L.casterTrailZ], 0.0065 * S, matChrome, { parent: steerPivot, embed: 0.008 * S, radialSeg: 6 });
        }

        const casterWheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, steerPivot, [0, axleLocalY, L.casterTrailZ], {
            role: 'wheel_roll', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const cTire = makeMesh(`wc_caster_tire_${tag}`, casterTireGeo, matTire);
        const cHub = makeMesh(`wc_caster_hub_${tag}`, casterHubGeo, matPlastic);
        casterWheelPivot.add(cTire, cHub);
    }
    casterTireGeo.dispose(); casterHubGeo.dispose();

    // 5. Hinged Flip-Up Footrests (footrest_l/r_pivot) & Wheel-Lock Brake Levers (brake_l/r_pivot)
    const footPlateW = L.seatW * 0.44;
    const footPlateD = 0.16 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.frameX;
        const flipRad = -sgn * footrestFlip * 1.32;
        const footPivot = markNamedPart(mountPivotAtLocal(`footrest_${tag}_pivot`, animGroup, [fx, L.footY, L.footZ], {
            role: 'footrest_hinge', kind: 'rigid_pivot', axes: ['z'],
            limitsDeg: sgn > 0 ? { z: [-80, 0] } : { z: [0, 80] }, defaultOpenRatio: footrestFlip
        }));
        const footOff = makeOffsetGroup(footPivot, `footrest_${tag}_offset`, { rot: [0, 0, flipRad] });
        const footPlate = markNamedPart(makeMesh(`wc_footplate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(footPlateW, 0.018 * S, footPlateD, 0.006 * S, 2, 2.4)), matPlastic));
        footPlate.position.set(-sgn * (footPlateW * 0.5 + 0.008 * S), 0, 0.025 * S);
        const treadPad = makeMesh(`wc_foottread_${tag}`, makeRoundedBox(footPlateW * 0.80, 0.008 * S, footPlateD * 0.76, 0.003 * S, 1, 2.5), matRubber);
        treadPad.position.set(-sgn * (footPlateW * 0.5 + 0.008 * S), 0.011 * S, 0.025 * S);
        const heelLoop = makeMesh(`wc_heel_strap_${tag}`, makeRoundedBox(footPlateW * 0.88, 0.042 * S, 0.010 * S, 0.004 * S, 1, 2.5), matFabric);
        heelLoop.position.set(-sgn * (footPlateW * 0.5 + 0.008 * S), 0.032 * S, -footPlateD * 0.42 + 0.025 * S);
        footOff.add(footPlate, treadPad, heelLoop);

        // Wheel-lock toggle brake lever
        const brakePivot = markNamedPart(mountPivotAtLocal(`brake_${tag}_pivot`, animGroup, [fx + sgn * 0.042 * S, 0.37 * S, 0.11 * S], {
            role: 'brake_lever', kind: 'rigid_pivot', axes: ['x'],
            limitsDeg: { x: [-35, 25] }, defaultOpenRatio: footrestFlip
        }));
        const brakeOff = makeOffsetGroup(brakePivot, `brake_${tag}_offset`, { rot: [(footrestFlip - 0.5) * 0.55, 0, 0] });
        makeStrutBetween(`wc_brake_arm_${tag}`, [0, 0, 0], [0, 0.095 * S, 0.02 * S], 0.006 * S, matChrome, { parent: brakeOff, embed: 0.006 * S, radialSeg: 6 });
        const brakeKnob = makeMesh(`wc_brake_knob_${tag}`, makeRoundedBox(0.020 * S, 0.036 * S, 0.020 * S, 0.008 * S, 2, 2.3), matRubber);
        brakeKnob.position.set(0, 0.10 * S, 0.022 * S);
        const brakeShoe = makeMesh(`wc_brake_shoe_${tag}`, makeRoundedBox(0.022 * S, 0.028 * S, 0.036 * S, 0.006 * S, 1, 2.5), matPlastic);
        brakeShoe.position.set(sgn * 0.014 * S, -0.016 * S, -0.024 * S);
        brakeOff.add(brakeKnob, brakeShoe);
    }

    // 6. Optional Rear-Left Telescoping IV Pole & Saline Drip Bag (Macro Asymmetry)
    if (L.hasIvPole) {
        const px = L.frameX + 0.024 * S;
        const pz = L.backZ - 0.032 * S;
        const clampLower = makeMesh('wc_iv_clamp_low', makeRoundedBox(0.048 * S, 0.034 * S, 0.042 * S, 0.009 * S, 1, 2.5), matPlastic);
        clampLower.position.set(L.frameX + 0.010 * S, L.seatY + 0.05 * S, L.backZ - 0.012 * S);
        const clampUpper = makeMesh('wc_iv_clamp_up', makeRoundedBox(0.048 * S, 0.034 * S, 0.042 * S, 0.009 * S, 1, 2.5), matPlastic);
        clampUpper.position.set(L.frameX + 0.010 * S, L.backTopY - 0.08 * S, L.backZ - 0.034 * S);
        animGroup.add(clampLower, clampUpper);

        makeStrutBetween('wc_iv_pole_lower', [px, L.seatY, pz], [px, 1.15 * S, pz], 0.010 * S, matChrome, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween('wc_iv_pole_upper', [px, 1.12 * S, pz], [px, 1.48 * S, pz], 0.007 * S, matChrome, { parent: animGroup, embed: 0.012 * S });
        const lockCollar = makeMesh('wc_iv_lock_collar', makeRoundedBox(0.028 * S, 0.038 * S, 0.028 * S, 0.009 * S, 2, 2.3), matPlastic);
        lockCollar.position.set(px, 1.13 * S, pz);
        const sensorLed = makeMesh('wc_iv_sensor_led', makeRoundedBox(0.012 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlow, false);
        sensorLed.position.set(px, 1.13 * S, pz + 0.014 * S);
        animGroup.add(lockCollar, sensorLed);

        for (const hSgn of [-1, 1]) {
            const hookPts = [
                [px, 1.475 * S, pz],
                [px + hSgn * 0.045 * S, 1.495 * S, pz],
                [px + hSgn * 0.068 * S, 1.465 * S, pz],
                [px + hSgn * 0.056 * S, 1.445 * S, pz]
            ];
            animGroup.add(makeMesh(`wc_iv_hook_${hSgn > 0 ? 'l' : 'r'}`, makeTaperedTube(hookPts, 0.0045 * S, 12, 6), matChrome));
        }

        const bagX = px + 0.058 * S;
        const bagOuter = markNamedPart(makeMesh('wc_iv_bag_outer', makeRoundedBox(0.088 * S, 0.145 * S, 0.038 * S, 0.016 * S, 2, 2.2), matGlass, false));
        bagOuter.position.set(bagX, 1.35 * S, pz);
        const bagFluid = makeMesh('wc_iv_bag_fluid', makeRoundedBox(0.072 * S, 0.095 * S, 0.026 * S, 0.010 * S, 2, 2.2), matLiquid);
        bagFluid.position.set(bagX, 1.33 * S, pz);
        makeStrutBetween('wc_iv_drip_chamber', [bagX, 1.28 * S, pz], [bagX, 1.21 * S, pz], 0.008 * S, matGlass, { parent: animGroup, embed: 0.008 * S, shadow: false });
        const ivTubePts = [
            [bagX, 1.21 * S, pz],
            [bagX + 0.015 * S, 1.02 * S, pz + 0.04 * S],
            [px + 0.012 * S, 0.84 * S, pz + 0.06 * S],
            [L.frameX + 0.016 * S, L.armY + 0.01 * S, -0.05 * S]
        ];
        animGroup.add(bagOuter, bagFluid, makeMesh('wc_iv_drip_tube', makeTaperedTube(ivTubePts, 0.0038 * S, 16, 6), matGlass, false));
    }

    // 7. Standard Sockets & Analytical Physics Collider
    addSocket('seat_point', animGroup, [0, L.seatY + 0.028 * S, L.seatZ], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider']
    });
    addSocket('interior_socket', animGroup, [0, backCenterY + 0.02 * S, L.backZ - 0.032 * S], [0, Math.PI, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addAutoCollider(animGroup, { name: 'col_wheelchair_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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