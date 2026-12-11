// Asset: aero_hover_coupe | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Dual-mode road & hover-jet flying car

export const meta = {
    id: 'aero_hover_coupe',
    name: 'Aero Hover Coupe',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'hover_flight'],
    sceneTags: ['vehicle', 'flying_car', 'hover_car', 'futuristic', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aero_pearl', options: ['aero_pearl', 'cyber_crimson', 'stealth_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.04, min: 3.7, max: 4.38, step: 0.17 },
        hasAeroWings: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aero Pearl Flight', values: { colorway: 'aero_pearl', accentColor: '', chassisLength: 4.04, hasAeroWings: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Street Mode', values: { colorway: 'cyber_crimson', accentColor: '', chassisLength: 3.7, hasAeroWings: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Sky-Cruiser', values: { colorway: 'aero_pearl', accentColor: '', chassisLength: 4.38, hasAeroWings: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Stealth Hover', values: { colorway: 'stealth_cobalt', accentColor: '#00E5FF', chassisLength: 4.04, hasAeroWings: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crimson Wingless GT', values: { colorway: 'cyber_crimson', accentColor: '#FF9E2C', chassisLength: 4.21, hasAeroWings: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['skyway_landing_pad', 'cyber_hover_taxi', 'aero_patrol_drone', 'futuristic_charging_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aero_pearl', 'cyber_crimson', 'stealth_cobalt'], 'aero_pearl');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.7, 4.38, 4.04);
    const hasAeroWings = options.hasAeroWings !== undefined ? Boolean(options.hasAeroWings) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasAeroWings, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aero_pearl: { body: '#EEF5FB', trim: '#232933', rim: '#C4D0DC', caliper: '#00B8D4', glow: '#00E5FF', stripe: '#2F6FD6' },
        cyber_crimson: { body: '#C93B4B', trim: '#1E222A', rim: '#D4A24C', caliper: '#FF9E2C', glow: '#FF9E2C', stripe: '#FFF6E5' },
        stealth_cobalt: { body: '#2B3548', trim: '#181C24', rim: '#8C98A8', caliper: '#00E5FF', glow: '#00E5FF', stripe: '#38BDF8' }
    };
    const pal = PALETTES[colorway] || PALETTES.aero_pearl;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.94 * S,
        groundClearance: 0.24 * S,
        beltlineY: 0.88 * S,
        roofY: 1.60 * S,
        rWheel: 0.39 * S,
        tireW: 0.29 * S,
        frontAxleZ: chassisLength * 0.31 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 0.85 * S,
        doorFrontZ: 0.66 * S,
        doorRearZ: -0.24 * S,
        rThruster: 0.16 * S,
        thrusterX: 0.44 * S,
        thrusterY: 0.48 * S,
        thrusterZ: -chassisLength * 0.5 * S + 0.04 * S,
        wingRootZ: -0.58 * S,
        wingSpanEach: 1.28 * S,
        wingRootY: 0.64 * S,
        tailFinX: 0.78 * S,
        tailFinZ: -chassisLength * 0.5 * S + 0.34 * S,
        rRepulsor: 0.24 * S,
        hasAeroWings
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matBody = makeMat('mat_aero_body', 'primary_surface', {
        color: pal.body, roughness: 0.22, metalness: 0.16, hdrClearcoat: 0.82, hdrClearcoatRoughness: 0.12
    });
    const matTrim = makeMat('mat_aero_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matTire = makeMat('mat_aero_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_aero_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_aero_rotor', 'metal_hardware', {
        color: '#6C7582', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_aero_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_aero_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_aero_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_aero_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_aero_taillight', 'emissive_core', {
        color: '#FF2A44', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A44', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF2A44', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A44', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_aero_nav_green', 'emissive_core', {
        color: '#22C55E', roughness: 0.14, metalness: 0.05,
        emissive: '#22C55E', emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: '#22C55E', dayEmissiveIntensity: 0.25,
        nightEmissive: '#22C55E', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });

    const roofDecalMat = makeCanvasDecal('mat_aero_roof_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.08, h * 0.12, w * 0.84, h * 0.10);
        ctx.fillRect(w * 0.08, h * 0.78, w * 0.84, h * 0.10);
        ctx.fillStyle = '#1E293B';
        ctx.font = 'bold 116px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AERO-07', w * 0.5, h * 0.5, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.05 });

    const plateDecalMat = makeCanvasDecal('mat_aero_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#111827';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 92px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SKY-2099', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 192, transparent: false, roughness: 0.35, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aero_pearl;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_aero_body) matByName.mat_aero_body.color.set(p.body);
        if (matByName.mat_aero_trim) matByName.mat_aero_trim.color.set(p.trim);
        if (matByName.mat_aero_rim) matByName.mat_aero_rim.color.set(p.rim);
        if (matByName.mat_aero_caliper) matByName.mat_aero_caliper.color.set(p.caliper);
        if (matByName.mat_aero_glow) {
            matByName.mat_aero_glow.color.set(gx);
            setDayEmissive(matByName.mat_aero_glow, gx, 0.35);
            setNightEmissive(matByName.mat_aero_glow, gx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S, trunkSlopeDrop: 0.06 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('aero_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const splitter = makeMesh('front_aero_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.065 * S, 0.28 * S, 0.016 * S, 2, smooth)), matTrim);
    splitter.position.set(0, L.groundClearance + 0.028 * S, L.length * 0.5 - 0.03 * S);
    const grille = makeMesh('front_intake_grille', makeRecessedPanel(L.width * 0.58, 0.22 * S, 0.08 * S, 0.024 * S, 0.046 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.25 * S, L.length * 0.5 - 0.008 * S);
    const chinLightBar = makeMesh('front_chin_lightbar', makeRoundedBox(L.width * 0.52, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.6), matGlow, false);
    chinLightBar.position.set(0, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.014 * S);
    const hoodVent = makeMesh('hood_aero_vent', makeRecessedPanel(0.56 * S, 0.05 * S, 0.34 * S, 0.028 * S, 0.026 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    hoodVent.position.set(0, L.beltlineY - 0.06 * S, L.doorFrontZ + 0.52 * S);
    const diffuser = makeMesh('rear_aero_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.16 * S, 0.22 * S, 0.018 * S, 2, smooth)), matTrim);
    diffuser.position.set(0, L.groundClearance + 0.075 * S, -L.length * 0.5 + 0.02 * S);
    const plateBacking = makeMesh('rear_plate_backing', makeRoundedBox(0.38 * S, 0.14 * S, 0.03 * S, 0.008 * S, 1, 2.5), matTrim);
    plateBacking.position.set(0, L.groundClearance + 0.26 * S, -L.length * 0.5 - 0.006 * S);
    chassisPivot.add(splitter, grille, chinLightBar, hoodVent, diffuser, plateBacking);
    mountSurfaceDecal('rear_transponder_decal', plateBacking, plateDecalMat, [0.34 * S, 0.115 * S], { face: '-z', surfaceOffset: 0.0045 });

    const gh = buildVehicleGreenhouse('aero_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.36,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.22 * S, rearBotZ: -1.20 * S, rearTopZ: -0.84 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    mountSurfaceDecal('roof_registry_decal', gh.roofMesh, roofDecalMat, [0.84 * S, 0.42 * S], {
        face: '+y', offsetUV: [0, 0.04 * S], surfaceOffset: 0.0045
    });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: glowHex
    }, { trim: matTrim });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.19 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.14 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.63 * S, hlY, L.length * 0.5 - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.075 * S, 0.028 * S, 0.010 * S, 1, 2.6), matGlow, false);
        hlLens.position.set(sgn * 0.63 * S, hlY, L.length * 0.5 + 0.016 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.12 * S, 0.07 * S, 0.020 * S, 0.030 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.63 * S, L.beltlineY - 0.15 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.63 * S, L.beltlineY - 0.15 * S, -L.length * 0.5 - 0.016 * S);

        const sideIntake = makeMesh(`side_intake_${tag}`, makeRecessedPanel(0.075 * S, 0.22 * S, 0.48 * S, 0.022 * S, 0.038 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideIntake.position.set(sgn * (L.width * 0.5 - 0.01 * S), L.beltlineY - 0.24 * S, L.doorRearZ - 0.34 * S);

        const sideSkirt = makeMesh(`hover_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.085 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.15, 0.018 * S, 2, smooth)), matTrim);
        sideSkirt.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.groundClearance + 0.04 * S, 0);

        const skirtGlow = makeMesh(`hover_skirt_glow_${tag}`, makeRoundedBox(0.025 * S, 0.028 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.4, 0.006 * S, 1, 2.5), matGlow, false);
        skirtGlow.position.set(sgn * (L.width * 0.5 + 0.062 * S), L.groundClearance + 0.04 * S, 0);

        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens, sideIntake, sideSkirt, skirtGlow);
    }

    const rearLightStrip = makeMesh('rear_light_strip', makeRoundedBox(L.width * 0.44, 0.038 * S, 0.028 * S, 0.008 * S, 1, 2.6), matTailLight, false);
    rearLightStrip.position.set(0, L.beltlineY - 0.15 * S, -L.length * 0.5 - 0.014 * S);
    chassisPivot.add(rearLightStrip);

    const repulsorBezelGeo = makeLatheProfile([
        [0, 0], [L.rRepulsor, 0], [L.rRepulsor * 1.06, 0.025 * S], [L.rRepulsor * 0.92, 0.055 * S], [0, 0.055 * S]
    ], 14);
    const repulsorCoreGeo = makeLatheProfile([
        [0, 0], [L.rRepulsor * 0.72, 0], [L.rRepulsor * 0.72, 0.028 * S], [0, 0.028 * S]
    ], 12);
    for (const [tag, zPos] of [['f', 0.62 * S], ['r', -0.66 * S]]) {
        const bezel = makeMesh(`repulsor_pad_${tag}`, repulsorBezelGeo, matTrim);
        bezel.position.set(0, L.groundClearance - 0.018 * S, zPos);
        const core = makeMesh(`repulsor_core_${tag}`, repulsorCoreGeo, matGlow, false);
        core.position.set(0, L.groundClearance - 0.026 * S, zPos);
        chassisPivot.add(bezel, core);
    }
    repulsorBezelGeo.dispose();
    repulsorCoreGeo.dispose();

    const nozzleGeo = makeLatheProfile([
        [0, 0], [L.rThruster * 0.85, 0], [L.rThruster * 1.12, 0.10 * S],
        [L.rThruster * 1.06, 0.28 * S], [L.rThruster * 0.94, 0.34 * S],
        [L.rThruster * 0.78, 0.32 * S], [L.rThruster * 0.66, 0.14 * S], [0, 0.14 * S]
    ], 14);
    nozzleGeo.rotateX(-Math.PI * 0.5);
    const coreConeGeo = makeLatheProfile([
        [0, 0], [L.rThruster * 0.62, 0.04 * S], [L.rThruster * 0.54, 0.18 * S], [0, 0.22 * S]
    ], 12);
    coreConeGeo.rotateX(-Math.PI * 0.5);
    const ringGeo = new THREE.TorusGeometry(L.rThruster * 1.04, 0.020 * S, 6, 16);

    for (const [idx, side] of ['l', 'r'].entries()) {
        const sgn = side === 'l' ? 1 : -1;
        const tPivot = markNamedPart(mountPivotAtLocal(`thruster_${side}_pivot`, chassisPivot, [sgn * L.thrusterX, L.thrusterY, L.thrusterZ], {
            role: 'thruster_vector', axes: ['x'], limitsDeg: { x: [-40, 20] }
        }));
        const nozzle = makeMesh(`thruster_nozzle_${side}`, nozzleGeo, matChrome);
        const core = makeMesh(`thruster_core_${side}`, coreConeGeo, matGlow, false);
        core.position.set(0, 0, -0.06 * S);
        const collar = makeMesh(`thruster_ring_${side}`, ringGeo, matTrim);
        collar.position.set(0, 0, -0.14 * S);
        tPivot.add(nozzle, core, collar);
        addSocket(`thruster_fx_${idx + 1}`, tPivot, [0, 0, -0.34 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    nozzleGeo.dispose();
    coreConeGeo.dispose();
    ringGeo.dispose();

    const sharkFinGeo = makeLoftSurface(
        [[0, 0, 0], [0, 0.13 * S, -0.06 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.26 * S },
            { t: 1, profile: 'airfoil', thickness: 0.016 * S, chord: 0.10 * S }
        ],
        { tubularSeg: 4, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const sharkFin = makeMesh('roof_sharkfin_antenna', sharkFinGeo, matTrim);
    sharkFin.position.set(0, L.roofY - 0.01 * S, -0.68 * S);
    chassisPivot.add(sharkFin);
    sharkFinGeo.dispose();

    const commsBase = makeMesh('asym_comms_base', makeRoundedBox(0.08 * S, 0.05 * S, 0.14 * S, 0.012 * S, 1, 2.4), matTrim);
    commsBase.position.set(-L.width * 0.28, L.roofY + 0.015 * S, -0.74 * S);
    const commsMast = makeStrutBetween('asym_comms_mast', [-L.width * 0.28, L.roofY + 0.02 * S, -0.74 * S], [-L.width * 0.31, L.roofY + 0.34 * S, -0.80 * S], [0.016 * S, 0.009 * S], matChrome, { parent: chassisPivot });
    const commsTip = makeMesh('asym_comms_beacon', new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow, false);
    commsTip.position.set(-L.width * 0.31, L.roofY + 0.34 * S, -0.80 * S);
    const lidarProbe = makeMesh('asym_lidar_probe_l', makeRoundedBox(0.055 * S, 0.045 * S, 0.16 * S, 0.010 * S, 1, 2.4), matChrome);
    lidarProbe.position.set(0.76 * S, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.02 * S);
    chassisPivot.add(commsBase, commsTip, lidarProbe);

    if (hasAeroWings) {
        const spoilerBar = makeMesh('rear_spoiler_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.tailFinX * 2 + 0.08 * S, 0.055 * S, 0.26 * S, 0.014 * S, 2, smooth)), matBody);
        spoilerBar.position.set(0, L.beltlineY + 0.42 * S, L.tailFinZ - 0.18 * S);
        chassisPivot.add(spoilerBar);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const rootX = sgn * (L.width * 0.5 - 0.05 * S);
            const tipX = sgn * (L.width * 0.5 + L.wingSpanEach);

            const fairing = makeMesh(`wing_root_fairing_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.88 * S, 0.03 * S, 2, smooth)), matTrim);
            fairing.position.set(sgn * (L.width * 0.5 - 0.02 * S), L.wingRootY, L.wingRootZ);

            const wingGeo = makeLoftSurface(
                [
                    [rootX, L.wingRootY, L.wingRootZ],
                    [rootX + sgn * L.wingSpanEach * 0.52, L.wingRootY + 0.06 * S, L.wingRootZ - 0.22 * S],
                    [tipX, L.wingRootY + 0.14 * S, L.wingRootZ - 0.48 * S]
                ],
                [
                    { t: 0, profile: 'airfoil', thickness: 0.11 * S, chord: 0.82 * S },
                    { t: 0.52, profile: 'airfoil', thickness: 0.075 * S, chord: 0.58 * S },
                    { t: 1, profile: 'airfoil', thickness: 0.048 * S, chord: 0.34 * S }
                ],
                { tubularSeg: 8, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side }
            );
            const wingMesh = makeMesh(`aero_wing_${side}`, wingGeo, matBody);
            wingGeo.dispose();

            const tipPod = makeMesh(`wingtip_pod_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.11 * S, 0.48 * S, 0.022 * S, 2, smooth)), matTrim);
            tipPod.position.set(tipX, L.wingRootY + 0.14 * S, L.wingRootZ - 0.46 * S);

            const navLight = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.04 * S, 0.045 * S, 0.14 * S, 0.01 * S, 1, 2.5), side === 'l' ? matTailLight : matNavGreen, false);
            navLight.position.set(tipX + sgn * 0.038 * S, L.wingRootY + 0.14 * S, L.wingRootZ - 0.36 * S);

            const ailPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, chassisPivot, [rootX + sgn * L.wingSpanEach * 0.55, L.wingRootY + 0.07 * S, L.wingRootZ - 0.50 * S], {
                role: 'control_surface', axes: ['x'], limitsDeg: { x: [-25, 25] }
            }));
            const ailBlade = makeMesh(`aileron_blade_${side}`, makeRoundedBox(L.wingSpanEach * 0.48, 0.034 * S, 0.14 * S, 0.008 * S, 1, 2.4), matTrim);
            ailBlade.position.set(0, 0, -0.06 * S);
            ailPivot.add(ailBlade);

            const finGeo = makeLoftSurface(
                [
                    [sgn * L.tailFinX, L.beltlineY - 0.06 * S, L.tailFinZ],
                    [sgn * (L.tailFinX + 0.08 * S), L.beltlineY + 0.48 * S, L.tailFinZ - 0.22 * S]
                ],
                [
                    { t: 0, profile: 'airfoil', thickness: 0.065 * S, chord: 0.58 * S },
                    { t: 1, profile: 'airfoil', thickness: 0.038 * S, chord: 0.30 * S }
                ],
                { tubularSeg: 5, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
            );
            const finMesh = makeMesh(`tail_fin_${side}`, finGeo, matBody);
            finGeo.dispose();

            chassisPivot.add(fairing, wingMesh, tipPod, navLight, finMesh);

            addCollider({
                name: `col_wing_${side}`, type: 'box', parentNode: chassisPivot,
                center: [rootX + sgn * L.wingSpanEach * 0.5, L.wingRootY + 0.07 * S, L.wingRootZ - 0.24 * S],
                rot: [0, sgn * 0.34, sgn * 0.08],
                halfExtents: [L.wingSpanEach * 0.52, 0.08 * S, 0.32 * S],
                layer: 'vehicle'
            });
        }
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.040 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const hoverRingGeo = new THREE.TorusGeometry(L.rWheel + 0.076 * S, 0.016 * S, 6, 14, Math.PI);
    hoverRingGeo.rotateY(Math.PI * 0.5);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
            const archGlow = makeMesh(`hover_arch_glow_${axleTag}${side}`, hoverRingGeo, matGlow, false);
            archGlow.position.set(sgn * (L.width * 0.5 + 0.022 * S), L.rWheel, zPos);
            chassisPivot.add(flare, archGlow);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();
    hoverRingGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_aero_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    const metrics = {
        wheelRadius: Number(L.rWheel.toFixed(4)),
        wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
    };
    if (hasAeroWings) metrics.wingSpan = Number((L.width + L.wingSpanEach * 2).toFixed(4));

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: metrics
    });
}