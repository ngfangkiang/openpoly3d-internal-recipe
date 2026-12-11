// Asset: diesel_locomotive | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Heavy diesel-electric hood-unit locomotive with twin yawing bogies, 8 flanged wheels,
// openable articulated cab doors, 512px livery decals, roof cooling fans, and optional snowplow.

export const meta = {
    id: 'diesel_locomotive',
    name: 'Diesel Locomotive',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'rail_hauler'],
    sceneTags: ['vehicle', 'train', 'locomotive', 'diesel', 'railway', 'industrial', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'freight_amber', options: ['freight_amber', 'crimson_express', 'emerald_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 6.2, min: 5.4, max: 7.0, step: 0.4 },
        hasSnowPlow: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Freight Amber', values: { colorway: 'freight_amber', accentColor: '', chassisLength: 6.2, hasSnowPlow: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Yard Switcher', values: { colorway: 'emerald_timber', accentColor: '', chassisLength: 5.4, hasSnowPlow: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Mainline Hauler Open', values: { colorway: 'freight_amber', accentColor: '', chassisLength: 7.0, hasSnowPlow: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Express', values: { colorway: 'crimson_express', accentColor: '#FF9E2C', chassisLength: 6.2, hasSnowPlow: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crimson Commuter Open', values: { colorway: 'crimson_express', accentColor: '#00E5FF', chassisLength: 6.6, hasSnowPlow: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['railway_straight_track_6m', 'freight_boxcar_wagon', 'railway_signal_gantry', 'industrial_yard_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['freight_amber', 'crimson_express', 'emerald_timber'], 'freight_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 5.4, 7.0, 6.2);
    const hasSnowPlow = options.hasSnowPlow !== undefined ? Boolean(options.hasSnowPlow) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasSnowPlow, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        freight_amber: { body: '#D9822B', stripe: '#252B33', frame: '#2E343D', roof: '#464E59', brass: '#D4A24C', light: '#FFBE4F', roadNum: 'RD-402' },
        crimson_express: { body: '#B8333F', stripe: '#F2E8D5', frame: '#262B33', roof: '#3B424D', brass: '#D4A24C', light: '#FFF0C2', roadNum: 'EX-808' },
        emerald_timber: { body: '#2E6B4E', stripe: '#E3B23C', frame: '#2B3038', roof: '#414952', brass: '#C9973E', light: '#FFE49E', roadNum: 'TM-214' }
    };
    const pal = PALETTES[colorway] || PALETTES.freight_amber;
    const lightHex = resolveHex(accentColor, pal.light);

    const halfLen = chassisLength * 0.5 * S;
    const cabFrontZ = halfLen - 1.38 * S;
    const cabRearZ = cabFrontZ - 1.44 * S;
    const hoodRearZ = -halfLen + 0.52 * S;
    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfLen,
        width: 2.16 * S,
        deckBotY: 0.80 * S,
        deckTopY: 1.02 * S,
        rWheel: 0.36 * S,
        wheelW: 0.14 * S,
        trackHalfW: 0.72 * S,
        frontBogieZ: halfLen * 0.54,
        rearBogieZ: -halfLen * 0.54,
        bogieAxleHalfSpan: 0.62 * S,
        cabFrontZ,
        cabRearZ,
        doorFrontZ: cabFrontZ - 0.18 * S,
        doorRearZ: cabRearZ + 0.24 * S,
        cabHalfW: 0.96 * S,
        cabBeltY: 1.84 * S,
        cabRoofY: 2.78 * S,
        noseFrontZ: halfLen - 0.50 * S,
        noseTopY: 1.86 * S,
        hoodHalfW: 0.70 * S,
        hoodTopY: 2.58 * S,
        hoodFrontZ: cabRearZ + 0.04 * S,
        hoodRearZ,
        hasSnowPlow
    });

    const matBody = makeMat('mat_loco_body', 'primary_surface', { color: pal.body, roughness: 0.28, metalness: 0.16, hdrClearcoat: 0.62, microKind: 'panel_lines' });
    const matStripe = makeMat('mat_loco_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.42, metalness: 0.12 });
    const matFrame = makeMat('mat_loco_frame', 'secondary_trim', { color: pal.frame, roughness: 0.80, metalness: 0.18, microKind: 'panel_lines' });
    const matRoof = makeMat('mat_loco_roof', 'secondary_trim', { color: pal.roof, roughness: 0.70, metalness: 0.22, microKind: 'panel_lines' });
    const matSteel = makeMat('mat_loco_steel', 'metal_hardware', { color: '#AEB8C4', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matWheel = makeMat('mat_loco_wheel', 'metal_hardware', { color: '#8F99A6', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matBrass = makeMat('mat_loco_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matRubber = makeMat('mat_loco_rubber', 'secondary_trim', { color: '#22262D', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matGlass = makeMat('mat_loco_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_loco_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32, nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_loco_beacon', 'emissive_core', {
        color: '#FF8C1A', roughness: 0.14, metalness: 0.05,
        emissive: '#FF8C1A', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FF8C1A', dayEmissiveIntensity: 0.28, nightEmissive: '#FF8C1A', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matMarkerRed = makeMat('mat_loco_marker_red', 'emissive_core', {
        color: '#FF2E3B', roughness: 0.16, metalness: 0.05,
        emissive: '#FF2E3B', emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: '#FF2E3B', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2E3B', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const decalSideMat = makeCanvasDecal('mat_loco_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.56, w, h * 0.22);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, h * 0.48, w, h * 0.05);
        ctx.fillRect(0, h * 0.81, w, h * 0.04);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.roadNum, w * 0.5, h * 0.28, w * 0.88);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.08 });

    const decalNumboardMat = makeCanvasDecal('mat_loco_numboard', (ctx, w, h) => {
        ctx.fillStyle = '#181C22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.58)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.roadNum.slice(-3), w * 0.5, h * 0.53, w * 0.84);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.22,
        emissive: '#FFE8B8', emissiveIntensity: nightMode ? 0.95 : 0.12,
        dayEmissive: '#FFE8B8', dayEmissiveIntensity: 0.12, nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.freight_amber;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_loco_body) matByName.mat_loco_body.color.set(p.body);
        if (matByName.mat_loco_stripe) matByName.mat_loco_stripe.color.set(p.stripe);
        if (matByName.mat_loco_frame) matByName.mat_loco_frame.color.set(p.frame);
        if (matByName.mat_loco_roof) matByName.mat_loco_roof.color.set(p.roof);
        if (matByName.mat_loco_brass) matByName.mat_loco_brass.color.set(p.brass);
        if (matByName.mat_loco_headlight) {
            matByName.mat_loco_headlight.color.set(lx);
            setDayEmissive(matByName.mat_loco_headlight, lx, 0.32);
            setNightEmissive(matByName.mat_loco_headlight, lx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 1. Main Underframe Deck, Side Sills, Pilot Beams & Underbelly Fuel/Air Tanks
    const deckH = L.deckTopY - L.deckBotY;
    const deckMesh = markNamedPart(makeMesh('loco_underframe_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width, deckH, L.length, 0.03 * S, 2, 2.4)), matFrame));
    deckMesh.position.set(0, L.deckBotY + deckH * 0.5, 0);
    chassisPivot.add(deckMesh);

    const sillStripeGeo = makeRoundedBox(L.width + 0.024 * S, 0.065 * S, L.length - 0.14 * S, 0.012 * S, 1, 2.6);
    const sillStripe = makeMesh('deck_safety_stripe', sillStripeGeo, matStripe);
    sillStripe.position.set(0, L.deckTopY - 0.055 * S, 0);
    chassisPivot.add(sillStripe);
    sillStripeGeo.dispose();

    const fuelLen = Math.max(1.2 * S, (L.frontBogieZ - L.rearBogieZ) - L.bogieAxleHalfSpan * 2 - 0.56 * S);
    const fuelTank = markNamedPart(makeMesh('belly_fuel_tank', bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.44 * S, fuelLen, 0.06 * S, 2, 2.4)), matFrame));
    fuelTank.position.set(0, L.deckBotY - 0.19 * S, 0);
    chassisPivot.add(fuelTank);

    const rAirTank = 0.11 * S;
    const airTankLen = fuelLen * 0.78;
    const airTankGeo = makeLatheProfile([
        [0, -airTankLen * 0.5],
        [rAirTank * 0.72, -airTankLen * 0.5],
        [rAirTank, -airTankLen * 0.42],
        [rAirTank, airTankLen * 0.42],
        [rAirTank * 0.72, airTankLen * 0.5],
        [0, airTankLen * 0.5]
    ], 12);
    airTankGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tank = makeMesh(`air_reservoir_${sgn > 0 ? 'l' : 'r'}`, airTankGeo, matRoof);
        tank.position.set(sgn * 0.79 * S, L.deckBotY - 0.09 * S, 0);
        chassisPivot.add(tank);
    }
    airTankGeo.dispose();

    // 2. Front & Rear Pilot Endplates, Knuckle Couplers, Steps & Optional Snowplow
    for (const [endTag, endSgn] of [['front', 1], ['rear', -1]]) {
        const zEnd = endSgn * L.halfLen;
        const pilot = makeMesh(`pilot_beam_${endTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.34 * S, 0.14 * S, 0.02 * S, 2, 2.5)), matFrame);
        pilot.position.set(0, L.deckBotY - 0.06 * S, zEnd - endSgn * 0.06 * S);
        const pocket = makeMesh(`coupler_pocket_${endTag}`, makeRoundedBox(0.32 * S, 0.22 * S, 0.20 * S, 0.02 * S, 2, 2.5), matFrame);
        pocket.position.set(0, L.deckBotY - 0.08 * S, zEnd + endSgn * 0.05 * S);
        const knuckle = makeMesh(`coupler_knuckle_${endTag}`, makeRoundedBox(0.22 * S, 0.18 * S, 0.22 * S, 0.03 * S, 2, 2.3), matSteel);
        knuckle.position.set(0, L.deckBotY - 0.08 * S, zEnd + endSgn * 0.19 * S);
        chassisPivot.add(pilot, pocket, knuckle);

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const stepBox = makeMesh(`end_steps_${endTag}_${side}`, makeRoundedBox(0.26 * S, 0.42 * S, 0.22 * S, 0.015 * S, 1, 2.5), matFrame);
            stepBox.position.set(sgn * (L.width * 0.5 - 0.14 * S), L.deckBotY - 0.18 * S, zEnd - endSgn * 0.14 * S);
            chassisPivot.add(stepBox);
            makeStrutBetween(`end_handrail_post_${endTag}_${side}`, [sgn * (L.width * 0.5 - 0.06 * S), L.deckTopY - 0.02 * S, zEnd - endSgn * 0.06 * S], [sgn * (L.width * 0.5 - 0.06 * S), L.deckTopY + 0.82 * S, zEnd - endSgn * 0.06 * S], 0.020 * S, matBrass, { parent: chassisPivot });
        }
        makeStrutBetween(`end_handrail_top_${endTag}`, [-(L.width * 0.5 - 0.06 * S), L.deckTopY + 0.80 * S, zEnd - endSgn * 0.06 * S], [L.width * 0.5 - 0.06 * S, L.deckTopY + 0.80 * S, zEnd - endSgn * 0.06 * S], 0.020 * S, matBrass, { parent: chassisPivot });
    }

    if (L.hasSnowPlow) {
        const plowSpine = markNamedPart(makeMesh('snowplow_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.54 * S, 0.44 * S, 0.02 * S, 2, 2.4)), matStripe));
        plowSpine.position.set(0, 0.42 * S, L.halfLen + 0.06 * S);
        chassisPivot.add(plowSpine);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const blade = makeMesh(`snowplow_blade_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.48 * S, 0.10 * S, 0.02 * S, 2, 2.5)), matStripe);
            blade.position.set(sgn * 0.42 * S, 0.40 * S, L.halfLen + 0.04 * S);
            blade.rotation.y = -sgn * 0.42;
            const ditchBezel = makeMesh(`ditch_light_bezel_${tag}`, makeRoundedBox(0.14 * S, 0.14 * S, 0.12 * S, 0.02 * S, 1, 2.6), matFrame);
            ditchBezel.position.set(sgn * 0.56 * S, L.deckTopY + 0.07 * S, L.halfLen - 0.10 * S);
            const ditchLens = makeMesh(`ditch_light_lens_${tag}`, makeRoundedBox(0.10 * S, 0.03 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
            ditchLens.position.set(sgn * 0.56 * S, L.deckTopY + 0.07 * S, L.halfLen - 0.03 * S);
            chassisPivot.add(blade, ditchBezel, ditchLens);
        }
    }

    // 3. Short Forward Nose & Front Headlight Cluster
    const noseLen = L.noseFrontZ - L.cabFrontZ + 0.08 * S;
    const noseH = L.noseTopY - L.deckTopY;
    const noseMesh = markNamedPart(makeMesh('short_hood_nose', bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 1.88, noseH, noseLen, 0.05 * S, 2, 2.4)), matBody));
    noseMesh.position.set(0, L.deckTopY + noseH * 0.5 - 0.01 * S, L.cabFrontZ + noseLen * 0.5 - 0.06 * S);
    chassisPivot.add(noseMesh);

    const noseSlope = makeMesh('short_hood_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 1.80, 0.12 * S, noseLen * 0.92, 0.03 * S, 2, 2.4)), matRoof);
    noseSlope.position.set(0, L.noseTopY + 0.03 * S, L.cabFrontZ + noseLen * 0.46 - 0.04 * S);
    noseSlope.rotation.x = 0.08;
    chassisPivot.add(noseSlope);

    const frontLightHousing = makeMesh('front_headlight_housing', makeRecessedPanel(0.46 * S, 0.24 * S, 0.10 * S, 0.03 * S, 0.045 * S, 0.01 * S), matFrame);
    frontLightHousing.position.set(0, L.noseTopY - 0.22 * S, L.noseFrontZ + 0.02 * S);
    chassisPivot.add(frontLightHousing);
    for (const sgn of [-1, 1]) {
        const lamp = makeMesh(`nose_headlight_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.13 * S, 0.03 * S, 0.02 * S, 1, 2.6), matHeadlight, false);
        lamp.position.set(sgn * 0.10 * S, L.noseTopY - 0.22 * S, L.noseFrontZ + 0.06 * S);
        chassisPivot.add(lamp);
    }

    // 4. Engineer Cab Lower Bulkheads, Greenhouse, Articulated Doors, Mirrors & Interior
    const cabLowerH = L.cabBeltY - L.deckTopY;
    const cabFrontWallD = L.cabFrontZ - L.doorFrontZ + 0.04 * S;
    const cabFrontBulkhead = makeMesh('cab_front_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 2, cabLowerH, cabFrontWallD, 0.03 * S, 2, 2.4)), matBody);
    cabFrontBulkhead.position.set(0, L.deckTopY + cabLowerH * 0.5 - 0.01 * S, L.doorFrontZ + cabFrontWallD * 0.5 - 0.02 * S);
    const cabRearWallD = L.doorRearZ - L.cabRearZ + 0.04 * S;
    const cabRearBulkhead = makeMesh('cab_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 2, cabLowerH, cabRearWallD, 0.03 * S, 2, 2.4)), matBody);
    cabRearBulkhead.position.set(0, L.deckTopY + cabLowerH * 0.5 - 0.01 * S, L.cabRearZ + cabRearWallD * 0.5 - 0.02 * S);
    const cabFloor = makeMesh('cab_interior_floor', makeRoundedBox(L.cabHalfW * 1.94, 0.08 * S, L.cabFrontZ - L.cabRearZ, 0.015 * S, 1, 2.5), matFrame);
    cabFloor.position.set(0, L.deckTopY + 0.03 * S, (L.cabFrontZ + L.cabRearZ) * 0.5);
    chassisPivot.add(cabFrontBulkhead, cabRearBulkhead, cabFloor);

    const gh = buildVehicleGreenhouse('loco_cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.cabBeltY, roofY: L.cabRoofY,
        cabinHalfW: L.cabHalfW, roofHalfW: L.cabHalfW * 0.88,
        frontBotZ: L.cabFrontZ, frontTopZ: L.cabFrontZ - 0.14 * S,
        rearBotZ: L.cabRearZ, rearTopZ: L.cabRearZ + 0.08 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matFrame, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.deckTopY + 0.06 * S, beltlineY: L.cabBeltY, bodyHalfW: L.cabHalfW, openAmount
        }, { body: matBody, trim: matFrame, interior: matFrame, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matFrame, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.cabHalfW * 1.96, groundClearance: L.deckTopY, beltlineY: L.cabBeltY,
        doorFrontZ: L.doorFrontZ, seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5, hudColor: lightHex
    }, { trim: matFrame });

    // Cab Forehead Numberboard & Upper Twin Headlight Pod
    const visorPod = markNamedPart(makeMesh('cab_numberboard_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.24 * S, 0.20 * S, 0.025 * S, 2, 2.4)), matRoof));
    visorPod.position.set(0, L.cabRoofY - 0.04 * S, L.cabFrontZ - 0.10 * S);
    chassisPivot.add(visorPod);
    mountSurfaceDecal('cab_front_numberboard', visorPod, decalNumboardMat, [0.52 * S, 0.18 * S], { face: '+z', surfaceOffset: 0.005 * S });

    // Cab Roof Asymmetric Details: Triple-Chime Brass Horn (+X), Amber Beacon (-X), Whip Antenna (+X rear)
    const rHorn = 0.055 * S;
    const hornGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.16 * S], [rHorn, 0.30 * S], [rHorn * 0.82, 0.30 * S], [0, 0.24 * S]
    ], 10);
    hornGeo.rotateX(Math.PI * 0.5);
    for (const [idx, ox, lenScale] of [[0, 0.26 * S, 1.0], [1, 0.38 * S, 0.85], [2, 0.50 * S, 1.15]]) {
        const horn = makeMesh(`air_horn_chime_${idx}`, hornGeo, matBrass);
        horn.scale.set(1, 1, lenScale);
        horn.position.set(ox, L.cabRoofY + 0.10 * S, L.cabFrontZ - 0.58 * S);
        chassisPivot.add(horn);
    }
    hornGeo.dispose();

    const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(0.16 * S, 0.07 * S, 0.16 * S, 0.02 * S, 1, 2.5), matFrame);
    beaconBase.position.set(-0.42 * S, L.cabRoofY + 0.05 * S, L.cabFrontZ - 0.56 * S);
    const beaconDomeGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.060 * S, 0.08 * S], [0.042 * S, 0.13 * S], [0, 0.14 * S]], 10);
    const beaconDome = makeMesh('roof_beacon_dome', beaconDomeGeo, matBeacon, false);
    beaconDome.position.set(-0.42 * S, L.cabRoofY + 0.08 * S, L.cabFrontZ - 0.56 * S);
    beaconDomeGeo.dispose();
    chassisPivot.add(beaconBase, beaconDome);

    makeStrutBetween('cab_radio_antenna', [0.58 * S, L.cabRoofY + 0.01 * S, L.cabRearZ + 0.24 * S], [0.60 * S, L.cabRoofY + 0.56 * S, L.cabRearZ + 0.18 * S], [0.014 * S, 0.006 * S], matSteel, { parent: chassisPivot });

    // 5. Long Engine Hood, Side Louvers, 512px Livery Decals, Exhaust Stacks & Roof Cooling Fans
    const hoodLen = L.hoodFrontZ - L.hoodRearZ;
    const hoodH = L.hoodTopY - L.deckTopY;
    const hoodCenterZ = (L.hoodFrontZ + L.hoodRearZ) * 0.5;
    const hoodMesh = markNamedPart(makeMesh('long_engine_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.hoodHalfW * 2, hoodH, hoodLen, 0.045 * S, 2, 2.4)), matBody));
    hoodMesh.position.set(0, L.deckTopY + hoodH * 0.5 - 0.01 * S, hoodCenterZ);
    chassisPivot.add(hoodMesh);

    const hoodCrown = makeMesh('long_hood_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.hoodHalfW * 1.72, 0.14 * S, hoodLen - 0.12 * S, 0.04 * S, 2, 2.3)), matRoof);
    hoodCrown.position.set(0, L.hoodTopY + 0.04 * S, hoodCenterZ);
    chassisPivot.add(hoodCrown);

    mountSurfaceDecal('hood_livery_l', hoodMesh, decalSideMat, [hoodLen * 0.72, hoodH * 0.44], { face: '+x', surfaceOffset: 0.006 * S, offsetUV: [0, -0.06 * S] });
    mountSurfaceDecal('hood_livery_r', hoodMesh, decalSideMat, [hoodLen * 0.72, hoodH * 0.44], { face: '-x', surfaceOffset: 0.006 * S, offsetUV: [0, -0.06 * S] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(`radiator_louver_${tag}`, makeRecessedPanel(0.08 * S, 0.42 * S, hoodLen * 0.34, 0.025 * S, 0.04 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame);
        louver.position.set(sgn * (L.hoodHalfW + 0.01 * S), L.hoodTopY - 0.30 * S, L.hoodRearZ + hoodLen * 0.24);
        chassisPivot.add(louver);

        // Side catwalk safety handrails along long hood
        const railX = sgn * (L.width * 0.5 - 0.06 * S);
        const railStartZ = L.cabRearZ - 0.04 * S;
        const railEndZ = -L.halfLen + 0.06 * S;
        makeStrutBetween(`catwalk_rail_top_${tag}`, [railX, L.deckTopY + 0.80 * S, railStartZ], [railX, L.deckTopY + 0.80 * S, railEndZ], 0.018 * S, matBrass, { parent: chassisPivot });
        makeStrutBetween(`catwalk_rail_mid_${tag}`, [railX, L.deckTopY + 0.44 * S, railStartZ], [railX, L.deckTopY + 0.44 * S, railEndZ], 0.014 * S, matBrass, { parent: chassisPivot });
        for (let p = 0; p < 4; p++) {
            const pz = railStartZ + (railEndZ - railStartZ) * (p / 3);
            makeStrutBetween(`catwalk_post_${tag}_${p}`, [railX, L.deckTopY - 0.02 * S, pz], [railX, L.deckTopY + 0.82 * S, pz], 0.018 * S, matBrass, { parent: chassisPivot });
        }
    }

    // Asymmetric Catwalk Equipment Box (Left Side)
    const equipBox = makeMesh('catwalk_battery_box_l', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.62 * S, 0.02 * S, 2, 2.5)), matRoof);
    equipBox.position.set(L.hoodHalfW + 0.14 * S, L.deckTopY + 0.16 * S, hoodCenterZ + 0.28 * S);
    chassisPivot.add(equipBox);

    // Exhaust Stack + 2 Spinning Roof Radiator Cooling Fans
    const exhaustZ = L.hoodFrontZ - hoodLen * 0.26;
    const stackGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.14 * S, 0.22 * S], [0.16 * S, 0.24 * S], [0.11 * S, 0.24 * S], [0.10 * S, 0.16 * S], [0, 0.16 * S]], 12);
    const exhaustStack = markNamedPart(makeMesh('diesel_exhaust_stack', stackGeo, matFrame));
    exhaustStack.position.set(0, L.hoodTopY + 0.09 * S, exhaustZ);
    stackGeo.dispose();
    chassisPivot.add(exhaustStack);

    const rFan = 0.28 * S;
    const fanHousingGeo = makeLatheProfile([[0, 0], [rFan + 0.05 * S, 0], [rFan + 0.05 * S, 0.12 * S], [rFan, 0.12 * S], [rFan, 0.04 * S], [0, 0.04 * S]], 14);
    for (const [fIdx, fFrac] of [[1, 0.56], [2, 0.80]]) {
        const fz = L.hoodFrontZ - hoodLen * fFrac;
        const housing = makeMesh(`radiator_fan_housing_${fIdx}`, fanHousingGeo, matFrame);
        housing.position.set(0, L.hoodTopY + 0.09 * S, fz);
        chassisPivot.add(housing);

        const fanPivot = mountPivotAtLocal(`roof_fan_${fIdx}_pivot`, chassisPivot, [0, L.hoodTopY + 0.16 * S, fz], {
            role: 'cooling_fan', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 90, spinAxis: 'y' }
        });
        const hub = makeMesh(`fan_hub_${fIdx}`, makeRoundedBox(0.11 * S, 0.06 * S, 0.11 * S, 0.02 * S, 1, 2.5), matSteel);
        fanPivot.add(hub);
        for (let b = 0; b < 4; b++) {
            const blade = makeMesh(`fan_blade_${fIdx}_${b}`, makeRoundedBox(rFan * 0.84, 0.018 * S, 0.09 * S, 0.005 * S, 1, 2.5), matSteel);
            const ang = (b * Math.PI) / 2;
            blade.position.set(Math.cos(ang) * rFan * 0.44, 0, Math.sin(ang) * rFan * 0.44);
            blade.rotation.set(0.22, -ang, 0);
            fanPivot.add(blade);
        }
    }
    fanHousingGeo.dispose();

    // Rear Hood Details (Back-3/4 Polish): Rear Grille, Twin Marker Lamps & Rear Headlight
    const rearGrille = makeMesh('rear_radiator_grille', makeRecessedPanel(L.hoodHalfW * 1.36, 0.56 * S, 0.08 * S, 0.03 * S, 0.04 * S, 0.008 * S), matFrame);
    rearGrille.rotation.y = Math.PI;
    rearGrille.position.set(0, L.deckTopY + hoodH * 0.52, L.hoodRearZ - 0.02 * S);
    const rearLampHousing = makeMesh('rear_headlight_housing', makeRoundedBox(0.32 * S, 0.18 * S, 0.08 * S, 0.02 * S, 1, 2.5), matFrame);
    rearLampHousing.position.set(0, L.hoodTopY - 0.18 * S, L.hoodRearZ - 0.03 * S);
    const rearLampLens = makeMesh('rear_headlight_lens', makeRoundedBox(0.22 * S, 0.10 * S, 0.03 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
    rearLampLens.position.set(0, L.hoodTopY - 0.18 * S, L.hoodRearZ - 0.07 * S);
    chassisPivot.add(rearGrille, rearLampHousing, rearLampLens);
    for (const sgn of [-1, 1]) {
        const marker = makeMesh(`rear_marker_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.10 * S, 0.10 * S, 0.04 * S, 0.015 * S, 1, 2.5), matMarkerRed, false);
        marker.position.set(sgn * (L.hoodHalfW - 0.16 * S), L.hoodTopY - 0.18 * S, L.hoodRearZ - 0.03 * S);
        chassisPivot.add(marker);
    }

    // 6. Twin Yawing Bogie Trucks & 8 Flanged Steel Rail Wheels
    const wheelProfileL = [
        [0, -L.wheelW * 0.5],
        [L.rWheel * 0.86, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.42],
        [L.rWheel, L.wheelW * 0.24],
        [L.rWheel + 0.048 * S, L.wheelW * 0.34],
        [L.rWheel + 0.048 * S, L.wheelW * 0.5],
        [0, L.wheelW * 0.5]
    ];
    const wheelGeoL = makeLatheProfile(wheelProfileL, 18);
    wheelGeoL.rotateZ(Math.PI * 0.5);
    const wheelGeoR = makeLatheProfile(wheelProfileL, 18);
    wheelGeoR.rotateZ(-Math.PI * 0.5);

    const bogieFrameLen = L.bogieAxleHalfSpan * 2 + 0.68 * S;
    for (const [bTag, bogieZ] of [['f', L.frontBogieZ], ['r', L.rearBogieZ]]) {
        const bogiePivot = markNamedPart(mountPivotAtLocal(`bogie_${bTag}_pivot`, chassisPivot, [0, L.rWheel, bogieZ], {
            role: 'bogie_yaw', axes: ['y'], limitsDeg: { y: [-14, 14] }
        }));
        const bolster = makeMesh(`bogie_bolster_${bTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 2.18, 0.24 * S, 0.48 * S, 0.03 * S, 2, 2.4)), matFrame);
        bolster.position.set(0, 0.26 * S, 0);
        bogiePivot.add(bolster);

        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const sideFrame = makeMesh(`bogie_sideframe_${bTag}${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.32 * S, bogieFrameLen, 0.03 * S, 2, 2.4)), matFrame);
            sideFrame.position.set(sgn * (L.trackHalfW + 0.16 * S), 0.06 * S, 0);
            const springPack = makeMesh(`bogie_springs_${bTag}${sTag}`, makeRoundedBox(0.16 * S, 0.22 * S, 0.32 * S, 0.03 * S, 1, 2.4), matRubber);
            springPack.position.set(sgn * (L.trackHalfW + 0.18 * S), 0.18 * S, 0);
            bogiePivot.add(sideFrame, springPack);
        }

        for (const [axIdx, axZ] of [[1, L.bogieAxleHalfSpan], [2, -L.bogieAxleHalfSpan]]) {
            makeStrutBetween(`bogie_axle_${bTag}${axIdx}`, [-(L.trackHalfW + 0.16 * S), 0, axZ], [L.trackHalfW + 0.16 * S, 0, axZ], 0.055 * S, matSteel, { parent: bogiePivot });
            for (const sgn of [-1, 1]) {
                const sTag = sgn > 0 ? 'l' : 'r';
                const journal = makeMesh(`journal_box_${bTag}${axIdx}${sTag}`, makeRoundedBox(0.12 * S, 0.20 * S, 0.20 * S, 0.02 * S, 1, 2.5), matRoof);
                journal.position.set(sgn * (L.trackHalfW + 0.24 * S), 0, axZ);
                bogiePivot.add(journal);

                const wPivot = mountPivotAtLocal(`wheel_${bTag}${axIdx}${sTag}_pivot`, bogiePivot, [sgn * L.trackHalfW, 0, axZ], {
                    role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
                });
                const wMesh = makeMesh(`rail_wheel_${bTag}${axIdx}${sTag}`, sgn > 0 ? wheelGeoL : wheelGeoR, matWheel);
                wPivot.add(wMesh);
            }
        }
    }
    wheelGeoL.dispose();
    wheelGeoR.dispose();

    // 7. Standard Sockets & Analytical Collider
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.deckTopY + 0.38 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('exhaust_fx', chassisPivot, [0, L.hoodTopY + 0.34 * S, exhaustZ], [0, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('coupler_rear', chassisPivot, [0, L.deckBotY - 0.08 * S, -L.halfLen - 0.24 * S], [0, Math.PI, 0], { accepts: ['prop_small'] });
    addAutoCollider(chassisPivot, { name: 'col_loco_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontBogieZ - L.rearBogieZ).toFixed(4)) }
    });
}