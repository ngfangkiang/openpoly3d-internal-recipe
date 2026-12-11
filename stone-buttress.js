// Asset: stone_buttress | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m stepped medieval stone buttress with recessed flank alcoves, weathered dripstone caps, heraldic boss, and optional wrought-iron sconce.

export const meta = {
    id: 'stone_buttress',
    name: 'Stone Buttress',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'structural_buttress', 'tiling_wall'],
    sceneTags: ['dungeon', 'buttress', 'wall', 'stone', 'modular', 'medieval', 'castle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fortress_granite', options: ['fortress_granite', 'cathedral_limestone', 'mossy_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        buttressTiers: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'gargoyle_pinnacle', options: ['gargoyle_pinnacle', 'crenellated_cap', 'sloped_weathering'] },
        hasIronSconce: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Fortress Stepped Buttress', values: { colorway: 'fortress_granite', accentColor: '', wallHeight: 3.0, buttressTiers: 3, topTrimStyle: 'gargoyle_pinnacle', hasIronSconce: true, nightMode: false } },
        compact_min: { label: 'Low Sloped Buttress', values: { colorway: 'fortress_granite', accentColor: '', wallHeight: 2.6, buttressTiers: 2, topTrimStyle: 'sloped_weathering', hasIronSconce: false, nightMode: false } },
        grand_max: { label: 'Grand Cathedral Buttress', values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 3.6, buttressTiers: 4, topTrimStyle: 'gargoyle_pinnacle', hasIronSconce: true, nightMode: false } },
        night_or_state: { label: 'Lit Bastion Night', values: { colorway: 'fortress_granite', accentColor: '#FF9E2C', wallHeight: 3.2, buttressTiers: 3, topTrimStyle: 'crenellated_cap', hasIronSconce: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Battlement Buttress', values: { colorway: 'mossy_citadel', accentColor: '#3FB950', wallHeight: 3.4, buttressTiers: 3, topTrimStyle: 'crenellated_cap', hasIronSconce: false, nightMode: false } }
    },
    relatedAssets: ['dungeon_arch_wall', 'stone_wall_corner', 'iron_portcullis_gate', 'dungeon_torch_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fortress_granite', 'cathedral_limestone', 'mossy_citadel'], 'fortress_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.6, 3.0);
    const buttressTiers = clampInt(options.buttressTiers, 2, 4, 3);
    const topTrimStyle = pick(options.topTrimStyle, ['gargoyle_pinnacle', 'crenellated_cap', 'sloped_weathering'], 'gargoyle_pinnacle');
    const hasIronSconce = options.hasIronSconce !== undefined ? Boolean(options.hasIronSconce) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, buttressTiers, topTrimStyle, hasIronSconce, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fortress_granite: {
            stone: '#737B87', trim: '#535A66', moss: '#616A73',
            iron: '#363D47', brass: '#C99B48', glass: '#A7D8F0', flame: '#FF9E2C'
        },
        cathedral_limestone: {
            stone: '#C6B79E', trim: '#9B8A70', moss: '#8B816E',
            iron: '#3C4048', brass: '#D4A24C', glass: '#B5E0F5', flame: '#FFAE42'
        },
        mossy_citadel: {
            stone: '#66746A', trim: '#4A574E', moss: '#4E6B4A',
            iron: '#31383D', brass: '#B69550', glass: '#9AD4C8', flame: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fortress_granite;
    const flameHex = resolveHex(accentColor, pal.flame);
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
    const weath = roleProfile.weatheringPreset || 'subtle';

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.22,
        tiers: buttressTiers,
        pierBaseW: 0.78,
        pierTopW: 0.50,
        pierBaseD: 0.76,
        pierTopD: 0.28,
        plinthH: 0.52,
        alcoveW: 0.42,
        alcoveH: Math.min(1.52, (wallHeight - 0.66) * 0.62),
        alcoveD: 0.076,
        alcoveX: 0.69,
        bossRadius: 0.135
    });

    const matStone = makeMat('mat_buttress_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: weath, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_buttress_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, weathering: weath, aoYRange: [0, L.wallH]
    });
    const matMoss = makeMat('mat_buttress_moss', 'stone_mineral', {
        color: pal.moss, roughness: 0.91, metalness: 0.01, weathering: weath, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_buttress_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: weath
    });
    const matBrass = makeMat('mat_buttress_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_buttress_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matFlame = makeMat('mat_buttress_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_buttress_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim,
            primaryColor: pal.brass,
            accentColor: pal.stone,
            transparentBg: false
        });
    }, {
        size: 256, clipCircle: true, roughness: 0.64, metalness: 0.18, alphaTest: 0.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fortress_granite;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_buttress_stone) matByName.mat_buttress_stone.color.set(p.stone);
        if (matByName.mat_buttress_trim) matByName.mat_buttress_trim.color.set(p.trim);
        if (matByName.mat_buttress_moss) matByName.mat_buttress_moss.color.set(p.moss);
        if (matByName.mat_buttress_iron) matByName.mat_buttress_iron.color.set(p.iron);
        if (matByName.mat_buttress_brass) matByName.mat_buttress_brass.color.set(p.brass);
        if (matByName.mat_buttress_glass) matByName.mat_buttress_glass.color.set(p.glass);
        if (matByName.mat_buttress_flame) {
            matByName.mat_buttress_flame.color.set(f);
            setDayEmissive(matByName.mat_buttress_flame, f, 0.35);
            setNightEmissive(matByName.mat_buttress_flame, f, 1.65);
        }
    });

    const wallMeshes = [];
    const buttressMeshes = [];

    // 1. Seamless 2.000m 3-tier curtain wall (flatAxes: ['x'] for zero V-groove seam)
    const wallDado = markNamedPart(makeMesh(
        'wall_dado_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.05, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    wallDado.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(wallDado);
    wallMeshes.push(wallDado);

    const shaftH = L.wallH - L.dadoH - L.corniceH;
    const wallShaft = markNamedPart(makeMesh(
        'wall_curtain_shaft',
        makeRoundedBox(L.wallW, shaftH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    wallShaft.position.set(0, L.dadoH + shaftH * 0.5, 0);
    animGroup.add(wallShaft);
    wallMeshes.push(wallShaft);

    const wallCornice = markNamedPart(makeMesh(
        'wall_cornice_band',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.07, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    wallCornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(wallCornice);
    wallMeshes.push(wallCornice);

    // 2. Twin flanking recessed Gothic alcoves (+Z front, strictly inboard |x| <= 0.94m)
    const alcoveCenterY = L.dadoH + shaftH * 0.46;
    const alcoveGeo = makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, 0.055, 0.044, 0.008);
    const archHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.alcoveW * 0.54, 0],
        [L.alcoveW * 0.54, 0],
        [L.alcoveW * 0.36, 0.14],
        [0, 0.21],
        [-L.alcoveW * 0.36, 0.14]
    ], 0.09, 0.010, { axis: 'z', cornerRadius: 0.010 }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const alcove = markNamedPart(makeMesh(`wall_alcove_${tag}`, alcoveGeo, matTrim));
        alcove.position.set(sgn * L.alcoveX, alcoveCenterY, L.wallD * 0.5 + 0.032);
        animGroup.add(alcove);

        const hood = makeMesh(`wall_alcove_arch_${tag}`, archHoodGeo, matStone);
        hood.position.set(sgn * L.alcoveX, alcoveCenterY + L.alcoveH * 0.5 + 0.01, L.wallD * 0.5 + 0.038);
        animGroup.add(hood);
    }
    alcoveGeo.dispose();
    archHoodGeo.dispose();

    // 3. Back-3/4 architectural detail (-Z interior face: stringcourse, ribs, iron wall-tie plates)
    const backLedge = markNamedPart(makeMesh(
        'wall_back_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.11, 0.068, 0.010, 1, smooth)),
        matTrim
    ));
    backLedge.position.set(0, L.dadoH + shaftH * 0.54, -L.wallD * 0.5 - 0.022);
    animGroup.add(backLedge);

    const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, shaftH - 0.06, 0.064, 0.012, 1, smooth));
    const tiePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.08, -0.025], [0.08, -0.025], [0.08, 0.025], [-0.08, 0.025]
    ], 0.022, 0.005, { axis: 'z', cornerRadius: 0.006 }));
    const tieBoltGeo = new THREE.CylinderGeometry(0.022, 0.024, 0.034, 6);
    tieBoltGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rib = makeMesh(`wall_back_rib_${tag}`, backRibGeo, matTrim);
        rib.position.set(sgn * 0.54, L.dadoH + shaftH * 0.5, -L.wallD * 0.5 - 0.020);
        animGroup.add(rib);

        const plate = makeMesh(`back_tie_plate_${tag}`, tiePlateGeo, matIron);
        plate.position.set(sgn * 0.54, L.dadoH + shaftH * 0.72, -L.wallD * 0.5 - 0.056);
        plate.rotation.z = sgn * 0.42;
        animGroup.add(plate);

        const bolt = makeMesh(`back_tie_bolt_${tag}`, tieBoltGeo, matBrass);
        bolt.position.set(sgn * 0.54, L.dadoH + shaftH * 0.72, -L.wallD * 0.5 - 0.064);
        animGroup.add(bolt);
    }
    backRibGeo.dispose();
    tiePlateGeo.dispose();
    tieBoltGeo.dispose();

    // Subtle ashlar stone relief blocks on front & back (inboard of x = ±0.88m)
    const ashlarSpecs = [
        [-0.84, L.dadoH + 0.24, L.wallD * 0.5 + 0.004],
        [0.84, L.wallH - L.corniceH - 0.22, L.wallD * 0.5 + 0.004],
        [-0.80, L.dadoH + shaftH * 0.26, -L.wallD * 0.5 - 0.004],
        [0.18, L.dadoH + shaftH * 0.34, -L.wallD * 0.5 - 0.004]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.026, 0.008, 1, smooth);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const a = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, i % 2 === 0 ? matMoss : matTrim);
        a.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(a);
    }
    ashlarGeo.dispose();

    // 4. Hero Central Stepped Stone Buttress Pier (+Z projection)
    const zEmbedStart = L.wallD * 0.5 - 0.04;
    const plinthW = L.pierBaseW + 0.09;
    const plinthD = L.pierBaseD + 0.09;
    const buttressPlinth = markNamedPart(makeMesh(
        'buttress_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(plinthW, L.plinthH, plinthD, 0.020, { segments: 2, smoothness: smooth, taper: 0.90 })),
        matMoss
    ));
    buttressPlinth.position.set(0, L.plinthH * 0.5, zEmbedStart + plinthD * 0.5);
    animGroup.add(buttressPlinth);
    buttressMeshes.push(buttressPlinth);

    const pierTotalH = L.wallH - L.corniceH - L.plinthH + 0.02;
    const tierHeights = [];
    let weightSum = 0;
    for (let i = 0; i < L.tiers; i++) {
        const w = 1.18 - (i / Math.max(1, L.tiers - 1)) * 0.32;
        tierHeights.push(w);
        weightSum += w;
    }

    const tierMeta = [];
    let curY = L.plinthH;
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.14, 0.12, 0.010, 1, smooth));
    let quoinIdx = 1;

    for (let i = 0; i < L.tiers; i++) {
        const frac = L.tiers === 1 ? 0 : i / (L.tiers - 1);
        const h = (tierHeights[i] / weightSum) * pierTotalH;
        const tW = L.pierBaseW + (L.pierTopW - L.pierBaseW) * frac;
        const tD = L.pierBaseD + (L.pierTopD - L.pierBaseD) * frac;
        const zCenter = zEmbedStart + tD * 0.5;
        const frontZ = zEmbedStart + tD;

        const tierMesh = markNamedPart(makeMesh(
            `buttress_tier_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(tW, h, tD, 0.016, 2, smooth)),
            i % 2 === 0 ? matStone : matTrim
        ));
        tierMesh.position.set(0, curY + h * 0.5, zCenter);
        animGroup.add(tierMesh);
        buttressMeshes.push(tierMesh);

        // Sloped Gothic dripstone weathering cap on each tier setback
        const capW = tW + 0.056;
        const capD = tD + 0.044;
        const capH = 0.095;
        const capFrontH = 0.036;
        const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [capD, 0], [capD, capFrontH], [0, capH]
        ], capW, 0.008, { axis: 'x', cornerRadius: 0.008 }));
        const capMesh = markNamedPart(makeMesh(`buttress_cap_${i + 1}`, capGeo, matTrim));
        capMesh.position.set(0, curY + h - 0.006, zEmbedStart - 0.004);
        animGroup.add(capMesh);
        buttressMeshes.push(capMesh);
        capGeo.dispose();

        // Corner quoins on lower two tiers
        if (i < 2) {
            for (const sgn of [-1, 1]) {
                const q = makeMesh(`buttress_quoin_${quoinIdx++}`, quoinGeo, i === 0 ? matTrim : matMoss);
                q.position.set(sgn * (tW * 0.5 - 0.042), curY + h * (0.36 + (sgn > 0 ? 0.22 : 0)), frontZ - 0.046);
                animGroup.add(q);
            }
        }

        tierMeta.push({ yBot: curY, yTop: curY + h, h, tW, tD, zCenter, frontZ });
        curY += h;
    }
    quoinGeo.dispose();

    // 5. Heraldic Stone Boss & Medallion Decal on Upper-Mid Tier
    const crestTier = tierMeta[Math.min(1, tierMeta.length - 1)];
    const crestY = crestTier.yBot + crestTier.h * 0.54;
    const bossProfile = [
        [0, 0],
        [L.bossRadius + 0.022, 0],
        [L.bossRadius + 0.018, 0.018],
        [L.bossRadius, 0.034],
        [0, 0.034]
    ];
    const bossGeo = makeLatheProfile(bossProfile, 16);
    const crestBoss = markNamedPart(makeMesh('buttress_crest_boss', bossGeo, matTrim));
    crestBoss.rotation.x = Math.PI * 0.5;
    crestBoss.position.set(0, crestY, crestTier.frontZ - 0.006);
    animGroup.add(crestBoss);
    bossGeo.dispose();

    const bossRingGeo = new THREE.TorusGeometry(L.bossRadius + 0.006, 0.012, 8, 18);
    const crestRing = makeMesh('buttress_crest_ring', bossRingGeo, matBrass);
    crestRing.position.set(0, crestY, crestTier.frontZ + 0.024);
    animGroup.add(crestRing);
    bossRingGeo.dispose();

    const decalD = L.bossRadius * 1.72;
    mountSurfaceDecal('buttress_crest_decal', crestBoss, matCrestDecal, [decalD, decalD], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // 6. Cornice Corbels (top-down & front underside architectural rhythm)
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.09, 0.06], [0.09, 0.14], [0, 0.14]
    ], 0.11, 0.008, { axis: 'x', cornerRadius: 0.008 }));
    for (const cx of [-0.82, -0.44, 0.44, 0.82]) {
        const cb = makeMesh(`wall_corbel_${cx < 0 ? 'r' : 'l'}_${Math.round(Math.abs(cx) * 100)}`, corbelGeo, matTrim);
        cb.position.set(cx, L.wallH - L.corniceH - 0.135, L.wallD * 0.5 - 0.01);
        animGroup.add(cb);
    }
    corbelGeo.dispose();

    // 7. Top Trim Style (Structure Knob — distinct silhouettes, strictly within x in [-0.99, +0.99])
    const topTier = tierMeta[tierMeta.length - 1];
    const crownBaseY = L.wallH;

    if (topTrimStyle === 'gargoyle_pinnacle') {
        const pinBase = markNamedPart(makeMesh(
            'buttress_pinnacle_base',
            bakeConvexEdgeHighlight(makeRoundedBox(topTier.tW * 0.88, 0.24, topTier.tD + 0.14, 0.014, 2, smooth)),
            matTrim
        ));
        pinBase.position.set(0, crownBaseY + 0.10, zEmbedStart + (topTier.tD + 0.14) * 0.5 - 0.06);
        animGroup.add(pinBase);
        buttressMeshes.push(pinBase);

        const spireGeo = makeLatheProfile([
            [0, 0], [0.17, 0], [0.15, 0.06], [0.11, 0.34], [0.035, 0.64], [0, 0.72]
        ], 8);
        const spire = markNamedPart(makeMesh('buttress_pinnacle_spire', makeFaceted(spireGeo), matStone));
        spire.position.set(0, crownBaseY + 0.20, zEmbedStart + topTier.tD * 0.45);
        animGroup.add(spire);
        buttressMeshes.push(spire);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.022, 0], [0.042, 0.05], [0.018, 0.11], [0.008, 0.22], [0, 0.24]
        ], 8);
        const finial = makeMesh('buttress_pinnacle_finial', finialGeo, matIron);
        finial.position.set(0, crownBaseY + 0.88, zEmbedStart + topTier.tD * 0.45);
        animGroup.add(finial);
        finialGeo.dispose();

        const crocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.16, 0.08, 0.012, 1, smooth));
        for (const sx of [-1, 1]) {
            const cr = makeMesh(`pinnacle_crocket_${sx > 0 ? 'l' : 'r'}`, crocketGeo, matTrim);
            cr.position.set(sx * 0.17, crownBaseY + 0.27, zEmbedStart + topTier.tD * 0.45 + 0.08);
            animGroup.add(cr);
        }
        crocketGeo.dispose();

        const wingCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.60, 0.09, L.wallD + 0.09, 0.012, 1, smooth));
        for (const sgn of [-1, 1]) {
            const wc = makeMesh(`coping_wing_${sgn > 0 ? 'l' : 'r'}`, wingCapGeo, matStone);
            wc.position.set(sgn * 0.68, crownBaseY + 0.035, 0);
            animGroup.add(wc);
        }
        wingCapGeo.dispose();
    } else if (topTrimStyle === 'crenellated_cap') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.44, L.wallD + 0.04, 0.014, 2, smooth));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50, 0.08, L.wallD + 0.09, 0.012, 1, smooth));
        for (const [tag, mx] of [['r', -0.71], ['c', 0], ['l', 0.71]]) {
            const m = markNamedPart(makeMesh(`merlon_${tag}`, merlonGeo, matStone));
            m.position.set(mx, crownBaseY + 0.21, tag === 'c' ? 0.06 : 0);
            animGroup.add(m);

            const mc = makeMesh(`merlon_cap_${tag}`, merlonCapGeo, matTrim);
            mc.position.set(mx, crownBaseY + 0.45, tag === 'c' ? 0.06 : 0);
            animGroup.add(mc);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();

        const buttressCapBlock = markNamedPart(makeMesh(
            'buttress_machicolation_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(topTier.tW + 0.08, 0.20, topTier.tD + 0.06, 0.014, 2, smooth)),
            matTrim
        ));
        buttressCapBlock.position.set(0, crownBaseY + 0.09, zEmbedStart + topTier.tD * 0.5 + 0.02);
        animGroup.add(buttressCapBlock);
        buttressMeshes.push(buttressCapBlock);
    } else {
        const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-topTier.tW * 0.56, 0],
            [topTier.tW * 0.56, 0],
            [0, 0.28]
        ], topTier.tD + 0.08, 0.012, { axis: 'z', cornerRadius: 0.012 }));
        const gable = markNamedPart(makeMesh('buttress_gable_cap', gableGeo, matTrim));
        gable.position.set(0, crownBaseY - 0.01, zEmbedStart + topTier.tD * 0.5);
        animGroup.add(gable);
        buttressMeshes.push(gable);
        gableGeo.dispose();

        const wingSlopeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.64, 0.11, L.wallD + 0.08, 0.014, 1, smooth));
        for (const sgn of [-1, 1]) {
            const ws = makeMesh(`coping_wing_${sgn > 0 ? 'l' : 'r'}`, wingSlopeGeo, matTrim);
            ws.position.set(sgn * 0.65, crownBaseY + 0.045, 0);
            animGroup.add(ws);
        }
        wingSlopeGeo.dispose();
    }

    // 8. Optional Wrought-Iron Clamp Straps & Brazier Sconce Lantern (Structure Knob)
    const sconceTier = tierMeta[0];
    const sconceY = Math.min(L.wallH - 0.85, Math.max(1.55, sconceTier.yBot + sconceTier.h * 0.62));
    const frontMountZ = sconceTier.frontZ;

    if (hasIronSconce) {
        const rivetGeo = new THREE.SphereGeometry(0.018, 6, 6);
        for (let i = 0; i < Math.min(2, tierMeta.length); i++) {
            const tm = tierMeta[i];
            const bandY = tm.yBot + tm.h * 0.24;
            const band = markNamedPart(makeMesh(
                `iron_clamp_band_${i + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(tm.tW + 0.032, 0.064, tm.tD + 0.032, 0.008, 1, 2.8)),
                matIron
            ));
            band.position.set(0, bandY, tm.zCenter);
            animGroup.add(band);

            for (const sgn of [-1, 1]) {
                const rv = makeMesh(`iron_rivet_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
                rv.position.set(sgn * (tm.tW * 0.36), bandY, tm.frontZ + 0.018);
                animGroup.add(rv);
            }
        }
        rivetGeo.dispose();

        // Asymmetric wrought-iron mooring ring on left flank of lower buttress
        const ringMount = makeMesh('iron_ring_mount', makeRoundedBox(0.04, 0.10, 0.10, 0.010, 1, 2.6), matIron);
        ringMount.position.set(sconceTier.tW * 0.5 + 0.012, L.plinthH + 0.36, sconceTier.zCenter + 0.08);
        animGroup.add(ringMount);

        const mooringRingGeo = new THREE.TorusGeometry(0.068, 0.014, 6, 14);
        mooringRingGeo.rotateY(Math.PI * 0.5);
        const mooringRing = makeMesh('iron_mooring_ring', mooringRingGeo, matIron);
        mooringRing.position.set(sconceTier.tW * 0.5 + 0.036, L.plinthH + 0.30, sconceTier.zCenter + 0.08);
        animGroup.add(mooringRing);
        mooringRingGeo.dispose();

        // Front Lantern Sconce mounted on upper buttress tier
        const lampTier = tierMeta[tierMeta.length - 1];
        const lampY = lampTier.yBot + lampTier.h * 0.52;
        const lampBackZ = lampTier.frontZ;

        const backplate = markNamedPart(makeMesh(
            'sconce_backplate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.28, 0.032, 0.010, 1, 2.6)),
            matIron
        ));
        backplate.position.set(0, lampY, lampBackZ + 0.008);
        animGroup.add(backplate);

        makeStrutBetween('sconce_arm', [0, lampY - 0.02, lampBackZ + 0.01], [0, lampY + 0.04, lampBackZ + 0.19], [0.018, 0.016], matIron, {
            embed: 0.014, radialSeg: 8, parent: animGroup
        });
        makeStrutBetween('sconce_brace', [0, lampY - 0.11, lampBackZ + 0.01], [0, lampY + 0.01, lampBackZ + 0.13], [0.013, 0.013], matIron, {
            embed: 0.012, radialSeg: 6, parent: animGroup
        });

        const cageZ = lampBackZ + 0.21;
        const cageBot = makeMesh('sconce_cage_bot', makeLatheProfile([[0, 0], [0.088, 0], [0.098, 0.032], [0, 0.032]], 8), matIron);
        cageBot.position.set(0, lampY + 0.03, cageZ);
        animGroup.add(cageBot);

        const cageTop = makeMesh('sconce_cage_top', makeLatheProfile([[0, 0], [0.112, 0], [0.072, 0.065], [0.024, 0.105], [0, 0.12]], 8), matIron);
        cageTop.position.set(0, lampY + 0.25, cageZ);
        animGroup.add(cageTop);

        const lanternGlassGeo = makeLatheProfile([[0, 0], [0.072, 0], [0.080, 0.19], [0, 0.19]], 8);
        const lanternGlass = makeMesh('sconce_glass', lanternGlassGeo, matGlass, false);
        lanternGlass.position.set(0, lampY + 0.06, cageZ);
        animGroup.add(lanternGlass);
        lanternGlassGeo.dispose();

        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci + 0.5) * Math.PI * 0.5;
            const px = Math.cos(ang) * 0.084;
            const pz = cageZ + Math.sin(ang) * 0.084;
            makeStrutBetween(`sconce_cage_bar_${ci + 1}`, [px, lampY + 0.05, pz], [px * 1.06, lampY + 0.26, cageZ + Math.sin(ang) * 0.089], [0.008, 0.008], matIron, {
                embed: 0.010, radialSeg: 6, parent: animGroup
            });
        }

        const flameCore = markNamedPart(makeMesh('sconce_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.052, 0)), matFlame, false));
        flameCore.scale.set(0.85, 1.35, 0.85);
        flameCore.position.set(0, lampY + 0.155, cageZ);
        animGroup.add(flameCore);
    }

    // 9. Standard 2.0m Modular Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, sconceY, frontMountZ + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(wallMeshes, { name: 'col_curtain_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(buttressMeshes, { name: 'col_buttress_pier', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}