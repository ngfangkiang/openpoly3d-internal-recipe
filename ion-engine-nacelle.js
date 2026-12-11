// Asset: ion_engine_nacelle | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Front (+Z) intake compressor rotor, magnetic coil barrel, aft (-Z) ion thruster & cradle

export const meta = {
    id: 'ion_engine_nacelle',
    name: 'Ion Engine Nacelle',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['space', 'scifi', 'ion_engine', 'nacelle', 'thruster', 'turbine', 'machinery', 'propulsion'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_stealth', 'foundry_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilRings: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        bladeCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasRadiatorFins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White Nacelle', values: { colorway: 'orbital_white', accentColor: '', coilRings: 4, bladeCount: 8, hasRadiatorFins: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Stealth Pod', values: { colorway: 'titanium_stealth', accentColor: '', coilRings: 3, bladeCount: 6, hasRadiatorFins: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 6-Coil Drive', values: { colorway: 'foundry_amber', accentColor: '', coilRings: 6, bladeCount: 12, hasRadiatorFins: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Plasma Burn', values: { colorway: 'orbital_white', accentColor: '#00E5FF', coilRings: 5, bladeCount: 10, hasRadiatorFins: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Sleek Nacelle', values: { colorway: 'titanium_stealth', accentColor: '#FF3B6B', coilRings: 4, bladeCount: 10, hasRadiatorFins: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_solar_array', 'cryo_xenon_fuel_tank', 'docking_airlock_ring', 'starship_sensor_mast'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_stealth', 'foundry_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilRings = clampInt(options.coilRings, 3, 6, 4);
    const bladeCount = clampInt(options.bladeCount, 6, 12, 8);
    const hasRadiatorFins = options.hasRadiatorFins !== undefined ? Boolean(options.hasRadiatorFins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilRings, bladeCount, hasRadiatorFins, nightMode, scale: S });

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
        orbital_white: { shell: '#E4EAF0', frame: '#363E4A', metal: '#B8C4D0', coil: '#D4A24C', base: '#262B34', glow: '#00E5FF' },
        titanium_stealth: { shell: '#424B58', frame: '#262C36', metal: '#9AA8B8', coil: '#6E7C8E', base: '#1E222A', glow: '#FF3B6B' },
        foundry_amber: { shell: '#D68C38', frame: '#383C44', metal: '#C4CCD4', coil: '#D4A24C', base: '#252830', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coilRings,
        bladeCount,
        hasRadiatorFins: hasRadiatorFins ? 1 : 0,
        baseW: 1.48 * S,
        baseH: 0.16 * S,
        baseD: 1.78 * S,
        axleY: 0.86 * S,
        rNacelle: 0.48 * S,
        rIntake: 0.30 * S,
        rNozzle: 0.40 * S,
        rCoil: 0.51 * S,
        rHub: 0.105 * S,
        rCore: 0.18 * S,
        rGauge: 0.085 * S,
        hullHalfL: 1.06 * S,
        cradleForeZ: 0.48 * S,
        cradleAftZ: -0.46 * S,
        rotorZ: 0.78 * S,
        nozzleRingZ: -0.94 * S,
        coreZ: -0.82 * S
    });

    const matBase = makeMat('mat_ion_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber',
        weathering: roleProfile.weatheringPreset
    });
    const matShell = makeMat('mat_ion_shell', 'primary_surface', {
        color: pal.shell,
        roughness: 0.42,
        metalness: 0.14,
        hdrMetalness: 0.26,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_ion_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.46,
        hdrMetalness: 0.76,
        microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_ion_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matCoil = makeMat('mat_ion_coil', 'metal_hardware', {
        color: pal.coil,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_ion_rotor', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matRingRot = makeMat('mat_ion_ring_rot', 'metal_hardware', {
        color: pal.coil,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_ion_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.44,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matCore = makeMat('mat_ion_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        aoAxis: 'radial_z',
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ion_shell) matByName.mat_ion_shell.color.set(p.shell);
        if (matByName.mat_ion_frame) matByName.mat_ion_frame.color.set(p.frame);
        if (matByName.mat_ion_metal) matByName.mat_ion_metal.color.set(p.metal);
        if (matByName.mat_ion_coil) matByName.mat_ion_coil.color.set(p.coil);
        if (matByName.mat_ion_rotor) matByName.mat_ion_rotor.color.set(p.metal);
        if (matByName.mat_ion_ring_rot) matByName.mat_ion_ring_rot.color.set(p.coil);
        if (matByName.mat_ion_base) matByName.mat_ion_base.color.set(p.base);
        if (matByName.mat_ion_core) {
            matByName.mat_ion_core.color.set(g);
            setDayEmissive(matByName.mat_ion_core, g, 0.42);
            setNightEmissive(matByName.mat_ion_core, g, 1.65);
        }
    });

    // 1. Orbital Service Cradle Base
    const basePlinth = markNamedPart(makeMesh(
        'ion_cradle_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.45)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const deckPlate = makeMesh(
        'ion_cradle_deck',
        makeRoundedBox(L.baseW - 0.14 * S, 0.04 * S, L.baseD - 0.14 * S, 0.014 * S, 1, 2.5),
        matFrame
    );
    deckPlate.position.set(0, L.baseH + 0.016 * S, 0);
    animGroup.add(deckPlate);

    const boltGeo = makeRoundedBox(0.065 * S, 0.038 * S, 0.065 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`ion_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.022 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Twin cradle stanchions + diagonal struts
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.34 * S, 0.18 * S, 0.026 * S, 2, 2.5));
    for (const [tag, zPos] of [['fore', L.cradleForeZ], ['aft', L.cradleAftZ]]) {
        const saddle = markNamedPart(makeMesh(`ion_cradle_saddle_${tag}`, saddleGeo, matFrame));
        saddle.position.set(0, L.baseH + 0.22 * S, zPos);
        animGroup.add(saddle);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(
                `ion_cradle_strut_${tag}_${sideTag}`,
                [sx * 0.50 * S, L.baseH + 0.02 * S, zPos],
                [sx * 0.32 * S, L.axleY - 0.32 * S, zPos],
                [0.042 * S, 0.036 * S],
                matMetal,
                { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }
    saddleGeo.dispose();

    // Longitudinal cradle tie-beam
    const tieBeam = makeMesh(
        'ion_cradle_tie_beam',
        makeRoundedBox(0.24 * S, 0.14 * S, 1.04 * S, 0.02 * S, 1, 2.5),
        matFrame
    );
    tieBeam.position.set(0, L.baseH + 0.14 * S, 0.01 * S);
    animGroup.add(tieBeam);

    // 2. Primary Watertight Ion Nacelle Cowling (Lathe along Y, rotated +90° X so +Y -> +Z)
    const hullProfile = [
        [0, -0.82 * S],
        [0.24 * S, -0.82 * S],
        [0.37 * S, -1.10 * S],
        [0.415 * S, -1.10 * S],
        [0.43 * S, -0.86 * S],
        [L.rNacelle, -0.60 * S],
        [L.rNacelle, 0.56 * S],
        [0.43 * S, 0.94 * S],
        [0.375 * S, L.hullHalfL],
        [0.315 * S, 1.03 * S],
        [L.rIntake, 0.62 * S],
        [0, 0.62 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeLatheProfile(hullProfile, 24, null, 34));
    hullGeo.rotateX(Math.PI * 0.5);
    const nacelleHull = markNamedPart(makeMesh('ion_nacelle_hull', hullGeo, matShell));
    nacelleHull.position.set(0, L.axleY, 0);
    animGroup.add(nacelleHull);
    hullGeo.dispose();

    // Forward intake titanium lip collar
    const intakeLipGeo = new THREE.TorusGeometry(0.355 * S, 0.032 * S, 10, 24);
    const intakeLip = makeMesh('ion_intake_lip_ring', intakeLipGeo, matMetal);
    intakeLip.position.set(0, L.axleY, 1.02 * S);
    animGroup.add(intakeLip);
    intakeLipGeo.dispose();

    // Dorsal structural spine & aft telemetry blister
    const dorsalSpine = markNamedPart(makeMesh(
        'ion_dorsal_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.14 * S, 1.28 * S, 0.028 * S, 2, 2.5)),
        matFrame
    ));
    dorsalSpine.position.set(0, L.axleY + L.rNacelle + 0.025 * S, -0.02 * S);
    animGroup.add(dorsalSpine);

    const dorsalCap = makeMesh(
        'ion_dorsal_cap',
        makeRoundedBox(0.18 * S, 0.06 * S, 0.88 * S, 0.016 * S, 1, 2.5),
        matShell
    );
    dorsalCap.position.set(0, L.axleY + L.rNacelle + 0.105 * S, 0.02 * S);
    animGroup.add(dorsalCap);

    // 3. Magnetic Accelerator Coil Rings (Proportion knob: coilRings 3..6)
    const coilGeo = new THREE.TorusGeometry(L.rCoil, 0.036 * S, 10, 24);
    const glowSlitGeo = new THREE.TorusGeometry(L.rNacelle + 0.012 * S, 0.012 * S, 8, 24);
    const zSpanStart = -0.50 * S;
    const zSpanEnd = 0.48 * S;
    for (let i = 0; i < L.coilRings; i++) {
        const t = L.coilRings > 1 ? i / (L.coilRings - 1) : 0.5;
        const zCoil = zSpanStart + t * (zSpanEnd - zSpanStart);
        const coilMesh = makeMesh(`ion_mag_coil_${i + 1}`, coilGeo, matCoil);
        coilMesh.position.set(0, L.axleY, zCoil);
        animGroup.add(coilMesh);

        if (i < L.coilRings - 1) {
            const zNext = zSpanStart + ((i + 1) / (L.coilRings - 1)) * (zSpanEnd - zSpanStart);
            const slit = makeMesh(`ion_plasma_slit_${i + 1}`, glowSlitGeo, matCore, false);
            slit.position.set(0, L.axleY, (zCoil + zNext) * 0.5);
            animGroup.add(slit);
        }
    }
    coilGeo.dispose();
    glowSlitGeo.dispose();

    // 4. Lateral Armored Side Pods with Recessed Maintenance Bays & Glass Viewports
    const podBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.28 * S, 0.94 * S, 0.026 * S, 2, 2.5));
    const recessGeoL = makeRecessedPanel(0.06 * S, 0.18 * S, 0.52 * S, 0.028 * S, 0.026 * S, 0.008 * S, { upAxis: '+x' });
    const recessGeoR = makeRecessedPanel(0.06 * S, 0.18 * S, 0.52 * S, 0.028 * S, 0.026 * S, 0.008 * S, { upAxis: '-x' });
    const viewportGlassGeo = makeRoundedBox(0.014 * S, 0.12 * S, 0.42 * S, 0.004 * S, 1, 2.4);
    const viewportCoreGeo = makeRoundedBox(0.012 * S, 0.06 * S, 0.34 * S, 0.004 * S, 1, 2.4);

    const matHullStencil = makeCanvasDecal('mat_ion_hull_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(8, 12, w - 16, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(14, 18, 22, h - 36);
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('ION-04', 52, 68, w - 72);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('XENON THRUST', 52, 104, w - 72);
    }, { width: 256, height: 128, roughness: 0.45 });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pod = markNamedPart(makeMesh(`ion_side_pod_${tag}`, podBodyGeo, matShell));
        pod.position.set(sx * (L.rNacelle + 0.03 * S), L.axleY, 0.02 * S);
        animGroup.add(pod);

        const recess = makeMesh(`ion_side_bay_${tag}`, sx > 0 ? recessGeoL : recessGeoR, matFrame);
        recess.position.set(sx * (L.rNacelle + 0.105 * S), L.axleY, -0.06 * S);
        animGroup.add(recess);

        const coreStrip = makeMesh(`ion_bay_plasma_${tag}`, viewportCoreGeo, matCore, false);
        coreStrip.position.set(sx * (L.rNacelle + 0.104 * S), L.axleY, -0.06 * S);
        animGroup.add(coreStrip);

        const glass = makeMesh(`ion_bay_glass_${tag}`, viewportGlassGeo, matGlass, false);
        glass.position.set(sx * (L.rNacelle + 0.126 * S), L.axleY, -0.06 * S);
        animGroup.add(glass);

        mountSurfaceDecal(`ion_pod_stencil_${tag}`, pod, matHullStencil, [0.28 * S, 0.14 * S], {
            face: sx > 0 ? '+x' : '-x',
            offsetUV: [sx > 0 ? -0.26 * S : 0.26 * S, 0],
            surfaceOffset: 0.005 * S,
            parent: animGroup
        });
    }
    podBodyGeo.dispose();
    recessGeoL.dispose();
    recessGeoR.dispose();
    viewportGlassGeo.dispose();
    viewportCoreGeo.dispose();

    // 5. Optional Thermal Radiator Fins (Structure knob: hasRadiatorFins)
    if (hasRadiatorFins) {
        const finPts = [
            [-0.44 * S, 0],
            [0.34 * S, 0],
            [0.20 * S, 0.30 * S],
            [-0.36 * S, 0.30 * S]
        ];
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.032 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
        const angles = [Math.PI * 0.28, -Math.PI * 0.28, Math.PI * 0.74, -Math.PI * 0.74];
        for (const [idx, ang] of angles.entries()) {
            const fin = markNamedPart(makeMesh(`ion_radiator_fin_${idx + 1}`, finGeo, idx < 2 ? matShell : matFrame));
            const rAnchor = L.rNacelle - 0.03 * S;
            fin.position.set(Math.sin(ang) * rAnchor, L.axleY + Math.cos(ang) * rAnchor, -0.06 * S);
            fin.rotation.z = -ang;
            animGroup.add(fin);

            const pipePts = [
                [Math.sin(ang) * (L.rNacelle + 0.14 * S), L.axleY + Math.cos(ang) * (L.rNacelle + 0.14 * S), 0.24 * S],
                [Math.sin(ang) * (L.rNacelle + 0.14 * S), L.axleY + Math.cos(ang) * (L.rNacelle + 0.14 * S), -0.40 * S]
            ];
            const pipeGeo = makeTaperedTube(pipePts, 0.018 * S, 6, 8);
            animGroup.add(makeMesh(`ion_radiator_pipe_${idx + 1}`, pipeGeo, matCoil));
            pipeGeo.dispose();
        }
        finGeo.dispose();
    }

    // 6. Hero Asymmetry: +X Telemetry Console & Pressure Gauge + -X Cryo-Xenon Manifold & Beacon
    const consolePed = markNamedPart(makeMesh(
        'ion_telemetry_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.36 * S, 0.32 * S, 0.022 * S, 2, 2.5)),
        matFrame
    ));
    consolePed.position.set(0.56 * S, L.baseH + 0.19 * S, 0.50 * S);
    animGroup.add(consolePed);

    const dialGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.04 * S], [L.rGauge * 0.88, 0.045 * S], [0, 0.045 * S]], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialBezel = makeMesh('ion_pressure_dial_bezel', dialGeo, matMetal);
    dialBezel.position.set(0.56 * S, L.baseH + 0.26 * S, 0.65 * S);
    animGroup.add(dialBezel);
    dialGeo.dispose();

    const matGauge = makeCanvasDecal('mat_ion_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.8, Math.PI * 1.9); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.32); ctx2d.stroke();
        ctx2d.fillStyle = '#E4EAF0';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('BAR', w * 0.36, h * 0.76, w * 0.36);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.20 });

    mountSurfaceDecal('ion_pressure_gauge_face', dialBezel, matGauge, [L.rGauge * 1.66, L.rGauge * 1.66], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // Braided propellant conduit from telemetry console into nacelle keel
    const conduitGeo = makeTaperedTube([
        [0.52 * S, L.baseH + 0.32 * S, 0.42 * S],
        [0.44 * S, L.baseH + 0.42 * S, 0.28 * S],
        [0.24 * S, L.axleY - 0.36 * S, 0.16 * S]
    ], 0.026 * S, 10, 8);
    animGroup.add(makeMesh('ion_fuel_conduit', conduitGeo, matCoil));
    conduitGeo.dispose();

    // -X Cryo-Xenon Capacitor Bank & Status Beacon (strictly outside rotor sweeps)
    const capBank = markNamedPart(makeMesh(
        'ion_capacitor_bank',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.30 * S, 0.44 * S, 0.022 * S, 2, 2.5)),
        matFrame
    ));
    capBank.position.set(-0.56 * S, L.baseH + 0.16 * S, -0.46 * S);
    animGroup.add(capBank);

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.04 * S], [0.04 * S, 0.06 * S], [0, 0.06 * S]], 10);
    const beaconBase = makeMesh('ion_beacon_base', beaconBaseGeo, matMetal);
    beaconBase.position.set(-0.56 * S, L.baseH + 0.30 * S, -0.58 * S);
    const beaconDome = makeMesh('ion_status_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matCore, false);
    beaconDome.position.set(-0.56 * S, L.baseH + 0.38 * S, -0.58 * S);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // Standard Flanged Pipe Ports (port_a on -X, port_b on +X)
    const flangeGeo = makeLatheProfile([
        [0.065 * S, 0],
        [0.125 * S, 0],
        [0.125 * S, 0.036 * S],
        [0.095 * S, 0.036 * S],
        [0.095 * S, 0.14 * S],
        [0.065 * S, 0.14 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`ion_pipe_flange_${sx > 0 ? 'b' : 'a'}`, flangeGeo, matMetal);
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * 0.56 * S, L.baseH + 0.18 * S, 0.02 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 7. Rotary Mechanism 1: Front Intake Compressor Rotor (rotor_pivot, Z-axis, aoAxis: 'radial_z')
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.rotorZ], {
        role: 'turbine_rotor',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spinnerGeo = makeLatheProfile([
        [0, -0.14 * S],
        [L.rHub, -0.14 * S],
        [L.rHub * 0.92, 0.02 * S],
        [L.rHub * 0.45, 0.14 * S],
        [0, 0.18 * S]
    ], 16);
    spinnerGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('ion_rotor_spinner', spinnerGeo, matRotor)));
    spinnerGeo.dispose();

    const bladeGeo = makeRoundedBox(0.056 * S, 0.21 * S, 0.018 * S, 0.005 * S, 1, 2.4, 0.74);
    for (let b = 0; b < L.bladeCount; b++) {
        const ang = (b / L.bladeCount) * Math.PI * 2;
        const bladeWrap = new THREE.Group();
        bladeWrap.rotation.z = ang;
        const blade = makeMesh(`ion_rotor_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(0, L.rHub + 0.08 * S, -0.02 * S);
        blade.rotation.y = 0.42;
        bladeWrap.add(blade);
        rotorPivot.add(bladeWrap);
    }
    bladeGeo.dispose();

    // 8. Rotary Mechanism 2: Counter-Rotating Aft Magnetic Flux Ring (ring_outer_pivot, Z-axis, aoAxis: 'radial_z')
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.axleY, L.nozzleRingZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const fluxRingGeo = new THREE.TorusGeometry(0.455 * S, 0.028 * S, 10, 24);
    ringOuterPivot.add(markNamedPart(makeMesh('ion_flux_ring', fluxRingGeo, matRingRot)));
    fluxRingGeo.dispose();

    const vaneGeo = makeRoundedBox(0.044 * S, 0.075 * S, 0.11 * S, 0.008 * S, 1, 2.4);
    for (let v = 0; v < 6; v++) {
        const ang = (v / 6) * Math.PI * 2;
        const vane = makeMesh(`ion_flux_vane_${v + 1}`, vaneGeo, matRingRot);
        vane.position.set(Math.cos(ang) * 0.455 * S, Math.sin(ang) * 0.455 * S, 0);
        vane.rotation.z = ang + Math.PI * 0.5;
        ringOuterPivot.add(vane);
    }
    vaneGeo.dispose();

    // 9. Energy Core Pivot: Aft Ion Plasma Grid & Emitter (core_pivot, Z-axis, aoAxis: 'radial_z')
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.axleY, L.coreZ], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const corePlateGeo = makeLatheProfile([
        [0, 0.04 * S],
        [L.rCore, 0.04 * S],
        [L.rCore * 0.86, -0.06 * S],
        [L.rCore * 0.35, -0.10 * S],
        [0, -0.10 * S]
    ], 16);
    corePlateGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('ion_plasma_core', corePlateGeo, matCore, false)));
    corePlateGeo.dispose();

    const coreGridGeo = new THREE.TorusGeometry(0.24 * S, 0.018 * S, 8, 18);
    const coreGrid = makeMesh('ion_emitter_grid', coreGridGeo, matRotor);
    coreGrid.position.set(0, 0, -0.08 * S);
    corePivot.add(coreGrid);
    coreGridGeo.dispose();

    const prongGeo = makeRoundedBox(0.032 * S, 0.11 * S, 0.045 * S, 0.006 * S, 1, 2.4);
    for (let p = 0; p < 4; p++) {
        const ang = (p / 4) * Math.PI * 2 + Math.PI * 0.25;
        const prong = makeMesh(`ion_injector_prong_${p + 1}`, prongGeo, matRotor);
        prong.position.set(Math.cos(ang) * 0.22 * S, Math.sin(ang) * 0.22 * S, -0.08 * S);
        prong.rotation.z = ang + Math.PI * 0.5;
        corePivot.add(prong);
    }
    prongGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.70 * S, L.baseH + 0.18 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.70 * S, L.baseH + 0.18 * S, 0.02 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', corePivot, [0, 0, -0.28 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(basePlinth, { name: 'col_ion_cradle_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([nacelleHull, dorsalSpine], { name: 'col_ion_nacelle_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'mechanism' });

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