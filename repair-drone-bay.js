// Asset: repair_drone_bay | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Features: Rotary charging turntable, docked repair drone, nested dual robotic arms with telescoping pistons, diagnostic telemetry bay.

export const meta = {
    id: 'repair_drone_bay',
    name: 'Repair Drone Bay',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'robotic_arm', 'charging_pad', 'pipe_ports'],
    sceneTags: ['drone', 'repair', 'bay', 'dock', 'scifi', 'factory', 'machinery', 'robotic_arm', 'space'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'hazard_amber', 'cyber_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armSpread: { type: 'number', group: 'proportion', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasDualArms: { type: 'boolean', group: 'structure', default: true },
        hasDockedDrone: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Service Bay', values: { colorway: 'orbital_white', accentColor: '', armSpread: 0.35, hasDualArms: true, hasDockedDrone: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single-Arm Dock', values: { colorway: 'hazard_amber', accentColor: '', armSpread: 0.10, hasDualArms: false, hasDockedDrone: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Wide-Reach Bay', values: { colorway: 'cyber_slate', accentColor: '', armSpread: 0.85, hasDualArms: true, hasDockedDrone: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Diagnostic Active', values: { colorway: 'cyber_slate', accentColor: '#00E5FF', armSpread: 0.50, hasDualArms: true, hasDockedDrone: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Hazard Pad', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', armSpread: 0.70, hasDualArms: true, hasDockedDrone: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['autonomous_welder_drone', 'coolant_manifold_tank', 'orbital_tool_gantry', 'diagnostic_sensor_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'hazard_amber', 'cyber_slate'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armSpread = clamp(options.armSpread, 0.0, 1.0, 0.35);
    const hasDualArms = options.hasDualArms !== undefined ? Boolean(options.hasDualArms) : true;
    const hasDockedDrone = options.hasDockedDrone !== undefined ? Boolean(options.hasDockedDrone) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armSpread, hasDualArms, hasDockedDrone, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { housing: '#DCE4EC', frame: '#3A414A', rotor: '#D4A24C', base: '#2B3038', trim: '#2F6FD6', glow: '#00E5FF' },
        hazard_amber: { housing: '#D89B2B', frame: '#343A42', rotor: '#B8C4D0', base: '#252930', trim: '#C93B4B', glow: '#FF9E2C' },
        cyber_slate: { housing: '#4A5568', frame: '#2D3440', rotor: '#D4A24C', base: '#20242C', trim: '#3B8C5A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 2.16 * S,
        baseH: 0.20 * S,
        baseD: 1.96 * S,
        padZ: 0.24 * S,
        padTopY: 0.24 * S,
        rTurntable: 0.54 * S,
        rCoil: 0.26 * S,
        gantryW: 1.24 * S,
        gantryH: 1.46 * S,
        gantryD: 0.48 * S,
        gantryZ: -0.64 * S,
        gantryFrontZ: -0.40 * S,
        canopyTopY: 1.82 * S,
        armX: 0.68 * S,
        armShoulderY: 1.22 * S,
        armShoulderZ: -0.34 * S,
        upperArmLen: 0.46 * S,
        forearmLen: 0.38 * S,
        rCanister: 0.14 * S,
        rGauge: 0.11 * S,
        rDrone: 0.22 * S,
        portY: 0.68 * S,
        portX: 0.78 * S,
        armSpread,
        hasDualArms,
        hasDockedDrone
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matBase = makeMat('mat_bay_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04, weathering: 'subtle' });
    const matRubber = makeMat('mat_bay_rubber', 'secondary_trim', { color: '#242830', roughness: 0.84, metalness: 0.02, microKind: 'rubber' });
    const matHousing = makeMat('mat_bay_housing', 'primary_surface', { color: pal.housing, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.42, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_bay_trim', 'cloth_accent', { color: pal.trim, roughness: 0.48, metalness: 0.12 });
    const matFrame = makeMat('mat_bay_frame', 'metal_hardware', { color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines' });
    const matRotor = makeMat('mat_bay_rotor', 'metal_hardware', { color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matPadDark = makeMat('mat_bay_pad_dark', 'metal_hardware', { color: '#2E343E', roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, aoAxis: 'radial_y' });
    const matChrome = makeMat('mat_bay_chrome', 'metal_hardware', { color: '#C8D2DC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matGlass = makeMat('mat_bay_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.44, depthWrite: false });
    const matGlow = makeMat('mat_bay_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bay_housing) matByName.mat_bay_housing.color.set(p.housing);
        if (matByName.mat_bay_frame) matByName.mat_bay_frame.color.set(p.frame);
        if (matByName.mat_bay_rotor) matByName.mat_bay_rotor.color.set(p.rotor);
        if (matByName.mat_bay_base) matByName.mat_bay_base.color.set(p.base);
        if (matByName.mat_bay_trim) matByName.mat_bay_trim.color.set(p.trim);
        if (matByName.mat_bay_glow) {
            matByName.mat_bay_glow.color.set(g);
            setDayEmissive(matByName.mat_bay_glow, g, 0.32);
            setNightEmissive(matByName.mat_bay_glow, g, 1.55);
        }
    });

    // ---- 1. Primary Base Plinth & Corner Bumpers ----
    const baseSlab = markNamedPart(makeMesh('bay_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.045 * S, 2, smooth)), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const deckPlate = makeMesh('bay_deck_plate', makeRoundedBox(L.baseW - 0.16 * S, 0.04 * S, L.baseD - 0.16 * S, 0.018 * S, 2, 2.5), matFrame);
    deckPlate.position.set(0, L.baseH + 0.012 * S, 0);
    animGroup.add(deckPlate);

    const bumperGeo = makeRoundedBox(0.24 * S, 0.12 * S, 0.24 * S, 0.025 * S, 2, 2.4);
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.024 * S], [0.024 * S, 0.032 * S], [0, 0.032 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bump = makeMesh(`bay_corner_bumper_${tag}`, bumperGeo, matRubber);
            bump.position.set(sx * (L.baseW * 0.45), L.baseH * 0.54, sz * (L.baseD * 0.45));
            animGroup.add(bump);
            const bolt = makeMesh(`bay_anchor_bolt_${tag}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.44), L.baseH + 0.008 * S, sz * (L.baseD * 0.44));
            animGroup.add(bolt);
        }
    }
    bumperGeo.dispose();
    boltGeo.dispose();

    // Front approach ramp lip
    const rampGeo = makeRoundedBox(1.12 * S, 0.07 * S, 0.18 * S, 0.016 * S, 2, 2.5, 0.92);
    const frontRamp = makeMesh('bay_front_ramp', rampGeo, matTrim);
    frontRamp.position.set(0, 0.045 * S, L.baseD * 0.5 + 0.04 * S);
    animGroup.add(frontRamp);
    rampGeo.dispose();

    // ---- 2. Rotary Charging Turntable (rotor_pivot) ----
    const padCollarGeo = makeLatheProfile([
        [0, 0], [L.rTurntable + 0.09 * S, 0], [L.rTurntable + 0.07 * S, 0.055 * S],
        [L.rTurntable + 0.015 * S, 0.055 * S], [L.rTurntable + 0.015 * S, 0.02 * S], [0, 0.02 * S]
    ], 24);
    const padCollar = markNamedPart(makeMesh('bay_turntable_collar', padCollarGeo, matFrame));
    padCollar.position.set(0, L.baseH + 0.015 * S, L.padZ);
    animGroup.add(padCollar);
    padCollarGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.padTopY, L.padZ], {
        role: 'turntable_rotor', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const discGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rTurntable, -0.02 * S], [L.rTurntable, 0.025 * S],
        [L.rTurntable - 0.03 * S, 0.045 * S], [0, 0.045 * S]
    ], 24);
    rotorPivot.add(markNamedPart(makeMesh('bay_turntable_disc', discGeo, matPadDark)));
    discGeo.dispose();

    const outerRingGeo = new THREE.TorusGeometry(L.rTurntable - 0.06 * S, 0.018 * S, 8, 24);
    outerRingGeo.rotateX(Math.PI * 0.5);
    const outerRing = makeMesh('bay_turntable_brass_ring', outerRingGeo, matRotor);
    outerRing.position.set(0, 0.046 * S, 0);
    rotorPivot.add(outerRing);
    outerRingGeo.dispose();

    const coilRingGeo = new THREE.TorusGeometry(L.rCoil, 0.016 * S, 8, 24);
    coilRingGeo.rotateX(Math.PI * 0.5);
    const coilRing = makeMesh('bay_charging_coil', coilRingGeo, matGlow, false);
    coilRing.position.set(0, 0.048 * S, 0);
    rotorPivot.add(coilRing);
    coilRingGeo.dispose();

    const clampGeo = makeRoundedBox(0.08 * S, 0.055 * S, 0.14 * S, 0.012 * S, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
        const cl = makeMesh(`bay_pad_clamp_${i + 1}`, clampGeo, matRotor);
        cl.position.set(Math.sin(ang) * (L.rTurntable - 0.11 * S), 0.058 * S, Math.cos(ang) * (L.rTurntable - 0.11 * S));
        cl.rotation.y = ang;
        rotorPivot.add(cl);
    }
    clampGeo.dispose();

    // ---- 3. Docked Repair Drone (Structure Knob: hasDockedDrone) ----
    if (L.hasDockedDrone) {
        const droneGroup = markNamedPart(K.makeGroup('bay_docked_drone'));
        droneGroup.position.set(0, 0.042 * S, 0);
        rotorPivot.add(droneGroup);

        const droneY = 0.24 * S;
        const hullGeo = makeLatheProfile([
            [0, -0.11 * S], [0.16 * S, -0.10 * S], [L.rDrone, -0.02 * S],
            [L.rDrone * 0.96, 0.06 * S], [0.14 * S, 0.13 * S], [0, 0.14 * S]
        ], 18);
        const droneHull = markNamedPart(makeMesh('drone_chassis_hull', bakeConvexEdgeHighlight(hullGeo), matHousing));
        droneHull.position.set(0, droneY, 0);
        droneGroup.add(droneHull);
        hullGeo.dispose();

        const droneBeltGeo = new THREE.TorusGeometry(L.rDrone + 0.005 * S, 0.018 * S, 8, 20);
        droneBeltGeo.rotateX(Math.PI * 0.5);
        const droneBelt = makeMesh('drone_bumper_ring', droneBeltGeo, matTrim);
        droneBelt.position.set(0, droneY, 0);
        droneGroup.add(droneBelt);
        droneBeltGeo.dispose();

        const visorGeo = makeRoundedBox(0.20 * S, 0.075 * S, 0.07 * S, 0.02 * S, 2, 2.5);
        const droneVisor = makeMesh('drone_sensor_visor', visorGeo, matGlow, false);
        droneVisor.position.set(0, droneY + 0.02 * S, L.rDrone - 0.02 * S);
        droneGroup.add(droneVisor);
        visorGeo.dispose();

        const skidPadGeo = makeRoundedBox(0.06 * S, 0.03 * S, 0.11 * S, 0.008 * S, 1, 2.4);
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3;
            const px = Math.sin(ang) * 0.18 * S;
            const pz = Math.cos(ang) * 0.18 * S;
            makeStrutBetween(`drone_skid_leg_${i + 1}`, [px * 0.65, droneY - 0.07 * S, pz * 0.65], [px, 0.01 * S, pz], [0.018 * S, 0.014 * S], matFrame, { embed: 0.015 * S, parent: droneGroup });
            const pad = makeMesh(`drone_skid_foot_${i + 1}`, skidPadGeo, matRubber);
            pad.position.set(px, 0.012 * S, pz);
            pad.rotation.y = ang;
            droneGroup.add(pad);
        }
        skidPadGeo.dispose();

        const rotorShroudGeo = new THREE.TorusGeometry(0.095 * S, 0.015 * S, 8, 16);
        rotorShroudGeo.rotateX(Math.PI * 0.5);
        const hubPinGeo = makeLatheProfile([[0, -0.02 * S], [0.022 * S, -0.02 * S], [0.022 * S, 0.025 * S], [0, 0.025 * S]], 8);
        for (const sx of [-1, 1]) {
            const rx = sx * 0.30 * S;
            makeStrutBetween(`drone_boom_${sx > 0 ? 'l' : 'r'}`, [sx * 0.16 * S, droneY + 0.03 * S, 0], [rx, droneY + 0.05 * S, 0], 0.02 * S, matFrame, { embed: 0.02 * S, parent: droneGroup });
            const shroud = makeMesh(`drone_rotor_shroud_${sx > 0 ? 'l' : 'r'}`, rotorShroudGeo, matRotor);
            shroud.position.set(rx, droneY + 0.05 * S, 0);
            droneGroup.add(shroud);
            const pin = makeMesh(`drone_rotor_hub_${sx > 0 ? 'l' : 'r'}`, hubPinGeo, matChrome);
            pin.position.set(rx, droneY + 0.05 * S, 0);
            droneGroup.add(pin);
        }
        rotorShroudGeo.dispose();
        hubPinGeo.dispose();
    }

    // ---- 4. Rear Gantry Tower, Overhead Canopy & Diagnostic Bay ----
    const gantryCore = markNamedPart(makeMesh('bay_gantry_tower', bakeConvexEdgeHighlight(makeRoundedBox(L.gantryW, L.gantryH, L.gantryD, 0.045 * S, 2, smooth)), matHousing));
    gantryCore.position.set(0, L.baseH + L.gantryH * 0.5 - 0.02 * S, L.gantryZ);
    animGroup.add(gantryCore);

    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.gantryH + 0.06 * S, 0.56 * S, 0.032 * S, 2, 2.45));
    for (const sx of [-1, 1]) {
        const pil = markNamedPart(makeMesh(`bay_gantry_pillar_${sx > 0 ? 'l' : 'r'}`, pillarGeo, matFrame));
        pil.position.set(sx * (L.gantryW * 0.5 + 0.06 * S), L.baseH + L.gantryH * 0.5 - 0.01 * S, L.gantryZ + 0.04 * S);
        animGroup.add(pil);
    }
    pillarGeo.dispose();

    const canopyHood = markNamedPart(makeMesh('bay_overhead_canopy', bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 0.22 * S, 0.92 * S, 0.045 * S, 2, smooth, 0.94)), matHousing));
    canopyHood.position.set(0, L.canopyTopY - 0.11 * S, L.gantryZ + 0.24 * S);
    animGroup.add(canopyHood);

    const canopyStripe = makeMesh('bay_canopy_stripe', makeRoundedBox(1.42 * S, 0.055 * S, 0.05 * S, 0.012 * S, 1, 2.4), matTrim);
    canopyStripe.position.set(0, L.canopyTopY - 0.11 * S, L.gantryZ + 0.70 * S);
    animGroup.add(canopyStripe);

    const workLightBar = makeMesh('bay_canopy_worklight', makeRoundedBox(0.84 * S, 0.036 * S, 0.08 * S, 0.01 * S, 1, 2.4), matGlow, false);
    workLightBar.position.set(0, L.canopyTopY - 0.22 * S, L.gantryZ + 0.50 * S);
    animGroup.add(workLightBar);

    // Recessed diagnostic telemetry screen on front of gantry
    const screenFrameGeo = makeRecessedPanel(0.72 * S, 0.44 * S, 0.08 * S, 0.048 * S, 0.042 * S, 0.012 * S, { upAxis: '+z' });
    const screenFrame = markNamedPart(makeMesh('bay_diag_bezel', screenFrameGeo, matFrame));
    screenFrame.position.set(0, L.baseH + 1.02 * S, L.gantryFrontZ + 0.025 * S);
    animGroup.add(screenFrame);
    screenFrameGeo.dispose();

    const screenBack = makeMesh('bay_diag_backing', makeRoundedBox(0.60 * S, 0.33 * S, 0.02 * S, 0.005 * S, 1, 2.4), matBase);
    screenBack.position.set(0, L.baseH + 1.02 * S, L.gantryFrontZ + 0.036 * S);
    animGroup.add(screenBack);

    const matScreenDecal = makeCanvasDecal('mat_bay_screen_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('DRONE BAY 04 // OK', 34, 68, w - 68);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = '24px monospace';
        ctx2d.fillText('CELL: 98%  SYNC: ACTIVE', 34, 114, w - 68);
        for (let b = 0; b < 6; b++) {
            ctx2d.fillStyle = b < 5 ? glowHex : '#3A414A';
            ctx2d.fillRect(36 + b * 74, 148, 56, 66);
        }
    }, { width: 512, height: 256, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
    mountSurfaceDecal('bay_diag_screen', screenBack, matScreenDecal, [0.56 * S, 0.29 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    // Circular pressure gauge dial on lower-left front gantry
    const gaugeBodyGeo = makeLatheProfile([[0, 0], [L.rGauge + 0.015 * S, 0], [L.rGauge + 0.015 * S, 0.045 * S], [L.rGauge, 0.055 * S], [0, 0.055 * S]], 18);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = makeMesh('bay_pressure_gauge_body', gaugeBodyGeo, matRotor);
    gaugeBody.position.set(0.32 * S, L.baseH + 0.50 * S, L.gantryFrontZ + 0.005 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_bay_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('BAR', w * 0.36, h * 0.78, w * 0.32);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('bay_pressure_gauge_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.80, L.rGauge * 1.80], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Overhead Rotating Energy Core Beacon (core_pivot)
    const coreBase = makeMesh('bay_beacon_base', makeLatheProfile([[0, 0], [0.14 * S, 0], [0.12 * S, 0.06 * S], [0.09 * S, 0.08 * S], [0, 0.08 * S]], 14), matFrame);
    coreBase.position.set(0, L.canopyTopY - 0.01 * S, L.gantryZ + 0.24 * S);
    animGroup.add(coreBase);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.canopyTopY + 0.09 * S, L.gantryZ + 0.24 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystal = makeMesh('bay_beacon_core', makeRoundedBox(0.08 * S, 0.12 * S, 0.08 * S, 0.02 * S, 1, 2.2), matGlow, false);
    corePivot.add(coreCrystal);
    const coreDome = makeMesh('bay_beacon_dome', new THREE.SphereGeometry(0.095 * S, 14, 10), matGlass, false);
    corePivot.add(coreDome);

    // ---- 5. Back-3/4 & Top-Down Detail: Cooling Fins, Coolant Canisters & Pipe Flanges ----
    const finGeo = makeRoundedBox(0.96 * S, 0.036 * S, 0.09 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`bay_rear_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.baseH + 0.34 * S + f * 0.20 * S, L.gantryZ - L.gantryD * 0.5 - 0.03 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const canisterGeo = makeLatheProfile([
        [0, 0], [L.rCanister * 0.85, 0], [L.rCanister, 0.04 * S],
        [L.rCanister, 0.56 * S], [L.rCanister * 0.80, 0.62 * S], [0.045 * S, 0.64 * S], [0, 0.64 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const can = makeMesh(`bay_coolant_canister_${sx > 0 ? 'l' : 'r'}`, canisterGeo, matTrim);
        can.position.set(sx * 0.42 * S, L.baseH + 0.02 * S, L.gantryZ - L.gantryD * 0.5 - 0.14 * S);
        animGroup.add(can);
    }
    canisterGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.075 * S, 0], [0.145 * S, 0], [0.145 * S, 0.038 * S],
        [0.11 * S, 0.038 * S], [0.11 * S, 0.16 * S], [0.075 * S, 0.16 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const fl = makeMesh(`bay_pipe_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        fl.rotation.z = -sx * Math.PI * 0.5;
        fl.position.set(sx * (L.gantryW * 0.5 + 0.14 * S), L.portY, L.gantryZ);
        animGroup.add(fl);
    }
    flangeGeo.dispose();

    // ---- 6. Asymmetric Hero Accents (Strictly Outside Rotor Sweep) ----
    // Left-rear tall comms antenna mast
    const mastPole = makeMesh('bay_comms_mast', makeTaperedTube([[0, 0, 0], [0, 0.68 * S, 0]], [0.028 * S, 0.012 * S], 6, 10), matChrome);
    mastPole.position.set(0.64 * S, L.canopyTopY - 0.04 * S, L.gantryZ - 0.12 * S);
    animGroup.add(mastPole);
    const mastTip = makeMesh('bay_comms_tip', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
    mastTip.position.set(0.64 * S, L.canopyTopY + 0.65 * S, L.gantryZ - 0.12 * S);
    animGroup.add(mastTip);

    // Right-side standing diagnostic pedestal console
    const consolePed = markNamedPart(makeMesh('bay_side_console', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.68 * S, 0.34 * S, 0.028 * S, 2, 2.4)), matFrame));
    consolePed.position.set(-0.88 * S, L.baseH + 0.33 * S, -0.18 * S);
    animGroup.add(consolePed);
    const consoleTop = makeMesh('bay_side_console_head', makeRoundedBox(0.30 * S, 0.08 * S, 0.36 * S, 0.018 * S, 2, 2.4), matHousing);
    consoleTop.position.set(-0.88 * S, L.baseH + 0.68 * S, -0.16 * S);
    consoleTop.rotation.x = 0.22;
    animGroup.add(consoleTop);

    // ---- 7. Articulated Multi-Link Robotic Repair Arms + Telescoping Pistons ----
    const buildRoboticArm = (side) => {
        const sgn = side === 'l' ? 1 : -1;
        const shX = sgn * L.armX;
        const shMount = makeMesh(`bay_arm_${side}_mount`, makeRoundedBox(0.16 * S, 0.22 * S, 0.20 * S, 0.024 * S, 2, 2.4), matFrame);
        shMount.position.set(shX, L.armShoulderY, L.armShoulderZ - 0.06 * S);
        animGroup.add(shMount);

        const shPivot = markNamedPart(mountPivotAtLocal(`arm_${side}_shoulder_pivot`, animGroup, [shX, L.armShoulderY, L.armShoulderZ], {
            role: 'robotic_arm_shoulder', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 40] }
        }));
        const upperTiltX = 0.22 - L.armSpread * 0.26;
        const upperYawY = -sgn * (0.28 - L.armSpread * 0.14);
        const upperOff = makeOffsetGroup(shPivot, `arm_${side}_upper_offset`, { rot: [upperTiltX, upperYawY, 0] });

        const shJointGeo = new THREE.SphereGeometry(0.082 * S, 12, 10);
        upperOff.add(makeMesh(`bay_arm_${side}_shoulder_ball`, shJointGeo, matRotor));
        shJointGeo.dispose();

        const upperBoom = markNamedPart(makeMesh(`bay_arm_${side}_upper_boom`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, L.upperArmLen, 0.022 * S, 2, 2.4)), matHousing));
        upperBoom.position.set(0, 0, L.upperArmLen * 0.5);
        upperOff.add(upperBoom);

        const elbowPivot = markNamedPart(mountPivotAtLocal(`arm_${side}_elbow_pivot`, upperOff, [0, 0, L.upperArmLen], {
            role: 'robotic_arm_elbow', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-30, 85] }
        }));
        const foreTiltX = 0.52 - L.armSpread * 0.34;
        const foreOff = makeOffsetGroup(elbowPivot, `arm_${side}_forearm_offset`, { rot: [foreTiltX, 0, 0] });

        const elJointGeo = new THREE.SphereGeometry(0.068 * S, 12, 10);
        foreOff.add(makeMesh(`bay_arm_${side}_elbow_ball`, elJointGeo, matRotor));
        elJointGeo.dispose();

        const foreBoom = markNamedPart(makeMesh(`bay_arm_${side}_forearm`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.095 * S, L.forearmLen, 0.018 * S, 2, 2.4)), matFrame));
        foreBoom.position.set(0, 0, L.forearmLen * 0.5);
        foreOff.add(foreBoom);

        const wristCollar = makeMesh(`bay_arm_${side}_wrist`, makeRoundedBox(0.095 * S, 0.095 * S, 0.07 * S, 0.016 * S, 1, 2.4), matRotor);
        wristCollar.position.set(0, 0, L.forearmLen + 0.02 * S);
        foreOff.add(wristCollar);

        if (side === 'l') {
            const prongGeo = makeRoundedBox(0.024 * S, 0.032 * S, 0.12 * S, 0.006 * S, 1, 2.4);
            for (const py of [-1, 1]) {
                const prong = makeMesh(`bay_welder_prong_${py > 0 ? 'top' : 'bot'}`, prongGeo, matChrome);
                prong.position.set(0, py * 0.034 * S, L.forearmLen + 0.095 * S);
                foreOff.add(prong);
            }
            prongGeo.dispose();
            const torchTip = makeMesh('bay_welder_tip_glow', new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false);
            torchTip.position.set(0, 0, L.forearmLen + 0.085 * S);
            foreOff.add(torchTip);
        } else {
            const scannerHead = makeMesh('bay_scanner_head', makeRoundedBox(0.11 * S, 0.09 * S, 0.10 * S, 0.018 * S, 2, 2.4), matHousing);
            scannerHead.position.set(0, 0, L.forearmLen + 0.075 * S);
            foreOff.add(scannerHead);
            const lensRing = makeMesh('bay_scanner_lens', new THREE.SphereGeometry(0.034 * S, 10, 8), matGlass, false);
            lensRing.position.set(0, 0, L.forearmLen + 0.12 * S);
            foreOff.add(lensRing);
        }

        buildTelescopingPiston(
            `arm_${side}_piston`,
            animGroup, [shX, L.armShoulderY - 0.28 * S, L.armShoulderZ + 0.02 * S],
            upperOff, [0, -0.055 * S, L.upperArmLen * 0.56],
            [0.030 * S, 0.017 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.018 * S }
        );

        return { foreOff };
    };

    const leftArm = buildRoboticArm('l');
    if (L.hasDualArms) {
        buildRoboticArm('r');
    }

    // ---- 8. Standard Hardware Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.portX, L.portY, L.gantryZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, L.gantryZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', leftArm.foreOff, [0, 0, L.forearmLen + 0.14 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pad_center', rotorPivot, [0, 0.05 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseSlab, { name: 'col_bay_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(gantryCore, { name: 'col_bay_gantry', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(canopyHood, { name: 'col_bay_canopy', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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