// Asset: rocket_soil_drill | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Grounded tripod/quad-pod bore frame, spinning helical auger + crown gear, optional rocket booster pods, telemetry console & gauges

export const meta = {
    id: 'rocket_soil_drill',
    name: 'Rocket Soil Drill',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['rocket', 'drill', 'soil', 'space', 'planetary', 'extractor', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_orange', options: ['orbital_orange', 'lunar_white', 'deep_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drillHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        legCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 4, step: 1 },
        hasBoosterPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Core Drill', values: { colorway: 'orbital_orange', accentColor: '', drillHeight: 1.0, legCount: 3, hasBoosterPods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Lunar Probe', values: { colorway: 'lunar_white', accentColor: '', drillHeight: 0.85, legCount: 3, hasBoosterPods: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Quad-Pod Rig', values: { colorway: 'deep_cobalt', accentColor: '', drillHeight: 1.25, legCount: 4, hasBoosterPods: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Bore', values: { colorway: 'orbital_orange', accentColor: '#00E5FF', drillHeight: 1.05, legCount: 3, hasBoosterPods: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Quad Explorer', values: { colorway: 'lunar_white', accentColor: '#FF9E2C', drillHeight: 1.10, legCount: 4, hasBoosterPods: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lunar_sample_rover', 'orbital_fuel_silo', 'exoplanet_comms_relay', 'cryo_core_canister'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_orange', 'lunar_white', 'deep_cobalt'], 'orbital_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drillHeight = clamp(options.drillHeight, 0.85, 1.25, 1.0);
    const legCount = clampInt(options.legCount, 3, 4, 3);
    const hasBoosterPods = options.hasBoosterPods !== undefined ? Boolean(options.hasBoosterPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, drillHeight, legCount, hasBoosterPods, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_orange: { hull: '#D96432', trim: '#363D48', trimDark: '#232830', steel: '#B8C4D0', brass: '#D4A24C', soil: '#6D5242', glow: '#00E5FF' },
        lunar_white: { hull: '#DCE4EC', trim: '#3A414A', trimDark: '#262C36', steel: '#C2CDD8', brass: '#D4A24C', soil: '#666B74', glow: '#FF9E2C' },
        deep_cobalt: { hull: '#2B5B9E', trim: '#343C48', trimDark: '#1E232B', steel: '#B8C4D0', brass: '#D4A24C', soil: '#5B4C48', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const H = drillHeight * S;
    const L = strictLayout({
        S, H, legCount, hasBoosterPods,
        boreH: 0.20 * S,
        rBoreOuter: 0.42 * S,
        rBoreInner: 0.24 * S,
        rSoilMound: 0.56 * S,
        footSpreadR: 0.96 * S,
        rFoot: 0.16 * S,
        footH: 0.08 * S,
        hullBotY: 0.78 * H,
        hullMidY: 1.48 * H,
        hullTopY: 2.28 * H,
        noseTopY: 2.74 * H,
        rHullBot: 0.44 * S,
        rHullMid: 0.52 * S,
        rHullTop: 0.36 * S,
        drillPivotY: 0.68 * H,
        drillLen: 0.72 * H,
        rDrillTop: 0.14 * S,
        rDrillTip: 0.025 * S,
        rGear: 0.34 * S,
        rPod: 0.145 * S,
        rTank: 0.115 * S,
        rGauge: 0.105 * S,
        rDish: 0.18 * S
    });

    const matHull = makeMat('mat_drill_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.28,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_drill_frame', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82
    });
    const matRubber = makeMat('mat_drill_rubber', 'secondary_trim', {
        color: pal.trimDark, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matSoil = makeMat('mat_drill_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matSteel = makeMat('mat_drill_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDrill = makeMat('mat_drill_auger', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_drill_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_drill_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_drill_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drill_hull) matByName.mat_drill_hull.color.set(p.hull);
        if (matByName.mat_drill_frame) matByName.mat_drill_frame.color.set(p.trim);
        if (matByName.mat_drill_soil) matByName.mat_drill_soil.color.set(p.soil);
        if (matByName.mat_drill_core_glow) {
            matByName.mat_drill_core_glow.color.set(g);
            setDayEmissive(matByName.mat_drill_core_glow, g, 0.35);
            setNightEmissive(matByName.mat_drill_core_glow, g, 1.65);
        }
    });

    // 1. Grounded Regolith Mound & Armored Bore Collar
    const soilGeo = makeLatheProfile([
        [0, 0], [L.rSoilMound, 0], [L.rSoilMound * 0.92, 0.06 * S],
        [L.rBoreOuter * 1.06, 0.12 * S], [L.rBoreInner * 0.85, 0.08 * S], [0, 0.02 * S]
    ], lodSeg(18, 12));
    animGroup.add(markNamedPart(makeMesh('drill_soil_mound', soilGeo, matSoil)));
    soilGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0.02 * S], [L.rBoreOuter, 0.02 * S], [L.rBoreOuter * 0.96, L.boreH * 0.65],
        [L.rBoreOuter * 0.86, L.boreH], [L.rBoreInner, L.boreH],
        [L.rBoreInner, 0.05 * S], [0, 0.05 * S]
    ], lodSeg(20, 12));
    animGroup.add(markNamedPart(makeMesh('drill_bore_collar', collarGeo, matFrame)));
    collarGeo.dispose();

    const boreRingGeo = new THREE.TorusGeometry(L.rBoreOuter * 0.82, 0.024 * S, 8, lodSeg(20, 12));
    boreRingGeo.rotateX(Math.PI * 0.5);
    const boreRing = makeMesh('drill_bore_trim_ring', boreRingGeo, matBrass);
    boreRing.position.set(0, L.boreH + 0.008 * S, 0);
    animGroup.add(boreRing);
    boreRingGeo.dispose();

    // 2. Primary Rocket Fuselage & Stepped Nosecone
    const hullGeo = makeLatheProfile([
        [0, L.hullBotY],
        [L.rHullBot * 0.86, L.hullBotY],
        [L.rHullBot, L.hullBotY + 0.09 * H],
        [L.rHullMid, L.hullBotY + 0.38 * H],
        [L.rHullMid * 1.02, L.hullMidY + 0.16 * H],
        [L.rHullTop * 1.16, L.hullTopY - 0.12 * H],
        [L.rHullTop, L.hullTopY],
        [L.rHullTop * 0.56, L.noseTopY - 0.14 * H],
        [L.rHullTop * 0.22, L.noseTopY],
        [0, L.noseTopY]
    ], lodSeg(24, 16));
    const hullMesh = markNamedPart(makeMesh('drill_rocket_hull', hullGeo, matHull));
    animGroup.add(hullMesh);
    hullGeo.dispose();

    const waistRingGeo = makeLatheProfile([
        [L.rHullMid * 0.96, L.hullBotY + 0.06 * H],
        [L.rHullMid * 1.07, L.hullBotY + 0.09 * H],
        [L.rHullMid * 1.07, L.hullBotY + 0.21 * H],
        [L.rHullMid * 0.96, L.hullBotY + 0.24 * H]
    ], lodSeg(20, 12));
    animGroup.add(markNamedPart(makeMesh('drill_waist_armor_ring', waistRingGeo, matFrame)));
    waistRingGeo.dispose();

    const shoulderRingGeo = makeLatheProfile([
        [L.rHullTop * 1.06, L.hullTopY - 0.14 * H],
        [L.rHullTop * 1.18, L.hullTopY - 0.11 * H],
        [L.rHullTop * 1.18, L.hullTopY - 0.02 * H],
        [L.rHullTop * 0.98, L.hullTopY + 0.01 * H]
    ], lodSeg(20, 12));
    animGroup.add(makeMesh('drill_shoulder_collar', shoulderRingGeo, matBrass));
    shoulderRingGeo.dispose();

    const noseCapGeo = makeLatheProfile([
        [0, L.noseTopY - 0.04 * H], [0.105 * S, L.noseTopY - 0.04 * H],
        [0.095 * S, L.noseTopY + 0.04 * S], [0.065 * S, L.noseTopY + 0.08 * S], [0, L.noseTopY + 0.08 * S]
    ], 12);
    animGroup.add(makeMesh('drill_nose_beacon_base', noseCapGeo, matFrame));
    noseCapGeo.dispose();

    const beaconDome = markNamedPart(makeMesh('drill_nose_beacon', new THREE.SphereGeometry(0.068 * S, 12, 8), matGlow, false));
    beaconDome.position.set(0, L.noseTopY + 0.105 * S, 0);
    animGroup.add(beaconDome);

    // 3. Tripod / Quad-Pod Landing Legs & Structural Truss
    const footPadGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.94, L.footH * 0.55],
        [L.rFoot * 0.62, L.footH], [0, L.footH]
    ], 12);
    const kneeCapGeo = new THREE.SphereGeometry(0.082 * S, 10, 8);
    const legAngleOffset = legCount === 3 ? Math.PI / 3 : Math.PI / 4;

    for (let i = 0; i < legCount; i++) {
        const ang = legAngleOffset + (i * Math.PI * 2) / legCount;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const tag = `leg_${i + 1}`;

        const footX = cx * L.footSpreadR;
        const footZ = cz * L.footSpreadR;
        const foot = markNamedPart(makeMesh(`drill_footpad_${i + 1}`, footPadGeo, matRubber));
        foot.position.set(footX, 0, footZ);
        animGroup.add(foot);

        const kneeX = cx * (L.footSpreadR * 0.72);
        const kneeY = L.hullBotY + 0.04 * H;
        const kneeZ = cz * (L.footSpreadR * 0.72);
        const knee = makeMesh(`drill_knee_joint_${i + 1}`, kneeCapGeo, matBrass);
        knee.position.set(kneeX, kneeY, kneeZ);
        animGroup.add(knee);

        const upperAnchor = [cx * (L.rHullMid * 0.88), L.hullBotY + 0.16 * H, cz * (L.rHullMid * 0.88)];
        const midAnchor = [cx * (L.rHullBot * 0.86), L.hullBotY + 0.04 * H, cz * (L.rHullBot * 0.86)];
        const kneePos = [kneeX, kneeY, kneeZ];
        const footAnchor = [footX, L.footH * 0.65, footZ];
        const boreAnchor = [cx * (L.rBoreOuter * 0.86), L.boreH * 0.62, cz * (L.rBoreOuter * 0.86)];

        makeStrutBetween(`drill_${tag}_upper_arm`, upperAnchor, kneePos, [0.056 * S, 0.048 * S], matFrame, { embed: 0.03 * S, radialSeg: 10, parent: animGroup });
        makeStrutBetween(`drill_${tag}_lower_leg`, kneePos, footAnchor, [0.054 * S, 0.044 * S], matSteel, { embed: 0.025 * S, radialSeg: 10, parent: animGroup });
        makeStrutBetween(`drill_${tag}_inner_brace`, midAnchor, boreAnchor, [0.036 * S, 0.036 * S], matFrame, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`drill_${tag}_foot_tie`, boreAnchor, footAnchor, [0.030 * S, 0.028 * S], matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
    }
    footPadGeo.dispose();
    kneeCapGeo.dispose();

    // 4. Front Telemetry Console, Core Sample Window & Circular Pressure Dial (+Z)
    const consoleGeo = makeRecessedPanel(0.38 * S, 0.32 * S, 0.11 * S, 0.042 * S, 0.036 * S, 0.012 * S, { upAxis: '+z' });
    const consoleMesh = markNamedPart(makeMesh('drill_telemetry_console', consoleGeo, matFrame));
    consoleMesh.position.set(0, L.hullMidY - 0.04 * H, L.rHullMid + 0.01 * S);
    animGroup.add(consoleMesh);
    consoleGeo.dispose();

    const matScreen = makeCanvasDecal('mat_drill_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E3A52';
        ctx2d.lineWidth = 4;
        for (let y = 40; y < h; y += 44) {
            ctx2d.beginPath(); ctx2d.moveTo(16, y); ctx2d.lineTo(w - 16, y); ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('DEPTH 42.8M', 24, 58, w - 48);
        ctx2d.fillStyle = '#E6F1FF';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('CORE: BASALT', 24, 108, w - 48);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(24, 142, Math.round((w - 48) * 0.78), 26);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(24, 142, w - 48, 26);
        ctx2d.fillStyle = '#8FD3F4';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('TORQUE NOMINAL', 24, 212, w - 48);
    }, { width: 320, height: 256, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
    mountSurfaceDecal('drill_telemetry_screen', consoleMesh, matScreen, [0.28 * S, 0.22 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, insideRecess: true, recessDepth: 0.036 * S, parent: animGroup
    });

    // Core sample chamber viewport above console
    const chamberFrameGeo = makeRoundedBox(0.24 * S, 0.34 * S, 0.14 * S, 0.025 * S, 2, 2.4);
    const chamberFrame = makeMesh('drill_sample_chamber_frame', chamberFrameGeo, matFrame);
    chamberFrame.position.set(0, L.hullMidY + 0.36 * H, L.rHullMid * 0.88);
    animGroup.add(chamberFrame);
    chamberFrameGeo.dispose();

    const sampleCoreGeo = makeLatheProfile([[0, -0.11 * S], [0.052 * S, -0.11 * S], [0.052 * S, 0.11 * S], [0, 0.11 * S]], 12);
    const sampleCore = markNamedPart(makeMesh('drill_core_sample_glow', sampleCoreGeo, matGlow, false));
    sampleCore.position.set(0, L.hullMidY + 0.36 * H, L.rHullMid * 0.88 + 0.02 * S);
    animGroup.add(sampleCore);
    sampleCoreGeo.dispose();

    const sampleGlassGeo = makeRoundedBox(0.17 * S, 0.25 * S, 0.04 * S, 0.012 * S, 2, 2.4);
    const sampleGlass = makeMesh('drill_sample_glass', sampleGlassGeo, matGlass, false);
    sampleGlass.position.set(0, L.hullMidY + 0.36 * H, L.rHullMid * 0.88 + 0.062 * S);
    animGroup.add(sampleGlass);
    sampleGlassGeo.dispose();

    // Circular Pressure Gauge Dial on front-right shoulder
    const dialHousingGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.055 * S],
        [L.rGauge, 0.072 * S], [0, 0.072 * S]
    ], 16);
    dialHousingGeo.rotateX(Math.PI * 0.5);
    const dialHousing = markNamedPart(makeMesh('drill_pressure_gauge_housing', dialHousingGeo, matBrass));
    dialHousing.position.set(-0.28 * S, L.hullMidY + 0.14 * H, L.rHullMid * 0.86);
    animGroup.add(dialHousing);
    dialHousingGeo.dispose();

    const matDial = makeCanvasDecal('mat_drill_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 1.2, Math.PI * 1.85); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.2 });
    mountSurfaceDecal('drill_pressure_dial_face', dialHousing, matDial, [L.rGauge * 1.76, L.rGauge * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Rear Propellant Tanks, Cooling Louvers, Side Pipe Ports & Asymmetric Comms Mast
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.65, 0.02 * S], [L.rTank, 0.09 * S],
        [L.rTank, 0.66 * H], [L.rTank * 0.65, 0.73 * H], [0, 0.75 * H]
    ], 14);
    const strapGeo = new THREE.TorusGeometry(L.rTank * 1.04, 0.015 * S, 6, 14);
    strapGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const tx = sx * 0.20 * S;
        const ty = L.hullBotY + 0.30 * H;
        const tz = -(L.rHullMid + L.rTank * 0.62);
        const tank = markNamedPart(makeMesh(`drill_rear_tank_${sx > 0 ? 'l' : 'r'}`, tankGeo, matSteel));
        tank.position.set(tx, ty, tz);
        animGroup.add(tank);
        for (const f of [0.24, 0.68]) {
            const strap = makeMesh(`drill_tank_strap_${sx > 0 ? 'l' : 'r'}_${f > 0.5 ? 'top' : 'bot'}`, strapGeo, matBrass);
            strap.position.set(tx, ty + f * 0.75 * H, tz);
            animGroup.add(strap);
        }
        makeStrutBetween(`drill_tank_mount_${sx > 0 ? 'l' : 'r'}`, [tx * 0.65, ty + 0.38 * H, -L.rHullMid * 0.85], [tx, ty + 0.38 * H, tz], 0.036 * S, matFrame, { embed: 0.025 * S, parent: animGroup });
    }
    tankGeo.dispose();
    strapGeo.dispose();

    const finGeo = makeRoundedBox(0.36 * S, 0.028 * S, 0.075 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`drill_rear_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.hullTopY - 0.34 * H + f * 0.11 * H, -(L.rHullTop * 1.08));
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Side Flanged Pipe Ports (-X / +X)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.135 * S, 0.035 * S],
        [0.105 * S, 0.035 * S], [0.105 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const port = markNamedPart(makeMesh(`drill_pipe_port_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * (L.rHullMid * 0.92), L.hullMidY - 0.12 * H, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Macro Asymmetric Hero Accent: Upper Shoulder Telemetry Dish & Mast (+X / -Z)
    const mastBase = [0.28 * S, L.hullTopY - 0.06 * H, -0.18 * S];
    const mastTip = [0.46 * S, L.noseTopY + 0.12 * S, -0.26 * S];
    makeStrutBetween('drill_comms_mast', mastBase, mastTip, [0.026 * S, 0.018 * S], matSteel, { embed: 0.03 * S, radialSeg: 8, parent: animGroup });
    const dishGeo = makeLatheProfile([
        [0, 0], [L.rDish * 0.35, 0.015 * S], [L.rDish, 0.068 * S],
        [L.rDish * 0.96, 0.082 * S], [L.rDish * 0.32, 0.032 * S], [0, 0.024 * S]
    ], 16);
    const dish = markNamedPart(makeMesh('drill_comms_dish', dishGeo, matBrass));
    dish.position.set(mastTip[0], mastTip[1], mastTip[2]);
    dish.rotation.set(0.45, 0.35, -0.30);
    animGroup.add(dish);
    dishGeo.dispose();

    // 6. Optional Radial Rocket Downforce Booster Pods (Structure Knob)
    if (hasBoosterPods) {
        const podBodyGeo = makeLatheProfile([
            [0, 0], [L.rPod * 0.84, 0], [L.rPod, 0.09 * S],
            [L.rPod, 0.58 * H], [L.rPod * 0.62, 0.72 * H], [0, 0.78 * H]
        ], 14);
        const nozzleGeo = makeLatheProfile([
            [0, -0.18 * S], [L.rPod * 0.88, -0.18 * S], [L.rPod * 0.66, -0.06 * S],
            [L.rPod * 0.50, 0.02 * S], [0, 0.02 * S]
        ], 14);
        const throatGeo = new THREE.SphereGeometry(L.rPod * 0.52, 10, 8);

        for (let i = 0; i < legCount; i++) {
            const ang = legAngleOffset + ((i + 0.5) * Math.PI * 2) / legCount;
            const cx = Math.cos(ang);
            const cz = Math.sin(ang);
            const podR = L.rHullMid + L.rPod * 1.18;
            const px = cx * podR;
            const py = L.hullMidY - 0.14 * H;
            const pz = cz * podR;

            const pod = markNamedPart(makeMesh(`drill_booster_pod_${i + 1}`, podBodyGeo, matHull));
            pod.position.set(px, py, pz);
            animGroup.add(pod);

            const nozzle = makeMesh(`drill_booster_nozzle_${i + 1}`, nozzleGeo, matFrame);
            nozzle.position.set(px, py, pz);
            animGroup.add(nozzle);

            const throat = makeMesh(`drill_booster_glow_${i + 1}`, throatGeo, matGlow, false);
            throat.scale.set(1, 0.45, 1);
            throat.position.set(px, py - 0.14 * S, pz);
            animGroup.add(throat);

            makeStrutBetween(`drill_booster_pylon_${i + 1}`,
                [cx * (L.rHullMid * 0.86), py + 0.34 * H, cz * (L.rHullMid * 0.86)],
                [px, py + 0.34 * H, pz], 0.046 * S, matFrame, { embed: 0.03 * S, parent: animGroup }
            );
            addSocket(`thruster_fx_${i + 1}`, animGroup, [px, py - 0.19 * S, pz], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });
        }
        podBodyGeo.dispose();
        nozzleGeo.dispose();
        throatGeo.dispose();
    }

    // 7. Central Rotary Drive Gear & Helical Auger Assembly (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.drillPivotY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.80, 0.46), 0.095 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    const driveGear = markNamedPart(makeMesh('drill_drive_crown_gear', cogGeo, matDrill));
    driveGear.position.set(0, 0.04 * S, 0);
    rotorPivot.add(driveGear);
    cogGeo.dispose();

    const shaftGeo = makeLatheProfile([
        [0, -L.drillLen],
        [L.rDrillTip, -L.drillLen + 0.06 * S],
        [L.rDrillTop * 0.72, -L.drillLen * 0.52],
        [L.rDrillTop, 0.02 * S],
        [L.rDrillTop * 1.15, 0.16 * H],
        [0, 0.16 * H]
    ], lodSeg(16, 10));
    rotorPivot.add(markNamedPart(makeMesh('drill_auger_shaft', shaftGeo, matDrill)));
    shaftGeo.dispose();

    const augerFluteGeo = wrapRibbonOnSurface(
        (_y, t) => L.rDrillTip + (L.rDrillTop - L.rDrillTip) * Math.pow(t, 0.78),
        -L.drillLen + 0.07 * S,
        -0.06 * S,
        { turns: 2.8, samples: lodSeg(48, 30), thickness: 0.024 * S, width: 0.065 * S, embed: 0.014 * S, profile: 'strap' }
    );
    rotorPivot.add(markNamedPart(makeMesh('drill_auger_flutes', augerFluteGeo, matDrill)));
    augerFluteGeo.dispose();

    const rawTipGeo = new THREE.ConeGeometry(L.rDrillTop * 0.48, 0.14 * S, 6);
    rawTipGeo.rotateX(Math.PI);
    const tipGeo = bakeConvexEdgeHighlight(makeFaceted(rawTipGeo, true));
    const drillTip = makeMesh('drill_carbide_tip', tipGeo, matBrass);
    drillTip.position.set(0, -L.drillLen + 0.04 * S, 0);
    rotorPivot.add(drillTip);
    tipGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rHullMid * 0.92 + 0.14 * S), L.hullMidY - 0.12 * H, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rHullMid * 0.92 + 0.14 * S, L.hullMidY - 0.12 * H, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_drill_tip', animGroup, [0, 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_impact'] });

    addCollider({
        name: 'col_drill_fuselage', type: 'capsule', parentNode: animGroup,
        center: [0, L.hullMidY, 0], radius: L.rHullMid * 1.15, height: L.noseTopY - L.boreH, axis: 'y', layer: 'mechanism'
    });
    addAutoCollider(animGroup, { name: 'col_drill_footprint', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}