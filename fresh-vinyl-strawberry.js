// Asset: fresh_vinyl_strawberry | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi strawberry pickup with phyllotaxis achenes, layered calyx sepals, blossom core, and optional chocolate dip.

export const meta = {
    id: 'fresh_vinyl_strawberry',
    name: 'Fresh Vinyl Strawberry',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['strawberry', 'berry', 'fruit', 'food', 'culinary', 'pickup', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        ripeness: { type: 'select', group: 'style', default: 'crimson', options: ['crimson', 'blush_pink', 'golden_berry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        leafCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 1 },
        hasChocolateDip: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Garden Ripe', values: { ripeness: 'crimson', accentColor: '', plumpness: 1.0, leafCount: 7, hasChocolateDip: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Blush Berry', values: { ripeness: 'blush_pink', accentColor: '', plumpness: 0.85, leafCount: 5, hasChocolateDip: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Choco-Dipped', values: { ripeness: 'crimson', accentColor: '', plumpness: 1.18, leafCount: 9, hasChocolateDip: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Starlight Golden Berry', values: { ripeness: 'golden_berry', accentColor: '#FF9E2C', plumpness: 1.05, leafCount: 7, hasChocolateDip: false, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Fondue Treat', values: { ripeness: 'crimson', accentColor: '', plumpness: 0.95, leafCount: 6, hasChocolateDip: true, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['glazed_berry_tart', 'honey_cream_pancake_stack', 'ceramic_milk_pitcher', 'woven_picnic_basket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, registerStyleUpdater, mountPivotAtLocal, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const ripeness = pick(options.ripeness, ['crimson', 'blush_pink', 'golden_berry'], 'crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.82, 1.22, 1.0);
    const leafCount = clampInt(options.leafCount, 5, 9, 7);
    const hasChocolateDip = Boolean(options.hasChocolateDip);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ ripeness, accentColor, plumpness, leafCount, hasChocolateDip, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags
    });

    const PALETTES = {
        crimson: { berry: '#D92B3A', seed: '#F2C96B', leaf: '#429B46', stem: '#3B6E34', dip: '#3B2318', drizzle: '#FFF5E1', core: '#FFB830' },
        blush_pink: { berry: '#F27D94', seed: '#FFE08A', leaf: '#56A846', stem: '#4A7C3F', dip: '#FFF3E4', drizzle: '#D94B6A', core: '#FF8A80' },
        golden_berry: { berry: '#E8A338', seed: '#FFF4C2', leaf: '#3B8C5A', stem: '#4B6B38', dip: '#4A2B1D', drizzle: '#FFE08A', core: '#FF9E2C' }
    };
    const pal = PALETTES[ripeness] || PALETTES.crimson;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        berryH: 0.30 * S,
        rBody: 0.148 * S * plumpness,
        dipTopY: 0.128 * S,
        rSeed: 0.0095 * S,
        rStem: 0.015 * S,
        stemH: 0.095 * S,
        rBlossom: 0.022 * S,
        rDew: 0.011 * S
    });

    const matBerry = makeMat('mat_berry_skin', 'organic_skin', {
        color: pal.berry, roughness: 0.34, metalness: 0.02, aoMode: 'warm', clearcoat: 0.28, clearcoatRoughness: 0.22
    });
    const matSeed = makeMat('mat_berry_seed', 'secondary_trim', {
        color: pal.seed, roughness: 0.56, metalness: 0.06, aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_calyx_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.68, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matStem = makeMat('mat_berry_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.78, metalness: 0.02, microKind: 'bark'
    });
    const matDip = makeMat('mat_choc_dip', 'primary_surface', {
        color: pal.dip, roughness: 0.14, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.12
    });
    const matDrizzle = makeMat('mat_choc_drizzle', 'secondary_trim', {
        color: pal.drizzle, roughness: 0.24, metalness: 0.02
    });
    const matPetal = makeMat('mat_blossom_petal', 'cloth_accent', {
        color: '#FFF7EC', roughness: 0.52, metalness: 0.0, aoMode: 'warm'
    });
    const matCore = makeMat('mat_blossom_core', 'emissive_core', {
        color: coreHex, roughness: 0.24, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matDew = makeMat('mat_berry_dew', 'glass_clear', {
        color: '#E6F8FF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.65,
        side: THREE.FrontSide, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.ripeness] || PALETTES.crimson;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_berry_skin) matByName.mat_berry_skin.color.set(p.berry);
        if (matByName.mat_berry_seed) matByName.mat_berry_seed.color.set(p.seed);
        if (matByName.mat_calyx_leaf) matByName.mat_calyx_leaf.color.set(p.leaf);
        if (matByName.mat_berry_stem) matByName.mat_berry_stem.color.set(p.stem);
        if (matByName.mat_choc_dip) matByName.mat_choc_dip.color.set(p.dip);
        if (matByName.mat_choc_drizzle) matByName.mat_choc_drizzle.color.set(p.drizzle);
        if (matByName.mat_blossom_core) {
            matByName.mat_blossom_core.color.set(cHex);
            setDayEmissive(matByName.mat_blossom_core, cHex, 0.12);
            setNightEmissive(matByName.mat_blossom_core, cHex, 1.35);
        }
    });

    const evalBerryR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.berryH));
        if (u <= 0.0) return 0;
        if (u >= 1.0) return 0;
        const baseRound = Math.pow(Math.sin(Math.pow(u, 0.72) * Math.PI), 0.78);
        const shoulderBoost = 0.72 + 0.34 * Math.sin(Math.min(1, u * 1.18) * Math.PI * 0.72);
        return L.rBody * baseRound * shoulderBoost;
    };

    const evalBerrySlope = (y) => {
        const eps = 0.004 * S;
        const r0 = evalBerryR(Math.max(0.002 * S, y - eps));
        const r1 = evalBerryR(Math.min(L.berryH - 0.002 * S, y + eps));
        return Math.atan2(r1 - r0, 2 * eps);
    };

    // 1. Primary Strawberry Body (watertight heart-tapered vinyl lathe)
    const bodyPts = [[0, 0], [L.rBody * 0.30, 0]];
    const profileSteps = 12;
    for (let i = 1; i < profileSteps; i++) {
        const y = (i / profileSteps) * L.berryH;
        bodyPts.push([evalBerryR(y), y]);
    }
    bodyPts.push([L.rBody * 0.24, L.berryH * 0.985]);
    bodyPts.push([0, L.berryH * 0.965]);
    const berryGeo = makeLatheProfile(bodyPts, lodSeg(22, 14));
    animGroup.add(markNamedPart(makeMesh('strawberry_body', berryGeo, matBerry)));
    berryGeo.dispose();

    // 2. Embedded Golden Achenes (Phyllotaxis distribution, zero floating)
    const seedGeo = makeLatheProfile([
        [0, -L.rSeed * 1.35],
        [L.rSeed * 0.58, -L.rSeed * 0.45],
        [L.rSeed * 0.72, L.rSeed * 0.35],
        [L.rSeed * 0.36, L.rSeed * 1.05],
        [0, L.rSeed * 1.35]
    ], 8);
    const seedMinY = hasChocolateDip ? L.dipTopY + 0.022 * S : L.berryH * 0.16;
    const seedMaxY = L.berryH * 0.84;
    const totalSeeds = hasChocolateDip ? 12 : 18;
    const goldenAng = 2.39996323;
    for (let i = 0; i < totalSeeds; i++) {
        const t = (i + 0.5) / totalSeeds;
        const y = seedMinY + t * (seedMaxY - seedMinY);
        const ang = i * goldenAng + 0.35;
        const rSurf = evalBerryR(y);
        const slope = evalBerrySlope(y);
        const seed = makeMesh(`berry_seed_${i + 1}`, seedGeo, matSeed, false);
        seed.position.set(Math.cos(ang) * (rSurf - L.rSeed * 0.18), y, Math.sin(ang) * (rSurf - L.rSeed * 0.18));
        seed.rotation.order = 'YXZ';
        seed.rotation.y = -ang + Math.PI * 0.5;
        seed.rotation.x = slope;
        animGroup.add(seed);
    }
    seedGeo.dispose();

    // 3. Optional Glossy Chocolate Dip + Drip Beads + Swirl Drizzle
    if (hasChocolateDip) {
        const dipPts = [[0, 0], [L.rBody * 0.34, 0]];
        for (let i = 1; i <= 6; i++) {
            const y = (i / 6) * L.dipTopY;
            dipPts.push([evalBerryR(y) + 0.008 * S, y]);
        }
        dipPts.push([evalBerryR(L.dipTopY) + 0.004 * S, L.dipTopY + 0.005 * S]);
        dipPts.push([evalBerryR(L.dipTopY) - 0.012 * S, L.dipTopY - 0.004 * S]);
        dipPts.push([0, L.dipTopY - 0.008 * S]);
        const dipGeo = bakeConvexEdgeHighlight(makeLatheProfile(dipPts, lodSeg(22, 14)));
        animGroup.add(markNamedPart(makeMesh('berry_choc_dip', dipGeo, matDip)));
        dipGeo.dispose();

        const dripGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + 0.28;
            const yDrop = L.dipTopY + (0.004 + (i % 2) * 0.008) * S;
            const rDrip = evalBerryR(yDrop) + 0.005 * S;
            const drip = makeMesh(`choc_drip_${i + 1}`, dripGeo, matDip, false);
            drip.position.set(Math.cos(ang) * rDrip, yDrop, Math.sin(ang) * rDrip);
            drip.scale.set(1.0, 1.35 + (i % 2) * 0.35, 1.0);
            animGroup.add(drip);
        }
        dripGeo.dispose();

        const drizzleGeo = wrapRibbonOnSurface(
            (y) => evalBerryR(y) + 0.010 * S,
            0.024 * S,
            L.dipTopY - 0.014 * S,
            { turns: 2.2, samples: 34, thickness: 0.005 * S, width: 0.009 * S, embed: 0.002 * S, profile: 'round' }
        );
        animGroup.add(markNamedPart(makeMesh('choc_drizzle_ribbon', drizzleGeo, matDrizzle, false)));
        drizzleGeo.dispose();
    }

    // 4. Layered Calyx Crown (Hub + Outer Sepal Leaves + Inner Sepal Sprouts)
    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.berryH * 0.90],
        [L.rBody * 0.28, L.berryH * 0.92],
        [L.rBody * 0.34, L.berryH * 0.99],
        [L.rBody * 0.16, L.berryH + 0.016 * S],
        [0, L.berryH + 0.018 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('calyx_hub', hubGeo, matLeaf)));
    hubGeo.dispose();

    for (let i = 0; i < leafCount; i++) {
        const ang = (i / leafCount) * Math.PI * 2 + (rand() - 0.5) * 0.14;
        const c = Math.cos(ang), s = Math.sin(ang);
        const reach = L.rBody * (0.86 + (i % 2) * 0.12 + (rand() - 0.5) * 0.08);
        const y0 = L.berryH * 0.965;
        const yMid = L.berryH * 0.955 + (rand() - 0.5) * 0.008 * S;
        const yOuter = L.berryH * 0.875 + (i % 2) * 0.012 * S;
        const yTip = yOuter + (0.016 + (i % 2) * 0.010) * S;
        const pts = [
            [c * L.rBody * 0.12, y0, s * L.rBody * 0.12],
            [c * reach * 0.48, yMid + 0.008 * S, s * reach * 0.48],
            [c * reach * 0.86, yOuter, s * reach * 0.86],
            [c * reach * 1.12, yTip, s * reach * 1.12]
        ];
        const radii = [0.022 * S, 0.032 * S, 0.021 * S, 0.004 * S];
        const leafGeo = makeTaperedTube(pts, radii, 8, 6, { profile: 'ribbon', aspect: 0.26, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`calyx_leaf_${i + 1}`, leafGeo, matLeaf));
        leafGeo.dispose();
    }

    const innerCount = Math.max(3, Math.floor(leafCount * 0.5));
    for (let i = 0; i < innerCount; i++) {
        const ang = ((i + 0.5) / innerCount) * Math.PI * 2;
        const c = Math.cos(ang), s = Math.sin(ang);
        const rInner = L.rBody * 0.48;
        const pts = [
            [c * L.rBody * 0.08, L.berryH + 0.006 * S, s * L.rBody * 0.08],
            [c * rInner * 0.60, L.berryH + 0.024 * S, s * rInner * 0.60],
            [c * rInner, L.berryH + 0.032 * S, s * rInner]
        ];
        const innerGeo = makeTaperedTube(pts, [0.014 * S, 0.018 * S, 0.003 * S], 6, 6, { profile: 'ribbon', aspect: 0.28, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`calyx_inner_sepal_${i + 1}`, innerGeo, matLeaf, false));
        innerGeo.dispose();
    }

    // 5. Asymmetric Curved Stem + Cut Tip Cap
    const stemPts = [
        [0, L.berryH - 0.010 * S, 0],
        [0.008 * S, L.berryH + L.stemH * 0.38, -0.006 * S],
        [0.028 * S, L.berryH + L.stemH * 0.78, -0.014 * S],
        [0.052 * S, L.berryH + L.stemH, -0.018 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [L.rStem * 1.18, L.rStem * 0.88, L.rStem * 0.80, L.rStem * 1.05], 10, 8);
    animGroup.add(markNamedPart(makeMesh('berry_stem', stemGeo, matStem)));
    stemGeo.dispose();

    const stemCapGeo = new THREE.SphereGeometry(L.rStem * 1.02, 8, 6);
    const stemCap = makeMesh('stem_cut_cap', stemCapGeo, matStem, false);
    stemCap.position.set(0.052 * S, L.berryH + L.stemH, -0.018 * S);
    stemCap.scale.set(1.0, 0.45, 1.0);
    animGroup.add(stemCap);
    stemCapGeo.dispose();

    // 6. Asymmetric Side Strawberry Blossom + Energy Core Pivot (Localized Night Glow)
    const blossomAnchor = [-0.072 * S, L.berryH + 0.034 * S, 0.058 * S];
    const bStemGeo = makeTaperedTube([
        [0, L.berryH + 0.006 * S, 0],
        [-0.036 * S, L.berryH + 0.036 * S, 0.030 * S],
        blossomAnchor
    ], [0.008 * S, 0.006 * S, 0.007 * S], 6, 6);
    animGroup.add(makeMesh('blossom_stem', bStemGeo, matStem, false));
    bStemGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, blossomAnchor, {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const coreGeo = new THREE.SphereGeometry(L.rBlossom * 0.62, 10, 8);
    const coreMesh = makeMesh('blossom_core', coreGeo, matCore, false);
    coreMesh.scale.set(1.0, 0.68, 1.0);
    corePivot.add(markNamedPart(coreMesh));
    coreGeo.dispose();

    const petalGeo = makeSmoothBlob(L.rBlossom, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.85, scaleY: 0.32, scaleZ: 1.15, seed: 17 });
    for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.2;
        const p = makeMesh(`blossom_petal_${i + 1}`, petalGeo, matPetal, false);
        p.position.set(Math.cos(a) * L.rBlossom * 1.18, -0.002 * S, Math.sin(a) * L.rBlossom * 1.18);
        p.rotation.y = -a + Math.PI * 0.5;
        p.rotation.x = 0.22;
        corePivot.add(p);
    }
    petalGeo.dispose();

    // 7. Morning Dewdrops (Front & Back-3/4 Polish)
    const dewGeo = new THREE.SphereGeometry(L.rDew, 10, 8);
    for (const [idx, ang, yFrac, sc] of [
        [1, 0.62, 0.72, 1.0],
        [2, 0.95, 0.56, 0.74],
        [3, -2.35, 0.66, 0.88]
    ]) {
        const y = L.berryH * yFrac;
        const r = evalBerryR(y) + L.rDew * 0.18;
        const dew = makeMesh(`berry_dew_${idx}`, dewGeo, matDew, false);
        dew.position.set(Math.cos(ang) * r, y, Math.sin(ang) * r);
        dew.scale.set(sc, sc * 1.18, sc);
        animGroup.add(dew);
    }
    dewGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.berryH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_strawberry_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}