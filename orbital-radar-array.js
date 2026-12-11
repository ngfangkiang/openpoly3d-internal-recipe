// Asset: orbital_radar_array | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (360° Yaw + Elevation Pitch + Feed Rotor)
export const meta = {
    id: 'orbital_radar_array',
    name: 'Orbital Radar Array',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'radar_scanner'],
    sceneTags: ['radar', 'array', 'dish', 'space', 'telemetry', 'machinery', 'scanner', 'orbital'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'tactical_olive', 'deep_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ribCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        elevationDeg: { type: 'number', group: 'proportion', default: 24, min: 12, max: 48, step: 6 },
        hasAuxArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White Scanner', values: { colorway: 'orbital_white', accentColor: '', ribCount: 8, elevationDeg: 24, hasAuxArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Dish', values: { colorway: 'tactical_olive', accentColor: '', ribCount: 6, elevationDeg: 18, hasAuxArray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep Space Heavy Array', values: { colorway: 'deep_cobalt', accentColor: '', ribCount: 12, elevationDeg: 36, hasAuxArray: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Sweep', values: { colorway: 'orbital_white', accentColor: '#00E5FF', ribCount: 8, elevationDeg: 30, hasAuxArray: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low-Profile Clean Dish', values: { colorway: 'deep_cobalt', accentColor: '#FF9E2C', ribCount: 10, elevationDeg: 12, hasAuxArray: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['space_comm_relay_tower', 'orbital_solar_tracker', 'lunar_habitat_airlock', 'deep_space_rover'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeStrutBetween, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, buildTelescopingPiston,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'tactical_olive', 'deep_cobalt'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ribCount = clampInt(options.ribCount, 6, 12, 8);
    const elevationDeg = clamp(options.elevationDeg, 12, 48, 24);
    const hasAuxArray = options.hasAuxArray !== undefined ? Boolean(options.hasAuxArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ribCount, elevationDeg, hasAuxArray, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { housing: '#DCE4EC', frame: '#3A414A', dish: '#C2CDD8', brass: '#D4A24C', base: '#2B303A', glow: '#00E5FF' },
        tactical_olive: { housing: '#4F5E4B', frame: '#2E343B', dish: '#9AA69A', brass: '#C89B45', base: '#25292E', glow: '#FF9E2C' },
        deep_cobalt: { housing: '#2F5C9E', frame: '#2C3340', dish: '#B8C4D0', brass: '#D4A24C', base: '#212630', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        ribCount,
        elevationRad: (elevationDeg * Math.PI) / 180,
        baseH: 0.22 * S,
        rBase: 0.96 * S,
        pedestalH: 0.86 * S,
        rPedestal: 0.48 * S,
        slewY: 1.08 * S,
        rSlew: 0.52 * S,
        trunnionLocalY: 0.76 * S,
        yokeHalfW: 0.40 * S,
        rDish: 0.72 * S,
        dishDepth: 0.28 * S,
        dishOffsetZ: 0.14 * S,
        focalZ: 0.76 * S,
        portY: 0.52 * S
    });

    const matBase = makeMat('mat_radar_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_radar_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_radar_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82, aoAxis: 'radial_y'
    });
    const matDish = makeMat('mat_radar_dish', 'metal_hardware', {
        color: pal.dish, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_radar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matFeedRotor = makeMat('mat_radar_feed_rotor', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_radar_rubber', 'secondary_trim', {
        color: '#22262E', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_radar_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_radar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_radar_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1620';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.52;
        const rMax = w * 0.38;
        ctx2d.strokeStyle = '#1F5C6E';
        ctx2d.lineWidth = 4;
        for (const frac of [0.33, 0.66, 1.0]) {
            ctx2d.beginPath(); ctx2d.arc(cx, cy, rMax * frac, 0, Math.PI * 2); ctx2d.stroke();
        }
        ctx2d.beginPath();
        ctx2d.moveTo(cx - rMax, cy); ctx2d.lineTo(cx + rMax, cy);
        ctx2d.moveTo(cx, cy - rMax); ctx2d.lineTo(cx, cy + rMax);
        ctx2d.stroke();
        ctx2d.fillStyle = 'rgba(0, 229, 255, 0.28)';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.arc(cx, cy, rMax, -Math.PI * 0.38, -Math.PI * 0.08);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + Math.cos(-Math.PI * 0.08) * rMax, cy + Math.sin(-Math.PI * 0.08) * rMax);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath(); ctx2d.arc(cx + rMax * 0.45, cy - rMax * 0.32, 9, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.beginPath(); ctx2d.arc(cx - rMax * 0.52, cy + rMax * 0.24, 7, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#8FD3F4';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('ORBITAL TRACK', 24, 42, w - 48);
    }, {
        width: 512, height: 512, transparent: false, roughness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matDial = makeCanvasDecal('mat_radar_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx2d.strokeStyle = i % 3 === 0 ? glowHex : '#8A96A4';
            ctx2d.lineWidth = i % 3 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * w * 0.30);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.39, cy + Math.sin(a) * w * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + w * 0.26, cy - w * 0.18); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_radar_housing) matByName.mat_radar_housing.color.set(p.housing);
        if (matByName.mat_radar_frame) matByName.mat_radar_frame.color.set(p.frame);
        if (matByName.mat_radar_dish) matByName.mat_radar_dish.color.set(p.dish);
        if (matByName.mat_radar_brass) matByName.mat_radar_brass.color.set(p.brass);
        if (matByName.mat_radar_feed_rotor) matByName.mat_radar_feed_rotor.color.set(p.brass);
        if (matByName.mat_radar_base) matByName.mat_radar_base.color.set(p.base);
        if (matByName.mat_radar_glow) {
            matByName.mat_radar_glow.color.set(g);
            setDayEmissive(matByName.mat_radar_glow, g, 0.30);
            setNightEmissive(matByName.mat_radar_glow, g, 1.55);
        }
        if (matByName.mat_radar_screen) {
            setDayEmissive(matByName.mat_radar_screen, g, 0.35);
            setNightEmissive(matByName.mat_radar_screen, g, 1.25);
        }
        if (matByName.mat_radar_dial) {
            setDayEmissive(matByName.mat_radar_dial, g, 0.22);
            setNightEmissive(matByName.mat_radar_dial, g, 1.05);
        }
    });

    // ---- 1. Static Octagonal Concrete Plinth & Pedestal ----
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rBase, Math.sin(a) * L.rBase]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseH, 0.025 * S, { axis: 'y', bevelSegments: 2 }));
    const plinthBase = markNamedPart(makeMesh('radar_plinth_base', plinthGeo, matBase));
    plinthBase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinthBase);
    plinthGeo.dispose();

    const anchorBoltGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.03 * S], [0.038 * S, 0.048 * S], [0, 0.048 * S]], 6);
    const padGeo = makeRoundedBox(0.24 * S, 0.04 * S, 0.16 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const bx = Math.cos(a) * (L.rBase * 0.78);
        const bz = Math.sin(a) * (L.rBase * 0.78);
        const pad = makeMesh(`radar_foot_pad_${i + 1}`, padGeo, matRubber);
        pad.position.set(bx, L.baseH + 0.012 * S, bz);
        pad.rotation.y = -a + Math.PI * 0.5;
        const bolt = makeMesh(`radar_anchor_bolt_${i + 1}`, anchorBoltGeo, matBrass);
        bolt.position.set(bx, L.baseH + 0.028 * S, bz);
        animGroup.add(pad, bolt);
    }
    anchorBoltGeo.dispose();
    padGeo.dispose();

    const pedSeg = lodSeg(20, 12);
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.64 * S, 0], [0.64 * S, 0.10 * S], [0.54 * S, 0.18 * S],
        [L.rPedestal, 0.24 * S], [L.rPedestal, 0.74 * S], [0.55 * S, 0.80 * S],
        [0.55 * S, L.pedestalH], [0, L.pedestalH]
    ], pedSeg));
    const pedestal = markNamedPart(makeMesh('radar_pedestal_column', pedGeo, matHousing));
    pedestal.position.set(0, L.baseH - 0.01 * S, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    // Front recessed telemetry console (+Z)
    const consoleGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, 0.44 * S, 0.18 * S, 0.045 * S, 0.04 * S, 0.015 * S, { upAxis: '+z' }));
    const frontConsole = markNamedPart(makeMesh('radar_telemetry_console', consoleGeo, matFrame));
    frontConsole.position.set(0, L.baseH + 0.42 * S, L.rPedestal + 0.05 * S);
    animGroup.add(frontConsole);
    consoleGeo.dispose();

    const screenBacking = makeMesh('radar_screen_backing', makeRoundedBox(0.35 * S, 0.33 * S, 0.02 * S, 0.006 * S, 1, 2.5), matBase);
    screenBacking.position.set(0, L.baseH + 0.42 * S, L.rPedestal + 0.10 * S);
    animGroup.add(screenBacking);
    mountSurfaceDecal('radar_ppi_screen', screenBacking, matScreen, [0.33 * S, 0.31 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const screenGlass = makeMesh('radar_screen_glass', makeRoundedBox(0.36 * S, 0.34 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlass, false);
    screenGlass.position.set(0, L.baseH + 0.42 * S, L.rPedestal + 0.125 * S);
    animGroup.add(screenGlass);

    // Back maintenance hatch & cooling fins (-Z)
    const backHatchGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.44 * S, 0.48 * S, 0.14 * S, 0.04 * S, 0.03 * S, 0.014 * S, { upAxis: '-z' }));
    const backHatch = markNamedPart(makeMesh('radar_rear_service_bay', backHatchGeo, matFrame));
    backHatch.position.set(0, L.baseH + 0.42 * S, -(L.rPedestal + 0.04 * S));
    animGroup.add(backHatch);
    backHatchGeo.dispose();

    const rearFinGeo = makeRoundedBox(0.32 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`radar_rear_louver_${i + 1}`, rearFinGeo, matDish);
        fin.position.set(0, L.baseH + 0.28 * S + i * 0.095 * S, -(L.rPedestal + 0.10 * S));
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    // Side pipe flange ports (±X, outside yaw sweep)
    const flangeGeo = makeLatheProfile([
        [0.08 * S, 0], [0.15 * S, 0], [0.15 * S, 0.036 * S],
        [0.115 * S, 0.036 * S], [0.115 * S, 0.18 * S], [0.08 * S, 0.18 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`radar_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPedestal - 0.02 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Hero Asymmetry: Low-profile auxiliary power transformer cabinet on -X/+Z plinth corner (strictly below slewY)
    const txBox = markNamedPart(makeMesh('radar_aux_transformer', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.48 * S, 0.34 * S, 0.028 * S, 2, 2.5)), matHousing));
    txBox.position.set(-0.56 * S, L.baseH + 0.23 * S, 0.34 * S);
    animGroup.add(txBox);

    const dialPodGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.085 * S, 0.045 * S], [0.072 * S, 0.052 * S], [0, 0.052 * S]], 14);
    dialPodGeo.rotateX(Math.PI * 0.5);
    const dialPod = makeMesh('radar_pressure_dial_housing', dialPodGeo, matBrass);
    dialPod.position.set(-0.56 * S, L.baseH + 0.34 * S, 0.505 * S);
    animGroup.add(dialPod);
    dialPodGeo.dispose();
    mountSurfaceDecal('radar_pressure_dial', dialPod, matDial, [0.13 * S, 0.13 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const conduitGeo = makeTaperedTube([
        [-0.44 * S, L.baseH + 0.42 * S, 0.34 * S],
        [-0.38 * S, L.baseH + 0.52 * S, 0.26 * S],
        [-0.36 * S, L.baseH + 0.52 * S, 0.12 * S]
    ], 0.026 * S, 10, 8);
    animGroup.add(makeMesh('radar_power_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    // ---- 2. 360° Yaw Turntable & Yoke (`turret_yaw_pivot`) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(24, L.rSlew, L.rSlew * 0.90, 0.48), 0.075 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewGear = markNamedPart(makeMesh('radar_slew_ring_gear', slewGearGeo, matBrass));
    slewGear.position.set(0, 0.03 * S, 0);
    turretYawPivot.add(slewGear);
    slewGearGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.06 * S], [0.49 * S, 0.06 * S], [0.51 * S, 0.12 * S],
        [0.46 * S, 0.18 * S], [0, 0.18 * S]
    ], pedSeg));
    const turretDeck = markNamedPart(makeMesh('radar_turntable_deck', deckGeo, matFrame));
    turretYawPivot.add(turretDeck);
    deckGeo.dispose();

    // Rear counterweight & cooling pack on turntable (-Z)
    const counterWt = markNamedPart(makeMesh('radar_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.32 * S, 0.035 * S, 2, 2.5)), matHousing));
    counterWt.position.set(0, 0.33 * S, -0.34 * S);
    turretYawPivot.add(counterWt);

    const beaconBase = makeMesh('radar_beacon_collar', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.035 * S], [0.052 * S, 0.05 * S], [0, 0.05 * S]], 10), matFrame);
    beaconBase.position.set(0.18 * S, 0.49 * S, -0.34 * S);
    const beaconCore = makeMesh('radar_beacon_bulb', new THREE.SphereGeometry(0.044 * S, 10, 8), matGlow, false);
    beaconCore.position.set(0.18 * S, 0.555 * S, -0.34 * S);
    const beaconDome = makeMesh('radar_beacon_dome', new THREE.SphereGeometry(0.058 * S, 12, 8), matGlass, false);
    beaconDome.position.set(0.18 * S, 0.555 * S, -0.34 * S);
    turretYawPivot.add(beaconBase, beaconCore, beaconDome);

    // Sculpted twin U-yoke trunnion arms (±X)
    const yokeArmPts = [
        [-0.14 * S, 0], [0.16 * S, 0], [0.12 * S, L.trunnionLocalY - 0.10 * S],
        [0.08 * S, L.trunnionLocalY + 0.06 * S], [-0.08 * S, L.trunnionLocalY + 0.06 * S],
        [-0.14 * S, L.trunnionLocalY - 0.10 * S]
    ];
    const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokeArmPts, 0.11 * S, 0.018 * S, { axis: 'x', bevelSegments: 2 }));
    const trunnionCapGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S], [0.075 * S, 0.075 * S], [0, 0.075 * S]], 12);
    for (const sgn of [-1, 1]) {
        const arm = markNamedPart(makeMesh(`radar_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, yokeArmGeo, matFrame));
        arm.position.set(sgn * L.yokeHalfW, 0.14 * S, 0);
        turretYawPivot.add(arm);

        const cap = makeMesh(`radar_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, trunnionCapGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfW + 0.045 * S), L.trunnionLocalY, 0);
        turretYawPivot.add(cap);
    }
    yokeArmGeo.dispose();
    trunnionCapGeo.dispose();

    // ---- 3. Dish Elevation Assembly (`barrel_pitch_pivot` -> `dish_pitch_offset`) ----
    const pitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-48, 12] }
    }));
    const dishPitchOffset = makeOffsetGroup(pitchPivot, 'dish_pitch_offset', { rot: [-L.elevationRad, 0, 0] });

    // Cross-axle & dish cradle hub
    const axleGeo = makeLatheProfile([[0, -L.yokeHalfW], [0.075 * S, -L.yokeHalfW], [0.075 * S, L.yokeHalfW], [0, L.yokeHalfW]], 12);
    axleGeo.rotateZ(Math.PI * 0.5);
    dishPitchOffset.add(makeMesh('radar_elevation_axle', axleGeo, matBrass));
    axleGeo.dispose();

    const cradleHub = markNamedPart(makeMesh('radar_dish_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.30 * S, 0.032 * S, 2, 2.5)), matFrame));
    cradleHub.position.set(0, 0, -0.02 * S);
    dishPitchOffset.add(cradleHub);

    // Watertight double-walled parabolic reflector dish (+Z opening)
    const dishPts = [[0, 0]];
    const dishSteps = 9;
    const thickDish = 0.042 * S;
    for (let i = 1; i <= dishSteps; i++) {
        const u = i / dishSteps;
        const r = u * L.rDish;
        const yOuter = u * u * L.dishDepth;
        dishPts.push([r, yOuter]);
    }
    dishPts.push([L.rDish + 0.025 * S, L.dishDepth + 0.02 * S]);
    dishPts.push([L.rDish + 0.025 * S, L.dishDepth + 0.06 * S]);
    dishPts.push([L.rDish - 0.015 * S, L.dishDepth + 0.06 * S]);
    for (let i = dishSteps - 1; i >= 1; i--) {
        const u = i / dishSteps;
        const r = u * (L.rDish - 0.02 * S);
        const yInner = u * u * L.dishDepth + thickDish;
        dishPts.push([r, yInner]);
    }
    dishPts.push([0, thickDish]);
    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile(dishPts, lodSeg(28, 16)));
    dishGeo.rotateX(Math.PI * 0.5);
    const parabolicDish = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matDish));
    parabolicDish.position.set(0, 0, L.dishOffsetZ);
    dishPitchOffset.add(parabolicDish);
    dishGeo.dispose();

    // Outer stepped bezel ring on dish rim
    const rimRingGeo = new THREE.TorusGeometry(L.rDish + 0.008 * S, 0.024 * S, 8, lodSeg(28, 16));
    const rimRing = makeMesh('radar_dish_rim_ring', rimRingGeo, matHousing);
    rimRing.position.set(0, 0, L.dishOffsetZ + L.dishDepth + 0.045 * S);
    dishPitchOffset.add(rimRing);
    rimRingGeo.dispose();

    // Rear structural radial ribs (`ribCount`) for rich back_34 silhouette
    for (let i = 0; i < L.ribCount; i++) {
        const a = (i / L.ribCount) * Math.PI * 2;
        const pA = [Math.cos(a) * 0.16 * S, Math.sin(a) * 0.16 * S, L.dishOffsetZ - 0.02 * S];
        const pB = [Math.cos(a) * (L.rDish * 0.94), Math.sin(a) * (L.rDish * 0.94), L.dishOffsetZ + L.dishDepth * 0.88];
        makeStrutBetween(`radar_back_rib_${i + 1}`, pA, pB, [0.024 * S, 0.018 * S], matFrame, {
            embed: 0.02 * S, radialSeg: 6, parent: dishPitchOffset
        });
    }

    // Center receiver hub & waveguide collar inside dish
    const centerHubGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.06 * S], [0.11 * S, 0.11 * S], [0, 0.11 * S]
    ], 14);
    centerHubGeo.rotateX(Math.PI * 0.5);
    const centerHub = makeMesh('radar_dish_center_hub', centerHubGeo, matFrame);
    centerHub.position.set(0, 0, L.dishOffsetZ + thickDish - 0.01 * S);
    dishPitchOffset.add(centerHub);
    centerHubGeo.dispose();

    // ---- 4. Tripod Feed Horn & Spinning Transceiver (`rotor_pivot` + `core_pivot`) ----
    const feedRotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', dishPitchOffset, [0, 0, L.focalZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const feedBodyGeo = makeLatheProfile([
        [0, -0.14 * S], [0.072 * S, -0.14 * S], [0.095 * S, -0.05 * S],
        [0.095 * S, 0.04 * S], [0.068 * S, 0.09 * S], [0, 0.09 * S]
    ], 14);
    feedBodyGeo.rotateX(Math.PI * 0.5);
    feedRotorPivot.add(markNamedPart(makeMesh('radar_feed_horn_body', feedBodyGeo, matFeedRotor)));
    feedBodyGeo.dispose();

    const vaneGeo = makeRoundedBox(0.24 * S, 0.022 * S, 0.048 * S, 0.005 * S, 1, 2.5);
    for (let v = 0; v < 3; v++) {
        const vane = makeMesh(`radar_feed_vane_${v + 1}`, vaneGeo, matFrame);
        vane.rotation.z = (v / 3) * Math.PI;
        vane.position.set(0, 0, -0.02 * S);
        feedRotorPivot.add(vane);
    }
    vaneGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', feedRotorPivot, [0, 0, 0.09 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const emitterTip = makeMesh('radar_emitter_core', new THREE.SphereGeometry(0.052 * S, 12, 8), matGlow, false);
    corePivot.add(emitterTip);

    // 3 Tripod support struts from dish rim to stationary feed collar
    const collarRingGeo = new THREE.TorusGeometry(0.092 * S, 0.016 * S, 8, 16);
    const collarRing = makeMesh('radar_feed_support_collar', collarRingGeo, matHousing);
    collarRing.position.set(0, 0, L.focalZ - 0.06 * S);
    dishPitchOffset.add(collarRing);
    collarRingGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
        const pDish = [Math.cos(a) * (L.rDish * 0.82), Math.sin(a) * (L.rDish * 0.82), L.dishOffsetZ + L.dishDepth * 0.78];
        const pCollar = [Math.cos(a) * 0.09 * S, Math.sin(a) * 0.09 * S, L.focalZ - 0.06 * S];
        makeStrutBetween(`radar_tripod_strut_${i + 1}`, pDish, pCollar, [0.020 * S, 0.016 * S], matHousing, {
            embed: 0.02 * S, radialSeg: 6, parent: dishPitchOffset
        });
    }

    // Coupled Hydraulic Elevation Piston (`look_at_pair`)
    buildTelescopingPiston(
        'radar_elev_piston',
        turretYawPivot, [0, 0.22 * S, 0.28 * S],
        dishPitchOffset, [0, -0.24 * S, 0.06 * S],
        [0.042 * S, 0.024 * S],
        { cylinder: matFrame, rod: matBrass },
        { embed: 0.02 * S, maxStrokeRatio: 0.65 }
    );

    // ---- 5. Optional Flanking Phased-Array Wings (`hasAuxArray` structure knob) ----
    if (hasAuxArray) {
        const wingPanelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.24 * S, 0.42 * S, 0.08 * S, 0.03 * S, 0.02 * S, 0.012 * S, { upAxis: '+z' }));
        const stripGeo = makeRoundedBox(0.14 * S, 0.026 * S, 0.02 * S, 0.005 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const wingX = sgn * (L.rDish + 0.16 * S);
            makeStrutBetween(
                `radar_aux_boom_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.20 * S, 0, -0.02 * S],
                [wingX - sgn * 0.08 * S, 0, 0.08 * S],
                [0.028 * S, 0.024 * S], matFrame, { embed: 0.025 * S, radialSeg: 8, parent: dishPitchOffset }
            );
            const wing = markNamedPart(makeMesh(`radar_aux_wing_${sgn > 0 ? 'l' : 'r'}`, wingPanelGeo, matHousing));
            wing.position.set(wingX, 0, 0.10 * S);
            wing.rotation.y = -sgn * 0.18;
            dishPitchOffset.add(wing);

            const ledStrip = makeMesh(`radar_aux_led_${sgn > 0 ? 'l' : 'r'}`, stripGeo, matGlow, false);
            ledStrip.position.set(wingX, 0.14 * S, 0.14 * S);
            ledStrip.rotation.y = -sgn * 0.18;
            dishPitchOffset.add(ledStrip);
        }
        wingPanelGeo.dispose();
        stripGeo.dispose();
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.rPedestal + 0.16 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPedestal + 0.16 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', dishPitchOffset, [0, 0, L.focalZ + 0.15 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([plinthBase, pedestal, frontConsole, txBox], { name: 'col_radar_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turretDeck, counterWt], { name: 'col_radar_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(dishPitchOffset, { name: 'col_radar_dish', type: 'box', parentNode: dishPitchOffset, layer: 'mechanism' });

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