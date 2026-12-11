// Asset: ribs | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Glazed BBQ Ribs Platter on hardwood board with butcher paper, charred rack, exposed bones & optional side garnishes.
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'ribs',
    name: 'Glazed BBQ Ribs Platter',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'tabletop_prop'],
    sceneTags: ['food', 'ribs', 'bbq', 'meat', 'platter', 'grilled', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        glazeStyle: { type: 'select', group: 'style', default: 'smoky_bbq', options: ['smoky_bbq', 'honey_mustard', 'spicy_chili'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ribCount: { type: 'number', group: 'proportion', default: 5, min: 4, max: 7, step: 1 },
        hasSideGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Smoky BBQ Full Rack', values: { glazeStyle: 'smoky_bbq', accentColor: '', ribCount: 5, hasSideGarnish: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Half Rack Tasting', values: { glazeStyle: 'honey_mustard', accentColor: '', ribCount: 4, hasSideGarnish: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Pitmaster Feast Platter', values: { glazeStyle: 'spicy_chili', accentColor: '', ribCount: 7, hasSideGarnish: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Sizzling Night Grill', values: { glazeStyle: 'smoky_bbq', accentColor: '#FF6A1A', ribCount: 6, hasSideGarnish: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Honey Rack', values: { glazeStyle: 'honey_mustard', accentColor: '#E89B2C', ribCount: 5, hasSideGarnish: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['grilled_corn_cob', 'smokehouse_burger_plate', 'cast_iron_skillet_steak', 'craft_root_beer_mug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const glazeStyle = pick(options.glazeStyle, ['smoky_bbq', 'honey_mustard', 'spicy_chili'], 'smoky_bbq');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ribCount = clampInt(options.ribCount, 4, 7, 5);
    const hasSideGarnish = options.hasSideGarnish !== undefined ? Boolean(options.hasSideGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ glazeStyle, accentColor, ribCount, hasSideGarnish, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: 'loot_pickup',
        sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        smoky_bbq: { glaze: '#7D2616', meat: '#632114', sauce: '#5C180E', ember: '#FF6A1A', paperAccent: '#C93B4B' },
        honey_mustard: { glaze: '#C97B24', meat: '#8A4B1C', sauce: '#D99426', ember: '#FF9E2C', paperAccent: '#2F6FD6' },
        spicy_chili: { glaze: '#A81E1E', meat: '#6E1818', sauce: '#911414', ember: '#FF4518', paperAccent: '#C93B4B' }
    };
    const pal = PALETTES[glazeStyle] || PALETTES.smoky_bbq;
    const glazeHex = resolveHex(accentColor, pal.glaze);
    const emberHex = resolveHex(accentColor, pal.ember);

    const boardW = (hasSideGarnish ? 0.48 : 0.40) * S;
    const boardD = (hasSideGarnish ? 0.35 : 0.28) * S;
    const boardH = 0.032 * S;
    const recessDepth = 0.010 * S;
    const recessFloorY = boardH - recessDepth;
    const paperH = 0.005 * S;
    const paperTopY = recessFloorY + paperH + 0.002 * S;
    const trivetH = 0.012 * S;
    const rackSpanW = Math.min(boardW * (hasSideGarnish ? 0.64 : 0.72), (0.044 * ribCount + 0.04) * S);
    const rackXCenter = hasSideGarnish ? -0.055 * S : 0;
    const rackZCenter = hasSideGarnish ? 0.018 * S : 0.008 * S;
    const ribDepth = 0.135 * S;
    const ribHeight = 0.068 * S;

    const L = strictLayout({
        S, ribCount, hasSideGarnish,
        boardW, boardD, boardH, recessDepth, recessFloorY,
        paperW: boardW - 0.056 * S, paperD: boardD - 0.052 * S, paperH, paperTopY,
        trivetH, rackSpanW, rackXCenter, rackZCenter, ribDepth, ribHeight,
        rackBaseY: paperTopY + trivetH - 0.004 * S,
        rackTopY: paperTopY + trivetH + ribHeight,
        rBone: 0.0105 * S, rKnuckle: 0.0145 * S, rRivet: 0.0055 * S,
        rRamekin: 0.046 * S, ramekinH: 0.042 * S,
        rCorn: 0.028 * S, cornLen: 0.105 * S,
        rSeed: 0.0038 * S, rEmber: 0.012 * S
    });

    const matBoard = makeMat('mat_ribs_board', 'wood_natural', {
        color: '#8E5B32', roughness: 0.76, metalness: 0.02, aoMode: 'warm',
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matHardware = makeMat('mat_ribs_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_ribs_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.46, metalness: 0.52, hdrMetalness: 0.78
    });
    const matPaper = makeMat('mat_ribs_paper', 'cloth_accent', {
        color: '#FFF6E5', roughness: 0.86, metalness: 0.0, aoMode: 'warm'
    });
    const matGlaze = makeMat('mat_ribs_glaze', 'organic_skin', {
        color: glazeHex, roughness: 0.16, metalness: 0.04,
        clearcoat: 0.55, clearcoatRoughness: 0.16, aoMode: 'warm',
        microTexture: true, microKind: 'hide_wrinkle', normalScale: 0.35
    });
    const matSear = makeMat('mat_ribs_sear', 'secondary_trim', {
        color: '#2B1812', roughness: 0.84, metalness: 0.02, aoMode: 'warm'
    });
    const matBone = makeMat('mat_ribs_bone', 'secondary_trim', {
        color: '#F2E4C9', roughness: 0.62, metalness: 0.02, aoMode: 'warm',
        microTexture: true, microKind: 'horn_bone'
    });
    const matCeramic = makeMat('mat_ribs_ceramic', 'secondary_trim', {
        color: '#FAF3E6', roughness: 0.24, metalness: 0.04
    });
    const matSauce = makeMat('mat_ribs_sauce', 'primary_surface', {
        color: pal.sauce, roughness: 0.12, metalness: 0.06,
        clearcoat: 0.75, clearcoatRoughness: 0.10
    });
    const matCorn = makeMat('mat_ribs_corn', 'organic_skin', {
        color: '#F2B830', roughness: 0.52, metalness: 0.02, aoMode: 'warm'
    });
    const matButter = makeMat('mat_ribs_butter', 'organic_skin', {
        color: '#FFF0A8', roughness: 0.18, metalness: 0.02
    });
    const matHerb = makeMat('mat_ribs_herb', 'cloth_accent', {
        color: '#3B8C5A', roughness: 0.78, metalness: 0.0, aoMode: 'warm'
    });
    const matLemonRind = makeMat('mat_ribs_lemon_rind', 'organic_skin', {
        color: '#F5D033', roughness: 0.64, metalness: 0.02, aoMode: 'warm'
    });
    const matSesame = makeMat('mat_ribs_sesame', 'secondary_trim', {
        color: '#F5E5C0', roughness: 0.68, metalness: 0.0
    });
    const matEmber = makeMat('mat_ribs_ember', 'emissive_core', {
        color: '#4A241A', roughness: 0.72, metalness: 0.04,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.12,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalCheckPaper = makeCanvasDecal('decal_butcher_check', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        const cells = 12;
        const cw = w / cells;
        const ch = h / cells;
        ctx.fillStyle = pal.paperAccent;
        for (let r = 0; r < cells; r++) {
            for (let c = 0; c < cells; c++) {
                if ((r + c) % 2 === 0) {
                    ctx.globalAlpha = 0.24;
                    ctx.fillRect(c * cw, r * ch, cw, ch);
                }
            }
        }
        ctx.globalAlpha = 0.45;
        ctx.strokeStyle = '#C9A882';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.globalAlpha = 1.0;
    }, { size: 256, roughness: 0.88, metalness: 0.0, transparent: false });

    const decalBrandStamp = makeCanvasDecal('decal_smokehouse_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#4A2B14';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 24, w - 28, h - 48);
        ctx.fillStyle = '#4A2B14';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SMOKEHOUSE', w * 0.5, h * 0.42, w - 52);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('PRIME BBQ RIBS', w * 0.5, h * 0.68, w - 52);
    }, { width: 256, height: 128, roughness: 0.80, metalness: 0.0, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.glazeStyle] || PALETTES.smoky_bbq;
        const g = rHex(applied.accentColor, p.glaze);
        const e = rHex(applied.accentColor, p.ember);
        if (matByName.mat_ribs_glaze) matByName.mat_ribs_glaze.color.set(g);
        if (matByName.mat_ribs_sauce) matByName.mat_ribs_sauce.color.set(p.sauce);
        if (matByName.mat_ribs_ember) {
            setDayEmissive(matByName.mat_ribs_ember, e, 0.12);
            setNightEmissive(matByName.mat_ribs_ember, e, 1.45);
        }
    });

    // 1. Primary Serving Board with Recessed Well & Brass Side Handles
    const boardGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.boardW, L.boardH, L.boardD, 0.022 * S, L.recessDepth, 0.005 * S, { upAxis: '+y' }
    ));
    const boardMesh = markNamedPart(makeMesh('ribs_serving_board', boardGeo, matBoard));
    boardMesh.position.set(0, L.boardH * 0.5, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    mountSurfaceDecal('ribs_board_brand_decal', boardMesh, decalBrandStamp, [0.095 * S, 0.018 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, -(L.boardD * 0.5 - 0.011 * S)], conformToSurface: 'auto'
    });

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn < 0 ? 'r' : 'l';
        const hx = sgn * (L.boardW * 0.5 - 0.006 * S);
        const handlePts = [
            [hx - sgn * 0.008 * S, L.boardH * 0.52, -0.055 * S],
            [hx + sgn * 0.024 * S, L.boardH * 0.56, -0.042 * S],
            [hx + sgn * 0.028 * S, L.boardH * 0.58, 0],
            [hx + sgn * 0.024 * S, L.boardH * 0.56, 0.042 * S],
            [hx - sgn * 0.008 * S, L.boardH * 0.52, 0.055 * S]
        ];
        const handleGeo = makeTaperedTube(handlePts, 0.0065 * S, 12, 8);
        animGroup.add(markNamedPart(makeMesh(`ribs_board_handle_${tag}`, handleGeo, matHardware)));
        handleGeo.dispose();

        for (const [rIdx, rz] of [-0.055 * S, 0.055 * S].entries()) {
            const riv = makeMesh(`ribs_handle_rivet_${idx}_${rIdx}`, rivetGeo, matHardware);
            riv.position.set(sgn * (L.boardW * 0.5 + 0.002 * S), L.boardH * 0.52, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 2. Butcher Paper Liner Seated Inside Board Recess
    const paperGeo = makeRoundedBox(L.paperW, L.paperH, L.paperD, 0.002 * S, 2, 2.3);
    const paperMesh = markNamedPart(makeMesh('ribs_butcher_paper', paperGeo, matPaper));
    paperMesh.position.set(0, L.recessFloorY + L.paperH * 0.5 + 0.002 * S, 0);
    animGroup.add(paperMesh);
    paperGeo.dispose();

    mountSurfaceDecal('ribs_paper_check_decal', paperMesh, decalCheckPaper, [L.paperW * 0.94, L.paperD * 0.94], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 3. Cast-Iron Sizzle Trivet Rails & Localized Charcoal Embers
    const railGeo = makeRoundedBox(L.rackSpanW * 0.86, L.trivetH, 0.014 * S, 0.003 * S, 1, 2.4);
    for (const [ri, rzOff] of [-0.036 * S, 0.036 * S].entries()) {
        const rail = makeMesh(`ribs_sizzle_rail_${ri + 1}`, railGeo, matIron);
        rail.position.set(L.rackXCenter, L.paperTopY + L.trivetH * 0.5 - 0.002 * S, L.rackZCenter + rzOff);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const emberGeo = makeSmoothBlob(L.rEmber, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.2, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.1, seed: 17 });
    for (let ei = 0; ei < 3; ei++) {
        const ex = L.rackXCenter + (ei - 1) * (L.rackSpanW * 0.28);
        const ez = L.rackZCenter + (ei % 2 === 0 ? -0.006 : 0.008) * S;
        const ember = makeMesh(`ribs_sizzle_ember_${ei + 1}`, emberGeo, matEmber, false);
        ember.position.set(ex, L.paperTopY + 0.005 * S, ez);
        ember.rotation.y = rand() * Math.PI;
        animGroup.add(ember);
    }
    emberGeo.dispose();

    // 4. Hero Glazed Rack of Ribs (Curved Meat Slabs + Sear Marks + Exposed Bones + Glaze Drips)
    const ribStepX = L.rackSpanW / L.ribCount;
    const ribW = ribStepX * 1.12;
    const knuckleGeo = new THREE.SphereGeometry(L.rKnuckle, 8, 6);
    const rearNubGeo = new THREE.SphereGeometry(L.rBone * 0.92, 8, 6);
    const seedGeo = new THREE.SphereGeometry(L.rSeed, 6, 4);
    const dripGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.4, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.35, seed: 31 });

    for (let i = 0; i < L.ribCount; i++) {
        const u = L.ribCount > 1 ? (i / (L.ribCount - 1)) * 2 - 1 : 0;
        const archLift = (1 - u * u) * 0.016 * S;
        const rx = L.rackXCenter + (i - (L.ribCount - 1) * 0.5) * ribStepX;
        const rz = L.rackZCenter + (1 - u * u) * 0.012 * S;
        const segH = L.ribHeight * (0.92 + (1 - u * u) * 0.14);
        const segD = L.ribDepth * (0.94 + (1 - u * u) * 0.08);
        const meatCenterY = L.rackBaseY + segH * 0.48 + archLift * 0.35;

        const meatGeo = makeRoundedBox(ribW, segH, segD, Math.min(ribW, segH) * 0.34, 2, 2.35);
        const meatMesh = makeMesh(`ribs_meat_slab_${i + 1}`, meatGeo, matGlaze);
        meatMesh.position.set(rx, meatCenterY, rz);
        meatMesh.rotation.set(0.08 + (rand() - 0.5) * 0.04, -u * 0.12, -u * 0.08);
        animGroup.add(i === Math.floor(L.ribCount * 0.5) ? markNamedPart(meatMesh) : meatMesh);
        meatGeo.dispose();

        // Diagonal charred grill sear mark across crown
        const searGeo = makeRoundedBox(ribW * 0.78, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.3);
        const searMesh = makeMesh(`ribs_grill_sear_${i + 1}`, searGeo, matSear);
        searMesh.position.set(rx, meatCenterY + segH * 0.46, rz + (i % 2 === 0 ? -0.014 : 0.016) * S);
        searMesh.rotation.set(0.08, 0.42 - u * 0.12, -u * 0.08);
        animGroup.add(searMesh);
        searGeo.dispose();

        // Exposed curved front rib bone protruding toward +Z
        const boneBaseY = meatCenterY - segH * 0.14;
        const bonePts = [
            [rx, boneBaseY + 0.006 * S, rz + segD * 0.22],
            [rx + u * 0.004 * S, boneBaseY - 0.002 * S, rz + segD * 0.56],
            [rx + u * 0.008 * S, boneBaseY - 0.012 * S, rz + segD * 0.74]
        ];
        const boneGeo = makeTaperedTube(bonePts, [L.rBone * 1.05, L.rBone * 0.88, L.rBone * 0.96], 8, 8);
        const boneMesh = makeMesh(`ribs_bone_front_${i + 1}`, boneGeo, matBone);
        animGroup.add(i === 0 ? markNamedPart(boneMesh) : boneMesh);
        boneGeo.dispose();

        const tipPt = bonePts[2];
        const knuckle = makeMesh(`ribs_bone_knuckle_${i + 1}`, knuckleGeo, matBone);
        knuckle.position.set(tipPt[0], tipPt[1], tipPt[2]);
        knuckle.scale.set(1.05, 0.85, 0.92);
        animGroup.add(knuckle);

        // Short rear bone nub on -Z for back_34 richness
        const rearNub = makeMesh(`ribs_bone_rear_${i + 1}`, rearNubGeo, matBone);
        rearNub.position.set(rx - u * 0.003 * S, boneBaseY + 0.004 * S, rz - segD * 0.50);
        rearNub.scale.set(0.95, 0.82, 1.15);
        animGroup.add(rearNub);

        // Glossy glaze drip pooling along front skirt
        const drip = makeMesh(`ribs_glaze_drip_${i + 1}`, dripGeo, matSauce);
        drip.position.set(rx + (rand() - 0.5) * 0.008 * S, L.paperTopY + 0.004 * S, rz + segD * 0.44);
        drip.rotation.y = rand() * Math.PI;
        animGroup.add(drip);

        // Toasted sesame seeds on top glaze
        for (let si = 0; si < 2; si++) {
            const seed = makeMesh(`ribs_sesame_${i}_${si}`, seedGeo, matSesame, false);
            seed.position.set(
                rx + (si === 0 ? -0.009 : 0.010) * S,
                meatCenterY + segH * 0.49,
                rz + (si === 0 ? 0.022 : -0.024) * S
            );
            seed.scale.set(1.4, 0.55, 0.85);
            seed.rotation.y = rand() * Math.PI;
            animGroup.add(seed);
        }
    }
    knuckleGeo.dispose();
    rearNubGeo.dispose();
    seedGeo.dispose();
    dripGeo.dispose();

    // 5. Optional Side Garnishes (Ramekin + Grilled Corn + Lemon Wedge + Rosemary Sprig)
    if (L.hasSideGarnish) {
        // 5A. Ceramic BBQ Sauce Ramekin (Front-Right zone, clear of rack)
        const ramX = L.boardW * 0.5 - 0.088 * S;
        const ramZ = 0.062 * S;
        const ramGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rRamekin * 0.78, 0], [L.rRamekin * 0.96, L.ramekinH * 0.85],
            [L.rRamekin * 1.04, L.ramekinH], [L.rRamekin * 0.84, L.ramekinH],
            [L.rRamekin * 0.78, L.ramekinH * 0.65], [0, L.ramekinH * 0.65]
        ], 18));
        const ramMesh = markNamedPart(makeMesh('ribs_sauce_ramekin', ramGeo, matCeramic));
        ramMesh.position.set(ramX, L.paperTopY - 0.002 * S, ramZ);
        animGroup.add(ramMesh);
        ramGeo.dispose();

        const sauceFillGeo = makeLatheProfile([
            [0, L.ramekinH * 0.62], [L.rRamekin * 0.82, L.ramekinH * 0.62],
            [L.rRamekin * 0.86, L.ramekinH * 0.86], [0, L.ramekinH * 0.88]
        ], 16);
        const sauceFill = markNamedPart(makeMesh('ribs_ramekin_sauce', sauceFillGeo, matSauce));
        sauceFill.position.set(ramX, L.paperTopY - 0.002 * S, ramZ);
        animGroup.add(sauceFill);
        sauceFillGeo.dispose();

        // 5B. Grilled Corn Cob Half + Butter Pat (Rear-Right zone, enriches back_34 & top_down)
        const cornX = L.boardW * 0.5 - 0.095 * S;
        const cornZ = -0.068 * S;
        const cornGeo = makeLatheProfile([
            [0, -L.cornLen * 0.5], [L.rCorn * 0.82, -L.cornLen * 0.5],
            [L.rCorn, -L.cornLen * 0.25], [L.rCorn * 0.98, L.cornLen * 0.25],
            [L.rCorn * 0.76, L.cornLen * 0.5], [0, L.cornLen * 0.5]
        ], 14);
        const cornMesh = markNamedPart(makeMesh('ribs_grilled_corn', cornGeo, matCorn));
        cornMesh.position.set(cornX, L.paperTopY + L.rCorn * 0.90, cornZ);
        cornMesh.rotation.set(0, 0.34, Math.PI * 0.5);
        animGroup.add(cornMesh);
        cornGeo.dispose();

        const butterGeo = makeRoundedBox(0.022 * S, 0.010 * S, 0.020 * S, 0.003 * S, 1, 2.3);
        const butterMesh = makeMesh('ribs_corn_butter', butterGeo, matButter);
        butterMesh.position.set(cornX, L.paperTopY + L.rCorn * 1.84, cornZ);
        butterMesh.rotation.set(0.08, 0.55, -0.06);
        animGroup.add(butterMesh);
        butterGeo.dispose();

        // 5C. Fresh Lemon Wedge Seated Beside Ramekin
        const lemonPts = [
            [-0.032 * S, 0], [0.032 * S, 0], [0.024 * S, 0.020 * S],
            [0, 0.028 * S], [-0.024 * S, 0.020 * S]
        ];
        const lemonGeo = makeBeveledExtrude(lemonPts, 0.024 * S, 0.003 * S, { cornerRadius: 0.004 * S });
        const lemonMesh = markNamedPart(makeMesh('ribs_lemon_wedge', lemonGeo, matLemonRind));
        lemonMesh.position.set(ramX - 0.068 * S, L.paperTopY + 0.001 * S, ramZ + 0.038 * S);
        lemonMesh.rotation.set(0.18, -0.62, 0.12);
        animGroup.add(lemonMesh);
        lemonGeo.dispose();

        // 5D. Aromatic Rosemary Sprig Resting Across Rack Crown
        const sprigY = L.rackTopY + 0.004 * S;
        const sprigPts = [
            [L.rackXCenter - 0.062 * S, sprigY - 0.006 * S, L.rackZCenter - 0.018 * S],
            [L.rackXCenter - 0.012 * S, sprigY + 0.006 * S, L.rackZCenter + 0.004 * S],
            [L.rackXCenter + 0.048 * S, sprigY - 0.002 * S, L.rackZCenter + 0.016 * S]
        ];
        const stemGeo = makeTaperedTube(sprigPts, [0.0032 * S, 0.0026 * S, 0.0018 * S], 8, 6);
        animGroup.add(markNamedPart(makeMesh('ribs_rosemary_stem', stemGeo, matHerb)));
        stemGeo.dispose();

        const leafGeo = makeRoundedBox(0.016 * S, 0.0035 * S, 0.005 * S, 0.0012 * S, 1, 2.2);
        for (let li = 0; li < 6; li++) {
            const t = (li + 0.5) / 6;
            const side = li % 2 === 0 ? 1 : -1;
            const lx = L.rackXCenter + (-0.055 + t * 0.098) * S;
            const lz = L.rackZCenter + (-0.014 + t * 0.028) * S;
            const leaf = makeMesh(`ribs_rosemary_leaf_${li + 1}`, leafGeo, matHerb, false);
            leaf.position.set(lx, sprigY + 0.003 * S, lz + side * 0.008 * S);
            leaf.rotation.set(0.15 * side, side * 0.72 + (rand() - 0.5) * 0.25, 0.18);
            animGroup.add(leaf);
        }
        leafGeo.dispose();
    }

    // 6. Hardware Contracts: Socket & Analytical Physics Collider
    addSocket('pickup_center', animGroup, [0, L.rackTopY * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_ribs_platter', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}