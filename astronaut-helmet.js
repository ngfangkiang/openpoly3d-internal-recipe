// Asset: astronaut_helmet | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: EVA Astronaut Helmet with hinged sun visor (visor_pivot), clear pressure bubble, O2 rear manifold, twin EVA lamps, and asymmetric comms/camera rig.
// Controls: colorway, fitClearance, openAmount, hasSideLamps, hasCommsAntenna, nightMode, scale.

export const meta = {
    id: 'astronaut_helmet',
    name: 'EVA Astronaut Helmet',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.34,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'hide_hair'
    },
    affordances: ['equippable_head', 'flip_visor', 'eva_lamp', 'comms_rig'],
    sceneTags: ['helmet', 'astronaut', 'space', 'eva', 'scifi', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apollo_white', options: ['apollo_white', 'mars_orange', 'lunar_obsidian'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasSideLamps: { type: 'boolean', group: 'structure', default: true },
        hasCommsAntenna: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apollo EVA Hero',
            values: { colorway: 'apollo_white', fitClearance: 1.0, openAmount: 0.0, hasSideLamps: true, hasCommsAntenna: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sleek Orbital Shell',
            values: { colorway: 'apollo_white', fitClearance: 0.95, openAmount: 0.0, hasSideLamps: false, hasCommsAntenna: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Mars Commander Open',
            values: { colorway: 'mars_orange', fitClearance: 1.15, openAmount: 0.6, hasSideLamps: true, hasCommsAntenna: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lunar Night EVA',
            values: { colorway: 'lunar_obsidian', fitClearance: 1.0, openAmount: 0.2, hasSideLamps: true, hasCommsAntenna: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Mars Recon Visor-Up',
            values: { colorway: 'mars_orange', fitClearance: 1.05, openAmount: 0.8, hasSideLamps: false, hasCommsAntenna: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['eva_life_support_pack', 'orbital_jetpack_wings', 'scifi_hud_visor', 'lunar_explorer_suit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeHelmetShell, makeHelmetVisor, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apollo_white', 'mars_orange', 'lunar_obsidian'], 'apollo_white');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasSideLamps = options.hasSideLamps !== undefined ? Boolean(options.hasSideLamps) : true;
    const hasCommsAntenna = options.hasCommsAntenna !== undefined ? Boolean(options.hasCommsAntenna) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasSideLamps, hasCommsAntenna, nightMode, scale: S });

    const PALETTES = {
        apollo_white: {
            shell: '#EEF5FB',
            trim: '#3A414A',
            metal: '#B8C4D0',
            accent: '#C93B4B',
            sunVisor: '#D4A24C',
            emissive: '#00E5FF',
            patchText: 'EVA-07'
        },
        mars_orange: {
            shell: '#E06B34',
            trim: '#2E333B',
            metal: '#C2CCD6',
            accent: '#FFF6E5',
            sunVisor: '#E8B85C',
            emissive: '#FF9E2C',
            patchText: 'ARES-4'
        },
        lunar_obsidian: {
            shell: '#353C46',
            trim: '#1E232A',
            metal: '#8F9BA8',
            accent: '#2F6FD6',
            sunVisor: '#4FA8E8',
            emissive: '#00E5FF',
            patchText: 'LUNA-9'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apollo_white;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const headH = 0.42 * S;
    const clr = evalWearableClearance('helmet', {
        headH,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const expandBase = 1.18 * fitClearance;
    const wallThick = 0.022 * S;
    const shellRx = 0.43 * headH * expandBase + wallThick;
    const shellRy = 0.50 * headH * (expandBase + 0.02) + wallThick;
    const shellRz = 0.44 * headH * (expandBase + 0.02) + wallThick;
    const headCenterY = -0.48 * headH;

    const L = strictLayout({
        S,
        headH,
        headCenterY,
        expandBase,
        wallThick,
        shellRx,
        shellRy,
        shellRz,
        visorPivotY: headCenterY + 0.018 * S,
        visorPivotZ: 0.008 * S,
        trunnionX: shellRx - 0.006 * S,
        rTrunnion: 0.036 * S,
        neckY: headCenterY - 0.41 * headH * expandBase,
        rNeckInner: Math.max(0.132 * S, (clr.innerRx || 0.18 * S) * 0.68),
        rNeckOuter: shellRx * 0.86,
        neckRingH: 0.044 * S,
        rearManifoldZ: -(shellRz - 0.016 * S),
        rearManifoldY: headCenterY - 0.035 * S,
        crownTopY: headCenterY + shellRy - 0.014 * S,
        openAngleRad: -openAmount * (72 * Math.PI / 180)
    });

    const matShell = makeMat('mat_helmet_shell', 'primary_surface', {
        color: pal.shell,
        roughness: 0.42,
        metalness: 0.06,
        microKind: 'panel_lines',
        hdrClearcoat: 0.35,
        hdrClearcoatRoughness: 0.24
    });
    const matTrim = makeMat('mat_helmet_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.03,
        microKind: 'rubber'
    });
    const matMetal = makeMat('mat_helmet_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_helmet_accent', 'cloth_accent', {
        color: pal.accent,
        roughness: 0.74,
        metalness: 0.04,
        microKind: 'cloth_fold'
    });
    const matInnerVisor = makeMat('mat_inner_visor', 'glass_clear', {
        color: '#AEE4FA',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.30,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matSunVisor = makeMat('mat_sun_visor', 'glass_clear', {
        color: pal.sunVisor,
        roughness: 0.10,
        metalness: 0.58,
        hdrMetalness: 0.92,
        hdrClearcoat: 1.0,
        hdrClearcoatRoughness: 0.06
    });
    const matEmissive = makeMat('mat_eva_emissive', 'emissive_core', {
        color: pal.emissive,
        roughness: 0.14,
        metalness: 0.10,
        emissive: pal.emissive,
        emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: pal.emissive,
        dayEmissiveIntensity: 0.28,
        nightEmissive: pal.emissive,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const decalRearPlate = makeCanvasDecal('decal_eva_rear_plate', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(36, 40, w - 72, 24);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 56px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.patchText, w * 0.5, h * 0.50, w - 88);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('O2 PRESS // NOMINAL', w * 0.5, h * 0.78, w - 88);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.05 });

    const decalTrunnionBadge = makeCanvasDecal('decal_trunnion_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252B33';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.35, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apollo_white;
        if (matByName.mat_helmet_shell) matByName.mat_helmet_shell.color.set(p.shell);
        if (matByName.mat_helmet_trim) matByName.mat_helmet_trim.color.set(p.trim);
        if (matByName.mat_helmet_metal) matByName.mat_helmet_metal.color.set(p.metal);
        if (matByName.mat_helmet_accent) matByName.mat_helmet_accent.color.set(p.accent);
        if (matByName.mat_sun_visor) matByName.mat_sun_visor.color.set(p.sunVisor);
        if (matByName.mat_eva_emissive) {
            matByName.mat_eva_emissive.color.set(p.emissive);
            setDayEmissive(matByName.mat_eva_emissive, p.emissive, 0.28);
            setNightEmissive(matByName.mat_eva_emissive, p.emissive, 1.5);
        }
    });

    const helmCfg = {
        style: 'eva_helmet',
        expand: L.expandBase,
        crownExpand: L.expandBase + 0.02,
        sideExpand: L.expandBase,
        backExpand: L.expandBase + 0.02,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 34,
        faceBotElevDeg: -28,
        aperturePower: 2.6,
        rimBevel: 0.008 * S,
        segA: lodSeg(36, 20),
        segR: lodSeg(20, 12)
    };

    const helmetBody = markNamedPart(makeGroup('eva_helmet_body'));
    animGroup.add(helmetBody);

    const shellMesh = markNamedPart(makeMesh('eva_helmet_shell', makeHelmetShell(L.headH, helmCfg), matShell));
    shellMesh.position.set(0, L.headCenterY, 0);
    helmetBody.add(shellMesh);

    const innerVisorMesh = markNamedPart(makeMesh(
        'eva_inner_pressure_visor',
        makeHelmetVisor(L.headH, {
            ...helmCfg,
            visorStyle: 'eva_dome',
            seatInset: 0.004 * S,
            domeBulge: 0.016 * S,
            visorThick: 0.006 * S
        }),
        matInnerVisor,
        false
    ));
    innerVisorMesh.position.set(0, L.headCenterY, 0);
    helmetBody.add(innerVisorMesh);

    // Sculpted disconnect neck ring collar (watertight hollow lathe profile)
    const neckPts = [
        [L.rNeckInner, 0],
        [L.rNeckOuter, 0],
        [L.rNeckOuter + 0.010 * S, L.neckRingH * 0.22],
        [L.rNeckOuter + 0.010 * S, L.neckRingH * 0.72],
        [L.rNeckOuter - 0.004 * S, L.neckRingH],
        [L.rNeckInner, L.neckRingH],
        [L.rNeckInner, 0]
    ];
    const neckRing = markNamedPart(makeMesh('eva_neck_ring', makeLatheProfile(neckPts, lodSeg(32, 16)), matMetal));
    neckRing.position.set(0, L.neckY - L.neckRingH * 0.45, 0);
    helmetBody.add(neckRing);

    const neckGasketPts = [
        [L.rNeckInner - 0.002 * S, 0],
        [L.rNeckOuter + 0.004 * S, 0],
        [L.rNeckOuter + 0.004 * S, 0.014 * S],
        [L.rNeckInner - 0.002 * S, 0.014 * S],
        [L.rNeckInner - 0.002 * S, 0]
    ];
    const neckGasket = makeMesh('eva_neck_gasket', makeLatheProfile(neckGasketPts, lodSeg(28, 16)), matTrim);
    neckGasket.position.set(0, L.neckY + L.neckRingH * 0.48, 0);
    helmetBody.add(neckGasket);

    // 4 anodized disconnect locking latches around neck ring
    const latchAngles = [38, 142, -142, -38];
    for (let i = 0; i < latchAngles.length; i++) {
        const ang = (latchAngles[i] * Math.PI) / 180;
        const rLatch = L.rNeckOuter + 0.008 * S;
        const latch = makeMesh(
            `neck_ring_latch_${i + 1}`,
            makeRoundedBox(0.030 * S, 0.036 * S, 0.022 * S, 0.006 * S, 2, 2.3),
            i < 2 ? matAccent : matTrim
        );
        latch.position.set(Math.sin(ang) * rLatch, L.neckY + 0.004 * S, Math.cos(ang) * rLatch);
        latch.rotation.y = ang;
        helmetBody.add(latch);
    }

    // Inner acoustic comms pads + curved boom microphone inside the helmet
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const pad = makeMesh(
            `inner_comms_pad_${sideTag}`,
            makeRoundedBox(0.026 * S, 0.072 * S, 0.064 * S, 0.010 * S, 2, 2.4),
            matAccent
        );
        pad.position.set(sgn * (L.shellRx - 0.036 * S), L.headCenterY - 0.015 * S, -0.010 * S);
        helmetBody.add(pad);
    }
    const micBoomGeo = makeTaperedTube([
        [-(L.shellRx - 0.042 * S), L.headCenterY - 0.048 * S, 0.005 * S],
        [-(L.shellRx - 0.056 * S), L.headCenterY - 0.074 * S, 0.072 * S],
        [-0.042 * S, L.headCenterY - 0.088 * S, 0.118 * S]
    ], [0.006 * S, 0.0045 * S, 0.008 * S], 10, 8);
    helmetBody.add(makeMesh('inner_comms_mic_boom', micBoomGeo, matTrim));

    // Brow visor guard & chin anti-fog intake bar
    const browCowling = markNamedPart(makeMesh(
        'eva_brow_cowling',
        makeRoundedBox(L.shellRx * 1.18, 0.040 * S, 0.072 * S, 0.012 * S, 2, 2.4),
        matTrim
    ));
    browCowling.position.set(0, L.headCenterY + L.shellRy * 0.62, L.shellRz * 0.68);
    browCowling.rotation.x = 0.24;
    helmetBody.add(browCowling);

    const browAccentBar = makeMesh(
        'eva_brow_accent_stripe',
        makeRoundedBox(L.shellRx * 0.84, 0.016 * S, 0.020 * S, 0.005 * S, 2, 2.2),
        matAccent
    );
    browAccentBar.position.set(0, L.headCenterY + L.shellRy * 0.64, L.shellRz * 0.80);
    browAccentBar.rotation.x = 0.24;
    helmetBody.add(browAccentBar);

    const chinVent = markNamedPart(makeMesh(
        'eva_chin_vent_housing',
        makeRecessedPanel(0.112 * S, 0.038 * S, 0.036 * S, 0.009 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' }),
        matTrim
    ));
    chinVent.position.set(0, L.headCenterY - L.shellRy * 0.56, L.shellRz * 0.78);
    chinVent.rotation.x = 0.28;
    helmetBody.add(chinVent);

    // Top-down detail: dorsal spine ridge + recessed crown sensor + EVA grab handle
    const crownSpine = markNamedPart(makeMesh(
        'eva_crown_spine',
        makeTaperedTube([
            [0, L.headCenterY + L.shellRy * 0.70, L.shellRz * 0.62],
            [0, L.crownTopY + 0.012 * S, 0.04 * S],
            [0, L.crownTopY + 0.006 * S, -0.07 * S],
            [0, L.headCenterY + L.shellRy * 0.54, -(L.shellRz * 0.78)]
        ], [0.028 * S, 0.034 * S, 0.032 * S, 0.024 * S], 14, 8, { profile: 'd_trim', aspect: 0.55, normalHint: [0, 1, 0] }),
        matAccent
    ));
    helmetBody.add(crownSpine);

    const crownSensor = makeMesh(
        'eva_crown_sensor_bay',
        makeRecessedPanel(0.082 * S, 0.024 * S, 0.076 * S, 0.010 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' }),
        matMetal
    );
    crownSensor.position.set(0, L.crownTopY + 0.008 * S, 0.015 * S);
    helmetBody.add(crownSensor);

    const grabBar = makeMesh(
        'eva_crown_grab_bar',
        makeTaperedTube([
            [-0.068 * S, L.crownTopY - 0.024 * S, -0.078 * S],
            [-0.064 * S, L.crownTopY + 0.018 * S, -0.102 * S],
            [0.064 * S, L.crownTopY + 0.018 * S, -0.102 * S],
            [0.068 * S, L.crownTopY - 0.024 * S, -0.078 * S]
        ], 0.009 * S, 12, 8),
        matMetal
    );
    helmetBody.add(grabBar);

    // Back-3/4 detail: rear O2 life-support manifold, umbilical couplings, status LED, decal plate
    const rearManifold = markNamedPart(makeMesh(
        'eva_rear_o2_manifold',
        makeRoundedBox(0.184 * S, 0.148 * S, 0.064 * S, 0.016 * S, 2, 2.4),
        matTrim
    ));
    rearManifold.position.set(0, L.rearManifoldY, L.rearManifoldZ);
    helmetBody.add(rearManifold);

    const rearPlateHost = makeMesh(
        'eva_rear_badge_plate',
        makeRoundedBox(0.146 * S, 0.074 * S, 0.018 * S, 0.005 * S, 2, 2.2),
        matShell
    );
    rearPlateHost.position.set(0, L.rearManifoldY + 0.018 * S, L.rearManifoldZ - 0.028 * S);
    helmetBody.add(rearPlateHost);
    mountSurfaceDecal('eva_rear_decal', rearPlateHost, decalRearPlate, [0.132 * S, 0.064 * S], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: helmetBody
    });

    const rearStatusLed = makeMesh(
        'eva_rear_status_led',
        makeRoundedBox(0.086 * S, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.2),
        matEmissive,
        false
    );
    rearStatusLed.position.set(0, L.rearManifoldY + 0.066 * S, L.rearManifoldZ - 0.024 * S);
    helmetBody.add(rearStatusLed);

    const rPort = 0.019 * S;
    const portPts = [
        [0, 0],
        [rPort, 0],
        [rPort, 0.018 * S],
        [rPort * 0.72, 0.022 * S],
        [rPort * 0.72, 0.036 * S],
        [0, 0.036 * S]
    ];
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const port = makeMesh(`eva_o2_port_${sideTag}`, makeLatheProfile(portPts, lodSeg(14, 10)), matMetal);
        port.rotation.x = -Math.PI * 0.5;
        port.position.set(sgn * 0.048 * S, L.rearManifoldY - 0.044 * S, L.rearManifoldZ - 0.022 * S);
        helmetBody.add(port);
    }

    // Temple trunnion drums on both sides
    const trunnionPts = [
        [0, 0],
        [L.rTrunnion, 0],
        [L.rTrunnion, 0.022 * S],
        [L.rTrunnion * 0.82, 0.030 * S],
        [0, 0.030 * S]
    ];
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const trunnion = markNamedPart(makeMesh(
            `visor_trunnion_${sideTag}`,
            makeLatheProfile(trunnionPts, lodSeg(18, 12)),
            matMetal
        ));
        trunnion.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        trunnion.position.set(sgn * (L.trunnionX - 0.008 * S), L.visorPivotY, L.visorPivotZ);
        helmetBody.add(trunnion);

        mountSurfaceDecal(`trunnion_badge_${sideTag}`, trunnion, decalTrunnionBadge, [L.rTrunnion * 1.42, L.rTrunnion * 1.42], {
            face: sgn > 0 ? '+x' : '-x',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: helmetBody
        });
    }

    // Articulated Hinged Sun Visor (Zeroed Rest Pose visor_pivot + visor_open_offset)
    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'visor_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const visorOpenOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [L.openAngleRad, 0, 0] });

    const sunVisorMesh = markNamedPart(makeMesh(
        'eva_sun_visor_shield',
        makeHelmetVisor(L.headH, {
            ...helmCfg,
            visorStyle: 'eva_dome',
            expand: L.expandBase + 0.055,
            crownExpand: L.expandBase + 0.075,
            sideExpand: L.expandBase + 0.055,
            backExpand: L.expandBase + 0.055,
            domeBulge: 0.030 * S,
            visorThick: 0.008 * S,
            pivotOrigin: [0, L.visorPivotY - L.headCenterY, L.visorPivotZ]
        }),
        matSunVisor
    ));
    visorOpenOffset.add(sunVisorMesh);

    const visorUpperRim = makeMesh(
        'eva_sun_visor_rim',
        makeRoundedBox(L.shellRx * 1.12, 0.022 * S, 0.036 * S, 0.007 * S, 2, 2.3),
        matTrim
    );
    visorUpperRim.position.set(0, L.shellRy * 0.44, L.shellRz * 0.88);
    visorUpperRim.rotation.x = 0.34;
    visorOpenOffset.add(visorUpperRim);

    const visorPullTab = makeMesh(
        'eva_visor_pull_tab',
        makeRoundedBox(0.032 * S, 0.018 * S, 0.024 * S, 0.005 * S, 2, 2.2),
        matAccent
    );
    visorPullTab.position.set(-L.shellRx * 0.42, -L.shellRy * 0.38, L.shellRz * 0.96);
    visorOpenOffset.add(visorPullTab);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const arm = makeStrutBetween(
            `visor_hinge_arm_${sideTag}`,
            [sgn * (L.trunnionX + 0.012 * S), 0, 0],
            [sgn * (L.shellRx + 0.002 * S), 0.006 * S, L.shellRz * 0.56],
            [0.012 * S, 0.010 * S],
            matMetal,
            { embed: 0.012 * S, radialSeg: 8, parent: visorOpenOffset }
        );
        visorOpenOffset.add(arm);
    }

    // Structure Knob 1: Twin EVA Side Floodlight Pods
    if (hasSideLamps) {
        const rLamp = 0.024 * S;
        const lampPts = [
            [0, 0],
            [rLamp * 0.85, 0],
            [rLamp, 0.020 * S],
            [rLamp, 0.056 * S],
            [rLamp * 0.82, 0.064 * S],
            [0, 0.064 * S]
        ];
        const lensPts = [
            [0, 0],
            [rLamp * 0.72, 0],
            [rLamp * 0.72, 0.008 * S],
            [0, 0.012 * S]
        ];
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const lampY = L.headCenterY + L.shellRy * 0.38;
            const lampX = sgn * (L.shellRx + 0.010 * S);
            const lampZ = 0.036 * S;

            makeStrutBetween(
                `eva_lamp_bracket_${sideTag}`,
                [sgn * (L.shellRx - 0.022 * S), lampY - 0.010 * S, lampZ - 0.010 * S],
                [lampX, lampY, lampZ],
                0.011 * S,
                matMetal,
                { embed: 0.012 * S, radialSeg: 8, parent: helmetBody }
            );

            const lampBody = markNamedPart(makeMesh(`eva_lamp_pod_${sideTag}`, makeLatheProfile(lampPts, lodSeg(16, 10)), matTrim));
            lampBody.rotation.x = Math.PI * 0.5;
            lampBody.position.set(lampX, lampY, lampZ - 0.028 * S);
            helmetBody.add(lampBody);

            const lampLens = makeMesh(`eva_lamp_lens_${sideTag}`, makeLatheProfile(lensPts, lodSeg(14, 10)), matEmissive, false);
            lampLens.rotation.x = Math.PI * 0.5;
            lampLens.position.set(lampX, lampY, lampZ + 0.034 * S);
            helmetBody.add(lampLens);
        }
    }

    // Structure Knob 2: Asymmetric Right-Side Comms Mast & Left-Side Mission Camera Pod
    if (hasCommsAntenna) {
        const commsBox = markNamedPart(makeMesh(
            'eva_comms_transceiver_r',
            makeRoundedBox(0.036 * S, 0.092 * S, 0.056 * S, 0.010 * S, 2, 2.3),
            matTrim
        ));
        commsBox.position.set(-(L.shellRx - 0.004 * S), L.headCenterY + 0.008 * S, -0.072 * S);
        helmetBody.add(commsBox);

        const whipGeo = makeTaperedTube([
            [-(L.shellRx + 0.002 * S), L.headCenterY + 0.046 * S, -0.078 * S],
            [-(L.shellRx + 0.014 * S), L.crownTopY + 0.048 * S, -0.094 * S],
            [-(L.shellRx + 0.022 * S), L.crownTopY + 0.142 * S, -0.118 * S]
        ], [0.0075 * S, 0.0048 * S, 0.0032 * S], 10, 6);
        helmetBody.add(markNamedPart(makeMesh('eva_comms_whip_r', whipGeo, matMetal)));

        const rBeacon = 0.009 * S;
        const beaconPts = [
            [0, -rBeacon],
            [rBeacon, 0],
            [0, rBeacon]
        ];
        const beacon = makeMesh('eva_comms_beacon_r', makeLatheProfile(beaconPts, 10), matEmissive, false);
        beacon.position.set(-(L.shellRx + 0.022 * S), L.crownTopY + 0.146 * S, -0.119 * S);
        helmetBody.add(beacon);

        const camPod = markNamedPart(makeMesh(
            'eva_telemetry_cam_l',
            makeRoundedBox(0.038 * S, 0.044 * S, 0.074 * S, 0.010 * S, 2, 2.3),
            matMetal
        ));
        camPod.position.set(L.shellRx - 0.002 * S, L.headCenterY + 0.034 * S, -0.054 * S);
        helmetBody.add(camPod);

        const rCamLens = 0.013 * S;
        const camLensPts = [
            [0, 0],
            [rCamLens, 0],
            [rCamLens, 0.014 * S],
            [0, 0.016 * S]
        ];
        const camLens = makeMesh('eva_telemetry_lens_l', makeLatheProfile(camLensPts, 12), matTrim);
        camLens.rotation.x = Math.PI * 0.5;
        camLens.position.set(L.shellRx + 0.002 * S, L.headCenterY + 0.034 * S, -0.018 * S);
        helmetBody.add(camLens);

        const camRecLed = makeMesh('eva_cam_rec_led_l', makeRoundedBox(0.008 * S, 0.008 * S, 0.008 * S, 0.002 * S, 2, 2.2), matEmissive, false);
        camRecLed.position.set(L.shellRx + 0.016 * S, L.headCenterY + 0.048 * S, -0.028 * S);
        helmetBody.add(camRecLed);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'hide_hair'
    });

    addAutoCollider(shellMesh, { name: 'col_helmet_shell', type: 'sphere', parentNode: animGroup, pad: 0.008 * S, layer: 'equipment' });
    addCollider({
        name: 'col_sun_visor',
        type: 'box',
        parentNode: visorPivot,
        center: [0, 0, L.shellRz * 0.72],
        halfExtents: [L.shellRx * 0.85, L.shellRy * 0.55, 0.075 * S],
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