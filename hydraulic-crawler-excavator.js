// Asset: hydraulic_crawler_excavator | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Tracked Hydraulic Excavator

export const meta = {
    id: 'hydraulic_crawler_excavator',
    name: 'Hydraulic Crawler Excavator',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'articulated_boom', 'rotary_turret', 'tracked_undercarriage'],
    sceneTags: ['excavator', 'construction', 'machinery', 'tracked', 'hydraulic', 'heavy_equipment'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cat_amber', options: ['cat_amber', 'cobalt_civil', 'rescue_vermilion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomExtension: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasDozerBlade: { type: 'boolean', group: 'structure', default: true },
        hasRoofGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amber Heavy Excavator', values: { colorway: 'cat_amber', accentColor: '', boomExtension: 1.0, hasDozerBlade: true, hasRoofGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Urban Digger', values: { colorway: 'cobalt_civil', accentColor: '', boomExtension: 0.85, hasDozerBlade: false, hasRoofGuard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Quarry Reach', values: { colorway: 'cat_amber', accentColor: '', boomExtension: 1.15, hasDozerBlade: true, hasRoofGuard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Operations', values: { colorway: 'rescue_vermilion', accentColor: '#FF9E2C', boomExtension: 1.05, hasDozerBlade: true, hasRoofGuard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Long-Reach Civil Spec', values: { colorway: 'cobalt_civil', accentColor: '#00E5FF', boomExtension: 1.10, hasDozerBlade: false, hasRoofGuard: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['articulated_dump_truck', 'tower_crane_base', 'site_concrete_mixer', 'modular_steel_scaffolding'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, buildTrackAssembly, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cat_amber', 'cobalt_civil', 'rescue_vermilion'], 'cat_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomExtension = clamp(options.boomExtension, 0.85, 1.15, 1.0);
    const hasDozerBlade = options.hasDozerBlade !== undefined ? Boolean(options.hasDozerBlade) : true;
    const hasRoofGuard = options.hasRoofGuard !== undefined ? Boolean(options.hasRoofGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boomExtension, hasDozerBlade, hasRoofGuard, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cat_amber: { body: '#E5A124', counter: '#323842', trim: '#252A32', bucket: '#4A525D', beacon: '#FF9E2C', work: '#FFF4D6' },
        cobalt_civil: { body: '#2E6BC6', counter: '#353C47', trim: '#232830', bucket: '#515A66', beacon: '#FF9E2C', work: '#E8F7FF' },
        rescue_vermilion: { body: '#D4422C', counter: '#2E343E', trim: '#20242C', bucket: '#48505B', beacon: '#FF9E2C', work: '#FFF3D1' }
    };
    const pal = PALETTES[colorway] || PALETTES.cat_amber;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const workHex = resolveHex(accentColor, pal.work);

    const B = boomExtension;
    const L = strictLayout({
        S, B,
        trackHalfW: 0.94 * S,
        trackCenterY: 0.38 * S,
        rSprocket: 0.32 * S,
        beltW: 0.44 * S,
        beltThick: 0.06 * S,
        zTrackFront: 1.26 * S,
        zTrackRear: -1.26 * S,
        slewY: 0.78 * S,
        slewZ: 0.0,
        deckW: 2.04 * S,
        deckH: 0.16 * S,
        deckD: 2.48 * S,
        deckZ: -0.22 * S,
        cabX: 0.62 * S,
        cabZ: 0.30 * S,
        cabW: 0.76 * S,
        cabD: 1.22 * S,
        cabFloorY: 0.22 * S,
        cabBeltY: 0.74 * S,
        cabRoofY: 1.66 * S,
        boomX: -0.10 * S,
        boomPivotY: 0.66 * S,
        boomPivotZ: 0.66 * S,
        boomElbowY: 1.48 * S * B,
        boomElbowZ: 0.90 * S * B,
        boomTipY: 1.88 * S * B,
        boomTipZ: 2.34 * S * B,
        stickTipY: -1.58 * S * B,
        stickTipZ: 0.40 * S * B
    });

    const matBody = makeMat('mat_exc_body', 'primary_surface', {
        color: pal.body, roughness: Math.max(0.30, roleProfile.roughnessLadder.armorOrPaint || 0.34),
        metalness: 0.16, hdrClearcoat: 0.42, microKind: 'panel_lines'
    });
    const matCounter = makeMat('mat_exc_counter', 'secondary_trim', {
        color: pal.counter, roughness: 0.54, metalness: 0.34, hdrMetalness: 0.68, microKind: 'metal'
    });
    const matTrim = makeMat('mat_exc_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.46, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matTrackIron = makeMat('mat_exc_track_iron', 'metal_hardware', {
        color: '#3A424C', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_exc_rubber', 'secondary_trim', {
        color: '#1D2127', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matChrome = makeMat('mat_exc_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.14, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBucket = makeMat('mat_exc_bucket', 'metal_hardware', {
        color: pal.bucket, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matInterior = makeMat('mat_exc_interior', 'cloth_accent', {
        color: '#262B33', roughness: 0.82, metalness: 0.04, microKind: 'leather'
    });
    const matGlass = makeMat('mat_exc_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15,
        transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matWorkLight = makeMat('mat_exc_worklight', 'emissive_core', {
        color: workHex, roughness: 0.12, metalness: 0.06,
        emissive: workHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: workHex, dayEmissiveIntensity: 0.24, nightEmissive: workHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_exc_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.75 : 0.32,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.32, nightEmissive: beaconHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_exc_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matHazardDecal = makeCanvasDecal('mat_exc_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A124';
        for (let i = -h; i < w + h; i += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, h);
            ctx2d.lineTo(i + 24, h);
            ctx2d.lineTo(i + 24 + h * 0.45, h * 0.62);
            ctx2d.lineTo(i + h * 0.45, h * 0.62);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('EX-320 HEAVY', w * 0.5, h * 0.32, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.10 });

    const matSideDecal = makeCanvasDecal('mat_exc_side_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(10, 14, w - 20, h - 28);
        ctx2d.fillStyle = '#E5A124';
        ctx2d.fillRect(10, h - 28, w - 20, 14);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HYD-320', w * 0.5, h * 0.44, w * 0.82);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.12 });

    const matConsoleDecal = makeCanvasDecal('mat_exc_console_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#00E5FF';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(28, 42, 130, 26);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(28, 86, 172, 26);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.fillRect(28, 130, 108, 26);
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('PSI 3450', 28, 214, w - 56);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cat_amber;
        const bHex = rHex(applied.accentColor, p.beacon);
        const wHex = rHex(applied.accentColor, p.work);
        if (matByName.mat_exc_body) matByName.mat_exc_body.color.set(p.body);
        if (matByName.mat_exc_counter) matByName.mat_exc_counter.color.set(p.counter);
        if (matByName.mat_exc_trim) matByName.mat_exc_trim.color.set(p.trim);
        if (matByName.mat_exc_bucket) matByName.mat_exc_bucket.color.set(p.bucket);
        if (matByName.mat_exc_beacon) {
            matByName.mat_exc_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_exc_beacon, bHex, 0.32);
            setNightEmissive(matByName.mat_exc_beacon, bHex, 1.75);
        }
        if (matByName.mat_exc_worklight) {
            matByName.mat_exc_worklight.color.set(wHex);
            setDayEmissive(matByName.mat_exc_worklight, wHex, 0.24);
            setNightEmissive(matByName.mat_exc_worklight, wHex, 1.65);
        }
    });

    // ---- 1. Undercarriage & Twin Track Assemblies ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const carbodyCenter = markNamedPart(makeMesh(
        'undercarriage_carbody',
        bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.28 * S, 1.24 * S, 0.03 * S, 2, 2.5)),
        matTrim
    ));
    carbodyCenter.position.set(0, 0.44 * S, 0);
    chassisPivot.add(carbodyCenter);

    for (const sz of [-0.56 * S, 0.56 * S]) {
        const crossBeam = makeMesh(
            `undercarriage_crossbeam_${sz > 0 ? 'f' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 2.02, 0.20 * S, 0.26 * S, 0.024 * S, 2, 2.5)),
            matTrim
        );
        crossBeam.position.set(0, 0.42 * S, sz);
        chassisPivot.add(crossBeam);
    }

    const slewPedestalGeo = makeLatheProfile([
        [0, 0], [0.58 * S, 0], [0.58 * S, 0.06 * S], [0.52 * S, 0.14 * S],
        [0.52 * S, 0.26 * S], [0.56 * S, 0.28 * S], [0.56 * S, 0.34 * S], [0, 0.34 * S]
    ], 20);
    const slewPedestal = markNamedPart(makeMesh('slew_ring_pedestal', slewPedestalGeo, matCounter));
    slewPedestal.position.set(0, 0.46 * S, 0);
    chassisPivot.add(slewPedestal);
    slewPedestalGeo.dispose();

    const rollerGeo = makeLatheProfile([
        [0, -0.18 * S], [0.10 * S, -0.18 * S], [0.11 * S, -0.14 * S],
        [0.11 * S, 0.14 * S], [0.10 * S, 0.18 * S], [0, 0.18 * S]
    ], 12);
    rollerGeo.rotateZ(Math.PI * 0.5);

    const sprocketGeo = makeLatheProfile([
        [0, -0.16 * S], [0.24 * S, -0.16 * S], [0.27 * S, -0.10 * S],
        [0.27 * S, 0.10 * S], [0.24 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    sprocketGeo.rotateZ(Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackAsm = buildTrackAssembly(
            `track_${side}`, chassisPivot, L.zTrackFront, L.zTrackRear,
            L.trackCenterY, L.rSprocket, L.beltW, L.beltThick, 14, matRubber, matTrackIron
        );
        trackAsm.position.x = sgn * L.trackHalfW;
        markNamedPart(trackAsm);

        const trackFrame = makeMesh(
            `track_frame_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 2.38 * S, 0.03 * S, 2, 2.5)),
            matTrim
        );
        trackFrame.position.set(sgn * L.trackHalfW, L.trackCenterY, 0);
        chassisPivot.add(trackFrame);

        const driveSprocket = makeMesh(`track_sprocket_${side}`, sprocketGeo, matTrackIron);
        driveSprocket.position.set(sgn * L.trackHalfW, L.trackCenterY, L.zTrackRear);
        const idlerWheel = makeMesh(`track_idler_${side}`, sprocketGeo, matTrackIron);
        idlerWheel.position.set(sgn * L.trackHalfW, L.trackCenterY, L.zTrackFront);
        chassisPivot.add(driveSprocket, idlerWheel);

        for (let r = 0; r < 4; r++) {
            const rz = (-0.75 + r * 0.50) * S;
            const roller = makeMesh(`track_roller_${side}_${r + 1}`, rollerGeo, matTrackIron);
            roller.position.set(sgn * L.trackHalfW, L.trackCenterY - 0.17 * S, rz);
            chassisPivot.add(roller);
        }
        const topCarrier = makeMesh(`track_carrier_${side}`, rollerGeo, matTrackIron);
        topCarrier.scale.set(0.85, 0.72, 0.72);
        topCarrier.position.set(sgn * L.trackHalfW, L.trackCenterY + 0.24 * S, 0);
        chassisPivot.add(topCarrier);
    }
    rollerGeo.dispose();
    sprocketGeo.dispose();

    if (hasDozerBlade) {
        const bladeProfile = [
            [-0.12 * S, -0.20 * S], [0.06 * S, -0.20 * S], [0.10 * S, -0.14 * S],
            [0.02 * S, 0.0], [0.08 * S, 0.18 * S], [-0.04 * S, 0.22 * S], [-0.12 * S, 0.12 * S]
        ];
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeProfile, 2.24 * S, 0.018 * S, { axis: 'x', bevelSegments: 1 }));
        const dozerBlade = markNamedPart(makeMesh('dozer_blade', bladeGeo, matBody));
        dozerBlade.position.set(0, 0.26 * S, 1.72 * S);
        chassisPivot.add(dozerBlade);
        bladeGeo.dispose();

        const cuttingEdge = makeMesh('dozer_cutting_edge', makeRoundedBox(2.26 * S, 0.055 * S, 0.06 * S, 0.008 * S, 1, 2.6), matBucket);
        cuttingEdge.position.set(0, 0.075 * S, 1.80 * S);
        chassisPivot.add(cuttingEdge);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`dozer_push_arm_${tag}`, [sgn * 0.44 * S, 0.36 * S, 0.64 * S], [sgn * 0.56 * S, 0.22 * S, 1.66 * S], 0.055 * S, matTrim, { parent: chassisPivot });
        }
        makeStrutBetween('dozer_lift_cyl', [0, 0.46 * S, 0.66 * S], [0, 0.34 * S, 1.64 * S], 0.045 * S, matChrome, { parent: chassisPivot });
    }

    // ---- 2. Revolving Upper House (Turret) ----
    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.slewY, L.slewZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const mainDeck = markNamedPart(makeMesh(
        'house_main_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, 2.5)),
        matTrim
    ));
    mainDeck.position.set(0, 0.12 * S, L.deckZ);
    turretPivot.add(mainDeck);

    const counterweight = markNamedPart(makeMesh(
        'house_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(2.08 * S, 0.82 * S, 0.56 * S, 0.10 * S, 3, 2.35)),
        matCounter
    ));
    counterweight.position.set(0, 0.56 * S, -1.24 * S);
    turretPivot.add(counterweight);
    mountSurfaceDecal('counterweight_hazard_decal', counterweight, matHazardDecal, [1.52 * S, 0.58 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: turretPivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`rear_light_bezel_${tag}`, makeRoundedBox(0.22 * S, 0.10 * S, 0.05 * S, 0.012 * S, 1, 2.6), matTrim);
        tlBezel.position.set(sgn * 0.78 * S, 0.84 * S, -1.51 * S);
        const tlLens = makeMesh(`rear_light_lens_${tag}`, makeRoundedBox(0.16 * S, 0.06 * S, 0.03 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.78 * S, 0.84 * S, -1.535 * S);
        turretPivot.add(tlBezel, tlLens);
    }

    const engineHood = markNamedPart(makeMesh(
        'house_engine_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.76 * S, 1.34 * S, 0.06 * S, 2, 2.45)),
        matBody
    ));
    engineHood.position.set(-0.40 * S, 0.56 * S, -0.32 * S);
    turretPivot.add(engineHood);

    mountSurfaceDecal('hood_side_badge', engineHood, matSideDecal, [0.96 * S, 0.24 * S], {
        face: '-x', offsetUV: [0.06 * S, 0.12 * S], surfaceOffset: 0.005 * S, parent: turretPivot
    });

    const sideLouver = makeMesh(
        'hood_side_louver',
        makeRecessedPanel(0.06 * S, 0.34 * S, 0.72 * S, 0.025 * S, 0.03 * S, 0.008 * S, { upAxis: '-x' }),
        matTrim
    );
    sideLouver.position.set(-0.97 * S, 0.52 * S, -0.38 * S);
    const topHatch = makeMesh(
        'hood_top_hatch',
        makeRecessedPanel(0.76 * S, 0.06 * S, 0.82 * S, 0.035 * S, 0.028 * S, 0.008 * S, { upAxis: '+y' }),
        matCounter
    );
    topHatch.position.set(-0.40 * S, 0.955 * S, -0.32 * S);
    turretPivot.add(sideLouver, topHatch);

    const exhaustGeo = makeTaperedTube([
        [-0.56 * S, 0.92 * S, -0.76 * S],
        [-0.56 * S, 1.36 * S, -0.76 * S],
        [-0.56 * S, 1.56 * S, -0.82 * S],
        [-0.56 * S, 1.62 * S, -0.92 * S]
    ], [0.055 * S, 0.055 * S, 0.048 * S, 0.044 * S], 12, 10);
    const exhaustPipe = markNamedPart(makeMesh('house_exhaust_stack', exhaustGeo, matTrim));
    turretPivot.add(exhaustPipe);
    exhaustGeo.dispose();

    const hydroTank = makeMesh('house_hydraulic_tank', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.62 * S, 0.62 * S, 0.04 * S, 2, 2.5)), matBody);
    hydroTank.position.set(-0.68 * S, 0.49 * S, 0.66 * S);
    const tankCap = makeMesh('hydraulic_tank_cap', makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.06 * S], [0, 0.06 * S]], 10), matChrome);
    tankCap.position.set(-0.68 * S, 0.80 * S, 0.66 * S);
    turretPivot.add(hydroTank, tankCap);

    // Side safety handrail on right engine deck (hero asymmetry)
    makeStrutBetween('deck_rail_post_1', [-0.96 * S, 0.94 * S, -0.86 * S], [-0.96 * S, 1.32 * S, -0.86 * S], 0.018 * S, matTrim, { parent: turretPivot });
    makeStrutBetween('deck_rail_post_2', [-0.96 * S, 0.94 * S, 0.16 * S], [-0.96 * S, 1.32 * S, 0.16 * S], 0.018 * S, matTrim, { parent: turretPivot });
    makeStrutBetween('deck_rail_top', [-0.96 * S, 1.31 * S, -0.88 * S], [-0.96 * S, 1.31 * S, 0.18 * S], 0.018 * S, matTrim, { parent: turretPivot });

    // ---- 3. Operator Cab (Left-Forward Lane: X = +0.24..+1.00*S) ----
    const cabSkirt = markNamedPart(makeMesh(
        'cab_lower_skirt',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, 0.54 * S, L.cabD, 0.04 * S, 2, 2.5)),
        matBody
    ));
    cabSkirt.position.set(L.cabX, L.cabFloorY + 0.25 * S, L.cabZ);
    turretPivot.add(cabSkirt);

    const cabInnerX = L.cabX - L.cabW * 0.46;
    const cabOuterX = L.cabX + L.cabW * 0.46;
    const cabFrontZ = L.cabZ + L.cabD * 0.46;
    const cabRearZ = L.cabZ - L.cabD * 0.46;

    const pillarCorners = [
        [cabInnerX, cabFrontZ, cabInnerX + 0.03 * S, cabFrontZ - 0.14 * S, 'fl'],
        [cabOuterX, cabFrontZ, cabOuterX - 0.03 * S, cabFrontZ - 0.14 * S, 'fr'],
        [cabInnerX, cabRearZ, cabInnerX + 0.03 * S, cabRearZ + 0.04 * S, 'rl'],
        [cabOuterX, cabRearZ, cabOuterX - 0.03 * S, cabRearZ + 0.04 * S, 'rr']
    ];
    for (const [bx, bz, tx, tz, tag] of pillarCorners) {
        makeStrutBetween(`cab_pillar_${tag}`, [bx, L.cabBeltY - 0.02 * S, bz], [tx, L.cabRoofY + 0.02 * S, tz], 0.036 * S, matTrim, { parent: turretPivot });
    }

    const cabRoof = markNamedPart(makeMesh(
        'cab_roof_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.98, 0.10 * S, L.cabD * 0.94, 0.03 * S, 2, 2.5)),
        matBody
    ));
    cabRoof.position.set(L.cabX, L.cabRoofY + 0.04 * S, L.cabZ - 0.05 * S);
    turretPivot.add(cabRoof);

    const glassH = L.cabRoofY - L.cabBeltY;
    const frontGlass = makeMesh('cab_windshield', makeRoundedBox(L.cabW * 0.84, glassH * 0.98, 0.024 * S, 0.006 * S, 1, 2.8), matGlass, false);
    frontGlass.position.set(L.cabX, L.cabBeltY + glassH * 0.5, cabFrontZ - 0.07 * S);
    frontGlass.rotation.x = -0.15;
    const rearGlass = makeMesh('cab_rear_glass', makeRoundedBox(L.cabW * 0.84, glassH * 0.92, 0.022 * S, 0.006 * S, 1, 2.8), matGlass, false);
    rearGlass.position.set(L.cabX, L.cabBeltY + glassH * 0.5, cabRearZ + 0.02 * S);
    const sideGlassOuter = makeMesh('cab_side_glass_l', makeRoundedBox(0.022 * S, glassH * 0.92, L.cabD * 0.80, 0.006 * S, 1, 2.8), matGlass, false);
    sideGlassOuter.position.set(cabOuterX - 0.015 * S, L.cabBeltY + glassH * 0.5, L.cabZ - 0.04 * S);
    const sideGlassInner = makeMesh('cab_side_glass_r', makeRoundedBox(0.022 * S, glassH * 0.92, L.cabD * 0.80, 0.006 * S, 1, 2.8), matGlass, false);
    sideGlassInner.position.set(cabInnerX + 0.015 * S, L.cabBeltY + glassH * 0.5, L.cabZ - 0.04 * S);
    turretPivot.add(frontGlass, rearGlass, sideGlassOuter, sideGlassInner);

    // Cab Interior: Operator Seat, Twin Joysticks & Telemetry Screen
    const seatCushion = makeMesh('cab_seat_cushion', makeRoundedBox(0.42 * S, 0.12 * S, 0.42 * S, 0.03 * S, 2, 2.4), matInterior);
    seatCushion.position.set(L.cabX, L.cabBeltY + 0.06 * S, L.cabZ - 0.14 * S);
    seatCushion.userData.aoOccluder = false;
    const seatBack = makeMesh('cab_seat_back', makeRoundedBox(0.40 * S, 0.48 * S, 0.11 * S, 0.03 * S, 2, 2.4), matInterior);
    seatBack.position.set(L.cabX, L.cabBeltY + 0.34 * S, L.cabZ - 0.32 * S);
    seatBack.rotation.x = -0.14;
    seatBack.userData.aoOccluder = false;
    const seatHeadrest = makeMesh('cab_seat_headrest', makeRoundedBox(0.24 * S, 0.16 * S, 0.09 * S, 0.025 * S, 2, 2.4), matInterior);
    seatHeadrest.position.set(L.cabX, L.cabBeltY + 0.64 * S, L.cabZ - 0.36 * S);
    seatHeadrest.userData.aoOccluder = false;
    turretPivot.add(seatCushion, seatBack, seatHeadrest);

    for (const sgn of [-1, 1]) {
        const stick = makeMesh(`cab_joystick_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.16 * S], [0.026 * S, 0.22 * S], [0, 0.23 * S]], 8), matTrim);
        stick.position.set(L.cabX + sgn * 0.24 * S, L.cabBeltY + 0.10 * S, L.cabZ + 0.10 * S);
        stick.rotation.x = 0.12;
        stick.userData.aoOccluder = false;
        turretPivot.add(stick);
    }

    const consoleBox = makeMesh('cab_telemetry_console', makeRoundedBox(0.24 * S, 0.20 * S, 0.08 * S, 0.014 * S, 1, 2.6), matTrim);
    consoleBox.position.set(L.cabX - 0.20 * S, L.cabBeltY + 0.18 * S, L.cabZ + 0.34 * S);
    consoleBox.rotation.y = 0.42;
    consoleBox.userData.aoOccluder = false;
    turretPivot.add(consoleBox);
    mountSurfaceDecal('cab_telemetry_screen', consoleBox, matConsoleDecal, [0.19 * S, 0.15 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: turretPivot
    });

    if (hasRoofGuard) {
        const guardY = L.cabRoofY + 0.16 * S;
        const guardFrame = markNamedPart(makeMesh('cab_fops_guard_frame', makeRoundedBox(L.cabW * 1.02, 0.042 * S, L.cabD * 0.98, 0.010 * S, 1, 2.6), matTrim));
        guardFrame.position.set(L.cabX, guardY, L.cabZ - 0.05 * S);
        turretPivot.add(guardFrame);
        for (let g = 0; g < 4; g++) {
            const gz = L.cabZ - 0.42 * S + g * 0.25 * S;
            const bar = makeMesh(`cab_fops_bar_${g + 1}`, makeRoundedBox(L.cabW * 0.96, 0.026 * S, 0.032 * S, 0.006 * S, 1, 2.6), matCounter);
            bar.position.set(L.cabX, guardY + 0.028 * S, gz);
            turretPivot.add(bar);
        }
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const post = makeMesh(`cab_fops_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.036 * S, 0.10 * S, 0.036 * S, 0.008 * S, 1, 2.6), matTrim);
                post.position.set(L.cabX + sx * (L.cabW * 0.44), L.cabRoofY + 0.11 * S, L.cabZ - 0.05 * S + sz * (L.cabD * 0.42));
                turretPivot.add(post);
            }
        }
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pod = makeMesh(`cab_worklight_pod_${tag}`, makeRoundedBox(0.14 * S, 0.09 * S, 0.09 * S, 0.014 * S, 1, 2.6), matTrim);
            pod.position.set(L.cabX + sgn * 0.24 * S, L.cabRoofY + 0.14 * S, cabFrontZ - 0.06 * S);
            const lens = makeMesh(`cab_worklight_lens_${tag}`, makeRoundedBox(0.11 * S, 0.06 * S, 0.024 * S, 0.006 * S, 1, 2.6), matWorkLight, false);
            lens.position.set(L.cabX + sgn * 0.24 * S, L.cabRoofY + 0.14 * S, cabFrontZ - 0.01 * S);
            turretPivot.add(pod, lens);
        }
        const beaconBase = makeMesh('cab_beacon_base', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.055 * S, 0.05 * S], [0, 0.05 * S]], 10), matTrim);
        beaconBase.position.set(L.cabX + 0.26 * S, guardY + 0.02 * S, cabRearZ + 0.12 * S);
        const beaconDome = makeMesh('cab_strobe_beacon', new THREE.SphereGeometry(0.062 * S, 10, 8), matBeacon, false);
        beaconDome.position.set(L.cabX + 0.26 * S, guardY + 0.095 * S, cabRearZ + 0.12 * S);
        turretPivot.add(beaconBase, beaconDome);
    }

    // ---- 4. Boom Foot Cradle & 3-Link Articulated Arm ----
    const cradlePts = [
        [-0.24 * S, 0.14 * S], [0.34 * S, 0.14 * S], [0.36 * S, 0.44 * S],
        [0.14 * S, 0.78 * S], [-0.12 * S, 0.78 * S], [-0.24 * S, 0.44 * S]
    ];
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.075 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`boom_cradle_cheek_${sgn > 0 ? 'l' : 'r'}`, cradleGeo, matBody);
        cheek.position.set(L.boomX + sgn * 0.175 * S, 0.02 * S, L.boomPivotZ - 0.02 * S);
        turretPivot.add(cheek);
    }
    cradleGeo.dispose();

    const pinGeo = makeLatheProfile([[0, -0.24 * S], [0.068 * S, -0.24 * S], [0.068 * S, 0.24 * S], [0, 0.24 * S]], 12);
    pinGeo.rotateZ(Math.PI * 0.5);
    const boomFootPin = makeMesh('boom_foot_pin', pinGeo, matChrome);
    boomFootPin.position.set(L.boomX, L.boomPivotY, L.boomPivotZ);
    turretPivot.add(boomFootPin);

    // 4A. Main Gooseneck Boom
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretPivot, [L.boomX, L.boomPivotY, L.boomPivotZ], {
        role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 32] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [0, 0, 0] });

    const boomProfile = [
        [-0.16 * S, -0.14 * S],
        [0.16 * S, -0.14 * S],
        [L.boomElbowZ + 0.18 * S, L.boomElbowY - 0.16 * S],
        [L.boomTipZ + 0.10 * S, L.boomTipY - 0.10 * S],
        [L.boomTipZ + 0.04 * S, L.boomTipY + 0.12 * S],
        [L.boomElbowZ - 0.12 * S, L.boomElbowY + 0.24 * S],
        [-0.18 * S, 0.16 * S]
    ];
    const boomGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boomProfile, 0.25 * S, 0.018 * S, { axis: 'x', bevelSegments: 1 }));
    boomOffset.add(markNamedPart(makeMesh('excavator_main_boom', boomGeo, matBody)));
    boomGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hoseGeo = makeTaperedTube([
            [sgn * 0.08 * S, 0.22 * S, -0.02 * S],
            [sgn * 0.08 * S, L.boomElbowY + 0.28 * S, L.boomElbowZ - 0.08 * S],
            [sgn * 0.08 * S, L.boomTipY + 0.14 * S, L.boomTipZ - 0.12 * S]
        ], 0.022 * S, 14, 8);
        boomOffset.add(makeMesh(`boom_hydraulic_line_${tag}`, hoseGeo, matRubber));
        hoseGeo.dispose();

        buildTelescopingPiston(
            `boom_lift_piston_${tag}`,
            turretPivot, [L.boomX + sgn * 0.20 * S, 0.34 * S, L.boomPivotZ + 0.26 * S],
            boomOffset, [sgn * 0.20 * S, L.boomElbowY * 0.78, L.boomElbowZ * 0.78],
            [0.064 * S, 0.038 * S], { cylinder: matBody, rod: matChrome }, { maxStrokeRatio: 1.8 }
        );
    }

    const boomWorkLight = makeMesh('boom_worklight_lens', makeRoundedBox(0.06 * S, 0.10 * S, 0.12 * S, 0.012 * S, 1, 2.6), matWorkLight, false);
    boomWorkLight.position.set(0.16 * S, L.boomElbowY * 0.64, L.boomElbowZ * 0.72);
    boomOffset.add(boomWorkLight);

    // 4B. Stick / Dipper Arm
    const stickPivot = markNamedPart(mountPivotAtLocal('stick_pivot', boomOffset, [0, L.boomTipY, L.boomTipZ], {
        role: 'arm_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 42] }
    }));
    const stickOffset = makeOffsetGroup(stickPivot, 'stick_offset', { rot: [0, 0, 0] });

    const stickPin = makeMesh('stick_hinge_pin', pinGeo, matChrome);
    stickOffset.add(stickPin);

    const stickProfile = [
        [-0.14 * S, 0.36 * S],
        [0.08 * S, 0.34 * S],
        [0.16 * S, -0.06 * S],
        [L.stickTipZ + 0.10 * S, L.stickTipY - 0.06 * S],
        [L.stickTipZ - 0.10 * S, L.stickTipY - 0.06 * S],
        [-0.14 * S, -0.10 * S]
    ];
    const stickGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stickProfile, 0.21 * S, 0.016 * S, { axis: 'x', bevelSegments: 1 }));
    stickOffset.add(markNamedPart(makeMesh('excavator_dipper_stick', stickGeo, matBody)));
    stickGeo.dispose();

    buildTelescopingPiston(
        'stick_crowd_piston',
        boomOffset, [0, L.boomElbowY + 0.24 * S, L.boomElbowZ + 0.04 * S],
        stickOffset, [0, 0.30 * S, -0.06 * S],
        [0.062 * S, 0.036 * S], { cylinder: matBody, rod: matChrome }, { maxStrokeRatio: 1.8 }
    );

    // 4C. Heavy-Duty Digging Bucket
    const bucketPivot = markNamedPart(mountPivotAtLocal('bucket_pivot', stickOffset, [0, L.stickTipY, L.stickTipZ], {
        role: 'bucket_curl', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 48] }
    }));
    const bucketOffset = makeOffsetGroup(bucketPivot, 'bucket_offset', { rot: [0, 0, 0] });

    const bucketPin = makeMesh('bucket_hinge_pin', pinGeo, matChrome);
    bucketOffset.add(bucketPin);
    pinGeo.dispose();

    const bucketProfile = [
        [0.14 * S, 0.06 * S],
        [0.32 * S, -0.10 * S],
        [0.34 * S, -0.44 * S],
        [0.10 * S, -0.66 * S],
        [-0.36 * S, -0.64 * S],
        [-0.36 * S, -0.56 * S],
        [0.06 * S, -0.56 * S],
        [0.24 * S, -0.38 * S],
        [0.22 * S, -0.14 * S],
        [-0.08 * S, 0.06 * S]
    ];
    const bucketShellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bucketProfile, 0.66 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 }));
    bucketOffset.add(markNamedPart(makeMesh('excavator_bucket_shell', bucketShellGeo, matBucket)));
    bucketShellGeo.dispose();

    const cheekProfile = [
        [0.14 * S, 0.06 * S], [0.32 * S, -0.10 * S], [0.34 * S, -0.44 * S],
        [0.10 * S, -0.66 * S], [-0.34 * S, -0.64 * S], [-0.14 * S, -0.22 * S], [-0.08 * S, 0.06 * S]
    ];
    const bucketCheekGeo = makeBeveledExtrude(cheekProfile, 0.042 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 });
    for (const sgn of [-1, 1]) {
        const sidePlate = makeMesh(`bucket_side_plate_${sgn > 0 ? 'l' : 'r'}`, bucketCheekGeo, matBucket);
        sidePlate.position.x = sgn * 0.32 * S;
        bucketOffset.add(sidePlate);
    }
    bucketCheekGeo.dispose();

    const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.04 * S], [0.06 * S, 0.03 * S], [0.06 * S, -0.03 * S], [-0.18 * S, -0.015 * S], [-0.18 * S, 0.015 * S]
    ], 0.068 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    for (let t = 0; t < 5; t++) {
        const tx = (-0.24 + t * 0.12) * S;
        const tooth = makeMesh(`bucket_tooth_${t + 1}`, toothGeo, matChrome);
        tooth.position.set(tx, -0.61 * S, -0.34 * S);
        bucketOffset.add(tooth);
    }
    toothGeo.dispose();

    buildTelescopingPiston(
        'bucket_curl_piston',
        stickOffset, [0, -0.12 * S, 0.16 * S],
        bucketOffset, [0, -0.06 * S, 0.24 * S],
        [0.052 * S, 0.032 * S], { cylinder: matBody, rod: matChrome }, { maxStrokeRatio: 1.8 }
    );

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('driver_seat', turretPivot, [L.cabX, L.cabBeltY + 0.14 * S, L.cabZ - 0.10 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', bucketOffset, [0, -0.58 * S, -0.22 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_excavator_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_excavator_house', type: 'box', parentNode: turretPivot,
        center: [0, 0.88 * S, -0.22 * S], halfExtents: [1.06 * S, 0.82 * S, 1.32 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_excavator_boom', type: 'box', parentNode: boomOffset,
        center: [0, L.boomTipY * 0.54, L.boomTipZ * 0.50],
        rot: [-0.66, 0, 0], halfExtents: [0.24 * S, 0.28 * S, 1.48 * S * B], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rSprocket.toFixed(4)),
            wheelbase: Number((L.zTrackFront - L.zTrackRear).toFixed(4))
        }
    });
}