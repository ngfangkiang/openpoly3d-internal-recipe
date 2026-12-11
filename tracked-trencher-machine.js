// Asset: tracked_trencher_machine | Pack: construction | OpenPoly3D V1.0 Recipe
// Blueprint: Tracked crawler trencher digging machine with articulated rear digging chain boom,
// front hydraulic backfill blade, ROPS/FOPS operator cab, and optional side spoil conveyor.

export const meta = {
    id: 'tracked_trencher_machine',
    name: 'Tracked Trencher Digging Machine',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'tracked_machinery', 'articulated_boom', 'rotary_trencher'],
    sceneTags: ['construction', 'trencher', 'excavator', 'tracked', 'heavy_machinery', 'industrial', 'digging'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'caterpillar_amber', options: ['caterpillar_amber', 'vermeer_teal', 'heavy_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomLength: { type: 'number', group: 'proportion', default: 2.35, min: 1.85, max: 2.85, step: 0.25 },
        hasSpoilConveyor: { type: 'boolean', group: 'structure', default: true },
        digDepthRatio: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amber Site Trencher', values: { colorway: 'caterpillar_amber', accentColor: '', boomLength: 2.35, hasSpoilConveyor: true, digDepthRatio: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Utility Rig', values: { colorway: 'vermeer_teal', accentColor: '', boomLength: 1.85, hasSpoilConveyor: false, digDepthRatio: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep Trench Heavy', values: { colorway: 'caterpillar_amber', accentColor: '', boomLength: 2.85, hasSpoilConveyor: true, digDepthRatio: 0.75, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Cobalt', values: { colorway: 'heavy_cobalt', accentColor: '#FF9E2C', boomLength: 2.35, hasSpoilConveyor: true, digDepthRatio: 0.5, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Narrow Corridor Dig', values: { colorway: 'vermeer_teal', accentColor: '#00E5FF', boomLength: 2.6, hasSpoilConveyor: false, digDepthRatio: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['construction_wheel_loader', 'heavy_crawler_bulldozer', 'site_utility_dump_truck', 'mobile_tower_light_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeCogPoints, makeStrutBetween, buildTrackAssembly, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['caterpillar_amber', 'vermeer_teal', 'heavy_cobalt'], 'caterpillar_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomLength = clamp(options.boomLength, 1.85, 2.85, 2.35);
    const hasSpoilConveyor = options.hasSpoilConveyor !== undefined ? Boolean(options.hasSpoilConveyor) : true;
    const digDepthRatio = clamp(options.digDepthRatio, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boomLength, hasSpoilConveyor, digDepthRatio, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        caterpillar_amber: { body: '#E5A31A', frame: '#262B33', hazard: '#D9531E', beacon: '#FF9E2C', label: 'TR-750' },
        vermeer_teal: { body: '#1F8A70', frame: '#242A32', hazard: '#F2B705', beacon: '#FFB703', label: 'VT-620' },
        heavy_cobalt: { body: '#2D68B8', frame: '#21262E', hazard: '#E85D04', beacon: '#00E5FF', label: 'HC-880' }
    };
    const pal = PALETTES[colorway] || PALETTES.caterpillar_amber;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const boomLen = boomLength * S;
    const boomPivotY = 0.94 * S;
    const rTailRoller = 0.21 * S;
    const maxSafeDipRad = Math.asin(clamp((boomPivotY - rTailRoller - 0.08 * S) / boomLen, 0.12, 0.42, 0.24));
    const transportLiftRad = 0.24;
    const boomPreviewPitchRad = transportLiftRad - digDepthRatio * (transportLiftRad + maxSafeDipRad);

    const L = strictLayout({
        S,
        trackCenterX: 0.82 * S,
        trackW: 0.36 * S,
        trackFrontZ: 1.16 * S,
        trackRearZ: -1.16 * S,
        trackCenterY: 0.38 * S,
        rSprocket: 0.33 * S,
        beltThick: 0.045 * S,
        chassisBotY: 0.56 * S,
        deckY: 1.04 * S,
        chassisW: 1.24 * S,
        chassisFrontZ: 1.26 * S,
        chassisRearZ: -1.24 * S,
        hoodTopY: 1.72 * S,
        hoodFrontZ: 1.24 * S,
        hoodRearZ: 0.18 * S,
        cabW: 1.16 * S,
        cabFloorY: 1.04 * S,
        cabRoofY: 2.38 * S,
        cabFrontZ: 0.16 * S,
        cabRearZ: -0.94 * S,
        cabCenterZ: -0.39 * S,
        boomPivotY,
        boomPivotZ: -1.28 * S,
        boomLen,
        rDriveSprocket: 0.28 * S,
        rTailRoller,
        boomPreviewPitchRad,
        bladePivotY: 0.48 * S,
        bladePivotZ: 1.24 * S,
        bladeW: 1.92 * S,
        hasSpoilConveyor
    });

    const matBody = makeMat('mat_trencher_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.28,
        metalness: 0.16, hdrClearcoat: 0.65, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_trencher_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.80
    });
    const matTrackBelt = makeMat('mat_trencher_belt', 'secondary_trim', {
        color: '#1D2026', roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matTrackPad = makeMat('mat_trencher_pad', 'metal_hardware', {
        color: '#3B424D', roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84
    });
    const matWheelMetal = makeMat('mat_trencher_sprocket', 'metal_hardware', {
        color: '#8894A4', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_trencher_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matCarbide = makeMat('mat_trencher_carbide', 'metal_hardware', {
        color: '#525A66', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matHazard = makeMat('mat_trencher_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.66, metalness: 0.04, microKind: 'leather'
    });
    const matGlass = makeMat('mat_trencher_glass', 'glass_clear', {
        color: '#7EC8E3', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matWorkLight = makeMat('mat_trencher_worklight', 'emissive_core', {
        color: '#FFF4D4', roughness: 0.12, metalness: 0.06,
        emissive: '#FFF4D4', emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: '#FFF4D4', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFF4D4', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_trencher_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_trencher_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.caterpillar_amber;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_trencher_body) matByName.mat_trencher_body.color.set(p.body);
        if (matByName.mat_trencher_frame) matByName.mat_trencher_frame.color.set(p.frame);
        if (matByName.mat_trencher_hazard) matByName.mat_trencher_hazard.color.set(p.hazard);
        if (matByName.mat_trencher_beacon) {
            matByName.mat_trencher_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_trencher_beacon, bHex, 0.35);
            setNightEmissive(matByName.mat_trencher_beacon, bHex, 1.75);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const hullColliderGroup = makeGroup('trencher_hull_bounds');
    chassisPivot.add(hullColliderGroup);

    // ---- 1. CRAWLER TRACK UNDERCARRIAGE & DRIVE SPROCKETS ----
    const sprocketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rSprocket * 0.94, L.rSprocket * 0.78, 0.44), 0.14 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }
    ));
    const idlerGeo = makeLatheProfile([
        [0, -0.11 * S], [L.rSprocket * 0.84, -0.11 * S], [L.rSprocket * 0.88, -0.06 * S],
        [L.rSprocket * 0.88, 0.06 * S], [L.rSprocket * 0.84, 0.11 * S], [0, 0.11 * S]
    ], 16);
    idlerGeo.rotateZ(-Math.PI * 0.5);
    const rollerGeo = makeLatheProfile([
        [0, -0.10 * S], [0.105 * S, -0.10 * S], [0.115 * S, -0.05 * S],
        [0.115 * S, 0.05 * S], [0.105 * S, 0.10 * S], [0, 0.10 * S]
    ], 12);
    rollerGeo.rotateZ(-Math.PI * 0.5);

    makeStrutBetween('undercarriage_cross_front', [-L.trackCenterX, L.trackCenterY + 0.06 * S, 0.62 * S], [L.trackCenterX, L.trackCenterY + 0.06 * S, 0.62 * S], 0.08 * S, matFrame, { parent: hullColliderGroup });
    makeStrutBetween('undercarriage_cross_rear', [-L.trackCenterX, L.trackCenterY + 0.06 * S, -0.62 * S], [L.trackCenterX, L.trackCenterY + 0.06 * S, -0.62 * S], 0.09 * S, matFrame, { parent: hullColliderGroup });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const xTrack = sgn * L.trackCenterX;

        const trackAsm = buildTrackAssembly(
            `crawler_track_${side}`, hullColliderGroup,
            L.trackFrontZ, L.trackRearZ, L.trackCenterY, L.rSprocket,
            L.trackW, L.beltThick, 14, matTrackBelt, matTrackPad
        );
        trackAsm.position.x = xTrack;

        const beamFrame = makeMesh(`track_beam_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, (L.trackFrontZ - L.trackRearZ) * 0.86, 0.025 * S, 2, 2.5)), matFrame);
        beamFrame.position.set(xTrack, L.trackCenterY, 0);
        const rockGuard = makeMesh(`track_guard_${side}`, makeRoundedBox(0.06 * S, 0.16 * S, (L.trackFrontZ - L.trackRearZ) * 0.72, 0.012 * S, 1, 2.5), matBody);
        rockGuard.position.set(xTrack + sgn * 0.14 * S, L.trackCenterY - 0.02 * S, 0);
        hullColliderGroup.add(beamFrame, rockGuard);

        const rearPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [xTrack, L.trackCenterY, L.trackRearZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        rearPivot.add(makeMesh(`drive_sprocket_${side}`, sprocketGeo, matWheelMetal));

        const frontPivot = markNamedPart(mountPivotAtLocal(`wheel_f${side}_pivot`, chassisPivot, [xTrack, L.trackCenterY, L.trackFrontZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        frontPivot.add(makeMesh(`front_idler_${side}`, idlerGeo, matWheelMetal));

        for (let i = 0; i < 4; i++) {
            const zRoll = -0.66 * S + i * 0.44 * S;
            const rollMesh = makeMesh(`track_roller_${side}_${i + 1}`, rollerGeo, matWheelMetal);
            rollMesh.position.set(xTrack, L.trackCenterY - 0.19 * S, zRoll);
            hullColliderGroup.add(rollMesh);
        }
    }
    sprocketGeo.dispose();
    idlerGeo.dispose();
    rollerGeo.dispose();

    // ---- 2. MAIN CHASSIS HULL, FENDERS & ENGINE COWLING ----
    const hullLen = L.chassisFrontZ - L.chassisRearZ;
    const hullCenterZ = (L.chassisFrontZ + L.chassisRearZ) * 0.5;
    const mainHull = markNamedPart(makeMesh('trencher_main_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.deckY - L.chassisBotY, hullLen, 0.04 * S, 2, 2.5)), matFrame));
    mainHull.position.set(0, (L.deckY + L.chassisBotY) * 0.5, hullCenterZ);
    hullColliderGroup.add(mainHull);

    const deckPlate = makeMesh('trencher_deck_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW + 0.18 * S, 0.07 * S, hullLen - 0.06 * S, 0.018 * S, 2, 2.5)), matBody);
    deckPlate.position.set(0, L.deckY + 0.015 * S, hullCenterZ);
    hullColliderGroup.add(deckPlate);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fender = makeMesh(`track_fender_${tag}`, makeRoundedBox(0.32 * S, 0.055 * S, 1.98 * S, 0.014 * S, 1, 2.6), matFrame);
        fender.position.set(sgn * (L.trackCenterX - 0.02 * S), L.deckY - 0.14 * S, -0.02 * S);
        const fuelTank = makeMesh(`side_tank_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.30 * S, 0.72 * S, 0.03 * S, 2, 2.5)), matBody);
        fuelTank.position.set(sgn * (L.chassisW * 0.5 + 0.11 * S), L.deckY + 0.18 * S, 0.56 * S);
        hullColliderGroup.add(fender, fuelTank);
    }

    // Boarding step ladder on left (+X) side under cab door
    const stepGeo = makeRoundedBox(0.20 * S, 0.032 * S, 0.42 * S, 0.008 * S, 1, 2.5);
    for (let st = 0; st < 2; st++) {
        const step = makeMesh(`cab_step_${st + 1}`, stepGeo, matFrame);
        step.position.set(L.trackCenterX + 0.10 * S, L.deckY - 0.24 * S + st * 0.20 * S, L.cabCenterZ + 0.04 * S);
        hullColliderGroup.add(step);
    }
    stepGeo.dispose();

    // Sloped Engine Hood (+Z front)
    const hoodLen = L.hoodFrontZ - L.hoodRearZ;
    const hoodCenterZ = (L.hoodFrontZ + L.hoodRearZ) * 0.5;
    const hoodH = L.hoodTopY - L.deckY;
    const engineHood = markNamedPart(makeMesh('trencher_engine_hood', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, hoodH, hoodLen, 0.055 * S, 2, 2.45, 0.92)), matBody));
    engineHood.position.set(0, L.deckY + hoodH * 0.5, hoodCenterZ);
    hullColliderGroup.add(engineHood);

    const frontGrille = makeMesh('engine_front_grille', makeRecessedPanel(0.76 * S, 0.44 * S, 0.09 * S, 0.035 * S, 0.045 * S, 0.010 * S), matFrame);
    frontGrille.position.set(0, L.deckY + hoodH * 0.48, L.hoodFrontZ - 0.01 * S);
    hullColliderGroup.add(frontGrille);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(`hood_louver_${tag}`, makeRecessedPanel(0.06 * S, 0.34 * S, 0.62 * S, 0.024 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame);
        louver.position.set(sgn * 0.515 * S, L.deckY + hoodH * 0.54, hoodCenterZ + 0.04 * S);
        const hlHousing = makeMesh(`worklight_housing_${tag}`, makeRoundedBox(0.14 * S, 0.11 * S, 0.10 * S, 0.016 * S, 1, 2.6), matFrame);
        hlHousing.position.set(sgn * 0.46 * S, L.hoodTopY - 0.06 * S, L.hoodFrontZ - 0.06 * S);
        const hlLens = makeMesh(`worklight_lens_${tag}`, makeRoundedBox(0.105 * S, 0.075 * S, 0.028 * S, 0.008 * S, 1, 2.6), matWorkLight, false);
        hlLens.position.set(sgn * 0.46 * S, L.hoodTopY - 0.06 * S, L.hoodFrontZ - 0.002 * S);
        hullColliderGroup.add(louver, hlHousing, hlLens);
    }

    // Hero Asymmetry: Right-side (-X) Exhaust Stack & Cyclone Air Cleaner
    const exhaustBase = makeMesh('exhaust_muffler', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.105 * S, 0.05 * S], [0.105 * S, 0.36 * S], [0.065 * S, 0.42 * S], [0, 0.42 * S]], 12), matFrame);
    exhaustBase.position.set(-0.40 * S, L.hoodTopY - 0.04 * S, 0.52 * S);
    const exhaustPipe = makeMesh('exhaust_stack_pipe', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.58 * S], [0.056 * S, 0.62 * S], [0, 0.62 * S]], 12), matChrome);
    exhaustPipe.position.set(-0.40 * S, L.hoodTopY + 0.34 * S, 0.52 * S);
    const airCleaner = makeMesh('cyclone_air_cleaner', makeLatheProfile([[0, 0], [0.08 * S, 0], [0.11 * S, 0.08 * S], [0.11 * S, 0.24 * S], [0.09 * S, 0.28 * S], [0, 0.28 * S]], 12), matFrame);
    airCleaner.position.set(-0.36 * S, L.hoodTopY - 0.03 * S, 0.94 * S);
    hullColliderGroup.add(exhaustBase, exhaustPipe, airCleaner);

    // 512px Side Engine Hood Livery Decals
    const matHoodLivery = makeCanvasDecal('mat_trencher_hood_livery', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C2028';
        ctx2d.fillRect(16, 18, w - 32, h - 36);
        ctx2d.fillStyle = pal.hazard;
        for (let i = 0; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(24 + i * 62, h - 54);
            ctx2d.lineTo(54 + i * 62, h - 54);
            ctx2d.lineTo(36 + i * 62, h - 22);
            ctx2d.lineTo(6 + i * 62, h - 22);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 88px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText(pal.label, 36, 118, w - 72);
        ctx2d.fillStyle = '#FFD166';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('HEAVY TRENCHER', 38, 168, w - 76);
    }, { width: 512, height: 256, roughness: 0.38 });

    mountSurfaceDecal('hood_livery_l', engineHood, matHoodLivery, [0.78 * S, 0.26 * S], { face: '+x', offsetUV: [0.04 * S, -0.14 * S], surfaceOffset: 0.006 * S, parent: hullColliderGroup });
    mountSurfaceDecal('hood_livery_r', engineHood, matHoodLivery, [0.78 * S, 0.26 * S], { face: '-x', offsetUV: [-0.04 * S, -0.14 * S], surfaceOffset: 0.006 * S, parent: hullColliderGroup });

    // ---- 3. ROPS/FOPS OPERATOR CAB, INTERIOR & HINGED ENTRY DOOR ----
    const cabH = L.cabRoofY - L.cabFloorY;
    const cabLen = L.cabFrontZ - L.cabRearZ;
    const cabFloor = makeMesh('cab_floor_plinth', makeRoundedBox(L.cabW, 0.08 * S, cabLen, 0.02 * S, 1, 2.5), matFrame);
    cabFloor.position.set(0, L.cabFloorY + 0.03 * S, L.cabCenterZ);
    const cabRoof = markNamedPart(makeMesh('cab_rops_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.08 * S, 0.12 * S, cabLen + 0.18 * S, 0.032 * S, 2, 2.5)), matBody));
    cabRoof.position.set(0, L.cabRoofY - 0.04 * S, L.cabCenterZ + 0.04 * S);
    hullColliderGroup.add(cabFloor, cabRoof);

    // 4 Corner ROPS Pillars + Right/Rear Lower Panels + Glass
    const pillarW = 0.085 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pX = sx * (L.cabW * 0.5 - pillarW * 0.5);
            const pZ = sz > 0 ? (L.cabFrontZ - pillarW * 0.5) : (L.cabRearZ + pillarW * 0.5);
            const pillar = makeMesh(`cab_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(pillarW, cabH - 0.08 * S, pillarW, 0.016 * S, 1, 2.5), matFrame);
            pillar.position.set(pX, L.cabFloorY + cabH * 0.5, pZ);
            hullColliderGroup.add(pillar);
        }
    }

    const cabBackLower = makeMesh('cab_back_lower', makeRoundedBox(L.cabW - 0.06 * S, 0.52 * S, 0.07 * S, 0.015 * S, 1, 2.5), matBody);
    cabBackLower.position.set(0, L.cabFloorY + 0.28 * S, L.cabRearZ + 0.04 * S);
    const cabRightLower = makeMesh('cab_right_lower', makeRoundedBox(0.07 * S, 0.52 * S, cabLen - 0.12 * S, 0.015 * S, 1, 2.5), matBody);
    cabRightLower.position.set(-L.cabW * 0.5 + 0.04 * S, L.cabFloorY + 0.28 * S, L.cabCenterZ);
    const cabFrontGlass = makeMesh('cab_windshield', makeRoundedBox(L.cabW - 0.18 * S, cabH - 0.26 * S, 0.022 * S, 0.008 * S, 1, 2.6), matGlass, false);
    cabFrontGlass.position.set(0, L.cabFloorY + cabH * 0.52, L.cabFrontZ - 0.03 * S);
    const cabRearGlass = makeMesh('cab_rear_glass', makeRoundedBox(L.cabW - 0.18 * S, cabH - 0.66 * S, 0.022 * S, 0.008 * S, 1, 2.6), matGlass, false);
    cabRearGlass.position.set(0, L.cabFloorY + 0.52 * S + (cabH - 0.66 * S) * 0.5, L.cabRearZ + 0.03 * S);
    const cabRightGlass = makeMesh('cab_right_glass', makeRoundedBox(0.022 * S, cabH - 0.66 * S, cabLen - 0.20 * S, 0.008 * S, 1, 2.6), matGlass, false);
    cabRightGlass.position.set(-L.cabW * 0.5 + 0.035 * S, L.cabFloorY + 0.52 * S + (cabH - 0.66 * S) * 0.5, L.cabCenterZ);
    hullColliderGroup.add(cabBackLower, cabRightLower, cabFrontGlass, cabRearGlass, cabRightGlass);

    // Hinged Left-Side Cab Entry Door (door_l_pivot)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', chassisPivot, [L.cabW * 0.5 - 0.03 * S, L.cabFloorY + 0.08 * S, L.cabRearZ + 0.10 * S], {
        role: 'cab_door', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-78, 0] }
    }));
    const doorW = cabLen - 0.20 * S;
    const doorLower = makeMesh('cab_door_lower', makeRoundedBox(0.055 * S, 0.48 * S, doorW, 0.012 * S, 1, 2.5), matBody);
    doorLower.position.set(0, 0.24 * S, doorW * 0.5);
    const doorFrameTop = makeMesh('cab_door_frame_top', makeRoundedBox(0.052 * S, 0.06 * S, doorW, 0.010 * S, 1, 2.5), matFrame);
    doorFrameTop.position.set(0, cabH - 0.22 * S, doorW * 0.5);
    const doorGlass = makeMesh('cab_door_glass', makeRoundedBox(0.020 * S, cabH - 0.72 * S, doorW - 0.10 * S, 0.006 * S, 1, 2.6), matGlass, false);
    doorGlass.position.set(0, 0.48 * S + (cabH - 0.72 * S) * 0.5, doorW * 0.5);
    const doorHandle = makeMesh('cab_door_handle', makeRoundedBox(0.05 * S, 0.035 * S, 0.16 * S, 0.008 * S, 1, 2.5), matHazard);
    doorHandle.position.set(0.04 * S, 0.44 * S, doorW - 0.14 * S);
    doorPivot.add(doorLower, doorFrameTop, doorGlass, doorHandle);

    // Cab Interior: Operator Seat, Dual Hydraulic Joysticks, Telemetry Console
    const seatBase = makeMesh('cab_seat_base', makeRoundedBox(0.46 * S, 0.24 * S, 0.46 * S, 0.03 * S, 1, 2.5), matFrame);
    seatBase.position.set(0, L.cabFloorY + 0.18 * S, L.cabCenterZ - 0.08 * S);
    const seatCushion = makeMesh('cab_seat_cushion', makeRoundedBox(0.48 * S, 0.12 * S, 0.46 * S, 0.035 * S, 2, 2.4), matHazard);
    seatCushion.position.set(0, L.cabFloorY + 0.34 * S, L.cabCenterZ - 0.06 * S);
    const seatBack = makeMesh('cab_seat_back', makeRoundedBox(0.46 * S, 0.54 * S, 0.12 * S, 0.035 * S, 2, 2.4), matHazard);
    seatBack.position.set(0, L.cabFloorY + 0.62 * S, L.cabCenterZ - 0.26 * S);
    const consoleBox = makeMesh('cab_console_box', makeRoundedBox(0.76 * S, 0.36 * S, 0.28 * S, 0.03 * S, 2, 2.5), matFrame);
    consoleBox.position.set(0, L.cabFloorY + 0.44 * S, L.cabFrontZ - 0.20 * S);
    hullColliderGroup.add(seatBase, seatCushion, seatBack, consoleBox);

    const matConsoleHud = makeCanvasDecal('mat_trencher_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#00E5FF';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('DEPTH 1.8m', 24, 62, w - 48);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(26, 92, 148, 28);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(26, 136, 112, 28);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('HYD 210 BAR', 24, 212, w - 48);
    }, { width: 256, height: 256, transparent: false, dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.25, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.35 });
    mountSurfaceDecal('cab_hud_screen', consoleBox, matConsoleHud, [0.34 * S, 0.20 * S], { face: '-z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.005 * S, parent: hullColliderGroup });

    for (const sgn of [-1, 1]) {
        const stick = makeMesh(`cab_joystick_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile([[0, 0], [0.022 * S, 0], [0.018 * S, 0.22 * S], [0.032 * S, 0.27 * S], [0, 0.29 * S]], 8), matFrame);
        stick.position.set(sgn * 0.26 * S, L.cabFloorY + 0.42 * S, L.cabCenterZ + 0.14 * S);
        hullColliderGroup.add(stick);
    }

    // Roof Beacon & Work Floodlights
    const beaconPed = makeMesh('roof_beacon_base', makeLatheProfile([[0, 0], [0.075 * S, 0], [0.068 * S, 0.05 * S], [0, 0.05 * S]], 10), matFrame);
    beaconPed.position.set(-0.36 * S, L.cabRoofY + 0.02 * S, L.cabCenterZ - 0.14 * S);
    const beaconDome = makeMesh('roof_beacon_dome', new THREE.SphereGeometry(0.064 * S, 10, 8), matBeacon, false);
    beaconDome.position.set(-0.36 * S, L.cabRoofY + 0.095 * S, L.cabCenterZ - 0.14 * S);
    hullColliderGroup.add(beaconPed, beaconDome);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rfLight = makeMesh(`roof_front_light_${tag}`, makeRoundedBox(0.14 * S, 0.075 * S, 0.07 * S, 0.012 * S, 1, 2.6), matWorkLight, false);
        rfLight.position.set(sgn * 0.38 * S, L.cabRoofY + 0.03 * S, L.cabFrontZ + 0.08 * S);
        const rrLight = makeMesh(`roof_rear_light_${tag}`, makeRoundedBox(0.14 * S, 0.075 * S, 0.065 * S, 0.012 * S, 1, 2.6), matTailLight, false);
        rrLight.position.set(sgn * 0.38 * S, L.cabRoofY + 0.02 * S, L.cabRearZ - 0.06 * S);
        hullColliderGroup.add(rfLight, rrLight);
    }

    // ---- 4. FRONT HYDRAULIC BACKFILL DOZER BLADE (+Z) ----
    const bladePivot = markNamedPart(mountPivotAtLocal('blade_pivot', chassisPivot, [0, L.bladePivotY, L.bladePivotZ], {
        role: 'dozer_blade', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 18] }
    }));
    const bladeOffset = makeOffsetGroup(bladePivot, 'blade_offset', { rot: [digDepthRatio * 0.10 - 0.04, 0, 0] });

    const bladeProfile = [
        [0.0, -0.24 * S], [0.08 * S, -0.24 * S], [0.14 * S, -0.10 * S],
        [0.12 * S, 0.14 * S], [0.04 * S, 0.28 * S], [-0.04 * S, 0.26 * S],
        [0.02 * S, 0.10 * S], [0.03 * S, -0.12 * S], [-0.04 * S, -0.22 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeProfile, L.bladeW, 0.015 * S, { axis: 'x', bevelSegments: 1 }));
    const bladeMesh = markNamedPart(makeMesh('front_backfill_blade', bladeGeo, matBody));
    bladeMesh.position.set(0, 0.04 * S, 0.56 * S);
    bladeGeo.dispose();

    const bladeEdge = makeMesh('blade_cutting_edge', makeRoundedBox(L.bladeW + 0.02 * S, 0.07 * S, 0.08 * S, 0.010 * S, 1, 2.6), matCarbide);
    bladeEdge.position.set(0, -0.21 * S, 0.62 * S);
    bladeOffset.add(bladeMesh, bladeEdge);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`blade_push_arm_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.44 * S, 0, -0.04 * S], [sgn * 0.56 * S, -0.06 * S, 0.54 * S], 0.055 * S, matFrame, { parent: bladeOffset });
    }
    buildTelescopingPiston(
        'blade_lift_piston', chassisPivot, [0, L.deckY + 0.08 * S, L.chassisFrontZ - 0.04 * S],
        bladeOffset, [0, 0.16 * S, 0.50 * S], [0.045 * S, 0.028 * S],
        { cylinder: matFrame, rod: matChrome }, { maxStrokeRatio: 1.8 }
    );

    // ---- 5. REAR BOOM GANTRY & ARTICULATED TRENCHING DIGGING BOOM (-Z) ----
    const rearGantry = markNamedPart(makeMesh('rear_boom_gantry', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.72 * S, 0.34 * S, 0.035 * S, 2, 2.5)), matFrame));
    rearGantry.position.set(0, L.deckY + 0.24 * S, L.chassisRearZ + 0.06 * S);
    hullColliderGroup.add(rearGantry);

    const matRearHazard = makeCanvasDecal('mat_trencher_rear_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1A1E24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B705';
        for (let i = -1; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0); ctx2d.lineTo(i * 64 + 32, 0);
            ctx2d.lineTo(i * 64 - 16, h); ctx2d.lineTo(i * 64 - 48, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(60, 44, w - 120, h - 88);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('KEEP CLEAR · CHAIN', w * 0.5, h * 0.58, w - 150);
    }, { width: 512, height: 192, roughness: 0.42 });
    mountSurfaceDecal('rear_hazard_plate', rearGantry, matRearHazard, [0.76 * S, 0.22 * S], { face: '-z', offsetUV: [0, 0.14 * S], surfaceOffset: 0.006 * S, parent: hullColliderGroup });

    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [0, L.boomPivotY, L.boomPivotZ], {
        role: 'trencher_boom', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-34, 42] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [L.boomPreviewPitchRad, 0, 0] });

    // Main Boom Gearbox Collar & Twin Structural Rails
    const boomGearbox = makeMesh('boom_drive_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.46 * S, 0.44 * S, 0.03 * S, 2, 2.5)), matBody);
    boomGearbox.position.set(0, 0, -0.14 * S);
    const boomSpine = markNamedPart(makeMesh('trencher_boom_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.30 * S, L.boomLen, 0.024 * S, 2, 2.5)), matBody));
    boomSpine.position.set(0, 0, -L.boomLen * 0.5);
    const boomTensioner = makeMesh('boom_tension_rod', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, L.boomLen * 0.72], [0, L.boomLen * 0.72]], 10), matChrome);
    boomTensioner.rotation.x = -Math.PI * 0.5;
    boomTensioner.position.set(0, 0.17 * S, -0.22 * S);
    const chainShroud = makeMesh('boom_top_shroud', makeRoundedBox(0.36 * S, 0.06 * S, L.boomLen * 0.76, 0.015 * S, 1, 2.5), matFrame);
    chainShroud.position.set(0, 0.24 * S, -L.boomLen * 0.46);
    boomOffset.add(boomGearbox, boomSpine, boomTensioner, chainShroud);

    // Rotary Drive Sprocket & Tail Idler Sprocket (with radial_x AO + idleMotion)
    const drivePivot = markNamedPart(mountPivotAtLocal('trencher_drive_pivot', boomOffset, [0, 0, -0.14 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 36, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const driveCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rDriveSprocket, L.rDriveSprocket * 0.76, 0.46), 0.16 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    drivePivot.add(makeMesh('trencher_drive_sprocket', driveCogGeo, matWheelMetal));
    driveCogGeo.dispose();

    const tailPivot = markNamedPart(mountPivotAtLocal('trencher_idler_pivot', boomOffset, [0, 0, -L.boomLen], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 44, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const tailCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rTailRoller, L.rTailRoller * 0.76, 0.48), 0.18 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    tailPivot.add(makeMesh('trencher_tail_roller', tailCogGeo, matWheelMetal));
    tailCogGeo.dispose();

    // Digging Chain Bars & Cupped Carbide Shark Teeth along Top, Bottom, and Nose
    const chainStripGeo = makeRoundedBox(0.28 * S, 0.045 * S, L.boomLen * 0.96, 0.008 * S, 1, 2.6);
    const chainTop = makeMesh('digging_chain_top', chainStripGeo, matTrackPad);
    chainTop.position.set(0, 0.195 * S, -L.boomLen * 0.52);
    const chainBot = makeMesh('digging_chain_bot', chainStripGeo, matTrackPad);
    chainBot.position.set(0, -0.195 * S, -L.boomLen * 0.52);
    boomOffset.add(chainTop, chainBot);
    chainStripGeo.dispose();

    const toothPts = [[0, 0], [0.095 * S, 0.01 * S], [0.13 * S, 0.125 * S], [0.055 * S, 0.135 * S], [-0.02 * S, 0.04 * S]];
    const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(toothPts, 0.16 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }));
    const teethPerSide = Math.max(6, Math.round(boomLength * 3.4));
    for (let t = 0; t < teethPerSide; t++) {
        const zT = -0.34 * S - (t / (teethPerSide - 1)) * (L.boomLen - 0.42 * S);
        const xJitter = (t % 2 === 0 ? 1 : -1) * 0.045 * S;
        const toothTop = makeMesh(`chain_tooth_top_${t + 1}`, toothGeo, matCarbide);
        toothTop.position.set(xJitter, 0.205 * S, zT);
        const toothBot = makeMesh(`chain_tooth_bot_${t + 1}`, toothGeo, matCarbide);
        toothBot.position.set(-xJitter, -0.205 * S, zT);
        toothBot.rotation.x = Math.PI;
        boomOffset.add(toothTop, toothBot);
    }
    for (let nt = 0; nt < 3; nt++) {
        const ang = (-0.55 + nt * 0.55) * Math.PI * 0.5;
        const noseTooth = makeMesh(`chain_tooth_nose_${nt + 1}`, toothGeo, matCarbide);
        noseTooth.position.set(0, Math.sin(ang) * L.rTailRoller, -L.boomLen - Math.cos(ang) * L.rTailRoller);
        noseTooth.rotation.x = -Math.PI * 0.5 - ang;
        boomOffset.add(noseTooth);
    }
    toothGeo.dispose();

    // Dual Spoil-Clearing Augers at Boom Root
    const augerPivot = markNamedPart(mountPivotAtLocal('auger_pivot', boomOffset, [0, -0.10 * S, -0.22 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 48, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const augerShaft = makeMesh('spoil_auger_shaft', makeLatheProfile([[0, -0.58 * S], [0.055 * S, -0.58 * S], [0.055 * S, 0.58 * S], [0, 0.58 * S]], 10), matWheelMetal);
    augerShaft.rotation.z = -Math.PI * 0.5;
    augerPivot.add(augerShaft);
    const flightGeo = makeRoundedBox(0.032 * S, 0.24 * S, 0.24 * S, 0.012 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        for (let fl = 0; fl < 3; fl++) {
            const blade = makeMesh(`auger_flight_${sgn > 0 ? 'l' : 'r'}_${fl + 1}`, flightGeo, matHazard);
            blade.position.set(sgn * (0.24 * S + fl * 0.13 * S), 0, 0);
            blade.rotation.z = sgn * 0.28;
            blade.rotation.x = fl * 0.85;
            augerPivot.add(blade);
        }
    }
    flightGeo.dispose();

    // Trailing Crumber Shoe behind Boom Tip
    makeStrutBetween('crumber_bar', [0, 0.22 * S, -L.boomLen * 0.82], [0, -0.14 * S, -L.boomLen - 0.34 * S], 0.032 * S, matFrame, { parent: boomOffset });
    const crumberShoe = makeMesh('crumber_shoe', makeRoundedBox(0.24 * S, 0.08 * S, 0.30 * S, 0.014 * S, 1, 2.5), matCarbide);
    crumberShoe.position.set(0, -0.18 * S, -L.boomLen - 0.34 * S);
    boomOffset.add(crumberShoe);

    // Dual Coupled Hydraulic Lift Cylinders (chassisPivot -> boomOffset)
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `boom_lift_piston_${sgn > 0 ? 'l' : 'r'}`,
            chassisPivot, [sgn * 0.34 * S, L.deckY + 0.52 * S, L.chassisRearZ - 0.04 * S],
            boomOffset, [sgn * 0.22 * S, 0.16 * S, -0.78 * S],
            [0.052 * S, 0.032 * S], { cylinder: matFrame, rod: matChrome }, { maxStrokeRatio: 1.9 }
        );
    }

    // ---- 6. OPTIONAL SIDE SPOIL DISCHARGE CONVEYOR (Structure Knob) ----
    if (L.hasSpoilConveyor) {
        const convGroup = makeGroup('spoil_conveyor_assembly');
        convGroup.position.set(-0.44 * S, L.deckY + 0.04 * S, L.chassisRearZ - 0.12 * S);
        convGroup.rotation.z = -0.22;
        chassisPivot.add(convGroup);

        const hopper = makeMesh('conveyor_hopper', makeRoundedBox(0.46 * S, 0.32 * S, 0.44 * S, 0.024 * S, 1, 2.5), matFrame);
        hopper.position.set(0, 0.14 * S, 0);
        const trough = markNamedPart(makeMesh('conveyor_trough', bakeConvexEdgeHighlight(makeRoundedBox(1.26 * S, 0.14 * S, 0.38 * S, 0.018 * S, 2, 2.5)), matBody));
        trough.position.set(-0.66 * S, 0.04 * S, 0);
        const convBelt = makeMesh('conveyor_belt', makeRoundedBox(1.22 * S, 0.04 * S, 0.30 * S, 0.008 * S, 1, 2.6), matTrackBelt);
        convBelt.position.set(-0.66 * S, 0.115 * S, 0);
        const endRoller = makeMesh('conveyor_end_roller', makeLatheProfile([[0, -0.17 * S], [0.065 * S, -0.17 * S], [0.065 * S, 0.17 * S], [0, 0.17 * S]], 10), matWheelMetal);
        endRoller.rotation.x = Math.PI * 0.5;
        endRoller.position.set(-1.28 * S, 0.06 * S, 0);
        convGroup.add(hopper, trough, convBelt, endRoller);

        const cleatGeo = makeRoundedBox(0.035 * S, 0.032 * S, 0.28 * S, 0.006 * S, 1, 2.6);
        for (let c = 0; c < 6; c++) {
            const cleat = makeMesh(`conveyor_cleat_${c + 1}`, cleatGeo, matTrackPad);
            cleat.position.set(-0.18 * S - c * 0.20 * S, 0.142 * S, 0);
            convGroup.add(cleat);
        }
        cleatGeo.dispose();

        makeStrutBetween('conveyor_brace', [-0.48 * S, L.deckY + 0.44 * S, L.chassisRearZ + 0.02 * S], [-1.22 * S, L.deckY + 0.26 * S, L.chassisRearZ - 0.12 * S], 0.026 * S, matFrame, { parent: chassisPivot });
    }

    // ---- 7. SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('driver_seat', chassisPivot, [0, L.cabFloorY + 0.40 * S, L.cabCenterZ - 0.06 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', boomOffset, [0, 0, -L.boomLen - L.rTailRoller], [0, Math.PI, 0], { accepts: ['vfx_impact'] });
    addSocket('vfx_exhaust', chassisPivot, [-0.40 * S, L.hoodTopY + 0.96 * S, 0.52 * S], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(hullColliderGroup, { name: 'col_trencher_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_trencher_boom', type: 'box', parentNode: boomOffset,
        center: [0, 0, -L.boomLen * 0.52], halfExtents: [0.26 * S, 0.28 * S, L.boomLen * 0.54], layer: 'vehicle'
    });
    addCollider({
        name: 'col_trencher_blade', type: 'box', parentNode: bladeOffset,
        center: [0, 0.02 * S, 0.56 * S], halfExtents: [L.bladeW * 0.5, 0.26 * S, 0.14 * S], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rSprocket.toFixed(4)),
            wheelbase: Number((L.trackFrontZ - L.trackRearZ).toFixed(4))
        }
    });
}