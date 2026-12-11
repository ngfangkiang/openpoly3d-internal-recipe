// Asset: rocket_turbine_car | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Stylized-Hero Wide-Body Rocket Turbine Car
// Features: Arch-cutout chassis, articulated doors & interior, dorsal airbox, spinning rear rocket turbine + vectoring petals, optional aero wing & side boosters

export const meta = {
    id: 'rocket_turbine_car',
    name: 'Rocket Turbine Car',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'rocket_afterburner'],
    sceneTags: ['vehicle', 'racing', 'rocket_car', 'turbine', 'supercar', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_crimson', options: ['apex_crimson', 'cobalt_mach', 'carbon_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.12, min: 3.80, max: 4.44, step: 0.16 },
        hasAeroWing: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apex Crimson', values: { colorway: 'apex_crimson', accentColor: '', chassisLength: 4.12, hasAeroWing: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Streamliner', values: { colorway: 'cobalt_mach', accentColor: '', chassisLength: 3.80, hasAeroWing: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Mach Open', values: { colorway: 'carbon_gold', accentColor: '', chassisLength: 4.44, hasAeroWing: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Afterburner', values: { colorway: 'cobalt_mach', accentColor: '#00E5FF', chassisLength: 4.28, hasAeroWing: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Carbon Wingless Open', values: { colorway: 'carbon_gold', accentColor: '#FF9E2C', chassisLength: 3.96, hasAeroWing: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['racing_pit_gantry', 'apex_speedway_straight', 'hyper_gt_racer', 'vinyl_pit_crew_chief'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_crimson', 'cobalt_mach', 'carbon_gold'], 'apex_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.80, 4.44, 4.12);
    const hasAeroWing = options.hasAeroWing !== undefined ? Boolean(options.hasAeroWing) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasAeroWing, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_crimson: { body: '#C93B4B', stripe: '#FFF6E5', trim: '#22262E', rim: '#D4A24C', caliper: '#FF9E2C', plasma: '#00E5FF', light: '#FFF2CC' },
        cobalt_mach: { body: '#2359B8', stripe: '#EEF5FB', trim: '#1E232B', rim: '#C8D3DF', caliper: '#00E5FF', plasma: '#00E5FF', light: '#D6F5FF' },
        carbon_gold: { body: '#2B303A', stripe: '#D4A24C', trim: '#171A20', rim: '#D4A24C', caliper: '#FF9E2C', plasma: '#FF9E2C', light: '#FFE4A3' }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_crimson;
    const plasmaHex = resolveHex(accentColor, pal.plasma);
    const headLightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.98 * S,
        groundClearance: 0.20 * S,
        beltlineY: 0.86 * S,
        roofY: 1.56 * S,
        rWheel: 0.41 * S,
        tireW: 0.32 * S,
        frontAxleZ: chassisLength * 0.31 * S,
        rearAxleZ: -chassisLength * 0.30 * S,
        trackHalfW: 0.86 * S,
        doorFrontZ: 0.68 * S,
        doorRearZ: -0.22 * S,
        doorBotY: 0.34 * S,
        rTurbine: 0.25 * S,
        rAux: 0.115 * S,
        turbineY: 0.70 * S,
        rearEndZ: -chassisLength * 0.5 * S,
        frontEndZ: chassisLength * 0.5 * S
    });

    const matBody = makeMat('mat_car_body', 'primary_surface', {
        color: pal.body, roughness: 0.18, metalness: 0.16, hdrClearcoat: 0.86, hdrClearcoatRoughness: 0.08
    });
    const matTrim = makeMat('mat_car_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matTire = makeMat('mat_car_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_car_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_car_rotor', 'metal_hardware', {
        color: '#6C7582', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_car_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_car_chrome', 'metal_hardware', {
        color: '#D2DCE6', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTitanium = makeMat('mat_car_titanium', 'metal_hardware', {
        color: '#636D7A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_car_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_car_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_car_headlight', 'emissive_core', {
        color: headLightHex, roughness: 0.12, metalness: 0.04,
        emissive: headLightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: headLightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: headLightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_car_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.04,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });
    const matPlasma = makeMat('mat_turbine_plasma', 'emissive_core', {
        color: plasmaHex, roughness: 0.10, metalness: 0.02,
        emissive: plasmaHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: plasmaHex, dayEmissiveIntensity: 0.45,
        nightEmissive: plasmaHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const decalHoodMat = makeCanvasDecal('decal_hood_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.28, 0, w * 0.13, h);
        ctx.fillRect(w * 0.45, 0, w * 0.055, h);
        ctx.beginPath();
        ctx.arc(w * 0.68, h * 0.52, w * 0.19, 0, Math.PI * 2);
        ctx.fillStyle = '#FFF6E5';
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#1E2228';
        ctx.stroke();
        ctx.fillStyle = '#1E2228';
        ctx.font = 'bold 126px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.68, h * 0.53, w * 0.30);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('MACH-X', w * 0.34, h * 0.86, w * 0.40);
    }, { width: 512, height: 512, roughness: 0.28, metalness: 0.08 });

    const decalBadgeMat = makeCanvasDecal('decal_door_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fillStyle = '#FFF6E5';
        ctx.fill();
        ctx.lineWidth = 18;
        ctx.strokeStyle = '#1E2228';
        ctx.stroke();
        ctx.fillStyle = '#1E2228';
        ctx.font = 'bold 190px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.52, w * 0.66);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.30, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_crimson;
        const px = rHex(applied.accentColor, p.plasma);
        const hx = rHex(applied.accentColor, p.light);
        if (matByName.mat_car_body) matByName.mat_car_body.color.set(p.body);
        if (matByName.mat_car_trim) matByName.mat_car_trim.color.set(p.trim);
        if (matByName.mat_car_rim) matByName.mat_car_rim.color.set(p.rim);
        if (matByName.mat_car_caliper) matByName.mat_car_caliper.color.set(p.caliper);
        if (matByName.mat_car_headlight) {
            matByName.mat_car_headlight.color.set(hx);
            setDayEmissive(matByName.mat_car_headlight, hx, 0.32);
            setNightEmissive(matByName.mat_car_headlight, hx, 1.55);
        }
        if (matByName.mat_turbine_plasma) {
            matByName.mat_turbine_plasma.color.set(px);
            setDayEmissive(matByName.mat_turbine_plasma, px, 0.45);
            setNightEmissive(matByName.mat_turbine_plasma, px, 1.85);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.11 * S,
        trunkSlopeDrop: 0.03 * S,
        hoodLength: L.length * 0.30,
        trunkLength: L.length * 0.25,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('car_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    const hoodPanel = makeMesh('hood_aero_panel', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.042 * S, 0.86 * S, 0.014 * S, 2, 2.5)), matBody);
    hoodPanel.position.set(0, L.beltlineY - 0.052 * S, L.frontEndZ - 0.72 * S);
    hoodPanel.rotation.x = 0.085;
    chassisPivot.add(hoodPanel);
    mountSurfaceDecal('hood_livery_decal', hoodPanel, decalHoodMat, [0.92 * S, 0.76 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: hoodPanel
    });

    const hoodVent = makeMesh('hood_naca_vent', makeRecessedPanel(0.42 * S, 0.05 * S, 0.26 * S, 0.025 * S, 0.032 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
    hoodVent.position.set(0, L.beltlineY - 0.088 * S, L.frontEndZ - 0.30 * S);
    hoodVent.rotation.x = 0.10;
    chassisPivot.add(hoodVent);

    const splitter = markNamedPart(makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.062 * S, 0.30 * S, 0.014 * S, 2, 2.5)), matTrim));
    splitter.position.set(0, L.groundClearance + 0.024 * S, L.frontEndZ - 0.02 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.62, 0.22 * S, 0.09 * S, 0.024 * S, 0.05 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.24 * S, L.frontEndZ - 0.01 * S);
    const grilleVane = makeMesh('grille_aero_vane', makeRoundedBox(L.width * 0.56, 0.026 * S, 0.065 * S, 0.008 * S, 1, 2.4), matChrome);
    grilleVane.position.set(0, L.groundClearance + 0.24 * S, L.frontEndZ + 0.01 * S);
    chassisPivot.add(splitter, grille, grilleVane);

    const canardPts = [[0, 0], [0.22 * S, 0], [0.16 * S, 0.13 * S], [0.02 * S, 0.09 * S]];
    const canardGeo = makeBeveledExtrude(canardPts, 0.024 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const canard = makeMesh(`splitter_canard_${tag}`, canardGeo, matTrim);
        canard.position.set(sgn * (L.width * 0.515), L.groundClearance + 0.02 * S, L.frontEndZ - 0.14 * S);
        chassisPivot.add(canard);

        const skirt = makeMesh(`side_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.38, 0.016 * S, 2, 2.4)), matTrim);
        skirt.position.set(sgn * (L.width * 0.5 + 0.01 * S), L.groundClearance + 0.042 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5);
        chassisPivot.add(skirt);

        const intake = makeMesh(`side_intake_${tag}`, makeRecessedPanel(0.09 * S, 0.28 * S, 0.52 * S, 0.024 * S, 0.052 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        intake.position.set(sgn * (L.width * 0.5 - 0.015 * S), L.beltlineY - 0.22 * S, -0.58 * S);
        chassisPivot.add(intake);
    }
    canardGeo.dispose();

    const gh = buildVehicleGreenhouse('cabin_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.44, roofHalfW: L.width * 0.34,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.20 * S, rearBotZ: -1.00 * S, rearTopZ: -0.70 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`door_badge_${side}`, door.outerPanel, decalBadgeMat, [0.32 * S, 0.32 * S], {
            face: side === 'l' ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045,
            offsetUV: [0, -0.02 * S], conformToSurface: 'auto', parent: door.doorHost
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: plasmaHex
    }, { trim: matTrim, interior: matTrim, body: matBody, hardware: matChrome });

    // Dorsal roof turbine airbox + rear turbine engine spine
    const airboxGeo = makeLoftSurface(
        [[0, L.roofY + 0.01 * S, -0.26 * S], [0, L.roofY + 0.07 * S, -0.56 * S], [0, L.roofY - 0.12 * S, -0.96 * S], [0, L.beltlineY + 0.08 * S, -1.34 * S]],
        [
            { t: 0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.24 * S },
            { t: 0.35, profile: 'd_trim', scaleX: 0.18 * S, scaleY: 0.28 * S },
            { t: 0.72, profile: 'd_trim', scaleX: 0.20 * S, scaleY: 0.30 * S },
            { t: 1, profile: 'd_trim', scaleX: 0.16 * S, scaleY: 0.26 * S }
        ],
        { tubularSeg: 14, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    const roofAirbox = markNamedPart(makeMesh('roof_turbine_airbox', bakeConvexEdgeHighlight(airboxGeo), matBody));
    chassisPivot.add(roofAirbox);
    airboxGeo.dispose();

    const airboxMouth = makeMesh('airbox_intake_mouth', makeRecessedPanel(0.36 * S, 0.16 * S, 0.08 * S, 0.024 * S, 0.05 * S, 0.008 * S), matTrim);
    airboxMouth.position.set(0, L.roofY + 0.095 * S, -0.26 * S);
    chassisPivot.add(airboxMouth);

    const turbineShroud = markNamedPart(makeMesh('turbine_engine_shroud', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.38 * S, 0.78 * S, 0.055 * S, 2, 2.4)), matTitanium));
    turbineShroud.position.set(0, L.beltlineY - 0.02 * S, L.rearEndZ + 0.42 * S);
    chassisPivot.add(turbineShroud);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pipePts = [
            [sgn * 0.74 * S, L.beltlineY - 0.16 * S, -0.82 * S],
            [sgn * 0.56 * S, L.beltlineY + 0.05 * S, -1.24 * S],
            [sgn * 0.34 * S, L.beltlineY + 0.02 * S, L.rearEndZ + 0.32 * S]
        ];
        const pipeGeo = makeTaperedTube(pipePts, [0.052 * S, 0.062 * S, 0.058 * S], 12, 10, { capEnds: true });
        chassisPivot.add(makeMesh(`turbine_manifold_${tag}`, pipeGeo, matChrome));
        pipeGeo.dispose();
    }

    // Main Rocket Turbine Bell Nozzle (watertight double-walled convergent-divergent profile)
    const rT = L.rTurbine;
    const bellProfile = [
        [0, -0.06 * S],
        [rT * 0.96, -0.06 * S],
        [rT * 1.06, 0.04 * S],
        [rT * 0.88, 0.16 * S],
        [rT * 1.14, 0.44 * S],
        [rT * 1.04, 0.46 * S],
        [rT * 0.78, 0.17 * S],
        [rT * 0.76, 0.02 * S],
        [0, 0.02 * S]
    ];
    const bellGeo = makeLatheProfile(bellProfile, 22, null, 35);
    bellGeo.rotateX(-Math.PI * 0.5);
    const mainBell = markNamedPart(makeMesh('main_turbine_bell', bellGeo, matTitanium));
    mainBell.position.set(0, L.turbineY, L.rearEndZ + 0.14 * S);
    chassisPivot.add(mainBell);
    bellGeo.dispose();

    const bellCollarGeo = makeLatheProfile([
        [rT * 0.98, 0], [rT * 1.14, 0.02 * S], [rT * 1.14, 0.10 * S], [rT * 0.96, 0.12 * S], [0, 0.12 * S], [0, 0]
    ], 18, null, 30);
    bellCollarGeo.rotateX(-Math.PI * 0.5);
    const bellCollar = makeMesh('turbine_collar_ring', bellCollarGeo, matBrass);
    bellCollar.position.set(0, L.turbineY, L.rearEndZ + 0.14 * S);
    chassisPivot.add(bellCollar);
    bellCollarGeo.dispose();

    const plasmaGeo = makeLatheProfile([
        [0, 0], [rT * 0.74, 0.01 * S], [rT * 0.62, 0.14 * S], [rT * 0.34, 0.24 * S], [0, 0.26 * S]
    ], 16);
    plasmaGeo.rotateX(-Math.PI * 0.5);
    const plasmaCore = markNamedPart(makeMesh('afterburner_plasma_core', plasmaGeo, matPlasma, false));
    plasmaCore.position.set(0, L.turbineY, L.rearEndZ + 0.06 * S);
    chassisPivot.add(plasmaCore);
    plasmaGeo.dispose();

    // Articulated spinning turbine impeller inside nozzle throat
    const turbineFanPivot = markNamedPart(mountPivotAtLocal('turbine_fan_pivot', chassisPivot, [0, L.turbineY, L.rearEndZ - 0.06 * S], {
        role: 'turbine_rotor', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'z' }
    }));
    const hubGeo = makeLatheProfile([[0, -0.05 * S], [0.065 * S, -0.04 * S], [0.052 * S, 0.05 * S], [0, 0.09 * S]], 12);
    hubGeo.rotateX(-Math.PI * 0.5);
    turbineFanPivot.add(makeMesh('turbine_spinner_hub', hubGeo, matChrome));
    hubGeo.dispose();
    const bladeGeo = makeRoundedBox(0.032 * S, rT * 0.72, 0.06 * S, 0.006 * S, 1, 2.2);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const blade = makeMesh(`turbine_blade_${i}`, bladeGeo, matChrome);
        blade.position.set(Math.cos(ang) * rT * 0.42, Math.sin(ang) * rT * 0.42, 0);
        blade.rotation.z = ang + Math.PI * 0.5;
        blade.rotation.y = 0.38;
        turbineFanPivot.add(blade);
    }
    bladeGeo.dispose();

    // 8 Vectoring nozzle petals around outer rim of rocket bell
    const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.028 * S, 0.28 * S, 0.007 * S, 1, 2.3));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const petal = makeMesh(`nozzle_petal_${i}`, petalGeo, matTrim);
        petal.position.set(Math.cos(ang) * (rT * 1.07), L.turbineY + Math.sin(ang) * (rT * 1.07), L.rearEndZ - 0.16 * S);
        petal.rotation.z = ang + Math.PI * 0.5;
        petal.rotation.x = 0.14;
        chassisPivot.add(petal);
    }
    petalGeo.dispose();

    // Rear diffuser + vertical strakes + twin wastegate exhausts
    const diffuser = markNamedPart(makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.16 * S, 0.22 * S, 0.016 * S, 2, 2.5)), matTrim));
    diffuser.position.set(0, L.groundClearance + 0.08 * S, L.rearEndZ + 0.03 * S);
    chassisPivot.add(diffuser);
    const strakeGeo = makeRoundedBox(0.024 * S, 0.15 * S, 0.24 * S, 0.006 * S, 1, 2.2);
    for (const [idx, xOff] of [-0.66, -0.34, 0.34, 0.66].entries()) {
        const fin = makeMesh(`diffuser_fin_${idx}`, strakeGeo, matTrim);
        fin.position.set(xOff * S, L.groundClearance + 0.075 * S, L.rearEndZ - 0.01 * S);
        chassisPivot.add(fin);
    }
    strakeGeo.dispose();

    const wasteGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.052 * S, 0.18 * S], [0.038 * S, 0.18 * S], [0.034 * S, 0.02 * S], [0, 0.02 * S]], 12);
    wasteGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const wg = makeMesh(`wastegate_pipe_${sgn > 0 ? 'l' : 'r'}`, wasteGeo, matChrome);
        wg.position.set(sgn * 0.52 * S, L.groundClearance + 0.10 * S, L.rearEndZ + 0.06 * S);
        chassisPivot.add(wg);
    }
    wasteGeo.dispose();

    // Optional high-downforce rear aero wing + twin lateral auxiliary rocket booster pods
    if (hasAeroWing) {
        const wingY = L.roofY - 0.14 * S;
        const wingZ = L.rearEndZ + 0.08 * S;
        const wingGeo = makeLoftSurface(
            [[-0.92 * S, wingY, wingZ], [0, wingY + 0.03 * S, wingZ - 0.03 * S], [0.92 * S, wingY, wingZ]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.048 * S, chord: 0.34 * S, twistDeg: 7 },
                { t: 0.5, profile: 'airfoil', thickness: 0.055 * S, chord: 0.38 * S, twistDeg: 9 },
                { t: 1, profile: 'airfoil', thickness: 0.048 * S, chord: 0.34 * S, twistDeg: 7 }
            ],
            { tubularSeg: 14, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        chassisPivot.add(markNamedPart(makeMesh('rear_aero_wing', wingGeo, matTrim)));
        wingGeo.dispose();

        const pylonPts = [[0, 0], [0.22 * S, 0], [0.14 * S, wingY - L.beltlineY + 0.06 * S], [0.02 * S, wingY - L.beltlineY + 0.06 * S]];
        const pylonGeo = makeBeveledExtrude(pylonPts, 0.032 * S, 0.006 * S, { axis: 'x', bevelSegments: 2 });
        const endplatePts = [[-0.22 * S, -0.14 * S], [0.20 * S, -0.11 * S], [0.16 * S, 0.13 * S], [-0.20 * S, 0.11 * S]];
        const endplateGeo = makeBeveledExtrude(endplatePts, 0.024 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 });

        const rA = L.rAux;
        const auxGeo = makeLatheProfile([
            [0, -0.14 * S], [rA * 0.95, -0.14 * S], [rA * 1.10, 0.02 * S],
            [rA * 0.88, 0.10 * S], [rA * 1.08, 0.24 * S], [rA * 0.96, 0.25 * S],
            [rA * 0.72, 0.08 * S], [0, 0.08 * S]
        ], 14, null, 30);
        auxGeo.rotateX(-Math.PI * 0.5);
        const auxPlasmaGeo = makeLatheProfile([[0, 0], [rA * 0.68, 0.01 * S], [rA * 0.45, 0.12 * S], [0, 0.14 * S]], 12);
        auxPlasmaGeo.rotateX(-Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pylon = makeMesh(`wing_pylon_${tag}`, pylonGeo, matTitanium);
            pylon.position.set(sgn * 0.44 * S, L.beltlineY - 0.04 * S, wingZ + 0.02 * S);
            const endplate = makeMesh(`wing_endplate_${tag}`, endplateGeo, matBody);
            endplate.position.set(sgn * 0.93 * S, wingY, wingZ);

            const auxPod = makeMesh(`aux_booster_pod_${tag}`, auxGeo, matTitanium);
            auxPod.position.set(sgn * 0.58 * S, L.turbineY - 0.04 * S, L.rearEndZ + 0.06 * S);
            const auxPlasma = makeMesh(`aux_booster_plasma_${tag}`, auxPlasmaGeo, matPlasma, false);
            auxPlasma.position.set(sgn * 0.58 * S, L.turbineY - 0.04 * S, L.rearEndZ - 0.02 * S);

            chassisPivot.add(pylon, endplate, auxPod, auxPlasma);
            addSocket(`thruster_fx_${sgn > 0 ? 2 : 3}`, chassisPivot, [sgn * 0.58 * S, L.turbineY - 0.04 * S, L.rearEndZ - 0.20 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
        }
        pylonGeo.dispose();
        endplateGeo.dispose();
        auxGeo.dispose();
        auxPlasmaGeo.dispose();
    }

    // Hero Asymmetry: Left front telemetry pitot mast + right rear cryo-oxidizer fill cap
    const pitotBase = makeMesh('pitot_sensor_mast', makeRoundedBox(0.045 * S, 0.14 * S, 0.09 * S, 0.008 * S, 1, 2.2), matTrim);
    pitotBase.position.set(0.76 * S, L.beltlineY - 0.03 * S, L.frontEndZ - 0.56 * S);
    const pitotTipGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.012 * S, 0.24 * S], [0, 0.28 * S]], 8);
    pitotTipGeo.rotateX(Math.PI * 0.5);
    const pitotTip = makeMesh('pitot_probe_tip', pitotTipGeo, matBrass);
    pitotTip.position.set(0.76 * S, L.beltlineY + 0.025 * S, L.frontEndZ - 0.52 * S);
    pitotTipGeo.dispose();

    const cryoCapGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.024 * S], [0.052 * S, 0.036 * S], [0, 0.036 * S]], 12);
    const cryoCap = makeMesh('cryo_fill_cap', cryoCapGeo, matBrass);
    cryoCap.position.set(-0.78 * S, L.beltlineY - 0.005 * S, -0.62 * S);
    cryoCapGeo.dispose();
    chassisPivot.add(pitotBase, pitotTip, cryoCap);

    // Headlights & Taillights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.21 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.38 * S, 0.12 * S, 0.08 * S, 0.020 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.64 * S, hlY, L.frontEndZ - 0.015 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.31 * S, 0.065 * S, 0.026 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.64 * S, hlY, L.frontEndZ + 0.016 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.11 * S, 0.07 * S, 0.018 * S, 0.030 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.72 * S, L.beltlineY - 0.13 * S, L.rearEndZ + 0.015 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.25 * S, 0.058 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.72 * S, L.beltlineY - 0.13 * S, L.rearEndZ - 0.015 * S);

        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    // Axles, fender flares, and 4 articulated wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.040 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.34 * S, 0.04 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', chassisPivot, [0, L.turbineY, L.rearEndZ - 0.32 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addAutoCollider(chassisPivot, { name: 'col_rocket_car_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}