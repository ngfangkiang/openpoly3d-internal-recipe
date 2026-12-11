// Asset: tactical_missile_truck | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Heavy 6x6 / 8x8 armored MLRS missile launcher truck with articulated cab doors, elevating 6-tube pod, and telescoping hydraulics.
// Rig: wheeled_vehicle (chassis_pivot -> steer/wheels, doors, radar_pivot, turret_pivot -> barrel_pitch_pivot -> recoil_pivot)

export const meta = {
    id: 'tactical_missile_truck',
    name: 'Tactical Missile Truck',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'elevating_launcher'],
    sceneTags: ['vehicle', 'truck', 'missile', 'military', 'mlrs', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_tactical', options: ['olive_tactical', 'desert_sand', 'arctic_camo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.0, step: 0.2 },
        axleCount: { type: 'select', group: 'structure', default: '6x6', options: ['6x6', '8x8'] },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive 6x6 Tactical', values: { colorway: 'olive_tactical', accentColor: '', chassisLength: 5.4, axleCount: '6x6', openAmount: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 6x6 Stowed', values: { colorway: 'desert_sand', accentColor: '', chassisLength: 4.8, axleCount: '6x6', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy 8x8 Launch Ready', values: { colorway: 'olive_tactical', accentColor: '#FF9E2C', chassisLength: 6.0, axleCount: '8x8', openAmount: 1.0, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Strike Alert', values: { colorway: 'arctic_camo', accentColor: '#00E5FF', chassisLength: 5.2, axleCount: '6x6', openAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert 8x8 Convoy', values: { colorway: 'desert_sand', accentColor: '#FF5A36', chassisLength: 5.6, axleCount: '8x8', openAmount: 0.75, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['armored_scout_apc', 'mobile_radar_command_van', 'tactical_supply_crate', 'heavy_battle_tank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_tactical', 'desert_sand', 'arctic_camo'], 'olive_tactical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.8, 6.0, 5.4);
    const axleCount = pick(options.axleCount, ['6x6', '8x8'], '6x6');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, axleCount, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_tactical: { body: '#4F5D43', trim: '#2B302C', pod: '#3E4A36', rim: '#464E42', warhead: '#D4A24C', light: '#FF9E2C', hud: '#00E5FF' },
        desert_sand: { body: '#C4A87C', trim: '#3B342C', pod: '#A88C62', rim: '#685D4E', warhead: '#C93B4B', light: '#FF9E2C', hud: '#FFBE0B' },
        arctic_camo: { body: '#D4DDE4', trim: '#2D353E', pod: '#8E9CA8', rim: '#5B6570', warhead: '#E63946', light: '#00E5FF', hud: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_tactical;
    const lightHex = resolveHex(accentColor, pal.light);
    const is8x8 = axleCount === '8x8';

    const length = chassisLength * S;
    const halfL = length * 0.5;
    const width = 2.24 * S;
    const halfW = width * 0.5;
    const rWheel = 0.48 * S;
    const tireW = 0.34 * S;
    const frontAxleZ = halfL - (is8x8 ? 0.72 : 1.02) * S;
    const front2AxleZ = frontAxleZ - 1.14 * S;
    const rearAxleZ = -halfL + 0.58 * S;
    const midAxleZ = rearAxleZ + 1.14 * S;
    const doorFrontZ = halfL - 0.44 * S;
    const doorRearZ = halfL - 1.44 * S;
    const cabRearZ = halfL - 1.68 * S;
    const turretZ = -halfL + 1.32 * S;

    const L = strictLayout({
        S, length, halfL, width, halfW,
        groundClearance: 0.34 * S,
        beltlineY: 1.46 * S,
        roofY: 2.24 * S,
        rWheel, tireW,
        trackHalfW: 0.94 * S,
        frontAxleZ, front2AxleZ, midAxleZ, rearAxleZ,
        doorFrontZ, doorRearZ, cabRearZ,
        doorBotY: rWheel * 2 + 0.08 * S,
        turretZ,
        podW: 1.46 * S, podH: 0.88 * S, podL: 2.18 * S,
        rTube: 0.175 * S, rMissile: 0.145 * S, rRadar: 0.30 * S,
        elevRad: openAmount * 0.68,
        doorOpenRatio: Math.min(openAmount * 0.65, 0.65)
    });

    const rl = roleProfile.roughnessLadder;
    const matBody = makeMat('mat_truck_body', 'primary_surface', { color: pal.body, roughness: Math.max(rl.armorOrPaint, 0.56), metalness: 0.12, microKind: 'panel_lines' });
    const matPod = makeMat('mat_truck_pod', 'primary_surface', { color: pal.pod, roughness: 0.52, metalness: 0.16, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', { color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'metal' });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', { color: '#1F2328', roughness: Math.max(rl.rubberTire, 0.86), metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', { color: pal.rim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', { color: '#636B75', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.85, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_truck_caliper', 'metal_hardware', { color: '#8F3A2B', roughness: 0.38, metalness: 0.32, aoAxis: 'radial_x' });
    const matSteel = makeMat('mat_truck_steel', 'metal_hardware', { color: '#8C96A2', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', { color: '#D4DEE8', roughness: Math.min(rl.chromePiston, 0.18), metalness: 0.58, hdrMetalness: 0.94 });
    const matWarhead = makeMat('mat_missile_warhead', 'cloth_accent', { color: pal.warhead, roughness: 0.36, metalness: 0.24 });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', { color: '#7BB8D4', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: '#FFF4D8', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF4D8', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF4D8', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF4D8', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matLiveryDecal = makeCanvasDecal('decal_tactical_marking', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E8E4D4';
        ctx.strokeStyle = '#E8E4D4';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(46, h * 0.5);
        ctx.lineTo(106, h * 0.22);
        ctx.lineTo(132, h * 0.22);
        ctx.lineTo(74, h * 0.5);
        ctx.lineTo(132, h * 0.78);
        ctx.lineTo(106, h * 0.78);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('MLRS-07', 158, h * 0.5, w - 180);
    }, { width: 512, height: 160, roughness: 0.72, metalness: 0.04, transparent: true });

    const matHazardDecal = makeCanvasDecal('decal_hazard_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#22262A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E8A824';
        const stripeW = 54;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + stripeW, 0);
            ctx.lineTo(x + stripeW - h * 0.7, h);
            ctx.lineTo(x - h * 0.7, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#14171A';
        ctx.lineWidth = 12;
        ctx.strokeRect(6, 6, w - 12, h - 12);
    }, { width: 512, height: 128, roughness: 0.68, metalness: 0.05, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_pod) matByName.mat_truck_pod.color.set(p.pod);
        if (matByName.mat_truck_trim) matByName.mat_truck_trim.color.set(p.trim);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_missile_warhead) matByName.mat_missile_warhead.color.set(p.warhead);
        if (matByName.mat_truck_beacon) {
            matByName.mat_truck_beacon.color.set(lx);
            setDayEmissive(matByName.mat_truck_beacon, lx, 0.35);
            setNightEmissive(matByName.mat_truck_beacon, lx, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const axleList = is8x8
        ? [
            { tag: 'f1', z: L.frontAxleZ, steer: true },
            { tag: 'f2', z: L.front2AxleZ, steer: true },
            { tag: 'm', z: L.midAxleZ, steer: false },
            { tag: 'r', z: L.rearAxleZ, steer: false }
        ]
        : [
            { tag: 'f1', z: L.frontAxleZ, steer: true },
            { tag: 'm', z: L.midAxleZ, steer: false },
            { tag: 'r', z: L.rearAxleZ, steer: false }
        ];

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.06 * S, trunkSlopeDrop: 0.0, hoodLength: 0.42 * S, trunkLength: 0.25 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: axleList.map(a => ({ z: a.z, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW }))
    });
    const lowerChassis = markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    // Heavy front bumper, armored grille, brush guards, tow hooks & headlights
    const frontBumper = markNamedPart(makeMesh('front_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.04, 0.30 * S, 0.28 * S, 0.025 * S, 2, 2.4)), matTrim));
    frontBumper.position.set(0, L.groundClearance + 0.16 * S, L.halfL + 0.08 * S);
    const grillePanel = makeMesh('front_radiator_grille', makeRecessedPanel(L.width * 0.62, 0.42 * S, 0.10 * S, 0.032 * S, 0.055 * S, 0.010 * S), matTrim);
    grillePanel.position.set(0, L.beltlineY - 0.36 * S, L.halfL - 0.01 * S);
    chassisPivot.add(frontBumper, grillePanel);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.width * 0.54, 0.028 * S, 0.04 * S, 0.006 * S, 1, 2.4), matSteel);
        slat.position.set(0, L.beltlineY - (0.24 + i * 0.08) * S, L.halfL + 0.022 * S);
        chassisPivot.add(slat);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shackle = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.14 * S, 0.12 * S, 0.016 * S, 1, 2.4), matSteel);
        shackle.position.set(sgn * 0.48 * S, L.groundClearance + 0.14 * S, L.halfL + 0.24 * S);
        const hlY = L.beltlineY - 0.34 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.18 * S, 0.08 * S, 0.024 * S, 0.04 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.84 * S, hlY, L.halfL - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.11 * S, 0.026 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.84 * S, hlY, L.halfL + 0.02 * S);
        const bullPost = makeMesh(`bullbar_post_${tag}`, makeRoundedBox(0.06 * S, 0.54 * S, 0.08 * S, 0.012 * S, 1, 2.4), matTrim);
        bullPost.position.set(sgn * 0.56 * S, L.groundClearance + 0.50 * S, L.halfL + 0.14 * S);
        chassisPivot.add(shackle, hlBezel, hlLens, bullPost);
    }
    const bullBarTop = makeMesh('bullbar_crossbar', makeRoundedBox(1.20 * S, 0.06 * S, 0.07 * S, 0.014 * S, 1, 2.4), matTrim);
    bullBarTop.position.set(0, L.groundClearance + 0.74 * S, L.halfL + 0.14 * S);
    chassisPivot.add(bullBarTop);

    // Armored forward cab greenhouse, articulated doors, mirrors & LHD interior
    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.halfW * 0.94, roofHalfW: L.halfW * 0.84,
        frontBotZ: L.doorFrontZ, frontTopZ: L.doorFrontZ - 0.16 * S,
        rearBotZ: L.cabRearZ, rearTopZ: L.cabRearZ + 0.06 * S,
        roofThick: 0.10 * S, pillarRadius: 0.055 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.halfW, openAmount: L.doorOpenRatio
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });

        // Cab boarding step rungs tucked cleanly behind front axle
        const stepZ = L.doorRearZ + 0.16 * S;
        const stepBar = makeMesh(`cab_step_${side}`, makeRoundedBox(0.14 * S, 0.045 * S, 0.34 * S, 0.010 * S, 1, 2.4), matSteel);
        stepBar.position.set(sgn * (L.halfW + 0.02 * S), L.groundClearance + 0.24 * S, stepZ);
        chassisPivot.add(stepBar);
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width * 0.92, groundClearance: L.groundClearance + 0.48 * S,
        beltlineY: L.beltlineY, doorFrontZ: L.doorFrontZ, hudColor: pal.hud
    }, { trim: matTrim, hardware: matSteel });

    // Cab roof tactical details: armored hatch, AC pack, amber clearance markers, asymmetric radar mast & exhaust stack
    const cabMidZ = (L.doorFrontZ + L.cabRearZ) * 0.5;
    const roofHatch = makeMesh('cab_roof_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.08 * S, 0.64 * S, 0.020 * S, 2, 2.4)), matPod);
    roofHatch.position.set(-0.28 * S, L.roofY + 0.05 * S, cabMidZ - 0.06 * S);
    const roofAC = makeMesh('cab_roof_ac_unit', makeRoundedBox(0.54 * S, 0.12 * S, 0.42 * S, 0.020 * S, 2, 2.4), matTrim);
    roofAC.position.set(0.36 * S, L.roofY + 0.07 * S, cabMidZ - 0.12 * S);
    chassisPivot.add(roofHatch, roofAC);

    for (const xMark of [-0.52, 0, 0.52]) {
        const marker = makeMesh(`roof_marker_${xMark > 0 ? 'l' : xMark < 0 ? 'r' : 'c'}`, makeRoundedBox(0.12 * S, 0.055 * S, 0.08 * S, 0.014 * S, 1, 2.4), matBeacon, false);
        marker.position.set(xMark * S, L.roofY + 0.042 * S, L.doorFrontZ - 0.24 * S);
        chassisPivot.add(marker);
    }

    // Hero Asymmetry 1: Left-side (+X) rotating fire-control radar mast + whip antenna on cab roof
    const radarBase = makeMesh('radar_mast_base', makeRoundedBox(0.24 * S, 0.24 * S, 0.24 * S, 0.020 * S, 2, 2.4), matTrim);
    radarBase.position.set(0.56 * S, L.roofY + 0.13 * S, L.cabRearZ + 0.24 * S);
    chassisPivot.add(radarBase);
    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0.56 * S, L.roofY + 0.28 * S, L.cabRearZ + 0.24 * S], {
        role: 'vfx_spinner', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    }));
    const radarNeck = makeMesh('radar_neck', makeRoundedBox(0.10 * S, 0.16 * S, 0.10 * S, 0.016 * S, 1, 2.4), matSteel);
    radarNeck.position.set(0, 0.06 * S, 0);
    const radarDish = makeMesh('radar_array_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.14 * S, 0.12 * S, 0.022 * S, 2, 2.4)), matPod);
    radarDish.position.set(0, 0.18 * S, 0);
    const radarStrip = makeMesh('radar_emitter_strip', makeRoundedBox(0.64 * S, 0.04 * S, 0.03 * S, 0.008 * S, 1, 2.4), matBeacon, false);
    radarStrip.position.set(0, 0.18 * S, 0.062 * S);
    radarPivot.add(radarNeck, radarDish, radarStrip);

    const whipAnt = makeStrutBetween('comms_whip_antenna', [0.80 * S, L.roofY - 0.02 * S, L.cabRearZ + 0.16 * S], [0.88 * S, L.roofY + 1.15 * S, L.cabRearZ + 0.04 * S], [0.014 * S, 0.006 * S], matTrim, { parent: chassisPivot });
    whipAnt.castShadow = false;

    // Hero Asymmetry 2: Right-side (-X) armored vertical exhaust stack behind cab
    const exhaustGeo = makeLatheProfile([[0, 0], [0.08 * S, 0], [0.08 * S, 0.92 * S], [0.065 * S, 1.02 * S], [0, 1.02 * S]], 12);
    const exhaustStack = makeMesh('exhaust_stack_r', exhaustGeo, matSteel);
    exhaustStack.position.set(-0.92 * S, L.beltlineY - 0.04 * S, L.cabRearZ - 0.14 * S);
    const heatShield = makeMesh('exhaust_heat_shield', makeRoundedBox(0.20 * S, 0.66 * S, 0.20 * S, 0.025 * S, 2, 2.4), matTrim);
    heatShield.position.set(-0.92 * S, L.beltlineY + 0.42 * S, L.cabRearZ - 0.14 * S);
    chassisPivot.add(exhaustStack, heatShield);
    exhaustGeo.dispose();

    // Armored side equipment lockers & flatbed deck plates (strictly using upAxis '+x'/'-x')
    const deckMidZ = (L.cabRearZ - L.halfL) * 0.5;
    const deckLen = L.cabRearZ - (-L.halfL) - 0.16 * S;
    const flatbedDeck = markNamedPart(makeMesh('rear_flatbed_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.12 * S, deckLen, 0.018 * S, 2, 2.4)), matTrim));
    flatbedDeck.position.set(0, L.beltlineY + 0.04 * S, deckMidZ - 0.04 * S);
    chassisPivot.add(flatbedDeck);

    const lockerZ = (L.cabRearZ + L.midAxleZ) * 0.5 + 0.12 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const locker = makeMesh(`side_locker_${side}`, makeRecessedPanel(0.10 * S, 0.40 * S, 0.68 * S, 0.026 * S, 0.045 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matPod);
        locker.position.set(sgn * (L.halfW - 0.01 * S), L.beltlineY - 0.30 * S, lockerZ);
        chassisPivot.add(locker);
    }

    // Rear bumper, recessed taillights, hazard chevron plate & deployable stabilizing outriggers
    const rearBumper = markNamedPart(makeMesh('rear_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.28 * S, 0.24 * S, 0.022 * S, 2, 2.4)), matTrim));
    rearBumper.position.set(0, L.groundClearance + 0.18 * S, -L.halfL - 0.06 * S);
    chassisPivot.add(rearBumper);

    mountSurfaceDecal('rear_hazard_stripe', rearBumper, matHazardDecal, [1.24 * S, 0.18 * S], { face: '-z', surfaceOffset: 0.005 * S });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.26 * S, 0.14 * S, 0.08 * S, 0.020 * S, 0.036 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.84 * S, L.beltlineY - 0.24 * S, -L.halfL + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.84 * S, L.beltlineY - 0.24 * S, -L.halfL - 0.018 * S);

        // Rear stabilizing outrigger jacks
        const jackDrop = openAmount * 0.32 * S;
        const jackHousing = makeMesh(`outrigger_housing_${tag}`, makeRoundedBox(0.22 * S, 0.56 * S, 0.22 * S, 0.020 * S, 2, 2.4), matPod);
        jackHousing.position.set(sgn * (L.halfW - 0.16 * S), L.groundClearance + 0.52 * S, -L.halfL - 0.02 * S);
        const jackLeg = makeMesh(`outrigger_leg_${tag}`, makeRoundedBox(0.12 * S, 0.42 * S, 0.12 * S, 0.014 * S, 1, 2.4), matChrome);
        jackLeg.position.set(sgn * (L.halfW - 0.16 * S), L.groundClearance + 0.22 * S - jackDrop, -L.halfL - 0.02 * S);
        const jackFoot = makeMesh(`outrigger_foot_${tag}`, makeRoundedBox(0.28 * S, 0.07 * S, 0.28 * S, 0.014 * S, 1, 2.4), matTrim);
        jackFoot.position.set(sgn * (L.halfW - 0.16 * S), L.groundClearance + 0.02 * S - jackDrop, -L.halfL - 0.02 * S);
        chassisPivot.add(tlBezel, tlLens, jackHousing, jackLeg, jackFoot);
    }

    // ---- Rotary Missile Launcher Turret (turret_pivot -> barrel_pitch_pivot -> launcherOffset -> recoil_pivot) ----
    const deckTopY = L.beltlineY + 0.10 * S;
    const slewPedestalGeo = makeLatheProfile([[0, 0], [0.76 * S, 0], [0.76 * S, 0.16 * S], [0.66 * S, 0.22 * S], [0, 0.22 * S]], 16);
    const slewPedestal = markNamedPart(makeMesh('launcher_slew_pedestal', slewPedestalGeo, matTrim));
    slewPedestal.position.set(0, deckTopY - 0.02 * S, L.turretZ);
    chassisPivot.add(slewPedestal);
    slewPedestalGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, deckTopY + 0.18 * S, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-120, 120] }
    }));

    const turntableDeck = makeMesh('launcher_turntable_deck', bakeConvexEdgeHighlight(makeRoundedBox(1.66 * S, 0.16 * S, 1.88 * S, 0.026 * S, 2, 2.4)), matPod);
    turntableDeck.position.set(0, 0.06 * S, -0.06 * S);
    turretPivot.add(turntableDeck);

    const trunnionRelY = 0.50 * S;
    const trunnionRelZ = -0.58 * S;
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.56 * S, 0.42 * S, 0.024 * S, 2, 2.4)), matTrim);
        cheek.position.set(sgn * (L.podW * 0.5 + 0.08 * S), 0.34 * S, trunnionRelZ);
        turretPivot.add(cheek);
    }

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, trunnionRelY, trunnionRelZ], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-52, 0] }
    }));
    const launcherOffset = makeOffsetGroup(barrelPitchPivot, 'launcher_elev_offset', { rot: [-L.elevRad, 0, 0] });

    const podCenterZ = 0.48 * S;
    const podCenterY = 0.22 * S;
    const podCasing = markNamedPart(makeMesh('missile_pod_casing', bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podL, 0.04 * S, 2, 2.4)), matPod));
    podCasing.position.set(0, podCenterY, podCenterZ);
    launcherOffset.add(podCasing);

    // Armored rib bands & side fire-control status box on missile pod
    for (const zBand of [-0.62, 0.0, 0.62]) {
        const rib = makeMesh(`pod_rib_${zBand > 0 ? 'f' : zBand < 0 ? 'r' : 'm'}`, makeRoundedBox(L.podW + 0.06 * S, L.podH + 0.05 * S, 0.10 * S, 0.018 * S, 1, 2.4), matTrim);
        rib.position.set(0, podCenterY, podCenterZ + zBand * S);
        launcherOffset.add(rib);
    }

    // 512px tactical livery decals on both outer pod flanks
    mountSurfaceDecal('pod_decal_l', podCasing, matLiveryDecal, [1.28 * S, 0.40 * S], { face: '+x', surfaceOffset: 0.006 * S });
    mountSurfaceDecal('pod_decal_r', podCasing, matLiveryDecal, [1.28 * S, 0.40 * S], { face: '-x', surfaceOffset: 0.006 * S });

    // Top inspection hatches & side fire-control status beacon
    const podTopHatch = makeMesh('pod_top_hatch', makeRoundedBox(0.86 * S, 0.06 * S, 0.92 * S, 0.016 * S, 2, 2.4), matBody);
    podTopHatch.position.set(0, podCenterY + L.podH * 0.5 + 0.02 * S, podCenterZ - 0.10 * S);
    const fcsBox = makeMesh('pod_fcs_module', makeRoundedBox(0.12 * S, 0.24 * S, 0.34 * S, 0.018 * S, 1, 2.4), matTrim);
    fcsBox.position.set(L.podW * 0.5 + 0.04 * S, podCenterY - 0.16 * S, podCenterZ - 0.52 * S);
    const fcsLed = makeMesh('pod_fcs_led', makeRoundedBox(0.03 * S, 0.07 * S, 0.18 * S, 0.008 * S, 1, 2.4), matBeacon, false);
    fcsLed.position.set(L.podW * 0.5 + 0.105 * S, podCenterY - 0.16 * S, podCenterZ - 0.52 * S);
    launcherOffset.add(podTopHatch, fcsBox, fcsLed);

    // Front launch face recess & rear blast exhaust baffle
    const frontFaceZ = podCenterZ + L.podL * 0.5;
    const rearFaceZ = podCenterZ - L.podL * 0.5;
    const rearBaffle = makeMesh('pod_rear_blast_baffle', makeRecessedPanel(L.podW * 0.90, L.podH * 0.84, 0.10 * S, 0.035 * S, 0.055 * S, 0.010 * S), matTrim);
    rearBaffle.rotation.y = Math.PI;
    rearBaffle.position.set(0, podCenterY, rearFaceZ - 0.01 * S);
    launcherOffset.add(rearBaffle);

    // 6-Tube Missile Bank (2 rows x 3 columns) with sculpted launch collars & protruding tapered warheads
    const tubeGeo = makeLatheProfile([[0, 0], [L.rTube, 0], [L.rTube, 0.16 * S], [L.rTube * 0.84, 0.16 * S], [L.rTube * 0.84, 0.04 * S], [0, 0.04 * S]], 12);
    tubeGeo.rotateX(Math.PI * 0.5);
    const warheadGeo = makeLatheProfile([
        [0, 0], [L.rMissile, 0], [L.rMissile, 0.12 * S],
        [L.rMissile * 0.72, 0.28 * S], [L.rMissile * 0.24, 0.40 * S], [0, 0.44 * S]
    ], 12);
    warheadGeo.rotateX(Math.PI * 0.5);

    const cols = [-0.44 * S, 0, 0.44 * S];
    const rows = [podCenterY - 0.20 * S, podCenterY + 0.20 * S];
    let mIdx = 0;
    for (const ry of rows) {
        for (const cx of cols) {
            mIdx++;
            const collar = makeMesh(`launch_tube_${mIdx}`, tubeGeo, matSteel);
            collar.position.set(cx, ry, frontFaceZ - 0.03 * S);
            const missile = makeMesh(`missile_warhead_${mIdx}`, warheadGeo, matWarhead);
            missile.position.set(cx, ry, frontFaceZ - 0.14 * S);
            launcherOffset.add(collar, missile);
        }
    }
    tubeGeo.dispose();
    warheadGeo.dispose();

    // Twin coupled telescoping hydraulic elevation pistons (turretPivot -> launcherOffset)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `elev_piston_${tag}`,
            turretPivot, [sgn * 0.52 * S, 0.14 * S, 0.56 * S],
            launcherOffset, [sgn * 0.52 * S, podCenterY - L.podH * 0.5 + 0.02 * S, podCenterZ + 0.52 * S],
            [0.055 * S, 0.034 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.3 }
        );
    }

    // Prismatic recoil pivot at launcher muzzle plane
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', launcherOffset, [0, podCenterY, frontFaceZ + 0.24 * S], {
        role: 'weapon_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.22 * S, 0] }
    }));
    const muzzleBracket = makeGroup('muzzle_anchor_grp');
    recoilPivot.add(muzzleBracket);

    // ---- Multi-Axle Heavy Off-Road Wheels, Axles & Fender Flares ----
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.068 * S, 0.048 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const axle of axleList) {
        makeStrutBetween(`axle_shaft_${axle.tag}`, [-L.trackHalfW, L.rWheel, axle.z], [L.trackHalfW, L.rWheel, axle.z], 0.065 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axle.tag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.015 * S), L.rWheel, axle.z);
            chassisPivot.add(flare);

            const host = axle.steer
                ? mountPivotAtLocal(`steer_${axle.tag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, axle.z], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axle.tag}${side}_pivot`, host, axle.steer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, axle.z], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axle.tag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // ---- Sockets & Analytical Physics Colliders ----
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.groundClearance + 0.84 * S, L.doorFrontZ - 0.55 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', chassisPivot, [-0.28 * S, L.roofY + 0.10 * S, cabMidZ - 0.06 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(lowerChassis, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_truck_cab', type: 'box', parentNode: chassisPivot,
        center: [0, (L.beltlineY + L.roofY) * 0.5, (L.doorFrontZ + L.cabRearZ) * 0.5],
        halfExtents: [L.halfW * 0.92, (L.roofY - L.beltlineY) * 0.52, (L.doorFrontZ - L.cabRearZ) * 0.52],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_missile_pod', type: 'box', parentNode: launcherOffset,
        center: [0, podCenterY, podCenterZ],
        halfExtents: [L.podW * 0.52, L.podH * 0.52, L.podL * 0.52],
        layer: 'vehicle'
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