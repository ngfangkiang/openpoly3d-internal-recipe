// Asset: clay_pottery_vessel | Pack: southeast_asia | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'clay_pottery_vessel',
    name: 'Clay Pottery Vessel',
    pack: 'southeast_asia',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'container_liquid', 'breakable_prop'],
    sceneTags: ['pottery', 'vessel', 'clay', 'ceramic', 'southeast_asia', 'historical', 'loot', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        potteryStyle: { type: 'select', group: 'style', default: 'terracotta', options: ['terracotta', 'celadon', 'glazed_ochre'] },
        engravingColor: { type: 'color', group: 'style', default: '' },
        bellyPlumpness: { type: 'number', group: 'proportion', default: 0.82, min: 0.65, max: 1.05, step: 0.05 },
        hasDoubleHandles: { type: 'boolean', group: 'structure', default: true },
        ancientGlow: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Urn', values: { potteryStyle: 'terracotta', engravingColor: '', bellyPlumpness: 0.82, hasDoubleHandles: true, ancientGlow: false, scale: 1.0 } },
        compact_min: { label: 'Small Clay Pot', values: { potteryStyle: 'terracotta', engravingColor: '', bellyPlumpness: 0.65, hasDoubleHandles: false, ancientGlow: false, scale: 0.80 } },
        grand_max: { label: 'Imperial Celadon Jar', values: { potteryStyle: 'celadon', engravingColor: '', bellyPlumpness: 1.05, hasDoubleHandles: true, ancientGlow: false, scale: 1.25 } },
        night_or_state: { label: 'Glowing Relic Jar', values: { potteryStyle: 'glazed_ochre', engravingColor: '#FF9E2C', bellyPlumpness: 0.90, hasDoubleHandles: true, ancientGlow: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Ochre Pitcher', values: { potteryStyle: 'glazed_ochre', engravingColor: '', bellyPlumpness: 0.70, hasDoubleHandles: false, ancientGlow: false, scale: 1.0 } }
    },
    relatedAssets: ['ancient_bronze_gong', 'bamboo_woven_basket', 'wayang_kulit_shadow_puppet', 'golden_vinyl_monk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const potteryStyle = pick(options.potteryStyle, ['terracotta', 'celadon', 'glazed_ochre'], 'terracotta');
    const engravingColor = typeof options.engravingColor === 'string' ? options.engravingColor.trim() : '';
    const bellyPlumpness = clamp(options.bellyPlumpness, 0.65, 1.05, 0.82);
    const hasDoubleHandles = options.hasDoubleHandles !== undefined ? Boolean(options.hasDoubleHandles) : true;
    const ancientGlow = Boolean(options.ancientGlow);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ potteryStyle, engravingColor, bellyPlumpness, hasDoubleHandles, ancientGlow, scale: S });

    const STYLE_PALETTES = {
        terracotta: { clay: '#C96D4B', rim: '#9E4E30', pattern: '#FFF6E5' },
        celadon: { clay: '#9DC8B2', rim: '#7AA991', pattern: '#EEF5FB' },
        glazed_ochre: { clay: '#D4A24C', rim: '#9C6B3F', pattern: '#FF9E2C' }
    };
    const pal = STYLE_PALETTES[potteryStyle] || STYLE_PALETTES.terracotta;
    const glowHex = resolveHex(engravingColor, pal.pattern);

    const L = strictLayout({
        S,
        rBase: 0.082 * S,
        rBelly: 0.165 * bellyPlumpness * S,
        rNeck: 0.062 * S,
        rRim: 0.096 * S,
        bodyH: 0.26 * S,
        neckH: 0.06 * S,
        totalH: 0.32 * S
    });

    const matClay = makeMat('mat_vessel_clay', 'stone_mineral', { color: pal.clay, roughness: 0.88, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matRimTrim = makeMat('mat_vessel_trim', 'stone_mineral', { color: pal.rim, roughness: 0.76, metalness: 0.04 });
    const matPattern = makeMat('mat_vessel_pattern', 'emissive_core', {
        color: glowHex, roughness: 0.32, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: ancientGlow ? 1.50 : 0.0,
        dayEmissive: glowHex, dayEmissiveIntensity: ancientGlow ? 0.35 : 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: ancientGlow ? 1.50 : 0.0
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = STYLE_PALETTES[applied.potteryStyle] || STYLE_PALETTES.terracotta;
        const g = rHex(applied.engravingColor, p.pattern);
        if (matByName.mat_vessel_clay) matByName.mat_vessel_clay.color.set(p.clay);
        if (matByName.mat_vessel_trim) matByName.mat_vessel_trim.color.set(p.rim);
        if (matByName.mat_vessel_pattern) {
            matByName.mat_vessel_pattern.color.set(g);
            const intensity = applied.ancientGlow ? 1.50 : 0.0;
            setDayEmissive(matByName.mat_vessel_pattern, g, intensity * 0.25);
            setNightEmissive(matByName.mat_vessel_pattern, g, intensity);
        }
    });

    // Melukis badan utama tembikar tanah liat
    const potGeo = makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBelly, L.bodyH * 0.42],
        [L.rNeck, L.bodyH],
        [L.rNeck, L.bodyH + L.neckH * 0.65],
        [L.rRim, L.bodyH + L.neckH],
        [L.rRim * 0.85, L.bodyH + L.neckH],
        [L.rNeck * 0.82, L.bodyH + L.neckH * 0.45],
        [0.015 * S, L.bodyH * 0.08],
        [0, L.bodyH * 0.08]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('vessel_body_pot', potGeo, matClay, false)));
    potGeo.dispose();

    // Hiasan Rim Atas (Muncung Tembikar)
    const lipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRim * 0.84, L.bodyH + L.neckH - 0.008 * S],
        [L.rRim * 1.08, L.bodyH + L.neckH - 0.008 * S],
        [L.rRim * 1.08, L.bodyH + L.neckH + 0.006 * S],
        [L.rRim * 0.84, L.bodyH + L.neckH + 0.006 * S]
    ], 18));
    animGroup.add(makeMesh('vessel_rim_lip', lipGeo, matRimTrim));
    lipGeo.dispose();

    // Jalur Motif Garisan Terukir di Sekeliling Bahagian Belly (60-30-10 contrast)
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBelly * 0.96, L.bodyH * 0.38],
        [L.rBelly * 1.012, L.bodyH * 0.39],
        [L.rBelly * 1.012, L.bodyH * 0.45],
        [L.rBelly * 0.96, L.bodyH * 0.46]
    ], 18));
    animGroup.add(makeMesh('vessel_decorative_band', bandGeo, matRimTrim));
    bandGeo.dispose();

    // Corak Motif Hiasan Bercahaya (Ancient Engravings)
    const patternHeight = L.bodyH * 0.42;
    const patternRadius = L.rBelly * 1.016;
    const ringSegs = 24;
    const engraveGeo = new THREE.CylinderGeometry(patternRadius, patternRadius, 0.018 * S, ringSegs, 1, true);
    const engraveMesh = makeMesh('vessel_glowing_engraving', engraveGeo, matPattern, false);
    engraveMesh.position.set(0, patternHeight, 0);
    animGroup.add(engraveMesh);
    engraveGeo.dispose();

    // Tambahan Pemegang Berkembar Tradisional (Jika diaktifkan)
    if (hasDoubleHandles) {
        const hPointsRight = [];
        const handleSteps = 8;
        for (let i = 0; i <= handleSteps; i++) {
            const t = i / handleSteps;
            const theta = t * Math.PI;
            const y = L.bodyH * 0.46 + (L.bodyH * 0.42) * t;
            
            // Kira jejari luaran tembikar pada ketinggian y
            const u = Math.max(0, Math.min(1, y / L.bodyH));
            const baseR = L.rNeck + (L.rBelly - L.rNeck) * Math.sin(u * Math.PI);
            
            // Unjuran bentuk pemegang melengkung keluar (chunky handle silhouette)
            const handleCurveX = baseR + Math.sin(theta) * 0.048 * S;
            hPointsRight.push([handleCurveX, y, 0]);
        }

        // Pemegang Kanan
        const handleGeoRight = makeTaperedTube(hPointsRight, 0.011 * S, 8, 4, { profile: 'rounded' });
        animGroup.add(makeMesh('vessel_handle_r', handleGeoRight, matClay));
        handleGeoRight.dispose();

        // Pemegang Kiri (Asimetri dwi-paksi melalui salinan terbalik)
        const hPointsLeft = hPointsRight.map(([x, y, z]) => [-x, y, z]);
        const handleGeoLeft = makeTaperedTube(hPointsLeft, 0.011 * S, 8, 4, { profile: 'rounded' });
        animGroup.add(makeMesh('vessel_handle_l', handleGeoLeft, matClay));
        handleGeoLeft.dispose();
    }

    // Soket Pickup & Collider Standard
    addSocket('pickup_center', animGroup, [0, L.totalH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_vessel_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}