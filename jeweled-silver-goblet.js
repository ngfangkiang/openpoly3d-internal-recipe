// Asset: jeweled_silver_goblet | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Sculpted hollow sterling chalice, baluster knop, velvet pad, faceted bezel gems, heraldic crest & optional scroll handles.

export const meta = {
    id: 'jeweled_silver_goblet',
    name: 'Jeweled Silver Goblet',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'treasure_chalice'],
    sceneTags: ['goblet', 'chalice', 'silver', 'jeweled', 'treasure', 'loot', 'pickup', 'royal', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        gemstone: { type: 'select', group: 'style', default: 'ruby', options: ['ruby', 'sapphire', 'emerald', 'amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupHeight: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.54, step: 0.02 },
        gemCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasHandles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Ruby Chalice',
            values: { gemstone: 'ruby', accentColor: '', cupHeight: 0.42, gemCount: 6, hasHandles: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Banquet Silver Cup',
            values: { gemstone: 'sapphire', accentColor: '', cupHeight: 0.34, gemCount: 4, hasHandles: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Sovereign Crown Goblet',
            values: { gemstone: 'emerald', accentColor: '', cupHeight: 0.52, gemCount: 8, hasHandles: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Moonlit Astral Chalice',
            values: { gemstone: 'amethyst', accentColor: '#00E5FF', cupHeight: 0.44, gemCount: 6, hasHandles: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sleek Sapphire Goblet',
            values: { gemstone: 'sapphire', accentColor: '', cupHeight: 0.46, gemCount: 6, hasHandles: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['royal_gold_crown', 'ornate_treasure_chest', 'jeweled_silver_ewer', 'velvet_banquet_platter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const gemstone = pick(options.gemstone, ['ruby', 'sapphire', 'emerald', 'amethyst'], 'ruby');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupHeight = clamp(options.cupHeight, 0.34, 0.54, 0.42);
    const rawGemCount = clampInt(options.gemCount, 4, 8, 6);
    const gemCount = rawGemCount % 2 === 0 ? rawGemCount : Math.min(8, rawGemCount + 1);
    const hasHandles = options.hasHandles !== undefined ? Boolean(options.hasHandles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ gemstone, accentColor, cupHeight, gemCount, hasHandles, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: 'epic',
        hostRoleTrack: 'paladin_knight'
    });

    const PALETTES = {
        ruby: { gem: '#D92648', velvet: '#6A1B2B', nectar: '#7D1229', crestBg: '#5C1625' },
        sapphire: { gem: '#246CE8', velvet: '#1C3059', nectar: '#1B3A7A', crestBg: '#192C52' },
        emerald: { gem: '#1EA86B', velvet: '#1A4736', nectar: '#165E42', crestBg: '#174031' },
        amethyst: { gem: '#9948E8', velvet: '#3D1E57', nectar: '#56217D', crestBg: '#371B4F' }
    };
    const pal = PALETTES[gemstone] || PALETTES.ruby;
    const gemHex = resolveHex(accentColor, pal.gem);

    const totalH = cupHeight * S;
    const L = strictLayout({
        S,
        totalH,
        footH: totalH * 0.145,
        knopY: totalH * 0.295,
        stemTopY: totalH * 0.435,
        beltY: totalH * 0.635,
        crestY: totalH * 0.805,
        nectarY: totalH * 0.895,
        innerFloorY: totalH * 0.515,
        rFoot: 0.098 * S,
        rStem: 0.024 * S,
        rKnop: 0.044 * S,
        rBowlBase: 0.046 * S,
        rBowlBelly: 0.096 * S,
        rRim: 0.114 * S,
        rWallThick: 0.011 * S,
        rMedallion: 0.026 * S,
        rGem: 0.0155 * S,
        gemCount,
        hasHandles
    });

    const matSilver = makeMat('mat_goblet_silver', 'primary_surface', {
        color: '#D4DDE7',
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matSilverDark = makeMat('mat_goblet_silver_dark', 'secondary_trim', {
        color: '#8C98A8',
        roughness: 0.36,
        metalness: 0.52,
        hdrMetalness: 0.82,
        microKind: 'metal'
    });
    const matGold = makeMat('mat_goblet_gold', 'metal_hardware', {
        color: '#D8A94E',
        roughness: 0.27,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matVelvet = makeMat('mat_goblet_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_goblet_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.10,
        metalness: 0.22,
        hdrClearcoat: 1.0,
        hdrClearcoatRoughness: 0.06,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.14,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matNectar = makeMat('mat_goblet_nectar', 'glass_clear', {
        color: pal.nectar,
        roughness: 0.09,
        metalness: 0.12,
        transparent: false,
        depthWrite: true,
        hdrClearcoat: 0.95,
        hdrClearcoatRoughness: 0.05
    });

    const matCrest = makeCanvasDecal('mat_goblet_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: '#E5BC63',
            accentColor: '#F4F7FA',
            transparentBg: false
        });
        ctx.strokeStyle = '#E5BC63';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.25,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 0.35,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.gemstone] || PALETTES.ruby;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_goblet_velvet) matByName.mat_goblet_velvet.color.set(p.velvet);
        if (matByName.mat_goblet_nectar) matByName.mat_goblet_nectar.color.set(p.nectar);
        if (matByName.mat_goblet_gem) {
            matByName.mat_goblet_gem.color.set(g);
            setDayEmissive(matByName.mat_goblet_gem, g, 0.14);
            setNightEmissive(matByName.mat_goblet_gem, g, 1.35);
        }
        if (matByName.mat_goblet_crest) {
            setDayEmissive(matByName.mat_goblet_crest, '#000000', 0);
            setNightEmissive(matByName.mat_goblet_crest, g, 0.35);
        }
    });

    const evalBowlOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.stemTopY) / (L.totalH - L.stemTopY)));
        if (u < 0.36) {
            const k = u / 0.36;
            const s = Math.sin(k * Math.PI * 0.5);
            return L.rBowlBase + (L.rBowlBelly - L.rBowlBase) * s;
        }
        const k = (u - 0.36) / 0.64;
        return L.rBowlBelly + (L.rRim - L.rBowlBelly) * (k * k * 0.72 + k * 0.28);
    };

    // 1. Stepped Base & Velvet Foot Cushion
    const velvetPadGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.90, 0], [L.rFoot * 0.90, 0.008 * S], [0, 0.008 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('goblet_velvet_pad', velvetPadGeo, matVelvet)));
    velvetPadGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.004 * S],
        [L.rFoot * 0.98, 0.004 * S],
        [L.rFoot, 0.015 * S],
        [L.rFoot * 0.92, 0.024 * S],
        [L.rFoot * 0.84, 0.028 * S],
        [L.rFoot * 0.76, L.footH * 0.52],
        [L.rFoot * 0.52, L.footH * 0.80],
        [L.rStem * 1.48, L.footH],
        [0, L.footH]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('goblet_foot_dome', footGeo, matSilver)));
    footGeo.dispose();

    const footGildGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFoot * 0.74, L.footH * 0.44],
        [L.rFoot * 0.84, L.footH * 0.49],
        [L.rFoot * 0.84, L.footH * 0.58],
        [L.rFoot * 0.70, L.footH * 0.63],
        [L.rFoot * 0.74, L.footH * 0.44]
    ], 22));
    animGroup.add(makeMesh('goblet_foot_gild_ring', footGildGeo, matGold));
    footGildGeo.dispose();

    const footBeadGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const bead = makeMesh(`goblet_foot_bead_${i + 1}`, footBeadGeo, matGold);
        bead.position.set(Math.sin(ang) * L.rFoot * 0.89, 0.022 * S, Math.cos(ang) * L.rFoot * 0.89);
        animGroup.add(bead);
    }
    footBeadGeo.dispose();

    // 2. Sculpted Baluster Stem & Faceted Central Knop
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.footH - 0.012 * S],
        [L.rStem * 1.56, L.footH - 0.008 * S],
        [L.rStem * 1.10, L.footH + (L.knopY - L.footH) * 0.35],
        [L.rStem * 0.96, L.knopY - 0.024 * S],
        [L.rStem * 1.38, L.knopY],
        [L.rStem * 0.94, L.knopY + 0.024 * S],
        [L.rStem * 1.18, L.stemTopY - 0.022 * S],
        [L.rBowlBase * 0.92, L.stemTopY + 0.012 * S],
        [0, L.stemTopY + 0.012 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('goblet_stem_baluster', stemGeo, matSilver)));
    stemGeo.dispose();

    const knopGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.knopY - 0.026 * S],
        [L.rStem * 1.22, L.knopY - 0.024 * S],
        [L.rKnop, L.knopY - 0.008 * S],
        [L.rKnop, L.knopY + 0.008 * S],
        [L.rStem * 1.22, L.knopY + 0.024 * S],
        [0, L.knopY + 0.026 * S]
    ], 8)));
    animGroup.add(markNamedPart(makeMesh('goblet_stem_knop', knopGeo, matSilverDark)));
    knopGeo.dispose();

    for (const [tag, dy] of [['bot', -0.025 * S], ['top', 0.025 * S]]) {
        const rGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rStem * 0.96, L.knopY + dy - 0.006 * S],
            [L.rStem * 1.48, L.knopY + dy - 0.003 * S],
            [L.rStem * 1.48, L.knopY + dy + 0.003 * S],
            [L.rStem * 0.96, L.knopY + dy + 0.006 * S],
            [L.rStem * 0.96, L.knopY + dy - 0.006 * S]
        ], 18));
        animGroup.add(makeMesh(`goblet_knop_ring_${tag}`, rGeo, matGold));
        rGeo.dispose();
    }

    const knopGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const kg = makeMesh(`goblet_knop_gem_${i + 1}`, knopGemGeo, matGem, false);
        kg.position.set(Math.sin(ang) * (L.rKnop - 0.002 * S), L.knopY, Math.cos(ang) * (L.rKnop - 0.002 * S));
        kg.rotation.y = ang;
        kg.scale.set(0.95, 1.15, 0.72);
        animGroup.add(kg);
    }
    knopGemGeo.dispose();

    // 3. Watertight Hollow Chalice Bowl, Calyx Collar, Moldings & Royal Nectar
    const bowlPts = [[0, L.stemTopY]];
    const bowlSteps = 12;
    for (let i = 0; i <= bowlSteps; i++) {
        const t = i / bowlSteps;
        const y = L.stemTopY + t * (L.totalH - L.stemTopY);
        bowlPts.push([evalBowlOuterR(y), y]);
    }
    bowlPts.push([L.rRim - L.rWallThick * 0.45, L.totalH + 0.004 * S]);
    bowlPts.push([L.rRim - L.rWallThick, L.totalH - 0.003 * S]);
    for (let i = bowlSteps - 1; i >= 2; i--) {
        const t = i / bowlSteps;
        const y = L.stemTopY + t * (L.totalH - L.stemTopY);
        if (y > L.innerFloorY + 0.008 * S) {
            bowlPts.push([Math.max(0.016 * S, evalBowlOuterR(y) - L.rWallThick), y]);
        }
    }
    bowlPts.push([Math.max(0.018 * S, evalBowlOuterR(L.innerFloorY) - L.rWallThick * 1.25), L.innerFloorY]);
    bowlPts.push([0, L.innerFloorY - 0.004 * S]);

    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlPts, 28));
    animGroup.add(markNamedPart(makeMesh('goblet_cup_bowl', bowlGeo, matSilver)));
    bowlGeo.dispose();

    const calyxTopY = L.stemTopY + (L.totalH - L.stemTopY) * 0.22;
    const calyxGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBowlBase * 0.78, L.stemTopY - 0.006 * S],
        [L.rBowlBase * 1.18, L.stemTopY + 0.006 * S],
        [evalBowlOuterR(calyxTopY) + 0.007 * S, calyxTopY],
        [evalBowlOuterR(calyxTopY) - 0.004 * S, calyxTopY + 0.006 * S],
        [L.rBowlBase * 0.78, L.stemTopY - 0.006 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('goblet_calyx_collar', calyxGeo, matGold)));
    calyxGeo.dispose();

    for (const [tag, yBand] of [['lower', L.beltY - 0.028 * S], ['upper', L.beltY + 0.028 * S]]) {
        const rB = evalBowlOuterR(yBand);
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rB - 0.003 * S, yBand - 0.006 * S],
            [rB + 0.007 * S, yBand - 0.003 * S],
            [rB + 0.007 * S, yBand + 0.003 * S],
            [rB - 0.003 * S, yBand + 0.006 * S],
            [rB - 0.003 * S, yBand - 0.006 * S]
        ], 26));
        animGroup.add(makeMesh(`goblet_cup_band_${tag}`, bandGeo, matGold));
        bandGeo.dispose();
    }

    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRim - L.rWallThick * 0.75, L.totalH - 0.011 * S],
        [L.rRim + 0.0065 * S, L.totalH - 0.008 * S],
        [L.rRim + 0.0065 * S, L.totalH + 0.005 * S],
        [L.rRim - L.rWallThick * 0.55, L.totalH + 0.0065 * S],
        [L.rRim - L.rWallThick * 0.75, L.totalH - 0.011 * S]
    ], 28));
    animGroup.add(markNamedPart(makeMesh('goblet_lip_gild_rim', lipRimGeo, matGold)));
    lipRimGeo.dispose();

    const rNectar = Math.max(0.024 * S, evalBowlOuterR(L.nectarY) - L.rWallThick - 0.002 * S);
    const nectarGeo = makeLatheProfile([
        [0, L.nectarY - 0.016 * S],
        [rNectar * 0.96, L.nectarY - 0.014 * S],
        [rNectar, L.nectarY + 0.001 * S],
        [rNectar * 0.65, L.nectarY - 0.0025 * S],
        [0, L.nectarY - 0.004 * S]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('goblet_royal_nectar', nectarGeo, matNectar, false)));
    nectarGeo.dispose();

    // 4. Parametric Faceted Jeweled Belt (Avoids ±90° Handle Zones)
    const rBelt = evalBowlOuterR(L.beltY);
    const bezelGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.008 * S],
        [L.rGem * 1.32, -0.008 * S],
        [L.rGem * 1.24, 0.009 * S],
        [L.rGem * 0.92, 0.010 * S],
        [0, 0.007 * S]
    ], 8)));
    bezelGeo.rotateX(Math.PI * 0.5);

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.002 * S],
        [L.rGem * 1.02, 0.003 * S],
        [L.rGem * 0.98, 0.009 * S],
        [L.rGem * 0.56, 0.0155 * S],
        [0, 0.016 * S]
    ], 8)));
    gemGeo.rotateX(Math.PI * 0.5);

    const beltStudGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const halfGems = L.gemCount / 2;
    const maxArcRad = (52 * Math.PI) / 180;
    const gemAngles = [];
    for (let side = 0; side < 2; side++) {
        const baseAng = side === 0 ? 0 : Math.PI;
        for (let k = 0; k < halfGems; k++) {
            const frac = halfGems === 1 ? 0 : (k / (halfGems - 1)) * 2 - 1;
            const span = halfGems === 2 ? (28 * Math.PI) / 180 : maxArcRad;
            gemAngles.push(baseAng + frac * span);
        }
    }

    for (let i = 0; i < gemAngles.length; i++) {
        const ang = gemAngles[i];
        const sx = Math.sin(ang), cz = Math.cos(ang);
        const bezel = makeMesh(`goblet_bezel_${i + 1}`, bezelGeo, matGold);
        bezel.position.set(sx * (rBelt - 0.002 * S), L.beltY, cz * (rBelt - 0.002 * S));
        bezel.rotation.y = ang;
        animGroup.add(bezel);

        const gem = makeMesh(`goblet_gem_${i + 1}`, gemGeo, matGem, false);
        gem.position.set(sx * (rBelt + 0.002 * S), L.beltY, cz * (rBelt + 0.002 * S));
        gem.rotation.y = ang;
        animGroup.add(gem);

        const rUpper = evalBowlOuterR(L.beltY + 0.028 * S) + 0.006 * S;
        const stud = makeMesh(`goblet_bezel_stud_${i + 1}`, beltStudGeo, matSilver);
        stud.position.set(sx * rUpper, L.beltY + 0.028 * S, cz * rUpper);
        animGroup.add(stud);
    }
    bezelGeo.dispose();
    gemGeo.dispose();
    beltStudGeo.dispose();

    // 5. Front & Back Royal Medallions + Circular Heraldic Decal
    const rCrest = evalBowlOuterR(L.crestY);
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S],
        [L.rMedallion * 1.08, -0.010 * S],
        [L.rMedallion * 1.08, 0.006 * S],
        [L.rMedallion * 0.94, 0.009 * S],
        [0, 0.009 * S]
    ], 20));
    medGeo.rotateX(Math.PI * 0.5);

    const frontMed = markNamedPart(makeMesh('goblet_front_medallion', medGeo, matGold));
    frontMed.position.set(0, L.crestY, rCrest - 0.002 * S);
    animGroup.add(frontMed);

    const backMed = makeMesh('goblet_back_medallion', medGeo, matSilverDark);
    backMed.position.set(0, L.crestY, -(rCrest - 0.002 * S));
    backMed.rotation.y = Math.PI;
    animGroup.add(backMed);
    medGeo.dispose();

    const backGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    const backGem = makeMesh('goblet_back_gem', backGemGeo, matGem, false);
    backGem.position.set(0, L.crestY, -(rCrest + 0.007 * S));
    backGem.scale.set(1.0, 1.15, 0.65);
    animGroup.add(backGem);
    backGemGeo.dispose();

    mountSurfaceDecal('goblet_front_crest_decal', frontMed, matCrest, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        conformToSurface: false
    });

    // 6. Optional Twin Sculpted Scroll Handles
    if (L.hasHandles) {
        const yTop = L.totalH - 0.036 * S;
        const yBot = L.stemTopY + (L.totalH - L.stemTopY) * 0.14;
        const rTop = evalBowlOuterR(yTop);
        const rBot = evalBowlOuterR(yBot);
        const thumbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
        const claspGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S], [0.015 * S, -0.006 * S], [0.017 * S, 0.006 * S], [0, 0.009 * S]
        ], 10));
        claspGeo.rotateZ(-Math.PI * 0.5);

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const pts = [
                [sgn * (rTop - 0.010 * S), yTop, 0],
                [sgn * (rTop + 0.038 * S), yTop + 0.022 * S, 0],
                [sgn * (L.rRim + 0.062 * S), L.crestY + 0.010 * S, 0],
                [sgn * (L.rRim + 0.050 * S), L.beltY - 0.012 * S, 0],
                [sgn * (rBot + 0.044 * S), yBot + 0.014 * S, 0],
                [sgn * (rBot - 0.010 * S), yBot, 0]
            ];
            const radii = [0.0095 * S, 0.0115 * S, 0.0105 * S, 0.009 * S, 0.0085 * S, 0.0095 * S];
            const handleGeo = makeTaperedTube(pts, radii, 18, 10, { profile: 'd_trim', normalHint: [0, 0, 1] });
            animGroup.add(markNamedPart(makeMesh(`goblet_handle_${side}`, handleGeo, matSilver)));
            handleGeo.dispose();

            const thumb = makeMesh(`goblet_handle_thumb_${side}`, thumbGeo, matGold);
            thumb.position.set(sgn * (rTop + 0.036 * S), yTop + 0.031 * S, 0);
            thumb.scale.set(1.25, 0.72, 0.85);
            animGroup.add(thumb);

            const clasp = makeMesh(`goblet_handle_clasp_${side}`, claspGeo, matGold);
            clasp.position.set(sgn * (rBot + 0.003 * S), yBot, 0);
            if (sgn < 0) clasp.rotation.y = Math.PI;
            animGroup.add(clasp);
        }
        thumbGeo.dispose();
        claspGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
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