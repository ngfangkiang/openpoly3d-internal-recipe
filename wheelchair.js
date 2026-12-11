// Asset: wheelchair | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical Mobility Wheelchair (ergonomic_furniture / hinge_mechanism)
// Articulated rear drive wheels, front casters, folding footrests, brake lever, rear chart pocket & optional IV pole.

export const meta = {
    id: 'wheelchair',
    name: 'Clinical Mobility Wheelchair',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_furniture', 'mobility_chair', 'folding_footrest', 'parking_brake'],
    sceneTags: ['wheelchair', 'hospital', 'clinic', 'medical', 'furniture', 'seating', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_teal', options: ['clinical_teal', 'cobalt_hospital', 'graphite_sport'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.46, min: 0.40, max: 0.54, step: 0.02 },
        hasIvPole: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinical Teal Wheelchair',
            values: { colorway: 'clinical_teal', accentColor: '', seatWidth: 0.46, hasIvPole: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Transport Chair',
            values: { colorway: 'cobalt_hospital', accentColor: '', seatWidth: 0.40, hasIvPole: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Wide Bariatric Folded',
            values: { colorway: 'graphite_sport', accentColor: '', seatWidth: 0.54, hasIvPole: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Ward Beacon',
            values: { colorway: 'clinical_teal', accentColor: '#00E5FF', seatWidth: 0.48, hasIvPole: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sport Active Folded',
            values: { colorway: 'graphite_sport', accentColor: '#FF9E2C', seatWidth: 0.44, hasIvPole: false, openAmount: 1.0, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['hospital_bed', 'medical_iv_stand', 'clinic_crash_cart', 'examination_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_teal', 'cobalt_hospital', 'graphite_sport'], 'clinical_teal');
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
        clinical_teal: {
            frame: '#DCE5EC', chrome: '#C4CFD8', cushion: '#2B7A8B',
            guard: '#3A4652', rubber: '#262B32', accent: '#00E5FF', saline: '#CFEFF7'
        },
        cobalt_hospital: {
            frame: '#2E62B8', chrome: '#C8D2DC', cushion: '#253D63',
            guard: '#2E3642', rubber: '#242830', accent: '#44D8FF', saline: '#D6F3FA'
        },
        graphite_sport: {
            frame: '#3B424D', chrome: '#B8C4D0', cushion: '#2D3138',
            guard: '#525B68', rubber: '#20242A', accent: '#FF9E2C', saline: '#CFEFF7'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_teal;
    const glowHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.43 * S,
        seatCenterZ: 0.02 * S,
        seatRailY: 0.435 * S,
        seatTopY: 0.48 * S,
        frameHalfX: (seatWidth * 0.5 + 0.018) * S,
        lowerRailY: 0.23 * S,
        armY: 0.67 * S,
        backTopY: 0.89 * S,
        backBaseZ: -0.195 * S,
        backTopZ: -0.24 * S,
        rRear: 0.29 * S,
        rearAxleZ: -0.165 * S,
        rearWheelX: (seatWidth * 0.5 + 0.072) * S,
        rearTireW: 0.038 * S,
        rHandrim: 0.235 * S,
        rCaster: 0.092 * S,
        casterAxleZ: 0.275 * S,
        casterX: (seatWidth * 0.5 + 0.018) * S,
        rTube: 0.0135 * S,
        footY: 0.125 * S,
        footZ: 0.41 * S,
        footFoldRad: openAmount * (78 * Math.PI / 180),
        brakeRad: openAmount * (34 * Math.PI / 180)
    });

    const matFrame = makeMat('mat_wc_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.34, metalness: 0.36, hdrMetalness: 0.72,
        weathering: roleProfile.weatheringPreset
    });
    const matChrome = makeMat('mat_wc_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92
    });
    const matCushion = makeMat('mat_wc_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matGuard = makeMat('mat_wc_guard', 'secondary_trim', {
        color: pal.guard, roughness: 0.52, metalness: 0.08
    });
    const matRubber = makeMat('mat_wc_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTire = makeMat('mat_wc_tire', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matRim = makeMat('mat_wc_rim', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matSaline = makeMat('mat_wc_saline', 'glass_clear', {
        color: pal.saline, roughness: 0.14, metalness: 0.06,
        transparent: true, opacity: 0.74, depthWrite: false
    });
    const matGlow = makeMat('mat_wc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matChartDecal = makeCanvasDecal('mat_wc_chart_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F4F8FB';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B7A8B';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#D93B4A';
        ctx.fillRect(w * 0.16, h * 0.22, 46, 16);
        ctx.fillRect(w * 0.16 + 15, h * 0.22 - 15, 16, 46);
        ctx.fillStyle = '#1E293B';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('WARD-04', w * 0.42, h * 0.34, w * 0.50);
        ctx.fillStyle = '#475569';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('CLINICAL MOBILITY', w * 0.16, h * 0.62, w * 0.68);
        ctx.fillStyle = '#2B7A8B';
        ctx.fillRect(w * 0.16, h * 0.74, w * 0.68, 12);
    }, { width: 256, height: 160, roughness: 0.55, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_wc_frame) matByName.mat_wc_frame.color.set(p.frame);
        if (matByName.mat_wc_chrome) matByName.mat_wc_chrome.color.set(p.chrome);
        if (matByName.mat_wc_rim) matByName.mat_wc_rim.color.set(p.chrome);
        if (matByName.mat_wc_cushion) matByName.mat_wc_cushion.color.set(p.cushion);
        if (matByName.mat_wc_guard) matByName.mat_wc_guard.color.set(p.guard);
        if (matByName.mat_wc_glow) {
            matByName.mat_wc_glow.color.set(g);
            setDayEmissive(matByName.mat_wc_glow, g, 0.22);
            setNightEmissive(matByName.mat_wc_glow, g, 1.55);
        }
    });

    // 1. Primary Seat Cushion & Contoured Backrest
    const seatBase = markNamedPart(makeMesh(
        'wc_seat_base',
        makeRoundedBox(L.seatW - 0.01 * S, 0.022 * S, L.seatD, 0.008 * S, 2, 2.5),
        matGuard
    ));
    seatBase.position.set(0, L.seatRailY, L.seatCenterZ);
    animGroup.add(seatBase);

    const seatCushion = markNamedPart(makeMesh(
        'wc_seat_cushion',
        makeRoundedBox(L.seatW, 0.056 * S, L.seatD + 0.012 * S, 0.022 * S, 3, 2.2),
        matCushion
    ));
    seatCushion.position.set(0, L.seatTopY - 0.028 * S, L.seatCenterZ + 0.004 * S);
    animGroup.add(seatCushion);

    const backTilt = -0.105;
    const backMidY = 0.685 * S;
    const backMidZ = -0.218 * S;
    const backrestPad = markNamedPart(makeMesh(
        'wc_backrest_pad',
        makeRoundedBox(L.seatW + 0.01 * S, 0.35 * S, 0.048 * S, 0.020 * S, 3, 2.2),
        matCushion
    ));
    backrestPad.position.set(0, backMidY, backMidZ);
    backrestPad.rotation.x = backTilt;
    animGroup.add(backrestPad);

    const lumbarBolster = makeMesh(
        'wc_lumbar_bolster',
        makeRoundedBox(L.seatW - 0.04 * S, 0.095 * S, 0.032 * S, 0.014 * S, 2, 2.2),
        matCushion
    );
    lumbarBolster.position.set(0, 0.565 * S, -0.186 * S);
    lumbarBolster.rotation.x = backTilt;
    animGroup.add(lumbarBolster);

    // Rear Patient Chart Pocket & Hospital Badge (BACK 3/4 polish)
    const rearPocket = markNamedPart(makeMesh(
        'wc_rear_chart_pocket',
        makeRecessedPanel(L.seatW * 0.72, 0.21 * S, 0.034 * S, 0.018 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }),
        matGuard
    ));
    rearPocket.position.set(0, 0.67 * S, backMidZ - 0.036 * S);
    rearPocket.rotation.x = backTilt;
    animGroup.add(rearPocket);

    const badgePlate = makeMesh(
        'wc_rear_badge_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.56, 0.115 * S, 0.012 * S, 0.004 * S, 1, 2.6)),
        matFrame
    );
    badgePlate.position.set(0, 0.675 * S, backMidZ - 0.056 * S);
    badgePlate.rotation.x = backTilt;
    animGroup.add(badgePlate);
    mountSurfaceDecal('wc_rear_badge_decal', badgePlate, matChartDecal, [L.seatW * 0.50, 0.098 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 2. Tubular Chassis Frame, X-Brace Crossbars & Armrests
    makeStrutBetween('wc_xbrace_a', [-L.frameHalfX, L.lowerRailY, -0.025 * S], [L.frameHalfX, L.seatRailY, -0.025 * S], L.rTube * 0.88, matChrome, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('wc_xbrace_b', [L.frameHalfX, L.lowerRailY, 0.025 * S], [-L.frameHalfX, L.seatRailY, 0.025 * S], L.rTube * 0.88, matChrome, { parent: animGroup, embed: 0.014 * S });
    const xPivotBoss = makeMesh('wc_xbrace_pivot_boss', makeRoundedBox(0.044 * S, 0.044 * S, 0.072 * S, 0.012 * S, 2, 2.5), matGuard);
    xPivotBoss.position.set(0, (L.lowerRailY + L.seatRailY) * 0.5, 0);
    animGroup.add(xPivotBoss);

    makeStrutBetween('wc_rear_tie_bar', [-L.frameHalfX, L.lowerRailY, L.backBaseZ], [L.frameHalfX, L.lowerRailY, L.backBaseZ], L.rTube * 0.90, matFrame, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('wc_back_cross_strap', [-L.frameHalfX, 0.835 * S, L.backTopZ], [L.frameHalfX, 0.835 * S, L.backTopZ], L.rTube * 0.78, matChrome, { parent: animGroup, embed: 0.014 * S });

    const gripGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.018 * S, 0.015 * S],
        [0.0165 * S, 0.045 * S], [0.0185 * S, 0.085 * S], [0.016 * S, 0.115 * S],
        [0.012 * S, 0.125 * S], [0, 0.125 * S]
    ], lodSeg(12, 8));

    const capGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.017 * S, 0.032 * S], [0.012 * S, 0.042 * S], [0, 0.042 * S]
    ], lodSeg(10, 6));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.frameHalfX;

        // Side main rails (seat rail, lower rail, rear upright, front downtube)
        makeStrutBetween(`wc_seat_rail_${tag}`, [fx, L.seatRailY, L.backBaseZ], [fx, L.seatRailY, 0.245 * S], L.rTube, matFrame, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween(`wc_lower_rail_${tag}`, [fx, L.lowerRailY, L.backBaseZ], [fx, L.lowerRailY, L.casterAxleZ], L.rTube, matFrame, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween(`wc_rear_upright_${tag}`, [fx, L.lowerRailY, L.backBaseZ], [fx, L.backTopY, L.backTopZ], L.rTube * 1.05, matFrame, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween(`wc_front_post_${tag}`, [fx, L.seatRailY, 0.235 * S], [fx, 0.195 * S, L.casterAxleZ], L.rTube, matFrame, { parent: animGroup, embed: 0.014 * S });

        // Push handle curve + rubber grip
        const handleTube = makeMesh(
            `wc_push_handle_${tag}`,
            makeTaperedTube([
                [fx, L.backTopY - 0.01 * S, L.backTopZ],
                [fx, L.backTopY + 0.025 * S, L.backTopZ - 0.045 * S],
                [fx, L.backTopY + 0.018 * S, L.backTopZ - 0.115 * S]
            ], L.rTube * 0.92, lodSeg(10, 6), lodSeg(10, 6)),
            matChrome
        );
        animGroup.add(handleTube);

        const pushGrip = markNamedPart(makeMesh(`wc_push_grip_${tag}`, gripGeo, matRubber));
        pushGrip.rotation.x = -Math.PI * 0.5;
        pushGrip.position.set(fx, L.backTopY + 0.018 * S, L.backTopZ - 0.08 * S);
        animGroup.add(pushGrip);

        // Rear anti-tipper / foot tipping bar
        makeStrutBetween(`wc_tipper_bar_${tag}`, [fx, L.lowerRailY, L.backBaseZ], [fx, 0.145 * S, -0.32 * S], L.rTube * 0.85, matChrome, { parent: animGroup, embed: 0.012 * S });
        const tipCap = makeMesh(`wc_tipper_cap_${tag}`, capGeo, matRubber);
        tipCap.rotation.x = -Math.PI * 0.5;
        tipCap.position.set(fx, 0.145 * S, -0.315 * S);
        animGroup.add(tipCap);

        // Armrest frame + padded armrest + clothing side guard
        makeStrutBetween(`wc_arm_post_f_${tag}`, [fx, L.seatRailY, 0.175 * S], [fx, L.armY - 0.018 * S, 0.175 * S], L.rTube * 0.86, matChrome, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween(`wc_arm_post_b_${tag}`, [fx, L.seatRailY, -0.165 * S], [fx, L.armY - 0.018 * S, -0.165 * S], L.rTube * 0.86, matChrome, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween(`wc_arm_rail_${tag}`, [fx, L.armY - 0.018 * S, -0.175 * S], [fx, L.armY - 0.018 * S, 0.185 * S], L.rTube * 0.86, matChrome, { parent: animGroup, embed: 0.014 * S });

        const armPad = markNamedPart(makeMesh(
            `wc_armrest_pad_${tag}`,
            makeRoundedBox(0.052 * S, 0.036 * S, 0.34 * S, 0.014 * S, 2, 2.3),
            matCushion
        ));
        armPad.position.set(fx, L.armY + 0.004 * S, 0.01 * S);
        animGroup.add(armPad);

        const sideGuard = makeMesh(
            `wc_side_guard_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.165 * S, 0.33 * S, 0.006 * S, 2, 2.5)),
            matGuard
        );
        sideGuard.position.set(fx, L.seatRailY + 0.105 * S, 0.005 * S);
        animGroup.add(sideGuard);

        // Rear axle housing bridge connecting frame to rear wheel hub
        makeStrutBetween(
            `wc_rear_axle_bridge_${tag}`,
            [fx, L.rRear, L.rearAxleZ],
            [sgn * L.rearWheelX, L.rRear, L.rearAxleZ],
            0.018 * S, matChrome, { parent: animGroup, embed: 0.018 * S }
        );
        makeStrutBetween(
            `wc_rear_axle_brace_${tag}`,
            [fx, L.lowerRailY, L.backBaseZ],
            [fx, L.rRear, L.rearAxleZ],
            L.rTube * 0.95, matFrame, { parent: animGroup, embed: 0.014 * S }
        );

        // Front footrest hanger tube
        makeStrutBetween(
            `wc_foot_hanger_${tag}`,
            [fx, 0.365 * S, 0.245 * S],
            [fx, L.footY, L.footZ],
            L.rTube * 0.85, matChrome, { parent: animGroup, embed: 0.014 * S }
        );

        // Articulated flip-up footrest pivot
        const footPivot = markNamedPart(mountPivotAtLocal(`footrest_${tag}_pivot`, animGroup, [fx, L.footY, L.footZ], {
            role: 'footrest_hinge', kind: 'rigid_pivot', axes: ['z'],
            limitsDeg: sgn > 0 ? { z: [-85, 0] } : { z: [0, 85] }, defaultOpenRatio: openAmount
        }));
        const footOff = makeOffsetGroup(footPivot, `footrest_${tag}_offset`, { rot: [0, 0, -sgn * L.footFoldRad] });
        const footBracket = makeMesh(
            `wc_foot_hinge_${tag}`,
            makeRoundedBox(0.032 * S, 0.030 * S, 0.036 * S, 0.006 * S, 1, 2.5),
            matGuard
        );
        const footPlate = markNamedPart(makeMesh(
            `wc_footplate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.42, 0.018 * S, 0.155 * S, 0.006 * S, 2, 2.5)),
            matRubber
        ));
        footPlate.position.set(-sgn * (L.seatW * 0.225), 0, 0.045 * S);
        const heelLoop = makeMesh(
            `wc_heel_lip_${tag}`,
            makeRoundedBox(L.seatW * 0.40, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.5),
            matGuard
        );
        heelLoop.position.set(-sgn * (L.seatW * 0.225), 0.015 * S, -0.025 * S);
        footOff.add(footBracket, footPlate, heelLoop);

        // Front caster fork + articulated caster wheel pivot
        const headtube = makeMesh(
            `wc_caster_headtube_${tag}`,
            makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.065 * S], [0, 0.065 * S]], lodSeg(10, 6)),
            matChrome
        );
        headtube.position.set(sgn * L.casterX, 0.165 * S, L.casterAxleZ);
        animGroup.add(headtube);

        const forkCrown = makeMesh(
            `wc_caster_crown_${tag}`,
            makeRoundedBox(0.056 * S, 0.020 * S, 0.038 * S, 0.006 * S, 1, 2.5),
            matGuard
        );
        forkCrown.position.set(sgn * L.casterX, 0.160 * S, L.casterAxleZ);
        animGroup.add(forkCrown);

        for (const fSgn of [-1, 1]) {
            makeStrutBetween(
                `wc_caster_fork_${tag}_${fSgn > 0 ? 'o' : 'i'}`,
                [sgn * L.casterX + fSgn * 0.022 * S, 0.158 * S, L.casterAxleZ],
                [sgn * L.casterX + fSgn * 0.022 * S, L.rCaster, L.casterAxleZ],
                0.0075 * S, matChrome, { parent: animGroup, embed: 0.010 * S }
            );
        }

        const casterPivot = markNamedPart(mountPivotAtLocal(`caster_${tag}_pivot`, animGroup, [sgn * L.casterX, L.rCaster, L.casterAxleZ], {
            role: 'wheel_roll', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const casterTireGeo = makeLatheProfile([
            [0, -0.015 * S], [L.rCaster * 0.65, -0.015 * S], [L.rCaster * 0.94, -0.013 * S],
            [L.rCaster, -0.007 * S], [L.rCaster, 0.007 * S], [L.rCaster * 0.94, 0.013 * S],
            [L.rCaster * 0.65, 0.015 * S], [0, 0.015 * S]
        ], lodSeg(16, 10));
        const casterTire = makeMesh(`wc_caster_tire_${tag}`, casterTireGeo, matTire);
        casterTire.rotation.z = Math.PI * 0.5;
        const casterHubGeo = makeLatheProfile([
            [0, -0.018 * S], [L.rCaster * 0.56, -0.018 * S], [L.rCaster * 0.58, -0.012 * S],
            [L.rCaster * 0.58, 0.012 * S], [L.rCaster * 0.56, 0.018 * S], [0, 0.018 * S]
        ], lodSeg(12, 8));
        const casterHub = makeMesh(`wc_caster_hub_${tag}`, casterHubGeo, matRim);
        casterHub.rotation.z = Math.PI * 0.5;
        casterPivot.add(casterTire, casterHub);
        casterTireGeo.dispose();
        casterHubGeo.dispose();

        // Large Spoked Rear Drive Wheel + Handrim
        const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sgn * L.rearWheelX, L.rRear, L.rearAxleZ], {
            role: 'wheel_roll', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const wHalf = L.rearTireW * 0.5;
        const rearTireGeo = makeLatheProfile([
            [0, -wHalf * 0.72], [L.rRear * 0.82, -wHalf * 0.72], [L.rRear * 0.93, -wHalf],
            [L.rRear, -wHalf * 0.45], [L.rRear, wHalf * 0.45], [L.rRear * 0.93, wHalf],
            [L.rRear * 0.82, wHalf * 0.72], [0, wHalf * 0.72]
        ], lodSeg(24, 14));
        const rearTire = makeMesh(`wc_rear_tire_${tag}`, rearTireGeo, matTire);
        rearTire.rotation.z = Math.PI * 0.5;

        const rearRimGeo = new THREE.TorusGeometry(L.rRear * 0.835, 0.012 * S, lodSeg(8, 6), lodSeg(24, 14));
        rearRimGeo.rotateY(Math.PI * 0.5);
        const rearRim = makeMesh(`wc_rear_rim_${tag}`, rearRimGeo, matRim);

        const rearHubGeo = makeLatheProfile([
            [0, -0.026 * S], [0.036 * S, -0.026 * S], [0.042 * S, -0.016 * S],
            [0.042 * S, 0.016 * S], [0.036 * S, 0.026 * S], [0, 0.026 * S]
        ], lodSeg(12, 8));
        const rearHub = makeMesh(`wc_rear_hub_${tag}`, rearHubGeo, matRim);
        rearHub.rotation.z = Math.PI * 0.5;

        const handrimGeo = new THREE.TorusGeometry(L.rHandrim, 0.0085 * S, lodSeg(8, 6), lodSeg(24, 14));
        handrimGeo.rotateY(Math.PI * 0.5);
        const handrim = makeMesh(`wc_handrim_${tag}`, handrimGeo, matChrome);
        handrim.position.set(sgn * 0.032 * S, 0, 0);

        wheelPivot.add(rearTire, rearRim, rearHub, handrim);
        rearTireGeo.dispose();
        rearHubGeo.dispose();

        const spokeCount = 8;
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const sy = Math.cos(ang) * L.rRear * 0.82;
            const sz = Math.sin(ang) * L.rRear * 0.82;
            makeStrutBetween(`wc_spoke_${tag}_${i}`, [0, 0, 0], [0, sy, sz], 0.0038 * S, matChrome, { parent: wheelPivot, embed: 0.006 * S, radialSeg: 6 });
            if (i % 2 === 0) {
                const hy = Math.cos(ang) * L.rHandrim;
                const hz = Math.sin(ang) * L.rHandrim;
                makeStrutBetween(`wc_handrim_tab_${tag}_${i}`, [0, hy, hz], [sgn * 0.032 * S, hy, hz], 0.0045 * S, matChrome, { parent: wheelPivot, embed: 0.006 * S, radialSeg: 6 });
            }
        }
    }
    gripGeo.dispose();
    capGeo.dispose();

    // Calf support fabric strap between front footrest hangers
    const calfStrap = makeMesh(
        'wc_calf_strap',
        makeRoundedBox(L.frameHalfX * 2.02, 0.068 * S, 0.014 * S, 0.005 * S, 1, 2.5),
        matGuard
    );
    calfStrap.position.set(0, 0.255 * S, 0.325 * S);
    animGroup.add(calfStrap);

    // 3. Articulated Wheel-Lock Parking Brake Lever (hinge_mechanism contract)
    const brakeX = -L.frameHalfX - 0.018 * S;
    const brakeMount = makeMesh(
        'wc_brake_clamp',
        makeRoundedBox(0.034 * S, 0.036 * S, 0.056 * S, 0.006 * S, 1, 2.5),
        matGuard
    );
    brakeMount.position.set(brakeX, L.seatRailY - 0.022 * S, 0.095 * S);
    animGroup.add(brakeMount);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [brakeX - 0.012 * S, L.seatRailY - 0.018 * S, 0.095 * S], {
        role: 'parking_brake', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-40, 15] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_brake_offset', { rot: [-L.brakeRad, 0, 0] });
    makeStrutBetween('wc_brake_arm', [0, 0, 0], [-0.012 * S, 0.115 * S, 0.032 * S], 0.0065 * S, matChrome, { parent: leverOff, embed: 0.008 * S });
    const brakeKnob = makeMesh('wc_brake_knob', makeRoundedBox(0.022 * S, 0.046 * S, 0.022 * S, 0.008 * S, 2, 2.3), matRubber);
    brakeKnob.position.set(-0.012 * S, 0.128 * S, 0.036 * S);
    const brakeShoe = makeMesh('wc_brake_shoe', makeRoundedBox(0.026 * S, 0.020 * S, 0.044 * S, 0.005 * S, 1, 2.5), matGuard);
    brakeShoe.position.set(-0.020 * S, -0.022 * S, -0.038 * S);
    leverOff.add(brakeKnob, brakeShoe);

    // Rear Localized Safety Reflector / Call Beacon (<= 10% accent area)
    const beaconHousing = makeMesh(
        'wc_rear_beacon_housing',
        makeRoundedBox(0.054 * S, 0.026 * S, 0.020 * S, 0.006 * S, 1, 2.5),
        matGuard
    );
    beaconHousing.position.set(0, 0.835 * S, L.backTopZ - 0.016 * S);
    const beaconLens = makeMesh(
        'wc_rear_beacon_lens',
        makeRoundedBox(0.040 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.5),
        matGlow, false
    );
    beaconLens.position.set(0, 0.835 * S, L.backTopZ - 0.026 * S);
    animGroup.add(beaconHousing, beaconLens);

    // 4. Optional Asymmetric Structure: Rear-Mounted IV Drip Pole & Saline Bag
    if (hasIvPole) {
        const ivGroup = makeGroup('wc_iv_assembly');
        const ivX = L.frameHalfX + 0.016 * S;
        const ivZ = L.backTopZ - 0.015 * S;
        const ivClamp = markNamedPart(makeMesh(
            'wc_iv_clamp',
            makeRoundedBox(0.046 * S, 0.056 * S, 0.048 * S, 0.008 * S, 2, 2.5),
            matGuard
        ));
        ivClamp.position.set(L.frameHalfX + 0.008 * S, 0.72 * S, L.backTopZ + 0.012 * S);
        ivGroup.add(ivClamp);

        makeStrutBetween('wc_iv_pole_lower', [ivX, 0.42 * S, ivZ], [ivX, 1.08 * S, ivZ], 0.011 * S, matChrome, { parent: ivGroup, embed: 0.012 * S });
        const ivCollar = makeMesh('wc_iv_lock_collar', makeLatheProfile([[0, 0], [0.017 * S, 0], [0.017 * S, 0.036 * S], [0, 0.036 * S]], lodSeg(10, 6)), matGuard);
        ivCollar.position.set(ivX, 1.06 * S, ivZ);
        ivGroup.add(ivCollar);
        makeStrutBetween('wc_iv_pole_upper', [ivX, 1.07 * S, ivZ], [ivX, 1.48 * S, ivZ], 0.0085 * S, matChrome, { parent: ivGroup, embed: 0.012 * S });

        const hookGeo = makeTaperedTube([
            [ivX, 1.475 * S, ivZ],
            [ivX + 0.045 * S, 1.49 * S, ivZ],
            [ivX + 0.068 * S, 1.455 * S, ivZ],
            [ivX + 0.055 * S, 1.43 * S, ivZ]
        ], 0.0045 * S, lodSeg(10, 6), lodSeg(8, 6));
        const ivHook = makeMesh('wc_iv_hook', hookGeo, matChrome);
        ivGroup.add(ivHook);

        const salineBag = markNamedPart(makeMesh(
            'wc_iv_saline_bag',
            makeRoundedBox(0.088 * S, 0.145 * S, 0.036 * S, 0.014 * S, 2, 2.2),
            matSaline
        ));
        salineBag.position.set(ivX + 0.062 * S, 1.35 * S, ivZ);
        const salineCap = makeMesh('wc_iv_bag_port', makeRoundedBox(0.022 * S, 0.026 * S, 0.022 * S, 0.005 * S, 1, 2.5), matFrame);
        salineCap.position.set(ivX + 0.062 * S, 1.268 * S, ivZ);
        const ivStatusLed = makeMesh('wc_iv_status_led', new THREE.SphereGeometry(0.012 * S, 8, 6), matGlow, false);
        ivStatusLed.position.set(ivX, 1.08 * S, ivZ + 0.016 * S);
        ivGroup.add(salineBag, salineCap, ivStatusLed);

        animGroup.add(ivGroup);
    }

    // 5. Standard Sockets & Analytical Collider
    addSocket('seat_point', animGroup, [0, L.seatTopY, L.seatCenterZ], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver', 'prop_small']
    });
    addSocket('interior_socket', animGroup, [0, 0.72 * S, backMidZ - 0.036 * S], [0, Math.PI, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', animGroup, [0, L.seatTopY + 0.004 * S, L.seatCenterZ], [0, 0, 0], {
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