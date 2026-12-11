// Asset: v8_muscle_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Wide-body 16A hero V8 muscle coupe with wheel-well chassis, openable doors,
// staggered 5-spoke wheels, optional exposed supercharger + spoiler, and 512px racing livery.

export const meta = {
    id: 'v8_muscle_car',
    name: 'V8 Muscle Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'muscle_car', 'coupe', 'v8', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hemi_orange', options: ['hemi_orange', 'midnight_blue', 'emerald_gt', 'matte_bandit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.12, min: 3.84, max: 4.40, step: 0.14 },
        hasSupercharger: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Street Hemi V8', values: { colorway: 'hemi_orange', accentColor: '', chassisLength: 4.12, hasSupercharger: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sleeper Fastback', values: { colorway: 'midnight_blue', accentColor: '', chassisLength: 3.84, hasSupercharger: false, openAmount: 0.0, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Showroom Drag Open', values: { colorway: 'emerald_gt', accentColor: '', chassisLength: 4.40, hasSupercharger: true, openAmount: 0.8, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Midnight Interceptor', values: { colorway: 'matte_bandit', accentColor: '#FF9E2C', chassisLength: 4.26, hasSupercharger: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'GT Touring Open', values: { colorway: 'hemi_orange', accentColor: '#00E5FF', chassisLength: 3.98, hasSupercharger: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pit_lane_garage_prop', 'city_asphalt_road_straight', 'street_racer_driver', 'nitro_boost_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hemi_orange', 'midnight_blue', 'emerald_gt', 'matte_bandit'], 'hemi_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.84, 4.40, 4.12);
    const hasSupercharger = options.hasSupercharger !== undefined ? Boolean(options.hasSupercharger) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasSupercharger, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hemi_orange: { body: '#D94B26', stripe: '#1D2128', trim: '#22262E', rim: '#C8D2DC', caliper: '#E63946', light: '#FFF0C8', amber: '#FF9E2C', finish: 0.18 },
        midnight_blue: { body: '#234C8A', stripe: '#EEF5FB', trim: '#1E232B', rim: '#D2DBE4', caliper: '#FFBE0B', light: '#E6F7FF', amber: '#FF9E2C', finish: 0.18 },
        emerald_gt: { body: '#236B48', stripe: '#D4A24C', trim: '#1E2428', rim: '#D4A24C', caliper: '#C93B4B', light: '#FFF2CC', amber: '#FF9E2C', finish: 0.20 },
        matte_bandit: { body: '#2B303A', stripe: '#D4A24C', trim: '#181B22', rim: '#B89548', caliper: '#FF9E2C', light: '#00E5FF', amber: '#FF9E2C', finish: 0.44 }
    };
    const pal = PALETTES[colorway] || PALETTES.hemi_orange;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.96 * S,
        groundClearance: 0.21 * S,
        beltlineY: 0.89 * S,
        roofY: 1.56 * S,
        rWheel: 0.40 * S,
        tireWF: 0.28 * S,
        tireWR: 0.34 * S,
        frontAxleZ: chassisLength * 0.32 * S,
        rearAxleZ: -chassisLength * 0.30 * S,
        trackHalfW: 0.85 * S,
        doorFrontZ: 0.46 * S,
        doorRearZ: -0.46 * S,
        frontTopZ: 0.06 * S,
        rearBotZ: -1.36 * S,
        rearTopZ: -0.84 * S,
        hasSupercharger
    });

    const matBody = makeMat('mat_muscle_body', 'primary_surface', {
        color: pal.body, roughness: pal.finish, metalness: 0.16,
        hdrClearcoat: colorway === 'matte_bandit' ? 0.15 : 0.85, hdrClearcoatRoughness: 0.10
    });
    const matTrim = makeMat('mat_muscle_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matLeather = makeMat('mat_muscle_interior', 'secondary_trim', {
        color: '#2A2320', roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTire = makeMat('mat_muscle_tire', 'secondary_trim', {
        color: '#1C2026', roughness: roleProfile.roughnessLadder.rubberTire, metalness: 0.02,
        microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_muscle_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_muscle_rotor', 'metal_hardware', {
        color: '#6C7582', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_muscle_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_muscle_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matAnodized = makeMat('mat_muscle_anodized', 'cloth_accent', {
        color: pal.caliper, roughness: 0.28, metalness: 0.42, hdrMetalness: 0.72
    });
    const matGlass = makeMat('mat_muscle_glass', 'glass_clear', {
        color: '#7EC4E8', roughness: 0.08, metalness: 0.16,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_muscle_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAmber = makeMat('mat_muscle_amber', 'emissive_core', {
        color: pal.amber, roughness: 0.14, metalness: 0.05,
        emissive: pal.amber, emissiveIntensity: nightMode ? 1.2 : 0.18,
        dayEmissive: pal.amber, dayEmissiveIntensity: 0.18, nightEmissive: pal.amber, nightEmissiveIntensity: 1.2, nightUseAccent: false
    });
    const matTaillight = makeMat('mat_muscle_taillight', 'emissive_core', {
        color: '#FF2438', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2438', emissiveIntensity: nightMode ? 1.48 : 0.26,
        dayEmissive: '#FF2438', dayEmissiveIntensity: 0.26, nightEmissive: '#FF2438', nightEmissiveIntensity: 1.48, nightUseAccent: false
    });

    const decalRoofStripes = makeCanvasDecal('decal_roof_stripes', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        const sw = w * 0.14;
        const gap = w * 0.06;
        const pin = w * 0.018;
        ctx.fillRect(w * 0.5 - gap * 0.5 - sw, 0, sw, h);
        ctx.fillRect(w * 0.5 + gap * 0.5, 0, sw, h);
        ctx.fillRect(w * 0.5 - gap * 0.5 - sw - pin * 2.2, 0, pin, h);
        ctx.fillRect(w * 0.5 + gap * 0.5 + sw + pin * 1.2, 0, pin, h);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.08 });

    const decalPlate = makeCanvasDecal('decal_license_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F2EFE6';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E242E';
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(24, 24, w - 48, 44);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MUSCLE GT', w * 0.5, 46, w - 64);
        ctx.fillStyle = '#1A202C';
        ctx.font = 'bold 110px monospace';
        ctx.fillText('V8-426', w * 0.5, h * 0.64, w - 56);
    }, { width: 512, height: 256, transparent: false, roughness: 0.38, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hemi_orange;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_muscle_body) {
            matByName.mat_muscle_body.color.set(p.body);
            setBasePbr(matByName.mat_muscle_body, { roughness: p.finish });
        }
        if (matByName.mat_muscle_rim) matByName.mat_muscle_rim.color.set(p.rim);
        if (matByName.mat_muscle_caliper) matByName.mat_muscle_caliper.color.set(p.caliper);
        if (matByName.mat_muscle_anodized) matByName.mat_muscle_anodized.color.set(p.caliper);
        if (matByName.mat_muscle_headlight) {
            matByName.mat_muscle_headlight.color.set(lx);
            setDayEmissive(matByName.mat_muscle_headlight, lx, 0.28);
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
        hoodSlopeDrop: 0.055 * S,
        trunkSlopeDrop: 0.045 * S,
        hoodLength: L.length * 0.34,
        trunkLength: L.length * 0.21,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireWF },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireWR }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('muscle_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    const frontZ = L.length * 0.5;
    const rearZ = -L.length * 0.5;

    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.068 * S, 0.24 * S, 0.014 * S, 2, 2.5)), matTrim);
    splitter.position.set(0, L.groundClearance + 0.025 * S, frontZ - 0.03 * S);
    const frontBumper = makeMesh('front_chrome_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.085 * S, 0.12 * S, 0.018 * S, 2, 2.4)), matChrome);
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, frontZ + 0.025 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.82, 0.26 * S, 0.09 * S, 0.028 * S, 0.05 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.37 * S, frontZ - 0.005 * S);
    const grilleBar = makeMesh('front_grille_bar', makeRoundedBox(L.width * 0.74, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.5), matChrome);
    grilleBar.position.set(0, L.groundClearance + 0.37 * S, frontZ + 0.022 * S);
    const grilleBadge = makeMesh('front_v8_badge', makeRoundedBox(0.14 * S, 0.065 * S, 0.032 * S, 0.008 * S, 1, 2.4), matAnodized);
    grilleBadge.position.set(0, L.groundClearance + 0.37 * S, frontZ + 0.032 * S);
    chassisPivot.add(splitter, frontBumper, grille, grilleBar, grilleBadge);

    const hoodBulge = makeMesh('hood_power_bulge', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.072 * S, 1.18 * S, 0.026 * S, 2, 2.4, 0.86)), matBody);
    hoodBulge.position.set(0, L.beltlineY + 0.005 * S, L.doorFrontZ + 0.74 * S);
    chassisPivot.add(hoodBulge);

    if (L.hasSupercharger) {
        const blowerZ = L.doorFrontZ + 0.68 * S;
        const blowerBaseY = L.beltlineY + 0.028 * S;
        const blowerCase = makeMesh('supercharger_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.16 * S, 0.56 * S, 0.022 * S, 2, 2.4)), matChrome);
        blowerCase.position.set(0, blowerBaseY + 0.08 * S, blowerZ);
        const blowerScoop = makeMesh('supercharger_scoop', makeRecessedPanel(0.40 * S, 0.14 * S, 0.48 * S, 0.024 * S, 0.09 * S, 0.012 * S), matChrome);
        blowerScoop.position.set(0, blowerBaseY + 0.22 * S, blowerZ + 0.04 * S);
        const snoutGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.046 * S, 0.18 * S], [0, 0.18 * S]], 12);
        snoutGeo.rotateX(Math.PI * 0.5);
        const blowerSnout = makeMesh('supercharger_snout', snoutGeo, matTrim);
        blowerSnout.position.set(0, blowerBaseY + 0.085 * S, blowerZ + 0.24 * S);
        snoutGeo.dispose();
        const rPulley = 0.072 * S;
        const pulleyGeo = makeLatheProfile([[0, 0], [rPulley, 0], [rPulley, 0.045 * S], [0, 0.045 * S]], 14);
        pulleyGeo.rotateX(Math.PI * 0.5);
        const blowerPulley = makeMesh('supercharger_pulley', pulleyGeo, matChrome);
        blowerPulley.position.set(0, blowerBaseY + 0.085 * S, blowerZ + 0.40 * S);
        pulleyGeo.dispose();
        const blowerBelt = makeMesh('supercharger_belt', makeRoundedBox(0.11 * S, 0.18 * S, 0.034 * S, 0.008 * S, 1, 2.4), matTrim);
        blowerBelt.position.set(0, blowerBaseY + 0.01 * S, blowerZ + 0.42 * S);
        chassisPivot.add(blowerCase, blowerScoop, blowerSnout, blowerPulley, blowerBelt);

        const valveGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.046 * S, 0.016 * S], [0, 0.016 * S]], 10);
        valveGeo.rotateX(Math.PI * 0.5);
        for (const [idx, vx] of [-0.11 * S, 0, 0.11 * S].entries()) {
            const valve = makeMesh(`blower_butterfly_${idx}`, valveGeo, matAnodized);
            valve.position.set(vx, blowerBaseY + 0.22 * S, blowerZ + 0.23 * S);
            chassisPivot.add(valve);
        }
        valveGeo.dispose();

        const wingY = L.beltlineY + 0.17 * S;
        const wingZ = rearZ + 0.16 * S;
        const spoilerWing = makeMesh('rear_spoiler_wing', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.92, 0.048 * S, 0.24 * S, 0.012 * S, 2, 2.5)), matTrim);
        spoilerWing.position.set(0, wingY, wingZ);
        spoilerWing.rotation.x = 0.08;
        chassisPivot.add(spoilerWing);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pylon = makeMesh(`spoiler_pylon_${tag}`, makeRoundedBox(0.055 * S, 0.20 * S, 0.16 * S, 0.010 * S, 1, 2.4), matTrim);
            pylon.position.set(sgn * 0.58 * S, L.beltlineY + 0.06 * S, wingZ + 0.02 * S);
            const endplate = makeMesh(`spoiler_endplate_${tag}`, makeRoundedBox(0.026 * S, 0.11 * S, 0.28 * S, 0.006 * S, 1, 2.4), matBody);
            endplate.position.set(sgn * (L.width * 0.46 + 0.008 * S), wingY + 0.008 * S, wingZ);
            chassisPivot.add(pylon, endplate);
        }
    } else {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const vent = makeMesh(`hood_cowl_vent_${tag}`, makeRecessedPanel(0.24 * S, 0.045 * S, 0.34 * S, 0.02 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
            vent.position.set(sgn * 0.28 * S, L.beltlineY + 0.032 * S, L.doorFrontZ + 0.58 * S);
            chassisPivot.add(vent);
        }
        const duckLip = makeMesh('rear_ducktail_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.90, 0.065 * S, 0.12 * S, 0.014 * S, 2, 2.4)), matBody);
        duckLip.position.set(0, L.beltlineY + 0.01 * S, rearZ + 0.10 * S);
        duckLip.rotation.x = 0.22;
        chassisPivot.add(duckLip);
    }

    const gh = buildVehicleGreenhouse('muscle_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.36,
        frontBotZ: L.doorFrontZ, frontTopZ: L.frontTopZ,
        rearBotZ: L.rearBotZ, rearTopZ: L.rearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    mountSurfaceDecal('roof_racing_stripes', gh.roofMesh, decalRoofStripes, [L.width * 0.62, 0.88 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    for (let i = 0; i < 4; i++) {
        const u = 0.18 + i * 0.20;
        const lZ = L.rearTopZ + (L.rearBotZ - L.rearTopZ) * u;
        const lY = L.roofY - (L.roofY - L.beltlineY) * u + 0.028 * S;
        const lW = (L.width * 0.66) + u * 0.12 * S;
        const louver = makeMesh(`rear_louver_${i}`, makeRoundedBox(lW, 0.022 * S, 0.11 * S, 0.005 * S, 1, 2.5), matTrim);
        louver.position.set(0, lY, lZ);
        louver.rotation.x = 0.42;
        chassisPivot.add(louver);
    }

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matLeather, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: -0.14 * S, hudColor: lightHex
    }, { trim: matTrim, interior: matLeather, body: matBody, hardware: matChrome });

    const rearPanel = makeMesh('rear_tail_panel', makeRecessedPanel(L.width * 0.88, 0.28 * S, 0.08 * S, 0.024 * S, 0.036 * S, 0.008 * S, { upAxis: '-z' }), matTrim);
    rearPanel.position.set(0, L.beltlineY - 0.21 * S, rearZ + 0.008 * S);
    const rearBumper = makeMesh('rear_chrome_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.09 * S, 0.12 * S, 0.018 * S, 2, 2.4)), matChrome);
    rearBumper.position.set(0, L.groundClearance + 0.18 * S, rearZ - 0.025 * S);
    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.92, 0.13 * S, 0.18 * S, 0.016 * S, 2, 2.6)), matTrim);
    diffuser.position.set(0, L.groundClearance + 0.065 * S, rearZ + 0.02 * S);
    const plateBacking = makeMesh('license_plate_backing', makeRoundedBox(0.38 * S, 0.19 * S, 0.028 * S, 0.005 * S, 1, 2.4), matTrim);
    plateBacking.position.set(0, L.beltlineY - 0.22 * S, rearZ - 0.024 * S);
    chassisPivot.add(rearPanel, rearBumper, diffuser, plateBacking);

    mountSurfaceDecal('rear_license_plate', plateBacking, decalPlate, [0.35 * S, 0.17 * S], {
        face: '-z', surfaceOffset: 0.0045, parent: chassisPivot
    });

    const rExhaust = 0.042 * S;
    const exhaustGeo = makeLatheProfile([[0, 0], [rExhaust * 0.82, 0], [rExhaust, 0.02 * S], [rExhaust, 0.18 * S], [rExhaust * 0.78, 0.18 * S], [0, 0.10 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, ox] of [0.46 * S, 0.58 * S].entries()) {
            const pipe = makeMesh(`exhaust_tip_${tag}${idx + 1}`, exhaustGeo, matChrome);
            pipe.position.set(sgn * ox, L.groundClearance + 0.065 * S, rearZ - 0.08 * S);
            chassisPivot.add(pipe);
        }
    }
    exhaustGeo.dispose();

    const lampGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.072 * S, 0.024 * S], [0.056 * S, 0.036 * S], [0, 0.036 * S]], 12);
    lampGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.37 * S;
        for (const [idx, ox] of [0.54 * S, 0.72 * S].entries()) {
            const hlLens = makeMesh(`headlight_lamp_${tag}${idx + 1}`, lampGeo, matHeadlight, false);
            hlLens.position.set(sgn * ox, hlY, frontZ + 0.004 * S);
            chassisPivot.add(hlLens);
        }
        const turnSig = makeMesh(`front_turn_signal_${tag}`, makeRoundedBox(0.18 * S, 0.048 * S, 0.03 * S, 0.008 * S, 1, 2.5), matAmber, false);
        turnSig.position.set(sgn * 0.68 * S, L.groundClearance + 0.21 * S, frontZ + 0.018 * S);

        for (let b = 0; b < 3; b++) {
            const tx = sgn * (0.44 * S + b * 0.145 * S);
            const tlBar = makeMesh(`taillight_bar_${tag}_${b}`, makeRoundedBox(0.088 * S, 0.15 * S, 0.032 * S, 0.008 * S, 1, 2.5), matTaillight, false);
            tlBar.position.set(tx, L.beltlineY - 0.21 * S, rearZ - 0.018 * S);
            chassisPivot.add(tlBar);
        }

        const skirt = makeMesh(`side_rocker_skirt_${tag}`, makeRoundedBox(0.085 * S, 0.095 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.15, 0.014 * S, 2, 2.5), matTrim);
        skirt.position.set(sgn * (L.width * 0.5 - 0.01 * S), L.groundClearance + 0.048 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5);
        const sideScoop = makeMesh(`side_quarter_scoop_${tag}`, makeRecessedPanel(0.065 * S, 0.17 * S, 0.34 * S, 0.018 * S, 0.034 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideScoop.position.set(sgn * (L.width * 0.5 - 0.012 * S), L.groundClearance + 0.36 * S, L.doorRearZ - 0.24 * S);
        chassisPivot.add(turnSig, skirt, sideScoop);
    }
    lampGeo.dispose();

    const fuelCapGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.068 * S, 0.022 * S], [0.056 * S, 0.032 * S], [0, 0.032 * S]], 12);
    fuelCapGeo.rotateZ(-Math.PI * 0.5);
    const fuelCapL = makeMesh('racing_fuel_cap_l', fuelCapGeo, matChrome);
    fuelCapL.position.set(L.width * 0.5 - 0.008 * S, L.beltlineY - 0.16 * S, L.rearAxleZ - 0.18 * S);
    fuelCapGeo.dispose();

    const antBase = makeMesh('fender_antenna_base_r', makeRoundedBox(0.042 * S, 0.028 * S, 0.052 * S, 0.008 * S, 1, 2.4), matChrome);
    antBase.position.set(-L.width * 0.44, L.beltlineY + 0.008 * S, L.doorFrontZ + 0.14 * S);
    const antMast = makeStrutBetween('fender_antenna_mast_r', [-L.width * 0.44, L.beltlineY + 0.01 * S, L.doorFrontZ + 0.14 * S], [-L.width * 0.44, L.roofY + 0.18 * S, L.doorFrontZ - 0.02 * S], [0.008 * S, 0.004 * S], matChrome, { embed: 0.01 * S, parent: chassisPivot });
    chassisPivot.add(fuelCapL, antBase);
    void antMast;

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.040 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer, tWidth] of [['f', L.frontAxleZ, true, L.tireWF], ['r', L.rearAxleZ, false, L.tireWR]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: tWidth, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, -0.14 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', chassisPivot, [0.52 * S, L.groundClearance + 0.065 * S, rearZ - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-0.52 * S, L.groundClearance + 0.065 * S, rearZ - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addAutoCollider(chassisPivot, { name: 'col_muscle_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}