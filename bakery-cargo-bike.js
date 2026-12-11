// Asset: bakery_cargo_bike | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Artisan European 3-wheel boulangerie cargo trike with hinged glass pastry display & striped canopy
// Rig: wheeled_vehicle (chassis_pivot -> steer_fl/fr -> wheel_fl/fr, wheel_r, handlebar, pedal_crank, lid_pivot + telescoping stay)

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
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_lid', 'street_vendor_stall'],
    sceneTags: ['vehicle', 'bicycle', 'cargo_bike', 'bakery', 'artisan', 'street_market', 'cozy'],
    region: ['europe'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'paris_cream', options: ['paris_cream', 'sage_bistro', 'berry_patisserie'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cargoLength: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.10 },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Parisian Bakery Trike', values: { colorway: 'paris_cream', accentColor: '', cargoLength: 1.05, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Express Bike', values: { colorway: 'sage_bistro', accentColor: '', cargoLength: 0.85, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Market Stall Open', values: { colorway: 'paris_cream', accentColor: '', cargoLength: 1.25, hasCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Twilight Boulangerie', values: { colorway: 'sage_bistro', accentColor: '#FF9E2C', cargoLength: 1.05, hasCanopy: true, openAmount: 0.2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Air Patisserie', values: { colorway: 'berry_patisserie', accentColor: '#FFD166', cargoLength: 1.15, hasCanopy: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_pastry_stand', 'sidewalk_bistro_table', 'cobblestone_market_road', 'vinyl_baker_vendor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFlaredRoof, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['paris_cream', 'sage_bistro', 'berry_patisserie'], 'paris_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cargoLength = clamp(options.cargoLength, 0.85, 1.25, 1.05);
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cargoLength, hasCanopy, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        paris_cream: { frame: '#2E5B4E', wood: '#9C6B3F', woodDark: '#6E4726', stripeA: '#FFF6E5', stripeB: '#C93B4B', leather: '#6B3E26', brass: '#D4A24C', glow: '#FFB347' },
        sage_bistro: { frame: '#3B6E5C', wood: '#A8794C', woodDark: '#684426', stripeA: '#F4EFE4', stripeB: '#3B6E5C', leather: '#5A3A22', brass: '#CFA04A', glow: '#FF9E2C' },
        berry_patisserie: { frame: '#8E354A', wood: '#B08256', woodDark: '#724B2C', stripeA: '#FFF4EC', stripeB: '#B83B5E', leather: '#523022', brass: '#DFB15B', glow: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.paris_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const boxL = cargoLength * S;
    const boxRearZ = 0.06 * S;
    const boxFrontZ = boxRearZ + boxL;
    const frontAxleZ = boxRearZ + boxL * 0.56;
    const rearAxleZ = -0.82 * S;
    const boxBotY = 0.36 * S;
    const boxH = 0.48 * S;
    const boxTopY = boxBotY + boxH;

    const L = strictLayout({
        S,
        rWheelFront: 0.28 * S,
        rWheelRear: 0.34 * S,
        tireW: 0.072 * S,
        frontTrackHalfW: 0.52 * S,
        frontAxleZ,
        rearAxleZ,
        boxW: 0.68 * S,
        boxL,
        boxH,
        boxBotY,
        boxTopY,
        boxRearZ,
        boxFrontZ,
        boxCenterZ: (boxRearZ + boxFrontZ) * 0.5,
        boxWallT: 0.036 * S,
        lidH: 0.24 * S,
        canopyY: boxTopY + 0.88 * S,
        bbZ: -0.34 * S,
        bbY: 0.31 * S,
        headTubeZ: -0.02 * S,
        headTubeTopY: 0.86 * S,
        seatPostTopY: 0.88 * S,
        seatZ: -0.52 * S,
        handlebarY: 1.02 * S,
        handlebarZ: -0.06 * S,
        rTube: 0.022 * S,
        rHeadlamp: 0.062 * S
    });

    const matFrame = makeMat('mat_bike_frame', 'primary_surface', { color: pal.frame, roughness: 0.26, metalness: 0.16, hdrClearcoat: 0.72 });
    const matWood = makeMat('mat_wood_box', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matWoodDark = makeMat('mat_wood_trim', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matMarble = makeMat('mat_counter_slab', 'stone_mineral', { color: '#F3EEE6', roughness: 0.34, metalness: 0.04 });
    const matBrass = makeMat('mat_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_steel', 'metal_hardware', { color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_iron_dark', 'metal_hardware', { color: '#343A42', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82 });
    const matLeather = makeMat('mat_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matWicker = makeMat('mat_wicker', 'wood_natural', { color: '#C89B5E', roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' });
    const matTire = makeMat('mat_tire', 'secondary_trim', { color: '#22262D', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_rim', 'metal_hardware', { color: '#D0D8E0', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_rotor', 'metal_hardware', { color: '#78808A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_caliper', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.50, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_glass', 'glass_clear', { color: '#CBEAF8', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false });
    const matStripeA = makeMat('mat_awning_cream', 'cloth_accent', { color: pal.stripeA, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matStripeB = makeMat('mat_awning_stripe', 'cloth_accent', { color: pal.stripeB, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matFlourSack = makeMat('mat_flour_sack', 'cloth_accent', { color: '#E8DFCF', roughness: 0.90, metalness: 0.02, microKind: 'cloth' });
    const matChalkFrame = makeMat('mat_chalk_board', 'secondary_trim', { color: '#23282D', roughness: 0.88, metalness: 0.02 });
    const matCrust = makeMat('mat_pastry_crust', 'organic_skin', { color: '#D48C3B', roughness: 0.44, metalness: 0.04 });
    const matCrustLight = makeMat('mat_bread_flour', 'organic_skin', { color: '#E5B873', roughness: 0.68, metalness: 0.02 });
    const matBerry = makeMat('mat_tart_glaze', 'primary_surface', { color: '#C42B3E', roughness: 0.16, metalness: 0.06 });
    const matLampGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_taillight', 'emissive_core', {
        color: '#FF2E3D', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E3D', emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: '#FF2E3D', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2E3D', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const decalFrontSign = makeCanvasDecal('decal_bakery_front', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 14;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 5;
        ctx.strokeRect(32, 32, w - 64, h - 64);
        ctx.fillStyle = '#D48C3B';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.30, 62, 26, -0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#8C5218';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.43, h * 0.22); ctx.lineTo(w * 0.46, h * 0.38);
        ctx.moveTo(w * 0.50, h * 0.20); ctx.lineTo(w * 0.50, h * 0.40);
        ctx.moveTo(w * 0.57, h * 0.22); ctx.lineTo(w * 0.54, h * 0.38);
        ctx.stroke();
        ctx.fillStyle = '#3B2618';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('BOULANGERIE', w * 0.5, h * 0.62, w - 96);
        ctx.fillStyle = '#B83B48';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('ARTISAN · FRESH DAILY', w * 0.5, h * 0.80, w - 96);
    }, { width: 512, height: 320, roughness: 0.56 });

    const decalSideLogo = makeCanvasDecal('decal_bakery_side', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#3B2618';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('PAIN & CROISSANTS', w * 0.5, h * 0.48, w - 72);
        ctx.fillStyle = '#8E354A';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('HOT FROM THE STONE OVEN', w * 0.5, h * 0.78, w - 72);
    }, { width: 512, height: 192, roughness: 0.58 });

    const decalMenu = makeCanvasDecal('decal_chalk_menu', (ctx, w, h) => {
        ctx.fillStyle = '#242A2F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#FFF4D6';
        ctx.font = 'bold 38px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText("TODAY'S BAKE", w * 0.5, 76, w - 56);
        ctx.fillStyle = '#E6D8B8';
        ctx.font = '26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('Butter Croissant', 42, 138, 220);
        ctx.fillText('Sourdough Boule', 42, 188, 220);
        ctx.fillText('Warm Baguette', 42, 238, 220);
        ctx.fillText('Berry Tartlet', 42, 288, 220);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#FFD166';
        ctx.fillText('3.00', w - 42, 138, 90);
        ctx.fillText('5.50', w - 42, 188, 90);
        ctx.fillText('2.20', w - 42, 238, 90);
        ctx.fillText('4.00', w - 42, 288, 90);
    }, { width: 384, height: 340, roughness: 0.84 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.paris_cream;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bike_frame) matByName.mat_bike_frame.color.set(p.frame);
        if (matByName.mat_wood_box) matByName.mat_wood_box.color.set(p.wood);
        if (matByName.mat_wood_trim) matByName.mat_wood_trim.color.set(p.woodDark);
        if (matByName.mat_awning_cream) matByName.mat_awning_cream.color.set(p.stripeA);
        if (matByName.mat_awning_stripe) matByName.mat_awning_stripe.color.set(p.stripeB);
        if (matByName.mat_leather) matByName.mat_leather.color.set(p.leather);
        if (matByName.mat_brass) matByName.mat_brass.color.set(p.brass);
        if (matByName.mat_caliper) matByName.mat_caliper.color.set(p.brass);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(gx);
            setDayEmissive(matByName.mat_lamp_glow, gx, 0.28);
            setNightEmissive(matByName.mat_lamp_glow, gx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-6, 6] }
    }));

    // 1. Tubular Step-Through Bicycle Frame & Front Cargo Subframe
    const bbShell = makeMesh('bottom_bracket_shell', makeLatheProfile([[0, -0.045 * S], [0.036 * S, -0.045 * S], [0.036 * S, 0.045 * S], [0, 0.045 * S]], 12), matFrame);
    bbShell.rotation.z = Math.PI * 0.5;
    bbShell.position.set(0, L.bbY, L.bbZ);
    chassisPivot.add(bbShell);

    const headTube = makeMesh('head_tube', makeLatheProfile([[0, 0], [0.030 * S, 0], [0.030 * S, 0.24 * S], [0, 0.24 * S]], 12), matFrame);
    headTube.position.set(0, L.headTubeTopY - 0.22 * S, L.headTubeZ);
    headTube.rotation.x = -0.18;
    chassisPivot.add(headTube);

    makeStrutBetween('frame_seat_tube', [0, L.bbY, L.bbZ], [0, L.seatPostTopY - 0.08 * S, L.seatZ + 0.03 * S], L.rTube, matFrame, { parent: chassisPivot, embed: 0.02 * S });
    makeStrutBetween('frame_seat_post', [0, L.seatPostTopY - 0.12 * S, L.seatZ + 0.04 * S], [0, L.seatPostTopY + 0.04 * S, L.seatZ], 0.016 * S, matSteel, { parent: chassisPivot, embed: 0.02 * S });
    makeStrutBetween('frame_down_tube_lower', [0, L.bbY + 0.01 * S, L.bbZ], [0, L.boxBotY - 0.02 * S, L.headTubeZ + 0.04 * S], L.rTube * 1.15, matFrame, { parent: chassisPivot, embed: 0.02 * S });
    makeStrutBetween('frame_step_tube_upper', [0, L.bbY + 0.20 * S, L.bbZ - 0.06 * S], [0, L.headTubeTopY - 0.10 * S, L.headTubeZ], L.rTube * 0.92, matFrame, { parent: chassisPivot, embed: 0.02 * S });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`frame_chainstay_${tag}`, [sgn * 0.03 * S, L.bbY, L.bbZ], [sgn * 0.072 * S, L.rWheelRear, L.rearAxleZ], 0.015 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`frame_seatstay_${tag}`, [sgn * 0.022 * S, L.seatPostTopY - 0.14 * S, L.seatZ + 0.04 * S], [sgn * 0.072 * S, L.rWheelRear, L.rearAxleZ], 0.013 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`cargo_subframe_rail_${tag}`, [sgn * 0.22 * S, L.boxBotY - 0.03 * S, L.headTubeZ + 0.02 * S], [sgn * 0.24 * S, L.boxBotY - 0.03 * S, L.boxFrontZ - 0.08 * S], 0.020 * S, matIron, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`cargo_brace_${tag}`, [0, L.headTubeTopY - 0.18 * S, L.headTubeZ], [sgn * 0.22 * S, L.boxBotY - 0.02 * S, L.boxRearZ + 0.14 * S], 0.018 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S });
    }

    // Front Cargo Axle Beam & Knuckle Struts
    makeStrutBetween('front_axle_beam', [-L.frontTrackHalfW + 0.06 * S, L.rWheelFront, L.frontAxleZ], [L.frontTrackHalfW - 0.06 * S, L.rWheelFront, L.frontAxleZ], 0.024 * S, matIron, { parent: chassisPivot, embed: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`front_axle_mount_${tag}`, [sgn * 0.24 * S, L.boxBotY - 0.02 * S, L.frontAxleZ], [sgn * 0.28 * S, L.rWheelFront, L.frontAxleZ], 0.020 * S, matIron, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`front_knuckle_stub_${tag}`, [sgn * (L.frontTrackHalfW - 0.08 * S), L.rWheelFront, L.frontAxleZ], [sgn * L.frontTrackHalfW, L.rWheelFront, L.frontAxleZ], 0.018 * S, matSteel, { parent: chassisPivot, embed: 0.02 * S });
    }
    makeStrutBetween('rear_axle_shaft', [-0.082 * S, L.rWheelRear, L.rearAxleZ], [0.082 * S, L.rWheelRear, L.rearAxleZ], 0.016 * S, matSteel, { parent: chassisPivot, embed: 0.02 * S });

    // 2. Sprung Vintage Leather Saddle
    const saddleBase = makeMesh('saddle_leather', bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.055 * S, 0.27 * S, 0.022 * S, 2, 2.5, 0.72)), matLeather);
    saddleBase.position.set(0, L.seatPostTopY + 0.055 * S, L.seatZ - 0.01 * S);
    const saddleNose = makeMesh('saddle_nose', makeTaperedTube([[0, L.seatPostTopY + 0.05 * S, L.seatZ + 0.04 * S], [0, L.seatPostTopY + 0.055 * S, L.seatZ + 0.17 * S]], [0.046 * S, 0.024 * S], 8, 10), matLeather);
    chassisPivot.add(saddleBase, saddleNose);
    for (const sgn of [-1, 1]) {
        const spring = makeMesh(`saddle_spring_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile([[0, 0], [0.020 * S, 0], [0.022 * S, 0.055 * S], [0, 0.055 * S]], 10), matBrass);
        spring.position.set(sgn * 0.055 * S, L.seatPostTopY - 0.005 * S, L.seatZ - 0.075 * S);
        chassisPivot.add(spring);
    }

    // 3. Articulated Handlebar Pivot + Swept Cruiser Bars + Brass Bell + Coffee Cup Holder
    const handlebarPivot = markNamedPart(mountPivotAtLocal('handlebar_pivot', chassisPivot, [0, L.headTubeTopY, L.headTubeZ], {
        role: 'steering_handlebar', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const stemRise = L.handlebarY - L.headTubeTopY;
    makeStrutBetween('handlebar_stem', [0, -0.04 * S, 0], [0, stemRise, -0.04 * S], 0.016 * S, matSteel, { parent: handlebarPivot, embed: 0.015 * S });
    const barPts = [
        [-0.30 * S, stemRise - 0.02 * S, -0.16 * S],
        [-0.22 * S, stemRise, -0.07 * S],
        [0, stemRise + 0.01 * S, -0.03 * S],
        [0.22 * S, stemRise, -0.07 * S],
        [0.30 * S, stemRise - 0.02 * S, -0.16 * S]
    ];
    handlebarPivot.add(makeMesh('handlebar_tube', makeTaperedTube(barPts, 0.014 * S, 18, 10), matSteel));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`handlebar_grip_${tag}`, makeTaperedTube([[sgn * 0.23 * S, stemRise - 0.004 * S, -0.08 * S], [sgn * 0.31 * S, stemRise - 0.024 * S, -0.17 * S]], 0.021 * S, 6, 10), matLeather);
        handlebarPivot.add(grip);
    }
    const bellDome = makeMesh('brass_bell', makeLatheProfile([[0, 0], [0.030 * S, 0], [0.030 * S, 0.012 * S], [0.020 * S, 0.028 * S], [0, 0.032 * S]], 12), matBrass);
    bellDome.position.set(-0.17 * S, stemRise + 0.012 * S, -0.055 * S);
    const cupRing = makeMesh('coffee_cup_holder', makeLatheProfile([[0, 0], [0.032 * S, 0], [0.038 * S, 0.075 * S], [0, 0.075 * S]], 12), matBrass);
    cupRing.position.set(0.14 * S, stemRise - 0.04 * S, -0.01 * S);
    const cupLid = makeMesh('coffee_cup_lid', makeLatheProfile([[0, 0], [0.041 * S, 0], [0.039 * S, 0.018 * S], [0, 0.018 * S]], 12), matStripeA);
    cupLid.position.set(0.14 * S, stemRise + 0.034 * S, -0.01 * S);
    handlebarPivot.add(bellDome, cupRing, cupLid);

    // 4. Articulated Pedal Crankset + Chainguard
    const pedalCrankPivot = markNamedPart(mountPivotAtLocal('pedal_crank_pivot', chassisPivot, [0, L.bbY, L.bbZ], {
        role: 'pedal_crank', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const chainring = makeMesh('chainring_disc', makeLatheProfile([[0, -0.007 * S], [0.095 * S, -0.007 * S], [0.095 * S, 0.007 * S], [0, 0.007 * S]], 16), matBrass);
    chainring.rotation.z = Math.PI * 0.5;
    chainring.position.set(-0.055 * S, 0, 0);
    pedalCrankPivot.add(chainring);
    for (const [sgn, dirY] of [[1, 1], [-1, -1]]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`crank_arm_${tag}`, [sgn * 0.062 * S, 0, 0], [sgn * 0.078 * S, dirY * 0.14 * S, 0], 0.012 * S, matSteel, { parent: pedalCrankPivot, embed: 0.01 * S });
        const pedal = makeMesh(`pedal_${tag}`, makeRoundedBox(0.088 * S, 0.022 * S, 0.068 * S, 0.006 * S, 1, 2.4), matIron);
        pedal.position.set(sgn * 0.125 * S, dirY * 0.14 * S, 0);
        pedalCrankPivot.add(pedal);
    }
    const chainguard = makeMesh('frame_chainguard', makeRoundedBox(0.034 * S, 0.11 * S, 0.52 * S, 0.012 * S, 2, 2.4), matFrame);
    chainguard.position.set(-0.068 * S, L.bbY + 0.015 * S, (L.bbZ + L.rearAxleZ) * 0.5);
    chassisPivot.add(chainguard);

    // 5. Hollow Recessed Wooden Bakery Cargo Box + Brass Hardware + Marble Counter
    const boxFloor = makeMesh('cargo_box_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, 0.048 * S, L.boxL, 0.012 * S, 2, 2.5)), matWoodDark);
    boxFloor.position.set(0, L.boxBotY + 0.024 * S, L.boxCenterZ);
    const boxFrontWall = makeMesh('cargo_box_front', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxWallT, 0.010 * S, 2, 2.5)), matWood);
    boxFrontWall.position.set(0, L.boxBotY + L.boxH * 0.5, L.boxFrontZ - L.boxWallT * 0.5);
    const boxRearWall = makeMesh('cargo_box_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxWallT, 0.010 * S, 2, 2.5)), matWood);
    boxRearWall.position.set(0, L.boxBotY + L.boxH * 0.5, L.boxRearZ + L.boxWallT * 0.5);
    chassisPivot.add(boxFloor, boxFrontWall, boxRearWall);

    const sideInnerL = L.boxL - L.boxWallT * 2 + 0.01 * S;
    let sideWallL = null;
    let sideWallR = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wall = makeMesh(`cargo_box_side_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.boxWallT, L.boxH, sideInnerL, 0.010 * S, 2, 2.5)), matWood);
        wall.position.set(sgn * (L.boxW * 0.5 - L.boxWallT * 0.5), L.boxBotY + L.boxH * 0.5, L.boxCenterZ);
        chassisPivot.add(wall);
        if (sgn > 0) sideWallL = wall; else sideWallR = wall;

        const topLip = makeMesh(`cargo_rim_side_${tag}`, makeRoundedBox(0.052 * S, 0.032 * S, L.boxL + 0.02 * S, 0.008 * S, 2, 2.4), matWoodDark);
        topLip.position.set(sgn * (L.boxW * 0.5 - 0.018 * S), L.boxTopY + 0.004 * S, L.boxCenterZ);
        chassisPivot.add(topLip);
    }
    for (const [tag, zPos] of [['front', L.boxFrontZ - 0.018 * S], ['rear', L.boxRearZ + 0.018 * S]]) {
        const lip = makeMesh(`cargo_rim_${tag}`, makeRoundedBox(L.boxW + 0.024 * S, 0.034 * S, 0.052 * S, 0.008 * S, 2, 2.4), matWoodDark);
        lip.position.set(0, L.boxTopY + 0.005 * S, zPos);
        chassisPivot.add(lip);
    }

    // Brass Corner Brackets (1.5x chunky vinyl hardware)
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`brass_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'r'}`, makeRoundedBox(0.044 * S, L.boxH + 0.01 * S, 0.044 * S, 0.008 * S, 1, 2.4), matBrass);
            post.position.set(sx * (L.boxW * 0.5 - 0.006 * S), L.boxBotY + L.boxH * 0.5, L.boxCenterZ + sz * (L.boxL * 0.5 - 0.006 * S));
            chassisPivot.add(post);
        }
    }

    // Recessed Interior Marble Pastry Display Deck & Warm Showcase Light Strip
    const deckY = L.boxTopY - 0.095 * S;
    const marbleDeck = makeMesh('pastry_marble_deck', makeRoundedBox(L.boxW - L.boxWallT * 2.1, 0.028 * S, L.boxL - L.boxWallT * 2.1, 0.006 * S, 2, 2.5), matMarble);
    marbleDeck.position.set(0, deckY, L.boxCenterZ);
    const warmStrip = makeMesh('showcase_warm_strip', makeRoundedBox(L.boxW * 0.72, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.4), matLampGlow, false);
    warmStrip.position.set(0, L.boxTopY - 0.022 * S, L.boxRearZ + L.boxWallT + 0.014 * S);
    chassisPivot.add(marbleDeck, warmStrip);

    // 6. Sculpted Artisanal Baked Goods Inside Display (Croissants, Sourdough Boules, Tartlets)
    const pastryY = deckY + 0.022 * S;
    const croissantGeo = makeTaperedTube(
        [[-0.068 * S, 0.012 * S, -0.028 * S], [-0.036 * S, 0.024 * S, 0.016 * S], [0, 0.030 * S, 0.028 * S], [0.036 * S, 0.024 * S, 0.016 * S], [0.068 * S, 0.012 * S, -0.028 * S]],
        [0.012 * S, 0.024 * S, 0.032 * S, 0.024 * S, 0.012 * S], 14, 8
    );
    for (let i = 0; i < 4; i++) {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const cr = makeMesh(`pastry_croissant_${i + 1}`, croissantGeo, matCrust);
        cr.position.set((-0.14 + col * 0.16) * S, pastryY, L.boxCenterZ + (0.14 - row * 0.16) * S);
        cr.rotation.y = (rand() - 0.5) * 0.35 + 0.2;
        chassisPivot.add(cr);
    }
    croissantGeo.dispose();

    const bouleGeo = makeSmoothBlob(0.088 * S, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.05, scaleY: 0.68, scaleZ: 1.0, seed: 41 });
    for (let i = 0; i < 2; i++) {
        const boule = makeMesh(`pastry_boule_${i + 1}`, bouleGeo, matCrustLight);
        boule.position.set(0.15 * S, pastryY + 0.042 * S, L.boxCenterZ + (0.14 - i * 0.24) * S);
        boule.rotation.y = rand() * Math.PI;
        chassisPivot.add(boule);
    }
    bouleGeo.dispose();

    const tartBaseGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.046 * S, 0.028 * S], [0, 0.028 * S]], 12);
    const tartTopGeo = makeLatheProfile([[0, 0.024 * S], [0.038 * S, 0.024 * S], [0.030 * S, 0.042 * S], [0, 0.045 * S]], 12);
    for (let i = 0; i < 3; i++) {
        const tx = (-0.16 + i * 0.16) * S;
        const tz = L.boxFrontZ - 0.16 * S;
        const tb = makeMesh(`tart_crust_${i + 1}`, tartBaseGeo, matCrust);
        tb.position.set(tx, pastryY - 0.006 * S, tz);
        const tt = makeMesh(`tart_glaze_${i + 1}`, tartTopGeo, matBerry);
        tt.position.set(tx, pastryY - 0.006 * S, tz);
        chassisPivot.add(tb, tt);
    }
    tartBaseGeo.dispose();
    tartTopGeo.dispose();

    // 7. Hinged Glass Pastry Showcase Lid (lid_pivot -> lid_offset + Telescoping Brass Stay)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', chassisPivot, [0, L.boxTopY + 0.018 * S, L.boxRearZ + 0.02 * S], {
        role: 'cargo_lid', axes: ['x'], limitsDeg: { x: [-65, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-openAmount * 0.92, 0, 0] });
    const lidLen = L.boxL - 0.04 * S;
    const lidW = L.boxW - 0.03 * S;

    const lidRearBar = makeMesh('lid_frame_rear', makeRoundedBox(lidW, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.4), matBrass);
    lidRearBar.position.set(0, 0.013 * S, 0.012 * S);
    const lidFrontBar = makeMesh('lid_frame_front', makeRoundedBox(lidW, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.4), matBrass);
    lidFrontBar.position.set(0, 0.013 * S, lidLen - 0.012 * S);
    const lidTopBar = makeMesh('lid_frame_top', makeRoundedBox(lidW, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.4), matBrass);
    lidTopBar.position.set(0, L.lidH, lidLen * 0.34);
    const lidHandle = makeMesh('lid_wood_handle', makeRoundedBox(0.18 * S, 0.024 * S, 0.028 * S, 0.008 * S, 2, 2.4), matWoodDark);
    lidHandle.position.set(0, 0.036 * S, lidLen + 0.022 * S);
    lidOffset.add(lidRearBar, lidFrontBar, lidTopBar, lidHandle);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (lidW * 0.5 - 0.012 * S);
        makeStrutBetween(`lid_rail_bot_${tag}`, [sx, 0.013 * S, 0.012 * S], [sx, 0.013 * S, lidLen - 0.012 * S], 0.012 * S, matBrass, { parent: lidOffset, embed: 0.01 * S });
        makeStrutBetween(`lid_post_rear_${tag}`, [sx, 0.013 * S, 0.012 * S], [sx, L.lidH, lidLen * 0.34], 0.011 * S, matBrass, { parent: lidOffset, embed: 0.01 * S });
        makeStrutBetween(`lid_post_front_${tag}`, [sx, L.lidH, lidLen * 0.34], [sx, 0.013 * S, lidLen - 0.012 * S], 0.011 * S, matBrass, { parent: lidOffset, embed: 0.01 * S });
        const sideGlass = makeMesh(`lid_glass_side_${tag}`, makeRoundedBox(0.010 * S, L.lidH * 0.72, lidLen * 0.62, 0.003 * S, 1, 2.2), matGlass, false);
        sideGlass.position.set(sx, L.lidH * 0.42, lidLen * 0.42);
        lidOffset.add(sideGlass);
    }
    const frontSlopeLen = Math.hypot(L.lidH - 0.013 * S, lidLen * 0.66 - 0.012 * S);
    const frontSlopeAng = Math.atan2(L.lidH - 0.013 * S, lidLen * 0.66 - 0.012 * S);
    const lidGlassFront = makeMesh('lid_glass_front', makeRoundedBox(lidW - 0.036 * S, 0.012 * S, frontSlopeLen, 0.004 * S, 1, 2.2), matGlass, false);
    lidGlassFront.position.set(0, (L.lidH + 0.013 * S) * 0.5, (lidLen * 0.34 + lidLen - 0.012 * S) * 0.5);
    lidGlassFront.rotation.x = frontSlopeAng;
    const rearSlopeLen = Math.hypot(L.lidH - 0.013 * S, lidLen * 0.34 - 0.012 * S);
    const rearSlopeAng = Math.atan2(L.lidH - 0.013 * S, lidLen * 0.34 - 0.012 * S);
    const lidGlassRear = makeMesh('lid_glass_rear', makeRoundedBox(lidW - 0.036 * S, 0.012 * S, rearSlopeLen, 0.004 * S, 1, 2.2), matGlass, false);
    lidGlassRear.position.set(0, (L.lidH + 0.013 * S) * 0.5, (lidLen * 0.34 + 0.012 * S) * 0.5);
    lidGlassRear.rotation.x = -rearSlopeAng;
    lidOffset.add(lidGlassFront, lidGlassRear);

    buildTelescopingPiston(
        'lid_brass_stay',
        chassisPivot, [L.boxW * 0.43, L.boxTopY - 0.16 * S, L.boxRearZ + 0.14 * S],
        lidOffset, [L.boxW * 0.43, 0.03 * S, lidLen * 0.36],
        [0.012 * S, 0.007 * S],
        { cylinder: matBrass, rod: matSteel },
        { maxStrokeRatio: 2.2 }
    );

    // 8. Signage Decals (512px) + Hero Asymmetry (Left Chalkboard Menu, Right Wicker Baguette Basket)
    const frontPlaque = makeMesh('front_sign_plaque', makeRoundedBox(L.boxW * 0.78, L.boxH * 0.62, 0.022 * S, 0.006 * S, 2, 2.4), matWoodDark);
    frontPlaque.position.set(0, L.boxBotY + L.boxH * 0.48, L.boxFrontZ + 0.006 * S);
    chassisPivot.add(frontPlaque);
    mountSurfaceDecal('decal_front_bakery', frontPlaque, decalFrontSign, [L.boxW * 0.72, L.boxH * 0.54], { face: '+z', surfaceOffset: 0.0045 });

    mountSurfaceDecal('decal_side_l', sideWallL, decalSideLogo, [L.boxL * 0.64, L.boxH * 0.36], { face: '+x', surfaceOffset: 0.0045, offsetUV: [0, 0.08 * S] });
    mountSurfaceDecal('decal_side_r', sideWallR, decalSideLogo, [L.boxL * 0.64, L.boxH * 0.36], { face: '-x', surfaceOffset: 0.0045, offsetUV: [0, 0.08 * S] });

    // Macro Asymmetry 1 (+X Left Side): Hanging Chalkboard Menu Board
    const menuBoard = makeMesh('side_chalk_menu', makeRecessedPanel(0.032 * S, 0.34 * S, 0.38 * S, 0.024 * S, 0.010 * S, 0.006 * S, { upAxis: '+x' }), matChalkFrame);
    menuBoard.position.set(L.boxW * 0.5 + 0.016 * S, L.boxBotY + 0.21 * S, L.boxRearZ + 0.26 * S);
    chassisPivot.add(menuBoard);
    mountSurfaceDecal('decal_menu_board', menuBoard, decalMenu, [0.32 * S, 0.28 * S], { face: '+x', surfaceOffset: 0.005 });

    // Macro Asymmetry 2 (-X Right Side): Wicker Baguette Basket + 3 Angled Golden Baguettes
    const basketGeo = makeLatheProfile([[0, 0], [0.092 * S, 0], [0.118 * S, 0.26 * S], [0.104 * S, 0.26 * S], [0.080 * S, 0.02 * S], [0, 0.02 * S]], 14);
    const basket = makeMesh('wicker_baguette_basket', basketGeo, matWicker);
    basket.position.set(-(L.boxW * 0.5 + 0.11 * S), L.boxBotY + 0.16 * S, L.boxRearZ + 0.18 * S);
    chassisPivot.add(basket);
    basketGeo.dispose();
    makeStrutBetween('basket_mount_strap', [-(L.boxW * 0.5 - 0.01 * S), L.boxBotY + 0.34 * S, L.boxRearZ + 0.18 * S], [-(L.boxW * 0.5 + 0.06 * S), L.boxBotY + 0.34 * S, L.boxRearZ + 0.18 * S], 0.016 * S, matLeather, { parent: chassisPivot });

    const baguetteGeo = makeTaperedTube([[0, 0, 0], [0, 0.22 * S, 0], [0, 0.44 * S, 0]], [0.020 * S, 0.032 * S, 0.018 * S], 10, 8);
    for (let i = 0; i < 3; i++) {
        const bag = makeMesh(`baguette_loaf_${i + 1}`, baguetteGeo, matCrust);
        bag.position.set(-(L.boxW * 0.5 + 0.11 * S) + (i - 1) * 0.032 * S, L.boxBotY + 0.22 * S, L.boxRearZ + 0.18 * S + (i % 2 ? 0.02 : -0.02) * S);
        bag.rotation.set((rand() - 0.5) * 0.14 - 0.06, rand() * 0.4, (i - 1) * 0.14 - 0.08);
        chassisPivot.add(bag);
    }
    baguetteGeo.dispose();

    // 9. Vintage Brass Headlamp + Rear Fender Taillight
    const hlHousing = makeMesh('headlamp_housing', makeLatheProfile([[0, 0], [0.038 * S, 0.01 * S], [L.rHeadlamp, 0.075 * S], [L.rHeadlamp, 0.105 * S], [0, 0.105 * S]], 14), matBrass);
    hlHousing.rotation.x = Math.PI * 0.5;
    hlHousing.position.set(0, L.boxTopY - 0.05 * S, L.boxFrontZ + 0.01 * S);
    const hlLens = makeMesh('headlamp_lens', makeLatheProfile([[0, 0], [L.rHeadlamp * 0.88, 0], [L.rHeadlamp * 0.72, 0.022 * S], [0, 0.026 * S]], 14), matLampGlow, false);
    hlLens.rotation.x = Math.PI * 0.5;
    hlLens.position.set(0, L.boxTopY - 0.05 * S, L.boxFrontZ + 0.112 * S);
    chassisPivot.add(hlHousing, hlLens);

    // 10. Optional Striped Parisian Bakery Canopy Awning (Structure Knob: hasCanopy)
    if (hasCanopy) {
        const poleOffsets = [
            [L.boxW * 0.47, L.boxRearZ + 0.04 * S],
            [-L.boxW * 0.47, L.boxRearZ + 0.04 * S],
            [L.boxW * 0.47, L.boxFrontZ - 0.04 * S],
            [-L.boxW * 0.47, L.boxFrontZ - 0.04 * S]
        ];
        for (let i = 0; i < poleOffsets.length; i++) {
            const [px, pz] = poleOffsets[i];
            makeStrutBetween(`canopy_pole_${i + 1}`, [px, L.boxTopY - 0.02 * S, pz], [px, L.canopyY + 0.02 * S, pz], 0.014 * S, matBrass, { parent: chassisPivot, embed: 0.015 * S });
        }
        const canopyW = L.boxW + 0.36 * S;
        const canopyD = L.boxL + 0.28 * S;
        const stripeCount = 5;
        const stripeW = canopyW / stripeCount;
        for (let i = 0; i < stripeCount; i++) {
            const matS = i % 2 === 0 ? matStripeA : matStripeB;
            const sx = -canopyW * 0.5 + stripeW * (i + 0.5);
            const roofSeg = makeMesh(`canopy_stripe_${i + 1}`, makeFlaredRoof(stripeW * 0.992, 0.16 * S, canopyD, 0.026 * S, 0.04 * S, { ridgeAxis: 'x' }), matS);
            roofSeg.position.set(sx, L.canopyY, L.boxCenterZ);
            chassisPivot.add(roofSeg);

            const valanceF = makeMesh(`canopy_valance_f_${i + 1}`, makeRoundedBox(stripeW * 0.96, 0.095 * S, 0.018 * S, 0.008 * S, 1, 2.4), matS);
            valanceF.position.set(sx, L.canopyY - 0.045 * S, L.boxCenterZ + canopyD * 0.5 - 0.01 * S);
            const valanceR = makeMesh(`canopy_valance_r_${i + 1}`, makeRoundedBox(stripeW * 0.96, 0.095 * S, 0.018 * S, 0.008 * S, 1, 2.4), matS);
            valanceR.position.set(sx, L.canopyY - 0.045 * S, L.boxCenterZ - canopyD * 0.5 + 0.01 * S);
            chassisPivot.add(valanceF, valanceR);
        }
        makeStrutBetween('canopy_lantern_cord', [0, L.canopyY + 0.06 * S, L.boxFrontZ + 0.04 * S], [0, L.canopyY - 0.12 * S, L.boxFrontZ + 0.04 * S], 0.006 * S, matBrass, { parent: chassisPivot });
        const lanternBulb = makeMesh('canopy_lantern_glow', makeLatheProfile([[0, 0], [0.036 * S, 0.02 * S], [0.044 * S, 0.06 * S], [0.024 * S, 0.095 * S], [0, 0.10 * S]], 12), matLampGlow, false);
        lanternBulb.position.set(0, L.canopyY - 0.21 * S, L.boxFrontZ + 0.04 * S);
        const lanternCap = makeMesh('canopy_lantern_cap', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.028 * S, 0.028 * S], [0, 0.032 * S]], 12), matBrass);
        lanternCap.position.set(0, L.canopyY - 0.12 * S, L.boxFrontZ + 0.04 * S);
        chassisPivot.add(lanternBulb, lanternCap);
    }

    // 11. Rear Luggage Rack + Tied Flour Sack + Rear Fender & Taillight (Back-3/4 Detail)
    const rackY = L.rWheelRear * 2 + 0.075 * S;
    const rackDeck = makeMesh('rear_luggage_rack', makeRoundedBox(0.24 * S, 0.022 * S, 0.34 * S, 0.008 * S, 1, 2.4), matIron);
    rackDeck.position.set(0, rackY, L.rearAxleZ - 0.02 * S);
    chassisPivot.add(rackDeck);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rack_stay_${tag}`, [sgn * 0.09 * S, rackY - 0.01 * S, L.rearAxleZ - 0.12 * S], [sgn * 0.072 * S, L.rWheelRear, L.rearAxleZ], 0.010 * S, matIron, { parent: chassisPivot, embed: 0.015 * S });
        makeStrutBetween(`rack_front_stay_${tag}`, [sgn * 0.09 * S, rackY - 0.01 * S, L.rearAxleZ + 0.12 * S], [sgn * 0.022 * S, L.seatPostTopY - 0.14 * S, L.seatZ + 0.04 * S], 0.010 * S, matIron, { parent: chassisPivot, embed: 0.015 * S });
    }
    const flourSack = makeMesh('rear_flour_sack', makeSmoothBlob(0.125 * S, { wSeg: 12, hSeg: 10, amp: 0.07, freq: 2.4, scaleX: 0.92, scaleY: 0.85, scaleZ: 1.18, seed: 19 }), matFlourSack);
    flourSack.position.set(0, rackY + 0.095 * S, L.rearAxleZ - 0.02 * S);
    flourSack.rotation.y = 0.14;
    chassisPivot.add(flourSack);

    const rearFenderGeo = new THREE.TorusGeometry(L.rWheelRear + 0.036 * S, 0.034 * S, 6, 16, Math.PI * 1.15);
    rearFenderGeo.rotateY(Math.PI * 0.5);
    const rearFender = makeMesh('rear_fender', rearFenderGeo, matFrame);
    rearFender.position.set(0, L.rWheelRear, L.rearAxleZ);
    rearFender.rotation.x = -0.18;
    chassisPivot.add(rearFender);
    rearFenderGeo.dispose();

    const tlHousing = makeMesh('taillight_housing', makeRoundedBox(0.056 * S, 0.052 * S, 0.052 * S, 0.010 * S, 1, 2.4), matBrass);
    tlHousing.position.set(0, L.rWheelRear + 0.24 * S, L.rearAxleZ - L.rWheelRear - 0.03 * S);
    const tlLens = makeMesh('taillight_lens', makeRoundedBox(0.040 * S, 0.036 * S, 0.020 * S, 0.008 * S, 1, 2.4), matTailLight, false);
    tlLens.position.set(0, L.rWheelRear + 0.24 * S, L.rearAxleZ - L.rWheelRear - 0.056 * S);
    chassisPivot.add(tlHousing, tlLens);

    // 12. Articulated 3-Wheel Assembly (Front Steer L/R + Rear Drive Wheel + Curved Fenders)
    const frontFenderGeo = new THREE.TorusGeometry(L.rWheelFront + 0.032 * S, 0.030 * S, 6, 14, Math.PI * 0.95);
    frontFenderGeo.rotateY(Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const steerPivot = markNamedPart(mountPivotAtLocal(`steer_f${side}_pivot`, chassisPivot, [sgn * L.frontTrackHalfW, L.rWheelFront, L.frontAxleZ], {
            role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] }
        }));
        const fender = makeMesh(`front_fender_${side}`, frontFenderGeo, matFrame);
        fender.position.set(0, 0.008 * S, 0);
        steerPivot.add(fender);

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_f${side}_pivot`, steerPivot, [0, 0, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_f${side}`, wPivot, {
            scale: S, wheelR: L.rWheelFront, tireW: L.tireW, side, spokeCount: 6
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    }
    frontFenderGeo.dispose();

    const rearWheelPivot = markNamedPart(mountPivotAtLocal('wheel_r_pivot', chassisPivot, [0, L.rWheelRear, L.rearAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_r', rearWheelPivot, {
        scale: S, wheelR: L.rWheelRear, tireW: L.tireW * 1.08, side: 'l', spokeCount: 6
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // 13. Sockets & Analytical Physics Collider
    addSocket('driver_seat', chassisPivot, [0, L.seatPostTopY + 0.08 * S, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, pastryY + 0.02 * S, L.boxCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(chassisPivot, { name: 'col_bakery_bike', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheelRear.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}