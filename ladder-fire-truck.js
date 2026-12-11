// Asset: ladder_fire_truck | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Articulated Aerial Ladder & Cab Doors

export const meta = {
    id: 'ladder_fire_truck',
    name: 'Ladder Fire Truck',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'articulated_ladder'],
    sceneTags: ['vehicle', 'fire_truck', 'emergency', 'rescue', 'ladder', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_crimson', options: ['metro_crimson', 'lime_airport', 'vintage_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 6.2, min: 5.4, max: 7.0, step: 0.4 },
        axleCount: { type: 'select', group: 'structure', default: '3', options: ['2', '3'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Metro Ladder Engine', values: { colorway: 'metro_crimson', accentColor: '', chassisLength: 6.2, axleCount: '3', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Airport Rapid Tender', values: { colorway: 'lime_airport', accentColor: '', chassisLength: 5.4, axleCount: '2', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Full Rescue Deployment', values: { colorway: 'metro_crimson', accentColor: '', chassisLength: 7.0, axleCount: '3', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Alarm Response', values: { colorway: 'metro_crimson', accentColor: '#00E5FF', chassisLength: 6.6, axleCount: '3', openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vintage Brass Ladder', values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', chassisLength: 5.8, axleCount: '2', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['emergency_ambulance_van', 'fire_hydrant_valve', 'rescue_firefighter_hero', 'city_fire_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_crimson', 'lime_airport', 'vintage_brass'], 'metro_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 5.4, 7.0, 6.2);
    const axleCount = pick(String(options.axleCount ?? '3'), ['2', '3'], '3');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, axleCount, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_crimson: { body: '#C92A35', stripe: '#F4F7FA', trim: '#2A303B', alum: '#C6D0DA', brass: '#D4A24C', rim: '#C8D2DC', caliper: '#E63946', beaconA: '#FF2A3C', beaconB: '#00A8FF' },
        lime_airport: { body: '#B6D92B', stripe: '#222730', trim: '#252B33', alum: '#C8D2DC', brass: '#D4A24C', rim: '#9BA5B2', caliper: '#FF9E2C', beaconA: '#FF9E2C', beaconB: '#00E5FF' },
        vintage_brass: { body: '#9B1E28', stripe: '#E8C56E', trim: '#232022', alum: '#D0C8B8', brass: '#E0AC48', rim: '#D4A24C', caliper: '#C92A35', beaconA: '#FF3B30', beaconB: '#FFAA22' }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_crimson;
    const beaconBHex = resolveHex(accentColor, pal.beaconB);
    const isTandem = axleCount === '3';
    const halfLen = chassisLength * 0.5 * S;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL: halfLen,
        width: 2.26 * S,
        groundClearance: 0.28 * S,
        rWheel: 0.48 * S,
        tireW: 0.34 * S,
        trackHalfW: 0.94 * S,
        doorBotY: 1.03 * S,
        beltlineY: 1.62 * S,
        roofY: 2.48 * S,
        deckY: 2.02 * S,
        frontAxleZ: halfLen - 1.12 * S,
        rearAxle1Z: isTandem ? -halfLen + 1.88 * S : -halfLen + 1.24 * S,
        rearAxle2Z: -halfLen + 0.78 * S,
        cabFrontZ: halfLen,
        doorFrontZ: halfLen - 0.30 * S,
        doorRearZ: halfLen - 1.48 * S,
        cabRearZ: halfLen - 2.02 * S,
        turretZ: -halfLen + (isTandem ? 1.33 * S : 1.24 * S),
        trunnionH: 0.62 * S,
        ladderBaseW: 0.76 * S,
        ladderFlyW: 0.58 * S,
        teleStroke: 2.10 * S,
        isTandem: isTandem ? 1 : 0
    });

    const equipFrontZ = L.cabRearZ - 0.06 * S;
    const equipRearZ = -L.halfL + 0.06 * S;
    const equipLen = equipFrontZ - equipRearZ;
    const equipMidZ = (equipFrontZ + equipRearZ) * 0.5;
    const equipW = L.width - 0.04 * S;
    const ladderBaseLen = (L.cabFrontZ - 0.24 * S) - (L.turretZ - 0.16 * S);

    const matBody = makeMat('mat_truck_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint, metalness: 0.14, hdrClearcoat: 0.85
    });
    const matStripe = makeMat('mat_truck_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.36, metalness: 0.06
    });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.08, microKind: 'panel_lines'
    });
    const matAlum = makeMat('mat_truck_alum', 'metal_hardware', {
        color: pal.alum, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_truck_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: '#FFF4D6', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF4D6', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF4D6', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF4D6', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matBeaconA = makeMat('mat_truck_beacon_a', 'emissive_core', {
        color: pal.beaconA, roughness: 0.10, metalness: 0.05,
        emissive: pal.beaconA, emissiveIntensity: nightMode ? 1.75 : 0.45,
        dayEmissive: pal.beaconA, dayEmissiveIntensity: 0.45, nightEmissive: pal.beaconA, nightEmissiveIntensity: 1.75, nightUseAccent: false
    });
    const matBeaconB = makeMat('mat_truck_beacon_b', 'emissive_core', {
        color: beaconBHex, roughness: 0.10, metalness: 0.05,
        emissive: beaconBHex, emissiveIntensity: nightMode ? 1.75 : 0.45,
        dayEmissive: beaconBHex, dayEmissiveIntensity: 0.45, nightEmissive: beaconBHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const decalSideMat = makeCanvasDecal('decal_fire_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.36, w, h * 0.28);
        ctx.fillStyle = pal.brass;
        ctx.fillRect(0, h * 0.32, w, h * 0.045);
        ctx.fillRect(0, h * 0.64, w, h * 0.045);
        ctx.save();
        ctx.translate(w * 0.20, h * 0.50);
        ctx.fillStyle = '#C92A35';
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(0, 0, h * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FD', 0, 2, h * 0.56);
        ctx.restore();
        ctx.fillStyle = '#1D222B';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('LADDER 01', w * 0.38, h * 0.51, w * 0.56);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.06, transparent: true });

    const decalChevronMat = makeCanvasDecal('decal_rear_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#C92A35';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F5C400';
        const stripeW = 48;
        for (let i = -h; i < w + h; i += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(w * 0.5, i);
            ctx.lineTo(0, i + w * 0.5);
            ctx.lineTo(0, i + w * 0.5 + stripeW);
            ctx.lineTo(w * 0.5, i + stripeW);
            ctx.lineTo(w, i + w * 0.5 + stripeW);
            ctx.lineTo(w, i + w * 0.5);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = 'rgba(20, 24, 30, 0.84)';
        ctx.fillRect(w * 0.24, h * 0.36, w * 0.52, h * 0.28);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KEEP BACK 50M', w * 0.5, h * 0.51, w * 0.46);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.04, transparent: false });

    const decalPumpMat = makeCanvasDecal('decal_pump_panel', (ctx, w, h) => {
        ctx.fillStyle = '#2B313B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9BA5B2';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        const cxList = [110, 210, 310, 410];
        for (const cx of cxList) {
            ctx.fillStyle = '#F4F7FA';
            ctx.beginPath();
            ctx.arc(cx, 88, 34, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#C92A35';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(cx, 88);
            ctx.lineTo(cx + 16, 68);
            ctx.stroke();
        }
        ctx.fillStyle = '#D4A24C';
        for (let i = 0; i < 4; i++) {
            ctx.fillRect(78 + i * 100, 152, 64, 18);
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRESSURE PUMP CTRL', w * 0.5, 216, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.22, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_crimson;
        const bx = rHex(applied.accentColor, p.beaconB);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_stripe) matByName.mat_truck_stripe.color.set(p.stripe);
        if (matByName.mat_truck_alum) matByName.mat_truck_alum.color.set(p.alum);
        if (matByName.mat_truck_brass) matByName.mat_truck_brass.color.set(p.brass);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_truck_beacon_a) {
            matByName.mat_truck_beacon_a.color.set(p.beaconA);
            setDayEmissive(matByName.mat_truck_beacon_a, p.beaconA, 0.45);
            setNightEmissive(matByName.mat_truck_beacon_a, p.beaconA, 1.75);
        }
        if (matByName.mat_truck_beacon_b) {
            matByName.mat_truck_beacon_b.color.set(bx);
            setDayEmissive(matByName.mat_truck_beacon_b, bx, 0.45);
            setNightEmissive(matByName.mat_truck_beacon_b, bx, 1.75);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const axlesList = [
        { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
        { z: L.rearAxle1Z, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
    ];
    if (isTandem) axlesList.push({ z: L.rearAxle2Z, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW });

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0, trunkSlopeDrop: 0, hoodLength: 0.10 * S, trunkLength: 0.10 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: axlesList
    });
    const lowerChassisMesh = markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.30 * S, 0.34 * S, 0.028 * S, 2, 2.5)), matChrome);
    frontBumper.position.set(0, L.groundClearance + 0.16 * S, L.halfL + 0.08 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.58, 0.56 * S, 0.09 * S, 0.036 * S, 0.048 * S, 0.010 * S), matChrome);
    frontGrille.position.set(0, L.groundClearance + 0.72 * S, L.halfL - 0.005 * S);
    const grilleBarGeo = makeRoundedBox(L.width * 0.48, 0.032 * S, 0.035 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const bar = makeMesh(`grille_slat_${i}`, grilleBarGeo, matTrim);
        bar.position.set(0, L.groundClearance + (0.55 + i * 0.115) * S, L.halfL + 0.012 * S);
        chassisPivot.add(bar);
    }
    grilleBarGeo.dispose();

    const rearStep = makeMesh('rear_tailboard_step', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.14 * S, 0.30 * S, 0.020 * S, 2, 2.5)), matAlum);
    rearStep.position.set(0, L.groundClearance + 0.10 * S, -L.halfL - 0.09 * S);
    chassisPivot.add(frontBumper, frontGrille, rearStep);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const towHook = makeMesh(`front_tow_hook_${tag}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.14 * S, 0.014 * S, 1, 2.5), matTrim);
        towHook.position.set(sgn * 0.56 * S, L.groundClearance + 0.16 * S, L.halfL + 0.24 * S);
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.20 * S, 0.08 * S, 0.024 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.84 * S, L.groundClearance + 0.56 * S, L.halfL - 0.008 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.12 * S, 0.026 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.84 * S, L.groundClearance + 0.56 * S, L.halfL + 0.018 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.36 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.92 * S, L.groundClearance + 0.68 * S, -L.halfL + 0.008 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.26 * S, 0.026 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.92 * S, L.groundClearance + 0.68 * S, -L.halfL - 0.018 * S);
        const cabStep = makeMesh(`cab_boarding_step_${tag}`, makeRoundedBox(0.18 * S, 0.06 * S, 0.42 * S, 0.012 * S, 1, 2.5), matAlum);
        cabStep.position.set(sgn * (L.width * 0.5 - 0.03 * S), L.groundClearance + 0.34 * S, L.cabRearZ + 0.24 * S);
        chassisPivot.add(towHook, hlBezel, hlLens, tlBezel, tlLens, cabStep);
    }

    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.47, roofHalfW: L.width * 0.43,
        frontBotZ: L.doorFrontZ, frontTopZ: L.doorFrontZ - 0.22 * S,
        rearBotZ: L.cabRearZ, rearTopZ: L.cabRearZ + 0.10 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matChrome, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width * 0.94, groundClearance: L.doorBotY - 0.10 * S,
        beltlineY: L.beltlineY, doorFrontZ: L.doorFrontZ,
        seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S, hudColor: beaconBHex
    }, { trim: matTrim });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const beaconBase = makeMesh(`roof_beacon_base_${tag}`, makeRoundedBox(0.46 * S, 0.06 * S, 0.22 * S, 0.014 * S, 1, 2.5), matTrim);
        beaconBase.position.set(sgn * 0.68 * S, L.roofY + 0.03 * S, L.doorFrontZ - 0.40 * S);
        const beaconLens = makeMesh(`roof_beacon_lens_${tag}`, makeRoundedBox(0.42 * S, 0.11 * S, 0.18 * S, 0.022 * S, 2, 2.4), sgn > 0 ? matBeaconA : matBeaconB, false);
        beaconLens.position.set(sgn * 0.68 * S, L.roofY + 0.105 * S, L.doorFrontZ - 0.40 * S);
        const airHornGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.032 * S, 0.24 * S], [0.068 * S, 0.34 * S], [0.056 * S, 0.34 * S], [0, 0.26 * S]], 10);
        airHornGeo.rotateX(Math.PI * 0.5);
        const airHorn = makeMesh(`roof_air_horn_${tag}`, airHornGeo, matChrome);
        airHorn.position.set(sgn * 0.56 * S, L.roofY + 0.06 * S, L.doorFrontZ - 0.72 * S);
        airHornGeo.dispose();
        chassisPivot.add(beaconBase, beaconLens, airHorn);
    }

    const cradleBase = makeMesh('ladder_rest_cradle', makeRoundedBox(L.ladderBaseW + 0.16 * S, 0.08 * S, 0.24 * S, 0.016 * S, 2, 2.5), matTrim);
    cradleBase.position.set(0, L.roofY + 0.035 * S, L.cabRearZ + 0.34 * S);
    chassisPivot.add(cradleBase);
    for (const sgn of [-1, 1]) {
        const ear = makeMesh(`ladder_cradle_ear_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.06 * S, 0.14 * S, 0.20 * S, 0.012 * S, 1, 2.5), matTrim);
        ear.position.set(sgn * (L.ladderBaseW * 0.5 + 0.05 * S), L.roofY + 0.11 * S, L.cabRearZ + 0.34 * S);
        chassisPivot.add(ear);
    }

    const equipH = L.deckY - L.beltlineY + 0.04 * S;
    const equipBody = markNamedPart(makeMesh('equipment_upper_body', bakeConvexEdgeHighlight(makeRoundedBox(equipW, equipH, equipLen, 0.032 * S, 2, 2.5)), matBody));
    equipBody.position.set(0, L.beltlineY + equipH * 0.5 - 0.02 * S, equipMidZ);
    chassisPivot.add(equipBody);

    const deckPlate = makeMesh('equipment_deck_plate', makeRoundedBox(equipW - 0.08 * S, 0.045 * S, equipLen - 0.08 * S, 0.012 * S, 1, 2.5), matAlum);
    deckPlate.position.set(0, L.deckY + 0.018 * S, equipMidZ);
    chassisPivot.add(deckPlate);

    const shutterLen = Math.min(1.02 * S, equipLen * 0.28);
    const shutterH = 0.72 * S;
    const shutterY = L.beltlineY - 0.06 * S;
    const shutterZSlots = [equipFrontZ - shutterLen * 0.62, equipRearZ + shutterLen * 0.62];
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const upAxis = sgn > 0 ? '+x' : '-x';
        shutterZSlots.forEach((zPos, idx) => {
            const shutter = makeMesh(`locker_shutter_${sideTag}_${idx}`, makeRecessedPanel(0.06 * S, shutterH, shutterLen, 0.045 * S, 0.028 * S, 0.008 * S, { upAxis }), matAlum);
            shutter.position.set(sgn * (L.width * 0.5 + 0.018 * S), shutterY, zPos);
            chassisPivot.add(shutter);
        });
        mountSurfaceDecal(`livery_decal_${sideTag}`, equipBody, decalSideMat, [equipLen * 0.44, 0.34 * S], {
            face: upAxis, surfaceOffset: 0.005 * S, offsetUV: [0, 0.02 * S], parent: chassisPivot
        });
    }

    mountSurfaceDecal('rear_chevron_decal', equipBody, decalChevronMat, [equipW * 0.84, equipH * 0.82], {
        face: '-z', surfaceOffset: 0.005 * S, parent: chassisPivot
    });

    const pumpHousing = makeMesh('pump_control_housing', makeRoundedBox(0.07 * S, 0.62 * S, 0.82 * S, 0.014 * S, 1, 2.5), matTrim);
    pumpHousing.position.set(L.width * 0.5 + 0.022 * S, L.beltlineY - 0.04 * S, equipMidZ);
    chassisPivot.add(pumpHousing);
    mountSurfaceDecal('pump_gauges_decal', pumpHousing, decalPumpMat, [0.74 * S, 0.52 * S], {
        face: '+x', surfaceOffset: 0.005 * S, parent: chassisPivot
    });

    const couplingGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.08 * S], [0.082 * S, 0.10 * S], [0.082 * S, 0.13 * S], [0, 0.13 * S]], 10);
    couplingGeo.rotateZ(-Math.PI * 0.5);
    for (let i = 0; i < 2; i++) {
        const valve = makeMesh(`pump_brass_coupling_${i}`, couplingGeo, matBrass);
        valve.position.set(L.width * 0.5 + 0.03 * S, L.groundClearance + 0.54 * S, equipMidZ + (i === 0 ? -0.20 : 0.20) * S);
        chassisPivot.add(valve);
    }
    couplingGeo.dispose();

    const sideLadderZ0 = equipRearZ + 0.22 * S;
    const sideLadderZ1 = equipFrontZ - 0.18 * S;
    for (const dy of [-0.14 * S, 0.14 * S]) {
        const rail = makeMesh(`side_ground_ladder_rail_${dy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.045 * S, 0.045 * S, sideLadderZ1 - sideLadderZ0, 0.008 * S, 1, 2.5), matAlum);
        rail.position.set(-L.width * 0.5 - 0.048 * S, L.deckY - 0.18 * S + dy, equipMidZ);
        chassisPivot.add(rail);
    }
    for (let i = 0; i < 6; i++) {
        const zR = sideLadderZ0 + (i + 0.5) * ((sideLadderZ1 - sideLadderZ0) / 6);
        const rung = makeMesh(`side_ground_ladder_rung_${i}`, makeRoundedBox(0.032 * S, 0.28 * S, 0.032 * S, 0.006 * S, 1, 2.5), matChrome);
        rung.position.set(-L.width * 0.5 - 0.048 * S, L.deckY - 0.18 * S, zR);
        chassisPivot.add(rung);
    }

    const outriggerDeploy = openAmount * 0.42 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jackBox = makeMesh(`outrigger_box_${tag}`, makeRoundedBox(0.24 * S, 0.22 * S, 0.28 * S, 0.018 * S, 1, 2.5), matTrim);
        jackBox.position.set(sgn * (L.width * 0.5 - 0.04 * S), L.groundClearance + 0.16 * S, L.cabRearZ - 0.36 * S);
        const jackBeam = makeMesh(`outrigger_beam_${tag}`, makeRoundedBox(0.22 * S + outriggerDeploy, 0.14 * S, 0.18 * S, 0.014 * S, 1, 2.5), matBrass);
        jackBeam.position.set(sgn * (L.width * 0.5 + outriggerDeploy * 0.5), L.groundClearance + 0.16 * S, L.cabRearZ - 0.36 * S);
        const jackFoot = makeMesh(`outrigger_pad_${tag}`, makeRoundedBox(0.26 * S, 0.06 * S, 0.28 * S, 0.012 * S, 1, 2.5), matTrim);
        jackFoot.position.set(sgn * (L.width * 0.5 + 0.08 * S + outriggerDeploy), L.groundClearance - openAmount * 0.22 * S, L.cabRearZ - 0.36 * S);
        chassisPivot.add(jackBox, jackBeam, jackFoot);
    }

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.deckY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const slewGeo = makeLatheProfile([[0, -0.02 * S], [0.68 * S, -0.02 * S], [0.68 * S, 0.10 * S], [0.58 * S, 0.16 * S], [0.58 * S, 0.24 * S], [0, 0.24 * S]], 16);
    turretPivot.add(makeMesh('turntable_slew_ring', slewGeo, matTrim));
    slewGeo.dispose();

    const turntableDeck = makeMesh('turntable_deck', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.10 * S, 1.24 * S, 0.022 * S, 2, 2.5)), matAlum);
    turntableDeck.position.set(0, 0.26 * S, 0);
    turretPivot.add(turntableDeck);

    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`turntable_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.46 * S, 0.54 * S, 0.018 * S, 2, 2.5)), matBody);
        cheek.position.set(sgn * (L.ladderBaseW * 0.5 + 0.08 * S), 0.48 * S, -0.18 * S);
        turretPivot.add(cheek);
    }

    const opConsole = makeMesh('turntable_operator_console', makeRoundedBox(0.24 * S, 0.42 * S, 0.30 * S, 0.018 * S, 1, 2.5), matTrim);
    opConsole.position.set(0.46 * S, 0.48 * S, 0.28 * S);
    turretPivot.add(opConsole);

    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretPivot, [0, L.trunnionH, -0.18 * S], {
        role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-openAmount * 0.62, 0, 0] });

    const baseHalfW = L.ladderBaseW * 0.5;
    const baseRailH = 0.26 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lowerRail = makeMesh(`ladder_base_lower_rail_${tag}`, makeRoundedBox(0.065 * S, 0.075 * S, ladderBaseLen, 0.012 * S, 1, 2.5), matAlum);
        lowerRail.position.set(sgn * baseHalfW, 0, ladderBaseLen * 0.5 - 0.14 * S);
        const upperRail = makeMesh(`ladder_base_upper_rail_${tag}`, makeRoundedBox(0.052 * S, 0.052 * S, ladderBaseLen - 0.12 * S, 0.010 * S, 1, 2.5), matAlum);
        upperRail.position.set(sgn * baseHalfW, baseRailH, ladderBaseLen * 0.5 - 0.14 * S);
        boomOffset.add(lowerRail, upperRail);
    }

    const rRung = 0.020 * S;
    const rungGeo = new THREE.CylinderGeometry(rRung, rRung, L.ladderBaseW - 0.04 * S, 8);
    rungGeo.rotateZ(Math.PI * 0.5);
    const baseRungCount = 10;
    for (let i = 0; i < baseRungCount; i++) {
        const zRung = 0.16 * S + i * ((ladderBaseLen - 0.46 * S) / (baseRungCount - 1));
        const rung = makeMesh(`ladder_base_rung_${i}`, rungGeo, matChrome);
        rung.position.set(0, 0.01 * S, zRung);
        boomOffset.add(rung);
        if (i < baseRungCount - 1 && i % 2 === 0) {
            const zNext = 0.16 * S + (i + 2) * ((ladderBaseLen - 0.46 * S) / (baseRungCount - 1));
            for (const sgn of [-1, 1]) {
                makeStrutBetween(`ladder_truss_post_${i}_${sgn > 0 ? 'l' : 'r'}`, [sgn * baseHalfW, 0, zRung], [sgn * baseHalfW, baseRailH, zRung], 0.018 * S, matAlum, { parent: boomOffset });
                if (zNext <= ladderBaseLen - 0.24 * S) {
                    makeStrutBetween(`ladder_truss_diag_${i}_${sgn > 0 ? 'l' : 'r'}`, [sgn * baseHalfW, 0, zRung], [sgn * baseHalfW, baseRailH, zNext], 0.015 * S, matAlum, { parent: boomOffset });
                }
            }
        }
    }
    rungGeo.dispose();

    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `boom_lift_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretPivot, [sgn * (baseHalfW - 0.06 * S), 0.28 * S, 0.48 * S],
            boomOffset, [sgn * (baseHalfW - 0.06 * S), -0.02 * S, 1.38 * S],
            [0.052 * S, 0.032 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.3 }
        );
    }

    const boomTelePivot = markNamedPart(mountPivotAtLocal('boom_tele_pivot', boomOffset, [0, 0.045 * S, 0.26 * S], {
        role: 'boom_telescope', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.teleStroke] }, defaultOpenRatio: openAmount
    }));
    const boomTeleOffset = makeOffsetGroup(boomTelePivot, 'boom_tele_offset', [0, 0, 0], [0, 0, openAmount * L.teleStroke]);

    const flyLen = ladderBaseLen - 0.36 * S;
    const flyHalfW = L.ladderFlyW * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fRailLow = makeMesh(`ladder_fly_lower_${tag}`, makeRoundedBox(0.052 * S, 0.056 * S, flyLen, 0.010 * S, 1, 2.5), matChrome);
        fRailLow.position.set(sgn * flyHalfW, 0, flyLen * 0.5);
        const fRailTop = makeMesh(`ladder_fly_upper_${tag}`, makeRoundedBox(0.042 * S, 0.042 * S, flyLen - 0.10 * S, 0.008 * S, 1, 2.5), matChrome);
        fRailTop.position.set(sgn * flyHalfW, 0.19 * S, flyLen * 0.5);
        boomTeleOffset.add(fRailLow, fRailTop);
    }

    const flyRungGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, L.ladderFlyW - 0.04 * S, 8);
    flyRungGeo.rotateZ(Math.PI * 0.5);
    const flyRungCount = 9;
    for (let i = 0; i < flyRungCount; i++) {
        const zR = 0.20 * S + i * ((flyLen - 0.42 * S) / (flyRungCount - 1));
        const fr = makeMesh(`ladder_fly_rung_${i}`, flyRungGeo, matAlum);
        fr.position.set(0, 0.005 * S, zR);
        boomTeleOffset.add(fr);
    }
    flyRungGeo.dispose();

    const basketZ = flyLen + 0.24 * S;
    const basketFloor = makeMesh('rescue_basket_floor', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.08 * S, 0.56 * S, 0.016 * S, 2, 2.5)), matAlum);
    basketFloor.position.set(0, -0.02 * S, basketZ);
    const basketRailFront = makeMesh('rescue_basket_rail_front', makeRoundedBox(0.86 * S, 0.05 * S, 0.05 * S, 0.010 * S, 1, 2.5), matBody);
    basketRailFront.position.set(0, 0.36 * S, basketZ + 0.25 * S);
    const monitorBase = makeMesh('water_monitor_base', makeRoundedBox(0.14 * S, 0.14 * S, 0.16 * S, 0.016 * S, 1, 2.5), matBrass);
    monitorBase.position.set(0.24 * S, 0.42 * S, basketZ + 0.24 * S);
    const nozzleGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.036 * S, 0.22 * S], [0.050 * S, 0.26 * S], [0.026 * S, 0.28 * S], [0, 0.28 * S]], 10);
    nozzleGeo.rotateX(Math.PI * 0.5);
    const monitorNozzle = makeMesh('water_monitor_nozzle', nozzleGeo, matBrass);
    monitorNozzle.position.set(0.24 * S, 0.45 * S, basketZ + 0.30 * S);
    nozzleGeo.dispose();
    const basketFlood = makeMesh('basket_floodlight', makeRoundedBox(0.16 * S, 0.10 * S, 0.08 * S, 0.012 * S, 1, 2.5), matHeadlight, false);
    basketFlood.position.set(-0.24 * S, 0.42 * S, basketZ + 0.26 * S);
    boomTeleOffset.add(basketFloor, basketRailFront, monitorBase, monitorNozzle, basketFlood);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`basket_post_front_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.40 * S, 0, basketZ + 0.25 * S], [sgn * 0.40 * S, 0.36 * S, basketZ + 0.25 * S], 0.022 * S, matBody, { parent: boomTeleOffset });
        makeStrutBetween(`basket_post_rear_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.40 * S, 0, basketZ - 0.24 * S], [sgn * 0.40 * S, 0.36 * S, basketZ - 0.24 * S], 0.022 * S, matBody, { parent: boomTeleOffset });
        makeStrutBetween(`basket_rail_side_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.40 * S, 0.36 * S, basketZ - 0.24 * S], [sgn * 0.40 * S, 0.36 * S, basketZ + 0.25 * S], 0.022 * S, matBody, { parent: boomTeleOffset });
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const wheelAxleEntries = [
        ['f', L.frontAxleZ, true],
        ['r1', L.rearAxle1Z, false]
    ];
    if (isTandem) wheelAxleEntries.push(['r2', L.rearAxle2Z, false]);

    for (const [axleTag, zPos, canSteer] of wheelAxleEntries) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.055 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.46 * S, L.doorBotY + 0.34 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', boomTeleOffset, [0, 0.06 * S, basketZ], [0, 0, 0], { accepts: ['prop_small', 'character_rider'] });
    addSocket('turret_muzzle', boomTeleOffset, [0.24 * S, 0.45 * S, basketZ + 0.58 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(chassisPivot, { name: 'col_fire_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_aerial_ladder', type: 'box', parentNode: boomOffset,
        center: [0, 0.14 * S, ladderBaseLen * 0.5], halfExtents: [L.ladderBaseW * 0.54, 0.22 * S, ladderBaseLen * 0.52],
        rot: [0, 0, 0], layer: 'vehicle'
    });

    const effectiveRearZ = isTandem ? (L.rearAxle1Z + L.rearAxle2Z) * 0.5 : L.rearAxle1Z;

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - effectiveRearZ).toFixed(4))
        }
    });
}