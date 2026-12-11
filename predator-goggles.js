// Asset: predator_goggles | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'predator_goggles',
    name: 'Predator Thermal Goggles',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.24,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_face', 'flip_up_optics', 'foldable_temples'],
    sceneTags: ['goggles', 'face_wear', 'wearable', 'scifi', 'tactical', 'predator', 'thermal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jungle_hunter', options: ['jungle_hunter', 'cyber_obsidian', 'arctic_recon'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        opticTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasRearStrap: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Jungle Hunter',
            values: { colorway: 'jungle_hunter', fitClearance: 1.0, opticTier: 2, hasRearStrap: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Recon Compact',
            values: { colorway: 'arctic_recon', fitClearance: 0.9, opticTier: 1, hasRearStrap: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Quad Apex Hunter',
            values: { colorway: 'jungle_hunter', fitClearance: 1.15, opticTier: 3, hasRearStrap: true, openAmount: 0.0, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Thermal Lock',
            values: { colorway: 'cyber_obsidian', fitClearance: 1.0, opticTier: 3, hasRearStrap: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Flipped-Up Standby',
            values: { colorway: 'cyber_obsidian', fitClearance: 1.05, opticTier: 2, hasRearStrap: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['scifi_hunter_helmet', 'tactical_recon_backpack', 'plasma_wrist_blade', 'thermal_scanner_visor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeCurvedPatch, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jungle_hunter', 'cyber_obsidian', 'arctic_recon'], 'jungle_hunter');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.15, 1.0);
    const opticTier = clampInt(options.opticTier, 1, 3, 2);
    const hasRearStrap = options.hasRearStrap !== undefined ? Boolean(options.hasRearStrap) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, opticTier, hasRearStrap, openAmount, nightMode, scale: S });

    const PALETTES = {
        jungle_hunter: {
            armor: '#4A5058',
            trim: '#C89B4B',
            gasket: '#2B3038',
            strap: '#3D443B',
            glass: '#8FD3F4',
            optic: '#FF3B4E',
            hud: '#FF9E2C'
        },
        cyber_obsidian: {
            armor: '#2E333B',
            trim: '#8A98A8',
            gasket: '#1F242B',
            strap: '#343B46',
            glass: '#7AC7F0',
            optic: '#00E5FF',
            hud: '#38BDF8'
        },
        arctic_recon: {
            armor: '#D8E0E8',
            trim: '#46505C',
            gasket: '#38404A',
            strap: '#5A6470',
            glass: '#A4DCF8',
            optic: '#FF9E2C',
            hud: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.jungle_hunter;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const L = strictLayout({
        S,
        templeHalfW: Math.max(0.145 * fitClearance, clr.templeHalfW || 0.162 * fitClearance) * S,
        templeLen: Math.max(0.195 * fitClearance, clr.templeLen || 0.215 * fitClearance) * S,
        bridgeZ: (clr.bridgeZ !== undefined ? clr.bridgeZ : 0.022) * S,
        templeY: 0.016 * S,
        templeHingeZ: -0.008 * S,
        flipHingeY: 0.048 * S,
        flipHingeZ: 0.032 * S,
        shroudHalfW: 0.132 * S * (0.94 + 0.06 * fitClearance),
        shroudH: 0.092 * S,
        shroudD: 0.046 * S,
        lensSepX: 0.062 * S,
        rMainLens: 0.034 * S,
        rSatLens: 0.024 * S,
        rBolt: 0.007 * S,
        rLaserDot: 0.0045 * S,
        openAngleRad: -openAmount * (82 * Math.PI / 180)
    });

    const matArmor = makeMat('mat_goggle_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.56,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_goggle_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'knurled_grip', weathering: 'subtle'
    });
    const matGasket = makeMat('mat_goggle_gasket', 'secondary_trim', {
        color: pal.gasket, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matStrap = makeMat('mat_goggle_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_goggle_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matOptic = makeMat('mat_goggle_optic', 'emissive_core', {
        color: pal.optic, roughness: 0.14, metalness: 0.10,
        emissive: pal.optic, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: pal.optic, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.optic, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matHudDecal = makeCanvasDecal('mat_goggle_hud_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#181E26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hud;
        ctx.lineWidth = 5;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.optic;
        for (let i = 0; i < 4; i++) {
            ctx.fillRect(22 + i * 24, 24, 16, h - 48);
        }
        ctx.fillStyle = pal.hud;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('THERM-V4', 124, h * 0.46, w - 140);
        ctx.fillStyle = '#DDE7F2';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('IR LOCK', 124, h * 0.74, w - 140);
    }, {
        width: 256, height: 96, roughness: 0.22, metalness: 0.08,
        transparent: false,
        dayEmissive: pal.hud, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.hud, nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jungle_hunter;
        if (matByName.mat_goggle_armor) matByName.mat_goggle_armor.color.set(p.armor);
        if (matByName.mat_goggle_trim) matByName.mat_goggle_trim.color.set(p.trim);
        if (matByName.mat_goggle_gasket) matByName.mat_goggle_gasket.color.set(p.gasket);
        if (matByName.mat_goggle_strap) matByName.mat_goggle_strap.color.set(p.strap);
        if (matByName.mat_goggle_glass) matByName.mat_goggle_glass.color.set(p.glass);
        if (matByName.mat_goggle_optic) {
            matByName.mat_goggle_optic.color.set(p.optic);
            setDayEmissive(matByName.mat_goggle_optic, p.optic, 0.35);
            setNightEmissive(matByName.mat_goggle_optic, p.optic, 1.65);
        }
        if (matByName.mat_goggle_hud_decal) {
            setDayEmissive(matByName.mat_goggle_hud_decal, p.hud, 0.25);
            setNightEmissive(matByName.mat_goggle_hud_decal, p.hud, 1.35);
        }
    });

    // ---- 1. Fixed Brow Carrier & Nose-Bridge Mount (animGroup) ----
    const browCarrierPts = [
        [-L.templeHalfW, L.templeY, L.templeHingeZ],
        [-L.templeHalfW * 0.86, L.templeY + 0.022 * S, L.bridgeZ + 0.008 * S],
        [-L.templeHalfW * 0.35, L.flipHingeY, L.flipHingeZ - 0.004 * S],
        [0, L.flipHingeY + 0.004 * S, L.flipHingeZ],
        [L.templeHalfW * 0.35, L.flipHingeY, L.flipHingeZ - 0.004 * S],
        [L.templeHalfW * 0.86, L.templeY + 0.022 * S, L.bridgeZ + 0.008 * S],
        [L.templeHalfW, L.templeY, L.templeHingeZ]
    ];
    const browCarrier = markNamedPart(makeMesh(
        'brow_carrier_bar',
        makeTaperedTube(browCarrierPts, [0.011 * S, 0.013 * S, 0.015 * S, 0.016 * S, 0.015 * S, 0.013 * S, 0.011 * S], 20, 8, {
            profile: 'rect', aspect: 1.25, normalHint: [0, 1, 0]
        }),
        matArmor
    ));
    animGroup.add(browCarrier);

    const noseArchPts = [
        [-0.036 * S, -0.026 * S],
        [-0.024 * S, 0.036 * S],
        [0.024 * S, 0.036 * S],
        [0.036 * S, -0.026 * S],
        [0.020 * S, -0.030 * S],
        [0.012 * S, 0.014 * S],
        [-0.012 * S, 0.014 * S],
        [-0.020 * S, -0.030 * S]
    ];
    const noseBridge = markNamedPart(makeMesh(
        'nose_bridge_saddle',
        makeBeveledExtrude(noseArchPts, 0.018 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }),
        matArmor
    ));
    noseBridge.position.set(0, 0.008 * S, L.bridgeZ + 0.002 * S);
    animGroup.add(noseBridge);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const side = sgn > 0 ? 'l' : 'r';
        const pad = makeMesh(`nose_pad_${side}`, makeRoundedBox(0.016 * S, 0.024 * S, 0.012 * S, 0.005 * S, 2, 2.4), matGasket);
        pad.position.set(sgn * 0.024 * S, -0.012 * S, L.bridgeZ - 0.006 * S);
        pad.rotation.set(0.12, -sgn * 0.25, 0);
        animGroup.add(pad);

        const trunnion = makeMesh(`flip_trunnion_${side}`, makeRoundedBox(0.022 * S, 0.024 * S, 0.024 * S, 0.006 * S, 2, 2.3), matTrim);
        trunnion.position.set(sgn * 0.056 * S, L.flipHingeY, L.flipHingeZ);
        animGroup.add(trunnion);

        const hingeBlock = makeMesh(`temple_hinge_${side}`, makeRoundedBox(0.022 * S, 0.026 * S, 0.028 * S, 0.006 * S, 2, 2.3), matTrim);
        hingeBlock.position.set(sgn * L.templeHalfW, L.templeY, L.templeHingeZ);
        animGroup.add(hingeBlock);

        const pinGeo = makeLatheProfile([[0, -0.016 * S], [L.rBolt, -0.016 * S], [L.rBolt, 0.016 * S], [0, 0.016 * S]], 8);
        const pin = makeMesh(`temple_hinge_pin_${side}_${idx}`, pinGeo, matArmor);
        pin.position.set(sgn * L.templeHalfW, L.templeY, L.templeHingeZ);
        animGroup.add(pin);
    }

    // ---- 2. Articulated Flip-Up Predator Optic Chassis (frame_flip_pivot) ----
    const frameFlipPivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [0, L.flipHingeY, L.flipHingeZ], {
        role: 'goggle_flip',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-95, 0] },
        defaultOpenRatio: openAmount
    }));
    const frameFlipOffset = makeOffsetGroup(frameFlipPivot, 'frame_flip_offset', { rot: [L.openAngleRad, 0, 0] });

    const chassisLocalY = -L.flipHingeY + 0.002 * S;
    const chassisLocalZ = 0.022 * S;

    const shroudPts = [
        [-L.shroudHalfW, 0.010 * S],
        [-L.shroudHalfW * 0.88, 0.044 * S],
        [-0.036 * S, 0.050 * S],
        [0, 0.040 * S],
        [0.036 * S, 0.050 * S],
        [L.shroudHalfW * 0.88, 0.044 * S],
        [L.shroudHalfW, 0.010 * S],
        [L.shroudHalfW * 0.86, -0.038 * S],
        [0.036 * S, -0.042 * S],
        [0, -0.012 * S],
        [-0.036 * S, -0.042 * S],
        [-L.shroudHalfW * 0.86, -0.038 * S]
    ];
    const mainShroud = markNamedPart(makeMesh(
        'goggle_main_shroud',
        makeBeveledExtrude(shroudPts, L.shroudD, 0.006 * S, { axis: 'z', bevelSegments: 2 }),
        matArmor
    ));
    mainShroud.position.set(0, chassisLocalY, chassisLocalZ);
    frameFlipOffset.add(mainShroud);

    const gasketPts = shroudPts.map(([x, y]) => [x * 0.94, y * 0.92]);
    const gasketMesh = markNamedPart(makeMesh(
        'goggle_gasket_foam',
        makeBeveledExtrude(gasketPts, 0.018 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }),
        matGasket
    ));
    gasketMesh.position.set(0, chassisLocalY, chassisLocalZ - L.shroudD * 0.5 - 0.004 * S);
    frameFlipOffset.add(gasketMesh);

    const browPlate = markNamedPart(makeMesh(
        'brow_armor_plate',
        makeRoundedBox(L.shroudHalfW * 1.42, 0.018 * S, 0.044 * S, 0.005 * S, { segments: 2, smoothness: 2.35, taper: 0.88 }),
        matTrim
    ));
    browPlate.position.set(0, chassisLocalY + 0.048 * S, chassisLocalZ + 0.004 * S);
    frameFlipOffset.add(browPlate);

    mountSurfaceDecal('decal_brow_telemetry', browPlate, matHudDecal, [0.092 * S, 0.030 * S], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0045, parent: frameFlipOffset
    });

    const browVent = makeMesh(
        'brow_vent_recess',
        makeRecessedPanel(0.056 * S, 0.016 * S, 0.012 * S, 0.004 * S, 0.006 * S, 0.002 * S, { face: '+z' }),
        matGasket
    );
    browVent.position.set(0, chassisLocalY + 0.022 * S, chassisLocalZ + L.shroudD * 0.5 + 0.004 * S);
    frameFlipOffset.add(browVent);

    // ---- 3. Dual Primary Thermal Optic Barrels ----
    const mainBarrelProfile = [
        [0, 0],
        [L.rMainLens * 1.18, 0],
        [L.rMainLens * 1.18, 0.016 * S],
        [L.rMainLens * 1.06, 0.022 * S],
        [L.rMainLens * 1.06, 0.044 * S],
        [L.rMainLens * 0.94, 0.052 * S],
        [L.rMainLens * 0.94, 0.060 * S],
        [0, 0.060 * S]
    ];
    const focusRingProfile = [
        [0, 0],
        [L.rMainLens * 1.14, 0],
        [L.rMainLens * 1.14, 0.016 * S],
        [0, 0.016 * S]
    ];
    const glassDomeProfile = [
        [0, 0.012 * S],
        [L.rMainLens * 0.55, 0.010 * S],
        [L.rMainLens * 0.86, 0.004 * S],
        [L.rMainLens * 0.88, 0],
        [0, 0]
    ];

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const lensX = sgn * L.lensSepX;
        const lensY = chassisLocalY - 0.002 * S;
        const lensBaseZ = chassisLocalZ + L.shroudD * 0.35;

        const barrel = markNamedPart(makeMesh(`optic_barrel_${side}`, makeLatheProfile(mainBarrelProfile, 16), matArmor));
        barrel.rotation.x = Math.PI * 0.5;
        barrel.position.set(lensX, lensY, lensBaseZ);
        frameFlipOffset.add(barrel);

        const focusRing = makeMesh(`optic_focus_ring_${side}`, makeLatheProfile(focusRingProfile, 16), matTrim);
        focusRing.rotation.x = Math.PI * 0.5;
        focusRing.position.set(lensX, lensY, lensBaseZ + 0.024 * S);
        frameFlipOffset.add(focusRing);

        const baffle = makeMesh(
            `optic_baffle_${side}`,
            makeLatheProfile([[0, 0], [L.rMainLens * 0.82, 0], [L.rMainLens * 0.82, 0.006 * S], [0, 0.006 * S]], 14),
            matGasket
        );
        baffle.rotation.x = Math.PI * 0.5;
        baffle.position.set(lensX, lensY, lensBaseZ + 0.056 * S);
        frameFlipOffset.add(baffle);

        const irisRing = makeMesh(
            `optic_iris_${side}`,
            new THREE.TorusGeometry(L.rMainLens * 0.54, 0.0038 * S, 8, 18),
            matOptic,
            false
        );
        irisRing.position.set(lensX, lensY, lensBaseZ + 0.061 * S);
        frameFlipOffset.add(irisRing);

        const irisCore = makeMesh(
            `optic_iris_core_${side}`,
            new THREE.SphereGeometry(L.rMainLens * 0.22, 10, 8),
            matOptic,
            false
        );
        irisCore.scale.set(1, 1, 0.45);
        irisCore.position.set(lensX, lensY, lensBaseZ + 0.062 * S);
        frameFlipOffset.add(irisCore);

        const lensGlass = markNamedPart(makeMesh(`optic_glass_${side}`, makeLatheProfile(glassDomeProfile, 16), matGlass, false));
        lensGlass.rotation.x = Math.PI * 0.5;
        lensGlass.position.set(lensX, lensY, lensBaseZ + 0.060 * S);
        frameFlipOffset.add(lensGlass);

        const hood = makeMesh(
            `optic_hood_${side}`,
            makeCurvedPatch(L.rMainLens * 2.15, 0.036 * S, 0.006 * S, 0.42, 0.12, { segX: 8, segY: 4 }),
            matArmor
        );
        hood.rotation.set(Math.PI * 0.46, 0, -sgn * 0.14);
        hood.position.set(lensX, lensY + L.rMainLens * 1.12, lensBaseZ + 0.050 * S);
        frameFlipOffset.add(hood);

        const hingeLink = makeStrutBetween(
            `flip_link_${side}`,
            [sgn * 0.056 * S, 0, 0],
            [sgn * 0.056 * S, chassisLocalY + 0.038 * S, chassisLocalZ],
            [0.008 * S, 0.008 * S],
            matTrim,
            { embed: 0.008 * S, radialSeg: 8, parent: frameFlipOffset }
        );
        void hingeLink;
    }

    // ---- 4. Tier >= 2: Central Micro-Spectrometer + Asymmetric Predator Tri-Dot Laser Pod ----
    let laserSocketHost = frameFlipOffset;
    let laserSocketPos = [0, chassisLocalY, chassisLocalZ + L.shroudD * 0.5 + 0.062 * S];

    if (opticTier >= 2) {
        const centerPod = markNamedPart(makeMesh(
            'center_spectrometer_body',
            makeRoundedBox(0.032 * S, 0.026 * S, 0.040 * S, 0.006 * S, 2, 2.3),
            matArmor
        ));
        centerPod.position.set(0, chassisLocalY + 0.044 * S, chassisLocalZ + 0.036 * S);
        frameFlipOffset.add(centerPod);

        const centerLens = makeMesh(
            'center_spectrometer_lens',
            makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.010 * S], [0, 0.010 * S]], 12),
            matOptic,
            false
        );
        centerLens.rotation.x = Math.PI * 0.5;
        centerLens.position.set(0, chassisLocalY + 0.044 * S, chassisLocalZ + 0.054 * S);
        frameFlipOffset.add(centerLens);

        // Hero Asymmetry: Right-side (-X) Predator Tri-Dot Laser Targeter Pod
        const podX = -(L.shroudHalfW + 0.020 * S);
        const podY = chassisLocalY + 0.012 * S;
        const podZ = chassisLocalZ + 0.018 * S;

        makeStrutBetween(
            'laser_pod_bracket',
            [-L.shroudHalfW + 0.008 * S, podY, podZ - 0.006 * S],
            [podX + 0.004 * S, podY, podZ],
            [0.010 * S, 0.009 * S],
            matTrim,
            { embed: 0.008 * S, radialSeg: 8, parent: frameFlipOffset }
        );

        const laserHousing = markNamedPart(makeMesh(
            'laser_pod_housing',
            makeRoundedBox(0.032 * S, 0.038 * S, 0.068 * S, 0.007 * S, { segments: 2, smoothness: 2.3, taper: 0.92 }),
            matArmor
        ));
        laserHousing.position.set(podX, podY, podZ);
        frameFlipOffset.add(laserHousing);

        const laserRail = makeMesh(
            'laser_pod_rail',
            makeRoundedBox(0.010 * S, 0.014 * S, 0.056 * S, 0.003 * S, 2, 2.2),
            matTrim
        );
        laserRail.position.set(podX - 0.016 * S, podY, podZ - 0.002 * S);
        frameFlipOffset.add(laserRail);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', frameFlipOffset, [podX, podY, podZ + 0.034 * S], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const laserBezel = makeMesh(
            'laser_emitter_bezel',
            makeLatheProfile([[0, -0.004 * S], [0.016 * S, -0.004 * S], [0.016 * S, 0.006 * S], [0, 0.006 * S]], 12),
            matTrim
        );
        laserBezel.rotation.x = Math.PI * 0.5;
        corePivot.add(laserBezel);

        const triOffsets = [
            [0, 0.0075 * S],
            [-0.0068 * S, -0.0052 * S],
            [0.0068 * S, -0.0052 * S]
        ];
        for (const [dIdx, [dx, dy]] of triOffsets.entries()) {
            const dot = makeMesh(`predator_laser_dot_${dIdx + 1}`, new THREE.SphereGeometry(L.rLaserDot, 8, 6), matOptic, false);
            dot.position.set(dx, dy, 0.006 * S);
            corePivot.add(dot);
        }
        laserSocketHost = corePivot;
        laserSocketPos = [0, 0, 0.012 * S];

        // Opposite Left-side (+X) Asymmetric Calibration Dial & Power Conduit
        const dialX = L.shroudHalfW + 0.010 * S;
        const calibDial = markNamedPart(makeMesh(
            'calib_dial_l',
            makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.014 * S], [0.011 * S, 0.018 * S], [0, 0.018 * S]], 12),
            matTrim
        ));
        calibDial.rotation.z = -Math.PI * 0.5;
        calibDial.position.set(dialX - 0.004 * S, chassisLocalY + 0.008 * S, chassisLocalZ + 0.006 * S);
        frameFlipOffset.add(calibDial);

        const conduitPts = [
            [L.shroudHalfW - 0.008 * S, chassisLocalY - 0.018 * S, chassisLocalZ + 0.008 * S],
            [L.shroudHalfW + 0.014 * S, chassisLocalY - 0.010 * S, chassisLocalZ - 0.006 * S],
            [L.shroudHalfW * 0.94, chassisLocalY + 0.026 * S, chassisLocalZ - 0.010 * S]
        ];
        const conduit = makeMesh('power_conduit_l', makeTaperedTube(conduitPts, 0.0055 * S, 10, 6), matGasket);
        frameFlipOffset.add(conduit);
    }

    // ---- 5. Tier >= 3: Quad-Optic Panoramic Satellite Pods & Dorsal Crest Fins ----
    if (opticTier >= 3) {
        const satProfile = [
            [0, 0],
            [L.rSatLens * 1.12, 0],
            [L.rSatLens * 1.12, 0.018 * S],
            [L.rSatLens * 0.96, 0.036 * S],
            [0, 0.036 * S]
        ];
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const satX = sgn * (L.shroudHalfW * 0.94 + 0.010 * S);
            const satY = chassisLocalY - 0.022 * S;
            const satZ = chassisLocalZ + 0.018 * S;

            makeStrutBetween(
                `sat_arm_${side}`,
                [sgn * L.shroudHalfW * 0.78, satY + 0.008 * S, chassisLocalZ + 0.006 * S],
                [satX, satY, satZ + 0.006 * S],
                [0.009 * S, 0.008 * S],
                matTrim,
                { embed: 0.008 * S, radialSeg: 8, parent: frameFlipOffset }
            );

            const satBarrel = markNamedPart(makeMesh(`sat_optic_barrel_${side}`, makeLatheProfile(satProfile, 12), matArmor));
            satBarrel.rotation.set(Math.PI * 0.5, 0, -sgn * 0.28);
            satBarrel.position.set(satX, satY, satZ);
            frameFlipOffset.add(satBarrel);

            const satGlass = makeMesh(
                `sat_optic_glass_${side}`,
                new THREE.SphereGeometry(L.rSatLens * 0.84, 10, 8),
                matGlass,
                false
            );
            satGlass.scale.set(1, 1, 0.45);
            satGlass.position.set(satX + sgn * 0.009 * S, satY, satZ + 0.035 * S);
            frameFlipOffset.add(satGlass);

            const satCore = makeMesh(
                `sat_optic_core_${side}`,
                new THREE.SphereGeometry(L.rSatLens * 0.36, 8, 6),
                matOptic,
                false
            );
            satCore.position.set(satX + sgn * 0.007 * S, satY, satZ + 0.030 * S);
            frameFlipOffset.add(satCore);

            const finPts = [
                [0, 0],
                [0.016 * S, 0.024 * S],
                [0.050 * S, 0.018 * S],
                [0.044 * S, 0]
            ];
            const crestFin = makeMesh(
                `dorsal_crest_fin_${side}`,
                makeBeveledExtrude(finPts, 0.007 * S, 0.002 * S, { axis: 'x', bevelSegments: 2 }),
                matTrim
            );
            crestFin.position.set(sgn * 0.052 * S, chassisLocalY + 0.054 * S, chassisLocalZ - 0.014 * S);
            crestFin.rotation.z = -sgn * 0.18;
            frameFlipOffset.add(crestFin);
        }
    }

    // ---- 6. Foldable Armored Temple Arms & Articulated Rear Retention Strap ----
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const templePivot = markNamedPart(mountPivotAtLocal(
            `temple_${side}_pivot`,
            animGroup,
            [sgn * L.templeHalfW, L.templeY, L.templeHingeZ],
            {
                role: 'eyewear_temple',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: sgn > 0 ? { y: [0, 90] } : { y: [-90, 0] }
            }
        ));
        const templeOffset = makeOffsetGroup(templePivot, `temple_${side}_offset`, { rot: [0, 0, 0] });

        const armPts = [
            [0, 0, 0.008 * S],
            [sgn * 0.006 * S, 0.002 * S, -L.templeLen * 0.35],
            [sgn * 0.004 * S, -0.002 * S, -L.templeLen * 0.72],
            [-sgn * 0.006 * S, -0.026 * S, -L.templeLen * 0.94],
            [-sgn * 0.014 * S, -0.046 * S, -L.templeLen]
        ];
        const armMesh = markNamedPart(makeMesh(
            `temple_arm_${side}`,
            makeTaperedTube(armPts, [0.011 * S, 0.012 * S, 0.010 * S, 0.009 * S, 0.008 * S], 16, 8, {
                profile: 'rect', aspect: 1.55, normalHint: [0, 1, 0]
            }),
            matArmor
        ));
        templeOffset.add(armMesh);

        const sidePlate = makeMesh(
            `temple_armor_plate_${side}`,
            makeRoundedBox(0.010 * S, 0.024 * S, L.templeLen * 0.44, 0.003 * S, 2, 2.3),
            matTrim
        );
        sidePlate.position.set(sgn * 0.008 * S, 0.002 * S, -L.templeLen * 0.34);
        templeOffset.add(sidePlate);

        const sideLed = makeMesh(
            `temple_status_led_${side}`,
            makeRoundedBox(0.004 * S, 0.006 * S, 0.028 * S, 0.0015 * S, 1, 2.2),
            matOptic,
            false
        );
        sideLed.position.set(sgn * 0.013 * S, 0.002 * S, -L.templeLen * 0.34);
        templeOffset.add(sideLed);

        const earPad = makeMesh(
            `temple_ear_pad_${side}`,
            makeRoundedBox(0.012 * S, 0.018 * S, 0.044 * S, 0.005 * S, 2, 2.4),
            matGasket
        );
        earPad.position.set(-sgn * 0.008 * S, -0.034 * S, -L.templeLen * 0.92);
        earPad.rotation.x = 0.52;
        templeOffset.add(earPad);

        if (hasRearStrap) {
            const strapPts = [
                [sgn * 0.002 * S, -0.002 * S, -L.templeLen * 0.70],
                [-sgn * 0.012 * S, -0.004 * S, -L.templeLen * 0.96],
                [-sgn * L.templeHalfW * 0.46, -0.006 * S, -L.templeLen - 0.056 * S],
                [-sgn * L.templeHalfW + sgn * 0.006 * S, -0.006 * S, -L.templeLen - 0.068 * S]
            ];
            const strapMesh = markNamedPart(makeMesh(
                `rear_strap_${side}`,
                makeTaperedTube(strapPts, 0.015 * S, 14, 8, {
                    profile: 'strap', aspect: 1.8, normalHint: [0, 1, 0]
                }),
                matStrap
            ));
            templeOffset.add(strapMesh);

            const buckle = makeMesh(
                `strap_buckle_${side}`,
                makeRoundedBox(0.014 * S, 0.032 * S, 0.022 * S, 0.004 * S, 2, 2.3),
                matTrim
            );
            buckle.position.set(sgn * 0.004 * S, -0.002 * S, -L.templeLen * 0.72);
            templeOffset.add(buckle);

            const rearPack = markNamedPart(makeMesh(
                `rear_battery_half_${side}`,
                makeRoundedBox(0.042 * S, 0.044 * S, 0.026 * S, 0.007 * S, 2, 2.3),
                matArmor
            ));
            rearPack.position.set(-sgn * L.templeHalfW + sgn * 0.023 * S, -0.006 * S, -L.templeLen - 0.070 * S);
            templeOffset.add(rearPack);

            const rearLed = makeMesh(
                `rear_battery_led_${side}`,
                makeRoundedBox(0.018 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.2),
                matOptic,
                false
            );
            rearLed.position.set(-sgn * L.templeHalfW + sgn * 0.023 * S, 0.004 * S, -L.templeLen - 0.083 * S);
            templeOffset.add(rearLed);
        }

        addCollider({
            name: `col_temple_${side}`,
            type: 'box',
            parentNode: templeOffset,
            center: [0, -0.012 * S, -L.templeLen * 0.52],
            halfExtents: [0.018 * S, 0.028 * S, L.templeLen * 0.54],
            layer: 'equipment'
        });
    }

    // ---- 7. Sockets, Primary Collider & Finalize ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addSocket('laser_fx', laserSocketHost, laserSocketPos, [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });

    addCollider({
        name: 'col_goggle_front',
        type: 'box',
        parentNode: frameFlipOffset,
        center: [0, chassisLocalY + 0.006 * S, chassisLocalZ + 0.032 * S],
        halfExtents: [L.shroudHalfW + (opticTier >= 2 ? 0.036 * S : 0.010 * S), 0.056 * S, 0.056 * S],
        layer: 'equipment'
    });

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