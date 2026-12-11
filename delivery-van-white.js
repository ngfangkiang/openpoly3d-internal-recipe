// Asset: delivery_van_white | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'delivery_van_white',
    name: 'Standard Delivery Van',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'truck', 'van', 'logistic', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clean_white', options: ['clean_white', 'express_yellow', 'stealth_gray'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.10, min: 3.8, max: 4.5, step: 0.1 },
        hasRoofLightbar: { type: 'boolean', group: 'structure', default: false },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clean White Express', values: { colorway: 'clean_white', accentColor: '', chassisLength: 4.10, hasRoofLightbar: false, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Transit', values: { colorway: 'clean_white', accentColor: '', chassisLength: 3.8, hasRoofLightbar: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Logistics Open', values: { colorway: 'express_yellow', accentColor: '', chassisLength: 4.5, hasRoofLightbar: true, openAmount: 1.0, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Delivery', values: { colorway: 'stealth_gray', accentColor: '#FF9E2C', chassisLength: 4.10, hasRoofLightbar: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Courier Express Open', values: { colorway: 'express_yellow', accentColor: '#FF3B6B', chassisLength: 4.2, hasRoofLightbar: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['warehouse_forklift', 'cargo_wooden_crate', 'logistic_conveyor', 'delivery_courier_driver'],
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

    const colorway = pick(options.colorway, ['clean_white', 'express_yellow', 'stealth_gray'], 'clean_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.8, 4.5, 4.10);
    const hasRoofLightbar = options.hasRoofLightbar !== undefined ? Boolean(options.hasRoofLightbar) : false;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofLightbar, openAmount, nightMode, scale: S });

    const PALETTES = {
        clean_white: { body: '#F9FAFC', trim: '#2D3139', rim: '#D0D5DD', caliper: '#344054', light: '#00E5FF' },
        express_yellow: { body: '#FDB022', trim: '#1F242F', rim: '#475467', caliper: '#D92D20', light: '#FF9E2C' },
        stealth_gray: { body: '#344054', trim: '#101828', rim: '#1D2939', caliper: '#00E5FF', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.clean_white;
    const lightHex = resolveHex(accentColor, pal.light);

    // Height parameters for boxy high-roof van silhouette (roofY raised compared to patrol cruiser)
    const L = strictLayout({
        S, length: chassisLength * S, width: 1.85 * S, groundClearance: 0.24 * S,
        beltlineY: 0.94 * S, roofY: 1.95 * S, rWheel: 0.38 * S, tireW: 0.26 * S,
        frontAxleZ: chassisLength * 0.32 * S, rearAxleZ: -chassisLength * 0.30 * S,
        trackHalfW: 0.80 * S, doorFrontZ: 0.70 * S, doorRearZ: -0.15 * S
    });

    const matBody = makeMat('mat_van_body', 'primary_surface', { color: pal.body, roughness: 0.25, metalness: 0.05, hdrClearcoat: 0.40 });
    const matTrim = makeMat('mat_van_trim', 'secondary_trim', { color: pal.trim, roughness: 0.82, metalness: 0.02, microKind: 'rubber' });
    const matTire = makeMat('mat_van_tire', 'secondary_trim', { color: '#1A1D20', roughness: 0.90, metalness: 0.01, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_van_rim', 'metal_hardware', { color: pal.rim, roughness: 0.32, metalness: 0.45, hdrMetalness: 0.80, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_van_rotor', 'metal_hardware', { color: '#667085', roughness: 0.40, metalness: 0.50, hdrMetalness: 0.80, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_van_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.30, metalness: 0.10, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_van_glass', 'glass_clear', { color: '#7EA2B3', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.60, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_van_light', 'emissive_core', {
        color: lightHex, roughness: 0.15, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.6 : 0.2,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.2, nightEmissive: lightHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_van_taillight', 'emissive_core', {
        color: '#D92D20', roughness: 0.15, metalness: 0.05,
        emissive: '#D92D20', emissiveIntensity: nightMode ? 1.4 : 0.2,
        dayEmissive: '#D92D20', dayEmissiveIntensity: 0.2, nightEmissive: '#D92D20', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clean_white;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_van_body) matByName.mat_van_body.color.set(p.body);
        if (matByName.mat_van_rim) matByName.mat_van_rim.color.set(p.rim);
        if (matByName.mat_van_caliper) matByName.mat_van_caliper.color.set(p.caliper);
        if (matByName.mat_van_light) {
            matByName.mat_van_light.color.set(lx);
            setDayEmissive(matByName.mat_van_light, lx, 0.2);
            setNightEmissive(matByName.mat_van_light, lx, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // Generate lower chassis optimized with wheel wells and door apertures
    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.12 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.05 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.05 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('van_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    // Boxy utility front bumper and grille block
    const bumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.18 * S, 0.20 * S, 0.02 * S, 2, 2.2)), matTrim);
    bumper.position.set(0, L.groundClearance + 0.08 * S, L.length * 0.5 - 0.02 * S);
    
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.62, 0.26 * S, 0.06 * S, 0.02 * S, 0.03 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.32 * S, L.length * 0.5 - 0.01 * S);
    
    const rearStep = makeMesh('rear_bumper_step', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.12 * S, 0.15 * S, 0.015 * S, 2, 2.2)), matTrim);
    rearStep.position.set(0, L.groundClearance + 0.05 * S, -L.length * 0.5 + 0.02 * S);
    chassisPivot.add(bumper, grille, rearStep);

    // Elevated cabin greenhouse structure (high flat roof line typical of panel/cargo vans)
    const gh = buildVehicleGreenhouse('van_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY, cabinHalfW: L.width * 0.48, roofHalfW: L.width * 0.44,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.32 * S, rearBotZ: -L.length * 0.48, rearTopZ: -L.length * 0.46,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    // Build functional cargo side doors matching the high-profile cargo hull
    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.12 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    // High utility interior (driver & passenger benches with simple dashboard console)
    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim });

    // Large high-mounted structural lights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.12 * S;
        
        // Headlights
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.20 * S, 0.06 * S, 0.015 * S, 0.02 * S, 0.005 * S), matTrim);
        hlBezel.position.set(sgn * 0.65 * S, hlY, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.14 * S, 0.02 * S, 0.008 * S, 1, 2.5), matLight, false);
        hlLens.position.set(sgn * 0.65 * S, hlY, L.length * 0.5 + 0.015 * S);
        
        // Vertical stacked rear lights typical of logistics vehicles
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.12 * S, 0.38 * S, 0.05 * S, 0.01 * S, 0.015 * S, 0.004 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.72 * S, L.beltlineY + 0.10 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.08 * S, 0.32 * S, 0.015 * S, 0.005 * S, 1, 2.5), matTailLight, false);
        tlLens.position.set(sgn * 0.72 * S, L.beltlineY + 0.10 * S, -L.length * 0.5 - 0.01 * S);
        
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    // Optional logistics amber roof flasher bar
    if (hasRoofLightbar) {
        const bar = makeMesh('warning_lightbar', makeRoundedBox(0.60 * S, 0.08 * S, 0.15 * S, 0.015 * S, 2, 2.2), matLight, false);
        bar.position.set(0, L.roofY + 0.05 * S, L.doorFrontZ - 0.20 * S);
        chassisPivot.add(bar);
    }

    // Robust wheels and axles system
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.04 * S, 0.03 * S, 5, 12, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.04 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            
            // Structural mudguards / arches
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.008 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] } })
                : chassisPivot;
                
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // Sockets and Physical Colliders setup
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.34 * S, L.groundClearance + 0.32 * S, 0.05 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_van_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}