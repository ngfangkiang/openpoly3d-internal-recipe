// Asset: railway_diesel_engine | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized-hero diesel-electric road-switcher locomotive (16A_wheeled_aircraft)
// Rig: chassis_pivot -> steer_f/r_pivot -> wheel_*_pivot, door_l/r_pivot, fan_1/2_pivot

export const meta = {
    id: 'railway_diesel_engine',
    name: 'Railway Diesel Engine',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'rail_locomotive'],
    sceneTags: ['vehicle', 'train', 'locomotive', 'diesel', 'railway', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'freight_crimson', options: ['freight_crimson', 'express_cobalt', 'industrial_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 8.0, min: 7.2, max: 8.8, step: 0.4 },
        bogieAxles: { type: 'number', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Freight Crimson Bo-Bo', values: { colorway: 'freight_crimson', accentColor: '', chassisLength: 8.0, bogieAxles: 2, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Yard Switcher', values: { colorway: 'industrial_ochre', accentColor: '', chassisLength: 7.2, bogieAxles: 2, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Haul Co-Co Open', values: { colorway: 'freight_crimson', accentColor: '', chassisLength: 8.8, bogieAxles: 3, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Express Run', values: { colorway: 'express_cobalt', accentColor: '#00E5FF', chassisLength: 8.4, bogieAxles: 2, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Cobalt Open', values: { colorway: 'express_cobalt', accentColor: '#FF9E2C', chassisLength: 8.4, bogieAxles: 3, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['railway_straight_track', 'railway_freight_boxcar', 'railway_level_crossing', 'railway_station_platform'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['freight_crimson', 'express_cobalt', 'industrial_ochre'], 'freight_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 7.2, 8.8, 8.0);
    const bogieAxles = clampInt(options.bogieAxles, 2, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, bogieAxles, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        freight_crimson: { body: '#C93B4B', stripe: '#F4C948', trim: '#2A3038', roof: '#444B56', brass: '#D4A24C', light: '#FFE599', unitNo: 'RD-4082', code: 'FREIGHT' },
        express_cobalt: { body: '#2B5EA8', stripe: '#EEF5FB', trim: '#232830', roof: '#3B4452', brass: '#C8D2DC', light: '#99F0FF', unitNo: 'EX-7720', code: 'EXPRESS' },
        industrial_ochre: { body: '#D98E2B', stripe: '#252A32', trim: '#2E333B', roof: '#464C54', brass: '#D4A24C', light: '#FFBE55', unitNo: 'YD-1094', code: 'WORKS' }
    };
    const pal = PALETTES[colorway] || PALETTES.freight_crimson;
    const lightHex = resolveHex(accentColor, pal.light);
    const stripeHex = resolveHex(accentColor, pal.stripe);

    const isHeavyHaul = bogieAxles >= 3;
    const length = chassisLength * S;
    const halfL = length * 0.5;
    const frameW = 2.46 * S;
    const rWheel = 0.42 * S;
    const wheelW = 0.14 * S;
    const trackHalfW = 0.72 * S;
    const deckY = rWheel * 2 + 0.14 * S;
    const deckH = 0.24 * S;
    const deckTopY = deckY + deckH;
    const cabW = 2.30 * S;
    const cabL = 1.76 * S;
    const cabFrontZ = halfL - 1.56 * S;
    const cabRearZ = cabFrontZ - cabL;
    const cabBotY = deckTopY;
    const cabTopY = deckTopY + 1.92 * S;
    const noseL = 1.08 * S;
    const noseW = 1.74 * S;
    const noseH = 1.12 * S;
    const hoodW = 1.66 * S;
    const hoodH = 1.68 * S;
    const hoodFrontZ = cabRearZ + 0.04 * S;
    const hoodRearZ = -halfL + 0.56 * S;
    const hoodL = hoodFrontZ - hoodRearZ;
    const frontBogieZ = halfL * 0.54;
    const rearBogieZ = -halfL * 0.54;
    const axleSpacing = (isHeavyHaul ? 0.96 : 1.12) * S;

    const L = strictLayout({
        S, length, halfL, frameW, rWheel, wheelW, trackHalfW,
        deckY, deckH, deckTopY,
        cabW, cabL, cabFrontZ, cabRearZ, cabBotY, cabTopY,
        noseL, noseW, noseH,
        hoodW, hoodH, hoodFrontZ, hoodRearZ, hoodL,
        frontBogieZ, rearBogieZ, axleSpacing,
        bogieAxles, isHeavyHaul,
        rTank: 0.21 * S, rFan: 0.44 * S, rHorn: 0.048 * S, rBeacon: 0.075 * S
    });

    const matBody = makeMat('mat_loco_body', 'primary_surface', { color: pal.body, roughness: 0.34, metalness: 0.18, hdrClearcoat: 0.55, microKind: 'panel_lines' });
    const matStripe = makeMat('mat_loco_stripe', 'cloth_accent', { color: stripeHex, roughness: 0.38, metalness: 0.12 });
    const matRoof = makeMat('mat_loco_roof', 'secondary_trim', { color: pal.roof, roughness: 0.58, metalness: 0.24, microKind: 'panel_lines' });
    const matDarkIron = makeMat('mat_loco_iron', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.28, microKind: 'metal' });
    const matBogie = makeMat('mat_loco_bogie', 'secondary_trim', { color: '#242930', roughness: 0.76, metalness: 0.24, microKind: 'metal' });
    const matSteel = makeMat('mat_loco_steel', 'metal_hardware', { color: '#A8B4C0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_loco_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matWheelTread = makeMat('mat_loco_wheel_tread', 'metal_hardware', { color: '#9BA6B2', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matWheelWeb = makeMat('mat_loco_wheel_web', 'secondary_trim', { color: '#383F48', roughness: 0.62, metalness: 0.34, aoAxis: 'radial_x' });
    const matInterior = makeMat('mat_loco_interior', 'secondary_trim', { color: '#333A44', roughness: 0.78, metalness: 0.06, microKind: 'leather' });
    const matGlass = makeMat('mat_loco_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_loco_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_loco_beacon', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.30, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matMarkerRed = makeMat('mat_loco_marker_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matSideLivery = makeCanvasDecal('mat_loco_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = stripeHex;
        ctx.fillRect(0, h * 0.54, w, h * 0.22);
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(0, h * 0.76, w, h * 0.06);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `900 ${Math.round(h * 0.30)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.unitNo, w * 0.06, h * 0.30, w * 0.44);
        ctx.font = `700 ${Math.round(h * 0.22)}px sans-serif`;
        ctx.textAlign = 'right';
        ctx.fillText(pal.code, w * 0.94, h * 0.32, w * 0.40);
    }, { width: 512, height: 192, roughness: 0.40, metalness: 0.08 });

    const matFrontBadge = makeCanvasDecal('mat_loco_front_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = stripeHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.16);
        ctx.lineTo(w * 0.92, h * 0.16);
        ctx.lineTo(w * 0.80, h * 0.86);
        ctx.lineTo(w * 0.20, h * 0.86);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#1E232A';
        ctx.lineWidth = Math.max(4, h * 0.05);
        ctx.stroke();
        ctx.fillStyle = '#1E232A';
        ctx.font = `900 ${Math.round(h * 0.38)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.unitNo, w * 0.5, h * 0.50, w * 0.64);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.14 });

    const matDashScreen = makeCanvasDecal('mat_loco_dash_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D1824';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#254C6B';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        for (let i = 0; i < 3; i++) {
            const cx = w * (0.20 + i * 0.30);
            const cy = h * 0.52;
            const r = h * 0.28;
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fillStyle = '#14293D';
            ctx.fill();
            ctx.strokeStyle = lightHex;
            ctx.lineWidth = 5;
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + r * 0.65, cy - r * 0.45);
            ctx.strokeStyle = '#FF9E2C';
            ctx.lineWidth = 4;
            ctx.stroke();
        }
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('TRACTION OK  |  BRAKE 90 PSI', w * 0.5, h * 0.14, w * 0.86);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.freight_crimson;
        const lx = rHex(applied.accentColor, p.light);
        const sx = rHex(applied.accentColor, p.stripe);
        if (matByName.mat_loco_body) matByName.mat_loco_body.color.set(p.body);
        if (matByName.mat_loco_stripe) matByName.mat_loco_stripe.color.set(sx);
        if (matByName.mat_loco_roof) matByName.mat_loco_roof.color.set(p.roof);
        if (matByName.mat_loco_iron) matByName.mat_loco_iron.color.set(p.trim);
        if (matByName.mat_loco_brass) matByName.mat_loco_brass.color.set(p.brass);
        if (matByName.mat_loco_headlight) {
            matByName.mat_loco_headlight.color.set(lx);
            setDayEmissive(matByName.mat_loco_headlight, lx, 0.35);
            setNightEmissive(matByName.mat_loco_headlight, lx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 1. Primary Underframe, Walkways & Underbelly Fuel/Air Tanks
    const underframeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.deckH, L.length, 0.028 * S, 2, 2.5));
    const underframeMesh = markNamedPart(makeMesh('loco_underframe', underframeGeo, matDarkIron));
    underframeMesh.position.set(0, L.deckY + L.deckH * 0.5, 0);
    chassisPivot.add(underframeMesh);

    const sillStripeGeo = makeRoundedBox(L.frameW + 0.022 * S, 0.068 * S, L.length - 0.14 * S, 0.012 * S, 1, 2.6);
    const sillStripe = makeMesh('underframe_sill_stripe', sillStripeGeo, matStripe);
    sillStripe.position.set(0, L.deckY + L.deckH * 0.56, 0);
    chassisPivot.add(sillStripe);

    const fuelTankL = Math.max(1.55 * S, (L.frontBogieZ - L.rearBogieZ) - (L.isHeavyHaul ? 2.55 : 1.95) * S);
    const fuelTankGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.52 * S, fuelTankL, 0.06 * S, 2, 2.4));
    const fuelTank = markNamedPart(makeMesh('underbelly_fuel_tank', fuelTankGeo, matBogie));
    fuelTank.position.set(0, L.deckY - 0.25 * S, 0);
    chassisPivot.add(fuelTank);

    const airTankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.85, 0.02 * S], [L.rTank, 0.08 * S],
        [L.rTank, fuelTankL * 0.78], [L.rTank * 0.85, fuelTankL * 0.84], [0, fuelTankL * 0.86]
    ], lodSeg(12, 8));
    airTankGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tank = makeMesh(`air_reservoir_${sgn > 0 ? 'l' : 'r'}`, airTankGeo, matDarkIron);
        tank.position.set(sgn * 0.88 * S, L.deckY - 0.18 * S, -fuelTankL * 0.43);
        chassisPivot.add(tank);
    }
    airTankGeo.dispose();

    // 2. Front & Rear Pilot Decks, Snowplow Cowcatcher & AAR Couplers
    const pilotBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.94, 0.44 * S, 0.18 * S, 0.02 * S, 2, 2.4));
    for (const [tag, sgn] of [['front', 1], ['rear', -1]]) {
        const pilot = makeMesh(`pilot_plate_${tag}`, pilotBlockGeo, matDarkIron);
        pilot.position.set(0, L.deckY - 0.18 * S, sgn * (L.halfL - 0.10 * S));
        chassisPivot.add(pilot);

        const couplerShank = makeMesh(`coupler_shank_${tag}`, makeRoundedBox(0.24 * S, 0.18 * S, 0.34 * S, 0.02 * S, 1, 2.5), matBogie);
        couplerShank.position.set(0, L.deckY - 0.14 * S, sgn * (L.halfL + 0.10 * S));
        const couplerHead = makeMesh(`coupler_knuckle_${tag}`, makeRoundedBox(0.32 * S, 0.24 * S, 0.22 * S, 0.03 * S, 2, 2.4), matSteel);
        couplerHead.position.set(0, L.deckY - 0.14 * S, sgn * (L.halfL + 0.28 * S));
        chassisPivot.add(couplerShank, couplerHead);

        const hoseGeo = makeTaperedTube([
            [sgn * 0.34 * S, L.deckY - 0.16 * S, sgn * (L.halfL - 0.02 * S)],
            [sgn * 0.36 * S, L.deckY - 0.42 * S, sgn * (L.halfL + 0.10 * S)],
            [sgn * 0.22 * S, L.deckY - 0.48 * S, sgn * (L.halfL + 0.16 * S)]
        ], [0.024 * S, 0.022 * S, 0.028 * S], 8, 6);
        chassisPivot.add(makeMesh(`brake_hose_${tag}`, hoseGeo, matBogie));
    }
    pilotBlockGeo.dispose();

    const plowPts = [
        [-L.frameW * 0.46, 0], [0, 0.42 * S], [L.frameW * 0.46, 0],
        [L.frameW * 0.42, -0.14 * S], [0, 0.20 * S], [-L.frameW * 0.42, -0.14 * S]
    ];
    const plowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plowPts, 0.42 * S, 0.02 * S, { axis: 'y', bevelSegments: 2 }));
    const snowplow = markNamedPart(makeMesh('front_snowplow', plowGeo, L.isHeavyHaul ? matStripe : matDarkIron));
    snowplow.position.set(0, L.deckY - 0.34 * S, L.halfL - 0.04 * S);
    chassisPivot.add(snowplow);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const step = makeMesh(`boarding_step_f${tag}`, makeRoundedBox(0.32 * S, 0.46 * S, 0.22 * S, 0.014 * S, 1, 2.6), matDarkIron);
        step.position.set(sgn * (L.frameW * 0.5 - 0.17 * S), L.deckY - 0.22 * S, L.halfL - 0.16 * S);
        const stepR = makeMesh(`boarding_step_r${tag}`, makeRoundedBox(0.32 * S, 0.46 * S, 0.22 * S, 0.014 * S, 1, 2.6), matDarkIron);
        stepR.position.set(sgn * (L.frameW * 0.5 - 0.17 * S), L.deckY - 0.22 * S, -L.halfL + 0.16 * S);
        chassisPivot.add(step, stepR);

        const ditchHousing = makeMesh(`ditch_light_housing_${tag}`, makeRoundedBox(0.18 * S, 0.16 * S, 0.14 * S, 0.02 * S, 1, 2.5), matDarkIron);
        ditchHousing.position.set(sgn * 0.68 * S, L.deckTopY + 0.10 * S, L.halfL - 0.12 * S);
        const ditchLens = makeMesh(`ditch_light_lens_${tag}`, makeRoundedBox(0.12 * S, 0.10 * S, 0.03 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        ditchLens.position.set(sgn * 0.68 * S, L.deckTopY + 0.10 * S, L.halfL - 0.04 * S);
        chassisPivot.add(ditchHousing, ditchLens);
    }

    // 3. Articulated Bogies & Flanged Steel Wheelsets (Zero Arch Clip, Radial-X AO)
    const wheelGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5],
        [L.rWheel * 0.24, -L.wheelW * 0.5],
        [L.rWheel * 0.26, -L.wheelW * 0.42],
        [L.rWheel * 0.84, -L.wheelW * 0.34],
        [L.rWheel * 0.96, -L.wheelW * 0.48],
        [L.rWheel * 1.07, -L.wheelW * 0.44],
        [L.rWheel * 1.07, -L.wheelW * 0.24],
        [L.rWheel, -L.wheelW * 0.18],
        [L.rWheel * 0.97, L.wheelW * 0.46],
        [L.rWheel * 0.84, L.wheelW * 0.46],
        [L.rWheel * 0.82, L.wheelW * 0.28],
        [L.rWheel * 0.30, L.wheelW * 0.34],
        [L.rWheel * 0.26, L.wheelW * 0.52],
        [0, L.wheelW * 0.52]
    ], lodSeg(18, 12));
    wheelGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, 0], [L.rWheel * 0.26, 0], [L.rWheel * 0.24, 0.07 * S], [0, 0.08 * S]
    ], 10);
    hubGeo.rotateZ(Math.PI * 0.5);

    const springGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0.01 * S], [0.078 * S, 0.05 * S], [0.098 * S, 0.09 * S],
        [0.078 * S, 0.13 * S], [0.098 * S, 0.17 * S], [0.078 * S, 0.21 * S], [0.095 * S, 0.25 * S], [0, 0.26 * S]
    ], 10);

    const bogieFrameL = (L.bogieAxles - 1) * L.axleSpacing + 0.72 * S;
    const sideFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.28 * S, bogieFrameL, 0.022 * S, 2, 2.5));
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 2 + 0.44 * S, 0.22 * S, 0.36 * S, 0.022 * S, 2, 2.5));

    const axleOffsets = L.bogieAxles === 3 ? [-L.axleSpacing, 0, L.axleSpacing] : [-L.axleSpacing * 0.5, L.axleSpacing * 0.5];

    for (const [bTag, bZ] of [['f', L.frontBogieZ], ['r', L.rearBogieZ]]) {
        const bogiePivot = markNamedPart(mountPivotAtLocal(`steer_${bTag}_pivot`, chassisPivot, [0, L.rWheel, bZ], {
            role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-18, 18] }
        }));

        const bolster = makeMesh(`bogie_bolster_${bTag}`, bolsterGeo, matBogie);
        bolster.position.set(0, 0.24 * S, 0);
        bogiePivot.add(bolster);
        makeStrutBetween(`bogie_kingpin_${bTag}`, [0, 0.24 * S, 0], [0, L.deckY - L.rWheel + 0.06 * S, 0], 0.14 * S, matBogie, { parent: bogiePivot });

        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const sfX = sgn * (L.trackHalfW + 0.22 * S);
            const sideFrame = makeMesh(`bogie_frame_${bTag}${sTag}`, sideFrameGeo, matBogie);
            sideFrame.position.set(sfX, 0.06 * S, 0);
            bogiePivot.add(sideFrame);

            for (const spZ of [-0.22 * S, 0.22 * S]) {
                const spring = makeMesh(`bogie_spring_${bTag}${sTag}_${spZ > 0 ? 'f' : 'r'}`, springGeo, matSteel);
                spring.position.set(sfX, 0.14 * S, spZ);
                bogiePivot.add(spring);
            }
        }

        for (const [idx, zOff] of axleOffsets.entries()) {
            const aIdx = idx + 1;
            makeStrutBetween(`axle_shaft_${bTag}${aIdx}`, [-L.trackHalfW - 0.16 * S, 0, zOff], [L.trackHalfW + 0.16 * S, 0, zOff], 0.065 * S, matDarkIron, { parent: bogiePivot });

            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const wPivot = mountPivotAtLocal(`wheel_${bTag}${aIdx}${side}_pivot`, bogiePivot, [sgn * L.trackHalfW, 0, zOff], {
                    role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
                });
                const wMesh = makeMesh(`rail_wheel_${bTag}${aIdx}${side}`, wheelGeo, matWheelTread);
                if (side === 'r') wMesh.rotation.y = Math.PI;
                const hMesh = makeMesh(`rail_hub_${bTag}${aIdx}${side}`, hubGeo, matWheelWeb);
                hMesh.position.set(sgn * (L.wheelW * 0.44), 0, 0);
                if (side === 'l') hMesh.rotation.y = Math.PI;
                wPivot.add(wMesh, hMesh);

                const journal = makeMesh(`axle_journal_${bTag}${aIdx}${side}`, makeRoundedBox(0.14 * S, 0.22 * S, 0.24 * S, 0.02 * S, 1, 2.5), matDarkIron);
                journal.position.set(sgn * (L.trackHalfW + 0.26 * S), 0, zOff);
                bogiePivot.add(journal);
            }
        }
    }
    wheelGeo.dispose();
    hubGeo.dispose();
    springGeo.dispose();
    sideFrameGeo.dispose();
    bolsterGeo.dispose();

    // 4. Short Sloped Front Nose Hood & Headlight Cluster
    const nosePts = [
        [0, 0],
        [L.noseL, 0],
        [L.noseL, L.noseH * 0.72],
        [L.noseL * 0.84, L.noseH * 0.96],
        [0, L.noseH]
    ];
    const noseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(nosePts, L.noseW, 0.032 * S, { axis: 'x', bevelSegments: 2 }));
    const noseMesh = markNamedPart(makeMesh('loco_short_nose', noseGeo, matBody));
    noseMesh.position.set(0, L.deckTopY - 0.015 * S, L.cabFrontZ - 0.04 * S);
    chassisPivot.add(noseMesh);

    const noseBadgeHost = makeMesh('nose_badge_plate', makeRoundedBox(L.noseW * 0.62, 0.36 * S, 0.04 * S, 0.01 * S, 1, 2.5), matBody);
    noseBadgeHost.position.set(0, L.deckTopY + L.noseH * 0.38, L.cabFrontZ + L.noseL - 0.04 * S);
    chassisPivot.add(noseBadgeHost);
    mountSurfaceDecal('decal_front_badge', noseBadgeHost, matFrontBadge, [L.noseW * 0.56, 0.30 * S], { face: '+z', surfaceOffset: 0.0045 });

    const frontHlBezel = makeMesh('nose_headlight_bezel', makeRecessedPanel(0.42 * S, 0.20 * S, 0.09 * S, 0.024 * S, 0.042 * S, 0.008 * S), matDarkIron);
    frontHlBezel.position.set(0, L.deckTopY + L.noseH * 0.72, L.cabFrontZ + L.noseL - 0.06 * S);
    chassisPivot.add(frontHlBezel);
    for (const sgn of [-1, 1]) {
        const lens = makeMesh(`nose_headlight_lens_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.13 * S, 0.11 * S, 0.028 * S, 0.012 * S, 1, 2.6), matHeadlight, false);
        lens.position.set(sgn * 0.095 * S, L.deckTopY + L.noseH * 0.72, L.cabFrontZ + L.noseL - 0.02 * S);
        chassisPivot.add(lens);
    }

    // 5. Elevated Wide-Vision Cab (Hollow Interior + Recessed Openable Doors + Roof Gear)
    const cabCenterZ = (L.cabFrontZ + L.cabRearZ) * 0.5;
    const cabH = L.cabTopY - L.cabBotY;
    const cabLowerH = 0.92 * S;
    const cabMidY = L.cabBotY + cabLowerH;

    const cabFloor = makeMesh('cab_floor', makeRoundedBox(L.cabW - 0.08 * S, 0.12 * S, L.cabL - 0.08 * S, 0.015 * S, 1, 2.6), matInterior);
    cabFloor.position.set(0, L.cabBotY + 0.05 * S, cabCenterZ);
    const cabRearWall = makeMesh('cab_rear_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, cabH, 0.16 * S, 0.02 * S, 2, 2.5)), matBody);
    cabRearWall.position.set(0, L.cabBotY + cabH * 0.5, L.cabRearZ + 0.08 * S);
    const cabFrontWall = makeMesh('cab_front_lower', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, cabLowerH, 0.16 * S, 0.02 * S, 2, 2.5)), matBody);
    cabFrontWall.position.set(0, L.cabBotY + cabLowerH * 0.5, L.cabFrontZ - 0.08 * S);
    chassisPivot.add(cabFloor, cabRearWall, cabFrontWall);

    // Front Windshield Pillars, Header & Twin Glass Panes
    const wsBotY = cabMidY;
    const wsTopY = L.cabTopY - 0.18 * S;
    const wsH = wsTopY - wsBotY;
    for (const [pName, pX] of [['l', L.cabW * 0.5 - 0.08 * S], ['c', 0], ['r', -L.cabW * 0.5 + 0.08 * S]]) {
        makeStrutBetween(`cab_ws_pillar_${pName}`, [pX, wsBotY - 0.04 * S, L.cabFrontZ - 0.06 * S], [pX * 0.95, wsTopY + 0.04 * S, L.cabFrontZ - 0.18 * S], 0.055 * S, matBody, { parent: chassisPivot });
    }
    const wsHeader = makeMesh('cab_ws_header', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.96, 0.22 * S, 0.22 * S, 0.02 * S, 2, 2.4)), matBody);
    wsHeader.position.set(0, L.cabTopY - 0.10 * S, L.cabFrontZ - 0.16 * S);
    chassisPivot.add(wsHeader);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wsPane = makeMesh(`cab_windshield_${tag}`, makeRoundedBox(L.cabW * 0.42, wsH * 0.94, 0.024 * S, 0.008 * S, 1, 2.8), matGlass, false);
        wsPane.position.set(sgn * L.cabW * 0.24, (wsBotY + wsTopY) * 0.5, L.cabFrontZ - 0.12 * S);
        wsPane.rotation.x = -0.14;
        wsPane.userData.aoOccluder = false;
        const visor = makeMesh(`cab_sunvisor_${tag}`, makeRoundedBox(L.cabW * 0.43, 0.036 * S, 0.20 * S, 0.008 * S, 1, 2.5), matDarkIron);
        visor.position.set(sgn * L.cabW * 0.24, wsTopY + 0.04 * S, L.cabFrontZ - 0.06 * S);
        visor.rotation.x = 0.22;
        const nbLens = makeMesh(`cab_numberboard_${tag}`, makeRoundedBox(0.36 * S, 0.11 * S, 0.03 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        nbLens.position.set(sgn * 0.56 * S, L.cabTopY - 0.10 * S, L.cabFrontZ - 0.045 * S);
        chassisPivot.add(wsPane, visor, nbLens);
    }

    // Cab Side Walls with Fixed Forward Side Window + Recessed Rear Door Jamb & Openable Doors
    const doorW = 0.72 * S;
    const doorH = cabH - 0.24 * S;
    const doorCenterZ = L.cabRearZ + 0.52 * S;
    const doorFrontZ = doorCenterZ + doorW * 0.5;
    const sideFwdLen = L.cabFrontZ - doorFrontZ - 0.08 * S;
    const sideFwdCenterZ = doorFrontZ + sideFwdLen * 0.5;
    const maxDoorOpenRad = 1.22;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wallX = sgn * (L.cabW * 0.5 - 0.08 * S);

        const fwdLower = makeMesh(`cab_side_lower_${side}`, makeRoundedBox(0.16 * S, cabLowerH, sideFwdLen, 0.018 * S, 1, 2.5), matBody);
        fwdLower.position.set(wallX, L.cabBotY + cabLowerH * 0.5, sideFwdCenterZ);
        const fwdUpper = makeMesh(`cab_side_header_${side}`, makeRoundedBox(0.16 * S, 0.22 * S, L.cabL - 0.18 * S, 0.018 * S, 1, 2.5), matBody);
        fwdUpper.position.set(wallX, L.cabTopY - 0.11 * S, cabCenterZ);
        const sideGlass = makeMesh(`cab_side_glass_${side}`, makeRoundedBox(0.024 * S, wsH * 0.90, sideFwdLen * 0.84, 0.008 * S, 1, 2.8), matGlass, false);
        sideGlass.position.set(sgn * (L.cabW * 0.5 - 0.05 * S), (wsBotY + wsTopY) * 0.5, sideFwdCenterZ);
        sideGlass.userData.aoOccluder = false;
        const bPillar = makeMesh(`cab_bpillar_${side}`, makeRoundedBox(0.15 * S, cabH, 0.12 * S, 0.016 * S, 1, 2.5), matBody);
        bPillar.position.set(wallX, L.cabBotY + cabH * 0.5, doorFrontZ);
        chassisPivot.add(fwdLower, fwdUpper, sideGlass, bPillar);

        // Recessed Door Jamb (BLIND_SEALED_DOOR compliance)
        const jamb = makeMesh(`cab_door_jamb_${side}`, makeRecessedPanel(0.18 * S, doorH, doorW, 0.045 * S, 0.15 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matDarkIron);
        jamb.position.set(sgn * (L.cabW * 0.5 - 0.09 * S), L.cabBotY + doorH * 0.5 + 0.04 * S, doorCenterZ);
        chassisPivot.add(jamb);

        // Articulated Door Pivot (hinged at front edge doorFrontZ; zeroed rest pose)
        const dPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, chassisPivot, [sgn * (L.cabW * 0.5 - 0.015 * S), L.cabBotY + doorH * 0.5 + 0.04 * S, doorFrontZ], {
            role: 'vehicle_door', axes: ['y'], limitsDeg: { y: side === 'l' ? [-72, 0] : [0, 72] }
        }));
        const dAngle = side === 'l' ? -openAmount * maxDoorOpenRad : openAmount * maxDoorOpenRad;
        const dHost = makeOffsetGroup(dPivot, `door_${side}_offset`, { rot: [0, dAngle, 0] });

        const dPanelLower = makeMesh(`door_panel_lower_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, doorH * 0.54, doorW - 0.04 * S, 0.012 * S, 2, 2.5)), matBody);
        dPanelLower.position.set(0, -doorH * 0.23, -doorW * 0.5);
        const dFrameTop = makeMesh(`door_frame_top_${side}`, makeRoundedBox(0.062 * S, 0.08 * S, doorW - 0.04 * S, 0.01 * S, 1, 2.5), matBody);
        dFrameTop.position.set(0, doorH * 0.46, -doorW * 0.5);
        const dStileF = makeMesh(`door_stile_f_${side}`, makeRoundedBox(0.062 * S, doorH * 0.46, 0.07 * S, 0.01 * S, 1, 2.5), matBody);
        dStileF.position.set(0, doorH * 0.23, -0.055 * S);
        const dStileR = makeMesh(`door_stile_r_${side}`, makeRoundedBox(0.062 * S, doorH * 0.46, 0.07 * S, 0.01 * S, 1, 2.5), matBody);
        dStileR.position.set(0, doorH * 0.23, -doorW + 0.055 * S);
        const dGlass = makeMesh(`door_glass_${side}`, makeRoundedBox(0.020 * S, doorH * 0.38, doorW - 0.18 * S, 0.006 * S, 1, 2.8), matGlass, false);
        dGlass.position.set(0, doorH * 0.23, -doorW * 0.5);
        dGlass.userData.aoOccluder = false;
        const dHandle = makeMesh(`door_handle_${side}`, makeRoundedBox(0.036 * S, 0.14 * S, 0.04 * S, 0.008 * S, 1, 2.5), matSteel);
        dHandle.position.set(sgn * 0.042 * S, -0.02 * S, -doorW + 0.12 * S);
        const dMirror = makeMesh(`door_mirror_${side}`, makeRoundedBox(0.045 * S, 0.22 * S, 0.10 * S, 0.012 * S, 1, 2.5), matDarkIron);
        dMirror.position.set(sgn * 0.14 * S, doorH * 0.22, -0.08 * S);
        makeStrutBetween(`door_mirror_arm_${side}`, [sgn * 0.02 * S, doorH * 0.22, -0.06 * S], [sgn * 0.14 * S, doorH * 0.22, -0.08 * S], 0.014 * S, matDarkIron, { parent: dHost });
        dHost.add(dPanelLower, dFrameTop, dStileF, dStileR, dGlass, dHandle, dMirror);
    }

    // Cab Interior (Control Console, 512px MFD Screen, Throttle Lever, Engineer & Crew Seats)
    const dashConsole = makeMesh('cab_control_console', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.82, 0.54 * S, 0.42 * S, 0.03 * S, 2, 2.4)), matInterior);
    dashConsole.position.set(0, L.cabBotY + 0.42 * S, L.cabFrontZ - 0.36 * S);
    const dashScreenHost = makeMesh('cab_dash_display', makeRoundedBox(0.76 * S, 0.24 * S, 0.04 * S, 0.01 * S, 1, 2.5), matDarkIron);
    dashScreenHost.position.set(0.32 * S, L.cabBotY + 0.74 * S, L.cabFrontZ - 0.42 * S);
    dashScreenHost.rotation.x = -0.35;
    chassisPivot.add(dashConsole, dashScreenHost);
    mountSurfaceDecal('decal_cab_mfd', dashScreenHost, matDashScreen, [0.70 * S, 0.20 * S], { face: '-z', surfaceOffset: 0.004 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const seatBase = makeMesh(`cab_seat_base_${tag}`, makeRoundedBox(0.46 * S, 0.36 * S, 0.44 * S, 0.04 * S, 2, 2.4), matInterior);
        seatBase.position.set(sgn * 0.54 * S, L.cabBotY + 0.30 * S, cabCenterZ - 0.10 * S);
        const seatBack = makeMesh(`cab_seat_back_${tag}`, makeRoundedBox(0.44 * S, 0.62 * S, 0.12 * S, 0.04 * S, 2, 2.4), matInterior);
        seatBack.position.set(sgn * 0.54 * S, L.cabBotY + 0.72 * S, cabCenterZ - 0.28 * S);
        seatBack.rotation.x = -0.10;
        chassisPivot.add(seatBase, seatBack);
    }

    // Arched Cab Roof + Asymmetric Hero Accents (3-Chime Horn, AC Unit, Rotary Beacon, Radio Antenna)
    const roofPts = [
        [-L.cabW * 0.52, 0],
        [-L.cabW * 0.44, 0.16 * S],
        [0, 0.22 * S],
        [L.cabW * 0.44, 0.16 * S],
        [L.cabW * 0.52, 0]
    ];
    const cabRoofGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(roofPts, L.cabL + 0.14 * S, 0.025 * S, { axis: 'z', bevelSegments: 2 }));
    const cabRoof = markNamedPart(makeMesh('cab_roof_canopy', cabRoofGeo, matRoof));
    cabRoof.position.set(0, L.cabTopY - 0.02 * S, cabCenterZ);
    chassisPivot.add(cabRoof);

    const roofTopY = L.cabTopY + 0.20 * S;
    const acUnit = makeMesh('roof_ac_unit', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.22 * S, 0.78 * S, 0.03 * S, 2, 2.4)), matRoof);
    acUnit.position.set(-0.34 * S, roofTopY + 0.08 * S, cabCenterZ - 0.18 * S);
    chassisPivot.add(acUnit);

    const beaconBase = makeMesh('roof_beacon_base', makeLatheProfile([[0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 0.95, 0.06 * S], [0, 0.06 * S]], 12), matDarkIron);
    beaconBase.position.set(0, roofTopY - 0.01 * S, cabCenterZ + 0.44 * S);
    const beaconDome = makeMesh('roof_beacon_dome', makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon * 0.92, 0.10 * S], [L.rBeacon * 0.55, 0.14 * S], [0, 0.15 * S]], 12), matBeacon, false);
    beaconDome.position.set(0, roofTopY + 0.04 * S, cabCenterZ + 0.44 * S);
    chassisPivot.add(beaconBase, beaconDome);

    const hornGeo = makeLatheProfile([
        [0, 0], [L.rHorn * 0.45, 0], [L.rHorn * 0.48, 0.16 * S],
        [L.rHorn * 1.15, 0.28 * S], [L.rHorn * 0.92, 0.28 * S], [0, 0.24 * S]
    ], 10);
    hornGeo.rotateX(Math.PI * 0.5);
    for (const [idx, hX] of [0.24 * S, 0.36 * S, 0.48 * S].entries()) {
        const horn = makeMesh(`roof_airhorn_${idx + 1}`, hornGeo, matBrass);
        horn.position.set(hX, roofTopY + 0.08 * S, cabCenterZ + 0.18 * S - idx * 0.05 * S);
        chassisPivot.add(horn);
    }
    hornGeo.dispose();

    const radioAnt = makeMesh('roof_radio_antenna', makeTaperedTube([[0, 0, 0], [0, 0.58 * S, -0.05 * S]], [0.014 * S, 0.006 * S], 6, 6), matSteel);
    radioAnt.position.set(-0.62 * S, roofTopY - 0.02 * S, cabCenterZ + 0.32 * S);
    chassisPivot.add(radioAnt);

    // 6. Long Engine Hood, Louvered Side Grilles, 512px Livery, Exhaust Stack & Spinning Radiator Fans
    const hoodCenterZ = (L.hoodFrontZ + L.hoodRearZ) * 0.5;
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodH, L.hoodL, 0.045 * S, 2, 2.4));
    const hoodMesh = markNamedPart(makeMesh('loco_engine_hood', hoodGeo, matBody));
    hoodMesh.position.set(0, L.deckTopY + L.hoodH * 0.5 - 0.015 * S, hoodCenterZ);
    chassisPivot.add(hoodMesh);

    const hoodRoofCap = makeMesh('hood_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.94, 0.12 * S, L.hoodL - 0.12 * S, 0.028 * S, 2, 2.5)), matRoof);
    hoodRoofCap.position.set(0, L.deckTopY + L.hoodH + 0.03 * S, hoodCenterZ);
    chassisPivot.add(hoodRoofCap);

    // Recessed Side Radiator Louvers & Engine Doors (upAxis '+x' / '-x', zero rotation hacks)
    const louverLen = L.hoodL * 0.34;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const louver = makeMesh(`radiator_louver_${side}`, makeRecessedPanel(0.08 * S, 0.58 * S, louverLen, 0.032 * S, 0.045 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matDarkIron);
        louver.position.set(sgn * (L.hoodW * 0.5 - 0.01 * S), L.deckTopY + L.hoodH * 0.72, L.hoodRearZ + louverLen * 0.62);
        chassisPivot.add(louver);

        const enginePanel = makeMesh(`engine_access_panel_${side}`, makeRecessedPanel(0.06 * S, 0.78 * S, L.hoodL * 0.32, 0.026 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matBody);
        enginePanel.position.set(sgn * (L.hoodW * 0.5 - 0.006 * S), L.deckTopY + L.hoodH * 0.38, hoodCenterZ + L.hoodL * 0.18);
        chassisPivot.add(enginePanel);

        mountSurfaceDecal(`decal_side_livery_${side}`, hoodMesh, matSideLivery, [L.hoodL * 0.44, 0.66 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005, offsetUV: [0, 0.02 * S]
        });
    }

    // Dynamic Brake Blister (Heavy Haul Co-Co Structural Upgrade)
    if (L.isHeavyHaul) {
        const blister = markNamedPart(makeMesh('dynamic_brake_blister', bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.24 * S, 0.56 * S, L.hoodL * 0.32, 0.04 * S, 2, 2.4)), matRoof));
        blister.position.set(0, L.deckTopY + L.hoodH - 0.18 * S, hoodCenterZ + L.hoodL * 0.16);
        chassisPivot.add(blister);
    }

    // Diesel Exhaust Stack
    const exhaustZ = hoodCenterZ + L.hoodL * 0.26;
    const exhaustStackY = L.deckTopY + L.hoodH + 0.06 * S;
    const stackGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.20 * S, 0.12 * S], [0.16 * S, 0.34 * S],
        [0.19 * S, 0.38 * S], [0.13 * S, 0.38 * S], [0, 0.34 * S]
    ], 12);
    const exhaustStack = markNamedPart(makeMesh('diesel_exhaust_stack', stackGeo, matDarkIron));
    exhaustStack.position.set(0, exhaustStackY, exhaustZ);
    chassisPivot.add(exhaustStack);

    // Twin Roof Radiator Cooling Fans (Rotary Pivots for Top-Down Polish)
    const shroudGeo = makeLatheProfile([
        [L.rFan * 0.88, 0], [L.rFan * 1.06, 0], [L.rFan * 1.06, 0.14 * S], [L.rFan * 0.88, 0.14 * S]
    ], lodSeg(16, 10));
    const fanBladeGeo = makeRoundedBox(L.rFan * 0.82, 0.022 * S, 0.11 * S, 0.006 * S, 1, 2.6);
    for (const [idx, fZ] of [L.hoodRearZ + 0.72 * S, L.hoodRearZ + 1.66 * S].entries()) {
        const shroud = makeMesh(`radiator_fan_shroud_${idx + 1}`, shroudGeo, matDarkIron);
        shroud.position.set(0, exhaustStackY + 0.01 * S, fZ);
        chassisPivot.add(shroud);

        const fPivot = markNamedPart(mountPivotAtLocal(`fan_${idx + 1}_pivot`, chassisPivot, [0, exhaustStackY + 0.08 * S, fZ], {
            role: 'rotary_fan', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 110, spinAxis: 'y' }
        }));
        const fHub = makeMesh(`fan_hub_${idx + 1}`, makeLatheProfile([[0, 0], [0.09 * S, 0], [0.08 * S, 0.07 * S], [0, 0.08 * S]], 10), matSteel);
        fHub.position.set(0, -0.03 * S, 0);
        fPivot.add(fHub);
        for (let b = 0; b < 6; b++) {
            const ang = (b / 6) * Math.PI * 2;
            const blade = makeMesh(`fan_blade_${idx + 1}_${b + 1}`, fanBladeGeo, matSteel);
            blade.position.set(Math.cos(ang) * L.rFan * 0.42, 0, Math.sin(ang) * L.rFan * 0.42);
            blade.rotation.set(0.28, -ang, 0);
            fPivot.add(blade);
        }
    }
    shroudGeo.dispose();
    fanBladeGeo.dispose();

    // 7. Rear Hood Details (Rear Headlight, Red Marker Lamps & Vertical Service Ladder)
    const rearHlBezel = makeMesh('rear_headlight_bezel', makeRecessedPanel(0.34 * S, 0.16 * S, 0.08 * S, 0.02 * S, 0.036 * S, 0.008 * S), matDarkIron);
    rearHlBezel.rotation.y = Math.PI;
    rearHlBezel.position.set(0, L.deckTopY + L.hoodH * 0.78, L.hoodRearZ + 0.01 * S);
    const rearHlLens = makeMesh('rear_headlight_lens', makeRoundedBox(0.22 * S, 0.09 * S, 0.024 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
    rearHlLens.position.set(0, L.deckTopY + L.hoodH * 0.78, L.hoodRearZ - 0.024 * S);
    chassisPivot.add(rearHlBezel, rearHlLens);

    for (const sgn of [-1, 1]) {
        const mLamp = makeMesh(`rear_marker_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.11 * S, 0.03 * S, 0.014 * S, 1, 2.6), matMarkerRed, false);
        mLamp.position.set(sgn * 0.58 * S, L.deckTopY + L.hoodH * 0.78, L.hoodRearZ - 0.018 * S);
        chassisPivot.add(mLamp);
    }

    const ladderX = -0.34 * S;
    const ladderZ = L.hoodRearZ - 0.06 * S;
    for (const rOff of [-0.14 * S, 0.14 * S]) {
        makeStrutBetween(`rear_ladder_rail_${rOff > 0 ? 'l' : 'r'}`, [ladderX + rOff, L.deckTopY + 0.02 * S, ladderZ], [ladderX + rOff, L.deckTopY + L.hoodH + 0.08 * S, ladderZ], 0.016 * S, matSteel, { parent: chassisPivot });
    }
    for (let r = 0; r < 5; r++) {
        const ry = L.deckTopY + (0.24 + r * 0.32) * S;
        makeStrutBetween(`rear_ladder_rung_${r + 1}`, [ladderX - 0.14 * S, ry, ladderZ], [ladderX + 0.14 * S, ry, ladderZ], 0.012 * S, matSteel, { parent: chassisPivot });
    }

    // 8. Walkway Safety Handrails & Stanchions (Side & End Platforms)
    const railH = 0.88 * S;
    const railX = L.frameW * 0.5 - 0.06 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rx = sgn * railX;
        const railStartZ = L.hoodRearZ - 0.42 * S;
        const railEndZ = L.cabRearZ + 0.06 * S;
        const stanchionCount = 5;
        for (let i = 0; i < stanchionCount; i++) {
            const z = railStartZ + (i / (stanchionCount - 1)) * (railEndZ - railStartZ);
            makeStrutBetween(`stanchion_${side}_${i + 1}`, [rx, L.deckTopY - 0.02 * S, z], [rx, L.deckTopY + railH, z], 0.016 * S, matStripe, { parent: chassisPivot });
        }
        makeStrutBetween(`handrail_top_${side}`, [rx, L.deckTopY + railH, railStartZ], [rx, L.deckTopY + railH, railEndZ], 0.018 * S, matStripe, { parent: chassisPivot });
        makeStrutBetween(`handrail_mid_${side}`, [rx, L.deckTopY + railH * 0.54, railStartZ], [rx, L.deckTopY + railH * 0.54, railEndZ], 0.014 * S, matStripe, { parent: chassisPivot });

        // Front Nose Walkway Handrails
        const fz0 = L.cabFrontZ - 0.04 * S;
        const fz1 = L.halfL - 0.10 * S;
        makeStrutBetween(`stanchion_f_${side}`, [rx, L.deckTopY - 0.02 * S, fz1], [rx, L.deckTopY + railH, fz1], 0.016 * S, matStripe, { parent: chassisPivot });
        makeStrutBetween(`handrail_f_${side}`, [rx, L.deckTopY + railH, fz0], [rx, L.deckTopY + railH, fz1], 0.018 * S, matStripe, { parent: chassisPivot });
    }

    // 9. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0.54 * S, L.cabBotY + 0.50 * S, cabCenterZ - 0.08 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('exhaust_fx', chassisPivot, [0, exhaustStackY + 0.40 * S, exhaustZ], [0, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('coupler_rear', chassisPivot, [0, L.deckY - 0.14 * S, -L.halfL - 0.32 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(chassisPivot, { name: 'col_loco_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_loco_cab', type: 'box', parentNode: chassisPivot,
        center: [0, L.cabBotY + cabH * 0.5, cabCenterZ],
        halfExtents: [L.cabW * 0.5, cabH * 0.5, L.cabL * 0.5],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontBogieZ - L.rearBogieZ).toFixed(4))
        }
    });
}