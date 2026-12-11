// Asset: rts_bomber_jet | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// RTS Tactical Bomber Jet with open-bay cockpit, swept wings, ventral bomb bay, and tricycle gear.

export const meta = {
    id: 'rts_bomber_jet',
    name: 'RTS Tactical Bomber Jet',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_canopy', 'retractable_gear', 'airstrike_bomber'],
    sceneTags: ['aircraft', 'bomber', 'jet', 'rts', 'military', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_slate', options: ['tactical_slate', 'desert_strike', 'nighthawk_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 6.2, min: 5.4, max: 7.0, step: 0.4 },
        hasUnderwingOrdnance: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Slate', values: { colorway: 'tactical_slate', accentColor: '', wingSpan: 6.2, hasUnderwingOrdnance: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Recon', values: { colorway: 'desert_strike', accentColor: '', wingSpan: 5.4, hasUnderwingOrdnance: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Strike Open', values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', wingSpan: 7.0, hasUnderwingOrdnance: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Nighthawk Sortie', values: { colorway: 'nighthawk_stealth', accentColor: '#00E5FF', wingSpan: 6.6, hasUnderwingOrdnance: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Stealth Open', values: { colorway: 'nighthawk_stealth', accentColor: '#FF9E2C', wingSpan: 6.2, hasUnderwingOrdnance: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_airfield_hangar', 'rts_aa_missile_tank', 'rts_radar_command_truck', 'rts_bunker_buster_bomb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildVehicleWheel,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_slate', 'desert_strike', 'nighthawk_stealth'], 'tactical_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 5.4, 7.0, 6.2);
    const hasUnderwingOrdnance = options.hasUnderwingOrdnance !== undefined ? Boolean(options.hasUnderwingOrdnance) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, hasUnderwingOrdnance, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_slate: { body: '#586472', trim: '#2E3540', stripe: '#D4A24C', belly: '#758291', glow: '#FF9E2C', decalBg: '#232933' },
        desert_strike: { body: '#B59B78', trim: '#4A3F32', stripe: '#C93B4B', belly: '#CBB89D', glow: '#FF9E2C', decalBg: '#3A3127' },
        nighthawk_stealth: { body: '#2C313A', trim: '#191D24', stripe: '#00E5FF', belly: '#232830', glow: '#00E5FF', decalBg: '#14171D' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_slate;
    const glowHex = resolveHex(accentColor, pal.glow);
    const stripeHex = resolveHex(accentColor, pal.stripe);

    const L = strictLayout({
        S,
        fuselageLen: 6.20 * S,
        halfWingSpan: wingSpan * 0.5 * S,
        bellyY: 0.86 * S,
        beltlineY: 1.62 * S,
        cockpitFrontZ: 1.66 * S,
        cockpitRearZ: 0.08 * S,
        cockpitW: 0.96 * S,
        tubDepth: 0.56 * S,
        cockpitFloorY: 1.06 * S,
        engineX: 0.50 * S,
        engineY: 1.24 * S,
        rNozzle: 0.23 * S,
        rWheelFront: 0.20 * S,
        rWheelMain: 0.25 * S,
        tireWFront: 0.14 * S,
        tireWMain: 0.19 * S,
        noseGearZ: 1.94 * S,
        mainGearZ: -0.54 * S,
        mainGearX: 1.04 * S,
        bayFrontZ: 0.28 * S,
        bayRearZ: -0.92 * S,
        bayHalfW: 0.34 * S,
        wingRootZ: 0.18 * S,
        wingRootY: 1.28 * S,
        tailBaseY: 1.46 * S,
        tailTipY: 2.52 * S,
        hasUnderwingOrdnance
    });

    const matBody = makeMat('mat_jet_body', 'primary_surface', {
        color: pal.body, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matBelly = makeMat('mat_jet_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.62, metalness: 0.10, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_jet_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matAccent = makeMat('mat_jet_accent', 'cloth_accent', {
        color: stripeHex, roughness: 0.44, metalness: 0.12
    });
    const matDarkMetal = makeMat('mat_jet_dark_metal', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_jet_chrome', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_jet_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_jet_rim', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_jet_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_jet_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.16,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matAfterburner = makeMat('mat_jet_afterburner', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_jet_nav_red', 'emissive_core', {
        color: '#FF3344', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FF3344', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_jet_nav_green', 'emissive_core', {
        color: '#2EE676', roughness: 0.14, metalness: 0.05,
        emissive: '#2EE676', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#2EE676', dayEmissiveIntensity: 0.30,
        nightEmissive: '#2EE676', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matLandingLamp = makeMat('mat_jet_landing_lamp', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matOrdnance = makeMat('mat_jet_ordnance', 'secondary_trim', {
        color: '#465246', roughness: 0.64, metalness: 0.12
    });

    const roundelDecalMat = makeCanvasDecal('decal_wing_roundel', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.decalBg;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = stripeHex;
        ctx.lineWidth = w * 0.075;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.20);
        ctx.lineTo(cx + w * 0.18, cy + h * 0.12);
        ctx.lineTo(cx, cy + h * 0.04);
        ctx.lineTo(cx - w * 0.18, cy + h * 0.12);
        ctx.closePath();
        ctx.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.48, metalness: 0.06 });

    const tailCodeDecalMat = makeCanvasDecal('decal_tail_code', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = stripeHex;
        ctx.fillRect(w * 0.06, h * 0.16, w * 0.88, h * 0.14);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 112px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('B-07', w * 0.5, h * 0.62, w * 0.82);
        ctx.fillStyle = stripeHex;
        ctx.fillRect(w * 0.16, h * 0.84, w * 0.68, h * 0.07);
    }, { width: 512, height: 256, roughness: 0.50, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
        const gx = rHex(applied.accentColor, p.glow);
        const sx = rHex(applied.accentColor, p.stripe);
        if (matByName.mat_jet_body) matByName.mat_jet_body.color.set(p.body);
        if (matByName.mat_jet_belly) matByName.mat_jet_belly.color.set(p.belly);
        if (matByName.mat_jet_trim) matByName.mat_jet_trim.color.set(p.trim);
        if (matByName.mat_jet_accent) matByName.mat_jet_accent.color.set(sx);
        if (matByName.mat_jet_afterburner) {
            matByName.mat_jet_afterburner.color.set(gx);
            setDayEmissive(matByName.mat_jet_afterburner, gx, 0.45);
            setNightEmissive(matByName.mat_jet_afterburner, gx, 1.75);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // 1. Open-Bay Stealth Bomber Fuselage Loft (10-vertex consistent topology)
    const fuselagePts = [
        [0, 0, -2.56 * S],
        [0, 0, -1.60 * S],
        [0, 0, -0.40 * S],
        [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, (L.cockpitRearZ + L.cockpitFrontZ) * 0.5],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.08 * S],
        [0, 0, 2.38 * S]
    ];
    const sTailEnd = makeFuselageCockpitSection(0.62 * S, 1.44 * S, 1.44 * S, 1.02 * S, 0.24 * S, { closed: true, crownY: 1.50 * S, chineY: 1.24 * S, bellyWidthRatio: 0.72 });
    const sRearMid = makeFuselageCockpitSection(0.84 * S, 1.56 * S, 1.56 * S, 0.90 * S, 0.36 * S, { closed: true, crownY: 1.64 * S, chineY: 1.26 * S, bellyWidthRatio: 0.78 });
    const sCenter = makeFuselageCockpitSection(0.92 * S, 1.62 * S, 1.62 * S, L.bellyY, 0.44 * S, { closed: true, crownY: 1.72 * S, chineY: 1.26 * S, bellyWidthRatio: 0.80 });
    const sBayRearBulk = makeFuselageCockpitSection(0.86 * S, L.beltlineY, L.beltlineY, L.bellyY, L.cockpitW * 0.5, { closed: true, crownY: 1.68 * S, chineY: 1.26 * S, bellyWidthRatio: 0.78 });
    const sBayRear = makeFuselageCockpitSection(0.84 * S, L.beltlineY, L.cockpitFloorY, L.bellyY, L.cockpitW * 0.5, { chineY: 1.26 * S, bellyWidthRatio: 0.76 });
    const sBayMid = makeFuselageCockpitSection(0.78 * S, L.beltlineY, L.cockpitFloorY, L.bellyY + 0.02 * S, L.cockpitW * 0.5, { chineY: 1.24 * S, bellyWidthRatio: 0.72 });
    const sBayFront = makeFuselageCockpitSection(0.64 * S, L.beltlineY - 0.04 * S, L.cockpitFloorY + 0.06 * S, L.bellyY + 0.08 * S, L.cockpitW * 0.42, { chineY: 1.24 * S, bellyWidthRatio: 0.66 });
    const sBayFrontBulk = makeFuselageCockpitSection(0.60 * S, L.beltlineY - 0.06 * S, L.beltlineY - 0.06 * S, L.bellyY + 0.10 * S, L.cockpitW * 0.38, { closed: true, crownY: L.beltlineY - 0.02 * S, chineY: 1.24 * S, bellyWidthRatio: 0.64 });
    const sNoseRoot = makeFuselageCockpitSection(0.32 * S, 1.40 * S, 1.40 * S, 1.06 * S, 0.18 * S, { closed: true, crownY: 1.44 * S, chineY: 1.22 * S, bellyWidthRatio: 0.58 });

    const fuselageGeo = makeLoftSurface(fuselagePts, [
        { t: 0.00, profile: sTailEnd },
        { t: 0.19, profile: sRearMid },
        { t: 0.44, profile: sCenter },
        { t: 0.52, profile: sBayRearBulk },
        { t: 0.54, profile: sBayRear },
        { t: 0.70, profile: sBayMid },
        { t: 0.85, profile: sBayFront },
        { t: 0.87, profile: sBayFrontBulk },
        { t: 1.00, profile: sNoseRoot }
    ], { tubularSeg: 26, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: false });
    const fuselageMesh = markNamedPart(makeMesh('bomber_fuselage', fuselageGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuselageGeo.dispose();

    // Nose radome cone + pitot tube + asymmetric chin FLIR targeting pod
    const radomeGeo = makeLatheProfile([
        [0, 0],
        [0.31 * S, 0],
        [0.27 * S, 0.24 * S],
        [0.18 * S, 0.54 * S],
        [0.07 * S, 0.78 * S],
        [0, 0.90 * S]
    ], 14, [1.04, 1.0, 0.68]);
    radomeGeo.rotateX(Math.PI * 0.5);
    const radomeMesh = markNamedPart(makeMesh('nose_radome', radomeGeo, matTrim));
    radomeMesh.position.set(0, 1.23 * S, 2.34 * S);
    fuselagePivot.add(radomeMesh);
    radomeGeo.dispose();

    const pitotGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.012 * S, 0.16 * S], [0.006 * S, 0.34 * S], [0, 0.36 * S]], 8);
    pitotGeo.rotateX(Math.PI * 0.5);
    const pitotMesh = makeMesh('nose_pitot_probe', pitotGeo, matChrome);
    pitotMesh.position.set(0, 1.23 * S, 3.20 * S);
    fuselagePivot.add(pitotMesh);
    pitotGeo.dispose();

    // Asymmetric hero detail #1: Right-chin FLIR laser targeting pod
    const flirMount = makeMesh('chin_flir_pylon', makeRoundedBox(0.10 * S, 0.14 * S, 0.30 * S, 0.018 * S, 2, 2.4), matTrim);
    flirMount.position.set(-0.22 * S, L.bellyY + 0.02 * S, 1.38 * S);
    const flirBodyGeo = makeLatheProfile([[0, 0], [0.095 * S, 0.02 * S], [0.105 * S, 0.12 * S], [0.105 * S, 0.44 * S], [0.08 * S, 0.54 * S], [0, 0.58 * S]], 12);
    flirBodyGeo.rotateX(Math.PI * 0.5);
    const flirPod = makeMesh('chin_flir_pod', flirBodyGeo, matDarkMetal);
    flirPod.position.set(-0.22 * S, L.bellyY - 0.09 * S, 1.16 * S);
    const flirLens = makeMesh('chin_flir_lens', makeRoundedBox(0.11 * S, 0.09 * S, 0.06 * S, 0.025 * S, 2, 2.4), matGlass, false);
    flirLens.position.set(-0.22 * S, L.bellyY - 0.09 * S, 1.72 * S);
    fuselagePivot.add(flirMount, flirPod, flirLens);
    flirBodyGeo.dispose();

    // 2. Single-Seat Aircraft Cockpit, Bubble Canopy & Telescoping Actuator
    const cockpit = buildAircraftCockpit('bomber', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, tubDepth: L.tubDepth, hudColor: glowHex
    }, {
        trim: matTrim, interior: matTrim, seat: matTrim, dark: matDarkMetal,
        accent: matAccent, glass: matGlass, body: matBody
    });

    const canopy = buildVehicleCanopy('bomber_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, hasRollArch: false, style: 'bubble'
    }, { glass: matGlass, trim: matTrim, frame: matTrim, body: matBody });

    buildTelescopingPiston(
        'canopy_actuator',
        fuselagePivot,
        [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost,
        canopy.pistonAnchorLocal,
        [0.018 * S, 0.011 * S],
        { cylinder: matDarkMetal, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    // 3. Dorsal Avionics Spine & Asymmetric SATCOM / Refueling Details
    const spineGeo = makeLoftSurface([
        [0, 1.62 * S, L.cockpitRearZ - 0.02 * S],
        [0, 1.64 * S, -0.75 * S],
        [0, 1.56 * S, -1.75 * S],
        [0, 1.46 * S, -2.50 * S]
    ], [
        { t: 0.0, profile: 'd_trim', scaleX: 0.22 * S, scaleY: 0.42 * S },
        { t: 0.35, profile: 'd_trim', scaleX: 0.20 * S, scaleY: 0.38 * S },
        { t: 0.72, profile: 'd_trim', scaleX: 0.16 * S, scaleY: 0.30 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.10 * S, scaleY: 0.20 * S }
    ], { tubularSeg: 14, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    const spineMesh = markNamedPart(makeMesh('dorsal_avionics_spine', spineGeo, matBody));
    fuselagePivot.add(spineMesh);
    spineGeo.dispose();

    // Asymmetric hero detail #2: Offset dorsal SATCOM dome (+X) + refueling port (-X)
    const satcomDome = makeMesh('dorsal_satcom_blister', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.46 * S, 0.05 * S, 2, 2.3)), matTrim);
    satcomDome.position.set(0.12 * S, 1.80 * S, -0.58 * S);
    const refuelPanel = makeMesh('dorsal_refuel_port', makeRecessedPanel(0.18 * S, 0.05 * S, 0.34 * S, 0.024 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }), matDarkMetal);
    refuelPanel.position.set(-0.14 * S, 1.78 * S, -0.34 * S);
    const bladeAnt = makeMesh('dorsal_blade_antenna', makeRoundedBox(0.028 * S, 0.20 * S, 0.14 * S, 0.008 * S, 1, 2.5, 0.65), matTrim);
    bladeAnt.position.set(0.0, 1.84 * S, -1.10 * S);
    fuselagePivot.add(satcomDome, refuelPanel, bladeAnt);

    // 4. Twin Stealth Side Air Intakes, Twin Engine Nacelles & Vectoring Nozzles
    const nozzleOuterGeo = makeLatheProfile([
        [0, 0],
        [L.rNozzle * 1.12, 0],
        [L.rNozzle * 1.14, 0.12 * S],
        [L.rNozzle * 0.96, 0.44 * S],
        [L.rNozzle * 0.86, 0.44 * S],
        [L.rNozzle * 0.72, 0.12 * S],
        [0, 0.12 * S]
    ], 14);
    nozzleOuterGeo.rotateX(-Math.PI * 0.5);

    const abCoreGeo = makeLatheProfile([
        [0, 0],
        [L.rNozzle * 0.70, 0],
        [L.rNozzle * 0.66, 0.14 * S],
        [0, 0.16 * S]
    ], 12);
    abCoreGeo.rotateX(-Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const intakeCowl = makeMesh(`air_intake_cowl_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.38 * S, 1.32 * S, 0.045 * S, 2, 2.5)), matBody);
        intakeCowl.position.set(sgn * 0.88 * S, 1.24 * S, 0.48 * S);
        const intakeRecess = makeMesh(`air_intake_lip_${side}`, makeRecessedPanel(0.34 * S, 0.28 * S, 0.12 * S, 0.032 * S, 0.075 * S, 0.010 * S), matTrim);
        intakeRecess.position.set(sgn * 0.90 * S, 1.24 * S, 1.14 * S);
        const intakeStripe = makeMesh(`air_intake_stripe_${side}`, makeRoundedBox(0.44 * S, 0.06 * S, 0.18 * S, 0.01 * S, 1, 2.6), matAccent);
        intakeStripe.position.set(sgn * 0.88 * S, 1.40 * S, 0.82 * S);

        const nacelle = makeMesh(`engine_nacelle_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.46 * S, 2.18 * S, 0.09 * S, 2, 2.35)), matBelly);
        nacelle.position.set(sgn * L.engineX, L.engineY, -1.52 * S);

        const nozzle = markNamedPart(makeMesh(`engine_nozzle_${side}`, nozzleOuterGeo, matDarkMetal));
        nozzle.position.set(sgn * L.engineX, L.engineY, -2.56 * S);

        const abCore = makeMesh(`afterburner_core_${side}`, abCoreGeo, matAfterburner, false);
        abCore.position.set(sgn * L.engineX, L.engineY, -2.72 * S);

        fuselagePivot.add(intakeCowl, intakeRecess, intakeStripe, nacelle, nozzle, abCore);
    }
    nozzleOuterGeo.dispose();
    abCoreGeo.dispose();

    // 5. Swept Cranked-Delta Bomber Wings, Wingtip ECM Pods & Articulated Ailerons
    const wingMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const xRoot = 0.62 * S;
        const xMid = L.halfWingSpan * 0.56;
        const xTip = L.halfWingSpan;
        const zRoot = L.wingRootZ;
        const zMid = L.wingRootZ - 0.64 * S;
        const zTip = L.wingRootZ - 1.38 * S;
        const yRoot = L.wingRootY;
        const yMid = L.wingRootY - 0.05 * S;
        const yTip = L.wingRootY - 0.11 * S;

        // Keep path running in +X direction on both sides for consistent outward normals & +Z leading edge
        const wingPts = side === 'l'
            ? [[xRoot, yRoot, zRoot], [xMid, yMid, zMid], [xTip, yTip, zTip]]
            : [[-xTip, yTip, zTip], [-xMid, yMid, zMid], [-xRoot, yRoot, zRoot]];
        const wingStations = side === 'l'
            ? [
                { t: 0.0, profile: 'airfoil', thickness: 0.22 * S, chord: 2.08 * S },
                { t: 0.52, profile: 'airfoil', thickness: 0.14 * S, chord: 1.46 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.08 * S, chord: 0.78 * S }
            ]
            : [
                { t: 0.0, profile: 'airfoil', thickness: 0.08 * S, chord: 0.78 * S },
                { t: 0.48, profile: 'airfoil', thickness: 0.14 * S, chord: 1.46 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.22 * S, chord: 2.08 * S }
            ];

        const wingGeo = makeLoftSurface(wingPts, wingStations, {
            tubularSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothStep: false
        });
        const wingMesh = markNamedPart(makeMesh(`main_wing_${side}`, wingGeo, matBody));
        fuselagePivot.add(wingMesh);
        wingMeshes[side] = wingMesh;
        wingGeo.dispose();

        // Wingtip ECM pod + navigation light (port/left = red, starboard/right = green)
        const ecmGeo = makeLatheProfile([
            [0, 0],
            [0.068 * S, 0.08 * S],
            [0.074 * S, 0.22 * S],
            [0.074 * S, 0.84 * S],
            [0.052 * S, 0.98 * S],
            [0, 1.04 * S]
        ], 10);
        ecmGeo.rotateX(Math.PI * 0.5);
        const ecmPod = makeMesh(`wingtip_ecm_pod_${side}`, ecmGeo, matTrim);
        ecmPod.position.set(sgn * (xTip + 0.04 * S), yTip, zTip - 0.52 * S);
        const navLight = makeMesh(`wingtip_nav_light_${side}`, makeRoundedBox(0.065 * S, 0.055 * S, 0.10 * S, 0.018 * S, 1, 2.4), side === 'l' ? matNavRed : matNavGreen, false);
        navLight.position.set(sgn * (xTip + 0.04 * S), yTip + 0.02 * S, zTip + 0.42 * S);
        fuselagePivot.add(ecmPod, navLight);
        ecmGeo.dispose();

        // Articulated Aileron on outer trailing edge
        const aileronSpan = (xTip - xMid) * 0.78;
        const aileronCenterX = sgn * (xMid + (xTip - xMid) * 0.46);
        const aileronCenterZ = zMid - 0.72 * S - 0.30 * S;
        const aileronPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [aileronCenterX, yMid - 0.03 * S, aileronCenterZ], {
            role: 'control_surface', axes: ['x'], limitsDeg: { x: [-26, 26] }
        }));
        const aileronYaw = sgn * -0.24;
        const aileronOff = makeOffsetGroup(aileronPivot, `aileron_${side}_offset`, { rot: [0, aileronYaw, 0] });
        const aileronBlade = makeMesh(`aileron_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(aileronSpan, 0.062 * S, 0.28 * S, 0.014 * S, 2, 2.5)), matBelly);
        aileronBlade.position.set(0, 0, -0.14 * S);
        aileronOff.add(aileronBlade);

        // Wing hinge fairings
        for (const fFrac of [-0.32, 0.32]) {
            const fairing = makeMesh(`aileron_fairing_${side}_${fFrac > 0 ? 'o' : 'i'}`, makeRoundedBox(0.06 * S, 0.08 * S, 0.22 * S, 0.014 * S, 1, 2.4), matTrim);
            fairing.position.set(aileronCenterX + fFrac * aileronSpan, yMid - 0.06 * S, aileronCenterZ + 0.04 * S);
            fuselagePivot.add(fairing);
        }

        // Wing roundel decal on top face
        mountSurfaceDecal(`decal_wing_roundel_${side}`, wingMesh, roundelDecalMat, [0.76 * S, 0.76 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto',
            offsetUV: [sgn * -0.18 * S, 0.14 * S]
        });
    }

    // 6. Swept Vertical Tail Fin, Tilted Rudder Pivot, Horizontal Stabilizers & Ventral Strakes
    const finGeo = makeLoftSurface([
        [0, L.tailBaseY, -1.94 * S],
        [0, L.tailTipY, -2.42 * S]
    ], [
        { t: 0.0, profile: 'airfoil', thickness: 0.14 * S, chord: 1.24 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.065 * S, chord: 0.56 * S }
    ], { tubularSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const finMesh = markNamedPart(makeMesh('vertical_tail_fin', finGeo, matBody));
    fuselagePivot.add(finMesh);
    finGeo.dispose();

    const finTopCap = makeMesh('tail_ecm_cap', makeRoundedBox(0.09 * S, 0.08 * S, 0.62 * S, 0.022 * S, 2, 2.4), matTrim);
    finTopCap.position.set(0, L.tailTipY + 0.02 * S, -2.44 * S);
    fuselagePivot.add(finTopCap);

    // Swept rudder aligned with vertical fin trailing edge
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, (L.tailBaseY + L.tailTipY) * 0.5, -2.56 * S], {
        role: 'control_surface', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderOff = makeOffsetGroup(rudderPivot, 'rudder_sweep_offset', { rot: [-0.26, 0, 0] });
    const rudderBlade = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.94 * S, 0.24 * S, 0.015 * S, 2, 2.5)), matAccent);
    rudderBlade.position.set(0, 0, -0.11 * S);
    rudderOff.add(rudderBlade);

    // Tail squadron code decals on both sides of vertical fin
    for (const face of ['+x', '-x']) {
        mountSurfaceDecal(`decal_tail_code_${face === '+x' ? 'l' : 'r'}`, finMesh, tailCodeDecalMat, [0.46 * S, 0.24 * S], {
            face, surfaceOffset: 0.0045 * S, conformToSurface: 'auto', offsetUV: [0, 0.04 * S]
        });
    }

    // Twin swept horizontal tailplanes + ventral stability strakes
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hPts = side === 'l'
            ? [[0.58 * S, 1.32 * S, -1.96 * S], [1.66 * S, 1.30 * S, -2.44 * S]]
            : [[-1.66 * S, 1.30 * S, -2.44 * S], [-0.58 * S, 1.32 * S, -1.96 * S]];
        const hStations = side === 'l'
            ? [
                { t: 0.0, profile: 'airfoil', thickness: 0.10 * S, chord: 0.92 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.055 * S, chord: 0.44 * S }
            ]
            : [
                { t: 0.0, profile: 'airfoil', thickness: 0.055 * S, chord: 0.44 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.10 * S, chord: 0.92 * S }
            ];
        const hStabGeo = makeLoftSurface(hPts, hStations, { tubularSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        const hStabMesh = makeMesh(`horizontal_stabilizer_${side}`, hStabGeo, matBody);
        fuselagePivot.add(hStabMesh);
        hStabGeo.dispose();

        const strake = makeMesh(`ventral_tail_strake_${side}`, makeRoundedBox(0.045 * S, 0.24 * S, 0.72 * S, 0.012 * S, 1, 2.4), matTrim);
        strake.position.set(sgn * (L.engineX + 0.14 * S), L.engineY - 0.24 * S, -2.02 * S);
        strake.rotation.z = sgn * -0.28;
        fuselagePivot.add(strake);
    }

    // 7. Recessed Ventral Bomb Bay, Articulated Bay Doors & Internal Smart Bombs
    const bayLen = L.bayFrontZ - L.bayRearZ;
    const bayCenterZ = (L.bayFrontZ + L.bayRearZ) * 0.5;
    const bombBayRecess = makeMesh('ventral_bomb_bay', makeRecessedPanel(L.bayHalfW * 2, 0.16 * S, bayLen, 0.045 * S, 0.12 * S, 0.010 * S, { upAxis: '-y' }), matDarkMetal);
    bombBayRecess.position.set(0, L.bellyY + 0.04 * S, bayCenterZ);
    fuselagePivot.add(bombBayRecess);

    const internalBombGeo = makeLatheProfile([
        [0, 0],
        [0.065 * S, 0.06 * S],
        [0.078 * S, 0.18 * S],
        [0.078 * S, 0.68 * S],
        [0.052 * S, 0.84 * S],
        [0, 0.90 * S]
    ], 10);
    internalBombGeo.rotateX(Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const intBomb = makeMesh(`internal_smart_bomb_${side}`, internalBombGeo, matOrdnance);
        intBomb.position.set(sgn * 0.13 * S, L.bellyY + 0.02 * S, bayCenterZ - 0.44 * S);
        fuselagePivot.add(intBomb);

        const bayDoorPivot = markNamedPart(mountPivotAtLocal(`bomb_bay_${side}_pivot`, fuselagePivot, [sgn * L.bayHalfW, L.bellyY - 0.02 * S, bayCenterZ], {
            role: 'bay_door', axes: ['z'], limitsDeg: { z: side === 'l' ? [-85, 0] : [0, 85] }
        }));
        const doorOpenRad = sgn * -openAmount * 1.38;
        const bayDoorOff = makeOffsetGroup(bayDoorPivot, `bomb_bay_${side}_offset`, { rot: [0, 0, doorOpenRad] });
        const doorLeaf = makeMesh(`bomb_bay_door_${side}`, makeRoundedBox(L.bayHalfW - 0.012 * S, 0.036 * S, bayLen - 0.02 * S, 0.008 * S, 1, 2.5), matBelly);
        doorLeaf.position.set(-sgn * (L.bayHalfW * 0.5), 0, 0);
        bayDoorOff.add(doorLeaf);
    }
    internalBombGeo.dispose();

    // 8. Conditional Underwing Heavy Ordnance (Structure Knob: adds/removes meshes)
    if (L.hasUnderwingOrdnance) {
        const bombBodyGeo = makeLatheProfile([
            [0, 0],
            [0.078 * S, 0.08 * S],
            [0.095 * S, 0.24 * S],
            [0.095 * S, 0.94 * S],
            [0.068 * S, 1.14 * S],
            [0, 1.24 * S]
        ], 12);
        bombBodyGeo.rotateX(Math.PI * 0.5);

        const ordnanceStations = [
            { tag: 'in', xMag: L.halfWingSpan * 0.42, y: L.wingRootY - 0.14 * S, z: L.wingRootZ - 0.42 * S },
            { tag: 'out', xMag: L.halfWingSpan * 0.68, y: L.wingRootY - 0.18 * S, z: L.wingRootZ - 0.84 * S }
        ];
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            for (const st of ordnanceStations) {
                const pylon = makeMesh(`ordnance_pylon_${st.tag}_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.22 * S, 0.68 * S, 0.014 * S, 1, 2.5)), matTrim);
                pylon.position.set(sgn * st.xMag, st.y, st.z);

                const bomb = makeMesh(`bunker_buster_${st.tag}_${side}`, bombBodyGeo, matOrdnance);
                bomb.position.set(sgn * st.xMag, st.y - 0.17 * S, st.z - 0.56 * S);

                const band = makeMesh(`bomb_band_${st.tag}_${side}`, makeRoundedBox(0.20 * S, 0.20 * S, 0.08 * S, 0.06 * S, 1, 2.2), matAccent);
                band.position.set(sgn * st.xMag, st.y - 0.17 * S, st.z + 0.34 * S);

                const finH = makeMesh(`bomb_fin_h_${st.tag}_${side}`, makeRoundedBox(0.28 * S, 0.022 * S, 0.18 * S, 0.005 * S, 1, 2.4), matDarkMetal);
                finH.position.set(sgn * st.xMag, st.y - 0.17 * S, st.z - 0.44 * S);

                const finV = makeMesh(`bomb_fin_v_${st.tag}_${side}`, makeRoundedBox(0.022 * S, 0.28 * S, 0.18 * S, 0.005 * S, 1, 2.4), matDarkMetal);
                finV.position.set(sgn * st.xMag, st.y - 0.17 * S, st.z - 0.44 * S);

                fuselagePivot.add(pylon, bomb, band, finH, finV);
            }
        }
        bombBodyGeo.dispose();
    }

    // 9. Tricycle Retractable Landing Gear (Zero tire slicing, stow upward inside fuselage/wing bays)
    const noseMountY = L.bellyY + 0.08 * S;
    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, noseMountY, L.noseGearZ], {
        role: 'landing_gear', axes: ['x'], limitsDeg: { x: [0, 88] }
    }));
    const noseDrop = noseMountY - L.rWheelFront;
    makeStrutBetween('nose_oleo_upper', [0, 0.02 * S, 0], [0, -noseDrop * 0.56, 0], 0.044 * S, matDarkMetal, { parent: gearFrontPivot });
    makeStrutBetween('nose_oleo_piston', [0, -noseDrop * 0.52, 0], [0, -noseDrop + 0.08 * S, 0], 0.030 * S, matChrome, { parent: gearFrontPivot });
    makeStrutBetween('nose_drag_brace', [0, -0.02 * S, -0.26 * S], [0, -noseDrop * 0.50, 0], 0.022 * S, matDarkMetal, { parent: gearFrontPivot });
    // Sculpted yoke fork clearing tire width
    const forkHalfX = L.tireWFront * 0.5 + 0.036 * S;
    makeStrutBetween('nose_fork_l', [0, -noseDrop + 0.10 * S, 0], [forkHalfX, -noseDrop, 0], 0.022 * S, matDarkMetal, { parent: gearFrontPivot });
    makeStrutBetween('nose_fork_r', [0, -noseDrop + 0.10 * S, 0], [-forkHalfX, -noseDrop, 0], 0.022 * S, matDarkMetal, { parent: gearFrontPivot });
    makeStrutBetween('nose_axle_pin', [-forkHalfX, -noseDrop, 0], [forkHalfX, -noseDrop, 0], 0.022 * S, matChrome, { parent: gearFrontPivot });

    const noseLampHousing = makeMesh('nose_landing_lamp_housing', makeRoundedBox(0.09 * S, 0.09 * S, 0.09 * S, 0.02 * S, 1, 2.4), matTrim);
    noseLampHousing.position.set(0, -noseDrop * 0.36, 0.065 * S);
    const noseLampLens = makeMesh('nose_landing_lamp_lens', makeRoundedBox(0.065 * S, 0.065 * S, 0.026 * S, 0.015 * S, 1, 2.4), matLandingLamp, false);
    noseLampLens.position.set(0, -noseDrop * 0.36, 0.105 * S);
    gearFrontPivot.add(noseLampHousing, noseLampLens);

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, -noseDrop, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, {
        scale: S, wheelR: L.rWheelFront, tireW: L.tireWFront, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matAccent });

    const noseBayDoorL = makeMesh('nose_gear_door_l', makeRoundedBox(0.03 * S, 0.20 * S, 0.48 * S, 0.008 * S, 1, 2.5), matBelly);
    noseBayDoorL.position.set(0.16 * S, L.bellyY - 0.04 * S, L.noseGearZ - 0.10 * S);
    const noseBayDoorR = makeMesh('nose_gear_door_r', makeRoundedBox(0.03 * S, 0.20 * S, 0.48 * S, 0.008 * S, 1, 2.5), matBelly);
    noseBayDoorR.position.set(-0.16 * S, L.bellyY - 0.04 * S, L.noseGearZ - 0.10 * S);
    fuselagePivot.add(noseBayDoorL, noseBayDoorR);

    // Main Rear Landing Gear (Left & Right, retracting forward/upward around X)
    const mainMountY = L.bellyY + 0.16 * S;
    const mainDrop = mainMountY - L.rWheelMain;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, mainMountY, L.mainGearZ], {
            role: 'landing_gear', axes: ['x'], limitsDeg: { x: [-88, 0] }
        }));
        makeStrutBetween(`main_oleo_upper_${side}`, [0, 0.03 * S, 0], [0, -mainDrop * 0.58, 0], 0.052 * S, matDarkMetal, { parent: gearPivot });
        makeStrutBetween(`main_oleo_piston_${side}`, [0, -mainDrop * 0.54, 0], [0, -mainDrop, 0], 0.035 * S, matChrome, { parent: gearPivot });
        makeStrutBetween(`main_side_brace_${side}`, [-sgn * 0.28 * S, -0.02 * S, 0.18 * S], [0, -mainDrop * 0.46, 0], 0.024 * S, matDarkMetal, { parent: gearPivot });
        // Horizontal axle stub offsetting tire cleanly outboard of oleo strut
        const axleStubX = sgn * (L.tireWMain * 0.5 + 0.055 * S);
        makeStrutBetween(`main_axle_stub_${side}`, [0, -mainDrop, 0], [axleStubX, -mainDrop, 0], 0.032 * S, matChrome, { parent: gearPivot });

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, gearPivot, [axleStubX, -mainDrop, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_${side}`, wPivot, {
            scale: S, wheelR: L.rWheelMain, tireW: L.tireWMain, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matAccent });

        const mainDoor = makeMesh(`main_gear_door_${side}`, makeRoundedBox(0.035 * S, 0.28 * S, 0.56 * S, 0.008 * S, 1, 2.5), matBelly);
        mainDoor.position.set(sgn * (L.mainGearX - 0.18 * S), L.bellyY + 0.02 * S, L.mainGearZ + 0.04 * S);
        fuselagePivot.add(mainDoor);
    }

    // 10. Sockets & Analytical Colliders (OBB wings + fuselage + tail)
    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', fuselagePivot, [L.engineX, L.engineY, -2.96 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-L.engineX, L.engineY, -2.96 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('ordnance_bay', fuselagePivot, [0, L.bellyY - 0.02 * S, bayCenterZ], [Math.PI * 0.5, 0, 0], { accepts: ['projectile'] });

    addCollider({
        name: 'col_fuselage', type: 'box', parentNode: fuselagePivot,
        center: [0, 1.32 * S, 0.18 * S], halfExtents: [0.95 * S, 0.56 * S, 3.05 * S], layer: 'vehicle'
    });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addCollider({
            name: `col_wing_${side}`, type: 'box', parentNode: fuselagePivot,
            center: [sgn * (L.halfWingSpan * 0.56), L.wingRootY - 0.06 * S, L.wingRootZ - 0.68 * S],
            rot: [0, sgn * -0.34, 0],
            halfExtents: [L.halfWingSpan * 0.44, 0.16 * S, 0.72 * S],
            layer: 'vehicle'
        });
    }
    addCollider({
        name: 'col_tail_fin', type: 'box', parentNode: fuselagePivot,
        center: [0, 1.98 * S, -2.18 * S], halfExtents: [0.14 * S, 0.58 * S, 0.62 * S], layer: 'vehicle'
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
            wingSpan: Number((L.halfWingSpan * 2).toFixed(4)),
            wheelRadius: Number(L.rWheelMain.toFixed(4)),
            wheelbase: Number((L.noseGearZ - L.mainGearZ).toFixed(4))
        }
    });
}