// Asset: snowplow_blade_truck | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center
// Articulated hydraulic snowplow blade truck with openable cab doors and modular rear salt spreader.

export const meta = {
    id: 'snowplow_blade_truck',
    name: 'Snowplow Blade Truck',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'articulated_plow'],
    sceneTags: ['vehicle', 'truck', 'snowplow', 'winter', 'municipal', 'utility', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'municipal_amber', options: ['municipal_amber', 'alpine_crimson', 'arctic_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        truckLength: { type: 'number', group: 'proportion', default: 4.42, min: 4.10, max: 4.80, step: 0.14 },
        hasSaltSpreader: { type: 'boolean', group: 'structure', default: true },
        plowLift: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Municipal Plow', values: { colorway: 'municipal_amber', accentColor: '', truckLength: 4.42, hasSaltSpreader: true, plowLift: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Utility Plow', values: { colorway: 'alpine_crimson', accentColor: '', truckLength: 4.10, hasSaltSpreader: false, plowLift: 0.2, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Highway Plow', values: { colorway: 'municipal_amber', accentColor: '', truckLength: 4.80, hasSaltSpreader: true, plowLift: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Blizzard Night Shift', values: { colorway: 'arctic_blue', accentColor: '#FF9E2C', truckLength: 4.56, hasSaltSpreader: true, plowLift: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Alpine Flatbed Plow', values: { colorway: 'alpine_crimson', accentColor: '#00E5FF', truckLength: 4.42, hasSaltSpreader: false, plowLift: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['road_salt_spreader_trailer', 'municipal_grit_silo', 'heated_highway_sign_gantry', 'winter_road_crew_operator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, inferHeroMechVehicleRoleProfile,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['municipal_amber', 'alpine_crimson', 'arctic_blue'], 'municipal_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const truckLength = clamp(options.truckLength, 4.10, 4.80, 4.42);
    const hasSaltSpreader = options.hasSaltSpreader !== undefined ? Boolean(options.hasSaltSpreader) : true;
    const plowLift = clamp(options.plowLift, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, truckLength, hasSaltSpreader, plowLift, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        municipal_amber: { body: '#E88B1A', blade: '#F2A91D', bed: '#424954', trim: '#252A33', rim: '#C2CDD8', caliper: '#D6453A', beacon: '#FF9E2C', head: '#FFF2D6' },
        alpine_crimson: { body: '#C93B4B', blade: '#E89B25', bed: '#3A414C', trim: '#22262E', rim: '#CFD8E0', caliper: '#FFBE0B', beacon: '#FF9E2C', head: '#FFF4DE' },
        arctic_blue: { body: '#2F6FD6', blade: '#EEF5FB', bed: '#384352', trim: '#1E242E', rim: '#C6D1DC', caliper: '#00E5FF', beacon: '#00E5FF', head: '#E6F7FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.municipal_amber;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const lenM = truckLength * S;
    const frontAxleZVal = lenM * 0.30;
    const rearAxleZVal = -lenM * 0.29;
    const rWheelVal = 0.45 * S;
    const doorFrontZVal = frontAxleZVal - rWheelVal - 0.11 * S;
    const doorRearZVal = doorFrontZVal - 0.94 * S;
    const cabRearBotZVal = doorRearZVal - 0.08 * S;
    const bedFrontZVal = cabRearBotZVal - 0.08 * S;
    const bedRearZVal = -lenM * 0.5 + 0.04 * S;

    const L = strictLayout({
        S,
        length: lenM,
        width: 2.04 * S,
        halfW: 1.02 * S,
        groundClearance: 0.32 * S,
        beltlineY: 1.16 * S,
        roofY: 2.04 * S,
        rWheel: rWheelVal,
        tireW: 0.34 * S,
        frontAxleZ: frontAxleZVal,
        rearAxleZ: rearAxleZVal,
        trackHalfW: 0.88 * S,
        doorFrontZ: doorFrontZVal,
        doorRearZ: doorRearZVal,
        doorBotY: 0.56 * S,
        cabFrontTopZ: doorFrontZVal - 0.24 * S,
        cabRearBotZ: cabRearBotZVal,
        cabRearTopZ: cabRearBotZVal - 0.06 * S,
        bedFrontZ: bedFrontZVal,
        bedRearZ: bedRearZVal,
        bedFloorY: 0.96 * S,
        bedLen: bedFrontZVal - bedRearZVal,
        bedMidZ: (bedFrontZVal + bedRearZVal) * 0.5,
        plowWidth: 2.54 * S,
        plowHeight: 0.82 * S,
        plowLiftZ: lenM * 0.5 + 0.06 * S,
        plowLiftY: 0.44 * S,
        plowArmLen: 0.62 * S,
        rTank: 0.15 * S,
        rStack: 0.052 * S,
        rDisc: 0.22 * S,
        hasSaltSpreader: hasSaltSpreader ? 1 : 0
    });

    const matBody = makeMat('mat_plow_body', 'primary_surface', { color: pal.body, roughness: 0.24, metalness: 0.12, hdrClearcoat: 0.65, weathering: 'subtle' });
    const matBlade = makeMat('mat_plow_blade', 'primary_surface', { color: pal.blade, roughness: 0.28, metalness: 0.18, hdrClearcoat: 0.45, weathering: 'subtle' });
    const matBed = makeMat('mat_plow_bed', 'secondary_trim', { color: pal.bed, roughness: 0.52, metalness: 0.34, hdrMetalness: 0.72, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_plow_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'rubber' });
    const matSteel = makeMat('mat_plow_steel', 'metal_hardware', { color: '#7D8794', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88 });
    const matDarkIron = makeMat('mat_plow_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82 });
    const matChrome = makeMat('mat_plow_chrome', 'metal_hardware', { color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94 });
    const matTire = makeMat('mat_plow_tire', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_plow_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_plow_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_plow_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_plow_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matSalt = makeMat('mat_plow_salt', 'stone_mineral', { color: '#DFE7EE', roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matMarker = makeMat('mat_plow_marker', 'cloth_accent', { color: '#FF5A1F', roughness: 0.44, metalness: 0.04 });
    const matHeadlight = makeMat('mat_plow_headlight', 'emissive_core', {
        color: pal.head, roughness: 0.12, metalness: 0.05,
        emissive: pal.head, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: pal.head, dayEmissiveIntensity: 0.28, nightEmissive: pal.head, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_plow_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.6 : 0.45,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.45, nightEmissive: beaconHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_plow_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const doorBadgeMat = makeCanvasDecal('mat_plow_door_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242E';
        ctx.fillRect(14, 18, w - 28, h - 36);
        ctx.strokeStyle = '#F2A91D';
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 24, w - 40, h - 48);
        ctx.fillStyle = '#F2A91D';
        for (let i = 0; i < 4; i++) {
            ctx.beginPath();
            ctx.moveTo(40 + i * 36, h - 42);
            ctx.lineTo(60 + i * 36, h - 42);
            ctx.lineTo(74 + i * 36, h - 68);
            ctx.lineTo(54 + i * 36, h - 68);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('WINTER OPS', 44, 96, w - 160);
        ctx.fillStyle = '#F2A91D';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('UNIT 04', 44, 144, w - 160);
        ctx.strokeStyle = '#8FD3F4';
        ctx.lineWidth = 6;
        const cx = w - 92;
        const cy = h * 0.5;
        for (let a = 0; a < 3; a++) {
            const rad = (a * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(cx - Math.cos(rad) * 34, cy - Math.sin(rad) * 34);
            ctx.lineTo(cx + Math.cos(rad) * 34, cy + Math.sin(rad) * 34);
            ctx.stroke();
        }
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.06 });

    const hazardDecalMat = makeCanvasDecal('mat_plow_hazard_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#F2A91D';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E222A';
        const stripeW = 48;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.7, 0);
            ctx.lineTo(x + h * 0.7, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#1E222A';
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.municipal_amber;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_plow_body) matByName.mat_plow_body.color.set(p.body);
        if (matByName.mat_plow_blade) matByName.mat_plow_blade.color.set(p.blade);
        if (matByName.mat_plow_bed) matByName.mat_plow_bed.color.set(p.bed);
        if (matByName.mat_plow_rim) matByName.mat_plow_rim.color.set(p.rim);
        if (matByName.mat_plow_caliper) matByName.mat_plow_caliper.color.set(p.caliper);
        if (matByName.mat_plow_beacon) {
            matByName.mat_plow_beacon.color.set(bx);
            setDayEmissive(matByName.mat_plow_beacon, bx, 0.45);
            setNightEmissive(matByName.mat_plow_beacon, bx, 1.6);
        }
        if (matByName.mat_plow_headlight) {
            matByName.mat_plow_headlight.color.set(p.head);
            setDayEmissive(matByName.mat_plow_headlight, p.head, 0.28);
            setNightEmissive(matByName.mat_plow_headlight, p.head, 1.55);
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
        hoodLength: L.length * 0.5 - L.doorFrontZ,
        hoodSlopeDrop: 0.14 * S,
        trunkLength: L.cabRearBotZ - (-L.length * 0.5),
        trunkSlopeDrop: 0.20 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.065 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.065 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    // Front heavy push bumper, recessed chrome grille, headlights & auxiliary plow lamps
    const frontBumper = makeMesh('front_push_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.22 * S, 0.22 * S, 0.022 * S, 2, 2.4)), matDarkIron);
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.02 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.54, 0.44 * S, 0.09 * S, 0.032 * S, 0.05 * S, 0.010 * S), matChrome);
    frontGrille.position.set(0, L.groundClearance + 0.48 * S, L.length * 0.5 - 0.01 * S);
    chassisPivot.add(frontBumper, frontGrille);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.width * 0.46, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.6), matDarkIron);
        slat.position.set(0, L.groundClearance + (0.35 + i * 0.088) * S, L.length * 0.5 + 0.006 * S);
        chassisPivot.add(slat);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, L.groundClearance + 0.46 * S, L.length * 0.5 - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.10 * S, 0.028 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.72 * S, L.groundClearance + 0.46 * S, L.length * 0.5 + 0.018 * S);

        // Elevated auxiliary plow lamps mounted on fender brackets so they shine over the blade
        const auxPost = makeMesh(`aux_lamp_post_${tag}`, makeRoundedBox(0.05 * S, 0.24 * S, 0.06 * S, 0.008 * S, 1, 2.5), matDarkIron);
        auxPost.position.set(sgn * 0.80 * S, L.beltlineY - 0.04 * S, L.length * 0.5 - 0.16 * S);
        const auxBody = makeMesh(`aux_lamp_housing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.13 * S, 0.016 * S, 2, 2.4)), matTrim);
        auxBody.position.set(sgn * 0.80 * S, L.beltlineY + 0.10 * S, L.length * 0.5 - 0.14 * S);
        const auxLens = makeMesh(`aux_lamp_lens_${tag}`, makeRoundedBox(0.18 * S, 0.085 * S, 0.024 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        auxLens.position.set(sgn * 0.80 * S, L.beltlineY + 0.10 * S, L.length * 0.5 - 0.072 * S);

        const towHook = makeMesh(`front_tow_hook_${tag}`, makeRoundedBox(0.075 * S, 0.075 * S, 0.12 * S, 0.012 * S, 1, 2.4), matCaliper);
        towHook.position.set(sgn * 0.56 * S, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.12 * S);

        chassisPivot.add(hlBezel, hlLens, auxPost, auxBody, auxLens, towHook);
    }

    // Cab greenhouse, openable doors, mirrors, interior & door livery decals
    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.40,
        frontBotZ: L.doorFrontZ, frontTopZ: L.cabFrontTopZ,
        rearBotZ: L.cabRearBotZ, rearTopZ: L.cabRearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.halfW, openAmount: 0.0
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`door_badge_${side}`, door.outerPanel, doorBadgeMat, [0.54 * S, 0.27 * S], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: door.doorHost
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance + 0.18 * S,
        beltlineY: L.beltlineY, doorFrontZ: L.doorFrontZ, hudColor: beaconHex
    }, { trim: matTrim });

    // Cab sun visor, roof amber lightbar & clearance markers
    const sunVisor = makeMesh('cab_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.80, 0.065 * S, 0.22 * S, 0.012 * S, 2, 2.5)), matBody);
    sunVisor.position.set(0, L.roofY - 0.04 * S, L.cabFrontTopZ + 0.12 * S);
    sunVisor.rotation.x = 0.20;
    chassisPivot.add(sunVisor);

    const lightbarBase = makeMesh('roof_lightbar_base', bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.06 * S, 0.24 * S, 0.014 * S, 2, 2.5)), matDarkIron);
    lightbarBase.position.set(0, L.roofY + 0.055 * S, (L.cabFrontTopZ + L.cabRearTopZ) * 0.5);
    const lightbarCenter = makeMesh('roof_lightbar_center', makeRoundedBox(0.32 * S, 0.10 * S, 0.22 * S, 0.016 * S, 2, 2.4), matTrim);
    lightbarCenter.position.set(0, L.roofY + 0.115 * S, (L.cabFrontTopZ + L.cabRearTopZ) * 0.5);
    chassisPivot.add(lightbarBase, lightbarCenter);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pod = makeMesh(`roof_beacon_${tag}`, makeRoundedBox(0.36 * S, 0.105 * S, 0.21 * S, 0.024 * S, 2, 2.4), matBeacon, false);
        pod.position.set(sgn * 0.35 * S, L.roofY + 0.118 * S, (L.cabFrontTopZ + L.cabRearTopZ) * 0.5);
        chassisPivot.add(pod);
    }

    for (let i = -1; i <= 1; i++) {
        const mk = makeMesh(`cab_clearance_lamp_${i + 1}`, makeRoundedBox(0.07 * S, 0.036 * S, 0.06 * S, 0.008 * S, 1, 2.4), matBeacon, false);
        mk.position.set(i * 0.26 * S, L.roofY + 0.03 * S, L.cabFrontTopZ - 0.04 * S);
        chassisPivot.add(mk);
    }

    // Running boards, side fuel tanks & Hero Asymmetry (left chrome exhaust stack vs right air snorkel & tool chest)
    const tankGeo = makeLatheProfile([[0, -0.34 * S], [L.rTank, -0.32 * S], [L.rTank, 0.32 * S], [0, 0.34 * S]], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const step = makeMesh(`running_board_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.055 * S, 0.92 * S, 0.010 * S, 2, 2.5)), matSteel);
        step.position.set(sgn * (L.halfW + 0.04 * S), L.groundClearance + 0.08 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        const tank = makeMesh(`fuel_tank_${tag}`, tankGeo, matSteel);
        tank.position.set(sgn * (L.halfW - 0.12 * S), L.groundClearance + 0.16 * S, L.bedFrontZ - 0.32 * S);
        chassisPivot.add(step, tank);
    }
    tankGeo.dispose();

    // Left vertical chrome exhaust stack + perforated heat shield (Asymmetric Focal #1)
    const stackGeo = makeLatheProfile([[0, 0], [L.rStack, 0.01 * S], [L.rStack, 1.38 * S], [L.rStack * 1.18, 1.44 * S], [0, 1.46 * S]], 10);
    const exhaustStack = makeMesh('exhaust_stack_l', stackGeo, matChrome);
    exhaustStack.position.set(L.halfW - 0.04 * S, L.groundClearance + 0.42 * S, L.cabRearBotZ - 0.04 * S);
    const heatShield = makeMesh('exhaust_heat_shield_l', makeRoundedBox(0.14 * S, 0.88 * S, 0.14 * S, 0.028 * S, 2, 2.4), matSteel);
    heatShield.position.set(L.halfW - 0.03 * S, L.groundClearance + 0.98 * S, L.cabRearBotZ - 0.04 * S);
    chassisPivot.add(exhaustStack, heatShield);
    stackGeo.dispose();

    // Right side air-intake snorkel + side tool box (Asymmetric Focal #2)
    const snorkelTube = makeMesh('air_snorkel_r', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.94 * S, 0.12 * S, 0.022 * S, 2, 2.4)), matTrim);
    snorkelTube.position.set(-(L.halfW - 0.04 * S), L.beltlineY + 0.42 * S, L.doorFrontZ - 0.06 * S);
    const snorkelHead = makeMesh('air_snorkel_head_r', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.14 * S, 0.18 * S, 0.020 * S, 2, 2.4)), matDarkIron);
    snorkelHead.position.set(-(L.halfW - 0.04 * S), L.roofY - 0.02 * S, L.doorFrontZ - 0.04 * S);
    const sideToolbox = makeMesh('side_toolbox_r', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.52 * S, 0.016 * S, 2, 2.5)), matSteel);
    sideToolbox.position.set(-(L.halfW - 0.08 * S), L.groundClearance + 0.26 * S, L.rearAxleZ - 0.62 * S);
    chassisPivot.add(snorkelTube, snorkelHead, sideToolbox);

    // Rear heavy dump bed, cab-protector headboard, rear bumper, taillights & mudflaps
    const bedDeck = makeMesh('truck_bed_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.12 * S, L.bedLen, 0.018 * S, 2, 2.5)), matBed);
    bedDeck.position.set(0, L.bedFloorY, L.bedMidZ);
    const headboard = makeMesh('bed_cab_guard', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.96 * S, 0.08 * S, 0.016 * S, 2, 2.5)), matBed);
    headboard.position.set(0, L.bedFloorY + 0.52 * S, L.bedFrontZ - 0.04 * S);
    chassisPivot.add(bedDeck, headboard);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wall = makeMesh(`bed_sidewall_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.48 * S, L.bedLen - 0.06 * S, 0.014 * S, 2, 2.5)), matBed);
        wall.position.set(sgn * (L.halfW - 0.065 * S), L.bedFloorY + 0.28 * S, L.bedMidZ);
        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(L.tireW * 1.06, 0.34 * S, 0.024 * S, 0.006 * S, 1, 2.4), matTrim);
        mudflap.position.set(sgn * L.trackHalfW, L.groundClearance + 0.04 * S, L.rearAxleZ - L.rWheel - 0.07 * S);
        chassisPivot.add(wall, mudflap);
    }

    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.20 * S, 0.16 * S, 0.018 * S, 2, 2.5)), matDarkIron);
    rearBumper.position.set(0, L.groundClearance + 0.20 * S, -L.length * 0.5 + 0.01 * S);
    chassisPivot.add(rearBumper);

    mountSurfaceDecal('rear_hazard_chevron', rearBumper, hazardDecalMat, [L.width * 0.62, 0.14 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: chassisPivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.14 * S, 0.07 * S, 0.018 * S, 0.03 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.74 * S, L.bedFloorY - 0.06 * S, -L.length * 0.5 + 0.02 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.08 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.74 * S, L.bedFloorY - 0.06 * S, -L.length * 0.5 - 0.012 * S);
        chassisPivot.add(tlBezel, tlLens);
    }

    // Conditional Rear Module: V-Box Salt Spreader vs Flatbed Utility Gear
    if (hasSaltSpreader) {
        const hopperW = L.width * 0.80;
        const hopperLen = L.bedLen * 0.88;
        const hopperBody = makeMesh('salt_hopper_body', bakeConvexEdgeHighlight(makeRoundedBox(hopperW, 0.76 * S, hopperLen, 0.032 * S, 2, 2.4, 1.24)), matBody);
        hopperBody.position.set(0, L.bedFloorY + 0.44 * S, L.bedMidZ - 0.04 * S);
        const hopperRim = makeMesh('salt_hopper_rim', makeRecessedPanel(hopperW * 1.12, 0.08 * S, hopperLen * 1.02, 0.065 * S, 0.045 * S, 0.010 * S, { upAxis: '+y' }), matSteel);
        hopperRim.position.set(0, L.bedFloorY + 0.84 * S, L.bedMidZ - 0.04 * S);
        const saltPile = makeMesh('salt_grit_mound', makeSmoothBlob(0.54 * S, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.2, scaleX: 1.15, scaleY: 0.34, scaleZ: 1.48, seed: 42 }), matSalt);
        saltPile.position.set(0, L.bedFloorY + 0.80 * S, L.bedMidZ - 0.04 * S);
        chassisPivot.add(hopperBody, hopperRim, saltPile);

        // Top grate crossbars
        for (let i = -2; i <= 2; i++) {
            const bar = makeMesh(`hopper_grate_bar_${i + 2}`, makeRoundedBox(hopperW * 1.06, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.4), matDarkIron);
            bar.position.set(0, L.bedFloorY + 0.865 * S, L.bedMidZ - 0.04 * S + i * (hopperLen * 0.19));
            chassisPivot.add(bar);
        }

        // Rear stainless spreader chute & rotary spinner disc
        const chute = makeMesh('spreader_chute', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.56 * S, 0.30 * S, 0.018 * S, 2, 2.4)), matSteel);
        chute.position.set(0, L.bedFloorY - 0.08 * S, -L.length * 0.5 - 0.12 * S);
        const motorBox = makeMesh('spreader_motor_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.22 * S, 0.24 * S, 0.016 * S, 2, 2.4)), matDarkIron);
        motorBox.position.set(0, L.bedFloorY + 0.24 * S, -L.length * 0.5 - 0.10 * S);
        chassisPivot.add(chute, motorBox);

        const spinnerPivot = markNamedPart(mountPivotAtLocal('spreader_spinner_pivot', chassisPivot, [0, L.groundClearance + 0.24 * S, -L.length * 0.5 - 0.20 * S], {
            role: 'rotary_spinner', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 90, spinAxis: 'y' }
        }));
        const discGeo = makeLatheProfile([[0, -0.014 * S], [L.rDisc, -0.014 * S], [L.rDisc, 0.014 * S], [0, 0.014 * S]], 14);
        spinnerPivot.add(makeMesh('spreader_spinner_disc', discGeo, matChrome));
        discGeo.dispose();
        for (let v = 0; v < 4; v++) {
            const vane = makeMesh(`spinner_vane_${v}`, makeRoundedBox(L.rDisc * 0.86, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.4), matSteel);
            const ang = (v * Math.PI) * 0.5;
            vane.position.set(Math.cos(ang) * L.rDisc * 0.45, 0.022 * S, Math.sin(ang) * L.rDisc * 0.45);
            vane.rotation.y = -ang;
            spinnerPivot.add(vane);
        }

        // Rear corner safety strobe beacons
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rearBeacon = makeMesh(`rear_beacon_${tag}`, makeRoundedBox(0.11 * S, 0.12 * S, 0.11 * S, 0.024 * S, 2, 2.4), matBeacon, false);
            rearBeacon.position.set(sgn * (hopperW * 0.50), L.bedFloorY + 0.92 * S, L.bedRearZ + 0.14 * S);
            chassisPivot.add(rearBeacon);
        }
    } else {
        // Flatbed Utility Mode: tailgate, ballast block, spare winter wheel & road cones
        const tailgate = makeMesh('bed_tailgate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.92, 0.42 * S, 0.08 * S, 0.014 * S, 2, 2.5)), matBed);
        tailgate.position.set(0, L.bedFloorY + 0.25 * S, L.bedRearZ + 0.04 * S);
        const ballast = makeMesh('rear_ballast_block', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.28 * S, 0.72 * S, 0.022 * S, 2, 2.4)), matDarkIron);
        ballast.position.set(0, L.bedFloorY + 0.20 * S, L.bedMidZ - 0.18 * S);
        chassisPivot.add(tailgate, ballast);

        const coneGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.03 * S], [0.095 * S, 0.04 * S], [0.028 * S, 0.42 * S], [0, 0.42 * S]], 10);
        for (let c = 0; c < 2; c++) {
            const cone = makeMesh(`bed_road_cone_${c}`, coneGeo, matMarker);
            cone.position.set((-0.44 + c * 0.34) * S, L.bedFloorY + 0.06 * S, L.bedFrontZ - 0.34 * S);
            chassisPivot.add(cone);
        }
        coneGeo.dispose();

        const rackBar = makeMesh('bed_utility_rack', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.06 * S, 0.08 * S, 0.012 * S, 2, 2.4)), matSteel);
        rackBar.position.set(0, L.bedFloorY + 0.98 * S, L.bedFrontZ - 0.04 * S);
        chassisPivot.add(rackBar);
    }

    // Articulated Front Snowplow A-Frame, Lift Mast, Coupled Hydraulic Pistons & Moldboard Blade
    const plowMast = makeMesh('plow_lift_mast', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.56 * S, 0.12 * S, 0.016 * S, 2, 2.5)), matDarkIron);
    plowMast.position.set(0, L.groundClearance + 0.44 * S, L.plowLiftZ - 0.02 * S);
    const mastHead = makeMesh('plow_mast_crosshead', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.10 * S, 0.16 * S, 0.014 * S, 2, 2.5)), matSteel);
    mastHead.position.set(0, L.groundClearance + 0.72 * S, L.plowLiftZ + 0.02 * S);
    chassisPivot.add(plowMast, mastHead);

    const plowLiftPivot = markNamedPart(mountPivotAtLocal('plow_lift_pivot', chassisPivot, [0, L.plowLiftY, L.plowLiftZ], {
        role: 'plow_lift', axes: ['x'], limitsDeg: { x: [-26, 6] }
    }));
    const plowLiftOffset = makeOffsetGroup(plowLiftPivot, 'plow_lift_offset', { rot: [-plowLift * 0.36, 0, 0] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`plow_aframe_beam_${tag}`, [sgn * 0.36 * S, 0, -0.06 * S], [sgn * 0.08 * S, -0.02 * S, L.plowArmLen], 0.044 * S, matDarkIron, { embed: 0.02 * S, parent: plowLiftOffset });
    }
    const aFrameCross = makeMesh('plow_aframe_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.08 * S, 0.10 * S, 0.012 * S, 2, 2.4)), matSteel);
    aFrameCross.position.set(0, 0.01 * S, L.plowArmLen * 0.48);
    plowLiftOffset.add(aFrameCross);

    buildTelescopingPiston(
        'plow_lift_piston',
        chassisPivot, [0, L.groundClearance + 0.72 * S, L.plowLiftZ + 0.06 * S],
        plowLiftOffset, [0, 0.05 * S, L.plowArmLen * 0.62],
        [0.042 * S, 0.024 * S],
        { cylinder: matDarkIron, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    const plowYawPivot = markNamedPart(mountPivotAtLocal('plow_yaw_pivot', plowLiftOffset, [0, -0.02 * S, L.plowArmLen], {
        role: 'plow_angle', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const plowYawOffset = makeOffsetGroup(plowYawPivot, 'plow_yaw_offset', { rot: [0, 0.12, 0] });

    // Dual hydraulic steering/angle rams bridging A-frame to blade back
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `plow_angle_piston_${tag}`,
            plowLiftOffset, [sgn * 0.28 * S, 0.02 * S, L.plowArmLen * 0.42],
            plowYawOffset, [sgn * 0.56 * S, 0.02 * S, 0.10 * S],
            [0.032 * S, 0.018 * S],
            { cylinder: matDarkIron, rod: matChrome },
            { maxStrokeRatio: 2.0 }
        );
    }

    // Curved C-section snowplow moldboard via makeBeveledExtrude (axis: 'x' maps 2D (u,v) -> (-w, v, u))
    const moldPts = [
        [0.14 * S, -0.34 * S],
        [0.22 * S, -0.34 * S],
        [0.14 * S, -0.14 * S],
        [0.13 * S, 0.10 * S],
        [0.24 * S, 0.34 * S],
        [0.36 * S, 0.46 * S],
        [0.28 * S, 0.48 * S],
        [0.15 * S, 0.34 * S],
        [0.05 * S, 0.10 * S],
        [0.06 * S, -0.14 * S]
    ];
    const bladeGeo = makeBeveledExtrude(moldPts, L.plowWidth, 0.012 * S, { axis: 'x', bevelSegments: 2, cornerRadius: 0.012 * S });
    const moldboard = markNamedPart(makeMesh('snowplow_moldboard', bakeConvexEdgeHighlight(bladeGeo), matBlade));
    moldboard.position.set(0, 0.06 * S, 0.06 * S);
    plowYawOffset.add(moldboard);

    const cuttingEdge = makeMesh('plow_cutting_edge', bakeConvexEdgeHighlight(makeRoundedBox(L.plowWidth * 1.005, 0.095 * S, 0.034 * S, 0.006 * S, 1, 2.6)), matSteel);
    cuttingEdge.position.set(0, -0.28 * S, 0.24 * S);
    const rubberDeflector = makeMesh('plow_rubber_deflector', makeRoundedBox(L.plowWidth * 0.98, 0.09 * S, 0.11 * S, 0.010 * S, 1, 2.4), matTrim);
    rubberDeflector.position.set(0, 0.56 * S, 0.38 * S);
    rubberDeflector.rotation.x = 0.26;
    plowYawOffset.add(cuttingEdge, rubberDeflector);

    // 6 vertical rear reinforcing gusset ribs + horizontal torque tube behind moldboard
    const torqueTube = makeMesh('plow_torque_tube', bakeConvexEdgeHighlight(makeRoundedBox(L.plowWidth * 0.88, 0.11 * S, 0.11 * S, 0.014 * S, 2, 2.4)), matDarkIron);
    torqueTube.position.set(0, -0.08 * S, 0.08 * S);
    plowYawOffset.add(torqueTube);

    for (let r = 0; r < 6; r++) {
        const rx = (-0.42 + r * 0.168) * L.plowWidth;
        const rib = makeMesh(`plow_rear_rib_${r}`, bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.66 * S, 0.13 * S, 0.008 * S, 1, 2.4)), matDarkIron);
        rib.position.set(rx, 0.08 * S, 0.07 * S);
        plowYawOffset.add(rib);
    }

    // High-visibility corner guide markers & skid shoes on plow ends
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const markerRod = makeMesh(`plow_marker_rod_${tag}`, makeRoundedBox(0.030 * S, 0.44 * S, 0.030 * S, 0.008 * S, 1, 2.4), matMarker);
        markerRod.position.set(sgn * (L.plowWidth * 0.49), 0.72 * S, 0.36 * S);
        const markerTip = makeMesh(`plow_marker_tip_${tag}`, makeRoundedBox(0.042 * S, 0.06 * S, 0.042 * S, 0.010 * S, 1, 2.4), matBeacon, false);
        markerTip.position.set(sgn * (L.plowWidth * 0.49), 0.94 * S, 0.36 * S);
        const skidShoe = makeMesh(`plow_skid_shoe_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.055 * S, 0.18 * S, 0.012 * S, 1, 2.4)), matSteel);
        skidShoe.position.set(sgn * (L.plowWidth * 0.38), -0.32 * S, 0.08 * S);
        plowYawOffset.add(markerRod, markerTip, skidShoe);
    }

    // Heavy-duty wheels, axles & rubber fender flares
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.056 * S, matDarkIron, { parent: chassisPivot });
        const diff = makeMesh(`axle_diff_${axleTag}`, makeSmoothBlob(0.13 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.15, scaleY: 0.95, scaleZ: 1.0 }), matDarkIron);
        diff.position.set(0, L.rWheel, zPos);
        chassisPivot.add(diff);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.56 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('plow_edge_fx', plowYawOffset, [0, -0.26 * S, 0.28 * S], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('spreader_trail_fx', chassisPivot, [0, L.groundClearance + 0.24 * S, -L.length * 0.5 - 0.28 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });

    addAutoCollider(chassisPivot, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(plowYawOffset, { name: 'col_plow_blade', type: 'box', parentNode: plowYawOffset, layer: 'vehicle' });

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