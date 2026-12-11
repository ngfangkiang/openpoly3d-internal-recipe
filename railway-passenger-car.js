// Asset: railway_passenger_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Stylized-hero railway passenger coach with twin swivel bogies, flanged steel wheels, sliding vestibule doors, visible cabin interior, and 512px route liveries.

export const meta = {
    id: 'railway_passenger_car',
    name: 'Railway Passenger Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_seating'],
    sceneTags: ['vehicle', 'train', 'railway', 'passenger_car', 'transit', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'express_crimson', options: ['express_crimson', 'alpine_cobalt', 'heritage_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carLength: { type: 'number', group: 'proportion', default: 7.8, min: 6.8, max: 8.8, step: 0.5 },
        hasRoofHvac: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Express Crimson', values: { colorway: 'express_crimson', accentColor: '', carLength: 7.8, hasRoofHvac: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Heritage Short Coach', values: { colorway: 'heritage_emerald', accentColor: '', carLength: 6.8, hasRoofHvac: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Alpine Boarding', values: { colorway: 'alpine_cobalt', accentColor: '', carLength: 8.8, hasRoofHvac: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Sleeper Express', values: { colorway: 'alpine_cobalt', accentColor: '#FF9E2C', carLength: 7.8, hasRoofHvac: true, openAmount: 0.0, nightMode: true, scale: 0.95 } },
        alt_silhouette: { label: 'Clerestory Coach Open', values: { colorway: 'heritage_emerald', accentColor: '#00E5FF', carLength: 8.3, hasRoofHvac: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['railway_diesel_locomotive', 'railway_straight_track_6m', 'railway_station_platform_canopy', 'railway_crossing_signal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['express_crimson', 'alpine_cobalt', 'heritage_emerald'], 'express_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carLength = clamp(options.carLength, 6.8, 8.8, 7.8);
    const hasRoofHvac = options.hasRoofHvac !== undefined ? Boolean(options.hasRoofHvac) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carLength, hasRoofHvac, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        express_crimson: {
            body: '#C93B4B', upper: '#EEF5FB', stripe: '#D4A24C', roof: '#4A525E',
            seat: '#8E2838', underframe: '#2A3038', lamp: '#FF9E2C', route: 'EXPRESS 04 · CENTRAL'
        },
        alpine_cobalt: {
            body: '#2F6FD6', upper: '#F2F6FA', stripe: '#E8B84B', roof: '#414B59',
            seat: '#244A85', underframe: '#262C34', lamp: '#00E5FF', route: 'ALPINE 12 · PANORAMA'
        },
        heritage_emerald: {
            body: '#2E6F40', upper: '#F4ECDC', stripe: '#D4A24C', roof: '#3D444C',
            seat: '#6E3B28', underframe: '#282B2E', lamp: '#FFAE42', route: 'HERITAGE 08 · HIGHLAND'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.express_crimson;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const lenM = carLength * S;
    const halfLen = lenM * 0.5;
    const widthM = 2.48 * S;
    const halfW = widthM * 0.5;
    const vestLen = 0.96 * S;
    const saloonHalfZ = halfLen - vestLen - 0.22 * S;

    const L = strictLayout({
        S,
        length: lenM,
        halfLen,
        width: widthM,
        halfW,
        rWheel: 0.38 * S,
        wheelThick: 0.13 * S,
        railGaugeHalfW: 0.72 * S,
        bogieFrameHalfW: 0.88 * S,
        bogieOffsetZ: Math.max(1.85 * S, halfLen - 1.58 * S),
        bogieAxleHalfSpan: 0.74 * S,
        floorY: 0.96 * S,
        beltlineY: 1.88 * S,
        windowTopY: 2.66 * S,
        roofBaseY: 2.86 * S,
        roofPeakY: 3.16 * S,
        wallThick: 0.12 * S,
        vestLen,
        saloonHalfZ,
        doorW: 0.78 * S,
        doorH: 1.72 * S,
        doorSlideMax: 0.62 * S,
        doorZ: halfLen - 0.62 * S,
        rBuffer: 0.13 * S,
        rTank: 0.17 * S,
        rSpring: 0.11 * S,
        rVent: 0.11 * S,
        hasRoofHvac
    });

    const matBody = makeMat('mat_coach_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.26, metalness: 0.14, hdrClearcoat: 0.72
    });
    const matUpper = makeMat('mat_coach_upper', 'primary_surface', {
        color: pal.upper, roughness: 0.30, metalness: 0.08, hdrClearcoat: 0.55
    });
    const matStripe = makeMat('mat_coach_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.28, metalness: 0.46, hdrMetalness: 0.82
    });
    const matRoof = makeMat('mat_coach_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.64, metalness: 0.18, microKind: 'panel_lines'
    });
    const matUnderframe = makeMat('mat_coach_underframe', 'secondary_trim', {
        color: pal.underframe, roughness: 0.74, metalness: 0.22, microKind: 'metal'
    });
    const matRubber = makeMat('mat_coach_rubber', 'secondary_trim', {
        color: '#22262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_coach_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkIron = makeMat('mat_coach_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
    });
    const matWheel = makeMat('mat_rail_wheel', 'metal_hardware', {
        color: '#8E98A4', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matWheelHub = makeMat('mat_rail_wheel_hub', 'metal_hardware', {
        color: '#48505A', roughness: 0.36, metalness: 0.50, hdrMetalness: 0.80, aoAxis: 'radial_x'
    });
    const matSeat = makeMat('mat_coach_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFloor = makeMat('mat_coach_floor', 'wood_natural', {
        color: '#6E5540', roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matGlass = makeMat('mat_coach_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.14,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matLamp = makeMat('mat_coach_lamp', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.05,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLamp = makeMat('mat_coach_taillamp', 'emissive_core', {
        color: '#FF2E3B', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E3B', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2E3B', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2E3B', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matCabinLight = makeMat('mat_cabin_light', 'emissive_core', {
        color: '#FFF2CC', roughness: 0.18, metalness: 0.02,
        emissive: '#FFD78A', emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: '#FFD78A', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FFD78A', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });

    const matSideDecal = makeCanvasDecal('mat_coach_livery_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 26, 34, 0.88)';
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.route, w * 0.5, h * 0.42, w - 64);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('FIRST CLASS · CAR 04', w * 0.5, h * 0.74, w - 80);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.10, transparent: true });

    const matDestDecal = makeCanvasDecal('mat_coach_dest_decal', (ctx, w, h) => {
        ctx.fillStyle = '#14181F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#525B68';
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = lampHex;
        ctx.font = 'bold 52px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04 CENTRAL', w * 0.5, h * 0.52, w - 48);
    }, {
        width: 512, height: 128, roughness: 0.22, metalness: 0.08, transparent: false,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.22,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.express_crimson;
        const lx = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_coach_body) matByName.mat_coach_body.color.set(p.body);
        if (matByName.mat_coach_upper) matByName.mat_coach_upper.color.set(p.upper);
        if (matByName.mat_coach_stripe) matByName.mat_coach_stripe.color.set(p.stripe);
        if (matByName.mat_coach_roof) matByName.mat_coach_roof.color.set(p.roof);
        if (matByName.mat_coach_seat) matByName.mat_coach_seat.color.set(p.seat);
        if (matByName.mat_coach_lamp) {
            matByName.mat_coach_lamp.color.set(lx);
            setDayEmissive(matByName.mat_coach_lamp, lx, 0.25);
            setNightEmissive(matByName.mat_coach_lamp, lx, 1.55);
        }
        if (matByName.mat_coach_dest_decal) {
            setDayEmissive(matByName.mat_coach_dest_decal, lx, 0.22);
            setNightEmissive(matByName.mat_coach_dest_decal, lx, 1.15);
        }
    });

    // ---- 1. Single-Root Kinematic Chassis Pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // ---- 2. Underframe, Belly Equipment & Asymmetric Mechanical Detailing ----
    const underframeH = 0.20 * S;
    const underframeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.14 * S, underframeH, L.length - 0.16 * S, 0.025 * S, 2, 2.4));
    const underframe = markNamedPart(makeMesh('coach_underframe', underframeGeo, matUnderframe));
    underframe.position.set(0, L.floorY - underframeH * 0.5, 0);
    chassisPivot.add(underframe);
    underframeGeo.dispose();

    const floorGeo = makeRoundedBox(L.width - 0.18 * S, 0.06 * S, L.length - 0.24 * S, 0.012 * S, 1, 2.4);
    const cabinFloor = makeMesh('cabin_floor_deck', floorGeo, matFloor);
    cabinFloor.position.set(0, L.floorY + 0.02 * S, 0);
    chassisPivot.add(cabinFloor);
    floorGeo.dispose();

    const aisleGeo = makeRoundedBox(0.68 * S, 0.018 * S, L.saloonHalfZ * 2.0, 0.006 * S, 1, 2.4);
    const aisleRunner = makeMesh('cabin_aisle_runner', aisleGeo, matSeat);
    aisleRunner.position.set(0, L.floorY + 0.056 * S, 0);
    chassisPivot.add(aisleRunner);
    aisleGeo.dispose();

    const batteryBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.34 * S, 1.38 * S, 0.025 * S, 2, 2.5));
    const batteryBox = makeMesh('underfloor_battery_box', batteryBoxGeo, matDarkIron);
    batteryBox.position.set(0.56 * S, L.floorY - 0.34 * S, 0.18 * S);
    chassisPivot.add(batteryBox);
    batteryBoxGeo.dispose();

    const inverterGeo = makeRecessedPanel(0.54 * S, 0.32 * S, 1.18 * S, 0.04 * S, 0.05 * S, 0.014 * S, { upAxis: '-x' });
    const inverterBox = makeMesh('underfloor_inverter_bay', inverterGeo, matUnderframe);
    inverterBox.position.set(-0.62 * S, L.floorY - 0.33 * S, -0.22 * S);
    chassisPivot.add(inverterBox);
    inverterGeo.dispose();

    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.72, 0.02 * S], [L.rTank, 0.08 * S],
        [L.rTank, 0.86 * S], [L.rTank * 0.72, 0.92 * S], [0, 0.94 * S]
    ], lodSeg(12, 8));
    tankGeo.rotateX(Math.PI * 0.5);
    for (const [idx, zOff] of [-0.52 * S, 0.52 * S].entries()) {
        const tank = makeMesh(`air_brake_reservoir_${idx + 1}`, tankGeo, matSteel);
        tank.position.set(-0.22 * S, L.floorY - 0.32 * S, zOff - 0.47 * S);
        chassisPivot.add(tank);
    }
    tankGeo.dispose();

    // ---- 3. Main Saloon Side Walls, Recessed Window Bays & Livery Trim ----
    const waistH = L.beltlineY - L.floorY;
    const saloonLen = L.saloonHalfZ * 2.0;
    const lowerSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, waistH, saloonLen, 0.02 * S, 2, 2.4));
    const stripeGeo = makeRoundedBox(0.024 * S, 0.11 * S, saloonLen - 0.04 * S, 0.008 * S, 1, 2.5);
    const upperBandH = L.roofBaseY - L.windowTopY;
    const upperCantrailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, upperBandH, L.length - 0.12 * S, 0.02 * S, 2, 2.4));
    const endCornerLen = L.halfLen - (L.doorZ + L.doorW * 0.5);
    const endCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, L.windowTopY - L.floorY, Math.max(0.18 * S, endCornerLen), 0.018 * S, 2, 2.4));

    const winCount = 4;
    const pillarW = 0.18 * S;
    const winSpanZ = (saloonLen - pillarW * (winCount + 1)) / winCount;
    const winH = L.windowTopY - L.beltlineY;
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, winH + 0.02 * S, pillarW, 0.016 * S, 2, 2.4));
    const winFrameTopGeo = makeRoundedBox(L.wallThick * 0.72, 0.045 * S, winSpanZ + 0.02 * S, 0.008 * S, 1, 2.4);
    const winGlassGeo = makeRoundedBox(0.022 * S, winH - 0.06 * S, winSpanZ - 0.02 * S, 0.006 * S, 1, 2.4);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wallX = sgn * (L.halfW - L.wallThick * 0.5);

        const lowerWall = markNamedPart(makeMesh(`saloon_lower_wall_${side}`, lowerSideGeo, matBody));
        lowerWall.position.set(wallX, L.floorY + waistH * 0.5, 0);
        chassisPivot.add(lowerWall);

        const stripe = makeMesh(`livery_waist_stripe_${side}`, stripeGeo, matStripe);
        stripe.position.set(sgn * (L.halfW + 0.006 * S), L.beltlineY - 0.14 * S, 0);
        chassisPivot.add(stripe);

        mountSurfaceDecal(`coach_livery_plate_${side}`, lowerWall, matSideDecal, [1.55 * S, 0.46 * S], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.0045,
            offsetUV: [0, -0.06 * S],
            conformToSurface: 'auto'
        });

        const cantrail = makeMesh(`upper_cantrail_${side}`, upperCantrailGeo, matUpper);
        cantrail.position.set(wallX, L.windowTopY + upperBandH * 0.5, 0);
        chassisPivot.add(cantrail);

        for (let i = 0; i <= winCount; i++) {
            const zPillar = -L.saloonHalfZ + pillarW * 0.5 + i * (winSpanZ + pillarW);
            const pillar = makeMesh(`window_pillar_${side}_${i + 1}`, pillarGeo, matUpper);
            pillar.position.set(wallX, L.beltlineY + winH * 0.5, zPillar);
            chassisPivot.add(pillar);

            if (i < winCount) {
                const zWin = zPillar + pillarW * 0.5 + winSpanZ * 0.5;
                const sill = makeMesh(`window_sill_${side}_${i + 1}`, winFrameTopGeo, matSteel);
                sill.position.set(sgn * (L.halfW - L.wallThick * 0.52), L.beltlineY + 0.02 * S, zWin);
                const head = makeMesh(`window_header_${side}_${i + 1}`, winFrameTopGeo, matSteel);
                head.position.set(sgn * (L.halfW - L.wallThick * 0.52), L.windowTopY - 0.02 * S, zWin);
                const glass = makeMesh(`window_glass_${side}_${i + 1}`, winGlassGeo, matGlass, false);
                glass.position.set(sgn * (L.halfW - L.wallThick * 0.62), L.beltlineY + winH * 0.5, zWin);
                chassisPivot.add(sill, head, glass);
            }
        }

        for (const endSgn of [-1, 1]) {
            const endTag = endSgn > 0 ? 'f' : 'r';
            const cornerZ = endSgn * (L.halfLen - Math.max(0.18 * S, endCornerLen) * 0.5);
            const corner = makeMesh(`vestibule_corner_${endTag}${side}`, endCornerGeo, matBody);
            corner.position.set(wallX, L.floorY + (L.windowTopY - L.floorY) * 0.5, cornerZ);
            chassisPivot.add(corner);

            const stepGeo = makeRoundedBox(0.24 * S, 0.055 * S, L.doorW + 0.08 * S, 0.012 * S, 1, 2.4);
            const step = makeMesh(`boarding_step_${endTag}${side}`, stepGeo, matSteel);
            step.position.set(sgn * (L.halfW - 0.06 * S), L.floorY - 0.24 * S, endSgn * L.doorZ);
            chassisPivot.add(step);
            stepGeo.dispose();

            const jambBackGeo = makeRoundedBox(0.05 * S, L.doorH, 0.08 * S, 0.008 * S, 1, 2.4);
            const jambF = makeMesh(`door_jamb_outer_${endTag}${side}`, jambBackGeo, matDarkIron);
            jambF.position.set(sgn * (L.halfW - 0.14 * S), L.floorY + L.doorH * 0.5, endSgn * (L.doorZ + L.doorW * 0.5 - 0.03 * S));
            const jambR = makeMesh(`door_jamb_inner_${endTag}${side}`, jambBackGeo, matDarkIron);
            jambR.position.set(sgn * (L.halfW - 0.14 * S), L.floorY + L.doorH * 0.5, endSgn * (L.doorZ - L.doorW * 0.5 + 0.03 * S));
            chassisPivot.add(jambF, jambR);
            jambBackGeo.dispose();
        }
    }
    lowerSideGeo.dispose();
    stripeGeo.dispose();
    upperCantrailGeo.dispose();
    endCornerGeo.dispose();
    pillarGeo.dispose();
    winFrameTopGeo.dispose();
    winGlassGeo.dispose();

    // ---- 4. Articulated Sliding Passenger Vestibule Doors (prismatic_slide) ----
    const doorLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, L.beltlineY - L.floorY, L.doorW - 0.03 * S, 0.014 * S, 2, 2.4));
    const doorSideStileGeo = makeRoundedBox(0.072 * S, L.windowTopY - L.beltlineY, 0.12 * S, 0.012 * S, 1, 2.4);
    const doorTopRailGeo = makeRoundedBox(0.072 * S, 0.10 * S, L.doorW - 0.03 * S, 0.012 * S, 1, 2.4);
    const doorGlassGeo = makeRoundedBox(0.02 * S, (L.windowTopY - L.beltlineY) - 0.12 * S, L.doorW - 0.26 * S, 0.006 * S, 1, 2.4);
    const doorStripeGeo = makeRoundedBox(0.016 * S, 0.11 * S, L.doorW - 0.06 * S, 0.005 * S, 1, 2.4);
    const handleGeo = makeRoundedBox(0.035 * S, 0.24 * S, 0.026 * S, 0.008 * S, 1, 2.4);

    for (const [endTag, endSgn] of [['f', 1], ['r', -1]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const slideDir = -endSgn;
            const minZ = slideDir < 0 ? -L.doorSlideMax : 0;
            const maxZ = slideDir > 0 ? L.doorSlideMax : 0;
            const slideOffset = slideDir * openAmount * L.doorSlideMax;

            const doorPivot = markNamedPart(mountPivotAtLocal(`door_${endTag}${side}_pivot`, chassisPivot, [
                sgn * (L.halfW - 0.045 * S),
                L.floorY + 0.02 * S,
                endSgn * L.doorZ
            ], {
                role: 'sliding_door',
                kind: 'prismatic_slide',
                axes: ['z'],
                slideAxis: [0, 0, slideDir],
                limitsMeters: { z: [minZ, maxZ] },
                defaultOpenRatio: openAmount
            }));

            const doorOffset = makeOffsetGroup(doorPivot, `door_${endTag}${side}_offset`, [0, 0, 0], [0, 0, slideOffset]);
            const dLower = makeMesh(`door_lower_${endTag}${side}`, doorLowerGeo, matBody);
            dLower.position.set(0, (L.beltlineY - L.floorY) * 0.5, 0);
            const dStripe = makeMesh(`door_stripe_${endTag}${side}`, doorStripeGeo, matStripe);
            dStripe.position.set(sgn * 0.038 * S, (L.beltlineY - L.floorY) - 0.16 * S, 0);
            const dStileA = makeMesh(`door_stile_a_${endTag}${side}`, doorSideStileGeo, matUpper);
            dStileA.position.set(0, (L.beltlineY - L.floorY) + (L.windowTopY - L.beltlineY) * 0.5, (L.doorW - 0.15 * S) * 0.5);
            const dStileB = makeMesh(`door_stile_b_${endTag}${side}`, doorSideStileGeo, matUpper);
            dStileB.position.set(0, (L.beltlineY - L.floorY) + (L.windowTopY - L.beltlineY) * 0.5, -(L.doorW - 0.15 * S) * 0.5);
            const dTop = makeMesh(`door_top_${endTag}${side}`, doorTopRailGeo, matUpper);
            dTop.position.set(0, L.doorH - 0.05 * S, 0);
            const dGlass = makeMesh(`door_glass_${endTag}${side}`, doorGlassGeo, matGlass, false);
            dGlass.position.set(0, (L.beltlineY - L.floorY) + (L.windowTopY - L.beltlineY) * 0.46, 0);
            const dHandle = makeMesh(`door_handle_${endTag}${side}`, handleGeo, matSteel);
            dHandle.position.set(sgn * 0.048 * S, 0.84 * S, endSgn * 0.24 * S);

            doorOffset.add(dLower, dStripe, dStileA, dStileB, dTop, dGlass, dHandle);
        }
    }
    doorLowerGeo.dispose();
    doorSideStileGeo.dispose();
    doorTopRailGeo.dispose();
    doorGlassGeo.dispose();
    doorStripeGeo.dispose();
    handleGeo.dispose();

    // ---- 5. Front & Rear End Bulkheads, Gangway Bellows, Buffers, Couplers & Marker Lamps ----
    const endWallH = L.roofBaseY - L.floorY;
    const endBulkheadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.16 * S, endWallH, 0.14 * S, 0.025 * S, 2, 2.4));
    const bellowsGeo = makeRoundedBox(1.04 * S, 1.98 * S, 0.16 * S, 0.03 * S, 2, 2.2);
    const gangwayDoorGeo = makeRecessedPanel(0.76 * S, 1.76 * S, 0.08 * S, 0.06 * S, 0.04 * S, 0.012 * S);
    const bufferGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0.01 * S], [0.065 * S, 0.14 * S],
        [L.rBuffer, 0.16 * S], [L.rBuffer, 0.21 * S], [0, 0.22 * S]
    ], lodSeg(10, 8));
    bufferGeo.rotateX(Math.PI * 0.5);
    const couplerHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, 0.26 * S, 0.025 * S, 2, 2.4));
    const lampBezelGeo = makeRecessedPanel(0.18 * S, 0.14 * S, 0.06 * S, 0.02 * S, 0.028 * S, 0.008 * S);
    const lampLensGeo = makeRoundedBox(0.11 * S, 0.075 * S, 0.022 * S, 0.01 * S, 1, 2.6);

    for (const [endTag, endSgn] of [['front', 1], ['rear', -1]]) {
        const endBulkhead = markNamedPart(makeMesh(`end_bulkhead_${endTag}`, endBulkheadGeo, matBody));
        endBulkhead.position.set(0, L.floorY + endWallH * 0.5, endSgn * (L.halfLen - 0.07 * S));
        chassisPivot.add(endBulkhead);

        const bellows = makeMesh(`gangway_bellows_${endTag}`, bellowsGeo, matRubber);
        bellows.position.set(0, L.floorY + 1.04 * S, endSgn * (L.halfLen + 0.06 * S));
        chassisPivot.add(bellows);

        const gDoor = makeMesh(`gangway_door_${endTag}`, gangwayDoorGeo, matUpper);
        gDoor.position.set(0, L.floorY + 1.02 * S, endSgn * (L.halfLen + 0.12 * S));
        if (endSgn < 0) gDoor.rotation.y = Math.PI;
        chassisPivot.add(gDoor);

        mountSurfaceDecal(`dest_board_${endTag}`, endBulkhead, matDestDecal, [0.88 * S, 0.20 * S], {
            face: endSgn > 0 ? '+z' : '-z',
            surfaceOffset: 0.005,
            offsetUV: [0, 0.78 * S],
            conformToSurface: 'auto'
        });

        const couplerShank = makeStrutBetween(`coupler_shank_${endTag}`,
            [0, L.floorY - 0.12 * S, endSgn * (L.halfLen - 0.18 * S)],
            [0, L.floorY - 0.12 * S, endSgn * (L.halfLen + 0.26 * S)],
            0.055 * S, matDarkIron, { parent: chassisPivot });
        void couplerShank;

        const couplerHead = makeMesh(`coupler_head_${endTag}`, couplerHeadGeo, matDarkIron);
        couplerHead.position.set(0, L.floorY - 0.12 * S, endSgn * (L.halfLen + 0.30 * S));
        chassisPivot.add(couplerHead);

        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const buf = makeMesh(`end_buffer_${endTag}_${xTag}`, bufferGeo, matSteel);
            buf.position.set(xSgn * 0.78 * S, L.floorY - 0.10 * S, endSgn * (L.halfLen - 0.02 * S));
            if (endSgn < 0) buf.rotation.y = Math.PI;
            chassisPivot.add(buf);

            const lBezel = makeMesh(`marker_bezel_${endTag}_${xTag}`, lampBezelGeo, matDarkIron);
            lBezel.position.set(xSgn * 0.88 * S, L.floorY + 0.42 * S, endSgn * (L.halfLen + 0.005 * S));
            if (endSgn < 0) lBezel.rotation.y = Math.PI;
            const lLens = makeMesh(`marker_lens_${endTag}_${xTag}`, lampLensGeo, endSgn > 0 ? matLamp : matTailLamp, false);
            lLens.position.set(xSgn * 0.88 * S, L.floorY + 0.42 * S, endSgn * (L.halfLen + 0.025 * S));
            chassisPivot.add(lBezel, lLens);
        }
    }
    endBulkheadGeo.dispose();
    bellowsGeo.dispose();
    gangwayDoorGeo.dispose();
    bufferGeo.dispose();
    couplerHeadGeo.dispose();
    lampBezelGeo.dispose();
    lampLensGeo.dispose();

    // ---- 6. Streamlined Arched Roof & Rooftop Hardware (HVAC vs Heritage Clerestory) ----
    const roofProfile = [
        [-L.halfW - 0.02 * S, 0],
        [-L.halfW + 0.06 * S, 0.13 * S],
        [-L.halfW * 0.62, 0.25 * S],
        [0, L.roofPeakY - L.roofBaseY],
        [L.halfW * 0.62, 0.25 * S],
        [L.halfW - 0.06 * S, 0.13 * S],
        [L.halfW + 0.02 * S, 0]
    ];
    const roofGeo = makeLoftSurface(
        [[0, L.roofBaseY, -L.halfLen - 0.04 * S], [0, L.roofBaseY, L.halfLen + 0.04 * S]],
        [
            { t: 0, profile: roofProfile, scaleX: 1, scaleY: 1 },
            { t: 1, profile: roofProfile, scaleX: 1, scaleY: 1 }
        ],
        { tubularSeg: lodSeg(8, 4), normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false }
    );
    const roofShell = markNamedPart(makeMesh('coach_arched_roof', roofGeo, matRoof));
    chassisPivot.add(roofShell);
    roofGeo.dispose();

    const gutterGeo = makeRoundedBox(0.055 * S, 0.045 * S, L.length + 0.06 * S, 0.01 * S, 1, 2.4);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gutter = makeMesh(`roof_gutter_${side}`, gutterGeo, matSteel);
        gutter.position.set(sgn * (L.halfW + 0.015 * S), L.roofBaseY + 0.01 * S, 0);
        chassisPivot.add(gutter);
    }
    gutterGeo.dispose();

    if (L.hasRoofHvac) {
        const hvacPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.38 * S, 0.24 * S, 1.56 * S, 0.055 * S, 2, 2.4));
        const hvacGrilleGeo = makeRecessedPanel(1.06 * S, 0.04 * S, 1.18 * S, 0.04 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' });
        for (const [idx, zPos] of [-L.saloonHalfZ * 0.56, L.saloonHalfZ * 0.56].entries()) {
            const pod = markNamedPart(makeMesh(`roof_hvac_pod_${idx + 1}`, hvacPodGeo, matUpper));
            pod.position.set(0, L.roofPeakY + 0.07 * S, zPos);
            const grille = makeMesh(`roof_hvac_grille_${idx + 1}`, hvacGrilleGeo, matDarkIron);
            grille.position.set(0, L.roofPeakY + 0.195 * S, zPos);
            chassisPivot.add(pod, grille);
        }
        hvacPodGeo.dispose();
        hvacGrilleGeo.dispose();

        makeStrutBetween('roof_hv_conduit_l', [0.46 * S, L.roofPeakY + 0.03 * S, -L.saloonHalfZ * 0.82], [0.46 * S, L.roofPeakY + 0.03 * S, L.saloonHalfZ * 0.82], 0.024 * S, matSteel, { parent: chassisPivot });
        const finAntGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.16 * S, 0.24 * S, 0.014 * S, 2, 2.4));
        const finAnt = makeMesh('roof_radio_antenna', finAntGeo, matDarkIron);
        finAnt.position.set(0.32 * S, L.roofPeakY + 0.08 * S, L.halfLen - 0.72 * S);
        chassisPivot.add(finAnt);
        finAntGeo.dispose();
    } else {
        const clerestoryGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.08 * S, 0.20 * S, L.saloonHalfZ * 1.85, 0.03 * S, 2, 2.4));
        const clerestory = markNamedPart(makeMesh('roof_clerestory_ridge', clerestoryGeo, matRoof));
        clerestory.position.set(0, L.roofPeakY + 0.06 * S, 0);
        chassisPivot.add(clerestory);
        clerestoryGeo.dispose();

        const ventGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0.01 * S], [0.055 * S, 0.10 * S],
            [L.rVent, 0.13 * S], [L.rVent * 0.85, 0.18 * S], [0, 0.20 * S]
        ], lodSeg(10, 8));
        for (let i = 0; i < 4; i++) {
            const zV = -L.saloonHalfZ * 0.72 + (i / 3) * (L.saloonHalfZ * 1.44);
            const vent = makeMesh(`roof_torpedo_vent_${i + 1}`, ventGeo, matSteel);
            vent.position.set(0, L.roofPeakY + 0.14 * S, zV);
            chassisPivot.add(vent);
        }
        ventGeo.dispose();
    }

    // ---- 7. Visible Saloon Interior: 8 Passenger Seats, Luggage Racks & Ceiling Light ----
    const seatBaseGeo = makeRoundedBox(0.56 * S, 0.12 * S, 0.44 * S, 0.025 * S, 1, 2.4);
    const seatBackGeo = makeRoundedBox(0.56 * S, 0.56 * S, 0.12 * S, 0.025 * S, 1, 2.4);
    const seatHeadGeo = makeRoundedBox(0.46 * S, 0.14 * S, 0.10 * S, 0.02 * S, 1, 2.4);
    const seatPedGeo = makeRoundedBox(0.32 * S, 0.34 * S, 0.28 * S, 0.015 * S, 1, 2.4);
    const rackGeo = makeRoundedBox(0.34 * S, 0.032 * S, L.saloonHalfZ * 1.88, 0.008 * S, 1, 2.4);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rack = makeMesh(`luggage_rack_${side}`, rackGeo, matSteel);
        rack.position.set(sgn * (L.halfW - 0.30 * S), L.windowTopY - 0.14 * S, 0);
        chassisPivot.add(rack);
    }
    rackGeo.dispose();

    const ceilingLightGeo = makeRoundedBox(0.32 * S, 0.036 * S, L.saloonHalfZ * 1.82, 0.01 * S, 1, 2.4);
    const ceilingLight = makeMesh('cabin_ceiling_light_strip', ceilingLightGeo, matCabinLight, false);
    ceilingLight.position.set(0, L.roofBaseY - 0.02 * S, 0);
    chassisPivot.add(ceilingLight);
    ceilingLightGeo.dispose();

    let seatIdx = 0;
    const seatRowSpan = L.saloonHalfZ * 1.52;
    for (let row = 0; row < 4; row++) {
        const zRow = -seatRowSpan * 0.5 + (row / 3) * seatRowSpan;
        const faceDir = row % 2 === 0 ? 1 : -1;
        for (const side of ['l', 'r']) {
            seatIdx++;
            const sgn = side === 'l' ? 1 : -1;
            const seatX = sgn * (L.halfW - 0.46 * S);
            const seatGrp = makeGroup(`passenger_seat_unit_${seatIdx}`);
            seatGrp.position.set(seatX, L.floorY + 0.05 * S, zRow);

            const ped = makeMesh(`seat_pedestal_${seatIdx}`, seatPedGeo, matDarkIron);
            ped.position.set(0, 0.17 * S, 0);
            const cushion = makeMesh(`seat_cushion_${seatIdx}`, seatBaseGeo, matSeat);
            cushion.position.set(0, 0.36 * S, 0);
            const backrest = makeMesh(`seat_backrest_${seatIdx}`, seatBackGeo, matSeat);
            backrest.position.set(0, 0.66 * S, -faceDir * 0.18 * S);
            backrest.rotation.x = -faceDir * 0.12;
            const headrest = makeMesh(`seat_headrest_${seatIdx}`, seatHeadGeo, matUpper);
            headrest.position.set(0, 0.96 * S, -faceDir * 0.22 * S);

            seatGrp.add(ped, cushion, backrest, headrest);
            chassisPivot.add(seatGrp);

            addSocket(`passenger_seat_${seatIdx}`, chassisPivot, [seatX, L.floorY + 0.48 * S, zRow], [0, faceDir > 0 ? 0 : Math.PI, 0], {
                accepts: ['character_rider']
            });
        }
    }
    seatBaseGeo.dispose();
    seatBackGeo.dispose();
    seatHeadGeo.dispose();
    seatPedGeo.dispose();

    // ---- 8. Twin Articulated Swivel Bogies & 8 Flanged Steel Rail Wheels ----
    const railWheelGeo = makeLatheProfile([
        [0, -L.wheelThick * 0.5],
        [L.rWheel * 0.34, -L.wheelThick * 0.5],
        [L.rWheel * 0.34, -L.wheelThick * 0.32],
        [L.rWheel * 0.80, -L.wheelThick * 0.32],
        [L.rWheel * 0.96, -L.wheelThick * 0.46],
        [L.rWheel, -L.wheelThick * 0.46],
        [L.rWheel, L.wheelThick * 0.24],
        [L.rWheel + 0.042 * S, L.wheelThick * 0.32],
        [L.rWheel + 0.042 * S, L.wheelThick * 0.48],
        [L.rWheel * 0.82, L.wheelThick * 0.48],
        [L.rWheel * 0.80, L.wheelThick * 0.30],
        [L.rWheel * 0.34, L.wheelThick * 0.30],
        [L.rWheel * 0.34, L.wheelThick * 0.5],
        [0, L.wheelThick * 0.5]
    ], lodSeg(14, 10));
    railWheelGeo.rotateZ(Math.PI * 0.5);

    const wheelHubGeo = makeLatheProfile([
        [0, -L.wheelThick * 0.62],
        [L.rWheel * 0.26, -L.wheelThick * 0.62],
        [L.rWheel * 0.26, L.wheelThick * 0.62],
        [0, L.wheelThick * 0.62]
    ], lodSeg(10, 8));
    wheelHubGeo.rotateZ(Math.PI * 0.5);

    const sideFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.26 * S, L.bogieAxleHalfSpan * 2.48, 0.024 * S, 2, 2.4));
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bogieFrameHalfW * 2.04, 0.20 * S, 0.42 * S, 0.022 * S, 2, 2.4));
    const springGeo = makeLatheProfile([
        [0, 0], [L.rSpring, 0.02 * S], [L.rSpring * 0.78, 0.06 * S],
        [L.rSpring, 0.11 * S], [L.rSpring * 0.78, 0.16 * S],
        [L.rSpring, 0.21 * S], [L.rSpring * 0.78, 0.26 * S],
        [L.rSpring, 0.30 * S], [0, 0.32 * S]
    ], lodSeg(10, 8));

    const bogiePivots = {};
    for (const [bTag, bSgn] of [['front', 1], ['rear', -1]]) {
        const bZ = bSgn * L.bogieOffsetZ;
        const bogiePivot = markNamedPart(mountPivotAtLocal(`bogie_${bTag}_pivot`, chassisPivot, [0, L.rWheel, bZ], {
            role: 'bogie_steer', axes: ['y'], limitsDeg: { y: [-14, 14] }
        }));
        bogiePivots[bTag] = bogiePivot;

        const bolster = makeMesh(`bogie_bolster_${bTag}`, bolsterGeo, matDarkIron);
        bolster.position.set(0, 0.18 * S, 0);
        bogiePivot.add(bolster);

        makeStrutBetween(`bogie_kingpin_${bTag}`, [0, 0.18 * S, 0], [0, L.floorY - L.rWheel - 0.04 * S, 0], 0.14 * S, matUnderframe, { parent: bogiePivot, embed: 0.03 * S });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const frame = makeMesh(`bogie_sideframe_${bTag}_${side}`, sideFrameGeo, matDarkIron);
            frame.position.set(sgn * L.bogieFrameHalfW, 0.06 * S, 0);
            bogiePivot.add(frame);

            const coil = makeMesh(`bogie_spring_${bTag}_${side}`, springGeo, matSteel);
            coil.position.set(sgn * L.bogieFrameHalfW, 0.16 * S, 0);
            bogiePivot.add(coil);
        }

        for (const [axIdx, axSgn] of [1, -1].entries()) {
            const axZ = axSgn * L.bogieAxleHalfSpan;
            makeStrutBetween(`bogie_axle_${bTag}_${axIdx + 1}`,
                [-L.bogieFrameHalfW, 0, axZ], [L.bogieFrameHalfW, 0, axZ],
                0.055 * S, matDarkIron, { parent: bogiePivot, embed: 0.02 * S });

            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const wName = `wheel_${bTag === 'front' ? 'f' : 'r'}${side}${axIdx + 1}`;
                const wPivot = mountPivotAtLocal(`${wName}_pivot`, bogiePivot, [sgn * L.railGaugeHalfW, 0, axZ], {
                    role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
                });
                const wMesh = makeMesh(wName, railWheelGeo, matWheel);
                if (sgn < 0) wMesh.rotation.y = Math.PI;
                const hubMesh = makeMesh(`${wName}_hub`, wheelHubGeo, matWheelHub);
                wPivot.add(wMesh, hubMesh);
            }
        }
    }
    railWheelGeo.dispose();
    wheelHubGeo.dispose();
    sideFrameGeo.dispose();
    bolsterGeo.dispose();
    springGeo.dispose();

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.floorY + 0.48 * S, L.halfLen - 0.56 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });

    addAutoCollider(chassisPivot, { name: 'col_coach_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(bogiePivots.front, { name: 'col_bogie_front', type: 'box', parentNode: bogiePivots.front, layer: 'vehicle' });
    addAutoCollider(bogiePivots.rear, { name: 'col_bogie_rear', type: 'box', parentNode: bogiePivots.rear, layer: 'vehicle' });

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
            wheelbase: Number((L.bogieOffsetZ * 2).toFixed(4))
        }
    });
}