// Asset: factory_smokestack | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Monumental industrial smokestack with brick/concrete furnace pedestal, tapered lathe flue,
// steel tension bands, asymmetric intake flue & catwalk ladder, and aviation warning beacons.

export const meta = {
    id: 'factory_smokestack',
    name: 'Industrial Factory Smokestack',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 5.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'vfx_exhaust_emitter'],
    sceneTags: ['factory', 'smokestack', 'chimney', 'industrial', 'tower', 'landmark', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brick_iron', options: ['brick_iron', 'concrete_hazard', 'steel_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.12, step: 0.04 },
        hasCatwalkAndFlue: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.08, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Red Brick Foundry Stack', values: { colorway: 'brick_iron', accentColor: '', stackRatio: 1.0, hasCatwalkAndFlue: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Concrete Chimney', values: { colorway: 'concrete_hazard', accentColor: '', stackRatio: 0.92, hasCatwalkAndFlue: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Steel Smelter', values: { colorway: 'steel_foundry', accentColor: '', stackRatio: 1.12, hasCatwalkAndFlue: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Shift Beacon', values: { colorway: 'brick_iron', accentColor: '#FF4D2E', stackRatio: 1.04, hasCatwalkAndFlue: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Hazard Tower', values: { colorway: 'concrete_hazard', accentColor: '#FF9E2C', stackRatio: 1.08, hasCatwalkAndFlue: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['industrial_boiler_house', 'factory_steam_turbine', 'heavy_pipe_manifold', 'factory_cooling_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brick_iron', 'concrete_hazard', 'steel_foundry'], 'brick_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackRatio = clamp(options.stackRatio, 0.92, 1.12, 1.0);
    const hasCatwalkAndFlue = options.hasCatwalkAndFlue !== undefined ? Boolean(options.hasCatwalkAndFlue) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.92, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, stackRatio, hasCatwalkAndFlue, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        brick_iron: {
            shaft: '#A84B3B', pedestal: '#8A4236', concrete: '#7A8088',
            iron: '#3A404A', steel: '#8B97A4', hazard: '#E8E4DA',
            hazardAlt: '#D94332', beacon: '#FF3B2F', furnace: '#FF9E2C'
        },
        concrete_hazard: {
            shaft: '#9EA4AC', pedestal: '#767D87', concrete: '#5E656F',
            iron: '#323842', steel: '#A8B3BE', hazard: '#E04B2F',
            hazardAlt: '#F0EDE6', beacon: '#FF5232', furnace: '#FFAA33'
        },
        steel_foundry: {
            shaft: '#555E6B', pedestal: '#424954', concrete: '#646B75',
            iron: '#2C313A', steel: '#B4C0CC', hazard: '#E8A832',
            hazardAlt: '#2C313A', beacon: '#FF4528', furnace: '#FF8C1A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.brick_iron;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const furnaceHex = resolveHex(accentColor, pal.furnace);

    const L = strictLayout({
        S,
        apronW: 10.2 * S, apronH: 0.38 * S,
        plinthW: 9.2 * S, plinthH: 1.10 * S,
        pedestalW: 6.2 * S, pedestalH: 4.60 * S, pedestalTaper: 0.90,
        rShaftBot: 2.28 * S, rShaftTop: 1.20 * S,
        stackH: 19.8 * S * stackRatio,
        crownH: 1.15 * S,
        mastH: 1.75 * S
    });

    const matShaft = makeMat('mat_stack_shaft', 'stone_mineral', { color: pal.shaft, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matPedestal = makeMat('mat_stack_pedestal', 'stone_mineral', { color: pal.pedestal, roughness: 0.86, metalness: 0.02, weathering: 'subtle' });
    const matConcrete = makeMat('mat_stack_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.90, metalness: 0.02 });
    const matSoot = makeMat('mat_stack_soot', 'secondary_trim', { color: '#1F2228', roughness: 0.92, metalness: 0.02 });
    const matIron = makeMat('mat_stack_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88 });
    const matSteel = makeMat('mat_stack_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_stack_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matHazard = makeMat('mat_stack_hazard', 'primary_surface', { color: pal.hazard, roughness: 0.46, metalness: 0.04 });
    const matHazardAlt = makeMat('mat_stack_hazard_alt', 'secondary_trim', { color: pal.hazardAlt, roughness: 0.46, metalness: 0.04 });
    const matBeacon = makeMat('mat_stack_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.85 : 0.40,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.40,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matFurnace = makeMat('mat_stack_furnace_glow', 'emissive_core', {
        color: furnaceHex, roughness: 0.16, metalness: 0.04,
        emissive: furnaceHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: furnaceHex, dayEmissiveIntensity: 0.35,
        nightEmissive: furnaceHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brick_iron;
        const bHex = rHex(applied.accentColor, p.beacon);
        const fHex = rHex(applied.accentColor, p.furnace);
        if (matByName.mat_stack_shaft) matByName.mat_stack_shaft.color.set(p.shaft);
        if (matByName.mat_stack_pedestal) matByName.mat_stack_pedestal.color.set(p.pedestal);
        if (matByName.mat_stack_concrete) matByName.mat_stack_concrete.color.set(p.concrete);
        if (matByName.mat_stack_iron) matByName.mat_stack_iron.color.set(p.iron);
        if (matByName.mat_stack_steel) matByName.mat_stack_steel.color.set(p.steel);
        if (matByName.mat_stack_hazard) matByName.mat_stack_hazard.color.set(p.hazard);
        if (matByName.mat_stack_hazard_alt) matByName.mat_stack_hazard_alt.color.set(p.hazardAlt);
        if (matByName.mat_stack_beacon) {
            matByName.mat_stack_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_stack_beacon, bHex, 0.40);
            setNightEmissive(matByName.mat_stack_beacon, bHex, 1.85);
        }
        if (matByName.mat_stack_furnace_glow) {
            matByName.mat_stack_furnace_glow.color.set(fHex);
            setDayEmissive(matByName.mat_stack_furnace_glow, fHex, 0.35);
            setNightEmissive(matByName.mat_stack_furnace_glow, fHex, 1.55);
        }
    });

    const evalShaftRadius = (t) => L.rShaftBot + (L.rShaftTop - L.rShaftBot) * t;

    const makeRingGeo = (rIn, rOut, h, segs) => makeLatheProfile([
        [rIn, -h * 0.5], [rOut, -h * 0.5], [rOut, h * 0.5], [rIn, h * 0.5], [rIn, -h * 0.5]
    ], segs);

    // 1. Stepped Foundation Plinth
    const apron = makeMesh('smokestack_base_apron', makeRoundedBox(L.apronW, L.apronH, L.apronW, 0.12 * S, 1, 2.5), matConcrete);
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);

    const plinth = markNamedPart(makeMesh('smokestack_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.16 * S, 2, 2.5), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCap = makeMesh('smokestack_plinth_cap', makeRoundedBox(L.plinthW - 0.60 * S, 0.22 * S, L.plinthW - 0.60 * S, 0.06 * S, 1, 2.5), matIron);
    plinthCap.position.set(0, L.plinthH + 0.08 * S, 0);
    animGroup.add(plinthCap);

    // 2. Furnace Pedestal & Buttresses
    const pedBaseY = L.plinthH + 0.14 * S;
    const pedestal = markNamedPart(makeMesh('smokestack_furnace_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalW, 0.16 * S, 2, 2.5, L.pedestalTaper)), matPedestal));
    pedestal.position.set(0, pedBaseY + L.pedestalH * 0.5, 0);
    animGroup.add(pedestal);

    const pedDado = makeMesh('smokestack_pedestal_dado', makeRoundedBox(L.pedestalW + 0.28 * S, 0.92 * S, L.pedestalW + 0.28 * S, 0.10 * S, 1, 2.5), matConcrete);
    pedDado.position.set(0, pedBaseY + 0.44 * S, 0);
    animGroup.add(pedDado);

    const pedTopY = pedBaseY + L.pedestalH;
    const pedCornice = markNamedPart(makeMesh('smokestack_pedestal_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW * 0.96, 0.36 * S, L.pedestalW * 0.96, 0.08 * S, 2, 2.5)), matIron));
    pedCornice.position.set(0, pedTopY - 0.08 * S, 0);
    animGroup.add(pedCornice);

    const buttressGeo = makeRoundedBox(0.86 * S, L.pedestalH * 0.78, 0.86 * S, 0.10 * S, 1, 2.5, 0.74);
    const bollardGeo = makeRoundedBox(0.36 * S, 0.88 * S, 0.36 * S, 0.06 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const but = makeMesh(`smokestack_buttress_${tag}`, buttressGeo, matConcrete);
            but.position.set(sx * (L.pedestalW * 0.46), pedBaseY + L.pedestalH * 0.38, sz * (L.pedestalW * 0.46));
            animGroup.add(but);

            const bol = makeMesh(`smokestack_bollard_${tag}`, bollardGeo, matHazardAlt);
            placeOnPlinth(bol, plinth, { xRatio: sx * 0.86, zRatio: sz * 0.86, margin: 0.28 * S, embed: 0.04 * S });
            animGroup.add(bol);
        }
    }
    buttressGeo.dispose();
    bollardGeo.dispose();

    // 3. Front Recessed Furnace Access Vestibule & Rear/Side Service Louvers
    const vestH = 2.45 * S;
    const vestW = 2.15 * S;
    const vestD = 0.68 * S;
    const vestCenterY = pedBaseY + 1.32 * S;
    const pedHalfAtVest = L.pedestalW * 0.5 * (1 - (1 - L.pedestalTaper) * ((vestCenterY - vestH * 0.5 - pedBaseY) / L.pedestalH));
    const vestZ = pedHalfAtVest + vestD * 0.5 - 0.12 * S;

    const vestibule = markNamedPart(makeMesh('smokestack_furnace_vestibule', makeRecessedPanel(vestW, vestH, vestD, 0.24 * S, 0.36 * S, 0.05 * S), matIron));
    vestibule.position.set(0, vestCenterY, vestZ);
    animGroup.add(vestibule);

    const furnaceDoor = makeMesh('smokestack_furnace_door', makeRoundedBox(vestW - 0.56 * S, vestH - 0.56 * S, 0.14 * S, 0.04 * S, 1, 2.5), matSteel);
    furnaceDoor.position.set(0, vestCenterY, vestZ + vestD * 0.5 - 0.34 * S);
    animGroup.add(furnaceDoor);

    const furnaceSlit = makeMesh('smokestack_furnace_viewport', makeRoundedBox(0.86 * S, 0.28 * S, 0.08 * S, 0.03 * S, 1, 2.5), matFurnace, false);
    furnaceSlit.position.set(0, vestCenterY + 0.34 * S, vestZ + vestD * 0.5 - 0.25 * S);
    animGroup.add(furnaceSlit);

    const wheelGeo = makeRingGeo(0.18 * S, 0.26 * S, 0.08 * S, lodSeg(14, 10));
    wheelGeo.rotateX(Math.PI * 0.5);
    const doorWheel = makeMesh('smokestack_furnace_wheel', wheelGeo, matBrass);
    doorWheel.position.set(0.32 * S, vestCenterY - 0.22 * S, vestZ + vestD * 0.5 - 0.20 * S);
    animGroup.add(doorWheel);
    wheelGeo.dispose();

    const rearLouver = makeMesh('smokestack_rear_louver', makeRecessedPanel(2.2 * S, 1.65 * S, 0.42 * S, 0.20 * S, 0.22 * S, 0.04 * S, { upAxis: '-z' }), matIron);
    rearLouver.position.set(0, pedBaseY + 2.15 * S, -(pedHalfAtVest + 0.08 * S));
    animGroup.add(rearLouver);

    const sideLouver = makeMesh('smokestack_side_louver', makeRecessedPanel(0.42 * S, 1.55 * S, 2.0 * S, 0.18 * S, 0.20 * S, 0.04 * S, { upAxis: '-x' }), matIron);
    sideLouver.position.set(-(pedHalfAtVest + 0.08 * S), pedBaseY + 2.15 * S, 0);
    animGroup.add(sideLouver);

    const workLampGeo = makeRoundedBox(0.38 * S, 0.52 * S, 0.38 * S, 0.06 * S, 1, 2.5);
    const lampLensGeo = new THREE.SphereGeometry(0.16 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const lamp = makeMesh(`smokestack_rear_lamp_${sx > 0 ? 'l' : 'r'}`, workLampGeo, matIron);
        placeOnPlinth(lamp, plinth, { xRatio: sx * 0.44, zRatio: -0.84, margin: 0.24 * S, embed: 0.04 * S });
        animGroup.add(lamp);
        const lens = makeMesh(`smokestack_rear_lens_${sx > 0 ? 'l' : 'r'}`, lampLensGeo, matFurnace, false);
        lens.position.set(lamp.position.x, lamp.position.y + 0.32 * S, lamp.position.z);
        animGroup.add(lens);
    }
    workLampGeo.dispose();
    lampLensGeo.dispose();

    // 4. Main Tapered Smokestack Shaft, Base Collar, Tension Bands & Hazard Stripes
    const shaftBaseY = pedTopY + 0.06 * S;
    const segShaft = lodSeg(24, 16);
    const wallThick = 0.26 * S;
    const shaftPts = [
        [0, -0.08 * S],
        [L.rShaftBot + 0.14 * S, -0.08 * S],
        [L.rShaftBot + 0.14 * S, 0.45 * S],
        [L.rShaftBot, 0.65 * S],
        [evalShaftRadius(0.35), L.stackH * 0.35],
        [evalShaftRadius(0.70), L.stackH * 0.70],
        [L.rShaftTop, L.stackH],
        [L.rShaftTop - wallThick, L.stackH],
        [L.rShaftTop - wallThick, L.stackH - 1.55 * S],
        [0, L.stackH - 1.55 * S]
    ];
    const shaftGeo = makeLatheProfile(shaftPts, segShaft);
    const shaftMesh = markNamedPart(makeMesh('smokestack_main_shaft', shaftGeo, matShaft));
    shaftMesh.position.set(0, shaftBaseY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const collarGeo = makeRingGeo(L.rShaftBot * 0.88, L.rShaftBot + 0.34 * S, 0.68 * S, segShaft);
    const baseCollar = markNamedPart(makeMesh('smokestack_base_collar', collarGeo, matIron));
    baseCollar.position.set(0, shaftBaseY + 0.32 * S, 0);
    animGroup.add(baseCollar);
    collarGeo.dispose();

    const bandFracs = [0.16, 0.30, 0.44, 0.58, 0.74, 0.88];
    for (let bi = 0; bi < bandFracs.length; bi++) {
        const t = bandFracs[bi];
        const rAtT = evalShaftRadius(t);
        const bGeo = makeRingGeo(rAtT - 0.06 * S, rAtT + 0.12 * S, 0.28 * S, segShaft);
        const band = makeMesh(`smokestack_tension_band_${bi + 1}`, bGeo, matIron);
        band.position.set(0, shaftBaseY + L.stackH * t, 0);
        animGroup.add(band);
        bGeo.dispose();
    }

    const hazardSpecs = [
        { t: 0.80, h: 1.45 * S, mat: matHazard, name: 'smokestack_hazard_stripe_1' },
        { t: 0.91, h: 1.25 * S, mat: matHazardAlt, name: 'smokestack_hazard_stripe_2' }
    ];
    for (const hs of hazardSpecs) {
        const rMid = evalShaftRadius(hs.t);
        const hGeo = makeRingGeo(rMid - 0.04 * S, rMid + 0.045 * S, hs.h, segShaft);
        const stripe = makeMesh(hs.name, hGeo, hs.mat);
        stripe.position.set(0, shaftBaseY + L.stackH * hs.t, 0);
        animGroup.add(stripe);
        hGeo.dispose();
    }

    // 5. Exhaust Crown, Soot Rim, Lightning Arrestors & Aviation Warning Beacons
    const crownBaseY = shaftBaseY + L.stackH - 0.18 * S;
    const crownPts = [
        [L.rShaftTop - 0.10 * S, 0],
        [L.rShaftTop + 0.26 * S, 0.22 * S],
        [L.rShaftTop + 0.42 * S, L.crownH * 0.65],
        [L.rShaftTop + 0.32 * S, L.crownH],
        [L.rShaftTop - 0.24 * S, L.crownH],
        [L.rShaftTop - 0.24 * S, L.crownH - 0.36 * S],
        [L.rShaftTop - 0.10 * S, 0]
    ];
    const crownGeo = makeLatheProfile(crownPts, segShaft);
    const exhaustCrown = markNamedPart(makeMesh('smokestack_exhaust_crown', crownGeo, matIron));
    exhaustCrown.position.set(0, crownBaseY, 0);
    animGroup.add(exhaustCrown);
    crownGeo.dispose();

    const sootRingGeo = makeRingGeo(L.rShaftTop - 0.36 * S, L.rShaftTop - 0.18 * S, 0.38 * S, segShaft);
    const sootRim = makeMesh('smokestack_soot_rim', sootRingGeo, matSoot);
    sootRim.position.set(0, crownBaseY + L.crownH - 0.16 * S, 0);
    animGroup.add(sootRim);
    sootRingGeo.dispose();

    const crownTopY = crownBaseY + L.crownH;
    const beaconHousingGeo = makeRoundedBox(0.32 * S, 0.38 * S, 0.32 * S, 0.05 * S, 1, 2.5);
    const beaconDomeGeo = new THREE.SphereGeometry(0.18 * S, 10, 8);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bx = sx * (L.rShaftTop + 0.22 * S);
        const hMesh = makeMesh(`smokestack_beacon_housing_${tag}`, beaconHousingGeo, matSteel);
        hMesh.position.set(bx, crownTopY + 0.16 * S, 0);
        animGroup.add(hMesh);
        const dMesh = makeMesh(`smokestack_beacon_dome_${tag}`, beaconDomeGeo, matBeacon, false);
        dMesh.position.set(bx, crownTopY + 0.42 * S, 0);
        animGroup.add(dMesh);
    }
    beaconHousingGeo.dispose();
    beaconDomeGeo.dispose();

    const mastX = L.rShaftTop + 0.18 * S;
    const mastZ = -0.32 * S;
    makeStrutBetween('smokestack_lightning_mast', [mastX, crownTopY - 0.12 * S, mastZ], [mastX, crownTopY + L.mastH, mastZ], [0.075 * S, 0.025 * S], matSteel, { parent: animGroup, embed: 0.06 * S });
    makeStrutBetween('smokestack_lightning_brace', [L.rShaftTop - 0.04 * S, crownTopY - 0.10 * S, mastZ], [mastX, crownTopY + L.mastH * 0.48, mastZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.04 * S });

    // 6. 512px Industrial Stencil Plaques
    const matUnitSign = makeCanvasDecal('mat_stack_unit_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8A832';
        ctx2d.fillRect(0, 0, w, 26);
        ctx2d.fillRect(0, h - 26, w, 26);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 34, w - 28, h - 68);
        ctx2d.fillStyle = '#F2F4F8';
        ctx2d.font = 'bold 62px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('STACK 04', w * 0.5, h * 0.42, w - 64);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('HIGH TEMP EXHAUST', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 224, roughness: 0.42, metalness: 0.12, dayEmissive: furnaceHex, dayEmissiveIntensity: 0.12, nightEmissive: furnaceHex, nightEmissiveIntensity: 0.65 });
    mountSurfaceDecal('smokestack_unit_plaque', pedestal, matUnitSign, [2.75 * S, 1.05 * S], { face: '+z', offsetUV: [0, 1.48 * S], surfaceOffset: 0.022 * S, parent: animGroup });

    const matCautionSign = makeCanvasDecal('mat_stack_caution_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E8A832';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E2229';
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#1E2229';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAUTION', w * 0.5, h * 0.36, w - 60);
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('BOILER FLUE', w * 0.5, h * 0.68, w - 60);
    }, { width: 384, height: 256, roughness: 0.46, metalness: 0.06 });
    mountSurfaceDecal('smokestack_side_caution', pedestal, matCautionSign, [1.55 * S, 0.98 * S], { face: '-x', offsetUV: [0, 1.45 * S], surfaceOffset: 0.022 * S, parent: animGroup });

    // 7. Structure Toggle: Asymmetric Side Flue Duct, Pressure Manifold, Catwalk & Climbing Ladder
    if (hasCatwalkAndFlue) {
        const flueJoinY = shaftBaseY + L.stackH * 0.22;
        const rAtFlue = evalShaftRadius(0.22);
        const manifoldX = L.pedestalW * 0.5 + 1.25 * S;
        const manifoldY = pedBaseY + 1.05 * S;

        const manifoldBox = markNamedPart(makeMesh('smokestack_flue_manifold', makeRoundedBox(1.55 * S, 2.10 * S, 2.05 * S, 0.12 * S, 2, 2.5), matIron));
        manifoldBox.position.set(manifoldX, manifoldY, 0);
        animGroup.add(manifoldBox);

        const rFlue = 0.62 * S;
        const fluePts = [
            [manifoldX, manifoldY + 0.85 * S, 0],
            [manifoldX, flueJoinY - 0.55 * S, 0],
            [manifoldX - 0.55 * S, flueJoinY, 0],
            [rAtFlue - 0.25 * S, flueJoinY, 0]
        ];
        const flueGeo = makeTaperedTube(fluePts, rFlue, lodSeg(18, 12), lodSeg(14, 10));
        const fluePipe = markNamedPart(makeMesh('smokestack_intake_flue', flueGeo, matSteel));
        animGroup.add(fluePipe);
        flueGeo.dispose();

        const flangeGeo = makeRingGeo(rFlue - 0.04 * S, rFlue + 0.16 * S, 0.22 * S, lodSeg(14, 10));
        const flangeLow = makeMesh('smokestack_flue_flange_low', flangeGeo, matIron);
        flangeLow.position.set(manifoldX, manifoldY + 1.12 * S, 0);
        const flangeMid = makeMesh('smokestack_flue_flange_mid', flangeGeo, matIron);
        flangeMid.position.set(manifoldX, pedTopY + 1.35 * S, 0);
        animGroup.add(flangeLow, flangeMid);
        flangeGeo.dispose();

        makeStrutBetween('smokestack_flue_brace_f', [L.pedestalW * 0.44, pedTopY - 0.20 * S, 0.48 * S], [manifoldX, pedTopY + 1.15 * S, 0.34 * S], 0.09 * S, matIron, { parent: animGroup, embed: 0.06 * S });
        makeStrutBetween('smokestack_flue_brace_b', [L.pedestalW * 0.44, pedTopY - 0.20 * S, -0.48 * S], [manifoldX, pedTopY + 1.15 * S, -0.34 * S], 0.09 * S, matIron, { parent: animGroup, embed: 0.06 * S });

        const rGauge = 0.28 * S;
        const gaugeGeo = makeLatheProfile([[0, -0.08 * S], [rGauge, -0.08 * S], [rGauge, 0.08 * S], [0, 0.08 * S]], lodSeg(16, 12));
        gaugeGeo.rotateX(Math.PI * 0.5);
        const gaugeBody = makeMesh('smokestack_pressure_gauge', gaugeGeo, matBrass);
        gaugeBody.position.set(manifoldX, manifoldY + 0.32 * S, 1.04 * S);
        animGroup.add(gaugeBody);
        gaugeGeo.dispose();

        const matGaugeFace = makeCanvasDecal('mat_stack_gauge_face', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
            ctx2d.fillStyle = '#F4EFE4';
            ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.strokeStyle = '#2B3038'; ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(cx, cy, r - 6, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = '#D93B2B'; ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.arc(cx, cy, r - 24, -Math.PI * 0.15, Math.PI * 0.25); ctx2d.stroke();
            ctx2d.strokeStyle = '#1E2228'; ctx2d.lineWidth = 8;
            ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.58, cy - r * 0.36); ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.08 });
        mountSurfaceDecal('smokestack_gauge_dial', gaugeBody, matGaugeFace, [rGauge * 1.72, rGauge * 1.72], { face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup });

        // Upper Maintenance Catwalk Deck & Railings
        const catT = 0.72;
        const catY = shaftBaseY + L.stackH * catT;
        const rAtCat = evalShaftRadius(catT);
        const rDeckOut = rAtCat + 1.05 * S;

        const deckGeo = makeRingGeo(rAtCat - 0.08 * S, rDeckOut, 0.22 * S, segShaft);
        const catDeck = markNamedPart(makeMesh('smokestack_catwalk_deck', deckGeo, matIron));
        catDeck.position.set(0, catY, 0);
        animGroup.add(catDeck);
        deckGeo.dispose();

        const railTopGeo = makeRingGeo(rDeckOut - 0.12 * S, rDeckOut - 0.02 * S, 0.10 * S, segShaft);
        const railTop = makeMesh('smokestack_catwalk_handrail', railTopGeo, matHazard);
        railTop.position.set(0, catY + 1.08 * S, 0);
        const railMid = makeMesh('smokestack_catwalk_midrail', railTopGeo, matSteel);
        railMid.position.set(0, catY + 0.56 * S, 0);
        animGroup.add(railTop, railMid);
        railTopGeo.dispose();

        for (let ci = 0; ci < 6; ci++) {
            const ang = (ci / 6) * Math.PI * 2 + Math.PI / 6;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            makeStrutBetween(
                `smokestack_catwalk_bracket_${ci + 1}`,
                [ca * (rAtCat - 0.04 * S), catY - 0.92 * S, sa * (rAtCat - 0.04 * S)],
                [ca * (rDeckOut - 0.12 * S), catY - 0.06 * S, sa * (rDeckOut - 0.12 * S)],
                0.065 * S, matIron, { parent: animGroup, embed: 0.05 * S }
            );
            makeStrutBetween(
                `smokestack_catwalk_post_${ci + 1}`,
                [ca * (rDeckOut - 0.07 * S), catY + 0.06 * S, sa * (rDeckOut - 0.07 * S)],
                [ca * (rDeckOut - 0.07 * S), catY + 1.10 * S, sa * (rDeckOut - 0.07 * S)],
                0.045 * S, matSteel, { parent: animGroup, embed: 0.04 * S }
            );
        }

        // Climbing Ladder & Safety Cage on -X Side
        const ladBotY = pedTopY - 0.05 * S;
        const ladTopY = catY + 0.10 * S;
        const ladBotX = -(L.rShaftBot + 0.36 * S);
        const ladTopX = -(rAtCat + 0.38 * S);
        for (const sz of [-1, 1]) {
            const lz = sz * 0.24 * S;
            makeStrutBetween(`smokestack_ladder_rail_${sz > 0 ? 'f' : 'b'}`, [ladBotX, ladBotY, lz], [ladTopX, ladTopY, lz], 0.042 * S, matSteel, { parent: animGroup, embed: 0.04 * S });
        }
        const hoopGeo = makeRingGeo(0.32 * S, 0.38 * S, 0.08 * S, lodSeg(12, 8));
        for (let hi = 0; hi < 5; hi++) {
            const ht = (hi + 1) / 6;
            const hx = ladBotX + (ladTopX - ladBotX) * ht - 0.16 * S;
            const hy = ladBotY + (ladTopY - ladBotY) * ht;
            const hoop = makeMesh(`smokestack_ladder_cage_${hi + 1}`, hoopGeo, matIron);
            hoop.position.set(hx, hy, 0);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        addSocket('flue_intake_port', animGroup, [manifoldX + 0.80 * S, manifoldY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    }

    // 8. Mandatory Landmark Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.pedestalW * 0.5 + 0.72 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, crownTopY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinth, pedestal], { name: 'col_smokestack_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaftMesh, exhaustCrown], { name: 'col_smokestack_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}