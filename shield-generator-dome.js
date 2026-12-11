// Asset: shield_generator_dome | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Dual counter-rotating induction rings, levitating plasma core, radial emitter pylons, and optional dome field.

export const meta = {
    id: 'shield_generator_dome',
    name: 'Shield Generator Dome',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_shield'],
    sceneTags: ['shield', 'generator', 'dome', 'scifi', 'space', 'machinery', 'emitter'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'tactical_slate', 'colony_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pylonCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasDomeField: { type: 'boolean', group: 'structure', default: true },
        hasRadarRelay: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Defense Array',
            values: { colorway: 'orbital_white', accentColor: '', pylonCount: 4, hasDomeField: true, hasRadarRelay: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Tri-Pylon Core',
            values: { colorway: 'tactical_slate', accentColor: '', pylonCount: 3, hasDomeField: false, hasRadarRelay: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6-Pylon Citadel Dome',
            values: { colorway: 'colony_amber', accentColor: '', pylonCount: 6, hasDomeField: true, hasRadarRelay: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Shield Dome',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', pylonCount: 5, hasDomeField: true, hasRadarRelay: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unshielded Relay Generator',
            values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', pylonCount: 4, hasDomeField: false, hasRadarRelay: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_comms_relay', 'plasma_coolant_manifold', 'lunar_habitat_airlock', 'kinetic_defense_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'tactical_slate', 'colony_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pylonCount = clampInt(options.pylonCount, 3, 6, 4);
    const hasDomeField = options.hasDomeField !== undefined ? Boolean(options.hasDomeField) : true;
    const hasRadarRelay = options.hasRadarRelay !== undefined ? Boolean(options.hasRadarRelay) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pylonCount, hasDomeField, hasRadarRelay, nightMode, scale: S });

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
        orbital_white: {
            hull: '#DCE4EC',
            trim: '#3A414A',
            rotor: '#B8C4D0',
            coil: '#D4A24C',
            plinth: '#48505C',
            rubber: '#262B33',
            glow: '#00E5FF',
            glass: '#8FD3F4'
        },
        tactical_slate: {
            hull: '#525964',
            trim: '#2E333B',
            rotor: '#9AA7B5',
            coil: '#C8923E',
            plinth: '#353B45',
            rubber: '#1E2229',
            glow: '#3FB950',
            glass: '#7CE3B4'
        },
        colony_amber: {
            hull: '#D8A24A',
            trim: '#383E46',
            rotor: '#C6CED8',
            coil: '#B86B35',
            plinth: '#4B4A48',
            rubber: '#252629',
            glow: '#FF9E2C',
            glass: '#FFD180'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pylonCount,
        plinthH: 0.22 * S,
        rPlinthBot: 1.24 * S,
        rPlinthTop: 1.12 * S,
        housingH: 0.62 * S,
        rHousingBot: 0.78 * S,
        rHousingTop: 0.68 * S,
        rotorY: 1.08 * S,
        innerRotorY: 1.24 * S,
        coreY: 1.40 * S,
        rOuterRing: 0.56 * S,
        rInnerRing: 0.36 * S,
        rCore: 0.17 * S,
        rPylonBase: 0.94 * S,
        pylonH: 1.02 * S,
        rDome: 1.10 * S,
        domeBaseY: 0.24 * S,
        portY: 0.54 * S,
        portX: 0.94 * S,
        relayX: 1.28 * S,
        relayZ: -0.44 * S
    });

    const matPlinth = makeMat('mat_sg_plinth', 'stone_mineral', {
        color: pal.plinth,
        roughness: 0.88,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matHull = makeMat('mat_sg_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.42,
        metalness: 0.18,
        hdrMetalness: 0.34,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_sg_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.38,
        metalness: 0.48,
        hdrMetalness: 0.82
    });
    const matRubber = makeMat('mat_sg_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.86,
        metalness: 0.03,
        microKind: 'rubber'
    });
    const matRotor = makeMat('mat_sg_rotor', 'metal_hardware', {
        color: pal.rotor,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matCoil = makeMat('mat_sg_coil', 'metal_hardware', {
        color: pal.coil,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_sg_dome_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.15,
        transparent: true,
        opacity: nightMode ? 0.26 : 0.20,
        depthWrite: false,
        side: THREE.FrontSide,
        renderOrder: 6,
        transparentLayer: 'outer',
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.22 : 0.04,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.22,
        nightUseAccent: true
    });
    const matGlow = makeMat('mat_sg_emissive', 'emissive_core', {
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

    const matConsoleDecal = makeCanvasDecal('mat_sg_console_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#111822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('SHIELD FIELD 98%', 34, 68, w - 68);
        ctx2d.strokeStyle = '#38BDF8';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        for (let i = 0; i <= 18; i++) {
            const px = 34 + (i / 18) * (w - 68);
            const py = 148 + Math.sin(i * 0.9) * 32;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#233044';
        ctx2d.fillRect(34, 200, w - 68, 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(34, 200, (w - 68) * 0.84, 24);
    }, {
        width: 512,
        height: 256,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.10,
        nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_sg_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t < 8; t++) {
            const ang = -Math.PI * 0.8 + (t / 7) * Math.PI * 1.6;
            ctx2d.strokeStyle = t >= 6 ? '#FF5252' : '#94A3B8';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.28, h * 0.5 + Math.sin(ang) * h * 0.28);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.37, h * 0.5 + Math.sin(ang) * h * 0.37);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_sg_rear_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 36, 0);
            ctx2d.lineTo(i * 36 + 18, 0);
            ctx2d.lineTo(i * 36 - 8, 28);
            ctx2d.lineTo(i * 36 - 26, 28);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 38px monospace';
        ctx2d.fillText('SG-04 CORE', 18, 86, w - 36);
    }, { width: 256, height: 128, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sg_plinth) matByName.mat_sg_plinth.color.set(p.plinth);
        if (matByName.mat_sg_hull) matByName.mat_sg_hull.color.set(p.hull);
        if (matByName.mat_sg_trim) matByName.mat_sg_trim.color.set(p.trim);
        if (matByName.mat_sg_rubber) matByName.mat_sg_rubber.color.set(p.rubber);
        if (matByName.mat_sg_rotor) matByName.mat_sg_rotor.color.set(p.rotor);
        if (matByName.mat_sg_coil) matByName.mat_sg_coil.color.set(p.coil);
        if (matByName.mat_sg_dome_glass) {
            matByName.mat_sg_dome_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_sg_dome_glass, g, 0.04);
            setNightEmissive(matByName.mat_sg_dome_glass, g, 0.22);
        }
        if (matByName.mat_sg_emissive) {
            matByName.mat_sg_emissive.color.set(g);
            setDayEmissive(matByName.mat_sg_emissive, g, 0.35);
            setNightEmissive(matByName.mat_sg_emissive, g, 1.55);
        }
    });

    // 1. Primary Foundation Plinth & Stepped Emitter Collar
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, 0.08 * S],
        [L.rPlinthTop + 0.04 * S, L.plinthH - 0.03 * S],
        [L.rPlinthTop, L.plinthH],
        [0, L.plinthH]
    ], lodSeg(16, 12)));
    const plinthMesh = markNamedPart(makeMesh('sg_foundation_plinth', plinthGeo, matPlinth));
    animGroup.add(plinthMesh);

    const collarGeo = makeLatheProfile([
        [0, L.plinthH - 0.01 * S],
        [L.rPlinthTop - 0.04 * S, L.plinthH - 0.01 * S],
        [L.rPlinthTop - 0.02 * S, L.plinthH + 0.055 * S],
        [L.rPlinthTop - 0.11 * S, L.plinthH + 0.075 * S],
        [0, L.plinthH + 0.075 * S]
    ], lodSeg(20, 14));
    animGroup.add(markNamedPart(makeMesh('sg_emitter_collar', collarGeo, matTrim)));

    const padGeo = makeRoundedBox(0.28 * S, 0.10 * S, 0.24 * S, 0.022 * S, 2, 2.4);
    const boltGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.036 * S, 0.035 * S],
        [0.026 * S, 0.045 * S],
        [0, 0.045 * S]
    ], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const pad = makeMesh(`sg_anchor_pad_${i + 1}`, padGeo, matRubber);
        pad.position.set(Math.cos(ang) * (L.rPlinthBot - 0.04 * S), 0.05 * S, Math.sin(ang) * (L.rPlinthBot - 0.04 * S));
        pad.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(pad);

        const bolt = makeMesh(`sg_anchor_bolt_${i + 1}`, boltGeo, matCoil);
        bolt.position.set(Math.cos(ang) * (L.rPlinthBot - 0.05 * S), 0.092 * S, Math.sin(ang) * (L.rPlinthBot - 0.05 * S));
        animGroup.add(bolt);
    }
    padGeo.dispose();
    boltGeo.dispose();

    // 2. Main Generator Drum Housing & Crown Pedestal
    const housingBaseY = L.plinthH + 0.05 * S;
    const housingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, housingBaseY],
        [L.rHousingBot, housingBaseY],
        [L.rHousingBot, housingBaseY + 0.12 * S],
        [L.rHousingBot - 0.05 * S, housingBaseY + 0.18 * S],
        [L.rHousingTop + 0.04 * S, housingBaseY + L.housingH - 0.10 * S],
        [L.rHousingTop, housingBaseY + L.housingH],
        [0, housingBaseY + L.housingH]
    ], lodSeg(18, 12)));
    const housingMesh = markNamedPart(makeMesh('sg_reactor_housing', housingGeo, matHull));
    animGroup.add(housingMesh);

    const crownY = housingBaseY + L.housingH;
    const crownGeo = makeLatheProfile([
        [0, crownY - 0.02 * S],
        [L.rHousingTop - 0.08 * S, crownY - 0.02 * S],
        [L.rHousingTop - 0.10 * S, crownY + 0.10 * S],
        [0.24 * S, crownY + 0.15 * S],
        [0.20 * S, crownY + 0.24 * S],
        [0, crownY + 0.24 * S]
    ], lodSeg(16, 12));
    animGroup.add(markNamedPart(makeMesh('sg_emitter_pedestal', crownGeo, matTrim)));

    // 3. Front Telemetry Console Bay (+Z) & Circular Pressure Gauge
    const consoleHousingGeo = makeRecessedPanel(0.46 * S, 0.30 * S, 0.16 * S, 0.045 * S, 0.032 * S, 0.014 * S, { upAxis: '+z' });
    const consoleHousing = markNamedPart(makeMesh('sg_front_console', consoleHousingGeo, matTrim));
    consoleHousing.position.set(0, housingBaseY + 0.32 * S, L.rHousingBot - 0.04 * S);
    animGroup.add(consoleHousing);

    mountSurfaceDecal('sg_console_screen', consoleHousing, matConsoleDecal, [0.34 * S, 0.18 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.026 * S,
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const dialPodGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.095 * S, 0.06 * S],
        [0.082 * S, 0.072 * S],
        [0, 0.072 * S]
    ], 14);
    dialPodGeo.rotateX(Math.PI * 0.5);
    const dialPod = makeMesh('sg_pressure_dial_pod', dialPodGeo, matTrim);
    dialPod.position.set(-0.34 * S, housingBaseY + 0.34 * S, L.rHousingBot - 0.12 * S);
    dialPod.rotation.y = -0.44;
    animGroup.add(dialPod);

    const dialRimGeo = new THREE.TorusGeometry(0.084 * S, 0.011 * S, 8, 16);
    const dialRim = makeMesh('sg_pressure_dial_rim', dialRimGeo, matCoil);
    dialRim.position.set(0, 0, 0.072 * S);
    dialPod.add(dialRim);
    dialRimGeo.dispose();

    mountSurfaceDecal('sg_pressure_dial_face', dialPod, matDialDecal, [0.145 * S, 0.145 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: dialPod
    });

    // 4. Rear Coolant Radiator Fins & Stencil Plate (-Z for back_34 polish)
    const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.44 * S, 0.14 * S, 0.02 * S, 2, 2.5));
    const rearPlate = markNamedPart(makeMesh('sg_rear_armor_plate', rearPlateGeo, matTrim));
    rearPlate.position.set(0, housingBaseY + 0.30 * S, -(L.rHousingBot - 0.04 * S));
    animGroup.add(rearPlate);

    mountSurfaceDecal('sg_rear_stencil_decal', rearPlate, matStencilDecal, [0.34 * S, 0.16 * S], {
        face: '-z',
        offsetUV: [0, 0.11 * S],
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const finGeo = makeRoundedBox(0.38 * S, 0.028 * S, 0.065 * S, 0.007 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`sg_rear_cooling_fin_${f + 1}`, finGeo, matHull);
        fin.position.set(0, housingBaseY + 0.14 * S + f * 0.068 * S, -(L.rHousingBot + 0.03 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 5. Twin Side Pipe Intake Manifolds (±X)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.045 * S],
        [0.115 * S, 0.045 * S],
        [0.115 * S, 0.20 * S],
        [0.155 * S, 0.20 * S],
        [0.155 * S, 0.24 * S],
        [0, 0.24 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const port = markNamedPart(makeMesh(`sg_pipe_flange_${tag}`, flangeGeo, matTrim));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rHousingBot - 0.08 * S), L.portY, 0);
        animGroup.add(port);

        const collar = makeMesh(`sg_pipe_collar_${tag}`, new THREE.TorusGeometry(0.132 * S, 0.018 * S, 8, 16), matCoil);
        collar.rotation.y = Math.PI * 0.5;
        collar.position.set(sgn * (L.rHousingBot + 0.02 * S), L.portY, 0);
        animGroup.add(collar);
    }
    flangeGeo.dispose();

    // 6. Counter-Rotating Gyroscopic Induction Rings (rotary_mechanism)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerTorusGeo = new THREE.TorusGeometry(L.rOuterRing, 0.048 * S, 10, lodSeg(28, 20));
    outerTorusGeo.rotateX(Math.PI * 0.5);
    ringOuterPivot.add(markNamedPart(makeMesh('sg_outer_gyro_ring', outerTorusGeo, matRotor)));
    outerTorusGeo.dispose();

    const outerTrimGeo = new THREE.TorusGeometry(L.rOuterRing + 0.036 * S, 0.016 * S, 8, lodSeg(28, 20));
    outerTrimGeo.rotateX(Math.PI * 0.5);
    ringOuterPivot.add(makeMesh('sg_outer_coil_band', outerTrimGeo, matCoil));
    outerTrimGeo.dispose();

    const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.085 * S, 0.045 * S, 0.012 * S, 2, 2.4));
    for (let v = 0; v < 6; v++) {
        const ang = (v / 6) * Math.PI * 2;
        const vane = makeMesh(`sg_outer_field_vane_${v + 1}`, vaneGeo, matRotor);
        vane.position.set(Math.cos(ang) * L.rOuterRing, 0.035 * S, Math.sin(ang) * L.rOuterRing);
        vane.rotation.y = -ang;
        ringOuterPivot.add(vane);
    }
    vaneGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.innerRotorY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerTorusGeo = new THREE.TorusGeometry(L.rInnerRing, 0.034 * S, 10, lodSeg(24, 16));
    innerTorusGeo.rotateX(Math.PI * 0.5);
    ringInnerPivot.add(markNamedPart(makeMesh('sg_inner_focus_ring', innerTorusGeo, matCoil)));
    innerTorusGeo.dispose();

    const innerBladeGeo = makeRoundedBox(0.11 * S, 0.055 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    for (let b = 0; b < 4; b++) {
        const ang = (b / 4) * Math.PI * 2;
        const blade = makeMesh(`sg_inner_focus_fin_${b + 1}`, innerBladeGeo, matRotor);
        blade.position.set(Math.cos(ang) * L.rInnerRing, 0, Math.sin(ang) * L.rInnerRing);
        blade.rotation.y = -ang;
        ringInnerPivot.add(blade);
    }
    innerBladeGeo.dispose();

    // 7. Standard Energy Core Node (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['y'],
        limitsMeters: { y: [-0.06 * S, 0.06 * S] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.04 * S, bobHz: 0.8 }
    }));

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    const coreCrystal = markNamedPart(makeMesh('sg_plasma_core_crystal', coreCrystalGeo, matGlow, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    const coreBandGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.016 * S, 8, 18);
    coreBandGeo.rotateX(Math.PI * 0.5);
    const coreBand = makeMesh('sg_core_containment_band', coreBandGeo, matRotor);
    coreBand.userData.allowFloat = true;
    corePivot.add(coreBand);
    coreBandGeo.dispose();

    // 8. Radial Emitter Pylons (Outside Rotor Sweep Envelope)
    const pylonProfile = [
        [-0.08 * S, 0],
        [0.08 * S, 0],
        [0.06 * S, L.pylonH * 0.52],
        [-0.01 * S, L.pylonH],
        [-0.09 * S, L.pylonH * 0.94],
        [-0.12 * S, L.pylonH * 0.45]
    ];
    const pylonBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pylonProfile, 0.14 * S, 0.014 * S, { axis: 'z', bevelSegments: 2 }));
    const pylonShoeGeo = makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.022 * S, 2, 2.4);
    const pylonCoilGeo = makeLatheProfile([
        [0, 0],
        [0.082 * S, 0],
        [0.082 * S, 0.09 * S],
        [0.064 * S, 0.12 * S],
        [0, 0.12 * S]
    ], 10);
    const pylonTipGeo = new THREE.SphereGeometry(0.052 * S, 10, 8);

    for (let i = 0; i < L.pylonCount; i++) {
        const ang = (i / L.pylonCount) * Math.PI * 2 + Math.PI * 0.25;
        const pylonGrp = makeGroup(`sg_emitter_pylon_${i + 1}`);
        pylonGrp.position.set(Math.cos(ang) * L.rPylonBase, L.plinthH + 0.04 * S, Math.sin(ang) * L.rPylonBase);
        pylonGrp.rotation.y = -ang;
        animGroup.add(pylonGrp);

        const shoe = makeMesh(`sg_pylon_shoe_${i + 1}`, pylonShoeGeo, matTrim);
        shoe.position.set(0, 0.05 * S, 0);
        pylonGrp.add(shoe);

        const body = makeMesh(`sg_pylon_body_${i + 1}`, pylonBodyGeo, matHull);
        body.position.set(-0.02 * S, 0.06 * S, 0);
        pylonGrp.add(body);

        const coil = makeMesh(`sg_pylon_coil_${i + 1}`, pylonCoilGeo, matCoil);
        coil.position.set(-0.04 * S, L.pylonH * 0.62, 0);
        coil.rotation.z = 0.22;
        pylonGrp.add(coil);

        const tip = makeMesh(`sg_pylon_emitter_tip_${i + 1}`, pylonTipGeo, matGlow, false);
        tip.position.set(-0.07 * S, L.pylonH + 0.04 * S, 0);
        pylonGrp.add(tip);
    }
    pylonBodyGeo.dispose();
    pylonShoeGeo.dispose();
    pylonCoilGeo.dispose();
    pylonTipGeo.dispose();

    // 9. Optional Translucent Energy Shield Dome Field (Structure Knob 1)
    if (hasDomeField) {
        const domeGeo = new THREE.SphereGeometry(L.rDome, lodSeg(28, 20), lodSeg(14, 10), 0, Math.PI * 2, 0, Math.PI * 0.50);
        const domeMesh = markNamedPart(makeMesh('sg_energy_dome_shell', domeGeo, matGlass, false));
        domeMesh.position.set(0, L.domeBaseY, 0);
        animGroup.add(domeMesh);

        const emitterTrenchGeo = new THREE.TorusGeometry(L.rDome - 0.008 * S, 0.020 * S, 8, lodSeg(32, 20));
        emitterTrenchGeo.rotateX(Math.PI * 0.5);
        const emitterTrench = makeMesh('sg_dome_emitter_ring', emitterTrenchGeo, matGlow, false);
        emitterTrench.position.set(0, L.domeBaseY + 0.03 * S, 0);
        animGroup.add(emitterTrench);
        emitterTrenchGeo.dispose();

        const apexCapGeo = makeLatheProfile([
            [0, 0],
            [0.14 * S, 0],
            [0.11 * S, 0.045 * S],
            [0.05 * S, 0.075 * S],
            [0, 0.082 * S]
        ], 12);
        const apexCap = makeMesh('sg_dome_apex_cap', apexCapGeo, matTrim);
        apexCap.position.set(0, L.domeBaseY + L.rDome - 0.02 * S, 0);
        animGroup.add(apexCap);

        const apexBeacon = makeMesh('sg_dome_apex_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
        apexBeacon.position.set(0, L.domeBaseY + L.rDome + 0.062 * S, 0);
        animGroup.add(apexBeacon);
    }

    // 10. Optional Asymmetric Side Capacitor & Telemetry Relay Mast (Structure Knob 2, Outside Dome & Rotor Sweep)
    if (hasRadarRelay) {
        const relayBase = markNamedPart(makeMesh('sg_relay_capacitor_bank', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.52 * S, 0.34 * S, 0.032 * S, 2, 2.45)), matHull));
        relayBase.position.set(L.relayX, 0.26 * S, L.relayZ);
        relayBase.rotation.y = -0.32;
        animGroup.add(relayBase);

        const relayFoot = makeMesh('sg_relay_foot_pad', makeRoundedBox(0.42 * S, 0.08 * S, 0.40 * S, 0.018 * S, 1, 2.4), matRubber);
        relayFoot.position.set(L.relayX, 0.04 * S, L.relayZ);
        relayFoot.rotation.y = -0.32;
        animGroup.add(relayFoot);

        const mastStrut = makeStrutBetween(
            'sg_relay_mast',
            [L.relayX, 0.48 * S, L.relayZ],
            [L.relayX + 0.04 * S, 1.24 * S, L.relayZ - 0.04 * S],
            [0.042 * S, 0.028 * S],
            matTrim,
            { embed: 0.03 * S, radialSeg: 10, parent: animGroup }
        );
        markNamedPart(mastStrut);

        const dishGeo = makeLatheProfile([
            [0, 0],
            [0.19 * S, 0.065 * S],
            [0.19 * S, 0.090 * S],
            [0.03 * S, 0.028 * S],
            [0, 0.028 * S]
        ], 14);
        const dishMesh = markNamedPart(makeMesh('sg_telemetry_dish', dishGeo, matRotor));
        dishMesh.position.set(L.relayX + 0.04 * S, 1.20 * S, L.relayZ - 0.04 * S);
        dishMesh.rotation.set(0.68, 0.45, -0.35);
        animGroup.add(dishMesh);

        const dishBeacon = makeMesh('sg_relay_status_beacon', new THREE.SphereGeometry(0.038 * S, 8, 8), matGlow, false);
        dishBeacon.position.set(L.relayX + 0.04 * S, 1.32 * S, L.relayZ - 0.04 * S);
        animGroup.add(dishBeacon);

        const cablePts = [
            [L.relayX - 0.14 * S, 0.18 * S, L.relayZ + 0.06 * S],
            [L.rPlinthBot * 0.96, 0.12 * S, L.relayZ * 0.72],
            [L.rPlinthTop * 0.84, 0.18 * S, L.relayZ * 0.45]
        ];
        const cableGeo = makeTaperedTube(cablePts, [0.042 * S, 0.038 * S, 0.042 * S], 12, 8);
        animGroup.add(makeMesh('sg_relay_power_conduit', cableGeo, matRubber));
    }

    // 11. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinthMesh, housingMesh], { name: 'col_sg_base_hull', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addCollider({
        name: 'col_sg_upper_field',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.domeBaseY + L.rDome * 0.48, 0],
        radius: hasDomeField ? L.rDome * 0.96 : L.rPylonBase * 0.85,
        layer: 'mechanism'
    });
    if (hasRadarRelay) {
        addCollider({
            name: 'col_sg_relay_mast',
            type: 'box',
            parentNode: animGroup,
            center: [L.relayX, 0.68 * S, L.relayZ],
            halfExtents: [0.24 * S, 0.68 * S, 0.24 * S],
            layer: 'mechanism'
        });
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