// Asset: airport_hangar_bay | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16D_world_landmark) | Rig: static_diorama
// Hollow vaulted aviation hangar bay with articulated sliding doors, control annex, radar spire & apron floodlights

export const meta = {
    id: 'airport_hangar_bay',
    name: 'Airport Hangar Bay',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 16.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'aircraft_shelter', 'sliding_hangar_doors', 'night_beacon'],
    sceneTags: ['airport', 'hangar', 'aviation', 'bay', 'landmark', 'control_tower', 'industrial', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_sky_blue', options: ['civic_sky_blue', 'cargo_amber', 'tactical_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.12, step: 0.05 },
        doorOpen: { type: 'number', group: 'state', default: 0.45, min: 0.0, max: 1.0, step: 0.05 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.08, step: 0.04 }
    },
    presets: {
        default_hero: {
            label: 'Civic Aviation Hangar',
            values: { colorway: 'civic_sky_blue', accentColor: '', spireRatio: 1.0, doorOpen: 0.45, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sealed Cargo Bay',
            values: { colorway: 'cargo_amber', accentColor: '', spireRatio: 0.92, doorOpen: 0.0, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Wide-Body Open Bay',
            values: { colorway: 'civic_sky_blue', accentColor: '', spireRatio: 1.12, doorOpen: 0.85, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Ops Tactical Bay',
            values: { colorway: 'tactical_slate', accentColor: '#00E5FF', spireRatio: 1.05, doorOpen: 0.65, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Full-Open Cargo Hangar',
            values: { colorway: 'cargo_amber', accentColor: '#FF9E2C', spireRatio: 1.0, doorOpen: 1.0, hasFloodlights: false, nightMode: false, scale: 1.04 }
        }
    },
    relatedAssets: ['airport_control_tower', 'airport_jet_tug', 'airport_fuel_tanker', 'airport_radar_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, placeOnPlinth, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        mountPivotAtLocal, makeOffsetGroup, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_sky_blue', 'cargo_amber', 'tactical_slate'], 'civic_sky_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.92, 1.12, 1.0);
    const doorOpen = clamp(options.doorOpen, 0.0, 1.0, 0.45);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.92, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, doorOpen, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        civic_sky_blue: {
            cladding: '#DCE4EC',
            roof: '#566474',
            trim: '#2F6FD6',
            steel: '#3A414A',
            hardware: '#B8C4D0',
            concrete: '#828992',
            asphalt: '#363B44',
            glass: '#8FD3F4',
            glow: '#FF9E2C',
            beacon: '#FF3B30'
        },
        cargo_amber: {
            cladding: '#E6DFD3',
            roof: '#5A554E',
            trim: '#D48A2C',
            steel: '#3B3F46',
            hardware: '#C2BCB0',
            concrete: '#87837B',
            asphalt: '#34373D',
            glass: '#9AD4E8',
            glow: '#FFBE42',
            beacon: '#FF453A'
        },
        tactical_slate: {
            cladding: '#5C6672',
            roof: '#38404A',
            trim: '#3D8A99',
            steel: '#262B32',
            hardware: '#9AA6B2',
            concrete: '#646B74',
            asphalt: '#282C33',
            glass: '#6FC2D8',
            glow: '#00E5FF',
            beacon: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_sky_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthW = 30.8 * S;
    const plinthD = 25.6 * S;
    const plinthH = 0.72 * S;
    const bayW = 21.6 * S;
    const bayD = 18.4 * S;
    const wallThick = 1.05 * S;
    const wallH = 11.0 * S;
    const archH = 4.6 * S;
    const archThick = 0.78 * S;
    const bayCenterZ = -1.6 * S;
    const doorOpenW = 16.4 * S;
    const doorH = 8.9 * S;
    const doorLeafW = doorOpenW * 0.5 + 0.14 * S;
    const doorThick = 0.42 * S;
    const doorSlideMax = 5.4 * S;
    const annexW = 4.6 * S;
    const annexD = 10.8 * S;
    const annexH = 16.6 * S;
    const annexX = bayW * 0.5 + annexW * 0.5 - 0.35 * S;
    const annexZ = bayCenterZ + 1.2 * S;
    const spireBaseY = plinthH + annexH;
    const spireH = 10.2 * S * spireRatio;
    const spireTopY = spireBaseY + spireH;
    const fuelBayX = -(bayW * 0.5 + 2.35 * S);
    const fuelBayZ = bayCenterZ - 1.4 * S;

    const L = strictLayout({
        S,
        plinthW,
        plinthD,
        plinthH,
        bayW,
        bayD,
        wallThick,
        wallH,
        archH,
        archThick,
        bayCenterZ,
        bayFrontZ: bayCenterZ + bayD * 0.5,
        bayBackZ: bayCenterZ - bayD * 0.5,
        doorOpenW,
        doorH,
        doorLeafW,
        doorThick,
        doorSlideMax,
        doorSlide: doorSlideMax * doorOpen,
        annexW,
        annexD,
        annexH,
        annexX,
        annexZ,
        spireBaseY,
        spireH,
        spireTopY,
        fuelBayX,
        fuelBayZ,
        rTank: 1.02 * S,
        rBeacon: 0.36 * S,
        rDish: 1.35 * S
    });

    const matConcrete = makeMat('mat_hangar_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matAsphalt = makeMat('mat_hangar_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.92, metalness: 0.02
    });
    const matCladding = makeMat('mat_hangar_cladding', 'primary_surface', {
        color: pal.cladding, roughness: 0.46, metalness: 0.16, microKind: 'panel_lines'
    });
    const matRoof = makeMat('mat_hangar_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.54, metalness: 0.24, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_hangar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.22
    });
    const matSteel = makeMat('mat_hangar_steel', 'secondary_trim', {
        color: pal.steel, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matHardware = makeMat('mat_hangar_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_hangar_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.22,
        transparent: true, opacity: 0.62, depthWrite: false,
        dayEmissive: '#1A3448', dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55
    });
    const matGlow = makeMat('mat_hangar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.70,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_hangar_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.10, metalness: 0.06,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 2.10 : 0.55,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.55,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 2.10
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_sky_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hangar_cladding) matByName.mat_hangar_cladding.color.set(p.cladding);
        if (matByName.mat_hangar_roof) matByName.mat_hangar_roof.color.set(p.roof);
        if (matByName.mat_hangar_trim) matByName.mat_hangar_trim.color.set(p.trim);
        if (matByName.mat_hangar_steel) matByName.mat_hangar_steel.color.set(p.steel);
        if (matByName.mat_hangar_hardware) matByName.mat_hangar_hardware.color.set(p.hardware);
        if (matByName.mat_hangar_concrete) matByName.mat_hangar_concrete.color.set(p.concrete);
        if (matByName.mat_hangar_asphalt) matByName.mat_hangar_asphalt.color.set(p.asphalt);
        if (matByName.mat_hangar_glass) {
            matByName.mat_hangar_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_hangar_glass, '#1A3448', 0.12);
            setNightEmissive(matByName.mat_hangar_glass, g, 0.55);
        }
        if (matByName.mat_hangar_glow) {
            matByName.mat_hangar_glow.color.set(g);
            setDayEmissive(matByName.mat_hangar_glow, g, 0.32);
            setNightEmissive(matByName.mat_hangar_glow, g, 1.70);
        }
        if (matByName.mat_hangar_beacon) {
            matByName.mat_hangar_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_hangar_beacon, p.beacon, 0.55);
            setNightEmissive(matByName.mat_hangar_beacon, p.beacon, 2.10);
        }
    });

    // 1. Stepped Apron Foundation & Interior Bay Slab
    const baseCurb = markNamedPart(makeMesh(
        'hangar_apron_curb',
        makeRoundedBox(L.plinthW + 1.0 * S, 0.34 * S, L.plinthD + 1.0 * S, 0.08 * S, 2, 2.4),
        matConcrete
    ));
    baseCurb.position.set(0, 0.17 * S, 0);
    animGroup.add(baseCurb);

    const plinth = markNamedPart(makeMesh(
        'hangar_apron_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.45),
        matAsphalt
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const bayFloor = makeMesh(
        'hangar_interior_slab',
        makeRoundedBox(L.bayW - 0.6 * S, 0.14 * S, L.bayD - 0.6 * S, 0.04 * S, 1, 2.4),
        matConcrete
    );
    bayFloor.position.set(0, L.plinthH + 0.05 * S, L.bayCenterZ);
    animGroup.add(bayFloor);

    // 2. Hollow Main Hangar Walls (Left, Right, Back) & External Buttresses
    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, L.wallH, L.bayD, 0.12 * S, 2, 2.45));
    for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
        const wall = markNamedPart(makeMesh(`hangar_side_wall_${tag}`, sideWallGeo, matCladding));
        wall.position.set(sx * (L.bayW * 0.5 - L.wallThick * 0.5), L.plinthH + L.wallH * 0.5 - 0.04 * S, L.bayCenterZ);
        animGroup.add(wall);

        const bumper = makeMesh(
            `hangar_wall_bumper_${tag}`,
            makeRoundedBox(L.wallThick + 0.36 * S, 1.35 * S, L.bayD + 0.24 * S, 0.08 * S, 1, 2.4),
            matConcrete
        );
        bumper.position.set(sx * (L.bayW * 0.5 - L.wallThick * 0.5), L.plinthH + 0.64 * S, L.bayCenterZ);
        animGroup.add(bumper);

        const stripe = makeMesh(
            `hangar_side_stripe_${tag}`,
            makeRoundedBox(0.14 * S, 0.85 * S, L.bayD - 0.8 * S, 0.03 * S, 1, 2.4),
            matTrim
        );
        stripe.position.set(sx * (L.bayW * 0.5 + 0.05 * S), L.plinthH + L.wallH * 0.72, L.bayCenterZ);
        animGroup.add(stripe);
    }
    sideWallGeo.dispose();

    const buttressGeo = makeRoundedBox(0.62 * S, L.wallH + 0.25 * S, 0.72 * S, 0.07 * S, 1, 2.4, 0.86);
    for (let bi = 0; bi < 5; bi++) {
        const bz = L.bayBackZ + 1.8 * S + bi * ((L.bayD - 3.6 * S) / 4);
        for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
            const rib = makeMesh(`hangar_buttress_${tag}_${bi + 1}`, buttressGeo, matSteel);
            rib.position.set(sx * (L.bayW * 0.5 + 0.22 * S), L.plinthH + L.wallH * 0.5, bz);
            animGroup.add(rib);
        }
    }
    buttressGeo.dispose();

    const backWall = markNamedPart(makeMesh(
        'hangar_back_wall',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.16 * S, L.wallH, L.wallThick, 0.12 * S, 2, 2.45)),
        matCladding
    ));
    backWall.position.set(0, L.plinthH + L.wallH * 0.5 - 0.04 * S, L.bayBackZ + L.wallThick * 0.5);
    animGroup.add(backWall);

    // Back-3/4 Polish: Rear Service Bay, Twin HVAC Chillers & Exhaust Stacks
    const rearServiceBay = markNamedPart(makeMesh(
        'hangar_rear_service_bay',
        makeRecessedPanel(5.2 * S, 4.2 * S, 0.95 * S, 0.42 * S, 0.56 * S, 0.06 * S, { face: '-z' }),
        matSteel
    ));
    rearServiceBay.position.set(0, L.plinthH + 2.15 * S, L.bayBackZ - 0.34 * S);
    animGroup.add(rearServiceBay);

    const rearCanopy = makeMesh(
        'hangar_rear_canopy',
        makeRoundedBox(6.2 * S, 0.38 * S, 1.95 * S, 0.06 * S, 1, 2.4),
        matTrim
    );
    rearCanopy.position.set(0, L.plinthH + 4.55 * S, L.bayBackZ - 0.85 * S);
    animGroup.add(rearCanopy);

    const chillerGeo = makeRoundedBox(2.6 * S, 2.2 * S, 1.7 * S, 0.10 * S, 2, 2.4);
    const stackGeo = makeLatheProfile([[0, 0], [0.24 * S, 0], [0.24 * S, 3.8 * S], [0.32 * S, 4.05 * S], [0, 4.05 * S]], 10);
    for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
        const chiller = makeMesh(`hangar_rear_hvac_${tag}`, chillerGeo, matHardware);
        chiller.position.set(sx * 5.8 * S, L.plinthH + 1.10 * S, L.bayBackZ - 0.85 * S);
        animGroup.add(chiller);

        const stack = makeMesh(`hangar_rear_exhaust_${tag}`, stackGeo, matSteel);
        stack.position.set(sx * 7.8 * S, L.plinthH + 0.05 * S, L.bayBackZ - 0.65 * S);
        animGroup.add(stack);
    }
    chillerGeo.dispose();
    stackGeo.dispose();

    // 3. Front Portal Pylons, Upper Fascia Header & Door Guide Tracks
    const pylonW = (L.bayW - L.doorOpenW) * 0.5;
    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(pylonW + 0.25 * S, L.wallH + 0.4 * S, 1.48 * S, 0.12 * S, 2, 2.45));
    for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
        const pylon = markNamedPart(makeMesh(`hangar_front_pylon_${tag}`, pylonGeo, matSteel));
        pylon.position.set(sx * (L.doorOpenW * 0.5 + pylonW * 0.5), L.plinthH + L.wallH * 0.5 + 0.16 * S, L.bayFrontZ - 0.52 * S);
        animGroup.add(pylon);
    }
    pylonGeo.dispose();

    const headerH = L.wallH - L.doorH + 0.75 * S;
    const frontHeader = markNamedPart(makeMesh(
        'hangar_front_header',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.5 * S, headerH, 1.56 * S, 0.12 * S, 2, 2.45)),
        matCladding
    ));
    frontHeader.position.set(0, L.plinthH + L.doorH + headerH * 0.5 - 0.08 * S, L.bayFrontZ - 0.48 * S);
    animGroup.add(frontHeader);

    const headerTrim = makeMesh(
        'hangar_header_trim',
        makeRoundedBox(L.bayW + 0.72 * S, 0.46 * S, 1.72 * S, 0.06 * S, 1, 2.4),
        matTrim
    );
    headerTrim.position.set(0, L.plinthH + L.doorH + 0.18 * S, L.bayFrontZ - 0.46 * S);
    animGroup.add(headerTrim);

    // Top & Bottom Sliding Door Guide Rails (extended beyond bayW to catch open doors)
    const railSpan = L.doorOpenW + L.doorSlideMax * 2 + 1.4 * S;
    const topRail = markNamedPart(makeMesh(
        'hangar_door_top_rail',
        makeRoundedBox(railSpan, 0.44 * S, 0.72 * S, 0.06 * S, 1, 2.4),
        matSteel
    ));
    topRail.position.set(0, L.plinthH + L.doorH + 0.12 * S, L.bayFrontZ + 0.48 * S);
    animGroup.add(topRail);

    const botRail = makeMesh(
        'hangar_door_bot_rail',
        makeRoundedBox(railSpan, 0.14 * S, 0.56 * S, 0.03 * S, 1, 2.4),
        matSteel
    );
    botRail.position.set(0, L.plinthH + 0.05 * S, L.bayFrontZ + 0.48 * S);
    animGroup.add(botRail);

    // Outrigger steel support brackets under extended top rail
    for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
        const bracketPost = makeMesh(
            `hangar_rail_outpost_${tag}`,
            makeRoundedBox(0.56 * S, L.doorH + 0.40 * S, 0.58 * S, 0.06 * S, 1, 2.4),
            matSteel
        );
        bracketPost.position.set(sx * (railSpan * 0.5 - 0.35 * S), L.plinthH + (L.doorH + 0.40 * S) * 0.5, L.bayFrontZ + 0.48 * S);
        animGroup.add(bracketPost);
    }

    // 4. Twin Articulated Sliding Hangar Doors (Prismatic Slide Pivots + Zeroed Rest Pose)
    const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorLeafW, L.doorH - 0.16 * S, L.doorThick, 0.09 * S, 2, 2.45));
    const doorRibGeo = makeRoundedBox(0.24 * S, L.doorH - 0.7 * S, L.doorThick + 0.14 * S, 0.04 * S, 1, 2.4);
    const doorWinGeo = makeRoundedBox(L.doorLeafW - 1.4 * S, 1.35 * S, L.doorThick + 0.10 * S, 0.04 * S, 1, 2.4);
    const doorBandGeo = makeRoundedBox(L.doorLeafW - 0.3 * S, 0.72 * S, L.doorThick + 0.12 * S, 0.04 * S, 1, 2.4);

    for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
        const doorPivot = mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sx * (L.doorLeafW * 0.5), L.plinthH + L.doorH * 0.5, L.bayFrontZ + 0.48 * S], {
            role: 'hangar_door_slide',
            kind: 'prismatic_slide',
            axes: ['x'],
            slideAxis: [sx, 0, 0],
            limitsMeters: sx > 0 ? { x: [0, L.doorSlideMax] } : { x: [-L.doorSlideMax, 0] },
            defaultOpenRatio: doorOpen
        });
        const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, 0, 0], pos: [sx * L.doorSlide, 0, 0] });

        const doorPanel = markNamedPart(makeMesh(`hangar_door_leaf_${tag}`, doorGeo, matCladding));
        doorOffset.add(doorPanel);

        const doorBand = makeMesh(`hangar_door_band_${tag}`, doorBandGeo, matTrim);
        doorBand.position.set(0, -L.doorH * 0.34, 0);
        doorOffset.add(doorBand);

        const doorWin = makeMesh(`hangar_door_window_${tag}`, doorWinGeo, matGlass, false);
        doorWin.position.set(0, L.doorH * 0.24, 0);
        doorOffset.add(doorWin);

        for (const rx of [-0.34, 0, 0.34]) {
            const dRib = makeMesh(`hangar_door_rib_${tag}_${rx}`, doorRibGeo, matSteel);
            dRib.position.set(rx * L.doorLeafW, 0, 0);
            doorOffset.add(dRib);
        }
    }
    doorGeo.dispose();
    doorRibGeo.dispose();
    doorWinGeo.dispose();
    doorBandGeo.dispose();

    // 5. Vaulted Barrel-Arch Roof Shell + External Steel Arch Ribs + Clerestory Skylight
    const archSegs = 14;
    const outerRx = L.bayW * 0.5 + 0.48 * S;
    const innerRx = L.bayW * 0.5 - L.wallThick * 0.85;
    const outerPts = [];
    const innerPts = [];
    for (let i = 0; i <= archSegs; i++) {
        const a = Math.PI * (1 - i / archSegs);
        outerPts.push([Math.cos(a) * outerRx, Math.sin(a) * (L.archH + L.archThick)]);
    }
    for (let i = archSegs; i >= 0; i--) {
        const a = Math.PI * (1 - i / archSegs);
        innerPts.push([Math.cos(a) * innerRx, Math.sin(a) * L.archH]);
    }
    const roofShellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([...outerPts, ...innerPts], L.bayD + 0.65 * S, 0.10 * S, {
        axis: 'z',
        bevelSegments: 2,
        smoothBevel: true
    }));
    const roofShell = markNamedPart(makeMesh('hangar_vaulted_roof', roofShellGeo, matRoof));
    roofShell.position.set(0, L.plinthH + L.wallH - 0.18 * S, L.bayCenterZ);
    animGroup.add(roofShell);
    roofShellGeo.dispose();

    // Front & Back Arch Tympanum Gable Infill (closes upper arch cleanly above header/back wall)
    const tympanumPts = [];
    for (let i = 0; i <= archSegs; i++) {
        const a = Math.PI * (1 - i / archSegs);
        tympanumPts.push([Math.cos(a) * (innerRx + 0.22 * S), Math.sin(a) * (L.archH + 0.14 * S)]);
    }
    tympanumPts.push([innerRx + 0.22 * S, -0.30 * S], [-(innerRx + 0.22 * S), -0.30 * S]);
    const tympGeo = makeBeveledExtrude(tympanumPts, 0.56 * S, 0.05 * S, { axis: 'z', bevelSegments: 1 });
    for (const [tz, tag] of [[L.bayFrontZ - 0.48 * S, 'front'], [L.bayBackZ + 0.52 * S, 'back']]) {
        const tymp = makeMesh(`hangar_arch_tympanum_${tag}`, tympGeo, matCladding);
        tymp.position.set(0, L.plinthH + L.wallH - 0.16 * S, tz);
        animGroup.add(tymp);
    }
    tympGeo.dispose();

    // External Curved Steel Arch Ribs (Top-Down & 3/4 Structural Rhythm)
    const ribOuterPts = [];
    const ribInnerPts = [];
    for (let i = 0; i <= archSegs; i++) {
        const a = Math.PI * (1 - i / archSegs);
        ribOuterPts.push([Math.cos(a) * (outerRx + 0.26 * S), Math.sin(a) * (L.archH + L.archThick + 0.30 * S)]);
    }
    for (let i = archSegs; i >= 0; i--) {
        const a = Math.PI * (1 - i / archSegs);
        ribInnerPts.push([Math.cos(a) * (outerRx - 0.16 * S), Math.sin(a) * (L.archH + L.archThick - 0.12 * S)]);
    }
    const archRibGeo = makeBeveledExtrude([...ribOuterPts, ...ribInnerPts], 0.58 * S, 0.05 * S, { axis: 'z', bevelSegments: 1 });
    for (let ri = 0; ri < 6; ri++) {
        const rz = L.bayBackZ + 0.9 * S + ri * ((L.bayD - 1.8 * S) / 5);
        const aRib = makeMesh(`hangar_roof_arch_rib_${ri + 1}`, archRibGeo, matSteel);
        aRib.position.set(0, L.plinthH + L.wallH - 0.18 * S, rz);
        animGroup.add(aRib);
    }
    archRibGeo.dispose();

    // Rooftop Clerestory Skylight Monitor Ridge
    const ridgeY = L.plinthH + L.wallH + L.archH + L.archThick - 0.22 * S;
    const skylightFrame = markNamedPart(makeMesh(
        'hangar_skylight_ridge',
        makeRoundedBox(4.2 * S, 1.05 * S, L.bayD - 2.6 * S, 0.10 * S, 2, 2.4),
        matSteel
    ));
    skylightFrame.position.set(0, ridgeY + 0.42 * S, L.bayCenterZ);
    animGroup.add(skylightFrame);

    const skylightGlass = makeMesh(
        'hangar_skylight_glass',
        makeRoundedBox(3.5 * S, 0.42 * S, L.bayD - 3.2 * S, 0.06 * S, 1, 2.4),
        matGlass,
        false
    );
    skylightGlass.position.set(0, ridgeY + 0.88 * S, L.bayCenterZ);
    animGroup.add(skylightGlass);

    // Interior Overhead Steel Ceiling Beams & Bay Work-Lights
    const beamGeo = makeRoundedBox(L.bayW - L.wallThick * 2.1, 0.52 * S, 0.48 * S, 0.05 * S, 1, 2.4);
    const lampBarGeo = makeRoundedBox(4.4 * S, 0.22 * S, 0.36 * S, 0.04 * S, 1, 2.4);
    for (let li = 0; li < 3; li++) {
        const lz = L.bayBackZ + 3.8 * S + li * 5.4 * S;
        const beam = makeMesh(`hangar_interior_truss_${li + 1}`, beamGeo, matSteel);
        beam.position.set(0, L.plinthH + L.wallH - 0.35 * S, lz);
        animGroup.add(beam);

        const lamp = makeMesh(`hangar_interior_light_${li + 1}`, lampBarGeo, matGlow, false);
        lamp.position.set(0, L.plinthH + L.wallH - 0.68 * S, lz);
        animGroup.add(lamp);
    }
    beamGeo.dispose();
    lampBarGeo.dispose();

    // 6. Hero Asymmetric Accent (+X): Operations & Air-Traffic Control Annex + Lattice Radar Spire
    const annexShaft = markNamedPart(makeMesh(
        'hangar_control_annex',
        bakeConvexEdgeHighlight(makeRoundedBox(L.annexW, L.annexH - 3.4 * S, L.annexD, 0.14 * S, 2, 2.45)),
        matCladding
    ));
    annexShaft.position.set(L.annexX, L.plinthH + (L.annexH - 3.4 * S) * 0.5 - 0.04 * S, L.annexZ);
    animGroup.add(annexShaft);

    const annexCollar = makeMesh(
        'hangar_annex_collar',
        makeRoundedBox(L.annexW + 0.68 * S, 0.62 * S, L.annexD + 0.68 * S, 0.08 * S, 1, 2.4),
        matTrim
    );
    annexCollar.position.set(L.annexX, L.plinthH + L.annexH - 3.5 * S, L.annexZ);
    animGroup.add(annexCollar);

    const annexCabGlass = markNamedPart(makeMesh(
        'hangar_control_cab_glass',
        makeRoundedBox(L.annexW + 0.34 * S, 2.45 * S, L.annexD * 0.88, 0.10 * S, 2, 2.4, 1.08),
        matGlass,
        false
    ));
    annexCabGlass.position.set(L.annexX, L.plinthH + L.annexH - 2.0 * S, L.annexZ);
    animGroup.add(annexCabGlass);

    const annexCabCore = makeMesh(
        'hangar_control_cab_core',
        makeRoundedBox(L.annexW - 0.72 * S, 2.25 * S, L.annexD * 0.72, 0.08 * S, 1, 2.4),
        matSteel
    );
    annexCabCore.position.set(L.annexX, L.plinthH + L.annexH - 2.0 * S, L.annexZ);
    animGroup.add(annexCabCore);

    const annexRoof = markNamedPart(makeMesh(
        'hangar_control_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(L.annexW + 1.25 * S, 0.76 * S, L.annexD + 1.15 * S, 0.12 * S, 2, 2.45)),
        matRoof
    ));
    annexRoof.position.set(L.annexX, L.spireBaseY - 0.38 * S, L.annexZ);
    animGroup.add(annexRoof);

    // Steel Lattice Radar & Aviation Comms Spire (brings total landmark height into 24-34m contract)
    const spirePlinth = makeMesh(
        'hangar_spire_pedestal',
        makeRoundedBox(2.5 * S, 0.95 * S, 2.5 * S, 0.08 * S, 1, 2.4),
        matSteel
    );
    spirePlinth.position.set(L.annexX, L.spireBaseY + 0.42 * S, L.annexZ);
    animGroup.add(spirePlinth);

    const legBot = 0.92 * S;
    const legTop = 0.34 * S;
    const towerTopY = L.spireBaseY + L.spireH * 0.74;
    for (const [lx, lz, tag] of [
        [1, 1, 'fl'], [-1, 1, 'fr'], [1, -1, 'bl'], [-1, -1, 'br']
    ]) {
        const pA = [L.annexX + lx * legBot, L.spireBaseY + 0.75 * S, L.annexZ + lz * legBot];
        const pB = [L.annexX + lx * legTop, towerTopY, L.annexZ + lz * legTop];
        animGroup.add(makeStrutBetween(`hangar_spire_leg_${tag}`, pA, pB, [0.14 * S, 0.10 * S], matHardware, { embed: 0.08 * S, radialSeg: 8 }));
    }

    // Horizontal lattice rings + diagonal cross-braces on spire
    for (let ti = 0; ti < 3; ti++) {
        const frac = (ti + 1) / 3.4;
        const ty = L.spireBaseY + 0.85 * S + frac * (towerTopY - L.spireBaseY - 0.85 * S);
        const halfSpan = legBot + (legTop - legBot) * frac;
        const ring = makeMesh(
            `hangar_spire_ring_${ti + 1}`,
            makeRoundedBox(halfSpan * 2.18, 0.22 * S, halfSpan * 2.18, 0.04 * S, 1, 2.4),
            matTrim
        );
        ring.position.set(L.annexX, ty, L.annexZ);
        animGroup.add(ring);
    }

    const radarDeck = markNamedPart(makeMesh(
        'hangar_radar_platform',
        makeRoundedBox(2.1 * S, 0.34 * S, 2.1 * S, 0.06 * S, 1, 2.4),
        matSteel
    ));
    radarDeck.position.set(L.annexX, towerTopY, L.annexZ);
    animGroup.add(radarDeck);

    // Radar Dish + Central Lightning/Aviation Mast + Summit Beacon
    const mastShaft = markNamedPart(makeMesh(
        'hangar_aviation_mast',
        makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.16 * S, L.spireH * 0.16], [0.09 * S, L.spireH * 0.26], [0, L.spireH * 0.26]
        ], 10),
        matHardware
    ));
    mastShaft.position.set(L.annexX, towerTopY + 0.12 * S, L.annexZ);
    animGroup.add(mastShaft);

    const dishBar = makeMesh(
        'hangar_radar_scanner',
        makeRoundedBox(L.rDish * 2.2, 0.56 * S, 0.42 * S, 0.08 * S, 2, 2.4),
        matTrim
    );
    dishBar.position.set(L.annexX, towerTopY + 0.72 * S, L.annexZ + 0.45 * S);
    dishBar.rotation.y = 0.35;
    animGroup.add(dishBar);

    const beacon = markNamedPart(makeMesh(
        'hangar_aviation_beacon',
        new THREE.SphereGeometry(L.rBeacon, 12, 10),
        matBeacon,
        false
    ));
    beacon.position.set(L.annexX, L.spireTopY + 0.12 * S, L.annexZ);
    animGroup.add(beacon);

    // 7. Asymmetric Counter-Balance (-X): Aviation Fuel Tank Cradle & Pump Station
    const fuelPlinth = markNamedPart(makeMesh(
        'hangar_fuel_plinth',
        makeRoundedBox(3.8 * S, 0.42 * S, 8.8 * S, 0.08 * S, 1, 2.4),
        matConcrete
    ));
    fuelPlinth.position.set(L.fuelBayX, L.plinthH + 0.18 * S, L.fuelBayZ);
    animGroup.add(fuelPlinth);

    const tankGeo = makeLatheProfile([
        [0, -3.2 * S], [L.rTank * 0.78, -3.1 * S], [L.rTank, -2.5 * S],
        [L.rTank, 2.5 * S], [L.rTank * 0.78, 3.1 * S], [0, 3.2 * S]
    ], 14);
    tankGeo.rotateX(Math.PI * 0.5);
    const fuelTank = markNamedPart(makeMesh('hangar_aviation_fuel_tank', tankGeo, matHardware));
    fuelTank.position.set(L.fuelBayX, L.plinthH + 0.42 * S + L.rTank + 0.32 * S, L.fuelBayZ);
    animGroup.add(fuelTank);
    tankGeo.dispose();

    const cradleGeo = makeRoundedBox(2.35 * S, 0.85 * S, 0.48 * S, 0.06 * S, 1, 2.4);
    for (const [cz, tag] of [[-1.8 * S, 'b'], [1.8 * S, 'f']]) {
        const cradle = makeMesh(`hangar_fuel_cradle_${tag}`, cradleGeo, matSteel);
        cradle.position.set(L.fuelBayX, L.plinthH + 0.68 * S, L.fuelBayZ + cz);
        animGroup.add(cradle);
    }
    cradleGeo.dispose();

    animGroup.add(makeStrutBetween(
        'hangar_fuel_pipe_bridge',
        [L.fuelBayX + L.rTank * 0.85, L.plinthH + 1.55 * S, L.fuelBayZ + 0.4 * S],
        [-(L.bayW * 0.5 - 0.25 * S), L.plinthH + 2.45 * S, L.fuelBayZ + 0.4 * S],
        0.18 * S,
        matTrim,
        { embed: 0.12 * S, radialSeg: 8 }
    ));

    // 8. 512px Procedural Decals (Front Fascia Sign, Apron Taxiway Centerline, Rear Safety Plaque)
    const matHangarSign = makeCanvasDecal('mat_hangar_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(28, 28, 128, h - 56);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('04', 92, h * 0.52, 112);
        ctx2d.textAlign = 'left';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('HANGAR BAY', 180, h * 0.40, w - 208);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('AIRPORT PORT · CLEARANCE 8.9M', 180, h * 0.72, w - 208);
    }, {
        width: 512,
        height: 160,
        transparent: false,
        dayEmissive: '#FFFFFF',
        dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('hangar_front_sign_decal', frontHeader, matHangarSign, [9.2 * S, 2.2 * S], {
        face: '+z',
        offsetUV: [0, 0.25 * S],
        surfaceOffset: 0.025 * S,
        parent: animGroup
    });

    const matTaxiLine = makeCanvasDecal('mat_hangar_taxi_marking', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8B32E';
        ctx2d.fillRect(w * 0.44, 16, w * 0.12, h - 32);
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(w * 0.41, 16, w * 0.03, h - 32);
        ctx2d.fillRect(w * 0.56, 16, w * 0.03, h - 32);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i % 2 === 0 ? '#E8B32E' : '#20242C';
            ctx2d.fillRect(24 + i * ((w - 48) / 6), h - 68, (w - 48) / 6 - 4, 42);
        }
    }, { width: 512, height: 512, roughness: 0.88, metalness: 0.02 });
    mountSurfaceDecal('hangar_apron_taxi_decal', plinth, matTaxiLine, [12.0 * S, 5.2 * S], {
        face: '+y',
        offsetUV: [0, -(L.bayFrontZ + 2.75 * S)],
        surfaceOffset: 0.020 * S,
        parent: animGroup
    });

    const matBayStatus = makeCanvasDecal('mat_hangar_status_board', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAY 04 READY', w * 0.5, h * 0.44, w - 60);
        ctx2d.fillStyle = '#D6E4F0';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('FUEL OK · GPU ONLINE', w * 0.5, h * 0.74, w - 60);
    }, {
        width: 512,
        height: 192,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('hangar_interior_status_decal', backWall, matBayStatus, [5.6 * S, 1.9 * S], {
        face: '+z',
        offsetUV: [0, 1.2 * S],
        surfaceOffset: 0.025 * S,
        parent: animGroup
    });

    // 9. Optional Structure Group: Apron Floodlight Masts, Approach Bollards & Header Flood Bar
    if (hasFloodlights) {
        const mastGeo = makeRoundedBox(0.46 * S, 5.4 * S, 0.46 * S, 0.06 * S, 1, 2.4, 0.72);
        const headGeo = makeRoundedBox(1.35 * S, 0.52 * S, 0.62 * S, 0.07 * S, 1, 2.4);
        const lensGeo = makeRoundedBox(1.12 * S, 0.34 * S, 0.14 * S, 0.03 * S, 1, 2.4);
        for (const [fx, fz, tag] of [
            [-0.86, 0.86, 'fr'], [0.86, 0.86, 'fl'], [-0.86, -0.86, 'br'], [0.86, -0.86, 'bl']
        ]) {
            const post = makeMesh(`hangar_flood_mast_${tag}`, mastGeo, matSteel);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.45 * S, embed: 0.06 * S });
            animGroup.add(post);

            const lampHead = makeMesh(`hangar_flood_head_${tag}`, headGeo, matHardware);
            lampHead.position.set(post.position.x, post.position.y + 2.75 * S, post.position.z);
            lampHead.rotation.y = fz > 0 ? Math.PI : 0;
            animGroup.add(lampHead);

            const lens = makeMesh(`hangar_flood_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 2.72 * S, post.position.z + (fz > 0 ? -0.32 * S : 0.32 * S));
            animGroup.add(lens);
        }
        mastGeo.dispose();
        headGeo.dispose();
        lensGeo.dispose();

        const headerFloodBar = makeMesh(
            'hangar_header_flood_bar',
            makeRoundedBox(11.6 * S, 0.28 * S, 0.34 * S, 0.05 * S, 1, 2.4),
            matGlow,
            false
        );
        headerFloodBar.position.set(0, L.plinthH + L.doorH + headerH - 0.26 * S, L.bayFrontZ + 0.42 * S);
        animGroup.add(headerFloodBar);
    }

    // 10. Standard Building Sockets & Analytical Architecture Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.bayFrontZ + 2.2 * S], [0, 0, 0], {
        accepts: ['character_driver', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [L.annexX, L.spireTopY + 0.55 * S, L.annexZ], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('interior_socket', animGroup, [0, L.plinthH + 0.12 * S, L.bayCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_apron_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_hangar_shell',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH + (L.wallH + L.archH) * 0.5, L.bayCenterZ],
        halfExtents: [L.bayW * 0.5, (L.wallH + L.archH) * 0.5, L.bayD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_control_annex',
        type: 'box',
        parentNode: animGroup,
        center: [L.annexX, L.plinthH + (L.annexH + L.spireH) * 0.5, L.annexZ],
        halfExtents: [L.annexW * 0.55, (L.annexH + L.spireH) * 0.5, L.annexD * 0.52],
        layer: 'architecture'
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
        rigMetrics: {}
    });
}