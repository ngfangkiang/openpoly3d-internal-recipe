// Asset: urban_ambulance | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Modular Type-III urban EMS ambulance with openable cab & rear bay doors, 512px livery, and multi-zone emergency lighting.

export const meta = {
    id: 'urban_ambulance',
    name: 'Urban Ambulance',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'emergency_siren'],
    sceneTags: ['vehicle', 'ambulance', 'emergency', 'rescue', 'urban', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_ems', options: ['metro_ems', 'euro_hi_vis', 'tactical_medic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.92, min: 4.48, max: 5.36, step: 0.22 },
        hasRoofEquipment: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Metro EMS', values: { colorway: 'metro_ems', accentColor: '', chassisLength: 4.92, hasRoofEquipment: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Euro EMS', values: { colorway: 'euro_hi_vis', accentColor: '', chassisLength: 4.48, hasRoofEquipment: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Rescue Open', values: { colorway: 'metro_ems', accentColor: '', chassisLength: 5.36, hasRoofEquipment: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Code-3', values: { colorway: 'tactical_medic', accentColor: '#FF2A3C', chassisLength: 4.70, hasRoofEquipment: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hi-Vis Open Bay', values: { colorway: 'euro_hi_vis', accentColor: '#00E5FF', chassisLength: 5.14, hasRoofEquipment: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['fire_rescue_truck', 'paramedic_stretcher_cart', 'urban_rescue_helicopter', 'emergency_response_drone'],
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
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_ems', 'euro_hi_vis', 'tactical_medic'], 'metro_ems');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.48, 5.36, 4.92);
    const hasRoofEquipment = options.hasRoofEquipment !== undefined ? Boolean(options.hasRoofEquipment) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofEquipment, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_ems: { body: '#F1F5F9', stripe: '#D92B3A', trim: '#252A34', rim: '#C2CDD8', caliper: '#D92B3A', beaconA: '#FF2A3C', beaconB: '#00B8FF', unitText: 'EMS-04' },
        euro_hi_vis: { body: '#EAB308', stripe: '#15803D', trim: '#1E242E', rim: '#BCC7D4', caliper: '#16A34A', beaconA: '#00A8FF', beaconB: '#00E5FF', unitText: 'MED-12' },
        tactical_medic: { body: '#3B4452', stripe: '#EA580C', trim: '#1A1F28', rim: '#8C96A4', caliper: '#EA580C', beaconA: '#FF3B30', beaconB: '#FF9E2C', unitText: 'TAC-09' }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_ems;
    const beaconAHex = resolveHex(accentColor, pal.beaconA);
    const beaconBHex = pal.beaconB;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL: chassisLength * 0.5 * S,
        cabWidth: 1.98 * S,
        boxWidth: 2.14 * S,
        groundClearance: 0.26 * S,
        beltlineY: 1.06 * S,
        cabRoofY: 1.84 * S,
        boxRoofY: 2.34 * S,
        rWheel: 0.41 * S,
        tireW: 0.30 * S,
        frontAxleZ: (chassisLength * 0.5 - 0.86) * S,
        rearAxleZ: -(chassisLength * 0.5 - 1.18) * S,
        trackHalfW: 0.90 * S,
        doorFrontZ: (chassisLength * 0.5 - 1.40) * S,
        doorRearZ: (chassisLength * 0.5 - 2.30) * S,
        boxFrontZ: (chassisLength * 0.5 - 2.36) * S,
        boxRearZ: -(chassisLength * 0.5 - 0.06) * S,
        boxLen: (chassisLength - 2.42) * S,
        boxCenterZ: (0.06 - 2.36) * 0.5 * S,
        boxBotY: 0.98 * S,
        boxH: 1.36 * S,
        doorBotY: 0.44 * S
    });

    const matBody = makeMat('mat_amb_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint, metalness: 0.12, hdrClearcoat: 0.82
    });
    const matStripe = makeMat('mat_amb_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.28, metalness: 0.10, hdrClearcoat: 0.68
    });
    const matTrim = makeMat('mat_amb_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.05, microKind: 'panel_lines'
    });
    const matInterior = makeMat('mat_amb_interior', 'secondary_trim', {
        color: '#2B313C', roughness: 0.84, metalness: 0.04, microKind: 'leather'
    });
    const matTire = makeMat('mat_amb_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_amb_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_amb_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_amb_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_amb_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matDiamondPlate = makeMat('mat_amb_plate', 'metal_hardware', {
        color: '#9BA6B4', roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88, microKind: 'knurled_grip'
    });
    const matOxyTank = makeMat('mat_amb_oxygen', 'primary_surface', {
        color: '#228B4E', roughness: 0.36, metalness: 0.24
    });
    const matGlass = makeMat('mat_amb_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadLight = makeMat('mat_amb_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.06,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeaconA = makeMat('mat_amb_beacon_a', 'emissive_core', {
        color: beaconAHex, roughness: 0.12, metalness: 0.05,
        emissive: beaconAHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconAHex, dayEmissiveIntensity: 0.35, nightEmissive: beaconAHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBeaconB = makeMat('mat_amb_beacon_b', 'emissive_core', {
        color: beaconBHex, roughness: 0.12, metalness: 0.05,
        emissive: beaconBHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconBHex, dayEmissiveIntensity: 0.35, nightEmissive: beaconBHex, nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_amb_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAmber = makeMat('mat_amb_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });

    const sideDecalMat = makeCanvasDecal('decal_amb_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.56, w, h * 0.22);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, h * 0.65, w, h * 0.04);
        ctx.fillStyle = pal.stripe;
        const cx = w * 0.18;
        const cy = h * 0.32;
        const r = h * 0.22;
        ctx.fillRect(cx - r * 0.32, cy - r, r * 0.64, r * 2);
        ctx.fillRect(cx - r, cy - r * 0.32, r * 2, r * 0.64);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('AMBULANCE', w * 0.32, h * 0.30, w * 0.62);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText(`${pal.unitText}  •  EMERGENCY 911`, w * 0.32, h * 0.67, w * 0.62);
    }, { width: 512, height: 256, roughness: 0.35, metalness: 0.06, transparent: true });

    const roofDecalMat = makeCanvasDecal('decal_amb_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        const cx = w * 0.5;
        const cy = h * 0.36;
        const r = h * 0.24;
        ctx.fillRect(cx - r * 0.32, cy - r, r * 0.64, r * 2);
        ctx.fillRect(cx - r, cy - r * 0.32, r * 2, r * 0.64);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.unitText, w * 0.5, h * 0.78, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.04, transparent: true });

    const hoodDecalMat = makeCanvasDecal('decal_amb_hood', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.06, h * 0.16, w * 0.88, h * 0.68);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 56px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AMBULANCE', w * 0.5, h * 0.50, w * 0.80);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_ems;
        const bA = rHex(applied.accentColor, p.beaconA);
        if (matByName.mat_amb_body) matByName.mat_amb_body.color.set(p.body);
        if (matByName.mat_amb_stripe) matByName.mat_amb_stripe.color.set(p.stripe);
        if (matByName.mat_amb_trim) matByName.mat_amb_trim.color.set(p.trim);
        if (matByName.mat_amb_rim) matByName.mat_amb_rim.color.set(p.rim);
        if (matByName.mat_amb_caliper) matByName.mat_amb_caliper.color.set(p.caliper);
        if (matByName.mat_amb_beacon_a) {
            matByName.mat_amb_beacon_a.color.set(bA);
            setDayEmissive(matByName.mat_amb_beacon_a, bA, 0.35);
            setNightEmissive(matByName.mat_amb_beacon_a, bA, 1.65);
        }
        if (matByName.mat_amb_beacon_b) {
            matByName.mat_amb_beacon_b.color.set(p.beaconB);
            setDayEmissive(matByName.mat_amb_beacon_b, p.beaconB, 0.35);
            setNightEmissive(matByName.mat_amb_beacon_b, p.beaconB, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.cabWidth,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodLength: L.halfL - L.doorFrontZ,
        hoodSlopeDrop: 0.14 * S,
        trunkLength: 0.06 * S,
        trunkSlopeDrop: 0.0,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('ambulance_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.cabWidth * 1.03, 0.24 * S, 0.24 * S, 0.026 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, L.halfL + 0.02 * S);
    const frontChromeTrim = makeMesh('front_bumper_trim', makeRoundedBox(L.cabWidth * 0.92, 0.05 * S, 0.04 * S, 0.010 * S, 1, 2.6), matChrome);
    frontChromeTrim.position.set(0, L.groundClearance + 0.14 * S, L.halfL + 0.13 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.cabWidth * 0.54, 0.34 * S, 0.09 * S, 0.028 * S, 0.048 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.44 * S, L.halfL - 0.01 * S);
    const grilleBarA = makeMesh('grille_slat_top', makeRoundedBox(L.cabWidth * 0.46, 0.028 * S, 0.026 * S, 0.006 * S, 1, 2.6), matChrome);
    grilleBarA.position.set(0, L.groundClearance + 0.50 * S, L.halfL + 0.025 * S);
    const grilleBarB = makeMesh('grille_slat_bot', makeRoundedBox(L.cabWidth * 0.46, 0.028 * S, 0.026 * S, 0.006 * S, 1, 2.6), matChrome);
    grilleBarB.position.set(0, L.groundClearance + 0.38 * S, L.halfL + 0.025 * S);
    const hoodPlaque = makeMesh('hood_badge_plate', makeRoundedBox(L.cabWidth * 0.62, 0.022 * S, 0.36 * S, 0.008 * S, 1, 2.6), matBody);
    hoodPlaque.position.set(0, L.beltlineY - 0.06 * S, L.frontAxleZ + 0.12 * S);
    hoodPlaque.rotation.x = 0.095;
    chassisPivot.add(frontBumper, frontChromeTrim, frontGrille, grilleBarA, grilleBarB, hoodPlaque);
    mountSurfaceDecal('decal_hood_ems', hoodPlaque, hoodDecalMat, [L.cabWidth * 0.56, 0.26 * S], { face: '+y', surfaceOffset: 0.0045 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.45 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.22 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, hlY, L.halfL - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.25 * S, 0.11 * S, 0.028 * S, 0.008 * S, 1, 2.8), matHeadLight, false);
        hlLens.position.set(sgn * 0.72 * S, hlY + 0.03 * S, L.halfL + 0.018 * S);
        const turnLens = makeMesh(`front_indicator_${tag}`, makeRoundedBox(0.25 * S, 0.048 * S, 0.026 * S, 0.006 * S, 1, 2.8), matAmber, false);
        turnLens.position.set(sgn * 0.72 * S, hlY - 0.055 * S, L.halfL + 0.018 * S);
        const grilleFlasher = makeMesh(`grille_strobe_${tag}`, makeRoundedBox(0.14 * S, 0.055 * S, 0.028 * S, 0.008 * S, 1, 2.8), sgn > 0 ? matBeaconA : matBeaconB, false);
        grilleFlasher.position.set(sgn * 0.26 * S, L.groundClearance + 0.44 * S, L.halfL + 0.03 * S);
        chassisPivot.add(hlBezel, hlLens, turnLens, grilleFlasher);
    }

    if (hasRoofEquipment) {
        const bullbarGroup = makeGroup('front_bullbar_assembly');
        const barZ = L.halfL + 0.18 * S;
        const barYBot = L.groundClearance + 0.10 * S;
        const barYTop = L.groundClearance + 0.56 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const upright = makeMesh(`bullbar_upright_${tag}`, makeRoundedBox(0.055 * S, barYTop - barYBot, 0.07 * S, 0.012 * S, 1, 2.5), matTrim);
            upright.position.set(sgn * 0.42 * S, (barYTop + barYBot) * 0.5, barZ);
            bullbarGroup.add(upright);
            makeStrutBetween(`bullbar_mount_${tag}`, [sgn * 0.42 * S, barYBot + 0.08 * S, barZ - 0.02 * S], [sgn * 0.42 * S, barYBot + 0.08 * S, L.halfL - 0.04 * S], 0.026 * S, matTrim, { parent: bullbarGroup });
        }
        makeStrutBetween('bullbar_cross_top', [-0.46 * S, barYTop - 0.03 * S, barZ], [0.46 * S, barYTop - 0.03 * S, barZ], 0.028 * S, matChrome, { parent: bullbarGroup });
        makeStrutBetween('bullbar_cross_mid', [-0.46 * S, barYBot + 0.24 * S, barZ], [0.46 * S, barYBot + 0.24 * S, barZ], 0.024 * S, matTrim, { parent: bullbarGroup });
        const sirenGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.054 * S, 0.04 * S], [0.036 * S, 0.09 * S], [0, 0.09 * S]], 10);
        sirenGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const speaker = makeMesh(`siren_horn_${sgn > 0 ? 'l' : 'r'}`, sirenGeo, matTrim);
            speaker.position.set(sgn * 0.18 * S, barYBot + 0.24 * S, barZ + 0.02 * S);
            bullbarGroup.add(speaker);
        }
        sirenGeo.dispose();
        chassisPivot.add(bullbarGroup);
    }

    const gh = buildVehicleGreenhouse('ambulance_cab_gh', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.cabRoofY,
        cabinHalfW: L.cabWidth * 0.46,
        roofHalfW: L.cabWidth * 0.40,
        frontBotZ: L.doorFrontZ + 0.04 * S,
        frontTopZ: L.doorFrontZ - 0.34 * S,
        rearBotZ: L.doorRearZ - 0.06 * S,
        rearTopZ: L.doorRearZ - 0.06 * S,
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
            bodyHalfW: L.cabWidth * 0.5,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matInterior, glass: matGlass, accent: matStripe });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });

        const sgn = side === 'l' ? 1 : -1;
        const stepBoard = makeMesh(`cab_running_board_${side}`, makeRoundedBox(0.14 * S, 0.048 * S, L.doorFrontZ - L.doorRearZ + 0.06 * S, 0.010 * S, 1, 2.6), matDiamondPlate);
        stepBoard.position.set(sgn * (L.cabWidth * 0.5 + 0.03 * S), L.groundClearance + 0.06 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(stepBoard);
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.cabWidth,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S,
        hudColor: beaconBHex
    }, { trim: matInterior, interior: matInterior, hardware: matChrome });

    const patientBox = markNamedPart(makeMesh(
        'patient_module_box',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boxWidth, L.boxH, L.boxLen, 0.055 * S, 2, 2.4)),
        matBody
    ));
    patientBox.position.set(0, L.boxBotY + L.boxH * 0.5, L.boxCenterZ);
    chassisPivot.add(patientBox);

    const browH = L.boxRoofY - L.cabRoofY + 0.04 * S;
    const cabOverBrow = makeMesh('cab_over_light_brow', bakeConvexEdgeHighlight(makeRoundedBox(L.boxWidth * 0.96, browH, 0.34 * S, 0.042 * S, 2, 2.5)), matBody);
    cabOverBrow.position.set(0, L.cabRoofY + browH * 0.46, L.boxFrontZ + 0.14 * S);
    const browStripe = makeMesh('brow_accent_stripe', makeRoundedBox(L.boxWidth * 0.97, 0.065 * S, 0.04 * S, 0.010 * S, 1, 2.6), matStripe);
    browStripe.position.set(0, L.cabRoofY + 0.06 * S, L.boxFrontZ + 0.30 * S);
    chassisPivot.add(cabOverBrow, browStripe);

    const mainBarZ = L.boxFrontZ + 0.31 * S;
    const mainBarY = L.boxRoofY - 0.16 * S;
    const mainBarFrame = makeMesh('front_lightbar_housing', makeRoundedBox(L.boxWidth * 0.86, 0.16 * S, 0.08 * S, 0.018 * S, 2, 2.5), matTrim);
    mainBarFrame.position.set(0, mainBarY, mainBarZ - 0.01 * S);
    const mainBarCenter = makeMesh('front_lightbar_center', makeRoundedBox(0.32 * S, 0.105 * S, 0.036 * S, 0.010 * S, 1, 2.6), matHeadLight, false);
    mainBarCenter.position.set(0, mainBarY, mainBarZ + 0.025 * S);
    const mainBarL = makeMesh('front_lightbar_l', makeRoundedBox(0.66 * S, 0.105 * S, 0.036 * S, 0.010 * S, 1, 2.6), matBeaconA, false);
    mainBarL.position.set(0.54 * S, mainBarY, mainBarZ + 0.025 * S);
    const mainBarR = makeMesh('front_lightbar_r', makeRoundedBox(0.66 * S, 0.105 * S, 0.036 * S, 0.010 * S, 1, 2.6), matBeaconB, false);
    mainBarR.position.set(-0.54 * S, mainBarY, mainBarZ + 0.025 * S);
    chassisPivot.add(mainBarFrame, mainBarCenter, mainBarL, mainBarR);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideX = sgn * (L.boxWidth * 0.5);
        const rubRail = makeMesh(`box_rub_rail_${tag}`, makeRoundedBox(0.048 * S, 0.08 * S, L.boxLen * 0.96, 0.012 * S, 1, 2.6), matDiamondPlate);
        rubRail.position.set(sideX + sgn * 0.012 * S, L.boxBotY + 0.08 * S, L.boxCenterZ);
        const gearLocker = makeMesh(`side_locker_${tag}`, makeRecessedPanel(0.06 * S, 0.62 * S, 0.72 * S, 0.028 * S, 0.03 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        gearLocker.position.set(sideX - sgn * 0.01 * S, L.boxBotY + 0.44 * S, L.boxFrontZ - 0.56 * S);
        const sideWinFrame = makeMesh(`side_window_frame_${tag}`, makeRecessedPanel(0.055 * S, 0.38 * S, 0.62 * S, 0.028 * S, 0.026 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideWinFrame.position.set(sideX - sgn * 0.008 * S, L.boxRoofY - 0.34 * S, L.boxRearZ + 0.74 * S);
        const sideWinGlass = makeMesh(`side_window_glass_${tag}`, makeRoundedBox(0.022 * S, 0.30 * S, 0.54 * S, 0.006 * S, 1, 2.6), matGlass, false);
        sideWinGlass.position.set(sideX + sgn * 0.006 * S, L.boxRoofY - 0.34 * S, L.boxRearZ + 0.74 * S);
        const sideMarkerF = makeMesh(`side_flasher_f_${tag}`, makeRoundedBox(0.032 * S, 0.075 * S, 0.16 * S, 0.008 * S, 1, 2.6), matBeaconA, false);
        sideMarkerF.position.set(sideX + sgn * 0.012 * S, L.boxRoofY - 0.12 * S, L.boxFrontZ - 0.24 * S);
        const sideMarkerR = makeMesh(`side_flasher_r_${tag}`, makeRoundedBox(0.032 * S, 0.075 * S, 0.16 * S, 0.008 * S, 1, 2.6), matAmber, false);
        sideMarkerR.position.set(sideX + sgn * 0.012 * S, L.boxRoofY - 0.12 * S, L.boxRearZ + 0.24 * S);
        chassisPivot.add(rubRail, gearLocker, sideWinFrame, sideWinGlass, sideMarkerF, sideMarkerR);
    }

    mountSurfaceDecal('decal_side_livery_l', patientBox, sideDecalMat, [L.boxLen * 0.62, L.boxH * 0.44], { face: '+x', offsetUV: [0.18 * S, -0.06 * S], surfaceOffset: 0.0045 });
    mountSurfaceDecal('decal_side_livery_r', patientBox, sideDecalMat, [L.boxLen * 0.62, L.boxH * 0.44], { face: '-x', offsetUV: [-0.18 * S, -0.06 * S], surfaceOffset: 0.0045 });
    mountSurfaceDecal('decal_roof_unit_id', patientBox, roofDecalMat, [L.boxWidth * 0.62, L.boxLen * 0.36], { face: '+y', offsetUV: [0, 0.48 * S], surfaceOffset: 0.0045 });

    const shorePowerBox = makeMesh('shore_power_inlet_r', makeRecessedPanel(0.055 * S, 0.18 * S, 0.20 * S, 0.018 * S, 0.024 * S, 0.006 * S, { upAxis: '-x' }), matChrome);
    shorePowerBox.position.set(-L.boxWidth * 0.5 - 0.006 * S, L.boxBotY + 0.88 * S, L.boxFrontZ - 0.28 * S);
    const antennaBase = makeMesh('comms_antenna_base_l', makeRoundedBox(0.075 * S, 0.05 * S, 0.075 * S, 0.012 * S, 1, 2.6), matTrim);
    antennaBase.position.set(L.boxWidth * 0.38, L.boxRoofY + 0.02 * S, L.boxFrontZ - 0.24 * S);
    makeStrutBetween('comms_whip_antenna_l', [L.boxWidth * 0.38, L.boxRoofY + 0.03 * S, L.boxFrontZ - 0.24 * S], [L.boxWidth * 0.41, L.boxRoofY + 0.54 * S, L.boxFrontZ - 0.38 * S], [0.010 * S, 0.004 * S], matChrome, { parent: chassisPivot });
    chassisPivot.add(shorePowerBox, antennaBase);

    if (hasRoofEquipment) {
        const hvacPod = markNamedPart(makeMesh('roof_hvac_unit', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.24 * S, 0.88 * S, 0.045 * S, 2, 2.4)), matBody));
        hvacPod.position.set(0, L.boxRoofY + 0.11 * S, L.boxFrontZ - 0.62 * S);
        const hvacVent = makeMesh('roof_hvac_grille', makeRecessedPanel(0.76 * S, 0.05 * S, 0.44 * S, 0.032 * S, 0.025 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
        hvacVent.position.set(0, L.boxRoofY + 0.22 * S, L.boxFrontZ - 0.62 * S);
        chassisPivot.add(hvacPod, hvacVent);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const floodPod = makeMesh(`scene_floodlight_pod_${tag}`, makeRoundedBox(0.07 * S, 0.11 * S, 0.36 * S, 0.014 * S, 1, 2.5), matTrim);
            floodPod.position.set(sgn * (L.boxWidth * 0.5 + 0.022 * S), L.boxRoofY - 0.10 * S, L.boxCenterZ);
            const floodLens = makeMesh(`scene_floodlight_lens_${tag}`, makeRoundedBox(0.022 * S, 0.065 * S, 0.28 * S, 0.006 * S, 1, 2.6), matHeadLight, false);
            floodLens.position.set(sgn * (L.boxWidth * 0.5 + 0.055 * S), L.boxRoofY - 0.10 * S, L.boxCenterZ);
            chassisPivot.add(floodPod, floodLens);
        }
    }

    const rearBayW = L.boxWidth * 0.72;
    const rearBayH = L.boxH * 0.78;
    const rearBayY = L.boxBotY + 0.10 * S + rearBayH * 0.5;
    const rearAlcove = makeMesh('rear_bay_alcove', makeRecessedPanel(rearBayW, rearBayH, 0.26 * S, 0.045 * S, 0.22 * S, 0.010 * S, { face: '-z' }), matInterior);
    rearAlcove.position.set(0, rearBayY, L.boxRearZ + 0.11 * S);
    const stretcherRail = makeMesh('interior_stretcher_rail', makeRoundedBox(0.56 * S, 0.05 * S, 0.20 * S, 0.008 * S, 1, 2.6), matChrome);
    stretcherRail.position.set(-0.14 * S, L.boxBotY + 0.16 * S, L.boxRearZ + 0.12 * S);
    const oxyGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.48 * S], [0.048 * S, 0.56 * S], [0.020 * S, 0.62 * S], [0, 0.62 * S]], 10);
    const oxyCylinder = makeMesh('interior_oxygen_tank', oxyGeo, matOxyTank);
    oxyCylinder.position.set(0.46 * S, L.boxBotY + 0.15 * S, L.boxRearZ + 0.14 * S);
    oxyGeo.dispose();
    chassisPivot.add(rearAlcove, stretcherRail, oxyCylinder);

    const rearDoorW = (rearBayW - 0.08 * S) * 0.5;
    const rearDoorH = rearBayH - 0.06 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * (rearBayW * 0.5 - 0.02 * S);
        const rDoorPivot = markNamedPart(mountPivotAtLocal(`door_rear_${side}_pivot`, chassisPivot, [hingeX, rearBayY, L.boxRearZ - 0.01 * S], {
            role: 'rear_bay_door', order: 'XYZ', axes: ['y'],
            limitsDeg: side === 'l' ? { y: [-110, 0] } : { y: [0, 110] }
        }));
        const rDoorOffset = makeOffsetGroup(rDoorPivot, `door_rear_${side}_offset`, {
            rot: [0, side === 'l' ? -openAmount * 1.45 : openAmount * 1.45, 0]
        });
        const localCenterX = -sgn * (rearDoorW * 0.5);
        const panel = makeMesh(`rear_door_panel_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(rearDoorW, rearDoorH, 0.065 * S, 0.014 * S, 2, 2.5)), matBody);
        panel.position.set(localCenterX, 0, -0.022 * S);
        const stripe = makeMesh(`rear_door_stripe_${side}`, makeRoundedBox(rearDoorW * 0.94, 0.18 * S, 0.018 * S, 0.005 * S, 1, 2.6), matStripe);
        stripe.position.set(localCenterX, -rearDoorH * 0.24, -0.052 * S);
        const winFrame = makeMesh(`rear_door_win_frame_${side}`, makeRecessedPanel(rearDoorW * 0.68, rearDoorH * 0.34, 0.04 * S, 0.022 * S, 0.018 * S, 0.006 * S, { face: '-z' }), matTrim);
        winFrame.position.set(localCenterX, rearDoorH * 0.22, -0.042 * S);
        const winGlass = makeMesh(`rear_door_glass_${side}`, makeRoundedBox(rearDoorW * 0.56, rearDoorH * 0.25, 0.018 * S, 0.004 * S, 1, 2.6), matGlass, false);
        winGlass.position.set(localCenterX, rearDoorH * 0.22, -0.056 * S);
        const latch = makeMesh(`rear_door_handle_${side}`, makeRoundedBox(0.032 * S, 0.14 * S, 0.036 * S, 0.008 * S, 1, 2.6), matChrome);
        latch.position.set(localCenterX - sgn * (rearDoorW * 0.34), -0.06 * S, -0.062 * S);
        rDoorOffset.add(panel, stripe, winFrame, winGlass, latch);
    }

    const rearStepBumper = makeMesh('rear_step_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.boxWidth * 0.98, 0.14 * S, 0.24 * S, 0.018 * S, 2, 2.5)), matDiamondPlate);
    rearStepBumper.position.set(0, L.groundClearance + 0.10 * S, -L.halfL - 0.05 * S);
    const rearUpperBar = makeMesh('rear_upper_light_bar', makeRoundedBox(L.boxWidth * 0.88, 0.12 * S, 0.07 * S, 0.016 * S, 2, 2.5), matTrim);
    rearUpperBar.position.set(0, L.boxRoofY - 0.08 * S, L.boxRearZ - 0.02 * S);
    const rearCenterScene = makeMesh('rear_load_floodlight', makeRoundedBox(0.34 * S, 0.068 * S, 0.028 * S, 0.008 * S, 1, 2.6), matHeadLight, false);
    rearCenterScene.position.set(0, L.boxRoofY - 0.08 * S, L.boxRearZ - 0.052 * S);
    chassisPivot.add(rearStepBumper, rearUpperBar, rearCenterScene);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cornerX = sgn * (L.boxWidth * 0.43);
        const rearBeacon = makeMesh(`rear_corner_beacon_${tag}`, makeRoundedBox(0.24 * S, 0.072 * S, 0.032 * S, 0.008 * S, 1, 2.6), sgn > 0 ? matBeaconA : matAmber, false);
        rearBeacon.position.set(sgn * (L.boxWidth * 0.32), L.boxRoofY - 0.08 * S, L.boxRearZ - 0.052 * S);
        const tlBezel = makeMesh(`taillight_cluster_${tag}`, makeRecessedPanel(0.16 * S, 0.34 * S, 0.06 * S, 0.018 * S, 0.024 * S, 0.006 * S, { face: '-z' }), matTrim);
        tlBezel.position.set(cornerX, L.boxBotY + 0.32 * S, L.boxRearZ - 0.01 * S);
        const tlRed = makeMesh(`taillight_brake_${tag}`, makeRoundedBox(0.10 * S, 0.14 * S, 0.024 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        tlRed.position.set(cornerX, L.boxBotY + 0.38 * S, L.boxRearZ - 0.036 * S);
        const tlAmb = makeMesh(`taillight_turn_${tag}`, makeRoundedBox(0.10 * S, 0.09 * S, 0.024 * S, 0.006 * S, 1, 2.6), matAmber, false);
        tlAmb.position.set(cornerX, L.boxBotY + 0.23 * S, L.boxRearZ - 0.036 * S);
        chassisPivot.add(rearBeacon, tlBezel, tlRed, tlAmb);
    }

    const exhaustGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.044 * S, 0.03 * S], [0.044 * S, 0.18 * S], [0, 0.18 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaustPipe = makeMesh('exhaust_tip_l', exhaustGeo, matChrome);
    exhaustPipe.position.set(0.62 * S, L.groundClearance + 0.08 * S, -L.halfL - 0.06 * S);
    chassisPivot.add(exhaustPipe);
    exhaustGeo.dispose();

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.050 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.cabWidth * 0.5 + 0.015 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.40 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [-0.38 * S, L.groundClearance + 0.40 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [-0.14 * S, L.boxBotY + 0.22 * S, L.boxRearZ + 0.55 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(lowerChassisMesh, { name: 'col_ambulance_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_patient_module',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, L.boxBotY + L.boxH * 0.5, L.boxCenterZ],
        halfExtents: [L.boxWidth * 0.5, L.boxH * 0.5, L.boxLen * 0.5],
        layer: 'vehicle'
    });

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