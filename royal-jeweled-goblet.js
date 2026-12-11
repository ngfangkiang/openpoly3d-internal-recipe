// Asset: royal_jeweled_goblet | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center
// Royal jeweled chalice with sculpted knop stem, scroll handles, crest medallion, filigree gems & wine fill.

export const meta = {
    id: 'royal_jeweled_goblet',
    name: 'Royal Jeweled Goblet',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_drink', 'treasure_relic'],
    sceneTags: ['goblet', 'chalice', 'cup', 'treasure', 'loot', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.04 },
        hasGemFiligree: { type: 'boolean', group: 'structure', default: true },
        hasDrinkFill: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Gold Chalice', values: { rarity: 'legendary', accentColor: '', cupHeight: 0.44, hasGemFiligree: true, hasDrinkFill: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tavern Silver Cup', values: { rarity: 'rare', accentColor: '', cupHeight: 0.34, hasGemFiligree: false, hasDrinkFill: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Imperial Ceremonial Goblet', values: { rarity: 'legendary', accentColor: '', cupHeight: 0.56, hasGemFiligree: true, hasDrinkFill: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Arcane Moonlit Chalice', values: { rarity: 'epic', accentColor: '#00E5FF', cupHeight: 0.46, hasGemFiligree: true, hasDrinkFill: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Banquet Goblet', values: { rarity: 'epic', accentColor: '#FF9E2C', cupHeight: 0.48, hasGemFiligree: false, hasDrinkFill: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'royal_crown_relic', 'medieval_banquet_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupHeight = clamp(options.cupHeight, 0.34, 0.56, 0.44);
    const hasGemFiligree = options.hasGemFiligree !== undefined ? Boolean(options.hasGemFiligree) : true;
    const hasDrinkFill = options.hasDrinkFill !== undefined ? Boolean(options.hasDrinkFill) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, cupHeight, hasGemFiligree, hasDrinkFill, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { primary: '#B8C4D0', trim: '#525964', velvet: '#2F6FD6', wood: '#6E4726', gem: '#00E5FF', wine: '#6B2D5C' },
        epic: { primary: '#C8A8E0', trim: '#4B3B6B', velvet: '#5A2A82', wood: '#5A3A22', gem: '#A371F7', wine: '#8C1D56' },
        legendary: { primary: '#E0B24C', trim: '#9C6B24', velvet: '#A62639', wood: '#5C381E', gem: '#FF3B6B', wine: '#7A1128' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const gemHex = resolveHex(accentColor, pal.gem);

    const totalH = cupHeight * S;
    const L = strictLayout({
        S,
        totalH,
        footH: totalH * 0.16,
        stemBotY: totalH * 0.145,
        knopY: totalH * 0.31,
        cupBotY: totalH * 0.46,
        cupTopY: totalH,
        rFoot: 0.105 * S,
        rStem: 0.028 * S,
        rKnop: 0.052 * S,
        rCupBase: 0.044 * S,
        rCupBelly: 0.118 * S,
        rCupRim: 0.132 * S,
        wallThick: 0.014 * S,
        rGem: 0.017 * S,
        rBezel: 0.038 * S
    });

    const matMetalPrimary = makeMat('mat_goblet_metal', 'primary_surface', {
        color: pal.primary,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matMetalTrim = makeMat('mat_goblet_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.36,
        metalness: 0.52,
        hdrMetalness: 0.84
    });
    const matVelvet = makeMat('mat_goblet_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_goblet_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matGem = makeMat('mat_goblet_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.10,
        metalness: 0.18,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matWine = makeMat('mat_goblet_wine', 'organic_skin', {
        color: pal.wine,
        roughness: 0.12,
        metalness: 0.06,
        transparent: false,
        depthWrite: true,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 0.65 : 0.08,
        dayEmissive: pal.wine,
        dayEmissiveIntensity: 0.08,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_goblet_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = pal.velvet;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.primary;
        ctx.beginPath();
        ctx.moveTo(cx - rad * 0.44, cy + rad * 0.24);
        ctx.lineTo(cx - rad * 0.50, cy - rad * 0.20);
        ctx.lineTo(cx - rad * 0.20, cy - rad * 0.02);
        ctx.lineTo(cx, cy - rad * 0.38);
        ctx.lineTo(cx + rad * 0.20, cy - rad * 0.02);
        ctx.lineTo(cx + rad * 0.50, cy - rad * 0.20);
        ctx.lineTo(cx + rad * 0.44, cy + rad * 0.24);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy + rad * 0.08, rad * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_goblet_metal) matByName.mat_goblet_metal.color.set(p.primary);
        if (matByName.mat_goblet_trim) matByName.mat_goblet_trim.color.set(p.trim);
        if (matByName.mat_goblet_velvet) matByName.mat_goblet_velvet.color.set(p.velvet);
        if (matByName.mat_goblet_wood) matByName.mat_goblet_wood.color.set(p.wood);
        if (matByName.mat_goblet_gem) {
            matByName.mat_goblet_gem.color.set(g);
            setDayEmissive(matByName.mat_goblet_gem, g, 0.18);
            setNightEmissive(matByName.mat_goblet_gem, g, 1.35);
        }
        if (matByName.mat_goblet_wine) {
            matByName.mat_goblet_wine.color.set(p.wine);
            setDayEmissive(matByName.mat_goblet_wine, p.wine, 0.08);
            setNightEmissive(matByName.mat_goblet_wine, g, 0.65);
        }
    });

    const evalCupOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.cupBotY) / (L.cupTopY - L.cupBotY)));
        if (u < 0.38) {
            const t = u / 0.38;
            return L.rCupBase + (L.rCupBelly - L.rCupBase) * Math.sin(t * Math.PI * 0.5);
        }
        if (u < 0.80) {
            const t = (u - 0.38) / 0.42;
            return L.rCupBelly - 0.008 * S * Math.sin(t * Math.PI);
        }
        const t = (u - 0.80) / 0.20;
        return L.rCupBelly + (L.rCupRim - L.rCupBelly) * (t * t);
    };

    // --- Foot & Velvet Base Pad ---
    const padGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot * 0.94, 0],
        [L.rFoot * 0.96, 0.012 * S],
        [0, 0.012 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('goblet_foot_velvet_pad', padGeo, matVelvet)));
    padGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.008 * S],
        [L.rFoot, 0.008 * S],
        [L.rFoot * 1.02, 0.022 * S],
        [L.rFoot * 0.88, L.footH * 0.45],
        [L.rFoot * 0.54, L.footH * 0.78],
        [L.rStem * 1.38, L.footH],
        [0, L.footH]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('goblet_foot_plinth', footGeo, matMetalPrimary)));
    footGeo.dispose();

    const footBeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFoot * 0.96, 0.016 * S],
        [L.rFoot * 1.07, 0.022 * S],
        [L.rFoot * 1.05, 0.032 * S],
        [L.rFoot * 0.92, 0.034 * S]
    ], 24));
    animGroup.add(makeMesh('goblet_foot_bead_ring', footBeadGeo, matMetalTrim));
    footBeadGeo.dispose();

    // --- Sculpted Stem & Baroque Knop ---
    const lowerStemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.stemBotY],
        [L.rStem * 1.42, L.stemBotY],
        [L.rStem * 1.15, L.stemBotY + (L.knopY - L.stemBotY) * 0.35],
        [L.rStem, L.knopY - 0.022 * S],
        [0, L.knopY - 0.022 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('goblet_stem_lower_flare', lowerStemGeo, matMetalPrimary)));
    lowerStemGeo.dispose();

    const woodSleeveGeo = makeLatheProfile([
        [L.rStem * 0.98, L.stemBotY + 0.016 * S],
        [L.rStem * 1.24, L.stemBotY + 0.022 * S],
        [L.rStem * 1.20, L.knopY - 0.030 * S],
        [L.rStem * 0.96, L.knopY - 0.024 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('goblet_stem_wood_sleeve', woodSleeveGeo, matWood)));
    woodSleeveGeo.dispose();

    const knopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.knopY - 0.032 * S],
        [L.rStem * 1.18, L.knopY - 0.030 * S],
        [L.rKnop, L.knopY],
        [L.rStem * 1.18, L.knopY + 0.030 * S],
        [0, L.knopY + 0.032 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('goblet_stem_knop_core', knopGeo, matMetalPrimary)));
    knopGeo.dispose();

    const knopBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rKnop * 0.94, L.knopY - 0.008 * S],
        [L.rKnop * 1.09, L.knopY - 0.005 * S],
        [L.rKnop * 1.09, L.knopY + 0.005 * S],
        [L.rKnop * 0.94, L.knopY + 0.008 * S]
    ], 20));
    animGroup.add(makeMesh('goblet_stem_knop_band', knopBandGeo, matMetalTrim));
    knopBandGeo.dispose();

    const knopStudGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const stud = makeMesh(`goblet_knop_stud_${i + 1}`, knopStudGeo, matMetalPrimary);
        stud.position.set(Math.cos(a) * L.rKnop * 1.06, L.knopY, Math.sin(a) * L.rKnop * 1.06);
        animGroup.add(stud);
    }
    knopStudGeo.dispose();

    const upperStemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.knopY + 0.022 * S],
        [L.rStem * 1.05, L.knopY + 0.022 * S],
        [L.rStem * 0.96, (L.knopY + L.cupBotY) * 0.52],
        [L.rCupBase * 1.18, L.cupBotY + 0.012 * S],
        [0, L.cupBotY + 0.012 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('goblet_stem_upper_neck', upperStemGeo, matMetalPrimary)));
    upperStemGeo.dispose();

    // --- Hollow Thick-Walled Cup Bowl ---
    const cupPts = [[0, L.cupBotY]];
    const outerSteps = 10;
    for (let i = 0; i <= outerSteps; i++) {
        const y = L.cupBotY + (i / outerSteps) * (L.cupTopY - L.cupBotY);
        cupPts.push([evalCupOuterR(y), y]);
    }
    cupPts.push([L.rCupRim - L.wallThick * 0.45, L.cupTopY + 0.005 * S]);
    cupPts.push([L.rCupRim - L.wallThick, L.cupTopY]);
    const innerSteps = 8;
    const innerFloorY = L.cupBotY + 0.028 * S;
    for (let i = 1; i <= innerSteps; i++) {
        const frac = i / innerSteps;
        const y = L.cupTopY - frac * (L.cupTopY - innerFloorY);
        const rIn = Math.max(0.016 * S, evalCupOuterR(y) - L.wallThick);
        cupPts.push([rIn, y]);
    }
    cupPts.push([0, innerFloorY]);

    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile(cupPts, 28));
    animGroup.add(markNamedPart(makeMesh('goblet_cup_outer_body', cupGeo, matMetalPrimary)));
    cupGeo.dispose();

    const rimY = L.cupTopY - 0.010 * S;
    const rimCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCupRim * 0.96, rimY - 0.008 * S],
        [L.rCupRim * 1.07, rimY],
        [L.rCupRim * 1.06, L.cupTopY + 0.004 * S],
        [L.rCupRim * 0.96, L.cupTopY + 0.004 * S]
    ], 28));
    animGroup.add(makeMesh('goblet_cup_rim_collar', rimCollarGeo, matMetalTrim));
    rimCollarGeo.dispose();

    const waistY = L.cupBotY + (L.cupTopY - L.cupBotY) * 0.14;
    const rWaist = evalCupOuterR(waistY);
    const waistRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rWaist * 0.92, waistY - 0.009 * S],
        [rWaist * 1.12, waistY],
        [rWaist * 0.92, waistY + 0.009 * S]
    ], 24));
    animGroup.add(makeMesh('goblet_cup_waist_ring', waistRingGeo, matMetalTrim));
    waistRingGeo.dispose();

    const upperBandY = L.cupBotY + (L.cupTopY - L.cupBotY) * 0.78;
    const rUpperBand = evalCupOuterR(upperBandY);
    const upperBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rUpperBand * 0.96, upperBandY - 0.009 * S],
        [rUpperBand * 1.06, upperBandY - 0.005 * S],
        [rUpperBand * 1.06, upperBandY + 0.005 * S],
        [rUpperBand * 0.96, upperBandY + 0.009 * S]
    ], 26));
    animGroup.add(makeMesh('goblet_cup_upper_band', upperBandGeo, matMetalTrim));
    upperBandGeo.dispose();

    // --- Twin Sculpted S-Scroll Handles (±X) ---
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const yBot = L.cupBotY + (L.cupTopY - L.cupBotY) * 0.22;
        const yMid = L.cupBotY + (L.cupTopY - L.cupBotY) * 0.56;
        const yTop = L.cupBotY + (L.cupTopY - L.cupBotY) * 0.80;
        const handlePts = [
            [sgn * (evalCupOuterR(yBot) - 0.012 * S), yBot, 0],
            [sgn * (evalCupOuterR(yBot) + 0.036 * S), yBot + 0.018 * S, 0],
            [sgn * (L.rCupBelly + 0.056 * S), yMid, 0],
            [sgn * (evalCupOuterR(yTop) + 0.044 * S), yTop + 0.022 * S, 0],
            [sgn * (evalCupOuterR(yTop) - 0.012 * S), yTop, 0]
        ];
        const handleGeo = makeTaperedTube(handlePts, [0.011 * S, 0.013 * S, 0.014 * S, 0.013 * S, 0.010 * S], 14, 8, {
            profile: 'd_trim',
            normalHint: [0, 0, 1]
        });
        animGroup.add(markNamedPart(makeMesh(`goblet_handle_${side}`, handleGeo, matMetalTrim)));
        handleGeo.dispose();

        const scrollGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
        const scroll = makeMesh(`goblet_handle_scroll_${side}`, scrollGeo, matMetalPrimary);
        scroll.position.set(sgn * (evalCupOuterR(yTop) + 0.038 * S), yTop + 0.028 * S, 0);
        animGroup.add(scroll);
        scrollGeo.dispose();
    }

    // --- Front Royal Crest Medallion (+Z) & Back Relief Boss (-Z) ---
    const crestY = L.cupBotY + (L.cupTopY - L.cupBotY) * 0.48;
    const rCrestHost = evalCupOuterR(crestY);
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S],
        [L.rBezel * 1.05, -0.012 * S],
        [L.rBezel * 1.08, 0.004 * S],
        [L.rBezel * 0.94, 0.012 * S],
        [0, 0.012 * S]
    ], 20));
    bezelGeo.rotateX(Math.PI * 0.5);
    const crestBezel = markNamedPart(makeMesh('goblet_crest_bezel', bezelGeo, matMetalTrim));
    crestBezel.position.set(0, crestY, rCrestHost + 0.002 * S);
    animGroup.add(crestBezel);
    bezelGeo.dispose();

    const decalD = L.rBezel * 1.72;
    mountSurfaceDecal('goblet_crest_emblem', crestBezel, matCrestDecal, [decalD, decalD], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const backBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.018 * S, 0.007 * S, 2, 2.3));
    const backBoss = makeMesh('goblet_back_boss', backBossGeo, matMetalTrim);
    backBoss.position.set(0, crestY, -(rCrestHost + 0.001 * S));
    animGroup.add(backBoss);
    backBossGeo.dispose();

    // --- Optional Filigree Ribs, Faceted Gems & Foot Claws ---
    if (hasGemFiligree) {
        const gemBaseGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
        const gemCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.010 * S],
            [L.rGem * 1.28, -0.008 * S],
            [L.rGem * 1.32, 0.006 * S],
            [L.rGem * 1.02, 0.009 * S],
            [0, 0.004 * S]
        ], 12));
        gemCupGeo.rotateX(Math.PI * 0.5);

        const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.036 * S, 0.005 * S, 2, 2.2));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);

            const ribPts = [];
            for (let k = 0; k <= 6; k++) {
                const y = waistY + (k / 6) * (upperBandY - waistY);
                const r = evalCupOuterR(y) + 0.005 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0065 * S, 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`goblet_filigree_rib_${i + 1}`, ribGeo, matMetalTrim));
            ribGeo.dispose();

            const rGemHost = evalCupOuterR(crestY);
            const cupBezel = makeMesh(`goblet_gem_bezel_${i + 1}`, gemCupGeo, matMetalTrim);
            cupBezel.position.set(c * (rGemHost + 0.003 * S), crestY, s * (rGemHost + 0.003 * S));
            cupBezel.rotation.y = Math.atan2(c, s);
            animGroup.add(cupBezel);

            const gemMesh = markNamedPart(makeMesh(`goblet_faceted_gem_${i + 1}`, gemBaseGeo, matGem));
            gemMesh.position.set(c * (rGemHost + 0.012 * S), crestY, s * (rGemHost + 0.012 * S));
            gemMesh.rotation.y = Math.atan2(c, s);
            gemMesh.scale.set(0.92, 1.25, 0.72);
            animGroup.add(gemMesh);

            const claw = makeMesh(`goblet_foot_claw_${i + 1}`, clawGeo, matMetalTrim);
            claw.position.set(c * L.rFoot * 0.80, L.footH * 0.42, s * L.rFoot * 0.80);
            claw.rotation.y = Math.atan2(c, s);
            claw.rotation.x = 0.42;
            animGroup.add(claw);
        }
        gemBaseGeo.dispose();
        gemCupGeo.dispose();
        clawGeo.dispose();
    }

    // --- Optional Opaque Glossy Wine / Elixir Fill ---
    if (hasDrinkFill) {
        const liqTopY = L.cupTopY - 0.032 * S;
        const rLiqTop = Math.max(0.02 * S, evalCupOuterR(liqTopY) - L.wallThick - 0.0015 * S);
        const liqGeo = makeLatheProfile([
            [0, innerFloorY + 0.004 * S],
            [L.rCupBase * 0.75, innerFloorY + 0.006 * S],
            [L.rCupBelly - L.wallThick - 0.002 * S, (innerFloorY + liqTopY) * 0.55],
            [rLiqTop, liqTopY + 0.003 * S],
            [rLiqTop * 0.78, liqTopY - 0.002 * S],
            [0, liqTopY - 0.004 * S]
        ], 24);
        animGroup.add(markNamedPart(makeMesh('goblet_wine_liquid', liqGeo, matWine, false)));
        liqGeo.dispose();

        const meniscusGeo = makeLatheProfile([
            [rLiqTop * 0.88, liqTopY],
            [rLiqTop * 0.99, liqTopY + 0.004 * S],
            [rLiqTop * 0.95, liqTopY + 0.006 * S],
            [rLiqTop * 0.86, liqTopY + 0.002 * S]
        ], 24);
        animGroup.add(makeMesh('goblet_wine_meniscus_ring', meniscusGeo, matGem, false));
        meniscusGeo.dispose();

        const bubGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        for (const [bi, bx, bz, bs] of [
            [1, 0.032, 0.020, 1.0],
            [2, -0.028, 0.028, 0.82],
            [3, 0.014, -0.036, 0.75],
            [4, -0.038, -0.016, 0.90]
        ]) {
            const bub = makeMesh(`goblet_wine_bubble_${bi}`, bubGeo, matGem, false);
            bub.position.set(bx * S, liqTopY - 0.001 * S, bz * S);
            bub.scale.set(bs, bs * 0.65, bs);
            animGroup.add(bub);
        }
        bubGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_goblet_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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