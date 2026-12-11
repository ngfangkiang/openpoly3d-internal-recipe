// Asset: rts_flak_truck | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tactical 4x4/6x6 armored RTS anti-air flak truck with openable cab doors, twin autocannon turret & spinning fire-control radar.

export const meta = {
    id: 'rts_flak_truck',
    name: 'RTS Flak Truck',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'aimable_turret'],
    sceneTags: ['rts', 'military', 'flak', 'anti_air', 'truck', 'vehicle', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'arctic_camo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.6, min: 4.2, max: 5.0, step: 0.2 },
        axleCount: { type: 'select', group: 'structure', default: '6x6', options: ['4x4', '6x6'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive 6x6 Flak', values: { colorway: 'olive_drab', accentColor: '', chassisLength: 4.6, axleCount: '6x6', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert 4x4 Scout', values: { colorway: 'desert_tan', accentColor: '', chassisLength: 4.2, axleCount: '4x4', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy 6x6 Open', values: { colorway: 'olive_drab', accentColor: '', chassisLength: 5.0, axleCount: '6x6', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Arctic Night Watch', values: { colorway: 'arctic_camo', accentColor: '#FF9E2C', chassisLength: 4.8, axleCount: '6x6', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rapid 4x4 Open', values: { colorway: 'desert_tan', accentColor: '#00E5FF', chassisLength: 4.4, axleCount: '4x4', openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_heavy_tank', 'rts_radar_truck', 'rts_aa_missile_battery', 'rts_supply_convoy_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildElevatedTurret,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_camo'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.2, 5.0, 4.6);
    const axleCount = pick(options.axleCount, ['4x4', '6x6'], '6x6');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);
    const is6x6 = axleCount === '6x6';

    setAppliedOptions({ colorway, accentColor, chassisLength, axleCount, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { body: '#4F5D43', armor: '#3E4A35', trim: '#25292E', rim: '#5A6354', crate: '#6E5A3E', light: '#FF9E2C', decal: '#EDE4C8' },
        desert_tan: { body: '#C4A87C', armor: '#A68B60', trim: '#2B2723', rim: '#8C7A5B', crate: '#6B533B', light: '#FF9E2C', decal: '#2C2620' },
        arctic_camo: { body: '#CBD4DC', armor: '#8A98A6', trim: '#222830', rim: '#6D7784', crate: '#4F5C69', light: '#00E5FF', decal: '#1E252D' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const lightHex = resolveHex(accentColor, pal.light);

    const halfL = chassisLength * 0.5 * S;
    const frontAxleZ = halfL - 0.74 * S;
    const rearAxleZ = -halfL + (is6x6 ? 0.62 : 0.78) * S;
    const midAxleZ = is6x6 ? rearAxleZ + 1.02 * S : rearAxleZ;
    const doorFrontZ = frontAxleZ - 0.56 * S;
    const doorRearZ = doorFrontZ - 0.90 * S;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL,
        width: 2.08 * S,
        halfW: 1.04 * S,
        groundClearance: 0.32 * S,
        beltlineY: 1.04 * S,
        roofY: 1.78 * S,
        bedY: 1.08 * S,
        rWheel: 0.44 * S,
        tireW: 0.34 * S,
        frontAxleZ,
        midAxleZ,
        rearAxleZ,
        trackHalfW: 0.88 * S,
        doorFrontZ,
        doorRearZ,
        doorBotY: 0.56 * S,
        bedFrontZ: doorRearZ - 0.16 * S,
        bedRearZ: -halfL + 0.06 * S,
        turretZ: -halfL * 0.52,
        barrelLen: 1.24 * S
    });

    const matBody = makeMat('mat_flak_body', 'primary_surface', {
        color: pal.body, roughness: 0.62, metalness: 0.14, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_flak_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.58, metalness: 0.20, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_flak_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matCrate = makeMat('mat_flak_crate', 'cloth_accent', {
        color: pal.crate, roughness: 0.78, metalness: 0.04, microKind: 'wood'
    });
    const matTire = makeMat('mat_flak_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_flak_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_flak_rotor', 'metal_hardware', {
        color: '#636B75', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_flak_caliper', 'metal_hardware', {
        color: '#B84A39', roughness: 0.34, metalness: 0.35, aoAxis: 'radial_x'
    });
    const matGunmetal = makeMat('mat_flak_gunmetal', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_flak_brass', 'metal_hardware', {
        color: '#C89B46', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_flak_glass', 'glass_clear', {
        color: '#7FB8C9', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_flak_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_flak_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matOptic = makeMat('mat_flak_optic', 'emissive_core', {
        color: '#00E5FF', roughness: 0.10, metalness: 0.10,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const decalStencil = makeCanvasDecal('mat_flak_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.decal;
        ctx.fillStyle = pal.decal;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.beginPath();
        ctx.arc(110, h * 0.5, 48, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(110, h * 0.5 - 64);
        ctx.lineTo(110, h * 0.5 + 64);
        ctx.moveTo(46, h * 0.5);
        ctx.lineTo(174, h * 0.5);
        ctx.stroke();
        ctx.font = 'bold 92px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('AA-04', 196, h * 0.42, w - 230);
        ctx.font = 'bold 40px monospace';
        ctx.fillText('FLAK DIV', 198, h * 0.72, w - 230);
    }, { width: 512, height: 256, roughness: 0.65, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_flak_body) matByName.mat_flak_body.color.set(p.body);
        if (matByName.mat_flak_armor) matByName.mat_flak_armor.color.set(p.armor);
        if (matByName.mat_flak_trim) matByName.mat_flak_trim.color.set(p.trim);
        if (matByName.mat_flak_rim) matByName.mat_flak_rim.color.set(p.rim);
        if (matByName.mat_flak_crate) matByName.mat_flak_crate.color.set(p.crate);
        if (matByName.mat_flak_light) {
            matByName.mat_flak_light.color.set(lx);
            setDayEmissive(matByName.mat_flak_light, lx, 0.28);
            setNightEmissive(matByName.mat_flak_light, lx, 1.55);
        }
        if (matByName.mat_flak_optic) {
            setDayEmissive(matByName.mat_flak_optic, lx, 0.35);
            setNightEmissive(matByName.mat_flak_optic, lx, 1.50);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const axlesSpec = is6x6
        ? [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
        : [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ];

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.06 * S,
        trunkSlopeDrop: 0.0,
        hoodLength: L.halfL - L.doorFrontZ,
        trunkLength: L.bedFrontZ - L.bedRearZ,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: axlesSpec
    });
    chassisPivot.add(markNamedPart(makeMesh('flak_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    // Armored hood plate & louvered front engine grille + heavy bullbar
    const hoodLen = Math.max(0.72 * S, L.halfL - L.doorFrontZ - 0.16 * S);
    const hoodPlate = makeMesh('hood_armor_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.72, 0.055 * S, hoodLen, 0.014 * S, 2, 2.5)), matArmor);
    hoodPlate.position.set(0, L.beltlineY + 0.012 * S, L.doorFrontZ + hoodLen * 0.5 + 0.04 * S);
    chassisPivot.add(hoodPlate);
    mountSurfaceDecal('decal_hood_stencil', hoodPlate, decalStencil, [0.84 * S, 0.42 * S], { face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const frontBumper = makeMesh('front_bullbar', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.04, 0.24 * S, 0.22 * S, 0.022 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, L.halfL + 0.04 * S);
    const frontGrille = makeMesh('front_armored_grille', makeRecessedPanel(L.width * 0.58, 0.34 * S, 0.09 * S, 0.032 * S, 0.05 * S, 0.008 * S), matGunmetal);
    frontGrille.position.set(0, L.groundClearance + 0.46 * S, L.halfL - 0.005 * S);
    const winchDrum = makeMesh('front_winch_drum', makeLatheProfile([[0, -0.22 * S], [0.095 * S, -0.22 * S], [0.095 * S, 0.22 * S], [0, 0.22 * S]], 12), matGunmetal);
    winchDrum.rotation.z = Math.PI * 0.5;
    winchDrum.position.set(0, L.groundClearance + 0.16 * S, L.halfL + 0.14 * S);
    chassisPivot.add(frontBumper, frontGrille, winchDrum);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const brushGuard = makeMesh(`brush_guard_${tag}`, makeRoundedBox(0.055 * S, 0.38 * S, 0.055 * S, 0.010 * S, 1, 2.4), matTrim);
        brushGuard.position.set(sgn * 0.46 * S, L.groundClearance + 0.42 * S, L.halfL + 0.11 * S);
        const towHook = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.07 * S, 0.08 * S, 0.10 * S, 0.015 * S, 1, 2.4), matGunmetal);
        towHook.position.set(sgn * 0.66 * S, L.groundClearance + 0.14 * S, L.halfL + 0.15 * S);
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, L.groundClearance + 0.48 * S, L.halfL - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.21 * S, 0.095 * S, 0.024 * S, 0.008 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.72 * S, L.groundClearance + 0.48 * S, L.halfL + 0.018 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.26 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.030 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.74 * S, L.groundClearance + 0.30 * S, -L.halfL + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.08 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.74 * S, L.groundClearance + 0.30 * S, -L.halfL - 0.018 * S);
        chassisPivot.add(brushGuard, towHook, hlBezel, hlLens, tlBezel, tlLens);
    }

    const rearBumper = makeMesh('rear_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.22 * S, 0.18 * S, 0.020 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.halfL - 0.02 * S);
    chassisPivot.add(rearBumper);

    // Armored Tactical Cab Greenhouse, Doors, Mirrors & LHD Interior
    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.halfW * 0.90,
        roofHalfW: L.halfW * 0.80,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.22 * S,
        rearBotZ: L.doorRearZ - 0.14 * S,
        rearTopZ: L.doorRearZ - 0.08 * S,
        roofThick: 0.09 * S,
        pillarRadius: 0.042 * S,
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
        buildVehicleSideMirror(side, door, { body: matArmor, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: L.doorRearZ + 0.34 * S,
        hudColor: lightHex
    }, { trim: matTrim });

    // Cab roof rack, sun visor, tactical strobe & asymmetric exhaust/antenna
    const cabVisor = makeMesh('cab_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.82, 0.06 * S, 0.20 * S, 0.012 * S, 2, 2.4)), matArmor);
    cabVisor.rotation.x = 0.22;
    cabVisor.position.set(0, L.roofY - 0.02 * S, L.doorFrontZ - 0.16 * S);
    const roofRack = makeMesh('cab_roof_rack', makeRecessedPanel(L.width * 0.72, 0.08 * S, 0.74 * S, 0.04 * S, 0.05 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    roofRack.position.set(0, L.roofY + 0.05 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.10 * S);
    const roofBeacon = makeMesh('cab_tactical_beacon', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.058 * S, 0.095 * S], [0.040 * S, 0.115 * S], [0, 0.115 * S]], 10), matLight, false);
    roofBeacon.position.set(0.50 * S, L.roofY + 0.02 * S, L.doorFrontZ - 0.34 * S);
    chassisPivot.add(cabVisor, roofRack, roofBeacon);

    // Asymmetric vertical muffler exhaust stack behind right (-X) cab corner
    const exhaustPipe = makeMesh('cab_exhaust_stack', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.42 * S], [0.082 * S, 0.46 * S], [0.082 * S, 0.96 * S], [0.052 * S, 1.00 * S], [0.052 * S, 1.24 * S], [0, 1.24 * S]], 10), matGunmetal);
    exhaustPipe.position.set(-L.halfW + 0.14 * S, L.groundClearance + 0.42 * S, L.doorRearZ - 0.20 * S);
    const exhaustClamp = makeMesh('cab_exhaust_clamp', makeRoundedBox(0.16 * S, 0.08 * S, 0.16 * S, 0.014 * S, 1, 2.4), matTrim);
    exhaustClamp.position.set(-L.halfW + 0.14 * S, L.beltlineY + 0.14 * S, L.doorRearZ - 0.20 * S);
    chassisPivot.add(exhaustPipe, exhaustClamp);

    // Asymmetric whip comms antenna on left (+X) front cab fender
    const antBase = makeMesh('comms_antenna_base', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.036 * S, 0.10 * S], [0, 0.10 * S]], 8), matTrim);
    antBase.position.set(L.halfW - 0.12 * S, L.beltlineY + 0.02 * S, L.doorFrontZ + 0.12 * S);
    const antWhip = makeMesh('comms_antenna_whip', makeLatheProfile([[0, 0], [0.014 * S, 0], [0.006 * S, 1.05 * S], [0, 1.05 * S]], 6), matGunmetal);
    antWhip.position.set(L.halfW - 0.12 * S, L.beltlineY + 0.10 * S, L.doorFrontZ + 0.12 * S);
    chassisPivot.add(antBase, antWhip);

    // Rear Armored Flatbed Deck, Side Skirts, Stowage Crates & Jerrycans
    const bedLen = L.bedFrontZ - L.bedRearZ;
    const bedCenterZ = (L.bedFrontZ + L.bedRearZ) * 0.5;
    const bedDeck = makeMesh('flatbed_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.10 * S, bedLen, 0.016 * S, 2, 2.5)), matArmor);
    bedDeck.position.set(0, L.bedY - 0.04 * S, bedCenterZ);
    chassisPivot.add(bedDeck);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`bed_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.28 * S, bedLen * 0.94, 0.014 * S, 2, 2.5)), matBody);
        skirt.position.set(sgn * (L.halfW - 0.05 * S), L.bedY + 0.12 * S, bedCenterZ);
        chassisPivot.add(skirt);
        mountSurfaceDecal(`decal_bed_skirt_${tag}`, skirt, decalStencil, [0.58 * S, 0.22 * S], { face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto' });

        // Stowed rear stabilizer outrigger jacks
        const jack = makeMesh(`stabilizer_jack_${tag}`, makeRoundedBox(0.14 * S, 0.36 * S, 0.16 * S, 0.016 * S, 1, 2.4), matTrim);
        jack.position.set(sgn * (L.halfW - 0.06 * S), L.groundClearance + 0.44 * S, L.bedRearZ + 0.16 * S);
        chassisPivot.add(jack);
    }

    // Asymmetric rear deck equipment: ammo crate on +X front bed, twin fuel jerrycans on -X front bed
    const ammoCrate = makeMesh('deck_ammo_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.32 * S, 0.42 * S, 0.018 * S, 2, 2.5)), matCrate);
    ammoCrate.position.set(0.58 * S, L.bedY + 0.16 * S, L.bedFrontZ - 0.28 * S);
    const crateStrap = makeMesh('deck_ammo_strap', makeRoundedBox(0.58 * S, 0.05 * S, 0.44 * S, 0.008 * S, 1, 2.4), matTrim);
    crateStrap.position.set(0.58 * S, L.bedY + 0.22 * S, L.bedFrontZ - 0.28 * S);
    chassisPivot.add(ammoCrate, crateStrap);

    for (let i = 0; i < 2; i++) {
        const jcan = makeMesh(`fuel_jerrycan_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.38 * S, 0.30 * S, 0.022 * S, 2, 2.4)), matArmor);
        jcan.position.set((-0.72 + i * 0.22) * S, L.bedY + 0.19 * S, L.bedFrontZ - 0.26 * S);
        chassisPivot.add(jcan);
    }

    if (is6x6) {
        for (const sgn of [-1, 1]) {
            const extraBox = makeMesh(`tandem_ammo_locker_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, 0.46 * S, 0.016 * S, 2, 2.4)), matCrate);
            extraBox.position.set(sgn * (L.halfW - 0.16 * S), L.bedY + 0.14 * S, L.bedRearZ + 0.32 * S);
            chassisPivot.add(extraBox);
        }
    }

    // Elevated Twin-Barrel Anti-Air Flak Turret (Zero self-shot clip over cab)
    const turret = buildElevatedTurret(chassisPivot, {
        scale: S,
        baseY: L.bedY,
        turretZ: L.turretZ,
        cockpitRoofY: L.roofY,
        frontDeckY: L.bedY,
        driverSeatZ: L.doorRearZ + 0.34 * S,
        barrelOffsetZ: 0.16 * S,
        trunnionHeight: 0.36 * S,
        cradleHalfW: 0.32 * S,
        recoilStroke: 0.18 * S
    }, { frame: matGunmetal, trim: matTrim, armor: matArmor });

    // Turret armored bustle counterweight & side cheek shields
    const bustle = makeMesh('turret_bustle', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.34 * S, 0.56 * S, 0.024 * S, 2, 2.4)), matArmor);
    bustle.position.set(0, 0.22 * S, -0.44 * S);
    turret.turretYaw.add(bustle);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shield = makeMesh(`turret_shield_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.50 * S, 0.64 * S, 0.014 * S, 2, 2.4)), matBody);
        shield.position.set(sgn * (turret.cradleInnerHalfW + 0.12 * S), 0.34 * S, 0.02 * S);
        shield.rotation.y = sgn * -0.14;
        turret.turretYaw.add(shield);
    }

    // Asymmetric gunner targeting optic pod on left (+X) side of turret
    const opticPod = makeMesh('turret_optic_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.22 * S, 0.28 * S, 0.018 * S, 2, 2.4)), matTrim);
    opticPod.position.set(turret.cradleInnerHalfW + 0.22 * S, 0.44 * S, 0.06 * S);
    const opticLens = makeMesh('turret_optic_lens', makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.04 * S], [0, 0.04 * S]], 10), matOptic, false);
    opticLens.rotation.x = Math.PI * 0.5;
    opticLens.position.set(turret.cradleInnerHalfW + 0.22 * S, 0.44 * S, 0.20 * S);
    turret.turretYaw.add(opticPod, opticLens);

    // Spinning fire-control radar mast on right-rear (-X) of turret bustle
    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', turret.turretYaw, [-0.26 * S, 0.38 * S, -0.48 * S], {
        role: 'radar_spin', axes: ['y'], limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 22, spinAxis: 'y' }
    }));
    const radarPed = makeMesh('radar_mast', makeLatheProfile([[0, -0.02 * S], [0.065 * S, -0.02 * S], [0.045 * S, 0.28 * S], [0, 0.28 * S]], 10), matGunmetal);
    const radarBar = makeMesh('radar_array_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.15 * S, 0.08 * S, 0.016 * S, 2, 2.5)), matArmor);
    radarBar.position.set(0, 0.32 * S, 0);
    const radarFace = makeMesh('radar_array_emitter', makeRecessedPanel(0.58 * S, 0.10 * S, 0.04 * S, 0.015 * S, 0.02 * S, 0.005 * S), matTrim);
    radarFace.position.set(0, 0.32 * S, 0.036 * S);
    radarPivot.add(radarPed, radarBar, radarFace);

    // Twin Autocannon Receiver, Top-Fed Drum Magazines & Sight Rail on barrelPitch
    const recW = Math.min(0.46 * S, turret.cradleInnerHalfW * 1.82);
    const receiver = makeMesh('flak_receiver_block', bakeConvexEdgeHighlight(makeRoundedBox(recW, 0.28 * S, 0.72 * S, 0.020 * S, 2, 2.5)), matGunmetal);
    receiver.position.set(0, 0, -0.04 * S);
    const topRail = makeMesh('flak_top_rail', makeRoundedBox(recW * 0.56, 0.055 * S, 0.56 * S, 0.010 * S, 1, 2.4), matTrim);
    topRail.position.set(0, 0.16 * S, -0.04 * S);
    turret.barrelPitch.add(receiver, topRail);

    const drumGeo = makeLatheProfile([[0, -0.065 * S], [0.135 * S, -0.065 * S], [0.135 * S, 0.065 * S], [0, 0.065 * S]], 14);
    for (const sgn of [-1, 1]) {
        const drum = makeMesh(`flak_ammo_drum_${sgn > 0 ? 'l' : 'r'}`, drumGeo, matBrass);
        drum.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        drum.position.set(sgn * (recW * 0.34), 0.24 * S, -0.16 * S);
        turret.barrelPitch.add(drum);
    }
    drumGeo.dispose();

    // Twin Flak Barrels with Cooling Jackets & Flared Flash Suppressors on recoilPivot
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [0.058 * S, 0],
        [0.058 * S, 0.34 * S],
        [0.042 * S, 0.38 * S],
        [0.036 * S, 1.06 * S],
        [0.048 * S, 1.08 * S],
        [0.062 * S, 1.24 * S],
        [0.040 * S, 1.24 * S],
        [0, 1.22 * S]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelOffsetX = recW * 0.27;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const barrel = makeMesh(`flak_barrel_${tag}`, barrelGeo, matGunmetal);
        barrel.position.set(sgn * barrelOffsetX, 0.01 * S, 0.14 * S);
        const jacketRing = makeMesh(`flak_cooling_ring_${tag}`, makeRoundedBox(0.11 * S, 0.11 * S, 0.07 * S, 0.012 * S, 1, 2.4), matTrim);
        jacketRing.position.set(sgn * barrelOffsetX, 0.01 * S, 0.42 * S);
        turret.recoilPivot.add(barrel, jacketRing);
    }
    barrelGeo.dispose();

    // Heavy-Duty Axles, Fender Flares & 4x4 / 6x6 Off-Road Wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.06 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const wheelAxles = is6x6
        ? [['f', L.frontAxleZ, true], ['m', L.midAxleZ, false], ['r', L.rearAxleZ, false]]
        : [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]];

    for (const [axleTag, zPos, canSteer] of wheelAxles) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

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

    // Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.36 * S, L.doorRearZ + 0.34 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', turret.recoilPivot, [0, 0.01 * S, L.barrelLen + 0.14 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('cargo_slot_1', chassisPivot, [0.58 * S, L.bedY + 0.32 * S, L.bedFrontZ - 0.28 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_flak_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turret.turretYaw, { name: 'col_flak_turret', type: 'box', parentNode: turret.turretYaw, layer: 'vehicle' });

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