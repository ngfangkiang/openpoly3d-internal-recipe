// Asset: motorized_spinning_block | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Twin-stanchion industrial motorized spinning block with X-axis rotor, side drive motor, exposed brass gear, RPM gauge, and optional safety guard.

export const meta = {
    id: 'motorized_spinning_block',
    name: 'Motorized Spinning Block',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'hazard_obstacle'],
    sceneTags: ['motorized', 'spinning', 'block', 'rotor', 'factory', 'machinery', 'industrial', 'hazard'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'cobalt_factory', 'crimson_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        blockSize: { type: 'number', group: 'proportion', default: 0.52, min: 0.44, max: 0.62, step: 0.04 },
        hasSafetyGuard: { type: 'boolean', group: 'structure', default: true },
        hasBumperCleats: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Amber Rotor', values: { colorway: 'hazard_amber', accentColor: '', blockSize: 0.52, hasSafetyGuard: true, hasBumperCleats: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Stripped Block', values: { colorway: 'cobalt_factory', accentColor: '', blockSize: 0.44, hasSafetyGuard: false, hasBumperCleats: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Forge Crusher', values: { colorway: 'crimson_forge', accentColor: '', blockSize: 0.62, hasSafetyGuard: true, hasBumperCleats: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Active', values: { colorway: 'hazard_amber', accentColor: '#00E5FF', blockSize: 0.52, hasSafetyGuard: true, hasBumperCleats: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Cage Cobalt Unit', values: { colorway: 'cobalt_factory', accentColor: '#FF9E2C', blockSize: 0.56, hasSafetyGuard: false, hasBumperCleats: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['industrial_conveyor_roller', 'hydraulic_press_stamper', 'factory_control_console', 'rotating_hazard_bumper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'cobalt_factory', 'crimson_forge'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const blockSize = clamp(options.blockSize, 0.44, 0.62, 0.52);
    const hasSafetyGuard = options.hasSafetyGuard !== undefined ? Boolean(options.hasSafetyGuard) : true;
    const hasBumperCleats = options.hasBumperCleats !== undefined ? Boolean(options.hasBumperCleats) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, blockSize, hasSafetyGuard, hasBumperCleats, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_amber: { block: '#E8A328', housing: '#3A414A', brass: '#D4A24C', steel: '#B8C4D0', base: '#282D36', rubber: '#22262E', stripe: '#1D2129', glow: '#FF9E2C' },
        cobalt_factory: { block: '#2F6FD6', housing: '#38424F', brass: '#C8A858', steel: '#C2CDD8', base: '#252B33', rubber: '#1E232B', stripe: '#F4C842', glow: '#00E5FF' },
        crimson_forge: { block: '#C93B4B', housing: '#343840', brass: '#D49A42', steel: '#B4BFC9', base: '#23262D', rubber: '#1C1F26', stripe: '#F2B830', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const blockW = 0.82 * S;
    const blockH = blockSize * S;
    const cleatOverhang = hasBumperCleats ? 0.042 * S : 0.018 * S;
    const rSweep = Math.hypot(blockH * 0.5 + cleatOverhang, blockH * 0.5 + cleatOverhang);
    const baseH = 0.16 * S;
    const footH = 0.045 * S;
    const axleY = footH + baseH + rSweep + 0.13 * S;
    const stanchionX = blockW * 0.5 + 0.135 * S;
    const baseW = stanchionX * 2 + 0.62 * S;
    const baseD = Math.max(0.96 * S, rSweep * 2.0 + 0.24 * S);

    const L = strictLayout({
        S,
        footH,
        baseW,
        baseH,
        baseD,
        deckY: footH + baseH,
        blockW,
        blockH,
        cleatOverhang,
        rSweep,
        axleY,
        stanchionX,
        stanchionW: 0.13 * S,
        stanchionD: 0.34 * S,
        rAxle: 0.068 * S,
        rMotor: 0.195 * S,
        motorLen: 0.34 * S,
        motorX: stanchionX + 0.24 * S,
        rGear: 0.22 * S,
        gearX: stanchionX + 0.145 * S,
        rGuard: rSweep + 0.12 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matBase = makeMat('mat_msb_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
    const matRubber = makeMat('mat_msb_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.84, metalness: 0.03, microKind: 'rubber' });
    const matHousing = makeMat('mat_msb_housing', 'metal_hardware', { color: pal.housing, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.84, microKind: 'panel_lines' });
    const matSteel = makeMat('mat_msb_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBlock = makeMat('mat_msb_block', 'primary_surface', { color: pal.block, roughness: 0.44, metalness: 0.14, aoAxis: 'radial_x' });
    const matRotorSteel = makeMat('mat_msb_rotor_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotorRubber = makeMat('mat_msb_rotor_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.82, metalness: 0.04, microKind: 'rubber', aoAxis: 'radial_x' });
    const matBrass = makeMat('mat_msb_brass', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matGlow = makeMat('mat_msb_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_msb_block) matByName.mat_msb_block.color.set(p.block);
        if (matByName.mat_msb_housing) matByName.mat_msb_housing.color.set(p.housing);
        if (matByName.mat_msb_brass) matByName.mat_msb_brass.color.set(p.brass);
        if (matByName.mat_msb_steel) matByName.mat_msb_steel.color.set(p.steel);
        if (matByName.mat_msb_rotor_steel) matByName.mat_msb_rotor_steel.color.set(p.steel);
        if (matByName.mat_msb_base) matByName.mat_msb_base.color.set(p.base);
        if (matByName.mat_msb_beacon) {
            matByName.mat_msb_beacon.color.set(g);
            setDayEmissive(matByName.mat_msb_beacon, g, 0.30);
            setNightEmissive(matByName.mat_msb_beacon, g, 1.55);
        }
    });

    // --- 1. Base Plinth, Shock Feet & Corner Anchor Bolts ---
    const footGeo = makeRoundedBox(0.22 * S, L.footH + 0.015 * S, 0.22 * S, 0.014 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`msb_shock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.baseW * 0.42), (L.footH + 0.015 * S) * 0.5, sz * (L.baseD * 0.39));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const baseSlab = markNamedPart(makeMesh('msb_concrete_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, 2.5)), matBase));
    baseSlab.position.set(0, L.footH + L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const dripTray = makeMesh('msb_center_skid_plate', makeRoundedBox(L.blockW + 0.10 * S, 0.026 * S, L.baseD * 0.68, 0.008 * S, 1, 2.6), matHousing);
    dripTray.position.set(0, L.deckY + 0.008 * S, 0);
    animGroup.add(dripTray);

    const anchorBoltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.016 * S], [0.024 * S, 0.016 * S], [0.024 * S, 0.044 * S], [0, 0.044 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`msb_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matSteel);
            bolt.position.set(sx * (L.baseW * 0.43), L.deckY - 0.004 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    // --- 2. Twin Sculpted Bearing Stanchions & Gusset Braces ---
    const stanchionH = L.axleY - L.deckY;
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stanchionW, stanchionH + 0.03 * S, L.stanchionD, 0.022 * S, 2, 2.45, 0.78));
    const capGeo = makeLatheProfile([[0, -L.stanchionW * 0.58], [0.135 * S, -L.stanchionW * 0.58], [0.135 * S, L.stanchionW * 0.58], [0, L.stanchionW * 0.58]], 16);
    capGeo.rotateZ(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const stanchion = markNamedPart(makeMesh(`msb_stanchion_${tag}`, stanchionGeo, matHousing));
        stanchion.position.set(sx * L.stanchionX, L.deckY + stanchionH * 0.5 - 0.01 * S, 0);
        animGroup.add(stanchion);

        const bearingCap = makeMesh(`msb_pillow_bearing_${tag}`, capGeo, matSteel);
        bearingCap.position.set(sx * L.stanchionX, L.axleY, 0);
        animGroup.add(bearingCap);

        for (const sz of [-1, 1]) {
            const brace = makeStrutBetween(
                `msb_stanchion_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
                [sx * L.stanchionX, L.deckY + 0.02 * S, sz * (L.baseD * 0.34)],
                [sx * L.stanchionX, L.axleY - 0.12 * S, sz * 0.11 * S],
                [0.032 * S, 0.026 * S],
                matHousing,
                { embed: 0.02 * S, radialSeg: 8 }
            );
            animGroup.add(brace);
        }
    }
    stanchionGeo.dispose();
    capGeo.dispose();

    // --- 3. Asymmetric Drive Motor Assembly (+X Side) + Control Box + RPM Gauge + Beacon ---
    const motorGeo = makeLatheProfile([
        [0, 0],
        [L.rMotor * 0.86, 0],
        [L.rMotor, 0.035 * S],
        [L.rMotor, L.motorLen - 0.045 * S],
        [L.rMotor * 0.84, L.motorLen],
        [0, L.motorLen]
    ], 18);
    motorGeo.rotateZ(-Math.PI * 0.5);
    const motorMesh = markNamedPart(makeMesh('msb_drive_motor', motorGeo, matHousing));
    motorMesh.position.set(L.stanchionX + L.stanchionW * 0.35, L.axleY, 0);
    animGroup.add(motorMesh);
    motorGeo.dispose();

    const finGeo = makeLatheProfile([[L.rMotor * 0.94, -0.011 * S], [L.rMotor + 0.024 * S, -0.008 * S], [L.rMotor + 0.024 * S, 0.008 * S], [L.rMotor * 0.94, 0.011 * S]], 18);
    finGeo.rotateZ(-Math.PI * 0.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`msb_motor_fin_${i + 1}`, finGeo, matSteel);
        fin.position.set(L.stanchionX + 0.11 * S + i * 0.062 * S, L.axleY, 0);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const motorPlinth = makeMesh('msb_motor_cradle', makeRoundedBox(0.24 * S, L.axleY - L.rMotor * 0.72 - L.deckY + 0.04 * S, 0.24 * S, 0.018 * S, 2, 2.5), matHousing);
    motorPlinth.position.set(L.motorX, L.deckY + (L.axleY - L.rMotor * 0.72 - L.deckY) * 0.5, 0);
    animGroup.add(motorPlinth);

    const ctrlBox = markNamedPart(makeMesh('msb_control_box', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.24 * S, 0.24 * S, 0.018 * S, 2, 2.5)), matHousing));
    ctrlBox.position.set(L.motorX, L.axleY + L.rMotor + 0.095 * S, 0);
    animGroup.add(ctrlBox);

    const matRpmGauge = makeCanvasDecal('mat_msb_rpm_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.85, Math.PI * 1.95);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 1.95, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.75, h * 0.32);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', w * 0.5, h * 0.78, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('msb_rpm_gauge_decal', ctrlBox, matRpmGauge, [0.15 * S, 0.15 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.02 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const gaugeBezelGeo = new THREE.TorusGeometry(0.078 * S, 0.011 * S, 8, 18);
    const gaugeBezel = makeMesh('msb_gauge_bezel', gaugeBezelGeo, matBrass);
    gaugeBezel.position.set(L.motorX, L.axleY + L.rMotor + 0.115 * S, 0.123 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const ledStrip = makeMesh('msb_ctrl_led_bar', makeRoundedBox(0.14 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.5), matGlow, false);
    ledStrip.position.set(L.motorX, L.axleY + L.rMotor + 0.012 * S, 0.122 * S);
    animGroup.add(ledStrip);

    const matNameplate = makeCanvasDecal('mat_msb_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8EDF2';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MSB-240', w * 0.5, h * 0.44, w * 0.78);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('24 RPM // 400V', w * 0.5, h * 0.74, w * 0.78);
    }, { width: 256, height: 160, transparent: false });
    mountSurfaceDecal('msb_rear_nameplate', ctrlBox, matNameplate, [0.17 * S, 0.105 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const beaconBase = makeMesh('msb_beacon_base', makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.032 * S], [0.048 * S, 0.052 * S], [0, 0.052 * S]], 12), matHousing);
    beaconBase.position.set(L.motorX, L.axleY + L.rMotor + 0.21 * S, 0);
    const beaconDome = makeMesh('msb_status_beacon', new THREE.SphereGeometry(0.052 * S, 12, 10), matGlow, false);
    beaconDome.position.set(L.motorX, L.axleY + L.rMotor + 0.275 * S, 0);
    animGroup.add(beaconBase, beaconDome);

    const conduitGeo = makeTaperedTube([
        [L.motorX + 0.06 * S, L.axleY - 0.14 * S, -0.09 * S],
        [L.motorX + 0.11 * S, L.axleY - 0.24 * S, -0.18 * S],
        [L.motorX + 0.08 * S, L.deckY + 0.08 * S, -0.22 * S],
        [L.motorX + 0.02 * S, L.deckY - 0.01 * S, -0.22 * S]
    ], 0.024 * S, 14, 8, { capEnds: true });
    animGroup.add(makeMesh('msb_power_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    // --- 4. Flanged Pipe Ports (Left Motor End & Right Stanchion) ---
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S], [0.082 * S, 0.032 * S],
        [0.082 * S, 0.11 * S], [0, 0.11 * S]
    ], 14);
    const portLeft = makeMesh('msb_port_flange_l', flangeGeo, matSteel);
    portLeft.rotation.z = -Math.PI * 0.5;
    portLeft.position.set(L.stanchionX + L.stanchionW * 0.35 + L.motorLen - 0.01 * S, L.axleY, 0);
    animGroup.add(portLeft);

    const portRight = makeMesh('msb_port_flange_r', flangeGeo, matSteel);
    portRight.rotation.z = Math.PI * 0.5;
    portRight.position.set(-L.stanchionX - L.stanchionW * 0.42, L.deckY + 0.18 * S, 0);
    animGroup.add(portRight);
    flangeGeo.dispose();

    // --- 5. Exposed Brass Drive Gear (-X Side, Synchronized X-Axis Spin) ---
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-L.gearX, L.axleY, 0], {
        role: 'drive_gear', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.085 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('msb_drive_gear', cogGeo, matBrass)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.065 * S], [0.095 * S, -0.065 * S], [0.095 * S, 0.065 * S], [0, 0.065 * S]], 12);
    gearHubGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('msb_gear_hub', gearHubGeo, matRotorSteel));
    gearHubGeo.dispose();

    // --- 6. Hero Centerpiece: Motorized Spinning Block (rotor_pivot, X-Axis) ---
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
        role: 'spinning_block_rotor', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const axleSpan = L.stanchionX * 2 + 0.34 * S;
    const axleGeo = makeLatheProfile([[0, -axleSpan * 0.5], [L.rAxle, -axleSpan * 0.5], [L.rAxle, axleSpan * 0.5], [0, axleSpan * 0.5]], 14);
    axleGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('msb_main_axle', axleGeo, matRotorSteel)));
    axleGeo.dispose();

    const blockMesh = markNamedPart(makeMesh(
        'msb_spinning_block_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.blockW, L.blockH, L.blockH, 0.048 * S, 2, L.smoothness)),
        matBlock
    ));
    rotorPivot.add(blockMesh);

    const endCollarGeo = makeLatheProfile([[0, -0.025 * S], [0.13 * S, -0.025 * S], [0.13 * S, 0.025 * S], [0, 0.025 * S]], 14);
    endCollarGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const collar = makeMesh(`msb_block_collar_${sx > 0 ? 'l' : 'r'}`, endCollarGeo, matBrass);
        collar.position.set(sx * (L.blockW * 0.5 + 0.012 * S), 0, 0);
        rotorPivot.add(collar);
    }
    endCollarGeo.dispose();

    const cornerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW - 0.06 * S, 0.056 * S, 0.056 * S, 0.014 * S, 2, 2.5));
    const cornerOff = L.blockH * 0.5 - 0.018 * S;
    for (const [idx, [sy, sz]] of [[1, 1], [1, -1], [-1, 1], [-1, -1]].entries()) {
        const rail = makeMesh(`msb_block_corner_rail_${idx + 1}`, cornerRailGeo, matRotorSteel);
        rail.position.set(0, sy * cornerOff, sz * cornerOff);
        rail.rotation.x = Math.PI * 0.25;
        rotorPivot.add(rail);
    }
    cornerRailGeo.dispose();

    const matHazardStripe = makeCanvasDecal('mat_msb_hazard_chevron', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.block;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        const stripeW = 44;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + stripeW, h);
            ctx2d.lineTo(x + stripeW + h * 0.65, 0);
            ctx2d.lineTo(x + h * 0.65, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.18, h * 0.26, w * 0.64, h * 0.48);
        ctx2d.strokeStyle = '#E8EDF2';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(w * 0.19, h * 0.28, w * 0.62, h * 0.44);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION SPIN', w * 0.5, h * 0.60, w * 0.56);
    }, { width: 512, height: 144, transparent: false });

    const decalW = L.blockW * 0.78;
    const decalH = L.blockH * 0.28;
    for (const face of ['+z', '-z', '+y', '-y']) {
        mountSurfaceDecal(`msb_block_hazard_${face.replace('+', 'p').replace('-', 'n')}`, blockMesh, matHazardStripe, [decalW, decalH], {
            face, surfaceOffset: 0.005 * S, parent: rotorPivot
        });
    }

    if (hasBumperCleats) {
        const cleatGeo = makeRoundedBox(L.blockW * 0.72, 0.036 * S, 0.048 * S, 0.010 * S, 2, 2.45);
        const cleatDist = L.blockH * 0.5 + 0.012 * S;
        const cleatOffsets = [
            { y: cleatDist, z: L.blockH * 0.26, rx: 0 },
            { y: cleatDist, z: -L.blockH * 0.26, rx: 0 },
            { y: -cleatDist, z: L.blockH * 0.26, rx: 0 },
            { y: -cleatDist, z: -L.blockH * 0.26, rx: 0 },
            { y: L.blockH * 0.26, z: cleatDist, rx: Math.PI * 0.5 },
            { y: -L.blockH * 0.26, z: cleatDist, rx: Math.PI * 0.5 },
            { y: L.blockH * 0.26, z: -cleatDist, rx: Math.PI * 0.5 },
            { y: -L.blockH * 0.26, z: -cleatDist, rx: Math.PI * 0.5 }
        ];
        for (const [idx, c] of cleatOffsets.entries()) {
            const cleat = makeMesh(`msb_bumper_cleat_${idx + 1}`, cleatGeo, matRotorRubber);
            cleat.position.set(0, c.y, c.z);
            cleat.rotation.x = c.rx;
            rotorPivot.add(cleat);
        }
        cleatGeo.dispose();
    }

    // --- 7. Optional Safety Guard Arch (Strictly Outside 360° Sweep Cylinder) ---
    if (hasSafetyGuard) {
        const guardX = L.stanchionX;
        const guardTopY = L.axleY + L.rGuard;
        const guardZ = -L.rGuard * 0.42;
        const archPts = [
            [-guardX, L.deckY, guardZ],
            [-guardX, L.axleY + 0.08 * S, guardZ],
            [-guardX * 0.82, guardTopY, guardZ * 0.45],
            [0, guardTopY + 0.04 * S, guardZ * 0.25],
            [guardX * 0.82, guardTopY, guardZ * 0.45],
            [guardX, L.axleY + 0.08 * S, guardZ],
            [guardX, L.deckY, guardZ]
        ];
        const guardArchGeo = makeTaperedTube(archPts, 0.026 * S, 24, 10, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('msb_safety_guard_arch', guardArchGeo, matBrass)));
        guardArchGeo.dispose();

        const mountPadGeo = makeRoundedBox(0.11 * S, 0.036 * S, 0.11 * S, 0.010 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const pad = makeMesh(`msb_guard_mount_${tag}`, mountPadGeo, matHousing);
            pad.position.set(sx * guardX, L.deckY + 0.014 * S, guardZ);
            animGroup.add(pad);

            const tie = makeStrutBetween(
                `msb_guard_tie_${tag}`,
                [sx * guardX, L.axleY + 0.04 * S, -0.06 * S],
                [sx * guardX, L.axleY + 0.08 * S, guardZ],
                0.018 * S,
                matSteel,
                { embed: 0.015 * S, radialSeg: 8 }
            );
            animGroup.add(tie);
        }
        mountPadGeo.dispose();
    }

    // --- 8. Standard Sockets & Analytical Colliders ---
    addSocket('port_a', animGroup, [L.stanchionX + L.stanchionW * 0.35 + L.motorLen + 0.10 * S, L.axleY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-L.stanchionX - L.stanchionW * 0.42 - 0.11 * S, L.deckY + 0.18 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([baseSlab, motorMesh, ctrlBox], { name: 'col_msb_chassis', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_msb_spinning_block', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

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