// Asset: life_jacket | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Maritime Rescue Life Jacket (SOLAS Type I PFD) with articulated vest flaps, pocket lid, whistle & LED strobe.
// Strict V1.0 modular recipe — compile via scripts/pack.mjs.

export const meta = {
    id: 'life_jacket',
    name: 'Maritime Rescue Life Jacket',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_torso', 'flotation_safety', 'openable_pocket'],
    sceneTags: ['life_jacket', 'pfd', 'wearable', 'maritime', 'rescue', 'safety', 'vest'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coast_guard_orange', options: ['coast_guard_orange', 'marine_yellow', 'tactical_navy'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.05, min: 0.95, max: 1.25, step: 0.05 },
        buoyancyBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.1 },
        hasCollarAndStrobe: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Coast Guard Standard',
            values: { colorway: 'coast_guard_orange', fitClearance: 1.05, buoyancyBulk: 1.0, hasCollarAndStrobe: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Kayak Slim Vest',
            values: { colorway: 'marine_yellow', fitClearance: 0.95, buoyancyBulk: 0.85, hasCollarAndStrobe: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Offshore Heavy SOLAS',
            values: { colorway: 'coast_guard_orange', fitClearance: 1.2, buoyancyBulk: 1.25, hasCollarAndStrobe: true, openAmount: 0.0, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Rescue Strobe',
            values: { colorway: 'marine_yellow', fitClearance: 1.1, buoyancyBulk: 1.1, hasCollarAndStrobe: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tactical Open Vest',
            values: { colorway: 'tactical_navy', fitClearance: 1.05, buoyancyBulk: 0.95, hasCollarAndStrobe: false, openAmount: 0.75, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['lifebuoy_ring', 'rescue_flare_gun', 'maritime_radio_pack', 'inflatable_rescue_raft'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeTaperedTube, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coast_guard_orange', 'marine_yellow', 'tactical_navy'], 'coast_guard_orange');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.25, 1.05);
    const buoyancyBulk = clamp(options.buoyancyBulk, 0.85, 1.25, 1.0);
    const hasCollarAndStrobe = options.hasCollarAndStrobe !== undefined ? Boolean(options.hasCollarAndStrobe) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, buoyancyBulk, hasCollarAndStrobe, openAmount, nightMode, scale: S });

    const PALETTES = {
        coast_guard_orange: { shell: '#E85D22', trim: '#2B3038', polymer: '#363D47', metal: '#C2CDD8', reflect: '#E8F0F7', whistle: '#F2C94C', strobe: '#FF9E2C', badgeBg: '#1D2736' },
        marine_yellow: { shell: '#E5B822', trim: '#252B33', polymer: '#323942', metal: '#B8C4D0', reflect: '#EDF4FA', whistle: '#D93B3B', strobe: '#00E5FF', badgeBg: '#1C2E40' },
        tactical_navy: { shell: '#28456C', trim: '#1F242B', polymer: '#2E343D', metal: '#D4A24C', reflect: '#DCE8F2', whistle: '#E85D22', strobe: '#FF9E2C', badgeBg: '#152030' }
    };
    const pal = PALETTES[colorway] || PALETTES.coast_guard_orange;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', { fitClearance, buildWidth: roleProfile.hostBuildWidth, pauldronsTier: 1 });

    const baseHalfW = Math.max(0.175, (clr.torsoHalfW || 0.185) * 0.96);
    const baseHalfD = Math.max(0.115, ((clr.torsoDepth || 0.24) * 0.5) * 0.98);
    const torsoHalfW = baseHalfW * fitClearance * S;
    const torsoHalfD = baseHalfD * fitClearance * S;
    const vestH = 0.50 * S;
    const foamT = 0.062 * buoyancyBulk * S;
    const backT = 0.056 * buoyancyBulk * S;
    const panelW = torsoHalfW * 0.94;
    const frontZ = torsoHalfD + foamT * 0.48;
    const backZ = -(torsoHalfD + backT * 0.48);

    const L = strictLayout({
        S,
        torsoHalfW,
        torsoHalfD,
        vestH,
        foamT,
        backT,
        panelW,
        frontZ,
        backZ,
        upperH: vestH * 0.49,
        lowerH: vestH * 0.45,
        upperY: vestH * 0.245,
        lowerY: -vestH * 0.245,
        shoulderTopY: vestH * 0.555,
        beltUpperY: vestH * 0.09,
        beltLowerY: -vestH * 0.26,
        collarH: 0.135 * buoyancyBulk * S,
        rRing: 0.018 * S,
        rStrobe: 0.022 * S,
        rWhistle: 0.013 * S
    });

    const matShell = makeMat('mat_vest_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWebbing = makeMat('mat_vest_webbing', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.02, microKind: 'cloth'
    });
    const matPolymer = makeMat('mat_buckle_polymer', 'secondary_trim', {
        color: pal.polymer, roughness: 0.44, metalness: 0.06
    });
    const matMetal = makeMat('mat_vest_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matReflect = makeMat('mat_solas_reflect', 'cloth_accent', {
        color: pal.reflect, roughness: 0.22, metalness: 0.42, hdrMetalness: 0.65,
        emissive: pal.reflect, emissiveIntensity: nightMode ? 0.28 : 0.0,
        dayEmissive: pal.reflect, dayEmissiveIntensity: 0.0,
        nightEmissive: pal.reflect, nightEmissiveIntensity: 0.28
    });
    const matWhistle = makeMat('mat_rescue_whistle', 'cloth_accent', {
        color: pal.whistle, roughness: 0.40, metalness: 0.04
    });
    const matStrobeGlass = makeMat('mat_strobe_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matStrobeCore = makeMat('mat_strobe_core', 'emissive_core', {
        color: pal.strobe, roughness: 0.14, metalness: 0.10,
        emissive: pal.strobe, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: pal.strobe, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.strobe, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const chestBadgeMat = makeCanvasDecal('decal_pfd_chest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.badgeBg;
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 22);
        ctx.fill();
        ctx.strokeStyle = '#E8F0F7';
        ctx.lineWidth = 8;
        ctx.stroke();

        ctx.strokeStyle = pal.whistle;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.24, h * 0.5, h * 0.23, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E85D22';
        ctx.fillRect(w * 0.21, h * 0.24, w * 0.06, h * 0.12);
        ctx.fillRect(w * 0.21, h * 0.64, w * 0.06, h * 0.12);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('SOLAS PFD', w * 0.42, h * 0.37, w * 0.50);
        ctx.fillStyle = pal.whistle;
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('TYPE I · 150N', w * 0.42, h * 0.67, w * 0.50);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.04 });

    const backStencilMat = makeCanvasDecal('decal_pfd_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1C232D';
        ctx.beginPath();
        ctx.roundRect(18, 24, w - 36, h - 48, 20);
        ctx.fill();
        ctx.strokeStyle = '#E8F0F7';
        ctx.lineWidth = 7;
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESCUE', w * 0.5, h * 0.42, w * 0.80);
        ctx.fillStyle = pal.whistle;
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('MARITIME SAFETY', w * 0.5, h * 0.72, w * 0.80);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coast_guard_orange;
        if (matByName.mat_vest_shell) matByName.mat_vest_shell.color.set(p.shell);
        if (matByName.mat_vest_webbing) matByName.mat_vest_webbing.color.set(p.trim);
        if (matByName.mat_buckle_polymer) matByName.mat_buckle_polymer.color.set(p.polymer);
        if (matByName.mat_vest_metal) matByName.mat_vest_metal.color.set(p.metal);
        if (matByName.mat_rescue_whistle) matByName.mat_rescue_whistle.color.set(p.whistle);
        if (matByName.mat_solas_reflect) {
            matByName.mat_solas_reflect.color.set(p.reflect);
            setDayEmissive(matByName.mat_solas_reflect, p.reflect, 0.0);
            setNightEmissive(matByName.mat_solas_reflect, p.reflect, 0.28);
        }
        if (matByName.mat_strobe_core) {
            matByName.mat_strobe_core.color.set(p.strobe);
            setDayEmissive(matByName.mat_strobe_core, p.strobe, 0.25);
            setNightEmissive(matByName.mat_strobe_core, p.strobe, 1.55);
        }
    });

    // ---- 1. REAR BUOYANCY BACKPLATE & SHOULDER ARCHES (STATIC ROOT) ----
    const backUpper = markNamedPart(makeMesh(
        'back_flotation_upper',
        makeRoundedBox(L.torsoHalfW * 1.96, L.upperH, L.backT, 0.022 * S, 2, 2.45, 1.04),
        matShell
    ));
    backUpper.position.set(0, L.upperY, L.backZ);
    animGroup.add(backUpper);

    const backLower = markNamedPart(makeMesh(
        'back_flotation_lower',
        makeRoundedBox(L.torsoHalfW * 1.88, L.lowerH, L.backT * 0.96, 0.022 * S, 2, 2.45, 0.97),
        matShell
    ));
    backLower.position.set(0, L.lowerY, L.backZ + 0.004 * S);
    animGroup.add(backLower);

    const backSpineBridge = makeMesh(
        'back_spine_seam',
        makeRoundedBox(0.032 * S, L.vestH * 0.92, L.backT * 0.65, 0.008 * S, 2, 2.2),
        matWebbing
    );
    backSpineBridge.position.set(0, 0, L.backZ + 0.006 * S);
    animGroup.add(backSpineBridge);

    // Back hem piping & rear webbing belts
    const backBotTrim = makeMesh(
        'back_hem_trim',
        makeRoundedBox(L.torsoHalfW * 1.82, 0.024 * S, L.backT + 0.012 * S, 0.008 * S, 2, 2.3),
        matWebbing
    );
    backBotTrim.position.set(0, L.lowerY - L.lowerH * 0.48, L.backZ + 0.004 * S);
    animGroup.add(backBotTrim);

    for (const [idx, yBelt] of [L.beltUpperY, L.beltLowerY].entries()) {
        const rearBelt = makeMesh(
            `belt_back_${idx + 1}`,
            makeRoundedBox(L.torsoHalfW * 2.02, 0.038 * S, L.backT + 0.018 * S, 0.008 * S, 2, 2.2),
            matWebbing
        );
        rearBelt.position.set(0, yBelt, L.backZ - 0.002 * S);
        animGroup.add(rearBelt);
    }

    // Rear SOLAS reflective strips
    for (const [idx, sx] of [-1, 1].entries()) {
        const rearReflect = makeMesh(
            `solas_back_${idx === 0 ? 'r' : 'l'}`,
            makeRoundedBox(0.044 * S, 0.115 * S, 0.012 * S, 0.004 * S, 2, 2.2),
            matReflect
        );
        rearReflect.position.set(sx * L.torsoHalfW * 0.62, L.upperY + 0.025 * S, L.backZ - L.backT * 0.5 - 0.003 * S);
        animGroup.add(rearReflect);
    }

    mountSurfaceDecal('decal_back_rescue', backUpper, backStencilMat, [L.torsoHalfW * 1.05, 0.095 * S], {
        face: '-z', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0, 0.015 * S]
    });

    // Sculpted over-shoulder buoyancy straps & side cinch gussets
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const shX = sgn * L.torsoHalfW * 0.64;

        const shoulderStrap = markNamedPart(makeMesh(
            `shoulder_strap_${side}`,
            makeTaperedTube([
                [shX, L.upperY + L.upperH * 0.34, L.backZ + 0.006 * S],
                [shX * 0.96, L.shoulderTopY, L.backZ * 0.35],
                [shX * 0.95, L.shoulderTopY + 0.012 * S, 0.0],
                [shX * 0.96, L.shoulderTopY, L.frontZ * 0.38],
                [shX, L.upperY + L.upperH * 0.34, L.frontZ - 0.010 * S]
            ], [0.046 * S, 0.048 * S, 0.050 * S, 0.048 * S, 0.044 * S], 14, 10, {
                profile: 'strap', aspect: 0.36, normalHint: [0, 1, 0]
            }),
            matShell
        ));
        animGroup.add(shoulderStrap);

        const shoulderReflect = makeMesh(
            `solas_shoulder_${side}`,
            makeRoundedBox(0.058 * S, 0.014 * S, 0.072 * S, 0.005 * S, 2, 2.2),
            matReflect
        );
        shoulderReflect.position.set(shX * 0.95, L.shoulderTopY + 0.026 * S, 0.012 * S);
        animGroup.add(shoulderReflect);

        // Side cinch webbing loops connecting rear backplate to front hinge
        for (const [bIdx, yBelt] of [L.beltUpperY, L.beltLowerY].entries()) {
            const sideStrap = makeMesh(
                `side_cinch_${side}_${bIdx + 1}`,
                makeTaperedTube([
                    [sgn * (L.torsoHalfW * 0.92), yBelt, L.backZ + 0.012 * S],
                    [sgn * (L.torsoHalfW + 0.016 * S), yBelt, 0.0],
                    [sgn * (L.torsoHalfW * 0.94), yBelt, L.frontZ - 0.018 * S]
                ], 0.022 * S, 10, 8, { profile: 'strap', aspect: 0.34, normalHint: [sgn, 0, 0] }),
                matWebbing
            );
            animGroup.add(sideStrap);

            const ladderLock = makeMesh(
                `side_adjuster_${side}_${bIdx + 1}`,
                makeRoundedBox(0.016 * S, 0.046 * S, 0.036 * S, 0.005 * S, 2, 2.2),
                matPolymer
            );
            ladderLock.position.set(sgn * (L.torsoHalfW + 0.020 * S), yBelt, 0.0);
            animGroup.add(ladderLock);
        }
    }

    // ---- 2. OPTIONAL HEADREST BUOYANCY COLLAR & RESCUE GRAB LOOP ----
    if (hasCollarAndStrobe) {
        const collarGroup = markNamedPart(makeGroup('buoyancy_collar_assembly'));
        animGroup.add(collarGroup);

        const collarTube = makeMesh(
            'collar_horseshoe_bolster',
            makeTaperedTube([
                [L.torsoHalfW * 0.78, L.shoulderTopY - 0.008 * S, L.frontZ * 0.36],
                [L.torsoHalfW * 0.84, L.shoulderTopY + L.collarH * 0.42, -0.02 * S],
                [L.torsoHalfW * 0.52, L.shoulderTopY + L.collarH * 0.62, L.backZ * 0.82],
                [0.0, L.shoulderTopY + L.collarH * 0.68, L.backZ * 0.96],
                [-L.torsoHalfW * 0.52, L.shoulderTopY + L.collarH * 0.62, L.backZ * 0.82],
                [-L.torsoHalfW * 0.84, L.shoulderTopY + L.collarH * 0.42, -0.02 * S],
                [-L.torsoHalfW * 0.78, L.shoulderTopY - 0.008 * S, L.frontZ * 0.36]
            ], [0.036 * S, 0.052 * S, 0.062 * S, 0.068 * S, 0.062 * S, 0.052 * S, 0.036 * S], 22, 12),
            matShell
        );
        collarGroup.add(collarTube);

        const collarTrim = makeMesh(
            'collar_seam_piping',
            makeTaperedTube([
                [L.torsoHalfW * 0.72, L.shoulderTopY + 0.004 * S, -0.01 * S],
                [L.torsoHalfW * 0.46, L.shoulderTopY + L.collarH * 0.22, L.backZ * 0.88],
                [0.0, L.shoulderTopY + L.collarH * 0.26, L.backZ * 1.04],
                [-L.torsoHalfW * 0.46, L.shoulderTopY + L.collarH * 0.22, L.backZ * 0.88],
                [-L.torsoHalfW * 0.72, L.shoulderTopY + 0.004 * S, -0.01 * S]
            ], 0.012 * S, 16, 8),
            matWebbing
        );
        collarGroup.add(collarTrim);

        const grabLoop = markNamedPart(makeMesh(
            'rescue_grab_loop',
            makeTaperedTube([
                [-0.048 * S, L.shoulderTopY + L.collarH * 0.46, L.backZ * 0.98],
                [-0.042 * S, L.shoulderTopY + L.collarH * 0.74, L.backZ - 0.046 * S],
                [0.0, L.shoulderTopY + L.collarH * 0.82, L.backZ - 0.058 * S],
                [0.042 * S, L.shoulderTopY + L.collarH * 0.74, L.backZ - 0.046 * S],
                [0.048 * S, L.shoulderTopY + L.collarH * 0.46, L.backZ * 0.98]
            ], 0.013 * S, 14, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 0, -1] }),
            matWebbing
        ));
        collarGroup.add(grabLoop);

        const collarReflect = makeMesh(
            'solas_collar_nape',
            makeRoundedBox(0.11 * S, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.2),
            matReflect
        );
        collarReflect.position.set(0, L.shoulderTopY + L.collarH * 0.68, L.backZ - 0.058 * S);
        collarGroup.add(collarReflect);
    }

    // ---- 3. ARTICULATED FRONT LEFT & RIGHT CHEST BUOYANCY FLAPS ----
    const vestFlapLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.torsoHalfW, 0, L.frontZ - L.foamT * 0.32], {
        role: 'vest_flap_left', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 0] }, defaultOpenRatio: openAmount
    }));
    const vestFlapLOffset = makeOffsetGroup(vestFlapLPivot, 'door_l_offset', { rot: [0, -openAmount * 0.42, 0] });

    const vestFlapRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.torsoHalfW, 0, L.frontZ - L.foamT * 0.32], {
        role: 'vest_flap_right', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 35] }, defaultOpenRatio: openAmount
    }));
    const vestFlapROffset = makeOffsetGroup(vestFlapRPivot, 'door_r_offset', { rot: [0, openAmount * 0.42, 0] });

    const flapLocalCenterX = L.panelW * 0.50;
    const flapLocalZ = L.foamT * 0.34;

    // Build symmetrical primary foam chambers + front webbing + buckles on L & R flaps
    const chestUpperL = markNamedPart(makeMesh(
        'chest_panel_upper_l',
        makeRoundedBox(L.panelW, L.upperH, L.foamT, 0.022 * S, 2, 2.45, 0.96),
        matShell
    ));
    chestUpperL.position.set(-flapLocalCenterX, L.upperY, flapLocalZ);
    vestFlapLOffset.add(chestUpperL);

    const chestLowerL = markNamedPart(makeMesh(
        'chest_panel_lower_l',
        makeRoundedBox(L.panelW, L.lowerH, L.foamT * 1.04, 0.022 * S, 2, 2.45, 1.02),
        matShell
    ));
    chestLowerL.position.set(-flapLocalCenterX, L.lowerY, flapLocalZ + 0.002 * S);
    vestFlapLOffset.add(chestLowerL);

    const chestUpperR = markNamedPart(makeMesh(
        'chest_panel_upper_r',
        makeRoundedBox(L.panelW, L.upperH, L.foamT, 0.022 * S, 2, 2.45, 0.96),
        matShell
    ));
    chestUpperR.position.set(flapLocalCenterX, L.upperY, flapLocalZ);
    vestFlapROffset.add(chestUpperR);

    const chestLowerR = markNamedPart(makeMesh(
        'chest_panel_lower_r',
        makeRoundedBox(L.panelW, L.lowerH, L.foamT * 1.04, 0.022 * S, 2, 2.45, 1.02),
        matShell
    ));
    chestLowerR.position.set(flapLocalCenterX, L.lowerY, flapLocalZ + 0.002 * S);
    vestFlapROffset.add(chestLowerR);

    // Front hem piping, SOLAS front strips, webbing straps, and chunky quick-release buckles
    for (const [fIdx, host] of [vestFlapLOffset, vestFlapROffset].entries()) {
        const isLeft = fIdx === 0;
        const sideTag = isLeft ? 'l' : 'r';
        const dirIn = isLeft ? -1 : 1;

        const hemTrim = makeMesh(
            `front_hem_trim_${sideTag}`,
            makeRoundedBox(L.panelW * 0.98, 0.024 * S, L.foamT + 0.012 * S, 0.008 * S, 2, 2.2),
            matWebbing
        );
        hemTrim.position.set(dirIn * flapLocalCenterX, L.lowerY - L.lowerH * 0.48, flapLocalZ + 0.002 * S);
        host.add(hemTrim);

        const frontReflect = makeMesh(
            `solas_chest_${sideTag}`,
            makeRoundedBox(L.panelW * 0.62, 0.036 * S, 0.012 * S, 0.004 * S, 2, 2.2),
            matReflect
        );
        frontReflect.position.set(dirIn * flapLocalCenterX, L.upperY + L.upperH * 0.28, flapLocalZ + L.foamT * 0.5 + 0.003 * S);
        host.add(frontReflect);

        for (const [bIdx, yBelt] of [L.beltUpperY, L.beltLowerY].entries()) {
            const frontStrap = makeMesh(
                `belt_front_${sideTag}_${bIdx + 1}`,
                makeRoundedBox(L.panelW * 1.01, 0.038 * S, L.foamT + 0.018 * S, 0.008 * S, 2, 2.2),
                matWebbing
            );
            frontStrap.position.set(dirIn * flapLocalCenterX, yBelt, flapLocalZ + 0.002 * S);
            host.add(frontStrap);

            // Chunky quick-release buckle halves meeting at center seam
            const buckleHalf = makeMesh(
                `buckle_${sideTag}_${bIdx + 1}`,
                makeRoundedBox(0.044 * S, 0.056 * S, 0.026 * S, 0.007 * S, 2, 2.3),
                matPolymer
            );
            buckleHalf.position.set(dirIn * (L.panelW - 0.012 * S), yBelt, flapLocalZ + L.foamT * 0.5 + 0.016 * S);
            host.add(buckleHalf);

            const buckleBar = makeMesh(
                `buckle_clip_${sideTag}_${bIdx + 1}`,
                makeRoundedBox(0.014 * S, 0.042 * S, 0.012 * S, 0.004 * S, 2, 2.1),
                matMetal
            );
            buckleBar.position.set(dirIn * (L.panelW - 0.036 * S), yBelt, flapLocalZ + L.foamT * 0.5 + 0.022 * S);
            host.add(buckleBar);
        }
    }

    // Center zipper placket & metallic zipper pull on right flap inner seam
    const zipPlacket = makeMesh(
        'center_zip_placket',
        makeRoundedBox(0.026 * S, L.vestH * 0.88, 0.016 * S, 0.005 * S, 2, 2.2),
        matWebbing
    );
    zipPlacket.position.set(L.panelW + 0.004 * S, 0, flapLocalZ + L.foamT * 0.38);
    vestFlapROffset.add(zipPlacket);

    const zipPull = makeMesh(
        'center_zip_pull',
        makeRoundedBox(0.018 * S, 0.042 * S, 0.014 * S, 0.005 * S, 2, 2.2),
        matMetal
    );
    zipPull.position.set(L.panelW + 0.008 * S, L.upperY + L.upperH * 0.22, flapLocalZ + L.foamT * 0.52);
    vestFlapROffset.add(zipPull);

    // Front chest certification badge on Left Chest Panel
    mountSurfaceDecal('decal_chest_badge', chestUpperL, chestBadgeMat, [L.panelW * 0.72, 0.068 * S], {
        face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0, -0.022 * S]
    });

    // ---- 4. HERO ASYMMETRY: RIGHT CHEST RESCUE POCKET (ARTICULATED LID) & WHISTLE ----
    const pocketW = L.panelW * 0.68;
    const pocketH = L.lowerH * 0.56;
    const pocketD = 0.034 * S;
    const pocketBody = markNamedPart(makeMesh(
        'rescue_pocket_body',
        makeRecessedPanel(pocketW, pocketH, pocketD, 0.010 * S, 0.018 * S, 0.004 * S, { face: '+z' }),
        matWebbing
    ));
    pocketBody.position.set(flapLocalCenterX - 0.005 * S, L.lowerY + 0.042 * S, flapLocalZ + L.foamT * 0.5 + pocketD * 0.36);
    vestFlapROffset.add(pocketBody);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', vestFlapROffset, [
        flapLocalCenterX - 0.005 * S,
        L.lowerY + 0.042 * S + pocketH * 0.46,
        flapLocalZ + L.foamT * 0.5 + pocketD * 0.12
    ], {
        role: 'pocket_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-openAmount * 1.15, 0, 0] });

    const pocketFlap = makeMesh(
        'rescue_pocket_flap',
        makeRoundedBox(pocketW + 0.008 * S, 0.042 * S, pocketD + 0.010 * S, 0.007 * S, 2, 2.3),
        matShell
    );
    pocketFlap.position.set(0, -0.012 * S, pocketD * 0.42);
    const flapPullTab = makeMesh(
        'pocket_pull_tab',
        makeRoundedBox(0.026 * S, 0.022 * S, 0.012 * S, 0.004 * S, 2, 2.2),
        matPolymer
    );
    flapPullTab.position.set(0, -0.036 * S, pocketD * 0.84);
    lidOffset.add(pocketFlap, flapPullTab);

    // Emergency Marine Whistle & Lanyard clipped to Right Upper Chest D-ring
    const whistleRing = makeMesh(
        'whistle_d_ring',
        makeTaperedTube([
            [flapLocalCenterX - 0.024 * S, L.upperY + 0.018 * S, flapLocalZ + L.foamT * 0.5 + 0.004 * S],
            [flapLocalCenterX - 0.012 * S, L.upperY - 0.004 * S, flapLocalZ + L.foamT * 0.5 + 0.016 * S],
            [flapLocalCenterX + 0.012 * S, L.upperY - 0.004 * S, flapLocalZ + L.foamT * 0.5 + 0.016 * S],
            [flapLocalCenterX + 0.024 * S, L.upperY + 0.018 * S, flapLocalZ + L.foamT * 0.5 + 0.004 * S]
        ], 0.005 * S, 10, 6),
        matMetal
    );
    vestFlapROffset.add(whistleRing);

    const whistleCord = makeMesh(
        'whistle_lanyard',
        makeTaperedTube([
            [flapLocalCenterX, L.upperY - 0.002 * S, flapLocalZ + L.foamT * 0.5 + 0.014 * S],
            [flapLocalCenterX + 0.018 * S, L.upperY - 0.044 * S, flapLocalZ + L.foamT * 0.5 + 0.022 * S],
            [flapLocalCenterX + 0.008 * S, L.upperY - 0.072 * S, flapLocalZ + L.foamT * 0.5 + 0.018 * S]
        ], 0.0042 * S, 10, 6),
        matWebbing
    );
    vestFlapROffset.add(whistleCord);

    const whistleBody = markNamedPart(makeMesh(
        'rescue_whistle_body',
        makeRoundedBox(L.rWhistle * 2.1, L.rWhistle * 4.4, L.rWhistle * 1.9, 0.006 * S, 2, 2.3),
        matWhistle
    ));
    whistleBody.position.set(flapLocalCenterX + 0.008 * S, L.upperY - 0.095 * S, flapLocalZ + L.foamT * 0.5 + 0.018 * S);
    whistleBody.rotation.z = 0.14;
    vestFlapROffset.add(whistleBody);

    // ---- 5. HERO ASYMMETRY: LEFT CHEST WATERPROOF LED STROBE BEACON ----
    if (hasCollarAndStrobe) {
        const strobeBase = markNamedPart(makeMesh(
            'strobe_clip_base',
            makeRoundedBox(0.048 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.3),
            matPolymer
        ));
        strobeBase.position.set(-flapLocalCenterX + 0.018 * S, L.upperY + L.upperH * 0.36, flapLocalZ + L.foamT * 0.5 + 0.010 * S);
        vestFlapLOffset.add(strobeBase);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', vestFlapLOffset, [
            -flapLocalCenterX + 0.018 * S,
            L.upperY + L.upperH * 0.36,
            flapLocalZ + L.foamT * 0.5 + 0.022 * S
        ], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const strobeCollar = makeMesh(
            'strobe_metal_ring',
            makeLatheProfile([
                [0, 0], [L.rStrobe * 1.05, 0], [L.rStrobe * 1.08, 0.010 * S],
                [L.rStrobe * 0.92, 0.014 * S], [0, 0.014 * S]
            ], 14),
            matMetal
        );
        strobeCollar.rotation.x = Math.PI * 0.5;
        corePivot.add(strobeCollar);

        const strobeEmitter = makeMesh(
            'strobe_led_core',
            makeLatheProfile([
                [0, 0.006 * S], [L.rStrobe * 0.58, 0.008 * S],
                [L.rStrobe * 0.54, 0.026 * S], [0, 0.032 * S]
            ], 12),
            matStrobeCore,
            false
        );
        strobeEmitter.rotation.x = Math.PI * 0.5;
        corePivot.add(strobeEmitter);

        const strobeDome = makeMesh(
            'strobe_clear_dome',
            makeLatheProfile([
                [0, 0.008 * S], [L.rStrobe * 0.92, 0.010 * S],
                [L.rStrobe * 0.88, 0.028 * S], [L.rStrobe * 0.56, 0.042 * S], [0, 0.046 * S]
            ], 16),
            matStrobeGlass,
            false
        );
        strobeDome.rotation.x = Math.PI * 0.5;
        corePivot.add(strobeDome);
    }

    // ---- 6. SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('slot_1', vestFlapROffset, [flapLocalCenterX - 0.005 * S, L.lowerY + 0.042 * S, flapLocalZ + L.foamT * 0.5 + 0.030 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addCollider({
        name: 'col_vest_back', type: 'box', parentNode: animGroup,
        center: [0, 0, L.backZ], halfExtents: [L.torsoHalfW * 1.02, L.vestH * 0.52, L.backT * 0.65], layer: 'equipment'
    });
    addCollider({
        name: 'col_vest_chest_l', type: 'box', parentNode: vestFlapLPivot,
        center: [-flapLocalCenterX, 0, flapLocalZ], halfExtents: [L.panelW * 0.54, L.vestH * 0.50, L.foamT * 0.68], layer: 'equipment'
    });
    addCollider({
        name: 'col_vest_chest_r', type: 'box', parentNode: vestFlapRPivot,
        center: [flapLocalCenterX, 0, flapLocalZ], halfExtents: [L.panelW * 0.54, L.vestH * 0.50, L.foamT * 0.68], layer: 'equipment'
    });
    if (hasCollarAndStrobe) {
        addCollider({
            name: 'col_vest_collar', type: 'box', parentNode: animGroup,
            center: [0, L.shoulderTopY + L.collarH * 0.45, L.backZ * 0.68],
            halfExtents: [L.torsoHalfW * 0.88, L.collarH * 0.55, 0.11 * S], layer: 'equipment'
        });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}