// Asset: armored_bank_truck | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized heavy armored bank cash-in-transit truck with recessed cab doors, hollow rear vault bay, twin articulated vault doors, bullion cargo, and 512px security livery.
export const meta = {
    id: 'armored_bank_truck',
    name: 'Armored Bank Truck',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'armored_vault'],
    sceneTags: ['vehicle', 'truck', 'armored', 'bank', 'security', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'federal_navy', options: ['federal_navy', 'bullion_silver', 'tactical_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.6, min: 4.2, max: 5.0, step: 0.2 },
        hasBullbarAndBeacon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Federal Navy', values: { colorway: 'federal_navy', accentColor: '', chassisLength: 4.6, hasBullbarAndBeacon: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Urban Courier', values: { colorway: 'bullion_silver', accentColor: '', chassisLength: 4.2, hasBullbarAndBeacon: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Vault Open', values: { colorway: 'federal_navy', accentColor: '#D4A24C', chassisLength: 5.0, hasBullbarAndBeacon: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Escort', values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', chassisLength: 4.8, hasBullbarAndBeacon: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bullion Unload', values: { colorway: 'bullion_silver', accentColor: '#2F6FD6', chassisLength: 4.4, hasBullbarAndBeacon: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_bank_vault_door', 'security_guard_chibi', 'gold_bullion_pallet', 'urban_asphalt_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['federal_navy', 'bullion_silver', 'tactical_slate'], 'federal_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.2, 5.0, 4.6);
    const hasBullbarAndBeacon = options.hasBullbarAndBeacon !== undefined ? Boolean(options.hasBullbarAndBeacon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasBullbarAndBeacon, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        federal_navy: { body: '#273A54', roof: '#DCE4EC', trim: '#232830', steel: '#9AA6B4', stripe: '#D4A24C', beacon: '#FF9E2C', caliper: '#D4A24C' },
        bullion_silver: { body: '#B8C4D0', roof: '#EEF5FB', trim: '#2A303A', steel: '#7A8694', stripe: '#2F6FD6', beacon: '#FF9E2C', caliper: '#2F6FD6' },
        tactical_slate: { body: '#3B424E', roof: '#4D5664', trim: '#1D2128', steel: '#8B96A4', stripe: '#E09F3E', beacon: '#FF9E2C', caliper: '#E63946' }
    };
    const pal = PALETTES[colorway] || PALETTES.federal_navy;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const stripeHex = resolveHex(accentColor, pal.stripe);

    const rWheel = 0.44 * S;
    const length = chassisLength * S;
    const frontAxleZ = length * 0.32;
    const rearAxleZ = -length * 0.30;
    const doorFrontZ = frontAxleZ - rWheel - 0.11 * S;
    const doorRearZ = doorFrontZ - 0.86 * S;
    const vaultFrontZ = doorRearZ - 0.04 * S;
    const vaultRearZ = -length * 0.5 + 0.06 * S;

    const L = strictLayout({
        S,
        length,
        width: 2.06 * S,
        groundClearance: 0.28 * S,
        beltlineY: 1.02 * S,
        cabRoofY: 1.88 * S,
        vaultRoofY: 2.18 * S,
        rWheel,
        tireW: 0.34 * S,
        frontAxleZ,
        rearAxleZ,
        trackHalfW: 0.88 * S,
        doorFrontZ,
        doorRearZ,
        doorBotY: 0.44 * S,
        vaultFrontZ,
        vaultRearZ,
        vaultLen: vaultFrontZ - vaultRearZ,
        vaultCenterZ: (vaultFrontZ + vaultRearZ) * 0.5,
        vaultHalfW: 1.02 * S,
        vaultWallT: 0.10 * S,
        vaultFloorY: 0.94 * S,
        vaultOpeningW: 1.62 * S,
        vaultOpeningH: 1.10 * S,
        hasBullbarAndBeacon
    });

    const matBody = makeMat('mat_truck_body', 'primary_surface', {
        color: pal.body, roughness: Math.max(0.28, roleProfile.roughnessLadder.armorOrPaint), metalness: 0.24,
        hdrMetalness: 0.42, hdrClearcoat: 0.45, microKind: 'panel_lines'
    });
    const matRoof = makeMat('mat_truck_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.35
    });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_truck_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGold = makeMat('mat_truck_gold', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matStripe = makeMat('mat_truck_stripe', 'cloth_accent', {
        color: stripeHex, roughness: 0.36, metalness: 0.18
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#7EC4E8', roughness: 0.09, metalness: 0.18, transparent: true, opacity: 0.58,
        side: THREE.FrontSide, depthWrite: false
    });
    const matVaultInt = makeMat('mat_vault_interior', 'secondary_trim', {
        color: '#343B46', roughness: 0.74, metalness: 0.22, microKind: 'metal'
    });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: '#EAF6FF', roughness: 0.12, metalness: 0.05,
        emissive: '#EAF6FF', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#EAF6FF', dayEmissiveIntensity: 0.28,
        nightEmissive: '#EAF6FF', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matSideLivery = makeCanvasDecal('mat_truck_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = stripeHex;
        ctx.fillRect(12, h * 0.66, w - 24, 18);
        ctx.fillStyle = '#EEF5FB';
        ctx.fillRect(12, h * 0.76, w - 24, 6);
        ctx.save();
        ctx.translate(92, h * 0.40);
        ctx.beginPath();
        ctx.moveTo(0, -46);
        ctx.lineTo(38, -28);
        ctx.lineTo(32, 20);
        ctx.lineTo(0, 48);
        ctx.lineTo(-32, 20);
        ctx.lineTo(-38, -28);
        ctx.closePath();
        ctx.fillStyle = '#D4A24C';
        ctx.fill();
        ctx.lineWidth = 5;
        ctx.strokeStyle = '#EEF5FB';
        ctx.stroke();
        ctx.fillStyle = '#1E2A3A';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('$', 0, 2, 48);
        ctx.restore();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('FEDERAL VAULT', 152, h * 0.34, w - 172);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('ARMORED TRANSIT  •  UNIT 07', 152, h * 0.54, w - 172);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.12 });

    const matRoofId = makeCanvasDecal('mat_truck_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#232830';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BV-07', w * 0.5, h * 0.52, w - 44);
    }, { width: 256, height: 256, roughness: 0.45, metalness: 0.05 });

    const matRearWarn = makeCanvasDecal('mat_truck_rear_warn', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#D4A24C';
        for (let i = -2; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 44, 0);
            ctx.lineTo(i * 44 + 22, 0);
            ctx.lineTo(i * 44 - 12, 26);
            ctx.lineTo(i * 44 - 34, 26);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARMORED • KEEP BACK', w * 0.5, h * 0.66, w - 24);
    }, { width: 256, height: 96, transparent: false, roughness: 0.42, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.federal_navy;
        const bx = rHex(applied.accentColor, p.beacon);
        const sx = rHex(applied.accentColor, p.stripe);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_roof) matByName.mat_truck_roof.color.set(p.roof);
        if (matByName.mat_truck_trim) matByName.mat_truck_trim.color.set(p.trim);
        if (matByName.mat_truck_steel) matByName.mat_truck_steel.color.set(p.steel);
        if (matByName.mat_truck_stripe) matByName.mat_truck_stripe.color.set(sx);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_truck_beacon) {
            matByName.mat_truck_beacon.color.set(bx);
            setDayEmissive(matByName.mat_truck_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_truck_beacon, bx, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Lower Arch-Cutout Armored Chassis
    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.09 * S,
        trunkSlopeDrop: 0.0,
        hoodLength: L.length * 0.5 - L.doorFrontZ,
        trunkLength: 0.22 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    // Heavy Front Bumper, Recessed Armored Grille & Hood Louvers
    const frontBumper = markNamedPart(makeMesh('front_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.04, 0.22 * S, 0.24 * S, 0.022 * S, 2, 2.5)), matTrim));
    frontBumper.position.set(0, L.groundClearance + 0.11 * S, L.length * 0.5 + 0.04 * S);
    const frontSkid = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.66, 0.12 * S, 0.16 * S, 0.014 * S, 2, 2.4)), matSteel);
    frontSkid.position.set(0, L.groundClearance + 0.02 * S, L.length * 0.5 + 0.01 * S);
    frontSkid.rotation.x = 0.36;
    const frontGrille = markNamedPart(makeMesh('front_armored_grille', makeRecessedPanel(L.width * 0.54, 0.32 * S, 0.09 * S, 0.03 * S, 0.048 * S, 0.008 * S), matTrim));
    frontGrille.position.set(0, L.groundClearance + 0.42 * S, L.length * 0.5 - 0.01 * S);
    chassisPivot.add(frontBumper, frontSkid, frontGrille);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.width * 0.46, 0.026 * S, 0.03 * S, 0.006 * S, 1, 2.4), matSteel);
        slat.position.set(0, L.groundClearance + (0.32 + i * 0.068) * S, L.length * 0.5 + 0.012 * S);
        chassisPivot.add(slat);
    }

    const hoodBulge = makeMesh('hood_armor_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.58, 0.055 * S, (L.length * 0.5 - L.doorFrontZ) * 0.72, 0.014 * S, 2, 2.5)), matBody);
    hoodBulge.position.set(0, L.beltlineY - 0.02 * S, (L.length * 0.5 + L.doorFrontZ) * 0.5 - 0.04 * S);
    hoodBulge.rotation.x = 0.065;
    chassisPivot.add(hoodBulge);

    // Optional Heavy Bullbar + Tow Shackles + Roof Strobe Beacon Bar
    if (L.hasBullbarAndBeacon) {
        const bullbarGroup = markNamedPart(makeGroup('front_bullbar_assembly'));
        const bbZ = L.length * 0.5 + 0.19 * S;
        const barTop = makeMesh('bullbar_top_rail', makeRoundedBox(L.width * 0.78, 0.052 * S, 0.052 * S, 0.014 * S, 2, 2.4), matTrim);
        barTop.position.set(0, L.groundClearance + 0.56 * S, bbZ);
        const barMid = makeMesh('bullbar_mid_rail', makeRoundedBox(L.width * 0.74, 0.044 * S, 0.046 * S, 0.012 * S, 2, 2.4), matTrim);
        barMid.position.set(0, L.groundClearance + 0.36 * S, bbZ);
        bullbarGroup.add(barTop, barMid);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const upright = makeMesh(`bullbar_upright_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.48 * S, 0.11 * S, 0.012 * S, 2, 2.4)), matSteel);
            upright.position.set(sgn * 0.44 * S, L.groundClearance + 0.36 * S, bbZ - 0.02 * S);
            const wing = makeMesh(`bullbar_wing_${tag}`, makeRoundedBox(0.048 * S, 0.26 * S, 0.048 * S, 0.012 * S, 2, 2.4), matTrim);
            wing.position.set(sgn * (L.width * 0.38), L.groundClearance + 0.46 * S, bbZ);
            const shackle = makeMesh(`tow_shackle_${tag}`, new THREE.TorusGeometry(0.044 * S, 0.014 * S, 6, 12), matGold);
            shackle.position.set(sgn * 0.44 * S, L.groundClearance + 0.11 * S, L.length * 0.5 + 0.16 * S);
            shackle.rotation.y = Math.PI * 0.5;
            bullbarGroup.add(upright, wing, shackle);
        }
        chassisPivot.add(bullbarGroup);
    }

    // Headlights, Bumper Fog Lamps & Rear Armored Step Bumper
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.44 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.18 * S, 0.08 * S, 0.024 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, hlY, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.11 * S, 0.026 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.72 * S, hlY, L.length * 0.5 + 0.016 * S);
        const fogLens = makeMesh(`fog_light_${tag}`, makeRoundedBox(0.16 * S, 0.068 * S, 0.026 * S, 0.008 * S, 1, 2.6), matBeacon, false);
        fogLens.position.set(sgn * 0.74 * S, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.155 * S);
        chassisPivot.add(hlBezel, hlLens, fogLens);
    }

    // Side Armored Running Boards (Steps)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stepLen = (L.doorFrontZ - L.doorRearZ) + 0.24 * S;
        const step = makeMesh(`side_running_board_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.065 * S, stepLen, 0.012 * S, 2, 2.4)), matSteel);
        step.position.set(sgn * (L.width * 0.5 + 0.05 * S), L.groundClearance + 0.04 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(step);
    }

    // 2. Armored Cab Greenhouse, Openable Doors, Mirrors & Partitioned Interior
    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.cabRoofY,
        cabinHalfW: L.width * 0.46,
        roofHalfW: L.width * 0.42,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.22 * S,
        rearBotZ: L.doorRearZ - 0.05 * S,
        rearTopZ: L.doorRearZ - 0.05 * S,
        roofThick: 0.09 * S,
        pillarRadius: 0.048 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    // Armored Sun Visor over Windshield
    const browVisor = makeMesh('cab_windshield_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.055 * S, 0.22 * S, 0.012 * S, 2, 2.4)), matTrim);
    browVisor.position.set(0, L.cabRoofY - 0.02 * S, L.doorFrontZ - 0.14 * S);
    browVisor.rotation.x = 0.26;
    chassisPivot.add(browVisor);

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matVaultInt, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matTrim, trim: matSteel, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: beaconHex,
        partitionCage: true, roofY: L.cabRoofY, partitionZ: gh.bBotZ,
        cabinHalfW: gh.cabinHalfW, roofHalfW: gh.roofHalfW
    }, { trim: matTrim, hardware: matSteel });

    // 3. Stepped-Up Armored Rear Vault Enclosure (Hollow Bay + Bullion Cargo)
    const vaultH = L.vaultRoofY - L.vaultFloorY;
    const vaultMidY = (L.vaultRoofY + L.vaultFloorY) * 0.5;
    const vaultFrontSolidLen = L.vaultLen * 0.44;
    const vaultFrontSolid = markNamedPart(makeMesh('vault_front_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.vaultHalfW * 2, vaultH, vaultFrontSolidLen, 0.045 * S, 2, 2.4)), matBody));
    vaultFrontSolid.position.set(0, vaultMidY, L.vaultFrontZ - vaultFrontSolidLen * 0.5);
    chassisPivot.add(vaultFrontSolid);

    const bayLen = L.vaultLen - vaultFrontSolidLen;
    const bayCenterZ = L.vaultRearZ + bayLen * 0.5;
    const wallSideW = L.vaultWallT;

    const vaultWallL = markNamedPart(makeMesh('vault_side_wall_l', bakeConvexEdgeHighlight(makeRoundedBox(wallSideW, vaultH, bayLen + 0.06 * S, 0.024 * S, 2, 2.4)), matBody));
    vaultWallL.position.set(L.vaultHalfW - wallSideW * 0.5, vaultMidY, bayCenterZ + 0.02 * S);
    const vaultWallR = markNamedPart(makeMesh('vault_side_wall_r', bakeConvexEdgeHighlight(makeRoundedBox(wallSideW, vaultH, bayLen + 0.06 * S, 0.024 * S, 2, 2.4)), matBody));
    vaultWallR.position.set(-(L.vaultHalfW - wallSideW * 0.5), vaultMidY, bayCenterZ + 0.02 * S);

    const vaultRoofSlab = markNamedPart(makeMesh('vault_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.vaultHalfW * 2.01, 0.11 * S, L.vaultLen + 0.02 * S, 0.032 * S, 2, 2.4)), matRoof));
    vaultRoofSlab.position.set(0, L.vaultRoofY - 0.035 * S, L.vaultCenterZ);
    const vaultFloorSlab = makeMesh('vault_bay_floor', makeRoundedBox(L.vaultHalfW * 1.84, 0.09 * S, bayLen + 0.04 * S, 0.012 * S, 1, 2.4), matVaultInt);
    vaultFloorSlab.position.set(0, L.vaultFloorY + 0.045 * S, bayCenterZ + 0.02 * S);
    chassisPivot.add(vaultWallL, vaultWallR, vaultRoofSlab, vaultFloorSlab);

    // Side Armor Trim Belts, Recessed Louver Vents & Gunports + 512px Livery Decals
    const sideArmorLen = L.vaultLen - 0.16 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const belt = makeMesh(`vault_armor_belt_${tag}`, makeRoundedBox(0.035 * S, 0.085 * S, sideArmorLen, 0.01 * S, 1, 2.4), matTrim);
        belt.position.set(sgn * (L.vaultHalfW + 0.008 * S), L.beltlineY + 0.06 * S, L.vaultCenterZ);
        const sideLouver = makeMesh(`vault_side_louver_${tag}`, makeRecessedPanel(0.045 * S, 0.24 * S, 0.42 * S, 0.02 * S, 0.024 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideLouver.position.set(sgn * (L.vaultHalfW + 0.004 * S), L.vaultRoofY - 0.30 * S, L.vaultFrontZ - 0.34 * S);
        const sideMarker = makeMesh(`side_marker_${tag}`, makeRoundedBox(0.026 * S, 0.042 * S, 0.12 * S, 0.006 * S, 1, 2.4), matBeacon, false);
        sideMarker.position.set(sgn * (L.vaultHalfW + 0.01 * S), L.vaultRoofY - 0.12 * S, L.vaultRearZ + 0.22 * S);
        chassisPivot.add(belt, sideLouver, sideMarker);

        if (L.hasBullbarAndBeacon) {
            const gunport = makeMesh(`vault_gunport_${tag}`, makeRecessedPanel(0.045 * S, 0.16 * S, 0.28 * S, 0.022 * S, 0.022 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matSteel);
            gunport.position.set(sgn * (L.vaultHalfW + 0.005 * S), L.vaultRoofY - 0.30 * S, L.vaultRearZ + 0.46 * S);
            chassisPivot.add(gunport);
        }

        const decalHost = sgn > 0 ? vaultWallL : vaultWallR;
        mountSurfaceDecal(`vault_livery_${tag}`, decalHost, matSideLivery, [bayLen * 0.88, 0.56 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.006 * S, offsetUV: [0, -0.06 * S], parent: chassisPivot
        });
    }

    // Interior Bullion Stacks & Armored Cash Cases (Visible when Rear Doors Open)
    const bullionGroup = markNamedPart(makeGroup('vault_bullion_cargo'));
    const pallet = makeMesh('bullion_pallet_base', makeRoundedBox(0.86 * S, 0.07 * S, 0.64 * S, 0.01 * S, 1, 2.4), matSteel);
    pallet.position.set(0.32 * S, L.vaultFloorY + 0.125 * S, bayCenterZ + 0.08 * S);
    bullionGroup.add(pallet);
    for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3 - (row === 2 ? 1 : 0); col++) {
            const ingot = makeMesh(`gold_ingot_${row}_${col}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.085 * S, 0.46 * S, 0.014 * S, 1, 2.2, 0.82)), matGold);
            ingot.position.set((0.10 + col * 0.24 + (row === 2 ? 0.11 : 0)) * S, L.vaultFloorY + (0.20 + row * 0.088) * S, bayCenterZ + 0.08 * S);
            bullionGroup.add(ingot);
        }
    }
    for (let k = 0; k < 2; k++) {
        const cashCase = makeMesh(`armored_cash_case_${k}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.26 * S, 0.54 * S, 0.02 * S, 2, 2.4)), k === 0 ? matStripe : matSteel);
        cashCase.position.set(-0.46 * S, L.vaultFloorY + (0.22 + k * 0.27) * S, bayCenterZ + 0.06 * S);
        bullionGroup.add(cashCase);
    }
    chassisPivot.add(bullionGroup);

    // 4. Twin Articulated Rear Armored Vault Doors (Zeroed Pivots + Outward Preview Offset)
    const doorW = L.vaultOpeningW * 0.5;
    const doorH = L.vaultOpeningH;
    const doorThick = 0.085 * S;
    const doorY = L.vaultFloorY + 0.08 * S + doorH * 0.5;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * (L.vaultOpeningW * 0.5 + 0.02 * S);
        const vPivot = markNamedPart(mountPivotAtLocal(`vault_door_${side}_pivot`, chassisPivot, [hingeX, doorY, L.vaultRearZ - 0.02 * S], {
            role: 'vault_door', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: side === 'l' ? [-120, 0] : [0, 120] }, defaultOpenRatio: openAmount
        }));
        const vHost = makeOffsetGroup(vPivot, `vault_door_${side}_offset`, {
            rot: [0, (side === 'l' ? -1 : 1) * openAmount * 1.65, 0]
        });

        const panel = makeMesh(`vault_door_panel_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(doorW - 0.012 * S, doorH, doorThick, 0.018 * S, 2, 2.4)), matBody);
        panel.position.set(-sgn * (doorW * 0.5), 0, 0);
        const innerLin = makeMesh(`vault_door_liner_${side}`, makeRoundedBox(doorW - 0.12 * S, doorH - 0.12 * S, 0.025 * S, 0.008 * S, 1, 2.4), matVaultInt);
        innerLin.position.set(-sgn * (doorW * 0.5), 0, doorThick * 0.48);
        const portFrame = makeMesh(`vault_door_viewport_${side}`, makeRecessedPanel(0.32 * S, 0.18 * S, 0.05 * S, 0.026 * S, 0.024 * S, 0.006 * S), matTrim);
        portFrame.rotation.y = Math.PI;
        portFrame.position.set(-sgn * (doorW * 0.5), doorH * 0.22, -doorThick * 0.42);
        const portGlass = makeMesh(`vault_door_glass_${side}`, makeRoundedBox(0.24 * S, 0.10 * S, 0.02 * S, 0.004 * S, 1, 2.4), matGlass, false);
        portGlass.position.set(-sgn * (doorW * 0.5), doorH * 0.22, -doorThick * 0.50);
        const lockRod = makeMesh(`vault_lock_rod_${side}`, makeRoundedBox(0.032 * S, doorH * 0.84, 0.032 * S, 0.008 * S, 1, 2.4), matChrome);
        lockRod.position.set(-sgn * (doorW - 0.12 * S), 0, -doorThick * 0.62);
        vHost.add(panel, innerLin, portFrame, portGlass, lockRod);

        for (const hy of [-0.34 * S, 0.34 * S]) {
            const hinge = makeMesh(`vault_hinge_${side}_${hy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.075 * S, 0.11 * S, 0.075 * S, 0.014 * S, 1, 2.4), matSteel);
            hinge.position.set(-sgn * 0.02 * S, hy, -doorThick * 0.36);
            vHost.add(hinge);
        }

        if (side === 'r') {
            const handlePlate = makeMesh('vault_main_lock_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.24 * S, 0.045 * S, 0.01 * S, 1, 2.4)), matSteel);
            handlePlate.position.set(doorW - 0.14 * S, -0.06 * S, -doorThick * 0.62);
            const handleBar = makeMesh('vault_main_handle', makeRoundedBox(0.04 * S, 0.18 * S, 0.055 * S, 0.01 * S, 1, 2.4), matGold);
            handleBar.position.set(doorW - 0.14 * S, -0.06 * S, -doorThick * 0.88);
            vHost.add(handlePlate, handleBar);
        }
    }

    // Rear Step Bumper, Recessed Taillights & Warning Decal
    const rearBumper = markNamedPart(makeMesh('rear_step_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.20 * S, 0.24 * S, 0.02 * S, 2, 2.4)), matTrim));
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.length * 0.5 - 0.04 * S);
    const rearStepPlate = makeMesh('rear_diamond_step', makeRoundedBox(L.width * 0.72, 0.04 * S, 0.20 * S, 0.008 * S, 1, 2.4), matSteel);
    rearStepPlate.position.set(0, L.groundClearance + 0.22 * S, -L.length * 0.5 - 0.05 * S);
    chassisPivot.add(rearBumper, rearStepPlate);

    mountSurfaceDecal('rear_warning_decal', rearBumper, matRearWarn, [0.84 * S, 0.16 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: chassisPivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.26 * S, 0.07 * S, 0.02 * S, 0.03 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * (L.vaultHalfW - 0.15 * S), L.beltlineY - 0.18 * S, -L.length * 0.5 + 0.01 * S);
        const tlRed = makeMesh(`taillight_red_${tag}`, makeRoundedBox(0.17 * S, 0.10 * S, 0.024 * S, 0.006 * S, 1, 2.4), matTailLight, false);
        tlRed.position.set(sgn * (L.vaultHalfW - 0.15 * S), L.beltlineY - 0.13 * S, -L.length * 0.5 - 0.016 * S);
        const tlAmber = makeMesh(`taillight_amber_${tag}`, makeRoundedBox(0.17 * S, 0.07 * S, 0.024 * S, 0.006 * S, 1, 2.4), matBeacon, false);
        tlAmber.position.set(sgn * (L.vaultHalfW - 0.15 * S), L.beltlineY - 0.23 * S, -L.length * 0.5 - 0.016 * S);
        chassisPivot.add(tlBezel, tlRed, tlAmber);
    }

    // 5. Top-Down Roof Details & Macro Hero Asymmetry (Left Exhaust Stack + Right Whip Antenna & Comms Dome)
    const hvacUnit = markNamedPart(makeMesh('roof_hvac_unit', makeRecessedPanel(0.92 * S, 0.16 * S, 0.74 * S, 0.08 * S, 0.05 * S, 0.014 * S, { upAxis: '+y' }), matSteel));
    hvacUnit.position.set(0, L.vaultRoofY + 0.08 * S, L.vaultFrontZ - 0.56 * S);
    const roofHatch = makeMesh('roof_escape_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.075 * S, 0.56 * S, 0.016 * S, 2, 2.4)), matTrim);
    roofHatch.position.set(0, L.vaultRoofY + 0.04 * S, L.vaultRearZ + 0.62 * S);
    chassisPivot.add(hvacUnit, roofHatch);

    mountSurfaceDecal('roof_unit_id', vaultRoofSlab, matRoofId, [0.72 * S, 0.72 * S], {
        face: '+y', surfaceOffset: 0.006 * S, offsetUV: [0, 0.06 * S], parent: chassisPivot
    });

    if (L.hasBullbarAndBeacon) {
        const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(1.16 * S, 0.055 * S, 0.24 * S, 0.014 * S, 2, 2.4), matTrim);
        beaconBase.position.set(0, L.cabRoofY + 0.035 * S, L.doorFrontZ - 0.42 * S);
        const beaconBar = markNamedPart(makeMesh('roof_amber_lightbar', makeRoundedBox(1.06 * S, 0.088 * S, 0.19 * S, 0.02 * S, 2, 2.4), matBeacon, false));
        beaconBar.position.set(0, L.cabRoofY + 0.092 * S, L.doorFrontZ - 0.42 * S);
        chassisPivot.add(beaconBase, beaconBar);
    }

    // Asymmetric Left Vertical Exhaust Stack (+X)
    const rPipe = 0.048 * S;
    const stackGeo = makeLatheProfile([[0, 0], [rPipe, 0], [rPipe, 1.05 * S], [rPipe * 1.18, 1.18 * S], [rPipe * 0.85, 1.20 * S], [0, 1.18 * S]], 10);
    const exhaustStack = markNamedPart(makeMesh('exhaust_stack_l', stackGeo, matChrome));
    exhaustStack.position.set(L.vaultHalfW + 0.055 * S, L.beltlineY - 0.10 * S, L.vaultFrontZ - 0.06 * S);
    stackGeo.dispose();
    const stackGuard = makeMesh('exhaust_heat_shield_l', makeRoundedBox(0.13 * S, 0.66 * S, 0.13 * S, 0.02 * S, 1, 2.4), matTrim);
    stackGuard.position.set(L.vaultHalfW + 0.055 * S, L.beltlineY + 0.34 * S, L.vaultFrontZ - 0.06 * S);
    chassisPivot.add(exhaustStack, stackGuard);

    // Asymmetric Right Roof Comms Dome & Whip Antenna (-X)
    const domeGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.15 * S, 0.07 * S], [0.09 * S, 0.13 * S], [0, 0.15 * S]], 12);
    const commsDome = markNamedPart(makeMesh('roof_comms_dome_r', domeGeo, matTrim));
    commsDome.position.set(-0.62 * S, L.vaultRoofY + 0.01 * S, L.vaultRearZ + 0.36 * S);
    domeGeo.dispose();
    const whipBase = makeMesh('whip_antenna_base_r', makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.014 * S, 1, 2.4), matSteel);
    whipBase.position.set(-0.78 * S, L.vaultRoofY + 0.04 * S, L.vaultFrontZ - 0.24 * S);
    const whipMast = makeStrutBetween('whip_antenna_mast_r', [-0.78 * S, L.vaultRoofY + 0.06 * S, L.vaultFrontZ - 0.24 * S], [-0.82 * S, L.vaultRoofY + 0.72 * S, L.vaultFrontZ - 0.36 * S], [0.014 * S, 0.005 * S], matTrim, { parent: chassisPivot });
    chassisPivot.add(commsDome, whipBase, whipMast);

    // 6. Heavy-Duty Wheels, Axles, Suspension Bridges & Bolted Fender Flares
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.046 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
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

    // 7. Strongly-Bound Sockets & Analytical Collider
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.groundClearance + 0.44 * S, L.doorRearZ + 0.34 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0.32 * S, L.vaultFloorY + 0.09 * S, bayCenterZ + 0.08 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cargo_slot_2', chassisPivot, [-0.46 * S, L.vaultFloorY + 0.09 * S, bayCenterZ + 0.06 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(chassisPivot, { name: 'col_armored_truck_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}