// Asset: railway_passenger_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized intercity railway passenger coach with twin articulated 2-axle bogies,
// open-pillar panoramic cabin with visible seating, sliding vestibule doors, HVAC roof & 512px livery.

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
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_transit', 'openable_doors', 'coupleable_railcar'],
    sceneTags: ['vehicle', 'train', 'railway', 'passenger_car', 'transit', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'express_crimson', options: ['express_crimson', 'alpine_royal', 'heritage_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carLength: { type: 'number', group: 'proportion', default: 8.4, min: 7.4, max: 9.6, step: 0.55 },
        hasRoofHVAC: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Express Crimson', values: { colorway: 'express_crimson', accentColor: '', carLength: 8.4, hasRoofHVAC: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Heritage', values: { colorway: 'heritage_emerald', accentColor: '', carLength: 7.4, hasRoofHVAC: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Alpine Open', values: { colorway: 'alpine_royal', accentColor: '', carLength: 9.6, hasRoofHVAC: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Sleeper', values: { colorway: 'alpine_royal', accentColor: '#FF9E2C', carLength: 8.4, hasRoofHVAC: true, openAmount: 0.2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Classic Clerestory', values: { colorway: 'heritage_emerald', accentColor: '#D4A24C', carLength: 9.05, hasRoofHVAC: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['diesel_locomotive', 'railway_station_platform', 'railway_straight_track', 'railway_signal_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['express_crimson', 'alpine_royal', 'heritage_emerald'], 'express_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carLength = clamp(options.carLength, 7.4, 9.6, 8.4);
    const hasRoofHVAC = options.hasRoofHVAC !== undefined ? Boolean(options.hasRoofHVAC) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carLength, hasRoofHVAC, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        express_crimson: { body: '#C93B4B', upper: '#F2EDE4', stripe: '#D4A24C', roof: '#525964', bogie: '#323842', seat: '#2F5588', light: '#FF9E2C', route: 'CENTRAL EXPRESS' },
        alpine_royal: { body: '#2759A8', upper: '#EEF5FB', stripe: '#E8C060', roof: '#46505E', bogie: '#2E343E', seat: '#9E3844', light: '#00E5FF', route: 'ALPINE SCENIC' },
        heritage_emerald: { body: '#2B6E4F', upper: '#F5EBD6', stripe: '#D4A24C', roof: '#3E454E', bogie: '#2B3038', seat: '#8C4A2F', light: '#FFBE4D', route: 'HERITAGE LINE' }
    };
    const pal = PALETTES[colorway] || PALETTES.express_crimson;
    const accentHex = resolveHex(accentColor, pal.stripe);
    const lampHex = resolveHex(accentColor, pal.light);
    const bayCount = carLength >= 8.9 ? 5 : 4;

    const L = strictLayout({
        S,
        length: carLength * S,
        halfL: carLength * 0.5 * S,
        width: 2.48 * S,
        halfW: 1.24 * S,
        rWheel: 0.36 * S,
        wheelW: 0.14 * S,
        gaugeHalfW: 0.72 * S,
        bogieZ: carLength * 0.31 * S,
        bogieAxleHalfSpan: 0.68 * S,
        underframeBotY: 0.88 * S,
        floorY: 1.12 * S,
        sillY: 1.88 * S,
        headerY: 2.72 * S,
        roofBaseY: 2.96 * S,
        roofCrownY: 3.30 * S,
        doorZ: (carLength * 0.5 - 0.92) * S,
        doorW: 0.88 * S,
        doorH: 1.76 * S,
        doorSlideMax: 0.66 * S,
        bayCount,
        hasRoofHVAC
    });

    const matBody = makeMat('mat_coach_body', 'primary_surface', { color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.24, metalness: 0.16, hdrClearcoat: 0.78 });
    const matUpper = makeMat('mat_coach_upper', 'primary_surface', { color: pal.upper, roughness: 0.28, metalness: 0.10, hdrClearcoat: 0.65 });
    const matStripe = makeMat('mat_coach_stripe', 'metal_hardware', { color: accentHex, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86 });
    const matRoof = makeMat('mat_coach_roof', 'secondary_trim', { color: pal.roof, roughness: 0.54, metalness: 0.22, microKind: 'panel_lines' });
    const matBogie = makeMat('mat_coach_bogie', 'secondary_trim', { color: pal.bogie, roughness: 0.72, metalness: 0.28, microKind: 'metal' });
    const matRubber = makeMat('mat_coach_rubber', 'secondary_trim', { color: '#242830', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matWheelSteel = makeMat('mat_wheel_steel', 'metal_hardware', { color: '#9AA4B0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matWheelHub = makeMat('mat_wheel_hub', 'metal_hardware', { color: '#4B525E', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_coach_chrome', 'metal_hardware', { color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matSeat = makeMat('mat_coach_seat', 'cloth_accent', { color: pal.seat, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matWood = makeMat('mat_coach_wood', 'wood_natural', { color: '#9C6B3F', roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matGlass = makeMat('mat_coach_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false });
    const matHeadLamp = makeMat('mat_coach_headlamp', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.22, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTailLamp = makeMat('mat_coach_taillamp', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matCabinGlow = makeMat('mat_cabin_glow', 'emissive_core', {
        color: lampHex, roughness: 0.16, metalness: 0.04,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.15, nightEmissive: lampHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_coach_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.body;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAR 04', w * 0.5, h * 0.38, w - 64);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText(pal.route, w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.10 });

    const decalRoute = makeCanvasDecal('decal_route_board', (ctx, w, h) => {
        ctx.fillStyle = '#181C24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#525964';
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = lampHex;
        ctx.font = 'bold 44px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04  CENTRAL -> PEAK', w * 0.5, h * 0.52, w - 36);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.22, metalness: 0.08,
        emissive: lampHex, emissiveIntensity: nightMode ? 0.85 : 0.12,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.12, nightEmissive: lampHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.express_crimson;
        const ax = rHex(applied.accentColor, p.stripe);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_coach_body) matByName.mat_coach_body.color.set(p.body);
        if (matByName.mat_coach_upper) matByName.mat_coach_upper.color.set(p.upper);
        if (matByName.mat_coach_stripe) matByName.mat_coach_stripe.color.set(ax);
        if (matByName.mat_coach_roof) matByName.mat_coach_roof.color.set(p.roof);
        if (matByName.mat_coach_seat) matByName.mat_coach_seat.color.set(p.seat);
        if (matByName.mat_cabin_glow) {
            matByName.mat_cabin_glow.color.set(lx);
            setDayEmissive(matByName.mat_cabin_glow, lx, 0.15);
            setNightEmissive(matByName.mat_cabin_glow, lx, 1.35);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 1. Underframe Spine, Belly Equipment & End Buffer Beams
    const underframeH = L.floorY - L.underframeBotY;
    const underframeMesh = markNamedPart(makeMesh(
        'coach_underframe',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, underframeH, L.length * 0.99, 0.03 * S, 2, 2.5)),
        matBogie
    ));
    underframeMesh.position.set(0, L.underframeBotY + underframeH * 0.5, 0);
    chassisPivot.add(underframeMesh);

    const bellySpanZ = Math.max(1.4 * S, (L.bogieZ - L.bogieAxleHalfSpan - L.rWheel - 0.34 * S) * 2);
    const batteryBox = makeMesh('underframe_battery_box', makeRecessedPanel(0.42 * S, 0.34 * S, bellySpanZ * 0.42, 0.03 * S, 0.03 * S, 0.008 * S, { upAxis: '+x' }), matBogie);
    batteryBox.position.set(L.halfW - 0.34 * S, L.underframeBotY - 0.15 * S, 0.24 * S);
    const inverterBox = makeMesh('underframe_inverter_box', makeRecessedPanel(0.42 * S, 0.34 * S, bellySpanZ * 0.38, 0.03 * S, 0.03 * S, 0.008 * S, { upAxis: '-x' }), matBogie);
    inverterBox.position.set(-(L.halfW - 0.34 * S), L.underframeBotY - 0.15 * S, -0.18 * S);
    chassisPivot.add(batteryBox, inverterBox);

    const rTank = 0.13 * S;
    const tankGeo = makeLatheProfile([[0, 0], [rTank * 0.85, 0.02 * S], [rTank, 0.06 * S], [rTank, 0.76 * S], [rTank * 0.85, 0.80 * S], [0, 0.82 * S]], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tank = makeMesh(`air_brake_tank_${sgn > 0 ? 'l' : 'r'}`, tankGeo, matRoof);
        tank.position.set(sgn * 0.30 * S, L.underframeBotY - 0.14 * S, -0.42 * S);
        chassisPivot.add(tank);
    }
    tankGeo.dispose();

    // 2. Twin Articulated 2-Axle Bogies (Single-Root Hierarchy: chassis_pivot -> bogie_*_pivot -> wheel_*_pivot)
    const railWheelGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5],
        [L.rWheel * 0.96, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.35],
        [L.rWheel, L.wheelW * 0.32],
        [L.rWheel * 1.11, L.wheelW * 0.38],
        [L.rWheel * 1.11, L.wheelW * 0.50],
        [0, L.wheelW * 0.50]
    ], 18);
    railWheelGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, 0],
        [L.rWheel * 0.52, 0],
        [L.rWheel * 0.52, 0.04 * S],
        [L.rWheel * 0.30, 0.06 * S],
        [L.rWheel * 0.24, 0.11 * S],
        [0, 0.11 * S]
    ], 12);
    hubGeo.rotateZ(Math.PI * 0.5);

    const rCoil = 0.085 * S;
    const springGeo = makeLatheProfile([
        [0, 0], [rCoil, 0.01 * S], [rCoil * 0.82, 0.045 * S], [rCoil, 0.08 * S],
        [rCoil * 0.82, 0.115 * S], [rCoil, 0.15 * S], [rCoil * 0.82, 0.185 * S], [rCoil, 0.22 * S], [0, 0.23 * S]
    ], 10);

    for (const [bTag, zBogie] of [['f', L.bogieZ], ['r', -L.bogieZ]]) {
        const bogiePivot = markNamedPart(mountPivotAtLocal(`bogie_${bTag}_pivot`, chassisPivot, [0, L.rWheel, zBogie], {
            role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-18, 18] }
        }));
        const bolster = makeMesh(`bogie_bolster_${bTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.gaugeHalfW * 2.26, 0.18 * S, 0.38 * S, 0.025 * S, 2, 2.4)), matBogie);
        bolster.position.set(0, 0.24 * S, 0);
        const kingpin = makeMesh(`bogie_kingpin_${bTag}`, makeRoundedBox(0.46 * S, 0.28 * S, 0.46 * S, 0.03 * S, 2, 2.4), matBogie);
        kingpin.position.set(0, 0.42 * S, 0);
        bogiePivot.add(bolster, kingpin);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const sideBeam = makeMesh(`bogie_sideframe_${bTag}${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.20 * S, L.bogieAxleHalfSpan * 2.46, 0.024 * S, 2, 2.4)), matBogie);
            sideBeam.position.set(sgn * (L.gaugeHalfW + 0.16 * S), 0.10 * S, 0);
            const springMesh = makeMesh(`bogie_spring_${bTag}${sideTag}`, springGeo, matStripe);
            springMesh.position.set(sgn * (L.gaugeHalfW + 0.16 * S), 0.18 * S, 0);
            bogiePivot.add(sideBeam, springMesh);
        }

        for (const [axIdx, zLocal] of [[1, L.bogieAxleHalfSpan], [2, -L.bogieAxleHalfSpan]]) {
            makeStrutBetween(`bogie_axle_${bTag}${axIdx}`, [-L.gaugeHalfW - 0.12 * S, 0, zLocal], [L.gaugeHalfW + 0.12 * S, 0, zLocal], 0.055 * S, matBogie, { parent: bogiePivot });
            for (const sgn of [-1, 1]) {
                const sTag = sgn > 0 ? 'l' : 'r';
                const wPivot = mountPivotAtLocal(`wheel_${bTag}${axIdx}${sTag}_pivot`, bogiePivot, [sgn * L.gaugeHalfW, 0, zLocal], {
                    role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
                });
                const wDisc = makeMesh(`rail_wheel_${bTag}${axIdx}${sTag}`, railWheelGeo, matWheelSteel);
                if (sgn < 0) wDisc.rotation.y = Math.PI;
                const wHub = makeMesh(`rail_hub_${bTag}${axIdx}${sTag}`, hubGeo, matWheelHub);
                wHub.position.set(sgn * (L.wheelW * 0.46), 0, 0);
                if (sgn < 0) wHub.rotation.y = Math.PI;
                wPivot.add(wDisc, wHub);
            }
        }
        addAutoCollider(bogiePivot, { name: `col_bogie_${bTag}`, type: 'box', parentNode: bogiePivot, layer: 'vehicle' });
    }
    railWheelGeo.dispose();
    hubGeo.dispose();
    springGeo.dispose();

    // 3. Coach Lower Side Panels, Livery Belt, Panoramic Window Arcade & Recessed Vestibules
    const saloonHalfZ = L.doorZ - L.doorW * 0.5 - 0.10 * S;
    const saloonLen = saloonHalfZ * 2;
    const lowerWallH = L.sillY - L.floorY;
    const wallThick = 0.11 * S;
    const upperBandH = L.roofBaseY - L.headerY;
    const winH = L.headerY - L.sillY;
    const endCornerZ = (L.doorZ + L.doorW * 0.5 + L.halfL) * 0.5;
    const endCornerLen = Math.max(0.28 * S, L.halfL - (L.doorZ + L.doorW * 0.5));

    const sideBodyHosts = {};
    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const wallX = sgn * (L.halfW - wallThick * 0.5);

        const saloonLower = makeMesh(`saloon_lower_${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(wallThick, lowerWallH, saloonLen, 0.018 * S, 2, 2.5)), matBody);
        saloonLower.position.set(wallX, L.floorY + lowerWallH * 0.5, 0);
        chassisPivot.add(saloonLower);
        sideBodyHosts[sTag] = saloonLower;

        const beltStripe = makeMesh(`livery_stripe_${sTag}`, makeRoundedBox(0.022 * S, 0.11 * S, saloonLen - 0.04 * S, 0.005 * S, 1, 2.5), matStripe);
        beltStripe.position.set(sgn * (L.halfW + 0.004 * S), L.sillY - 0.12 * S, 0);
        const cantrail = makeMesh(`upper_cantrail_${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(wallThick * 0.96, upperBandH, L.length - 0.04 * S, 0.016 * S, 2, 2.5)), matUpper);
        cantrail.position.set(wallX - sgn * 0.006 * S, L.headerY + upperBandH * 0.5, 0);
        const sillTrim = makeMesh(`window_sill_${sTag}`, makeRoundedBox(wallThick + 0.02 * S, 0.045 * S, saloonLen, 0.01 * S, 1, 2.5), matUpper);
        sillTrim.position.set(wallX, L.sillY, 0);
        chassisPivot.add(beltStripe, cantrail, sillTrim);

        // Panoramic window pillars + inset glass panes (zero multi-hole extrude errors)
        const pillarW = 0.18 * S;
        const stepZ = saloonLen / L.bayCount;
        for (let i = 0; i <= L.bayCount; i++) {
            const pz = -saloonHalfZ + i * stepZ;
            const pWidth = (i === 0 || i === L.bayCount) ? pillarW * 1.15 : pillarW;
            const pillar = makeMesh(`win_pillar_${sTag}_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(wallThick * 0.96, winH + 0.02 * S, pWidth, 0.014 * S, 2, 2.4)), matUpper);
            pillar.position.set(wallX - sgn * 0.004 * S, L.sillY + winH * 0.5, pz);
            chassisPivot.add(pillar);

            if (i < L.bayCount) {
                const bayCenterZ = pz + stepZ * 0.5;
                const paneW = stepZ - pillarW + 0.02 * S;
                const glassPane = makeMesh(`win_glass_${sTag}_${i}`, makeRoundedBox(0.018 * S, winH - 0.04 * S, paneW, 0.004 * S, 1, 2.4), matGlass, false);
                glassPane.position.set(sgn * (L.halfW - 0.072 * S), L.sillY + winH * 0.5, bayCenterZ);
                glassPane.userData.aoOccluder = false;
                const transom = makeMesh(`win_transom_${sTag}_${i}`, makeRoundedBox(0.028 * S, 0.032 * S, paneW, 0.006 * S, 1, 2.4), matBogie);
                transom.position.set(sgn * (L.halfW - 0.056 * S), L.sillY + winH * 0.72, bayCenterZ);
                chassisPivot.add(glassPane, transom);
            }
        }

        // End corner posts + recessed vestibule steps + sliding doors (front & rear vestibules)
        for (const [vTag, zSign] of [['f', 1], ['r', -1]]) {
            const cornerPost = makeMesh(`corner_post_${vTag}${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(wallThick, L.roofBaseY - L.floorY, endCornerLen, 0.02 * S, 2, 2.5)), matBody);
            cornerPost.position.set(wallX, L.floorY + (L.roofBaseY - L.floorY) * 0.5, zSign * endCornerZ);
            const stepPlate = makeMesh(`boarding_step_${vTag}${sTag}`, makeRoundedBox(0.20 * S, 0.04 * S, L.doorW * 0.92, 0.008 * S, 1, 2.4), matChrome);
            stepPlate.position.set(sgn * (L.halfW - 0.06 * S), L.underframeBotY - 0.04 * S, zSign * L.doorZ);
            const jambTop = makeMesh(`door_jamb_top_${vTag}${sTag}`, makeRoundedBox(0.18 * S, 0.06 * S, L.doorW + 0.04 * S, 0.01 * S, 1, 2.4), matBogie);
            jambTop.position.set(sgn * (L.halfW - 0.11 * S), L.floorY + L.doorH + 0.02 * S, zSign * L.doorZ);
            chassisPivot.add(cornerPost, stepPlate, jambTop);

            // Sliding passenger door (prismatic_slide along Z toward saloon center)
            const slideDir = -zSign;
            const doorPivot = markNamedPart(mountPivotAtLocal(`door_${vTag}${sTag}_pivot`, chassisPivot, [sgn * (L.halfW - 0.035 * S), L.floorY, zSign * L.doorZ], {
                role: 'door_slide', kind: 'prismatic_slide', axes: ['z'],
                limitsMeters: { z: slideDir < 0 ? [-L.doorSlideMax, 0] : [0, L.doorSlideMax] },
                defaultOpenRatio: openAmount
            }));
            const doorHost = makeOffsetGroup(doorPivot, `door_${vTag}${sTag}_offset`, { pos: [0, 0, slideDir * openAmount * L.doorSlideMax] });
            const doorLower = makeMesh(`door_panel_lo_${vTag}${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, lowerWallH - 0.02 * S, L.doorW - 0.03 * S, 0.012 * S, 2, 2.4)), matBody);
            doorLower.position.set(0, (lowerWallH - 0.02 * S) * 0.5 + 0.02 * S, 0);
            const doorFrameL = makeMesh(`door_stile_a_${vTag}${sTag}`, makeRoundedBox(0.055 * S, L.doorH - lowerWallH, 0.12 * S, 0.01 * S, 1, 2.4), matUpper);
            doorFrameL.position.set(0, lowerWallH + (L.doorH - lowerWallH) * 0.5, L.doorW * 0.5 - 0.075 * S);
            const doorFrameR = makeMesh(`door_stile_b_${vTag}${sTag}`, makeRoundedBox(0.055 * S, L.doorH - lowerWallH, 0.12 * S, 0.01 * S, 1, 2.4), matUpper);
            doorFrameR.position.set(0, lowerWallH + (L.doorH - lowerWallH) * 0.5, -(L.doorW * 0.5 - 0.075 * S));
            const doorTop = makeMesh(`door_header_${vTag}${sTag}`, makeRoundedBox(0.055 * S, 0.12 * S, L.doorW - 0.03 * S, 0.01 * S, 1, 2.4), matUpper);
            doorTop.position.set(0, L.doorH - 0.06 * S, 0);
            const doorGlass = makeMesh(`door_glass_${vTag}${sTag}`, makeRoundedBox(0.018 * S, L.doorH - lowerWallH - 0.14 * S, L.doorW - 0.24 * S, 0.004 * S, 1, 2.4), matGlass, false);
            doorGlass.position.set(0, lowerWallH + (L.doorH - lowerWallH - 0.10 * S) * 0.5, 0);
            doorGlass.userData.aoOccluder = false;
            const doorHandle = makeMesh(`door_handle_${vTag}${sTag}`, makeRoundedBox(0.026 * S, 0.26 * S, 0.032 * S, 0.008 * S, 1, 2.4), matChrome);
            doorHandle.position.set(sgn * 0.038 * S, lowerWallH + 0.04 * S, -slideDir * 0.28 * S);
            doorHost.add(doorLower, doorFrameL, doorFrameR, doorTop, doorGlass, doorHandle);
        }
    }

    // 4. Visible Passenger Cabin Interior (Carpeted Aisle, 8 Plush Seats, Tables, Ceiling Light Strip)
    const carpet = makeMesh('cabin_aisle_carpet', makeRoundedBox(0.76 * S, 0.02 * S, L.length - 0.4 * S, 0.006 * S, 1, 2.4), matSeat);
    carpet.position.set(0, L.floorY + 0.012 * S, 0);
    const ceilingStrip = makeMesh('cabin_ceiling_light', makeRoundedBox(0.32 * S, 0.032 * S, saloonLen * 0.88, 0.008 * S, 1, 2.4), matCabinGlow, false);
    ceilingStrip.position.set(0, L.roofBaseY - 0.04 * S, 0);
    chassisPivot.add(carpet, ceilingStrip);

    // Interior vestibule divider bulkheads with central walk-through archway
    for (const [vTag, zSign] of [['f', 1], ['r', -1]]) {
        const bz = zSign * saloonHalfZ;
        for (const sgn of [-1, 1]) {
            const partition = makeMesh(`saloon_bulkhead_${vTag}${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.76 * S, L.roofBaseY - L.floorY - 0.08 * S, 0.07 * S, 0.012 * S, 1, 2.4), matWood);
            partition.position.set(sgn * 0.78 * S, L.floorY + (L.roofBaseY - L.floorY - 0.08 * S) * 0.5, bz);
            chassisPivot.add(partition);
        }
    }

    // 4 seat rows x 2 sides = 8 stylized passenger seats + 4 dining tables
    const seatRowZs = [-saloonHalfZ * 0.68, -saloonHalfZ * 0.22, saloonHalfZ * 0.22, saloonHalfZ * 0.68];
    let seatIdx = 1;
    for (let r = 0; r < seatRowZs.length; r++) {
        const sz = seatRowZs[r];
        const faceSign = (r % 2 === 0) ? 1 : -1;
        for (const sgn of [-1, 1]) {
            const sx = sgn * 0.78 * S;
            const cushion = makeMesh(`seat_cushion_${seatIdx}`, makeRoundedBox(0.54 * S, 0.14 * S, 0.50 * S, 0.032 * S, 2, 2.4), matSeat);
            cushion.position.set(sx, L.floorY + 0.36 * S, sz);
            const backrest = makeMesh(`seat_back_${seatIdx}`, makeRoundedBox(0.54 * S, 0.58 * S, 0.14 * S, 0.032 * S, 2, 2.4), matSeat);
            backrest.position.set(sx, L.floorY + 0.68 * S, sz - faceSign * 0.20 * S);
            const seatBase = makeMesh(`seat_pedestal_${seatIdx}`, makeRoundedBox(0.42 * S, 0.30 * S, 0.38 * S, 0.02 * S, 1, 2.4), matBogie);
            seatBase.position.set(sx, L.floorY + 0.15 * S, sz);
            chassisPivot.add(cushion, backrest, seatBase);

            addSocket(`passenger_seat_${seatIdx}`, chassisPivot, [sx, L.floorY + 0.44 * S, sz + faceSign * 0.04 * S], [0, faceSign > 0 ? 0 : Math.PI, 0], { accepts: ['character_rider'] });
            seatIdx++;
        }
        if (r === 0 || r === 2) {
            const tableZ = (seatRowZs[r] + seatRowZs[r + 1]) * 0.5;
            for (const sgn of [-1, 1]) {
                const tblTop = makeMesh(`cabin_table_${r}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.46 * S, 0.045 * S, 0.42 * S, 0.012 * S, 1, 2.4), matWood);
                tblTop.position.set(sgn * 0.82 * S, L.floorY + 0.68 * S, tableZ);
                const tblLeg = makeMesh(`cabin_table_leg_${r}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.06 * S, 0.66 * S, 0.06 * S, 0.01 * S, 1, 2.4), matChrome);
                tblLeg.position.set(sgn * 0.94 * S, L.floorY + 0.34 * S, tableZ);
                chassisPivot.add(tblTop, tblLeg);
            }
        }
    }

    // 5. Arched Barrel-Vault Roof + Conditional HVAC Pods or Heritage Torpedo Vents
    const roofPts = [];
    const roofSegs = 12;
    for (let i = 0; i <= roofSegs; i++) {
        const u = i / roofSegs;
        const ang = Math.PI * (1 - u);
        const rx = Math.cos(ang) * (L.halfW + 0.025 * S);
        const ry = Math.sin(ang) * (L.roofCrownY - L.roofBaseY);
        roofPts.push([rx, ry]);
    }
    roofPts.push([L.halfW + 0.025 * S, -0.02 * S], [-(L.halfW + 0.025 * S), -0.02 * S]);
    const roofGeo = makeBeveledExtrude(roofPts, L.length + 0.04 * S, 0.03 * S, { axis: 'z', bevelSegments: 2 });
    const roofMesh = markNamedPart(makeMesh('coach_arched_roof', roofGeo, matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    chassisPivot.add(roofMesh);
    roofGeo.dispose();

    for (const sgn of [-1, 1]) {
        const gutter = makeMesh(`roof_drip_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.045 * S, 0.045 * S, L.length + 0.02 * S, 0.01 * S, 1, 2.4), matStripe);
        gutter.position.set(sgn * (L.halfW + 0.022 * S), L.roofBaseY + 0.01 * S, 0);
        chassisPivot.add(gutter);
    }

    if (L.hasRoofHVAC) {
        for (const [hTag, hz] of [['f', L.length * 0.22], ['r', -L.length * 0.22]]) {
            const pod = makeMesh(`roof_hvac_pod_${hTag}`, bakeConvexEdgeHighlight(makeRoundedBox(1.38 * S, 0.26 * S, 1.56 * S, 0.06 * S, 2, 2.4)), matUpper);
            pod.position.set(0, L.roofCrownY + 0.06 * S, hz);
            const grilleTop = makeMesh(`roof_hvac_grille_${hTag}`, makeRecessedPanel(1.06 * S, 0.06 * S, 1.18 * S, 0.04 * S, 0.035 * S, 0.008 * S, { upAxis: '+y' }), matBogie);
            grilleTop.position.set(0, L.roofCrownY + 0.19 * S, hz);
            chassisPivot.add(pod, grilleTop);
        }
        const catwalk = makeMesh('roof_service_catwalk', makeRoundedBox(0.46 * S, 0.036 * S, L.length * 0.34, 0.008 * S, 1, 2.4), matBogie);
        catwalk.position.set(0, L.roofCrownY + 0.01 * S, 0);
        // Asymmetric macro roof details (antenna mast front-left, conduit box rear-right)
        const mastBase = makeMesh('roof_antenna_base', makeRoundedBox(0.16 * S, 0.08 * S, 0.22 * S, 0.016 * S, 1, 2.4), matBogie);
        mastBase.position.set(0.46 * S, L.roofCrownY - 0.02 * S, L.halfL - 0.62 * S);
        const mastFin = makeMesh('roof_antenna_fin', makeRoundedBox(0.036 * S, 0.28 * S, 0.18 * S, 0.01 * S, 1, 2.4), matChrome);
        mastFin.position.set(0.46 * S, L.roofCrownY + 0.14 * S, L.halfL - 0.62 * S);
        const conduitBox = makeMesh('roof_junction_box', makeRoundedBox(0.28 * S, 0.12 * S, 0.42 * S, 0.02 * S, 1, 2.4), matRoof);
        conduitBox.position.set(-0.48 * S, L.roofCrownY - 0.01 * S, -(L.halfL - 0.66 * S));
        chassisPivot.add(catwalk, mastBase, mastFin, conduitBox);
    } else {
        const ventGeo = makeLatheProfile([
            [0, 0], [0.10 * S, 0], [0.10 * S, 0.09 * S], [0.19 * S, 0.12 * S], [0.17 * S, 0.19 * S], [0.06 * S, 0.22 * S], [0, 0.22 * S]
        ], 12);
        for (let v = -2; v <= 2; v++) {
            const vent = makeMesh(`roof_torpedo_vent_${v + 3}`, ventGeo, matRoof);
            vent.position.set(0, L.roofCrownY - 0.02 * S, v * (L.length * 0.16));
            chassisPivot.add(vent);
        }
        ventGeo.dispose();
    }

    // 6. Front & Rear End Bulkheads, Corrugated Gangway Bellows, Knuckle Couplers & Marker Lamps
    for (const [eTag, zSign] of [['f', 1], ['r', -1]]) {
        const endZ = zSign * L.halfL;
        const endWall = makeMesh(`end_bulkhead_${eTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.04 * S, L.roofBaseY - L.floorY, 0.14 * S, 0.024 * S, 2, 2.4)), matBody);
        endWall.position.set(0, L.floorY + (L.roofBaseY - L.floorY) * 0.5, endZ - zSign * 0.07 * S);
        chassisPivot.add(endWall);

        // Stepped corrugated rubber gangway bellows (zero coplanar Z-fighting)
        for (let b = 0; b < 3; b++) {
            const bW = (b % 2 === 0 ? 1.06 : 0.98) * S;
            const bH = (b % 2 === 0 ? 1.82 : 1.74) * S;
            const rib = makeMesh(`gangway_rib_${eTag}_${b}`, makeRoundedBox(bW, bH, 0.095 * S, 0.022 * S, 1, 2.4), matRubber);
            rib.position.set(0, L.floorY + 0.94 * S, endZ + zSign * (0.045 + b * 0.09) * S);
            chassisPivot.add(rib);
        }
        const gangwayFace = makeMesh(`gangway_plate_${eTag}`, makeRecessedPanel(0.92 * S, 1.66 * S, 0.06 * S, 0.09 * S, 0.032 * S, 0.008 * S, { upAxis: zSign > 0 ? '+z' : '-z' }), matBogie);
        gangwayFace.position.set(0, L.floorY + 0.94 * S, endZ + zSign * 0.28 * S);

        // Buffer beam, dual buffers, knuckle coupler & air brake hose
        const bufferBeam = makeMesh(`buffer_beam_${eTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.92, 0.24 * S, 0.14 * S, 0.02 * S, 2, 2.4)), matBogie);
        bufferBeam.position.set(0, L.underframeBotY + 0.10 * S, endZ + zSign * 0.05 * S);
        const couplerShank = makeMesh(`coupler_shank_${eTag}`, makeRoundedBox(0.18 * S, 0.14 * S, 0.42 * S, 0.02 * S, 1, 2.4), matBogie);
        couplerShank.position.set(0, L.underframeBotY + 0.06 * S, endZ + zSign * 0.26 * S);
        const couplerHead = makeMesh(`coupler_knuckle_${eTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.24 * S, 0.20 * S, 0.032 * S, 2, 2.4)), matWheelHub);
        couplerHead.position.set(0, L.underframeBotY + 0.06 * S, endZ + zSign * 0.48 * S);
        const brakeHose = makeMesh(`brake_hose_${eTag}`, makeTaperedTube([
            [0.24 * S, L.underframeBotY, endZ + zSign * 0.08 * S],
            [0.28 * S, L.underframeBotY - 0.22 * S, endZ + zSign * 0.22 * S],
            [0.16 * S, L.underframeBotY - 0.18 * S, endZ + zSign * 0.34 * S]
        ], 0.022 * S, 10, 8), matRubber);
        chassisPivot.add(gangwayFace, bufferBeam, couplerShank, couplerHead, brakeHose);

        const lampMat = zSign > 0 ? matHeadLamp : matTailLamp;
        for (const sgn of [-1, 1]) {
            const lTag = sgn > 0 ? 'l' : 'r';
            const lampBezel = makeMesh(`end_lamp_bezel_${eTag}${lTag}`, makeRoundedBox(0.18 * S, 0.16 * S, 0.07 * S, 0.02 * S, 1, 2.4), matBogie);
            lampBezel.position.set(sgn * 0.86 * S, L.floorY + 0.38 * S, endZ + zSign * 0.02 * S);
            const lampLens = makeMesh(`end_lamp_lens_${eTag}${lTag}`, makeRoundedBox(0.12 * S, 0.10 * S, 0.03 * S, 0.012 * S, 1, 2.4), lampMat, false);
            lampLens.position.set(sgn * 0.86 * S, L.floorY + 0.38 * S, endZ + zSign * 0.055 * S);
            const grabRail = makeStrutBetween(`end_grab_${eTag}${lTag}`, [sgn * 1.04 * S, L.floorY + 0.56 * S, endZ + zSign * 0.05 * S], [sgn * 1.04 * S, L.headerY - 0.12 * S, endZ + zSign * 0.05 * S], 0.016 * S, matChrome, { parent: chassisPivot });
            chassisPivot.add(lampBezel, lampLens, grabRail);
        }
    }

    // 7. 512px Side Livery Crests & Route Destination Boards
    for (const sTag of ['l', 'r']) {
        const host = sideBodyHosts[sTag];
        const face = sTag === 'l' ? '+x' : '-x';
        mountSurfaceDecal(`livery_crest_${sTag}`, host, decalCrest, [1.28 * S, 0.46 * S], { face, surfaceOffset: 0.006 * S, offsetUV: [0, -0.02 * S], conformToSurface: 'auto' });
        const routeHost = makeMesh(`route_board_frame_${sTag}`, makeRoundedBox(0.04 * S, 0.24 * S, 0.96 * S, 0.008 * S, 1, 2.4), matBogie);
        routeHost.position.set((sTag === 'l' ? 1 : -1) * (L.halfW + 0.008 * S), L.headerY + upperBandH * 0.5, L.doorZ - L.doorW * 0.95);
        chassisPivot.add(routeHost);
        mountSurfaceDecal(`route_board_decal_${sTag}`, routeHost, decalRoute, [0.88 * S, 0.19 * S], { face, surfaceOffset: 0.005 * S, conformToSurface: 'auto' });
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('driver_seat', chassisPivot, [0.42 * S, L.floorY + 0.44 * S, L.doorZ - 0.12 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_railcar_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            wheelbase: Number((L.bogieZ * 2).toFixed(4))
        }
    });
}