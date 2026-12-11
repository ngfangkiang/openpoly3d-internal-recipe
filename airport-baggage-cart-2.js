// Asset: airport_baggage_cart | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Ground-support tarmac baggage dolly with articulated towbar, hinged loading gates, optional canopy & stacked luggage.
export const meta = {
    id: 'airport_baggage_cart',
    name: 'Airport Baggage Cart',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['towed_vehicle', 'cargo_carrier', 'openable_gates'],
    sceneTags: ['airport', 'baggage_cart', 'tarmac', 'ground_support', 'logistics', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tarmac_yellow', options: ['tarmac_yellow', 'skyline_blue', 'cargo_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.8, step: 0.2 },
        cargoConfig: { type: 'select', group: 'structure', default: 'covered_loaded', options: ['covered_loaded', 'open_loaded', 'covered_empty'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tarmac Covered Loaded', values: { colorway: 'tarmac_yellow', accentColor: '', bedLength: 3.2, cargoConfig: 'covered_loaded', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Open Flatbed', values: { colorway: 'skyline_blue', accentColor: '', bedLength: 2.6, cargoConfig: 'open_loaded', openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Long-Bed Loading Open', values: { colorway: 'tarmac_yellow', accentColor: '', bedLength: 3.8, cargoConfig: 'covered_loaded', openAmount: 0.85, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Tarmac Ops', values: { colorway: 'cargo_white', accentColor: '#FF9E2C', bedLength: 3.0, cargoConfig: 'covered_loaded', openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Empty Canopy Staging', values: { colorway: 'skyline_blue', accentColor: '#00E5FF', bedLength: 3.4, cargoConfig: 'covered_empty', openAmount: 0.65, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['airport_baggage_tug', 'airport_boarding_stairs', 'airport_cargo_loader', 'airport_fuel_tanker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleWheel,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tarmac_yellow', 'skyline_blue', 'cargo_white'], 'tarmac_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 2.6, 3.8, 3.2);
    const cargoConfig = pick(options.cargoConfig, ['covered_loaded', 'open_loaded', 'covered_empty'], 'covered_loaded');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, cargoConfig, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        tarmac_yellow: { body: '#E8A825', canopy: '#EEF3F8', trim: '#2E343E', rim: '#C4CFD9', caliper: '#D9483B', beacon: '#FF9E2C', stencilBg: '#1E232B' },
        skyline_blue: { body: '#2F6FD6', canopy: '#E9F1FA', trim: '#262C36', rim: '#D0D8E2', caliper: '#FF9E2C', beacon: '#00E5FF', stencilBg: '#19263A' },
        cargo_white: { body: '#E6ECF2', canopy: '#CFD9E3', trim: '#2C323C', rim: '#B4BFC9', caliper: '#E63946', beacon: '#FF9E2C', stencilBg: '#232933' }
    };
    const pal = PALETTES[colorway] || PALETTES.tarmac_yellow;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const hasCanopy = cargoConfig !== 'open_loaded';
    const hasLuggage = cargoConfig !== 'covered_empty';

    const L = strictLayout({
        S,
        length: bedLength * S,
        width: 1.64 * S,
        groundClearance: 0.19 * S,
        beltlineY: 0.54 * S,
        bedTopY: 0.60 * S,
        bulkheadH: (hasCanopy ? 1.24 : 0.72) * S,
        roofY: 1.88 * S,
        rWheel: 0.25 * S,
        tireW: 0.18 * S,
        frontAxleZ: bedLength * 0.31 * S,
        rearAxleZ: -bedLength * 0.31 * S,
        trackHalfW: 0.68 * S,
        gateLen: bedLength * 0.78 * S,
        gateH: 0.52 * S,
        towbarLen: 0.96 * S,
        rPost: 0.032 * S,
        rRail: 0.018 * S,
        rBeacon: 0.068 * S,
        hasCanopy,
        hasLuggage
    });

    const matBody = makeMat('mat_cart_body', 'primary_surface', {
        color: pal.body, roughness: 0.26, metalness: 0.16, hdrClearcoat: 0.65, weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
        color: '#9BA6B2', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matDarkMetal = makeMat('mat_cart_dark_metal', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.80
    });
    const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
        color: '#22262D', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTire = makeMat('mat_cart_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_cart_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_cart_rotor', 'metal_hardware', {
        color: '#6C7582', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_cart_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matCanopy = makeMat('mat_cart_canopy', 'cloth_accent', {
        color: pal.canopy, roughness: 0.64, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrakeRed = makeMat('mat_cart_brake_red', 'primary_surface', {
        color: '#C93B4B', roughness: 0.42, metalness: 0.08
    });
    const matLuggageBlue = makeMat('mat_luggage_blue', 'primary_surface', {
        color: '#2B62B8', roughness: 0.36, metalness: 0.08
    });
    const matLuggageRed = makeMat('mat_luggage_red', 'primary_surface', {
        color: '#C93B4B', roughness: 0.34, metalness: 0.06
    });
    const matLeather = makeMat('mat_luggage_leather', 'wood_natural', {
        color: '#7A4E2A', roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matDuffel = makeMat('mat_luggage_duffel', 'cloth_accent', {
        color: '#3B7A57', roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_luggage_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTagWhite = makeMat('mat_luggage_tag', 'cloth_accent', {
        color: '#F4F7FA', roughness: 0.72, metalness: 0.02
    });
    const matBeacon = makeMat('mat_cart_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.32,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_cart_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.16, metalness: 0.06,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matBayLight = makeMat('mat_cart_bay_light', 'emissive_core', {
        color: '#FFF4D6', roughness: 0.14, metalness: 0.05,
        emissive: '#FFF4D6', emissiveIntensity: nightMode ? 1.25 : 0.12,
        dayEmissive: '#FFF4D6', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFF4D6', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const decalHazard = makeCanvasDecal('decal_gse_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#E8A825';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        const stripeW = Math.round(w * 0.09);
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.65, 0);
            ctx.lineTo(x + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#14171D';
        ctx.lineWidth = Math.max(4, h * 0.08);
        ctx.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 512, height: 128, roughness: 0.55 });

    const decalFleetPlate = makeCanvasDecal('decal_gse_fleet_plate', (ctx, w, h) => {
        ctx.fillStyle = pal.stencilBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8A825';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5F8FC';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GSE-407', w * 0.5, h * 0.36, w - 48);
        ctx.fillStyle = '#E8A825';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('BAGGAGE OPS · 2000 KG', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 192, roughness: 0.45 });

    const decalRoofId = makeCanvasDecal('decal_gse_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#252B35';
        ctx.lineWidth = 14;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#252B35';
        ctx.font = 'bold 160px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04', w * 0.5, h * 0.52, w - 64);
    }, { width: 256, height: 256, roughness: 0.60, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tarmac_yellow;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_cart_body) matByName.mat_cart_body.color.set(p.body);
        if (matByName.mat_cart_canopy) matByName.mat_cart_canopy.color.set(p.canopy);
        if (matByName.mat_cart_dark_metal) matByName.mat_cart_dark_metal.color.set(p.trim);
        if (matByName.mat_cart_rim) matByName.mat_cart_rim.color.set(p.rim);
        if (matByName.mat_cart_caliper) matByName.mat_cart_caliper.color.set(p.caliper);
        if (matByName.mat_cart_beacon) {
            matByName.mat_cart_beacon.color.set(bx);
            setDayEmissive(matByName.mat_cart_beacon, bx, 0.32);
            setNightEmissive(matByName.mat_cart_beacon, bx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const lowerGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width * 0.94,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.0,
        trunkSlopeDrop: 0.0,
        bevel: 0.024 * S,
        cornerRadius: 0.04 * S,
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.048 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.048 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('cart_lower_chassis', lowerGeo, matBody));
    chassisPivot.add(lowerChassis);
    lowerGeo.dispose();

    const deckPlate = markNamedPart(makeMesh('cart_cargo_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width, 0.06 * S, L.length, 0.016 * S, 2, 2.5)), matSteel));
    deckPlate.position.set(0, L.bedTopY - 0.03 * S, 0);
    chassisPivot.add(deckPlate);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rubRail = makeMesh(`side_rub_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.075 * S, L.length * 0.94, 0.014 * S, 2, 2.4)), matBody);
        rubRail.position.set(sgn * (L.width * 0.5 + 0.018 * S), L.bedTopY - 0.032 * S, 0);
        chassisPivot.add(rubRail);

        const skirtDecal = mountSurfaceDecal(`hazard_skirt_${tag}`, rubRail, decalHazard, [L.length * 0.42, 0.055 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: chassisPivot
        });
        if (skirtDecal) skirtDecal.receiveShadow = false;
    }

    for (const zSgn of [-1, 1]) {
        const endTag = zSgn > 0 ? 'front' : 'rear';
        const bumper = makeMesh(`end_bumper_${endTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.92, 0.09 * S, 0.075 * S, 0.018 * S, 2, 2.4)), matRubber);
        bumper.position.set(0, L.bedTopY - 0.04 * S, zSgn * (L.length * 0.5 + 0.032 * S));
        chassisPivot.add(bumper);

        for (const xSgn of [-1, 1]) {
            const cTag = xSgn > 0 ? 'l' : 'r';
            const cornerPad = makeMesh(`corner_bumper_${endTag}_${cTag}`, makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.026 * S, 2, 2.3), matRubber);
            cornerPad.position.set(xSgn * (L.width * 0.5 + 0.014 * S), L.bedTopY - 0.035 * S, zSgn * (L.length * 0.5 + 0.014 * S));
            chassisPivot.add(cornerPad);

            const marker = makeMesh(`corner_marker_${endTag}_${cTag}`, makeRoundedBox(0.075 * S, 0.042 * S, 0.026 * S, 0.008 * S, 1, 2.5), zSgn > 0 ? matBeacon : matTailLight, false);
            marker.position.set(xSgn * (L.width * 0.34), L.beltlineY - 0.11 * S, zSgn * (L.length * 0.5 + 0.006 * S));
            chassisPivot.add(marker);
        }
    }

    const hitchBlock = markNamedPart(makeMesh('rear_pintle_hitch', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.14 * S, 0.18 * S, 0.016 * S, 2, 2.5)), matDarkMetal));
    hitchBlock.position.set(0, L.groundClearance + 0.13 * S, -L.length * 0.5 - 0.06 * S);
    const hitchPinGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.17 * S], [0.038 * S, 0.19 * S], [0.038 * S, 0.22 * S], [0, 0.22 * S]], 10);
    const hitchPin = makeMesh('rear_hitch_pin', hitchPinGeo, matBrakeRed);
    hitchPin.position.set(0, L.groundClearance + 0.06 * S, -L.length * 0.5 - 0.10 * S);
    chassisPivot.add(hitchBlock, hitchPin);
    hitchPinGeo.dispose();

    const fenderGeo = new THREE.TorusGeometry(L.rWheel + 0.046 * S, 0.026 * S, 6, 14, Math.PI);
    fenderGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.036 * S, matDarkMetal, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const springPack = makeMesh(`leaf_spring_${axleTag}${side}`, makeRoundedBox(0.065 * S, 0.055 * S, 0.42 * S, 0.010 * S, 1, 2.5), matDarkMetal);
            springPack.position.set(sgn * (L.trackHalfW - 0.16 * S), L.rWheel + 0.045 * S, zPos);
            const flare = makeMesh(`wheel_flare_${axleTag}${side}`, fenderGeo, matRubber);
            flare.position.set(sgn * (L.width * 0.47 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(springPack, flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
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
    fenderGeo.dispose();

    const towbarPivot = markNamedPart(mountPivotAtLocal('towbar_pivot', chassisPivot, [0, L.groundClearance + 0.13 * S, L.length * 0.5 - 0.02 * S], {
        role: 'towbar_hinge', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-70, 18], y: [-45, 45] }
    }));
    const towbarOffset = makeOffsetGroup(towbarPivot, 'towbar_offset', { rot: [-openAmount * 0.18, 0, 0] });
    const towClevis = makeMesh('towbar_clevis', makeRoundedBox(0.56 * S, 0.085 * S, 0.10 * S, 0.014 * S, 2, 2.4), matDarkMetal);
    towClevis.position.set(0, 0, 0.04 * S);
    towbarOffset.add(towClevis);
    makeStrutBetween('towbar_arm_l', [0.24 * S, 0, 0.03 * S], [0.05 * S, -0.02 * S, L.towbarLen * 0.84], 0.024 * S, matBody, { parent: towbarOffset });
    makeStrutBetween('towbar_arm_r', [-0.24 * S, 0, 0.03 * S], [-0.05 * S, -0.02 * S, L.towbarLen * 0.84], 0.024 * S, matBody, { parent: towbarOffset });
    makeStrutBetween('towbar_crossbar', [-0.14 * S, -0.01 * S, L.towbarLen * 0.44], [0.14 * S, -0.01 * S, L.towbarLen * 0.44], 0.018 * S, matDarkMetal, { parent: towbarOffset });
    const towCollar = makeMesh('towbar_nose_collar', makeRoundedBox(0.14 * S, 0.068 * S, 0.14 * S, 0.014 * S, 2, 2.4), matDarkMetal);
    towCollar.position.set(0, -0.02 * S, L.towbarLen * 0.84);
    const lunetteGeo = new THREE.TorusGeometry(0.065 * S, 0.018 * S, 8, 16);
    lunetteGeo.rotateX(Math.PI * 0.5);
    const lunetteRing = markNamedPart(makeMesh('towbar_lunette_ring', lunetteGeo, matSteel));
    lunetteRing.position.set(0, -0.02 * S, L.towbarLen);
    towbarOffset.add(towCollar, lunetteRing);
    lunetteGeo.dispose();

    const brakePivot = markNamedPart(mountPivotAtLocal('brake_lever_pivot', chassisPivot, [-L.width * 0.42, L.bedTopY + 0.02 * S, L.length * 0.5 - 0.14 * S], {
        role: 'parking_brake', axes: ['x'], limitsDeg: { x: [-35, 25] }
    }));
    const brakeOffset = makeOffsetGroup(brakePivot, 'brake_lever_offset', { rot: [openAmount > 0.1 ? -0.35 : 0.18, 0, 0] });
    const brakeBase = makeMesh('brake_quadrant', makeRoundedBox(0.06 * S, 0.09 * S, 0.14 * S, 0.012 * S, 1, 2.5), matDarkMetal);
    brakeBase.position.set(0, 0.03 * S, 0);
    makeStrutBetween('brake_rod', [0, 0.02 * S, 0], [0, 0.36 * S, 0.04 * S], 0.014 * S, matSteel, { parent: brakeOffset });
    const brakeGrip = makeMesh('brake_grip', makeRoundedBox(0.042 * S, 0.11 * S, 0.042 * S, 0.014 * S, 2, 2.2), matBrakeRed);
    brakeGrip.position.set(0, 0.39 * S, 0.045 * S);
    brakeOffset.add(brakeBase, brakeGrip);

    for (const zSgn of [-1, 1]) {
        const endTag = zSgn > 0 ? 'front' : 'rear';
        const wallZ = zSgn * (L.length * 0.5 - 0.045 * S);
        const wallPanel = markNamedPart(makeMesh(`bulkhead_panel_${endTag}`, makeRecessedPanel(L.width * 0.88, L.bulkheadH * 0.86, 0.065 * S, 0.065 * S, 0.028 * S, 0.010 * S, { face: zSgn > 0 ? '+z' : '-z' }), matBody));
        wallPanel.position.set(0, L.bedTopY + L.bulkheadH * 0.46, wallZ);
        chassisPivot.add(wallPanel);

        for (const xSgn of [-1, 1]) {
            const post = makeMesh(`bulkhead_post_${endTag}_${xSgn > 0 ? 'l' : 'r'}`, makeRoundedBox(L.rPost * 2.1, L.bulkheadH + 0.04 * S, L.rPost * 2.1, 0.010 * S, 2, 2.4), matDarkMetal);
            post.position.set(xSgn * (L.width * 0.46), L.bedTopY + L.bulkheadH * 0.5, wallZ);
            chassisPivot.add(post);
        }
        const topRail = makeMesh(`bulkhead_header_${endTag}`, makeRoundedBox(L.width * 0.96, 0.055 * S, 0.068 * S, 0.012 * S, 2, 2.4), matDarkMetal);
        topRail.position.set(0, L.bedTopY + L.bulkheadH + 0.01 * S, wallZ);
        chassisPivot.add(topRail);

        const plateDecal = mountSurfaceDecal(`fleet_plate_${endTag}`, wallPanel, decalFleetPlate, [0.58 * S, 0.22 * S], {
            face: zSgn > 0 ? '+z' : '-z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.04 * S], parent: chassisPivot
        });
        if (plateDecal) plateDecal.receiveShadow = false;
    }

    const clipboard = makeMesh('manifest_clipboard', makeRoundedBox(0.22 * S, 0.28 * S, 0.032 * S, 0.008 * S, 2, 2.4), matDarkMetal);
    clipboard.position.set(L.width * 0.28, L.bedTopY + 0.42 * S, L.length * 0.5 - 0.004 * S);
    const clipPaper = makeMesh('manifest_sheet', makeRoundedBox(0.17 * S, 0.21 * S, 0.010 * S, 0.003 * S, 1, 2.5), matTagWhite);
    clipPaper.position.set(L.width * 0.28, L.bedTopY + 0.41 * S, L.length * 0.5 + 0.014 * S);
    chassisPivot.add(clipboard, clipPaper);

    const gateOpenRad = openAmount * (Math.PI * 0.52);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gatePivot = markNamedPart(mountPivotAtLocal(`gate_${side}_pivot`, chassisPivot, [sgn * (L.width * 0.48), L.bedTopY + 0.02 * S, 0], {
            role: 'side_gate', axes: ['z'], limitsDeg: sgn > 0 ? { z: [-105, 0] } : { z: [0, 105] }
        }));
        const gateOffset = makeOffsetGroup(gatePivot, `gate_${side}_offset`, { rot: [0, 0, -sgn * gateOpenRad] });

        for (const yFrac of [0.12, 0.54, 0.96]) {
            const hBar = makeMesh(`gate_${side}_rail_${Math.round(yFrac * 100)}`, makeRoundedBox(0.038 * S, 0.042 * S, L.gateLen, 0.010 * S, 2, 2.4), matSteel);
            hBar.position.set(0, L.gateH * yFrac, 0);
            gateOffset.add(hBar);
        }
        const picketCount = 5;
        for (let i = 0; i < picketCount; i++) {
            const u = -0.46 + (0.92 * i) / (picketCount - 1);
            const picket = makeMesh(`gate_${side}_picket_${i + 1}`, makeRoundedBox(0.032 * S, L.gateH, 0.034 * S, 0.008 * S, 1, 2.5), matBody);
            picket.position.set(0, L.gateH * 0.52, u * L.gateLen);
            gateOffset.add(picket);
        }
        for (const zFrac of [-0.36, 0.36]) {
            const knuckle = makeMesh(`gate_${side}_hinge_${zFrac > 0 ? 'f' : 'r'}`, makeRoundedBox(0.068 * S, 0.062 * S, 0.08 * S, 0.014 * S, 1, 2.4), matDarkMetal);
            knuckle.position.set(-sgn * 0.012 * S, 0.01 * S, zFrac * L.gateLen);
            gateOffset.add(knuckle);
        }
        const sidePlaque = makeMesh(`gate_${side}_plaque`, makeRoundedBox(0.022 * S, 0.18 * S, 0.56 * S, 0.006 * S, 1, 2.5), matBody);
        sidePlaque.position.set(sgn * 0.020 * S, L.gateH * 0.54, 0);
        gateOffset.add(sidePlaque);
        const sideDecal = mountSurfaceDecal(`gate_${side}_decal`, sidePlaque, decalFleetPlate, [0.50 * S, 0.15 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: gateOffset
        });
        if (sideDecal) sideDecal.receiveShadow = false;
    }

    if (L.hasCanopy) {
        const roofSlab = markNamedPart(makeMesh('canopy_roof_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.08 * S, 0.085 * S, L.length + 0.06 * S, 0.024 * S, 2, 2.35)), matCanopy));
        roofSlab.position.set(0, L.roofY, 0);
        chassisPivot.add(roofSlab);

        for (let r = -2; r <= 2; r++) {
            const rib = makeMesh(`canopy_roof_rib_${r + 3}`, makeRoundedBox(0.048 * S, 0.028 * S, L.length * 0.92, 0.008 * S, 1, 2.5), matSteel);
            rib.position.set(r * L.width * 0.21, L.roofY + 0.048 * S, 0);
            chassisPivot.add(rib);
        }
        const roofIdDecal = mountSurfaceDecal('canopy_roof_id', roofSlab, decalRoofId, [0.76 * S, 0.76 * S], {
            face: '+y', surfaceOffset: 0.032 * S, offsetUV: [0, 0], parent: chassisPivot
        });
        if (roofIdDecal) roofIdDecal.receiveShadow = false;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const eaveRail = makeMesh(`canopy_eave_${side}`, makeRoundedBox(0.048 * S, 0.055 * S, L.length * 0.98, 0.010 * S, 1, 2.5), matDarkMetal);
            eaveRail.position.set(sgn * (L.width * 0.48), L.roofY - 0.05 * S, 0);
            const curtainRollGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.058 * S, L.gateLen * 0.96], [0, L.gateLen * 0.96]], 10);
            curtainRollGeo.rotateX(Math.PI * 0.5);
            const curtainRoll = makeMesh(`rain_curtain_roll_${side}`, curtainRollGeo, matCanopy);
            curtainRoll.position.set(sgn * (L.width * 0.49), L.roofY - 0.11 * S, -L.gateLen * 0.48);
            chassisPivot.add(eaveRail, curtainRoll);
            curtainRollGeo.dispose();

            for (const zFrac of [-0.32, 0, 0.32]) {
                const strapLoop = makeMesh(`curtain_strap_${side}_${Math.round((zFrac + 0.5) * 10)}`, makeRoundedBox(0.13 * S, 0.13 * S, 0.036 * S, 0.014 * S, 1, 2.4), matRubber);
                strapLoop.position.set(sgn * (L.width * 0.49), L.roofY - 0.105 * S, zFrac * L.gateLen);
                chassisPivot.add(strapLoop);
            }
        }

        const bayLightHousing = makeMesh('cargo_bay_light_housing', makeRoundedBox(0.16 * S, 0.036 * S, L.length * 0.54, 0.008 * S, 1, 2.5), matDarkMetal);
        bayLightHousing.position.set(0, L.roofY - 0.052 * S, 0);
        const bayLightStrip = makeMesh('cargo_bay_light_strip', makeRoundedBox(0.10 * S, 0.018 * S, L.length * 0.48, 0.005 * S, 1, 2.6), matBayLight, false);
        bayLightStrip.position.set(0, L.roofY - 0.070 * S, 0);
        chassisPivot.add(bayLightHousing, bayLightStrip);

        const beaconBaseGeo = makeLatheProfile([[0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.05, 0.045 * S], [0, 0.045 * S]], 12);
        const beaconBase = makeMesh('roof_beacon_base', beaconBaseGeo, matDarkMetal);
        beaconBase.position.set(L.width * 0.34, L.roofY + 0.040 * S, L.length * 0.36);
        const beaconDomeGeo = makeLatheProfile([[0, 0], [L.rBeacon * 0.92, 0], [L.rBeacon * 0.88, 0.075 * S], [L.rBeacon * 0.52, 0.125 * S], [0, 0.135 * S]], 12);
        const beaconDome = markNamedPart(makeMesh('roof_beacon_dome', beaconDomeGeo, matBeacon, false));
        beaconDome.position.set(L.width * 0.34, L.roofY + 0.082 * S, L.length * 0.36);
        chassisPivot.add(beaconBase, beaconDome);
        beaconBaseGeo.dispose();
        beaconDomeGeo.dispose();
    }

    if (L.hasLuggage) {
        const yFloor = L.bedTopY - 0.004 * S;

        const trunkW = 0.78 * S;
        const trunkH = 0.46 * S;
        const trunkD = 0.54 * S;
        const trunk = markNamedPart(makeMesh('luggage_vintage_trunk', bakeConvexEdgeHighlight(makeRoundedBox(trunkW, trunkH, trunkD, 0.032 * S, 2, 2.35)), matLeather));
        trunk.position.set(-0.26 * S, yFloor + trunkH * 0.5, 0.52 * S);
        trunk.rotation.y = (rand() - 0.5) * 0.07;
        chassisPivot.add(trunk);

        for (const sgn of [-1, 1]) {
            const strap = makeMesh(`trunk_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, trunkH + 0.016 * S, trunkD + 0.016 * S, 0.012 * S, 1, 2.4), matRubber);
            strap.position.set(trunk.position.x + sgn * 0.22 * S, trunk.position.y, trunk.position.z);
            strap.rotation.y = trunk.rotation.y;
            const clasp = makeMesh(`trunk_clasp_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.068 * S, 0.072 * S, 0.024 * S, 0.008 * S, 1, 2.4), matBrass);
            clasp.position.set(trunk.position.x + sgn * 0.22 * S, trunk.position.y + 0.04 * S, trunk.position.z + trunkD * 0.5 + 0.012 * S);
            clasp.rotation.y = trunk.rotation.y;
            chassisPivot.add(strap, clasp);
        }

        const blueW = 0.62 * S;
        const blueH = 0.42 * S;
        const blueD = 0.86 * S;
        const blueCase = markNamedPart(makeMesh('luggage_hardshell_blue', bakeConvexEdgeHighlight(makeRoundedBox(blueW, blueH, blueD, 0.045 * S, 2, 2.3)), matLuggageBlue));
        blueCase.position.set(0.34 * S, yFloor + blueH * 0.5, -0.18 * S);
        blueCase.rotation.y = (rand() - 0.5) * 0.06;
        const blueHandle = makeMesh('luggage_blue_handle', makeRoundedBox(0.18 * S, 0.042 * S, 0.065 * S, 0.012 * S, 1, 2.4), matDarkMetal);
        blueHandle.position.set(blueCase.position.x, blueCase.position.y, blueCase.position.z + blueD * 0.5 + 0.022 * S);
        const blueTag = makeMesh('luggage_blue_tag', makeRoundedBox(0.075 * S, 0.11 * S, 0.014 * S, 0.004 * S, 1, 2.5), matTagWhite);
        blueTag.position.set(blueCase.position.x + 0.09 * S, blueCase.position.y - 0.02 * S, blueCase.position.z + blueD * 0.5 + 0.028 * S);
        chassisPivot.add(blueCase, blueHandle, blueTag);

        const redW = 0.58 * S;
        const redH = 0.34 * S;
        const redD = 0.44 * S;
        const redCase = markNamedPart(makeMesh('luggage_cabin_red', bakeConvexEdgeHighlight(makeRoundedBox(redW, redH, redD, 0.038 * S, 2, 2.3)), matLuggageRed));
        redCase.position.set(trunk.position.x + 0.03 * S, yFloor + trunkH + redH * 0.5 - 0.006 * S, trunk.position.z - 0.02 * S);
        redCase.rotation.y = 0.14;
        const redHandle = makeMesh('luggage_red_handle', makeRoundedBox(0.16 * S, 0.038 * S, 0.05 * S, 0.010 * S, 1, 2.4), matDarkMetal);
        redHandle.position.set(redCase.position.x, redCase.position.y + redH * 0.5 + 0.014 * S, redCase.position.z);
        redHandle.rotation.y = redCase.rotation.y;
        chassisPivot.add(redCase, redHandle);

        const duffelGeo = makeTaperedTube(
            [[-0.30 * S, 0, -0.34 * S], [-0.32 * S, 0.02 * S, -0.68 * S], [-0.28 * S, 0, -1.00 * S]],
            [0.14 * S, 0.18 * S, 0.13 * S], 10, 10, { profile: 'round', capEnds: true }
        );
        const duffel = markNamedPart(makeMesh('luggage_expedition_duffel', duffelGeo, matDuffel));
        duffel.position.set(0, yFloor + 0.165 * S, 0.14 * S);
        chassisPivot.add(duffel);
        duffelGeo.dispose();

        const peliW = 0.56 * S;
        const peliH = 0.32 * S;
        const peliD = 0.48 * S;
        const peliCase = makeMesh('luggage_flight_case', bakeConvexEdgeHighlight(makeRoundedBox(peliW, peliH, peliD, 0.024 * S, 2, 2.5)), matDarkMetal);
        peliCase.position.set(0.32 * S, yFloor + blueH + peliH * 0.5 - 0.006 * S, -0.14 * S);
        peliCase.rotation.y = -0.11;
        chassisPivot.add(peliCase);

        if (bedLength >= 3.2) {
            const extraW = 0.54 * S;
            const extraH = 0.36 * S;
            const extraD = 0.52 * S;
            const extraBag = makeMesh('luggage_rear_hardcase', bakeConvexEdgeHighlight(makeRoundedBox(extraW, extraH, extraD, 0.036 * S, 2, 2.35)), matLuggageBlue);
            extraBag.position.set(0.28 * S, yFloor + extraH * 0.5, -0.96 * S);
            extraBag.rotation.y = 0.08;
            chassisPivot.add(extraBag);
        }

        const tieStrapGeo = makeTaperedTube(
            [[-L.width * 0.44, yFloor + 0.02 * S, 0.50 * S], [-0.54 * S, yFloor + trunkH + redH + 0.02 * S, 0.50 * S], [0.06 * S, yFloor + trunkH + redH + 0.02 * S, 0.50 * S], [L.width * 0.44, yFloor + 0.02 * S, 0.50 * S]],
            0.018 * S, 12, 6, { profile: 'strap', aspect: 0.4 }
        );
        chassisPivot.add(makeMesh('cargo_tie_strap', tieStrapGeo, matBrass));
        tieStrapGeo.dispose();
    }

    addSocket('driver_seat', chassisPivot, [0, L.bedTopY + 0.10 * S, L.length * 0.5 + 0.38 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('tow_hitch_front', towbarPivot, [0, -0.02 * S, L.towbarLen], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.bedTopY + 0.02 * S, 0.55 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [0, L.bedTopY + 0.02 * S, -0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_3', chassisPivot, [0, L.bedTopY + 0.02 * S, -0.85 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_cart_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(towbarPivot, { name: 'col_cart_towbar', type: 'box', parentNode: towbarPivot, layer: 'vehicle' });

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