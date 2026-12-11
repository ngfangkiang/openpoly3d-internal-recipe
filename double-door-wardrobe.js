// Asset: double_door_wardrobe | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Double-door wooden armoire with true recessed interior, hanging rail + garments,
// optional lower prismatic drawer, beveled door mirror, rear louvered wainscoting & night LED bar.

export const meta = {
    id: 'double_door_wardrobe',
    name: 'Double Door Wardrobe',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_double_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['wardrobe', 'closet', 'armoire', 'cabinet', 'furniture', 'bedroom', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'vintage_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.24, min: 1.00, max: 1.56, step: 0.04 },
        hasBottomDrawer: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Artisan Armoire', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 1.24, hasBottomDrawer: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Closet', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 1.00, hasBottomDrawer: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Sage Wardrobe', values: { colorway: 'vintage_sage', accentColor: '', widthSpan: 1.52, hasBottomDrawer: true, openAmount: 0.8, nightMode: false, scale: 1.05 } },
        night_or_state: { label: 'Evening Lit Closet', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', widthSpan: 1.32, hasBottomDrawer: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Two-Door Oak Cabinet', values: { colorway: 'nordic_oak', accentColor: '#FFF2A6', widthSpan: 1.40, hasBottomDrawer: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bedside_nightstand', 'upholstered_double_bed', 'vanity_dressing_table', 'standing_coat_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'vintage_sage'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.00, 1.56, 1.24);
    const hasBottomDrawer = options.hasBottomDrawer !== undefined ? Boolean(options.hasBottomDrawer) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBottomDrawer, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: {
            wood: '#865731', woodDark: '#5E3B1E', brass: '#D4A24C',
            clothA: '#C93B4B', clothB: '#2F6FD6', clothC: '#E5D3B3',
            leather: '#6A4126', mirror: '#B8D8E8', glow: '#FF9E2C'
        },
        nordic_oak: {
            wood: '#CFA878', woodDark: '#9A744B', brass: '#C6B07B',
            clothA: '#3B8C5A', clothB: '#4B6B8A', clothC: '#F4ECDC',
            leather: '#8C5B38', mirror: '#C2DFEC', glow: '#FFF2A6'
        },
        vintage_sage: {
            wood: '#6E8575', woodDark: '#4D6154', brass: '#D8AB54',
            clothA: '#C86D51', clothB: '#3A536B', clothC: '#EFE6D5',
            leather: '#6E472C', mirror: '#BEDCEB', glow: '#FFB84D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const W = widthSpan * S;
    const H = 1.96 * S;
    const D = 0.62 * S;
    const legH = 0.14 * S;
    const plinthH = 0.056 * S;
    const crownH = 0.088 * S;
    const drawerBayH = hasBottomDrawer ? 0.31 * S : 0;
    const upperBotY = legH + plinthH + drawerBayH;
    const upperTopY = H - crownH;
    const upperH = upperTopY - upperBotY;
    const wallT = 0.042 * S;
    const backT = 0.036 * S;
    const recessD = D - backT;
    const doorT = 0.034 * S;
    const doorGap = 0.008 * S;
    const doorW = (W - 0.024 * S - doorGap) * 0.5;
    const doorH = upperH - 0.016 * S;
    const topShelfY = upperTopY - wallT - 0.30 * S;
    const railY = topShelfY - 0.095 * S;
    const drawerW = W - wallT * 2 - 0.024 * S;
    const drawerH = hasBottomDrawer ? drawerBayH - wallT * 1.45 : 0;
    const drawerD = D - backT - 0.04 * S;

    const L = strictLayout({
        S, W, H, D, legH, plinthH, crownH, drawerBayH,
        upperBotY, upperTopY, upperH, wallT, backT, recessD,
        doorT, doorGap, doorW, doorH,
        doorHingeX: W * 0.5 - 0.012 * S,
        doorHingeZ: D * 0.5 + 0.008 * S,
        topShelfY, railY,
        innerW: W - wallT * 2,
        drawerW, drawerH, drawerD,
        drawerStroke: 0.30 * S,
        rRail: 0.014 * S,
        rHinge: 0.011 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_wardrobe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_wardrobe_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_wardrobe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMirror = makeMat('mat_wardrobe_mirror', 'glass_clear', {
        color: pal.mirror, roughness: 0.08, metalness: 0.44, hdrMetalness: 0.92,
        clearcoat: 0.85, clearcoatRoughness: 0.06
    });
    const matClothA = makeMat('mat_wardrobe_cloth_a', 'cloth_accent', {
        color: pal.clothA, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matClothB = makeMat('mat_wardrobe_cloth_b', 'primary_surface', {
        color: pal.clothB, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matClothC = makeMat('mat_wardrobe_cloth_c', 'cloth_accent', {
        color: pal.clothC, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_wardrobe_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matBasket = makeMat('mat_wardrobe_basket', 'wood_natural', {
        color: '#C7A06A', roughness: 0.85, metalness: 0.0, microKind: 'woven_basket'
    });
    const matLed = makeMat('mat_wardrobe_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('decal_wardrobe_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.32, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('A·W', w * 0.5, h * 0.46, w * 0.56);
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('EST. 1924', w * 0.5, h * 0.68, w * 0.56);
    }, { size: 256, roughness: 0.30, metalness: 0.50, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wardrobe_wood) matByName.mat_wardrobe_wood.color.set(p.wood);
        if (matByName.mat_wardrobe_wood_dark) matByName.mat_wardrobe_wood_dark.color.set(p.woodDark);
        if (matByName.mat_wardrobe_brass) matByName.mat_wardrobe_brass.color.set(p.brass);
        if (matByName.mat_wardrobe_cloth_a) matByName.mat_wardrobe_cloth_a.color.set(p.clothA);
        if (matByName.mat_wardrobe_cloth_b) matByName.mat_wardrobe_cloth_b.color.set(p.clothB);
        if (matByName.mat_wardrobe_cloth_c) matByName.mat_wardrobe_cloth_c.color.set(p.clothC);
        if (matByName.mat_wardrobe_leather) matByName.mat_wardrobe_leather.color.set(p.leather);
        if (matByName.mat_wardrobe_led) {
            matByName.mat_wardrobe_led.color.set(g);
            setDayEmissive(matByName.mat_wardrobe_led, g, 0.20);
            setNightEmissive(matByName.mat_wardrobe_led, g, 1.65);
        }
    });

    // ---- 1. Base Plinth & Turned Legs ----
    const plinthMesh = markNamedPart(makeMesh(
        'wardrobe_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.028 * S, L.plinthH, L.D + 0.028 * S, 0.014 * S, 2, L.smooth)),
        matWoodDark
    ));
    plinthMesh.position.set(0, L.legH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const legGeo = makeLatheProfile([
        [0, 0],
        [0.021 * S, 0],
        [0.024 * S, 0.025 * S],
        [0.036 * S, 0.075 * S],
        [0.030 * S, 0.115 * S],
        [0.040 * S, L.legH + 0.022 * S],
        [0, L.legH + 0.022 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.0225 * S, 0],
        [0.0255 * S, 0.036 * S],
        [0, 0.036 * S]
    ], 12);
    const legOffX = L.W * 0.5 - 0.075 * S;
    const legOffZ = L.D * 0.5 - 0.075 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`wardrobe_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(sx * legOffX, 0, sz * legOffZ);
            const fer = makeMesh(`wardrobe_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * legOffX, 0, sz * legOffZ);
            animGroup.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    if (!hasBottomDrawer) {
        const apronF = makeMesh('wardrobe_apron_front', makeRoundedBox(L.W - 0.14 * S, 0.044 * S, 0.028 * S, 0.008 * S, 2, L.smooth), matWood);
        apronF.position.set(0, L.legH - 0.018 * S, legOffZ);
        const apronB = makeMesh('wardrobe_apron_back', makeRoundedBox(L.W - 0.14 * S, 0.044 * S, 0.028 * S, 0.008 * S, 2, L.smooth), matWoodDark);
        apronB.position.set(0, L.legH - 0.018 * S, -legOffZ);
        animGroup.add(apronF, apronB);
        for (const sx of [-1, 1]) {
            const sideApron = makeMesh(`wardrobe_apron_side_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, 0.044 * S, L.D - 0.14 * S, 0.008 * S, 2, L.smooth), matWoodDark);
            sideApron.position.set(sx * legOffX, L.legH - 0.018 * S, 0);
            animGroup.add(sideApron);
        }
    }

    // ---- 2. Main Recessed Upper Carcass & Side Pilasters ----
    const upperCarcass = markNamedPart(makeMesh(
        'wardrobe_upper_carcass',
        makeRecessedPanel(L.W, L.upperH, L.D, L.wallT, L.recessD, 0.010 * S, { upAxis: '+z' }),
        matWood
    ));
    upperCarcass.position.set(0, L.upperBotY + L.upperH * 0.5, 0);
    animGroup.add(upperCarcass);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(
            `wardrobe_side_panel_${tag}`,
            makeRecessedPanel(0.024 * S, L.upperH - 0.12 * S, L.D - 0.12 * S, 0.052 * S, 0.012 * S, 0.006 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matWoodDark
        );
        sidePanel.position.set(sx * (L.W * 0.5 + 0.008 * S), L.upperBotY + L.upperH * 0.5, 0);
        animGroup.add(sidePanel);
    }

    // ---- 3. Stepped Crown Cornice & Asymmetric Top Hatbox ----
    const crownTier1 = makeMesh(
        'wardrobe_crown_tier1',
        bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.038 * S, L.crownH * 0.48, L.D + 0.038 * S, 0.010 * S, 2, L.smooth)),
        matWoodDark
    );
    crownTier1.position.set(0, L.upperTopY + L.crownH * 0.24, 0);
    const crownTier2 = markNamedPart(makeMesh(
        'wardrobe_crown_tier2',
        bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.072 * S, L.crownH * 0.56, L.D + 0.072 * S, 0.014 * S, 2, L.smooth)),
        matWood
    ));
    crownTier2.position.set(0, L.upperTopY + L.crownH * 0.72, 0);
    animGroup.add(crownTier1, crownTier2);

    const hatboxX = -L.W * 0.22;
    const hatboxZ = 0.02 * S;
    const hatboxH = 0.155 * S;
    const hatboxBodyGeo = makeLatheProfile([[0, 0], [0.165 * S, 0], [0.172 * S, hatboxH], [0, hatboxH]], 16);
    const hatboxBody = markNamedPart(makeMesh('wardrobe_top_hatbox', hatboxBodyGeo, matLeather));
    hatboxBody.position.set(hatboxX, L.H - 0.004 * S, hatboxZ);
    hatboxBody.rotation.y = 0.18;
    const hatboxLidGeo = makeLatheProfile([[0, 0], [0.182 * S, 0], [0.180 * S, 0.042 * S], [0.162 * S, 0.050 * S], [0, 0.050 * S]], 16);
    const hatboxLid = makeMesh('wardrobe_top_hatbox_lid', hatboxLidGeo, matClothC);
    hatboxLid.position.set(hatboxX, L.H + hatboxH - 0.016 * S, hatboxZ);
    const hatboxClasp = makeMesh('wardrobe_top_hatbox_clasp', makeRoundedBox(0.036 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.5), matBrass);
    hatboxClasp.position.set(hatboxX + 0.030 * S, L.H + hatboxH - 0.012 * S, hatboxZ + 0.176 * S);
    hatboxClasp.rotation.y = 0.18;
    animGroup.add(hatboxBody, hatboxLid, hatboxClasp);
    hatboxBodyGeo.dispose();
    hatboxLidGeo.dispose();

    // ---- 4. Interior Fittings: Shelf, Woven Basket, Folded Sweaters, Rail, Hangers & LED Bar ----
    const topShelf = markNamedPart(makeMesh(
        'wardrobe_top_shelf',
        makeRoundedBox(L.innerW + 0.012 * S, 0.026 * S, L.recessD - 0.036 * S, 0.006 * S, 1, 2.5),
        matWoodDark
    ));
    topShelf.position.set(0, L.topShelfY, -L.backT * 0.5);
    animGroup.add(topShelf);

    const basketW = Math.min(0.32 * S, L.innerW * 0.34);
    const basketMesh = makeMesh(
        'wardrobe_interior_basket',
        makeRecessedPanel(basketW, 0.16 * S, 0.32 * S, 0.018 * S, 0.135 * S, 0.008 * S, { upAxis: '+y' }),
        matBasket
    );
    basketMesh.position.set(-L.innerW * 0.27, L.topShelfY + 0.092 * S, -0.02 * S);
    basketMesh.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(basketMesh);

    const sweaterMats = [matClothC, matClothA];
    for (let i = 0; i < 2; i++) {
        const sw = makeMesh(
            `wardrobe_folded_sweater_${i + 1}`,
            makeRoundedBox(0.26 * S, 0.068 * S, 0.28 * S, 0.024 * S, 2, 2.15),
            sweaterMats[i]
        );
        sw.position.set(L.innerW * 0.22, L.topShelfY + 0.044 * S + i * 0.066 * S, -0.02 * S);
        sw.rotation.y = (rand() - 0.5) * 0.12;
        animGroup.add(sw);
    }

    makeStrutBetween(
        'wardrobe_hanging_rail',
        [-L.innerW * 0.5, L.railY, 0.0],
        [L.innerW * 0.5, L.railY, 0.0],
        L.rRail,
        matBrass,
        { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
    );
    const flangeGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.026 * S, 0.018 * S], [0, 0.018 * S]], 10);
    for (const sx of [-1, 1]) {
        const fl = makeMesh(`wardrobe_rail_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matBrass);
        fl.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        fl.position.set(sx * (L.innerW * 0.5 + 0.002 * S), L.railY, 0.0);
        animGroup.add(fl);
    }
    flangeGeo.dispose();

    const hangerPts = [[-0.17 * S, 0], [0, 0.065 * S], [0.17 * S, 0], [0.15 * S, -0.016 * S], [-0.15 * S, -0.016 * S]];
    const hangerGeo = makeBeveledExtrude(hangerPts, 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S });
    const garmentSpecs = [
        { xRatio: -0.28, len: 0.68 * S, mat: matClothA },
        { xRatio: 0.0, len: 0.58 * S, mat: matClothB },
        { xRatio: 0.28, len: 0.72 * S, mat: matClothC }
    ];
    for (const [idx, gSpec] of garmentSpecs.entries()) {
        const gx = gSpec.xRatio * L.innerW;
        const yaw = (rand() - 0.5) * 0.14;
        const hook = makeMesh(`wardrobe_hanger_hook_${idx + 1}`, makeRoundedBox(0.010 * S, 0.048 * S, 0.032 * S, 0.004 * S, 1, 2.5), matBrass);
        hook.position.set(gx, L.railY - 0.014 * S, 0);
        const hanger = makeMesh(`wardrobe_hanger_${idx + 1}`, hangerGeo, matWoodDark);
        hanger.position.set(gx, L.railY - 0.095 * S, 0);
        hanger.rotation.y = yaw;
        const garment = markNamedPart(makeMesh(
            `wardrobe_garment_${idx + 1}`,
            makeRoundedBox(0.088 * S, gSpec.len, 0.34 * S, 0.028 * S, 2, 2.2, 0.90),
            gSpec.mat
        ));
        garment.position.set(gx, L.railY - 0.082 * S - gSpec.len * 0.5, 0);
        garment.rotation.y = yaw;
        animGroup.add(hook, hanger, garment);
    }
    hangerGeo.dispose();

    const ledHousing = makeMesh('wardrobe_led_housing', makeRoundedBox(L.innerW * 0.76, 0.018 * S, 0.028 * S, 0.005 * S, 1, 2.5), matBrass);
    ledHousing.position.set(0, L.upperTopY - L.wallT - 0.009 * S, L.D * 0.24);
    const ledStrip = makeMesh('wardrobe_led_strip', makeRoundedBox(L.innerW * 0.72, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.5), matLed, false);
    ledStrip.position.set(0, L.upperTopY - L.wallT - 0.018 * S, L.D * 0.24);
    animGroup.add(ledHousing, ledStrip);

    // ---- 5. Articulated Double Front Doors (door_l_pivot at +X, door_r_pivot at -X) ----
    const doorCenterY = L.upperBotY + L.upperH * 0.5;
    const openRad = openAmount * 1.62;
    const hingeKnuckleGeo = makeLatheProfile([[0, 0], [L.rHinge, 0], [L.rHinge, 0.056 * S], [0, 0.056 * S]], 10);

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, doorCenterY, L.doorHingeZ], {
        role: 'door_hinge_l', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 108] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, openRad, 0] });
    const doorLPanel = markNamedPart(makeMesh(
        'wardrobe_door_l_panel',
        makeRecessedPanel(L.doorW, L.doorH, L.doorT, 0.068 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    doorLPanel.position.set(-L.doorW * 0.5, 0, L.doorT * 0.5);
    const doorLRail = makeMesh('wardrobe_door_l_midrail', makeRoundedBox(L.doorW - 0.12 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.5), matWood);
    doorLRail.position.set(-L.doorW * 0.5, -L.doorH * 0.18, L.doorT - 0.007 * S);
    const mirrorH = L.doorH * 0.58;
    const mirrorW = L.doorW - 0.148 * S;
    const mirrorGlass = markNamedPart(makeMesh('wardrobe_door_l_mirror', makeRoundedBox(mirrorW, mirrorH, 0.008 * S, 0.003 * S, 1, 2.6), matMirror));
    mirrorGlass.position.set(-L.doorW * 0.5, L.doorH * 0.15, L.doorT - 0.010 * S);
    const doorLHandle = makeMesh('wardrobe_door_l_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.17 * S, 0.026 * S, 0.008 * S, 2, 2.4)), matBrass);
    doorLHandle.position.set(-L.doorW + 0.042 * S, -0.02 * S, L.doorT + 0.024 * S);
    for (const sy of [-0.06 * S, 0.06 * S]) {
        const peg = makeMesh(`wardrobe_door_l_peg_${sy > 0 ? 't' : 'b'}`, makeRoundedBox(0.016 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.5), matBrass);
        peg.position.set(-L.doorW + 0.042 * S, -0.02 * S + sy, L.doorT + 0.008 * S);
        doorLOff.add(peg);
    }
    doorLOff.add(doorLPanel, doorLRail, mirrorGlass, doorLHandle);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.doorHingeX, doorCenterY, L.doorHingeZ], {
        role: 'door_hinge_r', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-108, 0] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, -openRad, 0] });
    const doorRPanel = markNamedPart(makeMesh(
        'wardrobe_door_r_panel',
        makeRecessedPanel(L.doorW, L.doorH, L.doorT, 0.068 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    doorRPanel.position.set(L.doorW * 0.5, 0, L.doorT * 0.5);
    const doorRRail = makeMesh('wardrobe_door_r_midrail', makeRoundedBox(L.doorW - 0.12 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.5), matWood);
    doorRRail.position.set(L.doorW * 0.5, -L.doorH * 0.18, L.doorT - 0.007 * S);
    const doorRInlay = makeMesh('wardrobe_door_r_inlay', makeRoundedBox(L.doorW - 0.148 * S, L.doorH * 0.58, 0.010 * S, 0.004 * S, 1, 2.5), matWoodDark);
    doorRInlay.position.set(L.doorW * 0.5, L.doorH * 0.15, L.doorT - 0.011 * S);
    const doorRHandle = makeMesh('wardrobe_door_r_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.17 * S, 0.026 * S, 0.008 * S, 2, 2.4)), matBrass);
    doorRHandle.position.set(L.doorW - 0.042 * S, -0.02 * S, L.doorT + 0.024 * S);
    const keyhole = makeMesh('wardrobe_door_r_escutcheon', makeRoundedBox(0.026 * S, 0.056 * S, 0.008 * S, 0.004 * S, 1, 2.5), matBrass);
    keyhole.position.set(L.doorW - 0.042 * S, -0.15 * S, L.doorT + 0.003 * S);
    for (const sy of [-0.06 * S, 0.06 * S]) {
        const peg = makeMesh(`wardrobe_door_r_peg_${sy > 0 ? 't' : 'b'}`, makeRoundedBox(0.016 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.5), matBrass);
        peg.position.set(L.doorW - 0.042 * S, -0.02 * S + sy, L.doorT + 0.008 * S);
        doorROff.add(peg);
    }
    doorROff.add(doorRPanel, doorRRail, doorRInlay, doorRHandle, keyhole);

    mountSurfaceDecal('wardrobe_crest_decal', doorRInlay, matCrestDecal, [0.12 * S, 0.12 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: doorROff
    });

    for (const sx of [-1, 1]) {
        for (const sy of [-0.34, 0.34]) {
            const hMesh = makeMesh(`wardrobe_hinge_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, hingeKnuckleGeo, matBrass);
            hMesh.position.set(sx * L.doorHingeX, doorCenterY + sy * L.doorH - 0.028 * S, L.doorHingeZ);
            animGroup.add(hMesh);
        }
    }
    hingeKnuckleGeo.dispose();

    // ---- 6. Optional Lower Prismatic Drawer Bay ----
    let drawerOff = null;
    if (hasBottomDrawer) {
        const bayCenterY = L.legH + L.plinthH + L.drawerBayH * 0.5;
        const drawerBay = markNamedPart(makeMesh(
            'wardrobe_drawer_bay',
            makeRecessedPanel(L.W - 0.006 * S, L.drawerBayH, L.D - 0.006 * S, L.wallT, L.recessD - 0.006 * S, 0.008 * S, { upAxis: '+z' }),
            matWoodDark
        ));
        drawerBay.position.set(0, bayCenterY, 0);
        const waistMolding = makeMesh(
            'wardrobe_waist_molding',
            bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.024 * S, 0.028 * S, L.D + 0.024 * S, 0.008 * S, 2, L.smooth)),
            matWoodDark
        );
        waistMolding.position.set(0, L.upperBotY, 0);
        animGroup.add(drawerBay, waistMolding);

        const drawerSlide = openAmount * 0.65 * L.drawerStroke;
        const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_bottom_pivot', animGroup, [0, bayCenterY, L.D * 0.5], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * 0.65
        }));
        drawerOff = makeOffsetGroup(drawerPivot, 'drawer_bottom_offset', { pos: [0, 0, drawerSlide] });

        const drawerBox = markNamedPart(makeMesh(
            'wardrobe_drawer_box',
            makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
            matWoodDark
        ));
        drawerBox.position.set(0, 0, -L.drawerD * 0.5);
        const drawerFront = makeMesh(
            'wardrobe_drawer_front',
            makeRecessedPanel(L.drawerW + 0.048 * S, L.drawerH + 0.026 * S, L.doorT, 0.036 * S, 0.012 * S, 0.007 * S, { upAxis: '+z' }),
            matWood
        );
        drawerFront.position.set(0, 0, L.doorT * 0.5 + 0.004 * S);
        for (const sx of [-1, 1]) {
            const pull = makeMesh(`wardrobe_drawer_pull_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.026 * S, 0.008 * S, 2, 2.4)), matBrass);
            pull.position.set(sx * L.drawerW * 0.28, 0, L.doorT + 0.018 * S);
            drawerOff.add(pull);
        }
        const linenL = makeMesh('wardrobe_drawer_linen_l', makeRoundedBox(L.drawerW * 0.40, 0.075 * S, L.drawerD * 0.68, 0.022 * S, 2, 2.2), matClothC);
        linenL.position.set(-L.drawerW * 0.22, -0.025 * S, -L.drawerD * 0.46);
        const linenR = makeMesh('wardrobe_drawer_linen_r', makeRoundedBox(L.drawerW * 0.40, 0.075 * S, L.drawerD * 0.68, 0.022 * S, 2, 2.2), matClothB);
        linenR.position.set(L.drawerW * 0.22, -0.025 * S, -L.drawerD * 0.46);
        drawerOff.add(drawerBox, drawerFront, linenL, linenR);
    }

    // ---- 7. Back 3/4 Detail: Framed Rear Wainscoting, Louvered Vent & Anti-Tip Bracket ----
    const rearH = (L.upperTopY - L.legH - L.plinthH) - 0.14 * S;
    const rearCenterY = L.legH + L.plinthH + (L.upperTopY - L.legH - L.plinthH) * 0.5;
    for (const sx of [-1, 1]) {
        const rearPanel = makeMesh(
            `wardrobe_rear_panel_${sx > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(L.W * 0.42, rearH * 0.78, 0.022 * S, 0.042 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' }),
            matWoodDark
        );
        rearPanel.rotation.y = Math.PI;
        rearPanel.position.set(sx * L.W * 0.23, rearCenterY - 0.08 * S, -L.D * 0.5 - 0.006 * S);
        animGroup.add(rearPanel);
    }
    const ventFrame = makeMesh('wardrobe_rear_vent_frame', makeRecessedPanel(L.W * 0.52, 0.11 * S, 0.024 * S, 0.018 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' }), matBrass);
    ventFrame.rotation.y = Math.PI;
    ventFrame.position.set(0, L.upperTopY - 0.14 * S, -L.D * 0.5 - 0.008 * S);
    animGroup.add(ventFrame);
    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`wardrobe_rear_vent_slat_${i + 1}`, makeRoundedBox(L.W * 0.46, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.5), matWoodDark);
        slat.position.set(0, L.upperTopY - 0.165 * S + i * 0.025 * S, -L.D * 0.5 - 0.012 * S);
        slat.rotation.x = 0.35;
        animGroup.add(slat);
    }
    const antiTip = makeMesh('wardrobe_antitip_bracket', makeRoundedBox(0.08 * S, 0.044 * S, 0.024 * S, 0.005 * S, 1, 2.5), matBrass);
    antiTip.position.set(0, L.upperTopY - 0.04 * S, -L.D * 0.5 - 0.010 * S);
    animGroup.add(antiTip);

    // ---- 8. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('top_stack', animGroup, [L.W * 0.20, L.H, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.topShelfY + 0.015 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, L.upperBotY + L.wallT, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (drawerOff) {
        addSocket('slot_2', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addAutoCollider([plinthMesh, upperCarcass, crownTier2], { name: 'col_wardrobe_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(doorLOff, { name: 'col_door_l', type: 'box', parentNode: doorLOff, layer: 'prop' });
    addAutoCollider(doorROff, { name: 'col_door_r', type: 'box', parentNode: doorROff, layer: 'prop' });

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