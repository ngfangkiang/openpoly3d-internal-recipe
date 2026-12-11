// Asset: tactical_drop_leg_holster | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted stylized tactical drop-leg holster rig with contoured thigh shroud, QLS fork, hollow Kydex shell,
// articulated SLS retention hood (lid_pivot), ALS thumb lever (lever_pivot), dual thigh straps, and modular mag pouch.

export const meta = {
    id: 'tactical_drop_leg_holster',
    name: 'Tactical Drop Leg Holster',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.36,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_thigh', 'articulated_retention_hood', 'modular_sidearm_slot'],
    sceneTags: ['tactical', 'holster', 'wearable', 'military', 'scifi', 'thigh_rig'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'ranger_od',
            options: ['ranger_od', 'coyote_tan', 'midnight_swat', 'cyber_unit']
        },
        fitClearance: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.9,
            max: 1.25,
            step: 0.05
        },
        strapMode: {
            type: 'select',
            group: 'structure',
            default: 'worn',
            options: ['worn', 'tucked']
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.2
        },
        hasMagPouch: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.2,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Ranger OD Field Rig',
            values: {
                colorway: 'ranger_od',
                fitClearance: 1.0,
                strapMode: 'worn',
                openAmount: 0.0,
                hasMagPouch: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact SWAT Stowed',
            values: {
                colorway: 'midnight_swat',
                fitClearance: 0.9,
                strapMode: 'tucked',
                openAmount: 0.0,
                hasMagPouch: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Heavy Coyote Armor Fit',
            values: {
                colorway: 'coyote_tan',
                fitClearance: 1.2,
                strapMode: 'worn',
                openAmount: 0.4,
                hasMagPouch: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night Ops Draw Ready',
            values: {
                colorway: 'cyber_unit',
                fitClearance: 1.05,
                strapMode: 'worn',
                openAmount: 0.8,
                hasMagPouch: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Coyote Quick-Mount',
            values: {
                colorway: 'coyote_tan',
                fitClearance: 1.0,
                strapMode: 'tucked',
                openAmount: 0.2,
                hasMagPouch: true,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'tactical_compact_sidearm',
        'tactical_plate_carrier',
        'tactical_nvg_helmet',
        'tactical_ammo_pouch_kit'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_od', 'coyote_tan', 'midnight_swat', 'cyber_unit'], 'ranger_od');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.25, 1.0);
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasMagPouch = options.hasMagPouch !== undefined ? Boolean(options.hasMagPouch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, strapMode, openAmount, hasMagPouch, nightMode, scale: S });

    const PALETTES = {
        ranger_od: {
            shell: '#4B5A45',
            nylon: '#374234',
            rubber: '#262B2E',
            metal: '#8A95A0',
            brass: '#C99A49',
            emissive: '#FF9E2C',
            code: 'TAC-07'
        },
        coyote_tan: {
            shell: '#B3936B',
            nylon: '#8C704E',
            rubber: '#342E29',
            metal: '#6E747B',
            brass: '#D4A24C',
            emissive: '#FF9E2C',
            code: 'DES-42'
        },
        midnight_swat: {
            shell: '#353C46',
            nylon: '#252A32',
            rubber: '#1C2026',
            metal: '#A6B2BE',
            brass: '#B8C4D0',
            emissive: '#00E5FF',
            code: 'SWT-09'
        },
        cyber_unit: {
            shell: '#424C5C',
            nylon: '#2A313E',
            rubber: '#1D222B',
            metal: '#B8C4D0',
            brass: '#D4A24C',
            emissive: '#00E5FF',
            code: 'CYB-88'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_od;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags
    });
    const clr = evalWearableClearance('backpack', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        fitClearance,
        shroudW: 0.168 * S,
        shroudH: 0.236 * S,
        shroudT: 0.016 * S,
        shroudZ: Math.max(0.010 * S, (clr.mountZ || 0) * S + 0.010 * S),
        qlsZ: 0.025 * S,
        forkZ: 0.039 * S,
        holsterCenterZ: 0.086 * S,
        holsterW: 0.088 * S,
        holsterH: 0.184 * S,
        holsterD: 0.080 * S,
        holsterY: -0.012 * S,
        hoodPivotY: 0.068 * S,
        hoodPivotZ: 0.072 * S,
        leverPivotX: -0.044 * S,
        leverPivotY: 0.060 * S,
        leverPivotZ: 0.064 * S,
        hangerPivotY: 0.114 * S,
        thighRx: 0.096 * S * fitClearance,
        thighRz: 0.098 * S * fitClearance,
        strapUpperY: 0.066 * S,
        strapLowerY: -0.066 * S,
        rBolt: 0.0075 * S,
        rTrunnion: 0.015 * S,
        openRad: openAmount * (Math.PI * 0.46),
        leverRad: openAmount * 0.40
    });

    const matShell = makeMat('mat_holster_shell', 'primary_surface', {
        color: pal.shell,
        roughness: 0.44,
        metalness: 0.05,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matNylon = makeMat('mat_shroud_nylon', 'cloth_accent', {
        color: pal.nylon,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold',
        weathering: 'subtle'
    });
    const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.72,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matMetal = makeMat('mat_tactical_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_accent_hardware', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.55,
        hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_beacon_lens', 'emissive_core', {
        color: pal.emissive,
        roughness: 0.12,
        metalness: 0.10,
        emissive: pal.emissive,
        emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: pal.emissive,
        dayEmissiveIntensity: 0.25,
        nightEmissive: pal.emissive,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const decalStencil = makeCanvasDecal('mat_holster_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(245, 240, 225, 0.88)';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = 'rgba(245, 240, 225, 0.92)';
        ctx.fillRect(34, 42, w - 68, 12);
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.44, w - 56);
        ctx.font = 'bold 26px monospace';
        ctx.fillText('LVL-III SLS', w * 0.5, h * 0.68, w - 56);
        ctx.fillRect(58, h - 54, w - 116, 8);
    }, {
        width: 256,
        height: 256,
        roughness: 0.52,
        metalness: 0.04,
        alphaTest: 0.25
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_od;
        if (matByName.mat_holster_shell) matByName.mat_holster_shell.color.set(p.shell);
        if (matByName.mat_shroud_nylon) matByName.mat_shroud_nylon.color.set(p.nylon);
        if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
        if (matByName.mat_tactical_metal) matByName.mat_tactical_metal.color.set(p.metal);
        if (matByName.mat_accent_hardware) matByName.mat_accent_hardware.color.set(p.brass);
        if (matByName.mat_beacon_lens) {
            matByName.mat_beacon_lens.color.set(p.emissive);
            setDayEmissive(matByName.mat_beacon_lens, p.emissive, 0.25);
            setNightEmissive(matByName.mat_beacon_lens, p.emissive, 1.5);
        }
    });

    const rigGroup = makeGroup('holster_rig_root');
    animGroup.add(rigGroup);

    // 1. Contoured Ergonomic Thigh Shroud & Inner Anti-Slip Backing
    const shroudGeo = makeCurvedPatch(L.shroudW, L.shroudH, L.shroudT, 1.75 / S, 0.28 / S, { segX: 12, segY: 10 });
    const shroudPlate = markNamedPart(makeMesh('shroud_plate', shroudGeo, matShell));
    shroudPlate.position.set(0, 0, L.shroudZ);
    rigGroup.add(shroudPlate);

    for (let i = 0; i < 3; i++) {
        const padY = (-0.072 + i * 0.072) * S;
        const gripPad = makeMesh(
            `shroud_inner_grip_${i + 1}`,
            makeCurvedPatch(0.112 * S, 0.042 * S, 0.008 * S, 1.55 / S, 0.15 / S, { segX: 8, segY: 4 }),
            matRubber
        );
        gripPad.position.set(0, padY, L.shroudZ - 0.008 * S);
        rigGroup.add(gripPad);
    }

    // Back-side recessed T-nut hardware bosses for back_34 polish
    for (const [bx, by] of [[0, 0.036 * S], [-0.026 * S, -0.028 * S], [0.026 * S, -0.028 * S]]) {
        const tNut = makeMesh(
            `shroud_back_tnut_${Math.round((bx + 0.1) * 100)}_${Math.round((by + 0.1) * 100)}`,
            makeLatheProfile([
                [0, -0.006 * S],
                [0.011 * S, -0.006 * S],
                [0.011 * S, 0.004 * S],
                [0.007 * S, 0.006 * S],
                [0, 0.006 * S]
            ], 8),
            matMetal
        );
        tNut.rotation.x = Math.PI * 0.5;
        tNut.position.set(bx, by, L.shroudZ - 0.010 * S);
        rigGroup.add(tNut);
    }

    // MOLLE flank webbing slots on both shroud wings
    for (const side of [-1, 1]) {
        const tag = side > 0 ? 'r' : 'l';
        for (let row = 0; row < 3; row++) {
            const barY = (-0.056 + row * 0.056) * S;
            const molleBar = makeMesh(
                `shroud_molle_bar_${tag}_${row + 1}`,
                makeRoundedBox(0.022 * S, 0.018 * S, 0.012 * S, 0.003 * S, 2, 2.3),
                matNylon
            );
            molleBar.position.set(side * 0.068 * S, barY, L.shroudZ + 0.003 * S);
            molleBar.rotation.y = side * 0.20;
            rigGroup.add(molleBar);
        }
    }

    // 2. QLS Quick-Locking Receiver & Fork Plate
    const qlsReceiver = markNamedPart(makeMesh(
        'qls_receiver_plate',
        makeRoundedBox(0.092 * S, 0.112 * S, 0.018 * S, 0.006 * S, 2, 2.4),
        matRubber
    ));
    qlsReceiver.position.set(0, -0.006 * S, L.qlsZ);
    rigGroup.add(qlsReceiver);

    const qlsFork = markNamedPart(makeMesh(
        'qls_fork_adapter',
        makeRoundedBox(0.074 * S, 0.096 * S, 0.016 * S, 0.005 * S, 2, 2.4, 0.92),
        matShell
    ));
    qlsFork.position.set(0, -0.006 * S, L.forkZ);
    rigGroup.add(qlsFork);

    for (const side of [-1, 1]) {
        const forkTab = makeMesh(
            `qls_lock_tab_${side > 0 ? 'r' : 'l'}`,
            makeRoundedBox(0.014 * S, 0.032 * S, 0.014 * S, 0.003 * S, 2, 2.3),
            matRubber
        );
        forkTab.position.set(side * 0.044 * S, -0.036 * S, L.forkZ - 0.002 * S);
        rigGroup.add(forkTab);
    }

    // 3. Sculpted Hollow Kydex Holster Shell (5-wall open-top cavity + trigger contour + muzzle funnel)
    const holsterBack = makeMesh(
        'holster_back_wall',
        makeRoundedBox(0.078 * S, L.holsterH, 0.014 * S, 0.004 * S, 2, 2.4),
        matShell
    );
    holsterBack.position.set(0, L.holsterY, L.forkZ + 0.011 * S);
    rigGroup.add(holsterBack);

    const sideWallGeo = makeRoundedBox(0.015 * S, L.holsterH, L.holsterD, 0.004 * S, 2, 2.4, 1.08);
    const holsterWallL = makeMesh('holster_wall_l', sideWallGeo, matShell);
    holsterWallL.position.set(-0.036 * S, L.holsterY, L.holsterCenterZ);
    const holsterWallR = makeMesh('holster_wall_r', sideWallGeo, matShell);
    holsterWallR.position.set(0.036 * S, L.holsterY, L.holsterCenterZ);
    rigGroup.add(holsterWallL, holsterWallR);

    // Dark recessed suede cavity liner panels visible from top-down draw mouth
    const linerGeo = makeRoundedBox(0.056 * S, L.holsterH * 0.88, 0.052 * S, 0.004 * S, 2, 2.3);
    const cavityLiner = makeMesh('holster_cavity_liner', linerGeo, matRubber);
    cavityLiner.position.set(0, L.holsterY - 0.014 * S, L.holsterCenterZ);
    rigGroup.add(cavityLiner);

    const holsterFront = markNamedPart(makeMesh(
        'holster_front_shell',
        makeRoundedBox(L.holsterW, L.holsterH * 0.96, 0.016 * S, 0.005 * S, 2, 2.45, 1.06),
        matShell
    ));
    holsterFront.position.set(0, L.holsterY - 0.002 * S, L.holsterCenterZ + 0.036 * S);
    rigGroup.add(holsterFront);

    // Front sight channel spine rib
    const sightChannel = makeMesh(
        'holster_sight_channel',
        makeRoundedBox(0.024 * S, L.holsterH * 0.90, 0.015 * S, 0.004 * S, 2, 2.35),
        matRubber
    );
    sightChannel.position.set(0, L.holsterY - 0.002 * S, L.holsterCenterZ + 0.047 * S);
    rigGroup.add(sightChannel);

    // Trigger-guard contoured bulge on outer +X flank
    const triggerBulge = makeMesh(
        'holster_trigger_guard_contour',
        makeRoundedBox(0.026 * S, 0.062 * S, 0.058 * S, 0.008 * S, 2, 2.5),
        matShell
    );
    triggerBulge.position.set(0.042 * S, L.holsterY + 0.034 * S, L.holsterCenterZ - 0.002 * S);
    rigGroup.add(triggerBulge);

    // Tapered bottom muzzle funnel & recessed drainage port
    const muzzleCap = markNamedPart(makeMesh(
        'holster_muzzle_funnel',
        makeRoundedBox(0.072 * S, 0.026 * S, 0.068 * S, 0.007 * S, 2, 2.4, 1.18),
        matRubber
    ));
    muzzleCap.position.set(0, L.holsterY - L.holsterH * 0.5 - 0.004 * S, L.holsterCenterZ);
    rigGroup.add(muzzleCap);

    const drainPort = makeMesh(
        'holster_muzzle_drain_ring',
        makeLatheProfile([
            [0, -0.007 * S],
            [0.016 * S, -0.007 * S],
            [0.018 * S, 0.004 * S],
            [0.014 * S, 0.007 * S],
            [0, 0.007 * S]
        ], 10),
        matMetal
    );
    drainPort.position.set(0, L.holsterY - L.holsterH * 0.5 - 0.016 * S, L.holsterCenterZ);
    rigGroup.add(drainPort);

    // Chunky retention tension screws along front edge
    const boltGeo = makeLatheProfile([
        [0, -0.005 * S],
        [L.rBolt, -0.005 * S],
        [L.rBolt, 0.004 * S],
        [L.rBolt * 0.72, 0.007 * S],
        [0, 0.007 * S]
    ], 8);
    for (let i = 0; i < 3; i++) {
        const screwY = (0.042 - i * 0.048) * S;
        const screw = makeMesh(`holster_tension_bolt_${i + 1}`, boltGeo, i === 1 ? matBrass : matMetal);
        screw.rotation.x = Math.PI * 0.5;
        screw.position.set(0.030 * S, screwY, L.holsterCenterZ + 0.044 * S);
        rigGroup.add(screw);
    }

    // Tactical stencil decal on outer flat Kydex shell face
    mountSurfaceDecal('holster_unit_stencil', holsterFront, decalStencil, [0.052 * S, 0.052 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        offsetUV: [-0.012 * S, -0.018 * S]
    });

    // 4. Articulated Level-3 SLS Rotating Retention Hood (lid_pivot, hinge_mechanism contract)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', rigGroup, [0, L.hoodPivotY, L.hoodPivotZ], {
        role: 'retention_hood',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-95, 0] },
        defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openRad, 0, 0] });

    const hoodArchPts = [
        [-0.046 * S, 0, 0],
        [-0.044 * S, 0.048 * S, 0.008 * S],
        [-0.022 * S, 0.072 * S, 0.016 * S],
        [0, 0.076 * S, 0.018 * S],
        [0.022 * S, 0.072 * S, 0.016 * S],
        [0.044 * S, 0.048 * S, 0.008 * S],
        [0.046 * S, 0, 0]
    ];
    const hoodArch = markNamedPart(makeMesh(
        'sls_hood_arch',
        makeTaperedTube(hoodArchPts, [0.011 * S, 0.012 * S, 0.013 * S, 0.014 * S, 0.013 * S, 0.012 * S, 0.011 * S], 18, 8, {
            profile: 'strap',
            aspect: 0.42,
            normalHint: [0, 0, 1]
        }),
        matRubber
    ));
    lidOffset.add(hoodArch);

    // Twin trunnion pivot caps & hex axle bolts
    const trunnionGeo = makeLatheProfile([
        [0, -0.008 * S],
        [L.rTrunnion, -0.008 * S],
        [L.rTrunnion, 0.006 * S],
        [L.rTrunnion * 0.72, 0.010 * S],
        [0, 0.010 * S]
    ], 10);
    for (const side of [-1, 1]) {
        const cap = makeMesh(`sls_trunnion_cap_${side > 0 ? 'r' : 'l'}`, trunnionGeo, matMetal);
        cap.rotation.z = side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        cap.position.set(side * 0.045 * S, 0, 0);
        lidOffset.add(cap);
    }

    const hoodGuard = makeMesh(
        'sls_hood_release_guard',
        makeRoundedBox(0.032 * S, 0.016 * S, 0.024 * S, 0.004 * S, 2, 2.3),
        matShell
    );
    hoodGuard.position.set(0, 0.076 * S, 0.020 * S);
    lidOffset.add(hoodGuard);

    // 5. Articulated ALS Thumb-Release Lever (lever_pivot)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', rigGroup, [L.leverPivotX, L.leverPivotY, L.leverPivotZ], {
        role: 'retention_lever',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-28, 0] },
        defaultOpenRatio: openAmount
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, -L.leverRad] });

    const leverPaddle = markNamedPart(makeMesh(
        'als_thumb_lever',
        makeRoundedBox(0.014 * S, 0.048 * S, 0.022 * S, 0.004 * S, 2, 2.3),
        matBrass
    ));
    leverPaddle.position.set(-0.006 * S, 0.022 * S, 0);
    leverOffset.add(leverPaddle);

    // 6. Articulated Drop-Leg Vertical Belt Hanger & Swivel Buckle
    const hangerPivot = markNamedPart(mountPivotAtLocal('buckle_strap_pivot', rigGroup, [0, L.hangerPivotY, L.shroudZ + 0.002 * S], {
        role: 'belt_hanger',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-15, 20], z: [-18, 18] }
    }));

    const hangerStrap = makeMesh(
        'belt_hanger_webbing',
        makeRoundedBox(0.046 * S, 0.128 * S, 0.010 * S, 0.003 * S, 2, 2.2),
        matNylon
    );
    hangerStrap.position.set(0, 0.056 * S, 0);
    hangerPivot.add(hangerStrap);

    const swivelBuckle = markNamedPart(makeMesh(
        'belt_swivel_buckle',
        makeRecessedPanel(0.058 * S, 0.052 * S, 0.020 * S, 0.009 * S, 0.006 * S, 0.004 * S, { upAxis: '+z' }),
        matRubber
    ));
    swivelBuckle.position.set(0, 0.054 * S, 0.004 * S);
    hangerPivot.add(swivelBuckle);

    const beltLoop = markNamedPart(makeMesh(
        'duty_belt_loop_collar',
        makeRoundedBox(0.054 * S, 0.046 * S, 0.028 * S, 0.007 * S, 2, 2.4),
        matNylon
    ));
    beltLoop.position.set(0, 0.126 * S, -0.006 * S);
    hangerPivot.add(beltLoop);

    for (const side of [-1, 1]) {
        const rivet = makeMesh(`belt_hanger_rivet_${side > 0 ? 'r' : 'l'}`, boltGeo, matMetal);
        rivet.rotation.x = Math.PI * 0.5;
        rivet.position.set(side * 0.015 * S, 0.012 * S, 0.007 * S);
        hangerPivot.add(rivet);
    }

    // 7. Dual Elasticized Thigh Straps ('worn' full thigh loop vs 'tucked' compact tabs)
    const strapYs = [
        { key: 'upper', y: L.strapUpperY },
        { key: 'lower', y: L.strapLowerY }
    ];
    for (const { key, y } of strapYs) {
        if (strapMode === 'worn') {
            const loopPts = [];
            const segCount = 16;
            for (let i = 0; i <= segCount; i++) {
                const t = i / segCount;
                const ang = -Math.PI * 0.36 + t * (Math.PI * 1.72);
                const px = Math.cos(ang) * L.thighRx;
                const pz = -L.thighRz + Math.sin(ang) * L.thighRz + L.shroudZ;
                loopPts.push([px, y, pz]);
            }
            const strapMesh = markNamedPart(makeMesh(
                `thigh_strap_${key}`,
                makeTaperedTube(loopPts, 0.020 * S, 20, 8, {
                    profile: 'strap',
                    aspect: 0.24,
                    normalHint: [0, 1, 0]
                }),
                matNylon
            ));
            rigGroup.add(strapMesh);

            // Side-release tactical buckle on outer -X flank
            const buckle = makeMesh(
                `thigh_buckle_${key}`,
                makeRoundedBox(0.018 * S, 0.042 * S, 0.056 * S, 0.005 * S, 2, 2.35),
                matRubber
            );
            buckle.position.set(-L.thighRx - 0.003 * S, y, -L.thighRz * 0.65 + L.shroudZ);
            rigGroup.add(buckle);

            const dRing = makeMesh(
                `thigh_keeper_${key}`,
                makeRoundedBox(0.014 * S, 0.040 * S, 0.018 * S, 0.003 * S, 2, 2.3),
                matMetal
            );
            dRing.position.set(L.thighRx + 0.002 * S, y, -L.thighRz * 0.65 + L.shroudZ);
            rigGroup.add(dRing);
        } else {
            for (const side of [-1, 1]) {
                const sTag = side > 0 ? 'r' : 'l';
                const tabPts = [
                    [side * 0.068 * S, y, L.shroudZ - 0.002 * S],
                    [side * 0.092 * S, y, L.shroudZ - 0.016 * S],
                    [side * 0.066 * S, y, L.shroudZ - 0.028 * S]
                ];
                const tabMesh = makeMesh(
                    `stowed_strap_tab_${key}_${sTag}`,
                    makeTaperedTube(tabPts, 0.018 * S, 8, 6, {
                        profile: 'strap',
                        aspect: 0.24,
                        normalHint: [0, 1, 0]
                    }),
                    matNylon
                );
                rigGroup.add(tabMesh);
            }
            const stowedBuckle = makeMesh(
                `stowed_buckle_${key}`,
                makeRoundedBox(0.036 * S, 0.038 * S, 0.016 * S, 0.004 * S, 2, 2.3),
                matRubber
            );
            stowedBuckle.position.set(0, y, L.shroudZ - 0.022 * S);
            rigGroup.add(stowedBuckle);
        }
    }

    // 8. Asymmetric Modular Side Magazine Pouch (+X flank, structure knob)
    if (hasMagPouch) {
        const pouchGroup = makeGroup('side_mag_pouch_group');
        pouchGroup.position.set(0.090 * S, -0.018 * S, L.shroudZ + 0.018 * S);
        pouchGroup.rotation.y = 0.28;
        rigGroup.add(pouchGroup);

        const pouchBody = markNamedPart(makeMesh(
            'side_mag_pouch_body',
            makeRoundedBox(0.044 * S, 0.118 * S, 0.034 * S, 0.006 * S, 2, 2.4),
            matNylon
        ));
        pouchGroup.add(pouchBody);

        const pouchLip = makeMesh(
            'side_mag_pouch_collar',
            makeRoundedBox(0.048 * S, 0.018 * S, 0.038 * S, 0.004 * S, 2, 2.3),
            matRubber
        );
        pouchLip.position.set(0, 0.052 * S, 0);
        pouchGroup.add(pouchLip);

        // Protruding spare magazine baseplate
        const magFloor = markNamedPart(makeMesh(
            'spare_mag_baseplate',
            makeRoundedBox(0.034 * S, 0.028 * S, 0.026 * S, 0.004 * S, 2, 2.3),
            matMetal
        ));
        magFloor.position.set(0, 0.068 * S, 0);
        pouchGroup.add(magFloor);

        const bungeeCord = makeMesh(
            'mag_bungee_retention',
            makeTaperedTube([
                [0, 0.046 * S, -0.018 * S],
                [0, 0.088 * S, -0.008 * S],
                [0, 0.090 * S, 0.008 * S],
                [0, 0.046 * S, 0.018 * S]
            ], 0.0045 * S, 10, 6),
            matBrass
        );
        pouchGroup.add(bungeeCord);

        const pullTab = makeMesh(
            'mag_bungee_pull_tab',
            makeRoundedBox(0.018 * S, 0.010 * S, 0.020 * S, 0.003 * S, 2, 2.2),
            matRubber
        );
        pullTab.position.set(0, 0.091 * S, 0.002 * S);
        pouchGroup.add(pullTab);
    }

    // 9. Asymmetric Micro Tactical IR Strobe / Status Beacon (-X flank, localized emissive <= 10%)
    const beaconGroup = makeGroup('tactical_beacon_group');
    beaconGroup.position.set(-0.084 * S, 0.018 * S, L.shroudZ + 0.015 * S);
    beaconGroup.rotation.y = -0.26;
    rigGroup.add(beaconGroup);

    const beaconBase = markNamedPart(makeMesh(
        'tactical_beacon_housing',
        makeRoundedBox(0.032 * S, 0.058 * S, 0.024 * S, 0.005 * S, 2, 2.35),
        matRubber
    ));
    beaconGroup.add(beaconBase);

    const beaconBezel = makeMesh(
        'tactical_beacon_bezel',
        makeLatheProfile([
            [0, -0.006 * S],
            [0.012 * S, -0.006 * S],
            [0.012 * S, 0.004 * S],
            [0.009 * S, 0.007 * S],
            [0, 0.007 * S]
        ], 10),
        matMetal
    );
    beaconBezel.rotation.x = Math.PI * 0.5;
    beaconBezel.position.set(0, 0.010 * S, 0.013 * S);
    beaconGroup.add(beaconBezel);

    const beaconLens = markNamedPart(makeMesh(
        'tactical_beacon_lens',
        makeLatheProfile([
            [0, -0.002 * S],
            [0.0085 * S, -0.002 * S],
            [0.0075 * S, 0.004 * S],
            [0.0035 * S, 0.007 * S],
            [0, 0.008 * S]
        ], 10),
        matCore,
        false
    ));
    beaconLens.rotation.x = Math.PI * 0.5;
    beaconLens.position.set(0, 0.010 * S, 0.016 * S);
    beaconGroup.add(beaconLens);

    // 10. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'ammo_quiver'
    });
    addSocket('interior_socket', rigGroup, [0, L.holsterY + 0.032 * S, L.holsterCenterZ], [0, 0, 0], {
        accepts: ['weapon_ranged', 'tool']
    });
    addSocket('top_stack', lidOffset, [0, 0.082 * S, 0.018 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_holster_body',
        type: 'box',
        parentNode: rigGroup,
        center: [0, -0.008 * S, 0.068 * S],
        halfExtents: [0.098 * S, 0.125 * S, 0.068 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_retention_hood',
        type: 'box',
        parentNode: lidPivot,
        center: [0, 0.038 * S, 0.008 * S],
        halfExtents: [0.052 * S, 0.044 * S, 0.022 * S],
        layer: 'equipment'
    });
    if (strapMode === 'worn') {
        addCollider({
            name: 'col_thigh_straps',
            type: 'box',
            parentNode: rigGroup,
            center: [0, 0, -L.thighRz + L.shroudZ],
            halfExtents: [L.thighRx + 0.012 * S, 0.090 * S, L.thighRz + 0.012 * S],
            layer: 'equipment'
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