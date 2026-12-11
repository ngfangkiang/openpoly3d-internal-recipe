// Asset: mech_visor_lens | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (face_wear) | Rig: hinge_mechanism | Pivot: attach-point
// Articulated mech pilot visor with flip-up panoramic lens, foldable temples, HUD reticle & rangefinder pod

export const meta = {
    id: 'mech_visor_lens',
    name: 'Mech Visor Lens',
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
    affordances: ['equippable_face', 'flip_visor', 'foldable_temples', 'hud_optics'],
    sceneTags: ['visor', 'mech', 'scifi', 'wearable', 'face_wear', 'optics'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'tactical_titan',
            options: ['tactical_titan', 'crimson_ace', 'cobalt_recon']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasRangefinder: { type: 'boolean', group: 'structure', default: true },
        hasSideVentShrouds: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Titan Visor',
            values: {
                colorway: 'tactical_titan',
                fitClearance: 1.0,
                openAmount: 0.0,
                hasRangefinder: true,
                hasSideVentShrouds: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Sleek Recon Frame',
            values: {
                colorway: 'cobalt_recon',
                fitClearance: 0.95,
                openAmount: 0.0,
                hasRangefinder: false,
                hasSideVentShrouds: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Heavy Crimson Ace',
            values: {
                colorway: 'crimson_ace',
                fitClearance: 1.15,
                openAmount: 0.0,
                hasRangefinder: true,
                hasSideVentShrouds: true,
                nightMode: false,
                scale: 1.2
            }
        },
        night_or_state: {
            label: 'Night Ops Flipped',
            values: {
                colorway: 'cobalt_recon',
                fitClearance: 1.0,
                openAmount: 0.75,
                hasRangefinder: true,
                hasSideVentShrouds: true,
                nightMode: true,
                scale: 1.05
            }
        },
        alt_silhouette: {
            label: 'Half-Tilt Skirmish',
            values: {
                colorway: 'crimson_ace',
                fitClearance: 1.05,
                openAmount: 0.5,
                hasRangefinder: true,
                hasSideVentShrouds: false,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: ['scifi_pilot_helmet', 'mecha_thruster_pack', 'tactical_hud_monocle', 'cyber_comms_headset'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_titan', 'crimson_ace', 'cobalt_recon'], 'tactical_titan');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasRangefinder = options.hasRangefinder !== undefined ? Boolean(options.hasRangefinder) : true;
    const hasSideVentShrouds = options.hasSideVentShrouds !== undefined ? Boolean(options.hasSideVentShrouds) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({
        colorway,
        fitClearance,
        openAmount,
        hasRangefinder,
        hasSideVentShrouds,
        nightMode,
        scale: S
    });

    const PALETTES = {
        tactical_titan: {
            armor: '#E6ECEF',
            frame: '#3A414A',
            hardware: '#B8C4D0',
            rubber: '#2A2F36',
            lens: '#00B8D4',
            emissive: '#00E5FF',
            hudBg: '#091A24'
        },
        crimson_ace: {
            armor: '#C93B4B',
            frame: '#2E333B',
            hardware: '#D4A24C',
            rubber: '#25282E',
            lens: '#FF9E2C',
            emissive: '#FF9E2C',
            hudBg: '#231409'
        },
        cobalt_recon: {
            armor: '#2F6FD6',
            frame: '#2C3440',
            hardware: '#B8C4D0',
            rubber: '#232830',
            lens: '#4CC9F0',
            emissive: '#00E5FF',
            hudBg: '#0A172B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_titan;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags
    });
    const clr = evalWearableClearance('face_wear', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const L = strictLayout({
        S,
        bridgeZ: Math.max(0.014, clr.bridgeZ || 0.018) * S,
        templeHalfW: Math.max(0.118, clr.templeHalfW || 0.132) * S,
        templeLen: Math.max(0.155, clr.templeLen || 0.172) * S,
        browY: 0.044 * S,
        hingeY: 0.032 * S,
        hingeZ: -0.024 * S,
        visorW: Math.max(0.228, (clr.templeHalfW || 0.132) * 1.82) * S,
        visorH: 0.088 * S,
        flipHingeY: 0.048 * S,
        flipHingeZ: (Math.max(0.014, clr.bridgeZ || 0.018) + 0.018) * S,
        lensCenterY: -0.040 * S,
        lensCenterZ: 0.022 * S,
        rPin: 0.0065 * S,
        rBolt: 0.0085 * S,
        rCore: 0.0115 * S,
        rPodLens: 0.013 * S,
        hasRangefinder: hasRangefinder ? 1 : 0,
        hasSideVentShrouds: hasSideVentShrouds ? 1 : 0
    });

    const matArmor = makeMat('mat_visor_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.42,
        metalness: 0.08,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_visor_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.56,
        metalness: 0.32,
        microKind: 'carbon_weave'
    });
    const matHardware = makeMat('mat_visor_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_visor_rubber', 'cloth_accent', {
        color: pal.rubber,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matLens = makeMat('mat_visor_lens', 'glass_clear', {
        color: pal.lens,
        roughness: 0.10,
        metalness: 0.30,
        transparent: true,
        opacity: 0.58,
        side: THREE.FrontSide,
        depthWrite: false,
        renderOrder: 4
    });
    const matEmissive = makeMat('mat_visor_emissive', 'emissive_core', {
        color: pal.emissive,
        roughness: 0.14,
        metalness: 0.10,
        emissive: pal.emissive,
        emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: pal.emissive,
        dayEmissiveIntensity: 0.35,
        nightEmissive: pal.emissive,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matHudDecal = makeCanvasDecal('mat_visor_hud_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.emissive;
        ctx.lineWidth = 4;
        ctx.strokeRect(20, 20, w - 40, h - 40);

        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, h * 0.28, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w * 0.5 - 64, h * 0.5);
        ctx.lineTo(w * 0.5 - 24, h * 0.5);
        ctx.moveTo(w * 0.5 + 24, h * 0.5);
        ctx.lineTo(w * 0.5 + 64, h * 0.5);
        ctx.moveTo(w * 0.5, h * 0.5 - 52);
        ctx.lineTo(w * 0.5, h * 0.5 - 20);
        ctx.moveTo(w * 0.5, h * 0.5 + 20);
        ctx.lineTo(w * 0.5, h * 0.5 + 52);
        ctx.stroke();

        for (let i = 0; i < 5; i++) {
            const ty = 44 + i * 38;
            ctx.fillStyle = pal.emissive;
            ctx.fillRect(38, ty, i === 2 ? 32 : 18, 4);
            ctx.fillRect(w - (i === 2 ? 70 : 56), ty, i === 2 ? 32 : 18, 4);
        }

        ctx.fillStyle = pal.emissive;
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('HUD-MK4', 36, h - 34, 150);
        ctx.textAlign = 'right';
        ctx.fillText('LOCK 98%', w - 36, h - 34, 150);
    }, {
        width: 512,
        height: 256,
        roughness: 0.20,
        metalness: 0.05,
        transparent: true,
        emissive: pal.emissive,
        emissiveIntensity: nightMode ? 1.35 : 0.45,
        dayEmissive: pal.emissive,
        dayEmissiveIntensity: 0.45,
        nightEmissive: pal.emissive,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_titan;
        if (matByName.mat_visor_armor) matByName.mat_visor_armor.color.set(p.armor);
        if (matByName.mat_visor_frame) matByName.mat_visor_frame.color.set(p.frame);
        if (matByName.mat_visor_hardware) matByName.mat_visor_hardware.color.set(p.hardware);
        if (matByName.mat_visor_rubber) matByName.mat_visor_rubber.color.set(p.rubber);
        if (matByName.mat_visor_lens) matByName.mat_visor_lens.color.set(p.lens);
        if (matByName.mat_visor_emissive) {
            matByName.mat_visor_emissive.color.set(p.emissive);
            setDayEmissive(matByName.mat_visor_emissive, p.emissive, 0.35);
            setNightEmissive(matByName.mat_visor_emissive, p.emissive, 1.45);
        }
        if (matByName.mat_visor_hud_decal) {
            setDayEmissive(matByName.mat_visor_hud_decal, p.emissive, 0.45);
            setNightEmissive(matByName.mat_visor_hud_decal, p.emissive, 1.35);
        }
    });

    // 1. Stationary Carrier Frame (Nose Bridge + Brow Arch + Temple Hinge Blocks)
    const browPts = [
        [-L.templeHalfW, L.hingeY, L.hingeZ],
        [-L.templeHalfW * 0.92, L.browY - 0.004 * S, L.bridgeZ - 0.012 * S],
        [-L.templeHalfW * 0.42, L.browY, L.bridgeZ + 0.006 * S],
        [0, L.browY + 0.004 * S, L.bridgeZ + 0.010 * S],
        [L.templeHalfW * 0.42, L.browY, L.bridgeZ + 0.006 * S],
        [L.templeHalfW * 0.92, L.browY - 0.004 * S, L.bridgeZ - 0.012 * S],
        [L.templeHalfW, L.hingeY, L.hingeZ]
    ];
    const browCarrier = markNamedPart(makeMesh(
        'carrier_brow_arch',
        makeTaperedTube(browPts, [0.011 * S, 0.013 * S, 0.014 * S, 0.015 * S, 0.014 * S, 0.013 * S, 0.011 * S], 20, 8, {
            profile: 'rect',
            aspect: 0.72,
            normalHint: [0, 1, 0]
        }),
        matFrame
    ));
    animGroup.add(browCarrier);

    const noseArchPts = [
        [-0.028 * S, -0.008 * S, L.bridgeZ - 0.004 * S],
        [-0.018 * S, 0.022 * S, L.bridgeZ + 0.005 * S],
        [0, L.browY - 0.002 * S, L.bridgeZ + 0.008 * S],
        [0.018 * S, 0.022 * S, L.bridgeZ + 0.005 * S],
        [0.028 * S, -0.008 * S, L.bridgeZ - 0.004 * S]
    ];
    const noseBridge = markNamedPart(makeMesh(
        'carrier_nose_bridge',
        makeTaperedTube(noseArchPts, 0.0075 * S, 14, 8, { profile: 'd_trim', aspect: 0.85, normalHint: [0, 0, 1] }),
        matFrame
    ));
    animGroup.add(noseBridge);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nosePad = makeMesh(
            `carrier_nose_pad_${side}`,
            makeRoundedBox(0.012 * S, 0.022 * S, 0.016 * S, 0.004 * S, 2, 2.5),
            matRubber
        );
        nosePad.position.set(sgn * 0.024 * S, -0.005 * S, L.bridgeZ - 0.010 * S);
        nosePad.rotation.set(0.18, sgn * 0.38, sgn * 0.16);
        animGroup.add(nosePad);

        const hingeBlock = markNamedPart(makeMesh(
            `carrier_hinge_block_${side}`,
            makeRoundedBox(0.024 * S, 0.030 * S, 0.032 * S, 0.006 * S, 2, 2.3),
            matFrame
        ));
        hingeBlock.position.set(sgn * L.templeHalfW, L.hingeY, L.hingeZ);
        animGroup.add(hingeBlock);

        const hingeBolt = makeMesh(
            `carrier_hinge_bolt_${side}`,
            makeLatheProfile([
                [0, -0.019 * S], [L.rBolt, -0.019 * S], [L.rBolt, 0.019 * S], [0, 0.019 * S]
            ], 8),
            matHardware
        );
        hingeBolt.position.set(sgn * L.templeHalfW, L.hingeY, L.hingeZ);
        animGroup.add(hingeBolt);

        const clevis = makeMesh(
            `carrier_flip_clevis_${side}`,
            makeRoundedBox(0.014 * S, 0.020 * S, 0.024 * S, 0.004 * S, 2, 2.3),
            matHardware
        );
        clevis.position.set(sgn * 0.034 * S, L.flipHingeY, L.flipHingeZ - 0.004 * S);
        animGroup.add(clevis);
    }

    const browPin = makeMesh(
        'carrier_flip_pin',
        makeLatheProfile([
            [0, -0.044 * S], [L.rPin, -0.044 * S], [L.rPin, 0.044 * S], [0, 0.044 * S]
        ], 10),
        matHardware
    );
    browPin.rotation.z = Math.PI * 0.5;
    browPin.position.set(0, L.flipHingeY, L.flipHingeZ);
    animGroup.add(browPin);

    // 2. Flip-Up Visor Lens Assembly (frame_flip_pivot -> frame_flip_offset)
    const frameFlipPivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [0, L.flipHingeY, L.flipHingeZ], {
        role: 'visor_flip',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-95, 0] },
        defaultOpenRatio: openAmount
    }));

    const flipRad = -openAmount * (80 * Math.PI / 180);
    const frameFlipOffset = makeOffsetGroup(frameFlipPivot, 'frame_flip_offset', { rot: [flipRad, 0, 0] });

    const cowlPts = [
        [-L.visorW * 0.52, -0.010 * S, -0.016 * S],
        [-L.visorW * 0.32, 0.008 * S, 0.016 * S],
        [0, 0.014 * S, 0.028 * S],
        [L.visorW * 0.32, 0.008 * S, 0.016 * S],
        [L.visorW * 0.52, -0.010 * S, -0.016 * S]
    ];
    const browCowl = markNamedPart(makeMesh(
        'visor_brow_cowl',
        makeTaperedTube(cowlPts, [0.014 * S, 0.019 * S, 0.022 * S, 0.019 * S, 0.014 * S], 22, 8, {
            profile: 'rect',
            aspect: 0.78,
            normalHint: [0, 1, 0]
        }),
        matArmor
    ));
    frameFlipOffset.add(browCowl);

    const crestHousing = markNamedPart(makeMesh(
        'visor_crest_housing',
        makeRoundedBox(0.068 * S, 0.032 * S, 0.034 * S, 0.008 * S, 2, 2.35, 0.88),
        matArmor
    ));
    crestHousing.position.set(0, 0.018 * S, 0.018 * S);
    frameFlipOffset.add(crestHousing);

    const browVent = makeMesh(
        'visor_brow_vent',
        makeRecessedPanel(0.044 * S, 0.014 * S, 0.010 * S, 0.004 * S, 0.005 * S, 0.0018 * S, { upAxis: '+y' }),
        matFrame
    );
    browVent.position.set(0, 0.036 * S, 0.016 * S);
    frameFlipOffset.add(browVent);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', frameFlipOffset, [0, 0.016 * S, 0.034 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRing = makeMesh(
        'visor_optic_ring',
        makeLatheProfile([
            [0, -0.006 * S], [L.rCore * 1.25, -0.006 * S], [L.rCore * 1.25, 0.005 * S], [L.rCore * 0.85, 0.007 * S], [0, 0.005 * S]
        ], 14),
        matHardware
    );
    coreRing.rotation.x = Math.PI * 0.5;
    const coreGem = makeMesh(
        'visor_optic_core',
        makeLatheProfile([
            [0, -0.002 * S], [L.rCore * 0.78, -0.002 * S], [L.rCore * 0.72, 0.006 * S], [0, 0.009 * S]
        ], 12),
        matEmissive,
        false
    );
    coreGem.rotation.x = Math.PI * 0.5;
    coreGem.position.z = 0.003 * S;
    corePivot.add(coreRing, coreGem);

    const mainLens = markNamedPart(makeMesh(
        'visor_main_lens',
        makeCurvedPatch(L.visorW, L.visorH, 0.010 * S, 0.38, 0.08, { segX: 20, segY: 8, oval: 0.16 }),
        matLens,
        false
    ));
    mainLens.position.set(0, L.lensCenterY, L.lensCenterZ + 0.010 * S);
    frameFlipOffset.add(mainLens);

    const innerBackdrop = makeMesh(
        'visor_hud_backdrop',
        makeCurvedPatch(L.visorW * 0.88, L.visorH * 0.78, 0.005 * S, 0.36, 0.06, { segX: 16, segY: 6, oval: 0.14 }),
        matFrame
    );
    innerBackdrop.position.set(0, L.lensCenterY, L.lensCenterZ - 0.004 * S);
    frameFlipOffset.add(innerBackdrop);

    mountSurfaceDecal('visor_hud_reticle', innerBackdrop, matHudDecal, [L.visorW * 0.76, L.visorH * 0.64], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: frameFlipOffset
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const lowerBezelPts = [
            [sgn * 0.026 * S, L.lensCenterY - L.visorH * 0.42, L.lensCenterZ + 0.008 * S],
            [sgn * L.visorW * 0.28, L.lensCenterY - L.visorH * 0.48, L.lensCenterZ + 0.001 * S],
            [sgn * L.visorW * 0.50, L.lensCenterY - L.visorH * 0.22, L.lensCenterZ - 0.036 * S],
            [sgn * L.visorW * 0.51, -0.008 * S, -0.014 * S]
        ];
        const lowerBezel = makeMesh(
            `visor_lower_bezel_${side}`,
            makeTaperedTube(lowerBezelPts, [0.008 * S, 0.010 * S, 0.011 * S, 0.012 * S], 14, 8, {
                profile: 'rect',
                aspect: 0.75,
                normalHint: [0, 1, 0]
            }),
            matArmor
        );
        frameFlipOffset.add(lowerBezel);

        const sideLed = makeMesh(
            `visor_status_led_${side}`,
            makeRoundedBox(0.018 * S, 0.007 * S, 0.008 * S, 0.002 * S, 2, 2.2),
            matEmissive,
            false
        );
        sideLed.position.set(sgn * L.visorW * 0.40, 0.003 * S, 0.018 * S);
        sideLed.rotation.y = sgn * 0.34;
        frameFlipOffset.add(sideLed);

        const browTrim = makeMesh(
            `visor_brow_trim_${side}`,
            makeRoundedBox(0.040 * S, 0.009 * S, 0.012 * S, 0.0025 * S, 2, 2.2),
            matHardware
        );
        browTrim.position.set(sgn * 0.056 * S, 0.016 * S, 0.022 * S);
        browTrim.rotation.y = sgn * 0.22;
        frameFlipOffset.add(browTrim);
    }

    // Asymmetric Right-Side Rangefinder Pod (Hero Focal Accent)
    if (hasRangefinder) {
        const podX = -L.visorW * 0.56;
        const podY = -0.016 * S;
        const podZ = 0.002 * S;
        const podBracket = makeStrutBetween(
            'rangefinder_mount_strut',
            [-L.visorW * 0.47, -0.010 * S, -0.010 * S],
            [podX + 0.006 * S, podY, podZ],
            0.009 * S,
            matHardware,
            { embed: 0.010 * S, radialSeg: 8, parent: frameFlipOffset }
        );
        markNamedPart(podBracket);

        const podBody = markNamedPart(makeMesh(
            'rangefinder_pod_body',
            makeRoundedBox(0.032 * S, 0.036 * S, 0.068 * S, 0.007 * S, 2, 2.3),
            matArmor
        ));
        podBody.position.set(podX, podY, podZ);
        frameFlipOffset.add(podBody);

        const podCollar = makeMesh(
            'rangefinder_lens_collar',
            makeLatheProfile([
                [0, -0.008 * S], [L.rPodLens * 1.18, -0.008 * S], [L.rPodLens * 1.18, 0.010 * S], [L.rPodLens * 0.92, 0.012 * S], [0, 0.008 * S]
            ], 14),
            matHardware
        );
        podCollar.rotation.x = Math.PI * 0.5;
        podCollar.position.set(podX, podY, podZ + 0.034 * S);
        frameFlipOffset.add(podCollar);

        const podLens = makeMesh(
            'rangefinder_lens_glass',
            makeLatheProfile([
                [0, -0.002 * S], [L.rPodLens * 0.84, -0.002 * S], [L.rPodLens * 0.76, 0.005 * S], [0, 0.008 * S]
            ], 12),
            matEmissive,
            false
        );
        podLens.rotation.x = Math.PI * 0.5;
        podLens.position.set(podX, podY, podZ + 0.040 * S);
        frameFlipOffset.add(podLens);

        const podAntenna = makeMesh(
            'rangefinder_antenna',
            makeTaperedTube([
                [podX, podY + 0.014 * S, podZ - 0.018 * S],
                [podX - 0.006 * S, podY + 0.088 * S, podZ - 0.036 * S]
            ], [0.0045 * S, 0.0022 * S], 10, 6),
            matHardware
        );
        frameFlipOffset.add(podAntenna);

        const podTipLed = makeMesh(
            'rangefinder_antenna_tip',
            makeRoundedBox(0.008 * S, 0.008 * S, 0.008 * S, 0.0025 * S, 2, 2.4),
            matEmissive,
            false
        );
        podTipLed.position.set(podX - 0.006 * S, podY + 0.088 * S, podZ - 0.036 * S);
        frameFlipOffset.add(podTipLed);
    }

    // 3. Foldable Temple Arms (temple_l_pivot & temple_r_pivot along ear planes)
    const templePivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tPivot = markNamedPart(mountPivotAtLocal(`temple_${side}_pivot`, animGroup, [sgn * L.templeHalfW, L.hingeY, L.hingeZ], {
            role: 'temple_fold',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: side === 'l' ? [0, 90] : [-90, 0] }
        }));
        templePivots[side] = tPivot;

        const armPts = [
            [0, 0, 0.004 * S],
            [sgn * 0.006 * S, 0.002 * S, -L.templeLen * 0.36],
            [sgn * 0.004 * S, -0.002 * S, -L.templeLen * 0.74],
            [0, -0.018 * S, -L.templeLen * 0.94],
            [-sgn * 0.008 * S, -0.044 * S, -L.templeLen]
        ];
        const armMesh = markNamedPart(makeMesh(
            `temple_arm_${side}`,
            makeTaperedTube(armPts, [0.013 * S, 0.014 * S, 0.012 * S, 0.010 * S, 0.008 * S], 16, 8, {
                profile: 'rect',
                aspect: 1.35,
                normalHint: [0, 1, 0]
            }),
            matArmor
        ));
        tPivot.add(armMesh);

        const gripPts = [
            [sgn * 0.003 * S, -0.004 * S, -L.templeLen * 0.68],
            [-sgn * 0.001 * S, -0.020 * S, -L.templeLen * 0.92],
            [-sgn * 0.009 * S, -0.046 * S, -L.templeLen * 1.02]
        ];
        const gripSleeve = makeMesh(
            `temple_rubber_grip_${side}`,
            makeTaperedTube(gripPts, [0.0135 * S, 0.0125 * S, 0.0105 * S], 10, 8, {
                profile: 'round',
                normalHint: [0, 1, 0]
            }),
            matRubber
        );
        tPivot.add(gripSleeve);

        const rearLug = makeMesh(
            `temple_rear_lug_${side}`,
            makeRoundedBox(0.014 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2, 2.3),
            matFrame
        );
        rearLug.position.set(sgn * 0.008 * S, -0.002 * S, -L.templeLen * 0.66);
        tPivot.add(rearLug);

        const hingeCap = makeMesh(
            `temple_hinge_cap_${side}`,
            makeRoundedBox(0.018 * S, 0.024 * S, 0.022 * S, 0.005 * S, 2, 2.3),
            matHardware
        );
        hingeCap.position.set(sgn * 0.006 * S, 0, -0.014 * S);
        tPivot.add(hingeCap);

        if (hasSideVentShrouds) {
            const shroud = markNamedPart(makeMesh(
                `temple_vent_shroud_${side}`,
                makeRecessedPanel(0.016 * S, 0.036 * S, 0.072 * S, 0.005 * S, 0.007 * S, 0.002 * S, {
                    upAxis: side === 'l' ? '+x' : '-x'
                }),
                matFrame
            ));
            shroud.position.set(sgn * 0.014 * S, 0.001 * S, -L.templeLen * 0.34);
            tPivot.add(shroud);

            const fin = makeMesh(
                `temple_armor_fin_${side}`,
                makeRoundedBox(0.010 * S, 0.022 * S, 0.056 * S, 0.003 * S, 2, 2.2),
                matArmor
            );
            fin.position.set(sgn * 0.018 * S, 0.014 * S, -L.templeLen * 0.36);
            tPivot.add(fin);

            const rivet = makeMesh(
                `temple_shroud_bolt_${side}`,
                makeLatheProfile([
                    [0, -0.005 * S], [0.0055 * S, -0.005 * S], [0.0055 * S, 0.005 * S], [0, 0.005 * S]
                ], 8),
                matHardware
            );
            rivet.rotation.z = Math.PI * 0.5;
            rivet.position.set(sgn * 0.022 * S, 0.001 * S, -L.templeLen * 0.52);
            tPivot.add(rivet);
        }
    }

    // 4. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addSocket('optic_rail', frameFlipOffset, [L.visorW * 0.36, 0.026 * S, 0.014 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addCollider({
        name: 'col_visor_front',
        type: 'box',
        parentNode: frameFlipOffset,
        center: [0, L.lensCenterY + 0.012 * S, L.lensCenterZ],
        halfExtents: [L.visorW * 0.54, L.visorH * 0.62, 0.042 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_temple_l',
        type: 'box',
        parentNode: templePivots.l,
        center: [0.006 * S, -0.012 * S, -L.templeLen * 0.5],
        halfExtents: [0.022 * S, 0.032 * S, L.templeLen * 0.52],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_temple_r',
        type: 'box',
        parentNode: templePivots.r,
        center: [-0.006 * S, -0.012 * S, -L.templeLen * 0.5],
        halfExtents: [0.022 * S, 0.032 * S, L.templeLen * 0.52],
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