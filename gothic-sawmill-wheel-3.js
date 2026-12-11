// Asset: gothic_sawmill_wheel | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Gothic timber-and-iron sawmill waterwheel with rose-window tracery, circular saw bench, and lantern post.
// Rig: rotary_mechanism (rotor_pivot + gear_pivot) | Sub-Archetype: 16C_precision_machinery

export const meta = {
    id: 'gothic_sawmill_wheel',
    name: 'Gothic Sawmill Wheel',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['gothic', 'sawmill', 'waterwheel', 'wheel', 'machinery', 'steampunk', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_brass', options: ['obsidian_brass', 'weathered_iron', 'verdigris_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spokeCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasSawAssembly: { type: 'boolean', group: 'structure', default: true },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Brass Millwheel',
            values: { colorway: 'obsidian_brass', accentColor: '', spokeCount: 8, hasSawAssembly: true, hasLanternPost: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 6-Spoke Wheel',
            values: { colorway: 'weathered_iron', accentColor: '', spokeCount: 6, hasSawAssembly: false, hasLanternPost: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand 12-Spoke Foundry Mill',
            values: { colorway: 'verdigris_bronze', accentColor: '', spokeCount: 12, hasSawAssembly: true, hasLanternPost: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Lantern Millshift',
            values: { colorway: 'obsidian_brass', accentColor: '#FF9E2C', spokeCount: 8, hasSawAssembly: true, hasLanternPost: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Iron Saw-Bench Rig',
            values: { colorway: 'weathered_iron', accentColor: '#00E5FF', spokeCount: 10, hasSawAssembly: true, hasLanternPost: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['gothic_sluice_gate', 'gothic_log_carriage', 'gothic_steam_boiler', 'gothic_iron_gearbox'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_brass', 'weathered_iron', 'verdigris_bronze'], 'obsidian_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spokeCount = clampInt(options.spokeCount, 6, 12, 8);
    const hasSawAssembly = options.hasSawAssembly !== undefined ? Boolean(options.hasSawAssembly) : true;
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spokeCount, hasSawAssembly, hasLanternPost, nightMode, scale: S });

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
        obsidian_brass: {
            stone: '#585F6B',
            stoneDark: '#3A404B',
            wood: '#6E4726',
            woodLight: '#9C6B3F',
            iron: '#2E343E',
            brass: '#D4A24C',
            steel: '#B8C4D0',
            leather: '#4B2E1A',
            glow: '#FF9E2C'
        },
        weathered_iron: {
            stone: '#666E78',
            stoneDark: '#444B54',
            wood: '#5C3D28',
            woodLight: '#855A3C',
            iron: '#3A414A',
            brass: '#A8B3BE',
            steel: '#DCE4EC',
            leather: '#3E2A1E',
            glow: '#00E5FF'
        },
        verdigris_bronze: {
            stone: '#5E6663',
            stoneDark: '#3C4442',
            wood: '#63412A',
            woodLight: '#8E623E',
            iron: '#2F4644',
            brass: '#C99652',
            steel: '#B6C6C8',
            leather: '#523420',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 1.92 * S,
        plinthH: 0.22 * S,
        plinthD: 1.18 * S,
        upperPlinthW: 1.72 * S,
        upperPlinthH: 0.12 * S,
        upperPlinthD: 1.02 * S,
        deckY: 0.34 * S,
        pierX: 0.64 * S,
        pierH: 1.12 * S,
        axleY: 1.16 * S,
        wheelZ: 0.14 * S,
        rearZ: -0.30 * S,
        rWheelOuter: 0.78 * S,
        rWheelInner: 0.64 * S,
        rHub: 0.16 * S,
        wheelThick: 0.18 * S,
        sawBenchX: -1.16 * S,
        sawBenchW: 0.66 * S,
        sawBenchH: 0.56 * S,
        sawBenchD: 0.72 * S,
        rSaw: 0.30 * S,
        sawY: 0.94 * S,
        sawZ: 0.14 * S,
        lanternX: 0.86 * S,
        lanternTopY: 1.88 * S,
        rGauge: 0.095 * S,
        portX: 0.86 * S
    });

    const smooth = roleProfile.smoothness || 2.35;
    const matStone = makeMat('mat_mill_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_mill_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matWood = makeMat('mat_mill_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodLight = makeMat('mat_mill_wood_light', 'wood_natural', {
        color: pal.woodLight, roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matIron = makeMat('mat_mill_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_mill_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_mill_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_z'
    });
    const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_z'
    });
    const matWheelBrass = makeMat('mat_wheel_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matSawSteel = makeMat('mat_saw_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94, aoAxis: 'radial_z'
    });
    const matGlow = makeMat('mat_mill_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mill_stone) matByName.mat_mill_stone.color.set(p.stone);
        if (matByName.mat_mill_stone_dark) matByName.mat_mill_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_mill_wood) matByName.mat_mill_wood.color.set(p.wood);
        if (matByName.mat_mill_wood_light) matByName.mat_mill_wood_light.color.set(p.woodLight);
        if (matByName.mat_mill_iron) matByName.mat_mill_iron.color.set(p.iron);
        if (matByName.mat_mill_brass) matByName.mat_mill_brass.color.set(p.brass);
        if (matByName.mat_mill_leather) matByName.mat_mill_leather.color.set(p.leather);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
        if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
        if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
        if (matByName.mat_saw_steel) matByName.mat_saw_steel.color.set(p.steel);
        if (matByName.mat_mill_glow) {
            matByName.mat_mill_glow.color.set(g);
            setDayEmissive(matByName.mat_mill_glow, g, 0.35);
            setNightEmissive(matByName.mat_mill_glow, g, 1.65);
        }
    });

    const plinthLower = markNamedPart(makeMesh(
        'mill_stone_plinth_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.03 * S, 2, smooth)),
        matStone
    ));
    plinthLower.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthLower);

    const plinthUpper = markNamedPart(makeMesh(
        'mill_stone_plinth_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.upperPlinthW, L.upperPlinthH, L.upperPlinthD, 0.025 * S, 2, smooth)),
        matStoneDark
    ));
    plinthUpper.position.set(0, L.plinthH + L.upperPlinthH * 0.5 - 0.008 * S, 0);
    animGroup.add(plinthUpper);

    const troughGeo = makeRecessedPanel(1.36 * S, 0.09 * S, 0.36 * S, 0.07 * S, 0.055 * S, 0.012 * S, { upAxis: '+y' });
    const sluiceTrough = markNamedPart(makeMesh('mill_sluice_trough', troughGeo, matStoneDark));
    sluiceTrough.position.set(0, L.deckY + 0.032 * S, L.wheelZ);
    animGroup.add(sluiceTrough);
    troughGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_mill_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242933';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BLACKWOOD MILL IV', w * 0.5, h * 0.5, w - 48);
    }, { width: 512, height: 128, roughness: 0.32, metalness: 0.45 });
    mountSurfaceDecal('mill_nameplate_decal', plinthLower, matPlaque, [0.64 * S, 0.14 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const boltGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.026 * S], [0.024 * S, 0.042 * S], [0, 0.042 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`mill_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.plinthW * 0.44), L.plinthH - 0.004 * S, sz * (L.plinthD * 0.42));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.10 * S, 0.88 * S, 0.018 * S, 2, smooth));
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.pierH, 0.18 * S, 0.022 * S, 2, smooth, 0.82));
    const finialGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.055 * S, 0.05 * S], [0.072 * S, 0.10 * S], [0.028 * S, 0.18 * S], [0, 0.25 * S]
    ], 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sill = makeMesh(`mill_timber_sill_${tag}`, sillGeo, matWood);
        sill.position.set(sgn * L.pierX, L.deckY + 0.042 * S, -0.06 * S);
        animGroup.add(sill);

        const pier = markNamedPart(makeMesh(`mill_gothic_pier_${tag}`, pierGeo, matIron));
        pier.position.set(sgn * L.pierX, L.deckY + L.pierH * 0.5 + 0.04 * S, L.rearZ);
        animGroup.add(pier);

        const finial = makeMesh(`mill_pier_finial_${tag}`, finialGeo, matBrass);
        finial.position.set(sgn * L.pierX, L.deckY + L.pierH + 0.02 * S, L.rearZ);
        animGroup.add(finial);

        makeStrutBetween(
            `mill_rear_brace_${tag}`,
            [sgn * L.pierX, L.deckY + 0.08 * S, 0.28 * S],
            [sgn * L.pierX, L.axleY - 0.12 * S, L.rearZ],
            [0.052 * S, 0.044 * S],
            matWood,
            { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );
    }
    sillGeo.dispose();
    pierGeo.dispose();
    finialGeo.dispose();

    const archOuter = [
        [-0.58 * S, 0], [0.58 * S, 0], [0.58 * S, 0.56 * S],
        [0.42 * S, 0.84 * S], [0, 1.04 * S], [-0.42 * S, 0.84 * S], [-0.58 * S, 0.56 * S]
    ];
    const archHole = [
        [-0.38 * S, 0.08 * S], [0.38 * S, 0.08 * S], [0.38 * S, 0.48 * S],
        [0.24 * S, 0.72 * S], [0, 0.86 * S], [-0.24 * S, 0.72 * S], [-0.38 * S, 0.48 * S]
    ];
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archOuter, 0.16 * S, 0.016 * S, {
        axis: 'z', bevelSegments: 2, holes: [archHole]
    }));
    const gothicArch = markNamedPart(makeMesh('mill_gothic_arch_frame', archGeo, matIron));
    gothicArch.position.set(0, L.deckY + 0.06 * S, L.rearZ);
    animGroup.add(gothicArch);
    archGeo.dispose();

    const manifoldBox = markNamedPart(makeMesh(
        'mill_rear_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.44 * S, 0.26 * S, 0.03 * S, 2, smooth)),
        matIron
    ));
    manifoldBox.position.set(0, L.axleY - 0.16 * S, L.rearZ - 0.14 * S);
    animGroup.add(manifoldBox);

    const flangeGeo = makeLatheProfile([
        [0.075 * S, 0], [0.135 * S, 0], [0.135 * S, 0.038 * S],
        [0.105 * S, 0.038 * S], [0.105 * S, 0.18 * S], [0.075 * S, 0.18 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`mill_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matBrass);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.portX - 0.18 * S), L.axleY - 0.16 * S, L.rearZ - 0.14 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const rearCollarGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.14 * S], [0.12 * S, 0.22 * S], [0, 0.22 * S]
    ], lodSeg(14, 10));
    rearCollarGeo.rotateX(Math.PI * 0.5);
    const rearBearing = markNamedPart(makeMesh('mill_rear_axle_bearing', rearCollarGeo, matIron));
    rearBearing.position.set(0, L.axleY, L.rearZ - 0.06 * S);
    animGroup.add(rearBearing);
    rearCollarGeo.dispose();

    const gaugeBossGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.15, 0], [L.rGauge * 1.15, 0.06 * S], [L.rGauge * 1.08, 0.08 * S], [0, 0.08 * S]
    ], lodSeg(16, 12));
    gaugeBossGeo.rotateX(Math.PI * 0.5);
    const gaugeBoss = markNamedPart(makeMesh('mill_pressure_gauge_boss', gaugeBossGeo, matBrass));
    gaugeBoss.position.set(0.32 * S, L.axleY - 0.14 * S, L.rearZ - 0.26 * S);
    gaugeBoss.rotation.y = Math.PI;
    animGroup.add(gaugeBoss);
    gaugeBossGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_mill_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5ECD8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2A231D';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.32, h * 0.5 + Math.sin(a) * h * 0.32);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.41, h * 0.5 + Math.sin(a) * h * 0.41);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.26);
        ctx2d.stroke();
        ctx2d.fillStyle = '#2A231D';
        ctx2d.font = 'bold 28px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', w * 0.5, h * 0.78, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.10 });
    mountSurfaceDecal('mill_gauge_dial_decal', gaugeBoss, matGaugeDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: gaugeBoss
    });

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.wheelZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rimPtsOuter = [];
    const rimPtsInner = [];
    const rimSegs = lodSeg(28, 20);
    for (let i = 0; i < rimSegs; i++) {
        const a = (i / rimSegs) * Math.PI * 2;
        rimPtsOuter.push([Math.cos(a) * L.rWheelOuter, Math.sin(a) * L.rWheelOuter]);
        rimPtsInner.push([Math.cos(a) * L.rWheelInner, Math.sin(a) * L.rWheelInner]);
    }
    const wheelRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimPtsOuter, L.wheelThick, 0.016 * S, {
        axis: 'z', bevelSegments: 2, holes: [rimPtsInner]
    }));
    rotorPivot.add(markNamedPart(makeMesh('wheel_main_timber_rim', wheelRimGeo, matWheelWood)));
    wheelRimGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rWheelOuter - 0.012 * S, 0.018 * S, 8, rimSegs);
    for (const sz of [-1, 1]) {
        const band = makeMesh(`wheel_iron_band_${sz > 0 ? 'f' : 'b'}`, bandGeo, matWheelIron);
        band.position.z = sz * (L.wheelThick * 0.44);
        rotorPivot.add(band);
    }
    bandGeo.dispose();

    const innerRingGeo = new THREE.TorusGeometry(L.rWheelInner * 0.52, 0.022 * S, 8, lodSeg(20, 14));
    rotorPivot.add(makeMesh('wheel_gothic_tracery_ring', innerRingGeo, matWheelIron));
    innerRingGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.34 * S], [0.085 * S, -0.34 * S], [0.085 * S, -0.14 * S],
        [L.rHub, -0.13 * S], [L.rHub, 0.13 * S], [0.11 * S, 0.16 * S],
        [0.075 * S, 0.21 * S], [0, 0.21 * S]
    ], lodSeg(14, 10));
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('wheel_central_hub', hubGeo, matWheelIron)));
    hubGeo.dispose();

    const capNutGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.045 * S], [0.042 * S, 0.065 * S], [0, 0.065 * S]
    ], 6);
    capNutGeo.rotateX(Math.PI * 0.5);
    const capNut = makeMesh('wheel_hub_brass_nut', capNutGeo, matWheelBrass);
    capNut.position.z = 0.18 * S;
    rotorPivot.add(capNut);
    capNutGeo.dispose();

    const spokeLen = L.rWheelInner - L.rHub + 0.08 * S;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, spokeLen, 0.092 * S, 0.012 * S, 1, smooth));
    const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.16 * S, L.wheelThick + 0.05 * S, 0.010 * S, 1, smooth));
    const shoeGeo = makeRoundedBox(0.022 * S, 0.165 * S, L.wheelThick + 0.058 * S, 0.005 * S, 1, 2.5);
    const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    const traceryStrutGeo = makeRoundedBox(0.032 * S, 0.22 * S, 0.036 * S, 0.006 * S, 1, 2.5);

    for (let i = 0; i < spokeCount; i++) {
        const ang = (i / spokeCount) * Math.PI * 2;
        const spokeMidR = (L.rHub + L.rWheelInner) * 0.5;
        const spoke = makeMesh(`wheel_spoke_${i + 1}`, spokeGeo, matWheelWood);
        spoke.position.set(Math.cos(ang) * spokeMidR, Math.sin(ang) * spokeMidR, 0);
        spoke.rotation.z = ang - Math.PI * 0.5;
        rotorPivot.add(spoke);

        const padR = L.rWheelOuter + 0.055 * S;
        const paddle = makeMesh(`wheel_paddle_${i + 1}`, paddleGeo, matWheelWood);
        paddle.position.set(Math.cos(ang) * padR, Math.sin(ang) * padR, 0);
        paddle.rotation.z = ang - Math.PI * 0.5 + 0.24;
        rotorPivot.add(paddle);

        const shoeR = L.rWheelOuter + 0.062 * S;
        const shoe = makeMesh(`wheel_paddle_shoe_${i + 1}`, shoeGeo, matWheelIron);
        shoe.position.set(Math.cos(ang + 0.04) * shoeR, Math.sin(ang + 0.04) * shoeR, 0);
        shoe.rotation.z = ang - Math.PI * 0.5 + 0.24;
        rotorPivot.add(shoe);

        const rivR = (L.rWheelOuter + L.rWheelInner) * 0.5;
        const rivet = makeMesh(`wheel_rim_rivet_${i + 1}`, rivetGeo, matWheelBrass);
        rivet.position.set(Math.cos(ang) * rivR, Math.sin(ang) * rivR, L.wheelThick * 0.51);
        rotorPivot.add(rivet);

        const midAng = ang + Math.PI / spokeCount;
        const cuspR = L.rWheelInner * 0.72;
        const tracery = makeMesh(`wheel_tracery_cusp_${i + 1}`, traceryStrutGeo, matWheelBrass);
        tracery.position.set(Math.cos(midAng) * cuspR, Math.sin(midAng) * cuspR, 0);
        tracery.rotation.z = midAng - Math.PI * 0.5;
        rotorPivot.add(tracery);
    }
    spokeGeo.dispose();
    paddleGeo.dispose();
    shoeGeo.dispose();
    rivetGeo.dispose();
    traceryStrutGeo.dispose();

    const sawNodes = [];
    if (hasSawAssembly) {
        const sawBench = markNamedPart(makeMesh(
            'saw_cast_iron_bench',
            bakeConvexEdgeHighlight(makeRoundedBox(L.sawBenchW, L.sawBenchH, L.sawBenchD, 0.028 * S, 2, smooth)),
            matIron
        ));
        sawBench.position.set(L.sawBenchX, L.sawBenchH * 0.5, L.sawZ - 0.06 * S);
        animGroup.add(sawBench);
        sawNodes.push(sawBench);

        const benchPlinth = makeMesh(
            'saw_bench_stone_foot',
            makeRoundedBox(L.sawBenchW + 0.12 * S, 0.14 * S, L.sawBenchD + 0.12 * S, 0.024 * S, 2, smooth),
            matStone
        );
        benchPlinth.position.set(L.sawBenchX, 0.07 * S, L.sawZ - 0.06 * S);
        animGroup.add(benchPlinth);
        sawNodes.push(benchPlinth);

        const sawTopSlab = makeMesh(
            'saw_bench_table_top',
            makeRoundedBox(L.sawBenchW + 0.06 * S, 0.06 * S, L.sawBenchD + 0.06 * S, 0.015 * S, 2, smooth),
            matWood
        );
        sawTopSlab.position.set(L.sawBenchX, L.sawBenchH + 0.025 * S, L.sawZ - 0.06 * S);
        animGroup.add(sawTopSlab);

        const sawPedestal = makeMesh(
            'saw_arbor_pedestal',
            makeRoundedBox(0.22 * S, 0.42 * S, 0.20 * S, 0.02 * S, 2, smooth),
            matIron
        );
        sawPedestal.position.set(L.sawBenchX, L.sawBenchH + 0.22 * S, L.sawZ - 0.14 * S);
        animGroup.add(sawPedestal);

        const guardOuter = [];
        const guardInner = [];
        for (let i = 0; i <= 10; i++) {
            const a = (i / 10) * Math.PI;
            guardOuter.push([Math.cos(a) * (L.rSaw + 0.055 * S), Math.sin(a) * (L.rSaw + 0.055 * S)]);
            guardInner.unshift([Math.cos(a) * (L.rSaw + 0.022 * S), Math.sin(a) * (L.rSaw + 0.022 * S)]);
        }
        const guardGeo = makeBeveledExtrude([...guardOuter, ...guardInner], 0.08 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 });
        const sawGuard = markNamedPart(makeMesh('saw_blade_guard_hood', guardGeo, matBrass));
        sawGuard.position.set(L.sawBenchX, L.sawY, L.sawZ);
        animGroup.add(sawGuard);
        guardGeo.dispose();

        const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.sawBenchX, L.sawY, L.sawZ], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: -36, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const sawBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            makeCogPoints(18, L.rSaw, L.rSaw * 0.82, 0.42),
            0.024 * S,
            0.005 * S,
            { axis: 'z', bevelSegments: 1 }
        ));
        gearPivot.add(markNamedPart(makeMesh('saw_circular_blade', sawBladeGeo, matSawSteel)));
        sawBladeGeo.dispose();

        const arborGeo = makeLatheProfile([
            [0, -0.14 * S], [0.065 * S, -0.14 * S], [0.065 * S, 0.045 * S], [0.042 * S, 0.075 * S], [0, 0.075 * S]
        ], 10);
        arborGeo.rotateX(Math.PI * 0.5);
        gearPivot.add(makeMesh('saw_blade_arbor', arborGeo, matWheelBrass));
        arborGeo.dispose();

        const logGeo = makeLatheProfile([
            [0, -0.26 * S], [0.082 * S, -0.26 * S], [0.086 * S, 0], [0.078 * S, 0.26 * S], [0, 0.26 * S]
        ], 10);
        logGeo.rotateZ(Math.PI * 0.5);
        const timberLog = markNamedPart(makeMesh('saw_timber_log', logGeo, matWoodLight));
        timberLog.position.set(L.sawBenchX - 0.04 * S, L.sawBenchH + 0.13 * S, L.sawZ + 0.18 * S);
        timberLog.rotation.y = (rand() - 0.5) * 0.08;
        animGroup.add(timberLog);
        logGeo.dispose();

        makeStrutBetween(
            'mill_drive_belt_upper',
            [-0.12 * S, L.axleY + 0.09 * S, L.rearZ + 0.04 * S],
            [L.sawBenchX + 0.04 * S, L.sawY + 0.06 * S, L.sawZ - 0.16 * S],
            [0.022 * S, 0.022 * S],
            matLeather,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            'mill_drive_belt_lower',
            [-0.12 * S, L.axleY - 0.09 * S, L.rearZ + 0.04 * S],
            [L.sawBenchX + 0.04 * S, L.sawY - 0.06 * S, L.sawZ - 0.16 * S],
            [0.022 * S, 0.022 * S],
            matLeather,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }

    if (hasLanternPost) {
        const postBase = makeMesh(
            'lantern_post_column',
            makeLatheProfile([
                [0, 0], [0.075 * S, 0], [0.055 * S, 0.14 * S], [0.042 * S, 1.48 * S], [0.058 * S, 1.56 * S], [0, 1.56 * S]
            ], 10),
            matIron
        );
        postBase.position.set(L.lanternX, L.deckY - 0.02 * S, L.rearZ + 0.14 * S);
        animGroup.add(postBase);

        const armPts = [
            [L.lanternX, L.lanternTopY - 0.12 * S, L.rearZ + 0.14 * S],
            [L.lanternX + 0.12 * S, L.lanternTopY + 0.04 * S, L.rearZ + 0.24 * S],
            [L.lanternX + 0.24 * S, L.lanternTopY - 0.04 * S, L.rearZ + 0.34 * S]
        ];
        const armGeo = makeTaperedTube(armPts, [0.032 * S, 0.024 * S, 0.018 * S], 12, 8);
        animGroup.add(makeMesh('lantern_scroll_arm', armGeo, matIron));
        armGeo.dispose();

        const lanX = L.lanternX + 0.24 * S;
        const lanY = L.lanternTopY - 0.20 * S;
        const lanZ = L.rearZ + 0.34 * S;

        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.08 * S, 0.06 * S], [0.03 * S, 0.12 * S], [0, 0.16 * S]
        ], 6);
        const lanCap = makeMesh('lantern_gothic_cap', lanCapGeo, matBrass);
        lanCap.position.set(lanX, lanY + 0.08 * S, lanZ);
        animGroup.add(lanCap);
        lanCapGeo.dispose();

        const lanBaseGeo = makeLatheProfile([
            [0, -0.05 * S], [0.05 * S, -0.02 * S], [0.085 * S, 0], [0.085 * S, 0.03 * S], [0, 0.03 * S]
        ], 6);
        const lanBase = makeMesh('lantern_gothic_base', lanBaseGeo, matIron);
        lanBase.position.set(lanX, lanY - 0.09 * S, lanZ);
        animGroup.add(lanBase);
        lanBaseGeo.dispose();

        const lanCore = markNamedPart(makeMesh(
            'lantern_glow_core',
            new THREE.CylinderGeometry(0.058 * S, 0.048 * S, 0.16 * S, 6),
            matGlow,
            false
        ));
        lanCore.position.set(lanX, lanY, lanZ);
        animGroup.add(lanCore);

        const valveRimGeo = new THREE.TorusGeometry(0.14 * S, 0.020 * S, 8, 16);
        valveRimGeo.rotateX(Math.PI * 0.5);
        const sluiceValve = markNamedPart(makeMesh('mill_sluice_valve_wheel', valveRimGeo, matBrass));
        sluiceValve.position.set(0, L.axleY + 0.24 * S, L.rearZ - 0.14 * S);
        animGroup.add(sluiceValve);
        valveRimGeo.dispose();

        makeStrutBetween(
            'mill_sluice_valve_stem',
            [0, L.axleY + 0.04 * S, L.rearZ - 0.14 * S],
            [0, L.axleY + 0.24 * S, L.rearZ - 0.14 * S],
            [0.024 * S, 0.024 * S],
            matIron,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const pilotJewel = makeMesh('mill_manifold_pilot_jewel', new THREE.SphereGeometry(0.032 * S, 8, 6), matGlow, false);
    pilotJewel.position.set(-0.32 * S, L.axleY - 0.06 * S, L.rearZ - 0.26 * S);
    animGroup.add(pilotJewel);

    addSocket('port_a', animGroup, [-L.portX, L.axleY - 0.16 * S, L.rearZ - 0.14 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.axleY - 0.16 * S, L.rearZ - 0.14 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthLower, gothicArch, rotorPivot], { name: 'col_sawmill_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (sawNodes.length > 0) {
        addAutoCollider(sawNodes, { name: 'col_saw_bench', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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