// Asset: scifi_dropship | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Tactical VTOL Sci-Fi Dropship with openable cockpit canopy, rear boarding ramp,
// tilting wingtip thruster nacelles, tricycle landing gear, and optional dorsal turret.

export const meta = {
    id: 'scifi_dropship',
    name: 'Vanguard VTOL Dropship',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_canopy', 'vtol_thrusters', 'boarding_ramp'],
    sceneTags: ['scifi', 'spaceship', 'dropship', 'aircraft', 'vtol', 'military', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_slate', options: ['orbital_slate', 'vanguard_white', 'desert_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fuselageLength: { type: 'number', group: 'proportion', default: 5.8, min: 5.2, max: 6.6, step: 0.2 },
        hasDorsalTurret: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Patrol', values: { colorway: 'orbital_slate', accentColor: '', fuselageLength: 5.8, hasDorsalTurret: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Shuttle', values: { colorway: 'vanguard_white', accentColor: '', fuselageLength: 5.2, hasDorsalTurret: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Assault Open', values: { colorway: 'orbital_slate', accentColor: '', fuselageLength: 6.6, hasDorsalTurret: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Drop Ops', values: { colorway: 'orbital_slate', accentColor: '#00E5FF', fuselageLength: 6.0, hasDorsalTurret: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dune Transport Open', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', fuselageLength: 5.6, hasDorsalTurret: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_landing_pad', 'space_cargo_rover', 'exo_marine_trooper', 'orbital_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildElevatedTurret, buildVehicleWheel,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_slate', 'vanguard_white', 'desert_sand'], 'orbital_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fuselageLength = clamp(options.fuselageLength, 5.2, 6.6, 5.8);
    const hasDorsalTurret = options.hasDorsalTurret !== undefined ? Boolean(options.hasDorsalTurret) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, fuselageLength, hasDorsalTurret, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_slate: { hull: '#465160', hullSec: '#2A313C', trim: '#1F242D', accent: '#E68A2E', glow: '#00E5FF', metal: '#A6B2C0' },
        vanguard_white: { hull: '#DCE5EE', hullSec: '#394657', trim: '#232933', accent: '#C93B4B', glow: '#00E5FF', metal: '#B8C4D0' },
        desert_sand: { hull: '#B99B72', hullSec: '#584B3E', trim: '#2A2521', accent: '#D47B2C', glow: '#FF9E2C', metal: '#9AA3AD' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const len = fuselageLength * S;
    const halfL = len * 0.5;
    const L = strictLayout({
        S,
        length: len,
        halfL,
        wingSpan: 5.8 * S,
        halfSpan: 2.9 * S,
        bellyY: 0.88 * S,
        beltlineY: 1.72 * S,
        cockpitFrontZ: 1.98 * S,
        cockpitRearZ: 0.62 * S,
        cockpitW: 0.96 * S,
        tubDepth: 0.56 * S,
        cockpitFloorY: 1.10 * S,
        rWheel: 0.28 * S,
        tireW: 0.20 * S,
        rNoseWheel: 0.24 * S,
        noseTireW: 0.16 * S,
        gearFrontZ: 1.78 * S,
        gearMainZ: -0.62 * S,
        gearMainX: 1.02 * S,
        hasDorsalTurret
    });

    const matHull = makeMat('mat_ship_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.38, metalness: 0.24, hdrMetalness: 0.42,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matHullSec = makeMat('mat_ship_hull_sec', 'secondary_trim', {
        color: pal.hullSec, roughness: 0.54, metalness: 0.18, hdrMetalness: 0.34,
        microKind: 'carbon_weave'
    });
    const matTrim = makeMat('mat_ship_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.12
    });
    const matAccent = makeMat('mat_ship_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.34, metalness: 0.16
    });
    const matMetal = makeMat('mat_ship_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_ship_chrome', 'metal_hardware', {
        color: '#D4DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTire = makeMat('mat_ship_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_ship_rim', 'metal_hardware', {
        color: '#8E99A8', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_ship_rotor', 'metal_hardware', {
        color: '#5B6470', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_ship_caliper', 'primary_surface', {
        color: pal.accent, roughness: 0.32, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_ship_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.18,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matThruster = makeMat('mat_ship_thruster', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_ship_nav_red', 'emissive_core', {
        color: '#FF3344', roughness: 0.16, metalness: 0.05,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3344', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_ship_nav_green', 'emissive_core', {
        color: '#2EE66B', roughness: 0.16, metalness: 0.05,
        emissive: '#2EE66B', emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: '#2EE66B', dayEmissiveIntensity: 0.25,
        nightEmissive: '#2EE66B', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const decalWing = makeCanvasDecal('mat_decal_wing', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(28, 36, w - 56, 36);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 110px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DS-09', w * 0.5, h * 0.56, w - 64);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.05 });

    const decalCheek = makeCanvasDecal('mat_decal_cheek', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(16, 48, w - 32, h - 96);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(16, 48, 56, h - 96);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('VANGUARD 09', 92, h * 0.5, w - 124);
    }, { width: 512, height: 192, roughness: 0.45, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_slate;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ship_hull) matByName.mat_ship_hull.color.set(p.hull);
        if (matByName.mat_ship_hull_sec) matByName.mat_ship_hull_sec.color.set(p.hullSec);
        if (matByName.mat_ship_trim) matByName.mat_ship_trim.color.set(p.trim);
        if (matByName.mat_ship_accent) matByName.mat_ship_accent.color.set(p.accent);
        if (matByName.mat_ship_caliper) matByName.mat_ship_caliper.color.set(p.accent);
        if (matByName.mat_ship_metal) matByName.mat_ship_metal.color.set(p.metal);
        if (matByName.mat_ship_thruster) {
            matByName.mat_ship_thruster.color.set(gx);
            setDayEmissive(matByName.mat_ship_thruster, gx, 0.45);
            setNightEmissive(matByName.mat_ship_thruster, gx, 1.65);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-20, 20], z: [-18, 18] }
    }));

    const hullPts = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL + 0.55 * S],
        [0, 0, -0.35 * S],
        [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, 1.32 * S],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.08 * S],
        [0, 0, L.halfL]
    ];
    const hullStations = [
        { t: 0.00, profile: makeFuselageCockpitSection(0.78 * S, 1.88 * S, null, 1.06 * S, 0.42 * S, { closed: true, crownY: 2.00 * S, chineY: 1.46 * S }) },
        { t: 0.10, profile: makeFuselageCockpitSection(1.06 * S, 2.04 * S, null, 0.90 * S, 0.48 * S, { closed: true, crownY: 2.20 * S, chineY: 1.42 * S }) },
        { t: 0.44, profile: makeFuselageCockpitSection(1.16 * S, 2.06 * S, null, 0.88 * S, 0.50 * S, { closed: true, crownY: 2.24 * S, chineY: 1.40 * S }) },
        { t: 0.59, profile: makeFuselageCockpitSection(0.98 * S, L.beltlineY, null, 0.88 * S, L.cockpitW * 0.51, { closed: true, crownY: L.beltlineY + 0.14 * S, chineY: 1.32 * S }) },
        { t: 0.61, profile: makeFuselageCockpitSection(0.96 * S, L.beltlineY, L.cockpitFloorY, 0.88 * S, L.cockpitW * 0.51, { chineY: 1.30 * S }) },
        { t: 0.73, profile: makeFuselageCockpitSection(0.84 * S, L.beltlineY, L.cockpitFloorY, 0.90 * S, L.cockpitW * 0.49, { chineY: 1.28 * S }) },
        { t: 0.84, profile: makeFuselageCockpitSection(0.72 * S, L.beltlineY, L.cockpitFloorY, 0.94 * S, L.cockpitW * 0.45, { chineY: 1.26 * S }) },
        { t: 0.86, profile: makeFuselageCockpitSection(0.68 * S, L.beltlineY - 0.02 * S, null, 0.96 * S, 0.36 * S, { closed: true, crownY: L.beltlineY + 0.02 * S, chineY: 1.26 * S }) },
        { t: 1.00, profile: makeFuselageCockpitSection(0.24 * S, 1.26 * S, null, 1.06 * S, 0.14 * S, { closed: true, crownY: 1.30 * S, chineY: 1.16 * S }) }
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeLoftSurface(hullPts, hullStations, {
        tubularSeg: 36, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    }), 0.14);
    const hullMesh = markNamedPart(makeMesh('dropship_fuselage', hullGeo, matHull));
    fuselagePivot.add(hullMesh);
    hullGeo.dispose();

    const spineGeo = makeLoftSurface(
        [[0, 2.02 * S, -L.halfL + 0.28 * S], [0, 2.18 * S, -0.55 * S], [0, 1.88 * S, 0.48 * S]],
        [
            { t: 0, profile: 'd_trim', scaleX: 0.15 * S, scaleY: 0.36 * S },
            { t: 0.55, profile: 'd_trim', scaleX: 0.20 * S, scaleY: 0.46 * S },
            { t: 1, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.34 * S }
        ],
        { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    fuselagePivot.add(markNamedPart(makeMesh('dorsal_spine', bakeConvexEdgeHighlight(spineGeo), matHullSec)));
    spineGeo.dispose();

    const noseBumper = makeMesh('nose_sensor_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.18 * S, 0.24 * S, 0.03 * S, 2, 2.4)), matTrim);
    noseBumper.position.set(0, 1.18 * S, L.halfL - 0.04 * S);
    const noseHeadlight = makeMesh('nose_landing_light', makeRoundedBox(0.26 * S, 0.065 * S, 0.05 * S, 0.012 * S, 1, 2.6), matThruster, false);
    noseHeadlight.position.set(0, 1.14 * S, L.halfL + 0.06 * S);
    const chinFlirPod = makeMesh('chin_flir_turret', makeRoundedBox(0.26 * S, 0.20 * S, 0.30 * S, 0.04 * S, 2, 2.4), matTrim);
    chinFlirPod.position.set(0.22 * S, 0.90 * S, L.halfL - 0.58 * S);
    const chinFlirLens = makeMesh('chin_flir_lens', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.05 * S], [0, 0.05 * S]], 10), matGlass, false);
    chinFlirLens.rotation.x = Math.PI * 0.5;
    chinFlirLens.position.set(0.22 * S, 0.89 * S, L.halfL - 0.43 * S);
    fuselagePivot.add(noseBumper, noseHeadlight, chinFlirPod, chinFlirLens);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheekArmor = makeMesh(`cheek_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 1.42 * S, 0.025 * S, 2, 2.5)), matHullSec);
        cheekArmor.position.set(sgn * 0.96 * S, 1.38 * S, 0.28 * S);
        const sideVent = makeMesh(`hull_intake_${tag}`, makeRecessedPanel(0.14 * S, 0.36 * S, 0.78 * S, 0.03 * S, 0.08 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideVent.position.set(sgn * 1.12 * S, 1.56 * S, -0.78 * S);
        fuselagePivot.add(cheekArmor, sideVent);
        mountSurfaceDecal(`decal_cheek_${tag}`, cheekArmor, decalCheek, [0.88 * S, 0.24 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: fuselagePivot
        });
    }

    const commsPod = makeMesh('starboard_comms_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.62 * S, 0.03 * S, 2, 2.4)), matAccent);
    commsPod.position.set(-0.52 * S, 2.18 * S, -0.92 * S);
    const commsBlade = makeMesh('starboard_comms_antenna', makeRoundedBox(0.035 * S, 0.42 * S, 0.14 * S, 0.008 * S, 1, 2.5), matMetal);
    commsBlade.position.set(-0.54 * S, 2.46 * S, -1.06 * S);
    commsBlade.rotation.x = -0.26;
    fuselagePivot.add(commsPod, commsBlade);

    const cockpit = buildAircraftCockpit('dropship', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ,
        cockpitRearZ: L.cockpitRearZ, cockpitW: L.cockpitW, tubDepth: L.tubDepth, hudColor: glowHex
    }, { trim: matTrim, seat: matHullSec, dark: matTrim, accent: matAccent, glass: matGlass, body: matHull });

    const canopy = buildVehicleCanopy('dropship_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ,
        cockpitRearZ: L.cockpitRearZ, cockpitW: L.cockpitW,
        driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, maxOpenDeg: 48, hasRollArch: false
    }, { glass: matGlass, trim: matTrim, frame: matHullSec, body: matHull });

    buildTelescopingPiston(
        'canopy_actuator',
        fuselagePivot,
        [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost,
        canopy.pistonAnchorLocal,
        [0.022 * S, 0.013 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    const bayAlcove = makeMesh('rear_troop_bay', makeRecessedPanel(1.24 * S, 0.74 * S, 0.28 * S, 0.07 * S, 0.22 * S, 0.014 * S, { upAxis: '-z' }), matTrim);
    bayAlcove.position.set(0, 1.46 * S, -L.halfL + 0.08 * S);
    const bayLight = makeMesh('troop_bay_light', makeRoundedBox(0.68 * S, 0.05 * S, 0.04 * S, 0.008 * S, 1, 2.5), matThruster, false);
    bayLight.position.set(0, 1.76 * S, -L.halfL + 0.16 * S);
    fuselagePivot.add(bayAlcove, bayLight);

    const rampPivot = markNamedPart(mountPivotAtLocal('ramp_pivot', fuselagePivot, [0, 1.09 * S, -L.halfL + 0.01 * S], {
        role: 'cargo_ramp', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] }, defaultOpenRatio: openAmount
    }));
    const rampOffset = makeOffsetGroup(rampPivot, 'ramp_offset', { rot: [-openAmount * 0.98, 0, 0] });
    const rampDoor = makeMesh('boarding_ramp_plate', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.70 * S, 0.08 * S, 0.018 * S, 2, 2.5)), matHullSec);
    rampDoor.position.set(0, 0.35 * S, -0.02 * S);
    const rampTread = makeMesh('boarding_ramp_tread', makeRoundedBox(0.98 * S, 0.56 * S, 0.025 * S, 0.008 * S, 1, 2.5), matTrim);
    rampTread.position.set(0, 0.35 * S, 0.025 * S);
    const rampStripe = makeMesh('boarding_ramp_stripe', makeRoundedBox(1.02 * S, 0.08 * S, 0.02 * S, 0.006 * S, 1, 2.5), matAccent);
    rampStripe.position.set(0, 0.58 * S, -0.065 * S);
    rampOffset.add(rampDoor, rampTread, rampStripe);
    for (const sgn of [-1, 1]) {
        const hinge = makeMesh(`ramp_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.10 * S, 0.12 * S, 0.14 * S, 0.02 * S, 1, 2.5), matMetal);
        hinge.position.set(sgn * 0.46 * S, 0.02 * S, 0.02 * S);
        rampOffset.add(hinge);
    }

    const auxNozzleGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.22 * S, 0.06 * S], [0.18 * S, 0.28 * S], [0.13 * S, 0.28 * S], [0, 0.22 * S]
    ], 14);
    auxNozzleGeo.rotateX(-Math.PI * 0.5);
    const auxGlowGeo = makeLatheProfile([[0, 0], [0.12 * S, 0], [0.11 * S, 0.04 * S], [0, 0.04 * S]], 12);
    auxGlowGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const nozzle = makeMesh(`rear_impulse_nozzle_${tag}`, auxNozzleGeo, matMetal);
        nozzle.position.set(sgn * 0.68 * S, 1.54 * S, -L.halfL + 0.04 * S);
        const glow = makeMesh(`rear_impulse_glow_${tag}`, auxGlowGeo, matThruster, false);
        glow.position.set(sgn * 0.68 * S, 1.54 * S, -L.halfL - 0.18 * S);
        fuselagePivot.add(nozzle, glow);
    }
    auxNozzleGeo.dispose();
    auxGlowGeo.dispose();

    const intakeRingGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.34 * S, 0.06 * S], [0.34 * S, 0.24 * S], [0.24 * S, 0.24 * S], [0, 0.16 * S]
    ], 16);
    intakeRingGeo.rotateX(Math.PI * 0.5);
    const exhaustConeGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.32 * S, 0.10 * S], [0.24 * S, 0.42 * S], [0.18 * S, 0.42 * S], [0, 0.30 * S]
    ], 16);
    exhaustConeGeo.rotateX(-Math.PI * 0.5);
    const thrusterCoreGeo = makeLatheProfile([[0, 0], [0.17 * S, 0], [0.16 * S, 0.05 * S], [0, 0.05 * S]], 14);
    thrusterCoreGeo.rotateX(-Math.PI * 0.5);

    const vtolTiltRad = -openAmount * 0.62;
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingPts = [
            [sgn * 0.88 * S, 1.66 * S, -0.10 * S],
            [sgn * 1.92 * S, 1.60 * S, -0.26 * S],
            [sgn * (L.halfSpan - 0.22 * S), 1.56 * S, -0.44 * S]
        ];
        const wingStations = [
            { t: 0.0, profile: 'airfoil', thickness: 0.24 * S, chord: 1.54 * S },
            { t: 0.55, profile: 'airfoil', thickness: 0.18 * S, chord: 1.18 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.13 * S, chord: 0.84 * S }
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeLoftSurface(wingPts, wingStations, {
            tubularSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: tag
        }), 0.12);
        const wingMesh = markNamedPart(makeMesh(`main_wing_${tag}`, wingGeo, matHull));
        fuselagePivot.add(wingMesh);
        wingGeo.dispose();

        mountSurfaceDecal(`decal_wing_${tag}`, wingMesh, decalWing, [0.64 * S, 0.36 * S], {
            face: '+y', surfaceOffset: 0.005 * S, offsetUV: [0, 0.04 * S], conformToSurface: 'auto', parent: fuselagePivot
        });

        const nacPivot = markNamedPart(mountPivotAtLocal(`nacelle_${tag}_pivot`, fuselagePivot, [sgn * (L.halfSpan - 0.08 * S), 1.58 * S, -0.42 * S], {
            role: 'vtol_nacelle', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 15] }, defaultOpenRatio: openAmount
        }));
        makeStrutBetween(`nacelle_pylon_${tag}`, [sgn * (L.halfSpan - 0.42 * S), 1.57 * S, -0.42 * S], [sgn * (L.halfSpan - 0.02 * S), 1.58 * S, -0.42 * S], 0.085 * S, matMetal, { parent: fuselagePivot });

        const nacHost = makeOffsetGroup(nacPivot, `nacelle_${tag}_offset`, { rot: [vtolTiltRad, 0, 0] });
        const nacBody = makeMesh(`nacelle_housing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.58 * S, 1.48 * S, 0.09 * S, 2, 2.4)), matHullSec);
        const nacStripe = makeMesh(`nacelle_stripe_${tag}`, makeRoundedBox(0.69 * S, 0.12 * S, 0.52 * S, 0.02 * S, 1, 2.5), matAccent);
        nacStripe.position.set(0, 0.12 * S, 0.16 * S);
        const nacLouver = makeMesh(`nacelle_vent_${tag}`, makeRecessedPanel(0.10 * S, 0.24 * S, 0.62 * S, 0.024 * S, 0.05 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        nacLouver.position.set(sgn * 0.31 * S, -0.04 * S, -0.06 * S);
        const nacIntake = makeMesh(`nacelle_intake_${tag}`, intakeRingGeo, matMetal);
        nacIntake.position.set(0, 0, 0.72 * S);
        const nacFanGlow = makeMesh(`nacelle_intake_core_${tag}`, thrusterCoreGeo, matThruster, false);
        nacFanGlow.position.set(0, 0, 0.76 * S);
        const nacExhaust = makeMesh(`nacelle_exhaust_${tag}`, exhaustConeGeo, matMetal);
        nacExhaust.position.set(0, 0, -0.70 * S);
        const nacGlow = makeMesh(`nacelle_plasma_core_${tag}`, thrusterCoreGeo, matThruster, false);
        nacGlow.position.set(0, 0, -1.04 * S);
        const navLight = makeMesh(`wingtip_nav_${tag}`, makeRoundedBox(0.08 * S, 0.07 * S, 0.16 * S, 0.015 * S, 1, 2.6), sgn > 0 ? matNavRed : matNavGreen, false);
        navLight.position.set(sgn * 0.34 * S, 0.14 * S, 0.42 * S);

        nacHost.add(nacBody, nacStripe, nacLouver, nacIntake, nacFanGlow, nacExhaust, nacGlow, navLight);
        addSocket(`thruster_fx_${idx + 1}`, nacHost, [0, 0, -1.12 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

        const finPts = [
            [sgn * 0.84 * S, 1.88 * S, -L.halfL + 0.62 * S],
            [sgn * 1.18 * S, 2.74 * S, -L.halfL + 0.24 * S]
        ];
        const finStations = [
            { t: 0, profile: 'airfoil', thickness: 0.12 * S, chord: 0.96 * S },
            { t: 1, profile: 'airfoil', thickness: 0.08 * S, chord: 0.56 * S }
        ];
        const finGeo = bakeConvexEdgeHighlight(makeLoftSurface(finPts, finStations, {
            tubularSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], mirrorSide: tag
        }), 0.12);
        fuselagePivot.add(markNamedPart(makeMesh(`tail_fin_${tag}`, finGeo, matHull)));
        finGeo.dispose();
    }
    intakeRingGeo.dispose();
    exhaustConeGeo.dispose();
    thrusterCoreGeo.dispose();

    const gearPivotY = L.bellyY + 0.05 * S;
    const noseDrop = gearPivotY - L.rNoseWheel;
    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, gearPivotY, L.gearFrontZ], {
        role: 'landing_gear', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-92, 0] }
    }));
    makeStrutBetween('gear_front_oleo', [0, 0.06 * S, 0], [0, -noseDrop + 0.20 * S, 0], [0.052 * S, 0.042 * S], matChrome, { parent: gearFrontPivot });
    makeStrutBetween('gear_front_brace', [0, -0.02 * S, -0.26 * S], [0, -noseDrop * 0.58, 0], 0.028 * S, matTrim, { parent: gearFrontPivot });
    const forkHalfX = L.noseTireW * 0.5 + 0.045 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`gear_front_fork_${sgn > 0 ? 'l' : 'r'}`, [0, -noseDrop + 0.22 * S, 0], [sgn * forkHalfX, -noseDrop, 0], 0.026 * S, matMetal, { parent: gearFrontPivot });
    }
    makeStrutBetween('gear_front_axle', [-forkHalfX, -noseDrop, 0], [forkHalfX, -noseDrop, 0], 0.026 * S, matMetal, { parent: gearFrontPivot });
    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, -noseDrop, 0], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, {
        scale: S, wheelR: L.rNoseWheel, tireW: L.noseTireW, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    const mainDrop = gearPivotY - L.rWheel;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${tag}_pivot`, fuselagePivot, [sgn * L.gearMainX, gearPivotY, L.gearMainZ], {
            role: 'landing_gear', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 92] }
        }));
        makeStrutBetween(`gear_${tag}_oleo`, [0, 0.06 * S, 0], [0, -mainDrop + 0.04 * S, 0], [0.058 * S, 0.046 * S], matChrome, { parent: gearPivot });
        makeStrutBetween(`gear_${tag}_drag_brace`, [-sgn * 0.16 * S, 0.02 * S, 0.24 * S], [0, -mainDrop * 0.55, 0], 0.030 * S, matTrim, { parent: gearPivot });
        const axleOutX = sgn * (L.tireW * 0.5 + 0.055 * S);
        makeStrutBetween(`gear_${tag}_axle`, [0, -mainDrop, 0], [axleOutX, -mainDrop, 0], 0.032 * S, matMetal, { parent: gearPivot });
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, gearPivot, [axleOutX, -mainDrop, 0], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_${tag}`, wPivot, {
            scale: S, wheelR: L.rWheel, tireW: L.tireW, side: tag, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    }

    if (hasDorsalTurret) {
        const turret = buildElevatedTurret(fuselagePivot, {
            scale: S, baseY: 2.16 * S, turretZ: -0.52 * S,
            driverSeatTopY: cockpit.driverSeatPos[1] + 0.45 * S,
            seatHeadrestTopY: cockpit.seatHeadrestTopY,
            cockpitRoofY: L.beltlineY + canopy.canopyH,
            driverSeatZ: cockpit.driverSeatPos[2],
            barrelOffsetZ: 0.14 * S, recoilStroke: 0.14 * S
        }, { frame: matTrim, trim: matMetal, armor: matHullSec });

        const recW = Math.min(0.42 * S, turret.cradleInnerHalfW * 1.82);
        const receiver = makeMesh('turret_receiver', bakeConvexEdgeHighlight(makeRoundedBox(recW, 0.22 * S, 0.56 * S, 0.03 * S, 2, 2.5)), matHullSec);
        receiver.position.set(0, 0.02 * S, 0.02 * S);
        const sensorOptic = makeMesh('turret_optic', makeRoundedBox(0.14 * S, 0.08 * S, 0.18 * S, 0.015 * S, 1, 2.6), matThruster, false);
        sensorOptic.position.set(0, 0.15 * S, 0.08 * S);
        turret.barrelPitch.add(receiver, sensorOptic);

        const barrelGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.036 * S, 0.48 * S], [0.048 * S, 0.50 * S], [0.048 * S, 0.62 * S], [0.026 * S, 0.62 * S], [0, 0.58 * S]
        ], 10);
        barrelGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const b = makeMesh(`turret_barrel_${sgn > 0 ? 'l' : 'r'}`, barrelGeo, matMetal);
            b.position.set(sgn * (recW * 0.26), 0.02 * S, 0.22 * S);
            turret.recoilPivot.add(b);
        }
        barrelGeo.dispose();
        addSocket('turret_muzzle', turret.recoilPivot, [0, 0.02 * S, 0.86 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

        const missileTipGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.12 * S], [0, 0.22 * S]], 10);
        missileTipGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const podX = sgn * 1.66 * S;
            const podY = 1.24 * S;
            const podZ = -0.22 * S;
            makeStrutBetween(`pod_pylon_${tag}`, [podX, 1.56 * S, podZ], [podX, podY + 0.12 * S, podZ], 0.05 * S, matTrim, { parent: fuselagePivot });
            const pod = makeMesh(`rocket_pod_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, 0.86 * S, 0.04 * S, 2, 2.5)), matHullSec);
            pod.position.set(podX, podY, podZ);
            fuselagePivot.add(pod);
            for (const dx of [-0.075 * S, 0.075 * S]) {
                const cone = makeMesh(`rocket_nose_${tag}_${dx > 0 ? 'a' : 'b'}`, missileTipGeo, matAccent);
                cone.position.set(podX + dx, podY, podZ + 0.42 * S);
                fuselagePivot.add(cone);
            }
        }
        missileTipGeo.dispose();
    }

    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(hullMesh, { name: 'col_dropship_hull', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_wing_l', type: 'box', parentNode: fuselagePivot,
        center: [1.85 * S, 1.60 * S, -0.32 * S], halfExtents: [1.05 * S, 0.24 * S, 0.68 * S],
        rot: [0, 0.14, 0], layer: 'vehicle'
    });
    addCollider({
        name: 'col_wing_r', type: 'box', parentNode: fuselagePivot,
        center: [-1.85 * S, 1.60 * S, -0.32 * S], halfExtents: [1.05 * S, 0.24 * S, 0.68 * S],
        rot: [0, -0.14, 0], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.gearFrontZ - L.gearMainZ).toFixed(4))
        }
    });
}