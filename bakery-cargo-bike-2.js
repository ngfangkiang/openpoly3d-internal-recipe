// Asset: bakery_cargo_bike | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'bakery_cargo_bike',
    name: 'Bakery Cargo Bike',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_display_case', 'merchant_cart'],
    sceneTags: ['vehicle', 'cargo_bike', 'bakery', 'trike', 'artisan', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'paris_cream', options: ['paris_cream', 'bistro_crimson', 'sage_artisan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cargoLength: { type: 'number', group: 'proportion', default: 1.12, min: 0.92, max: 1.32, step: 0.10 },
        hasAwning: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Parisian Bakery', values: { colorway: 'paris_cream', accentColor: '', cargoLength: 1.12, hasAwning: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Express', values: { colorway: 'sage_artisan', accentColor: '', cargoLength: 0.92, hasAwning: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Market Open', values: { colorway: 'bistro_crimson', accentColor: '', cargoLength: 1.32, hasAwning: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Evening Boulangerie', values: { colorway: 'bistro_crimson', accentColor: '#FF9E2C', cargoLength: 1.12, hasAwning: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Air Sage Trike', values: { colorway: 'sage_artisan', accentColor: '#FFBE0B', cargoLength: 1.22, hasAwning: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_bakery_stall', 'street_espresso_cart', 'pastry_display_crate', 'wooden_bistro_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFlaredRoof, makeStrutBetween,
        buildVehicleWheel, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['paris_cream', 'bistro_crimson', 'sage_artisan'], 'paris_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cargoLength = clamp(options.cargoLength, 0.92, 1.32, 1.12);
    const hasAwning = options.hasAwning !== undefined ? Boolean(options.hasAwning) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cargoLength, hasAwning, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        paris_cream: { frame: '#F3E8D2', wood: '#9C6B3F', awningA: '#C93B4B', awningB: '#FFF6E5', leather: '#6B3E26', brass: '#D4A24C', lamp: '#FF9E2C' },
        bistro_crimson: { frame: '#A82E3A', wood: '#7C502B', awningA: '#2D4F43', awningB: '#FFF5E1', leather: '#4F2D1B', brass: '#DFB05A', lamp: '#FFBE42' },
        sage_artisan: { frame: '#5D856B', wood: '#B07B4B', awningA: '#D47B38', awningB: '#FAF2E1', leather: '#633B22', brass: '#CCA04A', lamp: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.paris_cream;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const boxL = cargoLength * S;
    const boxW = 0.72 * S;
    const boxHalfW = boxW * 0.5;
    const boxBotY = 0.36 * S;
    const boxH = 0.54 * S;
    const boxTopY = boxBotY + boxH;
    const boxRearZ = -0.02 * S;
    const boxFrontZ = boxRearZ + boxL;
    const boxCenterZ = (boxRearZ + boxFrontZ) * 0.5;

    const L = strictLayout({
        S,
        rWheel: 0.30 * S,
        tireW: 0.095 * S,
        frontAxleZ: boxCenterZ + 0.04 * S,
        rearAxleZ: -0.96 * S,
        frontTrackHalfW: 0.54 * S,
        boxL,
        boxW,
        boxHalfW,
        boxBotY,
        boxH,
        boxTopY,
        boxRearZ,
        boxFrontZ,
        boxCenterZ,
        wallT: 0.036 * S,
        bbY: 0.31 * S,
        bbZ: -0.44 * S,
        saddleY: 0.95 * S,
        saddleZ: -0.58 * S,
        stemZ: boxRearZ - 0.07 * S,
        barY: 1.06 * S,
        awningY: boxTopY + 0.78 * S,
        lidHeight: 0.24 * S,
        hasAwning
    });

    const matFrame = makeMat('mat_bike_frame', 'primary_surface', { color: pal.frame, roughness: 0.24, metalness: 0.16, hdrClearcoat: 0.75 });
    const matWood = makeMat('mat_cargo_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matWoodDark = makeMat('mat_cargo_wood_dark', 'wood_natural', { color: '#6E4726', roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matBrass = makeMat('mat_bike_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matChrome = makeMat('mat_bike_chrome', 'metal_hardware', { color: '#CBD4DE', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matIron = makeMat('mat_bike_iron', 'secondary_trim', { color: '#2F353F', roughness: 0.62, metalness: 0.35, hdrMetalness: 0.65 });
    const matLeather = makeMat('mat_bike_leather', 'secondary_trim', { color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather' });
    const matWicker = makeMat('mat_bike_wicker', 'wood_natural', { color: '#C69658', roughness: 0.80, metalness: 0.02, microKind: 'woven_basket' });
    const matAwningA = makeMat('mat_awning_primary', 'cloth_accent', { color: pal.awningA, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matAwningB = makeMat('mat_awning_cream', 'cloth_accent', { color: pal.awningB, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matTire = makeMat('mat_bike_tire', 'secondary_trim', { color: '#242830', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_bike_rim', 'metal_hardware', { color: '#D4DCE4', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matHub = makeMat('mat_bike_hub', 'metal_hardware', { color: '#7D8692', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_bike_caliper', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.50, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_display_glass', 'glass_clear', { color: '#CBEBF8', roughness: 0.09, metalness: 0.14, transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false });
    const matBreadCrust = makeMat('mat_bread_crust', 'organic_skin', { color: '#C9843B', roughness: 0.78, metalness: 0.02, microKind: 'cork' });
    const matPastryGold = makeMat('mat_pastry_gold', 'organic_skin', { color: '#DDA148', roughness: 0.58, metalness: 0.02 });
    const matBerryGlaze = makeMat('mat_berry_glaze', 'emissive_core', { color: '#B82942', roughness: 0.14, metalness: 0.04 });
    const matChalkboard = makeMat('mat_chalkboard', 'secondary_trim', { color: '#252B2A', roughness: 0.88, metalness: 0.02 });

    const matHeadlight = makeMat('mat_headlight_lens', 'emissive_core', {
        color: '#FFF4D4', roughness: 0.12, metalness: 0.05,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.22,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_taillight_lens', 'emissive_core', {
        color: '#FF3040', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.4 : 0.20,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });
    const matLantern = makeMat('mat_bistro_lantern', 'emissive_core', {
        color: '#FFE8B8', roughness: 0.16, metalness: 0.04,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.18,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const sideSignDecal = makeCanvasDecal('decal_bakery_side', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#8F3338';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOULANGERIE', w * 0.5, h * 0.36, w - 76);
        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.fillText('FRESH ARTISAN BREADS', w * 0.5, h * 0.66, w - 84);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.84, 10, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 512, height: 256, roughness: 0.72 });

    const frontCrestDecal = makeCanvasDecal('decal_bakery_crest', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.fillStyle = '#8F3338';
        ctx.font = 'bold 52px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DAILY', w * 0.5, h * 0.40, w * 0.74);
        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.fillText('BAKE', w * 0.5, h * 0.64, w * 0.74);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.70 });

    const menuDecal = makeCanvasDecal('decal_menu_board', (ctx, w, h) => {
        ctx.fillStyle = '#252B2A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MENU', w * 0.5, 58, w - 40);
        ctx.font = '24px sans-serif';
        ctx.fillText('CROISSANT', w * 0.5, 118, w - 36);
        ctx.fillText('BAGUETTE', w * 0.5, 162, w - 36);
        ctx.fillText('SOURDOUGH', w * 0.5, 206, w - 36);
    }, { width: 256, height: 256, roughness: 0.85 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.paris_cream;
        const lx = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_bike_frame) matByName.mat_bike_frame.color.set(p.frame);
        if (matByName.mat_cargo_wood) matByName.mat_cargo_wood.color.set(p.wood);
        if (matByName.mat_awning_primary) matByName.mat_awning_primary.color.set(p.awningA);
        if (matByName.mat_awning_cream) matByName.mat_awning_cream.color.set(p.awningB);
        if (matByName.mat_bike_leather) matByName.mat_bike_leather.color.set(p.leather);
        if (matByName.mat_bike_brass) matByName.mat_bike_brass.color.set(p.brass);
        if (matByName.mat_headlight_lens) {
            setDayEmissive(matByName.mat_headlight_lens, lx, 0.22);
            setNightEmissive(matByName.mat_headlight_lens, lx, 1.55);
        }
        if (matByName.mat_bistro_lantern) {
            setDayEmissive(matByName.mat_bistro_lantern, lx, 0.18);
            setNightEmissive(matByName.mat_bistro_lantern, lx, 1.45);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-6, 6] }
    }));

    // 1. Tubular Step-Through Cargo Trike Frame
    const rMainTube = 0.024 * S;
    const rStayTube = 0.014 * S;
    const backbone = makeMesh('frame_backbone', makeTaperedTube([
        [0, L.bbY, L.bbZ],
        [0, L.bbY + 0.02 * S, L.boxRearZ - 0.08 * S],
        [0, L.boxBotY - 0.03 * S, L.boxRearZ + 0.10 * S],
        [0, L.boxBotY - 0.03 * S, L.boxFrontZ - 0.14 * S]
    ], rMainTube, 14, 10), matFrame);
    chassisPivot.add(markNamedPart(backbone));

    makeStrutBetween('frame_head_tube', [0, L.boxBotY - 0.02 * S, L.stemZ], [0, L.boxTopY - 0.04 * S, L.stemZ], rMainTube * 1.05, matFrame, { embed: 0.015 * S, parent: chassisPivot });
    makeStrutBetween('frame_down_brace', [0, L.bbY + 0.02 * S, L.bbZ + 0.02 * S], [0, L.boxTopY - 0.12 * S, L.stemZ], rMainTube * 0.9, matFrame, { embed: 0.018 * S, parent: chassisPivot });
    makeStrutBetween('frame_seat_tube', [0, L.bbY, L.bbZ], [0, L.saddleY - 0.18 * S, L.saddleZ + 0.03 * S], rMainTube * 0.98, matFrame, { embed: 0.018 * S, parent: chassisPivot });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(`frame_cargo_rail_${side}`, [sgn * (L.boxHalfW - 0.08 * S), L.boxBotY - 0.024 * S, L.boxRearZ + 0.04 * S], [sgn * (L.boxHalfW - 0.08 * S), L.boxBotY - 0.024 * S, L.boxFrontZ - 0.06 * S], 0.018 * S, matIron, { embed: 0.012 * S, parent: chassisPivot });
        makeStrutBetween(`frame_chainstay_${side}`, [sgn * 0.035 * S, L.bbY, L.bbZ], [sgn * 0.085 * S, L.rWheel, L.rearAxleZ], rStayTube, matFrame, { embed: 0.016 * S, parent: chassisPivot });
        makeStrutBetween(`frame_seatstay_${side}`, [sgn * 0.025 * S, L.saddleY - 0.22 * S, L.saddleZ + 0.02 * S], [sgn * 0.085 * S, L.rWheel, L.rearAxleZ], rStayTube * 0.9, matFrame, { embed: 0.016 * S, parent: chassisPivot });
    }
    makeStrutBetween('frame_front_axle_beam', [-L.frontTrackHalfW + 0.05 * S, L.rWheel, L.frontAxleZ], [L.frontTrackHalfW - 0.05 * S, L.rWheel, L.frontAxleZ], 0.022 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
    makeStrutBetween('frame_front_crossbrace', [-L.boxHalfW + 0.06 * S, L.boxBotY - 0.024 * S, L.frontAxleZ], [L.boxHalfW - 0.06 * S, L.boxBotY - 0.024 * S, L.frontAxleZ], 0.018 * S, matIron, { embed: 0.015 * S, parent: chassisPivot });
    makeStrutBetween('frame_rear_axle_shaft', [-0.095 * S, L.rWheel, L.rearAxleZ], [0.095 * S, L.rWheel, L.rearAxleZ], 0.016 * S, matChrome, { embed: 0.01 * S, parent: chassisPivot });

    // 2. Drivetrain, Pedals, Saddle & Dutch Handlebars
    const bbShell = makeMesh('drivetrain_bb_shell', makeLatheProfile([[0, -0.045 * S], [0.036 * S, -0.045 * S], [0.036 * S, 0.045 * S], [0, 0.045 * S]], 10), matIron);
    bbShell.rotation.z = Math.PI * 0.5;
    bbShell.position.set(0, L.bbY, L.bbZ);
    const cogGeo = makeBeveledExtrude(makeCogPoints(14, 0.105 * S, 0.084 * S, 0.45), 0.012 * S, 0.002 * S, { axis: 'x' });
    const chainring = makeMesh('drivetrain_chainring', cogGeo, matChrome);
    chainring.position.set(-0.055 * S, L.bbY, L.bbZ);
    cogGeo.dispose();
    const chainGuard = makeMesh('drivetrain_chainguard', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.11 * S, 0.58 * S, 0.010 * S, 2, 2.5)), matFrame);
    chainGuard.position.set(-0.068 * S, L.bbY + 0.01 * S, (L.bbZ + L.rearAxleZ) * 0.5);
    chassisPivot.add(bbShell, chainring, chainGuard);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const crankEndY = L.bbY + (idx === 0 ? -0.14 * S : 0.14 * S);
        const crankEndZ = L.bbZ + (idx === 0 ? -0.05 * S : 0.05 * S);
        makeStrutBetween(`crank_arm_${tag}`, [sgn * 0.062 * S, L.bbY, L.bbZ], [sgn * 0.078 * S, crankEndY, crankEndZ], 0.011 * S, matChrome, { embed: 0.01 * S, parent: chassisPivot });
        const pedal = makeMesh(`pedal_${tag}`, makeRoundedBox(0.085 * S, 0.024 * S, 0.068 * S, 0.006 * S, 1, 2.5), matIron);
        pedal.position.set(sgn * 0.115 * S, crankEndY, crankEndZ);
        chassisPivot.add(pedal);
    }

    makeStrutBetween('saddle_post', [0, L.saddleY - 0.22 * S, L.saddleZ + 0.03 * S], [0, L.saddleY - 0.02 * S, L.saddleZ], 0.015 * S, matChrome, { embed: 0.015 * S, parent: chassisPivot });
    const saddleCushion = makeMesh('bicycle_saddle', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.065 * S, 0.27 * S, 0.028 * S, 2, 2.3, 0.72)), matLeather);
    saddleCushion.position.set(0, L.saddleY, L.saddleZ);
    chassisPivot.add(markNamedPart(saddleCushion));
    for (const sgn of [-1, 1]) {
        const spring = makeMesh(`saddle_spring_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile([[0, 0], [0.022 * S, 0.008 * S], [0.016 * S, 0.028 * S], [0.022 * S, 0.048 * S], [0, 0.055 * S]], 8), matChrome);
        spring.position.set(sgn * 0.062 * S, L.saddleY - 0.072 * S, L.saddleZ - 0.065 * S);
        chassisPivot.add(spring);
    }

    makeStrutBetween('handlebar_stem', [0, L.boxTopY - 0.05 * S, L.stemZ], [0, L.barY, L.stemZ - 0.03 * S], 0.016 * S, matChrome, { embed: 0.015 * S, parent: chassisPivot });
    const barMesh = makeMesh('handlebar_tube', makeTaperedTube([
        [-0.31 * S, L.barY - 0.02 * S, L.stemZ - 0.16 * S],
        [-0.22 * S, L.barY + 0.01 * S, L.stemZ - 0.05 * S],
        [0, L.barY + 0.015 * S, L.stemZ - 0.03 * S],
        [0.22 * S, L.barY + 0.01 * S, L.stemZ - 0.05 * S],
        [0.31 * S, L.barY - 0.02 * S, L.stemZ - 0.16 * S]
    ], 0.013 * S, 16, 8), matChrome);
    chassisPivot.add(markNamedPart(barMesh));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`handlebar_grip_${tag}`, makeTaperedTube([
            [sgn * 0.255 * S, L.barY - 0.004 * S, L.stemZ - 0.095 * S],
            [sgn * 0.32 * S, L.barY - 0.022 * S, L.stemZ - 0.172 * S]
        ], 0.019 * S, 6, 8), matLeather);
        const lever = makeMesh(`brake_lever_${tag}`, makeRoundedBox(0.018 * S, 0.014 * S, 0.085 * S, 0.004 * S, 1, 2.4), matChrome);
        lever.position.set(sgn * 0.23 * S, L.barY - 0.018 * S, L.stemZ - 0.035 * S);
        chassisPivot.add(grip, lever);
    }
    // Asymmetric brass bell on left (+X) handlebar
    const bellDome = makeMesh('brass_bicycle_bell', makeLatheProfile([[0, 0], [0.028 * S, 0.002 * S], [0.026 * S, 0.018 * S], [0.014 * S, 0.028 * S], [0, 0.032 * S]], 10), matBrass);
    bellDome.position.set(0.18 * S, L.barY + 0.022 * S, L.stemZ - 0.045 * S);
    chassisPivot.add(bellDome);

    // 3. Three Wheels + Curved Fenders + Mechanical Stays
    const fenderGeo = new THREE.TorusGeometry(L.rWheel + 0.044 * S, 0.024 * S, 6, 16, Math.PI * 0.85);
    fenderGeo.rotateY(Math.PI * 0.5);
    fenderGeo.rotateX(Math.PI * 0.075);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const steerPivot = markNamedPart(mountPivotAtLocal(`steer_f${side}_pivot`, chassisPivot, [sgn * L.frontTrackHalfW, L.rWheel, L.frontAxleZ], {
            role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-22, 22] }
        }));
        makeStrutBetween(`front_knuckle_${side}`, [0, 0, 0], [-sgn * 0.07 * S, 0.02 * S, 0], 0.018 * S, matIron, { embed: 0.015 * S, parent: steerPivot });
        const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_f${side}_pivot`, steerPivot, [0, 0, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_f${side}`, wheelPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 8 }, { tire: matTire, rim: matRim, rotor: matHub, caliper: matCaliper });

        const fFender = makeMesh(`fender_f${side}`, fenderGeo, matFrame);
        fFender.position.set(0, 0, 0);
        steerPivot.add(fFender);
        makeStrutBetween(`fender_stay_f${side}_a`, [-sgn * 0.045 * S, 0, 0], [-sgn * 0.02 * S, L.rWheel + 0.01 * S, -0.14 * S], 0.006 * S, matChrome, { embed: 0.01 * S, parent: steerPivot });
    }

    const rearWheelPivot = markNamedPart(mountPivotAtLocal('wheel_r_pivot', chassisPivot, [0, L.rWheel, L.rearAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_r', rearWheelPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'l', spokeCount: 8 }, { tire: matTire, rim: matRim, rotor: matHub, caliper: matCaliper });
    const rFender = makeMesh('fender_rear', fenderGeo, matFrame);
    rFender.position.set(0, L.rWheel, L.rearAxleZ);
    chassisPivot.add(rFender);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`rear_fender_stay_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.08 * S, L.rWheel, L.rearAxleZ], [sgn * 0.024 * S, L.rWheel + 0.28 * S, L.rearAxleZ - 0.18 * S], 0.006 * S, matChrome, { embed: 0.01 * S, parent: chassisPivot });
    }
    fenderGeo.dispose();

    // 4. Rear Luggage Rack + Asymmetric Wicker Baguette Basket + Taillight
    const rackY = L.rWheel * 2 + 0.095 * S;
    const rackDeck = makeMesh('rear_rack_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.022 * S, 0.36 * S, 0.008 * S, 1, 2.5)), matIron);
    rackDeck.position.set(0, rackY, L.rearAxleZ - 0.02 * S);
    chassisPivot.add(rackDeck);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`rack_strut_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.08 * S, L.rWheel + 0.01 * S, L.rearAxleZ], [sgn * 0.075 * S, rackY - 0.005 * S, L.rearAxleZ - 0.10 * S], 0.008 * S, matIron, { embed: 0.012 * S, parent: chassisPivot });
    }
    // Asymmetric side wicker pannier basket on +X (left) of rear rack
    const pannier = makeMesh('rear_wicker_pannier', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.22 * S, 0.24 * S, 0.022 * S, 2, 2.4)), matWicker);
    pannier.position.set(0.165 * S, rackY - 0.08 * S, L.rearAxleZ - 0.02 * S);
    const pannierLoaf = makeMesh('pannier_baguette', makeTaperedTube([[0.165 * S, rackY - 0.02 * S, L.rearAxleZ - 0.04 * S], [0.19 * S, rackY + 0.18 * S, L.rearAxleZ - 0.08 * S]], [0.026 * S, 0.032 * S, 0.020 * S], 8, 8), matBreadCrust);
    const tlHousing = makeMesh('taillight_housing', makeLatheProfile([[0, 0], [0.028 * S, 0.005 * S], [0.032 * S, 0.045 * S], [0, 0.048 * S]], 10), matChrome);
    tlHousing.rotation.x = -Math.PI * 0.5;
    tlHousing.position.set(0, rackY - 0.01 * S, L.rearAxleZ - 0.20 * S);
    const tlLens = makeMesh('taillight_lens', makeRoundedBox(0.042 * S, 0.036 * S, 0.016 * S, 0.008 * S, 1, 2.6), matTailLight, false);
    tlLens.position.set(0, rackY - 0.01 * S, L.rearAxleZ - 0.222 * S);
    chassisPivot.add(pannier, pannierLoaf, tlHousing, tlLens);

    // 5. Front Wooden Bakery Cargo Box (Hollow Interior Counter + Brass Trim + Decals)
    const boxFloor = makeMesh('cargo_box_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.02 * S, 0.044 * S, L.boxL - 0.02 * S, 0.008 * S, 1, 2.5)), matWoodDark);
    boxFloor.position.set(0, L.boxBotY + 0.022 * S, L.boxCenterZ);
    const wallFront = makeMesh('cargo_wall_front', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.wallT, 0.010 * S, 2, 2.5)), matWood);
    wallFront.position.set(0, L.boxBotY + L.boxH * 0.5, L.boxFrontZ - L.wallT * 0.5);
    const wallRear = makeMesh('cargo_wall_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.wallT, 0.010 * S, 2, 2.5)), matWood);
    wallRear.position.set(0, L.boxBotY + L.boxH * 0.5, L.boxRearZ + L.wallT * 0.5);
    const wallL = makeMesh('cargo_wall_l', bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.boxH, L.boxL - L.wallT * 1.9, 0.008 * S, 2, 2.5)), matWood);
    wallL.position.set(L.boxHalfW - L.wallT * 0.5, L.boxBotY + L.boxH * 0.5, L.boxCenterZ);
    const wallR = makeMesh('cargo_wall_r', bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.boxH, L.boxL - L.wallT * 1.9, 0.008 * S, 2, 2.5)), matWood);
    wallR.position.set(-L.boxHalfW + L.wallT * 0.5, L.boxBotY + L.boxH * 0.5, L.boxCenterZ);
    const counterShelfY = L.boxTopY - 0.14 * S;
    const pastryCounter = makeMesh('cargo_pastry_counter', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - L.wallT * 2.2, 0.032 * S, L.boxL - L.wallT * 2.2, 0.006 * S, 1, 2.5)), matWoodDark);
    pastryCounter.position.set(0, counterShelfY, L.boxCenterZ);
    chassisPivot.add(markNamedPart(boxFloor), markNamedPart(wallFront), wallRear, markNamedPart(wallL), markNamedPart(wallR), pastryCounter);

    // Protruding brass corner brackets & top rim rails (stepped proud >= 0.010*S to prevent Z-fighting)
    for (const sx of [-1, 1]) {
        for (const sz of [L.boxRearZ + 0.01 * S, L.boxFrontZ - 0.01 * S]) {
            const corner = makeMesh(`cargo_brass_corner_${sx > 0 ? 'l' : 'r'}_${sz > L.boxCenterZ ? 'f' : 'b'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.boxH + 0.016 * S, 0.056 * S, 0.010 * S, 1, 2.4)), matBrass);
            corner.position.set(sx * (L.boxHalfW - 0.014 * S), L.boxBotY + L.boxH * 0.5, sz);
            chassisPivot.add(corner);
        }
        const topRail = makeMesh(`cargo_top_rail_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.032 * S, L.boxL + 0.024 * S, 0.008 * S, 1, 2.4)), matWoodDark);
        topRail.position.set(sx * (L.boxHalfW - 0.004 * S), L.boxTopY + 0.010 * S, L.boxCenterZ);
        chassisPivot.add(topRail);
    }

    // Front vintage round headlight on cargo nose
    const hlBody = makeMesh('front_headlight_housing', makeLatheProfile([[0, 0], [0.048 * S, 0.012 * S], [0.056 * S, 0.068 * S], [0.048 * S, 0.088 * S], [0, 0.090 * S]], 12), matChrome);
    hlBody.rotation.x = Math.PI * 0.5;
    hlBody.position.set(0, L.boxBotY + 0.14 * S, L.boxFrontZ - 0.01 * S);
    const hlLens = makeMesh('front_headlight_lens', makeLatheProfile([[0, 0], [0.046 * S, 0.004 * S], [0.040 * S, 0.018 * S], [0, 0.022 * S]], 12), matHeadlight, false);
    hlLens.rotation.x = Math.PI * 0.5;
    hlLens.position.set(0, L.boxBotY + 0.14 * S, L.boxFrontZ + 0.072 * S);
    chassisPivot.add(hlBody, hlLens);

    // 512px Bakery Side Signboards & Front Circular Crest Decals
    mountSurfaceDecal('decal_sign_l', wallL, sideSignDecal, [L.boxL * 0.78, L.boxH * 0.66], { face: '+x', surfaceOffset: 0.005 * S, parent: chassisPivot });
    mountSurfaceDecal('decal_sign_r', wallR, sideSignDecal, [L.boxL * 0.78, L.boxH * 0.66], { face: '-x', surfaceOffset: 0.005 * S, parent: chassisPivot });
    mountSurfaceDecal('decal_front_crest', wallFront, frontCrestDecal, [0.24 * S, 0.24 * S], { face: '+z', shape: 'circle', offsetUV: [0, 0.09 * S], surfaceOffset: 0.005 * S, parent: chassisPivot });

    // 6. Sculpted Artisan Pastries Inside Display Counter
    const trayY = counterShelfY + 0.024 * S;
    for (const [ti, tz] of [L.boxCenterZ - L.boxL * 0.21, L.boxCenterZ + L.boxL * 0.21].entries()) {
        const tray = makeMesh(`pastry_tray_${ti + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.74, 0.022 * S, L.boxL * 0.36, 0.006 * S, 1, 2.5)), matWicker);
        tray.position.set(0, trayY, tz);
        chassisPivot.add(tray);
    }
    // Baguettes (front tray)
    for (let i = 0; i < 3; i++) {
        const bx = (-0.14 + i * 0.14) * S;
        const loaf = makeMesh(`pastry_baguette_${i + 1}`, makeTaperedTube([
            [bx, trayY + 0.036 * S, L.boxCenterZ + L.boxL * 0.08],
            [bx + (rand() - 0.5) * 0.02 * S, trayY + 0.044 * S, L.boxCenterZ + L.boxL * 0.21],
            [bx, trayY + 0.036 * S, L.boxCenterZ + L.boxL * 0.34]
        ], [0.022 * S, 0.034 * S, 0.022 * S], 10, 8), matBreadCrust);
        chassisPivot.add(loaf);
    }
    // Croissants & Sourdough Boules (rear tray)
    for (let i = 0; i < 3; i++) {
        const cx = (-0.16 + i * 0.16) * S;
        const cz = L.boxCenterZ - L.boxL * 0.16;
        const croissant = makeMesh(`pastry_croissant_${i + 1}`, makeTaperedTube([
            [cx - 0.048 * S, trayY + 0.026 * S, cz + 0.022 * S],
            [cx, trayY + 0.046 * S, cz - 0.026 * S],
            [cx + 0.048 * S, trayY + 0.026 * S, cz + 0.022 * S]
        ], [0.012 * S, 0.028 * S, 0.012 * S], 10, 8), matPastryGold);
        chassisPivot.add(croissant);
    }
    for (const [bi, bx] of [-0.13 * S, 0.13 * S].entries()) {
        const boule = makeMesh(`pastry_sourdough_${bi + 1}`, makeSmoothBlob(0.068 * S, { scaleX: 1.1, scaleY: 0.65, scaleZ: 1.0, amp: 0.06, seed: 11 + bi }), matBreadCrust);
        boule.position.set(bx, trayY + 0.042 * S, L.boxCenterZ - L.boxL * 0.30);
        chassisPivot.add(boule);
    }
    for (let i = 0; i < 3; i++) {
        const tx = (-0.15 + i * 0.15) * S;
        const tartBase = makeMesh(`pastry_tart_base_${i + 1}`, makeLatheProfile([[0, 0], [0.036 * S, 0.002 * S], [0.042 * S, 0.024 * S], [0, 0.024 * S]], 10), matPastryGold);
        tartBase.position.set(tx, trayY + 0.012 * S, L.boxCenterZ + L.boxL * 0.01);
        const tartTop = makeMesh(`pastry_tart_glaze_${i + 1}`, makeLatheProfile([[0, 0], [0.034 * S, 0.004 * S], [0.024 * S, 0.016 * S], [0, 0.018 * S]], 10), matBerryGlaze);
        tartTop.position.set(tx, trayY + 0.034 * S, L.boxCenterZ + L.boxL * 0.01);
        chassisPivot.add(tartBase, tartTop);
    }

    // 7. Articulated Hinged Glass Bakery Display Lid + Brass Telescoping Damper Piston
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', chassisPivot, [0, L.boxTopY + 0.026 * S, L.boxRearZ + 0.02 * S], {
        role: 'display_lid_hinge', axes: ['x'], limitsDeg: { x: [-60, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-openAmount * 0.92, 0, 0] });
    const lidSpanZ = L.boxL - 0.04 * S;
    const lidHalfW = L.boxHalfW - 0.025 * S;

    const lidTopGlass = makeMesh('display_lid_glass_top', makeRoundedBox(lidHalfW * 1.92, 0.016 * S, lidSpanZ * 0.94, 0.004 * S, 1, 2.5), matGlass, false);
    lidTopGlass.position.set(0, L.lidHeight * 0.65, lidSpanZ * 0.5);
    lidTopGlass.rotation.x = 0.14;
    const lidFrontGlass = makeMesh('display_lid_glass_front', makeRoundedBox(lidHalfW * 1.92, L.lidHeight * 0.58, 0.016 * S, 0.004 * S, 1, 2.5), matGlass, false);
    lidFrontGlass.position.set(0, L.lidHeight * 0.28, lidSpanZ - 0.012 * S);
    lidOffset.add(markNamedPart(lidTopGlass), lidFrontGlass);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`lid_frame_bot_${tag}`, [sgn * lidHalfW, 0.01 * S, 0], [sgn * lidHalfW, 0.01 * S, lidSpanZ], 0.012 * S, matBrass, { embed: 0.008 * S, parent: lidOffset });
        makeStrutBetween(`lid_frame_top_${tag}`, [sgn * lidHalfW, L.lidHeight * 0.92, 0.02 * S], [sgn * lidHalfW, L.lidHeight * 0.48, lidSpanZ], 0.012 * S, matBrass, { embed: 0.008 * S, parent: lidOffset });
        makeStrutBetween(`lid_frame_front_${tag}`, [sgn * lidHalfW, 0.01 * S, lidSpanZ], [sgn * lidHalfW, L.lidHeight * 0.48, lidSpanZ], 0.012 * S, matBrass, { embed: 0.008 * S, parent: lidOffset });
        makeStrutBetween(`lid_frame_rear_${tag}`, [sgn * lidHalfW, 0.01 * S, 0.02 * S], [sgn * lidHalfW, L.lidHeight * 0.92, 0.02 * S], 0.012 * S, matBrass, { embed: 0.008 * S, parent: lidOffset });
    }
    makeStrutBetween('lid_front_bar', [-lidHalfW, L.lidHeight * 0.48, lidSpanZ], [lidHalfW, L.lidHeight * 0.48, lidSpanZ], 0.012 * S, matBrass, { embed: 0.008 * S, parent: lidOffset });
    const lidHandle = makeMesh('lid_brass_handle', makeTaperedTube([
        [-0.08 * S, L.lidHeight * 0.36, lidSpanZ + 0.005 * S],
        [-0.06 * S, L.lidHeight * 0.36, lidSpanZ + 0.042 * S],
        [0.06 * S, L.lidHeight * 0.36, lidSpanZ + 0.042 * S],
        [0.08 * S, L.lidHeight * 0.36, lidSpanZ + 0.005 * S]
    ], 0.009 * S, 10, 8), matBrass);
    lidOffset.add(lidHandle);

    buildTelescopingPiston(
        'lid_damper_piston',
        chassisPivot,
        [lidHalfW - 0.02 * S, L.boxTopY - 0.16 * S, L.boxRearZ + 0.24 * S],
        lidOffset,
        [lidHalfW - 0.02 * S, 0.025 * S, 0.32 * S],
        [0.013 * S, 0.008 * S],
        { cylinder: matBrass, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    // 8. Optional Striped Bakery Canopy Awning, Lanterns & Asymmetric Side Menu Board
    if (L.hasAwning) {
        const awningGroup = makeGroup('bakery_awning_group');
        chassisPivot.add(awningGroup);
        const poleX = L.boxHalfW - 0.018 * S;
        const poleZs = [L.boxRearZ + 0.025 * S, L.boxFrontZ - 0.025 * S];
        for (const sx of [-1, 1]) {
            for (const [zi, pz] of poleZs.entries()) {
                makeStrutBetween(`awning_pole_${sx > 0 ? 'l' : 'r'}_${zi}`, [sx * poleX, L.boxTopY - 0.02 * S, pz], [sx * poleX, L.awningY + 0.02 * S, pz], 0.014 * S, matBrass, { embed: 0.02 * S, parent: awningGroup });
            }
        }
        const canopyW = L.boxW + 0.38 * S;
        const canopyD = L.boxL + 0.34 * S;
        const roofGeo = makeFlaredRoof(canopyW, 0.19 * S, canopyD, 0.032 * S, 0.025 * S, { ridgeAxis: 'z' });
        const roofMesh = makeMesh('awning_canopy_roof', roofGeo, matAwningA);
        roofMesh.position.set(0, L.awningY, L.boxCenterZ);
        awningGroup.add(markNamedPart(roofMesh));
        roofGeo.dispose();

        // Striped fabric valance panels along left/right eaves
        const stripeCount = 6;
        const stripeD = (canopyD * 0.94) / stripeCount;
        for (const sgn of [-1, 1]) {
            for (let i = 0; i < stripeCount; i++) {
                const sz = L.boxCenterZ - canopyD * 0.47 + (i + 0.5) * stripeD;
                const valMat = i % 2 === 0 ? matAwningA : matAwningB;
                const tab = makeMesh(`awning_valance_${sgn > 0 ? 'l' : 'r'}_${i}`, makeRoundedBox(0.018 * S, 0.11 * S, stripeD * 0.96, 0.006 * S, 1, 2.4), valMat);
                tab.position.set(sgn * (canopyW * 0.5 - 0.014 * S), L.awningY - 0.045 * S, sz);
                awningGroup.add(tab);
            }
        }

        // Warm hanging bistro lanterns under front awning corners
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`lantern_cord_${tag}`, [sgn * (poleX + 0.05 * S), L.awningY, L.boxFrontZ + 0.05 * S], [sgn * (poleX + 0.05 * S), L.awningY - 0.11 * S, L.boxFrontZ + 0.05 * S], 0.004 * S, matBrass, { embed: 0.01 * S, parent: awningGroup });
            const bulb = makeMesh(`bistro_lantern_${tag}`, makeLatheProfile([[0, 0], [0.028 * S, 0.014 * S], [0.034 * S, 0.044 * S], [0.018 * S, 0.072 * S], [0, 0.078 * S]], 10), matLantern, false);
            bulb.position.set(sgn * (poleX + 0.05 * S), L.awningY - 0.18 * S, L.boxFrontZ + 0.05 * S);
            awningGroup.add(bulb);
        }

        // Asymmetric hanging chalkboard menu on right (-X) front awning pole
        const menuBoard = makeMesh('side_menu_chalkboard', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.28 * S, 0.26 * S, 0.008 * S, 1, 2.4)), matChalkboard);
        menuBoard.position.set(-poleX - 0.032 * S, L.boxTopY + 0.42 * S, L.boxFrontZ - 0.16 * S);
        awningGroup.add(menuBoard);
        mountSurfaceDecal('decal_side_menu', menuBoard, menuDecal, [0.22 * S, 0.24 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: awningGroup });
    }

    // 9. Standard Sockets & Physics Collider
    addSocket('driver_seat', chassisPivot, [0, L.saddleY + 0.035 * S, L.saddleZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, trayY + 0.05 * S, L.boxCenterZ + L.boxL * 0.20], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [0, trayY + 0.05 * S, L.boxCenterZ - L.boxL * 0.20], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_bakery_cargo_bike', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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