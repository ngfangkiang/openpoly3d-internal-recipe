// Asset: flame_deflector_shield | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Articulated refractory rocket-exhaust blast deflector with twin hydraulic pistons, water-deluge manifold & pump rotor.

export const meta = {
    id: 'flame_deflector_shield',
    name: 'Flame Deflector Shield',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'blast_deflector'],
    sceneTags: ['space', 'launchpad', 'flame_deflector', 'blast_shield', 'machinery', 'aerospace', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_slate', options: ['orbital_slate', 'launch_hazard', 'cryo_ceramic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        baffleRibs: { type: 'number', group: 'proportion', default: 5, min: 3, max: 7, step: 1 },
        tiltAngle: { type: 'number', group: 'proportion', default: 22, min: 10, max: 35, step: 5 },
        hasDelugeManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Launch Deflector',
            values: { colorway: 'orbital_slate', accentColor: '', baffleRibs: 5, tiltAngle: 22, hasDelugeManifold: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Dry Deflector',
            values: { colorway: 'cryo_ceramic', accentColor: '', baffleRibs: 3, tiltAngle: 15, hasDelugeManifold: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 7-Rib Deluge Array',
            values: { colorway: 'launch_hazard', accentColor: '', baffleRibs: 7, tiltAngle: 30, hasDelugeManifold: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Launch Standby',
            values: { colorway: 'orbital_slate', accentColor: '#FF9E2C', baffleRibs: 5, tiltAngle: 25, hasDelugeManifold: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low-Angle Blast Shield',
            values: { colorway: 'launch_hazard', accentColor: '#00E5FF', baffleRibs: 6, tiltAngle: 10, hasDelugeManifold: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['launchpad_umbilical_tower', 'cryogenic_fuel_manifold', 'water_deluge_pump_station', 'rocket_engine_test_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeCogPoints, bakeConvexEdgeHighlight,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_slate', 'launch_hazard', 'cryo_ceramic'], 'orbital_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const baffleRibs = clampInt(options.baffleRibs, 3, 7, 5);
    const tiltAngle = clamp(options.tiltAngle, 10, 35, 22);
    const hasDelugeManifold = options.hasDelugeManifold !== undefined ? Boolean(options.hasDelugeManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, baffleRibs, tiltAngle, hasDelugeManifold, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_slate: {
            armor: '#687382',
            frame: '#343B46',
            base: '#4A505A',
            chrome: '#C8D3DF',
            rotor: '#D4A24C',
            hazard: '#E59A24',
            glow: '#FF9E2C'
        },
        launch_hazard: {
            armor: '#525B68',
            frame: '#2B3038',
            base: '#3D424B',
            chrome: '#B8C4D0',
            rotor: '#DCE4EC',
            hazard: '#E85D2A',
            glow: '#FF3B6B'
        },
        cryo_ceramic: {
            armor: '#CFD8E3',
            frame: '#3B4656',
            base: '#545D68',
            chrome: '#B4C6D8',
            rotor: '#D4A24C',
            hazard: '#2F6FD6',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 2.48 * S,
        baseH: 0.24 * S,
        baseD: 1.96 * S,
        shieldW: 2.16 * S,
        shieldH: 1.48 * S,
        hingeY: 0.34 * S,
        hingeZ: 0.44 * S,
        rTrunnion: 0.085 * S,
        rPistonCyl: 0.068 * S,
        rPistonRod: 0.040 * S,
        rRotor: 0.22 * S,
        rNozzle: 0.048 * S,
        rBeacon: 0.058 * S,
        pumpX: -0.78 * S,
        pumpY: 0.56 * S,
        pumpZ: -0.52 * S,
        consoleX: 0.78 * S,
        consoleY: 0.62 * S,
        consoleZ: -0.56 * S,
        tiltDeltaRad: ((tiltAngle - 22) * Math.PI) / 180
    });

    const matBase = makeMat('mat_deflector_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matFrame = makeMat('mat_deflector_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matArmor = makeMat('mat_deflector_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.42, hdrMetalness: 0.74, microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_deflector_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_deflector_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matHazard = makeMat('mat_deflector_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.52, metalness: 0.08
    });
    const matGlass = makeMat('mat_deflector_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_deflector_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_deflector_base) matByName.mat_deflector_base.color.set(p.base);
        if (matByName.mat_deflector_frame) matByName.mat_deflector_frame.color.set(p.frame);
        if (matByName.mat_deflector_armor) matByName.mat_deflector_armor.color.set(p.armor);
        if (matByName.mat_deflector_chrome) matByName.mat_deflector_chrome.color.set(p.chrome);
        if (matByName.mat_deflector_rotor) matByName.mat_deflector_rotor.color.set(p.rotor);
        if (matByName.mat_deflector_hazard) matByName.mat_deflector_hazard.color.set(p.hazard);
        if (matByName.mat_deflector_glow) {
            matByName.mat_deflector_glow.color.set(g);
            setDayEmissive(matByName.mat_deflector_glow, g, 0.30);
            setNightEmissive(matByName.mat_deflector_glow, g, 1.55);
        }
    });

    // 1. Concrete Blast-Trench Anchor Plinth & Front Apron
    const baseSlab = markNamedPart(makeMesh(
        'deflector_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, 2.5)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const apronPlate = markNamedPart(makeMesh(
        'deflector_blast_apron',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW * 1.04, 0.06 * S, 0.54 * S, 0.014 * S, 2, 2.5)),
        matFrame
    ));
    apronPlate.position.set(0, L.baseH + 0.022 * S, 0.68 * S);
    animGroup.add(apronPlate);

    const matHazardDecal = makeCanvasDecal('mat_deflector_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 56, 0);
            ctx2d.lineTo(i * 56 + 26, 0);
            ctx2d.lineTo(i * 56 - 6, h);
            ctx2d.lineTo(i * 56 - 32, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(w * 0.24, h * 0.20, w * 0.52, h * 0.60);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(w * 0.24, h * 0.20, w * 0.52, h * 0.60);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BLAST ZONE // KEEP CLEAR', w * 0.5, h * 0.52, w * 0.48);
    }, { width: 512, height: 128, roughness: 0.62, metalness: 0.06 });
    mountSurfaceDecal('deflector_apron_stencil', apronPlate, matHazardDecal, [1.56 * S, 0.34 * S], {
        face: '+y', offsetUV: [0, -0.02 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const bumperGeo = makeRoundedBox(0.11 * S, 0.14 * S, L.baseD * 0.86, 0.022 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const bumper = makeMesh(`deflector_side_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matHazard);
        bumper.position.set(sx * (L.baseW * 0.485), L.baseH * 0.56, 0);
        animGroup.add(bumper);
    }
    bumperGeo.dispose();

    const anchorBoltGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.036 * S], [0.036 * S, 0.058 * S], [0, 0.058 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-0.82 * S, 0, 0.82 * S]) {
            const bolt = makeMesh(`deflector_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${Math.round(sz * 100)}`, anchorBoltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH - 0.008 * S, sz);
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    // 2. Heavy Trunnion Hinge Pedestals & Rear Hydraulic Clevis Anchors
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.22 * S, 0], [0.22 * S, 0], [0.15 * S, 0.24 * S], [-0.15 * S, 0.24 * S]
    ], 0.14 * S, 0.016 * S, { axis: 'x', bevelSegments: 2 }));
    const trunnionOffsetsX = [-0.84 * S, 0, 0.84 * S];
    for (let i = 0; i < trunnionOffsetsX.length; i++) {
        const yoke = makeMesh(`deflector_trunnion_yoke_${i + 1}`, yokeGeo, matFrame);
        yoke.position.set(trunnionOffsetsX[i], L.baseH - 0.02 * S, L.hingeZ);
        animGroup.add(yoke);
    }
    yokeGeo.dispose();

    const axleGeo = makeLatheProfile([
        [0, -1.04 * S], [L.rTrunnion * 0.72, -1.04 * S], [L.rTrunnion * 0.72, 1.04 * S], [0, 1.04 * S]
    ], 12);
    axleGeo.rotateZ(-Math.PI * 0.5);
    const trunnionAxle = markNamedPart(makeMesh('deflector_trunnion_axle', axleGeo, matChrome));
    trunnionAxle.position.set(0, L.hingeY, L.hingeZ);
    animGroup.add(trunnionAxle);

    const clevisBaseGeo = makeRoundedBox(0.18 * S, 0.18 * S, 0.22 * S, 0.02 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const clevis = makeMesh(`deflector_piston_base_${sx > 0 ? 'l' : 'r'}`, clevisBaseGeo, matFrame);
        clevis.position.set(sx * 0.54 * S, L.baseH + 0.07 * S, -0.78 * S);
        animGroup.add(clevis);
    }
    clevisBaseGeo.dispose();

    // 3. Articulated Flame Deflector Shield Leaf (Zeroed Pivot -> Offset Sink)
    const shieldTiltPivot = markNamedPart(mountPivotAtLocal('shield_tilt_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'deflector_tilt',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-20, 22] }
    }));
    const shieldOffset = makeOffsetGroup(shieldTiltPivot, 'shield_offset', { rot: [-L.tiltDeltaRad, 0, 0] });

    // Concave parabolic blast scoop profile in 2D (u -> +Z, v -> +Y) extruded along X
    const shieldProfile2D = [
        [0.18 * S, -0.04 * S],
        [0.02 * S, 0.22 * S],
        [-0.20 * S, 0.56 * S],
        [-0.44 * S, 0.96 * S],
        [-0.64 * S, 1.38 * S],
        [-0.82 * S, 1.44 * S],
        [-0.90 * S, 1.24 * S],
        [-0.62 * S, 0.62 * S],
        [-0.24 * S, -0.06 * S]
    ];
    const shieldLeafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldProfile2D, L.shieldW, 0.028 * S, {
        axis: 'x', cornerRadius: 0.02 * S, bevelSegments: 2
    }));
    const shieldLeaf = markNamedPart(makeMesh('deflector_shield_leaf', shieldLeafGeo, matArmor));
    shieldOffset.add(shieldLeaf);

    // Side armored cheek plates capping the shield edges
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.20 * S, -0.05 * S],
        [0.04 * S, 0.24 * S],
        [-0.20 * S, 0.60 * S],
        [-0.64 * S, 1.42 * S],
        [-0.86 * S, 1.46 * S],
        [-0.94 * S, 1.24 * S],
        [-0.64 * S, 0.58 * S],
        [-0.24 * S, -0.08 * S]
    ], 0.075 * S, 0.014 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`deflector_cheek_plate_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sx * (L.shieldW * 0.5 + 0.018 * S), 0, 0);
        shieldOffset.add(cheek);
    }
    cheekGeo.dispose();

    // Vertical Refractory Flow-Guide Baffle Ribs on +Z Concave Face
    const ribProfile2D = [
        [0.24 * S, 0.02 * S],
        [0.08 * S, 0.28 * S],
        [-0.14 * S, 0.62 * S],
        [-0.38 * S, 1.00 * S],
        [-0.56 * S, 1.38 * S],
        [-0.68 * S, 1.36 * S],
        [-0.44 * S, 0.90 * S],
        [-0.18 * S, 0.48 * S],
        [0.08 * S, 0.02 * S]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribProfile2D, 0.068 * S, 0.012 * S, {
        axis: 'x', bevelSegments: 1
    }));
    const ribSpan = L.shieldW * 0.80;
    for (let r = 0; r < baffleRibs; r++) {
        const frac = baffleRibs > 1 ? r / (baffleRibs - 1) - 0.5 : 0;
        const rib = makeMesh(`deflector_baffle_rib_${r + 1}`, ribGeo, matFrame);
        rib.position.set(frac * ribSpan, 0, 0);
        shieldOffset.add(rib);
    }
    ribGeo.dispose();

    // Rear Box-Beam Stiffeners & Hydraulic Gussets (back_34 polish)
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW * 0.94, 0.11 * S, 0.14 * S, 0.016 * S, 2, 2.5));
    const rearBeamCoords = [
        [0.36 * S, -0.46 * S],
        [0.86 * S, -0.74 * S],
        [1.26 * S, -0.92 * S]
    ];
    for (let b = 0; b < rearBeamCoords.length; b++) {
        const beam = makeMesh(`deflector_rear_beam_${b + 1}`, beamGeo, matFrame);
        beam.position.set(0, rearBeamCoords[b][0], rearBeamCoords[b][1]);
        beam.rotation.x = -0.52;
        shieldOffset.add(beam);
    }
    beamGeo.dispose();

    const gussetGeo = makeRoundedBox(0.14 * S, 0.22 * S, 0.20 * S, 0.018 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const gusset = makeMesh(`deflector_rear_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matFrame);
        gusset.position.set(sx * 0.54 * S, 0.88 * S, -0.78 * S);
        shieldOffset.add(gusset);
    }
    gussetGeo.dispose();

    // Top Crest Thermal Sensor Pods (top_down polish)
    const podGeo = makeRoundedBox(0.16 * S, 0.08 * S, 0.14 * S, 0.016 * S, 2, 2.5);
    const lensGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
    for (const sx of [-1, 1]) {
        const pod = makeMesh(`deflector_thermal_pod_${sx > 0 ? 'l' : 'r'}`, podGeo, matFrame);
        pod.position.set(sx * 0.82 * S, 1.45 * S, -0.74 * S);
        const lens = makeMesh(`deflector_thermal_lens_${sx > 0 ? 'l' : 'r'}`, lensGeo, matGlow, false);
        lens.position.set(sx * 0.82 * S, 1.46 * S, -0.66 * S);
        shieldOffset.add(pod, lens);
    }
    podGeo.dispose();
    lensGeo.dispose();

    // 4. Optional Overhead Water-Deluge Cooling Manifold & Spray Nozzles
    if (hasDelugeManifold) {
        const headerBar = markNamedPart(makeMesh(
            'deflector_deluge_header',
            makeTaperedTube([
                [-L.shieldW * 0.48, 1.49 * S, -0.66 * S],
                [0, 1.52 * S, -0.64 * S],
                [L.shieldW * 0.48, 1.49 * S, -0.66 * S]
            ], 0.052 * S, 14, 10, { capEnds: true }),
            matHazard
        ));
        shieldOffset.add(headerBar);

        for (const sx of [-1, 1]) {
            const riser = makeMesh(
                `deflector_deluge_riser_${sx > 0 ? 'l' : 'r'}`,
                makeTaperedTube([
                    [sx * (L.shieldW * 0.46), 0.12 * S, -0.26 * S],
                    [sx * (L.shieldW * 0.47), 0.78 * S, -0.66 * S],
                    [sx * (L.shieldW * 0.46), 1.49 * S, -0.66 * S]
                ], 0.042 * S, 12, 10, { capEnds: true }),
                matChrome
            );
            shieldOffset.add(riser);
        }

        const nozzleGeo = makeLatheProfile([
            [0, 0], [L.rNozzle * 0.72, 0], [L.rNozzle * 0.72, 0.06 * S],
            [L.rNozzle * 1.15, 0.11 * S], [L.rNozzle * 0.85, 0.14 * S], [0, 0.14 * S]
        ], 10);
        nozzleGeo.rotateX(Math.PI * 0.72);
        const nozzleCount = 5;
        for (let n = 0; n < nozzleCount; n++) {
            const frac = n / (nozzleCount - 1) - 0.5;
            const nozzle = makeMesh(`deflector_deluge_nozzle_${n + 1}`, nozzleGeo, matChrome);
            nozzle.position.set(frac * L.shieldW * 0.76, 1.49 * S, -0.61 * S);
            shieldOffset.add(nozzle);
        }
        nozzleGeo.dispose();
    }

    // 5. Twin Telescoping Hydraulic Elevation Pistons (look_at_pair across shieldTiltPivot)
    for (const sx of [-1, 1]) {
        buildTelescopingPiston(
            `elevation_piston_${sx > 0 ? 'l' : 'r'}`,
            animGroup,
            [sx * 0.54 * S, L.baseH + 0.14 * S, -0.78 * S],
            shieldOffset,
            [sx * 0.54 * S, 0.88 * S, -0.82 * S],
            [L.rPistonCyl, L.rPistonRod],
            { cylinder: matHazard, rod: matChrome },
            { embed: 0.025 * S, maxStrokeRatio: 1.45 }
        );
    }

    // 6. Rear-Left Deluge Pump Housing & Spinning Rotary Impeller (rotary_mechanism core)
    const pumpHousing = markNamedPart(makeMesh(
        'deflector_pump_housing',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.62 * S, 0.64 * S, 0.58 * S, 0.06 * S, 0.05 * S, 0.018 * S, { upAxis: '-z' })),
        matFrame
    ));
    pumpHousing.position.set(L.pumpX, L.pumpY, L.pumpZ);
    animGroup.add(pumpHousing);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.pumpX, L.pumpY, L.pumpZ - 0.31 * S], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const impellerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(10, L.rRotor, L.rRotor * 0.74, 0.44),
        0.075 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }
    ));
    rotorPivot.add(markNamedPart(makeMesh('deflector_pump_impeller', impellerGeo, matRotor)));
    impellerGeo.dispose();

    const rotorHubGeo = makeLatheProfile([
        [0, -0.055 * S], [0.075 * S, -0.055 * S], [0.075 * S, 0.065 * S], [0, 0.065 * S]
    ], 12);
    rotorHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('deflector_rotor_hub', rotorHubGeo, matChrome));
    rotorHubGeo.dispose();

    // Flanged Pipe Ports on Left & Right Plinth Flanks
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.145 * S, 0], [0.145 * S, 0.04 * S],
        [0.105 * S, 0.04 * S], [0.105 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    const portLeft = markNamedPart(makeMesh('deflector_pipe_flange_l', flangeGeo, matChrome));
    portLeft.rotation.z = Math.PI * 0.5;
    portLeft.position.set(L.pumpX - 0.28 * S, L.pumpY, L.pumpZ);
    animGroup.add(portLeft);

    const portRight = markNamedPart(makeMesh('deflector_pipe_flange_r', flangeGeo, matChrome));
    portRight.rotation.z = -Math.PI * 0.5;
    portRight.position.set(L.consoleX + 0.24 * S, L.pumpY - 0.12 * S, L.consoleZ);
    animGroup.add(portRight);
    flangeGeo.dispose();

    // 7. Rear-Right Thermal Telemetry Console & Warning Beacon Mast (Hero Asymmetry)
    const consolePedestal = makeStrutBetween(
        'deflector_console_pedestal',
        [L.consoleX, L.baseH - 0.02 * S, L.consoleZ],
        [L.consoleX, L.consoleY - 0.16 * S, L.consoleZ],
        [0.11 * S, 0.09 * S],
        matFrame,
        { embed: 0.02 * S, parent: animGroup }
    );
    const consoleBox = markNamedPart(makeMesh(
        'deflector_telemetry_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.44 * S, 0.36 * S, 0.028 * S, 2, 2.5)),
        matFrame
    ));
    consoleBox.position.set(L.consoleX, L.consoleY, L.consoleZ);
    animGroup.add(consoleBox);

    const matTelemetryDecal = makeCanvasDecal('mat_deflector_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F151D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('THERMAL DEFLECTOR', 28, 58, w - 56);
        ctx2d.fillStyle = '#E6F2FF';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText('1,420 K', 28, 128, w - 56);
        for (let i = 0; i < 6; i++) {
            const barH = 32 + ((i * 23) % 72);
            ctx2d.fillStyle = i >= 4 ? '#FF4D4D' : '#3FB950';
            ctx2d.fillRect(28 + i * 74, h - 28 - barH, 52, barH);
        }
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('deflector_telemetry_display', consoleBox, matTelemetryDecal, [0.42 * S, 0.22 * S], {
        face: '-z', offsetUV: [0, 0.05 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Circular Pressure Gauge Dial on Top of Pump Housing (clipCircle + shape: 'circle')
    const gaugeHousingGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.08 * S], [0, 0.08 * S]
    ], 16);
    const gaugeHousing = markNamedPart(makeMesh('deflector_pressure_gauge_body', gaugeHousingGeo, matChrome));
    gaugeHousing.position.set(L.pumpX, L.pumpY + 0.31 * S, L.pumpZ);
    animGroup.add(gaugeHousing);

    const matPressureGauge = makeCanvasDecal('mat_deflector_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF4D4D';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('deflector_pressure_gauge_dial', gaugeHousing, matPressureGauge, [0.22 * S, 0.22 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Beacon Mast on Telemetry Console
    const beaconMast = makeStrutBetween(
        'deflector_beacon_mast',
        [L.consoleX + 0.16 * S, L.consoleY + 0.18 * S, L.consoleZ],
        [L.consoleX + 0.16 * S, L.consoleY + 0.62 * S, L.consoleZ],
        [0.028 * S, 0.022 * S],
        matChrome,
        { embed: 0.02 * S, parent: animGroup }
    );
    const beaconCore = markNamedPart(makeMesh('deflector_beacon_core', new THREE.SphereGeometry(L.rBeacon * 0.68, 10, 8), matGlow, false));
    beaconCore.position.set(L.consoleX + 0.16 * S, L.consoleY + 0.66 * S, L.consoleZ);
    const beaconDome = makeMesh('deflector_beacon_dome', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlass, false);
    beaconDome.position.set(L.consoleX + 0.16 * S, L.consoleY + 0.66 * S, L.consoleZ);
    animGroup.add(beaconCore, beaconDome);

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.pumpX - 0.46 * S, L.pumpY, L.pumpZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.consoleX + 0.42 * S, L.pumpY - 0.12 * S, L.consoleZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_blast_zone', shieldOffset, [0, 0.64 * S, -0.18 * S], [0, 0, 0], { accepts: ['vfx_impact'] });

    addAutoCollider(baseSlab, { name: 'col_deflector_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(shieldLeaf, { name: 'col_deflector_shield', type: 'box', parentNode: shieldOffset, layer: 'mechanism' });
    addAutoCollider([pumpHousing, consoleBox, consolePedestal, beaconMast], { name: 'col_deflector_machinery', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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