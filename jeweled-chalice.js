// Asset: jeweled_chalice | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'jeweled_chalice',
    name: 'Jeweled Chalice',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'treasure_relic'],
    sceneTags: ['chalice', 'goblet', 'treasure', 'jewel', 'relic', 'loot', 'pickup', 'royal', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.36, max: 0.54, step: 0.02 },
        gemCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasRoyalHandles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sovereign Ruby Chalice',
            values: { rarity: 'legendary', accentColor: '', cupHeight: 0.44, gemCount: 6, hasRoyalHandles: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Silver Goblet',
            values: { rarity: 'rare', accentColor: '', cupHeight: 0.36, gemCount: 4, hasRoyalHandles: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Crown Grail',
            values: { rarity: 'legendary', accentColor: '', cupHeight: 0.54, gemCount: 8, hasRoyalHandles: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Astral Night Relic',
            values: { rarity: 'epic', accentColor: '#00E5FF', cupHeight: 0.46, gemCount: 6, hasRoyalHandles: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Handleless Amethyst Cup',
            values: { rarity: 'epic', accentColor: '#FF3B6B', cupHeight: 0.48, gemCount: 8, hasRoyalHandles: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'royal_signet_crown', 'ornate_gem_casket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupHeight = clamp(options.cupHeight, 0.36, 0.54, 0.44);
    const rawGemCount = clampInt(options.gemCount, 4, 8, 6);
    const gemCount = rawGemCount <= 4 ? 4 : (rawGemCount >= 8 ? 8 : 6);
    const hasRoyalHandles = options.hasRoyalHandles !== undefined ? Boolean(options.hasRoyalHandles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, cupHeight, gemCount, hasRoyalHandles, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: {
            gold: '#C4CCD6',
            bronze: '#4F5A6B',
            silver: '#E6EEF6',
            velvet: '#244A8A',
            gem: '#2F81F7',
            nectar: '#1D5FD6'
        },
        epic: {
            gold: '#D8A94E',
            bronze: '#6B4834',
            silver: '#D6DEE8',
            velvet: '#4B286D',
            gem: '#A371F7',
            nectar: '#7C3AED'
        },
        legendary: {
            gold: '#E4B84A',
            bronze: '#7C4B24',
            silver: '#E2E9F0',
            velvet: '#7A1F2B',
            gem: '#FF3B6B',
            nectar: '#C91E4A'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const gemHex = resolveHex(accentColor, pal.gem);
    const nectarHex = resolveHex(accentColor, pal.nectar);

    const totalH = cupHeight * S;
    const L = strictLayout({
        S,
        totalH,
        gemCount,
        hasRoyalHandles,
        rFoot: 0.118 * S,
        footH: totalH * 0.19,
        rStem: 0.032 * S,
        knopY: totalH * 0.34,
        rKnop: 0.056 * S,
        bowlBotY: totalH * 0.46,
        bowlTopY: totalH,
        rBowlBelly: 0.128 * S,
        rRim: 0.138 * S,
        rimWall: 0.015 * S,
        gemBandY: totalH * 0.78,
        rGem: 0.018 * S,
        nectarY: totalH * 0.87,
        rMedallion: 0.028 * S
    });

    const matGold = makeMat('mat_chalice_gold', 'primary_surface', {
        color: pal.gold, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'metal', weathering: 'subtle'
    });
    const matBronze = makeMat('mat_chalice_bronze', 'secondary_trim', {
        color: pal.bronze, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84,
        microKind: 'metal', weathering: 'subtle'
    });
    const matSilver = makeMat('mat_chalice_silver', 'metal_hardware', {
        color: pal.silver, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matVelvet = makeMat('mat_chalice_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_chalice_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matNectar = makeMat('mat_chalice_nectar', 'emissive_core', {
        color: nectarHex, roughness: 0.12, metalness: 0.06,
        emissive: nectarHex, emissiveIntensity: nightMode ? 0.95 : 0.16,
        dayEmissive: nectarHex, dayEmissiveIntensity: 0.16,
        nightEmissive: nectarHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_chalice_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;

        ctx.fillStyle = pal.velvet;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.46, cy + r * 0.28);
        ctx.lineTo(cx - r * 0.54, cy - r * 0.18);
        ctx.lineTo(cx - r * 0.20, cy + r * 0.04);
        ctx.lineTo(cx, cy - r * 0.42);
        ctx.lineTo(cx + r * 0.20, cy + r * 0.04);
        ctx.lineTo(cx + r * 0.54, cy - r * 0.18);
        ctx.lineTo(cx + r * 0.46, cy + r * 0.28);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.44, r * 0.09, 0, Math.PI * 2);
        ctx.arc(cx - r * 0.54, cy - r * 0.22, r * 0.075, 0, Math.PI * 2);
        ctx.arc(cx + r * 0.54, cy - r * 0.22, r * 0.075, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.silver;
        ctx.fillRect(cx - r * 0.42, cy + r * 0.34, r * 0.84, r * 0.10);
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const gHex = rHex(applied.accentColor, p.gem);
        const nHex = rHex(applied.accentColor, p.nectar);
        if (matByName.mat_chalice_gold) matByName.mat_chalice_gold.color.set(p.gold);
        if (matByName.mat_chalice_bronze) matByName.mat_chalice_bronze.color.set(p.bronze);
        if (matByName.mat_chalice_silver) matByName.mat_chalice_silver.color.set(p.silver);
        if (matByName.mat_chalice_velvet) matByName.mat_chalice_velvet.color.set(p.velvet);
        if (matByName.mat_chalice_gem) {
            matByName.mat_chalice_gem.color.set(gHex);
            setDayEmissive(matByName.mat_chalice_gem, gHex, 0.22);
            setNightEmissive(matByName.mat_chalice_gem, gHex, 1.35);
        }
        if (matByName.mat_chalice_nectar) {
            matByName.mat_chalice_nectar.color.set(nHex);
            setDayEmissive(matByName.mat_chalice_nectar, nHex, 0.16);
            setNightEmissive(matByName.mat_chalice_nectar, nHex, 0.95);
        }
    });

    const evalBowlOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.bowlBotY) / (L.bowlTopY - L.bowlBotY)));
        if (u < 0.22) {
            const t = u / 0.22;
            return L.rStem * 1.15 + (L.rBowlBelly * 0.84 - L.rStem * 1.15) * Math.sin(t * Math.PI * 0.5);
        }
        if (u < 0.72) {
            const t = (u - 0.22) / 0.50;
            return L.rBowlBelly * 0.84 + (L.rBowlBelly - L.rBowlBelly * 0.84) * Math.sin(t * Math.PI * 0.5);
        }
        const t = (u - 0.72) / 0.28;
        return L.rBowlBelly + (L.rRim - L.rBowlBelly) * (t * t);
    };

    const segMain = lodSeg(24, 14);
    const segDetail = lodSeg(16, 10);

    const velvetPadGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.94, 0], [L.rFoot * 0.96, 0.011 * S], [0, 0.011 * S]
    ], segMain);
    animGroup.add(markNamedPart(makeMesh('chalice_velvet_pad', velvetPadGeo, matVelvet)));
    velvetPadGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.008 * S],
        [L.rFoot, 0.008 * S],
        [L.rFoot, 0.022 * S],
        [L.rFoot * 0.88, 0.032 * S],
        [L.rFoot * 0.72, L.footH * 0.58],
        [L.rStem * 1.65, L.footH * 0.86],
        [L.rStem * 1.32, L.footH],
        [0, L.footH]
    ], segMain));
    animGroup.add(markNamedPart(makeMesh('chalice_foot_base', footGeo, matGold)));
    footGeo.dispose();

    const footCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFoot * 0.96, 0.014 * S],
        [L.rFoot * 1.04, 0.018 * S],
        [L.rFoot * 1.04, 0.028 * S],
        [L.rFoot * 0.92, 0.032 * S]
    ], segMain));
    animGroup.add(makeMesh('chalice_foot_collar', footCollarGeo, matBronze));
    footCollarGeo.dispose();

    const footStudGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI * 2) / 6;
        const stud = makeMesh(`chalice_foot_stud_${i + 1}`, footStudGeo, matSilver);
        stud.position.set(
            Math.cos(ang) * L.rFoot * 0.78,
            L.footH * 0.48,
            Math.sin(ang) * L.rFoot * 0.78
        );
        stud.scale.set(1.0, 0.72, 1.0);
        animGroup.add(stud);
    }
    footStudGeo.dispose();

    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.footH - 0.010 * S],
        [L.rStem * 1.38, L.footH - 0.008 * S],
        [L.rStem * 1.02, L.footH + (L.knopY - L.footH) * 0.35],
        [L.rStem * 0.92, L.knopY - 0.028 * S],
        [L.rStem * 1.06, L.knopY + 0.028 * S],
        [L.rStem * 0.95, L.bowlBotY - 0.020 * S],
        [L.rStem * 1.45, L.bowlBotY + 0.014 * S],
        [0, L.bowlBotY + 0.014 * S]
    ], segDetail));
    animGroup.add(markNamedPart(makeMesh('chalice_stem_shaft', stemGeo, matGold)));
    stemGeo.dispose();

    const stemGripY0 = L.footH + (L.knopY - L.footH) * 0.16;
    const stemGripY1 = L.footH + (L.knopY - L.footH) * 0.62;
    const stemGripGeo = makeLatheProfile([
        [L.rStem * 0.96, stemGripY0],
        [L.rStem * 1.18, stemGripY0 + 0.005 * S],
        [L.rStem * 1.15, stemGripY1 - 0.005 * S],
        [L.rStem * 0.96, stemGripY1]
    ], segDetail);
    animGroup.add(makeMesh('chalice_stem_velvet_grip', stemGripGeo, matVelvet));
    stemGripGeo.dispose();

    const knopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.knopY - 0.032 * S],
        [L.rStem * 1.32, L.knopY - 0.028 * S],
        [L.rKnop, L.knopY - 0.010 * S],
        [L.rKnop * 1.04, L.knopY],
        [L.rKnop, L.knopY + 0.010 * S],
        [L.rStem * 1.32, L.knopY + 0.028 * S],
        [0, L.knopY + 0.032 * S]
    ], segDetail));
    animGroup.add(markNamedPart(makeMesh('chalice_stem_knop', knopGeo, matGold)));
    knopGeo.dispose();

    const knopBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rKnop * 0.98, L.knopY - 0.008 * S],
        [L.rKnop * 1.10, L.knopY - 0.005 * S],
        [L.rKnop * 1.10, L.knopY + 0.005 * S],
        [L.rKnop * 0.98, L.knopY + 0.008 * S]
    ], segDetail));
    animGroup.add(makeMesh('chalice_knop_band', knopBandGeo, matBronze));
    knopBandGeo.dispose();

    const knopGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    const knopBezelGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.005 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const bezel = makeMesh(`chalice_knop_bezel_${i + 1}`, knopBezelGeo, matSilver);
        bezel.position.set(c * (L.rKnop * 1.04), L.knopY, s * (L.rKnop * 1.04));
        bezel.rotation.y = Math.atan2(c, s);
        animGroup.add(bezel);

        const gem = makeMesh(`chalice_knop_gem_${i + 1}`, knopGemGeo, matGem);
        gem.position.set(c * (L.rKnop * 1.10), L.knopY, s * (L.rKnop * 1.10));
        gem.rotation.y = Math.atan2(c, s);
        gem.scale.set(0.95, 1.05, 0.72);
        animGroup.add(gem);
    }
    knopGemGeo.dispose();
    knopBezelGeo.dispose();

    const bowlPairs = [[0, L.bowlBotY]];
    const bowlSteps = 10;
    for (let k = 0; k <= bowlSteps; k++) {
        const y = L.bowlBotY + (k / bowlSteps) * (L.bowlTopY - L.bowlBotY);
        bowlPairs.push([evalBowlOuterR(y), y]);
    }
    bowlPairs.push([L.rRim - L.rimWall * 0.45, L.bowlTopY + 0.006 * S]);
    bowlPairs.push([L.rRim - L.rimWall, L.bowlTopY]);
    bowlPairs.push([L.rBowlBelly - L.rimWall * 1.15, L.bowlBotY + (L.bowlTopY - L.bowlBotY) * 0.55]);
    bowlPairs.push([L.rBowlBelly * 0.62, L.bowlBotY + 0.044 * S]);
    bowlPairs.push([0, L.bowlBotY + 0.032 * S]);

    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlPairs, segMain));
    animGroup.add(markNamedPart(makeMesh('chalice_bowl_outer', bowlGeo, matGold)));
    bowlGeo.dispose();

    const calyxPairs = [];
    for (let k = 0; k <= 5; k++) {
        const frac = k / 5;
        const y = L.bowlBotY + frac * (L.bowlTopY - L.bowlBotY) * 0.36;
        calyxPairs.push([evalBowlOuterR(y) + 0.006 * S, y]);
    }
    calyxPairs.push([evalBowlOuterR(L.bowlBotY + (L.bowlTopY - L.bowlBotY) * 0.36) - 0.002 * S, L.bowlBotY + (L.bowlTopY - L.bowlBotY) * 0.36]);
    calyxPairs.push([L.rStem * 1.10, L.bowlBotY - 0.002 * S]);
    const calyxGeo = bakeConvexEdgeHighlight(makeLatheProfile(calyxPairs, segMain));
    animGroup.add(markNamedPart(makeMesh('chalice_bowl_calyx', calyxGeo, matBronze)));
    calyxGeo.dispose();

    const rimCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRim - 0.004 * S, L.bowlTopY - 0.018 * S],
        [L.rRim + 0.008 * S, L.bowlTopY - 0.012 * S],
        [L.rRim + 0.010 * S, L.bowlTopY + 0.002 * S],
        [L.rRim - 0.002 * S, L.bowlTopY + 0.008 * S],
        [L.rRim - L.rimWall * 0.72, L.bowlTopY + 0.006 * S],
        [L.rRim - L.rimWall * 0.85, L.bowlTopY - 0.006 * S]
    ], segMain));
    animGroup.add(markNamedPart(makeMesh('chalice_rim_crown', rimCrownGeo, matBronze)));
    rimCrownGeo.dispose();

    const rNectar = evalBowlOuterR(L.nectarY) - L.rimWall * 1.18;
    const nectarGeo = makeLatheProfile([
        [0, L.bowlBotY + 0.038 * S],
        [L.rBowlBelly * 0.56, L.bowlBotY + 0.048 * S],
        [rNectar, L.nectarY - 0.004 * S],
        [rNectar * 0.96, L.nectarY],
        [0, L.nectarY - 0.003 * S]
    ], segDetail);
    animGroup.add(markNamedPart(makeMesh('chalice_nectar_pool', nectarGeo, matNectar, false)));
    nectarGeo.dispose();

    const meniscusGeo = makeLatheProfile([
        [rNectar * 0.42, L.nectarY - 0.001 * S],
        [rNectar * 0.62, L.nectarY + 0.004 * S],
        [rNectar * 0.78, L.nectarY - 0.001 * S]
    ], segDetail);
    animGroup.add(makeMesh('chalice_nectar_meniscus', meniscusGeo, matNectar, false));
    meniscusGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.nectarY + 0.032 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.009 * S, bobHz: 0.85 }
    });
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    const coreGem = makeMesh('chalice_core_gem', coreGemGeo, matGem, false);
    coreGem.scale.set(0.85, 1.35, 0.85);
    coreGem.userData.allowFloat = true;
    corePivot.add(markNamedPart(coreGem));
    coreGemGeo.dispose();

    const beltTopY = L.gemBandY + 0.026 * S;
    const beltBotY = L.gemBandY - 0.026 * S;
    for (const [bName, by] of [['chalice_gem_belt_top', beltTopY], ['chalice_gem_belt_bot', beltBotY]]) {
        const rb = evalBowlOuterR(by);
        const beltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rb - 0.002 * S, by - 0.006 * S],
            [rb + 0.007 * S, by - 0.004 * S],
            [rb + 0.007 * S, by + 0.004 * S],
            [rb - 0.002 * S, by + 0.006 * S]
        ], segMain));
        animGroup.add(makeMesh(bName, beltGeo, matBronze));
        beltGeo.dispose();
    }

    const rGemBand = evalBowlOuterR(L.gemBandY);
    const heroBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGem * 2.15, L.rGem * 2.45, 0.018 * S, 0.005 * S, 1, 2.3));
    const heroGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const prongGeo = new THREE.SphereGeometry(0.0055 * S, 6, 6);

    for (let i = 0; i < L.gemCount; i++) {
        const ang = ((i + 0.5) * Math.PI * 2) / L.gemCount;
        const c = Math.cos(ang), s = Math.sin(ang);
        const yaw = Math.atan2(c, s);

        const bezel = makeMesh(`chalice_gem_bezel_${i + 1}`, heroBezelGeo, matSilver);
        bezel.position.set(c * (rGemBand + 0.003 * S), L.gemBandY, s * (rGemBand + 0.003 * S));
        bezel.rotation.y = yaw;
        animGroup.add(bezel);

        const gem = makeMesh(`chalice_gem_${i + 1}`, heroGemGeo, matGem);
        gem.position.set(c * (rGemBand + 0.011 * S), L.gemBandY, s * (rGemBand + 0.011 * S));
        gem.rotation.y = yaw;
        gem.scale.set(0.92, 1.18, 0.65);
        animGroup.add(gem);

        for (const py of [-1, 1]) {
            const prong = makeMesh(`chalice_gem_prong_${i + 1}_${py > 0 ? 't' : 'b'}`, prongGeo, matGold);
            prong.position.set(
                c * (rGemBand + 0.013 * S),
                L.gemBandY + py * L.rGem * 1.12,
                s * (rGemBand + 0.013 * S)
            );
            animGroup.add(prong);
        }
    }
    heroBezelGeo.dispose();
    heroGemGeo.dispose();
    prongGeo.dispose();

    const crestY = L.bowlBotY + (L.bowlTopY - L.bowlBotY) * 0.25;
    const rCrestHost = evalBowlOuterR(crestY);
    const crestBossGeo = makeRoundedBox(L.rMedallion * 2.0, L.rMedallion * 2.0, 0.016 * S, L.rMedallion * 0.85, 2, 2.2);
    for (const [tag, sgnZ, face] of [['front', 1, '+z'], ['back', -1, '-z']]) {
        const boss = makeMesh(`chalice_crest_boss_${tag}`, crestBossGeo, matSilver);
        boss.position.set(0, crestY, sgnZ * (rCrestHost + 0.005 * S));
        animGroup.add(boss);
        mountSurfaceDecal(`chalice_crest_decal_${tag}`, boss, matCrestDecal, [L.rMedallion * 1.68, L.rMedallion * 1.68], {
            face,
            shape: 'circle',
            surfaceOffset: 0.0045
        });
    }
    crestBossGeo.dispose();

    if (L.hasRoyalHandles) {
        const topAttachY = L.bowlTopY - 0.028 * S;
        const botAttachY = L.bowlBotY + (L.bowlTopY - L.bowlBotY) * 0.22;
        const rTopAttach = evalBowlOuterR(topAttachY);
        const rBotAttach = evalBowlOuterR(botAttachY);
        const wrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.026 * S, 0.026 * S, 0.005 * S, 1, 2.4));
        const bossGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
        const crestKnobGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const handlePts = [
                [sgn * (rTopAttach - 0.010 * S), topAttachY, 0],
                [sgn * (rTopAttach + 0.044 * S), topAttachY + 0.026 * S, 0],
                [sgn * (L.rRim + 0.068 * S), (topAttachY + botAttachY) * 0.56, 0],
                [sgn * (L.rBowlBelly + 0.048 * S), (topAttachY + botAttachY) * 0.42, 0],
                [sgn * (rBotAttach + 0.036 * S), botAttachY - 0.008 * S, 0],
                [sgn * (rBotAttach - 0.010 * S), botAttachY + 0.008 * S, 0]
            ];
            const handleRadii = [0.012 * S, 0.014 * S, 0.011 * S, 0.010 * S, 0.012 * S, 0.011 * S];
            const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, handleRadii, 18, 8, {
                profile: 'd_trim',
                normalHint: [0, 0, 1],
                aspect: 1.2
            }));
            animGroup.add(markNamedPart(makeMesh(`chalice_handle_${side}`, handleGeo, matGold)));
            handleGeo.dispose();

            const wrap = makeMesh(`chalice_handle_wrap_${side}`, wrapGeo, matBronze);
            wrap.position.set(sgn * (L.rRim + 0.066 * S), (topAttachY + botAttachY) * 0.56, 0);
            animGroup.add(wrap);

            const crestKnob = makeMesh(`chalice_handle_crest_${side}`, crestKnobGeo, matSilver);
            crestKnob.position.set(sgn * (rTopAttach + 0.044 * S), topAttachY + 0.036 * S, 0);
            animGroup.add(crestKnob);

            const botBoss = makeMesh(`chalice_handle_boss_${side}`, bossGeo, matBronze);
            botBoss.position.set(sgn * (rBotAttach + 0.004 * S), botAttachY + 0.006 * S, 0);
            botBoss.scale.set(0.65, 1.0, 1.0);
            animGroup.add(botBoss);
        }
        wrapGeo.dispose();
        bossGeo.dispose();
        crestKnobGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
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