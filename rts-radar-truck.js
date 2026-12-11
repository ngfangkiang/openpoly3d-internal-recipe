// Asset: rts_radar_truck | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tactical 4x4/6x6 mobile RTS radar truck with articulated cab doors, armored comms shelter, and 360° elevating parabolic radar array.
// Single-root wheeled_vehicle rig with radial wheel AO, coupled hydraulic dish pitch piston, and 512px unit stencils.

export const meta = {
    id: 'rts_radar_truck',
    name: 'RTS Mobile Radar Truck',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'rotating_radar'],
    sceneTags: ['vehicle', 'truck', 'military', 'radar', 'rts', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_command', options: ['olive_command', 'desert_sand', 'arctic_recon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.6, min: 4.2, max: 5.0, step: 0.2 },
        axleCount: { type: 'select', group: 'structure', default: '6x6', options: ['4x4', '6x6'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive 6x6 Command', values: { colorway: 'olive_command', accentColor: '', chassisLength: 4.6, axleCount: '6x6', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert 4x4 Scout', values: { colorway: 'desert_sand', accentColor: '', chassisLength: 4.2, axleCount: '4x4', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Deployed 6x6', values: { colorway: 'olive_command', accentColor: '#FF9E2C', chassisLength: 5.0, axleCount: '6x6', openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Arctic Night Scan', values: { colorway: 'arctic_recon', accentColor: '#00E5FF', chassisLength: 4.8, axleCount: '6x6', openAmount: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert 4x4 Deployed', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', chassisLength: 4.4, axleCount: '4x4', openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_mobile_hq', 'rts_rocket_artillery', 'rts_supply_convoy_truck', 'rts_tactical_sam_launcher'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCurvedPatch,
        makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_command', 'desert_sand', 'arctic_recon'], 'olive_command');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.2, 5.0, 4.6);
    const axleCount = pick(options.axleCount, ['4x4', '6x6'], '6x6');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, axleCount, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        olive_command: {
            armor: '#4E5D46',
            armorAlt: '#3D4937',
            trim: '#262B2E',
            rim: '#6D7667',
            dish: '#BFC7BD',
            caliper: '#D4A24C',
            light: '#FF9E2C',
            radar: '#00E5FF',
            stencil: '#EAE6D6'
        },
        desert_sand: {
            armor: '#C2A87E',
            armorAlt: '#9C835E',
            trim: '#2D2926',
            rim: '#8C7A60',
            dish: '#D8CDB8',
            caliper: '#C93B4B',
            light: '#FF9E2C',
            radar: '#00E5FF',
            stencil: '#332C24'
        },
        arctic_recon: {
            armor: '#D2DCE4',
            armorAlt: '#7B8A98',
            trim: '#232933',
            rim: '#95A2AE',
            dish: '#EEF5FB',
            caliper: '#2F6FD6',
            light: '#00E5FF',
            radar: '#00E5FF',
            stencil: '#1E2530'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_command;
    const radarHex = resolveHex(accentColor, pal.radar);
    const beaconHex = resolveHex(accentColor, pal.light);
    const is6x6 = axleCount === '6x6';

    const halfL = chassisLength * 0.5 * S;
    const frontAxleZ = halfL - 0.62 * S;
    const rearAxleZ = -halfL + 0.60 * S;
    const midAxleZ = rearAxleZ + 0.98 * S;
    const doorFrontZ = frontAxleZ - 0.52 * S;
    const doorRearZ = doorFrontZ - 0.82 * S;
    const shelterFrontZ = doorRearZ - 0.14 * S;
    const shelterRearZ = -halfL + 0.08 * S;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL,
        width: 2.12 * S,
        groundClearance: 0.34 * S,
        beltlineY: 1.08 * S,
        roofY: 1.84 * S,
        doorBotY: 0.50 * S,
        rWheel: 0.44 * S,
        tireW: 0.34 * S,
        trackHalfW: 0.92 * S,
        frontAxleZ,
        midAxleZ,
        rearAxleZ,
        doorFrontZ,
        doorRearZ,
        shelterFrontZ,
        shelterRearZ,
        shelterLen: shelterFrontZ - shelterRearZ,
        shelterCenterZ: (shelterFrontZ + shelterRearZ) * 0.5,
        shelterW: 1.98 * S,
        shelterTopY: 1.78 * S,
        radarZ: (shelterFrontZ + shelterRearZ) * 0.5 - 0.06 * S,
        dishW: 1.48 * S,
        dishH: 0.72 * S,
        is6x6
    });

    const matArmor = makeMat('mat_radar_armor', 'primary_surface', {
        color: pal.armor,
        roughness: Math.max(0.46, roleProfile.roughnessLadder.armorOrPaint),
        metalness: 0.14,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matArmorAlt = makeMat('mat_radar_armor_alt', 'secondary_trim', {
        color: pal.armorAlt,
        roughness: 0.54,
        metalness: 0.16,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_radar_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.78,
        metalness: 0.08,
        microKind: 'carbon_weave'
    });
    const matDish = makeMat('mat_radar_dish', 'primary_surface', {
        color: pal.dish,
        roughness: 0.36,
        metalness: 0.24,
        microKind: 'panel_lines'
    });
    const matTire = makeMat('mat_radar_tire', 'secondary_trim', {
        color: '#1E2228',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_radar_rim', 'metal_hardware', {
        color: pal.rim,
        roughness: 0.30,
        metalness: 0.52,
        hdrMetalness: 0.84,
        aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_radar_rotor', 'metal_hardware', {
        color: '#68707A',
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_radar_caliper', 'metal_hardware', {
        color: pal.caliper,
        roughness: 0.28,
        metalness: 0.42,
        aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_radar_steel', 'metal_hardware', {
        color: '#B8C4D0',
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_radar_brass', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_radar_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.54,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matHeadlight = makeMat('mat_radar_headlight', 'emissive_core', {
        color: '#FFF6E5',
        roughness: 0.12,
        metalness: 0.05,
        emissive: '#FFF6E5',
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FFF6E5',
        dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFF6E5',
        nightEmissiveIntensity: 1.55,
        nightUseAccent: false
    });
    const matTaillight = makeMat('mat_radar_taillight', 'emissive_core', {
        color: '#FF2A3C',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#FF2A3C',
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C',
        dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C',
        nightEmissiveIntensity: 1.45,
        nightUseAccent: false
    });
    const matBeacon = makeMat('mat_radar_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.5 : 0.35,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });
    const matRadarCore = makeMat('mat_radar_core', 'emissive_core', {
        color: radarHex,
        roughness: 0.10,
        metalness: 0.08,
        emissive: radarHex,
        emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: radarHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: radarHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSideDecal = makeCanvasDecal('mat_radar_side_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.fillStyle = pal.stencil;
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.beginPath();
        ctx.arc(92, h * 0.5, 42, -Math.PI * 0.38, Math.PI * 0.38);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(92, h * 0.5, 24, -Math.PI * 0.38, Math.PI * 0.38);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(82, h * 0.5, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('RD-07', 162, h * 0.44, 310);
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('TACTICAL RECON', 164, h * 0.74, 310);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.05 });

    const matRoofDecal = makeCanvasDecal('mat_radar_roof_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.fillStyle = pal.stencil;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 26);
        ctx.lineTo(w - 30, h * 0.56);
        ctx.lineTo(w * 0.5, h * 0.40);
        ctx.lineTo(30, h * 0.56);
        ctx.closePath();
        ctx.stroke();
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('R-07', w * 0.5, h * 0.78, w - 40);
    }, { width: 256, height: 256, roughness: 0.64, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_command;
        const rx = rHex(applied.accentColor, p.radar);
        const bx = rHex(applied.accentColor, p.light);
        if (matByName.mat_radar_armor) matByName.mat_radar_armor.color.set(p.armor);
        if (matByName.mat_radar_armor_alt) matByName.mat_radar_armor_alt.color.set(p.armorAlt);
        if (matByName.mat_radar_dish) matByName.mat_radar_dish.color.set(p.dish);
        if (matByName.mat_radar_rim) matByName.mat_radar_rim.color.set(p.rim);
        if (matByName.mat_radar_caliper) matByName.mat_radar_caliper.color.set(p.caliper);
        if (matByName.mat_radar_beacon) {
            matByName.mat_radar_beacon.color.set(bx);
            setDayEmissive(matByName.mat_radar_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_radar_beacon, bx, 1.5);
        }
        if (matByName.mat_radar_core) {
            matByName.mat_radar_core.color.set(rx);
            setDayEmissive(matByName.mat_radar_core, rx, 0.45);
            setNightEmissive(matByName.mat_radar_core, rx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const axleSpecs = L.is6x6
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
        hoodLength: L.halfL - L.doorFrontZ,
        hoodSlopeDrop: 0.08 * S,
        trunkLength: 0.16 * S,
        trunkSlopeDrop: 0.02 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: axleSpecs
    });
    const lowerChassisMesh = markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matArmor));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.22 * S, 0.24 * S, 0.025 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, L.halfL + 0.04 * S);
    const frontGrille = makeMesh('front_radiator_grille', makeRecessedPanel(L.width * 0.56, 0.30 * S, 0.08 * S, 0.03 * S, 0.045 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.44 * S, L.halfL - 0.006 * S);
    const hoodVent = makeMesh('hood_intake_louver', makeRecessedPanel(0.76 * S, 0.05 * S, 0.42 * S, 0.035 * S, 0.025 * S, 0.006 * S, { upAxis: '+y' }), matArmorAlt);
    hoodVent.position.set(0, L.beltlineY - 0.03 * S, L.doorFrontZ + (L.halfL - L.doorFrontZ) * 0.46);
    const rearBumper = makeMesh('rear_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.18 * S, 0.20 * S, 0.022 * S, 2, 2.4)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.10 * S, -L.halfL - 0.02 * S);
    chassisPivot.add(frontBumper, frontGrille, hoodVent, rearBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shackle = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.11 * S, 0.12 * S, 0.014 * S, 1, 2.5), matSteel);
        shackle.position.set(sgn * 0.56 * S, L.groundClearance + 0.11 * S, L.halfL + 0.15 * S);
        const bullPost = makeMesh(`bullbar_post_${tag}`, makeRoundedBox(0.06 * S, 0.34 * S, 0.07 * S, 0.012 * S, 1, 2.4), matTrim);
        bullPost.position.set(sgn * 0.44 * S, L.groundClearance + 0.36 * S, L.halfL + 0.09 * S);
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.14 * S, 0.08 * S, 0.022 * S, 0.035 * S, 0.007 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, L.groundClearance + 0.44 * S, L.halfL - 0.005 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.72 * S, L.groundClearance + 0.44 * S, L.halfL + 0.02 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.13 * S, 0.07 * S, 0.020 * S, 0.030 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.74 * S, L.groundClearance + 0.32 * S, -L.halfL + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.072 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.74 * S, L.groundClearance + 0.32 * S, -L.halfL - 0.016 * S);
        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(0.36 * S, 0.24 * S, 0.03 * S, 0.006 * S, 1, 2.4), matTrim);
        mudflap.position.set(sgn * L.trackHalfW, L.groundClearance - 0.04 * S, -L.halfL + 0.02 * S);
        chassisPivot.add(shackle, bullPost, hlBezel, hlLens, tlBezel, tlLens, mudflap);
    }
    const bullCross = makeMesh('bullbar_crossbar', makeRoundedBox(0.96 * S, 0.06 * S, 0.06 * S, 0.012 * S, 1, 2.4), matTrim);
    bullCross.position.set(0, L.groundClearance + 0.50 * S, L.halfL + 0.09 * S);
    chassisPivot.add(bullCross);

    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.45,
        roofHalfW: L.width * 0.40,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.24 * S,
        rearBotZ: L.doorRearZ - 0.04 * S,
        rearTopZ: L.doorRearZ - 0.04 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matArmor, trim: matTrim, glass: matGlass });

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
        }, { body: matArmor, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matArmorAlt, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S,
        hudColor: radarHex
    }, { trim: matTrim });

    const beaconBase = makeMesh('cab_beacon_base', makeRoundedBox(0.76 * S, 0.055 * S, 0.16 * S, 0.012 * S, 2, 2.5), matTrim);
    beaconBase.position.set(0, L.roofY + 0.035 * S, L.doorFrontZ - 0.34 * S);
    const beaconLens = makeMesh('cab_beacon_lens', makeRoundedBox(0.64 * S, 0.065 * S, 0.12 * S, 0.016 * S, 2, 2.5), matBeacon, false);
    beaconLens.position.set(0, L.roofY + 0.08 * S, L.doorFrontZ - 0.34 * S);
    chassisPivot.add(beaconBase, beaconLens);

    mountSurfaceDecal('decal_cab_roof_id', gh.roofMesh, matRoofDecal, [0.46 * S, 0.46 * S], {
        face: '+y',
        offsetUV: [0, 0.16 * S],
        surfaceOffset: 0.005,
        conformToSurface: 'auto',
        parent: chassisPivot
    });

    const whipBase = makeMesh('whip_antenna_base', makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.04 * S], [0.034 * S, 0.08 * S], [0.024 * S, 0.14 * S], [0, 0.14 * S]
    ], 10), matTrim);
    whipBase.position.set(0.92 * S, L.beltlineY - 0.04 * S, L.doorFrontZ + 0.24 * S);
    const whipMast = makeStrutBetween('whip_antenna_mast',
        [0.92 * S, L.beltlineY + 0.08 * S, L.doorFrontZ + 0.24 * S],
        [0.98 * S, L.roofY + 0.96 * S, L.doorFrontZ + 0.12 * S],
        [0.014 * S, 0.006 * S], matSteel, { parent: chassisPivot });
    const whipTip = makeMesh('whip_antenna_tip', makeRoundedBox(0.032 * S, 0.055 * S, 0.032 * S, 0.012 * S, 1, 2.4), matBeacon, false);
    whipTip.position.set(0.98 * S, L.roofY + 0.96 * S, L.doorFrontZ + 0.12 * S);
    chassisPivot.add(whipBase, whipTip);

    const shelterH = L.shelterTopY - (L.beltlineY - 0.04 * S);
    const shelterCenterY = (L.beltlineY - 0.04 * S) + shelterH * 0.5;
    const shelterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelterW, shelterH, L.shelterLen, 0.055 * S, 2, 2.35));
    const shelterMesh = markNamedPart(makeMesh('rear_comms_shelter', shelterGeo, matArmorAlt));
    shelterMesh.position.set(0, shelterCenterY, L.shelterCenterZ);
    chassisPivot.add(shelterMesh);

    const shelterRoofCap = makeMesh('shelter_roof_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.shelterW - 0.12 * S, 0.06 * S, L.shelterLen - 0.12 * S, 0.018 * S, 2, 2.4)), matArmor);
    shelterRoofCap.position.set(0, L.shelterTopY + 0.02 * S, L.shelterCenterZ);
    chassisPivot.add(shelterRoofCap);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(`shelter_louver_${tag}`, makeRecessedPanel(0.07 * S, 0.34 * S, 0.56 * S, 0.028 * S, 0.035 * S, 0.007 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        louver.position.set(sgn * (L.shelterW * 0.5 - 0.015 * S), shelterCenterY - 0.04 * S, L.shelterRearZ + 0.44 * S);
        chassisPivot.add(louver);

        mountSurfaceDecal(`decal_shelter_side_${tag}`, shelterMesh, matSideDecal, [0.76 * S, 0.38 * S], {
            face: sgn > 0 ? '+x' : '-x',
            offsetUV: [sgn * 0.36 * S, 0.04 * S],
            surfaceOffset: 0.005,
            conformToSurface: 'auto',
            parent: chassisPivot
        });
    }

    const genBox = makeMesh('aux_generator_box_r', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.34 * S, 0.48 * S, 0.02 * S, 2, 2.4)), matArmor);
    genBox.position.set(-(L.shelterW * 0.5 + 0.06 * S), shelterCenterY - 0.14 * S, L.shelterFrontZ - 0.34 * S);
    const commsBox = makeMesh('aux_comms_junction_l', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.28 * S, 0.36 * S, 0.018 * S, 2, 2.4)), matTrim);
    commsBox.position.set(L.shelterW * 0.5 + 0.05 * S, shelterCenterY - 0.16 * S, L.shelterFrontZ - 0.28 * S);
    chassisPivot.add(genBox, commsBox);

    const rearDoor = makeMesh('shelter_rear_door', makeRecessedPanel(0.74 * S, 0.56 * S, 0.07 * S, 0.035 * S, 0.035 * S, 0.008 * S), matArmor);
    rearDoor.rotation.y = Math.PI;
    rearDoor.position.set(0, shelterCenterY - 0.02 * S, L.shelterRearZ - 0.01 * S);
    const rearHandle = makeMesh('shelter_rear_handle', makeRoundedBox(0.05 * S, 0.16 * S, 0.045 * S, 0.01 * S, 1, 2.4), matSteel);
    rearHandle.position.set(0.24 * S, shelterCenterY - 0.02 * S, L.shelterRearZ - 0.055 * S);
    chassisPivot.add(rearDoor, rearHandle);

    const ladderX = -0.62 * S;
    for (const dx of [-0.14 * S, 0.14 * S]) {
        makeStrutBetween(`rear_ladder_rail_${dx > 0 ? 'l' : 'r'}`,
            [ladderX + dx, L.beltlineY - 0.10 * S, L.shelterRearZ - 0.07 * S],
            [ladderX + dx, L.shelterTopY + 0.06 * S, L.shelterRearZ - 0.07 * S],
            0.016 * S, matTrim, { parent: chassisPivot });
    }
    for (let i = 0; i < 4; i++) {
        const ry = L.beltlineY + (0.04 + i * 0.20) * S;
        makeStrutBetween(`rear_ladder_rung_${i}`,
            [ladderX - 0.14 * S, ry, L.shelterRearZ - 0.07 * S],
            [ladderX + 0.14 * S, ry, L.shelterRearZ - 0.07 * S],
            0.012 * S, matSteel, { parent: chassisPivot });
    }

    const outriggerZs = [L.shelterFrontZ - 0.12 * S, L.shelterRearZ + 0.12 * S];
    for (const [oi, oz] of outriggerZs.entries()) {
        for (const sgn of [-1, 1]) {
            const tag = `${oi === 0 ? 'f' : 'r'}_${sgn > 0 ? 'l' : 'r'}`;
            const jackHousing = makeMesh(`outrigger_housing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.34 * S, 0.16 * S, 0.018 * S, 1, 2.4)), matTrim);
            jackHousing.position.set(sgn * (L.width * 0.5 + 0.03 * S), L.groundClearance + 0.30 * S, oz);
            const jackLeg = makeMesh(`outrigger_leg_${tag}`, makeRoundedBox(0.085 * S, 0.28 * S, 0.085 * S, 0.012 * S, 1, 2.4), matSteel);
            jackLeg.position.set(sgn * (L.width * 0.5 + 0.03 * S), L.groundClearance + 0.06 * S, oz);
            const jackPad = makeMesh(`outrigger_pad_${tag}`, makeRoundedBox(0.22 * S, 0.045 * S, 0.22 * S, 0.010 * S, 1, 2.4), matBrass);
            jackPad.position.set(sgn * (L.width * 0.5 + 0.03 * S), L.groundClearance - 0.07 * S, oz);
            chassisPivot.add(jackHousing, jackLeg, jackPad);
        }
    }

    const exhaustGeo = makeLatheProfile([[0.036 * S, 0], [0.044 * S, 0.02 * S], [0.044 * S, 0.22 * S], [0.034 * S, 0.22 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaustPipe = makeMesh('exhaust_tailpipe_l', exhaustGeo, matSteel);
    exhaustPipe.position.set(0.56 * S, L.groundClearance + 0.08 * S, -L.halfL - 0.06 * S);
    chassisPivot.add(exhaustPipe);
    exhaustGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.shelterTopY + 0.03 * S, L.radarZ], {
        role: 'radar_slew',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    }));

    const slewRingGeo = makeLatheProfile([
        [0, -0.02 * S], [0.46 * S, -0.02 * S], [0.46 * S, 0.06 * S],
        [0.40 * S, 0.09 * S], [0.38 * S, 0.18 * S], [0, 0.18 * S]
    ], 16);
    const slewRing = makeMesh('radar_slew_pedestal', slewRingGeo, matTrim);
    slewRingGeo.dispose();
    const turretDeck = makeMesh('radar_turret_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.14 * S, 0.72 * S, 0.025 * S, 2, 2.4)), matArmor);
    turretDeck.position.set(0, 0.22 * S, 0);
    const counterWeight = makeMesh('radar_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.18 * S, 0.24 * S, 0.024 * S, 2, 2.4)), matArmorAlt);
    counterWeight.position.set(0, 0.26 * S, -0.34 * S);
    turretPivot.add(slewRing, turretDeck, counterWeight);

    const trunnionY = 0.52 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`radar_trunnion_cheek_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.34 * S, 0.22 * S, 0.018 * S, 2, 2.4)), matTrim);
        cheek.position.set(sgn * 0.28 * S, 0.40 * S, 0.02 * S);
        const cap = makeMesh(`radar_trunnion_cap_${tag}`, makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.025 * S, 1, 2.4), matBrass);
        cap.position.set(sgn * 0.29 * S, trunnionY, 0.02 * S);
        turretPivot.add(cheek, cap);
    }

    const radarPitchPivot = markNamedPart(mountPivotAtLocal('radar_pitch_pivot', turretPivot, [0, trunnionY, 0.02 * S], {
        role: 'radar_elevation',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-48, 18] }
    }));

    const radarPitchOffset = makeOffsetGroup(radarPitchPivot, 'radar_pitch_offset', {
        rot: [-0.20 - openAmount * 0.38, 0, 0]
    });

    const cradleHub = makeMesh('radar_cradle_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.20 * S, 0.24 * S, 0.022 * S, 2, 2.4)), matTrim);
    cradleHub.position.set(0, 0.04 * S, 0);
    radarPitchOffset.add(cradleHub);

    const dishZ = 0.14 * S;
    const dishY = 0.24 * S;
    const dishGeo = makeCurvedPatch(L.dishW, L.dishH, 0.048 * S, 0.62, 0.42, { segX: 14, segY: 8, oval: 0.28 });
    const dishMesh = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matDish));
    dishMesh.position.set(0, dishY, dishZ);
    radarPitchOffset.add(dishMesh);

    const dishSpine = makeMesh('radar_dish_spine', bakeConvexEdgeHighlight(makeRoundedBox(L.dishW * 0.86, 0.09 * S, 0.09 * S, 0.014 * S, 1, 2.4)), matArmorAlt);
    dishSpine.position.set(0, dishY, dishZ - 0.08 * S);
    const dishCross = makeMesh('radar_dish_vertical_rib', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.dishH * 0.84, 0.09 * S, 0.014 * S, 1, 2.4)), matArmorAlt);
    dishCross.position.set(0, dishY, dishZ - 0.08 * S);
    const iffBar = makeMesh('radar_iff_array_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.075 * S, 0.07 * S, 0.012 * S, 1, 2.4)), matTrim);
    iffBar.position.set(0, dishY + L.dishH * 0.5 + 0.05 * S, dishZ - 0.02 * S);
    const dishCrestLight = makeMesh('radar_crest_beacon', makeRoundedBox(0.16 * S, 0.045 * S, 0.055 * S, 0.01 * S, 1, 2.5), matBeacon, false);
    dishCrestLight.position.set(0, dishY + L.dishH * 0.5 + 0.105 * S, dishZ - 0.02 * S);
    radarPitchOffset.add(dishSpine, dishCross, iffBar, dishCrestLight);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`radar_back_brace_${tag}`,
            [sgn * 0.16 * S, 0.04 * S, -0.02 * S],
            [sgn * 0.56 * S, dishY, dishZ - 0.06 * S],
            0.022 * S, matSteel, { parent: radarPitchOffset });
    }

    const feedPos = [0, dishY + 0.02 * S, dishZ + 0.48 * S];
    const feedAnchors = [
        [-0.46 * S, dishY - 0.18 * S, dishZ + 0.02 * S],
        [0.46 * S, dishY - 0.18 * S, dishZ + 0.02 * S],
        [0, dishY + 0.28 * S, dishZ + 0.02 * S]
    ];
    for (const [fi, anc] of feedAnchors.entries()) {
        makeStrutBetween(`radar_feed_strut_${fi}`, anc, feedPos, 0.015 * S, matSteel, { parent: radarPitchOffset });
    }

    const feedGeo = makeLatheProfile([
        [0, -0.06 * S], [0.075 * S, -0.06 * S], [0.095 * S, 0.02 * S], [0.055 * S, 0.10 * S], [0, 0.10 * S]
    ], 12);
    feedGeo.rotateX(Math.PI * 0.5);
    const feedHorn = makeMesh('radar_feedhorn_emitter', feedGeo, matTrim);
    feedHorn.position.set(feedPos[0], feedPos[1], feedPos[2]);
    feedGeo.dispose();

    const feedLens = makeMesh('radar_transceiver_core', makeRoundedBox(0.11 * S, 0.11 * S, 0.05 * S, 0.028 * S, 1, 2.5), matRadarCore, false);
    feedLens.position.set(feedPos[0], feedPos[1], feedPos[2] - 0.055 * S);
    radarPitchOffset.add(feedHorn, feedLens);

    buildTelescopingPiston('radar_pitch_piston',
        turretPivot, [0, 0.24 * S, -0.24 * S],
        radarPitchOffset, [0, -0.04 * S, -0.14 * S],
        [0.028 * S, 0.018 * S],
        { cylinder: matTrim, rod: matSteel },
        { maxStrokeRatio: 2.1 }
    );

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.06 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);

    const axleRows = L.is6x6
        ? [['f', L.frontAxleZ, true], ['m', L.midAxleZ, false], ['r', L.rearAxleZ, false]]
        : [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]];

    for (const [axleTag, zPos, canSteer] of axleRows) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host,
                canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos],
                { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
            );
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot,
                { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 },
                { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper }
            );
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.40 * S, L.groundClearance + 0.42 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('pintle_mount', chassisPivot, [0, L.roofY + 0.05 * S, L.doorRearZ + 0.14 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });
    addSocket('custom_radar_emitter', radarPitchOffset, [feedPos[0], feedPos[1], feedPos[2] + 0.08 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(chassisPivot, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretPivot, { name: 'col_radar_array', type: 'box', parentNode: turretPivot, layer: 'vehicle' });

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