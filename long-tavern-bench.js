// Asset: long_tavern_bench | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'long_tavern_bench',
    name: 'Long Tavern Bench',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'tavern_furniture', 'surface_placement'],
    sceneTags: ['bench', 'tavern', 'furniture', 'seating', 'medieval', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_iron', options: ['oak_iron', 'hearth_walnut', 'nordic_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        benchLength: { type: 'number', group: 'proportion', default: 1.90, min: 1.40, max: 2.40, step: 0.10 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasCushions: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak Tavern Bench', values: { colorway: 'oak_iron', accentColor: '', benchLength: 1.90, hasBackrest: true, hasCushions: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Taproom Bench', values: { colorway: 'nordic_pine', accentColor: '', benchLength: 1.40, hasBackrest: false, hasCushions: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Feast Hall Bench', values: { colorway: 'hearth_walnut', accentColor: '', benchLength: 2.40, hasBackrest: true, hasCushions: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Tavern Night', values: { colorway: 'oak_iron', accentColor: '#FF9E2C', benchLength: 2.00, hasBackrest: true, hasCushions: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Backless Hearth Bench', values: { colorway: 'hearth_walnut', accentColor: '#FFB84D', benchLength: 1.80, hasBackrest: false, hasCushions: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tavern_oak_table', 'tavern_bar_stool', 'wall_mounted_ale_keg', 'wrought_iron_chandelier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_iron', 'hearth_walnut', 'nordic_pine'], 'oak_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const benchLength = clamp(options.benchLength, 1.40, 2.40, 1.90);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasCushions = options.hasCushions !== undefined ? Boolean(options.hasCushions) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, benchLength, hasBackrest, hasCushions, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_iron: { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', cloth: '#9E343F', clothTrim: '#5A3A22', foam: '#FFF6E5', glow: '#FF9E2C' },
        hearth_walnut: { wood: '#6B4226', woodDark: '#472B18', iron: '#2D323A', brass: '#DFAF56', cloth: '#2E6244', clothTrim: '#4E311D', foam: '#FFF2DC', glow: '#FFB84D' },
        nordic_pine: { wood: '#C99B63', woodDark: '#996D3B', iron: '#434B56', brass: '#C8A45E', cloth: '#2F5FA8', clothTrim: '#634125', foam: '#FFF8EC', glow: '#FFD26A' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasCenterLeg = benchLength >= 2.15;
    const cushionCount = benchLength >= 2.10 ? 3 : 2;
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

    const L = strictLayout({
        S,
        benchW: benchLength * S,
        seatH: 0.44 * S,
        seatD: 0.46 * S,
        plankThick: 0.060 * S,
        plankGap: 0.008 * S,
        apronH: 0.092 * S,
        apronThick: 0.036 * S,
        footH: 0.068 * S,
        footW: 0.094 * S,
        footD: 0.48 * S,
        trestleX: (benchLength * 0.5 - 0.24) * S,
        stretcherY: 0.155 * S,
        stretcherH: 0.064 * S,
        stretcherD: 0.046 * S,
        backH: 0.43 * S,
        backPostW: 0.056 * S,
        backPostD: 0.050 * S,
        backTilt: -0.10,
        cushionH: 0.036 * S,
        seatTopY: (hasCushions ? 0.476 : 0.44) * S,
        rRivet: 0.010 * S,
        rLantern: 0.058 * S,
        rTankard: 0.046 * S
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_bench_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matCloth = makeMat('mat_bench_cushion', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_bench_leather', 'secondary_trim', {
        color: pal.clothTrim, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matFoam = makeMat('mat_tankard_foam', 'organic_skin', {
        color: pal.foam, roughness: 0.44, metalness: 0.02
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DDF3FF', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_flame', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_tavern_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx.fillStyle = '#3B2514';
        ctx.beginPath();
        ctx.roundRect(w * 0.08, h * 0.12, w * 0.84, h * 0.76, 22);
        ctx.fill();
        ctx.strokeStyle = '#E5B85B';
        ctx.lineWidth = 10;
        ctx.stroke();

        ctx.strokeStyle = '#F5D384';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.26, cy + h * 0.18);
        ctx.quadraticCurveTo(cx - w * 0.10, cy - h * 0.16, cx + w * 0.22, cy - h * 0.20);
        ctx.moveTo(cx + w * 0.26, cy + h * 0.18);
        ctx.quadraticCurveTo(cx + w * 0.10, cy - h * 0.16, cx - w * 0.22, cy - h * 0.20);
        ctx.stroke();

        ctx.fillStyle = '#E5B85B';
        ctx.beginPath();
        ctx.roundRect(cx - w * 0.10, cy - h * 0.18, w * 0.20, h * 0.34, 8);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx - w * 0.05, cy - h * 0.19, w * 0.055, 0, Math.PI * 2);
        ctx.arc(cx + w * 0.04, cy - h * 0.20, w * 0.060, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_wood_dark) matByName.mat_bench_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_cushion) matByName.mat_bench_cushion.color.set(p.cloth);
        if (matByName.mat_bench_leather) matByName.mat_bench_leather.color.set(p.clothTrim);
        if (matByName.mat_lantern_flame) {
            matByName.mat_lantern_flame.color.set(g);
            setDayEmissive(matByName.mat_lantern_flame, g, 0.25);
            setNightEmissive(matByName.mat_lantern_flame, g, 1.65);
        }
    });

    // 1. Primary Massing: Heavy 2-Plank Oak Seat Deck + Under-Cleats
    const plankD = (L.seatD - L.plankGap) * 0.5;
    const plankY = L.seatH - L.plankThick * 0.5;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.plankThick, plankD, 0.016 * S, 2, smooth));
    const plankF = markNamedPart(makeMesh('bench_seat_plank_f', plankGeo, matWood));
    plankF.position.set(0, plankY, (plankD + L.plankGap) * 0.5);
    plankF.rotation.z = (rand() - 0.5) * 0.008;
    const plankB = markNamedPart(makeMesh('bench_seat_plank_b', plankGeo, matWood));
    plankB.position.set(0, plankY, -(plankD + L.plankGap) * 0.5);
    plankB.rotation.z = (rand() - 0.5) * 0.008;
    animGroup.add(plankF, plankB);
    plankGeo.dispose();

    const cleatGeo = makeRoundedBox(0.052 * S, 0.044 * S, L.seatD - 0.06 * S, 0.010 * S, 2, smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cleat = makeMesh(`bench_end_cleat_${tag}`, cleatGeo, matWoodDark);
        cleat.position.set(sgn * (L.benchW * 0.5 - 0.095 * S), L.seatH - L.plankThick - 0.016 * S, 0);
        animGroup.add(cleat);
    }
    cleatGeo.dispose();

    // 2. Continuous Front & Rear Recessed Apron Rails (Zero Orphan Legs + Back 3/4 Detail)
    const apronW = L.trestleX * 2 + 0.06 * S;
    const apronY = L.seatH - L.plankThick - L.apronH * 0.5 + 0.010 * S;
    const apronZ = L.seatD * 0.5 - 0.095 * S;
    const apronF = markNamedPart(makeMesh('bench_apron_f', makeRecessedPanel(apronW, L.apronH, L.apronThick, 0.022 * S, 0.012 * S, 0.005 * S, { face: '+z' }), matWoodDark));
    apronF.position.set(0, apronY, apronZ);
    const apronB = markNamedPart(makeMesh('bench_apron_b', makeRecessedPanel(apronW, L.apronH, L.apronThick, 0.022 * S, 0.012 * S, 0.005 * S, { face: '-z' }), matWoodDark));
    apronB.position.set(0, apronY, -apronZ);
    animGroup.add(apronF, apronB);

    // 3. Sculpted Trestle Legs, Foot Skids & Knee Braces
    const footProfile = [
        [-L.footD * 0.5, 0],
        [-L.footD * 0.5, L.footH * 0.42],
        [-L.footD * 0.30, L.footH],
        [L.footD * 0.30, L.footH],
        [L.footD * 0.5, L.footH * 0.42],
        [L.footD * 0.5, 0]
    ];
    const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footProfile, L.footW, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }));

    const colTopY = L.seatH - L.plankThick + 0.014 * S;
    const colBotY = L.footH - 0.012 * S;
    const colMidY = (colTopY + colBotY) * 0.5;
    const colProfile = [
        [-0.145 * S, colBotY],
        [-0.105 * S, colMidY],
        [-0.155 * S, colTopY],
        [0.155 * S, colTopY],
        [0.105 * S, colMidY],
        [0.145 * S, colBotY]
    ];
    const colGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(colProfile, 0.072 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }));

    const legXList = hasCenterLeg ? [-L.trestleX, 0, L.trestleX] : [-L.trestleX, L.trestleX];
    const legTags = hasCenterLeg ? ['r', 'c', 'l'] : ['r', 'l'];

    legXList.forEach((lx, idx) => {
        const tag = legTags[idx];
        const foot = markNamedPart(makeMesh(`bench_foot_skid_${tag}`, footGeo, matWoodDark));
        foot.position.set(lx, 0, 0);
        const col = markNamedPart(makeMesh(`bench_trestle_col_${tag}`, colGeo, matWood));
        col.position.set(lx, 0, 0);
        animGroup.add(foot, col);

        const capGeo = makeRoundedBox(L.footW + 0.010 * S, 0.026 * S, 0.056 * S, 0.006 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const cap = makeMesh(`bench_foot_iron_${tag}_${sz > 0 ? 'f' : 'b'}`, capGeo, matIron);
            cap.position.set(lx, 0.016 * S, sz * (L.footD * 0.42));
            animGroup.add(cap);
        }
        capGeo.dispose();
    });
    footGeo.dispose();
    colGeo.dispose();

    // 4. Heavy Through-Tenon Stretcher Beam + Wedged Pegs + Angled Knee Braces
    const stretcherW = L.trestleX * 2 + 0.24 * S;
    const stretcher = markNamedPart(makeMesh('bench_stretcher_main', bakeConvexEdgeHighlight(makeRoundedBox(stretcherW, L.stretcherH, L.stretcherD, 0.010 * S, 2, smooth)), matWoodDark));
    stretcher.position.set(0, L.stretcherY, 0);
    animGroup.add(stretcher);

    const wedgeGeo = makeRoundedBox(0.024 * S, 0.115 * S, 0.026 * S, 0.005 * S, { segments: 1, smoothness: 2.5, taper: 0.68 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wedge = markNamedPart(makeMesh(`bench_tenon_wedge_${tag}`, wedgeGeo, matWood));
        wedge.position.set(sgn * (L.trestleX + 0.072 * S), L.stretcherY + 0.006 * S, 0);
        wedge.rotation.z = -sgn * 0.10;
        animGroup.add(wedge);

        makeStrutBetween(
            `bench_knee_brace_${tag}_in`,
            [sgn * (L.trestleX - 0.02 * S), L.stretcherY + 0.015 * S, 0],
            [sgn * (L.trestleX - 0.24 * S), L.seatH - L.plankThick - 0.01 * S, 0],
            0.022 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S }
        );
    }
    wedgeGeo.dispose();

    // 5. Forged Iron End Straps & Chunky Rivets
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.plankThick + 0.014 * S, L.seatD + 0.014 * S, 0.006 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.benchW * 0.5 - 0.062 * S);
        const strap = markNamedPart(makeMesh(`bench_iron_strap_${tag}`, strapGeo, matIron));
        strap.position.set(sx, plankY, 0);
        animGroup.add(strap);

        for (const sz of [-1, 1]) {
            const rTop = makeMesh(`bench_rivet_top_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            rTop.position.set(sx, L.seatH + 0.007 * S, sz * (L.seatD * 0.30));
            const rSide = makeMesh(`bench_rivet_side_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            rSide.position.set(sx, plankY, sz * (L.seatD * 0.5 + 0.007 * S));
            animGroup.add(rTop, rSide);
        }
    }
    strapGeo.dispose();

    // 6. Optional Sculpted Tavern Backrest + Embossed Brass Crest Plaque
    if (hasBackrest) {
        const backPostXList = hasCenterLeg ? [-L.trestleX, 0, L.trestleX] : [-L.trestleX, L.trestleX];
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backPostW, L.backH + 0.10 * S, L.backPostD, 0.010 * S, 2, smooth));
        const finialGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.032 * S, 0.018 * S],
            [0.020 * S, 0.034 * S], [0.030 * S, 0.058 * S], [0.016 * S, 0.076 * S], [0, 0.082 * S]
        ], 10);
        const ironBracketGeo = makeRoundedBox(L.backPostW + 0.012 * S, 0.14 * S, 0.016 * S, 0.004 * S, 1, 2.5);

        const backBaseZ = -L.seatD * 0.44;
        const backMidY = L.seatH + L.backH * 0.5 - 0.03 * S;
        const crestY = L.seatH + L.backH - 0.065 * S;
        const crestZ = backBaseZ + Math.sin(L.backTilt) * (L.backH - 0.065 * S);
        const lumbarY = L.seatH + 0.13 * S;
        const lumbarZ = backBaseZ + Math.sin(L.backTilt) * 0.13 * S;

        backPostXList.forEach((px, idx) => {
            const tag = legTags[idx];
            const post = markNamedPart(makeMesh(`bench_back_post_${tag}`, postGeo, matWoodDark));
            post.position.set(px, backMidY, backBaseZ + Math.sin(L.backTilt) * (L.backH * 0.5 - 0.03 * S));
            post.rotation.x = L.backTilt;

            const finial = makeMesh(`bench_back_finial_${tag}`, finialGeo, matWood);
            finial.position.set(px, L.seatH + L.backH + 0.012 * S, backBaseZ + Math.sin(L.backTilt) * (L.backH + 0.012 * S));
            finial.rotation.x = L.backTilt;

            const bracket = makeMesh(`bench_back_iron_${tag}`, ironBracketGeo, matIron);
            bracket.position.set(px, L.seatH + 0.02 * S, backBaseZ - L.backPostD * 0.5 - 0.005 * S);
            bracket.rotation.x = L.backTilt;

            animGroup.add(post, finial, bracket);
        });
        postGeo.dispose();
        finialGeo.dispose();
        ironBracketGeo.dispose();

        const crestW = L.benchW - 0.18 * S;
        const crestRail = markNamedPart(makeMesh('bench_back_crest_rail', makeRecessedPanel(crestW, 0.115 * S, 0.042 * S, 0.024 * S, 0.010 * S, 0.006 * S, { face: '+z' }), matWood));
        crestRail.position.set(0, crestY, crestZ);
        crestRail.rotation.x = L.backTilt;
        animGroup.add(crestRail);

        const rearTrimRail = makeMesh('bench_back_rear_trim', makeRoundedBox(crestW - 0.06 * S, 0.042 * S, 0.018 * S, 0.006 * S, 1, 2.5), matIron);
        rearTrimRail.position.set(0, crestY, crestZ - 0.026 * S);
        rearTrimRail.rotation.x = L.backTilt;
        animGroup.add(rearTrimRail);

        const lumbarRail = markNamedPart(makeMesh('bench_back_lumbar_rail', makeRoundedBox(crestW - 0.04 * S, 0.056 * S, 0.036 * S, 0.010 * S, 2, smooth), matWoodDark));
        lumbarRail.position.set(0, lumbarY, lumbarZ);
        lumbarRail.rotation.x = L.backTilt;
        animGroup.add(lumbarRail);

        const slatCount = Math.max(4, Math.round(benchLength * 3.2));
        const slatSpan = L.trestleX * 1.72;
        const slatGeo = makeRoundedBox(0.036 * S, crestY - lumbarY + 0.02 * S, 0.020 * S, 0.005 * S, 1, 2.5);
        for (let i = 0; i < slatCount; i++) {
            const u = slatCount === 1 ? 0 : (i / (slatCount - 1)) * 2 - 1;
            const sx = u * (slatSpan * 0.5);
            if (hasCenterLeg && Math.abs(sx) < 0.07 * S) continue;
            const slat = makeMesh(`bench_back_slat_${i + 1}`, slatGeo, matWood);
            slat.position.set(sx, (crestY + lumbarY) * 0.5, (crestZ + lumbarZ) * 0.5);
            slat.rotation.x = L.backTilt;
            animGroup.add(slat);
        }
        slatGeo.dispose();

        const plaqueFrame = markNamedPart(makeMesh('bench_crest_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.095 * S, 0.018 * S, 0.006 * S, 2, 2.5)), matBrass));
        plaqueFrame.rotation.x = L.backTilt;
        mountOnBounds(plaqueFrame, crestRail, '+z', -0.002 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('bench_crest_decal', plaqueFrame, crestDecalMat, [0.21 * S, 0.082 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });
    }

    // 7. Optional Quilted Tavern Seat Cushions + Leather Ties
    if (hasCushions) {
        const usableW = L.benchW - 0.44 * S;
        const padGap = 0.026 * S;
        const padW = (usableW - padGap * (cushionCount - 1)) / cushionCount;
        const padD = L.seatD - 0.10 * S;
        const cushionGeo = makeRoundedBox(padW, L.cushionH, padD, 0.016 * S, 3, 2.2);
        const tuftGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        const tieGeo = makeRoundedBox(0.020 * S, 0.014 * S, 0.055 * S, 0.004 * S, 1, 2.5);

        for (let i = 0; i < cushionCount; i++) {
            const cx = -usableW * 0.5 + padW * 0.5 + i * (padW + padGap);
            const cushion = markNamedPart(makeMesh(`bench_cushion_${i + 1}`, cushionGeo, matCloth));
            cushion.position.set(cx, L.seatH + L.cushionH * 0.5 - 0.004 * S, 0.012 * S);
            cushion.rotation.y = (rand() - 0.5) * 0.03;
            animGroup.add(cushion);

            for (const tx of [-padW * 0.24, padW * 0.24]) {
                const tuft = makeMesh(`bench_cushion_tuft_${i + 1}_${tx > 0 ? 'l' : 'r'}`, tuftGeo, matLeather);
                tuft.position.set(cx + tx, L.seatH + L.cushionH - 0.004 * S, 0.012 * S);
                tuft.scale.set(1, 0.55, 1);
                animGroup.add(tuft);
            }
            const tie = makeMesh(`bench_cushion_tie_${i + 1}`, tieGeo, matLeather);
            tie.position.set(cx, L.seatH + 0.012 * S, -padD * 0.5 + 0.004 * S);
            animGroup.add(tie);
        }
        cushionGeo.dispose();
        tuftGeo.dispose();
        tieGeo.dispose();
    }

    // 8. Tertiary Tavern Storytelling Accents: Forged Candle Lantern (-X End) & Ale Tankard (+X End)
    const lx = -L.benchW * 0.5 + 0.125 * S;
    const lz = 0.035 * S;
    const lanBaseGeo = makeLatheProfile([
        [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 1.10, 0.022 * S],
        [L.rLantern * 0.90, 0.032 * S], [0, 0.032 * S]
    ], 10);
    const lanBase = markNamedPart(makeMesh('bench_lantern_base', lanBaseGeo, matIron));
    lanBase.position.set(lx, L.seatH - 0.003 * S, lz);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassH = 0.115 * S;
    const lanGlassGeo = makeLatheProfile([
        [0, 0], [L.rLantern * 0.78, 0], [L.rLantern * 0.86, lanGlassH], [0, lanGlassH]
    ], 10);
    const lanGlass = makeMesh('bench_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lx, L.seatH + 0.026 * S, lz);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const candleGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.017 * S, 0.052 * S], [0, 0.052 * S]], 8);
    const candle = makeMesh('bench_lantern_candle', candleGeo, matFoam);
    candle.position.set(lx, L.seatH + 0.028 * S, lz);
    const flame = markNamedPart(makeMesh('bench_lantern_flame', makeSmoothBlob(0.019 * S, { scaleX: 0.75, scaleY: 1.45, scaleZ: 0.75, amp: 0.08 }), matGlow, false));
    flame.position.set(lx, L.seatH + 0.098 * S, lz);
    animGroup.add(candle, flame);
    candleGeo.dispose();

    const lanCapGeo = makeLatheProfile([
        [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.92, 0.034 * S],
        [L.rLantern * 0.36, 0.068 * S], [0, 0.076 * S]
    ], 10);
    const lanCap = makeMesh('bench_lantern_cap', lanCapGeo, matIron);
    lanCap.position.set(lx, L.seatH + 0.026 * S + lanGlassH - 0.004 * S, lz);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const px = lx + Math.cos(ang) * L.rLantern * 0.92;
        const pz = lz + Math.sin(ang) * L.rLantern * 0.92;
        makeStrutBetween(
            `bench_lantern_strut_${i + 1}`,
            [px, L.seatH + 0.020 * S, pz],
            [px, L.seatH + 0.032 * S + lanGlassH, pz],
            0.0055 * S, matBrass, { parent: animGroup, embed: 0.006 * S }
        );
    }

    const tx = L.benchW * 0.5 - 0.125 * S;
    const tz = 0.045 * S;
    const tankardGeo = makeLatheProfile([
        [0, 0], [L.rTankard * 1.05, 0], [L.rTankard * 1.12, 0.055 * S],
        [L.rTankard * 0.96, 0.125 * S], [0, 0.125 * S]
    ], 10);
    const tankard = markNamedPart(makeMesh('bench_ale_tankard', tankardGeo, matWoodDark));
    tankard.position.set(tx, L.seatH - 0.003 * S, tz);
    tankard.rotation.y = 0.42;
    animGroup.add(tankard);
    tankardGeo.dispose();

    const hoopGeo = makeLatheProfile([
        [0, 0], [L.rTankard * 1.14, 0], [L.rTankard * 1.14, 0.016 * S], [0, 0.016 * S]
    ], 10);
    const hoopLow = makeMesh('bench_tankard_hoop_low', hoopGeo, matBrass);
    hoopLow.position.set(tx, L.seatH + 0.022 * S, tz);
    const hoopHi = makeMesh('bench_tankard_hoop_hi', hoopGeo, matBrass);
    hoopHi.position.set(tx, L.seatH + 0.084 * S, tz);
    hoopHi.scale.set(0.94, 1, 0.94);
    animGroup.add(hoopLow, hoopHi);
    hoopGeo.dispose();

    const handleGeo = makeTaperedTube([
        [tx + L.rTankard * 0.90, L.seatH + 0.095 * S, tz],
        [tx + L.rTankard * 1.62, L.seatH + 0.088 * S, tz],
        [tx + L.rTankard * 1.58, L.seatH + 0.032 * S, tz],
        [tx + L.rTankard * 0.92, L.seatH + 0.026 * S, tz]
    ], 0.009 * S, 10, 6);
    const handle = makeMesh('bench_tankard_handle', handleGeo, matBrass);
    const foam = makeMesh('bench_tankard_foam', makeSmoothBlob(L.rTankard * 0.92, { scaleX: 1.0, scaleY: 0.48, scaleZ: 1.0, amp: 0.16 }), matFoam);
    foam.position.set(tx, L.seatH + 0.125 * S, tz);
    animGroup.add(handle, foam);
    rivetGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [-L.benchW * 0.20, L.seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [L.benchW * 0.20, L.seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    addAutoCollider([plankF, plankB, apronF, apronB, stretcher], { name: 'col_bench_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasBackrest) {
        addCollider({
            name: 'col_bench_backrest',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.seatH + L.backH * 0.5, -L.seatD * 0.46],
            halfExtents: [L.benchW * 0.48, L.backH * 0.5, 0.05 * S],
            rot: [L.backTilt, 0, 0],
            layer: 'prop'
        });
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