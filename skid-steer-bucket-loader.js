// Asset: skid_steer_bucket_loader | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Skid-Steer Loader with Coupled Hydraulic Pistons
// Features: Carved Wheel-Well Tub, ROPS Cab + Interior, Dog-Leg Lift Boom, Quick-Tach Bucket + Optional Digging Teeth

export const meta = {
    id: 'skid_steer_bucket_loader',
    name: 'Skid Steer Bucket Loader',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'hydraulic_boom', 'articulated_bucket'],
    sceneTags: ['vehicle', 'construction', 'skid_steer', 'loader', 'industrial', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cat_amber', options: ['cat_amber', 'bobcat_white', 'industrial_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bucketWidth: { type: 'number', group: 'proportion', default: 1.78, min: 1.56, max: 2.04, step: 0.08 },
        hasBucketTeeth: { type: 'boolean', group: 'structure', default: true },
        boomLift: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Site Loader Amber',
            values: { colorway: 'cat_amber', accentColor: '', bucketWidth: 1.78, hasBucketTeeth: true, boomLift: 0.15, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Smooth Bucket',
            values: { colorway: 'bobcat_white', accentColor: '', bucketWidth: 1.56, hasBucketTeeth: false, boomLift: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Quarry Raised',
            values: { colorway: 'industrial_orange', accentColor: '', bucketWidth: 2.04, hasBucketTeeth: true, boomLift: 0.75, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Beacon',
            values: { colorway: 'cat_amber', accentColor: '#FF9E2C', bucketWidth: 1.78, hasBucketTeeth: true, boomLift: 0.30, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Snow Grading High-Lift',
            values: { colorway: 'bobcat_white', accentColor: '#00E5FF', bucketWidth: 1.94, hasBucketTeeth: false, boomLift: 0.60, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mini_excavator_crawler', 'heavy_dump_truck', 'road_roller_compactor', 'concrete_mixer_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeWheelWellChassis, buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cat_amber', 'bobcat_white', 'industrial_orange'], 'cat_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bucketWidth = clamp(options.bucketWidth, 1.56, 2.04, 1.78);
    const hasBucketTeeth = options.hasBucketTeeth !== undefined ? Boolean(options.hasBucketTeeth) : true;
    const boomLift = clamp(options.boomLift, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bucketWidth, hasBucketTeeth, boomLift, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cat_amber: { body: '#E8A824', boom: '#282E36', rim: '#E2A020', caliper: '#D94336', beacon: '#FF9E2C', stripe: '#1E2228' },
        bobcat_white: { body: '#ECEFF4', boom: '#252A32', rim: '#D95338', caliper: '#E63946', beacon: '#FF9E2C', stripe: '#D95338' },
        industrial_orange: { body: '#D95B26', boom: '#242930', rim: '#3A414A', caliper: '#FFBE0B', beacon: '#FF9E2C', stripe: '#20242A' }
    };
    const pal = PALETTES[colorway] || PALETTES.cat_amber;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        chassisLen: 2.32 * S,
        chassisW: 1.24 * S,
        groundClearance: 0.22 * S,
        beltlineY: 0.92 * S,
        rWheel: 0.42 * S,
        tireW: 0.32 * S,
        frontAxleZ: 0.56 * S,
        rearAxleZ: -0.56 * S,
        trackHalfW: 0.78 * S,
        cabHalfW: 0.54 * S,
        cabFrontZ: 0.64 * S,
        cabRearZ: -0.44 * S,
        cabRoofY: 2.02 * S,
        boomArmX: 0.68 * S,
        boomPivotY: 1.46 * S,
        boomPivotZ: -0.78 * S,
        bucketPivotY: 0.44 * S,
        bucketPivotZ: 1.32 * S,
        bucketW: bucketWidth * S,
        bucketDepth: 0.76 * S,
        bucketH: 0.56 * S,
        boomRotX: -boomLift * 0.68,
        bucketRotX: boomLift * 0.48,
        hasBucketTeeth
    });

    const matBody = makeMat('mat_loader_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.55,
        weathering: roleProfile.weatheringPreset
    });
    const matBoom = makeMat('mat_loader_boom', 'secondary_trim', {
        color: pal.boom, roughness: 0.46, metalness: 0.34, hdrMetalness: 0.66,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_loader_steel', 'metal_hardware', {
        color: '#8E99A6', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_loader_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.14, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_loader_tire', 'secondary_trim', {
        color: '#20242B', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_loader_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.32, metalness: 0.44, hdrMetalness: 0.76, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_loader_rotor', 'metal_hardware', {
        color: '#6B737E', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_loader_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matSeat = makeMat('mat_loader_seat', 'cloth_accent', {
        color: '#303640', roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matGlass = makeMat('mat_loader_glass', 'glass_clear', {
        color: '#9AD4F2', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.42,
        side: THREE.FrontSide, depthWrite: false
    });
    const matWorkLight = makeMat('mat_loader_worklight', 'emissive_core', {
        color: '#EAF7FF', roughness: 0.12, metalness: 0.06,
        emissive: '#EAF7FF', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#EAF7FF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#EAF7FF', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_loader_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_loader_taillight', 'emissive_core', {
        color: '#FF2E3B', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E3B', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2E3B', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2E3B', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matRearHazardDecal = makeCanvasDecal('mat_rear_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B429';
        const stripeW = 42;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.65, 0);
            ctx.lineTo(x + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#191D23';
        ctx.fillRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
        ctx.strokeStyle = '#F2B429';
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
        ctx.fillStyle = '#EEF4FA';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SK-750', w * 0.5, h * 0.44, w * 0.46);
        ctx.fillStyle = '#F2B429';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('CAUTION · KEEP CLEAR', w * 0.5, h * 0.70, w * 0.46);
    }, { width: 512, height: 192, roughness: 0.48, metalness: 0.08, transparent: false });

    const matBoomLiveryDecal = makeCanvasDecal('mat_boom_livery_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.body;
        ctx.fillRect(10, h * 0.20, w - 20, h * 0.60);
        ctx.fillStyle = '#1B2027';
        ctx.fillRect(10, h * 0.68, w - 20, h * 0.12);
        ctx.fillStyle = '#1B2027';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SK-750 HD', w * 0.5, h * 0.44, w * 0.86);
    }, { width: 512, height: 128, roughness: 0.44, metalness: 0.10 });

    const matDashDecal = makeCanvasDecal('mat_dash_gauge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141920';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B4654';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        const cxList = [w * 0.24, w * 0.5, w * 0.76];
        const labels = ['RPM', 'HYD PSI', 'TEMP'];
        const colors = ['#00E5FF', '#FF9E2C', '#56D364'];
        for (let i = 0; i < 3; i++) {
            const cx = cxList[i];
            const cy = h * 0.48;
            ctx.beginPath();
            ctx.arc(cx, cy, h * 0.28, Math.PI * 0.75, Math.PI * 2.25);
            ctx.strokeStyle = '#2B3440';
            ctx.lineWidth = 14;
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx, cy, h * 0.28, Math.PI * 0.75, Math.PI * 1.75);
            ctx.strokeStyle = colors[i];
            ctx.lineWidth = 10;
            ctx.stroke();
            ctx.fillStyle = '#DCE6F2';
            ctx.font = 'bold 24px monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(labels[i], cx, h * 0.84, w * 0.22);
        }
    }, {
        width: 512, height: 192, roughness: 0.24, metalness: 0.06, transparent: false,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.12,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cat_amber;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_loader_body) matByName.mat_loader_body.color.set(p.body);
        if (matByName.mat_loader_boom) matByName.mat_loader_boom.color.set(p.boom);
        if (matByName.mat_loader_rim) matByName.mat_loader_rim.color.set(p.rim);
        if (matByName.mat_loader_caliper) matByName.mat_loader_caliper.color.set(p.caliper);
        if (matByName.mat_loader_beacon) {
            matByName.mat_loader_beacon.color.set(bx);
            setDayEmissive(matByName.mat_loader_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_loader_beacon, bx, 1.65);
        }
    });

    // ---- 1. Single-Root Chassis Pivot & Wheel-Well Lower Tub ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const tubGeo = makeWheelWellChassis({
        length: L.chassisLen, width: L.chassisW,
        groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.04 * S, trunkSlopeDrop: 0.02 * S,
        hoodLength: 0.42 * S, trunkLength: 0.48 * S,
        bevel: 0.032 * S,
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const lowerTub = markNamedPart(makeMesh('loader_lower_chassis', tubGeo, matBoom));
    chassisPivot.add(lowerTub);
    tubGeo.dispose();

    // Heavy front entry step plate & tow hooks
    const frontStep = makeMesh('front_entry_step', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.07 * S, 0.24 * S, 0.015 * S, 2, 2.5)), matBoom);
    frontStep.position.set(0, L.groundClearance + 0.16 * S, L.chassisLen * 0.5 - 0.04 * S);
    chassisPivot.add(frontStep);

    // ---- 2. Sloped Rear Engine Hood, Counterweight, Radiator Grille & Asymmetric Exhaust ----
    const engineHoodPts = [
        [-1.18 * S, L.beltlineY - 0.04 * S],
        [-0.42 * S, L.beltlineY - 0.04 * S],
        [-0.42 * S, 1.56 * S],
        [-0.78 * S, 1.56 * S],
        [-1.16 * S, 1.24 * S]
    ];
    const engineHoodGeo = makeBeveledExtrude(engineHoodPts, L.chassisW * 0.96, 0.032 * S, { axis: 'x', cornerRadius: 0.05 * S, bevelSegments: 2 });
    const engineHood = markNamedPart(makeMesh('rear_engine_hood', bakeConvexEdgeHighlight(engineHoodGeo), matBody));
    chassisPivot.add(engineHood);

    const counterweight = markNamedPart(makeMesh('rear_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 1.12, 0.44 * S, 0.28 * S, 0.04 * S, 2, 2.4)), matBoom));
    counterweight.position.set(0, L.groundClearance + 0.34 * S, -L.chassisLen * 0.5 - 0.04 * S);
    chassisPivot.add(counterweight);

    const rearGrille = makeMesh('rear_radiator_grille', makeRecessedPanel(0.84 * S, 0.34 * S, 0.09 * S, 0.03 * S, 0.05 * S, 0.01 * S, { upAxis: '-z' }), matBoom);
    rearGrille.position.set(0, 1.14 * S, -1.14 * S);
    chassisPivot.add(rearGrille);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`radiator_louver_${i + 1}`, makeRoundedBox(0.74 * S, 0.024 * S, 0.04 * S, 0.005 * S, 1, 2.4), matSteel);
        louver.position.set(0, (1.03 + i * 0.072) * S, -1.16 * S);
        louver.rotation.x = 0.28;
        chassisPivot.add(louver);
    }

    // Rear hazard livery decal on counterweight back
    mountSurfaceDecal('decal_rear_hazard', counterweight, matRearHazardDecal, [0.96 * S, 0.32 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    // Asymmetric right-side exhaust muffler & curved tip (Hero Asymmetry #1)
    const mufflerGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0.01 * S], [0.072 * S, 0.28 * S],
        [0.036 * S, 0.32 * S], [0.036 * S, 0.48 * S], [0, 0.48 * S]
    ], 12);
    const muffler = makeMesh('exhaust_muffler_stack', mufflerGeo, matSteel);
    muffler.position.set(-0.44 * S, 1.38 * S, -0.92 * S);
    chassisPivot.add(muffler);
    mufflerGeo.dispose();

    const exhaustTipPts = [
        [-0.44 * S, 1.82 * S, -0.92 * S],
        [-0.44 * S, 1.94 * S, -0.96 * S],
        [-0.46 * S, 1.98 * S, -1.06 * S]
    ];
    const exhaustTip = makeMesh('exhaust_curved_tip', makeTaperedTube(exhaustTipPts, [0.034 * S, 0.032 * S, 0.030 * S], 10, 10), matChrome);
    chassisPivot.add(exhaustTip);

    // Left-rear safety grab bar & tie-down rings
    makeStrutBetween('rear_grab_rail_l', [0.54 * S, 1.06 * S, -1.14 * S], [0.54 * S, 1.38 * S, -1.04 * S], 0.018 * S, matSteel, { parent: chassisPivot, embed: 0.02 * S });

    // Rear twin boom tower brackets (host for boom_pivot)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tower = makeMesh(`boom_rear_tower_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.66 * S, 0.36 * S, 0.022 * S, 2, 2.4)), matBody);
        tower.position.set(sgn * (L.chassisW * 0.5 + 0.04 * S), 1.24 * S, L.boomPivotZ);
        chassisPivot.add(tower);

        const tailBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.18 * S, 0.11 * S, 0.06 * S, 0.016 * S, 0.028 * S, 0.006 * S, { upAxis: '-z' }), matBoom);
        tailBezel.position.set(sgn * 0.44 * S, 0.86 * S, -1.18 * S);
        const tailLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.13 * S, 0.064 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tailLens.position.set(sgn * 0.44 * S, 0.86 * S, -1.205 * S);
        chassisPivot.add(tailBezel, tailLens);
    }

    // ---- 3. ROPS / FOPS Operator Cab Cage, Roof Lights, Asymmetric Strobe & Openable Front Door ----
    const cabBaseDeck = makeMesh('cab_floor_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 2.02, 0.10 * S, 1.12 * S, 0.018 * S, 2, 2.5)), matBoom);
    cabBaseDeck.position.set(0, L.beltlineY + 0.03 * S, 0.10 * S);
    chassisPivot.add(cabBaseDeck);

    // 4 heavy ROPS corner pillars
    const pillarCoords = [
        ['fl', L.cabHalfW - 0.04 * S, L.cabFrontZ - 0.06 * S, L.cabHalfW - 0.08 * S, L.cabFrontZ - 0.22 * S],
        ['fr', -(L.cabHalfW - 0.04 * S), L.cabFrontZ - 0.06 * S, -(L.cabHalfW - 0.08 * S), L.cabFrontZ - 0.22 * S],
        ['rl', L.cabHalfW - 0.04 * S, L.cabRearZ + 0.04 * S, L.cabHalfW - 0.08 * S, L.cabRearZ + 0.06 * S],
        ['rr', -(L.cabHalfW - 0.04 * S), L.cabRearZ + 0.04 * S, -(L.cabHalfW - 0.08 * S), L.cabRearZ + 0.06 * S]
    ];
    for (const [tag, x0, z0, x1, z1] of pillarCoords) {
        makeStrutBetween(`rops_pillar_${tag}`, [x0, L.beltlineY, z0], [x1, L.cabRoofY, z1], 0.038 * S, matBoom, { parent: chassisPivot, embed: 0.03 * S });
    }

    // Side protective ROPS safety screens (left & right frames + bars)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.cabHalfW - 0.06 * S);
        makeStrutBetween(`rops_side_rail_top_${tag}`, [sx, L.cabRoofY - 0.04 * S, L.cabRearZ + 0.06 * S], [sx, L.cabRoofY - 0.04 * S, L.cabFrontZ - 0.22 * S], 0.028 * S, matBoom, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`rops_side_rail_mid_${tag}`, [sx, 1.44 * S, L.cabRearZ + 0.05 * S], [sx, 1.44 * S, L.cabFrontZ - 0.14 * S], 0.022 * S, matBoom, { parent: chassisPivot, embed: 0.02 * S });
        for (let b = 0; b < 3; b++) {
            const bz = (-0.28 + b * 0.24) * S;
            makeStrutBetween(`rops_mesh_bar_${tag}_${b + 1}`, [sx, 1.44 * S, bz], [sx, L.cabRoofY - 0.04 * S, bz], 0.011 * S, matSteel, { parent: chassisPivot, embed: 0.015 * S });
        }
    }

    // Rear cab glazed window
    const rearCabGlass = makeMesh('cab_rear_window', makeRoundedBox((L.cabHalfW - 0.10 * S) * 1.9, 0.56 * S, 0.022 * S, 0.008 * S, 1, 2.4), matGlass, false);
    rearCabGlass.position.set(0, 1.66 * S, L.cabRearZ + 0.06 * S);
    chassisPivot.add(rearCabGlass);

    // Sculpted ROPS Roof Canopy + Top Skylight Grid
    const cabRoof = markNamedPart(makeMesh('rops_roof_canopy', bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 1.96, 0.11 * S, 1.06 * S, 0.032 * S, 2, 2.4)), matBody));
    cabRoof.position.set(0, L.cabRoofY + 0.03 * S, 0.04 * S);
    chassisPivot.add(cabRoof);

    const roofSkylight = makeMesh('rops_roof_skylight', makeRecessedPanel(0.68 * S, 0.04 * S, 0.52 * S, 0.05 * S, 0.025 * S, 0.008 * S, { upAxis: '+y' }), matBoom);
    roofSkylight.position.set(0, L.cabRoofY + 0.088 * S, 0.06 * S);
    chassisPivot.add(roofSkylight);

    // Front roof twin LED work lamps
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pod = makeMesh(`worklight_housing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.10 * S, 0.11 * S, 0.016 * S, 2, 2.5)), matBoom);
        pod.position.set(sgn * 0.34 * S, L.cabRoofY + 0.01 * S, 0.56 * S);
        const lens = makeMesh(`worklight_lens_${tag}`, makeRoundedBox(0.12 * S, 0.065 * S, 0.022 * S, 0.006 * S, 1, 2.6), matWorkLight, false);
        lens.position.set(sgn * 0.34 * S, L.cabRoofY + 0.01 * S, 0.612 * S);
        chassisPivot.add(pod, lens);
    }

    // Asymmetric Amber Warning Strobe Beacon on top-left + Radio Whip Antenna on top-right (Hero Asymmetry #2)
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.068 * S, 0.04 * S], [0.056 * S, 0.045 * S], [0, 0.045 * S]], 12);
    const beaconBase = makeMesh('roof_beacon_base', beaconBaseGeo, matBoom);
    beaconBase.position.set(0.32 * S, L.cabRoofY + 0.075 * S, -0.28 * S);
    const beaconDomeGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.050 * S, 0.095 * S], [0.032 * S, 0.125 * S], [0, 0.132 * S]], 12);
    const beaconDome = markNamedPart(makeMesh('roof_beacon_dome', beaconDomeGeo, matBeacon, false));
    beaconDome.position.set(0.32 * S, L.cabRoofY + 0.115 * S, -0.28 * S);
    chassisPivot.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();
    beaconDomeGeo.dispose();

    makeStrutBetween('roof_radio_antenna', [-0.36 * S, L.cabRoofY + 0.07 * S, -0.32 * S], [-0.40 * S, L.cabRoofY + 0.56 * S, -0.38 * S], [0.010 * S, 0.004 * S], matBoom, { parent: chassisPivot, embed: 0.02 * S });

    // Openable Front Cab Entry Door (hinged on left +X front ROPS pillar, recessed open aperture)
    const cabDoorPivot = markNamedPart(mountPivotAtLocal('cab_door_pivot', chassisPivot, [L.cabHalfW - 0.06 * S, 1.46 * S, L.cabFrontZ - 0.14 * S], {
        role: 'cab_door', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-85, 0] }
    }));
    const cabDoorOffset = makeOffsetGroup(cabDoorPivot, 'cab_door_offset', { rot: [0, 0, 0] });
    const doorW = (L.cabHalfW - 0.06 * S) * 1.92;
    const doorFrame = makeMesh('cab_door_frame', makeRecessedPanel(doorW, 0.96 * S, 0.045 * S, 0.055 * S, 0.032 * S, 0.008 * S, { upAxis: '+z' }), matBoom);
    doorFrame.position.set(-doorW * 0.5, 0, 0);
    doorFrame.rotation.x = -0.14;
    const doorGlass = makeMesh('cab_door_glass', makeRoundedBox(doorW - 0.11 * S, 0.85 * S, 0.018 * S, 0.006 * S, 1, 2.5), matGlass, false);
    doorGlass.position.set(-doorW * 0.5, 0, 0.004 * S);
    doorGlass.rotation.x = -0.14;
    const doorHandle = makeMesh('cab_door_handle', makeRoundedBox(0.032 * S, 0.16 * S, 0.045 * S, 0.008 * S, 1, 2.5), matSteel);
    doorHandle.position.set(-doorW + 0.05 * S, -0.06 * S, 0.038 * S);
    cabDoorOffset.add(doorFrame, doorGlass, doorHandle);

    // ---- 4. Detailed Operator Cab Interior (Bucket Seat, Lap Bar, Twin Joysticks, Telemetry Dash) ----
    const seatPedestal = makeMesh('seat_suspension_base', makeRoundedBox(0.38 * S, 0.20 * S, 0.36 * S, 0.02 * S, 2, 2.4), matBoom);
    seatPedestal.position.set(0, L.beltlineY + 0.14 * S, -0.06 * S);
    const seatCushion = makeMesh('operator_seat_cushion', makeRoundedBox(0.46 * S, 0.11 * S, 0.44 * S, 0.032 * S, 2, 2.3), matSeat);
    seatCushion.position.set(0, L.beltlineY + 0.27 * S, -0.04 * S);
    const seatBack = makeMesh('operator_seat_backrest', makeRoundedBox(0.44 * S, 0.50 * S, 0.11 * S, 0.032 * S, 2, 2.3), matSeat);
    seatBack.position.set(0, L.beltlineY + 0.54 * S, -0.24 * S);
    seatBack.rotation.x = -0.14;
    const seatHeadrest = makeMesh('operator_seat_headrest', makeRoundedBox(0.26 * S, 0.16 * S, 0.09 * S, 0.028 * S, 2, 2.3), matSeat);
    seatHeadrest.position.set(0, L.beltlineY + 0.84 * S, -0.28 * S);
    chassisPivot.add(seatPedestal, seatCushion, seatBack, seatHeadrest);

    // Twin hydraulic joystick levers
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const boot = makeMesh(`joystick_boot_${tag}`, makeRoundedBox(0.11 * S, 0.12 * S, 0.14 * S, 0.02 * S, 1, 2.4), matBoom);
        boot.position.set(sgn * 0.28 * S, L.beltlineY + 0.26 * S, 0.18 * S);
        makeStrutBetween(`joystick_lever_${tag}`, [sgn * 0.28 * S, L.beltlineY + 0.30 * S, 0.18 * S], [sgn * 0.24 * S, L.beltlineY + 0.56 * S, 0.22 * S], 0.016 * S, matSteel, { parent: chassisPivot, embed: 0.015 * S });
        const grip = makeMesh(`joystick_grip_${tag}`, makeRoundedBox(0.048 * S, 0.11 * S, 0.056 * S, 0.016 * S, 2, 2.3), matSeat);
        grip.position.set(sgn * 0.24 * S, L.beltlineY + 0.60 * S, 0.23 * S);
        chassisPivot.add(boot, grip);
    }

    // Upper-front angled telemetry gauge console
    const dashHousing = makeMesh('cab_telemetry_dash', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.16 * S, 0.14 * S, 0.02 * S, 2, 2.5)), matBoom);
    dashHousing.position.set(0, L.cabRoofY - 0.10 * S, 0.36 * S);
    dashHousing.rotation.x = 0.42;
    chassisPivot.add(dashHousing);
    mountSurfaceDecal('decal_dash_telemetry', dashHousing, matDashDecal, [0.46 * S, 0.12 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: dashHousing
    });

    // ---- 5. Four Heavy-Duty Lugged Skid-Steer Wheels & Axle Shafts ----
    for (const [axleTag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.058 * S, matBoom, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }

    // ---- 6. Articulated Twin Lift Boom Arms + Coupled Hydraulic Lift Pistons ----
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [0, L.boomPivotY, L.boomPivotZ], {
        role: 'loader_boom', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-52, 8] }, defaultOpenRatio: boomLift
    }));
    const boomHost = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [L.boomRotX, 0, 0] });

    // Local coordinates relative to boomPivot ([0, 1.46*S, -0.78*S])
    const bKneeZ = 0.84 * S - L.boomPivotZ;
    const bKneeY = 1.24 * S - L.boomPivotY;
    const bTipZ = L.bucketPivotZ - L.boomPivotZ;
    const bTipY = L.bucketPivotY - L.boomPivotY;

    const armProfile = [
        [-0.08 * S, 0.11 * S],
        [bKneeZ + 0.08 * S, bKneeY + 0.11 * S],
        [bTipZ + 0.09 * S, bTipY + 0.08 * S],
        [bTipZ + 0.04 * S, bTipY - 0.08 * S],
        [bKneeZ - 0.06 * S, bKneeY - 0.09 * S],
        [-0.08 * S, -0.10 * S]
    ];
    const boomArmGeo = makeBeveledExtrude(armProfile, 0.11 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.032 * S, bevelSegments: 2 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`boom_arm_${tag}`, bakeConvexEdgeHighlight(boomArmGeo), matBoom));
        arm.position.set(sgn * L.boomArmX, 0, 0);
        boomHost.add(arm);

        // Boom livery stripe decal on outer flank
        const liveryPlate = makeMesh(`boom_decal_plate_${tag}`, makeRoundedBox(0.024 * S, 0.15 * S, 0.86 * S, 0.006 * S, 1, 2.5), matBoom);
        liveryPlate.position.set(sgn * (L.boomArmX + 0.052 * S), bKneeY * 0.45, bKneeZ * 0.46);
        liveryPlate.rotation.x = 0.13;
        boomHost.add(liveryPlate);
        mountSurfaceDecal(`decal_boom_side_${tag}`, liveryPlate, matBoomLiveryDecal, [0.76 * S, 0.12 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: liveryPlate
        });

        // Rear pivot boss pin
        const pinGeo = makeLatheProfile([[0, -0.09 * S], [0.048 * S, -0.09 * S], [0.048 * S, 0.09 * S], [0, 0.09 * S]], 10);
        pinGeo.rotateZ(Math.PI * 0.5);
        const pin = makeMesh(`boom_pivot_pin_${tag}`, pinGeo, matSteel);
        pin.position.set(sgn * L.boomArmX, 0, 0);
        boomHost.add(pin);
        pinGeo.dispose();

        // Coupled hydraulic lift piston (chassis lower rear lug -> boom mid-arm lug)
        buildTelescopingPiston(
            `lift_piston_${tag}`,
            chassisPivot, [sgn * L.boomArmX, 0.72 * S, -0.44 * S],
            boomHost, [sgn * L.boomArmX, bKneeY - 0.04 * S, bKneeZ * 0.68],
            [0.052 * S, 0.032 * S],
            { cylinder: matBody, rod: matChrome },
            { embed: 0.025 * S, maxStrokeRatio: 1.95 }
        );
    }
    boomArmGeo.dispose();

    // Front cross torque tube connecting left & right boom arms
    makeStrutBetween('boom_front_torque_tube', [-L.boomArmX, bTipY + 0.16 * S, bTipZ - 0.10 * S], [L.boomArmX, bTipY + 0.16 * S, bTipZ - 0.10 * S], 0.068 * S, matBoom, { parent: boomHost, embed: 0.04 * S });

    // Flexible hydraulic hose loop along right boom inner face
    const hosePts = [
        [-L.boomArmX + 0.07 * S, 0.04 * S, 0.12 * S],
        [-L.boomArmX + 0.07 * S, bKneeY + 0.06 * S, bKneeZ * 0.55],
        [-L.boomArmX + 0.07 * S, bKneeY + 0.02 * S, bKneeZ - 0.04 * S],
        [-L.boomArmX + 0.07 * S, bTipY + 0.22 * S, bTipZ - 0.12 * S]
    ];
    boomHost.add(makeMesh('hydraulic_hose_bundle', makeTaperedTube(hosePts, 0.018 * S, 12, 8), matTire));

    // ---- 7. Articulated Quick-Tach Front Bucket + Coupled Tilt Pistons + Optional Digging Teeth ----
    const bucketPivot = markNamedPart(mountPivotAtLocal('bucket_pivot', boomHost, [0, bTipY, bTipZ], {
        role: 'bucket_tilt', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 55] }, defaultOpenRatio: boomLift
    }));
    const bucketHost = makeOffsetGroup(bucketPivot, 'bucket_offset', { rot: [L.bucketRotX, 0, 0] });

    // Quick-tach steel coupler backing frame
    const couplerFrame = makeMesh('bucket_quick_tach', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.34 * S, 0.10 * S, 0.016 * S, 2, 2.5)), matSteel);
    couplerFrame.position.set(0, 0.14 * S, 0.04 * S);
    bucketHost.add(couplerFrame);

    // Sculpted bucket shell: thick backplate, floor, upper spill-beam, bolt-on cutting edge, and beveled side cheeks
    const bFloor = markNamedPart(makeMesh('bucket_floor_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.bucketW, 0.055 * S, L.bucketDepth, 0.012 * S, 2, 2.6)), matBoom));
    bFloor.position.set(0, -0.14 * S, L.bucketDepth * 0.5 + 0.04 * S);

    const bBack = makeMesh('bucket_back_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.bucketW, L.bucketH, 0.055 * S, 0.012 * S, 2, 2.6)), matBoom);
    bBack.position.set(0, L.bucketH * 0.5 - 0.15 * S, 0.09 * S);
    bBack.rotation.x = -0.18;

    const bTopBeam = makeMesh('bucket_top_spill_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.bucketW, 0.09 * S, 0.16 * S, 0.018 * S, 2, 2.5)), matBody);
    bTopBeam.position.set(0, L.bucketH - 0.14 * S, 0.18 * S);

    const cuttingEdge = makeMesh('bucket_cutting_edge', bakeConvexEdgeHighlight(makeRoundedBox(L.bucketW + 0.02 * S, 0.042 * S, 0.14 * S, 0.008 * S, 2, 2.8)), matSteel);
    cuttingEdge.position.set(0, -0.145 * S, L.bucketDepth + 0.07 * S);
    bucketHost.add(bFloor, bBack, bTopBeam, cuttingEdge);

    // Bucket beveled side cheek plates
    const cheekPts = [
        [0.05 * S, -0.16 * S],
        [L.bucketDepth + 0.08 * S, -0.16 * S],
        [L.bucketDepth + 0.02 * S, -0.02 * S],
        [0.24 * S, L.bucketH - 0.12 * S],
        [0.04 * S, L.bucketH - 0.12 * S]
    ];
    const cheekGeo = makeBeveledExtrude(cheekPts, 0.055 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.02 * S, bevelSegments: 2 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`bucket_cheek_${tag}`, bakeConvexEdgeHighlight(cheekGeo), matBoom);
        cheek.position.set(sgn * (L.bucketW * 0.5 - 0.025 * S), 0, 0);
        bucketHost.add(cheek);

        // Coupled hydraulic bucket tilt pistons (boom front knee bracket -> bucket upper coupler ear)
        buildTelescopingPiston(
            `tilt_piston_${tag}`,
            boomHost, [sgn * 0.44 * S, bKneeY - 0.02 * S, bKneeZ - 0.04 * S],
            bucketHost, [sgn * 0.44 * S, 0.30 * S, 0.06 * S],
            [0.038 * S, 0.022 * S],
            { cylinder: matBody, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 1.85 }
        );
    }
    cheekGeo.dispose();

    // Structural knob: optional forged digging teeth, side wear cutters & top spill-guard grate
    if (L.hasBucketTeeth) {
        const toothCount = 6;
        const toothPts = [[0, -0.022 * S], [0.18 * S, -0.018 * S], [0.22 * S, 0.004 * S], [0.02 * S, 0.036 * S], [-0.03 * S, 0.028 * S]];
        const toothGeo = makeBeveledExtrude(toothPts, 0.056 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 });
        const span = L.bucketW - 0.22 * S;
        for (let i = 0; i < toothCount; i++) {
            const tx = -span * 0.5 + (span * i) / (toothCount - 1);
            const tooth = makeMesh(`bucket_tooth_${i + 1}`, bakeConvexEdgeHighlight(toothGeo), matSteel);
            tooth.position.set(tx, -0.145 * S, L.bucketDepth + 0.10 * S);
            bucketHost.add(tooth);
        }
        toothGeo.dispose();

        // Bolt-on side cutters
        for (const sgn of [-1, 1]) {
            const cutter = makeMesh(`bucket_side_cutter_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.26 * S, 0.09 * S, 0.008 * S, 1, 2.6), matSteel);
            cutter.position.set(sgn * (L.bucketW * 0.5 + 0.012 * S), 0.04 * S, L.bucketDepth * 0.72);
            cutter.rotation.x = 0.62;
            bucketHost.add(cutter);
        }

        // Top rock spill-guard bar
        const spillGuard = makeMesh('bucket_spill_guard', makeRecessedPanel(L.bucketW * 0.88, 0.16 * S, 0.04 * S, 0.028 * S, 0.024 * S, 0.006 * S, { upAxis: '+z' }), matBoom);
        spillGuard.position.set(0, L.bucketH - 0.02 * S, 0.16 * S);
        bucketHost.add(spillGuard);
    }

    // ---- 8. Standard Sockets & Low-Poly Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.beltlineY + 0.34 * S, -0.04 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', bucketHost, [0, -0.12 * S, L.bucketDepth + 0.14 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_loader_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(boomHost, { name: 'col_loader_boom', type: 'box', parentNode: boomHost, layer: 'vehicle' });
    addAutoCollider(bucketHost, { name: 'col_loader_bucket', type: 'box', parentNode: bucketHost, layer: 'vehicle' });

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