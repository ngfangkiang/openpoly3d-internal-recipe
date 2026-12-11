// Asset: scifi_shield_generator | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'scifi_shield_generator',
    name: 'Sci-Fi Shield Generator',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['shield', 'generator', 'scifi', 'space', 'reactor', 'machinery', 'energy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aegis_cobalt', options: ['aegis_cobalt', 'orbital_white', 'vanguard_gunmetal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pylonCount: { type: 'number', group: 'proportion', default: 3, min: 3, max: 4, step: 1 },
        hasGyroRings: { type: 'boolean', group: 'structure', default: true },
        hasFieldProjector: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aegis Tri-Pylon', values: { colorway: 'aegis_cobalt', accentColor: '', pylonCount: 3, hasGyroRings: true, hasFieldProjector: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Core', values: { colorway: 'orbital_white', accentColor: '', pylonCount: 3, hasGyroRings: false, hasFieldProjector: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Quad-Pylon Array', values: { colorway: 'vanguard_gunmetal', accentColor: '', pylonCount: 4, hasGyroRings: true, hasFieldProjector: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Overdrive Core', values: { colorway: 'aegis_cobalt', accentColor: '#00E5FF', pylonCount: 4, hasGyroRings: true, hasFieldProjector: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Orbital Beacon Emitter', values: { colorway: 'orbital_white', accentColor: '#FF9E2C', pylonCount: 4, hasGyroRings: false, hasFieldProjector: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_comms_relay', 'plasma_coolant_manifold', 'scifi_defense_turret', 'modular_bulkhead_airlock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aegis_cobalt', 'orbital_white', 'vanguard_gunmetal'], 'aegis_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pylonCount = clampInt(options.pylonCount, 3, 4, 3);
    const hasGyroRings = options.hasGyroRings !== undefined ? Boolean(options.hasGyroRings) : true;
    const hasFieldProjector = options.hasFieldProjector !== undefined ? Boolean(options.hasFieldProjector) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pylonCount, hasGyroRings, hasFieldProjector, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        aegis_cobalt: { armor: '#355A8A', trim: '#2E3540', metal: '#B8C4D0', base: '#22262E', glow: '#00E5FF' },
        orbital_white: { armor: '#DCE4EC', trim: '#46505E', metal: '#D4A24C', base: '#252A33', glow: '#38BDF8' },
        vanguard_gunmetal: { armor: '#434C59', trim: '#282E38', metal: '#C8B078', base: '#1E222A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.aegis_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBase: 0.94 * S,
        baseH: 0.22 * S,
        pedestalTopY: 0.56 * S,
        rotorY: 0.62 * S,
        rRotor: 0.36 * S,
        coreY: 1.22 * S,
        rCore: 0.19 * S,
        rGlass: 0.28 * S,
        rInnerRing: 0.37 * S,
        rOuterRing: 0.48 * S,
        rPylon: 0.72 * S,
        pylonH: 1.48 * S,
        crownY: 1.88 * S,
        portY: 0.38 * S,
        portX: 0.66 * S,
        rDial: 0.115 * S
    });

    const matBase = makeMat('mat_gen_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matArmor = makeMat('mat_gen_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.42, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_gen_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.46, hdrMetalness: 0.80
    });
    const matMetal = makeMat('mat_gen_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRingY = makeMat('mat_gen_ring_y', 'metal_hardware', {
        color: pal.metal, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRingZ = makeMat('mat_gen_ring_z', 'metal_hardware', {
        color: pal.armor, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_gen_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_gen_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aegis_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gen_base) matByName.mat_gen_base.color.set(p.base);
        if (matByName.mat_gen_armor) matByName.mat_gen_armor.color.set(p.armor);
        if (matByName.mat_gen_trim) matByName.mat_gen_trim.color.set(p.trim);
        if (matByName.mat_gen_metal) matByName.mat_gen_metal.color.set(p.metal);
        if (matByName.mat_gen_ring_y) matByName.mat_gen_ring_y.color.set(p.metal);
        if (matByName.mat_gen_ring_z) matByName.mat_gen_ring_z.color.set(p.armor);
        if (matByName.mat_gen_core) {
            matByName.mat_gen_core.color.set(g);
            setDayEmissive(matByName.mat_gen_core, g, 0.35);
            setNightEmissive(matByName.mat_gen_core, g, 1.65);
        }
    });

    // 1. Heavy Octagonal Anchor Plinth & Deck Feet
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, 0.08 * S],
        [L.rBase * 0.94, 0.14 * S],
        [L.rBase * 0.86, 0.14 * S],
        [L.rBase * 0.82, L.baseH],
        [0, L.baseH]
    ], 8));
    const plinth = markNamedPart(makeMesh('gen_octagonal_plinth', plinthGeo, matBase));
    animGroup.add(plinth);
    plinthGeo.dispose();

    const clampFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.14 * S, 0.24 * S, 0.022 * S, 2, 2.5));
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.03 * S], [0, 0.03 * S]], 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const foot = makeMesh(`gen_anchor_foot_${i + 1}`, clampFootGeo, matTrim);
        foot.position.set(Math.sin(ang) * (L.rBase * 0.88), 0.07 * S, Math.cos(ang) * (L.rBase * 0.88));
        foot.rotation.y = ang;
        animGroup.add(foot);

        const bolt = makeMesh(`gen_anchor_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.position.set(Math.sin(ang) * (L.rBase * 0.88), 0.135 * S, Math.cos(ang) * (L.rBase * 0.88));
        animGroup.add(bolt);
    }
    clampFootGeo.dispose();
    boltGeo.dispose();

    // 2. Central Induction Pedestal & Containment Collar
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.02 * S],
        [0.58 * S, L.baseH - 0.02 * S],
        [0.56 * S, 0.36 * S],
        [0.48 * S, 0.42 * S],
        [0.46 * S, 0.50 * S],
        [0.40 * S, L.pedestalTopY],
        [0, L.pedestalTopY]
    ], lodSeg(16, 12)));
    const pedestal = markNamedPart(makeMesh('gen_induction_pedestal', pedGeo, matArmor));
    animGroup.add(pedestal);
    pedGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, L.pedestalTopY - 0.02 * S],
        [0.34 * S, L.pedestalTopY - 0.02 * S],
        [0.34 * S, L.pedestalTopY + 0.05 * S],
        [0.30 * S, L.pedestalTopY + 0.08 * S],
        [0, L.pedestalTopY + 0.08 * S]
    ], lodSeg(16, 12));
    const lowerCollar = makeMesh('gen_containment_collar', collarGeo, matTrim);
    animGroup.add(lowerCollar);
    collarGeo.dispose();

    // 3. Front Recessed Telemetry Console (+Z)
    const consoleGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, 0.34 * S, 0.24 * S, 0.045 * S, 0.03 * S, 0.014 * S, { upAxis: '+z' }));
    const consoleMesh = markNamedPart(makeMesh('gen_front_console', consoleGeo, matTrim));
    consoleMesh.position.set(0, L.baseH + 0.18 * S, 0.52 * S);
    animGroup.add(consoleMesh);
    consoleGeo.dispose();

    const matScreen = makeCanvasDecal('mat_gen_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1220';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('SHIELD 98%', 26, 56, w - 52);
        ctx2d.fillStyle = '#1E293B';
        ctx2d.fillRect(26, 76, w - 52, 26);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(26, 76, (w - 52) * 0.88, 26);
        ctx2d.strokeStyle = '#94A3B8';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(26, 160);
        ctx2d.lineTo(80, 134);
        ctx2d.lineTo(132, 168);
        ctx2d.lineTo(186, 124);
        ctx2d.lineTo(230, 152);
        ctx2d.stroke();
        ctx2d.fillStyle = '#CBD5E1';
        ctx2d.font = '20px monospace';
        ctx2d.fillText('SYNC NOMINAL', 26, 214, w - 52);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('gen_telemetry_screen', consoleMesh, matScreen, [0.35 * S, 0.23 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.025 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    // 4. Back Radiator Louver Assembly (-Z Detail for back_34)
    const radiatorHousing = markNamedPart(makeMesh('gen_rear_radiator_box', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.22 * S, 0.025 * S, 2, 2.5)), matTrim));
    radiatorHousing.position.set(0, L.baseH + 0.18 * S, -0.52 * S);
    animGroup.add(radiatorHousing);

    const louverGeo = makeRoundedBox(0.38 * S, 0.028 * S, 0.06 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const louver = makeMesh(`gen_rear_louver_${f + 1}`, louverGeo, matMetal);
        louver.position.set(0, L.baseH + 0.08 * S + f * 0.068 * S, -0.63 * S);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    // 5. Asymmetric Side Capacitor Pod & Circular Pressure Gauge (Outside Rotor Sweep)
    const podBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.15 * S, 0.04 * S],
        [0.13 * S, 0.05 * S],
        [0.13 * S, 0.36 * S],
        [0.145 * S, 0.38 * S],
        [0.145 * S, 0.42 * S],
        [0, 0.42 * S]
    ], lodSeg(14, 10)));
    const capPod = markNamedPart(makeMesh('gen_aux_capacitor_pod', podBodyGeo, matArmor));
    capPod.position.set(-0.62 * S, L.baseH - 0.01 * S, -0.44 * S);
    animGroup.add(capPod);
    podBodyGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [-0.62 * S, L.baseH + 0.34 * S, -0.44 * S],
        [-0.56 * S, L.baseH + 0.42 * S, -0.34 * S],
        [-0.42 * S, L.baseH + 0.30 * S, -0.24 * S]
    ], 0.028 * S, 10, 8);
    animGroup.add(makeMesh('gen_aux_conduit', conduitGeo, matMetal));
    conduitGeo.dispose();

    const dialGeo = makeLatheProfile([
        [0, 0],
        [L.rDial, 0],
        [L.rDial, 0.045 * S],
        [L.rDial * 0.88, 0.055 * S],
        [0, 0.055 * S]
    ], lodSeg(16, 12));
    dialGeo.rotateX(Math.PI * 0.5);
    const dialHost = makeMesh('gen_pressure_dial_body', dialGeo, matMetal);
    dialHost.position.set(-0.62 * S, L.baseH + 0.24 * S, -0.31 * S);
    animGroup.add(dialHost);
    dialGeo.dispose();

    const matDial = makeCanvasDecal('mat_gen_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141821';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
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
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const dialDiam = L.rDial * 2 * 0.84;
    mountSurfaceDecal('gen_pressure_dial_face', dialHost, matDial, [dialDiam, dialDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    // 6. Dual Flanged Pipe Ports (±X)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.045 * S],
        [0.11 * S, 0.045 * S],
        [0.11 * S, 0.16 * S],
        [0.155 * S, 0.16 * S],
        [0.155 * S, 0.20 * S],
        [0, 0.20 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`gen_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.portX - 0.20 * S), L.portY, 0);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // 7. Continuous Induction Rotor (rotor_pivot — Y-axis spin, radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rRotor, L.rRotor * 0.82, 0.45), 0.08 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('gen_induction_rotor', rotorCogGeo, matRingY)));
    rotorCogGeo.dispose();

    const coilGeo = makeRoundedBox(0.06 * S, 0.065 * S, 0.09 * S, 0.012 * S, 1, 2.5);
    for (let c = 0; c < 6; c++) {
        const ang = (c / 6) * Math.PI * 2;
        const coil = makeMesh(`gen_rotor_coil_${c + 1}`, coilGeo, matTrim);
        coil.position.set(Math.sin(ang) * (L.rRotor * 0.66), 0.055 * S, Math.cos(ang) * (L.rRotor * 0.66));
        coil.rotation.y = ang;
        rotorPivot.add(coil);
    }
    coilGeo.dispose();

    // 8. Containment Glass Cylinder & Levitating Plasma Core (core_pivot)
    const glassGeo = new THREE.CylinderGeometry(L.rGlass, L.rGlass, 0.96 * S, lodSeg(20, 14), 1, true);
    const glassMesh = markNamedPart(makeMesh('gen_containment_glass', glassGeo, matGlass, false));
    glassMesh.position.set(0, L.coreY - 0.08 * S, 0);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-0.04 * S, 0.04 * S] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.75 }
    }));
    const rawCrystal = new THREE.OctahedronGeometry(L.rCore, 1);
    rawCrystal.scale(0.86, 1.32, 0.86);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrystal));
    const crystalMesh = markNamedPart(makeMesh('gen_plasma_crystal', crystalGeo, matGlow, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const coreBandGeo = new THREE.TorusGeometry(L.rCore * 1.04, 0.022 * S, 8, lodSeg(18, 12));
    coreBandGeo.rotateX(Math.PI * 0.5);
    const coreBand = makeMesh('gen_core_equator_band', coreBandGeo, matRingY);
    coreBand.userData.allowFloat = true;
    corePivot.add(coreBand);
    coreBandGeo.dispose();

    // 9. Concentric Counter-Rotating Gyro Rings (hasGyroRings structure knob)
    if (hasGyroRings) {
        const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const outerTorusGeo = new THREE.TorusGeometry(L.rOuterRing, 0.028 * S, 10, lodSeg(28, 18));
        outerTorusGeo.rotateX(Math.PI * 0.5);
        const outerRingMesh = markNamedPart(makeMesh('gen_gyro_ring_outer', outerTorusGeo, matRingY));
        outerRingMesh.userData.allowFloat = true;
        ringOuterPivot.add(outerRingMesh);
        outerTorusGeo.dispose();

        const nodeGeo = makeRoundedBox(0.075 * S, 0.068 * S, 0.095 * S, 0.014 * S, 1, 2.5);
        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2;
            const node = makeMesh(`gen_outer_ring_node_${k + 1}`, nodeGeo, matTrim);
            node.position.set(Math.sin(ang) * L.rOuterRing, 0, Math.cos(ang) * L.rOuterRing);
            node.rotation.y = ang;
            node.userData.allowFloat = true;
            ringOuterPivot.add(node);
        }
        nodeGeo.dispose();

        const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: -28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const innerTorusGeo = new THREE.TorusGeometry(L.rInnerRing, 0.024 * S, 10, lodSeg(24, 16));
        const innerRingMesh = markNamedPart(makeMesh('gen_gyro_ring_inner', innerTorusGeo, matRingZ));
        innerRingMesh.userData.allowFloat = true;
        ringInnerPivot.add(innerRingMesh);
        innerTorusGeo.dispose();

        const finGeo = makeRoundedBox(0.055 * S, 0.095 * S, 0.055 * S, 0.010 * S, 1, 2.5);
        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2;
            const fin = makeMesh(`gen_inner_ring_fin_${k + 1}`, finGeo, matMetal);
            fin.position.set(Math.cos(ang) * L.rInnerRing, Math.sin(ang) * L.rInnerRing, 0);
            fin.rotation.z = ang;
            fin.userData.allowFloat = true;
            ringInnerPivot.add(fin);
        }
        finGeo.dispose();
    }

    // 10. Radial Stabilizer Pylons (3 or 4 Pylons, framing +Z console & ±X ports cleanly)
    const pylonAngles = pylonCount === 3
        ? [Math.PI / 3, Math.PI, (5 * Math.PI) / 3]
        : [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4];

    const pylonColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.pylonH, 0.24 * S, 0.032 * S, 2, 2.45, 0.78));
    const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.14 * S, 0.28 * S, 0.022 * S, 2, 2.5));
    const emitterStripGeo = makeRoundedBox(0.045 * S, 0.62 * S, 0.035 * S, 0.008 * S, 1, 2.6);
    const pylonTopPoints = [];

    for (let i = 0; i < pylonAngles.length; i++) {
        const ang = pylonAngles[i];
        const sinA = Math.sin(ang);
        const cosA = Math.cos(ang);
        const px = sinA * L.rPylon;
        const pz = cosA * L.rPylon;

        const pylon = markNamedPart(makeMesh(`gen_stabilizer_pylon_${i + 1}`, pylonColGeo, matArmor));
        pylon.position.set(px, L.baseH + L.pylonH * 0.48, pz);
        pylon.rotation.y = ang;
        animGroup.add(pylon);

        const cap = makeMesh(`gen_pylon_cap_${i + 1}`, pylonCapGeo, matTrim);
        cap.position.set(sinA * (L.rPylon - 0.05 * S), L.baseH + L.pylonH * 0.96, cosA * (L.rPylon - 0.05 * S));
        cap.rotation.y = ang;
        animGroup.add(cap);

        const strip = makeMesh(`gen_pylon_emitter_${i + 1}`, emitterStripGeo, matGlow, false);
        strip.position.set(sinA * (L.rPylon - 0.105 * S), L.coreY, cosA * (L.rPylon - 0.105 * S));
        strip.rotation.y = ang;
        animGroup.add(strip);

        const brace = makeStrutBetween(
            `gen_pylon_brace_${i + 1}`,
            [sinA * (L.rBase * 0.84), L.baseH * 0.65, cosA * (L.rBase * 0.84)],
            [px, L.baseH + 0.56 * S, pz],
            [0.036 * S, 0.032 * S],
            matMetal,
            { embed: 0.025 * S, parent: animGroup }
        );
        void brace;

        pylonTopPoints.push([sinA * (L.rPylon - 0.06 * S), L.baseH + L.pylonH * 0.96, cosA * (L.rPylon - 0.06 * S)]);
    }
    pylonColGeo.dispose();
    pylonCapGeo.dispose();
    emitterStripGeo.dispose();

    // 11. Top Field Projector Crown (hasFieldProjector structure knob)
    let emitterTopY = L.coreY + 0.44 * S;
    if (hasFieldProjector) {
        const crownRingGeo = new THREE.TorusGeometry(0.42 * S, 0.048 * S, 10, lodSeg(24, 16));
        crownRingGeo.rotateX(Math.PI * 0.5);
        const crownRing = markNamedPart(makeMesh('gen_projector_crown_ring', crownRingGeo, matTrim));
        crownRing.position.set(0, L.crownY, 0);
        animGroup.add(crownRing);
        crownRingGeo.dispose();

        const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.crownY - 0.16 * S],
            [0.29 * S, L.crownY - 0.16 * S],
            [0.32 * S, L.crownY - 0.06 * S],
            [0.22 * S, L.crownY + 0.10 * S],
            [0.10 * S, L.crownY + 0.26 * S],
            [0.045 * S, L.crownY + 0.40 * S],
            [0, L.crownY + 0.42 * S]
        ], lodSeg(16, 12)));
        const spire = markNamedPart(makeMesh('gen_projector_spire', spireGeo, matMetal));
        animGroup.add(spire);
        spireGeo.dispose();

        const beaconOrb = makeMesh('gen_projector_beacon', new THREE.SphereGeometry(0.068 * S, 12, 10), matGlow, false);
        beaconOrb.position.set(0, L.crownY + 0.44 * S, 0);
        animGroup.add(beaconOrb);

        for (let i = 0; i < pylonTopPoints.length; i++) {
            const ang = pylonAngles[i];
            const pA = pylonTopPoints[i];
            const pB = [Math.sin(ang) * 0.40 * S, L.crownY, Math.cos(ang) * 0.40 * S];
            makeStrutBetween(`gen_crown_strut_${i + 1}`, pA, pB, [0.034 * S, 0.030 * S], matMetal, { embed: 0.03 * S, parent: animGroup });
        }
        emitterTopY = L.crownY + 0.50 * S;
    } else {
        const capGeo = makeLatheProfile([
            [0, L.coreY + 0.36 * S],
            [L.rGlass + 0.03 * S, L.coreY + 0.36 * S],
            [L.rGlass + 0.03 * S, L.coreY + 0.42 * S],
            [0.18 * S, L.coreY + 0.48 * S],
            [0, L.coreY + 0.48 * S]
        ], lodSeg(16, 12));
        const topCap = markNamedPart(makeMesh('gen_chamber_top_cap', capGeo, matTrim));
        animGroup.add(topCap);
        capGeo.dispose();
        emitterTopY = L.coreY + 0.52 * S;
    }

    // 12. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_emitter', animGroup, [0, emitterTopY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinth, pedestal, consoleMesh, radiatorHousing], {
        name: 'col_generator_base', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider(animGroup, {
        name: 'col_generator_envelope', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism'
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