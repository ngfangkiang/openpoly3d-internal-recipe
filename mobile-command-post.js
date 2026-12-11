// Asset: mobile_command_post | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// 6x6/4x4 Armored Mobile Command Post with articulated cab doors, rear hydraulic ramp, rotary sat-dish & telescoping comms mast.
export const meta = {
    id: 'mobile_command_post',
    name: 'Mobile Command Post',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'deployable_comms'],
    sceneTags: ['vehicle', 'truck', 'military', 'command_post', 'radar', 'tactical', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_tactical', options: ['olive_tactical', 'desert_sand', 'arctic_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.0, step: 0.2 },
        hasSatDish: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: '6x6 Field Command', values: { colorway: 'olive_tactical', accentColor: '', chassisLength: 5.4, hasSatDish: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: '4x4 Recon Van', values: { colorway: 'desert_sand', accentColor: '', chassisLength: 4.8, hasSatDish: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Deployed HQ Rig', values: { colorway: 'olive_tactical', accentColor: '#FF9E2C', chassisLength: 6.0, hasSatDish: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Ops Comms', values: { colorway: 'arctic_ops', accentColor: '#00E5FF', chassisLength: 5.6, hasSatDish: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Patrol 4x4', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', chassisLength: 5.2, hasSatDish: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_radar_trailer', 'armored_troop_carrier', 'portable_field_generator', 'portable_comms_relay_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_tactical', 'desert_sand', 'arctic_ops'], 'olive_tactical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.8, 6.0, 5.4);
    const hasSatDish = options.hasSatDish !== undefined ? Boolean(options.hasSatDish) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);
    const isSixBySix = chassisLength >= 5.3;

    setAppliedOptions({ colorway, accentColor, chassisLength, hasSatDish, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_tactical: { body: '#4D5D42', shelter: '#5A6B4E', trim: '#252A2E', rim: '#3D443B', steel: '#8B96A2', accent: '#FF9E2C', stripe: '#D4A24C' },
        desert_sand: { body: '#C6A878', shelter: '#D2B78A', trim: '#322D28', rim: '#7E6B4F', steel: '#9A958C', accent: '#FF9E2C', stripe: '#6E4726' },
        arctic_ops: { body: '#DCE4EC', shelter: '#E8EFF5', trim: '#28313D', rim: '#6C7A89', steel: '#AAB7C4', accent: '#00E5FF', stripe: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_tactical;
    const accentHex = resolveHex(accentColor, pal.accent);

    const halfLen = chassisLength * 0.5 * S;
    const rWheelVal = 0.48 * S;
    const frontAxleZVal = halfLen - 0.86 * S;
    const doorFrontZVal = frontAxleZVal - rWheelVal - 0.16 * S;
    const doorRearZVal = doorFrontZVal - 0.90 * S;
    const shelterFrontZVal = doorRearZVal - 0.14 * S;
    const shelterRearZVal = -halfLen + 0.06 * S;
    const rearAxleZVal = -halfLen + 0.82 * S;
    const midAxleZVal = rearAxleZVal + 1.12 * S;

    const L = strictLayout({
        S, length: chassisLength * S, halfLen, width: 2.24 * S,
        groundClearance: 0.34 * S, beltlineY: 1.24 * S, roofY: 2.02 * S,
        shelterTopY: 2.38 * S, rWheel: rWheelVal, tireW: 0.34 * S,
        frontAxleZ: frontAxleZVal, midAxleZ: midAxleZVal, rearAxleZ: rearAxleZVal,
        trackHalfW: 0.96 * S, doorFrontZ: doorFrontZVal, doorRearZ: doorRearZVal,
        doorBotY: 0.56 * S, shelterFrontZ: shelterFrontZVal, shelterRearZ: shelterRearZVal,
        shelterLen: shelterFrontZVal - shelterRearZVal,
        shelterCenterZ: (shelterFrontZVal + shelterRearZVal) * 0.5,
        shelterHalfW: 1.10 * S, rDish: 0.58 * S, rMast: 0.048 * S,
        isSixBySix, hasSatDish
    });

    const matBody = makeMat('mat_cmd_body', 'primary_surface', { color: pal.body, roughness: 0.44, metalness: 0.12, microKind: 'panel_lines' });
    const matShelter = makeMat('mat_cmd_shelter', 'primary_surface', { color: pal.shelter, roughness: 0.48, metalness: 0.10, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_cmd_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'rubber' });
    const matInterior = makeMat('mat_cmd_interior', 'secondary_trim', { color: '#2B3038', roughness: 0.82, metalness: 0.04 });
    const matSteel = makeMat('mat_cmd_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matChrome = makeMat('mat_cmd_chrome', 'metal_hardware', { color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matTire = makeMat('mat_cmd_tire', 'secondary_trim', { color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_cmd_rim', 'metal_hardware', { color: pal.rim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_cmd_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_cmd_caliper', 'primary_surface', { color: '#C93B4B', roughness: 0.32, metalness: 0.20, aoAxis: 'radial_x' });
    const matCanvas = makeMat('mat_cmd_canvas', 'cloth_accent', { color: pal.stripe, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_cmd_glass', 'glass_clear', { color: '#7FC4DF', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_cmd_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.28, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_cmd_beacon', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.05,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.35, nightEmissive: accentHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_cmd_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalLivery = makeCanvasDecal('decal_cmd_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.62, w - 32, 22);
        ctx.fillStyle = '#1E2329';
        ctx.fillRect(16, h * 0.62 + 26, w - 32, 8);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('CMD-01', 26, h * 0.48, w - 52);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillStyle = pal.stripe;
        ctx.fillText('TACTICAL COMMAND POST', 28, h * 0.88, w - 56);
    }, { width: 512, height: 192, roughness: 0.52 });

    const decalRoofCode = makeCanvasDecal('decal_cmd_roof', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F2F6FA';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 116px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CMD-01', w * 0.5, h * 0.52, w - 72);
    }, { width: 512, height: 256, roughness: 0.56 });

    const decalTacScreen = makeCanvasDecal('decal_cmd_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0B1622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E4A66';
        ctx.lineWidth = 2;
        for (let i = 1; i < 8; i++) {
            ctx.beginPath(); ctx.moveTo((w / 8) * i, 0); ctx.lineTo((w / 8) * i, h); ctx.stroke();
        }
        for (let j = 1; j < 5; j++) {
            ctx.beginPath(); ctx.moveTo(0, (h / 5) * j); ctx.lineTo(w, (h / 5) * j); ctx.stroke();
        }
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(w * 0.42, h * 0.52, 54, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(w * 0.42, h * 0.52, 24, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = accentHex;
        ctx.fillRect(w * 0.68, h * 0.22, w * 0.24, 18);
        ctx.fillRect(w * 0.68, h * 0.42, w * 0.18, 14);
        ctx.fillRect(w * 0.68, h * 0.58, w * 0.22, 14);
        ctx.fillStyle = '#E6F7FF';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('NET-LINK ACTIVE', 22, 38, w - 44);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.45, nightEmissive: accentHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_cmd_body) matByName.mat_cmd_body.color.set(p.body);
        if (matByName.mat_cmd_shelter) matByName.mat_cmd_shelter.color.set(p.shelter);
        if (matByName.mat_cmd_trim) matByName.mat_cmd_trim.color.set(p.trim);
        if (matByName.mat_cmd_rim) matByName.mat_cmd_rim.color.set(p.rim);
        if (matByName.mat_cmd_steel) matByName.mat_cmd_steel.color.set(p.steel);
        if (matByName.mat_cmd_canvas) matByName.mat_cmd_canvas.color.set(p.stripe);
        if (matByName.mat_cmd_beacon) {
            matByName.mat_cmd_beacon.color.set(ax);
            setDayEmissive(matByName.mat_cmd_beacon, ax, 0.35);
            setNightEmissive(matByName.mat_cmd_beacon, ax, 1.65);
        }
        if (matByName.decal_cmd_screen) {
            setDayEmissive(matByName.decal_cmd_screen, ax, 0.45);
            setNightEmissive(matByName.decal_cmd_screen, ax, 1.15);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const axleSpecs = [{ z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW }];
    if (L.isSixBySix) axleSpecs.push({ z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW });
    axleSpecs.push({ z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW });

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.12 * S, hoodLength: L.halfLen - L.doorFrontZ,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: axleSpecs
    });
    chassisPivot.add(markNamedPart(makeMesh('cmd_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const gh = buildVehicleGreenhouse('cmd_cab_gh', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.39,
        frontBotZ: L.doorFrontZ, frontTopZ: L.doorFrontZ - 0.24 * S,
        rearBotZ: L.doorRearZ - 0.10 * S, rearTopZ: L.doorRearZ - 0.06 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S, hudColor: accentHex
    }, { trim: matTrim, interior: matInterior });

    const shelterH = L.shelterTopY - (L.beltlineY - 0.04 * S);
    const shelterMain = markNamedPart(makeMesh(
        'cmd_shelter_box',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shelterHalfW * 2, shelterH, L.shelterLen, 0.07 * S, 2, 2.5)),
        matShelter
    ));
    shelterMain.position.set(0, L.beltlineY - 0.04 * S + shelterH * 0.5, L.shelterCenterZ);
    chassisPivot.add(shelterMain);

    const roofCapH = 0.09 * S;
    const roofCap = makeMesh(
        'cmd_shelter_roof_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shelterHalfW * 1.88, roofCapH, L.shelterLen - 0.14 * S, 0.028 * S, 2, 2.4)),
        matTrim
    );
    roofCap.position.set(0, L.shelterTopY + roofCapH * 0.42, L.shelterCenterZ);
    chassisPivot.add(roofCap);

    for (let i = 0; i < 3; i++) {
        const zRib = L.shelterRearZ + L.shelterLen * (0.24 + i * 0.26);
        for (const sgn of [-1, 1]) {
            const rib = makeMesh(`shelter_armor_rib_${i}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.045 * S, shelterH * 0.84, 0.09 * S, 0.012 * S, 1, 2.5), matTrim);
            rib.position.set(sgn * (L.shelterHalfW + 0.012 * S), L.beltlineY + shelterH * 0.46, zRib);
            chassisPivot.add(rib);
        }
    }

    const commsBayL = markNamedPart(makeMesh('side_comms_bay_l', makeRecessedPanel(0.11 * S, 0.56 * S, 0.96 * S, 0.045 * S, 0.065 * S, 0.012 * S, { upAxis: '+x' }), matTrim));
    commsBayL.position.set(L.shelterHalfW + 0.025 * S, L.beltlineY + 0.54 * S, L.shelterCenterZ + 0.28 * S);
    chassisPivot.add(commsBayL);
    mountSurfaceDecal('tac_screen_decal_l', commsBayL, decalTacScreen, [0.80 * S, 0.42 * S], { face: '+x', insideRecess: true, recessDepth: 0.065 * S, surfaceOffset: 0.005 * S });

    const genBayR = markNamedPart(makeMesh('side_generator_bay_r', makeRecessedPanel(0.12 * S, 0.54 * S, 0.88 * S, 0.045 * S, 0.06 * S, 0.012 * S, { upAxis: '-x' }), matTrim));
    genBayR.position.set(-L.shelterHalfW - 0.028 * S, L.beltlineY + 0.48 * S, L.shelterCenterZ - 0.16 * S);
    chassisPivot.add(genBayR);
    for (let k = 0; k < 4; k++) {
        const louver = makeMesh(`gen_louver_${k}`, makeRoundedBox(0.03 * S, 0.045 * S, 0.72 * S, 0.008 * S, 1, 2.4), matSteel);
        louver.position.set(-L.shelterHalfW - 0.055 * S, L.beltlineY + 0.34 * S + k * 0.095 * S, L.shelterCenterZ - 0.16 * S);
        chassisPivot.add(louver);
    }

    mountSurfaceDecal('livery_side_l', shelterMain, decalLivery, [1.22 * S, 0.44 * S], { face: '+x', offsetUV: [-0.42 * S, 0.12 * S], surfaceOffset: 0.006 * S });
    mountSurfaceDecal('livery_side_r', shelterMain, decalLivery, [1.22 * S, 0.44 * S], { face: '-x', offsetUV: [0.46 * S, 0.12 * S], surfaceOffset: 0.006 * S });
    mountSurfaceDecal('roof_stencil_code', roofCap, decalRoofCode, [0.96 * S, 0.48 * S], { face: '+y', offsetUV: [0, -L.shelterLen * 0.24], surfaceOffset: 0.005 * S });

    const awningPivot = markNamedPart(mountPivotAtLocal('awning_r_pivot', chassisPivot, [-L.shelterHalfW - 0.02 * S, L.shelterTopY - 0.08 * S, L.shelterCenterZ + 0.08 * S], {
        role: 'awning_deploy', axes: ['z'], limitsDeg: { z: [-95, 0] }
    }));
    const awningOffset = makeOffsetGroup(awningPivot, 'awning_r_offset', { rot: [0, 0, -openAmount * 1.15] });
    const awningBox = makeMesh('awning_casing_r', makeRoundedBox(0.11 * S, 0.11 * S, L.shelterLen * 0.72, 0.02 * S, 1, 2.5), matTrim);
    awningBox.position.set(-0.04 * S, 0, 0);
    const awningCanopy = makeMesh('awning_canopy_r', makeRoundedBox(0.035 * S, 0.68 * S, L.shelterLen * 0.68, 0.01 * S, 1, 2.4), matCanvas);
    awningCanopy.position.set(-0.05 * S, -0.34 * S, 0);
    awningOffset.add(awningBox, awningCanopy);

    const frontBumper = makeMesh('front_heavy_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.28 * S, 0.30 * S, 0.024 * S, 2, 2.6)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, L.halfLen + 0.06 * S);
    const skidPlate = makeMesh('front_skid_plate', makeRoundedBox(L.width * 0.56, 0.18 * S, 0.22 * S, 0.016 * S, 1, 2.4), matSteel);
    skidPlate.rotation.x = 0.42;
    skidPlate.position.set(0, L.groundClearance - 0.02 * S, L.halfLen - 0.02 * S);
    const grille = makeMesh('front_armored_grille', makeRecessedPanel(L.width * 0.54, 0.34 * S, 0.09 * S, 0.028 * S, 0.05 * S, 0.01 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.56 * S, L.halfLen - 0.01 * S);
    chassisPivot.add(frontBumper, skidPlate, grille);

    const bullbarTop = makeMesh('bullbar_crossbar', makeRoundedBox(L.width * 0.78, 0.065 * S, 0.065 * S, 0.018 * S, 1, 2.4), matSteel);
    bullbarTop.position.set(0, L.groundClearance + 0.64 * S, L.halfLen + 0.18 * S);
    chassisPivot.add(bullbarTop);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bullbar_post_${tag}`, [sgn * 0.42 * S, L.groundClearance + 0.22 * S, L.halfLen + 0.14 * S], [sgn * 0.38 * S, L.groundClearance + 0.64 * S, L.halfLen + 0.18 * S], 0.032 * S, matSteel, { parent: chassisPivot });
        const shackle = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.11 * S, 0.10 * S, 0.018 * S, 1, 2.4), matCaliper);
        shackle.position.set(sgn * 0.46 * S, L.groundClearance + 0.14 * S, L.halfLen + 0.22 * S);
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.78 * S, L.groundClearance + 0.56 * S, L.halfLen - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.25 * S, 0.095 * S, 0.028 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.56 * S, L.halfLen + 0.016 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.14 * S, 0.07 * S, 0.02 * S, 0.03 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.86 * S, L.groundClearance + 0.38 * S, -L.halfLen + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.21 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.86 * S, L.groundClearance + 0.38 * S, -L.halfLen - 0.016 * S);
        chassisPivot.add(shackle, hlBezel, hlLens, tlBezel, tlLens);
    }

    const winchGeo = makeLatheProfile([[0, -0.18 * S], [0.095 * S, -0.18 * S], [0.095 * S, -0.14 * S], [0.068 * S, -0.14 * S], [0.068 * S, 0.14 * S], [0.095 * S, 0.14 * S], [0.095 * S, 0.18 * S], [0, 0.18 * S]], 12);
    winchGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('front_winch_drum', winchGeo, matChrome);
    winchDrum.position.set(0, L.groundClearance + 0.22 * S, L.halfLen + 0.15 * S);
    chassisPivot.add(winchDrum);
    winchGeo.dispose();

    const rearBay = makeMesh('rear_entry_alcove', makeRecessedPanel(1.06 * S, 1.32 * S, 0.16 * S, 0.07 * S, 0.12 * S, 0.014 * S), matTrim);
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.groundClearance + 0.88 * S, L.shelterRearZ - 0.01 * S);
    chassisPivot.add(rearBay);

    const rearRampPivot = markNamedPart(mountPivotAtLocal('rear_ramp_pivot', chassisPivot, [0, L.groundClearance + 0.24 * S, L.shelterRearZ - 0.06 * S], {
        role: 'rear_ramp', axes: ['x'], limitsDeg: { x: [-95, 0] }
    }));
    const rearRampHost = makeOffsetGroup(rearRampPivot, 'rear_ramp_offset', { rot: [-openAmount * 1.32, 0, 0] });
    const rampPanel = markNamedPart(makeMesh('rear_ramp_door', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 1.24 * S, 0.075 * S, 0.018 * S, 2, 2.5)), matBody));
    rampPanel.position.set(0, 0.62 * S, -0.02 * S);
    const rampTread = makeMesh('rear_ramp_tread', makeRoundedBox(0.84 * S, 1.08 * S, 0.024 * S, 0.008 * S, 1, 2.4), matSteel);
    rampTread.position.set(0, 0.62 * S, 0.025 * S);
    rearRampHost.add(rampPanel, rampTread);

    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `ramp_actuator_${sgn > 0 ? 'l' : 'r'}`,
            chassisPivot, [sgn * 0.56 * S, L.groundClearance + 1.12 * S, L.shelterRearZ - 0.02 * S],
            rearRampHost, [sgn * 0.48 * S, 0.72 * S, -0.02 * S],
            [0.028 * S, 0.018 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.2 }
        );
    }

    for (let r = 0; r < 5; r++) {
        const rung = makeMesh(`rear_ladder_rung_${r}`, makeRoundedBox(0.32 * S, 0.028 * S, 0.028 * S, 0.008 * S, 1, 2.4), matSteel);
        rung.position.set(0.82 * S, L.groundClearance + 0.62 * S + r * 0.34 * S, L.shelterRearZ - 0.12 * S);
        chassisPivot.add(rung);
    }
    for (const dx of [-0.16 * S, 0.16 * S]) {
        makeStrutBetween(`rear_ladder_rail_${dx > 0 ? 'l' : 'r'}`, [0.82 * S + dx, L.groundClearance + 0.52 * S, L.shelterRearZ - 0.12 * S], [0.82 * S + dx, L.shelterTopY + 0.04 * S, L.shelterRearZ - 0.12 * S], 0.022 * S, matSteel, { parent: chassisPivot });
    }

    const rearLocker = makeMesh('rear_equip_locker', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.76 * S, 0.20 * S, 0.02 * S, 1, 2.5)), matTrim);
    rearLocker.position.set(-0.80 * S, L.beltlineY + 0.28 * S, L.shelterRearZ - 0.10 * S);
    const rearBumper = makeMesh('rear_bumper_step', makeRoundedBox(L.width * 0.98, 0.18 * S, 0.22 * S, 0.018 * S, 1, 2.5), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.08 * S, -L.halfLen - 0.02 * S);
    chassisPivot.add(rearLocker, rearBumper);

    const cabLightbar = makeMesh('cab_roof_lightbar', makeRoundedBox(1.12 * S, 0.09 * S, 0.18 * S, 0.02 * S, 2, 2.4), matTrim);
    cabLightbar.position.set(0, L.roofY + 0.065 * S, L.doorFrontZ - 0.34 * S);
    const cabLightbarLens = makeMesh('cab_roof_lightbar_lens', makeRoundedBox(0.98 * S, 0.055 * S, 0.04 * S, 0.012 * S, 1, 2.5), matHeadlight, false);
    cabLightbarLens.position.set(0, L.roofY + 0.065 * S, L.doorFrontZ - 0.26 * S);
    chassisPivot.add(cabLightbar, cabLightbarLens);

    const hvacUnit = makeMesh('roof_hvac_unit', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.24 * S, 0.64 * S, 0.028 * S, 2, 2.4)), matSteel);
    hvacUnit.position.set(0.56 * S, L.shelterTopY + 0.18 * S, L.shelterFrontZ - 0.56 * S);
    chassisPivot.add(hvacUnit);

    const railY = L.shelterTopY + 0.20 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`roof_rail_${tag}`, [sgn * (L.shelterHalfW - 0.12 * S), railY, L.shelterRearZ + 0.22 * S], [sgn * (L.shelterHalfW - 0.12 * S), railY, L.shelterFrontZ - 0.22 * S], 0.02 * S, matSteel, { parent: chassisPivot });
        for (const zPost of [L.shelterRearZ + 0.24 * S, L.shelterCenterZ, L.shelterFrontZ - 0.24 * S]) {
            makeStrutBetween(`roof_post_${tag}_${zPost.toFixed(1)}`, [sgn * (L.shelterHalfW - 0.12 * S), L.shelterTopY + 0.04 * S, zPost], [sgn * (L.shelterHalfW - 0.12 * S), railY, zPost], 0.018 * S, matSteel, { parent: chassisPivot });
        }
    }

    if (L.hasSatDish) {
        const pedBase = makeMesh('sat_pedestal_base', makeRoundedBox(0.46 * S, 0.18 * S, 0.46 * S, 0.025 * S, 1, 2.4), matTrim);
        pedBase.position.set(0, L.shelterTopY + 0.14 * S, L.shelterRearZ + 0.88 * S);
        chassisPivot.add(pedBase);

        const radarYawPivot = markNamedPart(mountPivotAtLocal('radar_yaw_pivot', chassisPivot, [0, L.shelterTopY + 0.24 * S, L.shelterRearZ + 0.88 * S], {
            role: 'radar_yaw', axes: ['y'], limitsDeg: { y: [-180, 180] },
            idleMotion: { spinRpm: 4, spinAxis: 'y' }
        }));
        const yawHubGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.14 * S, 0.16 * S], [0, 0.16 * S]], 12);
        const yawHub = makeMesh('sat_yaw_hub', yawHubGeo, matSteel);
        radarYawPivot.add(yawHub);
        yawHubGeo.dispose();

        const radarPitchPivot = markNamedPart(mountPivotAtLocal('radar_dish_pivot', radarYawPivot, [0, 0.24 * S, 0], {
            role: 'radar_pitch', axes: ['x'], limitsDeg: { x: [-65, 10] }
        }));
        const dishOffset = makeOffsetGroup(radarPitchPivot, 'radar_dish_offset', { rot: [-0.35 - openAmount * 0.48, 0, 0] });

        const dishProfile = [
            [0, 0], [L.rDish * 0.35, 0.04 * S], [L.rDish * 0.72, 0.14 * S], [L.rDish, 0.28 * S],
            [L.rDish, 0.32 * S], [L.rDish * 0.94, 0.32 * S], [L.rDish * 0.68, 0.19 * S], [L.rDish * 0.32, 0.09 * S], [0, 0.05 * S]
        ];
        const dishGeo = makeLatheProfile(dishProfile, 20);
        dishGeo.rotateX(Math.PI * 0.5);
        const dishMesh = markNamedPart(makeMesh('sat_parabolic_dish', dishGeo, matShelter));
        dishMesh.position.set(0, 0, 0.06 * S);
        dishOffset.add(dishMesh);
        dishGeo.dispose();

        const feedHorn = makeMesh('sat_feed_horn', makeRoundedBox(0.09 * S, 0.09 * S, 0.14 * S, 0.02 * S, 1, 2.4), matBeacon, false);
        feedHorn.position.set(0, 0, 0.48 * S);
        dishOffset.add(feedHorn);
        for (let f = 0; f < 3; f++) {
            const ang = (f * Math.PI * 2) / 3 + Math.PI * 0.5;
            makeStrutBetween(
                `sat_feed_strut_${f}`,
                [Math.cos(ang) * L.rDish * 0.72, Math.sin(ang) * L.rDish * 0.72, 0.22 * S],
                [0, 0, 0.46 * S], 0.012 * S, matSteel, { parent: dishOffset }
            );
        }

        const mastBasePos = [-0.66 * S, L.shelterTopY + 0.06 * S, L.shelterFrontZ - 0.52 * S];
        const mastHousingGeo = makeLatheProfile([[0, 0], [L.rMast * 1.9, 0], [L.rMast * 1.7, 0.56 * S], [0, 0.56 * S]], 10);
        const mastHousing = makeMesh('comms_mast_housing', mastHousingGeo, matTrim);
        mastHousing.position.set(mastBasePos[0], mastBasePos[1], mastBasePos[2]);
        chassisPivot.add(mastHousing);
        mastHousingGeo.dispose();

        const mastPivot = markNamedPart(mountPivotAtLocal('comms_mast_pivot', chassisPivot, [mastBasePos[0], mastBasePos[1] + 0.44 * S, mastBasePos[2]], {
            role: 'comms_mast', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [0, 1.1 * S] }, defaultOpenRatio: openAmount
        }));
        const mastOffset = makeOffsetGroup(mastPivot, 'comms_mast_offset', { pos: [0, openAmount * 0.95 * S, 0] });
        const mastPoleGeo = makeLatheProfile([[0, -0.30 * S], [L.rMast, -0.30 * S], [L.rMast * 0.72, 0.88 * S], [0, 0.88 * S]], 10);
        const mastPole = makeMesh('comms_mast_pole', mastPoleGeo, matChrome);
        mastOffset.add(mastPole);
        mastPoleGeo.dispose();

        const dipoleX = makeMesh('comms_dipole_x', makeRoundedBox(0.56 * S, 0.026 * S, 0.026 * S, 0.008 * S, 1, 2.4), matSteel);
        dipoleX.position.set(0, 0.72 * S, 0);
        const dipoleZ = makeMesh('comms_dipole_z', makeRoundedBox(0.026 * S, 0.026 * S, 0.48 * S, 0.008 * S, 1, 2.4), matSteel);
        dipoleZ.position.set(0, 0.62 * S, 0);
        const mastBeacon = makeMesh('comms_mast_beacon', makeRoundedBox(0.075 * S, 0.095 * S, 0.075 * S, 0.024 * S, 1, 2.4), matBeacon, false);
        mastBeacon.position.set(0, 0.91 * S, 0);
        mastOffset.add(dipoleX, dipoleZ, mastBeacon);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.065 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleList = [['f', L.frontAxleZ, true]];
    if (L.isSixBySix) axleList.push(['m', L.midAxleZ, false]);
    axleList.push(['r', L.rearAxleZ, false]);

    for (const [axleTag, zPos, canSteer] of axleList) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.056 * S, matTrim, { parent: chassisPivot });
        const diffBox = makeMesh(`axle_diff_${axleTag}`, makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.04 * S, 1, 2.4), matTrim);
        diffBox.position.set(0, L.rWheel, zPos);
        chassisPivot.add(diffBox);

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

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.groundClearance + 0.42 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_mount', chassisPivot, [0, L.shelterTopY + roofCapH, L.shelterFrontZ - 0.44 * S], [0, 0, 0], { accepts: ['prop_small', 'weapon_ranged'] });
    addSocket('rear_entry', chassisPivot, [0, L.groundClearance + 0.26 * S, L.shelterRearZ - 0.14 * S], [0, Math.PI, 0], { accepts: ['prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_cmd_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_cmd_shelter', type: 'box', parentNode: chassisPivot,
        center: [0, L.beltlineY + shelterH * 0.5, L.shelterCenterZ],
        halfExtents: [L.shelterHalfW, shelterH * 0.5, L.shelterLen * 0.5],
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