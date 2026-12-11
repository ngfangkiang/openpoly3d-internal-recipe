// Asset: weather_monitoring_buoy | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Maritime solar-powered meteorological discus buoy with spinning anemometer, swiveling wind vane, and Fresnel navigation beacon.
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'weather_monitoring_buoy',
    name: 'Weather Monitoring Buoy',
    pack: 'green_energy',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'weather_telemetry', 'pipe_ports'],
    sceneTags: ['buoy', 'weather', 'ocean', 'maritime', 'solar', 'anemometer', 'green_energy', 'sensor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'noaa_yellow', options: ['noaa_yellow', 'coast_guard_red', 'arctic_research'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupCount: { type: 'number', group: 'proportion', default: 3, min: 3, max: 5, step: 1 },
        hasSolarArray: { type: 'boolean', group: 'structure', default: true },
        hasRadarReflector: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'NOAA Solar Weather Buoy',
            values: { colorway: 'noaa_yellow', accentColor: '', cupCount: 3, hasSolarArray: true, hasRadarReflector: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Coastal Buoy',
            values: { colorway: 'arctic_research', accentColor: '', cupCount: 3, hasSolarArray: false, hasRadarReflector: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Deep-Ocean 5-Cup Station',
            values: { colorway: 'coast_guard_red', accentColor: '', cupCount: 5, hasSolarArray: true, hasRadarReflector: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Beacon',
            values: { colorway: 'noaa_yellow', accentColor: '#00E5FF', cupCount: 4, hasSolarArray: true, hasRadarReflector: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Radar-Only Storm Buoy',
            values: { colorway: 'coast_guard_red', accentColor: '#FF9E2C', cupCount: 4, hasSolarArray: false, hasRadarReflector: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['offshore_wind_turbine', 'tidal_wave_generator', 'coastal_tide_gauge_station', 'autonomous_surface_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['noaa_yellow', 'coast_guard_red', 'arctic_research'], 'noaa_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupCount = clampInt(options.cupCount, 3, 5, 3);
    const hasSolarArray = options.hasSolarArray !== undefined ? Boolean(options.hasSolarArray) : true;
    const hasRadarReflector = options.hasRadarReflector !== undefined ? Boolean(options.hasRadarReflector) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cupCount, hasSolarArray, hasRadarReflector, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        noaa_yellow: { hull: '#E8AE18', frame: '#B8C4D0', dark: '#363D47', rubber: '#23272E', brass: '#D4A24C', rotor: '#E2E9F0', glow: '#FF9E2C' },
        coast_guard_red: { hull: '#C93B4B', frame: '#C8D2DC', dark: '#333A44', rubber: '#22262D', brass: '#D4A24C', rotor: '#EEF3F8', glow: '#FF3B6B' },
        arctic_research: { hull: '#D8E4EE', frame: '#9AA8B8', dark: '#2E3947', rubber: '#242930', brass: '#C99742', rotor: '#F2F6FA', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.noaa_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        keelH: 0.28 * S,
        rKeel: 0.34 * S,
        hullBotY: 0.24 * S,
        hullMidY: 0.54 * S,
        hullTopY: 0.80 * S,
        rHull: 0.76 * S,
        rFender: 0.77 * S,
        rDeckCollar: 0.50 * S,
        collarTopY: 0.88 * S,
        drumH: 0.34 * S,
        rDrum: 0.36 * S,
        towerBaseR: 0.40 * S,
        towerTopR: 0.24 * S,
        midRingY: 1.46 * S,
        crownY: 1.98 * S,
        rCrown: 0.30 * S,
        crossArmY: 2.26 * S,
        crossArmHalfW: 0.36 * S,
        anemometerY: 2.38 * S,
        rAnemArm: 0.14 * S,
        rCup: 0.042 * S,
        vaneY: 2.38 * S,
        beaconBaseY: 2.34 * S,
        beaconTopY: 2.66 * S,
        rBeacon: 0.075 * S
    });

    const matHull = makeMat('mat_buoy_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_buoy_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matDark = makeMat('mat_buoy_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_buoy_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matBrass = makeMat('mat_buoy_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_buoy_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_buoy_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_buoy_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.noaa_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_buoy_hull) matByName.mat_buoy_hull.color.set(p.hull);
        if (matByName.mat_buoy_frame) matByName.mat_buoy_frame.color.set(p.frame);
        if (matByName.mat_buoy_dark) matByName.mat_buoy_dark.color.set(p.dark);
        if (matByName.mat_buoy_rotor) matByName.mat_buoy_rotor.color.set(p.rotor);
        if (matByName.mat_buoy_beacon) {
            matByName.mat_buoy_beacon.color.set(g);
            setDayEmissive(matByName.mat_buoy_beacon, g, 0.35);
            setNightEmissive(matByName.mat_buoy_beacon, g, 1.65);
        }
    });

    // 1. Submerged Ballast Keel & Stabilizer Fins
    const keelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rKeel * 0.72, 0],
        [L.rKeel * 0.86, 0.04 * S],
        [L.rKeel * 0.94, 0.14 * S],
        [L.rKeel * 1.18, L.keelH],
        [0, L.keelH]
    ], 18));
    const keelMesh = markNamedPart(makeMesh('buoy_ballast_keel', keelGeo, matDark));
    animGroup.add(keelMesh);
    keelGeo.dispose();

    const finGeo = makeRoundedBox(0.06 * S, 0.20 * S, 0.22 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const fin = makeMesh(`buoy_keel_fin_${i + 1}`, finGeo, matDark);
        fin.position.set(Math.sin(ang) * (L.rKeel * 0.96), 0.12 * S, Math.cos(ang) * (L.rKeel * 0.96));
        fin.rotation.y = ang;
        animGroup.add(fin);
    }
    finGeo.dispose();

    const moorGeo = new THREE.TorusGeometry(0.075 * S, 0.020 * S, 8, 16);
    const moorRing = markNamedPart(makeMesh('buoy_mooring_ring', moorGeo, matBrass));
    moorRing.position.set(0, 0.11 * S, L.rKeel * 0.96);
    animGroup.add(moorRing);
    moorGeo.dispose();

    // 2. Main Discus Buoyancy Hull & Rubber Fender Bumper
    const hullGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.hullBotY],
        [L.rKeel * 1.12, L.hullBotY],
        [L.rHull * 0.88, L.hullBotY + 0.08 * S],
        [L.rHull * 0.99, L.hullMidY - 0.10 * S],
        [L.rHull, L.hullMidY],
        [L.rHull * 0.98, L.hullMidY + 0.12 * S],
        [L.rHull * 0.84, L.hullTopY - 0.03 * S],
        [L.rDeckCollar * 1.06, L.hullTopY],
        [0, L.hullTopY]
    ], 24));
    const hullMesh = markNamedPart(makeMesh('buoy_main_hull', hullGeo, matHull));
    animGroup.add(hullMesh);
    hullGeo.dispose();

    const fenderGeo = new THREE.TorusGeometry(L.rFender, 0.058 * S, 10, 28);
    fenderGeo.rotateX(Math.PI * 0.5);
    const fenderMesh = markNamedPart(makeMesh('buoy_rubber_fender', fenderGeo, matRubber));
    fenderMesh.position.set(0, L.hullMidY, 0);
    animGroup.add(fenderMesh);
    fenderGeo.dispose();

    // Padeyes / Lifting Lugs on Hull Shoulder
    const lugBaseGeo = makeRoundedBox(0.11 * S, 0.05 * S, 0.11 * S, 0.012 * S, 1, 2.5);
    const lugRingGeo = new THREE.TorusGeometry(0.045 * S, 0.013 * S, 8, 14);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const px = Math.sin(ang) * (L.rHull * 0.78);
        const pz = Math.cos(ang) * (L.rHull * 0.78);
        const lug = makeMesh(`buoy_padeye_base_${i + 1}`, lugBaseGeo, matDark);
        lug.position.set(px, L.hullTopY - 0.015 * S, pz);
        lug.rotation.y = ang;
        const ring = makeMesh(`buoy_padeye_ring_${i + 1}`, lugRingGeo, matBrass);
        ring.position.set(px, L.hullTopY + 0.042 * S, pz);
        ring.rotation.y = ang + Math.PI * 0.5;
        animGroup.add(lug, ring);
    }
    lugBaseGeo.dispose();
    lugRingGeo.dispose();

    // Side Underwater Sensor Ports (Pipe Port Sockets)
    const portGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.03 * S], [0.068 * S, 0.03 * S], [0.068 * S, 0.12 * S], [0, 0.12 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`buoy_sensor_port_${sgn > 0 ? 'l' : 'r'}`, portGeo, matBrass);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rHull * 0.78), L.hullBotY + 0.12 * S, 0);
        animGroup.add(portMesh);
    }
    portGeo.dispose();

    // 3. Deck Collar, Bolts & Central Electronics Instrument Drum
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.hullTopY - 0.02 * S],
        [L.rDeckCollar, L.hullTopY - 0.02 * S],
        [L.rDeckCollar, L.collarTopY - 0.015 * S],
        [L.rDeckCollar * 0.94, L.collarTopY],
        [0, L.collarTopY]
    ], 20));
    const collarMesh = markNamedPart(makeMesh('buoy_deck_collar', collarGeo, matDark));
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const boltGeo = makeRoundedBox(0.036 * S, 0.026 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const bolt = makeMesh(`buoy_collar_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.sin(ang) * (L.rDeckCollar * 0.88), L.collarTopY + 0.008 * S, Math.cos(ang) * (L.rDeckCollar * 0.88));
        bolt.rotation.y = ang;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const drumGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rDrum * 1.65, L.drumH, L.rDrum * 1.55, 0.045 * S, 2, 2.5));
    const drumMesh = markNamedPart(makeMesh('buoy_instrument_drum', drumGeo, matHull));
    drumMesh.position.set(0, L.collarTopY + L.drumH * 0.5 - 0.015 * S, 0);
    animGroup.add(drumMesh);
    drumGeo.dispose();

    // Recessed Front Telemetry Bay (+Z)
    const panelGeo = makeRecessedPanel(0.36 * S, 0.22 * S, 0.055 * S, 0.028 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
    const panelMesh = markNamedPart(makeMesh('buoy_telemetry_panel', panelGeo, matDark));
    panelMesh.position.set(0, L.collarTopY + L.drumH * 0.52, L.rDrum * 0.775 + 0.018 * S);
    animGroup.add(panelMesh);
    panelGeo.dispose();

    const matScreen = makeCanvasDecal('mat_buoy_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1824';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2A4360';
        ctx2d.lineWidth = 4;
        for (let gx = 32; gx < w; gx += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#00E5FF';
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(20, h * 0.65);
        ctx2d.lineTo(w * 0.28, h * 0.42);
        ctx2d.lineTo(w * 0.52, h * 0.58);
        ctx2d.lineTo(w * 0.76, h * 0.26);
        ctx2d.lineTo(w - 20, h * 0.38);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6F1FF';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('METEO-04', 24, 52, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('1013 hPa  14kt', 24, h - 24, w - 48);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('buoy_telemetry_screen', panelMesh, matScreen, [0.29 * S, 0.15 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Rear Maintenance Hatch & Barometer Gauge (-Z for back_34 detail)
    const hatchGeo = makeRoundedBox(0.32 * S, 0.22 * S, 0.045 * S, 0.015 * S, 1, 2.5);
    const hatchMesh = markNamedPart(makeMesh('buoy_rear_hatch', hatchGeo, matDark));
    hatchMesh.position.set(0, L.collarTopY + L.drumH * 0.50, -(L.rDrum * 0.775 + 0.012 * S));
    animGroup.add(hatchMesh);
    hatchGeo.dispose();

    const dialHostGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.088 * S, 0.028 * S], [0.076 * S, 0.036 * S], [0, 0.036 * S]], 16);
    const dialHost = makeMesh('buoy_barometer_housing', dialHostGeo, matBrass);
    dialHost.rotation.x = -Math.PI * 0.5;
    dialHost.position.set(0.08 * S, L.collarTopY + L.drumH * 0.52, -(L.rDrum * 0.775 + 0.030 * S));
    animGroup.add(dialHost);
    dialHostGeo.dispose();

    const matDial = makeCanvasDecal('mat_buoy_barometer', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5F2E8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#222830';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#222830';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22 });
    mountSurfaceDecal('buoy_barometer_dial', dialHost, matDial, [0.132 * S, 0.132 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Asymmetric Weatherproof Junction Box (-X side of drum)
    const jboxGeo = makeRoundedBox(0.11 * S, 0.18 * S, 0.16 * S, 0.018 * S, 1, 2.5);
    const jboxMesh = markNamedPart(makeMesh('buoy_junction_box', jboxGeo, matDark));
    jboxMesh.position.set(-(L.rDrum * 0.825 + 0.032 * S), L.collarTopY + L.drumH * 0.46, 0.04 * S);
    animGroup.add(jboxMesh);
    jboxGeo.dispose();

    // 4. Quad-Legged Lattice Sensor Tower
    const legTopPts = [];
    const legMidPts = [];
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const pBot = [Math.sin(ang) * L.towerBaseR, L.collarTopY - 0.01 * S, Math.cos(ang) * L.towerBaseR];
        const pTop = [Math.sin(ang) * L.towerTopR, L.crownY + 0.01 * S, Math.cos(ang) * L.towerTopR];
        const tMid = (L.midRingY - L.collarTopY) / (L.crownY - L.collarTopY);
        const rMid = L.towerBaseR + (L.towerTopR - L.towerBaseR) * tMid;
        legMidPts.push([Math.sin(ang) * rMid, L.midRingY, Math.cos(ang) * rMid]);
        legTopPts.push(pTop);
        makeStrutBetween(`buoy_mast_leg_${i + 1}`, pBot, pTop, [0.032 * S, 0.026 * S], matFrame, {
            embed: 0.02 * S, radialSeg: 10, parent: animGroup
        });
    }

    // Horizontal Mid-Ring Braces & Diagonal Cross-Braces
    for (let i = 0; i < 4; i++) {
        const next = (i + 1) % 4;
        makeStrutBetween(`buoy_mid_brace_${i + 1}`, legMidPts[i], legMidPts[next], 0.019 * S, matFrame, {
            embed: 0.015 * S, radialSeg: 8, parent: animGroup
        });
        makeStrutBetween(`buoy_diag_brace_${i + 1}`, legMidPts[i], legTopPts[next], 0.014 * S, matDark, {
            embed: 0.015 * S, radialSeg: 8, parent: animGroup
        });
    }

    // Central Conduit Pipe inside Tower
    makeStrutBetween('buoy_central_conduit', [0, L.collarTopY + L.drumH - 0.04 * S, 0], [0, L.crownY + 0.02 * S, 0], 0.038 * S, matDark, {
        embed: 0.02 * S, radialSeg: 10, parent: animGroup
    });

    // 5. Upper Instrument Crown Deck, Safety Guardrail & Radiation Shield
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.crownY - 0.04 * S],
        [L.rCrown, L.crownY - 0.04 * S],
        [L.rCrown, L.crownY + 0.02 * S],
        [L.rCrown * 0.92, L.crownY + 0.04 * S],
        [0, L.crownY + 0.04 * S]
    ], 20));
    const crownMesh = markNamedPart(makeMesh('buoy_crown_deck', crownGeo, matDark));
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const railGeo = new THREE.TorusGeometry(L.rCrown * 0.94, 0.014 * S, 8, 22);
    railGeo.rotateX(Math.PI * 0.5);
    const railMesh = makeMesh('buoy_crown_guardrail', railGeo, matFrame);
    railMesh.position.set(0, L.crownY + 0.16 * S, 0);
    animGroup.add(railMesh);
    railGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const sx = Math.sin(ang) * (L.rCrown * 0.94);
        const sz = Math.cos(ang) * (L.rCrown * 0.94);
        makeStrutBetween(`buoy_guardrail_post_${i + 1}`, [sx, L.crownY + 0.02 * S, sz], [sx, L.crownY + 0.16 * S, sz], 0.013 * S, matFrame, {
            embed: 0.012 * S, radialSeg: 8, parent: animGroup
        });
    }

    // Stacked Louver Temperature / Humidity Radiation Shield (+Z front of crown)
    const shieldGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.068 * S, 0.02 * S], [0.045 * S, 0.032 * S],
        [0.068 * S, 0.052 * S], [0.045 * S, 0.064 * S],
        [0.068 * S, 0.084 * S], [0.045 * S, 0.096 * S],
        [0.065 * S, 0.118 * S], [0, 0.132 * S]
    ], 14);
    const shieldMesh = markNamedPart(makeMesh('buoy_temp_radiation_shield', shieldGeo, matRotor));
    shieldMesh.position.set(0, L.crownY + 0.035 * S, L.rCrown * 0.56);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    // Central Finial Mast & Top Sensor Cross-Arm
    makeStrutBetween('buoy_finial_mast', [0, L.crownY + 0.02 * S, 0], [0, L.beaconBaseY + 0.02 * S, 0], 0.042 * S, matFrame, {
        embed: 0.02 * S, radialSeg: 12, parent: animGroup
    });
    makeStrutBetween('buoy_sensor_cross_arm', [-L.crossArmHalfW, L.crossArmY, 0], [L.crossArmHalfW, L.crossArmY, 0], 0.020 * S, matFrame, {
        embed: 0.015 * S, radialSeg: 10, parent: animGroup
    });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`buoy_sensor_riser_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.crossArmHalfW, L.crossArmY, 0], [sgn * L.crossArmHalfW, L.anemometerY - 0.02 * S, 0], 0.018 * S, matDark, {
            embed: 0.015 * S, radialSeg: 8, parent: animGroup
        });
    }

    // 6. Top Marine Navigation Beacon (Fresnel Lantern + Emissive Core)
    const beaconPedGeo = makeLatheProfile([
        [0, 0], [0.092 * S, 0], [0.092 * S, 0.045 * S], [0.072 * S, 0.07 * S], [0, 0.07 * S]
    ], 14);
    const beaconPed = makeMesh('buoy_beacon_pedestal', beaconPedGeo, matDark);
    beaconPed.position.set(0, L.beaconBaseY, 0);
    animGroup.add(beaconPed);
    beaconPedGeo.dispose();

    const coreGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.048 * S, 0.055 * S], [0.036 * S, 0.115 * S], [0, 0.13 * S]
    ], 12);
    const beaconCore = markNamedPart(makeMesh('buoy_beacon_core', coreGeo, matBeacon, false));
    beaconCore.position.set(0, L.beaconBaseY + 0.065 * S, 0);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
        [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.11 * S], [L.rBeacon * 0.88, 0.175 * S], [L.rBeacon * 0.50, 0.215 * S], [0, 0.225 * S]
    ], 16);
    const beaconDome = markNamedPart(makeMesh('buoy_beacon_dome', domeGeo, matGlass, false));
    beaconDome.position.set(0, L.beaconBaseY + 0.062 * S, 0);
    animGroup.add(beaconDome);
    domeGeo.dispose();

    const capGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.042 * S, 0.028 * S], [0, 0.042 * S]], 12);
    const beaconCap = makeMesh('buoy_beacon_cap', capGeo, matBrass);
    beaconCap.position.set(0, L.beaconBaseY + 0.275 * S, 0);
    animGroup.add(beaconCap);
    capGeo.dispose();

    // 7. Hero Rotary Mechanism #1: Spinning Cup Anemometer (`rotor_pivot` on +X cross-arm)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.crossArmHalfW, L.anemometerY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const anemHubGeo = makeLatheProfile([[0, -0.035 * S], [0.036 * S, -0.035 * S], [0.036 * S, 0.035 * S], [0, 0.048 * S]], 12);
    rotorPivot.add(markNamedPart(makeMesh('buoy_anemometer_hub', anemHubGeo, matRotor)));
    anemHubGeo.dispose();

    const cupGeo = makeLatheProfile([
        [0, 0], [L.rCup * 0.68, 0.008 * S], [L.rCup, 0.026 * S], [L.rCup * 0.94, 0.044 * S],
        [L.rCup * 0.78, 0.044 * S], [L.rCup * 0.72, 0.022 * S], [0, 0.012 * S]
    ], 12);
    for (let c = 0; c < cupCount; c++) {
        const ang = (c / cupCount) * Math.PI * 2;
        const dx = Math.cos(ang);
        const dz = Math.sin(ang);
        makeStrutBetween(`buoy_anem_arm_${c + 1}`, [0, 0.005 * S, 0], [dx * L.rAnemArm, 0.005 * S, dz * L.rAnemArm], 0.008 * S, matRotor, {
            embed: 0.008 * S, radialSeg: 8, parent: rotorPivot
        });
        const cup = makeMesh(`buoy_anem_cup_${c + 1}`, cupGeo, matRotor);
        cup.position.set(dx * L.rAnemArm, 0.005 * S, dz * L.rAnemArm);
        cup.rotation.set(Math.PI * 0.5, -ang, 0);
        rotorPivot.add(cup);
    }
    cupGeo.dispose();

    // 8. Hero Rotary Mechanism #2: Swiveling Aerodynamic Wind Vane (`turret_yaw_pivot` on -X cross-arm)
    const vanePivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [-L.crossArmHalfW, L.vaneY, 0], {
        role: 'wind_vane', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const vaneHubGeo = makeLatheProfile([[0, -0.032 * S], [0.030 * S, -0.032 * S], [0.030 * S, 0.032 * S], [0, 0.042 * S]], 12);
    vanePivot.add(makeMesh('buoy_vane_hub', vaneHubGeo, matRotor));
    vaneHubGeo.dispose();

    makeStrutBetween('buoy_vane_rod', [0, 0.005 * S, -0.14 * S], [0, 0.005 * S, 0.13 * S], 0.008 * S, matRotor, {
        embed: 0.008 * S, radialSeg: 8, parent: vanePivot
    });
    const noseGeo = makeLatheProfile([[0, 0], [0.024 * S, 0.02 * S], [0.022 * S, 0.055 * S], [0, 0.085 * S]], 10);
    noseGeo.rotateX(Math.PI * 0.5);
    const vaneNose = makeMesh('buoy_vane_nose', noseGeo, matBrass);
    vaneNose.position.set(0, 0.005 * S, 0.095 * S);
    vanePivot.add(vaneNose);
    noseGeo.dispose();

    const vaneFinPts = [
        [-0.04 * S, -0.045 * S], [0.06 * S, -0.068 * S], [0.08 * S, 0.072 * S], [-0.04 * S, 0.045 * S]
    ];
    const vaneFinGeo = makeBeveledExtrude(vaneFinPts, 0.012 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 });
    const vaneFin = markNamedPart(makeMesh('buoy_vane_fin', vaneFinGeo, matHull));
    vaneFin.position.set(0, 0.005 * S, -0.115 * S);
    vanePivot.add(vaneFin);
    vaneFinGeo.dispose();

    // 9. Conditional Structure A: Dual Angled Marine Solar Panels (`hasSolarArray`)
    if (hasSolarArray) {
        const matSolar = makeCanvasDecal('mat_buoy_solar_cells', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#13284C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6FA8DC';
            ctx2d.lineWidth = 4;
            for (let x = 0; x <= w; x += w / 4) {
                ctx2d.beginPath(); ctx2d.moveTo(x, 0); ctx2d.lineTo(x, h); ctx2d.stroke();
            }
            for (let y = 0; y <= h; y += h / 6) {
                ctx2d.beginPath(); ctx2d.moveTo(0, y); ctx2d.lineTo(w, y); ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#DCE8F5';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(4, 4, w - 8, h - 8);
        }, { width: 256, height: 384, transparent: false, roughness: 0.16, metalness: 0.25 });

        const panelFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.54 * S, 0.042 * S, 0.012 * S, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const px = sgn * 0.42 * S;
            const py = L.midRingY + 0.08 * S;
            const panel = markNamedPart(makeMesh(`buoy_solar_panel_${sideTag}`, panelFrameGeo, matFrame));
            panel.position.set(px, py, 0);
            panel.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.42);
            animGroup.add(panel);

            mountSurfaceDecal(`buoy_solar_cells_${sideTag}`, panel, matSolar, [0.33 * S, 0.48 * S], {
                face: '+z', surfaceOffset: 0.004 * S, parent: panel
            });

            makeStrutBetween(`buoy_solar_bracket_${sideTag}`, [sgn * 0.25 * S, L.midRingY, 0], [px - sgn * 0.02 * S, py, 0], 0.018 * S, matDark, {
                embed: 0.02 * S, radialSeg: 8, parent: animGroup
            });
        }
        panelFrameGeo.dispose();
    }

    // 10. Conditional Structure B: Octahedral Radar Reflector & Asymmetric VHF Antenna (`hasRadarReflector`)
    if (hasRadarReflector) {
        const refPos = [0.22 * S, L.midRingY + 0.26 * S, -0.34 * S];
        makeStrutBetween('buoy_radar_arm', [0.18 * S, L.midRingY + 0.08 * S, -0.22 * S], refPos, 0.016 * S, matFrame, {
            embed: 0.018 * S, radialSeg: 8, parent: animGroup
        });
        const plateGeo = makeRoundedBox(0.24 * S, 0.24 * S, 0.014 * S, 0.005 * S, 1, 2.5);
        for (let p = 0; p < 3; p++) {
            const plate = makeMesh(`buoy_radar_plate_${p + 1}`, plateGeo, matRotor);
            plate.position.set(refPos[0], refPos[1], refPos[2]);
            if (p === 0) plate.rotation.set(0, 0, Math.PI * 0.25);
            if (p === 1) plate.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.25);
            if (p === 2) plate.rotation.set(0, Math.PI * 0.5, Math.PI * 0.25);
            animGroup.add(plate);
        }
        plateGeo.dispose();

        // Asymmetric VHF / Satellite Whip Antenna on Rear-Left (-X, -Z)
        const antBasePos = [-0.22 * S, L.crownY + 0.02 * S, -0.22 * S];
        const coilGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.032 * S, 0.04 * S], [0.022 * S, 0.08 * S], [0, 0.08 * S]], 10);
        const antCoil = makeMesh('buoy_vhf_coil', coilGeo, matDark);
        antCoil.position.set(antBasePos[0], antBasePos[1], antBasePos[2]);
        animGroup.add(antCoil);
        coilGeo.dispose();

        makeStrutBetween('buoy_vhf_whip', [antBasePos[0], antBasePos[1] + 0.06 * S, antBasePos[2]], [antBasePos[0] - 0.03 * S, L.beaconTopY - 0.04 * S, antBasePos[2] - 0.04 * S], [0.011 * S, 0.005 * S], matFrame, {
            embed: 0.015 * S, radialSeg: 8, parent: animGroup
        });
    }

    // 11. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rHull * 0.78 + 0.12 * S), L.hullBotY + 0.12 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rHull * 0.78 + 0.12 * S, L.hullBotY + 0.12 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_beacon', animGroup, [0, L.beaconBaseY + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([keelMesh, hullMesh, fenderMesh], { name: 'col_buoy_hull', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([drumMesh, crownMesh, beaconDome], { name: 'col_buoy_tower', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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