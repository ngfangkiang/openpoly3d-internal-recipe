// Asset: patriot_sam_battery | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Mobile 6x6 Patriot SAM Launcher Battery with 360-deg Azimuth Turret & Elevating Canister Rack
export const meta = {
    id: 'patriot_sam_battery',
    name: 'Patriot SAM Battery',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'rotating_turret', 'elevating_launcher'],
    sceneTags: ['patriot', 'battery', 'sam', 'missile_launcher', 'military', 'tactical', 'air_defense'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_camo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        podConfig: { type: 'select', group: 'structure', default: 'quad_pac2', options: ['twin_compact', 'quad_pac2', 'octa_pac3'] },
        hasOutriggers: { type: 'boolean', group: 'structure', default: true },
        launchElevation: { type: 'number', group: 'state', default: 0.45, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Quad PAC-2', values: { colorway: 'olive_drab', accentColor: '', podConfig: 'quad_pac2', hasOutriggers: true, launchElevation: 0.45, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Compact Twin', values: { colorway: 'desert_sand', accentColor: '', podConfig: 'twin_compact', hasOutriggers: false, launchElevation: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Octa PAC-3', values: { colorway: 'olive_drab', accentColor: '', podConfig: 'octa_pac3', hasOutriggers: true, launchElevation: 0.85, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Arctic Alert', values: { colorway: 'arctic_camo', accentColor: '#00E5FF', podConfig: 'quad_pac2', hasOutriggers: true, launchElevation: 0.65, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Mobile Stowed Octa', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', podConfig: 'octa_pac3', hasOutriggers: false, launchElevation: 0.15, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['phased_array_radar_truck', 'tactical_command_shelter', 'surface_to_air_interceptor', 'armored_munitions_carrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildElevatedTurret, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_camo'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const podConfig = pick(options.podConfig, ['twin_compact', 'quad_pac2', 'octa_pac3'], 'quad_pac2');
    const hasOutriggers = options.hasOutriggers !== undefined ? Boolean(options.hasOutriggers) : true;
    const launchElevation = clamp(options.launchElevation, 0.0, 1.0, 0.45);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, podConfig, hasOutriggers, launchElevation, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { body: '#4A5641', canister: '#56644A', trim: '#25292E', frame: '#363C44', rim: '#5A6352', hazard: '#D4A24C', glow: '#FF9E2C' },
        desert_sand: { body: '#C2A87D', canister: '#B4986C', trim: '#2E2A25', frame: '#453F37', rim: '#9C8560', hazard: '#C93B4B', glow: '#FF9E2C' },
        arctic_camo: { body: '#DCE3EA', canister: '#BAC6D2', trim: '#272D36', frame: '#434C58', rim: '#8C9AA8', hazard: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        length: 5.40 * S,
        width: 2.18 * S,
        groundClearance: 0.34 * S,
        beltlineY: 1.12 * S,
        roofY: 1.92 * S,
        rWheel: 0.44 * S,
        tireW: 0.32 * S,
        frontAxleZ: 1.94 * S,
        midAxleZ: -0.78 * S,
        rearAxleZ: -1.86 * S,
        trackHalfW: 0.94 * S,
        doorFrontZ: 1.36 * S,
        doorRearZ: 0.44 * S,
        cabRearBotZ: 0.24 * S,
        cabRearTopZ: 0.36 * S,
        turretZ: -1.36 * S,
        turretY: 1.44 * S,
        trunnionH: 0.50 * S,
        cradleHalfW: 0.64 * S,
        podLen: 2.12 * S,
        elevRad: launchElevation * (38 * Math.PI / 180)
    });

    const matBody = makeMat('mat_patriot_body', 'primary_surface', {
        color: pal.body, roughness: 0.48, metalness: 0.14, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matCanister = makeMat('mat_patriot_canister', 'primary_surface', {
        color: pal.canister, roughness: 0.44, metalness: 0.18, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_patriot_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matFrame = makeMat('mat_patriot_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_patriot_chrome', 'metal_hardware', {
        color: '#D2DCE6', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matHazard = makeMat('mat_patriot_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.42, metalness: 0.22
    });
    const matTire = makeMat('mat_patriot_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_patriot_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_patriot_rotor', 'metal_hardware', {
        color: '#6B7380', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_patriot_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_patriot_light', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_patriot_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_patriot_body) matByName.mat_patriot_body.color.set(p.body);
        if (matByName.mat_patriot_canister) matByName.mat_patriot_canister.color.set(p.canister);
        if (matByName.mat_patriot_rim) matByName.mat_patriot_rim.color.set(p.rim);
        if (matByName.mat_patriot_hazard) matByName.mat_patriot_hazard.color.set(p.hazard);
        if (matByName.mat_patriot_light) {
            matByName.mat_patriot_light.color.set(g);
            setDayEmissive(matByName.mat_patriot_light, g, 0.28);
            setNightEmissive(matByName.mat_patriot_light, g, 1.55);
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
        hoodSlopeDrop: 0.06 * S,
        trunkSlopeDrop: 0.0,
        hoodLength: 1.24 * S,
        trunkLength: 2.50 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.18 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('patriot_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const frontBumper = makeMesh('patriot_front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.22 * S, 0.26 * S, 0.022 * S, 2, 2.5)), matFrame);
    frontBumper.position.set(0, L.groundClearance + 0.11 * S, L.length * 0.5 + 0.04 * S);
    const bullbarTop = makeMesh('patriot_bullbar_top', makeRoundedBox(1.32 * S, 0.065 * S, 0.075 * S, 0.016 * S, 1, 2.5), matFrame);
    bullbarTop.position.set(0, L.beltlineY - 0.12 * S, L.length * 0.5 + 0.14 * S);
    const frontGrille = makeMesh('patriot_front_grille', makeRecessedPanel(1.16 * S, 0.34 * S, 0.09 * S, 0.03 * S, 0.05 * S, 0.01 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.44 * S, L.length * 0.5 - 0.01 * S);
    const rearBumper = makeMesh('patriot_rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.20 * S, 0.22 * S, 0.02 * S, 2, 2.5)), matFrame);
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.length * 0.5 - 0.03 * S);
    chassisPivot.add(frontBumper, bullbarTop, frontGrille, rearBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`patriot_bullbar_post_${tag}`, [sgn * 0.52 * S, L.groundClearance + 0.18 * S, L.length * 0.5 + 0.12 * S], [sgn * 0.52 * S, L.beltlineY - 0.12 * S, L.length * 0.5 + 0.14 * S], 0.034 * S, matFrame, { parent: chassisPivot });
        const shackle = makeMesh(`patriot_tow_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.11 * S, 0.12 * S, 0.016 * S, 1, 2.4), matHazard);
        shackle.position.set(sgn * 0.62 * S, L.groundClearance + 0.10 * S, L.length * 0.5 + 0.16 * S);
        const hlBezel = makeMesh(`patriot_headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.78 * S, L.groundClearance + 0.44 * S, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`patriot_headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.095 * S, 0.028 * S, 0.01 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.44 * S, L.length * 0.5 + 0.018 * S);
        const tlBezel = makeMesh(`patriot_taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.14 * S, 0.08 * S, 0.02 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.78 * S, L.groundClearance + 0.40 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`patriot_taillight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.40 * S, -L.length * 0.5 - 0.016 * S);
        const fuelTank = makeMesh(`patriot_fuel_tank_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.72 * S, 0.032 * S, 2, 2.4)), matFrame);
        fuelTank.position.set(sgn * (L.width * 0.5 - 0.06 * S), L.groundClearance + 0.24 * S, 0.02 * S);
        chassisPivot.add(shackle, hlBezel, hlLens, tlBezel, tlLens, fuelTank);
    }

    const deckPlate = markNamedPart(makeMesh('patriot_rear_deck_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.08 * S, 2.74 * S, 0.016 * S, 2, 2.5)), matFrame));
    deckPlate.position.set(0, L.beltlineY + 0.032 * S, -1.26 * S);
    chassisPivot.add(deckPlate);

    const gh = buildVehicleGreenhouse('patriot_cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.46,
        roofHalfW: L.width * 0.40,
        frontBotZ: L.doorFrontZ,
        frontTopZ: 1.06 * S,
        rearBotZ: L.cabRearBotZ,
        rearTopZ: L.cabRearTopZ,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.18 * S,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount: 0.0
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: 0.78 * S,
        hudColor: glowHex
    }, { trim: matTrim });

    const roofHatch = makeMesh('patriot_roof_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.075 * S, 0.52 * S, 0.018 * S, 2, 2.5)), matFrame);
    roofHatch.position.set(-0.26 * S, L.roofY + 0.032 * S, 0.72 * S);
    const roofBeacon = makeMesh('patriot_roof_beacon', new THREE.SphereGeometry(0.065 * S, 10, 8), matLight, false);
    roofBeacon.position.set(0.42 * S, L.roofY + 0.065 * S, 0.88 * S);
    const roofBeaconBase = makeMesh('patriot_roof_beacon_base', makeLatheProfile([[0, 0], [0.08 * S, 0], [0.065 * S, 0.04 * S], [0, 0.04 * S]], 10), matFrame);
    roofBeaconBase.position.set(0.42 * S, L.roofY + 0.01 * S, 0.88 * S);
    const whipBase = makeMesh('patriot_comms_whip_base', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.04 * S, 0.08 * S], [0, 0.08 * S]], 8), matTrim);
    whipBase.position.set(-0.68 * S, L.roofY + 0.01 * S, 0.54 * S);
    makeStrutBetween('patriot_comms_whip', [-0.68 * S, L.roofY + 0.06 * S, 0.54 * S], [-0.74 * S, L.roofY + 0.96 * S, 0.42 * S], [0.018 * S, 0.008 * S], matFrame, { parent: chassisPivot });
    chassisPivot.add(roofHatch, roofBeacon, roofBeaconBase, whipBase);

    const matCabDecal = makeCanvasDecal('mat_patriot_cab_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2F4F7';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MIM-104', w * 0.5, h * 0.44, w * 0.88);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(w * 0.14, h * 0.54, w * 0.72, h * 0.09);
        ctx2d.fillStyle = '#F2F4F7';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('ADA BTRY-04', w * 0.5, h * 0.80, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.55 });
    mountSurfaceDecal('patriot_hood_stencil', chassisMesh, matCabDecal, [0.84 * S, 0.42 * S], {
        face: '+y', offsetUV: [0, -2.02 * S], surfaceOffset: 0.005 * S, parent: chassisPivot
    });

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['m', L.midAxleZ, false], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matFrame, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matHazard });
        }
    }
    flareGeo.dispose();

    const turret = buildElevatedTurret(chassisPivot, {
        scale: S,
        baseY: L.beltlineY + 0.06 * S,
        turretY: L.turretY,
        turretZ: L.turretZ,
        cockpitRoofY: L.roofY,
        driverSeatZ: 0.78 * S,
        frontDeckY: L.beltlineY,
        pivotName: 'turret_pivot',
        barrelOffsetZ: 0.0,
        trunnionHeight: L.trunnionH,
        cradleHalfW: L.cradleHalfW,
        maxDepressDeg: 4,
        recoilStroke: 0.12 * S
    }, { frame: matFrame, trim: matTrim, armor: matBody });

    const slewGear = makeMesh('patriot_slew_ring_collar', makeLatheProfile([[0, 0], [0.68 * S, 0], [0.68 * S, 0.10 * S], [0.60 * S, 0.13 * S], [0, 0.13 * S]], 18), matFrame);
    slewGear.position.set(0, -0.04 * S, 0);
    const turntableDeck = markNamedPart(makeMesh('patriot_turntable_deck', bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 0.14 * S, 1.56 * S, 0.025 * S, 2, 2.5)), matBody));
    turntableDeck.position.set(0, 0.07 * S, 0);
    const yawControlBox = makeMesh('patriot_turret_ecu', makeRecessedPanel(0.18 * S, 0.34 * S, 0.56 * S, 0.025 * S, 0.04 * S, 0.008 * S, { upAxis: '+x' }), matFrame);
    yawControlBox.position.set(0.78 * S, 0.24 * S, -0.18 * S);
    turret.turretYaw.add(slewGear, turntableDeck, yawControlBox);

    const launcherElevOffset = makeOffsetGroup(turret.recoilPivot, 'launcher_elev_offset', { rot: [-L.elevRad, 0, 0] });

    const cradleSpine = markNamedPart(makeMesh('patriot_launcher_cradle', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.16 * S, L.podLen * 0.84, 0.024 * S, 2, 2.5)), matFrame));
    cradleSpine.position.set(0, -0.10 * S, 0.06 * S);
    launcherElevOffset.add(cradleSpine);

    const podLayouts = {
        twin_compact: { cols: 2, rows: 1, podW: 0.44 * S, podH: 0.42 * S, gapX: 0.12 * S, gapY: 0.08 * S },
        quad_pac2: { cols: 2, rows: 2, podW: 0.44 * S, podH: 0.38 * S, gapX: 0.12 * S, gapY: 0.08 * S },
        octa_pac3: { cols: 4, rows: 2, podW: 0.28 * S, podH: 0.32 * S, gapX: 0.06 * S, gapY: 0.08 * S }
    };
    const cfg = podLayouts[podConfig] || podLayouts.quad_pac2;
    const totalPodW = cfg.cols * cfg.podW + (cfg.cols - 1) * cfg.gapX;
    const podBaseY = 0.02 * S + cfg.podH * 0.5;

    const canGeo = bakeConvexEdgeHighlight(makeRoundedBox(cfg.podW, cfg.podH, L.podLen, 0.026 * S, 2, 2.45));
    const ribGeo = makeRoundedBox(cfg.podW + 0.036 * S, cfg.podH + 0.036 * S, 0.075 * S, 0.012 * S, 1, 2.6);
    const frontCapGeo = makeRecessedPanel(cfg.podW * 0.84, cfg.podH * 0.84, 0.07 * S, 0.024 * S, 0.038 * S, 0.008 * S);
    const rearCapGeo = makeRecessedPanel(cfg.podW * 0.84, cfg.podH * 0.84, 0.07 * S, 0.024 * S, 0.038 * S, 0.008 * S);
    const rNose = Math.min(cfg.podW, cfg.podH) * 0.28;
    const noseGeo = makeLatheProfile([
        [0, 0], [rNose, 0], [rNose * 0.92, 0.09 * S], [rNose * 0.52, 0.22 * S], [0, 0.32 * S]
    ], 12);
    noseGeo.rotateX(Math.PI * 0.5);

    let outerLeftPod = null;
    for (let r = 0; r < cfg.rows; r++) {
        for (let c = 0; c < cfg.cols; c++) {
            const px = -totalPodW * 0.5 + cfg.podW * 0.5 + c * (cfg.podW + cfg.gapX);
            const py = podBaseY + r * (cfg.podH + cfg.gapY);
            const podName = `patriot_canister_r${r + 1}_c${c + 1}`;
            const pod = makeMesh(podName, canGeo, matCanister);
            pod.position.set(px, py, 0.08 * S);
            launcherElevOffset.add(pod);
            if (r === cfg.rows - 1 && c === cfg.cols - 1) outerLeftPod = pod;

            for (const rz of [-0.66 * S, 0.08 * S, 0.78 * S]) {
                const rib = makeMesh(`${podName}_rib_${rz > 0 ? 'f' : rz < 0 ? 'b' : 'm'}`, ribGeo, matFrame);
                rib.position.set(px, py, rz);
                launcherElevOffset.add(rib);
            }

            const fCap = makeMesh(`${podName}_front_cap`, frontCapGeo, matTrim);
            fCap.position.set(px, py, 0.08 * S + L.podLen * 0.5 + 0.006 * S);
            const nose = makeMesh(`${podName}_interceptor_nose`, noseGeo, matHazard);
            nose.position.set(px, py, 0.08 * S + L.podLen * 0.5 - 0.02 * S);
            const rCap = makeMesh(`${podName}_rear_vent`, rearCapGeo, matTrim);
            rCap.rotation.y = Math.PI;
            rCap.position.set(px, py, 0.08 * S - L.podLen * 0.5 - 0.006 * S);
            launcherElevOffset.add(fCap, nose, rCap);
        }
    }
    canGeo.dispose();
    ribGeo.dispose();
    frontCapGeo.dispose();
    rearCapGeo.dispose();
    noseGeo.dispose();

    const armLed = makeMesh('patriot_arming_status_bar', makeRoundedBox(totalPodW * 0.72, 0.045 * S, 0.045 * S, 0.01 * S, 1, 2.5), matLight, false);
    armLed.position.set(0, podBaseY + (cfg.rows - 1) * (cfg.podH + cfg.gapY) + cfg.podH * 0.5 + 0.03 * S, 0.08 * S - L.podLen * 0.42);
    launcherElevOffset.add(armLed);

    if (outerLeftPod) {
        const matPodStencil = makeCanvasDecal('mat_patriot_pod_stencil', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = pal.hazard;
            ctx2d.fillRect(0, h * 0.08, w, h * 0.16);
            ctx2d.fillStyle = '#F2F4F7';
            ctx2d.font = 'bold 58px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('DANGER // BLAST', w * 0.5, h * 0.64, w * 0.90);
            ctx2d.fillStyle = pal.hazard;
            ctx2d.fillRect(0, h * 0.78, w, h * 0.14);
        }, { width: 512, height: 128, roughness: 0.5 });
        mountSurfaceDecal('patriot_canister_warning', outerLeftPod, matPodStencil, [0.92 * S, 0.22 * S], {
            face: '+x', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: launcherElevOffset
        });
    }

    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `patriot_elev_piston_${sgn > 0 ? 'l' : 'r'}`,
            turret.turretYaw, [sgn * 0.46 * S, 0.12 * S, 0.44 * S],
            launcherElevOffset, [sgn * 0.46 * S, -0.14 * S, 0.54 * S],
            [0.055 * S, 0.032 * S],
            { cylinder: matFrame, rod: matChrome },
            { maxStrokeRatio: 2.2 }
        );
    }

    if (hasOutriggers) {
        const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.07 * S, 0.38 * S, 0.016 * S, 1, 2.5));
        const outriggerZ = [0.06 * S, -2.38 * S];
        for (let oi = 0; oi < outriggerZ.length; oi++) {
            const oz = outriggerZ[oi];
            const zTag = oi === 0 ? 'f' : 'r';
            for (const sgn of [-1, 1]) {
                const sTag = sgn > 0 ? 'l' : 'r';
                const anchorX = sgn * (L.width * 0.48);
                const footX = sgn * (L.width * 0.5 + 0.56 * S);
                makeStrutBetween(`patriot_outrigger_arm_${zTag}${sTag}`, [anchorX, L.groundClearance + 0.34 * S, oz], [footX, 0.12 * S, oz], [0.068 * S, 0.052 * S], matFrame, { parent: chassisPivot });
                makeStrutBetween(`patriot_outrigger_jack_${zTag}${sTag}`, [footX, 0.48 * S, oz], [footX, 0.06 * S, oz], [0.048 * S, 0.034 * S], matChrome, { parent: chassisPivot });
                const pad = makeMesh(`patriot_outrigger_pad_${zTag}${sTag}`, padGeo, matHazard);
                pad.position.set(footX, 0.035 * S, oz);
                chassisPivot.add(pad);
            }
        }
        padGeo.dispose();

        const genHousing = markNamedPart(makeMesh('patriot_aux_generator', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.52 * S, 0.72 * S, 0.025 * S, 2, 2.5)), matFrame));
        genHousing.position.set(-0.68 * S, L.beltlineY + 0.30 * S, -0.08 * S);
        const genLouvers = makeMesh('patriot_gen_louvers', makeRecessedPanel(0.08 * S, 0.34 * S, 0.50 * S, 0.024 * S, 0.038 * S, 0.006 * S, { upAxis: '-x' }), matTrim);
        genLouvers.position.set(-0.96 * S, L.beltlineY + 0.30 * S, -0.08 * S);
        const genStack = makeMesh('patriot_gen_exhaust', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.34 * S], [0.038 * S, 0.34 * S], [0, 0.34 * S]], 10), matChrome);
        genStack.position.set(-0.74 * S, L.beltlineY + 0.54 * S, -0.26 * S);
        chassisPivot.add(genHousing, genLouvers, genStack);

        const rDish = 0.22 * S;
        const dishPole = makeStrutBetween('patriot_datalink_mast', [0.74 * S, L.beltlineY + 0.04 * S, -0.04 * S], [0.74 * S, L.beltlineY + 0.64 * S, -0.04 * S], 0.032 * S, matFrame, { parent: chassisPivot });
        const dishGeo = makeLatheProfile([[0, 0], [rDish * 0.45, 0.02 * S], [rDish, 0.09 * S], [rDish * 0.94, 0.11 * S], [0, 0.04 * S]], 14);
        dishGeo.rotateX(Math.PI * 0.38);
        const dish = markNamedPart(makeMesh('patriot_datalink_dish', dishGeo, matCanister));
        dish.position.set(0.74 * S, L.beltlineY + 0.66 * S, -0.02 * S);
        chassisPivot.add(dishPole, dish);
        dishGeo.dispose();
    }

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.groundClearance + 0.48 * S, 0.78 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', launcherElevOffset, [0, podBaseY + (cfg.rows - 1) * (cfg.podH + cfg.gapY) * 0.5, 0.08 * S + L.podLen * 0.5 + 0.24 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(chassisPivot, { name: 'col_patriot_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(launcherElevOffset, { name: 'col_patriot_launcher', type: 'box', parentNode: launcherElevOffset, layer: 'vehicle' });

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
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}