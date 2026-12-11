// Asset: giant_wood_bench | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Style: vinyl_chibi / cozy_artisan_wood
// Heavy hand-hewn timber trestle bench with forged iron straps, through-tenon wedges, backrest, cushion & hearth lantern.

export const meta = {
    id: 'giant_wood_bench',
    name: 'Giant Wood Bench',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['multi_seating', 'surface_placement', 'hall_or_garden_bench'],
    sceneTags: ['bench', 'giant', 'wood', 'furniture', 'seating', 'artisan', 'timber', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hearth_oak', options: ['hearth_oak', 'redwood_forge', 'nordic_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.60, min: 2.00, max: 3.20, step: 0.20 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hearth Oak Grand Bench', values: { colorway: 'hearth_oak', accentColor: '', widthSpan: 2.60, hasBackrest: true, hasArmrests: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Nordic Backless Timber', values: { colorway: 'nordic_pine', accentColor: '', widthSpan: 2.00, hasBackrest: false, hasArmrests: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Redwood Banquet Bench', values: { colorway: 'redwood_forge', accentColor: '', widthSpan: 3.20, hasBackrest: true, hasArmrests: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Lantern Lit Evening', values: { colorway: 'hearth_oak', accentColor: '#FF9E2C', widthSpan: 2.60, hasBackrest: true, hasArmrests: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Redwood Armrest Settle', values: { colorway: 'redwood_forge', accentColor: '#00E5FF', widthSpan: 2.40, hasBackrest: false, hasArmrests: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rustic_oak_dining_table', 'timber_hall_coat_rack', 'wrought_iron_floor_lantern', 'carved_wood_storage_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hearth_oak', 'redwood_forge', 'nordic_pine'], 'hearth_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 2.00, 3.20, 2.60);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBackrest, hasArmrests, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hearth_oak: {
            wood: '#9A683B', woodDark: '#633F20', iron: '#3A414A', brass: '#D4A24C',
            cushion: '#B8433E', leather: '#5A3A22', glass: '#B5E4FA', glow: '#FF9E2C'
        },
        redwood_forge: {
            wood: '#8A4632', woodDark: '#52281D', iron: '#2F343C', brass: '#DFB05A',
            cushion: '#3B6E5C', leather: '#4B2E1B', glass: '#A8DCF5', glow: '#FF8A2B'
        },
        nordic_pine: {
            wood: '#C8A474', woodDark: '#876844', iron: '#4B535E', brass: '#C6B07B',
            cushion: '#3E6599', leather: '#6B492C', glass: '#C6ECFC', glow: '#FFE28A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hearth_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const benchW = widthSpan * S;
    const hasCenterTrestle = widthSpan >= 2.60;
    const trestleInsetX = benchW * 0.5 - 0.34 * S;
    const slatCount = Math.max(5, Math.min(9, Math.round(widthSpan * 2.5)));

    const L = strictLayout({
        S,
        benchW,
        seatH: 0.48 * S,
        seatD: 0.68 * S,
        plankThick: 0.082 * S,
        plankGap: 0.016 * S,
        apronH: 0.115 * S,
        apronThick: 0.044 * S,
        trestleInsetX,
        trestleThick: 0.125 * S,
        trestleBotD: 0.66 * S,
        trestleTopD: 0.58 * S,
        skidH: 0.055 * S,
        stretcherY: 0.165 * S,
        stretcherH: 0.095 * S,
        stretcherD: 0.085 * S,
        backH: 0.54 * S,
        backTiltRad: -0.17,
        armH: 0.24 * S,
        armW: 0.105 * S,
        hasCenterTrestle,
        slatCount
    });

    const smoothVal = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.35);

    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_bench_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCushion = makeMat('mat_bench_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_bench_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather'
    });
    const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bench_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2A1A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#DFB45E';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#A67C32';
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#F7DC94';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HEARTHWOOD', w * 0.5, h * 0.42, w - 76);
        ctx.fillStyle = '#DFB45E';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('ARTISAN TIMBER · EST. 1894', w * 0.5, h * 0.72, w - 84);
    }, { width: 512, height: 192, roughness: 0.30, metalness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hearth_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_wood_dark) matByName.mat_bench_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_cushion) matByName.mat_bench_cushion.color.set(p.cushion);
        if (matByName.mat_bench_leather) matByName.mat_bench_leather.color.set(p.leather);
        if (matByName.mat_bench_glass) matByName.mat_bench_glass.color.set(p.glass);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.22);
            setNightEmissive(matByName.mat_bench_glow, g, 1.65);
        }
    });

    // ---- 1. Giant Hand-Hewn Seat Slabs (3 Chunky Planks) ----
    const plankD = (L.seatD - L.plankGap * 2) / 3;
    const seatCenterY = L.seatH - L.plankThick * 0.5;
    const seatGroup = makeGroup('bench_seat_group');
    animGroup.add(seatGroup);

    const plankTags = ['rear', 'mid', 'front'];
    for (let i = 0; i < 3; i++) {
        const zOff = (i - 1) * (plankD + L.plankGap);
        const tiltZ = (rand() - 0.5) * 0.008;
        const tiltX = i === 2 ? 0.012 : (rand() - 0.5) * 0.008;
        const plankGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(L.benchW, L.plankThick, plankD, 0.022 * S, 2, smoothVal)
        );
        const plank = markNamedPart(makeMesh(`bench_seat_plank_${plankTags[i]}`, plankGeo, matWood));
        plank.position.set(0, seatCenterY, zOff);
        plank.rotation.set(tiltX, 0, tiltZ);
        seatGroup.add(plank);
    }

    // Continuous front & rear under-seat aprons with recessed paneling (front + back 3/4 detail)
    const apronY = L.seatH - L.plankThick - L.apronH * 0.5 + 0.012 * S;
    const apronSpanW = L.trestleInsetX * 2 + L.trestleThick * 0.6;
    const apronZ = L.seatD * 0.5 - 0.095 * S;

    const apronFront = markNamedPart(makeMesh(
        'bench_apron_front',
        makeRecessedPanel(apronSpanW, L.apronH, L.apronThick, 0.026 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }),
        matWoodDark
    ));
    apronFront.position.set(0, apronY, apronZ);

    const apronRear = markNamedPart(makeMesh(
        'bench_apron_rear',
        makeRecessedPanel(apronSpanW, L.apronH, L.apronThick, 0.026 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    apronRear.position.set(0, apronY, -apronZ);
    animGroup.add(apronFront, apronRear);

    // ---- 2. Heavy Carved Timber Trestles, Skids & Through-Tenon Stretcher ----
    const trestleTopY = L.seatH - L.plankThick + 0.016 * S;
    const halfBot = L.trestleBotD * 0.5;
    const halfTop = L.trestleTopD * 0.5;
    const trestleProfile = [
        [-halfBot, L.skidH * 0.7],
        [halfBot, L.skidH * 0.7],
        [halfBot - 0.055 * S, trestleTopY * 0.42],
        [halfTop, trestleTopY],
        [-halfTop, trestleTopY],
        [-halfBot + 0.055 * S, trestleTopY * 0.42]
    ];
    const archHole = [
        [-halfBot * 0.42, L.skidH * 0.95],
        [-halfBot * 0.30, L.stretcherY * 0.82],
        [0, L.stretcherY * 0.92],
        [halfBot * 0.30, L.stretcherY * 0.82],
        [halfBot * 0.42, L.skidH * 0.95]
    ];
    const trestleGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(trestleProfile, L.trestleThick, 0.014 * S, {
            axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2, holes: [archHole]
        })
    );

    const trestlePositions = L.hasCenterTrestle
        ? [{ tag: 'l', x: L.trestleInsetX }, { tag: 'c', x: 0 }, { tag: 'r', x: -L.trestleInsetX }]
        : [{ tag: 'l', x: L.trestleInsetX }, { tag: 'r', x: -L.trestleInsetX }];

    const rBolt = 0.016 * S;
    const boltGeo = makeLatheProfile([[0, 0], [rBolt, 0], [rBolt * 0.95, 0.010 * S], [rBolt * 0.55, 0.018 * S], [0, 0.020 * S]], 8);

    for (const tp of trestlePositions) {
        const tMesh = markNamedPart(makeMesh(`bench_trestle_${tp.tag}`, trestleGeo, matWoodDark));
        tMesh.position.set(tp.x, 0, 0);
        animGroup.add(tMesh);

        const skid = makeMesh(
            `bench_foot_skid_${tp.tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.trestleThick + 0.045 * S, L.skidH, L.trestleBotD + 0.075 * S, 0.014 * S, 2, 2.4)),
            matWood
        );
        skid.position.set(tp.x, L.skidH * 0.5, 0);
        animGroup.add(skid);

        for (const sz of [-1, 1]) {
            const cap = makeMesh(
                `bench_foot_cap_${tp.tag}_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(L.trestleThick + 0.056 * S, L.skidH * 0.72, 0.052 * S, 0.008 * S, 1, 2.5),
                matIron
            );
            cap.position.set(tp.x, L.skidH * 0.42, sz * (L.trestleBotD * 0.5 + 0.022 * S));
            animGroup.add(cap);
        }

        // Cross-bolster directly beneath the 3 planks
        const bolster = makeMesh(
            `bench_bolster_${tp.tag}`,
            makeRoundedBox(L.trestleThick + 0.036 * S, 0.058 * S, L.seatD - 0.05 * S, 0.012 * S, 2, 2.4),
            matWood
        );
        bolster.position.set(tp.x, L.seatH - L.plankThick - 0.024 * S, 0);
        animGroup.add(bolster);
    }
    trestleGeo.dispose();

    // Massive through-tenon lower stretcher beam + tusk-tenon wedges
    const stretcherW = L.trestleInsetX * 2 + L.trestleThick + 0.24 * S;
    const stretcher = markNamedPart(makeMesh(
        'bench_stretcher_main',
        bakeConvexEdgeHighlight(makeRoundedBox(stretcherW, L.stretcherH, L.stretcherD, 0.016 * S, 2, 2.4)),
        matWood
    ));
    stretcher.position.set(0, L.stretcherY, 0);
    animGroup.add(stretcher);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wedgeX = sgn * (L.trestleInsetX + L.trestleThick * 0.5 + 0.048 * S);
        const wedge = makeMesh(
            `bench_tenon_wedge_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.stretcherH * 1.65, 0.038 * S, 0.007 * S, 1, 2.5, 0.72)),
            matWoodDark
        );
        wedge.position.set(wedgeX, L.stretcherY + 0.008 * S, 0);
        wedge.rotation.z = -sgn * 0.14;
        animGroup.add(wedge);

        // Diagonal timber knee braces from stretcher to under-seat bolster
        const braceInnerX = sgn * (L.trestleInsetX - 0.34 * S);
        const braceOuterX = sgn * (L.trestleInsetX - 0.03 * S);
        makeStrutBetween(
            `bench_knee_brace_${tag}`,
            [braceOuterX, L.stretcherY + 0.015 * S, 0],
            [braceInnerX, L.seatH - L.plankThick - 0.02 * S, 0],
            0.032 * S, matWoodDark, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
        );
    }

    // ---- 3. Forged Iron Seat End-Straps & Chunky Brass Carriage Bolts ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strapX = sgn * (L.benchW * 0.5 - 0.095 * S);
        const strapTop = markNamedPart(makeMesh(
            `bench_iron_strap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.plankThick + 0.018 * S, L.seatD + 0.018 * S, 0.010 * S, 2, 2.5)),
            matIron
        ));
        strapTop.position.set(strapX, seatCenterY, 0);
        animGroup.add(strapTop);

        for (let bi = 0; bi < 3; bi++) {
            const bz = (bi - 1) * (plankD + L.plankGap);
            const bolt = makeMesh(`bench_strap_bolt_${tag}_${bi}`, boltGeo, matBrass);
            bolt.position.set(strapX, L.seatH + 0.007 * S, bz);
            animGroup.add(bolt);
        }
    }

    // ---- 4. Optional High Slatted Backrest (`hasBackrest`) ----
    let plaqueHost = apronFront;
    let plaqueFace = '+z';
    if (hasBackrest) {
        const backPivotGroup = makeGroup('bench_backrest_group');
        backPivotGroup.position.set(0, L.seatH - 0.02 * S, -L.seatD * 0.5 + 0.06 * S);
        backPivotGroup.rotation.x = L.backTiltRad;
        animGroup.add(backPivotGroup);

        const postPositions = L.hasCenterTrestle
            ? [L.trestleInsetX, 0, -L.trestleInsetX]
            : [L.trestleInsetX, -L.trestleInsetX];

        for (let pi = 0; pi < postPositions.length; pi++) {
            const px = postPositions[pi];
            const post = markNamedPart(makeMesh(
                `bench_back_post_${pi}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.backH + 0.08 * S, 0.072 * S, 0.014 * S, 2, 2.4)),
                matWoodDark
            ));
            post.position.set(px, L.backH * 0.5, 0);
            backPivotGroup.add(post);

            // Turned brass post finial cap
            const capGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.052 * S, 0.018 * S], [0.036 * S, 0.042 * S], [0, 0.052 * S]], 10);
            const cap = makeMesh(`bench_back_finial_${pi}`, capGeo, matBrass);
            cap.position.set(px, L.backH + 0.038 * S, 0);
            backPivotGroup.add(cap);
            capGeo.dispose();

            // Rear forged iron reinforcement strap on -Z face (Back 3/4 detail)
            const rearStrap = makeMesh(
                `bench_back_rear_strap_${pi}`,
                makeRoundedBox(0.046 * S, 0.24 * S, 0.018 * S, 0.005 * S, 1, 2.6),
                matIron
            );
            rearStrap.position.set(px, 0.10 * S, -0.040 * S);
            backPivotGroup.add(rearStrap);
        }

        // Sculpted top crest rail & lower lumbar rail
        const crestW = L.benchW - 0.14 * S;
        const crestRail = markNamedPart(makeMesh(
            'bench_back_crest_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(crestW, 0.115 * S, 0.056 * S, 0.018 * S, 2, smoothVal)),
            matWood
        ));
        crestRail.position.set(0, L.backH - 0.045 * S, 0.006 * S);

        const lumbarRail = makeMesh(
            'bench_back_lumbar_rail',
            makeRoundedBox(crestW - 0.06 * S, 0.068 * S, 0.048 * S, 0.012 * S, 2, 2.4),
            matWood
        );
        lumbarRail.position.set(0, 0.11 * S, 0.004 * S);
        backPivotGroup.add(crestRail, lumbarRail);

        // Vertical timber slats between lumbar & crest rails
        const innerSpan = L.trestleInsetX * 1.84;
        const slatH = L.backH - 0.18 * S;
        const slatY = 0.11 * S + slatH * 0.5 + 0.01 * S;
        for (let si = 0; si < L.slatCount; si++) {
            const u = L.slatCount > 1 ? (si / (L.slatCount - 1)) * 2 - 1 : 0;
            const sx = u * innerSpan * 0.5;
            if (L.hasCenterTrestle && Math.abs(sx) < 0.09 * S) continue;
            const slat = makeMesh(
                `bench_back_slat_${si}`,
                makeRoundedBox(0.115 * S, slatH, 0.028 * S, 0.008 * S, 1, 2.5),
                matWood
            );
            slat.position.set(sx, slatY, 0.004 * S);
            slat.rotation.y = (rand() - 0.5) * 0.03;
            backPivotGroup.add(slat);
        }

        // Rear forged iron decorative cross-brace on -Z
        const rearBand = makeMesh(
            'bench_back_rear_band',
            makeRoundedBox(crestW * 0.72, 0.034 * S, 0.016 * S, 0.005 * S, 1, 2.5),
            matIron
        );
        rearBand.position.set(0, L.backH - 0.045 * S, -0.028 * S);
        backPivotGroup.add(rearBand);

        plaqueHost = crestRail;
        plaqueFace = '+z';
    }

    // ---- 5. Brass Artisan Plaque + Engraved Canvas Decal (Zero Clipping) ----
    const plaqueW = 0.30 * S;
    const plaqueH = 0.088 * S;
    const plaqueFrame = markNamedPart(makeMesh(
        'bench_artisan_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.006 * S, 1, 2.6)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, plaqueHost, plaqueFace, 0.002 * S, [0, 0, 0], plaqueHost.parent);
    mountSurfaceDecal('bench_plaque_text', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.82], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    // ---- 6. Optional Sculpted Armrests (`hasArmrests`) ----
    const armBalusterGeo = makeLatheProfile([
        [0, 0], [0.040 * S, 0], [0.044 * S, 0.028 * S], [0.026 * S, 0.075 * S],
        [0.038 * S, L.armH * 0.55], [0.025 * S, L.armH - 0.04 * S], [0.036 * S, L.armH], [0, L.armH]
    ], 10);

    if (hasArmrests) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ax = sgn * (L.benchW * 0.5 - 0.095 * S);
            const armPad = markNamedPart(makeMesh(
                `bench_armrest_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.armW, 0.052 * S, L.seatD - 0.06 * S, 0.018 * S, 2, smoothVal)),
                matWood
            ));
            armPad.position.set(ax, L.seatH + L.armH, -0.01 * S);
            animGroup.add(armPad);

            const frontBal = makeMesh(`bench_arm_post_f_${tag}`, armBalusterGeo, matWoodDark);
            frontBal.position.set(ax, L.seatH - 0.01 * S, L.seatD * 0.5 - 0.11 * S);
            const rearBal = makeMesh(`bench_arm_post_b_${tag}`, armBalusterGeo, matWoodDark);
            rearBal.position.set(ax, L.seatH - 0.01 * S, -L.seatD * 0.5 + 0.11 * S);
            animGroup.add(frontBal, rearBal);

            makeStrutBetween(
                `bench_arm_brace_${tag}`,
                [ax, L.seatH + 0.03 * S, 0.04 * S],
                [ax, L.seatH + L.armH - 0.02 * S, L.seatD * 0.5 - 0.12 * S],
                0.014 * S, matIron, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
            );
        }
    }
    armBalusterGeo.dispose();

    // ---- 7. Cozy Hero Asymmetry: Quilted Cushion (Left) & Hearth Lantern (Right) ----
    const cushionX = L.benchW * 0.28;
    const cushionW = 0.44 * S;
    const cushionH = 0.095 * S;
    const cushionD = 0.38 * S;
    const cushion = markNamedPart(makeMesh(
        'bench_throw_cushion',
        makeRoundedBox(cushionW, cushionH, cushionD, 0.042 * S, 3, 2.2),
        matCushion
    ));
    cushion.position.set(cushionX, L.seatH + cushionH * 0.45, -0.04 * S);
    cushion.rotation.y = 0.16;
    animGroup.add(cushion);

    const strapCushion = makeMesh(
        'bench_cushion_strap',
        makeRoundedBox(0.055 * S, cushionH + 0.008 * S, cushionD + 0.008 * S, 0.012 * S, 1, 2.5),
        matLeather
    );
    strapCushion.position.copy(cushion.position);
    strapCushion.rotation.copy(cushion.rotation);
    animGroup.add(strapCushion);

    // Hearth lantern on right end (armrest top or seat end post)
    const lanternBaseX = -L.benchW * 0.5 + 0.095 * S;
    const lanternBaseY = hasArmrests ? (L.seatH + L.armH + 0.022 * S) : (L.seatH - 0.005 * S);
    const lanternBaseZ = hasArmrests ? (L.seatD * 0.5 - 0.12 * S) : (-L.seatD * 0.5 + 0.14 * S);
    const lanternGroup = makeGroup('bench_hearth_lantern');
    lanternGroup.position.set(lanternBaseX, lanternBaseY, lanternBaseZ);
    animGroup.add(lanternGroup);

    const rLantern = 0.068 * S;
    const lanternBaseGeo = makeLatheProfile([
        [0, 0], [rLantern * 1.12, 0], [rLantern * 1.05, 0.026 * S], [rLantern * 0.85, 0.045 * S], [0, 0.045 * S]
    ], 10);
    const lanternBase = markNamedPart(makeMesh('bench_lantern_base', lanternBaseGeo, matIron));
    lanternGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const glassGeo = makeLatheProfile([
        [0, 0.040 * S], [rLantern * 0.78, 0.040 * S], [rLantern * 0.86, 0.115 * S], [rLantern * 0.74, 0.185 * S], [0, 0.185 * S]
    ], 12);
    const lanternGlass = makeMesh('bench_lantern_glass', glassGeo, matGlass, false);
    lanternGroup.add(lanternGlass);
    glassGeo.dispose();

    const coreGeo = new THREE.SphereGeometry(0.028 * S, 8, 6);
    const lanternCore = makeMesh('bench_lantern_core', coreGeo, matGlow, false);
    lanternCore.position.set(0, 0.112 * S, 0);
    lanternGroup.add(lanternCore);

    const hoodGeo = makeLatheProfile([
        [0, 0.180 * S], [rLantern * 1.15, 0.180 * S], [rLantern * 0.62, 0.235 * S],
        [rLantern * 0.22, 0.258 * S], [0, 0.275 * S]
    ], 10);
    const lanternHood = makeMesh('bench_lantern_hood', hoodGeo, matBrass);
    lanternGroup.add(lanternHood);
    hoodGeo.dispose();

    for (let ci = 0; ci < 3; ci++) {
        const ang = (ci / 3) * Math.PI * 2 + 0.4;
        const cx = Math.cos(ang) * rLantern * 0.92;
        const cz = Math.sin(ang) * rLantern * 0.92;
        makeStrutBetween(
            `bench_lantern_rib_${ci}`,
            [cx, 0.036 * S, cz],
            [cx * 0.92, 0.184 * S, cz * 0.92],
            0.006 * S, matIron, { parent: lanternGroup, embed: 0.006 * S, radialSeg: 6 }
        );
    }
    boltGeo.dispose();

    // ---- 8. Ergonomic Seating Sockets & Analytical Colliders ----
    const seatSocketSpan = L.benchW * 0.30;
    addSocket('seat_point', animGroup, [0, L.seatH, 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_1', animGroup, [-seatSocketSpan, L.seatH, 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [0, L.seatH, 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_3', animGroup, [seatSocketSpan, L.seatH, 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('tabletop_center', animGroup, [0, L.seatH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_bench_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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