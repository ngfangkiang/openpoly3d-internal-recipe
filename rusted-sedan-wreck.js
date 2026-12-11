// Asset: rusted_sedan_wreck | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Stylized Hero Salvage Sedan

export const meta = {
    id: 'rusted_sedan_wreck',
    name: 'Rusted Sedan Wreck',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'salvageable_wreck'],
    sceneTags: ['vehicle', 'sedan', 'wreck', 'rusted', 'post_apocalyptic', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunbaked_ochre', options: ['sunbaked_ochre', 'oxidized_teal', 'charred_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.08, min: 3.76, max: 4.32, step: 0.04 },
        hasRoofRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Wasteland Sedan',
            values: { colorway: 'sunbaked_ochre', accentColor: '', chassisLength: 4.08, hasRoofRack: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stripped Compact',
            values: { colorway: 'oxidized_teal', accentColor: '', chassisLength: 3.76, hasRoofRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Salvaged Cruiser Open',
            values: { colorway: 'sunbaked_ochre', accentColor: '', chassisLength: 4.32, hasRoofRack: true, openAmount: 0.85, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Hazard Wreck',
            values: { colorway: 'charred_ash', accentColor: '#FF9E2C', chassisLength: 3.92, hasRoofRack: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Hull Open',
            values: { colorway: 'oxidized_teal', accentColor: '#FFBE0B', chassisLength: 4.20, hasRoofRack: false, openAmount: 0.65, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['scrapyard_pickup_wreck', 'rusted_fuel_tanker', 'post_apoc_road_barricade', 'wasteland_scavenger_buggy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunbaked_ochre', 'oxidized_teal', 'charred_ash'], 'sunbaked_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.76, 4.32, 4.08);
    const hasRoofRack = options.hasRoofRack !== undefined ? Boolean(options.hasRoofRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofRack, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunbaked_ochre: { body: '#A86A3E', rust: '#7A381E', trim: '#2C3038', rim: '#8C8E92', stripe: '#E2C285', light: '#FF9E2C', can: '#9E3B33' },
        oxidized_teal: { body: '#4D7370', rust: '#824224', trim: '#282E34', rim: '#868D94', stripe: '#D6C6A5', light: '#FFBE0B', can: '#8F4E2A' },
        charred_ash: { body: '#4A4E54', rust: '#6B3420', trim: '#20242A', rim: '#767B82', stripe: '#C28A4B', light: '#FF9E2C', can: '#7D322C' }
    };
    const pal = PALETTES[colorway] || PALETTES.sunbaked_ochre;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.90 * S,
        groundClearance: 0.20 * S,
        beltlineY: 0.86 * S,
        roofY: 1.58 * S,
        rWheel: 0.38 * S,
        tireW: 0.28 * S,
        frontAxleZ: chassisLength * 0.305 * S,
        rearAxleZ: -chassisLength * 0.305 * S,
        trackHalfW: 0.83 * S,
        doorFrontZ: 0.62 * S,
        doorRearZ: -0.28 * S,
        rearBotZ: -1.16 * S,
        rearTopZ: -0.82 * S,
        hoodHingeZ: 0.66 * S,
        trunkHingeZ: -1.20 * S,
        rSpare: 0.28 * S,
        hasRoofRack
    });

    const matBody = makeMat('mat_wreck_body', 'primary_surface', {
        color: pal.body, roughness: 0.72, metalness: 0.12, hdrMetalness: 0.28,
        weathering: 'worn', microKind: 'panel_lines'
    });
    const matRust = makeMat('mat_wreck_rust', 'secondary_trim', {
        color: pal.rust, roughness: 0.90, metalness: 0.08,
        weathering: 'worn', microKind: 'stone'
    });
    const matTrim = makeMat('mat_wreck_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.14,
        weathering: 'worn', microKind: 'metal'
    });
    const matTire = makeMat('mat_wreck_tire', 'secondary_trim', {
        color: '#23262C', roughness: 0.90, metalness: 0.02,
        microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_wreck_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.80,
        weathering: 'worn', aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_wreck_rotor', 'metal_hardware', {
        color: '#68493A', roughness: 0.62, metalness: 0.42, hdrMetalness: 0.68,
        aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_wreck_caliper', 'secondary_trim', {
        color: '#8C3B2B', roughness: 0.56, metalness: 0.25,
        aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_wreck_chrome', 'metal_hardware', {
        color: '#AEB6BF', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        weathering: 'subtle'
    });
    const matGlass = makeMat('mat_wreck_glass', 'glass_clear', {
        color: '#7E9DA6', roughness: 0.16, metalness: 0.12,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_wreck_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.18,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_wreck_taillight', 'emissive_core', {
        color: '#E63946', roughness: 0.16, metalness: 0.05,
        emissive: '#E63946', emissiveIntensity: nightMode ? 1.25 : 0.16,
        dayEmissive: '#E63946', dayEmissiveIntensity: 0.16,
        nightEmissive: '#E63946', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });
    const matCloth = makeMat('mat_wreck_cloth', 'cloth_accent', {
        color: '#8C7A5B', roughness: 0.86, metalness: 0.02, microKind: 'cloth'
    });
    const matCan = makeMat('mat_wreck_jerrycan', 'primary_surface', {
        color: pal.can, roughness: 0.54, metalness: 0.18, weathering: 'worn'
    });

    const matDecalPlate = makeCanvasDecal('mat_decal_plate', (ctx, w, h) => {
        ctx.fillStyle = '#D8C79B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5B3420';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#7A381E';
        ctx.fillRect(0, 0, 74, 62);
        ctx.fillRect(w - 86, h - 54, 86, 54);
        ctx.fillStyle = '#2B2F36';
        ctx.font = 'bold 116px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WST-404', w * 0.5, h * 0.54, w - 64);
        ctx.fillStyle = '#4B3626';
        ctx.beginPath();
        ctx.arc(54, 42, 10, 0, Math.PI * 2);
        ctx.arc(w - 54, 42, 10, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.12 });

    const matDecalHood = makeCanvasDecal('mat_decal_hood', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(122, 56, 30, 0.78)';
        ctx.fillRect(28, 36, w - 56, 46);
        ctx.fillStyle = 'rgba(226, 194, 133, 0.82)';
        ctx.fillRect(28, 96, w - 56, 18);
        ctx.font = 'bold 118px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = 'rgba(235, 218, 184, 0.78)';
        ctx.fillText('07', w * 0.5, h * 0.68, w - 96);
    }, { width: 512, height: 256, roughness: 0.84, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunbaked_ochre;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_wreck_body) matByName.mat_wreck_body.color.set(p.body);
        if (matByName.mat_wreck_rust) matByName.mat_wreck_rust.color.set(p.rust);
        if (matByName.mat_wreck_rim) matByName.mat_wreck_rim.color.set(p.rim);
        if (matByName.mat_wreck_jerrycan) matByName.mat_wreck_jerrycan.color.set(p.can);
        if (matByName.mat_wreck_headlight) {
            matByName.mat_wreck_headlight.color.set(lx);
            setDayEmissive(matByName.mat_wreck_headlight, lx, 0.18);
            setNightEmissive(matByName.mat_wreck_headlight, lx, 1.45);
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
        hoodSlopeDrop: 0.12 * S,
        trunkSlopeDrop: 0.06 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('sedan_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    // Front & rear bumpers (slight asymmetric wreck tilt on front bumper)
    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.14 * S, 0.22 * S, 0.022 * S, 2, 2.5)), matChrome);
    frontBumper.position.set(0, L.groundClearance + 0.09 * S, L.length * 0.5 + 0.03 * S);
    frontBumper.rotation.z = 0.035;
    const frontOverriderL = makeMesh('front_overrider_l', makeRoundedBox(0.08 * S, 0.22 * S, 0.10 * S, 0.014 * S, 2, 2.4), matTrim);
    frontOverriderL.position.set(0.46 * S, L.groundClearance + 0.13 * S, L.length * 0.5 + 0.11 * S);
    const frontOverriderR = makeMesh('front_overrider_r', makeRoundedBox(0.08 * S, 0.22 * S, 0.10 * S, 0.014 * S, 2, 2.4), matRust);
    frontOverriderR.position.set(-0.46 * S, L.groundClearance + 0.11 * S, L.length * 0.5 + 0.11 * S);
    frontOverriderR.rotation.z = -0.09;

    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.54, 0.24 * S, 0.08 * S, 0.024 * S, 0.044 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.30 * S, L.length * 0.5 - 0.012 * S);
    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.width * 0.48, 0.022 * S, 0.03 * S, 0.004 * S, 1, 2.4), i === 1 ? matRust : matChrome);
        slat.position.set(0, L.groundClearance + (0.24 + i * 0.06) * S, L.length * 0.5 + 0.006 * S);
        slat.rotation.z = (rand() - 0.5) * 0.07;
        chassisPivot.add(slat);
    }

    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.15 * S, 0.20 * S, 0.022 * S, 2, 2.5)), matChrome);
    rearBumper.position.set(0, L.groundClearance + 0.10 * S, -L.length * 0.5 - 0.02 * S);
    rearBumper.rotation.z = -0.024;
    const rearValence = makeMesh('rear_valence', makeRoundedBox(L.width * 0.90, 0.12 * S, 0.14 * S, 0.016 * S, 2, 2.5), matRust);
    rearValence.position.set(0, L.groundClearance + 0.06 * S, -L.length * 0.5 + 0.04 * S);
    chassisPivot.add(frontBumper, frontOverriderL, frontOverriderR, frontGrille, rearBumper, rearValence);

    // Corroded crooked exhaust pipe (watertight lathe)
    const rExhaust = 0.042 * S;
    const exhaustGeo = makeLatheProfile([[0, 0], [rExhaust, 0], [rExhaust * 1.06, 0.03 * S], [rExhaust, 0.24 * S], [0, 0.24 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaustPipe = makeMesh('exhaust_pipe_r', exhaustGeo, matRust);
    exhaustPipe.position.set(-0.54 * S, L.groundClearance + 0.03 * S, -L.length * 0.5 - 0.09 * S);
    exhaustPipe.rotation.set(0.08, -0.06, 0);
    chassisPivot.add(exhaustPipe);
    exhaustGeo.dispose();

    // Welded rust-patch body plates for asymmetric storytelling (proud >= 0.008 * S)
    const patchFenderL = makeMesh('rust_patch_fender_l', makeRoundedBox(0.024 * S, 0.22 * S, 0.44 * S, 0.006 * S, 1, 2.4), matRust);
    patchFenderL.position.set(L.width * 0.5 + 0.004 * S, L.beltlineY - 0.20 * S, L.frontAxleZ - 0.44 * S);
    const patchQuarterR = makeMesh('rust_patch_quarter_r', makeRoundedBox(0.024 * S, 0.26 * S, 0.52 * S, 0.006 * S, 1, 2.4), matRust);
    patchQuarterR.position.set(-L.width * 0.5 - 0.004 * S, L.beltlineY - 0.18 * S, L.rearAxleZ + 0.42 * S);
    const sideTrimL = makeMesh('side_molding_l', makeRoundedBox(0.026 * S, 0.045 * S, 0.62 * S, 0.008 * S, 1, 2.4), matChrome);
    sideTrimL.position.set(L.width * 0.5 + 0.006 * S, L.beltlineY - 0.28 * S, L.rearAxleZ + 0.24 * S);
    chassisPivot.add(patchFenderL, patchQuarterR, sideTrimL);

    // Engine bay + V6 salvage block visible when hood opens
    const hoodLen = L.length * 0.5 - L.hoodHingeZ - 0.04 * S;
    const engineBayCenterZ = L.hoodHingeZ + hoodLen * 0.52;
    const engineBlock = makeMesh('engine_block', makeRoundedBox(0.56 * S, 0.22 * S, 0.54 * S, 0.03 * S, 2, 2.4), matTrim);
    engineBlock.position.set(0, L.beltlineY - 0.16 * S, engineBayCenterZ);
    const airCleanerGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.17 * S, 0.05 * S], [0.15 * S, 0.08 * S], [0, 0.08 * S]], 12);
    const airCleaner = makeMesh('engine_air_cleaner', airCleanerGeo, matRust);
    airCleaner.position.set(0, L.beltlineY - 0.06 * S, engineBayCenterZ + 0.04 * S);
    airCleanerGeo.dispose();
    const batteryBox = makeMesh('engine_battery', makeRoundedBox(0.20 * S, 0.16 * S, 0.24 * S, 0.016 * S, 2, 2.4), matCan);
    batteryBox.position.set(0.46 * S, L.beltlineY - 0.16 * S, engineBayCenterZ + 0.12 * S);
    const radiatorCore = makeMesh('engine_radiator', makeRoundedBox(0.84 * S, 0.20 * S, 0.07 * S, 0.012 * S, 2, 2.4), matChrome);
    radiatorCore.position.set(0, L.beltlineY - 0.16 * S, L.length * 0.5 - 0.14 * S);
    chassisPivot.add(engineBlock, airCleaner, batteryBox, radiatorCore);

    // Articulated popped front hood + telescoping hood prop piston
    const hoodPivot = markNamedPart(mountPivotAtLocal('hood_pivot', chassisPivot, [0, L.beltlineY - 0.005 * S, L.hoodHingeZ], {
        role: 'hood_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 0] }
    }));
    const hoodOffset = makeOffsetGroup(hoodPivot, 'hood_offset', { rot: [-openAmount * 0.58, 0, 0] });
    const hoodPanel = makeMesh('hood_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.055 * S, hoodLen, 0.018 * S, 2, 2.5)), matBody);
    hoodPanel.position.set(0, -0.02 * S, hoodLen * 0.5);
    const hoodScoop = makeMesh('hood_rust_patch', makeRoundedBox(0.68 * S, 0.032 * S, hoodLen * 0.62, 0.012 * S, 2, 2.4), matRust);
    hoodScoop.position.set(-0.08 * S, 0.012 * S, hoodLen * 0.46);
    hoodOffset.add(hoodPanel, hoodScoop);
    mountSurfaceDecal('hood_number_decal', hoodPanel, matDecalHood, [0.72 * S, 0.36 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0.06 * S, -0.02 * S], conformToSurface: 'auto', parent: hoodOffset
    });
    buildTelescopingPiston('hood_prop_piston', chassisPivot,
        [0.44 * S, L.beltlineY - 0.18 * S, L.hoodHingeZ + hoodLen * 0.58],
        hoodOffset,
        [0.44 * S, -0.03 * S, hoodLen * 0.58],
        [0.016 * S, 0.010 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.4 }
    );

    // Articulated rear trunk lid + weathered license plate
    const trunkLen = L.length * 0.5 + L.trunkHingeZ - 0.04 * S;
    const trunkPivot = markNamedPart(mountPivotAtLocal('trunk_pivot', chassisPivot, [0, L.beltlineY - 0.005 * S, L.trunkHingeZ], {
        role: 'trunk_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 52] }
    }));
    const trunkOffset = makeOffsetGroup(trunkPivot, 'trunk_offset', { rot: [openAmount * 0.42, 0, 0] });
    const trunkPanel = makeMesh('trunk_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.055 * S, trunkLen, 0.018 * S, 2, 2.5)), matBody);
    trunkPanel.position.set(0, -0.018 * S, -trunkLen * 0.5);
    const trunkLip = makeMesh('trunk_rust_lip', makeRoundedBox(L.width * 0.78, 0.042 * S, 0.08 * S, 0.012 * S, 2, 2.4), matRust);
    trunkLip.position.set(0, 0.006 * S, -trunkLen + 0.03 * S);
    const rearPlateBacking = makeMesh('rear_plate_backing', makeRoundedBox(0.36 * S, 0.17 * S, 0.024 * S, 0.006 * S, 1, 2.4), matTrim);
    rearPlateBacking.position.set(0, -0.10 * S, -trunkLen - 0.008 * S);
    trunkOffset.add(trunkPanel, trunkLip, rearPlateBacking);
    mountSurfaceDecal('rear_license_plate', rearPlateBacking, matDecalPlate, [0.33 * S, 0.15 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunkOffset
    });

    const frontPlateBacking = makeMesh('front_plate_backing', makeRoundedBox(0.36 * S, 0.17 * S, 0.024 * S, 0.006 * S, 1, 2.4), matTrim);
    frontPlateBacking.position.set(-0.08 * S, L.groundClearance + 0.09 * S, L.length * 0.5 + 0.145 * S);
    frontPlateBacking.rotation.z = 0.05;
    chassisPivot.add(frontPlateBacking);
    mountSurfaceDecal('front_license_plate', frontPlateBacking, matDecalPlate, [0.33 * S, 0.15 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    // Greenhouse, openable front doors, side mirrors & full LHD interior
    const gh = buildVehicleGreenhouse('sedan_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.37,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.22 * S,
        rearBotZ: L.rearBotZ, rearTopZ: L.rearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const doorOpen = side === 'l' ? openAmount : openAmount * 0.62;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5,
            openAmount: doorOpen
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        const mirror = buildVehicleSideMirror(side, door, { body: matRust, trim: matTrim, glass: matGlass }, { scale: S });
        if (side === 'r' && mirror?.group) mirror.group.rotation.z = -0.18;
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim });

    // Crooked wipers on windshield cowl
    for (const [idx, wx] of [[0, 0.28 * S], [1, -0.22 * S]]) {
        const wiper = makeMesh(`wiper_blade_${idx}`, makeRoundedBox(0.42 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.4), matTrim);
        wiper.position.set(wx, L.beltlineY + 0.04 * S, L.doorFrontZ - 0.01 * S);
        wiper.rotation.set(0.32, 0.06, idx === 0 ? 0.16 : 0.42);
        chassisPivot.add(wiper);
    }

    // Asymmetric headlights (left surviving amber lamp, right broken dark housing) + taillights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.22 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matChrome);
        hlBezel.position.set(sgn * 0.62 * S, hlY, L.length * 0.5 - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.25 * S, 0.095 * S, 0.026 * S, 0.010 * S, 1, 2.6), sgn > 0 ? matHeadlight : matTrim, false);
        hlLens.position.set(sgn * 0.62 * S, hlY, L.length * 0.5 + 0.016 * S);
        if (sgn < 0) hlBezel.rotation.z = -0.08;

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.34 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.62 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.26 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.62 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    // Structure knob: Salvage roof luggage rack + spare tire + jerrycan + tarp roll + bent whip antenna
    if (L.hasRoofRack) {
        const rackGroup = makeGroup('roof_rack_assembly');
        const rackY = L.roofY + 0.09 * S;
        const rackW = L.width * 0.62;
        const rackLen = 0.92 * S;
        const rackZ = -0.30 * S;

        for (const sgn of [-1, 1]) {
            const sideRail = makeMesh(`rack_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.038 * S, 0.042 * S, rackLen, 0.010 * S, 1, 2.4), matRust);
            sideRail.position.set(sgn * rackW * 0.5, rackY, rackZ);
            rackGroup.add(sideRail);
            for (const fz of [rackZ + rackLen * 0.36, rackZ - rackLen * 0.36]) {
                const foot = makeMesh(`rack_foot_${sgn > 0 ? 'l' : 'r'}_${fz > rackZ ? 'f' : 'r'}`, makeRoundedBox(0.046 * S, 0.11 * S, 0.056 * S, 0.008 * S, 1, 2.4), matTrim);
                foot.position.set(sgn * rackW * 0.48, L.roofY + 0.03 * S, fz);
                rackGroup.add(foot);
            }
        }
        for (let i = 0; i < 4; i++) {
            const barZ = rackZ - rackLen * 0.44 + i * (rackLen * 0.88 / 3);
            const crossBar = makeMesh(`rack_bar_${i}`, makeRoundedBox(rackW + 0.02 * S, 0.032 * S, 0.036 * S, 0.008 * S, 1, 2.4), matTrim);
            crossBar.position.set(0, rackY - 0.012 * S, barZ);
            rackGroup.add(crossBar);
        }

        // Spare tire strapped on left-rear of roof rack
        const spareTireGeo = makeLatheProfile([
            [0, -0.09 * S], [L.rSpare * 0.56, -0.09 * S], [L.rSpare * 0.92, -0.08 * S],
            [L.rSpare, -0.04 * S], [L.rSpare, 0.04 * S], [L.rSpare * 0.92, 0.08 * S],
            [L.rSpare * 0.56, 0.09 * S], [0, 0.09 * S]
        ], 16);
        const spareTire = makeMesh('roof_spare_tire', spareTireGeo, matTire);
        spareTire.position.set(0.22 * S, rackY + 0.09 * S, rackZ - 0.12 * S);
        spareTire.rotation.set(0.06, 0, -0.05);
        spareTireGeo.dispose();

        const spareHubGeo = makeLatheProfile([[0, -0.06 * S], [L.rSpare * 0.54, -0.06 * S], [L.rSpare * 0.54, 0.06 * S], [0, 0.06 * S]], 12);
        const spareHub = makeMesh('roof_spare_hub', spareHubGeo, matRim);
        spareHub.position.copy(spareTire.position);
        spareHub.rotation.copy(spareTire.rotation);
        spareHubGeo.dispose();

        // Salvage jerrycan on right-front of roof rack
        const jerrycan = makeMesh('roof_jerrycan', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.30 * S, 0.28 * S, 0.024 * S, 2, 2.5)), matCan);
        jerrycan.position.set(-0.34 * S, rackY + 0.15 * S, rackZ + 0.16 * S);
        jerrycan.rotation.y = 0.18;
        const canCap = makeMesh('roof_jerrycan_cap', makeRoundedBox(0.05 * S, 0.05 * S, 0.05 * S, 0.008 * S, 1, 2.4), matChrome);
        canCap.position.set(-0.34 * S, rackY + 0.31 * S, rackZ + 0.22 * S);

        // Salvage tarp roll on right-rear
        const tarpRoll = makeMesh('roof_tarp_roll', makeRoundedBox(0.32 * S, 0.16 * S, 0.38 * S, 0.05 * S, 2, 2.4), matCloth);
        tarpRoll.position.set(-0.30 * S, rackY + 0.09 * S, rackZ - 0.22 * S);
        tarpRoll.rotation.y = -0.12;

        // Bent salvage whip antenna on rear-right roof edge
        const antennaGeo = makeTaperedTube([
            [-0.44 * S, L.roofY - 0.02 * S, L.rearTopZ + 0.06 * S],
            [-0.46 * S, L.roofY + 0.28 * S, L.rearTopZ + 0.02 * S],
            [-0.54 * S, L.roofY + 0.54 * S, L.rearTopZ - 0.12 * S]
        ], [0.014 * S, 0.009 * S, 0.005 * S], 10, 6);
        const antenna = makeMesh('roof_whip_antenna', antennaGeo, matChrome);
        antennaGeo.dispose();

        rackGroup.add(spareTire, spareHub, jerrycan, canCap, tarpRoll, antenna);
        chassisPivot.add(rackGroup);
    }

    // Axles, rusted fender flares, steering pivots & 4 wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.052 * S, 0.036 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, (axleTag === 'f' && side === 'l') ? matRust : matTrim);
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
    addSocket('roof_mount', chassisPivot, [0, L.hasRoofRack ? L.roofY + 0.24 * S : L.roofY + 0.04 * S, -0.26 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(chassisPivot, { name: 'col_sedan_wreck_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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