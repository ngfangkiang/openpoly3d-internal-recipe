// Asset: medieval_bench | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted oak trestle storage bench with hinged cushioned seat, heraldic crest backrest, and forged iron lantern.

export const meta = {
    id: 'medieval_bench',
    name: 'Medieval Oak Bench',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'openable_storage', 'surface_placement'],
    sceneTags: ['bench', 'medieval', 'furniture', 'seating', 'oak', 'tavern', 'castle', 'vinyl_chibi'],
    region: ['medieval_europe'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'tavern_walnut', 'cathedral_ash'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.15, max: 1.85, step: 0.10 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasLantern: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Hall Bench', values: { colorway: 'royal_oak', widthSpan: 1.50, hasBackrest: true, hasLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tavern Bench', values: { colorway: 'tavern_walnut', widthSpan: 1.15, hasBackrest: false, hasLantern: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Chest Bench', values: { colorway: 'cathedral_ash', widthSpan: 1.85, hasBackrest: true, hasLantern: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Watch Bench', values: { colorway: 'royal_oak', widthSpan: 1.50, hasBackrest: true, hasLantern: true, openAmount: 0.3, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Backless Lantern Bench', values: { colorway: 'tavern_walnut', widthSpan: 1.65, hasBackrest: false, hasLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_banquet_table', 'medieval_tavern_stool', 'ironbound_oak_chest', 'medieval_wall_sconce'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, rand, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'tavern_walnut', 'cathedral_ash'], 'royal_oak');
    const widthSpan = clamp(options.widthSpan, 1.15, 1.85, 1.50);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, hasBackrest, hasLantern, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: { wood: '#9C6B3F', woodDark: '#6E4726', cushion: '#C93B4B', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C', heraldBg: '#6E1E28' },
        tavern_walnut: { wood: '#7A4F2B', woodDark: '#52331A', cushion: '#3B8C5A', iron: '#343A42', brass: '#C79642', glow: '#FFB14A', heraldBg: '#274E38' },
        cathedral_ash: { wood: '#B49472', woodDark: '#7C6248', cushion: '#2F6FD6', iron: '#434B56', brass: '#DFB25C', glow: '#FFE08A', heraldBg: '#224585' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

    const benchW = widthSpan * S;
    const benchD = 0.50 * S;
    const seatH = 0.45 * S;
    const lidThick = 0.042 * S;
    const cushionH = 0.036 * S;
    const chestW = benchW - 0.16 * S;
    const chestH = 0.25 * S;
    const chestD = 0.40 * S;
    const lidHingeY = seatH - lidThick;
    const lidHingeZ = -chestD * 0.5;
    const chestBotY = lidHingeY - chestH;

    const L = strictLayout({
        S, benchW, benchD, seatH, lidThick, cushionH,
        seatTopY: seatH + cushionH,
        lidW: benchW - 0.02 * S,
        lidD: 0.46 * S,
        chestW, chestH, chestD,
        chestBotY,
        chestCenterY: chestBotY + chestH * 0.5,
        chestWallT: 0.028 * S,
        legThick: 0.064 * S,
        legX: chestW * 0.5 + 0.024 * S,
        shoeH: 0.042 * S,
        stretcherY: 0.095 * S,
        lidHingeY,
        lidHingeZ,
        backPostZ: lidHingeZ - 0.072 * S,
        backTopY: 0.94 * S,
        maxOpenDeg: 65,
        hasBackrest,
        hasLantern
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_bench_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matCushion = makeMat('mat_bench_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.68, metalness: 0.03, microKind: 'leather'
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matWax = makeMat('mat_candle_wax', 'secondary_trim', {
        color: '#FFF6E5', roughness: 0.46, metalness: 0.02
    });
    const matGlow = makeMat('mat_lantern_flame', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.85
    });

    const decalHeraldry = makeCanvasDecal('decal_bench_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.heraldBg, primaryColor: pal.brass, accentColor: '#FFF6E5'
        });
    }, { size: 256, roughness: 0.48, metalness: 0.18, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_wood_dark) matByName.mat_bench_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bench_cushion) matByName.mat_bench_cushion.color.set(p.cushion);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_lantern_flame) {
            matByName.mat_lantern_flame.color.set(p.glow);
            setDayEmissive(matByName.mat_lantern_flame, p.glow, 0.35);
            setNightEmissive(matByName.mat_lantern_flame, p.glow, 1.85);
        }
    });

    // 1. Primary Under-Seat Storage Chest (True +Y Recessed Cavity + Front & Rear Wainscoting)
    const chestBody = markNamedPart(makeMesh(
        'bench_chest_body',
        makeRecessedPanel(L.chestW, L.chestH, L.chestD, L.chestWallT, L.chestH * 0.78, 0.008 * S, { upAxis: '+y' }),
        matWood
    ));
    chestBody.position.set(0, L.chestCenterY, 0);
    animGroup.add(chestBody);

    const bayCount = Math.max(2, Math.round(widthSpan / 0.52));
    const bayGap = 0.028 * S;
    const bayW = (L.chestW - 0.10 * S - bayGap * (bayCount - 1)) / bayCount;
    const bayH = L.chestH - 0.056 * S;
    const bayGeo = makeRecessedPanel(bayW, bayH, 0.018 * S, 0.018 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });

    for (let i = 0; i < bayCount; i++) {
        const bx = -((bayCount - 1) * 0.5) * (bayW + bayGap) + i * (bayW + bayGap);
        const frontBay = makeMesh(`bench_front_wainscot_${i + 1}`, bayGeo, matWoodDark);
        frontBay.position.set(bx, L.chestCenterY, L.chestD * 0.5 + 0.006 * S);
        const rearBay = makeMesh(`bench_rear_wainscot_${i + 1}`, bayGeo, matWoodDark);
        rearBay.rotation.y = Math.PI;
        rearBay.position.set(bx, L.chestCenterY, -L.chestD * 0.5 - 0.006 * S);
        animGroup.add(frontBay, rearBay);
    }
    bayGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.chestH + 0.008 * S, 0.014 * S, 0.004 * S, 1, 2.5));
    const rRivet = 0.009 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const strapX = sx * (L.chestW * 0.5 - 0.026 * S);
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const strap = makeMesh(`bench_chest_strap_${tag}`, strapGeo, matIron);
            strap.position.set(strapX, L.chestCenterY, sz * (L.chestD * 0.5 + 0.012 * S));
            animGroup.add(strap);
            for (const ry of [-0.078 * S, 0.078 * S]) {
                const riv = makeMesh(`bench_chest_rivet_${tag}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
                riv.position.set(strapX, L.chestCenterY + ry, sz * (L.chestD * 0.5 + 0.020 * S));
                animGroup.add(riv);
            }
        }
    }
    strapGeo.dispose();

    // 2. Sculpted Medieval Trestle Legs, Foot Shoes, Through-Tenon Stretcher & Knee Braces
    const legProfile = [
        [-0.27 * S, 0.03 * S], [0.22 * S, 0.03 * S],
        [0.18 * S, 0.14 * S], [0.15 * S, 0.24 * S],
        [0.21 * S, L.lidHingeY], [-0.28 * S, L.lidHingeY],
        [-0.22 * S, 0.24 * S], [-0.23 * S, 0.14 * S]
    ];
    const trestleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(legProfile, L.legThick, 0.010 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legThick + 0.024 * S, L.shoeH, 0.58 * S, 0.012 * S, 2, smooth));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legThick + 0.032 * S, L.shoeH * 0.72, 0.048 * S, 0.008 * S, 1, 2.5));
    const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.072 * S, 0.028 * S, 0.005 * S, 1, 2.5));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * L.legX;
        const trestle = markNamedPart(makeMesh(`bench_leg_${tag}`, trestleGeo, matWoodDark));
        trestle.position.set(lx, 0, 0);
        const shoe = makeMesh(`bench_foot_shoe_${tag}`, shoeGeo, matWoodDark);
        shoe.position.set(lx, L.shoeH * 0.5, -0.025 * S);
        const capF = makeMesh(`bench_foot_cap_${tag}_f`, capGeo, matIron);
        capF.position.set(lx, L.shoeH * 0.38, 0.248 * S);
        const capB = makeMesh(`bench_foot_cap_${tag}_b`, capGeo, matIron);
        capB.position.set(lx, L.shoeH * 0.38, -0.298 * S);
        const wedge = makeMesh(`bench_tenon_wedge_${tag}`, wedgeGeo, matWood);
        wedge.position.set(sgn * (L.legX + L.legThick * 0.5 + 0.024 * S), L.stretcherY, -0.02 * S);
        wedge.rotation.z = sgn * -0.14;
        animGroup.add(trestle, shoe, capF, capB, wedge);

        makeStrutBetween(
            `bench_knee_brace_${tag}`,
            [sgn * (L.legX - 0.01 * S), L.stretcherY + 0.01 * S, -0.02 * S],
            [sgn * (L.chestW * 0.28), L.chestBotY + 0.015 * S, -0.02 * S],
            [0.016 * S, 0.014 * S], matIron, { parent: animGroup, embed: 0.018 * S }
        );
    }
    trestleGeo.dispose(); shoeGeo.dispose(); capGeo.dispose(); wedgeGeo.dispose();

    const stretcher = markNamedPart(makeMesh(
        'bench_stretcher_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.benchW + 0.07 * S, 0.056 * S, 0.068 * S, 0.012 * S, 2, smooth)),
        matWood
    ));
    stretcher.position.set(0, L.stretcherY, -0.02 * S);
    animGroup.add(stretcher);

    // 3. Hinged Storage Seat Lid + Iron Strap Hinges + Tufted Leather Cushion
    const openRad = openAmount * (L.maxOpenDeg * Math.PI / 180);
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
        role: 'seat_lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-L.maxOpenDeg, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openRad, 0, 0] });

    const plankD = L.lidD * 0.49;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, plankD, 0.012 * S, 2, smooth));
    const plankRear = markNamedPart(makeMesh('bench_seat_plank_rear', plankGeo, matWood));
    plankRear.position.set(0, L.lidThick * 0.5, plankD * 0.5 + 0.004 * S);
    const plankFront = markNamedPart(makeMesh('bench_seat_plank_front', plankGeo, matWood));
    plankFront.position.set(0, L.lidThick * 0.5, L.lidD - plankD * 0.5);
    plankFront.rotation.z = (rand() - 0.5) * 0.008;
    lidOff.add(plankRear, plankFront);
    plankGeo.dispose();

    const hingeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.012 * S, L.lidD * 0.78, 0.004 * S, 1, 2.5));
    const knuckleGeo = makeLatheProfile([[0, -0.032 * S], [0.016 * S, -0.032 * S], [0.016 * S, 0.032 * S], [0, 0.032 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hx = sgn * (L.chestW * 0.36);
        const hBar = makeMesh(`bench_hinge_strap_${tag}`, hingeBarGeo, matIron);
        hBar.position.set(hx, L.lidThick + 0.003 * S, L.lidD * 0.41);
        const knuckle = makeMesh(`bench_hinge_knuckle_${tag}`, knuckleGeo, matBrass);
        knuckle.rotation.z = Math.PI * 0.5;
        knuckle.position.set(hx, L.lidThick * 0.42, 0.004 * S);
        const rivF = makeMesh(`bench_hinge_rivet_${tag}`, rivetGeo, matBrass);
        rivF.position.set(hx, L.lidThick + 0.010 * S, L.lidD * 0.74);
        lidOff.add(hBar, knuckle, rivF);
    }
    hingeBarGeo.dispose(); knuckleGeo.dispose();

    const claspPlate = makeMesh('bench_front_clasp', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.046 * S, 0.016 * S, 0.005 * S, 1, 2.5)), matBrass);
    claspPlate.position.set(0, L.lidThick * 0.48, L.lidD + 0.006 * S);
    const rRing = 0.022 * S;
    const liftRing = makeMesh('bench_lift_ring', new THREE.TorusGeometry(rRing, 0.0055 * S, 8, 14), matIron);
    liftRing.position.set(0, L.lidThick * 0.25, L.lidD + 0.018 * S);
    lidOff.add(claspPlate, liftRing);

    const cushionW = L.chestW - 0.06 * S;
    const cushionD = L.lidD - 0.115 * S;
    const cushion = markNamedPart(makeMesh(
        'bench_seat_cushion',
        makeRoundedBox(cushionW, L.cushionH, cushionD, 0.016 * S, 3, 2.2),
        matCushion
    ));
    cushion.position.set(0, L.lidThick + L.cushionH * 0.5 - 0.002 * S, 0.082 * S + cushionD * 0.5);
    lidOff.add(cushion);

    const cStrapGeo = makeRoundedBox(0.026 * S, L.cushionH + 0.008 * S, cushionD + 0.010 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const cStrap = makeMesh(`bench_cushion_strap_${sgn > 0 ? 'l' : 'r'}`, cStrapGeo, matWoodDark);
        cStrap.position.set(sgn * (cushionW * 0.34), L.lidThick + L.cushionH * 0.5 - 0.001 * S, 0.082 * S + cushionD * 0.5);
        lidOff.add(cStrap);
    }
    cStrapGeo.dispose();

    // 4. Optional Carved Medieval Backrest + Turned Finials + Heraldic Crest Medallion
    if (L.hasBackrest) {
        const postH = L.backTopY - 0.03 * S;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, postH, 0.066 * S, 0.012 * S, 2, smooth));
        const finialGeo = makeLatheProfile([
            [0, 0], [0.030 * S, 0], [0.034 * S, 0.018 * S], [0.022 * S, 0.034 * S],
            [0.038 * S, 0.062 * S], [0.030 * S, 0.095 * S], [0.012 * S, 0.118 * S], [0, 0.128 * S]
        ], 12);
        const tieGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.22 * S, 0.014 * S, 0.004 * S, 1, 2.5));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.legX;
            const post = markNamedPart(makeMesh(`bench_back_post_${tag}`, postGeo, matWoodDark));
            post.position.set(px, 0.03 * S + postH * 0.5, L.backPostZ);
            const finial = makeMesh(`bench_post_finial_${tag}`, finialGeo, matBrass);
            finial.position.set(px, L.backTopY - 0.004 * S, L.backPostZ);
            const rearTie = makeMesh(`bench_rear_tie_${tag}`, tieGeo, matIron);
            rearTie.position.set(px, L.seatH, L.backPostZ - 0.038 * S);
            animGroup.add(post, finial, rearTie);
        }
        postGeo.dispose(); finialGeo.dispose(); tieGeo.dispose();

        const spanW = L.legX * 2 - 0.04 * S;
        const crestPts = [
            [-spanW * 0.5, 0], [spanW * 0.5, 0],
            [spanW * 0.46, 0.095 * S], [0.22 * S, 0.115 * S],
            [0, 0.155 * S], [-0.22 * S, 0.115 * S], [-spanW * 0.46, 0.095 * S]
        ];
        const crestRail = markNamedPart(makeMesh(
            'bench_crest_rail',
            bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.046 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 })),
            matWood
        ));
        crestRail.position.set(0, L.backTopY - 0.14 * S, L.backPostZ);
        const lowerRail = makeMesh(
            'bench_back_lower_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(spanW, 0.058 * S, 0.044 * S, 0.010 * S, 2, smooth)),
            matWood
        );
        lowerRail.position.set(0, L.seatH + 0.09 * S, L.backPostZ);
        animGroup.add(crestRail, lowerRail);

        const slatCount = widthSpan >= 1.65 ? 5 : 3;
        const slatH = (L.backTopY - 0.13 * S) - (L.seatH + 0.10 * S);
        const slatY = L.seatH + 0.10 * S + slatH * 0.5;
        const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, slatH + 0.024 * S, 0.026 * S, 0.007 * S, 2, smooth));
        let centerSlat = null;
        for (let i = 0; i < slatCount; i++) {
            const u = slatCount === 1 ? 0 : (i / (slatCount - 1)) * 2 - 1;
            const slat = makeMesh(`bench_back_slat_${i + 1}`, slatGeo, i === Math.floor(slatCount / 2) ? matWood : matWoodDark);
            slat.position.set(u * (spanW * 0.36), slatY, L.backPostZ);
            animGroup.add(slat);
            if (i === Math.floor(slatCount / 2)) centerSlat = slat;
        }
        slatGeo.dispose();

        if (centerSlat) {
            const shieldPts = [
                [-0.078 * S, 0.088 * S], [0.078 * S, 0.088 * S],
                [0.074 * S, -0.015 * S], [0, -0.095 * S], [-0.074 * S, -0.015 * S]
            ];
            const shieldPlaque = markNamedPart(makeMesh(
                'bench_heraldry_plaque',
                bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 })),
                matBrass
            ));
            mountOnBounds(shieldPlaque, centerSlat, '+z', 0.004 * S, [0, 0.01 * S, 0], animGroup);
            mountSurfaceDecal('bench_heraldry_decal', shieldPlaque, decalHeraldry, [0.125 * S, 0.145 * S], {
                face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
        }
    }

    // 5. Optional Asymmetric Forged Iron Candle Lantern (Focal Accent + Night Mode Glow)
    if (L.hasLantern) {
        const anchorX = L.legX;
        const lanX = L.legX + 0.16 * S;
        const lanZ = L.hasBackrest ? L.backPostZ + 0.06 * S : -0.06 * S;
        const hookY = L.hasBackrest ? L.backTopY - 0.04 * S : 0.88 * S;

        if (L.hasBackrest) {
            makeStrutBetween('lantern_bracket_arm', [anchorX, hookY - 0.04 * S, L.backPostZ], [lanX, hookY, lanZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.018 * S });
            makeStrutBetween('lantern_bracket_brace', [anchorX, hookY - 0.18 * S, L.backPostZ], [lanX - 0.03 * S, hookY - 0.01 * S, lanZ], 0.009 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        } else {
            makeStrutBetween('lantern_floor_post', [anchorX + 0.025 * S, L.shoeH * 0.6, lanZ], [anchorX + 0.025 * S, hookY, lanZ], 0.015 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween('lantern_post_arm', [anchorX + 0.025 * S, hookY - 0.02 * S, lanZ], [lanX, hookY, lanZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }

        const lanTopY = hookY - 0.055 * S;
        const lanBodyH = 0.14 * S;
        const lanMidY = lanTopY - 0.055 * S - lanBodyH * 0.5;
        makeStrutBetween('lantern_chain', [lanX, hookY, lanZ], [lanX, lanTopY, lanZ], 0.006 * S, matBrass, { parent: animGroup, embed: 0.008 * S });

        const capLathe = makeLatheProfile([
            [0, 0.062 * S], [0.024 * S, 0.052 * S], [0.072 * S, 0.012 * S], [0.078 * S, 0], [0, 0]
        ], 8);
        const baseLathe = makeLatheProfile([
            [0, 0], [0.064 * S, 0], [0.072 * S, 0.022 * S], [0, 0.022 * S]
        ], 8);
        const glassGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.058 * S, lanBodyH], [0, lanBodyH]
        ], 8);
        const candleGeo = makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.019 * S, 0.068 * S], [0, 0.070 * S]
        ], 10);
        const flameGeo = makeLatheProfile([
            [0, 0], [0.013 * S, 0.014 * S], [0.008 * S, 0.036 * S], [0, 0.048 * S]
        ], 10);

        const lanCap = markNamedPart(makeMesh('bench_lantern_cap', capLathe, matIron));
        lanCap.position.set(lanX, lanTopY - 0.055 * S, lanZ);
        const lanBase = makeMesh('bench_lantern_base', baseLathe, matIron);
        lanBase.position.set(lanX, lanMidY - lanBodyH * 0.5 - 0.018 * S, lanZ);
        const lanGlass = makeMesh('bench_lantern_glass', glassGeo, matGlass, false);
        lanGlass.position.set(lanX, lanMidY - lanBodyH * 0.5, lanZ);
        const candle = makeMesh('bench_lantern_candle', candleGeo, matWax, false);
        candle.position.set(lanX, lanMidY - lanBodyH * 0.5 + 0.004 * S, lanZ);
        const flame = markNamedPart(makeMesh('bench_lantern_flame', flameGeo, matGlow, false));
        flame.position.set(lanX, lanMidY - lanBodyH * 0.5 + 0.072 * S, lanZ);
        animGroup.add(lanCap, lanBase, lanGlass, candle, flame);
        capLathe.dispose(); baseLathe.dispose(); glassGeo.dispose(); candleGeo.dispose(); flameGeo.dispose();

        for (let k = 0; k < 4; k++) {
            const ang = (k + 0.5) * (Math.PI * 0.5);
            const cx = lanX + Math.cos(ang) * 0.060 * S;
            const cz = lanZ + Math.sin(ang) * 0.060 * S;
            makeStrutBetween(`lantern_cage_rib_${k + 1}`, [cx, lanMidY - lanBodyH * 0.5 - 0.005 * S, cz], [cx, lanMidY + lanBodyH * 0.5 + 0.005 * S, cz], 0.005 * S, matIron, { parent: animGroup });
        }
    }

    rivetGeo.dispose();

    // 6. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', animGroup, [0, L.chestBotY + 0.06 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', lidOff, [0, L.lidThick + L.cushionH, L.lidD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_bench_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}