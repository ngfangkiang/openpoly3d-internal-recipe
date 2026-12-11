// Asset: river_speed_shrine | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi elven river speed shrine with stepped water-channel plinth, flared arch roof,
//            counter-rotating bronze rune rings, levitating speed crystal core, and asymmetric river lantern/banner.
export const meta = {
    id: 'river_speed_shrine',
    name: 'River Speed Shrine',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_shrine', 'speed_buff_aura', 'night_glow', 'equippable_sockets'],
    sceneTags: ['shrine', 'river', 'speed', 'fantasy', 'elven', 'water', 'rune', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_rapids', options: ['azure_rapids', 'jade_current', 'gilded_zephyr'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.8, step: 0.3 },
        hasSideLanternsAndReeds: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Azure Rapids Shrine', values: { colorway: 'azure_rapids', accentColor: '', archHeight: 3.2, hasSideLanternsAndReeds: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Stream Waystone', values: { colorway: 'azure_rapids', accentColor: '', archHeight: 2.6, hasSideLanternsAndReeds: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Zephyr Sanctuary', values: { colorway: 'gilded_zephyr', accentColor: '', archHeight: 3.8, hasSideLanternsAndReeds: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Jade Current', values: { colorway: 'jade_current', accentColor: '#00E5FF', archHeight: 3.2, hasSideLanternsAndReeds: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Bare Wind Arch', values: { colorway: 'gilded_zephyr', accentColor: '#38F2C6', archHeight: 3.5, hasSideLanternsAndReeds: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elven_river_footbridge', 'mossy_waystone_lantern', 'arcane_water_fountain', 'riverbank_reed_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_rapids', 'jade_current', 'gilded_zephyr'], 'azure_rapids');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 2.6, 3.8, 3.2);
    const hasSideLanternsAndReeds = options.hasSideLanternsAndReeds !== undefined ? Boolean(options.hasSideLanternsAndReeds) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archHeight, hasSideLanternsAndReeds, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        azure_rapids: { stone: '#86909C', stoneDark: '#596370', roof: '#2E628E', wood: '#755033', brass: '#D4A24C', cloth: '#2D8FD5', water: '#4EC8E8', moss: '#4E9A54', glow: '#00E5FF', lantern: '#FF9E2C' },
        jade_current: { stone: '#7F8C88', stoneDark: '#52605C', roof: '#2A6F5B', wood: '#66482E', brass: '#CCA04E', cloth: '#28A67D', water: '#48D4B8', moss: '#47944C', glow: '#38F2C6', lantern: '#FFB547' },
        gilded_zephyr: { stone: '#9B9488', stoneDark: '#6A645B', roof: '#3B4F78', wood: '#7A5434', brass: '#E2B454', cloth: '#C94B5A', water: '#58C4E6', moss: '#5A9E4A', glow: '#5EE7FF', lantern: '#FFA438' }
    };
    const pal = PALETTES[colorway] || PALETTES.azure_rapids;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthHVal = 0.24 * S;
    const pillarHVal = (archHeight - 1.05) * S;
    const altarTopYVal = plinthHVal + 0.54 * S;
    const lintelBotYVal = plinthHVal + pillarHVal - 0.16 * S;
    const clearSpanY = Math.max(0.70 * S, lintelBotYVal - altarTopYVal);
    const rOuterRingVal = Math.min(0.56 * S, clearSpanY * 0.35);

    const L = strictLayout({
        S,
        plinthW: 3.45 * S, plinthH: plinthHVal, plinthD: 3.25 * S,
        basinW: 2.86 * S, basinD: 2.66 * S, waterY: plinthHVal + 0.045 * S,
        altarBaseW: 1.56 * S, altarBaseH: 0.32 * S, altarBaseD: 1.38 * S,
        altarCapW: 1.30 * S, altarCapH: 0.22 * S, altarCapD: 1.14 * S,
        altarTopY: altarTopYVal,
        pillarX: 1.06 * S, pillarW: 0.34 * S, pillarD: 0.36 * S, pillarH: pillarHVal,
        lintelBotY: lintelBotYVal,
        lintelW: 2.62 * S, lintelH: 0.24 * S, lintelD: 0.44 * S,
        roofW: 3.35 * S, roofD: 1.62 * S, pitchH: 0.88 * S, roofThick: 0.13 * S,
        roofSag: (roleProfile.roofSag || 0.12) * S,
        orbY: (altarTopYVal + lintelBotYVal) * 0.5,
        rOuterRing: rOuterRingVal,
        rInnerRing: rOuterRingVal * 0.72,
        rCrystal: rOuterRingVal * 0.34,
        crystalH: rOuterRingVal * 0.84,
        hasSideLanternsAndReeds: hasSideLanternsAndReeds ? 1 : 0
    });

    const matStone = makeMat('mat_shrine_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matStoneDark = makeMat('mat_shrine_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matRoof = makeMat('mat_shrine_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matWood = makeMat('mat_shrine_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matCloth = makeMat('mat_shrine_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matMoss = makeMat('mat_shrine_moss', 'primary_surface', { color: pal.moss, roughness: 0.84, metalness: 0.02 });
    const matWater = makeMat('mat_shrine_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.68, depthWrite: false
    });
    const matWaterBed = makeMat('mat_shrine_waterbed', 'secondary_trim', { color: '#276B82', roughness: 0.34, metalness: 0.04 });
    const matCore = makeMat('mat_shrine_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLantern = makeMat('mat_shrine_lantern', 'emissive_core', {
        color: pal.lantern, roughness: 0.16, metalness: 0.05,
        emissive: pal.lantern, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.lantern, dayEmissiveIntensity: 0.18, nightEmissive: pal.lantern, nightEmissiveIntensity: 1.35
    });

    registerMaterialEffect(matCore, { pulseHz: 0.9, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_rapids;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
        if (matByName.mat_shrine_stone_dark) matByName.mat_shrine_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_shrine_roof) matByName.mat_shrine_roof.color.set(p.roof);
        if (matByName.mat_shrine_wood) matByName.mat_shrine_wood.color.set(p.wood);
        if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
        if (matByName.mat_shrine_cloth) matByName.mat_shrine_cloth.color.set(p.cloth);
        if (matByName.mat_shrine_moss) matByName.mat_shrine_moss.color.set(p.moss);
        if (matByName.mat_shrine_water) matByName.mat_shrine_water.color.set(p.water);
        if (matByName.mat_shrine_core) {
            matByName.mat_shrine_core.color.set(g);
            setDayEmissive(matByName.mat_shrine_core, g, 0.35);
            setNightEmissive(matByName.mat_shrine_core, g, 1.55);
        }
        if (matByName.mat_shrine_lantern) {
            matByName.mat_shrine_lantern.color.set(p.lantern);
            setDayEmissive(matByName.mat_shrine_lantern, p.lantern, 0.18);
            setNightEmissive(matByName.mat_shrine_lantern, p.lantern, 1.35);
        }
    });

    // 1. Stepped River Plinth & Shallow Speed Basin
    const plinth = markNamedPart(makeMesh('shrine_river_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const basinRim = markNamedPart(makeMesh('shrine_basin_rim', makeRecessedPanel(L.basinW, 0.12 * S, L.basinD, 0.16 * S, 0.08 * S, 0.025 * S, { upAxis: '+y' }), matStone));
    basinRim.position.set(0, L.plinthH + 0.04 * S, 0);
    animGroup.add(basinRim);

    const waterBed = makeMesh('shrine_waterbed_slab', makeRoundedBox(L.basinW - 0.34 * S, 0.03 * S, L.basinD - 0.34 * S, 0.01 * S, 1, 2.5), matWaterBed);
    waterBed.position.set(0, L.plinthH + 0.012 * S, 0);
    animGroup.add(waterBed);

    const waterPool = markNamedPart(makeMesh('shrine_water_pool', makeRoundedBox(L.basinW - 0.30 * S, 0.028 * S, L.basinD - 0.30 * S, 0.01 * S, 1, 2.5), matWater, false));
    waterPool.position.set(0, L.waterY, 0);
    animGroup.add(waterPool);

    for (const sgn of [-1, 1]) {
        const currentPts = [
            [sgn * 0.52 * S, L.waterY + 0.018 * S, -L.basinD * 0.42],
            [sgn * 0.88 * S, L.waterY + 0.022 * S, -0.35 * S],
            [sgn * 0.84 * S, L.waterY + 0.022 * S, 0.42 * S],
            [sgn * 0.46 * S, L.waterY + 0.018 * S, L.basinD * 0.42]
        ];
        const ribbon = makeMesh(`shrine_current_ribbon_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(currentPts, [0.018 * S, 0.048 * S, 0.044 * S, 0.015 * S], 16, 6, { profile: 'ribbon', aspect: 0.28, normalHint: [0, 1, 0] }), matCore, false);
        animGroup.add(ribbon);
    }

    // 2. Stepped Central Altar Pedestal & Rear Spillway
    const altarBase = markNamedPart(makeMesh('shrine_altar_base', makeRoundedBox(L.altarBaseW, L.altarBaseH, L.altarBaseD, 0.05 * S, 2, 2.45, 0.92), matStone));
    altarBase.position.set(0, L.plinthH + L.altarBaseH * 0.5 - 0.015 * S, 0);
    animGroup.add(altarBase);

    const altarCap = markNamedPart(makeMesh('shrine_altar_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.altarCapW, L.altarCapH, L.altarCapD, 0.045 * S, 2, 2.5)), matStoneDark));
    altarCap.position.set(0, L.plinthH + L.altarBaseH + L.altarCapH * 0.5 - 0.02 * S, 0);
    animGroup.add(altarCap);

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.14 * S, 0.02 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const c = makeMesh(`altar_clasp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, claspGeo, matBrass);
            c.position.set(sx * (L.altarCapW * 0.48), L.plinthH + L.altarBaseH + L.altarCapH * 0.46, sz * (L.altarCapD * 0.48));
            animGroup.add(c);
        }
    }
    claspGeo.dispose();

    const altarFocusRing = makeMesh('shrine_altar_focus_ring', makeLatheProfile([
        [0, 0], [0.42 * S, 0], [0.44 * S, 0.04 * S], [0.36 * S, 0.075 * S], [0.22 * S, 0.055 * S], [0, 0.055 * S]
    ], 16), matBrass);
    altarFocusRing.position.set(0, L.altarTopY - 0.025 * S, 0);
    animGroup.add(altarFocusRing);

    const frontTablet = markNamedPart(makeMesh('shrine_front_rune_tablet', makeRecessedPanel(0.58 * S, 0.34 * S, 0.10 * S, 0.06 * S, 0.045 * S, 0.014 * S), matStoneDark));
    frontTablet.position.set(0, L.plinthH + 0.24 * S, L.altarBaseD * 0.5 + 0.02 * S);
    animGroup.add(frontTablet);

    const rearSpillway = markNamedPart(makeMesh('shrine_rear_spillway', makeRecessedPanel(0.62 * S, 0.38 * S, 0.22 * S, 0.08 * S, 0.12 * S, 0.018 * S, { upAxis: '-z' }), matStoneDark));
    rearSpillway.position.set(0, L.plinthH + 0.26 * S, -(L.altarBaseD * 0.5 + 0.07 * S));
    animGroup.add(rearSpillway);

    // 3. Twin Tapered Shrine Pillars, Wing Brackets & Flared Arch Roof
    const pillarBaseGeo = makeRoundedBox(L.pillarW + 0.16 * S, 0.22 * S, L.pillarD + 0.16 * S, 0.04 * S, 2, 2.5);
    const pillarGeo = makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.045 * S, 2, 2.5, 0.90);
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.07 * S, 0.11 * S, L.pillarD + 0.07 * S, 0.02 * S, 1, 2.6));
    const wingBracketPts = [
        [0, 0], [0.26 * S, 0.04 * S], [0.38 * S, 0.26 * S],
        [0.24 * S, 0.42 * S], [0.06 * S, 0.30 * S], [0, 0.22 * S]
    ];
    const wingBracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingBracketPts, 0.12 * S, 0.018 * S, { cornerRadius: 0.02 * S }));

    let pillarL = null;
    let pillarR = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pillarX;
        const pBase = makeMesh(`shrine_pillar_base_${tag}`, pillarBaseGeo, matStoneDark);
        pBase.position.set(px, L.plinthH + 0.095 * S, 0);
        const pil = markNamedPart(makeMesh(`shrine_pillar_${tag}`, pillarGeo, matStone));
        pil.position.set(px, L.plinthH + L.pillarH * 0.5 - 0.02 * S, 0);
        if (sgn > 0) pillarL = pil; else pillarR = pil;

        const colBot = makeMesh(`shrine_pillar_collar_bot_${tag}`, collarGeo, matBrass);
        colBot.position.set(px, L.plinthH + 0.34 * S, 0);
        const colTop = makeMesh(`shrine_pillar_collar_top_${tag}`, collarGeo, matBrass);
        colTop.position.set(px, L.lintelBotY - 0.14 * S, 0);

        const wing = makeMesh(`shrine_pillar_wing_${tag}`, wingBracketGeo, matBrass);
        wing.position.set(px + sgn * (L.pillarW * 0.44), L.lintelBotY - 0.34 * S, 0);
        if (sgn < 0) wing.rotation.y = Math.PI;
        animGroup.add(pBase, pil, colBot, colTop, wing);
    }
    pillarBaseGeo.dispose(); pillarGeo.dispose(); collarGeo.dispose(); wingBracketGeo.dispose();

    const lintelBeam = markNamedPart(makeMesh('shrine_lintel_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.lintelW, L.lintelH, L.lintelD, 0.04 * S, 2, 2.5)), matWood));
    lintelBeam.position.set(0, L.lintelBotY + L.lintelH * 0.5, 0);
    animGroup.add(lintelBeam);

    const roofBaseY = L.lintelBotY + L.lintelH - 0.05 * S;
    const roofMesh = markNamedPart(makeMesh('shrine_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('shrine_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.18 * S, 0.20 * S, 0.035 * S, 2, 2.5)), matBrass));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.lintelD * 0.48;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 6; k++) {
        const gz = -gHalfD + (k / 6) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.lintelW * 0.45, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.015 * S });
    const finialGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.11 * S, 0.07 * S], [0.06 * S, 0.16 * S], [0.08 * S, 0.24 * S], [0, 0.34 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gable = makeMesh(`shrine_gable_${tag}`, gableGeo, matStone);
        gable.position.set(sgn * (L.lintelW * 0.44), roofBaseY, 0);
        const finial = makeMesh(`shrine_roof_finial_${tag}`, finialGeo, matBrass);
        finial.position.set(sgn * (L.roofW * 0.5 + 0.02 * S), roofBaseY + L.pitchH + 0.08 * S, 0);
        finial.rotation.z = -sgn * 0.22;
        animGroup.add(gable, finial);
    }
    gableGeo.dispose(); finialGeo.dispose();

    // 4. 512px Civilization Motif Decals (Front & Back Lintel Crests + Rune Tablets)
    const crestMat = makeCanvasDecal('mat_shrine_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.wood, primaryColor: pal.brass, accentColor: glowHex });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.035;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.30, h * 0.56);
        ctx2d.lineTo(w * 0.50, h * 0.34);
        ctx2d.lineTo(w * 0.70, h * 0.56);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.34, h * 0.70);
        ctx2d.lineTo(w * 0.50, h * 0.52);
        ctx2d.lineTo(w * 0.66, h * 0.70);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });

    const lintelMedallionGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.17 * S, 0.028 * S], [0.15 * S, 0.042 * S], [0, 0.042 * S]
    ], 16);
    for (const sgn of [1, -1]) {
        const med = makeMesh(`shrine_lintel_medallion_${sgn > 0 ? 'f' : 'b'}`, lintelMedallionGeo, matBrass);
        med.position.set(0, L.lintelBotY + L.lintelH * 0.5, sgn * (L.lintelD * 0.5 + 0.005 * S));
        med.rotation.x = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        animGroup.add(med);
        mountSurfaceDecal(`shrine_crest_${sgn > 0 ? 'f' : 'b'}`, lintelBeam, crestMat, [0.24 * S, 0.24 * S], {
            face: sgn > 0 ? '+z' : '-z', shape: 'circle', surfaceOffset: 0.048 * S, parent: animGroup
        });
    }
    lintelMedallionGeo.dispose();

    const runeTabletMat = makeCanvasDecal('mat_shrine_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.stoneDark, primaryColor: glowHex, accentColor: pal.brass });
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('shrine_front_rune_glyph', frontTablet, runeTabletMat, [0.42 * S, 0.20 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 5. Rotary Speed Mechanism (Zeroed Pivots: ring_outer_pivot, ring_inner_pivot, float_pivot -> core_pivot)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.orbY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    }));
    const outerPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        outerPts.push([Math.cos(a) * L.rOuterRing, 0, Math.sin(a) * L.rOuterRing]);
    }
    const outerRingMesh = markNamedPart(makeMesh('shrine_outer_rune_ring', makeTaperedTube(outerPts, 0.036 * S, 24, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] }), matBrass));
    outerRingMesh.userData.allowFloat = true;
    ringOuterPivot.add(outerRingMesh);

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.04 * S], [0.09 * S, -0.015 * S], [0.11 * S, 0.025 * S], [0.04 * S, 0.055 * S], [0, 0.03 * S]
    ], 0.036 * S, 0.008 * S, { cornerRadius: 0.008 * S }));
    const pipGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.05 });
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const fin = makeMesh(`shrine_outer_fin_${i + 1}`, finGeo, matBrass);
        fin.position.set(Math.cos(a) * (L.rOuterRing + 0.015 * S), 0, Math.sin(a) * (L.rOuterRing + 0.015 * S));
        fin.rotation.y = -a;
        fin.userData.allowFloat = true;
        const pip = makeMesh(`shrine_outer_rune_pip_${i + 1}`, pipGeo, matCore, false);
        pip.position.set(Math.cos(a + Math.PI * 0.25) * L.rOuterRing, 0.036 * S, Math.sin(a + Math.PI * 0.25) * L.rOuterRing);
        pip.userData.allowFloat = true;
        ringOuterPivot.add(fin, pip);
    }
    finGeo.dispose(); pipGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.orbY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -28, spinAxis: 'y' }
    }));
    const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [0.34, 0, 0.22] });
    const innerPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        innerPts.push([Math.cos(a) * L.rInnerRing, 0, Math.sin(a) * L.rInnerRing]);
    }
    const innerRingMesh = markNamedPart(makeMesh('shrine_inner_wind_ring', makeTaperedTube(innerPts, 0.024 * S, 20, 6, { closed: true }), matBrass));
    innerRingMesh.userData.allowFloat = true;
    ringInnerOffset.add(innerRingMesh);

    const vaneGeo = makeBeveledExtrude([[0, -0.05 * S], [0.12 * S, 0], [0, 0.05 * S], [-0.03 * S, 0]], 0.022 * S, 0.005 * S);
    for (const sgn of [-1, 1]) {
        const vane = makeMesh(`shrine_inner_vane_${sgn > 0 ? 'l' : 'r'}`, vaneGeo, matCore, false);
        vane.position.set(sgn * (L.rInnerRing + 0.01 * S), 0, 0);
        if (sgn < 0) vane.rotation.y = Math.PI;
        vane.userData.allowFloat = true;
        ringInnerOffset.add(vane);
    }
    vaneGeo.dispose();

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.orbY, 0], {
        role: 'vfx_bob', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.06 * S, bobHz: 0.85 }
    }));
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.crystalH * 0.5],
        [L.rCrystal * 0.72, -L.crystalH * 0.16],
        [L.rCrystal, 0.02 * S],
        [L.rCrystal * 0.64, L.crystalH * 0.24],
        [0, L.crystalH * 0.5]
    ], 6)));
    const crystalMesh = markNamedPart(makeMesh('shrine_speed_crystal', crystalGeo, matCore, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);

    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const rRib = L.rCrystal * 1.24;
        const ribPts = [
            [Math.cos(a) * rRib * 0.35, -L.crystalH * 0.56, Math.sin(a) * rRib * 0.35],
            [Math.cos(a + 0.35) * rRib, 0, Math.sin(a + 0.35) * rRib],
            [Math.cos(a + 0.7) * rRib * 0.35, L.crystalH * 0.56, Math.sin(a + 0.7) * rRib * 0.35]
        ];
        const rib = makeMesh(`shrine_crystal_cage_rib_${i + 1}`, makeTaperedTube(ribPts, [0.012 * S, 0.022 * S, 0.012 * S], 12, 6), matBrass);
        rib.userData.allowFloat = true;
        corePivot.add(rib);
    }

    // 6. Grounded River Boulders & Front Stepping Stones (Clamped Strictly Inside Plinth)
    const rockGeo = makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05 });
    for (const [ri, rx, rz, rs] of [
        [1, 1.32 * S, 1.02 * S, 1.0],
        [2, -1.28 * S, -0.96 * S, 1.15],
        [3, 1.18 * S, -1.06 * S, 0.85]
    ]) {
        const rock = makeMesh(`shrine_river_rock_${ri}`, rockGeo, matStoneDark);
        rock.scale.setScalar(rs);
        rock.position.set(rx, L.plinthH + 0.06 * S * rs, rz);
        rock.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI * 2, (rand() - 0.5) * 0.10);
        animGroup.add(rock);
    }
    rockGeo.dispose();

    const stepGeo = makeRoundedBox(0.56 * S, 0.09 * S, 0.32 * S, 0.03 * S, 2, 2.45);
    for (const [si, sx, sz] of [[1, 0.06 * S, 0.94 * S], [2, -0.08 * S, 1.34 * S]]) {
        const step = makeMesh(`shrine_step_stone_${si}`, stepGeo, matStone);
        step.position.set(sx, L.plinthH + 0.045 * S, sz);
        step.rotation.y = (si === 1 ? 0.05 : -0.06);
        animGroup.add(step);
    }
    stepGeo.dispose();

    // 7. Hero Asymmetric Accents (Side Stone Lantern, Hanging Wind Pennant & River Reeds)
    if (hasSideLanternsAndReeds) {
        const lx = -1.26 * S;
        const lz = 1.06 * S;
        const lanBase = makeMesh('shrine_lantern_base', makeRoundedBox(0.36 * S, 0.16 * S, 0.36 * S, 0.03 * S, 2, 2.5), matStoneDark);
        lanBase.position.set(lx, L.plinthH + 0.07 * S, lz);
        const lanShaft = markNamedPart(makeMesh('shrine_lantern_post', makeRoundedBox(0.18 * S, 0.72 * S, 0.18 * S, 0.03 * S, 2, 2.5, 0.88), matStone));
        lanShaft.position.set(lx, L.plinthH + 0.48 * S, lz);
        const lanBox = makeMesh('shrine_lantern_core', makeRoundedBox(0.22 * S, 0.24 * S, 0.22 * S, 0.025 * S, 1, 2.6), matLantern, false);
        lanBox.position.set(lx, L.plinthH + 0.94 * S, lz);
        const lanCap = makeMesh('shrine_lantern_cap', makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.22 * S, 0.04 * S], [0.10 * S, 0.14 * S], [0, 0.20 * S]
        ], 8), matStoneDark);
        lanCap.position.set(lx, L.plinthH + 1.05 * S, lz);
        animGroup.add(lanBase, lanShaft, lanBox, lanCap);

        const armY = L.lintelBotY - 0.12 * S;
        const armX0 = L.pillarX + L.pillarW * 0.40;
        const armX1 = L.pillarX + 0.62 * S;
        makeStrutBetween('shrine_pennant_arm', [armX0, armY, -0.04 * S], [armX1, armY + 0.05 * S, -0.04 * S], 0.028 * S, matBrass, { parent: animGroup, embed: 0.025 * S });
        const penCenterX = (armX0 + armX1) * 0.5 + 0.08 * S;
        for (const dx of [-0.11 * S, 0.11 * S]) {
            makeStrutBetween(`shrine_pennant_chain_${dx > 0 ? 'o' : 'i'}`, [penCenterX + dx, armY + 0.03 * S, -0.04 * S], [penCenterX + dx, armY - 0.12 * S, -0.04 * S], 0.010 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
        }
        const pennant = markNamedPart(makeMesh('shrine_speed_pennant', makeSubdividedSheet(0.32 * S, 0.68 * S, 0.018 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.62, curveZ: 0.08 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
        }), matCloth));
        pennant.position.set(penCenterX, armY - 0.10 * S, -0.04 * S);
        animGroup.add(pennant);

        const mossGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.2 });
        for (const [mi, mx, mz] of [[1, 1.22 * S, 0.72 * S], [2, -1.24 * S, -0.68 * S]]) {
            const moss = makeMesh(`shrine_moss_clump_${mi}`, mossGeo, matMoss);
            moss.position.set(mx, L.plinthH + 0.05 * S, mz);
            animGroup.add(moss);
            for (let k = 0; k < 3; k++) {
                const a = (k / 3) * Math.PI * 2 + mi;
                const rx = mx + Math.cos(a) * 0.08 * S;
                const rz = mz + Math.sin(a) * 0.08 * S;
                const hReed = (0.48 + k * 0.12) * S;
                const reed = makeMesh(`shrine_reed_${mi}_${k + 1}`, makeTaperedTube([
                    [rx, L.plinthH + 0.02 * S, rz],
                    [rx + Math.cos(a) * 0.06 * S, L.plinthH + hReed * 0.55, rz + Math.sin(a) * 0.06 * S],
                    [rx + Math.cos(a) * 0.13 * S, L.plinthH + hReed, rz + Math.sin(a) * 0.13 * S]
                ], [0.018 * S, 0.012 * S, 0.004 * S], 8, 5), matMoss);
                animGroup.add(reed);
            }
        }
        mossGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders (1-6)
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.05 * S, L.plinthD * 0.48], [0, 0, 0], { accepts: ['character_npc', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(plinth, { name: 'col_shrine_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pillarL, { name: 'col_shrine_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pillarR, { name: 'col_shrine_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_shrine_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(corePivot, { name: 'col_shrine_core', type: 'sphere', parentNode: corePivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}