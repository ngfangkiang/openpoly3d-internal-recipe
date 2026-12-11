// Asset: police_patrol_cruiser | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Scale: 1:1 Stylized Hero Cruiser

export const meta = {
    id: 'police_patrol_cruiser',
    name: 'Police Patrol Cruiser',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'emergency_siren'],
    sceneTags: ['police', 'car', 'patrol', 'emergency', 'cruiser', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_panda', options: ['classic_panda', 'metro_blue', 'highway_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.96, min: 3.68, max: 4.32, step: 0.16 },
        tacticalKit: { type: 'select', group: 'structure', default: 'full_patrol', options: ['full_patrol', 'lightbar_only', 'unmarked_slicktop'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Patrol',
            values: { colorway: 'classic_panda', accentColor: '', chassisLength: 3.96, tacticalKit: 'full_patrol', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Slicktop',
            values: { colorway: 'metro_blue', accentColor: '', chassisLength: 3.68, tacticalKit: 'unmarked_slicktop', openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Patrol Open',
            values: { colorway: 'classic_panda', accentColor: '', chassisLength: 4.32, tacticalKit: 'full_patrol', openAmount: 0.75, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Pursuit',
            values: { colorway: 'highway_stealth', accentColor: '#00E5FF', chassisLength: 3.96, tacticalKit: 'lightbar_only', openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Metro Detective Open',
            values: { colorway: 'metro_blue', accentColor: '#FF9E2C', chassisLength: 4.12, tacticalKit: 'unmarked_slicktop', openAmount: 0.4, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['emergency_ambulance_van', 'police_traffic_barricade', 'rescue_fire_engine', 'city_patrol_officer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_panda', 'metro_blue', 'highway_stealth'], 'classic_panda');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.68, 4.32, 3.96);
    const tacticalKit = pick(options.tacticalKit, ['full_patrol', 'lightbar_only', 'unmarked_slicktop'], 'full_patrol');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, tacticalKit, openAmount, nightMode, scale: S });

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
        classic_panda: { body: '#1E2430', door: '#EEF5FB', trim: '#232832', rim: '#B8C4D0', caliper: '#D9383A', headLight: '#E8F7FF', badge: '#D4A24C', stripe: '#2F6FD6' },
        metro_blue: { body: '#244A85', door: '#EEF5FB', trim: '#1E232C', rim: '#C6D1DC', caliper: '#FF9E2C', headLight: '#FFF6E5', badge: '#D4A24C', stripe: '#E63946' },
        highway_stealth: { body: '#2A303B', door: '#363E4C', trim: '#171B22', rim: '#7C8796', caliper: '#00E5FF', headLight: '#00E5FF', badge: '#8FA0B5', stripe: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_panda;
    const headLightHex = resolveHex(accentColor, pal.headLight);
    const strobeBlueHex = resolveHex(accentColor, '#00A8FF');
    const strobeRedHex = '#FF2A3C';

    const hasPushBumper = tacticalKit === 'full_patrol';
    const hasLightbar = tacticalKit !== 'unmarked_slicktop';

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.94 * S,
        groundClearance: 0.22 * S,
        beltlineY: 0.88 * S,
        roofY: 1.60 * S,
        rWheel: 0.40 * S,
        tireW: 0.30 * S,
        frontAxleZ: chassisLength * 0.31 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 0.85 * S,
        doorFrontZ: 0.64 * S,
        doorRearZ: -0.28 * S,
        hasPushBumper: hasPushBumper ? 1 : 0,
        hasLightbar: hasLightbar ? 1 : 0
    });

    const matBody = makeMat('mat_police_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.22, metalness: 0.16, hdrClearcoat: 0.82
    });
    const matDoor = makeMat('mat_police_door', 'primary_surface', {
        color: pal.door, roughness: 0.20, metalness: 0.12, hdrClearcoat: 0.80
    });
    const matTrim = makeMat('mat_police_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matSteel = makeMat('mat_police_steel', 'metal_hardware', {
        color: '#343B46', roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTire = makeMat('mat_police_tire', 'secondary_trim', {
        color: '#1D2128', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_police_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_police_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_police_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_police_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_police_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.16, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadLight = makeMat('mat_police_headlight', 'emissive_core', {
        color: headLightHex, roughness: 0.12, metalness: 0.05,
        emissive: headLightHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: headLightHex, dayEmissiveIntensity: 0.30,
        nightEmissive: headLightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLightBlue = makeMat('mat_police_blue', 'emissive_core', {
        color: strobeBlueHex, roughness: 0.10, metalness: 0.08,
        emissive: strobeBlueHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: strobeBlueHex, dayEmissiveIntensity: 0.35,
        nightEmissive: strobeBlueHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matLightRed = makeMat('mat_police_red', 'emissive_core', {
        color: strobeRedHex, roughness: 0.12, metalness: 0.08,
        emissive: strobeRedHex, emissiveIntensity: nightMode ? 1.60 : 0.30,
        dayEmissive: strobeRedHex, dayEmissiveIntensity: 0.30,
        nightEmissive: strobeRedHex, nightEmissiveIntensity: 1.60, nightUseAccent: false
    });

    const matDecalDoor = makeCanvasDecal('mat_decal_door_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(14, h * 0.64, w - 28, h * 0.14);
        ctx.fillStyle = pal.badge;
        ctx.fillRect(14, h * 0.78, w - 28, h * 0.05);
        ctx.save();
        ctx.translate(w * 0.22, h * 0.36);
        ctx.fillStyle = pal.badge;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const r = i % 2 === 0 ? 44 : 20;
            const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
            if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
            else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#1E2430';
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = colorway === 'highway_stealth' ? '#DCE6F2' : '#1A202C';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('POLICE', w * 0.36, h * 0.34, w * 0.58);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('UNIT 042  ·  INTERCEPTOR', w * 0.08, h * 0.71, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.28, metalness: 0.08 });

    const matDecalRoof = makeCanvasDecal('mat_decal_roof_num', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = colorway === 'highway_stealth' ? '#CBD5E1' : '#1E2430';
        ctx.font = 'bold 136px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('042', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.05 });

    const matDecalPlate = makeCanvasDecal('mat_decal_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F4F7FA';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#244A85';
        ctx.lineWidth = 10;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#244A85';
        ctx.fillRect(10, 10, w - 20, h * 0.26);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EMERGENCY', w * 0.5, h * 0.17, w * 0.85);
        ctx.fillStyle = '#1A202C';
        ctx.font = 'bold 62px monospace';
        ctx.fillText('POL-042', w * 0.5, h * 0.65, w * 0.88);
    }, { width: 256, height: 128, transparent: false, roughness: 0.36, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_panda;
        const hlx = rHex(applied.accentColor, p.headLight);
        const blx = rHex(applied.accentColor, '#00A8FF');
        if (matByName.mat_police_body) matByName.mat_police_body.color.set(p.body);
        if (matByName.mat_police_door) matByName.mat_police_door.color.set(p.door);
        if (matByName.mat_police_rim) matByName.mat_police_rim.color.set(p.rim);
        if (matByName.mat_police_caliper) matByName.mat_police_caliper.color.set(p.caliper);
        if (matByName.mat_police_headlight) {
            matByName.mat_police_headlight.color.set(hlx);
            setDayEmissive(matByName.mat_police_headlight, hlx, 0.30);
            setNightEmissive(matByName.mat_police_headlight, hlx, 1.55);
        }
        if (matByName.mat_police_blue) {
            matByName.mat_police_blue.color.set(blx);
            setDayEmissive(matByName.mat_police_blue, blx, 0.35);
            setNightEmissive(matByName.mat_police_blue, blx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('police_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.068 * S, 0.24 * S, 0.014 * S, 2, 2.5)), matTrim);
    splitter.position.set(0, L.groundClearance + 0.028 * S, L.length * 0.5 - 0.03 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.56, 0.23 * S, 0.08 * S, 0.024 * S, 0.045 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.28 * S, L.length * 0.5 - 0.008 * S);
    const lowerIntake = makeMesh('lower_intake', makeRecessedPanel(L.width * 0.44, 0.10 * S, 0.07 * S, 0.016 * S, 0.03 * S, 0.006 * S), matTrim);
    lowerIntake.position.set(0, L.groundClearance + 0.11 * S, L.length * 0.5 - 0.004 * S);
    const frontPlate = makeMesh('front_license_plate', makeRoundedBox(0.32 * S, 0.13 * S, 0.02 * S, 0.005 * S, 1, 2.6), matTrim);
    frontPlate.position.set(0, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.032 * S);
    const rearDiffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.95, 0.15 * S, 0.18 * S, 0.016 * S, 2, 2.5)), matTrim);
    rearDiffuser.position.set(0, L.groundClearance + 0.075 * S, -L.length * 0.5 + 0.02 * S);
    const rearPlate = makeMesh('rear_license_plate', makeRoundedBox(0.34 * S, 0.14 * S, 0.02 * S, 0.005 * S, 1, 2.6), matTrim);
    rearPlate.position.set(0, L.groundClearance + 0.34 * S, -L.length * 0.5 - 0.006 * S);
    chassisPivot.add(splitter, grille, lowerIntake, frontPlate, rearDiffuser, rearPlate);

    mountSurfaceDecal('decal_front_plate', frontPlate, matDecalPlate, [0.30 * S, 0.115 * S], { face: '+z', surfaceOffset: 0.0045, parent: chassisPivot });
    mountSurfaceDecal('decal_rear_plate', rearPlate, matDecalPlate, [0.32 * S, 0.125 * S], { face: '-z', surfaceOffset: 0.0045, parent: chassisPivot });

    for (const dx of [-0.26 * S, 0, 0.26 * S]) {
        const fin = makeMesh(`diffuser_fin_${dx === 0 ? 'c' : dx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, 0.11 * S, 0.12 * S, 0.006 * S, 1, 2.6), matSteel);
        fin.position.set(dx, L.groundClearance + 0.068 * S, -L.length * 0.5 - 0.035 * S);
        chassisPivot.add(fin);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`side_skirt_${tag}`, makeRoundedBox(0.08 * S, 0.095 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.15, 0.014 * S, 2, 2.5), matTrim);
        skirt.position.set(sgn * (L.width * 0.5 - 0.02 * S), L.groundClearance + 0.055 * S, 0);
        chassisPivot.add(skirt);
    }

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.046 * S, 0.02 * S], [0.046 * S, 0.17 * S],
        [0.034 * S, 0.17 * S], [0.034 * S, 0.12 * S], [0, 0.12 * S]
    ], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.56 * S, L.groundClearance + 0.075 * S, -L.length * 0.5 - 0.055 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    const gh = buildVehicleGreenhouse('police_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.45,
        roofHalfW: L.width * 0.37,
        frontBotZ: L.doorFrontZ,
        frontTopZ: 0.24 * S,
        rearBotZ: -1.16 * S,
        rearTopZ: -0.82 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matDoor, trim: matTrim, glass: matGlass });

    mountSurfaceDecal('decal_roof_unit', gh.roofMesh, matDecalRoof, [0.64 * S, 0.34 * S], {
        face: '+y', offsetUV: [0, 0.26 * S], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount
        }, { body: matDoor, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`decal_door_${side}`, door.outerPanel, matDecalDoor, [0.76 * S, 0.36 * S], {
            face: side === 'l' ? '+x' : '-x',
            offsetUV: [0, -0.02 * S],
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: door.doorHost
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        hudColor: strobeBlueHex,
        partitionCage: true,
        roofY: L.roofY,
        partitionZ: gh.bBotZ,
        cabinHalfW: gh.cabinHalfW,
        roofHalfW: gh.roofHalfW
    }, { trim: matTrim, hardware: matSteel });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.19 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.35 * S, 0.15 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.63 * S, hlY, L.length * 0.5 - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.085 * S, 0.026 * S, 0.010 * S, 1, 2.8), matHeadLight, false);
        hlLens.position.set(sgn * 0.63 * S, hlY, L.length * 0.5 + 0.016 * S);
        const fogLamp = makeMesh(`fog_lamp_${tag}`, makeRoundedBox(0.14 * S, 0.065 * S, 0.028 * S, 0.008 * S, 1, 2.6), matHeadLight, false);
        fogLamp.position.set(sgn * 0.68 * S, L.groundClearance + 0.13 * S, L.length * 0.5 - 0.002 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.62 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.29 * S, 0.082 * S, 0.024 * S, 0.008 * S, 1, 2.8), matLightRed, false);
        tlLens.position.set(sgn * 0.62 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, fogLamp, tlBezel, tlLens);
    }

    const trunkStrip = makeMesh('rear_reflector_strip', makeRoundedBox(0.84 * S, 0.038 * S, 0.022 * S, 0.006 * S, 1, 2.6), matLightRed, false);
    trunkStrip.position.set(0, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.010 * S);
    chassisPivot.add(trunkStrip);

    if (hasPushBumper) {
        const pushZ = L.length * 0.5 + 0.11 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const upright = makeMesh(`push_bumper_upright_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.44 * S, 0.16 * S, 0.014 * S, 2, 2.5)), matSteel);
            upright.position.set(sgn * 0.44 * S, L.groundClearance + 0.25 * S, pushZ - 0.03 * S);
            const rubPad = makeMesh(`push_bumper_pad_${tag}`, makeRoundedBox(0.055 * S, 0.34 * S, 0.04 * S, 0.008 * S, 1, 2.5), matTrim);
            rubPad.position.set(sgn * 0.44 * S, L.groundClearance + 0.25 * S, pushZ + 0.05 * S);
            const guardWing = makeMesh(`push_bumper_wing_${tag}`, makeRoundedBox(0.32 * S, 0.048 * S, 0.048 * S, 0.01 * S, 1, 2.6), matSteel);
            guardWing.position.set(sgn * 0.62 * S, L.groundClearance + 0.36 * S, pushZ - 0.03 * S);
            guardWing.rotation.y = -sgn * 0.22;
            const strobe = makeMesh(`grille_strobe_${tag}`, makeRoundedBox(0.11 * S, 0.042 * S, 0.03 * S, 0.006 * S, 1, 2.6), sgn > 0 ? matLightBlue : matLightRed, false);
            strobe.position.set(sgn * 0.20 * S, L.groundClearance + 0.35 * S, pushZ + 0.025 * S);
            chassisPivot.add(upright, rubPad, guardWing, strobe);
        }
        const topBar = makeMesh('push_bumper_bar_top', bakeConvexEdgeHighlight(makeRoundedBox(0.94 * S, 0.055 * S, 0.055 * S, 0.012 * S, 2, 2.5)), matSteel);
        topBar.position.set(0, L.groundClearance + 0.39 * S, pushZ);
        const botBar = makeMesh('push_bumper_bar_bot', bakeConvexEdgeHighlight(makeRoundedBox(0.94 * S, 0.055 * S, 0.055 * S, 0.012 * S, 2, 2.5)), matSteel);
        botBar.position.set(0, L.groundClearance + 0.14 * S, pushZ);
        chassisPivot.add(topBar, botBar);

        const spotBase = makeMesh('spotlight_mount_l', makeRoundedBox(0.06 * S, 0.06 * S, 0.08 * S, 0.01 * S, 1, 2.6), matSteel);
        spotBase.position.set(L.width * 0.46, L.beltlineY + 0.06 * S, L.doorFrontZ + 0.06 * S);
        const spotGeo = makeLatheProfile([[0, 0], [0.042 * S, 0.01 * S], [0.068 * S, 0.075 * S], [0.072 * S, 0.11 * S], [0, 0.11 * S]], 12);
        spotGeo.rotateX(Math.PI * 0.5);
        const spotHousing = makeMesh('spotlight_housing_l', spotGeo, matChrome);
        spotHousing.position.set(L.width * 0.49, L.beltlineY + 0.12 * S, L.doorFrontZ + 0.06 * S);
        spotGeo.dispose();
        const spotLens = makeMesh('spotlight_lens_l', makeRoundedBox(0.105 * S, 0.105 * S, 0.024 * S, 0.045 * S, 1, 2.6), matHeadLight, false);
        spotLens.position.set(L.width * 0.49, L.beltlineY + 0.12 * S, L.doorFrontZ + 0.17 * S);
        chassisPivot.add(spotBase, spotHousing, spotLens);

        const spoilerBlade = makeMesh('rear_spoiler_blade', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.048 * S, 0.22 * S, 0.012 * S, 2, 2.5)), matTrim);
        spoilerBlade.position.set(0, L.beltlineY + 0.14 * S, -L.length * 0.5 + 0.18 * S);
        spoilerBlade.rotation.x = 0.08;
        chassisPivot.add(spoilerBlade);
        for (const sgn of [-1, 1]) {
            const pylon = makeMesh(`rear_spoiler_pylon_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.15 * S, 0.16 * S, 0.01 * S, 1, 2.5), matSteel);
            pylon.position.set(sgn * 0.56 * S, L.beltlineY + 0.06 * S, -L.length * 0.5 + 0.18 * S);
            chassisPivot.add(pylon);
        }
    }

    if (hasLightbar) {
        const barZ = -0.14 * S;
        const barY = L.roofY + 0.078 * S;
        const rail = makeMesh('lightbar_rail', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.036 * S, 0.23 * S, 0.010 * S, 2, 2.5)), matSteel);
        rail.position.set(0, barY - 0.032 * S, barZ);
        const centerPod = makeMesh('lightbar_center_pod', makeRoundedBox(0.24 * S, 0.088 * S, 0.21 * S, 0.018 * S, 2, 2.5), matDoor);
        centerPod.position.set(0, barY + 0.015 * S, barZ);
        const bluePod = makeMesh('lightbar_blue_l', makeRoundedBox(0.42 * S, 0.082 * S, 0.20 * S, 0.020 * S, 2, 2.6), matLightBlue, false);
        bluePod.position.set(0.34 * S, barY + 0.015 * S, barZ);
        const redPod = makeMesh('lightbar_red_r', makeRoundedBox(0.42 * S, 0.082 * S, 0.20 * S, 0.020 * S, 2, 2.6), matLightRed, false);
        redPod.position.set(-0.34 * S, barY + 0.015 * S, barZ);
        chassisPivot.add(rail, centerPod, bluePod, redPod);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const foot = makeMesh(`lightbar_foot_${tag}`, makeRoundedBox(0.085 * S, 0.065 * S, 0.16 * S, 0.012 * S, 1, 2.5), matTrim);
            foot.position.set(sgn * 0.52 * S, L.roofY + 0.018 * S, barZ);
            const alleyCap = makeMesh(`lightbar_alley_${tag}`, makeRoundedBox(0.055 * S, 0.064 * S, 0.14 * S, 0.012 * S, 1, 2.5), matHeadLight, false);
            alleyCap.position.set(sgn * 0.57 * S, barY + 0.015 * S, barZ);
            chassisPivot.add(foot, alleyCap);
        }
    }

    const sharkFin = makeMesh('roof_sharkfin_antenna', makeRoundedBox(0.038 * S, 0.085 * S, 0.16 * S, 0.012 * S, 2, 2.6), matTrim);
    sharkFin.position.set(0, L.roofY + 0.036 * S, gh.rearTopZ + 0.12 * S);
    sharkFin.rotation.x = -0.22;
    const whipBase = makeMesh('trunk_whip_base_r', makeRoundedBox(0.048 * S, 0.045 * S, 0.048 * S, 0.012 * S, 1, 2.6), matSteel);
    whipBase.position.set(-L.width * 0.36, L.beltlineY + 0.01 * S, -L.length * 0.41);
    const whipMast = makeStrutBetween('trunk_whip_mast_r', [-L.width * 0.36, L.beltlineY + 0.02 * S, -L.length * 0.41], [-L.width * 0.39, L.roofY + 0.32 * S, -L.length * 0.47], [0.012 * S, 0.005 * S], matSteel, { parent: chassisPivot });
    chassisPivot.add(sharkFin, whipBase);
    void whipMast;

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.038 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.045 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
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
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('roof_mount', chassisPivot, [0, L.roofY + 0.02 * S, -0.46 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(chassisPivot, { name: 'col_police_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(gh.group, { name: 'col_police_cabin', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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