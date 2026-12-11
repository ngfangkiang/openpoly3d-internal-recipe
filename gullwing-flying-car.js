// Asset: gullwing_flying_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Hero Gullwing VTOL Coupe
export const meta = {
    id: 'gullwing_flying_car',
    name: 'Gullwing Flying Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'vtol_flight'],
    sceneTags: ['vehicle', 'car', 'flying_car', 'gullwing', 'futuristic', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_silver', options: ['cyber_silver', 'aero_crimson', 'stealth_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.04, min: 3.72, max: 4.36, step: 0.16 },
        hasAeroWingKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cyber Silver VTOL', values: { colorway: 'cyber_silver', accentColor: '', chassisLength: 4.04, hasAeroWingKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Street Coupe', values: { colorway: 'aero_crimson', accentColor: '', chassisLength: 3.72, hasAeroWingKit: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Gullwing Open', values: { colorway: 'cyber_silver', accentColor: '', chassisLength: 4.36, hasAeroWingKit: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Interceptor', values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', chassisLength: 4.20, hasAeroWingKit: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Wingless Open', values: { colorway: 'aero_crimson', accentColor: '#FF9E2C', chassisLength: 3.88, hasAeroWingKit: false, openAmount: 0.8, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['vtol_sky_taxi', 'hover_charging_pad', 'cyber_traffic_drone', 'skyway_beacon_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_silver', 'aero_crimson', 'stealth_obsidian'], 'cyber_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.72, 4.36, 4.04);
    const hasAeroWingKit = options.hasAeroWingKit !== undefined ? Boolean(options.hasAeroWingKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasAeroWingKit, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cyber_silver: { body: '#C6D0DA', trim: '#232832', interior: '#2E3440', rim: '#DCE5EE', caliper: '#00B4D8', light: '#00E5FF', stripe: '#2F6FD6' },
        aero_crimson: { body: '#C93B4B', trim: '#1F232B', interior: '#332C2A', rim: '#D4A24C', caliper: '#FFBE0B', light: '#FF9E2C', stripe: '#EEF5FB' },
        stealth_obsidian: { body: '#2C323E', trim: '#171A21', interior: '#222630', rim: '#8C97A6', caliper: '#FF3B6B', light: '#00E5FF', stripe: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_silver;
    const lightHex = resolveHex(accentColor, pal.light);

    const doorFrontZ = 0.66 * S;
    const doorRearZ = -0.34 * S;
    const width = 1.96 * S;
    const roofY = 1.58 * S;
    const roofHalfW = width * 0.36;

    const L = strictLayout({
        S, length: chassisLength * S, width, groundClearance: 0.22 * S,
        beltlineY: 0.88 * S, roofY, rWheel: 0.39 * S, tireW: 0.30 * S,
        frontAxleZ: chassisLength * 0.31 * S, rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 0.85 * S, doorFrontZ, doorRearZ,
        doorMidZ: (doorFrontZ + doorRearZ) * 0.5, doorLen: doorFrontZ - doorRearZ,
        doorBotY: 0.36 * S, cabinHalfW: width * 0.45, roofHalfW,
        hingeX: roofHalfW - 0.02 * S, hingeY: roofY - 0.02 * S,
        wingSpanExtra: 0.82 * S, hasAeroWingKit: hasAeroWingKit ? 1 : 0
    });

    const matBody = makeMat('mat_fc_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint, metalness: 0.32,
        hdrMetalness: 0.70, hdrClearcoat: 0.85, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_fc_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matInterior = makeMat('mat_fc_interior', 'cloth_accent', {
        color: pal.interior, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTire = makeMat('mat_fc_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_fc_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_fc_rotor', 'metal_hardware', {
        color: '#6C7582', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_fc_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_fc_chrome', 'metal_hardware', {
        color: '#D8E1EA', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_fc_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_fc_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_fc_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });

    const decalHoodMat = makeCanvasDecal('mat_fc_hood_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.42, h * 0.06, w * 0.05, h * 0.88);
        ctx.fillRect(w * 0.53, h * 0.06, w * 0.05, h * 0.88);
        ctx.fillStyle = lightHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.14);
        ctx.lineTo(w * 0.64, h * 0.34);
        ctx.lineTo(w * 0.50, h * 0.28);
        ctx.lineTo(w * 0.36, h * 0.34);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('AERO-GT', w * 0.50, h * 0.78, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.35, metalness: 0.1 });

    const decalPlateMat = makeCanvasDecal('mat_fc_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#181C24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 64px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SKY-88X', w * 0.50, h * 0.54, w * 0.86);
    }, { width: 512, height: 128, roughness: 0.32, metalness: 0.12, transparent: false, dayEmissive: lightHex, dayEmissiveIntensity: 0.12, nightEmissive: lightHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_silver;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_fc_body) matByName.mat_fc_body.color.set(p.body);
        if (matByName.mat_fc_trim) matByName.mat_fc_trim.color.set(p.trim);
        if (matByName.mat_fc_interior) matByName.mat_fc_interior.color.set(p.interior);
        if (matByName.mat_fc_rim) matByName.mat_fc_rim.color.set(p.rim);
        if (matByName.mat_fc_caliper) matByName.mat_fc_caliper.color.set(p.caliper);
        if (matByName.mat_fc_light) {
            matByName.mat_fc_light.color.set(lx);
            setDayEmissive(matByName.mat_fc_light, lx, 0.35);
            setNightEmissive(matByName.mat_fc_light, lx, 1.55);
        }
        if (matByName.mat_fc_plate_decal) {
            setDayEmissive(matByName.mat_fc_plate_decal, lx, 0.12);
            setNightEmissive(matByName.mat_fc_plate_decal, lx, 0.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S, trunkSlopeDrop: 0.04 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('car_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const hoodPanel = makeMesh('hood_bonnet_panel', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.036 * S, 0.82 * S, 0.012 * S, 2, 2.5)), matBody);
    hoodPanel.position.set(0, L.beltlineY - 0.055 * S, L.length * 0.31);
    hoodPanel.rotation.x = 0.095;
    chassisPivot.add(hoodPanel);
    mountSurfaceDecal('hood_aero_decal', hoodPanel, decalHoodMat, [0.76 * S, 0.68 * S], { face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.99, 0.068 * S, 0.28 * S, 0.014 * S, 2, 2.6)), matTrim);
    splitter.position.set(0, L.groundClearance + 0.026 * S, L.length * 0.5 - 0.03 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.58, 0.20 * S, 0.08 * S, 0.022 * S, 0.045 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.25 * S, L.length * 0.5 - 0.01 * S);
    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.16 * S, 0.22 * S, 0.016 * S, 2, 2.6)), matTrim);
    diffuser.position.set(0, L.groundClearance + 0.08 * S, -L.length * 0.5 + 0.02 * S);
    const rearPlateBox = makeMesh('rear_plate_housing', makeRoundedBox(0.46 * S, 0.13 * S, 0.04 * S, 0.008 * S, 1, 2.5), matTrim);
    rearPlateBox.position.set(0, L.groundClearance + 0.36 * S, -L.length * 0.5 - 0.012 * S);
    chassisPivot.add(splitter, grille, diffuser, rearPlateBox);
    mountSurfaceDecal('rear_plate_decal', rearPlateBox, decalPlateMat, [0.40 * S, 0.10 * S], { face: '-z', surfaceOffset: 0.0045 });

    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.145 * S, 0.05 * S], [0.125 * S, 0.20 * S],
        [0.098 * S, 0.20 * S], [0.086 * S, 0.06 * S], [0, 0.06 * S]
    ], 14);
    nozzleGeo.rotateX(-Math.PI * 0.5);
    const coreGeo = makeLatheProfile([[0, 0], [0.082 * S, 0], [0.072 * S, 0.04 * S], [0, 0.04 * S]], 12);
    coreGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const thr = makeMesh(`rear_ion_thruster_${tag}`, nozzleGeo, matChrome);
        thr.position.set(sgn * 0.50 * S, L.groundClearance + 0.24 * S, -L.length * 0.5 + 0.04 * S);
        const core = makeMesh(`rear_ion_core_${tag}`, coreGeo, matLight, false);
        core.position.set(sgn * 0.50 * S, L.groundClearance + 0.24 * S, -L.length * 0.5 - 0.06 * S);
        chassisPivot.add(thr, core);
    }
    nozzleGeo.dispose();
    coreGeo.dispose();

    const hoverPodGeo = makeLatheProfile([[0, 0], [0.15 * S, 0], [0.16 * S, 0.04 * S], [0.13 * S, 0.08 * S], [0, 0.08 * S]], 12);
    const hoverRingGeo = new THREE.TorusGeometry(0.115 * S, 0.016 * S, 6, 14);
    hoverRingGeo.rotateX(Math.PI * 0.5);
    for (const [zTag, zPos] of [['f', 0.52 * S], ['r', -0.48 * S]]) {
        for (const sgn of [-1, 1]) {
            const pod = makeMesh(`vtol_hover_pod_${zTag}${sgn > 0 ? 'l' : 'r'}`, hoverPodGeo, matTrim);
            pod.position.set(sgn * 0.62 * S, L.groundClearance - 0.02 * S, zPos);
            const ring = makeMesh(`vtol_hover_ring_${zTag}${sgn > 0 ? 'l' : 'r'}`, hoverRingGeo, matLight, false);
            ring.position.set(sgn * 0.62 * S, L.groundClearance - 0.018 * S, zPos);
            chassisPivot.add(pod, ring);
        }
    }
    hoverPodGeo.dispose();
    hoverRingGeo.dispose();

    const gh = buildVehicleGreenhouse('car_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY, cabinHalfW: L.cabinHalfW, roofHalfW: L.roofHalfW,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.22 * S, rearBotZ: -1.18 * S, rearTopZ: -0.82 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (let i = 0; i < 4; i++) {
        const t = i / 3;
        const slatW = (L.roofHalfW * 1.82 + t * 0.18 * S);
        const slat = makeMesh(`rear_louver_${i + 1}`, makeRoundedBox(slatW, 0.028 * S, 0.14 * S, 0.006 * S, 1, 2.5), matTrim);
        slat.position.set(0, L.roofY - 0.10 * S - t * 0.42 * S, -0.92 * S - t * 0.52 * S);
        slat.rotation.x = 0.28;
        chassisPivot.add(slat);
    }

    const roofSpine = makeMesh('roof_spine_trim', makeRoundedBox(0.18 * S, 0.036 * S, 0.94 * S, 0.010 * S, 1, 2.6), matTrim);
    roofSpine.position.set(0, L.roofY + 0.018 * S, -0.26 * S);
    const sharkFin = makeMesh('roof_shark_antenna', makeRoundedBox(0.032 * S, 0.11 * S, 0.22 * S, 0.008 * S, 1, 2.4, 0.5), matTrim);
    sharkFin.position.set(0, L.roofY + 0.065 * S, -0.70 * S);
    sharkFin.rotation.x = -0.24;
    chassisPivot.add(roofSpine, sharkFin);

    const doorH = L.beltlineY - L.doorBotY;
    const upperDx = L.cabinHalfW - L.hingeX;
    const upperDy = L.beltlineY - L.hingeY;
    const upperSlantLen = Math.hypot(upperDx, upperDy);
    const upperTilt = Math.atan2(upperDx, -upperDy);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const jamb = makeMesh(`door_jamb_${side}`, makeRecessedPanel(0.18 * S, doorH, L.doorLen, 0.032 * S, 0.15 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        jamb.position.set(sgn * (L.width * 0.5 - 0.095 * S), L.doorBotY + doorH * 0.5, L.doorMidZ);
        const sill = makeMesh(`door_sill_${side}`, makeRoundedBox(0.16 * S, 0.048 * S, L.doorLen * 0.98, 0.010 * S, 1, 2.5), matChrome);
        sill.position.set(sgn * (L.width * 0.5 - 0.075 * S), L.doorBotY + 0.015 * S, L.doorMidZ);
        chassisPivot.add(jamb, sill);

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, chassisPivot, [sgn * L.hingeX, L.hingeY, L.doorMidZ], {
            role: 'gullwing_door', order: 'XYZ', axes: ['z'],
            limitsDeg: sgn > 0 ? { z: [0, 74] } : { z: [-74, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorHost = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, 0, sgn * openAmount * 1.25] });

        const lowerX = sgn * (L.width * 0.5 - L.hingeX - 0.032 * S);
        const lowerY = (L.doorBotY + doorH * 0.5) - L.hingeY;
        const outerPanel = makeMesh(`gullwing_outer_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, doorH * 0.98, L.doorLen * 0.96, 0.016 * S, 2, 2.5)), matBody);
        outerPanel.position.set(lowerX, lowerY, 0);
        const innerCard = makeMesh(`gullwing_inner_${side}`, makeRoundedBox(0.036 * S, doorH * 0.86, L.doorLen * 0.88, 0.010 * S, 1, 2.5), matInterior);
        innerCard.position.set(lowerX - sgn * 0.036 * S, lowerY + 0.01 * S, 0);
        const trimRub = makeMesh(`gullwing_rubstrip_${side}`, makeRoundedBox(0.022 * S, 0.055 * S, L.doorLen * 0.90, 0.008 * S, 1, 2.6), matTrim);
        trimRub.position.set(lowerX + sgn * 0.034 * S, lowerY - 0.08 * S, 0);
        const handle = makeMesh(`gullwing_handle_${side}`, makeRoundedBox(0.024 * S, 0.034 * S, 0.14 * S, 0.008 * S, 1, 2.6), matChrome);
        handle.position.set(lowerX + sgn * 0.036 * S, lowerY + 0.14 * S, -0.26 * S);

        const sashGroup = new THREE.Group();
        sashGroup.name = `gullwing_sash_${side}`;
        sashGroup.position.set(sgn * (upperDx * 0.5), upperDy * 0.5, 0);
        sashGroup.rotation.z = sgn * upperTilt;
        const winGlass = makeMesh(`gullwing_glass_${side}`, makeRoundedBox(0.018 * S, upperSlantLen * 0.86, L.doorLen * 0.78, 0.004 * S, 1, 2.6), matGlass, false);
        const topRail = makeMesh(`gullwing_top_rail_${side}`, makeRoundedBox(0.048 * S, 0.046 * S, L.doorLen * 0.86, 0.010 * S, 1, 2.5), matBody);
        topRail.position.set(0, upperSlantLen * 0.46, -0.04 * S);
        const frontPillar = makeMesh(`gullwing_a_sash_${side}`, makeRoundedBox(0.046 * S, upperSlantLen * 0.96, 0.056 * S, 0.010 * S, 1, 2.5), matTrim);
        frontPillar.position.set(0, 0, L.doorLen * 0.39);
        frontPillar.rotation.x = -0.28;
        const rearPillar = makeMesh(`gullwing_b_sash_${side}`, makeRoundedBox(0.046 * S, upperSlantLen * 0.96, 0.062 * S, 0.010 * S, 1, 2.5), matTrim);
        rearPillar.position.set(0, 0, -L.doorLen * 0.44);
        sashGroup.add(winGlass, topRail, frontPillar, rearPillar);

        doorHost.add(outerPanel, innerCard, trimRub, handle, sashGroup);

        buildVehicleSideMirror(side, { doorHost, mirrorMountPos: [lowerX + sgn * 0.032 * S, L.beltlineY - L.hingeY + 0.04 * S, L.doorLen * 0.34] }, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });

        buildTelescopingPiston(
            `gullwing_strut_${side}`, chassisPivot,
            [sgn * (L.width * 0.43), L.beltlineY + 0.04 * S, L.doorRearZ + 0.06 * S],
            doorHost,
            [sgn * 0.10 * S, -0.14 * S, -L.doorLen * 0.42],
            [0.018 * S, 0.011 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 1.9 }
        );
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim, interior: matInterior });

    const fluxCore = makeMesh('cabin_flux_core', makeRoundedBox(0.14 * S, 0.14 * S, 0.22 * S, 0.02 * S, 1, 2.5), matLight, false);
    fluxCore.position.set(0, L.groundClearance + 0.46 * S, -0.34 * S);
    const fluxFrame = makeMesh('cabin_flux_frame', makeRoundedBox(0.20 * S, 0.20 * S, 0.18 * S, 0.02 * S, 1, 2.5), matTrim);
    fluxFrame.position.set(0, L.groundClearance + 0.46 * S, -0.36 * S);
    chassisPivot.add(fluxCore, fluxFrame);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.18 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.38 * S, 0.13 * S, 0.08 * S, 0.020 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.62 * S, hlY, L.length * 0.5 - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.32 * S, 0.072 * S, 0.026 * S, 0.010 * S, 1, 2.8), matLight, false);
        hlLens.position.set(sgn * 0.62 * S, hlY, L.length * 0.5 + 0.018 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.42 * S, 0.11 * S, 0.07 * S, 0.018 * S, 0.030 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.58 * S, L.beltlineY - 0.14 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.36 * S, 0.062 * S, 0.024 * S, 0.008 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * 0.58 * S, L.beltlineY - 0.14 * S, -L.length * 0.5 - 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }
    const rearLightStrip = makeMesh('rear_light_strip', makeRoundedBox(0.76 * S, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.8), matTailLight, false);
    rearLightStrip.position.set(0, L.beltlineY - 0.14 * S, -L.length * 0.5 - 0.018 * S);
    chassisPivot.add(rearLightStrip);

    const asymPort = makeMesh('side_charge_port_r', makeRecessedPanel(0.06 * S, 0.14 * S, 0.20 * S, 0.016 * S, 0.03 * S, 0.006 * S, { upAxis: '-x' }), matTrim);
    asymPort.position.set(-L.width * 0.5 + 0.015 * S, L.beltlineY - 0.24 * S, -0.78 * S);
    chassisPivot.add(asymPort);

    if (hasAeroWingKit) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, chassisPivot, [sgn * (L.width * 0.46), L.groundClearance + 0.30 * S, -0.56 * S], {
                role: 'aero_wing', order: 'XYZ', axes: ['y'], limitsDeg: sgn > 0 ? { y: [-35, 10] } : { y: [-10, 35] }
            }));
            const wingGeo = makeLoftSurface(
                [[0, 0, 0], [sgn * L.wingSpanExtra * 0.55, 0.04 * S, -0.18 * S], [sgn * L.wingSpanExtra, 0.10 * S, -0.36 * S]],
                [
                    { t: 0, profile: 'airfoil', thickness: 0.095 * S, chord: 0.68 * S },
                    { t: 0.55, profile: 'airfoil', thickness: 0.068 * S, chord: 0.48 * S },
                    { t: 1, profile: 'airfoil', thickness: 0.042 * S, chord: 0.28 * S }
                ],
                { normalHint: [0, 1, 0], binormalHint: [0, 0, 1], tubularSeg: 10, radialSeg: 12 }
            );
            const wingMesh = makeMesh(`aero_wing_${side}`, wingGeo, matBody);
            wingGeo.dispose();
            const wingTipStrobe = makeMesh(`wingtip_strobe_${side}`, makeRoundedBox(0.045 * S, 0.055 * S, 0.18 * S, 0.010 * S, 1, 2.5), matLight, false);
            wingTipStrobe.position.set(sgn * (L.wingSpanExtra + 0.01 * S), 0.10 * S, -0.36 * S);
            wingPivot.add(wingMesh, wingTipStrobe);

            addCollider({
                name: `col_wing_${side}`, type: 'box', parentNode: wingPivot,
                center: [sgn * L.wingSpanExtra * 0.5, 0.05 * S, -0.18 * S],
                rot: [0, sgn * -0.38, sgn * 0.10],
                halfExtents: [L.wingSpanExtra * 0.52, 0.07 * S, 0.28 * S],
                layer: 'vehicle'
            });

            const finGeo = makeLoftSurface(
                [[sgn * (L.width * 0.41), L.beltlineY - 0.04 * S, -L.length * 0.34], [sgn * (L.width * 0.45), L.beltlineY + 0.40 * S, -L.length * 0.46]],
                [
                    { t: 0, profile: 'airfoil', thickness: 0.065 * S, chord: 0.56 * S },
                    { t: 1, profile: 'airfoil', thickness: 0.040 * S, chord: 0.30 * S }
                ],
                { normalHint: [1, 0, 0], binormalHint: [0, 0, 1], tubularSeg: 6, radialSeg: 10 }
            );
            chassisPivot.add(makeMesh(`rear_tailfin_${side}`, finGeo, matBody));
            finGeo.dispose();
        }
        const spoiler = makeMesh('rear_aero_spoiler', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.90, 0.046 * S, 0.24 * S, 0.012 * S, 2, 2.5)), matTrim);
        spoiler.position.set(0, L.beltlineY + 0.36 * S, -L.length * 0.46);
        spoiler.rotation.x = 0.08;
        const telemetryMast = makeMesh('telemetry_mast_l', makeRoundedBox(0.024 * S, 0.18 * S, 0.06 * S, 0.006 * S, 1, 2.4), matChrome);
        telemetryMast.position.set(L.width * 0.44, L.beltlineY + 0.46 * S, -L.length * 0.44);
        chassisPivot.add(spoiler, telemetryMast);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.038 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', chassisPivot, [0.50 * S, L.groundClearance + 0.24 * S, -L.length * 0.5 - 0.10 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-0.50 * S, L.groundClearance + 0.24 * S, -L.length * 0.5 - 0.10 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('roof_mount', chassisPivot, [0, L.roofY + 0.04 * S, -0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(chassisPivot, { name: 'col_car_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)),
            ...(hasAeroWingKit ? { wingSpan: Number((L.width + L.wingSpanExtra * 2).toFixed(4)) } : {})
        }
    });
}