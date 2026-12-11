// Asset: urban_dirt_bike | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized-hero urban supermoto dirt bike with inverted USD forks, trellis frame, mono-shock piston, upswept exhaust & knobby tires.

export const meta = {
    id: 'urban_dirt_bike',
    name: 'Urban Dirt Bike',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'steerable_front_fork', 'kickstand_park'],
    sceneTags: ['vehicle', 'motorcycle', 'dirt_bike', 'supermoto', 'urban', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'street_tangerine', options: ['street_tangerine', 'neon_mint', 'stealth_graphite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbase: { type: 'number', group: 'proportion', default: 1.44, min: 1.32, max: 1.56, step: 0.06 },
        hasHandguardsAndRack: { type: 'boolean', group: 'structure', default: true },
        steerAngle: { type: 'number', group: 'state', default: 0, min: -28, max: 28, step: 7 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Street Tangerine', values: { colorway: 'street_tangerine', accentColor: '', wheelbase: 1.44, hasHandguardsAndRack: true, steerAngle: 0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Track Stripped', values: { colorway: 'neon_mint', accentColor: '', wheelbase: 1.32, hasHandguardsAndRack: false, steerAngle: 0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Touring Loaded', values: { colorway: 'street_tangerine', accentColor: '#FFBE0B', wheelbase: 1.56, hasHandguardsAndRack: true, steerAngle: 14, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Street Runner', values: { colorway: 'stealth_graphite', accentColor: '#00E5FF', wheelbase: 1.50, hasHandguardsAndRack: true, steerAngle: -14, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mint Stunt Stripped', values: { colorway: 'neon_mint', accentColor: '#FF3B6B', wheelbase: 1.38, hasHandguardsAndRack: false, steerAngle: 0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['urban_delivery_scooter', 'street_biker_rider', 'asphalt_city_intersection', 'portable_stunt_ramp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['street_tangerine', 'neon_mint', 'stealth_graphite'], 'street_tangerine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbaseVal = clamp(options.wheelbase, 1.32, 1.56, 1.44);
    const hasHandguardsAndRack = options.hasHandguardsAndRack !== undefined ? Boolean(options.hasHandguardsAndRack) : true;
    const steerAngle = clamp(options.steerAngle, -28, 28, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbase: wheelbaseVal, hasHandguardsAndRack, steerAngle, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        street_tangerine: { body: '#F26419', frame: '#2B303A', fork: '#D4A24C', rim: '#2A2E35', caliper: '#F26419', spring: '#FFBE0B', light: '#FFF4D6', hud: '#00E5FF', num: '07' },
        neon_mint: { body: '#2EC4B6', frame: '#222831', fork: '#B8C4D0', rim: '#1F242C', caliper: '#FF3B6B', spring: '#FF3B6B', light: '#E6FAFF', hud: '#2EC4B6', num: '24' },
        stealth_graphite: { body: '#3B4252', frame: '#1E222A', fork: '#D4A24C', rim: '#242933', caliper: '#00E5FF', spring: '#00E5FF', light: '#00E5FF', hud: '#00E5FF', num: '99' }
    };
    const pal = PALETTES[colorway] || PALETTES.street_tangerine;
    const lightHex = resolveHex(accentColor, pal.light);
    const hudHex = resolveHex(accentColor, pal.hud);
    const steerRad = THREE.MathUtils.degToRad(steerAngle);

    const L = strictLayout({
        S,
        wheelbase: wheelbaseVal * S,
        rWheel: 0.34 * S,
        tireWFront: 0.13 * S,
        tireWRear: 0.16 * S,
        frontAxleZ: wheelbaseVal * 0.5 * S,
        rearAxleZ: -wheelbaseVal * 0.5 * S,
        groundClearance: 0.30 * S,
        headstockY: 0.96 * S,
        headstockZ: (wheelbaseVal * 0.5 - 0.30) * S,
        swingPivotY: 0.40 * S,
        swingPivotZ: -0.18 * S,
        seatY: 0.88 * S,
        frameHalfW: 0.125 * S,
        forkHalfW: 0.105 * S,
        barHalfW: 0.41 * S,
        shockTopY: 0.73 * S,
        shockTopZ: -0.20 * S,
        shockBotLocalY: 0.04 * S,
        shockBotLocalZ: -0.14 * S,
        hasHandguardsAndRack
    });

    const matBody = makeMat('mat_bike_body', 'primary_surface', { color: pal.body, roughness: 0.24, metalness: 0.12, hdrClearcoat: 0.78 });
    const matTrim = makeMat('mat_bike_trim', 'secondary_trim', { color: '#242933', roughness: 0.76, metalness: 0.06, microKind: 'carbon_weave' });
    const matSeat = makeMat('mat_bike_seat', 'cloth_accent', { color: '#1F232A', roughness: 0.74, metalness: 0.02, microKind: 'leather' });
    const matFrame = makeMat('mat_bike_frame', 'metal_hardware', { color: pal.frame, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.72 });
    const matEngine = makeMat('mat_bike_engine', 'metal_hardware', { color: '#7D8694', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84 });
    const matChrome = makeMat('mat_bike_chrome', 'metal_hardware', { color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94 });
    const matFork = makeMat('mat_bike_fork', 'metal_hardware', { color: pal.fork, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSpring = makeMat('mat_bike_spring', 'primary_surface', { color: pal.spring, roughness: 0.28, metalness: 0.20 });
    const matTire = makeMat('mat_bike_tire', 'secondary_trim', { color: '#1C2026', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_bike_rim', 'metal_hardware', { color: pal.rim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_bike_rotor', 'metal_hardware', { color: '#8C96A4', roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_bike_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.26, metalness: 0.22, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_bike_glass', 'glass_clear', { color: '#9AD8F5', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_bike_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_bike_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalNumMat = makeCanvasDecal('decal_bike_number', (ctx, w, h) => {
        ctx.fillStyle = '#EEF5FB';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#1E222A';
        ctx.lineWidth = 18;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = pal.body;
        ctx.fillRect(36, h - 98, w - 72, 56);
        ctx.fillStyle = '#1E222A';
        ctx.font = 'bold 210px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.num, w * 0.5, h * 0.42, w - 96);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('URBAN MX', w * 0.5, h - 70, w - 110);
    }, { width: 512, height: 384, roughness: 0.36, metalness: 0.05 });

    const decalDashMat = makeCanvasDecal('decal_bike_dash', (ctx, w, h) => {
        ctx.fillStyle = '#0D131C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = hudHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        for (let i = 0; i < 10; i++) {
            ctx.fillStyle = i < 7 ? hudHex : '#FF3B6B';
            ctx.fillRect(38 + i * 42, 42, 30, 38);
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 124px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('084', w * 0.44, h * 0.62, w * 0.6);
        ctx.fillStyle = hudHex;
        ctx.font = 'bold 40px sans-serif';
        ctx.fillText('KM/H', w * 0.80, h * 0.68, w * 0.28);
    }, {
        width: 512, height: 256, roughness: 0.18, metalness: 0.05, transparent: false,
        emissive: hudHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: hudHex, dayEmissiveIntensity: 0.35, nightEmissive: hudHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const decalPlateMat = makeCanvasDecal('decal_bike_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F5F7FA';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E222A';
        ctx.fillRect(0, 0, w, 72);
        ctx.strokeStyle = '#1E222A';
        ctx.lineWidth = 16;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFBE0B';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('METRO DIRT', w * 0.5, 38, w - 48);
        ctx.fillStyle = '#1E222A';
        ctx.font = 'bold 132px monospace';
        ctx.fillText('MX-407', w * 0.5, h * 0.65, w - 56);
    }, { width: 512, height: 320, roughness: 0.38, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.street_tangerine;
        const lx = rHex(applied.accentColor, p.light);
        const hx = rHex(applied.accentColor, p.hud);
        if (matByName.mat_bike_body) matByName.mat_bike_body.color.set(p.body);
        if (matByName.mat_bike_frame) matByName.mat_bike_frame.color.set(p.frame);
        if (matByName.mat_bike_fork) matByName.mat_bike_fork.color.set(p.fork);
        if (matByName.mat_bike_rim) matByName.mat_bike_rim.color.set(p.rim);
        if (matByName.mat_bike_caliper) matByName.mat_bike_caliper.color.set(p.caliper);
        if (matByName.mat_bike_spring) matByName.mat_bike_spring.color.set(p.spring);
        if (matByName.mat_bike_light) {
            matByName.mat_bike_light.color.set(lx);
            setDayEmissive(matByName.mat_bike_light, lx, 0.30);
            setNightEmissive(matByName.mat_bike_light, lx, 1.55);
        }
        if (matByName.decal_bike_dash) {
            setDayEmissive(matByName.decal_bike_dash, hx, 0.35);
            setNightEmissive(matByName.decal_bike_dash, hx, 1.15);
        }
    });

    // ---- 1. Single-Root Chassis Pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-18, 18] }
    }));

    // Headstock & Trellis Perimeter Frame
    const headstockGeo = makeLatheProfile([[0, -0.09 * S], [0.036 * S, -0.09 * S], [0.036 * S, 0.09 * S], [0, 0.09 * S]], 12);
    const headstock = makeMesh('frame_headstock', headstockGeo, matFrame);
    headstock.position.set(0, L.headstockY, L.headstockZ);
    headstock.rotation.x = 0.44;
    chassisPivot.add(headstock);
    headstockGeo.dispose();

    const rTube = 0.020 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fw = sgn * L.frameHalfW;
        makeStrutBetween(`frame_spar_top_${tag}`, [sgn * 0.032 * S, L.headstockY - 0.02 * S, L.headstockZ - 0.02 * S], [fw, 0.72 * S, -0.22 * S], rTube, matFrame, { embed: 0.015 * S, parent: chassisPivot });
        makeStrutBetween(`frame_downtube_${tag}`, [sgn * 0.028 * S, L.headstockY - 0.08 * S, L.headstockZ - 0.04 * S], [fw * 0.85, L.groundClearance + 0.06 * S, 0.24 * S], rTube, matFrame, { embed: 0.015 * S, parent: chassisPivot });
        makeStrutBetween(`frame_cradle_${tag}`, [fw * 0.85, L.groundClearance + 0.06 * S, 0.24 * S], [fw, L.swingPivotY, L.swingPivotZ], rTube, matFrame, { embed: 0.015 * S, parent: chassisPivot });
        makeStrutBetween(`frame_upright_${tag}`, [fw, 0.72 * S, -0.22 * S], [fw, L.swingPivotY, L.swingPivotZ], rTube * 1.15, matFrame, { embed: 0.015 * S, parent: chassisPivot });
        makeStrutBetween(`subframe_top_${tag}`, [fw, 0.72 * S, -0.22 * S], [sgn * 0.095 * S, 0.84 * S, -0.78 * S], rTube * 0.85, matFrame, { embed: 0.015 * S, parent: chassisPivot });
        makeStrutBetween(`subframe_diag_${tag}`, [fw, L.swingPivotY + 0.05 * S, L.swingPivotZ - 0.02 * S], [sgn * 0.095 * S, 0.80 * S, -0.66 * S], rTube * 0.8, matFrame, { embed: 0.015 * S, parent: chassisPivot });
    }
    makeStrutBetween('frame_cross_upper', [-L.frameHalfW, 0.72 * S, -0.22 * S], [L.frameHalfW, 0.72 * S, -0.22 * S], rTube, matFrame, { embed: 0.012 * S, parent: chassisPivot });
    makeStrutBetween('frame_cross_swing', [-L.frameHalfW, L.swingPivotY, L.swingPivotZ], [L.frameHalfW, L.swingPivotY, L.swingPivotZ], rTube * 1.25, matFrame, { embed: 0.012 * S, parent: chassisPivot });

    // Skid Plate & Engine Block Assembly
    const skidPlate = makeMesh('engine_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.045 * S, 0.44 * S, 0.012 * S, 2, 2.5)), matChrome);
    skidPlate.position.set(0, L.groundClearance + 0.025 * S, 0.04 * S);
    const crankcase = makeMesh('engine_crankcase', bakeConvexEdgeHighlight(makeRoundedBox(0.23 * S, 0.24 * S, 0.34 * S, 0.036 * S, 2, 2.4)), matEngine);
    crankcase.position.set(0, L.groundClearance + 0.16 * S, -0.02 * S);
    const cylinder = makeMesh('engine_cylinder', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.22 * S, 0.18 * S, 0.022 * S, 2, 2.4)), matEngine);
    cylinder.position.set(0, L.groundClearance + 0.34 * S, 0.07 * S);
    cylinder.rotation.x = 0.24;
    const cylHead = makeMesh('engine_head_cover', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.075 * S, 0.20 * S, 0.018 * S, 2, 2.5)), matTrim);
    cylHead.position.set(0, L.groundClearance + 0.46 * S, 0.10 * S);
    cylHead.rotation.x = 0.24;
    chassisPivot.add(skidPlate, crankcase, cylinder, cylHead);

    const caseCoverGeo = makeLatheProfile([[0, -0.02 * S], [0.072 * S, -0.02 * S], [0.068 * S, 0.03 * S], [0, 0.032 * S]], 12);
    for (const sgn of [-1, 1]) {
        const cover = makeMesh(`engine_side_cover_${sgn > 0 ? 'l' : 'r'}`, caseCoverGeo, matTrim);
        cover.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        cover.position.set(sgn * 0.115 * S, L.groundClearance + 0.15 * S, -0.02 * S);
        chassisPivot.add(cover);

        const peg = makeMesh(`footpeg_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.026 * S, 0.044 * S, 0.006 * S, 1, 2.6), matChrome);
        peg.position.set(sgn * (L.frameHalfW + 0.055 * S), L.groundClearance + 0.08 * S, -0.14 * S);
        chassisPivot.add(peg);
    }
    caseCoverGeo.dispose();

    // Sculpted Fuel Tank, Cap & Angular Radiator Shrouds
    const tankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.08 * S, 0.74 * S], [0.10 * S, 0.74 * S], [0.34 * S, 0.84 * S],
        [0.36 * S, 0.96 * S], [0.16 * S, 1.03 * S], [-0.06 * S, 0.92 * S]
    ], 0.28 * S, 0.038 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2 }));
    const fuelTank = markNamedPart(makeMesh('fuel_tank', tankGeo, matBody));
    chassisPivot.add(fuelTank);

    const fuelCapGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.024 * S], [0.028 * S, 0.032 * S], [0, 0.032 * S]], 12);
    const fuelCap = makeMesh('fuel_cap', fuelCapGeo, matChrome);
    fuelCap.position.set(0, 1.02 * S, 0.18 * S);
    chassisPivot.add(fuelCap);
    fuelCapGeo.dispose();

    const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.06 * S, 0.66 * S], [0.40 * S, 0.74 * S], [0.46 * S, 0.86 * S],
        [0.24 * S, 0.96 * S], [0.04 * S, 0.86 * S]
    ], 0.036 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shroud = makeMesh(`radiator_shroud_${tag}`, shroudGeo, matBody);
        shroud.position.set(sgn * 0.168 * S, 0, 0);
        const radVent = makeMesh(`radiator_vent_${tag}`, makeRecessedPanel(0.034 * S, 0.14 * S, 0.18 * S, 0.016 * S, 0.022 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        radVent.position.set(sgn * 0.180 * S, 0.78 * S, 0.24 * S);
        chassisPivot.add(shroud, radVent);
    }
    shroudGeo.dispose();

    // Motocross Bench Seat, Side Number Plates & Swept Tail Fender
    const seatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.64 * S, 0.84 * S], [-0.04 * S, 0.79 * S], [0.16 * S, 0.92 * S],
        [0.10 * S, 0.97 * S], [-0.14 * S, 0.89 * S], [-0.62 * S, 0.93 * S]
    ], 0.21 * S, 0.028 * S, { axis: 'x', cornerRadius: 0.032 * S, bevelSegments: 2 }));
    chassisPivot.add(markNamedPart(makeMesh('motocross_seat', seatGeo, matSeat)));

    const tailFenderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.98 * S, 0.91 * S], [-0.54 * S, 0.82 * S], [-0.52 * S, 0.87 * S], [-0.96 * S, 0.95 * S]
    ], 0.18 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.015 * S, bevelSegments: 2 }));
    chassisPivot.add(makeMesh('rear_tail_fender', tailFenderGeo, matBody));

    const sidePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.68 * S, 0.76 * S], [-0.26 * S, 0.68 * S], [-0.24 * S, 0.82 * S], [-0.66 * S, 0.86 * S]
    ], 0.028 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.02 * S, bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plate = makeMesh(`side_number_plate_${tag}`, sidePlateGeo, matTrim);
        plate.position.set(sgn * 0.145 * S, 0, 0);
        chassisPivot.add(plate);
        mountSurfaceDecal(`decal_num_${tag}`, plate, decalNumMat, [0.26 * S, 0.14 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
        });
    }
    sidePlateGeo.dispose();

    // Rear Tail Light & License Plate Bracket
    const tailHousing = makeMesh('taillight_housing', makeRoundedBox(0.15 * S, 0.06 * S, 0.08 * S, 0.012 * S, 2, 2.5), matTrim);
    tailHousing.position.set(0, 0.88 * S, -0.94 * S);
    const tailLens = makeMesh('taillight_lens', makeRoundedBox(0.12 * S, 0.036 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
    tailLens.position.set(0, 0.88 * S, -0.98 * S);
    const plateHolder = makeMesh('license_plate_holder', makeRoundedBox(0.18 * S, 0.12 * S, 0.018 * S, 0.004 * S, 1, 2.6), matTrim);
    plateHolder.position.set(0, 0.79 * S, -0.94 * S);
    plateHolder.rotation.x = 0.28;
    chassisPivot.add(tailHousing, tailLens, plateHolder);
    mountSurfaceDecal('decal_rear_plate', plateHolder, decalPlateMat, [0.16 * S, 0.10 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: plateHolder
    });

    // Hero Asymmetry #1 (-X Right Side): High-Mount Upswept Exhaust System
    const exhaustHeader = makeMesh('exhaust_header_r', makeTaperedTube([
        [-0.04 * S, L.groundClearance + 0.36 * S, 0.18 * S],
        [-0.14 * S, L.groundClearance + 0.28 * S, 0.22 * S],
        [-0.16 * S, L.groundClearance + 0.22 * S, -0.08 * S],
        [-0.18 * S, 0.64 * S, -0.36 * S],
        [-0.185 * S, 0.78 * S, -0.56 * S]
    ], [0.022 * S, 0.024 * S, 0.024 * S, 0.026 * S, 0.028 * S], 18, 10), matChrome);
    const mufflerBody = makeMesh('exhaust_muffler_r', bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.105 * S, 0.34 * S, 0.022 * S, 2, 2.4)), matTrim);
    mufflerBody.position.set(-0.19 * S, 0.82 * S, -0.71 * S);
    mufflerBody.rotation.x = -0.24;
    const mufflerCapGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.026 * S, 0.045 * S], [0, 0.045 * S]], 10);
    mufflerCapGeo.rotateX(-Math.PI * 0.5);
    const mufflerTip = makeMesh('exhaust_tip_r', mufflerCapGeo, matChrome);
    mufflerTip.position.set(-0.19 * S, 0.855 * S, -0.875 * S);
    chassisPivot.add(exhaustHeader, mufflerBody, mufflerTip);
    mufflerCapGeo.dispose();

    // Hero Asymmetry #2 (+X Left Side): Urban Tool Pouch & Kickstand Pivot
    const sidePouch = makeMesh('urban_tool_pouch_l', bakeConvexEdgeHighlight(makeRoundedBox(0.07 * S, 0.12 * S, 0.18 * S, 0.018 * S, 2, 2.4)), matSeat);
    sidePouch.position.set(0.185 * S, 0.79 * S, -0.46 * S);
    chassisPivot.add(sidePouch);

    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [L.frameHalfW + 0.015 * S, L.groundClearance + 0.06 * S, -0.10 * S], {
        role: 'kickstand', axes: ['z'], limitsDeg: { z: [-45, 5] }
    }));
    const kickstandOffset = makeOffsetGroup(kickstandPivot, 'kickstand_offset', { rot: [-0.46, 0, 0.14] });
    makeStrutBetween('kickstand_leg', [0, 0, 0], [0.02 * S, -0.28 * S, -0.12 * S], 0.014 * S, matFrame, { embed: 0.01 * S, parent: kickstandOffset });
    const kickFoot = makeMesh('kickstand_foot', makeRoundedBox(0.042 * S, 0.014 * S, 0.052 * S, 0.004 * S, 1, 2.6), matFrame);
    kickFoot.position.set(0.02 * S, -0.28 * S, -0.12 * S);
    kickstandOffset.add(kickFoot);

    // Optional Structure: Rear Urban Cargo Rack
    if (L.hasHandguardsAndRack) {
        const rackY = 0.94 * S;
        makeStrutBetween('rack_rail_l', [0.11 * S, rackY, -0.58 * S], [0.11 * S, rackY + 0.03 * S, -0.94 * S], 0.012 * S, matFrame, { embed: 0.01 * S, parent: chassisPivot });
        makeStrutBetween('rack_rail_r', [-0.11 * S, rackY, -0.58 * S], [-0.11 * S, rackY + 0.03 * S, -0.94 * S], 0.012 * S, matFrame, { embed: 0.01 * S, parent: chassisPivot });
        makeStrutBetween('rack_bar_rear', [-0.11 * S, rackY + 0.03 * S, -0.94 * S], [0.11 * S, rackY + 0.03 * S, -0.94 * S], 0.012 * S, matFrame, { embed: 0.01 * S, parent: chassisPivot });
        makeStrutBetween('rack_bar_mid', [-0.11 * S, rackY + 0.015 * S, -0.76 * S], [0.11 * S, rackY + 0.015 * S, -0.76 * S], 0.011 * S, matFrame, { embed: 0.01 * S, parent: chassisPivot });
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`rack_stay_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.095 * S, 0.84 * S, -0.78 * S], [sgn * 0.11 * S, rackY + 0.02 * S, -0.86 * S], 0.010 * S, matFrame, { embed: 0.012 * S, parent: chassisPivot });
        }
    }

    // ---- 2. Articulated Front Steering Fork & Front Wheel ----
    const steerFrontPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.headstockY, L.headstockZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const steerFrontOffset = makeOffsetGroup(steerFrontPivot, 'steer_front_offset', { rot: [0, steerRad, 0] });

    const frontAxleLocalY = L.rWheel - L.headstockY;
    const frontAxleLocalZ = L.frontAxleZ - L.headstockZ;

    // Upper & Lower Triple Clamps
    const upperClamp = makeMesh('triple_clamp_top', bakeConvexEdgeHighlight(makeRoundedBox(L.forkHalfW * 2.5, 0.032 * S, 0.09 * S, 0.008 * S, 2, 2.5)), matChrome);
    upperClamp.position.set(0, 0.075 * S, 0.03 * S);
    const lowerClamp = makeMesh('triple_clamp_bot', bakeConvexEdgeHighlight(makeRoundedBox(L.forkHalfW * 2.5, 0.038 * S, 0.095 * S, 0.008 * S, 2, 2.5)), matChrome);
    lowerClamp.position.set(0, -0.095 * S, 0.095 * S);
    steerFrontOffset.add(upperClamp, lowerClamp);

    // Inverted USD Front Forks (Gold Upper Stanchions + Chrome Lower Sliders)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.forkHalfW;
        const topPt = [fx, 0.08 * S, 0.03 * S];
        const midPt = [fx, frontAxleLocalY * 0.56, frontAxleLocalZ * 0.56 + 0.015 * S];
        const botPt = [fx, frontAxleLocalY, frontAxleLocalZ];
        makeStrutBetween(`fork_upper_${tag}`, topPt, midPt, 0.028 * S, matFork, { embed: 0.018 * S, parent: steerFrontOffset });
        makeStrutBetween(`fork_lower_${tag}`, midPt, botPt, 0.021 * S, matChrome, { embed: 0.022 * S, parent: steerFrontOffset });
        if (L.hasHandguardsAndRack) {
            const guard = makeMesh(`fork_guard_${tag}`, makeRoundedBox(0.038 * S, 0.22 * S, 0.048 * S, 0.008 * S, 1, 2.5), matBody);
            guard.position.set(fx, frontAxleLocalY * 0.78, frontAxleLocalZ * 0.78 + 0.036 * S);
            guard.rotation.x = -0.44;
            steerFrontOffset.add(guard);
        }
    }
    makeStrutBetween('front_axle_shaft', [-L.forkHalfW, frontAxleLocalY, frontAxleLocalZ], [L.forkHalfW, frontAxleLocalY, frontAxleLocalZ], 0.018 * S, matChrome, { embed: 0.015 * S, parent: steerFrontOffset });

    // High Front Dirt Fender, Urban Headlight Cowl & Digital Dash
    const frontFenderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.08 * S, -0.18 * S], [0.16 * S, -0.14 * S], [0.46 * S, -0.19 * S],
        [0.44 * S, -0.15 * S], [0.14 * S, -0.10 * S], [-0.08 * S, -0.14 * S]
    ], 0.16 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.015 * S, bevelSegments: 2 }));
    steerFrontOffset.add(makeMesh('front_dirt_fender', frontFenderGeo, matBody));

    const hlCowl = makeMesh('headlight_cowl', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.23 * S, 0.12 * S, 0.026 * S, 2, 2.4)), matBody);
    hlCowl.position.set(0, 0.01 * S, 0.11 * S);
    hlCowl.rotation.x = -0.22;
    const hlBezel = makeMesh('headlight_bezel', makeRecessedPanel(0.17 * S, 0.12 * S, 0.05 * S, 0.018 * S, 0.026 * S, 0.006 * S), matTrim);
    hlBezel.position.set(0, -0.005 * S, 0.158 * S);
    hlBezel.rotation.x = -0.22;
    const hlLens = makeMesh('headlight_lens', makeRoundedBox(0.13 * S, 0.072 * S, 0.022 * S, 0.008 * S, 1, 2.6), matLight, false);
    hlLens.position.set(0, -0.005 * S, 0.172 * S);
    hlLens.rotation.x = -0.22;
    const miniVisor = makeMesh('front_mini_visor', makeRoundedBox(0.19 * S, 0.11 * S, 0.016 * S, 0.006 * S, 1, 2.6), matGlass, false);
    miniVisor.position.set(0, 0.145 * S, 0.085 * S);
    miniVisor.rotation.x = -0.48;
    const dashBody = makeMesh('digital_dash_body', makeRoundedBox(0.15 * S, 0.085 * S, 0.045 * S, 0.010 * S, 2, 2.5), matTrim);
    dashBody.position.set(0, 0.135 * S, 0.045 * S);
    dashBody.rotation.x = -0.58;
    steerFrontOffset.add(hlCowl, hlBezel, hlLens, miniVisor, dashBody);
    mountSurfaceDecal('decal_speedo_dash', dashBody, decalDashMat, [0.125 * S, 0.062 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: dashBody
    });

    // Tapered Handlebars, Grips, Mirrors & Optional Handguards
    const barY = 0.165 * S;
    const barZ = -0.01 * S;
    makeStrutBetween('handlebar_riser_l', [0.045 * S, 0.075 * S, 0.025 * S], [0.045 * S, barY, barZ], 0.015 * S, matChrome, { embed: 0.012 * S, parent: steerFrontOffset });
    makeStrutBetween('handlebar_riser_r', [-0.045 * S, 0.075 * S, 0.025 * S], [-0.045 * S, barY, barZ], 0.015 * S, matChrome, { embed: 0.012 * S, parent: steerFrontOffset });
    const handlebar = makeMesh('handlebar_tube', makeTaperedTube([
        [-L.barHalfW, barY + 0.025 * S, barZ - 0.055 * S],
        [-0.18 * S, barY + 0.02 * S, barZ - 0.015 * S],
        [0, barY, barZ],
        [0.18 * S, barY + 0.02 * S, barZ - 0.015 * S],
        [L.barHalfW, barY + 0.025 * S, barZ - 0.055 * S]
    ], 0.015 * S, 16, 10), matFrame);
    const barPad = makeMesh('handlebar_cross_pad', makeRoundedBox(0.18 * S, 0.042 * S, 0.042 * S, 0.014 * S, 2, 2.4), matBody);
    barPad.position.set(0, barY + 0.018 * S, barZ);
    steerFrontOffset.add(handlebar, barPad);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`handle_grip_${tag}`, makeRoundedBox(0.125 * S, 0.036 * S, 0.036 * S, 0.012 * S, 2, 2.4), matTrim);
        grip.position.set(sgn * (L.barHalfW - 0.055 * S), barY + 0.025 * S, barZ - 0.052 * S);
        grip.rotation.y = sgn * -0.14;
        const lever = makeMesh(`handle_lever_${tag}`, makeRoundedBox(0.11 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.6), matChrome);
        lever.position.set(sgn * (L.barHalfW - 0.08 * S), barY + 0.018 * S, barZ + 0.002 * S);
        lever.rotation.y = sgn * -0.22;
        steerFrontOffset.add(grip, lever);

        // Urban Bar-End Mirror
        makeStrutBetween(`mirror_stem_${tag}`, [sgn * (L.barHalfW - 0.14 * S), barY + 0.025 * S, barZ - 0.035 * S], [sgn * (L.barHalfW - 0.06 * S), barY + 0.135 * S, barZ - 0.025 * S], 0.007 * S, matFrame, { embed: 0.008 * S, parent: steerFrontOffset });
        const mirrorCap = makeMesh(`mirror_cap_${tag}`, makeRoundedBox(0.105 * S, 0.062 * S, 0.024 * S, 0.012 * S, 2, 2.4), matTrim);
        mirrorCap.position.set(sgn * (L.barHalfW - 0.04 * S), barY + 0.145 * S, barZ - 0.02 * S);
        steerFrontOffset.add(mirrorCap);

        if (L.hasHandguardsAndRack) {
            const hgShield = makeMesh(`handguard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.072 * S, 0.036 * S, 0.014 * S, 2, 2.4)), matBody);
            hgShield.position.set(sgn * (L.barHalfW - 0.055 * S), barY + 0.026 * S, barZ + 0.026 * S);
            hgShield.rotation.y = sgn * -0.18;
            makeStrutBetween(`handguard_brace_${tag}`, [sgn * L.barHalfW, barY + 0.025 * S, barZ - 0.055 * S], [sgn * (L.barHalfW + 0.018 * S), barY + 0.026 * S, barZ + 0.022 * S], 0.009 * S, matFrame, { embed: 0.008 * S, parent: steerFrontOffset });
            steerFrontOffset.add(hgShield);
        }
    }

    // Front Wheel Pivot + Knobby Tread Blocks
    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', steerFrontOffset, [0, frontAxleLocalY, frontAxleLocalZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireWFront, side: 'l', spokeCount: 6 }, {
        tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
    });

    // ---- 3. Articulated Rear Swingarm, Chain Drive, Mono-Shock & Rear Wheel ----
    const swingarmPivot = markNamedPart(mountPivotAtLocal('swingarm_pivot', chassisPivot, [0, L.swingPivotY, L.swingPivotZ], {
        role: 'suspension_swingarm', axes: ['x'], limitsDeg: { x: [-14, 10] }
    }));
    const rearAxleLocalY = L.rWheel - L.swingPivotY;
    const rearAxleLocalZ = L.rearAxleZ - L.swingPivotZ;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`swingarm_beam_${tag}`, [sgn * 0.115 * S, 0, 0], [sgn * 0.125 * S, rearAxleLocalY, rearAxleLocalZ], [0.028 * S, 0.022 * S], matChrome, { embed: 0.015 * S, parent: swingarmPivot });
    }
    makeStrutBetween('swingarm_brace', [-0.115 * S, 0.015 * S, -0.14 * S], [0.115 * S, 0.015 * S, -0.14 * S], 0.022 * S, matChrome, { embed: 0.012 * S, parent: swingarmPivot });
    makeStrutBetween('rear_axle_shaft', [-0.13 * S, rearAxleLocalY, rearAxleLocalZ], [0.13 * S, rearAxleLocalY, rearAxleLocalZ], 0.020 * S, matChrome, { embed: 0.012 * S, parent: swingarmPivot });

    // Left-Side Drive Chain & Guard
    makeStrutBetween('drive_chain_top', [0.105 * S, 0.03 * S, 0.02 * S], [0.105 * S, rearAxleLocalY + 0.095 * S, rearAxleLocalZ], 0.011 * S, matTrim, { embed: 0.008 * S, parent: swingarmPivot });
    makeStrutBetween('drive_chain_bot', [0.105 * S, -0.04 * S, 0.02 * S], [0.105 * S, rearAxleLocalY - 0.095 * S, rearAxleLocalZ], 0.011 * S, matTrim, { embed: 0.008 * S, parent: swingarmPivot });
    const chainGuard = makeMesh('chain_guard_l', makeRoundedBox(0.026 * S, 0.042 * S, 0.36 * S, 0.006 * S, 1, 2.6), matTrim);
    chainGuard.position.set(0.115 * S, 0.065 * S, rearAxleLocalZ * 0.55);
    swingarmPivot.add(chainGuard);

    // Coupled Rear Mono-Shock Hydraulic Piston (chassis_pivot <-> swingarm_pivot)
    const shockRes = buildTelescopingPiston(
        'rear_monoshock',
        chassisPivot, [0, L.shockTopY, L.shockTopZ],
        swingarmPivot, [0, L.shockBotLocalY, L.shockBotLocalZ],
        [0.028 * S, 0.015 * S],
        { cylinder: matSpring, rod: matChrome },
        { embed: 0.012 * S, maxStrokeRatio: 1.6 }
    );
    const coilGeo = new THREE.TorusGeometry(0.034 * S, 0.0075 * S, 6, 12);
    for (let i = 0; i < 5; i++) {
        const coil = makeMesh(`monoshock_coil_${i}`, coilGeo, matSpring);
        coil.position.set(0, 0, (0.045 + i * 0.032) * S);
        shockRes.cylPivot.add(coil);
    }
    coilGeo.dispose();

    // Rear Wheel Pivot
    const wheelRearPivot = markNamedPart(mountPivotAtLocal('wheel_rear_pivot', swingarmPivot, [0, rearAxleLocalY, rearAxleLocalZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_rear', wheelRearPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireWRear, side: 'r', spokeCount: 6 }, {
        tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
    });

    // Knobby Dirt Tread Lugs on Both Tires (Radial AO)
    const knobGeo = makeRoundedBox(0.105 * S, 0.018 * S, 0.036 * S, 0.005 * S, 1, 2.5);
    for (const [wTag, wPivot, wScaleX] of [['f', wheelFrontPivot, 0.92], ['r', wheelRearPivot, 1.15]]) {
        const count = 14;
        for (let i = 0; i < count; i++) {
            const ang = (i / count) * Math.PI * 2;
            const lug = makeMesh(`tire_knob_${wTag}_${i}`, knobGeo, matTire);
            lug.scale.set(wScaleX, 1, 1);
            lug.position.set(0, Math.cos(ang) * (L.rWheel - 0.004 * S), Math.sin(ang) * (L.rWheel - 0.004 * S));
            lug.rotation.x = ang;
            wPivot.add(lug);
        }
    }
    knobGeo.dispose();

    // ---- 4. Sockets & Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.03 * S, -0.14 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('exhaust_fx', chassisPivot, [-0.19 * S, 0.855 * S, -0.92 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('cargo_mount', chassisPivot, [0, 0.96 * S, -0.76 * S], [0, 0, 0], { accepts: ['prop_small', 'backpack'] });

    addAutoCollider(chassisPivot, { name: 'col_bike_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(steerFrontOffset, { name: 'col_bike_front_fork', type: 'box', parentNode: steerFrontOffset, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}