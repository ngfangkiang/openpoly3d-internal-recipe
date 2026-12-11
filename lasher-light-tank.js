// Asset: lasher_light_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Role: High-mobility reconnaissance light tank with ERA skirts, rotating wedge turret & recoiling 90mm cannon
// Rig: wheeled_vehicle (chassis_pivot -> tracks/roadwheels + turret_pivot -> barrel_pitch_pivot -> recoil_pivot + hatch_pivot)

export const meta = {
    id: 'lasher_light_tank',
    name: 'Lasher Light Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_turret', 'recoiling_cannon', 'openable_hatch'],
    sceneTags: ['tank', 'light_tank', 'lasher', 'tracked', 'military', 'armored', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'urban_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.1, min: 3.7, max: 4.5, step: 0.2 },
        hasReactiveSkirts: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Recon', values: { colorway: 'olive_drab', accentColor: '', hullLength: 4.1, hasReactiveSkirts: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Raider', values: { colorway: 'desert_sand', accentColor: '', hullLength: 3.7, hasReactiveSkirts: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Scout Open', values: { colorway: 'olive_drab', accentColor: '', hullLength: 4.5, hasReactiveSkirts: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Ops Stealth', values: { colorway: 'urban_stealth', accentColor: '#00E5FF', hullLength: 4.3, hasReactiveSkirts: true, openAmount: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Flanker', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', hullLength: 3.9, hasReactiveSkirts: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_apc_carrier', 'mobile_radar_truck', 'field_ammo_crate', 'armored_command_bunker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCogPoints, makeTaperedTube, makeStrutBetween, buildTrackAssembly,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'urban_stealth'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 3.7, 4.5, 4.1);
    const hasReactiveSkirts = options.hasReactiveSkirts !== undefined ? Boolean(options.hasReactiveSkirts) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasReactiveSkirts, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { hull: '#4E5D46', trim: '#2E352B', era: '#5C6C52', rim: '#3D4738', canvas: '#8E7D5E', stencil: '#E8DFC5', light: '#FF9E2C' },
        desert_sand: { hull: '#C9B086', trim: '#594C3B', era: '#D6C098', rim: '#7C6B54', canvas: '#6B5A45', stencil: '#2B2620', light: '#FF9E2C' },
        urban_stealth: { hull: '#3C4450', trim: '#222730', era: '#4B5564', rim: '#2F3640', canvas: '#4A5058', stencil: '#C7D3E0', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const lightHex = resolveHex(accentColor, pal.light);

    const hullL = hullLength * S;
    const L = strictLayout({
        S,
        hullL,
        hullW: 1.48 * S,
        totalW: 2.38 * S,
        hullBotY: 0.36 * S,
        hullTopY: 1.08 * S,
        sponsonY: 0.88 * S,
        sponsonH: 0.22 * S,
        sponsonW: 0.48 * S,
        rWheel: 0.32 * S,
        rSprocket: 0.33 * S,
        rIdler: 0.31 * S,
        trackBeltW: 0.42 * S,
        trackBeltThick: 0.045 * S,
        wheelCenterY: 0.365 * S,
        trackCenterX: 0.96 * S,
        trackFrontZ: hullL * 0.41,
        trackRearZ: -hullL * 0.41,
        turretZ: -0.10 * S,
        rTurretRing: 0.66 * S,
        turretH: 0.56 * S,
        turretW: 1.38 * S,
        turretL: 1.72 * S,
        mantletY: 0.30 * S,
        mantletZ: 0.68 * S,
        barrelLen: 2.15 * S,
        recoilStroke: 0.26 * S,
        rCupola: 0.27 * S
    });

    const matHull = makeMat('mat_tank_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.62, metalness: 0.14, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matEra = makeMat('mat_tank_era', 'primary_surface', {
        color: pal.era, roughness: 0.56, metalness: 0.16, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.18, microKind: 'metal', weathering: 'subtle'
    });
    const matTrackBelt = makeMat('mat_tank_track_belt', 'secondary_trim', {
        color: '#25292E', roughness: 0.88, metalness: 0.10, microKind: 'rubber'
    });
    const matTrackPad = makeMat('mat_tank_track_pad', 'secondary_trim', {
        color: '#343A42', roughness: 0.84, metalness: 0.18
    });
    const matWheelRim = makeMat('mat_tank_wheel_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matWheelTire = makeMat('mat_tank_wheel_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
        color: '#5B6470', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: '#C79B4B', roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matCanvas = makeMat('mat_tank_canvas', 'cloth_accent', {
        color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
        color: '#52A8C9', roughness: 0.10, metalness: 0.22, transparent: true, opacity: 0.72, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_tank_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalSideMat = makeCanvasDecal('decal_tank_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.fillStyle = pal.stencil;
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.moveTo(42, h * 0.78);
        ctx.lineTo(132, h * 0.22);
        ctx.lineTo(222, h * 0.78);
        ctx.stroke();
        ctx.font = 'bold 124px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('L-04', 248, h * 0.54, w - 270);
    }, { width: 512, height: 256, roughness: 0.65, metalness: 0.05 });

    const decalRoofMat = makeCanvasDecal('decal_tank_roof', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.12);
        ctx.lineTo(w * 0.85, h * 0.78);
        ctx.lineTo(w * 0.15, h * 0.78);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = pal.stencil;
        ctx.font = 'bold 92px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04', w * 0.5, h * 0.58, w * 0.55);
    }, { width: 256, height: 256, roughness: 0.65, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_tank_hull) matByName.mat_tank_hull.color.set(p.hull);
        if (matByName.mat_tank_era) matByName.mat_tank_era.color.set(p.era);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_wheel_rim) matByName.mat_tank_wheel_rim.color.set(p.rim);
        if (matByName.mat_tank_canvas) matByName.mat_tank_canvas.color.set(p.canvas);
        if (matByName.mat_tank_headlight) {
            matByName.mat_tank_headlight.color.set(lx);
            setDayEmissive(matByName.mat_tank_headlight, lx, 0.25);
            setNightEmissive(matByName.mat_tank_headlight, lx, 1.55);
        }
    });

    // ---- 1. Single-Root Chassis Pivot & Sloped Armored Hull ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const halfL = L.hullL * 0.5;
    const hullProfile2D = [
        [-halfL + 0.16 * S, L.hullBotY],
        [halfL - 0.38 * S, L.hullBotY],
        [halfL, L.hullBotY + 0.34 * S],
        [halfL - 0.88 * S, L.hullTopY],
        [-halfL + 0.12 * S, L.hullTopY],
        [-halfL, L.hullTopY - 0.18 * S],
        [-halfL, L.hullBotY + 0.18 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile2D, L.hullW, 0.045 * S, {
        axis: 'x', cornerRadius: 0.04 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
    }));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const glacisPlate = makeMesh('front_glacis_plate', bakeConvexEdgeHighlight(
        makeRoundedBox(L.hullW * 0.84, 0.06 * S, 0.72 * S, 0.015 * S, 2, 2.3)
    ), matEra);
    glacisPlate.position.set(0, L.hullBotY + 0.54 * S, halfL - 0.44 * S);
    glacisPlate.rotation.x = 0.41;
    chassisPivot.add(glacisPlate);

    // Driver armored periscope hood
    const driverHood = makeMesh('driver_periscope_hood', bakeConvexEdgeHighlight(
        makeRoundedBox(0.46 * S, 0.14 * S, 0.34 * S, 0.025 * S, 2, 2.3)
    ), matTrim);
    driverHood.position.set(0, L.hullTopY + 0.04 * S, halfL - 1.04 * S);
    const driverVisor = makeMesh('driver_periscope_glass', makeRoundedBox(0.32 * S, 0.055 * S, 0.05 * S, 0.01 * S, 1, 2.4), matGlass, false);
    driverVisor.position.set(0, L.hullTopY + 0.06 * S, halfL - 0.88 * S);
    chassisPivot.add(driverHood, driverVisor);

    // Tow shackles on lower front glacis
    const shackleGeo = makeTaperedTube([
        [0, 0.05 * S, -0.02 * S], [0, 0.04 * S, 0.10 * S], [0, -0.04 * S, 0.10 * S], [0, -0.05 * S, -0.02 * S]
    ], 0.022 * S, 10, 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shackle = makeMesh(`front_tow_shackle_${tag}`, shackleGeo, matSteel);
        shackle.position.set(sgn * 0.46 * S, L.hullBotY + 0.24 * S, halfL - 0.10 * S);
        chassisPivot.add(shackle);
    }
    shackleGeo.dispose();

    // ---- 2. Sponsons, Track Assemblies, Roadwheels & Suspension ----
    const sponsonMeshes = [];
    const trackMeshes = [];

    const roadWheelPts = [
        [0, -0.17 * S], [0.16 * S, -0.17 * S], [0.22 * S, -0.15 * S], [0.23 * S, -0.10 * S],
        [0.14 * S, -0.08 * S], [0.14 * S, 0.08 * S], [0.23 * S, 0.10 * S],
        [0.22 * S, 0.15 * S], [0.16 * S, 0.17 * S], [0, 0.17 * S]
    ];
    const roadWheelRimGeo = makeLatheProfile(roadWheelPts, lodSeg(14, 10));
    roadWheelRimGeo.rotateZ(Math.PI * 0.5);

    const roadWheelTirePts = [
        [0.21 * S, -0.155 * S], [L.rWheel, -0.145 * S], [L.rWheel, 0.145 * S], [0.21 * S, 0.155 * S], [0.21 * S, -0.155 * S]
    ];
    const roadWheelTireGeo = makeLatheProfile(roadWheelTirePts, lodSeg(14, 10));
    roadWheelTireGeo.rotateZ(Math.PI * 0.5);

    const sprocketPts = makeCogPoints(12, L.rSprocket, L.rSprocket * 0.80, 0.45);
    const sprocketGeo = makeBeveledExtrude(sprocketPts, 0.34 * S, 0.014 * S, {
        axis: 'x', bevelSegments: 1, smoothBevel: false
    });

    const idlerPts = [
        [0, -0.15 * S], [L.rIdler * 0.85, -0.15 * S], [L.rIdler, -0.11 * S],
        [L.rIdler, 0.11 * S], [L.rIdler * 0.85, 0.15 * S], [0, 0.15 * S]
    ];
    const idlerGeo = makeLatheProfile(idlerPts, lodSeg(14, 10));
    idlerGeo.rotateZ(Math.PI * 0.5);

    const roadWheelZs = [
        L.trackRearZ + (L.trackFrontZ - L.trackRearZ) * 0.20,
        L.trackRearZ + (L.trackFrontZ - L.trackRearZ) * 0.40,
        L.trackRearZ + (L.trackFrontZ - L.trackRearZ) * 0.60,
        L.trackRearZ + (L.trackFrontZ - L.trackRearZ) * 0.80
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        const sponson = markNamedPart(makeMesh(`track_sponson_${side}`, bakeConvexEdgeHighlight(
            makeRoundedBox(L.sponsonW, L.sponsonH, L.hullL * 0.94, 0.025 * S, 2, 2.3)
        ), matHull));
        sponson.position.set(sgn * (L.hullW * 0.5 + L.sponsonW * 0.44), L.sponsonY, 0);
        chassisPivot.add(sponson);
        sponsonMeshes.push(sponson);

        const frontMudguard = makeMesh(`front_mudguard_${side}`, bakeConvexEdgeHighlight(
            makeRoundedBox(L.sponsonW * 0.98, 0.055 * S, 0.34 * S, 0.012 * S, 2, 2.3)
        ), matTrim);
        frontMudguard.position.set(sgn * L.trackCenterX, L.sponsonY - 0.08 * S, L.hullL * 0.47);
        frontMudguard.rotation.x = 0.52;
        chassisPivot.add(frontMudguard);

        const rearMudguard = makeMesh(`rear_mudguard_${side}`, bakeConvexEdgeHighlight(
            makeRoundedBox(L.sponsonW * 0.98, 0.055 * S, 0.28 * S, 0.012 * S, 2, 2.3)
        ), matTrim);
        rearMudguard.position.set(sgn * L.trackCenterX, L.sponsonY - 0.07 * S, -L.hullL * 0.47);
        rearMudguard.rotation.x = -0.45;
        chassisPivot.add(rearMudguard);

        // Caterpillar Track Belt Assembly
        const trackGrp = buildTrackAssembly(
            `track_assembly_${side}`, chassisPivot,
            L.trackFrontZ, L.trackRearZ, L.wheelCenterY, L.rWheel,
            L.trackBeltW, L.trackBeltThick, 12, matTrackBelt, matTrackPad
        );
        trackGrp.position.x = sgn * L.trackCenterX;
        trackMeshes.push(trackGrp);

        // Front Idler Wheel Pivot
        const idlerPivot = mountPivotAtLocal(`wheel_f${side}_pivot`, chassisPivot, [sgn * L.trackCenterX, L.wheelCenterY, L.trackFrontZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        idlerPivot.add(makeMesh(`idler_wheel_${side}`, idlerGeo, matWheelRim));
        makeStrutBetween(`idler_axle_${side}`, [sgn * (L.hullW * 0.42), L.wheelCenterY, L.trackFrontZ], [sgn * L.trackCenterX, L.wheelCenterY, L.trackFrontZ], 0.055 * S, matTrim, { parent: chassisPivot });

        // Rear Drive Sprocket Pivot
        const sprocketPivot = mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [sgn * L.trackCenterX, L.wheelCenterY, L.trackRearZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        sprocketPivot.add(makeMesh(`drive_sprocket_${side}`, sprocketGeo, matWheelRim));
        makeStrutBetween(`sprocket_axle_${side}`, [sgn * (L.hullW * 0.42), L.wheelCenterY, L.trackRearZ], [sgn * L.trackCenterX, L.wheelCenterY, L.trackRearZ], 0.065 * S, matTrim, { parent: chassisPivot });

        // 4 Intermediate Road Wheels + Torsion Bar Suspension Arms
        for (let i = 0; i < roadWheelZs.length; i++) {
            const wz = roadWheelZs[i];
            const rwPivot = mountPivotAtLocal(`wheel_m${i + 1}${side}_pivot`, chassisPivot, [sgn * L.trackCenterX, L.wheelCenterY, wz], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            rwPivot.add(
                makeMesh(`roadwheel_rim_${side}_${i}`, roadWheelRimGeo, matWheelRim),
                makeMesh(`roadwheel_tire_${side}_${i}`, roadWheelTireGeo, matWheelTire)
            );
            makeStrutBetween(
                `suspension_arm_${side}_${i}`,
                [sgn * (L.hullW * 0.42), L.wheelCenterY + 0.06 * S, wz - 0.10 * S],
                [sgn * L.trackCenterX, L.wheelCenterY, wz],
                0.042 * S, matTrim, { parent: chassisPivot }
            );
        }

        // Front Armored Headlights & Rear Convoy Taillights
        const hlBezel = makeMesh(`headlight_bezel_${side}`, makeRecessedPanel(0.24 * S, 0.14 * S, 0.09 * S, 0.022 * S, 0.04 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * L.trackCenterX, L.sponsonY + 0.12 * S, L.hullL * 0.43);
        const hlLens = makeMesh(`headlight_lens_${side}`, makeRoundedBox(0.17 * S, 0.075 * S, 0.025 * S, 0.008 * S, 1, 2.4), matHeadlight, false);
        hlLens.position.set(sgn * L.trackCenterX, L.sponsonY + 0.12 * S, L.hullL * 0.43 + 0.036 * S);

        const tlBezel = makeMesh(`taillight_bezel_${side}`, makeRecessedPanel(0.22 * S, 0.11 * S, 0.08 * S, 0.02 * S, 0.035 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * L.trackCenterX, L.sponsonY + 0.09 * S, -L.hullL * 0.46);
        const tlLens = makeMesh(`taillight_lens_${side}`, makeRoundedBox(0.15 * S, 0.06 * S, 0.022 * S, 0.006 * S, 1, 2.4), matTaillight, false);
        tlLens.position.set(sgn * L.trackCenterX, L.sponsonY + 0.09 * S, -L.hullL * 0.46 - 0.032 * S);

        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);

        // Conditional ERA Reactive Armor Side Skirts (Structure Knob)
        if (hasReactiveSkirts) {
            const skirtCount = 5;
            const spanZ = L.hullL * 0.84;
            const segLen = (spanZ / skirtCount) - 0.03 * S;
            for (let k = 0; k < skirtCount; k++) {
                const sz = -spanZ * 0.5 + (k + 0.5) * (spanZ / skirtCount);
                const plate = makeMesh(`era_skirt_${side}_${k}`, bakeConvexEdgeHighlight(
                    makeRoundedBox(0.085 * S, 0.42 * S, segLen, 0.015 * S, 2, 2.3)
                ), matEra);
                plate.position.set(sgn * (L.totalW * 0.5 + 0.015 * S), L.sponsonY - 0.18 * S, sz);
                plate.rotation.z = sgn * -0.06;
                chassisPivot.add(plate);
            }
        }
    }
    roadWheelRimGeo.dispose();
    roadWheelTireGeo.dispose();
    sprocketGeo.dispose();
    idlerGeo.dispose();

    // ---- 3. Rear Engine Deck, Louvers, Twin Exhausts & Asymmetric Jerrycan ----
    const deckGrille = makeMesh('engine_deck_louvers', makeRecessedPanel(
        L.hullW * 0.78, 0.07 * S, 0.86 * S, 0.05 * S, 0.035 * S, 0.01 * S, { upAxis: '+y' }
    ), matTrim);
    deckGrille.position.set(0, L.hullTopY + 0.015 * S, -halfL + 0.62 * S);
    chassisPivot.add(deckGrille);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`engine_louver_slat_${i}`, makeRoundedBox(L.hullW * 0.68, 0.022 * S, 0.08 * S, 0.005 * S, 1, 2.3), matSteel);
        slat.position.set(0, L.hullTopY + 0.028 * S, -halfL + 0.34 * S + i * 0.19 * S);
        slat.rotation.x = 0.25;
        chassisPivot.add(slat);
    }

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.082 * S, 0.04 * S], [0.082 * S, 0.34 * S], [0.065 * S, 0.36 * S], [0, 0.36 * S]
    ], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const muffler = makeMesh(`rear_exhaust_${tag}`, exhaustGeo, matSteel);
        muffler.position.set(sgn * 0.44 * S, L.hullTopY - 0.18 * S, -halfL - 0.06 * S);
        muffler.rotation.x = -0.18;
        chassisPivot.add(muffler);
    }
    exhaustGeo.dispose();

    // Asymmetric rear-right auxiliary fuel jerrycan
    const jerrycan = makeMesh('aux_fuel_jerrycan', bakeConvexEdgeHighlight(
        makeRoundedBox(0.18 * S, 0.36 * S, 0.28 * S, 0.025 * S, 2, 2.3)
    ), matTrim);
    jerrycan.position.set(-L.trackCenterX + 0.02 * S, L.sponsonY + 0.26 * S, -halfL + 0.32 * S);
    const jerryCap = makeMesh('aux_jerrycan_cap', makeRoundedBox(0.06 * S, 0.05 * S, 0.06 * S, 0.01 * S, 1, 2.2), matBrass);
    jerryCap.position.set(-L.trackCenterX + 0.02 * S, L.sponsonY + 0.45 * S, -halfL + 0.38 * S);
    chassisPivot.add(jerrycan, jerryCap);

    // ---- 4. Turret Ring & Rotating Wedge Turret (`turret_pivot`) ----
    const ringGeo = makeLatheProfile([
        [0, 0], [L.rTurretRing + 0.06 * S, 0], [L.rTurretRing + 0.04 * S, 0.11 * S], [L.rTurretRing - 0.04 * S, 0.13 * S], [0, 0.13 * S]
    ], lodSeg(20, 14));
    const turretRing = makeMesh('turret_ring_collar', ringGeo, matTrim);
    turretRing.position.set(0, L.hullTopY - 0.03 * S, L.turretZ);
    chassisPivot.add(turretRing);
    ringGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.hullTopY + 0.08 * S, L.turretZ], {
        role: 'turret_slew', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const turretProfile2D = [
        [-L.turretL * 0.56, 0.02 * S],
        [L.turretL * 0.38, 0.02 * S],
        [L.turretL * 0.50, L.turretH * 0.36],
        [L.turretL * 0.30, L.turretH],
        [-L.turretL * 0.46, L.turretH],
        [-L.turretL * 0.62, L.turretH * 0.54]
    ];
    const turretGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(turretProfile2D, L.turretW, 0.045 * S, {
        axis: 'x', cornerRadius: 0.04 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
    }));
    const turretHull = markNamedPart(makeMesh('turret_wedge_body', turretGeo, matHull));
    turretPivot.add(turretHull);
    turretGeo.dispose();

    // Angled side turret cheek armor & smoke grenade dischargers
    const smokeTubeGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.036 * S, 0.16 * S], [0, 0.16 * S]], 8);
    smokeTubeGeo.rotateX(Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheek = makeMesh(`turret_cheek_armor_${side}`, bakeConvexEdgeHighlight(
            makeRoundedBox(0.14 * S, L.turretH * 0.72, 0.72 * S, 0.02 * S, 2, 2.3)
        ), hasReactiveSkirts ? matEra : matHull);
        cheek.position.set(sgn * (L.turretW * 0.5 + 0.02 * S), L.turretH * 0.48, 0.22 * S);
        cheek.rotation.y = sgn * 0.20;
        turretPivot.add(cheek);

        for (let t = 0; t < 3; t++) {
            const tube = makeMesh(`smoke_launcher_${side}_${t}`, smokeTubeGeo, matTrim);
            tube.position.set(sgn * (L.turretW * 0.5 + 0.10 * S), L.turretH * 0.58 + (t - 1) * 0.04 * S, 0.32 * S + t * 0.07 * S);
            tube.rotation.set(-0.42, sgn * 0.45, 0);
            turretPivot.add(tube);
        }
    }
    smokeTubeGeo.dispose();

    // Rear turret bustle stowage rack + rolled canvas tarp & ammo crate (Back-3/4 + Top-Down polish)
    const bustleBox = makeMesh('turret_bustle_rack', bakeConvexEdgeHighlight(
        makeRoundedBox(L.turretW * 0.86, 0.28 * S, 0.42 * S, 0.02 * S, 2, 2.3)
    ), matTrim);
    bustleBox.position.set(0, L.turretH * 0.56, -L.turretL * 0.64);
    const tarpRollGeo = makeLatheProfile([[0, -0.34 * S], [0.11 * S, -0.32 * S], [0.125 * S, 0], [0.11 * S, 0.32 * S], [0, 0.34 * S]], 10);
    tarpRollGeo.rotateZ(Math.PI * 0.5);
    const tarpRoll = makeMesh('bustle_tarp_roll', tarpRollGeo, matCanvas);
    tarpRoll.position.set(-0.18 * S, L.turretH * 0.84, -L.turretL * 0.66);
    const ammoCrate = makeMesh('bustle_ammo_crate', bakeConvexEdgeHighlight(
        makeRoundedBox(0.32 * S, 0.22 * S, 0.26 * S, 0.016 * S, 2, 2.3)
    ), matEra);
    ammoCrate.position.set(0.34 * S, L.turretH * 0.82, -L.turretL * 0.64);
    const ammoClasp = makeMesh('bustle_ammo_clasp', makeRoundedBox(0.08 * S, 0.06 * S, 0.04 * S, 0.006 * S, 1, 2.2), matBrass);
    ammoClasp.position.set(0.34 * S, L.turretH * 0.82, -L.turretL * 0.64 - 0.13 * S);
    turretPivot.add(bustleBox, tarpRoll, ammoCrate, ammoClasp);
    tarpRollGeo.dispose();

    // Asymmetric Commander's Cupola + Openable Hatch (`hatch_pivot`) on +X Left
    const cupolaGeo = makeLatheProfile([
        [0, 0], [L.rCupola + 0.03 * S, 0], [L.rCupola + 0.02 * S, 0.14 * S], [L.rCupola - 0.02 * S, 0.16 * S], [0, 0.16 * S]
    ], lodSeg(16, 12));
    const cupolaMesh = makeMesh('commander_cupola', cupolaGeo, matTrim);
    cupolaMesh.position.set(0.30 * S, L.turretH - 0.02 * S, -0.14 * S);
    turretPivot.add(cupolaMesh);
    cupolaGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', turretPivot, [0.30 * S, L.turretH + 0.14 * S, -0.14 * S - L.rCupola + 0.03 * S], {
        role: 'commander_hatch', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-openAmount * 1.45, 0, 0] });
    const hatchLidGeo = makeLatheProfile([
        [0, 0], [L.rCupola - 0.01 * S, 0], [L.rCupola - 0.03 * S, 0.055 * S], [0, 0.065 * S]
    ], lodSeg(14, 10));
    const hatchLid = makeMesh('commander_hatch_lid', hatchLidGeo, matHull);
    hatchLid.position.set(0, 0, L.rCupola - 0.03 * S);
    hatchOffset.add(hatchLid);
    hatchLidGeo.dispose();

    // Asymmetric Gunner's Thermal Sight Pod on -X Right Front
    const opticPod = makeMesh('gunner_optic_pod', bakeConvexEdgeHighlight(
        makeRoundedBox(0.28 * S, 0.24 * S, 0.34 * S, 0.022 * S, 2, 2.3)
    ), matTrim);
    opticPod.position.set(-0.34 * S, L.turretH + 0.10 * S, 0.22 * S);
    const opticLens = makeMesh('gunner_optic_lens', makeRoundedBox(0.18 * S, 0.12 * S, 0.03 * S, 0.008 * S, 1, 2.4), matGlass, false);
    opticLens.position.set(-0.34 * S, L.turretH + 0.11 * S, 0.39 * S);
    const opticGlow = makeMesh('gunner_optic_sensor', makeRoundedBox(0.06 * S, 0.06 * S, 0.02 * S, 0.006 * S, 1, 2.4), matHeadlight, false);
    opticGlow.position.set(-0.34 * S, L.turretH + 0.11 * S, 0.37 * S);
    turretPivot.add(opticPod, opticLens, opticGlow);

    // Asymmetric Rear-Left Whip Antenna (mounted on turretPivot so 360° slew never clips!)
    const antBaseGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.036 * S, 0.12 * S], [0, 0.12 * S]], 8);
    const antBase = makeMesh('whip_antenna_base', antBaseGeo, matBrass);
    antBase.position.set(0.48 * S, L.turretH - 0.01 * S, -L.turretL * 0.44);
    const antWhipGeo = makeTaperedTube([
        [0, 0.10 * S, 0], [0.03 * S, 0.58 * S, -0.06 * S], [0.07 * S, 1.05 * S, -0.18 * S]
    ], [0.015 * S, 0.009 * S, 0.004 * S], 10, 6);
    const antWhip = makeMesh('whip_antenna_mast', antWhipGeo, matSteel);
    antWhip.position.set(0.48 * S, L.turretH - 0.01 * S, -L.turretL * 0.44);
    turretPivot.add(antBase, antWhip);
    antBaseGeo.dispose();
    antWhipGeo.dispose();

    // 512px Tactical Unit Decals on Turret Side & Roof
    mountSurfaceDecal('decal_turret_side_l', turretHull, decalSideMat, [0.52 * S, 0.26 * S], {
        face: '+x', surfaceOffset: 0.005, offsetUV: [0.34 * S, -0.02 * S], conformToSurface: 'auto', parent: turretPivot
    });
    mountSurfaceDecal('decal_turret_side_r', turretHull, decalSideMat, [0.52 * S, 0.26 * S], {
        face: '-x', surfaceOffset: 0.005, offsetUV: [-0.34 * S, -0.02 * S], conformToSurface: 'auto', parent: turretPivot
    });
    mountSurfaceDecal('decal_turret_roof', turretHull, decalRoofMat, [0.38 * S, 0.38 * S], {
        face: '+y', surfaceOffset: 0.005, offsetUV: [-0.26 * S, 0.30 * S], conformToSurface: 'auto', parent: turretPivot
    });

    // ---- 5. Barrel Pitch & Recoiling 90mm Cannon (`barrel_pitch_pivot -> recoil_pivot`) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.mantletY, L.mantletZ], {
        role: 'cannon_pitch', axes: ['x'], limitsDeg: { x: [-22, 7] }
    }));

    const mantlet = markNamedPart(makeMesh('gun_mantlet', bakeConvexEdgeHighlight(
        makeRoundedBox(0.56 * S, 0.34 * S, 0.36 * S, 0.04 * S, 2, 2.3)
    ), matTrim));
    mantlet.position.set(0, 0, 0.04 * S);
    const coaxMgGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.022 * S, 0.38 * S], [0, 0.38 * S]], 8);
    coaxMgGeo.rotateX(Math.PI * 0.5);
    const coaxMg = makeMesh('coaxial_mg_barrel', coaxMgGeo, matSteel);
    coaxMg.position.set(-0.18 * S, 0.03 * S, 0.14 * S);
    barrelPitchPivot.add(mantlet, coaxMg);
    coaxMgGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.18 * S], {
        role: 'cannon_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_offset', { pos: [0, 0, 0] });

    const barrelPts = [
        [0, 0],
        [0.105 * S, 0],
        [0.095 * S, 0.42 * S],
        [0.072 * S, 0.46 * S],
        [0.070 * S, 0.78 * S],
        [0.108 * S, 0.84 * S],
        [0.108 * S, 1.24 * S],
        [0.066 * S, 1.30 * S],
        [0.058 * S, L.barrelLen - 0.14 * S],
        [0.085 * S, L.barrelLen - 0.12 * S],
        [0.085 * S, L.barrelLen],
        [0, L.barrelLen]
    ];
    const barrelGeo = makeLatheProfile(barrelPts, lodSeg(16, 12));
    barrelGeo.rotateX(Math.PI * 0.5);
    const mainBarrel = markNamedPart(makeMesh('main_cannon_barrel', barrelGeo, matSteel));
    recoilOffset.add(mainBarrel);
    barrelGeo.dispose();

    const muzzleBrake = makeMesh('cannon_muzzle_brake', bakeConvexEdgeHighlight(
        makeRoundedBox(0.22 * S, 0.16 * S, 0.28 * S, 0.022 * S, 2, 2.3)
    ), matTrim);
    muzzleBrake.position.set(0, 0, L.barrelLen + 0.08 * S);
    const muzzlePort = makeMesh('cannon_muzzle_baffle', makeRoundedBox(0.24 * S, 0.08 * S, 0.09 * S, 0.01 * S, 1, 2.2), matSteel);
    muzzlePort.position.set(0, 0, L.barrelLen + 0.08 * S);
    recoilOffset.add(muzzleBrake, muzzlePort);

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.hullBotY + 0.34 * S, L.hullL * 0.22], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.22 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretPivot, [0.30 * S, L.turretH + 0.18 * S, 0.14 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider([hullMesh, ...sponsonMeshes, ...trackMeshes], { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider([turretHull, bustleBox], { name: 'col_tank_turret', type: 'box', parentNode: turretPivot, layer: 'vehicle' });
    addAutoCollider([mainBarrel, muzzleBrake], { name: 'col_tank_barrel', type: 'box', parentNode: barrelPitchPivot, layer: 'vehicle' });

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
            wheelbase: Number((L.trackFrontZ - L.trackRearZ).toFixed(4))
        }
    });
}