// Asset: iced_cinnamon_roll | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'iced_cinnamon_roll',
    name: 'Iced Cinnamon Roll',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.18, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['food', 'pastry', 'bakery', 'sweet', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        icingCoverage: { type: 'number', group: 'proportion', default: 0.75, min: 0.40, max: 0.95, step: 0.05 },
        swirlCount: { type: 'number', group: 'structure', default: 3.0, min: 2.0, max: 4.0, step: 1.0 },
        hasCherryGarnish: { type: 'boolean', group: 'structure', default: true },
        steamingState: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Glazed Roll', values: { rarity: 'rare', icingCoverage: 0.75, swirlCount: 3.0, hasCherryGarnish: true, steamingState: false, scale: 1.0 } },
        compact_min: { label: 'Mini Swirl Bite', values: { rarity: 'common', icingCoverage: 0.45, swirlCount: 2.0, hasCherryGarnish: false, steamingState: false, scale: 0.85 } },
        grand_max: { label: 'Colossal Royal Roll', values: { rarity: 'epic', icingCoverage: 0.95, swirlCount: 4.0, hasCherryGarnish: true, steamingState: false, scale: 1.20 } },
        night_or_state: { label: 'Glow-Steamed Roll', values: { rarity: 'epic', icingCoverage: 0.80, swirlCount: 3.0, hasCherryGarnish: true, steamingState: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Cinnamon Wheel', values: { rarity: 'common', icingCoverage: 0.40, swirlCount: 3.0, hasCherryGarnish: false, steamingState: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_baking_board', 'hot_espresso_cup', 'fantasy_loot_chest', 'golden_vinyl_baker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const icingCoverage = clamp(options.icingCoverage, 0.40, 0.95, 0.75);
    const swirlCount = clamp(options.swirlCount, 2.0, 4.0, 3.0);
    const hasCherryGarnish = options.hasCherryGarnish !== undefined ? Boolean(options.hasCherryGarnish) : true;
    const steamingState = Boolean(options.steamingState);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ rarity, icingCoverage, swirlCount, hasCherryGarnish, steamingState, scale: S });

    const PALETTES = {
        common: { bun: '#C48A54', shadow: '#5A3A22', icing: '#F9F1E6', cherry: '#A82E3C' },
        rare: { bun: '#B07038', shadow: '#4F2D18', icing: '#FFFBF5', cherry: '#C93B4B' },
        epic: { bun: '#945424', shadow: '#3B1E0A', icing: '#EEF5FB', cherry: '#E02B43' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;

    // Layout proportions: standard 0.35m chibi roll height & footprint
    const L = strictLayout({
        S,
        rollH: 0.16 * S,
        rOuter: 0.18 * S,
        rCherry: 0.032 * S
    });

    // PBR Roughness Ladder: Warm, dry, organic cake texture contrasted against hyper-glossy icing glaze and fruit skin.
    const matPastry = makeMat('mat_pastry_base', 'organic_skin', { color: pal.bun, roughness: 0.86, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matFilling = makeMat('mat_pastry_fill', 'wood_natural', { color: pal.shadow, roughness: 0.92, metalness: 0.0 });
    const matIcing = makeMat('mat_icing_glaze', 'primary_surface', { color: pal.icing, roughness: 0.18, metalness: 0.06 });
    const matGarnish = makeMat('mat_cherry_skin', 'glass_clear', { color: pal.cherry, roughness: 0.08, metalness: 0.15 });
    const matGarnishStem = makeMat('mat_cherry_stem', 'wood_natural', { color: '#3A5A22', roughness: 0.80, metalness: 0.0 });
    const matSteam = makeMat('mat_steam_cloud', 'emissive_core', {
        color: '#E0F4FF', roughness: 0.60, metalness: 0.0,
        transparent: true, opacity: steamingState ? 0.35 : 0.0,
        emissive: '#BCE5FF', emissiveIntensity: steamingState ? 0.90 : 0.0,
        dayEmissive: '#BCE5FF', dayEmissiveIntensity: steamingState ? 0.40 : 0.0,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: steamingState ? 1.50 : 0.0
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        if (matByName.mat_pastry_base) matByName.mat_pastry_base.color.set(p.bun);
        if (matByName.mat_pastry_fill) matByName.mat_pastry_fill.color.set(p.shadow);
        if (matByName.mat_icing_glaze) matByName.mat_icing_glaze.color.set(p.icing);
        if (matByName.mat_cherry_skin) matByName.mat_cherry_skin.color.set(p.cherry);
        if (matByName.mat_steam_cloud) {
            const visible = Boolean(applied.steamingState);
            matByName.mat_steam_cloud.opacity = visible ? 0.35 : 0.0;
            setDayEmissive(matByName.mat_steam_cloud, '#BCE5FF', visible ? 0.40 : 0.0);
            setNightEmissive(matByName.mat_steam_cloud, '#00E5FF', visible ? 1.50 : 0.0);
        }
    });

    // Step 1: Base Pastry Spiral geometry
    // To construct a gorgeous continuous helical spiral without raw primitives or overlapping, 
    // we trace the path using beveled profile paths projected over nested concentric loops.
    const loopSegments = 16;
    const ribbonRibs = loopSegments * swirlCount;

    // Helper functions for procedural spiral trajectory coordinates
    const getSpiralRadius = (t) => {
        const minR = L.rOuter * 0.22;
        const maxR = L.rOuter * 0.98;
        return minR + (maxR - minR) * t;
    };

    const getSpiralHeight = (t) => {
        // Dough rises more in the center, giving the classic domed dome profile
        return L.rollH * (0.35 + 0.65 * Math.sin((1.0 - t) * Math.PI * 0.5));
    };

    // Construct the nested spiral dough coils
    const spiralPts = [];
    for (let i = 0; i <= ribbonRibs; i++) {
        const t = i / ribbonRibs;
        const angle = t * Math.PI * 2.0 * swirlCount;
        const r = getSpiralRadius(t);
        const y = getSpiralHeight(t);
        spiralPts.push([Math.cos(angle) * r, y, Math.sin(angle) * r]);
    }

    // High level tube generation for plump, yummy physical coils
    const pastryBaseGeo = makeTaperedTube(spiralPts, 0.038 * S, 12, 6, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('cinnamon_roll_dough', pastryBaseGeo, matPastry)));
    pastryBaseGeo.dispose();

    // Step 2: Dark cinnamon-sugar filling coils nestled between dough layers
    const fillingPts = [];
    for (let i = 0; i < ribbonRibs; i++) {
        const t = (i + 0.5) / ribbonRibs; // Offset from dough coils
        const angle = t * Math.PI * 2.0 * swirlCount;
        const r = getSpiralRadius(t) - 0.008 * S;
        const y = getSpiralHeight(t) * 0.94;
        fillingPts.push([Math.cos(angle) * r, y, Math.sin(angle) * r]);
    }

    const pastryFillGeo = makeTaperedTube(fillingPts, 0.015 * S, 8, 4, { profile: 'strap' });
    animGroup.add(makeMesh('cinnamon_roll_filling', pastryFillGeo, matFilling));
    pastryFillGeo.dispose();

    // Step 3: Glossy sweet icing glazes and drippings flowing downwards
    const icingPts = [];
    const maxIcingIndex = Math.floor(ribbonRibs * icingCoverage);
    for (let i = 0; i <= maxIcingIndex; i++) {
        const t = i / ribbonRibs;
        const angle = t * Math.PI * 2.0 * swirlCount;
        const r = getSpiralRadius(t);
        const y = getSpiralHeight(t) + 0.014 * S; // Offset icing slightly above the dough
        icingPts.push([Math.cos(angle) * r, y, Math.sin(angle) * r]);
    }

    if (icingPts.length >= 2) {
        const icingGeo = makeTaperedTube(icingPts, 0.024 * S, 10, 5, { profile: 'round' });
        animGroup.add(makeMesh('cinnamon_roll_icing', icingGeo, matIcing));
        icingGeo.dispose();
    }

    // Draw some organic frosting drips on the perimeter
    const dripGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.012 * S, -0.04 * S], [0.004 * S, -0.052 * S], [0, -0.052 * S]
    ], 8);
    for (let j = 0; j < 3; j++) {
        const dripAng = (j * 1.8 + 0.4) * Math.PI;
        const dr = L.rOuter * 0.94;
        const dripMesh = makeMesh(`icing_drip_${j + 1}`, dripGeo, matIcing);
        dripMesh.position.set(Math.cos(dripAng) * dr, L.rollH * 0.54, Math.sin(dripAng) * dr);
        dripMesh.rotation.z = Math.PI * 0.08;
        animGroup.add(dripMesh);
    }
    dripGeo.dispose();

    // Step 4: Add cherry garnish with stem on the top central core
    if (hasCherryGarnish) {
        const cherryGeo = new THREE.SphereGeometry(L.rCherry, 12, 10);
        const cherryMesh = markNamedPart(makeMesh('cherry_garnish_body', cherryGeo, matGarnish));
        cherryMesh.position.set(0.015 * S, L.rollH + L.rCherry * 0.85, -0.01 * S);
        cherryMesh.scale.set(1.0, 0.94, 1.0); // Slightly squashed stylized apple silhouette
        animGroup.add(cherryMesh);
        cherryGeo.dispose();

        // Curved cherry stem
        const stemPts = [
            [0.015 * S, L.rollH + L.rCherry * 1.5, -0.01 * S],
            [-0.01 * S, L.rollH + L.rCherry * 2.8, -0.02 * S],
            [-0.045 * S, L.rollH + L.rCherry * 3.6, -0.05 * S]
        ];
        const stemGeo = makeTaperedTube(stemPts, 0.0035 * S, 6, 3, { profile: 'round' });
        animGroup.add(makeMesh('cherry_garnish_stem', stemGeo, matGarnishStem));
        stemGeo.dispose();
    }

    // Step 5: Steam cloud mesh for steaming state
    if (steamingState) {
        const steamGeo = new THREE.SphereGeometry(0.06 * S, 10, 8);
        for (let s = 0; s < 3; s++) {
            const st = makeMesh(`pastry_steam_puff_${s + 1}`, steamGeo, matSteam, false);
            st.position.set((s - 1) * 0.05 * S, L.rollH + 0.18 * S, (s % 2 === 0 ? 0.02 : -0.02) * S);
            st.scale.set(1.2, 0.8, 1.0);
            animGroup.add(st);
        }
        steamGeo.dispose();
    }

    // Interactive Sockets and Colliders
    addSocket('pickup_center', animGroup, [0, L.rollH * 0.6, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_cinnamon_roll', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}