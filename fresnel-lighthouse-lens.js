// Asset: fresnel_lighthouse_lens | Pack: steampunk | OpenPoly3D V1.0 Recipe
// First-order rotating Fresnel lighthouse lens with brass clockwork drive, bullseye dioptric drum, and catadioptric crown.

export const meta = {
    id: 'fresnel_lighthouse_lens',
    name: 'Fresnel Lighthouse Lens',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'beacon_light'],
    sceneTags: ['lighthouse', 'fresnel', 'lens', 'beacon', 'brass', 'clockwork', 'maritime', 'steampunk', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'maritime_brass', options: ['maritime_brass', 'verdigris_copper', 'cast_iron_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bullseyeFaces: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasClockworkDrive: { type: 'boolean', group: 'structure', default: true },
        hasCopperDome: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'First-Order Brass Beacon',
            values: { colorway: 'maritime_brass', accentColor: '', bullseyeFaces: 6, hasClockworkDrive: true, hasCopperDome: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Fourth-Order Harbor Lens',
            values: { colorway: 'cast_iron_navy', accentColor: '', bullseyeFaces: 4, hasClockworkDrive: false, hasCopperDome: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Hyper-Radial Grand Lens',
            values: { colorway: 'verdigris_copper', accentColor: '', bullseyeFaces: 8, hasClockworkDrive: true, hasCopperDome: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Storm Beacon',
            values: { colorway: 'maritime_brass', accentColor: '#FF9E2C', bullseyeFaces: 6, hasClockworkDrive: true, hasCopperDome: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Catadioptric Crown',
            values: { colorway: 'cast_iron_navy', accentColor: '#00E5FF', bullseyeFaces: 8, hasClockworkDrive: false, hasCopperDome: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['maritime_foghorn_compressor', 'clockwork_harbor_orrery', 'brass_barometer_console', 'steam_lantern_winch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['maritime_brass', 'verdigris_copper', 'cast_iron_navy'], 'maritime_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bullseyeFaces = clampInt(options.bullseyeFaces, 4, 8, 6);
    const hasClockworkDrive = options.hasClockworkDrive !== undefined ? Boolean(options.hasClockworkDrive) : true;
    const hasCopperDome = options.hasCopperDome !== undefined ? Boolean(options.hasCopperDome) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bullseyeFaces, hasClockworkDrive, hasCopperDome, nightMode, scale: S });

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
        maritime_brass: {
            iron: '#363D47',
            brass: '#D4A24C',
            copper: '#B86B43',
            stone: '#6B727D',
            glass: '#9CE0F7',
            glow: '#FF9E2C'
        },
        verdigris_copper: {
            iron: '#2F3D3B',
            brass: '#C9A45A',
            copper: '#4B8E7A',
            stone: '#5E666B',
            glass: '#A8EFE0',
            glow: '#FFD166'
        },
        cast_iron_navy: {
            iron: '#2A3648',
            brass: '#C6B48A',
            copper: '#4D5C6E',
            stone: '#4F5661',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.maritime_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bullseyeFaces,
        hasClockworkDrive,
        hasCopperDome,
        plinthH: 0.16 * S,
        rPlinth: 0.72 * S,
        pedestalH: 0.82 * S,
        rPedestalBase: 0.50 * S,
        rPedestalWaist: 0.34 * S,
        rTable: 0.58 * S,
        tableTopY: 0.98 * S,
        rDrum: 0.49 * S,
        drumH: 1.06 * S,
        rCrown: 0.44 * S,
        domeH: 0.42 * S,
        rGear: 0.17 * S,
        driveX: 0.54 * S,
        driveY: 0.50 * S,
        driveZ: 0.04 * S
    });

    const matStone = makeMat('mat_lens_plinth', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_lens_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.44,
        metalness: 0.48,
        hdrMetalness: 0.82,
        microKind: 'panel_lines'
    });
    const matBrassStatic = makeMat('mat_lens_brass_static', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBrassRotor = makeMat('mat_lens_brass_rotor', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matBrassGear = makeMat('mat_lens_brass_gear', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matCopper = makeMat('mat_lens_copper', 'secondary_trim', {
        color: pal.copper,
        roughness: 0.30,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoAxis: 'radial_y'
    });
    const matGlassPrism = makeMat('mat_lens_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.08,
        metalness: 0.16,
        transparent: true,
        opacity: 0.74,
        depthWrite: false,
        aoAxis: 'radial_y',
        renderOrder: 6
    });
    const matBeaconCore = makeMat('mat_lens_beacon_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.10,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.40,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_lens_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2216';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E0B562';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F5DCA0';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FIRST ORDER FRESNEL', w * 0.5, h * 0.38, w - 56);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('CATADIOPTRIC · 1884', w * 0.5, h * 0.68, w - 64);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.45 });

    const matGauge = makeCanvasDecal('mat_lens_rpm_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F6EEDB';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2B2620';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx2d.lineWidth = i % 3 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.32, h * 0.5 + Math.sin(a) * h * 0.32);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.41, h * 0.5 + Math.sin(a) * h * 0.41);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2B2620';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', w * 0.5, h * 0.72, w * 0.5);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#2B2620';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.16,
        metalness: 0.05,
        dayEmissive: '#FFF2D6',
        dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.maritime_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lens_plinth) matByName.mat_lens_plinth.color.set(p.stone);
        if (matByName.mat_lens_iron) matByName.mat_lens_iron.color.set(p.iron);
        if (matByName.mat_lens_brass_static) matByName.mat_lens_brass_static.color.set(p.brass);
        if (matByName.mat_lens_brass_rotor) matByName.mat_lens_brass_rotor.color.set(p.brass);
        if (matByName.mat_lens_brass_gear) matByName.mat_lens_brass_gear.color.set(p.brass);
        if (matByName.mat_lens_copper) matByName.mat_lens_copper.color.set(p.copper);
        if (matByName.mat_lens_glass) matByName.mat_lens_glass.color.set(p.glass);
        if (matByName.mat_lens_beacon_core) {
            matByName.mat_lens_beacon_core.color.set(g);
            setDayEmissive(matByName.mat_lens_beacon_core, g, 0.40);
            setNightEmissive(matByName.mat_lens_beacon_core, g, 1.65);
        }
        if (matByName.mat_lens_rpm_gauge) {
            setNightEmissive(matByName.mat_lens_rpm_gauge, g, 0.65);
        }
    });

    // ---- 1. Static Stone Plinth & Cast-Iron Pedestal ----
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.62],
        [L.rPlinth * 0.92, L.plinthH],
        [0, L.plinthH]
    ], 8));
    const plinth = markNamedPart(makeMesh('lens_stone_plinth', plinthGeo, matStone));
    animGroup.add(plinth);
    plinthGeo.dispose();

    const anchorBoltGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.036 * S, 0.032 * S],
        [0.022 * S, 0.044 * S],
        [0, 0.044 * S]
    ], 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const bolt = makeMesh(`lens_plinth_bolt_${i + 1}`, anchorBoltGeo, matBrassStatic);
        bolt.position.set(Math.cos(ang) * L.rPlinth * 0.80, L.plinthH - 0.008 * S, Math.sin(ang) * L.rPlinth * 0.80);
        animGroup.add(bolt);
    }
    anchorBoltGeo.dispose();

    const pedSeg = lodSeg(20, 12);
    const pedestalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.015 * S],
        [L.rPedestalBase, L.plinthH - 0.015 * S],
        [L.rPedestalBase, L.plinthH + 0.08 * S],
        [L.rPedestalWaist * 1.15, L.plinthH + 0.16 * S],
        [L.rPedestalWaist, L.plinthH + 0.34 * S],
        [L.rPedestalWaist * 1.04, L.plinthH + 0.56 * S],
        [L.rTable * 0.90, L.tableTopY - 0.12 * S],
        [L.rTable, L.tableTopY - 0.06 * S],
        [L.rTable, L.tableTopY],
        [L.rTable * 0.78, L.tableTopY],
        [L.rTable * 0.74, L.tableTopY - 0.03 * S],
        [0, L.tableTopY - 0.03 * S]
    ], pedSeg));
    const pedestal = markNamedPart(makeMesh('lens_cast_iron_pedestal', pedestalGeo, matIron));
    animGroup.add(pedestal);
    pedestalGeo.dispose();

    const trackRingGeo = new THREE.TorusGeometry(L.rTable * 0.88, 0.026 * S, 8, lodSeg(24, 14));
    trackRingGeo.rotateX(Math.PI * 0.5);
    const trackRing = markNamedPart(makeMesh('lens_mercury_track_ring', trackRingGeo, matBrassStatic));
    trackRing.position.set(0, L.tableTopY - 0.004 * S, 0);
    animGroup.add(trackRing);
    trackRingGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.52 * S, 0.19 * S, 0.018 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rib = makeMesh(`lens_pedestal_buttress_${i + 1}`, buttressGeo, matIron);
        rib.position.set(Math.sin(ang) * L.rPedestalWaist * 1.18, L.plinthH + 0.34 * S, Math.cos(ang) * L.rPedestalWaist * 1.18);
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    buttressGeo.dispose();

    const hatchPanel = markNamedPart(makeMesh(
        'lens_service_hatch',
        makeRecessedPanel(0.28 * S, 0.34 * S, 0.07 * S, 0.034 * S, 0.028 * S, 0.010 * S, { upAxis: '+z' }),
        matIron
    ));
    hatchPanel.position.set(0, L.plinthH + 0.36 * S, L.rPedestalWaist + 0.018 * S);
    animGroup.add(hatchPanel);

    const hatchLatch = makeMesh('lens_hatch_latch', makeRoundedBox(0.036 * S, 0.095 * S, 0.032 * S, 0.008 * S, 1, 2.5), matBrassStatic);
    hatchLatch.position.set(0.085 * S, L.plinthH + 0.36 * S, L.rPedestalWaist + 0.056 * S);
    animGroup.add(hatchLatch);

    const plaqueBase = makeMesh('lens_plaque_plate', makeRoundedBox(0.32 * S, 0.14 * S, 0.032 * S, 0.008 * S, 1, 2.4), matBrassStatic);
    plaqueBase.position.set(0, L.plinthH + 0.66 * S, L.rPedestalWaist + 0.072 * S);
    animGroup.add(plaqueBase);
    mountSurfaceDecal('lens_nameplate_decal', plaqueBase, matPlaque, [0.28 * S, 0.115 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const pipeFlangeGeo = makeLatheProfile([
        [0.055 * S, 0],
        [0.105 * S, 0],
        [0.105 * S, 0.028 * S],
        [0.078 * S, 0.028 * S],
        [0.078 * S, 0.12 * S],
        [0.055 * S, 0.12 * S]
    ], 12);
    const portAFlange = makeMesh('lens_oil_intake_flange', pipeFlangeGeo, matIron);
    portAFlange.rotation.z = Math.PI * 0.5;
    portAFlange.position.set(-L.rPedestalWaist - 0.04 * S, L.plinthH + 0.28 * S, 0);
    animGroup.add(portAFlange);

    const portBFlange = makeMesh('lens_exhaust_flange', pipeFlangeGeo, matIron);
    portBFlange.rotation.x = -Math.PI * 0.5;
    portBFlange.position.set(0, L.plinthH + 0.28 * S, -L.rPedestalWaist - 0.04 * S);
    animGroup.add(portBFlange);
    pipeFlangeGeo.dispose();

    const rearVentPanel = makeMesh(
        'lens_rear_vent_panel',
        makeRecessedPanel(0.24 * S, 0.26 * S, 0.06 * S, 0.030 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' }),
        matIron
    );
    rearVentPanel.position.set(0, L.plinthH + 0.56 * S, -L.rPedestalWaist - 0.025 * S);
    animGroup.add(rearVentPanel);

    // ---- 2. Optional Side-Mounted Clockwork Rotation Drive (Outside 360° Rotor Sweep) ----
    if (L.hasClockworkDrive) {
        const driveBox = markNamedPart(makeMesh(
            'lens_clockwork_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.38 * S, 0.30 * S, 0.026 * S, 2, 2.5)),
            matIron
        ));
        driveBox.position.set(L.driveX, L.driveY, L.driveZ);
        animGroup.add(driveBox);

        const driveLeg = makeMesh('lens_clockwork_support', makeRoundedBox(0.22 * S, 0.34 * S, 0.22 * S, 0.020 * S, 1, 2.5), matIron);
        driveLeg.position.set(L.driveX, L.plinthH + 0.16 * S, L.driveZ);
        animGroup.add(driveLeg);

        const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.driveX, L.driveY + 0.03 * S, L.driveZ + 0.195 * S], {
            role: 'clockwork_gear',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.45), 0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
        gearPivot.add(markNamedPart(makeMesh('lens_clockwork_gear', cogGeo, matBrassGear)));
        cogGeo.dispose();

        const gearHubGeo = makeLatheProfile([
            [0, -0.045 * S],
            [0.058 * S, -0.045 * S],
            [0.058 * S, 0.045 * S],
            [0, 0.045 * S]
        ], 10);
        gearHubGeo.rotateX(Math.PI * 0.5);
        gearPivot.add(makeMesh('lens_clockwork_hub', gearHubGeo, matIron));
        gearHubGeo.dispose();

        const gaugeCapGeo = makeLatheProfile([
            [0, 0],
            [0.095 * S, 0],
            [0.095 * S, 0.036 * S],
            [0.088 * S, 0.044 * S],
            [0, 0.044 * S]
        ], 16);
        const gaugeHousing = makeMesh('lens_gauge_body', gaugeCapGeo, matBrassStatic);
        gaugeHousing.rotation.z = -Math.PI * 0.5;
        gaugeHousing.position.set(L.driveX + 0.15 * S, L.driveY + 0.06 * S, L.driveZ);
        animGroup.add(gaugeHousing);
        gaugeCapGeo.dispose();

        mountSurfaceDecal('lens_rpm_gauge_decal', gaugeHousing, matGauge, [0.155 * S, 0.155 * S], {
            face: '+x',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });

        const conduitGeo = makeTaperedTube([
            [L.driveX, L.driveY + 0.16 * S, L.driveZ],
            [L.driveX - 0.04 * S, L.tableTopY - 0.12 * S, L.driveZ],
            [L.rTable * 0.72, L.tableTopY - 0.06 * S, L.driveZ]
        ], 0.026 * S, 12, 8);
        animGroup.add(makeMesh('lens_drive_conduit', conduitGeo, matCopper));
        conduitGeo.dispose();

        const crankArm = makeMesh('lens_winding_crank_arm', makeRoundedBox(0.036 * S, 0.16 * S, 0.028 * S, 0.008 * S, 1, 2.5), matBrassStatic);
        crankArm.position.set(L.driveX, L.driveY - 0.04 * S, L.driveZ - 0.175 * S);
        animGroup.add(crankArm);

        const crankGrip = makeMesh('lens_winding_crank_grip', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.09 * S], [0, 0.09 * S]], 8), matCopper);
        crankGrip.rotation.x = -Math.PI * 0.5;
        crankGrip.position.set(L.driveX, L.driveY - 0.10 * S, L.driveZ - 0.18 * S);
        animGroup.add(crankGrip);
    }

    // ---- 3. Rotating Fresnel Lens Drum (rotor_pivot, Y-Axis Spin) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.tableTopY, 0], {
        role: 'fresnel_lens_rotor',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const chariotCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(24, L.rDrum * 1.08, L.rDrum * 0.98, 0.48), 0.065 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    const chariotGear = markNamedPart(makeMesh('lens_chariot_gear_ring', chariotCogGeo, matBrassRotor));
    chariotGear.position.set(0, 0.042 * S, 0);
    rotorPivot.add(chariotGear);
    chariotCogGeo.dispose();

    const rollerGeo = makeLatheProfile([
        [0, -0.022 * S],
        [0.038 * S, -0.022 * S],
        [0.038 * S, 0.022 * S],
        [0, 0.022 * S]
    ], 10);
    rollerGeo.rotateZ(Math.PI * 0.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const roller = makeMesh(`lens_chariot_roller_${i + 1}`, rollerGeo, matBrassRotor);
        roller.position.set(Math.cos(ang) * L.rTable * 0.86, 0.022 * S, Math.sin(ang) * L.rTable * 0.86);
        roller.rotation.y = -ang;
        rotorPivot.add(roller);
    }
    rollerGeo.dispose();

    const burnerBaseGeo = makeLatheProfile([
        [0, 0.04 * S],
        [0.18 * S, 0.04 * S],
        [0.15 * S, 0.14 * S],
        [0.09 * S, 0.24 * S],
        [0.11 * S, 0.36 * S],
        [0.08 * S, 0.42 * S],
        [0, 0.42 * S]
    ], 14);
    const burnerBase = markNamedPart(makeMesh('lens_lamp_burner_base', burnerBaseGeo, matBrassRotor));
    rotorPivot.add(burnerBase);
    burnerBaseGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, 0.54 * S, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));
    const mantleGeo = makeLatheProfile([
        [0, -0.14 * S],
        [0.075 * S, -0.11 * S],
        [0.105 * S, 0],
        [0.085 * S, 0.13 * S],
        [0.035 * S, 0.21 * S],
        [0, 0.23 * S]
    ], 14);
    corePivot.add(markNamedPart(makeMesh('lens_incandescent_mantle', mantleGeo, matBeaconCore, false)));
    mantleGeo.dispose();

    const glassTierSeg = lodSeg(24, 14);
    const lowerPrismTiers = [
        { y0: 0.08 * S, y1: 0.17 * S, rIn: L.rDrum * 0.90, rOut: L.rDrum * 0.99 },
        { y0: 0.18 * S, y1: 0.27 * S, rIn: L.rDrum * 0.92, rOut: L.rDrum * 1.01 }
    ];
    lowerPrismTiers.forEach((t, idx) => {
        const g = makeLatheProfile([
            [t.rIn, t.y0],
            [t.rOut, t.y0 + 0.015 * S],
            [t.rOut, t.y1],
            [t.rIn, t.y1],
            [t.rIn, t.y0]
        ], glassTierSeg);
        rotorPivot.add(makeMesh(`lens_lower_catadioptric_ring_${idx + 1}`, g, matGlassPrism, false));
        g.dispose();
    });

    const upperPrismTiers = [
        { y0: 0.80 * S, y1: 0.89 * S, rIn: L.rDrum * 0.88, rOut: L.rDrum * 0.98 },
        { y0: 0.90 * S, y1: 0.99 * S, rIn: L.rCrown * 0.88, rOut: L.rCrown * 0.99 }
    ];
    upperPrismTiers.forEach((t, idx) => {
        const g = makeLatheProfile([
            [t.rIn, t.y0],
            [t.rOut, t.y0],
            [t.rOut, t.y1 - 0.015 * S],
            [t.rIn, t.y1],
            [t.rIn, t.y0]
        ], glassTierSeg);
        rotorPivot.add(makeMesh(`lens_upper_catadioptric_ring_${idx + 1}`, g, matGlassPrism, false));
        g.dispose();
    });

    const beltHoopGeo = new THREE.TorusGeometry(L.rDrum * 1.01, 0.020 * S, 8, glassTierSeg);
    beltHoopGeo.rotateX(Math.PI * 0.5);
    const lowerBeltHoop = makeMesh('lens_lower_belt_hoop', beltHoopGeo, matBrassRotor);
    lowerBeltHoop.position.set(0, 0.285 * S, 0);
    const upperBeltHoop = makeMesh('lens_upper_belt_hoop', beltHoopGeo, matBrassRotor);
    upperBeltHoop.position.set(0, 0.79 * S, 0);
    rotorPivot.add(lowerBeltHoop, upperBeltHoop);
    beltHoopGeo.dispose();

    const chordW = 2 * L.rDrum * Math.sin(Math.PI / L.bullseyeFaces);
    const rBullseyeOuter = Math.min(0.21 * S, chordW * 0.42);
    const bullseyeY = 0.54 * S;

    const bullseyeLensGeo = makeLatheProfile([
        [0, -0.02 * S],
        [rBullseyeOuter * 0.54, -0.02 * S],
        [rBullseyeOuter * 0.56, 0.025 * S],
        [rBullseyeOuter * 0.36, 0.068 * S],
        [0, 0.082 * S]
    ], 14);
    bullseyeLensGeo.rotateX(Math.PI * 0.5);

    const bullseyeBezelGeo = new THREE.TorusGeometry(rBullseyeOuter * 0.56, 0.016 * S, 7, 16);
    const dioptricRing1Geo = new THREE.TorusGeometry(rBullseyeOuter * 0.78, 0.024 * S, 7, 18);
    const dioptricRing2Geo = new THREE.TorusGeometry(rBullseyeOuter * 0.99, 0.022 * S, 7, 20);
    const outerFrameRingGeo = new THREE.TorusGeometry(rBullseyeOuter * 1.06, 0.014 * S, 6, 18);

    for (let i = 0; i < L.bullseyeFaces; i++) {
        const ribAng = (i / L.bullseyeFaces) * Math.PI * 2;
        const pBot = [Math.sin(ribAng) * L.rDrum * 1.01, 0.06 * S, Math.cos(ribAng) * L.rDrum * 1.01];
        const pMid = [Math.sin(ribAng) * L.rDrum * 1.03, bullseyeY, Math.cos(ribAng) * L.rDrum * 1.03];
        const pTop = [Math.sin(ribAng) * L.rCrown * 0.99, L.drumH, Math.cos(ribAng) * L.rCrown * 0.99];
        const astragalGeo = makeTaperedTube([pBot, pMid, pTop], 0.022 * S, 10, 6);
        rotorPivot.add(makeMesh(`lens_astragal_rib_${i + 1}`, astragalGeo, matBrassRotor));
        astragalGeo.dispose();

        const faceAng = ((i + 0.5) / L.bullseyeFaces) * Math.PI * 2;
        const apothem = L.rDrum * Math.cos(Math.PI / L.bullseyeFaces) + 0.01 * S;
        const fx = Math.sin(faceAng) * apothem;
        const fz = Math.cos(faceAng) * apothem;

        const bullseye = makeMesh(`lens_bullseye_glass_${i + 1}`, bullseyeLensGeo, matGlassPrism, false);
        bullseye.position.set(fx, bullseyeY, fz);
        bullseye.rotation.y = faceAng;
        rotorPivot.add(bullseye);

        const bezel = makeMesh(`lens_bullseye_bezel_${i + 1}`, bullseyeBezelGeo, matBrassRotor);
        bezel.position.set(fx, bullseyeY, fz);
        bezel.rotation.y = faceAng;
        rotorPivot.add(bezel);

        const ring1 = makeMesh(`lens_dioptric_ring1_${i + 1}`, dioptricRing1Geo, matGlassPrism, false);
        ring1.position.set(fx, bullseyeY, fz);
        ring1.rotation.y = faceAng;
        rotorPivot.add(ring1);

        const ring2 = makeMesh(`lens_dioptric_ring2_${i + 1}`, dioptricRing2Geo, matGlassPrism, false);
        ring2.position.set(fx, bullseyeY, fz);
        ring2.rotation.y = faceAng;
        rotorPivot.add(ring2);

        const frameRing = makeMesh(`lens_dioptric_frame_${i + 1}`, outerFrameRingGeo, matBrassRotor);
        frameRing.position.set(fx, bullseyeY, fz);
        frameRing.rotation.y = faceAng;
        rotorPivot.add(frameRing);
    }
    bullseyeLensGeo.dispose();
    bullseyeBezelGeo.dispose();
    dioptricRing1Geo.dispose();
    dioptricRing2Geo.dispose();
    outerFrameRingGeo.dispose();

    const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCrown * 0.78, L.drumH - 0.04 * S],
        [L.rCrown * 1.04, L.drumH - 0.04 * S],
        [L.rCrown * 1.04, L.drumH + 0.05 * S],
        [L.rCrown * 0.80, L.drumH + 0.05 * S],
        [L.rCrown * 0.78, L.drumH - 0.04 * S]
    ], glassTierSeg));
    rotorPivot.add(markNamedPart(makeMesh('lens_crown_collar', crownCollarGeo, matBrassRotor)));
    crownCollarGeo.dispose();

    // ---- 4. Upper Copper Ventilator Dome OR Open Spider Flue ----
    if (L.hasCopperDome) {
        const domeGeo = makeLatheProfile([
            [0, L.drumH + 0.03 * S],
            [L.rCrown * 0.94, L.drumH + 0.03 * S],
            [L.rCrown * 0.86, L.drumH + 0.14 * S],
            [L.rCrown * 0.62, L.drumH + 0.26 * S],
            [L.rCrown * 0.24, L.drumH + 0.34 * S],
            [0.055 * S, L.drumH + 0.37 * S],
            [0.055 * S, L.drumH + L.domeH],
            [0, L.drumH + L.domeH]
        ], lodSeg(20, 12));
        rotorPivot.add(markNamedPart(makeMesh('lens_copper_dome', domeGeo, matCopper)));
        domeGeo.dispose();

        const finialBall = makeMesh('lens_dome_finial_ball', new THREE.SphereGeometry(0.072 * S, 12, 10), matBrassRotor);
        finialBall.position.set(0, L.drumH + L.domeH + 0.045 * S, 0);
        rotorPivot.add(finialBall);

        const spireGeo = makeLatheProfile([
            [0, 0],
            [0.024 * S, 0],
            [0.008 * S, 0.16 * S],
            [0, 0.18 * S]
        ], 8);
        const spire = makeMesh('lens_dome_spire', spireGeo, matBrassRotor);
        spire.position.set(0, L.drumH + L.domeH + 0.095 * S, 0);
        rotorPivot.add(spire);
        spireGeo.dispose();

        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const ribGeo = makeTaperedTube([
                [Math.cos(a) * L.rCrown * 0.95, L.drumH + 0.04 * S, Math.sin(a) * L.rCrown * 0.95],
                [Math.cos(a) * L.rCrown * 0.68, L.drumH + 0.24 * S, Math.sin(a) * L.rCrown * 0.68],
                [Math.cos(a) * 0.07 * S, L.drumH + 0.37 * S, Math.sin(a) * 0.07 * S]
            ], 0.015 * S, 8, 6);
            rotorPivot.add(makeMesh(`lens_dome_rib_${i + 1}`, ribGeo, matBrassRotor));
            ribGeo.dispose();
        }
    } else {
        const flueGeo = makeLatheProfile([
            [0.075 * S, L.drumH - 0.04 * S],
            [0.115 * S, L.drumH - 0.04 * S],
            [0.115 * S, L.drumH + 0.20 * S],
            [0.145 * S, L.drumH + 0.23 * S],
            [0.075 * S, L.drumH + 0.23 * S],
            [0.075 * S, L.drumH - 0.04 * S]
        ], 14);
        rotorPivot.add(markNamedPart(makeMesh('lens_open_chimney_flue', flueGeo, matCopper)));
        flueGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2;
            makeStrutBetween(
                `lens_spider_strut_${i + 1}`,
                [Math.cos(a) * L.rCrown * 0.92, L.drumH + 0.02 * S, Math.sin(a) * L.rCrown * 0.92],
                [Math.cos(a) * 0.095 * S, L.drumH + 0.06 * S, Math.sin(a) * 0.095 * S],
                0.018 * S,
                matBrassRotor,
                { parent: rotorPivot, embed: 0.015 * S }
            );
        }
    }

    // ---- 5. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.rPedestalWaist - 0.16 * S, L.plinthH + 0.28 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.plinthH + 0.28 * S, -L.rPedestalWaist - 0.16 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });

    addAutoCollider([plinth, pedestal], { name: 'col_lens_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_lens_rotor_drum', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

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