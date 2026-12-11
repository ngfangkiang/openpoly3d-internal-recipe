// Asset: heavy_dump_truck | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Articulated Hydraulic Dump Bed

export const meta = {
    id: 'heavy_dump_truck',
    name: 'Heavy Construction Dump Truck',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'hydraulic_dump_bed'],
    sceneTags: ['vehicle', 'truck', 'dump_truck', 'construction', 'heavy_equipment', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cat_amber', options: ['cat_amber', 'quarry_orange', 'arctic_utility'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        axleCount: { type: 'select', group: 'structure', default: '3', options: ['2', '3'] },
        hasGravelLoad: { type: 'boolean', group: 'structure', default: true },
        dumpTilt: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Quarry 6x4 Loaded', values: { colorway: 'cat_amber', accentColor: '', chassisLength: 5.6, axleCount: '3', hasGravelLoad: true, dumpTilt: 0.0, nightMode: false } },
        compact_min: { label: 'Compact 4x2 Empty', values: { colorway: 'arctic_utility', accentColor: '', chassisLength: 4.8, axleCount: '2', hasGravelLoad: false, dumpTilt: 0.0, nightMode: false } },
        grand_max: { label: 'Heavy 6x4 Dumping', values: { colorway: 'quarry_orange', accentColor: '', chassisLength: 6.4, axleCount: '3', hasGravelLoad: true, dumpTilt: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Shift Hauler', values: { colorway: 'cat_amber', accentColor: '#FF9E2C', chassisLength: 5.6, axleCount: '3', hasGravelLoad: false, dumpTilt: 0.2, nightMode: true } },
        alt_silhouette: { label: 'Site 4x2 Tipping', values: { colorway: 'quarry_orange', accentColor: '#00E5FF', chassisLength: 5.2, axleCount: '2', hasGravelLoad: true, dumpTilt: 0.6, nightMode: false } }
    },
    relatedAssets: ['excavator_tracked_digger', 'construction_tower_crane', 'road_roller_compactor', 'construction_site_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cat_amber', 'quarry_orange', 'arctic_utility'], 'cat_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.8, 6.4, 5.6);
    const axleCount = pick(String(options.axleCount ?? '3'), ['2', '3'], '3');
    const hasGravelLoad = options.hasGravelLoad !== undefined ? Boolean(options.hasGravelLoad) : true;
    const dumpTilt = clamp(options.dumpTilt, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = 1.0;

    setAppliedOptions({ colorway, accentColor, chassisLength, axleCount, hasGravelLoad, dumpTilt, nightMode });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cat_amber: { body: '#E5A823', bed: '#D99B1C', trim: '#2A2F38', rim: '#C2CDD8', caliper: '#D94336', beacon: '#FF9E2C', decalBg: '#1E222A', decalFg: '#F4C430' },
        quarry_orange: { body: '#D95D24', bed: '#C44F1B', trim: '#242932', rim: '#B8C4D0', caliper: '#F4A261', beacon: '#FFAE00', decalBg: '#1B1F26', decalFg: '#FF8C42' },
        arctic_utility: { body: '#DDE6EE', bed: '#8B97A6', trim: '#2C333E', rim: '#A8B6C4', caliper: '#2F6FD6', beacon: '#00E5FF', decalBg: '#1F2630', decalFg: '#56CCF2' }
    };
    const pal = PALETTES[colorway] || PALETTES.cat_amber;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const isTandem = axleCount === '3';

    const cabLen = 1.88 * S;
    const cabFrontZ = chassisLength * 0.5 * S - 0.14 * S;
    const cabRearZ = cabFrontZ - cabLen;
    const cabCenterZ = (cabFrontZ + cabRearZ) * 0.5;
    const rWheel = 0.48 * S;
    const frontAxleZ = cabCenterZ + 0.12 * S;
    const rearAxle1Z = isTandem ? (-chassisLength * 0.5 * S + 1.88 * S) : (-chassisLength * 0.5 * S + 1.16 * S);
    const rearAxle2Z = isTandem ? (-chassisLength * 0.5 * S + 0.68 * S) : rearAxle1Z;
    const rearMidZ = isTandem ? (rearAxle1Z + rearAxle2Z) * 0.5 : rearAxle1Z;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        cabW: 2.20 * S,
        bedW: 2.34 * S,
        cabLen,
        cabFrontZ,
        cabRearZ,
        cabCenterZ,
        rWheel,
        tireW: 0.34 * S,
        trackHalfW: 0.94 * S,
        frontAxleZ,
        rearAxle1Z,
        rearAxle2Z,
        rearMidZ,
        frameBotY: 0.58 * S,
        frameTopY: 0.86 * S,
        frameRailHalfX: 0.44 * S,
        doorBotY: 1.06 * S,
        beltlineY: 1.62 * S,
        roofY: 2.46 * S,
        doorFrontZ: cabFrontZ - 0.22 * S,
        doorRearZ: cabRearZ + 0.18 * S,
        bedHingeY: 1.04 * S,
        bedHingeZ: -chassisLength * 0.5 * S + 0.34 * S,
        bedFrontZ: cabRearZ - 0.18 * S,
        bedRearZ: -chassisLength * 0.5 * S + 0.12 * S,
        bedWallH: 1.08 * S,
        bedFloorThick: 0.14 * S,
        isTandem: isTandem ? 1 : 0,
        hasGravelLoad: hasGravelLoad ? 1 : 0
    });

    const bedLen = L.bedFrontZ - L.bedRearZ;
    const bedFrontLocalZ = L.bedFrontZ - L.bedHingeZ;
    const bedRearLocalZ = L.bedRearZ - L.bedHingeZ;
    const bedCenterLocalZ = (bedFrontLocalZ + bedRearLocalZ) * 0.5;

    const matBody = makeMat('mat_truck_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.30, metalness: 0.16,
        hdrClearcoat: 0.55, weathering: 'subtle'
    });
    const matBed = makeMat('mat_truck_bed', 'primary_surface', {
        color: pal.bed, roughness: 0.42, metalness: 0.22, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'metal'
    });
    const matChassis = makeMat('mat_truck_chassis', 'metal_hardware', {
        color: '#2F353F', roughness: 0.52, metalness: 0.48, hdrMetalness: 0.78
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#1D2127', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#6B737E', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.32, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', {
        color: '#D4DEE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_truck_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matGravel = makeMat('mat_truck_gravel', 'stone_mineral', {
        color: '#767B82', roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matBoulder = makeMat('mat_truck_boulder', 'stone_mineral', {
        color: '#5C626B', roughness: 0.88, metalness: 0.03, microKind: 'stone'
    });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: '#FFF4D6', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF4D6', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF4D6', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF4D6', nightEmissiveIntensity: 1.55
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35, nightEmissive: beaconHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45
    });

    const matSideLivery = makeCanvasDecal('mat_bed_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(0, h * 0.64, w, h * 0.34);
        ctx.fillStyle = pal.decalFg;
        for (let i = -2; i < 16; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 42, h * 0.98);
            ctx.lineTo(i * 42 + 22, h * 0.98);
            ctx.lineTo(i * 42 + 44, h * 0.64);
            ctx.lineTo(i * 42 + 22, h * 0.64);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#181C22';
        ctx.fillRect(w * 0.06, h * 0.10, w * 0.44, h * 0.42);
        ctx.strokeStyle = pal.decalFg;
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.06, h * 0.10, w * 0.44, h * 0.42);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HD-40', w * 0.28, h * 0.31, w * 0.38);
    }, { width: 512, height: 256, roughness: 0.45 });

    const matRearHazard = makeCanvasDecal('mat_rear_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E222A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F4C430';
        for (let i = -2; i < 14; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 44, h);
            ctx.lineTo(i * 44 + 22, h);
            ctx.lineTo(i * 44 + 46, 0);
            ctx.lineTo(i * 44 + 24, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#181C22';
        ctx.fillRect(w * 0.18, h * 0.22, w * 0.64, h * 0.56);
        ctx.strokeStyle = '#F4C430';
        ctx.lineWidth = 5;
        ctx.strokeRect(w * 0.18, h * 0.22, w * 0.64, h * 0.56);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION • DUMP', w * 0.5, h * 0.5, w * 0.58);
    }, { width: 512, height: 192, roughness: 0.48 });

    const matHydGauge = makeCanvasDecal('mat_hyd_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#EEF3F7';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#242A33';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#D94336';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, -Math.PI * 0.25, Math.PI * 0.15);
        ctx.stroke();
        ctx.strokeStyle = '#1D2229';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#1D2229';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.48, r * 1.1);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cat_amber;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_bed) matByName.mat_truck_bed.color.set(p.bed);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_truck_beacon) {
            matByName.mat_truck_beacon.color.set(bx);
            setDayEmissive(matByName.mat_truck_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_truck_beacon, bx, 1.6);
        }
    });

    // 1. Single-Root Chassis Pivot
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 2. Heavy Ladder Frame Rails & Crossmembers
    const frameLen = L.cabFrontZ - L.bedRearZ - 0.08 * S;
    const frameCenterZ = (L.cabFrontZ + L.bedRearZ) * 0.5;
    const frameH = L.frameTopY - L.frameBotY;
    const frameMidY = (L.frameTopY + L.frameBotY) * 0.5;
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`chassis_rail_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, frameH, frameLen, 0.016 * S, 2, 2.4)), matChassis);
        rail.position.set(sgn * L.frameRailHalfX, frameMidY, frameCenterZ);
        chassisPivot.add(rail);
    }
    const crossZs = [L.cabFrontZ - 0.25 * S, L.cabRearZ - 0.10 * S, L.rearMidZ, L.bedHingeZ];
    for (const [idx, cz] of crossZs.entries()) {
        const beam = makeMesh(`chassis_crossmember_${idx + 1}`, makeRoundedBox(L.frameRailHalfX * 2.0 + 0.04 * S, frameH * 0.72, 0.16 * S, 0.014 * S, 1, 2.5), matChassis);
        beam.position.set(0, frameMidY, cz);
        chassisPivot.add(beam);
    }

    // 3. Cab-Over Lower Body with Arch Cutout (Zero WHEEL_ARCH_CLIP)
    const cabLowerGeo = makeWheelWellChassis({
        length: L.cabLen, width: L.cabW, groundClearance: 0.48 * S, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.06 * S, trunkSlopeDrop: 0.0, hoodLength: 0.34 * S, trunkLength: 0.10 * S,
        doorCutout: { zRear: L.doorRearZ - L.cabCenterZ, zFront: L.doorFrontZ - L.cabCenterZ, botY: L.doorBotY },
        axles: [{ z: L.frontAxleZ - L.cabCenterZ, wheelRadius: L.rWheel, clearance: 0.068 * S, tireWidth: L.tireW }]
    });
    const cabLowerMesh = markNamedPart(makeMesh('cab_lower_chassis', cabLowerGeo, matBody));
    cabLowerMesh.position.set(0, 0, L.cabCenterZ);
    chassisPivot.add(cabLowerMesh);
    cabLowerGeo.dispose();

    // Front Bumper, Radiator Grille, Tow Hooks & Headlights
    const frontBumper = makeMesh('front_heavy_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.12 * S, 0.28 * S, 0.24 * S, 0.022 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, 0.62 * S, L.cabFrontZ + 0.08 * S);
    const grille = makeMesh('front_radiator_grille', makeRecessedPanel(L.cabW * 0.62, 0.46 * S, 0.09 * S, 0.032 * S, 0.05 * S, 0.010 * S), matTrim);
    grille.position.set(0, 1.14 * S, L.cabFrontZ - 0.01 * S);
    chassisPivot.add(frontBumper, grille);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i + 1}`, makeRoundedBox(L.cabW * 0.52, 0.036 * S, 0.03 * S, 0.008 * S, 1, 2.6), matChrome);
        slat.position.set(0, 1.00 * S + i * 0.135 * S, L.cabFrontZ + 0.026 * S);
        chassisPivot.add(slat);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hook = makeMesh(`front_tow_hook_${tag}`, makeRoundedBox(0.08 * S, 0.09 * S, 0.14 * S, 0.014 * S, 1, 2.5), matBrass);
        hook.position.set(sgn * 0.56 * S, 0.58 * S, L.cabFrontZ + 0.20 * S);
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.80 * S, 0.96 * S, L.cabFrontZ + 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.095 * S, 0.026 * S, 0.008 * S, 1, 2.8), matHeadlight, false);
        hlLens.position.set(sgn * 0.80 * S, 0.96 * S, L.cabFrontZ + 0.042 * S);
        const marker = makeMesh(`amber_marker_${tag}`, makeRoundedBox(0.10 * S, 0.08 * S, 0.04 * S, 0.01 * S, 1, 2.6), matBeacon, false);
        marker.position.set(sgn * 1.04 * S, 0.96 * S, L.cabFrontZ + 0.01 * S);
        chassisPivot.add(hook, hlBezel, hlLens, marker);
    }

    // 4. Cab Greenhouse, Openable Doors (doorBotY > 2*rWheel + 0.06), Side Mirrors & LHD Interior
    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.cabW * 0.47, roofHalfW: L.cabW * 0.42,
        frontBotZ: L.doorFrontZ, frontTopZ: L.doorFrontZ - 0.18 * S,
        rearBotZ: L.cabRearZ + 0.06 * S, rearTopZ: L.cabRearZ + 0.14 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.cabW * 0.5, openAmount: 0.0
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.cabW, groundClearance: L.doorBotY - 0.06 * S, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: L.cabCenterZ - 0.12 * S, hudColor: beaconHex
    }, { trim: matTrim, interior: matTrim, body: matBody, hardware: matChrome });

    // Cab Roof Visor, Dual Warning Beacons, Asymmetric Air Horn (+X) & Whip Antenna (-X)
    const sunVisor = makeMesh('cab_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.86, 0.06 * S, 0.24 * S, 0.012 * S, 2, 2.5)), matTrim);
    sunVisor.position.set(0, L.roofY - 0.03 * S, L.doorFrontZ - 0.10 * S);
    sunVisor.rotation.x = 0.20;
    chassisPivot.add(sunVisor);

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.04 * S], [0.075 * S, 0.055 * S], [0, 0.055 * S]], 12);
    const beaconDomeGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.095 * S], [0.052 * S, 0.135 * S], [0, 0.145 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bBase = makeMesh(`roof_beacon_base_${tag}`, beaconBaseGeo, matTrim);
        bBase.position.set(sgn * 0.52 * S, L.roofY + 0.02 * S, L.cabCenterZ + 0.16 * S);
        const bDome = makeMesh(`roof_beacon_dome_${tag}`, beaconDomeGeo, matBeacon, false);
        bDome.position.set(sgn * 0.52 * S, L.roofY + 0.068 * S, L.cabCenterZ + 0.16 * S);
        chassisPivot.add(bBase, bDome);
    }
    beaconBaseGeo.dispose();
    beaconDomeGeo.dispose();

    const hornGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.028 * S, 0.22 * S], [0.068 * S, 0.34 * S], [0.058 * S, 0.34 * S], [0, 0.28 * S]], 10);
    hornGeo.rotateX(Math.PI * 0.5);
    const airHorn = makeMesh('cab_roof_air_horn', hornGeo, matChrome);
    airHorn.position.set(0.24 * S, L.roofY + 0.08 * S, L.cabCenterZ + 0.12 * S);
    chassisPivot.add(airHorn);
    hornGeo.dispose();

    makeStrutBetween('cab_radio_antenna', [-0.78 * S, L.roofY + 0.01 * S, L.cabCenterZ + 0.28 * S], [-0.82 * S, L.roofY + 0.68 * S, L.cabCenterZ + 0.16 * S], [0.014 * S, 0.006 * S], matTrim, { parent: chassisPivot });

    // 5. Hero Asymmetry: Left Chrome Exhaust Stack + Saddle Fuel Tank (+X) vs Right Hydraulic Reservoir + Pressure Gauge (-X)
    const stackBaseY = L.frameTopY - 0.06 * S;
    const stackTopY = L.roofY + 0.22 * S;
    const stackZ = L.cabRearZ - 0.08 * S;
    const stackPipeGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, stackTopY - stackBaseY - 0.12 * S],
        [0.058 * S, stackTopY - stackBaseY], [0, stackTopY - stackBaseY]
    ], 12);
    const exhaustStack = markNamedPart(makeMesh('exhaust_stack_l', stackPipeGeo, matChrome));
    exhaustStack.position.set(0.98 * S, stackBaseY, stackZ);
    const heatShieldGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 1.05 * S], [0, 1.05 * S]], 12);
    const heatShield = makeMesh('exhaust_heat_shield_l', heatShieldGeo, matTrim);
    heatShield.position.set(0.98 * S, stackBaseY + 0.32 * S, stackZ);
    chassisPivot.add(exhaustStack, heatShield);
    stackPipeGeo.dispose();
    heatShieldGeo.dispose();
    makeStrutBetween('exhaust_bracket_l', [L.frameRailHalfX, L.frameTopY, stackZ], [0.98 * S, stackBaseY + 0.12 * S, stackZ], 0.036 * S, matChassis, { parent: chassisPivot });

    const sideBayZ = (L.frontAxleZ - L.rWheel - 0.10 * S + L.rearAxle1Z + L.rWheel + 0.10 * S) * 0.5;
    const sideBayLen = Math.max(0.56 * S, (L.frontAxleZ - L.rWheel - 0.14 * S) - (L.rearAxle1Z + L.rWheel + 0.14 * S));
    const fuelTankGeo = makeLatheProfile([[0, -sideBayLen * 0.45], [0.22 * S, -sideBayLen * 0.45], [0.24 * S, -sideBayLen * 0.38], [0.24 * S, sideBayLen * 0.38], [0.22 * S, sideBayLen * 0.45], [0, sideBayLen * 0.45]], 14);
    fuelTankGeo.rotateX(Math.PI * 0.5);
    const fuelTank = makeMesh('fuel_tank_l', fuelTankGeo, matChrome);
    fuelTank.position.set(0.76 * S, 0.70 * S, sideBayZ);
    chassisPivot.add(fuelTank);
    fuelTankGeo.dispose();
    makeStrutBetween('fuel_tank_mount_l', [L.frameRailHalfX, 0.72 * S, sideBayZ], [0.74 * S, 0.72 * S, sideBayZ], 0.042 * S, matChassis, { parent: chassisPivot });

    const hydBox = makeMesh('hydraulic_reservoir_r', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.42 * S, sideBayLen * 0.84, 0.024 * S, 2, 2.4)), matTrim);
    hydBox.position.set(-0.74 * S, 0.72 * S, sideBayZ);
    chassisPivot.add(hydBox);
    const gaugeDialGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.032 * S], [0, 0.032 * S]], 14);
    gaugeDialGeo.rotateZ(Math.PI * 0.5);
    const hydGauge = makeMesh('hydraulic_pressure_gauge_r', gaugeDialGeo, matBrass);
    hydGauge.position.set(-0.94 * S, 0.78 * S, sideBayZ);
    chassisPivot.add(hydGauge);
    gaugeDialGeo.dispose();
    mountSurfaceDecal('decal_hyd_gauge', hydGauge, matHydGauge, [0.125 * S, 0.125 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 });

    // 6. Axles, Differentials, Wheels (radial_x AO), Rear Fenders & Rear Bumper
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.068 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);

    const axleSpecs = [['f', L.frontAxleZ, true], ['r1', L.rearAxle1Z, false]];
    if (isTandem) axleSpecs.push(['r2', L.rearAxle2Z, false]);

    for (const [axleTag, zPos, canSteer] of axleSpecs) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.062 * S, matChassis, { parent: chassisPivot });
        const diff = makeMesh(`axle_diff_${axleTag}`, makeRoundedBox(0.24 * S, 0.24 * S, 0.24 * S, 0.055 * S, 2, 2.2), matChassis);
        diff.position.set(0, L.rWheel, zPos);
        chassisPivot.add(diff);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            if (canSteer) {
                const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
                flare.position.set(sgn * (L.cabW * 0.5 + 0.015 * S), L.rWheel, zPos);
                chassisPivot.add(flare);
            }
            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    const rearFenderLen = isTandem ? (L.rearAxle1Z - L.rearAxle2Z + L.rWheel * 2.15) : (L.rWheel * 2.25);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fender = makeMesh(`rear_mudguard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.tireW + 0.08 * S, 0.055 * S, rearFenderLen, 0.012 * S, 2, 2.5)), matTrim);
        fender.position.set(sgn * L.trackHalfW, L.rWheel * 2 + 0.08 * S, L.rearMidZ);
        const flap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(L.tireW + 0.04 * S, 0.36 * S, 0.032 * S, 0.008 * S, 1, 2.6), matTrim);
        flap.position.set(sgn * L.trackHalfW, L.rWheel + 0.14 * S, L.rearAxle2Z - L.rWheel - 0.06 * S);
        chassisPivot.add(fender, flap);
        makeStrutBetween(`mudguard_stay_${tag}`, [sgn * L.frameRailHalfX, L.frameTopY, L.rearMidZ], [sgn * L.trackHalfW, L.rWheel * 2 + 0.06 * S, L.rearMidZ], 0.026 * S, matChassis, { parent: chassisPivot });
    }

    const rearBumper = makeMesh('rear_underride_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.94, 0.18 * S, 0.16 * S, 0.016 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, 0.56 * S, L.bedRearZ + 0.02 * S);
    chassisPivot.add(rearBumper);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.12 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.78 * S, 0.56 * S, L.bedRearZ - 0.05 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.072 * S, 0.022 * S, 0.006 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * 0.78 * S, 0.56 * S, L.bedRearZ - 0.078 * S);
        chassisPivot.add(tlBezel, tlLens);
    }

    // 7. Articulated Hydraulic Dump Bed (Zeroed Rest Pose + Offset Sink for dumpTilt)
    const dumpBedPivot = markNamedPart(mountPivotAtLocal('dump_bed_pivot', chassisPivot, [0, L.bedHingeY, L.bedHingeZ], {
        role: 'dump_bed_tilt', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 0] }, defaultOpenRatio: dumpTilt
    }));
    const bedOffset = makeOffsetGroup(dumpBedPivot, 'dump_bed_offset', { rot: [-dumpTilt * 0.72, 0, 0] });

    // Hinge Trunnion Brackets connecting Chassis to Dump Bed
    for (const sgn of [-1, 1]) {
        const trunnion = makeMesh(`bed_hinge_trunnion_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.22 * S, 0.20 * S, 0.02 * S, 1, 2.4), matChassis);
        trunnion.position.set(sgn * L.frameRailHalfX, L.bedHingeY - 0.08 * S, L.bedHingeZ);
        chassisPivot.add(trunnion);
    }

    // Bed Floor Deck & Longitudinal Sub-Rails
    const bedFloorLocalY = 0.16 * S;
    const bedFloor = markNamedPart(makeMesh('dump_bed_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.bedFloorThick, bedLen, 0.022 * S, 2, 2.4)), matBed));
    bedFloor.position.set(0, bedFloorLocalY, bedCenterLocalZ);
    bedOffset.add(bedFloor);

    // Front Bulkhead & Overhanging Cab Guard Canopy
    const wallThick = 0.12 * S;
    const bedFrontWall = makeMesh('dump_bed_front_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.bedWallH, wallThick, 0.022 * S, 2, 2.4)), matBed);
    bedFrontWall.position.set(0, bedFloorLocalY + L.bedWallH * 0.5, bedFrontLocalZ - wallThick * 0.5);
    const cabGuard = makeMesh('dump_bed_cab_guard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.96, 0.085 * S, 0.88 * S, 0.018 * S, 2, 2.5)), matBed);
    cabGuard.position.set(0, bedFloorLocalY + L.bedWallH + 0.34 * S, bedFrontLocalZ + 0.34 * S);
    bedOffset.add(bedFrontWall, cabGuard);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`cab_guard_post_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.bedW * 0.42), bedFloorLocalY + L.bedWallH - 0.06 * S, bedFrontLocalZ - wallThick * 0.5],
            [sgn * (L.bedW * 0.42), bedFloorLocalY + L.bedWallH + 0.34 * S, bedFrontLocalZ + 0.02 * S],
            0.048 * S, matBed, { parent: bedOffset });
    }

    // Left & Right Side Walls with External Structural Stiffener Ribs & Top Rails
    const ribCount = Math.max(4, Math.round(bedLen / 0.72));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = makeMesh(`dump_bed_wall_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(wallThick, L.bedWallH, bedLen - 0.04 * S, 0.020 * S, 2, 2.4)), matBed);
        sideWall.position.set(sgn * (L.bedW * 0.5 - wallThick * 0.5), bedFloorLocalY + L.bedWallH * 0.5, bedCenterLocalZ);
        const topRail = makeMesh(`dump_bed_top_rail_${tag}`, makeRoundedBox(wallThick + 0.05 * S, 0.09 * S, bedLen + 0.04 * S, 0.016 * S, 2, 2.5), matTrim);
        topRail.position.set(sgn * (L.bedW * 0.5 - wallThick * 0.5), bedFloorLocalY + L.bedWallH + 0.03 * S, bedCenterLocalZ);
        bedOffset.add(sideWall, topRail);

        for (let r = 0; r < ribCount; r++) {
            const rz = bedRearLocalZ + 0.36 * S + (r / Math.max(1, ribCount - 1)) * (bedLen - 0.72 * S);
            const rib = makeMesh(`bed_rib_${tag}_${r + 1}`, makeRoundedBox(0.065 * S, L.bedWallH * 0.88, 0.085 * S, 0.012 * S, 1, 2.5), matBed);
            rib.position.set(sgn * (L.bedW * 0.5 + 0.022 * S), bedFloorLocalY + L.bedWallH * 0.48, rz);
            bedOffset.add(rib);
        }

        mountSurfaceDecal(`decal_bed_side_${tag}`, sideWall, matSideLivery, [Math.min(1.55 * S, bedLen * 0.48), 0.72 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005, offsetUV: [0, -0.02 * S]
        });
    }

    // 8. Articulated Swinging Tailgate (+X opens backward -Z under gravity)
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', bedOffset, [0, bedFloorLocalY + L.bedWallH - 0.04 * S, bedRearLocalZ + 0.06 * S], {
        role: 'tailgate_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 65] }, defaultOpenRatio: dumpTilt
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [dumpTilt * 0.85, 0, 0] });
    const tailgateH = L.bedWallH - 0.06 * S;
    const tailgatePanel = makeMesh('dump_tailgate_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - wallThick * 2 - 0.04 * S, tailgateH, 0.11 * S, 0.018 * S, 2, 2.4)), matBed);
    tailgatePanel.position.set(0, -tailgateH * 0.5, 0);
    tailgateOffset.add(tailgatePanel);

    for (const yOff of [-tailgateH * 0.26, -tailgateH * 0.74]) {
        const tgRib = makeMesh(`tailgate_rib_${yOff < -tailgateH * 0.5 ? 'bot' : 'top'}`, makeRoundedBox(L.bedW - wallThick * 2 - 0.10 * S, 0.075 * S, 0.05 * S, 0.010 * S, 1, 2.5), matTrim);
        tgRib.position.set(0, yOff, -0.055 * S);
        tailgateOffset.add(tgRib);
    }
    mountSurfaceDecal('decal_tailgate_hazard', tailgatePanel, matRearHazard, [1.48 * S, 0.42 * S], {
        face: '-z', surfaceOffset: 0.005, offsetUV: [0, 0]
    });

    // 9. Optional Sculpted Quarry Gravel & Boulder Load (hasGravelLoad structure knob)
    if (hasGravelLoad) {
        const gravelGroup = makeGroup('gravel_load_group');
        const mound = makeMesh('gravel_mound_base', makeSmoothBlob(1.0, {
            wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.8,
            scaleX: (L.bedW - wallThick * 2) * 0.47, scaleY: L.bedWallH * 0.56, scaleZ: bedLen * 0.44, seed: 41
        }), matGravel);
        mound.position.set(0, bedFloorLocalY + L.bedWallH * 0.56, bedCenterLocalZ + 0.04 * S);
        gravelGroup.add(mound);

        for (let b = 0; b < 7; b++) {
            const bx = (rand() - 0.5) * (L.bedW - 0.65 * S);
            const bz = bedCenterLocalZ + (rand() - 0.5) * (bedLen - 0.95 * S);
            const br = (0.16 + rand() * 0.12) * S;
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(br, { wSeg: 6, hSeg: 5, amp: 0.22, freq: 2.2, scaleY: 0.76, seed: 100 + b * 17 })));
            const rock = makeMesh(`quarry_boulder_${b + 1}`, rockGeo, b % 2 === 0 ? matBoulder : matGravel);
            rock.position.set(bx, bedFloorLocalY + L.bedWallH * 0.92 + (rand() - 0.3) * 0.12 * S, bz);
            rock.rotation.set(rand() * 1.4, rand() * 3.1, rand() * 1.4);
            gravelGroup.add(rock);
        }
        bedOffset.add(gravelGroup);
    }

    // 10. Twin Telescoping Hydraulic Lift Pistons (look_at_pair across chassisPivot <-> bedOffset)
    const pistonChassisZ = L.bedFrontZ - 0.68 * S;
    const pistonBedLocalZ = bedFrontLocalZ - 0.42 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `dump_hoist_piston_${tag}`,
            chassisPivot, [sgn * 0.32 * S, L.frameBotY + 0.10 * S, pistonChassisZ],
            bedOffset, [sgn * 0.32 * S, bedFloorLocalY + 0.04 * S, pistonBedLocalZ],
            [0.056 * S, 0.034 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 3.2 }
        );
    }

    // 11. Sockets & Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.44 * S, L.doorBotY + 0.26 * S, L.cabCenterZ - 0.12 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('top_stack', bedOffset, [0, bedFloorLocalY + 0.10 * S, bedCenterLocalZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([cabLowerMesh, gh.group, frontBumper, rearBumper], { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(bedOffset, { name: 'col_dump_bed', type: 'box', parentNode: bedOffset, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearMidZ).toFixed(4))
        }
    });
}