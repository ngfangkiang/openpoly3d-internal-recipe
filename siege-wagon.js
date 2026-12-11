// Asset: siege_wagon | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Armored Medieval Siege Wagon with articulated steering/rolling spoked wheels, hinged rear boarding ramp,
// armored viewport shutter, 360-degree elevated ballista turret (or pitched siege roof), and asymmetric war gear.

export const meta = {
    id: 'siege_wagon',
    name: 'Armored Siege Wagon',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_ramp', 'rotating_turret'],
    sceneTags: ['siege', 'wagon', 'medieval', 'military', 'armored', 'turret', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'ironclad_slate', 'crimson_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.1, min: 3.6, max: 4.6, step: 0.25 },
        hasTurret: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Siege Ballista', values: { colorway: 'royal_oak', accentColor: '', chassisLength: 4.1, hasTurret: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Ram Cart', values: { colorway: 'ironclad_slate', accentColor: '', chassisLength: 3.6, hasTurret: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand War Wagon Open', values: { colorway: 'royal_oak', accentColor: '', chassisLength: 4.6, hasTurret: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Siege Patrol', values: { colorway: 'ironclad_slate', accentColor: '#FF9E2C', chassisLength: 4.1, hasTurret: true, openAmount: 0.2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Covered Assault Wagon', values: { colorway: 'crimson_vanguard', accentColor: '#FF6B2B', chassisLength: 4.35, hasTurret: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['battering_ram_cart', 'medieval_trebuchet', 'siege_mantlet_barricade', 'armored_supply_caisson'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, makeStrutBetween,
        buildElevatedTurret, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'ironclad_slate', 'crimson_vanguard'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.6, 4.6, 4.1);
    const hasTurret = options.hasTurret !== undefined ? Boolean(options.hasTurret) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasTurret, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: { wood: '#926037', darkWood: '#5A381D', iron: '#3A414A', brass: '#D4A24C', cloth: '#2F5DA8', ember: '#FF9E2C' },
        ironclad_slate: { wood: '#6B5644', darkWood: '#42352A', iron: '#323842', brass: '#B89B62', cloth: '#4A5568', ember: '#FF9E2C' },
        crimson_vanguard: { wood: '#7E4A2B', darkWood: '#4E2C18', iron: '#383C44', brass: '#DCAA48', cloth: '#B8323F', ember: '#FF6B2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 2.02 * S,
        groundClearance: 0.36 * S,
        beltlineY: 1.06 * S,
        wallTopY: 1.94 * S,
        roofDeckY: 1.96 * S,
        rWheel: 0.52 * S,
        tireW: 0.22 * S,
        rHub: 0.13 * S,
        rAxle: 0.062 * S,
        frontAxleZ: chassisLength * 0.30 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 1.08 * S,
        hullHalfW: 0.96 * S,
        wallThick: 0.11 * S,
        wallLen: chassisLength * 0.78 * S,
        wallCenterZ: -0.10 * S,
        deckY: 0.88 * S,
        rampH: 1.04 * S,
        rampW: 1.56 * S,
        prowZ: chassisLength * 0.50 * S
    });

    const matWood = makeMat('mat_wagon_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matDarkWood = makeMat('mat_wagon_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matIron = makeMat('mat_wagon_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle' });
    const matBrass = makeMat('mat_wagon_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matCloth = makeMat('mat_wagon_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matRope = makeMat('mat_wagon_rope', 'secondary_trim', { color: '#B89A67', roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', aoAxis: 'radial_x' });
    const matEmber = makeMat('mat_wagon_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHeraldryDecal = makeCanvasDecal('mat_heraldry_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: pal.brass, accentColor: '#FFF6E5'
        });
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.08 });

    const matPlacardDecal = makeCanvasDecal('mat_siege_placard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B2F36';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 96px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SIEGE IV', w * 0.5, h * 0.52, w - 96);
    }, { width: 512, height: 192, roughness: 0.55, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const ex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_wagon_wood) matByName.mat_wagon_wood.color.set(p.wood);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
        if (matByName.mat_wagon_dark_wood) matByName.mat_wagon_dark_wood.color.set(p.darkWood);
        if (matByName.mat_wagon_iron) matByName.mat_wagon_iron.color.set(p.iron);
        if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
        if (matByName.mat_wagon_brass) matByName.mat_wagon_brass.color.set(p.brass);
        if (matByName.mat_wagon_cloth) matByName.mat_wagon_cloth.color.set(p.cloth);
        if (matByName.mat_wagon_ember) {
            matByName.mat_wagon_ember.color.set(ex);
            setDayEmissive(matByName.mat_wagon_ember, ex, 0.35);
            setNightEmissive(matByName.mat_wagon_ember, ex, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Lower Armored Timber Chassis with Wheel Wells
    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width * 0.92,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.08 * S,
        trunkSlopeDrop: 0.04 * S,
        hoodLength: 0.65 * S,
        trunkLength: 0.45 * S,
        bevel: 0.03 * S,
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.068 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.068 * S, tireWidth: L.tireW }
        ]
    });
    const hullBase = markNamedPart(makeMesh('wagon_lower_chassis', chassisGeo, matDarkWood));
    chassisPivot.add(hullBase);
    chassisGeo.dispose();

    // Heavy iron side rub-rails and corner reinforcement straps
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rubRail = makeMesh(`iron_rub_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.11 * S, L.length * 0.94, 0.012 * S, 2, 2.4)), matIron);
        rubRail.position.set(sgn * (L.width * 0.46 + 0.012 * S), L.beltlineY - 0.08 * S, 0);
        chassisPivot.add(rubRail);
    }

    // 2. Front Iron-Clad Battering Prow & Spikes
    const prowPts = [
        [-L.width * 0.44, 0],
        [-L.width * 0.36, 0.44 * S],
        [0, 0.62 * S],
        [L.width * 0.36, 0.44 * S],
        [L.width * 0.44, 0]
    ];
    const prowGeo = makeBeveledExtrude(prowPts, 0.46 * S, 0.022 * S, { axis: 'y', bevelSegments: 2 });
    const frontProw = markNamedPart(makeMesh('front_siege_prow', bakeConvexEdgeHighlight(prowGeo), matIron));
    frontProw.position.set(0, L.groundClearance + 0.28 * S, L.prowZ - 0.04 * S);
    chassisPivot.add(frontProw);
    prowGeo.dispose();

    const spikeGeo = makeLatheProfile([[0, 0], [0.055 * S, 0.01 * S], [0.036 * S, 0.14 * S], [0, 0.24 * S]], lodSeg(8, 6));
    spikeGeo.rotateX(Math.PI * 0.5);
    for (const [idx, sx] of [-0.52 * S, 0, 0.52 * S].entries()) {
        const spike = makeMesh(`prow_spike_${idx}`, spikeGeo, matBrass);
        spike.position.set(sx, L.groundClearance + 0.28 * S, L.prowZ + (idx === 1 ? 0.54 * S : 0.36 * S));
        chassisPivot.add(spike);
    }
    spikeGeo.dispose();

    // Rear heavy iron bumper beam
    const rearBumper = makeMesh('rear_iron_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.14 * S, 0.16 * S, 0.018 * S, 2, 2.5)), matIron);
    rearBumper.position.set(0, L.groundClearance + 0.14 * S, -L.length * 0.5 - 0.02 * S);
    chassisPivot.add(rearBumper);

    // 3. Armored Casemate Superstructure (Hollow Open-Back War Deck)
    const floorDeck = makeMesh('interior_plank_floor', makeRoundedBox(L.width * 0.84, 0.08 * S, L.wallLen * 0.96, 0.012 * S, 1, 2.5), matWood);
    floorDeck.position.set(0, L.deckY, L.wallCenterZ);
    chassisPivot.add(floorDeck);

    const wallH = L.wallTopY - L.beltlineY + 0.10 * S;
    const wallCenterY = L.beltlineY + wallH * 0.5 - 0.04 * S;
    const sideWalls = {};

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wallMesh = markNamedPart(makeMesh(`armored_wall_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, wallH, L.wallLen, 0.018 * S, 2, 2.3)), matWood));
        wallMesh.position.set(sgn * (L.hullHalfW - L.wallThick * 0.5), wallCenterY, L.wallCenterZ);
        chassisPivot.add(wallMesh);
        sideWalls[tag] = wallMesh;

        // Vertical iron reinforcement ribs along side walls
        for (const [rIdx, rz] of [-0.36, 0, 0.36].entries()) {
            const rib = makeMesh(`wall_iron_rib_${tag}_${rIdx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, wallH * 0.96, 0.095 * S, 0.008 * S, 1, 2.4)), matIron);
            rib.position.set(sgn * (L.hullHalfW + 0.008 * S), wallCenterY, L.wallCenterZ + rz * L.wallLen);
            chassisPivot.add(rib);
        }

        // Recessed arrow-slit firing port on each flank (upAxis '+x' / '-x' keeps thin X depth)
        const slit = makeMesh(`arrow_slit_${tag}`, makeRecessedPanel(0.055 * S, 0.34 * S, 0.42 * S, 0.045 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matIron);
        slit.position.set(sgn * (L.hullHalfW + 0.018 * S), wallCenterY + 0.10 * S, L.wallCenterZ + 0.16 * L.wallLen);
        chassisPivot.add(slit);
    }

    // Front armored glacis bulkhead with recessed driver sight slit
    const frontWallZ = L.wallCenterZ + L.wallLen * 0.5;
    const frontBulkhead = markNamedPart(makeMesh('front_armored_glacis', bakeConvexEdgeHighlight(makeRoundedBox(L.hullHalfW * 2.02, wallH, 0.14 * S, 0.02 * S, 2, 2.3)), matWood));
    frontBulkhead.position.set(0, wallCenterY, frontWallZ);
    chassisPivot.add(frontBulkhead);

    const frontTrimBand = makeMesh('front_iron_band', bakeConvexEdgeHighlight(makeRoundedBox(L.hullHalfW * 2.06, 0.11 * S, 0.16 * S, 0.014 * S, 1, 2.4)), matIron);
    frontTrimBand.position.set(0, L.wallTopY - 0.04 * S, frontWallZ + 0.006 * S);
    chassisPivot.add(frontTrimBand);

    const sightSlit = makeMesh('front_sight_slit', makeRecessedPanel(0.92 * S, 0.24 * S, 0.075 * S, 0.038 * S, 0.046 * S, 0.008 * S), matIron);
    sightSlit.position.set(0, wallCenterY + 0.16 * S, frontWallZ + 0.068 * S);
    chassisPivot.add(sightSlit);

    // Mount 512px unit placard decal on front glacis below sight slit
    mountSurfaceDecal('front_unit_placard', frontBulkhead, matPlacardDecal, [0.84 * S, 0.28 * S], {
        face: '+z', surfaceOffset: 0.006, offsetUV: [0, -0.18 * S], conformToSurface: 'auto'
    });

    // Articulated front armored viewport shutter (visor_pivot)
    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', chassisPivot, [0, wallCenterY + 0.28 * S, frontWallZ + 0.105 * S], {
        role: 'viewport_shutter', axes: ['x'], limitsDeg: { x: [-80, 0] }
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [-openAmount * Math.PI * 0.42, 0, 0] });
    const visorPlate = makeMesh('front_visor_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.26 * S, 0.042 * S, 0.01 * S, 1, 2.5)), matIron);
    visorPlate.position.set(0, -0.13 * S, 0.012 * S);
    const visorHandle = makeMesh('front_visor_handle', makeRoundedBox(0.24 * S, 0.032 * S, 0.045 * S, 0.008 * S, 1, 2.4), matBrass);
    visorHandle.position.set(0, -0.22 * S, 0.042 * S);
    visorOffset.add(visorPlate, visorHandle);

    // 4. Hinged Rear Boarding Ramp (ramp_pivot)
    const rearWallZ = L.wallCenterZ - L.wallLen * 0.5;
    const rampPivot = markNamedPart(mountPivotAtLocal('ramp_pivot', chassisPivot, [0, L.deckY + 0.02 * S, rearWallZ], {
        role: 'rear_ramp', axes: ['x'], limitsDeg: { x: [-95, 0] }
    }));
    const rampOffset = makeOffsetGroup(rampPivot, 'ramp_offset', { rot: [-openAmount * Math.PI * 0.48, 0, 0] });
    const rampSlab = makeMesh('rear_boarding_ramp', bakeConvexEdgeHighlight(makeRoundedBox(L.rampW, L.rampH, 0.085 * S, 0.014 * S, 2, 2.4)), matWood);
    rampSlab.position.set(0, L.rampH * 0.5, 0);
    rampOffset.add(rampSlab);
    for (const [cIdx, cy] of [0.22, 0.52, 0.82].entries()) {
        const cleat = makeMesh(`ramp_iron_cleat_${cIdx}`, makeRoundedBox(L.rampW * 0.94, 0.055 * S, 0.105 * S, 0.008 * S, 1, 2.5), matIron);
        cleat.position.set(0, L.rampH * cy, 0);
        rampOffset.add(cleat);
    }
    for (const sgn of [-1, 1]) {
        const knuckle = makeMesh(`ramp_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.09 * S, 0.12 * S, 0.12 * S, 0.016 * S, 1, 2.4), matBrass);
        knuckle.position.set(sgn * (L.rampW * 0.42), L.deckY + 0.02 * S, rearWallZ);
        chassisPivot.add(knuckle);
    }

    // 5. Interior Driver Bench, Steering Tiller & Siege Ammo Crates
    const driverSeatPos = [0, L.deckY + 0.34 * S, frontWallZ - 0.54 * S];
    const driverBench = makeMesh('interior_driver_bench', makeRoundedBox(0.96 * S, 0.07 * S, 0.36 * S, 0.012 * S, 1, 2.5), matDarkWood);
    driverBench.position.set(0, L.deckY + 0.30 * S, frontWallZ - 0.54 * S);
    const benchLegL = makeMesh('bench_leg_l', makeRoundedBox(0.08 * S, 0.30 * S, 0.30 * S, 0.01 * S, 1, 2.4), matIron);
    benchLegL.position.set(0.38 * S, L.deckY + 0.15 * S, frontWallZ - 0.54 * S);
    const benchLegR = makeMesh('bench_leg_r', makeRoundedBox(0.08 * S, 0.30 * S, 0.30 * S, 0.01 * S, 1, 2.4), matIron);
    benchLegR.position.set(-0.38 * S, L.deckY + 0.15 * S, frontWallZ - 0.54 * S);
    const tillerPost = makeStrutBetween('steering_tiller_post', [0, L.deckY, frontWallZ - 0.18 * S], [0, L.deckY + 0.62 * S, frontWallZ - 0.30 * S], 0.032 * S, matIron, { parent: chassisPivot });
    const tillerBar = makeMesh('steering_tiller_bar', makeRoundedBox(0.54 * S, 0.042 * S, 0.042 * S, 0.01 * S, 1, 2.4), matBrass);
    tillerBar.position.set(0, L.deckY + 0.62 * S, frontWallZ - 0.30 * S);
    const ammoCrate = makeMesh('interior_ammo_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.32 * S, 0.56 * S, 0.014 * S, 1, 2.4)), matDarkWood);
    ammoCrate.position.set(0.42 * S, L.deckY + 0.20 * S, rearWallZ + 0.52 * S);
    chassisPivot.add(driverBench, benchLegL, benchLegR, tillerPost, tillerBar, ammoCrate);

    // 6. Upper Roof Deck + Either Elevated Ballista Turret OR Pitched Armored Siege Roof
    let turretRes = null;
    if (hasTurret) {
        const roofDeck = markNamedPart(makeMesh('upper_battle_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.hullHalfW * 2.08, 0.10 * S, L.wallLen * 1.02, 0.016 * S, 2, 2.4)), matDarkWood));
        roofDeck.position.set(0, L.roofDeckY, L.wallCenterZ);
        chassisPivot.add(roofDeck);

        // Low crenellated parapet rails around the battle deck
        for (const sgn of [-1, 1]) {
            const rail = makeMesh(`deck_parapet_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.20 * S, L.wallLen * 0.92, 0.012 * S, 1, 2.4)), matIron);
            rail.position.set(sgn * (L.hullHalfW - 0.02 * S), L.roofDeckY + 0.14 * S, L.wallCenterZ);
            chassisPivot.add(rail);
        }

        turretRes = buildElevatedTurret(chassisPivot, {
            scale: S,
            baseY: L.roofDeckY + 0.04 * S,
            turretZ: L.wallCenterZ + 0.05 * S,
            cockpitRoofY: L.roofDeckY + 0.18 * S,
            barrelOffsetZ: 0.16 * S,
            trunnionHeight: 0.32 * S,
            cradleHalfW: 0.22 * S,
            recoilStroke: 0.24 * S
        }, { frame: matIron, trim: matBrass, armor: matDarkWood });

        // Sculpt heavy medieval ballista on recoilPivot
        const rPivot = turretRes.recoilPivot;
        const stock = makeMesh('ballista_stock', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 1.38 * S, 0.022 * S, 2, 2.4)), matWood);
        stock.position.set(0, 0, 0.24 * S);
        const stockBand = makeMesh('ballista_stock_band', makeRoundedBox(0.27 * S, 0.20 * S, 0.16 * S, 0.012 * S, 1, 2.4), matIron);
        stockBand.position.set(0, 0, 0.68 * S);
        const windlass = makeMesh('ballista_windlass', makeRoundedBox(0.36 * S, 0.08 * S, 0.12 * S, 0.014 * S, 1, 2.4), matBrass);
        windlass.position.set(0, 0.02 * S, -0.34 * S);
        rPivot.add(stock, stockBand, windlass);

        const drumGeo = makeLatheProfile([[0, -0.14 * S], [0.095 * S, -0.14 * S], [0.105 * S, 0], [0.095 * S, 0.14 * S], [0, 0.14 * S]], lodSeg(12, 8));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const drum = makeMesh(`ballista_torsion_drum_${tag}`, drumGeo, matIron);
            drum.position.set(sgn * 0.26 * S, 0, 0.68 * S);
            rPivot.add(drum);

            const armPts = [
                [sgn * 0.24 * S, 0, 0.68 * S],
                [sgn * 0.62 * S, 0.02 * S, 0.56 * S],
                [sgn * 0.96 * S, 0.03 * S, 0.30 * S]
            ];
            const prodArm = makeMesh(`ballista_prod_arm_${tag}`, makeTaperedTube(armPts, [0.052 * S, 0.042 * S, 0.026 * S], 8, 8, { profile: 'rect' }), matDarkWood);
            rPivot.add(prodArm);

            makeStrutBetween(`ballista_bowstring_${tag}`, [sgn * 0.94 * S, 0.03 * S, 0.30 * S], [0, 0.09 * S, -0.16 * S], 0.012 * S, matRope, { embed: 0.01 * S, parent: rPivot });
        }
        drumGeo.dispose();

        // Loaded siege bolt in trough
        const boltShaft = makeStrutBetween('siege_bolt_shaft', [0, 0.11 * S, -0.18 * S], [0, 0.11 * S, 1.18 * S], 0.022 * S, matDarkWood, { embed: 0.005 * S, parent: rPivot });
        const boltHeadGeo = makeLatheProfile([[0, 0], [0.058 * S, 0.03 * S], [0.045 * S, 0.08 * S], [0, 0.24 * S]], lodSeg(8, 6));
        boltHeadGeo.rotateX(Math.PI * 0.5);
        const boltHead = makeMesh('siege_bolt_head', boltHeadGeo, matBrass);
        boltHead.position.set(0, 0.11 * S, 1.16 * S);
        rPivot.add(boltShaft, boltHead);
        boltHeadGeo.dispose();

        addSocket('turret_muzzle', rPivot, [0, 0.11 * S, 1.40 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    } else {
        // Pitched timber-and-iron sloped assault roof (alt silhouette)
        const roofW = L.hullHalfW * 2.28;
        const roofD = L.wallLen * 1.10;
        const pitchedRoof = markNamedPart(makeMesh('pitched_siege_roof', makeFlaredRoof(roofW, 0.54 * S, roofD, 0.09 * S, 0.06 * S, { ridgeAxis: 'z' }), matDarkWood));
        pitchedRoof.position.set(0, L.roofDeckY - 0.02 * S, L.wallCenterZ);
        const ridgeBeam = makeMesh('roof_ridge_iron', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, roofD * 1.02, 0.018 * S, 1, 2.4)), matIron);
        ridgeBeam.position.set(0, L.roofDeckY + 0.52 * S, L.wallCenterZ);
        const skylightHatch = makeMesh('roof_skylight_hatch', makeRoundedBox(0.56 * S, 0.08 * S, 0.56 * S, 0.014 * S, 1, 2.4), matBrass);
        skylightHatch.position.set(0, L.roofDeckY + 0.54 * S, L.wallCenterZ - 0.12 * S);
        chassisPivot.add(pitchedRoof, ridgeBeam, skylightHatch);
    }

    // 7. Heavy Iron-Rimmed Spoked Siege Wheels & Undercarriage Axles
    const wheelSeg = lodSeg(20, 14);
    const ironBandGeo = makeLatheProfile([
        [L.rWheel - 0.036 * S, -L.tireW * 0.5],
        [L.rWheel, -L.tireW * 0.46],
        [L.rWheel, L.tireW * 0.46],
        [L.rWheel - 0.036 * S, L.tireW * 0.5],
        [L.rWheel - 0.042 * S, L.tireW * 0.45],
        [L.rWheel - 0.042 * S, -L.tireW * 0.45],
        [L.rWheel - 0.036 * S, -L.tireW * 0.5]
    ], wheelSeg);
    ironBandGeo.rotateZ(Math.PI * 0.5);

    const woodFelloeGeo = makeLatheProfile([
        [L.rWheel - 0.12 * S, -L.tireW * 0.40],
        [L.rWheel - 0.034 * S, -L.tireW * 0.40],
        [L.rWheel - 0.034 * S, L.tireW * 0.40],
        [L.rWheel - 0.12 * S, L.tireW * 0.40],
        [L.rWheel - 0.12 * S, -L.tireW * 0.40]
    ], wheelSeg);
    woodFelloeGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -L.tireW * 0.62],
        [L.rHub * 0.85, -L.tireW * 0.62],
        [L.rHub, -L.tireW * 0.36],
        [L.rHub, L.tireW * 0.36],
        [L.rHub * 0.85, L.tireW * 0.62],
        [0, L.tireW * 0.62]
    ], lodSeg(12, 8));
    hubGeo.rotateZ(Math.PI * 0.5);

    const spokeGeo = makeRoundedBox(0.052 * S, L.rWheel * 0.78, 0.068 * S, 0.01 * S, 1, 2.4);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        // Solid undercarriage axle shaft + suspension struts embedding into chassis
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], L.rAxle, matIron, { embed: 0.04 * S, parent: chassisPivot });
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`suspension_strut_${axleTag}${side}`, [sgn * (L.hullHalfW * 0.68), L.groundClearance + 0.12 * S, zPos], [sgn * (L.hullHalfW * 0.78), L.rWheel, zPos], 0.048 * S, matDarkWood, { embed: 0.03 * S, parent: chassisPivot });

            const host = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] }
                }))
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            const tireMesh = makeMesh(`wheel_tire_${axleTag}${side}`, ironBandGeo, matWheelIron);
            const felloeMesh = makeMesh(`wheel_felloe_${axleTag}${side}`, woodFelloeGeo, matWheelWood);
            const hubMesh = makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelIron);
            wPivot.add(tireMesh, felloeMesh, hubMesh);

            for (let k = 0; k < 6; k++) {
                const ang = (k / 6) * Math.PI * 2;
                const spoke = makeMesh(`wheel_spoke_${axleTag}${side}_${k}`, spokeGeo, matWheelWood);
                spoke.position.set(0, Math.cos(ang) * (L.rWheel * 0.44), Math.sin(ang) * (L.rWheel * 0.44));
                spoke.rotation.x = ang;
                wPivot.add(spoke);
            }
        }
    }
    ironBandGeo.dispose();
    woodFelloeGeo.dispose();
    hubGeo.dispose();
    spokeGeo.dispose();

    // 8. Hero Asymmetry & 4-View Storytelling Props
    // Left flank (+X): 2 Heraldic Heater Shields + Hanging Forged-Iron Brazier Lantern
    const shieldPts = [
        [-0.24 * S, 0.28 * S],
        [0.24 * S, 0.28 * S],
        [0.22 * S, -0.04 * S],
        [0, -0.32 * S],
        [-0.22 * S, -0.04 * S]
    ];
    const shieldGeo = makeBeveledExtrude(shieldPts, 0.045 * S, 0.012 * S, { axis: 'x', bevelSegments: 2 });
    for (const [sIdx, sz] of [-0.46 * S, 0.34 * S].entries()) {
        const shield = makeMesh(`flank_shield_l_${sIdx}`, bakeConvexEdgeHighlight(shieldGeo), matIron);
        shield.position.set(L.hullHalfW + 0.036 * S, wallCenterY - 0.02 * S, L.wallCenterZ + sz);
        shield.rotation.x = (rand() - 0.5) * 0.06;
        chassisPivot.add(shield);
        mountSurfaceDecal(`shield_heraldry_${sIdx}`, shield, matHeraldryDecal, [0.36 * S, 0.42 * S], {
            face: '+x', surfaceOffset: 0.005, conformToSurface: 'auto'
        });
    }
    shieldGeo.dispose();

    // Left front hanging brazier lantern (localized night emissive)
    const lanternArm = makeStrutBetween('brazier_bracket_l', [L.hullHalfW - 0.02 * S, L.wallTopY - 0.14 * S, frontWallZ - 0.16 * S], [L.hullHalfW + 0.26 * S, L.wallTopY - 0.06 * S, frontWallZ - 0.16 * S], 0.022 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
    const lanternCage = makeMesh('brazier_cage_l', makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.022 * S, 1, 2.4), matIron);
    lanternCage.position.set(L.hullHalfW + 0.24 * S, L.wallTopY - 0.22 * S, frontWallZ - 0.16 * S);
    const lanternEmber = makeMesh('brazier_ember_l', makeRoundedBox(0.10 * S, 0.14 * S, 0.10 * S, 0.02 * S, 1, 2.6), matEmber, false);
    lanternEmber.position.set(L.hullHalfW + 0.24 * S, L.wallTopY - 0.22 * S, frontWallZ - 0.16 * S);
    chassisPivot.add(lanternArm, lanternCage, lanternEmber);

    // Rear-left heraldic banner pole & cloth pennant (macro vertical asymmetry)
    const bannerPole = makeStrutBetween('banner_pole_l', [L.hullHalfW - 0.04 * S, L.wallTopY - 0.35 * S, rearWallZ + 0.16 * S], [L.hullHalfW - 0.04 * S, L.wallTopY + 1.05 * S, rearWallZ + 0.16 * S], 0.024 * S, matIron, { embed: 0.04 * S, parent: chassisPivot });
    const bannerFinial = makeMesh('banner_finial_l', makeRoundedBox(0.07 * S, 0.10 * S, 0.07 * S, 0.018 * S, 1, 2.4), matBrass);
    bannerFinial.position.set(L.hullHalfW - 0.04 * S, L.wallTopY + 1.08 * S, rearWallZ + 0.16 * S);
    const pennantPts = [
        [0, 0], [0, -0.58 * S], [-0.48 * S, -0.44 * S], [-0.26 * S, -0.28 * S], [-0.52 * S, -0.10 * S]
    ];
    const pennantGeo = makeBeveledExtrude(pennantPts, 0.022 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 });
    const bannerPennant = makeMesh('banner_pennant_l', pennantGeo, matCloth);
    bannerPennant.position.set(L.hullHalfW - 0.04 * S, L.wallTopY + 0.98 * S, rearWallZ + 0.16 * S);
    chassisPivot.add(bannerPole, bannerFinial, bannerPennant);
    pennantGeo.dispose();

    // Right flank (-X): Strapped Siege Assault Ladder + Coiled Siege Rope
    const ladderGroup = makeGroup('side_siege_ladder_r');
    ladderGroup.position.set(-(L.hullHalfW + 0.055 * S), wallCenterY - 0.04 * S, L.wallCenterZ - 0.04 * S);
    const ladderLen = L.wallLen * 0.78;
    for (const [rIdx, ry] of [-0.18 * S, 0.18 * S].entries()) {
        const rail = makeMesh(`ladder_rail_${rIdx}`, makeRoundedBox(0.052 * S, 0.052 * S, ladderLen, 0.01 * S, 1, 2.4), matDarkWood);
        rail.position.set(0, ry, 0);
        ladderGroup.add(rail);
    }
    for (let i = 0; i < 6; i++) {
        const rz = (-0.42 + (i / 5) * 0.84) * ladderLen;
        const rung = makeMesh(`ladder_rung_${i}`, makeRoundedBox(0.042 * S, 0.36 * S, 0.042 * S, 0.008 * S, 1, 2.4), matWood);
        rung.position.set(0, 0, rz);
        ladderGroup.add(rung);
    }
    chassisPivot.add(ladderGroup);

    const ropeCoilGeo = new THREE.TorusGeometry(0.18 * S, 0.052 * S, 8, lodSeg(14, 10));
    ropeCoilGeo.rotateY(Math.PI * 0.5);
    const ropeCoil = makeMesh('coiled_siege_rope_r', ropeCoilGeo, matRope);
    ropeCoil.position.set(-(L.hullHalfW + 0.055 * S), L.beltlineY + 0.16 * S, frontWallZ - 0.24 * S);
    chassisPivot.add(ropeCoil);
    ropeCoilGeo.dispose();

    // Rear-view ember lanterns (back_34 + nightMode polish)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rearLampHousing = makeMesh(`rear_lamp_housing_${tag}`, makeRoundedBox(0.12 * S, 0.16 * S, 0.12 * S, 0.016 * S, 1, 2.4), matIron);
        rearLampHousing.position.set(sgn * (L.hullHalfW - 0.06 * S), L.wallTopY - 0.18 * S, rearWallZ - 0.06 * S);
        const rearLampCore = makeMesh(`rear_lamp_ember_${tag}`, makeRoundedBox(0.075 * S, 0.10 * S, 0.075 * S, 0.014 * S, 1, 2.5), matEmber, false);
        rearLampCore.position.set(sgn * (L.hullHalfW - 0.06 * S), L.wallTopY - 0.18 * S, rearWallZ - 0.075 * S);
        chassisPivot.add(rearLampHousing, rearLampCore);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [-0.36 * S, L.deckY + 0.05 * S, rearWallZ + 0.54 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_siege_wagon_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    if (turretRes) {
        addAutoCollider(turretRes.turretYaw, { name: 'col_siege_turret', type: 'box', parentNode: turretRes.turretYaw, layer: 'vehicle' });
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
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}