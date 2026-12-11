// Asset: minivan_family | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Stylized Family Minivan with dual sliding doors and dual exhausts.

export const meta = {
    id: 'minivan_family',
    name: 'Family Minivan',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'car', 'minivan', 'stylized_hero', 'family'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'family_blue', options: ['family_blue', 'sunset_gold', 'stealth_gray'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.12, min: 3.9, max: 4.4, step: 0.1 },
        hasRoofLightbar: { type: 'boolean', group: 'structure', default: false },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Family Blue', values: { colorway: 'family_blue', accentColor: '', chassisLength: 4.12, hasRoofLightbar: false, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Edition', values: { colorway: 'sunset_gold', accentColor: '', chassisLength: 3.9, hasRoofLightbar: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Cruiser Open', values: { colorway: 'family_blue', accentColor: '', chassisLength: 4.4, hasRoofLightbar: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Explorer', values: { colorway: 'stealth_gray', accentColor: '#00E5FF', chassisLength: 4.12, hasRoofLightbar: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sport Edition Open', values: { colorway: 'sunset_gold', accentColor: '#FF9E2C', chassisLength: 4.22, hasRoofLightbar: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['asphalt_suburban_road', 'residential_garage_prop', 'vinyl_suburban_mom', 'family_station_wagon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['family_blue', 'sunset_gold', 'stealth_gray'], 'family_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.9, 4.4, 4.12);
    const hasRoofLightbar = options.hasRoofLightbar !== undefined ? Boolean(options.hasRoofLightbar) : false;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofLightbar, openAmount, nightMode, scale: S });

    const PALETTES = {
        family_blue: { body: '#2F6FD6', trim: '#2E333B', rim: '#B8C4D0', caliper: '#C93B4B', light: '#EEF5FB' },
        sunset_gold: { body: '#E2C285', trim: '#3A414A', rim: '#D4A24C', caliper: '#2E6F40', light: '#FF9E2C' },
        stealth_gray: { body: '#525964', trim: '#191D24', rim: '#3A414A', caliper: '#00E5FF', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.family_blue;
    const lightHex = resolveHex(accentColor, pal.light);

    // Minivan-specific tall/wide proportions matching drivers with ample interior headspace
    const L = strictLayout({
        S, length: chassisLength * S, width: 1.96 * S, groundClearance: 0.20 * S,
        beltlineY: 0.94 * S, roofY: 1.72 * S, rWheel: 0.38 * S, tireW: 0.28 * S,
        frontAxleZ: chassisLength * 0.32 * S, rearAxleZ: -chassisLength * 0.32 * S,
        trackHalfW: 0.86 * S, doorFrontZ: 0.70 * S, doorRearZ: -0.20 * S
    });

    const matBody = makeMat('mat_mini_body', 'primary_surface', { color: pal.body, roughness: 0.24, metalness: 0.12, hdrClearcoat: 0.75 });
    const matTrim = makeMat('mat_mini_trim', 'secondary_trim', { color: pal.trim, roughness: 0.82, metalness: 0.05, microKind: 'rubber' });
    const matTire = makeMat('mat_mini_tire', 'secondary_trim', { color: '#1A1C22', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_mini_rim', 'metal_hardware', { color: pal.rim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_mini_rotor', 'metal_hardware', { color: '#747C88', roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_mini_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_mini_chrome', 'metal_hardware', { color: '#E1E7EE', roughness: 0.15, metalness: 0.60, hdrMetalness: 0.95 });
    const matGlass = makeMat('mat_mini_glass', 'glass_clear', { color: '#A0D8F6', roughness: 0.06, metalness: 0.12, transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_mini_light', 'emissive_core', {
        color: lightHex, roughness: 0.10, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.6 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25, nightEmissive: lightHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_mini_taillight', 'emissive_core', {
        color: '#E63946', roughness: 0.12, metalness: 0.05,
        emissive: '#E63946', emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: '#E63946', dayEmissiveIntensity: 0.2, nightEmissive: '#E63946', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.family_blue;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_mini_body) matByName.mat_mini_body.color.set(p.body);
        if (matByName.mat_mini_rim) matByName.mat_mini_rim.color.set(p.rim);
        if (matByName.mat_mini_caliper) matByName.mat_mini_caliper.color.set(p.caliper);
        if (matByName.mat_mini_light) {
            matByName.mat_mini_light.color.set(lx);
            setDayEmissive(matByName.mat_mini_light, lx, 0.25);
            setNightEmissive(matByName.mat_mini_light, lx, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));
    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.12 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('mini_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    // Secondary components - front fascia, grille, rear bumper diffuser
    const bumperFront = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.12 * S, 0.26 * S, 0.02 * S, 2, 2.5)), matTrim);
    bumperFront.position.set(0, L.groundClearance + 0.05 * S, L.length * 0.5 - 0.05 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.60, 0.24 * S, 0.06 * S, 0.02 * S, 0.04 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.28 * S, L.length * 0.5 - 0.012 * S);
    const bumperRear = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.15 * S, 0.22 * S, 0.02 * S, 2, 2.5)), matTrim);
    bumperRear.position.set(0, L.groundClearance + 0.06 * S, -L.length * 0.5 + 0.05 * S);
    chassisPivot.add(bumperFront, grille, bumperRear);

    // Tertiary details - dual chrome exhausts at the back
    const exhaustGeo = makeLatheProfile([[0.03 * S, 0], [0.038 * S, 0.015 * S], [0.038 * S, 0.12 * S], [0.028 * S, 0.12 * S]], 8);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.55 * S, L.groundClearance + 0.06 * S, -L.length * 0.5 - 0.04 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    // High greenhouse for minivan structure and ample passenger headroom
    const gh = buildVehicleGreenhouse('mini_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY, cabinHalfW: L.width * 0.46, roofHalfW: L.width * 0.38,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.30 * S, rearBotZ: -1.25 * S, rearTopZ: -0.92 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    // Front hinge cabin doors & Sliding rear entryway doors simulation
    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.12 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.49, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width * 0.94, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim });

    // Headlights & Tail lights with localized glow for nightMode
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.18 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.16 * S, 0.06 * S, 0.018 * S, 0.03 * S, 0.006 * S), matTrim);
        hlBezel.position.set(sgn * 0.65 * S, hlY, L.length * 0.5 - 0.015 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.10 * S, 0.02 * S, 0.008 * S, 1, 2.5), matLight, false);
        hlLens.position.set(sgn * 0.65 * S, hlY, L.length * 0.5 + 0.01 * S);

        const tlY = L.beltlineY - 0.12 * S;
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.18 * S, 0.32 * S, 0.06 * S, 0.015 * S, 0.02 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.66 * S, tlY, -L.length * 0.5 + 0.015 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.12 * S, 0.26 * S, 0.02 * S, 0.006 * S, 1, 2.5), matTailLight, false);
        tlLens.position.set(sgn * 0.66 * S, tlY, -L.length * 0.5 - 0.01 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    if (hasRoofLightbar) {
        const bar = makeMesh('roof_utility_bar', makeRoundedBox(1.02 * S, 0.08 * S, 0.20 * S, 0.015 * S, 2, 2.5), matLight, false);
        bar.position.set(0, L.roofY + 0.06 * S, -0.22 * S);
        chassisPivot.add(bar);
    }

    // Front/Rear wheel setup with proper radial AO alignment and wheel well flares
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.05 * S, 0.032 * S, 6, 12, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.04 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.01 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_minivan_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}