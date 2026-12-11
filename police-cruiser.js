// Asset: police_cruiser | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Hero-Stylized Pursuit Sedan
// Features: Arch-Cutout Chassis, Openable Doors, Security Partition Cage, 512px Livery, Red/Blue Lightbar & Push-Bumper

export const meta = {
    id: 'police_cruiser',
    name: 'Police Cruiser',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'emergency_siren'],
    sceneTags: ['vehicle', 'police', 'cruiser', 'emergency', 'patrol', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_panda', options: ['metro_panda', 'highway_navy', 'tactical_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.04, min: 3.72, max: 4.36, step: 0.16 },
        patrolGear: { type: 'select', group: 'structure', default: 'full_patrol', options: ['full_patrol', 'lightbar_only', 'unmarked'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Metro Patrol', values: { colorway: 'metro_panda', accentColor: '', chassisLength: 4.04, patrolGear: 'full_patrol', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Highway', values: { colorway: 'highway_navy', accentColor: '', chassisLength: 3.72, patrolGear: 'lightbar_only', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Interceptor Open', values: { colorway: 'metro_panda', accentColor: '', chassisLength: 4.36, patrolGear: 'full_patrol', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Pursuit', values: { colorway: 'tactical_stealth', accentColor: '#00E5FF', chassisLength: 4.20, patrolGear: 'full_patrol', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unmarked Detective', values: { colorway: 'tactical_stealth', accentColor: '#FF9E2C', chassisLength: 3.88, patrolGear: 'unmarked', openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['fire_rescue_engine', 'ambulance_van', 'police_roadblock_barrier', 'patrol_officer_vinyl'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_panda', 'highway_navy', 'tactical_stealth'], 'metro_panda');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.72, 4.36, 4.04);
    const patrolGear = pick(options.patrolGear, ['full_patrol', 'lightbar_only', 'unmarked'], 'full_patrol');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, patrolGear, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_panda: { body: '#232833', contrast: '#F2F6FA', trim: '#1C2028', rim: '#BCC6D2', caliper: '#E63946', headLight: '#E8F7FF', stripe: '#2F6FD6', badge: '#D4A24C' },
        highway_navy: { body: '#1E355E', contrast: '#E9F0F8', trim: '#1B202A', rim: '#C8D2DC', caliper: '#FF9E2C', headLight: '#E8F7FF', stripe: '#D4A24C', badge: '#EEF5FB' },
        tactical_stealth: { body: '#2B313C', contrast: '#353C4A', trim: '#171A21', rim: '#7C8594', caliper: '#00E5FF', headLight: '#00E5FF', stripe: '#525C6E', badge: '#9BA6B8' }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_panda;
    const headLightHex = resolveHex(accentColor, pal.headLight);
    const hasLightbar = patrolGear !== 'unmarked';
    const hasHeavyGear = patrolGear === 'full_patrol';

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.94 * S,
        groundClearance: 0.22 * S,
        beltlineY: 0.88 * S,
        roofY: 1.62 * S,
        rWheel: 0.40 * S,
        tireW: 0.30 * S,
        frontAxleZ: chassisLength * 0.315 * S,
        rearAxleZ: -chassisLength * 0.315 * S,
        trackHalfW: 0.85 * S,
        doorFrontZ: 0.66 * S,
        doorRearZ: -0.26 * S
    });

    const matBody = makeMat('mat_cruiser_body', 'primary_surface', { color: pal.body, roughness: 0.20, metalness: 0.14, hdrClearcoat: 0.84 });
    const matContrast = makeMat('mat_cruiser_contrast', 'primary_surface', { color: pal.contrast, roughness: 0.20, metalness: 0.12, hdrClearcoat: 0.82 });
    const matTrim = makeMat('mat_cruiser_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave' });
    const matInterior = makeMat('mat_cruiser_interior', 'secondary_trim', { color: '#262B34', roughness: 0.84, metalness: 0.04, microKind: 'leather' });
    const matTire = makeMat('mat_cruiser_tire', 'secondary_trim', { color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_cruiser_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_cruiser_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_cruiser_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_cruiser_chrome', 'metal_hardware', { color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94 });
    const matGlass = makeMat('mat_cruiser_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_cruiser_headlight', 'emissive_core', {
        color: headLightHex, roughness: 0.12, metalness: 0.05,
        emissive: headLightHex, emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: headLightHex, dayEmissiveIntensity: 0.3, nightEmissive: headLightHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_cruiser_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matSirenRed = makeMat('mat_siren_red', 'emissive_core', {
        color: '#FF2438', roughness: 0.12, metalness: 0.05,
        emissive: '#FF2438', emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: '#FF2438', dayEmissiveIntensity: 0.38, nightEmissive: '#FF2438', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matSirenBlue = makeMat('mat_siren_blue', 'emissive_core', {
        color: '#1C7CFF', roughness: 0.12, metalness: 0.05,
        emissive: '#1C7CFF', emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: '#1C7CFF', dayEmissiveIntensity: 0.38, nightEmissive: '#1C7CFF', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matAmber = makeMat('mat_marker_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.2 : 0.2,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.2, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.2, nightUseAccent: false
    });

    const decalDoorMat = makeCanvasDecal('decal_door_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.62, w, h * 0.18);
        ctx.fillStyle = pal.badge;
        ctx.fillRect(0, h * 0.82, w, h * 0.06);
        ctx.beginPath();
        ctx.moveTo(w * 0.17, h * 0.14);
        ctx.lineTo(w * 0.25, h * 0.20);
        ctx.lineTo(w * 0.23, h * 0.48);
        ctx.lineTo(w * 0.17, h * 0.56);
        ctx.lineTo(w * 0.11, h * 0.48);
        ctx.lineTo(w * 0.09, h * 0.20);
        ctx.closePath();
        ctx.fillStyle = pal.badge;
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = pal.body;
        ctx.stroke();
        ctx.fillStyle = pal.body;
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('POLICE', w * 0.30, h * 0.35, w * 0.64);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('INTERCEPTOR · 911', w * 0.30, h * 0.71, w * 0.64);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.08 });

    const decalRoofMat = makeCanvasDecal('decal_roof_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.body;
        ctx.font = 'bold 138px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.05 });

    const decalPlateMat = makeCanvasDecal('decal_license_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F2F5F8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E355E';
        ctx.lineWidth = 10;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#1E355E';
        ctx.fillRect(10, 10, w - 20, h * 0.26);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MUNICIPAL', w * 0.5, h * 0.21, w * 0.82);
        ctx.fillStyle = '#1C2028';
        ctx.font = 'bold 54px monospace';
        ctx.fillText('PD-407', w * 0.5, h * 0.66, w * 0.84);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.10, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_panda;
        const hlx = rHex(applied.accentColor, p.headLight);
        if (matByName.mat_cruiser_body) matByName.mat_cruiser_body.color.set(p.body);
        if (matByName.mat_cruiser_contrast) matByName.mat_cruiser_contrast.color.set(p.contrast);
        if (matByName.mat_cruiser_trim) matByName.mat_cruiser_trim.color.set(p.trim);
        if (matByName.mat_cruiser_rim) matByName.mat_cruiser_rim.color.set(p.rim);
        if (matByName.mat_cruiser_caliper) matByName.mat_cruiser_caliper.color.set(p.caliper);
        if (matByName.mat_cruiser_headlight) {
            matByName.mat_cruiser_headlight.color.set(hlx);
            setDayEmissive(matByName.mat_cruiser_headlight, hlx, 0.3);
            setNightEmissive(matByName.mat_cruiser_headlight, hlx, 1.5);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.13 * S, trunkSlopeDrop: 0.08 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('cruiser_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.068 * S, 0.24 * S, 0.014 * S, 2, 2.6)), matTrim);
    splitter.position.set(0, L.groundClearance + 0.028 * S, L.length * 0.5 - 0.035 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.58, 0.23 * S, 0.08 * S, 0.024 * S, 0.045 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.28 * S, L.length * 0.5 - 0.01 * S);
    const grilleBar = makeMesh('front_grille_bar', makeRoundedBox(L.width * 0.52, 0.032 * S, 0.034 * S, 0.006 * S, 1, 2.5), matChrome);
    grilleBar.position.set(0, L.groundClearance + 0.28 * S, L.length * 0.5 + 0.016 * S);
    const hoodVent = makeMesh('hood_power_vent', makeRecessedPanel(0.46 * S, 0.042 * S, 0.28 * S, 0.030 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
    hoodVent.position.set(0, L.beltlineY - 0.065 * S, L.frontAxleZ - 0.08 * S);
    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.95, 0.14 * S, 0.18 * S, 0.016 * S, 2, 2.6)), matTrim);
    diffuser.position.set(0, L.groundClearance + 0.07 * S, -L.length * 0.5 + 0.02 * S);
    const trunkSpoiler = makeMesh('rear_trunk_spoiler', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.048 * S, 0.16 * S, 0.012 * S, 2, 2.5)), matTrim);
    trunkSpoiler.position.set(0, L.beltlineY - 0.03 * S, -L.length * 0.5 + 0.10 * S);
    const plateBay = makeMesh('rear_plate_bay', makeRecessedPanel(0.36 * S, 0.18 * S, 0.05 * S, 0.018 * S, 0.022 * S, 0.005 * S), matTrim);
    plateBay.rotation.y = Math.PI;
    plateBay.position.set(0, L.groundClearance + 0.34 * S, -L.length * 0.5 - 0.004 * S);
    chassisPivot.add(splitter, grille, grilleBar, hoodVent, diffuser, trunkSpoiler, plateBay);
    mountSurfaceDecal('rear_license_plate', plateBay, decalPlateMat, [0.30 * S, 0.14 * S], { face: '-z', surfaceOffset: 0.0045 });

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.044 * S, 0.02 * S], [0.044 * S, 0.16 * S], [0.034 * S, 0.16 * S], [0, 0.12 * S]
    ], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, dx] of [[-0.055 * S], [0.055 * S]].map((v, i) => [i, v[0]])) {
            const pipe = makeMesh(`exhaust_tip_${tag}${idx}`, exhaustGeo, matChrome);
            pipe.position.set(sgn * 0.56 * S + dx, L.groundClearance + 0.075 * S, -L.length * 0.5 - 0.055 * S);
            chassisPivot.add(pipe);
        }
        const skirt = makeMesh(`side_skirt_${tag}`, makeRoundedBox(0.08 * S, 0.09 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.15, 0.014 * S, 2, 2.5), matTrim);
        skirt.position.set(sgn * (L.width * 0.5 - 0.01 * S), L.groundClearance + 0.05 * S, 0);
        const sideVent = makeMesh(`fender_vent_${tag}`, makeRecessedPanel(0.048 * S, 0.14 * S, 0.24 * S, 0.018 * S, 0.022 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideVent.position.set(sgn * (L.width * 0.5 - 0.008 * S), L.beltlineY - 0.24 * S, L.doorFrontZ + 0.16 * S);
        chassisPivot.add(skirt, sideVent);
    }
    exhaustGeo.dispose();

    if (hasHeavyGear) {
        const pbZ = L.length * 0.5 + 0.11 * S;
        const pbUpper = makeMesh('push_bumper_upper', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.068 * S, 0.072 * S, 0.014 * S, 2, 2.5)), matTrim);
        pbUpper.position.set(0, L.groundClearance + 0.43 * S, pbZ);
        const pbLower = makeMesh('push_bumper_lower', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.076 * S, 0.082 * S, 0.016 * S, 2, 2.5)), matTrim);
        pbLower.position.set(0, L.groundClearance + 0.19 * S, pbZ + 0.015 * S);
        chassisPivot.add(pbUpper, pbLower);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const upright = makeMesh(`push_bumper_upright_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.42 * S, 0.22 * S, 0.016 * S, 2, 2.4)), matTrim);
            upright.position.set(sgn * 0.36 * S, L.groundClearance + 0.31 * S, L.length * 0.5 + 0.04 * S);
            const guardWing = makeMesh(`push_bumper_wing_${tag}`, makeRoundedBox(0.32 * S, 0.044 * S, 0.056 * S, 0.010 * S, 1, 2.5), matTrim);
            guardWing.position.set(sgn * 0.60 * S, L.groundClearance + 0.34 * S, pbZ - 0.02 * S);
            const strobe = makeMesh(`bumper_strobe_${tag}`, makeRoundedBox(0.11 * S, 0.034 * S, 0.032 * S, 0.008 * S, 1, 2.6), sgn > 0 ? matSirenBlue : matSirenRed, false);
            strobe.position.set(sgn * 0.20 * S, L.groundClearance + 0.478 * S, pbZ);
            chassisPivot.add(upright, guardWing, strobe);
        }
    }

    const gh = buildVehicleGreenhouse('cruiser_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.37,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.24 * S, rearBotZ: -1.18 * S, rearTopZ: -0.82 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matContrast, trim: matTrim, glass: matGlass });

    if (hasLightbar) {
        mountSurfaceDecal('roof_unit_number', gh.roofMesh, decalRoofMat, [0.58 * S, 0.32 * S], {
            face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0.24 * S]
        });
    }

    const sharkFin = makeMesh('roof_shark_fin', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.088 * S, 0.19 * S, 0.012 * S, 2, 2.4, 0.55)), matTrim);
    sharkFin.position.set(0, L.roofY + 0.044 * S, gh.rearTopZ + 0.14 * S);
    chassisPivot.add(sharkFin);

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matContrast, trim: matTrim, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matTrim, trim: matTrim, glass: matGlass }, { scale: S });
        if (hasLightbar) {
            mountSurfaceDecal(`door_livery_${side}`, door.outerPanel, decalDoorMat, [0.76 * S, 0.38 * S], {
                face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
        }
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: headLightHex,
        partitionCage: true, roofY: L.roofY, partitionZ: gh.bBotZ,
        cabinHalfW: gh.cabinHalfW, roofHalfW: gh.roofHalfW
    }, { trim: matInterior, interior: matInterior, hardware: matChrome });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.19 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.35 * S, 0.15 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.082 * S, 0.026 * S, 0.010 * S, 1, 2.8), matHeadlight, false);
        hlLens.position.set(sgn * 0.61 * S, hlY, L.length * 0.5 + 0.016 * S);
        const marker = makeMesh(`corner_marker_${tag}`, makeRoundedBox(0.055 * S, 0.075 * S, 0.026 * S, 0.008 * S, 1, 2.6), matAmber, false);
        marker.position.set(sgn * 0.78 * S, hlY, L.length * 0.5 + 0.012 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.13 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.63 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.29 * S, 0.076 * S, 0.024 * S, 0.008 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * 0.63 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, marker, tlBezel, tlLens);
    }

    if (hasLightbar) {
        const barZ = -0.10 * S;
        const barY = L.roofY + 0.078 * S;
        const barCore = makeMesh('lightbar_center_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.082 * S, 0.22 * S, 0.016 * S, 2, 2.5)), matTrim);
        barCore.position.set(0, barY, barZ);
        const takedown = makeMesh('lightbar_takedown_lens', makeRoundedBox(0.18 * S, 0.044 * S, 0.034 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        takedown.position.set(0, barY, barZ + 0.102 * S);
        const podBlue = makeMesh('lightbar_pod_l', makeRoundedBox(0.42 * S, 0.088 * S, 0.21 * S, 0.022 * S, 2, 2.4), matSirenBlue, false);
        podBlue.position.set(0.35 * S, barY, barZ);
        const podRed = makeMesh('lightbar_pod_r', makeRoundedBox(0.42 * S, 0.088 * S, 0.21 * S, 0.022 * S, 2, 2.4), matSirenRed, false);
        podRed.position.set(-0.35 * S, barY, barZ);
        chassisPivot.add(barCore, takedown, podBlue, podRed);
        for (const sgn of [-1, 1]) {
            const foot = makeMesh(`lightbar_foot_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.085 * S, 0.075 * S, 0.16 * S, 0.010 * S, 1, 2.4), matTrim);
            foot.position.set(sgn * 0.48 * S, L.roofY + 0.024 * S, barZ);
            chassisPivot.add(foot);
        }
    }

    if (hasHeavyGear) {
        const spotStem = makeStrutBetween('spotlight_stem_l', [L.width * 0.42, L.beltlineY + 0.06 * S, L.doorFrontZ - 0.06 * S], [L.width * 0.49, L.beltlineY + 0.16 * S, L.doorFrontZ + 0.01 * S], 0.018 * S, matChrome, { parent: chassisPivot });
        const spotGeo = makeLatheProfile([[0, 0], [0.062 * S, 0.02 * S], [0.072 * S, 0.09 * S], [0.066 * S, 0.11 * S], [0, 0.11 * S]], 12);
        spotGeo.rotateX(Math.PI * 0.5);
        const spotBody = makeMesh('driver_spotlight_housing', spotGeo, matTrim);
        spotBody.position.set(L.width * 0.495, L.beltlineY + 0.17 * S, L.doorFrontZ - 0.02 * S);
        const spotLens = makeMesh('driver_spotlight_lens', makeRoundedBox(0.095 * S, 0.095 * S, 0.024 * S, 0.018 * S, 1, 2.6), matHeadlight, false);
        spotLens.position.set(L.width * 0.495, L.beltlineY + 0.17 * S, L.doorFrontZ + 0.092 * S);
        spotGeo.dispose();

        const antBase = makeMesh('whip_antenna_base_r', makeRoundedBox(0.056 * S, 0.052 * S, 0.056 * S, 0.012 * S, 1, 2.4), matChrome);
        antBase.position.set(-L.width * 0.40, L.beltlineY - 0.04 * S, -L.length * 0.5 + 0.24 * S);
        makeStrutBetween('whip_antenna_mast_r', [-L.width * 0.40, L.beltlineY - 0.02 * S, -L.length * 0.5 + 0.24 * S], [-L.width * 0.42, L.roofY + 0.36 * S, -L.length * 0.5 + 0.14 * S], [0.010 * S, 0.004 * S], matTrim, { parent: chassisPivot });
        chassisPivot.add(spotStem, spotBody, spotLens, antBase);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.038 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.046 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_mount', chassisPivot, [0, L.roofY + (hasLightbar ? 0.13 : 0.02) * S, -0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(chassisPivot, { name: 'col_cruiser_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(gh.group, { name: 'col_cruiser_cabin', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}