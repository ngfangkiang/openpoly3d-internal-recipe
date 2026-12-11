// Asset: quad_exhaust_muscle_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Wide-body V8 muscle coupe with quadruple chrome exhaust tips, optional exposed supercharger & rear wing,
// articulated doors, 5-spoke wheels, fastback louvers, and 512px livery decals.

export const meta = {
    id: 'quad_exhaust_muscle_car',
    name: 'Quadruple Exhaust Muscle Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'muscle_car', 'sports_car', 'quad_exhaust', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hellfire_crimson', options: ['hellfire_crimson', 'midnight_cobalt', 'sunburst_amber', 'obsidian_matte'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.08, min: 3.76, max: 4.36, step: 0.15 },
        hasSupercharger: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Street Muscle', values: { colorway: 'hellfire_crimson', accentColor: '', chassisLength: 4.08, hasSupercharger: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Fastback', values: { colorway: 'sunburst_amber', accentColor: '', chassisLength: 3.76, hasSupercharger: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Drag Open', values: { colorway: 'midnight_cobalt', accentColor: '', chassisLength: 4.36, hasSupercharger: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight Prowler', values: { colorway: 'obsidian_matte', accentColor: '#FF5E1A', chassisLength: 4.21, hasSupercharger: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Restomod Open', values: { colorway: 'midnight_cobalt', accentColor: '#00E5FF', chassisLength: 3.91, hasSupercharger: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['retro_muscle_garage_bay', 'drag_strip_start_gantry', 'street_tuner_coupe', 'v8_engine_hoist_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hellfire_crimson', 'midnight_cobalt', 'sunburst_amber', 'obsidian_matte'], 'hellfire_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.76, 4.36, 4.08);
    const hasSupercharger = options.hasSupercharger !== undefined ? Boolean(options.hasSupercharger) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasSupercharger, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hellfire_crimson: { body: '#C92A38', trim: '#1F232B', rim: '#C8D2DC', caliper: '#FFBE0B', stripe: '#F5F7FA', light: '#FFF0C2', accent: '#E63946' },
        midnight_cobalt: { body: '#2452B0', trim: '#1B1F27', rim: '#D4A24C', caliper: '#FF5E1A', stripe: '#EEF5FB', light: '#C8F4FF', accent: '#00E5FF' },
        sunburst_amber: { body: '#E58A1E', trim: '#22262E', rim: '#3B424E', caliper: '#E63946', stripe: '#1B1F27', light: '#FFF4D2', accent: '#FF3B30' },
        obsidian_matte: { body: '#272B33', trim: '#16191F', rim: '#9AA5B2', caliper: '#FF5E1A', stripe: '#D93829', light: '#FF9E2C', accent: '#FF5E1A' }
    };
    const pal = PALETTES[colorway] || PALETTES.hellfire_crimson;
    const lightHex = resolveHex(accentColor, pal.light);
    const accentHex = resolveHex(accentColor, pal.accent);
    const isMatte = colorway === 'obsidian_matte';

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.98 * S,
        groundClearance: 0.21 * S,
        beltlineY: 0.88 * S,
        roofY: 1.58 * S,
        rWheel: 0.40 * S,
        tireW: 0.31 * S,
        frontAxleZ: chassisLength * 0.32 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 0.86 * S,
        doorFrontZ: 0.54 * S,
        doorRearZ: -0.34 * S,
        rExhaust: 0.048 * S,
        rHeadlight: 0.068 * S
    });

    const matBody = makeMat('mat_muscle_body', 'primary_surface', {
        color: pal.body,
        roughness: isMatte ? 0.56 : 0.18,
        metalness: isMatte ? 0.12 : 0.16,
        hdrClearcoat: isMatte ? 0.15 : 0.88,
        hdrClearcoatRoughness: 0.10,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_muscle_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matTire = makeMat('mat_muscle_tire', 'secondary_trim', {
        color: '#1D2026', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_muscle_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_muscle_rotor', 'metal_hardware', {
        color: '#6C7582', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_muscle_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_muscle_chrome', 'metal_hardware', {
        color: '#DDE5EE', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.95
    });
    const matExhaustBurn = makeMat('mat_exhaust_burn', 'metal_hardware', {
        color: '#5B6780', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSoot = makeMat('mat_exhaust_soot', 'secondary_trim', {
        color: '#121418', roughness: 0.92, metalness: 0.04
    });
    const matAccent = makeMat('mat_muscle_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.32, metalness: 0.24
    });
    const matGlass = makeMat('mat_muscle_glass', 'glass_clear', {
        color: '#7EC4E8', roughness: 0.08, metalness: 0.16, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_muscle_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matTaillight = makeMat('mat_muscle_taillight', 'emissive_core', {
        color: '#FF2438', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2438', emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: '#FF2438', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2438', nightEmissiveIntensity: 1.50,
        nightUseAccent: false
    });

    const roofStripeDecal = makeCanvasDecal('decal_roof_stripes', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.32, 0, w * 0.14, h);
        ctx.fillRect(w * 0.54, 0, w * 0.14, h);
        ctx.fillStyle = accentHex;
        ctx.fillRect(w * 0.29, 0, w * 0.018, h);
        ctx.fillRect(w * 0.692, 0, w * 0.018, h);
    }, { width: 512, height: 512, roughness: 0.24, metalness: 0.08 });

    const plateDecal = makeCanvasDecal('decal_license_plate', (ctx, w, h) => {
        ctx.fillStyle = '#181C24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F5F7FA';
        ctx.font = 'bold 104px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('V8-QUAD', w * 0.5, h * 0.54, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hellfire_crimson;
        const lx = rHex(applied.accentColor, p.light);
        const ax = rHex(applied.accentColor, p.accent);
        const matte = applied.colorway === 'obsidian_matte';
        if (matByName.mat_muscle_body) {
            matByName.mat_muscle_body.color.set(p.body);
            setBasePbr(matByName.mat_muscle_body, { roughness: matte ? 0.56 : 0.18, metalness: matte ? 0.12 : 0.16 });
        }
        if (matByName.mat_muscle_rim) matByName.mat_muscle_rim.color.set(p.rim);
        if (matByName.mat_muscle_caliper) matByName.mat_muscle_caliper.color.set(p.caliper);
        if (matByName.mat_muscle_accent) matByName.mat_muscle_accent.color.set(ax);
        if (matByName.mat_muscle_headlight) {
            matByName.mat_muscle_headlight.color.set(lx);
            setDayEmissive(matByName.mat_muscle_headlight, lx, 0.30);
            setNightEmissive(matByName.mat_muscle_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.05 * S,
        trunkSlopeDrop: 0.04 * S,
        hoodLength: 1.28 * S,
        trunkLength: 0.78 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.054 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.054 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('muscle_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.062 * S, 0.28 * S, 0.014 * S, 2, 2.5)), matTrim);
    splitter.position.set(0, L.groundClearance + 0.022 * S, L.length * 0.5 - 0.01 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.62, 0.22 * S, 0.08 * S, 0.024 * S, 0.046 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.28 * S, L.length * 0.5 - 0.008 * S);
    const grilleBar = makeMesh('front_grille_bar', makeRoundedBox(L.width * 0.56, 0.028 * S, 0.036 * S, 0.006 * S, 1, 2.6), matChrome);
    grilleBar.position.set(0, L.groundClearance + 0.28 * S, L.length * 0.5 + 0.016 * S);
    const hoodBulge = makeMesh('hood_power_bulge', bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.075 * S, 1.08 * S, 0.024 * S, 2, 2.4, 0.86)), matBody);
    hoodBulge.position.set(0, L.beltlineY + 0.018 * S, L.frontAxleZ - 0.06 * S);
    chassisPivot.add(splitter, grille, grilleBar, hoodBulge);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`splitter_rod_${tag}`, [sgn * 0.42 * S, L.groundClearance + 0.04 * S, L.length * 0.5 + 0.08 * S], [sgn * 0.36 * S, L.groundClearance + 0.19 * S, L.length * 0.5 - 0.01 * S], 0.011 * S, matChrome, { parent: chassisPivot });
        const pin = makeMesh(`hood_pin_${tag}`, makeRoundedBox(0.052 * S, 0.018 * S, 0.052 * S, 0.006 * S, 1, 2.4), matChrome);
        pin.position.set(sgn * 0.52 * S, L.beltlineY - 0.022 * S, L.length * 0.5 - 0.24 * S);
        chassisPivot.add(pin);
    }

    const towHook = makeMesh('front_tow_hook_r', makeRoundedBox(0.095 * S, 0.024 * S, 0.11 * S, 0.008 * S, 1, 2.4), matAccent);
    towHook.position.set(-0.56 * S, L.groundClearance + 0.085 * S, L.length * 0.5 + 0.055 * S);
    chassisPivot.add(towHook);

    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.17 * S, 0.20 * S, 0.016 * S, 2, 2.6)), matTrim);
    diffuser.position.set(0, L.groundClearance + 0.082 * S, -L.length * 0.5 + 0.015 * S);
    chassisPivot.add(diffuser);

    for (const [idx, fx] of [-0.30, -0.10, 0.10, 0.30].entries()) {
        const fin = makeMesh(`diffuser_fin_${idx + 1}`, makeRoundedBox(0.024 * S, 0.13 * S, 0.16 * S, 0.006 * S, 1, 2.4), matTrim);
        fin.position.set(fx * S, L.groundClearance + 0.068 * S, -L.length * 0.5 - 0.032 * S);
        chassisPivot.add(fin);
    }

    const exhaustTipGeo = makeLatheProfile([
        [0, 0],
        [L.rExhaust * 0.92, 0],
        [L.rExhaust, 0.03 * S],
        [L.rExhaust * 1.06, 0.24 * S],
        [L.rExhaust * 0.84, 0.24 * S],
        [L.rExhaust * 0.78, 0.05 * S],
        [0, 0.05 * S]
    ], 12);
    exhaustTipGeo.rotateX(Math.PI * 0.5);

    const exhaustCoreGeo = makeLatheProfile([
        [0, 0],
        [L.rExhaust * 0.72, 0],
        [L.rExhaust * 0.72, 0.14 * S],
        [0, 0.14 * S]
    ], 10);
    exhaustCoreGeo.rotateX(Math.PI * 0.5);

    const mufflerGeo = makeRoundedBox(0.30 * S, 0.13 * S, 0.42 * S, 0.032 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const muf = makeMesh(`muffler_can_${tag}`, mufflerGeo, matExhaustBurn);
        muf.position.set(sgn * 0.56 * S, L.groundClearance + 0.088 * S, -L.length * 0.5 + 0.24 * S);
        chassisPivot.add(muf);
    }
    mufflerGeo.dispose();

    const quadExhaustXs = [0.64, 0.50, -0.50, -0.64];
    for (const [idx, exX] of quadExhaustXs.entries()) {
        const yTip = L.groundClearance + 0.085 * S;
        const zTip = -L.length * 0.5 - 0.11 * S;
        const tip = markNamedPart(makeMesh(`exhaust_tip_${idx + 1}`, exhaustTipGeo, matChrome));
        tip.position.set(exX * S, yTip, zTip);
        const core = makeMesh(`exhaust_core_${idx + 1}`, exhaustCoreGeo, matSoot);
        core.position.set(exX * S, yTip, zTip + 0.06 * S);
        chassisPivot.add(tip, core);
        addSocket(`thruster_fx_${idx + 1}`, chassisPivot, [exX * S, yTip, zTip - 0.13 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    exhaustTipGeo.dispose();
    exhaustCoreGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`side_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 1.48 * S, 0.018 * S, 2, 2.5)), matTrim);
        skirt.position.set(sgn * (L.width * 0.5 + 0.018 * S), L.groundClearance + 0.048 * S, 0.04 * S);
        const scoop = makeMesh(`side_scoop_${tag}`, makeRecessedPanel(0.065 * S, 0.22 * S, 0.34 * S, 0.022 * S, 0.036 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        scoop.position.set(sgn * (L.width * 0.5 + 0.008 * S), L.groundClearance + 0.36 * S, L.doorRearZ - 0.22 * S);
        chassisPivot.add(skirt, scoop);
    }

    const gh = buildVehicleGreenhouse('muscle_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.44,
        roofHalfW: L.width * 0.36,
        frontBotZ: L.doorFrontZ,
        frontTopZ: 0.10 * S,
        rearBotZ: -1.34 * S,
        rearTopZ: -0.78 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    mountSurfaceDecal('roof_racing_stripes', gh.roofMesh, roofStripeDecal, [L.width * 0.56, 0.78 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    for (let i = 0; i < 4; i++) {
        const t = (i + 0.5) / 4;
        const lz = -0.84 * S - t * 0.42 * S;
        const ly = L.roofY - 0.10 * S - t * 0.46 * S;
        const lw = (L.width * 0.64) + t * 0.10 * S;
        const louver = makeMesh(`rear_louver_${i + 1}`, makeRoundedBox(lw, 0.022 * S, 0.088 * S, 0.006 * S, 1, 2.4), matTrim);
        louver.rotation.x = 0.22;
        louver.position.set(0, ly, lz);
        chassisPivot.add(louver);
    }

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass, accent: matAccent });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: accentHex
    }, { trim: matTrim });

    const hlLensGeo = makeLatheProfile([[0, 0], [L.rHeadlight, 0], [L.rHeadlight * 0.92, 0.032 * S], [0, 0.036 * S]], 12);
    hlLensGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.21 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.38 * S, 0.17 * S, 0.08 * S, 0.022 * S, 0.040 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.68 * S, hlY, L.length * 0.5 - 0.012 * S);
        const hlOuter = makeMesh(`headlight_outer_${tag}`, hlLensGeo, matHeadlight, false);
        hlOuter.position.set(sgn * 0.76 * S, hlY, L.length * 0.5 + 0.006 * S);
        const hlInner = makeMesh(`headlight_inner_${tag}`, hlLensGeo, matHeadlight, false);
        hlInner.position.set(sgn * 0.60 * S, hlY, L.length * 0.5 + 0.006 * S);
        chassisPivot.add(hlBezel, hlOuter, hlInner);
    }
    hlLensGeo.dispose();

    const tailPanel = makeMesh('rear_tail_panel', makeRecessedPanel(L.width * 0.88, 0.22 * S, 0.075 * S, 0.024 * S, 0.034 * S, 0.008 * S), matTrim);
    tailPanel.rotation.y = Math.PI;
    tailPanel.position.set(0, L.beltlineY - 0.18 * S, -L.length * 0.5 + 0.014 * S);
    chassisPivot.add(tailPanel);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let b = 0; b < 3; b++) {
            const bx = sgn * (0.50 + b * 0.125) * S;
            const bar = makeMesh(`taillight_bar_${tag}${b + 1}`, makeRoundedBox(0.072 * S, 0.125 * S, 0.032 * S, 0.010 * S, 1, 2.6), matTaillight, false);
            bar.position.set(bx, L.beltlineY - 0.18 * S, -L.length * 0.5 - 0.012 * S);
            chassisPivot.add(bar);
        }
    }

    const plateBack = makeMesh('license_plate_frame', makeRoundedBox(0.36 * S, 0.17 * S, 0.024 * S, 0.006 * S, 1, 2.4), matTrim);
    plateBack.position.set(0, L.beltlineY - 0.20 * S, -L.length * 0.5 - 0.014 * S);
    chassisPivot.add(plateBack);
    mountSurfaceDecal('rear_license_plate', plateBack, plateDecal, [0.33 * S, 0.15 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    const fuelCap = makeMesh('fuel_cap_l', makeRoundedBox(0.028 * S, 0.105 * S, 0.105 * S, 0.012 * S, 1, 2.4), matChrome);
    fuelCap.position.set(L.width * 0.5 + 0.004 * S, L.beltlineY - 0.14 * S, L.rearAxleZ - 0.12 * S);
    chassisPivot.add(fuelCap);

    makeStrutBetween('rear_antenna_r', [-L.width * 0.42, L.beltlineY - 0.04 * S, -L.length * 0.5 + 0.22 * S], [-L.width * 0.44, L.roofY - 0.04 * S, -L.length * 0.5 + 0.12 * S], [0.010 * S, 0.005 * S], matChrome, { parent: chassisPivot });

    if (hasSupercharger) {
        const bZ = L.frontAxleZ - 0.06 * S;
        const blowerCase = markNamedPart(makeMesh('supercharger_case', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.22 * S, 0.44 * S, 0.028 * S, 2, 2.4)), matChrome));
        blowerCase.position.set(0, L.beltlineY + 0.11 * S, bZ);
        const blowerScoop = markNamedPart(makeMesh('supercharger_scoop', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.14 * S, 0.40 * S, 0.026 * S, 2, 2.3, 0.90)), matChrome));
        blowerScoop.position.set(0, L.beltlineY + 0.27 * S, bZ + 0.03 * S);
        const blowerMouth = makeMesh('supercharger_mouth', makeRecessedPanel(0.33 * S, 0.10 * S, 0.05 * S, 0.016 * S, 0.028 * S, 0.006 * S), matTrim);
        blowerMouth.position.set(0, L.beltlineY + 0.27 * S, bZ + 0.22 * S);
        const snout = makeMesh('supercharger_snout', makeRoundedBox(0.11 * S, 0.10 * S, 0.20 * S, 0.018 * S, 1, 2.4), matChrome);
        snout.position.set(0, L.beltlineY + 0.13 * S, bZ + 0.26 * S);

        const pulleyGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.04 * S], [0, 0.04 * S]], 12);
        pulleyGeo.rotateX(Math.PI * 0.5);
        const pulleyTop = makeMesh('blower_pulley_top', pulleyGeo, matTrim);
        pulleyTop.position.set(0, L.beltlineY + 0.13 * S, bZ + 0.35 * S);
        pulleyGeo.dispose();

        const belt = makeMesh('blower_drive_belt', makeRoundedBox(0.105 * S, 0.15 * S, 0.032 * S, 0.008 * S, 1, 2.4), matSoot);
        belt.position.set(0, L.beltlineY + 0.06 * S, bZ + 0.37 * S);
        chassisPivot.add(blowerCase, blowerScoop, blowerMouth, snout, pulleyTop, belt);

        const valveGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.014 * S], [0, 0.014 * S]], 10);
        valveGeo.rotateX(Math.PI * 0.5);
        for (const [idx, vx] of [-0.095, 0, 0.095].entries()) {
            const valve = makeMesh(`blower_butterfly_${idx + 1}`, valveGeo, matAccent);
            valve.position.set(vx * S, L.beltlineY + 0.27 * S, bZ + 0.236 * S);
            chassisPivot.add(valve);
        }
        valveGeo.dispose();

        const wingBlade = markNamedPart(makeMesh('rear_wing_blade', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.048 * S, 0.24 * S, 0.014 * S, 2, 2.4)), matTrim));
        wingBlade.rotation.x = 0.08;
        wingBlade.position.set(0, L.beltlineY + 0.21 * S, -L.length * 0.5 + 0.14 * S);
        chassisPivot.add(wingBlade);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`rear_wing_strut_${tag}`, [sgn * 0.56 * S, L.beltlineY - 0.05 * S, -L.length * 0.5 + 0.20 * S], [sgn * 0.56 * S, L.beltlineY + 0.20 * S, -L.length * 0.5 + 0.14 * S], 0.026 * S, matTrim, { parent: chassisPivot });
            const endplate = makeMesh(`wing_endplate_${tag}`, makeRoundedBox(0.024 * S, 0.15 * S, 0.28 * S, 0.008 * S, 1, 2.4), matBody);
            endplate.position.set(sgn * (L.width * 0.47), L.beltlineY + 0.21 * S, -L.length * 0.5 + 0.14 * S);
            chassisPivot.add(endplate);
        }
    } else {
        const ducktail = makeMesh('rear_ducktail_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.09 * S, 0.14 * S, 0.018 * S, 2, 2.4)), matBody);
        ducktail.rotation.x = 0.32;
        ducktail.position.set(0, L.beltlineY - 0.01 * S, -L.length * 0.5 + 0.11 * S);
        chassisPivot.add(ducktail);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.35 * S, -0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_muscle_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}