// Asset: arctic_snowmobile | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Arctic Expedition Snowmobile

export const meta = {
    id: 'arctic_snowmobile',
    name: 'Arctic Expedition Snowmobile',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'articulated_steering', 'cargo_mount'],
    sceneTags: ['vehicle', 'snowmobile', 'arctic', 'expedition', 'rescue', 'stylized_hero'],
    region: ['arctic'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_orange', options: ['rescue_orange', 'polar_white', 'tundra_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trackLength: { type: 'number', group: 'proportion', default: 1.50, min: 1.26, max: 1.74, step: 0.12 },
        hasCargoRack: { type: 'boolean', group: 'structure', default: true },
        hasWindshield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arctic Rescue', values: { colorway: 'rescue_orange', accentColor: '', trackLength: 1.50, hasCargoRack: true, hasWindshield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Trail Sprint', values: { colorway: 'polar_white', accentColor: '', trackLength: 1.26, hasCargoRack: false, hasWindshield: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Heavy Utility', values: { colorway: 'rescue_orange', accentColor: '', trackLength: 1.74, hasCargoRack: true, hasWindshield: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Polar Night Patrol', values: { colorway: 'tundra_navy', accentColor: '#00E5FF', trackLength: 1.50, hasCargoRack: true, hasWindshield: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Alpine Tourer', values: { colorway: 'polar_white', accentColor: '#FF9E2C', trackLength: 1.62, hasCargoRack: false, hasWindshield: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arctic_research_outpost', 'polar_rescue_hovercraft', 'arctic_explorer_character', 'insulated_expedition_sled'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeCurvedPatch, bakeConvexEdgeHighlight,
        buildTrackAssembly, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_orange', 'polar_white', 'tundra_navy'], 'rescue_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trackLength = clamp(options.trackLength, 1.26, 1.74, 1.50);
    const hasCargoRack = options.hasCargoRack !== undefined ? Boolean(options.hasCargoRack) : true;
    const hasWindshield = options.hasWindshield !== undefined ? Boolean(options.hasWindshield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trackLength, hasCargoRack, hasWindshield, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rescue_orange: {
            body: '#E85D2A', secondary: '#EEF5FB', trim: '#262C36',
            metal: '#B8C4D0', spring: '#FFB703', light: '#00E5FF', beacon: '#FF9E2C', crate: '#2E6F40'
        },
        polar_white: {
            body: '#EEF5FB', secondary: '#3B82C4', trim: '#252B34',
            metal: '#C4D0DC', spring: '#E63946', light: '#00E5FF', beacon: '#FF9E2C', crate: '#C93B4B'
        },
        tundra_navy: {
            body: '#243B55', secondary: '#D8E4F0', trim: '#1C212A',
            metal: '#9AA8B8', spring: '#00E5FF', light: '#00E5FF', beacon: '#FF9E2C', crate: '#D4A24C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_orange;
    const lightHex = resolveHex(accentColor, pal.light);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const trackLen = trackLength * S;
    const trackFrontZ = 0.22 * S;
    const trackRearZ = trackFrontZ - trackLen;
    const rTrackWheel = 0.16 * S;
    const trackBeltThick = 0.036 * S;
    const trackCenterY = rTrackWheel + trackBeltThick * 0.5;
    const tunnelBotY = trackCenterY + rTrackWheel + trackBeltThick + 0.045 * S;
    const tunnelTopY = tunnelBotY + 0.14 * S;

    const L = strictLayout({
        S,
        trackLen,
        trackW: 0.44 * S,
        rTrackWheel,
        rBogie: 0.085 * S,
        trackBeltThick,
        trackCenterY,
        trackFrontZ,
        trackRearZ,
        tunnelBotY,
        tunnelTopY,
        tunnelW: 0.56 * S,
        footboardHalfW: 0.42 * S,
        skiAxleZ: 0.98 * S,
        skiHalfW: 0.52 * S,
        skiSpindleY: 0.26 * S,
        skiLen: 1.06 * S,
        skiW: 0.17 * S,
        noseTipZ: 1.36 * S,
        bulkheadZ: 0.34 * S,
        consoleTopY: 0.94 * S,
        seatZ: -0.26 * S,
        seatTopY: 0.84 * S,
        handlebarY: 1.08 * S,
        handlebarZ: 0.36 * S,
        hasCargoRack,
        hasWindshield
    });

    const matBody = makeMat('mat_sled_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.24,
        metalness: 0.12, hdrClearcoat: 0.72, weathering: 'subtle'
    });
    const matSecondary = makeMat('mat_sled_secondary', 'primary_surface', {
        color: pal.secondary, roughness: 0.28, metalness: 0.10, hdrClearcoat: 0.55
    });
    const matTrim = makeMat('mat_sled_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matTrack = makeMat('mat_sled_track', 'secondary_trim', {
        color: '#1D2128', roughness: 0.90, metalness: 0.02, microKind: 'rubber'
    });
    const matGrouser = makeMat('mat_sled_grouser', 'secondary_trim', {
        color: '#2B313B', roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matSeat = makeMat('mat_sled_seat', 'cloth_accent', {
        color: '#242933', roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matMetal = makeMat('mat_sled_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_sled_chrome', 'metal_hardware', {
        color: '#D6E0EA', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matWheelMetal = makeMat('mat_sled_wheel_metal', 'metal_hardware', {
        color: '#8E99A8', roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matWheelRubber = makeMat('mat_sled_wheel_rubber', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matSpring = makeMat('mat_sled_spring', 'metal_hardware', {
        color: pal.spring, roughness: 0.30, metalness: 0.36, hdrMetalness: 0.65
    });
    const matBrass = makeMat('mat_sled_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matCrate = makeMat('mat_sled_crate', 'secondary_trim', {
        color: pal.crate, roughness: 0.58, metalness: 0.06, microKind: 'panel_lines'
    });
    const matJerrycan = makeMat('mat_sled_jerrycan', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.48, metalness: 0.06
    });
    const matGlass = makeMat('mat_sled_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_sled_headlight', 'emissive_core', {
        color: '#EEF8FF', roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_sled_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.24,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_sled_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.40, nightUseAccent: false
    });

    const matHoodDecal = makeCanvasDecal('mat_sled_hood_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(w * 0.14, h * 0.12, w * 0.72, h * 0.16);
        ctx.fillStyle = '#FFB703';
        ctx.fillRect(w * 0.14, h * 0.30, w * 0.72, h * 0.05);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCTIC-07', w * 0.5, h * 0.20, w * 0.66);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.44);
        ctx.lineTo(w * 0.64, h * 0.66);
        ctx.lineTo(w * 0.5, h * 0.88);
        ctx.lineTo(w * 0.36, h * 0.66);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.66, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.06, transparent: true });

    const matSideDecal = makeCanvasDecal('mat_sled_side_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.26);
        ctx.lineTo(w * 0.92, h * 0.26);
        ctx.lineTo(w * 0.84, h * 0.46);
        ctx.lineTo(w * 0.04, h * 0.46);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1C222B';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('POLAR EXPEDITION', w * 0.48, h * 0.36, w * 0.74);
        ctx.fillStyle = '#FFB703';
        ctx.fillRect(w * 0.10, h * 0.54, w * 0.68, h * 0.12);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.05, transparent: true });

    const matDashDecal = makeCanvasDecal('mat_sled_dash_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D1520';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.beginPath();
        ctx.arc(w * 0.30, h * 0.54, h * 0.28, Math.PI * 0.75, Math.PI * 2.25);
        ctx.stroke();
        ctx.fillStyle = '#FFB703';
        ctx.font = 'bold 44px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('42 KM/H', w * 0.30, h * 0.56, w * 0.36);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 30px monospace';
        ctx.fillText('-24 C', w * 0.72, h * 0.36, w * 0.34);
        ctx.fillStyle = '#56A846';
        ctx.fillRect(w * 0.56, h * 0.54, w * 0.32, h * 0.14);
        ctx.fillStyle = '#0D1520';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('GPS LOCK', w * 0.72, h * 0.61, w * 0.30);
    }, {
        width: 512, height: 256, roughness: 0.18, metalness: 0.05, transparent: false,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.95 : 0.28,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.28,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
        const lx = rHex(applied.accentColor, p.light);
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_sled_body) matByName.mat_sled_body.color.set(p.body);
        if (matByName.mat_sled_secondary) matByName.mat_sled_secondary.color.set(p.secondary);
        if (matByName.mat_sled_trim) matByName.mat_sled_trim.color.set(p.trim);
        if (matByName.mat_sled_metal) matByName.mat_sled_metal.color.set(p.metal);
        if (matByName.mat_sled_spring) matByName.mat_sled_spring.color.set(p.spring);
        if (matByName.mat_sled_crate) matByName.mat_sled_crate.color.set(p.crate);
        if (matByName.mat_sled_headlight) {
            setDayEmissive(matByName.mat_sled_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_sled_headlight, lx, 1.55);
        }
        if (matByName.mat_sled_beacon) {
            matByName.mat_sled_beacon.color.set(bx);
            setDayEmissive(matByName.mat_sled_beacon, bx, 0.24);
            setNightEmissive(matByName.mat_sled_beacon, bx, 1.45);
        }
    });

    // ---- Single-Root Kinematic Hierarchy ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // ---- 1. Rear Track Assembly & Bogie Suspension ----
    buildTrackAssembly(
        'snowmobile_track', chassisPivot,
        L.trackFrontZ, L.trackRearZ, L.trackCenterY,
        L.rTrackWheel, L.trackW, L.trackBeltThick, 14,
        matTrack, matGrouser
    );

    const sprocketGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rTrackWheel * 0.92, -0.045 * S], [L.rTrackWheel * 0.96, -0.025 * S],
        [L.rTrackWheel * 0.96, 0.025 * S], [L.rTrackWheel * 0.92, 0.045 * S], [0, 0.045 * S]
    ], 14);
    sprocketGeo.rotateZ(Math.PI * 0.5);

    const driveAxlePivot = markNamedPart(mountPivotAtLocal('wheel_rl_pivot', chassisPivot, [0, L.trackCenterY, L.trackFrontZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const idlerAxlePivot = markNamedPart(mountPivotAtLocal('wheel_rr_pivot', chassisPivot, [0, L.trackCenterY, L.trackRearZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    for (const [host, tag] of [[driveAxlePivot, 'drive'], [idlerAxlePivot, 'idler']]) {
        makeStrutBetween(`track_axle_${tag}`, [-L.trackW * 0.44, 0, 0], [L.trackW * 0.44, 0, 0], 0.028 * S, matMetal, { parent: host });
        for (const sgn of [-1, 1]) {
            const wh = makeMesh(`track_wheel_${tag}_${sgn > 0 ? 'l' : 'r'}`, sprocketGeo, matWheelMetal);
            wh.position.set(sgn * L.trackW * 0.30, 0, 0);
            host.add(wh);
        }
    }
    sprocketGeo.dispose();

    const bogieGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rBogie, -0.024 * S], [L.rBogie, 0.024 * S], [0, 0.024 * S]
    ], 12);
    bogieGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`slide_rail_${tag}`, makeRoundedBox(0.036 * S, 0.055 * S, L.trackLen * 0.86, 0.008 * S, 2, 2.4), matMetal);
        rail.position.set(sgn * L.trackW * 0.32, L.trackCenterY - L.rTrackWheel * 0.46, (L.trackFrontZ + L.trackRearZ) * 0.5);
        chassisPivot.add(rail);
        for (const [idx, frac] of [0.32, 0.68].entries()) {
            const bz = L.trackRearZ + L.trackLen * frac;
            const bogie = makeMesh(`mid_bogie_${tag}_${idx + 1}`, bogieGeo, matWheelRubber);
            bogie.position.set(sgn * L.trackW * 0.36, L.trackCenterY - L.rTrackWheel * 0.38, bz);
            chassisPivot.add(bogie);
        }
    }
    bogieGeo.dispose();

    const midTrackZ = (L.trackFrontZ + L.trackRearZ) * 0.5;
    makeStrutBetween('rear_susp_arm_f', [0, L.trackCenterY - 0.05 * S, midTrackZ + 0.22 * S], [0, L.tunnelBotY + 0.02 * S, midTrackZ + 0.38 * S], 0.026 * S, matTrim, { parent: chassisPivot });
    makeStrutBetween('rear_susp_arm_r', [0, L.trackCenterY - 0.05 * S, midTrackZ - 0.24 * S], [0, L.tunnelBotY + 0.02 * S, midTrackZ - 0.06 * S], 0.026 * S, matTrim, { parent: chassisPivot });
    makeStrutBetween('rear_susp_shock', [0, L.trackCenterY - 0.02 * S, midTrackZ - 0.14 * S], [0, L.tunnelBotY + 0.02 * S, midTrackZ + 0.18 * S], 0.034 * S, matSpring, { parent: chassisPivot });

    // ---- 2. Rear Tunnel, Footboards, Bumper & Snow Flap ----
    const tunnelLen = (L.bulkheadZ + 0.08 * S) - (L.trackRearZ - 0.10 * S);
    const tunnelCenterZ = ((L.bulkheadZ + 0.08 * S) + (L.trackRearZ - 0.10 * S)) * 0.5;
    const tunnel = markNamedPart(makeMesh(
        'chassis_tunnel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tunnelW, 0.14 * S, tunnelLen, 0.022 * S, 2, 2.5)),
        matMetal
    ));
    tunnel.position.set(0, L.tunnelBotY + 0.07 * S, tunnelCenterZ);
    chassisPivot.add(tunnel);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const boardLen = L.trackLen * 0.62;
        const boardZ = L.bulkheadZ - boardLen * 0.52;
        const board = makeMesh(
            `footboard_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, boardLen, 0.008 * S, 2, 2.4)),
            matTrim
        );
        board.position.set(sgn * (L.tunnelW * 0.5 + 0.075 * S), L.tunnelBotY + 0.03 * S, boardZ);
        chassisPivot.add(board);

        const toeHold = makeMesh(
            `foot_stirrup_${tag}`,
            makeRoundedBox(0.15 * S, 0.09 * S, 0.05 * S, 0.01 * S, 2, 2.4),
            matTrim
        );
        toeHold.position.set(sgn * (L.tunnelW * 0.5 + 0.075 * S), L.tunnelBotY + 0.085 * S, L.bulkheadZ - 0.02 * S);
        chassisPivot.add(toeHold);
    }

    const rearFlap = makeMesh('rear_snow_flap', makeRoundedBox(L.trackW * 1.04, 0.34 * S, 0.024 * S, 0.008 * S, 2, 2.5), matTrim);
    rearFlap.position.set(0, L.tunnelBotY - 0.10 * S, L.trackRearZ - 0.16 * S);
    rearFlap.rotation.x = 0.28;
    chassisPivot.add(rearFlap);

    const rearBumper = makeMesh('rear_grab_bumper', makeTaperedTube([
        [L.tunnelW * 0.44, L.tunnelTopY + 0.01 * S, L.trackRearZ + 0.06 * S],
        [L.tunnelW * 0.46, L.tunnelTopY + 0.01 * S, L.trackRearZ - 0.17 * S],
        [0, L.tunnelTopY + 0.02 * S, L.trackRearZ - 0.20 * S],
        [-L.tunnelW * 0.46, L.tunnelTopY + 0.01 * S, L.trackRearZ - 0.17 * S],
        [-L.tunnelW * 0.44, L.tunnelTopY + 0.01 * S, L.trackRearZ + 0.06 * S]
    ], 0.020 * S, 18, 8), matTrim);
    chassisPivot.add(rearBumper);

    // ---- 3. Front Bulkhead, Aerodynamic Sculpted Hood & Skid Plate ----
    const bulkhead = makeMesh(
        'front_bulkhead',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.34 * S, 0.72 * S, 0.04 * S, 2, 2.5)),
        matTrim
    );
    bulkhead.position.set(0, L.tunnelBotY + 0.06 * S, 0.68 * S);
    chassisPivot.add(bulkhead);

    const hoodStations = [
        { t: 0.0, profile: [[-0.36 * S, -0.14 * S], [0.36 * S, -0.14 * S], [0.40 * S, 0.08 * S], [0.24 * S, 0.30 * S], [-0.24 * S, 0.30 * S], [-0.40 * S, 0.08 * S]] },
        { t: 0.35, profile: [[-0.34 * S, -0.13 * S], [0.34 * S, -0.13 * S], [0.38 * S, 0.07 * S], [0.22 * S, 0.27 * S], [-0.22 * S, 0.27 * S], [-0.38 * S, 0.07 * S]] },
        { t: 0.72, profile: [[-0.25 * S, -0.10 * S], [0.25 * S, -0.10 * S], [0.29 * S, 0.05 * S], [0.15 * S, 0.19 * S], [-0.15 * S, 0.19 * S], [-0.29 * S, 0.05 * S]] },
        { t: 1.0, profile: [[-0.12 * S, -0.05 * S], [0.12 * S, -0.05 * S], [0.14 * S, 0.02 * S], [0.08 * S, 0.08 * S], [-0.08 * S, 0.08 * S], [-0.14 * S, 0.02 * S]] }
    ];
    const hoodGeo = makeLoftSurface([
        [0, 0.64 * S, L.bulkheadZ - 0.04 * S],
        [0, 0.63 * S, 0.68 * S],
        [0, 0.56 * S, 1.04 * S],
        [0, 0.48 * S, L.noseTipZ]
    ], hoodStations, { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    const hoodMesh = markNamedPart(makeMesh('front_aero_hood', bakeConvexEdgeHighlight(hoodGeo), matBody));
    chassisPivot.add(hoodMesh);

    const hoodAccentStripe = makeMesh(
        'hood_center_cowl',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.055 * S, 0.66 * S, 0.018 * S, 2, 2.5)),
        matSecondary
    );
    hoodAccentStripe.position.set(0, 0.78 * S, 0.76 * S);
    hoodAccentStripe.rotation.x = 0.24;
    chassisPivot.add(hoodAccentStripe);

    const skidPlate = makeMesh(
        'front_skid_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.045 * S, 0.64 * S, 0.014 * S, 2, 2.5)),
        matSecondary
    );
    skidPlate.position.set(0, 0.34 * S, 0.94 * S);
    skidPlate.rotation.x = -0.34;
    chassisPivot.add(skidPlate);

    const frontBumper = makeMesh('front_brush_guard', makeTaperedTube([
        [0.24 * S, 0.42 * S, 1.02 * S],
        [0.34 * S, 0.46 * S, 1.28 * S],
        [0.18 * S, 0.48 * S, L.noseTipZ + 0.06 * S],
        [-0.18 * S, 0.48 * S, L.noseTipZ + 0.06 * S],
        [-0.34 * S, 0.46 * S, 1.28 * S],
        [-0.24 * S, 0.42 * S, 1.02 * S]
    ], 0.022 * S, 20, 8), matTrim);
    chassisPivot.add(frontBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vent = makeMesh(
            `side_intake_vent_${tag}`,
            makeRecessedPanel(0.05 * S, 0.14 * S, 0.34 * S, 0.018 * S, 0.026 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        vent.position.set(sgn * 0.36 * S, 0.66 * S, 0.66 * S);
        vent.rotation.y = sgn * 0.14;
        chassisPivot.add(vent);

        const fogPod = makeMesh(`fog_pod_${tag}`, makeRoundedBox(0.10 * S, 0.065 * S, 0.065 * S, 0.012 * S, 2, 2.4), matTrim);
        fogPod.position.set(sgn * 0.24 * S, 0.56 * S, 1.16 * S);
        const fogLens = makeMesh(`fog_lens_${tag}`, makeRoundedBox(0.072 * S, 0.040 * S, 0.022 * S, 0.006 * S, 1, 2.6), matBeacon, false);
        fogLens.position.set(sgn * 0.24 * S, 0.56 * S, 1.192 * S);
        chassisPivot.add(fogPod, fogLens);
    }

    const hlBezel = makeMesh('headlight_bezel', makeRecessedPanel(0.38 * S, 0.13 * S, 0.08 * S, 0.020 * S, 0.036 * S, 0.008 * S), matTrim);
    hlBezel.position.set(0, 0.72 * S, 1.08 * S);
    hlBezel.rotation.x = 0.26;
    const hlLens = makeMesh('headlight_led_bar', makeRoundedBox(0.32 * S, 0.075 * S, 0.028 * S, 0.010 * S, 1, 2.8), matHeadlight, false);
    hlLens.position.set(0, 0.72 * S, 1.116 * S);
    hlLens.rotation.x = 0.26;
    chassisPivot.add(hlBezel, hlLens);

    mountSurfaceDecal('hood_livery_decal', hoodAccentStripe, matHoodDecal, [0.21 * S, 0.42 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });
    for (const sgn of [-1, 1]) {
        const sidePlate = makeMesh(
            `side_fairing_panel_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.028 * S, 0.14 * S, 0.42 * S, 0.008 * S, 2, 2.4),
            matBody
        );
        sidePlate.position.set(sgn * 0.345 * S, 0.54 * S, 0.50 * S);
        chassisPivot.add(sidePlate);
        mountSurfaceDecal(`side_livery_decal_${sgn > 0 ? 'l' : 'r'}`, sidePlate, matSideDecal, [0.36 * S, 0.11 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S
        });
    }

    // ---- 4. Front Dual-Ski Steering & Double-Wishbone Suspension ----
    const skiPts2D = [
        [-L.skiLen * 0.44, 0.045 * S],
        [-L.skiLen * 0.36, 0.0],
        [L.skiLen * 0.30, 0.0],
        [L.skiLen * 0.46, 0.08 * S],
        [L.skiLen * 0.54, 0.20 * S],
        [L.skiLen * 0.49, 0.22 * S],
        [L.skiLen * 0.39, 0.11 * S],
        [L.skiLen * 0.26, 0.045 * S],
        [-L.skiLen * 0.38, 0.045 * S],
        [-L.skiLen * 0.46, 0.075 * S]
    ];
    const skiGeo = makeBeveledExtrude(skiPts2D, L.skiW, 0.008 * S, { axis: 'x', bevelSegments: 2 });

    const springGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.02 * S], [0.026 * S, 0.04 * S],
        [0.036 * S, 0.06 * S], [0.026 * S, 0.08 * S], [0.036 * S, 0.10 * S],
        [0.026 * S, 0.12 * S], [0.036 * S, 0.14 * S], [0.026 * S, 0.16 * S],
        [0.036 * S, 0.18 * S], [0.036 * S, 0.20 * S], [0, 0.20 * S]
    ], 12);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const skiPivot = markNamedPart(mountPivotAtLocal(`steer_f${side}_pivot`, chassisPivot, [sgn * L.skiHalfW, L.skiSpindleY, L.skiAxleZ], {
            role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] }
        }));

        const spindle = makeMesh(`ski_spindle_${side}`, makeRoundedBox(0.068 * S, 0.22 * S, 0.075 * S, 0.014 * S, 2, 2.4), matMetal);
        spindle.position.set(0, -0.05 * S, 0);
        skiPivot.add(spindle);

        const skiBlade = markNamedPart(makeMesh(`front_ski_${side}`, skiGeo, matTrim));
        skiBlade.position.set(0, -L.skiSpindleY + 0.012 * S, 0.04 * S);
        skiPivot.add(skiBlade);

        const skiSaddle = makeMesh(`ski_saddle_${side}`, makeRoundedBox(0.09 * S, 0.075 * S, 0.16 * S, 0.012 * S, 2, 2.4), matBody);
        skiSaddle.position.set(0, -L.skiSpindleY + 0.075 * S, 0);
        skiPivot.add(skiSaddle);

        const skiKeel = makeMesh(`ski_carbide_keel_${side}`, makeRoundedBox(0.026 * S, 0.022 * S, L.skiLen * 0.62, 0.004 * S, 1, 2.4), matChrome);
        skiKeel.position.set(0, -L.skiSpindleY + 0.008 * S, 0.01 * S);
        skiPivot.add(skiKeel);

        const skiLoop = makeMesh(`ski_front_loop_${side}`, makeTaperedTube([
            [0, -L.skiSpindleY + 0.19 * S, L.skiLen * 0.51],
            [0, -L.skiSpindleY + 0.28 * S, L.skiLen * 0.44],
            [0, -L.skiSpindleY + 0.19 * S, L.skiLen * 0.28],
            [0, -L.skiSpindleY + 0.06 * S, L.skiLen * 0.24]
        ], 0.015 * S, 12, 8), matBody);
        skiPivot.add(skiLoop);

        // Double-Wishbone A-Arms & Coil-Over Shock
        makeStrutBetween(`a_arm_lower_f_${side}`, [sgn * 0.18 * S, 0.30 * S, 1.06 * S], [sgn * L.skiHalfW, L.skiSpindleY - 0.09 * S, L.skiAxleZ], 0.020 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween(`a_arm_lower_r_${side}`, [sgn * 0.20 * S, 0.30 * S, 0.74 * S], [sgn * L.skiHalfW, L.skiSpindleY - 0.09 * S, L.skiAxleZ], 0.020 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween(`a_arm_upper_f_${side}`, [sgn * 0.19 * S, 0.44 * S, 1.02 * S], [sgn * L.skiHalfW, L.skiSpindleY + 0.04 * S, L.skiAxleZ], 0.017 * S, matMetal, { parent: chassisPivot });
        makeStrutBetween(`a_arm_upper_r_${side}`, [sgn * 0.21 * S, 0.44 * S, 0.78 * S], [sgn * L.skiHalfW, L.skiSpindleY + 0.04 * S, L.skiAxleZ], 0.017 * S, matMetal, { parent: chassisPivot });

        const shockTop = [sgn * 0.24 * S, 0.58 * S, 0.94 * S];
        const shockBot = [sgn * (L.skiHalfW - 0.09 * S), L.skiSpindleY - 0.06 * S, L.skiAxleZ];
        makeStrutBetween(`front_shock_rod_${side}`, shockTop, shockBot, 0.016 * S, matChrome, { parent: chassisPivot });
        const shockCoil = makeMesh(`front_shock_coil_${side}`, springGeo, matSpring);
        shockCoil.position.set(
            (shockTop[0] + shockBot[0]) * 0.5,
            (shockTop[1] + shockBot[1]) * 0.5 - 0.08 * S,
            (shockTop[2] + shockBot[2]) * 0.5
        );
        shockCoil.rotation.z = sgn * 0.44;
        chassisPivot.add(shockCoil);
    }
    skiGeo.dispose();
    springGeo.dispose();

    // ---- 5. Fuel Tank, Touring Seat & Digital Dash Console ----
    const fuelTank = makeMesh(
        'fuel_tank',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.24 * S, 0.38 * S, 0.055 * S, 2, 2.4, 0.84)),
        matTrim
    );
    fuelTank.position.set(0, L.tunnelTopY + 0.11 * S, 0.16 * S);
    const capGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.042 * S, 0.025 * S], [0.034 * S, 0.032 * S], [0, 0.032 * S]], 12);
    const fuelCap = makeMesh('fuel_cap', capGeo, matChrome);
    fuelCap.position.set(0, L.tunnelTopY + 0.23 * S, 0.18 * S);
    capGeo.dispose();
    chassisPivot.add(fuelTank, fuelCap);

    const seatBase = markNamedPart(makeMesh(
        'saddle_seat_cushion',
        bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.26 * S, 0.78 * S, 0.065 * S, 2, 2.3, 0.88)),
        matSeat
    ));
    seatBase.position.set(0, L.tunnelTopY + 0.13 * S, L.seatZ);
    const seatBackrest = makeMesh(
        'seat_lumbar_bolster',
        bakeConvexEdgeHighlight(makeRoundedBox(0.40 * S, 0.24 * S, 0.18 * S, 0.05 * S, 2, 2.3)),
        matSeat
    );
    seatBackrest.position.set(0, L.tunnelTopY + 0.28 * S, L.seatZ - 0.32 * S);
    seatBackrest.rotation.x = -0.22;
    const seatStitch = makeMesh(
        'seat_accent_trim',
        makeRoundedBox(0.452 * S, 0.042 * S, 0.72 * S, 0.012 * S, 2, 2.4),
        matBody
    );
    seatStitch.position.set(0, L.tunnelTopY + 0.09 * S, L.seatZ);
    chassisPivot.add(seatBase, seatBackrest, seatStitch);

    for (const sgn of [-1, 1]) {
        const grab = makeMesh(`passenger_grab_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube([
            [sgn * 0.21 * S, L.tunnelTopY + 0.16 * S, L.seatZ - 0.14 * S],
            [sgn * 0.28 * S, L.tunnelTopY + 0.22 * S, L.seatZ - 0.24 * S],
            [sgn * 0.21 * S, L.tunnelTopY + 0.18 * S, L.seatZ - 0.36 * S]
        ], 0.014 * S, 10, 8), matTrim);
        chassisPivot.add(grab);
    }

    const dashPod = makeMesh(
        'instrument_dash_pod',
        makeRecessedPanel(0.32 * S, 0.16 * S, 0.10 * S, 0.022 * S, 0.032 * S, 0.008 * S),
        matTrim
    );
    dashPod.position.set(0, L.consoleTopY - 0.02 * S, 0.56 * S);
    dashPod.rotation.x = -0.46;
    dashPod.rotation.y = Math.PI;
    chassisPivot.add(dashPod);
    mountSurfaceDecal('dash_screen_decal', dashPod, matDashDecal, [0.25 * S, 0.105 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.026 * S, surfaceOffset: 0.004 * S
    });

    // ---- 6. Articulated Handlebar Steering Column ----
    const steeringPivot = markNamedPart(mountPivotAtLocal('steering_pivot', chassisPivot, [0, L.consoleTopY - 0.08 * S, L.handlebarZ], {
        role: 'steering_handlebar', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));

    makeStrutBetween('steering_riser_post', [0, -0.06 * S, 0.04 * S], [0, 0.20 * S, -0.02 * S], 0.024 * S, matMetal, { parent: steeringPivot });
    const riserClamp = makeMesh('handlebar_clamp', makeRoundedBox(0.11 * S, 0.055 * S, 0.065 * S, 0.012 * S, 2, 2.4), matChrome);
    riserClamp.position.set(0, 0.21 * S, -0.02 * S);
    steeringPivot.add(riserClamp);

    const handleBar = makeMesh('handlebar_tube', makeTaperedTube([
        [0.42 * S, 0.21 * S, -0.10 * S],
        [0.24 * S, 0.23 * S, -0.03 * S],
        [0, 0.21 * S, -0.02 * S],
        [-0.24 * S, 0.23 * S, -0.03 * S],
        [-0.42 * S, 0.21 * S, -0.10 * S]
    ], 0.016 * S, 18, 8), matTrim);
    const barPad = makeMesh('handlebar_center_pad', makeRoundedBox(0.18 * S, 0.062 * S, 0.068 * S, 0.018 * S, 2, 2.4), matBody);
    barPad.position.set(0, 0.225 * S, -0.02 * S);
    steeringPivot.add(handleBar, barPad);

    const gripGeo = makeLatheProfile([
        [0, -0.075 * S], [0.024 * S, -0.075 * S], [0.024 * S, 0.075 * S], [0, 0.075 * S]
    ], 10);
    gripGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`handlebar_grip_${tag}`, gripGeo, matTrack);
        grip.position.set(sgn * 0.37 * S, 0.212 * S, -0.08 * S);
        grip.rotation.y = sgn * 0.34;
        steeringPivot.add(grip);

        const lever = makeMesh(`control_lever_${tag}`, makeRoundedBox(0.11 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.4), matMetal);
        lever.position.set(sgn * 0.30 * S, 0.205 * S, -0.02 * S);
        lever.rotation.y = sgn * 0.28;
        steeringPivot.add(lever);

        if (L.hasWindshield) {
            const handguard = makeMesh(
                `handguard_${tag}`,
                bakeConvexEdgeHighlight(makeCurvedPatch(0.15 * S, 0.10 * S, 0.018 * S, 0.32, 0.16, { segX: 8, segY: 6 })),
                matBody
            );
            handguard.position.set(sgn * 0.37 * S, 0.22 * S, 0.015 * S);
            handguard.rotation.y = sgn * 0.32;
            steeringPivot.add(handguard);
        }
    }
    gripGeo.dispose();

    // ---- 7. Optional Touring Windshield & Mirrors (hasWindshield) ----
    if (L.hasWindshield) {
        const wsGlass = markNamedPart(makeMesh(
            'arctic_windshield_glass',
            makeCurvedPatch(0.62 * S, 0.44 * S, 0.016 * S, 0.46, 0.10, { segX: 14, segY: 8 }),
            matGlass, false
        ));
        wsGlass.position.set(0, L.consoleTopY + 0.16 * S, 0.64 * S);
        wsGlass.rotation.x = -0.52;
        const wsTrim = makeMesh(
            'windshield_base_trim',
            makeCurvedPatch(0.64 * S, 0.08 * S, 0.026 * S, 0.46, 0.04, { segX: 14, segY: 4 }),
            matTrim
        );
        wsTrim.position.set(0, L.consoleTopY - 0.02 * S, 0.74 * S);
        wsTrim.rotation.x = -0.52;
        chassisPivot.add(wsGlass, wsTrim);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`mirror_stalk_${tag}`, [sgn * 0.28 * S, L.consoleTopY + 0.01 * S, 0.68 * S], [sgn * 0.44 * S, L.consoleTopY + 0.12 * S, 0.64 * S], 0.011 * S, matTrim, { parent: chassisPivot });
            const mirrorCap = makeMesh(`side_mirror_${tag}`, makeRoundedBox(0.11 * S, 0.075 * S, 0.045 * S, 0.014 * S, 2, 2.4), matTrim);
            mirrorCap.position.set(sgn * 0.46 * S, L.consoleTopY + 0.13 * S, 0.64 * S);
            chassisPivot.add(mirrorCap);
        }
    }

    // ---- 8. Hero Asymmetry: Right Exhaust Canister & Left Ice-Pick/Tow Bracket ----
    const mufflerGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.062 * S, 0.03 * S],
        [0.062 * S, 0.34 * S], [0.048 * S, 0.38 * S], [0.028 * S, 0.38 * S], [0.028 * S, 0.43 * S], [0, 0.43 * S]
    ], 12);
    mufflerGeo.rotateX(Math.PI * 0.5);
    const muffler = makeMesh('exhaust_muffler_r', mufflerGeo, matChrome);
    muffler.position.set(-0.32 * S, L.tunnelBotY + 0.06 * S, 0.14 * S);
    mufflerGeo.dispose();
    const heatShield = makeMesh('exhaust_heat_shield_r', makeRoundedBox(0.03 * S, 0.10 * S, 0.32 * S, 0.008 * S, 2, 2.4), matTrim);
    heatShield.position.set(-0.375 * S, L.tunnelBotY + 0.06 * S, 0.32 * S);
    chassisPivot.add(muffler, heatShield);

    const towBracket = makeMesh('left_recovery_bracket_l', makeRoundedBox(0.05 * S, 0.08 * S, 0.24 * S, 0.01 * S, 2, 2.4), matBrass);
    towBracket.position.set(L.tunnelW * 0.5 + 0.015 * S, L.tunnelTopY - 0.03 * S, L.trackRearZ + 0.32 * S);
    chassisPivot.add(towBracket);

    // ---- 9. Rear Taillight & Optional Expedition Cargo Rack (hasCargoRack) ----
    const tlBezel = makeMesh('taillight_bezel', makeRecessedPanel(0.26 * S, 0.085 * S, 0.06 * S, 0.016 * S, 0.024 * S, 0.006 * S), matTrim);
    tlBezel.rotation.y = Math.PI;
    tlBezel.position.set(0, L.tunnelTopY + 0.03 * S, L.trackRearZ - 0.10 * S);
    const tlLens = makeMesh('taillight_lens', makeRoundedBox(0.20 * S, 0.045 * S, 0.022 * S, 0.006 * S, 1, 2.8), matTailLight, false);
    tlLens.position.set(0, L.tunnelTopY + 0.03 * S, L.trackRearZ - 0.125 * S);
    chassisPivot.add(tlBezel, tlLens);

    const rackZ = L.trackRearZ + 0.28 * S;
    if (L.hasCargoRack) {
        const rackW = L.tunnelW * 1.02;
        const rackD = 0.56 * S;
        const rackY = L.tunnelTopY + 0.09 * S;
        const rackRail = makeMesh('rear_cargo_rack_rail', makeTaperedTube([
            [rackW * 0.48, rackY, rackZ + rackD * 0.46],
            [rackW * 0.48, rackY, rackZ - rackD * 0.46],
            [-rackW * 0.48, rackY, rackZ - rackD * 0.46],
            [-rackW * 0.48, rackY, rackZ + rackD * 0.46],
            [rackW * 0.48, rackY, rackZ + rackD * 0.46]
        ], 0.016 * S, 24, 8), matTrim);
        chassisPivot.add(rackRail);

        for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
            makeStrutBetween(
                `rack_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * rackW * 0.46, L.tunnelTopY - 0.01 * S, rackZ + sz * rackD * 0.44],
                [sx * rackW * 0.46, rackY, rackZ + sz * rackD * 0.44],
                0.015 * S, matTrim, { parent: chassisPivot }
            );
        }

        // Left: Expedition Fuel Jerrycan
        const jerrycan = markNamedPart(makeMesh(
            'expedition_jerrycan',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.28 * S, 0.28 * S, 0.022 * S, 2, 2.4)),
            matJerrycan
        ));
        jerrycan.position.set(0.15 * S, L.tunnelTopY + 0.145 * S, rackZ - 0.02 * S);
        const jerryCap = makeMesh('jerrycan_cap', makeRoundedBox(0.05 * S, 0.04 * S, 0.05 * S, 0.01 * S, 1, 2.4), matTrim);
        jerryCap.position.set(0.15 * S, L.tunnelTopY + 0.295 * S, rackZ + 0.05 * S);
        chassisPivot.add(jerrycan, jerryCap);

        // Right: Insulated Sample Crate with Brass Clasps
        const crate = markNamedPart(makeMesh(
            'insulated_sample_crate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.34 * S, 0.020 * S, 2, 2.5)),
            matCrate
        ));
        crate.position.set(-0.11 * S, L.tunnelTopY + 0.115 * S, rackZ - 0.02 * S);
        const crateLid = makeMesh(
            'sample_crate_lid',
            bakeConvexEdgeHighlight(makeRoundedBox(0.252 * S, 0.045 * S, 0.352 * S, 0.012 * S, 2, 2.5)),
            matTrim
        );
        crateLid.position.set(-0.11 * S, L.tunnelTopY + 0.23 * S, rackZ - 0.02 * S);
        const crateClasp = makeMesh('sample_crate_clasp', makeRoundedBox(0.055 * S, 0.045 * S, 0.024 * S, 0.005 * S, 1, 2.4), matBrass);
        crateClasp.position.set(-0.11 * S, L.tunnelTopY + 0.20 * S, rackZ - 0.195 * S);
        chassisPivot.add(crate, crateLid, crateClasp);

        // Rear-Left Whip Antenna & High-Vis Arctic Pennant + Beacon Mast
        makeStrutBetween('beacon_mast_r', [-rackW * 0.44, rackY - 0.01 * S, rackZ - rackD * 0.42], [-rackW * 0.44, rackY + 0.26 * S, rackZ - rackD * 0.42], 0.014 * S, matMetal, { parent: chassisPivot });
        const beaconLens = makeMesh('arctic_strobe_beacon', makeRoundedBox(0.068 * S, 0.085 * S, 0.068 * S, 0.020 * S, 2, 2.3), matBeacon, false);
        beaconLens.position.set(-rackW * 0.44, rackY + 0.29 * S, rackZ - rackD * 0.42);
        chassisPivot.add(beaconLens);

        const whipAnt = makeMesh('whip_antenna_l', makeTaperedTube([
            [rackW * 0.44, rackY - 0.01 * S, rackZ - rackD * 0.42],
            [rackW * 0.46, rackY + 0.36 * S, rackZ - rackD * 0.46],
            [rackW * 0.50, rackY + 0.72 * S, rackZ - rackD * 0.54]
        ], [0.011 * S, 0.007 * S, 0.004 * S], 10, 6), matTrim);
        const pennant = makeMesh('antenna_pennant_l', makeBeveledExtrude([
            [0, 0], [-0.18 * S, -0.045 * S], [0, -0.095 * S]
        ], 0.010 * S, 0.002 * S, { axis: 'x' }), matBody);
        pennant.position.set(rackW * 0.495, rackY + 0.70 * S, rackZ - rackD * 0.54);
        chassisPivot.add(whipAnt, pennant);
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.seatTopY, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.tunnelTopY + 0.04 * S, rackZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tow_hitch', chassisPivot, [0, L.tunnelTopY - 0.04 * S, L.trackRearZ - 0.18 * S], [0, Math.PI, 0], { accepts: ['prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_snowmobile_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_front_skis',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, 0.14 * S, L.skiAxleZ + 0.04 * S],
        halfExtents: [L.skiHalfW + L.skiW * 0.5, 0.14 * S, L.skiLen * 0.52],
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
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rTrackWheel.toFixed(4)),
            wheelbase: Number((L.skiAxleZ - L.trackRearZ).toFixed(4))
        }
    });
}