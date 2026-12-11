// Asset: repair_drone | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Coaxial ducted hover repair drone with dual articulated hydraulic tool arms & grounded landing skids.

export const meta = {
    id: 'repair_drone',
    name: 'Orbital Repair Drone',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.95,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'hover_drone', 'repair_tools', 'pipe_ports'],
    sceneTags: ['drone', 'repair', 'robot', 'scifi', 'space', 'machinery', 'utility', 'welder'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'industrial_amber',
            options: ['industrial_amber', 'orbital_white', 'rescue_cobalt']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasSideThrusters: { type: 'boolean', group: 'structure', default: true },
        hasToolRack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Industrial Amber Drone',
            values: {
                colorway: 'industrial_amber',
                accentColor: '',
                bladeCount: 4,
                hasSideThrusters: true,
                hasToolRack: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact 3-Blade Scout',
            values: {
                colorway: 'orbital_white',
                accentColor: '',
                bladeCount: 3,
                hasSideThrusters: false,
                hasToolRack: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Heavy 6-Blade Rescue Unit',
            values: {
                colorway: 'rescue_cobalt',
                accentColor: '',
                bladeCount: 6,
                hasSideThrusters: true,
                hasToolRack: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night Diagnostics Mode',
            values: {
                colorway: 'industrial_amber',
                accentColor: '#00E5FF',
                bladeCount: 4,
                hasSideThrusters: true,
                hasToolRack: false,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Orbital Maintenance Rig',
            values: {
                colorway: 'orbital_white',
                accentColor: '#FF9E2C',
                bladeCount: 5,
                hasSideThrusters: false,
                hasToolRack: true,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: ['orbital_docking_pad', 'plasma_welder_turret', 'cargo_loader_bot', 'space_battery_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_amber', 'orbital_white', 'rescue_cobalt'], 'industrial_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 3, 6, 4);
    const hasSideThrusters = options.hasSideThrusters !== undefined ? Boolean(options.hasSideThrusters) : true;
    const hasToolRack = options.hasToolRack !== undefined ? Boolean(options.hasToolRack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasSideThrusters, hasToolRack, nightMode, scale: S });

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
        industrial_amber: { hull: '#E89B2D', cowl: '#F4C152', frame: '#363D47', brass: '#D4A24C', rotor: '#B8C4D0', glow: '#00E5FF' },
        orbital_white: { hull: '#E6ECF2', cowl: '#C93B4B', frame: '#3A424E', brass: '#C8A45D', rotor: '#B0BCC8', glow: '#00E5FF' },
        rescue_cobalt: { hull: '#2F6FD6', cowl: '#E6ECF2', frame: '#2E3540', brass: '#D4A24C', rotor: '#C4D0DC', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyY: 0.56 * S,
        bodyW: 0.68 * S,
        bodyH: 0.46 * S,
        bodyD: 0.72 * S,
        skidSpanX: 0.34 * S,
        skidLen: 0.74 * S,
        rSkid: 0.028 * S,
        rotorLocalY: 0.34 * S,
        rotorLocalZ: 0.02 * S,
        rRotor: 0.36 * S,
        rShroud: 0.41 * S,
        podOffsetX: 0.54 * S,
        podLocalY: 0.08 * S,
        podLocalZ: -0.02 * S,
        rPod: 0.17 * S,
        rPodRotor: 0.145 * S,
        rEye: 0.135 * S,
        rGauge: 0.088 * S,
        shoulderX: 0.35 * S,
        shoulderY: -0.03 * S,
        shoulderZ: 0.16 * S,
        upperArmLen: 0.24 * S,
        forearmLen: 0.23 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matHull = makeMat('mat_drone_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.08, clearcoat: 0.24, clearcoatRoughness: 0.32, microKind: 'panel_lines'
    });
    const matCowl = makeMat('mat_drone_cowl', 'cloth_accent', {
        color: pal.cowl, roughness: 0.46, metalness: 0.06, clearcoat: 0.18
    });
    const matFrame = makeMat('mat_drone_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matRotor = makeMat('mat_drone_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_drone_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_drone_rubber', 'secondary_trim', {
        color: '#262A30', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matLens = makeMat('mat_drone_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_drone_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drone_hull) matByName.mat_drone_hull.color.set(p.hull);
        if (matByName.mat_drone_cowl) matByName.mat_drone_cowl.color.set(p.cowl);
        if (matByName.mat_drone_frame) matByName.mat_drone_frame.color.set(p.frame);
        if (matByName.mat_drone_rotor) matByName.mat_drone_rotor.color.set(p.rotor);
        if (matByName.mat_drone_brass) matByName.mat_drone_brass.color.set(p.brass);
        if (matByName.mat_drone_glow) {
            matByName.mat_drone_glow.color.set(g);
            setDayEmissive(matByName.mat_drone_glow, g, 0.38);
            setNightEmissive(matByName.mat_drone_glow, g, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.bodyY, 0], {
        role: 'chassis',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-180, 180], z: [-12, 12] },
        idleMotion: { bobAmpMeters: 0.03 * S, bobHz: 0.85 }
    }));

    const hullCore = markNamedPart(makeMesh(
        'drone_hull_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.095 * S, 2, L.smoothness)),
        matHull
    ));
    chassisPivot.add(hullCore);

    const upperCowl = markNamedPart(makeMesh(
        'drone_upper_cowl',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.88, 0.12 * S, L.bodyD * 0.84, 0.045 * S, 2, 2.35)),
        matCowl
    ));
    upperCowl.position.set(0, L.bodyH * 0.45, -0.02 * S);
    chassisPivot.add(upperCowl);

    const bellyPan = markNamedPart(makeMesh(
        'drone_belly_pan',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.78, 0.11 * S, L.bodyD * 0.78, 0.035 * S, 2, 2.4)),
        matFrame
    ));
    bellyPan.position.set(0, -L.bodyH * 0.45, 0);
    chassisPivot.add(bellyPan);

    const bumperGeo = makeRoundedBox(L.bodyW * 0.94, 0.075 * S, 0.08 * S, 0.022 * S, 2, 2.4);
    const frontBumper = makeMesh('drone_front_bumper', bumperGeo, matRubber);
    frontBumper.position.set(0, -L.bodyH * 0.28, L.bodyD * 0.48);
    chassisPivot.add(frontBumper);
    bumperGeo.dispose();

    const ventNozzleGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.16 * S, 0.03 * S], [0.11 * S, 0.09 * S], [0, 0.09 * S]
    ], 16);
    const ventralThruster = markNamedPart(makeMesh('drone_ventral_thruster', ventNozzleGeo, matFrame));
    ventralThruster.position.set(0, -L.bodyH * 0.58, -0.02 * S);
    chassisPivot.add(ventralThruster);
    ventNozzleGeo.dispose();

    const ventralCore = makeMesh('drone_ventral_glow', new THREE.CylinderGeometry(0.085 * S, 0.085 * S, 0.02 * S, 12), matGlow, false);
    ventralCore.position.set(0, -L.bodyH * 0.585, -0.02 * S);
    chassisPivot.add(ventralCore);

    const skidRailPoints = [
        [0, 0.07 * S, L.skidLen * 0.54],
        [0, 0.015 * S, L.skidLen * 0.36],
        [0, 0, 0],
        [0, 0.015 * S, -L.skidLen * 0.36],
        [0, 0.06 * S, -L.skidLen * 0.52]
    ];
    const skidGeo = makeTaperedTube(skidRailPoints, L.rSkid, 18, 10);
    const footPadGeo = makeRoundedBox(0.075 * S, 0.032 * S, 0.14 * S, 0.01 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skid = markNamedPart(makeMesh(`drone_landing_skid_${tag}`, skidGeo, matFrame));
        skid.position.set(sgn * L.skidSpanX, -L.bodyY + L.rSkid, 0);
        chassisPivot.add(skid);

        for (const sz of [-1, 1]) {
            const pad = makeMesh(`drone_skid_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
            pad.position.set(sgn * L.skidSpanX, -L.bodyY + 0.016 * S, sz * L.skidLen * 0.24);
            chassisPivot.add(pad);

            makeStrutBetween(
                `drone_skid_strut_${tag}_${sz > 0 ? 'f' : 'b'}`,
                [sgn * (L.bodyW * 0.30), -L.bodyH * 0.42, sz * 0.16 * S],
                [sgn * L.skidSpanX, -L.bodyY + L.rSkid * 1.4, sz * L.skidLen * 0.24],
                0.024 * S,
                matFrame,
                { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot }
            );
        }
    }
    skidGeo.dispose();
    footPadGeo.dispose();

    const eyeBezelGeo = makeLatheProfile([
        [0, 0], [L.rEye * 1.18, 0], [L.rEye * 1.18, 0.04 * S],
        [L.rEye * 1.04, 0.08 * S], [L.rEye * 0.86, 0.08 * S],
        [L.rEye * 0.84, 0.025 * S], [0, 0.025 * S]
    ], 20);
    eyeBezelGeo.rotateX(Math.PI * 0.5);
    const eyeBezel = markNamedPart(makeMesh('drone_sensor_bezel', eyeBezelGeo, matFrame));
    eyeBezel.position.set(-0.08 * S, 0.03 * S, L.bodyD * 0.48);
    chassisPivot.add(eyeBezel);
    eyeBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chassisPivot, [-0.08 * S, 0.03 * S, L.bodyD * 0.525], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    }));
    const irisRingGeo = new THREE.TorusGeometry(L.rEye * 0.56, 0.018 * S, 8, 20);
    corePivot.add(makeMesh('drone_eye_iris_ring', irisRingGeo, matGlow, false));
    irisRingGeo.dispose();
    const pupilDot = makeMesh('drone_eye_pupil', new THREE.SphereGeometry(L.rEye * 0.28, 12, 10), matGlow, false);
    pupilDot.scale.set(1, 1, 0.45);
    corePivot.add(pupilDot);

    const lensGeo = new THREE.SphereGeometry(L.rEye * 0.88, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.52);
    lensGeo.rotateX(Math.PI * 0.5);
    const lensDome = markNamedPart(makeMesh('drone_sensor_lens', lensGeo, matLens, false));
    lensDome.position.set(-0.08 * S, 0.03 * S, L.bodyD * 0.515);
    chassisPivot.add(lensDome);
    lensGeo.dispose();

    const hudHousing = markNamedPart(makeMesh(
        'drone_telemetry_panel',
        makeRecessedPanel(0.20 * S, 0.16 * S, 0.045 * S, 0.02 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' }),
        matFrame
    ));
    hudHousing.position.set(0.18 * S, 0.04 * S, L.bodyD * 0.505);
    chassisPivot.add(hudHousing);

    const matScreenDecal = makeCanvasDecal('mat_drone_screen_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D151F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('SYS OK', 26, 62, w - 52);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(26, 92, w * 0.62, 22);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(26, 128, w * 0.48, 22);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('PWR 98%', 26, 192, w - 52);
    }, {
        width: 256,
        height: 256,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35
    });
    mountSurfaceDecal('drone_screen_readout', hudHousing, matScreenDecal, [0.15 * S, 0.11 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.016 * S,
        surfaceOffset: 0.004 * S,
        parent: chassisPivot
    });

    const mastGeo = makeLatheProfile([
        [0, 0], [0.12 * S, 0], [0.11 * S, 0.05 * S], [0.075 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    const rotorMast = markNamedPart(makeMesh('drone_rotor_mast', mastGeo, matFrame));
    rotorMast.position.set(0, L.bodyH * 0.48, L.rotorLocalZ);
    chassisPivot.add(rotorMast);
    mastGeo.dispose();

    const shroudGeo = makeLatheProfile([
        [L.rShroud * 0.88, -0.045 * S],
        [L.rShroud, -0.045 * S],
        [L.rShroud * 1.03, 0],
        [L.rShroud, 0.045 * S],
        [L.rShroud * 0.88, 0.045 * S],
        [L.rShroud * 0.86, 0],
        [L.rShroud * 0.88, -0.045 * S]
    ], 28);
    const mainShroud = markNamedPart(makeMesh('drone_rotor_shroud', shroudGeo, matFrame));
    mainShroud.position.set(0, L.rotorLocalY, L.rotorLocalZ);
    chassisPivot.add(mainShroud);
    shroudGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        makeStrutBetween(
            `drone_shroud_strut_${i + 1}`,
            [cx * 0.08 * S, L.rotorLocalY - 0.055 * S, L.rotorLocalZ + cz * 0.08 * S],
            [cx * (L.rShroud * 0.92), L.rotorLocalY - 0.01 * S, L.rotorLocalZ + cz * (L.rShroud * 0.92)],
            0.018 * S,
            matFrame,
            { embed: 0.016 * S, radialSeg: 8, parent: chassisPivot }
        );
    }

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', chassisPivot, [0, L.rotorLocalY, L.rotorLocalZ], {
        role: 'rotor_spin',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.04 * S], [0.075 * S, -0.04 * S], [0.085 * S, 0.01 * S],
        [0.055 * S, 0.055 * S], [0, 0.068 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('drone_rotor_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const bladePts = [
        [0.05 * S, -0.018 * S],
        [L.rRotor * 0.96, -0.036 * S],
        [L.rRotor, 0],
        [L.rRotor * 0.94, 0.036 * S],
        [0.05 * S, 0.022 * S]
    ];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.014 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 });
    for (let b = 0; b < bladeCount; b++) {
        const bGroup = makeOffsetGroup(rotorPivot, `drone_blade_frame_${b + 1}`, {
            rot: [0, (b / bladeCount) * Math.PI * 2, 0]
        });
        const blade = makeMesh(`drone_rotor_blade_${b + 1}`, bladeGeo, matRotor);
        blade.rotation.x = 0.18;
        bGroup.add(blade);
    }
    bladeGeo.dispose();

    const batteryPack = markNamedPart(makeMesh(
        'drone_rear_battery',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.28 * S, 0.16 * S, 0.032 * S, 2, 2.4)),
        matFrame
    ));
    batteryPack.position.set(0, 0.01 * S, -L.bodyD * 0.50);
    chassisPivot.add(batteryPack);

    const finGeo = makeRoundedBox(0.32 * S, 0.022 * S, 0.04 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`drone_rear_cooling_fin_${f + 1}`, finGeo, matBrass);
        fin.position.set(0, -0.07 * S + f * 0.06 * S, -L.bodyD * 0.59);
        chassisPivot.add(fin);
    }
    finGeo.dispose();

    const gaugeDialGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.036 * S], [L.rGauge * 0.86, 0.042 * S], [0, 0.042 * S]
    ], 16);
    gaugeDialGeo.rotateX(-Math.PI * 0.5);
    const gaugeDial = markNamedPart(makeMesh('drone_pressure_gauge_body', gaugeDialGeo, matBrass));
    gaugeDial.position.set(0.22 * S, 0.12 * S, -L.bodyD * 0.49);
    chassisPivot.add(gaugeDial);
    gaugeDialGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_drone_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('BAR', w * 0.34, h * 0.78, w * 0.40);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15
    });
    const gaugeFaceSize = L.rGauge * 1.56;
    mountSurfaceDecal('drone_pressure_gauge_face', gaugeDial, matGaugeDecal, [gaugeFaceSize, gaugeFaceSize], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.004 * S,
        parent: chassisPivot
    });

    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.03 * S], [0.052 * S, 0.03 * S], [0.052 * S, 0.075 * S], [0, 0.075 * S]
    ], 14);
    portFlangeGeo.rotateX(-Math.PI * 0.5);
    const rearPort = markNamedPart(makeMesh('drone_charge_port', portFlangeGeo, matBrass));
    rearPort.position.set(-0.20 * S, -0.08 * S, -L.bodyD * 0.49);
    chassisPivot.add(rearPort);
    portFlangeGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.044 * S, 0.045 * S], [0, 0.045 * S]
    ], 12);
    const beaconBase = makeMesh('drone_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(0.24 * S, L.bodyH * 0.46, -0.46 * S);
    chassisPivot.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDome = markNamedPart(makeMesh('drone_status_beacon', new THREE.SphereGeometry(0.042 * S, 12, 10), matGlow, false));
    beaconDome.position.set(0.24 * S, L.bodyH * 0.46 + 0.06 * S, -0.46 * S);
    chassisPivot.add(beaconDome);

    makeStrutBetween(
        'drone_beacon_bracket',
        [0.24 * S, L.bodyH * 0.36, -L.bodyD * 0.44],
        [0.24 * S, L.bodyH * 0.46, -0.46 * S],
        0.018 * S,
        matFrame,
        { embed: 0.018 * S, radialSeg: 8, parent: chassisPivot }
    );

    const antBase = makeMesh('drone_antenna_base', makeRoundedBox(0.06 * S, 0.06 * S, 0.06 * S, 0.012 * S, 1, 2.4), matFrame);
    antBase.position.set(-0.24 * S, L.bodyH * 0.38, -0.46 * S);
    chassisPivot.add(antBase);
    makeStrutBetween(
        'drone_antenna_bracket',
        [-0.24 * S, L.bodyH * 0.34, -L.bodyD * 0.42],
        [-0.24 * S, L.bodyH * 0.38, -0.46 * S],
        0.016 * S,
        matFrame,
        { embed: 0.016 * S, radialSeg: 8, parent: chassisPivot }
    );
    makeStrutBetween(
        'drone_telemetry_antenna',
        [-0.24 * S, L.bodyH * 0.40, -0.46 * S],
        [-0.29 * S, L.bodyH * 0.40 + 0.34 * S, -0.52 * S],
        [0.012 * S, 0.005 * S],
        matBrass,
        { embed: 0.016 * S, radialSeg: 8, parent: chassisPivot }
    );
    const antTip = makeMesh('drone_antenna_tip', new THREE.SphereGeometry(0.016 * S, 8, 8), matGlow, false);
    antTip.position.set(-0.29 * S, L.bodyH * 0.40 + 0.34 * S, -0.52 * S);
    chassisPivot.add(antTip);

    const boltGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`drone_cowl_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.bodyW * 0.36), L.bodyH * 0.56, sz * (L.bodyD * 0.32));
            chassisPivot.add(bolt);
        }
    }
    boltGeo.dispose();

    const matTopStencil = makeCanvasDecal('mat_drone_top_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(16, 16, w - 32, 46);
        ctx2d.fillStyle = '#F4C152';
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(28 + i * 38, 22, 18, 34);
        }
        ctx2d.fillStyle = '#1E232B';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('RD-09', 56, 118, w - 112);
    }, { width: 256, height: 140 });
    mountSurfaceDecal('drone_top_stencil', upperCowl, matTopStencil, [0.24 * S, 0.13 * S], {
        face: '+y',
        offsetUV: [0, -0.20 * S],
        surfaceOffset: 0.004 * S,
        parent: chassisPivot
    });

    if (hasSideThrusters) {
        const podShroudGeo = makeLatheProfile([
            [L.rPod * 0.84, -0.038 * S],
            [L.rPod, -0.038 * S],
            [L.rPod * 1.04, 0],
            [L.rPod, 0.038 * S],
            [L.rPod * 0.84, 0.038 * S],
            [L.rPod * 0.82, 0],
            [L.rPod * 0.84, -0.038 * S]
        ], 20);
        const podBladePts = [
            [0.025 * S, -0.011 * S],
            [L.rPodRotor * 0.94, -0.022 * S],
            [L.rPodRotor, 0],
            [L.rPodRotor * 0.94, 0.022 * S],
            [0.025 * S, 0.012 * S]
        ];
        const podBladeGeo = makeBeveledExtrude(podBladePts, 0.01 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 });
        const podHubGeo = makeLatheProfile([
            [0, -0.028 * S], [0.038 * S, -0.028 * S], [0.032 * S, 0.032 * S], [0, 0.042 * S]
        ], 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `drone_pod_pylon_${tag}`,
                [sgn * (L.bodyW * 0.44), L.podLocalY, L.podLocalZ],
                [sgn * (L.podOffsetX - L.rPod * 0.88), L.podLocalY, L.podLocalZ],
                0.032 * S,
                matFrame,
                { embed: 0.024 * S, radialSeg: 10, parent: chassisPivot }
            );
            const podShroud = markNamedPart(makeMesh(`drone_pod_shroud_${tag}`, podShroudGeo, matCowl));
            podShroud.position.set(sgn * L.podOffsetX, L.podLocalY, L.podLocalZ);
            chassisPivot.add(podShroud);

            const podPivot = markNamedPart(mountPivotAtLocal(`rotor_${tag}_pivot`, chassisPivot, [sgn * L.podOffsetX, L.podLocalY, L.podLocalZ], {
                role: 'rotor_spin',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: { y: [-360, 360] },
                idleMotion: { spinRpm: sgn > 0 ? 240 : -240, spinAxis: 'y' }
            }));
            podPivot.add(makeMesh(`drone_pod_hub_${tag}`, podHubGeo, matRotor));
            for (let b = 0; b < 3; b++) {
                const bf = makeOffsetGroup(podPivot, `drone_pod_blade_frame_${tag}_${b + 1}`, {
                    rot: [0, (b / 3) * Math.PI * 2, 0]
                });
                const pb = makeMesh(`drone_pod_blade_${tag}_${b + 1}`, podBladeGeo, matRotor);
                pb.rotation.x = 0.2;
                bf.add(pb);
            }
        }
        podShroudGeo.dispose();
        podBladeGeo.dispose();
        podHubGeo.dispose();
    }

    if (hasToolRack) {
        const rackBar = markNamedPart(makeMesh(
            'drone_tool_rack_bar',
            makeRoundedBox(0.44 * S, 0.045 * S, 0.055 * S, 0.012 * S, 1, 2.4),
            matFrame
        ));
        rackBar.position.set(0, -0.17 * S, -L.bodyD * 0.56);
        chassisPivot.add(rackBar);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `drone_rack_brace_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.16 * S, -0.14 * S, -L.bodyD * 0.44],
                [sgn * 0.16 * S, -0.17 * S, -L.bodyD * 0.56],
                0.016 * S,
                matFrame,
                { embed: 0.018 * S, radialSeg: 8, parent: chassisPivot }
            );
        }

        const canisterGeo = makeLatheProfile([
            [0, -0.09 * S], [0.042 * S, -0.09 * S], [0.046 * S, -0.06 * S],
            [0.046 * S, 0.06 * S], [0.032 * S, 0.09 * S], [0, 0.09 * S]
        ], 12);
        canisterGeo.rotateZ(Math.PI * 0.5);
        const spareCanister = markNamedPart(makeMesh('drone_spare_gas_canister', canisterGeo, matCowl));
        spareCanister.position.set(0.08 * S, -0.17 * S, -L.bodyD * 0.62);
        chassisPivot.add(spareCanister);
        canisterGeo.dispose();

        const wrenchPod = makeMesh('drone_spare_tool_pod', makeRoundedBox(0.11 * S, 0.06 * S, 0.06 * S, 0.012 * S, 1, 2.4), matBrass);
        wrenchPod.position.set(-0.14 * S, -0.17 * S, -L.bodyD * 0.61);
        chassisPivot.add(wrenchPod);
    }

    const shoulderHubGeo = makeLatheProfile([
        [0, -0.038 * S], [0.055 * S, -0.038 * S], [0.055 * S, 0.038 * S], [0, 0.038 * S]
    ], 12);
    shoulderHubGeo.rotateZ(Math.PI * 0.5);

    const armLPivot = markNamedPart(mountPivotAtLocal('arm_l_pivot', chassisPivot, [L.shoulderX, L.shoulderY, L.shoulderZ], {
        role: 'tool_arm',
        order: 'YXZ',
        axes: ['x', 'y'],
        limitsDeg: { x: [-45, 35], y: [-25, 35] }
    }));
    const armLOffset = makeOffsetGroup(armLPivot, 'arm_l_offset', { rot: [0.16, -0.12, 0] });
    armLOffset.add(makeMesh('drone_shoulder_l', shoulderHubGeo, matFrame));
    makeStrutBetween('drone_upper_arm_l', [0, 0, 0], [0.04 * S, -0.07 * S, L.upperArmLen], 0.028 * S, matFrame, {
        embed: 0.018 * S, radialSeg: 10, parent: armLOffset
    });

    const forearmLPivot = markNamedPart(mountPivotAtLocal('forearm_l_pivot', armLOffset, [0.04 * S, -0.07 * S, L.upperArmLen], {
        role: 'tool_forearm',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-60, 40] }
    }));
    const forearmLOffset = makeOffsetGroup(forearmLPivot, 'forearm_l_offset', { rot: [-0.22, 0, 0] });
    forearmLOffset.add(makeMesh('drone_elbow_l', new THREE.SphereGeometry(0.038 * S, 10, 8), matBrass));
    makeStrutBetween('drone_forearm_l', [0, 0, 0], [-0.02 * S, 0.02 * S, L.forearmLen], 0.024 * S, matFrame, {
        embed: 0.016 * S, radialSeg: 10, parent: forearmLOffset
    });

    const welderGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.048 * S, 0.04 * S], [0.026 * S, 0.11 * S], [0.016 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    welderGeo.rotateX(Math.PI * 0.5);
    const welderNozzle = markNamedPart(makeMesh('drone_welder_nozzle', welderGeo, matBrass));
    welderNozzle.position.set(-0.02 * S, 0.02 * S, L.forearmLen - 0.01 * S);
    forearmLOffset.add(welderNozzle);
    welderGeo.dispose();

    const welderTip = makeMesh('drone_welder_arc_tip', new THREE.SphereGeometry(0.018 * S, 8, 8), matGlow, false);
    welderTip.position.set(-0.02 * S, 0.02 * S, L.forearmLen + 0.135 * S);
    forearmLOffset.add(welderTip);

    buildTelescopingPiston(
        'welder_arm_piston',
        chassisPivot,
        [L.bodyW * 0.45, L.shoulderY - 0.10 * S, L.shoulderZ + 0.06 * S],
        armLOffset,
        [0.025 * S, -0.045 * S, L.upperArmLen * 0.58],
        [0.018 * S, 0.011 * S],
        { cylinder: matFrame, rod: matRotor },
        { embed: 0.014 * S, maxStrokeRatio: 0.45 }
    );

    const armRPivot = markNamedPart(mountPivotAtLocal('arm_r_pivot', chassisPivot, [-L.shoulderX, L.shoulderY, L.shoulderZ], {
        role: 'tool_arm',
        order: 'YXZ',
        axes: ['x', 'y'],
        limitsDeg: { x: [-45, 35], y: [-35, 25] }
    }));
    const armROffset = makeOffsetGroup(armRPivot, 'arm_r_offset', { rot: [0.14, 0.12, 0] });
    armROffset.add(makeMesh('drone_shoulder_r', shoulderHubGeo, matFrame));
    makeStrutBetween('drone_upper_arm_r', [0, 0, 0], [-0.04 * S, -0.07 * S, L.upperArmLen], 0.028 * S, matFrame, {
        embed: 0.018 * S, radialSeg: 10, parent: armROffset
    });

    const forearmRPivot = markNamedPart(mountPivotAtLocal('forearm_r_pivot', armROffset, [-0.04 * S, -0.07 * S, L.upperArmLen], {
        role: 'tool_forearm',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-60, 40] }
    }));
    const forearmROffset = makeOffsetGroup(forearmRPivot, 'forearm_r_offset', { rot: [-0.20, 0, 0] });
    forearmROffset.add(makeMesh('drone_elbow_r', new THREE.SphereGeometry(0.038 * S, 10, 8), matBrass));
    makeStrutBetween('drone_forearm_r', [0, 0, 0], [0.02 * S, 0.02 * S, L.forearmLen], 0.024 * S, matFrame, {
        embed: 0.016 * S, radialSeg: 10, parent: forearmROffset
    });

    const wristCollar = markNamedPart(makeMesh('drone_claw_wrist', makeRoundedBox(0.072 * S, 0.064 * S, 0.052 * S, 0.014 * S, 1, 2.4), matBrass));
    wristCollar.position.set(0.02 * S, 0.02 * S, L.forearmLen);
    forearmROffset.add(wristCollar);

    const jawPts = [
        [0, -0.012 * S],
        [0.055 * S, -0.028 * S],
        [0.115 * S, -0.008 * S],
        [0.115 * S, 0.014 * S],
        [0.052 * S, 0.006 * S],
        [0, 0.014 * S]
    ];
    const jawGeo = makeBeveledExtrude(jawPts, 0.022 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 });
    for (const sgn of [-1, 1]) {
        const jaw = makeMesh(`drone_claw_jaw_${sgn > 0 ? 'l' : 'r'}`, jawGeo, matFrame);
        jaw.position.set(0.02 * S + sgn * 0.028 * S, 0.02 * S, L.forearmLen + 0.016 * S);
        jaw.rotation.y = sgn > 0 ? -Math.PI * 0.5 + 0.24 : -Math.PI * 0.5 - 0.24;
        forearmROffset.add(jaw);
    }
    jawGeo.dispose();
    shoulderHubGeo.dispose();

    buildTelescopingPiston(
        'claw_arm_piston',
        chassisPivot,
        [-L.bodyW * 0.45, L.shoulderY - 0.10 * S, L.shoulderZ + 0.06 * S],
        armROffset,
        [-0.025 * S, -0.045 * S, L.upperArmLen * 0.58],
        [0.018 * S, 0.011 * S],
        { cylinder: matFrame, rod: matRotor },
        { embed: 0.014 * S, maxStrokeRatio: 0.45 }
    );

    addSocket('welder_muzzle', forearmLOffset, [-0.02 * S, 0.02 * S, L.forearmLen + 0.15 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });
    addSocket('claw_tip', forearmROffset, [0.02 * S, 0.02 * S, L.forearmLen + 0.11 * S], [0, 0, 0], {
        accepts: ['tool', 'pickup', 'prop_small']
    });
    addSocket('port_a', chassisPivot, [-0.20 * S, -0.08 * S, -L.bodyD * 0.57], [0, Math.PI, 0], {
        accepts: ['pipe_port']
    });
    addSocket('thruster_fx_1', chassisPivot, [0, -L.bodyH * 0.60, -0.02 * S], [Math.PI * 0.5, 0, 0], {
        accepts: ['vfx_thruster']
    });

    addAutoCollider([hullCore, upperCowl, bellyPan, batteryPack], {
        name: 'col_drone_chassis',
        type: 'box',
        parentNode: chassisPivot,
        layer: 'mechanism'
    });
    addAutoCollider([mainShroud, rotorMast], {
        name: 'col_drone_rotor_shroud',
        type: 'box',
        parentNode: chassisPivot,
        layer: 'mechanism'
    });
    addAutoCollider(animGroup, {
        name: 'col_drone_bounds',
        type: 'box',
        parentNode: animGroup,
        layer: 'mechanism'
    });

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