// Asset: autonomous_delivery_bot | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// 6x6/4x4 sidewalk autonomous courier rover with hollow insulated cargo hold,
// hinged lid + telescoping gas struts, spinning LiDAR dome, and expressive LED visor.

export const meta = {
    id: 'autonomous_delivery_bot',
    name: 'Autonomous Delivery Bot',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.72,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'openable_lid'],
    sceneTags: ['vehicle', 'robot', 'delivery', 'autonomous', 'urban', 'courier'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'civic_courier',
            options: ['civic_courier', 'express_amber', 'stealth_cargo']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.12, min: 0.96, max: 1.28, step: 0.08 },
        axleCount: { type: 'select', group: 'structure', default: '6x6', options: ['6x6', '4x4'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Civic 6x6 Courier',
            values: { colorway: 'civic_courier', accentColor: '', bodyLength: 1.12, axleCount: '6x6', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Campus 4x4 Mini',
            values: { colorway: 'express_amber', accentColor: '', bodyLength: 0.96, axleCount: '4x4', openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy 6x6 Open',
            values: { colorway: 'civic_courier', accentColor: '', bodyLength: 1.28, axleCount: '6x6', openAmount: 0.8, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Stealth 6x6',
            values: { colorway: 'stealth_cargo', accentColor: '#00E5FF', bodyLength: 1.12, axleCount: '6x6', openAmount: 0.0, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Express 4x4 Open',
            values: { colorway: 'express_amber', accentColor: '#FF9E2C', bodyLength: 1.20, axleCount: '4x4', openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['smart_parcel_locker', 'urban_charging_dock', 'curbside_bike_rack', 'city_crosswalk_signal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, makeVaultedChestBox, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeStrutBetween,
        buildVehicleWheel, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_courier', 'express_amber', 'stealth_cargo'], 'civic_courier');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.96, 1.28, 1.12);
    const axleCount = pick(options.axleCount, ['6x6', '4x4'], '6x6');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, axleCount, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        civic_courier: { body: '#F0F5FA', lid: '#2F6FD6', trim: '#282E38', rim: '#C2CDD8', caliper: '#2F6FD6', flag: '#FF6B35', light: '#00E5FF' },
        express_amber: { body: '#FFF4E0', lid: '#E8871E', trim: '#2C2A29', rim: '#D4A24C', caliper: '#E63946', flag: '#FF3B30', light: '#FF9E2C' },
        stealth_cargo: { body: '#313844', lid: '#222730', trim: '#191D24', rim: '#8C97A6', caliper: '#00E5FF', flag: '#00E5FF', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_courier;
    const lightHex = resolveHex(accentColor, pal.light);

    const isSixWheel = axleCount === '6x6';
    const rawLength = bodyLength * S;
    const rawCargoD = rawLength * 0.64;
    const rawCargoCenterZ = -0.05 * S;

    const L = strictLayout({
        S,
        isSixWheel,
        length: rawLength,
        width: 0.72 * S,
        groundClearance: 0.11 * S,
        beltlineY: 0.34 * S,
        cargoH: 0.32 * S,
        cargoTopY: 0.66 * S,
        cargoFloorY: 0.39 * S,
        cargoW: 0.64 * S,
        cargoD: rawCargoD,
        cargoCenterZ: rawCargoCenterZ,
        cargoFrontZ: rawCargoCenterZ + rawCargoD * 0.5,
        cargoRearZ: rawCargoCenterZ - rawCargoD * 0.5,
        rWheel: 0.125 * S,
        tireW: 0.092 * S,
        frontAxleZ: rawLength * 0.34,
        rearAxleZ: -rawLength * 0.34,
        trackHalfW: 0.36 * S - 0.032 * S,
        rLidar: 0.056 * S
    });

    const matBody = makeMat('mat_bot_body', 'primary_surface', {
        color: pal.body, roughness: 0.26, metalness: 0.08, hdrClearcoat: 0.68, microKind: 'panel_lines'
    });
    const matLid = makeMat('mat_bot_lid', 'primary_surface', {
        color: pal.lid, roughness: 0.24, metalness: 0.12, hdrClearcoat: 0.74
    });
    const matTrim = makeMat('mat_bot_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matBumper = makeMat('mat_bot_bumper', 'secondary_trim', {
        color: '#20242B', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matLiner = makeMat('mat_bot_liner', 'secondary_trim', {
        color: '#D8E0E8', roughness: 0.62, metalness: 0.05
    });
    const matTire = makeMat('mat_bot_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_bot_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_bot_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_bot_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_bot_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_bot_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLidarRotor = makeMat('mat_lidar_rotor', 'metal_hardware', {
        color: '#232830', roughness: 0.28, metalness: 0.48, hdrMetalness: 0.82, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_bot_glass', 'glass_clear', {
        color: '#7EC8E8', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });
    const matFlag = makeMat('mat_bot_flag', 'cloth_accent', {
        color: pal.flag, roughness: 0.58, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCardboard = makeMat('mat_parcel_box', 'wood_natural', {
        color: '#C29563', roughness: 0.82, metalness: 0.02
    });
    const matThermalBag = makeMat('mat_thermal_bag', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.68, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matLight = makeMat('mat_bot_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_bot_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matStrobe = makeMat('mat_bot_strobe', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.04,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.6 : 0.4,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.4,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });

    const matFaceDecal = makeCanvasDecal('mat_bot_face_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0F1622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E2D42';
        ctx.lineWidth = 4;
        for (let y = 16; y < h; y += 22) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(w * 0.31, h * 0.48, 36, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
        ctx.beginPath(); ctx.arc(w * 0.69, h * 0.48, 36, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
        ctx.fillStyle = lightHex;
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('AUTO-COURIER · READY', w * 0.5, h * 0.84, w * 0.86);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matSideDecal = makeCanvasDecal('mat_bot_side_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.lid;
        ctx.fillRect(16, h * 0.62, w - 32, 22);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(16, h * 0.74, w * 0.65, 10);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('RD-04', 24, h * 0.48, w * 0.55);
        ctx.fillStyle = pal.lid;
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('AUTONOMOUS', w - 24, h * 0.44, w * 0.42);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.04 });

    const matTopDecal = makeCanvasDecal('mat_bot_top_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BOT 04', w * 0.5, h * 0.56, w * 0.8);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('SCAN QR TO UNLOCK', w * 0.5, h * 0.78, w * 0.8);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.05 });

    const matRearDecal = makeCanvasDecal('mat_bot_rear_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F5B700';
        ctx.fillRect(24, 24, w - 48, 56);
        ctx.fillStyle = '#1B1F24';
        for (let x = 24; x < w - 48; x += 56) {
            ctx.beginPath();
            ctx.moveTo(x, 24); ctx.lineTo(x + 28, 24);
            ctx.lineTo(x + 12, 80); ctx.lineTo(x - 16, 80);
            ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('AUTONOMOUS · KEEP CLEAR', w * 0.5, h * 0.74, w * 0.88);
    }, { width: 512, height: 192, roughness: 0.38, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_courier;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_bot_body) matByName.mat_bot_body.color.set(p.body);
        if (matByName.mat_bot_lid) matByName.mat_bot_lid.color.set(p.lid);
        if (matByName.mat_bot_trim) matByName.mat_bot_trim.color.set(p.trim);
        if (matByName.mat_bot_rim) matByName.mat_bot_rim.color.set(p.rim);
        if (matByName.mat_bot_caliper) matByName.mat_bot_caliper.color.set(p.caliper);
        if (matByName.mat_bot_flag) matByName.mat_bot_flag.color.set(p.flag);
        if (matByName.mat_bot_light) {
            matByName.mat_bot_light.color.set(lx);
            setDayEmissive(matByName.mat_bot_light, lx, 0.35);
            setNightEmissive(matByName.mat_bot_light, lx, 1.55);
        }
        if (matByName.mat_bot_face_decal) {
            setDayEmissive(matByName.mat_bot_face_decal, lx, 0.35);
            setNightEmissive(matByName.mat_bot_face_decal, lx, 0.95);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const axleSpecs = L.isSixWheel
        ? [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.026 * S, tireWidth: L.tireW },
            { z: 0, wheelRadius: L.rWheel, clearance: 0.026 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.026 * S, tireWidth: L.tireW }
        ]
        : [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.026 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.026 * S, tireWidth: L.tireW }
        ];

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.04 * S, trunkSlopeDrop: 0.03 * S,
        hoodLength: L.length * 0.20, trunkLength: L.length * 0.14,
        bevel: 0.022 * S, cornerRadius: 0.045 * S, axles: axleSpecs
    });
    const lowerChassisMesh = markNamedPart(makeMesh('bot_lower_chassis', chassisGeo, matTrim));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const cargoTubGeo = makeRecessedPanel(L.cargoW, L.cargoH, L.cargoD, 0.048 * S, L.cargoH - 0.052 * S, 0.018 * S, { upAxis: '+y' });
    const cargoTubMesh = markNamedPart(makeMesh('cargo_insulated_tub', bakeConvexEdgeHighlight(cargoTubGeo, 0.08), matBody));
    cargoTubMesh.position.set(0, L.beltlineY + L.cargoH * 0.5 - 0.012 * S, L.cargoCenterZ);
    chassisPivot.add(cargoTubMesh);
    cargoTubGeo.dispose();

    const linerFloor = makeMesh('cargo_liner_floor', makeRoundedBox(L.cargoW - 0.105 * S, 0.018 * S, L.cargoD - 0.105 * S, 0.005 * S, 1, 2.4), matLiner);
    linerFloor.position.set(0, L.cargoFloorY, L.cargoCenterZ);
    const parcelBox = makeMesh('parcel_box_main', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.17 * S, 0.26 * S, 0.012 * S, 2, 2.5)), matCardboard);
    parcelBox.position.set(0.11 * S, L.cargoFloorY + 0.092 * S, L.cargoCenterZ - 0.06 * S);
    parcelBox.rotation.y = 0.08;
    const parcelTape = makeMesh('parcel_tape_strip', makeRoundedBox(0.246 * S, 0.008 * S, 0.052 * S, 0.002 * S, 1, 2.6), matLiner);
    parcelTape.position.set(0.11 * S, L.cargoFloorY + 0.178 * S, L.cargoCenterZ - 0.06 * S);
    parcelTape.rotation.y = 0.08;
    const thermalBag = makeMesh('parcel_thermal_pouch', bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.20 * S, 0.21 * S, 0.024 * S, 2, 2.3)), matThermalBag);
    thermalBag.position.set(-0.13 * S, L.cargoFloorY + 0.106 * S, L.cargoCenterZ + 0.08 * S);
    thermalBag.rotation.y = -0.14;
    const bagHandle = makeMesh('parcel_pouch_handle', makeTaperedTube([[-0.06 * S, 0, 0], [-0.03 * S, 0.045 * S, 0], [0.03 * S, 0.045 * S, 0], [0.06 * S, 0, 0]], 0.010 * S, 10, 6), matTrim);
    bagHandle.position.set(-0.13 * S, L.cargoFloorY + 0.20 * S, L.cargoCenterZ + 0.08 * S);
    bagHandle.rotation.y = -0.14;
    chassisPivot.add(linerFloor, parcelBox, parcelTape, thermalBag, bagHandle);

    mountSurfaceDecal('side_livery_l', cargoTubMesh, matSideDecal, [L.cargoD * 0.72, L.cargoH * 0.74], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto' });
    mountSurfaceDecal('side_livery_r', cargoTubMesh, matSideDecal, [L.cargoD * 0.72, L.cargoH * 0.74], { face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rubRail = makeMesh(`side_rub_rail_${tag}`, makeRoundedBox(0.032 * S, 0.046 * S, L.cargoD * 0.94, 0.012 * S, 2, 2.5), matBumper);
        rubRail.position.set(sgn * (L.cargoW * 0.5 + 0.01 * S), L.beltlineY + 0.04 * S, L.cargoCenterZ);
        chassisPivot.add(rubRail);
    }

    const nfcBezel = makeMesh('nfc_reader_bezel', makeRoundedBox(0.022 * S, 0.085 * S, 0.085 * S, 0.010 * S, 2, 2.5), matTrim);
    nfcBezel.position.set(L.cargoW * 0.5 + 0.008 * S, L.cargoTopY - 0.065 * S, L.cargoFrontZ - 0.09 * S);
    const nfcRing = makeMesh('nfc_reader_ring', new THREE.TorusGeometry(0.024 * S, 0.005 * S, 6, 16), matLight, false);
    nfcRing.rotation.y = Math.PI * 0.5;
    nfcRing.position.set(L.cargoW * 0.5 + 0.021 * S, L.cargoTopY - 0.065 * S, L.cargoFrontZ - 0.09 * S);
    chassisPivot.add(nfcBezel, nfcRing);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', chassisPivot, [0, L.cargoTopY, L.cargoRearZ + 0.016 * S], {
        role: 'cargo_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-72, 0] }, defaultOpenRatio: openAmount
    }));
    const lidHost = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-openAmount * (Math.PI * 0.34), 0, 0] });

    const lidGeo = makeVaultedChestBox(L.cargoW + 0.018 * S, L.cargoW * 0.86, 0.068 * S, L.cargoD + 0.018 * S, L.cargoD * 0.84, 0.056 * S, { hollow: true, wallThickness: 0.028 * S });
    const lidMesh = markNamedPart(makeMesh('cargo_lid_shell', bakeConvexEdgeHighlight(lidGeo, 0.08), matLid));
    lidMesh.position.set(0, 0.030 * S, L.cargoD * 0.5 - 0.016 * S);
    lidHost.add(lidMesh);
    lidGeo.dispose();

    const lidLatch = makeMesh('lid_front_latch', makeRoundedBox(0.18 * S, 0.032 * S, 0.036 * S, 0.008 * S, 2, 2.6), matChrome);
    lidLatch.position.set(0, 0.018 * S, L.cargoD - 0.004 * S);
    const lidHandle = makeMesh('lid_grab_handle', makeTaperedTube([[-0.12 * S, 0, 0], [-0.10 * S, 0.032 * S, 0.018 * S], [0.10 * S, 0.032 * S, 0.018 * S], [0.12 * S, 0, 0]], 0.011 * S, 12, 8), matTrim);
    lidHandle.position.set(0, 0.052 * S, L.cargoD - 0.025 * S);
    lidHost.add(lidLatch, lidHandle);

    mountSurfaceDecal('lid_top_decal', lidMesh, matTopDecal, [L.cargoW * 0.66, L.cargoD * 0.52], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeKnuckle = makeMesh(`lid_hinge_${tag}`, makeRoundedBox(0.056 * S, 0.038 * S, 0.044 * S, 0.010 * S, 2, 2.5), matChrome);
        hingeKnuckle.position.set(sgn * (L.cargoW * 0.34), 0.0, -0.012 * S);
        lidHost.add(hingeKnuckle);

        buildTelescopingPiston(
            `lid_strut_${tag}`,
            chassisPivot, [sgn * (L.cargoW * 0.5 - 0.062 * S), L.cargoTopY - 0.11 * S, L.cargoRearZ + L.cargoD * 0.28],
            lidHost, [sgn * (L.cargoW * 0.5 - 0.062 * S), 0.010 * S, L.cargoD * 0.42],
            [0.013 * S, 0.0075 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.35 }
        );
    }

    const noseZ = L.cargoFrontZ + (L.length * 0.5 - L.cargoFrontZ) * 0.5;
    const noseD = Math.max(0.14 * S, L.length * 0.5 - L.cargoFrontZ + 0.02 * S);
    const noseCowl = makeMesh('front_sensor_cowl', bakeConvexEdgeHighlight(makeRoundedBox(L.cargoW * 0.94, 0.24 * S, noseD, 0.036 * S, 2, 2.4, 0.92)), matBody);
    noseCowl.position.set(0, L.beltlineY + 0.105 * S, noseZ - 0.01 * S);
    chassisPivot.add(noseCowl);

    const visorBezel = makeMesh('front_visor_bezel', makeRecessedPanel(L.cargoW * 0.74, 0.16 * S, 0.045 * S, 0.018 * S, 0.022 * S, 0.008 * S), matTrim);
    visorBezel.position.set(0, L.beltlineY + 0.115 * S, L.length * 0.5 - 0.006 * S);
    const visorScreen = makeMesh('front_visor_screen', makeRoundedBox(L.cargoW * 0.66, 0.122 * S, 0.014 * S, 0.006 * S, 1, 2.6), matTrim);
    visorScreen.position.set(0, L.beltlineY + 0.115 * S, L.length * 0.5 + 0.004 * S);
    const visorGlass = makeMesh('front_visor_glass', makeRoundedBox(L.cargoW * 0.68, 0.132 * S, 0.012 * S, 0.006 * S, 1, 2.6), matGlass, false);
    visorGlass.position.set(0, L.beltlineY + 0.115 * S, L.length * 0.5 + 0.020 * S);
    chassisPivot.add(visorBezel, visorScreen, visorGlass);

    mountSurfaceDecal('front_face_decal', visorScreen, matFaceDecal, [L.cargoW * 0.64, 0.116 * S], {
        face: '+z', surfaceOffset: 0.0035, conformToSurface: false
    });

    const frontBumper = makeMesh('front_rubber_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.075 * S, 0.095 * S, 0.022 * S, 2, 2.5)), matBumper);
    frontBumper.position.set(0, L.groundClearance + 0.045 * S, L.length * 0.5 + 0.016 * S);
    chassisPivot.add(frontBumper);

    const camGeo = makeLatheProfile([[0, 0], [0.019 * S, 0], [0.019 * S, 0.022 * S], [0.014 * S, 0.028 * S], [0, 0.028 * S]], 12);
    camGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const guard = makeMesh(`front_bumper_guard_${tag}`, makeRoundedBox(0.068 * S, 0.095 * S, 0.055 * S, 0.014 * S, 2, 2.5), matTrim);
        guard.position.set(sgn * (L.width * 0.36), L.groundClearance + 0.055 * S, L.length * 0.5 + 0.042 * S);
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.11 * S, 0.055 * S, 0.036 * S, 0.010 * S, 0.016 * S, 0.005 * S), matTrim);
        hlBezel.position.set(sgn * (L.width * 0.33), L.groundClearance + 0.145 * S, L.length * 0.5 - 0.004 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.084 * S, 0.034 * S, 0.016 * S, 0.006 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * (L.width * 0.33), L.groundClearance + 0.145 * S, L.length * 0.5 + 0.012 * S);
        const camPod = makeMesh(`stereo_cam_${tag}`, camGeo, matChrome);
        camPod.position.set(sgn * 0.11 * S, L.beltlineY + 0.215 * S, L.length * 0.5 - 0.035 * S);
        chassisPivot.add(guard, hlBezel, hlLens, camPod);
    }
    camGeo.dispose();

    const lidarBaseY = L.beltlineY + 0.22 * S;
    const lidarZ = L.cargoFrontZ + noseD * 0.44;
    const lidarPedGeo = makeLatheProfile([[0, 0], [L.rLidar * 1.15, 0], [L.rLidar * 0.92, 0.045 * S], [L.rLidar * 0.78, 0.052 * S], [0, 0.052 * S]], 16);
    const lidarPed = makeMesh('lidar_pedestal', lidarPedGeo, matTrim);
    lidarPed.position.set(0, lidarBaseY, lidarZ);
    chassisPivot.add(lidarPed);
    lidarPedGeo.dispose();

    const lidarPivot = markNamedPart(mountPivotAtLocal('lidar_pivot', chassisPivot, [0, lidarBaseY + 0.052 * S, lidarZ], {
        role: 'lidar_scanner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y' }
    }));
    const lidarDomeGeo = makeLatheProfile([
        [0, 0], [L.rLidar * 0.92, 0], [L.rLidar, 0.014 * S], [L.rLidar, 0.054 * S],
        [L.rLidar * 0.86, 0.074 * S], [L.rLidar * 0.45, 0.084 * S], [0, 0.086 * S]
    ], 18);
    const lidarDome = makeMesh('lidar_rotor_housing', lidarDomeGeo, matLidarRotor);
    const lidarRing = makeMesh('lidar_optical_ring', new THREE.TorusGeometry(L.rLidar * 0.98, 0.0065 * S, 6, 18), matLight, false);
    lidarRing.rotation.x = Math.PI * 0.5;
    lidarRing.position.set(0, 0.034 * S, 0);
    const lidarEye = makeMesh('lidar_emitter_lens', makeRoundedBox(0.026 * S, 0.022 * S, 0.014 * S, 0.005 * S, 1, 2.5), matChrome);
    lidarEye.position.set(0, 0.034 * S, L.rLidar * 0.96);
    lidarPivot.add(lidarDome, lidarRing, lidarEye);
    lidarDomeGeo.dispose();

    const rearBumper = makeMesh('rear_rubber_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.072 * S, 0.085 * S, 0.020 * S, 2, 2.5)), matBumper);
    rearBumper.position.set(0, L.groundClearance + 0.044 * S, -L.length * 0.5 - 0.012 * S);
    const rearVent = makeMesh('rear_cooling_vent', makeRecessedPanel(L.width * 0.56, 0.11 * S, 0.045 * S, 0.016 * S, 0.020 * S, 0.006 * S), matTrim);
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.groundClearance + 0.14 * S, -L.length * 0.5 + 0.008 * S);
    const tlBezel = makeMesh('taillight_bezel', makeRecessedPanel(L.cargoW * 0.78, 0.062 * S, 0.036 * S, 0.012 * S, 0.016 * S, 0.005 * S), matTrim);
    tlBezel.rotation.y = Math.PI;
    tlBezel.position.set(0, L.beltlineY + 0.055 * S, L.cargoRearZ - 0.008 * S);
    const tlLens = makeMesh('taillight_strip', makeRoundedBox(L.cargoW * 0.70, 0.034 * S, 0.016 * S, 0.006 * S, 1, 2.6), matTailLight, false);
    tlLens.position.set(0, L.beltlineY + 0.055 * S, L.cargoRearZ - 0.022 * S);
    chassisPivot.add(rearBumper, rearVent, tlBezel, tlLens);

    for (const sgn of [-1, 1]) {
        const chargePad = makeMesh(`charge_contact_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.052 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
        chargePad.position.set(sgn * 0.11 * S, L.groundClearance + 0.045 * S, -L.length * 0.5 - 0.054 * S);
        chassisPivot.add(chargePad);
    }

    mountSurfaceDecal('rear_warning_decal', cargoTubMesh, matRearDecal, [L.cargoW * 0.76, 0.125 * S], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.055 * S], conformToSurface: 'auto'
    });

    const flagX = -(L.cargoW * 0.5 - 0.045 * S);
    const flagZ = L.cargoRearZ - 0.045 * S;
    const flagSpringGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.020 * S, 0.055 * S], [0.012 * S, 0.070 * S], [0, 0.070 * S]], 10);
    const flagSpring = makeMesh('safety_flag_spring', flagSpringGeo, matChrome);
    flagSpring.position.set(flagX, L.beltlineY - 0.01 * S, flagZ);
    const mastGeo = makeTaperedTube([
        [0, 0, 0], [-0.012 * S, 0.36 * S, -0.025 * S], [-0.028 * S, 0.74 * S, -0.068 * S], [-0.038 * S, 0.96 * S, -0.10 * S]
    ], [0.009 * S, 0.007 * S, 0.0055 * S, 0.0045 * S], 14, 8);
    const mastMesh = markNamedPart(makeMesh('safety_flag_mast', mastGeo, matTrim));
    mastMesh.position.set(flagX, L.beltlineY + 0.055 * S, flagZ);
    const pennantGeo = makeBeveledExtrude([[0, 0], [0.22 * S, 0.065 * S], [0, 0.135 * S]], 0.008 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.006 * S });
    pennantGeo.rotateY(Math.PI);
    const pennantMesh = makeMesh('safety_flag_pennant', pennantGeo, matFlag);
    pennantMesh.position.set(flagX - 0.032 * S, L.beltlineY + 0.84 * S, flagZ - 0.088 * S);
    const flagBeacon = makeMesh('safety_flag_beacon', makeLatheProfile([[0, 0], [0.016 * S, 0.006 * S], [0.015 * S, 0.028 * S], [0, 0.038 * S]], 10), matStrobe, false);
    flagBeacon.position.set(flagX - 0.038 * S, L.beltlineY + 1.005 * S, flagZ - 0.10 * S);
    chassisPivot.add(flagSpring, mastMesh, pennantMesh, flagBeacon);
    flagSpringGeo.dispose();
    mastGeo.dispose();
    pennantGeo.dispose();

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.022 * S, 0.018 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleRows = L.isSixWheel
        ? [['f', L.frontAxleZ, true], ['m', 0, false], ['r', L.rearAxleZ, true]]
        : [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]];

    for (const [axleTag, zPos, canSteer] of axleRows) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.020 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matBumper);
            flare.position.set(sgn * (L.width * 0.5 + 0.004 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            makeStrutBetween(
                `susp_arm_${axleTag}${side}`,
                [sgn * (L.width * 0.28), L.groundClearance + 0.055 * S, zPos],
                [sgn * (L.trackHalfW - 0.018 * S), L.rWheel, zPos],
                0.014 * S, matChrome, { parent: chassisPivot }
            );

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0, L.cargoTopY + 0.12 * S, L.cargoCenterZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.cargoFloorY + 0.02 * S, L.cargoCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', lidHost, [0, 0.13 * S, L.cargoD * 0.5 - 0.016 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(chassisPivot, { name: 'col_bot_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(lidHost, { name: 'col_bot_lid', type: 'box', parentNode: lidHost, layer: 'vehicle' });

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