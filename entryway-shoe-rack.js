// Asset: entryway_shoe_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan entryway shoe rack bench with hinged cushioned lid, recessed upper cubby,
// configurable slatted shoe tiers, optional side umbrella caddy, and warm night courtesy LED.

export const meta = {
    id: 'entryway_shoe_rack',
    name: 'Entryway Shoe Rack',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'shoe_storage', 'openable_lid', 'surface_placement'],
    sceneTags: ['shoe_rack', 'entryway', 'bench', 'furniture', 'interior', 'wood', 'storage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'walnut_brass', 'nordic_ash'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.00, min: 0.78, max: 1.32, step: 0.06 },
        shelfTiers: { type: 'integer', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        hasSideCaddy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Oak Foyer Bench', values: { colorway: 'warm_oak', widthSpan: 1.00, shelfTiers: 2, hasSideCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hallway Rack', values: { colorway: 'nordic_ash', widthSpan: 0.78, shelfTiers: 2, hasSideCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand 3-Tier Open Bench', values: { colorway: 'walnut_brass', widthSpan: 1.32, shelfTiers: 3, hasSideCaddy: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Entryway Glow', values: { colorway: 'walnut_brass', widthSpan: 1.06, shelfTiers: 2, hasSideCaddy: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Nordic 3-Tier Minimal', values: { colorway: 'nordic_ash', widthSpan: 1.14, shelfTiers: 3, hasSideCaddy: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['entryway_coat_stand', 'foyer_console_table', 'woven_laundry_hamper', 'hallway_wall_mirror'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'walnut_brass', 'nordic_ash'], 'warm_oak');
    const widthSpan = clamp(options.widthSpan, 0.78, 1.32, 1.00);
    const shelfTiers = clampInt(options.shelfTiers, 2, 3, 2);
    const hasSideCaddy = options.hasSideCaddy !== undefined ? Boolean(options.hasSideCaddy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasSideCaddy, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_oak: { wood: '#A47244', woodDark: '#784E2A', fabric: '#5E7466', metal: '#D4A24C', frame: '#3B414B', leather: '#6A4128', umbrella: '#C93B4B', glow: '#FFAD42' },
        walnut_brass: { wood: '#6E4726', woodDark: '#4D3019', fabric: '#8E4B3E', metal: '#D9A84E', frame: '#2C313A', leather: '#472B1A', umbrella: '#2F6FD6', glow: '#FF9E2C' },
        nordic_ash: { wood: '#D6BC96', woodDark: '#AE9069', fabric: '#5A6D82', metal: '#B8C4D0', frame: '#4A525E', leather: '#7E5738', umbrella: '#3B8C5A', glow: '#FFE299' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;

    const benchHBase = shelfTiers === 3 ? 0.48 : 0.46;
    const L = strictLayout({
        S,
        rackW: widthSpan * S,
        rackD: 0.38 * S,
        benchH: benchHBase * S,
        cushionH: 0.046 * S,
        lidThick: 0.026 * S,
        boxH: 0.102 * S,
        boxTopY: (benchHBase - 0.046 - 0.026) * S,
        boxBotY: (benchHBase - 0.046 - 0.026 - 0.102) * S,
        legInsetX: 0.046 * S,
        legInsetZ: 0.044 * S,
        rLegBot: 0.017 * S,
        rLegTop: 0.026 * S,
        shelfTiers,
        hasSideCaddy,
        caddyW: 0.19 * S,
        caddyD: 0.24 * S,
        caddyH: 0.44 * S,
        maxOpenRad: Math.PI * (72 / 180),
        smoothness: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matFabric = makeMat('mat_rack_fabric', 'cloth_accent', { color: pal.fabric, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_rack_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matFrame = makeMat('mat_rack_frame', 'secondary_trim', { color: pal.frame, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78 });
    const matLeather = makeMat('mat_rack_leather', 'secondary_trim', { color: pal.leather, roughness: 0.60, metalness: 0.04, microKind: 'leather' });
    const matUmbrella = makeMat('mat_rack_umbrella', 'cloth_accent', { color: pal.umbrella, roughness: 0.74, metalness: 0.02, microKind: 'cloth' });
    const matGlow = makeMat('mat_rack_led', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
    });

    const plaqueDecalMat = makeCanvasDecal('mat_rack_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B2219';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#E6C27A';
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#F5DEB0';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FOYER CRAFT', w * 0.5, h * 0.44, w - 56);
        ctx.font = '600 18px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('EST. STUDIO', w * 0.5, h * 0.74, w - 64);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.40 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
        if (matByName.mat_rack_fabric) matByName.mat_rack_fabric.color.set(p.fabric);
        if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
        if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
        if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
        if (matByName.mat_rack_umbrella) matByName.mat_rack_umbrella.color.set(p.umbrella);
        if (matByName.mat_rack_led) {
            matByName.mat_rack_led.color.set(p.glow);
            setDayEmissive(matByName.mat_rack_led, p.glow, 0.18);
            setNightEmissive(matByName.mat_rack_led, p.glow, 1.45);
        }
    });

    // 1. Primary Structure: Upper Storage Chest Box (True Recessed +Y Cavity)
    const boxW = L.rackW - 0.024 * S;
    const boxD = L.rackD - 0.022 * S;
    const storageBox = markNamedPart(makeMesh(
        'shoe_rack_storage_box',
        makeRecessedPanel(boxW, L.boxH, boxD, 0.024 * S, L.boxH * 0.76, 0.008 * S, { upAxis: '+y' }),
        matWood
    ));
    storageBox.position.set(0, L.boxBotY + L.boxH * 0.5, 0);
    animGroup.add(storageBox);

    // Front brass maker's plaque mounted cleanly proud of front box face
    const plaquePlate = makeMesh('rack_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.042 * S, 0.010 * S, 0.004 * S, 1, 2.5)), matMetal);
    mountOnBounds(plaquePlate, storageBox, '+z', 0.001 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('rack_plaque_text', plaquePlate, plaqueDecalMat, [0.102 * S, 0.036 * S], { face: '+z', surfaceOffset: 0.0025 * S });

    // Under-bench warm LED courtesy strip (localized accent under front apron)
    const ledHousing = makeMesh('rack_led_housing', makeRoundedBox(boxW * 0.62, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.5), matFrame);
    ledHousing.position.set(0, L.boxBotY - 0.005 * S, boxD * 0.5 - 0.036 * S);
    const ledBar = makeMesh('rack_led_strip', makeRoundedBox(boxW * 0.56, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4), matGlow, false);
    ledBar.position.set(0, L.boxBotY - 0.010 * S, boxD * 0.5 - 0.036 * S);
    animGroup.add(ledHousing, ledBar);

    // Rear slatted/recessed trim panel on -Z for Back 3/4 richness
    const rearPanel = markNamedPart(makeMesh(
        'rack_rear_trim_panel',
        makeRecessedPanel(boxW - 0.09 * S, L.boxH - 0.024 * S, 0.016 * S, 0.016 * S, 0.008 * S, 0.004 * S),
        matWoodDark
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.boxBotY + L.boxH * 0.5, -boxD * 0.5 - 0.005 * S);
    animGroup.add(rearPanel);

    // 2. Turned Corner Legs + Brass Foot Ferrules (Watertight Closed Lathes)
    const legH = L.boxBotY + 0.028 * S;
    const legGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot, 0],
        [L.rLegBot * 1.08, 0.055 * S],
        [L.rLegTop * 0.92, legH * 0.55],
        [L.rLegTop, legH],
        [0, legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot + 0.0025 * S, 0],
        [L.rLegBot * 1.12 + 0.0025 * S, 0.048 * S],
        [0, 0.048 * S]
    ], 12);

    const legX = L.rackW * 0.5 - L.legInsetX;
    const legZ = L.rackD * 0.5 - L.legInsetZ;
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const fbTag = sz > 0 ? 'f' : 'b';
            const lx = sx * legX;
            const lz = sz * legZ;
            const leg = markNamedPart(makeMesh(`rack_leg_${sideTag}_${fbTag}`, legGeo, matWoodDark));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`rack_ferrule_${sideTag}_${fbTag}`, ferruleGeo, matMetal);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
        // Upper side apron rail connecting front-to-back legs under storage box
        makeStrutBetween(
            `rack_side_apron_${sideTag}`,
            [sx * legX, L.boxBotY - 0.008 * S, -legZ],
            [sx * legX, L.boxBotY - 0.008 * S, legZ],
            0.014 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // Rear lower cross-brace for structural rigidity & Back 3/4 detail
    makeStrutBetween('rack_rear_lower_brace', [-legX, 0.075 * S, -legZ], [legX, 0.075 * S, -legZ], 0.011 * S, matFrame, { parent: animGroup, embed: 0.016 * S });

    // 3. Configurable Slatted Shoe Shelf Tiers (2 or 3 tiers)
    const shelfSpanW = legX * 2 - 0.016 * S;
    const shelfSpanD = legZ * 2 - 0.016 * S;
    const slatCount = 5;
    const slatW = shelfSpanW - 0.012 * S;
    const slatThick = 0.014 * S;
    const slatDepth = 0.032 * S;
    const tierYs = L.shelfTiers === 3
        ? [0.068 * S, 0.148 * S, 0.228 * S]
        : [0.084 * S, 0.192 * S];

    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, slatThick, slatDepth, 0.004 * S, 1, 2.4));
    const sideBearerGeo = makeRoundedBox(0.022 * S, 0.022 * S, shelfSpanD + 0.024 * S, 0.005 * S, 1, 2.5);

    for (let ti = 0; ti < tierYs.length; ti++) {
        const ty = tierYs[ti];
        const tierGroup = makeGroup(`shoe_tier_${ti + 1}`);
        tierGroup.position.set(0, ty, 0);
        animGroup.add(tierGroup);

        for (const sx of [-1, 1]) {
            const bearer = makeMesh(`tier_${ti + 1}_bearer_${sx > 0 ? 'l' : 'r'}`, sideBearerGeo, matFrame);
            bearer.position.set(sx * legX, -0.006 * S, 0);
            tierGroup.add(bearer);
        }
        for (let si = 0; si < slatCount; si++) {
            const frac = slatCount > 1 ? si / (slatCount - 1) - 0.5 : 0;
            const sz = frac * (shelfSpanD - 0.048 * S);
            const slat = makeMesh(`tier_${ti + 1}_slat_${si + 1}`, slatGeo, ti === 0 ? matWoodDark : matWood);
            slat.position.set(0, 0.004 * S, sz);
            tierGroup.add(slat);
        }
    }
    slatGeo.dispose();
    sideBearerGeo.dispose();

    // 4. Hinged Cushioned Bench Lid (`lid_pivot` at upper-rear rim, zeroed rest pose)
    const lidHingeZ = -L.rackD * 0.5 + 0.022 * S;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.boxTopY, lidHingeZ], {
        role: 'bench_lid_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-72, 0] },
        defaultOpenRatio: openAmount
    }));
    const lidOpenOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * L.maxOpenRad, 0, 0] });

    const lidCenterZ = -lidHingeZ;
    const lidPlank = markNamedPart(makeMesh(
        'bench_lid_plank',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.012 * S, L.lidThick, L.rackD + 0.012 * S, 0.010 * S, 2, L.smoothness)),
        matWood
    ));
    lidPlank.position.set(0, L.lidThick * 0.5, lidCenterZ);
    lidOpenOff.add(lidPlank);

    // Plump tufted fabric seat cushion
    const cushionW = L.rackW - 0.036 * S;
    const cushionD = L.rackD - 0.036 * S;
    const cushion = markNamedPart(makeMesh(
        'bench_seat_cushion',
        makeRoundedBox(cushionW, L.cushionH, cushionD, 0.022 * S, 3, 2.2),
        matFabric
    ));
    cushion.position.set(0, L.lidThick + L.cushionH * 0.5 - 0.004 * S, lidCenterZ);
    lidOpenOff.add(cushion);

    // Sculpted fabric tuft buttons on cushion top for top-down richness
    const tuftGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.014 * S, 0.005 * S], [0.009 * S, 0.010 * S], [0, 0.011 * S]], 10);
    for (const sx of [-1, 1]) {
        const tuft = makeMesh(`cushion_tuft_${sx > 0 ? 'l' : 'r'}`, tuftGeo, matLeather);
        tuft.position.set(sx * cushionW * 0.24, L.lidThick + L.cushionH - 0.010 * S, lidCenterZ);
        lidOpenOff.add(tuft);
    }
    tuftGeo.dispose();

    // Front brass finger-lift pull mounted on lid front edge
    const lidPull = makeMesh('bench_lid_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.014 * S, 0.024 * S, 0.005 * S, 1, 2.5)), matMetal);
    lidPull.position.set(0, L.lidThick * 0.5, lidCenterZ + L.rackD * 0.5 + 0.012 * S);
    lidOpenOff.add(lidPull);

    // Rear brass strap hinge knuckles (mounted cleanly on static box rim)
    const hingeGeo = makeRoundedBox(0.044 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const knuckle = makeMesh(`rack_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
        knuckle.position.set(sx * (boxW * 0.34), L.boxTopY - 0.004 * S, -boxD * 0.5 - 0.006 * S);
        animGroup.add(knuckle);
    }
    hingeGeo.dispose();

    // 5. Interior & Shelf Storytelling Props (Shoe-Care Tin inside cubby + Pair of Loafers on lower shelf)
    const rTin = 0.042 * S;
    const tinGeo = makeLatheProfile([[0, 0], [rTin, 0], [rTin, 0.026 * S], [rTin * 0.94, 0.030 * S], [0, 0.030 * S]], 12);
    const polishTin = makeMesh('cubby_polish_tin', tinGeo, matMetal);
    polishTin.position.set(-boxW * 0.26, L.boxBotY + 0.024 * S, 0.02 * S);
    animGroup.add(polishTin);
    tinGeo.dispose();

    const brushBody = makeMesh('cubby_shoe_brush', makeRoundedBox(0.11 * S, 0.026 * S, 0.038 * S, 0.008 * S, 1, 2.4), matWoodDark);
    brushBody.position.set(-boxW * 0.08, L.boxBotY + 0.036 * S, -0.02 * S);
    brushBody.rotation.y = 0.22;
    animGroup.add(brushBody);

    // Stylized pair of entryway loafers resting neatly on the bottom tier
    const shoeY = tierYs[0] + 0.011 * S;
    const soleGeo = makeRoundedBox(0.095 * S, 0.016 * S, 0.235 * S, 0.007 * S, 2, 2.4);
    const upperGeo = makeRoundedBox(0.088 * S, 0.044 * S, 0.195 * S, 0.018 * S, 2, 2.2);
    const strapGeo = makeRoundedBox(0.092 * S, 0.012 * S, 0.034 * S, 0.004 * S, 1, 2.4);
    for (let si = 0; si < 2; si++) {
        const sgn = si === 0 ? -1 : 1;
        const shoeGrp = makeGroup(`entryway_loafer_${si === 0 ? 'r' : 'l'}`);
        shoeGrp.position.set(boxW * 0.16 + sgn * 0.068 * S, shoeY, 0.01 * S);
        shoeGrp.rotation.y = (si === 0 ? -0.05 : 0.07) + (rand() - 0.5) * 0.04;
        const sole = makeMesh(`loafer_sole_${si + 1}`, soleGeo, matFrame);
        sole.position.set(0, 0.008 * S, 0);
        const upper = makeMesh(`loafer_upper_${si + 1}`, upperGeo, matLeather);
        upper.position.set(0, 0.032 * S, -0.008 * S);
        const strap = makeMesh(`loafer_strap_${si + 1}`, strapGeo, matMetal);
        strap.position.set(0, 0.052 * S, 0.012 * S);
        shoeGrp.add(sole, upper, strap);
        animGroup.add(shoeGrp);
    }
    soleGeo.dispose();
    upperGeo.dispose();
    strapGeo.dispose();

    // 6. Optional Side Umbrella & Shoehorn Caddy (Positioned strictly outside lid sweep width)
    let caddyGroup = null;
    if (L.hasSideCaddy) {
        caddyGroup = markNamedPart(makeGroup('side_umbrella_caddy'));
        const caddyX = L.rackW * 0.5 + L.caddyW * 0.5 + 0.018 * S;
        caddyGroup.position.set(caddyX, 0, -0.01 * S);
        animGroup.add(caddyGroup);

        // Recessed waterproof drip tray on floor
        const dripTray = makeMesh(
            'caddy_drip_tray',
            makeRecessedPanel(L.caddyW, 0.036 * S, L.caddyD, 0.016 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }),
            matFrame
        );
        dripTray.position.set(0, 0.018 * S, 0);
        caddyGroup.add(dripTray);

        // Horizontal bridge struts anchoring caddy firmly to the bench side legs
        for (const by of [0.08 * S, L.boxBotY + 0.03 * S]) {
            makeStrutBetween(
                `caddy_mount_bridge_${by > 0.15 * S ? 'top' : 'bot'}`,
                [-L.caddyW * 0.5 - 0.02 * S, by, 0],
                [-L.caddyW * 0.5 + 0.02 * S, by, 0],
                0.012 * S, matFrame, { parent: caddyGroup, embed: 0.022 * S }
            );
        }

        // 4 slim vertical frame rails + upper brass retention hoop
        const postX = L.caddyW * 0.5 - 0.016 * S;
        const postZ = L.caddyD * 0.5 - 0.016 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `caddy_post_${sx > 0 ? 'o' : 'i'}_${sz > 0 ? 'f' : 'b'}`,
                    [sx * postX, 0.024 * S, sz * postZ],
                    [sx * postX, L.caddyH, sz * postZ],
                    0.009 * S, matFrame, { parent: caddyGroup, embed: 0.010 * S }
                );
            }
        }
        const hoopBarX = makeRoundedBox(L.caddyW, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5);
        const hoopBarZ = makeRoundedBox(0.016 * S, 0.016 * S, L.caddyD, 0.005 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const bar = makeMesh(`caddy_hoop_fb_${sz > 0 ? 'f' : 'b'}`, hoopBarX, matMetal);
            bar.position.set(0, L.caddyH, sz * postZ);
            caddyGroup.add(bar);
        }
        for (const sx of [-1, 1]) {
            const bar = makeMesh(`caddy_hoop_lr_${sx > 0 ? 'o' : 'i'}`, hoopBarZ, matMetal);
            bar.position.set(sx * postX, L.caddyH, 0);
            caddyGroup.add(bar);
        }
        hoopBarX.dispose();
        hoopBarZ.dispose();

        // Stylized folded umbrella resting inside caddy
        const umbGrp = makeGroup('caddy_umbrella');
        umbGrp.position.set(0.012 * S, 0.024 * S, -0.015 * S);
        umbGrp.rotation.set(0.06, 0.25, -0.08);
        const umbCanopyGeo = makeLatheProfile([
            [0, 0],
            [0.010 * S, 0.03 * S],
            [0.028 * S, 0.14 * S],
            [0.034 * S, 0.36 * S],
            [0.016 * S, 0.44 * S],
            [0, 0.45 * S]
        ], 10);
        const umbCanopy = makeMesh('umbrella_canopy', umbCanopyGeo, matUmbrella);
        umbCanopy.position.set(0, 0.04 * S, 0);
        const umbTip = makeMesh('umbrella_tip', makeLatheProfile([[0, 0], [0.007 * S, 0], [0.011 * S, 0.055 * S], [0, 0.055 * S]], 8), matMetal);
        const umbHandleGeo = makeTaperedTube([
            [0, 0.48 * S, 0],
            [0, 0.56 * S, 0],
            [0.022 * S, 0.60 * S, 0],
            [0.044 * S, 0.57 * S, 0],
            [0.046 * S, 0.53 * S, 0]
        ], 0.011 * S, 12, 8);
        const umbHandle = makeMesh('umbrella_handle', umbHandleGeo, matWoodDark);
        umbGrp.add(umbTip, umbCanopy, umbHandle);
        caddyGroup.add(umbGrp);
        umbCanopyGeo.dispose();
    }

    // 7. Standard Hardware Sockets & Analytical Colliders
    addSocket('seat_point', lidOpenOff, [0, L.lidThick + L.cushionH, lidCenterZ], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('top_stack', lidOpenOff, [0, L.lidThick + L.cushionH, lidCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [boxW * 0.16, L.boxBotY + 0.024 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-boxW * 0.24, tierYs[0] + 0.011 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [0, tierYs[tierYs.length - 1] + 0.011 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([storageBox, lidPlank, cushion], { name: 'col_shoe_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (caddyGroup) {
        addAutoCollider(caddyGroup, { name: 'col_side_caddy', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}