// Asset: vtol_jump_jet | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized-hero VTOL Jump Jet with open-bay cockpit, bubble canopy + hydraulic piston,
// 4 vectored-thrust nozzles, dorsal lift-fan bay, anhedral swept wings, retractable tricycle gear & optional ordnance pods.

export const meta = {
    id: 'vtol_jump_jet',
    name: 'VTOL Jump Jet',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'vtol_aircraft', 'openable_canopy', 'vectoring_nozzles'],
    sceneTags: ['aircraft', 'jet', 'vtol', 'military', 'jump_jet', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'naval_grey', options: ['naval_grey', 'desert_viper', 'arctic_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 5.8, min: 5.0, max: 6.6, step: 0.4 },
        hasOrdnancePods: { type: 'boolean', group: 'structure', default: true },
        vtolHover: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Naval Strike', values: { colorway: 'naval_grey', accentColor: '', wingSpan: 5.8, hasOrdnancePods: true, vtolHover: 0.0, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Recon Light', values: { colorway: 'desert_viper', accentColor: '', wingSpan: 5.0, hasOrdnancePods: false, vtolHover: 0.0, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Full Loadout Hover', values: { colorway: 'naval_grey', accentColor: '', wingSpan: 6.6, hasOrdnancePods: true, vtolHover: 1.0, openAmount: 0.85, nightMode: false } },
        night_or_state: { label: 'Night Stealth VTOL', values: { colorway: 'arctic_stealth', accentColor: '#00E5FF', wingSpan: 5.4, hasOrdnancePods: true, vtolHover: 0.5, openAmount: 0.0, nightMode: true } },
        alt_silhouette: { label: 'Desert Hover Open', values: { colorway: 'desert_viper', accentColor: '#FF9E2C', wingSpan: 6.2, hasOrdnancePods: false, vtolHover: 1.0, openAmount: 0.5, nightMode: false } }
    },
    relatedAssets: ['armored_apc_carrier', 'mobile_radar_truck', 'tactical_helipad_deck', 'tactical_pilot_vinyl'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildVehicleWheel,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['naval_grey', 'desert_viper', 'arctic_stealth'], 'naval_grey');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 5.0, 6.6, 5.8);
    const hasOrdnancePods = options.hasOrdnancePods !== undefined ? Boolean(options.hasOrdnancePods) : true;
    const vtolHover = clamp(options.vtolHover, 0.0, 1.0, 0.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = 1.0;

    setAppliedOptions({ colorway, accentColor, wingSpan, hasOrdnancePods, vtolHover, openAmount, nightMode });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        naval_grey: { body: '#6D7A88', belly: '#9BA8B4', trim: '#2E343E', nose: '#3C434E', accent: '#E04F3E', glow: '#00E5FF', decal: '#EEF5FB' },
        desert_viper: { body: '#B59B78', belly: '#D4C3A3', trim: '#3D352C', nose: '#4A3F33', accent: '#D4A24C', glow: '#FF9E2C', decal: '#FFF6E5' },
        arctic_stealth: { body: '#363E4A', belly: '#4C5666', trim: '#1E2229', nose: '#242932', accent: '#2F6FD6', glow: '#00E5FF', decal: '#D6E4F0' }
    };
    const pal = PALETTES[colorway] || PALETTES.naval_grey;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        length: 6.40 * S,
        wingSpan: wingSpan * S,
        wingHalfSpan: wingSpan * 0.5 * S,
        bellyY: 0.88 * S,
        beltlineY: 1.48 * S,
        cockpitFrontZ: 1.62 * S,
        cockpitRearZ: 0.12 * S,
        cockpitW: 0.86 * S,
        cockpitHalfW: 0.43 * S,
        tubDepth: 0.54 * S,
        cockpitFloorY: 0.94 * S,
        intakeX: 0.76 * S,
        intakeY: 1.24 * S,
        nozzleX: 0.88 * S,
        nozzleY: 1.12 * S,
        nozzleFrontZ: 0.04 * S,
        nozzleRearZ: -0.94 * S,
        rNozzle: 0.21 * S,
        frontGearZ: 1.88 * S,
        mainGearZ: -0.56 * S,
        mainGearX: 0.80 * S,
        rWheelFront: 0.20 * S,
        rWheelMain: 0.24 * S,
        tireWFront: 0.14 * S,
        tireWMain: 0.18 * S,
        wingRootX: 0.58 * S,
        wingRootY: 1.56 * S,
        wingRootZ: -0.34 * S,
        wingTipY: 1.36 * S,
        wingTipZ: -1.48 * S,
        finBaseY: 1.50 * S,
        finTopY: 2.86 * S,
        finRootZ: -2.42 * S,
        finTipZ: -3.02 * S,
        hasOrdnancePods: hasOrdnancePods ? 1 : 0
    });

    const matBody = makeMat('mat_jet_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.18, hdrClearcoat: 0.32,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matBelly = makeMat('mat_jet_belly', 'primary_surface', {
        color: pal.belly, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_jet_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.12, microKind: 'carbon_weave'
    });
    const matNose = makeMat('mat_jet_nose', 'secondary_trim', {
        color: pal.nose, roughness: 0.54, metalness: 0.08
    });
    const matAccent = makeMat('mat_jet_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.40, metalness: 0.14
    });
    const matSteel = makeMat('mat_jet_steel', 'metal_hardware', {
        color: '#9AA6B4', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTitanium = makeMat('mat_jet_titanium', 'metal_hardware', {
        color: '#5C6470', roughness: 0.30, metalness: 0.58, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_jet_chrome', 'metal_hardware', {
        color: '#D8E2EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matSeat = makeMat('mat_jet_seat', 'secondary_trim', {
        color: '#343840', roughness: 0.82, metalness: 0.04, microKind: 'leather'
    });
    const matTire = makeMat('mat_jet_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_jet_rim', 'metal_hardware', {
        color: '#C2CCD6', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_jet_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_jet_canopy_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.16,
        transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
    });
    const matHudGlass = makeMat('mat_jet_hud_glass', 'glass_clear', {
        color: '#76F7C4', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });
    const matThruster = makeMat('mat_jet_thruster', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : (0.35 + vtolHover * 0.65),
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35 + vtolHover * 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_jet_nav_red', 'emissive_core', {
        color: '#FF3344', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3344', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_jet_nav_green', 'emissive_core', {
        color: '#2CE672', roughness: 0.14, metalness: 0.05,
        emissive: '#2CE672', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#2CE672', dayEmissiveIntensity: 0.25,
        nightEmissive: '#2CE672', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matTaxiLight = makeMat('mat_jet_taxi_light', 'emissive_core', {
        color: '#FFF4D2', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF4D2', emissiveIntensity: nightMode ? 1.6 : 0.2,
        dayEmissive: '#FFF4D2', dayEmissiveIntensity: 0.2,
        nightEmissive: '#FFF4D2', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });

    const tailDecalMat = makeCanvasDecal('mat_jet_tail_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.22);
        ctx.lineTo(w * 0.86, h * 0.22);
        ctx.lineTo(w * 0.78, h * 0.34);
        ctx.lineTo(w * 0.22, h * 0.34);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.decal;
        ctx.font = 'bold 126px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VT-07', w * 0.5, h * 0.62, w * 0.82);
        ctx.strokeStyle = pal.decal;
        ctx.lineWidth = 10;
        ctx.strokeRect(w * 0.12, h * 0.16, w * 0.76, h * 0.68);
    }, { width: 512, height: 512, roughness: 0.45, metalness: 0.08 });

    const roundelDecalMat = makeCanvasDecal('mat_jet_roundel_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.decal;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.32, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        ctx.moveTo(cx, cy - w * 0.24);
        ctx.lineTo(cx + w * 0.22, cy + w * 0.16);
        ctx.lineTo(cx - w * 0.22, cy + w * 0.16);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.45, metalness: 0.08 });

    const intakeWarnMat = makeCanvasDecal('mat_jet_intake_warn', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.5);
        ctx.lineTo(w * 0.52, h * 0.18);
        ctx.lineTo(w * 0.52, h * 0.82);
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(w * 0.56, h * 0.34, w * 0.30, h * 0.32);
        ctx.fillStyle = pal.decal;
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('JET', w * 0.71, h * 0.50, w * 0.26);
    }, { width: 256, height: 128, roughness: 0.50, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.naval_grey;
        const gx = rHex(applied.accentColor, p.glow);
        const hv = clamp(applied.vtolHover, 0, 1, 0);
        if (matByName.mat_jet_body) matByName.mat_jet_body.color.set(p.body);
        if (matByName.mat_jet_belly) matByName.mat_jet_belly.color.set(p.belly);
        if (matByName.mat_jet_trim) matByName.mat_jet_trim.color.set(p.trim);
        if (matByName.mat_jet_nose) matByName.mat_jet_nose.color.set(p.nose);
        if (matByName.mat_jet_accent) matByName.mat_jet_accent.color.set(p.accent);
        if (matByName.mat_jet_thruster) {
            matByName.mat_jet_thruster.color.set(gx);
            setDayEmissive(matByName.mat_jet_thruster, gx, 0.35 + hv * 0.65);
            setNightEmissive(matByName.mat_jet_thruster, gx, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-15, 15] }
    }));

    // 1. Open-Bay Fuselage (identical 10-vertex topology across all stations)
    const fuseStations = [
        { z: -3.14 * S, prof: makeFuselageCockpitSection(0.18 * S, 1.44 * S, 1.44 * S, 1.18 * S, 0.08 * S, { closed: true, crownY: 1.48 * S }) },
        { z: -2.42 * S, prof: makeFuselageCockpitSection(0.42 * S, 1.54 * S, 1.54 * S, 1.02 * S, 0.16 * S, { closed: true, crownY: 1.60 * S }) },
        { z: -1.45 * S, prof: makeFuselageCockpitSection(0.68 * S, 1.62 * S, 1.62 * S, 0.88 * S, 0.30 * S, { closed: true, crownY: 1.68 * S }) },
        { z: -0.35 * S, prof: makeFuselageCockpitSection(0.74 * S, 1.62 * S, 1.62 * S, 0.88 * S, 0.38 * S, { closed: true, crownY: 1.68 * S }) },
        { z: L.cockpitRearZ - 0.08 * S, prof: makeFuselageCockpitSection(0.70 * S, L.beltlineY, L.beltlineY, 0.88 * S, L.cockpitHalfW, { closed: true, crownY: L.beltlineY + 0.14 * S }) },
        { z: L.cockpitRearZ, prof: makeFuselageCockpitSection(0.68 * S, L.beltlineY, L.cockpitFloorY, 0.88 * S, L.cockpitHalfW, { chineY: 1.24 * S }) },
        { z: (L.cockpitRearZ + L.cockpitFrontZ) * 0.5, prof: makeFuselageCockpitSection(0.64 * S, L.beltlineY, L.cockpitFloorY, 0.90 * S, L.cockpitHalfW, { chineY: 1.22 * S }) },
        { z: L.cockpitFrontZ, prof: makeFuselageCockpitSection(0.56 * S, L.beltlineY - 0.04 * S, L.cockpitFloorY + 0.04 * S, 0.94 * S, L.cockpitHalfW * 0.92, { chineY: 1.20 * S }) },
        { z: L.cockpitFrontZ + 0.08 * S, prof: makeFuselageCockpitSection(0.54 * S, L.beltlineY - 0.05 * S, L.beltlineY - 0.05 * S, 0.96 * S, L.cockpitHalfW * 0.84, { closed: true, crownY: L.beltlineY - 0.01 * S }) },
        { z: 2.38 * S, prof: makeFuselageCockpitSection(0.36 * S, 1.34 * S, 1.34 * S, 1.04 * S, 0.22 * S, { closed: true, crownY: 1.38 * S }) },
        { z: 2.98 * S, prof: makeFuselageCockpitSection(0.18 * S, 1.24 * S, 1.24 * S, 1.10 * S, 0.10 * S, { closed: true, crownY: 1.26 * S }) }
    ];
    const fusePts = fuseStations.map((st) => [0, 0, st.z]);
    const fuseMinZ = fuseStations[0].z;
    const fuseSpanZ = fuseStations[fuseStations.length - 1].z - fuseMinZ;
    const fuseLoftStations = fuseStations.map((st) => ({
        t: (st.z - fuseMinZ) / fuseSpanZ,
        profile: st.prof
    }));
    const fuselageGeo = makeLoftSurface(fusePts, fuseLoftStations, {
        tubularSeg: 32, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: false
    });
    const fuselageMesh = markNamedPart(makeMesh('fuselage_main', fuselageGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuselageGeo.dispose();

    // Radome Nose Cone & Pitot Tube
    const radomeGeo = makeLatheProfile([
        [0, 0], [0.20 * S, 0.01 * S], [0.16 * S, 0.16 * S], [0.09 * S, 0.34 * S], [0.025 * S, 0.44 * S], [0, 0.46 * S]
    ], 14);
    radomeGeo.rotateX(Math.PI * 0.5);
    const radome = markNamedPart(makeMesh('nose_radome', radomeGeo, matNose));
    radome.position.set(0, 1.18 * S, 2.92 * S);
    fuselagePivot.add(radome);
    radomeGeo.dispose();
    makeStrutBetween('nose_pitot_probe', [0, 1.18 * S, 3.32 * S], [0, 1.18 * S, 3.68 * S], [0.014 * S, 0.005 * S], matChrome, { parent: fuselagePivot, embed: 0.04 * S });

    // Ventral Keel Fairing (Belly contrast)
    const bellyKeel = makeMesh('fuselage_belly_keel', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.14 * S, 2.85 * S, 0.04 * S, 2, 2.4)), matBelly);
    bellyKeel.position.set(0, L.bellyY + 0.04 * S, -0.45 * S);
    fuselagePivot.add(bellyKeel);

    // 2. Single-Seat Fighter Cockpit, Bubble Canopy & Telescoping Hydraulic Piston
    const cockpit = buildAircraftCockpit('vtol_cockpit', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, tubDepth: L.tubDepth, hudColor: glowHex
    }, { trim: matTrim, interior: matTrim, seat: matSeat, accent: matAccent, glass: matHudGlass });

    const canopy = buildVehicleCanopy('vtol_canopy', fuselagePivot, {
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
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    // 3. Dorsal Spine & VTOL Lift-Fan Bay
    const spineGeo = makeLoftSurface(
        [[0, 1.62 * S, 0.04 * S], [0, 1.68 * S, -0.75 * S], [0, 1.62 * S, -1.75 * S], [0, 1.50 * S, -2.55 * S]],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.20 * S, scaleY: 0.36 * S },
            { t: 0.35, profile: 'd_trim', scaleX: 0.22 * S, scaleY: 0.38 * S },
            { t: 0.72, profile: 'd_trim', scaleX: 0.16 * S, scaleY: 0.28 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.09 * S, scaleY: 0.14 * S }
        ],
        { tubularSeg: 14, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    fuselagePivot.add(markNamedPart(makeMesh('dorsal_spine', spineGeo, matBody)));
    spineGeo.dispose();

    // Recessed Dorsal Lift-Fan Well & Articulated Louver Door
    const liftWell = makeMesh('vtol_lift_fan_well', makeRecessedPanel(0.64 * S, 0.12 * S, 0.78 * S, 0.055 * S, 0.075 * S, 0.012 * S, { upAxis: '+y' }), matTrim);
    liftWell.position.set(0, 1.80 * S, -0.52 * S);
    fuselagePivot.add(liftWell);

    const fanRotorPivot = mountPivotAtLocal('lift_fan_pivot', fuselagePivot, [0, 1.79 * S, -0.52 * S], {
        role: 'vtol_lift_fan', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: vtolHover > 0.05 ? 240 : 0, spinAxis: 'y' }
    });
    const fanHubGeo = makeLatheProfile([[0, -0.02 * S], [0.09 * S, -0.02 * S], [0.07 * S, 0.03 * S], [0, 0.04 * S]], 10);
    fanRotorPivot.add(makeMesh('lift_fan_hub', fanHubGeo, matSteel));
    fanHubGeo.dispose();
    const fanBladeGeo = makeRoundedBox(0.22 * S, 0.012 * S, 0.065 * S, 0.004 * S, 1, 2.4);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const blade = makeMesh(`lift_fan_blade_${i + 1}`, fanBladeGeo, matTitanium);
        blade.position.set(Math.cos(ang) * 0.15 * S, 0.005 * S, Math.sin(ang) * 0.15 * S);
        blade.rotation.set(0.24, -ang, 0);
        fanRotorPivot.add(blade);
    }
    fanBladeGeo.dispose();

    const liftDoorPivot = markNamedPart(mountPivotAtLocal('lift_door_pivot', fuselagePivot, [0, 1.86 * S, -0.90 * S], {
        role: 'vtol_intake_door', axes: ['x'], limitsDeg: { x: [-65, 0] }, defaultOpenRatio: vtolHover
    }));
    const liftDoorOffset = makeOffsetGroup(liftDoorPivot, 'lift_door_offset', { rot: [-vtolHover * 0.92, 0, 0] });
    const liftDoorMesh = makeMesh('vtol_lift_door', bakeConvexEdgeHighlight(makeRoundedBox(0.60 * S, 0.045 * S, 0.74 * S, 0.012 * S, 2, 2.4)), matBody);
    liftDoorMesh.position.set(0, 0.015 * S, 0.37 * S);
    liftDoorOffset.add(liftDoorMesh);

    // 4. Twin Harrier-Style Side Air Intakes & 4 Vectored-Thrust VTOL Nozzles
    const nozzleRimGeo = makeLatheProfile([
        [0, 0], [L.rNozzle * 0.86, 0], [L.rNozzle, 0.06 * S], [L.rNozzle * 0.92, 0.24 * S],
        [L.rNozzle * 0.76, 0.26 * S], [L.rNozzle * 0.70, 0.10 * S], [0, 0.08 * S]
    ], 14);
    nozzleRimGeo.rotateX(-Math.PI * 0.5);

    const nozzleCoreGeo = makeLatheProfile([
        [0, 0], [L.rNozzle * 0.62, 0], [L.rNozzle * 0.62, 0.04 * S], [0, 0.04 * S]
    ], 12);
    nozzleCoreGeo.rotateX(-Math.PI * 0.5);

    const thrusterSockets = [];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cowling = makeMesh(`intake_cowling_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.58 * S, 1.92 * S, 0.09 * S, 2, 2.4)), matBody);
        cowling.position.set(sgn * L.intakeX, L.intakeY, -0.10 * S);
        fuselagePivot.add(cowling);

        const intakeMouth = makeMesh(`intake_mouth_${side}`, makeRecessedPanel(0.36 * S, 0.44 * S, 0.14 * S, 0.036 * S, 0.10 * S, 0.012 * S, { upAxis: '+z' }), matTrim);
        intakeMouth.position.set(sgn * L.intakeX, L.intakeY, 0.84 * S);
        fuselagePivot.add(intakeMouth);

        const intakeLip = makeMesh(`intake_lip_${side}`, makeRoundedBox(0.38 * S, 0.46 * S, 0.06 * S, 0.018 * S, 2, 2.5), matAccent);
        intakeLip.position.set(sgn * L.intakeX, L.intakeY, 0.87 * S);
        fuselagePivot.add(intakeLip);

        const auxVent = makeMesh(`intake_aux_vent_${side}`, makeRecessedPanel(0.06 * S, 0.22 * S, 0.44 * S, 0.022 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        auxVent.position.set(sgn * (L.intakeX + 0.21 * S), L.intakeY + 0.04 * S, 0.48 * S);
        fuselagePivot.add(auxVent);

        mountSurfaceDecal(`decal_intake_warn_${side}`, cowling, intakeWarnMat, [0.34 * S, 0.16 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, offsetUV: [sgn * 0.46 * S, -0.14 * S]
        });

        const heatShield = makeMesh(`heat_shield_${side}`, makeRoundedBox(0.05 * S, 0.34 * S, 0.96 * S, 0.012 * S, 1, 2.5), matSteel);
        heatShield.position.set(sgn * 0.72 * S, L.nozzleY - 0.02 * S, -1.52 * S);
        fuselagePivot.add(heatShield);

        for (const [posTag, zNoz] of [['f', L.nozzleFrontZ], ['r', L.nozzleRearZ]]) {
            const nPivot = markNamedPart(mountPivotAtLocal(`nozzle_${posTag}${side}_pivot`, fuselagePivot, [sgn * L.nozzleX, L.nozzleY, zNoz], {
                role: 'vtol_vector_nozzle', axes: ['x'], limitsDeg: { x: [0, 95] }, defaultOpenRatio: vtolHover
            }));
            const nOffset = makeOffsetGroup(nPivot, `nozzle_${posTag}${side}_offset`, { rot: [vtolHover * Math.PI * 0.5, 0, 0] });
            const collar = makeMesh(`nozzle_collar_${posTag}${side}`, makeRoundedBox(0.24 * S, 0.34 * S, 0.36 * S, 0.05 * S, 2, 2.4), matTrim);
            collar.position.set(sgn * 0.04 * S, 0, -0.04 * S);
            const duct = makeMesh(`nozzle_duct_${posTag}${side}`, nozzleRimGeo, matTitanium);
            duct.position.set(sgn * 0.08 * S, 0, -0.16 * S);
            const core = makeMesh(`nozzle_core_${posTag}${side}`, nozzleCoreGeo, matThruster, false);
            core.position.set(sgn * 0.08 * S, 0, -0.34 * S);
            nOffset.add(collar, duct, core);
            thrusterSockets.push({ host: nOffset, pos: [sgn * 0.08 * S, 0, -0.44 * S] });
        }
    }
    nozzleRimGeo.dispose();
    nozzleCoreGeo.dispose();

    // 5. High-Mounted Swept Anhedral Wings, Ailerons & Wingtip Fairings
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingGeo = makeLoftSurface(
            [
                [sgn * L.wingRootX, L.wingRootY, L.wingRootZ],
                [sgn * (L.wingHalfSpan * 0.56), (L.wingRootY + L.wingTipY) * 0.52, -0.84 * S],
                [sgn * L.wingHalfSpan, L.wingTipY, L.wingTipZ]
            ],
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.22 * S, chord: 2.04 * S },
                { t: 0.5, profile: 'airfoil', thickness: 0.14 * S, chord: 1.38 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.075 * S, chord: 0.68 * S }
            ],
            { tubularSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side }
        );
        const wingMesh = markNamedPart(makeMesh(`main_wing_${side}`, wingGeo, matBody));
        fuselagePivot.add(wingMesh);
        wingGeo.dispose();

        // Wing upper roundel marking sized cleanly inside mid-wing chord
        mountSurfaceDecal(`decal_wing_roundel_${side}`, wingMesh, roundelDecalMat, [0.58 * S, 0.58 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005, offsetUV: [sgn * 0.12 * S, 0.10 * S]
        });

        // Articulated Aileron on outer trailing edge
        const ailX = sgn * (L.wingHalfSpan * 0.72);
        const ailY = L.wingRootY * 0.34 + L.wingTipY * 0.66 - 0.02 * S;
        const ailZ = -1.54 * S;
        const ailPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [ailX, ailY, ailZ], {
            role: 'wing_aileron', axes: ['x'], limitsDeg: { x: [-25, 25] }
        }));
        const ailOffset = makeOffsetGroup(ailPivot, `aileron_${side}_offset`, { rot: [0, -sgn * 0.26, -sgn * 0.08] });
        const ailBlade = makeMesh(`aileron_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.048 * S, 0.26 * S, 0.012 * S, 1, 2.4)), matBelly);
        ailBlade.position.set(0, 0, -0.13 * S);
        ailOffset.add(ailBlade);

        // Wingtip Outrigger Fairing & Navigation Light (Port +X Red, Starboard -X Green)
        const tipPod = makeMesh(`wingtip_pod_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.78 * S, 0.03 * S, 2, 2.5)), matTrim);
        tipPod.position.set(sgn * (L.wingHalfSpan + 0.02 * S), L.wingTipY - 0.01 * S, L.wingTipZ - 0.04 * S);
        const navLens = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.06 * S, 0.06 * S, 0.12 * S, 0.018 * S, 1, 2.6), sgn > 0 ? matNavRed : matNavGreen, false);
        navLens.position.set(sgn * (L.wingHalfSpan + 0.05 * S), L.wingTipY, L.wingTipZ + 0.26 * S);
        fuselagePivot.add(tipPod, navLens);

        // Swept Horizontal Tailplane
        const hStabGeo = makeLoftSurface(
            [[sgn * 0.28 * S, 1.34 * S, -2.56 * S], [sgn * 1.48 * S, 1.24 * S, -3.02 * S]],
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.10 * S, chord: 0.96 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.05 * S, chord: 0.44 * S }
            ],
            { tubularSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side }
        );
        fuselagePivot.add(makeMesh(`horiz_stab_${side}`, hStabGeo, matBody));
        hStabGeo.dispose();
    }

    // 6. Swept Vertical Tail Fin, Aligned Rudder & Reaction-Control Tail Stinger
    const vFinGeo = makeLoftSurface(
        [[0, L.finBaseY, L.finRootZ], [0, L.finTopY, L.finTipZ]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.16 * S, chord: 1.46 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.065 * S, chord: 0.62 * S }
        ],
        { tubularSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const vFinMesh = markNamedPart(makeMesh('vertical_tail_fin', vFinGeo, matBody));
    fuselagePivot.add(vFinMesh);
    vFinGeo.dispose();

    // Tail cap antenna pod
    const finCap = makeMesh('tail_fin_cap', makeRoundedBox(0.08 * S, 0.09 * S, 0.66 * S, 0.02 * S, 2, 2.5), matAccent);
    finCap.position.set(0, L.finTopY + 0.02 * S, L.finTipZ - 0.02 * S);
    fuselagePivot.add(finCap);

    // Tail decals sized <= 0.55 * mid-fin chord so zero leading-edge overhang
    for (const fFace of ['+x', '-x']) {
        mountSurfaceDecal(`decal_tail_${fFace === '+x' ? 'l' : 'r'}`, vFinMesh, tailDecalMat, [0.46 * S, 0.46 * S], {
            face: fFace, surfaceOffset: 0.005, offsetUV: [0, 0.04 * S]
        });
    }

    // Rudder aligned to vertical fin trailing-edge sweep angle
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, 2.12 * S, -3.14 * S], {
        role: 'tail_rudder', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [-0.20, 0, 0] });
    const rudderBlade = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 1.08 * S, 0.28 * S, 0.015 * S, 1, 2.4)), matBelly);
    rudderBlade.position.set(0, 0, -0.14 * S);
    rudderOffset.add(rudderBlade);

    // Tail Stinger & Strobe Beacon
    const tailBoomGeo = makeLatheProfile([[0, 0], [0.14 * S, 0], [0.10 * S, 0.34 * S], [0.05 * S, 0.48 * S], [0, 0.50 * S]], 12);
    tailBoomGeo.rotateX(-Math.PI * 0.5);
    const tailBoom = makeMesh('tail_rc_stinger', tailBoomGeo, matTrim);
    tailBoom.position.set(0, 1.32 * S, -3.08 * S);
    const tailStrobe = makeMesh('tail_strobe', makeRoundedBox(0.06 * S, 0.06 * S, 0.08 * S, 0.02 * S, 1, 2.6), matNavRed, false);
    tailStrobe.position.set(0, 1.36 * S, -3.56 * S);
    fuselagePivot.add(tailBoom, tailStrobe);
    tailBoomGeo.dispose();

    // 7. Hero Asymmetry: Port Refueling Probe (+X), Starboard FLIR Sensor Pod (-X) & Dorsal IFF Blade
    const probeBase = makeMesh('refuel_probe_housing', makeRoundedBox(0.11 * S, 0.12 * S, 0.48 * S, 0.028 * S, 2, 2.4), matTrim);
    probeBase.position.set(0.56 * S, 1.36 * S, 1.24 * S);
    fuselagePivot.add(probeBase);
    makeStrutBetween('refuel_probe_boom', [0.58 * S, 1.36 * S, 1.44 * S], [0.64 * S, 1.38 * S, 2.16 * S], [0.032 * S, 0.022 * S], matSteel, { parent: fuselagePivot, embed: 0.04 * S });
    const probeTipGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.034 * S, 0.06 * S], [0.018 * S, 0.12 * S], [0, 0.13 * S]], 10);
    probeTipGeo.rotateX(Math.PI * 0.5);
    const probeTip = makeMesh('refuel_probe_nozzle', probeTipGeo, matChrome);
    probeTip.position.set(0.64 * S, 1.38 * S, 2.14 * S);
    fuselagePivot.add(probeTip);
    probeTipGeo.dispose();

    const flirPod = makeMesh('flir_sensor_housing', makeRoundedBox(0.16 * S, 0.15 * S, 0.42 * S, 0.035 * S, 2, 2.4), matTrim);
    flirPod.position.set(-0.42 * S, 0.98 * S, 1.72 * S);
    const flirLens = makeMesh('flir_sensor_lens', makeRoundedBox(0.10 * S, 0.10 * S, 0.08 * S, 0.03 * S, 2, 2.6), matGlass);
    flirLens.position.set(-0.42 * S, 0.98 * S, 1.92 * S);
    const iffBlade = makeMesh('dorsal_iff_antenna', makeBeveledExtrude([[0, 0], [0.22 * S, 0], [0.10 * S, 0.24 * S], [-0.04 * S, 0.24 * S]], 0.026 * S, 0.005 * S, { axis: 'x' }), matTrim);
    iffBlade.position.set(-0.14 * S, 1.72 * S, -1.68 * S);
    fuselagePivot.add(flirPod, flirLens, iffBlade);

    // 8. Retractable Tricycle Landing Gear (Fork/Yoke + Axle Stubs: Zero Strut-Through-Tire Clipping)
    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, 0.94 * S, L.frontGearZ], {
        role: 'landing_gear_nose', axes: ['x'], limitsDeg: { x: [0, 88] }
    }));
    const frontOleoLen = 0.94 * S - (L.rWheelFront + 0.14 * S);
    makeStrutBetween('nose_gear_oleo', [0, 0.04 * S, 0], [0, -frontOleoLen, 0], [0.044 * S, 0.034 * S], matSteel, { parent: gearFrontPivot, embed: 0.02 * S });
    makeStrutBetween('nose_gear_brace', [0, 0.02 * S, -0.22 * S], [0, -frontOleoLen * 0.65, 0], 0.022 * S, matTrim, { parent: gearFrontPivot, embed: 0.02 * S });
    const noseYoke = makeMesh('nose_gear_yoke', makeRoundedBox(L.tireWFront + 0.09 * S, 0.055 * S, 0.075 * S, 0.012 * S, 1, 2.4), matTrim);
    noseYoke.position.set(0, -frontOleoLen, 0);
    gearFrontPivot.add(noseYoke);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`nose_fork_arm_${sgn > 0 ? 'l' : 'r'}`, [sgn * (L.tireWFront * 0.5 + 0.03 * S), -frontOleoLen, 0], [sgn * (L.tireWFront * 0.5 + 0.03 * S), -(0.94 * S - L.rWheelFront), 0], 0.020 * S, matChrome, { parent: gearFrontPivot, embed: 0.02 * S });
    }
    const taxiLamp = makeMesh('nose_taxi_light', makeRoundedBox(0.08 * S, 0.06 * S, 0.05 * S, 0.016 * S, 1, 2.6), matTaxiLight, false);
    taxiLamp.position.set(0, -frontOleoLen * 0.52, 0.055 * S);
    gearFrontPivot.add(taxiLamp);
    const wheelFrontPivot = mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, -(0.94 * S - L.rWheelFront), 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    });
    buildVehicleWheel('wheel_front', wheelFrontPivot, { scale: S, wheelR: L.rWheelFront, tireW: L.tireWFront, side: 'l', spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matAccent });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, 0.94 * S, L.mainGearZ], {
            role: 'landing_gear_main', axes: ['x'], limitsDeg: { x: [0, 88] }
        }));
        const dropY = 0.94 * S - L.rWheelMain;
        makeStrutBetween(`main_gear_oleo_${side}`, [0, 0.06 * S, 0], [0, -dropY, 0], [0.052 * S, 0.038 * S], matSteel, { parent: gPivot, embed: 0.02 * S });
        makeStrutBetween(`main_gear_brace_${side}`, [-sgn * 0.24 * S, 0.02 * S, 0.16 * S], [0, -dropY * 0.55, 0], 0.026 * S, matTrim, { parent: gPivot, embed: 0.02 * S });
        const axleOutX = sgn * (L.tireWMain * 0.5 + 0.055 * S);
        makeStrutBetween(`main_gear_axle_${side}`, [0, -dropY, 0], [axleOutX, -dropY, 0], 0.032 * S, matChrome, { parent: gPivot, embed: 0.02 * S });
        const bayDoor = makeMesh(`gear_bay_door_${side}`, makeRoundedBox(0.035 * S, 0.34 * S, 0.56 * S, 0.008 * S, 1, 2.4), matBelly);
        bayDoor.position.set(-sgn * 0.16 * S, -0.14 * S, 0);
        bayDoor.rotation.z = sgn * 0.22;
        gPivot.add(bayDoor);

        const wPivot = mountPivotAtLocal(`wheel_${side}_pivot`, gPivot, [axleOutX, -dropY, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        buildVehicleWheel(`wheel_${side}`, wPivot, { scale: S, wheelR: L.rWheelMain, tireW: L.tireWMain, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matAccent });
    }

    // 9. Structure Knob: Underwing Ordnance Pylons, Rocket Pods, Air-to-Air Missiles & Ventral Gun Pod
    if (hasOrdnancePods) {
        const gunPod = makeMesh('ventral_gun_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.18 * S, 1.56 * S, 0.045 * S, 2, 2.4)), matTrim);
        gunPod.position.set(0, L.bellyY - 0.06 * S, 0.02 * S);
        fuselagePivot.add(gunPod);
        makeStrutBetween('ventral_gun_barrel', [0, L.bellyY - 0.08 * S, 0.72 * S], [0, L.bellyY - 0.08 * S, 1.14 * S], [0.028 * S, 0.024 * S], matTitanium, { parent: fuselagePivot, embed: 0.04 * S });

        const rocketPodGeo = makeLatheProfile([
            [0, 0], [0.10 * S, 0.02 * S], [0.125 * S, 0.14 * S], [0.125 * S, 0.94 * S], [0.095 * S, 1.06 * S], [0, 1.08 * S]
        ], 12);
        rocketPodGeo.rotateX(Math.PI * 0.5);

        const missileBodyGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.056 * S, 0.10 * S], [0.056 * S, 1.18 * S], [0.036 * S, 1.34 * S], [0, 1.40 * S]
        ], 10);
        missileBodyGeo.rotateX(Math.PI * 0.5);

        const pylonShape = [[0, 0], [0.68 * S, 0], [0.54 * S, -0.22 * S], [0.06 * S, -0.22 * S]];
        const pylonGeo = makeBeveledExtrude(pylonShape, 0.055 * S, 0.008 * S, { axis: 'x' });
        const finGeo = makeRoundedBox(0.18 * S, 0.012 * S, 0.14 * S, 0.003 * S, 1, 2.2);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            // Inner Pylon + Rocket Pod
            const inX = sgn * Math.min(1.42 * S, L.wingHalfSpan * 0.48);
            const inY = 1.44 * S;
            const inZ = -0.96 * S;
            const pylonIn = makeMesh(`pylon_inner_${side}`, pylonGeo, matBelly);
            pylonIn.position.set(inX, inY, inZ);
            const rPod = makeMesh(`rocket_pod_${side}`, rocketPodGeo, matTrim);
            rPod.position.set(inX, inY - 0.30 * S, inZ - 0.16 * S);
            const rBand = makeMesh(`rocket_pod_band_${side}`, makeRoundedBox(0.255 * S, 0.255 * S, 0.14 * S, 0.06 * S, 1, 2.4), matAccent);
            rBand.position.set(inX, inY - 0.30 * S, inZ + 0.56 * S);
            fuselagePivot.add(pylonIn, rPod, rBand);

            // Outer Pylon + Air-to-Air Missile
            const outX = sgn * Math.min(2.08 * S, L.wingHalfSpan * 0.72);
            const outY = 1.38 * S;
            const outZ = -1.32 * S;
            const pylonOut = makeMesh(`pylon_outer_${side}`, pylonGeo, matBelly);
            pylonOut.position.set(outX, outY, outZ);
            const missile = makeMesh(`aam_missile_${side}`, missileBodyGeo, matBelly);
            missile.position.set(outX, outY - 0.27 * S, outZ - 0.22 * S);
            const finH = makeMesh(`aam_fin_h_${side}`, finGeo, matAccent);
            finH.position.set(outX, outY - 0.27 * S, outZ - 0.10 * S);
            const finV = makeMesh(`aam_fin_v_${side}`, finGeo, matAccent);
            finV.position.set(outX, outY - 0.27 * S, outZ - 0.10 * S);
            finV.rotation.z = Math.PI * 0.5;
            fuselagePivot.add(pylonOut, missile, finH, finV);
        }
        rocketPodGeo.dispose();
        missileBodyGeo.dispose();
        pylonGeo.dispose();
        finGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    for (let i = 0; i < thrusterSockets.length; i++) {
        addSocket(`thruster_fx_${i + 1}`, thrusterSockets[i].host, thrusterSockets[i].pos, [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    addSocket('wing_hardpoint_l', fuselagePivot, [L.wingHalfSpan * 0.52, 1.18 * S, -0.78 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'projectile'] });
    addSocket('wing_hardpoint_r', fuselagePivot, [-L.wingHalfSpan * 0.52, 1.18 * S, -0.78 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'projectile'] });

    addCollider({ name: 'col_fuselage', type: 'box', parentNode: fuselagePivot, center: [0, 1.24 * S, 0.05 * S], halfExtents: [0.92 * S, 0.72 * S, 3.22 * S], layer: 'vehicle' });
    addCollider({ name: 'col_wing_l', type: 'box', parentNode: fuselagePivot, center: [L.wingHalfSpan * 0.54, 1.46 * S, -0.92 * S], rot: [0, -0.34, -0.08], halfExtents: [L.wingHalfSpan * 0.46, 0.16 * S, 0.74 * S], layer: 'vehicle' });
    addCollider({ name: 'col_wing_r', type: 'box', parentNode: fuselagePivot, center: [-L.wingHalfSpan * 0.54, 1.46 * S, -0.92 * S], rot: [0, 0.34, 0.08], halfExtents: [L.wingHalfSpan * 0.46, 0.16 * S, 0.74 * S], layer: 'vehicle' });
    addCollider({ name: 'col_tail_fin', type: 'box', parentNode: fuselagePivot, center: [0, 2.18 * S, -2.74 * S], halfExtents: [0.14 * S, 0.68 * S, 0.66 * S], layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rWheelMain.toFixed(4)),
            wheelbase: Number((L.frontGearZ - L.mainGearZ).toFixed(4))
        }
    });
}