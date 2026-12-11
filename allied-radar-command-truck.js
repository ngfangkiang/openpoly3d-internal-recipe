// Asset: allied_radar_command_truck | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// 6x6 Armored Tactical Radar Command Truck with Slew/Elevation Dish & Openable Cab Doors
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle

export const meta = {
    id: 'allied_radar_command_truck',
    name: 'Allied Radar Command Truck',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'rotating_radar'],
    sceneTags: ['vehicle', 'truck', 'military', 'radar', 'command', 'tactical', 'allied'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_olive', options: ['allied_olive', 'desert_shield', 'arctic_recon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.80, min: 4.40, max: 5.20, step: 0.20 },
        hasSatcomMast: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Allied Olive Command',
            values: { colorway: 'allied_olive', accentColor: '', chassisLength: 4.80, hasSatcomMast: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Desert Recon',
            values: { colorway: 'desert_shield', accentColor: '', chassisLength: 4.40, hasSatcomMast: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Deployed Command',
            values: { colorway: 'allied_olive', accentColor: '', chassisLength: 5.20, hasSatcomMast: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Arctic Night Watch',
            values: { colorway: 'arctic_recon', accentColor: '#00E5FF', chassisLength: 4.60, hasSatcomMast: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Relay Active',
            values: { colorway: 'desert_shield', accentColor: '#FF9E2C', chassisLength: 5.00, hasSatcomMast: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['allied_armored_apc', 'mobile_sam_launcher_truck', 'field_command_bunker', 'tactical_recon_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCurvedPatch, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_olive', 'desert_shield', 'arctic_recon'], 'allied_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.40, 5.20, 4.80);
    const hasSatcomMast = options.hasSatcomMast !== undefined ? Boolean(options.hasSatcomMast) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasSatcomMast, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        allied_olive: { body: '#4F6248', armor: '#3B4A36', trim: '#252B28', rim: '#5A6856', caliper: '#D4A24C', dish: '#64765C', light: '#00E5FF', star: '#F4F1E6' },
        desert_shield: { body: '#C4A87C', armor: '#9E855D', trim: '#2E2A25', rim: '#8C7A5B', caliper: '#D96B27', dish: '#D2BC96', light: '#FF9E2C', star: '#2E2A25' },
        arctic_recon: { body: '#DCE5EE', armor: '#8B9AA8', trim: '#222831', rim: '#6F7D8C', caliper: '#00E5FF', dish: '#C7D3DF', light: '#00E5FF', star: '#222831' }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_olive;
    const lightHex = resolveHex(accentColor, pal.light);

    const len = chassisLength * S;
    const rearAxleZ = -len * 0.36;
    const midAxleZ = rearAxleZ + 1.06 * S;
    const frontAxleZ = len * 0.32;
    const doorFrontZ = frontAxleZ - 0.54 * S;
    const doorRearZ = doorFrontZ - 0.86 * S;
    const shelterFrontZ = doorRearZ - 0.20 * S;
    const shelterRearZ = -len * 0.5 + 0.10 * S;

    const L = strictLayout({
        S,
        length: len,
        width: 2.16 * S,
        groundClearance: 0.36 * S,
        beltlineY: 1.26 * S,
        roofY: 2.04 * S,
        shelterTopY: 2.22 * S,
        rWheel: 0.44 * S,
        tireW: 0.34 * S,
        trackHalfW: 0.94 * S,
        frontAxleZ,
        midAxleZ,
        rearAxleZ,
        doorFrontZ,
        doorRearZ,
        doorBotY: 0.50 * S,
        shelterFrontZ,
        shelterRearZ,
        shelterLen: shelterFrontZ - shelterRearZ,
        shelterCenterZ: (shelterFrontZ + shelterRearZ) * 0.5,
        radarZ: (shelterFrontZ + shelterRearZ) * 0.5 - 0.08 * S,
        trunnionH: 0.44 * S
    });

    const sm = roleProfile.smoothness || 2.35;
    const matBody = makeMat('mat_truck_body', 'primary_surface', { color: pal.body, roughness: 0.56, metalness: 0.10, microKind: 'panel_lines' });
    const matArmor = makeMat('mat_truck_armor', 'secondary_trim', { color: pal.armor, roughness: 0.64, metalness: 0.14, microKind: 'panel_lines' });
    const matDish = makeMat('mat_radar_dish', 'primary_surface', { color: pal.dish, roughness: 0.44, metalness: 0.22, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'rubber' });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', { color: '#1F232A', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', { color: pal.rim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.34, metalness: 0.22, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', { color: '#CFD8E2', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_truck_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_truck_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30, nightEmissive: lightHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matAmber = makeMat('mat_truck_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matLiveryDecal = makeCanvasDecal('mat_allied_livery_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.star;
        ctx.strokeStyle = pal.star;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(104, h * 0.5, 68, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const aOuter = -Math.PI * 0.5 + (i * Math.PI * 2) / 5;
            const aInner = aOuter + Math.PI / 5;
            const ox = 104 + Math.cos(aOuter) * 52;
            const oy = h * 0.5 + Math.sin(aOuter) * 52;
            const ix = 104 + Math.cos(aInner) * 22;
            const iy = h * 0.5 + Math.sin(aInner) * 22;
            if (i === 0) ctx.moveTo(ox, oy);
            else ctx.lineTo(ox, oy);
            ctx.lineTo(ix, iy);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(194, h * 0.5 - 38, 286, 8);
        ctx.fillRect(194, h * 0.5 + 32, 286, 6);
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('CMD-07', 198, h * 0.5 - 8, 280);
        ctx.font = 'bold 20px monospace';
        ctx.fillText('ALLIED RADAR CORPS', 198, h * 0.5 + 18, 280);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.05 });

    const matScopeDecal = makeCanvasDecal('mat_radar_scope_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0A1E1B';
        ctx.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = '#00E5A0';
        ctx.lineWidth = 3;
        for (const r of [34, 68, 102]) {
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx - 110, cy);
        ctx.lineTo(cx + 110, cy);
        ctx.moveTo(cx, cy - 110);
        ctx.lineTo(cx, cy + 110);
        ctx.stroke();
        ctx.fillStyle = 'rgba(0, 229, 160, 0.28)';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, 104, -0.85, -0.15);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#80FFD4';
        for (const [bx, by] of [[cx + 38, cy - 44], [cx - 52, cy + 28], [cx + 62, cy + 18]]) {
            ctx.beginPath();
            ctx.arc(bx, by, 6, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.05,
        emissive: '#00E5A0', emissiveIntensity: nightMode ? 1.1 : 0.45,
        dayEmissive: '#00E5A0', dayEmissiveIntensity: 0.45, nightEmissive: '#00E5A0', nightEmissiveIntensity: 1.1, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_olive;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_armor) matByName.mat_truck_armor.color.set(p.armor);
        if (matByName.mat_radar_dish) matByName.mat_radar_dish.color.set(p.dish);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_truck_light) {
            matByName.mat_truck_light.color.set(lx);
            setDayEmissive(matByName.mat_truck_light, lx, 0.30);
            setNightEmissive(matByName.mat_truck_light, lx, 1.50);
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
        hoodSlopeDrop: 0.10 * S,
        trunkSlopeDrop: 0.0,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW },
            { z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.24 * S, 0.26 * S, 0.028 * S, 2, sm)), matArmor);
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.04 * S);
    const skidPlate = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.66, 0.14 * S, 0.22 * S, 0.018 * S, 2, sm)), matTrim);
    skidPlate.position.set(0, L.groundClearance + 0.02 * S, L.length * 0.5 - 0.04 * S);
    skidPlate.rotation.x = 0.36;
    const frontGrille = makeMesh('front_armored_grille', makeRecessedPanel(L.width * 0.58, 0.36 * S, 0.09 * S, 0.032 * S, 0.048 * S, 0.010 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.54 * S, L.length * 0.5 - 0.01 * S);
    const rearBumper = makeMesh('rear_heavy_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.22 * S, 0.22 * S, 0.024 * S, 2, sm)), matArmor);
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.length * 0.5 - 0.03 * S);
    const towHook = makeMesh('rear_tow_pintle', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.18 * S, 0.022 * S, 2, sm)), matTrim);
    towHook.position.set(0, L.groundClearance + 0.12 * S, -L.length * 0.5 - 0.14 * S);
    chassisPivot.add(frontBumper, skidPlate, frontGrille, rearBumper, towHook);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const brushUpright = makeMesh(`bullbar_post_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.44 * S, 0.065 * S, 0.012 * S, 2, sm)), matTrim);
        brushUpright.position.set(sgn * 0.44 * S, L.groundClearance + 0.46 * S, L.length * 0.5 + 0.09 * S);
        const hoodVent = makeMesh(`hood_louver_${tag}`, makeRecessedPanel(0.42 * S, 0.05 * S, 0.34 * S, 0.022 * S, 0.024 * S, 0.006 * S, { upAxis: '+y' }), matArmor);
        hoodVent.position.set(sgn * 0.36 * S, L.beltlineY - 0.04 * S, L.frontAxleZ - 0.02 * S);
        chassisPivot.add(brushUpright, hoodVent);
    }
    const bullbarTop = makeMesh('bullbar_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.065 * S, 0.065 * S, 0.014 * S, 2, sm)), matTrim);
    bullbarTop.position.set(0, L.groundClearance + 0.65 * S, L.length * 0.5 + 0.09 * S);
    chassisPivot.add(bullbarTop);

    const gh = buildVehicleGreenhouse('truck_cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.46,
        roofHalfW: L.width * 0.41,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.26 * S,
        rearBotZ: L.doorRearZ - 0.14 * S,
        rearTopZ: L.doorRearZ - 0.08 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matArmor, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.04 * S, hudColor: lightHex
    }, { trim: matTrim });

    const cabRackFrame = makeMesh('cab_roof_rack', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.72, 0.055 * S, 0.62 * S, 0.014 * S, 2, sm)), matTrim);
    cabRackFrame.position.set(0, L.roofY + 0.045 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.14 * S);
    const strobeBase = makeMesh('cab_strobe_base', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.05 * S, 0.18 * S, 0.012 * S, 2, sm)), matTrim);
    strobeBase.position.set(0, L.roofY + 0.085 * S, L.doorFrontZ - 0.34 * S);
    const strobeBar = makeMesh('cab_strobe_bar', makeRoundedBox(0.68 * S, 0.075 * S, 0.14 * S, 0.018 * S, 2, 2.5), matAmber, false);
    strobeBar.position.set(0, L.roofY + 0.135 * S, L.doorFrontZ - 0.34 * S);
    chassisPivot.add(cabRackFrame, strobeBase, strobeBar);

    const shelterH = L.shelterTopY - (L.beltlineY - 0.06 * S);
    const shelterMesh = markNamedPart(makeMesh('command_shelter_body', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, shelterH, L.shelterLen, 0.055 * S, 2, sm)), matBody));
    shelterMesh.position.set(0, (L.beltlineY - 0.06 * S) + shelterH * 0.5, L.shelterCenterZ);
    chassisPivot.add(shelterMesh);

    const shelterRoofCap = makeMesh('shelter_roof_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.06 * S, L.shelterLen * 0.92, 0.020 * S, 2, sm)), matArmor);
    shelterRoofCap.position.set(0, L.shelterTopY + 0.02 * S, L.shelterCenterZ);
    chassisPivot.add(shelterRoofCap);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideArmor = makeMesh(`shelter_side_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, shelterH * 0.56, L.shelterLen * 0.82, 0.016 * S, 2, sm)), matArmor);
        sideArmor.position.set(sgn * (L.width * 0.48 + 0.012 * S), L.beltlineY + shelterH * 0.44, L.shelterCenterZ);
        const sideVent = makeMesh(`shelter_side_vent_${tag}`, makeRecessedPanel(0.065 * S, 0.34 * S, 0.48 * S, 0.024 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideVent.position.set(sgn * (L.width * 0.48 + 0.028 * S), L.beltlineY + shelterH * 0.64, L.shelterFrontZ - 0.40 * S);
        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(L.tireW * 1.08, 0.34 * S, 0.03 * S, 0.008 * S, 1, 2.4), matTrim);
        mudflap.position.set(sgn * L.trackHalfW, L.groundClearance + 0.04 * S, L.rearAxleZ - L.rWheel - 0.07 * S);
        chassisPivot.add(sideArmor, sideVent, mudflap);

        mountSurfaceDecal(`shelter_livery_${tag}`, sideArmor, matLiveryDecal, [0.92 * S, 0.46 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, offsetUV: [0.18 * S * sgn, 0], conformToSurface: 'auto', parent: chassisPivot
        });
    }

    const commsPanel = makeMesh('side_comms_console', makeRecessedPanel(0.08 * S, 0.42 * S, 0.52 * S, 0.024 * S, 0.038 * S, 0.008 * S, { upAxis: '+x' }), matTrim);
    commsPanel.position.set(L.width * 0.48 + 0.025 * S, L.beltlineY + shelterH * 0.42, L.shelterRearZ + 0.54 * S);
    chassisPivot.add(commsPanel);
    mountSurfaceDecal('comms_radar_scope', commsPanel, matScopeDecal, [0.28 * S, 0.28 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: chassisPivot
    });

    const reelGeo = makeLatheProfile([
        [0, -0.09 * S], [0.18 * S, -0.09 * S], [0.18 * S, -0.065 * S], [0.11 * S, -0.065 * S],
        [0.11 * S, 0.065 * S], [0.18 * S, 0.065 * S], [0.18 * S, 0.09 * S], [0, 0.09 * S]
    ], 14);
    reelGeo.rotateZ(-Math.PI * 0.5);
    const cableReel = makeMesh('field_cable_reel', reelGeo, matBrass);
    cableReel.position.set(L.width * 0.48 + 0.08 * S, L.beltlineY + 0.16 * S, L.shelterRearZ + 0.48 * S);
    reelGeo.dispose();

    const hvacUnit = makeMesh('shelter_hvac_unit', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.42 * S, 0.54 * S, 0.022 * S, 2, sm)), matArmor);
    hvacUnit.position.set(-L.width * 0.48 - 0.06 * S, L.beltlineY + shelterH * 0.34, L.shelterRearZ + 0.56 * S);

    const fuelTankGeo = makeLatheProfile([[0, -0.34 * S], [0.16 * S, -0.32 * S], [0.16 * S, 0.32 * S], [0, 0.34 * S]], 12);
    fuelTankGeo.rotateX(Math.PI * 0.5);
    const fuelTank = makeMesh('side_fuel_tank', fuelTankGeo, matArmor);
    fuelTank.position.set(-L.width * 0.42, L.groundClearance + 0.22 * S, (L.doorRearZ + L.midAxleZ) * 0.5 + 0.18 * S);
    fuelTankGeo.dispose();

    const genBox = makeMesh('side_aux_generator', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, 0.58 * S, 0.022 * S, 2, sm)), matTrim);
    genBox.position.set(L.width * 0.40, L.groundClearance + 0.22 * S, (L.doorRearZ + L.midAxleZ) * 0.5 + 0.18 * S);

    const exhaustStackGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 1.38 * S], [0.068 * S, 1.48 * S], [0.044 * S, 1.48 * S], [0, 1.44 * S]], 10);
    const exhaustStack = makeMesh('vertical_exhaust_stack', exhaustStackGeo, matChrome);
    exhaustStack.position.set(-L.width * 0.46, L.beltlineY - 0.36 * S, L.doorRearZ - 0.10 * S);
    exhaustStackGeo.dispose();

    const rearHatch = makeMesh('shelter_rear_hatch', makeRecessedPanel(0.86 * S, 0.78 * S, 0.09 * S, 0.040 * S, 0.045 * S, 0.010 * S, { upAxis: '-z' }), matArmor);
    rearHatch.position.set(-0.18 * S, L.beltlineY + shelterH * 0.46, L.shelterRearZ - 0.01 * S);
    chassisPivot.add(cableReel, hvacUnit, fuelTank, genBox, exhaustStack, rearHatch);

    const ladderX = 0.56 * S;
    const ladderZ = L.shelterRearZ - 0.08 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`rear_ladder_rail_${sgn > 0 ? 'l' : 'r'}`, [ladderX + sgn * 0.14 * S, L.groundClearance + 0.20 * S, ladderZ], [ladderX + sgn * 0.14 * S, L.shelterTopY - 0.04 * S, ladderZ], 0.018 * S, matTrim, { parent: chassisPivot });
    }
    for (let i = 0; i < 4; i++) {
        const ry = L.groundClearance + (0.38 + i * 0.42) * S;
        makeStrutBetween(`rear_ladder_rung_${i}`, [ladderX - 0.14 * S, ry, ladderZ], [ladderX + 0.14 * S, ry, ladderZ], 0.014 * S, matChrome, { parent: chassisPivot });
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.15 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, L.groundClearance + 0.54 * S, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.085 * S, 0.024 * S, 0.010 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.72 * S, L.groundClearance + 0.54 * S, L.length * 0.5 + 0.018 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.13 * S, 0.07 * S, 0.020 * S, 0.030 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * 0.76 * S, L.groundClearance + 0.42 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.075 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.76 * S, L.groundClearance + 0.42 * S, -L.length * 0.5 - 0.018 * S);

        const marker = makeMesh(`roof_marker_${tag}`, makeRoundedBox(0.08 * S, 0.05 * S, 0.08 * S, 0.012 * S, 1, 2.5), matAmber, false);
        marker.position.set(sgn * (L.width * 0.42), L.shelterTopY + 0.055 * S, L.shelterRearZ + 0.12 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens, marker);
    }

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.shelterTopY + 0.04 * S, L.radarZ], {
        role: 'radar_slew', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] },
        idleMotion: { spinRpm: 8, spinAxis: 'y' }
    }));

    const slewRingGeo = makeLatheProfile([
        [0, -0.04 * S], [0.46 * S, -0.04 * S], [0.44 * S, 0.06 * S], [0.38 * S, 0.10 * S],
        [0.34 * S, 0.22 * S], [0, 0.22 * S]
    ], 16);
    const slewRing = makeMesh('radar_slew_pedestal', slewRingGeo, matArmor);
    turretPivot.add(slewRing);
    slewRingGeo.dispose();

    const txBox = makeMesh('radar_transmitter_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.28 * S, 0.34 * S, 0.028 * S, 2, sm)), matTrim);
    txBox.position.set(0, 0.26 * S, -0.22 * S);
    turretPivot.add(txBox);

    for (const sgn of [-1, 1]) {
        const yoke = makeMesh(`radar_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.trunnionH, 0.18 * S, 0.018 * S, 2, sm)), matArmor);
        yoke.position.set(sgn * 0.28 * S, 0.16 * S + L.trunnionH * 0.42, 0);
        turretPivot.add(yoke);
    }

    const radarPitchPivot = markNamedPart(mountPivotAtLocal('radar_pitch_pivot', turretPivot, [0, L.trunnionH, 0], {
        role: 'radar_elevation', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 12] }
    }));
    const radarPitchOffset = makeOffsetGroup(radarPitchPivot, 'radar_pitch_offset', { rot: [-0.20 - openAmount * 0.36, 0, 0] });

    const dishBackHub = makeMesh('radar_dish_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.30 * S, 0.16 * S, 0.024 * S, 2, sm)), matArmor);
    dishBackHub.position.set(0, 0.04 * S, 0.02 * S);
    const dishGeo = makeCurvedPatch(1.42 * S, 0.86 * S, 0.048 * S, -0.34 / S, -0.24 / S, { segX: 12, segY: 8, oval: 0.72 });
    const radarDishMesh = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matDish));
    radarDishMesh.position.set(0, 0.14 * S, 0.14 * S);
    dishGeo.dispose();

    const iffBar = makeMesh('radar_iff_dipole', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.06 * S, 0.08 * S, 0.014 * S, 2, sm)), matTrim);
    iffBar.position.set(0, 0.60 * S, 0.12 * S);
    radarPitchOffset.add(dishBackHub, radarDishMesh, iffBar);

    for (const sgn of [-1, 1]) {
        const rib = makeMesh(`radar_rear_rib_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.055 * S, 0.07 * S, 0.010 * S, 1, 2.4)), matTrim);
        rib.position.set(sgn * 0.36 * S, 0.14 * S, 0.06 * S);
        rib.rotation.y = -sgn * 0.24;
        radarPitchOffset.add(rib);
    }

    const feedPos = [0, 0.14 * S, 0.56 * S];
    for (const [idx, [fx, fy]] of [[-0.44, 0.28], [0.44, 0.28], [-0.44, -0.18], [0.44, -0.18]].entries()) {
        makeStrutBetween(`radar_feed_strut_${idx}`, [fx * S, (0.14 + fy) * S, 0.18 * S], feedPos, 0.015 * S, matChrome, { parent: radarPitchOffset });
    }
    const feedHornGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.085 * S, 0.08 * S], [0.055 * S, 0.16 * S], [0, 0.16 * S]], 12);
    feedHornGeo.rotateX(Math.PI * 0.5);
    const feedHorn = makeMesh('radar_feed_horn', feedHornGeo, matBrass);
    feedHorn.position.set(feedPos[0], feedPos[1], feedPos[2] - 0.06 * S);
    feedHornGeo.dispose();

    const emitterTip = makeMesh('radar_emitter_core', makeRoundedBox(0.065 * S, 0.065 * S, 0.065 * S, 0.022 * S, 2, 2.4), matLight, false);
    emitterTip.position.set(feedPos[0], feedPos[1], feedPos[2] + 0.10 * S);
    radarPitchOffset.add(feedHorn, emitterTip);

    buildTelescopingPiston(
        'radar_elev_piston',
        turretPivot, [0, 0.20 * S, -0.18 * S],
        radarPitchOffset, [0, -0.12 * S, -0.06 * S],
        [0.028 * S, 0.017 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 1.9 }
    );

    if (hasSatcomMast) {
        const mastX = L.width * 0.42;
        const mastZ = L.shelterFrontZ - 0.12 * S;
        const mastCollar = makeMesh('satcom_mast_base', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.18 * S, 0.022 * S, 2, sm)), matTrim);
        mastCollar.position.set(mastX, L.shelterTopY + 0.08 * S, mastZ);
        const mastH = (0.78 + openAmount * 0.34) * S;
        const mastGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, mastH * 0.55], [0.026 * S, mastH], [0, mastH]], 10);
        const mastPole = makeMesh('satcom_telescopic_mast', mastGeo, matChrome);
        mastPole.position.set(mastX, L.shelterTopY + 0.12 * S, mastZ);
        mastGeo.dispose();
        const omniGeo = makeLatheProfile([[0, 0], [0.085 * S, 0.03 * S], [0.095 * S, 0.12 * S], [0.055 * S, 0.20 * S], [0, 0.22 * S]], 12);
        const omniDome = makeMesh('satcom_omni_dome', omniGeo, matArmor);
        omniDome.position.set(mastX, L.shelterTopY + 0.10 * S + mastH, mastZ);
        omniGeo.dispose();
        const beaconTip = makeMesh('satcom_status_beacon', makeRoundedBox(0.055 * S, 0.055 * S, 0.055 * S, 0.020 * S, 1, 2.4), matLight, false);
        beaconTip.position.set(mastX, L.shelterTopY + 0.33 * S + mastH, mastZ);
        chassisPivot.add(mastCollar, mastPole, omniDome, beaconTip);

        const whipGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.008 * S, 1.05 * S], [0, 1.06 * S]], 8);
        const whip = makeMesh('comms_whip_antenna', whipGeo, matTrim);
        whip.position.set(-L.width * 0.44, L.shelterTopY + 0.02 * S, L.shelterFrontZ - 0.10 * S);
        whip.rotation.x = -0.10;
        whipGeo.dispose();
        chassisPivot.add(whip);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const jackLeg = makeMesh(`stabilizer_jack_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.36 * S, 0.14 * S, 0.018 * S, 2, sm)), matArmor);
            jackLeg.position.set(sgn * (L.width * 0.48 + 0.04 * S), L.groundClearance + 0.18 * S, L.shelterRearZ + 0.16 * S);
            const jackPad = makeMesh(`stabilizer_pad_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.06 * S, 0.22 * S, 0.014 * S, 2, sm)), matTrim);
            jackPad.position.set(sgn * (L.width * 0.48 + 0.04 * S), L.groundClearance - 0.02 * S, L.shelterRearZ + 0.16 * S);
            chassisPivot.add(jackLeg, jackPad);
        }
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axles = [
        ['f', L.frontAxleZ, true],
        ['m', L.midAxleZ, false],
        ['r', L.rearAxleZ, false]
    ];
    for (const [axleTag, zPos, canSteer] of axles) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.056 * S, matTrim, { parent: chassisPivot });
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

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.groundClearance + 0.42 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_mount', chassisPivot, [0, L.roofY + 0.08 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('radar_emitter', radarPitchOffset, [feedPos[0], feedPos[1], feedPos[2] + 0.14 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });

    addAutoCollider([lowerChassisMesh, shelterMesh], { name: 'col_truck_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(radarDishMesh, { name: 'col_radar_dish', type: 'box', parentNode: radarPitchOffset, layer: 'vehicle' });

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