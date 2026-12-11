// Asset: crystal_wine_glass | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'crystal_wine_glass',
    name: 'Crystal Wine Glass',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_drink', 'tableware_prop'],
    sceneTags: ['wine_glass', 'crystal', 'goblet', 'chalice', 'drink', 'food', 'banquet', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        vintage: { type: 'select', group: 'style', default: 'ruby_cabernet', options: ['ruby_cabernet', 'golden_chardonnay', 'rose_sparkling', 'arcane_nectar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.62, min: 0.28, max: 0.84, step: 0.04 },
        stemHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.25, step: 0.05 },
        hasFiligreeAndGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Ruby Crystal Stemware',
            values: { vintage: 'ruby_cabernet', accentColor: '', fillRatio: 0.62, stemHeightRatio: 1.0, hasFiligreeAndGarnish: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tasting Cordial Glass',
            values: { vintage: 'golden_chardonnay', accentColor: '', fillRatio: 0.36, stemHeightRatio: 0.80, hasFiligreeAndGarnish: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Sovereign Banquet Goblet',
            values: { vintage: 'ruby_cabernet', accentColor: '', fillRatio: 0.82, stemHeightRatio: 1.22, hasFiligreeAndGarnish: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Starlight Nectar Chalice',
            values: { vintage: 'arcane_nectar', accentColor: '#00E5FF', fillRatio: 0.68, stemHeightRatio: 1.05, hasFiligreeAndGarnish: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Pure Crystal Rose Coupe',
            values: { vintage: 'rose_sparkling', accentColor: '#FF3B6B', fillRatio: 0.54, stemHeightRatio: 0.90, hasFiligreeAndGarnish: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'royal_banquet_roast_platter', 'vintage_cellar_wine_decanter', 'gilded_silver_candelabra'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions,
        inferPropVfxRoleProfile, finalizeAsset
    } = K;

    const vintage = pick(options.vintage, ['ruby_cabernet', 'golden_chardonnay', 'rose_sparkling', 'arcane_nectar'], 'ruby_cabernet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.28, 0.84, 0.62);
    const stemHeightRatio = clamp(options.stemHeightRatio, 0.78, 1.25, 1.0);
    const hasFiligreeAndGarnish = options.hasFiligreeAndGarnish !== undefined ? Boolean(options.hasFiligreeAndGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ vintage, accentColor, fillRatio, stemHeightRatio, hasFiligreeAndGarnish, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: vintage === 'arcane_nectar' ? 'legendary' : 'epic',
        hostRoleTrack: 'paladin_knight'
    });

    const VINTAGE_PALETTES = {
        ruby_cabernet: {
            wine: '#8E1632',
            meniscus: '#C93B4B',
            metal: '#D4A24C',
            silver: '#B8C4D0',
            coasterWood: '#6E4726',
            velvet: '#7A1C2E',
            gem: '#FF3B6B',
            citrusRind: '#E8832A',
            citrusPulp: '#FF9E2C',
            dayGlow: 0.18,
            nightGlow: 0.95
        },
        golden_chardonnay: {
            wine: '#D99B26',
            meniscus: '#F5C451',
            metal: '#D4A24C',
            silver: '#C5D1DC',
            coasterWood: '#9C6B3F',
            velvet: '#2F6FD6',
            gem: '#00E5FF',
            citrusRind: '#E6B830',
            citrusPulp: '#FFF099',
            dayGlow: 0.22,
            nightGlow: 1.05
        },
        rose_sparkling: {
            wine: '#D85A7F',
            meniscus: '#FF8A80',
            metal: '#E2B46D',
            silver: '#D0DCE8',
            coasterWood: '#7E5330',
            velvet: '#9E2A4B',
            gem: '#FF3B6B',
            citrusRind: '#FF7062',
            citrusPulp: '#FFB2A8',
            dayGlow: 0.22,
            nightGlow: 1.10
        },
        arcane_nectar: {
            wine: '#1E7898',
            meniscus: '#00E5FF',
            metal: '#D4A24C',
            silver: '#B8C4D0',
            coasterWood: '#525964',
            velvet: '#2A3B6E',
            gem: '#00E5FF',
            citrusRind: '#3B8C5A',
            citrusPulp: '#8FD3F4',
            dayGlow: 0.42,
            nightGlow: 1.45
        }
    };

    const pal = VINTAGE_PALETTES[vintage] || VINTAGE_PALETTES.ruby_cabernet;
    const wineHex = resolveHex(accentColor, pal.wine);
    const meniscusHex = resolveHex(accentColor, pal.meniscus);
    const gemHex = resolveHex(accentColor, pal.gem);

    const coasterH = 0.022 * S;
    const footH = 0.028 * S;
    const stemH = 0.142 * S * stemHeightRatio;
    const calyxH = 0.026 * S;
    const bowlBaseY = coasterH + footH + stemH;
    const bowlH = 0.195 * S;
    const rimY = bowlBaseY + bowlH;

    const L = strictLayout({
        S,
        fillRatio,
        stemHeightRatio,
        hasFiligreeAndGarnish,
        coasterH,
        rCoasterOuter: 0.118 * S,
        rCoasterInner: 0.098 * S,
        footH,
        rFootBase: 0.088 * S,
        rFootStep: 0.068 * S,
        stemH,
        rStemMin: 0.017 * S,
        rStemKnop: 0.032 * S,
        rStemCollar: 0.024 * S,
        calyxH,
        bowlBaseY,
        bowlH,
        rimY,
        rBowlBottom: 0.026 * S,
        rBowlBelly: 0.112 * S,
        rBowlShoulder: 0.102 * S,
        rBowlRim: 0.088 * S,
        glassWall: 0.009 * S,
        idleSpinRpm: roleProfile.idleMotion.spinRpm || 12
    });

    const matCrystal = makeMat('mat_crystal_glass', 'glass_clear', {
        color: '#E6F7FF',
        roughness: 0.08,
        metalness: 0.14,
        hdrClearcoat: 0.92,
        hdrClearcoatRoughness: 0.06,
        transparent: true,
        opacity: 0.38,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matCrystalSolid = makeMat('mat_crystal_stem_solid', 'stone_mineral', {
        color: '#D9F0FC',
        roughness: 0.12,
        metalness: 0.18,
        hdrMetalness: 0.35,
        aoAxis: 'radial_y'
    });

    const matWine = makeMat('mat_wine_liquid', 'primary_surface', {
        color: wineHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: wineHex,
        emissiveIntensity: nightMode ? pal.nightGlow : pal.dayGlow,
        dayEmissive: wineHex,
        dayEmissiveIntensity: pal.dayGlow,
        nightEmissive: wineHex,
        nightEmissiveIntensity: pal.nightGlow,
        nightUseAccent: true
    });

    const matMeniscus = makeMat('mat_wine_meniscus', 'emissive_core', {
        color: meniscusHex,
        roughness: 0.10,
        metalness: 0.08,
        emissive: meniscusHex,
        emissiveIntensity: nightMode ? pal.nightGlow * 1.18 : pal.dayGlow * 1.25,
        dayEmissive: meniscusHex,
        dayEmissiveIntensity: pal.dayGlow * 1.25,
        nightEmissive: meniscusHex,
        nightEmissiveIntensity: pal.nightGlow * 1.18,
        nightUseAccent: true
    });

    const matGold = makeMat('mat_filigree_gold', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.90,
        weathering: 'subtle'
    });

    const matSilver = makeMat('mat_filigree_silver', 'secondary_trim', {
        color: pal.silver,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.86
    });

    const matCoasterWood = makeMat('mat_coaster_wood', 'wood_natural', {
        color: pal.coasterWood,
        roughness: 0.74,
        metalness: 0.03,
        microKind: 'wood',
        weathering: 'subtle'
    });

    const matVelvet = makeMat('mat_coaster_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });

    const matCorkTag = makeMat('mat_vintage_parchment', 'organic_skin', {
        color: '#FFF6E5',
        roughness: 0.68,
        metalness: 0.02,
        aoMode: 'warm'
    });

    const matCitrusRind = makeMat('mat_garnish_rind', 'organic_skin', {
        color: pal.citrusRind,
        roughness: 0.46,
        metalness: 0.02,
        aoMode: 'warm'
    });

    const matCitrusPulp = makeMat('mat_garnish_pulp', 'organic_skin', {
        color: pal.citrusPulp,
        roughness: 0.22,
        metalness: 0.04,
        aoMode: 'warm'
    });

    const matGem = makeMat('mat_stem_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.10,
        metalness: 0.22,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.50 : 0.45,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const decalSommelierMat = makeCanvasDecal('mat_decal_sommelier_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = Math.min(w, h) * 0.46;

        ctx.fillStyle = '#2B1810';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.16)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GRAND CRU', cx, cy - h * 0.10, w * 0.64);

        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(h * 0.13)}px Georgia, serif`;
        ctx.fillText('EST · 1892', cx, cy + h * 0.12, w * 0.58);
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.22
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = VINTAGE_PALETTES[applied.vintage] || VINTAGE_PALETTES.ruby_cabernet;
        const wHex = rHex(applied.accentColor, p.wine);
        const mHex = rHex(applied.accentColor, p.meniscus);
        const gHex = rHex(applied.accentColor, p.gem);

        if (matByName.mat_filigree_gold) matByName.mat_filigree_gold.color.set(p.metal);
        if (matByName.mat_filigree_silver) matByName.mat_filigree_silver.color.set(p.silver);
        if (matByName.mat_coaster_wood) matByName.mat_coaster_wood.color.set(p.coasterWood);
        if (matByName.mat_coaster_velvet) matByName.mat_coaster_velvet.color.set(p.velvet);
        if (matByName.mat_garnish_rind) matByName.mat_garnish_rind.color.set(p.citrusRind);
        if (matByName.mat_garnish_pulp) matByName.mat_garnish_pulp.color.set(p.citrusPulp);

        if (matByName.mat_wine_liquid) {
            matByName.mat_wine_liquid.color.set(wHex);
            setDayEmissive(matByName.mat_wine_liquid, wHex, p.dayGlow);
            setNightEmissive(matByName.mat_wine_liquid, wHex, p.nightGlow);
        }
        if (matByName.mat_wine_meniscus) {
            matByName.mat_wine_meniscus.color.set(mHex);
            setDayEmissive(matByName.mat_wine_meniscus, mHex, p.dayGlow * 1.25);
            setNightEmissive(matByName.mat_wine_meniscus, mHex, p.nightGlow * 1.18);
        }
        if (matByName.mat_stem_gem) {
            matByName.mat_stem_gem.color.set(gHex);
            setDayEmissive(matByName.mat_stem_gem, gHex, 0.45);
            setNightEmissive(matByName.mat_stem_gem, gHex, 1.50);
        }
    });

    const evalBowlOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.bowlBaseY) / L.bowlH));
        if (u <= 0.42) {
            const t = u / 0.42;
            const s = t * t * (3 - 2 * t);
            return L.rBowlBottom + (L.rBowlBelly - L.rBowlBottom) * s;
        }
        const t = (u - 0.42) / 0.58;
        const s = t * t * (3 - 2 * t);
        return L.rBowlBelly + (L.rBowlRim - L.rBowlBelly) * s;
    };

    // 1. Sommelier Presentation Coaster Plinth & Velvet Inlay
    const coasterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCoasterOuter * 0.96, 0],
        [L.rCoasterOuter, L.coasterH * 0.45],
        [L.rCoasterOuter * 0.94, L.coasterH],
        [L.rCoasterInner, L.coasterH],
        [L.rCoasterInner * 0.96, L.coasterH * 0.68],
        [0, L.coasterH * 0.68]
    ], 24));
    const coasterMesh = markNamedPart(makeMesh('coaster_wood_base', coasterGeo, matCoasterWood));
    animGroup.add(coasterMesh);
    coasterGeo.dispose();

    const velvetPadGeo = makeLatheProfile([
        [0, L.coasterH * 0.62],
        [L.rCoasterInner * 0.95, L.coasterH * 0.62],
        [L.rCoasterInner * 0.95, L.coasterH + 0.005 * S],
        [0, L.coasterH + 0.005 * S]
    ], 20);
    const velvetPadMesh = markNamedPart(makeMesh('coaster_velvet_pad', velvetPadGeo, matVelvet));
    animGroup.add(velvetPadMesh);
    velvetPadGeo.dispose();

    const coasterBrassRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCoasterOuter * 0.97, L.coasterH * 0.18],
        [L.rCoasterOuter + 0.006 * S, L.coasterH * 0.35],
        [L.rCoasterOuter + 0.006 * S, L.coasterH * 0.82],
        [L.rCoasterOuter * 0.95, L.coasterH * 0.92]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('coaster_brass_rim', coasterBrassRimGeo, matGold)));
    coasterBrassRimGeo.dispose();

    // 2. Faceted Crystal Foot & Stem with Central Diamond Knop
    const footTopY = L.coasterH + L.footH;
    const crystalFootGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.coasterH],
        [L.rFootBase, L.coasterH],
        [L.rFootBase * 0.95, L.coasterH + L.footH * 0.38],
        [L.rFootStep, L.coasterH + L.footH * 0.76],
        [L.rStemCollar * 1.25, footTopY + 0.008 * S],
        [0, footTopY + 0.008 * S]
    ], 16)));
    animGroup.add(markNamedPart(makeMesh('crystal_foot_base', crystalFootGeo, matCrystalSolid)));
    crystalFootGeo.dispose();

    const knopCenterY = footTopY + L.stemH * 0.52;
    const crystalStemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, footTopY],
        [L.rStemCollar, footTopY],
        [L.rStemMin, footTopY + L.stemH * 0.24],
        [L.rStemKnop * 0.72, knopCenterY - 0.022 * S],
        [L.rStemKnop, knopCenterY],
        [L.rStemKnop * 0.72, knopCenterY + 0.022 * S],
        [L.rStemMin, footTopY + L.stemH * 0.80],
        [L.rBowlBottom * 1.05, L.bowlBaseY + 0.012 * S],
        [0, L.bowlBaseY + 0.012 * S]
    ], 14)));
    animGroup.add(markNamedPart(makeMesh('crystal_faceted_stem', crystalStemGeo, matCrystalSolid)));
    crystalStemGeo.dispose();

    // Upper & Lower Stem Brass Ferrules
    const lowerFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, footTopY - 0.003 * S],
        [L.rStemCollar + 0.007 * S, footTopY - 0.003 * S],
        [L.rStemCollar + 0.009 * S, footTopY + 0.015 * S],
        [L.rStemMin + 0.005 * S, footTopY + 0.022 * S],
        [0, footTopY + 0.022 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('stem_lower_ferrule', lowerFerruleGeo, matGold)));
    lowerFerruleGeo.dispose();

    const upperFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bowlBaseY - 0.016 * S],
        [L.rStemMin + 0.006 * S, L.bowlBaseY - 0.016 * S],
        [L.rBowlBottom + 0.009 * S, L.bowlBaseY + 0.006 * S],
        [L.rBowlBottom + 0.014 * S, L.bowlBaseY + L.calyxH],
        [0, L.bowlBaseY + L.calyxH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('stem_upper_calyx_collar', upperFerruleGeo, matGold)));
    upperFerruleGeo.dispose();

    // 3. Core Pivot — Embedded Crystal Stem Knop Heart & Aromatics
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, knopCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: L.idleSpinRpm, spinAxis: 'y' }
    });

    const knopGemRingGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.012 * S],
        [L.rStemKnop + 0.006 * S, -0.005 * S],
        [L.rStemKnop + 0.009 * S, 0],
        [L.rStemKnop + 0.006 * S, 0.005 * S],
        [0, 0.012 * S]
    ], 12)));
    corePivot.add(markNamedPart(makeMesh('stem_knop_jewel_band', knopGemRingGeo, matGem)));
    knopGemRingGeo.dispose();

    // 4. Outer Cut-Crystal Bowl Shell (FrontSide, depthWrite: false)
    const bowlProfile = [];
    const bowlSteps = 12;
    bowlProfile.push([0, L.bowlBaseY]);
    for (let i = 0; i <= bowlSteps; i++) {
        const y = L.bowlBaseY + (i / bowlSteps) * L.bowlH;
        bowlProfile.push([evalBowlOuterR(y), y]);
    }
    const lipBevelR = L.rBowlRim + 0.004 * S;
    bowlProfile.push([lipBevelR, L.rimY + 0.004 * S]);
    bowlProfile.push([L.rBowlRim - L.glassWall, L.rimY + 0.004 * S]);
    for (let i = bowlSteps; i >= 1; i--) {
        const y = L.bowlBaseY + (i / bowlSteps) * L.bowlH;
        const rInner = Math.max(0.008 * S, evalBowlOuterR(y) - L.glassWall);
        bowlProfile.push([rInner, y]);
    }
    bowlProfile.push([0, L.bowlBaseY + 0.012 * S]);

    const outerBowlGeo = makeLatheProfile(bowlProfile, 24);
    const outerBowlMesh = markNamedPart(makeMesh('crystal_bowl_outer', outerBowlGeo, matCrystal, false));
    animGroup.add(outerBowlMesh);
    outerBowlGeo.dispose();

    // Molded Gilded Lip Rim Ring
    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBowlRim - L.glassWall - 0.002 * S, L.rimY - 0.003 * S],
        [L.rBowlRim + 0.006 * S, L.rimY - 0.003 * S],
        [L.rBowlRim + 0.007 * S, L.rimY + 0.006 * S],
        [L.rBowlRim - L.glassWall - 0.002 * S, L.rimY + 0.006 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('crystal_rim_gold_band', lipRimGeo, matGold)));
    lipRimGeo.dispose();

    // 5. Opaque Glossy / Emissive Inner Wine Body + Swirled Meniscus Crown (Zero Z-sort flicker)
    const wineBotY = L.bowlBaseY + 0.018 * S;
    const wineTopY = wineBotY + (L.bowlH - 0.034 * S) * L.fillRatio;
    const wineProfile = [[0, wineBotY]];
    const wineSteps = 9;
    for (let i = 0; i <= wineSteps; i++) {
        const y = wineBotY + (i / wineSteps) * (wineTopY - wineBotY);
        const rLiq = Math.max(0.010 * S, evalBowlOuterR(y) - L.glassWall - 0.003 * S);
        wineProfile.push([rLiq, y]);
    }
    wineProfile.push([0, wineTopY - 0.004 * S]);

    const wineGeo = makeLatheProfile(wineProfile, 22);
    const wineMesh = markNamedPart(makeMesh('wine_inner_liquid', wineGeo, matWine, false));
    animGroup.add(wineMesh);
    wineGeo.dispose();

    const rMeniscus = Math.max(0.018 * S, evalBowlOuterR(wineTopY) - L.glassWall - 0.0035 * S);
    const meniscusGeo = makeLatheProfile([
        [0, wineTopY - 0.005 * S],
        [rMeniscus * 0.72, wineTopY - 0.003 * S],
        [rMeniscus, wineTopY + 0.004 * S],
        [rMeniscus * 0.88, wineTopY + 0.007 * S],
        [0, wineTopY + 0.001 * S]
    ], 22);
    const meniscusMesh = markNamedPart(makeMesh('wine_meniscus_crest', meniscusGeo, matMeniscus, false));
    animGroup.add(meniscusMesh);
    meniscusGeo.dispose();

    // Effervescent Pearl Bubbles Along Meniscus
    const bubbleGeo = makeSmoothBlob(0.0075 * S, { wSeg: 8, hSeg: 6, amp: 0.04, seed: 17 });
    const bubbleCoords = [
        [0.48, 0.25, 1.0],
        [-0.52, 0.30, 0.85],
        [0.18, -0.56, 0.90],
        [-0.24, -0.45, 0.78]
    ];
    for (const [idx, [bx, bz, bs]] of bubbleCoords.entries()) {
        const bMesh = makeMesh(`wine_pearl_bubble_${idx + 1}`, bubbleGeo, matMeniscus, false);
        bMesh.position.set(bx * rMeniscus, wineTopY + 0.003 * S, bz * rMeniscus);
        bMesh.scale.setScalar(bs);
        animGroup.add(bMesh);
    }
    bubbleGeo.dispose();

    // 6. Cut-Crystal Lower Calyx Flutes (8 Sculpted Prismatic Petals around Lower Bowl)
    const fluteCount = 8;
    for (let i = 0; i < fluteCount; i++) {
        const ang = (i / fluteCount) * Math.PI * 2;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const flutePts = [];
        for (let k = 0; k <= 5; k++) {
            const t = k / 5;
            const y = L.bowlBaseY + 0.006 * S + t * (L.bowlH * 0.44);
            const rSurface = evalBowlOuterR(y) + 0.0035 * S * (1 - t * 0.45);
            flutePts.push([c * rSurface, y, s * rSurface]);
        }
        const fluteGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(
            flutePts,
            [0.0065 * S, 0.0095 * S, 0.0085 * S, 0.0065 * S, 0.0045 * S, 0.0025 * S],
            6,
            6,
            { profile: 'd_trim' }
        )));
        const fluteMesh = makeMesh(`crystal_calyx_flute_${i + 1}`, fluteGeo, matCrystalSolid);
        if (i === 0) markNamedPart(fluteMesh);
        animGroup.add(fluteMesh);
        fluteGeo.dispose();
    }

    // 7. Structure Knob: Royal Filigree Cage, Sommelier Medallion Tag & Rim Citrus Garnish
    if (L.hasFiligreeAndGarnish) {
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const ribPts = [];
            const ribSteps = 7;
            for (let k = 0; k <= ribSteps; k++) {
                const t = k / ribSteps;
                const y = L.bowlBaseY + 0.010 * S + t * (L.bowlH * 0.68);
                const rOuter = evalBowlOuterR(y) + 0.0075 * S;
                ribPts.push([c * rOuter, y, s * rOuter]);
            }
            const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(
                ribPts,
                [0.0055 * S, 0.0075 * S, 0.0070 * S, 0.0060 * S, 0.0050 * S, 0.0045 * S, 0.0060 * S, 0.0065 * S],
                10,
                6,
                { profile: 'strap' }
            ));
            const ribMesh = makeMesh(`filigree_cage_rib_${i + 1}`, ribGeo, matGold);
            if (i === 0) markNamedPart(ribMesh);
            animGroup.add(ribMesh);
            ribGeo.dispose();

            const tipY = L.bowlBaseY + 0.010 * S + 0.68 * L.bowlH;
            const tipR = evalBowlOuterR(tipY) + 0.010 * S;
            const gemGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.009 * S, { wSeg: 6, hSeg: 6, amp: 0.02 })));
            const gemStud = makeMesh(`filigree_rib_gem_${i + 1}`, gemGeo, i % 2 === 0 ? matGem : matSilver);
            gemStud.position.set(c * tipR, tipY, s * tipR);
            animGroup.add(gemStud);
            gemGeo.dispose();
        }

        // Equator Filigree Belly Band outside all bowl radii
        const bandY = L.bowlBaseY + L.bowlH * 0.36;
        const rBandInner = evalBowlOuterR(bandY) + 0.003 * S;
        const rBandOuter = rBandInner + 0.0085 * S;
        const bellyBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rBandInner, bandY - 0.009 * S],
            [rBandOuter, bandY - 0.006 * S],
            [rBandOuter + 0.002 * S, bandY],
            [rBandOuter, bandY + 0.006 * S],
            [rBandInner, bandY + 0.009 * S]
        ], 24));
        const bellyBandMesh = markNamedPart(makeMesh('filigree_equator_band', bellyBandGeo, matGold));
        animGroup.add(bellyBandMesh);
        bellyBandGeo.dispose();

        // Hanging Sommelier Seal Medallion on +Z Front (staggered between 45° ribs, outside max outerR)
        const tagTopY = knopCenterY + 0.010 * S;
        const tagBotY = footTopY + 0.020 * S;
        const tagCenterY = (tagTopY + tagBotY) * 0.5;
        const tagZ = Math.max(L.rStemKnop, L.rStemCollar) + 0.022 * S;

        const cordGeo = makeTaperedTube([
            [0, knopCenterY + 0.004 * S, L.rStemKnop + 0.005 * S],
            [0, tagCenterY + 0.018 * S, tagZ - 0.004 * S],
            [0, tagCenterY + 0.008 * S, tagZ]
        ], 0.0035 * S, 6, 6);
        animGroup.add(makeMesh('sommelier_tag_cord', cordGeo, matGold));
        cordGeo.dispose();

        const medallionRadius = 0.028 * S;
        const medallionThick = 0.010 * S;
        const medallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            medallionRadius * 2,
            medallionRadius * 2,
            medallionThick,
            0.004 * S,
            { segments: 2, smoothness: 2.4 }
        ));
        const medallionMesh = markNamedPart(makeMesh('sommelier_seal_medallion', medallionGeo, matCorkTag));
        medallionMesh.position.set(0, tagCenterY, tagZ);
        animGroup.add(medallionMesh);
        medallionGeo.dispose();

        mountSurfaceDecal(
            'decal_sommelier_crest',
            medallionMesh,
            decalSommelierMat,
            [medallionRadius * 1.65, medallionRadius * 1.65],
            { face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto' }
        );

        // Sculpted Citrus Wheel & Cocktail Skewer Perched on the +X Rim
        const garnishPivot = mountPivotAtLocal('garnish_pivot', animGroup, [L.rBowlRim, L.rimY + 0.004 * S, 0]);
        const rCitrus = 0.032 * S;
        const rindGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.005 * S],
            [rCitrus * 0.92, -0.005 * S],
            [rCitrus, 0],
            [rCitrus * 0.92, 0.005 * S],
            [0, 0.005 * S]
        ], 18));
        const rindMesh = markNamedPart(makeMesh('garnish_citrus_rind', rindGeo, matCitrusRind));
        rindMesh.rotation.z = Math.PI * 0.42;
        rindMesh.rotation.y = 0.22;
        rindMesh.position.set(0.006 * S, 0.008 * S, 0);
        garnishPivot.add(rindMesh);
        rindGeo.dispose();

        const pulpGeo = makeLatheProfile([
            [0, -0.0065 * S],
            [rCitrus * 0.78, -0.0065 * S],
            [rCitrus * 0.78, 0.0065 * S],
            [0, 0.0065 * S]
        ], 16);
        const pulpMesh = markNamedPart(makeMesh('garnish_citrus_pulp', pulpGeo, matCitrusPulp));
        pulpMesh.rotation.copy(rindMesh.rotation);
        pulpMesh.position.copy(rindMesh.position);
        garnishPivot.add(pulpMesh);
        pulpGeo.dispose();

        // Gold Cocktail Pick & Ruby Cherry
        const pickGeo = makeTaperedTube([
            [-0.036 * S, -0.022 * S, 0],
            [0.018 * S, 0.034 * S, 0]
        ], [0.0022 * S, 0.0032 * S], 6, 6);
        garnishPivot.add(markNamedPart(makeMesh('garnish_gold_pick', pickGeo, matGold)));
        pickGeo.dispose();

        const pickFinialGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.0075 * S, { wSeg: 6, hSeg: 6, amp: 0.03 })));
        const pickFinialMesh = makeMesh('garnish_pick_finial', pickFinialGeo, matGold);
        pickFinialMesh.position.set(0.020 * S, 0.036 * S, 0);
        garnishPivot.add(pickFinialMesh);
        pickFinialGeo.dispose();

        const cherryGeo = makeSmoothBlob(0.0125 * S, { wSeg: 10, hSeg: 8, amp: 0.04, seed: 31 });
        const cherryMesh = markNamedPart(makeMesh('garnish_maraskino_cherry', cherryGeo, matGem));
        cherryMesh.position.set(-0.012 * S, 0.003 * S, 0);
        garnishPivot.add(cherryMesh);
        cherryGeo.dispose();
    }

    // 8. Required Socket & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.bowlBaseY + L.bowlH * 0.35, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_crystal_wine_glass', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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