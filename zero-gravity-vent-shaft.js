// Asset: zero_gravity_vent_shaft | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Armored orbital zero-G updraft vent shaft with counter-rotating turbine & stabilizer ring,
// recessed telemetry console, flanged side ports, asymmetric coolant/beacon mast, and modular grate/coils.

export const meta = {
    id: 'zero_gravity_vent_shaft',
    name: 'Zero Gravity Vent Shaft',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'zero_g_updraft'],
    sceneTags: ['space', 'scifi', 'vent', 'shaft', 'turbine', 'zero_gravity', 'machinery', 'station'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'industrial_hazard', 'deep_void_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasSafetyGrate: { type: 'boolean', group: 'structure', default: true },
        hasGravCoils: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Zero-G Vent', values: { colorway: 'orbital_white', accentColor: '', bladeCount: 6, hasSafetyGrate: true, hasGravCoils: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Open Core Duct', values: { colorway: 'deep_void_slate', accentColor: '', bladeCount: 4, hasSafetyGrate: false, hasGravCoils: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Hazard Turbine', values: { colorway: 'industrial_hazard', accentColor: '', bladeCount: 8, hasSafetyGrate: true, hasGravCoils: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Updraft Active', values: { colorway: 'orbital_white', accentColor: '#00E5FF', bladeCount: 6, hasSafetyGrate: true, hasGravCoils: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Exposed Coil Array', values: { colorway: 'industrial_hazard', accentColor: '#FF9E2C', bladeCount: 5, hasSafetyGrate: false, hasGravCoils: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['orbital_airlock_hatch', 'hydroponic_oxygen_scrubber', 'cryo_coolant_manifold', 'zero_g_magnetic_tether_winch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'industrial_hazard', 'deep_void_slate'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasSafetyGrate = options.hasSafetyGrate !== undefined ? Boolean(options.hasSafetyGrate) : true;
    const hasGravCoils = options.hasGravCoils !== undefined ? Boolean(options.hasGravCoils) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasSafetyGrate, hasGravCoils, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#DCE4EC', frame: '#3A4350', machined: '#B8C4D0', rotor: '#8FA2B8', ring: '#525E6E', plinth: '#262B34', cable: '#323842', glow: '#00E5FF' },
        industrial_hazard: { hull: '#D4A24C', frame: '#383E46', machined: '#C4CDD6', rotor: '#5A6472', ring: '#48505C', plinth: '#23272E', cable: '#2E323A', glow: '#FF9E2C' },
        deep_void_slate: { hull: '#505B6C', frame: '#2E3540', machined: '#A8B6C6', rotor: '#76889E', ring: '#3E4858', plinth: '#1E222A', cable: '#2A303A', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.48 * S,
        baseD: 1.48 * S,
        plinthH: 0.20 * S,
        rDuctInner: 0.42 * S,
        rDuctOuter: 0.51 * S,
        rRotorHub: 0.15 * S,
        rRingInner: 0.535 * S,
        rRingOuter: 0.595 * S,
        shaftTopY: 1.38 * S,
        rotorY: 0.78 * S,
        ringY: 1.12 * S,
        portY: 0.54 * S,
        portX: 0.66 * S,
        rCanister: 0.105 * S
    });

    const matPlinth = makeMat('mat_vent_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04, microKind: 'rubber', weathering: roleProfile.weatheringPreset
    });
    const matHull = makeMat('mat_vent_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.36, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_vent_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, weathering: roleProfile.weatheringPreset
    });
    const matMachined = makeMat('mat_vent_machined', 'metal_hardware', {
        color: pal.machined, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_vent_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRing = makeMat('mat_vent_ring', 'secondary_trim', {
        color: pal.ring, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matCable = makeMat('mat_vent_cable', 'cloth_accent', {
        color: pal.cable, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_vent_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_vent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vent_plinth) matByName.mat_vent_plinth.color.set(p.plinth);
        if (matByName.mat_vent_hull) matByName.mat_vent_hull.color.set(p.hull);
        if (matByName.mat_vent_frame) matByName.mat_vent_frame.color.set(p.frame);
        if (matByName.mat_vent_machined) matByName.mat_vent_machined.color.set(p.machined);
        if (matByName.mat_vent_rotor) matByName.mat_vent_rotor.color.set(p.rotor);
        if (matByName.mat_vent_ring) matByName.mat_vent_ring.color.set(p.ring);
        if (matByName.mat_vent_glow) {
            matByName.mat_vent_glow.color.set(g);
            setDayEmissive(matByName.mat_vent_glow, g, 0.35);
            setNightEmissive(matByName.mat_vent_glow, g, 1.55);
        }
    });

    const segMain = lodSeg(24, 16);
    const segMed = lodSeg(16, 10);

    // 1. Shock-absorbing deck plinth & corner anchor hardware
    const plinth = markNamedPart(makeMesh('vent_deck_plinth', makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.04 * S, 2, 2.5), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const padGeo = makeRoundedBox(0.22 * S, 0.036 * S, 0.22 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.026 * S], [0.022 * S, 0.038 * S], [0, 0.038 * S]], 6);
    let padIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            padIdx++;
            const pad = makeMesh(`vent_anchor_pad_${padIdx}`, padGeo, matFrame);
            pad.position.set(sx * 0.57 * S, L.plinthH + 0.010 * S, sz * 0.57 * S);
            const bolt = makeMesh(`vent_anchor_bolt_${padIdx}`, boltGeo, matMachined);
            bolt.position.set(sx * 0.57 * S, L.plinthH + 0.022 * S, sz * 0.57 * S);
            animGroup.add(pad, bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    // 2. Armored hollow vent shaft shroud, collar, bezel & plenum floor
    const lowerCollarGeo = makeLatheProfile([
        [L.rDuctInner - 0.01 * S, L.plinthH - 0.02 * S],
        [0.61 * S, L.plinthH - 0.02 * S],
        [0.61 * S, L.plinthH + 0.06 * S],
        [0.54 * S, L.plinthH + 0.16 * S],
        [L.rDuctInner - 0.01 * S, L.plinthH + 0.16 * S],
        [L.rDuctInner - 0.01 * S, L.plinthH - 0.02 * S]
    ], segMain);
    animGroup.add(markNamedPart(makeMesh('vent_lower_collar', lowerCollarGeo, matFrame)));
    lowerCollarGeo.dispose();

    const shroudGeo = makeLatheProfile([
        [L.rDuctInner, L.plinthH + 0.06 * S],
        [L.rDuctOuter, L.plinthH + 0.06 * S],
        [L.rDuctOuter, 0.68 * S],
        [L.rDuctOuter + 0.022 * S, 0.72 * S],
        [L.rDuctOuter + 0.022 * S, 0.86 * S],
        [L.rDuctOuter, 0.90 * S],
        [L.rDuctOuter, L.shaftTopY - 0.08 * S],
        [L.rDuctInner, L.shaftTopY - 0.08 * S],
        [L.rDuctInner, L.plinthH + 0.06 * S]
    ], segMain);
    animGroup.add(markNamedPart(makeMesh('vent_shaft_shroud', shroudGeo, matHull)));
    shroudGeo.dispose();

    const plenumGeo = makeLatheProfile([
        [0, L.plinthH - 0.01 * S],
        [L.rDuctInner + 0.03 * S, L.plinthH - 0.01 * S],
        [L.rDuctInner + 0.03 * S, L.plinthH + 0.08 * S],
        [0, L.plinthH + 0.08 * S]
    ], segMed);
    animGroup.add(makeMesh('vent_plenum_floor', plenumGeo, matPlinth));
    plenumGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(0.28 * S, 0.024 * S, 8, segMain);
    coreRingGeo.rotateX(Math.PI * 0.5);
    const coreRing = makeMesh('vent_plenum_core_ring', coreRingGeo, matGlow, false);
    coreRing.position.set(0, L.plinthH + 0.095 * S, 0);
    animGroup.add(coreRing);
    coreRingGeo.dispose();

    const upperBezelGeo = makeLatheProfile([
        [L.rDuctInner, L.shaftTopY - 0.10 * S],
        [0.57 * S, L.shaftTopY - 0.10 * S],
        [0.58 * S, L.shaftTopY - 0.02 * S],
        [0.54 * S, L.shaftTopY + 0.04 * S],
        [L.rDuctInner + 0.02 * S, L.shaftTopY + 0.04 * S],
        [L.rDuctInner, L.shaftTopY - 0.01 * S],
        [L.rDuctInner, L.shaftTopY - 0.10 * S]
    ], segMain);
    animGroup.add(markNamedPart(makeMesh('vent_upper_bezel', upperBezelGeo, matFrame)));
    upperBezelGeo.dispose();

    // 4 diagonal lower armor ribs (kept strictly below the spinning ringY = 1.12*S)
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.66 * S, 0.09 * S, 0.014 * S, 1, 2.5));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const rib = makeMesh(`vent_vertical_rib_${i + 1}`, ribGeo, matFrame);
        rib.position.set(Math.cos(ang) * (L.rDuctOuter + 0.012 * S), 0.68 * S, Math.sin(ang) * (L.rDuctOuter + 0.012 * S));
        rib.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 3. Concentric spinning zero-G impeller turbine (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'turbine_rotor', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hubGeo = makeLatheProfile([
        [0, -0.14 * S],
        [L.rRotorHub * 0.85, -0.14 * S],
        [L.rRotorHub, -0.06 * S],
        [L.rRotorHub, 0.08 * S],
        [L.rRotorHub * 0.65, 0.17 * S],
        [0, 0.20 * S]
    ], segMed);
    rotorPivot.add(markNamedPart(makeMesh('vent_rotor_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const hubCoreGeo = makeLatheProfile([
        [0, 0.14 * S], [0.065 * S, 0.14 * S], [0.055 * S, 0.21 * S], [0, 0.22 * S]
    ], 12);
    rotorPivot.add(makeMesh('vent_rotor_core_cap', hubCoreGeo, matGlow, false));
    hubCoreGeo.dispose();

    const bladePts = [
        [0.0, -0.055 * S], [0.275 * S, -0.085 * S], [0.295 * S, -0.03 * S],
        [0.275 * S, 0.075 * S], [0.0, 0.055 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));
    for (let b = 0; b < bladeCount; b++) {
        const ang = (b / bladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.rotation.y = ang;
        const bladeMesh = makeMesh(`vent_rotor_blade_${b + 1}`, bladeGeo, matRotor);
        bladeMesh.position.set(L.rRotorHub - 0.03 * S, 0, 0);
        bladeMesh.rotation.x = 0.44;
        bladeHolder.add(bladeMesh);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // 4. Counter-rotating zero-G stabilizer ring (ring_outer_pivot)
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringY, 0], {
        role: 'stabilizer_ring', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const stabRingGeo = makeLatheProfile([
        [L.rRingInner, -0.045 * S],
        [L.rRingOuter, -0.045 * S],
        [L.rRingOuter, 0.045 * S],
        [L.rRingInner, 0.045 * S],
        [L.rRingInner, -0.045 * S]
    ], segMain);
    ringPivot.add(markNamedPart(makeMesh('vent_stabilizer_ring', stabRingGeo, matRing)));
    stabRingGeo.dispose();

    const ringFinGeo = makeRoundedBox(0.055 * S, 0.068 * S, 0.038 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const ang = (f * 0.5) * Math.PI;
        const fin = makeMesh(`vent_ring_fin_${f + 1}`, ringFinGeo, matMachined);
        fin.position.set(Math.cos(ang) * (L.rRingOuter + 0.012 * S), 0, Math.sin(ang) * (L.rRingOuter + 0.012 * S));
        fin.rotation.y = -ang;
        ringPivot.add(fin);
    }
    ringFinGeo.dispose();

    // 5. Side flanged pressure ports (-X and +X)
    const flangeGeo = makeLatheProfile([
        [0.095 * S, 0], [0.165 * S, 0], [0.165 * S, 0.042 * S],
        [0.125 * S, 0.042 * S], [0.125 * S, 0.19 * S], [0.095 * S, 0.19 * S],
        [0.095 * S, 0]
    ], segMed);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`vent_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.portX - 0.18 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 6. Front telemetry console (+Z) + decals
    const consolePed = makeMesh('vent_console_pedestal', makeRoundedBox(0.38 * S, 0.24 * S, 0.16 * S, 0.016 * S, 1, 2.5), matFrame);
    consolePed.position.set(0, L.plinthH + 0.11 * S, 0.51 * S);
    animGroup.add(consolePed);

    const consoleBox = markNamedPart(makeMesh('vent_front_console', makeRecessedPanel(0.46 * S, 0.44 * S, 0.14 * S, 0.045 * S, 0.032 * S, 0.012 * S), matFrame));
    consoleBox.position.set(0, 0.56 * S, 0.54 * S);
    animGroup.add(consoleBox);

    const screenPlate = makeMesh('vent_console_screen', makeRoundedBox(0.35 * S, 0.33 * S, 0.018 * S, 0.004 * S, 1, 2.5), matPlinth);
    screenPlate.position.set(0, 0.56 * S, 0.585 * S);
    animGroup.add(screenPlate);

    const matStencil = makeCanvasDecal('mat_vent_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(18, 18, w - 36, 20);
        ctx2d.fillStyle = '#E8F1FA';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ZERO-G VENT', w * 0.5, 96, w - 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('UPDRAFT 04', w * 0.5, 146, w - 40);
        ctx2d.strokeStyle = '#3A4656';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(24, 174, w - 48, 56);
        for (let k = 0; k < 6; k++) {
            ctx2d.fillStyle = k < 4 ? glowHex : '#2B3442';
            ctx2d.fillRect(36 + k * 72, 186, 56, 32);
        }
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('vent_console_decal', screenPlate, matStencil, [0.32 * S, 0.24 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Circular pressure gauge pod on front-left of console (+X, +Z)
    const dialPodGeo = makeLatheProfile([[0, -0.05 * S], [0.095 * S, -0.05 * S], [0.095 * S, 0.05 * S], [0, 0.05 * S]], 16);
    dialPodGeo.rotateX(Math.PI * 0.5);
    const dialPod = makeMesh('vent_pressure_dial_housing', dialPodGeo, matMachined);
    dialPod.position.set(0.31 * S, 0.54 * S, 0.52 * S);
    animGroup.add(dialPod);
    dialPodGeo.dispose();

    const matDial = makeCanvasDecal('mat_vent_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.75, h * 0.30); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('vent_pressure_dial_decal', dialPod, matDial, [0.16 * S, 0.16 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 7. Hero asymmetry (rear-left coolant canister + status beacon mast) & back-3/4 cooling louvers + valve
    const canGeo = makeLatheProfile([
        [0, 0], [L.rCanister, 0], [L.rCanister, 0.66 * S],
        [L.rCanister * 0.72, 0.74 * S], [0, 0.74 * S]
    ], segMed);
    const canister = markNamedPart(makeMesh('vent_coolant_canister', canGeo, matMachined));
    canister.position.set(0.54 * S, L.plinthH - 0.01 * S, -0.46 * S);
    animGroup.add(canister);
    canGeo.dispose();

    const hoseGeo = makeTaperedTube([
        [0.54 * S, L.plinthH + 0.70 * S, -0.46 * S],
        [0.52 * S, L.plinthH + 0.78 * S, -0.34 * S],
        [0.36 * S, L.plinthH + 0.66 * S, -0.34 * S]
    ], 0.028 * S, 12, 8);
    animGroup.add(makeMesh('vent_coolant_hose', hoseGeo, matCable));
    hoseGeo.dispose();

    const mast = makeStrutBetween('vent_beacon_mast', [0.56 * S, L.plinthH + 0.70 * S, -0.48 * S], [0.56 * S, 1.38 * S, -0.48 * S], 0.024 * S, matFrame, { embed: 0.02 * S, parent: animGroup });
    const beaconCore = makeMesh('vent_beacon_core', makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0)), matGlow, false);
    beaconCore.position.set(0.56 * S, 1.44 * S, -0.48 * S);
    const beaconDome = makeMesh('vent_beacon_dome', new THREE.SphereGeometry(0.072 * S, 12, 10), matGlass, false);
    beaconDome.position.set(0.56 * S, 1.44 * S, -0.48 * S);
    animGroup.add(mast, beaconCore, beaconDome);

    const rearHousing = markNamedPart(makeMesh('vent_rear_louvers_housing', makeRoundedBox(0.46 * S, 0.56 * S, 0.14 * S, 0.018 * S, 1, 2.5), matFrame));
    rearHousing.position.set(0, 0.54 * S, -0.52 * S);
    animGroup.add(rearHousing);

    const rearFinGeo = makeRoundedBox(0.36 * S, 0.032 * S, 0.065 * S, 0.006 * S, 1, 2.5);
    for (let rf = 0; rf < 4; rf++) {
        const fin = makeMesh(`vent_rear_fin_${rf + 1}`, rearFinGeo, matMachined);
        fin.position.set(0, 0.36 * S + rf * 0.115 * S, -0.58 * S);
        fin.rotation.x = 0.25;
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [-0.36 * S, 0.58 * S, -0.52 * S], {
        role: 'valve_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const valveStem = makeStrutBetween('vent_valve_stem', [-0.36 * S, 0.58 * S, -0.40 * S], [-0.36 * S, 0.58 * S, -0.52 * S], 0.022 * S, matFrame, { embed: 0.02 * S, parent: animGroup });
    animGroup.add(valveStem);
    const vRimGeo = new THREE.TorusGeometry(0.115 * S, 0.018 * S, 8, 16);
    valvePivot.add(makeMesh('vent_valve_rim', vRimGeo, matMachined));
    vRimGeo.dispose();
    const vSpokeGeo = makeRoundedBox(0.21 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5);
    const vSp1 = makeMesh('vent_valve_spoke_1', vSpokeGeo, matFrame);
    const vSp2 = makeMesh('vent_valve_spoke_2', vSpokeGeo, matFrame);
    vSp2.rotation.z = Math.PI * 0.5;
    valvePivot.add(vSp1, vSp2);
    vSpokeGeo.dispose();

    // 8. Structure knob: top safety grate cage
    if (hasSafetyGrate) {
        const grateY = L.shaftTopY + 0.09 * S;
        const grateRingGeo = makeLatheProfile([
            [0.44 * S, grateY - 0.022 * S], [0.50 * S, grateY - 0.022 * S],
            [0.50 * S, grateY + 0.022 * S], [0.44 * S, grateY + 0.022 * S],
            [0.44 * S, grateY - 0.022 * S]
        ], segMain);
        animGroup.add(markNamedPart(makeMesh('vent_grate_ring', grateRingGeo, matMachined)));
        grateRingGeo.dispose();

        for (let g = 0; g < 4; g++) {
            const ang = (g * 0.5 + 0.25) * Math.PI;
            makeStrutBetween(
                `vent_grate_post_${g + 1}`,
                [Math.cos(ang) * 0.52 * S, L.shaftTopY + 0.01 * S, Math.sin(ang) * 0.52 * S],
                [Math.cos(ang) * 0.47 * S, grateY, Math.sin(ang) * 0.47 * S],
                0.020 * S, matFrame, { embed: 0.02 * S, parent: animGroup }
            );
        }

        const barXGeo = makeTaperedTube([
            [-0.47 * S, grateY, 0], [-0.22 * S, grateY + 0.065 * S, 0],
            [0, grateY + 0.088 * S, 0], [0.22 * S, grateY + 0.065 * S, 0], [0.47 * S, grateY, 0]
        ], 0.020 * S, 14, 8);
        const barZGeo = makeTaperedTube([
            [0, grateY, -0.47 * S], [0, grateY + 0.050 * S, -0.22 * S],
            [0, grateY + 0.072 * S, 0], [0, grateY + 0.050 * S, 0.22 * S], [0, grateY, 0.47 * S]
        ], 0.020 * S, 14, 8);
        const grateCap = makeMesh('vent_grate_cap', makeLatheProfile([[0, -0.022 * S], [0.068 * S, -0.022 * S], [0.058 * S, 0.028 * S], [0, 0.036 * S]], 12), matFrame);
        grateCap.position.set(0, grateY + 0.082 * S, 0);
        animGroup.add(makeMesh('vent_grate_bar_x', barXGeo, matMachined), makeMesh('vent_grate_bar_z', barZGeo, matMachined), grateCap);
        barXGeo.dispose();
        barZGeo.dispose();
    }

    // 9. Structure knob: 3 external zero-G magnetic stabilizer coil pods (outside ring sweep r = 0.62*S)
    if (hasGravCoils) {
        const coilPositions = [
            [0.49 * S, 0.45 * S],
            [-0.49 * S, 0.45 * S],
            [-0.51 * S, -0.46 * S]
        ];
        const coilMountGeo = makeRoundedBox(0.16 * S, 0.08 * S, 0.16 * S, 0.014 * S, 1, 2.5);
        const coilCoreGeo = makeLatheProfile([
            [0, 0], [0.058 * S, 0], [0.058 * S, 0.94 * S],
            [0.076 * S, 0.96 * S], [0.076 * S, 1.04 * S], [0.044 * S, 1.08 * S], [0, 1.08 * S]
        ], 12);
        const coilGlowGeo = new THREE.TorusGeometry(0.068 * S, 0.016 * S, 8, 14);
        coilGlowGeo.rotateX(Math.PI * 0.5);

        for (let c = 0; c < coilPositions.length; c++) {
            const [cx, cz] = coilPositions[c];
            const cMount = makeMesh(`vent_coil_mount_${c + 1}`, coilMountGeo, matFrame);
            cMount.position.set(cx, L.plinthH + 0.03 * S, cz);
            const cCore = makeMesh(`vent_coil_core_${c + 1}`, coilCoreGeo, matMachined);
            cCore.position.set(cx, L.plinthH + 0.04 * S, cz);
            const cGlow = makeMesh(`vent_coil_glow_${c + 1}`, coilGlowGeo, matGlow, false);
            cGlow.position.set(cx, L.plinthH + 0.72 * S, cz);
            animGroup.add(cMount, cCore, cGlow);

            const lenXZ = Math.hypot(cx, cz) || 1;
            makeStrutBetween(
                `vent_coil_brace_${c + 1}`,
                [cx, L.plinthH + 1.04 * S, cz],
                [(cx / lenXZ) * 0.54 * S, L.shaftTopY - 0.02 * S, (cz / lenXZ) * 0.54 * S],
                0.024 * S, matFrame, { embed: 0.025 * S, parent: animGroup }
            );
        }
        coilMountGeo.dispose();
        coilCoreGeo.dispose();
        coilGlowGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_updraft', animGroup, [0, L.shaftTopY + (hasSafetyGrate ? 0.18 * S : 0.05 * S), 0], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(plinth, { name: 'col_vent_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(animGroup, { name: 'col_vent_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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