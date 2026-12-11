// Asset: jeweled_goblet | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Royal jeweled chalice with hollow gold bowl, velvet-wrapped knop, faceted gem gallery, and optional filigree handles/wine.
export const meta = {
    id: 'jeweled_goblet',
    name: 'Jeweled Royal Goblet',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'treasure_relic', 'royal_chalice'],
    sceneTags: ['goblet', 'chalice', 'jeweled', 'treasure', 'loot', 'pickup', 'royal', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.24, step: 0.06 },
        hasCrownAndHandles: { type: 'boolean', group: 'structure', default: true },
        hasWineFill: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sovereign Ruby Chalice',
            values: { rarity: 'legendary', accentColor: '', cupHeight: 1.0, hasCrownAndHandles: true, hasWineFill: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Squire Silver Goblet',
            values: { rarity: 'rare', accentColor: '', cupHeight: 0.84, hasCrownAndHandles: false, hasWineFill: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Imperial Coronation Cup',
            values: { rarity: 'legendary', accentColor: '', cupHeight: 1.22, hasCrownAndHandles: true, hasWineFill: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Astral Sapphire Relic',
            values: { rarity: 'epic', accentColor: '#00E5FF', cupHeight: 1.06, hasCrownAndHandles: true, hasWineFill: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Handleless Amethyst Cup',
            values: { rarity: 'epic', accentColor: '#FF3B6B', cupHeight: 0.94, hasCrownAndHandles: false, hasWineFill: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'royal_signet_crown', 'ornate_silver_platter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupHeight = clamp(options.cupHeight, 0.82, 1.24, 1.0);
    const hasCrownAndHandles = options.hasCrownAndHandles !== undefined ? Boolean(options.hasCrownAndHandles) : true;
    const hasWineFill = options.hasWineFill !== undefined ? Boolean(options.hasWineFill) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, cupHeight, hasCrownAndHandles, hasWineFill, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { gold: '#B8C4D0', trim: '#7A8699', velvet: '#244A85', gem: '#2F81F7', wine: '#5B1A38', pearl: '#F2F6FA' },
        epic: { gold: '#D4A24C', trim: '#9B6B2E', velvet: '#4A2268', gem: '#A371F7', wine: '#68163B', pearl: '#FFF6E5' },
        legendary: { gold: '#E2B34B', trim: '#A87428', velvet: '#7E1B2B', gem: '#E82C54', wine: '#7A1128', pearl: '#FFF6E5' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        H: cupHeight,
        rFootBase: 0.106 * S,
        footTopY: 0.088 * S * cupHeight,
        rStem: 0.028 * S,
        rKnop: 0.052 * S,
        knopY: 0.152 * S * cupHeight,
        cupBaseY: 0.214 * S * cupHeight,
        cupMidY: 0.308 * S * cupHeight,
        rimY: 0.418 * S * cupHeight,
        rCupBase: 0.048 * S,
        rCupBelly: 0.118 * S,
        rCupRim: 0.132 * S,
        rGemHero: 0.024 * S,
        rGemSmall: 0.014 * S,
        rPearl: 0.011 * S,
        hasCrownAndHandles,
        hasWineFill
    });

    const matGold = makeMat('mat_goblet_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_goblet_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86,
        microKind: 'metal', weathering: 'subtle'
    });
    const matVelvet = makeMat('mat_goblet_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matPearl = makeMat('mat_goblet_pearl', 'primary_surface', {
        color: pal.pearl, roughness: 0.38, metalness: 0.10, hdrClearcoat: 0.5
    });
    const matWine = makeMat('mat_goblet_wine', 'primary_surface', {
        color: pal.wine, roughness: 0.12, metalness: 0.08,
        clearcoat: 0.85, clearcoatRoughness: 0.10, aoMode: 'warm'
    });
    const matGem = makeMat('mat_goblet_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.26,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.26,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_goblet_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.velvet;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.24);
        ctx.lineTo(cx + w * 0.12, cy - h * 0.04);
        ctx.lineTo(cx + w * 0.24, cy - h * 0.16);
        ctx.lineTo(cx + w * 0.18, cy + h * 0.16);
        ctx.lineTo(cx - w * 0.18, cy + h * 0.16);
        ctx.lineTo(cx - w * 0.24, cy - h * 0.16);
        ctx.lineTo(cx - w * 0.12, cy - h * 0.04);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.pearl;
        ctx.font = `bold ${Math.round(h * 0.13)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('REX', cx, cy + h * 0.28, w * 0.46);
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_goblet_gold) matByName.mat_goblet_gold.color.set(p.gold);
        if (matByName.mat_goblet_trim) matByName.mat_goblet_trim.color.set(p.trim);
        if (matByName.mat_goblet_velvet) matByName.mat_goblet_velvet.color.set(p.velvet);
        if (matByName.mat_goblet_wine) matByName.mat_goblet_wine.color.set(p.wine);
        if (matByName.mat_goblet_pearl) matByName.mat_goblet_pearl.color.set(p.pearl);
        if (matByName.mat_goblet_gem) {
            matByName.mat_goblet_gem.color.set(g);
            setDayEmissive(matByName.mat_goblet_gem, g, 0.26);
            setNightEmissive(matByName.mat_goblet_gem, g, 1.35);
        }
    });

    const evalCupOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.cupBaseY) / (L.rimY - L.cupBaseY)));
        if (u < 0.48) {
            const k = u / 0.48;
            return L.rCupBase + (L.rCupBelly - L.rCupBase) * Math.sin(k * Math.PI * 0.5);
        }
        const k = (u - 0.48) / 0.52;
        return L.rCupBelly * (1.0 - 0.06 * Math.sin(k * Math.PI)) + (L.rCupRim - L.rCupBelly) * (k * k);
    };

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFootBase, 0],
        [L.rFootBase * 1.02, 0.014 * S * L.H],
        [L.rFootBase * 0.90, 0.026 * S * L.H],
        [L.rFootBase * 0.78, 0.046 * S * L.H],
        [L.rFootBase * 0.52, 0.068 * S * L.H],
        [L.rStem * 1.45, L.footTopY],
        [0, L.footTopY]
    ], lodSeg(22, 14)));
    animGroup.add(markNamedPart(makeMesh('goblet_foot_base', footGeo, matGold)));
    footGeo.dispose();

    const footVelvetGeo = makeLatheProfile([
        [L.rFootBase * 0.88, 0.015 * S * L.H],
        [L.rFootBase * 0.96, 0.018 * S * L.H],
        [L.rFootBase * 0.94, 0.030 * S * L.H],
        [L.rFootBase * 0.84, 0.032 * S * L.H]
    ], lodSeg(20, 14));
    animGroup.add(makeMesh('goblet_foot_velvet_band', footVelvetGeo, matVelvet));
    footVelvetGeo.dispose();

    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.footTopY - 0.010 * S],
        [L.rStem * 1.35, L.footTopY - 0.008 * S],
        [L.rStem * 0.92, L.footTopY + 0.022 * S * L.H],
        [L.rKnop * 0.82, L.knopY - 0.024 * S * L.H],
        [L.rKnop * 0.88, L.knopY],
        [L.rKnop * 0.82, L.knopY + 0.024 * S * L.H],
        [L.rStem * 0.96, L.cupBaseY - 0.020 * S * L.H],
        [L.rCupBase * 0.92, L.cupBaseY + 0.014 * S],
        [0, L.cupBaseY + 0.014 * S]
    ], lodSeg(18, 12)));
    animGroup.add(markNamedPart(makeMesh('goblet_stem_shaft', stemGeo, matGold)));
    stemGeo.dispose();

    const knopVelvetGeo = makeLatheProfile([
        [L.rKnop * 0.78, L.knopY - 0.022 * S * L.H],
        [L.rKnop * 1.04, L.knopY - 0.012 * S * L.H],
        [L.rKnop * 1.08, L.knopY],
        [L.rKnop * 1.04, L.knopY + 0.012 * S * L.H],
        [L.rKnop * 0.78, L.knopY + 0.022 * S * L.H]
    ], lodSeg(18, 12));
    animGroup.add(markNamedPart(makeMesh('goblet_knop_velvet_grip', knopVelvetGeo, matVelvet)));
    knopVelvetGeo.dispose();

    for (const [tag, yOff] of [['bot', -0.024], ['top', 0.024]]) {
        const yC = L.knopY + yOff * S * L.H;
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rStem * 0.95, yC - 0.008 * S],
            [L.rKnop * 0.92, yC - 0.004 * S],
            [L.rKnop * 0.92, yC + 0.005 * S],
            [L.rStem * 0.95, yC + 0.008 * S]
        ], lodSeg(16, 12)));
        animGroup.add(makeMesh(`goblet_knop_collar_${tag}`, collarGeo, matTrim));
        collarGeo.dispose();
    }

    const cupPts = [[0, L.cupBaseY]];
    const cupSteps = 10;
    for (let i = 0; i <= cupSteps; i++) {
        const y = L.cupBaseY + (i / cupSteps) * (L.rimY - L.cupBaseY);
        cupPts.push([evalCupOuterR(y), y]);
    }
    cupPts.push([L.rCupRim * 1.04, L.rimY + 0.006 * S]);
    cupPts.push([L.rCupRim * 0.92, L.rimY + 0.008 * S]);
    for (let i = cupSteps - 1; i >= 1; i--) {
        const y = L.cupBaseY + 0.026 * S + (i / cupSteps) * (L.rimY - L.cupBaseY - 0.026 * S);
        cupPts.push([Math.max(0.012 * S, evalCupOuterR(y) - 0.014 * S), y]);
    }
    cupPts.push([0, L.cupBaseY + 0.030 * S]);
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile(cupPts, lodSeg(24, 16)));
    animGroup.add(markNamedPart(makeMesh('goblet_cup_bowl', cupGeo, matGold)));
    cupGeo.dispose();

    const beltY0 = L.cupMidY - 0.020 * S * L.H;
    const beltY1 = L.cupMidY + 0.020 * S * L.H;
    const rBelt = evalCupOuterR(L.cupMidY);
    const cupBeltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [evalCupOuterR(beltY0) - 0.004 * S, beltY0],
        [rBelt + 0.009 * S, beltY0 + 0.006 * S],
        [rBelt + 0.011 * S, L.cupMidY],
        [rBelt + 0.009 * S, beltY1 - 0.006 * S],
        [evalCupOuterR(beltY1) - 0.004 * S, beltY1]
    ], lodSeg(24, 16)));
    animGroup.add(markNamedPart(makeMesh('goblet_cup_belt', cupBeltGeo, matTrim)));
    cupBeltGeo.dispose();

    const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCupRim * 0.96, L.rimY - 0.018 * S],
        [L.rCupRim * 1.06, L.rimY - 0.012 * S],
        [L.rCupRim * 1.07, L.rimY + 0.003 * S],
        [L.rCupRim * 0.97, L.rimY + 0.006 * S]
    ], lodSeg(24, 16)));
    animGroup.add(makeMesh('goblet_rim_collar', rimBandGeo, matTrim));
    rimBandGeo.dispose();

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rGemHero * 1.24, Math.sin(a) * L.rGemHero * 1.24]);
    }
    const heroBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
    const heroGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGemHero, 1)));
    const smallBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGemSmall * 1.26, 0], [L.rGemSmall * 1.18, 0.010 * S], [0, 0.010 * S]
    ], 8));
    const smallGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGemSmall, 0)));

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const rHost = rBelt + 0.006 * S;
        const bezel = makeMesh(`goblet_cup_bezel_${i + 1}`, heroBezelGeo, matTrim);
        bezel.position.set(s * rHost, L.cupMidY, c * rHost);
        bezel.rotation.y = ang;
        animGroup.add(bezel);

        const gem = makeMesh(`goblet_cup_gem_${i + 1}`, heroGemGeo, matGem);
        gem.position.set(s * (rHost + 0.008 * S), L.cupMidY, c * (rHost + 0.008 * S));
        gem.rotation.y = ang;
        gem.scale.set(0.95, 1.12, 0.62);
        animGroup.add(i === 0 ? markNamedPart(gem) : gem);
    }

    for (let i = 0; i < 6; i++) {
        const ang = ((i + 0.5) / 6) * Math.PI * 2;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const rFootGem = L.rFootBase * 0.72;
        const yFootGem = 0.044 * S * L.H;
        const fBezel = makeMesh(`goblet_foot_bezel_${i + 1}`, smallBezelGeo, matTrim);
        fBezel.position.set(s * rFootGem, yFootGem, c * rFootGem);
        fBezel.rotation.set(0.62, ang, 0, 'YXZ');
        animGroup.add(fBezel);

        const fGem = makeMesh(`goblet_foot_gem_${i + 1}`, smallGemGeo, matGem);
        fGem.position.set(s * (rFootGem + 0.006 * S), yFootGem + 0.005 * S, c * (rFootGem + 0.006 * S));
        fGem.rotation.set(0.62, ang, 0, 'YXZ');
        fGem.scale.set(0.95, 0.75, 0.95);
        animGroup.add(fGem);
    }

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5) * Math.PI;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const rKnopGem = L.rKnop * 1.04;
        const kGem = makeMesh(`goblet_knop_gem_${i + 1}`, smallGemGeo, matGem);
        kGem.position.set(s * rKnopGem, L.knopY, c * rKnopGem);
        kGem.rotation.y = ang;
        kGem.scale.set(0.88, 0.88, 0.65);
        animGroup.add(kGem);
    }

    heroBezelGeo.dispose();
    heroGemGeo.dispose();
    smallBezelGeo.dispose();
    smallGemGeo.dispose();

    const pearlGeo = new THREE.SphereGeometry(L.rPearl, 10, 8);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const rP = L.rCupRim * 1.05;
        const pearl = makeMesh(`goblet_rim_pearl_${i + 1}`, pearlGeo, matPearl);
        pearl.position.set(Math.sin(ang) * rP, L.rimY - 0.005 * S, Math.cos(ang) * rP);
        animGroup.add(pearl);
    }
    pearlGeo.dispose();

    const crestY = L.cupMidY + 0.056 * S * L.H;
    const crestPlaqueGeo = makeRoundedBox(0.054 * S, 0.054 * S, 0.014 * S, 0.006 * S, 1, 2.4);
    const crestPlaque = makeMesh('goblet_crest_plaque', crestPlaqueGeo, matGold);
    crestPlaque.position.set(0, crestY, evalCupOuterR(crestY) + 0.003 * S);
    animGroup.add(markNamedPart(crestPlaque));
    crestPlaqueGeo.dispose();
    mountSurfaceDecal('goblet_crest_decal', crestPlaque, matCrestDecal, [0.044 * S, 0.044 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    if (hasWineFill) {
        const wineY = L.rimY - 0.044 * S * L.H;
        const rWineTop = Math.max(0.02 * S, evalCupOuterR(wineY) - 0.018 * S);
        const rWineBot = Math.max(0.016 * S, L.rCupBase - 0.014 * S);
        const wineGeo = makeLatheProfile([
            [0, L.cupBaseY + 0.034 * S],
            [rWineBot, L.cupBaseY + 0.036 * S],
            [rWineTop * 0.92, (L.cupBaseY + wineY) * 0.54],
            [rWineTop, wineY + 0.004 * S],
            [rWineTop * 0.84, wineY - 0.003 * S],
            [0, wineY - 0.004 * S]
        ], lodSeg(20, 14));
        animGroup.add(markNamedPart(makeMesh('goblet_wine_liquid', wineGeo, matWine, false)));
        wineGeo.dispose();

        const dropGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        for (const [di, dx, dz, ds] of [
            [1, 0.032, 0.022, 1.0],
            [2, -0.028, -0.018, 0.82],
            [3, 0.012, -0.034, 0.72]
        ]) {
            const drop = makeMesh(`goblet_wine_shimmer_${di}`, dropGeo, matPearl, false);
            drop.position.set(dx * S, wineY - 0.002 * S, dz * S);
            drop.scale.set(ds, ds * 0.45, ds);
            animGroup.add(drop);
        }
        dropGeo.dispose();
    }

    if (hasCrownAndHandles) {
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const hTopY = L.rimY - 0.024 * S * L.H;
            const hBotY = L.cupBaseY + 0.034 * S * L.H;
            const rTop = evalCupOuterR(hTopY);
            const rBot = evalCupOuterR(hBotY);
            const handlePts = [
                [sgn * (rTop - 0.010 * S), hTopY, 0],
                [sgn * (rTop + 0.044 * S), hTopY + 0.012 * S, 0],
                [sgn * (L.rCupBelly + 0.068 * S), L.cupMidY + 0.020 * S * L.H, 0],
                [sgn * (L.rCupBelly + 0.042 * S), L.cupMidY - 0.038 * S * L.H, 0],
                [sgn * (rBot + 0.024 * S), hBotY + 0.004 * S, 0],
                [sgn * (rBot - 0.010 * S), hBotY, 0]
            ];
            const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(
                handlePts,
                [0.010 * S, 0.013 * S, 0.011 * S, 0.010 * S, 0.011 * S, 0.009 * S],
                14, 8, { profile: 'd_trim', aspect: 1.25 }
            ));
            animGroup.add(markNamedPart(makeMesh(`goblet_handle_${side}`, handleGeo, matGold)));
            handleGeo.dispose();

            const voluteGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.016 * S, 0.006 * S, 8, 14));
            const volute = makeMesh(`goblet_handle_volute_${side}`, voluteGeo, matTrim);
            volute.position.set(sgn * (rTop + 0.034 * S), hTopY + 0.018 * S, 0);
            animGroup.add(volute);
            voluteGeo.dispose();

            const hGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGemSmall * 0.92, 0)));
            const hGem = makeMesh(`goblet_handle_gem_${side}`, hGemGeo, matGem);
            hGem.position.set(sgn * (L.rCupBelly + 0.072 * S), L.cupMidY + 0.020 * S * L.H, 0);
            hGem.scale.set(0.65, 1.0, 1.0);
            animGroup.add(hGem);
            hGemGeo.dispose();
        }

        for (let i = 0; i < 8; i++) {
            const ang = ((i + 0.5) / 8) * Math.PI * 2;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 5; k++) {
                const y = L.cupBaseY + 0.008 * S + (k / 5) * (L.cupMidY - L.cupBaseY - 0.024 * S);
                const r = evalCupOuterR(y) + 0.004 * S;
                ribPts.push([s * r, y, c * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, [0.005 * S, 0.008 * S, 0.009 * S, 0.008 * S, 0.006 * S, 0.004 * S], 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`goblet_lotus_rib_${i + 1}`, ribGeo, matTrim));
            ribGeo.dispose();
        }

        const finialGeo = new THREE.SphereGeometry(L.rPearl * 0.82, 8, 6);
        for (let i = 0; i < 6; i++) {
            const ang0 = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const span = (Math.PI * 2) / 6;
            const archPts = [];
            for (let k = 0; k <= 4; k++) {
                const t = k / 4;
                const a = ang0 + (t - 0.5) * span * 0.72;
                const lift = Math.sin(t * Math.PI) * 0.022 * S;
                const rA = L.rCupRim * 1.01;
                archPts.push([Math.sin(a) * rA, L.rimY + 0.002 * S + lift, Math.cos(a) * rA]);
            }
            const archGeo = makeTaperedTube(archPts, 0.005 * S, 8, 6, { profile: 'round' });
            animGroup.add(makeMesh(`goblet_crown_arch_${i + 1}`, archGeo, matGold));
            archGeo.dispose();

            const fin = makeMesh(`goblet_crown_finial_${i + 1}`, finialGeo, matPearl);
            fin.position.set(Math.sin(ang0) * L.rCupRim * 1.01, L.rimY + 0.028 * S, Math.cos(ang0) * L.rCupRim * 1.01);
            animGroup.add(fin);
        }
        finialGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.cupMidY, 0], [0, 0, 0], { provides: 'pickup' });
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