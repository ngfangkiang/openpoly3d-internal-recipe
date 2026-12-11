// Asset: rts_rocket_truck | Pack: military_tactics | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'rts_rocket_truck',
    name: 'RTS Rocket Artillery Truck',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'artillery_launcher'],
    sceneTags: ['vehicle', 'truck', 'military', 'rts', 'rocket', 'artillery', 'mlrs', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_digital'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.2, min: 4.8, max: 5.8, step: 0.2 },
        axleCount: { type: 'select', group: 'structure', default: '6x6', options: ['4x4', '6x6'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: '6x6 MLRS Battery', values: { colorway: 'olive_drab', accentColor: '', chassisLength: 5.2, axleCount: '6x6', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: '4x4 Fast Rocket Scout', values: { colorway: 'desert_sand', accentColor: '', chassisLength: 4.8, axleCount: '4x4', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy 6x6 Deployed', values: { colorway: 'olive_drab', accentColor: '#FF9E2C', chassisLength: 5.8, axleCount: '6x6', openAmount: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Arctic Night Barrage', values: { colorway: 'arctic_digital', accentColor: '#00E5FF', chassisLength: 5.4, axleCount: '6x6', openAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert 4x4 Ambush', values: { colorway: 'desert_sand', accentColor: '#FF3B6B', chassisLength: 5.0, axleCount: '4x4', openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_main_battle_tank', 'rts_radar_command_truck', 'rts_mobile_sam_launcher', 'rts_supply_convoy_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildElevatedTurret, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_digital'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.8, 5.8, 5.2);
    const axleCount = pick(options.axleCount, ['4x4', '6x6'], '6x6');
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
        olive_drab: { body: '#4F5D42', pod: '#3E4B35', trim: '#252A2E', rim: '#5A6352', warhead: '#C93B4B', light: '#FF9E2C', decalBg: '#3A4632', decalInk: '#F2E5C6' },
        desert_sand: { body: '#C4A478', pod: '#A8895E', trim: '#2E2A26', rim: '#9C8360', warhead: '#B83B2A', light: '#FF9E2C', decalBg: '#9B7D54', decalInk: '#25211D' },
        arctic_digital: { body: '#CBD4DC', pod: '#7E8E9E', trim: '#232B35', rim: '#8C9AA8', warhead: '#2F6FD6', light: '#00E5FF', decalBg: '#5C6C7C', decalInk: '#EEF5FB' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const lightHex = resolveHex(accentColor, pal.light);
    const is6x6 = axleCount === '6x6';

    const halfLenRaw = chassisLength * 0.5;
    const frontAxleZRaw = halfLenRaw - 0.78;
    const rearAxleZRaw = -halfLenRaw + 0.78;
    const midAxleZRaw = rearAxleZRaw + 1.14;
    const doorFrontZRaw = frontAxleZRaw - 0.58;
    const doorRearZRaw = doorFrontZRaw - 0.94;
    const cabRearZRaw = doorRearZRaw - 0.14;
    const turretZRaw = (cabRearZRaw - halfLenRaw) * 0.5 - 0.08;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL: halfLenRaw * S,
        width: 2.14 * S,
        groundClearance: 0.36 * S,
        beltlineY: 1.28 * S,
        roofY: 2.08 * S,
        rWheel: 0.46 * S,
        tireW: 0.35 * S,
        frontAxleZ: frontAxleZRaw * S,
        midAxleZ: midAxleZRaw * S,
        rearAxleZ: rearAxleZRaw * S,
        trackHalfW: 0.94 * S,
        doorFrontZ: doorFrontZRaw * S,
        doorRearZ: doorRearZRaw * S,
        doorBotY: 0.54 * S,
        cabRearZ: cabRearZRaw * S,
        turretZ: turretZRaw * S,
        podLen: 2.18 * S,
        podH: 0.86 * S,
        elevRad: 0.12 + openAmount * 0.44
    });

    const matArmor = makeMat('mat_truck_armor', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.52,
        metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matPod = makeMat('mat_launcher_pod', 'primary_surface', {
        color: pal.pod, roughness: 0.56, metalness: 0.18, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.08, microKind: 'rubber'
    });
    const matDarkSteel = makeMat('mat_dark_steel', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_piston_chrome', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.38, metalness: 0.46, hdrMetalness: 0.78, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#6A727E', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.30, metalness: 0.48, hdrMetalness: 0.80, aoAxis: 'radial_x'
    });
    const matWarhead = makeMat('mat_rocket_warhead', 'cloth_accent', {
        color: pal.warhead, roughness: 0.36, metalness: 0.16
    });
    const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTaillight = makeMat('mat_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_tactical_beacon', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.40,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.40, nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPodDecal = makeCanvasDecal('decal_mlrs_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2C14E';
        const stripeW = 28;
        for (let x = -h; x < w; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + 38, h - 42);
            ctx.lineTo(x + 38, h - 42);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(0, h - 44, w, 6);
        ctx.strokeStyle = pal.decalInk;
        ctx.lineWidth = 6;
        ctx.strokeRect(22, 24, w - 44, h - 86);
        ctx.fillStyle = pal.decalInk;
        ctx.font = '900 72px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('MLRS-04', 44, 92, w - 180);
        ctx.font = '700 28px monospace';
        ctx.fillText('DANGER BLAST ZONE', 46, 152, w - 100);
        ctx.save();
        ctx.translate(w - 86, 94);
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const aOut = -Math.PI * 0.5 + i * (Math.PI * 2 / 5);
            const aIn = aOut + Math.PI / 5;
            ctx.lineTo(Math.cos(aOut) * 38, Math.sin(aOut) * 38);
            ctx.lineTo(Math.cos(aIn) * 16, Math.sin(aIn) * 16);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }, { width: 512, height: 256, roughness: 0.65 });

    const matRoofDecal = makeCanvasDecal('decal_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.decalInk;
        ctx.lineWidth = 14;
        ctx.strokeRect(44, 44, w - 88, h - 88);
        ctx.fillStyle = pal.decalInk;
        ctx.font = '900 210px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04', w * 0.5, h * 0.54, w - 140);
    }, { width: 512, height: 512, roughness: 0.68 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_truck_armor) matByName.mat_truck_armor.color.set(p.body);
        if (matByName.mat_launcher_pod) matByName.mat_launcher_pod.color.set(p.pod);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_rocket_warhead) matByName.mat_rocket_warhead.color.set(p.warhead);
        if (matByName.mat_tactical_beacon) {
            matByName.mat_tactical_beacon.color.set(lx);
            setDayEmissive(matByName.mat_tactical_beacon, lx, 0.40);
            setNightEmissive(matByName.mat_tactical_beacon, lx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const axlesSpec = [
        { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW },
        { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW }
    ];
    if (is6x6) {
        axlesSpec.push({ z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW });
    }

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.12 * S, trunkSlopeDrop: 0, hoodLength: L.halfL - L.doorFrontZ, trunkLength: L.halfL + L.cabRearZ,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: axlesSpec
    });
    const lowerChassisMesh = markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matArmor));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const bedLen = L.halfL + L.cabRearZ - 0.06 * S;
    const bedDeck = makeMesh('rear_flatbed_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.08 * S, bedLen, 0.016 * S, 2, 2.5)), matDarkSteel);
    bedDeck.position.set(0, L.beltlineY + 0.03 * S, -L.halfL + bedLen * 0.5 + 0.02 * S);
    chassisPivot.add(bedDeck);

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.06, 0.24 * S, 0.26 * S, 0.024 * S, 2, 2.4)), matDarkSteel);
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, L.halfL + 0.04 * S);
    const grille = makeMesh('front_armored_grille', makeRecessedPanel(L.width * 0.58, 0.36 * S, 0.09 * S, 0.03 * S, 0.05 * S, 0.01 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.54 * S, L.halfL - 0.01 * S);
    const bullBarTop = makeMesh('bullbar_rail', makeRoundedBox(L.width * 0.72, 0.06 * S, 0.07 * S, 0.015 * S, 1, 2.4), matDarkSteel);
    bullBarTop.position.set(0, L.groundClearance + 0.62 * S, L.halfL + 0.15 * S);
    const winchDrum = makeMesh('front_winch', makeRoundedBox(0.46 * S, 0.18 * S, 0.18 * S, 0.025 * S, 2, 2.4), matTrim);
    winchDrum.position.set(0, L.groundClearance + 0.26 * S, L.halfL + 0.10 * S);
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.04, 0.22 * S, 0.22 * S, 0.02 * S, 2, 2.4)), matDarkSteel);
    rearBumper.position.set(0, L.groundClearance + 0.14 * S, -L.halfL - 0.02 * S);
    chassisPivot.add(frontBumper, grille, bullBarTop, winchDrum, rearBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bullbar_post_${tag}`, [sgn * 0.56 * S, L.groundClearance + 0.20 * S, L.halfL + 0.14 * S], [sgn * 0.56 * S, L.groundClearance + 0.62 * S, L.halfL + 0.14 * S], 0.032 * S, matDarkSteel, { parent: chassisPivot });
        const shackle = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.09 * S, 0.11 * S, 0.10 * S, 0.018 * S, 1, 2.4), matCaliper);
        shackle.position.set(sgn * 0.68 * S, L.groundClearance + 0.12 * S, L.halfL + 0.17 * S);
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.18 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.78 * S, L.groundClearance + 0.50 * S, L.halfL - 0.008 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.21 * S, 0.11 * S, 0.026 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.50 * S, L.halfL + 0.018 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.14 * S, 0.07 * S, 0.02 * S, 0.03 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.76 * S, L.groundClearance + 0.34 * S, -L.halfL + 0.008 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.76 * S, L.groundClearance + 0.34 * S, -L.halfL - 0.016 * S);
        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(L.tireW * 1.05, 0.32 * S, 0.03 * S, 0.006 * S, 1, 2.4), matTrim);
        mudflap.position.set(sgn * L.trackHalfW, L.groundClearance + 0.04 * S, L.rearAxleZ - L.rWheel - 0.10 * S);
        chassisPivot.add(shackle, hlBezel, hlLens, tlBezel, tlLens, mudflap);
    }

    const gh = buildVehicleGreenhouse('truck_cab_gh', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.47, roofHalfW: L.width * 0.43,
        frontBotZ: L.doorFrontZ, frontTopZ: L.doorFrontZ - 0.16 * S,
        rearBotZ: L.cabRearZ, rearTopZ: L.cabRearZ + 0.04 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matArmor, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matArmor, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matArmor, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S, hudColor: lightHex
    }, { trim: matTrim });

    const cabHatch = makeMesh('cab_roof_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.08 * S, 0.56 * S, 0.018 * S, 2, 2.4)), matDarkSteel);
    cabHatch.position.set(0.32 * S, L.roofY + 0.05 * S, (L.doorFrontZ + L.cabRearZ) * 0.5);
    const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(0.56 * S, 0.06 * S, 0.18 * S, 0.014 * S, 1, 2.4), matTrim);
    beaconBase.position.set(-0.24 * S, L.roofY + 0.04 * S, L.doorFrontZ - 0.28 * S);
    const beaconLens = makeMesh('roof_beacon_lens', makeRoundedBox(0.46 * S, 0.085 * S, 0.13 * S, 0.018 * S, 1, 2.4), matBeacon, false);
    beaconLens.position.set(-0.24 * S, L.roofY + 0.10 * S, L.doorFrontZ - 0.28 * S);
    const visorBrow = makeMesh('cab_armored_brow', makeRoundedBox(L.width * 0.88, 0.07 * S, 0.22 * S, 0.014 * S, 1, 2.4), matDarkSteel);
    visorBrow.rotation.x = 0.22;
    visorBrow.position.set(0, L.roofY - 0.04 * S, L.doorFrontZ - 0.04 * S);
    chassisPivot.add(cabHatch, beaconBase, beaconLens, visorBrow);

    mountSurfaceDecal('roof_id_decal', gh.roofMesh, matRoofDecal, [0.46 * S, 0.46 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [-0.26 * S, 0.14 * S], parent: chassisPivot
    });

    const rTank = 0.22 * S;
    const fuelTankGeo = makeLatheProfile([[0, -0.34 * S], [rTank, -0.32 * S], [rTank, 0.32 * S], [0, 0.34 * S]], 12);
    fuelTankGeo.rotateX(Math.PI * 0.5);
    const fuelTank = makeMesh('side_fuel_tank_l', fuelTankGeo, matDarkSteel);
    fuelTank.position.set(L.width * 0.47, L.groundClearance + 0.28 * S, L.doorRearZ - 0.12 * S);
    fuelTankGeo.dispose();

    const exhaustGeo = makeLatheProfile([[0, 0], [0.068 * S, 0.01 * S], [0.068 * S, 1.24 * S], [0.082 * S, 1.32 * S], [0, 1.34 * S]], 10);
    const exhaustStack = makeMesh('exhaust_stack_r', exhaustGeo, matDarkSteel);
    exhaustStack.position.set(-L.width * 0.49, L.beltlineY - 0.26 * S, L.cabRearZ - 0.06 * S);
    exhaustGeo.dispose();

    const jerryRack = makeMesh('side_jerrycans_r', makeRecessedPanel(0.16 * S, 0.42 * S, 0.52 * S, 0.025 * S, 0.04 * S, 0.01 * S, { upAxis: '-x' }), matPod);
    jerryRack.position.set(-L.width * 0.50, L.groundClearance + 0.36 * S, L.doorRearZ - 0.18 * S);

    const antBase = makeMesh('radio_antenna_base', makeRoundedBox(0.10 * S, 0.12 * S, 0.10 * S, 0.016 * S, 1, 2.4), matTrim);
    antBase.position.set(L.width * 0.44, L.beltlineY + 0.08 * S, L.cabRearZ - 0.08 * S);
    makeStrutBetween('radio_antenna_whip', [L.width * 0.44, L.beltlineY + 0.12 * S, L.cabRearZ - 0.08 * S], [L.width * 0.52, L.roofY + 0.88 * S, L.cabRearZ - 0.24 * S], [0.016 * S, 0.006 * S], matDarkSteel, { parent: chassisPivot });

    const rDish = 0.24 * S;
    const dishGeo = makeLatheProfile([[0, 0], [rDish * 0.55, 0.03 * S], [rDish, 0.11 * S], [rDish * 0.96, 0.13 * S], [0, 0.03 * S]], 14);
    dishGeo.rotateX(Math.PI * 0.36);
    const radarDish = makeMesh('cab_radar_dish_r', dishGeo, matDarkSteel);
    radarDish.position.set(-L.width * 0.32, L.roofY + 0.24 * S, L.cabRearZ + 0.18 * S);
    makeStrutBetween('cab_radar_mast_r', [-L.width * 0.32, L.roofY, L.cabRearZ + 0.18 * S], [-L.width * 0.32, L.roofY + 0.22 * S, L.cabRearZ + 0.18 * S], 0.028 * S, matTrim, { parent: chassisPivot });
    dishGeo.dispose();

    chassisPivot.add(fuelTank, exhaustStack, jerryRack, antBase, radarDish);

    const turret = buildElevatedTurret(chassisPivot, {
        scale: S, baseY: L.beltlineY + 0.06 * S, turretZ: L.turretZ,
        driverSeatTopY: L.roofY - 0.16 * S, seatHeadrestTopY: L.roofY - 0.10 * S,
        cockpitRoofY: L.roofY, driverSeatZ: (L.doorFrontZ + L.doorRearZ) * 0.5,
        barrelOffsetZ: 0.06 * S, trunnionHeight: 0.44 * S, cradleHalfW: 0.62 * S, recoilStroke: 0.14 * S
    }, { frame: matDarkSteel, trim: matTrim, armor: matArmor });

    const podW = Math.min(1.12 * S, turret.cradleInnerHalfW * 1.88);
    const launcherElevOffset = makeOffsetGroup(turret.recoilPivot, 'launcher_elev_offset', { rot: [-L.elevRad, 0, 0], pos: [0, 0.16 * S, 0] });

    const launcherPod = markNamedPart(makeMesh('rocket_launcher_pod', bakeConvexEdgeHighlight(makeRoundedBox(podW, L.podH, L.podLen, 0.045 * S, 2, 2.3)), matPod));
    launcherElevOffset.add(launcherPod);

    const podRearLouver = makeMesh('pod_blast_deflector', makeRecessedPanel(podW * 0.86, L.podH * 0.76, 0.09 * S, 0.03 * S, 0.05 * S, 0.01 * S), matDarkSteel);
    podRearLouver.rotation.y = Math.PI;
    podRearLouver.position.set(0, 0, -L.podLen * 0.5 - 0.01 * S);

    const podFrontPlate = makeMesh('pod_muzzle_frame', makeRecessedPanel(podW * 0.90, L.podH * 0.82, 0.08 * S, 0.035 * S, 0.045 * S, 0.01 * S), matDarkSteel);
    podFrontPlate.position.set(0, 0, L.podLen * 0.5 - 0.01 * S);

    const opticPod = makeMesh('pod_targeting_optic', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.18 * S, 0.34 * S, 0.022 * S, 2, 2.4)), matDarkSteel);
    opticPod.position.set(podW * 0.28, L.podH * 0.5 + 0.08 * S, L.podLen * 0.26);
    const opticLens = makeMesh('pod_optic_lens', makeRoundedBox(0.16 * S, 0.10 * S, 0.04 * S, 0.01 * S, 1, 2.4), matBeacon, false);
    opticLens.position.set(podW * 0.28, L.podH * 0.5 + 0.08 * S, L.podLen * 0.26 + 0.165 * S);

    const topRail = makeMesh('pod_top_rack', makeRoundedBox(podW * 0.78, 0.06 * S, L.podLen * 0.64, 0.014 * S, 1, 2.4), matTrim);
    topRail.position.set(-podW * 0.06, L.podH * 0.5 + 0.025 * S, -0.14 * S);
    launcherElevOffset.add(podRearLouver, podFrontPlate, opticPod, opticLens, topRail);

    const rTube = 0.088 * S;
    const tubeGeo = makeLatheProfile([[0, 0], [rTube, 0.01 * S], [rTube, 0.24 * S], [rTube * 0.84, 0.25 * S], [0, 0.22 * S]], 10);
    tubeGeo.rotateX(Math.PI * 0.5);
    const warheadGeo = makeLatheProfile([[0, 0], [rTube * 0.72, 0.02 * S], [rTube * 0.68, 0.10 * S], [rTube * 0.36, 0.19 * S], [0, 0.25 * S]], 8);
    warheadGeo.rotateX(Math.PI * 0.5);

    const cols = 4;
    const rows = 3;
    const colSpan = podW * 0.70;
    const rowSpan = L.podH * 0.56;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const tx = -colSpan * 0.5 + (cols > 1 ? (c / (cols - 1)) * colSpan : 0);
            const ty = -rowSpan * 0.5 + (rows > 1 ? (r / (rows - 1)) * rowSpan : 0);
            const tube = makeMesh(`rocket_tube_${r}_${c}`, tubeGeo, matDarkSteel);
            tube.position.set(tx, ty, L.podLen * 0.5 - 0.08 * S);
            const warhead = makeMesh(`rocket_warhead_${r}_${c}`, warheadGeo, matWarhead);
            warhead.position.set(tx, ty, L.podLen * 0.5 + 0.06 * S);
            launcherElevOffset.add(tube, warhead);
        }
    }
    tubeGeo.dispose();
    warheadGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideRib = makeMesh(`pod_side_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, L.podH * 0.62, L.podLen * 0.86, 0.016 * S, 1, 2.4)), matArmor);
        sideRib.position.set(sgn * (podW * 0.5 + 0.015 * S), 0, 0);
        launcherElevOffset.add(sideRib);

        mountSurfaceDecal(`pod_livery_${tag}`, sideRib, matPodDecal, [L.podLen * 0.64, L.podH * 0.48], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, parent: launcherElevOffset
        });

        buildTelescopingPiston(
            `elev_piston_${tag}`,
            turret.turretYaw, [sgn * 0.44 * S, 0.14 * S, 0.44 * S],
            launcherElevOffset, [sgn * 0.44 * S, -L.podH * 0.42, 0.52 * S],
            [0.042 * S, 0.026 * S],
            { cylinder: matDarkSteel, rod: matChrome },
            { maxStrokeRatio: 2.2 }
        );
    }

    if (is6x6) {
        const jackDrop = openAmount * 0.34 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const outriggerHousing = makeMesh(`outrigger_box_${tag}`, makeRoundedBox(0.18 * S, 0.52 * S, 0.22 * S, 0.02 * S, 1, 2.4), matDarkSteel);
            outriggerHousing.position.set(sgn * (L.width * 0.46), L.groundClearance + 0.38 * S, -L.halfL + 0.18 * S);
            const outriggerLeg = makeMesh(`outrigger_leg_${tag}`, makeRoundedBox(0.11 * S, 0.44 * S, 0.12 * S, 0.014 * S, 1, 2.4), matChrome);
            outriggerLeg.position.set(sgn * (L.width * 0.46), L.groundClearance + 0.24 * S - jackDrop, -L.halfL + 0.18 * S);
            const outriggerPad = makeMesh(`outrigger_pad_${tag}`, makeRoundedBox(0.28 * S, 0.06 * S, 0.28 * S, 0.012 * S, 1, 2.4), matTrim);
            outriggerPad.position.set(sgn * (L.width * 0.46), Math.max(0.035 * S, L.groundClearance + 0.02 * S - jackDrop), -L.halfL + 0.18 * S);
            chassisPivot.add(outriggerHousing, outriggerLeg, outriggerPad);
        }
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.06 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleRows = [
        ['f', L.frontAxleZ, true],
        ...(is6x6 ? [['m', L.midAxleZ, false]] : []),
        ['r', L.rearAxleZ, false]
    ];
    for (const [axleTag, zPos, canSteer] of axleRows) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.056 * S, matDarkSteel, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.40 * S, L.groundClearance + 0.55 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', turret.recoilPivot, [0, 0.16 * S + Math.sin(L.elevRad) * (L.podLen * 0.54), Math.cos(L.elevRad) * (L.podLen * 0.54)], [-L.elevRad, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', chassisPivot, [0.32 * S, L.roofY + 0.10 * S, (L.doorFrontZ + L.cabRearZ) * 0.5], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(chassisPivot, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(launcherPod, { name: 'col_rocket_pod', type: 'box', parentNode: launcherElevOffset, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}