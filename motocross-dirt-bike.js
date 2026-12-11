// Asset: motocross_dirt_bike | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-Root Kinematic Tree
export const meta = {
    id: 'motocross_dirt_bike',
    name: 'Motocross Dirt Bike',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'steerable_forks'],
    sceneTags: ['vehicle', 'motorcycle', 'dirt_bike', 'motocross', 'racing', 'offroad'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'factory_orange', options: ['factory_orange', 'racing_crimson', 'forest_enduro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbase: { type: 'number', group: 'proportion', default: 1.46, min: 1.34, max: 1.58, step: 0.06 },
        hasEnduroKit: { type: 'boolean', group: 'structure', default: true },
        steerAngleDeg: { type: 'number', group: 'state', default: 0, min: -28, max: 28, step: 7 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Factory Orange', values: { colorway: 'factory_orange', accentColor: '', wheelbase: 1.46, hasEnduroKit: true, steerAngleDeg: 0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact MX Racer', values: { colorway: 'racing_crimson', accentColor: '', wheelbase: 1.34, hasEnduroKit: false, steerAngleDeg: 0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Enduro Turn', values: { colorway: 'factory_orange', accentColor: '', wheelbase: 1.58, hasEnduroKit: true, steerAngleDeg: 14, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Trail Enduro', values: { colorway: 'forest_enduro', accentColor: '#00E5FF', wheelbase: 1.52, hasEnduroKit: true, steerAngleDeg: -14, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Supercross', values: { colorway: 'racing_crimson', accentColor: '#FF9E2C', wheelbase: 1.40, hasEnduroKit: false, steerAngleDeg: 0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['motocross_rider_helm', 'dirt_track_ramp', 'racing_pit_tent', 'offroad_quad_atv'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['factory_orange', 'racing_crimson', 'forest_enduro'], 'factory_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbaseRaw = clamp(options.wheelbase, 1.34, 1.58, 1.46);
    const hasEnduroKit = options.hasEnduroKit !== undefined ? Boolean(options.hasEnduroKit) : true;
    const steerAngleDeg = clamp(options.steerAngleDeg, -28, 28, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbase: wheelbaseRaw, hasEnduroKit, steerAngleDeg, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        factory_orange: { body: '#F26419', secondary: '#EEF5FB', frame: '#B8C4D0', fork: '#D4A24C', rim: '#2A3038', hub: '#F26419', light: '#FFF4D6', plateBg: '#FFF6E5', plateInk: '#1D222B' },
        racing_crimson: { body: '#C93B4B', secondary: '#EEF5FB', frame: '#C2CDD8', fork: '#D4A24C', rim: '#242932', hub: '#C93B4B', light: '#FF9E2C', plateBg: '#FFF6E5', plateInk: '#1D222B' },
        forest_enduro: { body: '#3B8C5A', secondary: '#262C36', frame: '#98A4B2', fork: '#C99A44', rim: '#232830', hub: '#D4A24C', light: '#00E5FF', plateBg: '#EEF5FB', plateInk: '#1B222A' }
    };
    const pal = PALETTES[colorway] || PALETTES.factory_orange;
    const lightHex = resolveHex(accentColor, pal.light);
    const steerRad = THREE.MathUtils.degToRad(steerAngleDeg);

    const wb = wheelbaseRaw * S;
    const fAxleZ = wb * 0.5;
    const rAxleZ = -wb * 0.5;
    const L = strictLayout({
        S,
        wheelbase: wb,
        rFrontWheel: 0.34 * S,
        rRearWheel: 0.32 * S,
        frontTireW: 0.105 * S,
        rearTireW: 0.135 * S,
        frontAxleZ: fAxleZ,
        rearAxleZ: rAxleZ,
        headTubeZ: fAxleZ - 0.30 * S,
        headTubeY: 0.96 * S,
        forkHalfX: 0.115 * S,
        swingarmPivotY: 0.44 * S,
        swingarmPivotZ: -0.18 * S,
        seatY: 0.90 * S,
        cradleY: 0.34 * S,
        frameHalfX: 0.11 * S,
        barHalfW: 0.39 * S,
        rForkUpper: 0.027 * S,
        rForkLower: 0.021 * S,
        rHub: 0.055 * S,
        rExhaust: 0.021 * S
    });

    const matBody = makeMat('mat_bike_body', 'primary_surface', {
        color: pal.body, roughness: 0.24, metalness: 0.10, hdrClearcoat: 0.72, weathering: roleProfile.weatheringPreset
    });
    const matSecondary = makeMat('mat_bike_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.45
    });
    const matSeat = makeMat('mat_bike_seat', 'cloth_accent', {
        color: '#252A33', roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matFrame = makeMat('mat_bike_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matEngine = makeMat('mat_bike_engine', 'metal_hardware', {
        color: '#464E59', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
    });
    const matChrome = makeMat('mat_bike_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matForkGold = makeMat('mat_bike_fork_gold', 'metal_hardware', {
        color: pal.fork, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkTrim = makeMat('mat_bike_dark_trim', 'secondary_trim', {
        color: '#232730', roughness: 0.74, metalness: 0.05, microKind: 'knurled_grip'
    });
    const matExhaust = makeMat('mat_bike_exhaust', 'metal_hardware', {
        color: '#9BA4AE', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTire = makeMat('mat_bike_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_bike_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matHub = makeMat('mat_bike_hub', 'primary_surface', {
        color: pal.hub, roughness: 0.24, metalness: 0.44, hdrMetalness: 0.78, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_bike_rotor', 'metal_hardware', {
        color: '#7A838F', roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matSpoke = makeMat('mat_bike_spoke', 'metal_hardware', {
        color: '#C6D0DA', roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matHeadlight = makeMat('mat_bike_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_bike_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const matRacePlateDecal = makeCanvasDecal('mat_bike_plate_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.plateBg;
        ctx.beginPath();
        ctx.roundRect(24, 24, w - 48, h - 48, 64);
        ctx.fill();
        ctx.strokeStyle = pal.body;
        ctx.lineWidth = 24;
        ctx.stroke();
        ctx.fillStyle = pal.plateInk;
        ctx.font = '900 250px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('47', w * 0.5, h * 0.54, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.04 });

    const matShroudStripeDecal = makeCanvasDecal('mat_bike_shroud_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.secondary;
        ctx.beginPath();
        ctx.moveTo(40, h * 0.24);
        ctx.lineTo(w - 50, h * 0.12);
        ctx.lineTo(w - 90, h * 0.42);
        ctx.lineTo(40, h * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1E232B';
        ctx.font = '800 96px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MX-450', w * 0.5, h * 0.33, w * 0.76);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.factory_orange;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_bike_body) matByName.mat_bike_body.color.set(p.body);
        if (matByName.mat_bike_secondary) matByName.mat_bike_secondary.color.set(p.secondary);
        if (matByName.mat_bike_frame) matByName.mat_bike_frame.color.set(p.frame);
        if (matByName.mat_bike_fork_gold) matByName.mat_bike_fork_gold.color.set(p.fork);
        if (matByName.mat_bike_rim) matByName.mat_bike_rim.color.set(p.rim);
        if (matByName.mat_bike_hub) matByName.mat_bike_hub.color.set(p.hub);
        if (matByName.mat_bike_headlight) {
            matByName.mat_bike_headlight.color.set(lx);
            setDayEmissive(matByName.mat_bike_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_bike_headlight, lx, 1.55);
        }
    });

    const buildKnobbyWheel = (prefix, parentPivot, rWheel, tireW, isRear) => {
        const grp = makeGroup(`${prefix}_grp`);
        parentPivot.add(grp);
        const rRimOuter = rWheel * 0.70;
        const rRimInner = rWheel * 0.61;
        const halfW = tireW * 0.5;
        const treadH = 0.018 * S;
        const rCarcass = rWheel - treadH;

        const tireGeo = makeLatheProfile([
            [rRimOuter - 0.008 * S, -halfW * 0.78],
            [rCarcass * 0.91, -halfW],
            [rCarcass, -halfW * 0.58],
            [rCarcass, halfW * 0.58],
            [rCarcass * 0.91, halfW],
            [rRimOuter - 0.008 * S, halfW * 0.78],
            [rRimInner, halfW * 0.62],
            [rRimInner, -halfW * 0.62],
            [rRimOuter - 0.008 * S, -halfW * 0.78]
        ], lodSeg(22, 14));
        tireGeo.rotateZ(Math.PI * 0.5);
        grp.add(makeMesh(`${prefix}_tire`, tireGeo, matTire));
        tireGeo.dispose();

        const rimGeo = makeLatheProfile([
            [rRimInner - 0.012 * S, -halfW * 0.64],
            [rRimOuter, -halfW * 0.68],
            [rRimOuter, halfW * 0.68],
            [rRimInner - 0.012 * S, halfW * 0.64],
            [rRimInner - 0.012 * S, -halfW * 0.64]
        ], lodSeg(20, 12));
        rimGeo.rotateZ(Math.PI * 0.5);
        grp.add(makeMesh(`${prefix}_rim`, rimGeo, matRim));
        rimGeo.dispose();

        const hubGeo = makeLatheProfile([
            [0, -halfW * 1.15],
            [L.rHub, -halfW * 1.15],
            [L.rHub, -halfW * 0.62],
            [L.rHub * 0.74, -halfW * 0.45],
            [L.rHub * 0.74, halfW * 0.45],
            [L.rHub, halfW * 0.62],
            [L.rHub, halfW * 1.15],
            [0, halfW * 1.15]
        ], lodSeg(14, 10));
        hubGeo.rotateZ(Math.PI * 0.5);
        grp.add(makeMesh(`${prefix}_hub`, hubGeo, matHub));
        hubGeo.dispose();

        const lugGeo = makeRoundedBox(tireW * 0.72, treadH * 1.45, 0.036 * S, 0.005 * S, 1, 2.2);
        const lugCount = 14;
        for (let i = 0; i < lugCount; i++) {
            const ang = (i / lugCount) * Math.PI * 2;
            const lug = makeMesh(`${prefix}_lug_${i}`, lugGeo, matTire);
            const rMid = rCarcass + treadH * 0.25;
            lug.position.set(0, Math.cos(ang) * rMid, Math.sin(ang) * rMid);
            lug.rotation.x = ang;
            grp.add(lug);
        }
        lugGeo.dispose();

        const spokeCount = 8;
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const sgnX = i % 2 === 0 ? 1 : -1;
            const pA = [sgnX * halfW * 0.75, Math.cos(ang) * (L.rHub * 0.84), Math.sin(ang) * (L.rHub * 0.84)];
            const pB = [0, Math.cos(ang + 0.22) * rRimInner, Math.sin(ang + 0.22) * rRimInner];
            makeStrutBetween(`${prefix}_spoke_${i}`, pA, pB, 0.0055 * S, matSpoke, { embed: 0.012 * S, radialSeg: 6, parent: grp });
        }

        const rRotor = rWheel * 0.42;
        const rotorGeo = makeLatheProfile([
            [0, -0.006 * S], [rRotor, -0.006 * S], [rRotor, 0.006 * S], [0, 0.006 * S]
        ], lodSeg(16, 10));
        rotorGeo.rotateZ(Math.PI * 0.5);
        const rotorX = isRear ? -(halfW + 0.016 * S) : (halfW + 0.014 * S);
        const rotor = makeMesh(`${prefix}_brake_rotor`, rotorGeo, matRotor);
        rotor.position.set(rotorX, 0, 0);
        grp.add(rotor);
        rotorGeo.dispose();

        if (isRear) {
            const rSprocket = rWheel * 0.46;
            const sprocketGeo = makeLatheProfile([
                [0, -0.008 * S], [rSprocket, -0.008 * S], [rSprocket, 0.008 * S], [0, 0.008 * S]
            ], lodSeg(16, 10));
            sprocketGeo.rotateZ(Math.PI * 0.5);
            const sprocket = makeMesh(`${prefix}_sprocket`, sprocketGeo, matForkGold);
            sprocket.position.set(halfW + 0.018 * S, 0, 0);
            grp.add(sprocket);
            sprocketGeo.dispose();
        }
    };

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-18, 18] }
    }));

    const rakeDy = L.rFrontWheel - L.headTubeY;
    const rakeDz = L.frontAxleZ - L.headTubeZ;
    const rakeRad = Math.atan2(rakeDz, -rakeDy);

    const headTubeGeo = makeLatheProfile([
        [0, -0.085 * S], [0.036 * S, -0.085 * S], [0.036 * S, 0.085 * S], [0, 0.085 * S]
    ], lodSeg(14, 10));
    const headTube = markNamedPart(makeMesh('steering_head_tube', headTubeGeo, matFrame));
    headTube.position.set(0, L.headTubeY, L.headTubeZ);
    headTube.rotation.x = -rakeRad;
    chassisPivot.add(headTube);
    headTubeGeo.dispose();

    const cradleFrontPos = [0, L.cradleY + 0.04 * S, 0.28 * S];
    makeStrutBetween('frame_downtube', [0, L.headTubeY - 0.05 * S, L.headTubeZ - 0.02 * S], cradleFrontPos, 0.024 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const spTop = [sgn * 0.03 * S, L.headTubeY + 0.02 * S, L.headTubeZ - 0.02 * S];
        const spMid = [sgn * L.frameHalfX, 0.72 * S, 0.02 * S];
        const spPivot = [sgn * L.frameHalfX, L.swingarmPivotY, L.swingarmPivotZ];
        const crRear = [sgn * (L.frameHalfX * 0.92), L.cradleY, L.swingarmPivotZ];
        const subRear = [sgn * 0.085 * S, 0.84 * S, -0.64 * S];

        makeStrutBetween(`frame_spar_upper_${side}`, spTop, spMid, 0.024 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });
        makeStrutBetween(`frame_spar_lower_${side}`, spMid, spPivot, 0.026 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });
        makeStrutBetween(`frame_cradle_${side}`, cradleFrontPos, crRear, 0.019 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });
        makeStrutBetween(`frame_pivot_post_${side}`, crRear, spPivot, 0.022 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });
        makeStrutBetween(`frame_sub_upper_${side}`, spMid, subRear, 0.015 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });
        makeStrutBetween(`frame_sub_lower_${side}`, spPivot, subRear, 0.014 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });

        const peg = makeMesh(`footpeg_${side}`, makeRoundedBox(0.095 * S, 0.022 * S, 0.044 * S, 0.005 * S, 1, 2.2), matChrome);
        peg.position.set(sgn * (L.frameHalfX + 0.068 * S), L.cradleY + 0.02 * S, L.swingarmPivotZ + 0.04 * S);
        chassisPivot.add(peg);
    }
    makeStrutBetween('frame_cross_sub', [-0.085 * S, 0.84 * S, -0.64 * S], [0.085 * S, 0.84 * S, -0.64 * S], 0.015 * S, matFrame, { embed: 0.015 * S, radialSeg: 8, parent: chassisPivot });

    const crankcase = markNamedPart(makeMesh('engine_crankcase', bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.20 * S, 0.28 * S, 0.032 * S, 2, 2.3)), matEngine));
    crankcase.position.set(0, 0.45 * S, 0.03 * S);
    const cylinder = makeMesh('engine_cylinder', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.19 * S, 0.155 * S, 0.022 * S, 2, 2.4)), matEngine);
    cylinder.position.set(0, 0.62 * S, 0.11 * S);
    cylinder.rotation.x = 0.24;
    const cylHead = makeMesh('engine_cylinder_head', bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.075 * S, 0.18 * S, 0.018 * S, 2, 2.5)), matFrame);
    cylHead.position.set(0, 0.73 * S, 0.14 * S);
    cylHead.rotation.x = 0.24;
    chassisPivot.add(crankcase, cylinder, cylHead);

    const coverGeo = makeLatheProfile([
        [0, 0], [0.082 * S, 0], [0.082 * S, 0.028 * S], [0.068 * S, 0.042 * S], [0, 0.042 * S]
    ], lodSeg(14, 10));
    const clutchCover = makeMesh('engine_clutch_cover', coverGeo, matDarkTrim);
    clutchCover.rotation.z = Math.PI * 0.5;
    clutchCover.position.set(-0.095 * S, 0.44 * S, 0.05 * S);
    const statorCover = makeMesh('engine_stator_cover', coverGeo, matDarkTrim);
    statorCover.rotation.z = -Math.PI * 0.5;
    statorCover.position.set(0.095 * S, 0.44 * S, 0.01 * S);
    chassisPivot.add(clutchCover, statorCover);
    coverGeo.dispose();

    const finGeo = makeRoundedBox(0.17 * S, 0.012 * S, 0.175 * S, 0.004 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`engine_fin_${i}`, finGeo, matFrame);
        fin.position.set(0, (0.57 + i * 0.042) * S, (0.098 + i * 0.01) * S);
        fin.rotation.x = 0.24;
        chassisPivot.add(fin);
    }
    finGeo.dispose();

    const fuelTank = markNamedPart(makeMesh('fuel_tank', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.17 * S, 0.34 * S, 0.045 * S, 2, 2.4, 0.84)), matBody));
    fuelTank.position.set(0, 0.88 * S, 0.16 * S);
    fuelTank.rotation.x = -0.18;
    const capGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.024 * S], [0.026 * S, 0.028 * S], [0, 0.028 * S]], 12);
    const fuelCap = makeMesh('fuel_cap', capGeo, matDarkTrim);
    fuelCap.position.set(0, 0.975 * S, 0.22 * S);
    fuelCap.rotation.x = -0.18;
    chassisPivot.add(fuelTank, fuelCap);
    capGeo.dispose();

    const seatMain = markNamedPart(makeMesh('motocross_seat', bakeConvexEdgeHighlight(makeRoundedBox(0.195 * S, 0.105 * S, 0.62 * S, 0.034 * S, 2, 2.4)), matSeat));
    seatMain.position.set(0, L.seatY - 0.01 * S, -0.22 * S);
    seatMain.rotation.x = -0.05;
    const seatRise = makeMesh('seat_front_rise', bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.09 * S, 0.18 * S, 0.028 * S, 2, 2.4)), matSeat);
    seatRise.position.set(0, L.seatY + 0.025 * S, 0.08 * S);
    seatRise.rotation.x = -0.34;
    chassisPivot.add(seatMain, seatRise);

    const shroudPts = [
        [0.42 * S, 0.94 * S],
        [0.48 * S, 0.72 * S],
        [0.24 * S, 0.64 * S],
        [0.02 * S, 0.74 * S],
        [0.14 * S, 0.92 * S]
    ];
    const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shroudPts, 0.032 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2 }));
    const sidePlatePts = [
        [-0.14 * S, 0.85 * S],
        [-0.56 * S, 0.89 * S],
        [-0.72 * S, 0.76 * S],
        [-0.44 * S, 0.66 * S],
        [-0.12 * S, 0.71 * S]
    ];
    const sidePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sidePlatePts, 0.026 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.02 * S, bevelSegments: 2 }));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rad = makeMesh(`radiator_${side}`, makeRecessedPanel(0.055 * S, 0.20 * S, 0.12 * S, 0.012 * S, 0.024 * S, 0.005 * S, { upAxis: '+z' }), matFrame);
        rad.position.set(sgn * 0.135 * S, 0.75 * S, 0.28 * S);
        chassisPivot.add(rad);

        const shroud = makeMesh(`radiator_shroud_${side}`, shroudGeo, matBody);
        shroud.position.set(sgn * 0.165 * S, 0, 0);
        chassisPivot.add(shroud);
        mountSurfaceDecal(`shroud_decal_${side}`, shroud, matShroudStripeDecal, [0.24 * S, 0.12 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
        });

        const plate = makeMesh(`side_number_plate_${side}`, sidePlateGeo, matSecondary);
        plate.position.set(sgn * 0.125 * S, 0, 0);
        chassisPivot.add(plate);
        mountSurfaceDecal(`side_plate_decal_${side}`, plate, matRacePlateDecal, [0.16 * S, 0.14 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
        });
    }
    shroudGeo.dispose();
    sidePlateGeo.dispose();

    const rearFenderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.56 * S, 0.014 * S, 2, 2.4, 0.76));
    const rearFender = markNamedPart(makeMesh('rear_fender', rearFenderGeo, matBody));
    rearFender.position.set(0, 0.89 * S, -0.74 * S);
    rearFender.rotation.x = 0.24;
    chassisPivot.add(rearFender);
    rearFenderGeo.dispose();

    const tailBezel = makeMesh('taillight_bezel', makeRoundedBox(0.095 * S, 0.036 * S, 0.05 * S, 0.008 * S, 1, 2.4), matDarkTrim);
    tailBezel.position.set(0, 0.945 * S, -1.00 * S);
    tailBezel.rotation.x = 0.24;
    const tailLens = makeMesh('taillight_lens', makeRoundedBox(0.078 * S, 0.022 * S, 0.02 * S, 0.005 * S, 1, 2.4), matTailLight, false);
    tailLens.position.set(0, 0.945 * S, -1.022 * S);
    tailLens.rotation.x = 0.24;
    chassisPivot.add(tailBezel, tailLens);

    const headerPts = [
        [0, 0.65 * S, 0.19 * S],
        [-0.09 * S, 0.63 * S, 0.26 * S],
        [-0.165 * S, 0.54 * S, 0.20 * S],
        [-0.175 * S, 0.52 * S, -0.06 * S],
        [-0.165 * S, 0.66 * S, -0.34 * S],
        [-0.175 * S, 0.74 * S, -0.48 * S]
    ];
    const headerGeo = makeTaperedTube(headerPts, L.rExhaust, lodSeg(20, 14), lodSeg(10, 8));
    chassisPivot.add(markNamedPart(makeMesh('exhaust_header', headerGeo, matExhaust)));
    headerGeo.dispose();

    const mufflerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.115 * S, 0.38 * S, 0.026 * S, 2, 2.4));
    const muffler = markNamedPart(makeMesh('exhaust_muffler', mufflerGeo, matExhaust));
    muffler.position.set(-0.175 * S, 0.80 * S, -0.64 * S);
    muffler.rotation.x = 0.24;
    const mufflerTipGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.026 * S, 0.045 * S], [0.018 * S, 0.045 * S], [0, 0.03 * S]], 10);
    mufflerTipGeo.rotateX(-Math.PI * 0.5);
    const mufflerTip = makeMesh('exhaust_muffler_tip', mufflerTipGeo, matDarkTrim);
    mufflerTip.position.set(-0.175 * S, 0.848 * S, -0.835 * S);
    mufflerTip.rotation.x = 0.24;
    chassisPivot.add(muffler, mufflerTip);
    mufflerGeo.dispose();
    mufflerTipGeo.dispose();

    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [L.frameHalfX + 0.015 * S, L.cradleY, L.swingarmPivotZ - 0.02 * S], {
        role: 'kickstand', axes: ['z'], limitsDeg: { z: [-55, 0] }
    }));
    const kickstandOffset = makeOffsetGroup(kickstandPivot, 'kickstand_offset', { rot: [0.22, 0.12, 0] });
    makeStrutBetween('kickstand_leg', [0, 0, 0], [0.03 * S, -0.05 * S, -0.28 * S], 0.012 * S, matDarkTrim, { embed: 0.01 * S, radialSeg: 8, parent: kickstandOffset });
    const kickFoot = makeMesh('kickstand_foot', makeRoundedBox(0.038 * S, 0.014 * S, 0.048 * S, 0.004 * S, 1, 2.2), matDarkTrim);
    kickFoot.position.set(0.03 * S, -0.05 * S, -0.29 * S);
    kickstandOffset.add(kickFoot);

    const swingarmPivot = markNamedPart(mountPivotAtLocal('swingarm_pivot', chassisPivot, [0, L.swingarmPivotY, L.swingarmPivotZ], {
        role: 'rear_swingarm', axes: ['x'], limitsDeg: { x: [-14, 14] }
    }));
    const rAxleLocalY = L.rRearWheel - L.swingarmPivotY;
    const rAxleLocalZ = L.rearAxleZ - L.swingarmPivotZ;
    const swingCross = makeMesh('swingarm_cross_beam', makeRoundedBox(0.24 * S, 0.068 * S, 0.10 * S, 0.014 * S, 2, 2.3), matFrame);
    swingCross.position.set(0, 0, -0.04 * S);
    swingarmPivot.add(swingCross);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(`swingarm_arm_${side}`, [sgn * 0.108 * S, 0, -0.03 * S], [sgn * 0.118 * S, rAxleLocalY, rAxleLocalZ], [0.028 * S, 0.022 * S], matFrame, { embed: 0.02 * S, radialSeg: 8, parent: swingarmPivot });
    }
    makeStrutBetween('rear_axle_shaft', [-0.125 * S, rAxleLocalY, rAxleLocalZ], [0.125 * S, rAxleLocalY, rAxleLocalZ], 0.016 * S, matChrome, { embed: 0.01 * S, radialSeg: 8, parent: swingarmPivot });
    makeStrutBetween('drive_chain_upper', [0.095 * S, 0.03 * S, 0.02 * S], [0.088 * S, rAxleLocalY + 0.12 * S, rAxleLocalZ], 0.009 * S, matDarkTrim, { embed: 0.01 * S, radialSeg: 6, parent: swingarmPivot });
    makeStrutBetween('drive_chain_lower', [0.095 * S, -0.04 * S, 0.02 * S], [0.088 * S, rAxleLocalY - 0.12 * S, rAxleLocalZ], 0.009 * S, matDarkTrim, { embed: 0.01 * S, radialSeg: 6, parent: swingarmPivot });

    buildTelescopingPiston(
        'rear_monoshock',
        chassisPivot, [0, 0.72 * S, -0.22 * S],
        swingarmPivot, [0, 0.04 * S, -0.16 * S],
        [0.028 * S, 0.015 * S],
        { cylinder: matBody, rod: matChrome },
        { maxStrokeRatio: 1.6 }
    );

    const wheelRearPivot = markNamedPart(mountPivotAtLocal('wheel_rear_pivot', swingarmPivot, [0, rAxleLocalY, rAxleLocalZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildKnobbyWheel('wheel_rear', wheelRearPivot, L.rRearWheel, L.rearTireW, true);

    const rearCaliper = makeMesh('rear_brake_caliper', makeRoundedBox(0.036 * S, 0.056 * S, 0.068 * S, 0.008 * S, 1, 2.3), matForkGold);
    rearCaliper.position.set(-0.088 * S, rAxleLocalY + 0.095 * S, rAxleLocalZ + 0.03 * S);
    swingarmPivot.add(rearCaliper);

    const steerFrontPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.headTubeY, L.headTubeZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
    }));
    const steerOffset = makeOffsetGroup(steerFrontPivot, 'steer_front_offset', { rot: [0, steerRad, 0] });

    const fAxleLocalY = L.rFrontWheel - L.headTubeY;
    const fAxleLocalZ = L.frontAxleZ - L.headTubeZ;
    const forkLen = Math.hypot(fAxleLocalY, fAxleLocalZ);
    const forkDirY = fAxleLocalY / forkLen;
    const forkDirZ = fAxleLocalZ / forkLen;

    const topClampY = 0.085 * S;
    const topClampZ = -topClampY * (forkDirZ / -forkDirY);
    const lowClampY = -0.095 * S;
    const lowClampZ = -lowClampY * (forkDirZ / -forkDirY);

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.forkHalfX * 2.45, 0.028 * S, 0.085 * S, 0.008 * S, 2, 2.4));
    const topClamp = makeMesh('triple_clamp_upper', clampGeo, matHub);
    topClamp.position.set(0, topClampY, topClampZ);
    topClamp.rotation.x = -rakeRad;
    const lowClamp = makeMesh('triple_clamp_lower', clampGeo, matHub);
    lowClamp.position.set(0, lowClampY, lowClampZ);
    lowClamp.rotation.x = -rakeRad;
    steerOffset.add(topClamp, lowClamp);
    clampGeo.dispose();

    const forkMidT = 0.62;
    const forkMidY = topClampY + (fAxleLocalY - topClampY) * forkMidT;
    const forkMidZ = topClampZ + (fAxleLocalZ - topClampZ) * forkMidT;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const xF = sgn * L.forkHalfX;
        makeStrutBetween(`fork_upper_${side}`, [xF, topClampY + 0.02 * S, topClampZ - 0.01 * S], [xF, forkMidY, forkMidZ], L.rForkUpper, matForkGold, { embed: 0.015 * S, radialSeg: 10, parent: steerOffset });
        makeStrutBetween(`fork_lower_${side}`, [xF, forkMidY + 0.04 * S, forkMidZ - 0.02 * S], [xF, fAxleLocalY, fAxleLocalZ], L.rForkLower, matChrome, { embed: 0.015 * S, radialSeg: 10, parent: steerOffset });

        const lug = makeMesh(`fork_axle_lug_${side}`, makeRoundedBox(0.042 * S, 0.072 * S, 0.056 * S, 0.010 * S, 1, 2.3), matFrame);
        lug.position.set(xF, fAxleLocalY, fAxleLocalZ);
        steerOffset.add(lug);

        const riser = makeMesh(`bar_riser_${side}`, makeRoundedBox(0.026 * S, 0.055 * S, 0.032 * S, 0.006 * S, 1, 2.3), matFrame);
        riser.position.set(sgn * 0.055 * S, topClampY + 0.038 * S, topClampZ - 0.01 * S);
        steerOffset.add(riser);
    }
    makeStrutBetween('front_axle_shaft', [-L.forkHalfX, fAxleLocalY, fAxleLocalZ], [L.forkHalfX, fAxleLocalY, fAxleLocalZ], 0.015 * S, matChrome, { embed: 0.01 * S, radialSeg: 8, parent: steerOffset });

    const frontCaliper = makeMesh('front_brake_caliper', makeRoundedBox(0.036 * S, 0.068 * S, 0.062 * S, 0.008 * S, 1, 2.3), matForkGold);
    frontCaliper.position.set(0.082 * S, fAxleLocalY + 0.08 * S, fAxleLocalZ - 0.075 * S);
    steerOffset.add(frontCaliper);

    const frontFenderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.034 * S, 0.54 * S, 0.014 * S, 2, 2.4, 0.78));
    const frontFender = markNamedPart(makeMesh('front_fender', frontFenderGeo, matBody));
    frontFender.position.set(0, lowClampY - 0.035 * S, lowClampZ + 0.24 * S);
    frontFender.rotation.x = -0.08;
    steerOffset.add(frontFender);
    frontFenderGeo.dispose();

    const frontPlate = markNamedPart(makeMesh('front_number_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.23 * S, 0.042 * S, 0.016 * S, 2, 2.4)), matSecondary));
    frontPlate.position.set(0, 0.02 * S, 0.065 * S);
    frontPlate.rotation.x = -rakeRad * 0.85;
    steerOffset.add(frontPlate);
    mountSurfaceDecal('front_plate_decal', frontPlate, matRacePlateDecal, [0.15 * S, 0.14 * S], {
        face: '+z', offsetUV: [0, 0.022 * S], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: steerOffset
    });

    const hlBezel = makeMesh('headlight_bezel', makeRecessedPanel(0.13 * S, 0.068 * S, 0.045 * S, 0.012 * S, 0.022 * S, 0.005 * S), matDarkTrim);
    hlBezel.position.set(0, -0.055 * S, 0.105 * S);
    hlBezel.rotation.x = -rakeRad * 0.5;
    const hlLens = makeMesh('headlight_lens', makeRoundedBox(0.102 * S, 0.042 * S, 0.018 * S, 0.006 * S, 1, 2.5), matHeadlight, false);
    hlLens.position.set(0, -0.055 * S, 0.122 * S);
    hlLens.rotation.x = -rakeRad * 0.5;
    steerOffset.add(hlBezel, hlLens);

    const barY = topClampY + 0.072 * S;
    const barZ = topClampZ - 0.015 * S;
    const barPts = [
        [-L.barHalfW, barY + 0.045 * S, barZ - 0.075 * S],
        [-L.barHalfW * 0.52, barY + 0.042 * S, barZ - 0.032 * S],
        [-0.08 * S, barY, barZ],
        [0.08 * S, barY, barZ],
        [L.barHalfW * 0.52, barY + 0.042 * S, barZ - 0.032 * S],
        [L.barHalfW, barY + 0.045 * S, barZ - 0.075 * S]
    ];
    const barGeo = makeTaperedTube(barPts, 0.0135 * S, lodSeg(18, 12), 8);
    steerOffset.add(markNamedPart(makeMesh('handlebar_tube', barGeo, matChrome)));
    barGeo.dispose();

    const barPad = makeMesh('handlebar_pad', makeRoundedBox(0.16 * S, 0.044 * S, 0.048 * S, 0.014 * S, 2, 2.3), matBody);
    barPad.position.set(0, barY + 0.046 * S, barZ - 0.025 * S);
    steerOffset.add(barPad);

    const gripGeo = makeLatheProfile([[0, -0.062 * S], [0.019 * S, -0.062 * S], [0.019 * S, 0.062 * S], [0, 0.062 * S]], 10);
    gripGeo.rotateZ(Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const grip = makeMesh(`handlebar_grip_${side}`, gripGeo, matDarkTrim);
        grip.position.set(sgn * (L.barHalfW - 0.055 * S), barY + 0.045 * S, barZ - 0.068 * S);
        grip.rotation.y = sgn * 0.22;
        steerOffset.add(grip);

        const lever = makeMesh(`bar_lever_${side}`, makeRoundedBox(0.095 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.2), matChrome);
        lever.position.set(sgn * (L.barHalfW - 0.11 * S), barY + 0.042 * S, barZ - 0.012 * S);
        lever.rotation.y = sgn * 0.28;
        steerOffset.add(lever);
    }
    gripGeo.dispose();

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', steerOffset, [0, fAxleLocalY, fAxleLocalZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildKnobbyWheel('wheel_front', wheelFrontPivot, L.rFrontWheel, L.frontTireW, false);

    if (hasEnduroKit) {
        const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.078 * S, 0.036 * S, 0.012 * S, 2, 2.3));
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const guard = makeMesh(`handguard_${side}`, guardGeo, matBody);
            guard.position.set(sgn * (L.barHalfW - 0.04 * S), barY + 0.046 * S, barZ + 0.018 * S);
            guard.rotation.y = sgn * 0.25;
            steerOffset.add(guard);

            const auxPod = makeMesh(`aux_trail_pod_${side}`, makeRoundedBox(0.048 * S, 0.042 * S, 0.052 * S, 0.008 * S, 1, 2.4), matDarkTrim);
            auxPod.position.set(sgn * 0.135 * S, -0.025 * S, 0.075 * S);
            const auxLens = makeMesh(`aux_trail_lens_${side}`, makeRoundedBox(0.034 * S, 0.028 * S, 0.012 * S, 0.004 * S, 1, 2.4), matHeadlight, false);
            auxLens.position.set(sgn * 0.135 * S, -0.025 * S, 0.102 * S);
            steerOffset.add(auxPod, auxLens);
        }
        guardGeo.dispose();

        const skidPlate = markNamedPart(makeMesh('enduro_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.032 * S, 0.42 * S, 0.010 * S, 2, 2.4)), matFrame));
        skidPlate.position.set(0, L.cradleY - 0.022 * S, 0.04 * S);
        const skidLip = makeMesh('enduro_skid_lip', makeRoundedBox(0.22 * S, 0.026 * S, 0.14 * S, 0.008 * S, 1, 2.4), matFrame);
        skidLip.position.set(0, L.cradleY + 0.035 * S, 0.28 * S);
        skidLip.rotation.x = -0.68;
        chassisPivot.add(skidPlate, skidLip);

        const tailRack = markNamedPart(makeMesh('enduro_tail_rack', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.024 * S, 0.24 * S, 0.008 * S, 2, 2.4)), matDarkTrim));
        tailRack.position.set(0, 0.94 * S, -0.69 * S);
        tailRack.rotation.x = 0.20;
        const toolBag = makeMesh('enduro_tool_pouch', bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.078 * S, 0.16 * S, 0.020 * S, 2, 2.4)), matSeat);
        toolBag.position.set(0, 0.985 * S, -0.68 * S);
        toolBag.rotation.x = 0.20;
        chassisPivot.add(tailRack, toolBag);
    }

    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.045 * S, -0.18 * S], [0, 0, 0], { accepts: ['character_driver', 'character_rider'] });
    addSocket('thruster_fx', chassisPivot, [-0.175 * S, 0.855 * S, -0.86 * S], [0.24, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_dirt_bike_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(steerFrontPivot, { name: 'col_dirt_bike_forks', type: 'box', parentNode: steerFrontPivot, layer: 'vehicle' });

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
            wheelRadius: Number(L.rRearWheel.toFixed(4)),
            wheelbase: Number(L.wheelbase.toFixed(4))
        }
    });
}