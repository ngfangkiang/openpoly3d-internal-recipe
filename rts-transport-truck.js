// Asset: rts_transport_truck | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tactical 6x6 / 4x4 RTS troop & logistics transport truck with articulated doors, tailgate ramp, and swappable cargo covers.
// Rig: wheeled_vehicle | Single-root chassis_pivot | Zero-clip wheel wells, radial AO, 512px faction liveries.

export const meta = {
    id: 'rts_transport_truck',
    name: 'RTS Transport Truck',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'cargo_transport'],
    sceneTags: ['rts', 'military', 'transport', 'truck', 'vehicle', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_vanguard', options: ['olive_vanguard', 'desert_sandstorm', 'arctic_logistics'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 2.70, min: 2.20, max: 3.20, step: 0.25 },
        cargoCover: { type: 'select', group: 'structure', default: 'tarp_hoops', options: ['open_bed', 'tarp_hoops', 'armored_canopy'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: '6x6 Vanguard Tarp',
            values: { colorway: 'olive_vanguard', accentColor: '', bedLength: 2.70, cargoCover: 'tarp_hoops', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: '4x4 Desert Utility',
            values: { colorway: 'desert_sandstorm', accentColor: '', bedLength: 2.20, cargoCover: 'open_bed', openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Armored Convoy',
            values: { colorway: 'olive_vanguard', accentColor: '', bedLength: 3.20, cargoCover: 'armored_canopy', openAmount: 0.85, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Arctic Night Ops',
            values: { colorway: 'arctic_logistics', accentColor: '#00E5FF', bedLength: 2.70, cargoCover: 'armored_canopy', openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Troop Hauler',
            values: { colorway: 'desert_sandstorm', accentColor: '#FF9E2C', bedLength: 2.95, cargoCover: 'open_bed', openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_scout_buggy', 'rts_supply_crate', 'rts_radar_truck', 'rts_barricade_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_vanguard', 'desert_sandstorm', 'arctic_logistics'], 'olive_vanguard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 2.20, 3.20, 2.70);
    const cargoCover = pick(options.cargoCover, ['open_bed', 'tarp_hoops', 'armored_canopy'], 'tarp_hoops');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, cargoCover, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_vanguard: {
            body: '#4F5D46', tarp: '#7A7459', trim: '#2A2F35', rim: '#5A6254',
            wood: '#8C6239', faction: '#D99B26', light: '#FFF0C2', code: 'TR-06'
        },
        desert_sandstorm: {
            body: '#C6A87C', tarp: '#9E8562', trim: '#343230', rim: '#8C7A5F',
            wood: '#7A5430', faction: '#C94A38', light: '#FF9E2C', code: 'DS-14'
        },
        arctic_logistics: {
            body: '#D8E2EA', tarp: '#7D8B99', trim: '#252C36', rim: '#8C99A6',
            wood: '#6E5540', faction: '#2F6FD6', light: '#00E5FF', code: 'AR-09'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_vanguard;
    const factionHex = resolveHex(accentColor, pal.faction);
    const lightHex = resolveHex(accentColor, pal.light);

    const hasTandem = bedLength >= 2.55;
    const cabLengthVal = 2.42;
    const totalLengthVal = cabLengthVal + bedLength;
    const halfLVal = totalLengthVal * 0.5;
    const frontAxleZVal = halfLVal - 0.76;
    const doorFrontZVal = halfLVal - 1.30;
    const doorRearZVal = halfLVal - 2.28;
    const cabRearZVal = halfLVal - cabLengthVal;
    const rearAxle2ZVal = hasTandem ? -halfLVal + 0.74 : -halfLVal + 0.92;
    const rearAxle1ZVal = rearAxle2ZVal + 1.08;

    const L = strictLayout({
        S,
        hasTandem: hasTandem ? 1 : 0,
        length: totalLengthVal * S,
        halfL: halfLVal * S,
        width: 2.12 * S,
        halfW: 1.06 * S,
        groundClearance: 0.34 * S,
        beltlineY: 1.12 * S,
        roofY: 1.94 * S,
        rWheel: 0.45 * S,
        tireW: 0.33 * S,
        trackHalfW: 0.90 * S,
        frontAxleZ: frontAxleZVal * S,
        rearAxle1Z: rearAxle1ZVal * S,
        rearAxle2Z: rearAxle2ZVal * S,
        doorFrontZ: doorFrontZVal * S,
        doorRearZ: doorRearZVal * S,
        doorBotY: 0.68 * S,
        cabRearZ: cabRearZVal * S,
        bedFrontZ: (cabRearZVal - 0.08) * S,
        bedRearZ: (-halfLVal + 0.08) * S,
        bedL: (bedLength - 0.16) * S,
        bedW: 2.04 * S,
        bedSideH: 0.62 * S,
        canopyTopY: 2.38 * S
    });

    const matBody = makeMat('mat_truck_body', 'primary_surface', {
        color: pal.body, roughness: 0.52, metalness: 0.10,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.66, metalness: 0.18, microKind: 'metal'
    });
    const matTarp = makeMat('mat_truck_tarp', 'cloth_accent', {
        color: pal.tarp, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFaction = makeMat('mat_truck_faction', 'cloth_accent', {
        color: factionHex, roughness: 0.44, metalness: 0.08
    });
    const matWood = makeMat('mat_truck_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matSteel = makeMat('mat_truck_steel', 'metal_hardware', {
        color: '#A8B4C0', roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_truck_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#1F2329', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.78, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#6B727D', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2E3B', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E3B', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2E3B', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2E3B', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: factionHex, roughness: 0.14, metalness: 0.06,
        emissive: factionHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: factionHex, dayEmissiveIntensity: 0.35,
        nightEmissive: factionHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const sideDecalMat = makeCanvasDecal('decal_rts_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = factionHex;
        ctx.fillRect(14, h * 0.62, w - 28, h * 0.14);
        ctx.beginPath();
        ctx.moveTo(42, h * 0.48);
        ctx.lineTo(84, h * 0.16);
        ctx.lineTo(126, h * 0.48);
        ctx.lineTo(106, h * 0.48);
        ctx.lineTo(84, h * 0.31);
        ctx.lineTo(62, h * 0.48);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, 152, h * 0.38, w - 180);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.05 });

    const roofDecalMat = makeCanvasDecal('decal_rts_roof', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = factionHex;
        ctx.lineWidth = 18;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 126px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.52, w - 84);
    }, { width: 512, height: 256, roughness: 0.54, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_vanguard;
        const fx = rHex(applied.accentColor, p.faction);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_tarp) matByName.mat_truck_tarp.color.set(p.tarp);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_faction) matByName.mat_truck_faction.color.set(fx);
        if (matByName.mat_truck_headlight) {
            matByName.mat_truck_headlight.color.set(lx);
            setDayEmissive(matByName.mat_truck_headlight, lx, 0.25);
            setNightEmissive(matByName.mat_truck_headlight, lx, 1.55);
        }
        if (matByName.mat_truck_beacon) {
            matByName.mat_truck_beacon.color.set(fx);
            setDayEmissive(matByName.mat_truck_beacon, fx, 0.35);
            setNightEmissive(matByName.mat_truck_beacon, fx, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const axleSpecs = [
        { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW }
    ];
    if (hasTandem) {
        axleSpecs.push({ z: L.rearAxle1Z, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW });
    }
    axleSpecs.push({ z: L.rearAxle2Z, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW });

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.09 * S,
        hoodLength: 1.18 * S,
        trunkSlopeDrop: 0.0,
        trunkLength: 0.10 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: axleSpecs
    });
    chassisPivot.add(markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    // Heavy front tactical bumper, bullbar, winch & armored radiator grille
    const frontBumper = markNamedPart(makeMesh(
        'front_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.24 * S, 0.24 * S, 0.022 * S, 2, 2.4)),
        matTrim
    ));
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, L.halfL + 0.06 * S);
    chassisPivot.add(frontBumper);

    const winchDrumGeo = makeLatheProfile([
        [0, -0.16 * S], [0.09 * S, -0.16 * S], [0.09 * S, -0.13 * S],
        [0.062 * S, -0.12 * S], [0.062 * S, 0.12 * S],
        [0.09 * S, 0.13 * S], [0.09 * S, 0.16 * S], [0, 0.16 * S]
    ], 12);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('front_winch_drum', winchDrumGeo, matSteel);
    winchDrum.position.set(0, L.groundClearance + 0.25 * S, L.halfL + 0.10 * S);
    chassisPivot.add(winchDrum);
    winchDrumGeo.dispose();

    const grille = markNamedPart(makeMesh(
        'front_radiator_grille',
        makeRecessedPanel(L.width * 0.54, 0.38 * S, 0.09 * S, 0.032 * S, 0.048 * S, 0.010 * S),
        matTrim
    ));
    grille.position.set(0, L.groundClearance + 0.48 * S, L.halfL - 0.005 * S);
    chassisPivot.add(grille);

    for (let i = -2; i <= 2; i++) {
        const louver = makeMesh(`grille_slat_${i + 2}`, makeRoundedBox(L.width * 0.46, 0.024 * S, 0.03 * S, 0.005 * S, 1, 2.5), matIron);
        louver.position.set(0, L.groundClearance + (0.48 + i * 0.058) * S, L.halfL + 0.012 * S);
        chassisPivot.add(louver);
    }

    // Bullbar guard frame
    const bullZ = L.halfL + 0.17 * S;
    const bullBotY = L.groundClearance + 0.18 * S;
    const bullTopY = L.groundClearance + 0.68 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bullbar_upright_${tag}`, [sgn * 0.42 * S, bullBotY, bullZ], [sgn * 0.42 * S, bullTopY, bullZ], 0.026 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`bullbar_outer_${tag}`, [sgn * 0.92 * S, bullBotY + 0.06 * S, bullZ - 0.04 * S], [sgn * 0.92 * S, bullTopY - 0.06 * S, bullZ - 0.04 * S], 0.022 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`bullbar_brace_${tag}`, [sgn * 0.42 * S, bullTopY - 0.02 * S, bullZ], [sgn * 0.42 * S, bullTopY - 0.04 * S, L.halfL - 0.04 * S], 0.020 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
        const shackle = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.065 * S, 0.11 * S, 0.09 * S, 0.015 * S, 1, 2.4), matFaction);
        shackle.position.set(sgn * 0.56 * S, L.groundClearance + 0.10 * S, L.halfL + 0.18 * S);
        chassisPivot.add(shackle);
    }
    makeStrutBetween('bullbar_top_rail', [-0.92 * S, bullTopY - 0.06 * S, bullZ - 0.02 * S], [0.92 * S, bullTopY - 0.06 * S, bullZ - 0.02 * S], 0.024 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
    makeStrutBetween('bullbar_mid_rail', [-0.92 * S, bullBotY + 0.24 * S, bullZ - 0.02 * S], [0.92 * S, bullBotY + 0.24 * S, bullZ - 0.02 * S], 0.020 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });

    // Armored hood louver & faction stripe
    const hoodCap = makeMesh('hood_armor_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.58, 0.045 * S, 0.84 * S, 0.014 * S, 2, 2.4)), matTrim);
    hoodCap.position.set(0, L.beltlineY - 0.02 * S, L.doorFrontZ + 0.56 * S);
    hoodCap.rotation.x = 0.07;
    chassisPivot.add(hoodCap);

    // Cab Greenhouse, Openable Doors, Mirrors & Interior
    const gh = buildVehicleGreenhouse('truck_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.46,
        roofHalfW: L.width * 0.42,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.18 * S,
        rearBotZ: L.cabRearZ,
        rearTopZ: L.cabRearZ + 0.06 * S,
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
            bodyHalfW: L.halfW,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass, accent: matFaction });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });

        const stepBar = makeMesh(`boarding_step_${side}`, makeRoundedBox(0.14 * S, 0.045 * S, 0.72 * S, 0.010 * S, 1, 2.4), matIron);
        stepBar.position.set(sgn * (L.halfW + 0.02 * S), L.groundClearance + 0.10 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(stepBar);
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance + 0.24 * S,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S,
        hudColor: lightHex
    }, { trim: matTrim });

    // Cab roof rack, tactical beacon & top-down unit ID decal
    const cabRoofMidZ = (L.doorFrontZ - 0.18 * S + L.cabRearZ + 0.06 * S) * 0.5;
    const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(0.46 * S, 0.055 * S, 0.18 * S, 0.012 * S, 1, 2.4), matTrim);
    beaconBase.position.set(0.32 * S, L.roofY + 0.055 * S, L.doorFrontZ - 0.30 * S);
    const beaconLens = makeMesh('roof_beacon_lens', makeRoundedBox(0.38 * S, 0.075 * S, 0.14 * S, 0.020 * S, 2, 2.5), matBeacon, false);
    beaconLens.position.set(0.32 * S, L.roofY + 0.105 * S, L.doorFrontZ - 0.30 * S);
    chassisPivot.add(beaconBase, beaconLens);

    const roofHatch = makeMesh('cab_roof_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.06 * S, 0.50 * S, 0.016 * S, 2, 2.4)), matTrim);
    roofHatch.position.set(-0.34 * S, L.roofY + 0.05 * S, cabRoofMidZ - 0.05 * S);
    chassisPivot.add(roofHatch);

    mountSurfaceDecal('decal_cab_roof_id', gh.roofMesh, roofDecalMat, [0.76 * S, 0.38 * S], {
        face: '+y', surfaceOffset: 0.006 * S, offsetUV: [0.30 * S, 0.12 * S], conformToSurface: 'auto', parent: chassisPivot
    });

    // Asymmetric hero details: Right-side vertical exhaust stack (-X), Left-side comms whip & jerry can (+X)
    const stackZ = L.cabRearZ - 0.03 * S;
    const stackGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 1.24 * S], [0.044 * S, 1.36 * S], [0, 1.36 * S]
    ], 10);
    const exhaustStack = markNamedPart(makeMesh('exhaust_snorkel_stack', stackGeo, matSteel));
    exhaustStack.position.set(-(L.halfW - 0.04 * S), L.beltlineY - 0.24 * S, stackZ);
    const heatShield = makeMesh('exhaust_heat_shield', makeRoundedBox(0.14 * S, 0.68 * S, 0.14 * S, 0.024 * S, 2, 2.4), matIron);
    heatShield.position.set(-(L.halfW - 0.04 * S), L.beltlineY + 0.34 * S, stackZ);
    chassisPivot.add(exhaustStack, heatShield);
    stackGeo.dispose();

    const antennaMount = makeMesh('comms_antenna_base', makeRoundedBox(0.09 * S, 0.12 * S, 0.09 * S, 0.016 * S, 1, 2.4), matIron);
    antennaMount.position.set(L.halfW - 0.04 * S, L.beltlineY + 0.22 * S, stackZ);
    makeStrutBetween('comms_whip_antenna', [L.halfW - 0.04 * S, L.beltlineY + 0.26 * S, stackZ], [L.halfW - 0.06 * S, L.roofY + 0.72 * S, stackZ - 0.12 * S], [0.014 * S, 0.005 * S], matIron, { embed: 0.02 * S, parent: chassisPivot });
    chassisPivot.add(antennaMount);

    // Under-bed asymmetric equipment: cylindrical fuel tank (-X) & tool locker + jerry can (+X)
    const midUnderZ = hasTandem ? (L.frontAxleZ + L.rearAxle1Z) * 0.5 - 0.12 * S : (L.frontAxleZ + L.rearAxle2Z) * 0.5 - 0.12 * S;
    const tankGeo = makeLatheProfile([
        [0, -0.38 * S], [0.18 * S, -0.38 * S], [0.20 * S, -0.34 * S],
        [0.20 * S, 0.34 * S], [0.18 * S, 0.38 * S], [0, 0.38 * S]
    ], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    const fuelTank = makeMesh('underbed_fuel_tank', tankGeo, matIron);
    fuelTank.position.set(-(L.halfW - 0.18 * S), L.groundClearance + 0.24 * S, midUnderZ);
    chassisPivot.add(fuelTank);
    tankGeo.dispose();

    const toolLocker = makeMesh('underbed_tool_locker', makeRecessedPanel(0.24 * S, 0.36 * S, 0.68 * S, 0.028 * S, 0.03 * S, 0.010 * S, { upAxis: '+x' }), matTrim);
    toolLocker.position.set(L.halfW - 0.14 * S, L.groundClearance + 0.24 * S, midUnderZ);
    const jerryCan = makeMesh('side_jerry_can', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.24 * S, 0.022 * S, 2, 2.4)), matFaction);
    jerryCan.position.set(L.halfW + 0.02 * S, L.beltlineY + 0.20 * S, L.bedFrontZ - 0.22 * S);
    chassisPivot.add(toolLocker, jerryCan);

    // Rear Cargo Bed Assembly
    const bedMidZ = (L.bedFrontZ + L.bedRearZ) * 0.5;
    const bedFloor = markNamedPart(makeMesh(
        'cargo_bed_floor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, 0.11 * S, L.bedL, 0.016 * S, 2, 2.4)),
        matTrim
    ));
    bedFloor.position.set(0, L.beltlineY + 0.055 * S, bedMidZ);
    chassisPivot.add(bedFloor);

    const bedHeadboard = makeMesh('cargo_bed_headboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.04 * S, L.bedSideH + 0.22 * S, 0.10 * S, 0.016 * S, 2, 2.4)), matBody);
    bedHeadboard.position.set(0, L.beltlineY + 0.11 * S + (L.bedSideH + 0.22 * S) * 0.5, L.bedFrontZ - 0.05 * S);
    chassisPivot.add(bedHeadboard);

    const bedSideWallMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sideWall = markNamedPart(makeMesh(
            `cargo_bed_wall_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, L.bedSideH, L.bedL - 0.04 * S, 0.014 * S, 2, 2.4)),
            matBody
        ));
        sideWall.position.set(sgn * (L.bedW * 0.5 - 0.05 * S), L.beltlineY + 0.10 * S + L.bedSideH * 0.5, bedMidZ);
        chassisPivot.add(sideWall);
        bedSideWallMeshes[side] = sideWall;

        // Structural bed side ribs
        const ribCount = 4;
        for (let r = 0; r < ribCount; r++) {
            const zRib = L.bedRearZ + 0.22 * S + (r / (ribCount - 1)) * (L.bedL - 0.44 * S);
            const rib = makeMesh(`bed_rib_${side}_${r}`, makeRoundedBox(0.035 * S, L.bedSideH * 0.88, 0.055 * S, 0.008 * S, 1, 2.4), matTrim);
            rib.position.set(sgn * (L.bedW * 0.5 + 0.008 * S), L.beltlineY + 0.10 * S + L.bedSideH * 0.5, zRib);
            chassisPivot.add(rib);
        }

        // Interior folding troop bench
        const bench = makeMesh(`troop_bench_${side}`, makeRoundedBox(0.32 * S, 0.055 * S, L.bedL - 0.28 * S, 0.010 * S, 1, 2.4), matWood);
        bench.position.set(sgn * (L.bedW * 0.5 - 0.28 * S), L.beltlineY + 0.42 * S, bedMidZ);
        chassisPivot.add(bench);

        // 512px Faction & Unit ID decal on side bed panel
        mountSurfaceDecal(`decal_bed_side_${side}`, sideWall, sideDecalMat, [0.84 * S, 0.42 * S], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.006 * S,
            conformToSurface: 'auto',
            parent: chassisPivot
        });
    }

    // Interior cargo crates strapped in bed center aisle
    const crateA = makeMesh('cargo_crate_front', bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.52 * S, 0.72 * S, 0.022 * S, 2, 2.4)), matWood);
    crateA.position.set(0.06 * S, L.beltlineY + 0.11 * S + 0.26 * S, L.bedFrontZ - 0.56 * S);
    const crateB = makeMesh('cargo_crate_rear', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.44 * S, 0.62 * S, 0.020 * S, 2, 2.4)), matTrim);
    crateB.position.set(-0.08 * S, L.beltlineY + 0.11 * S + 0.22 * S, L.bedRearZ + 0.66 * S);
    const crateLidAccent = makeMesh('cargo_crate_stripe', makeRoundedBox(0.66 * S, 0.06 * S, 0.16 * S, 0.010 * S, 1, 2.4), matFaction);
    crateLidAccent.position.set(-0.08 * S, L.beltlineY + 0.11 * S + 0.45 * S, L.bedRearZ + 0.66 * S);
    chassisPivot.add(crateA, crateB, crateLidAccent);

    // Articulated Rear Tailgate Ramp (tailgate_pivot -> tailgate_offset)
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.beltlineY + 0.08 * S, L.bedRearZ + 0.02 * S], {
        role: 'tailgate_ramp', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [openAmount * (Math.PI * 0.54), 0, 0] });
    const tailgatePanel = markNamedPart(makeMesh(
        'rear_tailgate_panel',
        makeRecessedPanel(L.bedW - 0.16 * S, L.bedSideH, 0.09 * S, 0.045 * S, 0.032 * S, 0.010 * S, { upAxis: '-z' }),
        matBody
    ));
    tailgatePanel.position.set(0, L.bedSideH * 0.5, 0);
    const tailgateStripe = makeMesh('tailgate_faction_bar', makeRoundedBox(L.bedW - 0.34 * S, 0.085 * S, 0.024 * S, 0.008 * S, 1, 2.5), matFaction);
    tailgateStripe.position.set(0, L.bedSideH * 0.72, -0.05 * S);
    tailgateOffset.add(tailgatePanel, tailgateStripe);

    for (const sgn of [-1, 1]) {
        const hinge = makeMesh(`tailgate_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.09 * S, 0.11 * S, 0.014 * S, 1, 2.4), matIron);
        hinge.position.set(sgn * (L.bedW * 0.34), 0.02 * S, -0.02 * S);
        tailgateOffset.add(hinge);
    }

    // Swappable Structure Knob: cargoCover ('open_bed' | 'tarp_hoops' | 'armored_canopy')
    const bedWallTopY = L.beltlineY + 0.10 * S + L.bedSideH;
    const archH = L.canopyTopY - bedWallTopY;
    const hoopHalfW = L.bedW * 0.5 - 0.05 * S;

    if (cargoCover === 'tarp_hoops') {
        const hoopCount = 4;
        for (let h = 0; h < hoopCount; h++) {
            const zH = L.bedRearZ + 0.12 * S + (h / (hoopCount - 1)) * (L.bedL - 0.24 * S);
            const hoopPts = [
                [-hoopHalfW, bedWallTopY - 0.04 * S, zH],
                [-hoopHalfW, bedWallTopY + archH * 0.62, zH],
                [-hoopHalfW * 0.62, L.canopyTopY, zH],
                [0, L.canopyTopY + 0.05 * S, zH],
                [hoopHalfW * 0.62, L.canopyTopY, zH],
                [hoopHalfW, bedWallTopY + archH * 0.62, zH],
                [hoopHalfW, bedWallTopY - 0.04 * S, zH]
            ];
            const hoopGeo = makeTaperedTube(hoopPts, 0.024 * S, 18, 8);
            chassisPivot.add(makeMesh(`tarp_hoop_${h}`, hoopGeo, matIron));
            hoopGeo.dispose();
        }

        // Ribbed canvas tarp shell via multi-station makeLoftSurface along Z
        const tarpProfile = [
            [-hoopHalfW - 0.025 * S, 0],
            [-hoopHalfW - 0.025 * S, archH * 0.64],
            [-hoopHalfW * 0.62, archH + 0.02 * S],
            [0, archH + 0.075 * S],
            [hoopHalfW * 0.62, archH + 0.02 * S],
            [hoopHalfW + 0.025 * S, archH * 0.64],
            [hoopHalfW + 0.025 * S, 0],
            [hoopHalfW - 0.02 * S, 0],
            [hoopHalfW - 0.02 * S, archH * 0.58],
            [hoopHalfW * 0.56, archH - 0.025 * S],
            [0, archH + 0.025 * S],
            [-hoopHalfW * 0.56, archH - 0.025 * S],
            [-hoopHalfW + 0.02 * S, archH * 0.58],
            [-hoopHalfW + 0.02 * S, 0]
        ];
        const tarpPts = [];
        const tarpStations = [];
        const segN = 7;
        for (let i = 0; i < segN; i++) {
            const u = i / (segN - 1);
            const zPos = L.bedRearZ + 0.06 * S + u * (L.bedL - 0.12 * S);
            const sag = (i % 2 === 1) ? 0.96 : 1.015;
            tarpPts.push([0, bedWallTopY - 0.03 * S, zPos]);
            tarpStations.push({ t: u, profile: tarpProfile, scaleX: 1.0, scaleY: sag });
        }
        const tarpGeo = makeLoftSurface(tarpPts, tarpStations, {
            tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
        });
        chassisPivot.add(markNamedPart(makeMesh('cargo_tarp_canopy', tarpGeo, matTarp)));
        tarpGeo.dispose();

        // Rolled rear tarp bundle above tailgate
        const rollGeo = makeLatheProfile([
            [0, -hoopHalfW * 0.88], [0.095 * S, -hoopHalfW * 0.88],
            [0.095 * S, hoopHalfW * 0.88], [0, hoopHalfW * 0.88]
        ], 10);
        rollGeo.rotateZ(Math.PI * 0.5);
        const rearRoll = makeMesh('tarp_rear_roll', rollGeo, matTarp);
        rearRoll.position.set(0, L.canopyTopY - 0.04 * S, L.bedRearZ + 0.08 * S);
        chassisPivot.add(rearRoll);
        rollGeo.dispose();
    } else if (cargoCover === 'armored_canopy') {
        const armorProfile = [
            [-hoopHalfW - 0.02 * S, 0],
            [-hoopHalfW - 0.02 * S, archH * 0.45],
            [-hoopHalfW * 0.78, archH + 0.04 * S],
            [hoopHalfW * 0.78, archH + 0.04 * S],
            [hoopHalfW + 0.02 * S, archH * 0.45],
            [hoopHalfW + 0.02 * S, 0]
        ];
        const armorGeo = makeLoftSurface(
            [[0, bedWallTopY - 0.02 * S, L.bedRearZ + 0.06 * S], [0, bedWallTopY - 0.02 * S, L.bedFrontZ - 0.04 * S]],
            [{ t: 0, profile: armorProfile, scale: 1.0 }, { t: 1, profile: armorProfile, scale: 1.0 }],
            { tubularSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
        );
        chassisPivot.add(markNamedPart(makeMesh('armored_troop_shell', armorGeo, matBody)));
        armorGeo.dispose();

        // Armored side viewport slits & roof comms/AC pod
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            for (const f of [0.28, 0.72]) {
                const zWin = L.bedRearZ + 0.16 * S + f * (L.bedL - 0.32 * S);
                const slit = makeMesh(`armor_viewport_${side}_${f > 0.5 ? 'f' : 'r'}`, makeRecessedPanel(0.08 * S, 0.18 * S, 0.42 * S, 0.025 * S, 0.03 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
                slit.position.set(sgn * (hoopHalfW - 0.02 * S), bedWallTopY + archH * 0.52, zWin);
                chassisPivot.add(slit);
            }
        }
        const roofPod = makeMesh('armored_roof_sensor_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, 0.18 * S, 0.92 * S, 0.024 * S, 2, 2.4)), matTrim);
        roofPod.position.set(0, L.canopyTopY + 0.09 * S, bedMidZ + 0.12 * S);
        const podStripe = makeMesh('armored_roof_pod_accent', makeRoundedBox(0.76 * S, 0.05 * S, 0.24 * S, 0.010 * S, 1, 2.5), matFaction);
        podStripe.position.set(0, L.canopyTopY + 0.12 * S, bedMidZ + 0.12 * S);
        chassisPivot.add(roofPod, podStripe);
    } else {
        // 'open_bed': Tactical roll-bar frame & spare tire mounted on front headboard
        const rollBarPts = [
            [-hoopHalfW, bedWallTopY - 0.04 * S, L.bedFrontZ - 0.14 * S],
            [-hoopHalfW, L.roofY + 0.12 * S, L.bedFrontZ - 0.14 * S],
            [hoopHalfW, L.roofY + 0.12 * S, L.bedFrontZ - 0.14 * S],
            [hoopHalfW, bedWallTopY - 0.04 * S, L.bedFrontZ - 0.14 * S]
        ];
        const rollBarGeo = makeTaperedTube(rollBarPts, 0.032 * S, 16, 8);
        chassisPivot.add(markNamedPart(makeMesh('open_bed_rollbar', rollBarGeo, matIron)));
        rollBarGeo.dispose();

        const spareWheelHost = mountPivotAtLocal('spare_wheel_mount', chassisPivot, [-0.42 * S, bedWallTopY + 0.12 * S, L.bedFrontZ - 0.24 * S]);
        spareWheelHost.rotation.y = Math.PI * 0.5;
        buildVehicleWheel('spare_wheel', spareWheelHost, {
            scale: S * 0.86, wheelR: L.rWheel * 0.86, tireW: L.tireW * 0.86, side: 'l', spokeCount: 6
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matIron });
    }

    // Rear bumper, headlights & taillights
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.18 * S, 0.18 * S, 0.020 * S, 2, 2.4)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.16 * S, -L.halfL - 0.02 * S);
    chassisPivot.add(rearBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.50 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.18 * S, 0.08 * S, 0.024 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.78 * S, hlY, L.halfL - 0.006 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.11 * S, 0.026 * S, 0.012 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.78 * S, hlY, L.halfL + 0.020 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.030 * S, 0.008 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * 0.76 * S, L.groundClearance + 0.34 * S, -L.halfL + 0.006 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.76 * S, L.groundClearance + 0.34 * S, -L.halfL - 0.016 * S);

        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(L.tireW * 1.05, 0.28 * S, 0.03 * S, 0.006 * S, 1, 2.4), matTrim);
        mudflap.position.set(sgn * L.trackHalfW, L.groundClearance + 0.02 * S, L.rearAxle2Z - L.rWheel - 0.06 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens, mudflap);
    }

    // Axles, Heavy Off-Road Wheels & Fender Flares (4x4 or 6x6)
    const wheelRows = [['f', L.frontAxleZ, true]];
    if (hasTandem) wheelRows.push(['m', L.rearAxle1Z, false]);
    wheelRows.push(['r', L.rearAxle2Z, false]);

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);

    for (const [axleTag, zPos, canSteer] of wheelRows) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.062 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
        const diffPod = makeMesh(`axle_diff_${axleTag}`, makeRoundedBox(0.26 * S, 0.22 * S, 0.24 * S, 0.055 * S, 2, 2.4), matIron);
        diffPod.position.set(0, L.rWheel, zPos);
        chassisPivot.add(diffPod);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matIron });
        }
    }
    flareGeo.dispose();

    // Strongly-bound Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.40 * S, L.groundClearance + 0.58 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_mount', chassisPivot, [-0.34 * S, L.roofY + 0.09 * S, cabRoofMidZ - 0.05 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.beltlineY + 0.12 * S, bedMidZ + L.bedL * 0.22], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [0, L.beltlineY + 0.12 * S, bedMidZ - L.bedL * 0.22], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(tailgateOffset, { name: 'col_truck_tailgate', type: 'box', parentNode: tailgateOffset, layer: 'vehicle' });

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
            wheelbase: Number((L.frontAxleZ - L.rearAxle2Z).toFixed(4))
        }
    });
}