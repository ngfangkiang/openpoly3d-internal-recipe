// Asset: bakery_delivery_bike | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center
// Stylized European bakery cargo bicycle with openable rear pastry box, front wicker bread basket, brass lamp & articulated steering/crank.

export const meta = {
    id: 'bakery_delivery_bike',
    name: 'Bakery Delivery Bike',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_cargo_box', 'steerable_handlebars'],
    sceneTags: ['vehicle', 'bike', 'bicycle', 'bakery', 'delivery', 'cargo', 'cozy', 'urban'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cream_boulangerie', options: ['cream_boulangerie', 'mint_patisserie', 'terracotta_hearth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbaseLength: { type: 'number', group: 'proportion', default: 1.28, min: 1.14, max: 1.42, step: 0.07 },
        hasFrontBasket: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Boulangerie Classic', values: { colorway: 'cream_boulangerie', accentColor: '', wheelbaseLength: 1.28, hasFrontBasket: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Express Courier', values: { colorway: 'terracotta_hearth', accentColor: '', wheelbaseLength: 1.14, hasFrontBasket: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Market Open', values: { colorway: 'mint_patisserie', accentColor: '', wheelbaseLength: 1.42, hasFrontBasket: true, openAmount: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Dawn Baker Run', values: { colorway: 'cream_boulangerie', accentColor: '#FF9E2C', wheelbaseLength: 1.28, hasFrontBasket: true, openAmount: 0.2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sleek Patisserie Open', values: { colorway: 'mint_patisserie', accentColor: '#FF6B6B', wheelbaseLength: 1.35, hasFrontBasket: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_bakery_shopfront', 'vintage_coffee_cart', 'french_baguette_basket', 'cobblestone_market_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
        makeTaperedTube, makeRecessedPanel, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cream_boulangerie', 'mint_patisserie', 'terracotta_hearth'], 'cream_boulangerie');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbaseLength = clamp(options.wheelbaseLength, 1.14, 1.42, 1.28);
    const hasFrontBasket = options.hasFrontBasket !== undefined ? Boolean(options.hasFrontBasket) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbaseLength, hasFrontBasket, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cream_boulangerie: {
            frame: '#C94438', box: '#F6EBD8', wood: '#9C6B3F', leather: '#6B3E26',
            awning: '#B8332A', stripe: '#FFF6E5', light: '#FFAD42', badgeBg: '#3E2723'
        },
        mint_patisserie: {
            frame: '#5FA896', box: '#FFF5E8', wood: '#A87648', leather: '#7A4928',
            awning: '#D96B7C', stripe: '#FFF8EE', light: '#FFE082', badgeBg: '#2C4A43'
        },
        terracotta_hearth: {
            frame: '#3B4D5E', box: '#D97B48', wood: '#7D4E2A', leather: '#4D2C19',
            awning: '#C94438', stripe: '#F7E7CE', light: '#FF9E2C', badgeBg: '#2B3540'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cream_boulangerie;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        wheelbase: wheelbaseLength * S,
        rWheel: 0.34 * S,
        rTireTube: 0.044 * S,
        rRim: 0.305 * S,
        rHub: 0.042 * S,
        frontAxleZ: wheelbaseLength * 0.52 * S,
        rearAxleZ: -wheelbaseLength * 0.48 * S,
        forkCrownY: 0.72 * S,
        forkHalfW: 0.068 * S,
        rearForkHalfW: 0.078 * S,
        headTubeTopY: 0.94 * S,
        headTubeBotY: 0.71 * S,
        headTubeZ: wheelbaseLength * 0.52 * S - 0.04 * S,
        stemTopY: 1.07 * S,
        handlebarW: 0.62 * S,
        bbY: 0.32 * S,
        bbZ: -0.02 * S,
        seatClusterY: 0.77 * S,
        seatClusterZ: -0.18 * S,
        saddleY: 0.93 * S,
        saddleZ: -0.22 * S,
        boxW: 0.48 * S,
        boxH: 0.44 * S,
        boxD: 0.56 * S,
        boxBotY: 0.75 * S,
        boxCenterZ: -wheelbaseLength * 0.48 * S - 0.04 * S,
        boxTopY: 1.19 * S,
        boxRearZ: -wheelbaseLength * 0.48 * S - 0.04 * S - 0.28 * S,
        boxFrontZ: -wheelbaseLength * 0.48 * S - 0.04 * S + 0.28 * S,
        basketW: 0.36 * S,
        basketH: 0.24 * S,
        basketD: 0.26 * S,
        basketY: 0.85 * S,
        basketZ: wheelbaseLength * 0.52 * S + 0.16 * S,
        rLamp: 0.056 * S,
        rBell: 0.028 * S,
        hasFrontBasket
    });

    const smoothN = roleProfile.smoothness || 2.4;
    const matFrame = makeMat('mat_bike_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.24, metalness: 0.16, hdrClearcoat: 0.78, weathering: 'subtle'
    });
    const matBoxPaint = makeMat('mat_bakery_box', 'primary_surface', {
        color: pal.box, roughness: 0.38, metalness: 0.06, hdrClearcoat: 0.40, weathering: 'subtle'
    });
    const matWood = makeMat('mat_bakery_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matWicker = makeMat('mat_wicker_basket', 'wood_natural', {
        color: '#C79A5B', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matLeather = makeMat('mat_bike_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matAwning = makeMat('mat_bakery_awning', 'cloth_accent', {
        color: pal.awning, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStripe = makeMat('mat_bakery_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_bike_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_bike_chrome', 'metal_hardware', {
        color: '#D0D8E0', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDarkIron = makeMat('mat_bike_iron', 'metal_hardware', {
        color: '#343A42', roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82
    });
    const matTire = makeMat('mat_bike_tire', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matTireWall = makeMat('mat_bike_tirewall', 'secondary_trim', {
        color: '#EDE3CE', roughness: 0.82, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_bike_rim', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matBreadCrust = makeMat('mat_bread_crust', 'organic_skin', {
        color: '#D48A3B', roughness: 0.76, metalness: 0.0, microKind: 'cork'
    });
    const matBreadCrumb = makeMat('mat_bread_crumb', 'organic_skin', {
        color: '#F3D299', roughness: 0.84, metalness: 0.0
    });
    const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
        color: '#E8F7FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matHeadLight = makeMat('mat_headlamp_glow', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.04,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_taillamp_glow', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.04,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });

    const matSideSign = makeCanvasDecal('mat_bakery_side_sign', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 2;
        ctx.strokeRect(28, 28, w - 56, h - 56);
        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.fillText('BOULANGERIE', w * 0.5, h * 0.36, w - 80);
        ctx.fillStyle = '#E8B85A';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('FRESH ARTISAN BREAD', w * 0.5, h * 0.62, w - 90);
        ctx.fillStyle = '#F3D299';
        ctx.font = '20px Georgia, serif';
        ctx.fillText('• WARM DAILY DELIVERY •', w * 0.5, h * 0.80, w - 90);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.05 });

    const matRearSign = makeCanvasDecal('mat_bakery_rear_sign', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 7;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#FFDF9E';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 44px Georgia, serif';
        ctx.fillText('PAIN CHAUD', w * 0.5, h * 0.38, w - 80);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('NO. 24 · EXPRESS', w * 0.5, h * 0.72, w - 80);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cream_boulangerie;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_bike_frame) matByName.mat_bike_frame.color.set(p.frame);
        if (matByName.mat_bakery_box) matByName.mat_bakery_box.color.set(p.box);
        if (matByName.mat_bakery_wood) matByName.mat_bakery_wood.color.set(p.wood);
        if (matByName.mat_bike_leather) matByName.mat_bike_leather.color.set(p.leather);
        if (matByName.mat_bakery_awning) matByName.mat_bakery_awning.color.set(p.awning);
        if (matByName.mat_bakery_stripe) matByName.mat_bakery_stripe.color.set(p.stripe);
        if (matByName.mat_headlamp_glow) {
            matByName.mat_headlamp_glow.color.set(lx);
            setDayEmissive(matByName.mat_headlamp_glow, lx, 0.30);
            setNightEmissive(matByName.mat_headlamp_glow, lx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-14, 14] }
    }));

    function buildSpokedWheel(prefix, parentPivot) {
        const tireGeo = new THREE.TorusGeometry(L.rWheel - L.rTireTube, L.rTireTube, 12, 28);
        tireGeo.rotateY(Math.PI * 0.5);
        const tire = makeMesh(`${prefix}_tire`, tireGeo, matTire);
        tireGeo.dispose();

        const wallGeo = new THREE.TorusGeometry(L.rWheel - L.rTireTube * 1.18, L.rTireTube * 0.62, 8, 24);
        wallGeo.rotateY(Math.PI * 0.5);
        const wall = makeMesh(`${prefix}_sidewall`, wallGeo, matTireWall);
        wallGeo.dispose();

        const rimGeo = new THREE.TorusGeometry(L.rRim - 0.014 * S, 0.017 * S, 8, 24);
        rimGeo.rotateY(Math.PI * 0.5);
        const rim = makeMesh(`${prefix}_rim`, rimGeo, matRim);
        rimGeo.dispose();

        const hubGeo = makeLatheProfile([
            [0, -0.056 * S], [L.rHub * 0.72, -0.056 * S], [L.rHub, -0.036 * S],
            [L.rHub * 0.78, -0.018 * S], [L.rHub * 0.78, 0.018 * S],
            [L.rHub, 0.036 * S], [L.rHub * 0.72, 0.056 * S], [0, 0.056 * S]
        ], 12);
        hubGeo.rotateZ(Math.PI * 0.5);
        const hub = makeMesh(`${prefix}_hub`, hubGeo, matRim);
        hubGeo.dispose();

        parentPivot.add(tire, wall, rim, hub);

        const spokeCount = 10;
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const sideSgn = i % 2 === 0 ? 1 : -1;
            const pA = [sideSgn * 0.034 * S, Math.sin(ang) * L.rHub * 0.7, Math.cos(ang) * L.rHub * 0.7];
            const pB = [0, Math.sin(ang + 0.16) * (L.rRim - 0.014 * S), Math.cos(ang + 0.16) * (L.rRim - 0.014 * S)];
            makeStrutBetween(`${prefix}_spoke_${i}`, pA, pB, 0.0045 * S, matRim, {
                embed: 0.008 * S, radialSeg: 5, shadow: false, parent: parentPivot
            });
        }
    }

    // --- Main Step-Through Steel Frame ---
    const headTubeGeo = makeTaperedTube(
        [[0, L.headTubeBotY, L.headTubeZ + 0.02 * S], [0, L.headTubeTopY, L.headTubeZ - 0.02 * S]],
        [0.028 * S, 0.028 * S], 6, 12
    );
    const headTube = markNamedPart(makeMesh('frame_head_tube', headTubeGeo, matFrame));
    headTubeGeo.dispose();
    chassisPivot.add(headTube);

    const headBadge = makeMesh('head_tube_badge', makeRoundedBox(0.036 * S, 0.068 * S, 0.014 * S, 0.006 * S, 2, 2.5), matBrass);
    headBadge.position.set(0, (L.headTubeBotY + L.headTubeTopY) * 0.5, L.headTubeZ + 0.024 * S);
    chassisPivot.add(headBadge);

    const downTubeGeo = makeTaperedTube([
        [0, L.headTubeBotY + 0.04 * S, L.headTubeZ],
        [0, L.bbY + 0.18 * S, L.headTubeZ * 0.45],
        [0, L.bbY + 0.02 * S, L.bbZ + 0.04 * S],
        [0, L.bbY, L.bbZ]
    ], [0.024 * S, 0.024 * S, 0.025 * S, 0.026 * S], 14, 10);
    const topStepTubeGeo = makeTaperedTube([
        [0, L.headTubeTopY - 0.05 * S, L.headTubeZ - 0.01 * S],
        [0, L.bbY + 0.30 * S, L.headTubeZ * 0.35],
        [0, L.bbY + 0.16 * S, L.seatClusterZ * 0.45],
        [0, L.seatClusterY - 0.18 * S, L.seatClusterZ + 0.04 * S]
    ], [0.020 * S, 0.020 * S, 0.020 * S, 0.021 * S], 14, 10);
    const seatTubeGeo = makeTaperedTube([
        [0, L.bbY, L.bbZ],
        [0, L.seatClusterY, L.seatClusterZ]
    ], [0.025 * S, 0.023 * S], 8, 10);
    chassisPivot.add(
        markNamedPart(makeMesh('frame_down_tube', downTubeGeo, matFrame)),
        makeMesh('frame_step_tube', topStepTubeGeo, matFrame),
        makeMesh('frame_seat_tube', seatTubeGeo, matFrame)
    );
    downTubeGeo.dispose();
    topStepTubeGeo.dispose();
    seatTubeGeo.dispose();

    const bbShellGeo = makeLatheProfile([
        [0, -0.052 * S], [0.036 * S, -0.052 * S], [0.038 * S, 0], [0.036 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    bbShellGeo.rotateZ(Math.PI * 0.5);
    const bbShell = makeMesh('frame_bb_shell', bbShellGeo, matFrame);
    bbShell.position.set(0, L.bbY, L.bbZ);
    chassisPivot.add(bbShell);
    bbShellGeo.dispose();

    // Rear stays & axle bridge
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`frame_chainstay_${tag}`, [sgn * 0.032 * S, L.bbY, L.bbZ], [sgn * L.rearForkHalfW, L.rWheel, L.rearAxleZ], [0.015 * S, 0.012 * S], matFrame, { embed: 0.018 * S, parent: chassisPivot });
        makeStrutBetween(`frame_seatstay_${tag}`, [sgn * 0.022 * S, L.seatClusterY - 0.04 * S, L.seatClusterZ], [sgn * L.rearForkHalfW, L.rWheel, L.rearAxleZ], [0.013 * S, 0.011 * S], matFrame, { embed: 0.018 * S, parent: chassisPivot });
    }
    makeStrutBetween('rear_axle_shaft', [-L.rearForkHalfW - 0.012 * S, L.rWheel, L.rearAxleZ], [L.rearForkHalfW + 0.012 * S, L.rWheel, L.rearAxleZ], 0.014 * S, matDarkIron, { embed: 0.01 * S, parent: chassisPivot });

    // Rear fender
    const rearFenderGeo = new THREE.TorusGeometry(L.rWheel + 0.032 * S, 0.036 * S, 8, 22, Math.PI * 0.92);
    rearFenderGeo.rotateY(Math.PI * 0.5);
    rearFenderGeo.scale(1.15, 1.0, 1.0);
    const rearFender = makeMesh('rear_fender', rearFenderGeo, matFrame);
    rearFender.position.set(0, L.rWheel, L.rearAxleZ);
    rearFender.rotation.x = -0.14;
    chassisPivot.add(rearFender);
    rearFenderGeo.dispose();

    // Right-side painted chain guard (Hero Asymmetry)
    const cgPts = [
        [0, 0.088 * S], [L.bbZ - L.rearAxleZ, 0.056 * S],
        [L.bbZ - L.rearAxleZ + 0.03 * S, 0],
        [L.bbZ - L.rearAxleZ, -0.056 * S],
        [0, -0.088 * S], [-0.072 * S, -0.058 * S], [-0.084 * S, 0], [-0.072 * S, 0.058 * S]
    ];
    const chainGuardGeo = makeBeveledExtrude(cgPts, 0.034 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const chainGuard = markNamedPart(makeMesh('chain_guard_r', chainGuardGeo, matFrame));
    chainGuard.rotation.y = Math.PI;
    chainGuard.position.set(-0.074 * S, L.bbY + 0.01 * S, L.bbZ);
    chassisPivot.add(chainGuard);
    chainGuardGeo.dispose();

    // Left-side brass kickstand & leather frame pouch (Hero Asymmetry)
    makeStrutBetween('kickstand_leg_l', [0.055 * S, L.bbY - 0.02 * S, L.bbZ - 0.05 * S], [0.16 * S, 0.035 * S, L.bbZ - 0.22 * S], [0.011 * S, 0.009 * S], matDarkIron, { embed: 0.016 * S, parent: chassisPivot });
    const kickFoot = makeMesh('kickstand_foot_l', makeRoundedBox(0.036 * S, 0.018 * S, 0.052 * S, 0.005 * S, 1, 2.4), matBrass);
    kickFoot.position.set(0.16 * S, 0.035 * S, L.bbZ - 0.22 * S);
    chassisPivot.add(kickFoot);

    const framePouch = makeMesh('leather_tool_pouch_l', makeRoundedBox(0.058 * S, 0.12 * S, 0.16 * S, 0.016 * S, 2, smoothN), matLeather);
    framePouch.position.set(0.044 * S, L.bbY + 0.23 * S, L.headTubeZ * 0.36);
    framePouch.rotation.x = 0.42;
    const pouchBuckle = makeMesh('tool_pouch_buckle_l', makeRoundedBox(0.064 * S, 0.026 * S, 0.024 * S, 0.005 * S, 1, 2.4), matBrass);
    pouchBuckle.position.set(0.046 * S, L.bbY + 0.22 * S, L.headTubeZ * 0.36);
    chassisPivot.add(framePouch, pouchBuckle);

    // Seatpost & Sprung Leather Saddle
    makeStrutBetween('seat_post', [0, L.seatClusterY - 0.02 * S, L.seatClusterZ], [0, L.saddleY - 0.03 * S, L.saddleZ], 0.016 * S, matChrome, { embed: 0.02 * S, parent: chassisPivot });
    const saddleGeo = makeSmoothBlob(0.115 * S, { wSeg: 14, hSeg: 10, amp: 0.03, scaleX: 1.05, scaleY: 0.42, scaleZ: 1.48, seed: 11 });
    const saddle = markNamedPart(makeMesh('leather_saddle', saddleGeo, matLeather));
    saddle.position.set(0, L.saddleY, L.saddleZ);
    chassisPivot.add(saddle);
    saddleGeo.dispose();

    for (const sgn of [-1, 1]) {
        const springGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.026 * S, 0.018 * S], [0.018 * S, 0.034 * S],
            [0.026 * S, 0.052 * S], [0.022 * S, 0.068 * S], [0, 0.068 * S]
        ], 10);
        const spring = makeMesh(`saddle_spring_${sgn > 0 ? 'l' : 'r'}`, springGeo, matBrass);
        spring.position.set(sgn * 0.062 * S, L.saddleY - 0.072 * S, L.saddleZ - 0.06 * S);
        chassisPivot.add(spring);
        springGeo.dispose();
    }

    // --- Rear Wheel Pivot ---
    const wheelRPivot = markNamedPart(mountPivotAtLocal('wheel_r_pivot', chassisPivot, [0, L.rWheel, L.rearAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildSpokedWheel('wheel_r', wheelRPivot);

    // --- Crank & Pedal Pivot ---
    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', chassisPivot, [0, L.bbY, L.bbZ], {
        role: 'crank_spin', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const sprocketGeo = makeBeveledExtrude(makeCogPoints(14, 0.088 * S, 0.070 * S, 0.48), 0.012 * S, 0.002 * S, { axis: 'x' });
    const sprocket = makeMesh('crank_sprocket', sprocketGeo, matChrome);
    sprocket.position.set(-0.058 * S, 0, 0);
    crankPivot.add(sprocket);
    sprocketGeo.dispose();

    for (const [tag, sgn, dirY] of [['l', 1, 1], ['r', -1, -1]]) {
        makeStrutBetween(`crank_arm_${tag}`, [sgn * 0.062 * S, 0, 0], [sgn * 0.082 * S, dirY * 0.145 * S, 0], 0.011 * S, matChrome, { embed: 0.012 * S, parent: crankPivot });
        const pedal = makeMesh(`pedal_${tag}`, makeRoundedBox(0.095 * S, 0.026 * S, 0.068 * S, 0.006 * S, 1, 2.4), matDarkIron);
        pedal.position.set(sgn * 0.128 * S, dirY * 0.145 * S, 0);
        crankPivot.add(pedal);
    }

    // --- Rear Cargo Rack & Openable Wooden Bakery Box ---
    const cargoGroup = makeGroup('bakery_cargo_group');
    chassisPivot.add(cargoGroup);

    const rackDeck = makeMesh('rear_rack_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.04 * S, 0.032 * S, L.boxD + 0.04 * S, 0.010 * S, 2, 2.5)), matDarkIron);
    rackDeck.position.set(0, L.boxBotY - 0.012 * S, L.boxCenterZ);
    cargoGroup.add(rackDeck);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rack_stay_rear_${tag}`, [sgn * L.rearForkHalfW, L.rWheel + 0.01 * S, L.rearAxleZ], [sgn * (L.boxW * 0.42), L.boxBotY, L.boxRearZ + 0.06 * S], 0.011 * S, matDarkIron, { embed: 0.02 * S, parent: cargoGroup });
        makeStrutBetween(`rack_stay_front_${tag}`, [sgn * L.rearForkHalfW, L.rWheel + 0.01 * S, L.rearAxleZ], [sgn * (L.boxW * 0.42), L.boxBotY, L.boxFrontZ - 0.06 * S], 0.011 * S, matDarkIron, { embed: 0.02 * S, parent: cargoGroup });
        makeStrutBetween(`rack_brace_seat_${tag}`, [sgn * 0.024 * S, L.seatClusterY - 0.02 * S, L.seatClusterZ], [sgn * (L.boxW * 0.34), L.boxBotY + 0.02 * S, L.boxFrontZ - 0.02 * S], 0.010 * S, matDarkIron, { embed: 0.02 * S, parent: cargoGroup });
    }

    // Hollow 5-wall bakery box so opening lid reveals warm bread inside
    const wallT = 0.026 * S;
    const boxFloor = makeMesh('bakery_box_floor', makeRoundedBox(L.boxW, wallT, L.boxD, 0.006 * S, 1, 2.4), matWood);
    boxFloor.position.set(0, L.boxBotY + wallT * 0.5, L.boxCenterZ);
    const boxWallL = markNamedPart(makeMesh('bakery_box_wall_l', bakeConvexEdgeHighlight(makeRoundedBox(wallT, L.boxH, L.boxD, 0.008 * S, 2, smoothN)), matBoxPaint));
    boxWallL.position.set(L.boxW * 0.5 - wallT * 0.5, L.boxBotY + L.boxH * 0.5, L.boxCenterZ);
    const boxWallR = markNamedPart(makeMesh('bakery_box_wall_r', bakeConvexEdgeHighlight(makeRoundedBox(wallT, L.boxH, L.boxD, 0.008 * S, 2, smoothN)), matBoxPaint));
    boxWallR.position.set(-L.boxW * 0.5 + wallT * 0.5, L.boxBotY + L.boxH * 0.5, L.boxCenterZ);
    const boxWallFront = makeMesh('bakery_box_wall_front', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - wallT * 1.4, L.boxH, wallT, 0.008 * S, 2, smoothN)), matBoxPaint);
    boxWallFront.position.set(0, L.boxBotY + L.boxH * 0.5, L.boxFrontZ - wallT * 0.5);
    const boxWallRear = markNamedPart(makeMesh('bakery_box_wall_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - wallT * 1.4, L.boxH, wallT, 0.008 * S, 2, smoothN)), matBoxPaint));
    boxWallRear.position.set(0, L.boxBotY + L.boxH * 0.5, L.boxRearZ + wallT * 0.5);
    cargoGroup.add(boxFloor, boxWallL, boxWallR, boxWallFront, boxWallRear);

    // Timber corner posts & brass trim bands
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`box_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.038 * S, L.boxH + 0.012 * S, 0.038 * S, 0.008 * S, 1, 2.5), matWood);
            post.position.set(sx * (L.boxW * 0.5 - 0.010 * S), L.boxBotY + L.boxH * 0.5, L.boxCenterZ + sz * (L.boxD * 0.5 - 0.010 * S));
            cargoGroup.add(post);
        }
    }
    const brassBandBot = makeMesh('box_brass_band_bot', makeRoundedBox(L.boxW + 0.014 * S, 0.026 * S, L.boxD + 0.014 * S, 0.006 * S, 1, 2.5), matBrass);
    brassBandBot.position.set(0, L.boxBotY + 0.028 * S, L.boxCenterZ);
    cargoGroup.add(brassBandBot);

    // 512px Bakery Signage Decals on Left, Right, and Rear box panels
    mountSurfaceDecal('decal_bakery_l', boxWallL, matSideSign, [L.boxD * 0.78, L.boxH * 0.58], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cargoGroup });
    mountSurfaceDecal('decal_bakery_r', boxWallR, matSideSign, [L.boxD * 0.78, L.boxH * 0.58], { face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cargoGroup });
    mountSurfaceDecal('decal_bakery_rear', boxWallRear, matRearSign, [L.boxW * 0.76, L.boxH * 0.54], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cargoGroup });

    // Rear Ruby Tail Lamp mounted on box rear below decal
    const tailHousing = makeMesh('taillamp_housing', makeRecessedPanel(0.11 * S, 0.068 * S, 0.044 * S, 0.014 * S, 0.018 * S, 0.006 * S), matBrass);
    tailHousing.rotation.y = Math.PI;
    tailHousing.position.set(0, L.boxBotY + 0.08 * S, L.boxRearZ - 0.012 * S);
    const tailLens = makeMesh('taillamp_lens', makeRoundedBox(0.074 * S, 0.036 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
    tailLens.position.set(0, L.boxBotY + 0.08 * S, L.boxRearZ - 0.028 * S);
    cargoGroup.add(tailHousing, tailLens);

    // Interior Bread Tray & Fresh Loaves (visible when lid opens!)
    const innerTray = makeMesh('bakery_inner_tray', makeRoundedBox(L.boxW - 0.09 * S, 0.024 * S, L.boxD - 0.09 * S, 0.006 * S, 1, 2.4), matBreadCrumb);
    innerTray.position.set(0, L.boxBotY + 0.14 * S, L.boxCenterZ);
    cargoGroup.add(innerTray);

    for (let i = 0; i < 3; i++) {
        const loafGeo = makeSmoothBlob(0.085 * S, { wSeg: 12, hSeg: 8, amp: 0.04, scaleX: 1.65, scaleY: 0.72, scaleZ: 0.88, seed: 30 + i * 7 });
        const loaf = makeMesh(`interior_sourdough_${i}`, loafGeo, matBreadCrust);
        loaf.position.set((rand() - 0.5) * 0.02 * S, L.boxBotY + 0.21 * S, L.boxCenterZ + (i - 1) * 0.145 * S);
        loaf.rotation.y = (rand() - 0.5) * 0.18;
        cargoGroup.add(loaf);
        loafGeo.dispose();
    }

    // --- Hinged Rear Bakery Box Lid Pivot ---
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', chassisPivot, [0, L.boxTopY, L.boxRearZ], {
        role: 'cargo_lid', axes: ['x'], limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-openAmount * 1.12, 0, 0] });

    const lidRim = makeMesh('bakery_lid_rim', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.036 * S, 0.044 * S, L.boxD + 0.036 * S, 0.012 * S, 2, smoothN)), matWood);
    lidRim.position.set(0, 0.018 * S, L.boxD * 0.5);
    const lidDome = makeMesh('bakery_lid_dome', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.02 * S, 0.068 * S, L.boxD - 0.02 * S, 0.024 * S, 2, smoothN, 0.88)), matBoxPaint);
    lidDome.position.set(0, 0.056 * S, L.boxD * 0.5);
    lidOffset.add(lidRim, lidDome);

    // Striped bakery awning top slats on lid
    const stripeCount = 5;
    const stripeW = (L.boxW - 0.06 * S) / stripeCount;
    for (let i = 0; i < stripeCount; i++) {
        const sMesh = makeMesh(`lid_awning_stripe_${i}`, makeRoundedBox(stripeW - 0.004 * S, 0.020 * S, L.boxD - 0.06 * S, 0.006 * S, 1, 2.4), i % 2 === 0 ? matAwning : matStripe);
        sMesh.position.set(-L.boxW * 0.5 + 0.03 * S + stripeW * (i + 0.5), 0.092 * S, L.boxD * 0.5);
        lidOffset.add(sMesh);
    }

    // Brass rear hinges & front latch clasp
    for (const sgn of [-1, 1]) {
        const hinge = makeMesh(`lid_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.048 * S, 0.036 * S, 0.026 * S, 0.006 * S, 1, 2.4), matBrass);
        hinge.position.set(sgn * (L.boxW * 0.30), 0.005 * S, 0.006 * S);
        lidOffset.add(hinge);
    }
    const frontLatch = makeMesh('lid_front_clasp', makeRoundedBox(0.068 * S, 0.056 * S, 0.028 * S, 0.007 * S, 1, 2.4), matBrass);
    frontLatch.position.set(0, 0.002 * S, L.boxD + 0.016 * S);
    lidOffset.add(frontLatch);

    // --- Front Steering Pivot (Fork, Handlebars, Headlamp, Optional Bread Basket, Front Wheel) ---
    const steerPivot = markNamedPart(mountPivotAtLocal('steer_f_pivot', chassisPivot, [0, L.forkCrownY, L.frontAxleZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-38, 38] }
    }));

    const crownMesh = makeMesh('front_fork_crown', makeRoundedBox(L.forkHalfW * 2.35, 0.042 * S, 0.062 * S, 0.012 * S, 2, 2.5), matFrame);
    crownMesh.position.set(0, 0, 0);
    steerPivot.add(crownMesh);

    const dropY = L.rWheel - L.forkCrownY;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`front_fork_blade_${tag}`, [sgn * L.forkHalfW * 0.85, 0, 0], [sgn * L.forkHalfW, dropY, 0], [0.016 * S, 0.012 * S], matFrame, { embed: 0.018 * S, parent: steerPivot });
    }
    makeStrutBetween('front_axle_shaft', [-L.forkHalfW - 0.012 * S, dropY, 0], [L.forkHalfW + 0.012 * S, dropY, 0], 0.014 * S, matDarkIron, { embed: 0.01 * S, parent: steerPivot });

    const frontFenderGeo = new THREE.TorusGeometry(L.rWheel + 0.032 * S, 0.036 * S, 8, 22, Math.PI * 0.88);
    frontFenderGeo.rotateY(Math.PI * 0.5);
    frontFenderGeo.scale(1.15, 1.0, 1.0);
    const frontFender = makeMesh('front_fender', frontFenderGeo, matFrame);
    frontFender.position.set(0, dropY, 0);
    frontFender.rotation.x = 0.08;
    steerPivot.add(frontFender);
    frontFenderGeo.dispose();

    // Stem & Swept Cruiser Handlebars
    const stemTopRelY = L.stemTopY - L.forkCrownY;
    makeStrutBetween('handlebar_stem', [0, 0, -0.01 * S], [0, stemTopRelY, -0.04 * S], 0.016 * S, matChrome, { embed: 0.02 * S, parent: steerPivot });
    const stemClamp = makeMesh('stem_clamp', makeRoundedBox(0.056 * S, 0.044 * S, 0.052 * S, 0.010 * S, 1, 2.5), matBrass);
    stemClamp.position.set(0, stemTopRelY, -0.04 * S);
    steerPivot.add(stemClamp);

    const barGeo = makeTaperedTube([
        [-L.handlebarW * 0.5, stemTopRelY + 0.02 * S, -0.18 * S],
        [-L.handlebarW * 0.34, stemTopRelY + 0.035 * S, -0.06 * S],
        [0, stemTopRelY, -0.04 * S],
        [L.handlebarW * 0.34, stemTopRelY + 0.035 * S, -0.06 * S],
        [L.handlebarW * 0.5, stemTopRelY + 0.02 * S, -0.18 * S]
    ], [0.013 * S, 0.014 * S, 0.015 * S, 0.014 * S, 0.013 * S], 18, 10);
    steerPivot.add(markNamedPart(makeMesh('cruiser_handlebars', barGeo, matChrome)));
    barGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gripGeo = makeTaperedTube([
            [sgn * L.handlebarW * 0.40, stemTopRelY + 0.028 * S, -0.10 * S],
            [sgn * L.handlebarW * 0.51, stemTopRelY + 0.018 * S, -0.19 * S]
        ], [0.020 * S, 0.022 * S], 6, 10);
        steerPivot.add(makeMesh(`handlebar_grip_${tag}`, gripGeo, matLeather));
        gripGeo.dispose();
    }

    // Asymmetric Right-Side Brass Bell
    const bellGeo = makeLatheProfile([
        [0, 0], [L.rBell * 0.5, 0], [L.rBell, 0.008 * S], [L.rBell * 0.92, 0.022 * S], [L.rBell * 0.45, 0.032 * S], [0, 0.034 * S]
    ], 12);
    const brassBell = makeMesh('handlebar_brass_bell_r', bellGeo, matBrass);
    brassBell.position.set(-0.14 * S, stemTopRelY + 0.032 * S, -0.055 * S);
    steerPivot.add(brassBell);
    bellGeo.dispose();

    // Vintage Brass Bullet Headlamp
    const lampZ = hasFrontBasket ? (L.basketZ - L.frontAxleZ + L.basketD * 0.52) : 0.095 * S;
    const lampY = hasFrontBasket ? (L.basketY - L.forkCrownY - L.basketH * 0.34) : 0.065 * S;
    makeStrutBetween('headlamp_bracket', [0, 0.015 * S, 0.015 * S], [0, lampY, lampZ - 0.035 * S], 0.009 * S, matBrass, { embed: 0.016 * S, parent: steerPivot });

    const lampBodyGeo = makeLatheProfile([
        [0, -0.065 * S], [L.rLamp * 0.45, -0.056 * S], [L.rLamp * 0.88, -0.024 * S],
        [L.rLamp, 0.016 * S], [L.rLamp * 0.96, 0.042 * S], [L.rLamp * 0.82, 0.042 * S], [0, 0.034 * S]
    ], 14);
    lampBodyGeo.rotateX(Math.PI * 0.5);
    const lampBody = markNamedPart(makeMesh('vintage_headlamp_housing', lampBodyGeo, matBrass));
    lampBody.position.set(0, lampY, lampZ);
    lampBodyGeo.dispose();

    const lampCore = makeMesh('headlamp_emitter', makeSmoothBlob(L.rLamp * 0.74, { wSeg: 10, hSeg: 8, scaleZ: 0.38 }), matHeadLight, false);
    lampCore.position.set(0, lampY, lampZ + 0.034 * S);
    const lampLens = makeMesh('headlamp_glass_lens', makeSmoothBlob(L.rLamp * 0.84, { wSeg: 12, hSeg: 8, scaleZ: 0.44 }), matGlass, false);
    lampLens.position.set(0, lampY, lampZ + 0.040 * S);
    steerPivot.add(lampBody, lampCore, lampLens);

    // Optional Front Wicker Bread Basket + Peeking Baguettes & Croissants (Structure Knob!)
    if (hasFrontBasket) {
        const bRelY = L.basketY - L.forkCrownY;
        const bRelZ = L.basketZ - L.frontAxleZ;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`front_rack_stay_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.forkHalfW, dropY + 0.02 * S, 0], [sgn * L.basketW * 0.38, bRelY - L.basketH * 0.46, bRelZ], 0.008 * S, matChrome, { embed: 0.015 * S, parent: steerPivot });
            makeStrutBetween(`front_rack_top_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.06 * S, stemTopRelY - 0.08 * S, -0.02 * S], [sgn * L.basketW * 0.34, bRelY + L.basketH * 0.25, bRelZ - L.basketD * 0.46], 0.008 * S, matChrome, { embed: 0.015 * S, parent: steerPivot });
        }

        const basketGeo = makeRecessedPanel(L.basketW, L.basketH, L.basketD, 0.028 * S, L.basketH * 0.72, 0.012 * S, { upAxis: '+y' });
        const basketMesh = markNamedPart(makeMesh('front_wicker_basket', basketGeo, matWicker));
        basketMesh.position.set(0, bRelY, bRelZ);
        steerPivot.add(basketMesh);
        basketGeo.dispose();

        const basketRim = makeMesh('front_basket_rim', makeRoundedBox(L.basketW + 0.024 * S, 0.026 * S, L.basketD + 0.024 * S, 0.008 * S, 1, 2.4), matLeather);
        basketRim.position.set(0, bRelY + L.basketH * 0.48, bRelZ);
        steerPivot.add(basketRim);

        // Golden Baguettes sticking out asymmetrically
        for (let i = 0; i < 2; i++) {
            const xOff = i === 0 ? -0.075 * S : 0.045 * S;
            const bagH = i === 0 ? 0.38 * S : 0.31 * S;
            const bagGeo = makeTaperedTube([
                [xOff, bRelY - 0.02 * S, bRelZ - 0.02 * S],
                [xOff + (i === 0 ? -0.03 * S : 0.04 * S), bRelY + bagH * 0.55, bRelZ + 0.01 * S],
                [xOff + (i === 0 ? -0.05 * S : 0.06 * S), bRelY + bagH, bRelZ + 0.03 * S]
            ], [0.022 * S, 0.036 * S, 0.018 * S], 10, 10);
            steerPivot.add(makeMesh(`basket_baguette_${i}`, bagGeo, matBreadCrust));
            bagGeo.dispose();
        }
        // Plump Croissant & Brioche Bun
        const bunGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.25, scaleY: 0.85, scaleZ: 1.0, seed: 55 });
        const bun = makeMesh('basket_brioche', bunGeo, matBreadCrust);
        bun.position.set(0.08 * S, bRelY + L.basketH * 0.44, bRelZ + 0.02 * S);
        steerPivot.add(bun);
        bunGeo.dispose();
    }

    // --- Front Wheel Pivot (Nested inside Steer Pivot) ---
    const wheelFPivot = markNamedPart(mountPivotAtLocal('wheel_f_pivot', steerPivot, [0, dropY, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildSpokedWheel('wheel_f', wheelFPivot);

    // --- Sockets & Colliders ---
    addSocket('driver_seat', chassisPivot, [0, L.saddleY + 0.055 * S, L.saddleZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.boxBotY + 0.24 * S, L.boxCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    if (hasFrontBasket) {
        addSocket('basket_slot', steerPivot, [0, L.basketY - L.forkCrownY + L.basketH * 0.36, L.basketZ - L.frontAxleZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addAutoCollider(chassisPivot, { name: 'col_bike_frame', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(cargoGroup, { name: 'col_bakery_box', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}