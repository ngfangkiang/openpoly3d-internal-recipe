// Asset: deep_space_probe | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Octagonal Gold-MLI Deep Space Telemetry Probe (16C_precision_machinery / rotary_mechanism)
// Hierarchy: anim_root -> grounded thruster/4-leg stance + bus + core_pivot + rotor_pivot (360° dish) + solar_l/r_pivot

export const meta = {
    id: 'deep_space_probe',
    name: 'Deep Space Telemetry Probe',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['space', 'probe', 'satellite', 'telemetry', 'dish', 'solar', 'scifi', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gold_voyager', options: ['gold_voyager', 'nasa_ceramic', 'deep_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishDiameter: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.25, step: 0.05 },
        hasSolarArrays: { type: 'boolean', group: 'structure', default: true },
        hasMagBoom: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gold Voyager Explorer', values: { colorway: 'gold_voyager', accentColor: '', dishDiameter: 1.0, hasSolarArrays: true, hasMagBoom: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Orbital Core', values: { colorway: 'nasa_ceramic', accentColor: '', dishDiameter: 0.80, hasSolarArrays: false, hasMagBoom: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep-Space Long Range', values: { colorway: 'gold_voyager', accentColor: '#FF9E2C', dishDiameter: 1.25, hasSolarArrays: true, hasMagBoom: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Stealth Night Telemetry', values: { colorway: 'deep_stealth', accentColor: '#00E5FF', dishDiameter: 1.05, hasSolarArrays: true, hasMagBoom: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ceramic RTG Scout', values: { colorway: 'nasa_ceramic', accentColor: '#00E5FF', dishDiameter: 1.15, hasSolarArrays: false, hasMagBoom: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_comm_satellite', 'lunar_rover_explorer', 'ion_thruster_module', 'deep_space_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gold_voyager', 'nasa_ceramic', 'deep_stealth'], 'gold_voyager');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishDiameter = clamp(options.dishDiameter, 0.78, 1.25, 1.0);
    const hasSolarArrays = options.hasSolarArrays !== undefined ? Boolean(options.hasSolarArrays) : true;
    const hasMagBoom = options.hasMagBoom !== undefined ? Boolean(options.hasMagBoom) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, dishDiameter, hasSolarArrays, hasMagBoom, nightMode, scale: S });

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
        gold_voyager: { bus: '#D4A24C', frame: '#3A414A', dish: '#E8EEF4', brass: '#D4A24C', pad: '#262B33', glow: '#00E5FF' },
        nasa_ceramic: { bus: '#E6ECF2', frame: '#4A5260', dish: '#F2F6FA', brass: '#D4A24C', pad: '#2C323B', glow: '#FF9E2C' },
        deep_stealth: { bus: '#3A414A', frame: '#242933', dish: '#B8C4D0', brass: '#C49A45', pad: '#1C2028', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.gold_voyager;
    const glowHex = resolveHex(accentColor, pal.glow);

    const busH = 0.68 * S;
    const busBotY = 0.54 * S;
    const busTopY = busBotY + busH;
    const busMidY = busBotY + busH * 0.5;
    const rBus = 0.46 * S;
    const rBusFlat = rBus * Math.cos(Math.PI / 8);
    const rDish = 0.54 * dishDiameter * S;
    const dishDepth = 0.22 * dishDiameter * S;
    const slewY = busTopY + 0.14 * S;

    const L = strictLayout({
        S,
        dishDiameter,
        hasSolarArrays,
        hasMagBoom,
        busH,
        busBotY,
        busTopY,
        busMidY,
        rBus,
        rBusFlat,
        rFoot: 0.62 * S,
        rFootPad: 0.105 * S,
        footPadH: 0.065 * S,
        rNozzle: 0.24 * S,
        nozzleBotY: 0.14 * S,
        slewY,
        rDish,
        dishDepth,
        feedY: dishDepth + 0.28 * dishDiameter * S,
        wingY: busMidY + 0.02 * S,
        wingLen: 1.12 * S,
        wingChord: 0.44 * S,
        portY: busBotY + 0.18 * S
    });

    const matBus = makeMat('mat_probe_bus', 'primary_surface', {
        color: pal.bus,
        roughness: colorway === 'gold_voyager' ? 0.32 : 0.42,
        metalness: colorway === 'gold_voyager' ? 0.56 : 0.22,
        hdrMetalness: colorway === 'gold_voyager' ? 0.88 : 0.45,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_probe_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.46,
        hdrMetalness: 0.78,
        microKind: 'carbon_weave'
    });
    const matDish = makeMat('mat_probe_dish', 'metal_hardware', {
        color: pal.dish,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_probe_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matPad = makeMat('mat_probe_pad', 'secondary_trim', {
        color: pal.pad,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_probe_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.58,
        depthWrite: false
    });
    const matGlow = makeMat('mat_probe_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gold_voyager;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_probe_bus) matByName.mat_probe_bus.color.set(p.bus);
        if (matByName.mat_probe_frame) matByName.mat_probe_frame.color.set(p.frame);
        if (matByName.mat_probe_dish) matByName.mat_probe_dish.color.set(p.dish);
        if (matByName.mat_probe_brass) matByName.mat_probe_brass.color.set(p.brass);
        if (matByName.mat_probe_pad) matByName.mat_probe_pad.color.set(p.pad);
        if (matByName.mat_probe_glow) {
            matByName.mat_probe_glow.color.set(g);
            setDayEmissive(matByName.mat_probe_glow, g, 0.30);
            setNightEmissive(matByName.mat_probe_glow, g, 1.55);
        }
    });

    // Helper points for octagonal cross-sections (flat faces on ±X and ±Z)
    const octPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i + 0.5) * (Math.PI / 4);
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return pts;
    };

    // 1. Grounded Ion Propulsion Bell & 4 Shock-Absorber Landing Legs
    const nozzleGeo = makeLatheProfile([
        [0, L.nozzleBotY + 0.06 * S],
        [L.rNozzle * 0.72, L.nozzleBotY + 0.04 * S],
        [L.rNozzle, L.nozzleBotY],
        [L.rNozzle * 0.94, L.nozzleBotY + 0.09 * S],
        [L.rNozzle * 0.62, L.nozzleBotY + 0.25 * S],
        [L.rNozzle * 0.74, L.busBotY + 0.02 * S],
        [0, L.busBotY + 0.02 * S]
    ], 16);
    const nozzleMesh = markNamedPart(makeMesh('probe_ion_thruster', nozzleGeo, matFrame));
    animGroup.add(nozzleMesh);

    const ionRingGeo = new THREE.TorusGeometry(L.rNozzle * 0.76, 0.024 * S, 8, 16);
    ionRingGeo.rotateX(Math.PI * 0.5);
    const ionRing = makeMesh('probe_ion_emitter', ionRingGeo, matGlow, false);
    ionRing.position.set(0, L.nozzleBotY + 0.035 * S, 0);
    animGroup.add(ionRing);
    ionRingGeo.dispose();

    const lowerRingGeo = makeBeveledExtrude(octPts(L.rBus * 0.86), 0.11 * S, 0.016 * S, { axis: 'y', bevelSegments: 2 });
    const lowerRing = makeMesh('probe_lower_avionics_ring', lowerRingGeo, matFrame);
    lowerRing.position.set(0, L.busBotY - 0.04 * S, 0);
    animGroup.add(lowerRing);

    const padGeo = makeLatheProfile([
        [0, 0],
        [L.rFootPad, 0],
        [L.rFootPad * 0.96, L.footPadH * 0.55],
        [L.rFootPad * 0.68, L.footPadH],
        [0, L.footPadH]
    ], 12);
    const knuckleGeo = makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.018 * S, 1, 2.5);
    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let i = 0; i < legAngles.length; i++) {
        const ang = legAngles[i];
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const fx = cx * L.rFoot;
        const fz = cz * L.rFoot;
        const pad = makeMesh(`probe_footpad_${i + 1}`, padGeo, matPad);
        pad.position.set(fx, 0, fz);
        animGroup.add(pad);

        const knuckle = makeMesh(`probe_leg_knuckle_${i + 1}`, knuckleGeo, matBrass);
        knuckle.position.set(cx * L.rBus * 0.92, L.busBotY + 0.14 * S, cz * L.rBus * 0.92);
        knuckle.rotation.y = -ang;
        animGroup.add(knuckle);

        makeStrutBetween(
            `probe_leg_main_strut_${i + 1}`,
            [cx * L.rBus * 0.88, L.busBotY + 0.14 * S, cz * L.rBus * 0.88],
            [fx, L.footPadH * 0.72, fz],
            [0.028 * S, 0.022 * S],
            matFrame,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `probe_leg_brace_strut_${i + 1}`,
            [cx * L.rBus * 0.70, L.busBotY - 0.02 * S, cz * L.rBus * 0.70],
            [fx * 0.82, L.footPadH + 0.14 * S, fz * 0.82],
            [0.019 * S, 0.019 * S],
            matBrass,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }
    padGeo.dispose();
    knuckleGeo.dispose();

    // 2. Primary Octagonal MLI Avionics Bus
    const busGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rBus), L.busH, 0.028 * S, { axis: 'y', bevelSegments: 2 }));
    const busMesh = markNamedPart(makeMesh('probe_main_bus', busGeo, matBus));
    busMesh.position.set(0, L.busMidY, 0);
    animGroup.add(busMesh);

    const collarGeo = makeBeveledExtrude(octPts(L.rBus + 0.024 * S), 0.056 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 });
    const botCollar = makeMesh('probe_bus_collar_bot', collarGeo, matFrame);
    botCollar.position.set(0, L.busBotY + 0.032 * S, 0);
    const topCollar = makeMesh('probe_bus_collar_top', collarGeo, matFrame);
    topCollar.position.set(0, L.busTopY - 0.032 * S, 0);
    animGroup.add(botCollar, topCollar);
    collarGeo.dispose();

    // Chunky corner hardware bolts on top deck
    const boltGeo = makeRoundedBox(0.044 * S, 0.030 * S, 0.044 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = (i + 0.5) * (Math.PI / 2);
        const bolt = makeMesh(`probe_deck_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.cos(a) * L.rBus * 0.82, L.busTopY + 0.012 * S, Math.sin(a) * L.rBus * 0.82);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 3. Front (+Z) Recessed Telemetry & Star-Tracker Bay + core_pivot
    const frontBayD = 0.09 * S;
    const frontBay = markNamedPart(makeMesh(
        'probe_telemetry_bay',
        makeRecessedPanel(0.32 * S, 0.44 * S, frontBayD, 0.036 * S, 0.032 * S, 0.010 * S, { upAxis: '+z' }),
        matFrame
    ));
    frontBay.position.set(0, L.busMidY, L.rBusFlat + frontBayD * 0.42);
    animGroup.add(frontBay);

    const matScreen = makeCanvasDecal('mat_probe_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E3448';
        ctx2d.lineWidth = 3;
        for (let gx = 32; gx < w; gx += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
        }
        for (let gy = 32; gy < h; gy += 40) {
            ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.54, w * 0.34, h * 0.24, -0.22, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.54, 14, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#E8F4FF';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('PROBE-09 // DEEP', 22, 42, w - 44);
    }, {
        width: 256,
        height: 192,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    mountSurfaceDecal('probe_telemetry_display', frontBay, matScreen, [0.22 * S, 0.16 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.032 * S,
        offsetUV: [0, 0.085 * S],
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // Star-tracker optical core (energy_core contract)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.busMidY - 0.105 * S, L.rBusFlat + frontBayD * 0.68], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const opticsBarrelGeo = makeLatheProfile([
        [0, -0.02 * S],
        [0.082 * S, -0.02 * S],
        [0.082 * S, 0.045 * S],
        [0.068 * S, 0.068 * S],
        [0.056 * S, 0.068 * S],
        [0.056 * S, 0.022 * S],
        [0, 0.022 * S]
    ], 14);
    opticsBarrelGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('probe_star_tracker_barrel', opticsBarrelGeo, matBrass));
    opticsBarrelGeo.dispose();

    const coreLens = makeMesh('probe_optical_core', new THREE.SphereGeometry(0.046 * S, 12, 10), matGlow, false);
    coreLens.position.set(0, 0, 0.028 * S);
    const outerGlass = makeMesh('probe_optical_glass', new THREE.SphereGeometry(0.056 * S, 12, 10), matGlass, false);
    outerGlass.position.set(0, 0, 0.036 * S);
    corePivot.add(coreLens, outerGlass);

    // 4. Rear (-Z) Thermal Radiator, Hydrazine Tanks & Circular Pressure Dial
    const rearBayD = 0.08 * S;
    const rearBay = markNamedPart(makeMesh(
        'probe_rear_radiator',
        makeRecessedPanel(0.32 * S, 0.44 * S, rearBayD, 0.034 * S, 0.028 * S, 0.010 * S, { upAxis: '-z' }),
        matFrame
    ));
    rearBay.position.set(0, L.busMidY, -(L.rBusFlat + rearBayD * 0.40));
    animGroup.add(rearBay);

    const louverGeo = makeRoundedBox(0.24 * S, 0.026 * S, 0.052 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const louver = makeMesh(`probe_rear_louver_${f + 1}`, louverGeo, matDish);
        louver.position.set(0, L.busBotY + 0.16 * S + f * 0.072 * S, -(L.rBusFlat + 0.056 * S));
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const dialGeo = makeLatheProfile([
        [0, 0],
        [0.078 * S, 0],
        [0.078 * S, 0.028 * S],
        [0.068 * S, 0.034 * S],
        [0, 0.034 * S]
    ], 14);
    dialGeo.rotateX(-Math.PI * 0.5);
    const rearDial = makeMesh('probe_rear_gauge_bezel', dialGeo, matBrass);
    rearDial.position.set(0, L.busTopY - 0.15 * S, -(L.rBusFlat + 0.062 * S));
    animGroup.add(rearDial);
    dialGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_probe_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141A24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: '#FF9E2C',
        dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF9E2C',
        nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('probe_rear_pressure_gauge', rearDial, matDialDecal, [0.12 * S, 0.12 * S], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // Twin spherical hydrazine fuel tanks on rear diagonal facets
    const tankGeo = makeLatheProfile([
        [0, -0.095 * S],
        [0.068 * S, -0.072 * S],
        [0.098 * S, 0],
        [0.068 * S, 0.072 * S],
        [0, 0.095 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tank = makeMesh(`probe_fuel_tank_${sgn > 0 ? 'l' : 'r'}`, tankGeo, matBrass);
        tank.position.set(sgn * 0.36 * S, L.busBotY + 0.22 * S, -0.35 * S);
        animGroup.add(tank);
        makeStrutBetween(
            `probe_tank_bracket_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.28 * S, L.busBotY + 0.22 * S, -0.26 * S],
            [sgn * 0.36 * S, L.busBotY + 0.22 * S, -0.35 * S],
            0.022 * S,
            matFrame,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }
    tankGeo.dispose();

    // Side Umbilical Docking Flanges (±X, matching port_a & port_b)
    const portGeo = makeLatheProfile([
        [0, 0],
        [0.088 * S, 0],
        [0.088 * S, 0.032 * S],
        [0.064 * S, 0.032 * S],
        [0.064 * S, 0.095 * S],
        [0, 0.095 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`probe_umbilical_port_${sgn > 0 ? 'l' : 'r'}`, portGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rBusFlat - 0.01 * S), L.portY, 0);
        animGroup.add(port);
    }
    portGeo.dispose();

    // 5. Top Rotary High-Gain Parabolic Dish (rotor_pivot, 360° Y-spin, zero sweep clip)
    const slewPedestalGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.22 * S, 0.06 * S],
        [0.16 * S, 0.14 * S],
        [0, 0.14 * S]
    ], 16);
    const slewPedestal = makeMesh('probe_slew_pedestal', slewPedestalGeo, matFrame);
    slewPedestal.position.set(0, L.busTopY - 0.01 * S, 0);
    animGroup.add(slewPedestal);
    slewPedestalGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.slewY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.02 * S],
        [0.17 * S, -0.02 * S],
        [0.15 * S, 0.06 * S],
        [0.11 * S, 0.10 * S],
        [0, 0.10 * S]
    ], 16);
    const dishHub = makeMesh('probe_dish_hub', hubGeo, matBrass);
    rotorPivot.add(dishHub);
    hubGeo.dispose();

    const dishBaseY = 0.07 * S;
    const dishThick = 0.026 * S;
    const dishGeo = makeLatheProfile([
        [0, dishBaseY],
        [L.rDish * 0.25, dishBaseY + L.dishDepth * 0.07],
        [L.rDish * 0.55, dishBaseY + L.dishDepth * 0.30],
        [L.rDish * 0.82, dishBaseY + L.dishDepth * 0.67],
        [L.rDish, dishBaseY + L.dishDepth],
        [L.rDish * 0.96, dishBaseY + L.dishDepth + dishThick],
        [L.rDish * 0.78, dishBaseY + L.dishDepth * 0.67 + dishThick],
        [L.rDish * 0.50, dishBaseY + L.dishDepth * 0.30 + dishThick],
        [L.rDish * 0.22, dishBaseY + L.dishDepth * 0.07 + dishThick],
        [0, dishBaseY + dishThick]
    ], 24);
    const dishMesh = markNamedPart(makeMesh('probe_high_gain_dish', dishGeo, matDish));
    rotorPivot.add(dishMesh);

    // 6 radial underside stiffening ribs for back/low-angle detail
    const ribGeo = makeRoundedBox(0.024 * S, 0.042 * S, L.rDish * 0.72, 0.006 * S, 1, 2.5);
    for (let r = 0; r < 6; r++) {
        const a = (r * Math.PI) / 3;
        const rib = makeMesh(`probe_dish_rib_${r + 1}`, ribGeo, matBrass);
        rib.position.set(Math.sin(a) * L.rDish * 0.42, dishBaseY + L.dishDepth * 0.22, Math.cos(a) * L.rDish * 0.42);
        rib.rotation.y = a;
        rib.rotation.x = -0.34;
        rotorPivot.add(rib);
    }
    ribGeo.dispose();

    // Tripod feed-horn struts & focal telemetry beacon
    for (let t = 0; t < 3; t++) {
        const a = (t * Math.PI * 2) / 3;
        makeStrutBetween(
            `probe_feed_strut_${t + 1}`,
            [Math.cos(a) * L.rDish * 0.82, dishBaseY + L.dishDepth * 0.72, Math.sin(a) * L.rDish * 0.82],
            [0, dishBaseY + L.feedY, 0],
            0.015 * S,
            matBrass,
            { embed: 0.02 * S, radialSeg: 8, parent: rotorPivot }
        );
    }
    const feedGeo = makeLatheProfile([
        [0, -0.055 * S],
        [0.068 * S, -0.040 * S],
        [0.050 * S, 0.028 * S],
        [0.032 * S, 0.068 * S],
        [0, 0.068 * S]
    ], 14);
    const feedHorn = markNamedPart(makeMesh('probe_feed_horn', feedGeo, matBrass));
    feedHorn.position.set(0, dishBaseY + L.feedY, 0);
    rotorPivot.add(feedHorn);
    feedGeo.dispose();

    const topBeacon = makeMesh('probe_top_beacon', new THREE.SphereGeometry(0.038 * S, 10, 8), matGlow, false);
    topBeacon.position.set(0, dishBaseY + L.feedY + 0.082 * S, 0);
    rotorPivot.add(topBeacon);

    // 6. Dual Articulated Solar Array Wings (Structure Knob: hasSolarArrays)
    const solarPivots = [];
    if (L.hasSolarArrays) {
        const matSolarCell = makeCanvasDecal('mat_probe_solar_cells', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#132446';
            ctx2d.fillRect(0, 0, w, h);
            const cols = 8;
            const rows = 4;
            const cw = w / cols;
            const ch = h / rows;
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    ctx2d.fillStyle = (r + c) % 2 === 0 ? '#18305E' : '#152A52';
                    ctx2d.fillRect(c * cw + 3, r * ch + 3, cw - 6, ch - 6);
                }
            }
            ctx2d.strokeStyle = '#9BB8D8';
            ctx2d.lineWidth = 3;
            for (let c = 1; c < cols; c++) {
                ctx2d.beginPath(); ctx2d.moveTo(c * cw, 0); ctx2d.lineTo(c * cw, h); ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 4;
            for (let r = 1; r < rows; r++) {
                ctx2d.beginPath(); ctx2d.moveTo(0, r * ch); ctx2d.lineTo(w, r * ch); ctx2d.stroke();
            }
        }, { width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.35 });

        const yokeGeo = makeRoundedBox(0.11 * S, 0.12 * S, 0.16 * S, 0.02 * S, 1, 2.5);
        const panelW = L.wingLen * 0.44;
        const panelFrameGeo = makeRoundedBox(panelW, 0.034 * S, L.wingChord, 0.008 * S, 1, 2.6);

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const yoke = makeMesh(`probe_solar_yoke_${side}`, yokeGeo, matFrame);
            yoke.position.set(sgn * (L.rBusFlat + 0.025 * S), L.wingY, 0);
            animGroup.add(yoke);

            const wingPivot = markNamedPart(mountPivotAtLocal(`solar_${side}_pivot`, animGroup, [sgn * (L.rBusFlat + 0.075 * S), L.wingY, 0], {
                role: 'solar_wing',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: { z: sgn > 0 ? [-55, 45] : [-45, 55] }
            }));
            solarPivots.push({ side, pivot: wingPivot });

            const wingHost = makeOffsetGroup(wingPivot, `solar_${side}_offset`, { rot: [0.22, 0, 0] });
            makeStrutBetween(
                `probe_solar_boom_${side}`,
                [0, 0, 0],
                [sgn * L.wingLen, 0, 0],
                0.022 * S,
                matBrass,
                { embed: 0.02 * S, radialSeg: 8, parent: wingHost }
            );

            for (let seg = 0; seg < 2; seg++) {
                const segCenterX = sgn * (0.14 * S + panelW * 0.5 + seg * (panelW + 0.055 * S));
                const panel = makeMesh(`probe_solar_panel_${side}_${seg + 1}`, panelFrameGeo, matFrame);
                panel.position.set(segCenterX, 0, 0);
                wingHost.add(panel);
                mountSurfaceDecal(`probe_solar_cells_${side}_${seg + 1}`, panel, matSolarCell, [panelW * 0.90, L.wingChord * 0.88], {
                    face: '+y',
                    surfaceOffset: 0.0045 * S,
                    parent: wingHost
                });
            }

            const tipLed = makeMesh(`probe_solar_tip_${side}`, new THREE.SphereGeometry(0.026 * S, 8, 6), matGlow, false);
            tipLed.position.set(sgn * (L.wingLen + 0.015 * S), 0, 0);
            wingHost.add(tipLed);
        }
        yokeGeo.dispose();
        panelFrameGeo.dispose();
    }

    // 7. Asymmetric Hero Accents: RTG Nuclear Battery & Magnetometer Boom (Structure Knob: hasMagBoom)
    if (L.hasMagBoom) {
        // Rear-right (-X, -Z) angled RTG finned canister (strictly below slewY)
        const rtgOrigin = [-0.56 * S, L.busBotY + 0.24 * S, -0.44 * S];
        makeStrutBetween('probe_rtg_pylon', [-0.30 * S, L.busBotY + 0.28 * S, -0.26 * S], rtgOrigin, 0.026 * S, matFrame, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });

        const rtgGroup = makeOffsetGroup(animGroup, 'probe_rtg_assembly', { rot: [0.35, -0.68, 0.42], pos: rtgOrigin });
        const rtgGeo = makeLatheProfile([
            [0, -0.18 * S],
            [0.088 * S, -0.16 * S],
            [0.095 * S, 0.14 * S],
            [0.072 * S, 0.18 * S],
            [0, 0.18 * S]
        ], 12);
        rtgGroup.add(markNamedPart(makeMesh('probe_rtg_canister', rtgGeo, matFrame)));
        rtgGeo.dispose();

        const rtgFinGeo = makeRoundedBox(0.018 * S, 0.28 * S, 0.055 * S, 0.004 * S, 1, 2.5);
        for (let k = 0; k < 4; k++) {
            const a = (k * Math.PI) / 2;
            const fin = makeMesh(`probe_rtg_fin_${k + 1}`, rtgFinGeo, matBrass);
            fin.position.set(Math.sin(a) * 0.105 * S, 0, Math.cos(a) * 0.105 * S);
            fin.rotation.y = a;
            rtgGroup.add(fin);
        }
        rtgFinGeo.dispose();

        // Rear-left (+X, -Z) twin-strut magnetometer sensor boom (strictly below slewY)
        const magEnd = [0.74 * S, L.busTopY - 0.16 * S, -0.58 * S];
        makeStrutBetween('probe_mag_strut_upper', [0.32 * S, L.busTopY - 0.10 * S, -0.26 * S], magEnd, 0.015 * S, matBrass, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween('probe_mag_strut_lower', [0.32 * S, L.busTopY - 0.24 * S, -0.26 * S], magEnd, 0.015 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });

        const magPodGeo = makeLatheProfile([
            [0, -0.075 * S],
            [0.064 * S, -0.048 * S],
            [0.076 * S, 0],
            [0.064 * S, 0.048 * S],
            [0, 0.075 * S]
        ], 12);
        const magPod = markNamedPart(makeMesh('probe_magnetometer_pod', magPodGeo, matDish));
        magPod.position.set(magEnd[0], magEnd[1], magEnd[2]);
        animGroup.add(magPod);
        magPodGeo.dispose();

        const magLed = makeMesh('probe_mag_beacon', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
        magLed.position.set(magEnd[0], magEnd[1] + 0.082 * S, magEnd[2]);
        animGroup.add(magLed);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rBusFlat + 0.085 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rBusFlat + 0.085 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, L.nozzleBotY, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([busMesh, nozzleMesh], { name: 'col_probe_chassis', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_probe_dish', type: 'capsule', parentNode: rotorPivot, axis: 'y', layer: 'mechanism' });
    for (const sp of solarPivots) {
        addAutoCollider(sp.pivot, { name: `col_solar_${sp.side}`, type: 'box', parentNode: sp.pivot, layer: 'mechanism' });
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