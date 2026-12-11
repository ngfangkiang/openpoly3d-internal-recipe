// Asset: hospital_wheelchair | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Clinical hospital mobility wheelchair with rolling wheels, flip-up footrests, brake lever & optional IV pole.

export const meta = {
    id: 'hospital_wheelchair',
    name: 'Hospital Wheelchair',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'medical_mobility', 'articulated_footrest', 'rolling_wheels'],
    sceneTags: ['wheelchair', 'hospital', 'clinic', 'medical', 'furniture', 'seating', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_blue', options: ['clinical_blue', 'mint_ward', 'charcoal_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.46, min: 0.40, max: 0.54, step: 0.02 },
        hasIvPole: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Clinical Ward Wheelchair', values: { colorway: 'clinical_blue', accentColor: '', seatWidth: 0.46, hasIvPole: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Transport Chair', values: { colorway: 'mint_ward', accentColor: '', seatWidth: 0.40, hasIvPole: false, openAmount: 0.0, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Bariatric IV Mobility Rig', values: { colorway: 'charcoal_pro', accentColor: '', seatWidth: 0.54, hasIvPole: true, openAmount: 0.8, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Shift Ward Unit', values: { colorway: 'clinical_blue', accentColor: '#00E5FF', seatWidth: 0.48, hasIvPole: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Mint Clinic Chair', values: { colorway: 'mint_ward', accentColor: '#FF9E2C', seatWidth: 0.46, hasIvPole: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hospital_iv_stand', 'hospital_examination_bed', 'hospital_medicine_cart', 'hospital_patient_monitor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_blue', 'mint_ward', 'charcoal_pro'], 'clinical_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.40, 0.54, 0.46);
    const hasIvPole = options.hasIvPole !== undefined ? Boolean(options.hasIvPole) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasIvPole, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_blue: { frame: '#DCE5EE', seat: '#2D6AA8', guard: '#3B4552', chrome: '#C6D2DE', rubber: '#2B3038', glow: '#00E5FF', saline: '#B8ECFF' },
        mint_ward: { frame: '#EBF2EF', seat: '#2F8F78', guard: '#425254', chrome: '#C8D4DA', rubber: '#2E343B', glow: '#56F0C8', saline: '#C2F7EA' },
        charcoal_pro: { frame: '#444C58', seat: '#343A44', guard: '#252A32', chrome: '#BAC6D2', rubber: '#22262C', glow: '#FF9E2C', saline: '#B8ECFF' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.44 * S,
        seatY: 0.48 * S,
        seatThick: 0.056 * S,
        frameHalfW: seatWidth * 0.5 * S + 0.022 * S,
        backTopY: 0.90 * S,
        backZ: -0.23 * S,
        frontZ: 0.22 * S,
        rWheelRear: 0.30 * S,
        tireWRear: 0.036 * S,
        rHandrim: 0.255 * S,
        wheelRearZ: -0.13 * S,
        wheelRearX: seatWidth * 0.5 * S + 0.082 * S,
        rWheelFront: 0.095 * S,
        tireWFront: 0.028 * S,
        wheelFrontZ: 0.255 * S,
        casterPivotY: 0.215 * S,
        casterTrailZ: -0.028 * S,
        armTopY: 0.69 * S,
        footY: 0.115 * S,
        footZ: 0.385 * S,
        rTube: 0.013 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matFrame = makeMat('mat_wc_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.76
    });
    const matUpholstery = makeMat('mat_wc_upholstery', 'cloth_accent', {
        color: pal.seat, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matGuard = makeMat('mat_wc_guard', 'secondary_trim', {
        color: pal.guard, roughness: 0.50, metalness: 0.22, hdrMetalness: 0.48
    });
    const matChrome = makeMat('mat_wc_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_wc_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matSaline = makeMat('mat_wc_saline', 'glass_clear', {
        color: pal.saline, roughness: 0.12, metalness: 0.06,
        transparent: true, opacity: 0.64, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_wc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matChartDecal = makeCanvasDecal('mat_wc_chart_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7FAFC';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E5B94';
        ctx.fillRect(0, 0, w, h * 0.22);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(w * 0.07, h * 0.06, w * 0.10, h * 0.032);
        ctx.fillRect(w * 0.104, h * 0.028, w * 0.032, h * 0.096);
        ctx.font = `bold ${Math.round(h * 0.072)}px sans-serif`;
        ctx.fillText('WARD 4B · MOBILITY', w * 0.22, h * 0.135, w * 0.72);
        ctx.fillStyle = '#2B3A4A';
        ctx.font = `bold ${Math.round(h * 0.055)}px sans-serif`;
        ctx.fillText('UNIT #WC-042', w * 0.08, h * 0.34, w * 0.84);
        ctx.fillStyle = '#6B7C8F';
        for (let i = 0; i < 5; i++) {
            const ly = h * (0.44 + i * 0.095);
            ctx.fillRect(w * 0.08, ly, w * 0.84, h * 0.018);
        }
        ctx.fillStyle = '#E04F5F';
        ctx.fillRect(w * 0.08, h * 0.89, w * 0.32, h * 0.05);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.034)}px sans-serif`;
        ctx.fillText('SANITIZED OK', w * 0.10, h * 0.927, w * 0.28);
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wc_frame) matByName.mat_wc_frame.color.set(p.frame);
        if (matByName.mat_wc_upholstery) matByName.mat_wc_upholstery.color.set(p.seat);
        if (matByName.mat_wc_guard) matByName.mat_wc_guard.color.set(p.guard);
        if (matByName.mat_wc_chrome) matByName.mat_wc_chrome.color.set(p.chrome);
        if (matByName.mat_wc_rubber) matByName.mat_wc_rubber.color.set(p.rubber);
        if (matByName.mat_wc_saline) matByName.mat_wc_saline.color.set(p.saline);
        if (matByName.mat_wc_glow) {
            matByName.mat_wc_glow.color.set(g);
            setDayEmissive(matByName.mat_wc_glow, g, 0.22);
            setNightEmissive(matByName.mat_wc_glow, g, 1.45);
        }
    });

    // ---- 1. Primary Seating & Contoured Backrest ----
    const seatBase = markNamedPart(makeMesh(
        'wc_seat_cushion',
        makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.024 * S, 3, 2.2),
        matUpholstery
    ));
    seatBase.position.set(0, L.seatY - L.seatThick * 0.5, 0.005 * S);
    animGroup.add(seatBase);

    const seatDeck = makeMesh(
        'wc_seat_pan',
        makeRoundedBox(L.seatW - 0.02 * S, 0.016 * S, L.seatD - 0.03 * S, 0.006 * S, 1, L.smooth),
        matGuard
    );
    seatDeck.position.set(0, L.seatY - L.seatThick - 0.005 * S, 0.005 * S);
    animGroup.add(seatDeck);

    const backGroup = makeGroup('wc_backrest_assembly');
    backGroup.position.set(0, 0.70 * S, L.backZ - 0.012 * S);
    backGroup.rotation.x = -0.085;
    animGroup.add(backGroup);

    const backrestPad = markNamedPart(makeMesh(
        'wc_backrest_cushion',
        makeRoundedBox(L.seatW, 0.38 * S, 0.052 * S, 0.022 * S, 3, 2.2),
        matUpholstery
    ));
    backGroup.add(backrestPad);

    const backPocket = markNamedPart(makeMesh(
        'wc_rear_chart_pocket',
        makeRoundedBox(L.seatW * 0.76, 0.24 * S, 0.032 * S, 0.012 * S, 2, 2.4),
        matGuard
    ));
    backPocket.position.set(0, -0.025 * S, -0.034 * S);
    backGroup.add(backPocket);

    const chartBoard = markNamedPart(makeMesh(
        'wc_chart_clipboard',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.56, 0.22 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
        matFrame
    ));
    chartBoard.position.set(0, 0.045 * S, -0.048 * S);
    backGroup.add(chartBoard);

    const chartClip = makeMesh(
        'wc_chart_clip',
        makeRoundedBox(0.068 * S, 0.026 * S, 0.018 * S, 0.004 * S, 1, 2.5),
        matChrome
    );
    chartClip.position.set(0, 0.145 * S, -0.054 * S);
    backGroup.add(chartClip);

    mountSurfaceDecal('wc_chart_face_decal', chartBoard, matChartDecal, [L.seatW * 0.48, 0.17 * S], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.012 * S], conformToSurface: 'auto'
    });

    // ---- 2. Tubular Side Frames, Push Handles, Armrests & Folding X-Brace ----
    const gripGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0.004 * S], [0.020 * S, 0.03 * S],
        [0.018 * S, 0.075 * S], [0.021 * S, 0.115 * S], [0.016 * S, 0.132 * S], [0, 0.135 * S]
    ], 12);
    const tipWheelGeo = makeLatheProfile([
        [0, -0.010 * S], [0.025 * S, -0.010 * S], [0.028 * S, 0],
        [0.025 * S, 0.010 * S], [0, 0.010 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.frameHalfW;

        makeStrutBetween(`wc_rail_lower_${tag}`, [fx, 0.195 * S, L.backZ], [fx, 0.215 * S, L.wheelFrontZ], L.rTube, matFrame, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`wc_rail_seat_${tag}`, [fx, 0.435 * S, L.backZ], [fx, 0.435 * S, L.wheelFrontZ], L.rTube, matFrame, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`wc_post_front_${tag}`, [fx, 0.215 * S, L.wheelFrontZ], [fx, 0.435 * S, L.wheelFrontZ], L.rTube * 1.15, matFrame, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`wc_post_rear_${tag}`, [fx, 0.195 * S, L.backZ], [fx, L.backTopY, L.backZ - 0.045 * S], L.rTube * 1.1, matFrame, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`wc_diag_brace_${tag}`, [fx, 0.195 * S, L.backZ + 0.02 * S], [fx, 0.435 * S, L.frontZ - 0.03 * S], L.rTube * 0.85, matFrame, { parent: animGroup, embed: 0.015 * S });

        const handleTube = makeMesh(`wc_push_stem_${tag}`, makeTaperedTube([
            [fx, L.backTopY - 0.01 * S, L.backZ - 0.045 * S],
            [fx, L.backTopY + 0.032 * S, L.backZ - 0.068 * S],
            [fx, L.backTopY + 0.035 * S, L.backZ - 0.155 * S]
        ], L.rTube * 0.92, 10, 8), matChrome);
        animGroup.add(handleTube);

        const gripMesh = markNamedPart(makeMesh(`wc_push_grip_${tag}`, gripGeo, matRubber));
        gripMesh.position.set(fx, L.backTopY + 0.035 * S, L.backZ - 0.115 * S);
        gripMesh.rotation.x = -Math.PI * 0.5;
        animGroup.add(gripMesh);

        // Desk-length armrest hoop + padded armrest + side clothing guard
        const armTube = makeMesh(`wc_arm_frame_${tag}`, makeTaperedTube([
            [fx, 0.435 * S, L.backZ + 0.015 * S],
            [fx, L.armTopY - 0.018 * S, L.backZ + 0.015 * S],
            [fx, L.armTopY - 0.018 * S, L.frontZ - 0.06 * S],
            [fx, 0.56 * S, L.frontZ - 0.03 * S],
            [fx, 0.435 * S, L.frontZ - 0.02 * S]
        ], L.rTube * 0.85, 16, 8), matChrome);
        animGroup.add(armTube);

        const armPad = markNamedPart(makeMesh(
            `wc_arm_pad_${tag}`,
            makeRoundedBox(0.056 * S, 0.034 * S, 0.30 * S, 0.014 * S, 2, 2.3),
            matUpholstery
        ));
        armPad.position.set(fx, L.armTopY, -0.025 * S);
        animGroup.add(armPad);

        const sideGuard = makeMesh(
            `wc_side_guard_${tag}`,
            makeRoundedBox(0.012 * S, 0.165 * S, 0.34 * S, 0.005 * S, 1, L.smooth),
            matGuard
        );
        sideGuard.position.set(fx - sgn * 0.008 * S, 0.525 * S, -0.025 * S);
        animGroup.add(sideGuard);

        // Anti-tipper rear stabilizer + safety roller
        makeStrutBetween(`wc_antitip_arm_${tag}`, [fx, 0.195 * S, L.backZ], [fx, 0.062 * S, L.backZ - 0.155 * S], L.rTube * 0.72, matChrome, { parent: animGroup, embed: 0.015 * S });
        const tipRoller = makeMesh(`wc_antitip_wheel_${tag}`, tipWheelGeo, matRubber);
        tipRoller.position.set(fx, 0.055 * S, L.backZ - 0.162 * S);
        tipRoller.rotation.z = Math.PI * 0.5;
        animGroup.add(tipRoller);

        // Footrest hanger tube down-forward
        makeStrutBetween(`wc_foot_hanger_${tag}`, [fx, 0.425 * S, L.wheelFrontZ], [fx, L.footY, L.footZ], L.rTube * 0.92, matChrome, { parent: animGroup, embed: 0.015 * S });
    }
    gripGeo.dispose();
    tipWheelGeo.dispose();

    // Folding X-Brace undercarriage (offset in Z to prevent coplanar clipping)
    makeStrutBetween('wc_xbrace_a', [-L.frameHalfW, 0.198 * S, 0.018 * S], [L.frameHalfW, 0.425 * S, 0.018 * S], L.rTube * 0.88, matGuard, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('wc_xbrace_b', [L.frameHalfW, 0.198 * S, -0.018 * S], [-L.frameHalfW, 0.425 * S, -0.018 * S], L.rTube * 0.88, matGuard, { parent: animGroup, embed: 0.015 * S });
    const xPin = makeMesh('wc_xbrace_pivot_bolt', makeRoundedBox(0.038 * S, 0.038 * S, 0.066 * S, 0.010 * S, 1, 2.4), matChrome);
    xPin.position.set(0, 0.312 * S, 0);
    animGroup.add(xPin);

    // Calf support strap + rear safety beacon bar
    const calfStrap = makeMesh('wc_calf_strap', makeRoundedBox(L.seatW + 0.03 * S, 0.072 * S, 0.014 * S, 0.005 * S, 1, 2.4), matUpholstery);
    calfStrap.position.set(0, 0.225 * S, L.frontZ + 0.115 * S);
    animGroup.add(calfStrap);

    const rearCrossBar = makeMesh('wc_rear_beacon_bar', makeRoundedBox(L.seatW + 0.04 * S, 0.028 * S, 0.028 * S, 0.008 * S, 1, L.smooth), matGuard);
    rearCrossBar.position.set(0, 0.435 * S, L.backZ - 0.01 * S);
    animGroup.add(rearCrossBar);

    const beaconLed = markNamedPart(makeMesh('wc_rear_status_led', makeRoundedBox(L.seatW * 0.36, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4), matGlow, false));
    beaconLed.position.set(0, 0.435 * S, L.backZ - 0.026 * S);
    animGroup.add(beaconLed);

    // ---- 3. Rear Large Drive Wheels (Rolling Pivots) ----
    const rearTireGeo = makeLatheProfile([
        [0, -0.010 * S], [L.rWheelRear - 0.042 * S, -0.010 * S],
        [L.rWheelRear - 0.036 * S, -L.tireWRear * 0.5],
        [L.rWheelRear - 0.010 * S, -L.tireWRear * 0.48],
        [L.rWheelRear, -L.tireWRear * 0.20],
        [L.rWheelRear, L.tireWRear * 0.20],
        [L.rWheelRear - 0.010 * S, L.tireWRear * 0.48],
        [L.rWheelRear - 0.036 * S, L.tireWRear * 0.5],
        [L.rWheelRear - 0.042 * S, 0.010 * S], [0, 0.010 * S]
    ], 24);
    const rearHubGeo = makeLatheProfile([
        [0, -0.026 * S], [0.044 * S, -0.026 * S], [0.052 * S, -0.014 * S],
        [0.052 * S, 0.014 * S], [0.044 * S, 0.026 * S], [0, 0.026 * S]
    ], 14);
    const handrimGeo = new THREE.TorusGeometry(L.rHandrim, 0.0095 * S, 8, 24);
    const rimRingGeo = new THREE.TorusGeometry(L.rWheelRear - 0.036 * S, 0.011 * S, 8, 24);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wx = sgn * L.wheelRearX;
        const hubBlock = makeMesh(`wc_axle_mount_${tag}`, makeRoundedBox(0.034 * S, 0.058 * S, 0.068 * S, 0.008 * S, 1, L.smooth), matGuard);
        hubBlock.position.set(sgn * L.frameHalfW, L.rWheelRear, L.wheelRearZ);
        animGroup.add(hubBlock);
        makeStrutBetween(`wc_rear_axle_${tag}`, [sgn * L.frameHalfW, L.rWheelRear, L.wheelRearZ], [wx, L.rWheelRear, L.wheelRearZ], 0.014 * S, matChrome, { parent: animGroup, embed: 0.018 * S });

        const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_r${tag}_pivot`, animGroup, [wx, L.rWheelRear, L.wheelRearZ], {
            role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));

        const tire = makeMesh(`wc_rear_tire_${tag}`, rearTireGeo, matRubber);
        tire.rotation.z = Math.PI * 0.5;
        const rimRing = makeMesh(`wc_rear_rim_${tag}`, rimRingGeo, matChrome);
        rimRing.rotation.y = Math.PI * 0.5;
        const hub = makeMesh(`wc_rear_hub_${tag}`, rearHubGeo, matChrome);
        hub.rotation.z = Math.PI * 0.5;
        const handrim = makeMesh(`wc_handrim_${tag}`, handrimGeo, matChrome);
        handrim.rotation.y = Math.PI * 0.5;
        handrim.position.x = sgn * 0.028 * S;
        wheelPivot.add(tire, rimRing, hub, handrim);

        for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2;
            const sy = Math.cos(ang) * (L.rWheelRear - 0.038 * S);
            const sz = Math.sin(ang) * (L.rWheelRear - 0.038 * S);
            makeStrutBetween(`wc_spoke_${tag}_${k}`, [0, 0, 0], [0, sy, sz], 0.0042 * S, matChrome, { parent: wheelPivot, embed: 0.010 * S });
            if (k % 2 === 0) {
                const hy = Math.cos(ang) * L.rHandrim;
                const hz = Math.sin(ang) * L.rHandrim;
                makeStrutBetween(`wc_handrim_tab_${tag}_${k}`, [0, hy, hz], [sgn * 0.028 * S, hy, hz], 0.0045 * S, matChrome, { parent: wheelPivot, embed: 0.006 * S });
            }
        }
    }
    rearTireGeo.dispose();
    rearHubGeo.dispose();
    handrimGeo.dispose();
    rimRingGeo.dispose();

    // ---- 4. Front Swivel Casters (Yaw + Roll Pivots) ----
    const frontTireGeo = makeLatheProfile([
        [0, -0.009 * S], [L.rWheelFront - 0.024 * S, -0.009 * S],
        [L.rWheelFront - 0.018 * S, -L.tireWFront * 0.5],
        [L.rWheelFront, -L.tireWFront * 0.24],
        [L.rWheelFront, L.tireWFront * 0.24],
        [L.rWheelFront - 0.018 * S, L.tireWFront * 0.5],
        [L.rWheelFront - 0.024 * S, 0.009 * S], [0, 0.009 * S]
    ], 16);
    const frontHubGeo = makeLatheProfile([
        [0, -0.018 * S], [0.032 * S, -0.018 * S], [0.032 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);

    const forkDrop = L.casterPivotY - L.rWheelFront;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.frameHalfW;
        const casterPivot = markNamedPart(mountPivotAtLocal(`caster_f${tag}_pivot`, animGroup, [fx, L.casterPivotY, L.wheelFrontZ], {
            role: 'caster_swivel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
        }));

        const forkCrown = makeMesh(`wc_caster_crown_${tag}`, makeRoundedBox(0.048 * S, 0.026 * S, 0.044 * S, 0.008 * S, 1, L.smooth), matGuard);
        forkCrown.position.set(0, -0.005 * S, 0);
        casterPivot.add(forkCrown);

        for (const fs of [-1, 1]) {
            makeStrutBetween(
                `wc_caster_fork_${tag}_${fs > 0 ? 'a' : 'b'}`,
                [fs * 0.020 * S, -0.010 * S, 0],
                [fs * 0.020 * S, -forkDrop, L.casterTrailZ],
                0.0075 * S, matGuard, { parent: casterPivot, embed: 0.008 * S }
            );
        }

        const casterWheelPivot = mountPivotAtLocal(`wheel_f${tag}_pivot`, casterPivot, [0, -forkDrop, L.casterTrailZ], {
            role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        const fTire = makeMesh(`wc_front_tire_${tag}`, frontTireGeo, matRubber);
        fTire.rotation.z = Math.PI * 0.5;
        const fHub = makeMesh(`wc_front_hub_${tag}`, frontHubGeo, matChrome);
        fHub.rotation.z = Math.PI * 0.5;
        casterWheelPivot.add(fTire, fHub);
    }
    frontTireGeo.dispose();
    frontHubGeo.dispose();

    // ---- 5. Flip-Up Footrests & Push-to-Lock Parking Brake Lever ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.frameHalfW;
        const footPivot = markNamedPart(mountPivotAtLocal(`footrest_${tag}_pivot`, animGroup, [fx, L.footY, L.footZ], {
            role: 'footrest_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: sgn > 0 ? { z: [-82, 0] } : { z: [0, 82] }, defaultOpenRatio: openAmount
        }));
        const footOff = makeOffsetGroup(footPivot, `footrest_${tag}_offset`, {
            rot: [0, 0, -sgn * openAmount * 1.25]
        });
        const plateW = Math.min(0.185 * S, L.seatW * 0.44);
        const plate = makeMesh(
            `wc_footplate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(plateW, 0.018 * S, 0.145 * S, 0.006 * S, 2, 2.4)),
            matGuard
        );
        plate.position.set(-sgn * (plateW * 0.5 + 0.006 * S), 0, 0.025 * S);
        const heelLoop = makeMesh(
            `wc_heel_loop_${tag}`,
            makeRoundedBox(plateW * 0.86, 0.032 * S, 0.010 * S, 0.004 * S, 1, 2.4),
            matRubber
        );
        heelLoop.position.set(-sgn * (plateW * 0.5 + 0.006 * S), 0.022 * S, -0.038 * S);
        footOff.add(plate, heelLoop);
    }

    const brakeClamp = makeMesh('wc_brake_clamp', makeRoundedBox(0.036 * S, 0.036 * S, 0.056 * S, 0.006 * S, 1, L.smooth), matGuard);
    brakeClamp.position.set(-(L.frameHalfW + 0.012 * S), 0.365 * S, 0.075 * S);
    animGroup.add(brakeClamp);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-(L.frameHalfW + 0.024 * S), 0.372 * S, 0.075 * S], {
        role: 'brake_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-15, 42] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_brake_offset', { rot: [openAmount * 0.55, 0, 0] });
    makeStrutBetween('wc_brake_handle_rod', [0, 0, 0], [0, 0.145 * S, 0.042 * S], 0.007 * S, matChrome, { parent: leverOff, embed: 0.008 * S });
    const brakeKnob = makeMesh('wc_brake_handle_knob', makeRoundedBox(0.026 * S, 0.058 * S, 0.026 * S, 0.010 * S, 2, 2.3), matRubber);
    brakeKnob.position.set(0, 0.152 * S, 0.044 * S);
    brakeKnob.rotation.x = 0.28;
    const brakeShoe = makeMesh('wc_brake_shoe', makeRoundedBox(0.032 * S, 0.026 * S, 0.048 * S, 0.006 * S, 1, 2.4), matChrome);
    brakeShoe.position.set(-0.028 * S, -0.012 * S, -0.028 * S);
    leverOff.add(brakeKnob, brakeShoe);

    // ---- 6. Optional Rear-Mounted Hospital IV Drip Pole (Hero Asymmetry) ----
    if (hasIvPole) {
        const ivX = L.frameHalfW + 0.026 * S;
        const ivZ = L.backZ - 0.028 * S;
        const ivClamp = markNamedPart(makeMesh('wc_iv_clamp', makeRoundedBox(0.046 * S, 0.054 * S, 0.048 * S, 0.008 * S, 1, L.smooth), matGuard));
        ivClamp.position.set(L.frameHalfW + 0.012 * S, 0.54 * S, ivZ + 0.008 * S);
        animGroup.add(ivClamp);

        makeStrutBetween('wc_iv_pole_lower', [ivX, 0.34 * S, ivZ], [ivX, 0.96 * S, ivZ], 0.011 * S, matChrome, { parent: animGroup, embed: 0.010 * S });
        makeStrutBetween('wc_iv_pole_upper', [ivX, 0.94 * S, ivZ], [ivX, 1.54 * S, ivZ], 0.008 * S, matChrome, { parent: animGroup, embed: 0.012 * S });

        const ivCollar = makeMesh('wc_iv_lock_collar', makeRoundedBox(0.030 * S, 0.042 * S, 0.030 * S, 0.008 * S, 1, 2.4), matGuard);
        ivCollar.position.set(ivX, 0.95 * S, ivZ);
        animGroup.add(ivCollar);

        const ivHook = makeMesh('wc_iv_hook_bar', makeTaperedTube([
            [ivX - 0.075 * S, 1.50 * S, ivZ],
            [ivX - 0.068 * S, 1.545 * S, ivZ],
            [ivX, 1.545 * S, ivZ],
            [ivX + 0.068 * S, 1.545 * S, ivZ],
            [ivX + 0.075 * S, 1.50 * S, ivZ]
        ], 0.005 * S, 14, 6), matChrome);
        animGroup.add(ivHook);

        const salineBag = markNamedPart(makeMesh(
            'wc_iv_saline_bag',
            makeRoundedBox(0.088 * S, 0.165 * S, 0.036 * S, 0.016 * S, 2, 2.2),
            matSaline
        ));
        salineBag.position.set(ivX + 0.068 * S, 1.40 * S, ivZ);
        const salineCore = makeMesh(
            'wc_iv_saline_fluid',
            makeRoundedBox(0.070 * S, 0.105 * S, 0.022 * S, 0.009 * S, 2, 2.2),
            matFrame
        );
        salineCore.position.set(ivX + 0.068 * S, 1.375 * S, ivZ);
        const ivDrip = makeMesh('wc_iv_drip_chamber', makeRoundedBox(0.018 * S, 0.052 * S, 0.018 * S, 0.006 * S, 1, 2.4), matChrome);
        ivDrip.position.set(ivX + 0.068 * S, 1.295 * S, ivZ);
        const ivPumpLed = makeMesh('wc_iv_pump_led', makeRoundedBox(0.022 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.4), matGlow, false);
        ivPumpLed.position.set(ivX, 0.95 * S, ivZ + 0.018 * S);
        animGroup.add(salineBag, salineCore, ivDrip, ivPumpLed);
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.seatY, 0.01 * S], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver', 'prop_small']
    });
    addSocket('interior_socket', backGroup, [0, 0.02 * S, -0.042 * S], [0, Math.PI, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });

    addCollider({
        name: 'col_wheelchair_base', type: 'box', parentNode: animGroup,
        center: [0, 0.34 * S, 0.04 * S],
        halfExtents: [L.wheelRearX + 0.03 * S, 0.34 * S, 0.42 * S],
        layer: 'prop'
    });
    addCollider({
        name: 'col_wheelchair_backrest', type: 'box', parentNode: animGroup,
        center: [0, 0.72 * S, L.backZ - 0.04 * S],
        halfExtents: [L.frameHalfW + 0.02 * S, 0.24 * S, 0.08 * S],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}