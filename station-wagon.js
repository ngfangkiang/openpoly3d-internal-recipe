// Asset: station_wagon | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Classic Estate Station Wagon — long-roof 3-window greenhouse, woodgrain trim, roof rack & touring luggage, articulated front doors & steerable wheels.
export const meta = {
    id: 'station_wagon',
    name: 'Classic Station Wagon',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'roof_cargo'],
    sceneTags: ['vehicle', 'car', 'station_wagon', 'estate', 'family_car', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forest_woodie', options: ['forest_woodie', 'coastal_cream', 'midnight_tourer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.26, min: 3.94, max: 4.58, step: 0.16 },
        hasRoofRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Forest Woodie Estate',
            values: { colorway: 'forest_woodie', accentColor: '', chassisLength: 4.26, hasRoofRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Coastal',
            values: { colorway: 'coastal_cream', accentColor: '', chassisLength: 3.94, hasRoofRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Roadtrip Open',
            values: { colorway: 'forest_woodie', accentColor: '', chassisLength: 4.58, hasRoofRack: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Midnight Tourer Night',
            values: { colorway: 'midnight_tourer', accentColor: '#00E5FF', chassisLength: 4.10, hasRoofRack: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Slick Estate Open',
            values: { colorway: 'coastal_cream', accentColor: '#FF9E2C', chassisLength: 4.42, hasRoofRack: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['city_asphalt_road', 'camping_tent_kit', 'suburban_garage_house', 'vinyl_roadtrip_driver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forest_woodie', 'coastal_cream', 'midnight_tourer'], 'forest_woodie');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.94, 4.58, 4.26);
    const hasRoofRack = options.hasRoofRack !== undefined ? Boolean(options.hasRoofRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofRack, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        forest_woodie: {
            body: '#2E6F40', wood: '#9C6B3F', trim: '#2A2F38', rim: '#C8D2DC',
            caliper: '#D4A24C', luggage: '#6E4726', blanket: '#C93B4B', light: '#FFF0C2'
        },
        coastal_cream: {
            body: '#E8DEC8', wood: '#B47B46', trim: '#343B46', rim: '#D4DCE4',
            caliper: '#2F6FD6', luggage: '#5A3A22', blanket: '#2F6FD6', light: '#FFF2CC'
        },
        midnight_tourer: {
            body: '#2B3648', wood: '#4A525E', trim: '#1E222A', rim: '#B8C4D0',
            caliper: '#C93B4B', luggage: '#3A414A', blanket: '#3B8C5A', light: '#D8F3FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.forest_woodie;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.92 * S,
        groundClearance: 0.22 * S,
        beltlineY: 0.90 * S,
        roofY: 1.62 * S,
        rWheel: 0.39 * S,
        tireW: 0.29 * S,
        frontAxleZ: chassisLength * 0.315 * S,
        rearAxleZ: -chassisLength * 0.305 * S,
        trackHalfW: 0.84 * S,
        doorFrontZ: chassisLength * 0.165 * S,
        doorRearZ: -0.22 * S,
        frontTopZ: chassisLength * 0.165 * S - 0.38 * S,
        rearBotZ: -chassisLength * 0.455 * S,
        rearTopZ: -chassisLength * 0.388 * S,
        cabinHalfW: 1.92 * 0.45 * S,
        roofHalfW: 1.92 * 0.375 * S,
        hasRoofRack
    });

    const matBody = makeMat('mat_wagon_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.22,
        metalness: 0.14, hdrClearcoat: 0.82
    });
    const matWood = makeMat('mat_wagon_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.04, microKind: 'wood'
    });
    const matTrim = makeMat('mat_wagon_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.05, microKind: 'rubber'
    });
    const matTire = makeMat('mat_wagon_tire', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_wagon_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_wagon_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_wagon_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_wagon_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_wagon_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matLuggage = makeMat('mat_wagon_luggage', 'cloth_accent', {
        color: pal.luggage, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matBlanket = makeMat('mat_wagon_blanket', 'cloth_accent', {
        color: pal.blanket, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_wagon_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_wagon_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAmber = makeMat('mat_wagon_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_wagon_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matPlateDecal = makeCanvasDecal('decal_wagon_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F6F4EC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#253549';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2E6F40';
        ctx.fillRect(16, 16, w - 32, 34);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ESTATE TOURING', w * 0.5, 40, w - 48);
        ctx.fillStyle = '#1E2530';
        ctx.font = 'bold 74px monospace';
        ctx.fillText('WGN 1988', w * 0.5, 124, w - 56);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.10 });

    const matBadgeDecal = makeCanvasDecal('decal_wagon_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252A34';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('W', w * 0.5, h * 0.63, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forest_woodie;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_wagon_body) matByName.mat_wagon_body.color.set(p.body);
        if (matByName.mat_wagon_wood) matByName.mat_wagon_wood.color.set(p.wood);
        if (matByName.mat_wagon_trim) matByName.mat_wagon_trim.color.set(p.trim);
        if (matByName.mat_wagon_rim) matByName.mat_wagon_rim.color.set(p.rim);
        if (matByName.mat_wagon_caliper) matByName.mat_wagon_caliper.color.set(p.caliper);
        if (matByName.mat_wagon_luggage) matByName.mat_wagon_luggage.color.set(p.luggage);
        if (matByName.mat_wagon_blanket) matByName.mat_wagon_blanket.color.set(p.blanket);
        if (matByName.mat_wagon_headlight) {
            matByName.mat_wagon_headlight.color.set(lx);
            setDayEmissive(matByName.mat_wagon_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_wagon_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.13 * S, trunkSlopeDrop: 0.03 * S,
        hoodLength: L.length * 0.27, trunkLength: L.length * 0.11,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('wagon_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    // Front bumper, chrome bar, recessed slatted grille, front plate & tow hook
    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.16 * S, 0.22 * S, 0.024 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.09 * S, L.length * 0.5 - 0.02 * S);
    const frontChromeBar = makeMesh('front_bumper_chrome', makeRoundedBox(L.width * 0.96, 0.034 * S, 0.04 * S, 0.008 * S, 1, 2.6), matChrome);
    frontChromeBar.position.set(0, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.075 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.54, 0.23 * S, 0.08 * S, 0.022 * S, 0.042 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.34 * S, L.length * 0.5 - 0.015 * S);
    const frontPlateBase = makeMesh('front_plate_base', makeRoundedBox(0.38 * S, 0.12 * S, 0.022 * S, 0.005 * S, 1, 2.6), matTrim);
    frontPlateBase.position.set(0, L.groundClearance + 0.10 * S, L.length * 0.5 + 0.092 * S);
    const frontCrestBase = makeMesh('front_crest_base', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.018 * S], [0, 0.018 * S]], 12), matChrome);
    frontCrestBase.rotation.x = Math.PI * 0.5;
    frontCrestBase.position.set(0, L.groundClearance + 0.34 * S, L.length * 0.5 + 0.022 * S);
    const frontTowHook = makeMesh('front_tow_hook', makeRoundedBox(0.06 * S, 0.032 * S, 0.07 * S, 0.008 * S, 1, 2.4), matBrass);
    frontTowHook.position.set(-0.46 * S, L.groundClearance + 0.025 * S, L.length * 0.5 + 0.065 * S);
    chassisPivot.add(frontBumper, frontChromeBar, frontGrille, frontPlateBase, frontCrestBase, frontTowHook);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.width * 0.48, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.6), matChrome);
        slat.position.set(0, L.groundClearance + (0.28 + i * 0.06) * S, L.length * 0.5 + 0.004 * S);
        chassisPivot.add(slat);
    }

    // Hood crease & front wipers
    const hoodCrease = makeMesh('hood_power_crease', makeRoundedBox(0.56 * S, 0.026 * S, L.length * 0.21, 0.010 * S, 2, 2.5), matBody);
    hoodCrease.position.set(0, L.beltlineY - 0.06 * S, L.doorFrontZ + L.length * 0.14);
    hoodCrease.rotation.x = 0.095;
    chassisPivot.add(hoodCrease);
    for (const [idx, wx] of [-0.26 * S, 0.22 * S].entries()) {
        const wiper = makeMesh(`front_wiper_${idx}`, makeRoundedBox(0.42 * S, 0.016 * S, 0.020 * S, 0.004 * S, 1, 2.6), matTrim);
        wiper.position.set(wx, L.beltlineY + 0.025 * S, L.doorFrontZ + 0.03 * S);
        wiper.rotation.z = 0.08;
        chassisPivot.add(wiper);
    }

    // Rear step bumper, chrome strip, tailgate handle bar, rear wiper & exhaust tips
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.17 * S, 0.22 * S, 0.024 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.095 * S, -L.length * 0.5 + 0.02 * S);
    const rearStepPad = makeMesh('rear_step_pad', makeRoundedBox(L.width * 0.74, 0.022 * S, 0.12 * S, 0.006 * S, 1, 2.6), matChrome);
    rearStepPad.position.set(0, L.groundClearance + 0.182 * S, -L.length * 0.5 - 0.02 * S);
    const tailgateHandle = makeMesh('tailgate_handle_bar', makeRoundedBox(0.46 * S, 0.044 * S, 0.045 * S, 0.010 * S, 1, 2.6), matChrome);
    tailgateHandle.position.set(0, L.beltlineY - 0.13 * S, -L.length * 0.5 - 0.015 * S);
    const rearPlateBase = makeMesh('rear_plate_base', makeRoundedBox(0.38 * S, 0.12 * S, 0.022 * S, 0.005 * S, 1, 2.6), matTrim);
    rearPlateBase.position.set(0, L.beltlineY - 0.26 * S, -L.length * 0.5 - 0.012 * S);
    const rearWiper = makeMesh('rear_tailgate_wiper', makeRoundedBox(0.34 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.6), matTrim);
    rearWiper.position.set(-0.14 * S, L.beltlineY + 0.045 * S, L.rearBotZ - 0.025 * S);
    rearWiper.rotation.z = -0.14;
    chassisPivot.add(rearBumper, rearStepPad, tailgateHandle, rearPlateBase, rearWiper);

    const exhaustGeo = makeLatheProfile([
        [0, 0.01 * S], [0.036 * S, 0.01 * S], [0.042 * S, 0.03 * S],
        [0.042 * S, 0.16 * S], [0.032 * S, 0.16 * S], [0.028 * S, 0.11 * S], [0, 0.11 * S]
    ], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.56 * S, L.groundClearance + 0.04 * S, -L.length * 0.5 - 0.05 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    // Long Estate Greenhouse + C-Pillars for classic 3-window station wagon profile
    const gh = buildVehicleGreenhouse('wagon_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.cabinHalfW, roofHalfW: L.roofHalfW,
        frontBotZ: L.doorFrontZ, frontTopZ: L.frontTopZ,
        rearBotZ: L.rearBotZ, rearTopZ: L.rearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    const zC = -L.length * 0.24;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`c_pillar_${tag}`, [sgn * L.cabinHalfW, L.beltlineY - 0.02 * S, zC], [sgn * L.roofHalfW, L.roofY - 0.02 * S, zC - 0.04 * S], 0.042 * S, matBody, { parent: chassisPivot });
    }

    // Articulated Front Doors + Side Mirrors + Door Woodgrain Trim
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });

        const doorSpan = L.doorFrontZ - L.doorRearZ;
        const doorWood = makeMesh(`door_wood_panel_${side}`, makeRoundedBox(0.018 * S, 0.24 * S, doorSpan * 0.88, 0.006 * S, 1, 2.6), matWood);
        doorWood.position.set(sgn * 0.008 * S, L.beltlineY - 0.24 * S, -doorSpan * 0.5);
        const doorChrome = makeMesh(`door_chrome_strip_${side}`, makeRoundedBox(0.022 * S, 0.024 * S, doorSpan * 0.90, 0.005 * S, 1, 2.6), matChrome);
        doorChrome.position.set(sgn * 0.010 * S, L.beltlineY - 0.11 * S, -doorSpan * 0.5);
        door.doorHost.add(doorWood, doorChrome);
    }

    // Rear Side Woodgrain Panel (strictly clear of rear wheel arch) + Upper Chrome Beltline + Rocker Sills + Fuel Cap
    const rearDoorMidZ = (L.doorRearZ + (L.rearAxleZ + L.rWheel + 0.09 * S)) * 0.5;
    const rearDoorSpan = Math.max(0.24 * S, L.doorRearZ - (L.rearAxleZ + L.rWheel + 0.09 * S) - 0.04 * S);
    const upperMoldingSpan = L.doorRearZ - (-L.length * 0.47);
    const upperMoldingMidZ = (L.doorRearZ + (-L.length * 0.47)) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rearWood = makeMesh(`rear_wood_panel_${tag}`, makeRoundedBox(0.020 * S, 0.24 * S, rearDoorSpan, 0.006 * S, 1, 2.6), matWood);
        rearWood.position.set(sgn * (L.width * 0.5 + 0.006 * S), L.beltlineY - 0.24 * S, rearDoorMidZ);
        const upperTrim = makeMesh(`rear_chrome_belt_${tag}`, makeRoundedBox(0.022 * S, 0.026 * S, upperMoldingSpan, 0.005 * S, 1, 2.6), matChrome);
        upperTrim.position.set(sgn * (L.width * 0.5 + 0.008 * S), L.beltlineY - 0.045 * S, upperMoldingMidZ);
        const rocker = makeMesh(`rocker_sill_${tag}`, makeRoundedBox(0.06 * S, 0.09 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.25, 0.012 * S, 1, 2.5), matTrim);
        rocker.position.set(sgn * (L.width * 0.5 - 0.005 * S), L.groundClearance + 0.05 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5);
        chassisPivot.add(rearWood, upperTrim, rocker);
    }
    const fuelCap = makeMesh('fuel_filler_cap', makeRoundedBox(0.016 * S, 0.11 * S, 0.13 * S, 0.005 * S, 1, 2.6), matBody);
    fuelCap.position.set(-(L.width * 0.5 + 0.008 * S), L.beltlineY - 0.14 * S, L.rearAxleZ - 0.50 * S);
    chassisPivot.add(fuelCap);

    // Cabin Interior + Rear Bench Seat & Cargo Deck
    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim });

    const rearBenchCushion = makeMesh('rear_bench_cushion', makeRoundedBox(L.cabinHalfW * 1.48, 0.14 * S, 0.44 * S, 0.03 * S, 1, 2.4), matBlanket);
    rearBenchCushion.position.set(0, L.groundClearance + 0.30 * S, -0.58 * S);
    const rearBenchBack = makeMesh('rear_bench_backrest', makeRoundedBox(L.cabinHalfW * 1.48, 0.42 * S, 0.14 * S, 0.03 * S, 1, 2.4), matBlanket);
    rearBenchBack.position.set(0, L.groundClearance + 0.56 * S, -0.78 * S);
    rearBenchBack.rotation.x = -0.16;
    const cargoMat = makeMesh('cargo_floor_mat', makeRoundedBox(L.cabinHalfW * 1.44, 0.04 * S, 0.86 * S, 0.008 * S, 1, 2.6), matTrim);
    cargoMat.position.set(0, L.groundClearance + 0.24 * S, -1.30 * S);
    chassisPivot.add(rearBenchCushion, rearBenchBack, cargoMat);

    // Headlights, Amber Corner Indicators & Tall Estate Taillights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.22 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.16 * S, 0.08 * S, 0.020 * S, 0.036 * S, 0.007 * S), matChrome);
        hlBezel.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 - 0.015 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.105 * S, 0.024 * S, 0.008 * S, 1, 2.8), matHeadlight, false);
        hlLens.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 + 0.015 * S);
        const cornerLamp = makeMesh(`corner_indicator_${tag}`, makeRoundedBox(0.09 * S, 0.12 * S, 0.07 * S, 0.010 * S, 1, 2.6), matAmber, false);
        cornerLamp.position.set(sgn * 0.85 * S, hlY, L.length * 0.5 - 0.035 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.18 * S, 0.30 * S, 0.07 * S, 0.018 * S, 0.030 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.78 * S, L.beltlineY - 0.22 * S, -L.length * 0.5 + 0.014 * S);
        const tlRed = makeMesh(`taillight_red_${tag}`, makeRoundedBox(0.125 * S, 0.17 * S, 0.024 * S, 0.006 * S, 1, 2.8), matTailLight, false);
        tlRed.position.set(sgn * 0.78 * S, L.beltlineY - 0.18 * S, -L.length * 0.5 - 0.016 * S);
        const tlAmber = makeMesh(`taillight_amber_${tag}`, makeRoundedBox(0.125 * S, 0.065 * S, 0.024 * S, 0.006 * S, 1, 2.8), matAmber, false);
        tlAmber.position.set(sgn * 0.78 * S, L.beltlineY - 0.30 * S, -L.length * 0.5 - 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, cornerLamp, tlBezel, tlRed, tlAmber);
    }

    // Roof Shark-Fin Antenna (centered at X=0, aft) + Optional Roof Rack & Asymmetric Touring Luggage
    const antenna = makeMesh('roof_antenna', makeRoundedBox(0.036 * S, 0.085 * S, 0.14 * S, 0.010 * S, 1, 2.4, 0.45), matTrim);
    antenna.position.set(0, L.roofY + 0.032 * S, L.rearTopZ + 0.12 * S);
    chassisPivot.add(antenna);

    if (L.hasRoofRack) {
        const railStartZ = L.frontTopZ - 0.16 * S;
        const railEndZ = L.rearTopZ + 0.24 * S;
        const railLen = railStartZ - railEndZ;
        const railMidZ = (railStartZ + railEndZ) * 0.5;
        const railX = L.roofHalfW * 0.84;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rail = makeMesh(`roof_rail_${tag}`, makeRoundedBox(0.044 * S, 0.038 * S, railLen, 0.010 * S, 1, 2.6), matChrome);
            rail.position.set(sgn * railX, L.roofY + 0.085 * S, railMidZ);
            chassisPivot.add(rail);
            for (const [fIdx, fz] of [railStartZ - 0.08 * S, railMidZ, railEndZ + 0.08 * S].entries()) {
                const foot = makeMesh(`roof_rail_foot_${tag}_${fIdx}`, makeRoundedBox(0.048 * S, 0.095 * S, 0.075 * S, 0.008 * S, 1, 2.5), matTrim);
                foot.position.set(sgn * railX, L.roofY + 0.035 * S, fz);
                chassisPivot.add(foot);
            }
        }
        for (const [cIdx, cz] of [railMidZ + railLen * 0.26, railMidZ - railLen * 0.26].entries()) {
            const bar = makeMesh(`roof_crossbar_${cIdx}`, makeRoundedBox(railX * 2.04, 0.028 * S, 0.055 * S, 0.006 * S, 1, 2.6), matTrim);
            bar.position.set(0, L.roofY + 0.088 * S, cz);
            chassisPivot.add(bar);
        }

        // Asymmetric Vintage Suitcase (+X) + Rolled Picnic Blanket (-X)
        const suitcase = makeMesh('roof_suitcase', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.22 * S, 0.78 * S, 0.030 * S, 2, 2.4)), matLuggage);
        suitcase.position.set(0.18 * S, L.roofY + 0.205 * S, railMidZ + 0.04 * S);
        suitcase.rotation.y = (rand() - 0.5) * 0.08;
        chassisPivot.add(suitcase);
        for (const [sIdx, sz] of [-0.22 * S, 0.22 * S].entries()) {
            const strap = makeMesh(`suitcase_strap_${sIdx}`, makeRoundedBox(0.56 * S, 0.235 * S, 0.048 * S, 0.008 * S, 1, 2.6), matBrass);
            strap.position.set(0, 0, sz);
            suitcase.add(strap);
        }

        const rollGeo = makeLatheProfile([
            [0, -0.36 * S], [0.105 * S, -0.36 * S], [0.112 * S, -0.30 * S],
            [0.112 * S, 0.30 * S], [0.105 * S, 0.36 * S], [0, 0.36 * S]
        ], 12);
        rollGeo.rotateX(Math.PI * 0.5);
        const blanketRoll = makeMesh('roof_blanket_roll', rollGeo, matBlanket);
        blanketRoll.position.set(-0.30 * S, L.roofY + 0.195 * S, railMidZ - 0.02 * S);
        blanketRoll.rotation.y = 0.05;
        chassisPivot.add(blanketRoll);
        rollGeo.dispose();
    }

    // Mount 512px License Plate & Crest Decals
    mountSurfaceDecal('decal_front_plate', frontPlateBase, matPlateDecal, [0.35 * S, 0.108 * S], { face: '+z', surfaceOffset: 0.0045 });
    mountSurfaceDecal('decal_rear_plate', rearPlateBase, matPlateDecal, [0.35 * S, 0.108 * S], { face: '-z', surfaceOffset: 0.0045 });
    mountSurfaceDecal('decal_front_crest', frontCrestBase, matBadgeDecal, [0.092 * S, 0.092 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });

    // Fender Flares, Mudflaps, Axles & Steerable/Rolling Wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.036 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.010 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            if (!canSteer) {
                const mudflap = makeMesh(`rear_mudflap_${side}`, makeRoundedBox(0.24 * S, 0.16 * S, 0.022 * S, 0.005 * S, 1, 2.6), matTrim);
                mudflap.position.set(sgn * (L.trackHalfW - 0.02 * S), L.groundClearance + 0.02 * S, zPos - L.rWheel - 0.06 * S);
                chassisPivot.add(mudflap);
            }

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
    addSocket('roof_mount', chassisPivot, [0, L.hasRoofRack ? L.roofY + 0.12 * S : L.roofY + 0.01 * S, -0.42 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addAutoCollider(chassisPivot, { name: 'col_station_wagon', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}