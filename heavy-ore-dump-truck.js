// Asset: heavy_ore_dump_truck | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-Root Chassis + Articulated Hydraulic Dump Bed
export const meta = {
    id: 'heavy_ore_dump_truck',
    name: 'Heavy Ore Dump Truck',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'tippable_dump_bed', 'ore_hauler'],
    sceneTags: ['vehicle', 'truck', 'mining', 'construction', 'dump_truck', 'heavy_equipment', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'quarry_yellow', options: ['quarry_yellow', 'oxide_orange', 'arctic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.2, min: 4.6, max: 5.8, step: 0.3 },
        hasOreLoad: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Quarry Hauler Loaded', values: { colorway: 'quarry_yellow', accentColor: '', chassisLength: 5.2, hasOreLoad: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pit Empty', values: { colorway: 'oxide_orange', accentColor: '', chassisLength: 4.6, hasOreLoad: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Mega Hauler Dumping', values: { colorway: 'quarry_yellow', accentColor: '', chassisLength: 5.8, hasOreLoad: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Shift Hauler', values: { colorway: 'arctic_slate', accentColor: '#FF9E2C', chassisLength: 5.2, hasOreLoad: false, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Oxide Tipping Mid', values: { colorway: 'oxide_orange', accentColor: '#00E5FF', chassisLength: 5.5, hasOreLoad: true, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hydraulic_quarry_excavator', 'modular_ore_conveyor_belt', 'construction_site_tower_crane', 'quarry_rock_crusher_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['quarry_yellow', 'oxide_orange', 'arctic_slate'], 'quarry_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.6, 5.8, 5.2);
    const hasOreLoad = options.hasOreLoad !== undefined ? Boolean(options.hasOreLoad) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasOreLoad, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        quarry_yellow: { body: '#E5A823', bed: '#D6971A', frame: '#2B3038', trim: '#232830', rim: '#C8921F', caliper: '#D94336', light: '#FFF2CC', beacon: '#FF9E2C', decalBg: '#1F242B' },
        oxide_orange: { body: '#D95D2B', bed: '#C24E20', frame: '#282C33', trim: '#1F2329', rim: '#A8B2BD', caliper: '#F4B942', light: '#FFF4D6', beacon: '#00E5FF', decalBg: '#1C2026' },
        arctic_slate: { body: '#5D7082', bed: '#4B5C6C', frame: '#242931', trim: '#1C2027', rim: '#B8C4D0', caliper: '#FF9E2C', light: '#D6F3FF', beacon: '#FF9E2C', decalBg: '#1B2129' }
    };
    const pal = PALETTES[colorway] || PALETTES.quarry_yellow;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const headLightHex = pal.light;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        deckW: 2.60 * S,
        frameW: 1.54 * S,
        groundClearance: 0.44 * S,
        deckY: 1.54 * S,
        rWheel: 0.66 * S,
        tireFrontW: 0.44 * S,
        tireRearW: 0.50 * S,
        frontAxleZ: chassisLength * 0.28 * S,
        rearAxleZ: -chassisLength * 0.28 * S,
        trackHalfW: 1.08 * S,
        cabHalfW: 0.92 * S,
        cabFrontZ: chassisLength * 0.45 * S,
        cabRearZ: chassisLength * 0.14 * S,
        doorFrontZ: chassisLength * 0.38 * S,
        doorRearZ: chassisLength * 0.19 * S,
        cabFloorY: 1.60 * S,
        cabBeltlineY: 2.12 * S,
        cabRoofY: 2.88 * S,
        bedHingeY: 1.40 * S,
        bedHingeZ: -chassisLength * 0.41 * S,
        bedW: 2.66 * S,
        bedWallH: 1.18 * S,
        bedFrontZ: chassisLength * 0.11 * S,
        bedRearZ: -chassisLength * 0.52 * S,
        rTank: 0.24 * S,
        rExhaust: 0.085 * S,
        rBeacon: 0.09 * S,
        hasOreLoad
    });

    const matBody = makeMat('mat_truck_body', 'primary_surface', {
        color: pal.body, roughness: Math.max(0.28, roleProfile.roughnessLadder.armorOrPaint), metalness: 0.16,
        hdrClearcoat: 0.55, microKind: 'panel_lines'
    });
    const matBed = makeMat('mat_truck_bed', 'primary_surface', {
        color: pal.bed, roughness: 0.44, metalness: 0.22, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_truck_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.72, metalness: 0.30, hdrMetalness: 0.52
    });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.08, microKind: 'knurled_grip'
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.89, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#5C6470', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.32, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_truck_steel', 'metal_hardware', {
        color: '#AEB8C4', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', {
        color: '#DDE5EE', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matOre = makeMat('mat_ore_rock', 'stone_mineral', {
        color: '#4B5058', roughness: 0.90, metalness: 0.08, microKind: 'stone'
    });
    const matOreVein = makeMat('mat_ore_vein', 'metal_hardware', {
        color: '#C78A3E', roughness: 0.38, metalness: 0.54, hdrMetalness: 0.82
    });
    const matLight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: headLightHex, roughness: 0.12, metalness: 0.05,
        emissive: headLightHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: headLightHex, dayEmissiveIntensity: 0.30,
        nightEmissive: headLightHex, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.40,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.40,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2D3A', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2D3A', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2D3A', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2D3A', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matSideLivery = makeCanvasDecal('decal_bed_livery', (ctx, w, h) => {
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B824';
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, h);
            ctx.lineTo(i + 22, h);
            ctx.lineTo(i + 48, h - 42);
            ctx.lineTo(i + 26, h - 42);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('HD-797', 28, h * 0.42, w - 56);
        ctx.fillStyle = '#F2B824';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('ORE HAULAGE · 240T', 30, h * 0.70, w - 60);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.08 });

    const matRearWarn = makeCanvasDecal('decal_rear_warning', (ctx, w, h) => {
        ctx.fillStyle = '#1D2128';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F2B824';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F2B824';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KEEP BACK 50M', w * 0.5, h * 0.5, w - 40);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.06 });

    const matBumperChevron = makeCanvasDecal('decal_bumper_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#20242B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B824';
        for (let x = -h; x < w + h; x += 64) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + 32, h);
            ctx.lineTo(x + 68, 0);
            ctx.lineTo(x + 36, 0);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 96, roughness: 0.52, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.quarry_yellow;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_bed) matByName.mat_truck_bed.color.set(p.bed);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_truck_headlight) {
            matByName.mat_truck_headlight.color.set(p.light);
            setDayEmissive(matByName.mat_truck_headlight, p.light, 0.30);
            setNightEmissive(matByName.mat_truck_headlight, p.light, 1.55);
        }
        if (matByName.mat_truck_beacon) {
            matByName.mat_truck_beacon.color.set(bx);
            setDayEmissive(matByName.mat_truck_beacon, bx, 0.40);
            setNightEmissive(matByName.mat_truck_beacon, bx, 1.65);
        }
    });

    // ---- 1. Single-Root Chassis Pivot & Heavy Wheel-Well Frame ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const frameGeo = makeWheelWellChassis({
        length: L.length * 0.94, width: L.frameW, groundClearance: L.groundClearance, beltlineY: L.deckY - 0.08 * S,
        hoodSlopeDrop: 0.06 * S, trunkSlopeDrop: 0.08 * S, hoodLength: 0.72 * S, trunkLength: 0.65 * S,
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.065 * S, tireWidth: L.tireFrontW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.065 * S, tireWidth: L.tireRearW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('truck_lower_chassis', frameGeo, matFrame)));
    frameGeo.dispose();

    // Heavy front steel bumper & radiator grille
    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.96, 0.36 * S, 0.34 * S, 0.03 * S, 2, 2.4)), matFrame);
    frontBumper.position.set(0, L.groundClearance + 0.28 * S, L.length * 0.5 - 0.06 * S);
    chassisPivot.add(frontBumper);
    mountSurfaceDecal('bumper_chevron_decal', frontBumper, matBumperChevron, [L.deckW * 0.86, 0.16 * S], { face: '+z', surfaceOffset: 0.005 * S });

    const radiatorGrille = makeMesh('radiator_grille', makeRecessedPanel(L.frameW * 0.84, 0.68 * S, 0.14 * S, 0.05 * S, 0.07 * S, 0.012 * S), matTrim);
    radiatorGrille.position.set(0, L.groundClearance + 0.76 * S, L.length * 0.47 + 0.02 * S);
    chassisPivot.add(radiatorGrille);

    for (let i = -3; i <= 3; i++) {
        const louver = makeMesh(`grille_louver_${i + 3}`, makeRoundedBox(0.032 * S, 0.54 * S, 0.04 * S, 0.008 * S, 1, 2.4), matSteel);
        louver.position.set(i * 0.16 * S, L.groundClearance + 0.76 * S, L.length * 0.47 + 0.04 * S);
        chassisPivot.add(louver);
    }

    // Twin front headlight pods & heavy tow hooks
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlPod = makeMesh(`headlight_pod_${tag}`, makeRecessedPanel(0.36 * S, 0.18 * S, 0.12 * S, 0.028 * S, 0.05 * S, 0.01 * S), matTrim);
        hlPod.position.set(sgn * 0.96 * S, L.deckY - 0.18 * S, L.length * 0.49);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.11 * S, 0.03 * S, 0.012 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.96 * S, L.deckY - 0.18 * S, L.length * 0.49 + 0.048 * S);
        const towHook = makeMesh(`front_tow_hook_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.20 * S, 0.022 * S, 2, 2.4)), matSteel);
        towHook.position.set(sgn * 0.58 * S, L.groundClearance + 0.22 * S, L.length * 0.5 + 0.12 * S);
        chassisPivot.add(hlPod, hlLens, towHook);
    }

    // ---- 2. Elevated Front Deck Catwalk, Asymmetric Boarding Stairs & Tanks ----
    const deckLen = L.cabFrontZ - L.cabRearZ + 0.42 * S;
    const deckCenterZ = (L.cabFrontZ + L.cabRearZ) * 0.5 + 0.06 * S;
    const frontDeck = markNamedPart(makeMesh('front_catwalk_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, 0.12 * S, deckLen, 0.025 * S, 2, 2.4)), matBody));
    frontDeck.position.set(0, L.deckY, deckCenterZ);
    chassisPivot.add(frontDeck);

    // Front deck mudguard skirts (staying strictly above front wheel radius * 2 + clearance)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const deckLip = makeMesh(`deck_mudguard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.14 * S, deckLen * 0.96, 0.02 * S, 2, 2.4)), matTrim);
        deckLip.position.set(sgn * (L.deckW * 0.5 - 0.04 * S), L.deckY - 0.08 * S, deckCenterZ);
        chassisPivot.add(deckLip);
    }

    // Safety catwalk handrails (front & side wings outside cab)
    const railZFront = deckCenterZ + deckLen * 0.5 - 0.08 * S;
    const railTopY = L.deckY + 0.52 * S;
    const railMidY = L.deckY + 0.28 * S;
    for (const xPost of [-1.22 * S, -0.78 * S, 0.78 * S, 1.22 * S]) {
        makeStrutBetween(`rail_post_f_${xPost > 0 ? 'l' : 'r'}_${Math.round(Math.abs(xPost) * 100)}`, [xPost, L.deckY + 0.04 * S, railZFront], [xPost, railTopY, railZFront], 0.022 * S, matTrim, { parent: chassisPivot });
    }
    makeStrutBetween('rail_front_top_r', [-1.22 * S, railTopY, railZFront], [-0.78 * S, railTopY, railZFront], 0.020 * S, matTrim, { parent: chassisPivot });
    makeStrutBetween('rail_front_mid_r', [-1.22 * S, railMidY, railZFront], [-0.78 * S, railMidY, railZFront], 0.018 * S, matTrim, { parent: chassisPivot });
    makeStrutBetween('rail_front_top_l', [0.78 * S, railTopY, railZFront], [1.22 * S, railTopY, railZFront], 0.020 * S, matTrim, { parent: chassisPivot });
    makeStrutBetween('rail_front_mid_l', [0.78 * S, railMidY, railZFront], [1.22 * S, railMidY, railZFront], 0.018 * S, matTrim, { parent: chassisPivot });

    // Macro Asymmetric Feature #1: Diagonal front quarry boarding staircase (bottom -X to top +X)
    const stairZ = L.length * 0.5 + 0.08 * S;
    makeStrutBetween('stair_stringer_l', [-0.46 * S, L.groundClearance + 0.34 * S, stairZ], [0.58 * S, L.deckY + 0.02 * S, stairZ], 0.028 * S, matSteel, { parent: chassisPivot });
    makeStrutBetween('stair_stringer_u', [-0.46 * S, L.groundClearance + 0.62 * S, stairZ + 0.05 * S], [0.58 * S, L.deckY + 0.32 * S, stairZ + 0.05 * S], 0.022 * S, matTrim, { parent: chassisPivot });
    for (let s = 0; s < 5; s++) {
        const t = (s + 0.5) / 5;
        const tread = makeMesh(`stair_tread_${s}`, makeRoundedBox(0.24 * S, 0.032 * S, 0.14 * S, 0.008 * S, 1, 2.4), matSteel);
        tread.position.set((-0.46 + 1.04 * t) * S, (L.groundClearance + 0.34) + (L.deckY - L.groundClearance - 0.32) * t, stairZ);
        chassisPivot.add(tread);
    }

    // Side fuel & hydraulic fluid tanks (between front and rear axles)
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.92, 0.02 * S], [L.rTank, 0.08 * S],
        [L.rTank, 0.88 * S], [L.rTank * 0.92, 0.94 * S], [0, 0.96 * S]
    ], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    const midAxleZ = (L.frontAxleZ + L.rearAxleZ) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tank = makeMesh(`side_fluid_tank_${tag}`, tankGeo, sgn > 0 ? matFrame : matSteel);
        tank.position.set(sgn * (L.frameW * 0.5 + L.rTank * 0.72), L.groundClearance + 0.44 * S, midAxleZ - 0.48 * S);
        chassisPivot.add(tank);
        makeStrutBetween(`tank_bracket_f_${tag}`, [sgn * (L.frameW * 0.44), L.groundClearance + 0.44 * S, midAxleZ + 0.24 * S], [sgn * (L.frameW * 0.5 + L.rTank * 0.65), L.groundClearance + 0.44 * S, midAxleZ + 0.24 * S], 0.04 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween(`tank_bracket_r_${tag}`, [sgn * (L.frameW * 0.44), L.groundClearance + 0.44 * S, midAxleZ - 0.24 * S], [sgn * (L.frameW * 0.5 + L.rTank * 0.65), L.groundClearance + 0.44 * S, midAxleZ - 0.24 * S], 0.04 * S, matTrim, { parent: chassisPivot });
    }
    tankGeo.dispose();

    // ---- 3. Elevated Operator Cab (Open-Aperture Lower Tub + Greenhouse + Articulated Doors + Interior) ----
    const cabTubW = L.cabHalfW * 2;
    const cabWallH = L.cabBeltlineY - L.cabFloorY;
    const cabFrontWallD = L.cabFrontZ - L.doorFrontZ;
    const cabRearWallD = L.doorRearZ - L.cabRearZ;

    const cabFrontCowl = makeMesh('cab_front_cowl', bakeConvexEdgeHighlight(makeRoundedBox(cabTubW, cabWallH, cabFrontWallD, 0.03 * S, 2, 2.4)), matBody);
    cabFrontCowl.position.set(0, L.cabFloorY + cabWallH * 0.5, L.doorFrontZ + cabFrontWallD * 0.5);
    const cabRearBulkhead = makeMesh('cab_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(cabTubW, cabWallH, cabRearWallD, 0.03 * S, 2, 2.4)), matBody);
    cabRearBulkhead.position.set(0, L.cabFloorY + cabWallH * 0.5, L.cabRearZ + cabRearWallD * 0.5);
    chassisPivot.add(cabFrontCowl, cabRearBulkhead);

    const gh = buildVehicleGreenhouse('truck_cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.cabBeltlineY, roofY: L.cabRoofY,
        cabinHalfW: L.cabHalfW, roofHalfW: L.cabHalfW * 0.88,
        frontBotZ: L.doorFrontZ, frontTopZ: L.doorFrontZ - 0.14 * S,
        rearBotZ: L.cabRearZ + 0.04 * S, rearTopZ: L.cabRearZ + 0.12 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    const doorOpenPreview = openAmount * 0.55;
    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.cabFloorY, beltlineY: L.cabBeltlineY, bodyHalfW: L.cabHalfW,
            openAmount: doorOpenPreview
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S * 1.15 });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: cabTubW, groundClearance: L.cabFloorY - 0.04 * S, beltlineY: L.cabBeltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S, hudColor: beaconHex
    }, { trim: matTrim });

    // Macro Asymmetric Feature #2: Right-side (-X) vertical exhaust stack & air-cleaner drum + offset roof warning beacon
    const stackGeo = makeLatheProfile([
        [0, 0], [L.rExhaust, 0.02 * S], [L.rExhaust, 1.18 * S],
        [L.rExhaust * 1.18, 1.24 * S], [L.rExhaust * 0.82, 1.32 * S], [0, 1.32 * S]
    ], 10);
    const exhaustStack = makeMesh('cab_exhaust_stack', stackGeo, matSteel);
    exhaustStack.position.set(-L.cabHalfW - 0.16 * S, L.deckY + 0.04 * S, L.cabRearZ + 0.14 * S);
    const exhaustGuard = makeMesh('exhaust_heat_shield', makeRoundedBox(0.22 * S, 0.72 * S, 0.22 * S, 0.03 * S, 2, 2.4), matTrim);
    exhaustGuard.position.set(-L.cabHalfW - 0.16 * S, L.deckY + 0.52 * S, L.cabRearZ + 0.14 * S);
    chassisPivot.add(exhaustStack, exhaustGuard);
    stackGeo.dispose();

    const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(0.22 * S, 0.06 * S, 0.22 * S, 0.02 * S, 2, 2.4), matTrim);
    beaconBase.position.set(0.46 * S, L.cabRoofY + 0.03 * S, L.doorFrontZ - 0.28 * S);
    const beaconDomeGeo = makeLatheProfile([
        [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.11 * S], [L.rBeacon * 0.65, 0.16 * S], [0, 0.18 * S]
    ], 12);
    const beaconDome = makeMesh('roof_beacon_dome', beaconDomeGeo, matBeacon, false);
    beaconDome.position.set(0.46 * S, L.cabRoofY + 0.05 * S, L.doorFrontZ - 0.28 * S);
    chassisPivot.add(beaconBase, beaconDome);
    beaconDomeGeo.dispose();

    // ---- 4. Articulated Hydraulic Ore Dump Bed (dump_bed_pivot + Twin Telescoping Pistons) ----
    const dumpBedPivot = markNamedPart(mountPivotAtLocal('dump_bed_pivot', chassisPivot, [0, L.bedHingeY, L.bedHingeZ], {
        role: 'dump_bed_tip', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-46, 0] }, defaultOpenRatio: openAmount
    }));
    const dumpTiltRad = -openAmount * 0.68;
    const dumpBedHost = makeOffsetGroup(dumpBedPivot, 'dump_bed_offset', { rot: [dumpTiltRad, 0, 0] });

    // Rear hinge trunnion blocks on chassis
    for (const sgn of [-1, 1]) {
        const hingeBlock = makeMesh(`bed_hinge_trunnion_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.20 * S, 0.24 * S, 0.28 * S, 0.03 * S, 2, 2.4), matSteel);
        hingeBlock.position.set(sgn * 0.62 * S, L.bedHingeY - 0.04 * S, L.bedHingeZ);
        chassisPivot.add(hingeBlock);
    }

    const bedLenLocal = L.bedFrontZ - L.bedRearZ;
    const bedMidZLocal = ((L.bedFrontZ + L.bedRearZ) * 0.5) - L.bedHingeZ;
    const bedFrontZLocal = L.bedFrontZ - L.bedHingeZ;
    const bedRearZLocal = L.bedRearZ - L.bedHingeZ;

    // Sloped steel dump bed floor + longitudinal under-bed I-beams
    const bedFloor = markNamedPart(makeMesh('dump_bed_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, 0.16 * S, bedLenLocal, 0.03 * S, 2, 2.4)), matBed));
    bedFloor.position.set(0, 0.14 * S, bedMidZLocal);
    dumpBedHost.add(bedFloor);

    for (const sgn of [-1, 1]) {
        const railBeam = makeMesh(`bed_subframe_beam_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.18 * S, 0.18 * S, bedLenLocal * 0.86, 0.02 * S, 2, 2.4), matFrame);
        railBeam.position.set(sgn * 0.56 * S, 0.02 * S, bedMidZLocal + 0.08 * S);
        dumpBedHost.add(railBeam);
    }

    // Left & right armored hopper side walls + 4 external structural ribs + 512px fleet livery decals
    const wallThick = 0.14 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = markNamedPart(makeMesh(`dump_bed_wall_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(wallThick, L.bedWallH, bedLenLocal * 0.94, 0.028 * S, 2, 2.4)), matBed));
        sideWall.position.set(sgn * (L.bedW * 0.5 - wallThick * 0.5), 0.18 * S + L.bedWallH * 0.5, bedMidZLocal + 0.04 * S);
        dumpBedHost.add(sideWall);

        // Top flared rim cap
        const rimCap = makeMesh(`bed_wall_cap_${tag}`, makeRoundedBox(wallThick * 1.45, 0.10 * S, bedLenLocal * 0.95, 0.02 * S, 2, 2.4), matBody);
        rimCap.position.set(sgn * (L.bedW * 0.5 - wallThick * 0.35), 0.18 * S + L.bedWallH + 0.02 * S, bedMidZLocal + 0.04 * S);
        dumpBedHost.add(rimCap);

        // 4 external vertical reinforcement ribs
        for (let r = 0; r < 4; r++) {
            const zRib = bedRearZLocal + bedLenLocal * (0.14 + r * 0.24);
            const rib = makeMesh(`bed_rib_${tag}_${r}`, makeRoundedBox(0.09 * S, L.bedWallH * 0.92, 0.14 * S, 0.018 * S, 2, 2.4), matBody);
            rib.position.set(sgn * (L.bedW * 0.5 + 0.03 * S), 0.18 * S + L.bedWallH * 0.48, zRib);
            dumpBedHost.add(rib);
        }

        // Livery plate between middle ribs
        const decalPanel = makeMesh(`bed_livery_plate_${tag}`, makeRoundedBox(0.03 * S, 0.56 * S, 1.48 * S, 0.008 * S, 1, 2.4), matFrame);
        decalPanel.position.set(sgn * (L.bedW * 0.5 + 0.055 * S), 0.18 * S + L.bedWallH * 0.52, bedMidZLocal + 0.04 * S);
        dumpBedHost.add(decalPanel);
        mountSurfaceDecal(`bed_livery_decal_${tag}`, decalPanel, matSideLivery, [1.40 * S, 0.50 * S], { face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S });
    }

    // Front headboard wall + overhanging cab protector rock canopy (clears cabRoofY + beacon!)
    const headboardH = (L.cabRoofY + 0.28 * S) - (L.bedHingeY + 0.18 * S);
    const headboard = makeMesh('dump_bed_headboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - wallThick * 1.4, headboardH, 0.16 * S, 0.028 * S, 2, 2.4)), matBed);
    headboard.position.set(0, 0.18 * S + headboardH * 0.5, bedFrontZLocal - 0.08 * S);
    dumpBedHost.add(headboard);

    const canopyDepth = (L.doorFrontZ - L.bedFrontZ) + 0.22 * S;
    const cabCanopy = markNamedPart(makeMesh('dump_bed_cab_canopy', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.94, 0.12 * S, canopyDepth, 0.025 * S, 2, 2.4)), matBody));
    cabCanopy.position.set(0, 0.18 * S + headboardH + 0.02 * S, bedFrontZLocal + canopyDepth * 0.5 - 0.10 * S);
    dumpBedHost.add(cabCanopy);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`canopy_gusset_${sgn > 0 ? 'l' : 'r'}`, [sgn * (L.bedW * 0.42), 0.18 * S + headboardH - 0.46 * S, bedFrontZLocal], [sgn * (L.bedW * 0.42), 0.18 * S + headboardH - 0.02 * S, bedFrontZLocal + canopyDepth * 0.65], 0.055 * S, matFrame, { parent: dumpBedHost });
    }

    // Rear sloped chute lip + warning plate + rear taillights on chassis tail
    const rearChute = makeMesh('dump_bed_rear_chute', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - wallThick * 1.4, 0.30 * S, 0.22 * S, 0.025 * S, 2, 2.4)), matBed);
    rearChute.position.set(0, 0.22 * S, bedRearZLocal + 0.06 * S);
    rearChute.rotation.x = 0.32;
    dumpBedHost.add(rearChute);
    mountSurfaceDecal('rear_warning_decal', rearChute, matRearWarn, [1.52 * S, 0.24 * S], { face: '-z', surfaceOffset: 0.005 * S });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.16 * S, 0.09 * S, 0.024 * S, 0.04 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.56 * S, L.groundClearance + 0.54 * S, -L.length * 0.47);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.09 * S, 0.026 * S, 0.01 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.56 * S, L.groundClearance + 0.54 * S, -L.length * 0.47 - 0.036 * S);
        chassisPivot.add(tlBezel, tlLens);
    }

    // Twin hydraulic telescoping dump rams (coupled look_at_pair across dump_bed_pivot)
    const pistonZWorld = midAxleZ + 0.18 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `dump_hyd_piston_${tag}`,
            chassisPivot, [sgn * 0.56 * S, L.groundClearance + 0.44 * S, pistonZWorld],
            dumpBedHost, [sgn * 0.56 * S, 0.12 * S, pistonZWorld - L.bedHingeZ],
            [0.088 * S, 0.056 * S],
            { cylinder: matFrame, rod: matChrome },
            { maxStrokeRatio: 3.6, overlapRatio: 0.34 }
        );
    }

    // Structure Knob: Sculpted Ore Load + Rock Canopy Guard Ribs
    if (L.hasOreLoad) {
        const oreGroup = makeGroup('ore_load_group');
        const mainHeapGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.82 * S, {
            wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.3, scaleX: 1.24, scaleY: 0.72, scaleZ: 1.48, seed: 41
        })), 0.14);
        const mainHeap = makeMesh('ore_heap_core', mainHeapGeo, matOre);
        mainHeap.position.set(0, 0.68 * S, bedMidZLocal + 0.08 * S);
        oreGroup.add(mainHeap);
        mainHeapGeo.dispose();

        const boulderOffsets = [
            [-0.58, 0.92, 0.42, 0.34, false],
            [0.54, 0.96, 0.28, 0.36, true],
            [-0.22, 1.14, -0.14, 0.40, false],
            [0.36, 1.06, -0.46, 0.34, false],
            [-0.48, 0.86, -0.62, 0.30, true],
            [0.08, 1.02, 0.72, 0.32, true]
        ];
        for (let b = 0; b < boulderOffsets.length; b++) {
            const [bx, by, bz, rB, isVein] = boulderOffsets[b];
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rB * S, {
                wSeg: 7, hSeg: 6, amp: 0.22, freq: 2.6, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.08, seed: 70 + b * 13
            })), 0.16);
            const rock = makeMesh(`ore_boulder_${b}`, rockGeo, isVein ? matOreVein : matOre);
            rock.position.set(bx * S, by * S, bedMidZLocal + bz * S);
            rock.rotation.set((rand() - 0.5) * 0.4, rand() * Math.PI, (rand() - 0.5) * 0.4);
            oreGroup.add(rock);
            rockGeo.dispose();
        }
        dumpBedHost.add(oreGroup);

        // Extra heavy canopy rock-guard bars on top of cab protector
        for (let g = -2; g <= 2; g++) {
            const guardBar = makeMesh(`canopy_rock_guard_${g + 2}`, makeRoundedBox(0.06 * S, 0.08 * S, canopyDepth * 0.88, 0.015 * S, 1, 2.4), matFrame);
            guardBar.position.set(g * 0.46 * S, 0.18 * S + headboardH + 0.10 * S, bedFrontZLocal + canopyDepth * 0.5 - 0.10 * S);
            dumpBedHost.add(guardBar);
        }
    }

    // ---- 5. Giant Off-Highway Mining Wheels, Axles & Differential ----
    const diffHousing = makeMesh('rear_differential_housing', bakeConvexEdgeHighlight(makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.2, scaleY: 0.95, scaleZ: 1.05 })), matFrame);
    diffHousing.position.set(0, L.rWheel, L.rearAxleZ);
    chassisPivot.add(diffHousing);

    const axleConfigs = [
        ['f', L.frontAxleZ, true, L.tireFrontW],
        ['r', L.rearAxleZ, false, L.tireRearW]
    ];
    for (const [axleTag, zPos, canSteer, tWidth] of axleConfigs) {
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.11 * S, matFrame, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: tWidth, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

            // Heavy planetary hubcap on wheel outer center
            const hubGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.22 * S, 0.12 * S], [0.16 * S, 0.16 * S], [0, 0.16 * S]], 10);
            hubGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
            const hubCap = makeMesh(`planetary_hub_${axleTag}${side}`, hubGeo, matRim);
            hubCap.position.set(sgn * (tWidth * 0.42), 0, 0);
            wPivot.add(hubCap);
            hubGeo.dispose();
        }
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.34 * S, L.cabFloorY + 0.34 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('cargo_slot_1', dumpBedHost, [0, 0.42 * S, bedMidZLocal], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(chassisPivot, { name: 'col_dump_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(dumpBedHost, { name: 'col_dump_truck_bed', type: 'box', parentNode: dumpBedHost, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}