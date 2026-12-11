// Asset: cyberpunk_motorcycle | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-Root Kinematic Tree
// Stylized cyberpunk hyper-superbike with telescoping monoshock, steering forks, toggleable aero fairing & rear thruster pods.

export const meta = {
    id: 'cyberpunk_motorcycle',
    name: 'Cyberpunk Hyper-Superbike',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.45,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'neon_lighting'],
    sceneTags: ['vehicle', 'motorcycle', 'cyberpunk', 'superbike', 'neon', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'akira_crimson',
            options: ['akira_crimson', 'neon_obsidian', 'cyber_chalk']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        wheelbaseLength: {
            type: 'number',
            group: 'proportion',
            default: 1.68,
            min: 1.52,
            max: 1.88,
            step: 0.06
        },
        hasAeroFairing: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        hasRearThrusterPod: {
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
            max: 1.15,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Akira Crimson',
            values: {
                colorway: 'akira_crimson',
                accentColor: '',
                wheelbaseLength: 1.68,
                hasAeroFairing: true,
                hasRearThrusterPod: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Naked Streetfighter',
            values: {
                colorway: 'cyber_chalk',
                accentColor: '#FF9E2C',
                wheelbaseLength: 1.52,
                hasAeroFairing: false,
                hasRearThrusterPod: false,
                nightMode: false,
                scale: 0.9
            }
        },
        grand_max: {
            label: 'Extended Interceptor',
            values: {
                colorway: 'neon_obsidian',
                accentColor: '#00E5FF',
                wheelbaseLength: 1.88,
                hasAeroFairing: true,
                hasRearThrusterPod: true,
                nightMode: false,
                scale: 1.1
            }
        },
        night_or_state: {
            label: 'Night Neon Runner',
            values: {
                colorway: 'neon_obsidian',
                accentColor: '#FF3B6B',
                wheelbaseLength: 1.74,
                hasAeroFairing: true,
                hasRearThrusterPod: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Aero Drag Stripped',
            values: {
                colorway: 'cyber_chalk',
                accentColor: '#00E5FF',
                wheelbaseLength: 1.8,
                hasAeroFairing: true,
                hasRearThrusterPod: false,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'cyberpunk_street_rider',
        'neon_highway_segment',
        'cyber_hover_drone',
        'holo_charging_kiosk'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['akira_crimson', 'neon_obsidian', 'cyber_chalk'], 'akira_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbaseLength = clamp(options.wheelbaseLength, 1.52, 1.88, 1.68);
    const hasAeroFairing = options.hasAeroFairing !== undefined ? Boolean(options.hasAeroFairing) : true;
    const hasRearThrusterPod = options.hasRearThrusterPod !== undefined ? Boolean(options.hasRearThrusterPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        wheelbaseLength,
        hasAeroFairing,
        hasRearThrusterPod,
        nightMode,
        scale: S
    });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        akira_crimson: {
            body: '#C92A3E',
            trim: '#232832',
            frame: '#3A414E',
            rim: '#2B313C',
            forkGold: '#D4A24C',
            caliper: '#FF9E2C',
            neon: '#00E5FF',
            seat: '#1E222A'
        },
        neon_obsidian: {
            body: '#242934',
            trim: '#161A22',
            frame: '#3B4252',
            rim: '#313846',
            forkGold: '#8FA0B5',
            caliper: '#FF3B6B',
            neon: '#FF3B6B',
            seat: '#1A1E26'
        },
        cyber_chalk: {
            body: '#E8EEF5',
            trim: '#262C36',
            frame: '#434C5B',
            rim: '#2A303B',
            forkGold: '#D4A24C',
            caliper: '#00E5FF',
            neon: '#00E5FF',
            seat: '#232730'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.akira_crimson;
    const neonHex = resolveHex(accentColor, pal.neon);

    const L = strictLayout({
        S,
        wheelbase: wheelbaseLength * S,
        rFrontWheel: 0.34 * S,
        rRearWheel: 0.36 * S,
        frontTireW: 0.17 * S,
        rearTireW: 0.25 * S,
        frontAxleZ: wheelbaseLength * 0.52 * S,
        rearAxleZ: -wheelbaseLength * 0.48 * S,
        forkSpanX: 0.135 * S,
        headTubeY: 0.94 * S,
        headTubeZ: wheelbaseLength * 0.31 * S,
        swingPivotY: 0.38 * S,
        swingPivotZ: -wheelbaseLength * 0.12 * S,
        swingHalfW: 0.165 * S,
        engineCenterY: 0.45 * S,
        engineCenterZ: 0.08 * S,
        tankTopY: 0.96 * S,
        tankCenterZ: 0.18 * S,
        seatY: 0.74 * S,
        seatZ: -0.26 * S,
        tailTipY: 0.95 * S,
        tailTipZ: -wheelbaseLength * 0.58 * S,
        shockTopY: 0.69 * S,
        shockTopZ: -wheelbaseLength * 0.14 * S,
        kickstandY: 0.27 * S,
        kickstandZ: -0.10 * S,
        hasAeroFairing: hasAeroFairing ? 1 : 0,
        hasRearThrusterPod: hasRearThrusterPod ? 1 : 0
    });

    const matBody = makeMat('mat_moto_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.22,
        metalness: 0.16,
        hdrClearcoat: 0.85,
        hdrClearcoatRoughness: 0.12,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_moto_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.68,
        metalness: 0.08,
        microKind: 'carbon_weave'
    });
    const matFrame = makeMat('mat_moto_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.38,
        metalness: 0.50,
        hdrMetalness: 0.84
    });
    const matChrome = makeMat('mat_moto_chrome', 'metal_hardware', {
        color: '#CFD8E3',
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matForkGold = makeMat('mat_moto_fork_gold', 'metal_hardware', {
        color: pal.forkGold,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matSeat = makeMat('mat_moto_seat', 'cloth_accent', {
        color: pal.seat,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matGrip = makeMat('mat_moto_grip', 'secondary_trim', {
        color: '#1C2028',
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'knurled_grip'
    });
    const matTire = makeMat('mat_moto_tire', 'secondary_trim', {
        color: '#1B1F26',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_moto_rim', 'metal_hardware', {
        color: pal.rim,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.88,
        aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_moto_rotor', 'metal_hardware', {
        color: '#76808E',
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_moto_caliper', 'primary_surface', {
        color: pal.caliper,
        roughness: 0.26,
        metalness: 0.24,
        aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_moto_glass', 'glass_clear', {
        color: '#6BB8DE',
        roughness: 0.09,
        metalness: 0.15,
        transparent: true,
        opacity: 0.52,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matNeon = makeMat('mat_moto_neon', 'emissive_core', {
        color: neonHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: neonHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: neonHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: neonHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matRimNeon = makeMat('mat_moto_rim_neon', 'emissive_core', {
        color: neonHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: neonHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: neonHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: neonHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true,
        aoAxis: 'radial_x'
    });
    const matTailLight = makeMat('mat_moto_taillight', 'emissive_core', {
        color: '#FF2A44',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#FF2A44',
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#FF2A44',
        dayEmissiveIntensity: 0.30,
        nightEmissive: '#FF2A44',
        nightEmissiveIntensity: 1.55,
        nightUseAccent: false
    });

    const hudDecalMat = makeCanvasDecal('decal_cyber_hud', (ctx, w, h) => {
        ctx.fillStyle = '#09111B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = neonHex;
        ctx.font = 'bold 96px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('298', w * 0.38, h * 0.62, w * 0.56);
        ctx.font = 'bold 28px monospace';
        ctx.fillText('KM/H', w * 0.38, h * 0.80, w * 0.34);
        ctx.fillStyle = '#FF9E2C';
        for (let i = 0; i < 8; i++) {
            const barH = 14 + i * 10;
            ctx.fillRect(w * 0.68 + i * 16, h * 0.78 - barH, 11, barH);
        }
        ctx.fillStyle = '#E8F6FF';
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('CORE 98%', 28, 48, w * 0.45);
        ctx.fillText('BOOST RDY', w * 0.54, 48, w * 0.42);
    }, {
        width: 512,
        height: 256,
        transparent: false,
        roughness: 0.14,
        metalness: 0.08,
        dayEmissive: '#FFFFFF',
        dayEmissiveIntensity: 0.38,
        nightEmissive: '#FFFFFF',
        nightEmissiveIntensity: 1.15
    });

    const liveryDecalMat = makeCanvasDecal('decal_cyber_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#11161F';
        ctx.fillRect(18, 22, w - 36, h - 44);
        ctx.fillStyle = neonHex;
        ctx.fillRect(18, 22, 18, h - 44);
        ctx.fillRect(w - 36, 22, 18, h - 44);
        ctx.fillStyle = '#F4F8FC';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('K-09 NEXUS', w * 0.5, h * 0.56, w - 96);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('HYPER-DRIVE // SEC-04', w * 0.5, h * 0.78, w - 96);
    }, {
        width: 512,
        height: 192,
        transparent: true,
        roughness: 0.32,
        metalness: 0.10
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.akira_crimson;
        const nx = rHex(applied.accentColor, p.neon);
        if (matByName.mat_moto_body) matByName.mat_moto_body.color.set(p.body);
        if (matByName.mat_moto_trim) matByName.mat_moto_trim.color.set(p.trim);
        if (matByName.mat_moto_frame) matByName.mat_moto_frame.color.set(p.frame);
        if (matByName.mat_moto_rim) matByName.mat_moto_rim.color.set(p.rim);
        if (matByName.mat_moto_fork_gold) matByName.mat_moto_fork_gold.color.set(p.forkGold);
        if (matByName.mat_moto_caliper) matByName.mat_moto_caliper.color.set(p.caliper);
        if (matByName.mat_moto_seat) matByName.mat_moto_seat.color.set(p.seat);
        if (matByName.mat_moto_neon) {
            matByName.mat_moto_neon.color.set(nx);
            setDayEmissive(matByName.mat_moto_neon, nx, 0.35);
            setNightEmissive(matByName.mat_moto_neon, nx, 1.65);
        }
        if (matByName.mat_moto_rim_neon) {
            matByName.mat_moto_rim_neon.color.set(nx);
            setDayEmissive(matByName.mat_moto_rim_neon, nx, 0.28);
            setNightEmissive(matByName.mat_moto_rim_neon, nx, 1.55);
        }
    });

    // ---- 1. Single-Root Kinematic Hierarchy ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-8, 8], z: [-38, 38] }
    }));

    // ---- 2. Main Chassis, Trellis Spine & Cyber Fusion Engine ----
    const engineCore = markNamedPart(makeMesh(
        'cyber_engine_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, 0.56 * S, 0.032 * S, 2, 2.5)),
        matFrame
    ));
    engineCore.position.set(0, L.engineCenterY, L.engineCenterZ);
    chassisPivot.add(engineCore);

    const lowerSump = makeMesh(
        'engine_lower_sump',
        bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.14 * S, 0.46 * S, 0.024 * S, 2, 2.5)),
        matTrim
    );
    lowerSump.position.set(0, L.engineCenterY - 0.18 * S, L.engineCenterZ + 0.03 * S);
    chassisPivot.add(lowerSump);

    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(
            `engine_cool_fin_${i}`,
            makeRoundedBox(0.355 * S, 0.018 * S, 0.42 * S, 0.005 * S, 1, 2.4),
            matTrim
        );
        fin.position.set(0, L.engineCenterY - 0.08 * S + i * 0.055 * S, L.engineCenterZ + 0.02 * S);
        chassisPivot.add(fin);
    }

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const bay = makeMesh(
            `engine_core_bay_${sideTag}`,
            makeRecessedPanel(0.055 * S, 0.16 * S, 0.28 * S, 0.018 * S, 0.028 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        bay.position.set(sgn * 0.165 * S, L.engineCenterY + 0.03 * S, L.engineCenterZ);
        const coreGlow = makeMesh(
            `engine_plasma_strip_${sideTag}`,
            makeRoundedBox(0.016 * S, 0.048 * S, 0.20 * S, 0.005 * S, 1, 2.6),
            matNeon,
            false
        );
        coreGlow.position.set(sgn * 0.172 * S, L.engineCenterY + 0.03 * S, L.engineCenterZ);
        chassisPivot.add(bay, coreGlow);

        // Twin-spar cyber trellis frame rails
        makeStrutBetween(
            `frame_spar_upper_${sideTag}`,
            [sgn * 0.14 * S, L.headTubeY - 0.08 * S, L.headTubeZ - 0.04 * S],
            [sgn * 0.16 * S, L.swingPivotY + 0.14 * S, L.swingPivotZ + 0.02 * S],
            [0.028 * S, 0.032 * S],
            matFrame,
            { embed: 0.02 * S, parent: chassisPivot }
        );
        makeStrutBetween(
            `frame_spar_lower_${sideTag}`,
            [sgn * 0.12 * S, L.headTubeY - 0.26 * S, L.headTubeZ - 0.02 * S],
            [sgn * 0.16 * S, L.swingPivotY, L.swingPivotZ],
            0.024 * S,
            matFrame,
            { embed: 0.02 * S, parent: chassisPivot }
        );
        makeStrutBetween(
            `subframe_tail_rail_${sideTag}`,
            [sgn * 0.14 * S, L.swingPivotY + 0.18 * S, L.swingPivotZ - 0.02 * S],
            [sgn * 0.10 * S, L.tailTipY - 0.06 * S, L.tailTipZ + 0.14 * S],
            0.022 * S,
            matFrame,
            { embed: 0.02 * S, parent: chassisPivot }
        );

        // Rider footpeg & heel guard
        const pegBracket = makeMesh(
            `footpeg_bracket_${sideTag}`,
            makeRoundedBox(0.03 * S, 0.08 * S, 0.14 * S, 0.008 * S, 1, 2.4),
            matFrame
        );
        pegBracket.position.set(sgn * 0.18 * S, L.swingPivotY - 0.06 * S, L.swingPivotZ - 0.06 * S);
        const pegBar = makeMesh(
            `footpeg_bar_${sideTag}`,
            makeRoundedBox(0.11 * S, 0.026 * S, 0.032 * S, 0.008 * S, 1, 2.5),
            matGrip
        );
        pegBar.position.set(sgn * 0.24 * S, L.swingPivotY - 0.08 * S, L.swingPivotZ - 0.08 * S);
        chassisPivot.add(pegBracket, pegBar);
    }

    const headTubeGeo = makeLatheProfile([
        [0, -0.13 * S], [0.048 * S, -0.13 * S], [0.054 * S, -0.09 * S],
        [0.054 * S, 0.09 * S], [0.048 * S, 0.13 * S], [0, 0.13 * S]
    ], 12);
    const headTube = makeMesh('steering_head_tube', headTubeGeo, matFrame);
    headTube.rotation.x = -0.34;
    headTube.position.set(0, L.headTubeY - 0.06 * S, L.headTubeZ);
    chassisPivot.add(headTube);
    headTubeGeo.dispose();

    // ---- 3. Sculpted Energy Tank, Sport Saddle & Tail Cowl ----
    const tankMain = markNamedPart(makeMesh(
        'cyber_fuel_tank',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.24 * S, 0.56 * S, 0.068 * S, 2, 2.35, 0.84)),
        matBody
    ));
    tankMain.rotation.x = -0.14;
    tankMain.position.set(0, L.tankTopY - 0.12 * S, L.tankCenterZ);
    chassisPivot.add(tankMain);

    const tankSpine = makeMesh(
        'tank_center_spine',
        makeRoundedBox(0.11 * S, 0.045 * S, 0.44 * S, 0.014 * S, 2, 2.5),
        matTrim
    );
    tankSpine.rotation.x = -0.14;
    tankSpine.position.set(0, L.tankTopY - 0.01 * S, L.tankCenterZ + 0.02 * S);
    const capGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.018 * S], [0.036 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    const fillerCap = makeMesh('tank_filler_cap', capGeo, matChrome);
    fillerCap.rotation.x = -0.14;
    fillerCap.position.set(0, L.tankTopY + 0.01 * S, L.tankCenterZ + 0.06 * S);
    chassisPivot.add(tankSpine, fillerCap);
    capGeo.dispose();

    const riderSeat = markNamedPart(makeMesh(
        'rider_sport_saddle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.10 * S, 0.44 * S, 0.036 * S, 2, 2.4)),
        matSeat
    ));
    riderSeat.rotation.x = 0.08;
    riderSeat.position.set(0, L.seatY, L.seatZ);
    chassisPivot.add(riderSeat);

    const tailProfile = [
        [L.seatZ - 0.14 * S, L.seatY - 0.05 * S],
        [L.tailTipZ + 0.20 * S, L.tailTipY - 0.12 * S],
        [L.tailTipZ, L.tailTipY],
        [L.tailTipZ + 0.08 * S, L.tailTipY + 0.07 * S],
        [L.seatZ - 0.06 * S, L.seatY + 0.10 * S]
    ];
    const tailCowlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tailProfile, 0.28 * S, 0.028 * S, {
        axis: 'x',
        cornerRadius: 0.025 * S,
        bevelSegments: 2
    }));
    const tailCowl = markNamedPart(makeMesh('tail_aero_cowl', tailCowlGeo, matBody));
    tailCowl.position.set(0, 0, 0);
    chassisPivot.add(tailCowl);
    tailCowlGeo.dispose();

    const tailLightBezel = makeMesh(
        'taillight_bezel',
        makeRecessedPanel(0.24 * S, 0.065 * S, 0.055 * S, 0.014 * S, 0.024 * S, 0.005 * S),
        matTrim
    );
    tailLightBezel.rotation.y = Math.PI;
    tailLightBezel.position.set(0, L.tailTipY + 0.01 * S, L.tailTipZ + 0.02 * S);
    const tailLightBar = makeMesh(
        'taillight_led_bar',
        makeRoundedBox(0.20 * S, 0.032 * S, 0.022 * S, 0.008 * S, 1, 2.6),
        matTailLight,
        false
    );
    tailLightBar.position.set(0, L.tailTipY + 0.01 * S, L.tailTipZ - 0.006 * S);
    chassisPivot.add(tailLightBezel, tailLightBar);

    // ---- 4. Cyber Nose Cowl, Dual LED Headlights & Holographic Dash ----
    const noseCowl = markNamedPart(makeMesh(
        'front_nose_cowl',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.28 * S, 0.44 * S, 0.055 * S, 2, 2.35, 0.82)),
        matBody
    ));
    noseCowl.rotation.x = 0.28;
    noseCowl.position.set(0, L.headTubeY - 0.04 * S, L.headTubeZ + 0.20 * S);
    chassisPivot.add(noseCowl);

    const windscreen = makeMesh(
        'aero_windscreen',
        makeRoundedBox(0.31 * S, 0.24 * S, 0.024 * S, 0.010 * S, 2, 2.6),
        matGlass,
        false
    );
    windscreen.rotation.x = -0.82;
    windscreen.position.set(0, L.headTubeY + 0.14 * S, L.headTubeZ + 0.18 * S);
    chassisPivot.add(windscreen);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlPod = makeMesh(
            `headlight_bezel_${tag}`,
            makeRecessedPanel(0.13 * S, 0.068 * S, 0.055 * S, 0.014 * S, 0.024 * S, 0.005 * S),
            matTrim
        );
        hlPod.rotation.set(0.22, sgn * 0.22, sgn * -0.14);
        hlPod.position.set(sgn * 0.095 * S, L.headTubeY - 0.06 * S, L.headTubeZ + 0.41 * S);
        const hlLens = makeMesh(
            `headlight_led_${tag}`,
            makeRoundedBox(0.105 * S, 0.032 * S, 0.020 * S, 0.007 * S, 1, 2.6),
            matNeon,
            false
        );
        hlLens.rotation.set(0.22, sgn * 0.22, sgn * -0.14);
        hlLens.position.set(sgn * 0.098 * S, L.headTubeY - 0.06 * S, L.headTubeZ + 0.432 * S);
        chassisPivot.add(hlPod, hlLens);
    }

    const hudHousing = makeMesh(
        'holo_dash_housing',
        makeRecessedPanel(0.22 * S, 0.115 * S, 0.042 * S, 0.016 * S, 0.016 * S, 0.006 * S),
        matTrim
    );
    hudHousing.rotation.x = -0.58;
    hudHousing.rotation.y = Math.PI;
    hudHousing.position.set(0, L.headTubeY + 0.08 * S, L.headTubeZ + 0.08 * S);
    chassisPivot.add(hudHousing);
    mountSurfaceDecal('holo_dash_screen', hudHousing, hudDecalMat, [0.18 * S, 0.082 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.012 * S,
        surfaceOffset: 0.0045
    });

    // ---- 5. Toggleable Full Aero Side Fairing & Belly Pan ----
    if (hasAeroFairing) {
        const fairingPts = [
            [L.headTubeZ + 0.28 * S, L.headTubeY - 0.02 * S],
            [L.headTubeZ + 0.24 * S, L.engineCenterY - 0.12 * S],
            [L.engineCenterZ - 0.22 * S, L.engineCenterY - 0.16 * S],
            [L.engineCenterZ - 0.28 * S, L.seatY - 0.02 * S],
            [L.tankCenterZ + 0.16 * S, L.tankTopY - 0.06 * S]
        ];
        const fairingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fairingPts, 0.055 * S, 0.018 * S, {
            axis: 'x',
            cornerRadius: 0.028 * S,
            bevelSegments: 2
        }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sidePanel = markNamedPart(makeMesh(`aero_side_fairing_${tag}`, fairingGeo, matBody));
            sidePanel.position.set(sgn * 0.225 * S, 0, 0);
            chassisPivot.add(sidePanel);

            mountSurfaceDecal(`fairing_livery_${tag}`, sidePanel, liveryDecalMat, [0.34 * S, 0.125 * S], {
                face: sgn > 0 ? '+x' : '-x',
                surfaceOffset: 0.0045,
                conformToSurface: 'auto',
                offsetUV: [0, 0.04 * S]
            });

            const intake = makeMesh(
                `side_air_intake_${tag}`,
                makeRecessedPanel(0.052 * S, 0.14 * S, 0.26 * S, 0.018 * S, 0.026 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
                matTrim
            );
            intake.position.set(sgn * 0.252 * S, L.engineCenterY + 0.16 * S, L.headTubeZ - 0.04 * S);

            const winglet = makeMesh(
                `aero_winglet_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.22 * S, 0.007 * S, 1, 2.5)),
                matTrim
            );
            winglet.rotation.set(0.16, sgn * -0.18, sgn * 0.14);
            winglet.position.set(sgn * 0.30 * S, L.engineCenterY + 0.26 * S, L.headTubeZ + 0.12 * S);

            const neonAccent = makeMesh(
                `fairing_neon_trim_${tag}`,
                makeRoundedBox(0.018 * S, 0.022 * S, 0.36 * S, 0.005 * S, 1, 2.6),
                matNeon,
                false
            );
            neonAccent.rotation.x = -0.26;
            neonAccent.position.set(sgn * 0.258 * S, L.engineCenterY + 0.28 * S, L.tankCenterZ + 0.04 * S);

            chassisPivot.add(intake, winglet, neonAccent);
        }
        fairingGeo.dispose();

        const bellyPan = makeMesh(
            'aero_belly_pan',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.11 * S, 0.72 * S, 0.026 * S, 2, 2.5)),
            matTrim
        );
        bellyPan.rotation.x = -0.06;
        bellyPan.position.set(0, L.engineCenterY - 0.23 * S, L.engineCenterZ + 0.05 * S);
        chassisPivot.add(bellyPan);
    }

    // ---- 6. Asymmetric Right-Side Swept Titanium Exhaust ----
    const exhaustPipeGeo = makeTaperedTube([
        [-0.14 * S, L.engineCenterY - 0.12 * S, L.engineCenterZ + 0.16 * S],
        [-0.21 * S, L.engineCenterY - 0.20 * S, L.engineCenterZ - 0.08 * S],
        [-0.24 * S, L.swingPivotY - 0.04 * S, L.swingPivotZ - 0.22 * S],
        [-0.26 * S, L.swingPivotY + 0.10 * S, L.rearAxleZ + 0.04 * S]
    ], [0.028 * S, 0.032 * S, 0.036 * S, 0.042 * S], 14, 8);
    const exhaustHeader = makeMesh('exhaust_header_r', exhaustPipeGeo, matChrome);
    chassisPivot.add(exhaustHeader);
    exhaustPipeGeo.dispose();

    const mufflerGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.062 * S, 0.05 * S], [0.058 * S, 0.30 * S],
        [0.048 * S, 0.34 * S], [0.038 * S, 0.34 * S], [0.034 * S, 0.26 * S], [0, 0.26 * S]
    ], 12);
    mufflerGeo.rotateX(-Math.PI * 0.5);
    const mufflerCan = markNamedPart(makeMesh('exhaust_muffler_r', mufflerGeo, matTrim));
    mufflerCan.rotation.x = -0.28;
    mufflerCan.position.set(-0.265 * S, L.swingPivotY + 0.10 * S, L.rearAxleZ + 0.06 * S);
    chassisPivot.add(mufflerCan);
    mufflerGeo.dispose();

    // ---- 7. Toggleable Twin Rear Cyber-Thruster Pods & Asymmetric Data-Blade ----
    if (hasRearThrusterPod) {
        const podGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.072 * S, 0.08 * S], [0.068 * S, 0.30 * S],
            [0.058 * S, 0.36 * S], [0.044 * S, 0.36 * S], [0.038 * S, 0.28 * S], [0, 0.28 * S]
        ], 12);
        podGeo.rotateX(-Math.PI * 0.5);
        const coreGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.036 * S, 0.04 * S], [0, 0.04 * S]
        ], 10);
        coreGeo.rotateX(-Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const podZ = L.tailTipZ + 0.28 * S;
            const podY = L.tailTipY - 0.11 * S;
            const podX = sgn * 0.21 * S;
            makeStrutBetween(
                `thruster_pylon_${tag}`,
                [sgn * 0.11 * S, podY + 0.02 * S, podZ - 0.08 * S],
                [podX, podY, podZ - 0.10 * S],
                0.022 * S,
                matFrame,
                { embed: 0.02 * S, parent: chassisPivot }
            );
            const podMesh = markNamedPart(makeMesh(`rear_thruster_pod_${tag}`, podGeo, matBody));
            podMesh.position.set(podX, podY, podZ);
            const coreMesh = makeMesh(`rear_thruster_core_${tag}`, coreGeo, matNeon, false);
            coreMesh.position.set(podX, podY, podZ - 0.31 * S);
            chassisPivot.add(podMesh, coreMesh);
        }
        podGeo.dispose();
        coreGeo.dispose();

        // Asymmetric left-tail cyber data-blade antenna
        const bladeFin = makeMesh(
            'cyber_data_blade_l',
            bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.26 * S, 0.075 * S, 0.005 * S, 1, 2.6)),
            matTrim
        );
        bladeFin.rotation.x = -0.38;
        bladeFin.position.set(0.145 * S, L.tailTipY + 0.13 * S, L.tailTipZ + 0.18 * S);
        const bladeTip = makeMesh(
            'cyber_data_blade_tip_l',
            makeRoundedBox(0.020 * S, 0.055 * S, 0.024 * S, 0.004 * S, 1, 2.5),
            matNeon,
            false
        );
        bladeTip.rotation.x = -0.38;
        bladeTip.position.set(0.145 * S, L.tailTipY + 0.23 * S, L.tailTipZ + 0.13 * S);
        chassisPivot.add(bladeFin, bladeTip);
    }

    // ---- 8. Asymmetric Left-Side Articulated Kickstand ----
    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [0.16 * S, L.kickstandY, L.kickstandZ], {
        role: 'kickstand',
        axes: ['z'],
        limitsDeg: { z: [0, 58] }
    }));
    const kickstandOffset = makeOffsetGroup(kickstandPivot, 'kickstand_offset', { rot: [0.32, 0.12, 0.14] });
    makeStrutBetween('kickstand_leg', [0, 0, 0], [0.06 * S, -0.02 * S, -0.28 * S], 0.015 * S, matFrame, { embed: 0.012 * S, parent: kickstandOffset });
    const standPad = makeMesh('kickstand_foot_pad', makeRoundedBox(0.055 * S, 0.014 * S, 0.065 * S, 0.004 * S, 1, 2.4), matTrim);
    standPad.position.set(0.06 * S, -0.02 * S, -0.28 * S);
    kickstandOffset.add(standPad);

    // ---- 9. Front Steering Fork Assembly, Handlebars & Front Wheel ----
    const steerFrontPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.rFrontWheel, L.frontAxleZ], {
        role: 'wheel_steer',
        axes: ['y'],
        limitsDeg: { y: [-34, 34] }
    }));

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', steerFrontPivot, [0, 0, 0], {
        role: 'wheel_roll',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, {
        scale: S,
        wheelR: L.rFrontWheel,
        tireW: L.frontTireW,
        side: 'l',
        spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    const frontRingGeo = new THREE.TorusGeometry(L.rFrontWheel * 0.72, 0.012 * S, 6, 20);
    frontRingGeo.rotateY(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const ring = makeMesh(`front_rim_neon_${sgn > 0 ? 'l' : 'r'}`, frontRingGeo, matRimNeon, false);
        ring.position.set(sgn * (L.frontTireW * 0.44), 0, 0);
        wheelFrontPivot.add(ring);
    }
    frontRingGeo.dispose();

    const forkTopLocalY = L.headTubeY - L.rFrontWheel;
    const forkTopLocalZ = L.headTubeZ - L.frontAxleZ;
    makeStrutBetween('front_axle_shaft', [-L.forkSpanX, 0, 0], [L.forkSpanX, 0, 0], 0.024 * S, matChrome, { embed: 0.012 * S, parent: steerFrontPivot });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const midY = forkTopLocalY * 0.42;
        const midZ = forkTopLocalZ * 0.42;
        makeStrutBetween(`fork_lower_slider_${tag}`, [sgn * L.forkSpanX, 0, 0], [sgn * L.forkSpanX, midY, midZ], 0.022 * S, matChrome, { embed: 0.015 * S, parent: steerFrontPivot });
        makeStrutBetween(`fork_upper_tube_${tag}`, [sgn * L.forkSpanX, midY - 0.02 * S, midZ + 0.01 * S], [sgn * L.forkSpanX, forkTopLocalY + 0.04 * S, forkTopLocalZ - 0.02 * S], 0.032 * S, matForkGold, { embed: 0.015 * S, parent: steerFrontPivot });

        // Clip-on handlebars & grips
        const barBase = [sgn * L.forkSpanX, forkTopLocalY + 0.03 * S, forkTopLocalZ - 0.02 * S];
        const barTip = [sgn * 0.36 * S, forkTopLocalY - 0.01 * S, forkTopLocalZ - 0.14 * S];
        makeStrutBetween(`handlebar_arm_${tag}`, barBase, barTip, 0.016 * S, matFrame, { embed: 0.015 * S, parent: steerFrontPivot });
        makeStrutBetween(
            `handlebar_grip_${tag}`,
            [sgn * 0.23 * S, forkTopLocalY + 0.01 * S, forkTopLocalZ - 0.075 * S],
            barTip,
            0.022 * S,
            matGrip,
            { embed: 0.008 * S, parent: steerFrontPivot }
        );
        const lever = makeMesh(`brake_lever_${tag}`, makeRoundedBox(0.11 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4), matChrome);
        lever.rotation.y = sgn * -0.42;
        lever.position.set(sgn * 0.29 * S, forkTopLocalY + 0.005 * S, forkTopLocalZ - 0.055 * S);
        steerFrontPivot.add(lever);
    }

    const upperTriple = makeMesh('triple_tree_upper', makeRoundedBox(L.forkSpanX * 2.25, 0.036 * S, 0.095 * S, 0.010 * S, 2, 2.5), matFrame);
    upperTriple.position.set(0, forkTopLocalY + 0.03 * S, forkTopLocalZ - 0.02 * S);
    const lowerTriple = makeMesh('triple_tree_lower', makeRoundedBox(L.forkSpanX * 2.25, 0.038 * S, 0.095 * S, 0.010 * S, 2, 2.5), matFrame);
    lowerTriple.position.set(0, forkTopLocalY - 0.16 * S, forkTopLocalZ + 0.05 * S);
    steerFrontPivot.add(upperTriple, lowerTriple);

    const frontFenderGeo = new THREE.TorusGeometry(L.rFrontWheel + 0.038 * S, 0.048 * S, 6, 14, Math.PI * 0.62);
    frontFenderGeo.rotateY(Math.PI * 0.5);
    frontFenderGeo.rotateX(Math.PI * 0.18);
    const frontFender = makeMesh('front_aero_fender', frontFenderGeo, matBody);
    frontFender.scale.set(1.65, 1.0, 1.0);
    steerFrontPivot.add(frontFender);
    frontFenderGeo.dispose();

    // ---- 10. Rear Articulated Swingarm, Telescoping Monoshock & Fat Rear Wheel ----
    const swingarmPivot = markNamedPart(mountPivotAtLocal('swingarm_pivot', chassisPivot, [0, L.swingPivotY, L.swingPivotZ], {
        role: 'suspension_swingarm',
        axes: ['x'],
        limitsDeg: { x: [-12, 12] }
    }));

    const rearLocalY = L.rRearWheel - L.swingPivotY;
    const rearLocalZ = L.rearAxleZ - L.swingPivotZ;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `swingarm_beam_${tag}`,
            [sgn * (L.swingHalfW - 0.02 * S), 0, 0],
            [sgn * L.swingHalfW, rearLocalY, rearLocalZ],
            [0.034 * S, 0.028 * S],
            matFrame,
            { embed: 0.02 * S, parent: swingarmPivot }
        );
    }
    const swingBridge = makeMesh('swingarm_cross_bridge', makeRoundedBox(L.swingHalfW * 1.9, 0.065 * S, 0.11 * S, 0.016 * S, 2, 2.5), matFrame);
    swingBridge.position.set(0, 0.02 * S, rearLocalZ * 0.34);
    swingarmPivot.add(swingBridge);

    // Left-side cyber belt/chain drive guard
    const beltGuard = makeMesh('rear_drive_guard_l', makeRoundedBox(0.036 * S, 0.085 * S, Math.abs(rearLocalZ) * 0.86, 0.010 * S, 1, 2.5), matTrim);
    beltGuard.position.set(L.swingHalfW + 0.024 * S, rearLocalY * 0.5 + 0.03 * S, rearLocalZ * 0.5);
    swingarmPivot.add(beltGuard);

    makeStrutBetween('rear_axle_shaft', [-L.swingHalfW, rearLocalY, rearLocalZ], [L.swingHalfW, rearLocalY, rearLocalZ], 0.028 * S, matChrome, { embed: 0.015 * S, parent: swingarmPivot });

    const wheelRearPivot = markNamedPart(mountPivotAtLocal('wheel_rear_pivot', swingarmPivot, [0, rearLocalY, rearLocalZ], {
        role: 'wheel_roll',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_rear', wheelRearPivot, {
        scale: S,
        wheelR: L.rRearWheel,
        tireW: L.rearTireW,
        side: 'l',
        spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    const rearRingGeo = new THREE.TorusGeometry(L.rRearWheel * 0.72, 0.014 * S, 6, 20);
    rearRingGeo.rotateY(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const ring = makeMesh(`rear_rim_neon_${sgn > 0 ? 'l' : 'r'}`, rearRingGeo, matRimNeon, false);
        ring.position.set(sgn * (L.rearTireW * 0.45), 0, 0);
        wheelRearPivot.add(ring);
    }
    rearRingGeo.dispose();

    const rearHuggerGeo = new THREE.TorusGeometry(L.rRearWheel + 0.038 * S, 0.056 * S, 6, 14, Math.PI * 0.52);
    rearHuggerGeo.rotateY(Math.PI * 0.5);
    rearHuggerGeo.rotateX(Math.PI * 0.34);
    const rearHugger = makeMesh('rear_tire_hugger', rearHuggerGeo, matTrim);
    rearHugger.position.set(0, rearLocalY, rearLocalZ);
    rearHugger.scale.set(2.1, 1.0, 1.0);
    swingarmPivot.add(rearHugger);
    rearHuggerGeo.dispose();

    // Telescoping rear monoshock actuator linking chassis spine to swingarm
    buildTelescopingPiston(
        'rear_monoshock',
        chassisPivot,
        [0, L.shockTopY, L.shockTopZ],
        swingarmPivot,
        [0, 0.045 * S, rearLocalZ * 0.36],
        [0.028 * S, 0.016 * S],
        { cylinder: matCaliper, rod: matChrome },
        { maxStrokeRatio: 1.5 }
    );

    // ---- 11. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.05 * S, L.seatZ], [0, 0, 0], {
        accepts: ['character_driver']
    });
    if (hasRearThrusterPod) {
        addSocket('thruster_fx_1', chassisPivot, [0.21 * S, L.tailTipY - 0.11 * S, L.tailTipZ - 0.08 * S], [0, Math.PI, 0], {
            accepts: ['vfx_thruster']
        });
        addSocket('thruster_fx_2', chassisPivot, [-0.21 * S, L.tailTipY - 0.11 * S, L.tailTipZ - 0.08 * S], [0, Math.PI, 0], {
            accepts: ['vfx_thruster']
        });
    } else {
        addSocket('thruster_fx_1', chassisPivot, [-0.265 * S, L.swingPivotY + 0.19 * S, L.rearAxleZ - 0.28 * S], [0, Math.PI, 0], {
            accepts: ['vfx_thruster']
        });
    }

    addAutoCollider(chassisPivot, {
        name: 'col_cyber_moto_body',
        type: 'box',
        parentNode: chassisPivot,
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rRearWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}