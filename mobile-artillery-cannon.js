// Asset: mobile_artillery_cannon | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | 6x6/4x4 Self-Propelled Howitzer
// Single-root chassis_pivot -> steered/driven wheels, armored doors, elevated turret, recoil barrel & hydraulic spades

export const meta = {
    id: 'mobile_artillery_cannon',
    name: 'Mobile Artillery Cannon',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'aimable_turret', 'recoil_cannon'],
    sceneTags: ['vehicle', 'military', 'artillery', 'cannon', 'truck', 'tactical', 'heavy_armor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_camo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 2.95, min: 2.35, max: 3.55, step: 0.2 },
        axleCount: { type: 'select', group: 'structure', default: '6x6', options: ['4x4', '6x6'] },
        hasStabilizerSpades: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: '6x6 Olive Howitzer',
            values: { colorway: 'olive_drab', accentColor: '', barrelLength: 2.95, axleCount: '6x6', hasStabilizerSpades: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: '4x4 Light Desert',
            values: { colorway: 'desert_sand', accentColor: '', barrelLength: 2.35, axleCount: '4x4', hasStabilizerSpades: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: '6x6 Deployed Siege',
            values: { colorway: 'olive_drab', accentColor: '', barrelLength: 3.55, axleCount: '6x6', hasStabilizerSpades: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Arctic Night Ops',
            values: { colorway: 'arctic_camo', accentColor: '#FF9E2C', barrelLength: 3.15, axleCount: '6x6', hasStabilizerSpades: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: '4x4 Long-Range Deployed',
            values: { colorway: 'desert_sand', accentColor: '#00E5FF', barrelLength: 3.35, axleCount: '4x4', hasStabilizerSpades: true, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['armored_ammo_carrier', 'tactical_radar_truck', 'field_artillery_shell', 'sandbag_artillery_emplacement'],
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

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_camo'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 2.35, 3.55, 2.95);
    const axleCount = pick(options.axleCount, ['4x4', '6x6'], '6x6');
    const hasStabilizerSpades = options.hasStabilizerSpades !== undefined ? Boolean(options.hasStabilizerSpades) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, axleCount, hasStabilizerSpades, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { body: '#566446', secondary: '#3E4834', trim: '#25292E', steel: '#464E58', rim: '#4B563E', accent: '#FF9E2C', decalBg: '#3D4732', decalInk: '#EFE8D0' },
        desert_sand: { body: '#C6AC80', secondary: '#A58B61', trim: '#2E2A25', steel: '#4F4C48', rim: '#9C835B', accent: '#FF9E2C', decalBg: '#997E56', decalInk: '#26211B' },
        arctic_camo: { body: '#DCE3E8', secondary: '#9AA7B2', trim: '#242A32', steel: '#4B5562', rim: '#8C9AA6', accent: '#00E5FF', decalBg: '#83919E', decalInk: '#1A2028' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const accentHex = resolveHex(accentColor, pal.accent);

    const is6x6 = axleCount === '6x6';
    const baseLen = is6x6 ? 5.10 : 4.45;
    const fAxle = is6x6 ? 1.72 : 1.46;
    const mAxle = -0.62;
    const rAxle = is6x6 ? -1.82 : -1.36;
    const dFront = fAxle - 0.62;
    const dRear = dFront - 0.86;

    const L = strictLayout({
        S,
        is6x6,
        hasStabilizerSpades,
        length: baseLen * S,
        width: 2.16 * S,
        groundClearance: 0.34 * S,
        beltlineY: 1.18 * S,
        roofY: 1.98 * S,
        rWheel: 0.48 * S,
        tireW: 0.34 * S,
        trackHalfW: 0.94 * S,
        frontAxleZ: fAxle * S,
        midAxleZ: mAxle * S,
        rearAxleZ: rAxle * S,
        doorFrontZ: dFront * S,
        doorRearZ: dRear * S,
        doorBotY: 0.50 * S,
        turretZ: (is6x6 ? -1.16 : -1.00) * S,
        barrelLen: barrelLength * S,
        rBarrelBase: 0.135 * S,
        rBarrelTip: 0.088 * S,
        recoilStroke: 0.32 * S
    });

    const matBody = makeMat('mat_arty_body', 'primary_surface', { color: pal.body, roughness: 0.56, metalness: 0.12, microKind: 'panel_lines' });
    const matSecondary = makeMat('mat_arty_secondary', 'secondary_trim', { color: pal.secondary, roughness: 0.64, metalness: 0.14, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_arty_trim', 'secondary_trim', { color: pal.trim, roughness: 0.74, metalness: 0.18, microKind: 'knurled_grip' });
    const matTire = makeMat('mat_arty_tire', 'secondary_trim', { color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_arty_rim', 'metal_hardware', { color: pal.rim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_arty_rotor', 'metal_hardware', { color: '#636A74', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_arty_caliper', 'metal_hardware', { color: '#B84A39', roughness: 0.30, metalness: 0.42, aoAxis: 'radial_x' });
    const matSteel = makeMat('mat_arty_steel', 'metal_hardware', { color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matChrome = makeMat('mat_arty_chrome', 'metal_hardware', { color: '#CFD8E2', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matBrass = makeMat('mat_arty_brass', 'metal_hardware', { color: '#C89B42', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_arty_glass', 'glass_clear', { color: '#7BB6CC', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_arty_headlight', 'emissive_core', {
        color: '#FFF2CC', roughness: 0.12, metalness: 0.06,
        emissive: '#FFF2CC', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF2CC', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF2CC', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_arty_taillight', 'emissive_core', {
        color: '#FF323C', roughness: 0.14, metalness: 0.06,
        emissive: '#FF323C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF323C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF323C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matOptic = makeMat('mat_arty_optic', 'emissive_core', {
        color: accentHex, roughness: 0.12, metalness: 0.10,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.30, nightEmissive: accentHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matDoorDecal = makeCanvasDecal('mat_arty_door_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.decalInk;
        ctx.fillStyle = pal.decalInk;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 58);
        ctx.lineTo(w * 0.68, 128);
        ctx.lineTo(w * 0.5, 108);
        ctx.lineTo(w * 0.32, 128);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 64px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTY-04', w * 0.5, h * 0.68, w - 76);
        ctx.font = 'bold 28px monospace';
        ctx.fillText('155MM SPH', w * 0.5, h * 0.85, w - 84);
    }, { width: 512, height: 320, roughness: 0.65, metalness: 0.05 });

    const matHazardDecal = makeCanvasDecal('mat_arty_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#20242A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E0A82E';
        for (let i = -h; i < w + h; i += 64) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 30, 0);
            ctx.lineTo(i - h + 30, h);
            ctx.lineTo(i - h, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(w * 0.24, h * 0.16, w * 0.52, h * 0.68);
        ctx.fillStyle = '#F2EFE6';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BLAST ZONE', w * 0.5, h * 0.52, w * 0.46);
    }, { width: 512, height: 128, roughness: 0.68, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_arty_body) matByName.mat_arty_body.color.set(p.body);
        if (matByName.mat_arty_secondary) matByName.mat_arty_secondary.color.set(p.secondary);
        if (matByName.mat_arty_rim) matByName.mat_arty_rim.color.set(p.rim);
        if (matByName.mat_arty_steel) matByName.mat_arty_steel.color.set(p.steel);
        if (matByName.mat_arty_optic) {
            matByName.mat_arty_optic.color.set(ax);
            setDayEmissive(matByName.mat_arty_optic, ax, 0.30);
            setNightEmissive(matByName.mat_arty_optic, ax, 1.50);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const axlesList = L.is6x6
        ? [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW },
            { z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW }
        ]
        : [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW }
        ];

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.16 * S,
        trunkSlopeDrop: 0.02 * S,
        hoodLength: (L.length * 0.5 - L.doorFrontZ) * 0.92,
        trunkLength: 0.22 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: axlesList
    });
    const lowerChassis = markNamedPart(makeMesh('arty_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.24 * S, 0.28 * S, 0.024 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.02 * S);
    const frontGrille = makeMesh('front_armored_grille', makeRecessedPanel(L.width * 0.58, 0.34 * S, 0.09 * S, 0.028 * S, 0.048 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.44 * S, L.length * 0.5 - 0.01 * S);
    const rearBumper = makeMesh('rear_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.24 * S, 0.22 * S, 0.020 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.length * 0.5 - 0.02 * S);
    chassisPivot.add(frontBumper, frontGrille, rearBumper);

    mountSurfaceDecal('rear_hazard_plate', rearBumper, matHazardDecal, [0.96 * S, 0.18 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const towHook = makeMesh(`front_tow_shackle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.12 * S, 0.16 * S, 0.016 * S, 2, 2.4)), matSteel);
        towHook.position.set(sgn * 0.62 * S, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.16 * S);

        const hlHousing = makeMesh(`headlight_housing_${tag}`, makeRecessedPanel(0.28 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlHousing.position.set(sgn * 0.78 * S, L.groundClearance + 0.44 * S, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.09 * S, 0.026 * S, 0.009 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.44 * S, L.length * 0.5 + 0.018 * S);

        const tlHousing = makeMesh(`taillight_housing_${tag}`, makeRecessedPanel(0.24 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.030 * S, 0.007 * S), matTrim);
        tlHousing.rotation.y = Math.PI;
        tlHousing.position.set(sgn * 0.80 * S, L.beltlineY - 0.18 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.17 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.80 * S, L.beltlineY - 0.18 * S, -L.length * 0.5 - 0.016 * S);
        chassisPivot.add(towHook, hlHousing, hlLens, tlHousing, tlLens);
    }

    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.47,
        roofHalfW: L.width * 0.41,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.24 * S,
        rearBotZ: L.doorRearZ - 0.06 * S,
        rearTopZ: L.doorRearZ - 0.02 * S,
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
            bodyHalfW: L.width * 0.5,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`door_stencil_${side}`, door.outerPanel, matDoorDecal, [0.56 * S, 0.34 * S], {
            face: side === 'l' ? '+x' : '-x',
            surfaceOffset: 0.005,
            conformToSurface: 'auto'
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: L.doorRearZ + 0.36 * S,
        hudColor: accentHex
    }, { trim: matTrim, hardware: matSteel });

    const roofRack = makeMesh('cab_roof_armor_rack', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.72, 0.08 * S, 0.56 * S, 0.014 * S, 2, 2.5)), matSecondary);
    roofRack.position.set(0, L.roofY + 0.045 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S);
    const roofBeaconBase = makeMesh('cab_beacon_base', makeRoundedBox(0.14 * S, 0.05 * S, 0.14 * S, 0.012 * S, 2, 2.4), matTrim);
    roofBeaconBase.position.set(0.46 * S, L.roofY + 0.10 * S, L.doorFrontZ - 0.34 * S);
    const roofBeaconLens = makeMesh('cab_beacon_lens', makeRoundedBox(0.10 * S, 0.09 * S, 0.10 * S, 0.022 * S, 2, 2.4), matOptic, false);
    roofBeaconLens.position.set(0.46 * S, L.roofY + 0.16 * S, L.doorFrontZ - 0.34 * S);
    chassisPivot.add(roofRack, roofBeaconBase, roofBeaconLens);

    const rearDeckLen = (L.doorRearZ - 0.12 * S) - (-L.length * 0.5 + 0.12 * S);
    const rearDeckCenterZ = ((L.doorRearZ - 0.12 * S) + (-L.length * 0.5 + 0.12 * S)) * 0.5;
    const gunDeckPlate = makeMesh('rear_gun_deck_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.09 * S, rearDeckLen, 0.018 * S, 2, 2.5)), matSecondary);
    gunDeckPlate.position.set(0, L.beltlineY + 0.035 * S, rearDeckCenterZ);
    chassisPivot.add(gunDeckPlate);

    const exhaustPipeGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.92 * S], [0.078 * S, 0.96 * S], [0.052 * S, 1.04 * S], [0, 1.04 * S]], 10);
    const exhaustStack = makeMesh('side_exhaust_stack_l', exhaustPipeGeo, matSteel);
    exhaustStack.position.set(L.width * 0.5 + 0.04 * S, L.beltlineY - 0.10 * S, L.doorRearZ - 0.16 * S);
    const exhaustShield = makeMesh('side_exhaust_heatshield_l', makeRoundedBox(0.08 * S, 0.64 * S, 0.18 * S, 0.014 * S, 2, 2.4), matTrim);
    exhaustShield.position.set(L.width * 0.5 + 0.075 * S, L.beltlineY + 0.32 * S, L.doorRearZ - 0.16 * S);
    exhaustPipeGeo.dispose();

    const sideStowBox = makeMesh('side_stowage_crate_r', makeRecessedPanel(0.24 * S, 0.42 * S, 0.72 * S, 0.032 * S, 0.036 * S, 0.010 * S, { upAxis: '-x' }), matSecondary);
    sideStowBox.position.set(-L.width * 0.5 - 0.08 * S, L.beltlineY - 0.24 * S, L.doorRearZ - 0.48 * S);
    const fuelDrumGeo = makeLatheProfile([[0, 0], [0.14 * S, 0], [0.15 * S, 0.04 * S], [0.15 * S, 0.52 * S], [0.14 * S, 0.56 * S], [0, 0.56 * S]], 12);
    fuelDrumGeo.rotateX(Math.PI * 0.5);
    const fuelDrum = makeMesh('side_fuel_drum_r', fuelDrumGeo, matTrim);
    fuelDrum.position.set(-L.width * 0.5 - 0.06 * S, L.groundClearance + 0.34 * S, L.doorFrontZ - 0.42 * S);
    fuelDrumGeo.dispose();
    chassisPivot.add(exhaustStack, exhaustShield, sideStowBox, fuelDrum);

    const turret = buildElevatedTurret(chassisPivot, {
        scale: S,
        baseY: L.beltlineY + 0.07 * S,
        turretZ: L.turretZ,
        cockpitRoofY: L.roofY + 0.08 * S,
        driverSeatTopY: L.roofY - 0.14 * S,
        driverSeatZ: L.doorRearZ + 0.36 * S,
        frontDeckY: L.beltlineY + 0.08 * S,
        barrelOffsetZ: 0.18 * S,
        trunnionHeight: 0.48 * S,
        cradleHalfW: 0.30 * S,
        recoilStroke: L.recoilStroke
    }, { frame: matSteel, trim: matTrim, armor: matBody });

    const turretHull = markNamedPart(makeMesh('turret_armored_bustle', bakeConvexEdgeHighlight(makeRoundedBox(1.48 * S, 0.62 * S, 1.38 * S, 0.042 * S, 2, 2.5, 0.88)), matBody));
    turretHull.position.set(0, 0.34 * S, -0.34 * S);
    const bustleRearLouver = makeMesh('turret_rear_louver', makeRecessedPanel(0.96 * S, 0.32 * S, 0.09 * S, 0.028 * S, 0.042 * S, 0.008 * S), matTrim);
    bustleRearLouver.rotation.y = Math.PI;
    bustleRearLouver.position.set(0, 0.34 * S, -1.03 * S);
    turret.turretYaw.add(turretHull, bustleRearLouver);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheekArmor = makeMesh(`turret_cheek_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.52 * S, 0.86 * S, 0.026 * S, 2, 2.4)), matSecondary);
        cheekArmor.position.set(sgn * 0.68 * S, 0.32 * S, 0.04 * S);
        const ammoRack = makeMesh(`turret_ammo_rack_${tag}`, makeRecessedPanel(0.14 * S, 0.34 * S, 0.66 * S, 0.024 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        ammoRack.position.set(sgn * 0.78 * S, 0.36 * S, -0.44 * S);
        turret.turretYaw.add(cheekArmor, ammoRack);
    }

    const opticPod = makeMesh('turret_fire_control_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.28 * S, 0.36 * S, 0.024 * S, 2, 2.4)), matTrim);
    opticPod.position.set(0.56 * S, 0.76 * S, -0.08 * S);
    const opticLens = makeMesh('turret_fire_control_lens', makeRoundedBox(0.16 * S, 0.14 * S, 0.04 * S, 0.012 * S, 1, 2.6), matOptic, false);
    opticLens.position.set(0.56 * S, 0.76 * S, 0.11 * S);

    const cupolaGeo = makeLatheProfile([[0, 0], [0.30 * S, 0], [0.30 * S, 0.09 * S], [0.25 * S, 0.14 * S], [0, 0.14 * S]], 14);
    const cupola = makeMesh('turret_commander_cupola', cupolaGeo, matSecondary);
    cupola.position.set(-0.32 * S, 0.64 * S, -0.32 * S);
    cupolaGeo.dispose();

    const antennaMast = makeStrutBetween('turret_whip_antenna', [-0.56 * S, 0.64 * S, -0.82 * S], [-0.56 * S, 1.56 * S, -0.86 * S], [0.018 * S, 0.006 * S], matTrim, { parent: turret.turretYaw });
    turret.turretYaw.add(opticPod, opticLens, cupola, antennaMast);

    const mantletW = Math.min(turret.cradleInnerHalfW * 1.84, 0.54 * S);
    const gunBreech = markNamedPart(makeMesh('cannon_breech_block', bakeConvexEdgeHighlight(makeRoundedBox(mantletW, 0.42 * S, 0.92 * S, 0.032 * S, 2, 2.5)), matSteel));
    gunBreech.position.set(0, 0, -0.10 * S);
    const mantletShield = makeMesh('cannon_mantlet_shield', bakeConvexEdgeHighlight(makeRoundedBox(mantletW * 0.96, 0.44 * S, 0.26 * S, 0.030 * S, 2, 2.4)), matSecondary);
    mantletShield.position.set(0, 0.01 * S, 0.34 * S);
    turret.barrelPitch.add(gunBreech, mantletShield);

    const recupGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.068 * S, 0.04 * S], [0.068 * S, 0.88 * S], [0.054 * S, 0.94 * S], [0, 0.94 * S]], 10);
    recupGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const recup = makeMesh(`recoil_recuperator_${sgn > 0 ? 'l' : 'r'}`, recupGeo, matBrass);
        recup.position.set(sgn * (mantletW * 0.34), 0.21 * S, 0.14 * S);
        turret.barrelPitch.add(recup);
    }
    recupGeo.dispose();

    buildTelescopingPiston(
        'cannon_elev_piston',
        turret.turretYaw,
        [0, 0.20 * S, 0.36 * S],
        turret.barrelPitch,
        [0, -0.18 * S, 0.28 * S],
        [0.042 * S, 0.026 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 1.85 }
    );

    const recoilOffset = makeOffsetGroup(turret.recoilPivot, 'recoil_offset', [0, 0, 0], [0, 0, -openAmount * 0.12 * S]);
    const bLen = L.barrelLen;
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrelBase * 1.18, 0],
        [L.rBarrelBase * 1.18, bLen * 0.16],
        [L.rBarrelBase, bLen * 0.20],
        [L.rBarrelBase * 0.92, bLen * 0.46],
        [L.rBarrelBase * 1.24, bLen * 0.50],
        [L.rBarrelBase * 1.24, bLen * 0.64],
        [L.rBarrelTip * 1.08, bLen * 0.68],
        [L.rBarrelTip, bLen * 0.96],
        [L.rBarrelTip * 1.12, bLen],
        [0, bLen]
    ], 16);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('howitzer_main_barrel', barrelGeo, matSteel));
    barrelMesh.position.set(0, 0, 0.24 * S);
    barrelGeo.dispose();

    const muzzleZ = 0.24 * S + bLen;
    const muzzleBrake = makeMesh('cannon_muzzle_brake', bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrelTip * 3.1, L.rBarrelTip * 2.5, 0.36 * S, 0.022 * S, 2, 2.4)), matTrim);
    muzzleBrake.position.set(0, 0, muzzleZ + 0.14 * S);
    const muzzleCollar = makeMesh('cannon_muzzle_collar', makeRoundedBox(L.rBarrelTip * 2.5, L.rBarrelTip * 2.1, 0.10 * S, 0.016 * S, 2, 2.4), matSteel);
    muzzleCollar.position.set(0, 0, muzzleZ - 0.02 * S);
    recoilOffset.add(barrelMesh, muzzleBrake, muzzleCollar);

    if (L.hasStabilizerSpades) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const spadePivot = markNamedPart(mountPivotAtLocal(`spade_${side}_pivot`, chassisPivot, [sgn * 0.72 * S, L.groundClearance + 0.22 * S, -L.length * 0.5 - 0.06 * S], {
                role: 'stabilizer_spade', axes: ['x'], limitsDeg: { x: [0, 62] }
            }));
            const spadeOffset = makeOffsetGroup(spadePivot, `spade_offset_${side}`, [openAmount * 0.78, 0, 0]);
            const spadeArm = makeMesh(`spade_arm_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.56 * S, 0.018 * S, 2, 2.4)), matSecondary);
            spadeArm.position.set(0, -0.04 * S, -0.24 * S);
            const spadePad = makeMesh(`spade_foot_pad_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.28 * S, 0.16 * S, 0.020 * S, 2, 2.4)), matTrim);
            spadePad.position.set(0, -0.10 * S, -0.50 * S);
            spadeOffset.add(spadeArm, spadePad);

            buildTelescopingPiston(
                `spade_piston_${side}`,
                chassisPivot,
                [sgn * 0.72 * S, L.beltlineY - 0.12 * S, -L.length * 0.5 + 0.04 * S],
                spadeOffset,
                [0, 0.02 * S, -0.36 * S],
                [0.036 * S, 0.022 * S],
                { cylinder: matTrim, rod: matChrome },
                { maxStrokeRatio: 2.1 }
            );
        }
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleConfigs = L.is6x6
        ? [['f', L.frontAxleZ, true], ['m', L.midAxleZ, false], ['r', L.rearAxleZ, false]]
        : [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]];

    for (const [axleTag, zPos, canSteer] of axleConfigs) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.056 * S, matTrim, { parent: chassisPivot });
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

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.groundClearance + 0.48 * S, L.doorRearZ + 0.36 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilOffset, [0, 0, muzzleZ + 0.34 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turret.turretYaw, [-0.32 * S, 0.78 * S, -0.32 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(chassisPivot, { name: 'col_artillery_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turret.turretYaw, { name: 'col_artillery_turret', type: 'box', parentNode: turret.turretYaw, layer: 'vehicle' });
    addAutoCollider(recoilOffset, { name: 'col_artillery_barrel', type: 'box', parentNode: recoilOffset, layer: 'vehicle' });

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