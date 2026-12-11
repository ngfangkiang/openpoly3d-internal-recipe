// Asset: urban_sport_bike | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Shading: hybrid
// Stylized hero urban supersport motorcycle with articulated steering, swingarm, kickstand, and toggleable aero fairing.

export const meta = {
    id: 'urban_sport_bike',
    name: 'Urban Sport Bike',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.25,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'rideable_mount', 'deployable_kickstand'],
    sceneTags: ['vehicle', 'motorcycle', 'sportbike', 'urban', 'racing', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'apex_crimson',
            options: ['apex_crimson', 'cyber_obsidian', 'volt_lime']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        wheelbaseLength: {
            type: 'number',
            group: 'proportion',
            default: 1.44,
            min: 1.34,
            max: 1.56,
            step: 0.04
        },
        hasFullFairing: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        kickstandOpen: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.25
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
            label: 'Apex Supersport',
            values: {
                colorway: 'apex_crimson',
                accentColor: '',
                wheelbaseLength: 1.44,
                hasFullFairing: true,
                kickstandOpen: 0.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Streetfighter',
            values: {
                colorway: 'volt_lime',
                accentColor: '',
                wheelbaseLength: 1.34,
                hasFullFairing: false,
                kickstandOpen: 0.0,
                nightMode: false,
                scale: 0.9
            }
        },
        grand_max: {
            label: 'Grand Touring Parked',
            values: {
                colorway: 'apex_crimson',
                accentColor: '',
                wheelbaseLength: 1.56,
                hasFullFairing: true,
                kickstandOpen: 1.0,
                nightMode: false,
                scale: 1.1
            }
        },
        night_or_state: {
            label: 'Night Cyber Runner',
            values: {
                colorway: 'cyber_obsidian',
                accentColor: '#00E5FF',
                wheelbaseLength: 1.48,
                hasFullFairing: true,
                kickstandOpen: 0.5,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Naked Urban Tracker',
            values: {
                colorway: 'volt_lime',
                accentColor: '#FF9E2C',
                wheelbaseLength: 1.40,
                hasFullFairing: false,
                kickstandOpen: 0.0,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'urban_street_racer_helmet',
        'urban_charging_bollard',
        'urban_asphalt_street_segment',
        'urban_delivery_scooter'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        buildVehicleWheel,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_crimson', 'cyber_obsidian', 'volt_lime'], 'apex_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbaseLength = clamp(options.wheelbaseLength, 1.34, 1.56, 1.44);
    const hasFullFairing = options.hasFullFairing !== undefined ? Boolean(options.hasFullFairing) : true;
    const kickstandOpen = clamp(options.kickstandOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway, accentColor, wheelbaseLength, hasFullFairing, kickstandOpen, nightMode, scale: S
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
        apex_crimson: {
            body: '#C93B4B',
            secondary: '#EEF5FB',
            trim: '#242933',
            frame: '#9BA7B4',
            forkGold: '#D4A24C',
            rim: '#2B313C',
            caliper: '#E63946',
            light: '#00E5FF',
            number: '88'
        },
        cyber_obsidian: {
            body: '#2A303B',
            secondary: '#455061',
            trim: '#181C23',
            frame: '#5F6B7A',
            forkGold: '#B8C4D0',
            rim: '#38414F',
            caliper: '#00E5FF',
            light: '#00E5FF',
            number: '09'
        },
        volt_lime: {
            body: '#56A846',
            secondary: '#232832',
            trim: '#1E232B',
            frame: '#A6B2BE',
            forkGold: '#D4A24C',
            rim: '#262B34',
            caliper: '#FF9E2C',
            light: '#FF9E2C',
            number: '42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_crimson;
    const lightHex = resolveHex(accentColor, pal.light);

    const wb = wheelbaseLength * S;
    const L = strictLayout({
        S,
        wheelbase: wb,
        frontAxleZ: wb * 0.50,
        rearAxleZ: -wb * 0.50,
        rWheelFront: 0.31 * S,
        rWheelRear: 0.32 * S,
        tireWFront: 0.13 * S,
        tireWRear: 0.19 * S,
        groundClearance: 0.16 * S,
        headTubeY: 0.85 * S,
        headTubeZ: wb * 0.50 - 0.24 * S,
        swingarmPivotY: 0.42 * S,
        swingarmPivotZ: -0.18 * S,
        engineCenterY: 0.41 * S,
        engineCenterZ: 0.08 * S,
        frameHalfW: 0.145 * S,
        tankY: 0.87 * S,
        tankZ: 0.12 * S,
        seatY: 0.79 * S,
        seatZ: -0.25 * S,
        tailTipY: 0.94 * S,
        tailTipZ: -wb * 0.50 - 0.18 * S,
        noseY: 0.83 * S,
        noseZ: wb * 0.50 - 0.02 * S,
        rForkOuter: 0.028 * S,
        rForkInner: 0.020 * S,
        rExhaust: 0.056 * S,
        hasFullFairing,
        kickstandOpen
    });

    const matBody = makeMat('mat_bike_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.22,
        metalness: 0.16,
        hdrClearcoat: 0.82,
        weathering: roleProfile.weatheringPreset
    });
    const matSecondary = makeMat('mat_bike_secondary', 'primary_surface', {
        color: pal.secondary,
        roughness: 0.26,
        metalness: 0.12,
        hdrClearcoat: 0.65
    });
    const matTrim = makeMat('mat_bike_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.72,
        metalness: 0.08,
        microKind: 'carbon_weave'
    });
    const matSeat = makeMat('mat_bike_seat', 'cloth_accent', {
        color: '#262A32',
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matFrame = makeMat('mat_bike_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.30,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_bike_chrome', 'metal_hardware', {
        color: '#D8E2EC',
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matForkGold = makeMat('mat_bike_fork_gold', 'metal_hardware', {
        color: pal.forkGold,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matTitanium = makeMat('mat_bike_titanium', 'metal_hardware', {
        color: '#8E98A6',
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matTire = makeMat('mat_bike_tire', 'secondary_trim', {
        color: '#1E2228',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_bike_rim', 'metal_hardware', {
        color: pal.rim,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.88,
        aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_bike_rotor', 'metal_hardware', {
        color: '#76808C',
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_bike_caliper', 'primary_surface', {
        color: pal.caliper,
        roughness: 0.26,
        metalness: 0.22,
        aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_bike_glass', 'glass_clear', {
        color: '#7CC6E8',
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.48,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matHeadlight = makeMat('mat_bike_headlight', 'emissive_core', {
        color: lightHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: lightHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: lightHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matTailLight = makeMat('mat_bike_taillight', 'emissive_core', {
        color: '#FF2A3C',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#FF2A3C',
        emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF2A3C',
        dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C',
        nightEmissiveIntensity: 1.45,
        nightUseAccent: false
    });

    const dashDecalMat = makeCanvasDecal('decal_bike_tft_dash', (ctx, w, h) => {
        ctx.fillStyle = '#0D131D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#192334';
        ctx.fillRect(26, 26, w - 52, 54);
        for (let i = 0; i < 14; i++) {
            ctx.fillStyle = i < 10 ? lightHex : '#FF3B5C';
            ctx.fillRect(36 + i * 31, 38, 22, 30);
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('186', w * 0.44, 182, 240);
        ctx.fillStyle = '#8FA4BC';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('KM/H', w * 0.44, 218, 160);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 74px sans-serif';
        ctx.fillText('4', w * 0.80, 174, 90);
        ctx.fillStyle = '#8FA4BC';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('GEAR', w * 0.80, 212, 90);
    }, {
        width: 512,
        height: 256,
        transparent: false,
        roughness: 0.20,
        metalness: 0.05,
        emissive: true,
        dayEmissive: '#9EDFFF',
        dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const liveryDecalMat = makeCanvasDecal('decal_bike_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.secondary;
        ctx.beginPath();
        ctx.moveTo(40, 28);
        ctx.lineTo(w - 24, 28);
        ctx.lineTo(w - 64, 92);
        ctx.lineTo(16, 92);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = lightHex;
        ctx.fillRect(28, 106, w - 76, 18);
        ctx.fillStyle = '#181C23';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('APEX-R', 54, 76, 260);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 76px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(pal.number, w - 48, 206, 180);
    }, {
        width: 512,
        height: 256,
        transparent: true,
        roughness: 0.28,
        metalness: 0.08
    });

    const plateDecalMat = makeCanvasDecal('decal_bike_plate', (ctx, w, h) => {
        ctx.fillStyle = '#EEF5FB';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(0, 0, w, 58);
        ctx.strokeStyle = '#1E232B';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('URBAN GT', w * 0.5, 40, w - 40);
        ctx.fillStyle = '#181C23';
        ctx.font = 'bold 84px sans-serif';
        ctx.fillText('UR-808', w * 0.5, 182, w - 48);
    }, {
        width: 512,
        height: 256,
        transparent: false,
        roughness: 0.42,
        metalness: 0.08
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_crimson;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_bike_body) matByName.mat_bike_body.color.set(p.body);
        if (matByName.mat_bike_secondary) matByName.mat_bike_secondary.color.set(p.secondary);
        if (matByName.mat_bike_frame) matByName.mat_bike_frame.color.set(p.frame);
        if (matByName.mat_bike_fork_gold) matByName.mat_bike_fork_gold.color.set(p.forkGold);
        if (matByName.mat_bike_rim) matByName.mat_bike_rim.color.set(p.rim);
        if (matByName.mat_bike_caliper) matByName.mat_bike_caliper.color.set(p.caliper);
        if (matByName.mat_bike_headlight) {
            matByName.mat_bike_headlight.color.set(lx);
            setDayEmissive(matByName.mat_bike_headlight, lx, 0.35);
            setNightEmissive(matByName.mat_bike_headlight, lx, 1.55);
        }
    });

    // ---- 1. Primary Chassis Pivot (Single-Root Kinematic Tree) ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-12, 12], z: [-35, 35] }
    }));

    // ---- 2. Engine Block, Crankcase, Radiator & Twin-Spar Frame ----
    const engineBlock = markNamedPart(makeMesh(
        'engine_crankcase',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.26 * S, 0.42 * S, 0.028 * S, 2, 2.4)),
        matTrim
    ));
    engineBlock.position.set(0, L.engineCenterY, L.engineCenterZ);
    chassisPivot.add(engineBlock);

    const cylBank = makeMesh(
        'engine_cylinder_bank',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.024 * S, 2, 2.4)),
        matFrame
    );
    cylBank.position.set(0, L.engineCenterY + 0.16 * S, L.engineCenterZ + 0.08 * S);
    cylBank.rotation.x = 0.28;
    chassisPivot.add(cylBank);

    const coverGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.105 * S, 0.015 * S], [0.095 * S, 0.052 * S], [0.068 * S, 0.062 * S], [0, 0.062 * S]
    ], 14);
    const clutchCover = makeMesh('engine_clutch_cover_r', coverGeo, matFrame);
    clutchCover.rotation.z = Math.PI * 0.5;
    clutchCover.position.set(-0.135 * S, L.engineCenterY - 0.02 * S, L.engineCenterZ - 0.03 * S);
    const statorCover = makeMesh('engine_stator_cover_l', coverGeo, matFrame);
    statorCover.rotation.z = -Math.PI * 0.5;
    statorCover.position.set(0.135 * S, L.engineCenterY - 0.02 * S, L.engineCenterZ + 0.02 * S);
    chassisPivot.add(clutchCover, statorCover);
    coverGeo.dispose();

    const radiator = makeMesh(
        'front_radiator',
        makeRecessedPanel(0.32 * S, 0.24 * S, 0.065 * S, 0.022 * S, 0.026 * S, 0.006 * S),
        matTrim
    );
    radiator.position.set(0, L.engineCenterY + 0.15 * S, L.engineCenterZ + 0.30 * S);
    radiator.rotation.x = 0.28;
    chassisPivot.add(radiator);

    const headTubeGeo = makeLatheProfile([
        [0, -0.10 * S], [0.038 * S, -0.10 * S], [0.042 * S, -0.07 * S],
        [0.042 * S, 0.07 * S], [0.038 * S, 0.10 * S], [0, 0.10 * S]
    ], 12);
    const headTube = makeMesh('steering_head_tube', headTubeGeo, matFrame);
    headTube.position.set(0, L.headTubeY - 0.02 * S, L.headTubeZ);
    headTube.rotation.x = -0.42;
    chassisPivot.add(headTube);
    headTubeGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sparPts = [
            [sgn * 0.045 * S, L.headTubeY - 0.01 * S, L.headTubeZ - 0.02 * S],
            [sgn * (L.frameHalfW + 0.025 * S), L.headTubeY - 0.14 * S, L.tankZ + 0.04 * S],
            [sgn * L.frameHalfW, L.swingarmPivotY + 0.15 * S, L.swingarmPivotZ + 0.04 * S],
            [sgn * (L.frameHalfW - 0.01 * S), L.swingarmPivotY, L.swingarmPivotZ]
        ];
        const spar = makeMesh(
            `frame_spar_${side}`,
            makeTaperedTube(sparPts, [0.030 * S, 0.034 * S, 0.032 * S, 0.028 * S], 10, 8, { profile: 'rect', aspect: 1.35 }),
            matFrame
        );
        chassisPivot.add(spar);

        makeStrutBetween(
            `trellis_brace_${side}`,
            [sgn * L.frameHalfW, L.headTubeY - 0.18 * S, L.tankZ + 0.05 * S],
            [sgn * (L.frameHalfW - 0.01 * S), L.engineCenterY + 0.04 * S, L.engineCenterZ + 0.16 * S],
            0.018 * S,
            matFrame,
            { parent: chassisPivot, embed: 0.02 * S }
        );
        makeStrutBetween(
            `subframe_rail_${side}`,
            [sgn * (L.frameHalfW - 0.01 * S), L.swingarmPivotY + 0.16 * S, L.swingarmPivotZ],
            [sgn * 0.085 * S, L.tailTipY - 0.08 * S, L.tailTipZ + 0.14 * S],
            0.018 * S,
            matFrame,
            { parent: chassisPivot, embed: 0.02 * S }
        );
        makeStrutBetween(
            `subframe_strut_${side}`,
            [sgn * (L.frameHalfW - 0.01 * S), L.swingarmPivotY + 0.02 * S, L.swingarmPivotZ - 0.02 * S],
            [sgn * 0.095 * S, L.seatY - 0.02 * S, L.seatZ - 0.16 * S],
            0.015 * S,
            matFrame,
            { parent: chassisPivot, embed: 0.02 * S }
        );

        const rearset = makeMesh(
            `footpeg_bracket_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.11 * S, 0.14 * S, 0.006 * S, 1, 2.4)),
            matFrame
        );
        rearset.position.set(sgn * (L.frameHalfW + 0.018 * S), L.swingarmPivotY - 0.04 * S, L.swingarmPivotZ - 0.06 * S);
        chassisPivot.add(rearset);

        makeStrutBetween(
            `rider_footpeg_${side}`,
            [sgn * (L.frameHalfW + 0.015 * S), L.swingarmPivotY - 0.07 * S, L.swingarmPivotZ - 0.08 * S],
            [sgn * (L.frameHalfW + 0.115 * S), L.swingarmPivotY - 0.07 * S, L.swingarmPivotZ - 0.08 * S],
            0.014 * S,
            matChrome,
            { parent: chassisPivot, embedA: 0.02 * S, embedB: 0.005 * S }
        );
    }

    // Rear central monoshock
    makeStrutBetween(
        'rear_monoshock_body',
        [0, L.swingarmPivotY + 0.24 * S, L.swingarmPivotZ + 0.02 * S],
        [0, L.swingarmPivotY + 0.03 * S, L.swingarmPivotZ - 0.16 * S],
        0.028 * S,
        matCaliper,
        { parent: chassisPivot, embed: 0.02 * S }
    );

    // ---- 3. Sculpted Fuel Tank, Rider Saddle & Supersport Tail Cowl ----
    const tankPath = [
        [0, L.tankY - 0.06 * S, L.tankZ - 0.24 * S],
        [0, L.tankY + 0.05 * S, L.tankZ - 0.04 * S],
        [0, L.tankY + 0.06 * S, L.tankZ + 0.14 * S],
        [0, L.tankY - 0.02 * S, L.tankZ + 0.30 * S]
    ];
    const tankStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.11 * S, scaleY: 0.13 * S },
        { t: 0.35, profile: 'd_trim', scaleX: 0.16 * S, scaleY: 0.21 * S },
        { t: 0.72, profile: 'd_trim', scaleX: 0.15 * S, scaleY: 0.20 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.09 * S, scaleY: 0.12 * S }
    ];
    const fuelTank = markNamedPart(makeMesh(
        'fuel_tank',
        makeLoftSurface(tankPath, tankStations, {
            tubularSeg: 14,
            radialSeg: 16,
            normalHint: [0, 1, 0],
            binormalHint: [1, 0, 0]
        }),
        matBody
    ));
    chassisPivot.add(fuelTank);

    const fuelCapGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.048 * S, 0.014 * S], [0.040 * S, 0.020 * S], [0, 0.020 * S]
    ], 14);
    const fuelCap = makeMesh('fuel_tank_cap', fuelCapGeo, matChrome);
    fuelCap.position.set(0, L.tankY + 0.185 * S, L.tankZ + 0.08 * S);
    fuelCap.rotation.x = 0.08;
    chassisPivot.add(fuelCap);
    fuelCapGeo.dispose();

    const riderSeat = markNamedPart(makeMesh(
        'rider_seat',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.085 * S, 0.36 * S, 0.032 * S, 2, 2.3)),
        matSeat
    ));
    riderSeat.position.set(0, L.seatY, L.seatZ);
    riderSeat.rotation.x = -0.10;
    chassisPivot.add(riderSeat);

    const tailPath = [
        [0, L.seatY + 0.02 * S, L.seatZ - 0.14 * S],
        [0, L.seatY + 0.10 * S, L.seatZ - 0.34 * S],
        [0, L.tailTipY, L.tailTipZ]
    ];
    const tailStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.10 * S, scaleY: 0.15 * S },
        { t: 0.55, profile: 'd_trim', scaleX: 0.085 * S, scaleY: 0.13 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.042 * S, scaleY: 0.068 * S }
    ];
    const tailCowl = markNamedPart(makeMesh(
        'rear_tail_cowl',
        makeLoftSurface(tailPath, tailStations, {
            tubularSeg: 10,
            radialSeg: 14,
            normalHint: [0, 1, 0],
            binormalHint: [1, 0, 0]
        }),
        matBody
    ));
    chassisPivot.add(tailCowl);

    const pillionPad = makeMesh(
        'pillion_seat_pad',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.045 * S, 0.22 * S, 0.018 * S, 2, 2.4)),
        matSeat
    );
    pillionPad.position.set(0, L.seatY + 0.135 * S, L.seatZ - 0.33 * S);
    pillionPad.rotation.x = -0.22;
    chassisPivot.add(pillionPad);

    // Rear taillight & fender eliminator with 512px license plate
    const tailBezel = makeMesh(
        'taillight_bezel',
        makeRecessedPanel(0.16 * S, 0.058 * S, 0.055 * S, 0.012 * S, 0.022 * S, 0.005 * S),
        matTrim
    );
    tailBezel.rotation.y = Math.PI;
    tailBezel.position.set(0, L.tailTipY - 0.01 * S, L.tailTipZ + 0.015 * S);
    const tailLens = makeMesh(
        'taillight_lens',
        makeRoundedBox(0.128 * S, 0.032 * S, 0.022 * S, 0.008 * S, 1, 2.6),
        matTailLight,
        false
    );
    tailLens.position.set(0, L.tailTipY - 0.01 * S, L.tailTipZ - 0.006 * S);
    chassisPivot.add(tailBezel, tailLens);

    makeStrutBetween(
        'plate_bracket_arm',
        [0, L.tailTipY - 0.05 * S, L.tailTipZ + 0.08 * S],
        [0, L.tailTipY - 0.22 * S, L.tailTipZ - 0.05 * S],
        0.016 * S,
        matTrim,
        { parent: chassisPivot, embed: 0.02 * S }
    );
    const licensePlate = makeMesh(
        'rear_license_plate',
        makeRoundedBox(0.18 * S, 0.10 * S, 0.012 * S, 0.004 * S, 1, 2.5),
        matTrim
    );
    licensePlate.position.set(0, L.tailTipY - 0.22 * S, L.tailTipZ - 0.055 * S);
    licensePlate.rotation.x = -0.35;
    chassisPivot.add(licensePlate);
    mountSurfaceDecal('decal_plate_mesh', licensePlate, plateDecalMat, [0.165 * S, 0.086 * S], {
        face: '-z',
        surfaceOffset: 0.0045
    });

    // ---- 4. Nose Cowl, Twin LED Headlights, Windscreen & TFT Cockpit ----
    const nosePath = [
        [0, L.noseY - 0.04 * S, L.headTubeZ - 0.04 * S],
        [0, L.noseY + 0.02 * S, L.headTubeZ + 0.10 * S],
        [0, L.noseY - 0.05 * S, L.noseZ + 0.02 * S]
    ];
    const noseStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.15 * S, scaleY: 0.22 * S },
        { t: 0.55, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.20 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.065 * S, scaleY: 0.11 * S }
    ];
    const noseCowl = markNamedPart(makeMesh(
        'front_nose_cowl',
        makeLoftSurface(nosePath, noseStations, {
            tubularSeg: 10,
            radialSeg: 16,
            normalHint: [0, 1, 0],
            binormalHint: [1, 0, 0]
        }),
        matBody
    ));
    chassisPivot.add(noseCowl);

    const ramIntake = makeMesh(
        'ram_air_intake',
        makeRecessedPanel(0.12 * S, 0.07 * S, 0.06 * S, 0.014 * S, 0.028 * S, 0.005 * S),
        matTrim
    );
    ramIntake.position.set(0, L.noseY - 0.055 * S, L.noseZ + 0.005 * S);
    chassisPivot.add(ramIntake);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hlBezel = makeMesh(
            `headlight_bezel_${side}`,
            makeRecessedPanel(0.115 * S, 0.056 * S, 0.055 * S, 0.012 * S, 0.024 * S, 0.005 * S),
            matTrim
        );
        hlBezel.position.set(sgn * 0.105 * S, L.noseY + 0.015 * S, L.noseZ - 0.025 * S);
        hlBezel.rotation.y = sgn * 0.32;
        hlBezel.rotation.z = -sgn * 0.14;
        const hlLens = makeMesh(
            `headlight_drl_${side}`,
            makeRoundedBox(0.092 * S, 0.028 * S, 0.020 * S, 0.008 * S, 1, 2.6),
            matHeadlight,
            false
        );
        hlLens.position.set(sgn * 0.110 * S, L.noseY + 0.015 * S, L.noseZ - 0.004 * S);
        hlLens.rotation.y = sgn * 0.32;
        hlLens.rotation.z = -sgn * 0.14;
        chassisPivot.add(hlBezel, hlLens);
    }

    const windscreen = markNamedPart(makeMesh(
        'aero_windscreen',
        makeCurvedPatch(0.32 * S, 0.28 * S, 0.012 * S, 1.35, 0.35, { segX: 10, segY: 8, oval: 0.72 }),
        matGlass,
        false
    ));
    windscreen.position.set(0, L.noseY + 0.20 * S, L.headTubeZ + 0.09 * S);
    windscreen.rotation.x = -0.78;
    chassisPivot.add(windscreen);

    const dashHousing = makeMesh(
        'tft_dash_housing',
        makeRecessedPanel(0.18 * S, 0.10 * S, 0.042 * S, 0.012 * S, 0.014 * S, 0.005 * S),
        matTrim
    );
    dashHousing.position.set(0, L.headTubeY + 0.13 * S, L.headTubeZ + 0.06 * S);
    dashHousing.rotation.y = Math.PI;
    dashHousing.rotation.x = 0.58;
    chassisPivot.add(dashHousing);
    mountSurfaceDecal('decal_tft_screen', dashHousing, dashDecalMat, [0.148 * S, 0.072 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.014 * S,
        surfaceOffset: 0.0045
    });

    // ---- 5. Conditional Full Aero Fairings & MotoGP Winglets (Structure Knob) ----
    if (L.hasFullFairing) {
        const bellyPan = makeMesh(
            'lower_belly_pan',
            bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.13 * S, 0.62 * S, 0.032 * S, 2, 2.4)),
            matTrim
        );
        bellyPan.position.set(0, L.groundClearance + 0.08 * S, L.engineCenterZ + 0.04 * S);
        chassisPivot.add(bellyPan);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const fairing = markNamedPart(makeMesh(
                `side_fairing_${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.42 * S, 0.66 * S, 0.020 * S, 2, 2.3)),
                matBody
            ));
            fairing.position.set(sgn * (L.frameHalfW + 0.042 * S), L.engineCenterY + 0.16 * S, L.engineCenterZ + 0.16 * S);
            fairing.rotation.y = sgn * 0.05;
            chassisPivot.add(fairing);

            const sideScoop = makeMesh(
                `fairing_vent_${side}`,
                makeRecessedPanel(0.045 * S, 0.15 * S, 0.24 * S, 0.016 * S, 0.022 * S, 0.005 * S, {
                    upAxis: sgn > 0 ? '+x' : '-x'
                }),
                matTrim
            );
            sideScoop.position.set(sgn * (L.frameHalfW + 0.068 * S), L.engineCenterY + 0.15 * S, L.engineCenterZ + 0.10 * S);
            chassisPivot.add(sideScoop);

            const winglet = makeMesh(
                `aero_winglet_${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.16 * S, 0.008 * S, 2, 2.5)),
                matSecondary
            );
            winglet.position.set(sgn * (L.frameHalfW + 0.095 * S), L.noseY - 0.09 * S, L.noseZ - 0.12 * S);
            winglet.rotation.z = -sgn * 0.18;
            winglet.rotation.x = 0.14;
            chassisPivot.add(winglet);

            mountSurfaceDecal(`decal_livery_${side}`, fairing, liveryDecalMat, [0.36 * S, 0.18 * S], {
                face: sgn > 0 ? '+x' : '-x',
                surfaceOffset: 0.0045,
                offsetUV: [0, 0.09 * S]
            });
        }
    } else {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shroud = makeMesh(
                `radiator_shroud_${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.22 * S, 0.20 * S, 0.014 * S, 2, 2.4)),
                matSecondary
            );
            shroud.position.set(sgn * (L.frameHalfW + 0.032 * S), L.engineCenterY + 0.20 * S, L.engineCenterZ + 0.28 * S);
            shroud.rotation.y = sgn * 0.22;
            chassisPivot.add(shroud);
        }
    }

    // ---- 6. Hero Asymmetry: Right-Side Titanium Exhaust & Left-Side Articulated Kickstand ----
    const exhaustHeaderPts = [
        [-0.08 * S, L.engineCenterY - 0.08 * S, L.engineCenterZ + 0.14 * S],
        [-0.14 * S, L.groundClearance + 0.06 * S, L.engineCenterZ - 0.08 * S],
        [-0.19 * S, L.swingarmPivotY - 0.06 * S, L.swingarmPivotZ - 0.12 * S],
        [-0.21 * S, L.swingarmPivotY + 0.02 * S, L.rearAxleZ + 0.16 * S]
    ];
    const exhaustHeader = makeMesh(
        'exhaust_header_pipe',
        makeTaperedTube(exhaustHeaderPts, [0.026 * S, 0.028 * S, 0.030 * S, 0.036 * S], 14, 10),
        matTitanium
    );
    chassisPivot.add(exhaustHeader);

    const mufflerGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [L.rExhaust, 0.05 * S], [L.rExhaust * 1.06, 0.34 * S],
        [L.rExhaust * 0.84, 0.40 * S], [0.032 * S, 0.40 * S], [0.032 * S, 0.36 * S], [0, 0.36 * S]
    ], 10);
    mufflerGeo.rotateX(-Math.PI * 0.5);
    const mufflerCan = markNamedPart(makeMesh('exhaust_muffler_r', mufflerGeo, matTrim));
    mufflerCan.position.set(-0.215 * S, L.swingarmPivotY + 0.02 * S, L.rearAxleZ + 0.18 * S);
    mufflerCan.rotation.x = 0.28;
    chassisPivot.add(mufflerCan);
    mufflerGeo.dispose();

    const exhaustTipPos = [-0.215 * S, L.swingarmPivotY + 0.13 * S, L.rearAxleZ - 0.20 * S];

    const kickstandPivot = markNamedPart(mountPivotAtLocal(
        'kickstand_pivot',
        chassisPivot,
        [L.frameHalfW * 0.96, L.groundClearance + 0.12 * S, -0.06 * S],
        { role: 'kickstand_hinge', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-85, 20], z: [0, 40] } }
    ));
    const ksRotX = -1.42 + L.kickstandOpen * 1.56;
    const ksRotZ = 0.05 + L.kickstandOpen * 0.34;
    const kickstandOffset = makeOffsetGroup(kickstandPivot, 'kickstand_offset', { rot: [ksRotX, 0, ksRotZ] });
    makeStrutBetween(
        'kickstand_leg',
        [0, 0, 0],
        [0, -0.28 * S, 0],
        [0.015 * S, 0.012 * S],
        matTrim,
        { parent: kickstandOffset, embedA: 0.015 * S, embedB: 0.008 * S }
    );
    const ksFoot = makeMesh(
        'kickstand_foot_pad',
        bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.016 * S, 0.065 * S, 0.005 * S, 1, 2.4)),
        matFrame
    );
    ksFoot.position.set(0, -0.285 * S, 0);
    kickstandOffset.add(ksFoot);

    // ---- 7. Front Steering Assembly (steer_front_pivot -> wheel_front_pivot) ----
    const steerFrontPivot = markNamedPart(mountPivotAtLocal(
        'steer_front_pivot',
        chassisPivot,
        [0, L.headTubeY, L.headTubeZ],
        { role: 'wheel_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-34, 34] } }
    ));
    const frontAxleLocalY = L.rWheelFront - L.headTubeY;
    const frontAxleLocalZ = L.frontAxleZ - L.headTubeZ;

    const upperClamp = makeMesh(
        'triple_clamp_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.032 * S, 0.095 * S, 0.010 * S, 2, 2.4)),
        matFrame
    );
    upperClamp.position.set(0, 0.05 * S, 0);
    const lowerClamp = makeMesh(
        'triple_clamp_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(0.27 * S, 0.036 * S, 0.090 * S, 0.010 * S, 2, 2.4)),
        matFrame
    );
    lowerClamp.position.set(0, -0.10 * S, 0.045 * S);
    steerFrontPivot.add(upperClamp, lowerClamp);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const forkX = sgn * 0.112 * S;
        makeStrutBetween(
            `fork_outer_${side}`,
            [forkX, 0.06 * S, 0],
            [forkX, frontAxleLocalY * 0.62, frontAxleLocalZ * 0.62],
            L.rForkOuter,
            matForkGold,
            { parent: steerFrontPivot, embed: 0.02 * S }
        );
        makeStrutBetween(
            `fork_inner_${side}`,
            [forkX, frontAxleLocalY * 0.56, frontAxleLocalZ * 0.56],
            [forkX, frontAxleLocalY, frontAxleLocalZ],
            L.rForkInner,
            matChrome,
            { parent: steerFrontPivot, embed: 0.02 * S }
        );
        makeStrutBetween(
            `clipon_bar_${side}`,
            [forkX, 0.048 * S, 0],
            [sgn * 0.34 * S, 0.018 * S, -0.095 * S],
            0.013 * S,
            matFrame,
            { parent: steerFrontPivot, embedA: 0.02 * S, embedB: 0.008 * S }
        );
        makeStrutBetween(
            `handlebar_grip_${side}`,
            [sgn * 0.21 * S, 0.034 * S, -0.042 * S],
            [sgn * 0.35 * S, 0.016 * S, -0.10 * S],
            0.018 * S,
            matTrim,
            { parent: steerFrontPivot, embed: 0.006 * S }
        );
        makeStrutBetween(
            `hand_lever_${side}`,
            [sgn * 0.22 * S, 0.032 * S, -0.010 * S],
            [sgn * 0.33 * S, 0.018 * S, -0.045 * S],
            0.007 * S,
            matChrome,
            { parent: steerFrontPivot, embed: 0.008 * S }
        );
        makeStrutBetween(
            `mirror_stem_${side}`,
            [sgn * 0.345 * S, 0.018 * S, -0.096 * S],
            [sgn * 0.385 * S, 0.088 * S, -0.082 * S],
            0.007 * S,
            matTrim,
            { parent: steerFrontPivot, embed: 0.01 * S }
        );
        const mirrorHead = makeMesh(
            `barend_mirror_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.048 * S, 0.024 * S, 0.010 * S, 2, 2.5)),
            matTrim
        );
        mirrorHead.position.set(sgn * 0.395 * S, 0.096 * S, -0.078 * S);
        mirrorHead.rotation.y = -sgn * 0.22;
        steerFrontPivot.add(mirrorHead);
    }

    makeStrutBetween(
        'front_axle_shaft',
        [-0.125 * S, frontAxleLocalY, frontAxleLocalZ],
        [0.125 * S, frontAxleLocalY, frontAxleLocalZ],
        0.018 * S,
        matChrome,
        { parent: steerFrontPivot, embed: 0.01 * S }
    );

    const frontFender = makeMesh(
        'front_aero_fender',
        makeCurvedPatch(0.165 * S, 0.36 * S, 0.014 * S, 0.35, 2.15, { segX: 8, segY: 10, oval: 0.78 }),
        matBody
    );
    frontFender.position.set(0, frontAxleLocalY + L.rWheelFront + 0.036 * S, frontAxleLocalZ + 0.01 * S);
    frontFender.rotation.x = Math.PI * 0.5;
    steerFrontPivot.add(frontFender);

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal(
        'wheel_front_pivot',
        steerFrontPivot,
        [0, frontAxleLocalY, frontAxleLocalZ],
        { role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] } }
    ));
    buildVehicleWheel('wheel_front', wheelFrontPivot, {
        scale: S,
        wheelR: L.rWheelFront,
        tireW: L.tireWFront,
        side: 'l',
        spokeCount: 5
    }, {
        tire: matTire,
        rim: matRim,
        rotor: matRotor,
        caliper: matCaliper
    });

    // ---- 8. Rear Swingarm & Rear Wheel (swingarm_pivot -> wheel_rear_pivot) ----
    const swingarmPivot = markNamedPart(mountPivotAtLocal(
        'swingarm_pivot',
        chassisPivot,
        [0, L.swingarmPivotY, L.swingarmPivotZ],
        { role: 'suspension_arm', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 14] } }
    ));
    const rearAxleLocalY = L.rWheelRear - L.swingarmPivotY;
    const rearAxleLocalZ = L.rearAxleZ - L.swingarmPivotZ;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(
            `swingarm_beam_${side}`,
            [sgn * 0.130 * S, 0, 0],
            [sgn * 0.138 * S, rearAxleLocalY, rearAxleLocalZ],
            [0.030 * S, 0.024 * S],
            matFrame,
            { parent: swingarmPivot, embed: 0.02 * S }
        );
    }
    makeStrutBetween(
        'swingarm_cross_brace',
        [-0.132 * S, rearAxleLocalY * 0.25, rearAxleLocalZ * 0.25],
        [0.132 * S, rearAxleLocalY * 0.25, rearAxleLocalZ * 0.25],
        0.026 * S,
        matFrame,
        { parent: swingarmPivot, embed: 0.02 * S }
    );
    makeStrutBetween(
        'rear_axle_shaft',
        [-0.150 * S, rearAxleLocalY, rearAxleLocalZ],
        [0.150 * S, rearAxleLocalY, rearAxleLocalZ],
        0.020 * S,
        matChrome,
        { parent: swingarmPivot, embed: 0.01 * S }
    );

    const chainGuard = makeMesh(
        'rear_chain_guard_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.055 * S, 0.44 * S, 0.008 * S, 1, 2.4)),
        matTrim
    );
    chainGuard.position.set(0.145 * S, rearAxleLocalY * 0.50 + 0.048 * S, rearAxleLocalZ * 0.50);
    chainGuard.rotation.x = -0.18;
    swingarmPivot.add(chainGuard);

    const rearHugger = makeMesh(
        'rear_hugger_fender',
        makeCurvedPatch(0.215 * S, 0.30 * S, 0.014 * S, 0.30, 1.95, { segX: 8, segY: 8, oval: 0.80 }),
        matTrim
    );
    rearHugger.position.set(0, rearAxleLocalY + L.rWheelRear + 0.035 * S, rearAxleLocalZ + 0.14 * S);
    rearHugger.rotation.x = Math.PI * 0.5 - 0.38;
    swingarmPivot.add(rearHugger);

    const wheelRearPivot = markNamedPart(mountPivotAtLocal(
        'wheel_rear_pivot',
        swingarmPivot,
        [0, rearAxleLocalY, rearAxleLocalZ],
        { role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] } }
    ));
    buildVehicleWheel('wheel_rear', wheelRearPivot, {
        scale: S,
        wheelR: L.rWheelRear,
        tireW: L.tireWRear,
        side: 'r',
        spokeCount: 5
    }, {
        tire: matTire,
        rim: matRim,
        rotor: matRotor,
        caliper: matCaliper
    });

    // ---- 9. Sockets & Analytical Physics Collider ----
    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.045 * S, L.seatZ + 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('thruster_fx', chassisPivot, exhaustTipPos, [0.28, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });

    addAutoCollider(chassisPivot, {
        name: 'col_urban_sport_bike',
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
            wheelRadius: Number(L.rWheelRear.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}