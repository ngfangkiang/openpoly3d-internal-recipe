// Asset: striped_poker_chip_rack | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'striped_poker_chip_rack',
    name: 'Striped Poker Chip Rack',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'usable_prop'],
    sceneTags: ['poker', 'casino', 'chips', 'rack', 'boardgame', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        chipCount: { type: 'number', group: 'proportion', default: 48, min: 24, max: 72, step: 12 },
        rackStyle: { type: 'select', group: 'structure', default: 'acrylic', options: ['acrylic', 'mahogany', 'carbon'] },
        showHandle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Casino Rack', values: { rarity: 'epic', chipCount: 48, rackStyle: 'acrylic', showHandle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minified Poker Tray', values: { rarity: 'rare', chipCount: 24, rackStyle: 'carbon', showHandle: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'High-Roller Mahogany Rack', values: { rarity: 'legendary', chipCount: 72, rackStyle: 'mahogany', showHandle: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Cyber Chips', values: { rarity: 'epic', chipCount: 48, rackStyle: 'carbon', showHandle: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vegas Diamond Stack', values: { rarity: 'legendary', chipCount: 60, rackStyle: 'acrylic', showHandle: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_roulette_wheel', 'casino_vinyl_dealer', 'blackjack_table_mat', 'lucky_dice_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const chipCount = clamp(options.chipCount, 24, 72, 48);
    const rackStyle = pick(options.rackStyle, ['acrylic', 'mahogany', 'carbon'], 'acrylic');
    const showHandle = options.showHandle !== undefined ? Boolean(options.showHandle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, chipCount, rackStyle, showHandle, nightMode, scale: S });

    const L = strictLayout({
        S,
        rackW: 0.32 * S,
        rackH: 0.08 * S,
        rackD: 0.14 * S,
        chipR: 0.04 * S,
        chipThick: 0.006 * S,
        wallT: 0.008 * S
    });

    // Materials Palette
    const RACK_MATS = {
        acrylic: { color: '#E8F5FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.55 },
        mahogany: { color: '#6A2A18', roughness: 0.62, metalness: 0.05, microKind: 'bark' },
        carbon: { color: '#1F232B', roughness: 0.28, metalness: 0.42, microKind: 'carbon_weave' }
    };
    const activeRack = RACK_MATS[rackStyle] || RACK_MATS.acrylic;

    const matRack = makeMat('mat_chip_rack_base', 'primary_surface', activeRack);
    const matHandle = makeMat('mat_chip_rack_handle', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58 });

    // Chips Color Ramps
    const CHIP_COLORS = {
        rare: ['#3B8C5A', '#EEF5FB', '#3B8C5A'],       // Green & White
        epic: ['#2F6FD6', '#EEF5FB', '#C93B4B'],       // Blue, White & Red
        legendary: ['#C93B4B', '#FFF6E5', '#D4A24C']  // Red, Cream & Brass
    };
    const activeColors = CHIP_COLORS[rarity] || CHIP_COLORS.epic;

    const matChipBase = makeMat('mat_chip_base', 'organic_skin', { color: activeColors[0], roughness: 0.45, metalness: 0.04 });
    const matChipStripe = makeMat('mat_chip_stripe', 'cloth_accent', { color: activeColors[1], roughness: 0.48, metalness: 0.02 });
    const matChipCore = makeMat('mat_chip_core', 'emissive_core', {
        color: activeColors[2], roughness: 0.30, metalness: 0.12,
        emissive: activeColors[2], emissiveIntensity: nightMode ? 1.50 : 0.15,
        dayEmissive: activeColors[2], dayEmissiveIntensity: 0.15, nightEmissive: activeColors[2], nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const styleCfg = RACK_MATS[applied.rackStyle] || RACK_MATS.acrylic;
        if (matByName.mat_chip_rack_base) {
            matByName.mat_chip_rack_base.color.set(styleCfg.color);
            matByName.mat_chip_rack_base.roughness = styleCfg.roughness;
            matByName.mat_chip_rack_base.metalness = styleCfg.metalness;
            matByName.mat_chip_rack_base.transparent = !!styleCfg.transparent;
            matByName.mat_chip_rack_base.opacity = styleCfg.opacity !== undefined ? styleCfg.opacity : 1.0;
        }
        const colors = CHIP_COLORS[applied.rarity] || CHIP_COLORS.epic;
        if (matByName.mat_chip_base) matByName.mat_chip_base.color.set(colors[0]);
        if (matByName.mat_chip_stripe) matByName.mat_chip_stripe.color.set(colors[1]);
        if (matByName.mat_chip_core) {
            matByName.mat_chip_core.color.set(colors[2]);
            setDayEmissive(matByName.mat_chip_core, colors[2], 0.15);
            setNightEmissive(matByName.mat_chip_core, colors[2], 1.50);
        }
    });

    // 1. Rack Base Tray Construction
    const bottomGeo = makeRoundedBox(L.rackW, L.wallT, L.rackD, 0.006 * S, 1, 2.5);
    const bottomTray = makeMesh('rack_bottom', bottomGeo, matRack);
    bottomTray.position.y = L.wallT * 0.5;
    animGroup.add(bottomTray);
    bottomGeo.dispose();

    const endWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.rackH, L.rackD, 0.004 * S, 1, 2.2));
    const leftWall = makeMesh('rack_wall_left', endWallGeo, matRack);
    leftWall.position.set(-L.rackW * 0.5 + L.wallT * 0.5, L.rackH * 0.5, 0);
    animGroup.add(leftWall);

    const rightWall = makeMesh('rack_wall_right', endWallGeo, matRack);
    rightWall.position.set(L.rackW * 0.5 - L.wallT * 0.5, L.rackH * 0.5, 0);
    animGroup.add(rightWall);
    endWallGeo.dispose();

    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - L.wallT * 2, L.rackH * 0.4, L.wallT, 0.002 * S, 1, 2.0));
    const backWall = makeMesh('rack_wall_back', sideWallGeo, matRack);
    backWall.position.set(0, L.rackH * 0.2, -L.rackD * 0.5 + L.wallT * 0.5);
    animGroup.add(backWall);

    const frontWall = makeMesh('rack_wall_front', sideWallGeo, matRack);
    frontWall.position.set(0, L.rackH * 0.2, L.rackD * 0.5 - L.wallT * 0.5);
    animGroup.add(frontWall);
    sideWallGeo.dispose();

    // 2. Partition Ridges (Creates 4 slots for chip stacks)
    const ridgeGeo = makeRoundedBox(L.wallT * 0.8, L.rackH * 0.6, L.rackD - L.wallT * 2, 0.002 * S, 1, 2.0);
    const slotsX = [-L.rackW * 0.25, 0, L.rackW * 0.25];
    for (let i = 0; i < slotsX.length; i++) {
        const ridge = makeMesh(`rack_partition_${i + 1}`, ridgeGeo, matRack);
        ridge.position.set(slotsX[i], L.rackH * 0.3, 0);
        animGroup.add(ridge);
    }
    ridgeGeo.dispose();

    // 3. Procedural Striped Poker Chips
    const chipBaseGeo = makeLatheProfile([
        [0, 0], [L.chipR * 0.90, 0], [L.chipR, L.chipThick * 0.15],
        [L.chipR, L.chipThick * 0.85], [L.chipR * 0.90, L.chipThick], [0, L.chipThick]
    ], 16);

    const ringGeo = makeLatheProfile([
        [L.chipR * 0.40, -0.0002 * S], [L.chipR * 0.45, -0.0002 * S],
        [L.chipR * 0.45, L.chipThick + 0.0002 * S], [L.chipR * 0.40, L.chipThick + 0.0002 * S]
    ], 12);

    const coreGeo = makeLatheProfile([
        [0, -0.0004 * S], [L.chipR * 0.38, -0.0004 * S],
        [L.chipR * 0.38, L.chipThick + 0.0004 * S], [0, L.chipThick + 0.0004 * S]
    ], 10);

    const stripeSegmentGeo = makeRoundedBox(L.chipR * 0.24, L.chipThick + 0.0006 * S, L.chipR * 0.14, 0.0004 * S, 1, 2.0);

    const totalSlots = 4;
    const chipsPerSlot = Math.ceil(chipCount / totalSlots);
    const slotXPositions = [-L.rackW * 0.375, -L.rackW * 0.125, L.rackW * 0.125, L.rackW * 0.375];

    let chipIdx = 0;
    for (let s = 0; s < totalSlots; s++) {
        const startX = slotXPositions[s];
        for (let c = 0; c < chipsPerSlot; c++) {
            const chipGroup = new THREE.Group();
            chipGroup.name = `poker_chip_group_${chipIdx}`;

            // Base Body
            const mainMesh = makeMesh('chip_base', chipBaseGeo, matChipBase);
            chipGroup.add(mainMesh);

            // Center Sticker Core
            const coreMesh = makeMesh('chip_core', coreGeo, matChipCore);
            chipGroup.add(coreMesh);

            // Inlaid Ring Detail
            const ringMesh = makeMesh('chip_ring', ringGeo, matChipStripe);
            chipGroup.add(ringMesh);

            // Outer Radial Stripes (asymmetric 6-way edge stripes)
            for (let st = 0; st < 6; st++) {
                const angle = (st * Math.PI) / 3;
                const stripe = makeMesh(`chip_stripe_${st}`, stripeSegmentGeo, matChipStripe);
                stripe.position.set(Math.cos(angle) * L.chipR * 0.88, L.chipThick * 0.5, Math.sin(angle) * L.chipR * 0.88);
                stripe.rotation.y = -angle;
                chipGroup.add(stripe);
            }

            // Position with realistic slight rotational variations (cascasding dynamic look)
            const stackZ = -L.rackD * 0.38 + (c * (L.chipThick * 1.05));
            chipGroup.position.set(startX, L.chipR + L.wallT, stackZ);
            chipGroup.rotation.set(Math.PI * 0.5, 0, (c * 0.26) + (s * 0.85));

            animGroup.add(chipGroup);
            chipIdx++;
        }
    }

    chipBaseGeo.dispose();
    ringGeo.dispose();
    coreGeo.dispose();
    stripeSegmentGeo.dispose();

    // 4. Center Carrying Handle (Asymmetry and focal point)
    if (showHandle) {
        const handleLoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.chipR * 0.25, 0], [L.chipR * 0.35, 0], [L.chipR * 0.35, 0.08 * S],
            [L.chipR * 0.15, 0.10 * S], [0, 0.10 * S]
        ], 12));
        const handleLeft = makeMesh('rack_handle_arch', handleLoopGeo, matHandle);
        handleLeft.position.set(0, L.rackH, 0);
        animGroup.add(handleLeft);
        handleLoopGeo.dispose();
    }

    // 5. Setup Interactive Sockets & Physics Colliders
    addSocket('pickup_center', animGroup, [0, L.rackH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_poker_rack_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}