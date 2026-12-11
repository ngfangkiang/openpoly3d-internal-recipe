// Asset: ambulance | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Type-I Modular EMS Ambulance

export const meta = {
    id: 'ambulance',
    name: 'Emergency Rescue Ambulance',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'emergency_siren'],
    sceneTags: ['vehicle', 'ambulance', 'emergency', 'rescue', 'medical', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_ems', options: ['civic_ems', 'euro_highvis', 'tactical_medic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.6, min: 4.2, max: 5.1, step: 0.15 },
        hasRoofLightbar: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Civic EMS', values: { colorway: 'civic_ems', accentColor: '', chassisLength: 4.6, hasRoofLightbar: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Euro Unit', values: { colorway: 'euro_highvis', accentColor: '', chassisLength: 4.2, hasRoofLightbar: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand EMS Open', values: { colorway: 'civic_ems', accentColor: '', chassisLength: 5.1, hasRoofLightbar: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Code-3', values: { colorway: 'civic_ems', accentColor: '#FF2A3C', chassisLength: 4.75, hasRoofLightbar: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tactical Field Medic', values: { colorway: 'tactical_medic', accentColor: '#00E5FF', chassisLength: 4.45, hasRoofLightbar: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['fire_engine', 'medical_stretcher', 'paramedic_responder', 'emergency_command_van'],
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

    const colorway = pick(options.colorway, ['civic_ems', 'euro_highvis', 'tactical_medic'], 'civic_ems');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.2, 5.1, 4.6);
    const hasRoofLightbar = options.hasRoofLightbar !== undefined ? Boolean(options.hasRoofLightbar) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofLightbar, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        civic_ems: {
            body: '#F4F7FA', stripe: '#D62839', secondary: '#1D4ED8', trim: '#252B36',
            rim: '#C6D0DA', caliper: '#D62839', sirenL: '#FF2A3C', sirenR: '#00A8FF',
            unitText: 'EMS-911', interior: '#353C48', stretcher: '#E85D04'
        },
        euro_highvis: {
            body: '#E8F03A', stripe: '#1E8E5A', secondary: '#0077CC', trim: '#232830',
            rim: '#CBD4DE', caliper: '#1E8E5A', sirenL: '#0096FF', sirenR: '#00D4FF',
            unitText: 'MED-112', interior: '#343B46', stretcher: '#2B9348'
        },
        tactical_medic: {
            body: '#D8D4C8', stripe: '#B83232', secondary: '#3B4A3F', trim: '#222624',
            rim: '#8F969C', caliper: '#D4A24C', sirenL: '#FF3B30', sirenR: '#FF9E2C',
            unitText: 'MEDEVAC', interior: '#303632', stretcher: '#B83232'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_ems;
    const sirenLeftHex = resolveHex(accentColor, pal.sirenL);
    const sirenRightHex = pal.sirenR;

    const length = chassisLength * S;
    const rWheel = 0.42 * S;
    const frontAxleZ = length * 0.32;
    const rearAxleZ = -length * 0.29;
    const doorFrontZ = frontAxleZ - rWheel - 0.08 * S;
    const doorRearZ = doorFrontZ - 0.86 * S;
    const boxFrontZ = doorRearZ - 0.04 * S;
    const boxRearZ = -length * 0.5 + 0.03 * S;
    const boxLen = boxFrontZ - boxRearZ;
    const boxCenterZ = (boxFrontZ + boxRearZ) * 0.5;

    const L = strictLayout({
        S,
        length,
        width: 2.06 * S,
        groundClearance: 0.24 * S,
        beltlineY: 0.98 * S,
        cabRoofY: 1.72 * S,
        boxRoofY: 2.18 * S,
        rWheel,
        tireW: 0.30 * S,
        frontAxleZ,
        rearAxleZ,
        trackHalfW: 0.89 * S,
        doorFrontZ,
        doorRearZ,
        boxFrontZ,
        boxRearZ,
        boxLen,
        boxCenterZ,
        boxW: 2.084 * S,
        boxH: (2.18 - 0.98 + 0.012) * S,
        boxCenterY: (2.18 + 0.98 - 0.012) * 0.5 * S,
        rearApertureW: 1.38 * S,
        rearApertureH: 1.06 * S,
        rearApertureBotY: 0.98 * S + 0.06 * S,
        hasRoofLightbar
    });

    const matBody = makeMat('mat_amb_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.20,
        metalness: 0.14, hdrClearcoat: 0.84, weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_amb_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.24, metalness: 0.12, hdrClearcoat: 0.72
    });
    const matSecondary = makeMat('mat_amb_secondary', 'cloth_accent', {
        color: pal.secondary, roughness: 0.42, metalness: 0.08
    });
    const matTrim = makeMat('mat_amb_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'panel_lines'
    });
    const matInterior = makeMat('mat_amb_interior', 'secondary_trim', {
        color: pal.interior, roughness: 0.82, metalness: 0.04, microKind: 'leather'
    });
    const matStretcher = makeMat('mat_amb_stretcher', 'cloth_accent', {
        color: pal.stretcher, roughness: 0.68, metalness: 0.04, microKind: 'cloth'
    });
    const matTire = makeMat('mat_amb_tire', 'secondary_trim', {
        color: '#1F232A', roughness: roleProfile.roughnessLadder.rubberTire || 0.88,
        metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_amb_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_amb_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_amb_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_amb_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: roleProfile.roughnessLadder.chromePiston || 0.16,
        metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_amb_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: roleProfile.roughnessLadder.glassCanopy || 0.08,
        metalness: 0.15, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_amb_headlight', 'emissive_core', {
        color: '#F5FBFF', roughness: 0.10, metalness: 0.05,
        emissive: '#EBF7FF', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#EBF7FF', dayEmissiveIntensity: 0.28,
        nightEmissive: '#F5FBFF', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matSirenRed = makeMat('mat_amb_siren_red', 'emissive_core', {
        color: sirenLeftHex, roughness: 0.12, metalness: 0.06,
        emissive: sirenLeftHex, emissiveIntensity: nightMode ? 1.75 : 0.38,
        dayEmissive: sirenLeftHex, dayEmissiveIntensity: 0.38,
        nightEmissive: sirenLeftHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matSirenBlue = makeMat('mat_amb_siren_blue', 'emissive_core', {
        color: sirenRightHex, roughness: 0.12, metalness: 0.06,
        emissive: sirenRightHex, emissiveIntensity: nightMode ? 1.75 : 0.38,
        dayEmissive: sirenRightHex, dayEmissiveIntensity: 0.38,
        nightEmissive: sirenRightHex, nightEmissiveIntensity: 1.75, nightUseAccent: false
    });
    const matAmber = makeMat('mat_amb_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.24,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_amb_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matSideLivery = makeCanvasDecal('mat_amb_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.56, w, h * 0.17);
        ctx.fillStyle = pal.secondary;
        ctx.fillRect(0, h * 0.75, w, h * 0.07);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.04, h * 0.645);
        ctx.lineTo(w * 0.26, h * 0.645);
        ctx.lineTo(w * 0.30, h * 0.58);
        ctx.lineTo(w * 0.33, h * 0.71);
        ctx.lineTo(w * 0.36, h * 0.61);
        ctx.lineTo(w * 0.39, h * 0.645);
        ctx.lineTo(w * 0.96, h * 0.645);
        ctx.stroke();

        const cx = w * 0.20;
        const cy = h * 0.30;
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(cx - 14, cy - 42, 28, 84);
        ctx.fillRect(cx - 42, cy - 14, 84, 28);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(cx - 6, cy - 28, 12, 56);
        ctx.fillRect(cx - 28, cy - 6, 56, 12);

        ctx.fillStyle = pal.stripe;
        ctx.font = '900 44px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('AMBULANCE', w * 0.34, h * 0.26, w * 0.60);
        ctx.fillStyle = pal.secondary;
        ctx.font = '800 28px sans-serif';
        ctx.fillText(pal.unitText, w * 0.34, h * 0.44, w * 0.56);
    }, { width: 512, height: 256, roughness: 0.28, metalness: 0.06, transparent: true });

    const matBrowDecal = makeCanvasDecal('mat_amb_brow_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.04, h * 0.14, w * 0.92, h * 0.72);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '900 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ECNALUBMA', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 128, roughness: 0.26, metalness: 0.06, transparent: true });

    const matRoofDecal = makeCanvasDecal('mat_amb_roof_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.41, h * 0.12, w * 0.18, h * 0.54);
        ctx.fillRect(w * 0.23, h * 0.30, w * 0.54, h * 0.18);
        ctx.fillStyle = pal.secondary;
        ctx.font = '900 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.unitText, w * 0.5, h * 0.82, w * 0.84);
    }, { width: 512, height: 512, roughness: 0.30, metalness: 0.05, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_ems;
        const srL = rHex(applied.accentColor, p.sirenL);
        if (matByName.mat_amb_body) matByName.mat_amb_body.color.set(p.body);
        if (matByName.mat_amb_stripe) matByName.mat_amb_stripe.color.set(p.stripe);
        if (matByName.mat_amb_secondary) matByName.mat_amb_secondary.color.set(p.secondary);
        if (matByName.mat_amb_trim) matByName.mat_amb_trim.color.set(p.trim);
        if (matByName.mat_amb_interior) matByName.mat_amb_interior.color.set(p.interior);
        if (matByName.mat_amb_stretcher) matByName.mat_amb_stretcher.color.set(p.stretcher);
        if (matByName.mat_amb_rim) matByName.mat_amb_rim.color.set(p.rim);
        if (matByName.mat_amb_caliper) matByName.mat_amb_caliper.color.set(p.caliper);
        if (matByName.mat_amb_siren_red) {
            matByName.mat_amb_siren_red.color.set(srL);
            setDayEmissive(matByName.mat_amb_siren_red, srL, 0.38);
            setNightEmissive(matByName.mat_amb_siren_red, srL, 1.75);
        }
        if (matByName.mat_amb_siren_blue) {
            matByName.mat_amb_siren_blue.color.set(p.sirenR);
            setDayEmissive(matByName.mat_amb_siren_blue, p.sirenR, 0.38);
            setNightEmissive(matByName.mat_amb_siren_blue, p.sirenR, 1.75);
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
        hoodSlopeDrop: 0.14 * S,
        hoodLength: L.length * 0.5 - L.doorFrontZ,
        trunkSlopeDrop: 0.0,
        trunkLength: 0.06 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.16 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('ambulance_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.22 * S, 0.22 * S, 0.028 * S, 2, 2.5)), matChrome);
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.02 * S);
    const frontBullbarL = makeStrutBetween('front_bullbar_l', [0.34 * S, L.groundClearance + 0.18 * S, L.length * 0.5 + 0.08 * S], [0.34 * S, L.groundClearance + 0.52 * S, L.length * 0.5 + 0.08 * S], 0.024 * S, matTrim, { parent: chassisPivot });
    const frontBullbarR = makeStrutBetween('front_bullbar_r', [-0.34 * S, L.groundClearance + 0.18 * S, L.length * 0.5 + 0.08 * S], [-0.34 * S, L.groundClearance + 0.52 * S, L.length * 0.5 + 0.08 * S], 0.024 * S, matTrim, { parent: chassisPivot });
    makeStrutBetween('front_bullbar_top', [-0.36 * S, L.groundClearance + 0.50 * S, L.length * 0.5 + 0.08 * S], [0.36 * S, L.groundClearance + 0.50 * S, L.length * 0.5 + 0.08 * S], 0.022 * S, matTrim, { parent: chassisPivot });
    makeStrutBetween('front_bullbar_mid', [-0.36 * S, L.groundClearance + 0.34 * S, L.length * 0.5 + 0.08 * S], [0.36 * S, L.groundClearance + 0.34 * S, L.length * 0.5 + 0.08 * S], 0.020 * S, matTrim, { parent: chassisPivot });
    void frontBullbarL;
    void frontBullbarR;

    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.52, 0.30 * S, 0.08 * S, 0.028 * S, 0.045 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.42 * S, L.length * 0.5 - 0.008 * S);
    chassisPivot.add(frontBumper, frontGrille);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.width * 0.46, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.4), matChrome);
        slat.position.set(0, L.groundClearance + (0.34 + i * 0.08) * S, L.length * 0.5 + 0.008 * S);
        chassisPivot.add(slat);
    }

    const rearStepBumper = makeMesh('rear_step_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.16 * S, 0.26 * S, 0.022 * S, 2, 2.5)), matChrome);
    rearStepBumper.position.set(0, L.groundClearance + 0.09 * S, -L.length * 0.5 - 0.06 * S);
    const rearTread = makeMesh('rear_step_tread', makeRoundedBox(L.width * 0.88, 0.024 * S, 0.18 * S, 0.006 * S, 1, 2.6), matTrim);
    rearTread.position.set(0, L.groundClearance + 0.174 * S, -L.length * 0.5 - 0.07 * S);
    chassisPivot.add(rearStepBumper, rearTread);

    const exhaustGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.044 * S, 0.02 * S], [0.044 * S, 0.18 * S], [0.032 * S, 0.18 * S], [0, 0.16 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaustPipe = makeMesh('exhaust_tip_r', exhaustGeo, matChrome);
    exhaustPipe.position.set(-0.62 * S, L.groundClearance + 0.02 * S, -L.length * 0.5 - 0.08 * S);
    chassisPivot.add(exhaustPipe);
    exhaustGeo.dispose();

    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.cabRoofY,
        cabinHalfW: L.width * 0.455,
        roofHalfW: L.width * 0.39,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.36 * S,
        rearBotZ: L.boxFrontZ,
        rearTopZ: L.boxFrontZ,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.16 * S, beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S, hudColor: sirenRightHex
    }, { trim: matTrim, interior: matInterior });

    const patientBox = markNamedPart(makeMesh(
        'patient_module_box',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxLen, 0.065 * S, 2, 2.4)),
        matBody
    ));
    patientBox.position.set(0, L.boxCenterY, L.boxCenterZ);
    chassisPivot.add(patientBox);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lowerBelt = makeMesh(`box_skirt_trim_${tag}`, makeRoundedBox(0.036 * S, 0.14 * S, L.boxLen * 0.94, 0.012 * S, 1, 2.4), matStripe);
        lowerBelt.position.set(sgn * (L.boxW * 0.5 + 0.008 * S), L.beltlineY + 0.11 * S, L.boxCenterZ);
        const roofRail = makeMesh(`box_roof_rail_${tag}`, makeRoundedBox(0.044 * S, 0.055 * S, L.boxLen * 0.92, 0.014 * S, 1, 2.4), matTrim);
        roofRail.position.set(sgn * (L.boxW * 0.5 - 0.06 * S), L.boxRoofY + 0.022 * S, L.boxCenterZ);
        chassisPivot.add(lowerBelt, roofRail);
    }

    const sideLockerL = makeMesh('side_equipment_locker_l', makeRecessedPanel(0.06 * S, 0.62 * S, 0.72 * S, 0.03 * S, 0.032 * S, 0.008 * S, { upAxis: '+x' }), matTrim);
    sideLockerL.position.set(L.boxW * 0.5 + 0.008 * S, L.beltlineY + 0.44 * S, L.boxCenterZ + L.boxLen * 0.24);
    const lockerHandleL = makeMesh('locker_handle_l', makeRoundedBox(0.026 * S, 0.12 * S, 0.04 * S, 0.006 * S, 1, 2.4), matChrome);
    lockerHandleL.position.set(L.boxW * 0.5 + 0.032 * S, L.beltlineY + 0.44 * S, L.boxCenterZ + L.boxLen * 0.08);
    const sideGrabRailL = makeStrutBetween('side_grab_rail_l', [L.boxW * 0.5 + 0.035 * S, L.beltlineY + 0.24 * S, L.boxRearZ + 0.14 * S], [L.boxW * 0.5 + 0.035 * S, L.beltlineY + 0.86 * S, L.boxRearZ + 0.14 * S], 0.016 * S, matChrome, { parent: chassisPivot });
    void sideGrabRailL;
    chassisPivot.add(sideLockerL, lockerHandleL);

    const sideWindowFrameR = makeMesh('side_obs_window_frame_r', makeRecessedPanel(0.055 * S, 0.44 * S, 0.78 * S, 0.032 * S, 0.028 * S, 0.008 * S, { upAxis: '-x' }), matTrim);
    sideWindowFrameR.position.set(-L.boxW * 0.5 - 0.006 * S, L.beltlineY + 0.76 * S, L.boxCenterZ - L.boxLen * 0.12);
    const sideWindowGlassR = makeMesh('side_obs_window_glass_r', makeRoundedBox(0.018 * S, 0.36 * S, 0.70 * S, 0.006 * S, 1, 2.4), matGlass, false);
    sideWindowGlassR.position.set(-L.boxW * 0.5 - 0.012 * S, L.beltlineY + 0.76 * S, L.boxCenterZ - L.boxLen * 0.12);
    const shorePowerBoxR = makeMesh('shore_power_inlet_r', makeRoundedBox(0.036 * S, 0.12 * S, 0.14 * S, 0.01 * S, 1, 2.4), matChrome);
    shorePowerBoxR.position.set(-L.boxW * 0.5 - 0.010 * S, L.beltlineY + 0.28 * S, L.boxFrontZ - 0.22 * S);
    chassisPivot.add(sideWindowFrameR, sideWindowGlassR, shorePowerBoxR);

    mountSurfaceDecal('decal_livery_l', patientBox, matSideLivery, [L.boxLen * 0.74, L.boxH * 0.62], {
        face: '+x', surfaceOffset: 0.005 * S, offsetUV: [-0.08 * S, 0.04 * S], parent: chassisPivot
    });
    mountSurfaceDecal('decal_livery_r', patientBox, matSideLivery, [L.boxLen * 0.74, L.boxH * 0.62], {
        face: '-x', surfaceOffset: 0.005 * S, offsetUV: [0.08 * S, -0.04 * S], parent: chassisPivot
    });
    mountSurfaceDecal('decal_brow_front', patientBox, matBrowDecal, [L.boxW * 0.74, 0.24 * S], {
        face: '+z', surfaceOffset: 0.005 * S, offsetUV: [0, 0.38 * S], parent: chassisPivot
    });
    mountSurfaceDecal('decal_roof_cross', patientBox, matRoofDecal, [1.18 * S, 1.18 * S], {
        face: '+y', surfaceOffset: 0.005 * S, offsetUV: [0, 0.34 * S], parent: chassisPivot
    });

    const rearBayFrame = makeMesh('rear_bay_aperture', makeRecessedPanel(L.rearApertureW + 0.12 * S, L.rearApertureH + 0.10 * S, 0.26 * S, 0.055 * S, 0.22 * S, 0.012 * S, { upAxis: '-z' }), matInterior);
    rearBayFrame.position.set(0, L.rearApertureBotY + L.rearApertureH * 0.5, L.boxRearZ + 0.11 * S);
    chassisPivot.add(rearBayFrame);

    const stretcherBase = makeMesh('stretcher_frame', makeRoundedBox(0.56 * S, 0.14 * S, 0.36 * S, 0.016 * S, 1, 2.4), matChrome);
    stretcherBase.position.set(0.18 * S, L.rearApertureBotY + 0.14 * S, L.boxRearZ + 0.16 * S);
    const stretcherPad = makeMesh('stretcher_mattress', makeRoundedBox(0.54 * S, 0.10 * S, 0.34 * S, 0.022 * S, 2, 2.4), matStretcher);
    stretcherPad.position.set(0.18 * S, L.rearApertureBotY + 0.25 * S, L.boxRearZ + 0.16 * S);
    const oxyTankGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.070 * S, 0.02 * S], [0.070 * S, 0.42 * S], [0.042 * S, 0.49 * S], [0.022 * S, 0.54 * S], [0, 0.54 * S]], 10);
    const oxyTank = makeMesh('oxygen_cylinder_int', oxyTankGeo, matSecondary);
    oxyTank.position.set(-0.44 * S, L.rearApertureBotY + 0.06 * S, L.boxRearZ + 0.15 * S);
    oxyTankGeo.dispose();
    chassisPivot.add(stretcherBase, stretcherPad, oxyTank);

    const rearDoorHalfW = L.rearApertureW * 0.5 - 0.012 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * (L.rearApertureW * 0.5 + 0.008 * S);
        const rDoorPivot = markNamedPart(mountPivotAtLocal(`rear_door_${side}_pivot`, chassisPivot, [hingeX, L.rearApertureBotY + L.rearApertureH * 0.5, L.boxRearZ - 0.006 * S], {
            role: 'rear_door_hinge', order: 'XYZ', axes: ['y'],
            limitsDeg: side === 'l' ? { y: [-110, 0] } : { y: [0, 110] },
            defaultOpenRatio: openAmount
        }));
        const rDoorHost = makeOffsetGroup(rDoorPivot, `rear_door_${side}_offset`, {
            rot: [0, (side === 'l' ? -1 : 1) * openAmount * 1.35, 0]
        });
        const rPanel = makeMesh(`rear_door_panel_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(rearDoorHalfW, L.rearApertureH - 0.02 * S, 0.062 * S, 0.016 * S, 2, 2.5)), matBody);
        rPanel.position.set(-sgn * (rearDoorHalfW * 0.5 + 0.008 * S), 0, -0.024 * S);
        const rStripe = makeMesh(`rear_door_stripe_${side}`, makeRoundedBox(rearDoorHalfW * 0.92, 0.16 * S, 0.016 * S, 0.005 * S, 1, 2.4), matStripe);
        rStripe.position.set(-sgn * (rearDoorHalfW * 0.5 + 0.008 * S), -L.rearApertureH * 0.28, -0.056 * S);
        const rWinBezel = makeMesh(`rear_door_win_bezel_${side}`, makeRecessedPanel(rearDoorHalfW * 0.72, L.rearApertureH * 0.38, 0.036 * S, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
        rWinBezel.position.set(-sgn * (rearDoorHalfW * 0.5 + 0.008 * S), L.rearApertureH * 0.18, -0.044 * S);
        const rWinGlass = makeMesh(`rear_door_win_glass_${side}`, makeRoundedBox(rearDoorHalfW * 0.60, L.rearApertureH * 0.30, 0.014 * S, 0.005 * S, 1, 2.4), matGlass, false);
        rWinGlass.position.set(-sgn * (rearDoorHalfW * 0.5 + 0.008 * S), L.rearApertureH * 0.18, -0.050 * S);
        const rHandle = makeMesh(`rear_door_handle_${side}`, makeRoundedBox(0.032 * S, 0.14 * S, 0.034 * S, 0.006 * S, 1, 2.4), matChrome);
        rHandle.position.set(-sgn * (rearDoorHalfW - 0.08 * S), -0.06 * S, -0.066 * S);
        rDoorHost.add(rPanel, rStripe, rWinBezel, rWinGlass, rHandle);

        for (const hy of [-0.32 * S, 0.32 * S]) {
            const hinge = makeMesh(`rear_hinge_${side}_${hy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.044 * S, 0.075 * S, 0.044 * S, 0.01 * S, 1, 2.4), matChrome);
            hinge.position.set(0, hy, -0.018 * S);
            rDoorHost.add(hinge);
        }
    }

    const hvacUnit = makeMesh('roof_hvac_unit', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.18 * S, 0.76 * S, 0.038 * S, 2, 2.4)), matBody);
    hvacUnit.position.set(0, L.boxRoofY + 0.085 * S, L.boxFrontZ - 0.62 * S);
    const hvacVent = makeMesh('roof_hvac_vent', makeRecessedPanel(0.72 * S, 0.10 * S, 0.05 * S, 0.018 * S, 0.024 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
    hvacVent.position.set(0, L.boxRoofY + 0.095 * S, L.boxFrontZ - 0.99 * S);
    const roofFanGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.055 * S], [0.12 * S, 0.085 * S], [0, 0.085 * S]], 12);
    const roofFanDome = makeMesh('roof_exhaust_fan', roofFanGeo, matChrome);
    roofFanDome.position.set(0.46 * S, L.boxRoofY - 0.005 * S, L.boxRearZ + 0.34 * S);
    roofFanGeo.dispose();
    const sharkFin = makeMesh('roof_comms_antenna', makeRoundedBox(0.036 * S, 0.14 * S, 0.22 * S, 0.012 * S, 1, 2.6, 0.45), matTrim);
    sharkFin.position.set(0, L.boxRoofY + 0.065 * S, L.boxRearZ + 0.18 * S);
    chassisPivot.add(hvacUnit, hvacVent, roofFanDome, sharkFin);

    if (L.hasRoofLightbar) {
        const barGroup = makeGroup('emergency_lightbar_assembly');
        const barBase = makeMesh('lightbar_base', makeRoundedBox(1.38 * S, 0.055 * S, 0.28 * S, 0.016 * S, 2, 2.5), matTrim);
        barBase.position.set(0, L.cabRoofY + 0.055 * S, L.doorFrontZ - 0.46 * S);
        const barRed = makeMesh('lightbar_lens_l', makeRoundedBox(0.52 * S, 0.095 * S, 0.24 * S, 0.022 * S, 2, 2.5), matSirenRed, false);
        barRed.position.set(0.40 * S, L.cabRoofY + 0.112 * S, L.doorFrontZ - 0.46 * S);
        const barBlue = makeMesh('lightbar_lens_r', makeRoundedBox(0.52 * S, 0.095 * S, 0.24 * S, 0.022 * S, 2, 2.5), matSirenBlue, false);
        barBlue.position.set(-0.40 * S, L.cabRoofY + 0.112 * S, L.doorFrontZ - 0.46 * S);
        const barCenter = makeMesh('lightbar_center_takedown', makeRoundedBox(0.24 * S, 0.092 * S, 0.24 * S, 0.018 * S, 2, 2.5), matHeadlight, false);
        barCenter.position.set(0, L.cabRoofY + 0.112 * S, L.doorFrontZ - 0.46 * S);
        barGroup.add(barBase, barRed, barBlue, barCenter);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const foot = makeMesh(`lightbar_foot_${tag}`, makeRoundedBox(0.10 * S, 0.05 * S, 0.20 * S, 0.01 * S, 1, 2.4), matChrome);
            foot.position.set(sgn * 0.56 * S, L.cabRoofY + 0.022 * S, L.doorFrontZ - 0.46 * S);
            const browFlash = makeMesh(`brow_strobe_${tag}`, makeRoundedBox(0.24 * S, 0.085 * S, 0.045 * S, 0.014 * S, 1, 2.4), sgn > 0 ? matSirenRed : matSirenBlue, false);
            browFlash.position.set(sgn * (L.boxW * 0.36), L.boxRoofY - 0.12 * S, L.boxFrontZ + 0.018 * S);
            const rearStrobe = makeMesh(`rear_corner_strobe_${tag}`, makeRoundedBox(0.22 * S, 0.085 * S, 0.042 * S, 0.014 * S, 1, 2.4), sgn > 0 ? matSirenRed : matSirenBlue, false);
            rearStrobe.position.set(sgn * (L.boxW * 0.36), L.boxRoofY - 0.11 * S, L.boxRearZ - 0.016 * S);
            const sideStrobe = makeMesh(`side_scene_light_${tag}`, makeRoundedBox(0.032 * S, 0.085 * S, 0.22 * S, 0.012 * S, 1, 2.4), sgn > 0 ? matSirenRed : matSirenBlue, false);
            sideStrobe.position.set(sgn * (L.boxW * 0.5 + 0.014 * S), L.boxRoofY - 0.12 * S, L.boxCenterZ + L.boxLen * 0.30);
            barGroup.add(foot, browFlash, rearStrobe, sideStrobe);
        }
        chassisPivot.add(barGroup);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.28 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.18 * S, 0.07 * S, 0.022 * S, 0.032 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, hlY, L.length * 0.5 - 0.010 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.25 * S, 0.11 * S, 0.024 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.72 * S, hlY + 0.012 * S, L.length * 0.5 + 0.014 * S);
        const turnLens = makeMesh(`turn_signal_${tag}`, makeRoundedBox(0.22 * S, 0.042 * S, 0.022 * S, 0.006 * S, 1, 2.4), matAmber, false);
        turnLens.position.set(sgn * 0.72 * S, hlY - 0.068 * S, L.length * 0.5 + 0.014 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.16 * S, 0.36 * S, 0.06 * S, 0.020 * S, 0.028 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * (L.boxW * 0.43), L.beltlineY + 0.24 * S, L.boxRearZ - 0.004 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.10 * S, 0.22 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * (L.boxW * 0.43), L.beltlineY + 0.29 * S, L.boxRearZ - 0.022 * S);
        const tlAmber = makeMesh(`rear_turn_${tag}`, makeRoundedBox(0.10 * S, 0.075 * S, 0.022 * S, 0.006 * S, 1, 2.4), matAmber, false);
        tlAmber.position.set(sgn * (L.boxW * 0.43), L.beltlineY + 0.12 * S, L.boxRearZ - 0.022 * S);

        const grilleStrobe = makeMesh(`grille_strobe_${tag}`, makeRoundedBox(0.14 * S, 0.055 * S, 0.026 * S, 0.008 * S, 1, 2.4), sgn > 0 ? matSirenRed : matSirenBlue, false);
        grilleStrobe.position.set(sgn * 0.26 * S, L.groundClearance + 0.42 * S, L.length * 0.5 + 0.022 * S);

        chassisPivot.add(hlBezel, hlLens, turnLens, tlBezel, tlLens, tlAmber, grilleStrobe);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.42 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('patient_stretcher', chassisPivot, [0.18 * S, L.rearApertureBotY + 0.30 * S, L.boxRearZ + 0.16 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('roof_beacon_mount', chassisPivot, [0, L.boxRoofY + 0.02 * S, L.boxCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(chassisPivot, { name: 'col_ambulance_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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