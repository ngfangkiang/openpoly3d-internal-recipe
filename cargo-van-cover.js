// Asset: cargo_van_cover | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tactical urban cargo van cover with wheel-well chassis, openable cab & rear double doors, hollow cargo bay, and modular roof rack/armor.

export const meta = {
    id: 'cargo_van_cover',
    name: 'Cargo Van Cover',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'tactical_cover'],
    sceneTags: ['vehicle', 'cargo_van', 'tactical_cover', 'urban_barricade', 'military_tactics'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'urban_delivery', options: ['urban_delivery', 'tactical_olive', 'hazard_logistics'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        vanLength: { type: 'number', group: 'proportion', default: 4.40, min: 4.00, max: 4.80, step: 0.20 },
        hasRoofRackAndArmor: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Urban Tactical Van', values: { colorway: 'urban_delivery', accentColor: '', vanLength: 4.40, hasRoofRackAndArmor: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Utility Van', values: { colorway: 'hazard_logistics', accentColor: '', vanLength: 4.00, hasRoofRackAndArmor: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Fortified Cover Open', values: { colorway: 'tactical_olive', accentColor: '', vanLength: 4.80, hasRoofRackAndArmor: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Ambush Cover', values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', vanLength: 4.40, hasRoofRackAndArmor: true, openAmount: 0.2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stripped Delivery Open', values: { colorway: 'urban_delivery', accentColor: '#00E5FF', vanLength: 4.20, hasRoofRackAndArmor: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_sandbag_bunker', 'armored_checkpoint_barrier', 'urban_supply_crate_stack', 'tactical_comms_trailer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['urban_delivery', 'tactical_olive', 'hazard_logistics'], 'urban_delivery');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const vanLength = clamp(options.vanLength, 4.00, 4.80, 4.40);
    const hasRoofRackAndArmor = options.hasRoofRackAndArmor !== undefined ? Boolean(options.hasRoofRackAndArmor) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, vanLength, hasRoofRackAndArmor, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        urban_delivery: { body: '#DDE3EA', armor: '#434C58', trim: '#252A32', stripe: '#2F6FD6', rim: '#AEB8C4', caliper: '#D9483B', light: '#FFF3D1', beacon: '#FF9E2C', crate: '#6F5840' },
        tactical_olive: { body: '#58634B', armor: '#383F32', trim: '#222620', stripe: '#C9A24B', rim: '#5A6154', caliper: '#D4A24C', light: '#FFF1C8', beacon: '#FF9E2C', crate: '#5C523E' },
        hazard_logistics: { body: '#D99B2B', armor: '#3A4048', trim: '#23272E', stripe: '#252A32', rim: '#B4BEC8', caliper: '#E63946', light: '#FFF4D6', beacon: '#00E5FF', crate: '#7A5438' }
    };
    const pal = PALETTES[colorway] || PALETTES.urban_delivery;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const halfLVal = vanLength * 0.5 * S;
    const frontAxleZVal = halfLVal - 0.82 * S;
    const rearAxleZVal = -halfLVal + 0.88 * S;
    const rWheelVal = 0.40 * S;
    const doorFrontZVal = frontAxleZVal - rWheelVal - 0.08 * S;
    const doorRearZVal = doorFrontZVal - 0.94 * S;
    const cargoFrontZVal = doorRearZVal - 0.02 * S;
    const cargoRearZVal = -halfLVal + 0.06 * S;
    const beltlineYVal = 0.96 * S;
    const cabRoofYVal = 1.88 * S;
    const cargoRoofYVal = 2.06 * S;

    const L = strictLayout({
        S,
        length: vanLength * S,
        halfL: halfLVal,
        width: 1.96 * S,
        halfW: 0.98 * S,
        groundClearance: 0.24 * S,
        beltlineY: beltlineYVal,
        cabRoofY: cabRoofYVal,
        cargoRoofY: cargoRoofYVal,
        rWheel: rWheelVal,
        tireW: 0.29 * S,
        frontAxleZ: frontAxleZVal,
        rearAxleZ: rearAxleZVal,
        trackHalfW: 0.86 * S,
        doorFrontZ: doorFrontZVal,
        doorRearZ: doorRearZVal,
        frontTopZ: doorFrontZVal - 0.34 * S,
        cargoFrontZ: cargoFrontZVal,
        cargoRearZ: cargoRearZVal,
        cargoLen: cargoFrontZVal - cargoRearZVal,
        cargoW: 1.90 * S,
        cargoH: cargoRoofYVal - beltlineYVal + 0.04 * S,
        hasRoofRackAndArmor
    });

    const matBody = makeMat('mat_van_body', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.14, hdrClearcoat: 0.55,
        weathering: roleProfile.weatheringPreset || 'subtle', microKind: 'panel_lines'
    });
    const matArmor = makeMat('mat_van_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.56, metalness: 0.32, hdrMetalness: 0.58,
        weathering: 'subtle', microKind: 'metal'
    });
    const matTrim = makeMat('mat_van_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_van_steel', 'metal_hardware', {
        color: '#9AA4B0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrate = makeMat('mat_van_crate', 'wood_natural', {
        color: pal.crate, roughness: 0.76, metalness: 0.04, microKind: 'wood'
    });
    const matTire = makeMat('mat_van_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_van_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_van_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_van_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_van_glass', 'glass_clear', {
        color: '#88C8E6', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_van_headlight', 'emissive_core', {
        color: pal.light, roughness: 0.12, metalness: 0.05,
        emissive: pal.light, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.light, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.light, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_van_taillight', 'emissive_core', {
        color: '#FF2E3B', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E3B', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2E3B', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2E3B', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_van_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matWorkLight = makeMat('mat_van_worklight', 'emissive_core', {
        color: '#FFE5A8', roughness: 0.16, metalness: 0.04,
        emissive: '#FFE5A8', emissiveIntensity: nightMode ? 1.25 : 0.15,
        dayEmissive: '#FFE5A8', dayEmissiveIntensity: 0.15,
        nightEmissive: '#FFE5A8', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const decalSideMat = makeCanvasDecal('decal_van_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.56, w - 32, h * 0.22);
        ctx.fillStyle = '#1E2228';
        for (let i = 0; i < 6; i++) {
            const x0 = 24 + i * 26;
            ctx.beginPath();
            ctx.moveTo(x0, h * 0.56);
            ctx.lineTo(x0 + 14, h * 0.56);
            ctx.lineTo(x0 + 4, h * 0.78);
            ctx.lineTo(x0 - 10, h * 0.78);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#20262E';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('UNIT 04', 28, h * 0.44, w - 56);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('LOGISTICS // COVER', 196, h * 0.71, w - 220);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.05 });

    const decalRoofMat = makeCanvasDecal('decal_van_roof', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#232830';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#232830';
        ctx.font = 'bold 112px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('V-04', w * 0.5, h * 0.52, w - 80);
    }, { width: 512, height: 256, roughness: 0.54, metalness: 0.04 });

    const decalHazardMat = makeCanvasDecal('decal_van_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#E0A228';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        for (let x = -h; x < w + h; x += 48) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + 24, 0);
            ctx.lineTo(x + 24 + h, h);
            ctx.lineTo(x + h, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#1E2228';
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 512, height: 128, roughness: 0.52, metalness: 0.05, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.urban_delivery;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_van_body) matByName.mat_van_body.color.set(p.body);
        if (matByName.mat_van_armor) matByName.mat_van_armor.color.set(p.armor);
        if (matByName.mat_van_trim) matByName.mat_van_trim.color.set(p.trim);
        if (matByName.mat_van_rim) matByName.mat_van_rim.color.set(p.rim);
        if (matByName.mat_van_caliper) matByName.mat_van_caliper.color.set(p.caliper);
        if (matByName.mat_van_crate) matByName.mat_van_crate.color.set(p.crate);
        if (matByName.mat_van_headlight) {
            matByName.mat_van_headlight.color.set(p.light);
            setDayEmissive(matByName.mat_van_headlight, p.light, 0.22);
            setNightEmissive(matByName.mat_van_headlight, p.light, 1.55);
        }
        if (matByName.mat_van_taillight) {
            setDayEmissive(matByName.mat_van_taillight, '#FF2E3B', 0.22);
            setNightEmissive(matByName.mat_van_taillight, '#FF2E3B', 1.45);
        }
        if (matByName.mat_van_beacon) {
            matByName.mat_van_beacon.color.set(bx);
            setDayEmissive(matByName.mat_van_beacon, bx, 0.28);
            setNightEmissive(matByName.mat_van_beacon, bx, 1.65);
        }
        if (matByName.mat_van_worklight) {
            setDayEmissive(matByName.mat_van_worklight, '#FFE5A8', 0.15);
            setNightEmissive(matByName.mat_van_worklight, '#FFE5A8', 1.25);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.15 * S, hoodLength: 0.70 * S, trunkSlopeDrop: 0.0, trunkLength: 0.10 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.16 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('van_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const frontBumper = markNamedPart(makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.19 * S, 0.20 * S, 0.022 * S, 2, 2.5)), matTrim));
    frontBumper.position.set(0, L.groundClearance + 0.09 * S, L.halfL + 0.02 * S);
    const frontSkid = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.62, 0.07 * S, 0.18 * S, 0.012 * S, 2, 2.5)), matArmor);
    frontSkid.position.set(0, L.groundClearance + 0.01 * S, L.halfL - 0.02 * S);
    const frontGrille = markNamedPart(makeMesh('front_grille', makeRecessedPanel(L.width * 0.54, 0.28 * S, 0.08 * S, 0.026 * S, 0.044 * S, 0.008 * S), matTrim));
    frontGrille.position.set(0, L.groundClearance + 0.36 * S, L.halfL - 0.012 * S);
    for (let i = -1; i <= 1; i++) {
        const slat = makeMesh(`grille_slat_${i + 2}`, makeRoundedBox(L.width * 0.46, 0.026 * S, 0.022 * S, 0.005 * S, 1, 2.6), matArmor);
        slat.position.set(0, L.groundClearance + (0.36 + i * 0.068) * S, L.halfL + 0.004 * S);
        chassisPivot.add(slat);
    }
    const rearBumper = markNamedPart(makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.17 * S, 0.22 * S, 0.020 * S, 2, 2.5)), matTrim));
    rearBumper.position.set(0, L.groundClearance + 0.085 * S, -L.halfL - 0.03 * S);
    chassisPivot.add(frontBumper, frontSkid, frontGrille, rearBumper);

    mountSurfaceDecal('rear_bumper_hazard', rearBumper, decalHazardMat, [L.width * 0.72, 0.095 * S], { face: '-z', surfaceOffset: 0.005 });

    const exhaustGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.042 * S, 0.02 * S], [0.042 * S, 0.18 * S], [0.032 * S, 0.18 * S], [0, 0.16 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaustPipe = makeMesh('exhaust_pipe_l', exhaustGeo, matSteel);
    exhaustPipe.position.set(0.60 * S, L.groundClearance + 0.04 * S, -L.halfL - 0.08 * S);
    chassisPivot.add(exhaustPipe);
    exhaustGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.40 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.18 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.68 * S, hlY, L.halfL - 0.010 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.11 * S, 0.026 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.68 * S, hlY, L.halfL + 0.014 * S);
        const shackle = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.09 * S, 0.09 * S, 0.018 * S, 1, 2.4), matSteel);
        shackle.position.set(sgn * 0.48 * S, L.groundClearance + 0.08 * S, L.halfL + 0.12 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.16 * S, 0.34 * S, 0.07 * S, 0.018 * S, 0.030 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.84 * S, L.beltlineY - 0.24 * S, -L.halfL + 0.014 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.10 * S, 0.26 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.84 * S, L.beltlineY - 0.24 * S, -L.halfL - 0.012 * S);

        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(L.tireW * 0.96, 0.22 * S, 0.026 * S, 0.006 * S, 1, 2.6), matTrim);
        mudflap.position.set(sgn * L.trackHalfW, L.groundClearance + 0.03 * S, L.rearAxleZ - L.rWheel - 0.06 * S);
        chassisPivot.add(hlBezel, hlLens, shackle, tlBezel, tlLens, mudflap);
    }

    const gh = buildVehicleGreenhouse('van_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.cabRoofY,
        cabinHalfW: L.halfW * 0.94, roofHalfW: L.halfW * 0.84,
        frontBotZ: L.doorFrontZ, frontTopZ: L.frontTopZ,
        rearBotZ: L.doorRearZ, rearTopZ: L.doorRearZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.16 * S, beltlineY: L.beltlineY,
            bodyHalfW: L.halfW, openAmount: openAmount * 0.72
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matArmor, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: beaconHex,
        partitionCage: true, roofY: L.cabRoofY, partitionZ: L.doorRearZ + 0.04 * S,
        cabinHalfW: gh.cabinHalfW, roofHalfW: gh.roofHalfW
    }, { trim: matTrim, hardware: matSteel });

    const cargoCenterZ = (L.cargoFrontZ + L.cargoRearZ) * 0.5;
    const cargoCenterY = L.beltlineY - 0.03 * S + L.cargoH * 0.5;
    const cargoBoxGeo = makeRecessedPanel(L.cargoW, L.cargoH, L.cargoLen, 0.085 * S, L.cargoLen - 0.15 * S, 0.022 * S, { upAxis: '-z' });
    const cargoBox = markNamedPart(makeMesh('van_cargo_box', cargoBoxGeo, matBody));
    cargoBox.position.set(0, cargoCenterY, cargoCenterZ);
    chassisPivot.add(cargoBox);
    cargoBoxGeo.dispose();

    const cabFairing = makeMesh('cab_roof_fairing', bakeConvexEdgeHighlight(makeRoundedBox(L.cargoW * 0.88, 0.19 * S, 0.36 * S, 0.032 * S, 2, 2.4, 0.86)), matBody);
    cabFairing.position.set(0, L.cabRoofY + 0.075 * S, L.cargoFrontZ + 0.12 * S);
    chassisPivot.add(cabFairing);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rubRail = makeMesh(`cargo_rub_rail_${tag}`, makeRoundedBox(0.032 * S, 0.075 * S, L.cargoLen * 0.94, 0.008 * S, 1, 2.5), matTrim);
        rubRail.position.set(sgn * (L.cargoW * 0.5 + 0.010 * S), L.beltlineY + 0.14 * S, cargoCenterZ);
        const upperTrim = makeMesh(`cargo_upper_trim_${tag}`, makeRoundedBox(0.028 * S, 0.055 * S, L.cargoLen * 0.94, 0.008 * S, 1, 2.5), matArmor);
        upperTrim.position.set(sgn * (L.cargoW * 0.5 + 0.008 * S), L.cargoRoofY - 0.06 * S, cargoCenterZ);
        chassisPivot.add(rubRail, upperTrim);
    }

    mountSurfaceDecal('cargo_livery_l', cargoBox, decalSideMat, [L.cargoLen * 0.72, L.cargoH * 0.54], { face: '+x', surfaceOffset: 0.005, offsetUV: [0, 0.04 * S] });
    mountSurfaceDecal('cargo_livery_r', cargoBox, decalSideMat, [L.cargoLen * 0.72, L.cargoH * 0.54], { face: '-x', surfaceOffset: 0.005, offsetUV: [0, 0.04 * S] });
    mountSurfaceDecal('cargo_roof_id', cargoBox, decalRoofMat, [1.05 * S, 0.56 * S], { face: '+y', surfaceOffset: 0.005, offsetUV: [0, -0.35 * S] });

    const bayFloorY = L.beltlineY + 0.065 * S;
    const bayFloor = makeMesh('cargo_bay_floor', makeRoundedBox(L.cargoW - 0.20 * S, 0.036 * S, L.cargoLen - 0.22 * S, 0.006 * S, 1, 2.6), matTrim);
    bayFloor.position.set(0, bayFloorY, cargoCenterZ + 0.04 * S);
    const workLight = makeMesh('cargo_bay_worklight', makeRoundedBox(0.46 * S, 0.036 * S, 0.14 * S, 0.010 * S, 1, 2.5), matWorkLight, false);
    workLight.position.set(0, L.cargoRoofY - 0.105 * S, cargoCenterZ);
    const supplyCrateL = makeMesh('bay_supply_crate_l', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.42 * S, 0.68 * S, 0.018 * S, 2, 2.5)), matCrate);
    supplyCrateL.position.set(0.44 * S, bayFloorY + 0.228 * S, cargoCenterZ + 0.36 * S);
    const supplyCrateR = makeMesh('bay_supply_crate_r', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.34 * S, 0.58 * S, 0.018 * S, 2, 2.5)), matArmor);
    supplyCrateR.position.set(-0.44 * S, bayFloorY + 0.188 * S, cargoCenterZ + 0.32 * S);
    const supplyCaseTop = makeMesh('bay_ammo_case_top', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.22 * S, 0.44 * S, 0.014 * S, 2, 2.5)), matArmor);
    supplyCaseTop.position.set(0.42 * S, bayFloorY + 0.548 * S, cargoCenterZ + 0.38 * S);
    supplyCaseTop.rotation.y = 0.08;
    chassisPivot.add(bayFloor, workLight, supplyCrateL, supplyCrateR, supplyCaseTop);

    const rearDoorW = (L.cargoW - 0.18 * S) * 0.49;
    const rearDoorH = L.cargoH - 0.15 * S;
    const rearDoorThick = 0.055 * S;
    const rearOpenRad = openAmount * 2.05;
    const rearDoorPivots = {};

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * (L.cargoW * 0.5 - 0.08 * S);
        const rPivot = markNamedPart(mountPivotAtLocal(`door_rear_${side}_pivot`, chassisPivot, [hingeX, cargoCenterY, L.cargoRearZ - 0.010 * S], {
            role: 'cargo_door', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: side === 'l' ? [-135, 0] : [0, 135] }, defaultOpenRatio: openAmount
        }));
        rearDoorPivots[side] = rPivot;
        const rOffset = makeOffsetGroup(rPivot, `door_rear_${side}_offset`, { rot: [0, side === 'l' ? -rearOpenRad : rearOpenRad, 0] });

        const panelX = -sgn * (rearDoorW * 0.5);
        const doorPanel = makeMesh(`rear_door_panel_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(rearDoorW, rearDoorH, rearDoorThick, 0.014 * S, 2, 2.5)), matBody);
        doorPanel.position.set(panelX, 0, -rearDoorThick * 0.5);
        const winBezel = makeMesh(`rear_door_win_bezel_${side}`, makeRecessedPanel(rearDoorW * 0.72, rearDoorH * 0.34, 0.036 * S, 0.022 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
        winBezel.position.set(panelX, rearDoorH * 0.22, -rearDoorThick - 0.004 * S);
        const winGlass = makeMesh(`rear_door_win_glass_${side}`, makeRoundedBox(rearDoorW * 0.62, rearDoorH * 0.26, 0.014 * S, 0.004 * S, 1, 2.6), matGlass, false);
        winGlass.position.set(panelX, rearDoorH * 0.22, -rearDoorThick - 0.002 * S);
        const latchHandle = makeMesh(`rear_door_handle_${side}`, makeRoundedBox(0.045 * S, 0.14 * S, 0.040 * S, 0.010 * S, 1, 2.4), matSteel);
        latchHandle.position.set(-sgn * (rearDoorW - 0.10 * S), -0.04 * S, -rearDoorThick - 0.022 * S);
        rOffset.add(doorPanel, winBezel, winGlass, latchHandle);

        for (const hy of [-rearDoorH * 0.30, rearDoorH * 0.30]) {
            const hinge = makeMesh(`rear_hinge_${side}_${hy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.055 * S, 0.085 * S, 0.055 * S, 0.012 * S, 1, 2.4), matSteel);
            hinge.position.set(-sgn * 0.018 * S, hy, -rearDoorThick * 0.55);
            rOffset.add(hinge);
        }

        if (side === 'l') {
            for (const lx of [-0.22 * S, -0.52 * S]) {
                makeStrutBetween(`rear_ladder_rail_${lx < -0.35 * S ? 'out' : 'in'}`, [lx, -rearDoorH * 0.44, -rearDoorThick - 0.048 * S], [lx, rearDoorH * 0.44, -rearDoorThick - 0.048 * S], 0.016 * S, matArmor, { parent: rOffset });
            }
            for (let r = 0; r < 4; r++) {
                const ry = (-0.32 + r * 0.21) * rearDoorH;
                makeStrutBetween(`rear_ladder_rung_${r + 1}`, [-0.22 * S, ry, -rearDoorThick - 0.048 * S], [-0.52 * S, ry, -rearDoorThick - 0.048 * S], 0.013 * S, matSteel, { parent: rOffset });
            }
        } else {
            const plate = makeMesh('rear_license_plate', makeRoundedBox(0.32 * S, 0.14 * S, 0.016 * S, 0.004 * S, 1, 2.6), matSteel);
            plate.position.set(panelX, -rearDoorH * 0.20, -rearDoorThick - 0.012 * S);
            rOffset.add(plate);
        }
    }

    if (hasRoofRackAndArmor) {
        const bullbarZ = L.halfL + 0.13 * S;
        const bbBotY = L.groundClearance + 0.14 * S;
        const bbTopY = L.groundClearance + 0.56 * S;
        makeStrutBetween('bullbar_top', [-0.52 * S, bbTopY, bullbarZ], [0.52 * S, bbTopY, bullbarZ], 0.028 * S, matArmor, { parent: chassisPivot });
        makeStrutBetween('bullbar_mid', [-0.56 * S, (bbBotY + bbTopY) * 0.5, bullbarZ], [0.56 * S, (bbBotY + bbTopY) * 0.5, bullbarZ], 0.024 * S, matArmor, { parent: chassisPivot });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`bullbar_upright_${tag}`, [sgn * 0.46 * S, bbBotY, bullbarZ], [sgn * 0.46 * S, bbTopY, bullbarZ], 0.030 * S, matArmor, { parent: chassisPivot });
            makeStrutBetween(`bullbar_brace_${tag}`, [sgn * 0.46 * S, bbTopY - 0.04 * S, bullbarZ], [sgn * 0.46 * S, bbTopY - 0.06 * S, L.halfL - 0.04 * S], 0.022 * S, matArmor, { parent: chassisPivot });

            const skirt = makeMesh(`ballistic_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.42 * S, L.cargoLen * 0.72, 0.010 * S, 2, 2.5)), matArmor);
            skirt.position.set(sgn * (L.cargoW * 0.5 + 0.024 * S), L.beltlineY + 0.42 * S, cargoCenterZ + 0.06 * S);
            chassisPivot.add(skirt);
        }

        const rackY = L.cargoRoofY + 0.095 * S;
        const rackHalfW = L.cargoW * 0.43;
        const rackFrontZ = L.cargoFrontZ - 0.14 * S;
        const rackRearZ = L.cargoRearZ + 0.14 * S;
        makeStrutBetween('roof_rack_rail_l', [rackHalfW, rackY, rackRearZ], [rackHalfW, rackY, rackFrontZ], 0.020 * S, matArmor, { parent: chassisPivot });
        makeStrutBetween('roof_rack_rail_r', [-rackHalfW, rackY, rackRearZ], [-rackHalfW, rackY, rackFrontZ], 0.020 * S, matArmor, { parent: chassisPivot });
        makeStrutBetween('roof_rack_front', [-rackHalfW, rackY, rackFrontZ], [rackHalfW, rackY, rackFrontZ], 0.020 * S, matArmor, { parent: chassisPivot });
        makeStrutBetween('roof_rack_rear', [-rackHalfW, rackY, rackRearZ], [rackHalfW, rackY, rackRearZ], 0.020 * S, matArmor, { parent: chassisPivot });
        for (const sz of [rackRearZ + 0.10 * S, cargoCenterZ, rackFrontZ - 0.10 * S]) {
            makeStrutBetween(`roof_rack_cross_${sz.toFixed(2)}`, [-rackHalfW, rackY - 0.02 * S, sz], [rackHalfW, rackY - 0.02 * S, sz], 0.016 * S, matArmor, { parent: chassisPivot });
            for (const sgn of [-1, 1]) {
                makeStrutBetween(`roof_rack_post_${sgn > 0 ? 'l' : 'r'}_${sz.toFixed(2)}`, [sgn * rackHalfW, L.cargoRoofY - 0.02 * S, sz], [sgn * rackHalfW, rackY, sz], 0.018 * S, matSteel, { parent: chassisPivot });
            }
        }

        const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(0.76 * S, 0.055 * S, 0.22 * S, 0.014 * S, 2, 2.5), matTrim);
        beaconBase.position.set(0, L.cargoRoofY + 0.028 * S, L.cargoFrontZ - 0.22 * S);
        const beaconLens = makeMesh('roof_beacon_lens', makeRoundedBox(0.64 * S, 0.075 * S, 0.16 * S, 0.020 * S, 2, 2.4), matBeacon, false);
        beaconLens.position.set(0, L.cargoRoofY + 0.085 * S, L.cargoFrontZ - 0.22 * S);

        const roofCase = makeMesh('roof_tactical_case', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.22 * S, 0.78 * S, 0.022 * S, 2, 2.5)), matCrate);
        roofCase.position.set(0.36 * S, rackY + 0.10 * S, rackRearZ + 0.56 * S);

        const rSpare = 0.33 * S;
        const spareTireGeo = new THREE.TorusGeometry(rSpare * 0.72, rSpare * 0.28, 10, 18);
        spareTireGeo.rotateX(Math.PI * 0.5);
        const spareTire = makeMesh('roof_spare_tire', spareTireGeo, matTrim);
        spareTire.position.set(-0.36 * S, rackY + 0.095 * S, rackRearZ + 0.52 * S);
        const spareHub = makeMesh('roof_spare_hub', makeRoundedBox(0.28 * S, 0.11 * S, 0.28 * S, 0.04 * S, 2, 2.2), matSteel);
        spareHub.position.set(-0.36 * S, rackY + 0.095 * S, rackRearZ + 0.52 * S);
        spareTireGeo.dispose();

        makeStrutBetween('comms_whip_antenna', [0.74 * S, L.cargoRoofY - 0.02 * S, L.cargoFrontZ - 0.18 * S], [0.76 * S, L.cargoRoofY + 0.76 * S, L.cargoFrontZ - 0.30 * S], [0.014 * S, 0.005 * S], matSteel, { parent: chassisPivot });
        chassisPivot.add(beaconBase, beaconLens, roofCase, spareTire, spareHub);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.040 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.010 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.38 * S, L.doorFrontZ - 0.52 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0.42 * S, bayFloorY + 0.03 * S, cargoCenterZ - 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [-0.42 * S, bayFloorY + 0.03 * S, cargoCenterZ - 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', chassisPivot, [0, L.cargoRoofY + (hasRoofRackAndArmor ? 0.11 * S : 0.01 * S), cargoCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_van_hood_cover', type: 'box', parentNode: chassisPivot, layer: 'vehicle',
        center: [0, (L.groundClearance + L.beltlineY) * 0.5, (L.halfL + L.doorFrontZ) * 0.5],
        halfExtents: [L.halfW, (L.beltlineY - L.groundClearance) * 0.5, (L.halfL - L.doorFrontZ) * 0.5]
    });
    addCollider({
        name: 'col_van_cargo_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle',
        center: [0, (L.groundClearance + L.cargoRoofY) * 0.5, (L.doorFrontZ - L.halfL) * 0.5],
        halfExtents: [L.halfW, (L.cargoRoofY - L.groundClearance) * 0.5, (L.doorFrontZ + L.halfL) * 0.5]
    });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addCollider({
            name: `col_door_rear_${side}`, type: 'box', parentNode: rearDoorPivots[side], layer: 'vehicle',
            center: [-sgn * rearDoorW * 0.5, 0, -rearDoorThick * 0.5],
            halfExtents: [rearDoorW * 0.5, rearDoorH * 0.5, rearDoorThick * 0.5]
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}