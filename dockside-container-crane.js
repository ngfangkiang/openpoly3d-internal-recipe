// Asset: dockside_container_crane | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama + prismatic trolley/spreader
export const meta = {
    id: 'dockside_container_crane',
    name: 'Dockside Container Crane',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 9.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'port_gantry', 'cargo_hoist', 'night_beacon'],
    sceneTags: ['crane', 'dockside', 'container', 'gantry', 'port', 'harbor', 'airport_port', 'landmark'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'port_vermilion', options: ['port_vermilion', 'maritime_blue', 'industrial_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasCargoContainer: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vermilion STS Gantry',
            values: { colorway: 'port_vermilion', accentColor: '', boomReach: 1.0, hasCargoContainer: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Feeder Crane',
            values: { colorway: 'industrial_ochre', accentColor: '', boomReach: 0.85, hasCargoContainer: false, hasFloodlights: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Super Post-Panamax',
            values: { colorway: 'maritime_blue', accentColor: '', boomReach: 1.15, hasCargoContainer: true, hasFloodlights: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Shift Port Crane',
            values: { colorway: 'port_vermilion', accentColor: '#FF9E2C', boomReach: 1.05, hasCargoContainer: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unloaded Blue Gantry',
            values: { colorway: 'maritime_blue', accentColor: '#00E5FF', boomReach: 0.95, hasCargoContainer: false, hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['shipping_container_stack', 'harbor_control_tower', 'straddle_carrier_truck', 'quay_bollard_fender_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['port_vermilion', 'maritime_blue', 'industrial_ochre'], 'port_vermilion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomReach = clamp(options.boomReach, 0.85, 1.15, 1.0);
    const hasCargoContainer = options.hasCargoContainer !== undefined ? Boolean(options.hasCargoContainer) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, boomReach, hasCargoContainer, hasFloodlights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        port_vermilion: { primary: '#C93B3B', house: '#E6E2D8', dark: '#363E48', steel: '#B8C4D0', hazard: '#E8A828', cargo: '#2B6CB0', glow: '#FF9E2C', beacon: '#FF3B30' },
        maritime_blue: { primary: '#2B5EA7', house: '#E4EAF0', dark: '#2F3742', steel: '#C2CDD8', hazard: '#F0B429', cargo: '#C84B31', glow: '#00E5FF', beacon: '#FF3B30' },
        industrial_ochre: { primary: '#D48A28', house: '#DCD8CE', dark: '#3A404A', steel: '#B4C0CC', hazard: '#2B3038', cargo: '#2F7D57', glow: '#FFBE42', beacon: '#FF3B30' }
    };
    const pal = PALETTES[colorway] || PALETTES.port_vermilion;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        railH: 0.22 * S,
        halfSpanX: 5.4 * S,
        halfSpanZ: 5.0 * S,
        bogieH: 1.45 * S,
        sillY: 1.55 * S,
        portalBeamY: 12.2 * S,
        boomY: 18.0 * S,
        apexY: 28.2 * S,
        girderHalfX: 1.85 * S,
        topLegHalfX: 3.1 * S,
        boomFwdZ: 15.6 * S * boomReach,
        boomBackZ: -9.4 * S,
        houseW: 6.4 * S,
        houseH: 3.1 * S,
        houseD: 6.8 * S,
        houseZ: -2.4 * S,
        trolleyZ: 6.6 * S * boomReach,
        spreaderDropY: 6.4 * S,
        cargoW: 2.44 * S,
        cargoH: 2.59 * S,
        cargoD: 6.1 * S,
        rWheel: 0.36 * S,
        rCable: 0.11 * S,
        rHoistRope: 0.048 * S,
        rBeacon: 0.26 * S,
        rReel: 0.72 * S,
        hasCargoContainer: hasCargoContainer ? 1 : 0,
        hasFloodlights: hasFloodlights ? 1 : 0
    });

    const matPrimary = makeMat('mat_crane_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.46, microKind: 'panel_lines'
    });
    const matHouse = makeMat('mat_crane_house', 'secondary_trim', {
        color: pal.house, roughness: 0.52, metalness: 0.12, microKind: 'panel_lines'
    });
    const matDark = makeMat('mat_crane_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82
    });
    const matSteel = makeMat('mat_crane_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHazard = makeMat('mat_crane_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.46, metalness: 0.14
    });
    const matCargo = makeMat('mat_crane_cargo', 'primary_surface', {
        color: pal.cargo, roughness: 0.54, metalness: 0.18, microKind: 'panel_lines'
    });
    const matBase = makeMat('mat_crane_base', 'stone_mineral', {
        color: '#464C54', roughness: 0.88, metalness: 0.03
    });
    const matGlass = makeMat('mat_crane_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.50, depthWrite: false
    });
    const matFlood = makeMat('mat_crane_flood', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_crane_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.12, metalness: 0.08,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.85 : 0.40,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.40,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.port_vermilion;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crane_primary) matByName.mat_crane_primary.color.set(p.primary);
        if (matByName.mat_crane_house) matByName.mat_crane_house.color.set(p.house);
        if (matByName.mat_crane_dark) matByName.mat_crane_dark.color.set(p.dark);
        if (matByName.mat_crane_steel) matByName.mat_crane_steel.color.set(p.steel);
        if (matByName.mat_crane_hazard) matByName.mat_crane_hazard.color.set(p.hazard);
        if (matByName.mat_crane_cargo) matByName.mat_crane_cargo.color.set(p.cargo);
        if (matByName.mat_crane_flood) {
            matByName.mat_crane_flood.color.set(g);
            setDayEmissive(matByName.mat_crane_flood, g, 0.28);
            setNightEmissive(matByName.mat_crane_flood, g, 1.65);
        }
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_crane_beacon, p.beacon, 0.40);
            setNightEmissive(matByName.mat_crane_beacon, p.beacon, 1.85);
        }
    });

    // ---- 1. Quay Rail Tracks, Bogie Carriages & Sill Beams ----
    const railTrackGeo = makeRoundedBox((L.halfSpanX * 2 + 4.4 * S), L.railH, 0.34 * S, 0.03 * S, 1, 2.5);
    const railBedGeo = makeRoundedBox((L.halfSpanX * 2 + 4.8 * S), 0.14 * S, 1.15 * S, 0.03 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const sideTag = sz > 0 ? 'sea' : 'land';
        const bed = makeMesh(`crane_rail_bed_${sideTag}`, railBedGeo, matBase);
        bed.position.set(0, 0.07 * S, sz * L.halfSpanZ);
        animGroup.add(bed);

        const rail = markNamedPart(makeMesh(`crane_quay_rail_${sideTag}`, railTrackGeo, matSteel));
        rail.position.set(0, 0.14 * S + L.railH * 0.5 - 0.02 * S, sz * L.halfSpanZ);
        animGroup.add(rail);
    }
    railTrackGeo.dispose();
    railBedGeo.dispose();

    const wheelGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rWheel * 1.12, -0.14 * S], [L.rWheel * 1.12, -0.09 * S],
        [L.rWheel, -0.09 * S], [L.rWheel, 0.09 * S], [L.rWheel * 1.12, 0.09 * S],
        [L.rWheel * 1.12, 0.14 * S], [0, 0.14 * S]
    ], 12);
    wheelGeo.rotateX(Math.PI * 0.5);

    const bogieHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(3.4 * S, 0.92 * S, 1.02 * S, 0.08 * S, 2, 2.5));
    const bumperGeo = makeRoundedBox(0.32 * S, 0.42 * S, 0.56 * S, 0.05 * S, 1, 2.5);
    const sillBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfSpanX * 2 + 1.4 * S, 1.05 * S, 0.92 * S, 0.08 * S, 2, 2.5));

    for (const sz of [-1, 1]) {
        const sideTag = sz > 0 ? 'sea' : 'land';
        const zPos = sz * L.halfSpanZ;
        const sill = markNamedPart(makeMesh(`crane_sill_beam_${sideTag}`, sillBeamGeo, matPrimary));
        sill.position.set(0, L.sillY + 0.52 * S, zPos);
        animGroup.add(sill);

        for (const sx of [-1, 1]) {
            const xTag = sx > 0 ? 'l' : 'r';
            const bx = sx * L.halfSpanX;
            const bogie = markNamedPart(makeMesh(`crane_bogie_${sideTag}_${xTag}`, bogieHousingGeo, matDark));
            bogie.position.set(bx, L.railH + L.rWheel * 1.55 + 0.22 * S, zPos);
            animGroup.add(bogie);

            for (let wi = 0; wi < 4; wi++) {
                const wx = bx + (-1.20 + wi * 0.80) * S;
                const wheel = makeMesh(`crane_bogie_wheel_${sideTag}_${xTag}_${wi + 1}`, wheelGeo, matSteel);
                wheel.position.set(wx, L.railH + L.rWheel - 0.02 * S, zPos);
                animGroup.add(wheel);
            }

            const bumper = makeMesh(`crane_bogie_bumper_${sideTag}_${xTag}`, bumperGeo, matHazard);
            bumper.position.set(bx + sx * 1.82 * S, L.railH + 0.55 * S, zPos);
            animGroup.add(bumper);
        }
    }
    wheelGeo.dispose();
    bogieHousingGeo.dispose();
    bumperGeo.dispose();
    sillBeamGeo.dispose();

    // ---- 2. Portal Legs, A-Frame Tower & Cross-Bracing ----
    const legCollarGeo = makeRoundedBox(1.38 * S, 0.42 * S, 1.38 * S, 0.06 * S, 1, 2.5);
    const legTopY = L.boomY + 0.35 * S;
    for (const sx of [-1, 1]) {
        const xTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'sea' : 'land';
            const pBot = [sx * L.halfSpanX, L.sillY + 0.72 * S, sz * L.halfSpanZ];
            const pMid = [sx * L.topLegHalfX, legTopY, sz * (L.halfSpanZ * 0.78)];
            const leg = markNamedPart(makeStrutBetween(`crane_portal_leg_${xTag}_${zTag}`, pBot, pMid, [0.56 * S, 0.46 * S], matPrimary, { embed: 0.24 * S, radialSeg: 8, parent: animGroup }));
            void leg;

            const collar = makeMesh(`crane_leg_collar_${xTag}_${zTag}`, legCollarGeo, matDark);
            collar.position.set(sx * L.halfSpanX, L.sillY + 1.05 * S, sz * L.halfSpanZ);
            animGroup.add(collar);

            const pApex = [sx * (L.girderHalfX + 0.38 * S), L.apexY, -0.35 * S];
            makeStrutBetween(`crane_aframe_leg_${xTag}_${zTag}`, pMid, pApex, [0.40 * S, 0.32 * S], matPrimary, { embed: 0.26 * S, radialSeg: 8, parent: animGroup });
        }

        // Side tie-beam + stepped X-braces between sea & land legs (offset X by 0.10*S to prevent coplanar Z-fighting)
        const sideX = sx * (L.halfSpanX * 0.35 + L.topLegHalfX * 0.65);
        const sideZ = L.halfSpanZ * 0.85;
        makeStrutBetween(`crane_side_tie_${xTag}`, [sideX, L.portalBeamY, -sideZ], [sideX, L.portalBeamY, sideZ], 0.34 * S, matPrimary, { embed: 0.28 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`crane_side_brace_a_${xTag}`, [sideX + sx * 0.06 * S, L.portalBeamY + 0.2 * S, -sideZ * 0.94], [sx * L.topLegHalfX + sx * 0.06 * S, L.boomY - 0.3 * S, L.halfSpanZ * 0.76], 0.16 * S, matDark, { embed: 0.18 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`crane_side_brace_b_${xTag}`, [sideX - sx * 0.06 * S, L.portalBeamY + 0.2 * S, sideZ * 0.94], [sx * L.topLegHalfX - sx * 0.06 * S, L.boomY - 0.3 * S, -L.halfSpanZ * 0.76], 0.16 * S, matDark, { embed: 0.18 * S, radialSeg: 6, parent: animGroup });
    }
    legCollarGeo.dispose();

    // Portal cross-beams (front sea & rear land) + apex crossbeam
    const portalBeamW = (L.halfSpanX * 0.35 + L.topLegHalfX * 0.65) * 2 + 0.8 * S;
    const portalBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(portalBeamW, 1.15 * S, 0.88 * S, 0.08 * S, 2, 2.5));
    const portalBeamSea = markNamedPart(makeMesh('crane_portal_beam_sea', portalBeamGeo, matPrimary));
    portalBeamSea.position.set(0, L.portalBeamY, L.halfSpanZ * 0.85);
    const portalBeamLand = markNamedPart(makeMesh('crane_portal_beam_land', portalBeamGeo, matPrimary));
    portalBeamLand.position.set(0, L.portalBeamY, -L.halfSpanZ * 0.85);
    animGroup.add(portalBeamSea, portalBeamLand);
    portalBeamGeo.dispose();

    const apexBeam = markNamedPart(makeMesh('crane_apex_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(L.girderHalfX * 2 + 1.8 * S, 1.10 * S, 1.35 * S, 0.09 * S, 2, 2.5)), matPrimary));
    apexBeam.position.set(0, L.apexY, -0.35 * S);
    animGroup.add(apexBeam);

    // Apex sheave housings & aviation obstruction beacons
    const sheaveGeo = makeRoundedBox(0.55 * S, 0.72 * S, 0.95 * S, 0.06 * S, 1, 2.5);
    const beaconBaseGeo = makeLatheProfile([[0.22 * S, 0], [0.22 * S, 0.18 * S], [0.16 * S, 0.34 * S], [0, 0.34 * S]], 10);
    const beaconBulbGeo = new THREE.SphereGeometry(L.rBeacon, 10, 8);
    for (const sx of [-1, 1]) {
        const xTag = sx > 0 ? 'l' : 'r';
        const sheave = makeMesh(`crane_apex_sheave_${xTag}`, sheaveGeo, matDark);
        sheave.position.set(sx * L.girderHalfX, L.apexY + 0.68 * S, -0.35 * S);
        animGroup.add(sheave);

        const bBase = makeMesh(`crane_aviation_base_${xTag}`, beaconBaseGeo, matDark);
        bBase.position.set(sx * (L.girderHalfX + 0.62 * S), L.apexY + 0.52 * S, -0.35 * S);
        const bBulb = makeMesh(`crane_aviation_beacon_${xTag}`, beaconBulbGeo, matBeacon, false);
        bBulb.position.set(sx * (L.girderHalfX + 0.62 * S), L.apexY + 0.96 * S, -0.35 * S);
        animGroup.add(bBase, bBulb);
    }
    sheaveGeo.dispose();
    beaconBaseGeo.dispose();
    beaconBulbGeo.dispose();

    // ---- 3. Twin-Girder Horizontal Boom & Tension Stays ----
    const boomLen = L.boomFwdZ - L.boomBackZ;
    const boomMidZ = (L.boomFwdZ + L.boomBackZ) * 0.5;
    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 1.32 * S, boomLen, 0.08 * S, 2, 2.5));
    const catwalkGeo = makeRoundedBox(0.68 * S, 0.14 * S, boomLen - 0.6 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const xTag = sx > 0 ? 'l' : 'r';
        const girder = markNamedPart(makeMesh(`crane_boom_girder_${xTag}`, girderGeo, matPrimary));
        girder.position.set(sx * L.girderHalfX, L.boomY, boomMidZ);
        animGroup.add(girder);

        const walk = makeMesh(`crane_boom_catwalk_${xTag}`, catwalkGeo, matDark);
        walk.position.set(sx * (L.girderHalfX + 0.68 * S), L.boomY + 0.58 * S, boomMidZ);
        animGroup.add(walk);
    }
    girderGeo.dispose();
    catwalkGeo.dispose();

    // Boom transverse cross-ties + tip bumper
    const tieGeo = makeRoundedBox(L.girderHalfX * 2 + 0.45 * S, 0.42 * S, 0.48 * S, 0.05 * S, 1, 2.5);
    const tieCount = 6;
    for (let ti = 0; ti < tieCount; ti++) {
        const tz = L.boomBackZ + 0.8 * S + (ti / (tieCount - 1)) * (boomLen - 1.6 * S);
        const tie = makeMesh(`crane_boom_tie_${ti + 1}`, tieGeo, matDark);
        tie.position.set(0, L.boomY + 0.54 * S, tz);
        animGroup.add(tie);
    }
    tieGeo.dispose();

    const tipBumper = markNamedPart(makeMesh('crane_boom_tip_bumper', makeRoundedBox(L.girderHalfX * 2 + 1.05 * S, 1.08 * S, 0.68 * S, 0.08 * S, 1, 2.5), matHazard));
    tipBumper.position.set(0, L.boomY, L.boomFwdZ + 0.22 * S);
    animGroup.add(tipBumper);

    const tipBeacon = makeMesh('crane_boom_tip_beacon', new THREE.SphereGeometry(L.rBeacon * 0.85, 8, 6), matBeacon, false);
    tipBeacon.position.set(0, L.boomY + 0.72 * S, L.boomFwdZ + 0.22 * S);
    animGroup.add(tipBeacon);

    // Forestay & Backstay Steel Tension Cables
    for (const sx of [-1, 1]) {
        const xTag = sx > 0 ? 'l' : 'r';
        const gx = sx * L.girderHalfX;
        const apexPt = [gx, L.apexY + 0.35 * S, -0.35 * S];
        makeStrutBetween(`crane_forestay_outer_${xTag}`, apexPt, [gx, L.boomY + 0.52 * S, L.boomFwdZ - 1.2 * S], L.rCable, matSteel, { embed: 0.16 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`crane_forestay_inner_${xTag}`, apexPt, [gx, L.boomY + 0.52 * S, L.boomFwdZ * 0.52], L.rCable * 0.92, matSteel, { embed: 0.16 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`crane_backstay_${xTag}`, apexPt, [gx, L.boomY + 0.52 * S, L.boomBackZ + 0.9 * S], L.rCable, matSteel, { embed: 0.16 * S, radialSeg: 6, parent: animGroup });
    }

    // ---- 4. Elevated Machinery House (Engine Room) & Rear Detail ----
    const houseY = L.boomY + 0.65 * S + L.houseH * 0.5;
    const machHouse = markNamedPart(makeMesh('crane_machinery_house', bakeConvexEdgeHighlight(makeRoundedBox(L.houseW, L.houseH, L.houseD, 0.14 * S, 2, 2.5)), matHouse));
    machHouse.position.set(0, houseY, L.houseZ);
    animGroup.add(machHouse);

    const houseTrim = makeMesh('crane_machinery_roof_cap', makeRoundedBox(L.houseW + 0.24 * S, 0.28 * S, L.houseD + 0.24 * S, 0.06 * S, 1, 2.5), matPrimary);
    houseTrim.position.set(0, L.boomY + 0.65 * S + L.houseH + 0.08 * S, L.houseZ);
    animGroup.add(houseTrim);

    // Recessed rear access door & side ventilation louvers (zero blind-sealed doors)
    const rearDoor = makeMesh('crane_machinery_rear_door', makeRecessedPanel(1.35 * S, 2.05 * S, 0.32 * S, 0.16 * S, 0.22 * S, 0.03 * S, { upAxis: '-z' }), matDark);
    rearDoor.position.set(1.65 * S, houseY - 0.32 * S, L.houseZ - L.houseD * 0.5 - 0.02 * S);
    animGroup.add(rearDoor);

    const louverGeo = makeRecessedPanel(0.28 * S, 1.45 * S, 2.2 * S, 0.16 * S, 0.18 * S, 0.03 * S, { upAxis: '+x' });
    const louverL = makeMesh('crane_machinery_louver_l', louverGeo, matDark);
    louverL.position.set(L.houseW * 0.5 + 0.02 * S, houseY + 0.10 * S, L.houseZ - 1.5 * S);
    animGroup.add(louverL);
    louverGeo.dispose();

    const louverRGeo = makeRecessedPanel(0.28 * S, 1.45 * S, 2.2 * S, 0.16 * S, 0.18 * S, 0.03 * S, { upAxis: '-x' });
    const louverR = makeMesh('crane_machinery_louver_r', louverRGeo, matDark);
    louverR.position.set(-L.houseW * 0.5 - 0.02 * S, houseY + 0.10 * S, L.houseZ - 1.5 * S);
    animGroup.add(louverR);
    louverRGeo.dispose();

    // Rooftop HVAC & exhaust stack (top-down + back-3/4 focal polish)
    const hvac = makeMesh('crane_machinery_hvac', makeRoundedBox(2.1 * S, 0.78 * S, 1.75 * S, 0.08 * S, 1, 2.5), matDark);
    hvac.position.set(-1.35 * S, L.boomY + 0.65 * S + L.houseH + 0.52 * S, L.houseZ - 1.1 * S);
    const exhaust = makeMesh('crane_machinery_exhaust', makeLatheProfile([[0, 0], [0.24 * S, 0], [0.24 * S, 1.25 * S], [0.28 * S, 1.38 * S], [0, 1.38 * S]], 10), matSteel);
    exhaust.position.set(1.75 * S, L.boomY + 0.65 * S + L.houseH + 0.14 * S, L.houseZ - 1.8 * S);
    animGroup.add(hvac, exhaust);

    // ---- 5. Asymmetric Hero Details: Side Access Stairway (-X) & Cable Reel (+X) ----
    const stairX = -L.halfSpanX - 0.58 * S;
    const stairZ = -L.halfSpanZ;
    makeStrutBetween('crane_stair_rail_a', [stairX, L.sillY + 0.6 * S, stairZ - 0.36 * S], [-L.topLegHalfX - 0.58 * S, L.boomY + 0.4 * S, -L.halfSpanZ * 0.78 - 0.36 * S], 0.08 * S, matHazard, { embed: 0.12 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween('crane_stair_rail_b', [stairX, L.sillY + 0.6 * S, stairZ + 0.36 * S], [-L.topLegHalfX - 0.58 * S, L.boomY + 0.4 * S, -L.halfSpanZ * 0.78 + 0.36 * S], 0.08 * S, matHazard, { embed: 0.12 * S, radialSeg: 6, parent: animGroup });

    const landingGeo = makeRoundedBox(1.15 * S, 0.18 * S, 1.25 * S, 0.03 * S, 1, 2.5);
    for (let li = 1; li <= 2; li++) {
        const t = li / 3;
        const lx = stairX + t * ((-L.topLegHalfX - 0.58 * S) - stairX);
        const ly = L.sillY + 0.8 * S + t * (L.boomY - L.sillY - 0.6 * S);
        const lz = stairZ + t * (-L.halfSpanZ * 0.78 - stairZ);
        const land = makeMesh(`crane_stair_landing_${li}`, landingGeo, matDark);
        land.position.set(lx, ly, lz);
        animGroup.add(land);
    }
    landingGeo.dispose();

    // Cable Reel Drum & Transformer Cabinet on +X landside sill
    const reelGeo = makeLatheProfile([
        [0, -0.32 * S], [L.rReel, -0.32 * S], [L.rReel, -0.22 * S],
        [L.rReel * 0.74, -0.22 * S], [L.rReel * 0.74, 0.22 * S],
        [L.rReel, 0.22 * S], [L.rReel, 0.32 * S], [0, 0.32 * S]
    ], 14);
    reelGeo.rotateX(Math.PI * 0.5);
    const cableReel = markNamedPart(makeMesh('crane_cable_reel_drum', reelGeo, matHazard));
    cableReel.position.set(L.halfSpanX - 1.9 * S, L.sillY + 1.48 * S, -L.halfSpanZ);
    const reelStand = makeMesh('crane_cable_reel_stand', makeRoundedBox(0.95 * S, 0.85 * S, 0.92 * S, 0.06 * S, 1, 2.5), matDark);
    reelStand.position.set(L.halfSpanX - 1.9 * S, L.sillY + 1.02 * S, -L.halfSpanZ);
    const powerCab = makeMesh('crane_transformer_cabinet', makeRoundedBox(1.55 * S, 1.45 * S, 1.05 * S, 0.07 * S, 1, 2.5), matHouse);
    powerCab.position.set(L.halfSpanX - 3.6 * S, L.sillY + 1.65 * S, -L.halfSpanZ);
    animGroup.add(cableReel, reelStand, powerCab);
    reelGeo.dispose();

    // ---- 6. Articulated Trolley, Operator Glass Cab, Hoist & Spreader ----
    const trolleyPivot = markNamedPart(mountPivotAtLocal('trolley_pivot', animGroup, [0, L.boomY - 0.56 * S, L.trolleyZ], {
        role: 'trolley_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-7.0 * S, 6.0 * S] }, defaultOpenRatio: 0
    }));

    const trolleyFrame = markNamedPart(makeMesh('crane_trolley_carriage', bakeConvexEdgeHighlight(makeRoundedBox(L.girderHalfX * 2 + 0.55 * S, 0.76 * S, 3.1 * S, 0.08 * S, 2, 2.5)), matDark));
    trolleyFrame.position.set(0, 0, 0);
    trolleyPivot.add(trolleyFrame);

    // Operator Glass Cab suspended below trolley carriage
    const cabBody = markNamedPart(makeMesh('crane_operator_cab', bakeConvexEdgeHighlight(makeRoundedBox(2.05 * S, 2.15 * S, 2.55 * S, 0.14 * S, 2, 2.5)), matHouse));
    cabBody.position.set(0, -1.35 * S, 0.45 * S);
    trolleyPivot.add(cabBody);

    const cabGlassFront = makeMesh('crane_cab_glass_front', makeRoundedBox(1.78 * S, 1.38 * S, 0.14 * S, 0.04 * S, 1, 2.5), matGlass, false);
    cabGlassFront.position.set(0, -1.42 * S, 1.72 * S);
    const cabGlassBot = makeMesh('crane_cab_glass_bottom', makeRoundedBox(1.56 * S, 0.12 * S, 1.35 * S, 0.03 * S, 1, 2.5), matGlass, false);
    cabGlassBot.position.set(0, -2.42 * S, 0.85 * S);
    const cabConsole = makeMesh('crane_cab_console_glow', makeRoundedBox(1.25 * S, 0.24 * S, 0.36 * S, 0.04 * S, 1, 2.5), matFlood, false);
    cabConsole.position.set(0, -1.85 * S, 1.38 * S);
    trolleyPivot.add(cabGlassFront, cabGlassBot, cabConsole);

    // Spreader Pivot (prismatic vertical hoist)
    const spreaderPivot = markNamedPart(mountPivotAtLocal('spreader_pivot', trolleyPivot, [0, -L.spreaderDropY, 0], {
        role: 'spreader_hoist', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-7.5 * S, 2.8 * S] }, defaultOpenRatio: 0
    }));

    // 4 Hoist Wire-Ropes connecting trolley down to spreader headblock
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `crane_hoist_rope_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * 1.15 * S, -0.25 * S, sz * 1.15 * S],
                [sx * 1.05 * S, -L.spreaderDropY + 0.42 * S, sz * 1.05 * S],
                L.rHoistRope, matSteel, { embed: 0.14 * S, radialSeg: 6, parent: trolleyPivot }
            );
        }
    }

    const spreaderHead = markNamedPart(makeMesh('crane_spreader_headblock', bakeConvexEdgeHighlight(makeRoundedBox(2.55 * S, 0.68 * S, 2.65 * S, 0.08 * S, 2, 2.5)), matHazard));
    spreaderHead.position.set(0, 0.32 * S, 0);
    const spreaderBeam = markNamedPart(makeMesh('crane_spreader_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.cargoW + 0.22 * S, 0.48 * S, L.cargoD + 0.24 * S, 0.07 * S, 2, 2.5)), matHazard));
    spreaderBeam.position.set(0, -0.18 * S, 0);
    spreaderPivot.add(spreaderHead, spreaderBeam);

    const flipperGeo = makeRoundedBox(0.28 * S, 0.56 * S, 0.34 * S, 0.04 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const flip = makeMesh(`crane_twistlock_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, flipperGeo, matDark);
            flip.position.set(sx * (L.cargoW * 0.5 + 0.08 * S), -0.42 * S, sz * (L.cargoD * 0.5 + 0.08 * S));
            spreaderPivot.add(flip);
        }
    }
    flipperGeo.dispose();

    // ---- 7. Optional Suspended 40ft Shipping Container ----
    if (hasCargoContainer) {
        const cargoY = -0.40 * S - L.cargoH * 0.5;
        const containerBox = markNamedPart(makeMesh('crane_cargo_container', bakeConvexEdgeHighlight(makeRoundedBox(L.cargoW, L.cargoH, L.cargoD, 0.07 * S, 2, 2.5)), matCargo));
        containerBox.position.set(0, cargoY, 0);
        spreaderPivot.add(containerBox);

        const ribGeo = makeRoundedBox(0.08 * S, L.cargoH - 0.36 * S, 0.22 * S, 0.02 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (let ri = 0; ri < 7; ri++) {
                const rz = -L.cargoD * 0.40 + (ri / 6) * (L.cargoD * 0.80);
                const rib = makeMesh(`crane_cargo_rib_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, ribGeo, matCargo);
                rib.position.set(sx * (L.cargoW * 0.5 + 0.02 * S), cargoY, rz);
                spreaderPivot.add(rib);
            }
        }
        ribGeo.dispose();

        const matCargoLogo = makeCanvasDecal('mat_crane_cargo_logo', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.fillRect(28, h * 0.24, w - 56, h * 0.52);
            ctx2d.fillStyle = '#1E242C';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('OCEANIC 40', w * 0.5, h * 0.5, w - 80);
        }, { width: 512, height: 160, roughness: 0.50 });
        mountSurfaceDecal('crane_cargo_decal_l', containerBox, matCargoLogo, [3.2 * S, 0.96 * S], { face: '+x', surfaceOffset: 0.075 * S, parent: spreaderPivot });
        mountSurfaceDecal('crane_cargo_decal_r', containerBox, matCargoLogo, [3.2 * S, 0.96 * S], { face: '-x', surfaceOffset: 0.075 * S, parent: spreaderPivot });
    }

    // ---- 8. 512px Port Authority Signage & Hazard Decals ----
    const matPortSign = makeCanvasDecal('mat_crane_port_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 56, h - 34);
            ctx2d.lineTo(i * 56 + 28, h - 34);
            ctx2d.lineTo(i * 56 + 10, h);
            ctx2d.lineTo(i * 56 - 18, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PORT STS-04', w * 0.5, h * 0.42, w - 48);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.16, nightEmissive: glowHex, nightEmissiveIntensity: 0.72 });

    mountSurfaceDecal('crane_house_sign_l', machHouse, matPortSign, [3.4 * S, 1.25 * S], { face: '+x', offsetUV: [0.9 * S, 0.12 * S], surfaceOffset: 0.025 * S, parent: animGroup });
    mountSurfaceDecal('crane_house_sign_r', machHouse, matPortSign, [3.4 * S, 1.25 * S], { face: '-x', offsetUV: [-0.9 * S, 0.12 * S], surfaceOffset: 0.025 * S, parent: animGroup });
    mountSurfaceDecal('crane_portal_sign_sea', portalBeamSea, matPortSign, [3.6 * S, 0.92 * S], { face: '+z', surfaceOffset: 0.025 * S, parent: animGroup });

    // ---- 9. Optional Boom & Portal LED Floodlights ----
    if (hasFloodlights) {
        const podGeo = makeRoundedBox(0.72 * S, 0.28 * S, 0.56 * S, 0.05 * S, 1, 2.5);
        const lensGeo = makeRoundedBox(0.56 * S, 0.10 * S, 0.40 * S, 0.02 * S, 1, 2.5);
        for (const fz of [-3.2 * S, 4.2 * S, 11.4 * S * boomReach]) {
            for (const sx of [-1, 1]) {
                const pod = makeMesh(`crane_flood_pod_${sx > 0 ? 'l' : 'r'}_${Math.round(fz)}`, podGeo, matDark);
                pod.position.set(sx * L.girderHalfX, L.boomY - 0.74 * S, fz);
                const lens = makeMesh(`crane_flood_lens_${sx > 0 ? 'l' : 'r'}_${Math.round(fz)}`, lensGeo, matFlood, false);
                lens.position.set(sx * L.girderHalfX, L.boomY - 0.88 * S, fz);
                animGroup.add(pod, lens);
            }
        }
        podGeo.dispose();
        lensGeo.dispose();
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, 0, L.halfSpanZ + 1.2 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.apexY + 0.95 * S, -0.35 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('cargo_hook', spreaderPivot, [0, -0.48 * S, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([portalBeamSea, portalBeamLand], { name: 'col_portal_arch', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([machHouse, apexBeam], { name: 'col_machinery_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(tipBumper, { name: 'col_boom_tip', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(trolleyPivot, { name: 'col_trolley_spreader', type: 'box', parentNode: trolleyPivot, layer: 'mechanism' });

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