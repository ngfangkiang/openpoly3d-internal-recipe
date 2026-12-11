// Asset: dune_buggy_frame | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Exposed tubular spaceframe dune buggy with long-travel suspension, roll cage, rear engine bay & hinged service hatch.

export const meta = {
    id: 'dune_buggy_frame',
    name: 'Dune Buggy Frame',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_hatch', 'offroad_suspension'],
    sceneTags: ['vehicle', 'buggy', 'dune_buggy', 'offroad', 'tubular_frame', 'racing', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'baja_sand', options: ['baja_sand', 'rally_crimson', 'desert_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.84, min: 3.52, max: 4.16, step: 0.16 },
        cageKit: { type: 'select', group: 'structure', default: 'rally_full', options: ['rally_full', 'bare_frame', 'expedition_rack'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Baja Rally Full', values: { colorway: 'baja_sand', accentColor: '', chassisLength: 3.84, cageKit: 'rally_full', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimalist Bare Frame', values: { colorway: 'rally_crimson', accentColor: '', chassisLength: 3.52, cageKit: 'bare_frame', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Expedition Open Hatch', values: { colorway: 'baja_sand', accentColor: '', chassisLength: 4.16, cageKit: 'expedition_rack', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Desert Stealth', values: { colorway: 'desert_stealth', accentColor: '#00E5FF', chassisLength: 3.84, cageKit: 'rally_full', openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crimson Bare Service', values: { colorway: 'rally_crimson', accentColor: '#FF9E2C', chassisLength: 4.0, cageKit: 'bare_frame', openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_rally_arch', 'offroad_spare_wheel_rack', 'baja_race_driver', 'desert_sand_ramp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeWheelWellChassis, buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['baja_sand', 'rally_crimson', 'desert_stealth'], 'baja_sand');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.52, 4.16, 3.84);
    const cageKit = pick(options.cageKit, ['rally_full', 'bare_frame', 'expedition_rack'], 'rally_full');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, cageKit, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        baja_sand: { frame: '#D97B29', panel: '#E2C285', trim: '#2A2F38', rim: '#C2CDD8', spring: '#E63946', light: '#FFBE3B', numberBg: '#FFF6E5', numberInk: '#1D222B' },
        rally_crimson: { frame: '#C93B4B', panel: '#EEF5FB', trim: '#232830', rim: '#D4A24C', spring: '#FF9E2C', light: '#FF9E2C', numberBg: '#1D222B', numberInk: '#FFF6E5' },
        desert_stealth: { frame: '#3A434F', panel: '#525964', trim: '#1C2026', rim: '#8892A0', spring: '#00E5FF', light: '#00E5FF', numberBg: '#232830', numberInk: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.baja_sand;
    const lightHex = resolveHex(accentColor, pal.light);
    const springHex = resolveHex(accentColor, pal.spring);

    const hasLightbar = cageKit !== 'bare_frame';
    const hasSpareTire = cageKit !== 'bare_frame';
    const hasExpeditionBasket = cageKit === 'expedition_rack';

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.56 * S,
        groundClearance: 0.34 * S,
        beltlineY: 0.86 * S,
        roofY: 1.66 * S,
        rWheel: 0.44 * S,
        tireW: 0.34 * S,
        frontAxleZ: chassisLength * 0.34 * S,
        rearAxleZ: -chassisLength * 0.33 * S,
        trackHalfW: 0.96 * S,
        cockpitFrontZ: 0.62 * S,
        cockpitRearZ: -0.52 * S,
        seatZ: -0.06 * S,
        cageHalfW: 0.68 * S,
        roofHalfW: 0.54 * S,
        rTube: 0.032 * S,
        rTubeSub: 0.022 * S,
        hatchHingeY: 1.24 * S,
        hatchHingeZ: -0.62 * S,
        hatchRearZ: -chassisLength * 0.44 * S,
        hatchHalfW: 0.56 * S,
        rShockSpring: 0.044 * S,
        shockLen: 0.46 * S
    });

    const matFrame = makeMat('mat_buggy_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.32, metalness: 0.34, hdrMetalness: 0.68, hdrClearcoat: 0.55,
        weathering: roleProfile.weatheringPreset
    });
    const matPanel = makeMat('mat_buggy_panel', 'primary_surface', {
        color: pal.panel, roughness: 0.38, metalness: 0.14, hdrClearcoat: 0.45,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_buggy_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matSeat = makeMat('mat_buggy_seat', 'cloth_accent', {
        color: '#2C313A', roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTire = makeMat('mat_buggy_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_buggy_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_buggy_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_buggy_caliper', 'primary_surface', {
        color: springHex, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_buggy_chrome', 'metal_hardware', {
        color: '#D2DCE6', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matEngine = makeMat('mat_buggy_engine', 'metal_hardware', {
        color: '#5C6470', roughness: 0.42, metalness: 0.52, hdrMetalness: 0.80
    });
    const matSpring = makeMat('mat_buggy_spring', 'primary_surface', {
        color: springHex, roughness: 0.30, metalness: 0.26, hdrClearcoat: 0.5
    });
    const matJerry = makeMat('mat_buggy_jerry', 'cloth_accent', {
        color: '#B8322E', roughness: 0.62, metalness: 0.08
    });
    const matLight = makeMat('mat_buggy_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_buggy_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalNumberMat = makeCanvasDecal('mat_buggy_number_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.numberBg;
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = pal.frame;
        ctx.lineWidth = 18;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = pal.frame;
        ctx.fillRect(36, 36, w - 72, 68);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAJA RALLY', w * 0.5, 70, w - 96);
        ctx.fillStyle = pal.numberInk;
        ctx.font = 'bold 210px sans-serif';
        ctx.fillText('47', w * 0.5, h * 0.62, w - 80);
    }, { width: 512, height: 384, roughness: 0.42, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.baja_sand;
        const lx = rHex(applied.accentColor, p.light);
        const sx = rHex(applied.accentColor, p.spring);
        if (matByName.mat_buggy_frame) matByName.mat_buggy_frame.color.set(p.frame);
        if (matByName.mat_buggy_panel) matByName.mat_buggy_panel.color.set(p.panel);
        if (matByName.mat_buggy_trim) matByName.mat_buggy_trim.color.set(p.trim);
        if (matByName.mat_buggy_rim) matByName.mat_buggy_rim.color.set(p.rim);
        if (matByName.mat_buggy_spring) matByName.mat_buggy_spring.color.set(sx);
        if (matByName.mat_buggy_caliper) matByName.mat_buggy_caliper.color.set(sx);
        if (matByName.mat_buggy_light) {
            matByName.mat_buggy_light.color.set(lx);
            setDayEmissive(matByName.mat_buggy_light, lx, 0.28);
            setNightEmissive(matByName.mat_buggy_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-7, 7], z: [-7, 7] }
    }));

    // 1. Lower sculpted skid-tub chassis with open cockpit cutout & generous off-road wheel arches
    const tubGeo = makeWheelWellChassis({
        length: L.length * 0.90,
        width: L.width * 0.88,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY - 0.04 * S,
        hoodSlopeDrop: 0.14 * S,
        trunkSlopeDrop: 0.08 * S,
        hoodLength: 0.88 * S,
        trunkLength: 0.72 * S,
        cockpitCutout: { zRear: L.cockpitRearZ, zFront: L.cockpitFrontZ, floorY: L.groundClearance + 0.08 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.10 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.10 * S, tireWidth: L.tireW }
        ]
    });
    const lowerTub = markNamedPart(makeMesh('buggy_lower_tub', tubGeo, matPanel));
    chassisPivot.add(lowerTub);
    tubGeo.dispose();

    // Heavy front bash skid plate + nose hood panel + recessed radiator grille
    const skidPlate = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.055 * S, 0.68 * S, 0.014 * S, 2, 2.5)), matChrome);
    skidPlate.position.set(0, L.groundClearance + 0.10 * S, L.length * 0.43);
    skidPlate.rotation.x = -0.42;
    const noseHood = makeMesh('front_nose_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.055 * S, 0.76 * S, 0.016 * S, 2, 2.5, 0.86)), matPanel);
    noseHood.position.set(0, L.beltlineY - 0.11 * S, L.cockpitFrontZ + 0.44 * S);
    noseHood.rotation.x = 0.24;
    const noseGrille = makeMesh('front_nose_grille', makeRecessedPanel(0.76 * S, 0.24 * S, 0.08 * S, 0.024 * S, 0.042 * S, 0.008 * S), matTrim);
    noseGrille.position.set(0, L.groundClearance + 0.26 * S, L.length * 0.445);
    chassisPivot.add(skidPlate, noseHood, noseGrille);

    mountSurfaceDecal('hood_number_plate', noseHood, decalNumberMat, [0.46 * S, 0.34 * S], {
        face: '+y', surfaceOffset: 0.005, conformToSurface: 'auto', parent: noseHood
    });

    // Front tubular bull-bar bumper + tow hooks
    const bullZ = L.length * 0.49;
    const bullBarGeo = makeTaperedTube([
        [-0.58 * S, L.groundClearance + 0.16 * S, bullZ - 0.10 * S],
        [-0.50 * S, L.groundClearance + 0.24 * S, bullZ + 0.06 * S],
        [-0.32 * S, L.groundClearance + 0.44 * S, bullZ + 0.03 * S],
        [0.32 * S, L.groundClearance + 0.44 * S, bullZ + 0.03 * S],
        [0.50 * S, L.groundClearance + 0.24 * S, bullZ + 0.06 * S],
        [0.58 * S, L.groundClearance + 0.16 * S, bullZ - 0.10 * S]
    ], L.rTube * 0.92, 20, 8, { capEnds: true });
    chassisPivot.add(markNamedPart(makeMesh('front_bull_bar', bullBarGeo, matFrame)));
    bullBarGeo.dispose();

    makeStrutBetween('bull_lower_bar', [-0.52 * S, L.groundClearance + 0.16 * S, bullZ + 0.02 * S], [0.52 * S, L.groundClearance + 0.16 * S, bullZ + 0.02 * S], L.rTubeSub, matTrim, { parent: chassisPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bull_brace_${tag}`, [sgn * 0.36 * S, L.groundClearance + 0.40 * S, bullZ + 0.02 * S], [sgn * 0.42 * S, L.beltlineY - 0.12 * S, L.cockpitFrontZ + 0.56 * S], L.rTubeSub, matFrame, { parent: chassisPivot });
        const towHook = makeMesh(`front_tow_hook_${tag}`, makeRoundedBox(0.055 * S, 0.055 * S, 0.11 * S, 0.014 * S, 2, 2.4), matSpring);
        towHook.position.set(sgn * 0.28 * S, L.groundClearance + 0.15 * S, bullZ + 0.05 * S);
        chassisPivot.add(towHook);
    }

    // 2. Full welded tubular exoskeleton roll cage (primary hero silhouette)
    const cageGroup = markNamedPart(makeGroup('tubular_roll_cage'));
    chassisPivot.add(cageGroup);
    const roofFrontZ = L.cockpitFrontZ - 0.34 * S;
    const roofRearZ = L.cockpitRearZ - 0.12 * S;
    const rearTailZ = -L.length * 0.45;
    const frontShockZ = L.frontAxleZ;
    const rearShockZ = L.rearAxleZ;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        // Continuous outer side hoop: front shock tower -> A-pillar -> roof rail -> C-pillar -> rear tail
        const sideRailGeo = makeTaperedTube([
            [sgn * 0.46 * S, L.beltlineY - 0.08 * S, frontShockZ + 0.12 * S],
            [sgn * L.cageHalfW, L.beltlineY + 0.02 * S, L.cockpitFrontZ + 0.06 * S],
            [sgn * L.roofHalfW, L.roofY, roofFrontZ],
            [sgn * L.roofHalfW, L.roofY, roofRearZ],
            [sgn * 0.54 * S, L.beltlineY + 0.10 * S, rearTailZ + 0.14 * S],
            [sgn * 0.50 * S, L.groundClearance + 0.22 * S, rearTailZ]
        ], L.rTube, 26, 8, { capEnds: true });
        cageGroup.add(makeMesh(`cage_main_rail_${tag}`, sideRailGeo, matFrame));
        sideRailGeo.dispose();

        // Lower sill rocker rail + side door intrusion bar
        makeStrutBetween(`cage_rocker_${tag}`, [sgn * L.cageHalfW, L.groundClearance + 0.14 * S, L.cockpitFrontZ + 0.12 * S], [sgn * L.cageHalfW, L.groundClearance + 0.14 * S, L.cockpitRearZ - 0.18 * S], L.rTube * 0.92, matFrame, { parent: cageGroup, embed: 0.025 * S });
        makeStrutBetween(`cage_side_bar_${tag}`, [sgn * L.cageHalfW, L.groundClearance + 0.26 * S, L.cockpitFrontZ + 0.02 * S], [sgn * L.cageHalfW, L.beltlineY - 0.04 * S, L.cockpitRearZ - 0.04 * S], L.rTubeSub, matFrame, { parent: cageGroup, embed: 0.025 * S });

        // B-pillar vertical main hoop leg + front shock-tower vertical strut + rear firewall diagonal
        makeStrutBetween(`cage_bpillar_${tag}`, [sgn * L.cageHalfW, L.groundClearance + 0.14 * S, L.cockpitRearZ - 0.04 * S], [sgn * L.roofHalfW, L.roofY - 0.01 * S, roofRearZ], L.rTube, matFrame, { parent: cageGroup, embed: 0.025 * S });
        makeStrutBetween(`cage_front_tower_${tag}`, [sgn * 0.46 * S, L.groundClearance + 0.18 * S, frontShockZ], [sgn * 0.46 * S, L.beltlineY - 0.06 * S, frontShockZ], L.rTubeSub, matFrame, { parent: cageGroup, embed: 0.025 * S });
        makeStrutBetween(`cage_rear_tower_${tag}`, [sgn * 0.52 * S, L.groundClearance + 0.20 * S, rearShockZ], [sgn * 0.54 * S, L.beltlineY + 0.14 * S, rearShockZ], L.rTubeSub, matFrame, { parent: cageGroup, embed: 0.025 * S });
        makeStrutBetween(`cage_apillar_lower_${tag}`, [sgn * L.cageHalfW, L.groundClearance + 0.14 * S, L.cockpitFrontZ + 0.06 * S], [sgn * L.cageHalfW, L.beltlineY + 0.02 * S, L.cockpitFrontZ + 0.06 * S], L.rTube * 0.92, matFrame, { parent: cageGroup, embed: 0.025 * S });

        // Side number plate panel clipped between rocker & side bar
        const sidePlate = makeMesh(`side_number_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.26 * S, 0.48 * S, 0.010 * S, 2, 2.5)), matPanel);
        sidePlate.position.set(sgn * (L.cageHalfW + 0.012 * S), L.groundClearance + 0.32 * S, -0.02 * S);
        cageGroup.add(sidePlate);
    }

    // Transverse roll-cage crossbars + roof X-brace + B-pillar firewall X-brace
    makeStrutBetween('cage_windshield_header', [-L.roofHalfW, L.roofY, roofFrontZ], [L.roofHalfW, L.roofY, roofFrontZ], L.rTube, matFrame, { parent: cageGroup, embed: 0.025 * S });
    makeStrutBetween('cage_b_hoop_top', [-L.roofHalfW, L.roofY, roofRearZ], [L.roofHalfW, L.roofY, roofRearZ], L.rTube, matFrame, { parent: cageGroup, embed: 0.025 * S });
    makeStrutBetween('cage_dash_bar', [-L.cageHalfW, L.beltlineY + 0.02 * S, L.cockpitFrontZ + 0.04 * S], [L.cageHalfW, L.beltlineY + 0.02 * S, L.cockpitFrontZ + 0.04 * S], L.rTubeSub, matFrame, { parent: cageGroup, embed: 0.025 * S });
    makeStrutBetween('cage_rear_bumper_top', [-0.54 * S, L.beltlineY + 0.08 * S, rearTailZ + 0.12 * S], [0.54 * S, L.beltlineY + 0.08 * S, rearTailZ + 0.12 * S], L.rTube * 0.9, matFrame, { parent: cageGroup, embed: 0.025 * S });
    makeStrutBetween('cage_rear_bumper_bot', [-0.52 * S, L.groundClearance + 0.22 * S, rearTailZ], [0.52 * S, L.groundClearance + 0.22 * S, rearTailZ], L.rTube * 0.9, matTrim, { parent: cageGroup, embed: 0.025 * S });
    // Roof X-brace (offset slightly in Y to avoid coplanar overlap)
    makeStrutBetween('cage_roof_x_a', [-L.roofHalfW, L.roofY + 0.008 * S, roofFrontZ], [L.roofHalfW, L.roofY + 0.008 * S, roofRearZ], L.rTubeSub * 0.9, matFrame, { parent: cageGroup, embed: 0.02 * S });
    makeStrutBetween('cage_roof_x_b', [L.roofHalfW, L.roofY - 0.008 * S, roofFrontZ], [-L.roofHalfW, L.roofY - 0.008 * S, roofRearZ], L.rTubeSub * 0.9, matFrame, { parent: cageGroup, embed: 0.02 * S });
    // B-pillar harness bar & diagonal
    makeStrutBetween('cage_harness_bar', [-L.cageHalfW * 0.92, L.beltlineY + 0.16 * S, L.cockpitRearZ - 0.04 * S], [L.cageHalfW * 0.92, L.beltlineY + 0.16 * S, L.cockpitRearZ - 0.04 * S], L.rTubeSub, matTrim, { parent: cageGroup, embed: 0.02 * S });
    makeStrutBetween('cage_b_diag', [-L.cageHalfW * 0.88, L.groundClearance + 0.24 * S, L.cockpitRearZ - 0.05 * S], [L.roofHalfW * 0.92, L.roofY - 0.04 * S, roofRearZ], L.rTubeSub * 0.88, matFrame, { parent: cageGroup, embed: 0.02 * S });

    // 3. Open-air 2-seat racing cockpit interior + center shifter console
    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width * 0.94, groundClearance: L.groundClearance,
        beltlineY: L.beltlineY, doorFrontZ: L.cockpitFrontZ, seatZ: L.seatZ, hudColor: lightHex
    }, { trim: matTrim, interior: matSeat, body: matFrame, hardware: matChrome });

    const centerConsole = makeMesh('cockpit_center_tunnel', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.20 * S, 0.94 * S, 0.018 * S, 2, 2.5)), matTrim);
    centerConsole.position.set(0, L.groundClearance + 0.18 * S, 0.08 * S);
    const shifterKnob = makeMesh('cockpit_shifter_knob', makeRoundedBox(0.052 * S, 0.068 * S, 0.052 * S, 0.020 * S, 2, 2.4), matSpring);
    shifterKnob.position.set(0, L.groundClearance + 0.44 * S, 0.22 * S);
    makeStrutBetween('cockpit_shifter_rod', [0, L.groundClearance + 0.24 * S, 0.20 * S], [0, L.groundClearance + 0.42 * S, 0.22 * S], 0.012 * S, matChrome, { parent: chassisPivot });
    chassisPivot.add(centerConsole, shifterKnob);

    // 4. Exposed rear engine bay (V-engine block, valve covers, dual intake filters, radiator & up-swept stinger exhausts)
    const engZ = L.rearAxleZ + 0.04 * S;
    const engY = L.groundClearance + 0.28 * S;
    const engineBlock = makeMesh('rear_engine_block', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.56 * S, 0.024 * S, 2, 2.5)), matEngine);
    engineBlock.position.set(0, engY, engZ);
    const intakePlenum = makeMesh('engine_intake_plenum', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.44 * S, 0.020 * S, 2, 2.5)), matChrome);
    intakePlenum.position.set(0, engY + 0.22 * S, engZ + 0.02 * S);
    const rearRadiator = makeMesh('rear_radiator_core', makeRecessedPanel(0.74 * S, 0.32 * S, 0.09 * S, 0.028 * S, 0.042 * S, 0.008 * S), matEngine);
    rearRadiator.position.set(0, L.beltlineY + 0.06 * S, L.cockpitRearZ - 0.18 * S);
    rearRadiator.rotation.x = -0.32;
    chassisPivot.add(engineBlock, intakePlenum, rearRadiator);

    const filterGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.072 * S, 0.03 * S], [0.056 * S, 0.16 * S], [0, 0.16 * S]], 10);
    filterGeo.rotateX(-Math.PI * 0.5);
    const exhaustTipGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.050 * S, 0.02 * S], [0.050 * S, 0.18 * S], [0.034 * S, 0.18 * S], [0.034 * S, 0.04 * S], [0, 0.04 * S]], 10);
    exhaustTipGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const valveCover = makeMesh(`engine_valve_cover_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.48 * S, 0.018 * S, 2, 2.5)), matFrame);
        valveCover.position.set(sgn * 0.24 * S, engY + 0.14 * S, engZ);
        valveCover.rotation.z = -sgn * 0.42;
        const airFilter = makeMesh(`engine_air_filter_${tag}`, filterGeo, matSpring);
        airFilter.position.set(sgn * 0.12 * S, engY + 0.26 * S, engZ - 0.18 * S);
        const exhaustPipeGeo = makeTaperedTube([
            [sgn * 0.24 * S, engY + 0.04 * S, engZ + 0.06 * S],
            [sgn * 0.34 * S, engY + 0.02 * S, engZ - 0.24 * S],
            [sgn * 0.30 * S, engY + 0.14 * S, rearTailZ - 0.02 * S]
        ], 0.036 * S, 12, 8, { capEnds: true });
        const exhaustPipe = makeMesh(`exhaust_pipe_${tag}`, exhaustPipeGeo, matChrome);
        exhaustPipeGeo.dispose();
        const exhaustTip = makeMesh(`exhaust_tip_${tag}`, exhaustTipGeo, matChrome);
        exhaustTip.position.set(sgn * 0.30 * S, engY + 0.14 * S, rearTailZ - 0.06 * S);
        chassisPivot.add(valveCover, airFilter, exhaustPipe, exhaustTip);
    }
    filterGeo.dispose();
    exhaustTipGeo.dispose();

    // 5. Articulated rear engine service hatch + coupled telescoping hydraulic struts
    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', chassisPivot, [0, L.hatchHingeY, L.hatchHingeZ], {
        role: 'engine_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 52] }
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [openAmount * (48 * Math.PI / 180), 0, 0] });
    const hatchLen = L.hatchHingeZ - L.hatchRearZ;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`hatch_rail_${tag}`, [sgn * L.hatchHalfW, 0, 0], [sgn * (L.hatchHalfW * 0.90), -0.26 * S, -hatchLen], L.rTubeSub, matFrame, { parent: hatchOffset, embed: 0.018 * S });
        buildTelescopingPiston(
            `hatch_piston_${tag}`,
            chassisPivot, [sgn * (L.hatchHalfW - 0.04 * S), L.beltlineY - 0.04 * S, L.hatchHingeZ - hatchLen * 0.56],
            hatchOffset, [sgn * (L.hatchHalfW - 0.04 * S), -0.14 * S, -hatchLen * 0.54],
            [0.018 * S, 0.011 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.3 }
        );
    }
    makeStrutBetween('hatch_rear_bar', [-L.hatchHalfW * 0.90, -0.26 * S, -hatchLen], [L.hatchHalfW * 0.90, -0.26 * S, -hatchLen], L.rTubeSub, matFrame, { parent: hatchOffset, embed: 0.018 * S });
    const hatchLouver = makeMesh('hatch_louver_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.hatchHalfW * 1.62, 0.042 * S, hatchLen * 0.66, 0.012 * S, 2, 2.5)), matPanel);
    hatchLouver.position.set(0, -0.11 * S, -hatchLen * 0.48);
    hatchLouver.rotation.x = -0.24;
    hatchOffset.add(hatchLouver);

    // 6. Rally lighting (front bumper spotlights + rear tail light pods + optional roof lightbar)
    const lampHousingGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.095 * S, 0.04 * S], [0.095 * S, 0.11 * S], [0.082 * S, 0.12 * S], [0, 0.12 * S]], 12);
    lampHousingGeo.rotateX(Math.PI * 0.5);
    const lampLensGeo = makeLatheProfile([[0, 0], [0.080 * S, 0], [0.080 * S, 0.022 * S], [0.056 * S, 0.032 * S], [0, 0.034 * S]], 12);
    lampLensGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlPod = makeMesh(`headlight_pod_${tag}`, lampHousingGeo, matTrim);
        hlPod.position.set(sgn * 0.34 * S, L.groundClearance + 0.50 * S, bullZ - 0.02 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, lampLensGeo, matLight, false);
        hlLens.position.set(sgn * 0.34 * S, L.groundClearance + 0.50 * S, bullZ + 0.088 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.095 * S, 0.065 * S, 0.018 * S, 0.028 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.38 * S, L.beltlineY + 0.08 * S, rearTailZ + 0.09 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.19 * S, 0.055 * S, 0.024 * S, 0.008 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * 0.38 * S, L.beltlineY + 0.08 * S, rearTailZ + 0.062 * S);
        chassisPivot.add(hlPod, hlLens, tlBezel, tlLens);
    }
    lampHousingGeo.dispose();
    lampLensGeo.dispose();

    // 7. Structure kit variations (roof rally lightbar, angled rear spare wheel, expedition roof basket)
    if (hasLightbar) {
        const barHost = makeMesh('roof_lightbar_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.88 * S, 0.085 * S, 0.14 * S, 0.018 * S, 2, 2.5)), matTrim);
        barHost.position.set(0, L.roofY + 0.072 * S, roofFrontZ + 0.02 * S);
        const barLens = makeMesh('roof_lightbar_lens', makeRoundedBox(0.78 * S, 0.048 * S, 0.028 * S, 0.008 * S, 1, 2.8), matLight, false);
        barLens.position.set(0, L.roofY + 0.072 * S, roofFrontZ + 0.082 * S);
        chassisPivot.add(barHost, barLens);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`lightbar_mount_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.38 * S, L.roofY, roofFrontZ], [sgn * 0.38 * S, L.roofY + 0.06 * S, roofFrontZ + 0.02 * S], 0.016 * S, matTrim, { parent: chassisPivot });
        }
    }

    if (hasSpareTire) {
        const spareHost = makeGroup('spare_wheel_carrier');
        spareHost.position.set(0, -0.02 * S, -hatchLen * 0.42);
        spareHost.rotation.set(0.32, 0, Math.PI * 0.5);
        hatchOffset.add(spareHost);
        buildVehicleWheel('spare_wheel', spareHost, {
            scale: S, wheelR: L.rWheel * 0.84, tireW: L.tireW * 0.82, side: 'l', spokeCount: 6
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        makeStrutBetween('spare_strap_l', [-0.28 * S, -0.08 * S, -hatchLen * 0.24], [0, 0.14 * S, -hatchLen * 0.44], 0.018 * S, matTrim, { parent: hatchOffset });
        makeStrutBetween('spare_strap_r', [0.28 * S, -0.08 * S, -hatchLen * 0.24], [0, 0.14 * S, -hatchLen * 0.44], 0.018 * S, matTrim, { parent: hatchOffset });
    }

    if (hasExpeditionBasket) {
        const basketY = L.roofY + 0.12 * S;
        const basketZ = (roofFrontZ + roofRearZ) * 0.5 - 0.04 * S;
        const basketLen = Math.abs(roofFrontZ - roofRearZ) * 0.82;
        const basketW = L.roofHalfW * 1.72;
        const basketFloor = makeMesh('roof_basket_floor', bakeConvexEdgeHighlight(makeRoundedBox(basketW, 0.036 * S, basketLen, 0.010 * S, 2, 2.5)), matTrim);
        basketFloor.position.set(0, basketY - 0.04 * S, basketZ);
        chassisPivot.add(basketFloor);
        const bx = basketW * 0.48;
        const bzF = basketZ + basketLen * 0.46;
        const bzR = basketZ - basketLen * 0.46;
        makeStrutBetween('basket_rail_f', [-bx, basketY + 0.06 * S, bzF], [bx, basketY + 0.06 * S, bzF], 0.016 * S, matFrame, { parent: chassisPivot });
        makeStrutBetween('basket_rail_r', [-bx, basketY + 0.06 * S, bzR], [bx, basketY + 0.06 * S, bzR], 0.016 * S, matFrame, { parent: chassisPivot });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`basket_rail_${tag}`, [sgn * bx, basketY + 0.06 * S, bzF], [sgn * bx, basketY + 0.06 * S, bzR], 0.016 * S, matFrame, { parent: chassisPivot });
            makeStrutBetween(`basket_post_f_${tag}`, [sgn * bx, L.roofY, bzF], [sgn * bx, basketY + 0.06 * S, bzF], 0.016 * S, matTrim, { parent: chassisPivot });
            makeStrutBetween(`basket_post_r_${tag}`, [sgn * bx, L.roofY, bzR], [sgn * bx, basketY + 0.06 * S, bzR], 0.016 * S, matTrim, { parent: chassisPivot });
            const sandBoard = makeMesh(`sand_ladder_${tag}`, makeRecessedPanel(0.24 * S, 0.032 * S, basketLen * 0.86, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }), matSpring);
            sandBoard.position.set(sgn * (bx * 0.48), basketY + 0.004 * S, basketZ);
            chassisPivot.add(sandBoard);
        }
    }

    // 8. Hero asymmetry: left-rear desert whip antenna + flag, right-rear jerry can
    const whipBase = [L.cageHalfW * 0.78, L.beltlineY + 0.14 * S, rearTailZ + 0.16 * S];
    const whipTop = [L.cageHalfW * 0.86, L.roofY + 0.56 * S, rearTailZ - 0.06 * S];
    makeStrutBetween('desert_whip_mast', whipBase, whipTop, [0.012 * S, 0.006 * S], matTrim, { parent: chassisPivot });
    const whipFlag = makeMesh('desert_whip_flag', makeRoundedBox(0.016 * S, 0.16 * S, 0.24 * S, 0.005 * S, 1, 2.4, 0.5), matSpring);
    whipFlag.position.set(whipTop[0], whipTop[1] - 0.07 * S, whipTop[2] - 0.11 * S);
    chassisPivot.add(whipFlag);

    const jerryCan = makeMesh('rear_jerry_can', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.34 * S, 0.26 * S, 0.022 * S, 2, 2.5)), matJerry);
    jerryCan.position.set(-0.62 * S, L.groundClearance + 0.46 * S, L.cockpitRearZ - 0.24 * S);
    const jerryCap = makeMesh('rear_jerry_cap', makeRoundedBox(0.055 * S, 0.05 * S, 0.055 * S, 0.012 * S, 2, 2.4), matTrim);
    jerryCap.position.set(-0.62 * S, L.groundClearance + 0.64 * S, L.cockpitRearZ - 0.16 * S);
    chassisPivot.add(jerryCan, jerryCap);

    // 9. Long-travel double-wishbone suspension, coilover shocks & 4 articulated off-road wheels
    const springGeo = wrapRibbonOnSurface(L.rShockSpring, -L.shockLen * 0.34, L.shockLen * 0.34, {
        turns: 6, samples: 40, thickness: 0.014 * S, width: 0.014 * S, profile: 'round'
    });
    const shockBodyGeo = makeLatheProfile([[0, -L.shockLen * 0.48], [0.024 * S, -L.shockLen * 0.48], [0.024 * S, L.shockLen * 0.48], [0, L.shockLen * 0.48]], 8);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_diff_shaft_${axleTag}`, [-L.trackHalfW + 0.12 * S, L.rWheel, zPos], [L.trackHalfW - 0.12 * S, L.rWheel, zPos], 0.036 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hubX = sgn * (L.trackHalfW - 0.12 * S);
            const innerX = sgn * 0.44 * S;
            // Upper & lower wishbone A-arms
            makeStrutBetween(`wishbone_lo_f_${axleTag}${side}`, [innerX, L.groundClearance + 0.08 * S, zPos + 0.16 * S], [hubX, L.rWheel - 0.08 * S, zPos], 0.022 * S, matTrim, { parent: chassisPivot, embed: 0.02 * S });
            makeStrutBetween(`wishbone_lo_r_${axleTag}${side}`, [innerX, L.groundClearance + 0.08 * S, zPos - 0.16 * S], [hubX, L.rWheel - 0.08 * S, zPos], 0.022 * S, matTrim, { parent: chassisPivot, embed: 0.02 * S });
            makeStrutBetween(`wishbone_up_${axleTag}${side}`, [innerX, L.groundClearance + 0.24 * S, zPos], [hubX, L.rWheel + 0.10 * S, zPos], 0.020 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S });

            // Angled coilover shock assembly
            const shockGroup = makeGroup(`coilover_${axleTag}${side}`);
            shockGroup.position.set(sgn * 0.62 * S, L.rWheel + 0.22 * S, zPos);
            shockGroup.rotation.z = sgn * 0.36;
            shockGroup.add(makeMesh(`shock_body_${axleTag}${side}`, shockBodyGeo, matChrome));
            shockGroup.add(makeMesh(`shock_spring_${axleTag}${side}`, springGeo, matSpring));
            chassisPivot.add(shockGroup);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-34, 34] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    springGeo.dispose();
    shockBodyGeo.dispose();

    // 10. Hardware sockets & analytical physics colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.32 * S, L.groundClearance + 0.34 * S, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [-0.32 * S, L.groundClearance + 0.34 * S, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_mount', chassisPivot, [0, L.roofY + 0.06 * S, (roofFrontZ + roofRearZ) * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_buggy_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_buggy_cage',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, (L.beltlineY + L.roofY) * 0.5, (roofFrontZ + roofRearZ) * 0.5],
        halfExtents: [L.cageHalfW, (L.roofY - L.beltlineY) * 0.52, Math.abs(roofFrontZ - roofRearZ) * 0.65],
        layer: 'vehicle'
    });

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