// Asset: factory_chimney_stack | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Tapered industrial factory smokestack with boiler furnace base, spinning crown extractor fan, bypass condenser, ladder, and catwalk.

export const meta = {
    id: 'factory_chimney_stack',
    name: 'Factory Chimney Stack',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'night_beacon'],
    sceneTags: ['chimney', 'smokestack', 'factory', 'boiler', 'industrial', 'exhaust'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_iron', options: ['terracotta_iron', 'hazard_steel', 'industrial_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.4, max: 5.4, step: 0.2 },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasCatwalk: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Red Brick Smokestack', values: { colorway: 'terracotta_iron', accentColor: '', stackHeight: 4.4, bladeCount: 6, hasCatwalk: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Steel Flue', values: { colorway: 'hazard_steel', accentColor: '', stackHeight: 3.4, bladeCount: 4, hasCatwalk: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Industrial Tower', values: { colorway: 'industrial_olive', accentColor: '', stackHeight: 5.4, bladeCount: 8, hasCatwalk: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Furnace', values: { colorway: 'terracotta_iron', accentColor: '#FF5A36', stackHeight: 4.6, bladeCount: 6, hasCatwalk: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Hazard Stack', values: { colorway: 'hazard_steel', accentColor: '#FF9E2C', stackHeight: 4.8, bladeCount: 5, hasCatwalk: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['factory_boiler_tank', 'factory_conveyor_belt', 'factory_pipe_junction', 'golden_steam_turbine_gear'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_iron', 'hazard_steel', 'industrial_olive'], 'terracotta_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackHeight = clamp(options.stackHeight, 3.4, 5.4, 4.4);
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasCatwalk = options.hasCatwalk !== undefined ? Boolean(options.hasCatwalk) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, stackHeight, bladeCount, hasCatwalk, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        terracotta_iron: { shaft: '#9E4B3A', stripe: '#EAE3D2', iron: '#3A414A', brass: '#D4A24C', plinth: '#565D66', glow: '#FF7B29' },
        hazard_steel: { shaft: '#525C68', stripe: '#E8A838', iron: '#2C313A', brass: '#B8C4D0', plinth: '#3B4048', glow: '#FF3B4E' },
        industrial_olive: { shaft: '#586854', stripe: '#E6DFCE', iron: '#353B38', brass: '#D4A24C', plinth: '#4A504C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 2.55 * S,
        baseH: 0.24 * S,
        baseD: 2.35 * S,
        boilerW: 1.92 * S,
        boilerH: 1.48 * S,
        boilerD: 1.72 * S,
        boilerTaper: 0.92,
        stackBaseY: 1.64 * S,
        stackH: stackHeight * S,
        rStackBase: 0.72 * S,
        rStackTop: 0.48 * S,
        rCrownOuter: 0.57 * S,
        rCrownInner: 0.39 * S,
        throatDepth: 0.34 * S,
        portY: 0.92 * S,
        rDrum: 0.28 * S,
        drumH: 0.86 * S,
        rGauge: 0.14 * S,
        rValve: 0.17 * S
    });

    const stackTopY = L.stackBaseY + L.stackH;
    const evalShaftR = (y) => {
        const t = clamp((y - L.stackBaseY) / L.stackH, 0, 1, 0);
        return L.rStackBase + (L.rStackTop - L.rStackBase) * t;
    };

    const matPlinth = makeMat('mat_chim_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.89, metalness: 0.03 });
    const matShaft = makeMat('mat_chim_shaft', 'stone_mineral', { color: pal.shaft, roughness: 0.86, metalness: 0.04, weathering: 'subtle' });
    const matStripe = makeMat('mat_chim_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.56, metalness: 0.08 });
    const matIron = makeMat('mat_chim_iron', 'metal_hardware', { color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matBrass = makeMat('mat_chim_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matRotor = makeMat('mat_chim_rotor', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matValve = makeMat('mat_chim_valve', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matGlow = makeMat('mat_chim_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chim_plinth) matByName.mat_chim_plinth.color.set(p.plinth);
        if (matByName.mat_chim_shaft) matByName.mat_chim_shaft.color.set(p.shaft);
        if (matByName.mat_chim_stripe) matByName.mat_chim_stripe.color.set(p.stripe);
        if (matByName.mat_chim_iron) matByName.mat_chim_iron.color.set(p.iron);
        if (matByName.mat_chim_brass) matByName.mat_chim_brass.color.set(p.brass);
        if (matByName.mat_chim_rotor) matByName.mat_chim_rotor.color.set(p.brass);
        if (matByName.mat_chim_valve) matByName.mat_chim_valve.color.set(p.brass);
        if (matByName.mat_chim_glow) {
            matByName.mat_chim_glow.color.set(g);
            setDayEmissive(matByName.mat_chim_glow, g, 0.32);
            setNightEmissive(matByName.mat_chim_glow, g, 1.65);
        }
    });

    // Concrete foundation plinth + corner anchor bolts
    const plinth = markNamedPart(makeMesh('chimney_concrete_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.05 * S, 2, 2.5), matPlinth));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    const boltGeo = makeRoundedBox(0.09 * S, 0.05 * S, 0.09 * S, 0.014 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`chimney_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.022 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Primary boiler furnace base housing
    const boiler = markNamedPart(makeMesh(
        'chimney_boiler_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boilerW, L.boilerH, L.boilerD, 0.07 * S, 2, 2.5, L.boilerTaper)),
        matIron
    ));
    boiler.position.set(0, L.baseH + L.boilerH * 0.5 - 0.02 * S, 0);
    animGroup.add(boiler);

    const boilerCollar = makeMesh('chimney_boiler_collar', makeRoundedBox(L.boilerW * 0.96, 0.14 * S, L.boilerD * 0.96, 0.03 * S, 1, 2.5), matPlinth);
    boilerCollar.position.set(0, L.baseH + L.boilerH - 0.06 * S, 0);
    animGroup.add(boilerCollar);

    // Front recessed furnace inspection hatch proud of tapered +Z wall
    const hatchH = 0.72 * S;
    const hatchY = L.baseH + 0.58 * S;
    const hatchBotY = hatchY - hatchH * 0.5;
    const zFrontWall = (L.boilerD * 0.5) * (1 - (1 - L.boilerTaper) * ((hatchBotY - L.baseH) / L.boilerH));
    const frontHatch = markNamedPart(makeMesh(
        'chimney_furnace_hatch',
        makeRecessedPanel(0.76 * S, hatchH, 0.22 * S, 0.10 * S, 0.09 * S, 0.018 * S),
        matIron
    ));
    frontHatch.position.set(-0.22 * S, hatchY, zFrontWall + 0.045 * S);
    animGroup.add(frontHatch);

    const emberCore = makeMesh('chimney_furnace_ember', makeRoundedBox(0.46 * S, 0.22 * S, 0.04 * S, 0.012 * S, 1, 2.5), matGlow, false);
    emberCore.position.set(-0.22 * S, hatchY, zFrontWall + 0.065 * S);
    animGroup.add(emberCore);

    const matStencil = makeCanvasDecal('mat_chim_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8A838';
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 - 10, 42);
            ctx2d.lineTo(i * 48 - 34, 42);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#E8A838';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('STACK 04', w * 0.5, h * 0.52, w - 56);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('HIGH TEMP EXHAUST', w * 0.5, h * 0.80, w - 56);
    }, { width: 512, height: 256, dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.14, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.72 });
    mountSurfaceDecal('chimney_hazard_plaque', boiler, matStencil, [0.78 * S, 0.36 * S], {
        face: '+z', offsetUV: [-0.22 * S, 0.44 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Rear clean-out hatch and cooling ribs for back_34 detail
    const rearHatch = markNamedPart(makeMesh(
        'chimney_rear_cleanout',
        makeRecessedPanel(0.68 * S, 0.58 * S, 0.20 * S, 0.09 * S, 0.08 * S, 0.016 * S, { face: '-z' }),
        matIron
    ));
    rearHatch.position.set(0, L.baseH + 0.52 * S, -(zFrontWall + 0.04 * S));
    animGroup.add(rearHatch);

    const finGeo = makeRoundedBox(1.24 * S, 0.055 * S, 0.12 * S, 0.012 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`chimney_rear_fin_${f + 1}`, finGeo, matPlinth);
        fin.position.set(0, L.baseH + 0.96 * S + f * 0.12 * S, -(L.boilerD * 0.47));
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Left and right flanged intake pipe ports
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.055 * S], [0.16 * S, 0.055 * S],
        [0.16 * S, 0.22 * S], [0.21 * S, 0.22 * S], [0.21 * S, 0.27 * S], [0, 0.27 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`chimney_flange_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.boilerW * 0.46), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Front-right articulated brass pressure valve wheel
    const valveMount = makeMesh('chimney_valve_stem', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.16 * S], [0, 0.16 * S]], 10), matIron);
    valveMount.rotation.x = Math.PI * 0.5;
    valveMount.position.set(0.46 * S, L.baseH + 0.62 * S, zFrontWall - 0.03 * S);
    animGroup.add(valveMount);

    const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [0.46 * S, L.baseH + 0.62 * S, zFrontWall + 0.14 * S], {
        role: 'valve_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.026 * S, 8, 18);
    valvePivot.add(makeMesh('chimney_valve_rim', vRimGeo, matValve));
    vRimGeo.dispose();
    const vSpokeGeo = makeRoundedBox(L.rValve * 1.92, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    const vSp1 = makeMesh('chimney_valve_spoke_1', vSpokeGeo, matValve);
    const vSp2 = makeMesh('chimney_valve_spoke_2', vSpokeGeo, matValve);
    vSp2.rotation.z = Math.PI * 0.5;
    valvePivot.add(vSp1, vSp2);
    vSpokeGeo.dispose();
    const vHubGeo = makeLatheProfile([[0, -0.03 * S], [0.045 * S, -0.03 * S], [0.045 * S, 0.03 * S], [0, 0.03 * S]], 10);
    vHubGeo.rotateX(Math.PI * 0.5);
    valvePivot.add(makeMesh('chimney_valve_hub', vHubGeo, matIron));
    vHubGeo.dispose();

    // Tapered watertight smokestack shaft with recessed flue throat
    const shaftPairs = [
        [0, L.stackBaseY],
        [L.rStackBase + 0.09 * S, L.stackBaseY],
        [L.rStackBase + 0.09 * S, L.stackBaseY + 0.18 * S],
        [L.rStackBase, L.stackBaseY + 0.26 * S],
        [L.rStackTop, stackTopY - 0.30 * S],
        [L.rCrownOuter, stackTopY - 0.22 * S],
        [L.rCrownOuter, stackTopY],
        [L.rCrownInner, stackTopY],
        [L.rCrownInner, stackTopY - L.throatDepth],
        [0, stackTopY - L.throatDepth]
    ];
    const shaftMesh = markNamedPart(makeMesh('chimney_main_shaft', bakeConvexEdgeHighlight(makeLatheProfile(shaftPairs, 20)), matShaft));
    animGroup.add(shaftMesh);

    // Iron reinforcement hoops stepped cleanly outside shaft surface
    for (let hi = 0; hi < 4; hi++) {
        const hy = L.stackBaseY + L.stackH * (0.16 + hi * 0.22);
        const hr = evalShaftR(hy) + 0.022 * S;
        const hoopGeo = makeLatheProfile([
            [0, -0.055 * S], [hr, -0.055 * S], [hr + 0.018 * S, -0.035 * S],
            [hr + 0.018 * S, 0.035 * S], [hr, 0.055 * S], [0, 0.055 * S]
        ], 20);
        const hoop = makeMesh(`chimney_tension_hoop_${hi + 1}`, hoopGeo, matIron);
        hoop.position.set(0, hy, 0);
        animGroup.add(hoop);
        hoopGeo.dispose();
    }

    // Two-tone aviation warning stripe bands on upper stack
    for (let si = 0; si < 2; si++) {
        const sy = L.stackBaseY + L.stackH * (0.68 + si * 0.14);
        const srBot = evalShaftR(sy - 0.14 * S) + 0.016 * S;
        const srTop = evalShaftR(sy + 0.14 * S) + 0.016 * S;
        const stripeGeo = makeLatheProfile([
            [0, -0.14 * S], [srBot, -0.14 * S], [srTop, 0.14 * S], [0, 0.14 * S]
        ], 20);
        const stripe = makeMesh(`chimney_warning_band_${si + 1}`, stripeGeo, matStripe);
        stripe.position.set(0, sy, 0);
        animGroup.add(stripe);
        stripeGeo.dispose();
    }

    // Crown rotary exhaust extractor fan (zeroed pivot, radial_y AO)
    const crownFanY = stackTopY - L.throatDepth * 0.42;
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, crownFanY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fanHubGeo = makeLatheProfile([
        [0, -0.08 * S], [0.11 * S, -0.08 * S], [0.11 * S, 0.04 * S], [0.06 * S, 0.11 * S], [0, 0.13 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('chimney_fan_hub', fanHubGeo, matIron)));
    fanHubGeo.dispose();

    const bladeLen = L.rCrownInner - 0.10 * S;
    const bladeGeo = makeRoundedBox(bladeLen, 0.022 * S, 0.11 * S, 0.006 * S, 1, 2.5);
    for (let b = 0; b < bladeCount; b++) {
        const ang = (b / bladeCount) * Math.PI * 2;
        const holder = new THREE.Group();
        holder.rotation.y = ang;
        const blade = makeMesh(`chimney_fan_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(0.08 * S + bladeLen * 0.5, 0, 0);
        blade.rotation.x = 0.36;
        holder.add(blade);
        rotorPivot.add(holder);
    }
    bladeGeo.dispose();

    // Aviation obstruction beacon mounted strictly outside rotor sweep cylinder
    const beaconX = -(L.rCrownOuter + 0.09 * S);
    const beaconY = stackTopY - 0.06 * S;
    animGroup.add(makeStrutBetween('chimney_beacon_bracket', [-(L.rCrownOuter - 0.06 * S), beaconY, 0], [beaconX, beaconY, 0], 0.032 * S, matIron));
    const beaconBase = makeMesh('chimney_beacon_base', makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.07 * S], [0.055 * S, 0.09 * S], [0, 0.09 * S]], 10), matIron);
    beaconBase.position.set(beaconX, beaconY - 0.01 * S, 0);
    const beaconDome = markNamedPart(makeMesh('chimney_aviation_beacon', new THREE.SphereGeometry(0.075 * S, 10, 8), matGlow, false));
    beaconDome.position.set(beaconX, beaconY + 0.13 * S, 0);
    animGroup.add(beaconBase, beaconDome);

    // Asymmetric side steam bypass condenser drum + pressure gauge (-X side)
    const drumX = -(L.rStackBase + 0.34 * S);
    const drumBotY = L.stackBaseY + 0.16 * S;
    const drumMidY = drumBotY + L.drumH * 0.5;
    const drumGeo = makeLatheProfile([
        [0, 0], [L.rDrum * 0.86, 0], [L.rDrum, 0.08 * S],
        [L.rDrum, L.drumH - 0.08 * S], [L.rDrum * 0.86, L.drumH], [0, L.drumH]
    ], 16);
    const condenserDrum = markNamedPart(makeMesh('chimney_bypass_condenser', bakeConvexEdgeHighlight(drumGeo), matIron));
    condenserDrum.position.set(drumX, drumBotY, 0);
    animGroup.add(condenserDrum);
    drumGeo.dispose();

    for (let bi = 0; bi < 2; bi++) {
        const by = drumBotY + (0.22 + bi * 0.42) * S;
        animGroup.add(makeStrutBetween(`chimney_drum_brace_${bi + 1}`, [drumX + L.rDrum * 0.72, by, 0], [-(evalShaftR(by) - 0.05 * S), by, 0], 0.042 * S, matBrass));
    }

    const bypassPts = [
        [-(L.boilerW * 0.34), L.baseH + L.boilerH - 0.12 * S, 0],
        [drumX, drumBotY + 0.04 * S, 0],
        [drumX, drumBotY + L.drumH - 0.02 * S, 0],
        [drumX, drumBotY + L.drumH + 0.48 * S, 0],
        [-(evalShaftR(drumBotY + L.drumH + 0.48 * S) - 0.06 * S), drumBotY + L.drumH + 0.48 * S, 0]
    ];
    const bypassPipe = markNamedPart(makeMesh('chimney_bypass_pipe', makeTaperedTube(bypassPts, 0.085 * S, 24, 10), matBrass));
    animGroup.add(bypassPipe);

    // Circular pressure gauge dial on condenser drum front
    const gaugeGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.055 * S], [L.rGauge * 0.88, 0.072 * S], [0, 0.072 * S]
    ], 16);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeMesh = markNamedPart(makeMesh('chimney_pressure_gauge_housing', gaugeGeo, matBrass));
    gaugeMesh.position.set(drumX, drumMidY, L.rDrum - 0.02 * S);
    animGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_chim_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5F0E1';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#242933';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#D93829';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.35, 0.65); ctx2d.stroke();
        ctx2d.strokeStyle = '#20242C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('chimney_pressure_gauge_dial', gaugeMesh, matGaugeDial, [L.rGauge * 1.48, L.rGauge * 1.48], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Asymmetric side maintenance ladder + safety cage (+X side)
    const ladderBotY = L.baseH + L.boilerH * 0.68;
    const ladderTopY = stackTopY - 0.52 * S;
    const ladderBotX = evalShaftR(ladderBotY) + 0.16 * S;
    const ladderTopX = evalShaftR(ladderTopY) + 0.16 * S;
    const railHalfZ = 0.16 * S;
    for (const sz of [-1, 1]) {
        animGroup.add(makeStrutBetween(
            `chimney_ladder_rail_${sz > 0 ? 'f' : 'b'}`,
            [ladderBotX, ladderBotY, sz * railHalfZ],
            [ladderTopX, ladderTopY, sz * railHalfZ],
            0.022 * S, matIron
        ));
    }
    const rungCount = 10;
    for (let ri = 0; ri < rungCount; ri++) {
        const t = (ri + 0.5) / rungCount;
        const ry = ladderBotY + (ladderTopY - ladderBotY) * t;
        const rx = ladderBotX + (ladderTopX - ladderBotX) * t;
        animGroup.add(makeStrutBetween(`chimney_ladder_rung_${ri + 1}`, [rx, ry, -railHalfZ], [rx, ry, railHalfZ], 0.014 * S, matBrass));
    }
    for (let bi = 0; bi < 4; bi++) {
        const t = bi / 3;
        const by = ladderBotY + (ladderTopY - ladderBotY) * t;
        const bx = ladderBotX + (ladderTopX - ladderBotX) * t;
        for (const sz of [-1, 1]) {
            animGroup.add(makeStrutBetween(`chimney_ladder_standoff_${bi + 1}_${sz > 0 ? 'f' : 'b'}`, [evalShaftR(by) - 0.05 * S, by, sz * railHalfZ], [bx, by, sz * railHalfZ], 0.016 * S, matIron));
        }
    }
    const cageGeo = new THREE.TorusGeometry(0.24 * S, 0.014 * S, 6, 14, Math.PI * 1.15);
    for (let ci = 0; ci < 4; ci++) {
        const t = 0.42 + ci * 0.16;
        const cy = ladderBotY + (ladderTopY - ladderBotY) * t;
        const cx = ladderBotX + (ladderTopX - ladderBotX) * t + 0.14 * S;
        const hoop = makeMesh(`chimney_cage_hoop_${ci + 1}`, cageGeo, matIron);
        hoop.rotation.x = Math.PI * 0.5;
        hoop.rotation.z = -Math.PI * 0.575;
        hoop.position.set(cx, cy, 0);
        animGroup.add(hoop);
    }
    cageGeo.dispose();

    // Optional upper maintenance catwalk balcony + knee struts + guardrails
    if (hasCatwalk) {
        const catY = stackTopY - 0.78 * S;
        const rShaftCat = evalShaftR(catY);
        const rCatOuter = rShaftCat + 0.46 * S;
        const deckGeo = makeLatheProfile([
            [0, -0.045 * S], [rCatOuter, -0.045 * S], [rCatOuter + 0.02 * S, 0],
            [rCatOuter, 0.045 * S], [0, 0.045 * S]
        ], 20);
        const catDeck = markNamedPart(makeMesh('chimney_catwalk_deck', deckGeo, matIron));
        catDeck.position.set(0, catY, 0);
        animGroup.add(catDeck);
        deckGeo.dispose();

        for (let ki = 0; ki < 6; ki++) {
            const ang = (ki / 6) * Math.PI * 2 + Math.PI / 6;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const yLow = catY - 0.52 * S;
            const rLow = evalShaftR(yLow) - 0.04 * S;
            animGroup.add(makeStrutBetween(
                `chimney_catwalk_strut_${ki + 1}`,
                [c * rLow, yLow, s * rLow],
                [c * (rCatOuter - 0.06 * S), catY - 0.01 * S, s * (rCatOuter - 0.06 * S)],
                0.024 * S, matIron
            ));
        }

        const railH = 0.42 * S;
        const rRail = rCatOuter - 0.03 * S;
        const postGeo = makeRoundedBox(0.032 * S, railH, 0.032 * S, 0.006 * S, 1, 2.5);
        for (let pi = 0; pi < 8; pi++) {
            const ang = (pi / 8) * Math.PI * 2;
            const post = makeMesh(`chimney_catwalk_post_${pi + 1}`, postGeo, matIron);
            post.position.set(Math.cos(ang) * rRail, catY + railH * 0.5 + 0.02 * S, Math.sin(ang) * rRail);
            animGroup.add(post);
        }
        postGeo.dispose();

        const topRailGeo = new THREE.TorusGeometry(rRail, 0.018 * S, 6, 24);
        topRailGeo.rotateX(Math.PI * 0.5);
        const topRail = makeMesh('chimney_catwalk_rail_top', topRailGeo, matBrass);
        topRail.position.set(0, catY + railH + 0.02 * S, 0);
        const midRail = makeMesh('chimney_catwalk_rail_mid', topRailGeo, matIron);
        midRail.position.set(0, catY + railH * 0.52 + 0.02 * S, 0);
        animGroup.add(topRail, midRail);
        topRailGeo.dispose();
    }

    // Standard hardware sockets and analytical colliders
    addSocket('port_a', animGroup, [-(L.boilerW * 0.46 + 0.27 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.boilerW * 0.46 + 0.27 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('exhaust_fx', animGroup, [0, stackTopY + 0.06 * S, 0], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider([plinth, boiler], { name: 'col_chimney_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([shaftMesh], { name: 'col_chimney_stack', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });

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