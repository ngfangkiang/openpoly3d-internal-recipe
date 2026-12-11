// Asset: urban_cement_truck | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Cab-Over-Engine Rotating Mixer
// Features: Openable COE doors above front arch, 2/3-axle tandem switch, tilted spinning drum, swivel chute

export const meta = {
    id: 'urban_cement_truck',
    name: 'Urban Cement Truck',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'rotating_mixer_drum', 'swivel_chute'],
    sceneTags: ['vehicle', 'truck', 'cement_mixer', 'construction', 'urban', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_yellow', options: ['metro_yellow', 'civic_white', 'industrial_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.6, min: 5.0, max: 6.4, step: 0.2 },
        axleCount: { type: 'select', group: 'structure', default: '3_axle', options: ['2_axle', '3_axle'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Metro 3-Axle Mixer', values: { colorway: 'metro_yellow', accentColor: '', chassisLength: 5.6, axleCount: '3_axle', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Axle', values: { colorway: 'civic_white', accentColor: '', chassisLength: 5.0, axleCount: '2_axle', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Pour Open', values: { colorway: 'industrial_orange', accentColor: '', chassisLength: 6.4, axleCount: '3_axle', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Site Shift', values: { colorway: 'metro_yellow', accentColor: '#FF9E2C', chassisLength: 5.8, axleCount: '3_axle', openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Civic Fleet Pour', values: { colorway: 'civic_white', accentColor: '#2F6FD6', chassisLength: 5.4, axleCount: '2_axle', openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['construction_site_tower_crane', 'city_asphalt_road_straight', 'heavy_hydraulic_excavator', 'urban_site_barrier_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_yellow', 'civic_white', 'industrial_orange'], 'metro_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 5.0, 6.4, 5.6);
    const axleCount = pick(options.axleCount, ['2_axle', '3_axle'], '3_axle');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, axleCount, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_yellow: { cab: '#E8A825', drum: '#F1F4F8', stripe: '#E8A825', frame: '#2E343D', rim: '#C2CCD8', caliper: '#D9483B', beacon: '#FF9E2C' },
        civic_white: { cab: '#EEF4FA', drum: '#E6EEF5', stripe: '#2F6FD6', frame: '#2A303A', rim: '#B8C4D0', caliper: '#2F6FD6', beacon: '#FF9E2C' },
        industrial_orange: { cab: '#DF6424', drum: '#F3EEE6', stripe: '#2B313B', frame: '#272C34', rim: '#C8C2B8', caliper: '#E8A825', beacon: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_yellow;
    const stripeHex = resolveHex(accentColor, pal.stripe);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const len = chassisLength * S;
    const zFront = len * 0.5;
    const zRear = -len * 0.5;
    const cabFrontZ = zFront - 0.04 * S;
    const cabRearZ = zFront - 1.76 * S;
    const cabCenterZ = (cabFrontZ + cabRearZ) * 0.5;
    const rearBedLen = cabRearZ - zRear;
    const drumLen = Math.min(rearBedLen - 0.62 * S, 3.45 * S);
    const drumPivotZ = (cabRearZ - 0.34 * S + zRear + 0.42 * S) * 0.5;
    const rearAxleZ = zRear + 1.02 * S;
    const midAxleZ = rearAxleZ + 1.12 * S;

    const L = strictLayout({
        S, length: len, width: 2.28 * S, cabW: 2.16 * S, cabLen: cabFrontZ - cabRearZ,
        zFront, zRear, cabFrontZ, cabRearZ, cabCenterZ,
        groundClearance: 0.36 * S, frameBotY: 0.74 * S, frameTopY: 0.98 * S,
        doorBotY: 1.06 * S, beltlineY: 1.78 * S, roofY: 2.66 * S,
        rWheel: 0.48 * S, tireW: 0.34 * S, trackHalfW: 0.94 * S,
        frontAxleZ: zFront - 1.06 * S, rearAxleZ, midAxleZ,
        doorFrontZ: zFront - 0.22 * S, doorRearZ: zFront - 1.48 * S,
        rDrum: 0.92 * S, drumLen, drumPivotY: 1.94 * S, drumPivotZ, drumTiltX: 0.21,
        chutePivotY: 1.56 * S, chutePivotZ: zRear + 0.24 * S
    });

    const matCab = makeMat('mat_truck_cab', 'primary_surface', { color: pal.cab, roughness: 0.28, metalness: 0.12, hdrClearcoat: 0.65, weathering: 'subtle' });
    const matDrum = makeMat('mat_mixer_drum', 'primary_surface', { color: pal.drum, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.45, aoAxis: 'radial_z', weathering: 'subtle' });
    const matStripe = makeMat('mat_drum_stripe', 'cloth_accent', { color: stripeHex, roughness: 0.36, metalness: 0.10, aoAxis: 'radial_z' });
    const matFrame = makeMat('mat_chassis_frame', 'secondary_trim', { color: pal.frame, roughness: 0.74, metalness: 0.18, microKind: 'panel_lines' });
    const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', { color: '#7D8794', roughness: 0.32, metalness: 0.56, hdrMetalness: 0.90 });
    const matChrome = makeMat('mat_chrome_stack', 'metal_hardware', { color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_cab_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: '#FFF6E0', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF2CC', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FFF2CC', dayEmissiveIntensity: 0.28, nightEmissive: '#FFF2CC', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_roof_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35, nightEmissive: beaconHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const fleetDecalMat = makeCanvasDecal('decal_fleet_door', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242C';
        ctx.fillRect(14, 18, w - 28, h - 36);
        ctx.strokeStyle = '#E8A825';
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 24, w - 40, h - 48);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('METRO MIX', w * 0.5, h * 0.48, w - 72);
        ctx.fillStyle = '#E8A825';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('UNIT 08 · READY-MIX', w * 0.5, h * 0.78, w - 72);
    }, { width: 512, height: 256, roughness: 0.42 });

    const hazardDecalMat = makeCanvasDecal('decal_rear_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#E8A825';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1D2128';
        for (let i = -h; i < w + h; i += 64) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 32, 0);
            ctx.lineTo(i + 32 - h * 0.65, h);
            ctx.lineTo(i - h * 0.65, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1D2128';
        ctx.fillRect(w * 0.26, h * 0.22, w * 0.48, h * 0.56);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CAUTION · WIDE TURNS', w * 0.5, h * 0.60, w * 0.44);
    }, { width: 512, height: 128, transparent: false, roughness: 0.55 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_yellow;
        const sx = rHex(applied.accentColor, p.stripe);
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_truck_cab) matByName.mat_truck_cab.color.set(p.cab);
        if (matByName.mat_mixer_drum) matByName.mat_mixer_drum.color.set(p.drum);
        if (matByName.mat_drum_stripe) matByName.mat_drum_stripe.color.set(sx);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_roof_beacon) {
            matByName.mat_roof_beacon.color.set(bx);
            setDayEmissive(matByName.mat_roof_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_roof_beacon, bx, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Cab-Over-Engine Lower Body with Arch Cutout + Door Aperture
    const cabLowerGeo = makeWheelWellChassis({
        length: L.cabLen, width: L.cabW, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.04 * S, trunkSlopeDrop: 0.0, hoodLength: 0.14 * S, trunkLength: 0.06 * S,
        doorCutout: { zRear: L.doorRearZ - L.cabCenterZ, zFront: L.doorFrontZ - L.cabCenterZ, botY: L.doorBotY },
        axles: [{ z: L.frontAxleZ - L.cabCenterZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW }]
    });
    const cabLowerMesh = markNamedPart(makeMesh('cab_lower_body', cabLowerGeo, matCab));
    cabLowerMesh.position.z = L.cabCenterZ;
    chassisPivot.add(cabLowerMesh);
    cabLowerGeo.dispose();

    // 2. Cab Greenhouse, Openable Doors, Mirrors & Interior
    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.cabW * 0.47, roofHalfW: L.cabW * 0.43,
        frontBotZ: L.doorFrontZ, frontTopZ: L.doorFrontZ - 0.14 * S,
        rearBotZ: L.cabRearZ + 0.06 * S, rearTopZ: L.cabRearZ + 0.12 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matCab, trim: matFrame, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.cabW * 0.5, openAmount
        }, { body: matCab, trim: matFrame, interior: matFrame, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matCab, trim: matFrame, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`door_fleet_badge_${side}`, door.outerPanel, fleetDecalMat, [0.58 * S, 0.28 * S], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.005 * S, offsetUV: [0, -0.04 * S], parent: door.doorHost
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.cabW, groundClearance: L.doorBotY - 0.08 * S, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: L.cabCenterZ - 0.08 * S, hudColor: beaconHex
    }, { trim: matFrame });

    // 3. Cab Front Bumper, Grille, Headlights, Sun Visor & Roof Beacon Bar
    const frontBumper = markNamedPart(makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 1.04, 0.30 * S, 0.26 * S, 0.03 * S, 2, 2.5)), matFrame));
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, L.zFront - 0.02 * S);
    const frontGrille = makeMesh('front_radiator_grille', makeRecessedPanel(L.cabW * 0.66, 0.56 * S, 0.08 * S, 0.035 * S, 0.045 * S, 0.01 * S), matFrame);
    frontGrille.position.set(0, L.beltlineY - 0.42 * S, L.cabFrontZ + 0.01 * S);
    const sunVisor = makeMesh('cab_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.88, 0.08 * S, 0.24 * S, 0.016 * S, 2, 2.5)), matFrame);
    sunVisor.position.set(0, L.roofY - 0.03 * S, L.doorFrontZ - 0.04 * S);
    sunVisor.rotation.x = 0.22;
    chassisPivot.add(frontBumper, frontGrille, sunVisor);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.cabW * 0.58, 0.036 * S, 0.04 * S, 0.008 * S, 1, 2.5), matChrome);
        slat.position.set(0, L.beltlineY - (0.28 + i * 0.14) * S, L.cabFrontZ + 0.025 * S);
        chassisPivot.add(slat);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.18 * S, 0.08 * S, 0.02 * S, 0.035 * S, 0.008 * S), matFrame);
        hlBezel.position.set(sgn * 0.78 * S, L.groundClearance + 0.16 * S, L.zFront + 0.08 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.11 * S, 0.028 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.16 * S, L.zFront + 0.115 * S);
        const stepBar = makeMesh(`cab_step_${tag}`, makeRoundedBox(0.14 * S, 0.045 * S, 0.42 * S, 0.01 * S, 1, 2.5), matSteel);
        stepBar.position.set(sgn * (L.cabW * 0.5 + 0.03 * S), L.groundClearance + 0.20 * S, L.frontAxleZ + 0.42 * S);
        const grabRail = makeStrutBetween(`cab_grab_rail_${tag}`, [sgn * (L.cabW * 0.5 + 0.03 * S), L.doorBotY + 0.08 * S, L.doorRearZ - 0.06 * S], [sgn * (L.cabW * 0.5 + 0.03 * S), L.beltlineY + 0.34 * S, L.doorRearZ - 0.06 * S], 0.018 * S, matChrome, { parent: chassisPivot });
        chassisPivot.add(hlBezel, hlLens, stepBar, grabRail);
    }

    const beaconBar = markNamedPart(makeMesh('roof_beacon_bar', makeRoundedBox(1.26 * S, 0.06 * S, 0.22 * S, 0.015 * S, 2, 2.5), matSteel));
    beaconBar.position.set(0, L.roofY + 0.04 * S, L.cabCenterZ + 0.18 * S);
    chassisPivot.add(beaconBar);
    const beaconGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.04 * S], [0.082 * S, 0.15 * S], [0.04 * S, 0.18 * S], [0, 0.185 * S]], 12);
    for (const sgn of [-1, 1]) {
        const dome = makeMesh(`roof_beacon_${sgn > 0 ? 'l' : 'r'}`, beaconGeo, matBeacon, false);
        dome.position.set(sgn * 0.46 * S, L.roofY + 0.06 * S, L.cabCenterZ + 0.18 * S);
        chassisPivot.add(dome);
    }
    beaconGeo.dispose();

    // 4. Heavy-Duty Steel Ladder Chassis Frame & Rear Bumper
    const frameLen = L.cabRearZ - L.zRear + 0.24 * S;
    const frameCenterZ = (L.cabRearZ + 0.18 * S + L.zRear + 0.06 * S) * 0.5;
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`frame_rail_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, frameLen, 0.016 * S, 2, 2.5)), matFrame);
        rail.position.set(sgn * 0.46 * S, (L.frameBotY + L.frameTopY) * 0.5, frameCenterZ);
        chassisPivot.add(rail);
    }
    for (let i = 0; i < 4; i++) {
        const cz = L.zRear + 0.24 * S + (frameLen - 0.48 * S) * (i / 3);
        const cross = makeMesh(`frame_crossmember_${i}`, makeRoundedBox(0.96 * S, 0.18 * S, 0.14 * S, 0.014 * S, 1, 2.5), matFrame);
        cross.position.set(0, (L.frameBotY + L.frameTopY) * 0.5, cz);
        chassisPivot.add(cross);
    }

    const rearBumper = markNamedPart(makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.28 * S, 0.20 * S, 0.02 * S, 2, 2.5)), matFrame));
    rearBumper.position.set(0, L.groundClearance + 0.24 * S, L.zRear + 0.08 * S);
    chassisPivot.add(rearBumper);
    mountSurfaceDecal('rear_hazard_chevron', rearBumper, hazardDecalMat, [1.34 * S, 0.20 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: chassisPivot
    });
    for (const sgn of [-1, 1]) {
        const tl = makeMesh(`taillight_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.24 * S, 0.12 * S, 0.04 * S, 0.01 * S, 1, 2.6), matTailLight, false);
        tl.position.set(sgn * 0.88 * S, L.groundClearance + 0.24 * S, L.zRear - 0.025 * S);
        chassisPivot.add(tl);
    }

    // 5. Front & Rear Mixer Drum Pedestals + Pressurized Water Tank
    const frontPedZ = L.cabRearZ - 0.34 * S;
    const rearPedZ = L.zRear + 0.58 * S;
    const frontTower = markNamedPart(makeMesh('drum_front_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 1.38 * S, 0.44 * S, 0.03 * S, 2, 2.5)), matFrame));
    frontTower.position.set(0, L.frameTopY + 0.66 * S, frontPedZ);
    const gearbox = makeMesh('drum_drive_gearbox', makeRoundedBox(0.56 * S, 0.52 * S, 0.36 * S, 0.04 * S, 2, 2.5), matSteel);
    gearbox.position.set(0, L.drumPivotY - Math.sin(L.drumTiltX) * (L.drumLen * 0.46), frontPedZ - 0.16 * S);
    chassisPivot.add(frontTower, gearbox);

    const waterTankGeo = makeLatheProfile([[0, -0.56 * S], [0.22 * S, -0.52 * S], [0.25 * S, -0.44 * S], [0.25 * S, 0.44 * S], [0.22 * S, 0.52 * S], [0, 0.56 * S]], 14);
    waterTankGeo.rotateZ(Math.PI * 0.5);
    const waterTank = markNamedPart(makeMesh('pressurized_water_tank', waterTankGeo, matDrum));
    waterTank.position.set(0, L.frameTopY + 1.54 * S, frontPedZ + 0.02 * S);
    chassisPivot.add(waterTank);
    waterTankGeo.dispose();
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`water_tank_strut_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.32 * S, L.frameTopY + 1.24 * S, frontPedZ], [sgn * 0.32 * S, L.frameTopY + 1.48 * S, frontPedZ + 0.02 * S], 0.035 * S, matFrame, { parent: chassisPivot });
    }

    for (const sgn of [-1, 1]) {
        const post = makeMesh(`rear_pedestal_post_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 1.48 * S, 0.24 * S, 0.02 * S, 2, 2.5)), matFrame);
        post.position.set(sgn * 0.52 * S, L.frameTopY + 0.72 * S, rearPedZ);
        const roller = makeMesh(`drum_support_roller_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile([[0, -0.09 * S], [0.14 * S, -0.09 * S], [0.14 * S, 0.09 * S], [0, 0.09 * S]], 12), matSteel);
        roller.rotation.x = Math.PI * 0.5 + L.drumTiltX;
        roller.position.set(sgn * 0.46 * S, L.frameTopY + 0.86 * S, rearPedZ + 0.08 * S);
        chassisPivot.add(post, roller);
    }
    const rearBridge = makeMesh('rear_pedestal_bridge', makeRoundedBox(1.24 * S, 0.16 * S, 0.26 * S, 0.02 * S, 2, 2.5), matFrame);
    rearBridge.position.set(0, L.frameTopY + 0.54 * S, rearPedZ);
    chassisPivot.add(rearBridge);

    // 6. Tilted Rotating Cement Mixer Drum (Zeroed Rest Pose via Offset Frame)
    const drumTiltFrame = makeOffsetGroup(chassisPivot, 'drum_tilt_frame', {
        rot: [L.drumTiltX, 0, 0], pos: [0, L.drumPivotY, L.drumPivotZ]
    });
    const mixerDrumPivot = markNamedPart(mountPivotAtLocal('mixer_drum_pivot', drumTiltFrame, [0, 0, 0], {
        role: 'rotary_drum', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'z' }
    }));

    const halfD = L.drumLen * 0.5;
    const rD = L.rDrum;
    const drumProfile = [
        [0, -halfD], [rD * 0.46, -halfD], [rD * 0.52, -halfD + 0.14 * S],
        [rD * 0.68, -halfD + 0.55 * S], [rD * 0.96, -halfD * 0.24],
        [rD, halfD * 0.08], [rD * 0.94, halfD * 0.36],
        [rD * 0.58, halfD * 0.82], [rD * 0.28, halfD], [0, halfD]
    ];
    const drumGeo = makeLatheProfile(drumProfile, 22);
    drumGeo.rotateX(Math.PI * 0.5);
    mixerDrumPivot.add(markNamedPart(makeMesh('mixer_drum_shell', drumGeo, matDrum)));
    drumGeo.dispose();

    const wearRingGeo = new THREE.TorusGeometry(rD * 0.67, 0.048 * S, 8, 22);
    const wearRing = makeMesh('drum_roller_track', wearRingGeo, matSteel);
    wearRing.position.z = -halfD + 0.56 * S;
    mixerDrumPivot.add(wearRing);
    wearRingGeo.dispose();

    const evalDrumRadius = (yVal) => {
        const u = (yVal + halfD) / L.drumLen;
        if (u < 0.25) return rD * (0.50 + u * 1.84);
        if (u < 0.68) return rD * (0.96 + Math.sin((u - 0.25) / 0.43 * Math.PI) * 0.05);
        return rD * (0.96 - (u - 0.68) / 0.32 * 0.62);
    };
    const stripeGeo = wrapRibbonOnSurface(evalDrumRadius, -halfD * 0.65, halfD * 0.65, {
        turns: 1.5, samples: 44, thickness: 0.018 * S, width: 0.24 * S, embed: 0.004 * S, profile: 'strap'
    });
    stripeGeo.rotateX(Math.PI * 0.5);
    mixerDrumPivot.add(makeMesh('drum_spiral_stripe', stripeGeo, matStripe));
    stripeGeo.dispose();

    const finGeo = wrapRibbonOnSurface(evalDrumRadius, -halfD * 0.58, halfD * 0.55, {
        turns: 1.5, samples: 36, thickness: 0.036 * S, width: 0.045 * S, embed: 0.008 * S, startDeg: 180, profile: 'strap'
    });
    finGeo.rotateX(Math.PI * 0.5);
    mixerDrumPivot.add(makeMesh('drum_spiral_rib', finGeo, matSteel));
    finGeo.dispose();

    // 7. Rear Charging Hopper, Collector & Articulated Swivel Chute
    const hopperGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.34 * S, 0.26 * S], [0.46 * S, 0.52 * S], [0.42 * S, 0.54 * S], [0, 0.44 * S]
    ], 14);
    const hopper = markNamedPart(makeMesh('rear_charging_hopper', hopperGeo, matCab));
    hopper.position.set(0, L.frameTopY + 1.44 * S, L.zRear + 0.30 * S);
    const collector = makeMesh('rear_discharge_collector', makeRoundedBox(0.56 * S, 0.48 * S, 0.42 * S, 0.04 * S, 2, 2.5), matFrame);
    collector.position.set(0, L.chutePivotY + 0.28 * S, L.zRear + 0.34 * S);
    chassisPivot.add(hopper, collector);
    hopperGeo.dispose();

    const chutePivot = markNamedPart(mountPivotAtLocal('chute_pivot', chassisPivot, [0, L.chutePivotY, L.chutePivotZ], {
        role: 'chute_swivel', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-65, 65] }
    }));
    const chuteOffset = makeOffsetGroup(chutePivot, 'chute_offset', { rot: [0, openAmount * 0.85, 0] });
    const chuteBase = makeMesh('discharge_chute_trough', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.16 * S, 1.18 * S, 0.025 * S, 2, 2.5)), matSteel);
    chuteBase.position.set(0, -0.14 * S, -0.52 * S);
    chuteBase.rotation.x = 0.26;
    const chuteSideL = makeMesh('chute_rail_l', makeRoundedBox(0.045 * S, 0.14 * S, 1.14 * S, 0.01 * S, 1, 2.5), matCab);
    chuteSideL.position.set(0.18 * S, -0.06 * S, -0.52 * S);
    chuteSideL.rotation.x = 0.26;
    const chuteSideR = makeMesh('chute_rail_r', makeRoundedBox(0.045 * S, 0.14 * S, 1.14 * S, 0.01 * S, 1, 2.5), matCab);
    chuteSideR.position.set(-0.18 * S, -0.06 * S, -0.52 * S);
    chuteSideR.rotation.x = 0.26;
    const chuteLip = makeMesh('chute_extension_lip', makeRoundedBox(0.34 * S, 0.08 * S, 0.42 * S, 0.015 * S, 1, 2.5), matSteel);
    chuteLip.position.set(0, -0.32 * S, -1.16 * S);
    chuteLip.rotation.x = 0.30;
    chuteOffset.add(chuteBase, chuteSideL, chuteSideR, chuteLip);
    makeStrutBetween('chute_support_jack', [0, -0.34 * S, -0.04 * S], [0, -0.22 * S, -0.54 * S], 0.026 * S, matChrome, { parent: chuteOffset });

    // 8. Hero Asymmetry: Left Fuel Tank + Spare Chute | Right Exhaust Stack + Rear Access Ladder
    const fuelTankZ = L.cabRearZ - 0.62 * S;
    const fuelTank = markNamedPart(makeMesh('side_fuel_tank', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.44 * S, 0.88 * S, 0.06 * S, 2, 2.4)), matSteel));
    fuelTank.position.set(0.80 * S, L.frameBotY + 0.06 * S, fuelTankZ);
    const spareChute = makeMesh('spare_chute_stowed', makeRoundedBox(0.28 * S, 0.14 * S, 1.10 * S, 0.02 * S, 1, 2.5), matCab);
    spareChute.position.set(0.92 * S, L.frameTopY + 0.18 * S, L.rearAxleZ + 0.25 * S);
    chassisPivot.add(fuelTank, spareChute);

    const hydCooler = makeMesh('hydraulic_cooler_box', makeRecessedPanel(0.36 * S, 0.42 * S, 0.62 * S, 0.03 * S, 0.04 * S, 0.01 * S, { upAxis: '-x' }), matFrame);
    hydCooler.position.set(-0.76 * S, L.frameBotY + 0.08 * S, fuelTankZ);
    chassisPivot.add(hydCooler);

    const exhaustPipeGeo = makeTaperedTube([
        [-0.86 * S, L.frameBotY + 0.20 * S, L.cabRearZ - 0.14 * S],
        [-0.96 * S, L.beltlineY, L.cabRearZ - 0.14 * S],
        [-0.96 * S, L.roofY + 0.34 * S, L.cabRearZ - 0.14 * S],
        [-0.96 * S, L.roofY + 0.46 * S, L.cabRearZ - 0.26 * S]
    ], [0.055 * S, 0.055 * S, 0.052 * S, 0.048 * S], 18, 10);
    chassisPivot.add(markNamedPart(makeMesh('vertical_exhaust_stack', exhaustPipeGeo, matChrome)));
    exhaustPipeGeo.dispose();
    const mufflerShield = makeMesh('exhaust_heat_shield', makeRoundedBox(0.16 * S, 0.82 * S, 0.16 * S, 0.03 * S, 2, 2.5), matSteel);
    mufflerShield.position.set(-0.96 * S, L.beltlineY + 0.26 * S, L.cabRearZ - 0.14 * S);
    chassisPivot.add(mufflerShield);

    const ladderX = -0.68 * S;
    const ladderZ = L.zRear + 0.24 * S;
    for (const dx of [-0.14 * S, 0.14 * S]) {
        makeStrutBetween(`access_ladder_rail_${dx > 0 ? 'l' : 'r'}`, [ladderX + dx, L.groundClearance + 0.24 * S, ladderZ], [ladderX + dx, L.frameTopY + 1.56 * S, ladderZ + 0.10 * S], 0.018 * S, matSteel, { parent: chassisPivot });
    }
    for (let r = 0; r < 6; r++) {
        const t = r / 5;
        const ry = L.groundClearance + 0.44 * S + t * (L.frameTopY + 1.00 * S - L.groundClearance);
        const rz = ladderZ + t * 0.09 * S;
        makeStrutBetween(`access_ladder_rung_${r}`, [ladderX - 0.14 * S, ry, rz], [ladderX + 0.14 * S, ry, rz], 0.014 * S, matChrome, { parent: chassisPivot });
    }

    // 9. Axles, Rear Mudguards & Steerable/Rolling Wheels (2-Axle or 3-Axle Tandem)
    const axleConfigs = [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]];
    if (axleCount === '3_axle') axleConfigs.push(['m', L.midAxleZ, false]);

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of axleConfigs) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.065 * S, matFrame, { parent: chassisPivot });
        if (!canSteer) {
            const diff = makeMesh(`axle_diff_${axleTag}`, makeRoundedBox(0.32 * S, 0.28 * S, 0.28 * S, 0.06 * S, 2, 2.4), matFrame);
            diff.position.set(0, L.rWheel, zPos);
            chassisPivot.add(diff);
        }
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            if (canSteer) {
                const flare = makeMesh(`front_fender_flare_${side}`, flareGeo, matFrame);
                flare.position.set(sgn * (L.cabW * 0.5 + 0.015 * S), L.rWheel, zPos);
                chassisPivot.add(flare);
            } else {
                const mudguard = makeMesh(`rear_mudguard_${axleTag}${side}`, makeRoundedBox(L.tireW + 0.08 * S, 0.055 * S, L.rWheel * 2.15, 0.015 * S, 2, 2.5), matFrame);
                mudguard.position.set(sgn * L.trackHalfW, L.rWheel * 2 + 0.08 * S, zPos);
                chassisPivot.add(mudguard);
            }

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.doorBotY + 0.36 * S, L.cabCenterZ - 0.08 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('chute_discharge', chuteOffset, [0, -0.36 * S, -1.36 * S], [0, Math.PI, 0], { accepts: ['vfx_impact'] });
    addSocket('exhaust_fx', chassisPivot, [-0.96 * S, L.roofY + 0.48 * S, L.cabRearZ - 0.28 * S], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_mixer_drum', type: 'capsule', parentNode: chassisPivot,
        center: [0, L.drumPivotY + 0.08 * S, L.drumPivotZ],
        rot: [Math.PI * 0.5 + L.drumTiltX, 0, 0],
        radius: L.rDrum * 0.96, height: L.drumLen * 0.86, axis: 'y', layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}