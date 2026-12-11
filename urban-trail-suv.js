// Asset: urban_trail_suv | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Hero-Stylized 4x4 SUV
// Features: Wheel-well chassis, articulated doors & mirrors, LHD interior, asymmetric spare & roof rack

export const meta = {
    id: 'urban_trail_suv',
    name: 'Urban Trail SUV',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'roof_cargo'],
    sceneTags: ['vehicle', 'suv', '4x4', 'overland', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_sage', options: ['alpine_sage', 'canyon_terracotta', 'obsidian_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.12, min: 3.76, max: 4.48, step: 0.18 },
        hasRoofRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alpine Trail SUV', values: { colorway: 'alpine_sage', accentColor: '', chassisLength: 4.12, hasRoofRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact City Crossover', values: { colorway: 'canyon_terracotta', accentColor: '', chassisLength: 3.76, hasRoofRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Expedition Open', values: { colorway: 'alpine_sage', accentColor: '', chassisLength: 4.48, hasRoofRack: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Trailblazer', values: { colorway: 'obsidian_stealth', accentColor: '#FF9E2C', chassisLength: 4.12, hasRoofRack: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Urban Sport Open', values: { colorway: 'canyon_terracotta', accentColor: '#00E5FF', chassisLength: 4.30, hasRoofRack: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['expedition_cargo_trailer', 'city_asphalt_road_segment', 'overland_camp_gear_crate', 'highway_ev_charger_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_sage', 'canyon_terracotta', 'obsidian_stealth'], 'alpine_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.76, 4.48, 4.12);
    const hasRoofRack = options.hasRoofRack !== undefined ? Boolean(options.hasRoofRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofRack, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alpine_sage: { body: '#5D7B6F', roof: '#EEF5FB', trim: '#282E38', rim: '#C2CDD8', accent: '#E87A24', light: '#FFF3D6' },
        canyon_terracotta: { body: '#C45B3E', roof: '#2A2F38', trim: '#232730', rim: '#D4A24C', accent: '#FFBE0B', light: '#FFF3D6' },
        obsidian_stealth: { body: '#2D333E', roof: '#222730', trim: '#191D24', rim: '#8C96A4', accent: '#FF9E2C', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_sage;
    const accentHex = resolveHex(accentColor, pal.accent);
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.98 * S,
        groundClearance: 0.30 * S,
        beltlineY: 1.00 * S,
        roofY: 1.72 * S,
        rWheel: 0.42 * S,
        tireW: 0.32 * S,
        rSpare: 0.38 * S,
        frontAxleZ: chassisLength * 0.315 * S,
        rearAxleZ: -chassisLength * 0.305 * S,
        trackHalfW: 0.86 * S,
        doorFrontZ: 0.62 * S,
        doorRearZ: -0.34 * S,
        doorBotY: 0.44 * S,
        cabinRearBotZ: -chassisLength * 0.44 * S,
        cabinRearTopZ: -chassisLength * 0.38 * S,
        hasRoofRack
    });

    const matBody = makeMat('mat_suv_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.24, metalness: 0.14, hdrClearcoat: 0.78
    });
    const matRoof = makeMat('mat_suv_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.28, metalness: 0.10, hdrClearcoat: 0.68
    });
    const matTrim = makeMat('mat_suv_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matSkid = makeMat('mat_suv_skid', 'metal_hardware', {
        color: '#A9B4C0', roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
    });
    const matAccent = makeMat('mat_suv_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.44, metalness: 0.08
    });
    const matTire = makeMat('mat_suv_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_suv_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_suv_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_suv_caliper', 'primary_surface', {
        color: accentHex, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_suv_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_suv_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_suv_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_suv_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matPlateDecal = makeCanvasDecal('mat_suv_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F5F7FA';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E242E';
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(19, 19, 64, h - 38);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OP', 51, h * 0.5, 52);
        ctx.fillStyle = '#191D24';
        ctx.font = 'bold 92px monospace';
        ctx.fillText('TRL-4X4', w * 0.56, h * 0.54, w * 0.72);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.06, transparent: false });

    const matTrailBadgeDecal = makeCanvasDecal('mat_suv_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242E';
        ctx.fillRect(18, 36, w - 36, h - 72);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 42, w - 48, h - 84);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 72px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('4X4 TRAIL', w * 0.5, h * 0.52, w * 0.80);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.25, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_sage;
        const ax = rHex(applied.accentColor, p.accent);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_suv_body) matByName.mat_suv_body.color.set(p.body);
        if (matByName.mat_suv_roof) matByName.mat_suv_roof.color.set(p.roof);
        if (matByName.mat_suv_trim) matByName.mat_suv_trim.color.set(p.trim);
        if (matByName.mat_suv_rim) matByName.mat_suv_rim.color.set(p.rim);
        if (matByName.mat_suv_accent) matByName.mat_suv_accent.color.set(ax);
        if (matByName.mat_suv_caliper) matByName.mat_suv_caliper.color.set(ax);
        if (matByName.mat_suv_headlight) {
            matByName.mat_suv_headlight.color.set(lx);
            setDayEmissive(matByName.mat_suv_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_suv_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-7, 7], z: [-7, 7] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.055 * S,
        hoodLength: 0.98 * S,
        trunkSlopeDrop: 0.015 * S,
        trunkLength: 0.28 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('suv_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    const hoodDome = makeMesh('hood_power_dome', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.54, 0.055 * S, 0.84 * S, 0.018 * S, 2, 2.4)), matBody);
    hoodDome.position.set(0, L.beltlineY - 0.012 * S, L.length * 0.5 - 0.62 * S);
    chassisPivot.add(hoodDome);

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.22 * S, 0.26 * S, 0.028 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, L.length * 0.5 - 0.02 * S);
    const frontSkid = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.58, 0.14 * S, 0.24 * S, 0.016 * S, 2, 2.4)), matSkid);
    frontSkid.rotation.x = 0.36;
    frontSkid.position.set(0, L.groundClearance + 0.01 * S, L.length * 0.5 - 0.06 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.54, 0.30 * S, 0.08 * S, 0.026 * S, 0.048 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.44 * S, L.length * 0.5 - 0.01 * S);
    chassisPivot.add(frontBumper, frontSkid, frontGrille);

    for (let i = -2; i <= 2; i++) {
        const slat = makeMesh(`grille_slat_${i + 3}`, makeRoundedBox(0.036 * S, 0.23 * S, 0.03 * S, 0.008 * S, 1, 2.4), matSkid);
        slat.position.set(i * 0.16 * S, L.groundClearance + 0.44 * S, L.length * 0.5 + 0.006 * S);
        chassisPivot.add(slat);
    }

    const bullBarTop = makeMesh('bull_bar_top', makeRoundedBox(L.width * 0.56, 0.052 * S, 0.056 * S, 0.022 * S, 2, 2.4), matTrim);
    bullBarTop.position.set(0, L.groundClearance + 0.42 * S, L.length * 0.5 + 0.12 * S);
    chassisPivot.add(bullBarTop);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bull_bar_post_${tag}`, [sgn * 0.48 * S, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.09 * S], [sgn * 0.48 * S, L.groundClearance + 0.42 * S, L.length * 0.5 + 0.12 * S], 0.028 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween(`bull_bar_brace_${tag}`, [sgn * 0.48 * S, L.groundClearance + 0.40 * S, L.length * 0.5 + 0.11 * S], [sgn * 0.48 * S, L.groundClearance + 0.36 * S, L.length * 0.5 - 0.02 * S], 0.022 * S, matTrim, { parent: chassisPivot });
        const towHook = makeMesh(`front_tow_hook_${tag}`, makeRoundedBox(0.075 * S, 0.065 * S, 0.11 * S, 0.016 * S, 2, 2.4), matAccent);
        towHook.position.set(sgn * 0.46 * S, L.groundClearance + 0.08 * S, L.length * 0.5 + 0.12 * S);
        chassisPivot.add(towHook);
    }

    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.24 * S, 0.24 * S, 0.028 * S, 2, 2.4)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.13 * S, -L.length * 0.5 + 0.01 * S);
    const rearSkid = makeMesh('rear_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.56, 0.12 * S, 0.16 * S, 0.014 * S, 2, 2.4)), matSkid);
    rearSkid.position.set(0, L.groundClearance + 0.06 * S, -L.length * 0.5 - 0.04 * S);
    chassisPivot.add(rearBumper, rearSkid);

    const exhaustGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.02 * S], [0.048 * S, 0.18 * S], [0.036 * S, 0.18 * S], [0, 0.16 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.62 * S, L.groundClearance + 0.06 * S, -L.length * 0.5 - 0.05 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    const gh = buildVehicleGreenhouse('suv_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.46,
        roofHalfW: L.width * 0.40,
        frontBotZ: L.doorFrontZ,
        frontTopZ: 0.26 * S,
        rearBotZ: L.cabinRearBotZ,
        rearTopZ: L.cabinRearTopZ,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matRoof, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: accentHex
    }, { trim: matTrim });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const boardLen = (L.frontAxleZ - L.rWheel) - (L.rearAxleZ + L.rWheel) - 0.16 * S;
        const boardZ = (L.frontAxleZ + L.rearAxleZ) * 0.5;
        const stepBoard = makeMesh(`running_board_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.065 * S, Math.max(0.95 * S, boardLen), 0.016 * S, 2, 2.4)), matTrim);
        stepBoard.position.set(sgn * (L.width * 0.5 + 0.04 * S), L.groundClearance + 0.03 * S, boardZ);
        const sideVent = makeMesh(`fender_vent_${tag}`, makeRecessedPanel(0.05 * S, 0.16 * S, 0.24 * S, 0.016 * S, 0.022 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideVent.position.set(sgn * (L.width * 0.5 - 0.008 * S), L.beltlineY - 0.16 * S, L.doorFrontZ + 0.22 * S);
        chassisPivot.add(stepBoard, sideVent);

        const hlY = L.beltlineY - 0.22 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.20 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.68 * S, hlY, L.length * 0.5 - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.13 * S, 0.026 * S, 0.012 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.68 * S, hlY, L.length * 0.5 + 0.018 * S);
        const fogLens = makeMesh(`foglight_lens_${tag}`, makeRoundedBox(0.14 * S, 0.075 * S, 0.024 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        fogLens.position.set(sgn * 0.72 * S, L.groundClearance + 0.13 * S, L.length * 0.5 + 0.112 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.16 * S, 0.34 * S, 0.07 * S, 0.018 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.82 * S, L.beltlineY - 0.14 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.10 * S, 0.28 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.82 * S, L.beltlineY - 0.14 * S, -L.length * 0.5 - 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, fogLens, tlBezel, tlLens);
    }

    const rearSpoiler = makeMesh('rear_roof_spoiler', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.76, 0.068 * S, 0.22 * S, 0.016 * S, 2, 2.4)), matTrim);
    rearSpoiler.position.set(0, L.roofY - 0.01 * S, L.cabinRearTopZ - 0.08 * S);
    const highBrakeLight = makeMesh('third_brake_light', makeRoundedBox(0.36 * S, 0.028 * S, 0.026 * S, 0.006 * S, 1, 2.6), matTaillight, false);
    highBrakeLight.position.set(0, L.roofY - 0.01 * S, L.cabinRearTopZ - 0.195 * S);
    chassisPivot.add(rearSpoiler, highBrakeLight);

    const spareMount = makeMesh('spare_wheel_carrier', makeRoundedBox(0.24 * S, 0.24 * S, 0.18 * S, 0.02 * S, 2, 2.4), matTrim);
    spareMount.position.set(-0.20 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.05 * S);
    chassisPivot.add(spareMount);
    const spareHolder = mountPivotAtLocal('spare_wheel_mount', chassisPivot, [-0.20 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.19 * S]);
    spareHolder.rotation.y = Math.PI * 0.5;
    buildVehicleWheel('spare_wheel_rear', spareHolder, {
        scale: S, wheelR: L.rSpare, tireW: L.tireW * 0.86, side: 'r', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    const plateHost = makeMesh('rear_plate_backing', makeRoundedBox(0.42 * S, 0.21 * S, 0.036 * S, 0.008 * S, 1, 2.4), matTrim);
    plateHost.position.set(0.46 * S, L.beltlineY - 0.24 * S, -L.length * 0.5 - 0.018 * S);
    const tailgateHandle = makeMesh('tailgate_handle', makeRoundedBox(0.16 * S, 0.045 * S, 0.055 * S, 0.01 * S, 1, 2.4), matTrim);
    tailgateHandle.position.set(0.46 * S, L.beltlineY - 0.08 * S, -L.length * 0.5 - 0.028 * S);
    chassisPivot.add(plateHost, tailgateHandle);
    mountSurfaceDecal('rear_license_plate', plateHost, matPlateDecal, [0.38 * S, 0.18 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const badgePlaqueL = makeMesh('side_badge_plaque_l', makeRoundedBox(0.028 * S, 0.13 * S, 0.34 * S, 0.006 * S, 1, 2.4), matTrim);
    badgePlaqueL.position.set(L.width * 0.5 + 0.006 * S, L.beltlineY - 0.18 * S, L.rearAxleZ - 0.06 * S);
    const badgePlaqueR = makeMesh('side_badge_plaque_r', makeRoundedBox(0.028 * S, 0.13 * S, 0.34 * S, 0.006 * S, 1, 2.4), matTrim);
    badgePlaqueR.position.set(-L.width * 0.5 - 0.006 * S, L.beltlineY - 0.18 * S, L.rearAxleZ - 0.06 * S);
    chassisPivot.add(badgePlaqueL, badgePlaqueR);
    mountSurfaceDecal('trail_badge_l', badgePlaqueL, matTrailBadgeDecal, [0.30 * S, 0.11 * S], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto' });
    mountSurfaceDecal('trail_badge_r', badgePlaqueR, matTrailBadgeDecal, [0.30 * S, 0.11 * S], { face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const sharkFin = makeMesh('roof_shark_antenna', makeRoundedBox(0.055 * S, 0.095 * S, 0.19 * S, 0.018 * S, 2, 2.4, 0.45), matTrim);
    sharkFin.position.set(0, L.roofY + 0.042 * S, L.cabinRearTopZ + 0.16 * S);
    chassisPivot.add(sharkFin);

    if (L.hasRoofRack) {
        const rackFrontZ = 0.14 * S;
        const rackRearZ = L.cabinRearTopZ + 0.30 * S;
        const rackLen = rackFrontZ - rackRearZ;
        const rackMidZ = (rackFrontZ + rackRearZ) * 0.5;
        const rackHalfW = L.width * 0.36;
        const rackY = L.roofY + 0.11 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rail = makeMesh(`roof_rack_rail_${tag}`, makeRoundedBox(0.052 * S, 0.052 * S, rackLen, 0.016 * S, 2, 2.4), matTrim);
            rail.position.set(sgn * rackHalfW, rackY, rackMidZ);
            chassisPivot.add(rail);
            for (const [idx, fz] of [rackFrontZ - 0.08 * S, rackMidZ, rackRearZ + 0.08 * S].entries()) {
                makeStrutBetween(`roof_rack_foot_${tag}_${idx}`, [sgn * rackHalfW, L.roofY - 0.02 * S, fz], [sgn * rackHalfW, rackY, fz], 0.022 * S, matTrim, { parent: chassisPivot });
            }
        }
        for (const [idx, cz] of [rackFrontZ - 0.04 * S, rackMidZ, rackRearZ + 0.04 * S].entries()) {
            const crossbar = makeMesh(`roof_crossbar_${idx}`, makeRoundedBox(rackHalfW * 2.04, 0.036 * S, 0.052 * S, 0.012 * S, 1, 2.4), matTrim);
            crossbar.position.set(0, rackY + 0.01 * S, cz);
            chassisPivot.add(crossbar);
        }

        const ledHousing = makeMesh('roof_led_housing', makeRoundedBox(1.06 * S, 0.072 * S, 0.095 * S, 0.016 * S, 2, 2.4), matTrim);
        ledHousing.position.set(0, rackY + 0.04 * S, rackFrontZ + 0.03 * S);
        const ledLens = makeMesh('roof_led_lens', makeRoundedBox(0.96 * S, 0.042 * S, 0.024 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        ledLens.position.set(0, rackY + 0.04 * S, rackFrontZ + 0.074 * S);
        chassisPivot.add(ledHousing, ledLens);

        const awningRoll = makeMesh('side_awning_roll_l', makeRoundedBox(0.11 * S, 0.11 * S, rackLen * 0.92, 0.036 * S, 2, 2.4), matTrim);
        awningRoll.position.set(rackHalfW + 0.075 * S, rackY + 0.01 * S, rackMidZ);
        chassisPivot.add(awningRoll);

        for (let b = 0; b < 2; b++) {
            const board = makeMesh(`recovery_board_${b + 1}`, makeRoundedBox(0.28 * S, 0.032 * S, 0.88 * S, 0.010 * S, 1, 2.4), matAccent);
            board.position.set(-rackHalfW + 0.24 * S, rackY + 0.044 * S + b * 0.034 * S, rackMidZ - 0.08 * S);
            chassisPivot.add(board);
        }
    } else {
        const sunroofFrame = makeMesh('sunroof_frame', makeRoundedBox(L.width * 0.56, 0.024 * S, 0.92 * S, 0.012 * S, 1, 2.4), matTrim);
        sunroofFrame.position.set(0, L.roofY + 0.012 * S, -0.22 * S);
        const sunroofGlass = makeMesh('sunroof_glass', makeRoundedBox(L.width * 0.48, 0.018 * S, 0.82 * S, 0.008 * S, 1, 2.4), matGlass, false);
        sunroofGlass.position.set(0, L.roofY + 0.022 * S, -0.22 * S);
        chassisPivot.add(sunroofFrame, sunroofGlass);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.048 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.016 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.36 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('top_stack', chassisPivot, [0, L.hasRoofRack ? L.roofY + 0.16 * S : L.roofY + 0.03 * S, -0.42 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(chassisPivot, { name: 'col_suv_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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