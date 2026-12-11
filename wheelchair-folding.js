// Asset: wheelchair_folding | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (hinge_mechanism) | Folding Clinical Wheelchair with X-Brace, Flip-Up Footrests & IV Kit
// Features: 5-tier PBR ladder, 512px rear clinical placard, articulated footrests/brakes/wheels, comfort pouch & asymmetric IV pole

export const meta = {
    id: 'wheelchair_folding',
    name: 'Folding Wheelchair',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_mobility', 'folding_frame', 'flip_up_footrest', 'rolling_wheels'],
    sceneTags: ['wheelchair', 'hospital', 'clinic', 'medical', 'folding', 'seating', 'mobility', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_navy', options: ['clinical_navy', 'rehab_teal', 'titanium_sport'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.46, min: 0.40, max: 0.54, step: 0.02 },
        accessoryKit: { type: 'select', group: 'structure', default: 'comfort_pouch', options: ['standard', 'comfort_pouch', 'clinic_iv'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Clinical Folding Wheelchair', values: { colorway: 'clinical_navy', accentColor: '', seatWidth: 0.46, accessoryKit: 'comfort_pouch', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Transport Chair', values: { colorway: 'rehab_teal', accentColor: '', seatWidth: 0.40, accessoryKit: 'standard', openAmount: 0.0, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Bariatric Clinic IV Chair', values: { colorway: 'clinical_navy', accentColor: '', seatWidth: 0.54, accessoryKit: 'clinic_iv', openAmount: 0.0, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Ward Transport', values: { colorway: 'rehab_teal', accentColor: '#00E5FF', seatWidth: 0.48, accessoryKit: 'clinic_iv', openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sport Footrests Raised', values: { colorway: 'titanium_sport', accentColor: '#FF9E2C', seatWidth: 0.44, accessoryKit: 'standard', openAmount: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hospital_iv_stand', 'clinic_exam_bed', 'medical_crash_cart', 'hospital_privacy_screen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_navy', 'rehab_teal', 'titanium_sport'], 'clinical_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.40, 0.54, 0.46);
    const accessoryKit = pick(options.accessoryKit, ['standard', 'comfort_pouch', 'clinic_iv'], 'comfort_pouch');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, accessoryKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_navy: {
            frame: '#C2CDD8', chrome: '#DCE4EC', sling: '#2A4365', cushion: '#385882',
            guard: '#2D3540', rubber: '#262A30', accent: '#E04F5F', glow: '#FF5E6C', fluid: '#9EE6FF'
        },
        rehab_teal: {
            frame: '#D6DEE6', chrome: '#E2E9F0', sling: '#266B6E', cushion: '#33878A',
            guard: '#323C46', rubber: '#282C32', accent: '#F29F3D', glow: '#00E5FF', fluid: '#A6F0FF'
        },
        titanium_sport: {
            frame: '#434C58', chrome: '#C8D2DC', sling: '#2E343D', cushion: '#B83948',
            guard: '#242830', rubber: '#22252A', accent: '#E85342', glow: '#FF9E2C', fluid: '#9EE6FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_navy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasComfort = accessoryKit === 'comfort_pouch' || accessoryKit === 'clinic_iv';
    const hasIvPole = accessoryKit === 'clinic_iv';

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.43 * S,
        seatY: 0.47 * S,
        halfFrameW: (seatWidth * 0.5 + 0.022) * S,
        rTube: 0.013 * S,
        rRearWheel: 0.29 * S,
        rearAxleY: 0.29 * S,
        rearAxleZ: -0.13 * S,
        rearWheelX: (seatWidth * 0.5 + 0.072) * S,
        rHandrim: 0.245 * S,
        rFrontCaster: 0.092 * S,
        frontAxleY: 0.092 * S,
        frontStemZ: 0.25 * S,
        lowerRailY: 0.18 * S,
        backPostZ: -0.215 * S,
        backTopY: 0.91 * S,
        handleTipZ: -0.35 * S,
        armY: 0.68 * S,
        footY: 0.135 * S,
        footZ: 0.375 * S,
        footW: (seatWidth * 0.44) * S,
        footD: 0.165 * S,
        cushionH: 0.048 * S,
        smooth: roleProfile.smoothness || 2.45,
        hasComfort,
        hasIvPole
    });

    const matFrame = makeMat('mat_wc_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_wc_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matSling = makeMat('mat_wc_sling', 'cloth_accent', {
        color: pal.sling, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCushion = makeMat('mat_wc_cushion', 'secondary_trim', {
        color: pal.cushion, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matGuard = makeMat('mat_wc_guard', 'primary_surface', {
        color: pal.guard, roughness: 0.44, metalness: 0.06
    });
    const matRubber = makeMat('mat_wc_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matRubberGrip = makeMat('mat_wc_rubber_grip', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matAccent = makeMat('mat_wc_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.36, metalness: 0.08
    });
    const matGlow = makeMat('mat_wc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlass = makeMat('mat_wc_iv_bag', 'glass_clear', {
        color: '#E6F7FF', roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide
    });
    const matFluid = makeMat('mat_wc_iv_fluid', 'secondary_trim', {
        color: pal.fluid, roughness: 0.16, metalness: 0.05
    });

    const matPlacardDecal = makeCanvasDecal('mat_wc_placard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F4F7FA';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E3A5F';
        ctx.fillRect(0, 0, w, h * 0.30);
        ctx.fillStyle = '#E04F5F';
        ctx.fillRect(w * 0.05, h * 0.07, h * 0.16, h * 0.16);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(w * 0.05 + h * 0.06, h * 0.095, h * 0.04, h * 0.11);
        ctx.fillRect(w * 0.05 + h * 0.025, h * 0.13, h * 0.11, h * 0.04);
        ctx.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLINIC MOBILITY · WC-04', w * 0.16, h * 0.15, w * 0.80);
        ctx.fillStyle = '#2B3642';
        ctx.font = `bold ${Math.round(h * 0.12)}px monospace`;
        ctx.fillText('MAX LOAD 135 KG · LOCK BRAKES', w * 0.06, h * 0.50, w * 0.88);
        ctx.fillStyle = '#5B6A7A';
        ctx.font = `${Math.round(h * 0.10)}px monospace`;
        ctx.fillText('WARD B · FOLDING CHASSIS', w * 0.06, h * 0.72, w * 0.65);
        for (let i = 0; i < 16; i++) {
            const bw = (i % 3 === 0 ? 6 : 3);
            ctx.fillStyle = '#1E242B';
            ctx.fillRect(w * 0.73 + i * 7, h * 0.62, bw, h * 0.24);
        }
        ctx.strokeStyle = '#9FB0C2';
        ctx.lineWidth = 6;
        ctx.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_navy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wc_frame) matByName.mat_wc_frame.color.set(p.frame);
        if (matByName.mat_wc_chrome) matByName.mat_wc_chrome.color.set(p.chrome);
        if (matByName.mat_wc_sling) matByName.mat_wc_sling.color.set(p.sling);
        if (matByName.mat_wc_cushion) matByName.mat_wc_cushion.color.set(p.cushion);
        if (matByName.mat_wc_guard) matByName.mat_wc_guard.color.set(p.guard);
        if (matByName.mat_wc_accent) matByName.mat_wc_accent.color.set(p.accent);
        if (matByName.mat_wc_glow) {
            matByName.mat_wc_glow.color.set(g);
            setDayEmissive(matByName.mat_wc_glow, g, 0.18);
            setNightEmissive(matByName.mat_wc_glow, g, 1.55);
        }
    });

    const chassisGroup = makeGroup('wheelchair_chassis');
    animGroup.add(chassisGroup);

    // 1. Tubular Side Frames, Push Handles, Armrests & Side Guards
    const gripGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0.004 * S], [0.019 * S, 0.022 * S],
        [0.017 * S, 0.065 * S], [0.020 * S, 0.112 * S], [0.016 * S, 0.125 * S], [0, 0.125 * S]
    ], 12);
    const antiTipWheelGeo = makeLatheProfile([
        [0, -0.010 * S], [0.026 * S, -0.010 * S], [0.030 * S, -0.006 * S],
        [0.030 * S, 0.006 * S], [0.026 * S, 0.010 * S], [0, 0.010 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.halfFrameW;

        makeStrutBetween(`wc_rail_lower_${tag}`, [fx, L.lowerRailY, L.backPostZ], [fx, L.lowerRailY, L.frontStemZ], L.rTube, matFrame, { parent: chassisGroup, embed: 0.014 * S });
        makeStrutBetween(`wc_rail_seat_${tag}`, [fx, L.seatY - 0.018 * S, L.backPostZ], [fx, L.seatY - 0.018 * S, L.frontStemZ], L.rTube, matFrame, { parent: chassisGroup, embed: 0.014 * S });
        makeStrutBetween(`wc_post_front_${tag}`, [fx, L.lowerRailY - 0.02 * S, L.frontStemZ], [fx, L.seatY - 0.018 * S, L.frontStemZ], L.rTube * 1.05, matFrame, { parent: chassisGroup, embed: 0.014 * S });
        makeStrutBetween(`wc_post_rear_${tag}`, [fx, L.lowerRailY, L.backPostZ], [fx, L.backTopY, L.backPostZ - 0.035 * S], L.rTube * 1.05, matFrame, { parent: chassisGroup, embed: 0.014 * S });
        makeStrutBetween(`wc_diag_brace_${tag}`, [fx, L.lowerRailY + 0.01 * S, L.rearAxleZ], [fx, L.seatY - 0.02 * S, 0.08 * S], L.rTube * 0.85, matFrame, { parent: chassisGroup, embed: 0.014 * S });

        const handleTube = makeMesh(`wc_push_handle_tube_${tag}`, makeTaperedTube([
            [fx, L.backTopY - 0.01 * S, L.backPostZ - 0.035 * S],
            [fx, L.backTopY + 0.02 * S, L.backPostZ - 0.065 * S],
            [fx, L.backTopY + 0.018 * S, L.handleTipZ + 0.04 * S]
        ], L.rTube * 0.96, 10, 8), matChrome);
        const gripMesh = markNamedPart(makeMesh(`wc_push_grip_${tag}`, gripGeo, matRubberGrip));
        gripMesh.rotation.x = -Math.PI * 0.5;
        gripMesh.position.set(fx, L.backTopY + 0.018 * S, L.handleTipZ + 0.095 * S);
        chassisGroup.add(handleTube, gripMesh);

        // Armrest tubular arch + padded top + side clothing guard
        const armTube = makeMesh(`wc_armrest_tube_${tag}`, makeTaperedTube([
            [fx, L.seatY - 0.018 * S, L.backPostZ + 0.01 * S],
            [fx, L.armY, L.backPostZ + 0.015 * S],
            [fx, L.armY, 0.14 * S],
            [fx, L.seatY - 0.018 * S, 0.17 * S]
        ], L.rTube * 0.88, 16, 8), matChrome);
        const armPad = markNamedPart(makeMesh(`wc_armrest_pad_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.33 * S, 0.012 * S, 2, 2.3)), matCushion));
        armPad.position.set(fx, L.armY + 0.018 * S, -0.025 * S);
        const sideGuard = makeMesh(`wc_side_guard_${tag}`, makeRoundedBox(0.012 * S, 0.155 * S, 0.34 * S, 0.004 * S, 1, 2.5), matGuard);
        sideGuard.position.set(fx + sgn * 0.008 * S, L.seatY + 0.085 * S, -0.025 * S);
        chassisGroup.add(armTube, armPad, sideGuard);

        // Axle gusset plate + embedded axle bridge to rear wheel
        const axlePlate = makeMesh(`wc_axle_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.075 * S, 0.085 * S, 0.006 * S, 1, 2.6)), matGuard);
        axlePlate.position.set(fx + sgn * 0.008 * S, L.rearAxleY, L.rearAxleZ);
        chassisGroup.add(axlePlate);
        makeStrutBetween(`wc_axle_shaft_${tag}`, [fx, L.rearAxleY, L.rearAxleZ], [sgn * L.rearWheelX, L.rearAxleY, L.rearAxleZ], 0.011 * S, matChrome, { parent: chassisGroup, embed: 0.02 * S });

        // Rear anti-tipper bar + roller wheel (detail for back_34)
        makeStrutBetween(`wc_antitip_arm_${tag}`, [fx, L.lowerRailY, L.backPostZ + 0.02 * S], [fx, 0.052 * S, L.backPostZ - 0.125 * S], 0.009 * S, matChrome, { parent: chassisGroup, embed: 0.014 * S });
        const antiTipWheel = makeMesh(`wc_antitip_wheel_${tag}`, antiTipWheelGeo, matRubber);
        antiTipWheel.rotation.z = Math.PI * 0.5;
        antiTipWheel.position.set(fx, 0.052 * S, L.backPostZ - 0.125 * S);
        chassisGroup.add(antiTipWheel);

        // Front footrest hanger tube descending from front down-tube
        const hangerTube = makeMesh(`wc_foot_hanger_${tag}`, makeTaperedTube([
            [fx, L.seatY - 0.03 * S, L.frontStemZ],
            [fx, L.seatY - 0.06 * S, L.frontStemZ + 0.065 * S],
            [fx, L.footY - 0.01 * S, L.footZ]
        ], L.rTube * 0.88, 12, 8), matFrame);
        chassisGroup.add(hangerTube);
    }
    gripGeo.dispose();
    antiTipWheelGeo.dispose();

    // 2. Iconic Folding X-Brace Scissor Mechanism beneath the seat
    const xPinZ = [0.10 * S, -0.07 * S];
    for (const [idx, bz] of xPinZ.entries()) {
        makeStrutBetween(`wc_xbrace_a_${idx}`, [-L.halfFrameW, L.lowerRailY + 0.008 * S, bz - 0.010 * S], [L.halfFrameW, L.seatY - 0.022 * S, bz - 0.010 * S], 0.011 * S, matChrome, { parent: chassisGroup, embed: 0.014 * S });
        makeStrutBetween(`wc_xbrace_b_${idx}`, [L.halfFrameW, L.lowerRailY + 0.008 * S, bz + 0.010 * S], [-L.halfFrameW, L.seatY - 0.022 * S, bz + 0.010 * S], 0.011 * S, matChrome, { parent: chassisGroup, embed: 0.014 * S });
        const pivotBolt = makeMesh(`wc_xbrace_pin_${idx}`, makeRoundedBox(0.032 * S, 0.032 * S, 0.042 * S, 0.008 * S, 1, 2.5), matGuard);
        pivotBolt.position.set(0, (L.lowerRailY + L.seatY - 0.014 * S) * 0.5, bz);
        chassisGroup.add(pivotBolt);
    }
    makeStrutBetween('wc_xbrace_spine', [0, (L.lowerRailY + L.seatY - 0.014 * S) * 0.5, xPinZ[1]], [0, (L.lowerRailY + L.seatY - 0.014 * S) * 0.5, xPinZ[0]], 0.010 * S, matFrame, { parent: chassisGroup, embed: 0.014 * S });

    // 3. Seat Sling, Contoured Backrest, Rear Tension Straps & Clinical Placard
    const seatSling = markNamedPart(makeMesh('wc_seat_sling', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.012 * S, 0.024 * S, L.seatD, 0.010 * S, 2, 2.3)), matSling));
    seatSling.position.set(0, L.seatY, 0.015 * S);
    chassisGroup.add(seatSling);

    const backH = (L.backTopY - L.seatY) - 0.045 * S;
    const backMidY = L.seatY + 0.045 * S + backH * 0.5;
    const backSling = markNamedPart(makeMesh('wc_backrest_sling', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.012 * S, backH, 0.032 * S, 0.012 * S, 2, 2.3)), matSling));
    backSling.position.set(0, backMidY, L.backPostZ - 0.016 * S);
    backSling.rotation.x = -0.085;
    chassisGroup.add(backSling);

    // Rear tension straps & localized night safety LED bar on backrest (-Z face)
    for (const [sIdx, sy] of [L.seatY + 0.14 * S, L.seatY + 0.28 * S].entries()) {
        const strap = makeMesh(`wc_rear_strap_${sIdx}`, makeRoundedBox(L.seatW * 0.88, 0.030 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGuard);
        strap.position.set(0, sy, L.backPostZ - 0.032 * S - (sy - backMidY) * 0.085);
        strap.rotation.x = -0.085;
        chassisGroup.add(strap);
    }

    const placardPlate = makeMesh('wc_rear_placard_plate', makeRoundedBox(0.22 * S, 0.105 * S, 0.012 * S, 0.004 * S, 1, 2.6), matFrame);
    placardPlate.position.set(0, L.backTopY - 0.105 * S, L.backPostZ - 0.046 * S);
    placardPlate.rotation.x = -0.085;
    chassisGroup.add(placardPlate);
    mountSurfaceDecal('wc_rear_placard_decal', placardPlate, matPlacardDecal, [0.205 * S, 0.092 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: false });

    const safetyBar = makeMesh('wc_rear_safety_led', makeRoundedBox(L.seatW * 0.52, 0.016 * S, 0.012 * S, 0.005 * S, 1, 2.5), matGlow, false);
    safetyBar.position.set(0, L.backTopY - 0.036 * S, L.backPostZ - 0.048 * S);
    safetyBar.rotation.x = -0.085;
    chassisGroup.add(safetyBar);

    // 4. Optional Comfort Cushion, Lumbar Pad, Rear Chart Pouch & Asymmetric IV Pole
    if (L.hasComfort) {
        const cushion = markNamedPart(makeMesh('wc_gel_cushion', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW - 0.018 * S, L.cushionH, L.seatD - 0.02 * S, 0.018 * S, 3, 2.2)), matCushion));
        cushion.position.set(0, L.seatY + 0.010 * S + L.cushionH * 0.5, 0.02 * S);
        const lumbarPad = makeMesh('wc_lumbar_bolster', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW - 0.04 * S, 0.125 * S, 0.046 * S, 0.018 * S, 2, 2.2)), matCushion);
        lumbarPad.position.set(0, L.seatY + 0.115 * S, L.backPostZ + 0.018 * S);
        lumbarPad.rotation.x = -0.085;
        chassisGroup.add(cushion, lumbarPad);

        const rearPouch = markNamedPart(makeMesh('wc_rear_chart_pouch', makeRecessedPanel(L.seatW * 0.72, 0.195 * S, 0.044 * S, 0.016 * S, 0.032 * S, 0.006 * S, { upAxis: '+y' }), matCushion));
        rearPouch.position.set(0, L.seatY + 0.175 * S, L.backPostZ - 0.056 * S);
        rearPouch.rotation.x = -0.085;
        const chartBoard = makeMesh('wc_chart_clipboard', makeRoundedBox(0.16 * S, 0.21 * S, 0.010 * S, 0.003 * S, 1, 2.6), matAccent);
        chartBoard.position.set(0.03 * S, L.seatY + 0.205 * S, L.backPostZ - 0.058 * S);
        chartBoard.rotation.set(-0.085, 0, -0.06);
        chassisGroup.add(rearPouch, chartBoard);
    }

    if (L.hasIvPole) {
        const ivX = -L.halfFrameW - 0.018 * S;
        const ivZ = L.backPostZ - 0.042 * S;
        const ivClampLow = makeMesh('wc_iv_clamp_low', makeRoundedBox(0.046 * S, 0.042 * S, 0.048 * S, 0.008 * S, 1, 2.5), matGuard);
        ivClampLow.position.set(-L.halfFrameW - 0.006 * S, 0.36 * S, L.backPostZ - 0.020 * S);
        const ivClampHigh = makeMesh('wc_iv_clamp_high', makeRoundedBox(0.046 * S, 0.042 * S, 0.048 * S, 0.008 * S, 1, 2.5), matGuard);
        ivClampHigh.position.set(-L.halfFrameW - 0.006 * S, 0.74 * S, L.backPostZ - 0.032 * S);
        chassisGroup.add(ivClampLow, ivClampHigh);

        makeStrutBetween('wc_iv_pole_lower', [ivX, 0.34 * S, ivZ], [ivX, 1.02 * S, ivZ], 0.011 * S, matChrome, { parent: chassisGroup, embed: 0.010 * S });
        makeStrutBetween('wc_iv_pole_upper', [ivX, 1.00 * S, ivZ], [ivX, 1.46 * S, ivZ], 0.008 * S, matChrome, { parent: chassisGroup, embed: 0.010 * S });
        const ivCollar = makeMesh('wc_iv_collar', makeRoundedBox(0.032 * S, 0.044 * S, 0.032 * S, 0.008 * S, 1, 2.5), matAccent);
        ivCollar.position.set(ivX, 1.01 * S, ivZ);
        chassisGroup.add(ivCollar);

        for (const hsgn of [-1, 1]) {
            const hookMesh = makeMesh(`wc_iv_hook_${hsgn > 0 ? 'l' : 'r'}`, makeTaperedTube([
                [ivX, 1.45 * S, ivZ],
                [ivX + hsgn * 0.055 * S, 1.47 * S, ivZ],
                [ivX + hsgn * 0.072 * S, 1.43 * S, ivZ],
                [ivX + hsgn * 0.055 * S, 1.40 * S, ivZ]
            ], 0.005 * S, 10, 6), matChrome);
            chassisGroup.add(hookMesh);
        }

        const bagX = ivX - 0.062 * S;
        const ivBagShell = markNamedPart(makeMesh('wc_iv_saline_bag', makeRoundedBox(0.072 * S, 0.145 * S, 0.034 * S, 0.012 * S, 2, 2.2), matGlass, false));
        ivBagShell.position.set(bagX, 1.31 * S, ivZ);
        const ivBagFluid = makeMesh('wc_iv_saline_fluid', makeRoundedBox(0.058 * S, 0.095 * S, 0.022 * S, 0.008 * S, 1, 2.4), matFluid);
        ivBagFluid.position.set(bagX, 1.29 * S, ivZ);
        const ivDripLine = makeMesh('wc_iv_drip_tube', makeTaperedTube([
            [bagX, 1.24 * S, ivZ],
            [bagX + 0.015 * S, 1.04 * S, ivZ + 0.015 * S],
            [ivX + 0.010 * S, 0.88 * S, ivZ + 0.012 * S]
        ], 0.0035 * S, 10, 6), matFluid);
        chassisGroup.add(ivBagShell, ivBagFluid, ivDripLine);
    }

    // 5. Articulated Flip-Up Footrests (Primary hinge_mechanism joints)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fpPivot = markNamedPart(mountPivotAtLocal(`footrest_${tag}_pivot`, chassisGroup, [sgn * L.halfFrameW, L.footY, L.footZ], {
            role: 'footrest_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: sgn > 0 ? [-85, 0] : [0, 85] }, defaultOpenRatio: openAmount
        }));
        const fpOff = makeOffsetGroup(fpPivot, `footrest_${tag}_offset`, { rot: [0, 0, -sgn * openAmount * 1.42] });

        const fpPlate = markNamedPart(makeMesh(`wc_footplate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.footW, 0.018 * S, L.footD, 0.006 * S, 2, 2.4)), matGuard));
        fpPlate.position.set(-sgn * (L.footW * 0.5 + 0.006 * S), 0, 0);
        const fpGrip = makeMesh(`wc_footplate_grip_${tag}`, makeRoundedBox(L.footW * 0.84, 0.006 * S, L.footD * 0.80, 0.002 * S, 1, 2.6), matRubberGrip);
        fpGrip.position.set(-sgn * (L.footW * 0.5 + 0.006 * S), 0.011 * S, 0);
        const fpHeelLoop = makeMesh(`wc_heel_loop_${tag}`, makeRoundedBox(L.footW * 0.88, 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.6), matSling);
        fpHeelLoop.position.set(-sgn * (L.footW * 0.5 + 0.006 * S), 0.024 * S, -L.footD * 0.44);
        fpOff.add(fpPlate, fpGrip, fpHeelLoop);
    }

    // 6. Articulated Wheel-Lock Toggle Brakes
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const brkPivot = markNamedPart(mountPivotAtLocal(`brake_${tag}_pivot`, chassisGroup, [sgn * (L.halfFrameW + 0.016 * S), L.seatY - 0.05 * S, L.rearAxleZ + L.rRearWheel - 0.02 * S], {
            role: 'parking_brake', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-28, 22] }, defaultOpenRatio: openAmount
        }));
        const brkOff = makeOffsetGroup(brkPivot, `brake_${tag}_offset`, { rot: [openAmount * 0.36 - 0.18, 0, 0] });
        const brkLever = makeMesh(`wc_brake_lever_${tag}`, makeRoundedBox(0.012 * S, 0.115 * S, 0.014 * S, 0.004 * S, 1, 2.5), matChrome);
        brkLever.position.set(0, 0.055 * S, 0);
        const brkKnob = makeMesh(`wc_brake_knob_${tag}`, makeRoundedBox(0.020 * S, 0.036 * S, 0.022 * S, 0.008 * S, 2, 2.3), matAccent);
        brkKnob.position.set(0, 0.115 * S, 0);
        brkOff.add(brkLever, brkKnob);
    }

    // 7. Rear 24-inch Drive Wheels with Chrome Handrims & Spokes (wheel_l_pivot / wheel_r_pivot)
    const tireGeo = makeLatheProfile([
        [L.rRearWheel - 0.030 * S, -0.016 * S],
        [L.rRearWheel - 0.004 * S, -0.019 * S],
        [L.rRearWheel, -0.011 * S],
        [L.rRearWheel, 0.011 * S],
        [L.rRearWheel - 0.004 * S, 0.019 * S],
        [L.rRearWheel - 0.030 * S, 0.016 * S],
        [L.rRearWheel - 0.030 * S, -0.016 * S]
    ], 24);
    const rimGeo = makeLatheProfile([
        [L.rRearWheel - 0.044 * S, -0.014 * S],
        [L.rRearWheel - 0.028 * S, -0.014 * S],
        [L.rRearWheel - 0.028 * S, 0.014 * S],
        [L.rRearWheel - 0.044 * S, 0.014 * S],
        [L.rRearWheel - 0.044 * S, -0.014 * S]
    ], 24);
    const hubGeo = makeLatheProfile([
        [0, -0.028 * S], [0.034 * S, -0.028 * S], [0.040 * S, -0.016 * S],
        [0.040 * S, 0.016 * S], [0.034 * S, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const handrimGeo = new THREE.TorusGeometry(L.rHandrim, 0.009 * S, 8, 24);
    const hubGlowGeo = new THREE.TorusGeometry(0.032 * S, 0.004 * S, 6, 16);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, chassisGroup, [sgn * L.rearWheelX, L.rearAxleY, L.rearAxleZ], {
            role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));

        const tire = markNamedPart(makeMesh(`wc_rear_tire_${tag}`, tireGeo, matRubber));
        tire.rotation.z = Math.PI * 0.5;
        const rim = makeMesh(`wc_rear_rim_${tag}`, rimGeo, matFrame);
        rim.rotation.z = Math.PI * 0.5;
        const hub = makeMesh(`wc_rear_hub_${tag}`, hubGeo, matChrome);
        hub.rotation.z = Math.PI * 0.5;

        const handrim = markNamedPart(makeMesh(`wc_handrim_${tag}`, handrimGeo, matChrome));
        handrim.rotation.y = Math.PI * 0.5;
        handrim.position.set(sgn * 0.026 * S, 0, 0);

        const hubGlow = makeMesh(`wc_hub_reflector_${tag}`, hubGlowGeo, matGlow, false);
        hubGlow.rotation.y = Math.PI * 0.5;
        hubGlow.position.set(sgn * 0.029 * S, 0, 0);

        wPivot.add(tire, rim, hub, handrim, hubGlow);

        const spokeCount = 8;
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const sy = Math.sin(ang) * (L.rRearWheel - 0.036 * S);
            const sz = Math.cos(ang) * (L.rRearWheel - 0.036 * S);
            makeStrutBetween(`wc_spoke_${tag}_${i}`, [0, 0, 0], [0, sy, sz], 0.0038 * S, matChrome, { parent: wPivot, embed: 0.008 * S, radialSeg: 5 });
            if (i % 2 === 0) {
                const ty = Math.sin(ang) * L.rHandrim;
                const tz = Math.cos(ang) * L.rHandrim;
                makeStrutBetween(`wc_handrim_tab_${tag}_${i}`, [0, ty, tz], [sgn * 0.026 * S, ty, tz], 0.0045 * S, matGuard, { parent: wPivot, embed: 0.006 * S, radialSeg: 5 });
            }
        }
    }
    tireGeo.dispose();
    rimGeo.dispose();
    hubGeo.dispose();
    handrimGeo.dispose();
    hubGlowGeo.dispose();

    // 8. Front Swivel Casters (caster_l_pivot / caster_r_pivot)
    const casterTireGeo = makeLatheProfile([
        [0, -0.015 * S], [L.rFrontCaster - 0.005 * S, -0.015 * S], [L.rFrontCaster, -0.009 * S],
        [L.rFrontCaster, 0.009 * S], [L.rFrontCaster - 0.005 * S, 0.015 * S], [0, 0.015 * S]
    ], 16);
    const casterHubGeo = makeLatheProfile([
        [0, -0.018 * S], [0.042 * S, -0.018 * S], [0.042 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stemHousing = makeMesh(`wc_caster_housing_${tag}`, makeRoundedBox(0.034 * S, 0.056 * S, 0.036 * S, 0.008 * S, 1, 2.5), matGuard);
        stemHousing.position.set(sgn * L.halfFrameW, L.lowerRailY - 0.018 * S, L.frontStemZ);
        chassisGroup.add(stemHousing);

        const cPivot = markNamedPart(mountPivotAtLocal(`caster_${tag}_pivot`, chassisGroup, [sgn * L.halfFrameW, L.lowerRailY - 0.042 * S, L.frontStemZ], {
            role: 'caster_swivel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
        }));
        const forkCrown = makeMesh(`wc_caster_crown_${tag}`, makeRoundedBox(0.046 * S, 0.018 * S, 0.034 * S, 0.005 * S, 1, 2.5), matChrome);
        forkCrown.position.set(0, -0.004 * S, -0.006 * S);
        cPivot.add(forkCrown);

        const wheelLocalY = L.frontAxleY - (L.lowerRailY - 0.042 * S);
        const wheelLocalZ = -0.022 * S;
        for (const fsgn of [-1, 1]) {
            makeStrutBetween(`wc_caster_fork_${tag}_${fsgn > 0 ? 'l' : 'r'}`, [fsgn * 0.020 * S, -0.004 * S, -0.004 * S], [fsgn * 0.022 * S, wheelLocalY, wheelLocalZ], 0.006 * S, matChrome, { parent: cPivot, embed: 0.008 * S });
        }
        const cTire = markNamedPart(makeMesh(`wc_caster_wheel_${tag}`, casterTireGeo, matRubber));
        cTire.rotation.z = Math.PI * 0.5;
        cTire.position.set(0, wheelLocalY, wheelLocalZ);
        const cHub = makeMesh(`wc_caster_hub_${tag}`, casterHubGeo, matFrame);
        cHub.rotation.z = Math.PI * 0.5;
        cHub.position.set(0, wheelLocalY, wheelLocalZ);
        cPivot.add(cTire, cHub);
    }
    casterTireGeo.dispose();
    casterHubGeo.dispose();

    // 9. Standard Sockets & Analytical Colliders
    const seatSurfaceY = L.seatY + (L.hasComfort ? L.cushionH + 0.010 * S : 0.012 * S);
    addSocket('seat_point', animGroup, [0, seatSurfaceY, 0.015 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('interior_socket', animGroup, [0, L.seatY + 0.22 * S, L.backPostZ - 0.056 * S], [0, Math.PI, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', animGroup, [0, seatSurfaceY, 0.015 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(chassisGroup, { name: 'col_wheelchair_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}