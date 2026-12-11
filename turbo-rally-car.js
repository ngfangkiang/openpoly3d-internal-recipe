// Asset: turbo_rally_car | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Features: Wide-body arch-cutout chassis, articulated doors & roll cage, WRC aero kits, 4-lamp rally pod, 512px livery

export const meta = {
    id: 'turbo_rally_car',
    name: 'Turbo Rally Car',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'rally', 'car', 'racing', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'wrx_cobalt', options: ['wrx_cobalt', 'alpine_crimson', 'desert_sandstorm'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.96, min: 3.68, max: 4.24, step: 0.14 },
        rallyAeroKit: { type: 'select', group: 'structure', default: 'wrc_pro', options: ['street_spec', 'gravel_stage', 'wrc_pro'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'WRC Stage Hero',
            values: { colorway: 'wrx_cobalt', accentColor: '', chassisLength: 3.96, rallyAeroKit: 'wrc_pro', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tarmac Street Spec',
            values: { colorway: 'alpine_crimson', accentColor: '', chassisLength: 3.68, rallyAeroKit: 'street_spec', openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Service Park Open',
            values: { colorway: 'wrx_cobalt', accentColor: '', chassisLength: 4.24, rallyAeroKit: 'wrc_pro', openAmount: 0.85, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Special Stage',
            values: { colorway: 'desert_sandstorm', accentColor: '#FFBE0B', chassisLength: 3.96, rallyAeroKit: 'gravel_stage', openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gravel Pit Stop',
            values: { colorway: 'alpine_crimson', accentColor: '#00E5FF', chassisLength: 4.10, rallyAeroKit: 'gravel_stage', openAmount: 0.55, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rally_dirt_track_segment', 'rally_service_tent', 'racing_pit_crew_mechanic', 'rally_finish_arch'],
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

    const colorway = pick(options.colorway, ['wrx_cobalt', 'alpine_crimson', 'desert_sandstorm'], 'wrx_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.68, 4.24, 3.96);
    const rallyAeroKit = pick(options.rallyAeroKit, ['street_spec', 'gravel_stage', 'wrc_pro'], 'wrc_pro');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, rallyAeroKit, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        wrx_cobalt: {
            body: '#1D5FD6', secondary: '#F4C430', trim: '#232832',
            rim: '#D8A638', caliper: '#E63946', mudflap: '#D9383A', light: '#FFF3C4'
        },
        alpine_crimson: {
            body: '#C93242', secondary: '#EEF5FB', trim: '#1F232B',
            rim: '#E6EDF5', caliper: '#FFBE0B', mudflap: '#232832', light: '#FFF3C4'
        },
        desert_sandstorm: {
            body: '#D6A868', secondary: '#262D38', trim: '#22262E',
            rim: '#3A414A', caliper: '#FF6B35', mudflap: '#FF6B35', light: '#FFBE0B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.wrx_cobalt;
    const lightHex = resolveHex(accentColor, pal.light);
    const hasGravelGear = rallyAeroKit !== 'street_spec';
    const isWrcPro = rallyAeroKit === 'wrc_pro';

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.94 * S,
        groundClearance: 0.24 * S,
        beltlineY: 0.89 * S,
        roofY: 1.60 * S,
        rWheel: 0.40 * S,
        tireW: 0.31 * S,
        frontAxleZ: chassisLength * 0.31 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 0.86 * S,
        doorFrontZ: 0.62 * S,
        doorRearZ: -0.28 * S,
        doorBotY: 0.38 * S,
        rLamp: 0.072 * S,
        rPipe: 0.046 * S,
        decalRes: roleProfile.decalRes || 512
    });

    const matBody = makeMat('mat_rally_body', 'primary_surface', {
        color: pal.body, roughness: 0.20, metalness: 0.16,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.10, weathering: 'subtle'
    });
    const matSecondary = makeMat('mat_rally_secondary', 'primary_surface', {
        color: pal.secondary, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.72
    });
    const matCarbon = makeMat('mat_rally_carbon', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matTire = makeMat('mat_rally_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_rally_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_rally_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_rally_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_rally_steel', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
    });
    const matMudflap = makeMat('mat_rally_mudflap', 'cloth_accent', {
        color: pal.mudflap, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_rally_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_rally_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_rally_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });

    const matDoorDecal = makeCanvasDecal('mat_rally_door_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F7F9FC';
        ctx.fillRect(16, 20, w - 32, h - 40);
        ctx.fillStyle = '#E63946';
        ctx.fillRect(16, 20, w - 32, Math.floor(h * 0.22));
        ctx.strokeStyle = '#1E242E';
        ctx.lineWidth = 10;
        ctx.strokeRect(16, 20, w - 32, h - 40);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RALLY STAGE', w * 0.5, 20 + h * 0.11, w - 64);
        ctx.fillStyle = '#1A202C';
        ctx.font = '900 220px sans-serif';
        ctx.fillText('07', w * 0.5, h * 0.62, w - 80);
    }, { width: L.decalRes, height: L.decalRes, roughness: 0.38, metalness: 0.04 });

    const matRoofDecal = makeCanvasDecal('mat_rally_roof_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F7F9FC';
        ctx.fillRect(28, 28, w - 56, h - 56);
        ctx.fillStyle = '#1E242E';
        const sq = 40;
        for (let i = 0; i < 11; i++) {
            if (i % 2 === 0) ctx.fillRect(36 + i * sq, 36, sq, 34);
            else ctx.fillRect(36 + i * sq, h - 70, sq, 34);
        }
        ctx.fillStyle = '#1A202C';
        ctx.font = '900 230px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.52, w - 100);
    }, { width: L.decalRes, height: L.decalRes, roughness: 0.36, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.wrx_cobalt;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_rally_body) matByName.mat_rally_body.color.set(p.body);
        if (matByName.mat_rally_secondary) matByName.mat_rally_secondary.color.set(p.secondary);
        if (matByName.mat_rally_rim) matByName.mat_rally_rim.color.set(p.rim);
        if (matByName.mat_rally_caliper) matByName.mat_rally_caliper.color.set(p.caliper);
        if (matByName.mat_rally_mudflap) matByName.mat_rally_mudflap.color.set(p.mudflap);
        if (matByName.mat_rally_headlight) {
            matByName.mat_rally_headlight.color.set(lx);
            setDayEmissive(matByName.mat_rally_headlight, lx, 0.30);
            setNightEmissive(matByName.mat_rally_headlight, lx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.075 * S, hoodLength: 0.90 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('rally_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    const frontZ = L.length * 0.5;
    const rearZ = -L.length * 0.5;

    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.068 * S, 0.28 * S, 0.015 * S, 2, 2.5)), matCarbon);
    splitter.position.set(0, L.groundClearance + 0.022 * S, frontZ - 0.02 * S);
    const upperGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.48, 0.16 * S, 0.08 * S, 0.022 * S, 0.042 * S, 0.008 * S), matCarbon);
    upperGrille.position.set(0, L.beltlineY - 0.24 * S, frontZ - 0.015 * S);
    const lowerIntake = makeMesh('intercooler_bay', makeRecessedPanel(L.width * 0.54, 0.20 * S, 0.09 * S, 0.024 * S, 0.048 * S, 0.008 * S), matCarbon);
    lowerIntake.position.set(0, L.groundClearance + 0.17 * S, frontZ - 0.012 * S);
    const intercooler = makeMesh('intercooler_core', makeRoundedBox(L.width * 0.46, 0.14 * S, 0.04 * S, 0.008 * S, 1, 2.6), matSteel);
    intercooler.position.set(0, L.groundClearance + 0.17 * S, frontZ - 0.024 * S);
    chassisPivot.add(splitter, upperGrille, lowerIntake, intercooler);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const canard = makeMesh(`front_canard_${tag}`, makeRoundedBox(0.11 * S, 0.032 * S, 0.22 * S, 0.008 * S, 1, 2.5), matCarbon);
        canard.position.set(sgn * (L.width * 0.5 + 0.028 * S), L.groundClearance + 0.15 * S, frontZ - 0.14 * S);
        canard.rotation.z = sgn * 0.24;
        chassisPivot.add(canard);
    }

    const towLoopGeo = new THREE.TorusGeometry(0.042 * S, 0.013 * S, 6, 12);
    const frontTow = makeMesh('front_tow_hook_r', towLoopGeo, matCaliper);
    frontTow.rotation.x = Math.PI * 0.5;
    frontTow.position.set(-0.56 * S, L.groundClearance + 0.075 * S, frontZ + 0.08 * S);
    const rearTow = makeMesh('rear_tow_hook_l', towLoopGeo, matCaliper);
    rearTow.rotation.x = Math.PI * 0.5;
    rearTow.position.set(0.56 * S, L.groundClearance + 0.08 * S, rearZ - 0.08 * S);
    chassisPivot.add(frontTow, rearTow);
    towLoopGeo.dispose();

    const hoodScoop = makeMesh('hood_turbo_scoop', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.095 * S, 0.42 * S, 0.024 * S, 2, 2.4, 0.88)), matBody);
    hoodScoop.position.set(0, L.beltlineY - 0.005 * S, L.doorFrontZ + 0.42 * S);
    hoodScoop.rotation.x = 0.08;
    const hoodScoopMouth = makeMesh('hood_scoop_vent', makeRecessedPanel(0.42 * S, 0.068 * S, 0.06 * S, 0.014 * S, 0.032 * S, 0.006 * S), matCarbon);
    hoodScoopMouth.position.set(0, L.beltlineY + 0.008 * S, L.doorFrontZ + 0.61 * S);
    chassisPivot.add(hoodScoop, hoodScoopMouth);

    if (isWrcPro) {
        for (const sgn of [-1, 1]) {
            const vent = makeMesh(`hood_vent_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.24 * S, 0.036 * S, 0.30 * S, 0.016 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }), matCarbon);
            vent.position.set(sgn * 0.54 * S, L.beltlineY - 0.022 * S, L.doorFrontZ + 0.48 * S);
            vent.rotation.x = 0.09;
            chassisPivot.add(vent);
        }
    }

    if (hasGravelGear) {
        const skidPlate = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.58, 0.036 * S, 0.48 * S, 0.010 * S, 1, 2.5)), matSteel);
        skidPlate.position.set(0, L.groundClearance + 0.035 * S, frontZ - 0.16 * S);
        skidPlate.rotation.x = -0.32;
        chassisPivot.add(skidPlate);

        const podHousing = markNamedPart(makeMesh('rally_pod_housing', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.16 * S, 0.30 * S, 0.036 * S, 2, 2.4)), matCarbon));
        podHousing.position.set(0, L.beltlineY - 0.045 * S, frontZ - 0.24 * S);
        podHousing.rotation.x = 0.12;
        chassisPivot.add(podHousing);

        const lampRimGeo = makeLatheProfile([[0, 0], [L.rLamp, 0], [L.rLamp, 0.055 * S], [L.rLamp * 0.86, 0.068 * S], [0, 0.068 * S]], 12);
        lampRimGeo.rotateX(Math.PI * 0.5);
        const lampLensGeo = makeLatheProfile([[0, 0], [L.rLamp * 0.82, 0], [L.rLamp * 0.82, 0.024 * S], [0, 0.034 * S]], 12);
        lampLensGeo.rotateX(Math.PI * 0.5);
        const podOffsets = [-0.36, -0.125, 0.125, 0.36];
        for (let i = 0; i < podOffsets.length; i++) {
            const lx = podOffsets[i] * S;
            const ly = L.beltlineY - 0.042 * S + (i === 1 || i === 2 ? 0.012 * S : 0);
            const lz = frontZ - 0.105 * S + (i === 1 || i === 2 ? 0.022 * S : 0);
            const bezel = makeMesh(`rally_pod_lamp_${i + 1}`, lampRimGeo, matSteel);
            bezel.position.set(lx, ly, lz);
            const lens = makeMesh(`rally_pod_lens_${i + 1}`, lampLensGeo, matHeadlight, false);
            lens.position.set(lx, ly, lz + 0.052 * S);
            chassisPivot.add(bezel, lens);
        }
        lampRimGeo.dispose();
        lampLensGeo.dispose();
    }

    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.16 * S, 0.22 * S, 0.016 * S, 2, 2.5)), matCarbon);
    diffuser.position.set(0, L.groundClearance + 0.08 * S, rearZ + 0.03 * S);
    const plateBay = makeMesh('rear_plate_bay', makeRecessedPanel(0.46 * S, 0.14 * S, 0.06 * S, 0.016 * S, 0.026 * S, 0.006 * S), matCarbon);
    plateBay.rotation.y = Math.PI;
    plateBay.position.set(0, L.groundClearance + 0.34 * S, rearZ + 0.01 * S);
    const rainLight = makeMesh('rear_rain_light', makeRoundedBox(0.11 * S, 0.075 * S, 0.035 * S, 0.010 * S, 1, 2.5), matTailLight, false);
    rainLight.position.set(0, L.groundClearance + 0.10 * S, rearZ - 0.075 * S);
    chassisPivot.add(diffuser, plateBay, rainLight);

    for (const fx of [-0.42, -0.16, 0.16, 0.42]) {
        const fin = makeMesh(`diffuser_fin_${fx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(fx) * 100)}`, makeRoundedBox(0.026 * S, 0.13 * S, 0.24 * S, 0.006 * S, 1, 2.5), matCarbon);
        fin.position.set(fx * S, L.groundClearance + 0.068 * S, rearZ - 0.01 * S);
        chassisPivot.add(fin);
    }

    const exhaustGeo = makeLatheProfile([[0, 0], [L.rPipe, 0], [L.rPipe * 1.12, 0.02 * S], [L.rPipe * 1.12, 0.19 * S], [L.rPipe * 0.85, 0.19 * S], [0, 0.15 * S]], 12);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matSteel);
        pipe.position.set(sgn * 0.46 * S, L.groundClearance + 0.08 * S, rearZ - 0.06 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    const gh = buildVehicleGreenhouse('rally_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.37,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.22 * S,
        rearBotZ: -1.18 * S, rearTopZ: -0.84 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matCarbon, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matCarbon, interior: matCarbon, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matSecondary, trim: matCarbon, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`decal_door_${side}`, door.outerPanel, matDoorDecal, [0.46 * S, 0.34 * S], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', offsetUV: [0, -0.02 * S]
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matCarbon });

    const cageZ = -0.46 * S;
    const cageBotY = L.groundClearance + 0.14 * S;
    const cageTopY = L.roofY - 0.11 * S;
    const cageBotX = gh.cabinHalfW - 0.12 * S;
    const cageTopX = gh.roofHalfW - 0.10 * S;
    makeStrutBetween('rollcage_pillar_l', [cageBotX, cageBotY, cageZ], [cageTopX, cageTopY, cageZ], 0.024 * S, matSteel, { parent: chassisPivot });
    makeStrutBetween('rollcage_pillar_r', [-cageBotX, cageBotY, cageZ], [-cageTopX, cageTopY, cageZ], 0.024 * S, matSteel, { parent: chassisPivot });
    makeStrutBetween('rollcage_top_bar', [-cageTopX, cageTopY, cageZ], [cageTopX, cageTopY, cageZ], 0.024 * S, matSteel, { parent: chassisPivot });
    makeStrutBetween('rollcage_diag_bar', [-cageTopX, cageTopY, cageZ], [cageBotX, cageBotY + 0.12 * S, cageZ - 0.32 * S], 0.020 * S, matSteel, { parent: chassisPivot });

    if (hasGravelGear) {
        const roofScoop = makeMesh('roof_air_scoop', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.085 * S, 0.36 * S, 0.022 * S, 2, 2.4, 0.85)), matBody);
        roofScoop.position.set(0, L.roofY + 0.045 * S, 0.04 * S);
        const roofScoopMouth = makeMesh('roof_scoop_intake', makeRecessedPanel(0.24 * S, 0.056 * S, 0.05 * S, 0.012 * S, 0.024 * S, 0.005 * S), matCarbon);
        roofScoopMouth.position.set(0, L.roofY + 0.048 * S, 0.21 * S);
        chassisPivot.add(roofScoop, roofScoopMouth);
    }

    const sharkFin = makeMesh('roof_sharkfin', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.095 * S, 0.18 * S, 0.008 * S, 1, 2.5, 0.65)), matCarbon);
    sharkFin.position.set(0, L.roofY + 0.042 * S, gh.rearTopZ + 0.14 * S);
    const antBase = makeMesh('rally_antenna_base', makeRoundedBox(0.055 * S, 0.035 * S, 0.055 * S, 0.008 * S, 1, 2.5), matCarbon);
    antBase.position.set(0.26 * S, L.roofY + 0.015 * S, gh.rearTopZ + 0.08 * S);
    makeStrutBetween('rally_whip_antenna', [0.26 * S, L.roofY + 0.02 * S, gh.rearTopZ + 0.08 * S], [0.28 * S, L.roofY + 0.44 * S, gh.rearTopZ - 0.14 * S], [0.008 * S, 0.003 * S], matCarbon, { parent: chassisPivot });
    chassisPivot.add(sharkFin, antBase);

    mountSurfaceDecal('decal_roof_num', gh.roofMesh, matRoofDecal, [0.54 * S, 0.48 * S], {
        face: '+y', surfaceOffset: 0.005 * S, conformToSurface: 'auto', offsetUV: [0, 0.20 * S]
    });

    const fuelCapGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.022 * S], [0.055 * S, 0.028 * S], [0, 0.028 * S]], 12);
    fuelCapGeo.rotateZ(-Math.PI * 0.5);
    const fuelCap = makeMesh('fuel_filler_cap_l', fuelCapGeo, matSteel);
    fuelCap.position.set(L.width * 0.5 - 0.004 * S, L.beltlineY - 0.16 * S, L.rearAxleZ - 0.16 * S);
    chassisPivot.add(fuelCap);
    fuelCapGeo.dispose();

    const wingZ = rearZ + 0.18 * S;
    if (rallyAeroKit === 'street_spec') {
        const lip = makeMesh('rear_lip_spoiler', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.075 * S, 0.18 * S, 0.016 * S, 2, 2.5)), matSecondary);
        lip.position.set(0, L.beltlineY + 0.032 * S, wingZ);
        lip.rotation.x = -0.18;
        chassisPivot.add(lip);
    } else {
        const wingH = isWrcPro ? 0.52 * S : 0.30 * S;
        const wingTopY = L.beltlineY + wingH;
        const mainPlane = markNamedPart(makeMesh('wing_main_plane', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.048 * S, 0.30 * S, 0.012 * S, 2, 2.4)), matBody));
        mainPlane.position.set(0, wingTopY, wingZ - 0.04 * S);
        mainPlane.rotation.x = -0.12;
        chassisPivot.add(mainPlane);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pylon = makeMesh(`wing_pylon_${tag}`, makeRoundedBox(0.042 * S, wingH + 0.04 * S, 0.22 * S, 0.008 * S, 1, 2.5), matCarbon);
            pylon.position.set(sgn * 0.48 * S, L.beltlineY + wingH * 0.5 - 0.01 * S, wingZ);
            const endplate = makeMesh(`wing_endplate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, isWrcPro ? 0.38 * S : 0.20 * S, 0.36 * S, 0.008 * S, 2, 2.5)), matSecondary);
            endplate.position.set(sgn * (L.width * 0.485), wingTopY - (isWrcPro ? 0.09 * S : 0.02 * S), wingZ - 0.04 * S);
            chassisPivot.add(pylon, endplate);
        }

        if (isWrcPro) {
            const lowerPlane = makeMesh('wing_lower_plane', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.92, 0.038 * S, 0.24 * S, 0.010 * S, 2, 2.5)), matCarbon);
            lowerPlane.position.set(0, wingTopY - 0.18 * S, wingZ - 0.02 * S);
            lowerPlane.rotation.x = -0.06;
            const centerFin = makeMesh('wing_center_fin', makeRoundedBox(0.028 * S, 0.19 * S, 0.24 * S, 0.006 * S, 1, 2.5), matCarbon);
            centerFin.position.set(0, wingTopY - 0.09 * S, wingZ - 0.03 * S);
            chassisPivot.add(lowerPlane, centerFin);
        }
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.20 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.15 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matCarbon);
        hlBezel.position.set(sgn * 0.64 * S, hlY, frontZ - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.29 * S, 0.085 * S, 0.026 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.64 * S, hlY, frontZ + 0.016 * S);

        const fogBezel = makeMesh(`fog_bezel_${tag}`, makeRecessedPanel(0.18 * S, 0.13 * S, 0.07 * S, 0.016 * S, 0.030 * S, 0.006 * S), matCarbon);
        fogBezel.position.set(sgn * 0.72 * S, L.groundClearance + 0.21 * S, frontZ - 0.012 * S);
        const fogLens = makeMesh(`fog_lens_${tag}`, makeRoundedBox(0.12 * S, 0.075 * S, 0.024 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        fogLens.position.set(sgn * 0.72 * S, L.groundClearance + 0.21 * S, frontZ + 0.014 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matCarbon);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.63 * S, L.beltlineY - 0.16 * S, rearZ + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.29 * S, 0.078 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.63 * S, L.beltlineY - 0.16 * S, rearZ - 0.016 * S);

        const skirtLen = (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.18;
        const skirt = makeMesh(`side_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.095 * S, skirtLen, 0.014 * S, 2, 2.5)), matCarbon);
        skirt.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.groundClearance + 0.042 * S, 0);

        const sideVent = makeMesh(`side_vent_${tag}`, makeRecessedPanel(0.055 * S, 0.17 * S, 0.30 * S, 0.016 * S, 0.026 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matCarbon);
        sideVent.position.set(sgn * (L.width * 0.5 + 0.004 * S), L.groundClearance + 0.28 * S, L.doorFrontZ + 0.16 * S);

        chassisPivot.add(hlBezel, hlLens, fogBezel, fogLens, tlBezel, tlLens, skirt, sideVent);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.046 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.046 * S, matCarbon, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matCarbon);
            flare.position.set(sgn * (L.width * 0.5 + 0.022 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            if (hasGravelGear) {
                const flap = makeMesh(`mudflap_${axleTag}${side}`, makeRoundedBox(0.24 * S, 0.25 * S, 0.020 * S, 0.006 * S, 1, 2.5), matMudflap);
                flap.position.set(sgn * (L.width * 0.5 - 0.06 * S), L.groundClearance + 0.06 * S, zPos - L.rWheel - 0.065 * S);
                flap.rotation.x = 0.12;
                chassisPivot.add(flap);
            }

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, {
                tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
            });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_l', chassisPivot, [0.46 * S, L.groundClearance + 0.08 * S, rearZ - 0.12 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_r', chassisPivot, [-0.46 * S, L.groundClearance + 0.08 * S, rearZ - 0.12 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addAutoCollider(chassisPivot, { name: 'col_rally_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}