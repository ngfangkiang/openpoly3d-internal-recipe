// Asset: airport_stair_truck | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Hero-stylized Airport Passenger Boarding Stair Truck with articulated hydraulic stair boom, level-keeping platform, openable cab doors, and optional weather canopy.

export const meta = {
    id: 'airport_stair_truck',
    name: 'Airport Stair Truck',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'elevating_stairs'],
    sceneTags: ['airport', 'gse', 'truck', 'stair_truck', 'aviation', 'utility_vehicle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'airport_yellow', options: ['airport_yellow', 'skyline_white', 'tarmac_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        stairElevation: { type: 'number', group: 'state', default: 0.3, min: 0.0, max: 1.0, step: 0.1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'GSE Yellow Canopied', values: { colorway: 'airport_yellow', accentColor: '', hasCanopy: true, stairElevation: 0.3, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Open-Air', values: { colorway: 'skyline_white', accentColor: '', hasCanopy: false, stairElevation: 0.0, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Widebody High-Lift', values: { colorway: 'airport_yellow', accentColor: '', hasCanopy: true, stairElevation: 1.0, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Tarmac Service', values: { colorway: 'skyline_white', accentColor: '#FF9E2C', hasCanopy: true, stairElevation: 0.6, openAmount: 0.0, nightMode: true, scale: 0.95 } },
        alt_silhouette: { label: 'Tarmac Orange Open', values: { colorway: 'tarmac_orange', accentColor: '#FF9E2C', hasCanopy: false, stairElevation: 0.7, openAmount: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['airport_baggage_tractor', 'airport_pushback_tug', 'airport_fuel_bowser', 'airport_boarding_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['airport_yellow', 'skyline_white', 'tarmac_orange'], 'airport_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const stairElevation = clamp(options.stairElevation, 0.0, 1.0, 0.3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hasCanopy, stairElevation, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        airport_yellow: { body: '#F2B705', accent: '#252A34', trim: '#282E38', rim: '#C2CDD8', caliper: '#E63946', beacon: '#FF9E2C', stripe: '#1E232B' },
        skyline_white: { body: '#EEF5FB', accent: '#2F6FD6', trim: '#252B36', rim: '#C8D3DE', caliper: '#2F6FD6', beacon: '#FF9E2C', stripe: '#2F6FD6' },
        tarmac_orange: { body: '#E06324', accent: '#232830', trim: '#262B34', rim: '#B8C4D0', caliper: '#F2B705', beacon: '#FF9E2C', stripe: '#F2B705' }
    };
    const pal = PALETTES[colorway] || PALETTES.airport_yellow;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const basePitchDeg = 28;
    const basePitchRad = THREE.MathUtils.degToRad(basePitchDeg);
    const maxLiftDeg = 10;
    const elevRad = THREE.MathUtils.degToRad(stairElevation * maxLiftDeg);

    const L = strictLayout({
        S,
        length: 5.40 * S,
        width: 2.14 * S,
        groundClearance: 0.26 * S,
        beltlineY: 0.98 * S,
        roofY: 1.68 * S,
        rWheel: 0.42 * S,
        tireW: 0.30 * S,
        frontAxleZ: 1.88 * S,
        rearAxleZ: -1.66 * S,
        trackHalfW: 0.93 * S,
        doorFrontZ: 1.32 * S,
        doorRearZ: 0.42 * S,
        cabRearBotZ: 0.20 * S,
        cabRearTopZ: 0.28 * S,
        stairHingeZ: -2.36 * S,
        stairHingeY: 1.02 * S,
        stairWidth: 1.24 * S,
        stairRunZ: 3.92 * S,
        stairRiseY: 3.92 * Math.tan(basePitchRad) * S,
        stairSlopeLen: (3.92 / Math.cos(basePitchRad)) * S,
        platformDepth: 1.18 * S,
        platformWidth: 1.48 * S,
        rRail: 0.022 * S,
        rBeacon: 0.068 * S,
        hasCanopy: hasCanopy ? 1 : 0
    });

    const matBody = makeMat('mat_stair_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.24, metalness: 0.14, hdrClearcoat: 0.72
    });
    const matAccent = makeMat('mat_stair_accent', 'primary_surface', {
        color: pal.accent, roughness: 0.34, metalness: 0.16, hdrClearcoat: 0.45
    });
    const matTrim = makeMat('mat_stair_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'panel_lines'
    });
    const matTread = makeMat('mat_stair_tread', 'secondary_trim', {
        color: '#3A414A', roughness: 0.84, metalness: 0.18, microKind: 'knurled_grip'
    });
    const matHazard = makeMat('mat_stair_hazard', 'cloth_accent', {
        color: '#F2B705', roughness: 0.42, metalness: 0.06
    });
    const matTire = makeMat('mat_stair_tire', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_stair_rubber', 'secondary_trim', {
        color: '#1E2229', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matRim = makeMat('mat_stair_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_stair_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_stair_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matAluminum = makeMat('mat_stair_aluminum', 'metal_hardware', {
        color: '#C8D3DE', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_stair_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_stair_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.50,
        side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_stair_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_stair_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.60 : 0.38,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.38,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_stair_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalSideLivery = makeCanvasDecal('decal_gse_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.body;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.72, w, h * 0.16);
        for (let i = -2; i < 6; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#1E232B' : '#F2B705';
            ctx.beginPath();
            ctx.moveTo(i * 22, 0);
            ctx.lineTo(i * 22 + 16, 0);
            ctx.lineTo(i * 22 - 8, h);
            ctx.lineTo(i * 22 - 24, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = colorway === 'skyline_white' ? '#1E2B40' : '#1A1E26';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('AIRPORT GSE · 07', 124, h * 0.44, w - 144);
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('PASSENGER BOARDING STAIRS', 126, h * 0.64, w - 146);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.08, transparent: false });

    const decalRearHazard = makeCanvasDecal('decal_rear_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1D2129';
        for (let i = -4; i < 16; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 44, 0);
            ctx.lineTo(i * 44 + 22, 0);
            ctx.lineTo(i * 44 - 16, h);
            ctx.lineTo(i * 44 - 38, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1D2129';
        ctx.fillRect(w * 0.31, h * 0.22, w * 0.38, h * 0.56);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('KEEP CLEAR', w * 0.5, h * 0.62, w * 0.34);
    }, { width: 512, height: 128, roughness: 0.48, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.airport_yellow;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_stair_body) matByName.mat_stair_body.color.set(p.body);
        if (matByName.mat_stair_accent) matByName.mat_stair_accent.color.set(p.accent);
        if (matByName.mat_stair_rim) matByName.mat_stair_rim.color.set(p.rim);
        if (matByName.mat_stair_caliper) matByName.mat_stair_caliper.color.set(p.caliper);
        if (matByName.mat_stair_beacon) {
            matByName.mat_stair_beacon.color.set(bx);
            setDayEmissive(matByName.mat_stair_beacon, bx, 0.38);
            setNightEmissive(matByName.mat_stair_beacon, bx, 1.60);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.10 * S, trunkSlopeDrop: 0.02 * S, hoodLength: 1.05 * S, trunkLength: 0.20 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.18 * S, 0.24 * S, 0.025 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.09 * S, L.length * 0.5 + 0.02 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.58, 0.26 * S, 0.08 * S, 0.026 * S, 0.045 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.34 * S, L.length * 0.5 - 0.01 * S);
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.24 * S, 0.18 * S, 0.02 * S, 2, 2.4)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.14 * S, -L.length * 0.5 - 0.01 * S);
    chassisPivot.add(frontBumper, frontGrille, rearBumper);

    mountSurfaceDecal('decal_rear_bumper_hazard', rearBumper, decalRearHazard, [L.width * 0.72, 0.16 * S], {
        face: '-z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    const deckPlate = makeMesh('rear_service_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.92, 0.07 * S, 2.72 * S, 0.015 * S, 2, 2.4)), matTread);
    deckPlate.position.set(0, L.beltlineY + 0.02 * S, -1.24 * S);
    chassisPivot.add(deckPlate);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, L.groundClearance + 0.34 * S, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.25 * S, 0.095 * S, 0.024 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.72 * S, L.groundClearance + 0.34 * S, L.length * 0.5 + 0.018 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.12 * S, 0.07 * S, 0.018 * S, 0.03 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.76 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.07 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.76 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.014 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    const gh = buildVehicleGreenhouse('truck_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.44, roofHalfW: L.width * 0.38,
        frontBotZ: L.doorFrontZ, frontTopZ: L.doorFrontZ - 0.28 * S,
        rearBotZ: L.cabRearBotZ, rearTopZ: L.cabRearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: beaconHex
    }, { trim: matTrim });

    const antennaWhip = makeMesh('cab_roof_antenna', makeTaperedTube([[0, 0, 0], [0, 0.24 * S, -0.04 * S]], [0.014 * S, 0.005 * S], 6, 8), matTrim);
    antennaWhip.position.set(0, L.roofY + 0.02 * S, L.cabRearTopZ + 0.08 * S);
    chassisPivot.add(antennaWhip);

    const hydCabinet = makeMesh('hydraulic_control_cabinet', makeRecessedPanel(0.16 * S, 0.42 * S, 0.68 * S, 0.03 * S, 0.05 * S, 0.01 * S, { upAxis: '+x' }), matAccent);
    hydCabinet.position.set(L.width * 0.48, L.beltlineY + 0.22 * S, -0.58 * S);
    const chockRack = makeMesh('wheel_chock_rack', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.52 * S, 0.016 * S, 2, 2.4)), matTrim);
    chockRack.position.set(-L.width * 0.46, L.beltlineY + 0.12 * S, -0.52 * S);
    for (const dz of [-0.14 * S, 0.14 * S]) {
        const chock = makeMesh(`wheel_chock_${dz > 0 ? 'f' : 'r'}`, makeRoundedBox(0.14 * S, 0.14 * S, 0.18 * S, 0.014 * S, 2, 2.2, 0.55), matHazard);
        chock.position.set(-L.width * 0.47, L.beltlineY + 0.24 * S, -0.52 * S + dz);
        chassisPivot.add(chock);
    }
    chassisPivot.add(hydCabinet, chockRack);

    const jackFootGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.035 * S], [0.05 * S, 0.06 * S], [0.05 * S, 0.28 * S], [0, 0.28 * S]], 10);
    for (const [zJack, zTag] of [[L.frontAxleZ - 0.68 * S, 'f'], [L.rearAxleZ - 0.62 * S, 'r']]) {
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const jackSleeve = makeMesh(`stabilizer_sleeve_${zTag}${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.14 * S, 0.016 * S, 2, 2.4)), matHazard);
            jackSleeve.position.set(sgn * (L.width * 0.44), L.groundClearance + 0.18 * S, zJack);
            const jackFoot = makeMesh(`stabilizer_foot_${zTag}${sideTag}`, jackFootGeo, matTrim);
            jackFoot.position.set(sgn * (L.width * 0.44), L.groundClearance - 0.08 * S, zJack);
            chassisPivot.add(jackSleeve, jackFoot);
        }
    }
    jackFootGeo.dispose();

    const rearStepDeck = makeMesh('rear_entry_platform', bakeConvexEdgeHighlight(makeRoundedBox(L.stairWidth + 0.18 * S, 0.08 * S, 0.56 * S, 0.015 * S, 2, 2.4)), matTread);
    rearStepDeck.position.set(0, L.groundClearance + 0.14 * S, -L.length * 0.5 - 0.26 * S);
    const rearStepLower = makeMesh('rear_entry_step', bakeConvexEdgeHighlight(makeRoundedBox(L.stairWidth + 0.08 * S, 0.06 * S, 0.26 * S, 0.012 * S, 2, 2.4)), matHazard);
    rearStepLower.position.set(0, L.groundClearance - 0.02 * S, -L.length * 0.5 - 0.52 * S);
    chassisPivot.add(rearStepDeck, rearStepLower);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * (L.stairWidth * 0.5 + 0.06 * S);
        makeStrutBetween(`rear_step_support_${tag}`, [rx, L.groundClearance + 0.14 * S, -L.length * 0.5 - 0.44 * S], [rx, L.beltlineY, -L.length * 0.5 + 0.08 * S], 0.026 * S, matTrim, { parent: chassisPivot });
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.038 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.05 * S, matTrim, { parent: chassisPivot });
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

    const hingeBase = makeMesh('stair_hinge_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(L.stairWidth + 0.24 * S, 0.22 * S, 0.38 * S, 0.02 * S, 2, 2.4)), matTrim);
    hingeBase.position.set(0, L.beltlineY + 0.08 * S, L.stairHingeZ);
    chassisPivot.add(hingeBase);

    const stairBoomPivot = markNamedPart(mountPivotAtLocal('stair_boom_pivot', chassisPivot, [0, L.stairHingeY, L.stairHingeZ], {
        role: 'boom_elevation', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-14, 4] }
    }));
    const stairBoomHost = makeOffsetGroup(stairBoomPivot, 'stair_boom_offset', { rot: [-elevRad, 0, 0] });

    const flightMidZ = L.stairRunZ * 0.5;
    const flightMidY = L.stairRiseY * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.stairWidth * 0.5 + 0.065 * S);
        const stringer = makeMesh(`stair_stringer_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.34 * S, L.stairSlopeLen, 0.018 * S, 2, 2.4)), matBody);
        stringer.position.set(sx, flightMidY, flightMidZ);
        stringer.rotation.x = -basePitchRad;
        stairBoomHost.add(stringer);

        mountSurfaceDecal(`decal_stringer_${tag}`, stringer, decalSideLivery, [L.stairSlopeLen * 0.72, 0.24 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: stringer
        });

        const railPts = [
            [sx, 0.88 * S, 0.08 * S],
            [sx, L.stairRiseY + 0.88 * S, L.stairRunZ - 0.04 * S]
        ];
        const topRail = makeMesh(`stair_handrail_top_${tag}`, makeTaperedTube(railPts, L.rRail, 12, 8), matAluminum);
        const midRail = makeMesh(`stair_handrail_mid_${tag}`, makeTaperedTube(railPts.map((p) => [p[0], p[1] - 0.38 * S, p[2]]), L.rRail * 0.78, 12, 8), matAluminum);
        stairBoomHost.add(topRail, midRail);

        const postCount = 5;
        for (let i = 0; i < postCount; i++) {
            const u = i / (postCount - 1);
            const pz = 0.14 * S + u * (L.stairRunZ - 0.24 * S);
            const py = u * L.stairRiseY;
            makeStrutBetween(`stair_stanchion_${tag}_${i}`, [sx, py + 0.08 * S, pz], [sx, py + 0.88 * S, pz], L.rRail * 0.85, matAluminum, { parent: stairBoomHost, embed: 0.02 * S });
        }
    }

    const stepCount = 11;
    const stepD = (L.stairRunZ / stepCount) * 0.94;
    const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stairWidth - 0.02 * S, 0.055 * S, stepD, 0.01 * S, 1, 2.6));
    const nosingGeo = makeRoundedBox(L.stairWidth - 0.04 * S, 0.024 * S, 0.042 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < stepCount; i++) {
        const u = (i + 0.5) / stepCount;
        const sz = u * L.stairRunZ;
        const sy = u * L.stairRiseY;
        const step = makeMesh(`stair_step_${i}`, stepGeo, matTread);
        step.position.set(0, sy, sz);
        const nosing = makeMesh(`stair_nosing_${i}`, nosingGeo, matHazard);
        nosing.position.set(0, sy + 0.024 * S, sz - stepD * 0.44);
        stairBoomHost.add(step, nosing);
    }
    stepGeo.dispose();
    nosingGeo.dispose();

    const underSpine = makeMesh('stair_under_spine', bakeConvexEdgeHighlight(makeRoundedBox(L.stairWidth * 0.62, 0.14 * S, L.stairSlopeLen * 0.92, 0.016 * S, 2, 2.4)), matTrim);
    underSpine.position.set(0, flightMidY - 0.16 * S, flightMidZ);
    underSpine.rotation.x = -basePitchRad;
    stairBoomHost.add(underSpine);

    if (hasCanopy) {
        const canopyGroup = makeGroup('stair_canopy_group');
        const archCount = 5;
        const archHalfW = L.stairWidth * 0.5 + 0.07 * S;
        const archTopH = 1.98 * S;
        const archKneeH = 1.48 * S;
        for (let i = 0; i < archCount; i++) {
            const u = i / (archCount - 1);
            const az = 0.22 * S + u * (L.stairRunZ - 0.34 * S);
            const ay = u * L.stairRiseY;
            const archPts = [
                [-archHalfW, ay + 0.86 * S, az],
                [-archHalfW, ay + archKneeH, az],
                [-archHalfW * 0.56, ay + archTopH - 0.06 * S, az],
                [0, ay + archTopH, az],
                [archHalfW * 0.56, ay + archTopH - 0.06 * S, az],
                [archHalfW, ay + archKneeH, az],
                [archHalfW, ay + 0.86 * S, az]
            ];
            canopyGroup.add(makeMesh(`canopy_rib_${i}`, makeTaperedTube(archPts, 0.022 * S, 16, 8), matAluminum));
        }
        const canopyRoof = makeMesh('canopy_roof_shell', makeRoundedBox(L.stairWidth + 0.24 * S, 0.045 * S, L.stairSlopeLen * 0.96, 0.014 * S, 2, 2.4), matGlass, false);
        canopyRoof.position.set(0, flightMidY + archTopH - 0.02 * S, flightMidZ);
        canopyRoof.rotation.x = -basePitchRad;
        canopyGroup.add(canopyRoof);

        for (const sgn of [-1, 1]) {
            const sideGlass = makeMesh(`canopy_side_shield_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.62 * S, L.stairSlopeLen * 0.92, 0.008 * S, 1, 2.6), matGlass, false);
            sideGlass.position.set(sgn * (archHalfW + 0.01 * S), flightMidY + 1.24 * S, flightMidZ);
            sideGlass.rotation.x = -basePitchRad;
            canopyGroup.add(sideGlass);
        }
        stairBoomHost.add(canopyGroup);
    }

    const platformPivot = markNamedPart(mountPivotAtLocal('upper_platform_pivot', stairBoomHost, [0, L.stairRiseY, L.stairRunZ], {
        role: 'platform_leveler', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-4, 14] }
    }));
    const platformHost = makeOffsetGroup(platformPivot, 'upper_platform_offset', { rot: [elevRad, 0, 0] });

    const platDeck = makeMesh('upper_boarding_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.platformWidth, 0.14 * S, L.platformDepth, 0.02 * S, 2, 2.4)), matTread);
    platDeck.position.set(0, -0.02 * S, L.platformDepth * 0.5 - 0.06 * S);
    const platSkirt = makeMesh('upper_platform_skirt', bakeConvexEdgeHighlight(makeRoundedBox(L.platformWidth + 0.06 * S, 0.10 * S, L.platformDepth - 0.08 * S, 0.016 * S, 2, 2.4)), matBody);
    platSkirt.position.set(0, -0.10 * S, L.platformDepth * 0.5 - 0.06 * S);
    const frontBumperPad = makeMesh('aircraft_contact_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.platformWidth + 0.04 * S, 0.18 * S, 0.12 * S, 0.03 * S, 2, 2.2)), matRubber);
    frontBumperPad.position.set(0, 0.01 * S, L.platformDepth - 0.01 * S);
    platformHost.add(platDeck, platSkirt, frontBumperPad);

    const beaconGeo = makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon, 0.04 * S], [L.rBeacon * 0.85, 0.12 * S], [0, 0.135 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.platformWidth * 0.5 - 0.04 * S);
        const sideWall = makeMesh(`platform_guard_panel_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.92 * S, L.platformDepth - 0.08 * S, 0.014 * S, 2, 2.4)), matBody);
        sideWall.position.set(px, 0.48 * S, L.platformDepth * 0.5 - 0.06 * S);
        const topBar = makeMesh(`platform_guard_rail_${tag}`, makeTaperedTube([[px, 0.96 * S, -0.04 * S], [px, 0.96 * S, L.platformDepth - 0.06 * S]], L.rRail * 1.05, 8, 8), matAluminum);
        const rubberEdge = makeMesh(`platform_vertical_bumper_${tag}`, makeRoundedBox(0.08 * S, 0.94 * S, 0.10 * S, 0.02 * S, 2, 2.2), matRubber);
        rubberEdge.position.set(px, 0.48 * S, L.platformDepth - 0.02 * S);
        const beacon = makeMesh(`docking_beacon_${tag}`, beaconGeo, matBeacon, false);
        beacon.position.set(px, 0.96 * S, L.platformDepth - 0.14 * S);
        platformHost.add(sideWall, topBar, rubberEdge, beacon);
    }
    beaconGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.stairWidth * 0.46);
        buildTelescopingPiston(
            `stair_lift_piston_${tag}`,
            chassisPivot, [px, L.beltlineY + 0.06 * S, -0.42 * S],
            stairBoomHost, [px, L.stairRiseY * 0.56 - 0.16 * S, L.stairRunZ * 0.56],
            [0.062 * S, 0.036 * S],
            { cylinder: matAccent, rod: matChrome },
            { embed: 0.04 * S, maxStrokeRatio: 2.0 }
        );
    }

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.36 * S, 0.86 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('boarding_dock', platformHost, [0, 0.06 * S, L.platformDepth + 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_stair_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_stair_flight', type: 'box', parentNode: stairBoomHost,
        center: [0, flightMidY + (hasCanopy ? 0.82 * S : 0.42 * S), flightMidZ],
        rot: [-basePitchRad, 0, 0],
        halfExtents: [L.stairWidth * 0.58, hasCanopy ? 1.05 * S : 0.52 * S, L.stairSlopeLen * 0.5],
        layer: 'vehicle'
    });
    addAutoCollider(platformHost, { name: 'col_boarding_platform', type: 'box', parentNode: platformHost, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}