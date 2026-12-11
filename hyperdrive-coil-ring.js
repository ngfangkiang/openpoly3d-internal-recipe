// Asset: hyperdrive_coil_ring | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Counter-rotating electromagnetic hyperdrive coil ring on heavy industrial cradle with radial flux pods, cryo-console & plasma core.

export const meta = {
    id: 'hyperdrive_coil_ring',
    name: 'Hyperdrive Coil Ring',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['hyperdrive', 'coil', 'ring', 'space', 'scifi', 'machinery', 'propulsion', 'reactor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'deep_cobalt', 'industrial_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasContainmentPylons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White Mk-IV', values: { colorway: 'orbital_white', accentColor: '', coilCount: 8, hasContainmentPylons: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 6-Coil Drive', values: { colorway: 'deep_cobalt', accentColor: '', coilCount: 6, hasContainmentPylons: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 12-Coil Array', values: { colorway: 'industrial_amber', accentColor: '', coilCount: 12, hasContainmentPylons: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Overdrive Warp State', values: { colorway: 'deep_cobalt', accentColor: '#00E5FF', coilCount: 8, hasContainmentPylons: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Frame 10-Coil', values: { colorway: 'industrial_amber', accentColor: '#FF3B6B', coilCount: 10, hasContainmentPylons: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_docking_clamp', 'plasma_coolant_manifold', 'quantum_nav_beacon', 'warp_capacitor_bank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'deep_cobalt', 'industrial_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilCount = clampInt(options.coilCount, 6, 12, 8);
    const hasContainmentPylons = options.hasContainmentPylons !== undefined ? Boolean(options.hasContainmentPylons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilCount, hasContainmentPylons, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#DCE4EC', frame: '#3A414A', coil: '#D4A24C', base: '#282D36', glow: '#00E5FF', glass: '#8FD3F4' },
        deep_cobalt: { hull: '#2C4A7A', frame: '#2E3440', coil: '#B8C4D0', base: '#20242C', glow: '#00E5FF', glass: '#7CE8FF' },
        industrial_amber: { hull: '#C98A2E', frame: '#363C45', coil: '#B8C4D0', base: '#252932', glow: '#FF9E2C', glass: '#FFE0A3' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coilCount,
        hasContainmentPylons,
        baseW: 1.92 * S,
        baseH: 0.22 * S,
        baseD: 1.18 * S,
        cradleH: 0.44 * S,
        ringCenterY: 1.28 * S,
        rOuterRing: 0.78 * S,
        rTubeOuter: 0.088 * S,
        rInnerRing: 0.50 * S,
        rTubeInner: 0.056 * S,
        rCore: 0.145 * S,
        rDialFace: 0.105 * S,
        portX: 0.98 * S,
        portY: 0.44 * S
    });

    const matHull = makeMat('mat_hd_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.32,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_hd_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.84,
        microKind: 'carbon_weave'
    });
    const matCoilMetal = makeMat('mat_hd_coil_metal', 'metal_hardware', {
        color: pal.coil, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matRotorFrame = makeMat('mat_hd_rotor_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
        aoAxis: 'radial_z'
    });
    const matBase = makeMat('mat_hd_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_hd_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_hd_flux_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_z',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hd_hull) matByName.mat_hd_hull.color.set(p.hull);
        if (matByName.mat_hd_frame) matByName.mat_hd_frame.color.set(p.frame);
        if (matByName.mat_hd_rotor_frame) matByName.mat_hd_rotor_frame.color.set(p.frame);
        if (matByName.mat_hd_coil_metal) matByName.mat_hd_coil_metal.color.set(p.coil);
        if (matByName.mat_hd_glass) matByName.mat_hd_glass.color.set(p.glass);
        if (matByName.mat_hd_flux_glow) {
            matByName.mat_hd_flux_glow.color.set(g);
            setDayEmissive(matByName.mat_hd_flux_glow, g, 0.35);
            setNightEmissive(matByName.mat_hd_flux_glow, g, 1.65);
        }
    });

    // ---- 1. Heavy Industrial Base Plinth & Stator Cradle ----
    const basePlinth = markNamedPart(makeMesh(
        'hd_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.036 * S, 2, 2.5)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const upperDeck = markNamedPart(makeMesh(
        'hd_cradle_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.16 * S, 0.14 * S, L.baseD - 0.18 * S, 0.028 * S, 2, 2.5)),
        matFrame
    ));
    upperDeck.position.set(0, L.baseH + 0.06 * S, 0);
    animGroup.add(upperDeck);

    const corePedestal = markNamedPart(makeMesh(
        'hd_stator_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, L.cradleH, 0.68 * S, 0.04 * S, 2, 2.45, 0.92)),
        matHull
    ));
    corePedestal.position.set(0, L.baseH + 0.11 * S + L.cradleH * 0.5, 0);
    animGroup.add(corePedestal);

    // Sculpted lower magnetic bearing saddle cradling the outer ring
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.18 * S, 0.44 * S, 0.026 * S, 2, 2.5));
    const saddleMesh = markNamedPart(makeMesh('hd_bearing_saddle', saddleGeo, matFrame));
    saddleMesh.position.set(0, L.baseH + L.cradleH + 0.14 * S, 0);
    animGroup.add(saddleMesh);

    // Twin angled bearing cheek brackets anchoring ring_outer_pivot cleanly into cradle
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.34 * S, 0.38 * S, 0.024 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`hd_bearing_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matHull));
        cheek.position.set(sgn * 0.54 * S, L.baseH + L.cradleH + 0.18 * S, 0);
        cheek.rotation.z = -sgn * 0.34;
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // Four heavy deck anchor bolts
    const boltGeo = makeRoundedBox(0.08 * S, 0.048 * S, 0.08 * S, 0.012 * S, 1, 2.55);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`hd_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matCoilMetal);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.02 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Twin side coolant/power pipe flanges (Socket hosts for port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.045 * S],
        [0.118 * S, 0.045 * S], [0.118 * S, 0.22 * S], [0, 0.22 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const flange = markNamedPart(makeMesh(`hd_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * 0.76 * S, L.portY, 0);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // ---- 2. Asymmetric Hero Detailing (Left Cryo-Telemetry Console + Right Capacitor & Beacon) ----
    // Left (+X) diagnostic console with circular flux pressure gauge (strictly outside ring sweep)
    const consoleBody = markNamedPart(makeMesh(
        'hd_telemetry_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.48 * S, 0.36 * S, 0.028 * S, 2, 2.5)),
        matFrame
    ));
    consoleBody.position.set(0.76 * S, L.baseH + 0.35 * S, 0.28 * S);
    animGroup.add(consoleBody);

    const dialPodGeo = makeLatheProfile([
        [0, -0.05 * S], [L.rDialFace + 0.018 * S, -0.05 * S],
        [L.rDialFace + 0.018 * S, 0.03 * S], [L.rDialFace, 0.045 * S], [0, 0.045 * S]
    ], lodSeg(16, 10));
    dialPodGeo.rotateX(Math.PI * 0.5);
    const dialPod = markNamedPart(makeMesh('hd_flux_dial_pod', dialPodGeo, matCoilMetal));
    dialPod.position.set(0.76 * S, L.baseH + 0.43 * S, 0.46 * S);
    animGroup.add(dialPod);
    dialPodGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_hd_flux_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.8, Math.PI * 2.15); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FLUX', w * 0.5, h * 0.78, w * 0.6);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('hd_flux_dial_face', dialPod, matDialDecal, [L.rDialFace * 1.78, L.rDialFace * 1.78], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Armored cryo-conduit linking left console into pedestal
    const cryoPipeGeo = makeTaperedTube([
        [0.62 * S, L.baseH + 0.42 * S, 0.24 * S],
        [0.54 * S, L.baseH + 0.46 * S, 0.14 * S],
        [0.44 * S, L.baseH + 0.42 * S, 0.02 * S]
    ], 0.032 * S, 10, 8);
    animGroup.add(makeMesh('hd_cryo_hose_l', cryoPipeGeo, matCoilMetal));
    cryoPipeGeo.dispose();

    // Right (-X) high-voltage capacitor bank & status beacon tower
    const capGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.28 * S],
        [0.075 * S, 0.31 * S], [0.075 * S, 0.35 * S], [0, 0.35 * S]
    ], lodSeg(12, 8));
    for (let c = 0; c < 2; c++) {
        const cap = makeMesh(`hd_capacitor_${c + 1}`, capGeo, matHull);
        cap.position.set(-0.74 * S, L.baseH + 0.11 * S, (c === 0 ? 0.24 : -0.22) * S);
        animGroup.add(cap);
    }
    capGeo.dispose();

    const beaconBase = makeMesh(
        'hd_beacon_base',
        makeLatheProfile([[0, 0], [0.08 * S, 0], [0.08 * S, 0.05 * S], [0.058 * S, 0.08 * S], [0, 0.08 * S]], 10),
        matFrame
    );
    beaconBase.position.set(-0.74 * S, L.baseH + 0.45 * S, 0.24 * S);
    const beaconDome = markNamedPart(makeMesh('hd_status_beacon', new THREE.SphereGeometry(0.062 * S, 10, 8), matGlow, false));
    beaconDome.position.set(-0.74 * S, L.baseH + 0.54 * S, 0.24 * S);
    animGroup.add(beaconBase, beaconDome);

    // ---- 3. Front Telemetry Plate & Back-3/4 + Top-Down Detailing ----
    const matFrontPlate = makeCanvasDecal('mat_hd_front_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(16, 16, w - 32, 18);
        ctx2d.fillRect(16, h - 34, w - 32, 18);
        ctx2d.fillStyle = '#E8F0F8';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HD-09 COIL', w * 0.5, h * 0.46, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('MAG-FLUX NOMINAL', w * 0.5, h * 0.72, w - 56);
    }, {
        width: 512, height: 256,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05
    });
    mountSurfaceDecal('hd_front_nameplate', corePedestal, matFrontPlate, [0.46 * S, 0.23 * S], {
        face: '+z', offsetUV: [0, -0.02 * S], surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Rear (-Z) heat-exchanger recessed bay, cooling fins, and power bus cables
    const rearPanel = markNamedPart(makeMesh(
        'hd_rear_exhaust_bay',
        makeRecessedPanel(0.68 * S, 0.28 * S, 0.09 * S, 0.045 * S, 0.04 * S, 0.012 * S, { upAxis: '-z' }),
        matFrame
    ));
    rearPanel.position.set(0, L.baseH + 0.34 * S, -0.37 * S);
    animGroup.add(rearPanel);

    const finGeo = makeRoundedBox(0.54 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`hd_rear_fin_${f + 1}`, finGeo, matCoilMetal);
        fin.position.set(0, L.baseH + 0.27 * S + f * 0.07 * S, -0.40 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const matRearHazard = makeCanvasDecal('mat_hd_rear_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 14, h);
            ctx2d.lineTo(i * 44 - 36, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(28, 28, w - 56, h - 56);
        ctx2d.fillStyle = '#FFE0A3';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIGH FLUX', w * 0.5, h * 0.62, w - 72);
    }, { width: 256, height: 128 });
    mountSurfaceDecal('hd_rear_hazard_plate', upperDeck, matRearHazard, [0.38 * S, 0.12 * S], {
        face: '-z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Twin rear power bus cables arching from deck into rear pedestal
    for (const sgn of [-1, 1]) {
        const busGeo = makeTaperedTube([
            [sgn * 0.44 * S, L.baseH + 0.12 * S, -0.42 * S],
            [sgn * 0.48 * S, L.baseH + 0.28 * S, -0.46 * S],
            [sgn * 0.36 * S, L.baseH + 0.38 * S, -0.32 * S]
        ], 0.028 * S, 10, 8);
        animGroup.add(makeMesh(`hd_rear_power_bus_${sgn > 0 ? 'l' : 'r'}`, busGeo, matFrame));
        busGeo.dispose();
    }

    // ---- 4. Optional Containment Pylons & Dorsal Field Bridge (Structure Knob) ----
    if (hasContainmentPylons) {
        const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 1.18 * S, 0.28 * S, 0.026 * S, 2, 2.5, 0.86));
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.32 * S, 0.022 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const pylon = markNamedPart(makeMesh(`hd_containment_pylon_${sgn > 0 ? 'l' : 'r'}`, pylonGeo, matHull));
            pylon.position.set(sgn * 0.96 * S, L.baseH + 0.68 * S, 0);
            pylon.rotation.z = sgn * 0.12;
            animGroup.add(pylon);

            const clampPod = makeMesh(`hd_field_clamp_${sgn > 0 ? 'l' : 'r'}`, clampGeo, matFrame);
            clampPod.position.set(sgn * 0.88 * S, L.ringCenterY, 0);
            animGroup.add(clampPod);

            makeStrutBetween(
                `hd_pylon_brace_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.78 * S, L.baseH + 0.12 * S, 0],
                [sgn * 0.96 * S, L.baseH + 0.56 * S, 0],
                [0.036 * S, 0.028 * S],
                matCoilMetal,
                { embed: 0.025 * S, parent: animGroup }
            );
        }
        pylonGeo.dispose();
        clampGeo.dispose();

        // Top-down dorsal field bridge & inspection hatch (strictly clear of outer ring sweep)
        const dorsalBridge = markNamedPart(makeMesh(
            'hd_dorsal_bridge',
            bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.12 * S, 0.28 * S, 0.022 * S, 2, 2.5)),
            matFrame
        ));
        dorsalBridge.position.set(0, L.ringCenterY + L.rOuterRing + 0.24 * S, 0);
        animGroup.add(dorsalBridge);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `hd_arch_spar_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.88 * S, L.ringCenterY + 0.18 * S, 0],
                [sgn * 0.36 * S, L.ringCenterY + L.rOuterRing + 0.22 * S, 0],
                [0.044 * S, 0.038 * S],
                matHull,
                { embed: 0.03 * S, parent: animGroup }
            );
        }
    }

    // ---- 5. Outer Rotating Hyperdrive Coil Ring (ring_outer_pivot · Z-axis) ----
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerTorusGeo = new THREE.TorusGeometry(L.rOuterRing, L.rTubeOuter, lodSeg(12, 8), lodSeg(36, 24));
    ringOuterPivot.add(markNamedPart(makeMesh('hd_outer_coil_torus', outerTorusGeo, matRotorFrame)));
    outerTorusGeo.dispose();

    // Precision toothed drive collar on outer ring rear
    const driveCogGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(24, L.rOuterRing + 0.045 * S, L.rOuterRing - 0.025 * S, 0.44), 0.048 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 })
    );
    const driveCog = markNamedPart(makeMesh('hd_outer_drive_ring', driveCogGeo, matCoilMetal));
    driveCog.position.set(0, 0, -0.075 * S);
    ringOuterPivot.add(driveCog);
    driveCogGeo.dispose();

    // Radial electromagnetic coil pods around outer ring (driven by coilCount knob)
    const coilPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, 0.23 * S, 0.024 * S, 2, 2.5));
    const coilStripGeo = makeRoundedBox(0.052 * S, 0.14 * S, 0.25 * S, 0.01 * S, 1, 2.5);
    for (let i = 0; i < L.coilCount; i++) {
        const ang = (i / L.coilCount) * Math.PI * 2;
        const cx = Math.cos(ang) * L.rOuterRing;
        const cy = Math.sin(ang) * L.rOuterRing;

        const pod = makeMesh(`hd_coil_pod_${i + 1}`, coilPodGeo, matCoilMetal);
        pod.position.set(cx, cy, 0);
        pod.rotation.z = ang - Math.PI * 0.5;
        ringOuterPivot.add(pod);

        const strip = makeMesh(`hd_coil_flux_${i + 1}`, coilStripGeo, matGlow, false);
        strip.position.set(cx, cy, 0);
        strip.rotation.z = ang - Math.PI * 0.5;
        ringOuterPivot.add(strip);
    }
    coilPodGeo.dispose();
    coilStripGeo.dispose();

    // ---- 6. Inner Counter-Rotating Electromagnetic Ring (ring_inner_pivot · Z-axis) ----
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.ringCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerTorusGeo = new THREE.TorusGeometry(L.rInnerRing, L.rTubeInner, lodSeg(10, 8), lodSeg(30, 20));
    ringInnerPivot.add(markNamedPart(makeMesh('hd_inner_coil_torus', innerTorusGeo, matCoilMetal)));
    innerTorusGeo.dispose();

    // Four inward-pointing magnetic field injector vanes
    const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.22 * S, 0.14 * S, 0.016 * S, 2, 2.5, 0.72));
    const tipGeo = makeRoundedBox(0.042 * S, 0.055 * S, 0.08 * S, 0.01 * S, 1, 2.5);
    for (let v = 0; v < 4; v++) {
        const ang = (v / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rVane = L.rInnerRing - 0.10 * S;
        const vane = makeMesh(`hd_injector_vane_${v + 1}`, vaneGeo, matRotorFrame);
        vane.position.set(Math.cos(ang) * rVane, Math.sin(ang) * rVane, 0);
        vane.rotation.z = ang + Math.PI * 0.5;
        ringInnerPivot.add(vane);

        const rTip = L.rInnerRing - 0.20 * S;
        const tip = makeMesh(`hd_injector_tip_${v + 1}`, tipGeo, matGlow, false);
        tip.position.set(Math.cos(ang) * rTip, Math.sin(ang) * rTip, 0);
        tip.rotation.z = ang + Math.PI * 0.5;
        ringInnerPivot.add(tip);
    }
    vaneGeo.dispose();
    tipGeo.dispose();

    // ---- 7. Central Hyperdrive Plasma Singularity Core (core_pivot · energy_core) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ringCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreSphere = markNamedPart(makeMesh('hd_plasma_core', new THREE.OctahedronGeometry(L.rCore * 0.68, 2), matGlow, false));
    coreSphere.userData.allowFloat = true;
    corePivot.add(coreSphere);

    const coreShell = markNamedPart(makeMesh('hd_containment_lens', new THREE.SphereGeometry(L.rCore, 16, 12), matGlass, false));
    coreShell.userData.allowFloat = true;
    corePivot.add(coreShell);

    const gimbalGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.016 * S, 8, 22);
    const gimbalA = makeMesh('hd_core_gimbal_a', gimbalGeo, matCoilMetal, false);
    gimbalA.userData.allowFloat = true;
    const gimbalB = makeMesh('hd_core_gimbal_b', gimbalGeo, matCoilMetal, false);
    gimbalB.rotation.x = Math.PI * 0.5;
    gimbalB.userData.allowFloat = true;
    corePivot.add(gimbalA, gimbalB);
    gimbalGeo.dispose();

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_core', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider([basePlinth, upperDeck, corePedestal, consoleBody], {
        name: 'col_hd_cradle_base', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider([ringOuterPivot, ringInnerPivot], {
        name: 'col_hd_coil_ring', type: 'box', parentNode: animGroup, layer: 'mechanism'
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