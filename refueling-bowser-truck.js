// Asset: refueling_bowser_truck | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Cab-Over Aviation Refueling Tanker
// Features: Openable cab doors, gullwing pump bay, rotary hose reel, 2/3-axle tandem switch, 512px JET A-1 livery

export const meta = {
    id: 'refueling_bowser_truck',
    name: 'Refueling Bowser Truck',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'refueling_service'],
    sceneTags: ['vehicle', 'truck', 'tanker', 'airport', 'aviation', 'refueling', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aviation_amber', options: ['aviation_amber', 'jet_white_blue', 'tarmac_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tankLength: { type: 'number', group: 'proportion', default: 2.55, min: 2.20, max: 3.00, step: 0.10 },
        axleCount: { type: 'select', group: 'structure', default: '3_axle', options: ['2_axle', '3_axle'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aviation Amber 6x4', values: { colorway: 'aviation_amber', accentColor: '', tankLength: 2.55, axleCount: '3_axle', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tarmac 4x2', values: { colorway: 'tarmac_red', accentColor: '', tankLength: 2.20, axleCount: '2_axle', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Jet-A1 Service', values: { colorway: 'jet_white_blue', accentColor: '', tankLength: 3.00, axleCount: '3_axle', openAmount: 0.7, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Ramp Ops', values: { colorway: 'aviation_amber', accentColor: '#FF9E2C', tankLength: 2.65, axleCount: '3_axle', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Regional 4x2 Open', values: { colorway: 'jet_white_blue', accentColor: '#00E5FF', tankLength: 2.40, axleCount: '2_axle', openAmount: 0.5, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['airport_baggage_tug', 'tarmac_pushback_tractor', 'airport_boarding_stairs', 'runway_fuel_hydrant_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aviation_amber', 'jet_white_blue', 'tarmac_red'], 'aviation_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tankLength = clamp(options.tankLength, 2.20, 3.00, 2.55);
    const axleCount = pick(options.axleCount, ['2_axle', '3_axle'], '3_axle');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tankLength, axleCount, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aviation_amber: { cab: '#E59A24', tank: '#EEF3F8', stripe: '#2B3440', trim: '#252B33', rim: '#C4CFD9', caliper: '#D94336', beacon: '#FF9E2C', fleet: 'JET A-1' },
        jet_white_blue: { cab: '#EEF5FB', tank: '#F2F6FA', stripe: '#2359B8', trim: '#232830', rim: '#BCC7D4', caliper: '#2F6FD6', beacon: '#FF9E2C', fleet: 'AVFUEL' },
        tarmac_red: { cab: '#C93B4B', tank: '#E6ECF2', stripe: '#E59A24', trim: '#22262E', rim: '#C8D1DB', caliper: '#FFBE0B', beacon: '#FF9E2C', fleet: 'AERO-91' }
    };
    const pal = PALETTES[colorway] || PALETTES.aviation_amber;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const headLightHex = '#FFF4D6';

    const cabLen = 1.44 * S;
    const gapCabTank = 0.24 * S;
    const tankL = tankLength * S;
    const rearOverhang = 0.30 * S;
    const totalLen = cabLen + gapCabTank + tankL + rearOverhang;
    const halfL = totalLen * 0.5;
    const cabFrontZ = halfL;
    const cabRearZ = cabFrontZ - cabLen;
    const tankFrontZ = cabRearZ - gapCabTank;
    const tankRearZ = tankFrontZ - tankL;
    const tankCenterZ = (tankFrontZ + tankRearZ) * 0.5;
    const isTandem = axleCount === '3_axle';
    const rWheel = 0.40 * S;
    const frontAxleZ = cabFrontZ - 0.72 * S;
    const rearAxle2Z = -halfL + 0.56 * S;
    const rearAxle1Z = isTandem ? (rearAxle2Z + 0.94 * S) : (-halfL + 0.84 * S);
    const rTankX = 0.92 * S;
    const rTankY = 0.62 * S;
    const deckY = 0.86 * S;
    const tankCenterY = deckY + 0.14 * S + rTankY;

    const L = strictLayout({
        S,
        length: totalLen,
        halfL,
        width: 2.02 * S,
        cabWidth: 1.96 * S,
        cabHalfW: 0.98 * S,
        groundClearance: 0.26 * S,
        deckY,
        doorBotY: 0.88 * S,
        beltlineY: 1.28 * S,
        roofY: 2.08 * S,
        cabFrontZ,
        cabRearZ,
        doorFrontZ: cabFrontZ - 0.20 * S,
        doorRearZ: cabRearZ + 0.16 * S,
        rWheel,
        tireW: 0.30 * S,
        trackHalfW: 0.86 * S,
        frontAxleZ,
        rearAxle1Z,
        rearAxle2Z,
        isTandem,
        tankL,
        tankFrontZ,
        tankRearZ,
        tankCenterZ,
        rTankX,
        rTankY,
        tankCenterY,
        tankTopY: tankCenterY + rTankY,
        rReel: 0.22 * S,
        rBeacon: 0.082 * S
    });

    const matCab = makeMat('mat_bowser_cab', 'primary_surface', {
        color: pal.cab, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.72, weathering: roleProfile.weatheringPreset
    });
    const matTank = makeMat('mat_bowser_tank', 'primary_surface', {
        color: pal.tank, roughness: 0.22, metalness: 0.28, hdrMetalness: 0.62, hdrClearcoat: 0.68, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_bowser_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.36, metalness: 0.12
    });
    const matTrim = makeMat('mat_bowser_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_bowser_rubber', 'secondary_trim', {
        color: '#20242B', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTire = makeMat('mat_bowser_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_bowser_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.55, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_bowser_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_bowser_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_bowser_steel', 'metal_hardware', {
        color: '#C6D1DC', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_bowser_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSafetyRed = makeMat('mat_bowser_safety_red', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.32, metalness: 0.12
    });
    const matGlass = makeMat('mat_bowser_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_bowser_headlight', 'emissive_core', {
        color: headLightHex, roughness: 0.12, metalness: 0.05,
        emissive: headLightHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: headLightHex, dayEmissiveIntensity: 0.25, nightEmissive: headLightHex, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_bowser_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.40,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.40, nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_bowser_taillight', 'emissive_core', {
        color: '#FF2E3D', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E3D', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2E3D', dayEmissiveIntensity: 0.24, nightEmissive: '#FF2E3D', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matLiveryDecal = makeCanvasDecal('decal_tank_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.62, w, h * 0.22);
        ctx.fillStyle = '#E59A24';
        ctx.fillRect(0, h * 0.56, w, h * 0.06);
        ctx.fillStyle = '#232830';
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.fleet, w * 0.06, h * 0.34, w * 0.58);
        ctx.fillStyle = '#C93B4B';
        ctx.save();
        ctx.translate(w * 0.82, h * 0.36);
        ctx.rotate(Math.PI * 0.25);
        ctx.fillRect(-44, -44, 88, 88);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 6;
        ctx.strokeRect(-38, -38, 76, 76);
        ctx.restore();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('1863', w * 0.82, h * 0.37, 68);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('FLAMMABLE · NO SMOKING', w * 0.06, h * 0.73, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.08 });

    const matChevronDecal = makeCanvasDecal('decal_rear_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#EEF5FB';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#C93B4B';
        for (let i = -2; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 64, h);
            ctx.lineTo(i * 64 + 32, h);
            ctx.lineTo(i * 64 + 64, 0);
            ctx.lineTo(i * 64 + 32, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(w * 0.34, h * 0.16, w * 0.32, h * 0.68);
        ctx.fillStyle = '#FFBE0B';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('UN 1863', w * 0.5, h * 0.52, w * 0.28);
    }, { width: 512, height: 128, transparent: false, roughness: 0.42, metalness: 0.04 });

    const matMeterDecal = makeCanvasDecal('decal_pump_meter', (ctx, w, h) => {
        ctx.fillStyle = '#141921';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B4654';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#0D262E';
        ctx.fillRect(26, 26, w * 0.56, h * 0.44);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText('14,280 L', w * 0.58, h * 0.24, w * 0.50);
        ctx.fillStyle = '#FFBE0B';
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('FLOW 850 L/MIN', 34, h * 0.56, w * 0.54);
        ctx.fillText('PSI: 48.5  OK', 34, h * 0.78, w * 0.54);
        for (const [cx, cy, label] of [[w * 0.78, h * 0.34, 'PSI'], [w * 0.78, h * 0.74, 'BAR']]) {
            ctx.beginPath();
            ctx.arc(cx, cy, 46, 0, Math.PI * 2);
            ctx.fillStyle = '#EEF5FB';
            ctx.fill();
            ctx.lineWidth = 6;
            ctx.strokeStyle = '#525964';
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + 24, cy - 22);
            ctx.strokeStyle = '#C93B4B';
            ctx.lineWidth = 5;
            ctx.stroke();
            ctx.fillStyle = '#1E2229';
            ctx.font = 'bold 18px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(label, cx, cy + 28, 52);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.04,
        dayEmissive: '#10343E', dayEmissiveIntensity: 0.35, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aviation_amber;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_bowser_cab) matByName.mat_bowser_cab.color.set(p.cab);
        if (matByName.mat_bowser_tank) matByName.mat_bowser_tank.color.set(p.tank);
        if (matByName.mat_bowser_stripe) matByName.mat_bowser_stripe.color.set(p.stripe);
        if (matByName.mat_bowser_rim) matByName.mat_bowser_rim.color.set(p.rim);
        if (matByName.mat_bowser_caliper) matByName.mat_bowser_caliper.color.set(p.caliper);
        if (matByName.mat_bowser_beacon) {
            matByName.mat_bowser_beacon.color.set(bx);
            setDayEmissive(matByName.mat_bowser_beacon, bx, 0.40);
            setNightEmissive(matByName.mat_bowser_beacon, bx, 1.65);
        }
    });

    // Single-root kinematic hierarchy: anim_root -> chassis_pivot
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Lower Chassis Frame with Carved Wheel Arches
    const axleDefs = [
        { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
        { z: L.rearAxle1Z, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
    ];
    if (L.isTandem) {
        axleDefs.push({ z: L.rearAxle2Z, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW });
    }
    const lowerChassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.deckY,
        hoodSlopeDrop: 0, trunkSlopeDrop: 0, hoodLength: 0.25 * S, trunkLength: 0.25 * S,
        axles: axleDefs
    });
    const lowerChassis = markNamedPart(makeMesh('bowser_lower_chassis', lowerChassisGeo, matTrim));
    chassisPivot.add(lowerChassis);
    lowerChassisGeo.dispose();

    // Heavy Front & Rear Bumpers + Tow Hooks
    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.06 * S, 0.24 * S, 0.20 * S, 0.028 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, L.halfL + 0.04 * S);
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.04 * S, 0.22 * S, 0.16 * S, 0.022 * S, 2, 2.4)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.16 * S, -L.halfL - 0.03 * S);
    chassisPivot.add(frontBumper, rearBumper);
    mountSurfaceDecal('rear_chevron_decal', rearBumper, matChevronDecal, [L.width * 0.86, 0.15 * S], { face: '-z', surfaceOffset: 0.005 * S });

    // 2. Cab-Over-Engine Lower Cowl, Rear Bulkhead, Floor & Greenhouse
    const cabLowerH = L.beltlineY - L.deckY;
    const cabFrontCowl = markNamedPart(makeMesh('cab_front_cowl', bakeConvexEdgeHighlight(makeRoundedBox(L.cabWidth, cabLowerH + 0.04 * S, (L.cabFrontZ - L.doorFrontZ) + 0.04 * S, 0.032 * S, 2, 2.4)), matCab));
    cabFrontCowl.position.set(0, L.deckY + cabLowerH * 0.5, (L.cabFrontZ + L.doorFrontZ) * 0.5);
    const cabRearWall = makeMesh('cab_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.cabWidth, cabLowerH + 0.04 * S, (L.doorRearZ - L.cabRearZ) + 0.04 * S, 0.028 * S, 2, 2.4)), matCab);
    cabRearWall.position.set(0, L.deckY + cabLowerH * 0.5, (L.doorRearZ + L.cabRearZ) * 0.5);
    const cabFloor = makeMesh('cab_floor_deck', makeRoundedBox(L.cabWidth - 0.16 * S, 0.08 * S, L.cabFrontZ - L.cabRearZ - 0.08 * S, 0.015 * S, 1, 2.4), matTrim);
    cabFloor.position.set(0, L.deckY + 0.02 * S, (L.cabFrontZ + L.cabRearZ) * 0.5);
    chassisPivot.add(cabFrontCowl, cabRearWall, cabFloor);

    // Front Radiator Grille & Headlight Clusters
    const grille = makeMesh('cab_front_grille', makeRecessedPanel(L.cabWidth * 0.62, 0.28 * S, 0.07 * S, 0.026 * S, 0.038 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.deckY + cabLowerH * 0.52, L.cabFrontZ + 0.025 * S);
    chassisPivot.add(grille);
    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.cabWidth * 0.54, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.4), matSteel);
        slat.position.set(0, L.deckY + cabLowerH * 0.34 + i * 0.078 * S, L.cabFrontZ + 0.042 * S);
        chassisPivot.add(slat);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.26 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.14 * S, 0.07 * S, 0.018 * S, 0.03 * S, 0.006 * S), matTrim);
        hlBezel.position.set(sgn * 0.68 * S, hlY, L.halfL + 0.085 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.21 * S, 0.085 * S, 0.022 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.68 * S, hlY, L.halfL + 0.106 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.13 * S, 0.065 * S, 0.018 * S, 0.028 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.72 * S, L.deckY - 0.04 * S, -L.halfL - 0.015 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.075 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.72 * S, L.deckY - 0.04 * S, -L.halfL - 0.038 * S);

        // Cab Side Entry Steps (cleanly ahead of front wheel arch)
        const step = makeMesh(`cab_step_${tag}`, makeRoundedBox(0.14 * S, 0.035 * S, 0.30 * S, 0.008 * S, 1, 2.4), matSteel);
        step.position.set(sgn * (L.width * 0.5 - 0.02 * S), L.groundClearance + 0.22 * S, L.cabFrontZ - 0.18 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens, step);
    }

    // Greenhouse, Openable Cab Doors (doorBotY >= 2 * rWheel + 0.06*S), Side Mirrors & Interior
    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.cabHalfW * 0.96, roofHalfW: L.cabHalfW * 0.88,
        frontBotZ: L.cabFrontZ - 0.03 * S, frontTopZ: L.cabFrontZ - 0.22 * S,
        rearBotZ: L.cabRearZ + 0.03 * S, rearTopZ: L.cabRearZ + 0.08 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matCab, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.cabHalfW, openAmount
        }, { body: matCab, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matCab, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.cabWidth, groundClearance: L.deckY - 0.14 * S, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S, hudColor: beaconHex
    }, { trim: matTrim });

    // Cab Roof Visor, Dual Amber Strobe Beacons & Asymmetric VHF Antenna
    const sunVisor = makeMesh('cab_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.cabWidth * 0.88, 0.06 * S, 0.24 * S, 0.015 * S, 2, 2.5)), matTrim);
    sunVisor.position.set(0, L.roofY - 0.02 * S, L.cabFrontZ - 0.16 * S);
    sunVisor.rotation.x = 0.22;
    chassisPivot.add(sunVisor);

    const beaconGeo = makeLatheProfile([
        [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.04 * S], [L.rBeacon * 0.86, 0.05 * S],
        [L.rBeacon * 0.78, 0.14 * S], [L.rBeacon * 0.45, 0.17 * S], [0, 0.175 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const base = makeMesh(`roof_beacon_base_${tag}`, makeRoundedBox(0.19 * S, 0.045 * S, 0.19 * S, 0.012 * S, 1, 2.4), matTrim);
        base.position.set(sgn * 0.56 * S, L.roofY + 0.02 * S, L.cabFrontZ - 0.46 * S);
        const dome = makeMesh(`roof_beacon_dome_${tag}`, beaconGeo, matBeacon, false);
        dome.position.set(sgn * 0.56 * S, L.roofY + 0.038 * S, L.cabFrontZ - 0.46 * S);
        chassisPivot.add(base, dome);
    }
    beaconGeo.dispose();

    // Asymmetric Roof VHF Antenna (+X side) & Cab-Back Vertical Exhaust (+X) + Air Snorkel (-X)
    const antBase = makeMesh('roof_vhf_base', makeRoundedBox(0.08 * S, 0.05 * S, 0.08 * S, 0.012 * S, 1, 2.4), matTrim);
    antBase.position.set(0.68 * S, L.roofY + 0.02 * S, L.cabRearZ + 0.22 * S);
    const antWhip = makeMesh('roof_vhf_whip', makeTaperedTube([[0, 0, 0], [0, 0.48 * S, -0.06 * S]], [0.012 * S, 0.005 * S], 6, 6), matSteel);
    antWhip.position.set(0.68 * S, L.roofY + 0.04 * S, L.cabRearZ + 0.22 * S);
    chassisPivot.add(antBase, antWhip);

    const exhaustStack = makeMesh('vertical_exhaust_stack', makeTaperedTube([
        [0.72 * S, L.deckY - 0.04 * S, L.cabRearZ - 0.10 * S],
        [0.72 * S, L.roofY + 0.18 * S, L.cabRearZ - 0.10 * S],
        [0.78 * S, L.roofY + 0.30 * S, L.cabRearZ - 0.16 * S]
    ], [0.052 * S, 0.050 * S, 0.042 * S], 10, 10), matSteel);
    const intakeSnorkel = makeMesh('cab_air_snorkel', makeRoundedBox(0.14 * S, 1.05 * S, 0.14 * S, 0.024 * S, 2, 2.4), matTrim);
    intakeSnorkel.position.set(-0.76 * S, L.deckY + 0.56 * S, L.cabRearZ - 0.08 * S);
    chassisPivot.add(exhaustStack, intakeSnorkel);

    // 3. Pressurized Elliptical Aviation Fuel Tank + Saddle Cradles + Stiffening Bands
    const halfTankL = L.tankL * 0.5;
    const tankLathePts = [
        [0, -halfTankL],
        [L.rTankX * 0.48, -halfTankL + 0.02 * S],
        [L.rTankX * 0.84, -halfTankL + 0.09 * S],
        [L.rTankX * 0.98, -halfTankL + 0.20 * S],
        [L.rTankX, -halfTankL + 0.32 * S],
        [L.rTankX, halfTankL - 0.32 * S],
        [L.rTankX * 0.98, halfTankL - 0.20 * S],
        [L.rTankX * 0.84, halfTankL - 0.09 * S],
        [L.rTankX * 0.48, halfTankL - 0.02 * S],
        [0, halfTankL]
    ];
    const tankGeo = makeLatheProfile(tankLathePts, 24, [1.0, 1.0, L.rTankY / L.rTankX]);
    tankGeo.rotateX(Math.PI * 0.5);
    const tankBody = markNamedPart(makeMesh('bowser_fuel_tank', tankGeo, matTank));
    tankBody.position.set(0, L.tankCenterY, L.tankCenterZ);
    chassisPivot.add(tankBody);
    tankGeo.dispose();

    // Tank Flank 512px JET A-1 Livery Decals (Left & Right)
    const decalW = Math.min(L.tankL * 0.68, 1.95 * S);
    const decalH = L.rTankY * 0.92;
    mountSurfaceDecal('tank_livery_l', tankBody, matLiveryDecal, [decalW, decalH], { face: '+x', surfaceOffset: 0.005 * S, conformToSurface: 'auto' });
    mountSurfaceDecal('tank_livery_r', tankBody, matLiveryDecal, [decalW, decalH], { face: '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto' });

    // Tank Structural Saddle Cradles & Circumferential Weld Bands
    const bandGeo = new THREE.TorusGeometry(L.rTankX + 0.012 * S, 0.022 * S, 8, 28);
    bandGeo.scale(1.0, L.rTankY / L.rTankX, 1.0);
    for (let i = 0; i < 3; i++) {
        const u = (i - 1) * 0.34;
        const zBand = L.tankCenterZ + u * L.tankL;
        const band = makeMesh(`tank_ring_band_${i}`, bandGeo, matStripe);
        band.position.set(0, L.tankCenterY, zBand);
        const cradle = makeMesh(`tank_cradle_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.82, 0.28 * S, 0.16 * S, 0.022 * S, 2, 2.4)), matTrim);
        cradle.position.set(0, L.deckY + 0.12 * S, zBand);
        chassisPivot.add(band, cradle);
    }
    bandGeo.dispose();

    // 4. Top-Down Polish: Catwalk Grating, 3 Manway Domes, Guardrails & Rear Ladder
    const catwalkLen = L.tankL - 0.36 * S;
    const catwalkDeck = markNamedPart(makeMesh('top_catwalk_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.045 * S, catwalkLen, 0.012 * S, 1, 2.5)), matSteel));
    catwalkDeck.position.set(0, L.tankTopY + 0.015 * S, L.tankCenterZ);
    chassisPivot.add(catwalkDeck);

    const hatchGeo = makeLatheProfile([
        [0, 0], [0.17 * S, 0], [0.17 * S, 0.055 * S], [0.145 * S, 0.08 * S], [0.06 * S, 0.105 * S], [0, 0.11 * S]
    ], 14);
    for (let i = 0; i < 3; i++) {
        const zHatch = L.tankCenterZ + (i - 1) * (catwalkLen * 0.32);
        const hatch = makeMesh(`manway_hatch_${i}`, hatchGeo, matBrass);
        hatch.position.set(0, L.tankTopY + 0.028 * S, zHatch);
        chassisPivot.add(hatch);
    }
    hatchGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * 0.42 * S;
        const railTopY = L.tankTopY + 0.22 * S;
        makeStrutBetween(`catwalk_rail_${tag}`, [rx, railTopY, L.tankCenterZ - catwalkLen * 0.46], [rx, railTopY, L.tankCenterZ + catwalkLen * 0.46], 0.016 * S, matSteel, { parent: chassisPivot });
        for (let p = 0; p < 3; p++) {
            const zp = L.tankCenterZ + (p - 1) * (catwalkLen * 0.44);
            makeStrutBetween(`catwalk_post_${tag}_${p}`, [rx, L.tankTopY - 0.04 * S, zp], [rx, railTopY, zp], 0.014 * S, matSteel, { parent: chassisPivot });
        }
    }

    // Asymmetric Rear Access Ladder (-X side) + Rear Work Lights + Fire Extinguisher (+X side)
    const ladZ = L.tankRearZ - 0.06 * S;
    for (const dx of [-0.14 * S, 0.14 * S]) {
        makeStrutBetween(`rear_ladder_rail_${dx > 0 ? 'i' : 'o'}`, [-0.36 * S + dx, L.deckY - 0.02 * S, ladZ], [-0.36 * S + dx, L.tankTopY + 0.22 * S, ladZ + 0.08 * S], 0.016 * S, matSteel, { parent: chassisPivot });
    }
    for (let r = 0; r < 6; r++) {
        const t = (r + 0.5) / 6;
        const ry = L.deckY + t * (L.tankTopY + 0.08 * S - L.deckY);
        const rz = ladZ + t * 0.08 * S;
        makeStrutBetween(`rear_ladder_rung_${r}`, [-0.50 * S, ry, rz], [-0.22 * S, ry, rz], 0.012 * S, matSteel, { parent: chassisPivot });
    }

    const extCyl = makeMesh('rear_fire_extinguisher', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.072 * S, 0.32 * S], [0.042 * S, 0.38 * S], [0, 0.39 * S]], 12), matSafetyRed);
    extCyl.position.set(0.68 * S, L.deckY + 0.02 * S, -L.halfL + 0.14 * S);
    const extBracket = makeMesh('rear_ext_bracket', makeRoundedBox(0.16 * S, 0.12 * S, 0.12 * S, 0.015 * S, 1, 2.4), matTrim);
    extBracket.position.set(0.68 * S, L.deckY + 0.16 * S, -L.halfL + 0.20 * S);
    chassisPivot.add(extCyl, extBracket);

    // 5. Left-Side (+X) Interactive Pump & Meter Cabinet (Gullwing Door Pivot)
    const pumpZ = (L.frontAxleZ + L.rearAxle1Z) * 0.5 + 0.12 * S;
    const pumpW = 0.78 * S;
    const pumpH = 0.44 * S;
    const pumpBay = markNamedPart(makeMesh('pump_cabinet_bay', makeRecessedPanel(0.24 * S, pumpH, pumpW, 0.032 * S, 0.14 * S, 0.010 * S, { upAxis: '+x' }), matTrim));
    pumpBay.position.set(L.width * 0.5 - 0.10 * S, L.deckY - 0.24 * S, pumpZ);
    chassisPivot.add(pumpBay);

    const meterBoard = makeMesh('pump_meter_board', makeRoundedBox(0.03 * S, 0.28 * S, 0.52 * S, 0.006 * S, 1, 2.4), matTrim);
    meterBoard.position.set(L.width * 0.5 - 0.12 * S, L.deckY - 0.22 * S, pumpZ);
    chassisPivot.add(meterBoard);
    mountSurfaceDecal('pump_meter_decal', meterBoard, matMeterDecal, [0.48 * S, 0.24 * S], { face: '+x', surfaceOffset: 0.005 * S });

    for (let v = 0; v < 2; v++) {
        const vz = pumpZ - 0.20 * S + v * 0.40 * S;
        const valve = makeMesh(`pump_valve_wheel_${v}`, new THREE.TorusGeometry(0.055 * S, 0.014 * S, 6, 12), matSafetyRed);
        valve.rotation.y = Math.PI * 0.5;
        valve.position.set(L.width * 0.5 - 0.06 * S, L.deckY - 0.36 * S, vz);
        chassisPivot.add(valve);
    }

    const pumpDoorPivot = markNamedPart(mountPivotAtLocal('pump_door_pivot', chassisPivot, [L.width * 0.5 + 0.02 * S, L.deckY - 0.04 * S, pumpZ], {
        role: 'service_hatch', order: 'XYZ', axes: ['z'], limitsDeg: { z: [0, 95] }, defaultOpenRatio: openAmount
    }));
    const pumpDoorHost = makeOffsetGroup(pumpDoorPivot, 'pump_door_offset', { rot: [0, 0, openAmount * 1.32] });
    const pumpDoorPanel = makeMesh('pump_door_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, pumpH * 0.94, pumpW * 0.94, 0.012 * S, 2, 2.4)), matCab);
    pumpDoorPanel.position.set(0.012 * S, -pumpH * 0.47, 0);
    const pumpHandle = makeMesh('pump_door_handle', makeRoundedBox(0.028 * S, 0.04 * S, 0.16 * S, 0.008 * S, 1, 2.4), matSteel);
    pumpHandle.position.set(0.042 * S, -pumpH * 0.80, 0);
    pumpDoorHost.add(pumpDoorPanel, pumpHandle);

    // 6. Right-Side (-X) Interactive Aviation Refueling Hose Reel Pivot + Fuel Nozzle
    const reelHousing = makeMesh('hose_reel_housing', makeRecessedPanel(0.26 * S, 0.48 * S, 0.72 * S, 0.032 * S, 0.15 * S, 0.010 * S, { upAxis: '-x' }), matTrim);
    reelHousing.position.set(-L.width * 0.5 + 0.10 * S, L.deckY - 0.24 * S, pumpZ);
    chassisPivot.add(reelHousing);

    const hoseReelPivot = markNamedPart(mountPivotAtLocal('hose_reel_pivot', chassisPivot, [-L.width * 0.5 + 0.06 * S, L.deckY - 0.24 * S, pumpZ], {
        role: 'hose_reel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const hoseReelHost = makeOffsetGroup(hoseReelPivot, 'hose_reel_offset', { rot: [openAmount * 1.2, 0, 0] });
    const reelDrumGeo = makeLatheProfile([
        [0, -0.10 * S], [L.rReel, -0.10 * S], [L.rReel, -0.075 * S], [L.rReel * 0.82, -0.075 * S],
        [L.rReel * 0.82, 0.075 * S], [L.rReel, 0.075 * S], [L.rReel, 0.10 * S], [0, 0.10 * S]
    ], 16);
    reelDrumGeo.rotateZ(Math.PI * 0.5);
    const reelDrum = makeMesh('hose_reel_drum', reelDrumGeo, matBrass);
    reelDrumGeo.dispose();
    const hoseCoil = makeMesh('refuel_hose_coil', new THREE.TorusGeometry(L.rReel * 0.72, 0.045 * S, 8, 18), matRubber);
    hoseCoil.rotation.y = Math.PI * 0.5;
    const nozzleBody = makeMesh('refuel_nozzle_head', makeRoundedBox(0.08 * S, 0.09 * S, 0.22 * S, 0.018 * S, 1, 2.4), matSteel);
    nozzleBody.position.set(-0.08 * S, -0.16 * S, 0.18 * S);
    hoseReelHost.add(reelDrum, hoseCoil, nozzleBody);

    // 7. Heavy Axles, Fender Flares & Steerable / Tandem Wheels (radial_x AO)
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleConfigs = [
        ['f', L.frontAxleZ, true],
        ['r1', L.rearAxle1Z, false]
    ];
    if (L.isTandem) axleConfigs.push(['r2', L.rearAxle2Z, false]);

    for (const [axleTag, zPos, canSteer] of axleConfigs) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, {
                tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
            });
        }
    }
    flareGeo.dispose();

    // 8. Standard Sockets & Analytical Physics Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.deckY + 0.16 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('fuel_hose_port', hoseReelHost, [-0.10 * S, -0.16 * S, 0.28 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(lowerChassis, { name: 'col_bowser_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_bowser_cab', type: 'box', parentNode: chassisPivot,
        center: [0, (L.deckY + L.roofY) * 0.5, (L.cabFrontZ + L.cabRearZ) * 0.5],
        halfExtents: [L.cabHalfW, (L.roofY - L.deckY) * 0.5, (L.cabFrontZ - L.cabRearZ) * 0.5],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_bowser_tank', type: 'capsule', parentNode: chassisPivot,
        center: [0, L.tankCenterY, L.tankCenterZ],
        radius: L.rTankX * 0.92, height: L.tankL, axis: 'z',
        layer: 'vehicle'
    });

    const effectiveRearAxleZ = L.isTandem ? (L.rearAxle1Z + L.rearAxle2Z) * 0.5 : L.rearAxle1Z;

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - effectiveRearAxleZ).toFixed(4))
        }
    });
}