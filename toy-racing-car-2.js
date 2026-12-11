// Asset: toy_racing_car | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Glossy vinyl toy GT racer with articulated doors, steering wheels, GT aero kit & spinning wind-up key

export const meta = {
    id: 'toy_racing_car',
    name: 'Toy Racing Car',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'racing_car', 'toy', 'arcade', 'gt_racer', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'turbo_red', options: ['turbo_red', 'electric_cobalt', 'sunburst_yellow', 'mint_arcade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.92, min: 3.60, max: 4.24, step: 0.16 },
        aeroKit: { type: 'select', group: 'structure', default: 'toy_gt_windup', options: ['toy_gt_windup', 'track_spoiler', 'street_clean'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Turbo Toy GT', values: { colorway: 'turbo_red', accentColor: '', chassisLength: 3.92, aeroKit: 'toy_gt_windup', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Street Coupe', values: { colorway: 'sunburst_yellow', accentColor: '', chassisLength: 3.60, aeroKit: 'street_clean', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Track Racer', values: { colorway: 'electric_cobalt', accentColor: '', chassisLength: 4.24, aeroKit: 'track_spoiler', openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Neon Arcade Racer', values: { colorway: 'mint_arcade', accentColor: '#00E5FF', chassisLength: 3.92, aeroKit: 'track_spoiler', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pit Lane Open', values: { colorway: 'sunburst_yellow', accentColor: '#FF3B6B', chassisLength: 4.08, aeroKit: 'toy_gt_windup', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['racing_checkered_arch', 'toy_pit_crew_mechanic', 'racing_boost_pad', 'toy_trophy_cup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeBeveledExtrude, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['turbo_red', 'electric_cobalt', 'sunburst_yellow', 'mint_arcade'], 'turbo_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.60, 4.24, 3.92);
    const aeroKit = pick(options.aeroKit, ['toy_gt_windup', 'track_spoiler', 'street_clean'], 'toy_gt_windup');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, aeroKit, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        turbo_red: { body: '#D93848', stripe: '#FFF6E5', trim: '#232832', rim: '#F2C14E', caliper: '#00E5FF', light: '#FFF3B0', num: '01' },
        electric_cobalt: { body: '#2B6CE6', stripe: '#FFCE38', trim: '#1E232D', rim: '#DCE4EE', caliper: '#FF3B6B', light: '#00E5FF', num: '07' },
        sunburst_yellow: { body: '#F4B426', stripe: '#222732', trim: '#252A34', rim: '#E2E8F0', caliper: '#E63946', light: '#FF9E2C', num: '24' },
        mint_arcade: { body: '#2EC492', stripe: '#FFF6E5', trim: '#212733', rim: '#FF6B9D', caliper: '#FFCE38', light: '#00E5FF', num: '88' }
    };
    const pal = PALETTES[colorway] || PALETTES.turbo_red;
    const lightHex = resolveHex(accentColor, pal.light);
    const hasSpoiler = aeroKit === 'toy_gt_windup' || aeroKit === 'track_spoiler';
    const hasWindup = aeroKit === 'toy_gt_windup';

    const halfLVal = chassisLength * 0.5 * S;
    const widthVal = 1.94 * S;
    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL: halfLVal,
        width: widthVal,
        halfW: widthVal * 0.5,
        groundClearance: 0.21 * S,
        beltlineY: 0.86 * S,
        roofY: 1.58 * S,
        rWheel: 0.40 * S,
        tireW: 0.31 * S,
        frontAxleZ: chassisLength * 0.31 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 0.85 * S,
        doorFrontZ: 0.62 * S,
        doorRearZ: -0.28 * S,
        frontTopZ: 0.22 * S,
        rearBotZ: -1.14 * S,
        rearTopZ: -0.80 * S,
        spoilerZ: -halfLVal + 0.16 * S,
        windupZ: -halfLVal + 0.46 * S
    });

    const matBody = makeMat('mat_car_body', 'primary_surface', {
        color: pal.body, roughness: Math.min(0.22, roleProfile.roughnessLadder.armorOrPaint),
        metalness: 0.12, hdrClearcoat: 0.86, hdrClearcoatRoughness: 0.10
    });
    const matStripe = makeMat('mat_car_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.55
    });
    const matTrim = makeMat('mat_car_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matTire = makeMat('mat_car_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_car_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_car_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_car_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_car_chrome', 'metal_hardware', {
        color: '#D8E2EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_car_brass', 'metal_hardware', {
        color: '#E0AE42', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_car_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_car_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.3,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_car_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matHoodDecal = makeCanvasDecal('mat_hood_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.27, 0, w * 0.16, h);
        ctx.fillRect(w * 0.57, 0, w * 0.16, h);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.52, w * 0.28, 0, Math.PI * 2);
        ctx.fillStyle = '#FFF6E5';
        ctx.fill();
        ctx.lineWidth = 14;
        ctx.strokeStyle = '#232832';
        ctx.stroke();
        ctx.fillStyle = '#232832';
        ctx.font = 'bold 170px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.num, w * 0.5, h * 0.54, w * 0.42);
    }, { width: 512, height: 512, roughness: 0.28, metalness: 0.04, transparent: true });

    const matRoofDecal = makeCanvasDecal('mat_roof_roundel', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fillStyle = '#FFF6E5';
        ctx.fill();
        ctx.lineWidth = 22;
        ctx.strokeStyle = '#232832';
        ctx.stroke();
        ctx.fillStyle = '#232832';
        ctx.font = 'bold 215px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.num, w * 0.5, h * 0.53, w * 0.68);
    }, { width: 512, height: 512, roughness: 0.28, metalness: 0.04, transparent: true, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.turbo_red;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_car_body) matByName.mat_car_body.color.set(p.body);
        if (matByName.mat_car_stripe) matByName.mat_car_stripe.color.set(p.stripe);
        if (matByName.mat_car_rim) matByName.mat_car_rim.color.set(p.rim);
        if (matByName.mat_car_caliper) matByName.mat_car_caliper.color.set(p.caliper);
        if (matByName.mat_car_light) {
            matByName.mat_car_light.color.set(lx);
            setDayEmissive(matByName.mat_car_light, lx, 0.3);
            setNightEmissive(matByName.mat_car_light, lx, 1.5);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.06 * S, trunkSlopeDrop: 0.03 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('car_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.072 * S, 0.28 * S, 0.018 * S, 2, 2.4)), matTrim);
    splitter.position.set(0, L.groundClearance + 0.028 * S, L.halfL - 0.03 * S);
    const splitterLip = makeMesh('front_splitter_lip', makeRoundedBox(L.width * 0.96, 0.024 * S, 0.08 * S, 0.008 * S, 1, 2.4), matStripe);
    splitterLip.position.set(0, L.groundClearance + 0.066 * S, L.halfL + 0.055 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.56, 0.22 * S, 0.08 * S, 0.024 * S, 0.044 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.25 * S, L.halfL - 0.008 * S);

    const towLoopGeo = new THREE.TorusGeometry(0.055 * S, 0.016 * S, 6, 12);
    towLoopGeo.rotateX(Math.PI * 0.5);
    const towHook = makeMesh('front_tow_hook_r', towLoopGeo, matBrass);
    towHook.position.set(-0.56 * S, L.groundClearance + 0.11 * S, L.halfL + 0.065 * S);
    towLoopGeo.dispose();

    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.16 * S, 0.20 * S, 0.018 * S, 2, 2.4)), matTrim);
    diffuser.position.set(0, L.groundClearance + 0.08 * S, -L.halfL + 0.02 * S);
    const rearPlate = makeMesh('rear_number_plate', makeRoundedBox(0.46 * S, 0.15 * S, 0.028 * S, 0.008 * S, 1, 2.4), matStripe);
    rearPlate.position.set(0, L.groundClearance + 0.34 * S, -L.halfL - 0.010 * S);
    chassisPivot.add(splitter, splitterLip, grille, towHook, diffuser, rearPlate);

    for (const dx of [-0.24 * S, 0, 0.24 * S]) {
        const fin = makeMesh(`diffuser_fin_${dx.toFixed(2)}`, makeRoundedBox(0.032 * S, 0.13 * S, 0.18 * S, 0.006 * S, 1, 2.4), matStripe);
        fin.position.set(dx, L.groundClearance + 0.075 * S, -L.halfL - 0.03 * S);
        chassisPivot.add(fin);
    }

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.056 * S, 0.02 * S], [0.056 * S, 0.18 * S],
        [0.040 * S, 0.18 * S], [0.038 * S, 0.04 * S], [0, 0.04 * S]
    ], 12);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const [idx, sgn] of [1, -1].entries()) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.54 * S, L.groundClearance + 0.08 * S, -L.halfL - 0.07 * S);
        chassisPivot.add(pipe);
        addSocket(`thruster_fx_${idx + 1}`, chassisPivot, [sgn * 0.54 * S, L.groundClearance + 0.08 * S, -L.halfL - 0.17 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    exhaustGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`side_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 1.56 * S, 0.016 * S, 2, 2.4)), matTrim);
        skirt.position.set(sgn * (L.halfW + 0.024 * S), L.groundClearance + 0.05 * S, 0.02 * S);
        const intake = makeMesh(`side_intake_${tag}`, makeRecessedPanel(0.06 * S, 0.22 * S, 0.34 * S, 0.022 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        intake.position.set(sgn * (L.halfW - 0.006 * S), L.groundClearance + 0.34 * S, -0.52 * S);
        chassisPivot.add(skirt, intake);
    }

    const hoodScoop = makeMesh('hood_air_scoop', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.075 * S, 0.32 * S, 0.018 * S, 2, 2.3, 0.84)), matTrim);
    hoodScoop.position.set(0, L.beltlineY + 0.012 * S, L.doorFrontZ + 0.22 * S);
    chassisPivot.add(hoodScoop);

    const gh = buildVehicleGreenhouse('car_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY, cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.37,
        frontBotZ: L.doorFrontZ, frontTopZ: L.frontTopZ, rearBotZ: L.rearBotZ, rearTopZ: L.rearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    const roofScoop = makeMesh('roof_air_scoop', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.11 * S, 0.28 * S, 0.024 * S, 2, 2.3, 0.78)), matBody);
    roofScoop.position.set(0, L.roofY + 0.038 * S, 0.04 * S);
    const roofScoopIntake = makeMesh('roof_scoop_mouth', makeRecessedPanel(0.24 * S, 0.075 * S, 0.04 * S, 0.012 * S, 0.024 * S, 0.005 * S), matTrim);
    roofScoopIntake.position.set(0, L.roofY + 0.042 * S, 0.175 * S);
    chassisPivot.add(roofScoop, roofScoopIntake);

    const antBase = makeMesh('rc_antenna_base_l', makeRoundedBox(0.065 * S, 0.045 * S, 0.065 * S, 0.012 * S, 1, 2.4), matTrim);
    antBase.position.set(0.58 * S, L.beltlineY + 0.005 * S, -L.halfL + 0.56 * S);
    makeStrutBetween('rc_antenna_whip_l', [0.58 * S, L.beltlineY + 0.02 * S, -L.halfL + 0.56 * S], [0.64 * S, L.roofY + 0.34 * S, -L.halfL + 0.38 * S], [0.014 * S, 0.007 * S], matTrim, { parent: chassisPivot });
    const antTip = makeMesh('rc_antenna_tip_l', makeRoundedBox(0.056 * S, 0.056 * S, 0.056 * S, 0.024 * S, 2, 2.2), matStripe);
    antTip.position.set(0.64 * S, L.roofY + 0.35 * S, -L.halfL + 0.38 * S);
    chassisPivot.add(antBase, antTip);

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY, bodyHalfW: L.halfW, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass, accent: matStripe });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.19 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.62 * S, hlY, L.halfL - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.095 * S, 0.028 * S, 0.012 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.62 * S, hlY, L.halfL + 0.016 * S);
        const fogLens = makeMesh(`foglight_lens_${tag}`, makeRoundedBox(0.14 * S, 0.065 * S, 0.026 * S, 0.012 * S, 1, 2.6), matLight, false);
        fogLens.position.set(sgn * 0.66 * S, L.groundClearance + 0.19 * S, L.halfL + 0.014 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.62 * S, L.beltlineY - 0.16 * S, -L.halfL + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.082 * S, 0.024 * S, 0.010 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.62 * S, L.beltlineY - 0.16 * S, -L.halfL - 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, fogLens, tlBezel, tlLens);
    }
    const brakeBar = makeMesh('rear_brake_bar', makeRoundedBox(0.76 * S, 0.042 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
    brakeBar.position.set(0, L.beltlineY - 0.16 * S, -L.halfL - 0.014 * S);
    chassisPivot.add(brakeBar);

    if (hasSpoiler) {
        const wingY = L.beltlineY + 0.34 * S;
        const wingHalfSpan = L.halfW * 0.96;
        const wingGeo = makeLoftSurface(
            [[-wingHalfSpan, wingY, L.spoilerZ], [0, wingY + 0.025 * S, L.spoilerZ], [wingHalfSpan, wingY, L.spoilerZ]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.048 * S, chord: 0.28 * S },
                { t: 0.5, profile: 'airfoil', thickness: 0.056 * S, chord: 0.30 * S },
                { t: 1, profile: 'airfoil', thickness: 0.048 * S, chord: 0.28 * S }
            ],
            { normalHint: [0, 1, 0], binormalHint: [0, 0, 1], tubularSeg: 10, radialSeg: 10 }
        );
        chassisPivot.add(markNamedPart(makeMesh('rear_gt_spoiler_wing', wingGeo, matBody)));
        wingGeo.dispose();

        const endplatePts = [[-0.18 * S, -0.09 * S], [0.16 * S, -0.06 * S], [0.18 * S, 0.09 * S], [-0.14 * S, 0.11 * S]];
        const endplateGeo = makeBeveledExtrude(endplatePts, 0.032 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.018 * S });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`spoiler_pylon_${tag}`, [sgn * 0.44 * S, L.beltlineY - 0.07 * S, L.spoilerZ + 0.03 * S], [sgn * 0.44 * S, wingY + 0.01 * S, L.spoilerZ], [0.032 * S, 0.024 * S], matTrim, { parent: chassisPivot });
            const ep = makeMesh(`spoiler_endplate_${tag}`, endplateGeo, matStripe);
            ep.position.set(sgn * (wingHalfSpan + 0.006 * S), wingY + 0.01 * S, L.spoilerZ);
            const canard = makeMesh(`front_canard_${tag}`, makeRoundedBox(0.14 * S, 0.026 * S, 0.22 * S, 0.008 * S, 1, 2.4), matStripe);
            canard.position.set(sgn * (L.halfW + 0.03 * S), L.groundClearance + 0.22 * S, L.halfL - 0.22 * S);
            canard.rotation.z = sgn * -0.18;
            chassisPivot.add(ep, canard);
        }
        endplateGeo.dispose();
    }

    if (hasWindup) {
        const collarGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.095 * S, 0.036 * S], [0.060 * S, 0.060 * S], [0, 0.060 * S]
        ], 12);
        const collar = makeMesh('windup_deck_collar', collarGeo, matTrim);
        collar.position.set(0, L.beltlineY - 0.035 * S, L.windupZ);
        chassisPivot.add(collar);
        collarGeo.dispose();

        const windupPivot = markNamedPart(mountPivotAtLocal('windup_key_pivot', chassisPivot, [0, L.beltlineY - 0.01 * S, L.windupZ], {
            role: 'toy_windup_key', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        }));
        const shaftGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.036 * S, 0.56 * S], [0.056 * S, 0.62 * S], [0, 0.62 * S]
        ], 12);
        const shaft = makeMesh('windup_key_shaft', shaftGeo, matBrass);
        shaftGeo.dispose();

        const keyHub = makeMesh('windup_key_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.09 * S, 0.036 * S, 2, 2.3)), matBrass);
        keyHub.position.set(0, 0.63 * S, 0);
        windupPivot.add(shaft, keyHub);

        const bowGeo = new THREE.TorusGeometry(0.11 * S, 0.032 * S, 8, 16);
        for (const sgn of [-1, 1]) {
            const bow = makeMesh(`windup_key_bow_${sgn > 0 ? 'l' : 'r'}`, bowGeo, matBrass);
            bow.position.set(sgn * 0.14 * S, 0.65 * S, 0);
            bow.scale.set(1.12, 0.92, 0.72);
            windupPivot.add(bow);
        }
        bowGeo.dispose();
    }

    mountSurfaceDecal('hood_racing_livery', chassisMesh, matHoodDecal, [0.84 * S, 0.58 * S], {
        face: '+y', offsetUV: [0, -(L.halfL - 0.56 * S)], surfaceOffset: 0.005 * S, conformToSurface: 'auto'
    });
    mountSurfaceDecal('roof_number_roundel', gh.roofMesh, matRoofDecal, [0.42 * S, 0.42 * S], {
        face: '+y', shape: 'circle', offsetUV: [0, 0.15 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto'
    });

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.046 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_car_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}