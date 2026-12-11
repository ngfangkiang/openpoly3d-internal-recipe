// Asset: rail_ore_cart | Pack: construction | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'rail_ore_cart',
    name: 'Rail Ore Cart',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'tippable_hopper', 'rail_mounted'],
    sceneTags: ['vehicle', 'mining', 'cart', 'industrial', 'rail', 'ore'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_iron', options: ['rust_iron', 'foundry_yellow', 'cobalt_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cartLength: { type: 'number', group: 'proportion', default: 2.15, min: 1.85, max: 2.55, step: 0.14 },
        hasOreLoad: { type: 'boolean', group: 'structure', default: true },
        tipAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Loaded Ore Cart', values: { colorway: 'rust_iron', accentColor: '', cartLength: 2.15, hasOreLoad: true, tipAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Empty Skip', values: { colorway: 'cobalt_steel', accentColor: '', cartLength: 1.85, hasOreLoad: false, tipAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Foundry Dump', values: { colorway: 'foundry_yellow', accentColor: '', cartLength: 2.55, hasOreLoad: true, tipAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Tunnel Run', values: { colorway: 'cobalt_steel', accentColor: '#00E5FF', cartLength: 2.29, hasOreLoad: true, tipAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Empty Tipped Cart', values: { colorway: 'foundry_yellow', accentColor: '#FF9E2C', cartLength: 2.15, hasOreLoad: false, tipAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mine_rail_straight', 'ore_crusher_hopper', 'mining_lantern_post', 'underground_locomotive'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_iron', 'foundry_yellow', 'cobalt_steel'], 'rust_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cartLength = clamp(options.cartLength, 1.85, 2.55, 2.15);
    const hasOreLoad = options.hasOreLoad !== undefined ? Boolean(options.hasOreLoad) : true;
    const tipAmount = clamp(options.tipAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cartLength, hasOreLoad, tipAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rust_iron: { hopper: '#8E4932', chassis: '#2D323A', brass: '#D4A24C', crystal: '#F0B83C', lamp: '#FF9E2C', stripe: '#E8A838' },
        foundry_yellow: { hopper: '#D4962A', chassis: '#262B33', brass: '#C79B4B', crystal: '#00E5FF', lamp: '#FFAE34', stripe: '#1E2229' },
        cobalt_steel: { hopper: '#3B5C7A', chassis: '#252A33', brass: '#C9A255', crystal: '#00E5FF', lamp: '#00E5FF', stripe: '#F2C14E' }
    };
    const pal = PALETTES[colorway] || PALETTES.rust_iron;
    const lampHex = resolveHex(accentColor, pal.lamp);
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const hopBotHalfW = 0.36 * S;
    const hopTopHalfW = 0.62 * S;
    const hopH = 0.72 * S;
    const hopBotY = 0.04 * S;
    const wallDx = hopTopHalfW - hopBotHalfW;
    const wallSlantLen = Math.hypot(wallDx, hopH);
    const wallTiltRad = Math.atan2(wallDx, hopH);
    const rWheel = 0.23 * S;
    const rFlange = 0.262 * S;

    const L = strictLayout({
        S,
        length: cartLength * S,
        chassisW: 1.16 * S,
        railGaugeHalfW: 0.46 * S,
        rWheel,
        rFlange,
        wheelW: 0.125 * S,
        axleY: rFlange,
        frontAxleZ: cartLength * 0.275 * S,
        rearAxleZ: -cartLength * 0.275 * S,
        frameY: rFlange + 0.21 * S,
        frameH: 0.12 * S,
        hopperPivotY: rFlange + 0.35 * S,
        hopBotHalfW,
        hopTopHalfW,
        hopH,
        hopBotY,
        hopL: cartLength * 0.76 * S,
        wallT: 0.048 * S,
        wallSlantLen,
        wallTiltRad,
        rAxle: 0.042 * S,
        rBuffer: 0.072 * S,
        rLamp: 0.088 * S,
        hasOreLoad,
        tipAmount
    });

    const matHopper = makeMat('mat_cart_hopper', 'primary_surface', {
        color: pal.hopper, roughness: 0.46, metalness: 0.42, hdrMetalness: 0.72,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matChassis = makeMat('mat_cart_chassis', 'secondary_trim', {
        color: pal.chassis, roughness: 0.58, metalness: 0.48, hdrMetalness: 0.76, microKind: 'metal'
    });
    const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', {
        color: '#5B6470', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matWheelHub = makeMat('mat_wheel_hub', 'metal_hardware', {
        color: '#3A414A', roughness: 0.38, metalness: 0.54, hdrMetalness: 0.82, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_cart_wood', 'wood_natural', {
        color: '#8C5B32', roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matOreRock = makeMat('mat_ore_rock', 'stone_mineral', {
        color: '#4B5059', roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matCrystal = makeMat('mat_ore_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.14, metalness: 0.32,
        emissive: crystalHex, emissiveIntensity: nightMode ? 0.85 : 0.12,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.12,
        nightEmissive: crystalHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matHeadlamp = makeMat('mat_cart_headlamp', 'emissive_core', {
        color: lampHex, roughness: 0.10, metalness: 0.05,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matRearLight = makeMat('mat_cart_rearlight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.12, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });

    const matStencil = makeCanvasDecal('mat_cart_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(14, 18, w - 28, h - 36);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(22, 26, w - 44, h - 52);
        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < 8; i++) {
            ctx.beginPath();
            ctx.moveTo(30 + i * 58, h - 54);
            ctx.lineTo(58 + i * 58, h - 54);
            ctx.lineTo(44 + i * 58, h - 30);
            ctx.lineTo(16 + i * 58, h - 30);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ORE-04', w * 0.5, h * 0.42, w - 80);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_iron;
        const lx = rHex(applied.accentColor, p.lamp);
        const cx = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_cart_hopper) matByName.mat_cart_hopper.color.set(p.hopper);
        if (matByName.mat_cart_chassis) matByName.mat_cart_chassis.color.set(p.chassis);
        if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
        if (matByName.mat_cart_headlamp) {
            matByName.mat_cart_headlamp.color.set(lx);
            setDayEmissive(matByName.mat_cart_headlamp, lx, 0.28);
            setNightEmissive(matByName.mat_cart_headlamp, lx, 1.55);
        }
        if (matByName.mat_ore_crystal) {
            matByName.mat_ore_crystal.color.set(cx);
            setDayEmissive(matByName.mat_ore_crystal, cx, 0.12);
            setNightEmissive(matByName.mat_ore_crystal, cx, 0.85);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // ---- 1. Heavy Steel Undercarriage Frame ----
    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW - 0.12 * S, 0.068 * S, L.length - 0.18 * S, 0.014 * S, 2, 2.4));
    const chassisDeck = markNamedPart(makeMesh('chassis_deck', deckGeo, matChassis));
    chassisDeck.position.set(0, L.frameY, 0);
    chassisPivot.add(chassisDeck);

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.frameH, L.length - 0.10 * S, 0.014 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`chassis_rail_${tag}`, railGeo, matChassis);
        rail.position.set(sgn * (L.chassisW * 0.5 - 0.048 * S), L.frameY, 0);
        chassisPivot.add(rail);
    }
    railGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW + 0.06 * S, L.frameH + 0.03 * S, 0.11 * S, 0.016 * S, 2, 2.4));
    const bufferGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.042 * S, 0.05 * S], [L.rBuffer, 0.075 * S],
        [L.rBuffer, 0.11 * S], [L.rBuffer * 0.86, 0.125 * S], [0, 0.125 * S]
    ], 12);
    const couplerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.095 * S, 0.16 * S, 0.015 * S, 2, 2.4));
    const pinGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.15 * S], [0.032 * S, 0.155 * S], [0.032 * S, 0.18 * S], [0, 0.18 * S]
    ], 10);

    for (const [endTag, zSgn] of [['f', 1], ['r', -1]]) {
        const zBump = zSgn * (L.length * 0.5 - 0.055 * S);
        const bumper = makeMesh(`bumper_${endTag}`, bumperGeo, matChassis);
        bumper.position.set(0, L.frameY, zBump);
        chassisPivot.add(bumper);

        const coupler = makeMesh(`coupler_${endTag}`, couplerGeo, matBrass);
        coupler.position.set(0, L.frameY - 0.008 * S, zSgn * (L.length * 0.5 + 0.045 * S));
        const pin = makeMesh(`coupler_pin_${endTag}`, pinGeo, matWheelHub);
        pin.position.set(0, L.frameY - 0.06 * S, zSgn * (L.length * 0.5 + 0.08 * S));
        chassisPivot.add(coupler, pin);

        for (const xSgn of [-1, 1]) {
            const buf = makeMesh(`buffer_${endTag}${xSgn > 0 ? 'l' : 'r'}`, bufferGeo, matWheelHub);
            buf.rotation.x = zSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            buf.position.set(xSgn * 0.36 * S, L.frameY, zSgn * (L.length * 0.5 - 0.01 * S));
            chassisPivot.add(buf);
        }
    }
    bumperGeo.dispose();
    bufferGeo.dispose();
    couplerGeo.dispose();
    pinGeo.dispose();

    // Rear brakeman footboard & curved grab bar (Back-3/4 silhouette & push-rider anchor)
    const footboard = makeMesh('rear_footboard', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.042 * S, 0.22 * S, 0.01 * S, 2, 2.4)), matWood);
    footboard.position.set(0, L.frameY - 0.04 * S, -L.length * 0.5 - 0.06 * S);
    const grabGeo = makeTaperedTube([
        [-0.32 * S, L.frameY + 0.01 * S, -L.length * 0.5 - 0.02 * S],
        [-0.32 * S, L.frameY + 0.42 * S, -L.length * 0.5 - 0.05 * S],
        [0, L.frameY + 0.45 * S, -L.length * 0.5 - 0.06 * S],
        [0.32 * S, L.frameY + 0.42 * S, -L.length * 0.5 - 0.05 * S],
        [0.32 * S, L.frameY + 0.01 * S, -L.length * 0.5 - 0.02 * S]
    ], 0.018 * S, 18, 8);
    const grabRail = makeMesh('rear_grab_rail', grabGeo, matChassis);
    chassisPivot.add(footboard, grabRail);

    // ---- 2. Flanged Cast-Iron Rail Wheels, Axles & Leaf Springs ----
    const wheelGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5],
        [L.rFlange, -L.wheelW * 0.5],
        [L.rFlange, -L.wheelW * 0.32],
        [L.rWheel, -L.wheelW * 0.24],
        [L.rWheel, L.wheelW * 0.46],
        [L.rWheel * 0.84, L.wheelW * 0.5],
        [L.rWheel * 0.82, L.wheelW * 0.24],
        [L.rWheel * 0.42, L.wheelW * 0.24],
        [L.rWheel * 0.36, L.wheelW * 0.48],
        [0, L.wheelW * 0.48]
    ], 20);
    const hubCapGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.042 * S], [0.048 * S, 0.058 * S], [0, 0.058 * S]
    ], 12);
    const spokeGeo = makeRoundedBox(0.032 * S, L.rWheel * 1.56, 0.038 * S, 0.008 * S, 1, 2.4);
    const journalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.16 * S, 0.016 * S, 2, 2.4));
    const springGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.055 * S, 0.38 * S, 0.012 * S, 2, 2.4));

    for (const [axleTag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
        makeStrutBetween(
            `axle_shaft_${axleTag}`,
            [-L.railGaugeHalfW - 0.04 * S, L.axleY, zPos],
            [L.railGaugeHalfW + 0.04 * S, L.axleY, zPos],
            L.rAxle, matWheelHub, { parent: chassisPivot, radialSeg: 10 }
        );
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const journal = makeMesh(`journal_box_${axleTag}${side}`, journalGeo, matChassis);
            journal.position.set(sgn * (L.railGaugeHalfW + 0.10 * S), L.axleY + 0.04 * S, zPos);
            const spring = makeMesh(`leaf_spring_${axleTag}${side}`, springGeo, matBrass);
            spring.position.set(sgn * (L.railGaugeHalfW + 0.10 * S), L.frameY - 0.08 * S, zPos);
            makeStrutBetween(
                `spring_hanger_${axleTag}${side}`,
                [sgn * (L.railGaugeHalfW + 0.10 * S), L.axleY + 0.06 * S, zPos],
                [sgn * (L.railGaugeHalfW + 0.10 * S), L.frameY - 0.02 * S, zPos],
                0.032 * S, matChassis, { parent: chassisPivot }
            );
            chassisPivot.add(journal, spring);

            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.railGaugeHalfW, L.axleY, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            const rim = makeMesh(`wheel_rim_${axleTag}${side}`, wheelGeo, matWheelIron);
            rim.rotation.z = -sgn * Math.PI * 0.5;
            const hub = makeMesh(`wheel_hub_${axleTag}${side}`, hubCapGeo, matWheelHub);
            hub.rotation.z = -sgn * Math.PI * 0.5;
            hub.position.set(sgn * (L.wheelW * 0.44), 0, 0);
            wPivot.add(rim, hub);

            for (let k = 0; k < 2; k++) {
                const spoke = makeMesh(`wheel_spoke_${axleTag}${side}_${k}`, spokeGeo, matWheelHub);
                spoke.rotation.x = k * Math.PI * 0.5;
                spoke.position.set(sgn * 0.018 * S, 0, 0);
                wPivot.add(spoke);
            }
        }
    }
    wheelGeo.dispose();
    hubCapGeo.dispose();
    spokeGeo.dispose();
    journalGeo.dispose();
    springGeo.dispose();

    // ---- 3. Rocker Cradle Pedestals & Articulated Side-Tipping Hopper ----
    const pedPts = [
        [-0.32 * S, 0], [0.32 * S, 0], [0.16 * S, 0.19 * S], [-0.16 * S, 0.19 * S]
    ];
    const pedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pedPts, 0.095 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.02 * S }));
    const rockerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.055 * S, 0.065 * S, 0.012 * S, 2, 2.4));
    for (const [endTag, zSgn] of [['f', 1], ['r', -1]]) {
        const zPed = zSgn * (L.hopL * 0.36);
        const ped = makeMesh(`rocker_pedestal_${endTag}`, pedGeo, matChassis);
        ped.position.set(0, L.frameY + 0.015 * S, zPed);
        const bar = makeMesh(`rocker_track_${endTag}`, rockerBarGeo, matBrass);
        bar.position.set(0, L.frameY + 0.18 * S, zPed);
        chassisPivot.add(ped, bar);
    }
    pedGeo.dispose();
    rockerBarGeo.dispose();

    const hopperPivot = markNamedPart(mountPivotAtLocal('hopper_pivot', chassisPivot, [0, L.hopperPivotY, 0], {
        role: 'dump_hopper', axes: ['z'], limitsDeg: { z: [-45, 45] }
    }));
    const hopperOffset = makeOffsetGroup(hopperPivot, 'hopper_offset', { rot: [0, 0, -tipAmount * 0.65] });

    // Hollow Trapezoidal Ore Tub (5-wall open-top architecture)
    const hopFloor = markNamedPart(makeMesh(
        'hopper_floor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hopBotHalfW * 2.02, L.wallT, L.hopL, 0.012 * S, 2, 2.4)),
        matHopper
    ));
    hopFloor.position.set(0, L.hopBotY, 0);
    hopperOffset.add(hopFloor);

    const floorRibGeo = makeRoundedBox(L.hopBotHalfW * 1.72, 0.022 * S, 0.05 * S, 0.006 * S, 1, 2.4);
    for (const zFrac of [-0.28, 0, 0.28]) {
        const rib = makeMesh(`hopper_floor_rib_${zFrac === 0 ? 'm' : zFrac > 0 ? 'f' : 'r'}`, floorRibGeo, matChassis);
        rib.position.set(0, L.hopBotY + L.wallT * 0.5 + 0.006 * S, zFrac * L.hopL);
        hopperOffset.add(rib);
    }
    floorRibGeo.dispose();

    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.wallSlantLen, L.hopL, 0.012 * S, 2, 2.4));
    const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.wallSlantLen * 0.92, 0.068 * S, 0.009 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 7, 6);

    const sideWallMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const midX = sgn * (L.hopBotHalfW + L.hopTopHalfW) * 0.5;
        const midY = L.hopBotY + L.hopH * 0.5;
        const wall = markNamedPart(makeMesh(`hopper_wall_${side}`, sideWallGeo, matHopper));
        wall.position.set(midX, midY, 0);
        wall.rotation.z = -sgn * L.wallTiltRad;
        hopperOffset.add(wall);
        sideWallMeshes[side] = wall;

        for (const [rIdx, zFrac] of [-0.31, 0.31].entries()) {
            const rib = makeMesh(`hopper_side_rib_${side}_${rIdx}`, sideRibGeo, matChassis);
            rib.position.set(
                midX + sgn * (L.wallT * 0.5 + 0.012 * S) * Math.cos(L.wallTiltRad),
                midY - (L.wallT * 0.5 + 0.012 * S) * Math.sin(L.wallTiltRad),
                zFrac * L.hopL
            );
            rib.rotation.z = -sgn * L.wallTiltRad;
            hopperOffset.add(rib);

            for (const [vIdx, vFrac] of [-0.32, 0, 0.32].entries()) {
                const riv = makeMesh(`hopper_rivet_${side}_${rIdx}_${vIdx}`, rivetGeo, matBrass, false);
                riv.position.set(
                    rib.position.x + sgn * 0.022 * S * Math.cos(L.wallTiltRad) + sgn * vFrac * L.wallSlantLen * Math.sin(L.wallTiltRad),
                    rib.position.y + vFrac * L.wallSlantLen * Math.cos(L.wallTiltRad) - 0.022 * S * Math.sin(L.wallTiltRad),
                    zFrac * L.hopL
                );
                hopperOffset.add(riv);
            }
        }
    }
    sideWallGeo.dispose();
    sideRibGeo.dispose();
    rivetGeo.dispose();

    // Industrial numberplate decals on unobstructed central panels of both side walls
    mountSurfaceDecal('stencil_l', sideWallMeshes.l, matStencil, [0.54 * S, 0.27 * S], { face: '+x', surfaceOffset: 0.005 * S });
    mountSurfaceDecal('stencil_r', sideWallMeshes.r, matStencil, [0.54 * S, 0.27 * S], { face: '-x', surfaceOffset: 0.005 * S });

    // Front & rear trapezoidal end bulkheads
    const endPts = [
        [-L.hopBotHalfW + 0.008 * S, L.hopBotY],
        [L.hopBotHalfW - 0.008 * S, L.hopBotY],
        [L.hopTopHalfW - 0.012 * S, L.hopBotY + L.hopH],
        [-L.hopTopHalfW + 0.012 * S, L.hopBotY + L.hopH]
    ];
    const endWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(endPts, L.wallT, 0.01 * S, { axis: 'z', cornerRadius: 0.012 * S }));
    for (const [endTag, zSgn] of [['f', 1], ['r', -1]]) {
        const endWall = makeMesh(`hopper_end_${endTag}`, endWallGeo, matHopper);
        endWall.position.set(0, 0, zSgn * (L.hopL * 0.5 - L.wallT * 0.52));
        hopperOffset.add(endWall);
    }
    endWallGeo.dispose();

    // Rolled Steel Top Rim Collar & Corner Gussets
    const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.058 * S, L.hopL + 0.04 * S, 0.015 * S, 2, 2.4));
    const rimEndGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hopTopHalfW * 2.02 + 0.04 * S, 0.062 * S, 0.076 * S, 0.015 * S, 2, 2.4));
    const rimY = L.hopBotY + L.hopH + 0.012 * S;
    for (const sgn of [-1, 1]) {
        const rimS = makeMesh(`hopper_rim_${sgn > 0 ? 'l' : 'r'}`, rimSideGeo, matChassis);
        rimS.position.set(sgn * (L.hopTopHalfW + 0.004 * S), rimY, 0);
        const rimE = makeMesh(`hopper_rim_${sgn > 0 ? 'f' : 'b'}`, rimEndGeo, matChassis);
        rimE.position.set(0, rimY + 0.006 * S, sgn * (L.hopL * 0.5));
        hopperOffset.add(rimS, rimE);
    }
    rimSideGeo.dispose();
    rimEndGeo.dispose();

    // ---- 4. Articulated Handbrake Lever, Asymmetric Tools & Mining Lights ----
    const brakePivot = markNamedPart(mountPivotAtLocal('brake_lever_pivot', chassisPivot, [-(L.chassisW * 0.5 + 0.03 * S), L.frameY + 0.04 * S, -L.length * 0.36], {
        role: 'brake_lever', axes: ['x'], limitsDeg: { x: [-35, 35] }
    }));
    const brakeOffset = makeOffsetGroup(brakePivot, 'brake_offset', { rot: [tipAmount * 0.45, 0, 0] });
    const leverRod = makeMesh('brake_lever_rod', makeRoundedBox(0.026 * S, 0.46 * S, 0.032 * S, 0.007 * S, 1, 2.4), matBrass);
    leverRod.position.set(0, 0.21 * S, 0);
    const leverGrip = makeMesh('brake_lever_grip', makeRoundedBox(0.044 * S, 0.13 * S, 0.044 * S, 0.014 * S, 2, 2.4), matWood);
    leverGrip.position.set(0, 0.44 * S, 0);
    brakeOffset.add(leverRod, leverGrip);

    const ratchet = makeMesh('brake_ratchet_quadrant', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.12 * S, 0.24 * S, 0.01 * S, 2, 2.4)), matChassis);
    ratchet.position.set(-(L.chassisW * 0.5 + 0.008 * S), L.frameY + 0.09 * S, -L.length * 0.36);
    chassisPivot.add(ratchet);

    // Asymmetric Left-Side Timber Chock Block & Brass Oil Can
    const chock = makeMesh('spare_chock_block', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.09 * S, 0.24 * S, 0.012 * S, 2, 2.4)), matWood);
    chock.position.set(L.chassisW * 0.5 - 0.10 * S, L.frameY + 0.072 * S, -L.length * 0.38);
    chock.rotation.y = 0.08;
    const oilCanGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.055 * S, 0.085 * S], [0.024 * S, 0.115 * S],
        [0.010 * S, 0.195 * S], [0, 0.195 * S]
    ], 12);
    const oilCan = makeMesh('brass_oil_can', oilCanGeo, matBrass);
    oilCan.position.set(L.chassisW * 0.5 - 0.11 * S, L.frameY + 0.032 * S, L.length * 0.36);
    chassisPivot.add(chock, oilCan);
    oilCanGeo.dispose();

    // Front Hooded Brass Mining Headlamp & Rear Red Safety Lantern
    const lampHousingGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [L.rLamp, 0.045 * S], [L.rLamp * 1.08, 0.125 * S],
        [L.rLamp * 0.92, 0.132 * S], [0, 0.115 * S]
    ], 14);
    const lampHousing = markNamedPart(makeMesh('headlamp_housing', lampHousingGeo, matBrass));
    lampHousing.rotation.x = Math.PI * 0.5;
    lampHousing.position.set(0, L.frameY + 0.14 * S, L.length * 0.5 - 0.05 * S);
    const lampLensGeo = makeLatheProfile([[0, 0], [L.rLamp * 0.86, 0], [L.rLamp * 0.82, 0.024 * S], [0, 0.032 * S]], 14);
    const lampLens = makeMesh('headlamp_lens', lampLensGeo, matHeadlamp, false);
    lampLens.rotation.x = Math.PI * 0.5;
    lampLens.position.set(0, L.frameY + 0.14 * S, L.length * 0.5 + 0.068 * S);
    makeStrutBetween(
        'headlamp_bracket',
        [0, L.frameY + 0.02 * S, L.length * 0.5 - 0.02 * S],
        [0, L.frameY + 0.14 * S, L.length * 0.5 - 0.02 * S],
        0.022 * S, matChassis, { parent: chassisPivot }
    );
    chassisPivot.add(lampHousing, lampLens);
    lampHousingGeo.dispose();
    lampLensGeo.dispose();

    const rearLantern = makeMesh('rear_lantern_body', makeRoundedBox(0.11 * S, 0.11 * S, 0.075 * S, 0.016 * S, 2, 2.4), matChassis);
    rearLantern.position.set(0.28 * S, L.frameY + 0.12 * S, -L.length * 0.5 - 0.02 * S);
    const rearLens = makeMesh('rear_lantern_lens', makeRoundedBox(0.076 * S, 0.076 * S, 0.022 * S, 0.01 * S, 1, 2.4), matRearLight, false);
    rearLens.position.set(0.28 * S, L.frameY + 0.12 * S, -L.length * 0.5 - 0.058 * S);
    chassisPivot.add(rearLantern, rearLens);

    // ---- 5. Conditional Structure Knob: Heaped Ore Load, Crystals & Miner's Pickaxe ----
    if (hasOreLoad) {
        const moundGeo = makeSmoothBlob(0.56 * S, {
            wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.8,
            scaleX: 0.96, scaleY: 0.52, scaleZ: (L.hopL * 0.44) / (0.56 * S), seed: 19
        });
        const oreMound = markNamedPart(makeMesh('ore_mound_base', moundGeo, matOreRock));
        oreMound.position.set(0, L.hopBotY + L.hopH * 0.72, 0);
        hopperOffset.add(oreMound);

        const rockSpecs = [
            [-0.24, 0.86, 0.24, 0.17], [0.22, 0.88, 0.18, 0.16], [0.02, 0.96, 0.04, 0.20],
            [-0.18, 0.84, -0.22, 0.18], [0.25, 0.82, -0.26, 0.15], [0.04, 0.86, -0.34, 0.16],
            [-0.08, 0.88, 0.36, 0.15], [0.28, 0.80, -0.02, 0.14]
        ];
        for (const [idx, [rx, ry, rz, rad]] of rockSpecs.entries()) {
            const rawBlob = makeSmoothBlob(rad * S, { wSeg: 7, hSeg: 6, amp: 0.22, freq: 2.2, seed: 40 + idx * 7 });
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawBlob));
            const rock = makeMesh(`ore_chunk_${idx}`, rockGeo, matOreRock);
            rock.position.set(rx * S, L.hopBotY + ry * L.hopH, rz * L.hopL * 0.78);
            rock.rotation.set((rand() - 0.5) * 0.8, rand() * Math.PI, (rand() - 0.5) * 0.8);
            hopperOffset.add(rock);
        }

        const crysGeo = makeFaceted(makeLatheProfile([
            [0, 0], [0.055 * S, 0], [0.068 * S, 0.08 * S], [0.042 * S, 0.22 * S], [0, 0.28 * S]
        ], 6));
        const crystalSpecs = [
            [-0.14, 0.96, 0.16, 0.22, -0.18, 1.05],
            [0.16, 0.98, 0.08, -0.16, 0.26, 1.15],
            [-0.04, 1.02, -0.14, 0.14, 0.22, 0.95],
            [0.22, 0.90, -0.20, -0.24, -0.15, 0.88],
            [-0.22, 0.88, -0.04, 0.28, 0.12, 0.90]
        ];
        for (const [idx, [cx, cy, cz, rX, rZ, sc]] of crystalSpecs.entries()) {
            const crys = makeMesh(`ore_crystal_${idx}`, crysGeo, matCrystal, false);
            crys.position.set(cx * S, L.hopBotY + cy * L.hopH, cz * L.hopL * 0.72);
            crys.rotation.set(rX, idx * 1.1, rZ);
            crys.scale.setScalar(sc);
            hopperOffset.add(crys);
        }
        crysGeo.dispose();

        // Miner's Pickaxe embedded heroically in the ore pile (asymmetric silhouette)
        const pickHandle = makeMesh('pickaxe_handle', makeRoundedBox(0.036 * S, 0.68 * S, 0.042 * S, 0.012 * S, 2, 2.4), matWood);
        pickHandle.position.set(0.14 * S, L.hopBotY + L.hopH * 1.08, 0.18 * S);
        pickHandle.rotation.set(-0.24, 0.35, -0.32);
        const pickCollar = makeMesh('pickaxe_collar', makeRoundedBox(0.068 * S, 0.075 * S, 0.068 * S, 0.012 * S, 2, 2.4), matChassis);
        pickCollar.position.set(0, 0.28 * S, 0);
        const pickHeadGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [-0.24 * S, 0.24 * S, 0],
            [-0.08 * S, 0.29 * S, 0],
            [0.08 * S, 0.29 * S, 0],
            [0.24 * S, 0.24 * S, 0]
        ], [0.008 * S, 0.032 * S, 0.032 * S, 0.008 * S], 12, 6, { profile: 'rect', aspect: 0.72 }));
        const pickHead = makeMesh('pickaxe_head', pickHeadGeo, matWheelIron);
        pickHandle.add(pickCollar, pickHead);
        hopperOffset.add(pickHandle);
    }

    // ---- 6. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.frameY + 0.04 * S, -L.length * 0.5 - 0.08 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('cargo_slot_1', hopperOffset, [0, L.hopBotY + L.hopH * 0.45, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(chassisPivot, { name: 'col_cart_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(hopperOffset, { name: 'col_cart_hopper', type: 'box', parentNode: hopperOffset, layer: 'vehicle' });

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