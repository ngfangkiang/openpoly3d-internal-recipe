// Asset: nascar_stock_car | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Wide-Body Stock Car
// Features: Arch-Cutout Chassis, Openable Doors, Roll Cage, 512px Livery, 3 Aero Packages

export const meta = {
    id: 'nascar_stock_car',
    name: 'NASCAR Stock Car',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'race_car', 'nascar', 'stock_car', 'motorsport', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'victory_red', options: ['victory_red', 'apex_blue', 'midnight_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.08, min: 3.84, max: 4.32, step: 0.12 },
        aeroPackage: { type: 'select', group: 'structure', default: 'superspeedway', options: ['superspeedway', 'short_track', 'road_course'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Superspeedway #88',
            values: { colorway: 'victory_red', accentColor: '', chassisLength: 4.08, aeroPackage: 'superspeedway', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Short Track Bullring',
            values: { colorway: 'apex_blue', accentColor: '', chassisLength: 3.84, aeroPackage: 'short_track', openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Victory Lane Open',
            values: { colorway: 'victory_red', accentColor: '#FF9E2C', chassisLength: 4.32, aeroPackage: 'superspeedway', openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Road Course',
            values: { colorway: 'midnight_gold', accentColor: '#00E5FF', chassisLength: 4.08, aeroPackage: 'road_course', openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Short Track Pit Open',
            values: { colorway: 'apex_blue', accentColor: '#FFBE0B', chassisLength: 3.96, aeroPackage: 'short_track', openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['pit_crew_chief', 'nascar_pit_wall_gantry', 'banked_oval_track_segment', 'tire_stack_barrier'],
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

    const colorway = pick(options.colorway, ['victory_red', 'apex_blue', 'midnight_gold'], 'victory_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.84, 4.32, 4.08);
    const aeroPackage = pick(options.aeroPackage, ['superspeedway', 'short_track', 'road_course'], 'superspeedway');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, aeroPackage, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        victory_red: { body: '#C93B4B', stripe: '#FFF6E5', trim: '#232830', rim: '#C8D1DC', caliper: '#FF9E2C', light: '#FFF3D1', number: '#FFF6E5', stroke: '#1B1F27' },
        apex_blue: { body: '#2F6FD6', stripe: '#FFBE0B', trim: '#1E232B', rim: '#D8E0E8', caliper: '#E63946', light: '#00E5FF', number: '#FFBE0B', stroke: '#141922' },
        midnight_gold: { body: '#252B36', stripe: '#D4A24C', trim: '#161A20', rim: '#D4A24C', caliper: '#FF3B6B', light: '#00E5FF', number: '#F2C96B', stroke: '#101318' }
    };
    const pal = PALETTES[colorway] || PALETTES.victory_red;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.94 * S,
        groundClearance: 0.16 * S,
        beltlineY: 0.86 * S,
        roofY: 1.56 * S,
        rWheel: 0.39 * S,
        tireW: 0.32 * S,
        frontAxleZ: chassisLength * 0.31 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 0.84 * S,
        doorFrontZ: 0.62 * S,
        doorRearZ: -0.28 * S,
        hoodSlopeDrop: 0.14 * S,
        trunkSlopeDrop: 0.05 * S,
        hoodLength: 1.18 * S,
        trunkLength: 0.82 * S
    });

    const matBody = makeMat('mat_nascar_body', 'primary_surface', { color: pal.body, roughness: 0.18, metalness: 0.16, hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.08 });
    const matStripe = makeMat('mat_nascar_stripe', 'primary_surface', { color: pal.stripe, roughness: 0.22, metalness: 0.12, hdrClearcoat: 0.80 });
    const matCarbon = makeMat('mat_nascar_carbon', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.08, microKind: 'carbon_weave' });
    const matCage = makeMat('mat_nascar_cage', 'metal_hardware', { color: '#7A8492', roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82 });
    const matTire = makeMat('mat_nascar_tire', 'secondary_trim', { color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_nascar_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_nascar_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_nascar_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.26, metalness: 0.22, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_nascar_chrome', 'metal_hardware', { color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matGlass = makeMat('mat_nascar_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matPolyCarb = makeMat('mat_nascar_polycarb', 'glass_clear', { color: '#CFE8F8', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_nascar_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25, nightEmissive: lightHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_nascar_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matRoofDecal = makeCanvasDecal('mat_nascar_roof_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.10, h * 0.06, w * 0.80, h * 0.05);
        ctx.fillRect(w * 0.10, h * 0.89, w * 0.80, h * 0.05);
        ctx.font = 'italic 900 280px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineWidth = 22;
        ctx.strokeStyle = pal.stroke;
        ctx.strokeText('88', w * 0.50, h * 0.50, w * 0.82);
        ctx.fillStyle = pal.number;
        ctx.fillText('88', w * 0.50, h * 0.50, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.24, metalness: 0.08 });

    const matDoorDecal = makeCanvasDecal('mat_nascar_door_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.04, h * 0.78, w * 0.92, h * 0.07);
        for (let i = 0; i < 8; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#EEF5FB' : '#1A1E26';
            ctx.fillRect(w * (0.04 + i * 0.115), h * 0.86, w * 0.115, h * 0.06);
        }
        ctx.font = 'italic 900 250px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineWidth = 20;
        ctx.strokeStyle = pal.stroke;
        ctx.strokeText('88', w * 0.50, h * 0.44, w * 0.84);
        ctx.fillStyle = pal.number;
        ctx.fillText('88', w * 0.50, h * 0.44, w * 0.84);
    }, { width: 512, height: 512, roughness: 0.24, metalness: 0.08 });

    const matHoodDecal = makeCanvasDecal('mat_nascar_hood_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.42, h * 0.04, w * 0.05, h * 0.92);
        ctx.fillRect(w * 0.53, h * 0.04, w * 0.05, h * 0.92);
        ctx.fillStyle = pal.stroke;
        ctx.fillRect(w * 0.10, h * 0.34, w * 0.80, h * 0.32);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(w * 0.10, h * 0.34, w * 0.80, h * 0.32);
        ctx.font = '900 84px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = pal.number;
        ctx.fillText('APEX', w * 0.50, h * 0.46, w * 0.72);
        ctx.font = '700 38px Arial, sans-serif';
        ctx.fillStyle = '#EEF5FB';
        ctx.fillText('MOTORSPORT #88', w * 0.50, h * 0.59, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.24, metalness: 0.08 });

    const matDeckDecal = makeCanvasDecal('mat_nascar_deck_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stroke;
        ctx.fillRect(w * 0.08, h * 0.18, w * 0.84, h * 0.64);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 8;
        ctx.strokeRect(w * 0.08, h * 0.18, w * 0.84, h * 0.64);
        ctx.font = 'italic 900 104px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = pal.number;
        ctx.fillText('APEX #88', w * 0.50, h * 0.52, w * 0.76);
    }, { width: 512, height: 256, roughness: 0.26, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.victory_red;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_nascar_body) matByName.mat_nascar_body.color.set(p.body);
        if (matByName.mat_nascar_stripe) matByName.mat_nascar_stripe.color.set(p.stripe);
        if (matByName.mat_nascar_rim) matByName.mat_nascar_rim.color.set(p.rim);
        if (matByName.mat_nascar_caliper) matByName.mat_nascar_caliper.color.set(p.caliper);
        if (matByName.mat_nascar_headlight) {
            matByName.mat_nascar_headlight.color.set(lx);
            setDayEmissive(matByName.mat_nascar_headlight, lx, 0.25);
            setNightEmissive(matByName.mat_nascar_headlight, lx, 1.5);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: L.hoodSlopeDrop, trunkSlopeDrop: L.trunkSlopeDrop,
        hoodLength: L.hoodLength, trunkLength: L.trunkLength,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('nascar_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const splitter = markNamedPart(makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.055 * S, 0.28 * S, 0.012 * S, 2, 2.6)), matCarbon));
    splitter.position.set(0, L.groundClearance + 0.022 * S, L.length * 0.5 + 0.02 * S);
    const lowerGrille = makeMesh('front_lower_grille', makeRecessedPanel(L.width * 0.62, 0.19 * S, 0.08 * S, 0.022 * S, 0.044 * S, 0.008 * S), matCarbon);
    lowerGrille.position.set(0, L.groundClearance + 0.17 * S, L.length * 0.5 - 0.01 * S);
    const upperGrille = makeMesh('front_upper_grille', makeRecessedPanel(L.width * 0.44, 0.12 * S, 0.07 * S, 0.018 * S, 0.032 * S, 0.006 * S), matCarbon);
    upperGrille.position.set(0, L.groundClearance + 0.39 * S, L.length * 0.5 - 0.015 * S);
    chassisPivot.add(splitter, lowerGrille, upperGrille);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`splitter_rod_${tag}`, [sgn * 0.34 * S, L.groundClearance + 0.04 * S, L.length * 0.5 + 0.07 * S], [sgn * 0.34 * S, L.groundClearance + 0.24 * S, L.length * 0.5 - 0.02 * S], 0.012 * S, matChrome, { parent: chassisPivot });
        const brakeDuct = makeMesh(`front_brake_duct_${tag}`, makeRecessedPanel(0.24 * S, 0.13 * S, 0.07 * S, 0.018 * S, 0.032 * S, 0.006 * S), matCarbon);
        brakeDuct.position.set(sgn * 0.72 * S, L.groundClearance + 0.17 * S, L.length * 0.5 - 0.015 * S);
        const sideSkirt = makeMesh(`side_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.095 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.18, 0.012 * S, 2, 2.5)), matCarbon);
        sideSkirt.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.groundClearance + 0.045 * S, 0);
        const qScoop = makeMesh(`quarter_intake_${tag}`, makeRecessedPanel(0.06 * S, 0.15 * S, 0.34 * S, 0.018 * S, 0.030 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matCarbon);
        qScoop.position.set(sgn * (L.width * 0.5 + 0.008 * S), L.beltlineY - 0.18 * S, L.rearAxleZ + 0.56 * S);
        const hoodVent = makeMesh(`hood_louver_${tag}`, makeRecessedPanel(0.32 * S, 0.045 * S, 0.36 * S, 0.020 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }), matCarbon);
        hoodVent.position.set(sgn * 0.42 * S, L.beltlineY - L.hoodSlopeDrop * 0.45 + 0.006 * S, L.frontAxleZ - 0.08 * S);
        hoodVent.rotation.x = 0.09;
        const hoodPin = makeMesh(`hood_pin_${tag}`, makeRoundedBox(0.042 * S, 0.018 * S, 0.042 * S, 0.006 * S, 1, 2.4), matChrome);
        hoodPin.position.set(sgn * 0.54 * S, L.beltlineY - L.hoodSlopeDrop * 0.88 + 0.012 * S, L.length * 0.5 - 0.18 * S);
        chassisPivot.add(brakeDuct, sideSkirt, qScoop, hoodVent, hoodPin);
    }

    const exhaustPipeGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.042 * S, 0.018 * S], [0.042 * S, 0.14 * S], [0.030 * S, 0.14 * S], [0, 0.12 * S]], 10);
    exhaustPipeGeo.rotateZ(Math.PI * 0.5);
    for (const [idx, zOff] of [-0.14 * S, 0.04 * S].entries()) {
        const boomTip = makeMesh(`side_exhaust_r_${idx + 1}`, exhaustPipeGeo, matChrome);
        boomTip.position.set(-L.width * 0.5 - 0.01 * S, L.groundClearance + 0.08 * S, zOff);
        chassisPivot.add(boomTip);
    }
    exhaustPipeGeo.dispose();

    const fuelCapGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.032 * S], [0.056 * S, 0.038 * S], [0, 0.038 * S]], 12);
    fuelCapGeo.rotateZ(-Math.PI * 0.5);
    const fuelFiller = makeMesh('fuel_filler_port_l', fuelCapGeo, matChrome);
    fuelFiller.position.set(L.width * 0.5 - 0.006 * S, L.beltlineY - 0.14 * S, L.rearAxleZ - 0.24 * S);
    fuelCapGeo.dispose();
    chassisPivot.add(fuelFiller);

    const diffuser = markNamedPart(makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.95, 0.15 * S, 0.20 * S, 0.014 * S, 2, 2.6)), matCarbon));
    diffuser.position.set(0, L.groundClearance + 0.07 * S, -L.length * 0.5 + 0.02 * S);
    const rearBumper = makeMesh('rear_bumper_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.08 * S, 0.10 * S, 0.014 * S, 2, 2.6)), matStripe);
    rearBumper.position.set(0, L.groundClearance + 0.22 * S, -L.length * 0.5 - 0.015 * S);
    const towRing = makeMesh('rear_tow_hook', new THREE.TorusGeometry(0.042 * S, 0.011 * S, 6, 12), matCaliper);
    towRing.position.set(-0.36 * S, L.groundClearance + 0.21 * S, -L.length * 0.5 - 0.065 * S);
    chassisPivot.add(diffuser, rearBumper, towRing);

    for (const [idx, xOff] of [-0.56 * S, -0.20 * S, 0.20 * S, 0.56 * S].entries()) {
        const strake = makeMesh(`diffuser_strake_${idx + 1}`, makeRoundedBox(0.024 * S, 0.14 * S, 0.22 * S, 0.005 * S, 1, 2.5), matCarbon);
        strake.position.set(xOff, L.groundClearance + 0.065 * S, -L.length * 0.5 - 0.01 * S);
        chassisPivot.add(strake);
    }

    const gh = buildVehicleGreenhouse('nascar_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY, cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.36,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.20 * S, rearBotZ: -1.24 * S, rearTopZ: -0.80 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matCarbon, glass: matGlass });

    const cageTopY = L.roofY - 0.10 * S;
    const cageBotY = L.groundClearance + 0.16 * S;
    const cageHalfW = gh.roofHalfW * 0.84;
    makeStrutBetween('rollcage_hoop_top', [-cageHalfW, cageTopY, -0.34 * S], [cageHalfW, cageTopY, -0.34 * S], 0.022 * S, matCage, { parent: chassisPivot });
    makeStrutBetween('rollcage_diag_brace', [-cageHalfW, cageTopY, -0.34 * S], [cageHalfW, cageBotY + 0.24 * S, -0.34 * S], 0.018 * S, matCage, { parent: chassisPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rollcage_upright_${tag}`, [sgn * cageHalfW, cageBotY, -0.34 * S], [sgn * cageHalfW, cageTopY, -0.34 * S], 0.022 * S, matCage, { parent: chassisPivot });
        makeStrutBetween(`rollcage_rear_strut_${tag}`, [sgn * cageHalfW, cageTopY, -0.34 * S], [sgn * (cageHalfW * 0.90), L.beltlineY - 0.04 * S, -1.04 * S], 0.020 * S, matCage, { parent: chassisPivot });
    }

    let doorL = null;
    let doorR = null;
    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matCarbon, interior: matCarbon, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matCarbon, glass: matGlass }, { scale: S });
        if (side === 'l') doorL = door;
        else doorR = door;
    }

    if (doorL) {
        const doorSpanZ = L.doorFrontZ - L.doorRearZ;
        for (let i = 0; i < 3; i++) {
            const netStrap = makeMesh(`driver_window_net_h_${i + 1}`, makeRoundedBox(0.012 * S, 0.022 * S, doorSpanZ * 0.62, 0.003 * S, 1, 2.2), matCaliper);
            netStrap.position.set(0.02 * S, L.beltlineY + (0.14 + i * 0.13) * S, -doorSpanZ * 0.54);
            doorL.doorHost.add(netStrap);
        }
        for (let j = 0; j < 2; j++) {
            const netVert = makeMesh(`driver_window_net_v_${j + 1}`, makeRoundedBox(0.012 * S, 0.34 * S, 0.022 * S, 0.003 * S, 1, 2.2), matCaliper);
            netVert.position.set(0.02 * S, L.beltlineY + 0.27 * S, -doorSpanZ * (0.36 + j * 0.34));
            doorL.doorHost.add(netVert);
        }
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matCarbon });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.22 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.13 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matCarbon);
        hlBezel.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 + 0.016 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.12 * S, 0.065 * S, 0.018 * S, 0.028 * S, 0.006 * S), matCarbon);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.62 * S, L.beltlineY - 0.19 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.064 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.62 * S, L.beltlineY - 0.19 * S, -L.length * 0.5 - 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }
    const rainLight = makeMesh('rear_rain_light', makeRoundedBox(0.16 * S, 0.055 * S, 0.035 * S, 0.008 * S, 1, 2.5), matTailLight, false);
    rainLight.position.set(0, L.groundClearance + 0.16 * S, -L.length * 0.5 - 0.042 * S);
    chassisPivot.add(rainLight);

    const rearDeckY = L.beltlineY - L.trunkSlopeDrop;
    const rearDeckZ = -L.length * 0.5 + 0.12 * S;
    if (aeroPackage === 'superspeedway') {
        const spoilerBase = markNamedPart(makeMesh('rear_spoiler_base', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.90, 0.045 * S, 0.09 * S, 0.008 * S, 2, 2.5)), matCarbon));
        spoilerBase.position.set(0, rearDeckY + 0.02 * S, rearDeckZ);
        const spoilerBlade = markNamedPart(makeMesh('rear_spoiler_blade', makeRoundedBox(L.width * 0.88, 0.22 * S, 0.024 * S, 0.006 * S, 2, 2.4), matPolyCarb, false));
        spoilerBlade.position.set(0, rearDeckY + 0.13 * S, rearDeckZ - 0.03 * S);
        spoilerBlade.rotation.x = -0.26;
        const roofCamPod = makeMesh('roof_camera_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.085 * S, 0.28 * S, 0.018 * S, 2, 2.5)), matCarbon);
        roofCamPod.position.set(0, L.roofY + 0.042 * S, -0.68 * S);
        chassisPivot.add(spoilerBase, spoilerBlade, roofCamPod);
        for (const xOff of [-0.66 * S, -0.24 * S, 0.24 * S, 0.66 * S]) {
            makeStrutBetween(`spoiler_strut_${xOff > 0 ? 'l' : 'r'}_${Math.abs(Math.round(xOff * 100))}`, [xOff, rearDeckY + 0.01 * S, rearDeckZ + 0.16 * S], [xOff, rearDeckY + 0.20 * S, rearDeckZ - 0.04 * S], 0.010 * S, matChrome, { parent: chassisPivot });
        }
        for (const sgn of [-1, 1]) {
            const flap = makeMesh(`roof_safety_flap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.32 * S, 0.016 * S, 0.20 * S, 0.004 * S, 1, 2.4), matCarbon);
            flap.position.set(sgn * 0.28 * S, L.roofY + 0.012 * S, -0.58 * S);
            chassisPivot.add(flap);
        }
    } else if (aeroPackage === 'short_track') {
        const ducktail = markNamedPart(makeMesh('short_track_spoiler', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.11 * S, 0.032 * S, 0.008 * S, 2, 2.5)), matStripe));
        ducktail.position.set(0, rearDeckY + 0.06 * S, rearDeckZ - 0.01 * S);
        ducktail.rotation.x = -0.35;
        const pushBar = makeMesh('short_track_pushbar', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.66, 0.055 * S, 0.065 * S, 0.014 * S, 2, 2.6)), matCarbon);
        pushBar.position.set(0, L.groundClearance + 0.30 * S, L.length * 0.5 + 0.045 * S);
        chassisPivot.add(ducktail, pushBar);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`ducktail_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.38 * S, rearDeckY + 0.01 * S, rearDeckZ + 0.12 * S], [sgn * 0.38 * S, rearDeckY + 0.09 * S, rearDeckZ - 0.02 * S], 0.010 * S, matChrome, { parent: chassisPivot });
        }
    } else {
        const wingMain = markNamedPart(makeMesh('rc_wing_main', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.036 * S, 0.24 * S, 0.010 * S, 2, 2.6)), matCarbon));
        wingMain.position.set(0, rearDeckY + 0.34 * S, rearDeckZ - 0.06 * S);
        wingMain.rotation.x = -0.10;
        const wingFlap = makeMesh('rc_wing_flap', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.024 * S, 0.12 * S, 0.006 * S, 2, 2.5)), matStripe);
        wingFlap.position.set(0, rearDeckY + 0.38 * S, rearDeckZ - 0.16 * S);
        wingFlap.rotation.x = -0.28;
        const roofScoop = makeMesh('roof_naca_scoop', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.095 * S, 0.38 * S, 0.022 * S, 2, 2.5)), matCarbon);
        roofScoop.position.set(0, L.roofY + 0.048 * S, -0.56 * S);
        chassisPivot.add(wingMain, wingFlap, roofScoop);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`rc_wing_pylon_${tag}`, [sgn * 0.44 * S, rearDeckY - 0.01 * S, rearDeckZ + 0.06 * S], [sgn * 0.44 * S, rearDeckY + 0.34 * S, rearDeckZ - 0.04 * S], 0.022 * S, matCarbon, { parent: chassisPivot });
            const endplate = makeMesh(`rc_wing_endplate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.22 * S, 0.38 * S, 0.006 * S, 2, 2.5)), matStripe);
            endplate.position.set(sgn * (L.width * 0.48 + 0.01 * S), rearDeckY + 0.34 * S, rearDeckZ - 0.09 * S);
            const canard = makeMesh(`front_canard_${tag}`, makeRoundedBox(0.11 * S, 0.022 * S, 0.28 * S, 0.005 * S, 1, 2.4), matCarbon);
            canard.position.set(sgn * (L.width * 0.5 + 0.025 * S), L.groundClearance + 0.24 * S, L.length * 0.5 - 0.26 * S);
            canard.rotation.z = sgn * 0.22;
            chassisPivot.add(endplate, canard);
        }
    }

    makeStrutBetween('pit_radio_antenna', [-0.24 * S, L.roofY - 0.01 * S, -0.74 * S], [-0.24 * S, L.roofY + 0.32 * S, -0.82 * S], [0.012 * S, 0.005 * S], matChrome, { parent: chassisPivot });

    mountSurfaceDecal('decal_roof_number', gh.roofMesh, matRoofDecal, [0.74 * S, 0.72 * S], { face: '+y', offsetUV: [0, 0.04 * S], surfaceOffset: 0.005, conformToSurface: 'auto', parent: chassisPivot });
    mountSurfaceDecal('decal_hood_crest', chassisMesh, matHoodDecal, [0.96 * S, 0.84 * S], { face: '+y', offsetUV: [0, -L.length * 0.30], surfaceOffset: 0.006, conformToSurface: 'auto', parent: chassisPivot });
    mountSurfaceDecal('decal_rear_deck', chassisMesh, matDeckDecal, [0.82 * S, 0.34 * S], { face: '-z', offsetUV: [0, 0.08 * S], surfaceOffset: 0.005, conformToSurface: 'auto', parent: chassisPivot });
    if (doorL) mountSurfaceDecal('decal_door_num_l', doorL.outerPanel, matDoorDecal, [0.76 * S, 0.46 * S], { face: '+x', offsetUV: [0, 0.02 * S], surfaceOffset: 0.005, conformToSurface: 'auto', parent: doorL.doorHost });
    if (doorR) mountSurfaceDecal('decal_door_num_r', doorR.outerPanel, matDoorDecal, [0.76 * S, 0.46 * S], { face: '-x', offsetUV: [0, 0.02 * S], surfaceOffset: 0.005, conformToSurface: 'auto', parent: doorR.doorHost });

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.040 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.046 * S, matCarbon, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matCarbon);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx', chassisPivot, [-L.width * 0.5 - 0.06 * S, L.groundClearance + 0.08 * S, -0.05 * S], [0, -Math.PI * 0.5, 0], { accepts: ['vfx_thruster'] });
    addAutoCollider(chassisPivot, { name: 'col_nascar_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(gh.group, { name: 'col_nascar_cabin', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}