// Asset: orbital_service_module | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Concentric rotary docking ring, zenith comms dish, twin hinged solar wings, OMS bell, RCS quads & telemetry decals

export const meta = {
    id: 'orbital_service_module',
    name: 'Orbital Service Module',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'thruster_mount'],
    sceneTags: ['space', 'orbital', 'spacecraft', 'satellite', 'service_module', 'solar_array', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'artemis_white', options: ['artemis_white', 'orbital_slate', 'deep_space_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        solarSegments: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasCommsDish: { type: 'boolean', group: 'structure', default: true },
        hasSolarArrays: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Artemis Service Bus',
            values: { colorway: 'artemis_white', accentColor: '', solarSegments: 3, hasCommsDish: true, hasSolarArrays: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Docking Core',
            values: { colorway: 'orbital_slate', accentColor: '', solarSegments: 2, hasCommsDish: false, hasSolarArrays: true, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Deep-Space Long-Wing',
            values: { colorway: 'deep_space_gold', accentColor: '', solarSegments: 4, hasCommsDish: true, hasSolarArrays: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Eclipse Beacon Active',
            values: { colorway: 'artemis_white', accentColor: '#00E5FF', solarSegments: 3, hasCommsDish: true, hasSolarArrays: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stowed Relay Capsule',
            values: { colorway: 'orbital_slate', accentColor: '#FF9E2C', solarSegments: 2, hasCommsDish: true, hasSolarArrays: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_docking_hub', 'lunar_cargo_rover', 'deep_space_relay_array', 'eva_thruster_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['artemis_white', 'orbital_slate', 'deep_space_gold'], 'artemis_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const solarSegments = clampInt(options.solarSegments, 2, 4, 3);
    const hasCommsDish = options.hasCommsDish !== undefined ? Boolean(options.hasCommsDish) : true;
    const hasSolarArrays = options.hasSolarArrays !== undefined ? Boolean(options.hasSolarArrays) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, solarSegments, hasCommsDish, hasSolarArrays, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        artemis_white: { hull: '#E6ECF2', frame: '#3A414A', foil: '#D4A24C', rotor: '#B8C4D0', solar: '#1E3A6E', base: '#252932', glow: '#00E5FF' },
        orbital_slate: { hull: '#5A6574', frame: '#2E343E', foil: '#C89B4B', rotor: '#DCE4EC', solar: '#19325C', base: '#1E222A', glow: '#FF9E2C' },
        deep_space_gold: { hull: '#DCE2E8', frame: '#343B44', foil: '#E0AE42', rotor: '#C4CFD9', solar: '#162F5E', base: '#242830', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.artemis_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        cradleH: 0.14 * S,
        rCradle: 0.64 * S,
        busBotY: 0.42 * S,
        busTopY: 1.48 * S,
        rBus: 0.50 * S,
        ringY: 1.50 * S,
        rRingOuter: 0.42 * S,
        rRingInner: 0.36 * S,
        domeTopY: 1.72 * S,
        dishY: 1.73 * S,
        rDish: 0.34 * S,
        wingY: 0.98 * S,
        wingSegW: 0.30 * S,
        wingPanelH: 0.46 * S,
        wingGap: 0.025 * S,
        rTank: 0.11 * S,
        rGauge: 0.088 * S,
        portY: 0.72 * S
    });

    const matHull = makeMat('mat_osm_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.10, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_osm_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matFoil = makeMat('mat_osm_foil', 'metal_hardware', {
        color: pal.foil, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRotor = makeMat('mat_osm_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matSolar = makeMat('mat_osm_solar', 'cloth_accent', {
        color: pal.solar, roughness: 0.18, metalness: 0.44, hdrMetalness: 0.74, microKind: 'panel_lines'
    });
    const matBase = makeMat('mat_osm_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_osm_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.20, transparent: true, opacity: 0.64, depthWrite: false
    });
    const matGlow = makeMat('mat_osm_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.artemis_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_osm_hull) matByName.mat_osm_hull.color.set(p.hull);
        if (matByName.mat_osm_frame) matByName.mat_osm_frame.color.set(p.frame);
        if (matByName.mat_osm_foil) matByName.mat_osm_foil.color.set(p.foil);
        if (matByName.mat_osm_rotor) matByName.mat_osm_rotor.color.set(p.rotor);
        if (matByName.mat_osm_solar) matByName.mat_osm_solar.color.set(p.solar);
        if (matByName.mat_osm_base) matByName.mat_osm_base.color.set(p.base);
        if (matByName.mat_osm_beacon) {
            matByName.mat_osm_beacon.color.set(g);
            setDayEmissive(matByName.mat_osm_beacon, g, 0.28);
            setNightEmissive(matByName.mat_osm_beacon, g, 1.55);
        }
    });

    // 1. Grounded Service Cradle Ring & 4 Isolation Feet
    const cradleGeo = makeLatheProfile([
        [0, 0], [L.rCradle * 0.92, 0], [L.rCradle, 0.03 * S],
        [L.rCradle, L.cradleH * 0.72], [L.rCradle * 0.88, L.cradleH],
        [L.rCradle * 0.56, L.cradleH], [L.rCradle * 0.50, 0.05 * S], [0, 0.05 * S]
    ], 16);
    const cradleBase = markNamedPart(makeMesh('osm_service_cradle', bakeConvexEdgeHighlight(cradleGeo), matBase));
    animGroup.add(cradleBase);

    const footPadGeo = makeRoundedBox(0.18 * S, 0.06 * S, 0.18 * S, 0.015 * S, 2, L.smooth);
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * Math.PI * 0.5;
        const cx = Math.cos(ang) * (L.rCradle * 0.92);
        const cz = Math.sin(ang) * (L.rCradle * 0.92);
        const foot = makeMesh(`osm_cradle_foot_${i + 1}`, footPadGeo, matFrame);
        foot.position.set(cx, 0.032 * S, cz);
        foot.rotation.y = -ang;
        animGroup.add(foot);
        makeStrutBetween(
            `osm_cradle_strut_${i + 1}`,
            [Math.cos(ang) * (L.rCradle * 0.82), L.cradleH * 0.82, Math.sin(ang) * (L.rCradle * 0.82)],
            [Math.cos(ang) * (L.rBus * 0.86), L.busBotY + 0.06 * S, Math.sin(ang) * (L.rBus * 0.86)],
            [0.042 * S, 0.036 * S],
            matFrame,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
    }
    footPadGeo.dispose();

    // 2. Main OMS Thruster Bell & Glowing Throat Core
    const omsBellGeo = makeLatheProfile([
        [0, L.busBotY + 0.04 * S], [0.16 * S, L.busBotY + 0.04 * S],
        [0.12 * S, L.busBotY - 0.04 * S], [0.18 * S, L.busBotY - 0.14 * S],
        [0.25 * S, 0.16 * S], [0.23 * S, 0.15 * S],
        [0.14 * S, L.busBotY - 0.12 * S], [0, L.busBotY - 0.12 * S]
    ], 18);
    const omsBell = markNamedPart(makeMesh('osm_oms_thruster_bell', bakeConvexEdgeHighlight(omsBellGeo), matFrame));
    animGroup.add(omsBell);

    const thrusterCoreGeo = makeLatheProfile([
        [0, 0.25 * S], [0.12 * S, 0.25 * S], [0.10 * S, 0.31 * S], [0, 0.31 * S]
    ], 14);
    animGroup.add(makeMesh('osm_oms_thruster_core', thrusterCoreGeo, matGlow, false));

    // 3. Main Cylindrical Service Bus & Gold MLI Thermal Band
    const busGeo = makeLatheProfile([
        [0, L.busBotY], [0.44 * S, L.busBotY], [L.rBus, L.busBotY + 0.08 * S],
        [L.rBus, L.busBotY + 0.12 * S], [L.rBus * 0.96, L.busBotY + 0.14 * S],
        [L.rBus * 0.96, L.busBotY + 0.24 * S], [L.rBus, L.busBotY + 0.26 * S],
        [L.rBus, L.busTopY - 0.14 * S], [0.43 * S, L.busTopY], [0, L.busTopY]
    ], 24);
    const mainBus = markNamedPart(makeMesh('osm_main_bus_hull', bakeConvexEdgeHighlight(busGeo), matHull));
    animGroup.add(mainBus);

    const mliBandGeo = makeLatheProfile([
        [0, L.busBotY + 0.135 * S], [L.rBus + 0.014 * S, L.busBotY + 0.135 * S],
        [L.rBus + 0.018 * S, L.busBotY + 0.19 * S],
        [L.rBus + 0.014 * S, L.busBotY + 0.245 * S], [0, L.busBotY + 0.245 * S]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('osm_mli_thermal_collar', mliBandGeo, matFoil)));

    // 4 Structural Longerons & 4 RCS Quad Thruster Pods
    const longGeo = makeRoundedBox(0.065 * S, 0.72 * S, 0.065 * S, 0.014 * S, 2, L.smooth);
    const rcsBodyGeo = makeRoundedBox(0.11 * S, 0.11 * S, 0.10 * S, 0.02 * S, 2, L.smooth);
    const rcsConeGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.015 * S, 0.048 * S], [0, 0.048 * S]], 8);
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * Math.PI * 0.5;
        const longMesh = makeMesh(`osm_longeron_rib_${i + 1}`, longGeo, matFrame);
        longMesh.position.set(Math.cos(ang) * (L.rBus + 0.012 * S), 1.00 * S, Math.sin(ang) * (L.rBus + 0.012 * S));
        longMesh.rotation.y = -ang;
        animGroup.add(longMesh);

        const rcsHost = makeMesh(`osm_rcs_pod_${i + 1}`, rcsBodyGeo, matFrame);
        rcsHost.position.set(Math.cos(ang) * (L.rBus + 0.028 * S), 1.24 * S, Math.sin(ang) * (L.rBus + 0.028 * S));
        rcsHost.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(rcsHost);

        for (const dy of [-1, 1]) {
            const nozzle = makeMesh(`osm_rcs_nozzle_${i + 1}_${dy > 0 ? 'u' : 'd'}`, rcsConeGeo, matRotor);
            nozzle.position.set(0, dy * 0.056 * S, 0.018 * S);
            nozzle.rotation.x = dy > 0 ? 0 : Math.PI;
            rcsHost.add(nozzle);
        }
    }
    longGeo.dispose();
    rcsBodyGeo.dispose();
    rcsConeGeo.dispose();

    // 4. Front (+Z) Recessed Avionics Bay, Telemetry Screen & Mission Stencil
    const avionicsBay = markNamedPart(makeMesh(
        'osm_front_avionics_bay',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.36 * S, 0.34 * S, 0.12 * S, 0.032 * S, 0.045 * S, 0.010 * S, { upAxis: '+z' })),
        matFrame
    ));
    avionicsBay.position.set(0, 1.04 * S, L.rBus + 0.005 * S);
    animGroup.add(avionicsBay);

    const matTelemetry = makeCanvasDecal('mat_osm_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('OSM-04 ORBITAL', 34, 62, w - 68);
        ctx2d.strokeStyle = '#38BDF8';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.28, h * 0.62, 52, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.28, h * 0.62, 74, 24, -0.35, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('RCS: NOMINAL', w * 0.52, h * 0.48, w * 0.42);
        ctx2d.fillText('PWR: 98.4%', w * 0.52, h * 0.64, w * 0.42);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(w * 0.52, h * 0.74, w * 0.36, 18);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('osm_telemetry_screen', avionicsBay, matTelemetry, [0.27 * S, 0.25 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.045 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const frontFairing = makeMesh('osm_front_badge_plate', makeRoundedBox(0.32 * S, 0.14 * S, 0.07 * S, 0.014 * S, 2, L.smooth), matHull);
    frontFairing.position.set(0, 0.75 * S, L.rBus - 0.005 * S);
    animGroup.add(frontFairing);

    const matStencil = makeCanvasDecal('mat_osm_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#252B36';
        ctx2d.fillRect(18, 22, w - 36, 14);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(18, h - 36, w - 36, 14);
        ctx2d.fillStyle = '#252B36';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OSM-04', w * 0.5, h * 0.64, w - 60);
    }, { width: 512, height: 256, roughness: 0.50, metalness: 0.06 });
    mountSurfaceDecal('osm_hull_stencil', frontFairing, matStencil, [0.26 * S, 0.11 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Asymmetric Hero Accents (Cryo Pressure Gauge on +X/+Z, EVA Handrail & Star-Tracker on -X/+Z)
    const gaugeHousingGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.055 * S], [L.rGauge * 0.88, 0.072 * S], [0, 0.072 * S]
    ], 16);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugePod = markNamedPart(makeMesh('osm_cryo_gauge_pod', gaugeHousingGeo, matFrame));
    gaugePod.position.set(0.28 * S, 0.80 * S, 0.42 * S);
    animGroup.add(gaugePod);

    const matGauge = makeCanvasDecal('mat_osm_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.8, Math.PI * 1.9); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('osm_cryo_gauge_dial', gaugePod, matGauge, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const handrailGeo = makeTaperedTube([
        [-0.27 * S, 1.18 * S, 0.38 * S],
        [-0.31 * S, 1.18 * S, 0.46 * S],
        [-0.31 * S, 0.88 * S, 0.46 * S],
        [-0.27 * S, 0.88 * S, 0.38 * S]
    ], 0.016 * S, 14, 8);
    animGroup.add(markNamedPart(makeMesh('osm_eva_handrail', handrailGeo, matFoil)));

    const trackerBody = markNamedPart(makeMesh('osm_star_tracker_pod', makeRoundedBox(0.11 * S, 0.11 * S, 0.12 * S, 0.02 * S, 2, L.smooth), matFrame));
    trackerBody.position.set(-0.28 * S, 1.24 * S, 0.40 * S);
    animGroup.add(trackerBody);
    const lensGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.026 * S], [0, 0.026 * S]], 12);
    lensGeo.rotateX(Math.PI * 0.5);
    const trackerLens = makeMesh('osm_star_tracker_lens', lensGeo, matGlass, false);
    trackerLens.position.set(-0.28 * S, 1.24 * S, 0.455 * S);
    animGroup.add(trackerLens);

    // 6. Back (-Z) Cryogenic Propellant Bay, Twin Tanks & Radiator Louvers
    const rearBay = markNamedPart(makeMesh('osm_rear_propellant_bay', makeRoundedBox(0.44 * S, 0.54 * S, 0.14 * S, 0.022 * S, 2, L.smooth), matFrame));
    rearBay.position.set(0, 1.02 * S, -(L.rBus - 0.02 * S));
    animGroup.add(rearBay);

    const tankGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rTank * 0.72, -0.20 * S], [L.rTank, -0.13 * S],
        [L.rTank, 0.13 * S], [L.rTank * 0.72, 0.20 * S], [0, 0.22 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const tank = makeMesh(`osm_cryo_tank_${sx > 0 ? 'l' : 'r'}`, tankGeo, matFoil);
        tank.position.set(sx * 0.125 * S, 1.02 * S, -(L.rBus + 0.045 * S));
        animGroup.add(tank);
    }
    tankGeo.dispose();

    const strapGeo = makeRoundedBox(0.42 * S, 0.036 * S, 0.09 * S, 0.008 * S, 1, L.smooth);
    for (const sy of [-0.11, 0.11]) {
        const strap = makeMesh(`osm_tank_strap_${sy > 0 ? 'top' : 'bot'}`, strapGeo, matRotor);
        strap.position.set(0, 1.02 * S + sy * S, -(L.rBus + 0.06 * S));
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const louverGeo = makeRoundedBox(0.38 * S, 0.032 * S, 0.065 * S, 0.008 * S, 1, L.smooth);
    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`osm_radiator_louver_${i + 1}`, louverGeo, matHull);
        louver.position.set(0, 0.56 * S + i * 0.068 * S, -(L.rBus + 0.015 * S));
        animGroup.add(louver);
    }
    louverGeo.dispose();

    // 7. Side Umbilical Pipe Flanges (port_a / port_b)
    const portGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.035 * S],
        [0.072 * S, 0.035 * S], [0.072 * S, 0.11 * S], [0, 0.11 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`osm_umbilical_port_${sx > 0 ? 'l' : 'r'}`, portGeo, matFrame);
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * (L.rBus - 0.04 * S), L.portY, 0);
        animGroup.add(port);
    }
    portGeo.dispose();

    // 8. Concentric Rotary Docking / Telemetry Ring (ring_outer_pivot)
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogPts = makeCogPoints(16, L.rRingOuter, L.rRingInner, 0.44);
    const ringGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.07 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    ringPivot.add(markNamedPart(makeMesh('osm_rotary_docking_ring', ringGeo, matRotor)));

    const latchGeo = makeRoundedBox(0.055 * S, 0.045 * S, 0.09 * S, 0.010 * S, 1, L.smooth);
    const ledGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const latch = makeMesh(`osm_dock_latch_${i + 1}`, latchGeo, matFoil);
        latch.position.set(Math.sin(a) * (L.rRingOuter - 0.045 * S), 0.048 * S, Math.cos(a) * (L.rRingOuter - 0.045 * S));
        latch.rotation.y = a;
        ringPivot.add(latch);

        const led = makeMesh(`osm_dock_led_${i + 1}`, ledGeo, matGlow, false);
        led.position.set(Math.sin(a + Math.PI * 0.25) * (L.rRingInner + 0.015 * S), 0.042 * S, Math.cos(a + Math.PI * 0.25) * (L.rRingInner + 0.015 * S));
        ringPivot.add(led);
    }
    latchGeo.dispose();
    ledGeo.dispose();

    // 9. Forward Docking Adapter Dome
    const domeGeo = makeLatheProfile([
        [0, L.busTopY - 0.02 * S], [0.31 * S, L.busTopY - 0.02 * S],
        [0.31 * S, L.busTopY + 0.10 * S], [0.25 * S, L.domeTopY - 0.03 * S],
        [0.21 * S, L.domeTopY], [0, L.domeTopY]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('osm_docking_adapter_dome', bakeConvexEdgeHighlight(domeGeo), matHull)));

    // 10. Zenith Rotary High-Gain Comms Dish (rotor_pivot) OR Passive Docking Cap
    let rotorPivot = null;
    if (hasCommsDish) {
        rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.dishY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const mastGeo = makeLatheProfile([
            [0, -0.02 * S], [0.11 * S, -0.02 * S], [0.09 * S, 0.08 * S],
            [0.065 * S, 0.14 * S], [0, 0.14 * S]
        ], 14);
        rotorPivot.add(makeMesh('osm_dish_pedestal', mastGeo, matFrame));

        const dishGeo = makeLatheProfile([
            [0, 0.11 * S], [0.10 * S, 0.12 * S], [0.22 * S, 0.16 * S],
            [L.rDish, 0.24 * S], [L.rDish - 0.015 * S, 0.255 * S],
            [0.20 * S, 0.18 * S], [0.08 * S, 0.145 * S], [0, 0.145 * S]
        ], 20);
        rotorPivot.add(markNamedPart(makeMesh('osm_high_gain_dish', bakeConvexEdgeHighlight(dishGeo), matRotor)));

        const feedGeo = makeLatheProfile([
            [0, 0.28 * S], [0.042 * S, 0.28 * S], [0.034 * S, 0.35 * S], [0, 0.36 * S]
        ], 10);
        rotorPivot.add(makeMesh('osm_dish_feed_horn', feedGeo, matFoil));

        const tipBeacon = makeMesh('osm_dish_beacon', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
        tipBeacon.position.set(0, 0.38 * S, 0);
        rotorPivot.add(tipBeacon);

        for (let k = 0; k < 3; k++) {
            const ka = k * (Math.PI * 2 / 3);
            makeStrutBetween(
                `osm_dish_tripod_${k + 1}`,
                [Math.cos(ka) * (L.rDish * 0.72), 0.195 * S, Math.sin(ka) * (L.rDish * 0.72)],
                [Math.cos(ka) * 0.025 * S, 0.31 * S, Math.sin(ka) * 0.025 * S],
                0.012 * S,
                matFrame,
                { embed: 0.012 * S, radialSeg: 6, parent: rotorPivot }
            );
        }
    } else {
        const capGeo = makeLatheProfile([
            [0, L.domeTopY - 0.02 * S], [0.17 * S, L.domeTopY - 0.02 * S],
            [0.14 * S, L.domeTopY + 0.06 * S], [0.09 * S, L.domeTopY + 0.09 * S],
            [0, L.domeTopY + 0.09 * S]
        ], 16);
        animGroup.add(markNamedPart(makeMesh('osm_docking_drogue_cap', capGeo, matFoil)));
    }

    // 11. Twin Articulated Solar Array Wings (solar_wing_l_pivot / solar_wing_r_pivot)
    const wingPivots = [];
    if (hasSolarArrays) {
        const yokeGeo = makeLatheProfile([
            [0, -0.07 * S], [0.075 * S, -0.07 * S], [0.075 * S, 0.02 * S],
            [0.052 * S, 0.02 * S], [0.052 * S, 0.14 * S], [0, 0.14 * S]
        ], 12);
        const panelFrameGeo = makeRoundedBox(L.wingSegW, L.wingPanelH, 0.036 * S, 0.008 * S, 1, L.smooth);
        const cellPlateGeo = makeRoundedBox(L.wingSegW - 0.034 * S, L.wingPanelH - 0.042 * S, 0.044 * S, 0.004 * S, 1, L.smooth);
        const busbarGeo = makeRoundedBox(L.wingSegW - 0.030 * S, 0.016 * S, 0.050 * S, 0.003 * S, 1, L.smooth);
        const tipLedGeo = new THREE.SphereGeometry(0.028 * S, 8, 6);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wingPivot = markNamedPart(mountPivotAtLocal(`solar_wing_${side}_pivot`, animGroup, [sgn * (L.rBus + 0.02 * S), L.wingY, 0], {
                role: 'solar_tracker', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 85] }
            }));
            wingPivots.push({ side, pivot: wingPivot });

            const wingOffset = makeOffsetGroup(wingPivot, `solar_wing_${side}_offset`, { rot: [0.34, 0, 0] });

            const yoke = makeMesh(`osm_wing_yoke_${side}`, yokeGeo, matFrame);
            yoke.rotation.z = -sgn * Math.PI * 0.5;
            wingOffset.add(yoke);

            const totalSpan = 0.12 * S + solarSegments * (L.wingSegW + L.wingGap);
            const boomGeo = makeRoundedBox(totalSpan, 0.042 * S, 0.042 * S, 0.008 * S, 1, L.smooth);
            const boom = makeMesh(`osm_wing_boom_${side}`, boomGeo, matRotor);
            boom.position.set(sgn * (totalSpan * 0.5 + 0.04 * S), 0, 0);
            wingOffset.add(boom);
            boomGeo.dispose();

            for (let seg = 0; seg < solarSegments; seg++) {
                const segX = sgn * (0.14 * S + L.wingSegW * 0.5 + seg * (L.wingSegW + L.wingGap));
                const frame = makeMesh(`osm_solar_frame_${side}_${seg + 1}`, panelFrameGeo, matFrame);
                frame.position.set(segX, 0, 0);
                wingOffset.add(frame);

                const cells = makeMesh(`osm_solar_cells_${side}_${seg + 1}`, cellPlateGeo, matSolar);
                cells.position.set(segX, 0, 0);
                wingOffset.add(cells);

                const bar = makeMesh(`osm_solar_busbar_${side}_${seg + 1}`, busbarGeo, matFoil);
                bar.position.set(segX, 0, 0);
                wingOffset.add(bar);
            }

            const tipLed = makeMesh(`osm_wing_beacon_${side}`, tipLedGeo, matGlow, false);
            tipLed.position.set(sgn * (totalSpan + 0.045 * S), 0, 0);
            wingOffset.add(tipLed);
        }
        yokeGeo.dispose();
        panelFrameGeo.dispose();
        cellPlateGeo.dispose();
        busbarGeo.dispose();
        tipLedGeo.dispose();
    }

    // 12. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rBus + 0.07 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rBus + 0.07 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, 0.15 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([cradleBase, mainBus, avionicsBay, rearBay], {
        name: 'col_osm_bus_core', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    if (rotorPivot) {
        addAutoCollider(rotorPivot, { name: 'col_osm_comms_dish', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });
    }
    for (const wp of wingPivots) {
        addAutoCollider(wp.pivot, { name: `col_osm_solar_${wp.side}`, type: 'box', parentNode: wp.pivot, layer: 'mechanism' });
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