// Asset: tracked_snow_scooter | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Articulated Twin Skis + Caterpillar Track

export const meta = {
    id: 'tracked_snow_scooter',
    name: 'Tracked Snow Scooter',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_cargo'],
    sceneTags: ['vehicle', 'snowmobile', 'tracked', 'scooter', 'arctic', 'winter', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arctic_rescue', options: ['arctic_rescue', 'alpine_cobalt', 'polar_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 2.86, min: 2.60, max: 3.18, step: 0.14 },
        hasCargoRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arctic Rescue', values: { colorway: 'arctic_rescue', accentColor: '', chassisLength: 2.86, hasCargoRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sport Trail', values: { colorway: 'alpine_cobalt', accentColor: '', chassisLength: 2.60, hasCargoRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Expedition Open', values: { colorway: 'arctic_rescue', accentColor: '', chassisLength: 3.16, hasCargoRack: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Polar Night', values: { colorway: 'polar_stealth', accentColor: '#00E5FF', chassisLength: 3.00, hasCargoRack: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Alpine Utility', values: { colorway: 'alpine_cobalt', accentColor: '#FF9E2C', chassisLength: 2.74, hasCargoRack: false, openAmount: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arctic_supply_sled', 'polar_weather_station', 'vinyl_arctic_explorer', 'tracked_snow_cat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        buildTrackAssembly, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arctic_rescue', 'alpine_cobalt', 'polar_stealth'], 'arctic_rescue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 2.60, 3.18, 2.86);
    const hasCargoRack = options.hasCargoRack !== undefined ? Boolean(options.hasCargoRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasCargoRack, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        arctic_rescue: { body: '#E85D2A', secondary: '#EEF5FB', trim: '#232830', accent: '#FFB703', alloy: '#C4CFD9', light: '#FFE8A3', unitCode: 'SAR-07' },
        alpine_cobalt: { body: '#2B6CB0', secondary: '#E2EBF3', trim: '#1F242C', accent: '#FF9E2C', alloy: '#CCD6E0', light: '#B8F2FF', unitCode: 'ALP-14' },
        polar_stealth: { body: '#303844', secondary: '#525E6E', trim: '#171B21', accent: '#00E5FF', alloy: '#9AA6B5', light: '#00E5FF', unitCode: 'ICE-09' }
    };
    const pal = PALETTES[colorway] || PALETTES.arctic_rescue;
    const lightHex = resolveHex(accentColor, pal.light);
    const accentHex = resolveHex(accentColor, pal.accent);

    const lenRatio = chassisLength / 2.86;
    const L = strictLayout({
        S,
        totalLen: chassisLength * S,
        bodyW: 0.78 * S,
        tunnelW: 0.50 * S,
        tunnelH: 0.14 * S,
        rBogie: 0.175 * S,
        beltW: 0.44 * S,
        beltThick: 0.040 * S,
        trackCenterY: 0.215 * S,
        trackFrontZ: -0.02 * S,
        trackRearZ: -1.16 * lenRatio * S,
        tunnelTopY: 0.47 * S,
        footwellY: 0.27 * S,
        frontSkiZ: 0.88 * lenRatio * S,
        skiStanceX: 0.56 * S,
        skiPivotY: 0.085 * S,
        cowlRearZ: 0.20 * S,
        noseTipZ: 1.30 * lenRatio * S,
        cowlTopY: 0.90 * S,
        seatZ: -0.32 * S,
        seatTopY: 0.83 * S,
        steerPivotY: 0.86 * S,
        steerPivotZ: 0.34 * S,
        cargoZ: -0.96 * lenRatio * S,
        cargoBoxW: 0.48 * S,
        cargoBoxH: 0.24 * S,
        cargoBoxD: 0.40 * S,
        cargoLidHingeY: 0.72 * S,
        cargoLidHingeZ: (-0.96 * lenRatio - 0.19) * S
    });

    const matBody = makeMat('mat_scooter_body', 'primary_surface', { color: pal.body, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.78 });
    const matSecondary = makeMat('mat_scooter_secondary', 'primary_surface', { color: pal.secondary, roughness: 0.30, metalness: 0.10, hdrClearcoat: 0.55 });
    const matTrim = makeMat('mat_scooter_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.05, microKind: 'carbon_weave' });
    const matRubber = makeMat('mat_scooter_rubber', 'secondary_trim', { color: '#1B1F26', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matWheelRubber = makeMat('mat_scooter_wheel_rubber', 'secondary_trim', { color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matSeat = makeMat('mat_scooter_seat', 'cloth_accent', { color: '#242932', roughness: 0.74, metalness: 0.02, microKind: 'leather' });
    const matGrip = makeMat('mat_scooter_grip', 'secondary_trim', { color: '#20242B', roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip' });
    const matAlloy = makeMat('mat_scooter_alloy', 'metal_hardware', { color: pal.alloy, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matWheelAlloy = makeMat('mat_scooter_wheel_alloy', 'metal_hardware', { color: pal.alloy, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matDarkMetal = makeMat('mat_scooter_dark_metal', 'metal_hardware', { color: '#39414C', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matAccentMetal = makeMat('mat_scooter_accent_metal', 'metal_hardware', { color: accentHex, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matGlass = makeMat('mat_scooter_glass', 'glass_clear', { color: '#78BFE0', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_scooter_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_scooter_tail', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const dashDecalMat = makeCanvasDecal('mat_scooter_dash_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0B131D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3A52';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(140, 148, 78, Math.PI * 0.85, Math.PI * 2.05);
        ctx.stroke();
        ctx.fillStyle = '#E8F6FF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('64', 140, 162, 120);
        ctx.fillStyle = '#88B6D8';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('KM/H', 140, 194, 110);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#38BDF8';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('TEMP  -14C', 258, 72, 220);
        ctx.fillStyle = '#34D399';
        ctx.fillText('TRACK  LOCK', 258, 114, 220);
        ctx.fillStyle = '#FBBF24';
        ctx.fillText('FUEL', 258, 160, 100);
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = i < 5 ? '#FBBF24' : '#334155';
            ctx.fillRect(334 + i * 24, 140, 18, 22);
        }
        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText(pal.unitCode, 258, 206, 200);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
        emissive: '#38BDF8', emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.22, nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.95
    });

    const hoodDecalMat = makeCanvasDecal('mat_scooter_hood_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(w * 0.16, h * 0.12);
        ctx.lineTo(w * 0.84, h * 0.12);
        ctx.lineTo(w * 0.72, h * 0.88);
        ctx.lineTo(w * 0.28, h * 0.88);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.trim;
        ctx.fillRect(w * 0.24, h * 0.22, w * 0.52, h * 0.16);
        ctx.fillStyle = accentHex;
        ctx.fillRect(w * 0.28, h * 0.44, w * 0.44, h * 0.08);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 56px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(pal.unitCode, w * 0.5, h * 0.34, w * 0.46);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('ARCTIC', w * 0.5, h * 0.68, w * 0.44);
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.06 });

    const chevronDecalMat = makeCanvasDecal('mat_scooter_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#FFB703';
        for (let i = -2; i < 8; i++) {
            const x0 = i * 84;
            ctx.beginPath();
            ctx.moveTo(x0, h);
            ctx.lineTo(x0 + 42, h);
            ctx.lineTo(x0 + 96, 0);
            ctx.lineTo(x0 + 54, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arctic_rescue;
        const lx = rHex(applied.accentColor, p.light);
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_scooter_body) matByName.mat_scooter_body.color.set(p.body);
        if (matByName.mat_scooter_secondary) matByName.mat_scooter_secondary.color.set(p.secondary);
        if (matByName.mat_scooter_alloy) matByName.mat_scooter_alloy.color.set(p.alloy);
        if (matByName.mat_scooter_wheel_alloy) matByName.mat_scooter_wheel_alloy.color.set(p.alloy);
        if (matByName.mat_scooter_accent_metal) matByName.mat_scooter_accent_metal.color.set(ax);
        if (matByName.mat_scooter_light) {
            matByName.mat_scooter_light.color.set(lx);
            setDayEmissive(matByName.mat_scooter_light, lx, 0.32);
            setNightEmissive(matByName.mat_scooter_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // 1. Rear Track Tunnel, Footwells & Running Boards
    const tunnelLen = (L.trackFrontZ - L.trackRearZ) + 0.34 * S;
    const tunnelZ = (L.trackFrontZ + L.trackRearZ) * 0.5 - 0.04 * S;
    const tunnelMain = makeMesh('tunnel_main', bakeConvexEdgeHighlight(makeRoundedBox(L.tunnelW, L.tunnelH, tunnelLen, 0.022 * S, 2, 2.5)), matAlloy);
    tunnelMain.position.set(0, L.tunnelTopY - L.tunnelH * 0.5, tunnelZ);
    const tunnelDeck = makeMesh('tunnel_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.tunnelW * 0.88, 0.028 * S, tunnelLen * 0.94, 0.008 * S, 2, 2.5)), matTrim);
    tunnelDeck.position.set(0, L.tunnelTopY + 0.010 * S, tunnelZ);
    chassisPivot.add(tunnelMain, tunnelDeck);

    const runningLen = 1.06 * lenRatio * S;
    const runningZ = -0.26 * lenRatio * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fw = makeMesh(`footwell_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.042 * S, runningLen, 0.012 * S, 2, 2.5)), matAlloy);
        fw.position.set(sgn * (L.tunnelW * 0.5 + 0.075 * S), L.footwellY, runningZ);
        const gripBoard = makeMesh(`running_board_${tag}`, makeRecessedPanel(0.15 * S, 0.024 * S, runningLen * 0.86, 0.018 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }), matTrim);
        gripBoard.position.set(sgn * (L.tunnelW * 0.5 + 0.075 * S), L.footwellY + 0.022 * S, runningZ);
        const toeHold = makeMesh(`toe_hold_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.095 * S, 0.14 * S, 0.016 * S, 2, 2.4)), matTrim);
        toeHold.position.set(sgn * (L.tunnelW * 0.5 + 0.068 * S), L.footwellY + 0.062 * S, runningZ + runningLen * 0.44);
        chassisPivot.add(fw, gripBoard, toeHold);
    }

    // 2. Sculpted Aerodynamic Nose Cowl, Belly Pan & Front Bumper
    const makeCowlCrossSection = (hw, topY, botY, crown) => [
        [-hw * 0.72, botY], [hw * 0.72, botY], [hw, botY + (topY - botY) * 0.34],
        [hw * 0.88, topY - crown * 0.35], [hw * 0.42, topY], [-hw * 0.42, topY],
        [-hw * 0.88, topY - crown * 0.35], [-hw, botY + (topY - botY) * 0.34]
    ];
    const nosePath = [
        [0, 0, L.cowlRearZ - 0.14 * S],
        [0, 0, L.cowlRearZ + 0.22 * S],
        [0, 0, L.cowlRearZ + 0.62 * S],
        [0, 0, L.noseTipZ - 0.16 * S],
        [0, 0, L.noseTipZ]
    ];
    const noseStations = [
        { t: 0.0, profile: makeCowlCrossSection(0.38 * S, 0.86 * S, 0.26 * S, 0.12 * S) },
        { t: 0.26, profile: makeCowlCrossSection(0.41 * S, 0.90 * S, 0.24 * S, 0.14 * S) },
        { t: 0.58, profile: makeCowlCrossSection(0.36 * S, 0.76 * S, 0.25 * S, 0.12 * S) },
        { t: 0.86, profile: makeCowlCrossSection(0.24 * S, 0.58 * S, 0.30 * S, 0.08 * S) },
        { t: 1.0, profile: makeCowlCrossSection(0.14 * S, 0.48 * S, 0.34 * S, 0.04 * S) }
    ];
    const noseGeo = makeLoftSurface(nosePath, noseStations, { tubularSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const noseHood = markNamedPart(makeMesh('nose_hood', noseGeo, matBody));
    noseGeo.dispose();
    chassisPivot.add(noseHood);

    const bellyPan = makeMesh('belly_pan', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.14 * S, 0.94 * lenRatio * S, 0.032 * S, 2, 2.5)), matTrim);
    bellyPan.position.set(0, 0.27 * S, L.cowlRearZ + 0.44 * lenRatio * S);
    const hoodIntake = makeMesh('hood_intake', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.068 * S, 0.62 * lenRatio * S, 0.018 * S, 2, 2.5, 0.84)), matSecondary);
    hoodIntake.rotation.x = 0.34;
    hoodIntake.position.set(0, 0.75 * S, L.cowlRearZ + 0.54 * lenRatio * S);
    const skidPlate = makeMesh('skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.032 * S, 0.42 * S, 0.008 * S, 2, 2.6)), matAlloy);
    skidPlate.rotation.x = -0.42;
    skidPlate.position.set(0, 0.26 * S, L.noseTipZ - 0.18 * S);
    chassisPivot.add(bellyPan, hoodIntake, skidPlate);

    mountSurfaceDecal('hood_livery_decal', hoodIntake, hoodDecalMat, [0.24 * S, 0.32 * S], { face: '+y', surfaceOffset: 0.005, conformToSurface: 'auto', parent: chassisPivot });

    const bumperPts = [
        [-0.36 * S, 0.36 * S, L.noseTipZ - 0.22 * S],
        [-0.32 * S, 0.39 * S, L.noseTipZ + 0.06 * S],
        [0, 0.42 * S, L.noseTipZ + 0.12 * S],
        [0.32 * S, 0.39 * S, L.noseTipZ + 0.06 * S],
        [0.36 * S, 0.36 * S, L.noseTipZ - 0.22 * S]
    ];
    const frontBumper = makeMesh('front_bumper', makeTaperedTube(bumperPts, 0.024 * S, 16, 10), matDarkMetal);
    chassisPivot.add(frontBumper);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bumper_mount_${tag}`, [sgn * 0.24 * S, 0.35 * S, L.noseTipZ - 0.20 * S], [sgn * 0.28 * S, 0.38 * S, L.noseTipZ + 0.04 * S], 0.016 * S, matDarkMetal, { parent: chassisPivot });
        const sideVent = makeMesh(`side_vent_${tag}`, makeRecessedPanel(0.055 * S, 0.16 * S, 0.34 * S, 0.018 * S, 0.028 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideVent.position.set(sgn * 0.38 * S, 0.56 * S, L.cowlRearZ + 0.40 * lenRatio * S);
        const kneePad = makeMesh(`knee_pad_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.20 * S, 0.32 * S, 0.016 * S, 2, 2.4)), matSeat);
        kneePad.position.set(sgn * 0.27 * S, 0.62 * S, L.cowlRearZ - 0.12 * S);
        chassisPivot.add(sideVent, kneePad);
    }

    // 3. Headlights, DRLs, Windscreen & Dashboard
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlX = sgn * 0.19 * S;
        const hlY = 0.60 * S;
        const hlZ = L.noseTipZ - 0.17 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.18 * S, 0.095 * S, 0.065 * S, 0.016 * S, 0.028 * S, 0.006 * S), matTrim);
        hlBezel.rotation.set(0.24, sgn * 0.28, 0);
        hlBezel.position.set(hlX, hlY, hlZ);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.135 * S, 0.055 * S, 0.022 * S, 0.008 * S, 1, 2.6), matLight, false);
        hlLens.rotation.set(0.24, sgn * 0.28, 0);
        hlLens.position.set(hlX + sgn * 0.008 * S, hlY + 0.004 * S, hlZ + 0.024 * S);
        const drl = makeMesh(`drl_strip_${tag}`, makeRoundedBox(0.15 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5), matLight, false);
        drl.rotation.set(0.24, sgn * 0.28, -sgn * 0.14);
        drl.position.set(hlX + sgn * 0.006 * S, hlY + 0.052 * S, hlZ + 0.018 * S);
        chassisPivot.add(hlBezel, hlLens, drl);
    }

    const dashCowl = makeMesh('dash_cowl', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.16 * S, 0.18 * S, 0.022 * S, 2, 2.5)), matTrim);
    dashCowl.rotation.x = -0.36;
    dashCowl.position.set(0, L.cowlTopY + 0.02 * S, L.cowlRearZ + 0.24 * S);
    const dashBezel = makeMesh('dash_screen_host', makeRoundedBox(0.26 * S, 0.125 * S, 0.032 * S, 0.008 * S, 1, 2.5), matDarkMetal);
    dashBezel.rotation.x = -0.44;
    dashBezel.position.set(0, L.cowlTopY + 0.04 * S, L.cowlRearZ + 0.16 * S);
    chassisPivot.add(dashCowl, dashBezel);
    mountSurfaceDecal('dash_screen_decal', dashBezel, dashDecalMat, [0.23 * S, 0.105 * S], { face: '-z', surfaceOffset: 0.0045, parent: chassisPivot });

    const screenGeo = makeCurvedPatch(0.54 * S, 0.36 * S, 0.014 * S, 0.38, 0.16, { segX: 10, segY: 8, oval: 0.45 });
    const windscreen = makeMesh('windscreen_glass', screenGeo, matGlass, false);
    windscreen.rotation.x = -0.58;
    windscreen.position.set(0, L.cowlTopY + 0.19 * S, L.cowlRearZ + 0.34 * S);
    screenGeo.dispose();
    const screenTrim = makeMesh('windscreen_trim', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.045 * S, 0.075 * S, 0.012 * S, 2, 2.4)), matTrim);
    screenTrim.rotation.x = -0.42;
    screenTrim.position.set(0, L.cowlTopY + 0.03 * S, L.cowlRearZ + 0.42 * S);
    chassisPivot.add(windscreen, screenTrim);

    // 4. Fuel Tank & Sculpted Straddle Seat
    const fuelTank = makeMesh('fuel_tank', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.24 * S, 0.44 * S, 0.058 * S, 2, 2.4, 0.88)), matSecondary);
    fuelTank.position.set(0, 0.68 * S, L.cowlRearZ - 0.10 * S);
    const fuelCapGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.046 * S, 0.022 * S], [0.038 * S, 0.032 * S], [0, 0.032 * S]], 12);
    const fuelCap = makeMesh('fuel_cap', fuelCapGeo, matAlloy);
    fuelCap.position.set(0, 0.80 * S, L.cowlRearZ + 0.02 * S);
    fuelCapGeo.dispose();

    const seatBase = makeMesh('seat_base', bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.14 * S, 0.72 * S, 0.034 * S, 2, 2.4)), matBody);
    seatBase.position.set(0, L.tunnelTopY + 0.07 * S, L.seatZ - 0.04 * S);
    const seatCushion = makeMesh('seat_cushion', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.18 * S, 0.68 * S, 0.056 * S, 2, 2.3, 0.86)), matSeat);
    seatCushion.position.set(0, L.seatTopY - 0.08 * S, L.seatZ - 0.02 * S);
    const seatTail = makeMesh('seat_tail', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.12 * S, 0.22 * S, 0.036 * S, 2, 2.4)), matSeat);
    seatTail.rotation.x = 0.22;
    seatTail.position.set(0, L.seatTopY - 0.02 * S, L.seatZ - 0.34 * S);
    chassisPivot.add(fuelTank, fuelCap, seatBase, seatCushion, seatTail);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grabPts = [
            [sgn * 0.21 * S, L.tunnelTopY + 0.14 * S, L.seatZ - 0.12 * S],
            [sgn * 0.28 * S, L.tunnelTopY + 0.17 * S, L.seatZ - 0.24 * S],
            [sgn * 0.22 * S, L.tunnelTopY + 0.14 * S, L.seatZ - 0.38 * S]
        ];
        chassisPivot.add(makeMesh(`grab_handle_${tag}`, makeTaperedTube(grabPts, 0.014 * S, 10, 8), matDarkMetal));
    }

    // 5. Articulated Handlebar & Steering Column
    const handlebarPivot = markNamedPart(mountPivotAtLocal('handlebar_pivot', chassisPivot, [0, L.steerPivotY, L.steerPivotZ], {
        role: 'steering_bar', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const barHost = makeOffsetGroup(handlebarPivot, 'handlebar_offset', { rot: [-0.26, 0, 0] });
    const steerCol = makeMesh('steer_column', makeTaperedTube([[0, -0.34 * S, 0], [0, 0.14 * S, 0]], 0.024 * S, 6, 10), matDarkMetal);
    const barRiser = makeMesh('bar_riser', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.08 * S, 0.065 * S, 0.012 * S, 2, 2.5)), matAlloy);
    barRiser.position.set(0, 0.16 * S, 0);
    const barPts = [
        [-0.39 * S, 0.20 * S, -0.07 * S],
        [-0.22 * S, 0.22 * S, -0.01 * S],
        [0, 0.19 * S, 0.0],
        [0.22 * S, 0.22 * S, -0.01 * S],
        [0.39 * S, 0.20 * S, -0.07 * S]
    ];
    const barTube = makeMesh('handlebar_tube', makeTaperedTube(barPts, 0.015 * S, 14, 10), matDarkMetal);
    const barPad = makeMesh('bar_pad', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.052 * S, 0.056 * S, 0.018 * S, 2, 2.4)), matAccentMetal);
    barPad.position.set(0, 0.21 * S, 0);
    barHost.add(steerCol, barRiser, barTube, barPad);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`grip_${tag}`, makeTaperedTube([[sgn * 0.26 * S, 0.215 * S, -0.025 * S], [sgn * 0.40 * S, 0.20 * S, -0.075 * S]], 0.021 * S, 6, 10), matGrip);
        const guard = makeMesh(`handguard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.085 * S, 0.028 * S, 0.012 * S, 2, 2.4)), matBody);
        guard.rotation.y = -sgn * 0.34;
        guard.position.set(sgn * 0.34 * S, 0.215 * S, 0.01 * S);
        barHost.add(grip, guard);
    }
    const brakeLever = makeMesh('brake_lever', makeRoundedBox(0.11 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.5), matAlloy);
    brakeLever.rotation.y = -0.35;
    brakeLever.position.set(0.30 * S, 0.195 * S, 0.005 * S);
    const throttleLever = makeMesh('throttle_lever', makeRoundedBox(0.065 * S, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.5), matTrim);
    throttleLever.rotation.y = 0.42;
    throttleLever.position.set(-0.29 * S, 0.192 * S, -0.065 * S);
    barHost.add(brakeLever, throttleLever);

    // 6. Articulated Twin Front Skis & Double-Wishbone Suspension
    const skiProfile2D = [
        [-0.46 * S, 0.016 * S], [0.34 * S, 0.016 * S], [0.54 * S, 0.075 * S], [0.64 * S, 0.185 * S],
        [0.60 * S, 0.210 * S], [0.49 * S, 0.105 * S], [0.32 * S, 0.050 * S], [-0.44 * S, 0.050 * S],
        [-0.50 * S, 0.076 * S], [-0.52 * S, 0.052 * S]
    ];
    const skiBladeGeo = makeBeveledExtrude(skiProfile2D, 0.175 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 });
    const coilGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.036 * S, 0.022 * S], [0.026 * S, 0.034 * S],
        [0.036 * S, 0.054 * S], [0.026 * S, 0.066 * S], [0.036 * S, 0.088 * S],
        [0.026 * S, 0.100 * S], [0.036 * S, 0.122 * S], [0.032 * S, 0.145 * S], [0, 0.145 * S]
    ], 12);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const steerPivot = markNamedPart(mountPivotAtLocal(`steer_f${side}_pivot`, chassisPivot, [sgn * L.skiStanceX, L.skiPivotY, L.frontSkiZ], {
            role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] }
        }));

        const skiBlade = makeMesh(`ski_blade_${side}`, skiBladeGeo, matTrim);
        skiBlade.position.set(0, -L.skiPivotY, 0);
        const skiKeel = makeMesh(`ski_keel_${side}`, makeRoundedBox(0.024 * S, 0.018 * S, 0.72 * S, 0.004 * S, 1, 2.5), matAlloy);
        skiKeel.position.set(0, -L.skiPivotY + 0.009 * S, -0.04 * S);
        const skiLoopPts = [
            [0, -L.skiPivotY + 0.05 * S, 0.34 * S],
            [0, -L.skiPivotY + 0.15 * S, 0.42 * S],
            [0, -L.skiPivotY + 0.21 * S, 0.56 * S],
            [0, -L.skiPivotY + 0.17 * S, 0.61 * S]
        ];
        const skiLoop = makeMesh(`ski_loop_${side}`, makeTaperedTube(skiLoopPts, 0.014 * S, 10, 8), matAccentMetal);
        const skiSaddle = makeMesh(`ski_saddle_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.085 * S, 0.15 * S, 0.012 * S, 2, 2.5)), matAlloy);
        skiSaddle.position.set(0, -0.01 * S, 0);
        const spindle = makeMesh(`spindle_${side}`, makeTaperedTube([[0, 0.01 * S, 0], [-sgn * 0.05 * S, 0.26 * S, -0.03 * S]], [0.022 * S, 0.018 * S], 6, 10), matAlloy);
        steerPivot.add(skiBlade, skiKeel, skiLoop, skiSaddle, spindle);

        // Double-Wishbone A-Arms, Tie Rod & Coilover Shock
        const spindleTop = [sgn * (L.skiStanceX - 0.05 * S), L.skiPivotY + 0.24 * S, L.frontSkiZ - 0.03 * S];
        const spindleBot = [sgn * (L.skiStanceX - 0.02 * S), L.skiPivotY + 0.08 * S, L.frontSkiZ];
        makeStrutBetween(`a_arm_up_${side}`, [sgn * 0.22 * S, 0.38 * S, L.frontSkiZ - 0.10 * S], spindleTop, 0.014 * S, matDarkMetal, { parent: chassisPivot });
        makeStrutBetween(`a_arm_lo_${side}`, [sgn * 0.20 * S, 0.24 * S, L.frontSkiZ - 0.08 * S], spindleBot, 0.017 * S, matDarkMetal, { parent: chassisPivot });
        makeStrutBetween(`tie_rod_${side}`, [sgn * 0.14 * S, 0.34 * S, L.frontSkiZ - 0.18 * S], [sgn * (L.skiStanceX - 0.05 * S), L.skiPivotY + 0.21 * S, L.frontSkiZ - 0.06 * S], 0.010 * S, matAlloy, { parent: chassisPivot });
        makeStrutBetween(`shock_body_${side}`, [sgn * 0.23 * S, 0.56 * S, L.frontSkiZ - 0.02 * S], [sgn * (L.skiStanceX - 0.08 * S), L.skiPivotY + 0.14 * S, L.frontSkiZ - 0.02 * S], 0.015 * S, matAlloy, { parent: chassisPivot });

        const shockCoil = makeMesh(`shock_coil_${side}`, coilGeo, matAccentMetal);
        shockCoil.position.set(sgn * 0.36 * S, 0.37 * S, L.frontSkiZ - 0.02 * S);
        shockCoil.rotation.z = sgn * 0.58;
        const shockRes = makeMesh(`shock_res_${side}`, makeRoundedBox(0.038 * S, 0.11 * S, 0.038 * S, 0.012 * S, 1, 2.5), matDarkMetal);
        shockRes.position.set(sgn * 0.26 * S, 0.50 * S, L.frontSkiZ + 0.03 * S);
        shockRes.rotation.z = sgn * 0.42;
        chassisPivot.add(shockCoil, shockRes);

        addCollider({
            name: `col_ski_${side}`, type: 'box', parentNode: steerPivot,
            center: [0, -L.skiPivotY + 0.06 * S, 0.05 * S],
            halfExtents: [0.10 * S, 0.07 * S, 0.56 * S],
            layer: 'vehicle'
        });
    }
    skiBladeGeo.dispose();
    coilGeo.dispose();

    // 7. Rear Caterpillar Track Assembly, Drive Sprockets & Bogie Suspension
    buildTrackAssembly(
        'snow_track', chassisPivot,
        L.trackFrontZ, L.trackRearZ, L.trackCenterY,
        L.rBogie, L.beltW, L.beltThick, 12,
        matRubber, matTrim
    );

    const sprocketGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rBogie * 0.88, -0.14 * S], [L.rBogie * 0.96, -0.09 * S],
        [L.rBogie * 0.96, 0.09 * S], [L.rBogie * 0.88, 0.14 * S], [0, 0.14 * S]
    ], 14);
    sprocketGeo.rotateZ(Math.PI * 0.5);

    const wheelDrivePivot = markNamedPart(mountPivotAtLocal('wheel_rl_pivot', chassisPivot, [0, L.trackCenterY, L.trackFrontZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    wheelDrivePivot.add(makeMesh('drive_sprocket', sprocketGeo, matWheelAlloy));

    const wheelIdlerPivot = markNamedPart(mountPivotAtLocal('wheel_rr_pivot', chassisPivot, [0, L.trackCenterY, L.trackRearZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const idlerGeo = makeLatheProfile([
        [0, -0.036 * S], [L.rBogie * 0.94, -0.036 * S], [L.rBogie * 0.98, 0],
        [L.rBogie * 0.94, 0.036 * S], [0, 0.036 * S]
    ], 14);
    idlerGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const idler = makeMesh(`idler_wheel_${sgn > 0 ? 'l' : 'r'}`, idlerGeo, matWheelRubber);
        idler.position.set(sgn * 0.15 * S, 0, 0);
        wheelIdlerPivot.add(idler);
    }
    makeStrutBetween('idler_axle', [-0.19 * S, 0, 0], [0.19 * S, 0, 0], 0.022 * S, matWheelAlloy, { parent: wheelIdlerPivot });

    const bogieGeo = makeLatheProfile([
        [0, -0.026 * S], [0.088 * S, -0.026 * S], [0.092 * S, 0],
        [0.088 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    bogieGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`track_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.055 * S, (L.trackFrontZ - L.trackRearZ) * 0.92, 0.008 * S, 1, 2.5)), matAlloy);
        rail.position.set(sgn * 0.15 * S, L.trackCenterY - 0.065 * S, (L.trackFrontZ + L.trackRearZ) * 0.5);
        chassisPivot.add(rail);
        for (const [idx, frac] of [0.30, 0.66].entries()) {
            const bz = L.trackRearZ + (L.trackFrontZ - L.trackRearZ) * frac;
            const bogie = makeMesh(`bogie_${tag}_${idx}`, bogieGeo, matWheelRubber);
            bogie.position.set(sgn * 0.16 * S, L.trackCenterY - 0.068 * S, bz);
            chassisPivot.add(bogie);
        }
    }
    makeStrutBetween('track_shock_fwd', [0, L.tunnelTopY - 0.06 * S, L.trackFrontZ - 0.24 * S], [0, L.trackCenterY - 0.05 * S, L.trackFrontZ - 0.56 * S], 0.022 * S, matAccentMetal, { parent: chassisPivot });
    makeStrutBetween('track_shock_rear', [0, L.tunnelTopY - 0.06 * S, L.trackRearZ + 0.22 * S], [0, L.trackCenterY - 0.05 * S, L.trackRearZ + 0.54 * S], 0.020 * S, matDarkMetal, { parent: chassisPivot });
    sprocketGeo.dispose();
    idlerGeo.dispose();
    bogieGeo.dispose();

    // 8. Rear Taillight, Snow Flap, Tow Hitch & Hero Asymmetry (Right Exhaust + Left Whip Antenna)
    const rearEndZ = tunnelZ - tunnelLen * 0.5;
    const tlBezel = makeMesh('taillight_bezel', makeRecessedPanel(0.32 * S, 0.085 * S, 0.055 * S, 0.015 * S, 0.024 * S, 0.005 * S), matTrim);
    tlBezel.rotation.y = Math.PI;
    tlBezel.position.set(0, L.tunnelTopY + 0.045 * S, rearEndZ + 0.01 * S);
    const tlLens = makeMesh('taillight_lens', makeRoundedBox(0.26 * S, 0.042 * S, 0.018 * S, 0.006 * S, 1, 2.6), matTailLight, false);
    tlLens.position.set(0, L.tunnelTopY + 0.045 * S, rearEndZ - 0.015 * S);
    const snowFlap = makeMesh('snow_flap', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matRubber);
    snowFlap.rotation.x = 0.28;
    snowFlap.position.set(0, L.tunnelTopY - 0.20 * S, rearEndZ - 0.05 * S);
    const towHitch = makeMesh('tow_hitch', bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.055 * S, 0.095 * S, 0.012 * S, 1, 2.5)), matDarkMetal);
    towHitch.position.set(0, L.tunnelTopY - 0.04 * S, rearEndZ - 0.055 * S);
    chassisPivot.add(tlBezel, tlLens, snowFlap, towHitch);
    mountSurfaceDecal('snow_flap_decal', snowFlap, chevronDecalMat, [0.38 * S, 0.16 * S], { face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.04 * S], parent: chassisPivot });

    // Right-Side External Exhaust Muffler (Asymmetric Hero Detail)
    const exhaustCanGeo = makeLatheProfile([[0, 0], [0.056 * S, 0.02 * S], [0.062 * S, 0.32 * S], [0.048 * S, 0.36 * S], [0, 0.36 * S]], 12);
    exhaustCanGeo.rotateX(Math.PI * 0.5);
    const exhaustCan = makeMesh('exhaust_can', exhaustCanGeo, matDarkMetal);
    exhaustCan.position.set(-0.31 * S, L.footwellY + 0.14 * S, -0.44 * S);
    const exhaustShield = makeMesh('exhaust_shield', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.095 * S, 0.28 * S, 0.006 * S, 1, 2.5)), matAlloy);
    exhaustShield.position.set(-0.375 * S, L.footwellY + 0.145 * S, -0.28 * S);
    const exhaustTipGeo = makeLatheProfile([[0.024 * S, 0], [0.030 * S, 0.01 * S], [0.030 * S, 0.09 * S], [0.020 * S, 0.09 * S]], 10);
    exhaustTipGeo.rotateX(Math.PI * 0.5);
    const exhaustTip = makeMesh('exhaust_tip', exhaustTipGeo, matAlloy);
    exhaustTip.position.set(-0.31 * S, L.footwellY + 0.14 * S, -0.52 * S);
    chassisPivot.add(exhaustCan, exhaustShield, exhaustTip);
    exhaustCanGeo.dispose();
    exhaustTipGeo.dispose();

    // Left-Side Expedition Whip Antenna (Asymmetric Hero Detail)
    const antennaPts = [
        [0.23 * S, L.tunnelTopY + 0.01 * S, rearEndZ + 0.09 * S],
        [0.24 * S, L.tunnelTopY + 0.38 * S, rearEndZ + 0.05 * S],
        [0.26 * S, L.tunnelTopY + 0.72 * S, rearEndZ - 0.04 * S]
    ];
    const whipAntenna = makeMesh('whip_antenna', makeTaperedTube(antennaPts, [0.012 * S, 0.005 * S], 10, 8), matDarkMetal);
    const antennaBeacon = makeMesh('antenna_beacon', makeRoundedBox(0.032 * S, 0.048 * S, 0.032 * S, 0.010 * S, 1, 2.5), matLight, false);
    antennaBeacon.position.set(0.26 * S, L.tunnelTopY + 0.74 * S, rearEndZ - 0.04 * S);
    chassisPivot.add(whipAntenna, antennaBeacon);

    // 9. Optional Expedition Cargo Rack, Hinged Cargo Box & Side Snow Shovel
    if (hasCargoRack) {
        const rackPts = [
            [-0.25 * S, L.tunnelTopY + 0.01 * S, L.cargoZ + 0.22 * S],
            [-0.25 * S, L.tunnelTopY + 0.14 * S, L.cargoZ + 0.20 * S],
            [-0.25 * S, L.tunnelTopY + 0.14 * S, L.cargoZ - 0.22 * S],
            [0.25 * S, L.tunnelTopY + 0.14 * S, L.cargoZ - 0.22 * S],
            [0.25 * S, L.tunnelTopY + 0.14 * S, L.cargoZ + 0.20 * S],
            [0.25 * S, L.tunnelTopY + 0.01 * S, L.cargoZ + 0.22 * S]
        ];
        chassisPivot.add(makeMesh('cargo_rack_rail', makeTaperedTube(rackPts, 0.014 * S, 16, 8), matDarkMetal));

        const cargoBox = makeMesh('cargo_box_base', makeRecessedPanel(L.cargoBoxW, L.cargoBoxH, L.cargoBoxD, 0.035 * S, 0.17 * S, 0.012 * S, { upAxis: '+y' }), matTrim);
        cargoBox.position.set(0, L.tunnelTopY + L.cargoBoxH * 0.5 + 0.01 * S, L.cargoZ);
        const cargoMedkit = makeMesh('cargo_medkit', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.10 * S, 0.20 * S, 0.016 * S, 2, 2.5)), matBody);
        cargoMedkit.position.set(0, L.tunnelTopY + 0.12 * S, L.cargoZ);
        const cargoStrap = makeMesh('cargo_strap', makeRoundedBox(0.06 * S, 0.11 * S, 0.22 * S, 0.006 * S, 1, 2.5), matAccentMetal);
        cargoStrap.position.set(0, L.tunnelTopY + 0.125 * S, L.cargoZ);
        chassisPivot.add(cargoBox, cargoMedkit, cargoStrap);

        const cargoLidPivot = markNamedPart(mountPivotAtLocal('cargo_lid_pivot', chassisPivot, [0, L.cargoLidHingeY, L.cargoLidHingeZ], {
            role: 'hatch_lid', axes: ['x'], limitsDeg: { x: [-75, 0] }, defaultOpenRatio: openAmount
        }));
        const lidHost = makeOffsetGroup(cargoLidPivot, 'cargo_lid_offset', { rot: [-openAmount * 1.15, 0, 0] });
        const cargoLid = makeMesh('cargo_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.cargoBoxW + 0.016 * S, 0.052 * S, L.cargoBoxD + 0.016 * S, 0.014 * S, 2, 2.5)), matSecondary);
        cargoLid.position.set(0, 0.026 * S, L.cargoBoxD * 0.5 - 0.01 * S);
        const cargoLatch = makeMesh('cargo_lid_latch', makeRoundedBox(0.095 * S, 0.042 * S, 0.028 * S, 0.006 * S, 1, 2.5), matAccentMetal);
        cargoLatch.position.set(0, 0.008 * S, L.cargoBoxD + 0.004 * S);
        lidHost.add(cargoLid, cargoLatch);

        // Left-Side Clipped Arctic Rescue Shovel
        const shovelShaft = makeMesh('shovel_shaft', makeTaperedTube([[0.28 * S, L.tunnelTopY + 0.13 * S, L.cargoZ + 0.24 * S], [0.28 * S, L.tunnelTopY + 0.13 * S, L.cargoZ - 0.22 * S]], 0.012 * S, 6, 8), matAlloy);
        const shovelBlade = makeMesh('shovel_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.14 * S, 0.18 * S, 0.008 * S, 2, 2.5)), matBody);
        shovelBlade.position.set(0.285 * S, L.tunnelTopY + 0.13 * S, L.cargoZ - 0.28 * S);
        const shovelGrip = makeMesh('shovel_grip', makeRoundedBox(0.028 * S, 0.095 * S, 0.042 * S, 0.008 * S, 1, 2.5), matTrim);
        shovelGrip.position.set(0.28 * S, L.tunnelTopY + 0.13 * S, L.cargoZ + 0.26 * S);
        chassisPivot.add(shovelShaft, shovelBlade, shovelGrip);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.seatTopY + 0.02 * S, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot', chassisPivot, [0, L.tunnelTopY + (hasCargoRack ? L.cargoBoxH + 0.07 * S : 0.03 * S), L.cargoZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('vfx_exhaust', chassisPivot, [-0.31 * S, L.footwellY + 0.14 * S, -0.57 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_scooter_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rBogie.toFixed(4)),
            wheelbase: Number((L.frontSkiZ - L.trackRearZ).toFixed(4))
        }
    });
}