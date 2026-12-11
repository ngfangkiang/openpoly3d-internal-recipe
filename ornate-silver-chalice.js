// Asset: ornate_silver_chalice | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Ceremonial silver goblet with scalloped pedestal, jeweled knop, calyx petals, filigree handles, and heraldic crest.
// Rig: handheld_showcase | Pivot: bottom-center | Align: auto-bottom

export const meta = {
    id: 'ornate_silver_chalice',
    name: 'Ornate Silver Chalice',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'treasure_relic', 'ceremonial_vessel'],
    sceneTags: ['chalice', 'goblet', 'silver', 'ornate', 'treasure', 'relic', 'loot', 'pickup', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'royal_silver', options: ['royal_silver', 'gilded_silver', 'tarnished_relic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupDepth: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.22, step: 0.06 },
        hasHandles: { type: 'boolean', group: 'structure', default: true },
        hasWineFill: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Silver Chalice', values: { finish: 'royal_silver', accentColor: '', cupDepth: 1.0, hasHandles: true, hasWineFill: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tarnished Goblet', values: { finish: 'tarnished_relic', accentColor: '', cupDepth: 0.80, hasHandles: false, hasWineFill: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Gilded Grail', values: { finish: 'gilded_silver', accentColor: '', cupDepth: 1.20, hasHandles: true, hasWineFill: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Relic Night', values: { finish: 'royal_silver', accentColor: '#00E5FF', cupDepth: 1.06, hasHandles: true, hasWineFill: true, nightMode: true, scale: 1.04 } },
        alt_silhouette: { label: 'Handleless Ruby Chalice', values: { finish: 'gilded_silver', accentColor: '#FF3B6B', cupDepth: 0.94, hasHandles: false, hasWineFill: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gilded_treasure_coffer', 'royal_signet_ring', 'silver_ceremonial_ewer', 'jeweled_relic_crown'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['royal_silver', 'gilded_silver', 'tarnished_relic'], 'royal_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupDepth = clamp(options.cupDepth, 0.78, 1.22, 1.0);
    const hasHandles = options.hasHandles !== undefined ? Boolean(options.hasHandles) : true;
    const hasWineFill = options.hasWineFill !== undefined ? Boolean(options.hasWineFill) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, cupDepth, hasHandles, hasWineFill, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: finish === 'gilded_silver' ? 'legendary' : finish === 'royal_silver' ? 'epic' : 'rare'
    });

    const PALETTES = {
        royal_silver: { silver: '#CBD4DF', gild: '#D8A94E', niello: '#48505C', velvet: '#5E1E2E', gem: '#D62848', wine: '#6E1026' },
        gilded_silver: { silver: '#DCE1E6', gild: '#E8B94F', niello: '#554A3E', velvet: '#243B6B', gem: '#2F6FD6', wine: '#7A1632' },
        tarnished_relic: { silver: '#9AA3AE', gild: '#B69049', niello: '#3B4048', velvet: '#4A2B36', gem: '#3B8C5A', wine: '#4E1220' }
    };
    const pal = PALETTES[finish] || PALETTES.royal_silver;
    const gemHex = resolveHex(accentColor, pal.gem);
    const wineHex = resolveHex(accentColor, pal.wine);

    const footH = 0.072 * S;
    const stemH = 0.145 * S;
    const cupH = 0.195 * S * cupDepth;
    const cupBaseY = footH + stemH;

    const L = strictLayout({
        S,
        cupDepth,
        rFoot: 0.112 * S,
        footH,
        stemH,
        rStemMin: 0.024 * S,
        rKnop: 0.052 * S,
        knopY: footH + stemH * 0.52,
        cupBaseY,
        cupH,
        rCupBase: 0.068 * S,
        rCupBelly: 0.118 * S,
        rCupRim: 0.132 * S,
        wallThick: 0.014 * S,
        rCrest: 0.036 * S,
        rGem: 0.013 * S,
        rCupGem: 0.015 * S,
        totalH: footH + stemH + cupH
    });

    const weatheringMode = finish === 'tarnished_relic' ? 'subtle' : (roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none');

    const matSilver = makeMat('mat_chalice_silver', 'primary_surface', {
        color: pal.silver,
        roughness: finish === 'tarnished_relic' ? 0.34 : 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        microKind: 'metal',
        weathering: weatheringMode,
        aoMode: 'warm'
    });
    const matGild = makeMat('mat_chalice_gild', 'secondary_trim', {
        color: pal.gild,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal',
        weathering: weatheringMode,
        aoMode: 'warm'
    });
    const matNiello = makeMat('mat_chalice_niello', 'metal_hardware', {
        color: pal.niello,
        roughness: 0.46,
        metalness: 0.44,
        hdrMetalness: 0.76,
        microKind: 'metal',
        aoMode: 'cool'
    });
    const matVelvet = makeMat('mat_chalice_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matGem = makeMat('mat_chalice_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.10,
        metalness: 0.16,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matWine = makeMat('mat_chalice_wine', 'emissive_core', {
        color: wineHex,
        roughness: 0.10,
        metalness: 0.08,
        transparent: false,
        depthWrite: true,
        emissive: wineHex,
        emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: wineHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: wineHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_chalice_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.velvet,
            primaryColor: pal.gild,
            accentColor: gemHex,
            transparentBg: false
        });
        ctx.strokeStyle = pal.silver;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.32,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.05,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 0.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.royal_silver;
        const gHex = rHex(applied.accentColor, p.gem);
        const wHex = rHex(applied.accentColor, p.wine);
        if (matByName.mat_chalice_silver) matByName.mat_chalice_silver.color.set(p.silver);
        if (matByName.mat_chalice_gild) matByName.mat_chalice_gild.color.set(p.gild);
        if (matByName.mat_chalice_niello) matByName.mat_chalice_niello.color.set(p.niello);
        if (matByName.mat_chalice_velvet) matByName.mat_chalice_velvet.color.set(p.velvet);
        if (matByName.mat_chalice_gem) {
            matByName.mat_chalice_gem.color.set(gHex);
            setDayEmissive(matByName.mat_chalice_gem, gHex, 0.18);
            setNightEmissive(matByName.mat_chalice_gem, gHex, 1.35);
        }
        if (matByName.mat_chalice_wine) {
            matByName.mat_chalice_wine.color.set(wHex);
            setDayEmissive(matByName.mat_chalice_wine, wHex, 0.08);
            setNightEmissive(matByName.mat_chalice_wine, wHex, 0.55);
        }
    });

    const evalCupOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.cupBaseY) / L.cupH));
        if (u < 0.18) {
            const t = u / 0.18;
            return L.rCupBase * (0.72 + 0.28 * Math.sin(t * Math.PI * 0.5));
        }
        if (u < 0.72) {
            const t = (u - 0.18) / 0.54;
            return L.rCupBase + (L.rCupBelly - L.rCupBase) * Math.sin(t * Math.PI * 0.5);
        }
        const t = (u - 0.72) / 0.28;
        return L.rCupBelly + (L.rCupRim - L.rCupBelly) * (t * t);
    };

    const segMain = lodSeg(20, 12);
    const segMed = lodSeg(14, 10);
    const segSmall = lodSeg(8, 6);

    // 1. Pedestal Foot, Velvet Base Cushion & Gilt Beading
    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.004 * S],
        [L.rFoot * 0.96, 0.004 * S],
        [L.rFoot, 0.016 * S],
        [L.rFoot * 0.92, 0.026 * S],
        [L.rFoot * 0.76, 0.044 * S],
        [L.rFoot * 0.52, 0.058 * S],
        [L.rStemMin * 1.65, L.footH],
        [0, L.footH]
    ], segMain));
    animGroup.add(markNamedPart(makeMesh('chalice_foot_base', footGeo, matSilver)));
    footGeo.dispose();

    const cushionGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot * 0.90, 0],
        [L.rFoot * 0.92, 0.006 * S],
        [0, 0.006 * S]
    ], segMain);
    animGroup.add(makeMesh('chalice_foot_cushion', cushionGeo, matVelvet));
    cushionGeo.dispose();

    const footBeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFoot * 0.88, 0.012 * S],
        [L.rFoot * 1.04, 0.017 * S],
        [L.rFoot * 1.04, 0.025 * S],
        [L.rFoot * 0.88, 0.028 * S]
    ], segMain));
    animGroup.add(makeMesh('chalice_foot_beading', footBeadGeo, matGild));
    footBeadGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const c = Math.cos(ang), s = Math.sin(ang);
        const lobePts = [
            [c * L.rFoot * 0.42, L.footH - 0.006 * S, s * L.rFoot * 0.42],
            [c * L.rFoot * 0.72, 0.045 * S, s * L.rFoot * 0.72],
            [c * L.rFoot * 0.94, 0.026 * S, s * L.rFoot * 0.94],
            [c * L.rFoot * 0.98, 0.015 * S, s * L.rFoot * 0.98]
        ];
        const lobeGeo = bakeConvexEdgeHighlight(makeTaperedTube(lobePts, [0.008 * S, 0.014 * S, 0.016 * S, 0.010 * S], 8, segSmall, { profile: 'd_trim' }));
        animGroup.add(makeMesh(`chalice_foot_lobe_${i + 1}`, lobeGeo, matGild));
        lobeGeo.dispose();
    }

    // 2. Baluster Stem & Twin Collars
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.footH - 0.010 * S],
        [L.rStemMin * 1.48, L.footH - 0.010 * S],
        [L.rStemMin * 1.15, L.footH + L.stemH * 0.16],
        [L.rStemMin, L.footH + L.stemH * 0.30],
        [L.rStemMin * 1.38, L.knopY],
        [L.rStemMin, L.footH + L.stemH * 0.72],
        [L.rStemMin * 1.25, L.footH + L.stemH * 0.88],
        [L.rCupBase * 0.68, L.cupBaseY + 0.012 * S],
        [0, L.cupBaseY + 0.012 * S]
    ], segMed));
    animGroup.add(markNamedPart(makeMesh('chalice_stem_shaft', stemGeo, matSilver)));
    stemGeo.dispose();

    const collarBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rStemMin * 1.10, L.footH + 0.002 * S],
        [L.rStemMin * 1.82, L.footH + 0.008 * S],
        [L.rStemMin * 1.82, L.footH + 0.020 * S],
        [L.rStemMin * 1.10, L.footH + 0.026 * S]
    ], segMed));
    animGroup.add(makeMesh('chalice_stem_collar_bot', collarBotGeo, matNiello));
    collarBotGeo.dispose();

    const collarTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rStemMin * 1.12, L.cupBaseY - 0.024 * S],
        [L.rStemMin * 1.95, L.cupBaseY - 0.018 * S],
        [L.rStemMin * 1.95, L.cupBaseY - 0.004 * S],
        [L.rCupBase * 0.64, L.cupBaseY + 0.004 * S]
    ], segMed));
    animGroup.add(makeMesh('chalice_stem_collar_top', collarTopGeo, matGild));
    collarTopGeo.dispose();

    // 3. Central Faceted Jeweled Knop
    const knopGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.knopY - 0.032 * S],
        [L.rKnop * 0.64, L.knopY - 0.028 * S],
        [L.rKnop, L.knopY],
        [L.rKnop * 0.64, L.knopY + 0.028 * S],
        [0, L.knopY + 0.032 * S]
    ], 12)));
    animGroup.add(markNamedPart(makeMesh('chalice_knop_core', knopGeo, matSilver)));
    knopGeo.dispose();

    const knopTrimBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rStemMin * 0.95, L.knopY - 0.038 * S],
        [L.rKnop * 0.72, L.knopY - 0.032 * S],
        [L.rKnop * 0.72, L.knopY - 0.022 * S],
        [L.rStemMin * 0.95, L.knopY - 0.020 * S]
    ], segMed));
    animGroup.add(makeMesh('chalice_knop_trim_bot', knopTrimBotGeo, matGild));
    knopTrimBotGeo.dispose();

    const knopTrimTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rStemMin * 0.95, L.knopY + 0.020 * S],
        [L.rKnop * 0.72, L.knopY + 0.022 * S],
        [L.rKnop * 0.72, L.knopY + 0.032 * S],
        [L.rStemMin * 0.95, L.knopY + 0.038 * S]
    ], segMed));
    animGroup.add(makeMesh('chalice_knop_trim_top', knopTrimTopGeo, matGild));
    knopTrimTopGeo.dispose();

    const knopBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S],
        [L.rGem * 1.25, -0.006 * S],
        [L.rGem * 1.18, 0.008 * S],
        [L.rGem * 0.85, 0.008 * S],
        [0, 0.002 * S]
    ], segSmall));
    const knopGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 1)));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const c = Math.cos(ang), s = Math.sin(ang);
        const bezel = makeMesh(`chalice_knop_bezel_${i + 1}`, knopBezelGeo, matGild);
        bezel.position.set(c * (L.rKnop - 0.004 * S), L.knopY, s * (L.rKnop - 0.004 * S));
        bezel.rotation.set(0, -ang + Math.PI * 0.5, 0);
        bezel.rotateX(Math.PI * 0.5);
        animGroup.add(bezel);

        const gem = makeMesh(`chalice_knop_gem_${i + 1}`, knopGemGeo, matGem, false);
        gem.position.set(c * (L.rKnop + 0.004 * S), L.knopY, s * (L.rKnop + 0.004 * S));
        gem.scale.set(0.85, 1.10, 0.85);
        animGroup.add(gem);
    }
    knopBezelGeo.dispose();
    knopGemGeo.dispose();

    // 4. Hollow Ceremonial Cup Bowl (Single Watertight Outer-to-Inner Lathe)
    const cupPts = [[0, L.cupBaseY - 0.006 * S]];
    const outerSteps = 10;
    for (let i = 0; i <= outerSteps; i++) {
        const y = L.cupBaseY + (i / outerSteps) * L.cupH;
        cupPts.push([evalCupOuterR(y), y]);
    }
    cupPts.push([L.rCupRim - L.wallThick * 0.45, L.cupBaseY + L.cupH + 0.005 * S]);
    cupPts.push([L.rCupRim - L.wallThick, L.cupBaseY + L.cupH]);
    for (let i = outerSteps - 1; i >= 1; i--) {
        const y = L.cupBaseY + 0.022 * S + (i / outerSteps) * (L.cupH - 0.022 * S);
        cupPts.push([Math.max(0.018 * S, evalCupOuterR(y) - L.wallThick), y]);
    }
    cupPts.push([0, L.cupBaseY + 0.022 * S]);
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile(cupPts, segMain));
    const cupMesh = markNamedPart(makeMesh('chalice_cup_bowl', cupGeo, matSilver));
    animGroup.add(cupMesh);
    cupGeo.dispose();

    // 5. Gilt Rim Crown & Chased Velvet-Inlaid Upper Band
    const rimCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCupRim - L.wallThick * 0.85, L.cupBaseY + L.cupH - 0.006 * S],
        [L.rCupRim + 0.009 * S, L.cupBaseY + L.cupH - 0.004 * S],
        [L.rCupRim + 0.010 * S, L.cupBaseY + L.cupH + 0.008 * S],
        [L.rCupRim - L.wallThick * 0.50, L.cupBaseY + L.cupH + 0.010 * S],
        [L.rCupRim - L.wallThick * 0.95, L.cupBaseY + L.cupH + 0.002 * S]
    ], segMain));
    animGroup.add(markNamedPart(makeMesh('chalice_rim_crown', rimCrownGeo, matGild)));
    rimCrownGeo.dispose();

    const bandY0 = L.cupBaseY + L.cupH * 0.62;
    const bandY1 = L.cupBaseY + L.cupH * 0.76;
    const bandR0 = evalCupOuterR(bandY0);
    const bandR1 = evalCupOuterR(bandY1);
    const velvetBandGeo = makeLatheProfile([
        [bandR0 - 0.004 * S, bandY0],
        [bandR0 + 0.005 * S, bandY0 + 0.002 * S],
        [bandR1 + 0.005 * S, bandY1 - 0.002 * S],
        [bandR1 - 0.004 * S, bandY1]
    ], segMain);
    animGroup.add(makeMesh('chalice_cup_velvet_band', velvetBandGeo, matVelvet));
    velvetBandGeo.dispose();

    const trimBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [bandR0 - 0.004 * S, bandY0 - 0.007 * S],
        [bandR0 + 0.011 * S, bandY0 - 0.004 * S],
        [bandR0 + 0.011 * S, bandY0 + 0.004 * S],
        [bandR0 - 0.004 * S, bandY0 + 0.005 * S]
    ], segMain));
    animGroup.add(makeMesh('chalice_cup_band_trim_bot', trimBotGeo, matGild));
    trimBotGeo.dispose();

    const trimTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [bandR1 - 0.004 * S, bandY1 - 0.005 * S],
        [bandR1 + 0.011 * S, bandY1 - 0.004 * S],
        [bandR1 + 0.011 * S, bandY1 + 0.004 * S],
        [bandR1 - 0.004 * S, bandY1 + 0.007 * S]
    ], segMain));
    animGroup.add(makeMesh('chalice_cup_band_trim_top', trimTopGeo, matGild));
    trimTopGeo.dispose();

    // 6. Sculpted Calyx Acanthus Petals (8x around lower cup belly)
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const c = Math.cos(ang), s = Math.sin(ang);
        const petalPts = [];
        for (let k = 0; k <= 5; k++) {
            const u = k / 5;
            const y = L.cupBaseY + u * L.cupH * 0.44;
            const r = evalCupOuterR(y) + (0.004 + Math.sin(u * Math.PI) * 0.005) * S;
            petalPts.push([c * r, y, s * r]);
        }
        const petalGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            petalPts,
            [0.012 * S, 0.018 * S, 0.016 * S, 0.012 * S, 0.006 * S],
            8,
            segSmall,
            { profile: 'd_trim' }
        ));
        animGroup.add(makeMesh(`chalice_calyx_petal_${i + 1}`, petalGeo, i % 2 === 0 ? matGild : matNiello));
        petalGeo.dispose();
    }

    // 7. Four Cabochon Gems on Upper Cup Band (45°, 135°, 225°, 315° — clear of crests & handles)
    const bandMidY = (bandY0 + bandY1) * 0.5;
    const bandMidR = evalCupOuterR(bandMidY);
    const cupBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.007 * S],
        [L.rCupGem * 1.28, -0.007 * S],
        [L.rCupGem * 1.20, 0.009 * S],
        [L.rCupGem * 0.84, 0.009 * S],
        [0, 0.002 * S]
    ], segSmall));
    const cupGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCupGem, 1)));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const bezel = makeMesh(`chalice_cup_bezel_${i + 1}`, cupBezelGeo, matGild);
        bezel.position.set(c * (bandMidR + 0.002 * S), bandMidY, s * (bandMidR + 0.002 * S));
        bezel.rotation.set(0, -ang + Math.PI * 0.5, 0);
        bezel.rotateX(Math.PI * 0.5);
        animGroup.add(bezel);

        const gem = makeMesh(`chalice_cup_gem_${i + 1}`, cupGemGeo, matGem, false);
        gem.position.set(c * (bandMidR + 0.010 * S), bandMidY, s * (bandMidR + 0.010 * S));
        gem.scale.set(0.85, 1.12, 0.85);
        animGroup.add(gem);
    }
    cupBezelGeo.dispose();
    cupGemGeo.dispose();

    // 8. Front Heraldic Crest Medallion (+Z) + Decal & Back Emblem (-Z)
    const crestY = L.cupBaseY + L.cupH * 0.48;
    const crestR = evalCupOuterR(crestY);
    const crestCirclePts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        crestCirclePts.push([Math.cos(a) * L.rCrest, Math.sin(a) * L.rCrest]);
    }
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestCirclePts, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }));
    const crestFront = markNamedPart(makeMesh('chalice_crest_front', crestGeo, matGild));
    crestFront.position.set(0, crestY, crestR + 0.004 * S);
    animGroup.add(crestFront);

    mountSurfaceDecal('chalice_crest_decal', crestFront, matCrestDecal, [L.rCrest * 1.66, L.rCrest * 1.66], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const crestBack = makeMesh('chalice_crest_back', crestGeo, matNiello);
    crestBack.position.set(0, crestY, -(crestR + 0.003 * S));
    crestBack.scale.set(0.82, 0.82, 0.85);
    animGroup.add(crestBack);
    crestGeo.dispose();

    // 9. Twin Scrolled Filigree Handles (Structure Knob)
    if (hasHandles) {
        const topY = L.cupBaseY + L.cupH * 0.86;
        const botY = L.cupBaseY + L.cupH * 0.22;
        const rTop = evalCupOuterR(topY);
        const rBot = evalCupOuterR(botY);

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const handlePts = [
                [sgn * (rTop - 0.012 * S), topY, 0],
                [sgn * (rTop + 0.048 * S), topY + 0.022 * S, 0],
                [sgn * (rTop + 0.068 * S), L.cupBaseY + L.cupH * 0.56, 0],
                [sgn * (rBot + 0.044 * S), L.cupBaseY + L.cupH * 0.30, 0],
                [sgn * (rBot - 0.010 * S), botY, 0]
            ];
            const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(
                handlePts,
                [0.011 * S, 0.013 * S, 0.011 * S, 0.010 * S, 0.012 * S],
                14,
                segSmall,
                { profile: 'd_trim', normalHint: [0, 0, 1] }
            ));
            animGroup.add(markNamedPart(makeMesh(`chalice_handle_${side}`, handleGeo, matSilver)));
            handleGeo.dispose();

            const thumbPts = [
                [sgn * (rTop + 0.026 * S), topY + 0.016 * S, 0],
                [sgn * (rTop + 0.052 * S), topY + 0.038 * S, 0],
                [sgn * (rTop + 0.036 * S), topY + 0.048 * S, 0]
            ];
            const thumbGeo = bakeConvexEdgeHighlight(makeTaperedTube(thumbPts, [0.009 * S, 0.012 * S, 0.007 * S], 8, segSmall, { profile: 'round' }));
            animGroup.add(makeMesh(`chalice_handle_thumb_${side}`, thumbGeo, matGild));
            thumbGeo.dispose();

            const curlPts = [
                [sgn * (rBot + 0.028 * S), botY + 0.012 * S, 0],
                [sgn * (rBot + 0.048 * S), botY - 0.012 * S, 0],
                [sgn * (rBot + 0.022 * S), botY - 0.020 * S, 0]
            ];
            const curlGeo = bakeConvexEdgeHighlight(makeTaperedTube(curlPts, [0.008 * S, 0.009 * S, 0.006 * S], 8, segSmall, { profile: 'round' }));
            animGroup.add(makeMesh(`chalice_handle_curl_${side}`, curlGeo, matGild));
            curlGeo.dispose();
        }
    }

    // 10. Ceremonial Wine / Sacred Elixir Fill (Opaque Glossy — Zero Sort Flicker)
    if (hasWineFill) {
        const wineY = L.cupBaseY + L.cupH * 0.78;
        const rWine = Math.max(0.02 * S, evalCupOuterR(wineY) - L.wallThick - 0.002 * S);
        const wineGeo = makeLatheProfile([
            [0, L.cupBaseY + 0.028 * S],
            [rWine * 0.72, L.cupBaseY + 0.034 * S],
            [rWine, wineY - 0.006 * S],
            [rWine * 0.96, wineY],
            [rWine * 0.45, wineY - 0.004 * S],
            [0, wineY - 0.002 * S]
        ], segMain);
        animGroup.add(markNamedPart(makeMesh('chalice_wine_fill', wineGeo, matWine, false)));
        wineGeo.dispose();

        const meniscusGeo = makeLatheProfile([
            [rWine * 0.86, wineY - 0.002 * S],
            [rWine * 0.99, wineY + 0.003 * S],
            [rWine * 0.95, wineY + 0.005 * S],
            [rWine * 0.84, wineY]
        ], segMain);
        animGroup.add(makeMesh('chalice_wine_meniscus', meniscusGeo, matGild, false));
        meniscusGeo.dispose();
    }

    // Sockets & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.knopY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_chalice_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}