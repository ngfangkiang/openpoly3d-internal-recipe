// Asset: armored_cash_van | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'armored_cash_van',
    name: 'Armored Cash Transport Van',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'armored_vault'],
    sceneTags: ['vehicle', 'van', 'armored', 'cash_transport', 'security', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brinks_navy', options: ['brinks_navy', 'federal_mint', 'tactical_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.6, min: 4.2, max: 5.0, step: 0.2 },
        hasRoofSecurityRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aegis Security Navy', values: { colorway: 'brinks_navy', accentColor: '', chassisLength: 4.6, hasRoofSecurityRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mint Courier', values: { colorway: 'federal_mint', accentColor: '', chassisLength: 4.2, hasRoofSecurityRig: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Convoy Open', values: { colorway: 'brinks_navy', accentColor: '#FFB703', chassisLength: 5.0, hasRoofSecurityRig: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Vault Patrol', values: { colorway: 'tactical_slate', accentColor: '#00E5FF', chassisLength: 4.4, hasRoofSecurityRig: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unmarked Spec Open', values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', chassisLength: 4.8, hasRoofSecurityRig: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['security_checkpoint_booth', 'armored_cash_pallet', 'city_bank_vault_entrance', 'armored_guard_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brinks_navy', 'federal_mint', 'tactical_slate'], 'brinks_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.2, 5.0, 4.6);
    const hasRoofSecurityRig = options.hasRoofSecurityRig !== undefined ? Boolean(options.hasRoofSecurityRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofSecurityRig, openAmount, nightMode, scale: S });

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
        brinks_navy: { body: '#243B55', secondary: '#E5ECF4', trim: '#232830', rim: '#AEB8C4', caliper: '#D97706', beacon: '#FF9E2C', stripe: '#D4A24C', label: 'AEGIS SECURE' },
        federal_mint: { body: '#EEF3F7', secondary: '#2E5A44', trim: '#252B31', rim: '#C4CDD6', caliper: '#2E6F40', beacon: '#00E5FF', stripe: '#2E6F40', label: 'FEDERAL MINT' },
        tactical_slate: { body: '#39414C', secondary: '#242930', trim: '#1C2026', rim: '#7E8794', caliper: '#E63946', beacon: '#00E5FF', stripe: '#94A3B8', label: 'ARMOR TRANSIT' }
    };
    const pal = PALETTES[colorway] || PALETTES.brinks_navy;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const headlightHex = '#FFF6E5';

    const frontAxleZ = chassisLength * 0.31 * S;
    const rearAxleZ = -chassisLength * 0.30 * S;
    const rWheel = 0.43 * S;
    const doorFrontZ = frontAxleZ - rWheel - 0.10 * S;
    const doorRearZ = doorFrontZ - 0.88 * S;
    const vaultFrontZ = doorRearZ - 0.04 * S;
    const vaultRearZ = -chassisLength * 0.5 * S + 0.05 * S;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 2.08 * S,
        groundClearance: 0.28 * S,
        beltlineY: 1.00 * S,
        roofY: 1.72 * S,
        vaultRoofY: 2.04 * S,
        rWheel,
        tireW: 0.32 * S,
        frontAxleZ,
        rearAxleZ,
        trackHalfW: 0.90 * S,
        doorFrontZ,
        doorRearZ,
        doorBotY: 0.42 * S,
        vaultFrontZ,
        vaultRearZ,
        vaultLen: vaultFrontZ - vaultRearZ,
        vaultCenterZ: (vaultFrontZ + vaultRearZ) * 0.5,
        vaultWallThick: 0.11 * S,
        vaultFloorY: 1.01 * S,
        vaultDoorBotY: 1.03 * S,
        vaultDoorTopY: 1.97 * S
    });

    const rl = roleProfile.roughnessLadder;
    const matBody = makeMat('mat_van_body', 'primary_surface', {
        color: pal.body, roughness: Math.max(0.32, rl.armorOrPaint), metalness: 0.22, hdrClearcoat: 0.45, microKind: 'panel_lines'
    });
    const matSecondary = makeMat('mat_van_secondary', 'primary_surface', {
        color: pal.secondary, roughness: 0.38, metalness: 0.18, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_van_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.08, microKind: 'rubber'
    });
    const matArmorSteel = makeMat('mat_van_steel', 'metal_hardware', {
        color: '#49525E', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_van_chrome', 'metal_hardware', {
        color: '#CFD8E3', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_van_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTire = makeMat('mat_van_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_van_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_van_rotor', 'metal_hardware', {
        color: '#6A727E', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_van_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.30, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_van_glass', 'glass_clear', {
        color: '#7BB8D4', roughness: 0.09, metalness: 0.18, transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false
    });
    const matVaultInner = makeMat('mat_vault_inner', 'secondary_trim', {
        color: '#2B313B', roughness: 0.78, metalness: 0.12
    });
    const matCashCrate = makeMat('mat_cash_crate', 'wood_natural', {
        color: '#3B8C5A', roughness: 0.68, metalness: 0.06, microKind: 'cloth_fold'
    });
    const matHeadlight = makeMat('mat_van_headlight', 'emissive_core', {
        color: headlightHex, roughness: 0.12, metalness: 0.05,
        emissive: headlightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: headlightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: headlightHex, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_van_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_van_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.26,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const sideLiveryMat = makeCanvasDecal('decal_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.68, w, h * 0.12);
        ctx.fillStyle = '#F8FAFC';
        ctx.fillRect(0, h * 0.83, w, h * 0.04);
        ctx.beginPath();
        ctx.moveTo(w * 0.12, h * 0.14);
        ctx.lineTo(w * 0.22, h * 0.14);
        ctx.lineTo(w * 0.22, h * 0.42);
        ctx.lineTo(w * 0.17, h * 0.56);
        ctx.lineTo(w * 0.12, h * 0.42);
        ctx.closePath();
        ctx.fillStyle = pal.stripe;
        ctx.fill();
        ctx.lineWidth = 5;
        ctx.strokeStyle = '#F8FAFC';
        ctx.stroke();
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, w * 0.26, h * 0.31, w * 0.68);
        ctx.fillStyle = '#CBD5E1';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('ARMORED CASH UNIT 04', w * 0.26, h * 0.52, w * 0.68);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.1 });

    const roofIdMat = makeCanvasDecal('decal_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F8FAFC';
        ctx.lineWidth = 10;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04', w * 0.5, h * 0.52, w * 0.78);
    }, { width: 256, height: 256, roughness: 0.5, metalness: 0.05 });

    const plateMat = makeCanvasDecal('decal_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F1F5F9';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#0F172A';
        ctx.font = 'bold 52px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-048', w * 0.5, h * 0.54, w * 0.84);
    }, { width: 256, height: 128, transparent: false, roughness: 0.4, metalness: 0.1 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brinks_navy;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_van_body) matByName.mat_van_body.color.set(p.body);
        if (matByName.mat_van_secondary) matByName.mat_van_secondary.color.set(p.secondary);
        if (matByName.mat_van_trim) matByName.mat_van_trim.color.set(p.trim);
        if (matByName.mat_van_rim) matByName.mat_van_rim.color.set(p.rim);
        if (matByName.mat_van_caliper) matByName.mat_van_caliper.color.set(p.caliper);
        if (matByName.mat_van_beacon) {
            matByName.mat_van_beacon.color.set(bx);
            setDayEmissive(matByName.mat_van_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_van_beacon, bx, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.06 * S,
        trunkSlopeDrop: 0.0,
        hoodLength: Math.max(0.68 * S, L.length * 0.5 - L.doorFrontZ - 0.04 * S),
        trunkLength: 0.12 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('van_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_ram_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.24 * S, 0.26 * S, 0.022 * S, 2, 2.4)), matArmorSteel);
    frontBumper.position.set(0, L.groundClearance + 0.11 * S, L.length * 0.5 + 0.04 * S);
    const frontSkid = makeMesh('front_skid_plate', makeRoundedBox(L.width * 0.72, 0.14 * S, 0.18 * S, 0.016 * S, 2, 2.4), matTrim);
    frontSkid.position.set(0, L.groundClearance + 0.01 * S, L.length * 0.5 - 0.02 * S);
    const grille = makeMesh('front_armored_grille', makeRecessedPanel(L.width * 0.58, 0.34 * S, 0.08 * S, 0.032 * S, 0.045 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.44 * S, L.length * 0.5 - 0.008 * S);
    chassisPivot.add(frontBumper, frontSkid, grille);

    for (let i = -2; i <= 2; i++) {
        const slat = makeMesh(`grille_slat_${i + 2}`, makeRoundedBox(0.032 * S, 0.27 * S, 0.035 * S, 0.006 * S, 1, 2.4), matArmorSteel);
        slat.position.set(i * 0.19 * S, L.groundClearance + 0.44 * S, L.length * 0.5 + 0.012 * S);
        chassisPivot.add(slat);
    }

    const hoodVent = makeMesh('hood_louver_panel', makeRecessedPanel(0.84 * S, 0.04 * S, 0.34 * S, 0.025 * S, 0.02 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
    hoodVent.position.set(0, L.beltlineY - 0.035 * S, L.doorFrontZ + 0.48 * S);
    chassisPivot.add(hoodVent);

    mountSurfaceDecal('front_license_plate', frontBumper, plateMat, [0.34 * S, 0.14 * S], { face: '+z', surfaceOffset: 0.005 * S });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.44 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.20 * S, 0.08 * S, 0.026 * S, 0.04 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.78 * S, hlY, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.12 * S, 0.026 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.78 * S, hlY, L.length * 0.5 + 0.016 * S);
        const hlGuard = makeMesh(`headlight_guard_${tag}`, makeRoundedBox(0.30 * S, 0.022 * S, 0.028 * S, 0.005 * S, 1, 2.4), matArmorSteel);
        hlGuard.position.set(sgn * 0.78 * S, hlY, L.length * 0.5 + 0.034 * S);
        const towHook = makeMesh(`front_tow_shackle_${tag}`, makeRoundedBox(0.06 * S, 0.09 * S, 0.10 * S, 0.012 * S, 1, 2.4), matBrass);
        towHook.position.set(sgn * 0.54 * S, L.groundClearance + 0.08 * S, L.length * 0.5 + 0.16 * S);
        const stepBoard = makeMesh(`cab_running_board_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.06 * S, 0.88 * S, 0.012 * S, 2, 2.4)), matArmorSteel);
        stepBoard.position.set(sgn * (L.width * 0.5 + 0.05 * S), L.groundClearance + 0.05 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(hlBezel, hlLens, hlGuard, towHook, stepBoard);
    }

    const gh = buildVehicleGreenhouse('van_cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.47,
        roofHalfW: L.width * 0.43,
        frontBotZ: L.doorFrontZ + 0.04 * S,
        frontTopZ: L.doorFrontZ - 0.22 * S,
        rearBotZ: L.doorRearZ - 0.04 * S,
        rearTopZ: L.doorRearZ - 0.04 * S,
        roofThick: 0.09 * S,
        pillarRadius: 0.048 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matVaultInner, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matArmorSteel, trim: matTrim, glass: matGlass }, { scale: S });

        const doorHandle = makeMesh(`cab_door_handle_${side}`, makeRoundedBox(0.045 * S, 0.045 * S, 0.16 * S, 0.008 * S, 1, 2.4), matChrome);
        doorHandle.position.set(sgn * 0.025 * S, L.beltlineY - 0.12 * S, -(L.doorFrontZ - L.doorRearZ) * 0.72);
        door.doorHost.add(doorHandle);
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        hudColor: beaconHex,
        partitionCage: true,
        roofY: L.roofY,
        partitionZ: gh.bBotZ,
        cabinHalfW: gh.cabinHalfW,
        roofHalfW: gh.roofHalfW,
        partitionBars: 7
    }, { trim: matTrim, hardware: matArmorSteel });

    const vaultH = L.vaultRoofY - L.beltlineY;
    const vaultCenterY = L.beltlineY + vaultH * 0.5;
    const vaultOuterHalfW = L.width * 0.5 - 0.008 * S;

    const vaultFrontWall = makeMesh('vault_front_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(vaultOuterHalfW * 2, vaultH, L.vaultWallThick, 0.02 * S, 2, 2.4)), matBody);
    vaultFrontWall.position.set(0, vaultCenterY, L.vaultFrontZ - L.vaultWallThick * 0.5);
    const vaultRoofSlab = markNamedPart(makeMesh('vault_roof_slab', bakeConvexEdgeHighlight(makeRoundedBox(vaultOuterHalfW * 2 + 0.02 * S, 0.11 * S, L.vaultLen + 0.04 * S, 0.024 * S, 2, 2.4)), matSecondary));
    vaultRoofSlab.position.set(0, L.vaultRoofY - 0.045 * S, L.vaultCenterZ);
    const vaultFloorSlab = makeMesh('vault_interior_floor', makeRoundedBox(vaultOuterHalfW * 2 - L.vaultWallThick * 1.8, 0.06 * S, L.vaultLen - 0.06 * S, 0.01 * S, 1, 2.4), matVaultInner);
    vaultFloorSlab.position.set(0, L.vaultFloorY, L.vaultCenterZ);
    const cabOverBrow = makeMesh('vault_cab_brow', bakeConvexEdgeHighlight(makeRoundedBox(vaultOuterHalfW * 1.92, 0.28 * S, 0.56 * S, 0.03 * S, 2, 2.4, 0.86)), matSecondary);
    cabOverBrow.position.set(0, L.roofY + 0.15 * S, L.vaultFrontZ + 0.24 * S);
    chassisPivot.add(vaultFrontWall, vaultRoofSlab, vaultFloorSlab, cabOverBrow);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wall = markNamedPart(makeMesh(`vault_side_wall_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.vaultWallThick, vaultH, L.vaultLen, 0.018 * S, 2, 2.4)), matBody));
        wall.position.set(sgn * (vaultOuterHalfW - L.vaultWallThick * 0.5), vaultCenterY, L.vaultCenterZ);
        chassisPivot.add(wall);

        const rubRail = makeMesh(`vault_armor_rubrail_${tag}`, makeRoundedBox(0.055 * S, 0.11 * S, L.vaultLen + 0.02 * S, 0.012 * S, 2, 2.4), matArmorSteel);
        rubRail.position.set(sgn * (L.width * 0.5 + 0.018 * S), L.beltlineY + 0.01 * S, L.vaultCenterZ);
        chassisPivot.add(rubRail);

        const gunPort = makeMesh(`vault_gun_port_${tag}`, makeRecessedPanel(0.05 * S, 0.18 * S, 0.42 * S, 0.024 * S, 0.028 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matArmorSteel);
        gunPort.position.set(sgn * (vaultOuterHalfW + 0.014 * S), L.beltlineY + vaultH * 0.68, L.vaultFrontZ - 0.56 * S);
        const portGlass = makeMesh(`vault_port_glass_${tag}`, makeRoundedBox(0.02 * S, 0.10 * S, 0.30 * S, 0.005 * S, 1, 2.4), matGlass, false);
        portGlass.position.set(sgn * (vaultOuterHalfW + 0.012 * S), L.beltlineY + vaultH * 0.68, L.vaultFrontZ - 0.56 * S);
        chassisPivot.add(gunPort, portGlass);

        for (let r = 0; r < 3; r++) {
            const zRib = L.vaultFrontZ - 0.22 * S - r * (L.vaultLen - 0.44 * S) * 0.5;
            const rib = makeMesh(`vault_rib_${tag}_${r}`, makeRoundedBox(0.032 * S, vaultH - 0.14 * S, 0.055 * S, 0.008 * S, 1, 2.4), matArmorSteel);
            rib.position.set(sgn * (vaultOuterHalfW + 0.008 * S), vaultCenterY, zRib);
            chassisPivot.add(rib);
        }

        mountSurfaceDecal(`livery_side_${tag}`, wall, sideLiveryMat, [L.vaultLen * 0.62, vaultH * 0.46], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.006 * S,
            offsetUV: [0, -0.06 * S]
        });
    }

    const crateSpecs = [
        { name: 'cash_strongbox_1', pos: [-0.36 * S, L.vaultFloorY + 0.17 * S, L.vaultCenterZ - 0.18 * S], rotY: 0.06 },
        { name: 'cash_strongbox_2', pos: [0.34 * S, L.vaultFloorY + 0.17 * S, L.vaultCenterZ - 0.12 * S], rotY: -0.08 },
        { name: 'cash_strongbox_3', pos: [0.02 * S, L.vaultFloorY + 0.44 * S, L.vaultCenterZ - 0.16 * S], rotY: 0.14 }
    ];
    for (const cs of crateSpecs) {
        const box = makeMesh(cs.name, makeRoundedBox(0.56 * S, 0.28 * S, 0.44 * S, 0.02 * S, 1, 2.4), matCashCrate);
        box.position.set(cs.pos[0], cs.pos[1], cs.pos[2]);
        box.rotation.y = cs.rotY;
        const clasp = makeMesh(`${cs.name}_clasp`, makeRoundedBox(0.14 * S, 0.06 * S, 0.46 * S, 0.008 * S, 1, 2.4), matBrass);
        clasp.position.set(cs.pos[0], cs.pos[1] + 0.06 * S, cs.pos[2]);
        clasp.rotation.y = cs.rotY;
        chassisPivot.add(box, clasp);
    }

    const rearDoorH = L.vaultDoorTopY - L.vaultDoorBotY;
    const rearDoorW = (vaultOuterHalfW - L.vaultWallThick) * 0.98;
    const rearDoorY = (L.vaultDoorBotY + L.vaultDoorTopY) * 0.5;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * (vaultOuterHalfW - L.vaultWallThick * 0.85);
        const rPivot = markNamedPart(mountPivotAtLocal(`rear_door_${side}_pivot`, chassisPivot, [hingeX, rearDoorY, L.vaultRearZ], {
            role: 'cargo_door',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: side === 'l' ? { y: [0, 115] } : { y: [-115, 0] }
        }));
        const rHost = makeOffsetGroup(rPivot, `rear_door_${side}_offset`, { rot: [0, sgn * openAmount * 1.45, 0] });

        const panel = makeMesh(`rear_door_panel_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(rearDoorW, rearDoorH, 0.09 * S, 0.016 * S, 2, 2.4)), matBody);
        panel.position.set(-sgn * (rearDoorW * 0.5), 0, -0.02 * S);
        const viewFrame = makeMesh(`rear_door_viewport_${side}`, makeRecessedPanel(0.32 * S, 0.20 * S, 0.05 * S, 0.024 * S, 0.024 * S, 0.006 * S, { upAxis: '-z' }), matArmorSteel);
        viewFrame.position.set(-sgn * (rearDoorW * 0.48), rearDoorH * 0.22, -0.06 * S);
        const viewGlass = makeMesh(`rear_door_glass_${side}`, makeRoundedBox(0.24 * S, 0.12 * S, 0.02 * S, 0.005 * S, 1, 2.4), matGlass, false);
        viewGlass.position.set(-sgn * (rearDoorW * 0.48), rearDoorH * 0.22, -0.062 * S);
        const lockBar = makeMesh(`rear_door_lockbar_${side}`, makeRoundedBox(0.04 * S, rearDoorH * 0.72, 0.045 * S, 0.008 * S, 1, 2.4), matChrome);
        lockBar.position.set(-sgn * (rearDoorW - 0.12 * S), -0.04 * S, -0.075 * S);
        const lockWheel = makeMesh(`rear_door_handle_${side}`, makeRoundedBox(0.11 * S, 0.05 * S, 0.06 * S, 0.008 * S, 1, 2.4), matBrass);
        lockWheel.position.set(-sgn * (rearDoorW - 0.12 * S), -0.04 * S, -0.105 * S);
        rHost.add(panel, viewFrame, viewGlass, lockBar, lockWheel);

        for (const hy of [-rearDoorH * 0.32, rearDoorH * 0.32]) {
            const hingeBarrel = makeMesh(`rear_hinge_${side}_${hy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.055 * S, 0.11 * S, 0.06 * S, 0.012 * S, 1, 2.4), matArmorSteel);
            hingeBarrel.position.set(0, hy, -0.04 * S);
            rHost.add(hingeBarrel);
        }
    }

    const rearStepBumper = makeMesh('rear_step_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.20 * S, 0.30 * S, 0.02 * S, 2, 2.4)), matArmorSteel);
    rearStepBumper.position.set(0, L.groundClearance + 0.14 * S, -L.length * 0.5 - 0.06 * S);
    const towPintle = makeMesh('rear_tow_pintle', makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.018 * S, 1, 2.4), matBrass);
    towPintle.position.set(0, L.groundClearance + 0.14 * S, -L.length * 0.5 - 0.22 * S);
    chassisPivot.add(rearStepBumper, towPintle);

    mountSurfaceDecal('rear_license_plate', lowerChassisMesh, plateMat, [0.34 * S, 0.14 * S], {
        face: '-z', surfaceOffset: 0.006 * S, offsetUV: [0, 0.04 * S]
    });

    const exhaustGeo = makeLatheProfile([[0.042 * S, 0], [0.050 * S, 0.02 * S], [0.050 * S, 0.18 * S], [0.036 * S, 0.18 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pipe = makeMesh(`exhaust_tip_${tag}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.66 * S, L.groundClearance + 0.04 * S, -L.length * 0.5 - 0.08 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.26 * S, 0.34 * S, 0.07 * S, 0.022 * S, 0.03 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * 0.80 * S, L.beltlineY - 0.24 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.16 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.80 * S, L.beltlineY - 0.18 * S, -L.length * 0.5 - 0.016 * S);
        const tlAmber = makeMesh(`taillight_amber_${tag}`, makeRoundedBox(0.18 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matBeacon, false);
        tlAmber.position.set(sgn * 0.80 * S, L.beltlineY - 0.32 * S, -L.length * 0.5 - 0.016 * S);
        const mudFlap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(L.tireW * 1.02, 0.24 * S, 0.028 * S, 0.006 * S, 1, 2.4), matTrim);
        mudFlap.position.set(sgn * L.trackHalfW, L.groundClearance - 0.06 * S, L.rearAxleZ - L.rWheel - 0.09 * S);
        chassisPivot.add(pipe, tlBezel, tlLens, tlAmber, mudFlap);
    }
    exhaustGeo.dispose();

    const roofHatch = makeMesh('vault_escape_hatch', makeRecessedPanel(0.68 * S, 0.07 * S, 0.64 * S, 0.05 * S, 0.035 * S, 0.01 * S, { upAxis: '+y' }), matArmorSteel);
    roofHatch.position.set(0, L.vaultRoofY + 0.02 * S, L.vaultCenterZ + 0.42 * S);
    const roofAcPod = makeMesh('vault_ac_unit', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.16 * S, 0.58 * S, 0.028 * S, 2, 2.4)), matTrim);
    roofAcPod.position.set(0, L.vaultRoofY + 0.07 * S, L.vaultRearZ + 0.54 * S);
    chassisPivot.add(roofHatch, roofAcPod);

    mountSurfaceDecal('roof_unit_number', vaultRoofSlab, roofIdMat, [0.76 * S, 0.76 * S], {
        face: '+y', surfaceOffset: 0.006 * S, offsetUV: [0, 0.06 * S]
    });

    const commsBase = makeMesh('asymm_comms_box_l', makeRoundedBox(0.18 * S, 0.14 * S, 0.22 * S, 0.016 * S, 1, 2.4), matArmorSteel);
    commsBase.position.set(vaultOuterHalfW - 0.18 * S, L.vaultRoofY + 0.06 * S, L.vaultRearZ + 0.24 * S);
    makeStrutBetween('asymm_comms_whip_l', [vaultOuterHalfW - 0.18 * S, L.vaultRoofY + 0.11 * S, L.vaultRearZ + 0.24 * S], [vaultOuterHalfW - 0.22 * S, L.vaultRoofY + 0.86 * S, L.vaultRearZ + 0.14 * S], [0.016 * S, 0.007 * S], matChrome, { parent: chassisPivot });
    const rearGrabRail = makeMesh('asymm_grab_rail_r', makeRoundedBox(0.04 * S, 0.64 * S, 0.06 * S, 0.01 * S, 1, 2.4), matChrome);
    rearGrabRail.position.set(-(vaultOuterHalfW + 0.02 * S), L.beltlineY + 0.44 * S, L.vaultRearZ + 0.06 * S);
    chassisPivot.add(commsBase, rearGrabRail);

    if (hasRoofSecurityRig) {
        const bullbarBot = makeMesh('front_bullbar_cross_bot', makeRoundedBox(1.24 * S, 0.06 * S, 0.06 * S, 0.014 * S, 1, 2.4), matArmorSteel);
        bullbarBot.position.set(0, L.groundClearance + 0.30 * S, L.length * 0.5 + 0.16 * S);
        const bullbarTop = makeMesh('front_bullbar_cross_top', makeRoundedBox(1.24 * S, 0.06 * S, 0.06 * S, 0.014 * S, 1, 2.4), matArmorSteel);
        bullbarTop.position.set(0, L.groundClearance + 0.64 * S, L.length * 0.5 + 0.14 * S);
        chassisPivot.add(bullbarBot, bullbarTop);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`bullbar_post_${tag}`, [sgn * 0.48 * S, L.groundClearance + 0.18 * S, L.length * 0.5 + 0.15 * S], [sgn * 0.48 * S, L.groundClearance + 0.66 * S, L.length * 0.5 + 0.14 * S], 0.036 * S, matArmorSteel, { parent: chassisPivot });
            const roofRail = makeMesh(`roof_guard_rail_${tag}`, makeRoundedBox(0.05 * S, 0.09 * S, L.vaultLen * 0.88, 0.012 * S, 1, 2.4), matArmorSteel);
            roofRail.position.set(sgn * (vaultOuterHalfW - 0.07 * S), L.vaultRoofY + 0.05 * S, L.vaultCenterZ);
            chassisPivot.add(roofRail);
        }

        const lightbarBase = makeMesh('roof_lightbar_base', makeRoundedBox(1.16 * S, 0.05 * S, 0.22 * S, 0.012 * S, 1, 2.4), matTrim);
        lightbarBase.position.set(0, L.vaultRoofY + 0.03 * S, L.vaultFrontZ + 0.22 * S);
        const lightbarLens = makeMesh('roof_lightbar_lens', makeRoundedBox(1.06 * S, 0.08 * S, 0.17 * S, 0.018 * S, 2, 2.5), matBeacon, false);
        lightbarLens.position.set(0, L.vaultRoofY + 0.085 * S, L.vaultFrontZ + 0.22 * S);
        const spotHousing = makeMesh('asymm_roof_spotlight_r', makeRoundedBox(0.16 * S, 0.14 * S, 0.18 * S, 0.02 * S, 1, 2.4), matArmorSteel);
        spotHousing.position.set(-(vaultOuterHalfW - 0.24 * S), L.vaultRoofY + 0.08 * S, L.vaultFrontZ + 0.34 * S);
        const spotLens = makeMesh('asymm_roof_spot_lens_r', makeRoundedBox(0.11 * S, 0.09 * S, 0.025 * S, 0.008 * S, 1, 2.4), matHeadlight, false);
        spotLens.position.set(-(vaultOuterHalfW - 0.24 * S), L.vaultRoofY + 0.08 * S, L.vaultFrontZ + 0.43 * S);
        chassisPivot.add(lightbarBase, lightbarLens, spotHousing, spotLens);

        const cctvGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.04 * S], [0.078 * S, 0.09 * S], [0.045 * S, 0.12 * S], [0, 0.13 * S]], 12);
        const cctvRear = makeMesh('roof_cctv_dome_r', cctvGeo, matGlass);
        cctvRear.position.set(0, L.vaultRoofY + 0.005 * S, L.vaultRearZ + 0.14 * S);
        const cctvLed = makeMesh('roof_cctv_led', makeRoundedBox(0.03 * S, 0.03 * S, 0.03 * S, 0.006 * S, 1, 2.4), matBeacon, false);
        cctvLed.position.set(0, L.vaultRoofY + 0.06 * S, L.vaultRearZ + 0.06 * S);
        chassisPivot.add(cctvRear, cctvLed);
        cctvGeo.dispose();
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.065 * S, 0.048 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.055 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matArmorSteel);
            flare.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.40 * S, L.groundClearance + 0.42 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [-0.36 * S, L.vaultFloorY + 0.04 * S, L.vaultCenterZ + 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [0.36 * S, L.vaultFloorY + 0.04 * S, L.vaultCenterZ + 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', chassisPivot, [0, L.vaultRoofY + 0.02 * S, L.vaultCenterZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_van_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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