// Asset: two_wheeled_rickshaw | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'two_wheeled_rickshaw',
    name: 'Two-Wheeled Pulled Rickshaw',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'foldable_canopy', 'passenger_seating'],
    sceneTags: ['vehicle', 'rickshaw', 'two_wheeled', 'vintage', 'pulled_cart', 'heritage'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_lacquer', options: ['imperial_lacquer', 'jade_heritage', 'midnight_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.65, min: 1.40, max: 1.95, step: 0.05 },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Lacquer', values: { colorway: 'imperial_lacquer', accentColor: '', shaftLength: 1.65, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Open-Air', values: { colorway: 'jade_heritage', accentColor: '', shaftLength: 1.40, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Touring Folded', values: { colorway: 'imperial_lacquer', accentColor: '#FFBE0B', shaftLength: 1.90, hasCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Lantern Patrol', values: { colorway: 'midnight_ebony', accentColor: '#FF9E2C', shaftLength: 1.70, hasCanopy: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jade Parade Roadster', values: { colorway: 'jade_heritage', accentColor: '#FF6B4A', shaftLength: 1.55, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['trishaw_cycle_rickshaw', 'vintage_street_lantern', 'street_vendor_noodle_cart', 'cobblestone_market_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_lacquer', 'jade_heritage', 'midnight_ebony'], 'imperial_lacquer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.40, 1.95, 1.65);
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, shaftLength, hasCanopy, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_lacquer: { body: '#A8242E', trim: '#261C1A', wood: '#7C4D2B', canopy: '#EFE4CE', cushion: '#7A1D26', brass: '#D4A24C', glow: '#FF9E2C', tassel: '#D9383A' },
        jade_heritage: { body: '#246656', trim: '#1F2624', wood: '#8B5E34', canopy: '#F4EDE0', cushion: '#5A3A22', brass: '#D8AB54', glow: '#FFB74D', tassel: '#C93B4B' },
        midnight_ebony: { body: '#242933', trim: '#16191F', wood: '#593A22', canopy: '#363C4A', cushion: '#8C2332', brass: '#CFA049', glow: '#FF9E2C', tassel: '#E04F5F' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_lacquer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rWheel = 0.56 * S;
    const axleZ = -0.24 * S;
    const cabinHalfW = 0.44 * S;
    const cabinRearZ = -0.78 * S;
    const cabinFrontZ = 0.24 * S;
    const floorY = 0.54 * S;
    const seatTopY = 0.86 * S;
    const canopyPivotY = 1.24 * S;
    const canopyPivotZ = -0.72 * S;
    const shaftFrontZ = cabinFrontZ + shaftLength * S;

    const L = strictLayout({
        S, rWheel, rTire: 0.042 * S, tireW: 0.072 * S, rHub: 0.075 * S, rSpoke: 0.011 * S,
        axleZ, trackHalfW: 0.62 * S,
        cabinHalfW, cabinRearZ, cabinFrontZ, floorY,
        seatTopY, seatZ: -0.36 * S,
        canopyPivotY, canopyPivotZ, canopyLen: 0.96 * S, canopyArchH: 0.66 * S,
        shaftFrontZ, shaftTipY: 0.78 * S, shaftHalfW: 0.36 * S,
        rackY: 0.62 * S, rearRackZ: -0.96 * S,
        hasCanopy
    });

    const matLacquer = makeMat('mat_rickshaw_lacquer', 'primary_surface', { color: pal.body, roughness: 0.24, metalness: 0.08, hdrClearcoat: 0.78 });
    const matTrim = makeMat('mat_rickshaw_trim', 'secondary_trim', { color: pal.trim, roughness: 0.76, metalness: 0.06, microKind: 'leather' });
    const matWood = makeMat('mat_rickshaw_wood', 'wood_natural', { color: pal.wood, roughness: 0.68, metalness: 0.02, microKind: 'wood' });
    const matCanopy = makeMat('mat_rickshaw_canopy', 'cloth_accent', { color: pal.canopy, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCushion = makeMat('mat_rickshaw_cushion', 'cloth_accent', { color: pal.cushion, roughness: 0.72, metalness: 0.02, microKind: 'leather' });
    const matBrass = makeMat('mat_rickshaw_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_rickshaw_iron', 'metal_hardware', { color: '#333942', roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82 });
    const matTire = makeMat('mat_rickshaw_tire', 'secondary_trim', { color: '#1F2329', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matWheelWood = makeMat('mat_rickshaw_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.66, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelBrass = makeMat('mat_rickshaw_wheel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_rickshaw_glass', 'glass_clear', { color: '#B8E4FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matTassel = makeMat('mat_rickshaw_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth' });
    const matRattan = makeMat('mat_rickshaw_rattan', 'wood_natural', { color: '#C69B5C', roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' });
    const matLanternGlow = makeMat('mat_rickshaw_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const rearCrestDecal = makeCanvasDecal('decal_rear_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: pal.body, primaryColor: pal.brass, accentColor: '#FFF6E5', transparentBg: true
        });
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NO. 088', w * 0.5, h * 0.84, w * 0.68);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.25, clipCircle: true });

    const sidePlateDecal = makeCanvasDecal('decal_side_plate', (ctx, w, h) => {
        ctx.fillStyle = '#241B18';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 72px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RICKSHAW 88', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.38, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_lacquer;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rickshaw_lacquer) matByName.mat_rickshaw_lacquer.color.set(p.body);
        if (matByName.mat_rickshaw_trim) matByName.mat_rickshaw_trim.color.set(p.trim);
        if (matByName.mat_rickshaw_wood) matByName.mat_rickshaw_wood.color.set(p.wood);
        if (matByName.mat_rickshaw_wheel_wood) matByName.mat_rickshaw_wheel_wood.color.set(p.wood);
        if (matByName.mat_rickshaw_canopy) matByName.mat_rickshaw_canopy.color.set(p.canopy);
        if (matByName.mat_rickshaw_cushion) matByName.mat_rickshaw_cushion.color.set(p.cushion);
        if (matByName.mat_rickshaw_brass) matByName.mat_rickshaw_brass.color.set(p.brass);
        if (matByName.mat_rickshaw_wheel_brass) matByName.mat_rickshaw_wheel_brass.color.set(p.brass);
        if (matByName.mat_rickshaw_tassel) matByName.mat_rickshaw_tassel.color.set(p.tassel);
        if (matByName.mat_rickshaw_lantern_glow) {
            matByName.mat_rickshaw_lantern_glow.color.set(gx);
            setDayEmissive(matByName.mat_rickshaw_lantern_glow, gx, 0.28);
            setNightEmissive(matByName.mat_rickshaw_lantern_glow, gx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-14, 14], z: [-6, 6] }
    }));

    // 1. Underframe, Axle, Leaf Springs & Pulling Shafts
    makeStrutBetween('axle_main_shaft', [-L.trackHalfW, L.rWheel, L.axleZ], [L.trackHalfW, L.rWheel, L.axleZ], 0.026 * S, matIron, { embed: 0.02 * S, radialSeg: lodSeg(10, 6), parent: chassisPivot });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.shaftHalfW;
        const shaftPts = [
            [sx, L.floorY - 0.04 * S, L.cabinRearZ + 0.04 * S],
            [sx, L.floorY - 0.04 * S, L.cabinFrontZ],
            [sx * 0.96, L.floorY + 0.06 * S, L.cabinFrontZ + (L.shaftFrontZ - L.cabinFrontZ) * 0.36],
            [sx * 0.88, L.shaftTipY - 0.03 * S, L.cabinFrontZ + (L.shaftFrontZ - L.cabinFrontZ) * 0.72],
            [sx * 0.84, L.shaftTipY, L.shaftFrontZ]
        ];
        const shaftGeo = makeTaperedTube(shaftPts, [0.034 * S, 0.032 * S, 0.029 * S, 0.026 * S, 0.022 * S], lodSeg(18, 10), lodSeg(8, 6), { profile: 'rect', squareness: 0.55 });
        chassisPivot.add(markNamedPart(makeMesh(`pull_shaft_${tag}`, shaftGeo, matWood)));
        shaftGeo.dispose();

        const gripGeo = makeTaperedTube([
            [sx * 0.855, L.shaftTipY - 0.012 * S, L.shaftFrontZ - 0.34 * S],
            [sx * 0.84, L.shaftTipY, L.shaftFrontZ - 0.03 * S]
        ], [0.029 * S, 0.027 * S], 6, 8);
        chassisPivot.add(makeMesh(`shaft_grip_${tag}`, gripGeo, matTrim));
        gripGeo.dispose();

        const capGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.028 * S, 0.03 * S], [0.022 * S, 0.055 * S], [0, 0.065 * S]], 10);
        capGeo.rotateX(Math.PI * 0.5);
        const cap = makeMesh(`shaft_cap_${tag}`, capGeo, matBrass);
        cap.position.set(sx * 0.84, L.shaftTipY, L.shaftFrontZ - 0.01 * S);
        chassisPivot.add(cap);
        capGeo.dispose();

        const springX = sgn * (L.cabinHalfW + 0.045 * S);
        const springPts = [
            [springX, L.floorY - 0.02 * S, L.axleZ - 0.34 * S],
            [springX, L.rWheel + 0.035 * S, L.axleZ - 0.16 * S],
            [springX, L.rWheel + 0.018 * S, L.axleZ],
            [springX, L.rWheel + 0.035 * S, L.axleZ + 0.16 * S],
            [springX, L.floorY - 0.02 * S, L.axleZ + 0.34 * S]
        ];
        const springGeo = makeTaperedTube(springPts, [0.016 * S, 0.022 * S, 0.026 * S, 0.022 * S, 0.016 * S], lodSeg(14, 8), 6, { profile: 'strap', aspect: 0.55, normalHint: [0, 1, 0] });
        chassisPivot.add(makeMesh(`leaf_spring_${tag}`, springGeo, matIron));
        springGeo.dispose();

        const clampBlock = makeMesh(`spring_clamp_${tag}`, makeRoundedBox(0.058 * S, 0.065 * S, 0.072 * S, 0.008 * S, 2, 2.4), matBrass);
        clampBlock.position.set(springX, L.rWheel + 0.015 * S, L.axleZ);
        chassisPivot.add(clampBlock);

        makeStrutBetween(`spring_shackle_rear_${tag}`, [springX, L.floorY - 0.02 * S, L.axleZ - 0.34 * S], [sx, L.floorY - 0.04 * S, L.axleZ - 0.34 * S], 0.016 * S, matIron, { parent: chassisPivot });
        makeStrutBetween(`spring_shackle_front_${tag}`, [springX, L.floorY - 0.02 * S, L.axleZ + 0.34 * S], [sx, L.floorY - 0.04 * S, L.axleZ + 0.34 * S], 0.016 * S, matIron, { parent: chassisPivot });

        const skidGeo = makeTaperedTube([
            [sx * 0.92, L.floorY - 0.04 * S, L.cabinRearZ + 0.08 * S],
            [sx * 0.92, L.floorY - 0.22 * S, L.cabinRearZ - 0.14 * S],
            [sx * 0.92, L.floorY - 0.25 * S, L.cabinRearZ - 0.24 * S]
        ], [0.018 * S, 0.016 * S, 0.015 * S], 8, 6);
        chassisPivot.add(makeMesh(`rear_rest_skid_${tag}`, skidGeo, matIron));
        skidGeo.dispose();

        const stepPlate = makeMesh(`step_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.026 * S, 0.18 * S, 0.006 * S, 2, 2.4)), matBrass);
        stepPlate.position.set(sgn * (L.cabinHalfW + 0.06 * S), L.floorY - 0.13 * S, L.cabinFrontZ - 0.02 * S);
        chassisPivot.add(stepPlate);
        makeStrutBetween(`step_bracket_${tag}`, [sx, L.floorY - 0.04 * S, L.cabinFrontZ - 0.02 * S], [sgn * (L.cabinHalfW + 0.06 * S), L.floorY - 0.13 * S, L.cabinFrontZ - 0.02 * S], 0.014 * S, matIron, { parent: chassisPivot });
    }

    makeStrutBetween('front_pull_crossbar', [-L.shaftHalfW * 0.84, L.shaftTipY, L.shaftFrontZ - 0.08 * S], [L.shaftHalfW * 0.84, L.shaftTipY, L.shaftFrontZ - 0.08 * S], 0.021 * S, matWood, { embed: 0.015 * S, parent: chassisPivot });
    for (const [idx, cz] of [L.cabinRearZ + 0.12 * S, L.axleZ, L.cabinFrontZ - 0.04 * S].entries()) {
        makeStrutBetween(`underframe_crossbeam_${idx}`, [-L.shaftHalfW, L.floorY - 0.04 * S, cz], [L.shaftHalfW, L.floorY - 0.04 * S, cz], 0.024 * S, matWood, { parent: chassisPivot });
    }

    // 2. Sculpted Lacquered Carriage Body & Footwell
    const floorSlab = markNamedPart(makeMesh('carriage_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 1.92, 0.068 * S, L.cabinFrontZ - L.cabinRearZ, 0.016 * S, 2, 2.5)), matWood));
    floorSlab.position.set(0, L.floorY, (L.cabinFrontZ + L.cabinRearZ) * 0.5);
    chassisPivot.add(floorSlab);

    const floorMat = makeMesh('footwell_mat', makeRoundedBox(L.cabinHalfW * 1.56, 0.022 * S, 0.44 * S, 0.008 * S, 2, 2.4), matRattan);
    floorMat.position.set(0, L.floorY + 0.042 * S, L.cabinFrontZ - 0.24 * S);
    chassisPivot.add(floorMat);

    const sideProfile = [
        [L.cabinRearZ, L.floorY + 0.01 * S],
        [L.cabinFrontZ + 0.04 * S, L.floorY + 0.01 * S],
        [L.cabinFrontZ + 0.10 * S, L.floorY + 0.28 * S],
        [L.cabinFrontZ - 0.04 * S, L.floorY + 0.32 * S],
        [L.cabinFrontZ - 0.22 * S, L.floorY + 0.22 * S],
        [L.cabinFrontZ - 0.34 * S, L.floorY + 0.48 * S],
        [L.cabinRearZ + 0.12 * S, L.canopyPivotY + 0.02 * S],
        [L.cabinRearZ - 0.04 * S, L.canopyPivotY - 0.06 * S]
    ];
    const sidePanelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideProfile, 0.056 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.045 * S, bevelSegments: 2 }));
    const sidePanels = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const panel = markNamedPart(makeMesh(`carriage_side_${tag}`, sidePanelGeo, matLacquer));
        panel.position.set(sgn * (L.cabinHalfW - 0.026 * S), 0, 0);
        chassisPivot.add(panel);
        sidePanels[tag] = panel;

        const armRailGeo = makeTaperedTube([
            [sgn * (L.cabinHalfW + 0.006 * S), L.canopyPivotY - 0.04 * S, L.cabinRearZ + 0.10 * S],
            [sgn * (L.cabinHalfW + 0.014 * S), L.floorY + 0.50 * S, L.cabinFrontZ - 0.33 * S],
            [sgn * (L.cabinHalfW + 0.010 * S), L.floorY + 0.28 * S, L.cabinFrontZ - 0.18 * S]
        ], 0.016 * S, 10, 8);
        chassisPivot.add(makeMesh(`armrest_brass_rail_${tag}`, armRailGeo, matBrass));
        armRailGeo.dispose();

        const mudguardArc = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.024 * S, 6, lodSeg(14, 8), Math.PI * 0.72);
        mudguardArc.rotateY(Math.PI * 0.5);
        mudguardArc.rotateX(Math.PI * 0.14);
        const mudguard = makeMesh(`mudguard_${tag}`, mudguardArc, matLacquer);
        mudguard.scale.set(1.65, 1.0, 1.0);
        mudguard.position.set(sgn * L.trackHalfW, L.rWheel, L.axleZ);
        chassisPivot.add(mudguard);
        mudguardArc.dispose();

        makeStrutBetween(`mudguard_stay_front_${tag}`, [sgn * (L.cabinHalfW - 0.01 * S), L.floorY + 0.18 * S, L.axleZ + 0.24 * S], [sgn * (L.trackHalfW - 0.01 * S), L.rWheel + 0.44 * S, L.axleZ + 0.40 * S], 0.011 * S, matIron, { parent: chassisPivot });
        makeStrutBetween(`mudguard_stay_rear_${tag}`, [sgn * (L.cabinHalfW - 0.01 * S), L.floorY + 0.22 * S, L.axleZ - 0.26 * S], [sgn * (L.trackHalfW - 0.01 * S), L.rWheel + 0.44 * S, L.axleZ - 0.40 * S], 0.011 * S, matIron, { parent: chassisPivot });
    }
    sidePanelGeo.dispose();

    const backPanel = markNamedPart(makeMesh('carriage_back_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 1.96, L.canopyPivotY - L.floorY + 0.02 * S, 0.072 * S, 0.018 * S, 2, 2.5)), matLacquer));
    backPanel.position.set(0, (L.canopyPivotY + L.floorY) * 0.5 + 0.01 * S, L.cabinRearZ - 0.008 * S);
    backPanel.rotation.x = -0.10;
    chassisPivot.add(backPanel);

    const backTrim = makeMesh('carriage_back_trim', makeRecessedPanel(L.cabinHalfW * 1.54, 0.44 * S, 0.036 * S, 0.028 * S, 0.016 * S, 0.008 * S), matBrass);
    backTrim.rotation.set(0.10, Math.PI, 0);
    backTrim.position.set(0, L.floorY + 0.34 * S, L.cabinRearZ - 0.044 * S);
    chassisPivot.add(backTrim);

    const splashApron = makeMesh('front_splash_apron', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 1.88, 0.30 * S, 0.056 * S, 0.016 * S, 2, 2.5)), matLacquer);
    splashApron.position.set(0, L.floorY + 0.16 * S, L.cabinFrontZ + 0.065 * S);
    splashApron.rotation.x = 0.24;
    chassisPivot.add(splashApron);

    const splashRim = makeMesh('front_splash_brass_rim', makeRoundedBox(L.cabinHalfW * 1.92, 0.028 * S, 0.066 * S, 0.008 * S, 2, 2.4), matBrass);
    splashRim.position.set(0, L.floorY + 0.30 * S, L.cabinFrontZ + 0.10 * S);
    splashRim.rotation.x = 0.24;
    chassisPivot.add(splashRim);

    // 3. Plush Upholstered Passenger Seat & Bolsters
    const seatBox = makeMesh('seat_base_box', makeRoundedBox(L.cabinHalfW * 1.78, 0.22 * S, 0.48 * S, 0.016 * S, 2, 2.4), matWood);
    seatBox.position.set(0, L.floorY + 0.12 * S, L.seatZ - 0.08 * S);
    const seatCushion = markNamedPart(makeMesh('seat_cushion', makeRoundedBox(L.cabinHalfW * 1.74, 0.13 * S, 0.48 * S, 0.046 * S, 3, 2.2), matCushion));
    seatCushion.position.set(0, L.seatTopY - 0.04 * S, L.seatZ - 0.06 * S);
    const seatBack = markNamedPart(makeMesh('seat_backrest', makeRoundedBox(L.cabinHalfW * 1.72, 0.44 * S, 0.12 * S, 0.044 * S, 3, 2.2), matCushion));
    seatBack.position.set(0, L.seatTopY + 0.18 * S, L.cabinRearZ + 0.12 * S);
    seatBack.rotation.x = -0.14;
    chassisPivot.add(seatBox, seatCushion, seatBack);

    const tuftGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    for (const tx of [-0.22 * S, -0.07 * S, 0.07 * S, 0.22 * S]) {
        const tuft = makeMesh(`seat_tuft_${tx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(tx) * 100)}`, tuftGeo, matBrass);
        tuft.position.set(tx, L.seatTopY + 0.20 * S, L.cabinRearZ + 0.182 * S);
        chassisPivot.add(tuft);
    }
    tuftGeo.dispose();

    const bolsterGeo = makeLatheProfile([[0, -0.18 * S], [0.056 * S, -0.16 * S], [0.062 * S, 0], [0.056 * S, 0.16 * S], [0, 0.18 * S]], 10);
    bolsterGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const bolster = makeMesh(`seat_bolster_${sgn > 0 ? 'l' : 'r'}`, bolsterGeo, matCushion);
        bolster.position.set(sgn * (L.cabinHalfW - 0.095 * S), L.seatTopY + 0.06 * S, L.seatZ - 0.06 * S);
        chassisPivot.add(bolster);
    }
    bolsterGeo.dispose();

    // 4. Articulated Folding Canopy Hood (or Open-Air Folded Boot Cover)
    if (hasCanopy) {
        const canopyPivot = markNamedPart(mountPivotAtLocal('canopy_pivot', chassisPivot, [0, L.canopyPivotY, L.canopyPivotZ], {
            role: 'canopy_fold', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }
        }));
        const foldRad = openAmount * Math.PI * 0.44;
        const canopyOffset = makeOffsetGroup(canopyPivot, 'canopy_offset', { rot: [-foldRad, 0, 0] });

        const makeArchProfile = (hw, archH, thick) => {
            const pts = [];
            const segs = 10;
            for (let i = 0; i <= segs; i++) {
                const a = Math.PI - (i / segs) * Math.PI;
                pts.push([Math.cos(a) * hw, Math.sin(a) * archH]);
            }
            for (let i = segs; i >= 0; i--) {
                const a = Math.PI - (i / segs) * Math.PI;
                pts.push([Math.cos(a) * (hw - thick), Math.max(0, Math.sin(a) * (archH - thick))]);
            }
            return pts;
        };

        const hoodPts = [
            [0, -0.02 * S, -0.04 * S],
            [0, 0.04 * S, L.canopyLen * 0.32],
            [0, 0.06 * S, L.canopyLen * 0.68],
            [0, 0.01 * S, L.canopyLen]
        ];
        const hoodStations = [
            { t: 0.0, profile: makeArchProfile(L.cabinHalfW * 1.03, L.canopyArchH * 0.88, 0.032 * S) },
            { t: 0.34, profile: makeArchProfile(L.cabinHalfW * 1.08, L.canopyArchH * 1.02, 0.032 * S) },
            { t: 0.72, profile: makeArchProfile(L.cabinHalfW * 1.08, L.canopyArchH * 1.04, 0.032 * S) },
            { t: 1.0, profile: makeArchProfile(L.cabinHalfW * 1.04, L.canopyArchH * 0.94, 0.032 * S) }
        ];
        const hoodGeo = makeLoftSurface(hoodPts, hoodStations, { tubularSeg: lodSeg(14, 8), radialSeg: 22, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
        canopyOffset.add(markNamedPart(makeMesh('canopy_fabric_hood', hoodGeo, matCanopy)));
        hoodGeo.dispose();

        const rearCapGeo = makeRoundedBox(L.cabinHalfW * 1.94, L.canopyArchH * 0.82, 0.036 * S, 0.014 * S, 2, 2.4);
        const rearCap = makeMesh('canopy_rear_curtain', rearCapGeo, matCanopy);
        rearCap.position.set(0, L.canopyArchH * 0.40, -0.032 * S);
        canopyOffset.add(rearCap);

        const winFrame = makeMesh('canopy_rear_window_frame', makeRecessedPanel(0.28 * S, 0.16 * S, 0.034 * S, 0.024 * S, 0.018 * S, 0.006 * S), matBrass);
        winFrame.rotation.y = Math.PI;
        winFrame.position.set(0, L.canopyArchH * 0.50, -0.052 * S);
        const winGlass = makeMesh('canopy_rear_window_glass', makeRoundedBox(0.22 * S, 0.105 * S, 0.012 * S, 0.004 * S, 1, 2.6), matGlass, false);
        winGlass.position.set(0, L.canopyArchH * 0.50, -0.056 * S);
        canopyOffset.add(winFrame, winGlass);

        for (const [idx, rz] of [0.02 * S, L.canopyLen * 0.48, L.canopyLen - 0.02 * S].entries()) {
            const bowPts = [];
            for (let i = 0; i <= 8; i++) {
                const a = Math.PI - (i / 8) * Math.PI;
                bowPts.push([Math.cos(a) * L.cabinHalfW * 1.07, Math.sin(a) * L.canopyArchH * 1.03 + 0.03 * S, rz]);
            }
            const bowGeo = makeTaperedTube(bowPts, 0.014 * S, 12, 6);
            canopyOffset.add(makeMesh(`canopy_bow_${idx}`, bowGeo, matBrass));
            bowGeo.dispose();
        }

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`canopy_stay_lower_${tag}`, [sgn * (L.cabinHalfW + 0.028 * S), 0.0, 0.0], [sgn * (L.cabinHalfW + 0.045 * S), 0.22 * S, 0.24 * S], 0.012 * S, matBrass, { parent: canopyOffset });
            makeStrutBetween(`canopy_stay_upper_${tag}`, [sgn * (L.cabinHalfW + 0.045 * S), 0.22 * S, 0.24 * S], [sgn * (L.cabinHalfW + 0.028 * S), 0.14 * S, L.canopyLen * 0.62], 0.012 * S, matBrass, { parent: canopyOffset });
            const hingeHub = makeMesh(`canopy_hinge_knob_${tag}`, makeRoundedBox(0.038 * S, 0.048 * S, 0.048 * S, 0.014 * S, 2, 2.4), matBrass);
            hingeHub.position.set(sgn * (L.cabinHalfW + 0.022 * S), 0, 0);
            canopyOffset.add(hingeHub);
        }
    } else {
        const bootRollGeo = makeTaperedTube([
            [-L.cabinHalfW * 0.98, L.canopyPivotY + 0.02 * S, L.canopyPivotZ + 0.04 * S],
            [-L.cabinHalfW * 0.50, L.canopyPivotY + 0.06 * S, L.canopyPivotZ - 0.02 * S],
            [0, L.canopyPivotY + 0.07 * S, L.canopyPivotZ - 0.04 * S],
            [L.cabinHalfW * 0.50, L.canopyPivotY + 0.06 * S, L.canopyPivotZ - 0.02 * S],
            [L.cabinHalfW * 0.98, L.canopyPivotY + 0.02 * S, L.canopyPivotZ + 0.04 * S]
        ], [0.052 * S, 0.068 * S, 0.074 * S, 0.068 * S, 0.052 * S], 12, 8);
        chassisPivot.add(markNamedPart(makeMesh('folded_canopy_boot', bootRollGeo, matCanopy)));
        bootRollGeo.dispose();
    }

    // 5. Twin Brass Carriage Lanterns (Warm Night Accents)
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.062 * S, 0.01 * S], [0.052 * S, 0.035 * S], [0.024 * S, 0.065 * S], [0.018 * S, 0.09 * S], [0, 0.098 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * (L.cabinHalfW + 0.10 * S);
        const ly = L.floorY + 0.42 * S;
        const lz = L.cabinFrontZ - 0.14 * S;

        makeStrutBetween(`lantern_bracket_${tag}`, [sgn * (L.cabinHalfW - 0.01 * S), ly - 0.09 * S, lz], [lx, ly - 0.06 * S, lz], 0.011 * S, matIron, { parent: chassisPivot });
        const lBase = makeMesh(`lantern_base_${tag}`, makeRoundedBox(0.088 * S, 0.036 * S, 0.088 * S, 0.010 * S, 2, 2.4), matBrass);
        lBase.position.set(lx, ly - 0.06 * S, lz);
        const lGlass = makeMesh(`lantern_glass_${tag}`, makeRoundedBox(0.082 * S, 0.125 * S, 0.082 * S, 0.014 * S, 2, 2.2), matGlass, false);
        lGlass.position.set(lx, ly + 0.018 * S, lz);
        const lCore = makeMesh(`lantern_flame_${tag}`, new THREE.SphereGeometry(0.026 * S, 8, 6), matLanternGlow, false);
        lCore.position.set(lx, ly + 0.012 * S, lz);
        const lCap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matBrass);
        lCap.position.set(lx, ly + 0.078 * S, lz);
        chassisPivot.add(lBase, lGlass, lCore, lCap);
    }
    lanternCapGeo.dispose();

    // 6. Hero Asymmetry: Left Brass Bell + Lucky Tassel & Right Rear Luggage Trunk + Parasol
    const bellDomeGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.046 * S, 0.018 * S], [0.034 * S, 0.042 * S], [0, 0.048 * S]], 10);
    const pullerBell = makeMesh('puller_brass_bell', bellDomeGeo, matBrass);
    pullerBell.position.set(L.shaftHalfW * 0.90, L.shaftTipY + 0.024 * S, L.shaftFrontZ - 0.44 * S);
    chassisPivot.add(pullerBell);
    bellDomeGeo.dispose();

    const tasselGeo = makeLatheProfile([[0, -0.14 * S], [0.024 * S, -0.13 * S], [0.016 * S, -0.02 * S], [0.022 * S, 0.0], [0, 0.015 * S]], 8);
    const luckyTassel = makeMesh('lucky_silk_tassel', tasselGeo, matTassel);
    luckyTassel.position.set(L.cabinHalfW + 0.10 * S, L.floorY + 0.34 * S, L.cabinFrontZ - 0.14 * S);
    chassisPivot.add(luckyTassel);
    tasselGeo.dispose();

    const rearRack = markNamedPart(makeMesh('rear_luggage_rack', makeRoundedBox(L.cabinHalfW * 1.56, 0.032 * S, 0.30 * S, 0.008 * S, 2, 2.4), matWood));
    rearRack.position.set(0, L.rackY, L.rearRackZ);
    chassisPivot.add(rearRack);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`rack_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.28 * S, L.floorY - 0.02 * S, L.cabinRearZ], [sgn * 0.28 * S, L.rackY, L.rearRackZ - 0.10 * S], 0.013 * S, matIron, { parent: chassisPivot });
    }

    const suitcase = makeMesh('vintage_travel_case', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.24 * S, 0.22 * S, 0.022 * S, 2, 2.4)), matTrim);
    suitcase.position.set(-0.14 * S, L.rackY + 0.132 * S, L.rearRackZ);
    suitcase.rotation.y = 0.08;
    const strapL = makeMesh('suitcase_strap_l', makeRoundedBox(0.032 * S, 0.252 * S, 0.232 * S, 0.006 * S, 1, 2.6), matBrass);
    strapL.position.set(-0.23 * S, L.rackY + 0.132 * S, L.rearRackZ);
    strapL.rotation.y = 0.08;
    const strapR = makeMesh('suitcase_strap_r', makeRoundedBox(0.032 * S, 0.252 * S, 0.232 * S, 0.006 * S, 1, 2.6), matBrass);
    strapR.position.set(-0.05 * S, L.rackY + 0.132 * S, L.rearRackZ);
    strapR.rotation.y = 0.08;
    chassisPivot.add(suitcase, strapL, strapR);

    const parasolGeo = makeLatheProfile([[0, -0.36 * S], [0.016 * S, -0.34 * S], [0.032 * S, -0.10 * S], [0.044 * S, 0.18 * S], [0.014 * S, 0.34 * S], [0, 0.38 * S]], 10);
    const foldedParasol = makeMesh('folded_oilpaper_parasol', parasolGeo, matTassel);
    foldedParasol.position.set(0.22 * S, L.rackY + 0.16 * S, L.rearRackZ + 0.02 * S);
    foldedParasol.rotation.set(0.18, 0.12, -0.54);
    chassisPivot.add(foldedParasol);
    parasolGeo.dispose();

    // 7. Two Large Spoked Vintage Wheels (Centered Strictly at Local [0, 0, 0])
    const tireGeo = new THREE.TorusGeometry(L.rWheel - L.rTire, L.rTire, lodSeg(10, 6), lodSeg(28, 16));
    tireGeo.rotateY(Math.PI * 0.5);
    const felloeGeo = new THREE.TorusGeometry(L.rWheel - L.rTire * 1.95, 0.026 * S, lodSeg(8, 6), lodSeg(24, 14));
    felloeGeo.rotateY(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([[0, -0.068 * S], [L.rHub * 0.72, -0.068 * S], [L.rHub, -0.034 * S], [L.rHub, 0.034 * S], [L.rHub * 0.72, 0.068 * S], [0, 0.068 * S]], lodSeg(12, 8));
    hubGeo.rotateZ(Math.PI * 0.5);
    const hubCapGeo = makeLatheProfile([[0, 0], [L.rHub * 0.62, 0], [L.rHub * 0.60, 0.028 * S], [L.rHub * 0.38, 0.046 * S], [0, 0.052 * S]], 10);
    const spokeCount = 12;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, L.axleZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        wPivot.add(makeMesh(`wheel_tire_${side}`, tireGeo, matTire));
        wPivot.add(makeMesh(`wheel_felloe_${side}`, felloeGeo, matWheelWood));
        wPivot.add(makeMesh(`wheel_hub_${side}`, hubGeo, matWheelWood));

        const capMesh = makeMesh(`wheel_hubcap_${side}`, hubCapGeo, matWheelBrass);
        capMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        capMesh.position.set(sgn * 0.058 * S, 0, 0);
        wPivot.add(capMesh);

        const rSpokeEnd = L.rWheel - L.rTire * 1.95;
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const py = Math.cos(ang) * rSpokeEnd;
            const pz = Math.sin(ang) * rSpokeEnd;
            makeStrutBetween(`wheel_spoke_${side}_${i}`, [0, 0, 0], [0, py, pz], L.rSpoke, matWheelWood, { embed: 0.012 * S, radialSeg: 6, parent: wPivot });
        }
    }
    tireGeo.dispose();
    felloeGeo.dispose();
    hubGeo.dispose();
    hubCapGeo.dispose();

    // 8. Surface Decals (Rear Crest & Side Plates)
    mountSurfaceDecal('decal_rear_medallion', backPanel, rearCrestDecal, [0.32 * S, 0.32 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005, offsetUV: [0, 0.06 * S], parent: chassisPivot
    });
    mountSurfaceDecal('decal_side_l', sidePanels.l, sidePlateDecal, [0.24 * S, 0.11 * S], {
        face: '+x', surfaceOffset: 0.005, offsetUV: [-0.08 * S, -0.02 * S], parent: chassisPivot
    });
    mountSurfaceDecal('decal_side_r', sidePanels.r, sidePlateDecal, [0.24 * S, 0.11 * S], {
        face: '-x', surfaceOffset: 0.005, offsetUV: [0.08 * S, -0.02 * S], parent: chassisPivot
    });

    // 9. Sockets & Analytical Physics Collider
    addSocket('driver_seat', chassisPivot, [0, L.seatTopY + 0.02 * S, L.seatZ], [0, 0, 0], { accepts: ['character_driver', 'character_rider'] });
    addSocket('puller_handle', chassisPivot, [0, L.shaftTipY, L.shaftFrontZ - 0.14 * S], [0, 0, 0], { accepts: ['reins_anchor', 'character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.rackY + 0.025 * S, L.rearRackZ], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_rickshaw_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.shaftFrontZ - L.axleZ).toFixed(4))
        }
    });
}