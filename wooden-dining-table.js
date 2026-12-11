// Asset: wooden_dining_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Artisan wooden dining table with turned legs, H-stretcher, sliding cutlery drawer, draped linen runner & candle lantern.

export const meta = {
    id: 'wooden_dining_table',
    name: 'Artisan Wooden Dining Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.10, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['dining_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['dining_table', 'table', 'furniture', 'interior', 'wood', 'dining', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'dark_walnut', 'nordic_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.60, min: 1.25, max: 2.00, step: 0.15 },
        hasTableRunner: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Oak Family Table', values: { colorway: 'warm_oak', accentColor: '', widthSpan: 1.60, hasTableRunner: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Bistro', values: { colorway: 'nordic_ash', accentColor: '', widthSpan: 1.25, hasTableRunner: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Walnut Banquet', values: { colorway: 'dark_walnut', accentColor: '', widthSpan: 2.00, hasTableRunner: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Dinner', values: { colorway: 'warm_oak', accentColor: '#FF9E2C', widthSpan: 1.75, hasTableRunner: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Walnut Slab', values: { colorway: 'dark_walnut', accentColor: '#FFE082', widthSpan: 1.60, hasTableRunner: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_dining_chair', 'wooden_sideboard_cabinet', 'ceramic_tableware_set', 'brass_pendant_chandelier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'dark_walnut', 'nordic_ash'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 2.00, 1.60);
    const hasTableRunner = options.hasTableRunner !== undefined ? Boolean(options.hasTableRunner) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTableRunner, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = clamp(roleProfile.smoothness, 2.20, 2.55, 2.35);

    const PALETTES = {
        warm_oak: { wood: '#9C6B3F', woodDark: '#6E4726', brass: '#D4A24C', cloth: '#EFE6D5', clothTrim: '#B55B44', ceramic: '#F4F1EA', fruit: '#C94B3B', glow: '#FF9E2C' },
        dark_walnut: { wood: '#5E3C24', woodDark: '#3E2515', brass: '#D4A24C', cloth: '#D8CFC0', clothTrim: '#3B665A', ceramic: '#E5DFD3', fruit: '#D48A3B', glow: '#FFAE42' },
        nordic_ash: { wood: '#D2B48C', woodDark: '#A6865E', brass: '#B8C4D0', cloth: '#F5F7FA', clothTrim: '#3C6E9C', ceramic: '#DCE6EE', fruit: '#56A846', glow: '#FFE28A' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const drawerBaseW = Math.min(0.46, widthSpan * 0.30);
    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.76 * S,
        tableD: 0.92 * S,
        topThick: 0.056 * S,
        breadboardW: 0.11 * S,
        apronH: 0.115 * S,
        apronThick: 0.036 * S,
        apronInsetX: 0.11 * S,
        apronInsetZ: 0.095 * S,
        legH: 0.716 * S,
        legOffsetX: (widthSpan * 0.5 - 0.11) * S,
        legOffsetZ: (0.92 * 0.5 - 0.10) * S,
        stretcherY: 0.165 * S,
        drawerW: drawerBaseW * S,
        drawerH: 0.086 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.28 * S,
        runnerD: 0.30 * S,
        runnerDropH: 0.16 * S
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_table_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matCloth = makeMat('mat_table_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matClothTrim = makeMat('mat_table_cloth_trim', 'secondary_trim', { color: pal.clothTrim, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
    const matCeramic = makeMat('mat_table_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.20, metalness: 0.04 });
    const matFruit = makeMat('mat_table_fruit', 'organic_skin', { color: pal.fruit, roughness: 0.44, metalness: 0.02 });
    const matGlass = makeMat('mat_table_glass', 'glass_clear', { color: '#DDEFF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide });
    const matGlow = makeMat('mat_table_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('decal_maker_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B2218';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(w * 0.06, h * 0.12, w * 0.88, h * 0.76);
        ctx.fillStyle = '#F2D08B';
        ctx.font = `bold ${Math.round(h * 0.30)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTISAN JOINERY', w * 0.5, h * 0.40, w * 0.78);
        ctx.font = `600 ${Math.round(h * 0.20)}px sans-serif`;
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('EST. 1924 · OAK', w * 0.5, h * 0.68, w * 0.74);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_wood_dark) matByName.mat_table_wood_dark.color.set(p.woodDark);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_table_cloth) matByName.mat_table_cloth.color.set(p.cloth);
        if (matByName.mat_table_cloth_trim) matByName.mat_table_cloth_trim.color.set(p.clothTrim);
        if (matByName.mat_table_ceramic) matByName.mat_table_ceramic.color.set(p.ceramic);
        if (matByName.mat_table_fruit) matByName.mat_table_fruit.color.set(p.fruit);
        if (matByName.mat_table_glow) {
            matByName.mat_table_glow.color.set(g);
            setDayEmissive(matByName.mat_table_glow, g, 0.28);
            setNightEmissive(matByName.mat_table_glow, g, 1.65);
        }
    });

    // Primary tabletop + under-bevel + breadboard ends + brass dowel pins
    const mainSlabW = L.tableW - L.breadboardW * 2 + 0.014 * S;
    const topSlab = markNamedPart(makeMesh('table_top_main', bakeConvexEdgeHighlight(makeRoundedBox(mainSlabW, L.topThick, L.tableD, 0.016 * S, 2, smoothVal)), matWood));
    topSlab.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(topSlab);

    const underBevel = makeMesh('table_top_underbevel', makeRoundedBox(L.tableW - 0.09 * S, 0.018 * S, L.tableD - 0.09 * S, 0.006 * S, 1, 2.5), matWoodDark);
    underBevel.position.set(0, L.tableH - L.topThick - 0.006 * S, 0);
    animGroup.add(underBevel);

    const dowelGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.012 * S, 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bb = markNamedPart(makeMesh(`table_breadboard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.breadboardW, L.topThick - 0.006 * S, L.tableD - 0.008 * S, 0.014 * S, 2, smoothVal)), matWoodDark));
        bb.position.set(sgn * (L.tableW * 0.5 - L.breadboardW * 0.5), L.tableH - L.topThick * 0.5 - 0.002 * S, 0);
        animGroup.add(bb);
        for (const dz of [-0.28, 0.28]) {
            const pin = makeMesh(`table_dowel_${tag}_${dz > 0 ? 'f' : 'b'}`, dowelGeo, matBrass, false);
            pin.position.set(sgn * (L.tableW * 0.5 - L.breadboardW * 0.5), L.tableH - 0.005 * S, dz * L.tableD);
            animGroup.add(pin);
        }
    }
    dowelGeo.dispose();

    // Recessed perimeter aprons (front split around drawer bay, back & sides with Shaker panels)
    const apronY = L.tableH - L.topThick - L.apronH * 0.5 - 0.006 * S;
    const apronSpanX = L.legOffsetX * 2 - 0.04 * S;
    const apronSpanZ = L.legOffsetZ * 2 - 0.04 * S;

    const backApron = markNamedPart(makeMesh('table_apron_back', makeRecessedPanel(apronSpanX, L.apronH, L.apronThick, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }), matWood));
    backApron.rotation.y = Math.PI;
    backApron.position.set(0, apronY, -L.legOffsetZ);
    animGroup.add(backApron);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(`table_apron_side_${tag}`, makeRecessedPanel(L.apronThick, L.apronH, apronSpanZ, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWood));
        sideApron.position.set(sgn * L.legOffsetX, apronY, 0);
        animGroup.add(sideApron);
    }

    const frontBayGap = L.drawerW + 0.026 * S;
    const frontWingW = Math.max(0.14 * S, (apronSpanX - frontBayGap) * 0.5);
    let frontRightApron = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingX = sgn * (frontBayGap * 0.5 + frontWingW * 0.5);
        const frontWing = makeMesh(`table_apron_front_${tag}`, makeRecessedPanel(frontWingW, L.apronH, L.apronThick, 0.020 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }), matWood);
        frontWing.position.set(wingX, apronY, L.legOffsetZ);
        animGroup.add(frontWing);
        if (sgn < 0) frontRightApron = frontWing;
    }

    // Recessed drawer housing cavity behind the front apron opening
    const drawerBay = makeMesh('table_drawer_housing', makeRecessedPanel(L.drawerW + 0.036 * S, L.drawerH + 0.024 * S, L.drawerD + 0.04 * S, 0.016 * S, L.drawerD + 0.015 * S, 0.004 * S, { upAxis: '+z' }), matWoodDark);
    drawerBay.position.set(0, apronY, L.legOffsetZ - (L.drawerD + 0.04 * S) * 0.5 + 0.012 * S);
    animGroup.add(drawerBay);

    // Artisan maker's brass plaque mounted cleanly proud of right front apron
    if (frontRightApron) {
        const plaqueW = Math.min(0.13 * S, frontWingW * 0.52);
        const plaqueH = 0.056 * S;
        const plaqueFrame = makeMesh('table_maker_plaque', makeRoundedBox(plaqueW, plaqueH, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
        mountOnBounds(plaqueFrame, frontRightApron, '+z', 0.002 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('decal_maker_plaque_face', plaqueFrame, plaqueDecalMat, [plaqueW * 0.88, plaqueH * 0.82], { face: '+z', surfaceOffset: 0.0025 * S });
    }

    // 4 turned artisan legs + brass ferrules + corner mortise blocks + H-stretcher frame
    const rLegBot = 0.021 * S;
    const rLegTop = 0.038 * S;
    const legGeo = makeLatheProfile([
        [0, 0],
        [rLegBot, 0],
        [rLegBot * 1.12, 0.065 * S],
        [rLegBot * 1.32, 0.165 * S],
        [rLegBot * 1.16, 0.21 * S],
        [rLegTop * 0.82, 0.52 * S],
        [rLegTop * 1.06, 0.565 * S],
        [rLegTop * 0.92, 0.60 * S],
        [rLegTop, L.legH],
        [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [rLegBot + 0.003 * S, 0],
        [rLegBot * 1.15 + 0.003 * S, 0.068 * S],
        [0, 0.068 * S]
    ], 12);
    const cornerBlockGeo = makeRoundedBox(0.082 * S, L.apronH + 0.006 * S, 0.082 * S, 0.010 * S, 1, 2.5);
    const bracketGeo = makeRoundedBox(0.056 * S, 0.024 * S, 0.008 * S, 0.003 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legOffsetX;
            const lz = sz * L.legOffsetZ;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            const block = makeMesh(`table_corner_block_${tag}`, cornerBlockGeo, matWoodDark);
            block.position.set(lx, apronY, lz);
            animGroup.add(leg, ferrule, block);

            if (sz < 0) {
                const backBracket = makeMesh(`table_rear_bracket_${tag}`, bracketGeo, matBrass);
                backBracket.position.set(lx - sx * 0.055 * S, apronY, lz - 0.022 * S);
                animGroup.add(backBracket);
            }
        }
        makeStrutBetween(
            `table_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.legOffsetX, L.stretcherY, -L.legOffsetZ],
            [sx * L.legOffsetX, L.stretcherY, L.legOffsetZ],
            0.018 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S, radialSeg: 10 }
        );
    }
    makeStrutBetween(
        'table_stretcher_center',
        [-L.legOffsetX, L.stretcherY, 0],
        [L.legOffsetX, L.stretcherY, 0],
        0.020 * S, matWood, { parent: animGroup, embed: 0.018 * S, radialSeg: 10 }
    );

    const collarGeo = makeLatheProfile([[0, -0.018 * S], [0.026 * S, -0.018 * S], [0.028 * S, 0], [0.026 * S, 0.018 * S], [0, 0.018 * S]], 10);
    for (const sx of [-1, 1]) {
        const collar = makeMesh(`table_stretcher_collar_${sx > 0 ? 'l' : 'r'}`, collarGeo, matBrass);
        collar.rotation.z = Math.PI * 0.5;
        collar.position.set(sx * (L.legOffsetX - 0.032 * S), L.stretcherY, 0);
        animGroup.add(collar);
    }
    legGeo.dispose(); ferruleGeo.dispose(); cornerBlockGeo.dispose(); bracketGeo.dispose(); collarGeo.dispose();

    // Articulated front cutlery & linen drawer (prismatic_slide + zeroed pivot)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, apronY, L.legOffsetZ + 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('table_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('table_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, smoothVal)), matWoodDark);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('table_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.024 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matBrass);
    drawerPull.position.set(0, 0.004 * S, 0.026 * S);

    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 6, 6);
    for (const sx of [-1, 1]) {
        const rv = makeMesh(`table_drawer_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass, false);
        rv.position.set(sx * 0.046 * S, 0.004 * S, 0.024 * S);
        drawerOff.add(rv);
    }
    rivetGeo.dispose();

    // Folded linen napkins tucked inside the recessed drawer cavity
    const napkinGeo = makeRoundedBox(L.drawerW * 0.36, 0.022 * S, L.drawerD * 0.56, 0.006 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
        const nap = makeMesh(`table_drawer_napkin_${sx > 0 ? 'l' : 'r'}`, napkinGeo, sx > 0 ? matCloth : matClothTrim);
        nap.position.set(sx * L.drawerW * 0.21, -L.drawerH * 0.22, -L.drawerD * 0.50);
        nap.rotation.y = (rand() - 0.5) * 0.08;
        drawerOff.add(nap);
    }
    napkinGeo.dispose();
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // Optional woven table runner, ceramic centerpiece bowl & warm brass candle lantern
    if (hasTableRunner) {
        const runnerTop = markNamedPart(makeMesh('table_runner_top', makeRoundedBox(L.tableW + 0.016 * S, 0.010 * S, L.runnerD, 0.004 * S, 1, 2.3), matCloth));
        runnerTop.position.set(0, L.tableH + 0.004 * S, 0);
        const stripeGeo = makeRoundedBox(L.tableW + 0.018 * S, 0.011 * S, 0.022 * S, 0.003 * S, 1, 2.4);
        for (const sz of [-1, 1]) {
            const stripe = makeMesh(`table_runner_stripe_${sz > 0 ? 'f' : 'b'}`, stripeGeo, matClothTrim);
            stripe.position.set(0, L.tableH + 0.0045 * S, sz * (L.runnerD * 0.5 - 0.032 * S));
            animGroup.add(stripe);
        }
        stripeGeo.dispose();
        animGroup.add(runnerTop);

        const dropGeo = makeRoundedBox(0.012 * S, L.runnerDropH, L.runnerD - 0.006 * S, 0.004 * S, 1, 2.3);
        const hemGeo = makeRoundedBox(0.016 * S, 0.014 * S, L.runnerD + 0.004 * S, 0.004 * S, 1, 2.4);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const drop = makeMesh(`table_runner_drop_${tag}`, dropGeo, matCloth);
            drop.position.set(sx * (L.tableW * 0.5 + 0.008 * S), L.tableH - L.runnerDropH * 0.5 + 0.006 * S, 0);
            const hem = makeMesh(`table_runner_hem_${tag}`, hemGeo, matClothTrim);
            hem.position.set(sx * (L.tableW * 0.5 + 0.008 * S), L.tableH - L.runnerDropH + 0.008 * S, 0);
            animGroup.add(drop, hem);
        }
        dropGeo.dispose(); hemGeo.dispose();

        // Glazed ceramic centerpiece bowl with 3 artisan fruits (slight asymmetric offset)
        const bx = -0.14 * S;
        const bz = 0.02 * S;
        const bowlGeo = makeLatheProfile([
            [0, 0],
            [0.068 * S, 0],
            [0.105 * S, 0.026 * S],
            [0.132 * S, 0.072 * S],
            [0.122 * S, 0.078 * S],
            [0.092 * S, 0.032 * S],
            [0.056 * S, 0.014 * S],
            [0, 0.014 * S]
        ], 16);
        const bowl = markNamedPart(makeMesh('table_center_bowl', bowlGeo, matCeramic));
        bowl.position.set(bx, L.tableH + 0.008 * S, bz);
        animGroup.add(bowl);
        bowlGeo.dispose();

        const fruitOffsets = [
            [-0.036 * S, 0.044 * S, 0.018 * S, 0.034 * S],
            [0.038 * S, 0.042 * S, -0.014 * S, 0.032 * S],
            [0.002 * S, 0.072 * S, -0.004 * S, 0.030 * S]
        ];
        fruitOffsets.forEach(([fx, fy, fz, rFruit], idx) => {
            const fMesh = makeMesh(`table_fruit_${idx + 1}`, new THREE.SphereGeometry(rFruit, 10, 8), idx === 1 ? matBrass : matFruit);
            fMesh.scale.set(1.06, 0.92, 1.0);
            fMesh.position.set(bx + fx, L.tableH + 0.008 * S + fy, bz + fz);
            animGroup.add(fMesh);
        });

        // Brass & glass candle lantern (localized warm night emissive accent)
        const cx = 0.24 * S;
        const cz = -0.04 * S;
        const lanternBaseGeo = makeLatheProfile([[0, 0], [0.064 * S, 0], [0.058 * S, 0.020 * S], [0, 0.020 * S]], 12);
        const lanternBase = markNamedPart(makeMesh('table_lantern_base', lanternBaseGeo, matBrass));
        lanternBase.position.set(cx, L.tableH + 0.008 * S, cz);

        const lanternGlass = makeMesh('table_lantern_glass', new THREE.CylinderGeometry(0.050 * S, 0.052 * S, 0.145 * S, 12), matGlass, false);
        lanternGlass.position.set(cx, L.tableH + 0.095 * S, cz);

        const lanternCapGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.042 * S, 0.026 * S], [0.014 * S, 0.040 * S], [0, 0.040 * S]], 12);
        const lanternCap = makeMesh('table_lantern_cap', lanternCapGeo, matBrass);
        lanternCap.position.set(cx, L.tableH + 0.166 * S, cz);

        const candlePillar = makeMesh('table_candle_pillar', new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.078 * S, 10), matCeramic);
        candlePillar.position.set(cx, L.tableH + 0.062 * S, cz);

        const flameGeo = makeLatheProfile([[0, 0], [0.010 * S, 0.008 * S], [0.007 * S, 0.024 * S], [0, 0.036 * S]], 8);
        const flame = makeMesh('table_candle_flame', flameGeo, matGlow, false);
        flame.position.set(cx, L.tableH + 0.098 * S, cz);

        animGroup.add(lanternBase, lanternGlass, lanternCap, candlePillar, flame);
        lanternBaseGeo.dispose(); lanternCapGeo.dispose(); flameGeo.dispose();
    }

    // Standard ergonomic furniture sockets & analytical collider
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [-L.tableW * 0.34, L.tableH, 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.tableW * 0.34, L.tableH, -0.24 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_dining_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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