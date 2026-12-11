// Asset: concrete_pump_truck | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | 3-Stage Z-Fold Boom + Rear Hopper
export const meta = {
    id: 'concrete_pump_truck',
    name: 'Concrete Pump Truck',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'articulated_boom', 'deployable_outriggers'],
    sceneTags: ['construction', 'truck', 'concrete_pump', 'heavy_machinery', 'industrial', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'fleet_white', 'cobalt_industrial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 6.0, min: 5.4, max: 6.6, step: 0.3 },
        hasRoofBeaconRack: { type: 'boolean', group: 'structure', default: true },
        boomExtension: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Pump Rig', values: { colorway: 'hazard_yellow', accentColor: '', chassisLength: 6.0, hasRoofBeaconRack: true, boomExtension: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Transit', values: { colorway: 'fleet_white', accentColor: '', chassisLength: 5.4, hasRoofBeaconRack: false, boomExtension: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Full Reach Pour', values: { colorway: 'hazard_yellow', accentColor: '', chassisLength: 6.6, hasRoofBeaconRack: true, boomExtension: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Shift Pour', values: { colorway: 'cobalt_industrial', accentColor: '#FF9E2C', chassisLength: 6.0, hasRoofBeaconRack: true, boomExtension: 0.5, nightMode: true, scale: 0.95 } },
        alt_silhouette: { label: 'Fleet High-Boom', values: { colorway: 'fleet_white', accentColor: '#00E5FF', chassisLength: 6.3, hasRoofBeaconRack: false, boomExtension: 0.75, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mobile_tower_crane', 'concrete_mixer_truck', 'heavy_excavator', 'construction_site_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'fleet_white', 'cobalt_industrial'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 5.4, 6.6, 6.0);
    const hasRoofBeaconRack = options.hasRoofBeaconRack !== undefined ? Boolean(options.hasRoofBeaconRack) : true;
    const boomExtension = clamp(options.boomExtension, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofBeaconRack, boomExtension, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { body: '#F0B418', boom: '#E69A12', trim: '#262B33', pipe: '#C93B4B', rim: '#B8C4D0', beacon: '#FF9E2C' },
        fleet_white: { body: '#EEF3F8', boom: '#D94336', trim: '#242A32', pipe: '#323B46', rim: '#C2CDD8', beacon: '#FF9E2C' },
        cobalt_industrial: { body: '#2B5EA8', boom: '#E8A818', trim: '#1F242C', pipe: '#D95338', rim: '#A8B5C2', beacon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const halfLen = chassisLength * 0.5 * S;
    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL: halfLen,
        width: 2.24 * S,
        groundClearance: 0.32 * S,
        deckY: 0.98 * S,
        beltlineY: 1.58 * S,
        roofY: 2.34 * S,
        rWheel: 0.43 * S,
        tireW: 0.32 * S,
        trackHalfW: 0.95 * S,
        frontAxleZ: halfLen - 1.08 * S,
        rearAxle1Z: -halfLen + 1.98 * S,
        rearAxle2Z: -halfLen + 0.94 * S,
        cabRearZ: halfLen - 1.78 * S,
        doorFrontZ: halfLen - 0.32 * S,
        doorRearZ: halfLen - 1.62 * S,
        turretZ: halfLen - 2.34 * S,
        turretY: 1.90 * S,
        boom1Len: 3.05 * S,
        boom2Len: 2.60 * S,
        boom3Len: 2.05 * S,
        rPipe: 0.056 * S,
        rHose: 0.064 * S,
        outriggerSlide: Math.min(1, boomExtension * 1.45) * 0.68 * S
    });

    const matBody = makeMat('mat_pump_body', 'primary_surface', { color: pal.body, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.68 });
    const matBoom = makeMat('mat_pump_boom', 'primary_surface', { color: pal.boom, roughness: 0.28, metalness: 0.18, hdrClearcoat: 0.52 });
    const matTrim = makeMat('mat_pump_trim', 'secondary_trim', { color: pal.trim, roughness: 0.64, metalness: 0.20, microKind: 'panel_lines' });
    const matDeck = makeMat('mat_pump_deck', 'secondary_trim', { color: '#38404A', roughness: 0.72, metalness: 0.28, microKind: 'knurled_grip' });
    const matTire = makeMat('mat_pump_tire', 'secondary_trim', { color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_pump_rim', 'metal_hardware', { color: pal.rim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_pump_rotor', 'metal_hardware', { color: '#646C76', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_pump_chrome', 'metal_hardware', { color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94 });
    const matPipe = makeMat('mat_pump_pipe', 'metal_hardware', { color: pal.pipe, roughness: 0.32, metalness: 0.42, hdrMetalness: 0.68 });
    const matHose = makeMat('mat_pump_hose', 'secondary_trim', { color: '#22262C', roughness: 0.84, metalness: 0.04, microKind: 'rubber' });
    const matConcrete = makeMat('mat_pump_concrete', 'stone_mineral', { color: '#7A818A', roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matGlass = makeMat('mat_pump_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_pump_headlight', 'emissive_core', {
        color: '#FFF4D4', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF4D4', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FFF4D4', dayEmissiveIntensity: 0.22, nightEmissive: '#FFF4D4', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_pump_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.6 : 0.38,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.38, nightEmissive: beaconHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_pump_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const decalBoom = makeCanvasDecal('decal_boom_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(0, 14, w, h - 28);
        ctx.fillStyle = '#F0B418';
        for (let i = 0; i < 4; i++) {
            const x0 = 14 + i * 24;
            ctx.beginPath();
            ctx.moveTo(x0, h - 14);
            ctx.lineTo(x0 + 14, 14);
            ctx.lineTo(x0 + 26, 14);
            ctx.lineTo(x0 + 12, h - 14);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('PUMP-42M', 124, h * 0.52, w - 146);
    }, { width: 512, height: 128, roughness: 0.42 });

    const decalHazard = makeCanvasDecal('decal_hazard_rear', (ctx, w, h) => {
        ctx.fillStyle = '#F0B418';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1C2026';
        for (let x = -h; x < w + h; x += 48) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + 24, h);
            ctx.lineTo(x + 24 + h * 0.65, 0);
            ctx.lineTo(x + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1C2026';
        ctx.fillRect(w * 0.26, h * 0.18, w * 0.48, h * 0.64);
        ctx.fillStyle = '#F0B418';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION PUMP', w * 0.5, h * 0.52, w * 0.44);
    }, { width: 512, height: 128, roughness: 0.46 });

    const decalDoor = makeCanvasDecal('decal_cab_door', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(10, 18, w - 20, h - 36);
        ctx.fillStyle = '#F0B418';
        ctx.fillRect(10, 18, 16, h - 36);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('UNIT 07', w * 0.54, h * 0.52, w - 52);
    }, { width: 256, height: 128, roughness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_pump_body) matByName.mat_pump_body.color.set(p.body);
        if (matByName.mat_pump_boom) matByName.mat_pump_boom.color.set(p.boom);
        if (matByName.mat_pump_pipe) matByName.mat_pump_pipe.color.set(p.pipe);
        if (matByName.mat_pump_rim) matByName.mat_pump_rim.color.set(p.rim);
        if (matByName.mat_pump_beacon) {
            matByName.mat_pump_beacon.color.set(bx);
            setDayEmissive(matByName.mat_pump_beacon, bx, 0.38);
            setNightEmissive(matByName.mat_pump_beacon, bx, 1.6);
        }
    });

    // ---- 1. Single-Root Chassis & Arch-Cutout Lower Frame ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.deckY,
        hoodSlopeDrop: 0.0,
        trunkSlopeDrop: 0.0,
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxle1Z, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxle2Z, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matTrim)));
    chassisGeo.dispose();

    // Heavy Front Steel Bumper, Tow Hooks & Recessed Radiator Grille
    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.34 * S, 0.24 * S, 0.03 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.19 * S, L.halfL + 0.06 * S);
    chassisPivot.add(frontBumper);

    const cabFrontWall = makeMesh('cab_front_fascia', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, L.beltlineY - L.deckY + 0.02 * S, L.halfL - L.doorFrontZ + 0.08 * S, 0.04 * S, 2, 2.4)), matBody);
    cabFrontWall.position.set(0, (L.deckY + L.beltlineY) * 0.5, (L.halfL + L.doorFrontZ) * 0.5);
    const cabRearWall = makeMesh('cab_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, L.beltlineY - L.deckY + 0.02 * S, L.doorRearZ - L.cabRearZ + 0.08 * S, 0.03 * S, 2, 2.4)), matBody);
    cabRearWall.position.set(0, (L.deckY + L.beltlineY) * 0.5, (L.doorRearZ + L.cabRearZ) * 0.5);
    const cabFloor = makeMesh('cab_floor_pan', makeRoundedBox(L.width * 0.86, 0.06 * S, L.doorFrontZ - L.doorRearZ + 0.12 * S, 0.01 * S, 1, 2.5), matTrim);
    cabFloor.position.set(0, L.deckY + 0.01 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
    chassisPivot.add(cabFrontWall, cabRearWall, cabFloor);

    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.68, 0.44 * S, 0.09 * S, 0.03 * S, 0.05 * S, 0.01 * S), matTrim);
    frontGrille.position.set(0, L.deckY + 0.28 * S, L.halfL + 0.01 * S);
    chassisPivot.add(frontGrille);
    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.width * 0.60, 0.038 * S, 0.035 * S, 0.008 * S, 1, 2.5), matChrome);
        slat.position.set(0, L.deckY + (0.17 + i * 0.11) * S, L.halfL + 0.03 * S);
        chassisPivot.add(slat);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.17 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.78 * S, L.groundClearance + 0.21 * S, L.halfL + 0.15 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.10 * S, 0.028 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.21 * S, L.halfL + 0.18 * S);
        const towHook = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.09 * S, 0.12 * S, 0.018 * S, 1, 2.5), matPipe);
        towHook.position.set(sgn * 0.42 * S, L.groundClearance + 0.14 * S, L.halfL + 0.18 * S);
        const stepLower = makeMesh(`cab_step_${tag}`, makeRoundedBox(0.16 * S, 0.045 * S, 0.36 * S, 0.01 * S, 1, 2.5), matDeck);
        stepLower.position.set(sgn * (L.width * 0.5 + 0.04 * S), L.groundClearance + 0.34 * S, L.cabRearZ + 0.22 * S);
        chassisPivot.add(hlBezel, hlLens, towHook, stepLower);
    }

    // ---- 2. Cab Greenhouse, Openable Doors, Mirrors & LHD Interior ----
    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.47,
        roofHalfW: L.width * 0.42,
        frontBotZ: L.halfL - 0.08 * S,
        frontTopZ: L.halfL - 0.36 * S,
        rearBotZ: L.cabRearZ + 0.04 * S,
        rearTopZ: L.cabRearZ + 0.12 * S,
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
            doorBotY: L.deckY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount: 0.0
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`door_unit_decal_${side}`, door.outerPanel, decalDoor, [0.46 * S, 0.23 * S], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.02 * S]
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width * 0.92,
        groundClearance: L.deckY,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.12 * S,
        hudColor: beaconHex
    }, { trim: matTrim });

    const sunVisor = makeMesh('cab_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.11 * S, 0.24 * S, 0.02 * S, 2, 2.4)), matTrim);
    sunVisor.position.set(0, L.roofY - 0.04 * S, L.halfL - 0.24 * S);
    sunVisor.rotation.x = 0.22;
    chassisPivot.add(sunVisor);

    if (hasRoofBeaconRack) {
        const rackBar = makeMesh('roof_beacon_rack', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.72, 0.065 * S, 0.16 * S, 0.016 * S, 2, 2.5)), matTrim);
        rackBar.position.set(0, L.roofY + 0.06 * S, L.halfL - 0.64 * S);
        const lightbar = makeMesh('roof_warning_lightbar', makeRoundedBox(0.76 * S, 0.095 * S, 0.18 * S, 0.02 * S, 2, 2.5), matBeacon, false);
        lightbar.position.set(0, L.roofY + 0.125 * S, L.halfL - 0.64 * S);
        chassisPivot.add(rackBar, lightbar);
        const beaconGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.062 * S, 0.10 * S], [0.042 * S, 0.135 * S], [0, 0.14 * S]], 12);
        for (const sgn of [-1, 1]) {
            const pod = makeMesh(`roof_strobe_${sgn > 0 ? 'l' : 'r'}`, beaconGeo, matBeacon, false);
            pod.position.set(sgn * 0.66 * S, L.roofY + 0.08 * S, L.halfL - 0.64 * S);
            chassisPivot.add(pod);
        }
        beaconGeo.dispose();
    }

    // ---- 3. Steel Pump Deck, Side Cabinets & Hero Asymmetry ----
    const deckLen = L.cabRearZ - (-L.halfL + 0.12 * S);
    const deckCenterZ = (L.cabRearZ + (-L.halfL + 0.12 * S)) * 0.5;
    const mainDeck = makeMesh('pump_steel_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.14 * S, deckLen, 0.025 * S, 2, 2.5)), matDeck);
    mainDeck.position.set(0, L.deckY + 0.06 * S, deckCenterZ);
    chassisPivot.add(mainDeck);

    // Side hydraulic louver cabinets (strictly using upAxis: '+x'/'-x')
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cabZ = (L.turretZ + L.rearAxle1Z) * 0.5 - 0.16 * S;
        const sideBox = makeMesh(`hydraulic_cabinet_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.52 * S, 1.18 * S, 0.03 * S, 2, 2.5)), matBody);
        sideBox.position.set(sgn * (L.width * 0.5 - 0.22 * S), L.deckY + 0.36 * S, cabZ);
        const louver = makeMesh(`cabinet_vent_${tag}`, makeRecessedPanel(0.06 * S, 0.34 * S, 0.86 * S, 0.025 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        louver.position.set(sgn * (L.width * 0.5 - 0.01 * S), L.deckY + 0.36 * S, cabZ);
        const rail = makeMesh(`deck_guardrail_${tag}`, makeRoundedBox(0.045 * S, 0.045 * S, deckLen * 0.68, 0.01 * S, 1, 2.5), matChrome);
        rail.position.set(sgn * (L.width * 0.46), L.deckY + 0.72 * S, deckCenterZ - 0.28 * S);
        chassisPivot.add(sideBox, louver, rail);
        for (const pOff of [-0.95 * S, 0.0, 0.95 * S]) {
            makeStrutBetween(`rail_post_${tag}_${pOff.toFixed(1)}`, [sgn * L.width * 0.46, L.deckY + 0.12 * S, deckCenterZ - 0.28 * S + pOff], [sgn * L.width * 0.46, L.deckY + 0.72 * S, deckCenterZ - 0.28 * S + pOff], 0.022 * S, matTrim, { parent: chassisPivot });
        }
    }

    // Hero Asymmetry: Left vertical exhaust stack + access ladder; Right pressurized water tank + hose reel
    const stackGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 1.32 * S], [0.055 * S, 1.48 * S], [0, 1.48 * S]], 12);
    const exhaustStack = makeMesh('exhaust_stack_l', stackGeo, matChrome);
    exhaustStack.position.set(L.width * 0.42, L.deckY + 0.10 * S, L.cabRearZ - 0.14 * S);
    const stackGuard = makeMesh('exhaust_guard_l', makeRoundedBox(0.18 * S, 0.78 * S, 0.18 * S, 0.03 * S, 2, 2.5), matTrim);
    stackGuard.position.set(L.width * 0.42, L.deckY + 0.62 * S, L.cabRearZ - 0.14 * S);
    chassisPivot.add(exhaustStack, stackGuard);
    stackGeo.dispose();

    for (let r = 0; r < 3; r++) {
        const rung = makeMesh(`access_ladder_rung_${r}`, makeRoundedBox(0.05 * S, 0.032 * S, 0.34 * S, 0.008 * S, 1, 2.5), matChrome);
        rung.position.set(L.width * 0.5 + 0.04 * S, L.groundClearance + (0.24 + r * 0.26) * S, L.rearAxle1Z + 0.72 * S);
        chassisPivot.add(rung);
    }

    const tankGeo = makeLatheProfile([[0, 0], [0.22 * S, 0.04 * S], [0.24 * S, 0.16 * S], [0.24 * S, 0.86 * S], [0.22 * S, 0.98 * S], [0, 1.02 * S]], 14);
    tankGeo.rotateX(Math.PI * 0.5);
    const waterTank = makeMesh('water_wash_tank_r', tankGeo, matChrome);
    waterTank.position.set(-L.width * 0.38, L.deckY + 0.38 * S, L.cabRearZ - 0.86 * S);
    chassisPivot.add(waterTank);
    tankGeo.dispose();

    // ---- 4. Articulated Front Outriggers & Rear Stabilizers ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const housing = makeMesh(`outrigger_housing_f${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.36 * S, 0.36 * S, 0.025 * S, 2, 2.5)), matBody);
        housing.position.set(sgn * (L.width * 0.32), L.deckY - 0.16 * S, L.turretZ + 0.36 * S);
        chassisPivot.add(housing);

        const outPivot = markNamedPart(mountPivotAtLocal(`outrigger_f${side}_pivot`, chassisPivot, [sgn * (L.width * 0.48), L.deckY - 0.16 * S, L.turretZ + 0.36 * S], {
            role: 'outrigger_slide', kind: 'prismatic_slide', axes: ['x'],
            limitsMeters: { x: sgn > 0 ? [0, 0.72 * S] : [-0.72 * S, 0] }, defaultOpenRatio: Math.min(1, boomExtension * 1.45)
        }));
        const outOff = makeOffsetGroup(outPivot, `outrigger_f${side}_offset`, { pos: [sgn * L.outriggerSlide, 0, 0] });
        const beam = makeMesh(`outrigger_beam_f${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.24 * S, 0.24 * S, 0.02 * S, 2, 2.5)), matTrim);
        beam.position.set(-sgn * 0.32 * S, 0, 0);
        const jackTopY = 0.08 * S;
        const jackDrop = boomExtension > 0.3 ? (L.deckY - 0.16 * S - 0.08 * S) : (0.50 * S);
        const jackCyl = makeMesh(`outrigger_jack_f${side}`, makeRoundedBox(0.18 * S, jackDrop, 0.18 * S, 0.03 * S, 2, 2.5), matChrome);
        jackCyl.position.set(sgn * 0.06 * S, jackTopY - jackDrop * 0.5, 0);
        const footPad = makeMesh(`outrigger_pad_f${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.07 * S, 0.36 * S, 0.015 * S, 2, 2.5)), matBoom);
        footPad.position.set(sgn * 0.06 * S, jackTopY - jackDrop - 0.02 * S, 0);
        outOff.add(beam, jackCyl, footPad);

        const rearLeg = makeMesh(`outrigger_rear_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.54 * S, 0.24 * S, 0.02 * S, 2, 2.5)), matTrim);
        rearLeg.position.set(sgn * (L.width * 0.46), L.deckY - 0.26 * S, -L.halfL + 0.34 * S);
        const rearPad = makeMesh(`outrigger_rear_pad_${side}`, makeRoundedBox(0.32 * S, 0.065 * S, 0.32 * S, 0.014 * S, 2, 2.5), matBoom);
        rearPad.position.set(sgn * (L.width * 0.46), L.deckY - 0.54 * S, -L.halfL + 0.34 * S);
        chassisPivot.add(rearLeg, rearPad);
    }

    // ---- 5. Rear Concrete Receiving Hopper, Safety Grate & Hazard Bumper ----
    const hopperProfile = [
        [-0.76 * S, 0.0],
        [0.76 * S, 0.0],
        [0.92 * S, 0.68 * S],
        [-0.92 * S, 0.68 * S]
    ];
    const hopperGeo = makeBeveledExtrude(hopperProfile, 0.86 * S, 0.035 * S, { axis: 'z', cornerRadius: 0.06 * S, bevelSegments: 2 });
    const hopperBody = markNamedPart(makeMesh('concrete_hopper', bakeConvexEdgeHighlight(hopperGeo), matBoom));
    hopperBody.position.set(0, L.groundClearance + 0.18 * S, -L.halfL - 0.38 * S);
    chassisPivot.add(hopperBody);

    const concreteFill = makeMesh('hopper_wet_concrete', makeRoundedBox(1.54 * S, 0.16 * S, 0.72 * S, 0.04 * S, 2, 2.2), matConcrete);
    concreteFill.position.set(0, L.groundClearance + 0.72 * S, -L.halfL - 0.38 * S);
    chassisPivot.add(concreteFill);

    for (let i = -3; i <= 3; i++) {
        const bar = makeMesh(`hopper_grate_${i + 3}`, makeRoundedBox(0.032 * S, 0.032 * S, 0.78 * S, 0.008 * S, 1, 2.5), matTrim);
        bar.position.set(i * 0.24 * S, L.groundClearance + 0.87 * S, -L.halfL - 0.38 * S);
        chassisPivot.add(bar);
    }

    const rearBumper = makeMesh('rear_hazard_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.22 * S, 0.16 * S, 0.02 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.08 * S, -L.halfL - 0.76 * S);
    chassisPivot.add(rearBumper);
    mountSurfaceDecal('rear_hazard_decal', rearBumper, decalHazard, [1.56 * S, 0.18 * S], { face: '-z', surfaceOffset: 0.0045 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.14 * S, 0.07 * S, 0.02 * S, 0.03 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.84 * S, L.deckY + 0.14 * S, -L.halfL - 0.02 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.25 * S, 0.08 * S, 0.025 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.84 * S, L.deckY + 0.14 * S, -L.halfL - 0.05 * S);
        const workLamp = makeMesh(`rear_work_lamp_${tag}`, makeRoundedBox(0.14 * S, 0.11 * S, 0.07 * S, 0.016 * S, 1, 2.5), matHeadlight, false);
        workLamp.position.set(sgn * 0.68 * S, L.deckY + 0.56 * S, -L.halfL + 0.12 * S);
        chassisPivot.add(tlBezel, tlLens, workLamp);
    }

    // Rear boom rest cradle (supports stowed Boom Stage 1)
    const cradlePost = makeMesh('boom_rest_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.82 * S, 0.28 * S, 0.03 * S, 2, 2.5)), matTrim);
    cradlePost.position.set(0, L.deckY + 0.48 * S, -L.halfL + 0.46 * S);
    chassisPivot.add(cradlePost);

    // ---- 6. Slewing Turret Pedestal & 3-Stage Articulated Z-Fold Concrete Boom ----
    const pedGeo = makeLatheProfile([[0, 0], [0.58 * S, 0], [0.52 * S, 0.14 * S], [0.44 * S, 0.82 * S], [0.50 * S, 0.92 * S], [0, 0.92 * S]], 12);
    const slewPedestal = markNamedPart(makeMesh('slew_ring_pedestal', pedGeo, matTrim));
    slewPedestal.position.set(0, L.deckY + 0.02 * S, L.turretZ);
    chassisPivot.add(slewPedestal);
    pedGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretY, L.turretZ], {
        role: 'turret_yaw', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const turretOffset = makeOffsetGroup(turretPivot, 'turret_offset', { rot: [0, boomExtension * 0.22, 0] });

    const turretBase = makeMesh('turret_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.18 * S, 0.92 * S, 0.03 * S, 2, 2.5)), matBody);
    turretBase.position.set(0, 0.08 * S, -0.04 * S);
    turretOffset.add(turretBase);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`turret_cheek_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.62 * S, 0.56 * S, 0.025 * S, 2, 2.5)), matBody);
        cheek.position.set(sgn * 0.26 * S, 0.36 * S, 0.02 * S);
        turretOffset.add(cheek);
    }

    // Boom Stage 1 (extends along -Z from turret hinge)
    const boom1Pitch = 0.06 + boomExtension * 0.88;
    const boom1Pivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretOffset, [0, 0.54 * S, 0.06 * S], {
        role: 'boom_pitch', axes: ['x'], limitsDeg: { x: [-10, 82] }
    }));
    const boom1Offset = makeOffsetGroup(boom1Pivot, 'boom_1_offset', { rot: [boom1Pitch, 0, 0] });

    const boom1Beam = markNamedPart(makeMesh('boom_stage_1', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, L.boom1Len, 0.035 * S, 2, 2.5)), matBoom));
    boom1Beam.position.set(0, 0, -L.boom1Len * 0.5);
    boom1Offset.add(boom1Beam);
    mountSurfaceDecal('boom1_livery_l', boom1Beam, decalBoom, [1.56 * S, 0.26 * S], { face: '+x', surfaceOffset: 0.0045 });
    mountSurfaceDecal('boom1_livery_r', boom1Beam, decalBoom, [1.56 * S, 0.26 * S], { face: '-x', surfaceOffset: 0.0045 });

    const pipe1 = makeMesh('delivery_pipe_1', makeTaperedTube([[0.22 * S, 0.04 * S, 0.02 * S], [0.22 * S, 0.04 * S, -L.boom1Len]], L.rPipe, 10, 10), matPipe);
    boom1Offset.add(pipe1);
    for (const frac of [0.22, 0.52, 0.82]) {
        const clampBox = makeMesh(`pipe_clamp_1_${frac}`, makeRoundedBox(0.16 * S, 0.14 * S, 0.08 * S, 0.014 * S, 1, 2.5), matTrim);
        clampBox.position.set(0.16 * S, 0.04 * S, -L.boom1Len * frac);
        boom1Offset.add(clampBox);
    }

    buildTelescopingPiston('boom1_luff_piston', turretOffset, [0, 0.14 * S, -0.36 * S], boom1Offset, [0, -0.14 * S, -1.08 * S], [0.072 * S, 0.044 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.3 });

    // Boom Stage 2 (Z-fold forward along +Z from Stage 1 tip)
    const boom2Pitch = -0.06 - boomExtension * 1.12;
    const boom2Pivot = markNamedPart(mountPivotAtLocal('boom_mid_pivot', boom1Offset, [0, 0.28 * S, -L.boom1Len], {
        role: 'boom_fold_mid', axes: ['x'], limitsDeg: { x: [-125, 10] }
    }));
    const boom2Offset = makeOffsetGroup(boom2Pivot, 'boom_2_offset', { rot: [boom2Pitch, 0, 0] });

    const knuckle1 = makeMesh('boom_knuckle_1', makeRoundedBox(0.38 * S, 0.34 * S, 0.34 * S, 0.05 * S, 2, 2.5), matTrim);
    const boom2Beam = markNamedPart(makeMesh('boom_stage_2', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.28 * S, L.boom2Len, 0.03 * S, 2, 2.5)), matBoom));
    boom2Beam.position.set(0, 0, L.boom2Len * 0.5);
    const pipe2 = makeMesh('delivery_pipe_2', makeTaperedTube([[0.20 * S, 0.02 * S, -0.04 * S], [0.20 * S, 0.02 * S, L.boom2Len]], L.rPipe * 0.94, 10, 10), matPipe);
    boom2Offset.add(knuckle1, boom2Beam, pipe2);

    buildTelescopingPiston('boom2_fold_piston', boom1Offset, [0, 0.18 * S, -L.boom1Len + 0.86 * S], boom2Offset, [0, 0.18 * S, 0.58 * S], [0.056 * S, 0.034 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.5 });

    // Boom Stage 3 (Tip arm folding along -Z in rest, unfolding forward at high boomExtension)
    const boom3Pitch = 0.04 + boomExtension * 1.78;
    const boom3Pivot = markNamedPart(mountPivotAtLocal('boom_tip_pivot', boom2Offset, [0, 0.24 * S, L.boom2Len], {
        role: 'boom_fold_tip', axes: ['x'], limitsDeg: { x: [-15, 165] }
    }));
    const boom3Offset = makeOffsetGroup(boom3Pivot, 'boom_3_offset', { rot: [boom3Pitch, 0, 0] });

    const knuckle2 = makeMesh('boom_knuckle_2', makeRoundedBox(0.32 * S, 0.28 * S, 0.28 * S, 0.04 * S, 2, 2.5), matTrim);
    const boom3Beam = markNamedPart(makeMesh('boom_stage_3', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.22 * S, L.boom3Len, 0.026 * S, 2, 2.5)), matBoom));
    boom3Beam.position.set(0, 0, -L.boom3Len * 0.5);
    const pipe3 = makeMesh('delivery_pipe_3', makeTaperedTube([[0.17 * S, 0.02 * S, 0.04 * S], [0.17 * S, 0.02 * S, -L.boom3Len], [0.17 * S, -0.14 * S, -L.boom3Len - 0.12 * S]], L.rPipe * 0.88, 12, 10), matPipe);
    boom3Offset.add(knuckle2, boom3Beam, pipe3);

    buildTelescopingPiston('boom3_fold_piston', boom2Offset, [0, 0.14 * S, L.boom2Len - 0.72 * S], boom3Offset, [0, 0.14 * S, -0.46 * S], [0.044 * S, 0.026 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.6 });

    // Flexible Concrete Pouring End-Hose (gravity-leveled via offset group)
    const hosePivot = markNamedPart(mountPivotAtLocal('hose_pivot', boom3Offset, [0.17 * S, -0.14 * S, -L.boom3Len - 0.12 * S], {
        role: 'hose_sway', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const totalBoomPitch = boom1Pitch + boom2Pitch + boom3Pitch;
    const hoseOffset = makeOffsetGroup(hosePivot, 'hose_gravity_offset', { rot: [-totalBoomPitch, 0, 0] });
    const hoseMesh = markNamedPart(makeMesh('concrete_end_hose', makeTaperedTube([[0, 0, 0], [0, -0.42 * S, 0.03 * S], [0, -0.88 * S, -0.02 * S], [0, -1.16 * S, 0]], [L.rHose, L.rHose * 0.96, L.rHose * 0.94, L.rHose * 1.05], 12, 10), matHose));
    const hoseCoupler = makeMesh('hose_steel_coupler', makeRoundedBox(0.16 * S, 0.12 * S, 0.16 * S, 0.03 * S, 2, 2.5), matChrome);
    hoseOffset.add(hoseCoupler, hoseMesh);

    // ---- 7. Three Heavy-Duty Axles, Steerable Front Wheels & Fender Flares ----
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleConfigs = [
        ['f', L.frontAxleZ, true],
        ['m', L.rearAxle1Z, false],
        ['r', L.rearAxle2Z, false]
    ];
    for (const [axleTag, zPos, canSteer] of axleConfigs) {
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.058 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matPipe });
        }
    }
    flareGeo.dispose();

    // ---- 8. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.deckY + 0.36 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.12 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', hoseOffset, [0, -1.18 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_muzzle', 'pipe_port'] });
    addSocket('hopper_intake', chassisPivot, [0, L.groundClearance + 0.88 * S, -L.halfL - 0.38 * S], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port', 'vfx_impact'] });

    addAutoCollider(chassisPivot, { name: 'col_pump_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(boom1Offset, { name: 'col_pump_boom1', type: 'box', parentNode: boom1Offset, layer: 'vehicle' });

    const rearTandemMidZ = (L.rearAxle1Z + L.rearAxle2Z) * 0.5;
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - rearTandemMidZ).toFixed(4))
        }
    });
}