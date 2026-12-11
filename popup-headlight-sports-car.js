// Asset: popup_headlight_sports_car | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Signature: Articulated twin pop-up headlight pods, wide-body JDM coupe stance, LHD cabin & GT wing

export const meta = {
    id: 'popup_headlight_sports_car',
    name: 'Pop-Up Headlight Sports Car',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'popup_headlights'],
    sceneTags: ['vehicle', 'sports_car', 'retro', 'jdm', 'popup_headlights', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tofu_panda', options: ['tofu_panda', 'crimson_apex', 'midnight_cobalt'] },
        chassisLength: { type: 'number', group: 'proportion', default: 4.04, min: 3.72, max: 4.36, step: 0.16 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasRearWing: { type: 'boolean', group: 'structure', default: true },
        headlightPop: { type: 'number', group: 'state', default: 1.0, min: 0.0, max: 1.0, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Tofu Panda Pop-Up',
            values: { colorway: 'tofu_panda', chassisLength: 4.04, scale: 1.0, hasRearWing: true, headlightPop: 1.0, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Sleek Closed Wedge',
            values: { colorway: 'crimson_apex', chassisLength: 3.72, scale: 0.9, hasRearWing: false, headlightPop: 0.0, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Wide-Body Open GT',
            values: { colorway: 'crimson_apex', chassisLength: 4.36, scale: 1.1, hasRearWing: true, headlightPop: 1.0, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Midnight Touge',
            values: { colorway: 'midnight_cobalt', chassisLength: 4.2, scale: 1.0, hasRearWing: true, headlightPop: 1.0, openAmount: 0.0, nightMode: true }
        },
        alt_silhouette: {
            label: 'Street Sleeper',
            values: { colorway: 'tofu_panda', chassisLength: 4.04, scale: 1.0, hasRearWing: false, headlightPop: 0.35, openAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: ['touge_hairpin_asphalt_road', 'pit_lane_tire_barrier', 'vinyl_drift_driver', 'retro_race_timing_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tofu_panda', 'crimson_apex', 'midnight_cobalt'], 'tofu_panda');
    const chassisLength = clamp(options.chassisLength, 3.72, 4.36, 4.04);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);
    const hasRearWing = options.hasRearWing !== undefined ? Boolean(options.hasRearWing) : true;
    const headlightPop = clamp(options.headlightPop, 0.0, 1.0, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, chassisLength, scale: S, hasRearWing, headlightPop, openAmount, nightMode });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tofu_panda: { body: '#F4F6F9', trim: '#1E222A', rim: '#D4A24C', caliper: '#E63946', tow: '#E63946', stripe: '#1E222A', hud: '#FF9E2C' },
        crimson_apex: { body: '#C93B4B', trim: '#1B1F26', rim: '#C8D2DC', caliper: '#FFBE0B', tow: '#FFBE0B', stripe: '#FFF6E5', hud: '#00E5FF' },
        midnight_cobalt: { body: '#244A8F', trim: '#181C24', rim: '#D6DFE8', caliper: '#00E5FF', tow: '#00E5FF', stripe: '#8FD3F4', hud: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tofu_panda;

    const len = chassisLength * S;
    const L = strictLayout({
        S,
        length: len,
        width: 1.94 * S,
        groundClearance: 0.19 * S,
        beltlineY: 0.86 * S,
        roofY: 1.56 * S,
        rWheel: 0.38 * S,
        tireW: 0.30 * S,
        frontAxleZ: len * 0.305,
        rearAxleZ: -len * 0.305,
        trackHalfW: 0.85 * S,
        doorFrontZ: 0.62 * S,
        doorRearZ: -0.34 * S,
        hoodSlopeDrop: 0.14 * S,
        hoodLength: len * 0.34,
        trunkSlopeDrop: 0.04 * S,
        trunkLength: len * 0.22,
        hlX: 0.58 * S,
        hlW: 0.38 * S,
        hlD: 0.26 * S,
        hlH: 0.15 * S,
        hlHingeZ: len * 0.5 - 0.31 * S,
        hlHingeY: 0.86 * S - 0.14 * S * 0.68,
        hasRearWing
    });

    const matBody = makeMat('mat_car_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.18, metalness: 0.16,
        hdrClearcoat: 0.86, hdrClearcoatRoughness: 0.10
    });
    const matTrim = makeMat('mat_car_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matTire = makeMat('mat_car_tire', 'secondary_trim', {
        color: '#1D2128', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_car_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_car_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_car_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matTow = makeMat('mat_car_tow', 'metal_hardware', {
        color: pal.tow, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.82
    });
    const matChrome = makeMat('mat_car_chrome', 'metal_hardware', {
        color: '#D8E0E8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_car_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_car_headlight', 'emissive_core', {
        color: '#FFF4D2', roughness: 0.10, metalness: 0.05,
        emissive: '#FFF4D2', emissiveIntensity: nightMode ? 1.85 : 0.28,
        dayEmissive: '#FFF4D2', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFF4D2', nightEmissiveIntensity: 1.85, nightUseAccent: false
    });
    const matAmber = makeMat('mat_car_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_car_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const matPlateDecal = makeCanvasDecal('mat_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F6F4EC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E222A';
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#2A6B4A';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('TOUGE 300', w * 0.5, 78, w - 64);
        ctx.font = 'bold 124px monospace';
        ctx.fillText('86-01', w * 0.5, 206, w - 56);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.06, transparent: false });

    const matSideBadge = makeCanvasDecal('mat_side_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.34, w - 32, 34);
        ctx.fillRect(16, h * 0.62, w - 32, 14);
        ctx.fillStyle = '#E63946';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('GT-APEX 16V', 28, h * 0.28, w - 56);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.08, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tofu_panda;
        if (matByName.mat_car_body) matByName.mat_car_body.color.set(p.body);
        if (matByName.mat_car_trim) matByName.mat_car_trim.color.set(p.trim);
        if (matByName.mat_car_rim) matByName.mat_car_rim.color.set(p.rim);
        if (matByName.mat_car_caliper) matByName.mat_car_caliper.color.set(p.caliper);
        if (matByName.mat_car_tow) matByName.mat_car_tow.color.set(p.tow);
        if (matByName.mat_car_headlight) {
            setDayEmissive(matByName.mat_car_headlight, '#FFF4D2', 0.28);
            setNightEmissive(matByName.mat_car_headlight, '#FFF4D2', 1.85);
        }
        if (matByName.mat_car_amber) {
            setDayEmissive(matByName.mat_car_amber, '#FF9E2C', 0.22);
            setNightEmissive(matByName.mat_car_amber, '#FF9E2C', 1.35);
        }
        if (matByName.mat_car_taillight) {
            setDayEmissive(matByName.mat_car_taillight, '#FF2A3C', 0.28);
            setNightEmissive(matByName.mat_car_taillight, '#FF2A3C', 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: L.hoodSlopeDrop,
        hoodLength: L.hoodLength,
        trunkSlopeDrop: L.trunkSlopeDrop,
        trunkLength: L.trunkLength,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.13 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.048 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.048 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('car_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.99, 0.06 * S, 0.26 * S, 0.014 * S, 2, 2.5)), matTrim);
    splitter.position.set(0, L.groundClearance + 0.024 * S, L.length * 0.5 - 0.02 * S);
    const intercooler = makeMesh('front_intercooler_grille', makeRecessedPanel(L.width * 0.52, 0.20 * S, 0.08 * S, 0.024 * S, 0.045 * S, 0.008 * S), matTrim);
    intercooler.position.set(0, L.groundClearance + 0.21 * S, L.length * 0.5 - 0.008 * S);
    const intercoolerCore = makeMesh('intercooler_core', makeRoundedBox(L.width * 0.44, 0.12 * S, 0.03 * S, 0.006 * S, 1, 2.6), matChrome);
    intercoolerCore.position.set(0, L.groundClearance + 0.21 * S, L.length * 0.5 - 0.022 * S);
    const frontPlateBack = makeMesh('front_plate_backing', makeRoundedBox(0.36 * S, 0.17 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTrim);
    frontPlateBack.position.set(0, L.groundClearance + 0.22 * S, L.length * 0.5 + 0.036 * S);
    chassisPivot.add(splitter, intercooler, intercoolerCore, frontPlateBack);
    mountSurfaceDecal('front_plate_decal', frontPlateBack, matPlateDecal, [0.33 * S, 0.15 * S], { face: '+z', surfaceOffset: 0.0045 });

    const towBracket = makeMesh('tow_hook_bracket', makeRoundedBox(0.05 * S, 0.04 * S, 0.12 * S, 0.008 * S, 1, 2.5), matTow);
    towBracket.position.set(-0.62 * S, L.groundClearance + 0.08 * S, L.length * 0.5 + 0.05 * S);
    const towRing = makeMesh('tow_hook_ring', new THREE.TorusGeometry(0.045 * S, 0.012 * S, 6, 14), matTow);
    towRing.rotation.x = Math.PI * 0.5;
    towRing.position.set(-0.62 * S, L.groundClearance + 0.08 * S, L.length * 0.5 + 0.12 * S);
    chassisPivot.add(towBracket, towRing);

    const hoodVent = makeMesh('hood_naca_vent', makeRecessedPanel(0.42 * S, 0.045 * S, 0.34 * S, 0.026 * S, 0.026 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    hoodVent.rotation.x = 0.095;
    hoodVent.position.set(0, L.beltlineY - 0.038 * S, L.doorFrontZ + 0.46 * S);
    chassisPivot.add(hoodVent);

    const popAngleRad = -headlightPop * THREE.MathUtils.degToRad(46);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hlBay = makeMesh(`headlight_bay_${side}`, makeRecessedPanel(L.hlW + 0.04 * S, 0.06 * S, L.hlD + 0.04 * S, 0.022 * S, 0.042 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
        hlBay.rotation.x = 0.11;
        hlBay.position.set(sgn * L.hlX, L.hlHingeY - 0.018 * S, L.hlHingeZ + L.hlD * 0.5);
        chassisPivot.add(hlBay);

        const hlPivot = markNamedPart(mountPivotAtLocal(`headlight_${side}_pivot`, chassisPivot, [sgn * L.hlX, L.hlHingeY, L.hlHingeZ], {
            role: 'headlight_popup', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 0] }, defaultOpenRatio: headlightPop
        }));
        const hlOffset = makeOffsetGroup(hlPivot, `headlight_${side}_offset`, { rot: [popAngleRad, 0, 0] });

        const hlLid = makeMesh(`headlight_lid_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.hlW, 0.036 * S, L.hlD, 0.010 * S, 2, 2.6)), matBody);
        hlLid.position.set(0, 0.01 * S, L.hlD * 0.5);
        const hlHousing = makeMesh(`headlight_housing_${side}`, makeRoundedBox(L.hlW * 0.94, L.hlH, L.hlD * 0.88, 0.012 * S, 2, 2.6), matTrim);
        hlHousing.position.set(0, -L.hlH * 0.48, L.hlD * 0.46);
        const hlBezel = makeMesh(`headlight_bezel_${side}`, makeRecessedPanel(L.hlW * 0.88, L.hlH * 0.84, 0.05 * S, 0.018 * S, 0.028 * S, 0.006 * S), matTrim);
        hlBezel.position.set(0, -L.hlH * 0.48, L.hlD * 0.88);
        const hlLens = makeMesh(`headlight_lens_${side}`, makeRoundedBox(L.hlW * 0.76, L.hlH * 0.66, 0.024 * S, 0.008 * S, 1, 2.8), matHeadlight, false);
        hlLens.position.set(0, -L.hlH * 0.48, L.hlD * 0.905);
        const hlDivider = makeMesh(`headlight_divider_${side}`, makeRoundedBox(L.hlW * 0.74, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5), matChrome);
        hlDivider.position.set(0, -L.hlH * 0.48, L.hlD * 0.922);
        hlOffset.add(hlLid, hlHousing, hlBezel, hlLens, hlDivider);

        const fogBezel = makeMesh(`front_turn_bezel_${side}`, makeRecessedPanel(0.24 * S, 0.085 * S, 0.05 * S, 0.016 * S, 0.024 * S, 0.006 * S), matTrim);
        fogBezel.position.set(sgn * 0.64 * S, L.groundClearance + 0.22 * S, L.length * 0.5 - 0.006 * S);
        const fogLens = makeMesh(`front_turn_lens_${side}`, makeRoundedBox(0.18 * S, 0.048 * S, 0.02 * S, 0.006 * S, 1, 2.6), matAmber, false);
        fogLens.position.set(sgn * 0.64 * S, L.groundClearance + 0.22 * S, L.length * 0.5 + 0.014 * S);
        chassisPivot.add(fogBezel, fogLens);

        const skirt = makeMesh(`side_skirt_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.11 * S, L.frontAxleZ - L.rearAxleZ - L.rWheel * 2.15, 0.016 * S, 2, 2.6)), matTrim);
        skirt.position.set(sgn * (L.width * 0.5 - 0.01 * S), L.groundClearance + 0.05 * S, 0);
        const sideVent = makeMesh(`side_fender_vent_${side}`, makeRecessedPanel(0.055 * S, 0.16 * S, 0.24 * S, 0.018 * S, 0.026 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideVent.position.set(sgn * (L.width * 0.5 - 0.01 * S), L.beltlineY - 0.24 * S, L.doorFrontZ + 0.18 * S);
        chassisPivot.add(skirt, sideVent);
    }

    const gh = buildVehicleGreenhouse('car_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.44,
        roofHalfW: L.width * 0.35,
        frontBotZ: L.doorFrontZ,
        frontTopZ: 0.16 * S,
        rearBotZ: -L.length * 0.40,
        rearTopZ: -0.78 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.13 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`door_badge_${side}`, door.outerPanel, matSideBadge, [0.76 * S, 0.34 * S], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.0045
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: pal.hud
    }, { trim: matTrim, body: matBody, hardware: matChrome });

    for (const [idx, wx] of [0.24 * S, -0.28 * S].entries()) {
        const wiper = makeMesh(`windshield_wiper_${idx + 1}`, makeRoundedBox(0.46 * S, 0.022 * S, 0.03 * S, 0.006 * S, 1, 2.5), matTrim);
        wiper.rotation.set(0, 0, 0.12);
        wiper.position.set(wx, L.beltlineY + 0.035 * S, L.doorFrontZ + 0.02 * S);
        chassisPivot.add(wiper);
    }

    const antenna = makeMesh('roof_shark_antenna', makeRoundedBox(0.038 * S, 0.075 * S, 0.16 * S, 0.010 * S, 2, 2.4, 0.45), matTrim);
    antenna.position.set(0, L.roofY + 0.04 * S, gh.rearTopZ + 0.14 * S);
    const fuelCap = makeMesh('fuel_filler_cap_r', makeRoundedBox(0.022 * S, 0.14 * S, 0.16 * S, 0.008 * S, 1, 2.6), matTrim);
    fuelCap.position.set(-L.width * 0.5 + 0.004 * S, L.beltlineY - 0.16 * S, L.rearAxleZ - 0.06 * S);
    chassisPivot.add(antenna, fuelCap);

    const rearPanel = makeMesh('rear_taillight_panel', makeRecessedPanel(L.width * 0.88, 0.19 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matTrim);
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.beltlineY - 0.15 * S, -L.length * 0.5 + 0.012 * S);
    const rearPlateBack = makeMesh('rear_plate_backing', makeRoundedBox(0.36 * S, 0.17 * S, 0.024 * S, 0.006 * S, 1, 2.6), matTrim);
    rearPlateBack.position.set(0, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.028 * S);
    chassisPivot.add(rearPanel, rearPlateBack);
    mountSurfaceDecal('rear_plate_decal', rearPlateBack, matPlateDecal, [0.33 * S, 0.15 * S], { face: '-z', surfaceOffset: 0.0045 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tlBrake = makeMesh(`taillight_brake_${side}`, makeRoundedBox(0.46 * S, 0.075 * S, 0.026 * S, 0.008 * S, 1, 2.8), matTailLight, false);
        tlBrake.position.set(sgn * 0.54 * S, L.beltlineY - 0.12 * S, -L.length * 0.5 - 0.016 * S);
        const tlTurn = makeMesh(`taillight_turn_${side}`, makeRoundedBox(0.42 * S, 0.038 * S, 0.024 * S, 0.006 * S, 1, 2.6), matAmber, false);
        tlTurn.position.set(sgn * 0.54 * S, L.beltlineY - 0.19 * S, -L.length * 0.5 - 0.016 * S);
        chassisPivot.add(tlBrake, tlTurn);
    }

    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.15 * S, 0.20 * S, 0.016 * S, 2, 2.6)), matTrim);
    diffuser.position.set(0, L.groundClearance + 0.07 * S, -L.length * 0.5 + 0.02 * S);
    chassisPivot.add(diffuser);
    for (const fx of [-0.32 * S, -0.11 * S, 0.11 * S, 0.32 * S]) {
        const fin = makeMesh(`diffuser_fin_${fx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(fx) * 100)}`, makeRoundedBox(0.024 * S, 0.11 * S, 0.18 * S, 0.005 * S, 1, 2.5), matTrim);
        fin.position.set(fx, L.groundClearance + 0.055 * S, -L.length * 0.5 - 0.03 * S);
        chassisPivot.add(fin);
    }

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.048 * S, 0.16 * S],
        [0.036 * S, 0.16 * S], [0.034 * S, 0.04 * S], [0, 0.04 * S]
    ], 10);
    exhaustGeo.rotateX(-Math.PI * 0.5);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const exX = sgn * 0.56 * S;
        const exY = L.groundClearance + 0.075 * S;
        const exZ = -L.length * 0.5 - 0.02 * S;
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(exX, exY, exZ);
        chassisPivot.add(pipe);
        addSocket(`thruster_fx_${idx + 1}`, chassisPivot, [exX, exY, exZ - 0.16 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    exhaustGeo.dispose();

    if (L.hasRearWing) {
        const wingY = L.beltlineY + 0.22 * S;
        const wingZ = -L.length * 0.5 + 0.18 * S;
        const wingSpan = L.width * 0.90;
        const wingGeo = makeLoftSurface(
            [[-wingSpan * 0.5, wingY, wingZ], [0, wingY + 0.02 * S, wingZ], [wingSpan * 0.5, wingY, wingZ]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.24 * S },
                { t: 0.5, profile: 'airfoil', thickness: 0.040 * S, chord: 0.26 * S },
                { t: 1, profile: 'airfoil', thickness: 0.036 * S, chord: 0.24 * S }
            ],
            { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        const wingBlade = markNamedPart(makeMesh('rear_gt_wing_blade', wingGeo, matTrim));
        chassisPivot.add(wingBlade);
        wingGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const upright = makeMesh(`rear_wing_upright_${side}`, makeRoundedBox(0.038 * S, 0.24 * S, 0.16 * S, 0.008 * S, 1, 2.5), matTrim);
            upright.rotation.x = -0.18;
            upright.position.set(sgn * 0.52 * S, L.beltlineY + 0.09 * S, wingZ + 0.03 * S);
            const endplate = makeMesh(`rear_wing_endplate_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.16 * S, 0.30 * S, 0.006 * S, 1, 2.6)), matBody);
            endplate.position.set(sgn * (wingSpan * 0.5 + 0.008 * S), wingY + 0.01 * S, wingZ);
            chassisPivot.add(upright, endplate);
        }
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.052 * S, 0.036 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.042 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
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

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.34 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_sports_car_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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