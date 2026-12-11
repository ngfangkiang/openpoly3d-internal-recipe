// Asset: rts_supply_truck | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tactical 6x6 / 4x4 RTS Supply Truck with articulated cab doors, lowering tailgate, and swappable cargo modules.

export const meta = {
    id: 'rts_supply_truck',
    name: 'RTS Supply Truck',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'cargo_transport'],
    sceneTags: ['rts', 'supply', 'truck', 'military', 'logistics', 'vehicle', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_command', options: ['olive_command', 'desert_convoy', 'arctic_logistics'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.56, min: 4.16, max: 4.96, step: 0.2 },
        cargoVariant: { type: 'select', group: 'structure', default: 'canvas_canopy', options: ['canvas_canopy', 'open_supply', 'fuel_tanker'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: '6x6 Olive Convoy',
            values: { colorway: 'olive_command', accentColor: '', chassisLength: 4.56, cargoVariant: 'canvas_canopy', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: '4x4 Desert Runner',
            values: { colorway: 'desert_convoy', accentColor: '', chassisLength: 4.16, cargoVariant: 'open_supply', openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Unloading Rig',
            values: { colorway: 'olive_command', accentColor: '', chassisLength: 4.96, cargoVariant: 'canvas_canopy', openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Arctic Night Tanker',
            values: { colorway: 'arctic_logistics', accentColor: '#00E5FF', chassisLength: 4.56, cargoVariant: 'fuel_tanker', openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Supply Hauler',
            values: { colorway: 'desert_convoy', accentColor: '#FF9E2C', chassisLength: 4.76, cargoVariant: 'open_supply', openAmount: 0.4, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_command_center', 'rts_supply_depot', 'military_armored_apc', 'tactical_fuel_crate_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_command', 'desert_convoy', 'arctic_logistics'], 'olive_command');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.16, 4.96, 4.56);
    const cargoVariant = pick(options.cargoVariant, ['canvas_canopy', 'open_supply', 'fuel_tanker'], 'canvas_canopy');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, cargoVariant, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_command: {
            armor: '#4E5D46', canvas: '#7C7558', trim: '#2A2F35', rim: '#5A6354',
            crate: '#8C6A43', tank: '#6E7A65', accent: '#FF9E2C', light: '#FFF2CC', stencil: '#E9DFC4'
        },
        desert_convoy: {
            armor: '#B79C72', canvas: '#CBB896', trim: '#322E2A', rim: '#8C7B60',
            crate: '#7A5938', tank: '#9E8A68', accent: '#E07A2E', light: '#FFE4A3', stencil: '#2D2722'
        },
        arctic_logistics: {
            armor: '#C8D3DC', canvas: '#8E9AA6', trim: '#252D38', rim: '#7C8A98',
            crate: '#5B6E82', tank: '#9FB0BE', accent: '#00E5FF', light: '#D8F6FF', stencil: '#1E2733'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_command;
    const beaconHex = resolveHex(accentColor, pal.accent);
    const headHex = resolveHex(accentColor, pal.light);
    const is6x6 = chassisLength >= 4.44;

    const lengthVal = chassisLength * S;
    const rWheelVal = 0.44 * S;
    const frontAxleZVal = lengthVal * 0.32;
    const midAxleZVal = -lengthVal * 0.16;
    const rearAxleZVal = is6x6 ? -lengthVal * 0.38 : -lengthVal * 0.30;
    const doorFrontZVal = frontAxleZVal - rWheelVal - 0.12 * S;
    const doorRearZVal = doorFrontZVal - 0.90 * S;
    const bedFrontZVal = doorRearZVal - 0.14 * S;
    const bedRearZVal = -lengthVal * 0.5 + 0.04 * S;

    const L = strictLayout({
        S,
        length: lengthVal,
        width: 2.04 * S,
        groundClearance: 0.32 * S,
        beltlineY: 1.14 * S,
        roofY: 1.94 * S,
        rWheel: rWheelVal,
        tireW: 0.32 * S,
        trackHalfW: 0.88 * S,
        frontAxleZ: frontAxleZVal,
        midAxleZ: midAxleZVal,
        rearAxleZ: rearAxleZVal,
        doorFrontZ: doorFrontZVal,
        doorRearZ: doorRearZVal,
        doorBotY: 0.48 * S,
        bedFrontZ: bedFrontZVal,
        bedRearZ: bedRearZVal,
        bedLen: bedFrontZVal - bedRearZVal,
        bedCenterZ: (bedFrontZVal + bedRearZVal) * 0.5,
        bedDeckY: 1.16 * S,
        bedWallH: 0.62 * S,
        canopyTopY: 2.38 * S,
        is6x6: is6x6 ? 1 : 0
    });

    const matArmor = makeMat('mat_truck_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.16,
        hdrClearcoat: 0.22, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matCanvas = makeMat('mat_truck_canvas', 'cloth_accent', {
        color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFrame = makeMat('mat_truck_frame', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.18, microKind: 'metal'
    });
    const matInterior = makeMat('mat_truck_interior', 'secondary_trim', {
        color: '#23282E', roughness: 0.80, metalness: 0.04, microKind: 'leather'
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#1D2126', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.38, metalness: 0.46, hdrMetalness: 0.78, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#5E6670', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'metal_hardware', {
        color: '#C93B4B', roughness: 0.32, metalness: 0.24, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_truck_steel', 'metal_hardware', {
        color: '#9AA5B1', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_truck_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86
    });
    const matCrate = makeMat('mat_truck_crate', 'wood_natural', {
        color: pal.crate, roughness: 0.74, metalness: 0.04, microKind: 'wood'
    });
    const matTank = makeMat('mat_truck_tank', 'primary_surface', {
        color: pal.tank, roughness: 0.36, metalness: 0.28, hdrMetalness: 0.65, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: headHex, roughness: 0.12, metalness: 0.05,
        emissive: headHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: headHex, dayEmissiveIntensity: 0.28,
        nightEmissive: headHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matDoorDecal = makeCanvasDecal('mat_truck_door_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.fillStyle = pal.stencil;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.beginPath();
        ctx.moveTo(56, h * 0.52);
        ctx.lineTo(106, h * 0.28);
        ctx.lineTo(156, h * 0.52);
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.font = 'bold 72px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('SUP-04', 184, h * 0.44, w - 220);
        ctx.font = 'bold 34px monospace';
        ctx.fillText('LOGISTICS CORPS', 184, h * 0.72, w - 220);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.04 });

    const matRoofDecal = makeCanvasDecal('mat_truck_roof_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stencil;
        ctx.strokeStyle = pal.stencil;
        ctx.lineWidth = 12;
        ctx.strokeRect(32, 32, w - 64, h - 64);
        ctx.font = 'bold 116px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('L-04', w * 0.5, h * 0.52, w - 96);
    }, { width: 512, height: 256, roughness: 0.64, metalness: 0.04 });

    const matHazardDecal = makeCanvasDecal('mat_truck_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#23272D';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E5A922';
        for (let x = -h; x < w + h; x += 64) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + 32, h);
            ctx.lineTo(x + 32 + h * 0.55, 0);
            ctx.lineTo(x + h * 0.55, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1B1E23';
        ctx.fillRect(w * 0.24, h * 0.20, w * 0.52, h * 0.60);
        ctx.fillStyle = '#F5E8C7';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SUPPLY CONVOY', w * 0.5, h * 0.52, w * 0.48);
    }, { width: 512, height: 128, roughness: 0.58, metalness: 0.06, transparent: false });

    const matGaugeDecal = makeCanvasDecal('mat_truck_pressure_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#ECE7D8';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#232830';
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, -Math.PI * 0.15, Math.PI * 0.22);
        ctx.stroke();
        ctx.strokeStyle = '#1F242B';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.56, cy - rad * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#1F242B';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PSI', cx, cy + rad * 0.44, rad);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.08, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_command;
        const bx = rHex(applied.accentColor, p.accent);
        const hx = rHex(applied.accentColor, p.light);
        if (matByName.mat_truck_armor) matByName.mat_truck_armor.color.set(p.armor);
        if (matByName.mat_truck_canvas) matByName.mat_truck_canvas.color.set(p.canvas);
        if (matByName.mat_truck_frame) matByName.mat_truck_frame.color.set(p.trim);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_crate) matByName.mat_truck_crate.color.set(p.crate);
        if (matByName.mat_truck_tank) matByName.mat_truck_tank.color.set(p.tank);
        if (matByName.mat_truck_headlight) {
            matByName.mat_truck_headlight.color.set(hx);
            setDayEmissive(matByName.mat_truck_headlight, hx, 0.28);
            setNightEmissive(matByName.mat_truck_headlight, hx, 1.55);
        }
        if (matByName.mat_truck_beacon) {
            matByName.mat_truck_beacon.color.set(bx);
            setDayEmissive(matByName.mat_truck_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_truck_beacon, bx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const axleSpecs = is6x6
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
        hoodLength: L.length * 0.5 - L.doorFrontZ,
        hoodSlopeDrop: 0.10 * S,
        trunkLength: 0.20 * S,
        trunkSlopeDrop: 0.015 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: axleSpecs
    });
    const lowerChassis = markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matArmor));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    // Front armored bumper, winch fairlead, brush guard & recessed radiator grille
    const frontZ = L.length * 0.5;
    const frontBumper = markNamedPart(makeMesh(
        'front_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.04, 0.24 * S, 0.26 * S, 0.022 * S, 2, 2.4)),
        matFrame
    ));
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, frontZ + 0.04 * S);
    chassisPivot.add(frontBumper);

    const winchDrumGeo = makeLatheProfile([[0, -0.18 * S], [0.068 * S, -0.18 * S], [0.068 * S, 0.18 * S], [0, 0.18 * S]], 12);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('front_winch_drum', winchDrumGeo, matSteel);
    winchDrum.position.set(0, L.groundClearance + 0.16 * S, frontZ + 0.14 * S);
    chassisPivot.add(winchDrum);
    winchDrumGeo.dispose();

    const grille = markNamedPart(makeMesh(
        'front_radiator_grille',
        makeRecessedPanel(L.width * 0.54, 0.38 * S, 0.09 * S, 0.032 * S, 0.052 * S, 0.010 * S),
        matFrame
    ));
    grille.position.set(0, L.groundClearance + 0.52 * S, frontZ - 0.006 * S);
    chassisPivot.add(grille);

    for (let i = -2; i <= 2; i++) {
        const slat = makeMesh(
            `grille_slat_${i + 3}`,
            makeRoundedBox(0.030 * S, 0.30 * S, 0.028 * S, 0.006 * S, 1, 2.5),
            matSteel
        );
        slat.position.set(i * 0.18 * S, L.groundClearance + 0.52 * S, frontZ + 0.024 * S);
        chassisPivot.add(slat);
    }

    // Hood side intake louvers using upAxis '+x'/'-x'
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(
            `hood_louver_${tag}`,
            makeRecessedPanel(0.055 * S, 0.18 * S, 0.54 * S, 0.020 * S, 0.030 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matFrame
        );
        louver.position.set(sgn * (L.width * 0.5 - 0.005 * S), L.beltlineY - 0.22 * S, L.doorFrontZ + 0.44 * S);
        chassisPivot.add(louver);

        const towHook = makeMesh(
            `front_tow_hook_${tag}`,
            makeRoundedBox(0.07 * S, 0.09 * S, 0.11 * S, 0.016 * S, 1, 2.4),
            matCaliper
        );
        towHook.position.set(sgn * 0.58 * S, L.groundClearance + 0.14 * S, frontZ + 0.18 * S);
        chassisPivot.add(towHook);

        const hlY = L.groundClearance + 0.54 * S;
        const hlBezel = makeMesh(
            `headlight_bezel_${tag}`,
            makeRecessedPanel(0.28 * S, 0.18 * S, 0.08 * S, 0.024 * S, 0.040 * S, 0.008 * S),
            matFrame
        );
        hlBezel.position.set(sgn * 0.76 * S, hlY, frontZ - 0.008 * S);
        const hlLens = makeMesh(
            `headlight_lens_${tag}`,
            makeRoundedBox(0.20 * S, 0.11 * S, 0.028 * S, 0.010 * S, 1, 2.6),
            matHeadlight, false
        );
        hlLens.position.set(sgn * 0.76 * S, hlY, frontZ + 0.018 * S);
        chassisPivot.add(hlBezel, hlLens);

        // Cab side step running board under door
        const stepBar = makeMesh(
            `cab_step_${tag}`,
            makeRoundedBox(0.18 * S, 0.055 * S, (L.doorFrontZ - L.doorRearZ) * 0.88, 0.012 * S, 2, 2.4),
            matFrame
        );
        stepBar.position.set(sgn * (L.width * 0.5 + 0.04 * S), L.groundClearance + 0.06 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(stepBar);
    }

    // Cab greenhouse, articulated doors, side mirrors, and interior
    const gh = buildVehicleGreenhouse('truck_cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.46,
        roofHalfW: L.width * 0.42,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.16 * S,
        rearBotZ: L.doorRearZ - 0.06 * S,
        rearTopZ: L.doorRearZ - 0.02 * S,
        roofThick: 0.075 * S,
        pillarRadius: 0.044 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matArmor, trim: matFrame, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matArmor, trim: matFrame, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matArmor, trim: matFrame, glass: matGlass }, { scale: S });

        mountSurfaceDecal(
            `door_stencil_${side}`,
            door.outerPanel,
            matDoorDecal,
            [0.54 * S, 0.27 * S],
            { face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.005 * S, offsetUV: [0, -0.04 * S], parent: door.doorHost }
        );
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S, hudColor: beaconHex
    }, { trim: matFrame, interior: matInterior });

    // Cab roof stencil, tactical rack, floodlights, convoy beacon, exhaust stack & whip antenna (asymmetry!)
    mountSurfaceDecal(
        'cab_roof_stencil',
        gh.roofMesh,
        matRoofDecal,
        [0.72 * S, 0.36 * S],
        { face: '+y', surfaceOffset: 0.005 * S, offsetUV: [0, 0.10 * S], parent: chassisPivot }
    );

    const roofRackBar = makeMesh('cab_roof_light_mount', makeRoundedBox(1.18 * S, 0.055 * S, 0.12 * S, 0.012 * S, 2, 2.4), matFrame);
    roofRackBar.position.set(0, L.roofY + 0.065 * S, gh.frontTopZ - 0.10 * S);
    chassisPivot.add(roofRackBar);
    for (const sgn of [-1, 1]) {
        const roofLamp = makeMesh(`roof_floodlight_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.18 * S, 0.08 * S, 0.09 * S, 0.014 * S, 1, 2.5), matFrame);
        roofLamp.position.set(sgn * 0.44 * S, L.roofY + 0.115 * S, gh.frontTopZ - 0.09 * S);
        const roofLens = makeMesh(`roof_floodlens_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.055 * S, 0.025 * S, 0.006 * S, 1, 2.5), matHeadlight, false);
        roofLens.position.set(sgn * 0.44 * S, L.roofY + 0.115 * S, gh.frontTopZ - 0.042 * S);
        chassisPivot.add(roofLamp, roofLens);
    }

    const beaconBase = makeMesh('convoy_beacon_base', makeRoundedBox(0.16 * S, 0.055 * S, 0.16 * S, 0.014 * S, 1, 2.4), matFrame);
    beaconBase.position.set(0.16 * S, L.roofY + 0.095 * S, gh.frontTopZ - 0.10 * S);
    const beaconDomeGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.062 * S, 0.085 * S], [0.042 * S, 0.118 * S], [0, 0.128 * S]], 12);
    const beaconDome = makeMesh('convoy_beacon_dome', beaconDomeGeo, matBeacon, false);
    beaconDome.position.set(0.16 * S, L.roofY + 0.115 * S, gh.frontTopZ - 0.10 * S);
    chassisPivot.add(beaconBase, beaconDome);
    beaconDomeGeo.dispose();

    // Left-side vertical exhaust snorkel stack (macro asymmetry #1)
    const stackPath = [
        [L.width * 0.48, L.groundClearance + 0.25 * S, L.doorRearZ - 0.08 * S],
        [L.width * 0.48, L.roofY + 0.18 * S, L.doorRearZ - 0.08 * S],
        [L.width * 0.48, L.roofY + 0.30 * S, L.doorRearZ - 0.16 * S]
    ];
    const exhaustStack = markNamedPart(makeMesh('cab_exhaust_stack', makeTaperedTube(stackPath, [0.052 * S, 0.048 * S, 0.044 * S], 14, 10), matFrame));
    const heatShield = makeMesh('exhaust_heat_shield', makeRoundedBox(0.13 * S, 0.72 * S, 0.13 * S, 0.025 * S, 2, 2.4), matSteel);
    heatShield.position.set(L.width * 0.48, L.beltlineY + 0.34 * S, L.doorRearZ - 0.08 * S);
    chassisPivot.add(exhaustStack, heatShield);

    // Right-side whip comms antenna (macro asymmetry #2)
    const antBase = makeMesh('comms_antenna_base', makeRoundedBox(0.09 * S, 0.10 * S, 0.09 * S, 0.014 * S, 1, 2.4), matFrame);
    antBase.position.set(-L.width * 0.38, L.roofY + 0.06 * S, L.doorRearZ + 0.06 * S);
    const antWhip = makeMesh(
        'comms_antenna_whip',
        makeTaperedTube([
            [-L.width * 0.38, L.roofY + 0.10 * S, L.doorRearZ + 0.06 * S],
            [-L.width * 0.39, L.roofY + 0.56 * S, L.doorRearZ - 0.02 * S],
            [-L.width * 0.41, L.roofY + 0.96 * S, L.doorRearZ - 0.14 * S]
        ], [0.016 * S, 0.010 * S, 0.005 * S], 10, 6),
        matSteel
    );
    chassisPivot.add(antBase, antWhip);

    // Under-bed asymmetric utility gear: right fuel tank + left tool locker
    const fuelSaddleGeo = makeLatheProfile([[0, -0.34 * S], [0.16 * S, -0.34 * S], [0.16 * S, 0.34 * S], [0, 0.34 * S]], 14);
    fuelSaddleGeo.rotateX(Math.PI * 0.5);
    const fuelSaddle = makeMesh('underbed_fuel_tank_r', fuelSaddleGeo, matFrame);
    fuelSaddle.position.set(-L.width * 0.42, L.groundClearance + 0.24 * S, (L.doorRearZ + (is6x6 ? L.midAxleZ : L.rearAxleZ)) * 0.5 + 0.10 * S);
    chassisPivot.add(fuelSaddle);
    fuelSaddleGeo.dispose();

    const toolLocker = makeMesh('underbed_tool_box_l', makeRoundedBox(0.32 * S, 0.30 * S, 0.62 * S, 0.020 * S, 2, 2.4), matFrame);
    toolLocker.position.set(L.width * 0.40, L.groundClearance + 0.24 * S, (L.doorRearZ + (is6x6 ? L.midAxleZ : L.rearAxleZ)) * 0.5 + 0.10 * S);
    chassisPivot.add(toolLocker);

    // Cargo flatbed deck, headache rack, side walls, and articulated rear tailgate
    const bedFloor = markNamedPart(makeMesh(
        'cargo_bed_floor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.12 * S, L.bedLen, 0.016 * S, 2, 2.4)),
        matFrame
    ));
    bedFloor.position.set(0, L.bedDeckY - 0.04 * S, L.bedCenterZ);
    chassisPivot.add(bedFloor);

    const bedFrontWall = makeMesh(
        'cargo_headache_wall',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, L.bedWallH + 0.24 * S, 0.09 * S, 0.016 * S, 2, 2.4)),
        matArmor
    );
    bedFrontWall.position.set(0, L.bedDeckY + (L.bedWallH + 0.24 * S) * 0.5 - 0.02 * S, L.bedFrontZ - 0.04 * S);
    chassisPivot.add(bedFrontWall);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = markNamedPart(makeMesh(
            `cargo_sidewall_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.bedWallH, L.bedLen - 0.08 * S, 0.014 * S, 2, 2.4)),
            matArmor
        ));
        sideWall.position.set(sgn * (L.width * 0.5 - 0.03 * S), L.bedDeckY + L.bedWallH * 0.5 - 0.02 * S, L.bedCenterZ);
        chassisPivot.add(sideWall);

        for (let k = 0; k < 4; k++) {
            const zStake = L.bedRearZ + 0.24 * S + (k / 3) * (L.bedLen - 0.48 * S);
            const stake = makeMesh(
                `bed_stake_${tag}_${k + 1}`,
                makeRoundedBox(0.045 * S, L.bedWallH * 0.94, 0.065 * S, 0.008 * S, 1, 2.4),
                matFrame
            );
            stake.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.bedDeckY + L.bedWallH * 0.48, zStake);
            chassisPivot.add(stake);
        }
    }

    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedDeckY, L.bedRearZ + 0.02 * S], {
        role: 'tailgate_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-105, 0] }, defaultOpenRatio: 0
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-openAmount * 1.45, 0, 0] });
    const tailgatePanel = markNamedPart(makeMesh(
        'cargo_tailgate_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.92, L.bedWallH, 0.085 * S, 0.014 * S, 2, 2.4)),
        matArmor
    ));
    tailgatePanel.position.set(0, L.bedWallH * 0.5, 0);
    tailgateOffset.add(tailgatePanel);

    mountSurfaceDecal(
        'tailgate_hazard_decal',
        tailgatePanel,
        matHazardDecal,
        [L.width * 0.78, 0.22 * S],
        { face: '-z', surfaceOffset: 0.005 * S, offsetUV: [0, -0.06 * S], parent: tailgateOffset }
    );

    // Cargo Variant Superstructures (structure knob adds/removes major silhouette meshes)
    const bedInnerW = L.width - 0.22 * S;
    if (cargoVariant === 'canvas_canopy') {
        const canopyH = L.canopyTopY - (L.bedDeckY + L.bedWallH);
        const halfW = L.width * 0.49;
        const archPts = [
            [-halfW, 0],
            [-halfW, canopyH * 0.42],
            [-halfW * 0.84, canopyH * 0.84],
            [-halfW * 0.42, canopyH * 0.98],
            [0, canopyH * 1.02],
            [halfW * 0.42, canopyH * 0.98],
            [halfW * 0.84, canopyH * 0.84],
            [halfW, canopyH * 0.42],
            [halfW, 0]
        ];
        const hoopCount = 4;
        const canopyStations = [];
        const canopyPath = [];
        for (let i = 0; i <= 8; i++) {
            const u = i / 8;
            const zPos = L.bedRearZ + 0.04 * S + u * (L.bedLen - 0.08 * S);
            const ribWave = Math.abs(Math.sin(u * Math.PI * (hoopCount - 1)));
            const sc = 0.985 + 0.025 * (1 - ribWave);
            canopyPath.push([0, L.bedDeckY + L.bedWallH - 0.04 * S, zPos]);
            canopyStations.push({ t: u, profile: archPts, scaleX: sc, scaleY: sc });
        }
        const canopyGeo = makeLoftSurface(canopyPath, canopyStations, {
            tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
        const canopyMesh = markNamedPart(makeMesh('cargo_canvas_canopy', canopyGeo, matCanvas));
        chassisPivot.add(canopyMesh);
        canopyGeo.dispose();

        // Canvas rear rolled flap + exposed interior crates visible when tailgate opens
        const rolledFlapGeo = makeLatheProfile([[0, -halfW * 0.88], [0.095 * S, -halfW * 0.88], [0.095 * S, halfW * 0.88], [0, halfW * 0.88]], 12);
        rolledFlapGeo.rotateZ(Math.PI * 0.5);
        const rolledFlap = makeMesh('canopy_rear_roll', rolledFlapGeo, matCanvas);
        rolledFlap.position.set(0, L.canopyTopY - 0.14 * S, L.bedRearZ + 0.04 * S);
        chassisPivot.add(rolledFlap);
        rolledFlapGeo.dispose();

        for (let h = 0; h < hoopCount; h++) {
            const zHoop = L.bedRearZ + 0.14 * S + (h / (hoopCount - 1)) * (L.bedLen - 0.28 * S);
            for (const sgn of [-1, 1]) {
                const tieHook = makeMesh(`canopy_tie_${h + 1}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.09 * S, 0.045 * S, 0.008 * S, 1, 2.4), matFrame);
                tieHook.position.set(sgn * (L.width * 0.5 + 0.006 * S), L.bedDeckY + L.bedWallH - 0.04 * S, zHoop);
                chassisPivot.add(tieHook);
            }
        }

        const innerCrate = makeMesh('canopy_interior_crate', makeRoundedBox(0.76 * S, 0.52 * S, 0.72 * S, 0.02 * S, 2, 2.4), matCrate);
        innerCrate.position.set(-0.28 * S, L.bedDeckY + 0.28 * S, L.bedRearZ + 0.56 * S);
        chassisPivot.add(innerCrate);
    } else if (cargoVariant === 'open_supply') {
        const crateA = markNamedPart(makeMesh(
            'supply_crate_large',
            bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.68 * S, 0.96 * S, 0.024 * S, 2, 2.4)),
            matCrate
        ));
        crateA.position.set(0.36 * S, L.bedDeckY + 0.36 * S, L.bedFrontZ - 0.62 * S);
        const crateALid = makeMesh('supply_crate_large_lid', makeRoundedBox(0.88 * S, 0.09 * S, 1.00 * S, 0.016 * S, 2, 2.4), matFrame);
        crateALid.position.set(0.36 * S, L.bedDeckY + 0.70 * S, L.bedFrontZ - 0.62 * S);

        const crateB = markNamedPart(makeMesh(
            'supply_crate_ammo',
            bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.54 * S, 0.82 * S, 0.020 * S, 2, 2.4)),
            matCrate
        ));
        crateB.position.set(-0.38 * S, L.bedDeckY + 0.29 * S, L.bedRearZ + 0.66 * S);
        const crateBTop = makeMesh('supply_crate_med', makeRoundedBox(0.58 * S, 0.36 * S, 0.58 * S, 0.018 * S, 2, 2.4), matArmor);
        crateBTop.position.set(-0.34 * S, L.bedDeckY + 0.72 * S, L.bedRearZ + 0.68 * S);
        crateBTop.rotation.y = 0.14;
        chassisPivot.add(crateA, crateALid, crateB, crateBTop);

        const rDrum = 0.24 * S;
        const drumH = 0.78 * S;
        const drumGeo = makeLatheProfile([
            [0, 0], [rDrum, 0], [rDrum * 1.04, drumH * 0.06], [rDrum, drumH * 0.10],
            [rDrum, drumH * 0.32], [rDrum * 1.06, drumH * 0.35], [rDrum, drumH * 0.38],
            [rDrum, drumH * 0.62], [rDrum * 1.06, drumH * 0.65], [rDrum, drumH * 0.68],
            [rDrum, drumH * 0.90], [rDrum * 1.04, drumH * 0.94], [rDrum, drumH], [0, drumH]
        ], 14);
        const drumPositions = [
            [-0.44 * S, L.bedDeckY + 0.01 * S, L.bedFrontZ - 0.44 * S],
            [0.42 * S, L.bedDeckY + 0.01 * S, L.bedRearZ + 0.58 * S]
        ];
        for (const [idx, dp] of drumPositions.entries()) {
            const drum = makeMesh(`supply_fuel_drum_${idx + 1}`, drumGeo, idx === 0 ? matCaliper : matTank);
            drum.position.set(dp[0], dp[1], dp[2]);
            chassisPivot.add(drum);
        }
        drumGeo.dispose();

        // Ratchet cargo tie-down straps across the bed
        for (const zStrap of [L.bedCenterZ + 0.38 * S, L.bedCenterZ - 0.36 * S]) {
            const strap = makeMesh(
                `cargo_strap_${zStrap > L.bedCenterZ ? 'f' : 'r'}`,
                makeTaperedTube([
                    [-bedInnerW * 0.52, L.bedDeckY + L.bedWallH * 0.8, zStrap],
                    [-bedInnerW * 0.35, L.bedDeckY + 0.82 * S, zStrap],
                    [bedInnerW * 0.35, L.bedDeckY + 0.82 * S, zStrap],
                    [bedInnerW * 0.52, L.bedDeckY + L.bedWallH * 0.8, zStrap]
                ], 0.022 * S, 12, 6, { profile: 'strap' }),
                matBrass
            );
            chassisPivot.add(strap);
        }
    } else {
        // Armored twin fuel tanker cistern superstructure
        const tankLen = L.bedLen - 0.38 * S;
        const rTank = 0.40 * S;
        const tankGeo = makeLatheProfile([
            [0, -tankLen * 0.5],
            [rTank * 0.62, -tankLen * 0.48],
            [rTank, -tankLen * 0.40],
            [rTank, tankLen * 0.40],
            [rTank * 0.62, tankLen * 0.48],
            [0, tankLen * 0.5]
        ], 16);
        tankGeo.rotateX(Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tank = markNamedPart(makeMesh(`fuel_cistern_${tag}`, tankGeo, matTank));
            tank.position.set(sgn * 0.44 * S, L.bedDeckY + rTank + 0.14 * S, L.bedCenterZ + 0.04 * S);
            chassisPivot.add(tank);

            const hatchGeo = makeLatheProfile([[0, 0], [0.14 * S, 0], [0.14 * S, 0.07 * S], [0.11 * S, 0.09 * S], [0, 0.09 * S]], 12);
            const hatch = makeMesh(`tank_filler_hatch_${tag}`, hatchGeo, matBrass);
            hatch.position.set(sgn * 0.44 * S, L.bedDeckY + rTank * 2 + 0.13 * S, L.bedCenterZ + 0.24 * S);
            chassisPivot.add(hatch);
            hatchGeo.dispose();
        }
        tankGeo.dispose();

        for (let b = 0; b < 3; b++) {
            const zBolster = L.bedRearZ + 0.44 * S + (b / 2) * (L.bedLen - 0.88 * S);
            const bolster = makeMesh(`tank_bolster_${b + 1}`, makeRoundedBox(bedInnerW * 0.94, 0.24 * S, 0.12 * S, 0.014 * S, 2, 2.4), matFrame);
            bolster.position.set(0, L.bedDeckY + 0.14 * S, zBolster);
            chassisPivot.add(bolster);
        }

        const catwalk = makeMesh('tank_top_catwalk', makeRoundedBox(0.32 * S, 0.045 * S, tankLen * 0.84, 0.010 * S, 1, 2.4), matSteel);
        catwalk.position.set(0, L.bedDeckY + rTank * 2 + 0.14 * S, L.bedCenterZ + 0.04 * S);
        const pumpBox = makeMesh('tank_rear_pump_box', makeRoundedBox(0.68 * S, 0.42 * S, 0.22 * S, 0.018 * S, 2, 2.4), matFrame);
        pumpBox.position.set(0, L.bedDeckY + 0.36 * S, L.bedRearZ + 0.20 * S);
        const gaugeBezelGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0, 0.045 * S]], 14);
        gaugeBezelGeo.rotateX(-Math.PI * 0.5);
        const gaugeBezel = makeMesh('pump_pressure_gauge', gaugeBezelGeo, matSteel);
        gaugeBezel.position.set(0.16 * S, L.bedDeckY + 0.44 * S, L.bedRearZ + 0.08 * S);
        chassisPivot.add(catwalk, pumpBox, gaugeBezel);
        gaugeBezelGeo.dispose();

        mountSurfaceDecal(
            'pump_gauge_face',
            gaugeBezel,
            matGaugeDecal,
            [0.16 * S, 0.16 * S],
            { face: '-z', shape: 'circle', surfaceOffset: 0.004 * S, parent: chassisPivot }
        );

        const levelBar = makeMesh('fuel_level_indicator', makeRoundedBox(0.06 * S, 0.28 * S, 0.03 * S, 0.008 * S, 1, 2.5), matBeacon, false);
        levelBar.position.set(-0.18 * S, L.bedDeckY + 0.40 * S, L.bedRearZ + 0.085 * S);
        chassisPivot.add(levelBar);
    }

    // Rear bumper, taillights, pintle tow hook, and mudflaps (back_34 polish)
    const rearZ = -L.length * 0.5;
    const rearBumper = markNamedPart(makeMesh(
        'rear_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.20 * S, 0.22 * S, 0.020 * S, 2, 2.4)),
        matFrame
    ));
    rearBumper.position.set(0, L.groundClearance + 0.16 * S, rearZ - 0.02 * S);
    const pintleHook = makeMesh('rear_pintle_hook', makeRoundedBox(0.14 * S, 0.14 * S, 0.16 * S, 0.024 * S, 2, 2.4), matSteel);
    pintleHook.position.set(0, L.groundClearance + 0.16 * S, rearZ - 0.14 * S);
    chassisPivot.add(rearBumper, pintleHook);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.12 * S, 0.065 * S, 0.020 * S, 0.030 * S, 0.006 * S), matFrame);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.74 * S, L.groundClearance + 0.18 * S, rearZ - 0.105 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.070 * S, 0.024 * S, 0.008 * S, 1, 2.5), matTailLight, false);
        tlLens.position.set(sgn * 0.74 * S, L.groundClearance + 0.18 * S, rearZ - 0.132 * S);
        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(0.34 * S, 0.34 * S, 0.026 * S, 0.006 * S, 1, 2.4), matInterior);
        mudflap.position.set(sgn * L.trackHalfW, L.groundClearance + 0.04 * S, L.rearAxleZ - L.rWheel - 0.06 * S);
        chassisPivot.add(tlBezel, tlLens, mudflap);
    }

    // Axles, fenders, steering knuckles & heavy 6x6 / 4x4 tactical wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleRows = is6x6
        ? [['f', L.frontAxleZ, true], ['m', L.midAxleZ, false], ['r', L.rearAxleZ, false]]
        : [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]];

    for (const [axleTag, zPos, canSteer] of axleRows) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.056 * S, matFrame, { parent: chassisPivot });
        const diffHousing = makeMesh(`axle_diff_${axleTag}`, makeRoundedBox(0.24 * S, 0.22 * S, 0.22 * S, 0.05 * S, 2, 2.2), matFrame);
        diffHousing.position.set(0, L.rWheel, zPos);
        chassisPivot.add(diffHousing);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matFrame);
            flare.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(
                `wheel_${axleTag}${side}_pivot`,
                host,
                canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos],
                { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
            );
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // Sockets & Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.42 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.bedDeckY + 0.03 * S, L.bedCenterZ + L.bedLen * 0.22], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cargo_slot_2', chassisPivot, [0, L.bedDeckY + 0.03 * S, L.bedCenterZ - L.bedLen * 0.22], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('pintle_mount', chassisPivot, [0, L.groundClearance + 0.16 * S, rearZ - 0.18 * S], [0, Math.PI, 0], { accepts: ['prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(tailgatePivot, { name: 'col_truck_tailgate', type: 'box', parentNode: tailgatePivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}