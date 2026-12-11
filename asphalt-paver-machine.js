// Asset: asphalt_paver_machine | Pack: construction | OpenPoly3D V1.0 Recipe
// Tracked highway asphalt paver with folding hopper wings, telescoping hydraulic pistons, auger, floating screed & ROPS canopy.

export const meta = {
    id: 'asphalt_paver_machine',
    name: 'Asphalt Paver Machine',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.7, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'articulated_hopper', 'paving_screed'],
    sceneTags: ['construction', 'paver', 'asphalt', 'heavy_machinery', 'tracked_vehicle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'caterpillar_gold', options: ['caterpillar_gold', 'highway_orange', 'civic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        screedWidth: { type: 'number', group: 'proportion', default: 2.65, min: 2.25, max: 3.25, step: 0.25 },
        hasSunCanopy: { type: 'boolean', group: 'structure', default: true },
        hopperFold: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Highway Paver', values: { colorway: 'caterpillar_gold', accentColor: '', screedWidth: 2.65, hasSunCanopy: true, hopperFold: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Transport', values: { colorway: 'highway_orange', accentColor: '', screedWidth: 2.25, hasSunCanopy: false, hopperFold: 0.75, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Wide Highway Rig', values: { colorway: 'caterpillar_gold', accentColor: '', screedWidth: 3.25, hasSunCanopy: true, hopperFold: 0.0, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Roadwork', values: { colorway: 'civic_slate', accentColor: '#FF9E2C', screedWidth: 2.95, hasSunCanopy: true, hopperFold: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Deck Orange', values: { colorway: 'highway_orange', accentColor: '#00E5FF', screedWidth: 3.0, hasSunCanopy: false, hopperFold: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tandem_vibratory_roller', 'dump_truck_heavy', 'road_milling_machine', 'traffic_cone_barrier_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        buildTrackAssembly, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['caterpillar_gold', 'highway_orange', 'civic_slate'], 'caterpillar_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const screedWidth = clamp(options.screedWidth, 2.25, 3.25, 2.65);
    const hasSunCanopy = options.hasSunCanopy !== undefined ? Boolean(options.hasSunCanopy) : true;
    const hopperFold = clamp(options.hopperFold, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, screedWidth, hasSunCanopy, hopperFold, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        caterpillar_gold: { body: '#E8A818', canopy: '#F4F1E6', frame: '#2E333B', stripe: '#1E2229', light: '#FFF4D2' },
        highway_orange: { body: '#E65C1C', canopy: '#EFECE6', frame: '#2B3038', stripe: '#1C1F26', light: '#FFF0C4' },
        civic_slate: { body: '#4C5E70', canopy: '#DCE4EC', frame: '#242930', stripe: '#E8A818', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.caterpillar_gold;
    const lightHex = resolveHex(accentColor, pal.light);
    const beaconHex = resolveHex(accentColor, '#FF9E2C');

    const L = strictLayout({
        S,
        screedW: screedWidth * S,
        hasSunCanopy,
        hopperFold,
        rSprocket: 0.34 * S,
        trackCenterY: 0.39 * S,
        trackFrontZ: 0.70 * S,
        trackRearZ: -0.96 * S,
        trackHalfX: 0.86 * S,
        trackW: 0.38 * S,
        hullW: 1.24 * S,
        deckFloorY: 1.48 * S,
        deckRearZ: -1.28 * S,
        deckFrontZ: -0.56 * S,
        roofY: 2.94 * S,
        hopperFrontZ: 1.94 * S,
        hopperRearZ: 0.56 * S,
        hopperHingeX: 0.62 * S,
        hopperHingeY: 0.72 * S,
        screedPivotY: 0.56 * S,
        screedPivotZ: -0.60 * S,
        rRoller: 0.11 * S,
        rAuger: 0.16 * S,
        rExhaust: 0.055 * S,
        rBeacon: 0.085 * S,
        rCrank: 0.11 * S
    });

    const matBody = makeMat('mat_paver_body', 'primary_surface', { color: pal.body, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.45 });
    const matCanopy = makeMat('mat_paver_canopy', 'primary_surface', { color: pal.canopy, roughness: 0.42, metalness: 0.06, hdrClearcoat: 0.25 });
    const matFrame = makeMat('mat_paver_frame', 'secondary_trim', { color: pal.frame, roughness: 0.62, metalness: 0.32, hdrMetalness: 0.58, microKind: 'panel_lines' });
    const matRubber = makeMat('mat_paver_rubber', 'secondary_trim', { color: '#22262D', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matAsphalt = makeMat('mat_paver_asphalt', 'stone_mineral', { color: '#272A30', roughness: 0.92, metalness: 0.01, microKind: 'stone' });
    const matSteel = makeMat('mat_paver_steel', 'metal_hardware', { color: '#8C96A4', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_paver_chrome', 'metal_hardware', { color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matSeat = makeMat('mat_paver_seat', 'cloth_accent', { color: '#32363E', roughness: 0.74, metalness: 0.03, microKind: 'leather' });
    const matGlass = makeMat('mat_paver_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matWorkLight = makeMat('mat_paver_worklight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_paver_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.04, aoAxis: 'radial_y',
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.75 : 0.45,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.45, nightEmissive: beaconHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_paver_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalSideLivery = makeCanvasDecal('decal_paver_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E8A818';
        for (let x = -h; x < w + h; x += 48) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + 22, h);
            ctx.lineTo(x + 48, h - 42);
            ctx.lineTo(x + 26, h - 42);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F4F6F8';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('PAVER-X900', 26, h * 0.36, w - 52);
        ctx.fillStyle = '#E8A818';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('HEAVY ASPHALT SERIES', 28, h * 0.65, w - 56);
    }, { width: 512, height: 192, roughness: 0.36, transparent: false });

    const decalRearChevron = makeCanvasDecal('decal_screed_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#1D2128';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B01E';
        for (let x = -h; x < w + h; x += 56) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + 28, h);
            ctx.lineTo(x + 64, 0);
            ctx.lineTo(x + 36, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1D2128';
        ctx.fillRect(w * 0.32, h * 0.16, w * 0.36, h * 0.68);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION HOT', w * 0.5, h * 0.5, w * 0.33);
    }, { width: 512, height: 128, roughness: 0.42, transparent: false });

    const decalConsoleHud = makeCanvasDecal('decal_paver_hud', (ctx, w, h) => {
        ctx.fillStyle = '#101923';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 30px monospace';
        ctx.fillText('GRADE AUTO  +0.2%', 26, 54, w - 52);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('SCREED TEMP 158 C', 26, 108, w - 52);
        ctx.fillStyle = '#38E58C';
        ctx.fillRect(26, 146, w * 0.62, 26);
        ctx.fillStyle = '#253445';
        ctx.fillRect(26 + w * 0.64, 146, w * 0.24, 26);
        ctx.fillStyle = '#DCE8F2';
        ctx.font = '22px monospace';
        ctx.fillText('MAT DEPTH 65mm | AUGER ON', 26, 214, w - 52);
    }, {
        width: 512, height: 256, roughness: 0.22, transparent: false,
        emissive: '#00C8FF', emissiveIntensity: nightMode ? 0.95 : 0.32,
        dayEmissive: '#00C8FF', dayEmissiveIntensity: 0.32, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.caterpillar_gold;
        const lx = rHex(applied.accentColor, p.light);
        const bx = rHex(applied.accentColor, '#FF9E2C');
        if (matByName.mat_paver_body) matByName.mat_paver_body.color.set(p.body);
        if (matByName.mat_paver_canopy) matByName.mat_paver_canopy.color.set(p.canopy);
        if (matByName.mat_paver_frame) matByName.mat_paver_frame.color.set(p.frame);
        if (matByName.mat_paver_worklight) {
            matByName.mat_paver_worklight.color.set(lx);
            setDayEmissive(matByName.mat_paver_worklight, lx, 0.35);
            setNightEmissive(matByName.mat_paver_worklight, lx, 1.55);
        }
        if (matByName.mat_paver_beacon) {
            matByName.mat_paver_beacon.color.set(bx);
            setDayEmissive(matByName.mat_paver_beacon, bx, 0.45);
            setNightEmissive(matByName.mat_paver_beacon, bx, 1.75);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Undercarriage Hull & Crawler Track Assemblies
    const lowerHull = markNamedPart(makeMesh(
        'undercarriage_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, 0.56 * S, 2.92 * S, 0.04 * S, 2, 2.4)),
        matFrame
    ));
    lowerHull.position.set(0, 0.54 * S, 0.28 * S);
    chassisPivot.add(lowerHull);

    const sprocketGeo = makeLatheProfile([
        [0, -0.15 * S], [L.rSprocket * 0.88, -0.15 * S], [L.rSprocket * 0.94, -0.11 * S],
        [L.rSprocket * 0.94, 0.11 * S], [L.rSprocket * 0.88, 0.15 * S], [0, 0.15 * S]
    ], 14);
    sprocketGeo.rotateZ(Math.PI * 0.5);

    const hubCapGeo = makeLatheProfile([
        [0, -0.05 * S], [0.14 * S, -0.05 * S], [0.12 * S, 0.05 * S], [0, 0.05 * S]
    ], 10);
    hubCapGeo.rotateZ(Math.PI * 0.5);

    for (const zAxle of [L.trackFrontZ, -0.14 * S, L.trackRearZ]) {
        makeStrutBetween(`track_cross_beam_${zAxle > 0 ? 'f' : zAxle < -0.5 ? 'r' : 'm'}`, [-L.trackHalfX, L.trackCenterY, zAxle], [L.trackHalfX, L.trackCenterY, zAxle], 0.075 * S, matFrame, { parent: chassisPivot });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackGrp = buildTrackAssembly(
            `crawler_track_${side}`, chassisPivot,
            L.trackFrontZ, L.trackRearZ, L.trackCenterY, L.rSprocket,
            L.trackW, 0.065 * S, 12, matRubber, matSteel
        );
        trackGrp.position.x = sgn * L.trackHalfX;

        const sideFrame = makeMesh(
            `track_frame_beam_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.30 * S, (L.trackFrontZ - L.trackRearZ) * 0.88, 0.025 * S, 2, 2.4)),
            matFrame
        );
        sideFrame.position.set(sgn * L.trackHalfX, L.trackCenterY, (L.trackFrontZ + L.trackRearZ) * 0.5);
        chassisPivot.add(sideFrame);

        for (const [axleTag, zPos] of [['f', L.trackFrontZ], ['r', L.trackRearZ]]) {
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfX, L.trackCenterY, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            wPivot.add(makeMesh(`track_drum_${axleTag}${side}`, sprocketGeo, matSteel));
            const cap = makeMesh(`track_hub_${axleTag}${side}`, hubCapGeo, matBody);
            cap.position.x = sgn * 0.16 * S;
            wPivot.add(cap);
        }
    }
    sprocketGeo.dispose();
    hubCapGeo.dispose();

    // 2. Front Dump-Truck Push Roller Assembly
    const bumperBeam = makeMesh(
        'front_push_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(2.08 * S, 0.18 * S, 0.22 * S, 0.028 * S, 2, 2.4)),
        matFrame
    );
    bumperBeam.position.set(0, 0.46 * S, 2.02 * S);
    chassisPivot.add(bumperBeam);

    const pushRollerPivot = markNamedPart(mountPivotAtLocal('push_roller_pivot', chassisPivot, [0, 0.46 * S, 2.22 * S], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    makeStrutBetween('push_roller_axle', [-0.94 * S, 0, 0], [0.94 * S, 0, 0], 0.04 * S, matSteel, { parent: pushRollerPivot });

    const rollerGeo = makeLatheProfile([
        [0, -0.24 * S], [L.rRoller, -0.24 * S], [L.rRoller * 1.04, -0.18 * S],
        [L.rRoller * 1.04, 0.18 * S], [L.rRoller, 0.24 * S], [0, 0.24 * S]
    ], 12);
    rollerGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bracket = makeMesh(`push_bracket_${tag}`, makeRoundedBox(0.10 * S, 0.16 * S, 0.34 * S, 0.016 * S, 2, 2.4), matFrame);
        bracket.position.set(sgn * 0.94 * S, 0.46 * S, 2.12 * S);
        chassisPivot.add(bracket);

        const roller = makeMesh(`push_roller_${tag}`, rollerGeo, matRubber);
        roller.position.x = sgn * 0.62 * S;
        pushRollerPivot.add(roller);
    }
    rollerGeo.dispose();

    // 3. Front Asphalt Receiving Hopper, Conveyor & Folding Wings
    const hopperBed = markNamedPart(makeMesh(
        'hopper_center_bed',
        bakeConvexEdgeHighlight(makeRoundedBox(1.26 * S, 0.18 * S, 1.44 * S, 0.025 * S, 2, 2.4)),
        matFrame
    ));
    hopperBed.position.set(0, 0.72 * S, 1.24 * S);
    chassisPivot.add(hopperBed);

    const frontApron = makeMesh(
        'hopper_front_apron',
        makeRoundedBox(1.24 * S, 0.34 * S, 0.10 * S, 0.02 * S, 2, 2.4),
        matRubber
    );
    frontApron.position.set(0, 0.88 * S, 1.94 * S);
    frontApron.rotation.x = 0.22;
    chassisPivot.add(frontApron);

    for (let i = 0; i < 6; i++) {
        const slat = makeMesh(`conveyor_slat_${i}`, makeRoundedBox(0.76 * S, 0.032 * S, 0.08 * S, 0.008 * S, 1, 2.4), matSteel);
        slat.position.set(0, 0.825 * S, 0.68 * S + i * 0.21 * S);
        chassisPivot.add(slat);
    }

    const asphaltMound = makeMesh(
        'hopper_asphalt_load',
        makeSmoothBlob(0.56 * S, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.1, scaleX: 1.15, scaleY: 0.46, scaleZ: 1.12, seed: 17 }),
        matAsphalt
    );
    asphaltMound.position.set(0, 0.90 * S, 1.22 * S);
    chassisPivot.add(asphaltMound);

    const wingProfilePts = [
        [0, 0], [0.68 * S, 0.05 * S], [0.74 * S, 0.24 * S],
        [0.64 * S, 0.28 * S], [0.06 * S, 0.14 * S], [0, 0.12 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPivot = markNamedPart(mountPivotAtLocal(`hopper_${side}_pivot`, chassisPivot, [sgn * L.hopperHingeX, L.hopperHingeY, 1.24 * S], {
            role: 'hopper_wing', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-10, 68] : [-68, 10] }
        }));
        const foldRad = sgn * (0.34 + L.hopperFold * 0.78);
        const wingOff = makeOffsetGroup(wingPivot, `hopper_${side}_offset`, { rot: [0, 0, foldRad] });

        const pts = sgn > 0 ? wingProfilePts : wingProfilePts.map(([x, y]) => [-x, y]);
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, 1.38 * S, 0.02 * S, { axis: 'z', bevelSegments: 2 }));
        const wingMesh = makeMesh(`hopper_wing_plate_${side}`, wingGeo, matBody);
        wingOff.add(wingMesh);
        wingGeo.dispose();

        const wingFrontWall = makeMesh(`hopper_wing_front_${side}`, makeRoundedBox(0.68 * S, 0.34 * S, 0.075 * S, 0.014 * S, 2, 2.4), matFrame);
        wingFrontWall.position.set(sgn * 0.35 * S, 0.20 * S, 0.66 * S);
        const wingRearWall = makeMesh(`hopper_wing_rear_${side}`, makeRoundedBox(0.68 * S, 0.42 * S, 0.075 * S, 0.014 * S, 2, 2.4), matFrame);
        wingRearWall.position.set(sgn * 0.35 * S, 0.24 * S, -0.66 * S);
        const wingLip = makeMesh(`hopper_wing_lip_${side}`, makeRoundedBox(0.08 * S, 0.16 * S, 1.40 * S, 0.014 * S, 2, 2.4), matFrame);
        wingLip.position.set(sgn * 0.70 * S, 0.26 * S, 0);
        wingOff.add(wingFrontWall, wingRearWall, wingLip);

        buildTelescopingPiston(
            `hopper_piston_${side}`,
            chassisPivot, [sgn * 0.54 * S, 0.44 * S, 1.24 * S],
            wingOff, [sgn * 0.42 * S, -0.02 * S, 0],
            [0.038 * S, 0.022 * S],
            { cylinder: matFrame, rod: matChrome },
            { maxStrokeRatio: 2.1 }
        );
    }

    // 4. Engine Powerpack Cowling, Side Louvers, Livery & Asymmetric Exhaust/Intake
    const engineHood = markNamedPart(makeMesh(
        'engine_cowling',
        bakeConvexEdgeHighlight(makeRoundedBox(1.88 * S, 0.76 * S, 1.18 * S, 0.05 * S, 2, 2.4)),
        matBody
    ));
    engineHood.position.set(0, 1.16 * S, -0.02 * S);
    chassisPivot.add(engineHood);

    const hoodTopHatch = makeMesh(
        'engine_top_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.06 * S, 0.84 * S, 0.018 * S, 2, 2.4)),
        matFrame
    );
    hoodTopHatch.position.set(0, 1.56 * S, 0.02 * S);
    chassisPivot.add(hoodTopHatch);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const louver = makeMesh(
            `engine_louver_${side}`,
            makeRecessedPanel(0.07 * S, 0.36 * S, 0.84 * S, 0.03 * S, 0.036 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matFrame
        );
        louver.position.set(sgn * 0.94 * S, 1.02 * S, -0.02 * S);
        chassisPivot.add(louver);

        const brandPlate = makeMesh(
            `livery_plate_${side}`,
            makeRoundedBox(0.04 * S, 0.24 * S, 0.96 * S, 0.008 * S, 1, 2.4),
            matFrame
        );
        brandPlate.position.set(sgn * 0.955 * S, 1.38 * S, -0.02 * S);
        chassisPivot.add(brandPlate);
        mountSurfaceDecal(`decal_livery_${side}`, brandPlate, decalSideLivery, [0.90 * S, 0.21 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S
        });

        const hlHousing = makeMesh(`front_worklight_box_${side}`, makeRoundedBox(0.18 * S, 0.14 * S, 0.14 * S, 0.02 * S, 2, 2.4), matFrame);
        hlHousing.position.set(sgn * 0.72 * S, 1.40 * S, 0.58 * S);
        const hlLens = makeMesh(`front_worklight_lens_${side}`, makeRoundedBox(0.13 * S, 0.09 * S, 0.03 * S, 0.008 * S, 1, 2.6), matWorkLight, false);
        hlLens.position.set(sgn * 0.72 * S, 1.40 * S, 0.655 * S);
        chassisPivot.add(hlHousing, hlLens);
    }

    // Asymmetric Vertical Exhaust Stack (+X side) & Cyclonic Air Cleaner (-X side)
    const exhaustPts = [
        [0.72 * S, 1.48 * S, 0.24 * S],
        [0.72 * S, 2.42 * S, 0.24 * S],
        [0.74 * S, 2.64 * S, 0.18 * S]
    ];
    const exhaustPipe = markNamedPart(makeMesh(
        'exhaust_stack_pipe',
        makeTaperedTube(exhaustPts, [L.rExhaust * 1.1, L.rExhaust, L.rExhaust * 0.92], 12, 10, { capEnds: true }),
        matFrame
    ));
    const exhaustShieldGeo = makeLatheProfile([
        [0, 0], [L.rExhaust * 1.65, 0], [L.rExhaust * 1.65, 0.62 * S], [0, 0.62 * S]
    ], 12);
    const exhaustShield = makeMesh('exhaust_heat_shield', exhaustShieldGeo, matChrome);
    exhaustShield.position.set(0.72 * S, 1.62 * S, 0.24 * S);
    exhaustShieldGeo.dispose();
    chassisPivot.add(exhaustPipe, exhaustShield);

    const airCleanerGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.28 * S], [0.14 * S, 0.30 * S],
        [0.14 * S, 0.38 * S], [0.06 * S, 0.42 * S], [0, 0.42 * S]
    ], 12);
    const airCleaner = makeMesh('air_precleaner', airCleanerGeo, matFrame);
    airCleaner.position.set(-0.72 * S, 1.50 * S, 0.24 * S);
    airCleanerGeo.dispose();
    chassisPivot.add(airCleaner);

    // 5. Elevated Operator Platform, Seat, Control Console & Rear Boarding Ladder
    const opDeck = markNamedPart(makeMesh(
        'operator_deck_floor',
        bakeConvexEdgeHighlight(makeRoundedBox(2.04 * S, 0.12 * S, 0.78 * S, 0.024 * S, 2, 2.4)),
        matFrame
    ));
    opDeck.position.set(0, L.deckFloorY, -0.92 * S);
    chassisPivot.add(opDeck);

    const deckSupportL = makeMesh('deck_support_l', makeRoundedBox(0.18 * S, 0.62 * S, 0.56 * S, 0.02 * S, 2, 2.4), matBody);
    deckSupportL.position.set(0.78 * S, 1.14 * S, -0.92 * S);
    const deckSupportR = makeMesh('deck_support_r', makeRoundedBox(0.18 * S, 0.62 * S, 0.56 * S, 0.02 * S, 2, 2.4), matBody);
    deckSupportR.position.set(-0.78 * S, 1.14 * S, -0.92 * S);
    chassisPivot.add(deckSupportL, deckSupportR);

    // Perimeter Safety Guardrails
    const railTopY = L.deckFloorY + 0.78 * S;
    const railMidY = L.deckFloorY + 0.42 * S;
    for (const sgn of [-1, 1]) {
        const rx = sgn * 0.96 * S;
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rail_post_f_${tag}`, [rx, L.deckFloorY, L.deckFrontZ + 0.04 * S], [rx, railTopY, L.deckFrontZ + 0.04 * S], 0.024 * S, matFrame, { parent: chassisPivot });
        makeStrutBetween(`rail_post_r_${tag}`, [rx, L.deckFloorY, L.deckRearZ + 0.06 * S], [rx, railTopY, L.deckRearZ + 0.06 * S], 0.024 * S, matFrame, { parent: chassisPivot });
        makeStrutBetween(`rail_top_${tag}`, [rx, railTopY, L.deckFrontZ + 0.04 * S], [rx, railTopY, L.deckRearZ + 0.06 * S], 0.022 * S, matFrame, { parent: chassisPivot });
        makeStrutBetween(`rail_mid_${tag}`, [rx, railMidY, L.deckFrontZ + 0.04 * S], [rx, railMidY, L.deckRearZ + 0.06 * S], 0.018 * S, matFrame, { parent: chassisPivot });
    }
    makeStrutBetween('rail_rear_top', [0.96 * S, railTopY, L.deckRearZ + 0.06 * S], [-0.26 * S, railTopY, L.deckRearZ + 0.06 * S], 0.022 * S, matFrame, { parent: chassisPivot });

    // Rear Access Ladder on -X side (back_34 detail)
    for (const lx of [-0.88 * S, -0.44 * S]) {
        makeStrutBetween(`ladder_rail_${lx < -0.6 ? 'o' : 'i'}`, [lx, 0.56 * S, L.deckRearZ - 0.04 * S], [lx, L.deckFloorY + 0.14 * S, L.deckRearZ - 0.02 * S], 0.020 * S, matFrame, { parent: chassisPivot });
    }
    for (let r = 0; r < 3; r++) {
        const ry = 0.72 * S + r * 0.28 * S;
        makeStrutBetween(`ladder_rung_${r}`, [-0.88 * S, ry, L.deckRearZ - 0.03 * S], [-0.44 * S, ry, L.deckRearZ - 0.03 * S], 0.016 * S, matSteel, { parent: chassisPivot });
    }

    // Operator Seat (+X station) & Auxiliary Toolbox (-X station)
    const seatPedestal = makeMesh('seat_pedestal', makeRoundedBox(0.24 * S, 0.24 * S, 0.24 * S, 0.02 * S, 2, 2.4), matFrame);
    seatPedestal.position.set(0.42 * S, L.deckFloorY + 0.16 * S, -0.94 * S);
    const seatCushion = makeMesh('operator_seat_base', makeRoundedBox(0.46 * S, 0.11 * S, 0.44 * S, 0.035 * S, 2, 2.3), matSeat);
    seatCushion.position.set(0.42 * S, L.deckFloorY + 0.32 * S, -0.92 * S);
    const seatBack = makeMesh('operator_seat_back', makeRoundedBox(0.44 * S, 0.52 * S, 0.11 * S, 0.035 * S, 2, 2.3), matSeat);
    seatBack.position.set(0.42 * S, L.deckFloorY + 0.60 * S, -1.11 * S);
    seatBack.rotation.x = -0.14;
    chassisPivot.add(seatPedestal, seatCushion, seatBack);

    const toolChest = makeMesh('deck_tool_chest', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.36 * S, 0.42 * S, 0.025 * S, 2, 2.4)), matBody);
    toolChest.position.set(-0.56 * S, L.deckFloorY + 0.22 * S, -0.90 * S);
    chassisPivot.add(toolChest);

    // Control Console Pedestal & Digital Grade Display
    const consolePedestal = makeMesh('control_pedestal', makeRoundedBox(0.22 * S, 0.58 * S, 0.22 * S, 0.024 * S, 2, 2.4), matFrame);
    consolePedestal.position.set(0.42 * S, L.deckFloorY + 0.34 * S, -0.62 * S);
    const consolePod = markNamedPart(makeMesh('control_console_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.16 * S, 0.36 * S, 0.026 * S, 2, 2.4)), matFrame));
    consolePod.position.set(0.42 * S, L.deckFloorY + 0.68 * S, -0.64 * S);
    consolePod.rotation.x = -0.34;
    chassisPivot.add(consolePedestal, consolePod);

    mountSurfaceDecal('decal_operator_hud', consolePod, decalConsoleHud, [0.42 * S, 0.22 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [-0.06 * S, 0]
    });

    const joyStick = makeMesh('control_joystick', makeTaperedTube([[0, 0, 0], [0, 0.12 * S, -0.02 * S]], [0.014 * S, 0.024 * S], 6, 8, { capEnds: true }), matRubber);
    joyStick.position.set(0.22 * S, 0.07 * S, 0.02 * S);
    const eStop = makeMesh('emergency_stop_btn', makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.035 * S], [0, 0.035 * S]], 10), matTailLight);
    eStop.position.set(0.22 * S, 0.07 * S, -0.08 * S);
    consolePod.add(joyStick, eStop);

    // 6. Optional Folding ROPS Sun Canopy & Rotating Hazard Beacon
    if (L.hasSunCanopy) {
        for (const [px, pz, tag] of [
            [0.92 * S, -0.62 * S, 'fl'], [-0.92 * S, -0.62 * S, 'fr'],
            [0.92 * S, -1.20 * S, 'rl'], [-0.92 * S, -1.20 * S, 'rr']
        ]) {
            makeStrutBetween(`rops_pillar_${tag}`, [px, L.deckFloorY + 0.02 * S, pz], [px, L.roofY, pz], 0.042 * S, matFrame, { parent: chassisPivot });
        }

        const canopyRoof = markNamedPart(makeMesh(
            'rops_sun_canopy',
            bakeConvexEdgeHighlight(makeRoundedBox(2.22 * S, 0.11 * S, 1.24 * S, 0.038 * S, 2, 2.3)),
            matCanopy
        ));
        canopyRoof.position.set(0, L.roofY + 0.04 * S, -0.92 * S);
        const canopyTrim = makeMesh('rops_canopy_trim', makeRoundedBox(2.14 * S, 0.055 * S, 1.16 * S, 0.02 * S, 2, 2.4), matBody);
        canopyTrim.position.set(0, L.roofY - 0.02 * S, -0.92 * S);
        chassisPivot.add(canopyRoof, canopyTrim);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rLightBox = makeMesh(`roof_light_f_${tag}`, makeRoundedBox(0.16 * S, 0.10 * S, 0.10 * S, 0.016 * S, 2, 2.4), matFrame);
            rLightBox.position.set(sgn * 0.72 * S, L.roofY - 0.04 * S, -0.34 * S);
            const rLightLens = makeMesh(`roof_light_flens_${tag}`, makeRoundedBox(0.12 * S, 0.065 * S, 0.025 * S, 0.008 * S, 1, 2.6), matWorkLight, false);
            rLightLens.position.set(sgn * 0.72 * S, L.roofY - 0.04 * S, -0.285 * S);
            chassisPivot.add(rLightBox, rLightLens);
        }

        const beaconBase = makeMesh('beacon_stanchion', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.055 * S, 0.10 * S], [0, 0.10 * S]], 10), matFrame);
        beaconBase.position.set(0, L.roofY + 0.08 * S, -0.68 * S);
        chassisPivot.add(beaconBase);

        const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_pivot', chassisPivot, [0, L.roofY + 0.18 * S, -0.68 * S], {
            role: 'hazard_beacon', axes: ['y'], idleMotion: { spinRpm: 48, spinAxis: 'y' }
        }));
        const beaconDomeGeo = makeLatheProfile([
            [0, 0], [L.rBeacon, 0], [L.rBeacon * 0.96, 0.11 * S],
            [L.rBeacon * 0.62, 0.16 * S], [0, 0.17 * S]
        ], 14);
        beaconPivot.add(makeMesh('hazard_beacon_dome', beaconDomeGeo, matBeacon, false));
        beaconDomeGeo.dispose();
    }

    // 7. Rear Floating Paving Screed, Tow Arms, Lift Pistons & Rotating Auger
    const screedPivot = markNamedPart(mountPivotAtLocal('screed_pivot', chassisPivot, [0, L.screedPivotY, L.screedPivotZ], {
        role: 'screed_lift', axes: ['x'], limitsDeg: { x: [-4, 16] }
    }));
    const screedLiftRad = L.hopperFold * 0.14;
    const screedOff = makeOffsetGroup(screedPivot, 'screed_offset', { rot: [screedLiftRad, 0, 0] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(`screed_tow_arm_${side}`, [sgn * 0.92 * S, 0, 0], [sgn * 0.92 * S, -0.18 * S, -1.24 * S], [0.062 * S, 0.052 * S], matFrame, { parent: screedOff });
        buildTelescopingPiston(
            `screed_lift_${side}`,
            chassisPivot, [sgn * 0.72 * S, 1.18 * S, -1.20 * S],
            screedOff, [sgn * 0.72 * S, -0.06 * S, -0.94 * S],
            [0.040 * S, 0.024 * S],
            { cylinder: matFrame, rod: matChrome },
            { maxStrokeRatio: 1.8 }
        );
    }

    // Rotating Asphalt Distribution Auger
    const augerPivot = markNamedPart(mountPivotAtLocal('auger_pivot', screedOff, [0, -0.26 * S, -0.96 * S], {
        role: 'auger_spin', axes: ['x'], idleMotion: { spinRpm: 36, spinAxis: 'x' }
    }));
    const augerSpan = L.screedW * 0.88;
    makeStrutBetween('auger_shaft', [-augerSpan * 0.5, 0, 0], [augerSpan * 0.5, 0, 0], 0.048 * S, matSteel, { parent: augerPivot });
    const augerBladeGeo = makeRoundedBox(0.036 * S, L.rAuger * 1.9, L.rAuger * 0.85, 0.008 * S, 1, 2.4);
    const bladeCount = 10;
    for (let i = 0; i < bladeCount; i++) {
        const u = (i + 0.5) / bladeCount - 0.5;
        const blade = makeMesh(`auger_flight_${i}`, augerBladeGeo, matSteel);
        blade.position.x = u * augerSpan * 0.92;
        blade.rotation.x = i * 0.72;
        blade.rotation.y = u >= 0 ? 0.34 : -0.34;
        augerPivot.add(blade);
    }
    augerBladeGeo.dispose();

    // Main Screed Body + Telescoping Side Extensions + Rear Walkway
    const mainScreedW = Math.min(L.screedW * 0.74, 1.98 * S);
    const screedBody = markNamedPart(makeMesh(
        'screed_main_box',
        bakeConvexEdgeHighlight(makeRoundedBox(mainScreedW, 0.44 * S, 0.56 * S, 0.032 * S, 2, 2.4)),
        matBody
    ));
    screedBody.position.set(0, -0.28 * S, -1.42 * S);
    screedOff.add(screedBody);

    const solePlate = makeMesh(
        'screed_sole_plate',
        makeRoundedBox(L.screedW, 0.065 * S, 0.62 * S, 0.012 * S, 1, 2.6),
        matSteel
    );
    solePlate.position.set(0, -0.51 * S, -1.42 * S);
    screedOff.add(solePlate);

    const extSpan = Math.max(0.24 * S, (L.screedW - mainScreedW) * 0.5 + 0.08 * S);
    const crankGeo = new THREE.TorusGeometry(L.rCrank, 0.018 * S, 6, 12);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const extX = sgn * (L.screedW * 0.5 - extSpan * 0.5);
        const extBox = makeMesh(`screed_ext_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(extSpan, 0.36 * S, 0.44 * S, 0.024 * S, 2, 2.4)), matBody);
        extBox.position.set(extX, -0.31 * S, -1.48 * S);
        const endGate = makeMesh(`screed_endgate_${side}`, makeRoundedBox(0.06 * S, 0.46 * S, 0.78 * S, 0.014 * S, 2, 2.4), matFrame);
        endGate.position.set(sgn * (L.screedW * 0.5 + 0.02 * S), -0.30 * S, -1.36 * S);
        screedOff.add(extBox, endGate);

        makeStrutBetween(`screed_guide_rod_${side}`, [0, -0.18 * S, -1.48 * S], [extX, -0.18 * S, -1.48 * S], 0.024 * S, matChrome, { parent: screedOff });

        // Screed thickness adjuster crank & rear taillight
        makeStrutBetween(`crank_stem_${side}`, [sgn * 0.68 * S, -0.06 * S, -1.42 * S], [sgn * 0.68 * S, 0.24 * S, -1.42 * S], 0.020 * S, matChrome, { parent: screedOff });
        const crankWheel = makeMesh(`thickness_crank_${side}`, crankGeo, matFrame);
        crankWheel.rotation.x = Math.PI * 0.5;
        crankWheel.position.set(sgn * 0.68 * S, 0.24 * S, -1.42 * S);
        screedOff.add(crankWheel);

        const tailBox = makeMesh(`screed_taillight_box_${side}`, makeRoundedBox(0.16 * S, 0.10 * S, 0.08 * S, 0.014 * S, 2, 2.4), matFrame);
        tailBox.position.set(sgn * (mainScreedW * 0.42), -0.14 * S, -1.72 * S);
        const tailLens = makeMesh(`screed_taillight_lens_${side}`, makeRoundedBox(0.12 * S, 0.06 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tailLens.position.set(sgn * (mainScreedW * 0.42), -0.14 * S, -1.762 * S);
        screedOff.add(tailBox, tailLens);
    }
    crankGeo.dispose();

    const walkboard = makeMesh('screed_walkboard', makeRoundedBox(mainScreedW * 0.94, 0.055 * S, 0.34 * S, 0.012 * S, 1, 2.4), matFrame);
    walkboard.position.set(0, -0.36 * S, -1.82 * S);
    screedOff.add(walkboard);

    mountSurfaceDecal('decal_screed_rear', screedBody, decalRearChevron, [mainScreedW * 0.72, 0.22 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.02 * S]
    });

    // Asymmetric Rear Screed Control Box & Sonic Grade Sensor Mast (-X side)
    const screedCtrl = makeMesh('screed_side_ctrl', makeRoundedBox(0.24 * S, 0.30 * S, 0.16 * S, 0.02 * S, 2, 2.4), matFrame);
    screedCtrl.position.set(-(L.screedW * 0.5 - 0.14 * S), 0.18 * S, -1.56 * S);
    makeStrutBetween('screed_ctrl_post', [-(L.screedW * 0.5 - 0.14 * S), -0.14 * S, -1.52 * S], [-(L.screedW * 0.5 - 0.14 * S), 0.10 * S, -1.56 * S], 0.024 * S, matSteel, { parent: screedOff });
    const gradeMast = makeMesh('sonic_grade_sensor', makeRoundedBox(0.12 * S, 0.10 * S, 0.24 * S, 0.018 * S, 2, 2.4), matBody);
    gradeMast.position.set(-(L.screedW * 0.5 + 0.24 * S), -0.12 * S, -1.10 * S);
    makeStrutBetween('grade_sensor_arm', [-(L.screedW * 0.5), -0.12 * S, -1.26 * S], [-(L.screedW * 0.5 + 0.24 * S), -0.12 * S, -1.10 * S], 0.018 * S, matChrome, { parent: screedOff });
    screedOff.add(screedCtrl, gradeMast);

    // 8. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0.42 * S, L.deckFloorY + 0.38 * S, -0.90 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('exhaust_fx', chassisPivot, [0.74 * S, 2.66 * S, 0.18 * S], [0, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('screed_tool_mount', screedOff, [0, -0.06 * S, -1.72 * S], [0, Math.PI, 0], { accepts: ['tool'] });

    addCollider({
        name: 'col_paver_chassis', type: 'box', parentNode: chassisPivot,
        center: [0, 0.86 * S, -0.12 * S], halfExtents: [1.08 * S, 0.84 * S, 1.38 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_paver_hopper', type: 'box', parentNode: chassisPivot,
        center: [0, 0.82 * S, 1.34 * S], halfExtents: [1.16 * S, 0.54 * S, 0.90 * S], layer: 'vehicle'
    });
    addAutoCollider(screedOff, { name: 'col_paver_screed', type: 'box', parentNode: screedOff, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rSprocket.toFixed(4)),
            wheelbase: Number((L.trackFrontZ - L.trackRearZ).toFixed(4))
        }
    });
}