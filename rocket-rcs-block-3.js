// Asset: rocket_rcs_block | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rocket_rcs_block',
    name: 'Rocket RCS Thruster Block',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'thruster_pod', 'pipe_ports'],
    sceneTags: ['rocket', 'rcs', 'thruster', 'spacecraft', 'space', 'propulsion', 'aerospace', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apollo_ceramic', options: ['apollo_ceramic', 'orbital_titanium', 'mars_hazard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        nozzleCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 4, step: 2 },
        hasHeatShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apollo Ceramic Quad', values: { colorway: 'apollo_ceramic', accentColor: '', nozzleCount: 4, hasHeatShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Twin Thruster', values: { colorway: 'orbital_titanium', accentColor: '', nozzleCount: 2, hasHeatShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Mars Quad Pod', values: { colorway: 'mars_hazard', accentColor: '', nozzleCount: 4, hasHeatShield: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Orbital Telemetry', values: { colorway: 'apollo_ceramic', accentColor: '#00E5FF', nozzleCount: 4, hasHeatShield: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Shielded Twin Titanium', values: { colorway: 'orbital_titanium', accentColor: '#FF9E2C', nozzleCount: 2, hasHeatShield: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['space_station_docking_ring', 'cryo_propellant_tank', 'orbital_gyro_stabilizer', 'launch_umbilical_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apollo_ceramic', 'orbital_titanium', 'mars_hazard'], 'apollo_ceramic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const nozzleCount = clampInt(options.nozzleCount, 2, 4, 4) >= 3 ? 4 : 2;
    const hasHeatShield = options.hasHeatShield !== undefined ? Boolean(options.hasHeatShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, nozzleCount, hasHeatShield, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apollo_ceramic: { hull: '#E6EBF0', frame: '#3A414A', nozzle: '#6E7886', foil: '#D4A24C', gasket: '#252932', glow: '#00E5FF' },
        orbital_titanium: { hull: '#8B96A4', frame: '#2E343D', nozzle: '#B8C4D0', foil: '#C98A3C', gasket: '#1E2229', glow: '#3FB950' },
        mars_hazard: { hull: '#D86A38', frame: '#363B44', nozzle: '#7C8592', foil: '#D4A24C', gasket: '#24272E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.apollo_ceramic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        nozzleCount,
        hasHeatShield,
        baseW: 1.04 * S,
        baseH: 0.13 * S,
        baseD: 0.96 * S,
        gasketH: 0.032 * S,
        bodyW: 0.78 * S,
        bodyH: 0.46 * S,
        bodyD: 0.74 * S,
        bodyY: 0.37 * S,
        nozzleY: 0.39 * S,
        nozzleLen: 0.34 * S,
        rNozzleThroat: 0.052 * S,
        rNozzleExit: 0.125 * S,
        deckW: 0.62 * S,
        deckH: 0.22 * S,
        deckD: 0.56 * S,
        deckY: 0.70 * S,
        deckTopY: 0.81 * S,
        rotorY: 0.875 * S,
        rRotor: 0.195 * S,
        portY: 0.085 * S,
        portZ: -0.22 * S
    });

    const smoothVal = roleProfile.smoothness || 2.45;

    const matHull = makeMat('mat_rcs_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.24, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_rcs_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82, microKind: 'carbon_weave'
    });
    const matNozzle = makeMat('mat_rcs_nozzle', 'metal_hardware', {
        color: pal.nozzle, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFoil = makeMat('mat_rcs_foil', 'metal_hardware', {
        color: pal.foil, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGasket = makeMat('mat_rcs_gasket', 'stone_mineral', {
        color: pal.gasket, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_rcs_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_rcs_gauge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#141922';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 9; i++) {
            const ang = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
            const r0 = w * 0.31;
            const r1 = w * 0.39;
            ctx2d.strokeStyle = i >= 7 ? '#FF4D4F' : '#E6EBF0';
            ctx2d.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * r0, h * 0.5 + Math.sin(ang) * r0);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * r1, h * 0.5 + Math.sin(ang) * r1);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 9;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.79, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_rcs_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 42, 0);
            ctx2d.lineTo(i * 42 + 20, 0);
            ctx2d.lineTo(i * 42 - 12, 26);
            ctx2d.lineTo(i * 42 - 32, 26);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#8B96A4';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 32, w - 16, h - 40);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 52px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RCS-04', w * 0.5, h * 0.66, w - 36);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('HYPERGOLIC THRUSTER', w * 0.5, h * 0.88, w - 36);
    }, { width: 256, height: 128, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apollo_ceramic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rcs_hull) matByName.mat_rcs_hull.color.set(p.hull);
        if (matByName.mat_rcs_frame) matByName.mat_rcs_frame.color.set(p.frame);
        if (matByName.mat_rcs_nozzle) matByName.mat_rcs_nozzle.color.set(p.nozzle);
        if (matByName.mat_rcs_foil) matByName.mat_rcs_foil.color.set(p.foil);
        if (matByName.mat_rcs_gasket) matByName.mat_rcs_gasket.color.set(p.gasket);
        if (matByName.mat_rcs_glow) {
            matByName.mat_rcs_glow.color.set(g);
            setDayEmissive(matByName.mat_rcs_glow, g, 0.35);
            setNightEmissive(matByName.mat_rcs_glow, g, 1.65);
        }
        if (matByName.mat_rcs_gauge) {
            setDayEmissive(matByName.mat_rcs_gauge, g, 0.22);
            setNightEmissive(matByName.mat_rcs_gauge, g, 1.20);
        }
    });

    // 1. Base Mounting Flange, Thermal Gasket & Anchor Bolts
    const gasket = markNamedPart(makeMesh(
        'rcs_thermal_gasket',
        makeRoundedBox(L.baseW + 0.04 * S, L.gasketH, L.baseD + 0.04 * S, 0.012 * S, 2, smoothVal),
        matGasket
    ));
    gasket.position.set(0, L.gasketH * 0.5, 0);
    animGroup.add(gasket);

    const plinth = markNamedPart(makeMesh(
        'rcs_hull_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.026 * S, 2, smoothVal, 0.94)),
        matFrame
    ));
    plinth.position.set(0, L.gasketH + L.baseH * 0.5 - 0.008 * S, 0);
    animGroup.add(plinth);

    const boltGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.026 * S], [0.032 * S, 0.038 * S], [0, 0.038 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`rcs_mount_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matNozzle);
            bolt.position.set(sx * (L.baseW * 0.40), L.gasketH + L.baseH - 0.012 * S, sz * (L.baseD * 0.39));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Quick-disconnect propellant feed ports (port_a / port_b) on base sides
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.075 * S, 0.035 * S], [0.056 * S, 0.035 * S],
        [0.056 * S, 0.115 * S], [0.068 * S, 0.115 * S], [0.068 * S, 0.145 * S], [0, 0.145 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`rcs_feed_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matNozzle));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.baseW * 0.46), L.portY, L.portZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 2. Primary Manifold Pod & Upper Avionics Deck
    const mainBody = markNamedPart(makeMesh(
        'rcs_main_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.055 * S, 3, smoothVal, 0.88)),
        matHull
    ));
    mainBody.position.set(0, L.bodyY, 0);
    animGroup.add(mainBody);

    // Corner vertical structural ribs around manifold
    const ribGeo = makeRoundedBox(0.065 * S, L.bodyH * 0.84, 0.065 * S, 0.014 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rib = makeMesh(`rcs_corner_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matFrame);
            rib.position.set(sx * (L.bodyW * 0.44), L.bodyY, sz * (L.bodyD * 0.44));
            rib.rotation.y = Math.PI * 0.25;
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // Gold Kapton MLI waist collar separating manifold & upper avionics deck
    const collarGeo = makeRoundedBox(L.deckW + 0.07 * S, 0.048 * S, L.deckD + 0.07 * S, 0.018 * S, 2, 2.4);
    const waistCollar = markNamedPart(makeMesh('rcs_thermal_collar', collarGeo, matFoil));
    waistCollar.position.set(0, L.deckY - L.deckH * 0.5 + 0.008 * S, 0);
    animGroup.add(waistCollar);

    const avionicsDeck = markNamedPart(makeMesh(
        'rcs_avionics_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.036 * S, 2, smoothVal, 0.92)),
        matFrame
    ));
    avionicsDeck.position.set(0, L.deckY, 0);
    animGroup.add(avionicsDeck);

    // Front Pressure Gauge (circle decal + bezel) & Status LED bar on upper deck +Z face
    mountSurfaceDecal('rcs_pressure_gauge', avionicsDeck, matGauge, [0.15 * S, 0.15 * S], {
        face: '+z', shape: 'circle', offsetUV: [-0.13 * S, 0], surfaceOffset: 0.005 * S, parent: animGroup
    });
    const bezelGeo = new THREE.TorusGeometry(0.078 * S, 0.011 * S, 8, 18);
    const gaugeBezel = makeMesh('rcs_gauge_bezel', bezelGeo, matFoil);
    gaugeBezel.position.set(-0.13 * S, L.deckY, L.deckD * 0.48 + 0.004 * S);
    animGroup.add(gaugeBezel);
    bezelGeo.dispose();

    const ledFrame = makeMesh('rcs_led_housing', makeRoundedBox(0.18 * S, 0.064 * S, 0.036 * S, 0.010 * S, 1, 2.5), matNozzle);
    ledFrame.position.set(0.13 * S, L.deckY, L.deckD * 0.48);
    const ledBar = makeMesh('rcs_led_bar', makeRoundedBox(0.14 * S, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.4), matGlow, false);
    ledBar.position.set(0.13 * S, L.deckY, L.deckD * 0.48 + 0.014 * S);
    animGroup.add(ledFrame, ledBar);

    // Rear Hazard ID Stencil on upper deck -Z face (unobstructed in both 2- and 4-nozzle layouts)
    mountSurfaceDecal('rcs_rear_stencil', avionicsDeck, matStencil, [0.34 * S, 0.14 * S], {
        face: '-z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 3. Asymmetric Rear-Right COPV Helium Pressurant Tank (Back-3/4 Focal Accent)
    const copvGeo = makeLatheProfile([
        [0, -0.14 * S], [0.068 * S, -0.125 * S], [0.088 * S, -0.075 * S],
        [0.088 * S, 0.075 * S], [0.068 * S, 0.125 * S], [0, 0.14 * S]
    ], 14);
    const copvTank = markNamedPart(makeMesh('rcs_helium_copv', copvGeo, matFoil));
    copvTank.position.set(-0.27 * S, L.bodyY + 0.12 * S, -0.34 * S);
    copvTank.rotation.z = 0.22;
    animGroup.add(copvTank);
    copvGeo.dispose();

    const clampGeo = new THREE.TorusGeometry(0.092 * S, 0.012 * S, 6, 14);
    for (const dy of [-0.045 * S, 0.045 * S]) {
        const clampBand = makeMesh(`rcs_copv_clamp_${dy > 0 ? 'top' : 'bot'}`, clampGeo, matFrame);
        clampBand.rotation.x = Math.PI * 0.5;
        clampBand.rotation.y = 0.22;
        clampBand.position.set(-0.27 * S - Math.sin(0.22) * dy, L.bodyY + 0.12 * S + Math.cos(0.22) * dy, -0.34 * S);
        animGroup.add(clampBand);
    }
    clampGeo.dispose();

    const copvLine = makeMesh(
        'rcs_copv_feed_line',
        makeTaperedTube([
            [-0.29 * S, L.bodyY + 0.24 * S, -0.34 * S],
            [-0.26 * S, L.deckY - 0.02 * S, -0.30 * S],
            [-0.18 * S, L.deckY, -0.22 * S]
        ], [0.016 * S, 0.015 * S, 0.016 * S], 10, 8),
        matNozzle
    );
    animGroup.add(copvLine);

    // 4. Sculpted De Laval RCS Bell Nozzles (2 or 4 Cardinal Thrusters)
    const bellGeo = makeLatheProfile([
        [0, 0],
        [0.092 * S, 0],
        [0.092 * S, 0.045 * S],
        [L.rNozzleThroat, 0.082 * S],
        [0.078 * S, 0.145 * S],
        [0.106 * S, 0.235 * S],
        [L.rNozzleExit, L.nozzleLen - 0.018 * S],
        [L.rNozzleExit + 0.012 * S, L.nozzleLen],
        [L.rNozzleExit - 0.016 * S, L.nozzleLen],
        [L.rNozzleThroat * 0.82, 0.10 * S],
        [0, 0.09 * S]
    ], 18);

    const nozzleCollarGeo = makeLatheProfile([
        [0, -0.025 * S], [0.132 * S, -0.025 * S], [0.132 * S, 0.032 * S],
        [0.108 * S, 0.058 * S], [0, 0.058 * S]
    ], 14);

    const igniterGeo = new THREE.SphereGeometry(L.rNozzleThroat * 0.85, 10, 8);

    const thrusterDirs = [
        { tag: 'l', axis: [1, 0, 0], rot: [0, 0, -Math.PI * 0.5], sockRot: [0, Math.PI * 0.5, 0], hostDist: L.bodyW * 0.45 },
        { tag: 'r', axis: [-1, 0, 0], rot: [0, 0, Math.PI * 0.5], sockRot: [0, -Math.PI * 0.5, 0], hostDist: L.bodyW * 0.45 }
    ];
    if (nozzleCount === 4) {
        thrusterDirs.push(
            { tag: 'f', axis: [0, 0, 1], rot: [Math.PI * 0.5, 0, 0], sockRot: [0, 0, 0], hostDist: L.bodyD * 0.45 },
            { tag: 'b', axis: [0, 0, -1], rot: [-Math.PI * 0.5, 0, 0], sockRot: [0, Math.PI, 0], hostDist: L.bodyD * 0.45 }
        );
    }

    thrusterDirs.forEach((td, idx) => {
        const [ax, , az] = td.axis;
        const baseX = ax * td.hostDist;
        const baseZ = az * td.hostDist;

        const collar = markNamedPart(makeMesh(`rcs_gimbal_collar_${td.tag}`, nozzleCollarGeo, matFrame));
        collar.position.set(baseX, L.nozzleY, baseZ);
        collar.rotation.set(td.rot[0], td.rot[1], td.rot[2]);
        animGroup.add(collar);

        const nozzle = markNamedPart(makeMesh(`rcs_bell_nozzle_${td.tag}`, bellGeo, matNozzle));
        nozzle.position.set(baseX + ax * 0.022 * S, L.nozzleY, baseZ + az * 0.022 * S);
        nozzle.rotation.set(td.rot[0], td.rot[1], td.rot[2]);
        animGroup.add(nozzle);

        const igniter = makeMesh(`rcs_igniter_core_${td.tag}`, igniterGeo, matGlow, false);
        igniter.position.set(baseX + ax * 0.14 * S, L.nozzleY, baseZ + az * 0.14 * S);
        animGroup.add(igniter);

        const pipeTube = makeMesh(
            `rcs_feed_pipe_${td.tag}`,
            makeTaperedTube([
                [ax * (td.hostDist * 0.62), L.bodyY + L.bodyH * 0.42, az * (td.hostDist * 0.62)],
                [ax * (td.hostDist + 0.065 * S), L.nozzleY + 0.13 * S, az * (td.hostDist + 0.065 * S)],
                [ax * (td.hostDist + 0.072 * S), L.nozzleY + 0.03 * S, az * (td.hostDist + 0.072 * S)]
            ], [0.018 * S, 0.016 * S, 0.018 * S], 10, 8),
            matFoil
        );
        animGroup.add(pipeTube);

        const exitDist = td.hostDist + 0.022 * S + L.nozzleLen;
        addSocket(`thruster_fx_${idx + 1}`, animGroup, [ax * exitDist, L.nozzleY, az * exitDist], td.sockRot, {
            accepts: ['vfx_thruster']
        });
    });

    bellGeo.dispose();
    nozzleCollarGeo.dispose();
    igniterGeo.dispose();

    // 5. Concentric Pressurization Turbopump / Gyro Rotor (rotary_mechanism primary pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogRingGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(12, L.rRotor, L.rRotor * 0.82, 0.45), 0.052 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 })
    );
    cogRingGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('rcs_gyro_flywheel', cogRingGeo, matFoil)));
    cogRingGeo.dispose();

    const rotorHubGeo = makeLatheProfile([
        [0, -0.075 * S], [0.082 * S, -0.075 * S], [0.082 * S, 0.032 * S],
        [0.056 * S, 0.068 * S], [0, 0.074 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('rcs_gyro_hub', rotorHubGeo, matNozzle)));
    rotorHubGeo.dispose();

    const vaneGeo = makeRoundedBox(0.135 * S, 0.024 * S, 0.034 * S, 0.006 * S, 1, 2.5);
    for (let v = 0; v < 4; v++) {
        const ang = (v * Math.PI) * 0.5;
        const vane = makeMesh(`rcs_impeller_vane_${v + 1}`, vaneGeo, matFoil);
        vane.position.set(Math.cos(ang) * 0.105 * S, 0.012 * S, Math.sin(ang) * 0.105 * S);
        vane.rotation.y = -ang;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    // 6. Asymmetric Telemetry Beacon & Micro-Transponder Mast (strictly outside rotor sweep)
    const beaconX = 0.25 * S;
    const beaconZ = -0.22 * S;
    const beaconPedestal = makeMesh(
        'rcs_beacon_pedestal',
        makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.042 * S], [0.040 * S, 0.075 * S], [0, 0.075 * S]], 10),
        matFrame
    );
    beaconPedestal.position.set(beaconX, L.deckTopY - 0.012 * S, beaconZ);
    const beaconDome = markNamedPart(makeMesh('rcs_status_beacon', new THREE.SphereGeometry(0.044 * S, 10, 8), matGlow, false));
    beaconDome.position.set(beaconX, L.deckTopY + 0.076 * S, beaconZ);
    animGroup.add(beaconPedestal, beaconDome);

    // 7. Optional Ceramic Heat Shield Shroud & Transponder Antenna (Structure Knob)
    if (hasHeatShield) {
        const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.055 * S, 0.14 * S, 0.016 * S, 2, smoothVal));
        for (const sz of [-1, 1]) {
            const baffle = markNamedPart(makeMesh(`rcs_heat_baffle_${sz > 0 ? 'f' : 'b'}`, baffleGeo, matHull));
            baffle.position.set(0, L.nozzleY + 0.19 * S, sz * (L.bodyD * 0.48));
            baffle.rotation.x = sz * 0.32;
            animGroup.add(baffle);
        }
        baffleGeo.dispose();

        const sideGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.052 * S, 0.44 * S, 0.014 * S, 2, smoothVal));
        for (const sx of [-1, 1]) {
            const guard = makeMesh(`rcs_side_shield_${sx > 0 ? 'l' : 'r'}`, sideGuardGeo, matHull);
            guard.position.set(sx * (L.bodyW * 0.49), L.nozzleY + 0.19 * S, 0);
            guard.rotation.z = -sx * 0.34;
            animGroup.add(guard);
        }
        sideGuardGeo.dispose();

        // Asymmetric high-gain whip antenna on rear-left corner (clear of rotor sweep)
        const mastBase = [0.25 * S, L.deckTopY - 0.01 * S, -0.22 * S];
        const mastTip = [0.33 * S, L.deckTopY + 0.32 * S, -0.29 * S];
        makeStrutBetween('rcs_telemetry_mast', mastBase, mastTip, [0.014 * S, 0.007 * S], matNozzle, {
            embedA: 0.015 * S, embedB: 0.005 * S, parent: animGroup
        });
        const mastBall = makeMesh('rcs_antenna_tip', new THREE.SphereGeometry(0.022 * S, 8, 6), matFoil);
        mastBall.position.set(mastTip[0], mastTip[1], mastTip[2]);
        animGroup.add(mastBall);
    }

    // 8. Pipe Ports & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.baseW * 0.46 + 0.145 * S), L.portY, L.portZ], [0, -Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('port_b', animGroup, [L.baseW * 0.46 + 0.145 * S, L.portY, L.portZ], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });

    addAutoCollider([plinth, mainBody, avionicsDeck], {
        name: 'col_rcs_core', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider(animGroup, {
        name: 'col_rcs_envelope', type: 'box', parentNode: animGroup, layer: 'mechanism'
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