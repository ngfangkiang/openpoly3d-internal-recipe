// Asset: passenger_coach | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center
// Stylized-hero intercity passenger coach with recessed vestibule door, luggage bay, full interior & roof HVAC.

export const meta = {
    id: 'passenger_coach',
    name: 'Intercity Passenger Coach',
    pack: 'vehicle_pack',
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
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transport'],
    sceneTags: ['vehicle', 'bus', 'coach', 'transit', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'express_cobalt',
            options: ['express_cobalt', 'heritage_crimson', 'emerald_tourer']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        coachLength: { type: 'number', group: 'proportion', default: 6.2, min: 5.4, max: 7.0, step: 0.4 },
        hasRoofHvac: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Express Cobalt',
            values: { colorway: 'express_cobalt', accentColor: '', coachLength: 6.2, hasRoofHvac: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Shuttle',
            values: { colorway: 'heritage_crimson', accentColor: '', coachLength: 5.4, hasRoofHvac: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Tourer Open',
            values: { colorway: 'emerald_tourer', accentColor: '', coachLength: 7.0, hasRoofHvac: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Liner',
            values: { colorway: 'express_cobalt', accentColor: '#FF9E2C', coachLength: 6.6, hasRoofHvac: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Cruiser Open',
            values: { colorway: 'heritage_crimson', accentColor: '#00E5FF', coachLength: 5.8, hasRoofHvac: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['city_bus_shelter', 'highway_toll_gantry', 'airport_shuttle_van', 'double_decker_bus'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleWheel,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['express_cobalt', 'heritage_crimson', 'emerald_tourer'], 'express_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coachLength = clamp(options.coachLength, 5.4, 7.0, 6.2);
    const hasRoofHvac = options.hasRoofHvac !== undefined ? Boolean(options.hasRoofHvac) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, coachLength, hasRoofHvac, openAmount, nightMode, scale: S });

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
        express_cobalt: {
            body: '#EEF5FB',
            stripe: '#2F6FD6',
            trim: '#252B36',
            seat: '#2B4C7E',
            rim: '#C4CFD9',
            caliper: '#D4A24C',
            light: '#FFF3D1',
            led: '#FF9E2C'
        },
        heritage_crimson: {
            body: '#FFF6E5',
            stripe: '#C93B4B',
            trim: '#2A2528',
            seat: '#7A2834',
            rim: '#D4A24C',
            caliper: '#C93B4B',
            light: '#FFF2CC',
            led: '#FF9E2C'
        },
        emerald_tourer: {
            body: '#EDF4F0',
            stripe: '#2E7D5B',
            trim: '#222A28',
            seat: '#245842',
            rim: '#B8C4D0',
            caliper: '#00E5FF',
            light: '#E8F7FF',
            led: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.express_cobalt;
    const ledHex = resolveHex(accentColor, pal.led);
    const lightHex = resolveHex(accentColor, pal.light);

    const lenM = coachLength * S;
    const halfL = lenM * 0.5;
    const frontAxleZ = coachLength * 0.25 * S;
    const rearAxleZ = -coachLength * 0.30 * S;
    const entryFrontZ = halfL - 0.16 * S;
    const entryRearZ = entryFrontZ - 0.62 * S;
    const seatRows = coachLength >= 6.6 ? 5 : coachLength <= 5.6 ? 3 : 4;

    const L = strictLayout({
        S,
        length: lenM,
        halfL,
        width: 2.24 * S,
        halfW: 1.12 * S,
        roofHalfW: 1.03 * S,
        groundClearance: 0.26 * S,
        floorY: 0.80 * S,
        beltlineY: 1.36 * S,
        roofY: 2.46 * S,
        rWheel: 0.44 * S,
        tireW: 0.32 * S,
        trackHalfW: 0.94 * S,
        frontAxleZ,
        rearAxleZ,
        entryFrontZ,
        entryRearZ,
        luggageFrontZ: frontAxleZ - 0.62 * S,
        luggageRearZ: rearAxleZ + 0.62 * S,
        seatRows,
        hasRoofHvac: hasRoofHvac ? 1 : 0
    });

    const matBody = makeMat('mat_coach_body', 'primary_surface', {
        color: pal.body,
        roughness: Math.min(0.24, roleProfile.roughnessLadder.armorOrPaint || 0.22),
        metalness: 0.12,
        hdrClearcoat: 0.78
    });
    const matStripe = makeMat('mat_coach_stripe', 'primary_surface', {
        color: pal.stripe,
        roughness: 0.24,
        metalness: 0.14,
        hdrClearcoat: 0.72
    });
    const matTrim = makeMat('mat_coach_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.78,
        metalness: 0.06,
        microKind: 'panel_lines'
    });
    const matInterior = makeMat('mat_coach_interior', 'secondary_trim', {
        color: '#3B424D',
        roughness: 0.84,
        metalness: 0.03,
        microKind: 'cloth'
    });
    const matSeat = makeMat('mat_coach_seat', 'cloth_accent', {
        color: pal.seat,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matTire = makeMat('mat_coach_tire', 'secondary_trim', {
        color: '#1E2229',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_coach_rim', 'metal_hardware', {
        color: pal.rim,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_coach_rotor', 'metal_hardware', {
        color: '#6C7480',
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_coach_caliper', 'primary_surface', {
        color: pal.caliper,
        roughness: 0.28,
        metalness: 0.22,
        aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_coach_chrome', 'metal_hardware', {
        color: '#D8E1EA',
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_coach_handrail', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matLuggageA = makeMat('mat_luggage_leather', 'cloth_accent', {
        color: '#7A4B2A',
        roughness: 0.72,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matLuggageB = makeMat('mat_luggage_shell', 'primary_surface', {
        color: '#C93B4B',
        roughness: 0.42,
        metalness: 0.08
    });
    const matGlass = makeMat('mat_coach_glass', 'glass_clear', {
        color: '#7AC4E8',
        roughness: 0.08,
        metalness: 0.14,
        transparent: true,
        opacity: 0.48,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matHeadlight = makeMat('mat_coach_headlight', 'emissive_core', {
        color: lightHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: lightHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matTailLight = makeMat('mat_coach_taillight', 'emissive_core', {
        color: '#FF2A3C',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#FF2A3C',
        emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C',
        dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C',
        nightEmissiveIntensity: 1.45,
        nightUseAccent: false
    });
    const matAmberMarker = makeMat('mat_coach_marker', 'emissive_core', {
        color: ledHex,
        roughness: 0.16,
        metalness: 0.05,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matCabinGlow = makeMat('mat_coach_cabin_light', 'emissive_core', {
        color: '#FFE8B6',
        roughness: 0.20,
        metalness: 0.02,
        emissive: '#FFE8B6',
        emissiveIntensity: nightMode ? 0.95 : 0.12,
        dayEmissive: '#FFE8B6',
        dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFE8B6',
        nightEmissiveIntensity: 0.95,
        nightUseAccent: false
    });

    const matDestDecal = makeCanvasDecal('mat_coach_dest_board', (ctx, w, h) => {
        ctx.fillStyle = '#14171D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2E3542';
        ctx.lineWidth = 6;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = ledHex;
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('101 EXPRESS · CENTRAL', w * 0.5, h * 0.52, w - 36);
    }, {
        width: 512,
        height: 128,
        transparent: false,
        roughness: 0.18,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.2 : 0.45,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.2,
        nightUseAccent: true
    });

    const matDashDecal = makeCanvasDecal('mat_coach_dash_hud', (ctx, w, h) => {
        ctx.fillStyle = '#12161E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.28, h * 0.54, h * 0.32, Math.PI * 0.8, Math.PI * 2.2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.72, h * 0.54, h * 0.32, Math.PI * 0.8, Math.PI * 2.2);
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('80 KM/H', w * 0.5, h * 0.46, w * 0.34);
        ctx.fillStyle = '#56A846';
        ctx.fillRect(w * 0.40, h * 0.64, w * 0.20, h * 0.14);
    }, {
        width: 512,
        height: 128,
        transparent: false,
        roughness: 0.2,
        emissive: '#38BDF8',
        emissiveIntensity: nightMode ? 0.9 : 0.35,
        dayEmissive: '#38BDF8',
        dayEmissiveIntensity: 0.35,
        nightEmissive: '#38BDF8',
        nightEmissiveIntensity: 0.9
    });

    const matLiveryDecal = makeCanvasDecal('mat_coach_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(10, h * 0.18, w - 20, h * 0.24);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(10, h * 0.48, w - 20, h * 0.10);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('COACH LINE 101', 24, h * 0.78, w - 48);
    }, {
        width: 512,
        height: 128,
        transparent: true,
        roughness: 0.32
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.express_cobalt;
        const lx = rHex(applied.accentColor, p.led);
        const hx = rHex(applied.accentColor, p.light);
        if (matByName.mat_coach_body) matByName.mat_coach_body.color.set(p.body);
        if (matByName.mat_coach_stripe) matByName.mat_coach_stripe.color.set(p.stripe);
        if (matByName.mat_coach_trim) matByName.mat_coach_trim.color.set(p.trim);
        if (matByName.mat_coach_seat) matByName.mat_coach_seat.color.set(p.seat);
        if (matByName.mat_coach_rim) matByName.mat_coach_rim.color.set(p.rim);
        if (matByName.mat_coach_caliper) matByName.mat_coach_caliper.color.set(p.caliper);
        if (matByName.mat_coach_headlight) {
            matByName.mat_coach_headlight.color.set(hx);
            setDayEmissive(matByName.mat_coach_headlight, hx, 0.28);
            setNightEmissive(matByName.mat_coach_headlight, hx, 1.55);
        }
        if (matByName.mat_coach_marker) {
            matByName.mat_coach_marker.color.set(lx);
            setDayEmissive(matByName.mat_coach_marker, lx, 0.22);
            setNightEmissive(matByName.mat_coach_marker, lx, 1.35);
        }
    });

    // ---- 1. Single-Root Kinematic Chassis ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.02 * S,
        trunkSlopeDrop: 0.0,
        hoodLength: 0.18 * S,
        trunkLength: 0.14 * S,
        bevel: 0.04 * S,
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('coach_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    // Accent waist belt band on both flanks (protruding cleanly beyond lowerChassis)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bandLen = sgn < 0 ? (L.entryRearZ - (-L.halfL + 0.14 * S)) : (L.length - 0.28 * S);
        const bandCenterZ = sgn < 0 ? (L.entryRearZ + (-L.halfL + 0.14 * S)) * 0.5 : 0;
        const waistBand = makeMesh(
            `waist_stripe_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.16 * S, bandLen, 0.008 * S, 2, 2.4)),
            matStripe
        );
        waistBand.position.set(sgn * (L.halfW + 0.006 * S), L.beltlineY - 0.09 * S, bandCenterZ);
        chassisPivot.add(waistBand);
    }

    // Side livery decals on unobstructed upper-mid flank panels
    mountSurfaceDecal('livery_decal_l', lowerChassis, matLiveryDecal, [1.85 * S, 0.44 * S], {
        face: '+x',
        surfaceOffset: 0.006 * S,
        offsetUV: [0.0, -0.04 * S]
    });

    // ---- 2. Front Fascia, Bumper, Grille, Headlights & Rear Engine Bay ----
    const frontBumper = makeMesh(
        'front_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.24 * S, 0.22 * S, 0.04 * S, 2, 2.4)),
        matTrim
    );
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, L.halfL + 0.01 * S);

    const frontGrille = makeMesh(
        'front_grille',
        makeRecessedPanel(L.width * 0.52, 0.30 * S, 0.09 * S, 0.026 * S, 0.045 * S, 0.008 * S),
        matTrim
    );
    frontGrille.position.set(0, L.groundClearance + 0.46 * S, L.halfL - 0.005 * S);

    const frontEmblem = makeMesh(
        'front_emblem_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.44, 0.048 * S, 0.035 * S, 0.010 * S, 2, 2.4)),
        matChrome
    );
    frontEmblem.position.set(0, L.groundClearance + 0.72 * S, L.halfL + 0.014 * S);

    const rearBumper = makeMesh(
        'rear_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.24 * S, 0.20 * S, 0.038 * S, 2, 2.4)),
        matTrim
    );
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.halfL - 0.01 * S);

    const rearEngineGrille = makeMesh(
        'rear_engine_louvers',
        makeRecessedPanel(L.width * 0.64, 0.44 * S, 0.09 * S, 0.03 * S, 0.048 * S, 0.008 * S, { upAxis: '-z' }),
        matTrim
    );
    rearEngineGrille.position.set(0, L.groundClearance + 0.56 * S, -L.halfL + 0.005 * S);

    const rearStripe = makeMesh(
        'rear_accent_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.92, 0.16 * S, 0.04 * S, 0.012 * S, 2, 2.4)),
        matStripe
    );
    rearStripe.position.set(0, L.beltlineY - 0.09 * S, -L.halfL - 0.008 * S);

    chassisPivot.add(frontBumper, frontGrille, frontEmblem, rearBumper, rearEngineGrille, rearStripe);

    // Headlights, Taillights & Chrome Exhaust Pipes
    const exhaustGeo = makeLatheProfile(
        [[0, 0], [0.048 * S, 0], [0.052 * S, 0.18 * S], [0.038 * S, 0.18 * S], [0, 0.16 * S]],
        10
    );
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(
            `headlight_bezel_${tag}`,
            makeRecessedPanel(0.36 * S, 0.20 * S, 0.08 * S, 0.024 * S, 0.038 * S, 0.008 * S),
            matTrim
        );
        hlBezel.position.set(sgn * 0.80 * S, L.groundClearance + 0.44 * S, L.halfL - 0.006 * S);

        const hlLens = makeMesh(
            `headlight_lens_${tag}`,
            makeRoundedBox(0.28 * S, 0.12 * S, 0.028 * S, 0.010 * S, 1, 2.6),
            matHeadlight,
            false
        );
        hlLens.position.set(sgn * 0.80 * S, L.groundClearance + 0.44 * S, L.halfL + 0.024 * S);

        const tlBezel = makeMesh(
            `taillight_bezel_${tag}`,
            makeRecessedPanel(0.20 * S, 0.48 * S, 0.08 * S, 0.022 * S, 0.034 * S, 0.008 * S, { upAxis: '-z' }),
            matTrim
        );
        tlBezel.position.set(sgn * 0.90 * S, L.groundClearance + 0.62 * S, -L.halfL + 0.006 * S);

        const tlLens = makeMesh(
            `taillight_lens_${tag}`,
            makeRoundedBox(0.13 * S, 0.38 * S, 0.026 * S, 0.008 * S, 1, 2.6),
            matTailLight,
            false
        );
        tlLens.position.set(sgn * 0.90 * S, L.groundClearance + 0.62 * S, -L.halfL - 0.024 * S);

        const pipe = makeMesh(`exhaust_pipe_${tag}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.58 * S, L.groundClearance + 0.06 * S, -L.halfL - 0.06 * S);

        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens, pipe);
    }
    exhaustGeo.dispose();

    // ---- 3. Upper Panoramic Greenhouse, Pillars, Roof & Destination Brow ----
    const frontTopZ = L.halfL - 0.24 * S;
    const rearTopZ = -L.halfL + 0.12 * S;
    const roofLen = frontTopZ - rearTopZ;
    const roofCenterZ = (frontTopZ + rearTopZ) * 0.5;
    const windowH = L.roofY - L.beltlineY - 0.10 * S;
    const windowMidY = L.beltlineY + windowH * 0.5;

    const roofCrown = markNamedPart(makeMesh(
        'coach_roof_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofHalfW * 2.02, 0.18 * S, roofLen, 0.065 * S, 2, 2.5)),
        matBody
    ));
    roofCrown.position.set(0, L.roofY - 0.03 * S, roofCenterZ);
    chassisPivot.add(roofCrown);

    // Front brow fairing with recessed LED destination sign
    const browFairing = makeMesh(
        'front_dest_brow',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofHalfW * 1.94, 0.24 * S, 0.28 * S, 0.045 * S, 2, 2.4)),
        matStripe
    );
    browFairing.position.set(0, L.roofY - 0.12 * S, frontTopZ + 0.06 * S);
    chassisPivot.add(browFairing);

    const destBezel = makeMesh(
        'dest_board_bezel',
        makeRecessedPanel(1.36 * S, 0.18 * S, 0.07 * S, 0.018 * S, 0.026 * S, 0.006 * S),
        matTrim
    );
    destBezel.position.set(0, L.roofY - 0.12 * S, frontTopZ + 0.19 * S);
    chassisPivot.add(destBezel);
    mountSurfaceDecal('dest_board_decal', destBezel, matDestDecal, [1.26 * S, 0.13 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.022 * S,
        surfaceOffset: 0.004 * S
    });

    // Front A-pillars, Rear Corner Piers & Side Window Mullions
    const pillarZList = [];
    const pillarCount = L.seatRows + 1;
    const zSpanStart = L.entryRearZ - 0.04 * S;
    const zSpanEnd = -L.halfL + 0.34 * S;
    for (let i = 0; i <= pillarCount; i++) {
        pillarZList.push(zSpanStart + (zSpanEnd - zSpanStart) * (i / pillarCount));
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        // Sloped front A-pillar
        makeStrutBetween(
            `pillar_a_${tag}`,
            [sgn * (L.halfW - 0.05 * S), L.beltlineY - 0.04 * S, L.halfL - 0.06 * S],
            [sgn * (L.roofHalfW - 0.04 * S), L.roofY - 0.06 * S, frontTopZ + 0.02 * S],
            0.052 * S,
            matTrim,
            { embed: 0.03 * S, parent: chassisPivot }
        );
        // Solid rear corner pier
        const rearPier = makeMesh(
            `rear_corner_pier_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, windowH + 0.14 * S, 0.36 * S, 0.032 * S, 2, 2.4)),
            matBody
        );
        rearPier.position.set(sgn * (L.roofHalfW - 0.02 * S), windowMidY + 0.02 * S, -L.halfL + 0.22 * S);
        chassisPivot.add(rearPier);

        // Side mullions between panoramic windows
        for (let i = 0; i < pillarZList.length; i++) {
            const pz = pillarZList[i];
            makeStrutBetween(
                `mullion_${tag}_${i}`,
                [sgn * (L.halfW - 0.06 * S), L.beltlineY - 0.04 * S, pz],
                [sgn * (L.roofHalfW - 0.04 * S), L.roofY - 0.06 * S, pz],
                0.036 * S,
                matTrim,
                { embed: 0.025 * S, parent: chassisPivot }
            );
        }
    }

    // Panoramic Windshield, Rear Window & Side Glazing (offset cleanly outside mullions, aoOccluder=false)
    const wsHeight = Math.hypot(L.roofY - 0.22 * S - L.beltlineY, (L.halfL - 0.06 * S) - (frontTopZ + 0.05 * S));
    const wsTilt = Math.atan2((L.halfL - 0.06 * S) - (frontTopZ + 0.05 * S), L.roofY - 0.22 * S - L.beltlineY);
    const windshield = makeMesh(
        'coach_windshield',
        makeRoundedBox(L.roofHalfW * 1.92, wsHeight, 0.032 * S, 0.010 * S, 1, 2.4),
        matGlass,
        false
    );
    windshield.userData.aoOccluder = false;
    windshield.position.set(0, (L.beltlineY + L.roofY - 0.22 * S) * 0.5, (L.halfL - 0.05 * S + frontTopZ + 0.05 * S) * 0.5);
    windshield.rotation.x = -wsTilt;
    chassisPivot.add(windshield);

    const rearGlass = makeMesh(
        'coach_rear_glass',
        makeRoundedBox(L.roofHalfW * 1.54, windowH * 0.78, 0.032 * S, 0.010 * S, 1, 2.4),
        matGlass,
        false
    );
    rearGlass.userData.aoOccluder = false;
    rearGlass.position.set(0, windowMidY + 0.06 * S, -L.halfL + 0.06 * S);
    chassisPivot.add(rearGlass);

    const tumbleAngle = Math.atan2(L.halfW - L.roofHalfW, L.roofY - L.beltlineY);
    const sideGlassH = Math.hypot(L.halfW - L.roofHalfW, windowH);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gStartZ = sgn < 0 ? L.entryRearZ - 0.02 * S : L.halfL - 0.14 * S;
        const gEndZ = -L.halfL + 0.36 * S;
        const gLen = gStartZ - gEndZ;
        const sideGlass = makeMesh(
            `side_panoramic_glass_${tag}`,
            makeRoundedBox(0.026 * S, sideGlassH, gLen, 0.008 * S, 1, 2.4),
            matGlass,
            false
        );
        sideGlass.userData.aoOccluder = false;
        sideGlass.position.set(sgn * ((L.halfW + L.roofHalfW) * 0.5 - 0.006 * S), windowMidY, (gStartZ + gEndZ) * 0.5);
        sideGlass.rotation.z = sgn * tumbleAngle;
        chassisPivot.add(sideGlass);
    }

    // ---- 4. Full Cabin Interior (Driver Cockpit + Passenger Seating Rows + Parcel Racks) ----
    const cabinFloor = makeMesh(
        'cabin_floor_deck',
        makeRoundedBox(L.width - 0.24 * S, 0.08 * S, L.length - 0.36 * S, 0.015 * S, 1, 2.4),
        matInterior
    );
    cabinFloor.position.set(0, L.floorY - 0.04 * S, -0.04 * S);

    const aisleRunner = makeMesh(
        'cabin_aisle_runner',
        makeRoundedBox(0.46 * S, 0.018 * S, L.length - 0.60 * S, 0.006 * S, 1, 2.4),
        matTrim
    );
    aisleRunner.position.set(0, L.floorY + 0.009 * S, -0.10 * S);

    const cabinLightStrip = makeMesh(
        'cabin_ceiling_light',
        makeRoundedBox(0.24 * S, 0.024 * S, roofLen * 0.78, 0.008 * S, 1, 2.4),
        matCabinGlow,
        false
    );
    cabinLightStrip.position.set(0, L.roofY - 0.13 * S, roofCenterZ - 0.10 * S);
    chassisPivot.add(cabinFloor, aisleRunner, cabinLightStrip);

    // Overhead parcel racks
    for (const sgn of [-1, 1]) {
        const rack = makeMesh(
            `parcel_rack_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.36 * S, 0.05 * S, roofLen * 0.72, 0.012 * S, 1, 2.4),
            matInterior
        );
        rack.position.set(sgn * (L.roofHalfW - 0.24 * S), L.roofY - 0.34 * S, roofCenterZ - 0.22 * S);
        chassisPivot.add(rack);
    }

    // Driver Cockpit (LHD +X side)
    const driverX = 0.56 * S;
    const driverZ = L.halfL - 0.96 * S;
    const dashConsole = makeMesh(
        'driver_dashboard',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.56, 0.42 * S, 0.46 * S, 0.04 * S, 2, 2.4)),
        matTrim
    );
    dashConsole.position.set(0.28 * S, L.floorY + 0.36 * S, L.halfL - 0.38 * S);
    chassisPivot.add(dashConsole);

    mountSurfaceDecal('dash_hud_decal', dashConsole, matDashDecal, [0.46 * S, 0.13 * S], {
        face: '-z',
        surfaceOffset: 0.005 * S,
        offsetUV: [0.22 * S, 0.08 * S]
    });

    makeStrutBetween(
        'steering_column',
        [driverX, L.floorY + 0.20 * S, L.halfL - 0.48 * S],
        [driverX, L.floorY + 0.62 * S, L.halfL - 0.66 * S],
        0.032 * S,
        matTrim,
        { embed: 0.02 * S, parent: chassisPivot }
    );
    const steerGeo = new THREE.TorusGeometry(0.19 * S, 0.024 * S, 8, 16);
    const steerWheel = makeMesh('steering_wheel', steerGeo, matTrim);
    steerWheel.position.set(driverX, L.floorY + 0.63 * S, L.halfL - 0.67 * S);
    steerWheel.rotation.x = Math.PI * 0.32;
    chassisPivot.add(steerWheel);
    steerGeo.dispose();

    const driverSeatBase = makeMesh('driver_seat_cushion', makeRoundedBox(0.46 * S, 0.12 * S, 0.44 * S, 0.03 * S, 2, 2.4), matSeat);
    driverSeatBase.position.set(driverX, L.floorY + 0.24 * S, driverZ);
    const driverSeatBack = makeMesh('driver_seat_back', makeRoundedBox(0.44 * S, 0.62 * S, 0.11 * S, 0.03 * S, 2, 2.4), matSeat);
    driverSeatBack.position.set(driverX, L.floorY + 0.56 * S, driverZ - 0.18 * S);
    driverSeatBack.rotation.x = -0.14;
    const driverPartition = makeMesh('driver_modesty_panel', makeRoundedBox(0.76 * S, 0.72 * S, 0.05 * S, 0.015 * S, 1, 2.4), matInterior);
    driverPartition.position.set(0.56 * S, L.floorY + 0.38 * S, driverZ - 0.36 * S);
    chassisPivot.add(driverSeatBase, driverSeatBack, driverPartition);

    // Passenger Seating Rows (2 pairs per row across aisle)
    const seatStartZ = driverZ - 0.84 * S;
    const seatEndZ = -L.halfL + 0.62 * S;
    let seatIdx = 0;
    for (let r = 0; r < L.seatRows; r++) {
        const rz = L.seatRows > 1 ? seatStartZ + (seatEndZ - seatStartZ) * (r / (L.seatRows - 1)) : (seatStartZ + seatEndZ) * 0.5;
        for (const sgn of [-1, 1]) {
            const pairX = sgn * 0.64 * S;
            const benchCushion = makeMesh(
                `pass_seat_base_${r}_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.76 * S, 0.11 * S, 0.44 * S, 0.028 * S, 1, 2.4),
                matSeat
            );
            benchCushion.position.set(pairX, L.floorY + 0.26 * S, rz);

            const benchBack = makeMesh(
                `pass_seat_back_${r}_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.74 * S, 0.64 * S, 0.11 * S, 0.028 * S, 1, 2.4),
                matSeat
            );
            benchBack.position.set(pairX, L.floorY + 0.58 * S, rz - 0.17 * S);
            benchBack.rotation.x = -0.16;

            const seatLeg = makeMesh(
                `pass_seat_pedestal_${r}_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.10 * S, 0.24 * S, 0.28 * S, 0.015 * S, 1, 2.4),
                matTrim
            );
            seatLeg.position.set(pairX, L.floorY + 0.12 * S, rz);

            chassisPivot.add(benchCushion, benchBack, seatLeg);

            seatIdx++;
            if (seatIdx <= 10) {
                addSocket(`passenger_seat_${seatIdx}`, chassisPivot, [pairX, L.floorY + 0.34 * S, rz + 0.02 * S], [0, 0, 0], {
                    accepts: ['character_rider']
                });
            }
        }
    }

    // ---- 5. Recessed Front Passenger Entry Vestibule & Articulated Entry Door (-X Curb Side) ----
    const entryCenterZ = (L.entryFrontZ + L.entryRearZ) * 0.5;
    const entryW = L.entryFrontZ - L.entryRearZ;
    const entryBotY = L.groundClearance + 0.06 * S;
    const entryTopY = L.roofY - 0.16 * S;
    const entryH = entryTopY - entryBotY;

    const entryAlcove = makeMesh(
        'entry_vestibule_jamb',
        makeRecessedPanel(0.22 * S, entryH, entryW + 0.06 * S, 0.04 * S, 0.18 * S, 0.010 * S, { upAxis: '-x' }),
        matTrim
    );
    entryAlcove.position.set(-L.halfW + 0.09 * S, entryBotY + entryH * 0.5, entryCenterZ);
    chassisPivot.add(entryAlcove);

    for (let st = 0; st < 2; st++) {
        const stepMesh = makeMesh(
            `entry_step_${st + 1}`,
            makeRoundedBox(0.22 * S, 0.05 * S, entryW - 0.06 * S, 0.01 * S, 1, 2.4),
            matInterior
        );
        stepMesh.position.set(-L.halfW + 0.14 * S + st * 0.08 * S, entryBotY + 0.12 * S + st * 0.22 * S, entryCenterZ);
        chassisPivot.add(stepMesh);
    }

    makeStrutBetween(
        'entry_handrail',
        [-L.halfW + 0.12 * S, entryBotY + 0.28 * S, L.entryRearZ + 0.07 * S],
        [-L.halfW + 0.24 * S, L.floorY + 0.68 * S, L.entryRearZ + 0.07 * S],
        0.018 * S,
        matBrass,
        { embed: 0.02 * S, parent: chassisPivot }
    );

    const doorEntryPivot = markNamedPart(mountPivotAtLocal('door_entry_pivot', chassisPivot, [-L.halfW - 0.01 * S, entryBotY + entryH * 0.5, L.entryFrontZ], {
        role: 'vehicle_door',
        axes: ['y'],
        limitsDeg: { y: [0, 88] },
        defaultOpenRatio: openAmount
    }));
    const doorEntryOffset = makeOffsetGroup(doorEntryPivot, 'door_entry_offset', { rot: [0, openAmount * 1.32, 0] });

    const doorLowerLeaf = makeMesh(
        'door_entry_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.beltlineY - entryBotY, entryW, 0.014 * S, 2, 2.4)),
        matBody
    );
    doorLowerLeaf.position.set(0.01 * S, (L.beltlineY - entryBotY) * 0.5 - entryH * 0.5, -entryW * 0.5);

    const doorStripe = makeMesh(
        'door_entry_stripe',
        makeRoundedBox(0.018 * S, 0.15 * S, entryW - 0.04 * S, 0.005 * S, 1, 2.4),
        matStripe
    );
    doorStripe.position.set(-0.022 * S, L.beltlineY - 0.09 * S - (entryBotY + entryH * 0.5), -entryW * 0.5);

    const doorUpperFrame = makeMesh(
        'door_entry_frame',
        makeRecessedPanel(0.052 * S, entryTopY - L.beltlineY, entryW, 0.045 * S, 0.024 * S, 0.008 * S, { upAxis: '-x' }),
        matTrim
    );
    doorUpperFrame.position.set(0.02 * S, entryH * 0.5 - (entryTopY - L.beltlineY) * 0.5, -entryW * 0.5);

    const doorGlass = makeMesh(
        'door_entry_glass',
        makeRoundedBox(0.022 * S, entryTopY - L.beltlineY - 0.10 * S, entryW - 0.10 * S, 0.006 * S, 1, 2.4),
        matGlass,
        false
    );
    doorGlass.userData.aoOccluder = false;
    doorGlass.position.set(0.012 * S, entryH * 0.5 - (entryTopY - L.beltlineY) * 0.5, -entryW * 0.5);

    const doorHandle = makeMesh('door_entry_handle', makeRoundedBox(0.032 * S, 0.16 * S, 0.035 * S, 0.008 * S, 1, 2.4), matChrome);
    doorHandle.position.set(-0.03 * S, -0.06 * S, -entryW + 0.08 * S);

    doorEntryOffset.add(doorLowerLeaf, doorStripe, doorUpperFrame, doorGlass, doorHandle);

    // ---- 6. Articulated Underfloor Luggage Bay & Suitcases (-X Mid-Flank, Hero Asymmetry) ----
    const lugLen = Math.max(1.1 * S, L.luggageFrontZ - L.luggageRearZ);
    const lugCenterZ = (L.luggageFrontZ + L.luggageRearZ) * 0.5;
    const lugH = 0.62 * S;
    const lugTopY = L.beltlineY - 0.34 * S;
    const lugMidY = lugTopY - lugH * 0.5;

    const luggageBayRecess = makeMesh(
        'luggage_bay_recess',
        makeRecessedPanel(0.32 * S, lugH, lugLen, 0.04 * S, 0.26 * S, 0.010 * S, { upAxis: '-x' }),
        matTrim
    );
    luggageBayRecess.position.set(-L.halfW + 0.14 * S, lugMidY, lugCenterZ);
    chassisPivot.add(luggageBayRecess);

    const suitcaseA = makeMesh('luggage_suitcase_a', makeRoundedBox(0.20 * S, 0.38 * S, 0.46 * S, 0.03 * S, 2, 2.4), matLuggageA);
    suitcaseA.position.set(-L.halfW + 0.18 * S, lugMidY - 0.06 * S, lugCenterZ + 0.26 * S);
    const suitcaseB = makeMesh('luggage_suitcase_b', makeRoundedBox(0.18 * S, 0.32 * S, 0.42 * S, 0.03 * S, 2, 2.4), matLuggageB);
    suitcaseB.position.set(-L.halfW + 0.19 * S, lugMidY - 0.09 * S, lugCenterZ - 0.24 * S);
    chassisPivot.add(suitcaseA, suitcaseB);

    const luggageDoorPivot = markNamedPart(mountPivotAtLocal('luggage_door_r_pivot', chassisPivot, [-L.halfW - 0.01 * S, lugTopY, lugCenterZ], {
        role: 'cargo_hatch',
        axes: ['z'],
        limitsDeg: { z: [-75, 0] },
        defaultOpenRatio: openAmount
    }));
    const luggageDoorOffset = makeOffsetGroup(luggageDoorPivot, 'luggage_door_r_offset', { rot: [0, 0, -openAmount * 1.12] });
    const luggageHatchMesh = makeMesh(
        'luggage_hatch_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, lugH, lugLen - 0.02 * S, 0.014 * S, 2, 2.4)),
        matBody
    );
    luggageHatchMesh.position.set(0.01 * S, -lugH * 0.5, 0);
    const luggageLatch = makeMesh('luggage_hatch_latch', makeRoundedBox(0.028 * S, 0.05 * S, 0.14 * S, 0.008 * S, 1, 2.4), matChrome);
    luggageLatch.position.set(-0.022 * S, -lugH + 0.09 * S, 0);
    luggageDoorOffset.add(luggageHatchMesh, luggageLatch);

    // Opposite (+X) asymmetric service hatch & fuel filler cap
    const serviceHatch = makeMesh(
        'service_hatch_l',
        makeRecessedPanel(0.05 * S, 0.42 * S, 0.56 * S, 0.025 * S, 0.02 * S, 0.006 * S, { upAxis: '+x' }),
        matTrim
    );
    serviceHatch.position.set(L.halfW - 0.004 * S, lugMidY + 0.04 * S, L.rearAxleZ + 0.96 * S);
    chassisPivot.add(serviceHatch);

    // ---- 7. Gooseneck Tour Coach Side Mirrors ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mirrorArmGeo = makeTaperedTube(
            [
                [sgn * (L.roofHalfW - 0.02 * S), L.roofY - 0.30 * S, frontTopZ + 0.02 * S],
                [sgn * (L.halfW + 0.16 * S), L.roofY - 0.26 * S, L.halfL + 0.14 * S],
                [sgn * (L.halfW + 0.18 * S), L.roofY - 0.46 * S, L.halfL + 0.12 * S]
            ],
            [0.026 * S, 0.022 * S, 0.020 * S],
            12,
            8
        );
        const mirrorArm = makeMesh(`mirror_arm_${tag}`, mirrorArmGeo, matTrim);
        mirrorArmGeo.dispose();

        const mirrorHead = makeMesh(
            `mirror_head_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.34 * S, 0.14 * S, 0.024 * S, 2, 2.4)),
            matBody
        );
        mirrorHead.position.set(sgn * (L.halfW + 0.18 * S), L.roofY - 0.56 * S, L.halfL + 0.12 * S);

        const mirrorGlass = makeMesh(
            `mirror_glass_${tag}`,
            makeRoundedBox(0.085 * S, 0.28 * S, 0.018 * S, 0.006 * S, 1, 2.4),
            matGlass,
            false
        );
        mirrorGlass.position.set(sgn * (L.halfW + 0.18 * S), L.roofY - 0.56 * S, L.halfL + 0.046 * S);

        chassisPivot.add(mirrorArm, mirrorHead, mirrorGlass);
    }

    // ---- 8. Roof HVAC Pod & Clearance Markers (Structure Knob) ----
    if (hasRoofHvac) {
        const hvacPod = markNamedPart(makeMesh(
            'roof_hvac_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(1.38 * S, 0.24 * S, 2.10 * S, 0.07 * S, 2, 2.5)),
            matBody
        ));
        hvacPod.position.set(0, L.roofY + 0.14 * S, -0.18 * S);

        const hvacStripe = makeMesh(
            'roof_hvac_trim',
            makeRoundedBox(1.42 * S, 0.06 * S, 1.88 * S, 0.018 * S, 1, 2.4),
            matStripe
        );
        hvacStripe.position.set(0, L.roofY + 0.13 * S, -0.18 * S);

        const hvacVentF = makeMesh(
            'roof_hvac_vent_f',
            makeRecessedPanel(0.92 * S, 0.05 * S, 0.62 * S, 0.03 * S, 0.028 * S, 0.008 * S, { upAxis: '+y' }),
            matTrim
        );
        hvacVentF.position.set(0, L.roofY + 0.248 * S, 0.28 * S);

        const hvacVentR = makeMesh(
            'roof_hvac_vent_r',
            makeRecessedPanel(0.92 * S, 0.05 * S, 0.62 * S, 0.03 * S, 0.028 * S, 0.008 * S, { upAxis: '+y' }),
            matTrim
        );
        hvacVentR.position.set(0, L.roofY + 0.248 * S, -0.64 * S);

        // Asymmetric comms shark-fin antenna on rear-left roof
        const antennaFin = makeMesh(
            'roof_comms_antenna',
            bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.18 * S, 0.26 * S, 0.014 * S, 2, 2.4)),
            matTrim
        );
        antennaFin.position.set(0.46 * S, L.roofY + 0.11 * S, rearTopZ + 0.42 * S);

        chassisPivot.add(hvacPod, hvacStripe, hvacVentF, hvacVentR, antennaFin);
    } else {
        // Sleek low-profile touring roof hatches & chrome side rails
        for (const [tag, zOff] of [['f', 0.65 * S], ['r', -0.95 * S]]) {
            const hatch = makeMesh(
                `roof_skylight_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.07 * S, 0.62 * S, 0.02 * S, 2, 2.4)),
                matTrim
            );
            hatch.position.set(0, L.roofY + 0.075 * S, zOff);
            chassisPivot.add(hatch);
        }
        for (const sgn of [-1, 1]) {
            const rail = makeMesh(
                `roof_chrome_rail_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.045 * S, 0.055 * S, roofLen * 0.78, 0.014 * S, 1, 2.4),
                matChrome
            );
            rail.position.set(sgn * (L.roofHalfW - 0.14 * S), L.roofY + 0.08 * S, roofCenterZ - 0.06 * S);
            chassisPivot.add(rail);
        }
    }

    // Roof clearance marker lights (front amber, rear red)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fMarker = makeMesh(`roof_marker_f_${tag}`, makeRoundedBox(0.10 * S, 0.048 * S, 0.06 * S, 0.012 * S, 1, 2.4), matAmberMarker, false);
        fMarker.position.set(sgn * (L.roofHalfW - 0.16 * S), L.roofY + 0.03 * S, frontTopZ + 0.12 * S);
        const rMarker = makeMesh(`roof_marker_r_${tag}`, makeRoundedBox(0.10 * S, 0.048 * S, 0.06 * S, 0.012 * S, 1, 2.4), matTailLight, false);
        rMarker.position.set(sgn * (L.roofHalfW - 0.16 * S), L.roofY + 0.03 * S, rearTopZ - 0.04 * S);
        chassisPivot.add(fMarker, rMarker);
    }

    // ---- 9. Steerable Front Wheels, Rear Wheels, Axles & Fender Flares ----
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.042 * S, 6, 16, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(
            `axle_shaft_${axleTag}`,
            [-L.trackHalfW, L.rWheel, zPos],
            [L.trackHalfW, L.rWheel, zPos],
            0.055 * S,
            matTrim,
            { embed: 0.03 * S, parent: chassisPivot }
        );
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer',
                    axes: ['y'],
                    limitsDeg: { y: [-30, 30] }
                }))
                : chassisPivot;

            const wPivot = markNamedPart(mountPivotAtLocal(
                `wheel_${axleTag}${side}_pivot`,
                host,
                canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos],
                { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
            ));

            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S,
                wheelR: L.rWheel,
                tireW: L.tireW,
                side,
                spokeCount: 6
            }, {
                tire: matTire,
                rim: matRim,
                rotor: matRotor,
                caliper: matCaliper
            });
        }
    }
    flareGeo.dispose();

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [driverX, L.floorY + 0.34 * S, driverZ + 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('roof_mount', chassisPivot, [0, L.roofY + (hasRoofHvac ? 0.28 : 0.10) * S, 0.10 * S], [0, 0, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider(chassisPivot, {
        name: 'col_coach_body',
        type: 'box',
        parentNode: chassisPivot,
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
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}