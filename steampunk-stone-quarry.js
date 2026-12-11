// Asset: steampunk_stone_quarry | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'steampunk_stone_quarry',
    name: 'Steampunk Stone Quarry',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'night_beacon', 'resource_extraction'],
    sceneTags: ['steampunk', 'quarry', 'stone', 'machinery', 'boiler', 'saw', 'derrick', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brass_granite', options: ['brass_granite', 'copper_sandstone', 'iron_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        quarryWidth: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.2, step: 0.3 },
        hasDerrickHoist: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Brass Granite Quarry',
            values: { colorway: 'brass_granite', accentColor: '', teethCount: 12, quarryWidth: 3.6, hasDerrickHoist: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Slate Rig',
            values: { colorway: 'iron_slate', accentColor: '', teethCount: 8, quarryWidth: 3.0, hasDerrickHoist: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Sandstone Works',
            values: { colorway: 'copper_sandstone', accentColor: '', teethCount: 16, quarryWidth: 4.2, hasDerrickHoist: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Furnace Shift',
            values: { colorway: 'iron_slate', accentColor: '#FF9E2C', teethCount: 14, quarryWidth: 3.6, hasDerrickHoist: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Cut Saw Yard',
            values: { colorway: 'copper_sandstone', accentColor: '#00E5FF', teethCount: 10, quarryWidth: 3.9, hasDerrickHoist: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['steampunk_ore_minecart', 'steampunk_steam_excavator', 'steampunk_smelter_foundry', 'steampunk_clockwork_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeImplicitBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brass_granite', 'copper_sandstone', 'iron_slate'], 'brass_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const quarryWidth = clamp(options.quarryWidth, 3.0, 4.2, 3.6);
    const hasDerrickHoist = options.hasDerrickHoist !== undefined ? Boolean(options.hasDerrickHoist) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, quarryWidth, hasDerrickHoist, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        brass_granite: {
            stone: '#8B9098', rockDark: '#5A606A', timber: '#7A502E',
            iron: '#363C46', copper: '#B86B43', brass: '#D6A44A', steel: '#B9C5D1', glow: '#FF9E2C'
        },
        copper_sandstone: {
            stone: '#C6A678', rockDark: '#866948', timber: '#684124',
            iron: '#3A373B', copper: '#C4683B', brass: '#DFB054', steel: '#C4CCD4', glow: '#FF8C24'
        },
        iron_slate: {
            stone: '#6E7886', rockDark: '#444C58', timber: '#5B3E28',
            iron: '#2E343E', copper: '#9F5C3F', brass: '#C99B49', steel: '#B2C0CE', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.brass_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: quarryWidth * S,
        baseH: 0.28 * S,
        baseD: 3.15 * S,
        terraceW: quarryWidth * 0.88 * S,
        terraceH: 0.42 * S,
        terraceD: 1.32 * S,
        boilerX: -quarryWidth * 0.24 * S,
        boilerZ: -0.18 * S,
        pedestalW: 1.18 * S,
        pedestalH: 0.72 * S,
        pedestalD: 1.16 * S,
        rBoiler: 0.46 * S,
        boilerLen: 1.14 * S,
        rChimney: 0.16 * S,
        chimneyH: 1.65 * S,
        gearX: -quarryWidth * 0.02 * S,
        gearY: 1.02 * S,
        gearZ: 0.62 * S,
        rGear: 0.44 * S,
        sawX: quarryWidth * 0.26 * S,
        sawY: 1.06 * S,
        sawZ: -0.08 * S,
        rSaw: 0.48 * S,
        pipeY: 0.94 * S
    });

    const matStone = makeMat('mat_quarry_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matRockDark = makeMat('mat_quarry_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matTimber = makeMat('mat_quarry_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03
    });
    const matCastIron = makeMat('mat_quarry_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matCopper = makeMat('mat_quarry_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_quarry_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrassGear = makeMat('mat_quarry_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matSteelSaw = makeMat('mat_quarry_saw', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matGlow = makeMat('mat_quarry_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brass_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_quarry_stone) matByName.mat_quarry_stone.color.set(p.stone);
        if (matByName.mat_quarry_rock_dark) matByName.mat_quarry_rock_dark.color.set(p.rockDark);
        if (matByName.mat_quarry_timber) matByName.mat_quarry_timber.color.set(p.timber);
        if (matByName.mat_quarry_iron) matByName.mat_quarry_iron.color.set(p.iron);
        if (matByName.mat_quarry_copper) matByName.mat_quarry_copper.color.set(p.copper);
        if (matByName.mat_quarry_brass) matByName.mat_quarry_brass.color.set(p.brass);
        if (matByName.mat_quarry_gear) matByName.mat_quarry_gear.color.set(p.brass);
        if (matByName.mat_quarry_saw) matByName.mat_quarry_saw.color.set(p.steel);
        if (matByName.mat_quarry_glow) {
            matByName.mat_quarry_glow.color.set(g);
            setDayEmissive(matByName.mat_quarry_glow, g, 0.28);
            setNightEmissive(matByName.mat_quarry_glow, g, 1.60);
        }
    });

    // 1. Stepped Quarry Bedrock Plinth & Excavated Cliff Wall
    const plinth = markNamedPart(makeMesh(
        'quarry_bedrock_plinth',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.08 * S, 2, 2.45),
        matRockDark
    ));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    const deckY = L.baseH;
    const terraceZ = -L.baseD * 0.5 + L.terraceD * 0.5 + 0.14 * S;
    const terrace = markNamedPart(makeMesh(
        'quarry_upper_terrace',
        makeRoundedBox(L.terraceW, L.terraceH, L.terraceD, 0.07 * S, 2, 2.45, 0.94),
        matStone
    ));
    terrace.position.set(0, deckY + L.terraceH * 0.5 - 0.02 * S, terraceZ);
    animGroup.add(terrace);

    const terraceTopY = deckY + L.terraceH - 0.02 * S;
    const cliffGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', a: [-0.28 * S, 0.20 * S, -0.05 * S], b: [0.68 * S, 0.42 * S, -0.10 * S], r: 0.48 * S },
        { op: 'add', pos: [0.36 * S, 0.72 * S, -0.14 * S], rx: 0.56 * S, ry: 0.46 * S, rz: 0.36 * S },
        { op: 'add', pos: [0.76 * S, 0.52 * S, 0.04 * S], rx: 0.42 * S, ry: 0.38 * S, rz: 0.34 * S },
        { op: 'sub', pos: [0.22 * S, 0.38 * S, 0.36 * S], r: 0.30 * S }
    ], { resolution: 14, blend: 0.16 * S, noiseAmp: 0.025 * S, noiseFreq: 3.2, seed: 17 })));
    const cliffMesh = markNamedPart(makeMesh('quarry_chiseled_cliff', cliffGeo, matStone));
    cliffMesh.position.set(L.sawX - 0.32 * S, terraceTopY + 0.06 * S, terraceZ - 0.12 * S);
    animGroup.add(cliffMesh);
    cliffGeo.dispose();

    // 2. Pressurized Brass Steam Boiler, Firebox & Asymmetric Smokestack
    const pedBaseY = deckY - 0.02 * S;
    const boilerPedestal = markNamedPart(makeMesh(
        'boiler_masonry_pedestal',
        makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.05 * S, 2, 2.5, 0.95),
        matRockDark
    ));
    boilerPedestal.position.set(L.boilerX, pedBaseY + L.pedestalH * 0.5, L.boilerZ);
    animGroup.add(boilerPedestal);

    const firebox = markNamedPart(makeMesh(
        'boiler_firebox_frame',
        makeRecessedPanel(0.62 * S, 0.48 * S, 0.16 * S, 0.08 * S, 0.09 * S, 0.016 * S),
        matCastIron
    ));
    firebox.position.set(L.boilerX, pedBaseY + 0.34 * S, L.boilerZ + L.pedestalD * 0.5 + 0.04 * S);
    animGroup.add(firebox);

    const emberCore = markNamedPart(makeMesh(
        'boiler_ember_core',
        makeRoundedBox(0.42 * S, 0.28 * S, 0.05 * S, 0.015 * S, 1, 2.5),
        matGlow,
        false
    ));
    emberCore.position.set(L.boilerX, pedBaseY + 0.34 * S, L.boilerZ + L.pedestalD * 0.5 + 0.055 * S);
    animGroup.add(emberCore);

    const boilerCenterY = pedBaseY + L.pedestalH + L.rBoiler * 0.78;
    const halfBL = L.boilerLen * 0.5;
    const boilerGeo = makeLatheProfile([
        [0, -halfBL - 0.08 * S],
        [L.rBoiler * 0.78, -halfBL - 0.06 * S],
        [L.rBoiler, -halfBL + 0.06 * S],
        [L.rBoiler, halfBL - 0.06 * S],
        [L.rBoiler * 0.78, halfBL + 0.06 * S],
        [0, halfBL + 0.08 * S]
    ], 18);
    boilerGeo.rotateX(Math.PI * 0.5);
    const boilerDrum = markNamedPart(makeMesh('boiler_pressure_drum', boilerGeo, matCopper));
    boilerDrum.position.set(L.boilerX, boilerCenterY, L.boilerZ);
    animGroup.add(boilerDrum);
    boilerGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rBoiler + 0.014 * S, 0.026 * S, 8, 20);
    for (const [bi, bz] of [-0.34 * S, 0, 0.34 * S].entries()) {
        const band = makeMesh(`boiler_brass_band_${bi + 1}`, bandGeo, matBrass);
        band.position.set(L.boilerX, boilerCenterY, L.boilerZ + bz);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const domeGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.21 * S, 0.16 * S], [0.16 * S, 0.26 * S], [0, 0.29 * S]
    ], 14);
    const steamDome = markNamedPart(makeMesh('boiler_steam_dome', domeGeo, matBrass));
    steamDome.position.set(L.boilerX, boilerCenterY + L.rBoiler - 0.04 * S, L.boilerZ + 0.14 * S);
    animGroup.add(steamDome);
    domeGeo.dispose();

    const chimX = L.boilerX - 0.16 * S;
    const chimZ = L.boilerZ - 0.34 * S;
    const chimBaseY = boilerCenterY + L.rBoiler * 0.72;
    const chimGeo = makeLatheProfile([
        [0, 0], [L.rChimney * 1.35, 0], [L.rChimney * 1.15, 0.22 * S],
        [L.rChimney * 0.90, L.chimneyH * 0.82], [L.rChimney * 1.24, L.chimneyH * 0.94],
        [L.rChimney * 1.18, L.chimneyH], [L.rChimney * 0.76, L.chimneyH],
        [L.rChimney * 0.72, L.chimneyH * 0.85], [0, L.chimneyH * 0.82]
    ], 14);
    const chimney = markNamedPart(makeMesh('boiler_smokestack', chimGeo, matCastIron));
    chimney.position.set(chimX, chimBaseY, chimZ);
    animGroup.add(chimney);
    chimGeo.dispose();

    const chimCollar = makeMesh(
        'boiler_chimney_collar',
        new THREE.TorusGeometry(L.rChimney * 1.06, 0.026 * S, 8, 16),
        matBrass
    );
    chimCollar.rotation.x = Math.PI * 0.5;
    chimCollar.position.set(chimX, chimBaseY + L.chimneyH * 0.76, chimZ);
    animGroup.add(chimCollar);

    // Circular Brass Pressure Gauge + Canvas Decal
    const dialGeo = makeLatheProfile([
        [0, -0.05 * S], [0.15 * S, -0.05 * S], [0.15 * S, 0.05 * S], [0, 0.05 * S]
    ], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('boiler_gauge_housing', dialGeo, matBrass));
    gaugeHousing.position.set(L.boilerX, boilerCenterY, L.boilerZ + halfBL + 0.08 * S);
    animGroup.add(gaugeHousing);
    dialGeo.dispose();

    const matGauge = makeCanvasDecal('mat_quarry_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F4EBDC';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2A2F38';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.5, 0.55);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#1C2026';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#1C2026';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.78, w * 0.45);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('quarry_pressure_gauge', gaugeHousing, matGauge, [0.26 * S, 0.26 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 3. Central Drive Gearbox & Primary Rotary Brass Cogwheel (gear_pivot)
    const gearboxW = 0.84 * S;
    const gearboxH = 1.02 * S;
    const gearboxD = 0.72 * S;
    const gearbox = markNamedPart(makeMesh(
        'drive_gearbox_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(gearboxW, gearboxH, gearboxD, 0.045 * S, 2, 2.55)),
        matCastIron
    ));
    gearbox.position.set(L.gearX, deckY + gearboxH * 0.5 - 0.02 * S, L.gearZ - 0.44 * S);
    animGroup.add(gearbox);

    const matPlaque = makeCanvasDecal('mat_quarry_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A241E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D6A44A';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F6E8C8';
        ctx2d.font = 'bold 54px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('QUARRY NO. 7', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('quarry_name_plaque', boilerPedestal, matPlaque, [0.84 * S, 0.24 * S], {
        face: '+z', offsetUV: [0, 0.22 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearX, L.gearY, L.gearZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(teethCount, L.rGear, L.rGear * 0.80, 0.46),
        0.13 * S, 0.015 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('quarry_primary_cog', cogGeo, matBrassGear)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.10 * S], [0.15 * S, -0.10 * S], [0.15 * S, 0.10 * S], [0, 0.10 * S]], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('quarry_cog_hub', hubGeo, matCastIron));
    hubGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rGear * 1.48, 0.065 * S, 0.08 * S, 0.014 * S, 1, 2.5);
    for (let si = 0; si < 2; si++) {
        const sp = makeMesh(`quarry_cog_spoke_${si + 1}`, spokeGeo, matBrassGear);
        sp.rotation.z = si * Math.PI * 0.5;
        gearPivot.add(sp);
    }
    spokeGeo.dispose();

    // Steam transfer pipes bridging boiler -> gearbox -> saw gantry
    const pipe1Geo = makeTaperedTube([
        [L.boilerX, boilerCenterY + L.rBoiler + 0.16 * S, L.boilerZ + 0.14 * S],
        [L.boilerX + 0.36 * S, boilerCenterY + L.rBoiler + 0.24 * S, L.boilerZ + 0.18 * S],
        [L.gearX, deckY + gearboxH + 0.18 * S, L.gearZ - 0.42 * S],
        [L.gearX, deckY + gearboxH - 0.08 * S, L.gearZ - 0.42 * S]
    ], 0.062 * S, 16, 10);
    animGroup.add(markNamedPart(makeMesh('steam_pipe_main', pipe1Geo, matCopper)));
    pipe1Geo.dispose();

    const pipe2Geo = makeTaperedTube([
        [L.gearX + 0.36 * S, L.pipeY, L.gearZ - 0.42 * S],
        [(L.gearX + L.sawX) * 0.5, L.pipeY + 0.28 * S, L.sawZ],
        [L.sawX - 0.12 * S, L.sawY, L.sawZ]
    ], 0.052 * S, 14, 10);
    animGroup.add(makeMesh('steam_pipe_saw_feed', pipe2Geo, matBrass));
    pipe2Geo.dispose();

    // 4. Rotary Quarry Rock-Cutter Saw Gantry (rotor_pivot)
    const gantryFootZ1 = L.sawZ - 0.46 * S;
    const gantryFootZ2 = L.sawZ + 0.46 * S;
    const gantryTopY = L.sawY + L.rSaw + 0.26 * S;
    makeStrutBetween('saw_gantry_leg_f', [L.sawX, deckY - 0.02 * S, gantryFootZ2], [L.sawX, gantryTopY, L.sawZ + 0.18 * S], 0.075 * S, matCastIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('saw_gantry_leg_b', [L.sawX, deckY - 0.02 * S, gantryFootZ1], [L.sawX, gantryTopY, L.sawZ - 0.18 * S], 0.075 * S, matCastIron, { parent: animGroup, embed: 0.03 * S });
    const sawBeam = makeMesh('saw_gantry_beam', makeRoundedBox(0.24 * S, 0.18 * S, 0.62 * S, 0.03 * S, 2, 2.5), matCastIron);
    sawBeam.position.set(L.sawX, gantryTopY, L.sawZ);
    animGroup.add(sawBeam);
    makeStrutBetween('saw_axle_hanger', [L.sawX - 0.10 * S, gantryTopY, L.sawZ], [L.sawX - 0.10 * S, L.sawY, L.sawZ], 0.055 * S, matBrass, { parent: animGroup, embed: 0.03 * S });

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.sawX, L.sawY, L.sawZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sawTeeth = teethCount + 4;
    const sawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(sawTeeth, L.rSaw, L.rSaw * 0.85, 0.42),
        0.055 * S, 0.009 * S, { axis: 'x', bevelSegments: 1 }
    ));
    rotorPivot.add(markNamedPart(makeMesh('quarry_stone_saw_blade', sawGeo, matSteelSaw)));
    sawGeo.dispose();

    const sawHubGeo = makeLatheProfile([[0, -0.09 * S], [0.14 * S, -0.09 * S], [0.14 * S, 0.09 * S], [0, 0.09 * S]], 12);
    sawHubGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('quarry_saw_hub', sawHubGeo, matBrass));
    sawHubGeo.dispose();

    // 5. Cut Stone Blocks & Front Quarry Rail Tracks
    const sleeperGeo = makeRoundedBox(0.14 * S, 0.055 * S, 0.72 * S, 0.012 * S, 1, 2.5);
    const railStartX = L.gearX + 0.25 * S;
    const railEndX = L.baseW * 0.44;
    const railZCenter = L.baseD * 0.30;
    for (let i = 0; i < 4; i++) {
        const sx = railStartX + (i / 3) * (railEndX - railStartX);
        const sleeper = makeMesh(`quarry_sleeper_${i + 1}`, sleeperGeo, matTimber);
        sleeper.position.set(sx, deckY + 0.020 * S, railZCenter);
        animGroup.add(sleeper);
    }
    sleeperGeo.dispose();

    const railLen = railEndX - railStartX + 0.16 * S;
    const railGeo = makeRoundedBox(railLen, 0.048 * S, 0.048 * S, 0.010 * S, 1, 2.6);
    for (const [ri, dz] of [-0.22 * S, 0.22 * S].entries()) {
        const rail = makeMesh(`quarry_rail_${ri + 1}`, railGeo, matSteelSaw);
        rail.position.set((railStartX + railEndX) * 0.5, deckY + 0.068 * S, railZCenter + dz);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const blockSpecs = [
        { name: 'quarry_cut_block_1', pos: [L.sawX + 0.12 * S, deckY + 0.22 * S, L.sawZ + 0.62 * S], size: [0.56 * S, 0.46 * S, 0.48 * S], ry: (rand() - 0.5) * 0.08 },
        { name: 'quarry_cut_block_2', pos: [L.sawX - 0.34 * S, deckY + 0.18 * S, L.sawZ + 0.96 * S], size: [0.46 * S, 0.38 * S, 0.42 * S], ry: (rand() - 0.5) * 0.10 },
        { name: 'quarry_cut_block_3', pos: [L.sawX + 0.10 * S, deckY + 0.62 * S, L.sawZ + 0.60 * S], size: [0.44 * S, 0.36 * S, 0.40 * S], ry: (rand() - 0.5) * 0.12 }
    ];
    for (const blk of blockSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeRoundedBox(blk.size[0], blk.size[1], blk.size[2], 0.035 * S, 2, 2.4));
        const bm = makeMesh(blk.name, bGeo, matStone);
        bm.position.set(blk.pos[0], blk.pos[1], blk.pos[2]);
        bm.rotation.y = blk.ry;
        animGroup.add(bm);
        bGeo.dispose();
    }

    // 6. Back-3/4 Polish: Rear Exhaust Manifold, Pipe Flanges & Coal Bunker
    const manifold = makeMesh(
        'rear_exhaust_manifold',
        makeRoundedBox(L.baseW * 0.56, 0.24 * S, 0.24 * S, 0.04 * S, 2, 2.5),
        matCastIron
    );
    manifold.position.set(0, L.pipeY, -L.baseD * 0.38);
    animGroup.add(manifold);
    makeStrutBetween('manifold_leg_l', [-L.baseW * 0.20, terraceTopY - 0.02 * S, -L.baseD * 0.38], [-L.baseW * 0.20, L.pipeY, -L.baseD * 0.38], 0.055 * S, matCastIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('manifold_leg_r', [L.baseW * 0.20, terraceTopY - 0.02 * S, -L.baseD * 0.38], [L.baseW * 0.20, L.pipeY, -L.baseD * 0.38], 0.055 * S, matCastIron, { parent: animGroup, embed: 0.02 * S });

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.045 * S],
        [0.125 * S, 0.045 * S], [0.125 * S, 0.20 * S], [0, 0.20 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const flange = makeMesh(`quarry_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matBrass);
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.baseW * 0.28), L.pipeY, -L.baseD * 0.38);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    const coalBin = makeMesh(
        'rear_coal_bunker',
        makeRecessedPanel(0.76 * S, 0.44 * S, 0.52 * S, 0.06 * S, 0.22 * S, 0.02 * S, { upAxis: '+y' }),
        matTimber
    );
    coalBin.position.set(L.boilerX - 0.22 * S, terraceTopY + 0.20 * S, -L.baseD * 0.34);
    animGroup.add(coalBin);

    // 7. Quarry Work Lanterns (Clamped Strictly Inside Plinth)
    const postGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.05 * S, 0.12 * S], [0.042 * S, 0.96 * S], [0, 0.96 * S]], 10);
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.08 * S, 0.10 * S], [0, 0.14 * S]], 10);
    const lanternBulbGeo = new THREE.SphereGeometry(0.085 * S, 10, 8);
    const lanternPositions = [
        [-L.baseW * 0.42, L.baseD * 0.38],
        [L.baseW * 0.42, -L.baseD * 0.36]
    ];
    for (const [li, [lx, lz]] of lanternPositions.entries()) {
        const baseY = lz < 0 ? terraceTopY - 0.02 * S : deckY - 0.02 * S;
        const lp = makeMesh(`quarry_lantern_post_${li + 1}`, postGeo, matCastIron);
        lp.position.set(lx, baseY, lz);
        const lb = makeMesh(`quarry_lantern_bulb_${li + 1}`, lanternBulbGeo, matGlow, false);
        lb.position.set(lx, baseY + 1.02 * S, lz);
        const lc = makeMesh(`quarry_lantern_cap_${li + 1}`, lanternCapGeo, matBrass);
        lc.position.set(lx, baseY + 1.09 * S, lz);
        animGroup.add(lp, lb, lc);
    }
    postGeo.dispose(); lanternCapGeo.dispose(); lanternBulbGeo.dispose();

    // 8. Optional Overhead Iron Derrick Hoist & Suspended Stone Block (Structure Knob)
    if (hasDerrickHoist) {
        const derrickX1 = L.gearX + 0.32 * S;
        const derrickX2 = L.baseW * 0.40;
        const derrickZ = L.baseD * 0.24;
        const derrickTopY = deckY + 2.38 * S;
        const midX = (derrickX1 + derrickX2) * 0.5;

        makeStrutBetween('derrick_post_l', [derrickX1, deckY - 0.02 * S, derrickZ], [derrickX1, derrickTopY, derrickZ], 0.075 * S, matCastIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('derrick_post_r', [derrickX2, deckY - 0.02 * S, derrickZ], [derrickX2, derrickTopY, derrickZ], 0.075 * S, matCastIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('derrick_brace_l', [derrickX1, deckY + 1.65 * S, derrickZ], [derrickX1 + 0.42 * S, derrickTopY, derrickZ], 0.045 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('derrick_brace_r', [derrickX2, deckY + 1.65 * S, derrickZ], [derrickX2 - 0.42 * S, derrickTopY, derrickZ], 0.045 * S, matBrass, { parent: animGroup, embed: 0.03 * S });

        const topBeam = markNamedPart(makeMesh(
            'derrick_gantry_beam',
            bakeConvexEdgeHighlight(makeRoundedBox((derrickX2 - derrickX1) + 0.38 * S, 0.20 * S, 0.24 * S, 0.035 * S, 2, 2.5)),
            matCastIron
        ));
        topBeam.position.set(midX, derrickTopY + 0.04 * S, derrickZ);
        animGroup.add(topBeam);

        const pulley = makeMesh('derrick_pulley_sheave', new THREE.TorusGeometry(0.14 * S, 0.038 * S, 8, 16), matBrass);
        pulley.position.set(midX, derrickTopY - 0.14 * S, derrickZ);
        animGroup.add(pulley);

        const hoistBlockY = deckY + 1.04 * S;
        makeStrutBetween('derrick_hoist_cable', [midX, derrickTopY - 0.14 * S, derrickZ], [midX, hoistBlockY + 0.24 * S, derrickZ], 0.022 * S, matCastIron, { parent: animGroup, embed: 0.03 * S });

        const yoke = makeMesh('derrick_lifting_yoke', makeRoundedBox(0.56 * S, 0.08 * S, 0.14 * S, 0.02 * S, 1, 2.5), matBrass);
        yoke.position.set(midX, hoistBlockY + 0.24 * S, derrickZ);
        animGroup.add(yoke);
        makeStrutBetween('derrick_clamp_l', [midX - 0.24 * S, hoistBlockY + 0.24 * S, derrickZ], [midX - 0.24 * S, hoistBlockY - 0.02 * S, derrickZ], 0.024 * S, matCastIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('derrick_clamp_r', [midX + 0.24 * S, hoistBlockY + 0.24 * S, derrickZ], [midX + 0.24 * S, hoistBlockY - 0.02 * S, derrickZ], 0.024 * S, matCastIron, { parent: animGroup, embed: 0.02 * S });

        const hoistedBlock = markNamedPart(makeMesh(
            'derrick_hoisted_stone',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.40 * S, 0.42 * S, 0.035 * S, 2, 2.4)),
            matStone
        ));
        hoistedBlock.position.set(midX, hoistBlockY, derrickZ);
        animGroup.add(hoistedBlock);
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.baseW * 0.28 - 0.20 * S, L.pipeY, -L.baseD * 0.38], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.baseW * 0.28 + 0.20 * S, L.pipeY, -L.baseD * 0.38], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('cargo_slot_1', animGroup, [(railStartX + railEndX) * 0.5, deckY + 0.09 * S, railZCenter], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinth, terrace, cliffMesh], { name: 'col_quarry_bedrock', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([boilerPedestal, boilerDrum, chimney, gearbox], { name: 'col_quarry_machinery', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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