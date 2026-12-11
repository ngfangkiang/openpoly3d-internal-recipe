// Asset: rocket_hoverbike | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Hero-Stylized Sci-Fi Hoverbike
// Single-root chassis_pivot with steerable yoke, vectoring thrusters, telescoping airbrake & optional turbo pods.

export const meta = {
    id: 'rocket_hoverbike',
    name: 'Rocket Hoverbike',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'high_speed_hover', 'boost_thrusters'],
    sceneTags: ['vehicle', 'hoverbike', 'rocket', 'racer', 'scifi', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nova_crimson', options: ['nova_crimson', 'cobalt_interceptor', 'desert_wasp'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 2.85, min: 2.55, max: 3.15, step: 0.15 },
        hasTurboPods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nova Racer', values: { colorway: 'nova_crimson', accentColor: '', chassisLength: 2.85, hasTurboPods: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sprint', values: { colorway: 'cobalt_interceptor', accentColor: '', chassisLength: 2.55, hasTurboPods: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Boost Open', values: { colorway: 'nova_crimson', accentColor: '', chassisLength: 3.15, hasTurboPods: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Interceptor', values: { colorway: 'cobalt_interceptor', accentColor: '#00E5FF', chassisLength: 3.0, hasTurboPods: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Stunt Bike', values: { colorway: 'desert_wasp', accentColor: '#FF9E2C', chassisLength: 2.7, hasTurboPods: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hover_boost_gate', 'pit_crew_mech_drone', 'cyber_racer_helmet', 'neon_track_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLoftSurface, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nova_crimson', 'cobalt_interceptor', 'desert_wasp'], 'nova_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 2.55, 3.15, 2.85);
    const hasTurboPods = options.hasTurboPods !== undefined ? Boolean(options.hasTurboPods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasTurboPods, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nova_crimson: { body: '#C93B4B', trim: '#252A34', metal: '#B8C4D0', brass: '#D4A24C', leather: '#3C281E', core: '#00E5FF', stripe: '#FFF6E5' },
        cobalt_interceptor: { body: '#2F6FD6', trim: '#1E232C', metal: '#C2CDD8', brass: '#D4A24C', leather: '#282C34', core: '#00E5FF', stripe: '#EEF5FB' },
        desert_wasp: { body: '#E09F3E', trim: '#2C2825', metal: '#A8B2BC', brass: '#C97B36', leather: '#5A3A22', core: '#FF9E2C', stripe: '#252A34' }
    };
    const pal = PALETTES[colorway] || PALETTES.nova_crimson;
    const coreHex = resolveHex(accentColor, pal.core);

    const len = chassisLength * S;
    const halfL = len * 0.5;
    const L = strictLayout({
        S,
        len,
        halfL,
        skidHalfX: 0.32 * S,
        skidY: 0.032 * S,
        bellyY: 0.34 * S,
        frontPodZ: halfL * 0.52,
        rearPodZ: -halfL * 0.44,
        rRepulsor: 0.21 * S,
        seatY: 0.76 * S,
        seatZ: -0.22 * S,
        steerY: 0.84 * S,
        steerZ: halfL * 0.30,
        engineY: 0.58 * S,
        engineZ: -halfL * 0.68,
        rMainNozzle: 0.17 * S,
        rAuxNozzle: 0.095 * S,
        auxX: 0.28 * S,
        airbrakeY: 0.81 * S,
        airbrakeZ: -halfL * 0.54,
        podX: 0.56 * S,
        podY: 0.52 * S,
        podZ: -0.24 * S,
        rPod: 0.135 * S,
        rGrip: 0.024 * S,
        hasTurboPods
    });

    const sHull = [
        [0.0, 1.0],
        [-0.58, 0.86],
        [-0.96, 0.32],
        [-1.0, -0.22],
        [-0.68, -0.82],
        [0.0, -1.0],
        [0.68, -0.82],
        [1.0, -0.22],
        [0.96, 0.32],
        [0.58, 0.86]
    ];

    const matBody = makeMat('mat_bike_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.22, metalness: 0.16, hdrClearcoat: 0.85,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_bike_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_bike_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matDarkMetal = makeMat('mat_bike_dark_metal', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_bike_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_bike_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matRubber = makeMat('mat_bike_rubber', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_bike_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_bike_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.06,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTail = makeMat('mat_bike_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const decalDash = makeCanvasDecal('mat_bike_dash_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0B131E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = coreHex;
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('340', w * 0.5, h * 0.52, w * 0.72);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillStyle = '#EEF5FB';
        ctx.fillText('KM/H · BOOST READY', w * 0.5, h * 0.78, w * 0.84);
        for (let i = 0; i < 8; i++) {
            ctx.fillStyle = i < 6 ? coreHex : '#FF9E2C';
            ctx.fillRect(40 + i * 54, 24, 42, 18);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.25 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const decalNose = makeCanvasDecal('mat_bike_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.42, 0, w * 0.16, h);
        ctx.fillStyle = '#1E232C';
        ctx.fillRect(w * 0.20, h * 0.28, w * 0.60, h * 0.44);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.20, h * 0.28, w * 0.60, h * 0.44);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 72px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('RB-07', w * 0.5, h * 0.62, w * 0.52);
    }, { width: 512, height: 256, roughness: 0.28, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nova_crimson;
        const cx = rHex(applied.accentColor, p.core);
        if (matByName.mat_bike_body) matByName.mat_bike_body.color.set(p.body);
        if (matByName.mat_bike_trim) matByName.mat_bike_trim.color.set(p.trim);
        if (matByName.mat_bike_metal) matByName.mat_bike_metal.color.set(p.metal);
        if (matByName.mat_bike_brass) matByName.mat_bike_brass.color.set(p.brass);
        if (matByName.mat_bike_leather) matByName.mat_bike_leather.color.set(p.leather);
        if (matByName.mat_bike_core) {
            matByName.mat_bike_core.color.set(cx);
            setDayEmissive(matByName.mat_bike_core, cx, 0.35);
            setNightEmissive(matByName.mat_bike_core, cx, 1.65);
        }
        if (matByName.mat_bike_dash_hud) {
            setDayEmissive(matByName.mat_bike_dash_hud, cx, 0.35);
            setNightEmissive(matByName.mat_bike_dash_hud, cx, 1.25);
        }
    });

    // ---- 1. Single-Root Kinematic Hierarchy ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-24, 24] }
    }));

    // ---- 2. Primary Sculpted Fuselage Hull & Belly Undertray ----
    const hullPath = [
        [0, 0.56 * S, -L.halfL * 0.72],
        [0, 0.54 * S, -L.halfL * 0.26],
        [0, 0.62 * S, L.halfL * 0.14],
        [0, 0.66 * S, L.halfL * 0.52],
        [0, 0.58 * S, L.halfL * 0.82],
        [0, 0.51 * S, L.halfL * 0.98]
    ];
    const hullStations = [
        { t: 0.0, profile: sHull, scaleX: 0.20 * S, scaleY: 0.16 * S },
        { t: 0.26, profile: sHull, scaleX: 0.25 * S, scaleY: 0.20 * S },
        { t: 0.50, profile: sHull, scaleX: 0.32 * S, scaleY: 0.24 * S },
        { t: 0.72, profile: sHull, scaleX: 0.36 * S, scaleY: 0.26 * S },
        { t: 0.90, profile: sHull, scaleX: 0.22 * S, scaleY: 0.14 * S },
        { t: 1.0, profile: sHull, scaleX: 0.06 * S, scaleY: 0.045 * S }
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeLoftSurface(hullPath, hullStations, {
        tubularSeg: lodSeg(22, 12), radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    }));
    const hullMesh = markNamedPart(makeMesh('hoverbike_hull', hullGeo, matBody));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const undertray = makeMesh('belly_undertray', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.15 * S, L.len * 0.62, 0.03 * S, 2, 2.5)), matTrim);
    undertray.position.set(0, L.bellyY, 0.06 * S);
    chassisPivot.add(undertray);

    const dorsalCowl = makeMesh('nose_dorsal_cowl', bakeConvexEdgeHighlight(makeRoundedBox(0.40 * S, 0.09 * S, 0.72 * S, 0.03 * S, 2, 2.5, 0.84)), matBody);
    dorsalCowl.position.set(0, 0.86 * S, L.halfL * 0.54);
    dorsalCowl.rotation.x = 0.16;
    chassisPivot.add(dorsalCowl);
    mountSurfaceDecal('livery_nose_decal', dorsalCowl, decalNose, [0.34 * S, 0.44 * S], { face: '+y', surfaceOffset: 0.005 * S, conformToSurface: 'auto' });

    // ---- 3. Grounded Landing Skids & Repulsor Hover Pads (Zero Floating) ----
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.064 * S, L.len * 0.58, 0.02 * S, 2, 2.4));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const runner = makeMesh(`skid_runner_${side}`, skidGeo, matRubber);
        runner.position.set(sgn * L.skidHalfX, L.skidY, 0.04 * S);
        chassisPivot.add(runner);
        makeStrutBetween(`skid_strut_f_${side}`, [sgn * L.skidHalfX, L.skidY + 0.015 * S, L.frontPodZ * 0.85], [sgn * 0.16 * S, L.bellyY, L.frontPodZ * 0.68], 0.026 * S, matDarkMetal, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`skid_strut_r_${side}`, [sgn * L.skidHalfX, L.skidY + 0.015 * S, L.rearPodZ * 0.85], [sgn * 0.16 * S, L.bellyY, L.rearPodZ * 0.68], 0.026 * S, matDarkMetal, { embed: 0.02 * S, parent: chassisPivot });
    }
    skidGeo.dispose();

    const repHousingGeo = makeLatheProfile([
        [0, 0.0], [L.rRepulsor * 0.72, 0.0], [L.rRepulsor, 0.04 * S], [L.rRepulsor * 0.92, 0.13 * S], [0, 0.13 * S]
    ], lodSeg(16, 10));
    const repRingGeo = new THREE.TorusGeometry(L.rRepulsor * 0.74, 0.022 * S, 6, lodSeg(16, 10));
    repRingGeo.rotateX(Math.PI * 0.5);
    for (const [tag, zPos] of [['f', L.frontPodZ], ['r', L.rearPodZ]]) {
        const housing = makeMesh(`repulsor_housing_${tag}`, repHousingGeo, matDarkMetal);
        housing.position.set(0, L.bellyY - 0.14 * S, zPos);
        const glowRing = makeMesh(`repulsor_ring_${tag}`, repRingGeo, matCore, false);
        glowRing.position.set(0, L.bellyY - 0.138 * S, zPos);
        chassisPivot.add(housing, glowRing);
    }
    repHousingGeo.dispose();
    repRingGeo.dispose();

    // ---- 4. Rider Ergonomics: Saddle, Bolster, Knee Pads & Footpegs ----
    const saddle = markNamedPart(makeMesh('rider_saddle', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.11 * S, 0.62 * S, 0.045 * S, 2, 2.5)), matLeather));
    saddle.position.set(0, L.seatY, L.seatZ);
    const bolster = makeMesh('saddle_bolster', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.17 * S, 0.14 * S, 0.04 * S, 2, 2.4)), matLeather);
    bolster.position.set(0, L.seatY + 0.09 * S, L.seatZ - 0.30 * S);
    bolster.rotation.x = 0.24;
    chassisPivot.add(saddle, bolster);

    const kneeGeo = makeRoundedBox(0.05 * S, 0.14 * S, 0.28 * S, 0.018 * S, 2, 2.5);
    const heelGeo = makeRoundedBox(0.03 * S, 0.10 * S, 0.14 * S, 0.01 * S, 1, 2.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const knee = makeMesh(`knee_pad_${side}`, kneeGeo, matLeather);
        knee.position.set(sgn * 0.27 * S, 0.65 * S, 0.08 * S);
        const heel = makeMesh(`heel_guard_${side}`, heelGeo, matMetal);
        heel.position.set(sgn * 0.27 * S, 0.44 * S, -0.20 * S);
        chassisPivot.add(knee, heel);
        makeStrutBetween(`footpeg_${side}`, [sgn * 0.20 * S, 0.40 * S, -0.14 * S], [sgn * 0.38 * S, 0.40 * S, -0.14 * S], 0.022 * S, matRubber, { embed: 0.02 * S, parent: chassisPivot });
    }
    kneeGeo.dispose();
    heelGeo.dispose();

    // ---- 5. Steerable Handlebar Yoke, Cockpit HUD & Aero Windscreen ----
    const steerPivot = markNamedPart(mountPivotAtLocal('steer_pivot', chassisPivot, [0, L.steerY, L.steerZ], {
        role: 'handlebar_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const steerCrown = makeMesh('steer_crown', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.07 * S, 0.14 * S, 0.02 * S, 2, 2.4)), matMetal);
    steerPivot.add(steerCrown);

    const gripGeo = makeLatheProfile([[0, 0], [L.rGrip, 0], [L.rGrip * 1.12, 0.02 * S], [L.rGrip, 0.14 * S], [0, 0.14 * S]], 10);
    gripGeo.rotateZ(Math.PI * 0.5);
    const leverGeo = makeRoundedBox(0.11 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.4);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const barPts = [[sgn * 0.08 * S, 0.01 * S, 0.0], [sgn * 0.22 * S, 0.055 * S, -0.05 * S], [sgn * 0.36 * S, 0.045 * S, -0.13 * S]];
        const bar = makeMesh(`handlebar_${side}`, makeTaperedTube(barPts, [0.022 * S, 0.018 * S, 0.016 * S], 8, 8), matDarkMetal);
        const grip = makeMesh(`grip_${side}`, gripGeo, matRubber);
        grip.position.set(sgn * 0.35 * S, 0.045 * S, -0.13 * S);
        grip.rotation.y = sgn * -0.35;
        if (sgn < 0) grip.rotation.y += Math.PI;
        const lever = makeMesh(`brake_lever_${side}`, leverGeo, matMetal);
        lever.position.set(sgn * 0.34 * S, 0.038 * S, -0.07 * S);
        lever.rotation.y = sgn * -0.32;
        steerPivot.add(bar, grip, lever);
    }
    gripGeo.dispose();
    leverGeo.dispose();

    const dashHousing = makeMesh('dash_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.13 * S, 0.08 * S, 0.02 * S, 2, 2.5)), matTrim);
    dashHousing.position.set(0, 0.10 * S, 0.04 * S);
    dashHousing.rotation.x = -0.36;
    steerPivot.add(dashHousing);
    mountSurfaceDecal('dash_hud_decal', dashHousing, decalDash, [0.22 * S, 0.095 * S], { face: '-z', surfaceOffset: 0.004 * S });

    const screenGeo = makeLoftSurface(
        [[0, 0.88 * S, L.steerZ + 0.04 * S], [0, 1.04 * S, L.steerZ + 0.22 * S], [0, 0.94 * S, L.steerZ + 0.46 * S]],
        [
            { t: 0, profile: 'd_trim', scaleX: 0.03 * S, scaleY: 0.20 * S },
            { t: 0.5, profile: 'd_trim', scaleX: 0.045 * S, scaleY: 0.23 * S },
            { t: 1, profile: 'd_trim', scaleX: 0.02 * S, scaleY: 0.15 * S }
        ],
        { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    const windscreen = markNamedPart(makeMesh('aero_windscreen', screenGeo, matGlass, false));
    chassisPivot.add(windscreen);
    screenGeo.dispose();

    // ---- 6. Front Headlights, Side Intake Scoops & Articulated Canard Fins ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hlBezel = makeMesh(`headlight_bezel_${side}`, makeRecessedPanel(0.15 * S, 0.08 * S, 0.06 * S, 0.015 * S, 0.028 * S, 0.006 * S), matTrim);
        hlBezel.position.set(sgn * 0.15 * S, 0.61 * S, L.halfL * 0.82);
        hlBezel.rotation.y = sgn * 0.34;
        const hlLens = makeMesh(`headlight_lens_${side}`, makeRoundedBox(0.11 * S, 0.046 * S, 0.022 * S, 0.008 * S, 1, 2.6), matCore, false);
        hlLens.position.set(sgn * 0.155 * S, 0.61 * S, L.halfL * 0.84);
        hlLens.rotation.y = sgn * 0.34;
        chassisPivot.add(hlBezel, hlLens);

        const intake = makeMesh(`side_intake_${side}`, makeRecessedPanel(0.08 * S, 0.16 * S, 0.38 * S, 0.018 * S, 0.042 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        intake.position.set(sgn * 0.32 * S, 0.63 * S, L.halfL * 0.44);
        chassisPivot.add(intake);

        const canardPivot = markNamedPart(mountPivotAtLocal(`canard_${side}_pivot`, chassisPivot, [sgn * 0.25 * S, 0.56 * S, L.halfL * 0.66], {
            role: 'aero_canard', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-18, 18] }
        }));
        const canardHost = makeOffsetGroup(canardPivot, `canard_${side}_offset`, { rot: [-openAmount * 0.22, 0, 0] });
        const canardGeo = makeLoftSurface(
            [[0, 0, 0], [sgn * 0.34 * S, -0.04 * S, -0.16 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.26 * S },
                { t: 1, profile: 'airfoil', thickness: 0.016 * S, chord: 0.11 * S }
            ],
            { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        canardHost.add(makeMesh(`canard_wing_${side}`, canardGeo, matBody));
        canardGeo.dispose();
    }

    // ---- 7. Main Rocket Engine, Core Pivot & Vectoring Auxiliary Thrusters ----
    const engineBlock = markNamedPart(makeMesh('rocket_engine_block', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.32 * S, 0.50 * S, 0.04 * S, 2, 2.5)), matDarkMetal));
    engineBlock.position.set(0, L.engineY, L.engineZ);
    chassisPivot.add(engineBlock);

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rMainNozzle * 1.18, 0], [L.rMainNozzle * 1.24, 0.035 * S], [L.rMainNozzle * 1.14, 0.07 * S], [0, 0.07 * S]
    ], lodSeg(16, 10));
    collarGeo.rotateX(-Math.PI * 0.5);
    for (const [idx, zOff] of [[1, -0.22 * S], [2, -0.30 * S]]) {
        const collar = makeMesh(`engine_collar_${idx}`, collarGeo, matBrass);
        collar.position.set(0, L.engineY, L.engineZ + zOff);
        chassisPivot.add(collar);
    }
    collarGeo.dispose();

    const mainBellGeo = makeLatheProfile([
        [0, 0.0], [L.rMainNozzle * 0.72, 0.0], [L.rMainNozzle * 0.68, 0.08 * S],
        [L.rMainNozzle * 0.96, 0.22 * S], [L.rMainNozzle * 1.12, 0.38 * S],
        [L.rMainNozzle * 0.94, 0.38 * S], [L.rMainNozzle * 0.62, 0.12 * S], [0, 0.08 * S]
    ], lodSeg(18, 12));
    mainBellGeo.rotateX(-Math.PI * 0.5);
    const mainNozzle = markNamedPart(makeMesh('main_rocket_nozzle', mainBellGeo, matMetal));
    mainNozzle.position.set(0, L.engineY, L.engineZ - 0.24 * S);
    chassisPivot.add(mainNozzle);
    mainBellGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chassisPivot, [0, L.engineY, L.engineZ - 0.48 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 24, spinAxis: 'z' }
    }));
    const coreConeGeo = makeLatheProfile([[0, 0], [L.rMainNozzle * 0.58, 0.02 * S], [L.rMainNozzle * 0.38, 0.14 * S], [0, 0.18 * S]], 12);
    coreConeGeo.rotateX(-Math.PI * 0.5);
    const coreRingGeo = new THREE.TorusGeometry(L.rMainNozzle * 0.76, 0.018 * S, 6, 16);
    corePivot.add(makeMesh('plasma_core_cone', coreConeGeo, matCore, false), makeMesh('plasma_core_ring', coreRingGeo, matCore, false));
    coreConeGeo.dispose();
    coreRingGeo.dispose();

    const auxBellGeo = makeLatheProfile([
        [0, 0], [L.rAuxNozzle * 0.72, 0], [L.rAuxNozzle * 1.08, 0.24 * S],
        [L.rAuxNozzle * 0.90, 0.24 * S], [L.rAuxNozzle * 0.58, 0.06 * S], [0, 0.05 * S]
    ], lodSeg(14, 10));
    auxBellGeo.rotateX(-Math.PI * 0.5);
    const auxGlowGeo = new THREE.TorusGeometry(L.rAuxNozzle * 0.72, 0.014 * S, 6, 12);
    const thrusterPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(`thruster_pylon_${side}`, [sgn * 0.16 * S, L.engineY, L.engineZ - 0.08 * S], [sgn * L.auxX, L.engineY - 0.02 * S, L.engineZ - 0.14 * S], 0.036 * S, matDarkMetal, { embed: 0.02 * S, parent: chassisPivot });
        const tPivot = markNamedPart(mountPivotAtLocal(`thruster_${side}_pivot`, chassisPivot, [sgn * L.auxX, L.engineY - 0.02 * S, L.engineZ - 0.14 * S], {
            role: 'thrust_vector', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 22], y: [-15, 15] }
        }));
        thrusterPivots[side] = tPivot;
        const tHost = makeOffsetGroup(tPivot, `thruster_${side}_offset`, { rot: [openAmount * 0.20, sgn * openAmount * 0.12, 0] });
        const nozzle = makeMesh(`thruster_nozzle_${side}`, auxBellGeo, matMetal);
        const glow = makeMesh(`thruster_glow_${side}`, auxGlowGeo, matCore, false);
        glow.position.set(0, 0, -0.18 * S);
        tHost.add(nozzle, glow);
    }
    auxBellGeo.dispose();
    auxGlowGeo.dispose();

    // ---- 8. Articulated Rear Airbrake Spoiler + Telescoping Hydraulic Piston ----
    const airbrakePivot = markNamedPart(mountPivotAtLocal('airbrake_pivot', chassisPivot, [0, L.airbrakeY, L.airbrakeZ], {
        role: 'aero_airbrake', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 0] }, defaultOpenRatio: openAmount
    }));
    const airbrakeHost = makeOffsetGroup(airbrakePivot, 'airbrake_offset', { rot: [-openAmount * 0.62, 0, 0] });
    const airbrakeGeo = makeLoftSurface(
        [[-0.22 * S, 0.02 * S, -0.18 * S], [0, 0.04 * S, -0.22 * S], [0.22 * S, 0.02 * S, -0.18 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.028 * S, chord: 0.28 * S },
            { t: 0.5, profile: 'airfoil', thickness: 0.036 * S, chord: 0.34 * S },
            { t: 1, profile: 'airfoil', thickness: 0.028 * S, chord: 0.28 * S }
        ],
        { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    airbrakeHost.add(makeMesh('airbrake_flap', airbrakeGeo, matBody));
    airbrakeGeo.dispose();

    buildTelescopingPiston(
        'airbrake_piston',
        chassisPivot, [0, L.engineY + 0.11 * S, L.engineZ - 0.10 * S],
        airbrakeHost, [0, 0.01 * S, -0.22 * S],
        [0.022 * S, 0.013 * S],
        { cylinder: matDarkMetal, rod: matMetal },
        { maxStrokeRatio: 2.2 }
    );

    const taillight = makeMesh('taillight_bar', makeRoundedBox(0.32 * S, 0.045 * S, 0.04 * S, 0.012 * S, 1, 2.5), matTail, false);
    taillight.position.set(0, L.engineY + 0.14 * S, L.engineZ - 0.24 * S);
    chassisPivot.add(taillight);

    // ---- 9. Structure Knob: Outboard Rocket Turbo-Booster Pods ----
    if (hasTurboPods) {
        const podNoseGeo = makeLatheProfile([[0, 0], [L.rPod, 0], [L.rPod * 0.86, 0.16 * S], [L.rPod * 0.42, 0.30 * S], [0, 0.36 * S]], lodSeg(14, 10));
        podNoseGeo.rotateX(Math.PI * 0.5);
        const podBodyGeo = makeLatheProfile([[0, -0.34 * S], [L.rPod * 0.88, -0.34 * S], [L.rPod, -0.22 * S], [L.rPod, 0.26 * S], [0, 0.26 * S]], lodSeg(14, 10));
        podBodyGeo.rotateX(Math.PI * 0.5);
        const podBellGeo = makeLatheProfile([[0, 0], [L.rPod * 0.70, 0], [L.rPod * 0.96, 0.22 * S], [L.rPod * 0.78, 0.22 * S], [0, 0.06 * S]], lodSeg(14, 10));
        podBellGeo.rotateX(-Math.PI * 0.5);
        const podGlowGeo = new THREE.TorusGeometry(L.rPod * 0.68, 0.015 * S, 6, 12);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            makeStrutBetween(`turbo_pylon_f_${side}`, [sgn * 0.20 * S, 0.54 * S, L.podZ + 0.16 * S], [sgn * L.podX, L.podY, L.podZ + 0.12 * S], 0.036 * S, matTrim, { embed: 0.025 * S, parent: chassisPivot });
            makeStrutBetween(`turbo_pylon_r_${side}`, [sgn * 0.20 * S, 0.54 * S, L.podZ - 0.20 * S], [sgn * L.podX, L.podY, L.podZ - 0.24 * S], 0.036 * S, matTrim, { embed: 0.025 * S, parent: chassisPivot });

            const pBody = markNamedPart(makeMesh(`turbo_pod_body_${side}`, podBodyGeo, matBody));
            pBody.position.set(sgn * L.podX, L.podY, L.podZ);
            const pNose = makeMesh(`turbo_pod_nose_${side}`, podNoseGeo, matTrim);
            pNose.position.set(sgn * L.podX, L.podY, L.podZ + 0.24 * S);
            const pBell = makeMesh(`turbo_pod_nozzle_${side}`, podBellGeo, matMetal);
            pBell.position.set(sgn * L.podX, L.podY, L.podZ - 0.32 * S);
            const pGlow = makeMesh(`turbo_pod_glow_${side}`, podGlowGeo, matCore, false);
            pGlow.position.set(sgn * L.podX, L.podY, L.podZ - 0.48 * S);

            const finGeo = makeLoftSurface(
                [[sgn * (L.podX + L.rPod * 0.75), L.podY + 0.02 * S, L.podZ - 0.10 * S], [sgn * (L.podX + L.rPod * 1.45), L.podY + 0.26 * S, L.podZ - 0.36 * S]],
                [
                    { t: 0, profile: 'airfoil', thickness: 0.028 * S, chord: 0.34 * S },
                    { t: 1, profile: 'airfoil', thickness: 0.014 * S, chord: 0.14 * S }
                ],
                { tubularSeg: 8, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
            );
            const pFin = makeMesh(`turbo_winglet_${side}`, finGeo, matBody);
            chassisPivot.add(pBody, pNose, pBell, pGlow, pFin);
            finGeo.dispose();
        }
        podNoseGeo.dispose();
        podBodyGeo.dispose();
        podBellGeo.dispose();
        podGlowGeo.dispose();
    }

    // ---- 10. Hero Asymmetry: Port Nitro Canister + Starboard Telemetry Radar Pod ----
    const canisterGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.056 * S, 0.03 * S], [0.056 * S, 0.26 * S], [0.044 * S, 0.30 * S], [0, 0.31 * S]], 12);
    canisterGeo.rotateX(Math.PI * 0.5);
    const nitroCanister = makeMesh('nitro_canister_l', canisterGeo, matBrass);
    nitroCanister.position.set(0.24 * S, 0.74 * S, L.engineZ + 0.10 * S);
    const clampBandGeo = new THREE.TorusGeometry(0.058 * S, 0.010 * S, 6, 12);
    const clamp1 = makeMesh('nitro_clamp_1', clampBandGeo, matDarkMetal);
    clamp1.position.set(0.24 * S, 0.74 * S, L.engineZ + 0.18 * S);
    const clamp2 = makeMesh('nitro_clamp_2', clampBandGeo, matDarkMetal);
    clamp2.position.set(0.24 * S, 0.74 * S, L.engineZ + 0.32 * S);
    const hosePts = [[0.24 * S, 0.74 * S, L.engineZ + 0.10 * S], [0.27 * S, 0.68 * S, L.engineZ - 0.02 * S], [0.16 * S, 0.62 * S, L.engineZ - 0.06 * S]];
    const nitroHose = makeMesh('nitro_hose_l', makeTaperedTube(hosePts, 0.015 * S, 8, 8), matBrass);
    chassisPivot.add(nitroCanister, clamp1, clamp2, nitroHose);
    canisterGeo.dispose();
    clampBandGeo.dispose();

    const radarPod = makeMesh('telemetry_pod_r', bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.08 * S, 0.20 * S, 0.022 * S, 2, 2.4)), matDarkMetal);
    radarPod.position.set(-0.27 * S, 0.77 * S, L.halfL * 0.44);
    const antennaPts = [[-0.27 * S, 0.80 * S, L.halfL * 0.40], [-0.30 * S, 0.98 * S, L.halfL * 0.28], [-0.32 * S, 1.14 * S, L.halfL * 0.14]];
    const antenna = makeMesh('telemetry_antenna_r', makeTaperedTube(antennaPts, [0.012 * S, 0.008 * S, 0.004 * S], 8, 6), matMetal);
    chassisPivot.add(radarPod, antenna);

    // ---- 11. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.055 * S, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', chassisPivot, [0, L.engineY, L.engineZ - 0.62 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', thrusterPivots.l, [0, 0, -0.24 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_3', thrusterPivots.r, [0, 0, -0.24 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_hoverbike_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({ name: 'col_hoverbike_nose', type: 'box', parentNode: chassisPivot, center: [0, 0.60 * S, L.halfL * 0.62], halfExtents: [0.34 * S, 0.26 * S, 0.46 * S], layer: 'vehicle' });
    addCollider({ name: 'col_hoverbike_engine', type: 'box', parentNode: chassisPivot, center: [0, L.engineY, L.engineZ - 0.16 * S], halfExtents: [0.40 * S, 0.24 * S, 0.42 * S], layer: 'vehicle' });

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
            wheelRadius: Number(L.rRepulsor.toFixed(4)),
            wheelbase: Number((L.frontPodZ - L.rearPodZ).toFixed(4))
        }
    });
}