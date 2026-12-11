// Asset: harrier_strike_jet | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | VTOL Strike Jet

export const meta = {
    id: 'harrier_strike_jet',
    name: 'Harrier Strike Jet',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'vtol_hover', 'openable_canopy'],
    sceneTags: ['aircraft', 'fighter_jet', 'vtol', 'military', 'strike_jet', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'naval_grey', options: ['naval_grey', 'desert_strike', 'royal_camo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        hasOrdnance: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Naval Strike', values: { colorway: 'naval_grey', accentColor: '', wingSpan: 5.6, hasOrdnance: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Clean Recon', values: { colorway: 'royal_camo', accentColor: '', wingSpan: 4.8, hasOrdnance: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Loadout Open', values: { colorway: 'naval_grey', accentColor: '', wingSpan: 6.4, hasOrdnance: true, openAmount: 0.75, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Sortie', values: { colorway: 'desert_strike', accentColor: '#00E5FF', wingSpan: 6.0, hasOrdnance: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Demo Open', values: { colorway: 'desert_strike', accentColor: '#FF9E2C', wingSpan: 5.2, hasOrdnance: false, openAmount: 0.5, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['carrier_deck_tractor', 'mobile_sam_launcher', 'aim9_sidewinder_rack', 'tactical_radar_van'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildVehicleWheel,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['naval_grey', 'desert_strike', 'royal_camo'], 'naval_grey');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 4.8, 6.4, 5.6);
    const hasOrdnance = options.hasOrdnance !== undefined ? Boolean(options.hasOrdnance) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, hasOrdnance, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        naval_grey: { body: '#6D7884', upper: '#525C68', radome: '#353C44', trim: '#2A3038', nozzle: '#484E56', accent: '#C93B4B', hud: '#00E5FF', stripe: '#EEF5FB' },
        desert_strike: { body: '#C4A882', upper: '#A48864', radome: '#3E3832', trim: '#2E2B27', nozzle: '#4C4742', accent: '#D47A2C', hud: '#FF9E2C', stripe: '#FFF6E5' },
        royal_camo: { body: '#556B58', upper: '#3D4F44', radome: '#2C3330', trim: '#252A2C', nozzle: '#444A50', accent: '#D4A24C', hud: '#00E5FF', stripe: '#E8E4D8' }
    };
    const pal = PALETTES[colorway] || PALETTES.naval_grey;
    const hudHex = resolveHex(accentColor, pal.hud);

    const L = strictLayout({
        S,
        zRear: -3.45 * S,
        zFront: 3.55 * S,
        fuselageLen: 7.0 * S,
        halfSpan: wingSpan * 0.5 * S,
        beltlineY: 1.48 * S,
        cockpitRearZ: 0.68 * S,
        cockpitFrontZ: 1.98 * S,
        cockpitW: 0.78 * S,
        rWheel: 0.26 * S,
        rNoseWheel: 0.20 * S,
        tireW: 0.16 * S,
        noseTireW: 0.12 * S,
        noseGearZ: 2.28 * S,
        mainGearZ: -0.62 * S,
        mainGearX: 0.62 * S,
        hasOrdnance: hasOrdnance ? 1 : 0
    });

    const matBody = makeMat('mat_jet_body', 'primary_surface', { color: pal.body, roughness: 0.46, metalness: 0.18, microKind: 'panel_lines' });
    const matUpper = makeMat('mat_jet_upper', 'primary_surface', { color: pal.upper, roughness: 0.50, metalness: 0.16, microKind: 'panel_lines' });
    const matRadome = makeMat('mat_jet_radome', 'secondary_trim', { color: pal.radome, roughness: 0.66, metalness: 0.08 });
    const matTrim = makeMat('mat_jet_trim', 'secondary_trim', { color: pal.trim, roughness: 0.74, metalness: 0.10, microKind: 'carbon_weave' });
    const matNozzle = makeMat('mat_jet_nozzle', 'metal_hardware', { color: pal.nozzle, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matChrome = makeMat('mat_jet_chrome', 'metal_hardware', { color: '#D0D8E0', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matAccent = makeMat('mat_jet_accent', 'cloth_accent', { color: pal.accent, roughness: 0.42, metalness: 0.10 });
    const matMissile = makeMat('mat_jet_missile', 'secondary_trim', { color: '#DCE3EA', roughness: 0.38, metalness: 0.12 });
    const matTire = makeMat('mat_jet_tire', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_jet_rim', 'metal_hardware', { color: '#B4BFC9', roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_jet_rotor', 'metal_hardware', { color: '#68707A', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_jet_caliper', 'primary_surface', { color: pal.accent, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_jet_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false });
    const matHudGlow = makeMat('mat_jet_hud', 'emissive_core', {
        color: hudHex, roughness: 0.12, metalness: 0.05,
        emissive: hudHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: hudHex, dayEmissiveIntensity: 0.35, nightEmissive: hudHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAfterburn = makeMat('mat_jet_exhaust_core', 'emissive_core', {
        color: '#FF7B29', roughness: 0.18, metalness: 0.05,
        emissive: '#FF6A1A', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF6A1A', dayEmissiveIntensity: 0.22, nightEmissive: '#FF6A1A', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavRed = makeMat('mat_jet_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.6 : 0.3,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.3, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_jet_nav_green', 'emissive_core', {
        color: '#22E57A', roughness: 0.14, metalness: 0.05,
        emissive: '#22E57A', emissiveIntensity: nightMode ? 1.6 : 0.3,
        dayEmissive: '#22E57A', dayEmissiveIntensity: 0.3, nightEmissive: '#22E57A', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });

    const tailCodeDecal = makeCanvasDecal('decal_tail_code', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.08, h * 0.16, w * 0.84, h * 0.10);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(w * 0.08, h * 0.28, w * 0.84, h * 0.05);
        ctx.fillStyle = '#1E232B';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VT-08', w * 0.5, h * 0.62, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.06, doubleSide: false });

    const roundelDecal = makeCanvasDecal('decal_wing_roundel', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx.fillStyle = '#2A3E5C';
        ctx.beginPath(); ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath(); ctx.arc(cx, cy, w * 0.29, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.accent;
        ctx.beginPath(); ctx.arc(cx, cy, w * 0.15, 0, Math.PI * 2); ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.46, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.naval_grey;
        const hx = rHex(applied.accentColor, p.hud);
        if (matByName.mat_jet_body) matByName.mat_jet_body.color.set(p.body);
        if (matByName.mat_jet_upper) matByName.mat_jet_upper.color.set(p.upper);
        if (matByName.mat_jet_radome) matByName.mat_jet_radome.color.set(p.radome);
        if (matByName.mat_jet_accent) matByName.mat_jet_accent.color.set(p.accent);
        if (matByName.mat_jet_caliper) matByName.mat_jet_caliper.color.set(p.accent);
        if (matByName.mat_jet_hud) {
            matByName.mat_jet_hud.color.set(hx);
            setDayEmissive(matByName.mat_jet_hud, hx, 0.35);
            setNightEmissive(matByName.mat_jet_hud, hx, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-18, 18] }
    }));

    const zToT = (z) => (z - L.zRear) / L.fuselageLen;
    const fuseStations = [
        { t: 0.0, profile: makeFuselageCockpitSection(0.14 * S, 1.24 * S, 1.24 * S, 1.04 * S, 0.05 * S, { closed: true, crownY: 1.32 * S }) },
        { t: zToT(-2.20 * S), profile: makeFuselageCockpitSection(0.36 * S, 1.38 * S, 1.38 * S, 0.90 * S, 0.16 * S, { closed: true, crownY: 1.50 * S }) },
        { t: zToT(-0.35 * S), profile: makeFuselageCockpitSection(0.54 * S, 1.48 * S, 1.48 * S, 0.82 * S, 0.32 * S, { closed: true, crownY: 1.60 * S }) },
        { t: zToT(L.cockpitRearZ - 0.08 * S), profile: makeFuselageCockpitSection(0.52 * S, L.beltlineY, L.beltlineY, 0.84 * S, 0.38 * S, { closed: true, crownY: 1.56 * S }) },
        { t: zToT(L.cockpitRearZ), profile: makeFuselageCockpitSection(0.51 * S, L.beltlineY, 1.00 * S, 0.84 * S, 0.38 * S) },
        { t: zToT(L.cockpitFrontZ), profile: makeFuselageCockpitSection(0.44 * S, L.beltlineY - 0.02 * S, 1.00 * S, 0.88 * S, 0.34 * S) },
        { t: zToT(L.cockpitFrontZ + 0.08 * S), profile: makeFuselageCockpitSection(0.43 * S, 1.44 * S, 1.44 * S, 0.89 * S, 0.30 * S, { closed: true, crownY: 1.48 * S }) },
        { t: zToT(2.92 * S), profile: makeFuselageCockpitSection(0.24 * S, 1.24 * S, 1.24 * S, 0.96 * S, 0.14 * S, { closed: true, crownY: 1.28 * S }) },
        { t: 1.0, profile: makeFuselageCockpitSection(0.06 * S, 1.09 * S, 1.09 * S, 1.02 * S, 0.03 * S, { closed: true, crownY: 1.11 * S }) }
    ];
    const fuseGeo = makeLoftSurface([[0, 0, L.zRear], [0, 0, L.zFront]], fuseStations, {
        tubularSeg: 32, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    const fuseMesh = markNamedPart(makeMesh('fuselage_body', fuseGeo, matBody));
    fuselagePivot.add(fuseMesh);
    fuseGeo.dispose();

    const radomeGeo = makeLatheProfile([[0, 0], [0.16 * S, 0.02 * S], [0.14 * S, 0.18 * S], [0.08 * S, 0.42 * S], [0.02 * S, 0.62 * S], [0, 0.64 * S]], 14);
    radomeGeo.rotateX(Math.PI * 0.5);
    const radome = markNamedPart(makeMesh('nose_radome', radomeGeo, matRadome));
    radome.position.set(0, 1.08 * S, L.zFront - 0.36 * S);
    fuselagePivot.add(radome);
    radomeGeo.dispose();

    const pitot = makeStrutBetween('nose_pitot_probe', [0, 1.08 * S, L.zFront + 0.20 * S], [0, 1.08 * S, L.zFront + 0.68 * S], [0.016 * S, 0.006 * S], matChrome, { parent: fuselagePivot });
    const flirPod = makeMesh('nose_flir_blister', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.12 * S, 0.34 * S, 0.03 * S, 2, 2.4)), matTrim);
    flirPod.position.set(0, 1.22 * S, 3.06 * S);
    const flirLens = makeMesh('nose_flir_lens', makeRoundedBox(0.10 * S, 0.06 * S, 0.04 * S, 0.012 * S, 1, 2.6), matHudGlow, false);
    flirLens.position.set(0, 1.22 * S, 3.23 * S);
    fuselagePivot.add(flirPod, flirLens);

    const cockpit = buildAircraftCockpit('harrier_cockpit', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ,
        cockpitRearZ: L.cockpitRearZ, cockpitW: L.cockpitW, tubDepth: 0.46 * S, hudColor: hudHex
    }, { trim: matTrim, tub: matTrim, seat: matRadome, accent: matAccent, glass: matGlass });

    const canopy = buildVehicleCanopy('harrier_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ,
        cockpitRearZ: L.cockpitRearZ, cockpitW: L.cockpitW,
        driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, hasRollArch: false, style: 'bubble'
    }, { glass: matGlass, trim: matTrim, frame: matTrim, body: matBody });

    buildTelescopingPiston(
        'canopy_actuator', fuselagePivot,
        [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost, canopy.pistonAnchorLocal,
        [0.018 * S, 0.011 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.2 }
    );

    const spineGeo = makeLoftSurface(
        [[0, L.beltlineY + 0.04 * S, L.cockpitRearZ + 0.04 * S], [0, L.beltlineY - 0.04 * S, -0.85 * S], [0, 1.32 * S, -2.55 * S]],
        [
            { t: 0, profile: 'd_trim', scaleX: 0.24 * S, scaleY: 0.36 * S },
            { t: 0.45, profile: 'd_trim', scaleX: 0.22 * S, scaleY: 0.40 * S },
            { t: 1, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.20 * S }
        ],
        { tubularSeg: 14, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    const spineMesh = markNamedPart(makeMesh('dorsal_spine', spineGeo, matUpper));
    fuselagePivot.add(spineMesh);
    spineGeo.dispose();

    const beacon = makeMesh('dorsal_strobe_light', makeRoundedBox(0.08 * S, 0.055 * S, 0.14 * S, 0.015 * S, 1, 2.4), matNavRed, false);
    beacon.position.set(0, 1.68 * S, -0.58 * S);
    const tailStinger = makeMesh('tail_rcs_stinger', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.52 * S, 0.025 * S, 2, 2.4)), matTrim);
    tailStinger.position.set(0, 1.15 * S, L.zRear - 0.18 * S);
    fuselagePivot.add(beacon, tailStinger);

    // Asymmetric Hero Details: Port-side (+X) In-Flight Refueling Probe & Starboard (-X) Blade Antenna
    const ifrFairing = makeMesh('ifr_probe_fairing_l', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.14 * S, 1.05 * S, 0.026 * S, 2, 2.4)), matUpper);
    ifrFairing.position.set(0.47 * S, 1.24 * S, 1.16 * S);
    const ifrTip = makeStrutBetween('ifr_probe_boom_l', [0.47 * S, 1.24 * S, 1.62 * S], [0.50 * S, 1.26 * S, 2.28 * S], [0.028 * S, 0.018 * S], matChrome, { parent: fuselagePivot });
    const uhfBlade = makeMesh('uhf_blade_antenna_r', bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.24 * S, 0.18 * S, 0.008 * S, 1, 2.4)), matTrim);
    uhfBlade.position.set(-0.24 * S, 1.56 * S, -1.62 * S);
    uhfBlade.rotation.z = 0.22;
    fuselagePivot.add(ifrFairing, uhfBlade);

    // Twin Elephant-Ear Harrier Side Air Intakes + 4 Pegasus VTOL Vectoring Nozzles
    const nozzleGeo = makeLatheProfile([[0, 0], [0.16 * S, 0.02 * S], [0.17 * S, 0.18 * S], [0.14 * S, 0.34 * S], [0.11 * S, 0.34 * S], [0.11 * S, 0.06 * S], [0, 0.04 * S]], 12);
    nozzleGeo.rotateX(-Math.PI * 0.5);
    const hotCoreGeo = makeLatheProfile([[0, 0], [0.095 * S, 0.01 * S], [0.08 * S, 0.14 * S], [0, 0.14 * S]], 10);
    hotCoreGeo.rotateX(-Math.PI * 0.5);

    const nozzleDefs = [
        ['fl', 1, -0.08 * S, 1.02 * S, false],
        ['fr', -1, -0.08 * S, 1.02 * S, false],
        ['rl', 1, -1.12 * S, 1.04 * S, true],
        ['rr', -1, -1.12 * S, 1.04 * S, true]
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const intakeBody = makeMesh(`air_intake_nacelle_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.56 * S, 1.44 * S, 0.08 * S, 2, 2.4)), matBody);
        intakeBody.position.set(sgn * 0.58 * S, 1.22 * S, 0.24 * S);
        const intakeMouth = makeMesh(`air_intake_mouth_${side}`, makeRecessedPanel(0.32 * S, 0.44 * S, 0.14 * S, 0.04 * S, 0.10 * S, 0.014 * S), matTrim);
        intakeMouth.position.set(sgn * 0.60 * S, 1.22 * S, 0.94 * S);
        const blowInPanel = makeMesh(`intake_blowin_doors_${side}`, makeRecessedPanel(0.06 * S, 0.24 * S, 0.54 * S, 0.022 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        blowInPanel.position.set(sgn * 0.78 * S, 1.24 * S, 0.42 * S);
        const heatShield = makeMesh(`nozzle_heat_shield_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.28 * S, 1.56 * S, 0.03 * S, 2, 2.5)), matNozzle);
        heatShield.position.set(sgn * 0.52 * S, 1.03 * S, -0.64 * S);
        fuselagePivot.add(intakeBody, intakeMouth, blowInPanel, heatShield);
    }

    for (const [nTag, sgn, nZ, nY, isHot] of nozzleDefs) {
        const nPivot = markNamedPart(mountPivotAtLocal(`nozzle_${nTag}_pivot`, fuselagePivot, [sgn * 0.62 * S, nY, nZ], {
            role: 'vtol_nozzle', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 95] }
        }));
        const nOffset = makeOffsetGroup(nPivot, `nozzle_${nTag}_offset`, { rot: [0.14, sgn * 0.08, 0] });
        const nHousing = makeMesh(`vtol_nozzle_${nTag}`, nozzleGeo, matNozzle);
        nHousing.position.set(0, 0, -0.02 * S);
        const nCollar = makeMesh(`vtol_collar_${nTag}`, makeRoundedBox(0.22 * S, 0.22 * S, 0.14 * S, 0.04 * S, 1, 2.5), matTrim);
        nCollar.position.set(-sgn * 0.06 * S, 0, 0.02 * S);
        nOffset.add(nHousing, nCollar);
        if (isHot) {
            const core = makeMesh(`vtol_hot_core_${nTag}`, hotCoreGeo, matAfterburn, false);
            core.position.set(0, 0, -0.18 * S);
            nOffset.add(core);
        }
        addSocket(`thruster_fx_${nTag}`, nOffset, [0, 0, -0.36 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    nozzleGeo.dispose();
    hotCoreGeo.dispose();

    // High-Mounted Swept Anhedral Main Wings, Outrigger Pods, Ailerons & Ordnance
    const missileBodyGeo = makeLatheProfile([[0, 0], [0.045 * S, 0.02 * S], [0.048 * S, 0.92 * S], [0.026 * S, 1.12 * S], [0, 1.16 * S]], 10);
    missileBodyGeo.rotateX(Math.PI * 0.5);
    const bombBodyGeo = makeLatheProfile([[0, 0], [0.065 * S, 0.06 * S], [0.095 * S, 0.28 * S], [0.095 * S, 0.74 * S], [0.055 * S, 0.94 * S], [0, 1.00 * S]], 10);
    bombBodyGeo.rotateX(Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingGeo = makeLoftSurface(
            [
                [sgn * 0.42 * S, 1.38 * S, -0.02 * S],
                [sgn * (L.halfSpan * 0.56), 1.24 * S, -0.58 * S],
                [sgn * L.halfSpan, 1.08 * S, -1.16 * S]
            ],
            [
                { t: 0, profile: 'airfoil', thickness: 0.15 * S, chord: 1.72 * S },
                { t: 0.56, profile: 'airfoil', thickness: 0.105 * S, chord: 1.10 * S },
                { t: 1, profile: 'airfoil', thickness: 0.065 * S, chord: 0.52 * S }
            ],
            { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        const wingMesh = markNamedPart(makeMesh(`main_wing_${side}`, wingGeo, matUpper));
        fuselagePivot.add(wingMesh);
        wingGeo.dispose();

        mountSurfaceDecal(`wing_roundel_${side}`, wingMesh, roundelDecal, [0.44 * S, 0.44 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto',
            offsetUV: [sgn * 0.14 * S, 0.04 * S]
        });

        // Wingtip Nav Light & Outrigger Pod
        const navLight = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.08 * S, 0.055 * S, 0.18 * S, 0.014 * S, 1, 2.5), sgn > 0 ? matNavRed : matNavGreen, false);
        navLight.position.set(sgn * (L.halfSpan + 0.01 * S), 1.08 * S, -1.14 * S);
        const outriggerPod = makeMesh(`outrigger_pod_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.15 * S, 0.68 * S, 0.036 * S, 2, 2.4)), matTrim);
        outriggerPod.position.set(sgn * (L.halfSpan * 0.66), 1.12 * S, -0.86 * S);
        fuselagePivot.add(navLight, outriggerPod);

        // Articulated Aileron
        const aileronPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [sgn * (L.halfSpan * 0.72), 1.18 * S, -1.32 * S], {
            role: 'control_surface', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-24, 24] }
        }));
        const aileronOff = makeOffsetGroup(aileronPivot, `aileron_${side}_offset`, { rot: [0, -sgn * 0.24, -sgn * 0.12] });
        const aileronBlade = makeMesh(`aileron_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.halfSpan * 0.34, 0.042 * S, 0.24 * S, 0.012 * S, 1, 2.6)), matBody);
        aileronBlade.position.set(0, 0, -0.10 * S);
        aileronOff.add(aileronBlade);

        // Underwing Ordnance Pylons + Missiles & Strike Bombs
        if (hasOrdnance) {
            const innerX = sgn * (L.halfSpan * 0.36);
            const outerX = sgn * (L.halfSpan * 0.56);
            const pylonIn = makeMesh(`pylon_inner_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.26 * S, 0.72 * S, 0.014 * S, 1, 2.5)), matTrim);
            pylonIn.position.set(innerX, 1.16 * S, -0.34 * S);
            const bomb = makeMesh(`strike_bomb_${side}`, bombBodyGeo, matUpper);
            bomb.position.set(innerX, 0.96 * S, -0.78 * S);
            const bombBand = makeMesh(`strike_bomb_band_${side}`, makeRoundedBox(0.195 * S, 0.195 * S, 0.08 * S, 0.04 * S, 1, 2.5), matAccent);
            bombBand.position.set(innerX, 0.96 * S, -0.08 * S);

            const pylonOut = makeMesh(`pylon_outer_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.22 * S, 0.62 * S, 0.012 * S, 1, 2.5)), matTrim);
            pylonOut.position.set(outerX, 1.11 * S, -0.62 * S);
            const missile = makeMesh(`aim9_missile_${side}`, missileBodyGeo, matMissile);
            missile.position.set(outerX, 0.96 * S, -1.16 * S);
            const finH = makeMesh(`aim9_fin_h_${side}`, makeRoundedBox(0.26 * S, 0.018 * S, 0.16 * S, 0.005 * S, 1, 2.6), matTrim);
            finH.position.set(outerX, 0.96 * S, -1.04 * S);
            const finV = makeMesh(`aim9_fin_v_${side}`, makeRoundedBox(0.018 * S, 0.26 * S, 0.16 * S, 0.005 * S, 1, 2.6), matTrim);
            finV.position.set(outerX, 0.96 * S, -1.04 * S);

            fuselagePivot.add(pylonIn, bomb, bombBand, pylonOut, missile, finH, finV);
        }

        // Anhedral Swept Horizontal Tailplanes & Elevators
        const hStabGeo = makeLoftSurface(
            [[sgn * 0.18 * S, 1.20 * S, -2.76 * S], [sgn * 1.38 * S, 0.96 * S, -3.32 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.08 * S, chord: 0.86 * S },
                { t: 1, profile: 'airfoil', thickness: 0.045 * S, chord: 0.36 * S }
            ],
            { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        const hStab = markNamedPart(makeMesh(`horiz_stab_${side}`, hStabGeo, matUpper));
        fuselagePivot.add(hStab);
        hStabGeo.dispose();

        const elevPivot = markNamedPart(mountPivotAtLocal(`elevator_${side}_pivot`, fuselagePivot, [sgn * 0.78 * S, 1.08 * S, -3.34 * S], {
            role: 'control_surface', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 22] }
        }));
        const elevOff = makeOffsetGroup(elevPivot, `elevator_${side}_offset`, { rot: [0, -sgn * 0.28, -sgn * 0.18] });
        const elevBlade = makeMesh(`elevator_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.036 * S, 0.20 * S, 0.010 * S, 1, 2.6)), matBody);
        elevBlade.position.set(0, 0, -0.08 * S);
        elevOff.add(elevBlade);
    }
    missileBodyGeo.dispose();
    bombBodyGeo.dispose();

    // Ventral Twin 25mm ADEN Gun Pods (Toggled by hasOrdnance)
    if (hasOrdnance) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const gunPod = makeMesh(`ventral_gun_pod_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.15 * S, 1.28 * S, 0.034 * S, 2, 2.4)), matTrim);
            gunPod.position.set(sgn * 0.24 * S, 0.79 * S, -0.22 * S);
            const barrel = makeStrutBetween(`gun_barrel_${side}`, [sgn * 0.24 * S, 0.79 * S, 0.38 * S], [sgn * 0.24 * S, 0.79 * S, 0.66 * S], 0.022 * S, matNozzle, { parent: fuselagePivot });
            fuselagePivot.add(gunPod);
        }
        addSocket('turret_muzzle', fuselagePivot, [0.24 * S, 0.79 * S, 0.68 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    }

    // Swept Vertical Tail Fin, RWR Pod & Aligned Rudder
    const vFinGeo = makeLoftSurface(
        [[0, 1.26 * S, -2.35 * S], [0, 2.04 * S, -2.74 * S], [0, 2.74 * S, -3.12 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.13 * S, chord: 1.44 * S },
            { t: 0.52, profile: 'airfoil', thickness: 0.095 * S, chord: 0.96 * S },
            { t: 1, profile: 'airfoil', thickness: 0.065 * S, chord: 0.56 * S }
        ],
        { tubularSeg: 12, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const vFinMesh = markNamedPart(makeMesh('vertical_tail_fin', vFinGeo, matUpper));
    fuselagePivot.add(vFinMesh);
    vFinGeo.dispose();

    const rwrPod = makeMesh('tail_rwr_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.64 * S, 0.03 * S, 2, 2.4)), matRadome);
    rwrPod.position.set(0, 2.74 * S, -3.14 * S);
    fuselagePivot.add(rwrPod);

    mountSurfaceDecal('tail_code_l', vFinMesh, tailCodeDecal, [0.46 * S, 0.23 * S], { face: '+x', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [-0.04 * S, 0.06 * S] });
    mountSurfaceDecal('tail_code_r', vFinMesh, tailCodeDecal, [0.46 * S, 0.23 * S], { face: '-x', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0.04 * S, 0.06 * S] });

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, 1.98 * S, -3.18 * S], {
        role: 'control_surface', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-26, 26] }
    }));
    const rudderOff = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [-0.28, 0, 0] });
    const rudderBlade = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 1.18 * S, 0.24 * S, 0.012 * S, 1, 2.6)), matBody);
    rudderBlade.position.set(0, 0, -0.10 * S);
    rudderOff.add(rudderBlade);

    // Tricycle Landing Gear (Zero Tire-Strut Clipping, Upward Retraction Pivots)
    const noseGearPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, 0.90 * S, L.noseGearZ], {
        role: 'landing_gear', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 92] }
    }));
    const noseDrop = 0.90 * S - L.rNoseWheel;
    makeStrutBetween('nose_oleo_upper', [0, 0.04 * S, 0], [0, -noseDrop * 0.56, 0], 0.044 * S, matTrim, { parent: noseGearPivot });
    makeStrutBetween('nose_oleo_piston', [0, -noseDrop * 0.48, 0], [0, -noseDrop + 0.14 * S, 0], 0.030 * S, matChrome, { parent: noseGearPivot });
    const noseForkCrown = makeMesh('nose_fork_crown', makeRoundedBox(0.20 * S, 0.06 * S, 0.08 * S, 0.014 * S, 1, 2.5), matTrim);
    noseForkCrown.position.set(0, -noseDrop + 0.14 * S, 0);
    const taxiLight = makeMesh('nose_taxi_light', makeRoundedBox(0.08 * S, 0.06 * S, 0.04 * S, 0.012 * S, 1, 2.5), matHudGlow, false);
    taxiLight.position.set(0, -noseDrop * 0.42, 0.055 * S);
    noseGearPivot.add(noseForkCrown, taxiLight);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`nose_fork_tine_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.085 * S, -noseDrop + 0.14 * S, 0], [sgn * 0.085 * S, -noseDrop, 0], 0.018 * S, matTrim, { parent: noseGearPivot });
    }
    makeStrutBetween('nose_wheel_axle', [-0.095 * S, -noseDrop, 0], [0.095 * S, -noseDrop, 0], 0.022 * S, matChrome, { parent: noseGearPivot });
    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', noseGearPivot, [0, -noseDrop, 0], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, { scale: S, wheelR: L.rNoseWheel, tireW: L.noseTireW, side: 'l', spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    const mainDrop = 0.86 * S - L.rWheel;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, 0.86 * S, L.mainGearZ], {
            role: 'landing_gear', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-88, 0] }
        }));
        makeStrutBetween(`main_oleo_upper_${side}`, [0, 0.04 * S, 0], [0, -mainDrop * 0.58, 0], 0.052 * S, matTrim, { parent: gPivot });
        makeStrutBetween(`main_oleo_piston_${side}`, [0, -mainDrop * 0.50, 0], [0, -mainDrop, 0], 0.034 * S, matChrome, { parent: gPivot });
        makeStrutBetween(`main_drag_brace_${side}`, [0, -mainDrop * 0.45, 0], [-sgn * 0.18 * S, 0.02 * S, 0.24 * S], 0.024 * S, matTrim, { parent: gPivot });
        makeStrutBetween(`main_axle_stub_${side}`, [0, -mainDrop, 0], [sgn * 0.14 * S, -mainDrop, 0], 0.028 * S, matChrome, { parent: gPivot });
        const gearDoor = makeMesh(`main_gear_door_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.46 * S, 0.34 * S, 0.008 * S, 1, 2.5)), matBody);
        gearDoor.position.set(sgn * 0.12 * S, -0.20 * S, 0.04 * S);
        gPivot.add(gearDoor);

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, gPivot, [sgn * 0.14 * S, -mainDrop, 0], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    }

    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });

    addAutoCollider(fuselagePivot, { name: 'col_harrier_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addCollider({
            name: `col_harrier_wing_${side}`, type: 'box', parentNode: fuselagePivot, layer: 'vehicle',
            center: [sgn * (L.halfSpan * 0.54), 1.22 * S, -0.62 * S],
            rot: [0, -sgn * 0.36, -sgn * 0.12],
            halfExtents: [L.halfSpan * 0.48, 0.12 * S, 0.58 * S]
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { wingSpan: Number((L.halfSpan * 2).toFixed(4)), wheelRadius: Number(L.rWheel.toFixed(4)) }
    });
}