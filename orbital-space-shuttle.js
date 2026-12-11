// Asset: orbital_space_shuttle | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-Root Fuselage Hierarchy
// Features: Openable Payload Bay, Optional Gold-Foil Satellite & Port RMS Arm, Retractable Tricycle Gear, 3x SSME + 2x OMS Pods

export const meta = {
    id: 'orbital_space_shuttle',
    name: 'Orbital Space Shuttle',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'flyable_spacecraft', 'openable_payload_bay', 'retractable_gear'],
    sceneTags: ['space', 'shuttle', 'orbiter', 'spacecraft', 'aircraft', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_ceramic', options: ['nasa_ceramic', 'polar_explorer', 'orbital_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.2 },
        hasPayloadSatellite: { type: 'boolean', group: 'structure', default: true },
        bayOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ceramic Orbiter',
            values: { colorway: 'nasa_ceramic', accentColor: '', wingSpan: 4.6, hasPayloadSatellite: true, bayOpen: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Recon',
            values: { colorway: 'polar_explorer', accentColor: '', wingSpan: 4.0, hasPayloadSatellite: false, bayOpen: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Deploy Bay Open',
            values: { colorway: 'nasa_ceramic', accentColor: '', wingSpan: 5.2, hasPayloadSatellite: true, bayOpen: 0.85, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Orbital Burn',
            values: { colorway: 'orbital_stealth', accentColor: '#00E5FF', wingSpan: 4.8, hasPayloadSatellite: true, bayOpen: 0.6, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Explorer Empty Bay',
            values: { colorway: 'polar_explorer', accentColor: '#FF9E2C', wingSpan: 4.4, hasPayloadSatellite: false, bayOpen: 0.9, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_launch_pad', 'lunar_rover_explorer', 'orbital_space_station_module', 'astronaut_eva_commander'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeFuselageCockpitSection, makeLoftSurface, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        buildVehicleWheel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nasa_ceramic', 'polar_explorer', 'orbital_stealth'], 'nasa_ceramic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanVal = clamp(options.wingSpan, 4.0, 5.2, 4.6);
    const hasPayloadSatellite = options.hasPayloadSatellite !== undefined ? Boolean(options.hasPayloadSatellite) : true;
    const bayOpen = clamp(options.bayOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanVal, hasPayloadSatellite, bayOpen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nasa_ceramic: {
            hull: '#EEF3F8', tile: '#242830', stripe: '#2F6FD6',
            metal: '#B4C0CC', darkMetal: '#39404A', gold: '#D8A43C',
            thrust: '#00E5FF', cabinGlow: '#FF9E2C'
        },
        polar_explorer: {
            hull: '#F4F7FA', tile: '#2B313B', stripe: '#D94E2A',
            metal: '#C2CCD6', darkMetal: '#3E4652', gold: '#E0AC42',
            thrust: '#FF9E2C', cabinGlow: '#00E5FF'
        },
        orbital_stealth: {
            hull: '#343C48', tile: '#1B1F26', stripe: '#4F5D73',
            metal: '#8A96A6', darkMetal: '#262B34', gold: '#CFA044',
            thrust: '#00E5FF', cabinGlow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_ceramic;
    const thrustHex = resolveHex(accentColor, pal.thrust);
    const cabinHex = resolveHex(accentColor, pal.cabinGlow);

    const L = strictLayout({
        S,
        fuseLen: 6.20 * S,
        fuseHalfW: 0.72 * S,
        bellyY: 0.68 * S,
        bayDeckY: 1.66 * S,
        bayFloorY: 0.96 * S,
        bayHalfW: 0.56 * S,
        bayRearZ: -1.62 * S,
        bayFrontZ: 0.96 * S,
        bayLen: 2.58 * S,
        bayMidZ: -0.33 * S,
        wingSpan: wingSpanVal * S,
        wingHalfSpan: wingSpanVal * 0.5 * S,
        rWheel: 0.24 * S,
        tireW: 0.17 * S,
        rNoseWheel: 0.18 * S,
        noseTireW: 0.13 * S,
        mainGearX: 0.98 * S,
        mainGearZ: -0.82 * S,
        noseGearZ: 2.02 * S,
        tailBaseY: 1.84 * S,
        tailTopY: 3.62 * S,
        omsX: 0.64 * S,
        omsY: 1.56 * S,
        omsZ: -2.26 * S,
        rBell: 0.21 * S,
        hasPayloadSatellite
    });

    const matHull = makeMat('mat_shuttle_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.34, metalness: 0.08,
        hdrClearcoat: 0.45, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTile = makeMat('mat_shuttle_tile', 'secondary_trim', {
        color: pal.tile, roughness: 0.84, metalness: 0.04,
        microKind: 'carbon_weave', weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_shuttle_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.42, metalness: 0.10
    });
    const matMetal = makeMat('mat_shuttle_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_shuttle_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGold = makeMat('mat_shuttle_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSolar = makeMat('mat_shuttle_solar', 'secondary_trim', {
        color: '#1E3A68', roughness: 0.18, metalness: 0.42, microKind: 'panel_lines'
    });
    const matTire = makeMat('mat_shuttle_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_shuttle_rim', 'metal_hardware', {
        color: '#C6D0DA', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_shuttle_glass', 'glass_clear', {
        color: '#6BBCE6', roughness: 0.08, metalness: 0.22,
        transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false
    });
    const matThruster = makeMat('mat_shuttle_thruster', 'emissive_core', {
        color: thrustHex, roughness: 0.12, metalness: 0.05,
        emissive: thrustHex, emissiveIntensity: nightMode ? 1.75 : 0.28,
        dayEmissive: thrustHex, dayEmissiveIntensity: 0.28,
        nightEmissive: thrustHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matCabinGlow = makeMat('mat_shuttle_cabin_glow', 'emissive_core', {
        color: cabinHex, roughness: 0.16, metalness: 0.04,
        emissive: cabinHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: cabinHex, dayEmissiveIntensity: 0.22,
        nightEmissive: cabinHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_shuttle_nav_red', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.04,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const decalWingMat = makeCanvasDecal('decal_shuttle_wing', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(34, 48, w - 68, 28);
        ctx.fillStyle = '#242830';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OV-101', w * 0.5, h * 0.52, w - 80);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.78);
        ctx.lineTo(w * 0.50, h * 0.68);
        ctx.lineTo(w * 0.78, h * 0.78);
        ctx.stroke();
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.05 });

    const decalTailMat = makeCanvasDecal('decal_shuttle_tail', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(28, 36, w - 56, 36);
        ctx.fillStyle = '#E04F33';
        ctx.fillRect(28, 86, w - 56, 18);
        ctx.fillStyle = '#242830';
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('01', w * 0.5, h * 0.66, w - 64);
    }, { width: 256, height: 256, roughness: 0.44, metalness: 0.05 });

    const decalHatchMat = makeCanvasDecal('decal_crew_hatch', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2D343E';
        ctx.beginPath();
        ctx.roundRect(24, 24, w - 48, h - 48, 42);
        ctx.fill();
        ctx.strokeStyle = '#D8A43C';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = '#7EC4E8';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, 42, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E04F33';
        ctx.fillRect(w * 0.34, h * 0.68, w * 0.32, 20);
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_ceramic;
        const tx = rHex(applied.accentColor, p.thrust);
        const cx = rHex(applied.accentColor, p.cabinGlow);
        if (matByName.mat_shuttle_hull) matByName.mat_shuttle_hull.color.set(p.hull);
        if (matByName.mat_shuttle_tile) matByName.mat_shuttle_tile.color.set(p.tile);
        if (matByName.mat_shuttle_stripe) matByName.mat_shuttle_stripe.color.set(p.stripe);
        if (matByName.mat_shuttle_metal) matByName.mat_shuttle_metal.color.set(p.metal);
        if (matByName.mat_shuttle_thruster) {
            matByName.mat_shuttle_thruster.color.set(tx);
            setDayEmissive(matByName.mat_shuttle_thruster, tx, 0.28);
            setNightEmissive(matByName.mat_shuttle_thruster, tx, 1.75);
        }
        if (matByName.mat_shuttle_cabin_glow) {
            matByName.mat_shuttle_cabin_glow.color.set(cx);
            setDayEmissive(matByName.mat_shuttle_cabin_glow, cx, 0.22);
            setNightEmissive(matByName.mat_shuttle_cabin_glow, cx, 1.35);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 18], z: [-25, 25] }
    }));

    // ---- 1. Primary Open-Bay Fuselage (Uniform 10-Vertex Topology) ----
    const fusePath = [
        [0, 0, -2.96 * S],
        [0, 0, -2.15 * S],
        [0, 0, L.bayRearZ - 0.08 * S],
        [0, 0, L.bayRearZ],
        [0, 0, L.bayMidZ],
        [0, 0, L.bayFrontZ],
        [0, 0, L.bayFrontZ + 0.08 * S],
        [0, 0, 1.65 * S],
        [0, 0, 2.28 * S],
        [0, 0, 2.76 * S],
        [0, 0, 3.04 * S]
    ];
    const sAftEnd = makeFuselageCockpitSection(0.68 * S, 1.68 * S, 1.68 * S, L.bellyY + 0.04 * S, 0.44 * S, { closed: true, crownY: 1.88 * S, bellyWidthRatio: 0.90 });
    const sAftMid = makeFuselageCockpitSection(L.fuseHalfW, 1.68 * S, 1.68 * S, L.bellyY, 0.52 * S, { closed: true, crownY: 1.94 * S, bellyWidthRatio: 0.92 });
    const sBayRearBulk = makeFuselageCockpitSection(L.fuseHalfW, L.bayDeckY, L.bayDeckY, L.bellyY, L.bayHalfW, { closed: true, crownY: 1.96 * S, bellyWidthRatio: 0.94 });
    const sBayOpen = makeFuselageCockpitSection(L.fuseHalfW, L.bayDeckY, L.bayFloorY, L.bellyY, L.bayHalfW, { sillWidth: 0.14 * S, bellyWidthRatio: 0.94 });
    const sBayFrontBulk = makeFuselageCockpitSection(L.fuseHalfW, L.bayDeckY, L.bayDeckY, L.bellyY, L.bayHalfW, { closed: true, crownY: 2.02 * S, bellyWidthRatio: 0.94 });
    const sCabin = makeFuselageCockpitSection(0.68 * S, 1.72 * S, 1.72 * S, L.bellyY + 0.01 * S, 0.46 * S, { closed: true, crownY: 2.04 * S, bellyWidthRatio: 0.90 });
    const sBrow = makeFuselageCockpitSection(0.56 * S, 1.48 * S, 1.48 * S, L.bellyY + 0.05 * S, 0.36 * S, { closed: true, crownY: 1.66 * S, bellyWidthRatio: 0.84 });
    const sNoseMid = makeFuselageCockpitSection(0.36 * S, 1.24 * S, 1.24 * S, L.bellyY + 0.16 * S, 0.22 * S, { closed: true, crownY: 1.32 * S, bellyWidthRatio: 0.74 });
    const sNoseTip = makeFuselageCockpitSection(0.16 * S, 1.06 * S, 1.06 * S, 0.96 * S, 0.08 * S, { closed: true, crownY: 1.08 * S, bellyWidthRatio: 0.65 });

    const fuseStations = [
        { t: 0.00, profile: sAftEnd },
        { t: 0.135, profile: sAftMid },
        { t: 0.210, profile: sBayRearBulk },
        { t: 0.223, profile: sBayOpen },
        { t: 0.438, profile: sBayOpen },
        { t: 0.653, profile: sBayOpen },
        { t: 0.667, profile: sBayFrontBulk },
        { t: 0.768, profile: sCabin },
        { t: 0.873, profile: sBrow },
        { t: 0.953, profile: sNoseMid },
        { t: 1.00, profile: sNoseTip }
    ];
    const fuseGeo = makeLoftSurface(fusePath, fuseStations, {
        tubularSeg: 44, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const fuselageMesh = markNamedPart(makeMesh('shuttle_fuselage_main', fuseGeo, matHull));
    fuselagePivot.add(fuselageMesh);
    fuseGeo.dispose();

    // Black Carbon-Carbon Nose Cap & Forward RCS Thruster Nose Block
    const noseCapGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0.01 * S], [0.21 * S, 0.08 * S], [0.16 * S, 0.16 * S], [0.09 * S, 0.21 * S], [0, 0.23 * S]
    ], 16);
    noseCapGeo.rotateX(Math.PI * 0.5);
    const noseCap = markNamedPart(makeMesh('nose_rcc_cap', noseCapGeo, matTile));
    noseCap.position.set(0, 1.03 * S, 2.94 * S);
    fuselagePivot.add(noseCap);
    noseCapGeo.dispose();

    // TPS Thermal-Tile Belly Heat Shield (Stepped proud below belly for crisp 2-tone silhouette)
    const bellyShieldGeo = makeRoundedBox(L.fuseHalfW * 1.72, 0.08 * S, 4.90 * S, 0.03 * S, 2, 2.4);
    const bellyShield = makeMesh('tps_belly_heatshield', bellyShieldGeo, matTile);
    bellyShield.position.set(0, L.bellyY + 0.012 * S, -0.32 * S);
    fuselagePivot.add(bellyShield);
    bellyShieldGeo.dispose();

    // Forward RCS Thruster Ports (Left/Right Nose Cheeks)
    const rcsPortGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.045 * S], [0.018 * S, 0.045 * S], [0, 0.03 * S]], 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rcsPod = makeMesh(`fwd_rcs_pod_${tag}`, makeRoundedBox(0.08 * S, 0.14 * S, 0.34 * S, 0.02 * S, 2, 2.4), matTile);
        rcsPod.position.set(sgn * 0.44 * S, 1.18 * S, 2.52 * S);
        rcsPod.rotation.y = sgn * 0.28;
        const rcsNoz = makeMesh(`fwd_rcs_nozzle_${tag}`, rcsPortGeo, matDarkMetal);
        rcsNoz.position.set(sgn * 0.48 * S, 1.19 * S, 2.56 * S);
        rcsNoz.rotation.z = -sgn * Math.PI * 0.5;
        fuselagePivot.add(rcsPod, rcsNoz);
    }
    rcsPortGeo.dispose();

    // ---- 2. Flight Deck Wrap-Around Cockpit Windows & Illuminated Console ----
    const deckFrame = makeMesh('flight_deck_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.30 * S, 0.52 * S, 0.045 * S, 2, 2.4)), matTile);
    deckFrame.position.set(0, 1.67 * S, 1.96 * S);
    deckFrame.rotation.x = 0.42;
    fuselagePivot.add(deckFrame);

    const cabinCore = makeMesh('flight_deck_interior_glow', makeRoundedBox(0.84 * S, 0.16 * S, 0.36 * S, 0.02 * S, 1, 2.4), matCabinGlow, false);
    cabinCore.position.set(0, 1.66 * S, 1.95 * S);
    cabinCore.rotation.x = 0.42;
    fuselagePivot.add(cabinCore);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const frontPane = makeMesh(`cockpit_window_front_${tag}`, makeRoundedBox(0.32 * S, 0.18 * S, 0.04 * S, 0.015 * S, 1, 2.4), matGlass, false);
        frontPane.position.set(sgn * 0.21 * S, 1.69 * S, 2.18 * S);
        frontPane.rotation.set(0.42, sgn * 0.22, 0);
        const sidePane = makeMesh(`cockpit_window_side_${tag}`, makeRoundedBox(0.04 * S, 0.17 * S, 0.30 * S, 0.015 * S, 1, 2.4), matGlass, false);
        sidePane.position.set(sgn * 0.48 * S, 1.67 * S, 1.94 * S);
        sidePane.rotation.set(0.18, sgn * 0.16, -sgn * 0.22);
        fuselagePivot.add(frontPane, sidePane);
    }

    // Asymmetric Port-Side Crew Access Hatch Decal & Star-Tracker Optical Port
    mountSurfaceDecal('decal_port_crew_hatch', fuselageMesh, decalHatchMat, [0.36 * S, 0.36 * S], {
        face: '+x', offsetUV: [1.38 * S, -0.56 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto'
    });
    const starTracker = makeMesh('star_tracker_port', makeRecessedPanel(0.14 * S, 0.14 * S, 0.06 * S, 0.02 * S, 0.028 * S, 0.008 * S, { upAxis: '-x' }), matDarkMetal);
    starTracker.position.set(-0.62 * S, 1.48 * S, 1.54 * S);
    fuselagePivot.add(starTracker);

    // ---- 3. Payload Bay Interior, Airlock Hatch, Optional Gold-Foil Satellite & Port RMS Arm ----
    const bayFloorPlate = makeMesh('payload_bay_floor', makeRoundedBox(L.bayHalfW * 1.90, 0.045 * S, L.bayLen * 0.96, 0.012 * S, 1, 2.4), matDarkMetal);
    bayFloorPlate.position.set(0, L.bayFloorY + 0.02 * S, L.bayMidZ);
    fuselagePivot.add(bayFloorPlate);

    const airlockGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.24 * S, 0.18 * S], [0.20 * S, 0.22 * S], [0, 0.22 * S]
    ], 14);
    airlockGeo.rotateX(-Math.PI * 0.5);
    const airlockHatch = markNamedPart(makeMesh('bay_fwd_airlock', airlockGeo, matMetal));
    airlockHatch.position.set(0, L.bayFloorY + 0.32 * S, L.bayFrontZ - 0.02 * S);
    fuselagePivot.add(airlockHatch);
    airlockGeo.dispose();

    for (const zRib of [-1.20 * S, -0.34 * S, 0.52 * S]) {
        const cradle = makeMesh(`bay_cradle_${Math.round((zRib + 2) * 10)}`, makeRoundedBox(L.bayHalfW * 1.84, 0.08 * S, 0.08 * S, 0.014 * S, 1, 2.4), matMetal);
        cradle.position.set(0, L.bayFloorY + 0.07 * S, zRib);
        fuselagePivot.add(cradle);
    }

    for (const sgn of [-1, 1]) {
        const bayLamp = makeMesh(`bay_floodlight_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.04 * S, 0.05 * S, 0.22 * S, 0.01 * S, 1, 2.4), matCabinGlow, false);
        bayLamp.position.set(sgn * (L.bayHalfW - 0.025 * S), L.bayDeckY - 0.14 * S, L.bayFrontZ - 0.28 * S);
        fuselagePivot.add(bayLamp);
    }

    // Articulated Twin Payload Bay Doors (Hinged on Upper Sills, Opening Outward)
    const doorOpenRad = bayOpen * 1.92;
    const doorArchPts = [
        [0, 0, -L.bayLen * 0.495],
        [0, 0, 0],
        [0, 0, L.bayLen * 0.495]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const doorPivot = markNamedPart(mountPivotAtLocal(`bay_door_${side}_pivot`, fuselagePivot, [sgn * (L.bayHalfW + 0.06 * S), L.bayDeckY - 0.02 * S, L.bayMidZ], {
            role: 'payload_bay_door', order: 'XYZ', axes: ['z'],
            limitsDeg: side === 'l' ? { z: [-135, 0] } : { z: [0, 135] },
            defaultOpenRatio: bayOpen
        }));
        const doorOffset = makeOffsetGroup(doorPivot, `bay_door_${side}_offset`, { rot: [0, 0, -sgn * doorOpenRad] });

        const arcProf = [];
        const arcSegs = 8;
        const rDoor = L.bayHalfW + 0.06 * S;
        const thick = 0.048 * S;
        for (let i = 0; i <= arcSegs; i++) {
            const a = (i / arcSegs) * (Math.PI * 0.49);
            const lx = -sgn * (rDoor * (1 - Math.cos(a)));
            const ly = rDoor * 0.56 * Math.sin(a) + thick;
            arcProf.push([lx, ly]);
        }
        for (let i = arcSegs; i >= 0; i--) {
            const a = (i / arcSegs) * (Math.PI * 0.49);
            const lx = -sgn * ((rDoor - thick) * (1 - Math.cos(a)));
            const ly = (rDoor - thick) * 0.56 * Math.sin(a);
            arcProf.push([lx, ly]);
        }
        const doorGeo = makeLoftSurface(doorArchPts, [
            { t: 0, profile: arcProf }, { t: 0.5, profile: arcProf }, { t: 1, profile: arcProf }
        ], { tubularSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false });
        doorOffset.add(makeMesh(`bay_door_shell_${side}`, doorGeo, matHull));
        doorGeo.dispose();

        const radPanel = makeMesh(`bay_door_radiator_${side}`, makeRoundedBox(0.32 * S, 0.024 * S, L.bayLen * 0.84, 0.008 * S, 1, 2.4), matMetal);
        radPanel.position.set(-sgn * 0.24 * S, 0.22 * S, 0);
        radPanel.rotation.z = sgn * 0.42;
        doorOffset.add(radPanel);
    }

    // Optional Gold-Foil Orbital Satellite & Asymmetric Port RMS Robotic Arm
    if (L.hasPayloadSatellite) {
        const satGroup = makeGroup('orbital_satellite_payload');
        satGroup.position.set(0, L.bayFloorY + 0.40 * S, L.bayMidZ - 0.10 * S);
        fuselagePivot.add(satGroup);

        const satBusGeo = makeLatheProfile([
            [0, -0.28 * S], [0.24 * S, -0.28 * S], [0.26 * S, -0.22 * S],
            [0.26 * S, 0.22 * S], [0.24 * S, 0.28 * S], [0, 0.28 * S]
        ], 8);
        satBusGeo.rotateX(Math.PI * 0.5);
        satGroup.add(markNamedPart(makeMesh('satellite_kapton_bus', satBusGeo, matGold)));
        satBusGeo.dispose();

        const dishGeo = makeLatheProfile([
            [0, 0], [0.06 * S, 0.01 * S], [0.16 * S, 0.045 * S], [0.22 * S, 0.10 * S],
            [0.20 * S, 0.11 * S], [0.04 * S, 0.03 * S], [0, 0.02 * S]
        ], 14);
        const dish = makeMesh('satellite_comms_dish', dishGeo, matHull);
        dish.position.set(0, 0.25 * S, 0.08 * S);
        dish.rotation.x = 0.22;
        satGroup.add(dish);
        dishGeo.dispose();

        const feedHorn = makeMesh('satellite_dish_feed', makeRoundedBox(0.035 * S, 0.11 * S, 0.035 * S, 0.008 * S, 1, 2.4), matDarkMetal);
        feedHorn.position.set(0, 0.33 * S, 0.11 * S);
        satGroup.add(feedHorn);

        for (const sgn of [-1, 1]) {
            const wingPanel = makeMesh(`satellite_solar_wing_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.24 * S, 0.68 * S, 0.008 * S, 1, 2.4), matSolar);
            wingPanel.position.set(sgn * 0.29 * S, 0.02 * S, 0);
            satGroup.add(wingPanel);
        }
        makeStrutBetween('sat_mount_l', [-0.22 * S, -0.34 * S, 0], [-0.18 * S, -0.18 * S, 0], 0.028 * S, matMetal, { parent: satGroup });
        makeStrutBetween('sat_mount_r', [0.22 * S, -0.34 * S, 0], [0.18 * S, -0.18 * S, 0], 0.028 * S, matMetal, { parent: satGroup });

        // Asymmetric Port-Side Canadarm (RMS Grapple Boom)
        const rmsPivot = markNamedPart(mountPivotAtLocal('rms_arm_pivot', fuselagePivot, [L.bayHalfW - 0.05 * S, L.bayDeckY - 0.08 * S, L.bayFrontZ - 0.26 * S], {
            role: 'robotic_boom', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-45, 75], y: [-60, 45] }
        }));
        const rmsOffset = makeOffsetGroup(rmsPivot, 'rms_arm_offset', { rot: [bayOpen * 0.45, bayOpen * 0.22, 0] });
        makeStrutBetween('rms_upper_boom', [0, 0, 0], [-0.04 * S, 0.06 * S, -0.92 * S], 0.034 * S, matHull, { parent: rmsOffset });
        const rmsElbow = makeMesh('rms_elbow_joint', makeRoundedBox(0.085 * S, 0.085 * S, 0.11 * S, 0.018 * S, 1, 2.4), matDarkMetal);
        rmsElbow.position.set(-0.04 * S, 0.06 * S, -0.94 * S);
        rmsOffset.add(rmsElbow);
        makeStrutBetween('rms_lower_boom', [-0.04 * S, 0.06 * S, -0.94 * S], [-0.08 * S, 0.02 * S, -1.78 * S], 0.030 * S, matHull, { parent: rmsOffset });
        const rmsGrapple = makeMesh('rms_grapple_effector', makeRoundedBox(0.095 * S, 0.095 * S, 0.14 * S, 0.02 * S, 1, 2.4), matGold);
        rmsGrapple.position.set(-0.08 * S, 0.02 * S, -1.84 * S);
        rmsOffset.add(rmsGrapple);
        addSocket('claw_tip', rmsOffset, [-0.08 * S, 0.02 * S, -1.92 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });
    }

    // ---- 4. Double-Delta Wings, Black RCC Leading Edges & Articulated Elevons ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPts = [
            [sgn * (L.fuseHalfW - 0.12 * S), L.bellyY + 0.18 * S, -0.34 * S],
            [sgn * (L.fuseHalfW + 0.34 * S), L.bellyY + 0.17 * S, -0.84 * S],
            [sgn * (L.wingHalfSpan * 0.68), L.bellyY + 0.16 * S, -1.36 * S],
            [sgn * L.wingHalfSpan, L.bellyY + 0.17 * S, -1.74 * S]
        ];
        const wingStations = [
            { t: 0.00, profile: 'airfoil', thickness: 0.34 * S, chord: 3.36 * S },
            { t: 0.28, profile: 'airfoil', thickness: 0.25 * S, chord: 2.38 * S },
            { t: 0.68, profile: 'airfoil', thickness: 0.17 * S, chord: 1.38 * S },
            { t: 1.00, profile: 'airfoil', thickness: 0.10 * S, chord: 0.64 * S }
        ];
        const wingGeo = makeLoftSurface(wingPts, wingStations, {
            tubularSeg: 18, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side
        });
        const wingMesh = markNamedPart(makeMesh(`delta_wing_${side}`, wingGeo, matHull));
        fuselagePivot.add(wingMesh);
        wingGeo.dispose();

        // Black RCC Leading-Edge Heat Shield Strake
        makeStrutBetween(
            `wing_rcc_strake_inner_${side}`,
            [sgn * (L.fuseHalfW - 0.02 * S), L.bellyY + 0.16 * S, 1.30 * S],
            [sgn * (L.fuseHalfW + 0.36 * S), L.bellyY + 0.16 * S, 0.34 * S],
            [0.085 * S, 0.072 * S], matTile, { parent: fuselagePivot, embed: 0.03 * S }
        );
        makeStrutBetween(
            `wing_rcc_strake_outer_${side}`,
            [sgn * (L.fuseHalfW + 0.34 * S), L.bellyY + 0.16 * S, 0.35 * S],
            [sgn * L.wingHalfSpan, L.bellyY + 0.17 * S, -1.42 * S],
            [0.072 * S, 0.048 * S], matTile, { parent: fuselagePivot, embed: 0.03 * S }
        );

        // Wingtip Fairing & Navigation Strobe
        const tipCap = makeMesh(`wingtip_fairing_${side}`, makeRoundedBox(0.10 * S, 0.12 * S, 0.66 * S, 0.025 * S, 2, 2.4), matTile);
        tipCap.position.set(sgn * (L.wingHalfSpan + 0.02 * S), L.bellyY + 0.17 * S, -1.72 * S);
        const navLight = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.055 * S, 0.055 * S, 0.14 * S, 0.014 * S, 1, 2.4), side === 'l' ? matNavRed : matThruster, false);
        navLight.position.set(sgn * (L.wingHalfSpan + 0.06 * S), L.bellyY + 0.18 * S, -1.52 * S);
        fuselagePivot.add(tipCap, navLight);

        // Articulated Elevon Flap
        const elevonW = (L.wingHalfSpan - L.fuseHalfW - 0.14 * S);
        const elevonCenterX = sgn * (L.fuseHalfW + 0.08 * S + elevonW * 0.5);
        const aileronPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [elevonCenterX, L.bellyY + 0.16 * S, -2.02 * S], {
            role: 'control_surface', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 28] }
        }));
        const elevonMesh = makeMesh(`elevon_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(elevonW, 0.068 * S, 0.28 * S, 0.015 * S, 2, 2.4)), matTile);
        elevonMesh.position.set(0, 0, -0.14 * S);
        aileronPivot.add(elevonMesh);

        // Wing Livery Marking (Sized safely inside local chord)
        mountSurfaceDecal(`decal_wing_mark_${side}`, wingMesh, decalWingMat, [0.84 * S, 0.42 * S], {
            face: '+y', offsetUV: [-sgn * 0.06 * S, 0.28 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto'
        });
    }

    // ---- 5. Swept Vertical Tail Fin, Articulated Rudder, Twin OMS Pods & 3x SSME Cluster ----
    const tailPts = [
        [0, L.tailBaseY - 0.06 * S, -2.02 * S],
        [0, L.tailBaseY + 0.88 * S, -2.38 * S],
        [0, L.tailTopY, -2.74 * S]
    ];
    const tailStations = [
        { t: 0.00, profile: 'airfoil', thickness: 0.24 * S, chord: 1.56 * S },
        { t: 0.50, profile: 'airfoil', thickness: 0.17 * S, chord: 1.12 * S },
        { t: 1.00, profile: 'airfoil', thickness: 0.10 * S, chord: 0.66 * S }
    ];
    const tailGeo = makeLoftSurface(tailPts, tailStations, {
        tubularSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false
    });
    const tailFinMesh = markNamedPart(makeMesh('vertical_tail_fin', tailGeo, matHull));
    fuselagePivot.add(tailFinMesh);
    tailGeo.dispose();

    const tailCap = makeMesh('tail_top_cap', makeRoundedBox(0.11 * S, 0.06 * S, 0.66 * S, 0.02 * S, 1, 2.4), matTile);
    tailCap.position.set(0, L.tailTopY + 0.015 * S, -2.74 * S);
    fuselagePivot.add(tailCap);

    for (const faceSide of ['+x', '-x']) {
        mountSurfaceDecal(`decal_tail_${faceSide === '+x' ? 'l' : 'r'}`, tailFinMesh, decalTailMat, [0.46 * S, 0.46 * S], {
            face: faceSide, offsetUV: [0, 0.16 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto'
        });
    }

    // Articulated Rudder / Speedbrake Aligned to Swept Trailing Edge
    const rudderSweepRad = Math.atan2(-0.32 * S, L.tailTopY - L.tailBaseY);
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, (L.tailBaseY + L.tailTopY) * 0.5, -2.92 * S], {
        role: 'tail_rudder', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_sweep_offset', { rot: [rudderSweepRad, 0, 0] });
    const rudderGeo = makeBeveledExtrude([
        [0.0, -0.82 * S], [0.34 * S, -0.80 * S], [0.24 * S, 0.80 * S], [0.0, 0.82 * S]
    ], 0.08 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.02 * S });
    rudderGeo.rotateY(Math.PI);
    const rudderBlade = makeMesh('rudder_blade', rudderGeo, matTile);
    rudderOffset.add(rudderBlade);
    rudderGeo.dispose();

    // Twin OMS (Orbital Maneuvering System) Pods Flanking Tail Root
    const omsNozGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0.01 * S], [0.085 * S, 0.12 * S], [0.115 * S, 0.24 * S],
        [0.095 * S, 0.24 * S], [0.055 * S, 0.08 * S], [0, 0.05 * S]
    ], 14);
    omsNozGeo.rotateX(-Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const omsPod = makeMesh(`oms_pod_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.46 * S, 1.34 * S, 0.12 * S, 2, 2.3)), matHull);
        omsPod.position.set(sgn * L.omsX, L.omsY, L.omsZ);
        omsPod.rotation.z = -sgn * 0.24;
        const omsTrim = makeMesh(`oms_pod_trim_${side}`, makeRoundedBox(0.38 * S, 0.14 * S, 1.12 * S, 0.04 * S, 2, 2.4), matTile);
        omsTrim.position.set(sgn * (L.omsX + 0.06 * S), L.omsY - 0.10 * S, L.omsZ - 0.04 * S);
        const omsNoz = makeMesh(`oms_nozzle_${side}`, omsNozGeo, matDarkMetal);
        omsNoz.position.set(sgn * (L.omsX + 0.02 * S), L.omsY + 0.02 * S, L.omsZ - 0.64 * S);
        fuselagePivot.add(omsPod, omsTrim, omsNoz);
    }
    omsNozGeo.dispose();

    // Aft Engine Thrust Bulkhead, Body Flap & 3x SSME Main Engine Bells
    const aftBulkhead = makeMesh('aft_thrust_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.96 * S, 0.22 * S, 0.08 * S, 2, 2.4)), matTile);
    aftBulkhead.position.set(0, 1.24 * S, -2.92 * S);
    const bodyFlap = makeMesh('aft_body_flap', bakeConvexEdgeHighlight(makeRoundedBox(1.48 * S, 0.09 * S, 0.54 * S, 0.022 * S, 2, 2.4)), matTile);
    bodyFlap.position.set(0, L.bellyY + 0.05 * S, -3.14 * S);
    fuselagePivot.add(aftBulkhead, bodyFlap);

    const ssmeGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0.02 * S], [0.12 * S, 0.10 * S], [0.18 * S, 0.26 * S],
        [L.rBell, 0.44 * S], [L.rBell * 0.88, 0.44 * S], [0.14 * S, 0.24 * S], [0.08 * S, 0.09 * S], [0, 0.08 * S]
    ], 18);
    ssmeGeo.rotateX(-Math.PI * 0.5);
    const coreGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0.02 * S], [0.15 * S, 0.08 * S], [0, 0.08 * S]
    ], 12);
    coreGeo.rotateX(-Math.PI * 0.5);

    const ssmeOffsets = [
        [0, 1.50 * S, -2.98 * S],
        [0.33 * S, 1.04 * S, -2.98 * S],
        [-0.33 * S, 1.04 * S, -2.98 * S]
    ];
    for (const [idx, pos] of ssmeOffsets.entries()) {
        const bell = markNamedPart(makeMesh(`ssme_engine_bell_${idx + 1}`, ssmeGeo, matDarkMetal));
        bell.position.set(pos[0], pos[1], pos[2]);
        const glowCore = makeMesh(`ssme_plasma_core_${idx + 1}`, coreGeo, matThruster, false);
        glowCore.position.set(pos[0], pos[1], pos[2] - 0.16 * S);
        fuselagePivot.add(bell, glowCore);
        addSocket(`thruster_fx_${idx + 1}`, fuselagePivot, [pos[0], pos[1], pos[2] - 0.46 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    ssmeGeo.dispose();
    coreGeo.dispose();

    // ---- 6. Retractable Tricycle Landing Gear (Fork/Axle Clearance + Radial-AO Wheels) ----
    // Nose Gear (Retracts Aft/Upward)
    const nosePivotY = L.bellyY + 0.06 * S;
    const noseDropY = nosePivotY - L.rNoseWheel;
    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, nosePivotY, L.noseGearZ], {
        role: 'landing_gear', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 92] }
    }));
    makeStrutBetween('nose_oleo_strut', [0, 0.04 * S, 0], [0, -noseDropY + 0.12 * S, 0], [0.045 * S, 0.036 * S], matMetal, { parent: gearFrontPivot });
    makeStrutBetween('nose_drag_brace', [0, 0.02 * S, -0.22 * S], [0, -noseDropY * 0.55, 0], 0.024 * S, matDarkMetal, { parent: gearFrontPivot });
    makeStrutBetween('nose_fork_l', [0, -noseDropY + 0.12 * S, 0], [0.11 * S, -noseDropY, 0], 0.024 * S, matMetal, { parent: gearFrontPivot });
    makeStrutBetween('nose_fork_r', [0, -noseDropY + 0.12 * S, 0], [-0.11 * S, -noseDropY, 0], 0.024 * S, matMetal, { parent: gearFrontPivot });
    makeStrutBetween('nose_axle', [-0.11 * S, -noseDropY, 0], [0.11 * S, -noseDropY, 0], 0.024 * S, matDarkMetal, { parent: gearFrontPivot });

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, -noseDropY, 0], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('nose_wheel', wheelFrontPivot, {
        scale: S, wheelR: L.rNoseWheel, tireW: L.noseTireW, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matDarkMetal, caliper: matStripe });

    // Main Wing-Root Landing Gear (Left & Right, Retracting Forward/Upward)
    const mainPivotY = L.bellyY + 0.08 * S;
    const mainDropY = mainPivotY - L.rWheel;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, mainPivotY, L.mainGearZ], {
            role: 'landing_gear', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-92, 0] }
        }));
        const bayDoor = makeMesh(`gear_bay_door_${side}`, makeRoundedBox(0.035 * S, 0.28 * S, 0.44 * S, 0.008 * S, 1, 2.4), matTile);
        bayDoor.position.set(sgn * 0.15 * S, -0.14 * S, 0);
        gearPivot.add(bayDoor);

        makeStrutBetween(`main_oleo_${side}`, [0, 0.04 * S, 0], [0, -mainDropY + 0.04 * S, 0], [0.052 * S, 0.042 * S], matMetal, { parent: gearPivot });
        makeStrutBetween(`main_brace_${side}`, [-sgn * 0.18 * S, 0.02 * S, 0.16 * S], [0, -mainDropY * 0.56, 0], 0.026 * S, matDarkMetal, { parent: gearPivot });
        makeStrutBetween(`main_axle_${side}`, [0, -mainDropY, 0], [sgn * 0.13 * S, -mainDropY, 0], 0.032 * S, matDarkMetal, { parent: gearPivot });

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, gearPivot, [sgn * 0.11 * S, -mainDropY, 0], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`main_wheel_${side}`, wPivot, {
            scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matDarkMetal, caliper: matStripe });
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('driver_seat', fuselagePivot, [0, 1.36 * S, 1.72 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', fuselagePivot, [0, L.bayFloorY + 0.10 * S, L.bayMidZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_shuttle_fuselage', type: 'box', parentNode: fuselagePivot,
        center: [0, 1.24 * S, 0.02 * S], halfExtents: [L.fuseHalfW * 1.04, 0.72 * S, L.fuseLen * 0.49], layer: 'vehicle'
    });
    addCollider({
        name: 'col_wing_l', type: 'box', parentNode: fuselagePivot,
        center: [L.wingHalfSpan * 0.54, L.bellyY + 0.17 * S, -1.12 * S], rot: [0, -0.52, 0],
        halfExtents: [L.wingHalfSpan * 0.44, 0.18 * S, 0.92 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_wing_r', type: 'box', parentNode: fuselagePivot,
        center: [-L.wingHalfSpan * 0.54, L.bellyY + 0.17 * S, -1.12 * S], rot: [0, 0.52, 0],
        halfExtents: [L.wingHalfSpan * 0.44, 0.18 * S, 0.92 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_tail_fin', type: 'box', parentNode: fuselagePivot,
        center: [0, (L.tailBaseY + L.tailTopY) * 0.5, -2.42 * S],
        halfExtents: [0.16 * S, (L.tailTopY - L.tailBaseY) * 0.5, 0.68 * S], layer: 'vehicle'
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
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4))
        }
    });
}