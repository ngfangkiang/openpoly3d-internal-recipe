// Asset: urban_fire_truck | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Cab-Over-Engine Aerial Fire Truck
export const meta = {
    id: 'urban_fire_truck',
    name: 'Urban Fire Truck',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'articulated_aerial_ladder', 'water_monitor'],
    sceneTags: ['vehicle', 'truck', 'fire_truck', 'emergency', 'rescue', 'urban', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'engine_red', options: ['engine_red', 'airport_lime', 'classic_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 6.2, min: 5.6, max: 6.8, step: 0.3 },
        hasAerialLadder: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Engine 01 Ladder', values: { colorway: 'engine_red', accentColor: '', chassisLength: 6.2, hasAerialLadder: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact City Pumper', values: { colorway: 'classic_white', accentColor: '', chassisLength: 5.6, hasAerialLadder: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Ladder Deployed', values: { colorway: 'engine_red', accentColor: '', chassisLength: 6.8, hasAerialLadder: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Response Alarm', values: { colorway: 'engine_red', accentColor: '#FF2A3C', chassisLength: 6.5, hasAerialLadder: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Airport Rescue Pumper', values: { colorway: 'airport_lime', accentColor: '#FF9E2C', chassisLength: 5.9, hasAerialLadder: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['urban_ambulance_van', 'fire_hydrant_prop', 'emergency_command_barrier', 'firefighter_rescue_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['engine_red', 'airport_lime', 'classic_white'], 'engine_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 5.6, 6.8, 6.2);
    const hasAerialLadder = options.hasAerialLadder !== undefined ? Boolean(options.hasAerialLadder) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasAerialLadder, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        engine_red: { body: '#C92A35', stripe: '#F4F6F8', trim: '#232830', shutter: '#B8C4D0', beaconA: '#FF2A3C', beaconB: '#00B8FF', chevron: '#FFD12A' },
        airport_lime: { body: '#B8D92B', stripe: '#1E242B', trim: '#252A32', shutter: '#C2CCD6', beaconA: '#FF9E2C', beaconB: '#FF2A3C', chevron: '#FF3B30' },
        classic_white: { body: '#EEF3F7', stripe: '#C92A35', trim: '#262C36', shutter: '#B5C1CD', beaconA: '#FF2A3C', beaconB: '#FF9E2C', chevron: '#C92A35' }
    };
    const pal = PALETTES[colorway] || PALETTES.engine_red;
    const beaconAHex = resolveHex(accentColor, pal.beaconA);

    const halfLen = chassisLength * 0.5 * S;
    const rWheel = 0.46 * S;
    const doorBotY = rWheel * 2 + 0.065 * S;
    const cabFrontZ = halfLen - 0.14 * S;
    const doorFrontZ = cabFrontZ - 0.16 * S;
    const doorRearZ = doorFrontZ - 1.02 * S;
    const cabRearZ = doorRearZ - 0.36 * S;
    const rearBodyStartZ = -halfLen + 0.08 * S;
    const rearBodyEndZ = cabRearZ - 0.08 * S;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfLen,
        width: 2.24 * S,
        halfW: 1.12 * S,
        groundClearance: 0.32 * S,
        rWheel,
        tireW: 0.34 * S,
        doorBotY,
        beltlineY: 1.54 * S,
        roofY: 2.34 * S,
        bodyTopY: 2.18 * S,
        frontAxleZ: halfLen - 1.08 * S,
        rearAxleZ: -halfLen + 1.24 * S,
        trackHalfW: 0.93 * S,
        cabFrontZ,
        doorFrontZ,
        doorRearZ,
        cabRearZ,
        rearBodyStartZ,
        rearBodyEndZ,
        rearBodyLen: rearBodyEndZ - rearBodyStartZ,
        rearBodyMidZ: (rearBodyStartZ + rearBodyEndZ) * 0.5,
        hasAerialLadder
    });

    const matBody = makeMat('mat_truck_body', 'primary_surface', {
        color: pal.body, roughness: 0.24, metalness: 0.12, hdrClearcoat: 0.82
    });
    const matStripe = makeMat('mat_truck_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.36, metalness: 0.08
    });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'rubber'
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matShutter = makeMat('mat_truck_shutter', 'metal_hardware', {
        color: pal.shutter, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: '#CFD8E2', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.85, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', {
        color: '#D9383A', roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_truck_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHose = makeMat('mat_truck_hose', 'cloth_accent', {
        color: '#E6DEC8', roughness: 0.84, metalness: 0.02, microKind: 'cloth'
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeaconA = makeMat('mat_truck_beacon_a', 'emissive_core', {
        color: beaconAHex, roughness: 0.12, metalness: 0.05,
        emissive: beaconAHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: beaconAHex, dayEmissiveIntensity: 0.45,
        nightEmissive: beaconAHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matBeaconB = makeMat('mat_truck_beacon_b', 'emissive_core', {
        color: pal.beaconB, roughness: 0.12, metalness: 0.05,
        emissive: pal.beaconB, emissiveIntensity: nightMode ? 1.75 : 0.40,
        dayEmissive: pal.beaconB, dayEmissiveIntensity: 0.40,
        nightEmissive: pal.beaconB, nightEmissiveIntensity: 1.75, nightUseAccent: false
    });
    const matTaillight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAmber = makeMat('mat_truck_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.30 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.30, nightUseAccent: false
    });

    const decalShieldMat = makeCanvasDecal('decal_fire_shield', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#B8232E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = '#F6D365';
        for (let i = 0; i < 4; i++) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(i * Math.PI * 0.5);
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.12);
            ctx.lineTo(-r * 0.28, -r * 0.72);
            ctx.lineTo(0, -r * 0.58);
            ctx.lineTo(r * 0.28, -r * 0.72);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.26, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1E242B';
        ctx.font = `bold ${Math.round(w * 0.19)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('01', cx, cy + 2, r * 0.44);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.15 });

    const decalChevronMat = makeCanvasDecal('decal_rear_chevron', (ctx, w, h) => {
        ctx.fillStyle = pal.body;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.chevron;
        const stripeW = w * 0.11;
        for (let i = -4; i < 10; i++) {
            const x = i * stripeW * 2;
            ctx.beginPath();
            ctx.moveTo(w * 0.5, h * 0.22 + x * 0.65);
            ctx.lineTo(0, h * 0.72 + x * 0.65);
            ctx.lineTo(0, h * 0.72 + (x + stripeW) * 0.65);
            ctx.lineTo(w * 0.5, h * 0.22 + (x + stripeW) * 0.65);
            ctx.lineTo(w, h * 0.72 + (x + stripeW) * 0.65);
            ctx.lineTo(w, h * 0.72 + x * 0.65);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1D2229';
        ctx.fillRect(w * 0.12, h * 0.08, w * 0.76, h * 0.26);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.12, h * 0.08, w * 0.76, h * 0.26);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ENGINE 01 · KEEP BACK', w * 0.5, h * 0.21, w * 0.70);
    }, { width: 512, height: 256, roughness: 0.40, metalness: 0.06 });

    const decalRoofIdMat = makeCanvasDecal('decal_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = colorway === 'classic_white' ? '#C92A35' : '#FFFFFF';
        ctx.font = `900 ${Math.round(h * 0.68)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('E-01', w * 0.5, h * 0.52, w * 0.88);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.04 });

    const decalGaugeMat = makeCanvasDecal('decal_pump_gauge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#F7F9FB';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B323C';
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.strokeStyle = '#C92A35';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, -Math.PI * 0.2, Math.PI * 0.35);
        ctx.stroke();
        ctx.strokeStyle = '#1D2229';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.54, cy - r * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#1D2229';
        ctx.font = `bold ${Math.round(w * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + r * 0.52, r * 0.8);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.engine_red;
        const bx = rHex(applied.accentColor, p.beaconA);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_stripe) matByName.mat_truck_stripe.color.set(p.stripe);
        if (matByName.mat_truck_shutter) matByName.mat_truck_shutter.color.set(p.shutter);
        if (matByName.mat_truck_beacon_a) {
            matByName.mat_truck_beacon_a.color.set(bx);
            setDayEmissive(matByName.mat_truck_beacon_a, bx, 0.45);
            setNightEmissive(matByName.mat_truck_beacon_a, bx, 1.85);
        }
        if (matByName.mat_truck_beacon_b) {
            matByName.mat_truck_beacon_b.color.set(p.beaconB);
            setDayEmissive(matByName.mat_truck_beacon_b, p.beaconB, 0.40);
            setNightEmissive(matByName.mat_truck_beacon_b, p.beaconB, 1.75);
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
        hoodSlopeDrop: 0.0,
        trunkSlopeDrop: 0.0,
        hoodLength: 0.24 * S,
        trunkLength: 0.24 * S,
        bevel: 0.045 * S,
        cornerRadius: 0.085 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.halfW * 0.96,
        roofHalfW: L.halfW * 0.90,
        frontBotZ: L.cabFrontZ,
        frontTopZ: L.cabFrontZ - 0.14 * S,
        rearBotZ: L.cabRearZ,
        rearTopZ: L.cabRearZ + 0.05 * S,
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
            doorBotY: L.doorBotY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.halfW,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matChrome, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width * 0.92,
        groundClearance: L.doorBotY - 0.12 * S,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: L.doorRearZ + 0.34 * S,
        hudColor: beaconAHex
    }, { trim: matTrim, body: matBody, hardware: matChrome });

    // Front Bumper, Radiator Grille, Headlights, Visor & Cab Roof Details
    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.04, 0.28 * S, 0.36 * S, 0.032 * S, 2, 2.5)), matChrome);
    frontBumper.position.set(0, L.groundClearance + 0.15 * S, L.halfLen + 0.10 * S);
    const bumperDeck = makeMesh('front_bumper_deck', makeRoundedBox(L.width * 0.98, 0.04 * S, 0.28 * S, 0.01 * S, 1, 2.5), matTrim);
    bumperDeck.position.set(0, L.groundClearance + 0.295 * S, L.halfLen + 0.08 * S);
    const sirenPod = makeMesh('bumper_siren_speaker', makeRecessedPanel(0.32 * S, 0.16 * S, 0.12 * S, 0.025 * S, 0.05 * S, 0.01 * S), matTrim);
    sirenPod.position.set(0, L.groundClearance + 0.16 * S, L.halfLen + 0.26 * S);
    chassisPivot.add(frontBumper, bumperDeck, sirenPod);

    const grilleFrame = makeMesh('front_radiator_grille', makeRecessedPanel(L.width * 0.62, 0.56 * S, 0.10 * S, 0.036 * S, 0.055 * S, 0.012 * S), matChrome);
    grilleFrame.position.set(0, L.groundClearance + 0.66 * S, L.halfLen - 0.01 * S);
    chassisPivot.add(grilleFrame);
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.width * 0.54, 0.034 * S, 0.04 * S, 0.008 * S, 1, 2.4), matChrome);
        slat.position.set(0, L.groundClearance + (0.48 + i * 0.12) * S, L.halfLen + 0.012 * S);
        chassisPivot.add(slat);
    }

    const frontBadgePlate = makeMesh('front_badge_plate', makeRoundedBox(0.26 * S, 0.26 * S, 0.03 * S, 0.01 * S, 1, 2.4), matBody);
    frontBadgePlate.position.set(0, L.beltlineY - 0.16 * S, L.halfLen + 0.006 * S);
    chassisPivot.add(frontBadgePlate);
    mountSurfaceDecal('decal_front_shield', frontBadgePlate, decalShieldMat, [0.22 * S, 0.22 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });

    const sunVisor = makeMesh('cab_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.90, 0.06 * S, 0.24 * S, 0.018 * S, 2, 2.4)), matBody);
    sunVisor.position.set(0, L.roofY - 0.02 * S, L.cabFrontZ - 0.04 * S);
    sunVisor.rotation.x = 0.22;
    chassisPivot.add(sunVisor);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.62 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.24 * S, 0.08 * S, 0.024 * S, 0.038 * S, 0.008 * S), matChrome);
        hlBezel.position.set(sgn * 0.84 * S, hlY, L.halfLen - 0.008 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.16 * S, 0.03 * S, 0.012 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.84 * S, hlY, L.halfLen + 0.020 * S);
        const fogLens = makeMesh(`foglight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.09 * S, 0.03 * S, 0.01 * S, 1, 2.6), matAmber, false);
        fogLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.16 * S, L.halfLen + 0.275 * S);
        const towHook = makeMesh(`front_tow_hook_${tag}`, makeTaperedTube([[0, 0, 0], [0, -0.02 * S, 0.10 * S], [0, 0.04 * S, 0.14 * S]], 0.022 * S, 8, 6), matBrass);
        towHook.position.set(sgn * 0.44 * S, L.groundClearance + 0.14 * S, L.halfLen + 0.22 * S);
        const grabBar = makeStrutBetween(`cab_grab_bar_${tag}`, [sgn * (L.halfW + 0.025 * S), L.doorBotY + 0.06 * S, L.doorRearZ - 0.06 * S], [sgn * (L.halfW + 0.025 * S), L.beltlineY + 0.18 * S, L.doorRearZ - 0.06 * S], 0.016 * S, matChrome, { parent: chassisPivot });
        const stepBar = makeMesh(`cab_step_bar_${tag}`, makeRoundedBox(0.16 * S, 0.045 * S, 0.56 * S, 0.01 * S, 1, 2.4), matChrome);
        stepBar.position.set(sgn * (L.halfW - 0.02 * S), L.groundClearance + 0.12 * S, L.doorRearZ - 0.24 * S);
        chassisPivot.add(hlBezel, hlLens, fogLens, towHook, grabBar, stepBar);
    }

    for (let i = -2; i <= 2; i++) {
        const marker = makeMesh(`cab_roof_marker_${i + 2}`, makeRoundedBox(0.08 * S, 0.042 * S, 0.065 * S, 0.012 * S, 1, 2.5), matAmber, false);
        marker.position.set(i * 0.34 * S, L.roofY + 0.025 * S, L.cabFrontZ - 0.18 * S);
        chassisPivot.add(marker);
    }

    // Full-Width Emergency Lightbar + Asymmetric Air Horns (-X) & Whip Antenna (+X)
    const lbY = L.roofY + 0.085 * S;
    const lbZ = L.cabFrontZ - 0.48 * S;
    const lbCenter = makeMesh('lightbar_center', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.13 * S, 0.28 * S, 0.024 * S, 2, 2.5)), matChrome);
    lbCenter.position.set(0, lbY, lbZ);
    const lbDomeL = makeMesh('lightbar_dome_l', makeRoundedBox(0.62 * S, 0.12 * S, 0.26 * S, 0.032 * S, 2, 2.5), matBeaconA, false);
    lbDomeL.position.set(0.52 * S, lbY, lbZ);
    const lbDomeR = makeMesh('lightbar_dome_r', makeRoundedBox(0.62 * S, 0.12 * S, 0.26 * S, 0.032 * S, 2, 2.5), matBeaconB, false);
    lbDomeR.position.set(-0.52 * S, lbY, lbZ);
    chassisPivot.add(lbCenter, lbDomeL, lbDomeR);

    const hornGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.024 * S, 0.26 * S], [0.065 * S, 0.42 * S], [0.056 * S, 0.44 * S], [0, 0.40 * S]], 12);
    hornGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 2; i++) {
        const horn = makeMesh(`roof_air_horn_${i}`, hornGeo, matChrome);
        horn.position.set((-0.44 - i * 0.15) * S, L.roofY + 0.055 * S, L.cabFrontZ - 0.92 * S);
        chassisPivot.add(horn);
    }
    hornGeo.dispose();

    const antBase = makeMesh('roof_antenna_base', makeRoundedBox(0.08 * S, 0.05 * S, 0.08 * S, 0.012 * S, 1, 2.4), matTrim);
    antBase.position.set(0.66 * S, L.roofY + 0.02 * S, L.cabRearZ + 0.22 * S);
    const antWhip = makeStrutBetween('roof_antenna_whip', [0.66 * S, L.roofY + 0.03 * S, L.cabRearZ + 0.22 * S], [0.68 * S, L.roofY + 0.72 * S, L.cabRearZ + 0.14 * S], [0.010 * S, 0.005 * S], matChrome, { parent: chassisPivot });
    chassisPivot.add(antBase, antWhip);

    mountSurfaceDecal('decal_cab_roof_id', gh.roofMesh, decalRoofIdMat, [0.96 * S, 0.48 * S], {
        face: '+y', surfaceOffset: 0.005, offsetUV: [0, 0.34 * S]
    });

    // Rear Pumper Superstructure Body + Reflective Safety Stripes + Roll-Up Equipment Bays
    const rearBodyH = L.bodyTopY - L.beltlineY + 0.06 * S;
    const rearBodyMesh = markNamedPart(makeMesh('rear_equipment_body', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, rearBodyH, L.rearBodyLen, 0.05 * S, 2, 2.5)), matBody));
    rearBodyMesh.position.set(0, L.beltlineY + rearBodyH * 0.5 - 0.04 * S, L.rearBodyMidZ);
    chassisPivot.add(rearBodyMesh);

    const rearRoofRailGeo = makeRoundedBox(0.06 * S, 0.12 * S, L.rearBodyLen * 0.92, 0.016 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stripe = makeMesh(`side_safety_stripe_${tag}`, makeRoundedBox(0.020 * S, 0.16 * S, L.rearBodyLen * 0.96, 0.005 * S, 1, 2.4), matStripe);
        stripe.position.set(sgn * (L.halfW + 0.006 * S), L.beltlineY - 0.04 * S, L.rearBodyMidZ);
        const roofRail = makeMesh(`rear_roof_coaming_${tag}`, rearRoofRailGeo, matChrome);
        roofRail.position.set(sgn * (L.halfW - 0.08 * S), L.bodyTopY + 0.05 * S, L.rearBodyMidZ);
        const sideBadgeHost = makeMesh(`crew_cab_badge_host_${tag}`, makeRoundedBox(0.022 * S, 0.32 * S, 0.32 * S, 0.008 * S, 1, 2.4), matBody);
        sideBadgeHost.position.set(sgn * (L.halfW + 0.005 * S), L.beltlineY - 0.24 * S, L.cabRearZ + 0.19 * S);
        chassisPivot.add(stripe, roofRail, sideBadgeHost);
        mountSurfaceDecal(`decal_crew_shield_${tag}`, sideBadgeHost, decalShieldMat, [0.26 * S, 0.26 * S], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045
        });

        // 3 Recessed Equipment Bays per side (front bay on +X is the Pump Operator Panel)
        const bayCount = 3;
        const baySpan = (L.rearBodyLen - 0.36 * S) / bayCount;
        for (let b = 0; b < bayCount; b++) {
            const bz = L.rearBodyEndZ - 0.18 * S - (b + 0.5) * baySpan;
            const isPumpPanel = sgn > 0 && b === 0;
            const bayW = baySpan * 0.84;
            const bayH = isPumpPanel ? 0.82 * S : 0.90 * S;
            const bayY = L.beltlineY + 0.06 * S;
            const bay = makeMesh(`equip_bay_${tag}_${b}`, makeRecessedPanel(0.08 * S, bayH, bayW, 0.032 * S, 0.048 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), isPumpPanel ? matChrome : matShutter);
            bay.position.set(sgn * (L.halfW - 0.015 * S), bayY, bz);
            chassisPivot.add(bay);

            if (isPumpPanel) {
                const rGauge = 0.078 * S;
                const gaugeGeo = makeLatheProfile([[0, 0], [rGauge, 0], [rGauge, 0.032 * S], [rGauge * 0.88, 0.036 * S], [0, 0.036 * S]], 14);
                gaugeGeo.rotateZ(-Math.PI * 0.5);
                for (let g = 0; g < 2; g++) {
                    const gMesh = makeMesh(`pump_gauge_${g}`, gaugeGeo, matChrome);
                    gMesh.position.set(L.halfW + 0.010 * S, bayY + 0.18 * S, bz + (g === 0 ? 0.16 : -0.16) * S);
                    chassisPivot.add(gMesh);
                    mountSurfaceDecal(`decal_pump_gauge_${g}`, gMesh, decalGaugeMat, [rGauge * 1.65, rGauge * 1.65], {
                        face: '+x', shape: 'circle', surfaceOffset: 0.0045
                    });
                }
                gaugeGeo.dispose();
                const valveGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.072 * S, 0.07 * S], [0.056 * S, 0.09 * S], [0, 0.09 * S]], 12);
                valveGeo.rotateZ(-Math.PI * 0.5);
                for (let v = 0; v < 2; v++) {
                    const valve = makeMesh(`pump_discharge_valve_${v}`, valveGeo, matBrass);
                    valve.position.set(L.halfW + 0.005 * S, bayY - 0.16 * S, bz + (v === 0 ? 0.18 : -0.18) * S);
                    chassisPivot.add(valve);
                }
                valveGeo.dispose();
            } else {
                const handle = makeMesh(`shutter_handle_${tag}_${b}`, makeRoundedBox(0.036 * S, 0.032 * S, bayW * 0.42, 0.008 * S, 1, 2.4), matChrome);
                handle.position.set(sgn * (L.halfW + 0.020 * S), bayY - bayH * 0.34, bz);
                chassisPivot.add(handle);
            }
        }
    }
    rearRoofRailGeo.dispose();

    // Rear Tailboard, Chevron Livery, Rear Compartment, Taillights & Exhausts (back_34 polish)
    const tailboard = makeMesh('rear_tailboard_step', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.16 * S, 0.36 * S, 0.022 * S, 2, 2.5)), matChrome);
    tailboard.position.set(0, L.groundClearance + 0.09 * S, -L.halfLen - 0.10 * S);
    const rearShutter = makeMesh('rear_center_shutter', makeRecessedPanel(1.06 * S, 0.94 * S, 0.09 * S, 0.036 * S, 0.052 * S, 0.008 * S, { upAxis: '-z' }), matShutter);
    rearShutter.position.set(0, L.beltlineY - 0.02 * S, -L.halfLen + 0.04 * S);
    const rearChevronPlate = makeMesh('rear_chevron_plate', makeRoundedBox(L.width * 0.92, 0.48 * S, 0.035 * S, 0.01 * S, 1, 2.4), matBody);
    rearChevronPlate.position.set(0, L.groundClearance + 0.44 * S, -L.halfLen + 0.008 * S);
    chassisPivot.add(tailboard, rearShutter, rearChevronPlate);
    mountSurfaceDecal('decal_rear_chevron', rearChevronPlate, decalChevronMat, [L.width * 0.88, 0.44 * S], { face: '-z', surfaceOffset: 0.0045 });

    const exhaustGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.058 * S, 0.03 * S], [0.058 * S, 0.22 * S], [0.046 * S, 0.22 * S], [0, 0.18 * S]], 12);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.22 * S, 0.46 * S, 0.07 * S, 0.022 * S, 0.032 * S, 0.008 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * 0.86 * S, L.beltlineY - 0.10 * S, -L.halfLen + 0.035 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.14 * S, 0.24 * S, 0.028 * S, 0.010 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.86 * S, L.beltlineY - 0.03 * S, -L.halfLen - 0.008 * S);
        const turnLens = makeMesh(`rear_turn_lens_${tag}`, makeRoundedBox(0.14 * S, 0.11 * S, 0.028 * S, 0.010 * S, 1, 2.6), matAmber, false);
        turnLens.position.set(sgn * 0.86 * S, L.beltlineY - 0.23 * S, -L.halfLen - 0.008 * S);
        const rearBeacon = makeMesh(`rear_corner_beacon_${tag}`, makeRoundedBox(0.16 * S, 0.14 * S, 0.16 * S, 0.03 * S, 2, 2.4), sgn > 0 ? matBeaconA : matBeaconB, false);
        rearBeacon.position.set(sgn * (L.halfW - 0.14 * S), L.bodyTopY + 0.08 * S, -L.halfLen + 0.18 * S);
        const rearRail = makeStrutBetween(`rear_grab_rail_${tag}`, [sgn * 0.68 * S, L.groundClearance + 0.68 * S, -L.halfLen - 0.04 * S], [sgn * 0.68 * S, L.bodyTopY - 0.10 * S, -L.halfLen - 0.04 * S], 0.018 * S, matChrome, { parent: chassisPivot });
        const pipe = makeMesh(`exhaust_tip_${tag}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.62 * S, L.groundClearance + 0.05 * S, -L.halfLen - 0.16 * S);
        chassisPivot.add(tlBezel, tlLens, turnLens, rearBeacon, rearRail, pipe);
    }
    exhaustGeo.dispose();

    // Wheels, Steerable Front Axle, Fender Flares & Mudflaps
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.045 * S, 6, 16, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.058 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matChrome);
            flare.position.set(sgn * (L.halfW + 0.012 * S), L.rWheel, zPos);
            const mudflap = makeMesh(`mudflap_${axleTag}${side}`, makeRoundedBox(L.tireW * 0.96, 0.34 * S, 0.025 * S, 0.006 * S, 1, 2.4), matTrim);
            mudflap.position.set(sgn * L.trackHalfW, L.rWheel * 0.55, zPos - L.rWheel - 0.08 * S);
            chassisPivot.add(flare, mudflap);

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

    // Structural Branch: Articulated Aerial Ladder vs. Compact Urban Pumper Hose Bed & Deck Gun
    let muzzleHost = chassisPivot;
    let muzzleLocalPos = [0, L.bodyTopY + 0.42 * S, L.rearBodyMidZ + 0.65 * S];
    let ladderColliderHost = null;

    if (L.hasAerialLadder) {
        const turntableZ = L.rearAxleZ + 0.10 * S;
        const pedGeo = makeLatheProfile([
            [0, 0], [0.58 * S, 0], [0.56 * S, 0.14 * S], [0.48 * S, 0.20 * S], [0.52 * S, 0.28 * S], [0, 0.28 * S]
        ], 16);
        const pedestal = makeMesh('ladder_slew_pedestal', pedGeo, matTrim);
        pedestal.position.set(0, L.bodyTopY - 0.02 * S, turntableZ);
        chassisPivot.add(pedestal);
        pedGeo.dispose();

        const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.bodyTopY + 0.25 * S, turntableZ], {
            role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
        }));
        const turretDeck = makeMesh('turret_deck', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.12 * S, 1.12 * S, 0.025 * S, 2, 2.5)), matShutter);
        turretDeck.position.set(0, 0.04 * S, 0);
        const opConsole = makeMesh('turret_operator_console', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.36 * S, 0.30 * S, 0.02 * S, 2, 2.4)), matTrim);
        opConsole.position.set(0.42 * S, 0.24 * S, -0.22 * S);
        turretPivot.add(turretDeck, opConsole);

        for (const sgn of [-1, 1]) {
            const cheek = makeMesh(`turret_trunnion_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.38 * S, 0.44 * S, 0.02 * S, 2, 2.4)), matBody);
            cheek.position.set(sgn * 0.36 * S, 0.22 * S, -0.18 * S);
            turretPivot.add(cheek);
        }

        const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretPivot, [0, 0.34 * S, -0.22 * S], {
            role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-68, 0] }
        }));
        const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-openAmount * 0.56, 0, 0] });
        ladderColliderHost = boomOffset;

        const baseLen = L.length * 0.58;
        const baseHalfW = 0.31 * S;
        const trussH = 0.30 * S;
        const railGeo = makeRoundedBox(0.065 * S, 0.08 * S, baseLen, 0.012 * S, 1, 2.4);
        const topRailGeo = makeRoundedBox(0.045 * S, 0.045 * S, baseLen * 0.96, 0.010 * S, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const loRail = makeMesh(`ladder_base_rail_lo_${tag}`, railGeo, matShutter);
            loRail.position.set(sgn * baseHalfW, 0, baseLen * 0.5 - 0.16 * S);
            const hiRail = makeMesh(`ladder_base_rail_hi_${tag}`, topRailGeo, matChrome);
            hiRail.position.set(sgn * baseHalfW, trussH, baseLen * 0.5 - 0.16 * S);
            boomOffset.add(loRail, hiRail);
            for (let k = 0; k < 6; k++) {
                const z0 = (k / 6) * (baseLen - 0.36 * S) + 0.04 * S;
                const z1 = ((k + 1) / 6) * (baseLen - 0.36 * S) + 0.04 * S;
                makeStrutBetween(`ladder_diag_${tag}_${k}`, [sgn * baseHalfW, 0, z0], [sgn * baseHalfW, trussH, z1], 0.015 * S, matShutter, { parent: boomOffset });
                makeStrutBetween(`ladder_post_${tag}_${k}`, [sgn * baseHalfW, 0, z0], [sgn * baseHalfW, trussH, z0], 0.015 * S, matShutter, { parent: boomOffset });
            }
        }
        railGeo.dispose();
        topRailGeo.dispose();

        const rungCount = 10;
        const rungGeo = makeRoundedBox(baseHalfW * 2.0, 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.4);
        for (let r = 0; r < rungCount; r++) {
            const rung = makeMesh(`ladder_base_rung_${r}`, rungGeo, matChrome);
            rung.position.set(0, 0, 0.10 * S + r * ((baseLen - 0.42 * S) / (rungCount - 1)));
            boomOffset.add(rung);
        }
        rungGeo.dispose();

        for (const sgn of [-1, 1]) {
            buildTelescopingPiston(
                `boom_piston_${sgn > 0 ? 'l' : 'r'}`,
                turretPivot, [sgn * 0.25 * S, 0.12 * S, 0.30 * S],
                boomOffset, [sgn * 0.25 * S, -0.02 * S, 1.18 * S],
                [0.044 * S, 0.028 * S],
                { cylinder: matBody, rod: matChrome },
                { maxStrokeRatio: 2.3 }
            );
        }

        // Telescoping Fly Ladder Section + Tip Water Monitor Nozzle
        const boomTelePivot = markNamedPart(mountPivotAtLocal('boom_tele_pivot', boomOffset, [0, 0.06 * S, 0.28 * S], {
            role: 'boom_extend', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [0, 1.8 * S] }
        }));
        const boomTeleOffset = makeOffsetGroup(boomTelePivot, 'boom_tele_offset', { pos: [0, 0, openAmount * 1.45 * S] });

        const flyLen = baseLen * 0.78;
        const flyHalfW = 0.23 * S;
        const flyRailGeo = makeRoundedBox(0.05 * S, 0.065 * S, flyLen, 0.01 * S, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const fRail = makeMesh(`ladder_fly_rail_${sgn > 0 ? 'l' : 'r'}`, flyRailGeo, matChrome);
            fRail.position.set(sgn * flyHalfW, 0, flyLen * 0.5);
            boomTeleOffset.add(fRail);
        }
        flyRailGeo.dispose();

        const flyRungGeo = makeRoundedBox(flyHalfW * 2.0, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.4);
        for (let r = 0; r < 8; r++) {
            const fr = makeMesh(`ladder_fly_rung_${r}`, flyRungGeo, matShutter);
            fr.position.set(0, 0, 0.16 * S + r * ((flyLen - 0.34 * S) / 7));
            boomTeleOffset.add(fr);
        }
        flyRungGeo.dispose();

        const nozzleGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0], [0.062 * S, 0.08 * S], [0.046 * S, 0.26 * S], [0.058 * S, 0.32 * S], [0.038 * S, 0.36 * S], [0, 0.36 * S]
        ], 12);
        nozzleGeo.rotateX(Math.PI * 0.5);
        const tipMonitor = makeMesh('ladder_tip_water_monitor', nozzleGeo, matBrass);
        tipMonitor.position.set(0, 0.14 * S, flyLen - 0.10 * S);
        const tipBracket = makeMesh('ladder_tip_bracket', makeRoundedBox(flyHalfW * 2.1, 0.12 * S, 0.18 * S, 0.016 * S, 1, 2.4), matBody);
        tipBracket.position.set(0, 0.06 * S, flyLen - 0.06 * S);
        boomTeleOffset.add(tipBracket, tipMonitor);
        nozzleGeo.dispose();

        muzzleHost = boomTeleOffset;
        muzzleLocalPos = [0, 0.14 * S, flyLen + 0.28 * S];
        addSocket('claw_tip', boomTeleOffset, [0, 0.06 * S, flyLen + 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_muzzle'] });
    } else {
        // Compact Urban Pumper Configuration: Folded Hose Bed, Roof Deck Gun & Side Ground Ladder
        const hoseBed = makeMesh('pumper_hose_bed_recess', makeRecessedPanel(L.width * 0.72, 0.20 * S, L.rearBodyLen * 0.72, 0.06 * S, 0.12 * S, 0.012 * S, { upAxis: '+y' }), matTrim);
        hoseBed.position.set(0, L.bodyTopY + 0.06 * S, L.rearBodyMidZ - 0.12 * S);
        chassisPivot.add(hoseBed);

        const hoseStackGeo = makeRoundedBox(0.32 * S, 0.16 * S, L.rearBodyLen * 0.62, 0.04 * S, 2, 2.4);
        for (let h = -1; h <= 1; h++) {
            const stack = makeMesh(`folded_hose_stack_${h + 1}`, hoseStackGeo, matHose);
            stack.position.set(h * 0.38 * S, L.bodyTopY + 0.10 * S, L.rearBodyMidZ - 0.12 * S);
            chassisPivot.add(stack);
        }
        hoseStackGeo.dispose();

        const gunBaseGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.14 * S, 0.24 * S], [0.10 * S, 0.30 * S], [0, 0.30 * S]], 12);
        const gunBase = makeMesh('deck_gun_base', gunBaseGeo, matChrome);
        gunBase.position.set(0, L.bodyTopY - 0.01 * S, L.rearBodyEndZ - 0.38 * S);
        const gunNozzleGeo = makeLatheProfile([[0, 0], [0.06 * S, 0], [0.07 * S, 0.10 * S], [0.045 * S, 0.38 * S], [0.056 * S, 0.44 * S], [0, 0.44 * S]], 12);
        gunNozzleGeo.rotateX(Math.PI * 0.5);
        const gunNozzle = makeMesh('deck_gun_nozzle', gunNozzleGeo, matBrass);
        gunNozzle.position.set(0, L.bodyTopY + 0.32 * S, L.rearBodyEndZ - 0.38 * S);
        chassisPivot.add(gunBase, gunNozzle);
        gunBaseGeo.dispose();
        gunNozzleGeo.dispose();

        // Side-stowed aluminum ground ladder on right (-X) flank
        const sideLadLen = L.rearBodyLen * 0.86;
        const sideLadX = -(L.halfW + 0.065 * S);
        for (const dy of [-0.14 * S, 0.14 * S]) {
            const sRail = makeMesh(`side_ladder_rail_${dy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.045 * S, 0.045 * S, sideLadLen, 0.008 * S, 1, 2.4), matChrome);
            sRail.position.set(sideLadX, L.beltlineY + 0.36 * S + dy, L.rearBodyMidZ);
            chassisPivot.add(sRail);
        }
        for (let r = 0; r < 7; r++) {
            const rz = L.rearBodyMidZ - sideLadLen * 0.42 + r * ((sideLadLen * 0.84) / 6);
            makeStrutBetween(`side_ladder_rung_${r}`, [sideLadX, L.beltlineY + 0.22 * S, rz], [sideLadX, L.beltlineY + 0.50 * S, rz], 0.014 * S, matShutter, { parent: chassisPivot });
        }
        muzzleHost = chassisPivot;
        muzzleLocalPos = [0, L.bodyTopY + 0.32 * S, L.rearBodyEndZ + 0.08 * S];
    }

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.46 * S, L.doorBotY + 0.24 * S, L.doorRearZ + 0.34 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('turret_muzzle', muzzleHost, muzzleLocalPos, [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });

    addAutoCollider([lowerChassisMesh, rearBodyMesh, gh.roofMesh], {
        name: 'col_fire_truck_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle'
    });
    if (ladderColliderHost) {
        addAutoCollider(ladderColliderHost, {
            name: 'col_aerial_ladder', type: 'box', parentNode: ladderColliderHost, layer: 'vehicle'
        });
    }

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