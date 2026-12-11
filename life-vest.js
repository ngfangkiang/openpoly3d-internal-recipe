// Asset: life_vest | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Maritime Rescue Buoyancy Life Vest (150N SOLAS · Articulated Front Panels & Pocket Flap)
export const meta = {
    id: 'life_vest',
    name: 'Rescue Life Vest',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_torso', 'openable_front_vest', 'emergency_strobe'],
    sceneTags: ['life_vest', 'wearable', 'maritime', 'rescue', 'safety', 'buoyancy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_orange', options: ['rescue_orange', 'coast_yellow', 'tactical_navy'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasNeckCollar: { type: 'boolean', group: 'structure', default: true },
        strapCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'SOLAS Rescue Orange', values: { colorway: 'rescue_orange', fitClearance: 1.0, scale: 1.0, hasNeckCollar: true, strapCount: 3, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Sport Buoyancy Aid', values: { colorway: 'coast_yellow', fitClearance: 0.9, scale: 0.85, hasNeckCollar: false, strapCount: 2, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Heavy Offshore 150N', values: { colorway: 'rescue_orange', fitClearance: 1.15, scale: 1.15, hasNeckCollar: true, strapCount: 3, openAmount: 0.2, nightMode: false } },
        night_or_state: { label: 'Night Rescue Strobe', values: { colorway: 'rescue_orange', fitClearance: 1.05, scale: 1.0, hasNeckCollar: true, strapCount: 3, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Open Tactical Vest', values: { colorway: 'tactical_navy', fitClearance: 1.0, scale: 1.0, hasNeckCollar: false, strapCount: 3, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['lifebuoy_ring', 'rescue_flare_gun', 'coastal_lifeguard_hat', 'waterproof_rescue_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeTaperedTube, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_orange', 'coast_yellow', 'tactical_navy'], 'rescue_orange');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const hasNeckCollar = options.hasNeckCollar !== undefined ? Boolean(options.hasNeckCollar) : true;
    const strapCount = clampInt(options.strapCount, 2, 3, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, fitClearance, scale: S, hasNeckCollar, strapCount, openAmount, nightMode });

    const PALETTES = {
        rescue_orange: { vest: '#F05A24', trim: '#2A3038', webbing: '#1D2228', accent: '#FFCC00', beacon: '#00E5FF', stencil: '#FFF6E5' },
        coast_yellow: { vest: '#F2B705', trim: '#2C3440', webbing: '#1E242B', accent: '#E63946', beacon: '#00E5FF', stencil: '#1D2228' },
        tactical_navy: { vest: '#273E5C', trim: '#1E2530', webbing: '#181C22', accent: '#FF6B2B', beacon: '#FF9E2C', stencil: '#E6EEF5' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_orange;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', { fitClearance, buildWidth: roleProfile.hostBuildWidth, pauldronsTier: 1 });

    const innerHalfW = (clr.torsoHalfW || 0.20) * fitClearance * S;
    const innerHalfD = ((clr.torsoDepth || 0.24) * 0.5) * fitClearance * S;
    const L = strictLayout({
        S,
        innerHalfW,
        innerHalfD,
        vestH: 0.46 * S,
        vestCenterY: 0.0 * S,
        padThick: 0.068 * S,
        backW: innerHalfW * 2.08,
        backZ: -(innerHalfD + 0.036 * S),
        hingeX: innerHalfW + 0.022 * S,
        hingeZ: -innerHalfD * 0.18,
        frontSpanZ: innerHalfD + 0.044 * S,
        frontPanelW: innerHalfW * 0.96,
        frontGapX: 0.014 * S,
        shoulderTopY: 0.255 * S,
        collarY: 0.255 * S,
        collarH: 0.115 * S,
        rStrap: 0.014 * S,
        rWhistle: 0.012 * S,
        rBeacon: 0.020 * S,
        rCord: 0.0045 * S,
        rRing: 0.014 * S,
        hasNeckCollar,
        strapCount,
        openAmount
    });

    const matVest = makeMat('mat_vest_shell', 'primary_surface', {
        color: pal.vest, roughness: 0.66, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_vest_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.03, microKind: 'rubber'
    });
    const matWebbing = makeMat('mat_vest_webbing', 'cloth_accent', {
        color: pal.webbing, roughness: 0.86, metalness: 0.02, microKind: 'cloth'
    });
    const matHardware = makeMat('mat_vest_hardware', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.82
    });
    const matReflective = makeMat('mat_vest_reflective', 'secondary_trim', {
        color: '#E6EEF5', roughness: 0.22, metalness: 0.42, hdrMetalness: 0.65,
        emissive: '#D8EEFF', emissiveIntensity: nightMode ? 0.32 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: '#D8EEFF', nightEmissiveIntensity: 0.32
    });
    const matAccent = makeMat('mat_vest_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.44, metalness: 0.04
    });
    const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: '#E8F8FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.08,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const frontBadgeDecal = makeCanvasDecal('decal_chest_solas', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1D2228';
        ctx.beginPath();
        ctx.roundRect(14, 18, w - 28, h - 36, 22);
        ctx.fill();
        ctx.strokeStyle = '#E6EEF5';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = '#FFCC00';
        ctx.fillRect(28, 34, w - 56, 18);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('150N', w * 0.5, h * 0.50, w - 64);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillStyle = '#E6EEF5';
        ctx.fillText('SOLAS RESCUE', w * 0.5, h * 0.74, w - 64);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.04 });

    const backStencilDecal = makeCanvasDecal('decal_back_rescue', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(29, 34, 40, 0.90)';
        ctx.beginPath();
        ctx.roundRect(16, 24, w - 32, h - 48, 20);
        ctx.fill();
        ctx.strokeStyle = '#E6EEF5';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = '#FFCC00';
        ctx.fillRect(36, 44, w - 72, 16);
        ctx.fillRect(36, h - 60, w - 72, 16);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 72px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESCUE', w * 0.5, h * 0.44, w - 72);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillStyle = '#E6EEF5';
        ctx.fillText('COASTAL · 150N', w * 0.5, h * 0.68, w - 72);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
        if (matByName.mat_vest_shell) matByName.mat_vest_shell.color.set(p.vest);
        if (matByName.mat_vest_trim) matByName.mat_vest_trim.color.set(p.trim);
        if (matByName.mat_vest_webbing) matByName.mat_vest_webbing.color.set(p.webbing);
        if (matByName.mat_vest_accent) matByName.mat_vest_accent.color.set(p.accent);
        if (matByName.mat_beacon_core) {
            matByName.mat_beacon_core.color.set(p.beacon);
            setDayEmissive(matByName.mat_beacon_core, p.beacon, 0.22);
            setNightEmissive(matByName.mat_beacon_core, p.beacon, 1.55);
        }
    });

    // ---- 1. Back Buoyancy Core & Rear Rescue Details (-Z) ----
    const backCore = markNamedPart(makeMesh(
        'vest_back_core',
        makeRoundedBox(L.backW, L.vestH, L.padThick, 0.024 * S, { segments: 3, smoothness: 2.45, taper: 1.06 }),
        matVest
    ));
    backCore.position.set(0, L.vestCenterY, L.backZ);
    animGroup.add(backCore);

    const backUpperLobe = makeMesh(
        'vest_back_upper_pad',
        makeRoundedBox(L.backW * 0.88, L.vestH * 0.40, 0.028 * S, 0.014 * S, { segments: 2, smoothness: 2.4 }),
        matVest
    );
    backUpperLobe.position.set(0, L.vestCenterY + L.vestH * 0.24, L.backZ - L.padThick * 0.42);
    animGroup.add(backUpperLobe);

    const backLowerLobe = makeMesh(
        'vest_back_lower_pad',
        makeRoundedBox(L.backW * 0.84, L.vestH * 0.36, 0.026 * S, 0.013 * S, { segments: 2, smoothness: 2.4 }),
        matVest
    );
    backLowerLobe.position.set(0, L.vestCenterY - L.vestH * 0.23, L.backZ - L.padThick * 0.40);
    animGroup.add(backLowerLobe);

    const backBindingTop = makeMesh(
        'vest_back_binding_top',
        makeRoundedBox(L.backW * 0.94, 0.020 * S, L.padThick * 0.92, 0.008 * S, 2, 2.3),
        matTrim
    );
    backBindingTop.position.set(0, L.vestCenterY + L.vestH * 0.48, L.backZ);
    const backBindingBot = makeMesh(
        'vest_back_binding_bot',
        makeRoundedBox(L.backW * 0.92, 0.022 * S, L.padThick * 0.94, 0.008 * S, 2, 2.3),
        matTrim
    );
    backBindingBot.position.set(0, L.vestCenterY - L.vestH * 0.48, L.backZ);
    animGroup.add(backBindingTop, backBindingBot);

    mountSurfaceDecal('decal_back_rescue_plate', backUpperLobe, backStencilDecal, [L.backW * 0.62, L.vestH * 0.28], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Rear Rescue Grab Handle
    const grabPts = [
        [-0.072 * S, L.vestCenterY + L.vestH * 0.42, L.backZ - L.padThick * 0.35],
        [-0.068 * S, L.vestCenterY + L.vestH * 0.45, L.backZ - L.padThick * 0.72],
        [0, L.vestCenterY + L.vestH * 0.46, L.backZ - L.padThick * 0.82],
        [0.068 * S, L.vestCenterY + L.vestH * 0.45, L.backZ - L.padThick * 0.72],
        [0.072 * S, L.vestCenterY + L.vestH * 0.42, L.backZ - L.padThick * 0.35]
    ];
    animGroup.add(markNamedPart(makeMesh(
        'back_rescue_handle',
        makeTaperedTube(grabPts, 0.011 * S, 14, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] }),
        matWebbing
    )));
    for (const [idx, sx] of [-0.072 * S, 0.072 * S].entries()) {
        const anchor = makeMesh(`back_grab_anchor_${idx === 0 ? 'r' : 'l'}`, makeRoundedBox(0.032 * S, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.3), matTrim);
        anchor.position.set(sx, L.vestCenterY + L.vestH * 0.42, L.backZ - L.padThick * 0.46);
        animGroup.add(anchor);
    }

    // Back Reflective Strips
    for (const [idx, sx] of [-L.backW * 0.30, L.backW * 0.30].entries()) {
        const refBack = makeMesh(`back_reflective_${idx === 0 ? 'r' : 'l'}`, makeRoundedBox(0.064 * S, 0.024 * S, 0.010 * S, 0.004 * S, 2, 2.2), matReflective);
        refBack.position.set(sx, L.vestCenterY - L.vestH * 0.23, L.backZ - L.padThick * 0.60);
        animGroup.add(refBack);
    }

    // ---- 2. Buoyant Neck Support Collar (Structure Knob: hasNeckCollar) ----
    if (L.hasNeckCollar) {
        const collarPts = [
            [-L.innerHalfW * 0.72, L.collarY - 0.02 * S, L.innerHalfD * 0.25],
            [-L.innerHalfW * 0.86, L.collarY + 0.015 * S, -L.innerHalfD * 0.35],
            [-L.innerHalfW * 0.56, L.collarY + 0.040 * S, L.backZ - 0.010 * S],
            [0, L.collarY + 0.048 * S, L.backZ - 0.018 * S],
            [L.innerHalfW * 0.56, L.collarY + 0.040 * S, L.backZ - 0.010 * S],
            [L.innerHalfW * 0.86, L.collarY + 0.015 * S, -L.innerHalfD * 0.35],
            [L.innerHalfW * 0.72, L.collarY - 0.02 * S, L.innerHalfD * 0.25]
        ];
        const collarRadii = [0.036 * S, 0.048 * S, 0.056 * S, 0.060 * S, 0.056 * S, 0.048 * S, 0.036 * S];
        animGroup.add(markNamedPart(makeMesh(
            'vest_neck_collar',
            makeTaperedTube(collarPts, collarRadii, 24, 12, { profile: 'round', capEnds: true }),
            matVest
        )));

        const collarBinding = makeMesh(
            'vest_collar_seam_trim',
            makeTaperedTube(collarPts.slice(1, 6), 0.012 * S, 16, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] }),
            matTrim
        );
        collarBinding.position.set(0, 0.044 * S, -0.008 * S);
        animGroup.add(collarBinding);

        for (const [idx, sx] of [-L.innerHalfW * 0.44, L.innerHalfW * 0.44].entries()) {
            const cRef = makeMesh(`collar_reflective_${idx === 0 ? 'r' : 'l'}`, makeRoundedBox(0.056 * S, 0.024 * S, 0.012 * S, 0.004 * S, 2, 2.2), matReflective);
            cRef.position.set(sx, L.collarY + 0.062 * S, L.backZ - 0.042 * S);
            cRef.rotation.x = -0.35;
            animGroup.add(cRef);
        }
    }

    // ---- 3. Contoured Shoulder Yokes & Asymmetric SOLAS Strobe Beacon ----
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.innerHalfW * 0.72);
        const yokePts = [
            [sx, L.vestCenterY + L.vestH * 0.40, L.backZ + 0.012 * S],
            [sx, L.shoulderTopY, L.backZ * 0.35],
            [sx, L.shoulderTopY + 0.010 * S, L.innerHalfD * 0.25],
            [sx, L.vestCenterY + L.vestH * 0.40, L.frontSpanZ - 0.018 * S]
        ];
        animGroup.add(markNamedPart(makeMesh(
            `vest_shoulder_yoke_${tag}`,
            makeTaperedTube(yokePts, [0.036 * S, 0.040 * S, 0.040 * S, 0.034 * S], 16, 10, { profile: 'strap', aspect: 0.44, normalHint: [0, 1, 0] }),
            matVest
        )));

        const shRef = makeMesh(`shoulder_reflective_${tag}`, makeRoundedBox(0.056 * S, 0.010 * S, 0.072 * S, 0.004 * S, 2, 2.2), matReflective);
        shRef.position.set(sx, L.shoulderTopY + 0.024 * S, 0.012 * S);
        animGroup.add(shRef);
    }

    // Asymmetric LED Strobe Beacon on Left Shoulder (+X)
    const beaconBase = markNamedPart(makeMesh(
        'strobe_beacon_base',
        makeRoundedBox(0.044 * S, 0.022 * S, 0.050 * S, 0.008 * S, 2, 2.4),
        matHardware
    ));
    const beaconPos = [L.innerHalfW * 0.74, L.shoulderTopY + 0.032 * S, L.innerHalfD * 0.36];
    beaconBase.position.set(beaconPos[0], beaconPos[1], beaconPos[2]);
    animGroup.add(beaconBase);

    const domePairs = [
        [0, 0], [L.rBeacon, 0], [L.rBeacon * 0.96, 0.012 * S],
        [L.rBeacon * 0.74, 0.026 * S], [L.rBeacon * 0.36, 0.034 * S], [0, 0.037 * S]
    ];
    const beaconCore = makeMesh('strobe_beacon_emitter', makeLatheProfile(domePairs.map(([x, y]) => [x * 0.56, y * 0.65]), 12), matBeacon, false);
    beaconCore.position.set(beaconPos[0], beaconPos[1] + 0.006 * S, beaconPos[2]);
    const beaconDome = makeMesh('strobe_beacon_dome', makeLatheProfile(domePairs, 14), matGlass, false);
    beaconDome.position.set(beaconPos[0], beaconPos[1] + 0.008 * S, beaconPos[2]);
    animGroup.add(beaconCore, beaconDome);

    // ---- 4. Articulated Front Buoyancy Panels (door_l_pivot / door_r_pivot) ----
    const strapHeights = L.strapCount === 3
        ? [L.vestCenterY + L.vestH * 0.24, L.vestCenterY - L.vestH * 0.02, L.vestCenterY - L.vestH * 0.28]
        : [L.vestCenterY + L.vestH * 0.16, L.vestCenterY - L.vestH * 0.22];

    // Back horizontal webbing bands
    for (const [sIdx, sy] of strapHeights.entries()) {
        const backBand = makeMesh(
            `webbing_back_${sIdx + 1}`,
            makeRoundedBox(L.backW + 0.014 * S, 0.032 * S, L.padThick + 0.012 * S, 0.008 * S, 2, 2.2),
            matWebbing
        );
        backBand.position.set(0, sy, L.backZ);
        animGroup.add(backBand);
    }

    const openAngleRad = L.openAmount * 0.82;
    let doorLOffsetRef = null;
    let doorROffsetRef = null;

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivotName = `door_${tag}_pivot`;
        const limitsY = sgn > 0 ? [0, 65] : [-65, 0];
        const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.hingeX, L.vestCenterY, L.hingeZ], {
            role: 'vest_front_panel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: limitsY }, defaultOpenRatio: L.openAmount
        }));
        const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, sgn * openAngleRad, 0] });
        if (sgn > 0) doorLOffsetRef = doorOffset;
        else doorROffsetRef = doorOffset;

        // Side flank bridge gusset (connects seamlessly into back core with zero gap)
        const flankDepth = (L.frontSpanZ - L.hingeZ) + 0.060 * S;
        const flankGusset = makeMesh(
            `vest_flank_${tag}`,
            makeRoundedBox(0.056 * S, L.vestH * 0.72, flankDepth, 0.018 * S, 2, 2.4),
            matTrim
        );
        flankGusset.position.set(-sgn * 0.010 * S, -0.042 * S, (L.frontSpanZ - L.hingeZ) * 0.44);
        doorOffset.add(flankGusset);

        // Main Front Buoyancy Chamber
        const panelLocalX = -sgn * (L.hingeX - L.frontGapX - L.frontPanelW * 0.5);
        const panelLocalZ = (L.frontSpanZ - L.hingeZ);
        const frontPanel = markNamedPart(makeMesh(
            `vest_front_panel_${tag}`,
            makeRoundedBox(L.frontPanelW, L.vestH * 0.96, L.padThick * 1.08, 0.024 * S, { segments: 3, smoothness: 2.5, taper: 0.96 }),
            matVest
        ));
        frontPanel.position.set(panelLocalX, 0, panelLocalZ);
        doorOffset.add(frontPanel);

        // Sculpted Upper & Lower Front Buoyancy Lobes
        const upperLobe = makeMesh(
            `vest_chest_lobe_upper_${tag}`,
            makeRoundedBox(L.frontPanelW * 0.86, L.vestH * 0.38, 0.028 * S, 0.014 * S, 2, 2.45),
            matVest
        );
        upperLobe.position.set(panelLocalX, L.vestH * 0.22, panelLocalZ + L.padThick * 0.46);
        const lowerLobe = makeMesh(
            `vest_chest_lobe_lower_${tag}`,
            makeRoundedBox(L.frontPanelW * 0.88, L.vestH * 0.36, 0.026 * S, 0.013 * S, 2, 2.45),
            matVest
        );
        lowerLobe.position.set(panelLocalX, -L.vestH * 0.22, panelLocalZ + L.padThick * 0.44);
        doorOffset.add(upperLobe, lowerLobe);

        // Center-edge binding strip
        const edgeTrim = makeMesh(
            `vest_center_trim_${tag}`,
            makeRoundedBox(0.018 * S, L.vestH * 0.92, L.padThick * 0.88, 0.007 * S, 2, 2.3),
            matTrim
        );
        edgeTrim.position.set(-sgn * (L.hingeX - L.frontGapX - 0.006 * S), 0, panelLocalZ);
        doorOffset.add(edgeTrim);

        // Horizontal Front Straps & Quick-Release Buckles
        for (const [sIdx, sy] of strapHeights.entries()) {
            const localY = sy - L.vestCenterY;
            const frontBand = makeMesh(
                `webbing_front_${tag}_${sIdx + 1}`,
                makeRoundedBox(L.frontPanelW + 0.016 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.2),
                matWebbing
            );
            frontBand.position.set(panelLocalX, localY, panelLocalZ + L.padThick * 0.62);
            doorOffset.add(frontBand);

            const sideStrap = makeMesh(
                `webbing_side_${tag}_${sIdx + 1}`,
                makeRoundedBox(0.018 * S, 0.032 * S, flankDepth * 0.92, 0.005 * S, 2, 2.2),
                matWebbing
            );
            sideStrap.position.set(sgn * 0.016 * S, localY, (L.frontSpanZ - L.hingeZ) * 0.46);
            doorOffset.add(sideStrap);

            // Chunky Quick-Release Buckle Half (Female on L, Male Prong on R)
            const buckleX = -sgn * (L.hingeX - L.frontGapX - 0.018 * S);
            const buckleBody = makeMesh(
                `buckle_half_${tag}_${sIdx + 1}`,
                makeRoundedBox(0.042 * S, 0.046 * S, 0.024 * S, 0.008 * S, 2, 2.3),
                matHardware
            );
            buckleBody.position.set(buckleX, localY, panelLocalZ + L.padThick * 0.66);
            doorOffset.add(buckleBody);

            if (sgn > 0) {
                const claspCap = makeMesh(
                    `buckle_clasp_cap_${sIdx + 1}`,
                    makeRoundedBox(0.020 * S, 0.034 * S, 0.028 * S, 0.005 * S, 2, 2.2),
                    matAccent
                );
                claspCap.position.set(buckleX - 0.014 * S, localY, panelLocalZ + L.padThick * 0.68);
                doorOffset.add(claspCap);
            }
        }

        if (sgn > 0) {
            // Left Front Panel (+X): SOLAS Badge Decal + Emergency Whistle & Lanyard
            mountSurfaceDecal('decal_front_solas_l', upperLobe, frontBadgeDecal, [L.frontPanelW * 0.56, L.frontPanelW * 0.56], {
                face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: doorOffset
            });

            const dRing = makeMesh('whistle_d_ring', new THREE.TorusGeometry(L.rRing, 0.004 * S, 8, 14), matHardware);
            dRing.position.set(panelLocalX - 0.028 * S, L.vestH * 0.36, panelLocalZ + L.padThick * 0.62);
            doorOffset.add(dRing);

            const cordPts = [
                [panelLocalX - 0.028 * S, L.vestH * 0.35, panelLocalZ + L.padThick * 0.64],
                [panelLocalX + 0.012 * S, L.vestH * 0.24, panelLocalZ + L.padThick * 0.72],
                [panelLocalX + 0.026 * S, L.vestH * 0.09, panelLocalZ + L.padThick * 0.74]
            ];
            doorOffset.add(makeMesh('whistle_lanyard', makeTaperedTube(cordPts, L.rCord, 10, 6), matWebbing));

            const whistleBody = markNamedPart(makeMesh(
                'safety_whistle',
                makeRoundedBox(0.024 * S, 0.056 * S, 0.022 * S, 0.007 * S, 2, 2.4),
                matAccent
            ));
            whistleBody.position.set(panelLocalX + 0.026 * S, L.vestH * 0.05, panelLocalZ + L.padThick * 0.72);
            whistleBody.rotation.z = -0.18;
            doorOffset.add(whistleBody);
        } else {
            // Right Front Panel (-X): Hinged Utility Pocket (lid_pivot) + CO2 Inflator Pull-Tab
            const pocketW = L.frontPanelW * 0.68;
            const pocketH = L.vestH * 0.30;
            const pocketD = 0.030 * S;
            const pocketPos = [panelLocalX, L.vestH * 0.20, panelLocalZ + L.padThick * 0.62];
            const pocketShell = markNamedPart(makeMesh(
                'chest_utility_pocket',
                makeRecessedPanel(pocketW, pocketH, pocketD, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }),
                matTrim
            ));
            pocketShell.position.set(pocketPos[0], pocketPos[1], pocketPos[2]);
            doorOffset.add(pocketShell);

            const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', doorOffset, [pocketPos[0], pocketPos[1] + pocketH * 0.46, pocketPos[2] - pocketD * 0.20], {
                role: 'pocket_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: L.openAmount
            }));
            const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openAmount * 1.15, 0, 0] });
            const pocketFlap = makeMesh(
                'chest_pocket_flap',
                makeRoundedBox(pocketW * 1.04, pocketH * 0.44, 0.016 * S, 0.006 * S, 2, 2.35),
                matVest
            );
            pocketFlap.position.set(0, -pocketH * 0.16, pocketD * 0.56);
            const flapPull = makeMesh(
                'chest_pocket_pull_tab',
                makeRoundedBox(0.028 * S, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.2),
                matAccent
            );
            flapPull.position.set(0, -pocketH * 0.38, pocketD * 0.60);
            lidOffset.add(pocketFlap, flapPull);

            // Manual CO2 Inflator Pull-Toggle on Lower Right Hem
            const pullCordPts = [
                [panelLocalX - 0.018 * S, -L.vestH * 0.38, panelLocalZ + L.padThick * 0.52],
                [panelLocalX - 0.022 * S, -L.vestH * 0.50, panelLocalZ + L.padThick * 0.58]
            ];
            doorOffset.add(makeMesh('inflator_pull_cord', makeTaperedTube(pullCordPts, L.rCord * 1.1, 8, 6), matWebbing));
            const togglePairs = [[0, -0.026 * S], [0.011 * S, -0.022 * S], [0.013 * S, 0], [0.011 * S, 0.022 * S], [0, 0.026 * S]];
            const inflatorToggle = markNamedPart(makeMesh('co2_inflator_toggle', makeLatheProfile(togglePairs, 10), matAccent));
            inflatorToggle.position.set(panelLocalX - 0.022 * S, -L.vestH * 0.53, panelLocalZ + L.padThick * 0.58);
            inflatorToggle.rotation.z = Math.PI * 0.5;
            doorOffset.add(inflatorToggle);
        }
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('beacon_fx', animGroup, [beaconPos[0], beaconPos[1] + 0.045 * S, beaconPos[2]], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_vest_back', type: 'box', parentNode: animGroup,
        center: [0, L.vestCenterY, L.backZ],
        halfExtents: [L.backW * 0.52, L.vestH * 0.52, L.padThick * 0.65], layer: 'equipment'
    });
    if (doorLOffsetRef) {
        addCollider({
            name: 'col_vest_front_l', type: 'box', parentNode: doorLOffsetRef,
            center: [-(L.hingeX - L.frontGapX - L.frontPanelW * 0.5), 0, L.frontSpanZ - L.hingeZ],
            halfExtents: [L.frontPanelW * 0.54, L.vestH * 0.50, L.padThick * 0.65], layer: 'equipment'
        });
    }
    if (doorROffsetRef) {
        addCollider({
            name: 'col_vest_front_r', type: 'box', parentNode: doorROffsetRef,
            center: [(L.hingeX - L.frontGapX - L.frontPanelW * 0.5), 0, L.frontSpanZ - L.hingeZ],
            halfExtents: [L.frontPanelW * 0.54, L.vestH * 0.50, L.padThick * 0.65], layer: 'equipment'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}