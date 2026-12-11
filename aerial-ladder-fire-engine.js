// Asset: aerial_ladder_fire_engine | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Articulated Aerial Ladder Fire Engine
export const meta = {
    id: 'aerial_ladder_fire_engine',
    name: 'Articulated Aerial Ladder Fire Engine',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 3.6,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'openable_doors', 'articulated_aerial_ladder', 'stabilizer_outriggers'],
    sceneTags: ['vehicle', 'fire_engine', 'emergency', 'rescue', 'aerial_ladder', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_crimson', options: ['classic_crimson', 'lime_airport', 'royal_rescue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 6.0, min: 5.4, max: 6.6, step: 0.3 },
        axleCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Crimson 6x4',
            values: { colorway: 'classic_crimson', accentColor: '', chassisLength: 6.0, axleCount: 3, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Airport 4x2',
            values: { colorway: 'lime_airport', accentColor: '', chassisLength: 5.4, axleCount: 2, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Full Rescue Deployed',
            values: { colorway: 'classic_crimson', accentColor: '', chassisLength: 6.6, axleCount: 3, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Emergency Response',
            values: { colorway: 'royal_rescue', accentColor: '#00E5FF', chassisLength: 6.3, axleCount: 3, openAmount: 0.2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Airport Rapid 4x2 Elevated',
            values: { colorway: 'lime_airport', accentColor: '#FF9E2C', chassisLength: 5.7, axleCount: 2, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'firefighter_vinyl_hero',
        'emergency_command_ambulance',
        'street_fire_hydrant',
        'city_asphalt_road_segment'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_crimson', 'lime_airport', 'royal_rescue'], 'classic_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 5.4, 6.6, 6.0);
    const axleCount = clampInt(options.axleCount, 2, 3, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, axleCount, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_crimson: { body: '#C82333', stripe: '#F4F7FA', trim: '#232832', rim: '#C6D0DA', caliper: '#E63946', hazard: '#F4B41A', light: '#00E5FF' },
        lime_airport: { body: '#9FC42A', stripe: '#1E242B', trim: '#222730', rim: '#CBD4DE', caliper: '#FF6B00', hazard: '#FF9E2C', light: '#FF9E2C' },
        royal_rescue: { body: '#2458B5', stripe: '#F4F7FA', trim: '#1F242D', rim: '#C6D0DA', caliper: '#FF3B4E', hazard: '#F4B41A', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_crimson;
    const lightHex = resolveHex(accentColor, pal.light);

    const lenM = chassisLength * S;
    const halfL = lenM * 0.5;
    const rWheel = 0.48 * S;
    const frontAxleZ = halfL - 1.12 * S;
    const rearAxleZ = axleCount === 3 ? -halfL + 0.92 * S : -halfL + 1.36 * S;
    const midAxleZ = -halfL + 2.02 * S;
    const doorFrontZ = halfL - 0.24 * S;
    const doorRearZ = halfL - 1.36 * S;
    const cabRearZ = halfL - 1.90 * S;
    const turretZ = axleCount === 3 ? -halfL + 1.46 * S : -halfL + 1.36 * S;
    const baseLadderLen = Math.max(3.3 * S, (halfL - 0.34 * S) - turretZ);

    const L = strictLayout({
        S,
        length: lenM,
        halfL,
        width: 2.26 * S,
        halfW: 1.13 * S,
        groundClearance: 0.34 * S,
        rWheel,
        tireW: 0.34 * S,
        trackHalfW: 0.96 * S,
        doorBotY: rWheel * 2 + 0.08 * S,
        beltlineY: 1.48 * S,
        deckY: 1.92 * S,
        roofY: 2.38 * S,
        frontAxleZ,
        midAxleZ,
        rearAxleZ,
        doorFrontZ,
        doorRearZ,
        cabRearZ,
        turretZ,
        trunnionY: 0.64 * S,
        trunnionHalfW: 0.34 * S,
        baseLadderLen,
        flyLadderLen: baseLadderLen * 0.86,
        teleStroke: baseLadderLen * 0.68,
        axleCount
    });

    const matBody = makeMat('mat_fire_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.22,
        metalness: 0.14, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.14
    });
    const matStripe = makeMat('mat_fire_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.34, metalness: 0.08
    });
    const matTrim = makeMat('mat_fire_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.06, microKind: 'panel_lines'
    });
    const matAluminum = makeMat('mat_fire_aluminum', 'metal_hardware', {
        color: '#C6D0DA', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matChrome = makeMat('mat_fire_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_fire_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHazard = makeMat('mat_fire_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.44, metalness: 0.06
    });
    const matTire = makeMat('mat_fire_tire', 'secondary_trim', {
        color: '#1D2128', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_fire_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_fire_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_fire_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_fire_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_fire_headlight', 'emissive_core', {
        color: '#FFF4D2', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF4D2', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FFF4D2', dayEmissiveIntensity: 0.28, nightEmissive: '#FFF4D2', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeaconRed = makeMat('mat_fire_beacon_red', 'emissive_core', {
        color: '#FF2438', roughness: 0.12, metalness: 0.05,
        emissive: '#FF2438', emissiveIntensity: nightMode ? 1.65 : 0.36,
        dayEmissive: '#FF2438', dayEmissiveIntensity: 0.36, nightEmissive: '#FF2438', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matBeaconAccent = makeMat('mat_fire_beacon_accent', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32, nightEmissive: lightHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_fire_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalSideLivery = makeCanvasDecal('decal_fire_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.42, w, h * 0.18);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(0, h * 0.36, w, h * 0.04);
        ctx.fillRect(0, h * 0.62, w, h * 0.04);
        ctx.fillStyle = '#1E242D';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LADDER 01 · FIRE RESCUE', w * 0.5, h * 0.51, w * 0.88);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.08 });

    const decalRearChevron = makeCanvasDecal('decal_fire_rear_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#C82333';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F4C424';
        const stripeW = 48;
        for (let i = -4; i < 14; i++) {
            const x0 = i * stripeW * 2;
            ctx.beginPath();
            ctx.moveTo(x0, h);
            ctx.lineTo(x0 + stripeW, h);
            ctx.lineTo(w * 0.5, h * 0.18 + (i * stripeW * 0.55));
            ctx.lineTo(w * 0.5, h * 0.02 + (i * stripeW * 0.55));
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1C2026';
        ctx.fillRect(w * 0.24, h * 0.36, w * 0.52, h * 0.28);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KEEP BACK 150M', w * 0.5, h * 0.50, w * 0.48);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.06, transparent: false });

    const decalPumpPanel = makeCanvasDecal('decal_fire_pump_panel', (ctx, w, h) => {
        ctx.fillStyle = '#252B35';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9BA7B4';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        for (let i = 0; i < 4; i++) {
            const gx = 76 + i * 116;
            const gy = 82;
            ctx.fillStyle = '#F4F7FA';
            ctx.beginPath();
            ctx.arc(gx, gy, 36, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#3A414A';
            ctx.lineWidth = 5;
            ctx.stroke();
            ctx.strokeStyle = '#E63946';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(gx, gy);
            ctx.lineTo(gx + 18, gy - 20);
            ctx.stroke();
        }
        const colors = ['#E63946', '#2F6FD6', '#F4B41A', '#3B8C5A'];
        for (let i = 0; i < 4; i++) {
            ctx.fillStyle = colors[i];
            ctx.fillRect(46 + i * 116, 152, 60, 26);
        }
        ctx.fillStyle = '#DCE4EC';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MASTER PUMP PSI · 250 BAR', w * 0.5, 224, w * 0.88);
    }, { width: 512, height: 256, roughness: 0.28, metalness: 0.14, transparent: false });

    const decalRoofUnit = makeCanvasDecal('decal_fire_roof_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 160px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('L-01', w * 0.5, h * 0.52, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_fire_body) matByName.mat_fire_body.color.set(p.body);
        if (matByName.mat_fire_stripe) matByName.mat_fire_stripe.color.set(p.stripe);
        if (matByName.mat_fire_rim) matByName.mat_fire_rim.color.set(p.rim);
        if (matByName.mat_fire_caliper) matByName.mat_fire_caliper.color.set(p.caliper);
        if (matByName.mat_fire_hazard) matByName.mat_fire_hazard.color.set(p.hazard);
        if (matByName.mat_fire_beacon_accent) {
            matByName.mat_fire_beacon_accent.color.set(lx);
            setDayEmissive(matByName.mat_fire_beacon_accent, lx, 0.32);
            setNightEmissive(matByName.mat_fire_beacon_accent, lx, 1.6);
        }
    });

    // ---- 1. Single-Root Vehicle Kinematic Hierarchy ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const axleSpecs = axleCount === 3
        ? [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW },
            { z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW }
        ]
        : [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW }
        ];

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0,
        trunkSlopeDrop: 0,
        hoodLength: 0.08 * S,
        trunkLength: 0.08 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: axleSpecs
    });
    const lowerChassisMesh = markNamedPart(makeMesh('fire_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    // ---- 2. Cab-Over Greenhouse, Openable Doors, Mirrors & Interior ----
    const gh = buildVehicleGreenhouse('fire_cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.48,
        roofHalfW: L.width * 0.44,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.14 * S,
        rearBotZ: L.cabRearZ,
        rearTopZ: L.cabRearZ + 0.08 * S,
        roofThick: 0.09 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    mountSurfaceDecal('decal_roof_id', gh.roofMesh, decalRoofUnit, [0.92 * S, 0.46 * S], {
        face: '+y', surfaceOffset: 0.005 * S, offsetUV: [0, 0.24 * S]
    });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.halfW,
            openAmount: openAmount * 0.55
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass, accent: matChrome });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });

        const sgn = side === 'l' ? 1 : -1;
        const stepBar = makeMesh(`cab_step_${side}`, makeRoundedBox(0.14 * S, 0.045 * S, 0.68 * S, 0.01 * S, 2, 2.5), matAluminum);
        stepBar.position.set(sgn * (L.halfW + 0.02 * S), L.groundClearance + 0.26 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.12 * S);
        chassisPivot.add(stepBar);
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.doorBotY - 0.06 * S,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: L.doorRearZ + 0.34 * S,
        hudColor: lightHex
    }, { trim: matTrim });

    // ---- 3. Front Bumper, Chrome Grille, Headlights & Cab Roof Equipment ----
    const frontBumper = makeMesh('front_chrome_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.12 * S, 0.26 * S, 0.34 * S, 0.03 * S, 2, 2.4)), matChrome);
    frontBumper.position.set(0, L.groundClearance + 0.16 * S, L.halfL + 0.08 * S);
    const frontGrille = makeMesh('front_radiator_grille', makeRecessedPanel(L.width * 0.58, 0.54 * S, 0.09 * S, 0.032 * S, 0.05 * S, 0.01 * S), matChrome);
    frontGrille.position.set(0, L.groundClearance + 0.66 * S, L.halfL - 0.01 * S);
    const sirenPod = makeMesh('front_siren_speaker', makeRoundedBox(0.32 * S, 0.14 * S, 0.12 * S, 0.02 * S, 2, 2.4), matTrim);
    sirenPod.position.set(0, L.groundClearance + 0.32 * S, L.halfL + 0.10 * S);
    chassisPivot.add(frontBumper, frontGrille, sirenPod);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.width * 0.50, 0.032 * S, 0.035 * S, 0.006 * S, 1, 2.6), matAluminum);
        slat.position.set(0, L.groundClearance + (0.48 + i * 0.12) * S, L.halfL + 0.01 * S);
        chassisPivot.add(slat);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.34 * S, 0.22 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.80 * S, L.groundClearance + 0.56 * S, L.halfL - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.26 * S, 0.13 * S, 0.028 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.80 * S, L.groundClearance + 0.56 * S, L.halfL + 0.018 * S);
        const towHook = makeMesh(`front_tow_hook_${tag}`, makeRoundedBox(0.06 * S, 0.08 * S, 0.14 * S, 0.015 * S, 1, 2.4), matTrim);
        towHook.position.set(sgn * 0.56 * S, L.groundClearance + 0.16 * S, L.halfL + 0.26 * S);

        const airHornGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.028 * S, 0.20 * S], [0.056 * S, 0.34 * S], [0, 0.34 * S]], 10);
        airHornGeo.rotateX(Math.PI * 0.5);
        const horn = makeMesh(`cab_air_horn_${tag}`, airHornGeo, matChrome);
        horn.position.set(sgn * 0.62 * S, L.roofY + 0.07 * S, L.doorFrontZ - 0.34 * S);
        airHornGeo.dispose();

        chassisPivot.add(hlBezel, hlLens, towHook, horn);
    }

    // Cab Roof Emergency LED Lightbar (forward on cab roof, clear of stowed ladder)
    const lbZ = L.doorFrontZ - 0.30 * S;
    const lbBase = makeMesh('roof_lightbar_base', makeRoundedBox(1.52 * S, 0.05 * S, 0.24 * S, 0.012 * S, 2, 2.5), matAluminum);
    lbBase.position.set(0, L.roofY + 0.045 * S, lbZ);
    const lbCenter = makeMesh('roof_lightbar_center', makeRoundedBox(0.40 * S, 0.10 * S, 0.20 * S, 0.02 * S, 2, 2.5), matHeadlight, false);
    lbCenter.position.set(0, L.roofY + 0.095 * S, lbZ);
    const lbLeft = makeMesh('roof_lightbar_l', makeRoundedBox(0.50 * S, 0.10 * S, 0.20 * S, 0.02 * S, 2, 2.5), matBeaconRed, false);
    lbLeft.position.set(0.48 * S, L.roofY + 0.095 * S, lbZ);
    const lbRight = makeMesh('roof_lightbar_r', makeRoundedBox(0.50 * S, 0.10 * S, 0.20 * S, 0.02 * S, 2, 2.5), matBeaconAccent, false);
    lbRight.position.set(-0.48 * S, L.roofY + 0.095 * S, lbZ);
    chassisPivot.add(lbBase, lbCenter, lbLeft, lbRight);

    // Asymmetric Cab Roof Whip Antenna (left rear cab corner) & Ladder Travel Cradle
    makeStrutBetween('cab_comm_antenna', [0.84 * S, L.roofY + 0.02 * S, L.cabRearZ + 0.24 * S], [0.86 * S, L.roofY + 0.72 * S, L.cabRearZ + 0.18 * S], [0.014 * S, 0.006 * S], matTrim, { parent: chassisPivot });
    const cradleBase = makeMesh('ladder_travel_cradle', makeRoundedBox(0.84 * S, 0.14 * S, 0.18 * S, 0.02 * S, 2, 2.5), matTrim);
    cradleBase.position.set(0, L.roofY + 0.08 * S, L.cabRearZ + 0.22 * S);
    chassisPivot.add(cradleBase);
    for (const sgn of [-1, 1]) {
        const fork = makeMesh(`ladder_cradle_fork_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.16 * S, 0.16 * S, 0.015 * S, 2, 2.4), matHazard);
        fork.position.set(sgn * 0.38 * S, L.roofY + 0.16 * S, L.cabRearZ + 0.22 * S);
        chassisPivot.add(fork);
    }

    // ---- 4. Rear Apparatus Equipment Body, Roll-Up Lockers & Hero Asymmetry ----
    const appFrontZ = L.cabRearZ - 0.10 * S;
    const appRearZ = -L.halfL + 0.08 * S;
    const appLen = appFrontZ - appRearZ;
    const appCenterZ = (appFrontZ + appRearZ) * 0.5;
    const appH = L.deckY - L.beltlineY + 0.04 * S;

    const appBody = markNamedPart(makeMesh('apparatus_upper_body', bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.02 * S, appH, appLen, 0.04 * S, 2, 2.4)), matBody));
    appBody.position.set(0, L.beltlineY + appH * 0.5 - 0.02 * S, appCenterZ);
    chassisPivot.add(appBody);

    const deckPlate = makeMesh('apparatus_diamond_deck', makeRoundedBox(L.width - 0.12 * S, 0.05 * S, appLen - 0.10 * S, 0.012 * S, 2, 2.5), matAluminum);
    deckPlate.position.set(0, L.deckY + 0.02 * S, appCenterZ);
    chassisPivot.add(deckPlate);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        mountSurfaceDecal(`decal_side_${tag}`, appBody, decalSideLivery, [appLen * 0.78, appH * 0.64], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S
        });

        const lockerCount = axleCount === 3 ? 2 : 1;
        for (let i = 0; i < lockerCount; i++) {
            const lz = appFrontZ - (0.72 + i * 1.18) * S;
            if (lz < appRearZ + 0.45 * S) continue;
            const shutter = makeMesh(`equipment_shutter_${tag}_${i}`, makeRecessedPanel(0.08 * S, 0.68 * S, 0.88 * S, 0.03 * S, 0.045 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matAluminum);
            shutter.position.set(sgn * (L.halfW - 0.01 * S), L.groundClearance + 0.68 * S, lz);
            chassisPivot.add(shutter);
        }
    }

    // Left-Side Hero Asymmetry: Master Pump Control Bay + Brass Intake Couplings
    const pumpZ = appFrontZ - 0.46 * S;
    const pumpBay = makeMesh('master_pump_bay', makeRecessedPanel(0.10 * S, 0.56 * S, 0.76 * S, 0.03 * S, 0.05 * S, 0.008 * S, { upAxis: '+x' }), matAluminum);
    pumpBay.position.set(L.halfW + 0.004 * S, L.beltlineY + 0.16 * S, pumpZ);
    chassisPivot.add(pumpBay);
    mountSurfaceDecal('decal_pump_gauges', pumpBay, decalPumpPanel, [0.64 * S, 0.44 * S], {
        face: '+x', insideRecess: true, recessDepth: 0.042 * S, surfaceOffset: 0.004 * S
    });

    const couplingGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.068 * S, 0.04 * S], [0.068 * S, 0.10 * S], [0.052 * S, 0.12 * S], [0, 0.12 * S]], 10);
    couplingGeo.rotateZ(-Math.PI * 0.5);
    for (let i = 0; i < 2; i++) {
        const cap = makeMesh(`pump_intake_coupling_${i}`, couplingGeo, matBrass);
        cap.position.set(L.halfW - 0.01 * S, L.groundClearance + 0.52 * S, pumpZ + (i === 0 ? -0.18 : 0.18) * S);
        chassisPivot.add(cap);
    }
    couplingGeo.dispose();

    // Right-Side Hero Asymmetry: Side-Mounted Suction Hose & Portable Ground Ladder
    const hoseStartZ = appFrontZ - 0.25 * S;
    const hoseEndZ = appRearZ + 0.35 * S;
    makeStrutBetween('side_suction_hose', [-L.halfW - 0.07 * S, L.deckY - 0.10 * S, hoseStartZ], [-L.halfW - 0.07 * S, L.deckY - 0.10 * S, hoseEndZ], 0.052 * S, matTrim, { parent: chassisPivot });
    for (let i = 0; i < 3; i++) {
        const zBrk = hoseStartZ - (hoseStartZ - hoseEndZ) * (0.15 + i * 0.35);
        const brk = makeMesh(`hose_bracket_${i}`, makeRoundedBox(0.12 * S, 0.06 * S, 0.08 * S, 0.01 * S, 1, 2.4), matChrome);
        brk.position.set(-L.halfW - 0.02 * S, L.deckY - 0.10 * S, zBrk);
        chassisPivot.add(brk);
    }

    // Rear Chevron Bulkhead, Step Bumper, Tail Lights & Rear Boarding Ladder
    const rearBumper = makeMesh('rear_step_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.08 * S, 0.18 * S, 0.30 * S, 0.025 * S, 2, 2.4)), matAluminum);
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.halfL - 0.08 * S);
    const rearPanel = makeMesh('rear_chevron_panel', makeRoundedBox(L.width - 0.12 * S, 0.96 * S, 0.08 * S, 0.02 * S, 2, 2.4), matBody);
    rearPanel.position.set(0, L.groundClearance + 0.78 * S, -L.halfL + 0.02 * S);
    chassisPivot.add(rearBumper, rearPanel);
    mountSurfaceDecal('decal_rear_chevron', rearPanel, decalRearChevron, [(L.width - 0.22 * S), 0.84 * S], {
        face: '-z', surfaceOffset: 0.005 * S
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.16 * S, 0.07 * S, 0.02 * S, 0.03 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.86 * S, L.groundClearance + 0.32 * S, -L.halfL + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.09 * S, 0.025 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.86 * S, L.groundClearance + 0.32 * S, -L.halfL - 0.018 * S);
        const rearBeacon = makeMesh(`rear_corner_beacon_${tag}`, makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.03 * S, 2, 2.4), sgn > 0 ? matBeaconRed : matBeaconAccent, false);
        rearBeacon.position.set(sgn * 0.96 * S, L.deckY + 0.09 * S, appRearZ + 0.10 * S);
        chassisPivot.add(tlBezel, tlLens, rearBeacon);
    }

    // Hydraulic Outrigger Stabilizer Housings (4 corners of apparatus body)
    const outriggerZs = [appFrontZ - 0.28 * S, appRearZ + 0.26 * S];
    const jackExtend = openAmount * 0.24 * S;
    for (const [idx, oz] of outriggerZs.entries()) {
        for (const sgn of [-1, 1]) {
            const tag = `${idx}_${sgn > 0 ? 'l' : 'r'}`;
            const beam = makeMesh(`outrigger_beam_${tag}`, makeRoundedBox(0.32 * S + jackExtend, 0.16 * S, 0.20 * S, 0.02 * S, 2, 2.4), matHazard);
            beam.position.set(sgn * (L.halfW - 0.12 * S + jackExtend * 0.5), L.groundClearance + 0.10 * S, oz);
            const pad = makeMesh(`outrigger_pad_${tag}`, makeRoundedBox(0.20 * S, 0.06 * S, 0.24 * S, 0.015 * S, 1, 2.4), matTrim);
            pad.position.set(sgn * (L.halfW + 0.04 * S + jackExtend), L.groundClearance * (1 - openAmount * 0.78) + 0.04 * S, oz);
            chassisPivot.add(beam, pad);
            makeStrutBetween(`outrigger_jack_${tag}`, [sgn * (L.halfW + 0.04 * S + jackExtend), L.groundClearance + 0.12 * S, oz], [sgn * (L.halfW + 0.04 * S + jackExtend), L.groundClearance * (1 - openAmount * 0.78) + 0.05 * S, oz], 0.042 * S, matChrome, { parent: chassisPivot });
        }
    }

    // ---- 5. Articulated Aerial Turntable, Telescoping Truss Ladder & Self-Leveling Rescue Basket ----
    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.deckY + 0.02 * S, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const slewGeo = makeLatheProfile([
        [0, -0.02 * S], [0.68 * S, -0.02 * S], [0.72 * S, 0.06 * S], [0.66 * S, 0.18 * S], [0.62 * S, 0.22 * S], [0, 0.22 * S]
    ], lodSeg(18, 12));
    const slewBase = markNamedPart(makeMesh('aerial_turntable_slew', slewGeo, matTrim));
    slewGeo.dispose();
    const turntableDeck = makeMesh('aerial_turntable_deck', bakeConvexEdgeHighlight(makeRoundedBox(1.26 * S, 0.12 * S, 1.34 * S, 0.04 * S, 2, 2.4)), matAluminum);
    turntableDeck.position.set(0, 0.24 * S, 0.04 * S);
    turretPivot.add(slewBase, turntableDeck);

    // Operator Control Pedestal on Left (+X) of Turntable (Hero Asymmetry)
    const opStand = makeMesh('turntable_operator_console', makeRoundedBox(0.24 * S, 0.46 * S, 0.34 * S, 0.03 * S, 2, 2.4), matBody);
    opStand.position.set(0.56 * S, 0.50 * S, -0.18 * S);
    const opScreen = makeMesh('turntable_operator_screen', makeRoundedBox(0.20 * S, 0.14 * S, 0.22 * S, 0.02 * S, 1, 2.4), matBeaconAccent, false);
    opScreen.position.set(0.56 * S, 0.74 * S, -0.18 * S);
    turretPivot.add(opStand, opScreen);

    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`turntable_trunnion_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.trunnionY - 0.10 * S, 0.44 * S, 0.025 * S, 2, 2.4)), matBody);
        cheek.position.set(sgn * (L.trunnionHalfW + 0.04 * S), 0.26 * S + (L.trunnionY - 0.10 * S) * 0.5, -0.08 * S);
        turretPivot.add(cheek);
    }
    makeStrutBetween('turntable_hinge_pin', [-L.trunnionHalfW - 0.10 * S, L.trunnionY, -0.08 * S], [L.trunnionHalfW + 0.10 * S, L.trunnionY, -0.08 * S], 0.048 * S, matChrome, { parent: turretPivot });

    // Main Aerial Boom Pivot (Zeroed Rest Pose; preview elevation sunk into boomOffset)
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretPivot, [0, L.trunnionY, -0.08 * S], {
        role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 0] }
    }));
    const elevRad = -openAmount * 0.68;
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [elevRad, 0, 0] });

    const baseHalfW = 0.29 * S;
    const baseRailH = 0.30 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const botRail = makeMesh(`base_ladder_bot_rail_${tag}`, makeRoundedBox(0.065 * S, 0.085 * S, L.baseLadderLen + 0.26 * S, 0.012 * S, 1, 2.5), matAluminum);
        botRail.position.set(sgn * baseHalfW, 0.04 * S, (L.baseLadderLen - 0.26 * S) * 0.5);
        const topRail = makeMesh(`base_ladder_top_rail_${tag}`, makeRoundedBox(0.048 * S, 0.052 * S, L.baseLadderLen + 0.16 * S, 0.01 * S, 1, 2.5), matAluminum);
        topRail.position.set(sgn * baseHalfW, 0.04 * S + baseRailH, (L.baseLadderLen - 0.16 * S) * 0.5);
        boomOffset.add(botRail, topRail);
    }

    const baseBayCount = 7;
    for (let i = 0; i <= baseBayCount; i++) {
        const zRung = -0.12 * S + (L.baseLadderLen + 0.02 * S) * (i / baseBayCount);
        makeStrutBetween(`base_rung_${i}`, [-baseHalfW, 0.04 * S, zRung], [baseHalfW, 0.04 * S, zRung], 0.018 * S, matChrome, { parent: boomOffset, radialSeg: 6 });
        if (i < baseBayCount) {
            const zNext = -0.12 * S + (L.baseLadderLen + 0.02 * S) * ((i + 1) / baseBayCount);
            for (const sgn of [-1, 1]) {
                makeStrutBetween(`base_diag_${sgn > 0 ? 'l' : 'r'}_${i}`, [sgn * baseHalfW, 0.04 * S, zRung], [sgn * baseHalfW, 0.04 * S + baseRailH, zNext], 0.016 * S, matAluminum, { parent: boomOffset, radialSeg: 6 });
            }
        }
    }

    // Twin Coupled Hydraulic Luffing Pistons (turret_pivot -> boomOffset)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `luffing_piston_${tag}`,
            turretPivot,
            [sgn * (baseHalfW + 0.09 * S), 0.28 * S, 0.54 * S],
            boomOffset,
            [sgn * (baseHalfW + 0.09 * S), 0.02 * S, 1.44 * S],
            [0.054 * S, 0.032 * S],
            { cylinder: matBody, rod: matChrome },
            { maxStrokeRatio: 2.5 }
        );
    }

    // Telescoping Fly Ladder Section (Prismatic Slide along +Z)
    const boomTelePivot = markNamedPart(mountPivotAtLocal('boom_tele_pivot', boomOffset, [0, 0.04 * S, 0.36 * S], {
        role: 'boom_extension', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [0, L.teleStroke] }, defaultOpenRatio: openAmount
    }));
    const teleOffset = makeOffsetGroup(boomTelePivot, 'boom_tele_offset', { pos: [0, 0, openAmount * L.teleStroke] });

    const flyHalfW = 0.22 * S;
    const flyRailH = 0.24 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fBot = makeMesh(`fly_ladder_bot_rail_${tag}`, makeRoundedBox(0.052 * S, 0.068 * S, L.flyLadderLen, 0.01 * S, 1, 2.5), matChrome);
        fBot.position.set(sgn * flyHalfW, 0.03 * S, L.flyLadderLen * 0.5);
        const fTop = makeMesh(`fly_ladder_top_rail_${tag}`, makeRoundedBox(0.038 * S, 0.042 * S, L.flyLadderLen, 0.008 * S, 1, 2.5), matChrome);
        fTop.position.set(sgn * flyHalfW, 0.03 * S + flyRailH, L.flyLadderLen * 0.5);
        teleOffset.add(fBot, fTop);
    }
    const flyBayCount = 6;
    for (let i = 0; i <= flyBayCount; i++) {
        const zRung = L.flyLadderLen * (i / flyBayCount);
        makeStrutBetween(`fly_rung_${i}`, [-flyHalfW, 0.03 * S, zRung], [flyHalfW, 0.03 * S, zRung], 0.015 * S, matAluminum, { parent: teleOffset, radialSeg: 6 });
        if (i < flyBayCount) {
            const zNext = L.flyLadderLen * ((i + 1) / flyBayCount);
            for (const sgn of [-1, 1]) {
                makeStrutBetween(`fly_post_${sgn > 0 ? 'l' : 'r'}_${i}`, [sgn * flyHalfW, 0.03 * S, zRung], [sgn * flyHalfW, 0.03 * S + flyRailH, zNext], 0.013 * S, matAluminum, { parent: teleOffset, radialSeg: 6 });
            }
        }
    }
    // Pressurized Red Water Standpipe along Right Inner Rail
    makeStrutBetween('ladder_water_standpipe', [-flyHalfW + 0.05 * S, 0.08 * S, 0.08 * S], [-flyHalfW + 0.05 * S, 0.08 * S, L.flyLadderLen - 0.04 * S], 0.026 * S, matBody, { parent: teleOffset, radialSeg: 8 });

    // Self-Leveling Rescue Basket & High-Pressure Water Monitor at Fly Tip
    const basketPivot = markNamedPart(mountPivotAtLocal('basket_pivot', teleOffset, [0, 0.06 * S, L.flyLadderLen], {
        role: 'basket_level', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 75] }
    }));
    const basketOffset = makeOffsetGroup(basketPivot, 'basket_offset', { rot: [-elevRad, 0, 0] });

    const basketFloor = markNamedPart(makeMesh('rescue_basket_floor', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.08 * S, 0.56 * S, 0.02 * S, 2, 2.4)), matAluminum));
    basketFloor.position.set(0, 0.02 * S, 0.28 * S);
    const basketFrontWall = makeMesh('rescue_basket_front', makeRoundedBox(0.74 * S, 0.42 * S, 0.06 * S, 0.018 * S, 2, 2.4), matBody);
    basketFrontWall.position.set(0, 0.24 * S, 0.54 * S);
    basketOffset.add(basketFloor, basketFrontWall);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = makeMesh(`rescue_basket_side_${tag}`, makeRoundedBox(0.055 * S, 0.42 * S, 0.54 * S, 0.016 * S, 2, 2.4), matStripe);
        sideWall.position.set(sgn * 0.36 * S, 0.24 * S, 0.28 * S);
        const flood = makeMesh(`basket_floodlight_${tag}`, makeRoundedBox(0.09 * S, 0.09 * S, 0.07 * S, 0.015 * S, 1, 2.4), matHeadlight, false);
        flood.position.set(sgn * 0.30 * S, 0.46 * S, 0.56 * S);
        basketOffset.add(sideWall, flood);
    }

    // Water Cannon Monitor Nozzle
    const monitorBase = makeMesh('water_monitor_base', makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.025 * S, 2, 2.4), matBrass);
    monitorBase.position.set(0, 0.48 * S, 0.50 * S);
    const nozzleGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.036 * S, 0.20 * S], [0.026 * S, 0.32 * S], [0, 0.32 * S]], 10);
    nozzleGeo.rotateX(Math.PI * 0.5);
    const monitorNozzle = makeMesh('water_monitor_nozzle', nozzleGeo, matBrass);
    monitorNozzle.position.set(0, 0.50 * S, 0.52 * S);
    nozzleGeo.dispose();
    basketOffset.add(monitorBase, monitorNozzle);

    // ---- 6. Axles, Fenders & Steerable/Driven Wheels ----
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleList = axleCount === 3
        ? [['f', L.frontAxleZ, true], ['m', L.midAxleZ, false], ['r', L.rearAxleZ, false]]
        : [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]];

    for (const [axleTag, zPos, canSteer] of axleList) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.062 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.014 * S), L.rWheel, zPos);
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

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.46 * S, L.doorBotY + 0.24 * S, L.doorRearZ + 0.34 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('claw_tip', boomOffset, [0, 0.14 * S, L.baseLadderLen], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_muzzle']
    });
    addSocket('turret_muzzle', basketOffset, [0, 0.50 * S, 0.86 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });

    addAutoCollider(lowerChassisMesh, { name: 'col_fire_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_fire_cab',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, (L.beltlineY + L.roofY) * 0.5, (L.doorFrontZ + L.cabRearZ) * 0.5],
        halfExtents: [L.halfW * 0.96, (L.roofY - L.beltlineY) * 0.52, (L.doorFrontZ - L.cabRearZ) * 0.52],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_aerial_ladder',
        type: 'box',
        parentNode: boomOffset,
        center: [0, 0.18 * S, L.baseLadderLen * 0.5],
        halfExtents: [0.36 * S, 0.20 * S, L.baseLadderLen * 0.54],
        layer: 'vehicle'
    });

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