// Asset: mech_cooling_vent_grille | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Recessed armored cowling, concentric Z-axis turbine fan, adjustable louver slats, optional exhaust hood, thermal dial gauge, rear copper heat-exchanger.

export const meta = {
    id: 'mech_cooling_vent_grille',
    name: 'Mech Cooling Vent Grille',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'cooling_vent'],
    sceneTags: ['mech', 'cooling', 'vent', 'grille', 'fan', 'turbine', 'machinery', 'industrial', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_gunmetal', options: ['tactical_gunmetal', 'hazard_amber', 'arctic_titan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 7, min: 5, max: 9, step: 1 },
        louverCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasExhaustHood: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Gunmetal Vent', values: { colorway: 'tactical_gunmetal', accentColor: '', bladeCount: 7, louverCount: 5, hasExhaustHood: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Arctic Module', values: { colorway: 'arctic_titan', accentColor: '', bladeCount: 5, louverCount: 3, hasExhaustHood: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Hazard Exhaust', values: { colorway: 'hazard_amber', accentColor: '', bladeCount: 9, louverCount: 7, hasExhaustHood: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Thermal Overdrive', values: { colorway: 'tactical_gunmetal', accentColor: '#00E5FF', bladeCount: 7, louverCount: 6, hasExhaustHood: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Flush Hazard Grille', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', bladeCount: 6, louverCount: 4, hasExhaustHood: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mech_hydraulic_actuator_arm', 'mech_coolant_manifold_tank', 'mech_power_core_capacitor', 'mech_service_gantry_platform'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_gunmetal', 'hazard_amber', 'arctic_titan'], 'tactical_gunmetal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 5, 9, 7);
    const louverCount = clampInt(options.louverCount, 3, 7, 5);
    const hasExhaustHood = options.hasExhaustHood !== undefined ? Boolean(options.hasExhaustHood) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, louverCount, hasExhaustHood, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_gunmetal: { armor: '#434C58', frame: '#292F38', rotor: '#B8C4D0', hardware: '#D4A24C', copper: '#B86B43', base: '#22262E', glow: '#00E5FF' },
        hazard_amber: { armor: '#D69428', frame: '#2B3038', rotor: '#DCE4EC', hardware: '#3A414A', copper: '#A85D3B', base: '#20242C', glow: '#FF9E2C' },
        arctic_titan: { armor: '#CFD8E2', frame: '#3B4452', rotor: '#8FA0B2', hardware: '#D4A24C', copper: '#B56E4A', base: '#282E36', glow: '#3B9BFF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_gunmetal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smoothness: roleProfile.smoothness || 2.45,
        baseW: 1.38 * S,
        baseH: 0.14 * S,
        baseD: 0.78 * S,
        shroudW: 1.18 * S,
        shroudH: 1.08 * S,
        shroudD: 0.54 * S,
        bezelBorder: 0.12 * S,
        recessDepth: 0.24 * S,
        axleY: 0.14 * S + 0.54 * S,
        fanZ: 0.125 * S,
        louverZ: 0.235 * S,
        rFan: 0.39 * S,
        rHub: 0.115 * S,
        rPipe: 0.125 * S,
        rGauge: 0.095 * S,
        bladeCount,
        louverCount
    });

    const matBase = makeMat('mat_vent_rubber_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matArmor = makeMat('mat_vent_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.80,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_vent_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.50, metalness: 0.42, hdrMetalness: 0.72, microKind: 'metal'
    });
    const matRotor = makeMat('mat_vent_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matHardware = makeMat('mat_vent_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCopper = makeMat('mat_vent_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_vent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_vent_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D69428';
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h);
            ctx2d.lineTo(i * 44 + 20, h);
            ctx2d.lineTo(i * 44 + 34, h - 22);
            ctx2d.lineTo(i * 44 + 14, h - 22);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MECH-VENT 09 // EXHAUST', w * 0.5, h * 0.38, w - 36);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.12 });

    const matGauge = makeCanvasDecal('mat_vent_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, -Math.PI * 0.25, Math.PI * 0.18);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TEMP', w * 0.5, h * 0.76, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_gunmetal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vent_armor) matByName.mat_vent_armor.color.set(p.armor);
        if (matByName.mat_vent_frame) matByName.mat_vent_frame.color.set(p.frame);
        if (matByName.mat_vent_rotor) matByName.mat_vent_rotor.color.set(p.rotor);
        if (matByName.mat_vent_hardware) matByName.mat_vent_hardware.color.set(p.hardware);
        if (matByName.mat_vent_glow) {
            matByName.mat_vent_glow.color.set(g);
            setDayEmissive(matByName.mat_vent_glow, g, 0.30);
            setNightEmissive(matByName.mat_vent_glow, g, 1.55);
        }
        if (matByName.mat_vent_gauge) {
            setDayEmissive(matByName.mat_vent_gauge, g, 0.25);
            setNightEmissive(matByName.mat_vent_gauge, g, 1.25);
        }
    });

    const basePlinth = markNamedPart(makeMesh(
        'vent_isolation_plinth',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, L.smoothness),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.16 * S, 0.018 * S, 1, 2.5));
    const boltGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.052 * S, 0.009 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const gusset = makeMesh(`vent_mount_gusset_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, gussetGeo, matFrame);
            gusset.position.set(sx * (L.shroudW * 0.5 + 0.02 * S), L.baseH + 0.065 * S, sz * (L.shroudD * 0.32));
            animGroup.add(gusset);

            const bolt = makeMesh(`vent_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.014 * S, sz * (L.baseD * 0.38));
            animGroup.add(bolt);
        }
    }
    gussetGeo.dispose();
    boltGeo.dispose();

    const shroudGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(L.shroudW, L.shroudH, L.shroudD, L.bezelBorder, L.recessDepth, 0.026 * S, { face: '+z' })
    );
    const shroud = markNamedPart(makeMesh('vent_armored_shroud', shroudGeo, matArmor));
    shroud.position.set(0, L.axleY, 0);
    animGroup.add(shroud);
    shroudGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.09 * S, 0.020 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bumper = makeMesh(`vent_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bumperGeo, matFrame);
            bumper.position.set(
                sx * (L.shroudW * 0.5 - 0.05 * S),
                L.axleY + sy * (L.shroudH * 0.5 - 0.05 * S),
                L.shroudD * 0.5 - 0.025 * S
            );
            animGroup.add(bumper);
        }
    }
    bumperGeo.dispose();

    const rivetGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.012 * S], [0.012 * S, 0.022 * S], [0, 0.024 * S]], 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rivetPositions = [
        [-0.36, 0.48], [0.36, 0.48], [-0.36, -0.48], [0.36, -0.48],
        [-0.53, 0.24], [-0.53, -0.24], [0.53, 0.24], [0.53, -0.24]
    ];
    for (const [idx, [rx, ry]] of rivetPositions.entries()) {
        const rivet = makeMesh(`vent_bezel_rivet_${idx + 1}`, rivetGeo, matHardware);
        rivet.position.set(rx * S, L.axleY + ry * S, L.shroudD * 0.5 - 0.004 * S);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    mountSurfaceDecal('vent_front_stencil', shroud, matStencil, [0.42 * S, 0.082 * S], {
        face: '+z', offsetUV: [0, L.shroudH * 0.5 - 0.062 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const cowlingRingGeo = new THREE.TorusGeometry(L.rFan + 0.032 * S, 0.026 * S, 8, 24);
    const cowlingRing = markNamedPart(makeMesh('vent_intake_ring', cowlingRingGeo, matFrame));
    cowlingRing.position.set(0, L.axleY, L.fanZ + 0.015 * S);
    animGroup.add(cowlingRing);
    cowlingRingGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.fanZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rHub, -0.055 * S], [L.rHub * 1.04, 0.012 * S],
        [L.rHub * 0.68, 0.055 * S], [0, 0.072 * S]
    ], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('vent_fan_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const bladeLen = L.rFan - L.rHub * 0.55;
    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, bladeLen, 0.022 * S, 0.007 * S, 1, 2.4));
    for (let b = 0; b < L.bladeCount; b++) {
        const ang = (b / L.bladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.name = `vent_blade_arm_${b + 1}`;
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`vent_fan_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(0, L.rHub * 0.55 + bladeLen * 0.5, 0);
        blade.rotation.y = 0.44;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    const innerApertureW = L.shroudW - L.bezelBorder * 2 + 0.03 * S;
    const innerApertureH = L.shroudH - L.bezelBorder * 2;
    const ribGeo = makeRoundedBox(0.032 * S, innerApertureH + 0.03 * S, 0.028 * S, 0.007 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`vent_grille_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matFrame);
        rib.position.set(sx * 0.21 * S, L.axleY, L.louverZ - 0.024 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerApertureW, 0.034 * S, 0.078 * S, 0.008 * S, 1, 2.5));
    const slatSpan = innerApertureH - 0.14 * S;
    for (let i = 0; i < L.louverCount; i++) {
        const t = L.louverCount === 1 ? 0.5 : i / (L.louverCount - 1);
        const yPos = L.axleY - slatSpan * 0.5 + t * slatSpan;
        const slat = markNamedPart(makeMesh(`vent_louver_slat_${i + 1}`, slatGeo, matFrame));
        slat.position.set(0, yPos, L.louverZ);
        slat.rotation.x = 0.42;
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rPipe * 1.32, 0], [L.rPipe * 1.32, 0.042 * S],
        [L.rPipe, 0.042 * S], [L.rPipe, 0.18 * S], [L.rPipe * 1.24, 0.18 * S],
        [L.rPipe * 1.24, 0.22 * S], [0, 0.22 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const pipe = markNamedPart(makeMesh(`vent_coolant_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matHardware));
        pipe.rotation.z = -sgn * Math.PI * 0.5;
        pipe.position.set(sgn * (L.shroudW * 0.5 - 0.02 * S), L.axleY - 0.16 * S, -0.04 * S);
        animGroup.add(pipe);
    }
    flangeGeo.dispose();

    const gaugeBodyGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rGauge, -0.045 * S], [L.rGauge * 1.06, 0.035 * S],
        [L.rGauge * 0.96, 0.052 * S], [0, 0.052 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('vent_temp_gauge_pod', gaugeBodyGeo, matFrame));
    gaugeBody.position.set(-(L.shroudW * 0.5 + 0.065 * S), L.axleY + 0.22 * S, 0.04 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const gaugeArm = makeStrutBetween(
        'vent_gauge_bracket',
        [-(L.shroudW * 0.5 - 0.03 * S), L.axleY + 0.22 * S, 0.02 * S],
        [-(L.shroudW * 0.5 + 0.065 * S), L.axleY + 0.22 * S, 0.02 * S],
        0.032 * S, matHardware, { parent: animGroup }
    );
    gaugeArm.name = 'vent_gauge_bracket';

    const gaugeBezelGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.013 * S, 8, 18);
    const gaugeBezel = makeMesh('vent_gauge_bezel', gaugeBezelGeo, matHardware);
    gaugeBezel.position.set(-(L.shroudW * 0.5 + 0.065 * S), L.axleY + 0.22 * S, 0.094 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    mountSurfaceDecal('vent_temp_gauge_dial', gaugeBody, matGauge, [L.rGauge * 1.66, L.rGauge * 1.66], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const ledHousing = makeMesh('vent_status_led_housing', makeRoundedBox(0.065 * S, 0.34 * S, 0.095 * S, 0.014 * S, 1, 2.5), matFrame);
    ledHousing.position.set(L.shroudW * 0.5 + 0.022 * S, L.axleY + 0.20 * S, 0.08 * S);
    animGroup.add(ledHousing);

    const ledStrip = markNamedPart(makeMesh('vent_status_led_strip', makeRoundedBox(0.028 * S, 0.26 * S, 0.045 * S, 0.008 * S, 1, 2.4), matGlow, false));
    ledStrip.position.set(L.shroudW * 0.5 + 0.046 * S, L.axleY + 0.20 * S, 0.11 * S);
    animGroup.add(ledStrip);

    const handlePts = [
        [L.shroudW * 0.5 - 0.02 * S, L.axleY + 0.36 * S, -0.14 * S],
        [L.shroudW * 0.5 + 0.09 * S, L.axleY + 0.34 * S, -0.14 * S],
        [L.shroudW * 0.5 + 0.09 * S, L.axleY + 0.04 * S, -0.14 * S],
        [L.shroudW * 0.5 - 0.02 * S, L.axleY + 0.02 * S, -0.14 * S]
    ];
    const grabHandle = markNamedPart(makeMesh('vent_service_handle', makeTaperedTube(handlePts, 0.018 * S, 12, 8), matHardware));
    animGroup.add(grabHandle);

    const rearFrame = markNamedPart(makeMesh(
        'vent_rear_radiator_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.78 * S, 0.09 * S, 0.022 * S, 1, 2.5)),
        matFrame
    ));
    rearFrame.position.set(0, L.axleY + 0.02 * S, -(L.shroudD * 0.5 + 0.025 * S));
    animGroup.add(rearFrame);

    const coilGeo = makeLatheProfile([[0, -0.38 * S], [0.026 * S, -0.38 * S], [0.026 * S, 0.38 * S], [0, 0.38 * S]], 10);
    coilGeo.rotateZ(Math.PI * 0.5);
    for (let c = 0; c < 4; c++) {
        const coil = makeMesh(`vent_copper_coil_${c + 1}`, coilGeo, matCopper);
        coil.position.set(0, L.axleY - 0.22 * S + c * 0.155 * S, -(L.shroudD * 0.5 + 0.072 * S));
        animGroup.add(coil);
    }
    coilGeo.dispose();

    const rearBox = makeMesh('vent_rear_junction_box', makeRoundedBox(0.28 * S, 0.22 * S, 0.11 * S, 0.018 * S, 1, 2.5), matArmor);
    rearBox.position.set(-0.26 * S, L.baseH + 0.16 * S, -(L.shroudD * 0.5 + 0.06 * S));
    animGroup.add(rearBox);

    makeStrutBetween(
        'vent_rear_conduit_a',
        [-0.20 * S, L.baseH + 0.10 * S, -(L.shroudD * 0.5 + 0.06 * S)],
        [-0.20 * S, L.baseH - 0.02 * S, -(L.shroudD * 0.5 + 0.06 * S)],
        0.024 * S, matHardware, { parent: animGroup }
    );
    makeStrutBetween(
        'vent_rear_conduit_b',
        [-0.32 * S, L.baseH + 0.10 * S, -(L.shroudD * 0.5 + 0.06 * S)],
        [-0.32 * S, L.baseH - 0.02 * S, -(L.shroudD * 0.5 + 0.06 * S)],
        0.024 * S, matHardware, { parent: animGroup }
    );

    const topY = L.axleY + L.shroudH * 0.5;
    if (hasExhaustHood) {
        const hoodPlate = markNamedPart(makeMesh(
            'vent_exhaust_deflector_hood',
            bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW + 0.06 * S, 0.075 * S, 0.44 * S, 0.020 * S, 2, 2.5)),
            matArmor
        ));
        hoodPlate.position.set(0, topY + 0.085 * S, 0.14 * S);
        hoodPlate.rotation.x = 0.28;
        animGroup.add(hoodPlate);

        const cheekGeo = makeRoundedBox(0.065 * S, 0.14 * S, 0.26 * S, 0.014 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const cheek = makeMesh(`vent_hood_bracket_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
            cheek.position.set(sx * (L.shroudW * 0.5 - 0.04 * S), topY + 0.045 * S, 0.05 * S);
            animGroup.add(cheek);
        }
        cheekGeo.dispose();

        const beaconBase = makeMesh(
            'vent_beacon_collar',
            makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.038 * S], [0.050 * S, 0.055 * S], [0, 0.055 * S]], 10),
            matFrame
        );
        beaconBase.position.set(-0.34 * S, topY - 0.008 * S, -0.11 * S);
        const beaconDome = markNamedPart(makeMesh('vent_thermal_beacon', new THREE.SphereGeometry(0.054 * S, 10, 8), matGlow, false));
        beaconDome.position.set(-0.34 * S, topY + 0.052 * S, -0.11 * S);
        animGroup.add(beaconBase, beaconDome);

        const lugGeo = new THREE.TorusGeometry(0.055 * S, 0.016 * S, 8, 14);
        const lug = makeMesh('vent_lifting_lug_l', lugGeo, matHardware);
        lug.position.set(0.36 * S, topY + 0.022 * S, -0.11 * S);
        animGroup.add(lug);
        lugGeo.dispose();
    } else {
        const hatchGeo = makeRoundedBox(0.38 * S, 0.036 * S, 0.28 * S, 0.010 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const hatch = makeMesh(`vent_top_hatch_${sx > 0 ? 'l' : 'r'}`, hatchGeo, matFrame);
            hatch.position.set(sx * 0.24 * S, topY + 0.010 * S, -0.02 * S);
            animGroup.add(hatch);
        }
        hatchGeo.dispose();

        const lugGeo = new THREE.TorusGeometry(0.052 * S, 0.015 * S, 8, 14);
        for (const sx of [-1, 1]) {
            const lug = makeMesh(`vent_flush_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matHardware);
            lug.position.set(sx * 0.44 * S, topY + 0.020 * S, -0.10 * S);
            animGroup.add(lug);
        }
        lugGeo.dispose();
    }

    addSocket('port_a', animGroup, [-(L.shroudW * 0.5 + 0.20 * S), L.axleY - 0.16 * S, -0.04 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.shroudW * 0.5 + 0.20 * S, L.axleY - 0.16 * S, -0.04 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('exhaust_fx', animGroup, [0, L.axleY, L.shroudD * 0.5 + 0.04 * S], [0, 0, 0], { accepts: ['vfx_thruster'] });
    addAutoCollider(animGroup, { name: 'col_vent_grille_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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