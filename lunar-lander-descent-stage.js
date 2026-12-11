// Asset: lunar_lander_descent_stage | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Octagonal Kapton-foil hull, 4-leg truss landing gear, descent nozzle, rotary S-band radar, deployable MESA bay & boarding ladder.

export const meta = {
    id: 'lunar_lander_descent_stage',
    name: 'Lunar Lander Descent Stage',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'landing_platform', 'thruster_mount'],
    sceneTags: ['lunar', 'lander', 'descent_stage', 'apollo', 'spacecraft', 'space', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apollo_gold', options: ['apollo_gold', 'artemis_white', 'lunar_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legSpanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasExperimentBay: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apollo Gold Descent', values: { colorway: 'apollo_gold', accentColor: '', legSpanRatio: 1.0, hasExperimentBay: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Titanium Lander', values: { colorway: 'lunar_titanium', accentColor: '', legSpanRatio: 0.85, hasExperimentBay: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Wide-Stance Artemis Stage', values: { colorway: 'artemis_white', accentColor: '', legSpanRatio: 1.2, hasExperimentBay: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Lunar Night Touchdown', values: { colorway: 'apollo_gold', accentColor: '#00E5FF', legSpanRatio: 1.05, hasExperimentBay: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Cargo Carrier', values: { colorway: 'artemis_white', accentColor: '#FF9E2C', legSpanRatio: 1.15, hasExperimentBay: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['lunar_lander_ascent_cabin', 'lunar_roving_vehicle', 'alsep_seismic_station', 'lunar_comm_relay_mast'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apollo_gold', 'artemis_white', 'lunar_titanium'], 'apollo_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legSpanRatio = clamp(options.legSpanRatio, 0.85, 1.2, 1.0);
    const hasExperimentBay = options.hasExperimentBay !== undefined ? Boolean(options.hasExperimentBay) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, legSpanRatio, hasExperimentBay, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apollo_gold: { foil: '#D4A24C', frame: '#3A414A', steel: '#B8C4D0', nozzle: '#2A2F38', glow: '#FF9E2C' },
        artemis_white: { foil: '#E8EEF5', frame: '#444C58', steel: '#C2CDD8', nozzle: '#262B34', glow: '#00E5FF' },
        lunar_titanium: { foil: '#8C96A4', frame: '#2E343D', steel: '#DCE4EC', nozzle: '#22262E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.apollo_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBody: 1.18 * S,
        bodyH: 1.06 * S,
        bodyBotY: 0.86 * S,
        bodyTopY: 1.92 * S,
        bodyMidY: 1.39 * S,
        rPad: 0.34 * S,
        padH: 0.09 * S,
        legReach: 2.02 * legSpanRatio * S,
        nozzleTopY: 0.90 * S,
        nozzleBotY: 0.24 * S,
        rNozzleExit: 0.44 * S,
        rTank: 0.24 * S,
        rRing: 0.42 * S,
        rDish: 0.25 * S,
        radarX: -0.48 * S,
        radarZ: -0.42 * S,
        radarY: 2.34 * S,
        hasExperimentBay: hasExperimentBay ? 1 : 0
    });

    const matFoil = makeMat('mat_lander_foil', 'primary_surface', {
        color: pal.foil, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'cloth_fold', normalScale: 0.85, weathering: 'subtle'
    });
    const matFrame = makeMat('mat_lander_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_lander_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_lander_rotor', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matNozzle = makeMat('mat_lander_nozzle', 'stone_mineral', {
        color: pal.nozzle, roughness: 0.88, metalness: 0.04,
        microKind: 'carbon_weave'
    });
    const matGlow = makeMat('mat_lander_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apollo_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lander_foil) matByName.mat_lander_foil.color.set(p.foil);
        if (matByName.mat_lander_frame) matByName.mat_lander_frame.color.set(p.frame);
        if (matByName.mat_lander_steel) matByName.mat_lander_steel.color.set(p.steel);
        if (matByName.mat_lander_rotor) matByName.mat_lander_rotor.color.set(p.steel);
        if (matByName.mat_lander_nozzle) matByName.mat_lander_nozzle.color.set(p.nozzle);
        if (matByName.mat_lander_beacon) {
            matByName.mat_lander_beacon.color.set(g);
            setDayEmissive(matByName.mat_lander_beacon, g, 0.28);
            setNightEmissive(matByName.mat_lander_beacon, g, 1.55);
        }
    });

    const hullGroup = makeGroup('lander_hull_group');
    const legsGroup = makeGroup('lander_legs_group');
    animGroup.add(hullGroup, legsGroup);

    const makeOctagonPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4 + Math.PI / 8;
            pts.push([Math.cos(ang) * radius, Math.sin(ang) * radius]);
        }
        return pts;
    };

    const mainHullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rBody), L.bodyH, 0.04 * S, {
        axis: 'y', cornerRadius: 0.05 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const mainHull = markNamedPart(makeMesh('lander_main_hull', mainHullGeo, matFoil));
    mainHull.position.set(0, L.bodyMidY, 0);
    hullGroup.add(mainHull);
    mainHullGeo.dispose();

    const trimRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rBody + 0.028 * S), 0.075 * S, 0.015 * S, {
        axis: 'y', cornerRadius: 0.05 * S, cornerSegments: 2, bevelSegments: 1
    }));
    const upperRing = markNamedPart(makeMesh('lander_upper_trim_ring', trimRingGeo, matFrame));
    upperRing.position.set(0, L.bodyTopY - 0.045 * S, 0);
    const lowerRing = markNamedPart(makeMesh('lander_lower_trim_ring', trimRingGeo, matFrame));
    lowerRing.position.set(0, L.bodyBotY + 0.045 * S, 0);
    hullGroup.add(upperRing, lowerRing);
    trimRingGeo.dispose();

    const ribGeo = makeRoundedBox(0.085 * S, L.bodyH - 0.08 * S, 0.095 * S, 0.015 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4 + Math.PI / 8;
        const rib = makeMesh(`lander_corner_rib_${i + 1}`, ribGeo, matFrame);
        rib.position.set(Math.cos(ang) * (L.rBody - 0.01 * S), L.bodyMidY, Math.sin(ang) * (L.rBody - 0.01 * S));
        rib.rotation.y = -ang;
        hullGroup.add(rib);
    }
    ribGeo.dispose();

    const deckPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rBody - 0.08 * S), 0.06 * S, 0.014 * S, {
        axis: 'y', cornerRadius: 0.04 * S, cornerSegments: 2, bevelSegments: 1
    }));
    const deckPlate = markNamedPart(makeMesh('lander_top_deck', deckPlateGeo, matFrame));
    deckPlate.position.set(0, L.bodyTopY + 0.025 * S, 0);
    hullGroup.add(deckPlate);
    deckPlateGeo.dispose();

    const dockingRingGeo = makeLatheProfile([
        [0, 0], [L.rRing + 0.06 * S, 0], [L.rRing + 0.06 * S, 0.055 * S],
        [L.rRing, 0.055 * S], [L.rRing, 0.13 * S], [L.rRing - 0.07 * S, 0.13 * S],
        [L.rRing - 0.07 * S, 0.045 * S], [0, 0.045 * S]
    ], 24);
    const dockingRing = markNamedPart(makeMesh('lander_ascent_docking_ring', dockingRingGeo, matSteel));
    dockingRing.position.set(0, L.bodyTopY + 0.04 * S, 0);
    hullGroup.add(dockingRing);
    dockingRingGeo.dispose();

    const pyroGeo = makeRoundedBox(0.14 * S, 0.11 * S, 0.14 * S, 0.018 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const pyro = makeMesh(`lander_pyro_mount_${i + 1}`, pyroGeo, matSteel);
        pyro.position.set(Math.cos(ang) * (L.rRing + 0.14 * S), L.bodyTopY + 0.09 * S, Math.sin(ang) * (L.rRing + 0.14 * S));
        pyro.rotation.y = -ang;
        hullGroup.add(pyro);
    }
    pyroGeo.dispose();

    const tankGeo = makeLatheProfile([
        [0, -0.34 * S], [0.16 * S, -0.32 * S], [L.rTank, -0.20 * S],
        [L.rTank, 0.20 * S], [0.16 * S, 0.32 * S], [0, 0.34 * S]
    ], 16);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const tx = Math.cos(ang) * (L.rBody * 0.90);
        const tz = Math.sin(ang) * (L.rBody * 0.90);
        const tank = makeMesh(`lander_propellant_tank_${i + 1}`, tankGeo, matSteel);
        tank.position.set(tx, L.bodyMidY, tz);
        hullGroup.add(tank);
        makeStrutBetween(
            `lander_tank_feed_${i + 1}`,
            [tx * 0.72, L.bodyTopY - 0.14 * S, tz * 0.72],
            [tx, L.bodyMidY + 0.30 * S, tz],
            0.024 * S, matFrame, { embed: 0.02 * S, parent: hullGroup }
        );
    }
    tankGeo.dispose();

    const nozzleH = L.nozzleTopY - L.nozzleBotY;
    const nozzleGeo = makeLatheProfile([
        [0, nozzleH], [0.22 * S, nozzleH], [0.18 * S, nozzleH * 0.80],
        [0.29 * S, nozzleH * 0.50], [L.rNozzleExit, 0], [L.rNozzleExit - 0.045 * S, 0],
        [0.24 * S, nozzleH * 0.50], [0.13 * S, nozzleH * 0.78], [0, nozzleH * 0.78]
    ], 24);
    const nozzle = markNamedPart(makeMesh('lander_descent_engine_nozzle', nozzleGeo, matNozzle));
    nozzle.position.set(0, L.nozzleBotY, 0);
    hullGroup.add(nozzle);
    nozzleGeo.dispose();

    const nozzleBand1 = makeMesh('lander_nozzle_band_upper', new THREE.TorusGeometry(0.285 * S, 0.022 * S, 8, 20), matSteel);
    nozzleBand1.rotation.x = Math.PI * 0.5;
    nozzleBand1.position.set(0, L.nozzleBotY + nozzleH * 0.52, 0);
    const nozzleBand2 = makeMesh('lander_nozzle_band_lower', new THREE.TorusGeometry(0.39 * S, 0.024 * S, 8, 22), matSteel);
    nozzleBand2.rotation.x = Math.PI * 0.5;
    nozzleBand2.position.set(0, L.nozzleBotY + nozzleH * 0.18, 0);
    const throatCore = makeMesh('lander_thruster_throat_glow', new THREE.SphereGeometry(0.14 * S, 12, 8), matGlow, false);
    throatCore.scale.set(1, 0.45, 1);
    throatCore.position.set(0, L.nozzleBotY + nozzleH * 0.70, 0);
    hullGroup.add(nozzleBand1, nozzleBand2, throatCore);

    const padGeo = makeLatheProfile([
        [0, 0], [L.rPad * 0.82, 0], [L.rPad, L.padH * 0.55],
        [L.rPad * 0.94, L.padH], [0.11 * S, L.padH * 0.78], [0, L.padH * 0.78]
    ], 18);
    const ankleGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.085 * S, 0.11 * S], [0, 0.12 * S]
    ], 12);
    const legDirs = [
        { tag: 'fwd', dx: 0, dz: 1, sx: 1, sz: 0 },
        { tag: 'aft', dx: 0, dz: -1, sx: -1, sz: 0 },
        { tag: 'port', dx: 1, dz: 0, sx: 0, sz: -1 },
        { tag: 'stbd', dx: -1, dz: 0, sx: 0, sz: 1 }
    ];
    for (const d of legDirs) {
        const px = d.dx * L.legReach;
        const pz = d.dz * L.legReach;
        const pad = markNamedPart(makeMesh(`lander_footpad_${d.tag}`, padGeo, matNozzle));
        pad.position.set(px, 0, pz);
        const ankle = makeMesh(`lander_foot_knuckle_${d.tag}`, ankleGeo, matSteel);
        ankle.position.set(px, L.padH * 0.65, pz);
        legsGroup.add(pad, ankle);

        const kneeX = d.dx * (L.rBody + (L.legReach - L.rBody) * 0.48);
        const kneeZ = d.dz * (L.rBody + (L.legReach - L.rBody) * 0.48);
        const kneeY = L.bodyBotY + 0.18 * S;
        const topHubX = d.dx * (L.rBody * 0.96);
        const topHubZ = d.dz * (L.rBody * 0.96);
        const topHubY = L.bodyTopY - 0.14 * S;

        makeStrutBetween(`lander_leg_primary_${d.tag}`, [topHubX, topHubY, topHubZ], [px, L.padH * 0.95, pz], [0.048 * S, 0.036 * S], matSteel, { embed: 0.03 * S, parent: legsGroup });
        makeStrutBetween(`lander_leg_shock_${d.tag}`, [d.dx * (L.rBody * 0.92), L.bodyBotY + 0.08 * S, d.dz * (L.rBody * 0.92)], [kneeX, kneeY, kneeZ], 0.034 * S, matFrame, { embed: 0.03 * S, parent: legsGroup });

        for (const side of [-1, 1]) {
            const braceStartX = d.dx * (L.rBody * 0.88) + d.sx * side * 0.42 * S;
            const braceStartZ = d.dz * (L.rBody * 0.88) + d.sz * side * 0.42 * S;
            makeStrutBetween(
                `lander_leg_drag_${d.tag}_${side > 0 ? 'l' : 'r'}`,
                [braceStartX, L.bodyBotY + 0.14 * S, braceStartZ],
                [kneeX, kneeY, kneeZ],
                0.022 * S, matSteel, { embed: 0.025 * S, parent: legsGroup }
            );
        }

        makeStrutBetween(
            `lander_contact_probe_${d.tag}`,
            [px + d.dx * (L.rPad * 0.72), L.padH * 0.82, pz + d.dz * (L.rPad * 0.72)],
            [px + d.dx * (L.rPad * 1.18), 0.035 * S, pz + d.dz * (L.rPad * 1.18)],
            0.011 * S, matSteel, { embedA: 0.02 * S, embedB: 0, parent: legsGroup }
        );
    }
    padGeo.dispose();
    ankleGeo.dispose();

    const mastPedestalGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.08 * S, 0.10 * S], [0.055 * S, 0.36 * S], [0.08 * S, 0.40 * S], [0, 0.40 * S]
    ], 12);
    const mastPedestal = markNamedPart(makeMesh('lander_radar_mast', mastPedestalGeo, matFrame));
    mastPedestal.position.set(L.radarX, L.bodyTopY + 0.02 * S, L.radarZ);
    hullGroup.add(mastPedestal);
    mastPedestalGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', hullGroup, [L.radarX, L.radarY, L.radarZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([[0, -0.04 * S], [0.09 * S, -0.04 * S], [0.09 * S, 0.08 * S], [0, 0.09 * S]], 12);
    rotorPivot.add(makeMesh('lander_radar_hub', rotorHubGeo, matRotor));
    rotorHubGeo.dispose();

    const dishGeo = makeLatheProfile([
        [0, 0], [0.07 * S, 0.015 * S], [0.16 * S, 0.055 * S], [L.rDish, 0.11 * S],
        [L.rDish - 0.02 * S, 0.125 * S], [0.15 * S, 0.072 * S], [0.06 * S, 0.032 * S], [0, 0.022 * S]
    ], 20);
    const dishMesh = markNamedPart(makeMesh('lander_sband_dish', dishGeo, matRotor));
    dishMesh.rotation.x = Math.PI * 0.34;
    dishMesh.position.set(0, 0.10 * S, 0.04 * S);
    rotorPivot.add(dishMesh);
    dishGeo.dispose();

    const feedHorn = makeMesh('lander_dish_feed_horn', makeLatheProfile([[0, 0], [0.025 * S, 0], [0.018 * S, 0.14 * S], [0.04 * S, 0.17 * S], [0, 0.17 * S]], 10), matRotor);
    feedHorn.rotation.x = Math.PI * 0.34;
    feedHorn.position.set(0, 0.11 * S, 0.05 * S);
    rotorPivot.add(feedHorn);

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.05 * S, 0.05 * S], [0, 0.05 * S]], 10);
    const beaconBulbGeo = new THREE.SphereGeometry(0.052 * S, 10, 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const bx = Math.cos(ang) * (L.rBody * 0.86);
        const bz = Math.sin(ang) * (L.rBody * 0.86);
        const bBase = makeMesh(`lander_nav_base_${i + 1}`, beaconBaseGeo, matFrame);
        bBase.position.set(bx, L.bodyTopY + 0.03 * S, bz);
        const bBulb = makeMesh(`lander_nav_beacon_${i + 1}`, beaconBulbGeo, matGlow, false);
        bBulb.position.set(bx, L.bodyTopY + 0.095 * S, bz);
        hullGroup.add(bBase, bBulb);
    }
    beaconBaseGeo.dispose();
    beaconBulbGeo.dispose();

    const flangeGeo = makeLatheProfile([[0.065 * S, 0], [0.13 * S, 0], [0.13 * S, 0.035 * S], [0.095 * S, 0.035 * S], [0.095 * S, 0.14 * S], [0.065 * S, 0.14 * S]], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`lander_umbilical_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matSteel);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rBody * 0.94), L.bodyMidY + 0.18 * S, 0.24 * S);
        hullGroup.add(port);
    }
    flangeGeo.dispose();

    const dialHousingGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.045 * S], [0.115 * S, 0.055 * S], [0, 0.055 * S]], 16);
    const dialHousing = makeMesh('lander_telemetry_dial_housing', dialHousingGeo, matFrame);
    dialHousing.rotation.x = Math.PI * 0.5;
    dialHousing.position.set(-0.34 * S, L.bodyMidY + 0.16 * S, L.rBody * 0.92);
    hullGroup.add(dialHousing);
    dialHousingGeo.dispose();

    const matGauge = makeCanvasDecal('mat_lander_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.26);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('lander_pressure_gauge_decal', dialHousing, matGauge, [0.20 * S, 0.20 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: hullGroup
    });

    const matPlaque = makeCanvasDecal('mat_lander_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LM-05 DESCENT', w * 0.5, h * 0.44, w - 60);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('LUNAR MODULE STAGE', w * 0.5, h * 0.76, w - 60);
    }, { width: 512, height: 256 });
    const plaquePlate = makeMesh('lander_plaque_plate', makeRoundedBox(0.56 * S, 0.28 * S, 0.03 * S, 0.008 * S, 1, 2.5), matFrame);
    plaquePlate.position.set(0.26 * S, L.bodyMidY + 0.16 * S, L.rBody * 0.935);
    hullGroup.add(plaquePlate);
    mountSurfaceDecal('lander_mission_plaque_decal', plaquePlate, matPlaque, [0.50 * S, 0.24 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: hullGroup
    });

    if (hasExperimentBay) {
        const porch = markNamedPart(makeMesh('lander_boarding_porch', makeRoundedBox(0.54 * S, 0.06 * S, 0.44 * S, 0.014 * S, 1, 2.5), matFrame));
        porch.position.set(0, L.bodyTopY - 0.12 * S, L.rBody + 0.14 * S);
        hullGroup.add(porch);

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `lander_ladder_rail_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.14 * S, L.bodyTopY - 0.14 * S, L.rBody + 0.24 * S],
                [sx * 0.14 * S, L.padH + 0.24 * S, L.legReach - 0.16 * S],
                0.018 * S, matSteel, { embed: 0.02 * S, parent: hullGroup }
            );
        }
        for (let r = 0; r < 6; r++) {
            const t = (r + 0.6) / 6.2;
            const ry = (L.bodyTopY - 0.14 * S) * (1 - t) + (L.padH + 0.24 * S) * t;
            const rz = (L.rBody + 0.24 * S) * (1 - t) + (L.legReach - 0.16 * S) * t;
            makeStrutBetween(
                `lander_ladder_rung_${r + 1}`,
                [-0.14 * S, ry, rz], [0.14 * S, ry, rz],
                0.012 * S, matSteel, { embed: 0.015 * S, parent: hullGroup }
            );
        }

        const mesaBay = markNamedPart(makeMesh('lander_mesa_bay', makeRecessedPanel(0.18 * S, 0.52 * S, 0.58 * S, 0.055 * S, 0.10 * S, 0.012 * S, { upAxis: '+x' }), matFrame));
        mesaBay.position.set(L.rBody * 0.94, L.bodyMidY - 0.02 * S, -0.02 * S);
        hullGroup.add(mesaBay);

        const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', hullGroup, [L.rBody * 1.02, L.bodyMidY - 0.24 * S, -0.02 * S], {
            role: 'equipment_hatch', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-110, 0] }
        }));
        const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_preview_offset', { rot: [0, 0, -0.34] });
        const mesaDoor = makeMesh('lander_mesa_tray', makeRoundedBox(0.036 * S, 0.44 * S, 0.48 * S, 0.008 * S, 1, 2.5), matSteel);
        mesaDoor.position.set(0.02 * S, 0.22 * S, 0);
        hatchOffset.add(mesaDoor);

        const canisterGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.18 * S], [0.038 * S, 0.20 * S], [0, 0.20 * S]], 12);
        for (const sz of [-0.11 * S, 0.11 * S]) {
            const can = makeMesh(`lander_sample_canister_${sz > 0 ? 'f' : 'b'}`, canisterGeo, matFoil);
            can.position.set(L.rBody * 0.95, L.bodyMidY - 0.14 * S, -0.02 * S + sz);
            hullGroup.add(can);
        }
        canisterGeo.dispose();

        const louverGeo = makeRoundedBox(0.56 * S, 0.032 * S, 0.08 * S, 0.008 * S, 1, 2.5);
        for (let k = 0; k < 4; k++) {
            const louver = makeMesh(`lander_rear_radiator_${k + 1}`, louverGeo, matFrame);
            louver.position.set(0, L.bodyBotY + 0.24 * S + k * 0.16 * S, -(L.rBody * 0.96));
            hullGroup.add(louver);
        }
        louverGeo.dispose();
    }

    addSocket('port_a', animGroup, [-(L.rBody * 0.94 + 0.14 * S), L.bodyMidY + 0.18 * S, 0.24 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rBody * 0.94 + 0.14 * S, L.bodyMidY + 0.18 * S, 0.24 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', animGroup, [0, L.bodyTopY + 0.16 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('thruster_fx', animGroup, [0, L.nozzleBotY, 0], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(hullGroup, { name: 'col_lander_hull', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(legsGroup, { name: 'col_lander_gear', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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