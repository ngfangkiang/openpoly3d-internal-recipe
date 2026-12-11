// Asset: matter_recycler | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Dual-axis industrial matter grinder with concentric Z-rotor, X-flywheel, intake hopper & reclaimed ingot chute.

export const meta = {
    id: 'matter_recycler',
    name: 'Matter Recycler',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.15,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'pipe_ports', 'matter_processing'],
    sceneTags: ['matter_recycler', 'recycler', 'scifi', 'machinery', 'space', 'industrial', 'reactor', 'shredder'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'hazard_amber', 'deep_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rotorBlades: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasIntakeHopper: { type: 'boolean', group: 'structure', default: true },
        hasOutputChute: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Recycler',
            values: { colorway: 'orbital_white', accentColor: '', rotorBlades: 8, hasIntakeHopper: true, hasOutputChute: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Core Unit',
            values: { colorway: 'hazard_amber', accentColor: '', rotorBlades: 6, hasIntakeHopper: false, hasOutputChute: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 12-Blade Refinery',
            values: { colorway: 'deep_cobalt', accentColor: '', rotorBlades: 12, hasIntakeHopper: true, hasOutputChute: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Plasma Cycle',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', rotorBlades: 10, hasIntakeHopper: true, hasOutputChute: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Top-Feed Hopper Rig',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', rotorBlades: 8, hasIntakeHopper: true, hasOutputChute: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['plasma_conduit_manifold', 'orbital_cargo_compactor', 'cryo_coolant_tower', 'modular_ore_smelter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'hazard_amber', 'deep_cobalt'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rotorBlades = clampInt(options.rotorBlades, 6, 12, 8);
    const hasIntakeHopper = options.hasIntakeHopper !== undefined ? Boolean(options.hasIntakeHopper) : true;
    const hasOutputChute = options.hasOutputChute !== undefined ? Boolean(options.hasOutputChute) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, rotorBlades, hasIntakeHopper, hasOutputChute, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: { housing: '#DCE4EC', frame: '#3A414A', metal: '#B8C4D0', trim: '#D4A24C', rubber: '#262B33', glow: '#00E5FF' },
        hazard_amber: { housing: '#D98A2B', frame: '#343A42', metal: '#C4CED8', trim: '#E5B94C', rubber: '#22262E', glow: '#FF9E2C' },
        deep_cobalt: { housing: '#2F5C9E', frame: '#2D3440', metal: '#C0CCD8', trim: '#D4A24C', rubber: '#1F242C', glow: '#38F2B0' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.44 * S,
        baseH: 0.16 * S,
        baseD: 1.12 * S,
        padH: 0.05 * S,
        bodyW: 1.06 * S,
        bodyH: 0.94 * S,
        bodyD: 0.82 * S,
        bodyY: 0.16 * S + 0.05 * S + 0.47 * S,
        bodyZ: -0.04 * S,
        chamberY: 0.16 * S + 0.05 * S + 0.48 * S,
        chamberZ: 0.35 * S,
        rChamber: 0.36 * S,
        rRotor: 0.27 * S,
        rGear: 0.28 * S,
        gearX: 0.62 * S,
        gearZ: -0.04 * S,
        portY: 0.16 * S + 0.05 * S + 0.44 * S,
        portZ: -0.24 * S,
        rPort: 0.125 * S,
        rDial: 0.095 * S,
        rBeacon: 0.062 * S,
        topY: 0.16 * S + 0.05 * S + 0.94 * S,
        rotorBlades,
        hasIntakeHopper,
        hasOutputChute
    });

    const matHousing = makeMat('mat_rec_housing', 'primary_surface', {
        color: pal.housing,
        roughness: 0.44,
        metalness: 0.14,
        hdrMetalness: 0.26,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_rec_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.38,
        metalness: 0.48,
        hdrMetalness: 0.80,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_rec_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_rec_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_rec_rotor_z', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matGearX = makeMat('mat_rec_gear_x', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_rec_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_rec_glass', 'glass_clear', {
        color: '#AEE8FA',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_rec_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rec_housing) matByName.mat_rec_housing.color.set(p.housing);
        if (matByName.mat_rec_frame) matByName.mat_rec_frame.color.set(p.frame);
        if (matByName.mat_rec_metal) matByName.mat_rec_metal.color.set(p.metal);
        if (matByName.mat_rec_rotor_z) matByName.mat_rec_rotor_z.color.set(p.metal);
        if (matByName.mat_rec_trim) matByName.mat_rec_trim.color.set(p.trim);
        if (matByName.mat_rec_gear_x) matByName.mat_rec_gear_x.color.set(p.trim);
        if (matByName.mat_rec_rubber) matByName.mat_rec_rubber.color.set(p.rubber);
        if (matByName.mat_rec_glow) {
            matByName.mat_rec_glow.color.set(g);
            setDayEmissive(matByName.mat_rec_glow, g, 0.35);
            setNightEmissive(matByName.mat_rec_glow, g, 1.55);
        }
    });

    // --- 1. Base Isolation Plinth & Shock Pads ---
    const padGeo = makeRoundedBox(0.26 * S, L.padH, 0.24 * S, 0.015 * S, 2, 2.4);
    for (const [ix, sx] of [-1, 1].entries()) {
        for (const [iz, sz] of [-1, 1].entries()) {
            const pad = makeMesh(`recycler_shock_pad_${ix}_${iz}`, padGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.40), L.padH * 0.5, sz * (L.baseD * 0.38));
            animGroup.add(pad);
        }
    }
    padGeo.dispose();

    const plinth = markNamedPart(makeMesh(
        'recycler_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)),
        matFrame
    ));
    plinth.position.set(0, L.padH + L.baseH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinth);

    const boltGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.028 * S], [0.026 * S, 0.036 * S], [0, 0.036 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`recycler_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.43), L.padH + L.baseH - 0.015 * S, sz * (L.baseD * 0.41));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // --- 2. Main Containment Housing & Side Bulkheads ---
    const mainHousing = markNamedPart(makeMesh(
        'recycler_main_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.055 * S, 2, 2.45)),
        matHousing
    ));
    mainHousing.position.set(0, L.bodyY - 0.015 * S, L.bodyZ);
    animGroup.add(mainHousing);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.bodyH * 0.88, L.bodyD * 0.90, 0.028 * S, 2, 2.5, 0.92));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`recycler_side_frame_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sgn * (L.bodyW * 0.50 + 0.02 * S), L.bodyY - 0.03 * S, L.bodyZ);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // --- 3. Front Armored Chamber Porthole & Concentric Z-Rotor ---
    const chamberBackGeo = makeLatheProfile([
        [0, 0], [L.rChamber * 0.96, 0], [L.rChamber * 0.96, 0.06 * S], [0, 0.06 * S]
    ], 18);
    chamberBackGeo.rotateX(Math.PI * 0.5);
    const chamberBack = makeMesh('recycler_chamber_backwall', chamberBackGeo, matRubber);
    chamberBack.position.set(0, L.chamberY, L.chamberZ - 0.14 * S);
    animGroup.add(chamberBack);
    chamberBackGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [L.rChamber * 0.84, -0.06 * S],
        [L.rChamber * 1.06, -0.06 * S],
        [L.rChamber * 1.08, 0.06 * S],
        [L.rChamber * 0.98, 0.11 * S],
        [L.rChamber * 0.86, 0.11 * S],
        [L.rChamber * 0.84, 0.02 * S],
        [L.rChamber * 0.84, -0.06 * S]
    ], 20);
    bezelGeo.rotateX(Math.PI * 0.5);
    const bezel = markNamedPart(makeMesh('recycler_porthole_bezel', bezelGeo, matFrame));
    bezel.position.set(0, L.chamberY, L.chamberZ);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rv = makeMesh(`recycler_bezel_rivet_${i + 1}`, rivetGeo, matBrass);
        rv.position.set(
            Math.cos(ang) * (L.rChamber * 0.98),
            L.chamberY + Math.sin(ang) * (L.rChamber * 0.98),
            L.chamberZ + 0.095 * S
        );
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.chamberY, L.chamberZ - 0.02 * S], {
        role: 'matter_grinder_rotor',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.rotorBlades, L.rRotor, L.rRotor * 0.74, 0.48),
        0.09 * S,
        0.012 * S,
        { axis: 'z', bevelSegments: 1 }
    ));
    rotorPivot.add(markNamedPart(makeMesh('rotor_cog_ring', cogGeo, matRotor)));
    cogGeo.dispose();

    const rotorHubGeo = makeLatheProfile([
        [0, -0.065 * S], [0.11 * S, -0.065 * S], [0.11 * S, 0.055 * S], [0.075 * S, 0.075 * S], [0, 0.075 * S]
    ], 14);
    rotorHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('rotor_core_hub', rotorHubGeo, matFrame));
    rotorHubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.032 * S, L.rRotor * 0.56, 0.072 * S, 0.008 * S, 1, 2.5);
    for (let b = 0; b < L.rotorBlades; b++) {
        const ang = (b / L.rotorBlades) * Math.PI * 2;
        const blade = makeMesh(`rotor_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(Math.cos(ang) * (L.rRotor * 0.42), Math.sin(ang) * (L.rRotor * 0.42), 0.01 * S);
        blade.rotation.z = ang + Math.PI * 0.35;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, 0, 0.045 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const coreRingGeo = new THREE.TorusGeometry(0.125 * S, 0.022 * S, 8, 18);
    corePivot.add(makeMesh('rotor_plasma_core', coreRingGeo, matGlow, false));
    coreRingGeo.dispose();

    const glassDomeGeo = makeLatheProfile([
        [L.rChamber * 0.87, 0],
        [L.rChamber * 0.84, 0.04 * S],
        [L.rChamber * 0.56, 0.08 * S],
        [0, 0.095 * S]
    ], 18);
    glassDomeGeo.rotateX(Math.PI * 0.5);
    const portholeGlass = makeMesh('recycler_porthole_glass', glassDomeGeo, matGlass, false);
    portholeGlass.position.set(0, L.chamberY, L.chamberZ + 0.065 * S);
    animGroup.add(portholeGlass);
    glassDomeGeo.dispose();

    // --- 4. Left-Side X-Axis Drive Flywheel (gear_pivot) ---
    const driveShaftGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.065 * S, 0.16 * S], [0, 0.16 * S]
    ], 12);
    driveShaftGeo.rotateZ(-Math.PI * 0.5);
    const driveShaft = makeMesh('gear_drive_shaft', driveShaftGeo, matFrame);
    driveShaft.position.set(L.bodyW * 0.46, L.chamberY, L.gearZ);
    animGroup.add(driveShaft);
    driveShaftGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearX, L.chamberY, L.gearZ], {
        role: 'drive_flywheel',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: -16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const sideCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(10, L.rGear, L.rGear * 0.80, 0.46),
        0.075 * S,
        0.011 * S,
        { axis: 'x', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('gear_drive_wheel', sideCogGeo, matGearX)));
    sideCogGeo.dispose();

    const sideHubGeo = makeLatheProfile([
        [0, -0.055 * S], [0.095 * S, -0.055 * S], [0.095 * S, 0.055 * S], [0, 0.055 * S]
    ], 12);
    sideHubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('gear_drive_hub', sideHubGeo, matFrame));
    sideHubGeo.dispose();

    // --- 5. Asymmetric Control Console & Circular Pressure Dial ---
    const consolePod = markNamedPart(makeMesh(
        'recycler_console_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.34 * S, 0.22 * S, 0.025 * S, 2, 2.5)),
        matFrame
    ));
    consolePod.position.set(0.46 * S, L.padH + L.baseH + 0.22 * S, 0.34 * S);
    animGroup.add(consolePod);

    const matScreen = makeCanvasDecal('mat_rec_console_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#111722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('MAT-REC', 34, 78, w - 68);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(36, 118, Math.round((w - 72) * 0.78), 32);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(36, 118, w - 72, 32);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('FLUX 94%', 36, 202, w - 72);
    }, {
        width: 256,
        height: 256,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    mountSurfaceDecal('recycler_console_screen', consolePod, matScreen, [0.22 * S, 0.18 * S], {
        face: '+z',
        offsetUV: [0, 0.04 * S],
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    const btnGeo = makeRoundedBox(0.055 * S, 0.036 * S, 0.035 * S, 0.008 * S, 1, 2.5);
    const btnA = makeMesh('recycler_btn_start', btnGeo, matGlow, false);
    btnA.position.set(0.41 * S, L.padH + L.baseH + 0.11 * S, 0.455 * S);
    const btnB = makeMesh('recycler_btn_purge', btnGeo, matBrass);
    btnB.position.set(0.51 * S, L.padH + L.baseH + 0.11 * S, 0.455 * S);
    animGroup.add(btnA, btnB);
    btnGeo.dispose();

    const dialGeo = makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial, 0.055 * S], [L.rDial * 0.90, 0.068 * S], [0, 0.068 * S]
    ], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialBody = makeMesh('recycler_dial_housing', dialGeo, matBrass);
    dialBody.position.set(-0.36 * S, L.bodyY + 0.30 * S, L.bodyZ + L.bodyD * 0.5 - 0.01 * S);
    animGroup.add(dialBody);
    dialGeo.dispose();

    const matDial = makeCanvasDecal('mat_rec_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('BAR', w * 0.36, h * 0.78, w * 0.40);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.20,
        nightUseAccent: true
    });
    const dialFaceD = L.rDial * 1.66;
    mountSurfaceDecal('recycler_dial_face', dialBody, matDial, [dialFaceD, dialFaceD], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // --- 6. Top Intake Hopper OR Sealed Maintenance Hatch ---
    if (L.hasIntakeHopper) {
        const hopperNeck = makeMesh(
            'recycler_hopper_neck',
            makeRoundedBox(0.56 * S, 0.12 * S, 0.48 * S, 0.024 * S, 2, 2.5),
            matFrame
        );
        hopperNeck.position.set(0, L.topY + 0.03 * S, L.bodyZ);
        animGroup.add(hopperNeck);

        const hopperBody = markNamedPart(makeMesh(
            'recycler_intake_hopper',
            bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.34 * S, 0.52 * S, 0.036 * S, 2, 2.4, 1.32)),
            matHousing
        ));
        hopperBody.position.set(0, L.topY + 0.24 * S, L.bodyZ);
        animGroup.add(hopperBody);

        const hopperThroat = makeMesh(
            'recycler_hopper_throat',
            makeRecessedPanel(0.76 * S, 0.09 * S, 0.64 * S, 0.055 * S, 0.065 * S, 0.012 * S, { face: '+y' }),
            matFrame
        );
        hopperThroat.position.set(0, L.topY + 0.38 * S, L.bodyZ);
        animGroup.add(hopperThroat);

        const barGeo = makeRoundedBox(0.66 * S, 0.026 * S, 0.028 * S, 0.006 * S, 1, 2.5);
        for (let g = -1; g <= 1; g++) {
            const bar = makeMesh(`recycler_hopper_grate_${g + 2}`, barGeo, matMetal);
            bar.position.set(0, L.topY + 0.39 * S, L.bodyZ + g * 0.15 * S);
            animGroup.add(bar);
        }
        barGeo.dispose();
    } else {
        const hatch = markNamedPart(makeMesh(
            'recycler_top_hatch',
            bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.075 * S, 0.48 * S, 0.022 * S, 2, 2.5)),
            matFrame
        ));
        hatch.position.set(0, L.topY + 0.02 * S, L.bodyZ);
        animGroup.add(hatch);

        const handleGeo = makeTaperedTube([
            [-0.12 * S, 0, 0], [-0.12 * S, 0.065 * S, 0], [0.12 * S, 0.065 * S, 0], [0.12 * S, 0, 0]
        ], 0.016 * S, 14, 8);
        const handle = makeMesh('recycler_top_handle', handleGeo, matBrass);
        handle.position.set(0, L.topY + 0.05 * S, L.bodyZ);
        animGroup.add(handle);
        handleGeo.dispose();
    }

    // --- 7. Asymmetric Output Chute & Reclaimed Matter Ingot ---
    if (L.hasOutputChute) {
        const chuteHood = markNamedPart(makeMesh(
            'recycler_output_chute',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, 0.28 * S, 0.024 * S, 2, 2.5)),
            matFrame
        ));
        chuteHood.position.set(-0.56 * S, L.padH + L.baseH + 0.16 * S, 0.26 * S);
        animGroup.add(chuteHood);

        const chuteTray = makeMesh(
            'recycler_output_tray',
            makeRecessedPanel(0.34 * S, 0.065 * S, 0.26 * S, 0.032 * S, 0.032 * S, 0.008 * S, { face: '+y' }),
            matMetal
        );
        chuteTray.position.set(-0.56 * S, L.padH + L.baseH + 0.03 * S, 0.42 * S);
        animGroup.add(chuteTray);

        const ingot = makeMesh(
            'recycler_matter_ingot',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.10 * S, 0.14 * S, 0.016 * S, 2, 2.4)),
            matBrass
        );
        ingot.position.set(-0.56 * S, L.padH + L.baseH + 0.095 * S, 0.42 * S);
        ingot.rotation.y = 0.22;
        animGroup.add(ingot);

        const ingotBand = makeMesh(
            'recycler_ingot_glow',
            makeRoundedBox(0.152 * S, 0.024 * S, 0.152 * S, 0.005 * S, 1, 2.5),
            matGlow,
            false
        );
        ingotBand.position.set(-0.56 * S, L.padH + L.baseH + 0.095 * S, 0.42 * S);
        ingotBand.rotation.y = 0.22;
        animGroup.add(ingotBand);
    }

    // --- 8. Top Status Beacon Tower (Asymmetric Upper-Right) ---
    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.082 * S, 0], [0.082 * S, 0.045 * S], [0.056 * S, 0.075 * S], [0, 0.075 * S]
    ], 12);
    const beaconBase = makeMesh('recycler_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(-0.38 * S, L.topY - 0.015 * S, L.bodyZ + 0.18 * S);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDome = makeMesh('recycler_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlow, false);
    beaconDome.position.set(-0.38 * S, L.topY + 0.085 * S, L.bodyZ + 0.18 * S);
    animGroup.add(beaconDome);

    // --- 9. Twin Industrial Pipe Ports (port_a / port_b) ---
    const flangeGeo = makeLatheProfile([
        [0.08 * S, 0], [0.165 * S, 0], [0.165 * S, 0.042 * S],
        [L.rPort, 0.042 * S], [L.rPort, 0.18 * S], [0.08 * S, 0.18 * S], [0.08 * S, 0]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`recycler_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.bodyW * 0.50), L.portY, L.portZ);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // --- 10. Back-3/4 Polish: Radiator Fins, Coolant Conduits & Hazard Stencil ---
    const finGeo = makeRoundedBox(0.68 * S, 0.036 * S, 0.085 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`recycler_radiator_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.padH + L.baseH + 0.18 * S + f * 0.16 * S, L.bodyZ - L.bodyD * 0.5 - 0.025 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    for (const sgn of [-1, 1]) {
        const pipeGeo = makeTaperedTube([
            [sgn * 0.42 * S, L.topY - 0.12 * S, L.bodyZ - L.bodyD * 0.44],
            [sgn * 0.42 * S, L.topY - 0.12 * S, L.bodyZ - L.bodyD * 0.5 - 0.11 * S],
            [sgn * 0.42 * S, L.padH + L.baseH + 0.12 * S, L.bodyZ - L.bodyD * 0.5 - 0.11 * S],
            [sgn * 0.42 * S, L.padH + L.baseH + 0.12 * S, L.bodyZ - L.bodyD * 0.44]
        ], 0.036 * S, 18, 10);
        animGroup.add(makeMesh(`recycler_coolant_pipe_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matMetal));
        pipeGeo.dispose();
    }

    const matStencil = makeCanvasDecal('mat_rec_rear_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#22262E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5B94C';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 14, 48);
            ctx2d.lineTo(i * 44 - 36, 48);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('UNIT MR-04', 28, 108, w - 56);
    }, { width: 256, height: 128, transparent: false });
    mountSurfaceDecal('recycler_rear_stencil', mainHousing, matStencil, [0.46 * S, 0.20 * S], {
        face: '-z',
        offsetUV: [0, 0.32 * S],
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // --- 11. Standard Hardware Sockets & Analytical Colliders ---
    addSocket('port_a', animGroup, [-(L.bodyW * 0.50 + 0.18 * S), L.portY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.bodyW * 0.50 + 0.18 * S, L.portY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, mainHousing, bezel], { name: 'col_recycler_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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