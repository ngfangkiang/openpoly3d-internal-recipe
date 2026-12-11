// Asset: chalice | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Royal Relic Chalice — sculpted vinyl-chibi treasure goblet with recessed interior, heraldic medallions, optional S-scroll handles & glowing elixir core.

export const meta = {
    id: 'chalice',
    name: 'Royal Relic Chalice',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'treasure_relic'],
    sceneTags: ['chalice', 'goblet', 'relic', 'treasure', 'loot', 'pickup', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasHandles: { type: 'boolean', group: 'structure', default: true },
        hasElixir: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Grail',
            values: { rarity: 'legendary', accentColor: '', cupHeight: 1.0, hasHandles: true, hasElixir: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Silver Goblet',
            values: { rarity: 'rare', accentColor: '', cupHeight: 0.82, hasHandles: false, hasElixir: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Sovereign Sun Chalice',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', cupHeight: 1.20, hasHandles: true, hasElixir: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Starlight Relic',
            values: { rarity: 'epic', accentColor: '#00E5FF', cupHeight: 1.05, hasHandles: true, hasElixir: true, nightMode: true, scale: 1.02 }
        },
        alt_silhouette: {
            label: 'Crimson Sanctuary Cup',
            values: { rarity: 'epic', accentColor: '#FF3B6B', cupHeight: 1.12, hasHandles: false, hasElixir: true, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'golden_aegis_greatsword', 'ornate_royal_crown'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeCanvasDecal, drawCivilizationMotif,
        mountSurfaceDecal, mountPivotAtLocal, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupHeight = clamp(options.cupHeight, 0.82, 1.22, 1.0);
    const hasHandles = options.hasHandles !== undefined ? Boolean(options.hasHandles) : true;
    const hasElixir = options.hasElixir !== undefined ? Boolean(options.hasElixir) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, cupHeight, hasHandles, hasElixir, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { primary: '#C4CFD9', trim: '#708299', velvet: '#274C77', gem: '#2F81F7', elixir: '#4CC9F0' },
        epic: { primary: '#D8B464', trim: '#8A5A3B', velvet: '#5A2A5E', gem: '#A371F7', elixir: '#C77DFF' },
        legendary: { primary: '#E8B84B', trim: '#A86E2A', velvet: '#8C1D35', gem: '#E63946', elixir: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const gemHex = resolveHex(accentColor, pal.gem);
    const elixirHex = resolveHex(accentColor, pal.elixir);

    const footH = 0.068 * S;
    const stemH = 0.145 * S * cupHeight;
    const bowlH = 0.195 * S * cupHeight;
    const stemTopY = footH + stemH;
    const rimY = stemTopY + bowlH;

    const L = strictLayout({
        S,
        cupHeight,
        rFoot: 0.114 * S,
        footH,
        stemH,
        rStem: 0.024 * S,
        knopY: footH + stemH * 0.52,
        rKnop: 0.050 * S,
        stemTopY,
        bowlH,
        rBowlBase: 0.054 * S,
        rBowlMid: 0.110 * S,
        rRim: 0.128 * S,
        wallT: 0.014 * S,
        rimY,
        innerFloorY: stemTopY + 0.036 * S,
        elixirY: rimY - 0.026 * S,
        medallionY: stemTopY + bowlH * 0.54,
        rMedallion: 0.036 * S,
        coreY: rimY + 0.058 * S
    });

    const matGold = makeMat('mat_chalice_gold', 'primary_surface', {
        color: pal.primary,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.92,
        aoMode: 'warm'
    });
    const matTrim = makeMat('mat_chalice_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.86,
        microKind: 'metal',
        aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_chalice_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matGem = makeMat('mat_chalice_gem', 'glass_clear', {
        color: gemHex,
        roughness: 0.10,
        metalness: 0.22,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });
    const matElixir = makeMat('mat_chalice_elixir', 'emissive_core', {
        color: elixirHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: elixirHex,
        emissiveIntensity: nightMode ? 1.45 : 0.34,
        dayEmissive: elixirHex,
        dayEmissiveIntensity: 0.34,
        nightEmissive: elixirHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_chalice_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.velvet,
            primaryColor: pal.primary,
            accentColor: '#FFF6E5',
            transparentBg: false
        });
    }, {
        size: 256,
        roughness: 0.42,
        metalness: 0.28,
        clipCircle: true,
        transparent: true,
        alphaTest: 0.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const gHex = rHex(applied.accentColor, p.gem);
        const eHex = rHex(applied.accentColor, p.elixir);
        if (matByName.mat_chalice_gold) matByName.mat_chalice_gold.color.set(p.primary);
        if (matByName.mat_chalice_trim) matByName.mat_chalice_trim.color.set(p.trim);
        if (matByName.mat_chalice_velvet) matByName.mat_chalice_velvet.color.set(p.velvet);
        if (matByName.mat_chalice_gem) {
            matByName.mat_chalice_gem.color.set(gHex);
            setDayEmissive(matByName.mat_chalice_gem, gHex, 0.18);
            setNightEmissive(matByName.mat_chalice_gem, gHex, 0.85);
        }
        if (matByName.mat_chalice_elixir) {
            matByName.mat_chalice_elixir.color.set(eHex);
            setDayEmissive(matByName.mat_chalice_elixir, eHex, 0.34);
            setNightEmissive(matByName.mat_chalice_elixir, eHex, 1.45);
        }
    });

    const evalBowlOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.stemTopY) / L.bowlH));
        if (u < 0.35) {
            const t = u / 0.35;
            return L.rBowlBase + (L.rBowlMid - L.rBowlBase) * Math.sin(t * Math.PI * 0.5);
        }
        if (u < 0.78) {
            const t = (u - 0.35) / 0.43;
            return L.rBowlMid + (L.rBowlMid * 1.05 - L.rBowlMid) * t;
        }
        const t = (u - 0.78) / 0.22;
        return L.rBowlMid * 1.05 + (L.rRim - L.rBowlMid * 1.05) * (t * t);
    };

    const segLathe = lodSeg(24, 14);
    const segDetail = lodSeg(14, 8);

    // 1. Matte Velvet Base Cushion (grounds chalice + ensures high PBR roughness spread)
    const padGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot * 0.92, 0],
        [L.rFoot * 0.94, 0.010 * S],
        [L.rFoot * 0.86, 0.015 * S],
        [0, 0.015 * S]
    ], segLathe);
    animGroup.add(markNamedPart(makeMesh('chalice_velvet_pad', padGeo, matVelvet)));
    padGeo.dispose();

    // 2. Stepped Pedestal Foot
    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.008 * S],
        [L.rFoot, 0.008 * S],
        [L.rFoot, 0.022 * S],
        [L.rFoot * 0.91, 0.030 * S],
        [L.rFoot * 0.78, 0.046 * S],
        [L.rFoot * 0.52, L.footH * 0.88],
        [L.rStem * 1.48, L.footH],
        [0, L.footH]
    ], segLathe));
    animGroup.add(markNamedPart(makeMesh('chalice_foot_base', footGeo, matGold)));
    footGeo.dispose();

    const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFoot * 0.86, 0.020 * S],
        [L.rFoot * 1.04, 0.020 * S],
        [L.rFoot * 1.04, 0.029 * S],
        [L.rFoot * 0.86, 0.029 * S]
    ], segLathe));
    animGroup.add(makeMesh('chalice_foot_trim_ring', footRingGeo, matTrim));
    footRingGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rv = makeMesh(`chalice_foot_rivet_${i + 1}`, rivetGeo, matTrim);
        rv.position.set(Math.cos(a) * L.rFoot * 0.86, 0.033 * S, Math.sin(a) * L.rFoot * 0.86);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // 3. Fluted Stem & Central Knop
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.footH - 0.008 * S],
        [L.rStem * 1.38, L.footH],
        [L.rStem * 1.04, L.footH + L.stemH * 0.24],
        [L.rStem * 1.18, L.knopY - 0.024 * S],
        [L.rStem * 1.18, L.knopY + 0.024 * S],
        [L.rStem * 0.96, L.footH + L.stemH * 0.78],
        [L.rBowlBase * 0.92, L.stemTopY + 0.010 * S],
        [0, L.stemTopY + 0.010 * S]
    ], segDetail));
    animGroup.add(markNamedPart(makeMesh('chalice_stem_shaft', stemGeo, matGold)));
    stemGeo.dispose();

    const knopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.knopY - 0.028 * S],
        [L.rStem * 1.35, L.knopY - 0.026 * S],
        [L.rKnop * 0.92, L.knopY - 0.014 * S],
        [L.rKnop, L.knopY],
        [L.rKnop * 0.92, L.knopY + 0.014 * S],
        [L.rStem * 1.35, L.knopY + 0.026 * S],
        [0, L.knopY + 0.028 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('chalice_stem_knop', knopGeo, matTrim)));
    knopGeo.dispose();

    for (const [tag, dy] of [['lower', -0.028 * S], ['upper', 0.028 * S]]) {
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rStem * 0.95, L.knopY + dy - 0.006 * S],
            [L.rStem * 1.62, L.knopY + dy - 0.004 * S],
            [L.rStem * 1.62, L.knopY + dy + 0.004 * S],
            [L.rStem * 0.95, L.knopY + dy + 0.006 * S]
        ], segDetail));
        animGroup.add(makeMesh(`chalice_knop_collar_${tag}`, collarGeo, matGold));
        collarGeo.dispose();
    }

    // 4 Bezel-Set Gemstones around Central Knop
    const knopBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.016 * S, 0.006 * S], [0.012 * S, 0.010 * S], [0, 0.008 * S]
    ], 8));
    const knopGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const c = Math.cos(a), s = Math.sin(a);
        const bezel = makeMesh(`chalice_knop_bezel_${i + 1}`, knopBezelGeo, matGold);
        bezel.position.set(c * (L.rKnop - 0.002 * S), L.knopY, s * (L.rKnop - 0.002 * S));
        bezel.rotation.set(0, -a, -Math.PI * 0.5);
        animGroup.add(bezel);

        const gem = makeMesh(`chalice_knop_gem_${i + 1}`, knopGemGeo, matGem);
        gem.position.set(c * (L.rKnop + 0.007 * S), L.knopY, s * (L.rKnop + 0.007 * S));
        gem.scale.set(0.85, 1.15, 0.85);
        animGroup.add(gem);
    }
    knopBezelGeo.dispose();
    knopGemGeo.dispose();

    // 4. Sculpted Double-Walled Chalice Bowl (Watertight Outer & Inner Cavity)
    const bowlPts = [[0, L.stemTopY - 0.006 * S]];
    const bowlSteps = 10;
    for (let i = 0; i <= bowlSteps; i++) {
        const y = L.stemTopY + (i / bowlSteps) * L.bowlH;
        bowlPts.push([evalBowlOuterR(y), y]);
    }
    bowlPts.push(
        [L.rRim + 0.004 * S, L.rimY + 0.004 * S],
        [L.rRim - L.wallT * 0.45, L.rimY + 0.008 * S],
        [L.rRim - L.wallT, L.rimY - 0.002 * S],
        [L.rBowlMid - L.wallT * 1.15, L.stemTopY + L.bowlH * 0.52],
        [L.rBowlBase * 0.68, L.innerFloorY + 0.012 * S],
        [0, L.innerFloorY]
    );
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlPts, segLathe));
    animGroup.add(markNamedPart(makeMesh('chalice_cup_bowl', bowlGeo, matGold)));
    bowlGeo.dispose();

    // Bowl Rim Lip & Waist Trim Bands
    const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRim - 0.004 * S, L.rimY - 0.014 * S],
        [L.rRim + 0.009 * S, L.rimY - 0.010 * S],
        [L.rRim + 0.011 * S, L.rimY - 0.001 * S],
        [L.rRim - 0.002 * S, L.rimY + 0.004 * S]
    ], segLathe));
    animGroup.add(markNamedPart(makeMesh('chalice_rim_collar', rimBandGeo, matTrim)));
    rimBandGeo.dispose();

    const bandY = L.stemTopY + L.bowlH * 0.34;
    const bandR = evalBowlOuterR(bandY);
    const bellyBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [bandR - 0.004 * S, bandY - 0.010 * S],
        [bandR + 0.008 * S, bandY - 0.007 * S],
        [bandR + 0.008 * S, bandY + 0.007 * S],
        [bandR - 0.004 * S, bandY + 0.010 * S]
    ], segLathe));
    animGroup.add(makeMesh('chalice_belly_band', bellyBandGeo, matTrim));
    bellyBandGeo.dispose();

    // 6 Sculpted Calyx Relief Ribs cradling the lower bowl
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const c = Math.cos(a), s = Math.sin(a);
        const ribPts = [];
        for (let k = 0; k <= 5; k++) {
            const y = L.stemTopY + 0.004 * S + (k / 5) * (L.bowlH * 0.36);
            const r = evalBowlOuterR(y) + 0.004 * S;
            ribPts.push([c * r, y, s * r]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.008 * S, 0.010 * S, 0.007 * S, 0.004 * S], 8, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`chalice_calyx_rib_${i + 1}`, ribGeo, matTrim));
        ribGeo.dispose();
    }

    // 4 Staggered Upper Bowl Jewels (45°, 135°, 225°, 315° — clear of ±X handles & ±Z crests)
    const rimGemY = L.stemTopY + L.bowlH * 0.72;
    const rimGemR = evalBowlOuterR(rimGemY);
    const rimBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.017 * S, 0.005 * S], [0.013 * S, 0.009 * S], [0, 0.007 * S]
    ], 8));
    const rimJewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0115 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(a), s = Math.sin(a);
        const bezel = makeMesh(`chalice_bowl_bezel_${i + 1}`, rimBezelGeo, matTrim);
        bezel.position.set(c * (rimGemR - 0.002 * S), rimGemY, s * (rimGemR - 0.002 * S));
        bezel.rotation.set(0, -a, -Math.PI * 0.5);
        animGroup.add(bezel);

        const jewel = makeMesh(`chalice_bowl_gem_${i + 1}`, rimJewelGeo, matGem);
        jewel.position.set(c * (rimGemR + 0.006 * S), rimGemY, s * (rimGemR + 0.006 * S));
        animGroup.add(jewel);
    }
    rimBezelGeo.dispose();
    rimJewelGeo.dispose();

    // 5. Front (+Z) & Back (-Z) Royal Heraldic Medallions with Circular Surface Decals
    const medR = evalBowlOuterR(L.medallionY);
    const medPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rMedallion * 1.12, 0],
        [L.rMedallion * 1.12, 0.008 * S],
        [L.rMedallion * 0.96, 0.012 * S],
        [0, 0.012 * S]
    ], 16));
    for (const [sideTag, sgn] of [['front', 1], ['back', -1]]) {
        const plate = makeMesh(`chalice_crest_medallion_${sideTag}`, medPlateGeo, matTrim);
        plate.position.set(0, L.medallionY, sgn * (medR - 0.004 * S));
        plate.rotation.x = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        animGroup.add(markNamedPart(plate));

        mountSurfaceDecal(`chalice_crest_decal_${sideTag}`, plate, matCrest, [L.rMedallion * 1.66, L.rMedallion * 1.66], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0045,
            parent: plate
        });
    }
    medPlateGeo.dispose();

    // 6. Optional Dual S-Scroll Royal Handles (Structure Knob: hasHandles)
    if (hasHandles) {
        const yTop = L.rimY - 0.030 * S;
        const yBot = L.stemTopY + 0.044 * S;
        const rTop = evalBowlOuterR(yTop);
        const rBot = evalBowlOuterR(yBot);
        const mountRosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.018 * S, 0.006 * S], [0.013 * S, 0.010 * S], [0, 0.010 * S]
        ], 10));
        const finialGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const handlePts = [
                [sgn * (rTop - 0.008 * S), yTop, 0],
                [sgn * (rTop + 0.036 * S), yTop + 0.014 * S, 0],
                [sgn * (L.rRim + 0.068 * S), L.stemTopY + L.bowlH * 0.68, 0],
                [sgn * (L.rRim + 0.046 * S), L.stemTopY + L.bowlH * 0.36, 0],
                [sgn * (rBot + 0.022 * S), yBot + 0.006 * S, 0],
                [sgn * (rBot - 0.008 * S), yBot, 0]
            ];
            const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(
                handlePts,
                [0.010 * S, 0.012 * S, 0.010 * S, 0.009 * S, 0.008 * S],
                14,
                8,
                { profile: 'strap', aspect: 0.72, normalHint: [0, 0, 1] }
            ));
            animGroup.add(markNamedPart(makeMesh(`chalice_handle_${tag}`, handleGeo, matGold)));
            handleGeo.dispose();

            const topRosette = makeMesh(`chalice_handle_mount_top_${tag}`, mountRosetteGeo, matTrim);
            topRosette.position.set(sgn * (rTop - 0.003 * S), yTop, 0);
            topRosette.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(topRosette);

            const botRosette = makeMesh(`chalice_handle_mount_bot_${tag}`, mountRosetteGeo, matTrim);
            botRosette.position.set(sgn * (rBot - 0.003 * S), yBot, 0);
            botRosette.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(botRosette);

            const finial = makeMesh(`chalice_handle_finial_${tag}`, finialGeo, matTrim);
            finial.position.set(sgn * (rTop + 0.036 * S), yTop + 0.024 * S, 0);
            animGroup.add(finial);
        }
        mountRosetteGeo.dispose();
        finialGeo.dispose();
    }

    // 7. Optional Sacred Elixir & Orbiting Relic Core (Structure Knob: hasElixir)
    if (hasElixir) {
        const rElixir = evalBowlOuterR(L.elixirY) - L.wallT * 0.92;
        const elixirGeo = makeLatheProfile([
            [0, L.innerFloorY + 0.004 * S],
            [rElixir * 0.78, L.innerFloorY + 0.016 * S],
            [rElixir, L.elixirY],
            [rElixir * 0.62, L.elixirY + 0.005 * S],
            [rElixir * 0.25, L.elixirY + 0.002 * S],
            [0, L.elixirY + 0.006 * S]
        ], segLathe);
        animGroup.add(markNamedPart(makeMesh('chalice_elixir_liquid', elixirGeo, matElixir, false)));
        elixirGeo.dispose();

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: {
                spinRpm: roleProfile.idleMotion?.spinRpm || 18,
                spinAxis: 'y',
                bobAmpMeters: 0.012 * S,
                bobHz: 0.85
            }
        });

        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
        const crystalMesh = markNamedPart(makeMesh('chalice_relic_crystal', crystalGeo, matElixir, false));
        crystalMesh.scale.set(0.75, 1.38, 0.75);
        crystalMesh.userData.allowFloat = true;
        corePivot.add(crystalMesh);
        crystalGeo.dispose();

        const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0));
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const mote = makeMesh(`chalice_mana_mote_${i + 1}`, moteGeo, matGem, false);
            mote.position.set(Math.cos(a) * 0.056 * S, (i - 1) * 0.012 * S, Math.sin(a) * 0.056 * S);
            mote.userData.allowFloat = true;
            corePivot.add(mote);
        }
        moteGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.stemTopY + L.bowlH * 0.35, 0], [0, 0, 0], { provides: 'pickup' });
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