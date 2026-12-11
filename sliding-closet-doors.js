// Asset: sliding_closet_doors | Pack: interior | OpenPoly3D V1.0 Recipe
// Dual-track bypass sliding closet wardrobe with louvered, mirror, and shoji door styles.

export const meta = {
    id: 'sliding_closet_doors',
    name: 'Sliding Closet Doors',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_wardrobe', 'sliding_doors', 'surface_placement'],
    sceneTags: ['closet', 'wardrobe', 'sliding_door', 'bedroom', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_linen', options: ['oak_linen', 'walnut_bronze', 'nordic_ash'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.50, max: 2.10, step: 0.15 },
        doorStyle: { type: 'select', group: 'structure', default: 'louvered', options: ['louvered', 'mirror_framed', 'shoji_grid'] },
        hasTopValance: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oak Louvered Closet',
            values: { colorway: 'oak_linen', widthSpan: 1.80, doorStyle: 'louvered', hasTopValance: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Mirror Wardrobe',
            values: { colorway: 'nordic_ash', widthSpan: 1.50, doorStyle: 'mirror_framed', hasTopValance: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Open Shoji Closet',
            values: { colorway: 'walnut_bronze', widthSpan: 2.10, doorStyle: 'shoji_grid', hasTopValance: true, openAmount: 0.85, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Warm Lit Evening Closet',
            values: { colorway: 'walnut_bronze', widthSpan: 1.80, doorStyle: 'shoji_grid', hasTopValance: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimalist Ash Mirror',
            values: { colorway: 'nordic_ash', widthSpan: 1.95, doorStyle: 'mirror_framed', hasTopValance: false, openAmount: 0.45, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['upholstered_platform_bed', 'artisan_bedroom_dresser', 'minimalist_nightstand_lamp', 'woven_laundry_hamper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_linen', 'walnut_bronze', 'nordic_ash'], 'oak_linen');
    const widthSpan = clamp(options.widthSpan, 1.50, 2.10, 1.80);
    const doorStyle = pick(options.doorStyle, ['louvered', 'mirror_framed', 'shoji_grid'], 'louvered');
    const hasTopValance = options.hasTopValance !== undefined ? Boolean(options.hasTopValance) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, doorStyle, hasTopValance, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

    const PALETTES = {
        oak_linen: {
            wood: '#A97848', woodDark: '#7C532E', metal: '#D4A24C', track: '#4B525C',
            clothA: '#3B6E8C', clothB: '#C95A4B', clothC: '#E8DEC8', basket: '#C9A875',
            glass: '#B8D8E6', shoji: '#F7EFE0', glow: '#FFBE6B'
        },
        walnut_bronze: {
            wood: '#684327', woodDark: '#472C18', metal: '#B8894A', track: '#32363E',
            clothA: '#3E5E4E', clothB: '#9E3E4A', clothC: '#D9CEBC', basket: '#A98456',
            glass: '#9AB8C9', shoji: '#EFE4CE', glow: '#FF9E2C'
        },
        nordic_ash: {
            wood: '#D6BE9B', woodDark: '#A88E6C', metal: '#B8C4D0', track: '#565E6B',
            clothA: '#4E7AA8', clothB: '#6E9A7A', clothC: '#F2ECE1', basket: '#C7B293',
            glass: '#C6E2EE', shoji: '#FAF6EE', glow: '#FFE4A8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_linen;

    const cabW = widthSpan * S;
    const cabH = 2.04 * S;
    const cabD = 0.62 * S;
    const plinthH = 0.10 * S;
    const sideW = 0.044 * S;
    const topThick = 0.048 * S;
    const deckThick = 0.036 * S;
    const backThick = 0.030 * S;
    const trackZoneD = 0.116 * S;
    const innerW = cabW - sideW * 2;
    const innerH = cabH - plinthH - topThick - deckThick;
    const doorOverlap = 0.036 * S;
    const doorW = innerW * 0.5 + doorOverlap * 0.5;
    const doorH = innerH - 0.046 * S;
    const doorThick = 0.034 * S;
    const doorStroke = innerW - doorW - 0.016 * S;
    const zFrontTrack = cabD * 0.5 - 0.034 * S;
    const zRearTrack = cabD * 0.5 - 0.088 * S;

    const L = strictLayout({
        S, cabW, cabH, cabD, plinthH, sideW, topThick, deckThick, backThick,
        trackZoneD, innerW, innerH, doorOverlap, doorW, doorH, doorThick,
        doorStroke, zFrontTrack, zRearTrack,
        doorRestX: innerW * 0.5 - doorW * 0.5 - 0.006 * S,
        doorCenterY: plinthH + deckThick + 0.020 * S + doorH * 0.5,
        innerFloorY: plinthH + deckThick,
        innerTopY: cabH - topThick,
        innerBackZ: -cabD * 0.5 + backThick,
        innerFrontZ: cabD * 0.5 - trackZoneD,
        shelfD: cabD - backThick - trackZoneD - 0.024 * S,
        bayW: (innerW - 0.032 * S) * 0.5,
        valanceH: 0.085 * S
    });

    const matWood = makeMat('mat_closet_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_closet_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.68, metalness: 0.03, microKind: 'wood'
    });
    const matMetal = makeMat('mat_closet_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrack = makeMat('mat_closet_track', 'metal_hardware', {
        color: pal.track, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matClothA = makeMat('mat_closet_cloth_a', 'cloth_accent', {
        color: pal.clothA, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matClothB = makeMat('mat_closet_cloth_b', 'cloth_accent', {
        color: pal.clothB, roughness: 0.85, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matClothC = makeMat('mat_closet_cloth_c', 'cloth_accent', {
        color: pal.clothC, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matBasket = makeMat('mat_closet_basket', 'secondary_trim', {
        color: pal.basket, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
    });
    const matMirror = makeMat('mat_closet_mirror', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.48, hdrMetalness: 0.88,
        clearcoat: 0.65, clearcoatRoughness: 0.08
    });
    const matShoji = makeMat('mat_closet_shoji', 'glass_clear', {
        color: pal.shoji, roughness: 0.34, metalness: 0.02,
        emissive: pal.glow, emissiveIntensity: nightMode ? 0.28 : 0.0,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.0,
        nightEmissive: pal.glow, nightEmissiveIntensity: 0.28
    });
    const matGlow = makeMat('mat_closet_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.60 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.60
    });

    const matPlaque = makeCanvasDecal('mat_closet_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2D1E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(5, 5, w - 10, h - 10);
        ctx.fillStyle = '#F2DFB6';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER OAK', w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 84, roughness: 0.30, metalness: 0.46, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_linen;
        if (matByName.mat_closet_wood) matByName.mat_closet_wood.color.set(p.wood);
        if (matByName.mat_closet_wood_dark) matByName.mat_closet_wood_dark.color.set(p.woodDark);
        if (matByName.mat_closet_metal) matByName.mat_closet_metal.color.set(p.metal);
        if (matByName.mat_closet_track) matByName.mat_closet_track.color.set(p.track);
        if (matByName.mat_closet_cloth_a) matByName.mat_closet_cloth_a.color.set(p.clothA);
        if (matByName.mat_closet_cloth_b) matByName.mat_closet_cloth_b.color.set(p.clothB);
        if (matByName.mat_closet_cloth_c) matByName.mat_closet_cloth_c.color.set(p.clothC);
        if (matByName.mat_closet_basket) matByName.mat_closet_basket.color.set(p.basket);
        if (matByName.mat_closet_mirror) matByName.mat_closet_mirror.color.set(p.glass);
        if (matByName.mat_closet_shoji) {
            matByName.mat_closet_shoji.color.set(p.shoji);
            setDayEmissive(matByName.mat_closet_shoji, p.glow, 0.0);
            setNightEmissive(matByName.mat_closet_shoji, p.glow, 0.28);
        }
        if (matByName.mat_closet_glow) {
            matByName.mat_closet_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_closet_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_closet_glow, p.glow, 1.60);
        }
    });

    // 1. Plinth Base & Recessed Toe-Kick
    const plinthCore = markNamedPart(makeMesh(
        'closet_plinth_base',
        makeRoundedBox(L.cabW - 0.024 * S, L.plinthH, L.cabD - 0.048 * S, 0.010 * S, 2, smooth),
        matWoodDark
    ));
    plinthCore.position.set(0, L.plinthH * 0.5, -0.012 * S);
    animGroup.add(plinthCore);

    const lowerDeck = markNamedPart(makeMesh(
        'closet_bottom_deck',
        makeRoundedBox(L.cabW, L.deckThick, L.cabD, 0.010 * S, 2, smooth),
        matWood
    ));
    lowerDeck.position.set(0, L.plinthH + L.deckThick * 0.5, 0);
    animGroup.add(lowerDeck);

    // 2. Left & Right Outer Gables + Top Cap Slab
    const gableH = L.cabH - L.plinthH - L.deckThick - L.topThick;
    const gableY = L.innerFloorY + gableH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gable = markNamedPart(makeMesh(
            `closet_side_gable_${tag}`,
            makeRoundedBox(L.sideW, gableH + 0.016 * S, L.cabD, 0.010 * S, 2, smooth),
            matWood
        ));
        gable.position.set(sgn * (L.cabW * 0.5 - L.sideW * 0.5), gableY, 0);
        animGroup.add(gable);

        const sideTrim = makeMesh(
            `closet_side_wainscot_${tag}`,
            makeRecessedPanel(0.016 * S, gableH * 0.84, L.cabD * 0.78, 0.045 * S, 0.010 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWoodDark
        );
        sideTrim.position.set(sgn * (L.cabW * 0.5 + 0.003 * S), gableY, -0.01 * S);
        animGroup.add(sideTrim);
    }

    const topCap = markNamedPart(makeMesh(
        'closet_top_cap',
        makeRoundedBox(L.cabW + 0.016 * S, L.topThick, L.cabD + 0.016 * S, 0.012 * S, 2, smooth),
        matWood
    ));
    topCap.position.set(0, L.cabH - L.topThick * 0.5, 0);
    animGroup.add(topCap);

    // 3. Rear Panel with Back-3/4 Wainscoting, Ventilation Louvers & Wall-Anchor Brackets
    const rearPanel = markNamedPart(makeMesh(
        'closet_rear_panel',
        makeRoundedBox(L.innerW + 0.02 * S, gableH + 0.016 * S, L.backThick, 0.006 * S, 1, 2.5),
        matWoodDark
    ));
    rearPanel.position.set(0, gableY, -L.cabD * 0.5 + L.backThick * 0.5);
    animGroup.add(rearPanel);

    const rearBayW = L.innerW * 0.44;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rearWainscot = makeMesh(
            `closet_rear_wainscot_${tag}`,
            makeRecessedPanel(rearBayW, gableH * 0.76, 0.018 * S, 0.05 * S, 0.011 * S, 0.005 * S, { upAxis: '-z' }),
            matWood
        );
        rearWainscot.position.set(sgn * (L.innerW * 0.24), gableY - 0.04 * S, -L.cabD * 0.5 - 0.003 * S);
        animGroup.add(rearWainscot);

        const wallBracket = makeMesh(
            `closet_wall_anchor_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.055 * S, 0.026 * S, 0.006 * S, 1, 2.5)),
            matTrack
        );
        wallBracket.position.set(sgn * (L.cabW * 0.36), L.cabH - L.topThick - 0.055 * S, -L.cabD * 0.5 - 0.006 * S);
        animGroup.add(wallBracket);
    }

    const rearVentFrame = makeMesh(
        'closet_rear_vent_box',
        makeRecessedPanel(L.innerW * 0.52, 0.11 * S, 0.018 * S, 0.018 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }),
        matTrack
    );
    rearVentFrame.position.set(0, L.cabH - L.topThick - 0.11 * S, -L.cabD * 0.5 - 0.003 * S);
    animGroup.add(rearVentFrame);

    // 4. Dual Top & Bottom Tracks + Header Fascia + Maker Nameplate
    const headerFascia = markNamedPart(makeMesh(
        'closet_header_fascia',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.024 * S, 0.062 * S, 0.022 * S, 0.006 * S, 2, 2.5)),
        matWoodDark
    ));
    headerFascia.position.set(0, L.innerTopY - 0.022 * S, L.cabD * 0.5 - 0.006 * S);
    animGroup.add(headerFascia);

    mountSurfaceDecal('closet_brand_plaque', headerFascia, matPlaque, [0.16 * S, 0.042 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    for (const [idx, zTrk] of [L.zFrontTrack, L.zRearTrack].entries()) {
        const trackTag = idx === 0 ? 'front' : 'rear';
        const topRail = markNamedPart(makeMesh(
            `closet_top_track_${trackTag}`,
            makeRoundedBox(L.innerW + 0.016 * S, 0.024 * S, 0.026 * S, 0.004 * S, 1, 2.6),
            matTrack
        ));
        topRail.position.set(0, L.innerTopY - 0.014 * S, zTrk);
        const botRail = makeMesh(
            `closet_bot_track_${trackTag}`,
            makeRoundedBox(L.innerW + 0.016 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.6),
            matTrack
        );
        botRail.position.set(0, L.innerFloorY + 0.008 * S, zTrk);
        animGroup.add(topRail, botRail);
    }

    // 5. Interior Closet Partition, Hanging Bay (+X), Shelving Bay (-X) & LED Strip
    const shelfCenterZ = (L.innerBackZ + L.innerFrontZ) * 0.5;
    const centerDivider = markNamedPart(makeMesh(
        'closet_center_divider',
        makeRoundedBox(0.032 * S, L.innerH + 0.012 * S, L.shelfD, 0.006 * S, 1, 2.5),
        matWood
    ));
    centerDivider.position.set(0, L.innerFloorY + L.innerH * 0.5, shelfCenterZ);
    animGroup.add(centerDivider);

    const ledHousing = makeMesh(
        'closet_led_housing',
        makeRoundedBox(L.innerW * 0.86, 0.018 * S, 0.028 * S, 0.004 * S, 1, 2.5),
        matTrack
    );
    ledHousing.position.set(0, L.innerTopY - 0.010 * S, L.innerFrontZ - 0.045 * S);
    const ledStrip = markNamedPart(makeMesh(
        'closet_led_strip',
        makeRoundedBox(L.innerW * 0.80, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.5),
        matGlow, false
    ));
    ledStrip.position.set(0, L.innerTopY - 0.018 * S, L.innerFrontZ - 0.045 * S);
    animGroup.add(ledHousing, ledStrip);

    // Left Bay (+X): High Hat Shelf, Hanging Rod, Stylized Hanging Garments & Shoe Box
    const leftBayX = L.bayW * 0.5 + 0.016 * S;
    const highShelfY = L.innerTopY - 0.34 * S;
    const highShelf = makeMesh(
        'closet_hanging_top_shelf',
        makeRoundedBox(L.bayW + 0.012 * S, 0.026 * S, L.shelfD, 0.006 * S, 1, 2.5),
        matWood
    );
    highShelf.position.set(leftBayX, highShelfY, shelfCenterZ);
    animGroup.add(highShelf);

    const rodY = highShelfY - 0.095 * S;
    const rRod = 0.014 * S;
    makeStrutBetween(
        'closet_hanging_rod',
        [0.016 * S, rodY, shelfCenterZ + 0.02 * S],
        [L.innerW * 0.5, rodY, shelfCenterZ + 0.02 * S],
        rRod, matMetal, { parent: animGroup, embed: 0.012 * S, radialSeg: 10 }
    );

    const garmentMats = [matClothA, matClothB, matClothC, matClothA];
    const garmentCount = widthSpan >= 1.90 ? 4 : 3;
    const garmentStep = (L.bayW - 0.18 * S) / Math.max(1, garmentCount - 1);
    for (let i = 0; i < garmentCount; i++) {
        const gx = 0.10 * S + i * garmentStep;
        const tiltZ = (rand() - 0.5) * 0.06;
        const coatGroup = makeGroup(`closet_garment_${i + 1}`);
        coatGroup.position.set(gx, rodY, shelfCenterZ + 0.02 * S);
        coatGroup.rotation.set(0, (rand() - 0.5) * 0.08, tiltZ);
        const hangerBar = makeMesh(
            `closet_hanger_${i + 1}`,
            makeRoundedBox(0.016 * S, 0.024 * S, 0.30 * S, 0.006 * S, 1, 2.5),
            matWoodDark
        );
        hangerBar.position.set(0, -0.055 * S, 0);
        const hangerHook = makeMesh(
            `closet_hanger_hook_${i + 1}`,
            makeRoundedBox(0.012 * S, 0.056 * S, 0.022 * S, 0.004 * S, 1, 2.5),
            matMetal
        );
        hangerHook.position.set(0, -0.022 * S, 0);
        const garmentH = (0.68 + (i % 2) * 0.14) * S;
        const garmentBody = makeMesh(
            `closet_coat_body_${i + 1}`,
            makeRoundedBox(0.068 * S, garmentH, 0.32 * S, 0.024 * S, 2, 2.25, 0.92),
            garmentMats[i % garmentMats.length]
        );
        garmentBody.position.set(0, -0.075 * S - garmentH * 0.5, 0);
        coatGroup.add(hangerBar, hangerHook, garmentBody);
        animGroup.add(coatGroup);
    }

    const floorBasket = makeMesh(
        'closet_floor_basket',
        makeRecessedPanel(L.bayW * 0.62, 0.24 * S, L.shelfD * 0.78, 0.024 * S, 0.19 * S, 0.008 * S, { upAxis: '+y' }),
        matBasket
    );
    floorBasket.position.set(leftBayX, L.innerFloorY + 0.12 * S, shelfCenterZ);
    animGroup.add(floorBasket);

    // Right Bay (-X): 3 Shelves, Folded Sweaters & Lower Interior Pull-Out Drawer
    const rightBayX = -(L.bayW * 0.5 + 0.016 * S);
    const shelfYs = [
        L.innerFloorY + 0.42 * S,
        L.innerFloorY + 0.88 * S,
        L.innerFloorY + 1.34 * S
    ];
    for (const [idx, sy] of shelfYs.entries()) {
        const shelf = markNamedPart(makeMesh(
            `closet_shelf_${idx + 1}`,
            makeRoundedBox(L.bayW + 0.012 * S, 0.026 * S, L.shelfD, 0.006 * S, 1, 2.5),
            matWood
        ));
        shelf.position.set(rightBayX, sy, shelfCenterZ);
        animGroup.add(shelf);
    }

    const sweaterStack = [
        { y: shelfYs[1] + 0.052 * S, w: L.bayW * 0.48, h: 0.076 * S, mat: matClothC, rotY: 0.04 },
        { y: shelfYs[1] + 0.124 * S, w: L.bayW * 0.44, h: 0.072 * S, mat: matClothA, rotY: -0.05 },
        { y: shelfYs[2] + 0.054 * S, w: L.bayW * 0.52, h: 0.080 * S, mat: matClothB, rotY: 0.03 }
    ];
    for (const [idx, sw] of sweaterStack.entries()) {
        const fold = makeMesh(
            `closet_folded_sweater_${idx + 1}`,
            makeRoundedBox(sw.w, sw.h, L.shelfD * 0.66, 0.024 * S, 2, 2.2),
            sw.mat
        );
        fold.position.set(rightBayX - 0.04 * S, sw.y, shelfCenterZ + 0.01 * S);
        fold.rotation.y = sw.rotY;
        animGroup.add(fold);
    }

    const drawerH = 0.22 * S;
    const innerDrawer = makeMesh(
        'closet_interior_drawer_box',
        makeRecessedPanel(L.bayW - 0.04 * S, drawerH, L.shelfD * 0.86, 0.022 * S, drawerH * 0.72, 0.006 * S, { upAxis: '+y' }),
        matWoodDark
    );
    innerDrawer.position.set(rightBayX, L.innerFloorY + drawerH * 0.5 + 0.01 * S, shelfCenterZ);
    const innerDrawerPull = makeMesh(
        'closet_interior_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.6)),
        matMetal
    );
    innerDrawerPull.position.set(rightBayX, L.innerFloorY + drawerH * 0.54, shelfCenterZ + L.shelfD * 0.43 + 0.008 * S);
    animGroup.add(innerDrawer, innerDrawerPull);

    // 6. Dual Bypass Sliding Doors (door_l_pivot on +X front track, door_r_pivot on -X rear track)
    const rRoller = 0.018 * S;
    const rollerGeo = makeLatheProfile([[0, -0.007 * S], [rRoller, -0.007 * S], [rRoller, 0.007 * S], [0, 0.007 * S]], 10);

    const buildDoorLeaf = (tag, hostGroup) => {
        const stileW = 0.072 * S;
        const railH = 0.082 * S;
        const innerPanelW = L.doorW - stileW * 2 + 0.012 * S;
        const innerPanelH = L.doorH - railH * 2 + 0.012 * S;

        for (const sgn of [-1, 1]) {
            const stile = makeMesh(
                `door_${tag}_stile_${sgn > 0 ? 'l' : 'r'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorThick, 0.008 * S, 2, smooth)),
                matWood
            );
            stile.position.set(sgn * (L.doorW * 0.5 - stileW * 0.5), 0, 0);
            hostGroup.add(stile);
        }
        for (const sgn of [-1, 1]) {
            const rail = makeMesh(
                `door_${tag}_rail_${sgn > 0 ? 'top' : 'bot'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - stileW * 2 + 0.008 * S, railH, L.doorThick - 0.004 * S, 0.006 * S, 2, smooth)),
                matWood
            );
            rail.position.set(0, sgn * (L.doorH * 0.5 - railH * 0.5), 0);
            hostGroup.add(rail);
        }

        if (doorStyle === 'louvered') {
            const midRail = makeMesh(
                `door_${tag}_mid_rail`,
                makeRoundedBox(innerPanelW, 0.068 * S, L.doorThick - 0.006 * S, 0.006 * S, 1, smooth),
                matWood
            );
            midRail.position.set(0, -0.06 * S, 0);
            const backing = makeMesh(
                `door_${tag}_louver_back`,
                makeRoundedBox(innerPanelW, innerPanelH, 0.010 * S, 0.003 * S, 1, 2.5),
                matWoodDark
            );
            backing.position.set(0, 0, -0.008 * S);
            hostGroup.add(midRail, backing);

            const slatW = innerPanelW - 0.010 * S;
            const upperSlots = 6;
            const upperStartY = 0.02 * S;
            const upperEndY = L.doorH * 0.5 - railH - 0.05 * S;
            for (let i = 0; i < upperSlots; i++) {
                const sy = upperStartY + (i / (upperSlots - 1)) * (upperEndY - upperStartY);
                const slat = makeMesh(
                    `door_${tag}_louver_up_${i + 1}`,
                    makeRoundedBox(slatW, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.5),
                    matWood
                );
                slat.position.set(0, sy, 0.006 * S);
                slat.rotation.x = 0.34;
                hostGroup.add(slat);
            }
            const lowerSlots = 5;
            const lowerStartY = -L.doorH * 0.5 + railH + 0.05 * S;
            const lowerEndY = -0.14 * S;
            for (let i = 0; i < lowerSlots; i++) {
                const sy = lowerStartY + (i / (lowerSlots - 1)) * (lowerEndY - lowerStartY);
                const slat = makeMesh(
                    `door_${tag}_louver_lo_${i + 1}`,
                    makeRoundedBox(slatW, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.5),
                    matWood
                );
                slat.position.set(0, sy, 0.006 * S);
                slat.rotation.x = 0.34;
                hostGroup.add(slat);
            }
        } else if (doorStyle === 'mirror_framed') {
            const mirrorBacking = makeMesh(
                `door_${tag}_mirror_back`,
                makeRoundedBox(innerPanelW, innerPanelH, 0.014 * S, 0.004 * S, 1, 2.5),
                matWoodDark
            );
            mirrorBacking.position.set(0, 0, -0.006 * S);
            const mirrorBezel = makeMesh(
                `door_${tag}_mirror_bezel`,
                makeRecessedPanel(innerPanelW - 0.008 * S, innerPanelH - 0.008 * S, 0.018 * S, 0.018 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' }),
                matMetal
            );
            mirrorBezel.position.set(0, 0, 0.006 * S);
            const mirrorGlass = markNamedPart(makeMesh(
                `door_${tag}_mirror_glass`,
                makeRoundedBox(innerPanelW - 0.046 * S, innerPanelH - 0.046 * S, 0.008 * S, 0.002 * S, 1, 2.6),
                matMirror, false
            ));
            mirrorGlass.position.set(0, 0, 0.007 * S);
            hostGroup.add(mirrorBacking, mirrorBezel, mirrorGlass);
        } else {
            const shojiPane = markNamedPart(makeMesh(
                `door_${tag}_shoji_pane`,
                makeRoundedBox(innerPanelW, innerPanelH, 0.010 * S, 0.003 * S, 1, 2.5),
                matShoji
            ));
            shojiPane.position.set(0, 0, -0.002 * S);
            hostGroup.add(shojiPane);

            for (const sgn of [-1, 1]) {
                const vBar = makeMesh(
                    `door_${tag}_shoji_vbar_${sgn > 0 ? 'l' : 'r'}`,
                    makeRoundedBox(0.018 * S, innerPanelH - 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.5),
                    matWoodDark
                );
                vBar.position.set(sgn * innerPanelW * 0.18, 0, 0.007 * S);
                hostGroup.add(vBar);
            }
            for (let i = 0; i < 4; i++) {
                const hy = -innerPanelH * 0.34 + (i / 3) * (innerPanelH * 0.68);
                const hBar = makeMesh(
                    `door_${tag}_shoji_hbar_${i + 1}`,
                    makeRoundedBox(innerPanelW - 0.008 * S, 0.018 * S, 0.020 * S, 0.003 * S, 1, 2.5),
                    matWood
                );
                hBar.position.set(0, hy, 0.005 * S);
                hostGroup.add(hBar);
            }
        }

        // Recessed Finger-Pull Handle on Outer Stile Edge
        const handleSide = tag === 'l' ? 1 : -1;
        const handleX = handleSide * (L.doorW * 0.5 - stileW * 0.5);
        const handleCup = makeMesh(
            `door_${tag}_pull_cup`,
            makeRecessedPanel(0.038 * S, 0.20 * S, 0.014 * S, 0.008 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' }),
            matMetal
        );
        handleCup.position.set(handleX, -0.02 * S, L.doorThick * 0.5 + 0.003 * S);
        const handleBar = makeMesh(
            `door_${tag}_pull_bar`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.16 * S, 0.016 * S, 0.004 * S, 1, 2.6)),
            matMetal
        );
        handleBar.position.set(handleX + handleSide * 0.008 * S, -0.02 * S, L.doorThick * 0.5 + 0.012 * S);
        hostGroup.add(handleCup, handleBar);

        // Top Roller Carriages riding in upper track
        for (const sx of [-1, 1]) {
            const rx = sx * (L.doorW * 0.34);
            const carriage = makeMesh(
                `door_${tag}_roller_bracket_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.044 * S, 0.036 * S, 0.022 * S, 0.005 * S, 1, 2.5),
                matTrack
            );
            carriage.position.set(rx, L.doorH * 0.5 + 0.010 * S, 0);
            const wheel = makeMesh(`door_${tag}_roller_wheel_${sx > 0 ? 'l' : 'r'}`, rollerGeo, matMetal);
            wheel.rotation.x = Math.PI * 0.5;
            wheel.position.set(rx, L.doorH * 0.5 + 0.022 * S, 0);
            hostGroup.add(carriage, wheel);
        }
    };

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorRestX, L.doorCenterY, L.zFrontTrack], {
        role: 'sliding_door_front', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-L.doorStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_slide_offset', { pos: [-openAmount * L.doorStroke, 0, 0] });
    buildDoorLeaf('l', doorLOff);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.doorRestX, L.doorCenterY, L.zRearTrack], {
        role: 'sliding_door_rear', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [0, L.doorStroke] }, defaultOpenRatio: 0
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_slide_offset', { pos: [0, 0, 0] });
    buildDoorLeaf('r', doorROff);

    rollerGeo.dispose();

    // 7. Optional Sculpted Top Crown Valance & Overhead Storage Baskets (Structure Knob)
    let topStackY = L.cabH;
    if (hasTopValance) {
        const crownMold = markNamedPart(makeMesh(
            'closet_crown_valance',
            bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.072 * S, L.valanceH, L.cabD + 0.072 * S, 0.016 * S, 2, smooth, 1.03)),
            matWoodDark
        ));
        crownMold.position.set(0, L.cabH + L.valanceH * 0.5 - 0.008 * S, 0.004 * S);
        animGroup.add(crownMold);
        topStackY = L.cabH + L.valanceH - 0.008 * S;

        const topBasketL = makeMesh(
            'closet_top_basket_l',
            makeRecessedPanel(0.36 * S, 0.19 * S, 0.34 * S, 0.024 * S, 0.145 * S, 0.008 * S, { upAxis: '+y' }),
            matBasket
        );
        topBasketL.position.set(L.cabW * 0.26, topStackY + 0.095 * S - 0.006 * S, -0.02 * S);
        topBasketL.rotation.y = 0.05;
        const topBasketR = makeMesh(
            'closet_top_basket_r',
            makeRecessedPanel(0.32 * S, 0.16 * S, 0.30 * S, 0.022 * S, 0.120 * S, 0.008 * S, { upAxis: '+y' }),
            matBasket
        );
        topBasketR.position.set(-L.cabW * 0.28, topStackY + 0.080 * S - 0.006 * S, 0.01 * S);
        topBasketR.rotation.y = -0.06;
        const foldedThrow = makeMesh(
            'closet_top_folded_throw',
            makeRoundedBox(0.34 * S, 0.095 * S, 0.28 * S, 0.032 * S, 2, 2.2),
            matClothC
        );
        foldedThrow.position.set(0.02 * S, topStackY + 0.044 * S, -0.03 * S);
        foldedThrow.rotation.y = 0.03;
        animGroup.add(topBasketL, topBasketR, foldedThrow);
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [leftBayX, highShelfY + 0.014 * S, shelfCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('shelf_slot_1', animGroup, [rightBayX, shelfYs[0] + 0.014 * S, shelfCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('shelf_slot_2', animGroup, [rightBayX, shelfYs[2] + 0.014 * S, shelfCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_closet_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}