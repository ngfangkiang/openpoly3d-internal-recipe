// Asset: emergency_fire_truck | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Stylized Hero Fire Engine

export const meta = {
    id: 'emergency_fire_truck',
    name: 'Emergency Ladder Fire Truck',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'turret_aim', 'hydraulic_boom'],
    sceneTags: ['vehicle', 'fire_truck', 'emergency', 'rescue', 'aerial_ladder', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_engine', options: ['crimson_engine', 'lime_airport', 'vintage_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 6.2, min: 5.6, max: 6.8, step: 0.2 },
        hasAerialLadder: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ladder Engine 01', values: { colorway: 'crimson_engine', accentColor: '', chassisLength: 6.2, hasAerialLadder: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pumper', values: { colorway: 'crimson_engine', accentColor: '', chassisLength: 5.6, hasAerialLadder: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Deployed Aerial', values: { colorway: 'crimson_engine', accentColor: '', chassisLength: 6.8, hasAerialLadder: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Airport Rescue', values: { colorway: 'lime_airport', accentColor: '#00E5FF', chassisLength: 6.4, hasAerialLadder: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heritage Pumper Open', values: { colorway: 'vintage_gold', accentColor: '#FF9E2C', chassisLength: 6.0, hasAerialLadder: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['emergency_ambulance_van', 'emergency_rescue_helicopter', 'emergency_fire_hydrant', 'emergency_firefighter_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_engine', 'lime_airport', 'vintage_gold'], 'crimson_engine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 5.6, 6.8, 6.2);
    const hasAerialLadder = options.hasAerialLadder !== undefined ? Boolean(options.hasAerialLadder) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasAerialLadder, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_engine: { body: '#C82333', stripe: '#F4F7FA', trim: '#252A34', shutter: '#AEB8C4', brass: '#D4A24C', rim: '#C8D2DC', caliper: '#FF9E2C', sirenA: '#FF2A3C', sirenB: '#00B4FF' },
        lime_airport: { body: '#A4CE2B', stripe: '#1E242B', trim: '#232830', shutter: '#9EA8B4', brass: '#D4A24C', rim: '#B8C2CC', caliper: '#E63946', sirenA: '#FF3B30', sirenB: '#00E5FF' },
        vintage_gold: { body: '#9E1B28', stripe: '#F3D078', trim: '#282320', shutter: '#B7B0A4', brass: '#E0B252', rim: '#D4A24C', caliper: '#C93B4B', sirenA: '#FF2A3C', sirenB: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_engine;
    const sirenBHex = resolveHex(accentColor, pal.sirenB);

    const len = chassisLength * S;
    const halfL = len * 0.5;
    const rWheelVal = 0.48 * S;
    const doorBotYVal = rWheelVal * 2 + 0.06 * S;
    const cabRearZVal = halfL - 1.98 * S;
    const bodyFrontZVal = cabRearZVal - 0.08 * S;
    const bodyRearZVal = -halfL + 0.08 * S;

    const L = strictLayout({
        S,
        length: len,
        halfL,
        width: 2.24 * S,
        halfW: 1.12 * S,
        groundClearance: 0.34 * S,
        rWheel: rWheelVal,
        tireW: 0.32 * S,
        trackHalfW: 0.96 * S,
        frontAxleZ: halfL - 1.10 * S,
        rearAxleZ: -halfL + 1.32 * S,
        doorFrontZ: halfL - 0.14 * S,
        doorRearZ: halfL - 1.24 * S,
        doorBotY: doorBotYVal,
        beltlineY: 1.62 * S,
        roofY: 2.48 * S,
        cabRearZ: cabRearZVal,
        bodyFrontZ: bodyFrontZVal,
        bodyRearZ: bodyRearZVal,
        bodyLen: bodyFrontZVal - bodyRearZVal,
        bodyCenterZ: (bodyFrontZVal + bodyRearZVal) * 0.5,
        deckY: 2.24 * S,
        turretZ: -halfL + 1.38 * S,
        trunnionH: 0.54 * S,
        baseLadderLen: Math.max(2.9 * S, len * 0.52),
        flyLadderLen: Math.max(2.4 * S, len * 0.44),
        ladderW: 0.56 * S,
        hasAerialLadder
    });

    const matBody = makeMat('mat_fire_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.22,
        metalness: 0.16, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
    });
    const matStripe = makeMat('mat_fire_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.34, metalness: 0.08 });
    const matTrim = makeMat('mat_fire_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'panel_lines'
    });
    const matShutter = makeMat('mat_fire_shutter', 'metal_hardware', {
        color: pal.shutter, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_fire_chrome', 'metal_hardware', {
        color: '#DDE5EE', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_fire_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLadder = makeMat('mat_fire_ladder', 'metal_hardware', {
        color: '#D2DBE4', roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90
    });
    const matHose = makeMat('mat_fire_hose', 'cloth_accent', {
        color: '#D9A74A', roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTire = makeMat('mat_fire_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_fire_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_fire_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_fire_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_fire_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.16, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_fire_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.28, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matSirenRed = makeMat('mat_fire_siren_red', 'emissive_core', {
        color: pal.sirenA, roughness: 0.12, metalness: 0.05,
        emissive: pal.sirenA, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: pal.sirenA, dayEmissiveIntensity: 0.35, nightEmissive: pal.sirenA, nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matSirenBlue = makeMat('mat_fire_siren_blue', 'emissive_core', {
        color: sirenBHex, roughness: 0.12, metalness: 0.05,
        emissive: sirenBHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: sirenBHex, dayEmissiveIntensity: 0.35, nightEmissive: sirenBHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matAmber = makeMat('mat_fire_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });

    const decalSideLivery = makeCanvasDecal('decal_fire_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.30, w, h * 0.38);
        ctx.fillStyle = pal.brass;
        ctx.fillRect(0, h * 0.24, w, h * 0.06);
        ctx.fillRect(0, h * 0.68, w, h * 0.06);
        ctx.fillStyle = '#1D222A';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESCUE ENGINE 01', w * 0.54, h * 0.49, w * 0.72);
        const cx = w * 0.12;
        const cy = h * 0.49;
        ctx.fillStyle = '#C82333';
        ctx.beginPath();
        ctx.arc(cx, cy, h * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('FD', cx, cy + 2, h * 0.34);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.06 });

    const decalRearChevron = makeCanvasDecal('decal_fire_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#C82333';
        const stripeW = 48;
        for (let i = -h; i < w + h; i += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(w * 0.5, i);
            ctx.lineTo(0, i + w * 0.5);
            ctx.lineTo(0, i + w * 0.5 + stripeW);
            ctx.lineTo(w * 0.5, i + stripeW);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(w * 0.5, i);
            ctx.lineTo(w, i + w * 0.5);
            ctx.lineTo(w, i + w * 0.5 + stripeW);
            ctx.lineTo(w * 0.5, i + stripeW);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#1F242C';
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);
    }, { width: 512, height: 256, transparent: false, roughness: 0.36, metalness: 0.04 });

    const decalPumpPanel = makeCanvasDecal('decal_pump_panel', (ctx, w, h) => {
        ctx.fillStyle = '#2A303A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        const gaugeCenters = [0.22, 0.50, 0.78];
        for (const gx of gaugeCenters) {
            ctx.fillStyle = '#F4F7FA';
            ctx.beginPath();
            ctx.arc(w * gx, h * 0.34, h * 0.18, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#D4A24C';
            ctx.lineWidth = 5;
            ctx.stroke();
            ctx.strokeStyle = '#C82333';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(w * gx, h * 0.34);
            ctx.lineTo(w * gx + h * 0.11, h * 0.25);
            ctx.stroke();
        }
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(w * 0.10, h * 0.64, w * 0.80, h * 0.10);
        ctx.fillStyle = '#1A1E24';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PUMP PSI 150', w * 0.5, h * 0.69, w * 0.74);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(w * 0.14, h * 0.80, w * 0.20, h * 0.10);
        ctx.fillStyle = '#56A846';
        ctx.fillRect(w * 0.40, h * 0.80, w * 0.20, h * 0.10);
        ctx.fillStyle = '#C82333';
        ctx.fillRect(w * 0.66, h * 0.80, w * 0.20, h * 0.10);
    }, { width: 512, height: 256, transparent: false, roughness: 0.35, metalness: 0.12 });

    const decalRoofUnit = makeCanvasDecal('decal_roof_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 160px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('E-01', w * 0.5, h * 0.52, w * 0.90);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_engine;
        const sb = rHex(applied.accentColor, p.sirenB);
        if (matByName.mat_fire_body) matByName.mat_fire_body.color.set(p.body);
        if (matByName.mat_fire_stripe) matByName.mat_fire_stripe.color.set(p.stripe);
        if (matByName.mat_fire_trim) matByName.mat_fire_trim.color.set(p.trim);
        if (matByName.mat_fire_shutter) matByName.mat_fire_shutter.color.set(p.shutter);
        if (matByName.mat_fire_brass) matByName.mat_fire_brass.color.set(p.brass);
        if (matByName.mat_fire_rim) matByName.mat_fire_rim.color.set(p.rim);
        if (matByName.mat_fire_caliper) matByName.mat_fire_caliper.color.set(p.caliper);
        if (matByName.mat_fire_siren_red) {
            matByName.mat_fire_siren_red.color.set(p.sirenA);
            setDayEmissive(matByName.mat_fire_siren_red, p.sirenA, 0.35);
            setNightEmissive(matByName.mat_fire_siren_red, p.sirenA, 1.6);
        }
        if (matByName.mat_fire_siren_blue) {
            matByName.mat_fire_siren_blue.color.set(sb);
            setDayEmissive(matByName.mat_fire_siren_blue, sb, 0.35);
            setNightEmissive(matByName.mat_fire_siren_blue, sb, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.0,
        trunkSlopeDrop: 0.0,
        bevel: 0.045 * S,
        cornerRadius: 0.08 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('firetruck_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const frontBumper = markNamedPart(makeMesh(
        'front_chrome_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.14 * S, 0.28 * S, 0.30 * S, 0.03 * S, 2, 2.5)),
        matChrome
    ));
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, L.halfL + 0.11 * S);
    const frontGrille = markNamedPart(makeMesh(
        'front_radiator_grille',
        makeRecessedPanel(L.width * 0.56, 0.56 * S, 0.08 * S, 0.032 * S, 0.045 * S, 0.01 * S),
        matChrome
    ));
    frontGrille.position.set(0, L.groundClearance + 0.72 * S, L.halfL - 0.01 * S);
    chassisPivot.add(frontBumper, frontGrille);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`grille_louver_${i + 1}`, makeRoundedBox(L.width * 0.48, 0.032 * S, 0.03 * S, 0.006 * S, 1, 2.6), matTrim);
        louver.position.set(0, L.groundClearance + (0.54 + i * 0.12) * S, L.halfL + 0.012 * S);
        chassisPivot.add(louver);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const towHook = makeMesh(`front_tow_hook_${tag}`, makeRoundedBox(0.08 * S, 0.10 * S, 0.12 * S, 0.016 * S, 1, 2.4), matTrim);
        towHook.position.set(sgn * 0.62 * S, L.groundClearance + 0.12 * S, L.halfL + 0.26 * S);

        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.22 * S, 0.08 * S, 0.024 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.82 * S, L.groundClearance + 0.56 * S, L.halfL - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.14 * S, 0.028 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.82 * S, L.groundClearance + 0.56 * S, L.halfL + 0.016 * S);

        const frontFlasher = makeMesh(`front_flasher_${tag}`, makeRoundedBox(0.22 * S, 0.09 * S, 0.032 * S, 0.01 * S, 1, 2.6), sgn > 0 ? matSirenRed : matSirenBlue, false);
        frontFlasher.position.set(sgn * 0.82 * S, L.groundClearance + 0.84 * S, L.halfL + 0.014 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.18 * S, 0.42 * S, 0.07 * S, 0.02 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.92 * S, L.groundClearance + 0.62 * S, -L.halfL + 0.01 * S);
        const tlRed = makeMesh(`taillight_red_${tag}`, makeRoundedBox(0.11 * S, 0.14 * S, 0.024 * S, 0.008 * S, 1, 2.6), matSirenRed, false);
        tlRed.position.set(sgn * 0.92 * S, L.groundClearance + 0.72 * S, -L.halfL - 0.016 * S);
        const tlAmber = makeMesh(`taillight_amber_${tag}`, makeRoundedBox(0.11 * S, 0.12 * S, 0.024 * S, 0.008 * S, 1, 2.6), matAmber, false);
        tlAmber.position.set(sgn * 0.92 * S, L.groundClearance + 0.52 * S, -L.halfL - 0.016 * S);

        const stepPlate = makeMesh(`cab_step_${tag}`, makeRoundedBox(0.14 * S, 0.05 * S, 0.42 * S, 0.01 * S, 1, 2.4), matChrome);
        stepPlate.position.set(sgn * (L.halfW + 0.02 * S), L.groundClearance + 0.18 * S, L.doorRearZ - 0.24 * S);

        chassisPivot.add(towHook, hlBezel, hlLens, frontFlasher, tlBezel, tlRed, tlAmber, stepPlate);
    }

    const rearBumper = markNamedPart(makeMesh(
        'rear_tailboard_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.08 * S, 0.18 * S, 0.34 * S, 0.024 * S, 2, 2.5)),
        matChrome
    ));
    rearBumper.position.set(0, L.groundClearance + 0.08 * S, -L.halfL - 0.14 * S);
    chassisPivot.add(rearBumper);

    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.48,
        roofHalfW: L.width * 0.44,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.16 * S,
        rearBotZ: L.cabRearZ,
        rearTopZ: L.cabRearZ + 0.06 * S,
        roofThick: 0.11 * S,
        pillarRadius: 0.048 * S,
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
            doorBotY: L.doorBotY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.halfW,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.doorBotY - 0.14 * S,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: L.doorRearZ + 0.34 * S,
        hudColor: sirenBHex
    }, { trim: matTrim, interior: matTrim });

    const lightbarBase = markNamedPart(makeMesh('cab_lightbar_base', makeRoundedBox(1.48 * S, 0.06 * S, 0.26 * S, 0.014 * S, 2, 2.4), matChrome));
    lightbarBase.position.set(0, L.roofY + 0.055 * S, L.doorFrontZ - 0.34 * S);
    const lbLeft = makeMesh('lightbar_red_l', makeRoundedBox(0.56 * S, 0.11 * S, 0.22 * S, 0.022 * S, 2, 2.6), matSirenRed, false);
    lbLeft.position.set(0.42 * S, L.roofY + 0.125 * S, L.doorFrontZ - 0.34 * S);
    const lbCenter = makeMesh('lightbar_white_c', makeRoundedBox(0.28 * S, 0.11 * S, 0.22 * S, 0.022 * S, 2, 2.6), matHeadlight, false);
    lbCenter.position.set(0, L.roofY + 0.125 * S, L.doorFrontZ - 0.34 * S);
    const lbRight = makeMesh('lightbar_blue_r', makeRoundedBox(0.56 * S, 0.11 * S, 0.22 * S, 0.022 * S, 2, 2.6), matSirenBlue, false);
    lbRight.position.set(-0.42 * S, L.roofY + 0.125 * S, L.doorFrontZ - 0.34 * S);
    chassisPivot.add(lightbarBase, lbLeft, lbCenter, lbRight);

    const hornGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.24 * S], [0.058 * S, 0.36 * S], [0.052 * S, 0.38 * S], [0, 0.34 * S]
    ], 10);
    hornGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const horn = makeMesh(`roof_air_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matChrome);
        horn.position.set(sgn * 0.86 * S, L.roofY + 0.07 * S, L.doorFrontZ - 0.52 * S);
        chassisPivot.add(horn);
    }
    hornGeo.dispose();

    const roofAntenna = makeMesh('cab_roof_antenna', makeRoundedBox(0.05 * S, 0.14 * S, 0.22 * S, 0.012 * S, 1, 2.4), matTrim);
    roofAntenna.position.set(0, L.roofY + 0.09 * S, L.cabRearZ + 0.22 * S);
    chassisPivot.add(roofAntenna);

    mountSurfaceDecal('decal_cab_roof_unit', gh.roofMesh, decalRoofUnit, [0.84 * S, 0.42 * S], {
        face: '+y', offsetUV: [0, 0.32 * S], surfaceOffset: 0.005, parent: chassisPivot
    });

    const bankH = L.deckY - L.beltlineY + 0.04 * S;
    const bankW = 0.58 * S;
    const bankY = L.beltlineY + bankH * 0.5 - 0.02 * S;
    let bodyBankL = null;
    let bodyBankR = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bank = markNamedPart(makeMesh(
            `apparatus_locker_bank_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(bankW, bankH, L.bodyLen, 0.032 * S, 2, 2.4)),
            matBody
        ));
        bank.position.set(sgn * (L.halfW - bankW * 0.5 - 0.01 * S), bankY, L.bodyCenterZ);
        chassisPivot.add(bank);
        if (sgn > 0) bodyBankL = bank; else bodyBankR = bank;

        const topRail = makeMesh(`deck_handrail_${tag}`, makeRoundedBox(0.042 * S, 0.12 * S, L.bodyLen - 0.24 * S, 0.01 * S, 1, 2.4), matChrome);
        topRail.position.set(sgn * (L.halfW - 0.08 * S), L.deckY + 0.07 * S, L.bodyCenterZ);
        chassisPivot.add(topRail);

        const bayLen = Math.min(1.06 * S, (L.bodyLen - 0.96 * S) * 0.48);
        const bayZOffsets = [L.bodyCenterZ + bayLen * 0.56, L.bodyCenterZ - bayLen * 0.56];
        for (const [idx, bz] of bayZOffsets.entries()) {
            const shutter = makeMesh(
                `shutter_bay_${tag}_${idx + 1}`,
                makeRecessedPanel(0.08 * S, 0.72 * S, bayLen, 0.026 * S, 0.042 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
                matShutter
            );
            shutter.position.set(sgn * (L.halfW - 0.01 * S), L.beltlineY - 0.16 * S, bz);
            const handle = makeMesh(`shutter_handle_${tag}_${idx + 1}`, makeRoundedBox(0.03 * S, 0.032 * S, 0.28 * S, 0.006 * S, 1, 2.4), matChrome);
            handle.position.set(sgn * (L.halfW + 0.024 * S), L.beltlineY - 0.44 * S, bz);
            chassisPivot.add(shutter, handle);
        }
    }

    const centerDeckFloor = makeMesh(
        'apparatus_center_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width - bankW * 2 + 0.08 * S, 0.16 * S, L.bodyLen - 0.04 * S, 0.02 * S, 2, 2.4)),
        matTrim
    );
    centerDeckFloor.position.set(0, L.beltlineY + 0.28 * S, L.bodyCenterZ);
    const rearBulkhead = markNamedPart(makeMesh(
        'apparatus_rear_bulkhead',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.04 * S, L.deckY - L.groundClearance - 0.12 * S, 0.16 * S, 0.024 * S, 2, 2.4)),
        matBody
    ));
    rearBulkhead.position.set(0, (L.deckY + L.groundClearance + 0.12 * S) * 0.5, L.bodyRearZ);
    chassisPivot.add(centerDeckFloor, rearBulkhead);

    if (bodyBankL) {
        mountSurfaceDecal('decal_side_livery_l', bodyBankL, decalSideLivery, [L.bodyLen * 0.72, 0.34 * S], {
            face: '+x', offsetUV: [0, 0.04 * S], surfaceOffset: 0.005, parent: chassisPivot
        });
    }
    if (bodyBankR) {
        mountSurfaceDecal('decal_side_livery_r', bodyBankR, decalSideLivery, [L.bodyLen * 0.72, 0.34 * S], {
            face: '-x', offsetUV: [0, 0.04 * S], surfaceOffset: 0.005, parent: chassisPivot
        });
    }
    mountSurfaceDecal('decal_rear_safety_chevron', rearBulkhead, decalRearChevron, [L.width * 0.74, 0.64 * S], {
        face: '-z', offsetUV: [0, -0.18 * S], surfaceOffset: 0.006, parent: chassisPivot
    });

    const pumpHousing = markNamedPart(makeMesh(
        'side_pump_panel_bay',
        makeRecessedPanel(0.10 * S, 0.64 * S, 0.78 * S, 0.028 * S, 0.046 * S, 0.008 * S, { upAxis: '+x' }),
        matTrim
    ));
    pumpHousing.position.set(L.halfW - 0.006 * S, L.beltlineY - 0.14 * S, L.bodyFrontZ - 0.44 * S);
    chassisPivot.add(pumpHousing);
    mountSurfaceDecal('decal_side_pump_gauges', pumpHousing, decalPumpPanel, [0.64 * S, 0.30 * S], {
        face: '+x', offsetUV: [0, 0.11 * S], surfaceOffset: 0.005, parent: chassisPivot
    });

    const valveGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.07 * S], [0.068 * S, 0.08 * S], [0.068 * S, 0.11 * S], [0, 0.11 * S]
    ], 10);
    valveGeo.rotateZ(-Math.PI * 0.5);
    for (const [idx, vz] of [L.bodyFrontZ - 0.28 * S, L.bodyFrontZ - 0.58 * S].entries()) {
        const valve = makeMesh(`pump_brass_coupling_${idx + 1}`, valveGeo, matBrass);
        valve.position.set(L.halfW + 0.005 * S, L.beltlineY - 0.34 * S, vz);
        chassisPivot.add(valve);
    }
    valveGeo.dispose();

    const rReel = 0.24 * S;
    const reelGeo = makeLatheProfile([
        [0, -0.10 * S], [rReel, -0.10 * S], [rReel, -0.07 * S], [rReel * 0.76, -0.07 * S],
        [rReel * 0.76, 0.07 * S], [rReel, 0.07 * S], [rReel, 0.10 * S], [0, 0.10 * S]
    ], 14);
    reelGeo.rotateZ(Math.PI * 0.5);
    const sideHoseReel = markNamedPart(makeMesh('side_hose_reel_r', reelGeo, matHose));
    sideHoseReel.position.set(-L.halfW - 0.06 * S, L.beltlineY + 0.12 * S, L.bodyFrontZ - 0.44 * S);
    const reelBracket = makeMesh('hose_reel_bracket_r', makeRoundedBox(0.12 * S, 0.16 * S, 0.22 * S, 0.015 * S, 1, 2.4), matChrome);
    reelBracket.position.set(-L.halfW + 0.01 * S, L.beltlineY + 0.12 * S, L.bodyFrontZ - 0.44 * S);
    chassisPivot.add(sideHoseReel, reelBracket);
    reelGeo.dispose();

    for (const ry of [L.beltlineY + 0.18 * S, L.beltlineY + 0.42 * S]) {
        const gRail = makeMesh(`ground_ladder_rail_${ry > L.beltlineY + 0.3 * S ? 'top' : 'bot'}`, makeRoundedBox(0.04 * S, 0.045 * S, L.bodyLen * 0.68, 0.008 * S, 1, 2.4), matLadder);
        gRail.position.set(-L.halfW - 0.045 * S, ry, L.bodyCenterZ - 0.32 * S);
        chassisPivot.add(gRail);
    }
    for (let i = 0; i < 6; i++) {
        const rz = L.bodyCenterZ - 0.32 * S + (i - 2.5) * (L.bodyLen * 0.105);
        makeStrutBetween(`ground_ladder_rung_${i + 1}`, [-L.halfW - 0.045 * S, L.beltlineY + 0.18 * S, rz], [-L.halfW - 0.045 * S, L.beltlineY + 0.42 * S, rz], 0.014 * S, matChrome, { parent: chassisPivot });
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rear_grab_rail_${tag}`, [sgn * (L.halfW - 0.08 * S), L.groundClearance + 0.32 * S, -L.halfL - 0.06 * S], [sgn * (L.halfW - 0.08 * S), L.deckY - 0.12 * S, -L.halfL - 0.06 * S], 0.022 * S, matChrome, { parent: chassisPivot });
        const rearBeacon = makeMesh(`rear_beacon_${tag}`, makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.028 * S, 2, 2.6), sgn > 0 ? matSirenRed : matAmber, false);
        rearBeacon.position.set(sgn * (L.halfW - 0.16 * S), L.deckY + 0.09 * S, L.bodyRearZ + 0.08 * S);
        chassisPivot.add(rearBeacon);
    }

    let muzzleParent = chassisPivot;
    let muzzleLocalPos = [0, L.deckY + 0.52 * S, L.bodyCenterZ];
    let boomColliderTarget = null;

    if (L.hasAerialLadder) {
        const gantryY = L.roofY + 0.18 * S;
        const gantryZ = L.bodyFrontZ - 0.24 * S;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`ladder_gantry_post_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.42 * S, L.deckY - 0.04 * S, gantryZ], [sgn * 0.36 * S, gantryY, gantryZ], 0.036 * S, matTrim, { parent: chassisPivot });
        }
        const gantryBar = makeMesh('ladder_gantry_cradle', makeRoundedBox(0.84 * S, 0.07 * S, 0.14 * S, 0.016 * S, 1, 2.4), matTrim);
        gantryBar.position.set(0, gantryY, gantryZ);
        chassisPivot.add(gantryBar);

        const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.deckY, L.turretZ], {
            role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
        }));

        const pedGeo = makeLatheProfile([
            [0, -0.04 * S], [0.58 * S, -0.04 * S], [0.58 * S, 0.08 * S], [0.50 * S, 0.14 * S], [0.48 * S, 0.24 * S], [0, 0.24 * S]
        ], 16);
        const pedestal = markNamedPart(makeMesh('turntable_pedestal', pedGeo, matTrim));
        turretPivot.add(pedestal);
        pedGeo.dispose();

        for (const sgn of [-1, 1]) {
            const cheek = makeMesh(`turntable_trunnion_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.trunnionH, 0.44 * S, 0.02 * S, 2, 2.4)), matBody);
            cheek.position.set(sgn * (L.ladderW * 0.5 + 0.07 * S), L.trunnionH * 0.5 + 0.10 * S, -0.06 * S);
            turretPivot.add(cheek);
        }
        const opConsole = makeMesh('turntable_operator_console', makeRoundedBox(0.24 * S, 0.44 * S, 0.30 * S, 0.024 * S, 2, 2.4), matChrome);
        opConsole.position.set(0.54 * S, 0.34 * S, -0.04 * S);
        turretPivot.add(opConsole);

        const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretPivot, [0, L.trunnionH + 0.02 * S, -0.06 * S], {
            role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-68, 0] }
        }));
        const elevRad = openAmount * 0.68;
        const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-elevRad, 0, 0] });
        boomColliderTarget = boomOffset;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lowerRail = makeMesh(`base_ladder_lower_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.08 * S, L.baseLadderLen, 0.012 * S, 1, 2.4)), matLadder);
            lowerRail.position.set(sgn * L.ladderW * 0.5, 0.0, L.baseLadderLen * 0.5 - 0.18 * S);
            const upperRail = makeMesh(`base_ladder_upper_rail_${tag}`, makeRoundedBox(0.042 * S, 0.052 * S, L.baseLadderLen - 0.12 * S, 0.01 * S, 1, 2.4), matLadder);
            upperRail.position.set(sgn * L.ladderW * 0.5, 0.24 * S, L.baseLadderLen * 0.5 - 0.18 * S);
            boomOffset.add(lowerRail, upperRail);
        }

        const baseRungCount = 9;
        for (let i = 0; i < baseRungCount; i++) {
            const rz = 0.08 * S + (i / (baseRungCount - 1)) * (L.baseLadderLen - 0.42 * S);
            makeStrutBetween(`base_ladder_rung_${i + 1}`, [-L.ladderW * 0.5, 0.0, rz], [L.ladderW * 0.5, 0.0, rz], 0.018 * S, matChrome, { parent: boomOffset });
            if (i % 2 === 0) {
                for (const sgn of [-1, 1]) {
                    makeStrutBetween(`base_truss_post_${sgn > 0 ? 'l' : 'r'}_${i}`, [sgn * L.ladderW * 0.5, 0.0, rz], [sgn * L.ladderW * 0.5, 0.24 * S, rz], 0.015 * S, matLadder, { parent: boomOffset });
                }
            }
        }

        const boomTelePivot = markNamedPart(mountPivotAtLocal('boom_tele_pivot', boomOffset, [0, 0.03 * S, 0.36 * S], {
            role: 'boom_telescope', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [0, 2.1 * S] }, defaultOpenRatio: openAmount
        }));
        const teleOffset = makeOffsetGroup(boomTelePivot, 'boom_tele_offset', { pos: [0, 0, openAmount * 1.45 * S] });

        const flyHalfW = L.ladderW * 0.39;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fLow = makeMesh(`fly_ladder_lower_rail_${tag}`, makeRoundedBox(0.044 * S, 0.062 * S, L.flyLadderLen, 0.01 * S, 1, 2.4), matChrome);
            fLow.position.set(sgn * flyHalfW, 0.02 * S, L.flyLadderLen * 0.5);
            const fHigh = makeMesh(`fly_ladder_upper_rail_${tag}`, makeRoundedBox(0.036 * S, 0.044 * S, L.flyLadderLen - 0.08 * S, 0.008 * S, 1, 2.4), matChrome);
            fHigh.position.set(sgn * flyHalfW, 0.20 * S, L.flyLadderLen * 0.5);
            teleOffset.add(fLow, fHigh);
        }
        const flyRungCount = 7;
        for (let i = 0; i < flyRungCount; i++) {
            const rz = 0.14 * S + (i / (flyRungCount - 1)) * (L.flyLadderLen - 0.32 * S);
            makeStrutBetween(`fly_ladder_rung_${i + 1}`, [-flyHalfW, 0.02 * S, rz], [flyHalfW, 0.02 * S, rz], 0.015 * S, matChrome, { parent: teleOffset });
        }

        const tipZ = L.flyLadderLen;
        const basketFloor = markNamedPart(makeMesh('aerial_rescue_basket', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.09 * S, 0.54 * S, 0.02 * S, 2, 2.4)), matBody));
        basketFloor.position.set(0, 0.0, tipZ + 0.20 * S);
        const basketFrontRail = makeMesh('basket_front_rail', makeRoundedBox(0.76 * S, 0.045 * S, 0.045 * S, 0.01 * S, 1, 2.4), matChrome);
        basketFrontRail.position.set(0, 0.42 * S, tipZ + 0.45 * S);
        teleOffset.add(basketFloor, basketFrontRail);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`basket_post_f_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.35 * S, 0.02 * S, tipZ + 0.45 * S], [sgn * 0.35 * S, 0.42 * S, tipZ + 0.45 * S], 0.018 * S, matChrome, { parent: teleOffset });
            makeStrutBetween(`basket_side_rail_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.35 * S, 0.42 * S, tipZ - 0.02 * S], [sgn * 0.35 * S, 0.42 * S, tipZ + 0.45 * S], 0.018 * S, matChrome, { parent: teleOffset });
        }

        const monitorGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0], [0.055 * S, 0.14 * S], [0.036 * S, 0.28 * S], [0.048 * S, 0.32 * S], [0, 0.32 * S]
        ], 10);
        monitorGeo.rotateX(Math.PI * 0.5);
        const waterNozzle = markNamedPart(makeMesh('aerial_water_monitor', monitorGeo, matBrass));
        waterNozzle.position.set(0.20 * S, 0.44 * S, tipZ + 0.36 * S);
        teleOffset.add(waterNozzle);
        monitorGeo.dispose();

        for (const sgn of [-1, 1]) {
            buildTelescopingPiston(
                `boom_luff_piston_${sgn > 0 ? 'l' : 'r'}`,
                turretPivot, [sgn * 0.34 * S, 0.18 * S, 0.24 * S],
                boomOffset, [sgn * 0.34 * S, -0.02 * S, 1.18 * S],
                [0.042 * S, 0.026 * S],
                { cylinder: matTrim, rod: matChrome },
                { maxStrokeRatio: 2.3 }
            );
        }

        muzzleParent = teleOffset;
        muzzleLocalPos = [0.20 * S, 0.44 * S, tipZ + 0.68 * S];
    } else {
        for (let i = 0; i < 4; i++) {
            const hoseRoll = makeMesh(`deck_hose_fold_${i + 1}`, makeRoundedBox(0.18 * S, 0.22 * S, L.bodyLen * 0.72, 0.04 * S, 2, 2.4), matHose);
            hoseRoll.position.set((-0.30 + i * 0.20) * S, L.beltlineY + 0.48 * S, L.bodyCenterZ - 0.18 * S);
            chassisPivot.add(hoseRoll);
        }

        const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.deckY, L.bodyFrontZ - 0.56 * S], {
            role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
        }));
        const deckBaseGeo = makeLatheProfile([[0, -0.04 * S], [0.22 * S, -0.04 * S], [0.20 * S, 0.20 * S], [0.14 * S, 0.30 * S], [0, 0.30 * S]], 12);
        const deckBase = markNamedPart(makeMesh('deck_gun_pedestal', deckBaseGeo, matBrass));
        turretPivot.add(deckBase);
        deckBaseGeo.dispose();

        const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, 0.30 * S, 0], {
            role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 10] }
        }));
        const barrelGeo = makeLatheProfile([[0, -0.10 * S], [0.068 * S, -0.10 * S], [0.068 * S, 0.24 * S], [0.046 * S, 0.46 * S], [0.062 * S, 0.52 * S], [0, 0.52 * S]], 12);
        barrelGeo.rotateX(Math.PI * 0.5);
        const deckCannon = markNamedPart(makeMesh('deck_water_cannon', barrelGeo, matBrass));
        barrelPitch.add(deckCannon);
        barrelGeo.dispose();

        muzzleParent = barrelPitch;
        muzzleLocalPos = [0, 0, 0.54 * S];
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.065 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.056 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.015 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.46 * S, L.doorBotY + 0.24 * S, L.doorRearZ + 0.34 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', muzzleParent, muzzleLocalPos, [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pipe_port_1', chassisPivot, [L.halfW + 0.12 * S, L.beltlineY - 0.34 * S, L.bodyFrontZ - 0.28 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(chassisPivot, { name: 'col_firetruck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    if (boomColliderTarget) {
        addAutoCollider(boomColliderTarget, { name: 'col_aerial_ladder', type: 'box', parentNode: boomColliderTarget, layer: 'vehicle' });
    }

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
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}