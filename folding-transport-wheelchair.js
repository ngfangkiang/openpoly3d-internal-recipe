// Asset: folding_transport_wheelchair | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical folding transport wheelchair with X-brace chassis, articulating backrest/footrests, rear brakes, and optional IV pole.

export const meta = {
    id: 'folding_transport_wheelchair',
    name: 'Folding Transport Wheelchair',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'medical_transport', 'foldable_frame', 'articulated_footrest'],
    sceneTags: ['wheelchair', 'hospital', 'clinic', 'medical', 'mobility', 'folding', 'chair', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinic_cobalt', options: ['clinic_cobalt', 'silver_mint', 'charcoal_rescue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.46, min: 0.40, max: 0.54, step: 0.02 },
        hasIvPoleAndBag: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinic Cobalt Standard',
            values: { colorway: 'clinic_cobalt', accentColor: '', seatWidth: 0.46, hasIvPoleAndBag: true, foldAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Ward Transit',
            values: { colorway: 'silver_mint', accentColor: '', seatWidth: 0.40, hasIvPoleAndBag: false, foldAmount: 0.5, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Wide Bariatric Rescue',
            values: { colorway: 'charcoal_rescue', accentColor: '', seatWidth: 0.54, hasIvPoleAndBag: true, foldAmount: 0.0, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Shift Telemetry',
            values: { colorway: 'clinic_cobalt', accentColor: '#00E5FF', seatWidth: 0.48, hasIvPoleAndBag: true, foldAmount: 0.25, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Folded Lightweight',
            values: { colorway: 'silver_mint', accentColor: '#FF9E2C', seatWidth: 0.46, hasIvPoleAndBag: false, foldAmount: 1.0, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['hospital_rolling_iv_stand', 'clinic_examination_bed', 'medical_crash_cart', 'hospital_privacy_screen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinic_cobalt', 'silver_mint', 'charcoal_rescue'], 'clinic_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.40, 0.54, 0.46);
    const hasIvPoleAndBag = options.hasIvPoleAndBag !== undefined ? Boolean(options.hasIvPoleAndBag) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasIvPoleAndBag, foldAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinic_cobalt: { frame: '#2E66B8', chrome: '#C6D2DE', cloth: '#2B3B52', rubber: '#262B32', dark: '#3A424E', fluid: '#9ADCF4', glow: '#00E5FF' },
        silver_mint: { frame: '#D6E2E8', chrome: '#B8C6D2', cloth: '#387A72', rubber: '#2C3138', dark: '#46525C', fluid: '#A8F0DC', glow: '#4CE8B8' },
        charcoal_rescue: { frame: '#3C434E', chrome: '#C8D0D8', cloth: '#B83947', rubber: '#22262C', dark: '#2E343D', fluid: '#B6E4FA', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinic_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.42 * S,
        seatY: 0.48 * S,
        seatThick: 0.052 * S,
        frameHalfW: (seatWidth * 0.5 + 0.024) * S,
        railY: 0.442 * S,
        lowerRailY: 0.195 * S,
        armY: 0.695 * S,
        rearPostZ: -0.205 * S,
        frontPostZ: 0.215 * S,
        rearAxleZ: -0.215 * S,
        frontAxleZ: 0.265 * S,
        rRearWheel: 0.165 * S,
        rearTireW: 0.044 * S,
        rFrontWheel: 0.092 * S,
        frontTireW: 0.034 * S,
        wheelRearX: (seatWidth * 0.5 + 0.068) * S,
        wheelFrontX: (seatWidth * 0.5 + 0.024) * S,
        rTube: 0.0145 * S,
        rThinTube: 0.0105 * S,
        rPole: 0.010 * S,
        backHingeY: 0.565 * S,
        backTopH: 0.385 * S,
        footY: 0.115 * S,
        footZ: 0.345 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matFrame = makeMat('mat_wc_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.34, metalness: 0.40, hdrMetalness: 0.72, weathering: 'subtle'
    });
    const matChrome = makeMat('mat_wc_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_wc_upholstery', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_wc_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matDark = makeMat('mat_wc_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.52, metalness: 0.10
    });
    const matGlass = makeMat('mat_wc_glass', 'glass_clear', {
        color: '#E8F7FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matFluid = makeMat('mat_wc_fluid', 'secondary_trim', {
        color: pal.fluid, roughness: 0.16, metalness: 0.05
    });
    const matGlow = makeMat('mat_wc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const badgeDecalMat = makeCanvasDecal('mat_wc_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2F6FA';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2E66B8';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#D63846';
        ctx.fillRect(36, 48, 44, 16);
        ctx.fillRect(50, 34, 16, 44);
        ctx.fillStyle = '#1D2939';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('CLINIC TRANSIT', 98, 56, w - 118);
        ctx.fillStyle = '#4A5D75';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('UNIT WT-04 · 120KG', 98, 86, w - 118);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinic_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wc_frame) matByName.mat_wc_frame.color.set(p.frame);
        if (matByName.mat_wc_chrome) matByName.mat_wc_chrome.color.set(p.chrome);
        if (matByName.mat_wc_upholstery) matByName.mat_wc_upholstery.color.set(p.cloth);
        if (matByName.mat_wc_rubber) matByName.mat_wc_rubber.color.set(p.rubber);
        if (matByName.mat_wc_dark) matByName.mat_wc_dark.color.set(p.dark);
        if (matByName.mat_wc_fluid) matByName.mat_wc_fluid.color.set(p.fluid);
        if (matByName.mat_wc_glow) {
            matByName.mat_wc_glow.color.set(g);
            setDayEmissive(matByName.mat_wc_glow, g, 0.22);
            setNightEmissive(matByName.mat_wc_glow, g, 1.45);
        }
    });

    const chassisGroup = markNamedPart(makeGroup('wc_chassis_frame'));
    animGroup.add(chassisGroup);

    // 1. Primary Tubular Side Frames, Armrests & Side Guards
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.frameHalfW;

        makeStrutBetween(`wc_rail_top_${tag}`, [fx, L.railY, L.rearPostZ], [fx, L.railY, L.frontPostZ], L.rTube, matFrame, { parent: chassisGroup, embed: 0.015 * S });
        makeStrutBetween(`wc_rail_bot_${tag}`, [fx, L.lowerRailY, L.rearAxleZ], [fx, L.lowerRailY, L.frontPostZ], L.rTube, matFrame, { parent: chassisGroup, embed: 0.015 * S });
        makeStrutBetween(`wc_post_rear_${tag}`, [fx, L.rRearWheel, L.rearPostZ], [fx, L.backHingeY, L.rearPostZ], L.rTube, matFrame, { parent: chassisGroup, embed: 0.015 * S });
        makeStrutBetween(`wc_post_front_${tag}`, [fx, L.rFrontWheel * 2 + 0.048 * S, L.frontAxleZ], [fx, L.railY, L.frontPostZ], L.rTube, matFrame, { parent: chassisGroup, embed: 0.015 * S });
        makeStrutBetween(`wc_legrest_tube_${tag}`, [fx, L.railY - 0.02 * S, L.frontPostZ], [fx, L.footY, L.footZ], L.rThinTube, matChrome, { parent: chassisGroup, embed: 0.015 * S });

        const casterHousingGeo = makeLatheProfile([
            [0, -0.028 * S], [0.022 * S, -0.028 * S], [0.024 * S, 0.028 * S], [0, 0.028 * S]
        ], 10);
        const casterHousing = makeMesh(`wc_caster_stem_${tag}`, casterHousingGeo, matDark);
        casterHousing.position.set(fx, L.rFrontWheel * 2 + 0.036 * S, L.frontAxleZ);
        chassisGroup.add(casterHousing);
        casterHousingGeo.dispose();

        const axleBracket = makeMesh(`wc_axle_bracket_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.068 * S, 0.008 * S, 2, L.smooth)), matDark);
        axleBracket.position.set(fx + sgn * 0.010 * S, L.rRearWheel + 0.012 * S, L.rearAxleZ);
        chassisGroup.add(axleBracket);

        const hingeKnuckle = makeMesh(`wc_back_knuckle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.054 * S, 0.042 * S, 0.008 * S, 2, L.smooth)), matDark);
        hingeKnuckle.position.set(fx, L.backHingeY, L.rearPostZ);
        chassisGroup.add(hingeKnuckle);

        // Desk-length armrest frame + padded top + clothing guard
        const armFrontZ = L.frontPostZ - 0.06 * S;
        makeStrutBetween(`wc_arm_post_f_${tag}`, [fx, L.railY, armFrontZ], [fx, L.armY - 0.018 * S, armFrontZ], L.rThinTube, matFrame, { parent: chassisGroup, embed: 0.014 * S });
        makeStrutBetween(`wc_arm_post_r_${tag}`, [fx, L.railY, L.rearPostZ], [fx, L.armY - 0.018 * S, L.rearPostZ], L.rThinTube, matFrame, { parent: chassisGroup, embed: 0.014 * S });
        makeStrutBetween(`wc_arm_rail_${tag}`, [fx, L.armY - 0.02 * S, L.rearPostZ], [fx, L.armY - 0.02 * S, armFrontZ], L.rThinTube, matFrame, { parent: chassisGroup, embed: 0.014 * S });

        const armPad = markNamedPart(makeMesh(`wc_arm_pad_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.034 * S, (armFrontZ - L.rearPostZ) + 0.04 * S, 0.014 * S, 2, 2.3)), matRubber));
        armPad.position.set(fx, L.armY, (armFrontZ + L.rearPostZ) * 0.5);
        chassisGroup.add(armPad);

        const sideGuard = makeMesh(`wc_side_guard_${tag}`, makeRoundedBox(0.014 * S, 0.145 * S, (armFrontZ - L.rearPostZ) - 0.04 * S, 0.005 * S, 1, L.smooth), matDark);
        sideGuard.position.set(fx - sgn * 0.008 * S, L.railY + 0.095 * S, (armFrontZ + L.rearPostZ) * 0.5);
        chassisGroup.add(sideGuard);

        // Rear wheel push-to-lock brake assembly
        const brakeBaseZ = L.rearAxleZ + L.rRearWheel + 0.022 * S;
        const brakeBody = makeMesh(`wc_brake_body_${tag}`, makeRoundedBox(0.028 * S, 0.042 * S, 0.064 * S, 0.006 * S, 1, L.smooth), matChrome);
        brakeBody.position.set(fx + sgn * 0.024 * S, L.lowerRailY + 0.04 * S, brakeBaseZ);
        const brakeHandle = makeMesh(`wc_brake_handle_${tag}`, makeRoundedBox(0.018 * S, 0.075 * S, 0.020 * S, 0.006 * S, 1, L.smooth), matRubber);
        brakeHandle.position.set(fx + sgn * 0.032 * S, L.lowerRailY + 0.09 * S, brakeBaseZ + 0.015 * S);
        brakeHandle.rotation.x = 0.25;
        chassisGroup.add(brakeBody, brakeHandle);

        // Rear anti-tipper stabilizer bar + mini roller
        makeStrutBetween(`wc_antitip_bar_${tag}`, [fx, L.lowerRailY, L.rearAxleZ], [fx, 0.055 * S, L.rearAxleZ - 0.16 * S], 0.009 * S, matChrome, { parent: chassisGroup, embed: 0.014 * S });
        const tipRollerGeo = makeLatheProfile([[0, -0.010 * S], [0.024 * S, -0.010 * S], [0.024 * S, 0.010 * S], [0, 0.010 * S]], 10);
        const tipRoller = makeMesh(`wc_antitip_roller_${tag}`, tipRollerGeo, matRubber);
        tipRoller.rotation.z = Math.PI * 0.5;
        tipRoller.position.set(fx, 0.048 * S, L.rearAxleZ - 0.168 * S);
        chassisGroup.add(tipRoller);
        tipRollerGeo.dispose();
    }

    // 2. Folding Cross-Brace (X-Brace) & Rear Structural Bar (offset in Z to prevent coplanar clipping)
    const xBraceZ = -0.01 * S;
    makeStrutBetween('wc_xbrace_a', [-L.frameHalfW, L.lowerRailY, xBraceZ - 0.014 * S], [L.frameHalfW, L.railY - 0.015 * S, xBraceZ - 0.014 * S], 0.011 * S, matChrome, { parent: chassisGroup, embed: 0.015 * S });
    makeStrutBetween('wc_xbrace_b', [L.frameHalfW, L.lowerRailY, xBraceZ + 0.014 * S], [-L.frameHalfW, L.railY - 0.015 * S, xBraceZ + 0.014 * S], 0.011 * S, matChrome, { parent: chassisGroup, embed: 0.015 * S });
    const xPinGeo = makeLatheProfile([[0, -0.028 * S], [0.018 * S, -0.028 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]], 10);
    const xPin = makeMesh('wc_xbrace_pivot_pin', xPinGeo, matDark);
    xPin.rotation.x = Math.PI * 0.5;
    xPin.position.set(0, (L.lowerRailY + L.railY) * 0.5 - 0.008 * S, xBraceZ);
    chassisGroup.add(xPin);
    xPinGeo.dispose();

    // Rear lower stabilizer bar + localized night safety LED strip
    makeStrutBetween('wc_rear_crossbar', [-L.frameHalfW, L.lowerRailY + 0.05 * S, L.rearPostZ], [L.frameHalfW, L.lowerRailY + 0.05 * S, L.rearPostZ], 0.011 * S, matFrame, { parent: chassisGroup, embed: 0.015 * S });
    const safetyStrip = makeMesh('wc_rear_safety_led', makeRoundedBox(L.seatW * 0.42, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlow, false);
    safetyStrip.position.set(0, L.lowerRailY + 0.05 * S, L.rearPostZ - 0.014 * S);
    chassisGroup.add(safetyStrip);

    // 3. Padded Medical Seat Cushion, Under-Sling & Lap Safety Belt
    const seatCushion = markNamedPart(makeMesh('wc_seat_cushion', makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.022 * S, 3, 2.2), matCloth));
    seatCushion.position.set(0, L.seatY - L.seatThick * 0.5, 0.005 * S);
    const seatBolster = makeMesh('wc_seat_front_bolster', makeRoundedBox(L.seatW - 0.012 * S, L.seatThick * 0.84, 0.068 * S, 0.020 * S, 2, 2.2), matCloth);
    seatBolster.position.set(0, L.seatY - L.seatThick * 0.52, L.seatD * 0.5 - 0.010 * S);
    chassisGroup.add(seatCushion, seatBolster);

    const beltStrap = makeMesh('wc_safety_belt_strap', makeRoundedBox(L.seatW + 0.024 * S, 0.012 * S, 0.044 * S, 0.005 * S, 1, 2.4), matDark);
    beltStrap.position.set(0, L.seatY + 0.004 * S, -0.095 * S);
    const beltBuckle = makeMesh('wc_safety_belt_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.020 * S, 0.054 * S, 0.006 * S, 2, L.smooth)), matChrome);
    beltBuckle.position.set(0, L.seatY + 0.009 * S, -0.095 * S);
    chassisGroup.add(beltStrap, beltBuckle);

    // 4. Articulated Rear Transport Wheels & Front Casters (Zero-Slip Centered on Pivots)
    const rearTireGeo = makeLatheProfile([
        [0, -L.rearTireW * 0.34], [L.rRearWheel * 0.78, -L.rearTireW * 0.34],
        [L.rRearWheel * 0.82, -L.rearTireW * 0.50], [L.rRearWheel * 0.96, -L.rearTireW * 0.44],
        [L.rRearWheel, -L.rearTireW * 0.18], [L.rRearWheel, L.rearTireW * 0.18],
        [L.rRearWheel * 0.96, L.rearTireW * 0.44], [L.rRearWheel * 0.82, L.rearTireW * 0.50],
        [L.rRearWheel * 0.78, L.rearTireW * 0.34], [0, L.rearTireW * 0.34]
    ], 18);
    const rearRimGeo = makeLatheProfile([
        [0, -L.rearTireW * 0.40], [L.rRearWheel * 0.79, -L.rearTireW * 0.40],
        [L.rRearWheel * 0.79, L.rearTireW * 0.40], [0, L.rearTireW * 0.40]
    ], 16);
    const rearHubGeo = makeLatheProfile([
        [0, -0.032 * S], [0.032 * S, -0.032 * S], [0.034 * S, 0.032 * S], [0, 0.032 * S]
    ], 12);

    const frontTireGeo = makeLatheProfile([
        [0, -L.frontTireW * 0.34], [L.rFrontWheel * 0.72, -L.frontTireW * 0.34],
        [L.rFrontWheel * 0.82, -L.frontTireW * 0.50], [L.rFrontWheel, -L.frontTireW * 0.22],
        [L.rFrontWheel, L.frontTireW * 0.22], [L.rFrontWheel * 0.82, L.frontTireW * 0.50],
        [L.rFrontWheel * 0.72, L.frontTireW * 0.34], [0, L.frontTireW * 0.34]
    ], 14);
    const frontHubGeo = makeLatheProfile([
        [0, -0.022 * S], [0.028 * S, -0.022 * S], [0.028 * S, 0.022 * S], [0, 0.022 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        // Rear transport wheel + axle shaft
        makeStrutBetween(`wc_rear_axle_${tag}`, [sgn * L.frameHalfW, L.rRearWheel, L.rearAxleZ], [sgn * L.wheelRearX, L.rRearWheel, L.rearAxleZ], 0.013 * S, matChrome, { parent: chassisGroup, embed: 0.015 * S });
        const rearWheelPivot = markNamedPart(mountPivotAtLocal(`wheel_r${tag}_pivot`, animGroup, [sgn * L.wheelRearX, L.rRearWheel, L.rearAxleZ], {
            role: 'wheel_roll', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const rearTire = makeMesh(`wc_rear_tire_${tag}`, rearTireGeo, matRubber);
        rearTire.rotation.z = Math.PI * 0.5;
        const rearRim = makeMesh(`wc_rear_rim_${tag}`, rearRimGeo, matDark);
        rearRim.rotation.z = Math.PI * 0.5;
        const rearHub = makeMesh(`wc_rear_hub_${tag}`, rearHubGeo, matChrome);
        rearHub.rotation.z = Math.PI * 0.5;
        rearWheelPivot.add(rearTire, rearRim, rearHub);

        for (let k = 0; k < 6; k++) {
            const ang = (k / 6) * Math.PI * 2;
            const spoke = makeMesh(`wc_rear_spoke_${tag}_${k}`, makeRoundedBox(L.rearTireW * 0.88, L.rRearWheel * 0.76, 0.014 * S, 0.004 * S, 1, 2.5), matChrome);
            spoke.position.set(0, Math.sin(ang) * L.rRearWheel * 0.38, Math.cos(ang) * L.rRearWheel * 0.38);
            spoke.rotation.x = Math.PI * 0.5 - ang;
            rearWheelPivot.add(spoke);
        }

        // Front caster wheel + dual-prong fork
        const fx = sgn * L.wheelFrontX;
        const forkTopY = L.rFrontWheel * 2 + 0.025 * S;
        for (const fSide of [-1, 1]) {
            makeStrutBetween(`wc_caster_fork_${tag}_${fSide > 0 ? 'a' : 'b'}`, [fx + fSide * 0.026 * S, L.rFrontWheel, L.frontAxleZ], [fx + fSide * 0.016 * S, forkTopY, L.frontAxleZ], 0.0075 * S, matChrome, { parent: chassisGroup, embed: 0.010 * S });
        }
        const frontWheelPivot = markNamedPart(mountPivotAtLocal(`wheel_f${tag}_pivot`, animGroup, [fx, L.rFrontWheel, L.frontAxleZ], {
            role: 'wheel_roll', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const frontTire = makeMesh(`wc_front_tire_${tag}`, frontTireGeo, matRubber);
        frontTire.rotation.z = Math.PI * 0.5;
        const frontHub = makeMesh(`wc_front_hub_${tag}`, frontHubGeo, matChrome);
        frontHub.rotation.z = Math.PI * 0.5;
        frontWheelPivot.add(frontTire, frontHub);
    }
    rearTireGeo.dispose(); rearRimGeo.dispose(); rearHubGeo.dispose();
    frontTireGeo.dispose(); frontHubGeo.dispose();

    // 5. Articulated Flip-Up Footrests (Left & Right)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.frameHalfW;
        const footPivot = markNamedPart(mountPivotAtLocal(`footrest_${tag}_pivot`, animGroup, [fx, L.footY, L.footZ], {
            role: 'footrest_hinge', kind: 'rigid_pivot', axes: ['z'],
            limitsDeg: sgn > 0 ? { z: [-80, 0] } : { z: [0, 80] }, defaultOpenRatio: foldAmount
        }));
        const footOff = makeOffsetGroup(footPivot, `footrest_${tag}_offset`, { rot: [0, 0, -sgn * foldAmount * 1.32] });
        const plateW = L.seatW * 0.40;
        const footPlate = markNamedPart(makeMesh(`wc_footplate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(plateW, 0.020 * S, 0.145 * S, 0.006 * S, 2, L.smooth)), matDark));
        footPlate.position.set(-sgn * (plateW * 0.5 + 0.006 * S), 0, 0.025 * S);
        const treadPad = makeMesh(`wc_footplate_tread_${tag}`, makeRoundedBox(plateW - 0.024 * S, 0.008 * S, 0.115 * S, 0.003 * S, 1, 2.5), matRubber);
        treadPad.position.set(-sgn * (plateW * 0.5 + 0.006 * S), 0.012 * S, 0.025 * S);
        const heelLoop = makeMesh(`wc_heel_loop_${tag}`, makeRoundedBox(plateW * 0.85, 0.048 * S, 0.012 * S, 0.004 * S, 1, 2.5), matCloth);
        heelLoop.position.set(-sgn * (plateW * 0.5 + 0.006 * S), 0.028 * S, -0.044 * S);
        footOff.add(footPlate, treadPad, heelLoop);
    }

    // 6. Folding Backrest Assembly (backrest_fold_pivot + attendant brake lever_pivot)
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_fold_pivot', animGroup, [0, L.backHingeY, L.rearPostZ], {
        role: 'backrest_fold', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [0, 72] }, defaultOpenRatio: foldAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_fold_offset', { rot: [foldAmount * 1.18, 0, 0] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.frameHalfW;
        const caneGeo = makeTaperedTube([
            [fx, -0.010 * S, 0],
            [fx, L.backTopH * 0.65, -0.018 * S],
            [fx, L.backTopH, -0.055 * S],
            [fx, L.backTopH + 0.012 * S, -0.175 * S]
        ], [L.rTube, L.rTube, L.rTube, L.rTube * 0.92], 14, 8);
        const cane = makeMesh(`wc_back_cane_${tag}`, caneGeo, matFrame);
        const gripGeo = makeTaperedTube([
            [fx, L.backTopH + 0.008 * S, -0.105 * S],
            [fx, L.backTopH + 0.014 * S, -0.215 * S]
        ], [0.019 * S, 0.021 * S], 8, 10);
        const grip = markNamedPart(makeMesh(`wc_push_grip_${tag}`, gripGeo, matRubber));
        backrestOff.add(cane, grip);
        caneGeo.dispose(); gripGeo.dispose();
    }

    // Companion hand-brake release lever (satisfies hinge_mechanism lever_pivot contract)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', backrestOff, [-L.frameHalfW, L.backTopH - 0.016 * S, -0.125 * S], {
        role: 'brake_lever', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-35, 0] }
    }));
    const leverArm = makeMesh('wc_attendant_brake_lever', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.020 * S, 0.088 * S, 0.006 * S, 1, L.smooth)), matChrome);
    leverArm.position.set(0, -0.018 * S, -0.038 * S);
    leverPivot.add(leverArm);

    // Upholstered Backrest Pad + Rear ID Badge Decal
    const backPad = markNamedPart(makeMesh('wc_backrest_pad', makeRoundedBox(L.seatW, L.backTopH * 0.78, 0.044 * S, 0.020 * S, 3, 2.2), matCloth));
    backPad.position.set(0, L.backTopH * 0.50, -0.012 * S);
    backrestOff.add(backPad);

    const badgePlate = makeMesh('wc_rear_badge_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.082 * S, 0.012 * S, 0.004 * S, 1, L.smooth)), matDark);
    badgePlate.position.set(0, L.backTopH * 0.72, -0.036 * S);
    backrestOff.add(badgePlate);
    mountSurfaceDecal('wc_rear_badge_decal', badgePlate, badgeDecalMat, [0.142 * S, 0.068 * S], { face: '-z', surfaceOffset: 0.0045 });

    // 7. Structure Knob: Rear Medical Chart Pocket + Side-Mounted IV Pole & Drip Bag (Hero Asymmetry)
    if (hasIvPoleAndBag) {
        const rearPocket = markNamedPart(makeMesh('wc_rear_chart_pocket', makeRecessedPanel(L.seatW * 0.74, 0.165 * S, 0.046 * S, 0.016 * S, 0.034 * S, 0.006 * S, { upAxis: '+y' }), matDark));
        rearPocket.position.set(0, L.backTopH * 0.30, -0.046 * S);
        const chartFolder = makeMesh('wc_medical_chart', makeRoundedBox(L.seatW * 0.52, 0.145 * S, 0.012 * S, 0.004 * S, 1, 2.5), matFrame);
        chartFolder.position.set(-0.02 * S, L.backTopH * 0.36, -0.046 * S);
        chartFolder.rotation.z = 0.06;
        backrestOff.add(rearPocket, chartFolder);

        // Clamp-on Telescoping IV Pole on Left (+X) Rear Frame Post
        const poleX = L.frameHalfW + 0.042 * S;
        const poleZ = L.rearPostZ - 0.018 * S;
        const clampCollar = makeMesh('wc_iv_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.044 * S, 0.008 * S, 2, L.smooth)), matDark);
        clampCollar.position.set(L.frameHalfW + 0.020 * S, L.railY - 0.02 * S, poleZ);
        const clampKnob = makeMesh('wc_iv_clamp_knob', makeRoundedBox(0.024 * S, 0.028 * S, 0.028 * S, 0.008 * S, 1, 2.4), matChrome);
        clampKnob.position.set(poleX + 0.022 * S, L.railY - 0.02 * S, poleZ);
        chassisGroup.add(clampCollar, clampKnob);

        const poleTopY = 1.32 * S;
        makeStrutBetween('wc_iv_pole_lower', [poleX, L.lowerRailY + 0.04 * S, poleZ], [poleX, 0.88 * S, poleZ], L.rPole, matChrome, { parent: chassisGroup, embed: 0.012 * S });
        makeStrutBetween('wc_iv_pole_upper', [poleX, 0.86 * S, poleZ], [poleX, poleTopY, poleZ], L.rPole * 0.78, matChrome, { parent: chassisGroup, embed: 0.012 * S });

        const ivRing = makeMesh('wc_iv_status_ring', makeRoundedBox(0.034 * S, 0.024 * S, 0.034 * S, 0.010 * S, 2, 2.5), matGlow, false);
        ivRing.position.set(poleX, 0.875 * S, poleZ);
        chassisGroup.add(ivRing);

        const hookGeo = makeTaperedTube([
            [poleX, poleTopY - 0.01 * S, poleZ],
            [poleX + 0.045 * S, poleTopY + 0.025 * S, poleZ],
            [poleX + 0.075 * S, poleTopY - 0.012 * S, poleZ]
        ], 0.0055 * S, 10, 6);
        const ivHook = makeMesh('wc_iv_hook', hookGeo, matChrome);
        chassisGroup.add(ivHook);
        hookGeo.dispose();

        const bagOuter = markNamedPart(makeMesh('wc_iv_bag_shell', makeRoundedBox(0.068 * S, 0.145 * S, 0.034 * S, 0.014 * S, 2, 2.2), matGlass, false));
        bagOuter.position.set(poleX + 0.072 * S, poleTopY - 0.095 * S, poleZ);
        const bagFluid = makeMesh('wc_iv_bag_fluid', makeRoundedBox(0.054 * S, 0.105 * S, 0.022 * S, 0.010 * S, 2, 2.2), matFluid);
        bagFluid.position.set(poleX + 0.072 * S, poleTopY - 0.108 * S, poleZ);
        chassisGroup.add(bagOuter, bagFluid);
    }

    // 8. Standard Ergonomic Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.seatY + 0.01 * S, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', backrestOff, [0, L.backTopH * 0.34, -0.05 * S], [0, Math.PI, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(chassisGroup, { name: 'col_wheelchair_chassis', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_wheelchair_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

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