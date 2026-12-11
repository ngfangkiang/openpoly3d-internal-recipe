// Asset: giant_wooden_bench | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Giant Timber Hall & Garden Bench
export const meta = {
    id: 'giant_wooden_bench',
    name: 'Giant Wooden Bench',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_multi', 'surface_placement', 'ambient_lantern'],
    sceneTags: ['bench', 'wooden', 'giant', 'furniture', 'seating', 'timber', 'artisan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hearth_oak', options: ['hearth_oak', 'aged_cedar', 'nordic_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.80, min: 2.20, max: 3.60, step: 0.20 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hearth Oak Grand Bench', values: { colorway: 'hearth_oak', accentColor: '', widthSpan: 2.80, hasBackrest: true, hasLanternPost: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Nordic Backless Bench', values: { colorway: 'nordic_pine', accentColor: '', widthSpan: 2.20, hasBackrest: false, hasLanternPost: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Colossal Cedar Hall Bench', values: { colorway: 'aged_cedar', accentColor: '', widthSpan: 3.60, hasBackrest: true, hasLanternPost: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Lantern-Lit Evening Bench', values: { colorway: 'hearth_oak', accentColor: '#FF9E2C', widthSpan: 3.00, hasBackrest: true, hasLanternPost: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean High-Back Bench', values: { colorway: 'aged_cedar', accentColor: '#00E5FF', widthSpan: 2.60, hasBackrest: true, hasLanternPost: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['timber_feast_table', 'wrought_iron_street_lamp', 'carved_wooden_barrel', 'stone_garden_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds, registerStyleUpdater,
        markNamedPart, inferSpatialPropRoleProfile, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hearth_oak', 'aged_cedar', 'nordic_pine'], 'hearth_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 2.20, 3.60, 2.80);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBackrest, hasLanternPost, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hearth_oak: { wood: '#9C6B3F', darkWood: '#643E20', iron: '#3A414A', brass: '#D4A24C', cloth: '#C93B4B', leather: '#5A3A22', glow: '#FF9E2C' },
        aged_cedar: { wood: '#874D32', darkWood: '#522C1A', iron: '#323840', brass: '#C9963E', cloth: '#3B8C5A', leather: '#4B2E1A', glow: '#FFB84D' },
        nordic_pine: { wood: '#CFA778', darkWood: '#8E663D', iron: '#464E59', brass: '#D8B05C', cloth: '#2F6FD6', leather: '#6B482B', glow: '#FFE082' }
    };
    const pal = PALETTES[colorway] || PALETTES.hearth_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        benchW: widthSpan * S,
        halfW: widthSpan * 0.5 * S,
        seatY: 0.46 * S,
        seatD: 0.68 * S,
        plankThick: 0.068 * S,
        plankGap: 0.016 * S,
        apronH: 0.115 * S,
        apronD: 0.046 * S,
        apronW: (widthSpan - 0.24) * S,
        apronZ: 0.24 * S,
        footH: 0.075 * S,
        footW: 0.14 * S,
        footD: 0.66 * S,
        legTopY: 0.405 * S,
        stretcherY: 0.17 * S,
        armH: 0.22 * S,
        armW: 0.11 * S,
        armD: 0.64 * S,
        backH: 0.62 * S,
        plaqueW: 0.34 * S,
        plaqueH: 0.078 * S,
        trestleSpanX: (widthSpan * 0.5 - 0.28) * S
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, aoMode: 'warm'
    });
    const matDarkWood = makeMat('mat_bench_darkwood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matCushion = makeMat('mat_bench_cushion', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_bench_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
        color: '#D8F1FF', roughness: 0.12, metalness: 0.10, transparent: true,
        opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_bench_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2B18';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5BE67';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F7DF9C';
        ctx.font = 'bold 42px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GRAND TIMBER HALL', w * 0.5, h * 0.42, w - 44);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('EST. ROYAL WOODWORKERS', w * 0.5, h * 0.74, w - 48);
    }, { width: 512, height: 128, roughness: 0.28, metalness: 0.52, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hearth_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_darkwood) matByName.mat_bench_darkwood.color.set(p.darkWood);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_cushion) matByName.mat_bench_cushion.color.set(p.cloth);
        if (matByName.mat_bench_leather) matByName.mat_bench_leather.color.set(p.leather);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.25);
            setNightEmissive(matByName.mat_bench_glow, g, 1.65);
        }
    });

    // 1. Primary Seat Slabs (3 massive hand-hewn timber planks)
    const plankD = (L.seatD - L.plankGap * 2) / 3;
    const plankY = L.seatY - L.plankThick * 0.5;
    for (let i = 0; i < 3; i++) {
        const pz = (i - 1) * (plankD + L.plankGap);
        const plank = markNamedPart(makeMesh(
            `bench_seat_plank_${i}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.plankThick, plankD, 0.018 * S, 2, L.smooth)),
            matWood
        ));
        plank.position.set(0, plankY, pz);
        plank.rotation.x = (rand() - 0.5) * 0.014;
        animGroup.add(plank);
    }

    // 2. Continuous Front & Rear Recessed Aprons + Cross Joists
    const apronY = L.seatY - L.plankThick - L.apronH * 0.5 + 0.012 * S;
    const apronFront = markNamedPart(makeMesh(
        'bench_apron_front',
        makeRecessedPanel(L.apronW, L.apronH, L.apronD, 0.024 * S, 0.016 * S, 0.006 * S),
        matDarkWood
    ));
    apronFront.position.set(0, apronY, L.apronZ);
    animGroup.add(apronFront);

    const apronRear = markNamedPart(makeMesh(
        'bench_apron_rear',
        makeRecessedPanel(L.apronW, L.apronH, L.apronD, 0.024 * S, 0.016 * S, 0.006 * S),
        matDarkWood
    ));
    apronRear.rotation.y = Math.PI;
    apronRear.position.set(0, apronY, -L.apronZ);
    animGroup.add(apronRear);

    const plaqueFrame = markNamedPart(makeMesh(
        'bench_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.018 * S, 0.005 * S, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, apronFront, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('bench_plaque_decal', plaqueFrame, matPlaque, [L.plaqueW * 0.88, L.plaqueH * 0.80], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 3. Heavy Timber Trestles (Left, Center, Right) with Sled Feet, Turned Legs, Joists & Iron Collars
    const legH = L.legTopY - L.footH + 0.03 * S;
    const legGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.052 * S, 0.04 * S], [0.038 * S, 0.09 * S],
        [0.046 * S, legH * 0.52], [0.036 * S, legH - 0.05 * S], [0.050 * S, legH], [0, legH]
    ], 12);
    const trestleConfigs = [
        { tag: 'l', x: -L.trestleSpanX },
        { tag: 'c', x: 0 },
        { tag: 'r', x: L.trestleSpanX }
    ];
    for (const tc of trestleConfigs) {
        const foot = markNamedPart(makeMesh(
            `bench_foot_${tc.tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.018 * S, 2, L.smooth)),
            matDarkWood
        ));
        foot.position.set(tc.x, L.footH * 0.5, 0);
        animGroup.add(foot);

        const joist = markNamedPart(makeMesh(
            `bench_joist_${tc.tag}`,
            makeRoundedBox(0.11 * S, L.apronH + 0.01 * S, L.seatD - 0.08 * S, 0.014 * S, 2, L.smooth),
            matDarkWood
        ));
        joist.position.set(tc.x, apronY + 0.005 * S, 0);
        animGroup.add(joist);

        for (const sz of [-1, 1]) {
            const legTag = `${tc.tag}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`bench_leg_${legTag}`, legGeo, matDarkWood));
            leg.position.set(tc.x, L.footH - 0.015 * S, sz * (L.apronZ - 0.02 * S));
            animGroup.add(leg);
        }

        const collar = makeMesh(
            `bench_collar_${tc.tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.footW + 0.02 * S, 0.042 * S, L.footD * 0.72, 0.008 * S, 1, 2.5)),
            matIron
        );
        collar.position.set(tc.x, L.stretcherY, 0);
        animGroup.add(collar);
    }
    legGeo.dispose();

    // 4. Continuous Mortise-and-Tenon Stretcher Beam + Locking Wedges
    const stretcherW = L.benchW - 0.16 * S;
    const stretcher = markNamedPart(makeMesh(
        'bench_stretcher_main',
        bakeConvexEdgeHighlight(makeRoundedBox(stretcherW, 0.078 * S, 0.095 * S, 0.014 * S, 2, L.smooth)),
        matWood
    ));
    stretcher.position.set(0, L.stretcherY, 0);
    animGroup.add(stretcher);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'r' : 'l';
        const peg = makeMesh(
            `bench_wedge_peg_${tag}`,
            makeRoundedBox(0.032 * S, 0.145 * S, 0.036 * S, 0.006 * S, 1, 2.5),
            matDarkWood
        );
        peg.position.set(sx * (L.trestleSpanX + 0.115 * S), L.stretcherY + 0.004 * S, 0);
        peg.rotation.z = sx * -0.10;
        animGroup.add(peg);
    }

    // 5. Wrought-Iron Seat End-Bands & Chunky Brass Carriage Bolts
    const boltGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.010 * S], [0.011 * S, 0.018 * S], [0, 0.020 * S]], 8);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'r' : 'l';
        const endBand = markNamedPart(makeMesh(
            `bench_endband_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.plankThick + 0.016 * S, L.seatD + 0.014 * S, 0.010 * S, 2, 2.5)),
            matIron
        ));
        endBand.position.set(sx * (L.halfW - 0.026 * S), plankY, 0);
        animGroup.add(endBand);

        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`bench_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            bolt.position.set(sx * (L.trestleSpanX), apronY, sz * (L.apronZ + L.apronD * 0.5 - 0.002 * S));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 6. Sculpted Timber Armrests + Iron Support Posts
    const armY = L.seatY + L.armH;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'r' : 'l';
        const armX = sx * (L.halfW - L.armW * 0.5 - 0.02 * S);
        const armCap = markNamedPart(makeMesh(
            `bench_armrest_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW, 0.056 * S, L.armD, 0.018 * S, 2, L.smooth)),
            matWood
        ));
        armCap.position.set(armX, armY, 0);
        animGroup.add(armCap);

        makeStrutBetween(
            `bench_arm_post_${tag}_f`,
            [armX, L.seatY - 0.015 * S, L.armD * 0.34],
            [armX, armY - 0.015 * S, L.armD * 0.36],
            [0.026 * S, 0.022 * S], matIron, { parent: animGroup, embed: 0.018 * S, radialSeg: 10 }
        );
        makeStrutBetween(
            `bench_arm_post_${tag}_b`,
            [armX, L.seatY - 0.015 * S, -L.armD * 0.36],
            [armX, armY - 0.015 * S, -L.armD * 0.36],
            [0.028 * S, 0.024 * S], matIron, { parent: animGroup, embed: 0.018 * S, radialSeg: 10 }
        );
    }

    // 7. Optional Massive Slatted Timber Backrest + Carved Crest + Rear Iron X-Braces
    if (hasBackrest) {
        const backLeanRad = -0.14;
        const backBaseZ = -L.seatD * 0.5 + 0.065 * S;
        const backTopZ = backBaseZ + Math.sin(backLeanRad) * L.backH;
        const backTopY = L.seatY + Math.cos(backLeanRad) * L.backH;

        for (const tc of trestleConfigs) {
            const post = markNamedPart(makeMesh(
                `bench_back_post_${tc.tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.backH + 0.14 * S, 0.072 * S, 0.016 * S, 2, L.smooth)),
                matDarkWood
            ));
            post.position.set(tc.x, L.seatY + L.backH * 0.44, backBaseZ + Math.sin(backLeanRad) * (L.backH * 0.48));
            post.rotation.x = backLeanRad;
            animGroup.add(post);

            const rearBracket = makeMesh(
                `bench_back_strap_${tc.tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.24 * S, 0.022 * S, 0.005 * S, 1, 2.5)),
                matIron
            );
            rearBracket.position.set(tc.x, L.seatY + 0.02 * S, backBaseZ - 0.036 * S);
            rearBracket.rotation.x = backLeanRad * 0.5;
            animGroup.add(rearBracket);
        }

        const railLowT = 0.24;
        const railTopT = 0.86;
        const railSpecs = [
            { name: 'bench_back_rail_low', t: railLowT, h: 0.105 * S },
            { name: 'bench_back_rail_top', t: railTopT, h: 0.125 * S }
        ];
        for (const rs of railSpecs) {
            const ry = L.seatY + Math.cos(backLeanRad) * (L.backH * rs.t);
            const rz = backBaseZ + Math.sin(backLeanRad) * (L.backH * rs.t) + 0.016 * S;
            const rail = markNamedPart(makeMesh(
                rs.name,
                bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.12 * S, rs.h, 0.052 * S, 0.014 * S, 2, L.smooth)),
                matWood
            ));
            rail.position.set(0, ry, rz);
            rail.rotation.x = backLeanRad;
            animGroup.add(rail);
        }

        // Carved Arched Crest Crown on top of the backrest
        const cw = 0.92 * S, ch = 0.14 * S;
        const crestPts = [
            [-cw * 0.5, 0], [cw * 0.5, 0], [cw * 0.42, ch * 0.48],
            [cw * 0.18, ch * 0.90], [0, ch], [-cw * 0.18, ch * 0.90], [-cw * 0.42, ch * 0.48]
        ];
        const crest = markNamedPart(makeMesh(
            'bench_back_crest',
            bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.048 * S, 0.008 * S, { axis: 'z', bevelSegments: 2 })),
            matDarkWood
        ));
        crest.position.set(0, backTopY - 0.045 * S, backTopZ + 0.014 * S);
        crest.rotation.x = backLeanRad;
        animGroup.add(crest);

        const crestMedallion = makeMesh(
            'bench_crest_medallion',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.08 * S, 0.022 * S, 0.012 * S, 2, 2.5)),
            matBrass
        );
        crestMedallion.position.set(0, backTopY + 0.015 * S, backTopZ + 0.036 * S);
        crestMedallion.rotation.x = backLeanRad;
        animGroup.add(crestMedallion);

        // Vertical Slats spanning between lower & upper rails
        const slatCount = widthSpan >= 3.20 ? 8 : 6;
        const innerSpan = L.benchW - 0.46 * S;
        const slatH = L.backH * (railTopT - railLowT) + 0.04 * S;
        const slatMidY = L.seatY + Math.cos(backLeanRad) * (L.backH * (railLowT + railTopT) * 0.5);
        const slatMidZ = backBaseZ + Math.sin(backLeanRad) * (L.backH * (railLowT + railTopT) * 0.5) + 0.010 * S;
        for (let i = 0; i < slatCount; i++) {
            const u = slatCount > 1 ? i / (slatCount - 1) : 0.5;
            const sx = (u - 0.5) * innerSpan;
            if (Math.abs(sx) < 0.07 * S) continue;
            const slat = makeMesh(
                `bench_back_slat_${i}`,
                makeRoundedBox(0.085 * S, slatH, 0.032 * S, 0.008 * S, 1, L.smooth),
                matWood
            );
            slat.position.set(sx, slatMidY, slatMidZ);
            slat.rotation.x = backLeanRad;
            animGroup.add(slat);
        }

        // Rear Forged Iron Cross-Braces for Back-3/4 Silhouette Detail
        const braceZ = backBaseZ - 0.030 * S;
        for (const side of [-1, 1]) {
            const tag = side > 0 ? 'r' : 'l';
            const xInner = side * 0.06 * S;
            const xOuter = side * (L.trestleSpanX - 0.04 * S);
            makeStrutBetween(
                `bench_rear_brace_${tag}_a`,
                [xInner, L.seatY + 0.06 * S, braceZ],
                [xOuter, backTopY - 0.10 * S, backTopZ - 0.028 * S],
                0.013 * S, matIron, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
            );
            makeStrutBetween(
                `bench_rear_brace_${tag}_b`,
                [xOuter, L.seatY + 0.06 * S, braceZ],
                [xInner, backTopY - 0.10 * S, backTopZ - 0.028 * S],
                0.013 * S, matIron, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
            );
        }
    }

    // 8. Optional Asymmetric Shepherd's-Crook Lantern Post + Quilted Cushion (Hero Asymmetry & Night Focal)
    if (hasLanternPost) {
        const postX = -L.halfW + 0.08 * S;
        const postBaseZ = -L.seatD * 0.34;
        const postPts = [
            [postX, L.seatY - 0.04 * S, postBaseZ],
            [postX, L.seatY + 0.42 * S, postBaseZ - 0.02 * S],
            [postX, L.seatY + 0.96 * S, postBaseZ - 0.02 * S],
            [postX, L.seatY + 1.18 * S, postBaseZ + 0.12 * S],
            [postX, L.seatY + 1.16 * S, postBaseZ + 0.32 * S],
            [postX, L.seatY + 1.04 * S, postBaseZ + 0.38 * S]
        ];
        const postGeo = makeTaperedTube(postPts, [0.024 * S, 0.020 * S, 0.018 * S, 0.016 * S, 0.014 * S, 0.012 * S], 18, 8);
        const lanternPost = markNamedPart(makeMesh('bench_lantern_post', postGeo, matIron));
        animGroup.add(lanternPost);

        const postCollar = makeMesh(
            'bench_lantern_post_collar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.085 * S, 0.082 * S, 0.012 * S, 2, 2.5)),
            matBrass
        );
        postCollar.position.set(postX, armY + 0.015 * S, postBaseZ);
        animGroup.add(postCollar);

        const hookX = postX, hookY = L.seatY + 1.04 * S, hookZ = postBaseZ + 0.38 * S;
        const lanTopY = hookY - 0.06 * S;
        const lanH = 0.22 * S;
        const lanBotY = lanTopY - lanH;

        makeStrutBetween('bench_lantern_hanger', [hookX, hookY + 0.01 * S, hookZ], [hookX, lanTopY - 0.01 * S, hookZ], 0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S, radialSeg: 6 });

        const capGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.082 * S, 0.032 * S], [0.036 * S, 0.075 * S], [0, 0.088 * S]], 8);
        const lanCap = markNamedPart(makeMesh('bench_lantern_cap', capGeo, matIron));
        lanCap.position.set(hookX, lanTopY - 0.02 * S, hookZ);
        animGroup.add(lanCap);
        capGeo.dispose();

        const baseGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.084 * S, 0.032 * S], [0.086 * S, 0.048 * S], [0, 0.048 * S]], 8);
        const lanBase = makeMesh('bench_lantern_base', baseGeo, matIron);
        lanBase.position.set(hookX, lanBotY, hookZ);
        animGroup.add(lanBase);
        baseGeo.dispose();

        const glassGeo = makeLatheProfile([[0, 0], [0.064 * S, 0], [0.072 * S, lanH - 0.05 * S], [0, lanH - 0.05 * S]], 8);
        const lanGlass = makeMesh('bench_lantern_glass', glassGeo, matGlass, false);
        lanGlass.position.set(hookX, lanBotY + 0.042 * S, hookZ);
        animGroup.add(lanGlass);
        glassGeo.dispose();

        const flameGeo = makeLatheProfile([[0, 0], [0.028 * S, 0.012 * S], [0.034 * S, 0.046 * S], [0.014 * S, 0.092 * S], [0, 0.112 * S]], 10);
        const lanFlame = markNamedPart(makeMesh('bench_lantern_core', flameGeo, matGlow, false));
        lanFlame.position.set(hookX, lanBotY + 0.052 * S, hookZ);
        animGroup.add(lanFlame);
        flameGeo.dispose();

        for (let k = 0; k < 4; k++) {
            const ang = (k + 0.5) * Math.PI * 0.5;
            const rCage = 0.078 * S;
            const mx = hookX + Math.cos(ang) * rCage;
            const mz = hookZ + Math.sin(ang) * rCage;
            makeStrutBetween(`bench_lantern_bar_${k}`, [mx, lanBotY + 0.035 * S, mz], [mx, lanTopY - 0.015 * S, mz], 0.006 * S, matBrass, { parent: animGroup, embed: 0.012 * S, radialSeg: 6 });
        }

        // Asymmetric Plump Quilted Seat Cushion + Leather Tie Straps on right-center
        const cushW = Math.min(1.12 * S, L.benchW * 0.42);
        const cushH = 0.064 * S;
        const cushD = L.seatD * 0.78;
        const cushX = L.benchW * 0.14;
        const cushion = markNamedPart(makeMesh(
            'bench_seat_cushion',
            makeRoundedBox(cushW, cushH, cushD, 0.028 * S, 3, 2.2),
            matCushion
        ));
        cushion.position.set(cushX, L.seatY + cushH * 0.44, 0.015 * S);
        cushion.rotation.y = -0.028;
        animGroup.add(cushion);

        for (const sx of [-1, 1]) {
            const strap = makeMesh(
                `bench_cushion_strap_${sx > 0 ? 'r' : 'l'}`,
                makeRoundedBox(0.042 * S, cushH + 0.012 * S, cushD + 0.014 * S, 0.008 * S, 1, 2.5),
                matLeather
            );
            strap.position.set(cushX + sx * cushW * 0.32, L.seatY + cushH * 0.44, 0.015 * S);
            strap.rotation.y = -0.028;
            animGroup.add(strap);
        }
    }

    // 9. Ergonomic Seating Sockets & Analytical Collider
    addSocket('seat_point', animGroup, [0, L.seatY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [-L.benchW * 0.28, L.seatY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [L.benchW * 0.28, L.seatY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('cup_slot', animGroup, [L.halfW - L.armW * 0.5 - 0.02 * S, armY + 0.028 * S, 0.14 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_bench_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}