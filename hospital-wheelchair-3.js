// Asset: hospital_wheelchair | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Blueprint: Clinical chrome-tube folding wheelchair with spoke drive wheels, handrims,
// swivel casters, hinged flip-up footrests, rear chart pouch, and optional IV drip stand.

export const meta = {
    id: 'hospital_wheelchair',
    name: 'Hospital Wheelchair',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'medical_mobility', 'hinged_footrest', 'wheel_lock'],
    sceneTags: ['hospital', 'clinic', 'medical', 'wheelchair', 'chair', 'seating', 'furniture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_blue', options: ['clinical_blue', 'sterile_mint', 'tactical_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.48, min: 0.42, max: 0.56, step: 0.02 },
        hasIvPole: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ward Standard Wheelchair', values: { colorway: 'clinical_blue', accentColor: '', seatWidth: 0.48, hasIvPole: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Transit Chair', values: { colorway: 'sterile_mint', accentColor: '', seatWidth: 0.42, hasIvPole: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Bariatric IV Transfer', values: { colorway: 'tactical_slate', accentColor: '', seatWidth: 0.56, hasIvPole: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Ward Chair', values: { colorway: 'clinical_blue', accentColor: '#00E5FF', seatWidth: 0.48, hasIvPole: true, openAmount: 0.4, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Mint Rehab Flip-Up', values: { colorway: 'sterile_mint', accentColor: '#FF9E2C', seatWidth: 0.50, hasIvPole: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hospital_patient_bed', 'medical_iv_drip_stand', 'hospital_crash_cart', 'clinic_examination_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_blue', 'sterile_mint', 'tactical_slate'], 'clinical_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.42, 0.56, 0.48);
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
        clinical_blue: {
            vinyl: '#2B6299', trim: '#1E4670', frame: '#C6D2DC', darkMetal: '#333B46',
            rubber: '#262B32', accent: '#D9414B', fluid: '#6CE0F5', glow: '#00E5FF'
        },
        sterile_mint: {
            vinyl: '#338577', trim: '#235F55', frame: '#CFD9E0', darkMetal: '#38414C',
            rubber: '#292F36', accent: '#E67E22', fluid: '#7EF0D8', glow: '#4CFFB8'
        },
        tactical_slate: {
            vinyl: '#46505E', trim: '#2C333D', frame: '#B2BEC9', darkMetal: '#262C34',
            rubber: '#20242A', accent: '#C93B4B', fluid: '#7AC8F5', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.44 * S,
        seatY: 0.48 * S,
        seatThick: 0.056 * S,
        seatZ: 0.02 * S,
        frameHalfW: (seatWidth * 0.5 + 0.024) * S,
        railY: 0.414 * S,
        lowerRailY: 0.215 * S,
        frontZ: 0.25 * S,
        rearPostZ: -0.185 * S,
        backTopY: 0.91 * S,
        backTopZ: -0.225 * S,
        armY: 0.695 * S,
        rRearWheel: 0.30 * S,
        rRearTireTube: 0.022 * S,
        rHandrim: 0.248 * S,
        rHandrimTube: 0.010 * S,
        rearWheelX: (seatWidth * 0.5 + 0.082) * S,
        rearWheelZ: -0.14 * S,
        rCaster: 0.095 * S,
        rCasterTube: 0.016 * S,
        casterZ: 0.25 * S,
        rFrameTube: 0.0135 * S,
        footHingeY: 0.125 * S,
        footHingeZ: 0.365 * S,
        hasIvPole,
        openAmount
    });

    const matVinyl = makeMat('mat_wc_vinyl', 'primary_surface', {
        color: pal.vinyl, roughness: 0.68, metalness: 0.02, microKind: 'leather', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_wc_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFrame = makeMat('mat_wc_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, weathering: 'none'
    });
    const matDarkMetal = makeMat('mat_wc_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80
    });
    const matRubber = makeMat('mat_wc_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matGrip = makeMat('mat_wc_grip', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matAccent = makeMat('mat_wc_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.42, metalness: 0.08
    });
    const matIvGlass = makeMat('mat_wc_iv_glass', 'glass_clear', {
        color: '#D4F2FF', roughness: 0.10, metalness: 0.06,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matIvFluid = makeMat('mat_wc_iv_fluid', 'primary_surface', {
        color: pal.fluid, roughness: 0.14, metalness: 0.05
    });
    const matGlow = makeMat('mat_wc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalPlaque = makeCanvasDecal('wc_ward_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F3F7FA';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B6299';
        ctx.lineWidth = Math.round(h * 0.06);
        ctx.strokeRect(h * 0.06, h * 0.06, w - h * 0.12, h - h * 0.12);
        const cx = h * 0.48, cy = h * 0.50, arm = h * 0.26, bar = h * 0.09;
        ctx.fillStyle = '#D9414B';
        ctx.fillRect(cx - bar, cy - arm, bar * 2, arm * 2);
        ctx.fillRect(cx - arm, cy - bar, arm * 2, bar * 2);
        ctx.fillStyle = '#1E2A38';
        ctx.font = `700 ${Math.round(h * 0.24)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('WARD 04 · MOBILITY', h * 0.92, h * 0.36, w - h * 1.08);
        ctx.fillStyle = '#526274';
        ctx.font = `600 ${Math.round(h * 0.17)}px monospace`;
        ctx.fillText('UNIT #WC-108  CLEAN', h * 0.92, h * 0.68, w - h * 1.08);
    }, { width: 512, height: 192, roughness: 0.38, metalness: 0.04, transparent: false });

    const decalChart = makeCanvasDecal('wc_chart_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FBF9F4';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2B6299';
        ctx.fillRect(0, 0, w, h * 0.18);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `700 ${Math.round(h * 0.08)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PATIENT TRANSFER', w * 0.5, h * 0.09, w * 0.88);
        ctx.fillStyle = '#C7D3DF';
        for (let i = 0; i < 6; i++) {
            const ly = h * (0.28 + i * 0.105);
            ctx.fillRect(w * 0.12, ly, w * (i % 2 === 0 ? 0.76 : 0.54), h * 0.032);
        }
        ctx.strokeStyle = '#338577';
        ctx.lineWidth = Math.max(3, Math.round(w * 0.02));
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.86);
        ctx.lineTo(w * 0.32, h * 0.86);
        ctx.lineTo(w * 0.40, h * 0.74);
        ctx.lineTo(w * 0.48, h * 0.92);
        ctx.lineTo(w * 0.56, h * 0.86);
        ctx.lineTo(w * 0.86, h * 0.86);
        ctx.stroke();
    }, { width: 256, height: 320, roughness: 0.78, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wc_vinyl) matByName.mat_wc_vinyl.color.set(p.vinyl);
        if (matByName.mat_wc_trim) matByName.mat_wc_trim.color.set(p.trim);
        if (matByName.mat_wc_frame) matByName.mat_wc_frame.color.set(p.frame);
        if (matByName.mat_wc_dark_metal) matByName.mat_wc_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_wc_accent) matByName.mat_wc_accent.color.set(p.accent);
        if (matByName.mat_wc_iv_fluid) matByName.mat_wc_iv_fluid.color.set(p.fluid);
        if (matByName.mat_wc_glow) {
            matByName.mat_wc_glow.color.set(g);
            setDayEmissive(matByName.mat_wc_glow, g, 0.22);
            setNightEmissive(matByName.mat_wc_glow, g, 1.55);
        }
    });

    const chassisGroup = markNamedPart(K.makeGroup('wheelchair_chassis'));
    animGroup.add(chassisGroup);

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

    // 1. Ergonomic Seat Cushion & Sling Base
    const seatCushion = markNamedPart(makeMesh(
        'wc_seat_cushion',
        makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.020 * S, 3, 2.2),
        matVinyl
    ));
    seatCushion.position.set(0, L.seatY - L.seatThick * 0.5, L.seatZ);
    const seatSling = makeMesh(
        'wc_seat_sling',
        makeRoundedBox(L.seatW + 0.024 * S, 0.016 * S, L.seatD - 0.02 * S, 0.006 * S, 1, smoothVal),
        matTrim
    );
    seatSling.position.set(0, L.railY + 0.006 * S, L.seatZ);
    chassisGroup.add(seatCushion, seatSling);

    // 2. Contoured Reclined Backrest & Rear Chart Pocket
    const backTilt = -0.10;
    const backCenterY = 0.695 * S;
    const backCenterZ = -0.205 * S;
    const backrest = markNamedPart(makeMesh(
        'wc_backrest_pad',
        makeRoundedBox(L.seatW - 0.016 * S, 0.39 * S, 0.052 * S, 0.020 * S, 3, 2.2),
        matVinyl
    ));
    backrest.position.set(0, backCenterY, backCenterZ);
    backrest.rotation.x = backTilt;
    chassisGroup.add(backrest);

    const backTrimTop = makeMesh(
        'wc_backrest_top_trim',
        makeRoundedBox(L.seatW + 0.028 * S, 0.032 * S, 0.058 * S, 0.010 * S, 2, smoothVal),
        matTrim
    );
    backTrimTop.position.set(0, backCenterY + 0.185 * S, backCenterZ - 0.018 * S);
    backTrimTop.rotation.x = backTilt;
    chassisGroup.add(backTrimTop);

    // Rear Chart Pocket + Clipped Medical Chart (BACK 3/4 polish)
    const rearPocket = markNamedPart(makeMesh(
        'wc_rear_chart_pocket',
        makeRecessedPanel(L.seatW * 0.72, 0.21 * S, 0.036 * S, 0.018 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }),
        matTrim
    ));
    rearPocket.position.set(0, backCenterY - 0.035 * S, backCenterZ - 0.044 * S);
    rearPocket.rotation.x = backTilt;
    chassisGroup.add(rearPocket);

    const chartBoard = makeMesh(
        'wc_patient_clipboard',
        makeRoundedBox(0.16 * S, 0.20 * S, 0.012 * S, 0.004 * S, 1, 2.5),
        matDarkMetal
    );
    chartBoard.position.set(0.025 * S, backCenterY + 0.015 * S, backCenterZ - 0.050 * S);
    chartBoard.rotation.set(backTilt, 0, -0.04);
    chassisGroup.add(chartBoard);
    mountSurfaceDecal('wc_chart_face', chartBoard, decalChart, [0.135 * S, 0.17 * S], {
        face: '-z', surfaceOffset: 0.0035 * S, conformToSurface: 'auto'
    });

    const chartClip = makeMesh(
        'wc_clipboard_clip',
        makeRoundedBox(0.058 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.5),
        matFrame
    );
    chartClip.position.set(0.028 * S, backCenterY + 0.105 * S, backCenterZ - 0.062 * S);
    chartClip.rotation.set(backTilt, 0, -0.04);
    chassisGroup.add(chartClip);

    // Rear Ward Emblem Plaque mounted cleanly above pocket
    const plaqueFrame = makeMesh(
        'wc_ward_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.072 * S, 0.014 * S, 0.005 * S, 1, 2.5)),
        matFrame
    );
    mountOnBounds(plaqueFrame, backrest, '-z', -0.002 * S, [0, 0.135 * S, 0], chassisGroup);
    plaqueFrame.rotation.x = backTilt;
    mountSurfaceDecal('wc_ward_plaque_face', plaqueFrame, decalPlaque, [0.172 * S, 0.058 * S], {
        face: '-z', surfaceOffset: 0.0035 * S, conformToSurface: 'auto'
    });

    // Rear Under-Bar Night Safety LED Strip (localized <= 5% surface area)
    const ledBarHost = makeMesh(
        'wc_rear_led_housing',
        makeRoundedBox(L.seatW * 0.42, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5),
        matDarkMetal
    );
    ledBarHost.position.set(0, L.railY - 0.018 * S, L.rearPostZ - 0.010 * S);
    const ledStrip = makeMesh(
        'wc_rear_led_strip',
        makeRoundedBox(L.seatW * 0.34, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.4),
        matGlow,
        false
    );
    ledStrip.position.set(0, L.railY - 0.018 * S, L.rearPostZ - 0.021 * S);
    chassisGroup.add(ledBarHost, ledStrip);

    // 3. Tubular Side Frames, Push Handles, Armrests & Anti-Tip Stabilizers
    const gripGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.018 * S, 0.018 * S], [0.017 * S, 0.105 * S],
        [0.019 * S, 0.118 * S], [0.014 * S, 0.128 * S], [0, 0.128 * S]
    ], lodSeg(12, 8));

    const casterHeadGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.016 * S], [0.020 * S, 0.072 * S],
        [0.023 * S, 0.082 * S], [0, 0.082 * S]
    ], lodSeg(12, 8));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.frameHalfW;

        // Upper seat rail, lower frame rail, front vertical post, rear backrest cane
        makeStrutBetween(`wc_seat_rail_${tag}`, [fx, L.railY, L.rearPostZ], [fx, L.railY, L.frontZ], L.rFrameTube, matFrame, { parent: chassisGroup, embed: 0.014 * S });
        makeStrutBetween(`wc_lower_rail_${tag}`, [fx, L.lowerRailY, L.rearWheelZ], [fx, L.lowerRailY, L.frontZ], L.rFrameTube, matFrame, { parent: chassisGroup, embed: 0.014 * S });
        makeStrutBetween(`wc_front_post_${tag}`, [fx, L.lowerRailY, L.frontZ], [fx, L.railY, L.frontZ], L.rFrameTube, matFrame, { parent: chassisGroup, embed: 0.016 * S });
        makeStrutBetween(`wc_rear_post_low_${tag}`, [fx, L.lowerRailY, L.rearWheelZ], [fx, L.railY, L.rearPostZ], L.rFrameTube, matFrame, { parent: chassisGroup, embed: 0.016 * S });
        makeStrutBetween(`wc_back_cane_${tag}`, [fx, L.railY, L.rearPostZ], [fx, L.backTopY, L.backTopZ], L.rFrameTube, matFrame, { parent: chassisGroup, embed: 0.016 * S });

        // Curved push handle bar + knurled rubber grip
        const handlePts = [
            [fx, L.backTopY - 0.01 * S, L.backTopZ],
            [fx, L.backTopY + 0.022 * S, L.backTopZ - 0.035 * S],
            [fx, L.backTopY + 0.018 * S, L.backTopZ - 0.145 * S]
        ];
        const handleBar = makeMesh(`wc_push_handle_${tag}`, makeTaperedTube(handlePts, L.rFrameTube * 0.94, lodSeg(10, 6), lodSeg(8, 6)), matFrame);
        chassisGroup.add(handleBar);

        const grip = markNamedPart(makeMesh(`wc_push_grip_${tag}`, gripGeo, matGrip));
        grip.position.set(fx, L.backTopY + 0.018 * S, L.backTopZ - 0.048 * S);
        grip.rotation.x = -Math.PI * 0.5;
        chassisGroup.add(grip);

        // Tubular Armrest Frame + Padded Vinyl Armrest + Side Clothing Guard
        const armFrontPost = makeStrutBetween(`wc_arm_post_f_${tag}`, [fx, L.railY, 0.20 * S], [fx, L.armY - 0.02 * S, 0.20 * S], L.rFrameTube * 0.85, matFrame, { parent: chassisGroup, embed: 0.014 * S });
        const armTopBar = makeStrutBetween(`wc_arm_bar_${tag}`, [fx, L.armY - 0.02 * S, 0.20 * S], [fx, L.armY - 0.02 * S, L.rearPostZ - 0.015 * S], L.rFrameTube * 0.85, matFrame, { parent: chassisGroup, embed: 0.014 * S });
        const armRearPost = makeStrutBetween(`wc_arm_post_r_${tag}`, [fx, L.railY, L.rearPostZ], [fx, L.armY - 0.02 * S, L.rearPostZ - 0.015 * S], L.rFrameTube * 0.85, matFrame, { parent: chassisGroup, embed: 0.014 * S });
        void armFrontPost; void armTopBar; void armRearPost;

        const armPad = markNamedPart(makeMesh(
            `wc_armrest_pad_${tag}`,
            makeRoundedBox(0.056 * S, 0.034 * S, 0.34 * S, 0.014 * S, 2, 2.3),
            matVinyl
        ));
        armPad.position.set(fx, L.armY, 0.02 * S);
        const sideGuard = makeMesh(
            `wc_side_guard_${tag}`,
            makeRoundedBox(0.014 * S, 0.16 * S, 0.30 * S, 0.006 * S, 1, 2.5),
            matDarkMetal
        );
        sideGuard.position.set(fx - sgn * 0.008 * S, L.railY + 0.105 * S, -0.02 * S);
        chassisGroup.add(armPad, sideGuard);

        // Footrest Hanger Tube (front downtube curving forward to footrest hinge)
        makeStrutBetween(
            `wc_foot_hanger_${tag}`,
            [fx, L.railY - 0.01 * S, L.frontZ],
            [fx, L.footHingeY, L.footHingeZ],
            L.rFrameTube * 0.90,
            matFrame,
            { parent: chassisGroup, embed: 0.015 * S }
        );
        makeStrutBetween(
            `wc_foot_brace_${tag}`,
            [fx, L.lowerRailY, L.frontZ],
            [fx, L.footHingeY + 0.04 * S, L.footHingeZ - 0.02 * S],
            L.rFrameTube * 0.72,
            matDarkMetal,
            { parent: chassisGroup, embed: 0.014 * S }
        );

        // Rear Anti-Tipper Stabilizer Bar + Small Rubber Roller
        makeStrutBetween(
            `wc_antitip_bar_${tag}`,
            [fx, L.lowerRailY, L.rearWheelZ],
            [fx, 0.058 * S, -0.34 * S],
            L.rFrameTube * 0.72,
            matDarkMetal,
            { parent: chassisGroup, embed: 0.016 * S }
        );
        const tipRoller = makeMesh(
            `wc_antitip_roller_${tag}`,
            new THREE.TorusGeometry(0.022 * S, 0.009 * S, 6, 12),
            matRubber
        );
        tipRoller.rotation.y = Math.PI * 0.5;
        tipRoller.position.set(fx, 0.050 * S, -0.348 * S);
        chassisGroup.add(tipRoller);

        // Front Caster Steering Head + Twin Fork Arms
        const casterHead = makeMesh(`wc_caster_head_${tag}`, casterHeadGeo, matDarkMetal);
        casterHead.position.set(fx, L.lowerRailY - 0.045 * S, L.casterZ);
        chassisGroup.add(casterHead);

        for (const fSgn of [-1, 1]) {
            makeStrutBetween(
                `wc_caster_fork_${tag}_${fSgn > 0 ? 'o' : 'i'}`,
                [fx + fSgn * 0.018 * S, L.lowerRailY - 0.036 * S, L.casterZ],
                [fx + fSgn * 0.024 * S, L.rCaster, L.casterZ - 0.012 * S],
                0.008 * S,
                matFrame,
                { parent: chassisGroup, embed: 0.010 * S }
            );
        }
        makeStrutBetween(
            `wc_caster_axle_${tag}`,
            [fx - 0.028 * S, L.rCaster, L.casterZ - 0.012 * S],
            [fx + 0.028 * S, L.rCaster, L.casterZ - 0.012 * S],
            0.007 * S,
            matDarkMetal,
            { parent: chassisGroup, embed: 0.004 * S }
        );

        // Rear Wheel Axle Housing & Shaft (bridges frame post to wheel hub cleanly)
        makeStrutBetween(
            `wc_rear_axle_shaft_${tag}`,
            [fx, L.rRearWheel, L.rearWheelZ],
            [sgn * L.rearWheelX, L.rRearWheel, L.rearWheelZ],
            0.016 * S,
            matDarkMetal,
            { parent: chassisGroup, embed: 0.018 * S }
        );
        const axleBracket = makeMesh(
            `wc_axle_bracket_${tag}`,
            makeRoundedBox(0.038 * S, 0.085 * S, 0.056 * S, 0.008 * S, 1, 2.5),
            matDarkMetal
        );
        axleBracket.position.set(fx, L.rRearWheel, L.rearWheelZ);
        chassisGroup.add(axleBracket);
    }
    gripGeo.dispose();
    casterHeadGeo.dispose();

    // 4. Under-Seat Folding X Cross-Brace & Rear Push Cross-Bar (offset in Z to prevent coplanar overlap)
    makeStrutBetween(
        'wc_xbrace_a',
        [-L.frameHalfW, L.lowerRailY, 0.035 * S],
        [L.frameHalfW, L.railY - 0.01 * S, 0.035 * S],
        L.rFrameTube * 0.88,
        matDarkMetal,
        { parent: chassisGroup, embed: 0.016 * S }
    );
    makeStrutBetween(
        'wc_xbrace_b',
        [L.frameHalfW, L.lowerRailY, 0.005 * S],
        [-L.frameHalfW, L.railY - 0.01 * S, 0.005 * S],
        L.rFrameTube * 0.88,
        matDarkMetal,
        { parent: chassisGroup, embed: 0.016 * S }
    );
    const xPivotBolt = makeMesh(
        'wc_xbrace_pivot_bolt',
        makeRoundedBox(0.034 * S, 0.034 * S, 0.052 * S, 0.010 * S, 1, 2.5),
        matFrame
    );
    xPivotBolt.position.set(0, (L.lowerRailY + L.railY) * 0.5, 0.020 * S);
    chassisGroup.add(xPivotBolt);

    makeStrutBetween(
        'wc_rear_crossbar',
        [-L.frameHalfW, L.railY - 0.018 * S, L.rearPostZ],
        [L.frameHalfW, L.railY - 0.018 * S, L.rearPostZ],
        L.rFrameTube * 0.82,
        matDarkMetal,
        { parent: chassisGroup, embed: 0.016 * S }
    );

    // 5. Wheel Brake Lock Lever (`lever_pivot` — satisfies hinge_mechanism primary contract)
    const brakeMountPos = [-L.frameHalfW - 0.022 * S, L.railY - 0.035 * S, 0.145 * S];
    const brakeClamp = makeMesh(
        'wc_brake_clamp_r',
        makeRoundedBox(0.036 * S, 0.044 * S, 0.048 * S, 0.008 * S, 1, 2.5),
        matDarkMetal
    );
    brakeClamp.position.set(brakeMountPos[0] + 0.012 * S, brakeMountPos[1], brakeMountPos[2]);
    chassisGroup.add(brakeClamp);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', chassisGroup, brakeMountPos, {
        role: 'wheel_lock_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-48, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_lock_offset', { rot: [-openAmount * 0.72, 0, 0] });
    makeStrutBetween('wc_brake_lever_stem', [0, 0, 0], [0, 0.115 * S, 0.035 * S], 0.008 * S, matFrame, { parent: leverOff, embed: 0.008 * S });
    const leverKnob = makeMesh(
        'wc_brake_lever_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.068 * S, 0.028 * S, 0.009 * S, 2, 2.4)),
        matAccent
    );
    leverKnob.position.set(0, 0.132 * S, 0.040 * S);
    leverOff.add(leverKnob);

    // Left mirror brake clamp (static companion)
    const brakeClampL = makeMesh(
        'wc_brake_clamp_l',
        makeRoundedBox(0.036 * S, 0.044 * S, 0.048 * S, 0.008 * S, 1, 2.5),
        matDarkMetal
    );
    brakeClampL.position.set(L.frameHalfW + 0.010 * S, L.railY - 0.035 * S, 0.145 * S);
    const brakeKnobL = makeMesh(
        'wc_brake_handle_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.068 * S, 0.028 * S, 0.009 * S, 2, 2.4)),
        matAccent
    );
    brakeKnobL.position.set(L.frameHalfW + 0.022 * S, L.railY + 0.095 * S, 0.180 * S);
    chassisGroup.add(brakeClampL, brakeKnobL);
    makeStrutBetween('wc_brake_stem_l', [L.frameHalfW + 0.022 * S, L.railY - 0.035 * S, 0.145 * S], [L.frameHalfW + 0.022 * S, L.railY + 0.080 * S, 0.176 * S], 0.008 * S, matFrame, { parent: chassisGroup, embed: 0.008 * S });

    // 6. Articulated Flip-Up Footrests (`footrest_l_pivot`, `footrest_r_pivot`)
    const plateW = L.frameHalfW - 0.028 * S;
    const plateD = 0.155 * S;
    const plateH = 0.018 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fp = markNamedPart(mountPivotAtLocal(
            `footrest_${tag}_pivot`,
            chassisGroup,
            [sgn * L.frameHalfW, L.footHingeY, L.footHingeZ],
            {
                role: 'footrest_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
                limitsDeg: sgn > 0 ? { z: [-85, 0] } : { z: [0, 85] },
                defaultOpenRatio: openAmount
            }
        ));
        const flipAngle = sgn > 0 ? -openAmount * 1.32 : openAmount * 1.32;
        const fOff = makeOffsetGroup(fp, `footrest_${tag}_offset`, { rot: [0, 0, flipAngle] });

        const hingeBarrel = makeMesh(
            `wc_foot_hinge_${tag}`,
            makeRoundedBox(0.028 * S, 0.034 * S, 0.056 * S, 0.008 * S, 1, 2.5),
            matDarkMetal
        );
        hingeBarrel.position.set(0, 0, 0);
        const footPlate = markNamedPart(makeMesh(
            `wc_footplate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.007 * S, 2, 2.5)),
            matDarkMetal
        ));
        footPlate.position.set(-sgn * (plateW * 0.5 + 0.008 * S), -0.004 * S, 0.045 * S);

        const treadPad = makeMesh(
            `wc_footplate_tread_${tag}`,
            makeRoundedBox(plateW - 0.022 * S, 0.007 * S, plateD - 0.022 * S, 0.003 * S, 1, 2.5),
            matRubber
        );
        treadPad.position.set(-sgn * (plateW * 0.5 + 0.008 * S), plateH * 0.5 + 0.001 * S, 0.045 * S);

        const heelLoop = makeMesh(
            `wc_heel_loop_${tag}`,
            makeRoundedBox(plateW - 0.03 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.5),
            matTrim
        );
        heelLoop.position.set(-sgn * (plateW * 0.5 + 0.008 * S), 0.020 * S, -0.028 * S);

        fOff.add(hingeBarrel, footPlate, treadPad, heelLoop);
    }

    // 7. Rear 24" Spoked Drive Wheels with Handrims (`wheel_rl_pivot`, `wheel_rr_pivot`)
    const rearTireGeo = new THREE.TorusGeometry(L.rRearWheel - L.rRearTireTube, L.rRearTireTube, lodSeg(10, 6), lodSeg(24, 14));
    rearTireGeo.rotateY(Math.PI * 0.5);
    const rearRimGeo = new THREE.TorusGeometry(L.rRearWheel - L.rRearTireTube * 1.75, 0.011 * S, lodSeg(8, 6), lodSeg(24, 14));
    rearRimGeo.rotateY(Math.PI * 0.5);
    const handrimGeo = new THREE.TorusGeometry(L.rHandrim, L.rHandrimTube, lodSeg(8, 6), lodSeg(22, 12));
    handrimGeo.rotateY(Math.PI * 0.5);
    const rearHubGeo = makeLatheProfile([
        [0, -0.034 * S], [0.034 * S, -0.034 * S], [0.040 * S, -0.018 * S],
        [0.040 * S, 0.018 * S], [0.034 * S, 0.034 * S], [0, 0.034 * S]
    ], lodSeg(14, 8));
    rearHubGeo.rotateZ(-Math.PI * 0.5);

    const spokeCount = 8;
    const rRimInner = L.rRearWheel - L.rRearTireTube * 1.85;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'rl' : 'rr';
        const wp = markNamedPart(mountPivotAtLocal(
            `wheel_${tag}_pivot`,
            chassisGroup,
            [sgn * L.rearWheelX, L.rRearWheel, L.rearWheelZ],
            { role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] } }
        ));

        const tire = markNamedPart(makeMesh(`wc_rear_tire_${tag}`, rearTireGeo, matRubber));
        const rim = makeMesh(`wc_rear_rim_${tag}`, rearRimGeo, matFrame);
        const hub = makeMesh(`wc_rear_hub_${tag}`, rearHubGeo, matDarkMetal);
        const hubCap = makeMesh(
            `wc_rear_hubcap_${tag}`,
            makeRoundedBox(0.016 * S, 0.042 * S, 0.042 * S, 0.016 * S, 2, 2.2),
            matAccent
        );
        hubCap.position.set(sgn * 0.032 * S, 0, 0);

        const handrim = makeMesh(`wc_handrim_${tag}`, handrimGeo, matFrame);
        handrim.position.set(sgn * 0.030 * S, 0, 0);
        wp.add(tire, rim, hub, hubCap, handrim);

        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const cy = Math.cos(ang) * rRimInner;
            const cz = Math.sin(ang) * rRimInner;
            const hubOffX = (i % 2 === 0 ? 1 : -1) * 0.016 * S;
            makeStrutBetween(
                `wc_spoke_${tag}_${i}`,
                [hubOffX, 0, 0],
                [0, cy, cz],
                0.0042 * S,
                matFrame,
                { parent: wp, embed: 0.008 * S, radialSeg: 5 }
            );
            if (i % 2 === 0) {
                const standY = Math.cos(ang) * L.rHandrim;
                const standZ = Math.sin(ang) * L.rHandrim;
                makeStrutBetween(
                    `wc_handrim_tab_${tag}_${i}`,
                    [0, Math.cos(ang) * rRimInner, Math.sin(ang) * rRimInner],
                    [sgn * 0.030 * S, standY, standZ],
                    0.0055 * S,
                    matDarkMetal,
                    { parent: wp, embed: 0.006 * S, radialSeg: 5 }
                );
            }
        }
    }
    rearTireGeo.dispose();
    rearRimGeo.dispose();
    handrimGeo.dispose();
    rearHubGeo.dispose();

    // 8. Front 8" Swivel Caster Wheels (`wheel_fl_pivot`, `wheel_fr_pivot`)
    const casterTireGeo = new THREE.TorusGeometry(L.rCaster - L.rCasterTube, L.rCasterTube, lodSeg(8, 6), lodSeg(18, 12));
    casterTireGeo.rotateY(Math.PI * 0.5);
    const casterHubGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rCaster - L.rCasterTube * 1.4, -0.014 * S],
        [L.rCaster - L.rCasterTube * 1.4, 0.014 * S], [0, 0.016 * S]
    ], lodSeg(12, 8));
    casterHubGeo.rotateZ(-Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'fl' : 'fr';
        const cp = markNamedPart(mountPivotAtLocal(
            `wheel_${tag}_pivot`,
            chassisGroup,
            [sgn * L.frameHalfW, L.rCaster, L.casterZ - 0.012 * S],
            { role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] } }
        ));
        cp.add(
            makeMesh(`wc_caster_tire_${tag}`, casterTireGeo, matRubber),
            makeMesh(`wc_caster_hub_${tag}`, casterHubGeo, matDarkMetal)
        );
    }
    casterTireGeo.dispose();
    casterHubGeo.dispose();

    // 9. Optional Asymmetric Structure: Rear-Right Telescoping IV Drip Stand (`hasIvPole`)
    if (L.hasIvPole) {
        const ivX = -L.frameHalfW - 0.034 * S;
        const ivZ = L.backTopZ - 0.018 * S;
        const ivGroup = markNamedPart(K.makeGroup('wc_iv_pole_assembly'));
        chassisGroup.add(ivGroup);

        // Two mounting clamps bridging the rear-right backrest cane to the IV pole
        for (const [idx, cy] of [0.58 * S, 0.80 * S].entries()) {
            const cz = L.rearPostZ + (L.backTopZ - L.rearPostZ) * ((cy - L.railY) / (L.backTopY - L.railY));
            makeStrutBetween(
                `wc_iv_clamp_arm_${idx}`,
                [-L.frameHalfW, cy, cz],
                [ivX, cy, ivZ],
                0.011 * S,
                matDarkMetal,
                { parent: ivGroup, embed: 0.012 * S }
            );
            const clampKnob = makeMesh(
                `wc_iv_clamp_knob_${idx}`,
                makeRoundedBox(0.022 * S, 0.026 * S, 0.026 * S, 0.008 * S, 1, 2.4),
                matAccent
            );
            clampKnob.position.set(ivX - 0.018 * S, cy, ivZ);
            ivGroup.add(clampKnob);
        }

        // Lower & upper telescoping chrome shafts + locking collar
        makeStrutBetween('wc_iv_pole_lower', [ivX, 0.50 * S, ivZ], [ivX, 1.12 * S, ivZ], 0.0115 * S, matFrame, { parent: ivGroup, embed: 0.010 * S });
        makeStrutBetween('wc_iv_pole_upper', [ivX, 1.10 * S, ivZ], [ivX, 1.56 * S, ivZ], 0.0085 * S, matFrame, { parent: ivGroup, embed: 0.010 * S });
        const lockCollar = makeMesh(
            'wc_iv_lock_collar',
            makeRoundedBox(0.030 * S, 0.044 * S, 0.030 * S, 0.010 * S, 1, 2.5),
            matDarkMetal
        );
        lockCollar.position.set(ivX, 1.11 * S, ivZ);
        ivGroup.add(lockCollar);

        // Twin curved top hooks
        for (const hSgn of [-1, 1]) {
            const hookPts = [
                [ivX, 1.55 * S, ivZ],
                [ivX + hSgn * 0.055 * S, 1.58 * S, ivZ],
                [ivX + hSgn * 0.082 * S, 1.54 * S, ivZ],
                [ivX + hSgn * 0.072 * S, 1.51 * S, ivZ]
            ];
            ivGroup.add(makeMesh(`wc_iv_hook_${hSgn > 0 ? 'l' : 'r'}`, makeTaperedTube(hookPts, 0.0055 * S, lodSeg(10, 6), 6), matFrame));
        }

        // Hanging IV Saline Bag (FrontSide glass pouch + opaque inner fluid + drip chamber)
        const bagX = ivX - 0.078 * S;
        const bagY = 1.38 * S;
        const bagFluid = makeMesh(
            'wc_iv_saline_fluid',
            makeRoundedBox(0.076 * S, 0.135 * S, 0.030 * S, 0.012 * S, 2, 2.2),
            matIvFluid
        );
        bagFluid.position.set(bagX, bagY - 0.014 * S, ivZ);
        const bagPouch = makeMesh(
            'wc_iv_saline_pouch',
            makeRoundedBox(0.092 * S, 0.185 * S, 0.044 * S, 0.016 * S, 2, 2.3),
            matIvGlass,
            false
        );
        bagPouch.position.set(bagX, bagY, ivZ);
        const bagHanger = makeStrutBetween('wc_iv_bag_tab', [bagX, bagY + 0.082 * S, ivZ], [bagX, 1.52 * S, ivZ], 0.0045 * S, matDarkMetal, { parent: ivGroup, embed: 0.008 * S });
        const dripChamber = makeMesh(
            'wc_iv_drip_chamber',
            makeRoundedBox(0.018 * S, 0.048 * S, 0.018 * S, 0.007 * S, 1, 2.4),
            matIvGlass,
            false
        );
        dripChamber.position.set(bagX, bagY - 0.118 * S, ivZ);
        const dripTubePts = [
            [bagX, bagY - 0.138 * S, ivZ],
            [bagX + 0.025 * S, 1.02 * S, ivZ + 0.03 * S],
            [-L.frameHalfW, 0.78 * S, L.backTopZ + 0.02 * S]
        ];
        const dripTube = makeMesh('wc_iv_drip_tube', makeTaperedTube(dripTubePts, 0.0038 * S, lodSeg(10, 6), 5), matIvFluid);
        void bagHanger;
        ivGroup.add(bagFluid, bagPouch, dripChamber, dripTube);
    }

    // 10. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatY, L.seatZ], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', animGroup, [0, L.seatY + 0.01 * S, L.seatZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_1', animGroup, [0, backCenterY + 0.04 * S, backCenterZ - 0.055 * S], [0, Math.PI, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider([seatCushion, seatSling], { name: 'col_wheelchair_seat', type: 'box', parentNode: animGroup, pad: 0.06 * S, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_wheelchair_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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