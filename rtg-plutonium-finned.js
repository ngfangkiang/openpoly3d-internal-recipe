// Asset: rtg_plutonium_finned | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Sculpted Pu-238 finned aerospace RTG with rotary thermal impeller, telemetry console & optional roll-cage.

export const meta = {
    id: 'rtg_plutonium_finned',
    name: 'Finned Plutonium RTG',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['rtg', 'plutonium', 'reactor', 'space', 'generator', 'aerospace', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_ceramic', options: ['nasa_ceramic', 'deep_space_gold', 'hazard_industrial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        finCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 10, step: 2 },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'NASA Ceramic MMRTG', values: { colorway: 'nasa_ceramic', accentColor: '', finCount: 8, hasRollCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 6-Fin Probe Unit', values: { colorway: 'hazard_industrial', accentColor: '', finCount: 6, hasRollCage: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 10-Fin Deep-Space Core', values: { colorway: 'deep_space_gold', accentColor: '', finCount: 10, hasRollCage: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Active Thermal Glow', values: { colorway: 'nasa_ceramic', accentColor: '#FF6B2B', finCount: 8, hasRollCage: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Gold-Foil Radiator', values: { colorway: 'deep_space_gold', accentColor: '#00E5FF', finCount: 10, hasRollCage: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lunar_rover_mk4', 'orbital_solar_array', 'deep_space_dish_antenna', 'cryo_fuel_tank_skid'],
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

    const colorway = pick(options.colorway, ['nasa_ceramic', 'deep_space_gold', 'hazard_industrial'], 'nasa_ceramic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const finCount = clampInt(options.finCount, 6, 10, 8);
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, finCount, hasRollCage, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nasa_ceramic: { fin: '#E6EBF0', core: '#3A414A', foil: '#D4A24C', rubber: '#22262E', glow: '#FF6B2B' },
        deep_space_gold: { fin: '#C8D0D8', core: '#2E343E', foil: '#E2B448', rubber: '#1E222A', glow: '#00E5FF' },
        hazard_industrial: { fin: '#D99B26', core: '#363C44', foil: '#B8C4D0', rubber: '#23262C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_ceramic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        finCount,
        hasRollCage,
        baseH: 0.16 * S,
        rBase: 0.42 * S,
        manifoldY0: 0.16 * S,
        manifoldH: 0.34 * S,
        rManifold: 0.30 * S,
        portY: 0.33 * S,
        portX: 0.44 * S,
        coreY0: 0.48 * S,
        coreH: 0.82 * S,
        coreMidY: 0.89 * S,
        rCore: 0.205 * S,
        finY0: 0.54 * S,
        finH: 0.72 * S,
        rFinOuter: 0.50 * S,
        crownY: 1.30 * S,
        rotorY: 1.41 * S,
        rRotor: 0.132 * S,
        rShroud: 0.178 * S,
        rCage: 0.545 * S
    });

    const matCeramicFin = makeMat('mat_rtg_fin', 'primary_surface', {
        color: pal.fin, roughness: 0.56, metalness: 0.14, hdrMetalness: 0.32,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matDarkAlloy = makeMat('mat_rtg_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFoilAccent = makeMat('mat_rtg_foil', 'metal_hardware', {
        color: pal.foil, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotorAlloy = makeMat('mat_rtg_rotor', 'metal_hardware', {
        color: pal.foil, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_rtg_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_rtg_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matCoreGlow = makeMat('mat_rtg_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_ceramic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rtg_fin) matByName.mat_rtg_fin.color.set(p.fin);
        if (matByName.mat_rtg_core) matByName.mat_rtg_core.color.set(p.core);
        if (matByName.mat_rtg_foil) matByName.mat_rtg_foil.color.set(p.foil);
        if (matByName.mat_rtg_rotor) matByName.mat_rtg_rotor.color.set(p.foil);
        if (matByName.mat_rtg_rubber) matByName.mat_rtg_rubber.color.set(p.rubber);
        if (matByName.mat_rtg_glow) {
            matByName.mat_rtg_glow.color.set(g);
            setDayEmissive(matByName.mat_rtg_glow, g, 0.38);
            setNightEmissive(matByName.mat_rtg_glow, g, 1.65);
        }
    });

    // 1. Stepped Aerospace Plinth & 4 Shock-Isolated Feet
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.02 * S], [L.rBase, 0.02 * S], [L.rBase, 0.08 * S],
        [L.rBase * 0.88, 0.11 * S], [L.rBase * 0.84, L.baseH], [0, L.baseH]
    ], 16));
    const plinthMesh = markNamedPart(makeMesh('rtg_base_plinth', plinthGeo, matDarkAlloy));
    animGroup.add(plinthMesh);

    const footPadGeo = makeRoundedBox(0.16 * S, 0.042 * S, 0.18 * S, 0.012 * S, 2, 2.4);
    const footArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.16 * S, 0.014 * S, 2, 2.5));
    const boltGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.026 * S], [0.016 * S, 0.034 * S], [0, 0.034 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rFoot = L.rBase * 0.96;

        const pad = makeMesh(`rtg_foot_pad_${i + 1}`, footPadGeo, matRubber);
        pad.position.set(sa * rFoot, 0.021 * S, ca * rFoot);
        pad.rotation.y = ang;
        animGroup.add(pad);

        const arm = makeMesh(`rtg_foot_bracket_${i + 1}`, footArmGeo, matDarkAlloy);
        arm.position.set(sa * (rFoot - 0.03 * S), 0.078 * S, ca * (rFoot - 0.03 * S));
        arm.rotation.y = ang;
        animGroup.add(arm);

        const bolt = makeMesh(`rtg_anchor_bolt_${i + 1}`, boltGeo, matFoilAccent);
        bolt.position.set(sa * (rFoot + 0.02 * S), 0.040 * S, ca * (rFoot + 0.02 * S));
        animGroup.add(bolt);
    }
    footPadGeo.dispose();
    footArmGeo.dispose();
    boltGeo.dispose();

    // 2. Lower Manifold Drum & Thermal Isolation Collars (Below Fin Stack)
    const manifoldGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.manifoldY0 - 0.015 * S],
        [L.rManifold, L.manifoldY0 - 0.015 * S],
        [L.rManifold, L.manifoldY0 + 0.05 * S],
        [L.rManifold * 0.92, L.manifoldY0 + 0.07 * S],
        [L.rManifold * 0.92, L.manifoldY0 + L.manifoldH - 0.06 * S],
        [L.rManifold * 1.02, L.manifoldY0 + L.manifoldH - 0.04 * S],
        [L.rManifold * 1.02, L.manifoldY0 + L.manifoldH],
        [0, L.manifoldY0 + L.manifoldH]
    ], 18));
    const manifoldMesh = markNamedPart(makeMesh('rtg_lower_manifold', manifoldGeo, matDarkAlloy));
    animGroup.add(manifoldMesh);

    const collarRingGeo = makeLatheProfile([
        [0, 0], [L.rManifold * 0.98, 0], [L.rManifold * 0.98, 0.032 * S], [0, 0.032 * S]
    ], 18);
    const foilCollar = markNamedPart(makeMesh('rtg_kapton_collar', collarRingGeo, matFoilAccent));
    foilCollar.position.set(0, L.manifoldY0 + L.manifoldH - 0.01 * S, 0);
    animGroup.add(foilCollar);
    collarRingGeo.dispose();

    // 3. Front Telemetry & Thermal Control Console (+Z) with Recessed Display & Circular Dial
    const consoleHost = markNamedPart(makeMesh(
        'rtg_telemetry_console',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.28 * S, 0.24 * S, 0.14 * S, 0.024 * S, 0.022 * S, 0.010 * S, { upAxis: '+z' })),
        matDarkAlloy
    ));
    consoleHost.position.set(0, L.manifoldY0 + 0.175 * S, L.rManifold + 0.035 * S);
    animGroup.add(consoleHost);

    const matScreenDecal = makeCanvasDecal('mat_rtg_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F2C94C';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.20, h * 0.24);
        ctx2d.lineTo(w * 0.30, h * 0.44);
        ctx2d.lineTo(w * 0.10, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#121820';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.20, h * 0.36, 12, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#DCE8F5';
        ctx2d.font = 'bold 52px monospace';
        ctx2d.fillText('Pu-238', w * 0.36, h * 0.38, w * 0.56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('110W NOM', w * 0.12, h * 0.66, w * 0.76);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(w * 0.12, h * 0.76, w * 0.58, 22);
        ctx2d.fillStyle = '#2B3542';
        ctx2d.fillRect(w * 0.72, h * 0.76, w * 0.16, 22);
    }, {
        width: 512, height: 384, transparent: false, roughness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10
    });
    mountSurfaceDecal('rtg_telemetry_screen', consoleHost, matScreenDecal, [0.215 * S, 0.175 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const screenGlass = makeMesh('rtg_console_glass', makeRoundedBox(0.228 * S, 0.188 * S, 0.008 * S, 0.003 * S, 1, 2.5), matGlass, false);
    screenGlass.position.set(0, L.manifoldY0 + 0.175 * S, L.rManifold + 0.098 * S);
    animGroup.add(screenGlass);

    // Circular Pressure/Temp Dial Gauge mounted asymmetrically on +X/+Z flank of manifold
    const dialBezelGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.056 * S, 0.044 * S], [0, 0.044 * S]
    ], 16);
    const dialBezel = markNamedPart(makeMesh('rtg_thermal_dial_bezel', dialBezelGeo, matFoilAccent));
    dialBezel.position.set(0.21 * S, L.manifoldY0 + 0.19 * S, 0.22 * S);
    dialBezel.rotation.set(Math.PI * 0.5, 0, -Math.PI * 0.25);
    animGroup.add(dialBezel);
    dialBezelGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_rtg_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 16;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('780K', w * 0.5, h * 0.80, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05
    });
    mountSurfaceDecal('rtg_thermal_dial_face', dialBezel, matDialDecal, [0.10 * S, 0.10 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: dialBezel
    });

    // 4. Rear Power Bus Module (-Z) & Hazard Plate for Back-3/4 Polish
    const rearBus = markNamedPart(makeMesh(
        'rtg_rear_power_bus',
        bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.22 * S, 0.13 * S, 0.018 * S, 2, 2.5)),
        matCeramicFin
    ));
    rearBus.position.set(0, L.manifoldY0 + 0.175 * S, -(L.rManifold + 0.03 * S));
    animGroup.add(rearBus);

    const matRearHazard = makeCanvasDecal('mat_rtg_rear_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#EAB308';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#181C24';
        for (let x = -h; x < w + h; x += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 28, 0);
            ctx2d.lineTo(x - 18, h);
            ctx2d.lineTo(x - 46, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(34, h * 0.24, w - 68, h * 0.52);
        ctx2d.fillStyle = '#FACC15';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HOT SURFACE', w * 0.5, h * 0.58, w - 90);
    }, { width: 512, height: 256, transparent: false, roughness: 0.52 });
    mountSurfaceDecal('rtg_rear_hazard_plate', rearBus, matRearHazard, [0.20 * S, 0.10 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Side Flanged Umbilical Ports (port_a / port_b) & Asymmetric Braided Conduits
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.028 * S],
        [0.068 * S, 0.028 * S], [0.068 * S, 0.135 * S],
        [0.088 * S, 0.135 * S], [0.088 * S, 0.165 * S], [0, 0.165 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`rtg_umbilical_port_${sgn > 0 ? 'b' : 'a'}`, flangeGeo, matDarkAlloy));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rManifold - 0.025 * S), L.portY, 0);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    const conduitLGeo = makeTaperedTube([
        [-0.14 * S, L.manifoldY0 + 0.14 * S, L.rManifold + 0.03 * S],
        [-0.29 * S, L.manifoldY0 + 0.16 * S, 0.22 * S],
        [-0.34 * S, L.portY - 0.02 * S, 0.08 * S],
        [-0.32 * S, L.portY, 0]
    ], [0.022 * S, 0.022 * S, 0.022 * S, 0.022 * S], 14, 8);
    animGroup.add(markNamedPart(makeMesh('rtg_conduit_front_l', conduitLGeo, matRubber)));

    const conduitRGeo = makeTaperedTube([
        [0.12 * S, L.manifoldY0 + 0.18 * S, -(L.rManifold + 0.03 * S)],
        [0.31 * S, L.manifoldY0 + 0.22 * S, -0.20 * S],
        [0.35 * S, L.portY + 0.02 * S, -0.06 * S],
        [0.32 * S, L.portY, 0]
    ], [0.020 * S, 0.020 * S, 0.020 * S, 0.020 * S], 14, 8);
    animGroup.add(markNamedPart(makeMesh('rtg_conduit_rear_r', conduitRGeo, matFoilAccent)));

    // Asymmetric side telemetry antenna mast on -X/-Z corner of base plinth (outside rotor sweep)
    const mastBase = makeMesh('rtg_antenna_base', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.06 * S], [0, 0.06 * S]], 10), matDarkAlloy);
    mastBase.position.set(-0.34 * S, L.baseH - 0.01 * S, -0.24 * S);
    animGroup.add(mastBase);
    makeStrutBetween('rtg_telemetry_mast', [-0.34 * S, L.baseH + 0.04 * S, -0.24 * S], [-0.39 * S, L.manifoldY0 + 0.34 * S, -0.29 * S], [0.014 * S, 0.010 * S], matFoilAccent, { parent: animGroup });
    const mastTip = makeMesh('rtg_antenna_beacon', new THREE.SphereGeometry(0.026 * S, 10, 8), matCoreGlow, false);
    mastTip.position.set(-0.39 * S, L.manifoldY0 + 0.35 * S, -0.29 * S);
    animGroup.add(mastTip);

    // 6. Central Plutonium-238 Reactor Core Drum & core_pivot Energy Rings
    const coreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.coreY0],
        [L.rCore * 1.06, L.coreY0],
        [L.rCore * 1.06, L.coreY0 + 0.05 * S],
        [L.rCore, L.coreY0 + 0.07 * S],
        [L.rCore, L.coreY0 + L.coreH - 0.06 * S],
        [L.rCore * 1.08, L.coreY0 + L.coreH - 0.04 * S],
        [L.rCore * 1.08, L.coreY0 + L.coreH],
        [0, L.coreY0 + L.coreH]
    ], 20));
    const coreDrum = markNamedPart(makeMesh('rtg_plutonium_core_drum', coreGeo, matDarkAlloy));
    animGroup.add(coreDrum);

    const bandGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rCore * 1.07, -0.022 * S], [L.rCore * 1.07, 0.022 * S], [0, 0.022 * S]
    ], 18);
    for (let b = 0; b < 3; b++) {
        const bandY = L.finY0 + 0.12 * S + b * 0.24 * S;
        const band = makeMesh(`rtg_core_clamp_band_${b + 1}`, bandGeo, matFoilAccent);
        band.position.set(0, bandY, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreMidY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const glowRingGeo = new THREE.TorusGeometry(L.rCore * 1.035, 0.014 * S, 8, 20);
    glowRingGeo.rotateX(Math.PI * 0.5);
    for (const dy of [-0.24 * S, 0, 0.24 * S]) {
        const idx = dy < 0 ? 1 : (dy > 0 ? 3 : 2);
        const gRing = makeMesh(`rtg_pu238_glow_ring_${idx}`, glowRingGeo, matCoreGlow, false);
        gRing.position.set(0, dy, 0);
        corePivot.add(gRing);
    }
    glowRingGeo.dispose();

    // 7. Radial Tapered Aerospace Radiator Fins (Driven by finCount Knob)
    const finSpan = L.rFinOuter - (L.rCore - 0.03 * S);
    const finPts = [
        [0, 0],
        [finSpan, 0.06 * S],
        [finSpan * 0.94, L.finH - 0.05 * S],
        [0, L.finH]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.026 * S, 0.008 * S, { axis: 'z', bevelSegments: 2 }));
    const gussetGeo = makeRoundedBox(0.095 * S, 0.052 * S, 0.068 * S, 0.010 * S, 1, 2.5);
    const finTipCapGeo = makeRoundedBox(0.022 * S, L.finH * 0.84, 0.036 * S, 0.006 * S, 1, 2.5);

    for (let f = 0; f < L.finCount; f++) {
        const ang = (f / L.finCount) * Math.PI * 2 + Math.PI / L.finCount;
        const finGroup = new THREE.Group();
        finGroup.position.set(0, L.finY0, 0);
        finGroup.rotation.y = ang;

        const finMesh = makeMesh(`rtg_radiator_fin_${f + 1}`, finGeo, matCeramicFin);
        finMesh.position.set(L.rCore - 0.03 * S, 0, 0);
        finGroup.add(finMesh);

        const tipCap = makeMesh(`rtg_fin_tip_rib_${f + 1}`, finTipCapGeo, matDarkAlloy);
        tipCap.position.set(L.rFinOuter - 0.012 * S, L.finH * 0.50, 0);
        tipCap.rotation.z = 0.04;
        finGroup.add(tipCap);

        const gusBot = makeMesh(`rtg_fin_gusset_bot_${f + 1}`, gussetGeo, matDarkAlloy);
        gusBot.position.set(L.rCore + 0.025 * S, 0.03 * S, 0);
        finGroup.add(gusBot);

        animGroup.add(finGroup);
    }
    finGeo.dispose();
    gussetGeo.dispose();
    finTipCapGeo.dispose();

    // 8. Upper Thermal Vent Shroud & Concentric Rotary Impeller (rotor_pivot)
    const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rShroud - 0.024 * S, 0],
        [L.rShroud + 0.025 * S, 0],
        [L.rShroud + 0.025 * S, 0.14 * S],
        [L.rShroud, 0.175 * S],
        [L.rShroud - 0.024 * S, 0.175 * S],
        [L.rShroud - 0.024 * S, 0]
    ], 20));
    const shroudMesh = markNamedPart(makeMesh('rtg_crown_vent_shroud', shroudGeo, matDarkAlloy));
    shroudMesh.position.set(0, L.crownY - 0.01 * S, 0);
    animGroup.add(shroudMesh);
    shroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorHubGeo = makeLatheProfile([
        [0, -0.08 * S], [0.056 * S, -0.08 * S], [0.056 * S, 0.04 * S],
        [0.038 * S, 0.075 * S], [0, 0.075 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('rtg_rotor_hub', rotorHubGeo, matRotorAlloy)));
    rotorHubGeo.dispose();

    const bladeGeo = makeRoundedBox(L.rRotor - 0.035 * S, 0.014 * S, 0.042 * S, 0.004 * S, 1, 2.5);
    for (let b = 0; b < 4; b++) {
        const bAng = (b * Math.PI) * 0.5;
        const blade = makeMesh(`rtg_impeller_blade_${b + 1}`, bladeGeo, matRotorAlloy);
        blade.position.set(Math.cos(bAng) * (L.rRotor * 0.56), 0.005 * S, Math.sin(bAng) * (L.rRotor * 0.56));
        blade.rotation.set(0.32, -bAng, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const rotorRingGeo = new THREE.TorusGeometry(L.rRotor * 0.94, 0.010 * S, 8, 20);
    rotorRingGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('rtg_rotor_shroud_ring', rotorRingGeo, matRotorAlloy));
    rotorRingGeo.dispose();

    const crownBeacon = makeMesh('rtg_crown_status_beacon', new THREE.SphereGeometry(0.028 * S, 10, 8), matCoreGlow, false);
    crownBeacon.position.set(0, 0.082 * S, 0);
    rotorPivot.add(crownBeacon);

    // 9. Optional Protective Aerospace Roll-Cage & Lifting Bail (hasRollCage structure knob)
    if (L.hasRollCage) {
        const cageRingGeo = new THREE.TorusGeometry(L.rCage, 0.018 * S, 8, 24);
        cageRingGeo.rotateX(Math.PI * 0.5);
        const cageRingBot = markNamedPart(makeMesh('rtg_cage_ring_bot', cageRingGeo, matDarkAlloy));
        cageRingBot.position.set(0, L.finY0 + 0.06 * S, 0);
        const cageRingTop = markNamedPart(makeMesh('rtg_cage_ring_top', cageRingGeo, matDarkAlloy));
        cageRingTop.position.set(0, L.finY0 + L.finH - 0.04 * S, 0);
        animGroup.add(cageRingBot, cageRingTop);
        cageRingGeo.dispose();

        for (let c = 0; c < 4; c++) {
            const ang = (c * Math.PI * 0.5) + Math.PI * 0.25;
            const sx = Math.sin(ang), cz = Math.cos(ang);
            const pBase = [sx * (L.rBase * 0.90), L.baseH - 0.01 * S, cz * (L.rBase * 0.90)];
            const pBot = [sx * L.rCage, L.finY0 + 0.06 * S, cz * L.rCage];
            const pTop = [sx * L.rCage, L.finY0 + L.finH - 0.04 * S, cz * L.rCage];
            const pCrown = [sx * (L.rShroud + 0.015 * S), L.crownY + 0.06 * S, cz * (L.rShroud + 0.015 * S)];

            makeStrutBetween(`rtg_cage_leg_${c + 1}`, pBase, pBot, 0.018 * S, matDarkAlloy, { parent: animGroup });
            makeStrutBetween(`rtg_cage_post_${c + 1}`, pBot, pTop, 0.018 * S, matDarkAlloy, { parent: animGroup });
            makeStrutBetween(`rtg_cage_shoulder_${c + 1}`, pTop, pCrown, 0.016 * S, matFoilAccent, { parent: animGroup });
        }
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [0, L.rotorY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });

    addAutoCollider([plinthMesh, manifoldMesh], { name: 'col_rtg_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(animGroup, { name: 'col_rtg_radiator', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });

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