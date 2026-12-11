// Asset: overgrown_rusted_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Hero-Stylized Abandoned Sedan

export const meta = {
    id: 'overgrown_rusted_car',
    name: 'Overgrown Rusted Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'cover_prop'],
    sceneTags: ['vehicle', 'car', 'rusted', 'overgrown', 'abandoned', 'post_apocalyptic', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oxidized_teal', options: ['oxidized_teal', 'barn_rust', 'sunbleached_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.92, min: 3.6, max: 4.24, step: 0.16 },
        overgrowthLevel: { type: 'select', group: 'structure', default: 'lush', options: ['stripped', 'moderate', 'lush'] },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lush Relict', values: { colorway: 'oxidized_teal', accentColor: '', chassisLength: 3.92, overgrowthLevel: 'lush', openAmount: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Shell', values: { colorway: 'barn_rust', accentColor: '', chassisLength: 3.6, overgrowthLevel: 'stripped', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Overgrown Wreck Open', values: { colorway: 'oxidized_teal', accentColor: '', chassisLength: 4.24, overgrowthLevel: 'lush', openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Flickering Hazard Night', values: { colorway: 'sunbleached_ochre', accentColor: '#FF9E2C', chassisLength: 3.92, overgrowthLevel: 'moderate', openAmount: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Barn Rust Creeping', values: { colorway: 'barn_rust', accentColor: '#6EEB83', chassisLength: 4.08, overgrowthLevel: 'lush', openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rusted_highway_barricade', 'overgrown_streetlamp_post', 'scavenger_utility_pickup', 'abandoned_gas_pump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeSmoothBlob, makeTaperedTube, makeBranchingTree,
        makeFoliageAlphaTexture, makeFoliageCanopyCards, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oxidized_teal', 'barn_rust', 'sunbleached_ochre'], 'oxidized_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.6, 4.24, 3.92);
    const overgrowthLevel = pick(options.overgrowthLevel, ['stripped', 'moderate', 'lush'], 'lush');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, overgrowthLevel, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oxidized_teal: { body: '#5B8480', rust: '#8B4223', trim: '#2B2D30', rim: '#78665A', moss: '#4A7A3A', leafBase: '#3A6B30', leafTip: '#74A848', light: '#FF9E2C', plate: '#D8CFAF' },
        barn_rust: { body: '#8C433B', rust: '#6F311A', trim: '#252629', rim: '#6C5D53', moss: '#3E6B35', leafBase: '#2E5929', leafTip: '#649442', light: '#FFB347', plate: '#CFC3A6' },
        sunbleached_ochre: { body: '#B5965E', rust: '#944825', trim: '#2F2C29', rim: '#847464', moss: '#5A7E3E', leafBase: '#496E32', leafTip: '#89AC52', light: '#FF9E2C', plate: '#DFD4B8' }
    };
    const pal = PALETTES[colorway] || PALETTES.oxidized_teal;
    const lightHex = resolveHex(accentColor, pal.light);

    const hasVines = overgrowthLevel === 'moderate' || overgrowthLevel === 'lush';
    const hasSaplingAndRack = overgrowthLevel === 'lush';

    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL: chassisLength * 0.5 * S,
        width: 1.92 * S,
        halfW: 0.96 * S,
        groundClearance: 0.20 * S,
        beltlineY: 0.88 * S,
        roofY: 1.60 * S,
        rWheel: 0.39 * S,
        tireW: 0.29 * S,
        frontAxleZ: chassisLength * 0.31 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 0.84 * S,
        doorFrontZ: 0.62 * S,
        doorRearZ: -0.28 * S,
        hasVines,
        hasSaplingAndRack
    });

    const matBody = makeMat('mat_car_body', 'primary_surface', {
        color: pal.body, roughness: 0.76, metalness: 0.14,
        weathering: 'worn', microTexture: true, microKind: 'panel_lines', normalScale: 0.65
    });
    const matRust = makeMat('mat_rust_heavy', 'secondary_trim', {
        color: pal.rust, roughness: 0.90, metalness: 0.16,
        weathering: 'worn', microTexture: true, microKind: 'stone', normalScale: 0.85
    });
    const matTrim = makeMat('mat_car_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.05,
        weathering: 'worn', microTexture: true, microKind: 'rubber'
    });
    const matTire = makeMat('mat_car_tire', 'secondary_trim', {
        color: '#222428', roughness: 0.90, metalness: 0.02,
        weathering: 'worn', microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_car_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.44, metalness: 0.54, hdrMetalness: 0.80,
        weathering: 'worn', aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_car_rotor', 'metal_hardware', {
        color: '#6C4A3A', roughness: 0.56, metalness: 0.48, hdrMetalness: 0.72, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_car_caliper', 'metal_hardware', {
        color: '#5B3426', roughness: 0.62, metalness: 0.32, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_chrome_pitted', 'metal_hardware', {
        color: '#AEB4BA', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matGlass = makeMat('mat_car_glass', 'glass_clear', {
        color: '#7EA5AC', roughness: 0.24, metalness: 0.12,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matMoss = makeMat('mat_moss_pad', 'organic_skin', {
        color: pal.moss, roughness: 0.88, metalness: 0.0,
        microTexture: true, microKind: 'cloth', normalScale: 0.75
    });
    const matVine = makeMat('mat_vine_bark', 'wood_natural', {
        color: '#5A412A', roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'bark', normalScale: 0.80
    });
    const foliageTex = makeFoliageAlphaTexture('oak_cluster', {
        size: 256, seed: 47, baseColor: pal.leafBase, tipColor: pal.leafTip
    });
    const matFoliage = makeMat('mat_foliage_cards', 'cloth_accent', {
        color: '#FFFFFF', map: foliageTex, alphaTest: 0.35,
        roughness: 0.74, metalness: 0.0, side: THREE.DoubleSide
    });
    const matJerrycan = makeMat('mat_jerrycan', 'cloth_accent', {
        color: '#8E322C', roughness: 0.66, metalness: 0.18, weathering: 'worn'
    });
    const matHeadlight = makeMat('mat_car_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.12,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_car_taillight', 'emissive_core', {
        color: '#D9343A', roughness: 0.16, metalness: 0.05,
        emissive: '#D9343A', emissiveIntensity: nightMode ? 1.25 : 0.10,
        dayEmissive: '#D9343A', dayEmissiveIntensity: 0.10,
        nightEmissive: '#D9343A', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });
    const matDeadLens = makeMat('mat_dead_lens', 'glass_clear', {
        color: '#4B4A45', roughness: 0.32, metalness: 0.15
    });

    const plateDecalMat = makeCanvasDecal('decal_license_plate', (ctx, w, h) => {
        ctx.fillStyle = pal.plate;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E361E';
        ctx.lineWidth = 18;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = 'rgba(139, 66, 35, 0.38)';
        ctx.beginPath();
        ctx.arc(w * 0.16, h * 0.25, 58, 0, Math.PI * 2);
        ctx.arc(w * 0.84, h * 0.78, 72, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2B3036';
        ctx.font = 'bold 104px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RST-74', w * 0.5, h * 0.54, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.82, metalness: 0.12, transparent: false });

    const doorBadgeMat = makeCanvasDecal('decal_door_patina', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(139, 66, 35, 0.72)';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.62, w * 0.42, h * 0.26, -0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(235, 224, 196, 0.76)';
        ctx.fillRect(w * 0.08, h * 0.44, w * 0.84, h * 0.12);
        ctx.fillStyle = 'rgba(65, 92, 48, 0.68)';
        ctx.beginPath();
        ctx.arc(w * 0.26, h * 0.72, 54, 0, Math.PI * 2);
        ctx.arc(w * 0.74, h * 0.68, 42, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(42, 36, 32, 0.82)';
        ctx.font = 'bold 76px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('74', w * 0.5, h * 0.50, w * 0.5);
    }, { width: 512, height: 512, roughness: 0.86, metalness: 0.08, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oxidized_teal;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_car_body) matByName.mat_car_body.color.set(p.body);
        if (matByName.mat_rust_heavy) matByName.mat_rust_heavy.color.set(p.rust);
        if (matByName.mat_car_rim) matByName.mat_car_rim.color.set(p.rim);
        if (matByName.mat_moss_pad) matByName.mat_moss_pad.color.set(p.moss);
        if (matByName.mat_car_light) {
            matByName.mat_car_light.color.set(lx);
            setDayEmissive(matByName.mat_car_light, lx, 0.12);
            setNightEmissive(matByName.mat_car_light, lx, 1.45);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.09 * S, trunkSlopeDrop: 0.06 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('car_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.14 * S, 0.22 * S, 0.024 * S, 2, 2.5)), matChrome);
    frontBumper.position.set(0, L.groundClearance + 0.09 * S, L.halfL - 0.02 * S);
    frontBumper.rotation.z = 0.025;
    const frontValance = makeMesh('front_valance', makeRoundedBox(L.width * 0.94, 0.08 * S, 0.18 * S, 0.014 * S, 2, 2.5), matRust);
    frontValance.position.set(0, L.groundClearance + 0.02 * S, L.halfL - 0.06 * S);

    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.56, 0.22 * S, 0.08 * S, 0.024 * S, 0.044 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.30 * S, L.halfL - 0.015 * S);
    chassisPivot.add(frontBumper, frontValance, grille);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.width * 0.50, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.4), i === 1 ? matRust : matChrome);
        slat.position.set(0, L.groundClearance + (0.24 + i * 0.06) * S, L.halfL + 0.012 * S);
        if (i === 1) slat.rotation.z = -0.045;
        chassisPivot.add(slat);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const overF = makeMesh(`bumper_overrider_f_${tag}`, makeRoundedBox(0.085 * S, 0.19 * S, 0.09 * S, 0.014 * S, 1, 2.4), matChrome);
        overF.position.set(sgn * 0.44 * S, L.groundClearance + 0.12 * S, L.halfL + 0.065 * S);
        const overR = makeMesh(`bumper_overrider_r_${tag}`, makeRoundedBox(0.085 * S, 0.17 * S, 0.08 * S, 0.014 * S, 1, 2.4), matRust);
        overR.position.set(sgn * 0.48 * S, L.groundClearance + 0.13 * S, -L.halfL - 0.06 * S);
        chassisPivot.add(overF, overR);
    }

    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.0, 0.14 * S, 0.20 * S, 0.022 * S, 2, 2.5)), matChrome);
    rearBumper.position.set(0, L.groundClearance + 0.10 * S, -L.halfL + 0.01 * S);
    rearBumper.rotation.z = -0.02;
    const rearPlateBack = makeMesh('rear_license_plate_backing', makeRoundedBox(0.42 * S, 0.20 * S, 0.03 * S, 0.006 * S, 1, 2.4), matTrim);
    rearPlateBack.position.set(0, L.groundClearance + 0.34 * S, -L.halfL - 0.005 * S);
    chassisPivot.add(rearBumper, rearPlateBack);
    mountSurfaceDecal('rear_license_plate_decal', rearPlateBack, plateDecalMat, [0.38 * S, 0.18 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.044 * S, 0.02 * S], [0.044 * S, 0.18 * S], [0.034 * S, 0.18 * S], [0, 0.16 * S]
    ], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, sgn > 0 ? matRust : matChrome);
        pipe.position.set(sgn * 0.54 * S, L.groundClearance + 0.04 * S, -L.halfL - 0.05 * S);
        if (sgn > 0) pipe.rotation.x = 0.09;
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    const hoodLouver = makeMesh('hood_rusted_louver', makeRecessedPanel(0.56 * S, 0.06 * S, 0.34 * S, 0.03 * S, 0.028 * S, 0.008 * S, { upAxis: '+y' }), matRust);
    hoodLouver.position.set(-0.24 * S, L.beltlineY - 0.028 * S, L.halfL * 0.58);
    hoodLouver.rotation.x = 0.06;
    const trunkLip = makeMesh('trunk_rusted_trim', makeRoundedBox(L.width * 0.72, 0.045 * S, 0.08 * S, 0.012 * S, 1, 2.4), matRust);
    trunkLip.position.set(0, L.beltlineY - 0.05 * S, -L.halfL + 0.07 * S);
    chassisPivot.add(hoodLouver, trunkLip);

    const gh = buildVehicleGreenhouse('car_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY, cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.37,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.22 * S, rearBotZ: -1.16 * S, rearTopZ: -0.82 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const sideOpen = side === 'l' ? openAmount : Math.max(0, openAmount * 0.55);
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY, bodyHalfW: L.halfW, openAmount: sideOpen
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: side === 'l' ? matBody : matRust, trim: matTrim, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`door_patina_${side}`, door.outerPanel, doorBadgeMat, [0.46 * S, 0.36 * S], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: door.doorHost
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.22 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.18 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), sgn > 0 ? matChrome : matRust);
        hlBezel.position.set(sgn * 0.64 * S, hlY, L.halfL - 0.012 * S);
        if (sgn < 0) hlBezel.rotation.z = -0.09;
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.11 * S, 0.026 * S, 0.012 * S, 1, 2.6), sgn > 0 ? matHeadlight : matDeadLens, false);
        hlLens.position.set(sgn * 0.64 * S, hlY, L.halfL + 0.015 * S);
        if (sgn < 0) hlLens.rotation.z = -0.09;

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.34 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.62 * S, L.beltlineY - 0.17 * S, -L.halfL + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.26 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), sgn < 0 ? matTailLight : matDeadLens, false);
        tlLens.position.set(sgn * 0.62 * S, L.beltlineY - 0.17 * S, -L.halfL - 0.015 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    const antennaBase = makeMesh('fender_antenna_base', makeRoundedBox(0.06 * S, 0.04 * S, 0.06 * S, 0.01 * S, 1, 2.4), matRust);
    antennaBase.position.set(-L.halfW + 0.10 * S, L.beltlineY - 0.02 * S, L.doorFrontZ + 0.24 * S);
    const antennaWhip = makeMesh('fender_antenna_whip', makeTaperedTube([
        [-L.halfW + 0.10 * S, L.beltlineY - 0.02 * S, L.doorFrontZ + 0.24 * S],
        [-L.halfW + 0.08 * S, L.beltlineY + 0.34 * S, L.doorFrontZ + 0.14 * S],
        [-L.halfW - 0.04 * S, L.beltlineY + 0.64 * S, L.doorFrontZ - 0.06 * S]
    ], [0.010 * S, 0.006 * S, 0.003 * S], 10, 6), matChrome);
    chassisPivot.add(antennaBase, antennaWhip);

    const rustBlisterSpecs = [
        { name: 'rust_patch_hood_l', pos: [0.36 * S, L.beltlineY - 0.045 * S, L.halfL * 0.66], scale: [0.34, 0.035, 0.26], rot: [0.06, 0.2, 0] },
        { name: 'rust_patch_roof_r', pos: [-0.28 * S, L.roofY - 0.008 * S, -0.44 * S], scale: [0.30, 0.032, 0.34], rot: [0, -0.3, 0] },
        { name: 'rust_patch_quarter_l', pos: [L.halfW - 0.01 * S, L.beltlineY - 0.24 * S, -L.halfL * 0.68], scale: [0.035, 0.20, 0.36], rot: [0, 0, 0] },
        { name: 'rust_patch_trunk_c', pos: [0.16 * S, L.beltlineY - 0.055 * S, -L.halfL * 0.80], scale: [0.38, 0.034, 0.22], rot: [-0.05, 0.15, 0] }
    ];
    for (const rp of rustBlisterSpecs) {
        const blob = makeMesh(rp.name, makeSmoothBlob(1.0 * S, {
            wSeg: 10, hSeg: 8, amp: 0.18, freq: 2.6,
            scaleX: rp.scale[0], scaleY: rp.scale[1], scaleZ: rp.scale[2], seed: Math.floor(rand() * 900) + 11
        }), matRust);
        blob.position.set(rp.pos[0], rp.pos[1], rp.pos[2]);
        blob.rotation.set(rp.rot[0], rp.rot[1], rp.rot[2]);
        chassisPivot.add(blob);
    }

    const baseMossSpecs = [
        { name: 'moss_cowl_l', pos: [0.42 * S, L.beltlineY + 0.01 * S, L.doorFrontZ + 0.08 * S], scale: [0.24, 0.075, 0.16] },
        { name: 'moss_sill_r', pos: [-L.halfW + 0.02 * S, L.groundClearance + 0.07 * S, 0.06 * S], scale: [0.09, 0.065, 0.32] }
    ];
    for (const ms of baseMossSpecs) {
        const mPad = makeMesh(ms.name, makeSmoothBlob(1.0 * S, {
            wSeg: 10, hSeg: 8, amp: 0.24, freq: 3.1,
            scaleX: ms.scale[0], scaleY: ms.scale[1], scaleZ: ms.scale[2], seed: Math.floor(rand() * 900) + 31
        }), matMoss);
        mPad.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
        chassisPivot.add(mPad);
    }

    if (L.hasVines) {
        const extraMossSpecs = [
            { name: 'moss_hood_edge', pos: [0.22 * S, L.beltlineY - 0.02 * S, L.halfL * 0.78], scale: [0.28, 0.075, 0.22] },
            { name: 'moss_roof_front', pos: [0.24 * S, L.roofY + 0.015 * S, 0.06 * S], scale: [0.30, 0.085, 0.24] },
            { name: 'moss_trunk_r', pos: [-0.36 * S, L.beltlineY - 0.025 * S, -L.halfL * 0.74], scale: [0.26, 0.08, 0.24] },
            { name: 'moss_bumper_fl', pos: [0.58 * S, L.groundClearance + 0.16 * S, L.halfL + 0.02 * S], scale: [0.18, 0.065, 0.11] }
        ];
        for (const ms of extraMossSpecs) {
            const mPad = makeMesh(ms.name, makeSmoothBlob(1.0 * S, {
                wSeg: 10, hSeg: 8, amp: 0.26, freq: 3.2,
                scaleX: ms.scale[0], scaleY: ms.scale[1], scaleZ: ms.scale[2], seed: Math.floor(rand() * 900) + 51
            }), matMoss);
            mPad.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
            chassisPivot.add(mPad);
        }

        const vinePaths = [
            {
                name: 'vine_hood_to_roof_l',
                pts: [
                    [0.64 * S, L.groundClearance + 0.10 * S, L.halfL - 0.02 * S],
                    [0.62 * S, L.beltlineY - 0.03 * S, L.halfL * 0.80],
                    [0.44 * S, L.beltlineY + 0.01 * S, L.doorFrontZ + 0.18 * S],
                    [0.72 * S, L.beltlineY + 0.34 * S, 0.42 * S],
                    [0.54 * S, L.roofY + 0.02 * S, 0.14 * S],
                    [0.14 * S, L.roofY + 0.03 * S, -0.34 * S]
                ],
                radii: [0.026 * S, 0.022 * S, 0.019 * S, 0.016 * S, 0.014 * S, 0.008 * S]
            },
            {
                name: 'vine_trunk_to_roof_r',
                pts: [
                    [-0.58 * S, L.groundClearance + 0.10 * S, -L.halfL + 0.02 * S],
                    [-0.54 * S, L.beltlineY - 0.02 * S, -L.halfL * 0.78],
                    [-0.64 * S, L.beltlineY + 0.28 * S, -1.02 * S],
                    [-0.48 * S, L.roofY + 0.02 * S, -0.74 * S],
                    [-0.12 * S, L.roofY + 0.03 * S, -0.42 * S]
                ],
                radii: [0.024 * S, 0.020 * S, 0.017 * S, 0.013 * S, 0.007 * S]
            },
            {
                name: 'vine_rocker_sill_l',
                pts: [
                    [L.halfW - 0.02 * S, L.groundClearance + 0.06 * S, L.frontAxleZ - 0.44 * S],
                    [L.halfW + 0.01 * S, L.groundClearance + 0.10 * S, 0.12 * S],
                    [L.halfW - 0.01 * S, L.groundClearance + 0.08 * S, L.rearAxleZ + 0.46 * S]
                ],
                radii: [0.020 * S, 0.016 * S, 0.009 * S]
            }
        ];
        const vineLeafTips = [];
        for (const vp of vinePaths) {
            const vMesh = makeMesh(vp.name, makeTaperedTube(vp.pts, vp.radii, 14, 6), matVine);
            chassisPivot.add(vMesh);
            for (let i = 1; i < vp.pts.length; i++) {
                vineLeafTips.push({ pos: vp.pts[i], radius: 0.16 * S });
            }
        }
        const vineLeaves = makeFoliageCanopyCards('vine_foliage_cards', vineLeafTips, matFoliage, {
            cardsPerTip: 2, cardScale: 0.24 * S, skyNormalMix: 0.65, seed: 83
        });
        chassisPivot.add(vineLeaves);

        const weedSpecs = [
            { name: 'weed_clump_fl', pos: [0.76 * S, 0.0, L.halfL + 0.05 * S] },
            { name: 'weed_clump_rr', pos: [-0.74 * S, 0.0, -L.halfL - 0.04 * S] }
        ];
        for (const wd of weedSpecs) {
            const clump = makeGroundFoliageClump(wd.name, matMoss, {
                blades: 6, width: 0.22 * S, height: 0.26 * S, tiltDeg: 28
            });
            clump.position.set(wd.pos[0], wd.pos[1], wd.pos[2]);
            chassisPivot.add(clump);
        }
    }

    if (L.hasSaplingAndRack) {
        const rackY = L.roofY + 0.065 * S;
        const rackW = L.width * 0.66;
        const rackLen = 0.92 * S;
        const rackZ = -0.30 * S;
        for (const sgn of [-1, 1]) {
            const rail = makeMesh(`roof_rack_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.032 * S, rackLen, 0.008 * S, 1, 2.4), matRust);
            rail.position.set(sgn * rackW * 0.5, rackY, rackZ);
            chassisPivot.add(rail);
            for (const fz of [-0.34 * S, 0.34 * S]) {
                const foot = makeMesh(`roof_rack_foot_${sgn > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'r'}`, makeRoundedBox(0.036 * S, 0.08 * S, 0.045 * S, 0.008 * S, 1, 2.4), matTrim);
                foot.position.set(sgn * rackW * 0.5, L.roofY + 0.025 * S, rackZ + fz);
                chassisPivot.add(foot);
            }
        }
        for (let i = 0; i < 3; i++) {
            const bar = makeMesh(`roof_rack_bar_${i}`, makeRoundedBox(rackW + 0.02 * S, 0.026 * S, 0.032 * S, 0.006 * S, 1, 2.4), matRust);
            bar.position.set(0, rackY - 0.012 * S, rackZ + (-0.34 + i * 0.34) * S);
            chassisPivot.add(bar);
        }

        const jerry = makeMesh('roof_rusted_jerrycan', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.14 * S, 0.38 * S, 0.022 * S, 2, 2.4)), matJerrycan);
        jerry.position.set(-0.24 * S, rackY + 0.068 * S, rackZ - 0.12 * S);
        jerry.rotation.y = 0.22;
        const jerryCap = makeMesh('roof_jerrycan_cap', makeRoundedBox(0.055 * S, 0.04 * S, 0.055 * S, 0.008 * S, 1, 2.4), matChrome);
        jerryCap.position.set(-0.22 * S, rackY + 0.135 * S, rackZ + 0.04 * S);
        chassisPivot.add(jerry, jerryCap);

        const spareTire = makeMesh('roof_spare_tire', new THREE.TorusGeometry(0.24 * S, 0.095 * S, 8, 16), matTire);
        spareTire.rotation.x = Math.PI * 0.5;
        spareTire.position.set(0.22 * S, rackY + 0.085 * S, rackZ + 0.06 * S);
        chassisPivot.add(spareTire);

        const sapling = makeBranchingTree('hood_overgrowth_sapling', matVine, {
            trunkHeight: 0.62 * S, baseRadius: 0.044 * S, rootFlare: 1.45,
            branchCount: 3, subBranches: 1, lean: 0.12, seed: 204
        });
        sapling.group.position.set(-0.24 * S, L.beltlineY - 0.05 * S, L.halfL * 0.58);
        const saplingCanopy = makeFoliageCanopyCards('hood_sapling_canopy', sapling.branchTips, matFoliage, {
            cardsPerTip: 3, cardScale: 0.26 * S, skyNormalMix: 0.72, canopyCenter: sapling.canopyCenter, seed: 205
        });
        sapling.group.add(saplingCanopy);
        chassisPivot.add(sapling.group);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.038 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matRust, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, (axleTag === 'r' && side === 'l') ? matRust : matTrim);
            flare.position.set(sgn * (L.halfW + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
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

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('roof_cargo', chassisPivot, [0, L.roofY + 0.06 * S, -0.30 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addAutoCollider(chassisPivot, { name: 'col_car_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}