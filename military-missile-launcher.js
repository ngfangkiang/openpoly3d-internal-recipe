// Asset: military_missile_launcher | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// 6x6 Armored Tactical MLRS Missile Launcher with openable cab doors, elevated 360-deg turret, telescoping pistons & modular 4/6/8-tube pod.

export const meta = {
    id: 'military_missile_launcher',
    name: 'Military Missile Launcher',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'elevating_missile_pod', 'rotating_turret'],
    sceneTags: ['vehicle', 'military', 'missile_launcher', 'mlrs', 'tactical', 'heavy_armor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        podConfig: { type: 'select', group: 'structure', default: '6_tube', options: ['4_tube', '6_tube', '8_tube'] },
        hasRadarArray: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive MLRS-6', values: { colorway: 'olive_drab', accentColor: '', podConfig: '6_tube', hasRadarArray: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Recon 4', values: { colorway: 'desert_sand', accentColor: '', podConfig: '4_tube', hasRadarArray: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Salvo 8 Open', values: { colorway: 'olive_drab', accentColor: '', podConfig: '8_tube', hasRadarArray: true, openAmount: 0.7, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Arctic Night Watch', values: { colorway: 'arctic_ops', accentColor: '#00E5FF', podConfig: '8_tube', hasRadarArray: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Battery Ready', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', podConfig: '4_tube', hasRadarArray: true, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_radar_truck', 'armored_ammo_carrier', 'military_command_bunker', 'guided_tactical_missile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildElevatedTurret, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_ops'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const podConfig = pick(options.podConfig, ['4_tube', '6_tube', '8_tube'], '6_tube');
    const hasRadarArray = options.hasRadarArray !== undefined ? Boolean(options.hasRadarArray) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, podConfig, hasRadarArray, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { armor: '#4F5D43', armorDark: '#394331', trim: '#25292E', rim: '#5B6454', caliper: '#D4A24C', warhead: '#C93B4B', light: '#FF9E2C', decalBg: '#3D4834', decalInk: '#F2E8CF' },
        desert_sand: { armor: '#C7AE82', armorDark: '#9E8760', trim: '#2E2B27', rim: '#8C7A5C', caliper: '#C93B4B', warhead: '#B84A39', light: '#FF9E2C', decalBg: '#8E7854', decalInk: '#FFF6E5' },
        arctic_ops: { armor: '#D6DEE6', armorDark: '#9AA6B4', trim: '#242A32', rim: '#7E8A98', caliper: '#00E5FF', warhead: '#2F6FD6', light: '#00E5FF', decalBg: '#4A5564', decalInk: '#EEF5FB' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const lightHex = resolveHex(accentColor, pal.light);
    const tubeCols = podConfig === '8_tube' ? 4 : podConfig === '6_tube' ? 3 : 2;
    const tubeRows = 2;

    const L = strictLayout({
        S,
        length: 4.68 * S,
        width: 2.08 * S,
        groundClearance: 0.34 * S,
        beltlineY: 1.12 * S,
        roofY: 1.88 * S,
        rWheel: 0.44 * S,
        tireW: 0.34 * S,
        frontAxleZ: 1.56 * S,
        midAxleZ: -0.52 * S,
        rearAxleZ: -1.56 * S,
        trackHalfW: 0.90 * S,
        doorFrontZ: 1.00 * S,
        doorRearZ: 0.18 * S,
        cabRearZ: 0.08 * S,
        turretZ: -1.10 * S,
        podLength: 1.94 * S,
        podHeight: (podConfig === '8_tube' ? 0.66 : podConfig === '6_tube' ? 0.62 : 0.56) * S,
        launchPitchDeg: 24 + openAmount * 14,
        tubeCols,
        tubeRows,
        hasRadarArray
    });

    const matArmor = makeMat('mat_mlrs_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.60, metalness: 0.08,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matArmorDark = makeMat('mat_mlrs_armor_dark', 'primary_surface', {
        color: pal.armorDark, roughness: 0.66, metalness: 0.10, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_mlrs_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matTire = makeMat('mat_mlrs_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_mlrs_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_mlrs_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_mlrs_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.32, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matDarkMetal = makeMat('mat_mlrs_steel', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_mlrs_chrome', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matWarhead = makeMat('mat_mlrs_warhead', 'cloth_accent', {
        color: pal.warhead, roughness: 0.44, metalness: 0.14
    });
    const matGlass = makeMat('mat_mlrs_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_mlrs_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTaillight = makeMat('mat_mlrs_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_mlrs_beacon', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPodDecal = makeCanvasDecal('mat_mlrs_pod_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(10, 12, w - 20, h - 24);
        ctx.strokeStyle = pal.decalInk;
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 20, w - 36, h - 40);
        ctx.fillStyle = '#E6A82E';
        for (let i = 0; i < 6; i++) {
            const x0 = 28 + i * 24;
            ctx.beginPath();
            ctx.moveTo(x0, h - 26);
            ctx.lineTo(x0 + 14, h - 26);
            ctx.lineTo(x0 + 26, h - 54);
            ctx.lineTo(x0 + 12, h - 54);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = pal.decalInk;
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(`MLRS-0${L.tubeCols * L.tubeRows}`, 34, h * 0.40, w - 68);
        ctx.font = 'bold 26px monospace';
        ctx.fillStyle = '#E6A82E';
        ctx.fillText('CAUTION // BLAST ZONE', 190, h - 40, w - 216);
    }, { width: 512, height: 192, roughness: 0.56, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_mlrs_armor) matByName.mat_mlrs_armor.color.set(p.armor);
        if (matByName.mat_mlrs_armor_dark) matByName.mat_mlrs_armor_dark.color.set(p.armorDark);
        if (matByName.mat_mlrs_trim) matByName.mat_mlrs_trim.color.set(p.trim);
        if (matByName.mat_mlrs_rim) matByName.mat_mlrs_rim.color.set(p.rim);
        if (matByName.mat_mlrs_caliper) matByName.mat_mlrs_caliper.color.set(p.caliper);
        if (matByName.mat_mlrs_warhead) matByName.mat_mlrs_warhead.color.set(p.warhead);
        if (matByName.mat_mlrs_beacon) {
            matByName.mat_mlrs_beacon.color.set(lx);
            setDayEmissive(matByName.mat_mlrs_beacon, lx, 0.35);
            setNightEmissive(matByName.mat_mlrs_beacon, lx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.05 * S, trunkSlopeDrop: 0.0, hoodLength: 1.32 * S, trunkLength: 0.30 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.18 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('mlrs_lower_chassis', chassisGeo, matArmor)));
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.24 * S, 0.26 * S, 0.022 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.02 * S);
    const frontGrille = makeMesh('front_radiator_grille', makeRecessedPanel(L.width * 0.54, 0.34 * S, 0.08 * S, 0.028 * S, 0.048 * S, 0.008 * S), matDarkMetal);
    frontGrille.position.set(0, L.groundClearance + 0.44 * S, L.length * 0.5 - 0.01 * S);
    const hoodLouvers = makeMesh('hood_cooling_louvers', makeRecessedPanel(0.92 * S, 0.05 * S, 0.54 * S, 0.03 * S, 0.025 * S, 0.006 * S, { upAxis: '+y' }), matArmorDark);
    hoodLouvers.position.set(0, L.beltlineY + 0.01 * S, 1.62 * S);
    const rearBumper = makeMesh('rear_blast_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.22 * S, 0.20 * S, 0.02 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.11 * S, -L.length * 0.5 - 0.01 * S);
    chassisPivot.add(frontBumper, frontGrille, hoodLouvers, rearBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const towHook = makeMesh(`front_tow_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.10 * S, 0.14 * S, 0.014 * S, 1, 2.4), matDarkMetal);
        towHook.position.set(sgn * 0.54 * S, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.14 * S);
        const bullPost = makeMesh(`bullbar_post_${tag}`, makeRoundedBox(0.055 * S, 0.38 * S, 0.065 * S, 0.010 * S, 1, 2.4), matDarkMetal);
        bullPost.position.set(sgn * 0.50 * S, L.groundClearance + 0.36 * S, L.length * 0.5 + 0.08 * S);

        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, L.groundClearance + 0.46 * S, L.length * 0.5 - 0.005 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.21 * S, 0.095 * S, 0.026 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.72 * S, L.groundClearance + 0.46 * S, L.length * 0.5 + 0.020 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.26 * S, 0.12 * S, 0.07 * S, 0.020 * S, 0.030 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.72 * S, L.groundClearance + 0.44 * S, -L.length * 0.5 + 0.008 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.19 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.72 * S, L.groundClearance + 0.44 * S, -L.length * 0.5 - 0.018 * S);
        chassisPivot.add(towHook, bullPost, hlBezel, hlLens, tlBezel, tlLens);
    }
    makeStrutBetween('bullbar_top_rail', [-0.50 * S, L.groundClearance + 0.52 * S, L.length * 0.5 + 0.08 * S], [0.50 * S, L.groundClearance + 0.52 * S, L.length * 0.5 + 0.08 * S], 0.026 * S, matDarkMetal, { parent: chassisPivot });

    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.40,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.74 * S,
        rearBotZ: L.cabRearZ, rearTopZ: L.cabRearZ + 0.08 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matArmor, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.18 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matArmor, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matArmorDark, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: 0.50 * S, hudColor: lightHex
    }, { trim: matTrim, body: matArmorDark });

    const roofHatch = makeMesh('cab_roof_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.065 * S, 0.46 * S, 0.016 * S, 2, 2.5)), matArmorDark);
    roofHatch.position.set(0.24 * S, L.roofY + 0.042 * S, 0.44 * S);
    const roofVisor = makeMesh('cab_brow_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.80, 0.055 * S, 0.16 * S, 0.012 * S, 1, 2.4)), matArmorDark);
    roofVisor.position.set(0, L.roofY + 0.01 * S, 0.79 * S);
    roofVisor.rotation.x = 0.22;
    const roofBeaconBase = makeMesh('cab_beacon_base', makeRoundedBox(0.14 * S, 0.05 * S, 0.14 * S, 0.014 * S, 1, 2.4), matTrim);
    roofBeaconBase.position.set(-0.46 * S, L.roofY + 0.035 * S, 0.54 * S);
    const roofBeaconLens = makeMesh('cab_beacon_lens', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.044 * S, 0.075 * S], [0, 0.088 * S]], 10), matBeacon, false);
    roofBeaconLens.position.set(-0.46 * S, L.roofY + 0.058 * S, 0.54 * S);
    chassisPivot.add(roofHatch, roofVisor, roofBeaconBase, roofBeaconLens);

    const rearDeck = makeMesh('rear_flatbed_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.095 * S, 2.34 * S, 0.016 * S, 2, 2.6)), matArmorDark);
    rearDeck.position.set(0, L.beltlineY + 0.035 * S, -1.14 * S);
    chassisPivot.add(rearDeck);

    // Macro Asymmetry: Left stowage locker + jerrycan vs Right vertical armored exhaust stack + twin air tanks
    const stowBoxL = makeMesh('flank_stowage_locker_l', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.36 * S, 0.56 * S, 0.018 * S, 2, 2.5)), matArmorDark);
    stowBoxL.position.set(L.width * 0.5 + 0.06 * S, L.groundClearance + 0.32 * S, 0.54 * S);
    const jerryCanL = makeMesh('flank_jerrycan_l', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.34 * S, 0.24 * S, 0.018 * S, 1, 2.4)), matWarhead);
    jerryCanL.position.set(L.width * 0.5 + 0.06 * S, L.groundClearance + 0.32 * S, 0.10 * S);
    chassisPivot.add(stowBoxL, jerryCanL);

    const tankGeo = makeLatheProfile([[0, 0], [0.095 * S, 0.02 * S], [0.095 * S, 0.42 * S], [0, 0.44 * S]], 10);
    tankGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 2; i++) {
        const tankR = makeMesh(`air_brake_tank_r_${i + 1}`, tankGeo, matDarkMetal);
        tankR.position.set(-(L.width * 0.5 + 0.05 * S), L.groundClearance + (0.24 + i * 0.20) * S, 0.24 * S);
        chassisPivot.add(tankR);
    }
    tankGeo.dispose();

    const exhaustPipeGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.046 * S, 1.06 * S], [0.052 * S, 1.12 * S], [0, 1.12 * S]], 10);
    const exhaustStackR = makeMesh('exhaust_stack_r', exhaustPipeGeo, matChrome);
    exhaustStackR.position.set(-(L.width * 0.47), L.groundClearance + 0.46 * S, 0.02 * S);
    const heatShieldR = makeMesh('exhaust_heat_shield_r', makeRoundedBox(0.13 * S, 0.68 * S, 0.13 * S, 0.018 * S, 1, 2.4), matDarkMetal);
    heatShieldR.position.set(-(L.width * 0.47), L.groundClearance + 0.88 * S, 0.02 * S);
    chassisPivot.add(exhaustStackR, heatShieldR);
    exhaustPipeGeo.dispose();

    // Rear Stabilizer Outrigger Jacks (deploy slightly with openAmount)
    const jackDrop = openAmount * 0.22 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jackHousing = makeMesh(`stabilizer_housing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.44 * S, 0.18 * S, 0.016 * S, 1, 2.4)), matDarkMetal);
        jackHousing.position.set(sgn * (L.width * 0.48), L.groundClearance + 0.44 * S, -L.length * 0.46);
        const jackFoot = makeMesh(`stabilizer_pad_${tag}`, makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.012 * S, 1, 2.4), matTrim);
        jackFoot.position.set(sgn * (L.width * 0.48), L.groundClearance + 0.16 * S - jackDrop, -L.length * 0.46);
        makeStrutBetween(`stabilizer_ram_${tag}`, [sgn * (L.width * 0.48), L.groundClearance + 0.42 * S, -L.length * 0.46], [sgn * (L.width * 0.48), L.groundClearance + 0.18 * S - jackDrop, -L.length * 0.46], 0.032 * S, matChrome, { parent: chassisPivot });
        chassisPivot.add(jackHousing, jackFoot);
    }

    // 6x6 Heavy Tactical Wheels + Axles + Fender Flares
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['m', L.midAxleZ, false], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matDarkMetal, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // Self-Shot-Safe Elevated 360-deg Turret & Multi-Tube Missile Pod
    const turret = buildElevatedTurret(chassisPivot, {
        scale: S,
        baseY: L.beltlineY + 0.08 * S,
        turretZ: L.turretZ,
        cockpitRoofY: L.roofY,
        driverSeatZ: 0.50 * S,
        frontDeckY: L.beltlineY,
        maxDepressDeg: 0,
        barrelOffsetZ: 0.08 * S,
        trunnionHeight: 0.40 * S,
        cradleHalfW: 0.64 * S,
        autoCradle: true,
        recoilStroke: 0.14 * S
    }, { frame: matTrim, trim: matDarkMetal, armor: matArmorDark });

    const podW = Math.min(turret.cradleInnerHalfW * 1.84, 1.06 * S);
    const podOffset = makeOffsetGroup(turret.recoilPivot, 'missile_pod_offset', {
        rot: [-THREE.MathUtils.degToRad(L.launchPitchDeg), 0, 0],
        pos: [0, 0.04 * S, 0.12 * S]
    });

    const podShell = markNamedPart(makeMesh('missile_pod_housing', bakeConvexEdgeHighlight(makeRoundedBox(podW, L.podHeight, L.podLength, 0.028 * S, 2, 2.5)), matArmor));
    podOffset.add(podShell);

    const frontFaceBay = makeMesh('pod_front_muzzle_bay', makeRecessedPanel(podW * 0.92, L.podHeight * 0.86, 0.08 * S, 0.028 * S, 0.048 * S, 0.008 * S), matDarkMetal);
    frontFaceBay.position.set(0, 0, L.podLength * 0.5 - 0.01 * S);
    const rearBlastBay = makeMesh('pod_rear_blast_grid', makeRecessedPanel(podW * 0.88, L.podHeight * 0.82, 0.08 * S, 0.030 * S, 0.045 * S, 0.008 * S), matTrim);
    rearBlastBay.rotation.y = Math.PI;
    rearBlastBay.position.set(0, 0, -L.podLength * 0.5 + 0.01 * S);
    podOffset.add(frontFaceBay, rearBlastBay);

    for (let r = 0; r < 3; r++) {
        const ribZ = (-0.64 + r * 0.64) * S;
        const ribBand = makeMesh(`pod_armor_rib_${r + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(podW + 0.036 * S, L.podHeight + 0.032 * S, 0.075 * S, 0.012 * S, 1, 2.4)), matArmorDark);
        ribBand.position.set(0, 0, ribZ);
        podOffset.add(ribBand);
    }

    // Modular 4 / 6 / 8 Missile Launch Tubes + Recessed Conical Warheads
    const rTube = Math.min((podW * 0.82) / (L.tubeCols * 2.24), (L.podHeight * 0.78) / (L.tubeRows * 2.24));
    const rWarhead = rTube * 0.72;
    const tubeGeo = makeLatheProfile([[0, 0], [rTube * 1.08, 0], [rTube * 1.08, 0.14 * S], [rTube * 0.96, 0.16 * S], [0, 0.16 * S]], 12);
    tubeGeo.rotateX(Math.PI * 0.5);
    const warheadGeo = makeLatheProfile([[0, 0], [rWarhead, 0], [rWarhead * 0.94, 0.07 * S], [rWarhead * 0.54, 0.17 * S], [0, 0.24 * S]], 12);
    warheadGeo.rotateX(Math.PI * 0.5);

    const spanX = podW * 0.72;
    const spanY = L.podHeight * 0.44;
    let tubeIdx = 0;
    for (let row = 0; row < L.tubeRows; row++) {
        const ty = L.tubeRows === 1 ? 0 : (row === 0 ? spanY * 0.5 : -spanY * 0.5);
        for (let col = 0; col < L.tubeCols; col++) {
            tubeIdx++;
            const tx = L.tubeCols === 1 ? 0 : -spanX * 0.5 + (col / (L.tubeCols - 1)) * spanX;
            const tubeMesh = makeMesh(`missile_tube_${tubeIdx}`, tubeGeo, matDarkMetal);
            tubeMesh.position.set(tx, ty, L.podLength * 0.5 - 0.04 * S);
            const tipMesh = makeMesh(`missile_warhead_${tubeIdx}`, warheadGeo, matWarhead);
            tipMesh.position.set(tx, ty, L.podLength * 0.5 + 0.02 * S);
            podOffset.add(tubeMesh, tipMesh);
        }
    }
    tubeGeo.dispose();
    warheadGeo.dispose();

    // Asymmetric Optical Target-Acquisition Sensor Pod on Left Top of Launcher
    const sensorPod = makeMesh('pod_optic_sensor', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.16 * S, 0.34 * S, 0.018 * S, 2, 2.4)), matTrim);
    sensorPod.position.set(podW * 0.30, L.podHeight * 0.5 + 0.08 * S, 0.44 * S);
    const sensorLens = makeMesh('pod_optic_lens', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.03 * S], [0, 0.035 * S]], 10), matBeacon, false);
    sensorLens.rotation.x = Math.PI * 0.5;
    sensorLens.position.set(podW * 0.30, L.podHeight * 0.5 + 0.08 * S, 0.61 * S);
    podOffset.add(sensorPod, sensorLens);

    // Side Tactical Stencil Decals on Missile Pod Flanks
    mountSurfaceDecal('pod_decal_l', podShell, matPodDecal, [0.96 * S, 0.36 * S], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0], parent: podOffset });
    mountSurfaceDecal('pod_decal_r', podShell, matPodDecal, [0.96 * S, 0.36 * S], { face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0], parent: podOffset });

    // Twin Coupled Hydraulic Elevation Pistons (Turret Deck -> Under Missile Pod)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `elev_piston_${tag}`,
            turret.turretYaw, [sgn * 0.44 * S, 0.06 * S, 0.46 * S],
            podOffset, [sgn * 0.44 * S, -L.podHeight * 0.44, 0.36 * S],
            [0.040 * S, 0.022 * S],
            { cylinder: matDarkMetal, rod: matChrome },
            { maxStrokeRatio: 2.2 }
        );
    }

    // Optional Rotating Phased-Array Acquisition Radar (Turret-Mounted for Zero 360-deg Sweep Clip)
    if (L.hasRadarArray) {
        const radarBase = makeMesh('radar_pedestal', makeRoundedBox(0.24 * S, 0.28 * S, 0.24 * S, 0.018 * S, 1, 2.4), matArmorDark);
        radarBase.position.set(-podW * 0.30, L.podHeight * 0.5 + 0.12 * S, -0.46 * S);
        podOffset.add(radarBase);

        const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', podOffset, [-podW * 0.30, L.podHeight * 0.5 + 0.28 * S, -0.46 * S], {
            role: 'radar_spinner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y' }
        }));
        const radarBar = makeMesh('radar_array_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.18 * S, 0.10 * S, 0.018 * S, 2, 2.5)), matArmor);
        radarBar.position.set(0, 0.10 * S, 0);
        const radarFace = makeMesh('radar_emitter_face', makeRecessedPanel(0.62 * S, 0.12 * S, 0.03 * S, 0.016 * S, 0.014 * S, 0.004 * S), matTrim);
        radarFace.position.set(0, 0.10 * S, 0.048 * S);
        const radarTip = makeMesh('radar_status_beacon', makeRoundedBox(0.08 * S, 0.05 * S, 0.06 * S, 0.010 * S, 1, 2.4), matBeacon, false);
        radarTip.position.set(0, 0.21 * S, 0);
        radarPivot.add(radarBar, radarFace, radarTip);
    }

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.38 * S, 0.50 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', podOffset, [0, 0, L.podLength * 0.5 + 0.14 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(chassisPivot, { name: 'col_mlrs_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(podOffset, { name: 'col_mlrs_pod', type: 'box', parentNode: turret.recoilPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}