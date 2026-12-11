// Asset: warehouse_forklift | Pack: construction | OpenPoly3D V1.0 Recipe
// Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Articulated Dual-Stage Lift Mast & Hydraulic Tilt

export const meta = {
    id: 'warehouse_forklift',
    name: 'Warehouse Forklift',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'hydraulic_lift', 'cargo_carrier'],
    sceneTags: ['vehicle', 'forklift', 'warehouse', 'industrial', 'construction', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_yellow', options: ['safety_yellow', 'logistics_orange', 'electric_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastHeight: { type: 'number', group: 'proportion', default: 2.15, min: 1.85, max: 2.55, step: 0.15 },
        hasCargoPallet: { type: 'boolean', group: 'structure', default: false },
        liftAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Safety Yellow Idle', values: { colorway: 'safety_yellow', accentColor: '', mastHeight: 2.15, hasCargoPallet: false, liftAmount: 0.15, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Electric', values: { colorway: 'electric_blue', accentColor: '', mastHeight: 1.85, hasCargoPallet: false, liftAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'High-Reach Loaded', values: { colorway: 'logistics_orange', accentColor: '', mastHeight: 2.55, hasCargoPallet: true, liftAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Shift Loader', values: { colorway: 'safety_yellow', accentColor: '#00E5FF', mastHeight: 2.30, hasCargoPallet: true, liftAmount: 0.30, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Full Lift Cargo', values: { colorway: 'logistics_orange', accentColor: '#FF9E2C', mastHeight: 2.15, hasCargoPallet: true, liftAmount: 0.90, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['warehouse_pallet_rack', 'shipping_container_20ft', 'industrial_pallet_jack', 'factory_conveyor_belt'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'logistics_orange', 'electric_blue'], 'safety_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastHeight = clamp(options.mastHeight, 1.85, 2.55, 2.15);
    const hasCargoPallet = options.hasCargoPallet !== undefined ? Boolean(options.hasCargoPallet) : false;
    const liftAmount = clamp(options.liftAmount, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, mastHeight, hasCargoPallet, liftAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        safety_yellow: { body: '#F2B705', cast: '#2B3038', rim: '#D8A20E', caliper: '#E63946', light: '#FFF4D2', stripe: '#1C2026' },
        logistics_orange: { body: '#E85D1A', cast: '#272C34', rim: '#C8CFD8', caliper: '#FF9E2C', light: '#FFF4D2', stripe: '#F2F5F8' },
        electric_blue: { body: '#2B7CD3', cast: '#252B36', rim: '#C2CDD8', caliper: '#00E5FF', light: '#D8F6FF', stripe: '#EEF5FB' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        bodyLen: 2.16 * S,
        bodyW: 1.24 * S,
        groundClearance: 0.16 * S,
        beltlineY: 0.86 * S,
        cageTopY: 2.14 * S,
        rWheelFront: 0.34 * S,
        tireWFront: 0.24 * S,
        rWheelRear: 0.27 * S,
        tireWRear: 0.20 * S,
        frontAxleZ: 0.78 * S,
        rearAxleZ: -0.76 * S,
        trackHalfWFront: 0.56 * S,
        trackHalfWRear: 0.50 * S,
        stepRearZ: -0.34 * S,
        stepFrontZ: 0.42 * S,
        stepFloorY: 0.42 * S,
        mastPivotY: 0.34 * S,
        mastPivotZ: 1.14 * S,
        mastH: mastHeight * S,
        mastHalfW: 0.36 * S,
        innerMaxLift: (mastHeight - 1.15) * 0.55 * S,
        carriageMaxLift: (mastHeight - 1.15) * 0.65 * S,
        forkLen: 1.08 * S,
        forkHalfW: 0.26 * S,
        hasCargoPallet: hasCargoPallet ? 1 : 0,
        liftAmount
    });

    const rl = roleProfile.roughnessLadder;
    const matBody = makeMat('mat_forklift_body', 'primary_surface', { color: pal.body, roughness: Math.max(0.24, rl.armorOrPaint), metalness: 0.14, hdrClearcoat: 0.65 });
    const matCast = makeMat('mat_forklift_cast', 'secondary_trim', { color: pal.cast, roughness: 0.78, metalness: 0.18, microKind: 'panel_lines' });
    const matTire = makeMat('mat_forklift_tire', 'secondary_trim', { color: '#1E2229', roughness: Math.max(0.86, rl.rubberTire), metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_forklift_rim', 'metal_hardware', { color: pal.rim, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_forklift_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_forklift_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x' });
    const matSteel = makeMat('mat_forklift_steel', 'metal_hardware', { color: '#4A525E', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matChrome = makeMat('mat_forklift_chrome', 'metal_hardware', { color: '#D6DFE8', roughness: Math.min(0.18, rl.chromePiston), metalness: 0.58, hdrMetalness: 0.94 });
    const matSeat = makeMat('mat_forklift_seat', 'cloth_accent', { color: '#2B2F36', roughness: 0.70, metalness: 0.03, microKind: 'leather' });
    const matTank = makeMat('mat_forklift_tank', 'secondary_trim', { color: '#B8C4D0', roughness: 0.34, metalness: 0.44, hdrMetalness: 0.78 });
    const matExtinguisher = makeMat('mat_forklift_extinguisher', 'cloth_accent', { color: '#C93B4B', roughness: 0.32, metalness: 0.12 });
    const matWood = makeMat('mat_forklift_wood', 'wood_natural', { color: '#A6784B', roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matCrate = makeMat('mat_forklift_crate', 'secondary_trim', { color: '#C8A16E', roughness: 0.82, metalness: 0.02, microKind: 'cloth' });
    const matBeaconGlass = makeMat('mat_forklift_beacon_glass', 'glass_clear', { color: '#FF9E2C', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.58, side: THREE.FrontSide, depthWrite: false });
    const matMirrorGlass = makeMat('mat_forklift_mirror_glass', 'glass_clear', { color: '#A8D8F0', roughness: 0.08, metalness: 0.45, hdrMetalness: 0.92 });
    const matWorkLight = makeMat('mat_forklift_worklight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_forklift_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matBeaconCore = makeMat('mat_forklift_beacon_core', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.85 : 0.55,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.55, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.85, nightUseAccent: false
    });

    const decalRearHazard = makeCanvasDecal('decal_rear_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1B1E24';
        for (let i = -h; i < w + h; i += 56) {
            ctx.beginPath();
            ctx.moveTo(i, h);
            ctx.lineTo(i + 28, h);
            ctx.lineTo(i + 28 + h * 0.65, 0);
            ctx.lineTo(i + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#181B20';
        ctx.fillRect(w * 0.16, h * 0.20, w * 0.68, h * 0.60);
        ctx.strokeStyle = '#F2B705';
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.18, h * 0.24, w * 0.64, h * 0.52);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAX 3000 KG', w * 0.5, h * 0.43, w * 0.58);
        ctx.fillStyle = '#F2B705';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('KEEP CLEAR · REAR STEER', w * 0.5, h * 0.65, w * 0.58);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.06, transparent: false });

    const decalSideLivery = makeCanvasDecal('decal_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1D222B';
        ctx.fillRect(16, h * 0.18, w - 32, h * 0.64);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.72, w - 32, 14);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('FL-04', 44, h * 0.48, w * 0.48);
        ctx.fillStyle = '#F2B705';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('3.0T LOGISTICS', w - 40, h * 0.48, w * 0.42);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.08 });

    const decalDashScreen = makeCanvasDecal('decal_dash_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0E1621';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2E435A';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.28, h * 0.56, 68, Math.PI * 0.8, Math.PI * 2.1);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('12', w * 0.28, h * 0.62, 110);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('KM/H', w * 0.28, h * 0.78, 110);
        ctx.fillStyle = '#253548';
        ctx.fillRect(w * 0.54, h * 0.26, w * 0.36, 36);
        ctx.fillStyle = '#56A846';
        ctx.fillRect(w * 0.56, h * 0.29, w * 0.28, 24);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('HYD: 185 BAR', w * 0.54, h * 0.58, w * 0.38);
        ctx.fillStyle = '#EEF5FB';
        ctx.fillText('LOAD: OK', w * 0.54, h * 0.78, w * 0.38);
    }, {
        width: 512, height: 256, roughness: 0.22, metalness: 0.05, transparent: false,
        emissive: '#226688', emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: '#226688', dayEmissiveIntensity: 0.35, nightEmissive: '#38B6FF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_forklift_body) matByName.mat_forklift_body.color.set(p.body);
        if (matByName.mat_forklift_cast) matByName.mat_forklift_cast.color.set(p.cast);
        if (matByName.mat_forklift_rim) matByName.mat_forklift_rim.color.set(p.rim);
        if (matByName.mat_forklift_caliper) matByName.mat_forklift_caliper.color.set(p.caliper);
        if (matByName.mat_forklift_worklight) {
            matByName.mat_forklift_worklight.color.set(lx);
            setDayEmissive(matByName.mat_forklift_worklight, lx, 0.25);
            setNightEmissive(matByName.mat_forklift_worklight, lx, 1.55);
        }
    });

    // 1. Single-Root Vehicle Chassis Pivot
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.bodyLen,
        width: L.bodyW,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.06 * S,
        trunkSlopeDrop: 0.04 * S,
        hoodLength: 0.42 * S,
        trunkLength: 0.56 * S,
        doorCutout: { zRear: L.stepRearZ, zFront: L.stepFrontZ, botY: L.stepFloorY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheelFront, clearance: 0.055 * S, tireWidth: L.tireWFront },
            { z: L.rearAxleZ, wheelRadius: L.rWheelRear, clearance: 0.055 * S, tireWidth: L.tireWRear }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('forklift_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    // Heavy Rear Counterweight & Tow Pocket
    const cwBody = markNamedPart(makeMesh('rear_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.98, 0.68 * S, 0.52 * S, 0.10 * S, 3, 2.3)), matCast));
    cwBody.position.set(0, L.groundClearance + 0.38 * S, -L.bodyLen * 0.5 - 0.10 * S);
    chassisPivot.add(cwBody);

    const cwCap = makeMesh('counterweight_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.90, 0.14 * S, 0.44 * S, 0.04 * S, 2, 2.4)), matBody);
    cwCap.position.set(0, L.groundClearance + 0.72 * S, -L.bodyLen * 0.5 - 0.08 * S);
    chassisPivot.add(cwCap);

    const rearGrille = makeMesh('rear_vent_grille', makeRecessedPanel(0.56 * S, 0.22 * S, 0.08 * S, 0.025 * S, 0.04 * S, 0.008 * S), matSteel);
    rearGrille.rotation.y = Math.PI;
    rearGrille.position.set(0, L.groundClearance + 0.54 * S, -L.bodyLen * 0.5 - 0.34 * S);
    chassisPivot.add(rearGrille);

    const towPin = makeMesh('rear_tow_pin', makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.11 * S], [0.044 * S, 0.11 * S], [0.044 * S, 0.14 * S], [0, 0.14 * S]], 10), matChrome);
    towPin.position.set(0, L.groundClearance + 0.16 * S, -L.bodyLen * 0.5 - 0.35 * S);
    chassisPivot.add(towPin);

    mountSurfaceDecal('rear_hazard_decal', cwBody, decalRearHazard, [0.76 * S, 0.26 * S], { face: '-z', surfaceOffset: 0.005 * S, offsetUV: [0, -0.14 * S] });

    // Side Boarding Steps & Side Flank Liveries
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stepPlate = makeMesh(`side_step_${tag}`, makeRoundedBox(0.14 * S, 0.036 * S, 0.54 * S, 0.008 * S, 2, 2.4), matCast);
        stepPlate.position.set(sgn * (L.bodyW * 0.5 - 0.04 * S), L.stepFloorY - 0.06 * S, 0.04 * S);
        const sideSkirt = makeMesh(`side_bumper_trim_${tag}`, makeRoundedBox(0.05 * S, 0.18 * S, 0.62 * S, 0.012 * S, 2, 2.4), matCast);
        sideSkirt.position.set(sgn * (L.bodyW * 0.5 + 0.01 * S), L.groundClearance + 0.11 * S, 0.04 * S);
        const sidePanel = makeMesh(`side_livery_panel_${tag}`, makeRoundedBox(0.04 * S, 0.28 * S, 0.56 * S, 0.010 * S, 2, 2.5), matBody);
        sidePanel.position.set(sgn * (L.bodyW * 0.5 + 0.005 * S), L.beltlineY - 0.16 * S, -0.56 * S);
        chassisPivot.add(stepPlate, sideSkirt, sidePanel);
        mountSurfaceDecal(`side_livery_decal_${tag}`, sidePanel, decalSideLivery, [0.48 * S, 0.22 * S], { face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S });
    }

    // Rear LPG Propane Tank (Hero Asymmetric Mechanical Detail on Counterweight Deck)
    const lpgGroup = makeMesh('lpg_tank_body', makeLatheProfile([
        [0, -0.34 * S], [0.10 * S, -0.33 * S], [0.15 * S, -0.26 * S], [0.155 * S, 0.26 * S], [0.10 * S, 0.33 * S], [0, 0.34 * S]
    ], 14), matTank);
    lpgGroup.rotation.z = Math.PI * 0.5;
    lpgGroup.position.set(0, L.groundClearance + 0.94 * S, -L.bodyLen * 0.5 - 0.04 * S);
    chassisPivot.add(lpgGroup);

    const lpgValve = makeMesh('lpg_tank_valve', makeRoundedBox(0.10 * S, 0.10 * S, 0.10 * S, 0.015 * S, 2, 2.4), matChrome);
    lpgValve.position.set(0.36 * S, L.groundClearance + 0.94 * S, -L.bodyLen * 0.5 - 0.04 * S);
    chassisPivot.add(lpgValve);

    for (const bx of [-0.20 * S, 0.20 * S]) {
        const strap = makeMesh(`lpg_strap_${bx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.16 * S, 0.016 * S, 6, 16), matCast);
        strap.rotation.y = Math.PI * 0.5;
        strap.position.set(bx, L.groundClearance + 0.94 * S, -L.bodyLen * 0.5 - 0.04 * S);
        chassisPivot.add(strap);
    }

    const fuelHose = makeMesh('lpg_fuel_hose', makeTaperedTube([
        [0.36 * S, L.groundClearance + 0.92 * S, -L.bodyLen * 0.5 - 0.04 * S],
        [0.44 * S, L.groundClearance + 0.82 * S, -L.bodyLen * 0.5 + 0.10 * S],
        [0.34 * S, L.groundClearance + 0.68 * S, -L.bodyLen * 0.5 + 0.32 * S]
    ], 0.018 * S, 10, 6), matCast);
    chassisPivot.add(fuelHose);

    // 2. Operator Compartment: Floorboard, Pedals, Bucket Seat, Steering Column, Dash & Hydraulic Levers
    const floorMat = makeMesh('operator_floorboard', makeRoundedBox(L.bodyW * 0.84, 0.04 * S, 0.74 * S, 0.01 * S, 2, 2.4), matCast);
    floorMat.position.set(0, L.stepFloorY + 0.015 * S, 0.06 * S);
    const engineHood = makeMesh('engine_hood_riser', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.32 * S, 0.64 * S, 0.04 * S, 2, 2.3)), matCast);
    engineHood.position.set(0, L.stepFloorY + 0.18 * S, -0.32 * S);
    chassisPivot.add(floorMat, engineHood);

    // Operator Suspension Bucket Seat
    const seatCushion = markNamedPart(makeMesh('driver_seat_cushion', makeRoundedBox(0.48 * S, 0.11 * S, 0.46 * S, 0.03 * S, 2, 2.3), matSeat));
    seatCushion.position.set(0, L.stepFloorY + 0.38 * S, -0.26 * S);
    const seatBack = makeMesh('driver_seat_back', makeRoundedBox(0.46 * S, 0.48 * S, 0.10 * S, 0.03 * S, 2, 2.3), matSeat);
    seatBack.rotation.x = -0.14;
    seatBack.position.set(0, L.stepFloorY + 0.63 * S, -0.48 * S);
    const seatHeadrest = makeMesh('driver_seat_headrest', makeRoundedBox(0.28 * S, 0.16 * S, 0.08 * S, 0.025 * S, 2, 2.3), matSeat);
    seatHeadrest.position.set(0, L.stepFloorY + 0.94 * S, -0.52 * S);
    chassisPivot.add(seatCushion, seatBack, seatHeadrest);

    for (const sgn of [-1, 1]) {
        const armrest = makeMesh(`seat_armrest_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.06 * S, 0.05 * S, 0.30 * S, 0.015 * S, 2, 2.4), matSeat);
        armrest.position.set(sgn * 0.26 * S, L.stepFloorY + 0.56 * S, -0.32 * S);
        chassisPivot.add(armrest);
    }

    // Front Cowl, Instrument Console & Steering Column
    const frontCowl = makeMesh('front_dashboard_cowl', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.86, 0.46 * S, 0.38 * S, 0.045 * S, 2, 2.3)), matCast);
    frontCowl.position.set(0, L.beltlineY + 0.16 * S, 0.56 * S);
    chassisPivot.add(frontCowl);

    const dashPod = makeMesh('dash_instrument_pod', makeRoundedBox(0.38 * S, 0.18 * S, 0.12 * S, 0.02 * S, 2, 2.4), matSteel);
    dashPod.rotation.x = -0.45;
    dashPod.position.set(0, L.beltlineY + 0.40 * S, 0.48 * S);
    chassisPivot.add(dashPod);
    mountSurfaceDecal('dash_screen_decal', dashPod, decalDashScreen, [0.32 * S, 0.13 * S], { face: '-z', surfaceOffset: 0.0045 * S });

    makeStrutBetween('steering_column', [0, L.stepFloorY + 0.18 * S, 0.54 * S], [0, L.beltlineY + 0.36 * S, 0.28 * S], 0.036 * S, matCast, { parent: chassisPivot });
    const steerWheel = markNamedPart(makeMesh('steering_wheel_rim', new THREE.TorusGeometry(0.16 * S, 0.020 * S, 8, 18), matSeat));
    steerWheel.rotation.x = Math.PI * 0.5 - 0.52;
    steerWheel.position.set(0, L.beltlineY + 0.38 * S, 0.26 * S);
    const steerHub = makeMesh('steering_wheel_hub', makeRoundedBox(0.09 * S, 0.06 * S, 0.09 * S, 0.02 * S, 2, 2.4), matCast);
    steerHub.rotation.x = -0.52;
    steerHub.position.set(0, L.beltlineY + 0.38 * S, 0.26 * S);
    const spinnerKnob = makeMesh('steering_spinner_knob', makeLatheProfile([[0, 0], [0.022 * S, 0.01 * S], [0.026 * S, 0.045 * S], [0, 0.055 * S]], 8), matChrome);
    spinnerKnob.position.set(0.12 * S, L.beltlineY + 0.43 * S, 0.22 * S);
    chassisPivot.add(steerWheel, steerHub, spinnerKnob);

    // 3 Right-Side Hydraulic Control Levers (Asymmetric Hero Detail)
    for (let i = 0; i < 3; i++) {
        const lx = -0.26 * S - i * 0.065 * S;
        const leverRod = makeStrutBetween(`hyd_lever_rod_${i + 1}`, [lx, L.beltlineY + 0.28 * S, 0.44 * S], [lx, L.beltlineY + 0.48 * S, 0.36 * S - i * 0.015 * S], 0.010 * S, matChrome, { parent: chassisPivot });
        const leverKnob = makeMesh(`hyd_lever_knob_${i + 1}`, makeRoundedBox(0.036 * S, 0.046 * S, 0.036 * S, 0.012 * S, 2, 2.5), i === 0 ? matExtinguisher : matSeat);
        leverKnob.position.set(lx, L.beltlineY + 0.49 * S, 0.36 * S - i * 0.015 * S);
        chassisPivot.add(leverKnob);
        void leverRod;
    }

    for (const px of [-0.14 * S, 0.08 * S]) {
        const pedal = makeMesh(`floor_pedal_${px > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.025 * S, 0.14 * S, 0.006 * S, 1, 2.4), matSteel);
        pedal.rotation.x = 0.45;
        pedal.position.set(px, L.stepFloorY + 0.09 * S, 0.36 * S);
        chassisPivot.add(pedal);
    }

    // 3. 4-Pillar ROPS Overhead Guard Cage, Roof Louvers, Worklights & Rotating Beacon
    const cageHalfW = L.bodyW * 0.44;
    const cageFrontZ = 0.56 * S;
    const cageRearZ = -0.82 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * cageHalfW;
        makeStrutBetween(`rops_front_pillar_${tag}`, [px, L.beltlineY + 0.08 * S, cageFrontZ + 0.06 * S], [px, L.cageTopY, cageFrontZ - 0.16 * S], 0.038 * S, matCast, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`rops_rear_pillar_${tag}`, [px, L.beltlineY - 0.02 * S, cageRearZ - 0.04 * S], [px, L.cageTopY, cageRearZ + 0.12 * S], 0.040 * S, matCast, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`rops_top_rail_${tag}`, [px, L.cageTopY, cageFrontZ - 0.16 * S], [px, L.cageTopY, cageRearZ + 0.12 * S], 0.038 * S, matCast, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`grab_handle_${tag}`, [px + sgn * 0.045 * S, L.beltlineY + 0.34 * S, cageFrontZ - 0.02 * S], [px + sgn * 0.045 * S, L.beltlineY + 0.72 * S, cageFrontZ - 0.08 * S], 0.015 * S, matBody, { parent: chassisPivot });

        // Upper A-Pillar LED Worklights
        const lampHousing = makeMesh(`worklight_housing_${tag}`, makeRoundedBox(0.13 * S, 0.10 * S, 0.09 * S, 0.018 * S, 2, 2.4), matCast);
        lampHousing.position.set(px + sgn * 0.04 * S, L.cageTopY - 0.18 * S, cageFrontZ - 0.04 * S);
        const lampLens = makeMesh(`worklight_lens_${tag}`, makeRoundedBox(0.10 * S, 0.072 * S, 0.022 * S, 0.008 * S, 1, 2.6), matWorkLight, false);
        lampLens.position.set(px + sgn * 0.04 * S, L.cageTopY - 0.18 * S, cageFrontZ + 0.010 * S);
        chassisPivot.add(lampHousing, lampLens);

        // Rear Combination Taillights on Rear Pillars
        const tailHousing = makeMesh(`taillight_housing_${tag}`, makeRoundedBox(0.08 * S, 0.18 * S, 0.06 * S, 0.014 * S, 2, 2.4), matCast);
        tailHousing.position.set(px, L.beltlineY + 0.56 * S, cageRearZ + 0.01 * S);
        const tailLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.056 * S, 0.14 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        tailLens.position.set(px, L.beltlineY + 0.56 * S, cageRearZ - 0.022 * S);
        chassisPivot.add(tailHousing, tailLens);
    }

    // Overhead Guard Cross-Bars & Louvers (Cleanly Stepped in Y to Avoid Z-Fighting)
    const roofHeaderF = makeMesh('rops_header_front', makeRoundedBox(cageHalfW * 2.08, 0.075 * S, 0.085 * S, 0.015 * S, 2, 2.4), matCast);
    roofHeaderF.position.set(0, L.cageTopY + 0.015 * S, cageFrontZ - 0.16 * S);
    const roofHeaderR = makeMesh('rops_header_rear', makeRoundedBox(cageHalfW * 2.08, 0.075 * S, 0.085 * S, 0.015 * S, 2, 2.4), matCast);
    roofHeaderR.position.set(0, L.cageTopY + 0.015 * S, cageRearZ + 0.12 * S);
    chassisPivot.add(roofHeaderF, roofHeaderR);

    for (let i = 0; i < 6; i++) {
        const zBar = (cageRearZ + 0.26 * S) + i * ((cageFrontZ - 0.30 * S - (cageRearZ + 0.26 * S)) / 5);
        const louver = makeMesh(`rops_roof_louver_${i + 1}`, makeRoundedBox(cageHalfW * 1.94, 0.028 * S, 0.055 * S, 0.006 * S, 1, 2.4), matSteel);
        louver.position.set(0, L.cageTopY + 0.010 * S, zBar);
        chassisPivot.add(louver);
    }

    // Asymmetric Fire Extinguisher on Rear-Left Pillar & Rearview Mirror on Front-Right
    const extBody = makeMesh('fire_extinguisher_body', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.058 * S, 0.28 * S], [0.032 * S, 0.33 * S], [0.020 * S, 0.37 * S], [0, 0.37 * S]], 10), matExtinguisher);
    extBody.position.set(cageHalfW + 0.065 * S, L.beltlineY + 0.18 * S, cageRearZ + 0.05 * S);
    const extBracket = makeMesh('fire_extinguisher_bracket', makeRoundedBox(0.06 * S, 0.24 * S, 0.04 * S, 0.008 * S, 1, 2.4), matCast);
    extBracket.position.set(cageHalfW + 0.025 * S, L.beltlineY + 0.34 * S, cageRearZ + 0.05 * S);
    const mirrorBack = makeMesh('rearview_mirror_back', makeRoundedBox(0.18 * S, 0.11 * S, 0.03 * S, 0.012 * S, 2, 2.4), matCast);
    mirrorBack.rotation.y = 0.32;
    mirrorBack.position.set(-cageHalfW + 0.12 * S, L.cageTopY - 0.10 * S, cageFrontZ - 0.14 * S);
    const mirrorGlass = makeMesh('rearview_mirror_glass', makeRoundedBox(0.15 * S, 0.085 * S, 0.012 * S, 0.006 * S, 1, 2.6), matMirrorGlass, false);
    mirrorGlass.rotation.y = 0.32;
    mirrorGlass.position.set(-cageHalfW + 0.12 * S, L.cageTopY - 0.10 * S, cageFrontZ - 0.155 * S);
    chassisPivot.add(extBody, extBracket, mirrorBack, mirrorGlass);

    // Roof Warning Beacon (Rotary Spinner Pivot)
    const beaconBase = makeMesh('beacon_pedestal', makeLatheProfile([[0, 0], [0.072 * S, 0], [0.068 * S, 0.045 * S], [0, 0.045 * S]], 12), matCast);
    beaconBase.position.set(0, L.cageTopY + 0.048 * S, cageRearZ + 0.12 * S);
    chassisPivot.add(beaconBase);

    const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_pivot', chassisPivot, [0, L.cageTopY + 0.095 * S, cageRearZ + 0.12 * S], {
        role: 'vfx_spinner', axes: ['y'], idleMotion: { spinRpm: 90, spinAxis: 'y' }
    }));
    const beaconCore = makeMesh('beacon_strobe_core', makeRoundedBox(0.044 * S, 0.075 * S, 0.028 * S, 0.008 * S, 1, 2.4), matBeaconCore, false);
    beaconCore.position.set(0, 0.042 * S, 0);
    beaconPivot.add(beaconCore);
    const beaconDome = makeMesh('beacon_amber_dome', makeLatheProfile([[0, 0], [0.062 * S, 0], [0.058 * S, 0.085 * S], [0.042 * S, 0.115 * S], [0, 0.125 * S]], 14), matBeaconGlass, false);
    beaconDome.position.set(0, L.cageTopY + 0.092 * S, cageRearZ + 0.12 * S);
    chassisPivot.add(beaconDome);

    // 4. Articulated Dual-Stage Lift Mast, Hydraulic Tilt Pistons & Fork Carriage
    const mastTiltPivot = markNamedPart(mountPivotAtLocal('mast_tilt_pivot', chassisPivot, [0, L.mastPivotY, L.mastPivotZ], {
        role: 'mast_tilt', axes: ['x'], limitsDeg: { x: [-8, 12] }
    }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const outerRail = makeMesh(`mast_outer_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.mastH, 0.16 * S, 0.014 * S, 2, 2.4)), matCast);
        outerRail.position.set(sgn * L.mastHalfW, L.mastH * 0.5 - 0.14 * S, 0);
        chassisPivot.add(makeStrutBetween(`mast_trunnion_mount_${tag}`, [sgn * L.mastHalfW, L.mastPivotY, L.bodyLen * 0.44], [sgn * L.mastHalfW, L.mastPivotY, L.mastPivotZ - 0.04 * S], 0.048 * S, matCast));
        mastTiltPivot.add(outerRail);

        // Coupled Hydraulic Tilt Cylinders (chassis_pivot -> mast_tilt_pivot)
        buildTelescopingPiston(
            `mast_tilt_piston_${tag}`,
            chassisPivot, [sgn * (L.mastHalfW - 0.02 * S), L.mastPivotY + 0.18 * S, 0.56 * S],
            mastTiltPivot, [sgn * (L.mastHalfW - 0.02 * S), 0.22 * S, -0.06 * S],
            [0.038 * S, 0.022 * S],
            { cylinder: matCast, rod: matChrome },
            { maxStrokeRatio: 1.6 }
        );
    }

    for (const frac of [0.06, 0.52, 0.96]) {
        const brace = makeMesh(`mast_outer_brace_${Math.round(frac * 100)}`, makeRoundedBox(L.mastHalfW * 2.04, 0.085 * S, 0.08 * S, 0.012 * S, 2, 2.4), matCast);
        brace.position.set(0, L.mastH * frac - 0.14 * S, -0.045 * S);
        mastTiltPivot.add(brace);
    }

    const centerLiftCyl = makeMesh('mast_center_lift_cyl', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, L.mastH * 0.86], [0, L.mastH * 0.86]], 12), matCast);
    centerLiftCyl.position.set(0, -0.10 * S, -0.01 * S);
    mastTiltPivot.add(centerLiftCyl);

    // Prismatic Inner Telescoping Mast Stage
    const mastInnerPivot = markNamedPart(mountPivotAtLocal('mast_inner_pivot', mastTiltPivot, [0, 0, 0], {
        role: 'mast_extension', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [0, L.innerMaxLift] }, defaultOpenRatio: liftAmount
    }));
    const mastInnerHost = makeOffsetGroup(mastInnerPivot, 'mast_inner_offset', { pos: [0, liftAmount * L.innerMaxLift, 0] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const innerRail = makeMesh(`mast_inner_rail_${tag}`, makeRoundedBox(0.068 * S, L.mastH * 0.92, 0.11 * S, 0.010 * S, 2, 2.4), matSteel);
        innerRail.position.set(sgn * (L.mastHalfW - 0.075 * S), L.mastH * 0.46 - 0.08 * S, 0.025 * S);
        const sheave = makeMesh(`mast_chain_sheave_${tag}`, makeLatheProfile([[0, -0.022 * S], [0.062 * S, -0.022 * S], [0.062 * S, 0.022 * S], [0, 0.022 * S]], 12), matChrome);
        sheave.rotation.z = Math.PI * 0.5;
        sheave.position.set(sgn * 0.16 * S, L.mastH * 0.88 - 0.08 * S, 0.04 * S);
        const liftChain = makeMesh(`mast_lift_chain_${tag}`, makeRoundedBox(0.028 * S, L.mastH * 0.86, 0.018 * S, 0.004 * S, 1, 2.4), matSteel);
        liftChain.position.set(sgn * 0.16 * S, L.mastH * 0.44 - 0.06 * S, 0.07 * S);
        mastInnerHost.add(innerRail, sheave, liftChain);
    }

    const innerTopBar = makeMesh('mast_inner_top_bar', makeRoundedBox(L.mastHalfW * 1.72, 0.075 * S, 0.09 * S, 0.012 * S, 2, 2.4), matSteel);
    innerTopBar.position.set(0, L.mastH * 0.90 - 0.08 * S, 0.025 * S);
    const centerLiftRod = makeMesh('mast_center_lift_rod', makeLatheProfile([[0, 0], [0.030 * S, 0], [0.030 * S, L.mastH * 0.88], [0, L.mastH * 0.88]], 10), matChrome);
    centerLiftRod.position.set(0, -0.06 * S, -0.01 * S);
    mastInnerHost.add(innerTopBar, centerLiftRod);

    // Prismatic Fork Carriage & Forged L-Shaped Forks
    const carriagePivot = markNamedPart(mountPivotAtLocal('carriage_pivot', mastInnerHost, [0, 0, 0.10 * S], {
        role: 'fork_lift', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [0, L.carriageMaxLift] }, defaultOpenRatio: liftAmount
    }));
    const carriageHost = makeOffsetGroup(carriagePivot, 'carriage_offset', { pos: [0, liftAmount * L.carriageMaxLift, 0] });

    const carriageBarTop = makeMesh('carriage_bar_top', makeRoundedBox(L.bodyW * 0.86, 0.095 * S, 0.065 * S, 0.012 * S, 2, 2.4), matCast);
    carriageBarTop.position.set(0, 0.24 * S, 0.04 * S);
    const carriageBarBot = makeMesh('carriage_bar_bot', makeRoundedBox(L.bodyW * 0.86, 0.095 * S, 0.065 * S, 0.012 * S, 2, 2.4), matCast);
    carriageBarBot.position.set(0, -0.10 * S, 0.04 * S);
    const backrestTop = makeMesh('load_backrest_top', makeRoundedBox(L.bodyW * 0.84, 0.048 * S, 0.045 * S, 0.010 * S, 2, 2.4), matCast);
    backrestTop.position.set(0, 0.84 * S, 0.035 * S);
    carriageHost.add(carriageBarTop, carriageBarBot, backrestTop);

    for (let i = -2; i <= 2; i++) {
        const bx = i * (L.bodyW * 0.19);
        const vertBar = makeMesh(`load_backrest_bar_${i + 3}`, makeRoundedBox(0.036 * S, 0.66 * S, 0.032 * S, 0.006 * S, 1, 2.4), matSteel);
        vertBar.position.set(bx, 0.54 * S, 0.035 * S);
        carriageHost.add(vertBar);
    }

    // Forged L-Shaped Tapered Forks (Extruded along X so 2D u->+Z, v->+Y)
    const forkPts = [
        [0.02 * S, 0.28 * S], [0.09 * S, 0.28 * S], [0.09 * S, -0.21 * S],
        [L.forkLen * 0.65, -0.21 * S], [L.forkLen, -0.245 * S], [L.forkLen, -0.265 * S],
        [0.02 * S, -0.265 * S]
    ];
    const forkGeo = makeBeveledExtrude(forkPts, 0.115 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 });
    for (const sgn of [-1, 1]) {
        const forkMesh = markNamedPart(makeMesh(`fork_tine_${sgn > 0 ? 'l' : 'r'}`, forkGeo, matSteel));
        forkMesh.position.set(sgn * L.forkHalfW, 0, 0.06 * S);
        carriageHost.add(forkMesh);
    }
    forkGeo.dispose();

    // Optional Structure Knob: Loaded Wooden Cargo Pallet + Strapped Crates
    if (hasCargoPallet) {
        const palletBaseY = -0.205 * S;
        const palletZ = 0.60 * S;
        for (const sx of [-0.42 * S, 0, 0.42 * S]) {
            const stringer = makeMesh(`pallet_stringer_${sx === 0 ? 'c' : sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.10 * S, 0.92 * S, 0.008 * S, 1, 2.4), matWood);
            stringer.position.set(sx, palletBaseY + 0.05 * S, palletZ);
            carriageHost.add(stringer);
        }
        for (let i = 0; i < 5; i++) {
            const pz = palletZ - 0.38 * S + i * 0.19 * S;
            const slat = makeMesh(`pallet_deck_slat_${i + 1}`, makeRoundedBox(1.02 * S, 0.026 * S, 0.13 * S, 0.006 * S, 1, 2.4), matWood);
            slat.position.set(0, palletBaseY + 0.115 * S, pz);
            carriageHost.add(slat);
        }
        const crateMain = markNamedPart(makeMesh('cargo_crate_main', bakeConvexEdgeHighlight(makeRoundedBox(0.88 * S, 0.56 * S, 0.78 * S, 0.022 * S, 2, 2.4)), matCrate));
        crateMain.position.set(0, palletBaseY + 0.405 * S, palletZ);
        const crateTop = makeMesh('cargo_crate_top', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.30 * S, 0.56 * S, 0.018 * S, 2, 2.4)), matCrate);
        crateTop.position.set(-0.10 * S, palletBaseY + 0.835 * S, palletZ - 0.04 * S);
        carriageHost.add(crateMain, crateTop);
        for (const bx of [-0.26 * S, 0.26 * S]) {
            const band = makeMesh(`cargo_strap_${bx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.58 * S, 0.80 * S, 0.005 * S, 1, 2.4), matCast);
            band.position.set(bx, palletBaseY + 0.405 * S, palletZ);
            carriageHost.add(band);
        }
    }

    // 5. Four Wheels (Front Drive + Rear Steerable Counterbalance Wheels, Radial-X AO)
    const wheelConfigs = [
        ['f', L.frontAxleZ, L.rWheelFront, L.tireWFront, L.trackHalfWFront, false],
        ['r', L.rearAxleZ, L.rWheelRear, L.tireWRear, L.trackHalfWRear, true]
    ];
    for (const [axleTag, zPos, rW, tW, trackHalf, canSteer] of wheelConfigs) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-trackHalf, rW, zPos], [trackHalf, rW, zPos], 0.046 * S, matCast, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * trackHalf, rW, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-45, 45] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * trackHalf, rW, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: rW, tireW: tW, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }

    // 6. Standard Hardware Sockets & Tight Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.stepFloorY + 0.44 * S, -0.24 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot', carriageHost, [0, -0.18 * S, 0.60 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tow_hitch', chassisPivot, [0, L.groundClearance + 0.22 * S, -L.bodyLen * 0.5 - 0.36 * S], [0, Math.PI, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_forklift_chassis', type: 'box', parentNode: chassisPivot,
        center: [0, L.cageTopY * 0.52, -0.08 * S], halfExtents: [L.bodyW * 0.54, L.cageTopY * 0.50, L.bodyLen * 0.58], layer: 'vehicle'
    });
    addCollider({
        name: 'col_forklift_mast', type: 'box', parentNode: mastTiltPivot,
        center: [0, L.mastH * 0.48, 0.02 * S], halfExtents: [L.mastHalfW + 0.08 * S, L.mastH * 0.52, 0.14 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_forklift_forks', type: 'box', parentNode: carriageHost,
        center: [0, -0.22 * S, L.forkLen * 0.54], halfExtents: [L.forkHalfW + 0.10 * S, 0.06 * S, L.forkLen * 0.52], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheelFront.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}