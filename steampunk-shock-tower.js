// Asset: steampunk_shock_tower | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'steampunk_shock_tower',
    name: 'Steampunk Shock Tower',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'tesla_emitter', 'pipe_ports'],
    sceneTags: ['steampunk', 'shock_tower', 'tesla_coil', 'machinery', 'turret', 'brass', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_brass', options: ['royal_brass', 'copper_verdigris', 'iron_coal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilTiers: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        capacitorCount: { type: 'number', group: 'proportion', default: 4, min: 2, max: 6, step: 2 },
        hasArcShields: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Brass Tesla', values: { colorway: 'royal_brass', accentColor: '', coilTiers: 3, capacitorCount: 4, hasArcShields: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Tier Coil', values: { colorway: 'iron_coal', accentColor: '', coilTiers: 2, capacitorCount: 2, hasArcShields: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Verdigris Spire', values: { colorway: 'copper_verdigris', accentColor: '', coilTiers: 4, capacitorCount: 6, hasArcShields: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Overcharged Night Arc', values: { colorway: 'royal_brass', accentColor: '#00E5FF', coilTiers: 3, capacitorCount: 6, hasArcShields: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Spire Condenser', values: { colorway: 'copper_verdigris', accentColor: '#FF9E2C', coilTiers: 4, capacitorCount: 2, hasArcShields: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['steampunk_aether_generator', 'steampunk_clockwork_turret', 'steampunk_steam_boiler', 'steampunk_brass_conduit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_brass', 'copper_verdigris', 'iron_coal'], 'royal_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilTiers = clampInt(options.coilTiers, 2, 4, 3);
    const capacitorCount = clampInt(options.capacitorCount, 2, 6, 4);
    const hasArcShields = options.hasArcShields !== undefined ? Boolean(options.hasArcShields) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilTiers, capacitorCount, hasArcShields, nightMode, scale: S });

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
        royal_brass: {
            stone: '#585F6B',
            iron: '#363D47',
            brass: '#D4A24C',
            copper: '#B86B43',
            glow: '#00E5FF',
            plate: '#232830'
        },
        copper_verdigris: {
            stone: '#5E6668',
            iron: '#2F4849',
            brass: '#C99752',
            copper: '#4F9D8C',
            glow: '#38F2C6',
            plate: '#1E2D2E'
        },
        iron_coal: {
            stone: '#4D525B',
            iron: '#2B3038',
            brass: '#B8A88A',
            copper: '#8C5239',
            glow: '#FF9E2C',
            plate: '#1C2026'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierStep = 0.27 * S;
    const plinthH = 0.22 * S;
    const bedH = 0.14 * S;
    const boilerH = 1.18 * S;
    const deckY = plinthH + bedH + boilerH;
    const spireBaseY = deckY + 0.12 * S;
    const spireH = (0.34 + coilTiers * 0.27) * S;
    const rotorY = spireBaseY + spireH + 0.18 * S;

    const L = strictLayout({
        S,
        coilTiers,
        capacitorCount,
        hasArcShields,
        rPlinth: 1.24 * S,
        plinthH,
        rBed: 1.02 * S,
        bedH,
        rBoilerBot: 0.66 * S,
        rBoilerTop: 0.54 * S,
        boilerH,
        boilerBaseY: plinthH + bedH,
        boilerMidY: plinthH + bedH + boilerH * 0.5,
        deckY,
        spireBaseY,
        spireH,
        tierStep,
        rCoilCore: 0.22 * S,
        rGear: 0.26 * S,
        rJar: 0.13 * S,
        jarH: 0.56 * S,
        rotorY,
        rOrb: 0.22 * S
    });

    const matStone = makeMat('mat_shock_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matIron = makeMat('mat_shock_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.42,
        metalness: 0.48,
        hdrMetalness: 0.84,
        microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_shock_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92
    });
    const matBrassRotor = makeMat('mat_shock_brass_rotor', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matIronRotor = makeMat('mat_shock_iron_rotor', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.40,
        metalness: 0.50,
        hdrMetalness: 0.86,
        aoAxis: 'radial_y'
    });
    const matGearZ = makeMat('mat_shock_gear_z', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matCopper = makeMat('mat_shock_copper', 'secondary_trim', {
        color: pal.copper,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_shock_glass', 'glass_clear', {
        color: '#AEE8F8',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matCore = makeMat('mat_shock_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.4, pulseAmpRange: [0.82, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shock_stone) matByName.mat_shock_stone.color.set(p.stone);
        if (matByName.mat_shock_iron) matByName.mat_shock_iron.color.set(p.iron);
        if (matByName.mat_shock_iron_rotor) matByName.mat_shock_iron_rotor.color.set(p.iron);
        if (matByName.mat_shock_brass) matByName.mat_shock_brass.color.set(p.brass);
        if (matByName.mat_shock_brass_rotor) matByName.mat_shock_brass_rotor.color.set(p.brass);
        if (matByName.mat_shock_gear_z) matByName.mat_shock_gear_z.color.set(p.brass);
        if (matByName.mat_shock_copper) matByName.mat_shock_copper.color.set(p.copper);
        if (matByName.mat_shock_core) {
            matByName.mat_shock_core.color.set(g);
            setDayEmissive(matByName.mat_shock_core, g, 0.35);
            setNightEmissive(matByName.mat_shock_core, g, 1.55);
        }
    });

    // ---- 1. Grounded Octagonal Plinth & Cast-Iron Bedplate ----
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth * 0.94, L.plinthH],
        [0, L.plinthH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('tower_stone_plinth', plinthGeo, matStone));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);

    const bedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.015 * S],
        [L.rBed, L.plinthH - 0.015 * S],
        [L.rBed, L.plinthH + L.bedH * 0.76],
        [L.rBed * 0.92, L.plinthH + L.bedH],
        [0, L.plinthH + L.bedH]
    ], 16));
    const bedMesh = markNamedPart(makeMesh('tower_iron_bedplate', bedGeo, matIron));
    animGroup.add(bedMesh);

    const boltGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.068 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const bolt = makeMesh(`tower_plinth_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.sin(ang) * (L.rPlinth * 0.87), L.plinthH + 0.018 * S, Math.cos(ang) * (L.rPlinth * 0.87));
        bolt.rotation.y = ang;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // ---- 2. Central Tapered Riveted Boiler & Dynamo Drum ----
    const boilerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.boilerBaseY - 0.02 * S],
        [L.rBoilerBot * 1.06, L.boilerBaseY - 0.02 * S],
        [L.rBoilerBot * 1.06, L.boilerBaseY + 0.08 * S],
        [L.rBoilerBot, L.boilerBaseY + 0.12 * S],
        [L.rBoilerBot * 0.94, L.boilerBaseY + L.boilerH * 0.50],
        [L.rBoilerTop, L.deckY - 0.10 * S],
        [L.rBoilerTop * 1.08, L.deckY - 0.06 * S],
        [L.rBoilerTop * 1.08, L.deckY],
        [0, L.deckY]
    ], 18));
    const boilerMesh = markNamedPart(makeMesh('tower_boiler_drum', boilerGeo, matIron));
    animGroup.add(boilerMesh);

    const bandHeights = [L.boilerBaseY + 0.34 * S, L.boilerBaseY + 0.78 * S];
    for (const [bIdx, by] of bandHeights.entries()) {
        const t = (by - L.boilerBaseY) / L.boilerH;
        const rBand = L.rBoilerBot * (1 - t) + L.rBoilerTop * t + 0.016 * S;
        const bandGeo = new THREE.TorusGeometry(rBand, 0.026 * S, 8, 22);
        bandGeo.rotateX(Math.PI * 0.5);
        const band = makeMesh(`tower_brass_band_${bIdx + 1}`, bandGeo, matBrass);
        band.position.set(0, by, 0);
        animGroup.add(band);
        bandGeo.dispose();
    }

    // 4 heavy cast-iron buttresses bracing boiler to bedplate
    const buttressPts = [
        [-0.08 * S, 0],
        [0.32 * S, 0],
        [0.32 * S, 0.14 * S],
        [0.10 * S, 0.52 * S],
        [-0.08 * S, 0.52 * S]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.11 * S, 0.015 * S, { axis: 'x', bevelSegments: 2 }));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const fin = makeMesh(`tower_buttress_${i + 1}`, buttressGeo, matIron);
        fin.position.set(Math.sin(ang) * (L.rBoilerBot * 0.92), L.boilerBaseY - 0.015 * S, Math.cos(ang) * (L.rBoilerBot * 0.92));
        fin.rotation.y = ang;
        animGroup.add(fin);
    }
    buttressGeo.dispose();

    // ---- 3. Front (+Z) Recessed Control Housing, Circular Gauge & Nameplate ----
    const ctrlBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, 0.54 * S, 0.22 * S, 0.045 * S, 0.06 * S, 0.015 * S, { face: '+z' }));
    const ctrlBox = markNamedPart(makeMesh('tower_control_housing', ctrlBoxGeo, matIron));
    ctrlBox.position.set(0, L.boilerBaseY + 0.48 * S, L.rBoilerBot + 0.04 * S);
    animGroup.add(ctrlBox);

    const dialPlateGeo = makeLatheProfile([
        [0, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.036 * S],
        [0.128 * S, 0.048 * S],
        [0, 0.048 * S]
    ], 18);
    dialPlateGeo.rotateX(Math.PI * 0.5);
    const dialPlate = markNamedPart(makeMesh('tower_voltage_dial_body', dialPlateGeo, matBrass));
    dialPlate.position.set(0, L.boilerBaseY + 0.56 * S, L.rBoilerBot + 0.13 * S);
    animGroup.add(dialPlate);

    const matGauge = makeCanvasDecal('mat_shock_voltage_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5ECD8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2B2620';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let k = 0; k <= 8; k++) {
            const a = Math.PI * 0.75 + (k / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = k >= 6 ? '#C93B4B' : '#2B2620';
            ctx2d.lineWidth = k % 2 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2B2620';
        ctx2d.font = 'bold 26px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('KV', w * 0.5, h * 0.76, w * 0.42);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: '#FFF2CC',
        dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85
    });
    mountSurfaceDecal('tower_voltage_gauge_face', dialPlate, matGauge, [0.22 * S, 0.22 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    const gaugeRimGeo = new THREE.TorusGeometry(0.132 * S, 0.016 * S, 8, 20);
    const gaugeRim = makeMesh('tower_gauge_bezel', gaugeRimGeo, matBrass);
    gaugeRim.position.set(0, L.boilerBaseY + 0.56 * S, L.rBoilerBot + 0.175 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const nameplateGeo = makeRoundedBox(0.36 * S, 0.12 * S, 0.04 * S, 0.008 * S, 1, 2.5);
    const nameplate = makeMesh('tower_front_nameplate', nameplateGeo, matBrass);
    nameplate.position.set(0, L.boilerBaseY + 0.28 * S, L.rBoilerBot + 0.145 * S);
    animGroup.add(nameplate);

    const matPlaque = makeCanvasDecal('mat_shock_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.plate;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F5E4B8';
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV ARC', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 96, transparent: false });
    mountSurfaceDecal('tower_nameplate_decal', nameplate, matPlaque, [0.31 * S, 0.088 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // ---- 4. Side Flanged Steam Ports (-X / +X) & Rear Cooling Manifold (-Z) ----
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.155 * S, 0],
        [0.155 * S, 0.045 * S],
        [0.115 * S, 0.045 * S],
        [0.115 * S, 0.22 * S],
        [0.145 * S, 0.22 * S],
        [0.145 * S, 0.26 * S],
        [0, 0.26 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`tower_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matBrass));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rBoilerBot * 0.88), L.boilerBaseY + 0.36 * S, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const heatFinGeo = makeRoundedBox(0.055 * S, 0.72 * S, 0.16 * S, 0.012 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fx = (-0.21 + f * 0.14) * S;
        const fin = makeMesh(`tower_rear_heatsink_${f + 1}`, heatFinGeo, matIron);
        fin.position.set(fx, L.boilerMidY, -(L.rBoilerBot * 0.94));
        animGroup.add(fin);
    }
    heatFinGeo.dispose();

    // ---- 5. Asymmetric Hero Accent: Side Steam Condenser Tank (-X Rear-Right) ----
    const condX = -0.78 * S;
    const condZ = -0.34 * S;
    const condTankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.boilerBaseY - 0.015 * S],
        [0.19 * S, L.boilerBaseY - 0.015 * S],
        [0.21 * S, L.boilerBaseY + 0.08 * S],
        [0.21 * S, L.boilerBaseY + 0.72 * S],
        [0.15 * S, L.boilerBaseY + 0.84 * S],
        [0.06 * S, L.boilerBaseY + 0.90 * S],
        [0, L.boilerBaseY + 0.90 * S]
    ], 16));
    const condTank = markNamedPart(makeMesh('tower_steam_condenser', condTankGeo, matCopper));
    condTank.position.set(condX, 0, condZ);
    animGroup.add(condTank);

    const condPipeGeo = makeTaperedTube([
        [condX, L.boilerBaseY + 0.86 * S, condZ],
        [condX * 0.88, L.boilerBaseY + 1.04 * S, condZ * 0.72],
        [-L.rBoilerTop * 0.78, L.boilerBaseY + 1.02 * S, -0.18 * S]
    ], 0.042 * S, 12, 10);
    animGroup.add(makeMesh('tower_condenser_conduit', condPipeGeo, matBrass));

    const valveWheelGeo = new THREE.TorusGeometry(0.11 * S, 0.018 * S, 8, 16);
    const valveWheel = makeMesh('tower_condenser_valve', valveWheelGeo, matBrass);
    valveWheel.rotation.y = Math.PI * 0.5;
    valveWheel.position.set(condX - 0.22 * S, L.boilerBaseY + 0.52 * S, condZ);
    animGroup.add(valveWheel);
    valveWheelGeo.dispose();
    makeStrutBetween('tower_valve_stem', [condX - 0.14 * S, L.boilerBaseY + 0.52 * S, condZ], [condX - 0.22 * S, L.boilerBaseY + 0.52 * S, condZ], 0.022 * S, matIron, { parent: animGroup });

    // ---- 6. Front-Left Spinning Clockwork Flywheel Gear (gear_pivot, Z-axis) ----
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.46 * S, L.boilerBaseY + 0.78 * S, 0.56 * S], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gearAxleHousing = makeMesh('tower_gearbox_boss', makeRoundedBox(0.18 * S, 0.18 * S, 0.28 * S, 0.03 * S, 2, 2.5), matIron);
    gearAxleHousing.position.set(0.46 * S, L.boilerBaseY + 0.78 * S, 0.40 * S);
    animGroup.add(gearAxleHousing);

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.45), 0.075 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('tower_dynamo_gear', cogGeo, matGearZ)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.055 * S], [0.085 * S, -0.055 * S], [0.085 * S, 0.055 * S], [0, 0.055 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('tower_dynamo_gear_hub', gearHubGeo, matIron));
    gearHubGeo.dispose();

    // ---- 7. Radial Leyden Jar Capacitors (capacitorCount: 2, 4, or 6) ----
    const jarAngles = capacitorCount === 2
        ? [Math.PI * 0.28, -Math.PI * 0.28]
        : capacitorCount === 4
            ? [Math.PI * 0.24, -Math.PI * 0.24, Math.PI * 0.74, -Math.PI * 0.74]
            : [Math.PI * 0.20, -Math.PI * 0.20, Math.PI * 0.44, -Math.PI * 0.44, Math.PI * 0.78, -Math.PI * 0.78];

    const jarBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rJar * 1.18, 0],
        [L.rJar * 1.18, 0.08 * S],
        [L.rJar * 0.96, 0.11 * S],
        [0, 0.11 * S]
    ], 14);
    const jarCoreGeo = makeLatheProfile([
        [0, 0.09 * S],
        [L.rJar * 0.56, 0.09 * S],
        [L.rJar * 0.56, L.jarH - 0.10 * S],
        [0, L.jarH - 0.10 * S]
    ], 12);
    const jarGlassGeo = makeLatheProfile([
        [0, 0.09 * S],
        [L.rJar, 0.09 * S],
        [L.rJar, L.jarH - 0.08 * S],
        [L.rJar * 0.84, L.jarH - 0.02 * S],
        [0, L.jarH - 0.02 * S]
    ], 16);
    const jarCapGeo = makeLatheProfile([
        [0, L.jarH - 0.05 * S],
        [L.rJar * 1.10, L.jarH - 0.05 * S],
        [L.rJar * 1.10, L.jarH + 0.02 * S],
        [L.rJar * 0.65, L.jarH + 0.07 * S],
        [0, L.jarH + 0.07 * S]
    ], 14);

    for (const [jIdx, ang] of jarAngles.entries()) {
        const rad = L.rBed * 0.82;
        const jx = Math.sin(ang) * rad;
        const jz = Math.cos(ang) * rad;
        const jy = L.boilerBaseY - 0.015 * S;

        const jBase = makeMesh(`tower_jar_base_${jIdx + 1}`, jarBaseGeo, matBrass);
        jBase.position.set(jx, jy, jz);
        const jCore = makeMesh(`tower_jar_core_${jIdx + 1}`, jarCoreGeo, matCore, false);
        jCore.position.set(jx, jy, jz);
        const jGlass = makeMesh(`tower_jar_glass_${jIdx + 1}`, jarGlassGeo, matGlass, false);
        jGlass.position.set(jx, jy, jz);
        const jCap = makeMesh(`tower_jar_cap_${jIdx + 1}`, jarCapGeo, matBrass);
        jCap.position.set(jx, jy, jz);
        animGroup.add(jBase, jCore, jGlass, jCap);

        const busGeo = makeTaperedTube([
            [jx, jy + L.jarH + 0.05 * S, jz],
            [jx * 0.88, jy + L.jarH + 0.16 * S, jz * 0.88],
            [Math.sin(ang) * (L.rBoilerTop * 0.84), jy + L.jarH + 0.10 * S, Math.cos(ang) * (L.rBoilerTop * 0.84)]
        ], 0.024 * S, 10, 8);
        animGroup.add(makeMesh(`tower_jar_busbar_${jIdx + 1}`, busGeo, matCopper));
    }
    jarBaseGeo.dispose();
    jarCoreGeo.dispose();
    jarGlassGeo.dispose();
    jarCapGeo.dispose();

    // ---- 8. Upper Tesla Coil Spire (coilTiers: 2..4) ----
    const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.deckY - 0.02 * S],
        [L.rBoilerTop * 0.88, L.deckY - 0.02 * S],
        [L.rBoilerTop * 0.82, L.deckY + 0.12 * S],
        [L.rCoilCore * 1.45, L.deckY + 0.16 * S],
        [0, L.deckY + 0.16 * S]
    ], 16));
    const crownCollar = markNamedPart(makeMesh('tower_boiler_crown', crownCollarGeo, matBrass));
    animGroup.add(crownCollar);

    const spireCoreGeo = makeLatheProfile([
        [0, L.spireBaseY - 0.02 * S],
        [L.rCoilCore * 1.10, L.spireBaseY - 0.02 * S],
        [L.rCoilCore * 0.92, L.spireBaseY + L.spireH + 0.04 * S],
        [0, L.spireBaseY + L.spireH + 0.04 * S]
    ], 16);
    const spireCore = markNamedPart(makeMesh('tower_insulator_spire', spireCoreGeo, matStone));
    animGroup.add(spireCore);

    for (let t = 0; t < coilTiers; t++) {
        const ty = L.spireBaseY + 0.16 * S + t * L.tierStep;
        const rRing = (0.44 - t * 0.045) * S;
        const coilGeo = new THREE.TorusGeometry(rRing, 0.052 * S, 10, 22);
        coilGeo.rotateX(Math.PI * 0.5);
        const coilMesh = markNamedPart(makeMesh(`tower_induction_coil_${t + 1}`, coilGeo, matCopper));
        coilMesh.position.set(0, ty, 0);
        animGroup.add(coilMesh);
        coilGeo.dispose();

        const glowBandGeo = new THREE.TorusGeometry(L.rCoilCore * 1.06, 0.018 * S, 8, 18);
        glowBandGeo.rotateX(Math.PI * 0.5);
        const glowBand = makeMesh(`tower_coil_plasma_ring_${t + 1}`, glowBandGeo, matCore, false);
        glowBand.position.set(0, ty + 0.095 * S, 0);
        animGroup.add(glowBand);
        glowBandGeo.dispose();

        for (let s = 0; s < 3; s++) {
            const sa = (s / 3) * Math.PI * 2 + t * 0.52;
            makeStrutBetween(
                `tower_coil_brace_${t + 1}_${s + 1}`,
                [Math.sin(sa) * (L.rCoilCore * 0.85), ty, Math.cos(sa) * (L.rCoilCore * 0.85)],
                [Math.sin(sa) * (rRing - 0.02 * S), ty, Math.cos(sa) * (rRing - 0.02 * S)],
                0.022 * S,
                matBrass,
                { parent: animGroup }
            );
        }
    }

    // ---- 9. Rotating Top Shock Emitter Assembly (rotor_pivot, Y-axis, radial_y AO) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.22 * S],
        [0.24 * S, -0.22 * S],
        [0.34 * S, -0.10 * S],
        [0.30 * S, 0.04 * S],
        [0.16 * S, 0.08 * S],
        [0, 0.08 * S]
    ], 16));
    rotorPivot.add(markNamedPart(makeMesh('tower_emitter_hub', hubGeo, matIronRotor)));

    const crownRingGeo = new THREE.TorusGeometry(0.36 * S, 0.036 * S, 10, 22);
    crownRingGeo.rotateX(Math.PI * 0.5);
    const crownRing = makeMesh('tower_emitter_ring', crownRingGeo, matBrassRotor);
    crownRing.position.set(0, -0.06 * S, 0);
    rotorPivot.add(crownRing);
    crownRingGeo.dispose();

    // Central Energy Core Pivot (child of rotor_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, 0.24 * S, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const orbMesh = markNamedPart(makeMesh('tower_tesla_orb', new THREE.SphereGeometry(L.rOrb, 16, 12), matCore, false));
    corePivot.add(orbMesh);

    const orbCageGeo = new THREE.TorusGeometry(L.rOrb * 1.12, 0.020 * S, 8, 20);
    const cage1 = makeMesh('tower_orb_cage_1', orbCageGeo, matBrassRotor);
    const cage2 = makeMesh('tower_orb_cage_2', orbCageGeo, matBrassRotor);
    cage2.rotation.y = Math.PI * 0.5;
    corePivot.add(cage1, cage2);
    orbCageGeo.dispose();

    // 3 Radial Discharge Prongs + Optional Faraday Arc Shields & Electric Arcs
    const tipGeo = new THREE.SphereGeometry(0.052 * S, 10, 8);
    const shieldPts = [
        [0, -0.16 * S],
        [0.16 * S, -0.08 * S],
        [0.24 * S, 0.18 * S],
        [0.12 * S, 0.36 * S],
        [0.02 * S, 0.28 * S],
        [0.08 * S, 0.06 * S]
    ];
    const shieldGeo = hasArcShields
        ? bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.048 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }))
        : null;

    for (let p = 0; p < 3; p++) {
        const ang = (p / 3) * Math.PI * 2;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const prongGeo = makeTaperedTube([
            [s * 0.28 * S, -0.08 * S, c * 0.28 * S],
            [s * 0.50 * S, 0.06 * S, c * 0.50 * S],
            [s * 0.42 * S, 0.34 * S, c * 0.42 * S]
        ], [0.042 * S, 0.032 * S, 0.022 * S], 12, 8);
        rotorPivot.add(makeMesh(`tower_discharge_prong_${p + 1}`, prongGeo, matBrassRotor));

        const tip = makeMesh(`tower_prong_tip_${p + 1}`, tipGeo, matCore, false);
        tip.position.set(s * 0.42 * S, 0.36 * S, c * 0.42 * S);
        rotorPivot.add(tip);

        if (hasArcShields && shieldGeo) {
            const shield = makeMesh(`tower_arc_shield_${p + 1}`, shieldGeo, matBrassRotor);
            shield.position.set(s * 0.34 * S, 0.04 * S, c * 0.34 * S);
            shield.rotation.y = Math.atan2(s, c) - Math.PI * 0.5;
            rotorPivot.add(shield);

            const arcGeo = makeLightningBoltGeo(
                [s * 0.40 * S, 0.35 * S, c * 0.40 * S],
                [s * L.rOrb * 0.9, 0.25 * S, c * L.rOrb * 0.9],
                { segments: 6, jaggedness: 0.035 * S, radius: 0.011 * S, branches: 0, seed: 41 + p * 17 }
            );
            const arcMesh = makeMesh(`tower_corona_arc_${p + 1}`, arcGeo, matCore, false);
            rotorPivot.add(arcMesh);
        }
    }
    tipGeo.dispose();
    if (shieldGeo) shieldGeo.dispose();

    if (hasArcShields) {
        const outerHaloGeo = new THREE.TorusGeometry(0.56 * S, 0.022 * S, 8, 24);
        outerHaloGeo.rotateX(Math.PI * 0.5);
        const outerHalo = makeMesh('tower_faraday_ring', outerHaloGeo, matIronRotor);
        outerHalo.position.set(0, 0.14 * S, 0);
        rotorPivot.add(outerHalo);
        outerHaloGeo.dispose();
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.rBoilerBot * 0.88 + 0.26 * S), L.boilerBaseY + 0.36 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rBoilerBot * 0.88 + 0.26 * S, L.boilerBaseY + 0.36 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', rotorPivot, [0, 0.48 * S, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([plinthMesh, bedMesh, boilerMesh], { name: 'col_tower_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([spireCore, rotorPivot], { name: 'col_tower_spire', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });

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