// Asset: farm_greenhouse_frame | Pack: farm | OpenPoly3D V1.0 Recipe
// 2x2m grid-locked miniature diorama greenhouse frame with gable/hoop/clerestory roofs,
// optional glazing, raised planter beds, seedlings, rain barrel, and night harvest lantern.

export const meta = {
    id: 'farm_greenhouse_frame',
    name: 'Farm Greenhouse Frame',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'farm_plot', 'night_windows', 'equippable_sockets'],
    sceneTags: ['farm', 'greenhouse', 'frame', 'garden', 'planter', 'architecture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_sage', options: ['cedar_sage', 'whitewash_mint', 'iron_terracotta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameWidth: { type: 'number', group: 'proportion', default: 1.64, min: 1.44, max: 1.76, step: 0.08 },
        frameHeight: { type: 'number', group: 'proportion', default: 1.88, min: 1.60, max: 2.16, step: 0.14 },
        roofStyle: { type: 'select', group: 'structure', default: 'gabled_frame', options: ['gabled_frame', 'arched_hoop', 'glazed_clerestory'] },
        hasGardenRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cedar Gable Frame',
            values: { colorway: 'cedar_sage', accentColor: '', frameWidth: 1.64, frameHeight: 1.88, roofStyle: 'gabled_frame', hasGardenRig: true, nightMode: false }
        },
        compact_min: {
            label: 'Bare Starter Frame',
            values: { colorway: 'whitewash_mint', accentColor: '', frameWidth: 1.44, frameHeight: 1.60, roofStyle: 'gabled_frame', hasGardenRig: false, nightMode: false }
        },
        grand_max: {
            label: 'Clerestory Conservatory',
            values: { colorway: 'iron_terracotta', accentColor: '', frameWidth: 1.76, frameHeight: 2.16, roofStyle: 'glazed_clerestory', hasGardenRig: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Greenhouse',
            values: { colorway: 'cedar_sage', accentColor: '#FF9E2C', frameWidth: 1.64, frameHeight: 1.88, roofStyle: 'glazed_clerestory', hasGardenRig: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Arched Hoop Tunnel',
            values: { colorway: 'whitewash_mint', accentColor: '#48E5B8', frameWidth: 1.68, frameHeight: 1.74, roofStyle: 'arched_hoop', hasGardenRig: true, nightMode: false }
        }
    },
    relatedAssets: ['farm_raised_planter_bed', 'farm_wooden_windmill', 'farm_harvest_cart', 'farm_tool_shed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_sage', 'whitewash_mint', 'iron_terracotta'], 'cedar_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameWidth = clamp(options.frameWidth, 1.44, 1.76, 1.64);
    const frameHeight = clamp(options.frameHeight, 1.60, 2.16, 1.88);
    const roofStyle = pick(options.roofStyle, ['gabled_frame', 'arched_hoop', 'glazed_clerestory'], 'gabled_frame');
    const hasGardenRig = options.hasGardenRig !== undefined ? Boolean(options.hasGardenRig) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, frameWidth, frameHeight, roofStyle, hasGardenRig, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_sage: { frame: '#5B7D60', wood: '#9A693E', woodDark: '#6A4424', stone: '#8B877E', soil: '#4E3A2B', foliage: '#54A646', fruit: '#E34E3C', metal: '#4B5560', brass: '#D4A24C', glass: '#9BD8F2', glow: '#FF9E2C' },
        whitewash_mint: { frame: '#DDE7DF', wood: '#A87D52', woodDark: '#755333', stone: '#989A96', soil: '#523E2F', foliage: '#4EA056', fruit: '#F29F3D', metal: '#5C6773', brass: '#C99B49', glass: '#A7E4F5', glow: '#FFB84D' },
        iron_terracotta: { frame: '#3C454F', wood: '#875734', woodDark: '#5B381E', stone: '#B0674B', soil: '#473426', foliage: '#4B963E', fruit: '#E8C547', metal: '#363E47', brass: '#D8A852', glass: '#8CCCEB', glow: '#FF9829' }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_sage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isHoop = roofStyle === 'arched_hoop';
    const isClerestory = roofStyle === 'glazed_clerestory';
    const plinthH = 0.14;
    const soilTopY = 0.152;
    const kneeH = 0.34;
    const kneeTopY = soilTopY + kneeH;
    const frameD = 1.70;
    const halfW = frameWidth * 0.5;
    const halfD = frameD * 0.5;
    const eaveY = isHoop ? (soilTopY + frameHeight * 0.54) : (soilTopY + frameHeight * 0.68);
    const ridgeY = soilTopY + frameHeight;
    const ridgeTopY = isClerestory ? (ridgeY + 0.18) : (ridgeY + 0.05);

    const L = strictLayout({
        plinthW: 2.0, plinthD: 2.0, plinthH,
        soilW: 1.84, soilD: 1.84, soilH: 0.12, soilTopY,
        frameW: frameWidth, frameD, halfW, halfD,
        frameH: frameHeight, kneeH, kneeTopY, kneeThick: 0.10,
        doorW: 0.62, eaveY, ridgeY, ridgeTopY,
        postW: 0.068, rRafter: 0.026, rPurlin: 0.018,
        bedW: Math.max(0.28, (frameWidth - 0.16 - 0.56) * 0.5),
        bedD: frameD - 0.30, bedH: 0.24
    });

    const matFrame = makeMat('mat_gh_frame', 'primary_surface', { color: pal.frame, roughness: 0.62, metalness: 0.06 });
    const matWood = makeMat('mat_gh_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matWoodDark = makeMat('mat_gh_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02 });
    const matStone = makeMat('mat_gh_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02 });
    const matSoil = makeMat('mat_gh_soil', 'stone_mineral', { color: pal.soil, roughness: 0.92, metalness: 0.0 });
    const matFoliage = makeMat('mat_gh_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.80, metalness: 0.02 });
    const matFruit = makeMat('mat_gh_fruit', 'secondary_trim', { color: pal.fruit, roughness: 0.44, metalness: 0.04 });
    const matMetal = makeMat('mat_gh_metal', 'metal_hardware', { color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_gh_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.88 });
    const matGlass = makeMat('mat_gh_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_gh_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueMat = makeCanvasDecal('mat_gh_crest_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.woodDark;
        ctx2d.beginPath();
        ctx2d.roundRect(16, 16, w - 32, h - 32, 36);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.foliage;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.78);
        ctx2d.quadraticCurveTo(w * 0.5, h * 0.44, w * 0.5, h * 0.26);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.foliage;
        for (const sgn of [-1, 1]) {
            ctx2d.save();
            ctx2d.translate(w * 0.5, h * 0.56);
            ctx2d.rotate(sgn * 0.55);
            ctx2d.beginPath();
            ctx2d.ellipse(sgn * 56, -12, 62, 26, sgn * -0.2, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.restore();
        }
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.24, 24, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BOTANICA', w * 0.5, h * 0.84, w - 88);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_sage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gh_frame) matByName.mat_gh_frame.color.set(p.frame);
        if (matByName.mat_gh_wood) matByName.mat_gh_wood.color.set(p.wood);
        if (matByName.mat_gh_wood_dark) matByName.mat_gh_wood_dark.color.set(p.woodDark);
        if (matByName.mat_gh_stone) matByName.mat_gh_stone.color.set(p.stone);
        if (matByName.mat_gh_soil) matByName.mat_gh_soil.color.set(p.soil);
        if (matByName.mat_gh_foliage) matByName.mat_gh_foliage.color.set(p.foliage);
        if (matByName.mat_gh_fruit) matByName.mat_gh_fruit.color.set(p.fruit);
        if (matByName.mat_gh_metal) matByName.mat_gh_metal.color.set(p.metal);
        if (matByName.mat_gh_brass) matByName.mat_gh_brass.color.set(p.brass);
        if (matByName.mat_gh_glass) matByName.mat_gh_glass.color.set(p.glass);
        if (matByName.mat_gh_lantern_glow) {
            matByName.mat_gh_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_gh_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_gh_lantern_glow, g, 1.55);
        }
    });

    // 1. Exact 2.000m x 2.000m Farm Plot Plinth & Soil Bed
    const plinth = markNamedPart(makeMesh('farm_plot_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036, 2, 2.4), matWoodDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const soilBed = markNamedPart(makeMesh('farm_soil_bed', makeRoundedBox(L.soilW, L.soilH, L.soilD, 0.03, 2, 2.5), matSoil));
    soilBed.position.set(0, L.soilTopY - L.soilH * 0.5, 0);
    animGroup.add(soilBed);

    // Central stepping-stone walkway
    const stepGeo = makeRoundedBox(0.36, 0.036, 0.26, 0.014, 2, 2.4);
    for (let si = 0; si < 4; si++) {
        const sz = L.halfD - 0.14 - si * 0.48;
        const stone = makeMesh(`walkway_stone_${si + 1}`, stepGeo, matStone);
        stone.position.set((rand() - 0.5) * 0.03, L.soilTopY + 0.008, sz);
        stone.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.10, (rand() - 0.5) * 0.04);
        animGroup.add(stone);
    }
    stepGeo.dispose();

    // 2. Masonry Knee Walls & Overhanging Stone Copings (Zero Z-Fighting)
    const sideKneeGeo = makeRoundedBox(L.kneeThick, L.kneeH + 0.02, L.frameD, 0.022, 2, 2.45);
    const sideCopingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kneeThick + 0.028, 0.044, L.frameD + 0.03, 0.012, 2, 2.5));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const kw = markNamedPart(makeMesh(`knee_wall_${tag}`, sideKneeGeo, matStone));
        kw.position.set(sx * L.halfW, L.soilTopY + L.kneeH * 0.5 - 0.01, 0);
        const cap = makeMesh(`knee_coping_${tag}`, sideCopingGeo, matStone);
        cap.position.set(sx * L.halfW, L.kneeTopY + 0.014, 0);
        animGroup.add(kw, cap);
    }
    sideKneeGeo.dispose();
    sideCopingGeo.dispose();

    const backSpanW = L.frameW - L.kneeThick - 0.01;
    const backKnee = markNamedPart(makeMesh('knee_wall_back', makeRoundedBox(backSpanW, L.kneeH + 0.02, L.kneeThick - 0.012, 0.02, 2, 2.45), matStone));
    backKnee.position.set(0, L.soilTopY + L.kneeH * 0.5 - 0.01, -L.halfD);
    const backCoping = makeMesh('knee_coping_back', bakeConvexEdgeHighlight(makeRoundedBox(backSpanW + 0.012, 0.040, L.kneeThick + 0.018, 0.012, 2, 2.5)), matStone);
    backCoping.position.set(0, L.kneeTopY + 0.012, -L.halfD);
    animGroup.add(backKnee, backCoping);

    const wingW = Math.max(0.22, (L.frameW - L.doorW - L.kneeThick) * 0.5);
    const wingGeo = makeRoundedBox(wingW, L.kneeH + 0.02, L.kneeThick - 0.012, 0.02, 2, 2.45);
    const wingCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(wingW + 0.016, 0.040, L.kneeThick + 0.018, 0.012, 2, 2.5));
    for (const sx of [-1, 1]) {
        const wx = sx * (L.doorW * 0.5 + wingW * 0.5);
        const ww = makeMesh(`knee_wall_front_${sx > 0 ? 'l' : 'r'}`, wingGeo, matStone);
        ww.position.set(wx, L.soilTopY + L.kneeH * 0.5 - 0.01, L.halfD);
        const wc = makeMesh(`knee_coping_front_${sx > 0 ? 'l' : 'r'}`, wingCapGeo, matStone);
        wc.position.set(wx, L.kneeTopY + 0.012, L.halfD);
        animGroup.add(ww, wc);
    }
    wingGeo.dispose();
    wingCapGeo.dispose();

    const thresholdSill = makeMesh('door_threshold_sill', makeRoundedBox(L.doorW + 0.04, 0.046, 0.14, 0.014, 2, 2.5), matWoodDark);
    thresholdSill.position.set(0, L.soilTopY + 0.016, L.halfD);
    animGroup.add(thresholdSill);

    // 3. Structural Greenhouse Frame (Posts, Eaves, Gable / Hoop / Clerestory Roof)
    const bayZs = [-L.halfD, -L.halfD * 0.333, L.halfD * 0.333, L.halfD];
    const postBotY = L.kneeTopY + 0.01;
    const postH = L.eaveY - postBotY;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH + 0.04, L.postW, 0.014, 1, 2.5));
    const shoeGeo = makeRoundedBox(L.postW + 0.024, 0.056, L.postW + 0.024, 0.01, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (let bi = 0; bi < bayZs.length; bi++) {
            const bz = bayZs[bi];
            const p = makeMesh(`frame_post_${sx > 0 ? 'l' : 'r'}_${bi + 1}`, postGeo, matFrame);
            p.position.set(sx * L.halfW, postBotY + postH * 0.5, bz);
            const shoe = makeMesh(`post_shoe_${sx > 0 ? 'l' : 'r'}_${bi + 1}`, shoeGeo, matMetal);
            shoe.position.set(sx * L.halfW, L.kneeTopY + 0.036, bz);
            animGroup.add(p, shoe);
        }
    }
    postGeo.dispose();
    shoeGeo.dispose();

    // Eave top plates
    const eaveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016, 0.072, L.frameD + 0.08, 0.014, 2, 2.5));
    for (const sx of [-1, 1]) {
        const eave = markNamedPart(makeMesh(`eave_beam_${sx > 0 ? 'l' : 'r'}`, eaveGeo, matFrame));
        eave.position.set(sx * L.halfW, L.eaveY, 0);
        animGroup.add(eave);
    }
    eaveGeo.dispose();

    // Side-wall horizontal transom rails + optional side glazing
    const sideTransomY = postBotY + postH * 0.50;
    const transomGeo = makeRoundedBox(0.044, 0.044, L.frameD - 0.02, 0.01, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tr = makeMesh(`side_transom_${sx > 0 ? 'l' : 'r'}`, transomGeo, matFrame);
        tr.position.set(sx * L.halfW, sideTransomY, 0);
        animGroup.add(tr);
    }
    transomGeo.dispose();

    // Front Door Jambs, Overhead Header & Crest Plaque
    const doorH = L.eaveY - L.soilTopY;
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074, doorH + 0.04, 0.078, 0.014, 1, 2.5));
    for (const sx of [-1, 1]) {
        const jb = markNamedPart(makeMesh(`door_jamb_${sx > 0 ? 'l' : 'r'}`, jambGeo, matFrame));
        jb.position.set(sx * (L.doorW * 0.5), L.soilTopY + doorH * 0.5, L.halfD);
        animGroup.add(jb);
    }
    jambGeo.dispose();

    const frontHeader = markNamedPart(makeMesh('front_entry_header', bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.08, 0.086, 0.092, 0.016, 2, 2.5)), matFrame));
    frontHeader.position.set(0, L.eaveY, L.halfD);
    animGroup.add(frontHeader);

    const plaqueMesh = markNamedPart(makeMesh('front_gable_plaque', makeRoundedBox(0.46, 0.20, 0.036, 0.01, 2, 2.5), matWoodDark));
    plaqueMesh.position.set(0, L.eaveY + 0.14, L.halfD + 0.028);
    animGroup.add(plaqueMesh);
    mountSurfaceDecal('greenhouse_crest_decal', plaqueMesh, plaqueMat, [0.42, 0.17], { face: '+z', surfaceOffset: 0.005, parent: animGroup });

    // Back Wall Framing & Recessed Ventilation Louver
    const backHeader = makeMesh('back_eave_header', bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.06, 0.080, 0.084, 0.014, 2, 2.5)), matFrame);
    backHeader.position.set(0, L.eaveY, -L.halfD);
    animGroup.add(backHeader);

    const backMullionGeo = makeRoundedBox(0.056, postH + 0.02, 0.056, 0.012, 1, 2.5);
    for (const sx of [-1, 1]) {
        const bm = makeMesh(`back_mullion_${sx > 0 ? 'l' : 'r'}`, backMullionGeo, matFrame);
        bm.position.set(sx * (L.halfW * 0.38), postBotY + postH * 0.5, -L.halfD);
        animGroup.add(bm);
    }
    backMullionGeo.dispose();

    const backVent = markNamedPart(makeMesh('back_louver_vent', makeRecessedPanel(0.46, 0.42, 0.09, 0.055, 0.045, 0.012, { face: '-z' }), matWood));
    backVent.position.set(0, postBotY + postH * 0.54, -L.halfD - 0.01);
    animGroup.add(backVent);
    const louverGeo = makeRoundedBox(0.32, 0.026, 0.044, 0.006, 1, 2.5);
    for (let li = 0; li < 4; li++) {
        const lv = makeMesh(`back_louver_slat_${li + 1}`, louverGeo, matFrame);
        lv.position.set(0, postBotY + postH * 0.54 - 0.11 + li * 0.074, -L.halfD - 0.028);
        lv.rotation.x = -0.35;
        animGroup.add(lv);
    }
    louverGeo.dispose();

    // Diagonal Corner Knee Braces (Front & Back)
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const zPos = sz * L.halfD;
            makeStrutBetween(
                `corner_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * L.halfW, L.eaveY - 0.28, zPos],
                [sx * (L.halfW - 0.24), L.eaveY, zPos],
                0.020, matWood, { parent: animGroup, embed: 0.02 }
            );
        }
    }

    // 4. Roof Variants (Gabled Frame | Arched Hoop Tunnel | Glazed Clerestory)
    const pitchH = L.ridgeY - L.eaveY;
    const slopeLen = Math.hypot(L.halfW, pitchH);
    const slopeAng = Math.atan2(pitchH, L.halfW);

    if (isHoop) {
        for (let bi = 0; bi < bayZs.length; bi++) {
            const bz = bayZs[bi];
            const pts = [];
            for (let k = 0; k <= 12; k++) {
                const a = Math.PI * (k / 12);
                const ax = Math.cos(a) * L.halfW;
                const ay = L.eaveY + Math.sin(a) * pitchH;
                pts.push([ax, ay, bz]);
            }
            const hoopGeo = makeTaperedTube(pts, L.rRafter * 1.15, 16, 8, { profile: 'round', capEnds: true });
            const hoop = markNamedPart(makeMesh(`hoop_arch_rib_${bi + 1}`, hoopGeo, matFrame));
            animGroup.add(hoop);
        }
        const purlinAngles = [0.22 * Math.PI, 0.38 * Math.PI, 0.5 * Math.PI, 0.62 * Math.PI, 0.78 * Math.PI];
        for (let pi = 0; pi < purlinAngles.length; pi++) {
            const a = purlinAngles[pi];
            const px = Math.cos(a) * (L.halfW - 0.018);
            const py = L.eaveY + Math.sin(a) * (pitchH - 0.018);
            makeStrutBetween(`hoop_purlin_${pi + 1}`, [px, py, -L.halfD - 0.03], [px, py, L.halfD + 0.03], L.rPurlin, matMetal, { parent: animGroup, embed: 0.015 });
        }
        // End-wall vertical hoop struts
        for (const sz of [-1, 1]) {
            for (const sx of [-1, 1]) {
                const ux = sx * (L.doorW * 0.5);
                const topY = L.eaveY + Math.sqrt(Math.max(0.02, 1 - (ux / L.halfW) ** 2)) * pitchH;
                makeStrutBetween(`hoop_end_strut_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [ux, L.eaveY, sz * L.halfD], [ux, topY, sz * L.halfD], 0.020, matFrame, { parent: animGroup, embed: 0.02 });
            }
        }
    } else {
        // Gable Ridge Beam (or Clerestory Split Monitor)
        const ridgeBeam = markNamedPart(makeMesh('roof_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.084, L.frameD + 0.10, 0.016, 2, 2.5)), matFrame));
        ridgeBeam.position.set(0, L.ridgeY, 0);
        animGroup.add(ridgeBeam);

        for (let bi = 0; bi < bayZs.length; bi++) {
            const bz = bayZs[bi];
            for (const sx of [-1, 1]) {
                makeStrutBetween(
                    `roof_rafter_${sx > 0 ? 'l' : 'r'}_${bi + 1}`,
                    [sx * (L.halfW + 0.04), L.eaveY - 0.01, bz],
                    [0, L.ridgeY, bz],
                    L.rRafter, matFrame, { parent: animGroup, embed: 0.022 }
                );
            }
            if (bi === 1 || bi === 2) {
                const tieY = L.eaveY + pitchH * 0.44;
                const tieHalfW = L.halfW * (1 - 0.44) - 0.01;
                makeStrutBetween(`roof_collar_tie_${bi}`, [-tieHalfW, tieY, bz], [tieHalfW, tieY, bz], 0.020, matWood, { parent: animGroup, embed: 0.02 });
            }
        }

        // Longitudinal roof purlins (2 per slope)
        for (const sx of [-1, 1]) {
            for (const frac of [0.36, 0.72]) {
                const px = sx * L.halfW * (1 - frac);
                const py = L.eaveY + pitchH * frac - 0.016;
                makeStrutBetween(
                    `roof_purlin_${sx > 0 ? 'l' : 'r'}_${frac > 0.5 ? 'hi' : 'lo'}`,
                    [px, py, -L.halfD - 0.04],
                    [px, py, L.halfD + 0.04],
                    L.rPurlin, matWood, { parent: animGroup, embed: 0.015 }
                );
            }
        }

        // Gable king-posts (front & back)
        for (const sz of [-1, 1]) {
            makeStrutBetween(`gable_king_post_${sz > 0 ? 'f' : 'b'}`, [0, L.eaveY, sz * L.halfD], [0, L.ridgeY, sz * L.halfD], 0.024, matFrame, { parent: animGroup, embed: 0.02 });
        }

        // Clerestory Monitor Vent
        if (isClerestory) {
            const monD = L.frameD * 0.68;
            const monW = 0.34;
            const monH = 0.16;
            const monPostGeo = makeRoundedBox(0.036, monH, 0.036, 0.008, 1, 2.5);
            for (const sx of [-1, 1]) {
                for (const sz of [-1, 1]) {
                    const mp = makeMesh(`clerestory_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, monPostGeo, matFrame);
                    mp.position.set(sx * (monW * 0.44), L.ridgeY + monH * 0.45, sz * (monD * 0.46));
                    animGroup.add(mp);
                }
            }
            monPostGeo.dispose();

            const monCap = markNamedPart(makeMesh('clerestory_ridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(monW + 0.10, 0.042, monD + 0.08, 0.012, 2, 2.5)), matFrame));
            monCap.position.set(0, L.ridgeY + monH + 0.01, 0);
            animGroup.add(monCap);

            const ventFlapGeo = makeRoundedBox(0.14, 0.022, monD - 0.04, 0.006, 1, 2.5);
            for (const sx of [-1, 1]) {
                const vf = makeMesh(`clerestory_vent_flap_${sx > 0 ? 'l' : 'r'}`, ventFlapGeo, matGlass, false);
                vf.position.set(sx * (monW * 0.48), L.ridgeY + monH * 0.58, 0);
                vf.rotation.z = sx * -0.45;
                animGroup.add(vf);
            }
            ventFlapGeo.dispose();
        }

        // Translucent Glass Panels (Full on Clerestory, Side + Upper Skylight on Gabled Frame)
        const sideGlassGeo = makeRoundedBox(0.016, postH - 0.08, L.frameD - 0.08, 0.004, 1, 2.5);
        for (const sx of [-1, 1]) {
            const sg = makeMesh(`side_wall_glass_${sx > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
            sg.position.set(sx * L.halfW, postBotY + postH * 0.5, 0);
            animGroup.add(sg);
        }
        sideGlassGeo.dispose();

        const roofPaneD = isClerestory ? (L.frameD - 0.06) : (L.frameD * 0.64);
        const roofPaneZ = isClerestory ? 0 : (-L.frameD * 0.15);
        const roofPaneGeo = makeRoundedBox(slopeLen - 0.06, 0.016, roofPaneD, 0.004, 1, 2.5);
        for (const sx of [-1, 1]) {
            const rp = makeMesh(`roof_glass_pane_${sx > 0 ? 'l' : 'r'}`, roofPaneGeo, matGlass, false);
            rp.position.set(sx * (L.halfW * 0.5), L.eaveY + pitchH * 0.5 + 0.018, roofPaneZ);
            rp.rotation.z = sx * -slopeAng;
            animGroup.add(rp);
        }
        roofPaneGeo.dispose();
    }

    // 5. Interior Raised Planter Beds, Seedlings, Rain Barrel, Watering Can & Harvest Lantern
    if (hasGardenRig) {
        const bedGeo = makeRoundedBox(L.bedW, L.bedH, L.bedD, 0.02, 2, 2.45);
        const bedSoilGeo = makeRoundedBox(L.bedW - 0.06, L.bedH * 0.42, L.bedD - 0.06, 0.016, 2, 2.5);
        const leafGeo = makeSmoothBlob(0.115, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.10 });
        const fruitGeo = makeSmoothBlob(0.036, { wSeg: 8, hSeg: 6, amp: 0.08 });

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const bx = sx * (L.halfW - L.kneeThick * 0.5 - L.bedW * 0.5 - 0.04);
            const bed = markNamedPart(makeMesh(`planter_bed_${tag}`, bedGeo, matWood));
            bed.position.set(bx, L.soilTopY + L.bedH * 0.5 - 0.01, -0.02);
            const bSoil = makeMesh(`planter_soil_${tag}`, bedSoilGeo, matSoil);
            bSoil.position.set(bx, L.soilTopY + L.bedH - 0.036, -0.02);
            animGroup.add(bed, bSoil);

            const plantCount = 3;
            for (let pi = 0; pi < plantCount; pi++) {
                if (sx < 0 && pi === 0) continue; // reserve rear-left bay corner for rain barrel
                const pz = -L.bedD * 0.34 + pi * (L.bedD * 0.34);
                const tuft = makeMesh(`crop_tuft_${tag}_${pi + 1}`, leafGeo, matFoliage);
                tuft.position.set(bx + (rand() - 0.5) * 0.04, L.soilTopY + L.bedH + 0.055, pz);
                tuft.rotation.y = rand() * Math.PI * 2;
                animGroup.add(tuft);
                const fruit = makeMesh(`crop_fruit_${tag}_${pi + 1}`, fruitGeo, matFruit);
                fruit.position.set(bx + sx * 0.045, L.soilTopY + L.bedH + 0.09, pz + 0.03);
                animGroup.add(fruit);
            }
        }
        bedGeo.dispose();
        bedSoilGeo.dispose();
        leafGeo.dispose();
        fruitGeo.dispose();

        // Asymmetric Rear-Left Wooden Rain Barrel (clamped safely inside plot)
        const rBarrel = 0.145;
        const barrelX = -(L.halfW - L.kneeThick * 0.5 - L.bedW * 0.5 - 0.04);
        const barrelZ = -L.bedD * 0.34;
        const barrelPts = [
            [0, 0], [rBarrel * 0.86, 0], [rBarrel, 0.14], [rBarrel * 1.04, 0.24],
            [rBarrel, 0.34], [rBarrel * 0.88, 0.44], [0, 0.44]
        ];
        const barrelMesh = markNamedPart(makeMesh('rain_barrel_body', makeLatheProfile(barrelPts, 14), matWoodDark));
        barrelMesh.position.set(barrelX, L.soilTopY + L.bedH - 0.02, barrelZ);
        animGroup.add(barrelMesh);

        for (const [hi, hy] of [[1, 0.12], [2, 0.32]]) {
            const hoop = makeMesh(`rain_barrel_hoop_${hi}`, makeRoundedBox(rBarrel * 2.14, 0.026, rBarrel * 2.14, 0.01, 2, 2.0), matMetal);
            hoop.position.set(barrelX, L.soilTopY + L.bedH - 0.02 + hy, barrelZ);
            animGroup.add(hoop);
        }

        // Galvanized Watering Can on Front-Right Coping Ledge
        const canX = L.halfW - 0.01;
        const canY = L.kneeTopY + 0.032;
        const canZ = L.halfD - 0.24;
        const canPts = [[0, 0], [0.082, 0], [0.088, 0.15], [0.068, 0.18], [0, 0.18]];
        const canBody = markNamedPart(makeMesh('watering_can_body', makeLatheProfile(canPts, 12), matMetal));
        canBody.position.set(canX, canY, canZ);
        animGroup.add(canBody);
        makeStrutBetween('watering_can_spout', [canX, canY + 0.06, canZ + 0.05], [canX, canY + 0.18, canZ + 0.17], [0.018, 0.012], matMetal, { parent: animGroup, embed: 0.015 });
        const roseHead = makeMesh('watering_can_rose', makeLatheProfile([[0, 0], [0.028, 0.01], [0.032, 0.032], [0, 0.034]], 10), matBrass);
        roseHead.position.set(canX, canY + 0.18, canZ + 0.17);
        roseHead.rotation.x = 0.85;
        animGroup.add(roseHead);

        // Front-Left Hanging Brass Harvest Lantern (Localized Night Emissive Focal)
        const lanX = -(L.doorW * 0.5 + 0.16);
        const lanBracketY = L.eaveY - 0.04;
        const lanZ = L.halfD + 0.04;
        makeStrutBetween('lantern_bracket_arm', [lanX, lanBracketY, L.halfD - 0.02], [lanX, lanBracketY, lanZ + 0.10], 0.014, matMetal, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('lantern_chain', [lanX, lanBracketY, lanZ + 0.09], [lanX, lanBracketY - 0.11, lanZ + 0.09], 0.008, matMetal, { parent: animGroup, embed: 0.012 });

        const lanCap = makeMesh('harvest_lantern_cap', makeLatheProfile([[0, 0], [0.075, 0], [0.048, 0.055], [0, 0.07]], 10), matBrass);
        lanCap.position.set(lanX, lanBracketY - 0.15, lanZ + 0.09);
        const lanCore = markNamedPart(makeMesh('harvest_lantern_core', makeRoundedBox(0.088, 0.125, 0.088, 0.02, 2, 2.2), matGlow, false));
        lanCore.position.set(lanX, lanBracketY - 0.21, lanZ + 0.09);
        const lanBase = makeMesh('harvest_lantern_base', makeRoundedBox(0.105, 0.028, 0.105, 0.008, 1, 2.5), matBrass);
        lanBase.position.set(lanX, lanBracketY - 0.28, lanZ + 0.09);
        animGroup.add(lanCap, lanCore, lanBase);

        // Localized interior ridge grow-lamp strip
        const growBar = makeMesh('interior_grow_lamp_bar', makeRoundedBox(0.052, 0.032, L.frameD * 0.44, 0.01, 1, 2.5), matGlow, false);
        growBar.position.set(0, L.ridgeY - 0.07, 0);
        animGroup.add(growBar);
    }

    // 6. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.soilTopY + 0.02, L.halfD + 0.08], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.ridgeTopY + 0.04, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.soilTopY + 0.02, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_farm_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_greenhouse_frame', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}