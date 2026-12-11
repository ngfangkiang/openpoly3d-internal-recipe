// Asset: hospital_wheelchair | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical mobility wheelchair with articulated wheels, flip-up footrests, brake lever, and optional IV pole.

export const meta = {
    id: 'hospital_wheelchair',
    name: 'Hospital Mobility Wheelchair',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'mobility_aid', 'medical_equipment', 'foldable_footrests'],
    sceneTags: ['wheelchair', 'hospital', 'clinic', 'medical', 'chair', 'mobility', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_blue', options: ['clinical_blue', 'ward_slate', 'pediatric_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.46, min: 0.40, max: 0.54, step: 0.02 },
        hasIvPole: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Ward Wheelchair', values: { colorway: 'clinical_blue', accentColor: '', seatWidth: 0.46, hasIvPole: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pediatric Chair', values: { colorway: 'pediatric_mint', accentColor: '', seatWidth: 0.40, hasIvPole: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Bariatric Wide Open', values: { colorway: 'ward_slate', accentColor: '', seatWidth: 0.54, hasIvPole: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Ward Patrol', values: { colorway: 'clinical_blue', accentColor: '#00E5FF', seatWidth: 0.46, hasIvPole: true, openAmount: 0.4, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Transport Folded Footrests', values: { colorway: 'ward_slate', accentColor: '#FF9E2C', seatWidth: 0.48, hasIvPole: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hospital_adjustable_bed', 'clinical_crash_cart', 'hospital_iv_stand', 'clinic_vital_monitor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_blue', 'ward_slate', 'pediatric_mint'], 'clinical_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.40, 0.54, 0.46);
    const hasIvPole = options.hasIvPole !== undefined ? Boolean(options.hasIvPole) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasIvPole, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_blue: { frame: '#DCE6F0', upholstery: '#2B5E9E', trim: '#2E343E', accent: '#C93B4B', glow: '#00E5FF', pouch: '#234C82' },
        ward_slate: { frame: '#C8D0D8', upholstery: '#3C4654', trim: '#242930', accent: '#D97724', glow: '#FF9E2C', pouch: '#2F3845' },
        pediatric_mint: { frame: '#EAF4F2', upholstery: '#3B9B82', trim: '#323C42', accent: '#E85D75', glow: '#4DF0C8', pouch: '#2D7E69' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatW = seatWidth * S;
    const seatD = 0.44 * S;
    const frameHalfW = seatW * 0.5 + 0.026 * S;
    const L = strictLayout({
        S,
        seatW,
        seatD,
        seatY: 0.48 * S,
        seatThick: 0.056 * S,
        frameHalfW,
        rTube: 0.014 * S,
        rRearWheel: 0.30 * S,
        rHandRim: 0.252 * S,
        rFrontWheel: 0.092 * S,
        rearAxleZ: -0.14 * S,
        frontAxleZ: 0.31 * S,
        rearWheelX: frameHalfW + 0.062 * S,
        frontWheelX: frameHalfW - 0.012 * S,
        backTopY: 0.93 * S,
        backZ: -seatD * 0.5 - 0.015 * S,
        armrestY: 0.70 * S,
        footrestY: 0.135 * S,
        footrestZ: 0.44 * S,
        hasIvPole
    });

    const matFrame = makeMat('mat_wc_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.34, metalness: 0.36, hdrMetalness: 0.72
    });
    const matChrome = makeMat('mat_wc_chrome', 'metal_hardware', {
        color: '#D4DEE8', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDarkMetal = makeMat('mat_wc_dark_metal', 'metal_hardware', {
        color: pal.trim, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matUpholstery = makeMat('mat_wc_upholstery', 'cloth_accent', {
        color: pal.upholstery, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matPouch = makeMat('mat_wc_pouch', 'cloth_accent', {
        color: pal.pouch, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_wc_rubber', 'secondary_trim', {
        color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_wc_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.44, metalness: 0.06
    });
    const matPaper = makeMat('mat_wc_chart_paper', 'secondary_trim', {
        color: '#F4F6F8', roughness: 0.84, metalness: 0.0
    });
    const matGlass = makeMat('mat_wc_iv_bag', 'glass_clear', {
        color: '#C8ECFA', roughness: 0.12, metalness: 0.04,
        transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false
    });
    const matFluid = makeMat('mat_wc_iv_fluid', 'primary_surface', {
        color: '#88D8F5', roughness: 0.16, metalness: 0.05
    });
    const matGlow = makeMat('mat_wc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRearDecal = makeCanvasDecal('mat_wc_ward_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7FAFC';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E4E8C';
        ctx.fillRect(0, 0, w, Math.round(h * 0.28));
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WARD 4B', w * 0.5, h * 0.14, w * 0.88);
        const cx = w * 0.22, cy = h * 0.64, arm = h * 0.18, th = h * 0.065;
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(cx - arm, cy - th, arm * 2, th * 2);
        ctx.fillRect(cx - th, cy - arm, th * 2, arm * 2);
        ctx.fillStyle = '#2B3544';
        ctx.textAlign = 'left';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('MOBILITY UNIT', w * 0.42, h * 0.52, w * 0.52);
        ctx.font = '26px sans-serif';
        ctx.fillStyle = '#526074';
        ctx.fillText('CLINICAL ASSET #042', w * 0.42, h * 0.68, w * 0.52);
        ctx.fillText('SANITIZE AFTER USE', w * 0.42, h * 0.82, w * 0.52);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wc_frame) matByName.mat_wc_frame.color.set(p.frame);
        if (matByName.mat_wc_upholstery) matByName.mat_wc_upholstery.color.set(p.upholstery);
        if (matByName.mat_wc_pouch) matByName.mat_wc_pouch.color.set(p.pouch);
        if (matByName.mat_wc_dark_metal) matByName.mat_wc_dark_metal.color.set(p.trim);
        if (matByName.mat_wc_accent) matByName.mat_wc_accent.color.set(p.accent);
        if (matByName.mat_wc_glow) {
            matByName.mat_wc_glow.color.set(g);
            setDayEmissive(matByName.mat_wc_glow, g, 0.22);
            setNightEmissive(matByName.mat_wc_glow, g, 1.45);
        }
    });

    // 1. Primary Tubular Side Frames, Push Handles, Armrests & Folding X-Brace
    const gripGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.019 * S, 0.018 * S], [0.017 * S, 0.036 * S],
        [0.019 * S, 0.056 * S], [0.017 * S, 0.076 * S], [0.019 * S, 0.096 * S],
        [0.021 * S, 0.118 * S], [0.016 * S, 0.128 * S], [0, 0.128 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.frameHalfW;
        const lowerY = 0.23 * S;
        const seatRailY = L.seatY - 0.032 * S;
        const frontZ = L.seatD * 0.5 + 0.02 * S;
        const casterStemZ = L.frontAxleZ + 0.02 * S;

        // Continuous tubular side frame loop
        const sideLoopPts = [
            [fx, L.backTopY + 0.03 * S, L.backZ - 0.15 * S],
            [fx, L.backTopY + 0.025 * S, L.backZ - 0.03 * S],
            [fx, L.backTopY - 0.04 * S, L.backZ],
            [fx, seatRailY, L.backZ],
            [fx, seatRailY, frontZ],
            [fx, lowerY + 0.02 * S, casterStemZ],
            [fx, lowerY, L.backZ - 0.02 * S],
            [fx, seatRailY, L.backZ]
        ];
        const sideFrame = markNamedPart(makeMesh(
            `wc_side_frame_${tag}`,
            makeTaperedTube(sideLoopPts, L.rTube, 36, 10, { capEnds: true }),
            matFrame
        ));
        animGroup.add(sideFrame);

        // Push handle rubber grip on -Z rear extension
        const handleGrip = makeMesh(`wc_push_grip_${tag}`, gripGeo, matRubber);
        handleGrip.position.set(fx, L.backTopY + 0.03 * S, L.backZ - 0.045 * S);
        handleGrip.rotation.x = -Math.PI * 0.5;
        animGroup.add(handleGrip);

        // Front vertical strut reinforcing seat rail to lower rail
        makeStrutBetween(
            `wc_front_strut_${tag}`,
            [fx, seatRailY, frontZ - 0.04 * S],
            [fx, lowerY, frontZ - 0.04 * S],
            L.rTube * 0.85, matFrame, { parent: animGroup, embed: 0.012 * S }
        );

        // Rear vertical axle mounting plate & lower cross-gusset
        const axlePlate = makeMesh(
            `wc_axle_plate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.11 * S, 0.12 * S, 0.006 * S, 2, 2.5)),
            matDarkMetal
        );
        axlePlate.position.set(fx + sgn * 0.008 * S, L.rRearWheel, L.rearAxleZ);
        animGroup.add(axlePlate);

        // Rear anti-tipper stabilizer bar + tiny roller wheel
        const tipperZ = L.backZ - 0.15 * S;
        makeStrutBetween(
            `wc_antitip_arm_${tag}`,
            [fx, lowerY, L.backZ - 0.02 * S],
            [fx, 0.08 * S, tipperZ],
            0.010 * S, matChrome, { parent: animGroup, embed: 0.015 * S }
        );
        const tipWheel = makeMesh(
            `wc_antitip_wheel_${tag}`,
            new THREE.TorusGeometry(0.026 * S, 0.009 * S, 8, 14),
            matRubber
        );
        tipWheel.rotation.y = Math.PI * 0.5;
        tipWheel.position.set(fx, 0.068 * S, tipperZ - 0.006 * S);
        animGroup.add(tipWheel);

        // Armrest curved support arch + padded armrest top + clothing side guard
        const armPts = [
            [fx, seatRailY + 0.01 * S, L.backZ + 0.02 * S],
            [fx, L.armrestY - 0.012 * S, L.backZ + 0.04 * S],
            [fx, L.armrestY - 0.012 * S, frontZ - 0.05 * S],
            [fx, seatRailY + 0.01 * S, frontZ - 0.03 * S]
        ];
        const armTube = makeMesh(`wc_arm_tube_${tag}`, makeTaperedTube(armPts, L.rTube * 0.85, 22, 8, { capEnds: true }), matChrome);
        const armPad = markNamedPart(makeMesh(
            `wc_armrest_pad_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.032 * S, L.seatD * 0.78, 0.014 * S, 2, 2.3)),
            matRubber
        ));
        armPad.position.set(fx, L.armrestY + 0.006 * S, 0.0 * S);

        const sideGuard = makeMesh(
            `wc_side_guard_${tag}`,
            makeRoundedBox(0.012 * S, 0.14 * S, L.seatD * 0.68, 0.005 * S, 2, 2.5),
            matDarkMetal
        );
        sideGuard.position.set(fx - sgn * 0.004 * S, seatRailY + 0.09 * S, -0.02 * S);
        animGroup.add(armTube, armPad, sideGuard);
    }
    gripGeo.dispose();

    // Folding X-Brace cross struts underneath seat (staggered in Z to prevent coplanar Z-fighting)
    const xBraceLowY = 0.23 * S;
    const xBraceHighY = L.seatY - 0.036 * S;
    makeStrutBetween('wc_xbrace_a', [-L.frameHalfW, xBraceLowY, 0.016 * S], [L.frameHalfW, xBraceHighY, 0.016 * S], 0.013 * S, matDarkMetal, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('wc_xbrace_b', [L.frameHalfW, xBraceLowY, -0.016 * S], [-L.frameHalfW, xBraceHighY, -0.016 * S], 0.013 * S, matDarkMetal, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('wc_xbrace_rear_a', [-L.frameHalfW, xBraceLowY, -0.14 * S], [L.frameHalfW, xBraceHighY, -0.14 * S], 0.011 * S, matDarkMetal, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('wc_xbrace_rear_b', [L.frameHalfW, xBraceLowY, -0.168 * S], [-L.frameHalfW, xBraceHighY, -0.168 * S], 0.011 * S, matDarkMetal, { parent: animGroup, embed: 0.016 * S });

    // Central X-brace pivot bolt + lower stabilizer bar
    const xPivotBolt = makeMesh('wc_xbrace_bolt', new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.056 * S, 8), matChrome);
    xPivotBolt.rotation.x = Math.PI * 0.5;
    xPivotBolt.position.set(0, (xBraceLowY + xBraceHighY) * 0.5, 0);
    animGroup.add(xPivotBolt);
    makeStrutBetween('wc_rear_crossbar', [-L.frameHalfW, xBraceLowY, L.backZ], [L.frameHalfW, xBraceLowY, L.backZ], 0.012 * S, matChrome, { parent: animGroup, embed: 0.015 * S });

    // 2. Ergonomic Seat Cushion, Backrest & Rear Storage Pocket (4-View Detail)
    const seatBase = makeMesh(
        'wc_seat_pan',
        makeRoundedBox(L.seatW + 0.02 * S, 0.022 * S, L.seatD, 0.008 * S, 2, 2.5),
        matDarkMetal
    );
    seatBase.position.set(0, L.seatY - L.seatThick * 0.5 - 0.006 * S, 0.0);

    const seatCushion = markNamedPart(makeMesh(
        'wc_seat_cushion',
        makeRoundedBox(L.seatW, L.seatThick, L.seatD + 0.01 * S, 0.024 * S, 3, 2.2),
        matUpholstery
    ));
    seatCushion.position.set(0, L.seatY, 0.006 * S);

    const frontBolster = makeMesh(
        'wc_seat_front_bolster',
        makeRoundedBox(L.seatW - 0.02 * S, L.seatThick * 0.72, 0.055 * S, 0.018 * S, 2, 2.2),
        matPouch
    );
    frontBolster.position.set(0, L.seatY - 0.006 * S, L.seatD * 0.5 + 0.004 * S);
    animGroup.add(seatBase, seatCushion, frontBolster);

    const backH = L.backTopY - L.seatY - 0.01 * S;
    const backMidY = L.seatY + backH * 0.5 + 0.015 * S;
    const backCushion = markNamedPart(makeMesh(
        'wc_backrest_cushion',
        makeRoundedBox(L.seatW + 0.01 * S, backH, 0.052 * S, 0.022 * S, 3, 2.2),
        matUpholstery
    ));
    backCushion.position.set(0, backMidY, L.backZ + 0.01 * S);
    backCushion.rotation.x = -0.07;

    // Backrest horizontal lumbar contour ribs
    for (const i of [-1, 0, 1]) {
        const rib = makeMesh(
            `wc_back_rib_${i + 1}`,
            makeRoundedBox(L.seatW * 0.86, 0.016 * S, 0.014 * S, 0.006 * S, 1, 2.5),
            matPouch
        );
        rib.position.set(0, backMidY + i * 0.11 * S, L.backZ + 0.034 * S - i * 0.007 * S);
        rib.rotation.x = -0.07;
        animGroup.add(rib);
    }
    animGroup.add(backCushion);

    // Rear -Z Chart Pocket + Protruding Patient Clipboard + 512px Hospital Decal + Night Reflector
    const rearPocket = markNamedPart(makeMesh(
        'wc_rear_chart_pocket',
        makeRecessedPanel(L.seatW * 0.78, backH * 0.56, 0.038 * S, 0.018 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' }),
        matPouch
    ));
    rearPocket.position.set(0, backMidY - 0.04 * S, L.backZ - 0.028 * S);
    rearPocket.rotation.x = -0.07;

    const chartBoard = makeMesh(
        'wc_patient_clipboard',
        makeRoundedBox(L.seatW * 0.44, 0.21 * S, 0.012 * S, 0.004 * S, 1, 2.6),
        matPaper
    );
    chartBoard.position.set(0.02 * S, backMidY + 0.04 * S, L.backZ - 0.032 * S);
    chartBoard.rotation.set(-0.07, 0, -0.05);
    const chartClip = makeMesh(
        'wc_clipboard_clip',
        makeRoundedBox(0.065 * S, 0.024 * S, 0.018 * S, 0.004 * S, 1, 2.6),
        matChrome
    );
    chartClip.position.set(0.024 * S, backMidY + 0.135 * S, L.backZ - 0.041 * S);
    chartClip.rotation.set(-0.07, 0, -0.05);

    const reflectorStrip = makeMesh(
        'wc_rear_reflector_led',
        makeRoundedBox(L.seatW * 0.72, 0.018 * S, 0.012 * S, 0.005 * S, 1, 2.6),
        matGlow
    );
    reflectorStrip.position.set(0, L.seatY + 0.055 * S, L.backZ - 0.046 * S);
    animGroup.add(rearPocket, chartBoard, chartClip, reflectorStrip);

    mountSurfaceDecal('wc_rear_ward_badge', rearPocket, matRearDecal, [L.seatW * 0.62, backH * 0.34], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    // 3. Articulated Rear Drive Wheels (wheel_rl_pivot, wheel_rr_pivot) with Handrims & Spokes
    const hubGeo = makeLatheProfile([
        [0, -0.036 * S], [0.034 * S, -0.036 * S], [0.042 * S, -0.018 * S],
        [0.042 * S, 0.018 * S], [0.032 * S, 0.034 * S], [0.020 * S, 0.046 * S], [0, 0.046 * S]
    ], 12);
    const tireGeo = new THREE.TorusGeometry(L.rRearWheel - 0.020 * S, 0.020 * S, 10, 26);
    const rimGeo = new THREE.TorusGeometry(L.rRearWheel - 0.042 * S, 0.011 * S, 8, 26);
    const handRimGeo = new THREE.TorusGeometry(L.rHandRim, 0.0085 * S, 8, 24);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wx = sgn * L.rearWheelX;

        // Structural axle shaft bridge embedding cleanly into frame plate and wheel hub
        makeStrutBetween(
            `wc_rear_axle_${tag}`,
            [sgn * L.frameHalfW, L.rRearWheel, L.rearAxleZ],
            [wx + sgn * 0.012 * S, L.rRearWheel, L.rearAxleZ],
            0.013 * S, matChrome, { parent: animGroup, embed: 0.018 * S }
        );

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_r${tag}_pivot`, animGroup, [wx, L.rRearWheel, L.rearAxleZ], {
            role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));

        const tire = makeMesh(`wc_rear_tire_${tag}`, tireGeo, matRubber);
        tire.rotation.y = Math.PI * 0.5;
        const rim = makeMesh(`wc_rear_rim_${tag}`, rimGeo, matChrome);
        rim.rotation.y = Math.PI * 0.5;
        const handRim = makeMesh(`wc_handrim_${tag}`, handRimGeo, matChrome);
        handRim.rotation.y = Math.PI * 0.5;
        handRim.position.x = sgn * 0.034 * S;

        const hub = makeMesh(`wc_rear_hub_${tag}`, hubGeo, matDarkMetal);
        hub.rotation.z = -sgn * Math.PI * 0.5;
        const hubCap = makeMesh(`wc_rear_hubcap_${tag}`, new THREE.SphereGeometry(0.016 * S, 10, 8), matAccent);
        hubCap.position.x = sgn * 0.042 * S;
        wPivot.add(tire, rim, handRim, hub, hubCap);

        // 8 radial spokes + 6 outboard handrim standoffs
        const spokeCount = 8;
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const sy = Math.sin(ang) * (L.rRearWheel - 0.044 * S);
            const sz = Math.cos(ang) * (L.rRearWheel - 0.044 * S);
            const xOff = (i % 2 === 0 ? 0.012 : -0.012) * S;
            makeStrutBetween(`wc_spoke_${tag}_${i}`, [xOff, 0, 0], [0, sy, sz], 0.0038 * S, matChrome, { parent: wPivot, embed: 0.008 * S });
        }
        const standoffCount = 6;
        for (let i = 0; i < standoffCount; i++) {
            const ang = (i / standoffCount) * Math.PI * 2 + 0.25;
            const rMid = L.rHandRim;
            makeStrutBetween(
                `wc_handrim_tab_${tag}_${i}`,
                [0, Math.sin(ang) * (L.rRearWheel - 0.042 * S), Math.cos(ang) * (L.rRearWheel - 0.042 * S)],
                [sgn * 0.034 * S, Math.sin(ang) * rMid, Math.cos(ang) * rMid],
                0.0045 * S, matDarkMetal, { parent: wPivot, embed: 0.006 * S }
            );
        }
    }
    hubGeo.dispose(); tireGeo.dispose(); rimGeo.dispose(); handRimGeo.dispose();

    // 4. Front Caster Forks & Articulated Front Caster Wheels (wheel_fl_pivot, wheel_fr_pivot)
    const casterTireGeo = new THREE.TorusGeometry(L.rFrontWheel - 0.016 * S, 0.016 * S, 8, 18);
    const casterHubGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rFrontWheel - 0.026 * S, -0.018 * S],
        [L.rFrontWheel - 0.026 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const stemSleeveGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.022 * S, 0.075 * S], [0, 0.075 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * L.frontWheelX;
        const stemZ = L.frontAxleZ + 0.022 * S;
        const forkTopY = 0.205 * S;

        const sleeve = makeMesh(`wc_caster_sleeve_${tag}`, stemSleeveGeo, matDarkMetal);
        sleeve.position.set(cx, forkTopY - 0.01 * S, stemZ);
        animGroup.add(sleeve);

        // Twin-prong caster fork angling back to caster axle
        for (const fSgn of [-1, 1]) {
            makeStrutBetween(
                `wc_caster_fork_${tag}_${fSgn > 0 ? 'o' : 'i'}`,
                [cx + fSgn * 0.018 * S, forkTopY, stemZ],
                [cx + fSgn * 0.022 * S, L.rFrontWheel, L.frontAxleZ],
                0.0075 * S, matChrome, { parent: animGroup, embed: 0.012 * S }
            );
        }
        makeStrutBetween(
            `wc_caster_axle_${tag}`,
            [cx - 0.026 * S, L.rFrontWheel, L.frontAxleZ],
            [cx + 0.026 * S, L.rFrontWheel, L.frontAxleZ],
            0.0065 * S, matDarkMetal, { parent: animGroup, embed: 0.006 * S }
        );

        const cfPivot = markNamedPart(mountPivotAtLocal(`wheel_f${tag}_pivot`, animGroup, [cx, L.rFrontWheel, L.frontAxleZ], {
            role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const cTire = makeMesh(`wc_caster_tire_${tag}`, casterTireGeo, matRubber);
        cTire.rotation.y = Math.PI * 0.5;
        const cHub = makeMesh(`wc_caster_hub_${tag}`, casterHubGeo, matFrame);
        cHub.rotation.z = Math.PI * 0.5;
        cfPivot.add(cTire, cHub);
    }
    casterTireGeo.dispose(); casterHubGeo.dispose(); stemSleeveGeo.dispose();

    // 5. Articulated Flip-Up Footrests (footrest_l_pivot, footrest_r_pivot)
    const footFlipRad = openAmount * (78 * Math.PI / 180);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.frameHalfW;
        const hangerX = sgn * (L.seatW * 0.44);

        // Curved front legrest hanger descending from front frame tube
        const hangerPts = [
            [fx, L.seatY - 0.04 * S, L.seatD * 0.5 + 0.02 * S],
            [hangerX, L.seatY - 0.14 * S, L.frontAxleZ + 0.07 * S],
            [hangerX, L.footrestY, L.footrestZ]
        ];
        const hanger = makeMesh(`wc_legrest_hanger_${tag}`, makeTaperedTube(hangerPts, 0.011 * S, 16, 8, { capEnds: true }), matChrome);
        animGroup.add(hanger);

        const fPivot = markNamedPart(mountPivotAtLocal(`footrest_${tag}_pivot`, animGroup, [hangerX, L.footrestY, L.footrestZ], {
            role: 'footrest_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: sgn > 0 ? { z: [0, 82] } : { z: [-82, 0] }, defaultOpenRatio: openAmount
        }));
        const fOff = makeOffsetGroup(fPivot, `footrest_${tag}_offset`, { rot: [0, 0, sgn * footFlipRad] });

        const plateW = L.seatW * 0.38;
        const plateD = 0.145 * S;
        const footPlate = makeMesh(
            `wc_footplate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(plateW, 0.018 * S, plateD, 0.006 * S, 2, 2.5)),
            matDarkMetal
        );
        footPlate.position.set(-sgn * (plateW * 0.5 - 0.01 * S), 0, 0.02 * S);

        const footTread = makeMesh(
            `wc_footplate_tread_${tag}`,
            makeRoundedBox(plateW * 0.82, 0.006 * S, plateD * 0.78, 0.003 * S, 1, 2.6),
            matRubber
        );
        footTread.position.set(-sgn * (plateW * 0.5 - 0.01 * S), 0.010 * S, 0.02 * S);

        const heelLoop = makeMesh(
            `wc_heel_loop_${tag}`,
            makeRoundedBox(plateW * 0.76, 0.042 * S, 0.010 * S, 0.004 * S, 1, 2.5),
            matRubber
        );
        heelLoop.position.set(-sgn * (plateW * 0.5 - 0.01 * S), 0.024 * S, -plateD * 0.44 + 0.02 * S);
        fOff.add(footPlate, footTread, heelLoop);
    }

    // 6. Articulated Parking Brake Lever (lever_pivot — hinge_mechanism baseline)
    const brakeX = -L.frameHalfW - 0.018 * S;
    const brakeY = L.seatY - 0.042 * S;
    const brakeZ = L.rearAxleZ + L.rRearWheel + 0.016 * S;
    const brakeMount = makeMesh(
        'wc_brake_clamp',
        makeRoundedBox(0.034 * S, 0.044 * S, 0.048 * S, 0.006 * S, 2, 2.5),
        matDarkMetal
    );
    brakeMount.position.set(brakeX + 0.012 * S, brakeY, brakeZ);
    animGroup.add(brakeMount);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [brakeX, brakeY, brakeZ], {
        role: 'brake_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-40, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_engage_offset', { rot: [-openAmount * (34 * Math.PI / 180), 0, 0] });
    makeStrutBetween('wc_brake_arm', [0, 0, 0], [-0.012 * S, 0.13 * S, 0.055 * S], 0.0075 * S, matChrome, { parent: leverOff, embed: 0.008 * S });
    const leverKnobGeo = makeLatheProfile([
        [0, 0], [0.013 * S, 0.004 * S], [0.015 * S, 0.045 * S], [0.012 * S, 0.058 * S], [0, 0.060 * S]
    ], 10);
    const leverKnob = makeMesh('wc_brake_knob', leverKnobGeo, matAccent);
    leverKnob.position.set(-0.012 * S, 0.125 * S, 0.052 * S);
    leverKnob.rotation.x = 0.38;
    const brakeShoe = makeMesh('wc_brake_shoe', makeRoundedBox(0.022 * S, 0.032 * S, 0.024 * S, 0.005 * S, 1, 2.5), matRubber);
    brakeShoe.position.set(-0.034 * S, -0.028 * S, -0.022 * S);
    leverOff.add(leverKnob, brakeShoe);
    leverKnobGeo.dispose();

    // 7. Optional Asymmetric Hero Accent: Rear-Mounted Telescoping IV Pole & Saline Bag
    if (L.hasIvPole) {
        const ivX = L.frameHalfW + 0.016 * S;
        const ivZ = L.backZ - 0.026 * S;
        const ivBaseY = 0.25 * S;
        const ivTopY = 1.58 * S;

        for (const cy of [0.36 * S, 0.78 * S]) {
            const clampBlk = makeMesh(
                `wc_iv_clamp_${cy > 0.5 * S ? 'top' : 'bot'}`,
                makeRoundedBox(0.046 * S, 0.034 * S, 0.052 * S, 0.006 * S, 2, 2.5),
                matDarkMetal
            );
            clampBlk.position.set(L.frameHalfW + 0.008 * S, cy, L.backZ - 0.012 * S);
            animGroup.add(clampBlk);
        }

        const poleGeo = makeLatheProfile([
            [0, ivBaseY], [0.012 * S, ivBaseY], [0.012 * S, 0.96 * S],
            [0.016 * S, 0.96 * S], [0.016 * S, 1.00 * S],
            [0.0085 * S, 1.00 * S], [0.0085 * S, ivTopY], [0, ivTopY]
        ], 10);
        const ivPole = markNamedPart(makeMesh('wc_iv_pole', poleGeo, matChrome));
        ivPole.position.set(ivX, 0, ivZ);
        animGroup.add(ivPole);
        poleGeo.dispose();

        // Twin curved S-hooks at pole crown
        for (const hSgn of [-1, 1]) {
            const hookPts = [
                [ivX, ivTopY - 0.01 * S, ivZ],
                [ivX + hSgn * 0.045 * S, ivTopY + 0.025 * S, ivZ],
                [ivX + hSgn * 0.075 * S, ivTopY - 0.015 * S, ivZ],
                [ivX + hSgn * 0.062 * S, ivTopY - 0.035 * S, ivZ]
            ];
            const hook = makeMesh(`wc_iv_hook_${hSgn > 0 ? 'l' : 'r'}`, makeTaperedTube(hookPts, 0.0045 * S, 12, 6, { capEnds: true }), matChrome);
            animGroup.add(hook);
        }

        // Translucent saline bag + inner fluid core + drip tube on outer hook
        const bagX = ivX + 0.068 * S;
        const bagY = ivTopY - 0.135 * S;
        const ivBag = markNamedPart(makeMesh(
            'wc_iv_saline_bag',
            makeRoundedBox(0.088 * S, 0.148 * S, 0.038 * S, 0.016 * S, 2, 2.3),
            matGlass
        ));
        ivBag.position.set(bagX, bagY, ivZ);

        const ivFluid = makeMesh(
            'wc_iv_saline_fluid',
            makeRoundedBox(0.072 * S, 0.092 * S, 0.024 * S, 0.010 * S, 2, 2.3),
            matFluid
        );
        ivFluid.position.set(bagX, bagY - 0.020 * S, ivZ);

        const dripChamber = makeMesh(
            'wc_iv_drip_chamber',
            makeRoundedBox(0.018 * S, 0.052 * S, 0.018 * S, 0.008 * S, 2, 2.4),
            matGlass
        );
        dripChamber.position.set(bagX, bagY - 0.098 * S, ivZ);

        const tubePts = [
            [bagX, bagY - 0.12 * S, ivZ],
            [bagX - 0.015 * S, bagY - 0.30 * S, ivZ + 0.02 * S],
            [ivX + 0.02 * S, 0.92 * S, ivZ + 0.01 * S],
            [ivX + 0.01 * S, 0.78 * S, ivZ + 0.02 * S]
        ];
        const ivTube = makeMesh('wc_iv_tube', makeTaperedTube(tubePts, 0.0038 * S, 14, 6, { capEnds: true }), matGlow);
        animGroup.add(ivBag, ivFluid, dripChamber, ivTube);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatY + L.seatThick * 0.5, 0.01 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('interior_socket', animGroup, [0, backMidY - 0.03 * S, L.backZ - 0.03 * S], [0, Math.PI, 0], {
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