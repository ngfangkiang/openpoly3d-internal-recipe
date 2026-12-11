// Asset: urban_swat_van | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Armored Urban SWAT Van with openable cab & rear barn doors, interior partition cage,
// tactical battering ram, roof hatch/strobe bar, 512px SWAT liveries, and wheeled_vehicle rig.

export const meta = {
    id: 'urban_swat_van',
    name: 'Urban SWAT Van',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'tactical_deployment', 'emergency_lights'],
    sceneTags: ['vehicle', 'swat', 'van', 'armored', 'police', 'tactical', 'emergency', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_swat', options: ['metro_swat', 'tactical_slate', 'urban_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.56, min: 4.24, max: 4.96, step: 0.16 },
        hasTacticalKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Metro SWAT Assault',
            values: { colorway: 'metro_swat', accentColor: '', chassisLength: 4.56, hasTacticalKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Unmarked',
            values: { colorway: 'tactical_slate', accentColor: '', chassisLength: 4.24, hasTacticalKit: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Breach Open',
            values: { colorway: 'metro_swat', accentColor: '', chassisLength: 4.96, hasTacticalKit: true, openAmount: 0.85, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Raid Pursuit',
            values: { colorway: 'metro_swat', accentColor: '#00E5FF', chassisLength: 4.72, hasTacticalKit: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Civic Command Open',
            values: { colorway: 'urban_white', accentColor: '#FF9E2C', chassisLength: 4.56, hasTacticalKit: false, openAmount: 0.45, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['city_police_barricade', 'tactical_swat_operator', 'mobile_command_trailer', 'urban_intersection_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_swat', 'tactical_slate', 'urban_white'], 'metro_swat');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.24, 4.96, 4.56);
    const hasTacticalKit = options.hasTacticalKit !== undefined ? Boolean(options.hasTacticalKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasTacticalKit, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_swat: { body: '#232B38', armor: '#1A202B', trim: '#141820', rim: '#434B57', caliper: '#E63946', stripe: '#F4F7FB', light: '#00E5FF', strobeR: '#FF2A3C', strobeB: '#1E88FF' },
        tactical_slate: { body: '#3B4450', armor: '#2A313B', trim: '#1B2027', rim: '#5A6370', caliper: '#FF9E2C', stripe: '#D4A24C', light: '#FF9E2C', strobeR: '#FF3B30', strobeB: '#00D4FF' },
        urban_white: { body: '#E5ECF2', armor: '#27303E', trim: '#1C222B', rim: '#8C97A4', caliper: '#2F6FD6', stripe: '#1E3A5F', light: '#00E5FF', strobeR: '#FF2A3C', strobeB: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_swat;
    const lightHex = resolveHex(accentColor, pal.light);

    const frontAxleZRaw = chassisLength * 0.34;
    const rearAxleZRaw = -chassisLength * 0.30;
    const rWheelRaw = 0.44;
    const doorFrontZRaw = frontAxleZRaw - rWheelRaw - 0.14;
    const doorRearZRaw = doorFrontZRaw - 0.86;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 2.08 * S,
        groundClearance: 0.28 * S,
        beltlineY: 1.04 * S,
        roofY: 2.08 * S,
        rWheel: rWheelRaw * S,
        tireW: 0.32 * S,
        frontAxleZ: frontAxleZRaw * S,
        rearAxleZ: rearAxleZRaw * S,
        trackHalfW: 0.90 * S,
        doorFrontZ: doorFrontZRaw * S,
        doorRearZ: doorRearZRaw * S,
        doorBotY: 0.42 * S,
        rearBotZ: (-chassisLength * 0.5 + 0.08) * S,
        rearTopZ: (-chassisLength * 0.5 + 0.16) * S,
        cabinHalfW: 2.08 * 0.48 * S,
        roofHalfW: 2.08 * 0.43 * S,
        hasTacticalKit
    });

    const matBody = makeMat('mat_swat_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.18,
        hdrClearcoat: 0.35, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_swat_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.58, metalness: 0.24,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_swat_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.08, microKind: 'rubber'
    });
    const matInterior = makeMat('mat_swat_interior', 'cloth_accent', {
        color: '#2B3038', roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSteel = makeMat('mat_swat_steel', 'metal_hardware', {
        color: '#8D99A6', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkIron = makeMat('mat_swat_iron', 'metal_hardware', {
        color: '#2F3640', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matTire = makeMat('mat_swat_tire', 'secondary_trim', {
        color: '#1C2026', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_swat_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_swat_rotor', 'metal_hardware', {
        color: '#6C7582', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_swat_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_swat_glass', 'glass_clear', {
        color: '#4B6B7F', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.58, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_swat_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_swat_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matStrobeR = makeMat('mat_swat_strobe_r', 'emissive_core', {
        color: pal.strobeR, roughness: 0.12, metalness: 0.06,
        emissive: pal.strobeR, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: pal.strobeR, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.strobeR, nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matStrobeB = makeMat('mat_swat_strobe_b', 'emissive_core', {
        color: pal.strobeB, roughness: 0.12, metalness: 0.06,
        emissive: pal.strobeB, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: pal.strobeB, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.strobeB, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matAmber = makeMat('mat_swat_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.04,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const decalSideMat = makeCanvasDecal('mat_swat_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.62, w - 32, h * 0.09);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(16, h * 0.74, w - 32, h * 0.04);
        ctx.beginPath();
        ctx.moveTo(64, h * 0.14);
        ctx.lineTo(104, h * 0.24);
        ctx.lineTo(96, h * 0.50);
        ctx.lineTo(64, h * 0.58);
        ctx.lineTo(32, h * 0.50);
        ctx.lineTo(24, h * 0.24);
        ctx.closePath();
        ctx.fillStyle = '#D4A24C';
        ctx.fill();
        ctx.lineWidth = 5;
        ctx.strokeStyle = pal.stripe;
        ctx.stroke();
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 76px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('S.W.A.T.', 128, h * 0.36, w - 150);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('METRO TACTICAL · UNIT 04', 130, h * 0.54, w - 150);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.08 });

    const decalRoofMat = makeCanvasDecal('mat_swat_roof_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SWAT 04', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.06 });

    const decalPlateMat = makeCanvasDecal('mat_swat_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F2F5F8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1C2838';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#1E3A5F';
        ctx.fillRect(14, 14, w - 28, h * 0.24);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MUNICIPAL GOV', w * 0.5, h * 0.19, w - 40);
        ctx.fillStyle = '#141B26';
        ctx.font = 'bold 84px monospace';
        ctx.fillText('SWT-04', w * 0.5, h * 0.64, w - 40);
    }, { width: 256, height: 128, transparent: false, roughness: 0.36, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_swat;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_swat_body) matByName.mat_swat_body.color.set(p.body);
        if (matByName.mat_swat_armor) matByName.mat_swat_armor.color.set(p.armor);
        if (matByName.mat_swat_trim) matByName.mat_swat_trim.color.set(p.trim);
        if (matByName.mat_swat_rim) matByName.mat_swat_rim.color.set(p.rim);
        if (matByName.mat_swat_caliper) matByName.mat_swat_caliper.color.set(p.caliper);
        if (matByName.mat_swat_headlight) {
            matByName.mat_swat_headlight.color.set(lx);
            setDayEmissive(matByName.mat_swat_headlight, lx, 0.30);
            setNightEmissive(matByName.mat_swat_headlight, lx, 1.55);
        }
        if (matByName.mat_swat_strobe_b) {
            const bx = rHex(applied.accentColor, p.strobeB);
            matByName.mat_swat_strobe_b.color.set(bx);
            setDayEmissive(matByName.mat_swat_strobe_b, bx, 0.35);
            setNightEmissive(matByName.mat_swat_strobe_b, bx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S, hoodLength: L.length * 0.5 - L.doorFrontZ,
        trunkSlopeDrop: 0.0, trunkLength: 0.14 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('swat_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    const gh = buildVehicleGreenhouse('swat_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.cabinHalfW, roofHalfW: L.roofHalfW,
        frontBotZ: L.doorFrontZ, frontTopZ: L.doorFrontZ - 0.24 * S,
        rearBotZ: L.rearBotZ, rearTopZ: L.rearTopZ,
        roofThick: 0.09 * S, pillarRadius: 0.055 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    // Armored rear troop compartment walls replacing open rear greenhouse sides
    const bayLenZ = L.doorRearZ - L.rearBotZ - 0.06 * S;
    const bayMidZ = (L.doorRearZ + L.rearBotZ) * 0.5;
    const wallH = L.roofY - L.beltlineY - 0.04 * S;
    const wallMidY = L.beltlineY + wallH * 0.5;
    const wallMidX = (L.cabinHalfW + L.roofHalfW) * 0.5 - 0.01 * S;
    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, wallH, bayLenZ, 0.018 * S, 2, 2.5));
    const lowerArmorSkirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.42 * S, bayLenZ * 0.54, 0.014 * S, 2, 2.5));
    const gunPortFrameGeo = makeRecessedPanel(0.06 * S, 0.24 * S, 0.42 * S, 0.032 * S, 0.035 * S, 0.008 * S, { upAxis: '+x' });
    const gunPortGlassGeo = makeRoundedBox(0.02 * S, 0.16 * S, 0.34 * S, 0.006 * S, 1, 2.6);

    const sideWalls = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wall = makeMesh(`armored_side_wall_${tag}`, sideWallGeo, matBody);
        wall.position.set(sgn * wallMidX, wallMidY, bayMidZ);
        wall.rotation.z = sgn * gh.tumbleRad;
        chassisPivot.add(wall);
        sideWalls[tag] = wall;

        // Tactical gun-port armored windows (2 per flank)
        for (let idx = 0; idx < 2; idx++) {
            const wz = bayMidZ + (idx === 0 ? 0.52 * S : -0.46 * S);
            const wy = L.beltlineY + wallH * 0.62;
            const wx = sgn * (wallMidX + 0.032 * S - (wy - wallMidY) * Math.tan(gh.tumbleRad));
            const frame = makeMesh(`ballistic_port_${tag}_${idx + 1}`, gunPortFrameGeo, matArmor);
            frame.position.set(wx, wy, wz);
            frame.rotation.z = sgn * gh.tumbleRad;
            if (sgn < 0) frame.rotation.y = Math.PI;
            const pane = makeMesh(`ballistic_glass_${tag}_${idx + 1}`, gunPortGlassGeo, matGlass, false);
            pane.position.set(wx + sgn * 0.014 * S, wy, wz);
            pane.rotation.z = sgn * gh.tumbleRad;
            chassisPivot.add(frame, pane);
        }

        // Armored side body cladding behind front doors
        const cladding = makeMesh(`side_armor_cladding_${tag}`, lowerArmorSkirtGeo, matArmor);
        cladding.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.beltlineY - 0.24 * S, L.doorRearZ - bayLenZ * 0.28);
        chassisPivot.add(cladding);

        // Heavy tactical running boards
        const stepBoard = makeMesh(`running_board_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.065 * S, L.frontAxleZ - L.rearAxleZ - L.rWheel * 2.15, 0.014 * S, 2, 2.5)), matDarkIron);
        stepBoard.position.set(sgn * (L.width * 0.5 + 0.075 * S), L.groundClearance + 0.04 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5);
        chassisPivot.add(stepBoard);

        // Side engine louver intake on front fender (native +x/-x orientation)
        const intake = makeMesh(`fender_intake_${tag}`, makeRecessedPanel(0.048 * S, 0.16 * S, 0.34 * S, 0.018 * S, 0.028 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        intake.position.set(sgn * (L.width * 0.5 + 0.006 * S), L.beltlineY - 0.16 * S, L.frontAxleZ + 0.04 * S);
        chassisPivot.add(intake);
    }
    sideWallGeo.dispose();
    lowerArmorSkirtGeo.dispose();
    gunPortFrameGeo.dispose();
    gunPortGlassGeo.dispose();

    // Mount 512px SWAT side liveries on unobstructed armored flanks
    mountSurfaceDecal('decal_swat_side_l', sideWalls.l, decalSideMat, [1.42 * S, 0.44 * S], {
        face: '+x', surfaceOffset: 0.0045, offsetUV: [0, -0.18 * S], conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_swat_side_r', sideWalls.r, decalSideMat, [1.42 * S, 0.44 * S], {
        face: '-x', surfaceOffset: 0.0045, offsetUV: [0, -0.18 * S], conformToSurface: 'auto'
    });

    // Openable front cab doors + heavy mirrors
    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matArmor, trim: matTrim, glass: matGlass }, { scale: S });
    }

    // Front cab interior + full floor-to-roof SWAT security partition cage
    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex,
        partitionCage: true, roofY: L.roofY, partitionZ: gh.bBotZ,
        cabinHalfW: gh.cabinHalfW, roofHalfW: gh.roofHalfW, partitionBars: 6
    }, { trim: matTrim, interior: matInterior, hardware: matSteel });

    // Rear troop compartment benches & cargo floor
    const cargoFloor = makeMesh('rear_cargo_floor', makeRoundedBox(L.width * 0.84, 0.06 * S, bayLenZ, 0.01 * S, 1, 2.5), matTrim);
    cargoFloor.position.set(0, L.groundClearance + 0.08 * S, bayMidZ);
    chassisPivot.add(cargoFloor);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bench = makeMesh(`troop_bench_${tag}`, makeRoundedBox(0.36 * S, 0.10 * S, bayLenZ * 0.72, 0.018 * S, 2, 2.4), matInterior);
        bench.position.set(sgn * (L.width * 0.30), L.groundClearance + 0.44 * S, bayMidZ);
        const backrest = makeMesh(`troop_backrest_${tag}`, makeRoundedBox(0.08 * S, 0.38 * S, bayLenZ * 0.72, 0.016 * S, 2, 2.4), matInterior);
        backrest.position.set(sgn * (L.width * 0.42), L.groundClearance + 0.66 * S, bayMidZ);
        chassisPivot.add(bench, backrest);
    }

    // Articulated Twin Rear Tactical Barn Doors
    const rearDoorW = L.width * 0.41;
    const rearDoorH = L.roofY - L.groundClearance - 0.24 * S;
    const rearDoorBotY = L.groundClearance + 0.16 * S;
    const rearDoorZ = -L.length * 0.5 - 0.01 * S;
    const rearJamb = makeMesh('rear_door_jamb', makeRecessedPanel(rearDoorW * 2 + 0.14 * S, rearDoorH + 0.10 * S, 0.18 * S, 0.07 * S, 0.14 * S, 0.01 * S), matTrim);
    rearJamb.rotation.y = Math.PI;
    rearJamb.position.set(0, rearDoorBotY + rearDoorH * 0.5, rearDoorZ + 0.09 * S);
    chassisPivot.add(rearJamb);

    const rearDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearDoorW - 0.016 * S, rearDoorH, 0.075 * S, 0.016 * S, 2, 2.5));
    const rearWinFrameGeo = makeRecessedPanel(rearDoorW * 0.62, 0.38 * S, 0.04 * S, 0.03 * S, 0.025 * S, 0.008 * S);
    const rearWinGlassGeo = makeRoundedBox(rearDoorW * 0.50, 0.28 * S, 0.02 * S, 0.006 * S, 1, 2.6);

    let rearDoorRHost = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rPivot = markNamedPart(mountPivotAtLocal(`rear_door_${side}_pivot`, chassisPivot, [sgn * rearDoorW, rearDoorBotY + rearDoorH * 0.5, rearDoorZ], {
            role: 'rear_door_hinge', axes: ['y'], limitsDeg: { y: sgn > 0 ? [-110, 0] : [0, 110] }
        }));
        const openRad = sgn > 0 ? -openAmount * 1.35 : openAmount * 1.35;
        const rHost = makeOffsetGroup(rPivot, `rear_door_${side}_offset`, { rot: [0, openRad, 0] });
        if (side === 'r') rearDoorRHost = rHost;

        const leaf = makeMesh(`rear_door_panel_${side}`, rearDoorGeo, matBody);
        leaf.position.set(-sgn * (rearDoorW * 0.5), 0, -0.02 * S);
        const winFrame = makeMesh(`rear_door_win_frame_${side}`, rearWinFrameGeo, matArmor);
        winFrame.rotation.y = Math.PI;
        winFrame.position.set(-sgn * (rearDoorW * 0.5), rearDoorH * 0.20, -0.056 * S);
        const winGlass = makeMesh(`rear_door_win_glass_${side}`, rearWinGlassGeo, matGlass, false);
        winGlass.position.set(-sgn * (rearDoorW * 0.5), rearDoorH * 0.20, -0.062 * S);
        const handle = makeMesh(`rear_door_handle_${side}`, makeRoundedBox(0.045 * S, 0.20 * S, 0.05 * S, 0.01 * S, 1, 2.5), matSteel);
        handle.position.set(-sgn * (rearDoorW - 0.11 * S), -0.08 * S, -0.072 * S);
        rHost.add(leaf, winFrame, winGlass, handle);

        for (const hy of [-rearDoorH * 0.32, rearDoorH * 0.30]) {
            const hinge = makeMesh(`rear_hinge_${side}_${hy > 0 ? 't' : 'b'}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.06 * S, 0.012 * S, 1, 2.5), matDarkIron);
            hinge.position.set(-sgn * 0.03 * S, hy, -0.05 * S);
            rHost.add(hinge);
        }
    }
    rearDoorGeo.dispose();
    rearWinFrameGeo.dispose();
    rearWinGlassGeo.dispose();

    // Hero Asymmetry #1: Rear tactical roof-access ladder on Right rear door (-X)
    if (rearDoorRHost) {
        const ladG = makeGroup('rear_tactical_ladder');
        const railGeo = makeRoundedBox(0.032 * S, rearDoorH * 0.90, 0.032 * S, 0.008 * S, 1, 2.5);
        for (const rx of [0.16 * S, 0.50 * S]) {
            const rail = makeMesh(`ladder_rail_${rx > 0.3 * S ? 'out' : 'in'}`, railGeo, matDarkIron);
            rail.position.set(rx, 0.02 * S, -0.11 * S);
            ladG.add(rail);
            for (const by of [-rearDoorH * 0.38, rearDoorH * 0.38]) {
                makeStrutBetween(`ladder_standoff_${rx > 0.3 * S ? 'o' : 'i'}_${by > 0 ? 't' : 'b'}`, [rx, by, -0.04 * S], [rx, by, -0.11 * S], 0.016 * S, matDarkIron, { parent: ladG });
            }
        }
        railGeo.dispose();
        const rungGeo = makeRoundedBox(0.36 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.5);
        for (let r = 0; r < 5; r++) {
            const ry = -rearDoorH * 0.34 + r * (rearDoorH * 0.17);
            const rung = makeMesh(`ladder_rung_${r + 1}`, rungGeo, matSteel);
            rung.position.set(0.33 * S, ry, -0.11 * S);
            ladG.add(rung);
        }
        rungGeo.dispose();
        rearDoorRHost.add(ladG);
    }

    // Hero Asymmetry #2: Breaching gear stowage tube on Left rear flank (+X)
    const breachTubeGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.072 * S, 0.04 * S], [0.072 * S, 0.92 * S], [0.068 * S, 0.96 * S], [0, 0.96 * S]], 12);
    breachTubeGeo.rotateX(Math.PI * 0.5);
    const breachTube = makeMesh('breaching_ram_case_l', breachTubeGeo, matDarkIron);
    breachTube.position.set(L.width * 0.5 + 0.052 * S, L.beltlineY - 0.12 * S, bayMidZ - 0.48 * S);
    chassisPivot.add(breachTube);
    breachTubeGeo.dispose();

    // Hero Asymmetry #3: Left A-pillar tactical searchlight spotlight (+X)
    const spotHousingGeo = makeLatheProfile([[0, 0], [0.065 * S, 0.01 * S], [0.088 * S, 0.07 * S], [0.088 * S, 0.12 * S], [0, 0.12 * S]], 12);
    spotHousingGeo.rotateX(Math.PI * 0.5);
    const spotHousing = makeMesh('pillar_spotlight_l', spotHousingGeo, matDarkIron);
    spotHousing.position.set(L.cabinHalfW + 0.06 * S, L.beltlineY + 0.24 * S, L.doorFrontZ - 0.06 * S);
    const spotLens = makeMesh('pillar_spotlight_lens_l', makeRoundedBox(0.11 * S, 0.11 * S, 0.022 * S, 0.025 * S, 2, 2.6), matLight, false);
    spotLens.position.set(L.cabinHalfW + 0.06 * S, L.beltlineY + 0.24 * S, L.doorFrontZ + 0.064 * S);
    makeStrutBetween('pillar_spotlight_arm_l', [L.cabinHalfW - 0.02 * S, L.beltlineY + 0.22 * S, L.doorFrontZ - 0.08 * S], [L.cabinHalfW + 0.06 * S, L.beltlineY + 0.24 * S, L.doorFrontZ - 0.02 * S], 0.018 * S, matDarkIron, { parent: chassisPivot });
    chassisPivot.add(spotHousing, spotLens);
    spotHousingGeo.dispose();

    // Front Fascia: Heavy Bumper, Recessed Grille, Headlights, Rear Step Bumper & Exhausts
    const frontBumper = makeMesh('front_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.24 * S, 0.26 * S, 0.024 * S, 2, 2.5)), matArmor);
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.02 * S);
    const frontGrille = makeMesh('front_tactical_grille', makeRecessedPanel(L.width * 0.56, 0.30 * S, 0.09 * S, 0.028 * S, 0.05 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.44 * S, L.length * 0.5 - 0.01 * S);
    const rearBumper = makeMesh('rear_step_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.16 * S, 0.28 * S, 0.02 * S, 2, 2.5)), matArmor);
    rearBumper.position.set(0, L.groundClearance + 0.07 * S, -L.length * 0.5 - 0.06 * S);
    chassisPivot.add(frontBumper, frontGrille, rearBumper);

    // Mount license plates on front & rear bumpers
    mountSurfaceDecal('decal_front_plate', frontBumper, decalPlateMat, [0.38 * S, 0.16 * S], { face: '+z', surfaceOffset: 0.0045 });
    mountSurfaceDecal('decal_rear_plate', rearBumper, decalPlateMat, [0.38 * S, 0.12 * S], { face: '-z', surfaceOffset: 0.0045 });

    // Grille slats
    const slatGeo = makeRoundedBox(L.width * 0.48, 0.024 * S, 0.03 * S, 0.006 * S, 1, 2.5);
    for (let i = -1; i <= 1; i++) {
        const slat = makeMesh(`grille_slat_${i + 2}`, slatGeo, matDarkIron);
        slat.position.set(0, L.groundClearance + 0.44 * S + i * 0.075 * S, L.length * 0.5 + 0.01 * S);
        chassisPivot.add(slat);
    }
    slatGeo.dispose();

    // Headlights, Taillights & Clearance Markers
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.46 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.18 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, hlY, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.11 * S, 0.026 * S, 0.01 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.72 * S, hlY, L.length * 0.5 + 0.018 * S);
        const marker = makeMesh(`front_amber_marker_${tag}`, makeRoundedBox(0.14 * S, 0.05 * S, 0.024 * S, 0.008 * S, 1, 2.5), matAmber, false);
        marker.position.set(sgn * 0.86 * S, hlY + 0.14 * S, L.length * 0.5 + 0.01 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.16 * S, 0.38 * S, 0.07 * S, 0.02 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.90 * S, L.groundClearance + 0.48 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.10 * S, 0.30 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.90 * S, L.groundClearance + 0.48 * S, -L.length * 0.5 - 0.016 * S);

        chassisPivot.add(hlBezel, hlLens, marker, tlBezel, tlLens);
    }

    // Twin Heavy Exhaust Pipes
    const exhaustGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.02 * S], [0.048 * S, 0.18 * S], [0.036 * S, 0.18 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_pipe_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matSteel);
        pipe.position.set(sgn * 0.64 * S, L.groundClearance + 0.04 * S, -L.length * 0.5 - 0.10 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    // Structure Knob: Heavy Tactical Kit (Front Ram Bull-Bar, Roof Turret Hatch, Strobe Lightbar, Eave Grab Rails)
    if (L.hasTacticalKit) {
        // Front Battering Ram Bull-Bar
        const ramZ = L.length * 0.5 + 0.22 * S;
        const ramMain = makeMesh('ram_bumper_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.72, 0.12 * S, 0.10 * S, 0.016 * S, 2, 2.5)), matDarkIron);
        ramMain.position.set(0, L.groundClearance + 0.42 * S, ramZ);
        const ramUpper = makeMesh('ram_bumper_top_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.64, 0.065 * S, 0.075 * S, 0.014 * S, 2, 2.5)), matDarkIron);
        ramUpper.position.set(0, L.groundClearance + 0.68 * S, ramZ - 0.03 * S);
        const winchDrum = makeMesh('front_winch_drum', makeRoundedBox(0.32 * S, 0.14 * S, 0.14 * S, 0.025 * S, 2, 2.5), matSteel);
        winchDrum.position.set(0, L.groundClearance + 0.26 * S, L.length * 0.5 + 0.12 * S);
        chassisPivot.add(ramMain, ramUpper, winchDrum);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`ram_upright_${tag}`, [sgn * 0.44 * S, L.groundClearance + 0.16 * S, L.length * 0.5 + 0.06 * S], [sgn * 0.44 * S, L.groundClearance + 0.70 * S, ramZ - 0.02 * S], 0.036 * S, matDarkIron, { parent: chassisPivot });
            makeStrutBetween(`ram_wing_${tag}`, [sgn * 0.44 * S, L.groundClearance + 0.42 * S, ramZ], [sgn * 0.88 * S, L.groundClearance + 0.44 * S, L.length * 0.5 + 0.08 * S], 0.028 * S, matDarkIron, { parent: chassisPivot });
            const shackle = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.06 * S, 0.10 * S, 0.08 * S, 0.015 * S, 1, 2.5), matSteel);
            shackle.position.set(sgn * 0.58 * S, L.groundClearance + 0.16 * S, L.length * 0.5 + 0.16 * S);
            chassisPivot.add(shackle);
        }

        // Roof Armored Strobe Lightbar (Red/Blue Dual Pod + Aluminum Cage)
        const barZ = L.doorFrontZ - 0.42 * S;
        const barBase = makeMesh('roof_lightbar_base', bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.055 * S, 0.26 * S, 0.014 * S, 2, 2.5)), matDarkIron);
        barBase.position.set(0, L.roofY + 0.055 * S, barZ);
        const barCenter = makeMesh('roof_lightbar_center', makeRoundedBox(0.28 * S, 0.11 * S, 0.24 * S, 0.016 * S, 2, 2.5), matArmor);
        barCenter.position.set(0, L.roofY + 0.12 * S, barZ);
        const podL = makeMesh('roof_strobe_l', makeRoundedBox(0.48 * S, 0.10 * S, 0.21 * S, 0.018 * S, 2, 2.6), matStrobeB, false);
        podL.position.set(0.40 * S, L.roofY + 0.12 * S, barZ);
        const podR = makeMesh('roof_strobe_r', makeRoundedBox(0.48 * S, 0.10 * S, 0.21 * S, 0.018 * S, 2, 2.6), matStrobeR, false);
        podR.position.set(-0.40 * S, L.roofY + 0.12 * S, barZ);
        chassisPivot.add(barBase, barCenter, podL, podR);

        // Armored Roof Observation / Turret Hatch (Articulated roof_hatch_pivot)
        const hatchZ = bayMidZ + 0.26 * S;
        const hatchRingGeo = makeLatheProfile([[0.32 * S, 0], [0.42 * S, 0], [0.42 * S, 0.11 * S], [0.32 * S, 0.11 * S]], 16);
        const hatchRing = makeMesh('roof_hatch_collar', hatchRingGeo, matArmor);
        hatchRing.position.set(0, L.roofY + 0.02 * S, hatchZ);
        chassisPivot.add(hatchRing);
        hatchRingGeo.dispose();

        const hatchPivot = markNamedPart(mountPivotAtLocal('roof_hatch_pivot', chassisPivot, [0, L.roofY + 0.13 * S, hatchZ - 0.40 * S], {
            role: 'hatch_lid', axes: ['x'], limitsDeg: { x: [-95, 0] }
        }));
        const hatchHost = makeOffsetGroup(hatchPivot, 'roof_hatch_offset', { rot: [-openAmount * 1.15, 0, 0] });
        const hatchLidGeo = makeLatheProfile([[0, 0], [0.40 * S, 0], [0.40 * S, 0.055 * S], [0.35 * S, 0.075 * S], [0, 0.075 * S]], 16);
        const hatchLid = makeMesh('roof_hatch_lid', hatchLidGeo, matBody);
        hatchLid.position.set(0, 0, 0.40 * S);
        const hatchHandle = makeMesh('roof_hatch_handle', makeRoundedBox(0.18 * S, 0.03 * S, 0.04 * S, 0.008 * S, 1, 2.5), matSteel);
        hatchHandle.position.set(0, 0.09 * S, 0.64 * S);
        hatchHost.add(hatchLid, hatchHandle);
        hatchLidGeo.dispose();

        // Tactical Roof Eave Grab Rails (Left & Right)
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * (L.roofHalfW - 0.03 * S);
            makeStrutBetween(`roof_grab_rail_${tag}`, [rx, L.roofY + 0.08 * S, L.doorRearZ - 0.12 * S], [rx, L.roofY + 0.08 * S, L.rearTopZ + 0.18 * S], 0.022 * S, matDarkIron, { parent: chassisPivot });
            for (const sz of [L.doorRearZ - 0.16 * S, bayMidZ, L.rearTopZ + 0.22 * S]) {
                makeStrutBetween(`roof_rail_post_${tag}_${Math.round(sz * 100)}`, [rx, L.roofY + 0.01 * S, sz], [rx, L.roofY + 0.08 * S, sz], 0.018 * S, matDarkIron, { parent: chassisPivot });
            }
        }

        // Offset Tactical Comms Whip Antenna on Rear-Left Roof (+X)
        const antBase = makeMesh('comms_antenna_base', makeRoundedBox(0.10 * S, 0.06 * S, 0.10 * S, 0.014 * S, 1, 2.5), matDarkIron);
        antBase.position.set(L.roofHalfW - 0.20 * S, L.roofY + 0.05 * S, L.rearTopZ + 0.26 * S);
        chassisPivot.add(antBase);
        makeStrutBetween('comms_whip_antenna', [L.roofHalfW - 0.20 * S, L.roofY + 0.06 * S, L.rearTopZ + 0.26 * S], [L.roofHalfW - 0.22 * S, L.roofY + 0.72 * S, L.rearTopZ + 0.18 * S], [0.012 * S, 0.005 * S], matSteel, { parent: chassisPivot });
    } else {
        // Low-profile unmarked shark-fin antenna centered at X = 0
        const finGeo = makeBeveledExtrude([[0, 0], [0.22 * S, 0], [0.04 * S, 0.11 * S], [0, 0.08 * S]], 0.045 * S, 0.008 * S, { axis: 'x' });
        const fin = makeMesh('roof_shark_fin', finGeo, matArmor);
        fin.position.set(0, L.roofY + 0.03 * S, L.rearTopZ + 0.28 * S);
        chassisPivot.add(fin);
        finGeo.dispose();
    }

    // Roof Unit Identification Decal (aft of hatch/lightbar; +V = -Z aft on face '+y')
    mountSurfaceDecal('decal_swat_roof_id', gh.roofMesh, decalRoofMat, [1.10 * S, 0.54 * S], {
        face: '+y', surfaceOffset: 0.005, offsetUV: [0, 0.92 * S], conformToSurface: 'auto'
    });

    // Heavy-Duty Armored Fender Flares & 4 Tactical Wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.064 * S, 0.048 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.055 * S, matDarkIron, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matArmor);
            flare.position.set(sgn * (L.width * 0.5 + 0.016 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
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

    // Standard Sockets & Analytical Vehicle Collider
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.groundClearance + 0.42 * S, L.doorFrontZ - 0.54 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0.56 * S, L.groundClearance + 0.50 * S, bayMidZ + 0.28 * S], [0, -Math.PI * 0.5, 0], { accepts: ['character_driver', 'character_rider'] });
    addSocket('passenger_seat_2', chassisPivot, [-0.56 * S, L.groundClearance + 0.50 * S, bayMidZ + 0.28 * S], [0, Math.PI * 0.5, 0], { accepts: ['character_driver', 'character_rider'] });
    addSocket('pintle_mount', chassisPivot, [0, L.roofY + (L.hasTacticalKit ? 0.14 : 0.05) * S, bayMidZ + 0.26 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_swat_van_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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