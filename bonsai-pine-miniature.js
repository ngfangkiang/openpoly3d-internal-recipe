// Asset: bonsai_pine_miniature | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Japanese miniature pine bonsai in a glazed ceramic tray pot on a lacquered display stand.
// Includes gnarled S-curve trunk, surface nebari roots, layered cloud-puff foliage pads, and optional stone lantern.

export const meta = {
    id: 'bonsai_pine_miniature',
    name: 'Bonsai Pine Miniature',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['tabletop_diorama', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['bonsai', 'pine', 'miniature', 'japan', 'zen', 'nature', 'pot', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_celadon', options: ['cobalt_celadon', 'vermilion_lacquer', 'obsidian_zen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopyTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        trunkHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.28, max: 0.46, step: 0.06 },
        hasStoneLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Celadon Zen Pine', values: { colorway: 'cobalt_celadon', accentColor: '', canopyTiers: 3, trunkHeight: 0.34, hasStoneLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Shohin Minimalist', values: { colorway: 'obsidian_zen', accentColor: '', canopyTiers: 2, trunkHeight: 0.28, hasStoneLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Vermilion', values: { colorway: 'vermilion_lacquer', accentColor: '', canopyTiers: 4, trunkHeight: 0.46, hasStoneLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Garden Night', values: { colorway: 'cobalt_celadon', accentColor: '#FF9E2C', canopyTiers: 3, trunkHeight: 0.40, hasStoneLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wind-Swept Obsidian', values: { colorway: 'obsidian_zen', accentColor: '#48E5FF', canopyTiers: 4, trunkHeight: 0.40, hasStoneLantern: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['feudal_stone_lantern', 'zen_sand_garden_tray', 'japanese_tea_ceremony_set', 'shoji_folding_screen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
        makeLatheProfile, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_celadon', 'vermilion_lacquer', 'obsidian_zen'], 'cobalt_celadon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopyTiers = clampInt(options.canopyTiers, 2, 4, 3);
    const trunkHeight = clamp(options.trunkHeight, 0.28, 0.46, 0.34);
    const hasStoneLantern = options.hasStoneLantern !== undefined ? Boolean(options.hasStoneLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, canopyTiers, trunkHeight, hasStoneLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cobalt_celadon: {
            pot: '#36657A', potTrim: '#264A5B', stand: '#4E2F1E', bark: '#7A5334',
            jinWood: '#CFC2AD', pineDark: '#2A6B3E', pineTip: '#4B8E52', moss: '#58A346',
            soil: '#4B392C', stone: '#808790', brass: '#D4A24C', glow: '#FF9E2C'
        },
        vermilion_lacquer: {
            pot: '#A63A32', potTrim: '#782620', stand: '#3A2622', bark: '#6E4726',
            jinWood: '#D4C7B2', pineDark: '#295E3A', pineTip: '#5C8D44', moss: '#649B42',
            soil: '#483529', stone: '#7C8086', brass: '#DFAD52', glow: '#FFB347'
        },
        obsidian_zen: {
            pot: '#3B424C', potTrim: '#282D34', stand: '#7A4E2F', bark: '#6B5242',
            jinWood: '#C9BFA9', pineDark: '#265E4D', pineTip: '#498A70', moss: '#4E8F50',
            soil: '#40342C', stone: '#878E96', brass: '#CFA050', glow: '#48E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cobalt_celadon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const standFootH = 0.028 * S;
    const standSlabH = 0.026 * S;
    const standTopY = standFootH - 0.004 * S + standSlabH;
    const potFootH = 0.022 * S;
    const potBaseY = standTopY - 0.004 * S + potFootH;
    const potH = 0.115 * S;
    const potTopY = potBaseY - 0.006 * S + potH;
    const soilTopY = potTopY - 0.004 * S;

    const L = strictLayout({
        S,
        canopyTiers,
        hasStoneLantern,
        standW: 0.48 * S,
        standD: 0.34 * S,
        standFootH,
        standSlabH,
        standTopY,
        potW: 0.36 * S,
        potH,
        potD: 0.25 * S,
        potFootH,
        potBaseY,
        potTopY,
        soilTopY,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.036 * S,
        rLanternBase: 0.030 * S
    });

    const matStand = makeMat('mat_bonsai_stand', 'wood_natural', {
        color: pal.stand, roughness: 0.36, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.24, microKind: 'wood'
    });
    const matPot = makeMat('mat_bonsai_pot', 'primary_surface', {
        color: pal.pot, roughness: 0.22, metalness: 0.06, clearcoat: 0.55, clearcoatRoughness: 0.16, weathering: roleProfile.weatheringPreset
    });
    const matPotTrim = makeMat('mat_bonsai_pot_trim', 'secondary_trim', {
        color: pal.potTrim, roughness: 0.28, metalness: 0.08, clearcoat: 0.42
    });
    const matBrass = makeMat('mat_bonsai_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSoil = makeMat('mat_bonsai_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02
    });
    const matMoss = makeMat('mat_bonsai_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matBark = makeMat('mat_bonsai_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark'
    });
    const matJin = makeMat('mat_bonsai_jin', 'wood_natural', {
        color: pal.jinWood, roughness: 0.82, metalness: 0.02, microKind: 'wood'
    });
    const matPineDark = makeMat('mat_pine_foliage', 'primary_surface', {
        color: pal.pineDark, roughness: 0.78, metalness: 0.02
    });
    const matPineTip = makeMat('mat_pine_tips', 'cloth_accent', {
        color: pal.pineTip, roughness: 0.72, metalness: 0.02
    });
    const matStone = makeMat('mat_zen_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02
    });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_celadon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bonsai_stand) matByName.mat_bonsai_stand.color.set(p.stand);
        if (matByName.mat_bonsai_pot) matByName.mat_bonsai_pot.color.set(p.pot);
        if (matByName.mat_bonsai_pot_trim) matByName.mat_bonsai_pot_trim.color.set(p.potTrim);
        if (matByName.mat_bonsai_bark) matByName.mat_bonsai_bark.color.set(p.bark);
        if (matByName.mat_bonsai_jin) matByName.mat_bonsai_jin.color.set(p.jinWood);
        if (matByName.mat_pine_foliage) matByName.mat_pine_foliage.color.set(p.pineDark);
        if (matByName.mat_pine_tips) matByName.mat_pine_tips.color.set(p.pineTip);
        if (matByName.mat_bonsai_moss) matByName.mat_bonsai_moss.color.set(p.moss);
        if (matByName.mat_zen_stone) matByName.mat_zen_stone.color.set(p.stone);
        if (matByName.mat_bonsai_brass) matByName.mat_bonsai_brass.color.set(p.brass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // ---- 1. Lacquered Wooden Display Stand (Kaita Plinth) ----
    const baseParts = [];
    const standTop = markNamedPart(makeMesh(
        'display_stand_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standSlabH, L.standD, 0.008 * S, 2, 2.45, 0.96)),
        matStand
    ));
    standTop.position.set(0, L.standTopY - L.standSlabH * 0.5, 0);
    animGroup.add(standTop);
    baseParts.push(standTop);

    const standApron = makeMesh(
        'display_stand_apron',
        makeRoundedBox(L.standW - 0.044 * S, 0.016 * S, L.standD - 0.044 * S, 0.005 * S, 2, 2.4),
        matStand
    );
    standApron.position.set(0, L.standFootH - 0.008 * S, 0);
    animGroup.add(standApron);
    baseParts.push(standApron);

    const standFootGeo = makeRoundedBox(0.048 * S, L.standFootH, 0.048 * S, 0.008 * S, 2, 2.5, 0.88);
    const footOffX = L.standW * 0.5 - 0.042 * S;
    const footOffZ = L.standD * 0.5 - 0.042 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const sf = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, standFootGeo, matStand);
            sf.position.set(sx * footOffX, L.standFootH * 0.5, sz * footOffZ);
            animGroup.add(sf);
            baseParts.push(sf);
        }
    }
    standFootGeo.dispose();

    const brassInlay = makeMesh(
        'stand_brass_inlay',
        makeRoundedBox(L.standW - 0.022 * S, 0.006 * S, L.standD - 0.022 * S, 0.003 * S, 1, 2.5),
        matBrass
    );
    brassInlay.position.set(0, L.standTopY - 0.002 * S, 0);
    animGroup.add(brassInlay);

    // ---- 2. Glazed Ceramic Bonsai Pot ----
    const potFootGeo = makeRoundedBox(0.042 * S, L.potFootH, 0.036 * S, 0.008 * S, 2, 2.5, 0.90);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pf = makeMesh(`pot_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, potFootGeo, matPotTrim);
            pf.position.set(sx * (L.potW * 0.37), L.standTopY - 0.004 * S + L.potFootH * 0.5, sz * (L.potD * 0.35));
            animGroup.add(pf);
            baseParts.push(pf);
        }
    }
    potFootGeo.dispose();

    const potBody = markNamedPart(makeMesh(
        'bonsai_ceramic_pot',
        bakeConvexEdgeHighlight(makeRoundedBox(L.potW, L.potH, L.potD, 0.026 * S, 2, 2.55, 1.12)),
        matPot
    ));
    potBody.position.set(0, L.potBaseY - 0.006 * S + L.potH * 0.5, 0);
    animGroup.add(potBody);
    baseParts.push(potBody);

    const potRimW = L.potW * 1.12 + 0.028 * S;
    const potRimD = L.potD * 1.12 + 0.028 * S;
    const potRim = markNamedPart(makeMesh(
        'bonsai_pot_rim',
        bakeConvexEdgeHighlight(makeRoundedBox(potRimW, 0.026 * S, potRimD, 0.011 * S, 2, 2.55)),
        matPotTrim
    ));
    potRim.position.set(0, L.potTopY - 0.005 * S, 0);
    animGroup.add(potRim);
    baseParts.push(potRim);

    const potBaseBand = makeMesh(
        'bonsai_pot_base_band',
        makeRoundedBox(L.potW + 0.014 * S, 0.018 * S, L.potD + 0.014 * S, 0.007 * S, 2, 2.5),
        matPotTrim
    );
    potBaseBand.position.set(0, L.potBaseY + 0.005 * S, 0);
    animGroup.add(potBaseBand);

    const brassPinGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pin = makeMesh(`pot_corner_clasp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, brassPinGeo, matBrass);
            pin.position.set(sx * (potRimW * 0.5 - 0.010 * S), L.potTopY - 0.005 * S, sz * (potRimD * 0.5 - 0.010 * S));
            animGroup.add(pin);
        }
    }
    brassPinGeo.dispose();

    const potWallSlopeZ = Math.atan2(L.potD * 0.5 * 0.12, L.potH);
    const potMidHalfD = L.potD * 0.5 * 1.06;
    const plaqueY = L.potBaseY - 0.006 * S + L.potH * 0.48;

    const frontPlaque = markNamedPart(makeMesh(
        'pot_front_medallion_plaque',
        makeRoundedBox(0.088 * S, 0.068 * S, 0.014 * S, 0.005 * S, 2, 2.5),
        matPotTrim
    ));
    frontPlaque.position.set(0, plaqueY, potMidHalfD + 0.004 * S);
    frontPlaque.rotation.x = -potWallSlopeZ;
    animGroup.add(frontPlaque);

    const backPlaque = makeMesh(
        'pot_back_seal_plaque',
        makeRoundedBox(0.062 * S, 0.056 * S, 0.014 * S, 0.004 * S, 2, 2.5),
        matPotTrim
    );
    backPlaque.position.set(0, plaqueY, -(potMidHalfD + 0.004 * S));
    backPlaque.rotation.x = potWallSlopeZ;
    animGroup.add(backPlaque);

    const motifDecalMat = makeCanvasDecal('mat_pot_wadang_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.potTrim, primaryColor: pal.brass, accentColor: '#FFF6E5'
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });

    mountSurfaceDecal('pot_front_crest_decal', frontPlaque, motifDecalMat, [0.056 * S, 0.056 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('pot_back_seal_decal', backPlaque, motifDecalMat, [0.044 * S, 0.044 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 3. Soil Bed, Velvety Moss Mound & Zen Accent Stones ----
    const soilW = L.potW * 1.03;
    const soilD = L.potD * 1.03;
    const soilBed = makeMesh(
        'bonsai_soil_bed',
        makeRoundedBox(soilW, 0.022 * S, soilD, 0.008 * S, 2, 2.4),
        matSoil
    );
    soilBed.position.set(0, L.soilTopY - 0.008 * S, 0);
    animGroup.add(soilBed);

    const mossMain = markNamedPart(makeMesh(
        'bonsai_moss_mound',
        makeSmoothBlob(0.112 * S, { wSeg: 14, hSeg: 10, amp: 0.08, scaleX: 1.42, scaleY: 0.34, scaleZ: 0.96, seed: 101 }),
        matMoss
    ));
    mossMain.position.set(-0.020 * S, L.soilTopY + 0.004 * S, -0.004 * S);
    animGroup.add(mossMain);

    const mossSide = makeMesh(
        'bonsai_moss_cushion_r',
        makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 1.25, scaleY: 0.32, scaleZ: 0.95, seed: 202 }),
        matMoss
    );
    mossSide.position.set(0.085 * S, L.soilTopY + 0.002 * S, -0.022 * S);
    animGroup.add(mossSide);

    const rockGeoA = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.018 * S, 0], r: 0.032 * S },
        { op: 'add', pos: [0.022 * S, 0.012 * S, 0.008 * S], r: 0.024 * S },
        { op: 'sub', pos: [-0.016 * S, 0.030 * S, 0.018 * S], r: 0.014 * S }
    ], { resolution: 14, blend: 0.012 * S, noiseAmp: 0.004 * S, seed: 303 })));
    const zenRockA = markNamedPart(makeMesh('zen_accent_rock_main', rockGeoA, matStone));
    zenRockA.position.set(-0.115 * S, L.soilTopY - 0.004 * S, 0.044 * S);
    zenRockA.rotation.y = 0.42;
    animGroup.add(zenRockA);

    const zenRockB = makeMesh(
        'zen_accent_rock_rear',
        makeFaceted(makeSmoothBlob(0.028 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.35, scaleY: 0.78, scaleZ: 0.92, seed: 404 })),
        matStone
    );
    zenRockB.position.set(-0.082 * S, L.soilTopY + 0.006 * S, -0.068 * S);
    zenRockB.rotation.set(0.06, -0.55, -0.04);
    animGroup.add(zenRockB);

    // ---- 4. Gnarled S-Curve Pine Trunk, Nebari Roots & Deadwood Jin ----
    const treeParts = [];
    const baseX = -0.032 * S;
    const baseZ = -0.006 * S;
    const trunkY0 = L.soilTopY - 0.006 * S;
    const trunkPts = [
        [baseX, trunkY0, baseZ],
        [baseX + 0.038 * S, trunkY0 + L.trunkH * 0.24, baseZ + 0.012 * S],
        [baseX + 0.072 * S, trunkY0 + L.trunkH * 0.44, baseZ + 0.016 * S],
        [baseX + 0.012 * S, trunkY0 + L.trunkH * 0.66, baseZ - 0.014 * S],
        [baseX - 0.026 * S, trunkY0 + L.trunkH * 0.84, baseZ - 0.004 * S],
        [baseX + 0.016 * S, trunkY0 + L.trunkH, baseZ + 0.008 * S]
    ];
    const trunkRadii = [
        L.rTrunkBase * 1.48,
        L.rTrunkBase * 1.02,
        L.rTrunkBase * 0.82,
        L.rTrunkBase * 0.66,
        L.rTrunkBase * 0.50,
        L.rTrunkBase * 0.34
    ];
    const trunkMesh = markNamedPart(makeMesh(
        'bonsai_gnarled_trunk',
        makeTaperedTube(trunkPts, trunkRadii, 18, 10),
        matBark
    ));
    animGroup.add(trunkMesh);
    treeParts.push(trunkMesh);

    const rootAngles = [0.25, 1.45, 2.65, 3.85, 5.15];
    for (let i = 0; i < rootAngles.length; i++) {
        const ang = rootAngles[i];
        const rLen = (0.062 + (i % 2) * 0.018) * S;
        const rPts = [
            [baseX + Math.cos(ang) * 0.014 * S, trunkY0 + 0.034 * S, baseZ + Math.sin(ang) * 0.014 * S],
            [baseX + Math.cos(ang) * (rLen * 0.56), trunkY0 + 0.020 * S, baseZ + Math.sin(ang) * (rLen * 0.56)],
            [baseX + Math.cos(ang) * rLen, trunkY0 - 0.004 * S, baseZ + Math.sin(ang) * rLen]
        ];
        const rootMesh = makeMesh(
            `nebari_root_${i + 1}`,
            makeTaperedTube(rPts, [0.016 * S, 0.011 * S, 0.005 * S], 8, 7),
            matBark
        );
        animGroup.add(rootMesh);
        treeParts.push(rootMesh);
    }

    const jinPts = [
        [baseX + 0.056 * S, trunkY0 + L.trunkH * 0.42, baseZ + 0.010 * S],
        [baseX + 0.088 * S, trunkY0 + L.trunkH * 0.48, baseZ - 0.028 * S],
        [baseX + 0.112 * S, trunkY0 + L.trunkH * 0.54, baseZ - 0.044 * S]
    ];
    const jinStub = markNamedPart(makeMesh(
        'bonsai_deadwood_jin',
        makeTaperedTube(jinPts, [0.011 * S, 0.007 * S, 0.0025 * S], 8, 6),
        matJin
    ));
    animGroup.add(jinStub);
    treeParts.push(jinStub);

    // ---- 5. Branches & Layered Vinyl Cloud-Puff Pine Pads ----
    const branchSpecs = [
        {
            id: 'tier1_right',
            pts: [
                [baseX + 0.068 * S, trunkY0 + L.trunkH * 0.42, baseZ + 0.014 * S],
                [baseX + 0.145 * S, trunkY0 + L.trunkH * 0.45, baseZ + 0.032 * S],
                [baseX + 0.212 * S, trunkY0 + L.trunkH * 0.48, baseZ + 0.028 * S]
            ],
            radii: [0.017 * S, 0.012 * S, 0.007 * S],
            padScale: [1.45, 0.52, 1.15],
            padRadius: 0.072 * S,
            seedOffset: 11
        },
        {
            id: 'tier2_left',
            pts: [
                [baseX + 0.004 * S, trunkY0 + L.trunkH * 0.64, baseZ - 0.010 * S],
                [baseX - 0.075 * S, trunkY0 + L.trunkH * 0.68, baseZ + 0.016 * S],
                [baseX - 0.132 * S, trunkY0 + L.trunkH * 0.72, baseZ + 0.026 * S]
            ],
            radii: [0.015 * S, 0.010 * S, 0.006 * S],
            padScale: [1.36, 0.50, 1.08],
            padRadius: 0.066 * S,
            seedOffset: 23
        },
        {
            id: 'tier3_rear',
            pts: [
                [baseX - 0.016 * S, trunkY0 + L.trunkH * 0.76, baseZ - 0.012 * S],
                [baseX + 0.032 * S, trunkY0 + L.trunkH * 0.80, baseZ - 0.066 * S],
                [baseX + 0.068 * S, trunkY0 + L.trunkH * 0.83, baseZ - 0.106 * S]
            ],
            radii: [0.013 * S, 0.009 * S, 0.0055 * S],
            padScale: [1.28, 0.48, 1.08],
            padRadius: 0.060 * S,
            seedOffset: 37
        },
        {
            id: 'tier4_upper_front',
            pts: [
                [baseX - 0.018 * S, trunkY0 + L.trunkH * 0.86, baseZ + 0.002 * S],
                [baseX - 0.064 * S, trunkY0 + L.trunkH * 0.90, baseZ + 0.048 * S],
                [baseX - 0.098 * S, trunkY0 + L.trunkH * 0.94, baseZ + 0.078 * S]
            ],
            radii: [0.012 * S, 0.008 * S, 0.005 * S],
            padScale: [1.22, 0.48, 1.02],
            padRadius: 0.056 * S,
            seedOffset: 53
        }
    ];

    const pineConeGeo = makeLatheProfile([
        [0, 0], [0.006 * S, 0.004 * S], [0.009 * S, 0.012 * S], [0.006 * S, 0.020 * S], [0, 0.024 * S]
    ], 7);

    const activeBranches = branchSpecs.slice(0, L.canopyTiers);
    for (let bi = 0; bi < activeBranches.length; bi++) {
        const spec = activeBranches[bi];
        const bMesh = makeMesh(
            `bonsai_branch_${spec.id}`,
            makeTaperedTube(spec.pts, spec.radii, 10, 7),
            matBark
        );
        animGroup.add(bMesh);
        treeParts.push(bMesh);

        const tip = spec.pts[spec.pts.length - 1];
        const mainPad = markNamedPart(makeMesh(
            `pine_canopy_${spec.id}`,
            makeSmoothBlob(spec.padRadius, {
                wSeg: 12, hSeg: 9, amp: 0.11,
                scaleX: spec.padScale[0], scaleY: spec.padScale[1], scaleZ: spec.padScale[2],
                seed: 500 + spec.seedOffset
            }),
            matPineDark
        ));
        mainPad.position.set(tip[0], tip[1] + 0.018 * S, tip[2]);
        mainPad.rotation.set((rand() - 0.5) * 0.07, rand() * 0.4, (rand() - 0.5) * 0.07);
        animGroup.add(mainPad);
        treeParts.push(mainPad);

        const topPuff = makeMesh(
            `pine_tip_puff_${spec.id}`,
            makeSmoothBlob(spec.padRadius * 0.72, {
                wSeg: 10, hSeg: 8, amp: 0.12,
                scaleX: spec.padScale[0] * 0.92, scaleY: spec.padScale[1] * 0.95, scaleZ: spec.padScale[2] * 0.90,
                seed: 600 + spec.seedOffset
            }),
            matPineTip
        );
        topPuff.position.set(tip[0] + 0.010 * S, tip[1] + 0.036 * S, tip[2] - 0.006 * S);
        animGroup.add(topPuff);
        treeParts.push(topPuff);

        const cone = makeMesh(`pine_cone_${spec.id}`, pineConeGeo, matBark);
        cone.position.set(tip[0] - 0.016 * S, tip[1] - 0.010 * S, tip[2] + 0.014 * S);
        cone.rotation.set(Math.PI + 0.18, bi * 1.1, 0.12);
        animGroup.add(cone);
    }

    const apexPos = trunkPts[trunkPts.length - 1];
    const apexMain = markNamedPart(makeMesh(
        'pine_canopy_apex',
        makeSmoothBlob(0.078 * S, { wSeg: 14, hSeg: 10, amp: 0.11, scaleX: 1.48, scaleY: 0.56, scaleZ: 1.18, seed: 707 }),
        matPineDark
    ));
    apexMain.position.set(apexPos[0], apexPos[1] + 0.022 * S, apexPos[2]);
    animGroup.add(apexMain);
    treeParts.push(apexMain);

    const apexCrown = makeMesh(
        'pine_canopy_apex_crown',
        makeSmoothBlob(0.056 * S, { wSeg: 12, hSeg: 9, amp: 0.12, scaleX: 1.32, scaleY: 0.58, scaleZ: 1.08, seed: 808 }),
        matPineTip
    );
    apexCrown.position.set(apexPos[0] - 0.012 * S, apexPos[1] + 0.048 * S, apexPos[2] + 0.006 * S);
    animGroup.add(apexCrown);
    treeParts.push(apexCrown);

    const apexSub = makeMesh(
        'pine_canopy_apex_side',
        makeSmoothBlob(0.048 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.24, scaleY: 0.50, scaleZ: 1.05, seed: 909 }),
        matPineDark
    );
    apexSub.position.set(apexPos[0] + 0.058 * S, apexPos[1] + 0.012 * S, apexPos[2] - 0.018 * S);
    animGroup.add(apexSub);
    treeParts.push(apexSub);

    pineConeGeo.dispose();

    // ---- 6. Optional Miniature Stone Lantern (Ishi-Doro) & Zen Pebbles ----
    if (L.hasStoneLantern) {
        const lanX = 0.112 * S;
        const lanZ = 0.046 * S;
        const lanBaseY = L.soilTopY - 0.004 * S;

        const lanPedestal = markNamedPart(makeMesh(
            'stone_lantern_pedestal',
            makeLatheProfile([
                [0, 0],
                [L.rLanternBase, 0],
                [L.rLanternBase * 0.92, 0.014 * S],
                [L.rLanternBase * 0.56, 0.022 * S],
                [L.rLanternBase * 0.44, 0.058 * S],
                [L.rLanternBase * 0.78, 0.068 * S],
                [L.rLanternBase * 0.84, 0.078 * S],
                [0, 0.078 * S]
            ], 6),
            matStone
        ));
        lanPedestal.position.set(lanX, lanBaseY, lanZ);
        animGroup.add(lanPedestal);

        const fireboxY = lanBaseY + 0.076 * S;
        const fireboxH = 0.032 * S;
        const lanCore = markNamedPart(makeMesh(
            'stone_lantern_core',
            makeRoundedBox(0.022 * S, fireboxH - 0.004 * S, 0.022 * S, 0.004 * S, 1, 2.4),
            matLanternGlow,
            false
        ));
        lanCore.position.set(lanX, fireboxY + fireboxH * 0.5, lanZ);
        animGroup.add(lanCore);

        const pillarGeo = makeRoundedBox(0.007 * S, fireboxH + 0.006 * S, 0.007 * S, 0.002 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const lp = makeMesh(`lantern_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matStone);
                lp.position.set(lanX + sx * 0.013 * S, fireboxY + fireboxH * 0.5, lanZ + sz * 0.013 * S);
                animGroup.add(lp);
            }
        }
        pillarGeo.dispose();

        const lanRoof = markNamedPart(makeMesh(
            'stone_lantern_roof',
            makeLatheProfile([
                [0, 0],
                [0.038 * S, 0],
                [0.042 * S, 0.008 * S],
                [0.026 * S, 0.022 * S],
                [0.010 * S, 0.032 * S],
                [0.012 * S, 0.040 * S],
                [0.006 * S, 0.048 * S],
                [0, 0.052 * S]
            ], 6),
            matStone
        ));
        lanRoof.position.set(lanX, fireboxY + fireboxH - 0.002 * S, lanZ);
        animGroup.add(lanRoof);

        const pebbleGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.0, seed: 951 });
        for (const [pi, px, pz, pr] of [
            [1, 0.062 * S, 0.068 * S, 0.3],
            [2, 0.082 * S, 0.082 * S, 1.4],
            [3, 0.138 * S, -0.016 * S, 2.2]
        ]) {
            const peb = makeMesh(`zen_river_pebble_${pi}`, pebbleGeo, matStone);
            peb.position.set(px, L.soilTopY + 0.003 * S, pz);
            peb.rotation.y = pr;
            animGroup.add(peb);
        }
        pebbleGeo.dispose();
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    const apexTopY = apexPos[1] + 0.082 * S;
    addSocket('front_entry', animGroup, [0, L.standTopY, L.standD * 0.5 + 0.04 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [apexPos[0], apexTopY, apexPos[2]], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider(baseParts, { name: 'col_bonsai_pot_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(treeParts, { name: 'col_bonsai_canopy', type: 'box', parentNode: animGroup, layer: 'foliage' });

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