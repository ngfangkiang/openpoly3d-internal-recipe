// Asset: combine_harvester | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center
// Hero agricultural combine harvester with articulated header, spinning reel, swinging unloading auger & panoramic cab

export const meta = {
    id: 'combine_harvester',
    name: 'Combine Harvester',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'articulated_header', 'harvesting_machinery'],
    sceneTags: ['vehicle', 'harvester', 'agriculture', 'farm', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_harvest', options: ['emerald_harvest', 'crimson_reaper', 'golden_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        headerWidth: { type: 'number', group: 'proportion', default: 3.8, min: 3.2, max: 4.5, step: 0.325 },
        hasGrainExtensions: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Harvest',
            values: { colorway: 'emerald_harvest', accentColor: '', headerWidth: 3.8, hasGrainExtensions: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Unit',
            values: { colorway: 'crimson_reaper', accentColor: '', headerWidth: 3.2, hasGrainExtensions: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Unload Mode',
            values: { colorway: 'golden_amber', accentColor: '', headerWidth: 4.5, hasGrainExtensions: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Shift Harvest',
            values: { colorway: 'emerald_harvest', accentColor: '#FF9E2C', headerWidth: 3.8, hasGrainExtensions: true, openAmount: 0.2, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Crimson Wide Unload',
            values: { colorway: 'crimson_reaper', accentColor: '#00E5FF', headerWidth: 4.125, hasGrainExtensions: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['farm_utility_tractor', 'grain_haul_trailer', 'rural_grain_silo', 'country_barn_shed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_harvest', 'crimson_reaper', 'golden_amber'], 'emerald_harvest');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const headerWidth = clamp(options.headerWidth, 3.2, 4.5, 3.8);
    const hasGrainExtensions = options.hasGrainExtensions !== undefined ? Boolean(options.hasGrainExtensions) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, headerWidth, hasGrainExtensions, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_harvest: {
            body: '#2E7D32', stripe: '#F4C430', trim: '#252B33',
            rim: '#F4C430', caliper: '#D9383A', reel: '#E6B800',
            light: '#FFF3C4', beacon: '#FF9E2C', grain: '#E5B95C'
        },
        crimson_reaper: {
            body: '#C62828', stripe: '#F2F4F8', trim: '#23272F',
            rim: '#D8DEE6', caliper: '#FF9E2C', reel: '#C62828',
            light: '#FFF6D6', beacon: '#FF9E2C', grain: '#E2B659'
        },
        golden_amber: {
            body: '#D99B26', stripe: '#2B313A', trim: '#22262E',
            rim: '#C8D0DA', caliper: '#C62828', reel: '#2E3540',
            light: '#FFF4CC', beacon: '#FF7A1A', grain: '#E8C266'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_harvest;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const workLightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        bodyLen: 4.18 * S,
        bodyW: 1.94 * S,
        bodyCenterZ: -0.36 * S,
        groundClearance: 0.44 * S,
        deckY: 1.56 * S,
        hullTopY: 2.58 * S,
        rWheelFront: 0.72 * S,
        tireWFront: 0.46 * S,
        rWheelRear: 0.46 * S,
        tireWRear: 0.34 * S,
        frontAxleZ: 0.72 * S,
        rearAxleZ: -1.58 * S,
        frontTrackHalfW: 1.06 * S,
        rearTrackHalfW: 0.92 * S,
        cabBeltY: 2.06 * S,
        cabRoofY: 3.16 * S,
        cabFloorY: 1.58 * S,
        cabW: 1.52 * S,
        cabDoorFrontZ: 1.38 * S,
        cabDoorRearZ: 0.50 * S,
        feederPivotY: 1.10 * S,
        feederPivotZ: 1.48 * S,
        headerW: headerWidth * S,
        rReel: 0.38 * S,
        augerPivotX: 0.96 * S,
        augerPivotY: 2.48 * S,
        augerPivotZ: -0.05 * S,
        augerLen: 2.86 * S,
        rAuger: 0.125 * S
    });

    const matBody = makeMat('mat_harv_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.28,
        metalness: 0.14, hdrClearcoat: 0.65, weathering: 'subtle'
    });
    const matStripe = makeMat('mat_harv_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.36, metalness: 0.10
    });
    const matTrim = makeMat('mat_harv_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_harv_steel', 'metal_hardware', {
        color: '#9AA6B4', roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_harv_chrome', 'metal_hardware', {
        color: '#D8E2EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matReel = makeMat('mat_harv_reel', 'secondary_trim', {
        color: pal.reel, roughness: 0.38, metalness: 0.22
    });
    const matTire = makeMat('mat_harv_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_harv_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.28, metalness: 0.42, hdrMetalness: 0.72, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_harv_rotor', 'metal_hardware', {
        color: '#636B76', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_harv_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.32, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGrain = makeMat('mat_harv_grain', 'wood_natural', {
        color: pal.grain, roughness: 0.84, metalness: 0.02, microKind: 'cork'
    });
    const matGlass = makeMat('mat_harv_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.14,
        transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
    });
    const matWorkLight = makeMat('mat_harv_worklight', 'emissive_core', {
        color: workLightHex, roughness: 0.12, metalness: 0.05,
        emissive: workLightHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: workLightHex, dayEmissiveIntensity: 0.25,
        nightEmissive: workLightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_harv_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_harv_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matSideLivery = makeCanvasDecal('mat_harv_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(16, h * 0.62);
        ctx.lineTo(w - 34, h * 0.62);
        ctx.lineTo(w - 14, h * 0.84);
        ctx.lineTo(36, h * 0.84);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1D222A';
        ctx.fillRect(28, h * 0.18, w - 56, h * 0.38);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 5;
        ctx.strokeRect(32, h * 0.20, w - 64, h * 0.34);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('AGRI-X900', 52, h * 0.37, w - 180);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('TURBO', w - 48, h * 0.37, 110);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.05, transparent: true });

    const matRearHazard = makeCanvasDecal('mat_harv_rear_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FF5722';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 22);
        ctx.lineTo(w - 22, h - 26);
        ctx.lineTo(22, h - 26);
        ctx.closePath();
        ctx.fill();
        ctx.lineWidth = 14;
        ctx.strokeStyle = '#C62828';
        ctx.stroke();
        ctx.fillStyle = '#FFB300';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 68);
        ctx.lineTo(w - 64, h - 52);
        ctx.lineTo(64, h - 52);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_harvest;
        const bx = rHex(applied.accentColor, p.beacon);
        const wx = rHex(applied.accentColor, p.light);
        if (matByName.mat_harv_body) matByName.mat_harv_body.color.set(p.body);
        if (matByName.mat_harv_stripe) matByName.mat_harv_stripe.color.set(p.stripe);
        if (matByName.mat_harv_rim) matByName.mat_harv_rim.color.set(p.rim);
        if (matByName.mat_harv_caliper) matByName.mat_harv_caliper.color.set(p.caliper);
        if (matByName.mat_harv_reel) matByName.mat_harv_reel.color.set(p.reel);
        if (matByName.mat_harv_worklight) {
            matByName.mat_harv_worklight.color.set(wx);
            setDayEmissive(matByName.mat_harv_worklight, wx, 0.25);
            setNightEmissive(matByName.mat_harv_worklight, wx, 1.55);
        }
        if (matByName.mat_harv_beacon) {
            matByName.mat_harv_beacon.color.set(bx);
            setDayEmissive(matByName.mat_harv_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_harv_beacon, bx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const lowerChassisGeo = makeWheelWellChassis({
        length: L.bodyLen,
        width: L.bodyW,
        groundClearance: L.groundClearance,
        beltlineY: L.deckY,
        hoodSlopeDrop: 0.08 * S,
        trunkSlopeDrop: 0.14 * S,
        hoodLength: 0.60 * S,
        trunkLength: 0.72 * S,
        axles: [
            { z: L.frontAxleZ - L.bodyCenterZ, wheelRadius: L.rWheelFront, clearance: 0.065 * S, tireWidth: L.tireWFront },
            { z: L.rearAxleZ - L.bodyCenterZ, wheelRadius: L.rWheelRear, clearance: 0.060 * S, tireWidth: L.tireWRear }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('harvester_lower_chassis', lowerChassisGeo, matTrim));
    lowerChassisMesh.position.set(0, 0, L.bodyCenterZ);
    chassisPivot.add(lowerChassisMesh);
    lowerChassisGeo.dispose();

    const upperHullLen = 3.24 * S;
    const upperHullH = L.hullTopY - L.deckY;
    const upperHullZ = -0.80 * S;
    const upperHullMesh = markNamedPart(makeMesh(
        'thresher_upper_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.04 * S, upperHullH, upperHullLen, 0.065 * S, 2, 2.5)),
        matBody
    ));
    upperHullMesh.position.set(0, L.deckY + upperHullH * 0.5 - 0.02 * S, upperHullZ);
    chassisPivot.add(upperHullMesh);

    const stripeBand = makeMesh(
        'hull_accent_band',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.015 * S, 0.15 * S, upperHullLen - 0.16 * S, 0.02 * S, 2, 2.5)),
        matStripe
    );
    stripeBand.position.set(0, L.deckY + 0.24 * S, upperHullZ);
    chassisPivot.add(stripeBand);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const vent = makeMesh(
            `engine_radiator_vent_${side}`,
            makeRecessedPanel(0.08 * S, 0.52 * S, 0.96 * S, 0.032 * S, 0.042 * S, 0.010 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        vent.position.set(sgn * (L.bodyW * 0.5 - 0.005 * S), L.deckY + 0.62 * S, -1.66 * S);
        chassisPivot.add(vent);

        for (let i = 0; i < 4; i++) {
            const slat = makeMesh(`vent_slat_${side}_${i}`, makeRoundedBox(0.03 * S, 0.028 * S, 0.84 * S, 0.006 * S, 1, 2.4), matSteel);
            slat.position.set(sgn * (L.bodyW * 0.5 + 0.014 * S), L.deckY + (0.46 + i * 0.105) * S, -1.66 * S);
            chassisPivot.add(slat);
        }

        mountSurfaceDecal(`decal_side_livery_${side}`, upperHullMesh, matSideLivery, [1.56 * S, 0.56 * S], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.006 * S,
            offsetUV: [sgn > 0 ? -0.34 * S : 0.34 * S, 0.08 * S],
            conformToSurface: 'auto'
        });
    }

    const rearHoodH = 0.92 * S;
    const rearHood = makeMesh(
        'rear_straw_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.88, rearHoodH, 0.58 * S, 0.055 * S, 2, 2.5, 0.88)),
        matBody
    );
    rearHood.position.set(0, L.deckY + rearHoodH * 0.42, -2.54 * S);
    chassisPivot.add(rearHood);

    mountSurfaceDecal('decal_rear_hazard', rearHood, matRearHazard, [0.46 * S, 0.46 * S], {
        face: '-z', surfaceOffset: 0.006 * S, offsetUV: [0, 0.02 * S], conformToSurface: 'auto'
    });

    const chopperChute = makeMesh(
        'straw_chopper_chute',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, 0.24 * S, 0.42 * S, 0.025 * S, 2, 2.4)),
        matTrim
    );
    chopperChute.position.set(0, L.groundClearance + 0.48 * S, -2.56 * S);
    chopperChute.rotation.x = 0.28;
    chassisPivot.add(chopperChute);

    const rearBumper = makeMesh(
        'rear_bumper_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.96, 0.14 * S, 0.18 * S, 0.02 * S, 2, 2.5)),
        matTrim
    );
    rearBumper.position.set(0, L.groundClearance + 0.22 * S, -2.54 * S);
    chassisPivot.add(rearBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.12 * S, 0.07 * S, 0.018 * S, 0.03 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.66 * S, L.groundClearance + 0.24 * S, -2.62 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.07 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.66 * S, L.groundClearance + 0.24 * S, -2.648 * S);
        chassisPivot.add(tlBezel, tlLens);
    }

    const exhaustPath = [
        [-0.64 * S, L.hullTopY - 0.12 * S, -1.96 * S],
        [-0.66 * S, L.hullTopY + 0.42 * S, -1.98 * S],
        [-0.66 * S, L.hullTopY + 0.78 * S, -2.06 * S],
        [-0.72 * S, L.hullTopY + 0.92 * S, -2.18 * S]
    ];
    const exhaustStack = makeMesh('exhaust_stack', makeTaperedTube(exhaustPath, [0.068 * S, 0.068 * S, 0.056 * S, 0.052 * S], 14, 10), matChrome);
    const mufflerDrum = makeMesh('exhaust_muffler', makeLatheProfile([[0, 0], [0.115 * S, 0.02 * S], [0.115 * S, 0.44 * S], [0, 0.46 * S]], 12), matTrim);
    mufflerDrum.position.set(-0.65 * S, L.hullTopY + 0.04 * S, -1.97 * S);
    const airCleaner = makeMesh('engine_air_cleaner', makeLatheProfile([[0, 0], [0.16 * S, 0.03 * S], [0.16 * S, 0.34 * S], [0.12 * S, 0.38 * S], [0, 0.38 * S]], 12), matTrim);
    airCleaner.position.set(0.56 * S, L.hullTopY - 0.02 * S, -1.86 * S);
    chassisPivot.add(exhaustStack, mufflerDrum, airCleaner);

    const engineDeckGrille = makeMesh(
        'engine_top_grille',
        makeRecessedPanel(1.24 * S, 0.08 * S, 0.82 * S, 0.04 * S, 0.04 * S, 0.01 * S, { upAxis: '+y' }),
        matTrim
    );
    engineDeckGrille.position.set(0, L.hullTopY - 0.01 * S, -1.86 * S);
    chassisPivot.add(engineDeckGrille);

    const hopperBaseW = L.bodyW * 0.90;
    const hopperBaseD = 1.66 * S;
    const hopperZ = -0.58 * S;
    const hopperRim = makeMesh(
        'grain_hopper_rim',
        makeRecessedPanel(hopperBaseW, 0.24 * S, hopperBaseD, 0.10 * S, 0.18 * S, 0.018 * S, { upAxis: '+y' }),
        matTrim
    );
    hopperRim.position.set(0, L.hullTopY + 0.09 * S, hopperZ);
    chassisPivot.add(hopperRim);

    if (hasGrainExtensions) {
        const extH = 0.46 * S;
        const extOffsets = [
            { name: 'hopper_ext_l', pos: [hopperBaseW * 0.5 + 0.04 * S, L.hullTopY + 0.34 * S, hopperZ], rot: [0, 0, -0.24], size: [0.055 * S, extH, hopperBaseD + 0.04 * S] },
            { name: 'hopper_ext_r', pos: [-hopperBaseW * 0.5 - 0.04 * S, L.hullTopY + 0.34 * S, hopperZ], rot: [0, 0, 0.24], size: [0.055 * S, extH, hopperBaseD + 0.04 * S] },
            { name: 'hopper_ext_f', pos: [0, L.hullTopY + 0.34 * S, hopperZ + hopperBaseD * 0.5 + 0.04 * S], rot: [0.24, 0, 0], size: [hopperBaseW + 0.16 * S, extH, 0.055 * S] },
            { name: 'hopper_ext_b', pos: [0, L.hullTopY + 0.34 * S, hopperZ - hopperBaseD * 0.5 - 0.04 * S], rot: [-0.24, 0, 0], size: [hopperBaseW + 0.16 * S, extH, 0.055 * S] }
        ];
        for (const panel of extOffsets) {
            const m = makeMesh(panel.name, bakeConvexEdgeHighlight(makeRoundedBox(panel.size[0], panel.size[1], panel.size[2], 0.014 * S, 2, 2.4)), matBody);
            m.position.set(...panel.pos);
            m.rotation.set(...panel.rot);
            chassisPivot.add(m);
        }
        const grainMound = makeMesh(
            'grain_tank_mound',
            makeSmoothBlob(0.76 * S, { wSeg: 16, hSeg: 10, amp: 0.06, freq: 3.4, scaleX: 1.02, scaleY: 0.48, scaleZ: 0.94, seed: 41 }),
            matGrain
        );
        grainMound.position.set(0, L.hullTopY + 0.24 * S, hopperZ);
        chassisPivot.add(grainMound);
    } else {
        const hopperCover = makeMesh(
            'grain_hopper_cover',
            bakeConvexEdgeHighlight(makeRoundedBox(hopperBaseW * 0.92, 0.12 * S, hopperBaseD * 0.92, 0.03 * S, 2, 2.4)),
            matStripe
        );
        hopperCover.position.set(0, L.hullTopY + 0.20 * S, hopperZ);
        chassisPivot.add(hopperCover);
    }

    const cabBasePedestal = makeMesh(
        'cab_floor_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabBeltY - L.cabFloorY + 0.08 * S, 1.44 * S, 0.045 * S, 2, 2.4)),
        matTrim
    );
    cabBasePedestal.position.set(0, (L.cabFloorY + L.cabBeltY) * 0.5 - 0.04 * S, 0.96 * S);
    chassisPivot.add(cabBasePedestal);

    const gh = buildVehicleGreenhouse('harvester_cab_gh', chassisPivot, {
        scale: S,
        beltlineY: L.cabBeltY,
        roofY: L.cabRoofY,
        cabinHalfW: L.cabW * 0.49,
        roofHalfW: L.cabW * 0.44,
        frontBotZ: 1.62 * S,
        frontTopZ: 1.44 * S,
        rearBotZ: 0.34 * S,
        rearTopZ: 0.42 * S,
        openableFrontDoors: true,
        doorFrontZ: L.cabDoorFrontZ,
        doorRearZ: L.cabDoorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.cabDoorFrontZ,
            doorRearZ: L.cabDoorRearZ,
            doorBotY: L.cabFloorY + 0.06 * S,
            beltlineY: L.cabBeltY,
            bodyHalfW: L.cabW * 0.5,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.cabW,
        groundClearance: L.cabFloorY - 0.04 * S,
        beltlineY: L.cabBeltY,
        doorFrontZ: L.cabDoorFrontZ,
        seatOffsetX: 0.0,
        seatZ: 0.90 * S,
        hudColor: beaconHex
    }, { trim: matTrim });

    const roofVisor = makeMesh(
        'cab_roof_visor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.96, 0.11 * S, 0.34 * S, 0.025 * S, 2, 2.5)),
        matBody
    );
    roofVisor.position.set(0, L.cabRoofY + 0.03 * S, 1.54 * S);
    chassisPivot.add(roofVisor);

    for (const xOff of [-0.52, -0.20, 0.20, 0.52]) {
        const pod = makeMesh(`cab_worklight_${xOff > 0 ? 'l' : 'r'}_${Math.round(Math.abs(xOff) * 100)}`, makeRoundedBox(0.16 * S, 0.08 * S, 0.07 * S, 0.014 * S, 1, 2.4), matWorkLight, false);
        pod.position.set(xOff * S, L.cabRoofY + 0.03 * S, 1.71 * S);
        chassisPivot.add(pod);
    }

    const gpsDome = makeMesh('cab_gps_receiver', makeLatheProfile([[0, 0], [0.16 * S, 0.02 * S], [0.15 * S, 0.11 * S], [0.09 * S, 0.15 * S], [0, 0.16 * S]], 14), matStripe);
    gpsDome.position.set(0, L.cabRoofY + 0.04 * S, 1.18 * S);
    chassisPivot.add(gpsDome);

    if (hasGrainExtensions) {
        const beaconGeo = makeLatheProfile([[0, 0], [0.068 * S, 0.015 * S], [0.062 * S, 0.14 * S], [0.036 * S, 0.175 * S], [0, 0.18 * S]], 12);
        for (const sgn of [-1, 1]) {
            const beacon = makeMesh(`roof_beacon_${sgn > 0 ? 'l' : 'r'}`, beaconGeo, matBeacon, false);
            beacon.position.set(sgn * 0.56 * S, L.cabRoofY + 0.04 * S, 0.64 * S);
            chassisPivot.add(beacon);
        }
        beaconGeo.dispose();
    }

    const ladderX = L.cabW * 0.5 + 0.16 * S;
    const walkwayDeck = makeMesh('cab_boarding_walkway', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.06 * S, 0.86 * S, 0.014 * S, 2, 2.4)), matSteel);
    walkwayDeck.position.set(L.cabW * 0.5 + 0.14 * S, L.cabFloorY - 0.02 * S, 0.86 * S);
    chassisPivot.add(walkwayDeck);

    for (const zRail of [0.54 * S, 1.02 * S]) {
        makeStrutBetween(`boarding_ladder_rail_${Math.round(zRail * 100)}`, [ladderX, L.groundClearance + 0.18 * S, zRail - 0.12 * S], [ladderX - 0.06 * S, L.cabFloorY + 0.62 * S, zRail], 0.024 * S, matSteel, { parent: chassisPivot });
    }
    for (let r = 0; r < 4; r++) {
        const ry = L.groundClearance + (0.34 + r * 0.30) * S;
        makeStrutBetween(`boarding_ladder_rung_${r}`, [ladderX - 0.02 * S, ry, 0.52 * S], [ladderX - 0.02 * S, ry, 0.98 * S], 0.018 * S, matSteel, { parent: chassisPivot });
    }

    const rearLadderX = -0.58 * S;
    for (const dx of [-0.18 * S, 0.18 * S]) {
        makeStrutBetween(`rear_ladder_rail_${dx > 0 ? 'l' : 'r'}`, [rearLadderX + dx, L.groundClearance + 0.24 * S, -2.66 * S], [rearLadderX + dx, L.hullTopY + 0.22 * S, -2.54 * S], 0.022 * S, matSteel, { parent: chassisPivot });
    }
    for (let r = 0; r < 6; r++) {
        const ry = L.groundClearance + (0.42 + r * 0.36) * S;
        const rz = -2.65 * S + r * 0.02 * S;
        makeStrutBetween(`rear_ladder_rung_${r}`, [rearLadderX - 0.18 * S, ry, rz], [rearLadderX + 0.18 * S, ry, rz], 0.016 * S, matSteel, { parent: chassisPivot });
    }

    const augerPivot = markNamedPart(mountPivotAtLocal('auger_pivot', chassisPivot, [L.augerPivotX, L.augerPivotY, L.augerPivotZ], {
        role: 'auger_swing', order: 'YXZ', axes: ['y'], limitsDeg: { y: [0, 95] }
    }));
    const augerHost = makeOffsetGroup(augerPivot, 'auger_offset', { rot: [0, openAmount * 1.38, 0] });

    const augerTurret = makeMesh('auger_swivel_collar', makeLatheProfile([[0, 0], [0.18 * S, 0.02 * S], [0.18 * S, 0.26 * S], [0.14 * S, 0.30 * S], [0, 0.30 * S]], 12), matTrim);
    augerTurret.position.set(0, -0.14 * S, 0);
    const augerPipePts = [
        [0, 0, 0],
        [0.06 * S, 0.08 * S, -L.augerLen * 0.45],
        [0.08 * S, 0.16 * S, -L.augerLen * 0.92],
        [0.08 * S, 0.02 * S, -L.augerLen]
    ];
    const augerPipe = markNamedPart(makeMesh('unloading_auger_tube', makeTaperedTube(augerPipePts, [L.rAuger * 1.06, L.rAuger, L.rAuger * 0.96, L.rAuger * 0.88], 16, 12), matBody));
    const augerBoot = makeMesh('auger_discharge_boot', makeLatheProfile([[0, 0], [0.11 * S, 0.02 * S], [0.14 * S, 0.28 * S], [0, 0.30 * S]], 12), matTrim);
    augerBoot.position.set(0.08 * S, -0.24 * S, -L.augerLen);
    augerHost.add(augerTurret, augerPipe, augerBoot);

    buildTelescopingPiston(
        'auger_swing_piston',
        chassisPivot,
        [L.augerPivotX - 0.18 * S, L.augerPivotY - 0.26 * S, L.augerPivotZ - 0.56 * S],
        augerHost,
        [0.06 * S, -0.06 * S, -0.82 * S],
        [0.036 * S, 0.022 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    const headerPivot = markNamedPart(mountPivotAtLocal('header_pivot', chassisPivot, [0, L.feederPivotY, L.feederPivotZ], {
        role: 'header_lift', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-18, 10] }
    }));
    const headerHost = makeOffsetGroup(headerPivot, 'header_offset', { rot: [-openAmount * 0.22, 0, 0] });

    const feederHouse = markNamedPart(makeMesh(
        'feederhouse_throat',
        bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.68 * S, 1.24 * S, 0.04 * S, 2, 2.5)),
        matTrim
    ));
    feederHouse.position.set(0, -0.10 * S, 0.56 * S);
    feederHouse.rotation.x = 0.24;
    headerHost.add(feederHouse);

    const headerZ = 1.28 * S;
    const headerY = -0.52 * S;
    const headerBackWall = markNamedPart(makeMesh(
        'header_back_trough',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, 0.62 * S, 0.34 * S, 0.035 * S, 2, 2.5)),
        matBody
    ));
    headerBackWall.position.set(0, headerY + 0.22 * S, headerZ);
    const headerFloor = makeMesh(
        'header_cutter_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headerW + 0.04 * S, 0.11 * S, 0.88 * S, 0.02 * S, 2, 2.5)),
        matTrim
    );
    headerFloor.position.set(0, headerY - 0.08 * S, headerZ + 0.30 * S);
    const cutterBar = makeMesh(
        'header_sickle_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headerW + 0.06 * S, 0.055 * S, 0.14 * S, 0.01 * S, 1, 2.4)),
        matSteel
    );
    cutterBar.position.set(0, headerY - 0.10 * S, headerZ + 0.76 * S);
    headerHost.add(headerBackWall, headerFloor, cutterBar);

    const intakeAugerDrum = makeMesh(
        'header_intake_auger',
        makeLatheProfile([[0, -L.headerW * 0.46], [0.16 * S, -L.headerW * 0.45], [0.16 * S, L.headerW * 0.45], [0, L.headerW * 0.46]], 12),
        matSteel
    );
    intakeAugerDrum.rotation.z = -Math.PI * 0.5;
    intakeAugerDrum.position.set(0, headerY + 0.14 * S, headerZ + 0.24 * S);
    headerHost.add(intakeAugerDrum);

    const dividerShape = [
        [0, 0],
        [0.98 * S, 0.02 * S],
        [1.18 * S, 0.14 * S],
        [0.86 * S, 0.36 * S],
        [0.06 * S, 0.58 * S],
        [0, 0.52 * S]
    ];
    const dividerGeo = makeBeveledExtrude(dividerShape, 0.12 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.02 * S, bevelSegments: 2 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const divider = makeMesh(`crop_divider_${tag}`, dividerGeo, matBody);
        divider.position.set(sgn * (L.headerW * 0.5 - 0.02 * S), headerY - 0.12 * S, headerZ - 0.06 * S);
        headerHost.add(divider);

        const reelArm = makeMesh(`reel_support_arm_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.10 * S, 0.88 * S, 0.015 * S, 2, 2.4)), matTrim);
        reelArm.position.set(sgn * (L.headerW * 0.48), headerY + 0.56 * S, headerZ + 0.30 * S);
        reelArm.rotation.x = -0.18;
        headerHost.add(reelArm);
    }
    dividerGeo.dispose();

    const reelPivot = markNamedPart(mountPivotAtLocal('reel_pivot', headerHost, [0, headerY + 0.62 * S, headerZ + 0.66 * S], {
        role: 'harvester_reel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'x' }
    }));

    const reelShaft = makeMesh(
        'reel_center_shaft',
        makeLatheProfile([[0, -L.headerW * 0.48], [0.065 * S, -L.headerW * 0.47], [0.065 * S, L.headerW * 0.47], [0, L.headerW * 0.48]], 10),
        matSteel
    );
    reelShaft.rotation.z = -Math.PI * 0.5;
    reelPivot.add(reelShaft);

    const spiderXList = [-L.headerW * 0.44, 0, L.headerW * 0.44];
    for (let si = 0; si < spiderXList.length; si++) {
        const sx = spiderXList[si];
        for (let k = 0; k < 6; k++) {
            const ang = (k / 6) * Math.PI * 2;
            const py = Math.cos(ang) * L.rReel;
            const pz = Math.sin(ang) * L.rReel;
            makeStrutBetween(`reel_spoke_${si}_${k}`, [sx, 0, 0], [sx, py, pz], 0.018 * S, matReel, { parent: reelPivot });
        }
    }
    for (let k = 0; k < 6; k++) {
        const ang = (k / 6) * Math.PI * 2;
        const py = Math.cos(ang) * L.rReel;
        const pz = Math.sin(ang) * L.rReel;
        const bar = makeMesh(`reel_tine_bar_${k}`, makeRoundedBox(L.headerW * 0.92, 0.036 * S, 0.044 * S, 0.008 * S, 1, 2.4), matReel);
        bar.position.set(0, py, pz);
        bar.rotation.x = ang;
        reelPivot.add(bar);
    }

    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `header_lift_piston_${sgn > 0 ? 'l' : 'r'}`,
            chassisPivot,
            [sgn * 0.48 * S, L.groundClearance + 0.14 * S, L.frontAxleZ + 0.42 * S],
            headerHost,
            [sgn * 0.48 * S, -0.26 * S, 0.72 * S],
            [0.046 * S, 0.028 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.0 }
        );
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`front_headlight_bezel_${tag}`, makeRecessedPanel(0.26 * S, 0.13 * S, 0.07 * S, 0.018 * S, 0.03 * S, 0.006 * S), matTrim);
        hlBezel.position.set(sgn * 0.62 * S, L.cabFloorY + 0.14 * S, 1.66 * S);
        const hlLens = makeMesh(`front_headlight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matWorkLight, false);
        hlLens.position.set(sgn * 0.62 * S, L.cabFloorY + 0.14 * S, 1.69 * S);
        chassisPivot.add(hlBezel, hlLens);
    }

    const axleConfigs = [
        { tag: 'f', zPos: L.frontAxleZ, rWheel: L.rWheelFront, tireW: L.tireWFront, trackHalfW: L.frontTrackHalfW, canSteer: false, spokes: 6 },
        { tag: 'r', zPos: L.rearAxleZ, rWheel: L.rWheelRear, tireW: L.tireWRear, trackHalfW: L.rearTrackHalfW, canSteer: true, spokes: 5 }
    ];
    for (const ax of axleConfigs) {
        makeStrutBetween(`axle_beam_${ax.tag}`, [-ax.trackHalfW, ax.rWheel, ax.zPos], [ax.trackHalfW, ax.rWheel, ax.zPos], 0.075 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = ax.canSteer
                ? mountPivotAtLocal(`steer_${ax.tag}${side}_pivot`, chassisPivot, [sgn * ax.trackHalfW, ax.rWheel, ax.zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-34, 34] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${ax.tag}${side}_pivot`, host, ax.canSteer ? [0, 0, 0] : [sgn * ax.trackHalfW, ax.rWheel, ax.zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${ax.tag}${side}`, wPivot, {
                scale: S, wheelR: ax.rWheel, tireW: ax.tireW, side, spokeCount: ax.spokes
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0, L.cabFloorY + 0.34 * S, 0.90 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('auger_discharge', augerHost, [0.08 * S, -0.30 * S, -L.augerLen], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_trail', 'vfx_impact'] });
    addSocket('header_center', headerHost, [0, headerY, headerZ + 0.78 * S], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('rear_hitch', chassisPivot, [0, L.groundClearance + 0.22 * S, -2.66 * S], [0, Math.PI, 0], { accepts: ['prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_harvester_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(headerHost, { name: 'col_harvester_header', type: 'box', parentNode: headerHost, layer: 'vehicle' });
    addAutoCollider(augerHost, { name: 'col_harvester_auger', type: 'box', parentNode: augerHost, layer: 'vehicle' });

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
            wheelRadius: Number(L.rWheelFront.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)),
            headerWidth: Number(L.headerW.toFixed(4))
        }
    });
}