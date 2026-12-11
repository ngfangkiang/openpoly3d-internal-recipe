// Asset: dump_truck_hydraulic_bed | Pack: construction | OpenPoly3D V1.0 Recipe
// Heavy cab-over dump truck with articulated hydraulic tipping bed, twin telescoping rams, and gravity tailgate.
export const meta = {
    id: 'dump_truck_hydraulic_bed',
    name: 'Dump Truck Hydraulic Bed',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'hydraulic_dump_bed'],
    sceneTags: ['construction', 'truck', 'dump_truck', 'hydraulic', 'heavy_machinery', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'caterpillar_amber', options: ['caterpillar_amber', 'quarry_orange', 'municipal_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 2.9, min: 2.5, max: 3.4, step: 0.15 },
        axleCount: { type: 'select', group: 'structure', default: '3', options: ['2', '3'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Quarry 6x4 Default', values: { colorway: 'caterpillar_amber', accentColor: '', bedLength: 2.9, axleCount: '3', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4x2 Utility', values: { colorway: 'municipal_steel', accentColor: '', bedLength: 2.5, axleCount: '2', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Tipping 6x4', values: { colorway: 'caterpillar_amber', accentColor: '', bedLength: 3.4, axleCount: '3', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Shift Dump', values: { colorway: 'quarry_orange', accentColor: '#FF9E2C', bedLength: 2.9, axleCount: '3', openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Full Dump 4x2', values: { colorway: 'quarry_orange', accentColor: '#00E5FF', bedLength: 3.2, axleCount: '2', openAmount: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hydraulic_excavator_tracked', 'concrete_mixer_truck', 'construction_site_barrier', 'quarry_gravel_hopper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['caterpillar_amber', 'quarry_orange', 'municipal_steel'], 'caterpillar_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 2.5, 3.4, 2.9);
    const axleCount = pick(String(options.axleCount ?? '3'), ['2', '3'], '3');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, axleCount, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        caterpillar_amber: { body: '#E6A817', bed: '#D99B12', trim: '#2A2F38', rim: '#B8C4D0', caliper: '#C93B4B', beacon: '#FF9E2C', hyd: '#3A414A' },
        quarry_orange: { body: '#D95D24', bed: '#C24E1B', trim: '#262B33', rim: '#A8B3BF', caliper: '#FFBE0B', beacon: '#FF9E2C', hyd: '#363D46' },
        municipal_steel: { body: '#4A78A8', bed: '#7A8592', trim: '#252A32', rim: '#C4CFD9', caliper: '#E63946', beacon: '#00E5FF', hyd: '#3E4652' }
    };
    const pal = PALETTES[colorway] || PALETTES.caterpillar_amber;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const isTandem = axleCount === '3';

    const cabLen = 1.60 * S;
    const gapCabBed = 0.12 * S;
    const bedLen = bedLength * S;
    const totalLen = cabLen + gapCabBed + bedLen;
    const halfLen = totalLen * 0.5;
    const cabFrontZ = halfLen;
    const cabRearZ = cabFrontZ - cabLen;
    const cabCenterZ = (cabFrontZ + cabRearZ) * 0.5;
    const bedFrontZ = cabRearZ - gapCabBed;
    const bedRearZ = -halfLen;
    const rWheel = 0.46 * S;
    const frontAxleZ = cabFrontZ - 0.84 * S;
    const rearAxle1Z = isTandem ? (bedRearZ + 1.50 * S) : (bedRearZ + 0.96 * S);
    const rearAxle2Z = bedRearZ + 0.48 * S;

    const L = strictLayout({
        S, totalLen, halfLen, cabLen, cabFrontZ, cabRearZ, cabCenterZ,
        bedLen, bedFrontZ, bedRearZ,
        cabW: 2.12 * S, bedW: 2.24 * S, bedWallH: 0.98 * S, bedWallThick: 0.09 * S,
        groundClearance: 0.34 * S, frameY: 0.78 * S, frameH: 0.22 * S,
        rWheel, tireW: 0.34 * S, trackHalfW: 0.88 * S,
        doorBotY: rWheel * 2 + 0.08 * S,
        beltlineY: 1.56 * S, roofY: 2.34 * S,
        doorFrontZ: cabFrontZ - 0.22 * S, doorRearZ: cabRearZ + 0.16 * S,
        frontAxleZ, rearAxle1Z, rearAxle2Z,
        bedHingeZ: bedRearZ + 0.24 * S, bedHingeY: 0.98 * S,
        isTandem: isTandem ? 1 : 0
    });

    const matCab = makeMat('mat_truck_cab', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.34,
        metalness: 0.18, hdrClearcoat: 0.55, microKind: 'panel_lines'
    });
    const matBed = makeMat('mat_truck_bed', 'primary_surface', {
        color: pal.bed, roughness: 0.46, metalness: 0.24, microKind: 'panel_lines'
    });
    const matBedLiner = makeMat('mat_bed_liner', 'secondary_trim', {
        color: '#3A404A', roughness: 0.72, metalness: 0.32, microKind: 'metal'
    });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'metal'
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#6B7380', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.32, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matHydCyl = makeMat('mat_hyd_cylinder', 'metal_hardware', {
        color: pal.hyd, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matGravel = makeMat('mat_quarry_gravel', 'stone_mineral', {
        color: '#7A766E', roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matRock = makeMat('mat_quarry_rock', 'stone_mineral', {
        color: '#66635C', roughness: 0.88, metalness: 0.03, microKind: 'stone'
    });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35, nightEmissive: beaconHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matSideDecal = makeCanvasDecal('decal_bed_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = '#F5B82E';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(22 + i * 24, h - 22);
            ctx.lineTo(36 + i * 24, h - 22);
            ctx.lineTo(48 + i * 24, 22);
            ctx.lineTo(34 + i * 24, 22);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('HD-450', 186, h * 0.44, 300);
        ctx.fillStyle = '#F5B82E';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('HYDRAULIC DUMP', 188, h * 0.76, 300);
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.08 });

    const matHazardDecal = makeCanvasDecal('decal_tailgate_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#E6A817';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1C2026';
        for (let x = -h; x < w + h; x += 48) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + 24, h);
            ctx.lineTo(x + 24 + h * 0.65, 0);
            ctx.lineTo(x + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1C2026';
        ctx.fillRect(96, 22, w - 192, h - 44);
        ctx.strokeStyle = '#F5B82E';
        ctx.lineWidth = 4;
        ctx.strokeRect(98, 24, w - 196, h - 48);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION HYDRAULIC', w * 0.5, h * 0.5, w - 216);
    }, { width: 512, height: 128, roughness: 0.44, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.caterpillar_amber;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_truck_cab) matByName.mat_truck_cab.color.set(p.body);
        if (matByName.mat_truck_bed) matByName.mat_truck_bed.color.set(p.bed);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_hyd_cylinder) matByName.mat_hyd_cylinder.color.set(p.hyd);
        if (matByName.mat_truck_beacon) {
            matByName.mat_truck_beacon.color.set(bx);
            setDayEmissive(matByName.mat_truck_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_truck_beacon, bx, 1.6);
        }
    });

    // ---- 1. Single-Root Chassis Pivot & Heavy Ladder Frame ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const frameLen = L.totalLen - 0.24 * S;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.frameH, frameLen, 0.018 * S, 2, 2.6));
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`chassis_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matTrim);
        rail.position.set(sgn * 0.44 * S, L.frameY, 0);
        chassisPivot.add(rail);
    }
    railGeo.dispose();

    const crossZList = [L.cabFrontZ - 0.28 * S, L.cabRearZ - 0.04 * S, (L.bedFrontZ + L.bedRearZ) * 0.5, L.bedHingeZ];
    const crossGeo = makeRoundedBox(0.92 * S, 0.16 * S, 0.16 * S, 0.016 * S, 2, 2.5);
    for (const [idx, cz] of crossZList.entries()) {
        const xm = makeMesh(`chassis_crossmember_${idx + 1}`, crossGeo, matTrim);
        xm.position.set(0, L.frameY, cz);
        chassisPivot.add(xm);
    }
    crossGeo.dispose();

    // ---- 2. Arch-Cutout Cab Lower Body, Greenhouse, Openable Doors & Interior ----
    const cabChassisGeo = makeWheelWellChassis({
        length: L.cabLen, width: L.cabW, groundClearance: L.groundClearance + 0.14 * S,
        beltlineY: L.beltlineY, hoodLength: 0.22 * S, hoodSlopeDrop: 0.06 * S,
        trunkLength: 0.08 * S, trunkSlopeDrop: 0.02 * S,
        doorCutout: { zRear: L.doorRearZ - L.cabCenterZ, zFront: L.doorFrontZ - L.cabCenterZ, botY: L.doorBotY },
        axles: [{ z: L.frontAxleZ - L.cabCenterZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }]
    });
    cabChassisGeo.translate(0, 0, L.cabCenterZ);
    chassisPivot.add(markNamedPart(makeMesh('cab_lower_body', cabChassisGeo, matCab)));
    cabChassisGeo.dispose();

    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.cabW * 0.47, roofHalfW: L.cabW * 0.42,
        frontBotZ: L.cabFrontZ - 0.14 * S, frontTopZ: L.cabFrontZ - 0.34 * S,
        rearBotZ: L.cabRearZ + 0.06 * S, rearTopZ: L.cabRearZ + 0.10 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matCab, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.cabW * 0.5, openAmount: 0
        }, { body: matCab, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matCab, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.cabW, groundClearance: L.rWheel * 2 - 0.04 * S, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: L.cabRearZ + 0.48 * S, hudColor: beaconHex
    }, { trim: matTrim });

    // Cab front bumper, radiator grille, headlights & roof warning beacon
    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 1.02, 0.24 * S, 0.24 * S, 0.024 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.22 * S, L.cabFrontZ + 0.08 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.cabW * 0.62, 0.46 * S, 0.09 * S, 0.032 * S, 0.045 * S, 0.01 * S), matTrim);
    frontGrille.position.set(0, L.beltlineY - 0.38 * S, L.cabFrontZ - 0.01 * S);
    const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(0.96 * S, 0.055 * S, 0.22 * S, 0.014 * S, 2, 2.5), matTrim);
    beaconBase.position.set(0, L.roofY + 0.035 * S, L.cabFrontZ - 0.56 * S);
    const beaconBar = makeMesh('roof_beacon_bar', makeRoundedBox(0.86 * S, 0.09 * S, 0.16 * S, 0.022 * S, 2, 2.4), matBeacon, false);
    beaconBar.position.set(0, L.roofY + 0.095 * S, L.cabFrontZ - 0.56 * S);
    chassisPivot.add(frontBumper, frontGrille, beaconBase, beaconBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.035 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, L.groundClearance + 0.44 * S, L.cabFrontZ + 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.10 * S, 0.026 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.72 * S, L.groundClearance + 0.44 * S, L.cabFrontZ + 0.035 * S);
        const towHook = makeMesh(`front_tow_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.10 * S, 0.14 * S, 0.015 * S, 2, 2.4), matHydCyl);
        towHook.position.set(sgn * 0.52 * S, L.groundClearance + 0.18 * S, L.cabFrontZ + 0.19 * S);
        const stepBar = makeMesh(`cab_step_${tag}`, makeRoundedBox(0.16 * S, 0.05 * S, 0.44 * S, 0.01 * S, 2, 2.4), matChrome);
        stepBar.position.set(sgn * (L.cabW * 0.5 - 0.04 * S), L.groundClearance + 0.24 * S, L.frontAxleZ - 0.54 * S);
        chassisPivot.add(hlBezel, hlLens, towHook, stepBar);
    }

    // ---- 3. Hero Asymmetry: Left Cylindrical Fuel Tank, Right Hydraulic Reservoir & Exhaust Stack ----
    const tankZ = L.cabRearZ - 0.42 * S;
    const fuelTankGeo = makeLatheProfile([[0, -0.38 * S], [0.22 * S, -0.36 * S], [0.24 * S, -0.30 * S], [0.24 * S, 0.30 * S], [0.22 * S, 0.36 * S], [0, 0.38 * S]], 14);
    fuelTankGeo.rotateX(Math.PI * 0.5);
    const fuelTank = makeMesh('side_fuel_tank_l', fuelTankGeo, matChrome);
    fuelTank.position.set(0.76 * S, L.frameY - 0.08 * S, tankZ);
    fuelTankGeo.dispose();
    const hydRes = makeMesh('side_hyd_reservoir_r', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.38 * S, 0.62 * S, 0.03 * S, 2, 2.5)), matHydCyl);
    hydRes.position.set(-0.74 * S, L.frameY - 0.06 * S, tankZ);
    const exhaustPipeGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 1.56 * S], [0.078 * S, 1.66 * S], [0.052 * S, 1.66 * S], [0, 1.56 * S]], 12);
    const exhaustStack = makeMesh('vertical_exhaust_stack_r', exhaustPipeGeo, matChrome);
    exhaustStack.position.set(-L.cabW * 0.46, L.frameY + 0.06 * S, L.cabRearZ - 0.04 * S);
    exhaustPipeGeo.dispose();
    chassisPivot.add(fuelTank, hydRes, exhaustStack);

    // Rear underride bumper & taillights
    const rearBumper = makeMesh('rear_underride_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.96, 0.20 * S, 0.16 * S, 0.02 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.frameY - 0.16 * S, L.bedRearZ + 0.14 * S);
    chassisPivot.add(rearBumper);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.12 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.72 * S, L.frameY - 0.16 * S, L.bedRearZ + 0.05 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.075 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.72 * S, L.frameY - 0.16 * S, L.bedRearZ + 0.03 * S);
        const hingeClevis = makeMesh(`bed_hinge_clevis_${tag}`, makeRoundedBox(0.14 * S, 0.22 * S, 0.24 * S, 0.018 * S, 2, 2.4), matHydCyl);
        hingeClevis.position.set(sgn * 0.46 * S, L.bedHingeY - 0.06 * S, L.bedHingeZ);
        chassisPivot.add(tlBezel, tlLens, hingeClevis);
    }

    // ---- 4. Articulated Hydraulic Dump Bed (`dump_bed_pivot`), Gravity Tailgate & Cargo ----
    const dumpBedPivot = markNamedPart(mountPivotAtLocal('dump_bed_pivot', chassisPivot, [0, L.bedHingeY, L.bedHingeZ], {
        role: 'hydraulic_dump_bed', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-44, 0] }, defaultOpenRatio: openAmount
    }));
    const bedTiltRad = openAmount * (42 * Math.PI / 180);
    const bedHost = makeOffsetGroup(dumpBedPivot, 'dump_bed_offset', { rot: [-bedTiltRad, 0, 0] });

    const bedRearLocalZ = L.bedRearZ - L.bedHingeZ;
    const bedFrontLocalZ = L.bedFrontZ - L.bedHingeZ;
    const bedCenterLocalZ = (bedRearLocalZ + bedFrontLocalZ) * 0.5;
    const bedFloorY = 0.14 * S;

    // Subframe runners under bed floor
    const subRunnerGeo = makeRoundedBox(0.12 * S, 0.12 * S, L.bedLen * 0.92, 0.014 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const runner = makeMesh(`bed_subframe_${sgn > 0 ? 'l' : 'r'}`, subRunnerGeo, matTrim);
        runner.position.set(sgn * 0.44 * S, 0.05 * S, bedCenterLocalZ + 0.04 * S);
        bedHost.add(runner);
    }
    subRunnerGeo.dispose();

    const bedFloor = markNamedPart(makeMesh('dump_bed_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, 0.12 * S, L.bedLen, 0.02 * S, 2, 2.5)), matBedLiner));
    bedFloor.position.set(0, bedFloorY, bedCenterLocalZ);
    bedHost.add(bedFloor);

    // Side walls + vertical structural ribs + top rail caps + 512px livery decals
    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedWallThick, L.bedWallH, L.bedLen, 0.018 * S, 2, 2.5));
    const topRailGeo = makeRoundedBox(L.bedWallThick * 1.35, 0.08 * S, L.bedLen + 0.04 * S, 0.016 * S, 2, 2.4);
    const ribGeo = makeRoundedBox(0.065 * S, L.bedWallH * 0.88, 0.085 * S, 0.012 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wallX = sgn * (L.bedW * 0.5 - L.bedWallThick * 0.5);
        const wall = makeMesh(`bed_side_wall_${tag}`, sideWallGeo, matBed);
        wall.position.set(wallX, bedFloorY + L.bedWallH * 0.5 + 0.02 * S, bedCenterLocalZ);
        bedHost.add(wall);

        const rail = makeMesh(`bed_top_rail_${tag}`, topRailGeo, matBed);
        rail.position.set(wallX, bedFloorY + L.bedWallH + 0.05 * S, bedCenterLocalZ);
        bedHost.add(rail);

        for (let i = 0; i < 5; i++) {
            const rz = bedRearLocalZ + (0.14 + i * 0.18) * L.bedLen;
            const rib = makeMesh(`bed_rib_${tag}_${i + 1}`, ribGeo, matBed);
            rib.position.set(sgn * (L.bedW * 0.5 + 0.022 * S), bedFloorY + L.bedWallH * 0.5 + 0.02 * S, rz);
            bedHost.add(rib);
        }

        mountSurfaceDecal(`decal_bed_side_${tag}`, wall, matSideDecal, [1.28 * S, 0.40 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.062 * S, parent: bedHost
        });
    }
    sideWallGeo.dispose();
    topRailGeo.dispose();
    ribGeo.dispose();

    // Front headboard & cab-protector canopy overhang
    const frontWallH = L.bedWallH + 0.44 * S;
    const frontWall = makeMesh('bed_front_headboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, frontWallH, 0.11 * S, 0.02 * S, 2, 2.5)), matBed);
    frontWall.position.set(0, bedFloorY + frontWallH * 0.5 + 0.02 * S, bedFrontLocalZ - 0.04 * S);
    const canopyOverhang = makeMesh('bed_cab_protector', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.96, 0.10 * S, 0.68 * S, 0.02 * S, 2, 2.5)), matBed);
    canopyOverhang.position.set(0, bedFloorY + frontWallH + 0.01 * S, bedFrontLocalZ + 0.28 * S);
    bedHost.add(frontWall, canopyOverhang);

    // Articulated rear gravity tailgate (`tailgate_pivot`)
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', bedHost, [0, bedFloorY + L.bedWallH + 0.02 * S, bedRearLocalZ + 0.04 * S], {
        role: 'tailgate_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 38] }, defaultOpenRatio: openAmount
    }));
    const tailgateHost = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [openAmount * (28 * Math.PI / 180), 0, 0] });
    const tailgateSlab = markNamedPart(makeMesh('bed_tailgate_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - L.bedWallThick * 2 - 0.02 * S, L.bedWallH - 0.04 * S, 0.09 * S, 0.016 * S, 2, 2.5)), matBed));
    tailgateSlab.position.set(0, -(L.bedWallH * 0.5 - 0.02 * S), 0);
    tailgateHost.add(tailgateSlab);

    for (const yOff of [-0.22 * S, -0.52 * S, -0.82 * S]) {
        const tgRib = makeMesh(`tailgate_rib_${Math.round(Math.abs(yOff) * 100)}`, makeRoundedBox(L.bedW * 0.86, 0.065 * S, 0.05 * S, 0.01 * S, 2, 2.4), matBed);
        tgRib.position.set(0, yOff, -0.05 * S);
        tailgateHost.add(tgRib);
    }
    mountSurfaceDecal('decal_tailgate_hazard', tailgateSlab, matHazardDecal, [L.bedW * 0.78, 0.24 * S], {
        face: '-z', surfaceOffset: 0.08 * S, offsetUV: [0, -0.18 * S], parent: tailgateHost
    });

    // Sculpted quarry gravel mound + faceted boulders inside the bed
    const gravelGeo = makeSmoothBlob(1.0, {
        wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.6,
        scaleX: L.bedW * 0.41, scaleY: 0.44 * S, scaleZ: L.bedLen * 0.42, seed: 42
    });
    const gravelMound = makeMesh('bed_gravel_mound', gravelGeo, matGravel);
    gravelMound.position.set(0, bedFloorY + 0.46 * S, bedCenterLocalZ + 0.04 * S);
    bedHost.add(gravelMound);
    gravelGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const rRock = (0.14 + rand() * 0.08) * S;
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, { wSeg: 6, hSeg: 5, amp: 0.22, freq: 2.2, seed: 100 + i * 17 })));
        const rock = makeMesh(`bed_quarry_boulder_${i + 1}`, rockGeo, matRock);
        rock.position.set((rand() - 0.5) * L.bedW * 0.48, bedFloorY + 0.76 * S + rand() * 0.14 * S, bedCenterLocalZ + (rand() - 0.5) * L.bedLen * 0.54);
        rock.rotation.set(rand() * 1.4, rand() * 3.1, rand() * 1.4);
        bedHost.add(rock);
        rockGeo.dispose();
    }

    // ---- 5. Twin Telescoping Hydraulic Lift Pistons (`look_at_pair`) ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ptA = [sgn * 0.34 * S, L.frameY - 0.10 * S, L.bedHingeZ + L.bedLen * 0.36];
        const ptBLocal = [sgn * 0.34 * S, 0.08 * S, L.bedLen * 0.58];
        buildTelescopingPiston(`hyd_piston_${tag}`, chassisPivot, ptA, bedHost, ptBLocal, [0.068 * S, 0.044 * S], {
            cylinder: matHydCyl, rod: matChrome
        }, { embed: 0.02 * S, maxStrokeRatio: 2.4 });
    }

    // ---- 6. Heavy Wheel Assemblies & Rear Axle Mudguards (2-Axle or 3-Axle Tandem) ----
    const axlesSpec = isTandem
        ? [['f', L.frontAxleZ, true], ['m', L.rearAxle1Z, false], ['r', L.rearAxle2Z, false]]
        : [['f', L.frontAxleZ, true], ['r', L.rearAxle1Z, false]];

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.06 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const mudguardPts = [[-0.58 * S, 0.14 * S], [-0.46 * S, 0.52 * S], [0.46 * S, 0.52 * S], [0.58 * S, 0.14 * S], [0.50 * S, 0.12 * S], [0.40 * S, 0.44 * S], [-0.40 * S, 0.44 * S], [-0.50 * S, 0.12 * S]];
    const mudguardGeo = makeBeveledExtrude(mudguardPts, L.tireW * 1.18, 0.012 * S, { axis: 'x', cornerRadius: 0.02 * S, bevelSegments: 2 });

    for (const [axleTag, zPos, canSteer] of axlesSpec) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.062 * S, matTrim, { parent: chassisPivot });
        const diffHousing = makeMesh(`axle_diff_${axleTag}`, makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matTrim);
        diffHousing.position.set(0, L.rWheel, zPos);
        chassisPivot.add(diffHousing);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            if (canSteer) {
                const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
                flare.position.set(sgn * (L.cabW * 0.5 + 0.01 * S), L.rWheel, zPos);
                chassisPivot.add(flare);
            } else {
                const mg = makeMesh(`rear_mudguard_${axleTag}${side}`, mudguardGeo, matTrim);
                mg.position.set(sgn * L.trackHalfW, L.rWheel + 0.02 * S, zPos);
                chassisPivot.add(mg);
            }

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, {
                tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
            });
        }
    }
    flareGeo.dispose();
    mudguardGeo.dispose();

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.rWheel * 2 + 0.24 * S, L.cabRearZ + 0.48 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_bed', bedHost, [0, bedFloorY + 0.22 * S, bedCenterLocalZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tow_hook', chassisPivot, [0, L.groundClearance + 0.18 * S, L.cabFrontZ + 0.22 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(bedHost, { name: 'col_dump_bed', type: 'box', parentNode: bedHost, layer: 'vehicle' });

    const effectiveRearAxleZ = isTandem ? (L.rearAxle1Z + L.rearAxle2Z) * 0.5 : L.rearAxle1Z;
    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - effectiveRearAxleZ).toFixed(4)) }
    });
}