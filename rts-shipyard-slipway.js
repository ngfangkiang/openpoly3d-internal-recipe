// Asset: rts_shipyard_slipway | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl_chibi RTS naval slipway with sloped timber launch ramp, port control bridge, rear winch house, overhead gantry crane, starboard jib crane & patrol hull frame.

export const meta = {
    id: 'rts_shipyard_slipway',
    name: 'RTS Shipyard Slipway',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'rotary_crane'],
    sceneTags: ['rts', 'shipyard', 'slipway', 'naval', 'dock', 'base', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_navy', options: ['allied_navy', 'iron_crimson', 'industrial_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slipwayWidth: { type: 'number', group: 'proportion', default: 6.2, min: 5.4, max: 7.0, step: 0.4 },
        hasHullInDock: { type: 'boolean', group: 'structure', default: true },
        hasGantryAndCrane: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Allied Naval Slipway',
            values: { colorway: 'allied_navy', accentColor: '', slipwayWidth: 6.2, hasHullInDock: true, hasGantryAndCrane: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Launch Ramp',
            values: { colorway: 'allied_navy', accentColor: '', slipwayWidth: 5.4, hasHullInDock: false, hasGantryAndCrane: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Fleet Drydock',
            values: { colorway: 'iron_crimson', accentColor: '', slipwayWidth: 7.0, hasHullInDock: true, hasGantryAndCrane: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch Dockyard',
            values: { colorway: 'industrial_ochre', accentColor: '#00E5FF', slipwayWidth: 6.2, hasHullInDock: false, hasGantryAndCrane: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Refit Slipway',
            values: { colorway: 'iron_crimson', accentColor: '#FF9E2C', slipwayWidth: 6.6, hasHullInDock: true, hasGantryAndCrane: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_naval_patrol_boat', 'rts_harbor_radar_tower', 'rts_coastal_defense_turret', 'rts_fuel_storage_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeLoftSurface, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_navy', 'iron_crimson', 'industrial_ochre'], 'allied_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slipwayWidth = clamp(options.slipwayWidth, 5.4, 7.0, 6.2);
    const hasHullInDock = options.hasHullInDock !== undefined ? Boolean(options.hasHullInDock) : true;
    const hasGantryAndCrane = options.hasGantryAndCrane !== undefined ? Boolean(options.hasGantryAndCrane) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, slipwayWidth, hasHullInDock, hasGantryAndCrane, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        allied_navy: { faction: '#2F6FD6', trim: '#E5B24A', concrete: '#7E8792', steel: '#525B68', wood: '#8D613B', hull: '#687C94', water: '#2489A8', glow: '#00E5FF' },
        iron_crimson: { faction: '#B83642', trim: '#D8A24A', concrete: '#727780', steel: '#414752', wood: '#7A5130', hull: '#5C6470', water: '#227D96', glow: '#FF9E2C' },
        industrial_ochre: { faction: '#D68E2C', trim: '#2E3A48', concrete: '#858A8E', steel: '#4A525C', wood: '#96683F', hull: '#6A757E', water: '#2791A6', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_navy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bayWVal = slipwayWidth * 0.46;
    const pierWVal = (slipwayWidth - bayWVal) * 0.5;
    const plinthDVal = 6.4;
    const rampRearZVal = -1.65;
    const rampFrontZVal = 2.35;
    const rampTopYVal = 1.02;
    const waterYVal = 0.34;
    const rampSlopeRad = Math.atan2(rampTopYVal - (waterYVal - 0.04), rampFrontZVal - rampRearZVal);

    const L = strictLayout({
        S,
        plinthW: (slipwayWidth + 0.56) * S,
        plinthH: 0.28 * S,
        plinthD: plinthDVal * S,
        bayW: bayWVal * S,
        bayHalfW: bayWVal * 0.5 * S,
        pierW: pierWVal * S,
        pierH: 0.84 * S,
        pierTopY: (0.28 + 0.84 - 0.02) * S,
        pierCenterX: (bayWVal * 0.5 + pierWVal * 0.5) * S,
        pierD: (plinthDVal - 0.36) * S,
        backDeckD: 1.50 * S,
        backDeckZ: (-plinthDVal * 0.5 + 0.18 + 0.75) * S,
        waterY: waterYVal * S,
        rampRearZ: rampRearZVal * S,
        rampFrontZ: rampFrontZVal * S,
        rampTopY: rampTopYVal * S,
        rampSlopeRad,
        ctrlW: Math.min(pierWVal - 0.24, 1.48) * S,
        ctrlH: 1.72 * S,
        ctrlD: 2.18 * S,
        ctrlX: (bayWVal * 0.5 + pierWVal * 0.5) * S,
        ctrlZ: -1.42 * S,
        bridgeH: 0.92 * S,
        winchW: Math.min(bayWVal * 0.62, 1.72) * S,
        winchH: 1.06 * S,
        winchD: 1.12 * S,
        winchZ: -2.28 * S,
        gantryZ: 0.72 * S,
        gantryH: 3.15 * S,
        gantryLegX: (bayWVal * 0.5 + 0.34) * S,
        craneX: -(bayWVal * 0.5 + pierWVal * 0.52) * S,
        craneZ: -1.52 * S,
        rWinch: 0.26 * S,
        rBollard: 0.11 * S,
        rRadar: 0.34 * S,
        rCraneBase: 0.38 * S,
        hasHullInDock: hasHullInDock ? 1 : 0,
        hasGantryAndCrane: hasGantryAndCrane ? 1 : 0
    });

    const evalRampY = (zVal) => {
        const t = clamp((zVal - L.rampRearZ) / (L.rampFrontZ - L.rampRearZ), 0, 1, 0);
        return L.rampTopY + t * ((L.waterY - 0.04 * S) - L.rampTopY);
    };

    const matConcrete = makeMat('mat_shipyard_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matFaction = makeMat('mat_shipyard_faction', 'primary_surface', {
        color: pal.faction, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_shipyard_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.34, hdrMetalness: 0.65
    });
    const matSteel = makeMat('mat_shipyard_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkIron = makeMat('mat_shipyard_iron', 'metal_hardware', {
        color: '#2F353E', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_shipyard_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matTimber = makeMat('mat_shipyard_timber', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matHull = makeMat('mat_shipyard_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.48, metalness: 0.16, microKind: 'panel_lines'
    });
    const matWater = makeMat('mat_shipyard_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.14
    });
    const matGlass = makeMat('mat_shipyard_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.22
    });
    const matGlow = makeMat('mat_shipyard_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_navy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shipyard_faction) matByName.mat_shipyard_faction.color.set(p.faction);
        if (matByName.mat_shipyard_trim) matByName.mat_shipyard_trim.color.set(p.trim);
        if (matByName.mat_shipyard_concrete) matByName.mat_shipyard_concrete.color.set(p.concrete);
        if (matByName.mat_shipyard_steel) matByName.mat_shipyard_steel.color.set(p.steel);
        if (matByName.mat_shipyard_timber) matByName.mat_shipyard_timber.color.set(p.wood);
        if (matByName.mat_shipyard_hull) matByName.mat_shipyard_hull.color.set(p.hull);
        if (matByName.mat_shipyard_water) matByName.mat_shipyard_water.color.set(p.water);
        if (matByName.mat_shipyard_glow) {
            matByName.mat_shipyard_glow.color.set(g);
            setDayEmissive(matByName.mat_shipyard_glow, g, 0.22);
            setNightEmissive(matByName.mat_shipyard_glow, g, 1.55);
        }
    });

    // ---- 1. Quay Plinth, Twin Seawall Piers, Water Basin & Sloped Slipway Ramp ----
    const baseGroup = makeGroup('shipyard_base_group');
    animGroup.add(baseGroup);

    const plinth = markNamedPart(makeMesh(
        'shipyard_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinth);

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.06 * S, 2, 2.5, 0.96));
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.08 * S, 0.11 * S, L.pierD + 0.08 * S, 0.03 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`pier_wall_${tag}`, pierGeo, matConcrete));
        pier.position.set(sgn * L.pierCenterX, L.plinthH - 0.02 * S + L.pierH * 0.5, 0);
        baseGroup.add(pier);

        const curb = makeMesh(`seawall_curb_${tag}`, curbGeo, matSteel);
        curb.position.set(sgn * L.pierCenterX, L.pierTopY + 0.03 * S, 0);
        baseGroup.add(curb);
    }
    pierGeo.dispose();
    curbGeo.dispose();

    const backDeck = markNamedPart(makeMesh(
        'pier_deck_back',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.06 * S, L.pierH - 0.04 * S, L.backDeckD, 0.05 * S, 2, 2.5)),
        matConcrete
    ));
    backDeck.position.set(0, L.plinthH - 0.02 * S + (L.pierH - 0.04 * S) * 0.5, L.backDeckZ);
    baseGroup.add(backDeck);

    const waterBasinD = L.plinthD * 0.5 - L.rampRearZ - 0.18 * S;
    const waterMesh = markNamedPart(makeMesh(
        'water_basin_surface',
        makeRoundedBox(L.bayW - 0.04 * S, 0.14 * S, waterBasinD, 0.02 * S, 1, 2.6),
        matWater,
        false
    ));
    waterMesh.position.set(0, L.waterY - 0.05 * S, L.rampRearZ + waterBasinD * 0.5);
    baseGroup.add(waterMesh);

    const rampPts = [
        [L.rampRearZ, L.plinthH - 0.02 * S],
        [L.rampRearZ, L.rampTopY],
        [L.rampFrontZ, L.waterY - 0.04 * S],
        [L.rampFrontZ, L.plinthH - 0.02 * S]
    ];
    const rampGeo = makeBeveledExtrude(rampPts, L.bayW - 0.08 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const rampMesh = markNamedPart(makeMesh('slipway_ramp_slab', rampGeo, matConcrete));
    rampMesh.position.set(0, 0, 0);
    baseGroup.add(rampMesh);

    // Timber Sleepers & Twin Steel Launch Rails along the sloped slipway
    const sleeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.24 * S, 0.11 * S, 0.22 * S, 0.025 * S, 1, 2.5));
    const sleeperCount = 6;
    for (let i = 0; i < sleeperCount; i++) {
        const u = (i + 0.45) / sleeperCount;
        const sz = L.rampRearZ + 0.18 * S + u * (L.rampFrontZ - L.rampRearZ - 0.36 * S);
        const sy = evalRampY(sz) + 0.03 * S;
        const sleeper = makeMesh(`slipway_sleeper_${i + 1}`, sleeperGeo, matTimber);
        sleeper.position.set(0, sy, sz);
        sleeper.rotation.set(L.rampSlopeRad, (rand() - 0.5) * 0.025, 0);
        baseGroup.add(sleeper);
    }
    sleeperGeo.dispose();

    const railSpan = L.rampFrontZ - L.rampRearZ - 0.24 * S;
    const railLen = railSpan / Math.cos(L.rampSlopeRad);
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.09 * S, railLen, 0.02 * S, 1, 2.5));
    const railMidZ = (L.rampRearZ + L.rampFrontZ) * 0.5;
    const railMidY = evalRampY(railMidZ) + 0.095 * S;
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`launch_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matSteel);
        rail.position.set(sgn * (L.bayW * 0.27), railMidY, railMidZ);
        rail.rotation.x = L.rampSlopeRad;
        baseGroup.add(rail);
    }
    railGeo.dispose();

    // ---- 2. Rear Winch House & Rotating Cable Drum ----
    const winchBaseY = L.pierTopY - 0.04 * S;
    const winchBody = markNamedPart(makeMesh(
        'winch_house_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winchW, L.winchH, L.winchD, 0.06 * S, 2, 2.45, 0.94)),
        matFaction
    ));
    winchBody.position.set(0, winchBaseY + L.winchH * 0.5, L.winchZ);
    animGroup.add(winchBody);

    const winchRoof = makeMesh(
        'winch_house_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winchW + 0.14 * S, 0.16 * S, L.winchD + 0.14 * S, 0.04 * S, 2, 2.5)),
        matSteel
    );
    winchRoof.position.set(0, winchBaseY + L.winchH + 0.05 * S, L.winchZ);
    animGroup.add(winchRoof);

    const winchRearPanel = makeMesh(
        'winch_panel_rear',
        makeRecessedPanel(L.winchW * 0.68, L.winchH * 0.56, 0.16 * S, 0.07 * S, 0.10 * S, 0.018 * S, { upAxis: '-z' }),
        matDarkIron
    );
    winchRearPanel.position.set(0, winchBaseY + L.winchH * 0.48, L.winchZ - L.winchD * 0.5 - 0.02 * S);
    animGroup.add(winchRearPanel);

    const winchDrumZ = L.winchZ + L.winchD * 0.5 + 0.22 * S;
    const winchDrumY = winchBaseY + 0.38 * S;
    for (const sgn of [-1, 1]) {
        const bracket = makeMesh(
            `winch_bracket_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.12 * S, 0.44 * S, 0.42 * S, 0.025 * S, 1, 2.5),
            matDarkIron
        );
        bracket.position.set(sgn * 0.46 * S, winchBaseY + 0.28 * S, winchDrumZ - 0.06 * S);
        animGroup.add(bracket);
    }

    const winchDrumPivot = mountPivotAtLocal('winch_drum_pivot', animGroup, [0, winchDrumY, winchDrumZ], {
        role: 'winch_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    });
    const drumProfile = [
        [0, -0.38 * S], [L.rWinch * 1.28, -0.38 * S], [L.rWinch * 1.28, -0.31 * S],
        [L.rWinch, -0.30 * S], [L.rWinch, 0.30 * S],
        [L.rWinch * 1.28, 0.31 * S], [L.rWinch * 1.28, 0.38 * S], [0, 0.38 * S]
    ];
    const drumMesh = markNamedPart(makeMesh('winch_drum_barrel', makeLatheProfile(drumProfile, 16), matBrass));
    drumMesh.rotation.z = Math.PI * 0.5;
    winchDrumPivot.add(drumMesh);

    const cableEndZ = hasHullInDock ? -0.42 * S : 0.95 * S;
    const cableEndY = evalRampY(cableEndZ) + (hasHullInDock ? 0.36 * S : 0.14 * S);
    makeStrutBetween('winch_cable_main', [0, winchDrumY - 0.08 * S, winchDrumZ], [0, cableEndY, cableEndZ], 0.028 * S, matDarkIron, {
        parent: animGroup, embed: 0.03 * S, radialSeg: 8
    });

    // ---- 3. Port-Side (+X) Harbor Control Building & Radar Tower (Hero Asymmetry) ----
    const ctrlGroup = makeGroup('control_house_group');
    animGroup.add(ctrlGroup);

    const ctrlBaseY = L.pierTopY + 0.04 * S;
    const ctrlLower = markNamedPart(makeMesh(
        'ctrl_house_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW, L.ctrlH, L.ctrlD, 0.07 * S, 2, 2.45, 0.94)),
        matConcrete
    ));
    ctrlLower.position.set(L.ctrlX, ctrlBaseY + L.ctrlH * 0.5, L.ctrlZ);
    ctrlGroup.add(ctrlLower);

    const ctrlBand = makeMesh(
        'ctrl_house_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW + 0.08 * S, 0.34 * S, L.ctrlD + 0.08 * S, 0.04 * S, 2, 2.5)),
        matFaction
    );
    ctrlBand.position.set(L.ctrlX, ctrlBaseY + L.ctrlH - 0.24 * S, L.ctrlZ);
    ctrlGroup.add(ctrlBand);

    // Recessed vestibule door on front (+Z) of Control House
    const doorW = L.ctrlW * 0.54;
    const doorH = 1.12 * S;
    const doorFrame = markNamedPart(makeMesh(
        'ctrl_house_door',
        makeRecessedPanel(doorW, doorH, 0.24 * S, 0.08 * S, 0.18 * S, 0.02 * S, { upAxis: '+z' }),
        matSteel
    ));
    doorFrame.position.set(L.ctrlX, ctrlBaseY + doorH * 0.5 + 0.02 * S, L.ctrlZ + L.ctrlD * 0.5 + 0.04 * S);
    ctrlGroup.add(doorFrame);

    // Upper Harbor Bridge Cabin
    const bridgeBaseY = ctrlBaseY + L.ctrlH - 0.04 * S;
    const bridgeW = L.ctrlW * 0.84;
    const bridgeD = L.ctrlD * 0.68;
    const bridgeZ = L.ctrlZ + 0.16 * S;
    const bridgeBody = markNamedPart(makeMesh(
        'ctrl_bridge_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(bridgeW, L.bridgeH, bridgeD, 0.06 * S, 2, 2.45, 1.06)),
        matFaction
    ));
    bridgeBody.position.set(L.ctrlX, bridgeBaseY + L.bridgeH * 0.5, bridgeZ);
    ctrlGroup.add(bridgeBody);

    const bridgeRoofY = bridgeBaseY + L.bridgeH + 0.06 * S;
    const bridgeRoof = makeMesh(
        'ctrl_bridge_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(bridgeW + 0.24 * S, 0.15 * S, bridgeD + 0.24 * S, 0.04 * S, 2, 2.5)),
        matSteel
    );
    bridgeRoof.position.set(L.ctrlX, bridgeRoofY, bridgeZ);
    ctrlGroup.add(bridgeRoof);

    // Bridge panoramic windows + localized night glow
    const winFront = makeMesh('ctrl_bridge_window_f', makeRoundedBox(bridgeW * 0.82, 0.38 * S, 0.08 * S, 0.02 * S, 1, 2.5), matGlass, false);
    winFront.position.set(L.ctrlX, bridgeBaseY + L.bridgeH * 0.56, bridgeZ + bridgeD * 0.5 + 0.03 * S);
    const winGlowF = makeMesh('ctrl_bridge_glow_f', makeRoundedBox(bridgeW * 0.72, 0.24 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    winGlowF.position.set(L.ctrlX, bridgeBaseY + L.bridgeH * 0.56, bridgeZ + bridgeD * 0.5 + 0.01 * S);

    const winInner = makeMesh('ctrl_bridge_window_s', makeRoundedBox(0.08 * S, 0.38 * S, bridgeD * 0.74, 0.02 * S, 1, 2.5), matGlass, false);
    winInner.position.set(L.ctrlX - bridgeW * 0.5 - 0.03 * S, bridgeBaseY + L.bridgeH * 0.56, bridgeZ);
    const winGlowS = makeMesh('ctrl_bridge_glow_s', makeRoundedBox(0.04 * S, 0.24 * S, bridgeD * 0.64, 0.01 * S, 1, 2.6), matGlow, false);
    winGlowS.position.set(L.ctrlX - bridgeW * 0.5 - 0.01 * S, bridgeBaseY + L.bridgeH * 0.56, bridgeZ);
    ctrlGroup.add(winFront, winGlowF, winInner, winGlowS);

    // Rear Exhaust Stack on Control House (for back_34 richness)
    const stackX = L.ctrlX + L.ctrlW * 0.24;
    const stackZ = L.ctrlZ - L.ctrlD * 0.36;
    const stackProfile = [
        [0, 0], [0.15 * S, 0], [0.14 * S, 0.85 * S], [0.18 * S, 0.92 * S], [0.18 * S, 1.04 * S], [0, 1.04 * S]
    ];
    const exhaustStack = markNamedPart(makeMesh('ctrl_exhaust_stack', makeLatheProfile(stackProfile, 12), matDarkIron));
    exhaustStack.position.set(stackX, ctrlBaseY + L.ctrlH - 0.04 * S, stackZ);
    ctrlGroup.add(exhaustStack);

    // Rotating Harbor Radar Mast on Bridge Roof
    const radarBaseY = bridgeRoofY + 0.06 * S;
    const radarMast = makeMesh('ctrl_antenna_mast', makeRoundedBox(0.16 * S, 0.52 * S, 0.16 * S, 0.03 * S, 1, 2.5, 0.82), matDarkIron);
    radarMast.position.set(L.ctrlX - 0.14 * S, radarBaseY + 0.24 * S, bridgeZ);
    ctrlGroup.add(radarMast);

    const radarPivot = mountPivotAtLocal('radar_dish_pivot', animGroup, [L.ctrlX - 0.14 * S, radarBaseY + 0.54 * S, bridgeZ], {
        role: 'radar_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });
    const radarBar = markNamedPart(makeMesh('radar_dish_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.rRadar * 2.1, 0.14 * S, 0.14 * S, 0.03 * S, 2, 2.4)), matTrim));
    const radarTipL = makeMesh('radar_tip_l', makeRoundedBox(0.08 * S, 0.22 * S, 0.18 * S, 0.02 * S, 1, 2.5), matFaction);
    radarTipL.position.set(L.rRadar * 1.02, 0, 0);
    const radarTipR = makeMesh('radar_tip_r', makeRoundedBox(0.08 * S, 0.22 * S, 0.18 * S, 0.02 * S, 1, 2.5), matFaction);
    radarTipR.position.set(-L.rRadar * 1.02, 0, 0);
    radarPivot.add(radarBar, radarTipL, radarTipR);

    // ---- 4. Pier Props: Mooring Bollards, Timber Fenders, Supply Crates & Nav Beacons ----
    const bollardProfile = [
        [0, 0], [L.rBollard * 1.35, 0], [L.rBollard * 1.35, 0.06 * S],
        [L.rBollard * 0.85, 0.08 * S], [L.rBollard * 0.82, 0.24 * S],
        [L.rBollard * 1.20, 0.27 * S], [L.rBollard * 1.15, 0.34 * S], [0, 0.34 * S]
    ];
    const bollardGeo = makeLatheProfile(bollardProfile, 12);
    const bollardSpots = [
        [L.pierCenterX - L.pierW * 0.28, 2.38 * S],
        [L.pierCenterX - L.pierW * 0.28, 1.32 * S],
        [-(L.pierCenterX - L.pierW * 0.28), 2.38 * S],
        [-(L.pierCenterX - L.pierW * 0.28), 1.32 * S]
    ];
    for (const [idx, [bx, bz]] of bollardSpots.entries()) {
        const b = makeMesh(`mooring_bollard_${idx + 1}`, bollardGeo, matDarkIron);
        b.position.set(bx, L.pierTopY + 0.05 * S, bz);
        animGroup.add(b);
    }
    bollardGeo.dispose();

    // Rubber/Timber Dock Fenders along inner slipway walls
    const fenderGeo = makeRoundedBox(0.11 * S, 0.32 * S, 0.58 * S, 0.03 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        for (const [fi, fz] of [0.95 * S, 2.15 * S].entries()) {
            const fender = makeMesh(`pier_fender_${sgn > 0 ? 'l' : 'r'}_${fi + 1}`, fenderGeo, matDarkIron);
            fender.position.set(sgn * (L.bayHalfW - 0.03 * S), L.pierTopY - 0.26 * S, fz);
            animGroup.add(fender);
        }
    }
    fenderGeo.dispose();

    // Navigation Beacons at Front Pier Tips
    const postGeo = makeRoundedBox(0.14 * S, 0.72 * S, 0.14 * S, 0.03 * S, 1, 2.5, 0.84);
    const lampGeo = makeRoundedBox(0.18 * S, 0.16 * S, 0.18 * S, 0.04 * S, 2, 2.4);
    const capGeo = makeRoundedBox(0.22 * S, 0.06 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.pierCenterX + L.pierW * 0.18);
        const pz = L.pierD * 0.5 - 0.30 * S;
        const post = makeMesh(`beacon_post_${tag}`, postGeo, matSteel);
        post.position.set(px, L.pierTopY + 0.40 * S, pz);
        const lamp = makeMesh(`beacon_lamp_${tag}`, lampGeo, matGlow, false);
        lamp.position.set(px, L.pierTopY + 0.82 * S, pz);
        const cap = makeMesh(`beacon_cap_${tag}`, capGeo, matDarkIron);
        cap.position.set(px, L.pierTopY + 0.92 * S, pz);
        animGroup.add(post, lamp, cap);
    }
    postGeo.dispose(); lampGeo.dispose(); capGeo.dispose();

    // Starboard Pier Timber Planks & Supply Crates (always grounded inside pier footprint)
    const plankGeo = makeRoundedBox(0.22 * S, 0.12 * S, 0.92 * S, 0.02 * S, 1, 2.5);
    const stackXBase = -(L.pierCenterX + L.pierW * 0.12);
    const stackZBase = 0.08 * S;
    for (let p = 0; p < 3; p++) {
        const plank = makeMesh(`timber_supply_${p + 1}`, plankGeo, matTimber);
        plank.position.set(stackXBase + (p - 1) * 0.24 * S, L.pierTopY + 0.12 * S, stackZBase);
        plank.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.46 * S, 0.035 * S, 2, 2.5));
    const crate1 = makeMesh('supply_crate_1', crateGeo, matTrim);
    crate1.position.set(L.pierCenterX + L.pierW * 0.12, L.pierTopY + 0.27 * S, 1.85 * S);
    crate1.rotation.y = 0.18;
    const crate2 = makeMesh('supply_crate_2', crateGeo, matTimber);
    crate2.position.set(L.pierCenterX - L.pierW * 0.14, L.pierTopY + 0.27 * S, 0.22 * S);
    crate2.rotation.y = -0.14;
    animGroup.add(crate1, crate2);
    crateGeo.dispose();

    // ---- 5. Optional Structure A: Patrol Boat Hull Frame on Slipway (hasHullInDock) ----
    if (hasHullInDock) {
        const hullCenterZ = 0.24 * S;
        const hullBaseY = evalRampY(hullCenterZ) + 0.14 * S;
        const hullGroup = makeGroup('patrol_hull_group');
        hullGroup.position.set(0, hullBaseY, hullCenterZ);
        hullGroup.rotation.x = L.rampSlopeRad;
        animGroup.add(hullGroup);

        // Keel cradle blocks supporting the hull
        const blockGeo = makeRoundedBox(0.56 * S, 0.22 * S, 0.26 * S, 0.03 * S, 1, 2.5);
        for (const bz of [-0.92 * S, 0, 0.92 * S]) {
            const kb = makeMesh(`keel_block_${bz < 0 ? 'b' : bz > 0 ? 'f' : 'm'}`, blockGeo, matTimber);
            kb.position.set(0, 0.08 * S, bz);
            hullGroup.add(kb);
        }
        blockGeo.dispose();

        // Sculpted Patrol Hull Shell via makeLoftSurface (+Z bow)
        const hullSecStern = [[-0.54 * S, 0.16 * S], [0.54 * S, 0.16 * S], [0.64 * S, 0.72 * S], [-0.64 * S, 0.72 * S]];
        const hullSecMid = [[-0.58 * S, 0.12 * S], [0.58 * S, 0.12 * S], [0.74 * S, 0.78 * S], [-0.74 * S, 0.78 * S]];
        const hullSecBow = [[-0.22 * S, 0.22 * S], [0.22 * S, 0.22 * S], [0.36 * S, 0.88 * S], [-0.36 * S, 0.88 * S]];
        const hullSecTip = [[-0.04 * S, 0.36 * S], [0.04 * S, 0.36 * S], [0.07 * S, 0.96 * S], [-0.07 * S, 0.96 * S]];
        const hullGeo = makeLoftSurface(
            [[0, 0, -1.28 * S], [0, 0, -0.35 * S], [0, 0, 0.78 * S], [0, 0, 1.48 * S]],
            [
                { t: 0, profile: hullSecStern, scaleX: 1, scaleY: 1 },
                { t: 0.34, profile: hullSecMid, scaleX: 1, scaleY: 1 },
                { t: 0.74, profile: hullSecBow, scaleX: 1, scaleY: 1 },
                { t: 1.0, profile: hullSecTip, scaleX: 1, scaleY: 1 }
            ],
            { tubularSeg: 16, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
        );
        const hullMesh = markNamedPart(makeMesh('patrol_hull_shell', hullGeo, matHull));
        hullGroup.add(hullMesh);

        // Exposed steel hull ribs & welded deck plates for "under construction" storytelling
        const deckPlate = makeMesh('patrol_hull_deck', bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.10 * S, 1.42 * S, 0.03 * S, 2, 2.5)), matSteel);
        deckPlate.position.set(0, 0.78 * S, -0.36 * S);
        hullGroup.add(deckPlate);

        const hullStripe = makeMesh('patrol_hull_stripe', makeRoundedBox(1.36 * S, 0.14 * S, 0.56 * S, 0.02 * S, 1, 2.5), matFaction);
        hullStripe.position.set(0, 0.58 * S, -0.25 * S);
        hullGroup.add(hullStripe);

        const ribGeo = makeRoundedBox(0.08 * S, 0.24 * S, 0.08 * S, 0.015 * S, 1, 2.5);
        for (let r = 0; r < 4; r++) {
            const rz = -0.78 * S + r * 0.44 * S;
            for (const sgn of [-1, 1]) {
                const rib = makeMesh(`hull_rib_${r + 1}_${sgn > 0 ? 'l' : 'r'}`, ribGeo, matTrim);
                rib.position.set(sgn * 0.56 * S, 0.86 * S, rz);
                hullGroup.add(rib);
            }
        }
        ribGeo.dispose();

        // Lateral wooden shore props bracing hull to slipway
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`hull_shore_f_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.96 * S, 0.04 * S, 0.45 * S], [sgn * 0.54 * S, 0.58 * S, 0.45 * S], 0.045 * S, matTimber, { parent: hullGroup, embed: 0.03 * S });
            makeStrutBetween(`hull_shore_b_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.96 * S, 0.04 * S, -0.62 * S], [sgn * 0.58 * S, 0.56 * S, -0.62 * S], 0.045 * S, matTimber, { parent: hullGroup, embed: 0.03 * S });
        }
    }

    // ---- 6. Optional Structure B: Overhead Gantry Portal & Starboard Jib Crane (hasGantryAndCrane) ----
    let gantryGroup = null;
    let craneYawPivot = null;
    let gantryBeamMesh = null;

    if (hasGantryAndCrane) {
        gantryGroup = makeGroup('gantry_portal_group');
        animGroup.add(gantryGroup);

        const gBaseY = L.pierTopY + 0.04 * S;
        const gTopY = gBaseY + L.gantryH;
        const legSpreadZ = 0.56 * S;
        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.22 * S, 0.36 * S, 0.04 * S, 1, 2.5));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * L.gantryLegX;
            for (const dz of [-legSpreadZ, legSpreadZ]) {
                const foot = makeMesh(`gantry_foot_${tag}_${dz > 0 ? 'f' : 'b'}`, footGeo, matDarkIron);
                foot.position.set(lx, gBaseY + 0.08 * S, L.gantryZ + dz);
                gantryGroup.add(foot);
                makeStrutBetween(
                    `gantry_leg_${tag}_${dz > 0 ? 'f' : 'b'}`,
                    [lx, gBaseY + 0.14 * S, L.gantryZ + dz],
                    [lx - sgn * 0.14 * S, gTopY, L.gantryZ + dz * 0.32],
                    0.095 * S,
                    matTrim,
                    { parent: gantryGroup, embed: 0.04 * S }
                );
            }
            // Horizontal mid tie bar between A-frame legs
            makeStrutBetween(
                `gantry_tie_${tag}`,
                [lx - sgn * 0.07 * S, gBaseY + L.gantryH * 0.48, L.gantryZ - legSpreadZ * 0.65],
                [lx - sgn * 0.07 * S, gBaseY + L.gantryH * 0.48, L.gantryZ + legSpreadZ * 0.65],
                0.065 * S,
                matSteel,
                { parent: gantryGroup, embed: 0.03 * S }
            );
        }
        footGeo.dispose();

        const beamSpanW = L.gantryLegX * 2 + 0.56 * S;
        gantryBeamMesh = markNamedPart(makeMesh(
            'gantry_main_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(beamSpanW, 0.38 * S, 0.68 * S, 0.05 * S, 2, 2.45)),
            matTrim
        ));
        gantryBeamMesh.position.set(0, gTopY + 0.14 * S, L.gantryZ);
        gantryGroup.add(gantryBeamMesh);

        const beamCap = makeMesh('gantry_beam_rail', makeRoundedBox(beamSpanW + 0.10 * S, 0.10 * S, 0.78 * S, 0.025 * S, 1, 2.5), matSteel);
        beamCap.position.set(0, gTopY + 0.36 * S, L.gantryZ);
        gantryGroup.add(beamCap);

        // Overhead Hoist Trolley + Twin Cables + Lifting Hook
        const trolleyX = 0.24 * S;
        const trolley = markNamedPart(makeMesh('gantry_hoist_trolley', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.34 * S, 0.52 * S, 0.04 * S, 2, 2.45)), matFaction));
        trolley.position.set(trolleyX, gTopY - 0.14 * S, L.gantryZ);
        gantryGroup.add(trolley);

        const hookY = gTopY - 1.18 * S;
        for (const cx of [-0.14 * S, 0.14 * S]) {
            makeStrutBetween(`hoist_cable_${cx > 0 ? 'l' : 'r'}`, [trolleyX + cx, gTopY - 0.26 * S, L.gantryZ], [trolleyX + cx, hookY + 0.12 * S, L.gantryZ], 0.022 * S, matDarkIron, { parent: gantryGroup, embed: 0.02 * S, radialSeg: 8 });
        }
        const hookBlock = makeMesh('gantry_hook_block', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.22 * S, 0.22 * S, 0.04 * S, 2, 2.45)), matBrass);
        hookBlock.position.set(trolleyX, hookY, L.gantryZ);
        const hookTip = makeMesh('gantry_hook_tip', makeRoundedBox(0.10 * S, 0.24 * S, 0.10 * S, 0.03 * S, 1, 2.4), matDarkIron);
        hookTip.position.set(trolleyX, hookY - 0.18 * S, L.gantryZ);
        gantryGroup.add(hookBlock, hookTip);

        // Floodlight bar under gantry beam
        for (const sgn of [-1, 1]) {
            const lamp = makeMesh(`gantry_floodlight_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.28 * S, 0.10 * S, 0.16 * S, 0.02 * S, 1, 2.5), matGlow, false);
            lamp.position.set(sgn * (L.bayHalfW * 0.65), gTopY - 0.08 * S, L.gantryZ + 0.26 * S);
            gantryGroup.add(lamp);
        }

        // Starboard (-X) Rotating Dockside Jib Crane (clear of gantry & winch house)
        const pedProfile = [
            [0, 0], [L.rCraneBase * 1.12, 0], [L.rCraneBase * 1.05, 0.14 * S],
            [L.rCraneBase * 0.88, 0.68 * S], [L.rCraneBase * 0.96, 0.76 * S], [0, 0.76 * S]
        ];
        const cranePedestal = markNamedPart(makeMesh('crane_pedestal', makeLatheProfile(pedProfile, 12), matConcrete));
        cranePedestal.position.set(L.craneX, L.pierTopY + 0.02 * S, L.craneZ);
        animGroup.add(cranePedestal);

        craneYawPivot = mountPivotAtLocal('crane_yaw_pivot', animGroup, [L.craneX, L.pierTopY + 0.80 * S, L.craneZ], {
            role: 'crane_yaw', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-85, 85] }
        });
        const craneOffset = makeOffsetGroup(craneYawPivot, 'crane_yaw_offset', { rot: [0, 0.42, 0] });

        const craneCab = markNamedPart(makeMesh('crane_cab_house', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.62 * S, 0.78 * S, 0.06 * S, 2, 2.45)), matFaction));
        craneCab.position.set(0, 0.34 * S, -0.06 * S);
        const craneWin = makeMesh('crane_cab_glass', makeRoundedBox(0.46 * S, 0.28 * S, 0.08 * S, 0.02 * S, 1, 2.5), matGlass, false);
        craneWin.position.set(0, 0.42 * S, 0.33 * S);
        const craneWeight = makeMesh('crane_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.32 * S, 0.04 * S, 1, 2.5)), matDarkIron);
        craneWeight.position.set(0, 0.24 * S, -0.52 * S);
        craneOffset.add(craneCab, craneWin, craneWeight);

        // Angled Jib Boom + Backstay + Crane Hook (horizontal reach 1.18*S < 1.48*S clearance)
        const boomTip = [0, 1.48 * S, 1.16 * S];
        makeStrutBetween('crane_jib_boom', [0, 0.46 * S, 0.22 * S], boomTip, [0.09 * S, 0.06 * S], matTrim, { parent: craneOffset, embed: 0.04 * S });
        makeStrutBetween('crane_backstay', [0, 0.64 * S, -0.34 * S], [0, 1.34 * S, 1.02 * S], 0.026 * S, matDarkIron, { parent: craneOffset, embed: 0.02 * S, radialSeg: 8 });
        makeStrutBetween('crane_hook_line', boomTip, [0, 0.76 * S, 1.16 * S], 0.02 * S, matDarkIron, { parent: craneOffset, embed: 0.02 * S, radialSeg: 8 });
        const jibHook = makeMesh('crane_jib_hook', makeRoundedBox(0.18 * S, 0.18 * S, 0.18 * S, 0.04 * S, 1, 2.5), matBrass);
        jibHook.position.set(0, 0.72 * S, 1.16 * S);
        craneOffset.add(jibHook);
    }

    // ---- 7. 512px Procedural Canvas Decals (Maritime Compass, Gantry Stencil, Pressure Gauge) ----
    const emblemMat = makeCanvasDecal('mat_shipyard_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.faction, primaryColor: '#F2C94C', accentColor: '#EEF5FB' });
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('YARD-01', w * 0.5, h * 0.88, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.14 });
    mountSurfaceDecal('ctrl_emblem_decal', ctrlLower, emblemMat, [0.56 * S, 0.56 * S], {
        face: '+z', offsetUV: [0, 0.52 * S], surfaceOffset: 0.008 * S, parent: ctrlGroup
    });

    const gaugeMat = makeCanvasDecal('mat_winch_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E252E';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#E5B24A'; ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#00E5FF'; ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif'; ctx2d.textAlign = 'center';
        ctx2d.fillText('WINCH', w * 0.5, h * 0.78, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.18 });
    mountSurfaceDecal('winch_gauge_decal', winchBody, gaugeMat, [0.42 * S, 0.42 * S], {
        face: '+x', shape: 'circle', offsetUV: [0, 0.08 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    if (gantryBeamMesh) {
        const stencilMat = makeCanvasDecal('mat_gantry_stencil', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.trim;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#1F242C';
            for (let x = -h; x < w + h; x += 64) {
                ctx2d.beginPath();
                ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 28, 0); ctx2d.lineTo(x - 18, h); ctx2d.lineTo(x - 46, h);
                ctx2d.closePath(); ctx2d.fill();
            }
            ctx2d.fillStyle = '#1F242C';
            ctx2d.fillRect(w * 0.22, h * 0.14, w * 0.56, h * 0.72);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 68px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('SLIPWAY 01', w * 0.5, h * 0.52, w * 0.52);
        }, { width: 512, height: 128, roughness: 0.40, metalness: 0.14 });
        mountSurfaceDecal('gantry_stencil_decal', gantryBeamMesh, stencilMat, [1.56 * S, 0.30 * S], {
            face: '+z', surfaceOffset: 0.006 * S, parent: gantryGroup
        });
    }

    // ---- 8. Mandatory Building Sockets & Analytical Physics Colliders ----
    addSocket('front_entry', animGroup, [0, L.waterY, L.plinthD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.ctrlX, bridgeRoofY + 0.08 * S, bridgeZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, evalRampY(0.24 * S) + 0.18 * S, 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [stackX, ctrlBaseY + L.ctrlH + 1.02 * S, stackZ], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_shipyard_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(ctrlGroup, { name: 'col_control_house', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (gantryGroup) {
        addAutoCollider(gantryGroup, { name: 'col_gantry_portal', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }
    if (craneYawPivot) {
        addAutoCollider(craneYawPivot, { name: 'col_jib_crane', type: 'box', parentNode: craneYawPivot, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}