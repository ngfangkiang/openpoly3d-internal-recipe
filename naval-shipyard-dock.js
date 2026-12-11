// Asset: naval_shipyard_dock | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Monumental naval graving drydock with portal gantry crane, caisson gate, and asymmetric dockmaster tower.

export const meta = {
    id: 'naval_shipyard_dock',
    name: 'Naval Shipyard Dock',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 10.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'industrial_dock', 'night_beacon'],
    sceneTags: ['shipyard', 'dock', 'drydock', 'naval', 'harbor', 'port', 'gantry', 'crane', 'landmark', 'maritime'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'naval_slate', options: ['naval_slate', 'harbor_ochre', 'arctic_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        craneHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.14, step: 0.02 },
        hasControlTower: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.08, step: 0.02 }
    },
    presets: {
        default_hero: {
            label: 'Naval Fleet Drydock',
            values: { colorway: 'naval_slate', accentColor: '', craneHeightRatio: 1.0, hasControlTower: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Repair Berth',
            values: { colorway: 'harbor_ochre', accentColor: '', craneHeightRatio: 0.92, hasControlTower: false, hasFloodlights: false, nightMode: false, scale: 0.94 }
        },
        grand_max: {
            label: 'Grand Heavy Shipyard',
            values: { colorway: 'naval_slate', accentColor: '', craneHeightRatio: 1.12, hasControlTower: true, hasFloodlights: true, nightMode: false, scale: 1.06 }
        },
        night_or_state: {
            label: 'Night Watch Drydock',
            values: { colorway: 'arctic_navy', accentColor: '#FF9E2C', craneHeightRatio: 1.02, hasControlTower: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Pier Gantry',
            values: { colorway: 'harbor_ochre', accentColor: '#00E5FF', craneHeightRatio: 1.06, hasControlTower: false, hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['naval_patrol_frigate', 'harbor_tugboat_craft', 'port_cargo_container_stack', 'maritime_lighthouse_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeStrutBetween,
        makeLatheProfile, makeCanvasDecal, mountSurfaceDecal, placeOnPlinth,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['naval_slate', 'harbor_ochre', 'arctic_navy'], 'naval_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const craneHeightRatio = clamp(options.craneHeightRatio, 0.92, 1.14, 1.0);
    const hasControlTower = options.hasControlTower !== undefined ? Boolean(options.hasControlTower) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.92, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, craneHeightRatio, hasControlTower, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        naval_slate: {
            concrete: '#8A929C', apron: '#3D444E', steel: '#4A6278', trim: '#2E353F',
            hazard: '#D89B34', wood: '#7D5836', water: '#2A637D', glass: '#7FC2E0', glow: '#FF9E2C'
        },
        harbor_ochre: {
            concrete: '#9A9286', apron: '#44413E', steel: '#C25838', trim: '#343A42',
            hazard: '#E0AE38', wood: '#8C6239', water: '#2F6E7A', glass: '#8FD3F4', glow: '#FFBE42'
        },
        arctic_navy: {
            concrete: '#A6B0BA', apron: '#363E4A', steel: '#35506E', trim: '#222A35',
            hazard: '#D4A24C', wood: '#6E4F34', water: '#22526E', glass: '#8CD4F0', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.naval_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;
    const L = strictLayout({
        S,
        dockW: 16.4 * S,
        dockD: 18.4 * S,
        basePlinthH: 0.55 * S,
        quayW: 4.3 * S,
        quayH: 3.35 * S,
        headwallD: 3.1 * S,
        basinW: 7.8 * S,
        basinFloorY: 1.05 * S,
        keelBlockH: 0.72 * S,
        railX: 5.55 * S,
        railH: 0.22 * S,
        craneZ: -0.6 * S,
        craneLegSpanZ: 5.6 * S,
        portalBridgeY: 16.4 * S * craneHeightRatio,
        jibY: 19.2 * S * craneHeightRatio,
        jibFrontZ: 7.6 * S,
        jibRearZ: -7.2 * S,
        apexY: 25.4 * S * craneHeightRatio,
        mastTopY: 27.6 * S * craneHeightRatio,
        rBeacon: 0.34 * S,
        rBollard: 0.24 * S,
        rLeg: 0.34 * S,
        rBrace: 0.16 * S,
        rCable: 0.085 * S,
        rRadar: 0.72 * S
    });

    const matConcrete = makeMat('mat_dock_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matApron = makeMat('mat_dock_apron', 'stone_mineral', {
        color: pal.apron, roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matSteel = makeMat('mat_crane_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.48, microTexture: true, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_trim_dark', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
    });
    const matHazard = makeMat('mat_hazard_brass', 'metal_hardware', {
        color: pal.hazard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_keel_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
    });
    const matWater = makeMat('mat_basin_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.86, depthWrite: false
    });
    const matGlass = makeMat('mat_tower_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.24,
        emissive: pal.glow, emissiveIntensity: nightMode ? 0.85 : 0.08,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.08, nightEmissive: pal.glow, nightEmissiveIntensity: 0.85
    });
    const matBeacon = makeMat('mat_dock_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.naval_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_concrete) matByName.mat_dock_concrete.color.set(p.concrete);
        if (matByName.mat_dock_apron) matByName.mat_dock_apron.color.set(p.apron);
        if (matByName.mat_crane_steel) matByName.mat_crane_steel.color.set(p.steel);
        if (matByName.mat_trim_dark) matByName.mat_trim_dark.color.set(p.trim);
        if (matByName.mat_hazard_brass) matByName.mat_hazard_brass.color.set(p.hazard);
        if (matByName.mat_keel_wood) matByName.mat_keel_wood.color.set(p.wood);
        if (matByName.mat_basin_water) matByName.mat_basin_water.color.set(p.water);
        if (matByName.mat_tower_glass) {
            matByName.mat_tower_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_tower_glass, g, 0.08);
            setNightEmissive(matByName.mat_tower_glass, g, 0.85);
        }
        if (matByName.mat_dock_beacon) {
            matByName.mat_dock_beacon.color.set(g);
            setDayEmissive(matByName.mat_dock_beacon, g, 0.35);
            setNightEmissive(matByName.mat_dock_beacon, g, 1.75);
        }
    });

    // 1. Primary Drydock Foundation, Stepped Quay Walls & Basin
    const basePlinth = markNamedPart(makeMesh(
        'dock_foundation_plinth',
        makeRoundedBox(L.dockW + 0.65 * S, L.basePlinthH, L.dockD + 0.65 * S, 0.12 * S, 2, smoothVal),
        matApron
    ));
    basePlinth.position.set(0, L.basePlinthH * 0.5, 0);
    animGroup.add(basePlinth);

    const basinFloor = markNamedPart(makeMesh(
        'dock_basin_floor',
        makeRoundedBox(L.basinW + 0.30 * S, L.basinFloorY - L.basePlinthH + 0.10 * S, L.dockD - L.headwallD - 0.10 * S, 0.08 * S, 1, smoothVal),
        matApron
    ));
    basinFloor.position.set(0, L.basePlinthH + (L.basinFloorY - L.basePlinthH) * 0.5, L.headwallD * 0.5);
    animGroup.add(basinFloor);

    const waterSheet = markNamedPart(makeMesh(
        'dock_basin_water_channel',
        makeRoundedBox(L.basinW - 0.08 * S, 0.14 * S, L.dockD - L.headwallD - 1.45 * S, 0.04 * S, 1, smoothVal),
        matWater,
        false
    ));
    waterSheet.position.set(0, L.basinFloorY + 0.08 * S, L.headwallD * 0.5 - 0.15 * S);
    animGroup.add(waterSheet);

    const quayCenterX = L.basinW * 0.5 + L.quayW * 0.5;
    const quayWallH = L.quayH - L.basePlinthH;
    const quayMeshes = [];
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const quay = markNamedPart(makeMesh(
            `dock_quay_wall_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.quayW, quayWallH, L.dockD, 0.14 * S, 2, smoothVal)),
            matConcrete
        ));
        quay.position.set(sx * quayCenterX, L.basePlinthH + quayWallH * 0.5 - 0.02 * S, 0);
        animGroup.add(quay);
        quayMeshes.push(quay);

        const coping = makeMesh(
            `dock_quay_coping_${side}`,
            makeRoundedBox(L.quayW - 0.16 * S, 0.24 * S, L.dockD - 0.16 * S, 0.06 * S, 1, smoothVal),
            matApron
        );
        coping.position.set(sx * quayCenterX, L.quayH + 0.08 * S, 0);
        animGroup.add(coping);

        const stepLedge = makeMesh(
            `dock_basin_altar_step_${side}`,
            makeRoundedBox(0.58 * S, 0.85 * S, L.dockD - L.headwallD - 1.2 * S, 0.06 * S, 1, smoothVal),
            matConcrete
        );
        stepLedge.position.set(sx * (L.basinW * 0.5 - 0.22 * S), L.basinFloorY + 0.42 * S, L.headwallD * 0.5 - 0.1 * S);
        animGroup.add(stepLedge);

        const fender = makeMesh(
            `dock_quay_timber_fender_${side}`,
            makeRoundedBox(0.26 * S, 0.55 * S, L.dockD - L.headwallD - 2.2 * S, 0.05 * S, 1, smoothVal),
            matWood
        );
        fender.position.set(sx * (L.basinW * 0.5 - 0.06 * S), L.quayH - 0.55 * S, L.headwallD * 0.5);
        animGroup.add(fender);
    }

    const headwall = markNamedPart(makeMesh(
        'dock_rear_headwall',
        bakeConvexEdgeHighlight(makeRoundedBox(L.basinW + 0.12 * S, quayWallH - 0.04 * S, L.headwallD, 0.12 * S, 2, smoothVal)),
        matConcrete
    ));
    headwall.position.set(0, L.basePlinthH + quayWallH * 0.5 - 0.04 * S, -L.dockD * 0.5 + L.headwallD * 0.5 + 0.04 * S);
    animGroup.add(headwall);

    const headCoping = makeMesh(
        'dock_headwall_coping',
        makeRoundedBox(L.basinW - 0.18 * S, 0.22 * S, L.headwallD - 0.18 * S, 0.05 * S, 1, smoothVal),
        matApron
    );
    headCoping.position.set(0, L.quayH + 0.05 * S, -L.dockD * 0.5 + L.headwallD * 0.5 + 0.04 * S);
    animGroup.add(headCoping);

    // Front Riveted Caisson Gate & Recessed Berth Entry Portal (+Z)
    const caissonGate = markNamedPart(makeMesh(
        'dock_caisson_gate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.basinW + 0.14 * S, L.quayH - L.basinFloorY + 0.15 * S, 0.92 * S, 0.10 * S, 2, smoothVal)),
        matSteel
    ));
    caissonGate.position.set(0, L.basinFloorY + (L.quayH - L.basinFloorY) * 0.5 + 0.02 * S, L.dockD * 0.5 - 0.62 * S);
    animGroup.add(caissonGate);

    const gateRibGeo = makeRoundedBox(0.24 * S, L.quayH - L.basinFloorY - 0.16 * S, 0.18 * S, 0.04 * S, 1, smoothVal);
    for (let gi = -2; gi <= 2; gi++) {
        const rib = makeMesh(`dock_caisson_rib_${gi + 3}`, gateRibGeo, matTrim);
        rib.position.set(gi * 1.35 * S, caissonGate.position.y, L.dockD * 0.5 - 0.14 * S);
        animGroup.add(rib);
    }
    gateRibGeo.dispose();

    const gateWalkway = makeMesh(
        'dock_caisson_walkway',
        makeRoundedBox(L.basinW + 0.24 * S, 0.16 * S, 1.12 * S, 0.04 * S, 1, smoothVal),
        matHazard
    );
    gateWalkway.position.set(0, L.quayH + 0.04 * S, L.dockD * 0.5 - 0.62 * S);
    animGroup.add(gateWalkway);

    const entryPortal = markNamedPart(makeMesh(
        'dock_berth_entry_portal',
        makeRecessedPanel(2.6 * S, 1.9 * S, 0.52 * S, 0.24 * S, 0.34 * S, 0.05 * S),
        matTrim
    ));
    entryPortal.position.set(quayCenterX, L.basePlinthH + 1.05 * S, L.dockD * 0.5 + 0.04 * S);
    animGroup.add(entryPortal);

    // Keel-Block Timber Cribbing Row along Drydock Centerline
    const keelBaseGeo = makeRoundedBox(1.85 * S, L.keelBlockH * 0.55, 0.85 * S, 0.06 * S, 1, smoothVal);
    const keelCapGeo = makeRoundedBox(1.38 * S, L.keelBlockH * 0.48, 0.68 * S, 0.05 * S, 1, smoothVal);
    for (let ki = 0; ki < 6; ki++) {
        const kz = -4.2 * S + ki * 2.15 * S;
        const kb = makeMesh(`dock_keel_block_base_${ki + 1}`, keelBaseGeo, matApron);
        kb.position.set(0, L.basinFloorY + L.keelBlockH * 0.26, kz);
        const kc = makeMesh(`dock_keel_block_cap_${ki + 1}`, keelCapGeo, matWood);
        kc.position.set(0, L.basinFloorY + L.keelBlockH * 0.72, kz);
        animGroup.add(kb, kc);
    }
    keelBaseGeo.dispose();
    keelCapGeo.dispose();

    // 2. Heavy Steel Crane Rails & Bogie Trucks
    const railGeo = makeRoundedBox(0.32 * S, L.railH, L.dockD - 1.2 * S, 0.04 * S, 1, smoothVal);
    const bumperGeo = makeRoundedBox(0.56 * S, 0.48 * S, 0.46 * S, 0.06 * S, 1, smoothVal);
    const bogieGeo = makeRoundedBox(1.18 * S, 0.78 * S, 2.35 * S, 0.09 * S, 2, smoothVal);
    const railTopY = L.quayH + 0.18 * S + L.railH;
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const rail = markNamedPart(makeMesh(`dock_crane_rail_${side}`, railGeo, matTrim));
        rail.position.set(sx * L.railX, L.quayH + 0.18 * S + L.railH * 0.5, 0);
        animGroup.add(rail);

        for (const [endTag, sz] of [['f', 1], ['b', -1]]) {
            const bumper = makeMesh(`dock_rail_bumper_${side}_${endTag}`, bumperGeo, matHazard);
            bumper.position.set(sx * L.railX, L.quayH + 0.40 * S, sz * (L.dockD * 0.5 - 0.72 * S));
            animGroup.add(bumper);

            const bogie = markNamedPart(makeMesh(`crane_bogie_${side}_${endTag}`, bogieGeo, matTrim));
            bogie.position.set(sx * L.railX, railTopY + 0.36 * S, L.craneZ + sz * (L.craneLegSpanZ * 0.5));
            animGroup.add(bogie);
        }
    }
    railGeo.dispose();
    bumperGeo.dispose();
    bogieGeo.dispose();

    // 3. Towering Portal Gantry Crane (Legs, X-Braces, Bridge Girder, Hammerhead Jib, A-Frame Mast & Hoist)
    const bogieTopY = railTopY + 0.70 * S;
    const bridgeHalfW = L.railX - 1.05 * S;
    const bridgeHalfZ = 1.55 * S;
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const pFootF = [sx * L.railX, bogieTopY, L.craneZ + L.craneLegSpanZ * 0.5];
        const pFootB = [sx * L.railX, bogieTopY, L.craneZ - L.craneLegSpanZ * 0.5];
        const pTopF = [sx * bridgeHalfW, L.portalBridgeY, L.craneZ + bridgeHalfZ];
        const pTopB = [sx * bridgeHalfW, L.portalBridgeY, L.craneZ - bridgeHalfZ];

        animGroup.add(markNamedPart(makeStrutBetween(`crane_portal_leg_${side}_f`, pFootF, pTopF, [L.rLeg * 1.15, L.rLeg * 0.92], matSteel, { embed: 0.12 * S, radialSeg: 8 })));
        animGroup.add(markNamedPart(makeStrutBetween(`crane_portal_leg_${side}_b`, pFootB, pTopB, [L.rLeg * 1.15, L.rLeg * 0.92], matSteel, { embed: 0.12 * S, radialSeg: 8 })));

        const midY = bogieTopY + (L.portalBridgeY - bogieTopY) * 0.48;
        const midX = sx * (L.railX * 0.52 + bridgeHalfW * 0.48);
        const midHalfZ = L.craneLegSpanZ * 0.26 + bridgeHalfZ * 0.48;
        animGroup.add(makeStrutBetween(`crane_side_tie_${side}`, [midX, midY, L.craneZ - midHalfZ], [midX, midY, L.craneZ + midHalfZ], L.rBrace, matTrim, { embed: 0.10 * S, radialSeg: 6 }));
        animGroup.add(makeStrutBetween(`crane_xbrace_${side}_a`, [midX + sx * 0.05 * S, midY, L.craneZ - midHalfZ], [sx * bridgeHalfW + sx * 0.05 * S, L.portalBridgeY - 0.35 * S, L.craneZ + bridgeHalfZ], L.rBrace * 0.85, matHazard, { embed: 0.08 * S, radialSeg: 6 }));
        animGroup.add(makeStrutBetween(`crane_xbrace_${side}_b`, [midX - sx * 0.05 * S, midY, L.craneZ + midHalfZ], [sx * bridgeHalfW - sx * 0.05 * S, L.portalBridgeY - 0.35 * S, L.craneZ - bridgeHalfZ], L.rBrace * 0.85, matHazard, { embed: 0.08 * S, radialSeg: 6 }));
    }

    const portalGirder = markNamedPart(makeMesh(
        'crane_portal_bridge_girder',
        bakeConvexEdgeHighlight(makeRoundedBox(bridgeHalfW * 2 + 1.45 * S, 1.45 * S, bridgeHalfZ * 2 + 1.10 * S, 0.14 * S, 2, smoothVal)),
        matSteel
    ));
    portalGirder.position.set(0, L.portalBridgeY + 0.65 * S, L.craneZ);
    animGroup.add(portalGirder);

    const slewRingGeo = makeLatheProfile([
        [0, 0], [1.95 * S, 0], [2.05 * S, 0.25 * S], [1.92 * S, 0.72 * S], [1.78 * S, 0.85 * S], [0, 0.85 * S]
    ], 16);
    const slewRing = markNamedPart(makeMesh('crane_slewing_ring', slewRingGeo, matTrim));
    slewRing.position.set(0, L.portalBridgeY + 1.32 * S, L.craneZ);
    animGroup.add(slewRing);
    slewRingGeo.dispose();

    const machineHouse = markNamedPart(makeMesh(
        'crane_machinery_house',
        bakeConvexEdgeHighlight(makeRoundedBox(3.45 * S, 2.35 * S, 4.85 * S, 0.16 * S, 2, smoothVal)),
        matSteel
    ));
    machineHouse.position.set(0, L.jibY + 0.55 * S, L.craneZ - 0.85 * S);
    animGroup.add(machineHouse);

    const counterweight = markNamedPart(makeMesh(
        'crane_counterweight_block',
        makeRoundedBox(3.15 * S, 1.95 * S, 2.25 * S, 0.12 * S, 2, smoothVal),
        matHazard
    ));
    counterweight.position.set(0, L.jibY + 0.32 * S, L.jibRearZ + 0.85 * S);
    animGroup.add(counterweight);

    const operatorCab = markNamedPart(makeMesh(
        'crane_operator_cab',
        makeRoundedBox(1.75 * S, 1.85 * S, 2.10 * S, 0.12 * S, 2, smoothVal),
        matHazard
    ));
    operatorCab.position.set(1.65 * S, L.jibY - 0.12 * S, L.craneZ + 1.35 * S);
    animGroup.add(operatorCab);

    const cabWindow = makeMesh(
        'crane_operator_window',
        makeRoundedBox(1.52 * S, 0.92 * S, 0.18 * S, 0.04 * S, 1, smoothVal),
        matGlass,
        false
    );
    cabWindow.position.set(1.65 * S, L.jibY + 0.06 * S, L.craneZ + 2.36 * S);
    animGroup.add(cabWindow);

    // Hammerhead Jib Boom Spine & Truss Chords
    const jibLen = L.jibFrontZ - L.jibRearZ;
    const jibMidZ = (L.jibFrontZ + L.jibRearZ) * 0.5;
    const jibSpine = markNamedPart(makeMesh(
        'crane_jib_main_boom',
        bakeConvexEdgeHighlight(makeRoundedBox(1.55 * S, 1.18 * S, jibLen, 0.10 * S, 2, smoothVal)),
        matSteel
    ));
    jibSpine.position.set(0, L.jibY, jibMidZ);
    animGroup.add(jibSpine);

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        animGroup.add(makeStrutBetween(
            `crane_jib_chord_${side}`,
            [sx * 0.92 * S, L.jibY + 0.65 * S, L.jibRearZ + 0.4 * S],
            [sx * 0.62 * S, L.jibY + 0.55 * S, L.jibFrontZ - 0.3 * S],
            L.rBrace * 0.88, matHazard, { embed: 0.08 * S, radialSeg: 6 }
        ));
    }

    const jibCrossGeo = makeRoundedBox(1.92 * S, 0.22 * S, 0.28 * S, 0.04 * S, 1, smoothVal);
    for (let ji = 0; ji < 4; ji++) {
        const jz = L.jibRearZ + 2.4 * S + ji * 3.2 * S;
        const jCross = makeMesh(`crane_jib_crossbar_${ji + 1}`, jibCrossGeo, matTrim);
        jCross.position.set(0, L.jibY + 0.64 * S, jz);
        animGroup.add(jCross);
    }
    jibCrossGeo.dispose();

    // A-Frame Apex Mast, Tension Stay Cables & Aviation Spire Beacon
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        animGroup.add(markNamedPart(makeStrutBetween(
            `crane_apex_leg_${side}`,
            [sx * 1.15 * S, L.jibY + 1.45 * S, L.craneZ - 0.55 * S],
            [sx * 0.22 * S, L.apexY, L.craneZ - 0.25 * S],
            [L.rLeg * 0.72, L.rLeg * 0.48], matSteel, { embed: 0.12 * S, radialSeg: 8 }
        )));
        animGroup.add(makeStrutBetween(
            `crane_stay_cable_fwd_${side}`,
            [sx * 0.32 * S, L.apexY - 0.15 * S, L.craneZ - 0.25 * S],
            [sx * 0.65 * S, L.jibY + 0.50 * S, L.jibFrontZ - 0.75 * S],
            L.rCable, matTrim, { embed: 0.08 * S, radialSeg: 6 }
        ));
        animGroup.add(makeStrutBetween(
            `crane_stay_cable_aft_${side}`,
            [sx * 0.32 * S, L.apexY - 0.15 * S, L.craneZ - 0.25 * S],
            [sx * 0.85 * S, L.jibY + 0.55 * S, L.jibRearZ + 0.85 * S],
            L.rCable, matTrim, { embed: 0.08 * S, radialSeg: 6 }
        ));
    }

    const apexCap = markNamedPart(makeMesh(
        'crane_apex_sheave_cap',
        makeRoundedBox(1.15 * S, 0.78 * S, 1.15 * S, 0.10 * S, 2, smoothVal),
        matHazard
    ));
    apexCap.position.set(0, L.apexY + 0.15 * S, L.craneZ - 0.25 * S);
    animGroup.add(apexCap);

    animGroup.add(makeStrutBetween(
        'crane_spire_mast',
        [0, L.apexY + 0.45 * S, L.craneZ - 0.25 * S],
        [0, L.mastTopY - L.rBeacon * 0.6, L.craneZ - 0.25 * S],
        [0.14 * S, 0.07 * S], matTrim, { embed: 0.08 * S, radialSeg: 8 }
    ));

    const aviationBeacon = markNamedPart(makeMesh(
        'crane_aviation_beacon',
        new THREE.SphereGeometry(L.rBeacon, 10, 8),
        matBeacon,
        false
    ));
    aviationBeacon.position.set(0, L.mastTopY, L.craneZ - 0.25 * S);
    animGroup.add(aviationBeacon);

    // Suspended Hoist Trolley, Twin Cables & Heavy Marine Hook Block
    const trolleyZ = L.craneZ + 4.35 * S;
    const hookY = L.quayH + 4.8 * S;
    const trolley = markNamedPart(makeMesh(
        'crane_hoist_trolley',
        makeRoundedBox(1.88 * S, 0.65 * S, 1.65 * S, 0.08 * S, 1, smoothVal),
        matTrim
    ));
    trolley.position.set(0, L.jibY - 0.68 * S, trolleyZ);
    animGroup.add(trolley);

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        animGroup.add(makeStrutBetween(
            `crane_hoist_cable_${side}`,
            [sx * 0.36 * S, L.jibY - 0.92 * S, trolleyZ],
            [sx * 0.36 * S, hookY + 0.55 * S, trolleyZ],
            L.rCable * 0.78, matTrim, { embed: 0.08 * S, radialSeg: 6 }
        ));
    }

    const hookBlock = markNamedPart(makeMesh(
        'crane_hook_block',
        makeRoundedBox(1.12 * S, 1.05 * S, 0.68 * S, 0.10 * S, 2, smoothVal),
        matHazard
    ));
    hookBlock.position.set(0, hookY, trolleyZ);
    animGroup.add(hookBlock);

    const hookJaw = makeMesh(
        'crane_hook_claw',
        makeRoundedBox(0.32 * S, 0.82 * S, 0.42 * S, 0.08 * S, 1, smoothVal),
        matTrim
    );
    hookJaw.position.set(0, hookY - 0.80 * S, trolleyZ);
    animGroup.add(hookJaw);

    // 4. Asymmetric Dockmaster Control Tower (+X Rear Quay) or Open Pier Stanchion
    let controlTowerColliderNode = null;
    if (hasControlTower) {
        const towerX = quayCenterX + 0.18 * S;
        const towerZ = -L.dockD * 0.5 + 3.05 * S;
        const towerBaseH = 4.2 * S;
        const towerBase = markNamedPart(makeMesh(
            'dock_control_tower_base',
            bakeConvexEdgeHighlight(makeRoundedBox(3.45 * S, towerBaseH, 4.15 * S, 0.14 * S, 2, smoothVal)),
            matConcrete
        ));
        towerBase.position.set(towerX, L.quayH + towerBaseH * 0.5 + 0.12 * S, towerZ);
        animGroup.add(towerBase);
        controlTowerColliderNode = towerBase;

        const towerDoor = makeMesh(
            'dock_tower_entry_vestibule',
            makeRecessedPanel(1.35 * S, 2.05 * S, 0.42 * S, 0.18 * S, 0.26 * S, 0.04 * S),
            matTrim
        );
        towerDoor.position.set(towerX, L.quayH + 1.25 * S, towerZ + 2.08 * S);
        animGroup.add(towerDoor);

        const towerCabY = L.quayH + towerBaseH + 1.35 * S;
        const towerCab = markNamedPart(makeMesh(
            'dock_control_tower_deck',
            makeRoundedBox(3.85 * S, 2.45 * S, 4.55 * S, 0.14 * S, 2, smoothVal, 1.06),
            matSteel
        ));
        towerCab.position.set(towerX, towerCabY, towerZ);
        animGroup.add(towerCab);

        const winFront = makeMesh('dock_tower_glass_front', makeRoundedBox(3.15 * S, 1.12 * S, 0.18 * S, 0.04 * S, 1, smoothVal), matGlass, false);
        winFront.position.set(towerX, towerCabY + 0.15 * S, towerZ + 2.28 * S);
        const winSide = makeMesh('dock_tower_glass_basin', makeRoundedBox(0.18 * S, 1.12 * S, 3.65 * S, 0.04 * S, 1, smoothVal), matGlass, false);
        winSide.position.set(towerX - 1.92 * S, towerCabY + 0.15 * S, towerZ);
        const winBack = makeMesh('dock_tower_glass_rear', makeRoundedBox(2.85 * S, 0.95 * S, 0.18 * S, 0.04 * S, 1, smoothVal), matGlass, false);
        winBack.position.set(towerX, towerCabY + 0.15 * S, towerZ - 2.28 * S);
        animGroup.add(winFront, winSide, winBack);

        const towerRoof = makeMesh(
            'dock_control_tower_roof',
            makeRoundedBox(4.15 * S, 0.36 * S, 4.85 * S, 0.08 * S, 1, smoothVal),
            matApron
        );
        towerRoof.position.set(towerX, towerCabY + 1.35 * S, towerZ);
        animGroup.add(towerRoof);

        const radarPed = makeMesh(
            'dock_tower_radar_pedestal',
            makeRoundedBox(0.75 * S, 0.95 * S, 0.75 * S, 0.08 * S, 1, smoothVal),
            matTrim
        );
        radarPed.position.set(towerX - 0.55 * S, towerCabY + 1.95 * S, towerZ + 0.45 * S);
        animGroup.add(radarPed);

        const radarBar = markNamedPart(makeMesh(
            'dock_tower_radar_scanner',
            makeRoundedBox(2.25 * S, 0.32 * S, 0.42 * S, 0.06 * S, 1, smoothVal),
            matHazard
        ));
        radarBar.position.set(towerX - 0.55 * S, towerCabY + 2.55 * S, towerZ + 0.45 * S);
        radarBar.rotation.y = 0.42;
        animGroup.add(radarBar);

        animGroup.add(makeStrutBetween(
            'dock_tower_comms_mast',
            [towerX + 0.95 * S, towerCabY + 1.48 * S, towerZ - 0.85 * S],
            [towerX + 0.95 * S, towerCabY + 4.35 * S, towerZ - 0.85 * S],
            [0.10 * S, 0.05 * S], matTrim, { embed: 0.08 * S, radialSeg: 6 }
        ));
    } else {
        const openLocker = markNamedPart(makeMesh(
            'dock_pier_winch_locker',
            makeRoundedBox(2.65 * S, 1.55 * S, 3.10 * S, 0.12 * S, 2, smoothVal),
            matSteel
        ));
        openLocker.position.set(quayCenterX + 0.25 * S, L.quayH + 0.92 * S, -L.dockD * 0.5 + 3.0 * S);
        animGroup.add(openLocker);
    }

    // 5. Starboard Pump-House Manifold, Supply Crates, Bollards & Back-3/4 Details
    const pumpHouse = markNamedPart(makeMesh(
        'dock_pumphouse_shed',
        makeRoundedBox(2.55 * S, 2.15 * S, 3.35 * S, 0.12 * S, 2, smoothVal),
        matSteel
    ));
    pumpHouse.position.set(-quayCenterX - 0.15 * S, L.quayH + 1.22 * S, -L.dockD * 0.5 + 3.15 * S);
    animGroup.add(pumpHouse);

    for (let pi = 0; pi < 2; pi++) {
        animGroup.add(makeStrutBetween(
            `dock_pumphouse_pipe_${pi + 1}`,
            [-quayCenterX - 0.15 * S, L.quayH + 2.18 * S, -L.dockD * 0.5 + 2.45 * S + pi * 1.15 * S],
            [-quayCenterX - 0.15 * S, L.quayH + 3.45 * S, -L.dockD * 0.5 + 2.45 * S + pi * 1.15 * S],
            0.18 * S, matHazard, { embed: 0.08 * S, radialSeg: 8 }
        ));
    }

    const crateGeo = makeRoundedBox(1.25 * S, 0.95 * S, 1.85 * S, 0.07 * S, 1, smoothVal);
    for (let ci = 0; ci < 2; ci++) {
        const crate = makeMesh(`dock_supply_crate_${ci + 1}`, crateGeo, ci === 0 ? matWood : matHazard);
        crate.position.set(-quayCenterX - 0.20 * S, L.quayH + 0.64 * S + ci * 0.93 * S, 4.2 * S);
        crate.rotation.y = ci === 0 ? 0.04 : -0.06;
        animGroup.add(crate);
    }
    crateGeo.dispose();

    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.35, 0], [L.rBollard * 1.35, 0.14 * S],
        [L.rBollard * 0.85, 0.18 * S], [L.rBollard * 0.78, 0.58 * S],
        [L.rBollard * 1.12, 0.66 * S], [L.rBollard * 1.12, 0.78 * S], [0, 0.78 * S]
    ], 10);
    for (const [qi, quayMesh] of quayMeshes.entries()) {
        for (const [bi, zRatio] of [[-0.78], [0.18], [0.76]].entries()) {
            const bol = makeMesh(`dock_mooring_bollard_${qi === 0 ? 'l' : 'r'}_${bi + 1}`, bollardGeo, matTrim);
            placeOnPlinth(bol, quayMesh, { xRatio: qi === 0 ? -0.68 : 0.68, zRatio: zRatio[0], margin: 0.25 * S, embed: 0.03 * S });
            bol.position.y += 0.20 * S;
            animGroup.add(bol);
        }
    }
    bollardGeo.dispose();

    // 6. Optional Dockside Floodlight Stanchions
    if (hasFloodlights) {
        const headGeo = makeRoundedBox(0.95 * S, 0.52 * S, 0.48 * S, 0.06 * S, 1, smoothVal);
        const lensGeo = makeRoundedBox(0.78 * S, 0.34 * S, 0.14 * S, 0.03 * S, 1, smoothVal);
        const floodSpecs = [
            ['fl_lf', quayCenterX + 1.35 * S, L.dockD * 0.5 - 1.65 * S, -0.55],
            ['fl_rf', -quayCenterX - 1.35 * S, L.dockD * 0.5 - 1.65 * S, 0.55],
            ['fl_lb', quayCenterX + 1.35 * S, -L.dockD * 0.5 + 7.2 * S, -0.45],
            ['fl_rb', -quayCenterX - 1.35 * S, -L.dockD * 0.5 + 7.2 * S, 0.45]
        ];
        for (const [fName, fx, fz, fYaw] of floodSpecs) {
            const postTopY = L.quayH + 6.4 * S;
            animGroup.add(makeStrutBetween(`dock_${fName}_pole`, [fx, L.quayH + 0.12 * S, fz], [fx, postTopY, fz], [0.16 * S, 0.10 * S], matTrim, { embed: 0.08 * S, radialSeg: 8 }));
            const head = makeMesh(`dock_${fName}_housing`, headGeo, matTrim);
            head.position.set(fx, postTopY + 0.18 * S, fz);
            head.rotation.y = fYaw;
            animGroup.add(head);
            const lens = makeMesh(`dock_${fName}_lens`, lensGeo, matBeacon, false);
            lens.position.set(fx + Math.sin(fYaw) * 0.22 * S, postTopY + 0.16 * S, fz + Math.cos(fYaw) * 0.22 * S);
            lens.rotation.y = fYaw;
            animGroup.add(lens);
        }
        headGeo.dispose();
        lensGeo.dispose();
    }

    // 7. 512px Naval Berth & Crane Load Signage Decals
    const matBerthSign = makeCanvasDecal('mat_dock_berth_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2530';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let sx = -40; sx < w + 40; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + 22, 0);
            ctx2d.lineTo(sx + 6, 26);
            ctx2d.lineTo(sx - 16, 26);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 32, w - 20, h - 42);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DRY DOCK 04', w * 0.5, h * 0.52, w - 56);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('NAVAL SHIPYARD · BERTH A', w * 0.5, h * 0.80, w - 56);
    }, { width: 512, height: 192, dayEmissive: pal.hazard, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });

    mountSurfaceDecal('dock_berth_sign_plaque', caissonGate, matBerthSign, [3.8 * S, 1.25 * S], {
        face: '+z', offsetUV: [0, 0.12 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    const matCraneSign = makeCanvasDecal('mat_crane_load_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242B35';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E0AE38';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#E0AE38';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GANTRY 04 · 120T', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 160, dayEmissive: '#E0AE38', dayEmissiveIntensity: 0.10, nightEmissive: glowHex, nightEmissiveIntensity: 0.75 });

    mountSurfaceDecal('crane_girder_sign_plaque', portalGirder, matCraneSign, [4.6 * S, 1.05 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.quayH + 0.12 * S, L.dockD * 0.5 + 0.55 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.mastTopY + 0.42 * S, L.craneZ - 0.25 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.basinFloorY + L.keelBlockH + 0.04 * S, 0.65 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [quayCenterX, L.quayH - 0.85 * S, L.dockD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['pipe_port', 'vfx_status'] });

    addAutoCollider(quayMeshes[0], { name: 'col_dock_quay_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(quayMeshes[1], { name: 'col_dock_quay_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headwall, basinFloor, caissonGate], { name: 'col_dock_basin', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([portalGirder, jibSpine, machineHouse], { name: 'col_crane_upper', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (controlTowerColliderNode) {
        addAutoCollider(controlTowerColliderNode, { name: 'col_control_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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