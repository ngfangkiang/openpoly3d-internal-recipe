// Asset: wooden_wardrobe | Pack: interior | OpenPoly3D V1.0 Recipe
// Artisan double-door bedroom wardrobe with recessed hanging cavity, vanity mirror, sliding bottom drawer, and optional carved crown.

export const meta = {
    id: 'wooden_wardrobe',
    name: 'Artisan Wooden Wardrobe',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['wardrobe', 'closet', 'armoire', 'cabinet', 'furniture', 'bedroom', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'sage_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.16, min: 0.96, max: 1.40, step: 0.08 },
        hasTopCrown: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Artisan Wardrobe', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 1.16, hasTopCrown: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Closet', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 0.96, hasTopCrown: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Armoire', values: { colorway: 'sage_cream', accentColor: '', widthSpan: 1.40, hasTopCrown: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Closet Light', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', widthSpan: 1.24, hasTopCrown: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Oak Wardrobe', values: { colorway: 'nordic_oak', accentColor: '#FFE08A', widthSpan: 1.24, hasTopCrown: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cozy_wooden_bed', 'bedside_nightstand', 'vanity_dressing_table', 'bedroom_chest_of_drawers'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'sage_cream'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.96, 1.40, 1.16);
    const hasTopCrown = options.hasTopCrown !== undefined ? Boolean(options.hasTopCrown) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTopCrown, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const weather = roleProfile.weatheringPreset || 'subtle';

    const PALETTES = {
        walnut_brass: { wood: '#8B5A34', woodDark: '#5E3B20', brass: '#D4A24C', clothA: '#C93B4B', clothB: '#2F6FD6', basket: '#C79B63', mirror: '#B8D4E3', glow: '#FF9E2C' },
        nordic_oak: { wood: '#CFA97A', woodDark: '#9A744B', brass: '#B8C4D0', clothA: '#3B8C5A', clothB: '#E2C285', basket: '#B58955', mirror: '#C4DCE8', glow: '#FFE08A' },
        sage_cream: { wood: '#7D9282', woodDark: '#56685B', brass: '#D6AA56', clothA: '#FFF6E5', clothB: '#C93B4B', basket: '#C9A472', mirror: '#C2DAE6', glow: '#FFAE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cabW = widthSpan * S;
    const cabD = 0.58 * S;
    const legH = 0.14 * S;
    const plinthH = 0.08 * S;
    const drawerBayH = 0.30 * S;
    const topCapH = 0.052 * S;
    const upperH = 1.38 * S;
    const wallT = 0.048 * S;
    const backT = 0.042 * S;
    const crownH = hasTopCrown ? 0.085 * S : 0;

    const L = strictLayout({
        S,
        cabW,
        cabD,
        legH,
        plinthH,
        drawerBayH,
        upperH,
        topCapH,
        crownH,
        wallT,
        backT,
        drawerBayY0: legH + plinthH,
        upperY0: legH + plinthH + drawerBayH,
        topCapY0: legH + plinthH + drawerBayH + upperH,
        topSurfaceY: legH + plinthH + drawerBayH + upperH + topCapH + crownH,
        innerW: cabW - wallT * 2,
        innerD: cabD - backT,
        doorW: (cabW - wallT * 0.7 - 0.012 * S) * 0.5,
        doorH: upperH - 0.024 * S,
        doorT: 0.032 * S,
        drawerW: cabW - wallT * 2 - 0.020 * S,
        drawerH: drawerBayH - wallT * 1.6,
        drawerD: cabD - backT - 0.035 * S,
        drawerStroke: 0.34 * S,
        shelfY: legH + plinthH + drawerBayH + upperH - 0.30 * S,
        rodY: legH + plinthH + drawerBayH + upperH - 0.39 * S,
        rKnob: 0.020 * S,
        rHinge: 0.011 * S,
        rRod: 0.014 * S,
        rBasket: 0.155 * S
    });

    const matWood = makeMat('mat_wardrobe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: weather
    });
    const matWoodDark = makeMat('mat_wardrobe_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: weather
    });
    const matBrass = makeMat('mat_wardrobe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matClothA = makeMat('mat_wardrobe_cloth_a', 'cloth_accent', {
        color: pal.clothA, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matClothB = makeMat('mat_wardrobe_cloth_b', 'cloth_accent', {
        color: pal.clothB, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matBasket = makeMat('mat_wardrobe_basket', 'primary_surface', {
        color: pal.basket, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matMirror = makeMat('mat_wardrobe_mirror', 'glass_clear', {
        color: pal.mirror, roughness: 0.09, metalness: 0.42, hdrMetalness: 0.88, clearcoat: 0.8, clearcoatRoughness: 0.08
    });
    const matGlow = makeMat('mat_wardrobe_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_wardrobe_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = '#3B2514';
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#E5B95C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath(); ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#FFF0C2';
        ctx.lineWidth = w * 0.02;
        ctx.beginPath(); ctx.arc(cx, cy, rad * 0.68, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#E5B95C';
        ctx.font = `bold ${Math.round(w * 0.28)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M', cx, cy + h * 0.02, w * 0.52);
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wardrobe_wood) matByName.mat_wardrobe_wood.color.set(p.wood);
        if (matByName.mat_wardrobe_dark) matByName.mat_wardrobe_dark.color.set(p.woodDark);
        if (matByName.mat_wardrobe_brass) matByName.mat_wardrobe_brass.color.set(p.brass);
        if (matByName.mat_wardrobe_cloth_a) matByName.mat_wardrobe_cloth_a.color.set(p.clothA);
        if (matByName.mat_wardrobe_cloth_b) matByName.mat_wardrobe_cloth_b.color.set(p.clothB);
        if (matByName.mat_wardrobe_basket) matByName.mat_wardrobe_basket.color.set(p.basket);
        if (matByName.mat_wardrobe_mirror) matByName.mat_wardrobe_mirror.color.set(p.mirror);
        if (matByName.mat_wardrobe_glow) {
            matByName.mat_wardrobe_glow.color.set(g);
            setDayEmissive(matByName.mat_wardrobe_glow, g, 0.18);
            setNightEmissive(matByName.mat_wardrobe_glow, g, 1.45);
        }
    });

    // 1. Turned Legs & Continuous Base Plinth
    const legGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.03 * S], [0.021 * S, 0.055 * S],
        [0.036 * S, L.legH * 0.65], [0.038 * S, L.legH + 0.018 * S], [0, L.legH + 0.018 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);

    const legX = L.cabW * 0.5 - 0.095 * S;
    const legZ = L.cabD * 0.5 - 0.085 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`wardrobe_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(sx * legX, 0, sz * legZ);
            const fer = makeMesh(`wardrobe_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * legX, 0, sz * legZ);
            animGroup.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const plinthMesh = markNamedPart(makeMesh(
        'wardrobe_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, L.plinthH, L.cabD + 0.024 * S, 0.012 * S, 2, smooth)),
        matWoodDark
    ));
    plinthMesh.position.set(0, L.legH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    // 2. Lower Drawer Bay Carcass (True Recessed Cavity)
    const drawerBayMesh = markNamedPart(makeMesh(
        'wardrobe_drawer_carcass',
        makeRecessedPanel(L.cabW, L.drawerBayH, L.cabD, L.wallT, L.innerD, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    drawerBayMesh.position.set(0, L.drawerBayY0 + L.drawerBayH * 0.5, 0);
    animGroup.add(drawerBayMesh);

    // 3. Upper Hanging Compartment Carcass (True Recessed Cavity)
    const upperCarcassMesh = markNamedPart(makeMesh(
        'wardrobe_upper_carcass',
        makeRecessedPanel(L.cabW, L.upperH, L.cabD, L.wallT, L.innerD, 0.010 * S, { upAxis: '+z' }),
        matWood
    ));
    upperCarcassMesh.position.set(0, L.upperY0 + L.upperH * 0.5, 0);
    animGroup.add(upperCarcassMesh);

    // Divider Trim Molding between drawer bay and upper doors (stepped outward cleanly)
    const waistTrim = makeMesh(
        'wardrobe_waist_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.026 * S, 0.026 * S, L.cabD + 0.022 * S, 0.007 * S, 2, smooth)),
        matWoodDark
    );
    waistTrim.position.set(0, L.upperY0, 0.002 * S);
    animGroup.add(waistTrim);

    // Top Cap Slab
    const topCapMesh = markNamedPart(makeMesh(
        'wardrobe_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.044 * S, L.topCapH, L.cabD + 0.040 * S, 0.014 * S, 2, smooth)),
        matWoodDark
    ));
    topCapMesh.position.set(0, L.topCapY0 + L.topCapH * 0.5, 0.004 * S);
    animGroup.add(topCapMesh);

    // 4. Rear Paneling, Ventilation Louvers & Anti-Tip Brackets (Back 3/4 Polish)
    const rearPanel = markNamedPart(makeMesh(
        'wardrobe_rear_panel',
        makeRecessedPanel(L.cabW - 0.08 * S, L.upperH + L.drawerBayH - 0.10 * S, 0.026 * S, 0.045 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }),
        matWoodDark
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.drawerBayY0 + (L.upperH + L.drawerBayH) * 0.5, -L.cabD * 0.5 - 0.008 * S);
    animGroup.add(rearPanel);

    const louverW = L.cabW * 0.42;
    for (let i = 0; i < 4; i++) {
        const ly = L.upperY0 + L.upperH * 0.72 + i * 0.046 * S;
        const slat = makeMesh(`wardrobe_rear_louver_${i}`, makeRoundedBox(louverW, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5), matWood);
        slat.position.set(0, ly, -L.cabD * 0.5 - 0.018 * S);
        slat.rotation.x = 0.28;
        animGroup.add(slat);
    }

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bracket = makeMesh(`wardrobe_antitip_${tag}`, makeRoundedBox(0.052 * S, 0.068 * S, 0.028 * S, 0.006 * S, 1, 2.5), matBrass);
        bracket.position.set(sx * (L.cabW * 0.5 - 0.14 * S), L.topCapY0 - 0.06 * S, -L.cabD * 0.5 - 0.012 * S);
        animGroup.add(bracket);
    }

    // 5. Interior Wardrobe Shelf, LED Strip, Hanging Rod & Draped Garments
    const shelfThick = 0.028 * S;
    const shelfMesh = markNamedPart(makeMesh(
        'wardrobe_interior_shelf',
        makeRoundedBox(L.innerW + 0.012 * S, shelfThick, L.innerD - 0.04 * S, 0.006 * S, 1, 2.5),
        matWoodDark
    ));
    shelfMesh.position.set(0, L.shelfY, -L.backT * 0.5 - 0.006 * S);
    animGroup.add(shelfMesh);

    const ledBar = markNamedPart(makeMesh(
        'wardrobe_interior_led',
        makeRoundedBox(L.innerW * 0.72, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.4),
        matGlow, false
    ));
    ledBar.position.set(0, L.shelfY - shelfThick * 0.5 - 0.007 * S, L.cabD * 0.5 - 0.12 * S);
    animGroup.add(ledBar);

    // Folded blanket stack on top interior shelf
    const blanket1 = makeMesh('wardrobe_shelf_blanket_1', makeRoundedBox(L.innerW * 0.34, 0.075 * S, L.innerD * 0.62, 0.024 * S, 2, 2.2), matClothB);
    blanket1.position.set(-L.innerW * 0.22, L.shelfY + shelfThick * 0.5 + 0.036 * S, -0.02 * S);
    blanket1.rotation.y = (rand() - 0.5) * 0.08;
    const blanket2 = makeMesh('wardrobe_shelf_blanket_2', makeRoundedBox(L.innerW * 0.30, 0.065 * S, L.innerD * 0.56, 0.022 * S, 2, 2.2), matClothA);
    blanket2.position.set(-L.innerW * 0.21, L.shelfY + shelfThick * 0.5 + 0.102 * S, -0.02 * S);
    blanket2.rotation.y = (rand() - 0.5) * 0.10;
    animGroup.add(blanket1, blanket2);

    // Hanging rod + brass end flanges
    makeStrutBetween(
        'wardrobe_hanging_rod',
        [-L.innerW * 0.5, L.rodY, 0.02 * S],
        [L.innerW * 0.5, L.rodY, 0.02 * S],
        L.rRod, matBrass, { parent: animGroup, embed: 0.015 * S, radialSeg: 10 }
    );
    const flangeGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.014 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]], 10);
    for (const sx of [-1, 1]) {
        const fl = makeMesh(`wardrobe_rod_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matBrass);
        fl.position.set(sx * L.innerW * 0.5, L.rodY, 0.02 * S);
        fl.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        animGroup.add(fl);
    }
    flangeGeo.dispose();

    // Stylized hanging garments inside the wardrobe
    const garmentCount = Math.max(3, Math.floor(L.innerW / (0.24 * S)));
    const gSpan = L.innerW * 0.66;
    for (let i = 0; i < garmentCount; i++) {
        const t = garmentCount > 1 ? (i / (garmentCount - 1) - 0.5) : 0;
        const gx = t * gSpan;
        const gMat = i % 2 === 0 ? matClothA : matClothB;
        const gH = (0.64 + (i % 3) * 0.07) * S;
        const gThick = 0.068 * S;
        const gDepth = L.innerD * 0.68;
        const hook = makeMesh(`wardrobe_hanger_hook_${i}`, makeRoundedBox(0.014 * S, 0.065 * S, 0.036 * S, 0.004 * S, 1, 2.4), matBrass);
        hook.position.set(gx, L.rodY - 0.015 * S, 0.02 * S);
        const coat = makeMesh(`wardrobe_garment_${i}`, makeRoundedBox(gThick, gH, gDepth, 0.022 * S, 2, 2.25, 0.88), gMat);
        coat.position.set(gx, L.rodY - 0.042 * S - gH * 0.5, 0.01 * S);
        coat.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(hook, coat);
    }

    // 6. Lower Prismatic Sliding Drawer
    const drawerCenterY = L.drawerBayY0 + L.drawerBayH * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_bottom_pivot', animGroup, [0, drawerCenterY, L.cabD * 0.5 - 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'wardrobe_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = markNamedPart(makeMesh(
        'wardrobe_drawer_front',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.drawerW + 0.036 * S, L.drawerH + 0.036 * S, 0.028 * S, 0.034 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' })),
        matWood
    ));
    drawerFront.position.set(0, 0, 0.014 * S);

    // Folded sweaters inside drawer
    const sweater = makeMesh('wardrobe_drawer_sweater', makeRoundedBox(L.drawerW * 0.42, L.drawerH * 0.52, L.drawerD * 0.62, 0.020 * S, 2, 2.2), matClothA);
    sweater.position.set(L.drawerW * 0.16, -L.drawerH * 0.10, -L.drawerD * 0.48);
    drawerOff.add(drawerBox, drawerFront, sweater);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pull = makeMesh(`wardrobe_drawer_pull_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.026 * S, 0.007 * S, 1, 2.6)), matBrass);
        pull.position.set(sx * L.drawerW * 0.25, 0, 0.036 * S);
        drawerOff.add(pull);
    }

    // 7. Double Hinged Front Doors (+X Left Door opens +Y, -X Right Door opens -Y)
    const doorY = L.upperY0 + L.upperH * 0.5;
    const hingeX = L.cabW * 0.5 - L.wallT * 0.35;
    const hingeZ = L.cabD * 0.5 + 0.006 * S;
    const openRad = openAmount * (Math.PI * 0.56);

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, doorY, hingeZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 115] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, openRad, 0] });

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-hingeX, doorY, hingeZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-115, 0] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, -openRad, 0] });

    const doorGeo = makeRecessedPanel(L.doorW, L.doorH, L.doorT, 0.058 * S, 0.014 * S, 0.007 * S, { upAxis: '+z' });
    const knobGeo = makeLatheProfile([
        [0, 0], [0.010 * S, 0], [0.010 * S, 0.014 * S], [L.rKnob, 0.024 * S],
        [L.rKnob, 0.036 * S], [0.012 * S, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const hingeGeo = makeLatheProfile([[0, 0], [L.rHinge, 0], [L.rHinge, 0.072 * S], [0, 0.072 * S]], 10);

    // Left Door (+X hinge, extends to -X locally) — paneled artisan wood + horizontal cross-rail
    const doorLMesh = markNamedPart(makeMesh('wardrobe_door_l', doorGeo, matWood));
    doorLMesh.position.set(-L.doorW * 0.5, 0, L.doorT * 0.5);
    const doorLRail = makeMesh('wardrobe_door_l_rail', makeRoundedBox(L.doorW - 0.11 * S, 0.048 * S, 0.016 * S, 0.005 * S, 1, 2.5), matWood);
    doorLRail.position.set(-L.doorW * 0.5, -L.doorH * 0.14, L.doorT - 0.006 * S);
    const knobL = makeMesh('wardrobe_knob_l', knobGeo, matBrass);
    knobL.rotation.x = Math.PI * 0.5;
    knobL.position.set(-L.doorW + 0.048 * S, -0.06 * S, L.doorT - 0.002 * S);
    const escL = makeMesh('wardrobe_escutcheon_l', makeRoundedBox(0.030 * S, 0.088 * S, 0.008 * S, 0.004 * S, 1, 2.5), matBrass);
    escL.position.set(-L.doorW + 0.048 * S, -0.06 * S, L.doorT + 0.003 * S);
    doorLOff.add(doorLMesh, doorLRail, knobL, escL);

    // Right Door (-X hinge, extends to +X locally) — recessed full-height vanity mirror
    const doorRMesh = markNamedPart(makeMesh('wardrobe_door_r', doorGeo, matWood));
    doorRMesh.position.set(L.doorW * 0.5, 0, L.doorT * 0.5);
    const mirrorW = L.doorW - 0.135 * S;
    const mirrorH = L.doorH - 0.145 * S;
    const mirrorMesh = markNamedPart(makeMesh('wardrobe_door_r_mirror', makeRoundedBox(mirrorW, mirrorH, 0.010 * S, 0.004 * S, 1, 2.6), matMirror));
    mirrorMesh.position.set(L.doorW * 0.5, 0, L.doorT - 0.006 * S);
    const knobR = makeMesh('wardrobe_knob_r', knobGeo, matBrass);
    knobR.rotation.x = Math.PI * 0.5;
    knobR.position.set(L.doorW - 0.048 * S, -0.06 * S, L.doorT - 0.002 * S);
    const escR = makeMesh('wardrobe_escutcheon_r', makeRoundedBox(0.030 * S, 0.088 * S, 0.008 * S, 0.004 * S, 1, 2.5), matBrass);
    escR.position.set(L.doorW - 0.048 * S, -0.06 * S, L.doorT + 0.003 * S);
    doorROff.add(doorRMesh, mirrorMesh, knobR, escR);

    for (const sy of [-1, 1]) {
        const yH = sy * (L.doorH * 0.34) - 0.036 * S;
        const hL = makeMesh(`wardrobe_hinge_l_${sy > 0 ? 'top' : 'bot'}`, hingeGeo, matBrass);
        hL.position.set(0, yH, 0.004 * S);
        doorLOff.add(hL);
        const hR = makeMesh(`wardrobe_hinge_r_${sy > 0 ? 'top' : 'bot'}`, hingeGeo, matBrass);
        hR.position.set(0, yH, 0.004 * S);
        doorROff.add(hR);
    }
    doorGeo.dispose();
    knobGeo.dispose();
    hingeGeo.dispose();

    // 8. Optional Carved Top Crown Cornice, Brass Crest Medallion & Asymmetric Storage Basket
    if (hasTopCrown) {
        const crownFrieze = markNamedPart(makeMesh(
            'wardrobe_crown_frieze',
            bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.018 * S, L.crownH * 0.62, L.cabD + 0.016 * S, 0.010 * S, 2, smooth)),
            matWood
        ));
        crownFrieze.position.set(0, L.topCapY0 + L.topCapH + L.crownH * 0.31, 0.002 * S);

        const crownCap = markNamedPart(makeMesh(
            'wardrobe_crown_cornice',
            bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.088 * S, L.crownH * 0.44, L.cabD + 0.072 * S, 0.012 * S, 2, smooth, 1.04)),
            matWoodDark
        ));
        crownCap.position.set(0, L.topCapY0 + L.topCapH + L.crownH * 0.78, 0.008 * S);

        const crestPts = [
            [-0.22 * S, 0], [-0.14 * S, 0.062 * S], [0, 0.095 * S], [0.14 * S, 0.062 * S], [0.22 * S, 0]
        ];
        const crestMesh = makeMesh('wardrobe_crown_pediment', makeBeveledExtrude(crestPts, 0.036 * S, 0.007 * S, { cornerRadius: 0.018 * S }), matWoodDark);
        crestMesh.position.set(0, L.topSurfaceY - 0.004 * S, L.cabD * 0.5 - 0.022 * S);

        const medallionGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.014 * S], [0.030 * S, 0.018 * S], [0, 0.018 * S]], 16);
        const medallion = makeMesh('wardrobe_crown_medallion', medallionGeo, matBrass);
        medallion.rotation.x = Math.PI * 0.5;
        animGroup.add(crownFrieze, crownCap, crestMesh, medallion);
        mountOnBounds(medallion, crestMesh, '+z', 0.003 * S, [0, -0.004 * S, 0], animGroup);
        mountSurfaceDecal('wardrobe_crest_decal', medallion, matCrestDecal, [0.056 * S, 0.056 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.004 * S
        });
        medallionGeo.dispose();

        // Asymmetric woven storage basket on top-left corner (+X) for cozy silhouette storytelling
        const basketGeo = makeLatheProfile([
            [0, 0], [L.rBasket * 0.84, 0], [L.rBasket, 0.16 * S], [L.rBasket * 1.04, 0.18 * S],
            [L.rBasket * 0.90, 0.18 * S], [L.rBasket * 0.78, 0.025 * S], [0, 0.025 * S]
        ], 16);
        const basketLidGeo = makeLatheProfile([
            [0, 0], [L.rBasket * 1.05, 0], [L.rBasket * 1.02, 0.028 * S], [0.035 * S, 0.042 * S], [0, 0.042 * S]
        ], 16);
        const bx = L.cabW * 0.28, bz = -0.02 * S;
        const basket = markNamedPart(makeMesh('wardrobe_top_basket', basketGeo, matBasket));
        basket.position.set(bx, L.topSurfaceY - 0.004 * S, bz);
        basket.rotation.y = 0.22;
        const basketLid = makeMesh('wardrobe_top_basket_lid', basketLidGeo, matWoodDark);
        basketLid.position.set(bx, L.topSurfaceY + 0.172 * S, bz);
        animGroup.add(basket, basketLid);
        basketGeo.dispose();
        basketLidGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('top_stack', animGroup, [hasTopCrown ? -L.cabW * 0.22 : 0, L.topSurfaceY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', animGroup, [L.innerW * 0.18, L.shelfY + shelfThick * 0.5, -0.02 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('slot_1', drawerOff, [-L.drawerW * 0.18, -L.drawerH * 0.22, -L.drawerD * 0.48], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider([plinthMesh, drawerBayMesh, upperCarcassMesh, topCapMesh], {
        name: 'col_wardrobe_main', type: 'box', parentNode: animGroup, layer: 'prop'
    });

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