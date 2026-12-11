// Asset: pickup_truck | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Wide-body stylized hero utility pickup truck with recessed cargo bed, articulated doors & tailgate, rollbar light rack, and 4x4 suspension.

export const meta = {
    id: 'pickup_truck',
    name: 'Utility Pickup Truck',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'openable_tailgate', 'cargo_carrier'],
    sceneTags: ['vehicle', 'truck', 'pickup', 'utility', 'offroad', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranch_crimson', options: ['ranch_crimson', 'forest_ranger', 'desert_sand', 'slate_workhorse'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 1.62, min: 1.36, max: 1.92, step: 0.14 },
        hasRollbarRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranch 4x4 Hero', values: { colorway: 'ranch_crimson', accentColor: '', bedLength: 1.62, hasRollbarRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short-Bed Street', values: { colorway: 'slate_workhorse', accentColor: '', bedLength: 1.36, hasRollbarRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Long-Bed Overland Open', values: { colorway: 'forest_ranger', accentColor: '', bedLength: 1.92, hasRollbarRack: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Trail Patrol', values: { colorway: 'slate_workhorse', accentColor: '#FF9E2C', bedLength: 1.62, hasRollbarRack: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Desert Utility Open', values: { colorway: 'desert_sand', accentColor: '#00E5FF', bedLength: 1.76, hasRollbarRack: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['flatbed_cargo_truck', 'offroad_4x4_suv', 'utility_trailer', 'city_asphalt_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranch_crimson', 'forest_ranger', 'desert_sand', 'slate_workhorse'], 'ranch_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 1.36, 1.92, 1.62);
    const hasRollbarRack = options.hasRollbarRack !== undefined ? Boolean(options.hasRollbarRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hasRollbarRack, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ranch_crimson: { body: '#B8333E', trim: '#232830', rim: '#C4CFD9', caliper: '#E63946', accent: '#E0483E', light: '#FFF4D6' },
        forest_ranger: { body: '#2E6B47', trim: '#20262B', rim: '#B8C2CC', caliper: '#D4A24C', accent: '#D9822B', light: '#FFECC2' },
        desert_sand: { body: '#C9A875', trim: '#2A2724', rim: '#3A414A', caliper: '#E05A2B', accent: '#C93B4B', light: '#FFF2CC' },
        slate_workhorse: { body: '#495566', trim: '#1D2229', rim: '#B8C4D0', caliper: '#00E5FF', accent: '#FF9E2C', light: '#E6F7FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranch_crimson;
    const lightHex = resolveHex(accentColor, pal.light);

    const cabAndNose = 2.66;
    const totalLen = (cabAndNose + bedLength) * S;
    const halfL = totalLen * 0.5;
    const doorFrontZ = halfL - 1.24 * S;
    const doorRearZ = doorFrontZ - 0.94 * S;
    const cabRearZ = doorRearZ - 0.24 * S;
    const bedFrontZ = cabRearZ - 0.04 * S;
    const bedRearZ = -halfL + 0.09 * S;

    const L = strictLayout({
        S,
        length: totalLen,
        halfL,
        width: 1.96 * S,
        groundClearance: 0.28 * S,
        beltlineY: 0.96 * S,
        roofY: 1.66 * S,
        rWheel: 0.43 * S,
        tireW: 0.31 * S,
        frontAxleZ: halfL - 0.72 * S,
        rearAxleZ: -halfL + 0.82 * S,
        trackHalfW: 0.85 * S,
        doorFrontZ,
        doorRearZ,
        cabRearZ,
        bedFrontZ,
        bedRearZ,
        bedLen: bedFrontZ - bedRearZ,
        bedFloorY: 0.62 * S,
        bedInnerHalfW: 0.82 * S,
        rBar: 0.036 * S
    });

    const matBody = makeMat('mat_pickup_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint, metalness: 0.16, hdrClearcoat: 0.78
    });
    const matTrim = makeMat('mat_pickup_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'panel_lines'
    });
    const matBedliner = makeMat('mat_pickup_bedliner', 'secondary_trim', {
        color: '#1C2026', roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matInterior = makeMat('mat_pickup_interior', 'cloth_accent', {
        color: '#343942', roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matTire = makeMat('mat_pickup_tire', 'secondary_trim', {
        color: '#1E2228', roughness: roleProfile.roughnessLadder.rubberTire, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_pickup_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_pickup_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_pickup_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_pickup_chrome', 'metal_hardware', {
        color: '#D4DEE8', roughness: roleProfile.roughnessLadder.chromePiston, metalness: 0.58, hdrMetalness: 0.94
    });
    const matAccent = makeMat('mat_pickup_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.36, metalness: 0.12
    });
    const matGlass = makeMat('mat_pickup_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: roleProfile.roughnessLadder.glassCanopy, metalness: 0.15,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_pickup_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAmber = makeMat('mat_pickup_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.24,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });
    const matTaillight = makeMat('mat_pickup_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matTailgateDecal = makeCanvasDecal('mat_tailgate_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(16, 18, w - 32, h - 36);
        ctx.strokeStyle = '#D4DEE8';
        ctx.lineWidth = 6;
        ctx.strokeRect(24, 26, w - 48, h - 52);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RANGER 4X4', w * 0.5, h * 0.40, w - 72);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('HEAVY DUTY • OP-404', w * 0.5, h * 0.72, w - 80);
    }, { width: 512, height: 192, roughness: 0.35, metalness: 0.25 });

    const matHoodBadge = makeCanvasDecal('mat_hood_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fillStyle = '#1E232B';
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#D4A24C';
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('4x4', w * 0.5, h * 0.52, w * 0.68);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranch_crimson;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_pickup_body) matByName.mat_pickup_body.color.set(p.body);
        if (matByName.mat_pickup_trim) matByName.mat_pickup_trim.color.set(p.trim);
        if (matByName.mat_pickup_rim) matByName.mat_pickup_rim.color.set(p.rim);
        if (matByName.mat_pickup_caliper) matByName.mat_pickup_caliper.color.set(p.caliper);
        if (matByName.mat_pickup_accent) matByName.mat_pickup_accent.color.set(p.accent);
        if (matByName.mat_pickup_headlight) {
            matByName.mat_pickup_headlight.color.set(lx);
            setDayEmissive(matByName.mat_pickup_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_pickup_headlight, lx, 1.55);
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
        hoodSlopeDrop: 0.08 * S,
        hoodLength: 1.05 * S,
        trunkSlopeDrop: 0.0,
        trunkLength: 0.0,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.16 * S },
        cockpitCutout: { zRear: L.bedRearZ, zFront: L.bedFrontZ, floorY: L.bedFloorY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('pickup_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const hoodDome = makeMesh('hood_power_dome', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.065 * S, 0.92 * S, 0.022 * S, 2, 2.5, 0.88)), matBody);
    hoodDome.position.set(0, L.beltlineY + 0.012 * S, L.doorFrontZ + 0.56 * S);
    chassisPivot.add(hoodDome);
    mountSurfaceDecal('hood_4x4_badge', hoodDome, matHoodBadge, [0.22 * S, 0.22 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.26 * S], parent: chassisPivot
    });

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.20 * S, 0.24 * S, 0.024 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.10 * S, L.halfL + 0.04 * S);
    const skidPlate = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(1.08 * S, 0.05 * S, 0.34 * S, 0.012 * S, 2, 2.5)), matChrome);
    skidPlate.position.set(0, L.groundClearance - 0.01 * S, L.halfL - 0.06 * S);
    skidPlate.rotation.x = -0.34;
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.56, 0.32 * S, 0.09 * S, 0.028 * S, 0.05 * S, 0.01 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.42 * S, L.halfL - 0.006 * S);
    chassisPivot.add(frontBumper, skidPlate, frontGrille);

    for (let i = -1; i <= 1; i++) {
        const slat = makeMesh(`grille_slat_${i + 1}`, makeRoundedBox(L.width * 0.49, 0.032 * S, 0.034 * S, 0.008 * S, 1, 2.6), matChrome);
        slat.position.set(0, L.groundClearance + 0.42 * S + i * 0.08 * S, L.halfL + 0.026 * S);
        chassisPivot.add(slat);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hook = makeMesh(`tow_hook_${tag}`, makeRoundedBox(0.075 * S, 0.065 * S, 0.12 * S, 0.018 * S, 2, 2.4), matAccent);
        hook.position.set(sgn * 0.44 * S, L.groundClearance + 0.06 * S, L.halfL + 0.14 * S);

        const hlY = L.beltlineY - 0.24 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.22 * S, 0.08 * S, 0.022 * S, 0.04 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.74 * S, hlY, L.halfL - 0.008 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.10 * S, 0.026 * S, 0.01 * S, 1, 2.8), matHeadlight, false);
        hlLens.position.set(sgn * 0.74 * S, hlY + 0.032 * S, L.halfL + 0.02 * S);
        const turnLens = makeMesh(`turn_signal_${tag}`, makeRoundedBox(0.24 * S, 0.045 * S, 0.024 * S, 0.008 * S, 1, 2.8), matAmber, false);
        turnLens.position.set(sgn * 0.74 * S, hlY - 0.056 * S, L.halfL + 0.018 * S);
        const fogLens = makeMesh(`fog_light_${tag}`, makeRoundedBox(0.16 * S, 0.07 * S, 0.024 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        fogLens.position.set(sgn * 0.70 * S, L.groundClearance + 0.10 * S, L.halfL + 0.155 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.18 * S, 0.30 * S, 0.07 * S, 0.018 * S, 0.03 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.84 * S, L.beltlineY - 0.18 * S, -L.halfL + 0.008 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.12 * S, 0.22 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.84 * S, L.beltlineY - 0.18 * S, -L.halfL - 0.018 * S);

        chassisPivot.add(hook, hlBezel, hlLens, turnLens, fogLens, tlBezel, tlLens);
    }

    const gh = buildVehicleGreenhouse('pickup_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.45,
        roofHalfW: L.width * 0.39,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.34 * S,
        rearBotZ: L.cabRearZ,
        rearTopZ: L.cabRearZ + 0.10 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.16 * S,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S,
        hudColor: lightHex
    }, { trim: matTrim, interior: matInterior });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const boardZ = (L.doorFrontZ + L.doorRearZ) * 0.5;
        const boardLen = (L.doorFrontZ - L.doorRearZ) + 0.32 * S;
        const board = makeMesh(`running_board_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.055 * S, boardLen, 0.014 * S, 2, 2.5)), matTrim);
        board.position.set(sgn * (L.width * 0.5 + 0.05 * S), L.groundClearance + 0.04 * S, boardZ);
        chassisPivot.add(board);
        makeStrutBetween(`board_bracket_f_${tag}`, [sgn * (L.width * 0.42), L.groundClearance + 0.05 * S, boardZ + boardLen * 0.32], [sgn * (L.width * 0.5 + 0.04 * S), L.groundClearance + 0.04 * S, boardZ + boardLen * 0.32], 0.022 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween(`board_bracket_r_${tag}`, [sgn * (L.width * 0.42), L.groundClearance + 0.05 * S, boardZ - boardLen * 0.32], [sgn * (L.width * 0.5 + 0.04 * S), L.groundClearance + 0.04 * S, boardZ - boardLen * 0.32], 0.022 * S, matTrim, { parent: chassisPivot });
    }

    const bedCenterZ = (L.bedFrontZ + L.bedRearZ) * 0.5;
    const bedFloorMat = makeMesh('bed_floor_liner', makeRoundedBox(L.bedInnerHalfW * 2.0, 0.028 * S, L.bedLen - 0.04 * S, 0.008 * S, 1, 2.6), matBedliner);
    bedFloorMat.position.set(0, L.bedFloorY + 0.01 * S, bedCenterZ);
    const bedBulkhead = makeMesh('bed_front_bulkhead', makeRoundedBox(L.bedInnerHalfW * 2.0, L.beltlineY - L.bedFloorY - 0.02 * S, 0.05 * S, 0.01 * S, 1, 2.6), matBedliner);
    bedBulkhead.position.set(0, (L.bedFloorY + L.beltlineY) * 0.5, L.bedFrontZ - 0.02 * S);
    chassisPivot.add(bedFloorMat, bedBulkhead);

    for (let i = -2; i <= 2; i++) {
        const rib = makeMesh(`bed_floor_rib_${i + 2}`, makeRoundedBox(0.055 * S, 0.018 * S, L.bedLen - 0.12 * S, 0.006 * S, 1, 2.6), matTrim);
        rib.position.set(i * 0.26 * S, L.bedFloorY + 0.026 * S, bedCenterZ);
        chassisPivot.add(rib);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railCap = makeMesh(`bed_rail_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, L.bedLen + 0.08 * S, 0.01 * S, 2, 2.5)), matTrim);
        railCap.position.set(sgn * (L.width * 0.5 - 0.055 * S), L.beltlineY + 0.018 * S, bedCenterZ);
        const whHump = makeMesh(`bed_wheelhouse_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.24 * S, 0.84 * S, 0.045 * S, 2, 2.4)), matBedliner);
        whHump.position.set(sgn * (L.bedInnerHalfW - 0.09 * S), L.bedFloorY + 0.11 * S, L.rearAxleZ);
        chassisPivot.add(railCap, whHump);
    }

    const toolbox = makeMesh('bed_toolbox', bakeConvexEdgeHighlight(makeRoundedBox(L.bedInnerHalfW * 1.92, 0.34 * S, 0.42 * S, 0.022 * S, 2, 2.5)), matChrome);
    toolbox.position.set(0, L.bedFloorY + 0.19 * S, L.bedFrontZ - 0.26 * S);
    chassisPivot.add(toolbox);
    for (const sgn of [-1, 1]) {
        const latch = makeMesh(`toolbox_latch_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.10 * S, 0.05 * S, 0.04 * S, 0.008 * S, 1, 2.5), matTrim);
        latch.position.set(sgn * 0.48 * S, L.bedFloorY + 0.28 * S, L.bedFrontZ - 0.47 * S);
        chassisPivot.add(latch);
    }

    const jerrycan = makeMesh('bed_jerrycan_r', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.36 * S, 0.28 * S, 0.025 * S, 2, 2.4)), matAccent);
    jerrycan.position.set(-L.bedInnerHalfW + 0.31 * S, L.bedFloorY + 0.20 * S, L.rearAxleZ + 0.08 * S);
    jerrycan.rotation.y = 0.14;
    const jerryCap = makeMesh('bed_jerrycan_cap', makeLatheProfile([[0, 0], [0.026 * S, 0], [0.028 * S, 0.05 * S], [0, 0.05 * S]], 8), matTrim);
    jerryCap.position.set(-L.bedInnerHalfW + 0.31 * S, L.bedFloorY + 0.37 * S, L.rearAxleZ + 0.14 * S);
    chassisPivot.add(jerrycan, jerryCap);

    const fuelDoor = makeMesh('fuel_door_bezel_l', makeRecessedPanel(0.036 * S, 0.18 * S, 0.20 * S, 0.016 * S, 0.016 * S, 0.006 * S, { upAxis: '+x' }), matTrim);
    fuelDoor.position.set(L.width * 0.5 - 0.006 * S, L.beltlineY - 0.16 * S, L.rearAxleZ + 0.52 * S);
    chassisPivot.add(fuelDoor);

    const cbBase = makeMesh('cb_antenna_base_r', makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.07 * S], [0, 0.07 * S]], 8), matChrome);
    cbBase.position.set(-L.width * 0.5 + 0.06 * S, L.beltlineY + 0.02 * S, L.doorFrontZ + 0.14 * S);
    const cbMast = makeMesh('cb_antenna_mast_r', makeTaperedTube([[0, 0, 0], [-0.03 * S, 0.52 * S, -0.05 * S], [-0.07 * S, 1.04 * S, -0.14 * S]], [0.012 * S, 0.008 * S, 0.005 * S], 10, 6), matTrim);
    cbMast.position.set(-L.width * 0.5 + 0.06 * S, L.beltlineY + 0.08 * S, L.doorFrontZ + 0.14 * S);
    const cbTip = makeMesh('cb_antenna_tip_r', makeRoundedBox(0.022 * S, 0.032 * S, 0.022 * S, 0.008 * S, 1, 2.5), matAccent);
    cbTip.position.set(-L.width * 0.5 - 0.01 * S, L.beltlineY + 1.12 * S, L.doorFrontZ);
    chassisPivot.add(cbBase, cbMast, cbTip);

    if (hasRollbarRack) {
        const rbX = L.width * 0.5 - 0.06 * S;
        const rbTopY = L.roofY + 0.04 * S;
        const rbZ = L.bedFrontZ - 0.08 * S;
        const rollArchPts = [
            [rbX, L.beltlineY, rbZ],
            [rbX, L.beltlineY + 0.34 * S, rbZ],
            [rbX - 0.10 * S, rbTopY, rbZ],
            [-rbX + 0.10 * S, rbTopY, rbZ],
            [-rbX, L.beltlineY + 0.34 * S, rbZ],
            [-rbX, L.beltlineY, rbZ]
        ];
        chassisPivot.add(markNamedPart(makeMesh('bed_rollbar_arch', makeTaperedTube(rollArchPts, L.rBar, 20, 8), matTrim)));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`rollbar_kicker_${tag}`, [sgn * (rbX - 0.06 * S), rbTopY - 0.05 * S, rbZ], [sgn * rbX, L.beltlineY + 0.01 * S, rbZ - Math.min(0.92 * S, L.bedLen * 0.62)], L.rBar * 0.92, matTrim, { parent: chassisPivot, embed: 0.025 * S });
        }

        const lightBarHousing = makeMesh('rollbar_light_housing', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.11 * S, 0.14 * S, 0.02 * S, 2, 2.5)), matTrim);
        lightBarHousing.position.set(0, rbTopY + 0.075 * S, rbZ + 0.02 * S);
        chassisPivot.add(lightBarHousing);
        for (let i = 0; i < 4; i++) {
            const px = (-0.42 + i * 0.28) * S;
            const podLens = makeMesh(`rollbar_light_lens_${i}`, makeRoundedBox(0.20 * S, 0.065 * S, 0.026 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
            podLens.position.set(px, rbTopY + 0.075 * S, rbZ + 0.09 * S);
            chassisPivot.add(podLens);
        }

        const recoveryBoard = makeMesh('recovery_board_r', bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.26 * S, 0.78 * S, 0.012 * S, 2, 2.4)), matAccent);
        recoveryBoard.position.set(-rbX - 0.045 * S, L.beltlineY + 0.24 * S, rbZ - 0.42 * S);
        recoveryBoard.rotation.x = 0.52;
        chassisPivot.add(recoveryBoard);

        const bullPts = [
            [0.54 * S, L.groundClearance + 0.10 * S, L.halfL + 0.10 * S],
            [0.48 * S, L.groundClearance + 0.56 * S, L.halfL + 0.16 * S],
            [-0.48 * S, L.groundClearance + 0.56 * S, L.halfL + 0.16 * S],
            [-0.54 * S, L.groundClearance + 0.10 * S, L.halfL + 0.10 * S]
        ];
        chassisPivot.add(makeMesh('front_bullbar', makeTaperedTube(bullPts, 0.032 * S, 16, 8), matTrim));
        makeStrutBetween('bullbar_crossbar', [-0.49 * S, L.groundClearance + 0.34 * S, L.halfL + 0.14 * S], [0.49 * S, L.groundClearance + 0.34 * S, L.halfL + 0.14 * S], 0.026 * S, matTrim, { parent: chassisPivot, embed: 0.02 * S });
    }

    const tailgateH = L.beltlineY - L.bedFloorY + 0.02 * S;
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedFloorY, -L.halfL + 0.04 * S], {
        role: 'tailgate_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-90, 0] }
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-openAmount * 1.48, 0, 0] });
    const tailgatePanel = makeMesh('tailgate_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.34 * S, tailgateH, 0.08 * S, 0.016 * S, 2, 2.5)), matBody);
    tailgatePanel.position.set(0, tailgateH * 0.5, 0);
    const tailgateCap = makeMesh('tailgate_top_cap', makeRoundedBox(L.width - 0.34 * S, 0.036 * S, 0.095 * S, 0.01 * S, 1, 2.5), matTrim);
    tailgateCap.position.set(0, tailgateH + 0.008 * S, 0);
    const tailgateHandle = makeMesh('tailgate_handle', makeRecessedPanel(0.24 * S, 0.075 * S, 0.03 * S, 0.016 * S, 0.016 * S, 0.005 * S), matTrim);
    tailgateHandle.rotation.y = Math.PI;
    tailgateHandle.position.set(0, tailgateH - 0.07 * S, -0.042 * S);
    tailgateOffset.add(tailgatePanel, tailgateCap, tailgateHandle);
    mountSurfaceDecal('tailgate_brand_decal', tailgatePanel, matTailgateDecal, [0.76 * S, 0.22 * S], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.03 * S], parent: tailgateOffset
    });

    const rearBumper = makeMesh('rear_step_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.18 * S, 0.22 * S, 0.022 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.halfL - 0.05 * S);
    const towHitch = makeMesh('rear_tow_hitch', makeRoundedBox(0.12 * S, 0.10 * S, 0.18 * S, 0.014 * S, 1, 2.5), matTrim);
    towHitch.position.set(0, L.groundClearance + 0.02 * S, -L.halfL - 0.10 * S);
    chassisPivot.add(rearBumper, towHitch);

    const exhaustGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.046 * S, 0.22 * S], [0.034 * S, 0.22 * S], [0, 0.18 * S]], 10);
    exhaustGeo.rotateZ(Math.PI * 0.5);
    const sideExhaust = makeMesh('side_exhaust_tip_r', exhaustGeo, matChrome);
    sideExhaust.position.set(-L.width * 0.5 + 0.06 * S, L.groundClearance + 0.04 * S, L.rearAxleZ - 0.54 * S);
    chassisPivot.add(sideExhaust);
    exhaustGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const frameRail = makeMesh(`chassis_frame_rail_${tag}`, makeRoundedBox(0.10 * S, 0.12 * S, L.length * 0.84, 0.012 * S, 1, 2.5), matTrim);
        frameRail.position.set(sgn * 0.42 * S, L.groundClearance + 0.08 * S, 0);
        chassisPivot.add(frameRail);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matTrim, { parent: chassisPivot });
        const diff = makeMesh(`diff_housing_${axleTag}`, makeRoundedBox(0.22 * S, 0.20 * S, 0.22 * S, 0.06 * S, 2, 2.3), matTrim);
        diff.position.set(0, L.rWheel, zPos);
        chassisPivot.add(diff);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.40 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0.34 * S, L.bedFloorY + 0.03 * S, bedCenterZ - 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [-0.34 * S, L.bedFloorY + 0.03 * S, bedCenterZ - 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_pickup_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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