// Asset: railway_subway_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Dual-Bogie Metro Rail Car
// Features: Articulated sliding doors, twin rail bogies, interior benches & cab, 512px LED signage, optional pantograph

export const meta = {
    id: 'railway_subway_car',
    name: 'Railway Subway Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transit'],
    sceneTags: ['vehicle', 'train', 'subway', 'metro', 'rail', 'transit', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_silver', options: ['metro_silver', 'express_cobalt', 'heritage_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carLength: { type: 'number', group: 'proportion', default: 7.2, min: 6.4, max: 8.4, step: 0.4 },
        hasPantograph: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Metro Commuter', values: { colorway: 'metro_silver', accentColor: '', carLength: 7.2, hasPantograph: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Shuttle', values: { colorway: 'express_cobalt', accentColor: '', carLength: 6.4, hasPantograph: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Express Open', values: { colorway: 'metro_silver', accentColor: '#FF9E2C', carLength: 8.4, hasPantograph: true, openAmount: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Underground', values: { colorway: 'express_cobalt', accentColor: '#00E5FF', carLength: 7.2, hasPantograph: false, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heritage Line Open', values: { colorway: 'heritage_crimson', accentColor: '#FFBE0B', carLength: 8.0, hasPantograph: false, openAmount: 0.8, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['metro_rail_track_straight', 'subway_station_platform', 'metro_ticket_turnstile', 'transit_signal_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_silver', 'express_cobalt', 'heritage_crimson'], 'metro_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carLength = clamp(options.carLength, 6.4, 8.4, 7.2);
    const hasPantograph = options.hasPantograph !== undefined ? Boolean(options.hasPantograph) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carLength, hasPantograph, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_silver: { body: '#D9E2EC', stripe: '#2F6FD6', roof: '#8E99A6', trim: '#252B34', seat: '#315C9C', led: '#00E5FF' },
        express_cobalt: { body: '#2C5AA0', stripe: '#FF9E2C', roof: '#4A5568', trim: '#1F242D', seat: '#D97724', led: '#FF9E2C' },
        heritage_crimson: { body: '#B8323F', stripe: '#E8C56B', roof: '#5C6470', trim: '#232024', seat: '#8C3A44', led: '#FFBE0B' }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_silver;
    const ledHex = resolveHex(accentColor, pal.led);

    const len = carLength * S;
    const halfL = len * 0.5;
    const bodyW = 2.36 * S;
    const halfW = bodyW * 0.5;
    const rWheel = 0.34 * S;
    const wheelW = 0.14 * S;
    const floorY = 0.86 * S;
    const beltY = 1.56 * S;
    const doorTopY = 2.48 * S;
    const roofY = 2.86 * S;
    const doorGapW = 1.36 * S;
    const doorHalfW = doorGapW * 0.5;
    const doorSlideMax = 0.54 * S;

    const L = strictLayout({
        S, len, halfL, bodyW, halfW, wallT: 0.11 * S,
        rWheel, wheelW, rFlange: 0.385 * S,
        trackHalfW: 0.72 * S,
        frontBogieZ: len * 0.30, rearBogieZ: -len * 0.30, bogieAxleSpan: 0.58 * S,
        underBotY: 0.58 * S, floorY, beltY, doorTopY, roofY,
        doorGapW, doorHalfW, doorSlideMax,
        doorLeafW: doorHalfW + 0.02 * S,
        doorSlideOffset: openAmount * doorSlideMax,
        cabFrontZ: halfL - 0.14 * S,
        cabWallZ: halfL - 0.92 * S,
        rearWallZ: -halfL + 0.16 * S,
        hasPantograph
    });

    const matBody = makeMat('mat_subway_body', 'primary_surface', { color: pal.body, roughness: 0.24, metalness: 0.22, hdrClearcoat: 0.72, microKind: 'panel_lines' });
    const matStripe = makeMat('mat_subway_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.28, metalness: 0.14, hdrClearcoat: 0.55 });
    const matRoof = makeMat('mat_subway_roof', 'secondary_trim', { color: pal.roof, roughness: 0.62, metalness: 0.18, microKind: 'metal' });
    const matTrim = makeMat('mat_subway_trim', 'secondary_trim', { color: pal.trim, roughness: 0.82, metalness: 0.08, microKind: 'rubber' });
    const matSteel = makeMat('mat_subway_steel', 'metal_hardware', { color: '#B4C0CC', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkSteel = makeMat('mat_subway_dark_steel', 'metal_hardware', { color: '#3B424D', roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82 });
    const matWheel = makeMat('mat_subway_wheel', 'metal_hardware', { color: '#6E7782', roughness: 0.34, metalness: 0.55, hdrMetalness: 0.88, aoAxis: 'radial_y' });
    const matInterior = makeMat('mat_subway_interior', 'secondary_trim', { color: '#C9D2DC', roughness: 0.72, metalness: 0.04 });
    const matFloor = makeMat('mat_subway_floor', 'stone_mineral', { color: '#474F59', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matSeat = makeMat('mat_subway_seat', 'cloth_accent', { color: pal.seat, roughness: 0.74, metalness: 0.02, microKind: 'cloth' });
    const matBrass = makeMat('mat_subway_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matGlass = makeMat('mat_subway_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.09, metalness: 0.16, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_subway_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.28, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matTaillight = makeMat('mat_subway_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.12, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matCabinLight = makeMat('mat_subway_cabin_light', 'emissive_core', {
        color: '#FFF4D8', roughness: 0.18, metalness: 0.02,
        emissive: '#FFF4D8', emissiveIntensity: nightMode ? 1.15 : 0.12,
        dayEmissive: '#FFF4D8', dayEmissiveIntensity: 0.12, nightEmissive: '#FFF4D8', nightEmissiveIntensity: 1.15, nightUseAccent: false
    });
    const matLedAccent = makeMat('mat_subway_led_accent', 'emissive_core', {
        color: ledHex, roughness: 0.12, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.32, nightEmissive: ledHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDestSign = makeCanvasDecal('mat_subway_dest_sign', (ctx, w, h) => {
        ctx.fillStyle = '#10141B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = ledHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = ledHex;
        ctx.fillRect(22, 22, 84, h - 44);
        ctx.fillStyle = '#10141B';
        ctx.font = 'bold 50px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M1', 64, h * 0.52, 76);
        ctx.fillStyle = ledHex;
        ctx.font = 'bold 44px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('CENTRAL EXP', 124, h * 0.52, w - 144);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.16,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.35, nightEmissive: ledHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matSideLivery = makeCanvasDecal('mat_subway_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(14, h * 0.24, w - 28, h * 0.52);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('METRO 04', 36, h * 0.52, w * 0.62);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(w - 110, h * 0.28);
        ctx.lineTo(w - 64, h * 0.50);
        ctx.lineTo(w - 110, h * 0.72);
        ctx.lineTo(w - 86, h * 0.72);
        ctx.lineTo(w - 40, h * 0.50);
        ctx.lineTo(w - 86, h * 0.28);
        ctx.closePath();
        ctx.fill();
    }, { width: 512, height: 128, transparent: true, alphaTest: 0.25, roughness: 0.32 });

    const matCabHud = makeCanvasDecal('mat_subway_cab_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0D131C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2D40';
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.28, h * 0.56, h * 0.28, Math.PI * 0.8, Math.PI * 2.1);
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('82 KM/H', w * 0.28, h * 0.62, w * 0.4);
        ctx.fillStyle = '#56A846';
        ctx.fillRect(w * 0.56, h * 0.24, w * 0.34, 24);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(w * 0.56, h * 0.48, w * 0.26, 24);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('LINE M1 OK', w * 0.56, h * 0.80, w * 0.38);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.1 : 0.35,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.1, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_silver;
        const lx = rHex(applied.accentColor, p.led);
        if (matByName.mat_subway_body) matByName.mat_subway_body.color.set(p.body);
        if (matByName.mat_subway_stripe) matByName.mat_subway_stripe.color.set(p.stripe);
        if (matByName.mat_subway_roof) matByName.mat_subway_roof.color.set(p.roof);
        if (matByName.mat_subway_seat) matByName.mat_subway_seat.color.set(p.seat);
        if (matByName.mat_subway_led_accent) {
            matByName.mat_subway_led_accent.color.set(lx);
            setDayEmissive(matByName.mat_subway_led_accent, lx, 0.32);
            setNightEmissive(matByName.mat_subway_led_accent, lx, 1.45);
        }
        if (matByName.mat_subway_dest_sign) {
            setDayEmissive(matByName.mat_subway_dest_sign, lx, 0.35);
            setNightEmissive(matByName.mat_subway_dest_sign, lx, 1.35);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 1. UNDERFRAME, FLOOR DECK & BELLY EQUIPMENT (clear of bogie envelopes)
    const deckH = L.floorY - L.underBotY;
    const underframe = markNamedPart(makeMesh(
        'subway_underframe_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.04 * S, deckH, L.len - 0.08 * S, 0.025 * S, 2, 2.4)),
        matDarkSteel
    ));
    underframe.position.set(0, L.underBotY + deckH * 0.5, 0);
    chassisPivot.add(underframe);

    const interiorFloor = makeMesh('cabin_floor_deck', makeRoundedBox(L.bodyW - 0.24 * S, 0.04 * S, L.len - 0.36 * S, 0.008 * S, 1, 2.5), matFloor);
    interiorFloor.position.set(0, L.floorY + 0.012 * S, 0);
    interiorFloor.userData.aoOccluder = false;
    chassisPivot.add(interiorFloor);

    const bellySpanZ = Math.max(1.2 * S, (L.frontBogieZ - L.rearBogieZ) - 2.35 * S);
    const bellyBoxL = makeMesh('underbelly_inverter_l', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, bellySpanZ * 0.78, 0.022 * S, 2, 2.5)), matTrim);
    bellyBoxL.position.set(0.62 * S, L.underBotY - 0.15 * S, 0.14 * S);
    const bellyBoxR = makeMesh('underbelly_battery_r', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.30 * S, bellySpanZ * 0.54, 0.020 * S, 2, 2.5)), matDarkSteel);
    bellyBoxR.position.set(-0.64 * S, L.underBotY - 0.13 * S, -0.22 * S);
    chassisPivot.add(bellyBoxL, bellyBoxR);

    const rTank = 0.115 * S;
    const tankGeo = makeLatheProfile([
        [0, -0.44 * S], [rTank * 0.72, -0.44 * S], [rTank, -0.36 * S],
        [rTank, 0.36 * S], [rTank * 0.72, 0.44 * S], [0, 0.44 * S]
    ], lodSeg(12, 8));
    tankGeo.rotateX(Math.PI * 0.5);
    for (const [idx, xOff] of [[-0.64 * S], [-0.40 * S]].map((v, i) => [i, v[0]])) {
        const tank = makeMesh(`air_reservoir_${idx + 1}`, tankGeo, matSteel);
        tank.position.set(xOff, L.underBotY - 0.12 * S, 0.52 * S);
        chassisPivot.add(tank);
    }
    tankGeo.dispose();

    // Front & rear anti-climber bumpers + automatic rail couplers
    for (const [tag, zSign] of [['f', 1], ['r', -1]]) {
        const bumper = makeMesh(`anti_climber_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.92, 0.22 * S, 0.16 * S, 0.024 * S, 2, 2.5)), matTrim);
        bumper.position.set(0, L.underBotY + 0.11 * S, zSign * (L.halfL + 0.02 * S));
        const couplerShaft = makeMesh(`coupler_shaft_${tag}`, makeRoundedBox(0.16 * S, 0.14 * S, 0.32 * S, 0.018 * S, 1, 2.6), matDarkSteel);
        couplerShaft.position.set(0, L.underBotY + 0.02 * S, zSign * (L.halfL + 0.18 * S));
        const couplerHead = makeMesh(`coupler_head_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.18 * S, 0.028 * S, 2, 2.4)), matSteel);
        couplerHead.position.set(0, L.underBotY + 0.02 * S, zSign * (L.halfL + 0.36 * S));
        chassisPivot.add(bumper, couplerShaft, couplerHead);
    }

    // 2. DUAL ARTICULATED RAIL BOGIES & 8 FLANGED STEEL WHEELS
    const wheelGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5],
        [L.rFlange, -L.wheelW * 0.5],
        [L.rFlange, -L.wheelW * 0.28],
        [L.rWheel, -L.wheelW * 0.24],
        [L.rWheel, L.wheelW * 0.5],
        [L.rWheel * 0.72, L.wheelW * 0.5],
        [L.rWheel * 0.68, L.wheelW * 0.28],
        [L.rWheel * 0.34, L.wheelW * 0.28],
        [L.rWheel * 0.30, L.wheelW * 0.52],
        [0, L.wheelW * 0.52]
    ], lodSeg(16, 10));
    wheelGeo.rotateZ(-Math.PI * 0.5);

    const rSpring = 0.082 * S;
    const springGeo = makeLatheProfile([
        [0, -0.11 * S], [rSpring, -0.11 * S], [rSpring * 0.85, -0.07 * S],
        [rSpring, -0.03 * S], [rSpring * 0.85, 0.01 * S], [rSpring, 0.05 * S],
        [rSpring * 0.85, 0.09 * S], [rSpring, 0.11 * S], [0, 0.11 * S]
    ], lodSeg(10, 8));

    for (const [bTag, bogieZ] of [['f', L.frontBogieZ], ['r', L.rearBogieZ]]) {
        const bogiePivot = markNamedPart(mountPivotAtLocal(`bogie_${bTag}_pivot`, chassisPivot, [0, L.rWheel, bogieZ], {
            role: 'rail_bogie', axes: ['y'], limitsDeg: { y: [-12, 12] }
        }));
        const bolster = makeMesh(`bogie_${bTag}_bolster`, bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 2.15, 0.18 * S, 0.42 * S, 0.02 * S, 2, 2.5)), matDarkSteel);
        bolster.position.set(0, 0.16 * S, 0);
        bogiePivot.add(bolster);
        makeStrutBetween(`bogie_${bTag}_kingpin`, [0, 0.12 * S, 0], [0, L.underBotY - L.rWheel + 0.06 * S, 0], 0.11 * S, matDarkSteel, { parent: bogiePivot });

        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const sideBeam = makeMesh(`bogie_${bTag}_beam_${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.18 * S, L.bogieAxleSpan * 2.35, 0.02 * S, 2, 2.5)), matDarkSteel);
            sideBeam.position.set(sgn * (L.trackHalfW + 0.16 * S), 0.06 * S, 0);
            const spring = makeMesh(`bogie_${bTag}_spring_${sTag}`, springGeo, matBrass);
            spring.position.set(sgn * (L.trackHalfW + 0.16 * S), 0.21 * S, 0);
            bogiePivot.add(sideBeam, spring);
        }

        const shoe = makeMesh(`third_rail_shoe_${bTag}`, makeRoundedBox(0.18 * S, 0.06 * S, 0.34 * S, 0.012 * S, 1, 2.5), matTrim);
        shoe.position.set(L.trackHalfW + 0.28 * S, -0.06 * S, 0);
        bogiePivot.add(shoe);

        for (const [aIdx, aZ] of [L.bogieAxleSpan, -L.bogieAxleSpan].entries()) {
            const axleSuffix = aIdx === 0 ? '' : '2';
            makeStrutBetween(`bogie_${bTag}_axle_${aIdx + 1}`, [-L.trackHalfW - 0.14 * S, 0, aZ], [L.trackHalfW + 0.14 * S, 0, aZ], 0.052 * S, matDarkSteel, { parent: bogiePivot });
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const wPivot = mountPivotAtLocal(`wheel_${bTag}${side}${axleSuffix}_pivot`, bogiePivot, [sgn * L.trackHalfW, 0, aZ], {
                    role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
                });
                const wMesh = makeMesh(`rail_wheel_${bTag}${side}${axleSuffix}`, wheelGeo, matWheel);
                if (sgn < 0) wMesh.rotation.y = Math.PI;
                wPivot.add(wMesh);
            }
        }
    }
    wheelGeo.dispose();
    springGeo.dispose();

    // 3. BODY SIDE WALLS, STRUCTURAL PILLARS, CANTRAIL & CAMBERED ROOF
    const lowerWallH = L.beltY - L.floorY;
    const winH = L.doorTopY - L.beltY;
    const headerH = L.roofY - L.doorTopY;
    const frontSegLen = L.cabFrontZ - L.doorHalfW;
    const rearSegLen = Math.abs(L.rearWallZ) - L.doorHalfW;
    const frontSegCenterZ = L.doorHalfW + frontSegLen * 0.5;
    const rearSegCenterZ = -L.doorHalfW - rearSegLen * 0.5;

    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const wallX = sgn * (L.halfW - L.wallT * 0.5);

        // Lower body skirt walls flanking the open central double-door vestibule
        const lowFwd = makeMesh(`side_lower_fwd_${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, lowerWallH, frontSegLen, 0.018 * S, 2, 2.5)), matBody);
        lowFwd.position.set(wallX, L.floorY + lowerWallH * 0.5, frontSegCenterZ);
        const lowAft = makeMesh(`side_lower_aft_${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, lowerWallH, rearSegLen, 0.018 * S, 2, 2.5)), matBody);
        lowAft.position.set(wallX, L.floorY + lowerWallH * 0.5, rearSegCenterZ);

        // Proud colored metro livery accent stripe (stepped +0.010*S outward to prevent Z-fighting)
        const stripeFwd = makeMesh(`side_stripe_fwd_${sTag}`, makeRoundedBox(0.022 * S, 0.16 * S, frontSegLen - 0.08 * S, 0.006 * S, 1, 2.6), matStripe);
        stripeFwd.position.set(sgn * (L.halfW + 0.006 * S), L.beltY - 0.16 * S, frontSegCenterZ);
        const stripeAft = makeMesh(`side_stripe_aft_${sTag}`, makeRoundedBox(0.022 * S, 0.16 * S, rearSegLen - 0.08 * S, 0.006 * S, 1, 2.6), matStripe);
        stripeAft.position.set(sgn * (L.halfW + 0.006 * S), L.beltY - 0.16 * S, rearSegCenterZ);

        // Upper cantrail header running full length above doors & windows
        const header = makeMesh(`side_cantrail_${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, headerH, L.len - 0.24 * S, 0.018 * S, 2, 2.5)), matBody);
        header.position.set(wallX, L.doorTopY + headerH * 0.5, 0);

        // Door threshold step & overhead slide track
        const threshold = makeMesh(`door_threshold_${sTag}`, makeRoundedBox(0.14 * S, 0.036 * S, L.doorGapW + 0.06 * S, 0.008 * S, 1, 2.5), matSteel);
        threshold.position.set(sgn * (L.halfW - 0.02 * S), L.floorY + 0.018 * S, 0);
        const doorTrack = makeMesh(`door_track_${sTag}`, makeRoundedBox(0.045 * S, 0.045 * S, L.doorGapW + L.doorSlideMax * 2 + 0.12 * S, 0.008 * S, 1, 2.5), matDarkSteel);
        doorTrack.position.set(sgn * (L.halfW + 0.022 * S), L.doorTopY + 0.03 * S, 0);

        chassisPivot.add(lowFwd, lowAft, stripeFwd, stripeAft, header, threshold, doorTrack);

        // Window pillars & panoramic side windows (2 large glazed bays per side)
        const pillarZs = [L.cabFrontZ - 0.10 * S, L.doorHalfW + 0.10 * S, -L.doorHalfW - 0.10 * S, L.rearWallZ + 0.10 * S];
        for (const [pIdx, pZ] of pillarZs.entries()) {
            const pillar = makeMesh(`side_pillar_${sTag}_${pIdx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, winH + 0.04 * S, 0.22 * S, 0.016 * S, 2, 2.5)), matBody);
            pillar.position.set(wallX, L.beltY + winH * 0.5, pZ);
            chassisPivot.add(pillar);
        }

        const winBays = [
            ['fwd', L.doorHalfW + 0.21 * S, L.cabFrontZ - 0.21 * S],
            ['aft', L.rearWallZ + 0.21 * S, -L.doorHalfW - 0.21 * S]
        ];
        for (const [wTag, z0, z1] of winBays) {
            const wLen = Math.max(0.6 * S, z1 - z0);
            const wMidZ = (z0 + z1) * 0.5;
            const winFrame = makeMesh(`side_win_frame_${sTag}_${wTag}`, makeRecessedPanel(L.wallT + 0.018 * S, winH - 0.04 * S, wLen, 0.042 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
            winFrame.position.set(wallX, L.beltY + winH * 0.5, wMidZ);
            const winGlass = makeMesh(`side_win_glass_${sTag}_${wTag}`, makeRoundedBox(0.018 * S, winH - 0.12 * S, wLen - 0.08 * S, 0.004 * S, 1, 2.5), matGlass, false);
            winGlass.position.set(wallX, L.beltY + winH * 0.5, wMidZ);
            winGlass.userData.aoOccluder = false;
            chassisPivot.add(winFrame, winGlass);
        }

        // Mount 512px side livery decal on the aft lower flank
        mountSurfaceDecal(`decal_livery_${sTag}`, lowAft, matSideLivery, [Math.min(1.55 * S, rearSegLen * 0.84), 0.36 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.016 * S, offsetUV: [0, -0.06 * S], parent: chassisPivot
        });
    }

    // 4. ARTICULATED DOUBLE-LEAF SLIDING METRO DOORS (prismatic_slide along Z)
    const doorH = L.doorTopY - L.floorY - 0.04 * S;
    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        for (const [leafTag, zDir] of [['fwd', 1], ['aft', -1]]) {
            const restZ = zDir * (L.doorHalfW * 0.5);
            const limitsZ = zDir > 0 ? [0, L.doorSlideMax] : [-L.doorSlideMax, 0];
            const dPivot = markNamedPart(mountPivotAtLocal(`door_${sTag}_${leafTag}_pivot`, chassisPivot, [sgn * (L.halfW + 0.016 * S), L.floorY + 0.03 * S, restZ], {
                role: 'door_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: limitsZ }, defaultOpenRatio: openAmount
            }));
            const dOffset = makeOffsetGroup(dPivot, `door_${sTag}_${leafTag}_offset`, { rot: [0, 0, 0], pos: [0, 0, zDir * L.doorSlideOffset] });

            const leafLowH = lowerWallH - 0.04 * S;
            const leafLow = makeMesh(`door_panel_low_${sTag}_${leafTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, leafLowH, L.doorLeafW - 0.02 * S, 0.012 * S, 2, 2.5)), matSteel);
            leafLow.position.set(0, leafLowH * 0.5, 0);
            const leafStripe = makeMesh(`door_stripe_${sTag}_${leafTag}`, makeRoundedBox(0.018 * S, 0.16 * S, L.doorLeafW - 0.04 * S, 0.004 * S, 1, 2.5), matStripe);
            leafStripe.position.set(sgn * 0.026 * S, leafLowH - 0.14 * S, 0);

            const leafTopH = doorH - leafLowH;
            const leafFrame = makeMesh(`door_win_frame_${sTag}_${leafTag}`, makeRecessedPanel(0.062 * S, leafTopH, L.doorLeafW - 0.02 * S, 0.065 * S, 0.024 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matSteel);
            leafFrame.position.set(0, leafLowH + leafTopH * 0.5, 0);
            const leafGlass = makeMesh(`door_win_glass_${sTag}_${leafTag}`, makeRoundedBox(0.016 * S, leafTopH - 0.14 * S, L.doorLeafW - 0.15 * S, 0.004 * S, 1, 2.5), matGlass, false);
            leafGlass.position.set(0, leafLowH + leafTopH * 0.5, 0);
            leafGlass.userData.aoOccluder = false;

            const rubberEdge = makeMesh(`door_seal_${sTag}_${leafTag}`, makeRoundedBox(0.050 * S, doorH - 0.02 * S, 0.032 * S, 0.008 * S, 1, 2.5), matTrim);
            rubberEdge.position.set(0, doorH * 0.5, -zDir * (L.doorLeafW * 0.5 - 0.012 * S));

            dOffset.add(leafLow, leafStripe, leafFrame, leafGlass, rubberEdge);
        }
    }

    // 5. AERODYNAMIC FRONT CAB MASK (+Z), WINDSHIELD, LED DESTINATION SIGN & HEADLIGHTS
    const frontMaskLow = markNamedPart(makeMesh(
        'front_cab_lower_mask',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.02 * S, lowerWallH + 0.08 * S, 0.24 * S, 0.055 * S, 2, 2.3)),
        matBody
    ));
    frontMaskLow.position.set(0, L.floorY + lowerWallH * 0.5 - 0.02 * S, L.halfL - 0.06 * S);

    const frontStripe = makeMesh('front_livery_band', makeRoundedBox(L.bodyW + 0.012 * S, 0.16 * S, 0.06 * S, 0.012 * S, 1, 2.5), matStripe);
    frontStripe.position.set(0, L.beltY - 0.16 * S, L.halfL + 0.042 * S);

    const frontHeader = makeMesh('front_cab_header', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.04 * S, headerH + 0.06 * S, 0.24 * S, 0.048 * S, 2, 2.3)), matBody);
    frontHeader.position.set(0, L.doorTopY + headerH * 0.5, L.halfL - 0.08 * S);

    const destBezel = makeMesh('front_dest_bezel', makeRecessedPanel(1.32 * S, 0.26 * S, 0.08 * S, 0.026 * S, 0.036 * S, 0.008 * S), matTrim);
    destBezel.position.set(0, L.doorTopY + headerH * 0.48, L.halfL + 0.028 * S);
    chassisPivot.add(frontMaskLow, frontStripe, frontHeader, destBezel);
    mountSurfaceDecal('decal_front_dest', destBezel, matDestSign, [1.22 * S, 0.21 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: chassisPivot
    });

    // Panoramic cab windshield + asymmetric wiper blade
    const cabWindFrame = makeMesh('front_windshield_frame', makeRecessedPanel(L.bodyW - 0.22 * S, winH + 0.02 * S, 0.12 * S, 0.075 * S, 0.045 * S, 0.014 * S), matTrim);
    cabWindFrame.position.set(0, L.beltY + winH * 0.5, L.halfL - 0.04 * S);
    cabWindFrame.rotation.x = -0.10;
    const cabGlass = makeMesh('front_windshield_glass', makeRoundedBox(L.bodyW - 0.36 * S, winH - 0.12 * S, 0.024 * S, 0.008 * S, 1, 2.5), matGlass, false);
    cabGlass.position.set(0, L.beltY + winH * 0.5, L.halfL - 0.02 * S);
    cabGlass.rotation.x = -0.10;
    cabGlass.userData.aoOccluder = false;
    chassisPivot.add(cabWindFrame, cabGlass);

    // Asymmetric windshield wiper (hero focal detail)
    makeStrutBetween('cab_wiper_arm', [0.18 * S, L.beltY + 0.04 * S, L.halfL + 0.04 * S], [0.56 * S, L.beltY + 0.44 * S, L.halfL + 0.01 * S], 0.012 * S, matTrim, { parent: chassisPivot });
    const wiperBlade = makeMesh('cab_wiper_blade', makeRoundedBox(0.022 * S, 0.42 * S, 0.018 * S, 0.004 * S, 1, 2.5), matTrim);
    wiperBlade.position.set(0.56 * S, L.beltY + 0.44 * S, L.halfL + 0.012 * S);
    wiperBlade.rotation.z = -0.22;
    chassisPivot.add(wiperBlade);

    // Dual headlights + upper red/accent marker pods
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.18 * S, 0.08 * S, 0.024 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, L.floorY + 0.24 * S, L.halfL + 0.036 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.11 * S, 0.026 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.72 * S, L.floorY + 0.24 * S, L.halfL + 0.068 * S);
        const marker = makeMesh(`front_marker_${tag}`, makeRoundedBox(0.14 * S, 0.06 * S, 0.03 * S, 0.008 * S, 1, 2.6), matLedAccent, false);
        marker.position.set(sgn * 0.86 * S, L.doorTopY + headerH * 0.48, L.halfL + 0.045 * S);
        chassisPivot.add(hlBezel, hlLens, marker);
    }

    // 6. REAR INTER-CAR GANGWAY (-Z): BELLOWS, BULKHEAD DOOR, TAILLIGHTS & ASYMMETRIC LADDER
    const rearWall = makeMesh('rear_end_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.04 * S, L.roofY - L.floorY, 0.18 * S, 0.035 * S, 2, 2.4)), matBody);
    rearWall.position.set(0, L.floorY + (L.roofY - L.floorY) * 0.5, -L.halfL + 0.06 * S);
    chassisPivot.add(rearWall);

    // Stepped rubber accordion gangway bellows (zero Z-fighting via stepped widths/heights)
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`gangway_bellow_${i + 1}`, makeRoundedBox((1.12 - i * 0.03) * S, (1.76 - i * 0.03) * S, 0.075 * S, 0.022 * S, 2, 2.5), matTrim);
        rib.position.set(0, L.floorY + 0.92 * S, -L.halfL - 0.04 * S - i * 0.088 * S);
        chassisPivot.add(rib);
    }
    const rearDoor = makeMesh('rear_gangway_door', makeRecessedPanel(0.84 * S, 1.56 * S, 0.07 * S, 0.048 * S, 0.028 * S, 0.008 * S, { upAxis: '-z' }), matSteel);
    rearDoor.position.set(0, L.floorY + 0.88 * S, -L.halfL - 0.25 * S);
    const rearDoorGlass = makeMesh('rear_door_porthole', makeRoundedBox(0.42 * S, 0.56 * S, 0.02 * S, 0.010 * S, 1, 2.5), matGlass, false);
    rearDoorGlass.position.set(0, L.floorY + 1.24 * S, -L.halfL - 0.275 * S);
    chassisPivot.add(rearDoor, rearDoorGlass);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.028 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * 0.82 * S, L.beltY - 0.14 * S, -L.halfL - 0.032 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.085 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.82 * S, L.beltY - 0.14 * S, -L.halfL - 0.056 * S);
        chassisPivot.add(tlBezel, tlLens);
    }

    // Asymmetric rear rooftop access ladder (left rear flank)
    const ladderX0 = 0.66 * S;
    const ladderX1 = 0.96 * S;
    const ladderZ = -L.halfL - 0.09 * S;
    makeStrutBetween('rear_ladder_rail_l', [ladderX1, L.floorY + 0.12 * S, ladderZ], [ladderX1, L.roofY - 0.08 * S, ladderZ], 0.018 * S, matSteel, { parent: chassisPivot });
    makeStrutBetween('rear_ladder_rail_r', [ladderX0, L.floorY + 0.12 * S, ladderZ], [ladderX0, L.roofY - 0.08 * S, ladderZ], 0.018 * S, matSteel, { parent: chassisPivot });
    for (let r = 0; r < 5; r++) {
        const ry = L.floorY + (0.28 + r * 0.36) * S;
        makeStrutBetween(`rear_ladder_rung_${r + 1}`, [ladderX0, ry, ladderZ], [ladderX1, ry, ladderZ], 0.013 * S, matSteel, { parent: chassisPivot });
    }

    // 7. INTERIOR CABIN: LONGITUDINAL BENCHES, STANCHION POLES, CAB CONSOLE & LIGHTING
    const benchLen = Math.min(2.1 * S, rearSegLen - 0.28 * S);
    const benchZ = rearSegCenterZ;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const seatBase = makeMesh(`interior_bench_seat_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.12 * S, benchLen, 0.024 * S, 2, 2.4)), matSeat);
        seatBase.position.set(sgn * (L.halfW - 0.32 * S), L.floorY + 0.42 * S, benchZ);
        seatBase.userData.aoOccluder = false;
        const seatBack = makeMesh(`interior_bench_back_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.44 * S, benchLen, 0.022 * S, 2, 2.4)), matSeat);
        seatBack.position.set(sgn * (L.halfW - 0.17 * S), L.floorY + 0.68 * S, benchZ);
        seatBack.userData.aoOccluder = false;
        const seatPlinth = makeMesh(`interior_bench_plinth_${tag}`, makeRoundedBox(0.36 * S, 0.36 * S, benchLen - 0.08 * S, 0.014 * S, 1, 2.5), matInterior);
        seatPlinth.position.set(sgn * (L.halfW - 0.30 * S), L.floorY + 0.20 * S, benchZ);
        seatPlinth.userData.aoOccluder = false;
        chassisPivot.add(seatBase, seatBack, seatPlinth);

        // Overhead grab handrail
        makeStrutBetween(`grab_rail_${tag}`, [sgn * 0.54 * S, L.doorTopY - 0.08 * S, -L.halfL + 0.52 * S], [sgn * 0.54 * S, L.doorTopY - 0.08 * S, L.cabWallZ - 0.16 * S], 0.018 * S, matSteel, { parent: chassisPivot });
    }

    // Vertical stainless steel stanchion poles flanking boarding vestibule
    for (const [pIdx, px, pz] of [[1, 0.54 * S, L.doorHalfW + 0.08 * S], [2, -0.54 * S, L.doorHalfW + 0.08 * S], [3, 0.54 * S, -L.doorHalfW - 0.08 * S], [4, -0.54 * S, -L.doorHalfW - 0.08 * S]]) {
        makeStrutBetween(`stanchion_pole_${pIdx}`, [px, L.floorY, pz], [px, L.roofY - 0.08 * S, pz], 0.022 * S, matSteel, { parent: chassisPivot });
    }

    // Driver cab bulkhead & console
    const cabConsole = makeMesh('driver_cab_console', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.34 * S, 0.62 * S, 0.46 * S, 0.026 * S, 2, 2.4)), matTrim);
    cabConsole.position.set(0, L.floorY + 0.34 * S, L.halfL - 0.46 * S);
    cabConsole.userData.aoOccluder = false;
    const driverSeat = makeMesh('driver_seat_mesh', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.58 * S, 0.42 * S, 0.036 * S, 2, 2.4)), matSeat);
    driverSeat.position.set(0.38 * S, L.floorY + 0.36 * S, L.halfL - 0.98 * S);
    driverSeat.userData.aoOccluder = false;
    const throttleLever = makeMesh('cab_throttle_lever', makeRoundedBox(0.06 * S, 0.16 * S, 0.05 * S, 0.012 * S, 1, 2.5), matBrass);
    throttleLever.position.set(0.18 * S, L.floorY + 0.72 * S, L.halfL - 0.52 * S);
    throttleLever.rotation.x = 0.24;
    chassisPivot.add(cabConsole, driverSeat, throttleLever);
    mountSurfaceDecal('decal_cab_hud', cabConsole, matCabHud, [0.56 * S, 0.28 * S], {
        face: '+y', surfaceOffset: 0.008 * S, offsetUV: [0.34 * S, 0.02 * S], parent: chassisPivot
    });

    // Localized interior ceiling LED light strip (visible through windows & open doors at night)
    const ceilingLight = makeMesh('cabin_ceiling_light_strip', makeRoundedBox(0.24 * S, 0.035 * S, L.len * 0.72, 0.008 * S, 1, 2.6), matCabinLight, false);
    ceilingLight.position.set(0, L.roofY - 0.055 * S, -0.18 * S);
    chassisPivot.add(ceilingLight);

    // 8. CAMBERED ROOF CROWN, TWIN HVAC PODS, ANTENNA & OPTIONAL PANTOGRAPH
    const roofProfile = [
        [-L.halfW + 0.04 * S, 0],
        [-L.halfW + 0.22 * S, 0.18 * S],
        [0, 0.24 * S],
        [L.halfW - 0.22 * S, 0.18 * S],
        [L.halfW - 0.04 * S, 0]
    ];
    const roofGeo = makeBeveledExtrude(roofProfile, L.len - 0.16 * S, 0.032 * S, { axis: 'z', cornerRadius: 0.04 * S });
    const roofCrown = markNamedPart(makeMesh('subway_roof_crown', roofGeo, matRoof));
    roofCrown.position.set(0, L.roofY - 0.02 * S, 0);
    chassisPivot.add(roofCrown);
    roofGeo.dispose();

    // Twin HVAC rooftop condenser pods with upward recessed louver grilles
    const hvacZs = [L.len * 0.24, -L.len * 0.24];
    for (const [hIdx, hz] of hvacZs.entries()) {
        const hvac = makeMesh(`roof_hvac_${hIdx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(1.48 * S, 0.24 * S, 1.46 * S, 0.045 * S, 2, 2.4)), matBody);
        hvac.position.set(0, L.roofY + 0.26 * S, hz);
        const grille = makeMesh(`roof_hvac_grille_${hIdx + 1}`, makeRecessedPanel(1.16 * S, 0.05 * S, 1.08 * S, 0.04 * S, 0.026 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
        grille.position.set(0, L.roofY + 0.375 * S, hz);
        chassisPivot.add(hvac, grille);
    }

    // Asymmetric rooftop radio fin antenna & high-voltage conduit bus
    const conduit = makeMesh('roof_hv_conduit', makeRoundedBox(0.08 * S, 0.05 * S, L.len * 0.72, 0.012 * S, 1, 2.5), matDarkSteel);
    conduit.position.set(-0.66 * S, L.roofY + 0.18 * S, 0);
    const roofAntenna = makeMesh('roof_radio_antenna', bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.24 * S, 0.28 * S, 0.012 * S, 2, 2.4, 0.45)), matTrim);
    roofAntenna.position.set(0.36 * S, L.roofY + 0.32 * S, L.halfL - 0.62 * S);
    chassisPivot.add(conduit, roofAntenna);

    // Optional Roof Pantograph (structure knob: hasPantograph)
    if (L.hasPantograph) {
        const pantoPivot = markNamedPart(mountPivotAtLocal('pantograph_pivot', chassisPivot, [0, L.roofY + 0.22 * S, 0], {
            role: 'pantograph_lift', axes: ['x'], limitsDeg: { x: [-18, 12] }
        }));
        const pBase = makeMesh('pantograph_base_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.06 * S, 0.92 * S, 0.014 * S, 2, 2.5)), matDarkSteel);
        pBase.position.set(0, 0.07 * S, 0);
        pantoPivot.add(pBase);

        const rIns = 0.046 * S;
        const insGeo = makeLatheProfile([
            [0, 0], [rIns, 0], [rIns * 0.72, 0.025 * S], [rIns, 0.05 * S],
            [rIns * 0.72, 0.075 * S], [rIns * 0.9, 0.095 * S], [0, 0.095 * S]
        ], lodSeg(10, 8));
        for (const sx of [-0.38 * S, 0.38 * S]) {
            for (const sz of [-0.36 * S, 0.36 * S]) {
                const ins = makeMesh(`panto_insulator_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'r'}`, insGeo, matInterior);
                ins.position.set(sx, -0.01 * S, sz);
                pantoPivot.add(ins);
            }
        }
        insGeo.dispose();

        // Articulated diamond scissor arms + dual carbon collector bow
        const elbowZ = -0.52 * S;
        const elbowY = 0.48 * S;
        const headY = 0.86 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`panto_lower_arm_${tag}`, [sgn * 0.28 * S, 0.09 * S, 0.14 * S], [sgn * 0.24 * S, elbowY, elbowZ], 0.024 * S, matStripe, { parent: pantoPivot });
            makeStrutBetween(`panto_upper_arm_${tag}`, [sgn * 0.24 * S, elbowY, elbowZ], [sgn * 0.26 * S, headY, 0.04 * S], 0.020 * S, matSteel, { parent: pantoPivot });
        }
        makeStrutBetween('panto_elbow_bar', [-0.26 * S, elbowY, elbowZ], [0.26 * S, elbowY, elbowZ], 0.022 * S, matDarkSteel, { parent: pantoPivot });
        for (const [bIdx, bOffZ] of [-0.10 * S, 0.14 * S].entries()) {
            const pan = makeMesh(`panto_collector_strip_${bIdx + 1}`, makeRoundedBox(1.24 * S, 0.036 * S, 0.065 * S, 0.010 * S, 1, 2.5), matBrass);
            pan.position.set(0, headY + 0.02 * S, bOffZ);
            pantoPivot.add(pan);
        }
    }

    // 9. SOCKETS (Driver + 6 Passenger Bench Seats) & COLLIDER
    addSocket('driver_seat', chassisPivot, [0.38 * S, L.floorY + 0.44 * S, L.halfL - 0.94 * S], [0, 0, 0], { accepts: ['character_driver'] });
    const seatZs = [benchZ - 0.62 * S, benchZ, benchZ + 0.62 * S];
    let seatNum = 1;
    for (const sgn of [1, -1]) {
        const faceYaw = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        for (const sz of seatZs) {
            addSocket(`passenger_seat_${seatNum++}`, chassisPivot, [sgn * (L.halfW - 0.36 * S), L.floorY + 0.48 * S, sz], [0, faceYaw, 0], { accepts: ['character_rider'] });
        }
    }

    addAutoCollider(chassisPivot, { name: 'col_subway_car_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontBogieZ - L.rearBogieZ).toFixed(4))
        }
    });
}