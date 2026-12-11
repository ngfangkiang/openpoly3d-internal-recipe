// Asset: arena_broken_arch | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Blueprint: Asymmetric collapsed Greco-Roman colosseum archway on stepped sand plinth with engaged fluted columns,
// stepped voussoir ring, keystone relief, optional bronze braziers & legion banner, and fallen rubble + vinyl ivy.

export const meta = {
    id: 'arena_broken_arch',
    name: 'Arena Broken Arch',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'passable_archway', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['arena', 'arch', 'ruin', 'colosseum', 'greco_roman', 'gladiator', 'stone', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_gold', options: ['travertine_gold', 'basalt_imperial', 'sandstone_sun'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.8, step: 0.3 },
        hasBraziersAndBanner: { type: 'boolean', group: 'structure', default: true },
        hasRubbleAndVines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Travertine Arena Arch', values: { colorway: 'travertine_gold', accentColor: '', archSpan: 3.2, hasBraziersAndBanner: true, hasRubbleAndVines: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sand Ruin', values: { colorway: 'sandstone_sun', accentColor: '', archSpan: 2.6, hasBraziersAndBanner: false, hasRubbleAndVines: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Basalt Colosseum', values: { colorway: 'basalt_imperial', accentColor: '', archSpan: 3.8, hasBraziersAndBanner: true, hasRubbleAndVines: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Night Arena', values: { colorway: 'basalt_imperial', accentColor: '#FF9E2C', archSpan: 3.2, hasBraziersAndBanner: true, hasRubbleAndVines: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Travertine Span', values: { colorway: 'travertine_gold', accentColor: '#D4A24C', archSpan: 3.5, hasBraziersAndBanner: false, hasRubbleAndVines: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gladiator_weapon_rack', 'arena_wooden_barricade', 'roman_eagle_banner', 'colosseum_marble_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_gold', 'basalt_imperial', 'sandstone_sun'], 'travertine_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 2.6, 3.8, 3.2);
    const hasBraziersAndBanner = options.hasBraziersAndBanner !== undefined ? Boolean(options.hasBraziersAndBanner) : true;
    const hasRubbleAndVines = options.hasRubbleAndVines !== undefined ? Boolean(options.hasRubbleAndVines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, hasBraziersAndBanner, hasRubbleAndVines, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        travertine_gold: { stone: '#DDD2BE', stoneDark: '#9B9283', sand: '#CFA272', bronze: '#C99746', banner: '#B8323E', moss: '#528F46', glow: '#FF9E2C' },
        basalt_imperial: { stone: '#757B86', stoneDark: '#4D525C', sand: '#BA9D72', bronze: '#D4A24C', banner: '#6C367C', moss: '#457848', glow: '#FF8A2B' },
        sandstone_sun: { stone: '#E0C496', stoneDark: '#AE8B5D', sand: '#D7B57E', bronze: '#B87A4B', banner: '#2E5E9E', moss: '#688D4C', glow: '#FFA938' }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rArch = (archSpan * 0.5 + 0.16) * S;
    const pierW = 1.06 * S;
    const pierD = 1.18 * S;
    const pierH = 2.68 * S;
    const plinthH = 0.24 * S;
    const sandH = 0.05 * S;
    const pierCenterX = (archSpan * 0.5 + pierW * 0.5) * S;

    const L = strictLayout({
        S,
        archSpan: archSpan * S,
        rArch,
        plinthW: (archSpan + 2.95) * S,
        plinthH,
        plinthD: 3.25 * S,
        sandW: (archSpan + 2.55) * S,
        sandH,
        sandD: 2.85 * S,
        sandTopY: plinthH + sandH - 0.02 * S,
        pierW,
        pierD,
        pierH,
        pierCenterX,
        impostH: 0.24 * S,
        impostY: plinthH + sandH - 0.02 * S + pierH,
        atticH: 0.92 * S,
        rCol: 0.22 * S,
        rBrazier: 0.24 * S,
        hasBraziersAndBanner,
        hasRubbleAndVines
    });

    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneDark = makeMat('mat_arch_stone_dark', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matSand = makeMat('mat_arch_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.92, metalness: 0.0, microKind: 'stone'
    });
    const matBronze = makeMat('mat_arch_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_arch_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.85
    });
    const matBanner = makeMat('mat_arch_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMoss = makeMat('mat_arch_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matEmber = makeMat('mat_arch_ember', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_stone_dark) matByName.mat_arch_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_arch_sand) matByName.mat_arch_sand.color.set(p.sand);
        if (matByName.mat_arch_bronze) matByName.mat_arch_bronze.color.set(p.bronze);
        if (matByName.mat_arch_banner) matByName.mat_arch_banner.color.set(p.banner);
        if (matByName.mat_arch_moss) matByName.mat_arch_moss.color.set(p.moss);
        if (matByName.mat_arch_ember) {
            matByName.mat_arch_ember.color.set(g);
            setDayEmissive(matByName.mat_arch_ember, g, 0.26);
            setNightEmissive(matByName.mat_arch_ember, g, 1.55);
        }
    });

    // --- 1. Stepped Plinth & Arena Sand Floor ---
    const plinth = markNamedPart(makeMesh('arena_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const sandBed = markNamedPart(makeMesh('arena_sand_bed', makeRoundedBox(L.sandW, L.sandH, L.sandD, 0.025 * S, 2, 2.5), matSand));
    sandBed.position.set(0, L.plinthH + L.sandH * 0.5 - 0.02 * S, 0);
    animGroup.add(sandBed);

    const flagstoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.06 * S, 0.64 * S, 0.02 * S, 2, 2.45));
    for (const [fi, fx, fz, ry] of [
        [1, -0.42 * S, 0.04 * S, 0.04],
        [2, 0.46 * S, -0.06 * S, -0.05],
        [3, 0.02 * S, 0.66 * S, 0.03]
    ]) {
        const fs = makeMesh(`arena_flagstone_${fi}`, flagstoneGeo, matStone);
        fs.position.set(fx, L.sandTopY + 0.014 * S, fz);
        fs.rotation.set((rand() - 0.5) * 0.03, ry, (rand() - 0.5) * 0.03);
        animGroup.add(fs);
    }
    flagstoneGeo.dispose();

    // --- 2. Shared Engaged Fluted Column Geometry (Watertight Lathe) ---
    const colH = L.pierH - 0.36 * S;
    const colSeg = lodSeg(12, 8);
    const colGeo = makeLatheProfile([
        [0, 0], [L.rCol * 1.24, 0], [L.rCol * 1.24, 0.10 * S], [L.rCol * 1.06, 0.16 * S],
        [L.rCol * 0.96, 0.22 * S], [L.rCol * 0.88, colH - 0.18 * S],
        [L.rCol * 1.02, colH - 0.10 * S], [L.rCol * 1.26, colH - 0.02 * S], [0, colH]
    ], colSeg, null, 28);
    const abacusGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCol * 2.55, 0.12 * S, L.rCol * 2.55, 0.025 * S, 2, 2.5));

    // --- 3. Intact Left Pier (+X) & Attic Entablature ---
    const leftPierMeshes = [];
    const lPlinth = makeMesh('pier_l_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.28 * S, 0.28 * S, L.pierD + 0.28 * S, 0.045 * S, 2, 2.45)), matStoneDark);
    lPlinth.position.set(L.pierCenterX, L.sandTopY + 0.12 * S, 0);
    animGroup.add(lPlinth);
    leftPierMeshes.push(lPlinth);

    const lMolding = makeMesh('pier_l_molding', makeRoundedBox(L.pierW + 0.14 * S, 0.12 * S, L.pierD + 0.14 * S, 0.03 * S, 2, 2.45), matStone);
    lMolding.position.set(L.pierCenterX, L.sandTopY + 0.30 * S, 0);
    animGroup.add(lMolding);
    leftPierMeshes.push(lMolding);

    const lShaftH = L.pierH - 0.34 * S;
    const lShaft = markNamedPart(makeMesh('pier_l_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, lShaftH, L.pierD, 0.05 * S, 2, 2.45, 0.95)), matStone));
    lShaft.position.set(L.pierCenterX, L.sandTopY + 0.34 * S + lShaftH * 0.5, 0);
    animGroup.add(lShaft);
    leftPierMeshes.push(lShaft);

    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const col = makeMesh(`col_l_${tag}`, colGeo, matStone);
        col.position.set(L.pierCenterX, L.sandTopY + 0.34 * S, sz * (L.pierD * 0.46));
        const cap = makeMesh(`col_l_cap_${tag}`, abacusGeo, matStoneDark);
        cap.position.set(L.pierCenterX, L.sandTopY + 0.34 * S + colH + 0.04 * S, sz * (L.pierD * 0.46));
        animGroup.add(col, cap);
        leftPierMeshes.push(col, cap);
    }

    const lImpost = markNamedPart(makeMesh('pier_l_impost', bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.24 * S, L.impostH, L.pierD + 0.26 * S, 0.04 * S, 2, 2.5)), matStoneDark));
    lImpost.position.set(L.pierCenterX, L.impostY + L.impostH * 0.5 - 0.02 * S, 0);
    animGroup.add(lImpost);
    leftPierMeshes.push(lImpost);

    const lNiche = makeMesh('pier_l_outer_niche', makeRecessedPanel(0.18 * S, 1.05 * S, 0.64 * S, 0.09 * S, 0.11 * S, 0.02 * S, { upAxis: '+x' }), matStoneDark);
    lNiche.position.set(L.pierCenterX + L.pierW * 0.5 + 0.02 * S, L.sandTopY + L.pierH * 0.52, 0);
    animGroup.add(lNiche);
    leftPierMeshes.push(lNiche);

    // Attic block crowning left pier up past arch crown
    const atticBotY = L.impostY + L.impostH - 0.04 * S;
    const atticSpanX = L.pierW + L.rArch * 0.68;
    const atticCenterX = L.pierCenterX + L.pierW * 0.5 - atticSpanX * 0.5;
    const atticTopH = L.rArch + 0.44 * S;
    const lAttic = markNamedPart(makeMesh('attic_l_block', bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.04 * S, atticTopH, L.pierD - 0.04 * S, 0.05 * S, 2, 2.45)), matStone));
    lAttic.position.set(L.pierCenterX, atticBotY + atticTopH * 0.5, 0);
    animGroup.add(lAttic);
    leftPierMeshes.push(lAttic);

    const lCornice = markNamedPart(makeMesh('attic_l_cornice', bakeConvexEdgeHighlight(makeRoundedBox(atticSpanX + 0.18 * S, 0.24 * S, L.pierD + 0.28 * S, 0.045 * S, 2, 2.45)), matStoneDark));
    lCornice.position.set(atticCenterX + 0.06 * S, atticBotY + atticTopH + 0.08 * S, 0);
    animGroup.add(lCornice);
    leftPierMeshes.push(lCornice);

    // Spandrel wall infill between left pier and arch curve
    const lSpandrel = makeMesh('attic_l_spandrel', makeRoundedBox(L.rArch * 0.52, L.rArch * 0.46, L.pierD - 0.18 * S, 0.04 * S, 2, 2.45), matStone);
    lSpandrel.position.set(L.pierCenterX - L.pierW * 0.5 - L.rArch * 0.18, atticBotY + L.rArch * 0.72, 0);
    animGroup.add(lSpandrel);
    leftPierMeshes.push(lSpandrel);

    const fracGeoA = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.30 * S, { wSeg: 8, hSeg: 6, amp: 0.24, scaleX: 0.9, scaleY: 1.1, scaleZ: 1.4, seed: 19 })));
    const lFrac1 = makeMesh('attic_l_fracture_1', fracGeoA, matStone);
    lFrac1.position.set(atticCenterX - atticSpanX * 0.46, atticBotY + atticTopH + 0.06 * S, 0.06 * S);
    lFrac1.rotation.set(0.12, 0.22, -0.32);
    animGroup.add(lFrac1);
    fracGeoA.dispose();

    // --- 4. Fractured Right Pier (-X) ---
    const rightPierMeshes = [];
    const rPlinth = makeMesh('pier_r_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.28 * S, 0.28 * S, L.pierD + 0.28 * S, 0.045 * S, 2, 2.45)), matStoneDark);
    rPlinth.position.set(-L.pierCenterX, L.sandTopY + 0.12 * S, 0);
    animGroup.add(rPlinth);
    rightPierMeshes.push(rPlinth);

    const rMolding = makeMesh('pier_r_molding', makeRoundedBox(L.pierW + 0.14 * S, 0.12 * S, L.pierD + 0.14 * S, 0.03 * S, 2, 2.45), matStone);
    rMolding.position.set(-L.pierCenterX, L.sandTopY + 0.30 * S, 0);
    animGroup.add(rMolding);
    rightPierMeshes.push(rMolding);

    const rShaftH = L.pierH - 0.38 * S;
    const rShaft = markNamedPart(makeMesh('pier_r_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, rShaftH, L.pierD, 0.05 * S, 2, 2.45, 0.95)), matStone));
    rShaft.position.set(-L.pierCenterX, L.sandTopY + 0.34 * S + rShaftH * 0.5, 0);
    animGroup.add(rShaft);
    rightPierMeshes.push(rShaft);

    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const col = makeMesh(`col_r_${tag}`, colGeo, matStone);
        col.position.set(-L.pierCenterX, L.sandTopY + 0.34 * S, sz * (L.pierD * 0.46));
        const cap = makeMesh(`col_r_cap_${tag}`, abacusGeo, matStoneDark);
        cap.position.set(-L.pierCenterX, L.sandTopY + 0.34 * S + colH + 0.04 * S, sz * (L.pierD * 0.46));
        animGroup.add(col, cap);
        rightPierMeshes.push(col, cap);
    }
    colGeo.dispose();
    abacusGeo.dispose();

    const rImpost = markNamedPart(makeMesh('pier_r_impost', bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.22 * S, L.impostH, L.pierD + 0.24 * S, 0.04 * S, 2, 2.5)), matStoneDark));
    rImpost.position.set(-L.pierCenterX, L.impostY + L.impostH * 0.5 - 0.05 * S, 0);
    rImpost.rotation.z = 0.025;
    animGroup.add(rImpost);
    rightPierMeshes.push(rImpost);

    const stumpGeo1 = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.46 * S, { wSeg: 8, hSeg: 7, amp: 0.22, scaleX: 1.05, scaleY: 0.78, scaleZ: 1.08, seed: 31 })));
    const rStump1 = makeMesh('pier_r_stump_1', stumpGeo1, matStone);
    rStump1.position.set(-L.pierCenterX - 0.12 * S, L.impostY + L.impostH + 0.18 * S, 0.05 * S);
    rStump1.rotation.set(0.08, 0.14, 0.16);
    const rStump2 = makeMesh('pier_r_stump_2', stumpGeo1, matStoneDark);
    rStump2.position.set(-L.pierCenterX + 0.18 * S, L.impostY + L.impostH + 0.08 * S, -0.14 * S);
    rStump2.scale.set(0.72, 0.65, 0.78);
    rStump2.rotation.set(-0.12, 0.42, -0.18);
    animGroup.add(rStump1, rStump2);
    rightPierMeshes.push(rStump1, rStump2);
    stumpGeo1.dispose();

    // --- 5. Broken Semicircular Voussoir Arch Ring & Keystone ---
    const archCenterY = L.impostY + L.impostH - 0.04 * S;
    const archRingMeshes = [];
    const voussoirW = 0.44 * S;
    const voussoirH = 0.48 * S;
    const voussoirD = L.pierD - 0.08 * S;
    const vGeo = bakeConvexEdgeHighlight(makeRoundedBox(voussoirW, voussoirH, voussoirD, 0.04 * S, 2, 2.45));

    // Surviving left-to-past-crown voussoirs (angles 10 deg to 118 deg) + broken right stub (156 deg to 172 deg)
    const archAnglesDeg = [10, 26, 42, 58, 74, 106, 120, 158, 172];
    for (let i = 0; i < archAnglesDeg.length; i++) {
        const deg = archAnglesDeg[i];
        const rad = (deg * Math.PI) / 180;
        const isAlt = i % 2 === 1;
        const vMesh = makeMesh(`arch_voussoir_${i + 1}`, vGeo, isAlt ? matStoneDark : matStone);
        const rOff = isAlt ? 0.016 * S : 0;
        vMesh.position.set(Math.cos(rad) * (L.rArch + rOff), archCenterY + Math.sin(rad) * (L.rArch + rOff), 0);
        vMesh.rotation.set((rand() - 0.5) * 0.03, 0, rad - Math.PI * 0.5 + (deg === 120 ? 0.07 : 0));
        vMesh.scale.set(1.0, 1.0, isAlt ? 1.03 : 0.98);
        animGroup.add(vMesh);
        archRingMeshes.push(vMesh);
    }
    vGeo.dispose();

    const keystone = markNamedPart(makeMesh('arch_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.68 * S, L.pierD + 0.14 * S, 0.045 * S, 2, 2.45, 1.14)), matStoneDark));
    keystone.position.set(0, archCenterY + L.rArch + 0.05 * S, 0);
    animGroup.add(keystone);
    archRingMeshes.push(keystone);

    // Bronze laurel crest decal on keystone front face
    const crestMat = makeCanvasDecal('mat_arena_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.stoneDark, primaryColor: pal.bronze, accentColor: pal.banner });
        ctx2d.strokeStyle = '#F5DF9D';
        ctx2d.lineWidth = w * 0.035;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(w * 0.16)}px serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARENA', w * 0.5, h * 0.52, w * 0.62);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.24, clipCircle: true });
    mountSurfaceDecal('keystone_bronze_medallion', keystone, crestMat, [0.40 * S, 0.40 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // --- 6. Structure Knob 1: Twin Bronze Braziers & Asymmetric Legion Banner ---
    if (L.hasBraziersAndBanner) {
        const bSeg = lodSeg(14, 10);
        const bowlGeo = makeLatheProfile([
            [0, 0], [L.rBrazier * 0.85, 0], [L.rBrazier * 0.72, 0.12 * S], [L.rBrazier * 0.44, 0.26 * S],
            [L.rBrazier * 0.48, 0.56 * S], [L.rBrazier * 1.05, 0.74 * S], [L.rBrazier * 1.14, 0.86 * S],
            [L.rBrazier * 0.92, 0.88 * S], [L.rBrazier * 0.76, 0.78 * S], [0, 0.74 * S]
        ], bSeg, null, 28);
        const emberGeo = makeSmoothBlob(L.rBrazier * 0.78, { wSeg: 10, hSeg: 7, amp: 0.14, scaleX: 1.0, scaleY: 0.52, scaleZ: 1.0, seed: 47 });
        const brazierZ = Math.min(L.plinthD * 0.5 - L.rBrazier - 0.26 * S, 1.04 * S);
        const brazierXMax = L.plinthW * 0.5 - L.rBrazier - 0.22 * S;
        const brazierX = Math.min(L.pierCenterX, brazierXMax);

        for (const [bi, sx] of [[1, 1], [2, -1]]) {
            const bx = sx * brazierX;
            const ped = makeMesh(`brazier_pedestal_${bi}`, bakeConvexEdgeHighlight(makeRoundedBox(L.rBrazier * 2.2, 0.18 * S, L.rBrazier * 2.2, 0.03 * S, 2, 2.5)), matStoneDark);
            ped.position.set(bx, L.sandTopY + 0.08 * S, brazierZ);
            const bowl = markNamedPart(makeMesh(`brazier_bowl_${bi}`, bowlGeo, matBronze));
            bowl.position.set(bx, L.sandTopY + 0.15 * S, brazierZ);
            const ember = makeMesh(`brazier_ember_${bi}`, emberGeo, matEmber, false);
            ember.position.set(bx, L.sandTopY + 0.15 * S + 0.80 * S, brazierZ);
            animGroup.add(ped, bowl, ember);
        }
        bowlGeo.dispose();
        emberGeo.dispose();

        // Asymmetric hanging legion banner on intact left pier (+X front face)
        const barY = L.sandTopY + L.pierH * 0.80;
        const barZ = L.pierD * 0.5 + 0.28 * S;
        const barHalfW = 0.44 * S;
        makeStrutBetween('banner_crossbar', [L.pierCenterX - barHalfW, barY, barZ], [L.pierCenterX + barHalfW, barY, barZ], 0.028 * S, matBronze, { parent: animGroup, embed: 0.02 * S });
        for (const sx of [-1, 1]) {
            makeStrutBetween(`banner_bracket_${sx > 0 ? 'l' : 'r'}`, [L.pierCenterX + sx * 0.26 * S, barY, L.pierD * 0.46], [L.pierCenterX + sx * 0.26 * S, barY, barZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        }
        const bannerGeo = makeSubdividedSheet(0.68 * S, 1.32 * S, 0.03 * S, {
            segX: 8, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.78, curveZ: 0.04 * S, pleatAmp: 0.022 * S, pleatCount: 3, centered: false
        });
        const bannerMesh = markNamedPart(makeMesh('arena_legion_banner', bannerGeo, matBanner));
        bannerMesh.position.set(L.pierCenterX, barY - 0.02 * S, barZ + 0.01 * S);
        animGroup.add(bannerMesh);

        const bannerEmblemMat = makeCanvasDecal('mat_banner_emblem', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.banner, primaryColor: '#F2C96B', accentColor: '#FFF6E5', transparentBg: true });
        }, { width: 512, height: 512, roughness: 0.55, metalness: 0.14 });
        mountSurfaceDecal('banner_emblem_decal', bannerMesh, bannerEmblemMat, [0.46 * S, 0.46 * S], {
            face: '+z', offsetUV: [0, 0.14 * S], surfaceOffset: 0.028 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    // --- 7. Structure Knob 2: Fallen Arch Rubble & Climbing Vinyl Ivy ---
    if (L.hasRubbleAndVines) {
        const rClampX = L.plinthW * 0.5 - 0.48 * S;
        const rClampZ = L.plinthD * 0.5 - 0.48 * S;
        const rubBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.42 * S, 0.62 * S, 0.04 * S, 2, 2.4));

        const rub1 = markNamedPart(makeMesh('rubble_voussoir_1', rubBlockGeo, matStone));
        rub1.position.set(-Math.min(L.pierCenterX - 0.56 * S, rClampX), L.sandTopY + 0.16 * S, -Math.min(0.68 * S, rClampZ));
        rub1.rotation.set(0.18, 0.46, -0.24);
        const rub2 = makeMesh('rubble_voussoir_2', rubBlockGeo, matStoneDark);
        rub2.position.set(-Math.min(L.pierCenterX - 0.16 * S, rClampX), L.sandTopY + 0.14 * S, -Math.min(0.92 * S, rClampZ));
        rub2.scale.set(0.84, 0.78, 0.82);
        rub2.rotation.set(-0.22, -0.35, 0.18);
        animGroup.add(rub1, rub2);
        rubBlockGeo.dispose();

        // Toppled column drum lying horizontally on right-front sand
        const rDrum = 0.24 * S;
        const drumLen = 0.68 * S;
        const drumGeo = makeLatheProfile([
            [0, -drumLen * 0.5], [rDrum, -drumLen * 0.5], [rDrum * 0.96, 0], [rDrum, drumLen * 0.5], [0, drumLen * 0.5]
        ], lodSeg(12, 8), null, 28);
        const drumMesh = markNamedPart(makeMesh('rubble_col_drum', drumGeo, matStone));
        drumMesh.position.set(-Math.min(L.pierCenterX - 0.62 * S, rClampX), L.sandTopY + rDrum * 0.82, Math.min(0.72 * S, rClampZ));
        drumMesh.rotation.set(0, 0.52, Math.PI * 0.5);
        animGroup.add(drumMesh);
        drumGeo.dispose();

        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.22, scaleX: 1.2, scaleY: 0.75, scaleZ: 1.0, seed: 73 })));
        for (const [ri, rx, rz, sc] of [
            [1, -(L.pierCenterX - 0.95 * S), -0.42 * S, 0.88],
            [2, -(L.pierCenterX + 0.22 * S), 0.76 * S, 0.76],
            [3, L.pierCenterX - 0.66 * S, -0.86 * S, 0.82]
        ]) {
            const rk = makeMesh(`rubble_chunk_${ri}`, rockGeo, ri % 2 === 0 ? matStoneDark : matStone);
            rk.position.set(clamp(rx, -rClampX, rClampX, rx), L.sandTopY + 0.11 * S * sc, clamp(rz, -rClampZ, rClampZ, rz));
            rk.scale.setScalar(sc);
            rk.rotation.set(0.1 * ri, 0.7 * ri, -0.08 * ri);
            animGroup.add(rk);
        }
        rockGeo.dispose();

        // Plump vinyl moss/ivy clusters clinging to fractured stonework & plinth edges
        const ivyGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.28, scaleY: 0.78, scaleZ: 1.12, seed: 91 });
        for (const [mi, mx, my, mz, sx, sy, sz] of [
            [1, -L.pierCenterX - 0.24 * S, L.impostY + L.impostH + 0.26 * S, 0.22 * S, 1.05, 0.92, 1.0],
            [2, -L.pierCenterX + 0.18 * S, L.impostY + L.impostH + 0.12 * S, -0.26 * S, 0.82, 0.75, 0.86],
            [3, atticCenterX - atticSpanX * 0.40, atticBotY + atticTopH + 0.18 * S, 0.18 * S, 0.90, 0.72, 0.92],
            [4, -Math.min(L.pierCenterX + 0.26 * S, rClampX), L.sandTopY + 0.16 * S, -Math.min(0.66 * S, rClampZ), 1.15, 0.82, 1.05],
            [5, Math.min(L.pierCenterX + 0.34 * S, rClampX), L.sandTopY + 0.16 * S, -Math.min(0.76 * S, rClampZ), 0.96, 0.78, 0.94]
        ]) {
            const ivy = makeMesh(`arena_ivy_cluster_${mi}`, ivyGeo, matMoss);
            ivy.position.set(mx, my, mz);
            ivy.scale.set(sx, sy, sz);
            ivy.rotation.y = mi * 0.85;
            animGroup.add(ivy);
        }
        ivyGeo.dispose();
    }

    // --- 8. Standard Sockets & Passable Physics Colliders ---
    addSocket('front_entry', animGroup, [0, L.sandTopY, L.plinthD * 0.5 - 0.25 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.pierCenterX, atticBotY + atticTopH + 0.20 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.pierCenterX, L.sandTopY + L.pierH * 0.56, L.pierD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['shield', 'prop_small'] });

    addAutoCollider([plinth, sandBed], { name: 'col_arena_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(leftPierMeshes, { name: 'col_pier_left', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rightPierMeshes, { name: 'col_pier_right', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(archRingMeshes, { name: 'col_arch_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}