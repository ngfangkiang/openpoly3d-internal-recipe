// Asset: steam_pressure_manifold | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'steam_pressure_manifold',
    name: 'Steam Pressure Manifold',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['steam', 'manifold', 'pressure', 'valve', 'gauge', 'steampunk', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'steampunk_brass', options: ['steampunk_brass', 'factory_iron', 'verdigris_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        flangeBolts: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        hasReliefStack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Steampunk Brass Manifold',
            values: { colorway: 'steampunk_brass', accentColor: '', flangeBolts: 6, hasValveWheel: true, hasReliefStack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Inline Header',
            values: { colorway: 'factory_iron', accentColor: '', flangeBolts: 4, hasValveWheel: false, hasReliefStack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Bolt Boiler Array',
            values: { colorway: 'verdigris_copper', accentColor: '', flangeBolts: 8, hasValveWheel: true, hasReliefStack: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Pressurized Steam',
            values: { colorway: 'steampunk_brass', accentColor: '#00E5FF', flangeBolts: 6, hasValveWheel: true, hasReliefStack: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Vent Stack Regulator',
            values: { colorway: 'factory_iron', accentColor: '#FF9E2C', flangeBolts: 8, hasValveWheel: false, hasReliefStack: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['brass_boiler_furnace', 'clockwork_gear_assembly', 'copper_steam_condenser', 'industrial_pressure_tank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['steampunk_brass', 'factory_iron', 'verdigris_copper'], 'steampunk_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const flangeBolts = clampInt(options.flangeBolts, 4, 8, 6);
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const hasReliefStack = options.hasReliefStack !== undefined ? Boolean(options.hasReliefStack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, flangeBolts, hasValveWheel, hasReliefStack, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        steampunk_brass: { iron: '#383E46', copper: '#B86A3D', brass: '#D4A24C', valve: '#B8363E', base: '#252930', glow: '#FF9E2C' },
        factory_iron: { iron: '#454E59', copper: '#7E8A97', brass: '#C4CCD4', valve: '#D9822B', base: '#20242B', glow: '#FF3B6B' },
        verdigris_copper: { iron: '#2F4847', copper: '#4A8C78', brass: '#D8B064', valve: '#C94B3B', base: '#222A2A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.steampunk_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.48 * S,
        baseH: 0.16 * S,
        baseD: 0.92 * S,
        headerY: 0.64 * S,
        headerHalfLen: 0.56 * S,
        rHeader: 0.27 * S,
        rFlange: 0.19 * S,
        rPipe: 0.125 * S,
        rRiser: 0.078 * S,
        riserX: 0.36 * S,
        rGear: 0.23 * S,
        gearZ: 0.40 * S,
        rGauge: 0.135 * S,
        gaugeY: 1.06 * S,
        gaugeZ: 0.11 * S,
        valveY: 1.24 * S,
        rValve: 0.21 * S,
        portX: 0.74 * S
    });

    const matBase = makeMat('mat_manifold_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matIron = makeMat('mat_manifold_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matCopper = makeMat('mat_manifold_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_manifold_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrassSpinZ = makeMat('mat_manifold_brass_spin', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matValveSpinY = makeMat('mat_manifold_valve_spin', 'cloth_accent', {
        color: pal.valve, roughness: 0.34, metalness: 0.32, hdrMetalness: 0.62, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_manifold_glass', 'glass_clear', {
        color: '#BCE6F8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_manifold_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.steampunk_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_manifold_base) matByName.mat_manifold_base.color.set(p.base);
        if (matByName.mat_manifold_iron) matByName.mat_manifold_iron.color.set(p.iron);
        if (matByName.mat_manifold_copper) matByName.mat_manifold_copper.color.set(p.copper);
        if (matByName.mat_manifold_brass) matByName.mat_manifold_brass.color.set(p.brass);
        if (matByName.mat_manifold_brass_spin) matByName.mat_manifold_brass_spin.color.set(p.brass);
        if (matByName.mat_manifold_valve_spin) matByName.mat_manifold_valve_spin.color.set(p.valve);
        if (matByName.mat_manifold_glow) {
            matByName.mat_manifold_glow.color.set(g);
            setDayEmissive(matByName.mat_manifold_glow, g, 0.35);
            setNightEmissive(matByName.mat_manifold_glow, g, 1.60);
        }
    });

    // 1. Plinth & Support Cradles
    const baseSlab = markNamedPart(makeMesh('manifold_base_slab', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.36 * S, 0.56 * S, 0.025 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const cradle = markNamedPart(makeMesh(`manifold_cradle_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matIron));
        cradle.position.set(sx * 0.36 * S, L.baseH + 0.16 * S, 0);
        animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const anchorBoltGeo = makeRoundedBox(0.056 * S, 0.034 * S, 0.056 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`manifold_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.015 * S, sz * (L.baseD * 0.38));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    // 2. Main Pressurized Horizontal Header Drum & Riveted Collars
    const headerPts = [
        [0, -L.headerHalfLen - 0.06 * S],
        [L.rHeader * 0.62, -L.headerHalfLen - 0.045 * S],
        [L.rHeader * 0.94, -L.headerHalfLen],
        [L.rHeader, -L.headerHalfLen + 0.05 * S],
        [L.rHeader, L.headerHalfLen - 0.05 * S],
        [L.rHeader * 0.94, L.headerHalfLen],
        [L.rHeader * 0.62, L.headerHalfLen + 0.045 * S],
        [0, L.headerHalfLen + 0.06 * S]
    ];
    const headerGeo = bakeConvexEdgeHighlight(makeLatheProfile(headerPts, 20));
    const headerDrum = markNamedPart(makeMesh('manifold_header_drum', headerGeo, matIron));
    headerDrum.rotation.z = -Math.PI * 0.5;
    headerDrum.position.set(0, L.headerY, 0);
    animGroup.add(headerDrum);
    headerGeo.dispose();

    const collarGeo = makeLatheProfile([
        [L.rHeader - 0.01 * S, -0.032 * S],
        [L.rHeader + 0.022 * S, -0.026 * S],
        [L.rHeader + 0.022 * S, 0.026 * S],
        [L.rHeader - 0.01 * S, 0.032 * S]
    ], 20);
    for (const [cx, tag] of [[-0.36 * S, 'r'], [0, 'c'], [0.36 * S, 'l']]) {
        const collar = makeMesh(`manifold_collar_${tag}`, collarGeo, matCopper);
        collar.rotation.z = -Math.PI * 0.5;
        collar.position.set(cx, L.headerY, 0);
        animGroup.add(collar);
    }
    collarGeo.dispose();

    // 3. Side Pipe Flanges (OD = 0.25m standard port) & Parametric Flange Bolts
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [L.rPipe, 0],
        [L.rPipe, 0.12 * S],
        [L.rFlange, 0.12 * S],
        [L.rFlange, 0.17 * S],
        [L.rPipe * 0.72, 0.17 * S],
        [L.rPipe * 0.72, 0.135 * S],
        [0, 0.135 * S]
    ], 16);
    const fBoltGeo = makeLatheProfile([[0, -0.018 * S], [0.016 * S, -0.018 * S], [0.016 * S, 0.018 * S], [0, 0.018 * S]], 6);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const flange = markNamedPart(makeMesh(`manifold_flange_${sideTag}`, flangeGeo, matCopper));
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.headerHalfLen + 0.01 * S), L.headerY, 0);
        animGroup.add(flange);

        const rBoltRing = (L.rPipe + L.rFlange) * 0.52;
        for (let b = 0; b < flangeBolts; b++) {
            const ang = (b / flangeBolts) * Math.PI * 2;
            const fb = makeMesh(`manifold_flange_bolt_${sideTag}_${b + 1}`, fBoltGeo, matBrass);
            fb.rotation.z = Math.PI * 0.5;
            fb.position.set(
                sgn * (L.headerHalfLen + 0.18 * S),
                L.headerY + Math.cos(ang) * rBoltRing,
                Math.sin(ang) * rBoltRing
            );
            animGroup.add(fb);
        }
    }
    flangeGeo.dispose();
    fBoltGeo.dispose();

    // 4. Vertical Distribution Risers
    const centerRiserGeo = makeLatheProfile([
        [0, 0],
        [L.rRiser * 1.42, 0],
        [L.rRiser * 1.42, 0.06 * S],
        [L.rRiser * 1.10, 0.08 * S],
        [L.rRiser * 1.10, 0.36 * S],
        [L.rRiser * 1.38, 0.38 * S],
        [L.rRiser * 1.38, 0.44 * S],
        [L.rRiser * 0.65, 0.46 * S],
        [L.rRiser * 0.65, 0.60 * S],
        [0, 0.60 * S]
    ], 14);
    const centerRiser = markNamedPart(makeMesh('manifold_riser_c', centerRiserGeo, matCopper));
    centerRiser.position.set(0, L.headerY + L.rHeader * 0.85, 0);
    animGroup.add(centerRiser);
    centerRiserGeo.dispose();

    const sideRiserGeo = makeLatheProfile([
        [0, 0],
        [L.rRiser * 1.25, 0],
        [L.rRiser * 1.25, 0.05 * S],
        [L.rRiser, 0.07 * S],
        [L.rRiser, 0.24 * S],
        [L.rRiser * 1.22, 0.26 * S],
        [L.rRiser * 1.22, 0.32 * S],
        [0, 0.32 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const riser = markNamedPart(makeMesh(`manifold_riser_${sgn > 0 ? 'l' : 'r'}`, sideRiserGeo, matCopper));
        riser.position.set(sgn * L.riserX, L.headerY + L.rHeader * 0.82, 0);
        animGroup.add(riser);
    }
    sideRiserGeo.dispose();

    // 5. Front Regulator Gearbox & Rotary Flywheel Gear (gear_pivot, radial_z AO)
    const gearbox = markNamedPart(makeMesh(
        'manifold_gearbox_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.32 * S, 0.22 * S, 0.03 * S, 2, 2.5)),
        matIron
    ));
    gearbox.position.set(0, L.headerY, 0.25 * S);
    animGroup.add(gearbox);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.headerY, L.gearZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.80, 0.46), 0.075 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('manifold_primary_gear', cogGeo, matBrassSpinZ)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.055 * S], [0.088 * S, -0.055 * S], [0.088 * S, 0.055 * S], [0, 0.055 * S]], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('manifold_gear_hub', hubGeo, matIron));
    hubGeo.dispose();

    const capGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.038 * S, 0.035 * S], [0, 0.045 * S]], 10);
    capGeo.rotateX(Math.PI * 0.5);
    const gearCap = makeMesh('manifold_gear_cap', capGeo, matBrassSpinZ);
    gearCap.position.set(0, 0, 0.045 * S);
    gearPivot.add(gearCap);
    capGeo.dispose();

    // 6. Hero Circular Pressure Gauge (Left Riser, clipCircle + circle decal + glass lens)
    const gaugeHousingGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 0.86, 0],
        [L.rGauge, 0.02 * S],
        [L.rGauge, 0.085 * S],
        [L.rGauge * 0.96, 0.095 * S],
        [0, 0.095 * S]
    ], 20);
    const gaugeHousing = markNamedPart(makeMesh('manifold_gauge_housing', gaugeHousingGeo, matBrass));
    gaugeHousing.rotation.x = Math.PI * 0.5;
    gaugeHousing.position.set(-L.riserX, L.gaugeY, L.gaugeZ - 0.06 * S);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const gaugeNeck = makeMesh('manifold_gauge_neck', makeRoundedBox(0.065 * S, 0.14 * S, 0.065 * S, 0.015 * S, 1, 2.4), matBrass);
    gaugeNeck.position.set(-L.riserX, L.gaugeY - 0.10 * S, 0.03 * S);
    animGroup.add(gaugeNeck);

    const matGaugeDecal = makeCanvasDecal('mat_manifold_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.47, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#2B3038';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#D93B3B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.36, -Math.PI * 0.25, Math.PI * 0.22); ctx2d.stroke();
        ctx2d.strokeStyle = '#2B3038';
        ctx2d.lineWidth = 5;
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.31, cy + Math.sin(a) * w * 0.31);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * w * 0.40);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2B3038';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + w * 0.25, w * 0.45);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + w * 0.26, cy - w * 0.16); ctx2d.stroke();
        ctx2d.fillStyle = '#2B3038';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    const dialDiam = L.rGauge * 1.66;
    mountSurfaceDecal('manifold_pressure_gauge', gaugeHousing, matGaugeDecal, [dialDiam, dialDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const bezelGeo = new THREE.TorusGeometry(L.rGauge * 0.95, 0.016 * S, 8, 20);
    const gaugeBezel = makeMesh('manifold_gauge_bezel', bezelGeo, matBrass);
    gaugeBezel.position.set(-L.riserX, L.gaugeY, L.gaugeZ + 0.036 * S);
    animGroup.add(gaugeBezel);
    bezelGeo.dispose();

    const lensGeo = makeLatheProfile([[0, 0.018 * S], [L.rGauge * 0.55, 0.015 * S], [L.rGauge * 0.88, 0.004 * S], [L.rGauge * 0.88, 0]], 16);
    const gaugeGlass = makeMesh('manifold_gauge_glass', lensGeo, matGlass, false);
    gaugeGlass.rotation.x = Math.PI * 0.5;
    gaugeGlass.position.set(-L.riserX, L.gaugeY, L.gaugeZ + 0.044 * S);
    animGroup.add(gaugeGlass);
    lensGeo.dispose();

    // 7. Pressurized Sight-Glass Tube (Front-Right Asymmetric Focal Accent)
    const sightX = 0.34 * S;
    const sightZ = 0.25 * S;
    const sightCapGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.036 * S], [0.048 * S, 0.045 * S], [0, 0.045 * S]], 12);
    const sightBot = makeMesh('manifold_sight_cap_bot', sightCapGeo, matBrass);
    sightBot.position.set(sightX, L.headerY - 0.14 * S, sightZ);
    const sightTop = makeMesh('manifold_sight_cap_top', sightCapGeo, matBrass);
    sightTop.rotation.x = Math.PI;
    sightTop.position.set(sightX, L.headerY + 0.14 * S, sightZ);
    animGroup.add(sightBot, sightTop);
    sightCapGeo.dispose();

    const sightBridgeGeo = makeRoundedBox(0.055 * S, 0.055 * S, 0.12 * S, 0.012 * S, 1, 2.4);
    for (const sy of [-0.12 * S, 0.12 * S]) {
        const br = makeMesh(`manifold_sight_bridge_${sy > 0 ? 'top' : 'bot'}`, sightBridgeGeo, matCopper);
        br.position.set(sightX, L.headerY + sy, sightZ - 0.06 * S);
        animGroup.add(br);
    }
    sightBridgeGeo.dispose();

    const sightCoreGeo = makeLatheProfile([[0, -0.105 * S], [0.026 * S, -0.105 * S], [0.026 * S, 0.105 * S], [0, 0.105 * S]], 12);
    const sightCore = markNamedPart(makeMesh('manifold_sight_core', sightCoreGeo, matGlow, false));
    sightCore.position.set(sightX, L.headerY, sightZ);
    animGroup.add(sightCore);
    sightCoreGeo.dispose();

    const sightGlassGeo = makeLatheProfile([[0, -0.115 * S], [0.044 * S, -0.115 * S], [0.044 * S, 0.115 * S], [0, 0.115 * S]], 14);
    const sightGlass = makeMesh('manifold_sight_glass', sightGlassGeo, matGlass, false);
    sightGlass.position.set(sightX, L.headerY, sightZ);
    animGroup.add(sightGlass);
    sightGlassGeo.dispose();

    // 8. Top Status Beacon (Left Header Shoulder)
    const beaconBase = makeMesh(
        'manifold_beacon_base',
        makeLatheProfile([[0.058 * S, 0], [0.058 * S, 0.032 * S], [0.044 * S, 0.048 * S], [0, 0.048 * S]], 10),
        matIron
    );
    beaconBase.position.set(-0.20 * S, L.headerY + L.rHeader * 0.94, -0.08 * S);
    const beaconDome = makeMesh('manifold_status_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-0.20 * S, L.headerY + L.rHeader * 0.94 + 0.055 * S, -0.08 * S);
    animGroup.add(beaconBase, beaconDome);

    // 9. Rear Back-3/4 Polish: Inspection Hatch, Cooling Fins & Copper Return Pipe
    const rearHatch = markNamedPart(makeMesh(
        'manifold_rear_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.28 * S, 0.08 * S, 0.02 * S, 2, 2.5)),
        matIron
    ));
    rearHatch.position.set(0, L.headerY, -L.rHeader - 0.01 * S);
    animGroup.add(rearHatch);

    const finGeo = makeRoundedBox(0.38 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`manifold_rear_fin_${f + 1}`, finGeo, matCopper);
        fin.position.set(0, L.headerY - 0.07 * S + f * 0.07 * S, -L.rHeader - 0.062 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const returnPts = [
        [-0.36 * S, L.headerY + 0.04 * S, -L.rHeader + 0.02 * S],
        [-0.36 * S, L.headerY + 0.04 * S, -L.rHeader - 0.14 * S],
        [0.0, L.headerY - 0.18 * S, -L.rHeader - 0.14 * S],
        [0.36 * S, L.headerY + 0.04 * S, -L.rHeader - 0.14 * S],
        [0.36 * S, L.headerY + 0.04 * S, -L.rHeader + 0.02 * S]
    ];
    const returnPipe = markNamedPart(makeMesh('manifold_return_pipe', makeTaperedTube(returnPts, 0.036 * S, 18, 10), matCopper));
    animGroup.add(returnPipe);

    // 10. Optional Master & Side Rotary Valve Handwheels (hasValveWheel structure knob)
    if (hasValveWheel) {
        const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.valveY, 0], {
            role: 'valve_wheel', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }
        }));
        const rimGeo = new THREE.TorusGeometry(L.rValve, 0.026 * S, 8, 18);
        rimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(markNamedPart(makeMesh('manifold_valve_rim', rimGeo, matValveSpinY)));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.026 * S, 0.026 * S, 0.007 * S, 1, 2.5);
        const sp1 = makeMesh('manifold_valve_spoke_1', spokeGeo, matValveSpinY);
        const sp2 = makeMesh('manifold_valve_spoke_2', spokeGeo, matValveSpinY);
        sp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();

        const nutGeo = makeLatheProfile([[0, -0.028 * S], [0.048 * S, -0.028 * S], [0.048 * S, 0.028 * S], [0, 0.042 * S]], 8);
        valvePivot.add(makeMesh('manifold_valve_hub', nutGeo, matBrassSpinZ));
        nutGeo.dispose();

        const miniRimGeo = new THREE.TorusGeometry(0.088 * S, 0.015 * S, 6, 14);
        const miniSpokeGeo = makeRoundedBox(0.16 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.4);
        const miniWheel = makeMesh('manifold_side_valve_rim', miniRimGeo, matValveSpinY);
        miniWheel.position.set(-L.riserX, L.headerY + 0.04 * S, L.rHeader + 0.055 * S);
        const miniSpoke = makeMesh('manifold_side_valve_spoke', miniSpokeGeo, matBrass);
        miniSpoke.position.copy(miniWheel.position);
        const miniStem = makeMesh('manifold_side_valve_stem', makeRoundedBox(0.042 * S, 0.042 * S, 0.09 * S, 0.01 * S, 1, 2.4), matBrass);
        miniStem.position.set(-L.riserX, L.headerY + 0.04 * S, L.rHeader + 0.01 * S);
        animGroup.add(miniWheel, miniSpoke, miniStem);
        miniRimGeo.dispose();
        miniSpokeGeo.dispose();
    }

    // 11. Optional Asymmetric Brass Steam Relief Whistle Stack (hasReliefStack structure knob)
    if (hasReliefStack) {
        const stackPts = [
            [0, 0],
            [0.068 * S, 0],
            [0.068 * S, 0.06 * S],
            [0.052 * S, 0.09 * S],
            [0.052 * S, 0.24 * S],
            [0.074 * S, 0.26 * S],
            [0.074 * S, 0.30 * S],
            [0.058 * S, 0.32 * S],
            [0.058 * S, 0.44 * S],
            [0.078 * S, 0.47 * S],
            [0.042 * S, 0.50 * S],
            [0, 0.50 * S]
        ];
        const stackGeo = bakeConvexEdgeHighlight(makeLatheProfile(stackPts, 14));
        const reliefStack = markNamedPart(makeMesh('manifold_relief_stack', stackGeo, matBrass));
        reliefStack.position.set(L.riserX, L.headerY + L.rHeader * 0.82 + 0.28 * S, 0);
        animGroup.add(reliefStack);
        stackGeo.dispose();

        const bypassPts = [
            [L.riserX, L.headerY + 0.42 * S, -0.02 * S],
            [L.riserX + 0.16 * S, L.headerY + 0.46 * S, -0.14 * S],
            [L.riserX + 0.16 * S, L.headerY + 0.12 * S, -0.14 * S],
            [L.riserX, L.headerY + 0.06 * S, -0.04 * S]
        ];
        const bypassLoop = makeMesh('manifold_bypass_loop', makeTaperedTube(bypassPts, 0.028 * S, 16, 8), matCopper);
        animGroup.add(bypassLoop);
    }

    // 12. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.headerY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.headerY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseSlab, { name: 'col_manifold_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([headerDrum, gearbox, centerRiser], { name: 'col_manifold_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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