// Asset: railway_freight_wagon | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Hero-stylized standard-gauge boxcar freight wagon with twin 2-axle bogies, sliding cargo doors, hollow timber interior, and optional roof catwalk.
export const meta = {
    id: 'railway_freight_wagon',
    name: 'Railway Freight Wagon',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'cargo_storage'],
    sceneTags: ['vehicle', 'train', 'railway', 'freight', 'wagon', 'boxcar', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_boxcar', options: ['rust_boxcar', 'forest_timber', 'industrial_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wagonLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.4, max: 7.6, step: 0.2 },
        hasRoofWalkway: { type: 'boolean', group: 'structure', default: true },
        doorOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rust Boxcar', values: { colorway: 'rust_boxcar', accentColor: '', wagonLength: 6.4, hasRoofWalkway: true, doorOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Timber Car', values: { colorway: 'forest_timber', accentColor: '', wagonLength: 5.4, hasRoofWalkway: false, doorOpen: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Long Hauler Open', values: { colorway: 'rust_boxcar', accentColor: '', wagonLength: 7.6, hasRoofWalkway: true, doorOpen: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Yard Freight', values: { colorway: 'industrial_slate', accentColor: '#FF9E2C', wagonLength: 6.8, hasRoofWalkway: true, doorOpen: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Bay Slate Car', values: { colorway: 'forest_timber', accentColor: '#00E5FF', wagonLength: 6.0, hasRoofWalkway: false, doorOpen: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['railway_straight_track', 'diesel_freight_locomotive', 'warehouse_cargo_pallet', 'industrial_gantry_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_boxcar', 'forest_timber', 'industrial_slate'], 'rust_boxcar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wagonLength = clamp(options.wagonLength, 5.4, 7.6, 6.4);
    const hasRoofWalkway = options.hasRoofWalkway !== undefined ? Boolean(options.hasRoofWalkway) : true;
    const doorOpen = clamp(options.doorOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wagonLength, hasRoofWalkway, doorOpen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rust_boxcar: { body: '#A43F2E', roof: '#5C636E', frame: '#2B3038', wood: '#9C6B3F', stripe: '#E8B84B', lamp: '#FF9E2C', code: 'FRT-4082' },
        forest_timber: { body: '#2E6248', roof: '#505862', frame: '#262B32', wood: '#8B5E34', stripe: '#F2E5C6', lamp: '#FF9E2C', code: 'TIM-2190' },
        industrial_slate: { body: '#465466', roof: '#697482', frame: '#22272F', wood: '#7E5A38', stripe: '#E69A28', lamp: '#00E5FF', code: 'IND-7741' }
    };
    const pal = PALETTES[colorway] || PALETTES.rust_boxcar;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const bodyL = wagonLength * S;
    const bodyHalfL = bodyL * 0.5;
    const doorW = clamp(wagonLength * 0.24, 1.32, 1.64, 1.48) * S;
    const doorHalfW = doorW * 0.5;

    const L = strictLayout({
        S,
        bodyL,
        bodyHalfL,
        bodyW: 2.36 * S,
        bodyHalfW: 1.18 * S,
        wallT: 0.11 * S,
        rWheel: 0.42 * S,
        rFlange: 0.48 * S,
        wheelW: 0.14 * S,
        railGaugeHalf: 0.72 * S,
        bogiePivotY: 0.78 * S,
        bogieSpanHalf: Math.max(1.55 * S, bodyHalfL - 1.18 * S),
        bogieAxleHalf: 0.62 * S,
        sillBotY: 0.84 * S,
        deckY: 1.04 * S,
        wallH: 2.02 * S,
        roofBaseY: 3.06 * S,
        roofArchH: 0.24 * S,
        doorW,
        doorHalfW,
        doorH: 1.88 * S,
        doorSlideMax: Math.min(doorW * 0.92, bodyHalfL - doorHalfW - 0.22 * S),
        couplerY: 0.92 * S,
        rBuffer: 0.14 * S,
        rTank: 0.18 * S,
        rSpring: 0.085 * S,
        rBrakeWheel: 0.22 * S
    });

    const matBody = makeMat('mat_wagon_body', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.16,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matRoof = makeMat('mat_wagon_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.54, metalness: 0.28,
        hdrMetalness: 0.65, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_wagon_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.72, metalness: 0.26,
        hdrMetalness: 0.60, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_wagon_steel', 'metal_hardware', {
        color: '#9BA6B2', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_wagon_brass', 'metal_hardware', {
        color: pal.stripe, roughness: 0.26, metalness: 0.52, hdrMetalness: 0.86
    });
    const matWheelSteel = makeMat('mat_wagon_wheel_steel', 'metal_hardware', {
        color: '#B4BFC9', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matWheelHub = makeMat('mat_wagon_wheel_hub', 'metal_hardware', {
        color: '#3A414A', roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, aoAxis: 'radial_x'
    });
    const matWood = makeMat('mat_wagon_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matCrateWood = makeMat('mat_cargo_crate', 'wood_natural', {
        color: '#B98752', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matDrum = makeMat('mat_cargo_drum', 'cloth_accent', {
        color: '#2F6FD6', roughness: 0.38, metalness: 0.24, hdrMetalness: 0.58
    });
    const matMarkerLamp = makeMat('mat_marker_lamp', 'emissive_core', {
        color: lampHex, roughness: 0.12, metalness: 0.06,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLamp = makeMat('mat_tail_lamp', 'emissive_core', {
        color: '#FF2E3B', roughness: 0.14, metalness: 0.06,
        emissive: '#FF2E3B', emissiveIntensity: nightMode ? 1.5 : 0.24,
        dayEmissive: '#FF2E3B', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2E3B', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matBayLamp = makeMat('mat_bay_lamp', 'emissive_core', {
        color: '#FFF2CC', roughness: 0.16, metalness: 0.04,
        emissive: '#FFD580', emissiveIntensity: nightMode ? 1.25 : 0.12,
        dayEmissive: '#FFD580', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFD580', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const matSideLivery = makeCanvasDecal('mat_wagon_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(24, h * 0.14, w - 48, 16);
        ctx.fillRect(24, h * 0.80, w - 48, 10);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, 34, h * 0.44, w - 180);
        ctx.font = 'bold 26px monospace';
        ctx.fillStyle = '#F2E8D5';
        ctx.fillText('CAPY 60T  TARE 22.4T', 36, h * 0.68, w - 180);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 8;
        ctx.strokeRect(w - 134, h * 0.26, 98, 98);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('R3', w - 85, h * 0.46, 84);
    }, { width: 512, height: 256, roughness: 0.56, metalness: 0.06, transparent: true });

    const matEndStencil = makeCanvasDecal('mat_wagon_end_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.36, w - 48);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.16, h * 0.58, w * 0.68, 10);
        ctx.font = 'bold 24px monospace';
        ctx.fillStyle = '#E8E0D0';
        ctx.fillText('MAX LOAD 60,000 KG', w * 0.5, h * 0.78, w - 48);
    }, { width: 512, height: 256, roughness: 0.58, metalness: 0.05, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_boxcar;
        const lx = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_wagon_body) matByName.mat_wagon_body.color.set(p.body);
        if (matByName.mat_wagon_roof) matByName.mat_wagon_roof.color.set(p.roof);
        if (matByName.mat_wagon_frame) matByName.mat_wagon_frame.color.set(p.frame);
        if (matByName.mat_wagon_wood) matByName.mat_wagon_wood.color.set(p.wood);
        if (matByName.mat_wagon_brass) matByName.mat_wagon_brass.color.set(p.stripe);
        if (matByName.mat_marker_lamp) {
            matByName.mat_marker_lamp.color.set(lx);
            setDayEmissive(matByName.mat_marker_lamp, lx, 0.28);
            setNightEmissive(matByName.mat_marker_lamp, lx, 1.55);
        }
    });

    // ---- 1. Single-Root Chassis Pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // ---- 2. Heavy Steel Underframe, Sill Beams, Brake Reservoirs & Couplers ----
    const mainSpine = makeMesh('underframe_center_sill', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.22 * S, L.bodyL + 0.14 * S, 0.02 * S, 2, 2.4)), matFrame);
    mainSpine.position.set(0, L.sillBotY + 0.11 * S, 0);
    chassisPivot.add(markNamedPart(mainSpine));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideSill = makeMesh(`underframe_side_sill_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.18 * S, L.bodyL + 0.04 * S, 0.018 * S, 2, 2.4)), matFrame);
        sideSill.position.set(sgn * (L.bodyHalfW - 0.05 * S), L.sillBotY + 0.11 * S, 0);
        chassisPivot.add(sideSill);
    }

    const headStockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.06 * S, 0.24 * S, 0.16 * S, 0.022 * S, 2, 2.4));
    const bufferGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.095 * S, 0.08 * S],
        [0.068 * S, 0.22 * S],
        [L.rBuffer, 0.26 * S],
        [L.rBuffer, 0.31 * S],
        [L.rBuffer * 0.72, 0.33 * S],
        [0, 0.33 * S]
    ], 12);
    bufferGeo.rotateX(Math.PI * 0.5);

    const couplerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.34 * S, 0.028 * S, 2, 2.4));
    const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, 0.18 * S, 0.024 * S, 2, 2.4));

    for (const endSgn of [1, -1]) {
        const eTag = endSgn > 0 ? 'f' : 'r';
        const headstock = makeMesh(`end_headstock_${eTag}`, headStockGeo, matFrame);
        headstock.position.set(0, L.sillBotY + 0.11 * S, endSgn * (L.bodyHalfL + 0.04 * S));
        chassisPivot.add(headstock);

        const coupler = makeMesh(`coupler_housing_${eTag}`, couplerGeo, matFrame);
        coupler.position.set(0, L.couplerY, endSgn * (L.bodyHalfL + 0.20 * S));
        const knuckle = makeMesh(`coupler_knuckle_${eTag}`, knuckleGeo, matSteel);
        knuckle.position.set(endSgn * 0.05 * S, L.couplerY, endSgn * (L.bodyHalfL + 0.35 * S));
        chassisPivot.add(coupler, knuckle);

        const hosePts = [
            [endSgn * 0.30 * S, L.couplerY - 0.04 * S, endSgn * (L.bodyHalfL + 0.08 * S)],
            [endSgn * 0.24 * S, L.couplerY - 0.28 * S, endSgn * (L.bodyHalfL + 0.22 * S)],
            [endSgn * 0.14 * S, L.couplerY - 0.16 * S, endSgn * (L.bodyHalfL + 0.28 * S)]
        ];
        const hoseGeo = makeTaperedTube(hosePts, [0.026 * S, 0.022 * S, 0.028 * S], 10, 8);
        chassisPivot.add(makeMesh(`air_brake_hose_${eTag}`, hoseGeo, matFrame));
        hoseGeo.dispose();

        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const buf = makeMesh(`buffer_${eTag}${sTag}`, bufferGeo, matSteel);
            buf.position.set(sgn * 0.86 * S, L.couplerY, endSgn * (L.bodyHalfL + 0.08 * S));
            if (endSgn < 0) buf.rotation.y = Math.PI;
            chassisPivot.add(buf);

            const stirrup = makeMesh(`corner_step_${eTag}${sTag}`, makeRoundedBox(0.06 * S, 0.30 * S, 0.22 * S, 0.012 * S, 2, 2.5), matFrame);
            stirrup.position.set(sgn * (L.bodyHalfW - 0.02 * S), L.sillBotY - 0.12 * S, endSgn * (L.bodyHalfL - 0.18 * S));
            chassisPivot.add(stirrup);
        }
    }
    headStockGeo.dispose();
    bufferGeo.dispose();
    couplerGeo.dispose();
    knuckleGeo.dispose();

    // Asymmetric underframe air brake reservoir (+X) & control valve box (-X)
    const tankGeo = makeLatheProfile([
        [0, -0.46 * S],
        [L.rTank * 0.88, -0.44 * S],
        [L.rTank, -0.34 * S],
        [L.rTank, 0.34 * S],
        [L.rTank * 0.88, 0.44 * S],
        [0, 0.46 * S]
    ], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    const airTank = makeMesh('underframe_air_tank', tankGeo, matFrame);
    airTank.position.set(0.56 * S, L.sillBotY - 0.10 * S, 0.18 * S);
    chassisPivot.add(airTank);
    tankGeo.dispose();

    const valveBox = makeMesh('underframe_valve_box', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.28 * S, 0.56 * S, 0.022 * S, 2, 2.4)), matFrame);
    valveBox.position.set(-0.56 * S, L.sillBotY - 0.10 * S, -0.14 * S);
    chassisPivot.add(valveBox);

    // ---- 3. Twin 2-Axle Rail Bogies & Flanged Steel Wheelsets ----
    const railWheelGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5],
        [L.rFlange, -L.wheelW * 0.5],
        [L.rFlange, -L.wheelW * 0.26],
        [L.rWheel, -L.wheelW * 0.16],
        [L.rWheel, L.wheelW * 0.48],
        [L.rWheel * 0.86, L.wheelW * 0.5],
        [L.rWheel * 0.86, L.wheelW * 0.34],
        [L.rWheel * 0.38, L.wheelW * 0.30],
        [L.rWheel * 0.38, L.wheelW * 0.52],
        [0, L.wheelW * 0.52]
    ], 16);
    railWheelGeo.rotateZ(-Math.PI * 0.5);

    const wheelHubCapGeo = makeLatheProfile([
        [0, 0],
        [0.12 * S, 0],
        [0.12 * S, 0.06 * S],
        [0.08 * S, 0.08 * S],
        [0, 0.08 * S]
    ], 10);
    wheelHubCapGeo.rotateZ(-Math.PI * 0.5);

    const springGeo = makeLatheProfile([
        [0, 0], [L.rSpring, 0], [L.rSpring, 0.04 * S], [L.rSpring * 0.78, 0.06 * S],
        [L.rSpring, 0.09 * S], [L.rSpring * 0.78, 0.12 * S], [L.rSpring, 0.15 * S],
        [L.rSpring * 0.78, 0.18 * S], [L.rSpring, 0.22 * S], [0, 0.22 * S]
    ], 10);

    const bogieSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.28 * S, L.bogieAxleHalf * 2 + 0.46 * S, 0.025 * S, 2, 2.4));
    const bogieBolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railGaugeHalf * 2 + 0.42 * S, 0.22 * S, 0.34 * S, 0.024 * S, 2, 2.4));
    const axleBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.22 * S, 0.02 * S, 2, 2.4));
    const wheelLocalY = L.rWheel - L.bogiePivotY;

    const bogiePivots = {};
    for (const [bTag, zBogie] of [['f', L.bogieSpanHalf], ['r', -L.bogieSpanHalf]]) {
        const bPivot = markNamedPart(mountPivotAtLocal(`bogie_${bTag}_pivot`, chassisPivot, [0, L.bogiePivotY, zBogie], {
            role: 'wheel_steer', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-14, 14] }
        }));
        bogiePivots[bTag] = bPivot;

        const bolster = makeMesh(`bogie_${bTag}_bolster`, bogieBolsterGeo, matFrame);
        bolster.position.set(0, -0.14 * S, 0);
        bPivot.add(bolster);

        const pivotPin = makeMesh(`bogie_${bTag}_kingpin`, makeRoundedBox(0.38 * S, 0.18 * S, 0.38 * S, 0.02 * S, 2, 2.5), matFrame);
        pivotPin.position.set(0, 0.02 * S, 0);
        bPivot.add(pivotPin);

        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const sideFrame = makeMesh(`bogie_${bTag}_sideframe_${sTag}`, bogieSideGeo, matFrame);
            sideFrame.position.set(sgn * (L.railGaugeHalf + 0.18 * S), wheelLocalY + 0.04 * S, 0);
            bPivot.add(sideFrame);

            for (const sz of [-0.10 * S, 0.10 * S]) {
                const sp = makeMesh(`bogie_${bTag}_spring_${sTag}_${sz > 0 ? '1' : '2'}`, springGeo, matSteel);
                sp.position.set(sgn * (L.railGaugeHalf + 0.18 * S), wheelLocalY - 0.08 * S, sz);
                bPivot.add(sp);
            }
            for (const az of [L.bogieAxleHalf, -L.bogieAxleHalf]) {
                const box = makeMesh(`bogie_${bTag}_axlebox_${sTag}_${az > 0 ? '1' : '2'}`, axleBoxGeo, matFrame);
                box.position.set(sgn * (L.railGaugeHalf + 0.24 * S), wheelLocalY, az);
                bPivot.add(box);
            }
        }

        for (const [aIdx, zAxle] of [['1', L.bogieAxleHalf], ['2', -L.bogieAxleHalf]]) {
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${bTag}${aIdx}_pivot`, bPivot, [0, wheelLocalY, zAxle], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            makeStrutBetween(`axle_shaft_${bTag}${aIdx}`, [-(L.railGaugeHalf + 0.14 * S), 0, 0], [L.railGaugeHalf + 0.14 * S, 0, 0], 0.068 * S, matWheelHub, { parent: wPivot });
            for (const sgn of [-1, 1]) {
                const sTag = sgn > 0 ? 'l' : 'r';
                const wheelMesh = makeMesh(`rail_wheel_${bTag}${aIdx}_${sTag}`, railWheelGeo, matWheelSteel);
                wheelMesh.position.set(sgn * L.railGaugeHalf, 0, 0);
                if (sgn < 0) wheelMesh.rotation.y = Math.PI;
                const hubMesh = makeMesh(`rail_hub_${bTag}${aIdx}_${sTag}`, wheelHubCapGeo, matWheelHub);
                hubMesh.position.set(sgn * (L.railGaugeHalf + 0.05 * S), 0, 0);
                if (sgn < 0) hubMesh.rotation.y = Math.PI;
                wPivot.add(wheelMesh, hubMesh);
            }
        }
    }
    railWheelGeo.dispose();
    wheelHubCapGeo.dispose();
    springGeo.dispose();
    bogieSideGeo.dispose();
    bogieBolsterGeo.dispose();
    axleBoxGeo.dispose();

    // ---- 4. Hollow Boxcar Body, Timber Deck, Corrugated Walls & Arched Roof ----
    const deckFloor = makeMesh('cargo_timber_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.04 * S, 0.10 * S, L.bodyL - 0.04 * S, 0.015 * S, 2, 2.5)), matWood);
    deckFloor.position.set(0, L.deckY + 0.02 * S, 0);
    chassisPivot.add(markNamedPart(deckFloor));

    const sideBayLen = L.bodyHalfL - L.doorHalfW;
    const sideBayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.wallH, sideBayLen, 0.016 * S, 2, 2.4));
    const doorHeaderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.02 * S, 0.16 * S, L.doorW + 0.16 * S, 0.016 * S, 2, 2.4));
    const jambPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.04 * S, L.wallH + 0.04 * S, 0.09 * S, 0.014 * S, 2, 2.4));
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.wallH - 0.06 * S, 0.075 * S, 0.012 * S, 2, 2.4));
    const trackRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.07 * S, L.doorW * 2.05, 0.012 * S, 2, 2.4));

    const liveryHosts = {};
    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const wallX = sgn * (L.bodyHalfW - L.wallT * 0.5);

        for (const [eTag, zSign] of [['f', 1], ['r', -1]]) {
            const zMid = zSign * (L.doorHalfW + sideBayLen * 0.5);
            const panel = makeMesh(`side_wall_${eTag}${sTag}`, sideBayGeo, matBody);
            panel.position.set(wallX, L.deckY + L.wallH * 0.5, zMid);
            chassisPivot.add(panel);
            if (eTag === 'f') liveryHosts[sTag] = panel;

            // Flanking vertical ribs leaving clear central bay for livery decal
            for (const frac of [0.14, 0.86]) {
                const ribZ = zSign * (L.doorHalfW + sideBayLen * frac);
                const rib = makeMesh(`wall_rib_${eTag}${sTag}_${frac > 0.5 ? 'out' : 'in'}`, ribGeo, matBody);
                rib.position.set(sgn * (L.bodyHalfW + 0.012 * S), L.deckY + L.wallH * 0.5, ribZ);
                chassisPivot.add(rib);
            }
        }

        const header = makeMesh(`door_header_${sTag}`, doorHeaderGeo, matFrame);
        header.position.set(wallX, L.roofBaseY - 0.08 * S, 0);
        chassisPivot.add(header);

        for (const zSign of [1, -1]) {
            const jamb = makeMesh(`door_jamb_${sTag}_${zSign > 0 ? 'f' : 'r'}`, jambPostGeo, matFrame);
            jamb.position.set(wallX, L.deckY + L.wallH * 0.5, zSign * (L.doorHalfW + 0.03 * S));
            chassisPivot.add(jamb);
        }

        const topTrack = makeMesh(`door_track_top_${sTag}`, trackRailGeo, matSteel);
        topTrack.position.set(sgn * (L.bodyHalfW + 0.065 * S), L.roofBaseY - 0.05 * S, L.doorSlideMax * 0.45);
        const botTrack = makeMesh(`door_track_bot_${sTag}`, trackRailGeo, matSteel);
        botTrack.position.set(sgn * (L.bodyHalfW + 0.065 * S), L.deckY + 0.02 * S, L.doorSlideMax * 0.45);
        chassisPivot.add(topTrack, botTrack);
    }
    sideBayGeo.dispose();
    doorHeaderGeo.dispose();
    jambPostGeo.dispose();
    ribGeo.dispose();
    trackRailGeo.dispose();

    // Front & rear corrugated steel end bulkheads
    const endWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.wallH + 0.04 * S, L.wallT, 0.018 * S, 2, 2.4));
    const endRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.14 * S, 0.075 * S, 0.055 * S, 0.012 * S, 2, 2.4));
    const endBulkheads = {};
    for (const [eTag, zSign] of [['f', 1], ['r', -1]]) {
        const endWall = makeMesh(`end_bulkhead_${eTag}`, endWallGeo, matBody);
        endWall.position.set(0, L.deckY + L.wallH * 0.5, zSign * (L.bodyHalfL - L.wallT * 0.5));
        chassisPivot.add(endWall);
        endBulkheads[eTag] = endWall;

        for (const [rIdx, yFrac] of [[1, 0.22], [2, 0.52], [3, 0.80]]) {
            const hRib = makeMesh(`end_rib_${eTag}_${rIdx}`, endRibGeo, matBody);
            hRib.position.set(0, L.deckY + L.wallH * yFrac, zSign * (L.bodyHalfL + 0.014 * S));
            chassisPivot.add(hRib);
        }

        // Corner marker lamps (front = accent/amber, rear = red tail lamps)
        const lampMat = zSign > 0 ? matMarkerLamp : matTailLamp;
        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const lampHouse = makeMesh(`marker_housing_${eTag}${sTag}`, makeRoundedBox(0.11 * S, 0.13 * S, 0.09 * S, 0.016 * S, 2, 2.4), matFrame);
            lampHouse.position.set(sgn * (L.bodyHalfW - 0.16 * S), L.roofBaseY - 0.18 * S, zSign * (L.bodyHalfL + 0.03 * S));
            const lampLens = makeMesh(`marker_lens_${eTag}${sTag}`, makeRoundedBox(0.075 * S, 0.09 * S, 0.03 * S, 0.012 * S, 1, 2.6), lampMat, false);
            lampLens.position.set(sgn * (L.bodyHalfW - 0.16 * S), L.roofBaseY - 0.18 * S, zSign * (L.bodyHalfL + 0.072 * S));
            chassisPivot.add(lampHouse, lampLens);
        }
    }
    endWallGeo.dispose();
    endRibGeo.dispose();

    // Arched boxcar roof via beveled extrusion along Z
    const roofPts = [
        [-L.bodyHalfW - 0.06 * S, 0],
        [L.bodyHalfW + 0.06 * S, 0],
        [L.bodyHalfW + 0.04 * S, 0.07 * S],
        [L.bodyHalfW * 0.55, L.roofArchH * 0.78],
        [0, L.roofArchH],
        [-L.bodyHalfW * 0.55, L.roofArchH * 0.78],
        [-L.bodyHalfW - 0.04 * S, 0.07 * S]
    ];
    const roofGeo = makeBeveledExtrude(roofPts, L.bodyL + 0.16 * S, 0.02 * S, { axis: 'z', bevelSegments: 2 });
    const roofMesh = makeMesh('wagon_arched_roof', roofGeo, matRoof);
    roofMesh.position.set(0, L.roofBaseY - 0.02 * S, 0);
    chassisPivot.add(markNamedPart(roofMesh));
    roofGeo.dispose();

    // ---- 5. Articulated Sliding Freight Doors (prismatic_slide along +Z) ----
    const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, L.doorH, L.doorW + 0.08 * S, 0.018 * S, 2, 2.4));
    const doorRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.07 * S, L.doorW - 0.08 * S, 0.012 * S, 2, 2.4));
    const doorBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.12 * S, 0.16 * S, 0.014 * S, 2, 2.4));
    const doorLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.28 * S, 0.065 * S, 0.012 * S, 2, 2.4));

    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const dPivot = markNamedPart(mountPivotAtLocal(`door_${sTag}_pivot`, chassisPivot, [sgn * (L.bodyHalfW + 0.045 * S), L.deckY + L.doorH * 0.5 + 0.02 * S, 0], {
            role: 'door_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, Number(L.doorSlideMax.toFixed(4))] },
            defaultOpenRatio: doorOpen
        }));
        const dOffset = makeOffsetGroup(dPivot, `door_${sTag}_offset`, { rot: [0, 0, 0], pos: [0, 0, doorOpen * L.doorSlideMax] });

        const dPanel = makeMesh(`sliding_door_panel_${sTag}`, doorPanelGeo, matBody);
        dOffset.add(dPanel);

        for (const [rIdx, ry] of [[1, -0.56 * S], [2, 0], [3, 0.56 * S]]) {
            const dRib = makeMesh(`door_rib_${sTag}_${rIdx}`, doorRibGeo, matBody);
            dRib.position.set(sgn * 0.042 * S, ry, 0);
            dOffset.add(dRib);
        }
        for (const bz of [-L.doorHalfW * 0.72, L.doorHalfW * 0.72]) {
            const topBrk = makeMesh(`door_roller_top_${sTag}_${bz > 0 ? 'f' : 'r'}`, doorBracketGeo, matSteel);
            topBrk.position.set(sgn * 0.02 * S, L.doorH * 0.5 + 0.04 * S, bz);
            const botBrk = makeMesh(`door_roller_bot_${sTag}_${bz > 0 ? 'f' : 'r'}`, doorBracketGeo, matSteel);
            botBrk.position.set(sgn * 0.02 * S, -L.doorH * 0.5 - 0.02 * S, bz);
            dOffset.add(topBrk, botBrk);
        }
        const latch = makeMesh(`door_latch_${sTag}`, doorLatchGeo, matBrass);
        latch.position.set(sgn * 0.06 * S, -0.14 * S, -L.doorHalfW + 0.14 * S);
        dOffset.add(latch);
    }
    doorPanelGeo.dispose();
    doorRibGeo.dispose();
    doorBracketGeo.dispose();
    doorLatchGeo.dispose();

    // ---- 6. Front Bulkhead Asymmetry: Handbrake Wheel & Staff (-X side) ----
    const brakeStaff = makeMesh('handbrake_staff', makeRoundedBox(0.045 * S, 1.48 * S, 0.045 * S, 0.014 * S, 2, 2.5), matSteel);
    brakeStaff.position.set(-0.62 * S, L.deckY + 0.76 * S, L.bodyHalfL + 0.08 * S);
    const brakeBox = makeMesh('handbrake_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.14 * S, 0.02 * S, 2, 2.4)), matFrame);
    brakeBox.position.set(-0.62 * S, L.deckY + 1.44 * S, L.bodyHalfL + 0.06 * S);
    chassisPivot.add(brakeStaff, brakeBox);

    const brakeWheelPivot = markNamedPart(mountPivotAtLocal('brake_wheel_pivot', chassisPivot, [-0.62 * S, L.deckY + 1.44 * S, L.bodyHalfL + 0.16 * S], {
        role: 'brake_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const bwRimGeo = new THREE.TorusGeometry(L.rBrakeWheel, 0.026 * S, 8, 16);
    const bwRim = makeMesh('handbrake_wheel_rim', bwRimGeo, matBrass);
    const bwHub = makeMesh('handbrake_wheel_hub', makeRoundedBox(0.09 * S, 0.09 * S, 0.07 * S, 0.02 * S, 2, 2.4), matFrame);
    brakeWheelPivot.add(bwRim, bwHub);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 4;
        const spoke = makeMesh(`handbrake_spoke_${i}`, makeRoundedBox(L.rBrakeWheel * 1.9, 0.028 * S, 0.028 * S, 0.008 * S, 1, 2.4), matFrame);
        spoke.rotation.z = ang;
        brakeWheelPivot.add(spoke);
    }
    bwRimGeo.dispose();

    // ---- 7. Optional Roof Walkway, Ventilation Hatches & End Access Ladder ----
    if (hasRoofWalkway) {
        const catwalk = makeMesh('roof_catwalk_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.055 * S, L.bodyL + 0.22 * S, 0.012 * S, 2, 2.4)), matSteel);
        catwalk.position.set(0, L.roofBaseY + L.roofArchH + 0.03 * S, 0);
        chassisPivot.add(markNamedPart(catwalk));

        for (const zSign of [1, -1]) {
            const hatch = makeMesh(`roof_vent_hatch_${zSign > 0 ? 'f' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.12 * S, 0.62 * S, 0.02 * S, 2, 2.4)), matRoof);
            hatch.position.set(0.68 * S * zSign, L.roofBaseY + L.roofArchH * 0.62, zSign * (L.bodyHalfL - 1.15 * S));
            hatch.rotation.z = -zSign * 0.16;
            chassisPivot.add(hatch);
        }

        // Steel access ladder on +X side of front bulkhead
        const ladderGroup = makeGroup('front_access_ladder');
        const ladderZ = L.bodyHalfL + 0.09 * S;
        const ladderX = 0.66 * S;
        for (const dx of [-0.18 * S, 0.18 * S]) {
            const rail = makeMesh(`ladder_rail_${dx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.038 * S, L.wallH + 0.34 * S, 0.038 * S, 0.01 * S, 2, 2.5), matSteel);
            rail.position.set(ladderX + dx, L.deckY + L.wallH * 0.5 + 0.06 * S, ladderZ);
            ladderGroup.add(rail);
        }
        for (let r = 0; r < 6; r++) {
            const ry = L.deckY + 0.18 * S + r * (L.wallH * 0.165);
            const rung = makeMesh(`ladder_rung_${r}`, makeRoundedBox(0.38 * S, 0.03 * S, 0.03 * S, 0.008 * S, 1, 2.5), matSteel);
            rung.position.set(ladderX, ry, ladderZ);
            ladderGroup.add(rung);
        }
        chassisPivot.add(ladderGroup);
    }

    // ---- 8. Interior Cargo Bay Props (Visible When Sliding Doors Open) ----
    const crate1 = makeMesh('cargo_crate_large', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.78 * S, 0.92 * S, 0.024 * S, 2, 2.4)), matCrateWood);
    crate1.position.set(-0.34 * S, L.deckY + 0.44 * S, -0.32 * S);
    crate1.rotation.y = 0.06;
    const crate2 = makeMesh('cargo_crate_small', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.54 * S, 0.64 * S, 0.02 * S, 2, 2.4)), matCrateWood);
    crate2.position.set(-0.30 * S, L.deckY + 1.08 * S, -0.28 * S);
    crate2.rotation.y = -0.14;
    const crate3 = makeMesh('cargo_crate_fwd', bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.66 * S, 0.72 * S, 0.022 * S, 2, 2.4)), matWood);
    crate3.position.set(0.36 * S, L.deckY + 0.38 * S, 0.56 * S);
    crate3.rotation.y = -0.05;

    const drumGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.25 * S, 0.04 * S], [0.25 * S, 0.24 * S],
        [0.27 * S, 0.27 * S], [0.25 * S, 0.30 * S], [0.25 * S, 0.54 * S],
        [0.27 * S, 0.57 * S], [0.25 * S, 0.60 * S], [0.25 * S, 0.80 * S],
        [0.23 * S, 0.82 * S], [0, 0.82 * S]
    ], 12);
    const drum = makeMesh('cargo_steel_drum', drumGeo, matDrum);
    drum.position.set(0.42 * S, L.deckY + 0.06 * S, -0.22 * S);
    drumGeo.dispose();

    const bayLamp = makeMesh('interior_bay_lamp', makeRoundedBox(0.28 * S, 0.05 * S, 0.64 * S, 0.012 * S, 1, 2.5), matBayLamp, false);
    bayLamp.position.set(0, L.roofBaseY - 0.04 * S, 0);
    chassisPivot.add(crate1, crate2, crate3, drum, bayLamp);

    // ---- 9. Mounted Surface Decals (Side Liveries & End Stencils) ----
    const liveryW = Math.min(sideBayLen * 0.64, 1.42 * S);
    const liveryH = liveryW * 0.5;
    if (liveryHosts.l) {
        mountSurfaceDecal('decal_livery_l', liveryHosts.l, matSideLivery, [liveryW, liveryH], {
            face: '+x', surfaceOffset: 0.005 * S, parent: chassisPivot
        });
    }
    if (liveryHosts.r) {
        mountSurfaceDecal('decal_livery_r', liveryHosts.r, matSideLivery, [liveryW, liveryH], {
            face: '-x', surfaceOffset: 0.005 * S, parent: chassisPivot
        });
    }
    if (endBulkheads.r) {
        mountSurfaceDecal('decal_stencil_rear', endBulkheads.r, matEndStencil, [1.05 * S, 0.52 * S], {
            face: '-z', surfaceOffset: 0.005 * S, offsetUV: [0, 0.22 * S], parent: chassisPivot
        });
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.deckY + 0.08 * S, 0], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('coupler_front', chassisPivot, [0, L.couplerY, L.bodyHalfL + 0.36 * S], [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('coupler_rear', chassisPivot, [0, L.couplerY, -(L.bodyHalfL + 0.36 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('cargo_slot_1', chassisPivot, [0, L.deckY + 0.08 * S, 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [0, L.deckY + 0.08 * S, -0.82 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([deckFloor, roofMesh, endBulkheads.f, endBulkheads.r], { name: 'col_wagon_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(bogiePivots.f, { name: 'col_bogie_front', type: 'box', parentNode: bogiePivots.f, layer: 'vehicle' });
    addAutoCollider(bogiePivots.r, { name: 'col_bogie_rear', type: 'box', parentNode: bogiePivots.r, layer: 'vehicle' });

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
            wheelbase: Number((L.bogieSpanHalf * 2).toFixed(4))
        }
    });
}