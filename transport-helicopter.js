// Asset: transport_helicopter | Pack: military_tactics | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'transport_helicopter',
    name: 'Transport Helicopter',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'flyable_aircraft'],
    sceneTags: ['helicopter', 'aircraft', 'transport', 'military', 'rescue', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'sar_rescue', 'arctic_cargo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fuselageLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.6, max: 7.4, step: 0.4 },
        hasExternalPods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Utility',
            values: { colorway: 'tactical_olive', accentColor: '', fuselageLength: 6.4, hasExternalPods: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact SAR',
            values: { colorway: 'sar_rescue', accentColor: '', fuselageLength: 5.6, hasExternalPods: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Cargo Open',
            values: { colorway: 'tactical_olive', accentColor: '', fuselageLength: 7.4, hasExternalPods: true, openAmount: 0.85, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Ops Arctic',
            values: { colorway: 'arctic_cargo', accentColor: '#00E5FF', fuselageLength: 6.8, hasExternalPods: true, openAmount: 0.25, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Rescue Slick Open',
            values: { colorway: 'sar_rescue', accentColor: '#FF9E2C', fuselageLength: 6.0, hasExternalPods: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['armored_troop_carrier', 'helipad_beacon_platform', 'cargo_supply_crate', 'tactical_flight_pilot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLoftSurface, makeLatheProfile, makeTaperedTube,
        buildVehicleWheel, buildTelescopingPiston, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'sar_rescue', 'arctic_cargo'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fuselageLength = clamp(options.fuselageLength, 5.6, 7.4, 6.4);
    const hasExternalPods = options.hasExternalPods !== undefined ? Boolean(options.hasExternalPods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, fuselageLength, hasExternalPods, openAmount, nightMode, scale: S });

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
        tactical_olive: {
            hull: '#4B5842',
            belly: '#343D30',
            trim: '#282E34',
            stripe: '#D4A24C',
            metal: '#8A949E',
            seat: '#3B4239',
            light: '#FF9E2C',
            code: 'HV-42'
        },
        sar_rescue: {
            hull: '#EEF5FB',
            belly: '#C93B4B',
            trim: '#262D36',
            stripe: '#E86A2A',
            metal: '#B6C2CE',
            seat: '#2F3844',
            light: '#FF9E2C',
            code: 'SAR-07'
        },
        arctic_cargo: {
            hull: '#D8E3EC',
            belly: '#4A5B6B',
            trim: '#252C35',
            stripe: '#2F6FD6',
            metal: '#AEB9C4',
            seat: '#343E4A',
            light: '#00E5FF',
            code: 'ARC-19'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const accentHex = resolveHex(accentColor, pal.light);

    const bodyLen = fuselageLength * 0.56 * S;
    const tailBoomLen = fuselageLength * 0.44 * S;
    const L = strictLayout({
        S,
        fuselageLength: fuselageLength * S,
        bodyLen,
        tailBoomLen,
        cabinW: 1.96 * S,
        cabinHalfW: 0.98 * S,
        rWheel: 0.28 * S,
        tireW: 0.20 * S,
        bellyY: 0.56 * S,
        floorY: 0.68 * S,
        beltlineY: 1.34 * S,
        roofY: 2.18 * S,
        cabinFrontZ: bodyLen * 0.46,
        noseTipZ: bodyLen * 0.64,
        cabinRearZ: -bodyLen * 0.48,
        tailEndZ: -bodyLen * 0.48 - tailBoomLen,
        rotorMastY: 2.86 * S,
        rotorMastZ: 0.08 * S,
        rotorRadius: fuselageLength * 0.46 * S,
        tailRotorY: 2.58 * S,
        tailRotorZ: -bodyLen * 0.48 - tailBoomLen + 0.16 * S,
        rTailRotor: 0.58 * S,
        frontGearZ: bodyLen * 0.40,
        mainGearZ: -0.34 * S,
        mainTrackHalfW: 1.32 * S,
        sideDoorZ: -0.02 * S,
        sideDoorW: 1.08 * S,
        sideDoorH: 1.12 * S,
        sideDoorSlideMax: 0.86 * S,
        hasExternalPods: hasExternalPods ? 1 : 0
    });

    const matHull = makeMat('mat_heli_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.12, hdrClearcoat: 0.24, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matBelly = makeMat('mat_heli_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.52, metalness: 0.10, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_heli_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matStripe = makeMat('mat_heli_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.36, metalness: 0.14
    });
    const matMetal = makeMat('mat_heli_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_heli_chrome', 'metal_hardware', {
        color: '#D6E0EA', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBlade = makeMat('mat_heli_blade', 'secondary_trim', {
        color: '#252930', roughness: 0.48, metalness: 0.18, microKind: 'carbon_weave'
    });
    const matInterior = makeMat('mat_heli_interior', 'secondary_trim', {
        color: pal.seat, roughness: 0.78, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matTire = makeMat('mat_heli_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_heli_rim', 'metal_hardware', {
        color: '#9AA4AE', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matRotorDisc = makeMat('mat_heli_brake', 'metal_hardware', {
        color: '#636B76', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_heli_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.14, transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matSearchlight = makeMat('mat_heli_searchlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.35, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.85, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_heli_beacon', 'emissive_core', {
        color: accentHex, roughness: 0.12, metalness: 0.05,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.30, nightEmissive: accentHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_heli_nav_red', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.12, metalness: 0.05,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.25, nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_heli_nav_green', 'emissive_core', {
        color: '#32E875', roughness: 0.12, metalness: 0.05,
        emissive: '#32E875', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#32E875', dayEmissiveIntensity: 0.25, nightEmissive: '#32E875', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const matLiveryDecal = makeCanvasDecal('decal_heli_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(20, h * 0.22, w - 40, h * 0.14);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.66, w - 64);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.06 });

    const matAvionicsDecal = makeCanvasDecal('decal_heli_avionics', (ctx, w, h) => {
        ctx.fillStyle = '#0D161E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        for (let i = 0; i < 3; i++) {
            const x0 = 24 + i * 160;
            ctx.strokeRect(x0, 24, 144, h - 48);
            ctx.fillStyle = '#122938';
            ctx.fillRect(x0 + 6, 30, 132, h - 60);
        }
        ctx.strokeStyle = '#32E875';
        ctx.beginPath();
        ctx.arc(96, h * 0.5, 42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(200, h * 0.52, 112, 10);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('FLT-OK', 416, h * 0.52, 120);
    }, {
        width: 512, height: 192, transparent: false, roughness: 0.18, metalness: 0.08,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.45, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const ax = rHex(applied.accentColor, p.light);
        if (matByName.mat_heli_hull) matByName.mat_heli_hull.color.set(p.hull);
        if (matByName.mat_heli_belly) matByName.mat_heli_belly.color.set(p.belly);
        if (matByName.mat_heli_trim) matByName.mat_heli_trim.color.set(p.trim);
        if (matByName.mat_heli_stripe) matByName.mat_heli_stripe.color.set(p.stripe);
        if (matByName.mat_heli_metal) matByName.mat_heli_metal.color.set(p.metal);
        if (matByName.mat_heli_interior) matByName.mat_heli_interior.color.set(p.seat);
        if (matByName.mat_heli_beacon) {
            matByName.mat_heli_beacon.color.set(ax);
            setDayEmissive(matByName.mat_heli_beacon, ax, 0.30);
            setNightEmissive(matByName.mat_heli_beacon, ax, 1.65);
        }
    });

    // 1. Single-root aircraft hierarchy
    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-14, 14] }
    }));

    // 2. Lower hull boat-belly + nose radome (lofted along +Z)
    const hullProfile = (hw, topY, botY, chineY) => [
        [-hw * 0.72, botY],
        [hw * 0.72, botY],
        [hw, chineY],
        [hw * 0.96, topY],
        [-hw * 0.96, topY],
        [-hw, chineY]
    ];
    const bellyPath = [
        [0, 0, L.cabinRearZ - 0.16 * S],
        [0, 0, L.cabinRearZ + 0.14 * S],
        [0, 0, 0],
        [0, 0, L.cabinFrontZ - 0.10 * S],
        [0, 0, L.cabinFrontZ + 0.34 * S],
        [0, 0, L.noseTipZ]
    ];
    const bellyStations = [
        { t: 0.0, profile: hullProfile(L.cabinHalfW * 0.72, L.floorY + 0.06 * S, L.bellyY + 0.18 * S, L.bellyY + 0.30 * S) },
        { t: 0.12, profile: hullProfile(L.cabinHalfW * 0.98, L.floorY + 0.06 * S, L.bellyY, L.bellyY + 0.18 * S) },
        { t: 0.48, profile: hullProfile(L.cabinHalfW, L.floorY + 0.08 * S, L.bellyY, L.bellyY + 0.18 * S) },
        { t: 0.76, profile: hullProfile(L.cabinHalfW * 0.94, L.beltlineY - 0.08 * S, L.bellyY + 0.04 * S, L.bellyY + 0.24 * S) },
        { t: 0.90, profile: hullProfile(L.cabinHalfW * 0.68, L.beltlineY - 0.14 * S, L.bellyY + 0.16 * S, L.bellyY + 0.34 * S) },
        { t: 1.0, profile: hullProfile(L.cabinHalfW * 0.24, L.beltlineY - 0.32 * S, L.bellyY + 0.38 * S, L.bellyY + 0.46 * S) }
    ];
    const lowerHullGeo = makeLoftSurface(bellyPath, bellyStations, {
        tubularSeg: 18, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const lowerHullMesh = markNamedPart(makeMesh('fuselage_lower_hull', lowerHullGeo, matBelly));
    fuselagePivot.add(lowerHullMesh);
    lowerHullGeo.dispose();

    // Nose radome cap + chin FLIR sensor ball
    const radomeGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0.01 * S], [0.34 * S, 0.09 * S], [0.36 * S, 0.22 * S], [0, 0.24 * S]
    ], 14, [1.12, 1.0, 0.88]);
    radomeGeo.rotateX(Math.PI * 0.5);
    const noseRadome = makeMesh('nose_radome', radomeGeo, matTrim);
    noseRadome.position.set(0, L.bellyY + 0.46 * S, L.noseTipZ - 0.10 * S);
    fuselagePivot.add(noseRadome);
    radomeGeo.dispose();

    const flirMount = makeMesh('chin_flir_mount', makeRoundedBox(0.24 * S, 0.12 * S, 0.26 * S, 0.02 * S, 2, 2.4), matTrim);
    flirMount.position.set(0, L.bellyY + 0.20 * S, L.noseTipZ - 0.28 * S);
    const flirTurretGeo = makeLatheProfile([
        [0, -0.11 * S], [0.10 * S, -0.09 * S], [0.13 * S, 0], [0.10 * S, 0.09 * S], [0, 0.11 * S]
    ], 14);
    const flirBall = makeMesh('chin_flir_turret', flirTurretGeo, matTrim);
    flirBall.position.set(0, L.bellyY + 0.08 * S, L.noseTipZ - 0.28 * S);
    const flirLens = makeMesh('chin_flir_lens', makeRoundedBox(0.09 * S, 0.07 * S, 0.04 * S, 0.012 * S, 1, 2.6), matGlass, false);
    flirLens.position.set(0, L.bellyY + 0.08 * S, L.noseTipZ - 0.16 * S);
    const noseSearchlight = makeMesh('nose_searchlight_lens', makeRoundedBox(0.16 * S, 0.10 * S, 0.04 * S, 0.014 * S, 1, 2.6), matSearchlight, false);
    noseSearchlight.position.set(0.32 * S, L.bellyY + 0.28 * S, L.noseTipZ - 0.24 * S);
    fuselagePivot.add(flirMount, flirBall, flirLens, noseSearchlight);
    flirTurretGeo.dispose();

    // 3. Upper cabin frame, hollow troop bay, cockpit greenhouse & interior
    const cabinDeck = makeMesh('cabin_floor_deck', makeRoundedBox(L.cabinW * 0.90, 0.08 * S, L.bodyLen * 0.90, 0.016 * S, 1, 2.4), matTrim);
    cabinDeck.position.set(0, L.floorY + 0.02 * S, -0.04 * S);
    cabinDeck.userData.aoOccluder = false;
    fuselagePivot.add(cabinDeck);

    // Upper roof deck spanning cockpit to rear cargo opening
    const roofDeck = markNamedPart(makeMesh('cabin_roof_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW * 0.86, 0.20 * S, L.bodyLen * 0.86, 0.055 * S, 2, 2.4)), matHull));
    roofDeck.position.set(0, L.roofY - 0.06 * S, -0.10 * S);
    fuselagePivot.add(roofDeck);

    // Side structural walls ahead of and aft of the sliding side doors (leaving clean open doorway!)
    const doorFrontEdgeZ = L.sideDoorZ + L.sideDoorW * 0.5;
    const doorRearEdgeZ = L.sideDoorZ - L.sideDoorW * 0.5;
    const rearWallLen = Math.max(0.55 * S, doorRearEdgeZ - L.cabinRearZ);
    const fwdWallLen = Math.max(0.50 * S, L.cabinFrontZ - doorFrontEdgeZ);
    const wallH = L.roofY - L.floorY - 0.10 * S;
    const wallMidY = L.floorY + wallH * 0.5 + 0.04 * S;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wallX = sgn * (L.cabinHalfW - 0.09 * S);

        const rearWall = makeMesh(`cabin_rear_wall_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, wallH, rearWallLen, 0.032 * S, 2, 2.4)), matHull);
        rearWall.position.set(wallX, wallMidY, L.cabinRearZ + rearWallLen * 0.5);
        fuselagePivot.add(rearWall);

        // Recessed rear troop window on each rear side wall
        const winFrame = makeMesh(`cabin_window_frame_${side}`, makeRecessedPanel(0.08 * S, 0.42 * S, rearWallLen * 0.58, 0.032 * S, 0.04 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        winFrame.position.set(sgn * (L.cabinHalfW - 0.015 * S), L.beltlineY + 0.30 * S, L.cabinRearZ + rearWallLen * 0.52);
        const winGlass = makeMesh(`cabin_window_glass_${side}`, makeRoundedBox(0.02 * S, 0.34 * S, rearWallLen * 0.50, 0.006 * S, 1, 2.4), matGlass, false);
        winGlass.position.set(sgn * (L.cabinHalfW - 0.035 * S), L.beltlineY + 0.30 * S, L.cabinRearZ + rearWallLen * 0.52);
        fuselagePivot.add(winFrame, winGlass);

        // Forward side wall below cockpit side window + door sill + upper header
        const fwdLowerWall = makeMesh(`cockpit_side_sill_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.beltlineY - L.floorY, fwdWallLen, 0.028 * S, 2, 2.4)), matHull);
        fwdLowerWall.position.set(wallX, (L.beltlineY + L.floorY) * 0.5, doorFrontEdgeZ + fwdWallLen * 0.5);
        const doorSill = makeMesh(`door_step_sill_${side}`, makeRoundedBox(0.22 * S, 0.08 * S, L.sideDoorW + 0.14 * S, 0.018 * S, 1, 2.4), matTrim);
        doorSill.position.set(sgn * (L.cabinHalfW - 0.04 * S), L.floorY + 0.03 * S, L.sideDoorZ);
        const doorHeader = makeMesh(`door_header_beam_${side}`, makeRoundedBox(0.18 * S, 0.18 * S, L.sideDoorW + 0.18 * S, 0.026 * S, 2, 2.4), matHull);
        doorHeader.position.set(wallX, L.roofY - 0.16 * S, L.sideDoorZ);
        fuselagePivot.add(fwdLowerWall, doorSill, doorHeader);

        // Upper & lower external sliding door rails
        const railLen = L.sideDoorW + L.sideDoorSlideMax + 0.16 * S;
        const railCenterZ = L.sideDoorZ - L.sideDoorSlideMax * 0.42;
        const topRail = makeMesh(`door_rail_top_${side}`, makeRoundedBox(0.06 * S, 0.055 * S, railLen, 0.012 * S, 1, 2.4), matMetal);
        topRail.position.set(sgn * (L.cabinHalfW + 0.028 * S), L.roofY - 0.22 * S, railCenterZ);
        const botRail = makeMesh(`door_rail_bot_${side}`, makeRoundedBox(0.06 * S, 0.048 * S, railLen, 0.010 * S, 1, 2.4), matMetal);
        botRail.position.set(sgn * (L.cabinHalfW + 0.028 * S), L.floorY + 0.04 * S, railCenterZ);
        fuselagePivot.add(topRail, botRail);

        // 512px Livery decal on unobstructed rear fuselage flank
        mountSurfaceDecal(`livery_flank_${side}`, rearWall, matLiveryDecal, [rearWallLen * 0.72, 0.36 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, offsetUV: [0, -0.26 * S], conformToSurface: 'auto', parent: fuselagePivot
        });
    }

    // Forward cabin bulkhead (separating cockpit & troop bay with central pass-through arch)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bhPillar = makeMesh(`cabin_bulkhead_${side}`, makeRoundedBox(0.42 * S, wallH, 0.10 * S, 0.016 * S, 1, 2.4), matTrim);
        bhPillar.position.set(sgn * (L.cabinHalfW - 0.30 * S), wallMidY, doorFrontEdgeZ + 0.04 * S);
        bhPillar.userData.aoOccluder = false;
        fuselagePivot.add(bhPillar);
    }

    // Troop bay interior bench seats (left & right along walls)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bench = makeMesh(`troop_bench_${side}`, makeRoundedBox(0.36 * S, 0.08 * S, L.bodyLen * 0.48, 0.018 * S, 1, 2.4), matInterior);
        bench.position.set(sgn * (L.cabinHalfW - 0.32 * S), L.floorY + 0.38 * S, L.cabinRearZ + rearWallLen * 0.68);
        bench.userData.aoOccluder = false;
        const benchBack = makeMesh(`troop_bench_back_${side}`, makeRoundedBox(0.07 * S, 0.42 * S, L.bodyLen * 0.46, 0.014 * S, 1, 2.4), matInterior);
        benchBack.position.set(sgn * (L.cabinHalfW - 0.19 * S), L.floorY + 0.62 * S, L.cabinRearZ + rearWallLen * 0.68);
        benchBack.userData.aoOccluder = false;
        fuselagePivot.add(bench, benchBack);
    }

    // 4. Cockpit windshield pillars, glass, dual pilot seats & avionics console
    const wsBotZ = L.cabinFrontZ + 0.28 * S;
    const wsTopZ = L.cabinFrontZ - 0.22 * S;
    const wsBotY = L.beltlineY - 0.06 * S;
    const wsTopY = L.roofY - 0.12 * S;
    const wsHalfWBot = L.cabinHalfW * 0.86;
    const wsHalfWTop = L.cabinHalfW * 0.72;

    makeStrutBetween('cockpit_center_mullion', [0, wsBotY, wsBotZ], [0, wsTopY, wsTopZ], 0.045 * S, matTrim, { embed: 0.03 * S, parent: fuselagePivot });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(`cockpit_apillar_${side}`, [sgn * wsHalfWBot, wsBotY, wsBotZ - 0.06 * S], [sgn * wsHalfWTop, wsTopY, wsTopZ], 0.052 * S, matHull, { embed: 0.03 * S, parent: fuselagePivot });
        makeStrutBetween(`cockpit_bpillar_${side}`, [sgn * (L.cabinHalfW - 0.08 * S), wsBotY, doorFrontEdgeZ + 0.06 * S], [sgn * wsHalfWTop, wsTopY, doorFrontEdgeZ + 0.06 * S], 0.052 * S, matHull, { embed: 0.03 * S, parent: fuselagePivot });
        makeStrutBetween(`cockpit_brow_side_${side}`, [sgn * wsHalfWTop, wsTopY, wsTopZ], [sgn * wsHalfWTop, wsTopY, doorFrontEdgeZ + 0.04 * S], 0.048 * S, matHull, { embed: 0.03 * S, parent: fuselagePivot });
    }
    makeStrutBetween('cockpit_brow_front', [-wsHalfWTop, wsTopY, wsTopZ], [wsHalfWTop, wsTopY, wsTopZ], 0.055 * S, matHull, { embed: 0.03 * S, parent: fuselagePivot });

    // Front & side cockpit glass panels
    const wsDx = wsTopZ - wsBotZ;
    const wsDy = wsTopY - wsBotY;
    const wsLen = Math.hypot(wsDx, wsDy);
    const wsTiltX = -Math.atan2(wsBotZ - wsTopZ, wsDy);
    const frontGlass = makeMesh('cockpit_windshield_glass', makeRoundedBox(wsHalfWBot * 1.88, wsLen * 0.96, 0.024 * S, 0.008 * S, 1, 2.4), matGlass, false);
    frontGlass.position.set(0, (wsBotY + wsTopY) * 0.5, (wsBotZ + wsTopZ) * 0.5);
    frontGlass.rotation.x = wsTiltX;
    fuselagePivot.add(frontGlass);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sideGlass = makeMesh(`cockpit_side_glass_${side}`, makeRoundedBox(0.022 * S, (wsTopY - wsBotY) * 0.92, fwdWallLen * 0.92, 0.008 * S, 1, 2.4), matGlass, false);
        sideGlass.position.set(sgn * (L.cabinHalfW - 0.14 * S), (wsBotY + wsTopY) * 0.5, doorFrontEdgeZ + fwdWallLen * 0.52);
        sideGlass.rotation.z = sgn * 0.16;
        fuselagePivot.add(sideGlass);
    }

    // Cockpit avionics glare shield + 512px MFD + dual pilot seats
    const glareShield = makeMesh('cockpit_glare_shield', makeRoundedBox(L.cabinW * 0.72, 0.24 * S, 0.44 * S, 0.03 * S, 2, 2.4), matTrim);
    glareShield.position.set(0, L.beltlineY - 0.12 * S, L.cabinFrontZ + 0.04 * S);
    glareShield.userData.aoOccluder = false;
    fuselagePivot.add(glareShield);
    mountSurfaceDecal('cockpit_avionics_mfd', glareShield, matAvionicsDecal, [L.cabinW * 0.62, 0.16 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: fuselagePivot
    });

    const pilotSeatZ = doorFrontEdgeZ + fwdWallLen * 0.44;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sx = sgn * 0.42 * S;
        const seatBase = makeMesh(`pilot_seat_base_${side}`, makeRoundedBox(0.42 * S, 0.14 * S, 0.44 * S, 0.024 * S, 1, 2.4), matInterior);
        seatBase.position.set(sx, L.floorY + 0.34 * S, pilotSeatZ);
        seatBase.userData.aoOccluder = false;
        const seatBack = makeMesh(`pilot_seat_back_${side}`, makeRoundedBox(0.40 * S, 0.62 * S, 0.12 * S, 0.024 * S, 1, 2.4), matInterior);
        seatBack.position.set(sx, L.floorY + 0.68 * S, pilotSeatZ - 0.18 * S);
        seatBack.rotation.x = -0.12;
        seatBack.userData.aoOccluder = false;
        const cyclic = makeStrutBetween(`pilot_cyclic_${side}`, [sx, L.floorY + 0.12 * S, pilotSeatZ + 0.28 * S], [sx, L.floorY + 0.56 * S, pilotSeatZ + 0.20 * S], 0.018 * S, matTrim, { parent: fuselagePivot });
        cyclic.userData.aoOccluder = false;
        fuselagePivot.add(seatBase, seatBack);
    }

    // 5. Twin turboshaft engine nacelles, transmission doghouse & exhausts
    const doghouse = markNamedPart(makeMesh('engine_doghouse', bakeConvexEdgeHighlight(makeRoundedBox(1.14 * S, 0.44 * S, 1.88 * S, 0.09 * S, 2, 2.4)), matHull));
    doghouse.position.set(0, L.roofY + 0.18 * S, L.rotorMastZ - 0.18 * S);
    fuselagePivot.add(doghouse);

    const exhaustNozzleGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.04 * S], [0.14 * S, 0.34 * S], [0.11 * S, 0.36 * S], [0, 0.34 * S]
    ], 12);
    exhaustNozzleGeo.rotateX(-Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nacX = sgn * 0.54 * S;
        const nacY = L.roofY + 0.16 * S;
        const nacGeo = makeLoftSurface([
            [nacX, nacY, L.rotorMastZ - 1.12 * S],
            [nacX, nacY, L.rotorMastZ - 0.32 * S],
            [nacX, nacY, L.rotorMastZ + 0.56 * S],
            [nacX, nacY, L.rotorMastZ + 0.92 * S]
        ], [
            { t: 0.0, profile: 'circle', scaleX: 0.19 * S, scaleY: 0.18 * S },
            { t: 0.35, profile: 'circle', scaleX: 0.27 * S, scaleY: 0.24 * S },
            { t: 0.80, profile: 'circle', scaleX: 0.26 * S, scaleY: 0.23 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.18 * S, scaleY: 0.16 * S }
        ], { tubularSeg: 12, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
        fuselagePivot.add(makeMesh(`engine_nacelle_${side}`, nacGeo, matHull));
        nacGeo.dispose();

        const intake = makeMesh(`engine_intake_${side}`, makeRecessedPanel(0.28 * S, 0.24 * S, 0.10 * S, 0.026 * S, 0.05 * S, 0.008 * S, { upAxis: '+z' }), matTrim);
        intake.position.set(nacX, nacY, L.rotorMastZ + 0.90 * S);
        const exhaust = makeMesh(`engine_exhaust_${side}`, exhaustNozzleGeo, matMetal);
        exhaust.position.set(nacX, nacY, L.rotorMastZ - 1.10 * S);
        exhaust.rotation.y = sgn * 0.18;
        fuselagePivot.add(intake, exhaust);
    }
    exhaustNozzleGeo.dispose();

    // Main rotor mast housing collar
    const mastShaftGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.18 * S, 0.16 * S], [0.13 * S, 0.22 * S], [0.13 * S, 0.44 * S], [0, 0.46 * S]
    ], 14);
    const mastCollar = makeMesh('main_rotor_mast', mastShaftGeo, matMetal);
    mastCollar.position.set(0, L.roofY + 0.36 * S, L.rotorMastZ);
    fuselagePivot.add(mastCollar);
    mastShaftGeo.dispose();

    // 6. Articulated Main Rotor Pivot (4 sculpted airfoil blades)
    const rotorMainPivot = markNamedPart(mountPivotAtLocal('rotor_main_pivot', fuselagePivot, [0, L.rotorMastY, L.rotorMastZ], {
        role: 'main_rotor', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 140, spinAxis: 'y' }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.10 * S], [0.22 * S, -0.09 * S], [0.28 * S, 0], [0.24 * S, 0.10 * S], [0.12 * S, 0.16 * S], [0, 0.17 * S]
    ], 16);
    rotorMainPivot.add(makeMesh('main_rotor_hub', hubGeo, matTrim));
    hubGeo.dispose();

    const bladeGeo = makeLoftSurface([
        [0.24 * S, 0, 0],
        [0.52 * S, 0.01 * S, 0],
        [L.rotorRadius * 0.65, -0.01 * S, 0],
        [L.rotorRadius, -0.04 * S, 0]
    ], [
        { t: 0.0, profile: 'airfoil', thickness: 0.042 * S, chord: 0.16 * S },
        { t: 0.12, profile: 'airfoil', thickness: 0.036 * S, chord: 0.24 * S },
        { t: 0.72, profile: 'airfoil', thickness: 0.032 * S, chord: 0.24 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.022 * S, chord: 0.19 * S }
    ], { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const armGrp = makeOffsetGroup(rotorMainPivot, `main_blade_arm_${i + 1}`, { rot: [0, ang, 0] });
        const cuff = makeMesh(`main_blade_cuff_${i + 1}`, makeRoundedBox(0.28 * S, 0.08 * S, 0.12 * S, 0.018 * S, 1, 2.4), matMetal);
        cuff.position.set(0.26 * S, 0, 0);
        const blade = makeMesh(`main_rotor_blade_${i + 1}`, bladeGeo, matBlade);
        const tipCap = makeMesh(`main_blade_tip_${i + 1}`, makeRoundedBox(0.20 * S, 0.026 * S, 0.20 * S, 0.008 * S, 1, 2.4), matStripe);
        tipCap.position.set(L.rotorRadius - 0.10 * S, -0.038 * S, 0);
        armGrp.add(cuff, blade, tipCap);
    }
    bladeGeo.dispose();

    // 7. Tapered Tail Boom, Dorsal Drive Fairing, Vertical Fin, Stabilator & Tail Rotor
    const tailBoomY0 = L.roofY - 0.38 * S;
    const tailBoomY1 = L.roofY - 0.24 * S;
    const tailBoomGeo = makeLoftSurface([
        [0, tailBoomY0, L.cabinRearZ + 0.22 * S],
        [0, tailBoomY0 + 0.05 * S, L.cabinRearZ - L.tailBoomLen * 0.35],
        [0, tailBoomY1 - 0.02 * S, L.cabinRearZ - L.tailBoomLen * 0.72],
        [0, tailBoomY1, L.tailEndZ]
    ], [
        { t: 0.0, profile: 'rect', scaleX: 0.52 * S, scaleY: 0.42 * S },
        { t: 0.35, profile: 'rect', scaleX: 0.34 * S, scaleY: 0.30 * S },
        { t: 0.72, profile: 'rect', scaleX: 0.22 * S, scaleY: 0.22 * S },
        { t: 1.0, profile: 'rect', scaleX: 0.15 * S, scaleY: 0.18 * S }
    ], { tubularSeg: 14, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    fuselagePivot.add(markNamedPart(makeMesh('tail_boom', tailBoomGeo, matHull)));
    tailBoomGeo.dispose();

    // Upward dorsal drive-shaft fairing on top of tail boom (normalHint [0,1,0], scaleX = +Y height, scaleY = +X half-width)
    const dorsalFairingGeo = makeLoftSurface([
        [0, tailBoomY0 + 0.36 * S, L.cabinRearZ + 0.16 * S],
        [0, tailBoomY1 + 0.16 * S, L.tailEndZ + 0.14 * S]
    ], [
        { t: 0.0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.22 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.09 * S, scaleY: 0.11 * S }
    ], { tubularSeg: 8, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true });
    fuselagePivot.add(makeMesh('tail_drive_fairing', dorsalFairingGeo, matBelly));
    dorsalFairingGeo.dispose();

    // Swept vertical tail fin (normalHint [1,0,0], binormalHint [0,0,1])
    const vFinGeo = makeLoftSurface([
        [0, tailBoomY1 - 0.06 * S, L.tailEndZ + 0.38 * S],
        [0, tailBoomY1 + 0.54 * S, L.tailEndZ + 0.16 * S],
        [0, tailBoomY1 + 1.18 * S, L.tailEndZ - 0.12 * S]
    ], [
        { t: 0.0, profile: 'airfoil', thickness: 0.20 * S, chord: 0.78 * S },
        { t: 0.5, profile: 'airfoil', thickness: 0.16 * S, chord: 0.62 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.11 * S, chord: 0.44 * S }
    ], { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
    const vFinMesh = markNamedPart(makeMesh('tail_vertical_fin', vFinGeo, matHull));
    fuselagePivot.add(vFinMesh);
    vFinGeo.dispose();

    // Tail fin top anti-collision strobe + ventral tail bumper skid
    const tailStrobe = makeMesh('tail_beacon_strobe', makeRoundedBox(0.09 * S, 0.09 * S, 0.12 * S, 0.02 * S, 1, 2.4), matBeacon, false);
    tailStrobe.position.set(0, tailBoomY1 + 1.22 * S, L.tailEndZ - 0.10 * S);
    const tailBumper = makeStrutBetween('tail_bumper_skid', [0, tailBoomY1 - 0.12 * S, L.tailEndZ + 0.56 * S], [0, tailBoomY1 - 0.46 * S, L.tailEndZ + 0.18 * S], 0.032 * S, matTrim, { embed: 0.02 * S, parent: fuselagePivot });
    fuselagePivot.add(tailStrobe);
    void tailBumper;

    // Horizontal tail stabilator with endplate winglets
    const hStabGeo = makeLoftSurface([
        [-1.08 * S, tailBoomY1 + 0.02 * S, L.tailEndZ + 0.56 * S],
        [0, tailBoomY1 + 0.02 * S, L.tailEndZ + 0.64 * S],
        [1.08 * S, tailBoomY1 + 0.02 * S, L.tailEndZ + 0.56 * S]
    ], [
        { t: 0.0, profile: 'airfoil', thickness: 0.07 * S, chord: 0.36 * S },
        { t: 0.5, profile: 'airfoil', thickness: 0.09 * S, chord: 0.46 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.07 * S, chord: 0.36 * S }
    ], { tubularSeg: 10, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
    fuselagePivot.add(makeMesh('tail_stabilator', hStabGeo, matBelly));
    hStabGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const endplate = makeMesh(`tail_endplate_${side}`, makeRoundedBox(0.04 * S, 0.34 * S, 0.38 * S, 0.012 * S, 1, 2.4), matStripe);
        endplate.position.set(sgn * 1.08 * S, tailBoomY1 + 0.04 * S, L.tailEndZ + 0.56 * S);
        fuselagePivot.add(endplate);
    }

    // Tail rotor gearbox shaft + articulated tail_rotor_pivot (on +X side of vertical fin)
    const tailGearboxX = 0.24 * S;
    makeStrutBetween('tail_rotor_shaft', [0.02 * S, L.tailRotorY, L.tailRotorZ], [tailGearboxX, L.tailRotorY, L.tailRotorZ], 0.065 * S, matMetal, { embed: 0.02 * S, parent: fuselagePivot });
    const rotorTailPivot = markNamedPart(mountPivotAtLocal('rotor_tail_pivot', fuselagePivot, [tailGearboxX, L.tailRotorY, L.tailRotorZ], {
        role: 'tail_rotor', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 420, spinAxis: 'x' }
    }));
    const tailHubGeo = makeLatheProfile([
        [0, -0.06 * S], [0.09 * S, -0.05 * S], [0.10 * S, 0.04 * S], [0.06 * S, 0.08 * S], [0, 0.09 * S]
    ], 12);
    tailHubGeo.rotateZ(-Math.PI * 0.5);
    rotorTailPivot.add(makeMesh('tail_rotor_hub', tailHubGeo, matTrim));
    tailHubGeo.dispose();

    const tailBladeGeo = makeRoundedBox(0.024 * S, L.rTailRotor, 0.11 * S, 0.008 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const arm = makeOffsetGroup(rotorTailPivot, `tail_blade_arm_${i + 1}`, { rot: [ang, 0, 0] });
        const tBlade = makeMesh(`tail_rotor_blade_${i + 1}`, tailBladeGeo, matBlade);
        tBlade.position.set(0.02 * S, L.rTailRotor * 0.5, 0);
        const tTip = makeMesh(`tail_blade_tip_${i + 1}`, makeRoundedBox(0.028 * S, 0.10 * S, 0.115 * S, 0.006 * S, 1, 2.4), matStripe);
        tTip.position.set(0.02 * S, L.rTailRotor - 0.05 * S, 0);
        arm.add(tBlade, tTip);
    }
    tailBladeGeo.dispose();

    // 8. Articulated Sliding Side Troop Doors (prismatic_slide along -Z)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, fuselagePivot, [sgn * (L.cabinHalfW + 0.03 * S), L.floorY + L.sideDoorH * 0.5 + 0.06 * S, L.sideDoorZ], {
            role: 'sliding_door', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.sideDoorSlideMax, 0] }, defaultOpenRatio: openAmount
        }));
        const doorHost = makeOffsetGroup(doorPivot, `door_${side}_offset`, { pos: [0, 0, -openAmount * L.sideDoorSlideMax] });
        const doorPanel = makeMesh(`door_panel_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.sideDoorH, L.sideDoorW, 0.02 * S, 2, 2.4)), matHull);
        const doorWinFrame = makeMesh(`door_window_frame_${side}`, makeRecessedPanel(0.06 * S, 0.44 * S, L.sideDoorW * 0.66, 0.028 * S, 0.035 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        doorWinFrame.position.set(sgn * 0.022 * S, 0.22 * S, 0);
        const doorGlass = makeMesh(`door_window_glass_${side}`, makeRoundedBox(0.018 * S, 0.36 * S, L.sideDoorW * 0.58, 0.006 * S, 1, 2.4), matGlass, false);
        doorGlass.position.set(sgn * 0.015 * S, 0.22 * S, 0);
        const doorHandle = makeMesh(`door_handle_${side}`, makeRoundedBox(0.04 * S, 0.05 * S, 0.16 * S, 0.01 * S, 1, 2.4), matMetal);
        doorHandle.position.set(sgn * 0.048 * S, -0.06 * S, L.sideDoorW * 0.34);
        doorHost.add(doorPanel, doorWinFrame, doorGlass, doorHandle);
    }

    // 9. Articulated Rear Cargo Ramp + Twin Telescoping Hydraulic Actuators
    const rampLen = 0.88 * S;
    const rampW = L.cabinW * 0.68;
    const cargoRampPivot = markNamedPart(mountPivotAtLocal('cargo_ramp_pivot', fuselagePivot, [0, L.floorY + 0.02 * S, L.cabinRearZ + 0.04 * S], {
        role: 'cargo_ramp', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-72, 0] }, defaultOpenRatio: openAmount
    }));
    const cargoRampHost = makeOffsetGroup(cargoRampPivot, 'cargo_ramp_offset', { rot: [-openAmount * 1.12, 0, 0] });
    const rampSlab = makeMesh('cargo_ramp_slab', bakeConvexEdgeHighlight(makeRoundedBox(rampW, 0.10 * S, rampLen, 0.022 * S, 2, 2.4)), matBelly);
    rampSlab.position.set(0, 0.28 * S, -rampLen * 0.44);
    rampSlab.rotation.x = 0.66;
    const rampLip = makeMesh('cargo_ramp_lip', makeRoundedBox(rampW * 0.94, 0.05 * S, 0.16 * S, 0.012 * S, 1, 2.4), matMetal);
    rampLip.position.set(0, 0.56 * S, -rampLen * 0.84);
    rampLip.rotation.x = 0.66;
    cargoRampHost.add(rampSlab, rampLip);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        buildTelescopingPiston(
            `ramp_piston_${side}`,
            fuselagePivot,
            [sgn * (rampW * 0.5 + 0.06 * S), L.beltlineY - 0.04 * S, L.cabinRearZ + 0.16 * S],
            cargoRampHost,
            [sgn * (rampW * 0.46), 0.30 * S, -rampLen * 0.44],
            [0.028 * S, 0.017 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.2 }
        );
    }

    // 10. Tricycle Wheeled Landing Gear (Zero-Clip Fork & Sponson Pods, radial_x AO)
    // Front twin-wheel nose gear
    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, L.bellyY + 0.04 * S, L.frontGearZ], {
        role: 'landing_gear_retract', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 75] }
    }));
    const noseStrutTopY = 0;
    const noseStrutBotY = -(L.bellyY + 0.04 * S - L.rWheel);
    makeStrutBetween('nose_gear_oleo', [0, noseStrutTopY + 0.04 * S, 0], [0, noseStrutBotY + 0.14 * S, 0], [0.052 * S, 0.036 * S], matChrome, { embed: 0.02 * S, parent: gearFrontPivot });
    makeStrutBetween('nose_gear_brace', [0, noseStrutTopY + 0.02 * S, -0.26 * S], [0, noseStrutBotY + 0.18 * S, 0], 0.026 * S, matTrim, { embed: 0.02 * S, parent: gearFrontPivot });
    const noseYoke = makeMesh('nose_gear_yoke', makeRoundedBox(0.32 * S, 0.06 * S, 0.08 * S, 0.014 * S, 1, 2.4), matMetal);
    noseYoke.position.set(0, noseStrutBotY + 0.14 * S, 0);
    gearFrontPivot.add(noseYoke);
    makeStrutBetween('nose_gear_axle', [-0.15 * S, noseStrutBotY, 0], [0.15 * S, noseStrutBotY, 0], 0.032 * S, matMetal, { embed: 0.01 * S, parent: gearFrontPivot });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`nose_fork_leg_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.14 * S, noseStrutBotY + 0.14 * S, 0], [sgn * 0.14 * S, noseStrutBotY, 0], 0.024 * S, matMetal, { embed: 0.015 * S, parent: gearFrontPivot });
    }
    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, noseStrutBotY, 0], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, { scale: S, wheelR: L.rWheel * 0.84, tireW: L.tireW * 0.85, side: 'l', spokeCount: 5 }, {
        tire: matTire, rim: matRim, rotor: matRotorDisc, caliper: matTrim
    });

    // Main left & right landing gear sponsons + trailing oleo arms + wheels
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sponson = makeMesh(`gear_sponson_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.36 * S, 1.32 * S, 0.08 * S, 2, 2.4)), matBelly);
        sponson.position.set(sgn * (L.cabinHalfW + 0.12 * S), L.bellyY + 0.18 * S, L.mainGearZ + 0.08 * S);
        fuselagePivot.add(sponson);

        // Nav light on each sponson leading tip (left = red, right = green)
        const navLight = makeMesh(`sponson_nav_${side}`, makeRoundedBox(0.08 * S, 0.07 * S, 0.09 * S, 0.02 * S, 1, 2.4), sgn > 0 ? matNavRed : matNavGreen, false);
        navLight.position.set(sgn * (L.cabinHalfW + 0.30 * S), L.bellyY + 0.22 * S, L.mainGearZ + 0.72 * S);
        fuselagePivot.add(navLight);

        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * (L.cabinHalfW + 0.18 * S), L.bellyY + 0.12 * S, L.mainGearZ], {
            role: 'landing_gear_retract', order: 'XYZ', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-60, 0] : [0, 60] }
        }));
        const wheelLocalX = sgn * (L.mainTrackHalfW - (L.cabinHalfW + 0.18 * S));
        const wheelLocalY = -(L.bellyY + 0.12 * S - L.rWheel);
        makeStrutBetween(`main_gear_strut_${side}`, [0, 0.04 * S, 0], [wheelLocalX - sgn * 0.10 * S, wheelLocalY + 0.06 * S, 0], [0.052 * S, 0.038 * S], matChrome, { embed: 0.02 * S, parent: gearPivot });
        makeStrutBetween(`main_gear_drag_${side}`, [0, 0.02 * S, 0.26 * S], [wheelLocalX - sgn * 0.10 * S, wheelLocalY + 0.06 * S, 0], 0.028 * S, matTrim, { embed: 0.02 * S, parent: gearPivot });
        makeStrutBetween(`main_gear_axle_${side}`, [wheelLocalX - sgn * 0.12 * S, wheelLocalY, 0], [wheelLocalX, wheelLocalY, 0], 0.038 * S, matMetal, { embed: 0.015 * S, parent: gearPivot });

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, gearPivot, [wheelLocalX, wheelLocalY, 0], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, {
            tire: matTire, rim: matRim, rotor: matRotorDisc, caliper: matStripe
        });
    }

    // 11. Hero Asymmetry: Left Rescue Hoist Winch + Right Nose Refueling Probe & Comms Mast
    const hoistBase = makeMesh('rescue_hoist_housing', makeRoundedBox(0.24 * S, 0.22 * S, 0.42 * S, 0.04 * S, 2, 2.4), matTrim);
    hoistBase.position.set(L.cabinHalfW + 0.12 * S, L.roofY - 0.06 * S, L.sideDoorZ + 0.18 * S);
    const hoistDrumGeo = makeLatheProfile([[0, -0.09 * S], [0.08 * S, -0.09 * S], [0.08 * S, 0.09 * S], [0, 0.09 * S]], 12);
    hoistDrumGeo.rotateZ(Math.PI * 0.5);
    const hoistDrum = makeMesh('rescue_hoist_drum', hoistDrumGeo, matStripe);
    hoistDrum.position.set(L.cabinHalfW + 0.24 * S, L.roofY - 0.06 * S, L.sideDoorZ + 0.18 * S);
    fuselagePivot.add(hoistBase, hoistDrum);
    hoistDrumGeo.dispose();

    // Right-side refueling / pitot sensor probe + dorsal blade antenna
    const probeGeo = makeTaperedTube([
        [-L.cabinHalfW * 0.88, L.bellyY + 0.48 * S, L.cabinFrontZ - 0.14 * S],
        [-L.cabinHalfW * 0.84, L.bellyY + 0.46 * S, L.noseTipZ + 0.42 * S]
    ], [0.036 * S, 0.018 * S], 8, 8);
    fuselagePivot.add(makeMesh('nose_refuel_probe_r', probeGeo, matMetal));
    probeGeo.dispose();

    const roofAntenna = makeMesh('comms_blade_antenna', makeRoundedBox(0.035 * S, 0.30 * S, 0.16 * S, 0.008 * S, 1, 2.4), matTrim);
    roofAntenna.position.set(-0.22 * S, L.roofY + 0.46 * S, L.cabinRearZ + 0.36 * S);
    roofAntenna.rotation.x = -0.28;
    fuselagePivot.add(roofAntenna);

    // 12. Structure Knob (`hasExternalPods`): Stub Wings & Underslung Ferry Fuel Tanks
    if (hasExternalPods) {
        const tankGeo = makeLatheProfile([
            [0, -0.82 * S],
            [0.10 * S, -0.76 * S],
            [0.20 * S, -0.52 * S],
            [0.21 * S, 0.48 * S],
            [0.14 * S, 0.74 * S],
            [0, 0.84 * S]
        ], 14);
        tankGeo.rotateX(Math.PI * 0.5);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const stubGeo = makeLoftSurface([
                [sgn * (L.cabinHalfW - 0.08 * S), L.roofY - 0.34 * S, L.rotorMastZ - 0.18 * S],
                [sgn * (L.cabinHalfW + 0.86 * S), L.roofY - 0.46 * S, L.rotorMastZ - 0.26 * S]
            ], [
                { t: 0.0, profile: 'airfoil', thickness: 0.14 * S, chord: 0.64 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.09 * S, chord: 0.46 * S }
            ], { tubularSeg: 6, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
            fuselagePivot.add(makeMesh(`stub_wing_${side}`, stubGeo, matHull));
            stubGeo.dispose();

            const pylon = makeMesh(`pod_pylon_${side}`, makeRoundedBox(0.10 * S, 0.24 * S, 0.52 * S, 0.018 * S, 1, 2.4), matTrim);
            pylon.position.set(sgn * (L.cabinHalfW + 0.62 * S), L.roofY - 0.56 * S, L.rotorMastZ - 0.24 * S);
            const tank = makeMesh(`aux_fuel_tank_${side}`, tankGeo, matBelly);
            tank.position.set(sgn * (L.cabinHalfW + 0.62 * S), L.roofY - 0.78 * S, L.rotorMastZ - 0.22 * S);
            const band = makeMesh(`aux_tank_band_${side}`, makeRoundedBox(0.43 * S, 0.08 * S, 0.18 * S, 0.02 * S, 1, 2.4), matStripe);
            band.position.set(sgn * (L.cabinHalfW + 0.62 * S), L.roofY - 0.78 * S, L.rotorMastZ + 0.06 * S);
            fuselagePivot.add(pylon, tank, band);
        }
        tankGeo.dispose();
    }

    // 13. Strongly-Bound Sockets & Analytical Colliders
    addSocket('driver_seat', fuselagePivot, [-0.42 * S, L.floorY + 0.42 * S, pilotSeatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', fuselagePivot, [0.42 * S, L.floorY + 0.42 * S, pilotSeatZ], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', fuselagePivot, [L.cabinHalfW - 0.34 * S, L.floorY + 0.44 * S, L.cabinRearZ + rearWallLen * 0.56], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_3', fuselagePivot, [-(L.cabinHalfW - 0.34 * S), L.floorY + 0.44 * S, L.cabinRearZ + rearWallLen * 0.56], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('cargo_slot_1', fuselagePivot, [0, L.floorY + 0.08 * S, L.sideDoorZ - 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('thruster_fx_1', fuselagePivot, [0.54 * S, L.roofY + 0.16 * S, L.rotorMastZ - 1.44 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-0.54 * S, L.roofY + 0.16 * S, L.rotorMastZ - 1.44 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addCollider({
        name: 'col_heli_fuselage',
        type: 'box',
        parentNode: fuselagePivot,
        center: [0, (L.roofY + 0.42 * S) * 0.5, 0.18 * S],
        halfExtents: [L.mainTrackHalfW + 0.12 * S, (L.roofY + 0.42 * S) * 0.5, L.bodyLen * 0.56],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_heli_tailboom',
        type: 'box',
        parentNode: fuselagePivot,
        center: [0, tailBoomY1 + 0.38 * S, (L.cabinRearZ + L.tailEndZ) * 0.5],
        halfExtents: [0.56 * S, 0.86 * S, L.tailBoomLen * 0.52],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_heli_rotor_disc',
        type: 'box',
        parentNode: rotorMainPivot,
        center: [0, 0, 0],
        halfExtents: [L.rotorRadius, 0.16 * S, L.rotorRadius],
        layer: 'vehicle'
    });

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
            wingSpan: Number((L.rotorRadius * 2).toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontGearZ - L.mainGearZ).toFixed(4))
        }
    });
}