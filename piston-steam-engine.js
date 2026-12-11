// Asset: piston_steam_engine | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Horizontal Reciprocating Piston Steam Engine with Spoked Flywheel, Crosshead Linkage & Watt Governor
export const meta = {
    id: 'piston_steam_engine',
    name: 'Piston Steam Engine',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'reciprocating_piston'],
    sceneTags: ['steam', 'engine', 'piston', 'flywheel', 'steampunk', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'victorian_brass', options: ['victorian_brass', 'cast_iron_copper', 'emerald_locomotive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spokeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasGovernor: { type: 'boolean', group: 'structure', default: true },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Victorian Brass Engine',
            values: { colorway: 'victorian_brass', accentColor: '', spokeCount: 6, hasGovernor: true, hasValveWheel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Spoke Unit',
            values: { colorway: 'cast_iron_copper', accentColor: '', spokeCount: 4, hasGovernor: false, hasValveWheel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Emerald Locomotive',
            values: { colorway: 'emerald_locomotive', accentColor: '', spokeCount: 8, hasGovernor: true, hasValveWheel: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Pressurized Furnace',
            values: { colorway: 'victorian_brass', accentColor: '#FF9E2C', spokeCount: 6, hasGovernor: true, hasValveWheel: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean Copper Drive',
            values: { colorway: 'cast_iron_copper', accentColor: '#00E5FF', spokeCount: 8, hasGovernor: false, hasValveWheel: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['steampunk_pressure_boiler', 'brass_gear_transmission', 'industrial_steam_pipe_junction', 'clockwork_water_pump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['victorian_brass', 'cast_iron_copper', 'emerald_locomotive'], 'victorian_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spokeCount = clampInt(options.spokeCount, 4, 8, 6);
    const hasGovernor = options.hasGovernor !== undefined ? Boolean(options.hasGovernor) : true;
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spokeCount, hasGovernor, hasValveWheel, nightMode, scale: S });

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
        victorian_brass: {
            iron: '#343B44',
            brass: '#D4A24C',
            copper: '#B86B43',
            steel: '#B8C4D0',
            plinth: '#4C525C',
            valve: '#C93B4B',
            glow: '#FF9E2C'
        },
        cast_iron_copper: {
            iron: '#2B3038',
            brass: '#C99658',
            copper: '#C46E42',
            steel: '#C4CFD8',
            plinth: '#3E434D',
            valve: '#D47B2C',
            glow: '#00E5FF'
        },
        emerald_locomotive: {
            iron: '#244A3D',
            brass: '#DEB054',
            copper: '#B56940',
            steel: '#C8D2DC',
            plinth: '#434952',
            valve: '#C93B4B',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.victorian_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spokeCount,
        hasGovernor,
        hasValveWheel,
        plinthW: 1.72 * S,
        plinthH: 0.16 * S,
        plinthD: 0.96 * S,
        bedW: 1.54 * S,
        bedH: 0.14 * S,
        bedD: 0.78 * S,
        bedTopY: 0.29 * S,
        axleY: 0.76 * S,
        crankX: 0.42 * S,
        flywheelZ: -0.08 * S,
        crankPlaneZ: 0.18 * S,
        rFlywheel: 0.44 * S,
        rCrank: 0.13 * S,
        cylX: -0.46 * S,
        cylLen: 0.50 * S,
        rCyl: 0.175 * S,
        crossheadX: -0.08 * S,
        govX: -0.46 * S,
        govZ: -0.20 * S,
        govPivotY: 1.08 * S,
        rFlyball: 0.048 * S,
        manifoldX: -0.46 * S,
        manifoldY: 0.54 * S,
        manifoldZ: -0.24 * S,
        valveX: -0.64 * S,
        valveY: 0.88 * S,
        valveZ: -0.24 * S,
        rGauge: 0.095 * S,
        rValve: 0.13 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matPlinth = makeMat('mat_steam_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matIron = makeMat('mat_steam_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_steam_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCopper = makeMat('mat_steam_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_steam_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matFlywheelRim = makeMat('mat_steam_flywheel_rim', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_z'
    });
    const matFlywheelBrass = makeMat('mat_steam_flywheel_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matFlywheelSteel = makeMat('mat_steam_flywheel_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGovBrass = makeMat('mat_steam_gov_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGovSteel = makeMat('mat_steam_gov_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matValvePaint = makeMat('mat_steam_valve_paint', 'primary_surface', {
        color: pal.valve, roughness: 0.42, metalness: 0.14, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_steam_glass', 'glass_clear', {
        color: '#C8ECFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_steam_furnace_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.victorian_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_steam_plinth) matByName.mat_steam_plinth.color.set(p.plinth);
        if (matByName.mat_steam_iron) matByName.mat_steam_iron.color.set(p.iron);
        if (matByName.mat_steam_flywheel_rim) matByName.mat_steam_flywheel_rim.color.set(p.iron);
        if (matByName.mat_steam_brass) matByName.mat_steam_brass.color.set(p.brass);
        if (matByName.mat_steam_flywheel_brass) matByName.mat_steam_flywheel_brass.color.set(p.brass);
        if (matByName.mat_steam_gov_brass) matByName.mat_steam_gov_brass.color.set(p.brass);
        if (matByName.mat_steam_copper) matByName.mat_steam_copper.color.set(p.copper);
        if (matByName.mat_steam_steel) matByName.mat_steam_steel.color.set(p.steel);
        if (matByName.mat_steam_flywheel_steel) matByName.mat_steam_flywheel_steel.color.set(p.steel);
        if (matByName.mat_steam_gov_steel) matByName.mat_steam_gov_steel.color.set(p.steel);
        if (matByName.mat_steam_valve_paint) matByName.mat_steam_valve_paint.color.set(p.valve);
        if (matByName.mat_steam_furnace_glow) {
            matByName.mat_steam_furnace_glow.color.set(g);
            setDayEmissive(matByName.mat_steam_furnace_glow, g, 0.32);
            setNightEmissive(matByName.mat_steam_furnace_glow, g, 1.60);
        }
    });

    // 1. Foundation Plinth & Cast-Iron Bedplate
    const plinth = markNamedPart(makeMesh('engine_foundation_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 2, L.smooth), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const bedplate = markNamedPart(makeMesh('engine_bedplate', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.bedH, L.bedD, 0.024 * S, 2, L.smooth)), matIron));
    bedplate.position.set(0, L.plinthH + L.bedH * 0.5 - 0.01 * S, 0);
    animGroup.add(bedplate);

    const boltGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.052 * S, 0.008 * S, 1, 2.6);
    for (const [idx, bx] of [-0.66 * S, 0, 0.66 * S].entries()) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`engine_anchor_bolt_${idx + 1}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(bx, L.bedTopY + 0.014 * S, sz * (L.bedD * 0.42));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const matNameplate = makeCanvasDecal('mat_steam_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2114';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E5B85C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F6D98B';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV STEAM', w * 0.5, h * 0.52, w - 36);
    }, { width: 512, height: 128, transparent: false, roughness: 0.28, metalness: 0.48 });
    mountSurfaceDecal('engine_nameplate_decal', bedplate, matNameplate, [0.40 * S, 0.095 * S], {
        face: '+z', offsetUV: [-0.22 * S, 0], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 2. Horizontal Steam Cylinder & Steam Chest Assembly
    const cylGroup = new THREE.Group();
    cylGroup.name = 'engine_cylinder_assembly';
    animGroup.add(cylGroup);

    const saddleGeo = makeRoundedBox(0.11 * S, 0.34 * S, 0.28 * S, 0.018 * S, 2, 2.5);
    for (const [idx, sx] of [L.cylX - 0.16 * S, L.cylX + 0.16 * S].entries()) {
        const saddle = makeMesh(`engine_cyl_saddle_${idx + 1}`, saddleGeo, matIron);
        saddle.position.set(sx, L.bedTopY + 0.155 * S, L.crankPlaneZ);
        cylGroup.add(saddle);
    }
    saddleGeo.dispose();

    const cylGeo = makeLatheProfile([
        [0, -L.cylLen * 0.5],
        [L.rCyl * 1.12, -L.cylLen * 0.5],
        [L.rCyl * 1.12, -L.cylLen * 0.40],
        [L.rCyl, -L.cylLen * 0.38],
        [L.rCyl, L.cylLen * 0.38],
        [L.rCyl * 1.12, L.cylLen * 0.40],
        [L.rCyl * 1.12, L.cylLen * 0.5],
        [0, L.cylLen * 0.5]
    ], 20);
    cylGeo.rotateZ(-Math.PI * 0.5);
    const cylBarrel = markNamedPart(makeMesh('engine_cylinder_barrel', bakeConvexEdgeHighlight(cylGeo), matIron));
    cylBarrel.position.set(L.cylX, L.axleY, L.crankPlaneZ);
    cylGroup.add(cylBarrel);
    cylGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rCyl + 0.008 * S, 0.013 * S, 8, 20);
    bandGeo.rotateY(Math.PI * 0.5);
    for (const [idx, bx] of [-0.14 * S, 0, 0.14 * S].entries()) {
        const band = makeMesh(`engine_cyl_band_${idx + 1}`, bandGeo, matBrass);
        band.position.set(L.cylX + bx, L.axleY, L.crankPlaneZ);
        cylGroup.add(band);
    }
    bandGeo.dispose();

    const rearCapGeo = makeLatheProfile([
        [0, 0],
        [L.rCyl * 0.92, 0],
        [L.rCyl * 0.86, 0.04 * S],
        [L.rCyl * 0.42, 0.065 * S],
        [0, 0.072 * S]
    ], 16);
    rearCapGeo.rotateZ(Math.PI * 0.5);
    const rearCap = makeMesh('engine_cyl_head_rear', rearCapGeo, matBrass);
    rearCap.position.set(L.cylX - L.cylLen * 0.5 + 0.008 * S, L.axleY, L.crankPlaneZ);
    cylGroup.add(rearCap);
    rearCapGeo.dispose();

    const glandGeo = makeLatheProfile([
        [0, 0],
        [0.078 * S, 0],
        [0.078 * S, 0.036 * S],
        [0.056 * S, 0.042 * S],
        [0.056 * S, 0.095 * S],
        [0.042 * S, 0.105 * S],
        [0, 0.105 * S]
    ], 14);
    glandGeo.rotateZ(-Math.PI * 0.5);
    const gland = markNamedPart(makeMesh('engine_stuffing_box', glandGeo, matBrass));
    gland.position.set(L.cylX + L.cylLen * 0.5 - 0.01 * S, L.axleY, L.crankPlaneZ);
    cylGroup.add(gland);
    glandGeo.dispose();

    const steamChest = markNamedPart(makeMesh('engine_steam_chest', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.16 * S, 0.24 * S, 0.02 * S, 2, 2.5)), matIron));
    steamChest.position.set(L.cylX, L.axleY + L.rCyl + 0.06 * S, L.crankPlaneZ);
    cylGroup.add(steamChest);

    const chestLid = makeMesh('engine_steam_chest_lid', makeRoundedBox(0.41 * S, 0.038 * S, 0.27 * S, 0.012 * S, 2, 2.6), matBrass);
    chestLid.position.set(L.cylX, L.axleY + L.rCyl + 0.145 * S, L.crankPlaneZ);
    cylGroup.add(chestLid);

    // Sight Glass Furnace Indicator (Localized Emissive Core <= 10%)
    const sightX = L.cylX + 0.12 * S;
    const sightY = L.axleY + L.rCyl + 0.06 * S;
    const sightZ = L.crankPlaneZ + 0.135 * S;
    const sightCoreGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.095 * S, 10);
    const sightCore = markNamedPart(makeMesh('engine_sight_glass_core', sightCoreGeo, matGlow, false));
    sightCore.position.set(sightX, sightY, sightZ);
    sightCoreGeo.dispose();
    const sightTubeGeo = new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.105 * S, 12);
    const sightTube = makeMesh('engine_sight_glass_tube', sightTubeGeo, matGlass, false);
    sightTube.position.set(sightX, sightY, sightZ);
    sightTubeGeo.dispose();
    const sightCapGeo = new THREE.CylinderGeometry(0.044 * S, 0.044 * S, 0.022 * S, 12);
    for (const sy of [-1, 1]) {
        const cap = makeMesh(`engine_sight_cap_${sy > 0 ? 'top' : 'bot'}`, sightCapGeo, matBrass);
        cap.position.set(sightX, sightY + sy * 0.056 * S, sightZ);
        cylGroup.add(cap);
    }
    sightCapGeo.dispose();
    cylGroup.add(sightCore, sightTube);

    // Pressure Gauge Dial (Circular Lathe Case + clipCircle Decal)
    const gaugeX = L.cylX - 0.06 * S;
    const gaugeY = L.axleY + L.rCyl + 0.28 * S;
    const gaugeZ = L.crankPlaneZ + 0.04 * S;
    const gaugeStalk = makeStrutBetween('engine_gauge_stalk', [gaugeX, L.axleY + L.rCyl + 0.14 * S, gaugeZ], [gaugeX, gaugeY - L.rGauge * 0.85, gaugeZ], 0.018 * S, matBrass, { embed: 0.014 * S, parent: cylGroup });
    const gaugeCaseGeo = makeLatheProfile([
        [0, -0.036 * S],
        [L.rGauge, -0.036 * S],
        [L.rGauge * 1.06, -0.024 * S],
        [L.rGauge * 1.06, 0.028 * S],
        [L.rGauge * 0.94, 0.036 * S],
        [0, 0.036 * S]
    ], 18);
    gaugeCaseGeo.rotateX(Math.PI * 0.5);
    const gaugeCase = markNamedPart(makeMesh('engine_pressure_gauge_case', gaugeCaseGeo, matBrass));
    gaugeCase.position.set(gaugeX, gaugeY, gaugeZ);
    cylGroup.add(gaugeCase);
    gaugeCaseGeo.dispose();

    const matGauge = makeCanvasDecal('mat_steam_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F7EFE0';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3A2E20';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.35, -Math.PI * 0.35, Math.PI * 0.12); ctx2d.stroke();
        ctx2d.strokeStyle = '#252932';
        ctx2d.lineWidth = 5;
        for (let i = 0; i < 9; i++) {
            const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * w * 0.28);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * w * 0.39);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#252932';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.73, w * 0.45);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.32);
        ctx2d.stroke();
        ctx2d.fillStyle = '#3A2E20';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: '#FFF2D6', dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('engine_pressure_gauge_dial', gaugeCase, matGauge, [L.rGauge * 1.66, L.rGauge * 1.66], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: cylGroup
    });

    // 3. Crosshead Guide Bars & Reciprocating Piston Slide Pivot
    const stanchion = markNamedPart(makeMesh('engine_crosshead_stanchion', makeRoundedBox(0.11 * S, 0.54 * S, 0.16 * S, 0.018 * S, 2, 2.5), matIron));
    stanchion.position.set(0.06 * S, L.bedTopY + 0.26 * S, L.crankPlaneZ);
    animGroup.add(stanchion);

    for (const sy of [-1, 1]) {
        makeStrutBetween(
            `engine_guide_bar_${sy > 0 ? 'top' : 'bot'}`,
            [L.cylX + L.cylLen * 0.48, L.axleY + sy * 0.088 * S, L.crankPlaneZ],
            [0.06 * S, L.axleY + sy * 0.088 * S, L.crankPlaneZ],
            0.018 * S, matSteel, { embed: 0.02 * S, parent: animGroup }
        );
    }

    const pistonSlidePivot = markNamedPart(mountPivotAtLocal('piston_slide_pivot', animGroup, [L.crossheadX, L.axleY, L.crankPlaneZ], {
        role: 'piston_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['x'],
        limitsMeters: { x: [-0.11 * S, 0.11 * S] }, slideAxis: [1, 0, 0]
    }));
    const crossheadBlock = markNamedPart(makeMesh('engine_crosshead_block', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.155 * S, 0.11 * S, 0.014 * S, 2, 2.5)), matBrass));
    pistonSlidePivot.add(crossheadBlock);
    makeStrutBetween('engine_piston_rod', [-0.26 * S, 0, 0], [-0.04 * S, 0, 0], 0.022 * S, matSteel, { embed: 0.02 * S, parent: pistonSlidePivot });

    // 4. Main Bearing Pedestals & Rotating Flywheel Crankshaft (rotor_pivot)
    const bearingGeo = makeRoundedBox(0.16 * S, 0.54 * S, 0.11 * S, 0.02 * S, 2, 2.5);
    const capGeo = makeRoundedBox(0.18 * S, 0.06 * S, 0.125 * S, 0.014 * S, 2, 2.5);
    for (const [tag, bz] of [['front', 0.06 * S], ['rear', -0.22 * S]]) {
        const ped = markNamedPart(makeMesh(`engine_bearing_${tag}`, bearingGeo, matIron));
        ped.position.set(L.crankX, L.bedTopY + 0.255 * S, bz);
        const cap = makeMesh(`engine_bearing_cap_${tag}`, capGeo, matBrass);
        cap.position.set(L.crankX, L.axleY + 0.09 * S, bz);
        animGroup.add(ped, cap);
    }
    bearingGeo.dispose();
    capGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.crankX, L.axleY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const shaftGeo = makeLatheProfile([
        [0, -0.28 * S],
        [0.042 * S, -0.28 * S],
        [0.042 * S, 0.15 * S],
        [0, 0.15 * S]
    ], 14);
    shaftGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('engine_crankshaft', shaftGeo, matFlywheelSteel));
    shaftGeo.dispose();

    // Heavy Spoked Flywheel centered strictly at [0, 0, L.flywheelZ] (radial_z AO)
    const rimGeo = new THREE.TorusGeometry(L.rFlywheel - 0.045 * S, 0.048 * S, 12, 28);
    const flywheelRim = markNamedPart(makeMesh('engine_flywheel_rim', rimGeo, matFlywheelRim));
    flywheelRim.position.set(0, 0, L.flywheelZ);
    rotorPivot.add(flywheelRim);
    rimGeo.dispose();

    const trimRingGeo = new THREE.TorusGeometry(L.rFlywheel - 0.09 * S, 0.016 * S, 8, 24);
    const trimRing = makeMesh('engine_flywheel_brass_ring', trimRingGeo, matFlywheelBrass);
    trimRing.position.set(0, 0, L.flywheelZ);
    rotorPivot.add(trimRing);
    trimRingGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.072 * S],
        [0.105 * S, -0.072 * S],
        [0.105 * S, 0.072 * S],
        [0, 0.072 * S]
    ], 16);
    hubGeo.rotateX(Math.PI * 0.5);
    const flywheelHub = markNamedPart(makeMesh('engine_flywheel_hub', hubGeo, matFlywheelBrass));
    flywheelHub.position.set(0, 0, L.flywheelZ);
    rotorPivot.add(flywheelHub);
    hubGeo.dispose();

    const spokeLen = L.rFlywheel - 0.11 * S;
    const spokeGeo = makeRoundedBox(0.044 * S, spokeLen, 0.036 * S, 0.009 * S, 1, 2.5);
    for (let i = 0; i < L.spokeCount; i++) {
        const ang = (i / L.spokeCount) * Math.PI * 2;
        const spoke = makeMesh(`engine_flywheel_spoke_${i + 1}`, spokeGeo, matFlywheelRim);
        spoke.position.set(Math.cos(ang) * (spokeLen * 0.5 + 0.04 * S), Math.sin(ang) * (spokeLen * 0.5 + 0.04 * S), L.flywheelZ);
        spoke.rotation.z = ang - Math.PI * 0.5;
        rotorPivot.add(spoke);
    }
    spokeGeo.dispose();

    // Front Crank Disc & Crankpin
    const crankDiscGeo = makeLatheProfile([
        [0, -0.026 * S],
        [0.185 * S, -0.026 * S],
        [0.185 * S, 0.026 * S],
        [0, 0.026 * S]
    ], 18);
    crankDiscGeo.rotateX(Math.PI * 0.5);
    const crankDisc = markNamedPart(makeMesh('engine_crank_disc', crankDiscGeo, matFlywheelRim));
    crankDisc.position.set(0, 0, 0.135 * S);
    rotorPivot.add(crankDisc);
    crankDiscGeo.dispose();

    const pinGeo = makeLatheProfile([
        [0, 0],
        [0.032 * S, 0],
        [0.032 * S, 0.075 * S],
        [0.042 * S, 0.075 * S],
        [0.042 * S, 0.092 * S],
        [0, 0.092 * S]
    ], 12);
    pinGeo.rotateX(Math.PI * 0.5);
    const crankPin = makeMesh('engine_crankpin', pinGeo, matFlywheelBrass);
    crankPin.position.set(-L.rCrank, 0, 0.13 * S);
    rotorPivot.add(crankPin);
    pinGeo.dispose();

    // Articulated Connecting Rod bridging Crosshead (piston_slide_pivot) <-> Crankpin (rotor_pivot)
    buildTelescopingPiston(
        'engine_conrod',
        pistonSlidePivot, [0.035 * S, 0, 0],
        rotorPivot, [-L.rCrank, 0, L.crankPlaneZ],
        [0.026 * S, 0.018 * S],
        { cylinder: matSteel, rod: matBrass },
        { embed: 0.016 * S, maxExtensionMeters: 0.28 * S }
    );

    // 5. Rear Steam Manifold, Copper Piping & Exhaust Relief Stack (back_34 + top_down polish)
    const manifoldGeo = makeLatheProfile([
        [0, -0.22 * S],
        [0.105 * S, -0.22 * S],
        [0.105 * S, 0.22 * S],
        [0, 0.22 * S]
    ], 16);
    manifoldGeo.rotateZ(-Math.PI * 0.5);
    const manifold = markNamedPart(makeMesh('engine_steam_manifold', manifoldGeo, matCopper));
    manifold.position.set(L.manifoldX, L.manifoldY, L.manifoldZ);
    animGroup.add(manifold);
    manifoldGeo.dispose();

    const manifoldLegGeo = makeRoundedBox(0.08 * S, 0.24 * S, 0.14 * S, 0.014 * S, 1, 2.5);
    for (const [idx, mx] of [L.manifoldX - 0.13 * S, L.manifoldX + 0.13 * S].entries()) {
        const mLeg = makeMesh(`engine_manifold_leg_${idx + 1}`, manifoldLegGeo, matIron);
        mLeg.position.set(mx, L.bedTopY + 0.115 * S, L.manifoldZ);
        animGroup.add(mLeg);
    }
    manifoldLegGeo.dispose();

    const intakePipeGeo = makeTaperedTube([
        [L.manifoldX - 0.18 * S, L.manifoldY + 0.06 * S, L.manifoldZ],
        [L.manifoldX - 0.18 * S, L.axleY + 0.14 * S, L.manifoldZ],
        [L.manifoldX - 0.10 * S, L.axleY + 0.21 * S, 0],
        [L.cylX - 0.08 * S, L.axleY + L.rCyl + 0.08 * S, L.crankPlaneZ]
    ], 0.036 * S, 16, 10);
    animGroup.add(markNamedPart(makeMesh('engine_copper_intake_pipe', intakePipeGeo, matCopper)));
    intakePipeGeo.dispose();

    const exhaustPipeGeo = makeTaperedTube([
        [L.cylX + 0.10 * S, L.axleY + L.rCyl + 0.06 * S, L.crankPlaneZ - 0.06 * S],
        [L.manifoldX + 0.14 * S, L.axleY + 0.10 * S, L.manifoldZ + 0.04 * S],
        [L.manifoldX + 0.16 * S, L.manifoldY + 0.04 * S, L.manifoldZ]
    ], 0.032 * S, 14, 10);
    animGroup.add(makeMesh('engine_copper_exhaust_pipe', exhaustPipeGeo, matCopper));
    exhaustPipeGeo.dispose();

    const stackGeo = makeLatheProfile([
        [0, 0],
        [0.052 * S, 0],
        [0.044 * S, 0.04 * S],
        [0.032 * S, 0.24 * S],
        [0.054 * S, 0.27 * S],
        [0.054 * S, 0.30 * S],
        [0.028 * S, 0.30 * S],
        [0, 0.28 * S]
    ], 14);
    const reliefStack = markNamedPart(makeMesh('engine_relief_whistle_stack', stackGeo, matBrass));
    reliefStack.position.set(L.manifoldX + 0.16 * S, L.manifoldY + 0.08 * S, L.manifoldZ);
    animGroup.add(reliefStack);
    stackGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.055 * S, 0],
        [0.11 * S, 0],
        [0.11 * S, 0.032 * S],
        [0.075 * S, 0.032 * S],
        [0.075 * S, 0.15 * S],
        [0.055 * S, 0.15 * S]
    ], 14);
    const portA = markNamedPart(makeMesh('engine_pipe_port_a', flangeGeo, matBrass));
    portA.rotation.z = Math.PI * 0.5;
    portA.position.set(L.manifoldX - 0.21 * S, L.manifoldY, L.manifoldZ);
    const portB = markNamedPart(makeMesh('engine_pipe_port_b', flangeGeo, matBrass));
    portB.rotation.x = -Math.PI * 0.5;
    portB.position.set(L.manifoldX + 0.16 * S, L.manifoldY, L.manifoldZ - 0.09 * S);
    animGroup.add(portA, portB);
    flangeGeo.dispose();

    // 6. Optional Watt Centrifugal Flyball Governor (hasGovernor)
    if (L.hasGovernor) {
        const colGeo = makeLatheProfile([
            [0, 0],
            [0.072 * S, 0],
            [0.056 * S, 0.05 * S],
            [0.038 * S, 0.42 * S],
            [0.062 * S, 0.45 * S],
            [0, 0.45 * S]
        ], 14);
        const govCol = markNamedPart(makeMesh('engine_governor_column', colGeo, matIron));
        govCol.position.set(L.govX, L.manifoldY + 0.08 * S, L.govZ);
        animGroup.add(govCol);
        colGeo.dispose();

        const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.govX, L.govPivotY, L.govZ], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 48, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const bevelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, 0.078 * S, 0.058 * S, 0.48), 0.028 * S, 0.006 * S, { axis: 'y', bevelSegments: 1 }));
        gearPivot.add(makeMesh('engine_governor_bevel_gear', bevelGeo, matGovBrass));
        bevelGeo.dispose();

        const spindleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.28 * S, 10);
        const spindle = makeMesh('engine_governor_spindle', spindleGeo, matGovSteel);
        spindle.position.set(0, 0.14 * S, 0);
        gearPivot.add(spindle);
        spindleGeo.dispose();

        const collarGeo = new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.044 * S, 12);
        const collar = makeMesh('engine_governor_collar', collarGeo, matGovBrass);
        collar.position.set(0, 0.09 * S, 0);
        gearPivot.add(collar);
        collarGeo.dispose();

        const finialGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
        const finial = makeMesh('engine_governor_finial', finialGeo, matGovBrass);
        finial.position.set(0, 0.285 * S, 0);
        gearPivot.add(finial);
        finialGeo.dispose();

        const ballGeo = new THREE.SphereGeometry(L.rFlyball, 12, 10);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `engine_governor_arm_${sgn > 0 ? 'l' : 'r'}`,
                [0, 0.25 * S, 0], [sgn * 0.13 * S, 0.12 * S, 0],
                0.011 * S, matGovSteel, { embed: 0.012 * S, parent: gearPivot }
            );
            makeStrutBetween(
                `engine_governor_link_${sgn > 0 ? 'l' : 'r'}`,
                [0, 0.09 * S, 0], [sgn * 0.08 * S, 0.16 * S, 0],
                0.009 * S, matGovSteel, { embed: 0.01 * S, parent: gearPivot }
            );
            const ball = makeMesh(`engine_governor_flyball_${sgn > 0 ? 'l' : 'r'}`, ballGeo, matGovBrass);
            ball.position.set(sgn * 0.135 * S, 0.115 * S, 0);
            gearPivot.add(ball);
        }
        ballGeo.dispose();
    } else {
        const domeGeo = makeLatheProfile([
            [0, 0],
            [0.076 * S, 0],
            [0.072 * S, 0.06 * S],
            [0.048 * S, 0.11 * S],
            [0, 0.125 * S]
        ], 14);
        const capDome = markNamedPart(makeMesh('engine_manifold_dome_cap', domeGeo, matBrass));
        capDome.position.set(L.govX, L.manifoldY + 0.09 * S, L.govZ);
        animGroup.add(capDome);
        domeGeo.dispose();
    }

    // 7. Optional Throttle Valve Handwheel (hasValveWheel)
    if (L.hasValveWheel) {
        makeStrutBetween('engine_valve_stem', [L.valveX, L.manifoldY + 0.08 * S, L.valveZ], [L.valveX, L.valveY, L.valveZ], 0.018 * S, matBrass, { embed: 0.016 * S, parent: animGroup });
        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [L.valveX, L.valveY, L.valveZ], {
            role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        }));
        const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.02 * S, 8, 16);
        vRimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(makeMesh('engine_valve_wheel_rim', vRimGeo, matValvePaint));
        vRimGeo.dispose();
        const vSpokeGeo = makeRoundedBox(L.rValve * 1.9, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('engine_valve_spoke_1', vSpokeGeo, matValvePaint);
        const sp2 = makeMesh('engine_valve_spoke_2', vSpokeGeo, matValvePaint);
        sp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        vSpokeGeo.dispose();
        const vNutGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.032 * S, 8);
        valvePivot.add(makeMesh('engine_valve_nut', vNutGeo, matGovBrass));
        vNutGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.manifoldX - 0.36 * S, L.manifoldY, L.manifoldZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.manifoldX + 0.16 * S, L.manifoldY, L.manifoldZ - 0.24 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('exhaust_fx', animGroup, [L.manifoldX + 0.16 * S, L.manifoldY + 0.39 * S, L.manifoldZ], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinth, bedplate], { name: 'col_engine_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(cylGroup, { name: 'col_engine_cylinder', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_engine_flywheel', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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