// Asset: striped_popcorn_tub | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Description: A stylized, G2-beveled striped popcorn tub overflowing with fluffy golden kernels.

export const meta = {
    id: 'striped_popcorn_tub',
    name: 'Striped Popcorn Tub',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['popcorn', 'snack', 'cinema', 'food', 'pickup', 'vinyl_chibi', 'striped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'rare', 'epic'] },
        themeColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.75, min: 0.50, max: 0.95, step: 0.05 },
        hasTagOrGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fresh Classic Tub', values: { rarity: 'common', themeColor: '', fillRatio: 0.75, hasTagOrGarnish: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Snack Box', values: { rarity: 'common', themeColor: '#FF9E2C', fillRatio: 0.50, hasTagOrGarnish: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Cinema Bucket', values: { rarity: 'epic', themeColor: '', fillRatio: 0.95, hasTagOrGarnish: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Midnight Neon Tub', values: { rarity: 'epic', themeColor: '#00E5FF', fillRatio: 0.85, hasTagOrGarnish: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Butter Bucket', values: { rarity: 'rare', themeColor: '#FF3B6B', fillRatio: 0.70, hasTagOrGarnish: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'golden_vinyl_ranger', 'golden_aegis_greatsword'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'common');
    const themeColor = typeof options.themeColor === 'string' ? options.themeColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.50, 0.95, 0.75);
    const hasTagOrGarnish = options.hasTagOrGarnish !== undefined ? Boolean(options.hasTagOrGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, themeColor, fillRatio, hasTagOrGarnish, nightMode, scale: S });

    const THEME_PALETTES = {
        common: { primary: '#C93B4B', secondary: '#EEF5FB', accent: '#FFF6E5' }, // Classic red & white stripes
        rare: { primary: '#2F6FD6', secondary: '#EEF5FB', accent: '#D4A24C' },    // Royal blue theme
        epic: { primary: '#FF3B6B', secondary: '#3A414A', accent: '#00E5FF' }     // Cyber-neon pop theme
    };
    const pal = THEME_PALETTES[rarity] || THEME_PALETTES.common;
    const resolvedPrimary = resolveHex(themeColor, pal.primary);

    const L = strictLayout({
        S,
        tubH: 0.26 * S,
        rBot: 0.082 * S,
        rTop: 0.118 * S,
        wallThick: 0.007 * S,
        kernelH: 0.042 * S
    });

    // PBR Materials
    const matTubPrimary = makeMat('mat_tub_primary', 'primary_surface', { color: resolvedPrimary, roughness: 0.44, metalness: 0.04, aoAxis: 'y' });
    const matTubSecondary = makeMat('mat_tub_secondary', 'secondary_trim', { color: pal.secondary, roughness: 0.48, metalness: 0.02, aoAxis: 'y' });
    const matPopcorn = makeMat('mat_popcorn_kernel', 'organic_skin', {
        color: pal.accent, roughness: 0.82, metalness: 0.0,
        emissive: nightMode ? pal.accent : '#000000',
        emissiveIntensity: nightMode ? 0.85 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: pal.accent, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matTrimMetal = makeMat('mat_tub_metal', 'metal_hardware', { color: '#B8C4D0', roughness: 0.28, metalness: 0.52, hdrMetalness: 0.85 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const theme = THEME_PALETTES[applied.rarity] || THEME_PALETTES.common;
        const color1 = rHex(applied.themeColor, theme.primary);
        if (matByName.mat_tub_primary) matByName.mat_tub_primary.color.set(color1);
        if (matByName.mat_tub_secondary) matByName.mat_tub_secondary.color.set(theme.secondary);
        if (matByName.mat_popcorn_kernel) matByName.mat_popcorn_kernel.color.set(theme.accent);
    });

    // 1. Build Tub Exterior Profile using Lathe Profiles to form base walls
    const baseProfileGeo = makeLatheProfile([
        [0, 0], [L.rBot, 0], [L.rBot * 1.04, 0.012 * S], [L.rBot, 0.012 * S],
        [L.rBot, 0.016 * S], [L.rTop * 0.98, L.tubH * 0.98], [L.rTop, L.tubH],
        [L.rTop - L.wallThick, L.tubH], [L.rBot - L.wallThick * 0.85, 0.016 * S], [0, 0.016 * S]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('tub_chassis_base', baseProfileGeo, matTubSecondary, true)));
    baseProfileGeo.dispose();

    // 2. Extrude the Popcorn Stripes. We mount vertical offset straps/panels on the tub's tapered form.
    const stripCount = 8;
    for (let i = 0; i < stripCount; i++) {
        const ang = (i / stripCount) * Math.PI * 2;
        const c = Math.cos(ang), s = Math.sin(ang);
        
        // Define points corresponding directly to the outer slant profile of the tub
        const stripePts = [
            [c * L.rBot, 0.018 * S, s * L.rBot],
            [c * (L.rBot + (L.rTop - L.rBot) * 0.5), L.tubH * 0.5, s * (L.rBot + (L.rTop - L.rBot) * 0.5)],
            [c * L.rTop, L.tubH - 0.004 * S, s * L.rTop]
        ];
        // Create slightly raised tapered stripes to avoid Z-fighting coplanar issues
        const stripeGeo = makeTaperedTube(stripePts, 0.016 * S, 12, 6, { profile: 'strap', aspect: 1.25 });
        animGroup.add(makeMesh(`tub_stripe_${i + 1}`, stripeGeo, matTubPrimary, true));
        stripeGeo.dispose();
    }

    // 3. Rim collar & foot bands using beveled metal or plastic rings
    const topRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rTop - L.wallThick * 1.22, L.tubH - 0.002 * S], [L.rTop * 1.03, L.tubH - 0.002 * S],
        [L.rTop * 1.03, L.tubH + 0.008 * S], [L.rTop - L.wallThick * 1.22, L.tubH + 0.008 * S]
    ], 24));
    animGroup.add(makeMesh('tub_top_rim', topRimGeo, matTubPrimary, true));
    topRimGeo.dispose();

    const footBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBot * 0.96, 0.002 * S], [L.rBot * 1.05, 0.002 * S],
        [L.rBot * 1.04, 0.024 * S], [L.rBot * 0.95, 0.024 * S]
    ], 24));
    animGroup.add(makeMesh('tub_foot_band', footBandGeo, matTubSecondary, true));
    footBandGeo.dispose();

    // 4. Fill with popcorn clusters (organic blobs).
    const fillY = L.tubH - 0.022 * S;
    const corePopcornGeo = makeSmoothBlob(L.rTop * 0.96, { wSeg: 12, hSeg: 10, amp: 0.014 * S, freq: 2.8, scaleY: 0.65 });
    const corePopcornMesh = makeMesh('popcorn_heap_base', corePopcornGeo, matPopcorn, true);
    corePopcornMesh.position.set(0, fillY, 0);
    animGroup.add(markNamedPart(corePopcornMesh));
    corePopcornGeo.dispose();

    // Sculpt 3D individual kernels protruding over the edge in an overlapping G2 manner
    const kernelCount = Math.floor(10 * fillRatio);
    const kernelBaseGeo = makeSmoothBlob(0.018 * S, { amp: 0.006 * S, freq: 3.5, scaleX: 1.2, scaleY: 1.1, scaleZ: 1.0 });

    for (let j = 0; j < kernelCount; j++) {
        const phi = j * 1.61803 * Math.PI * 2; // Golden ratio spiral
        const rFrac = Math.sqrt(j / kernelCount) * 0.92;
        const rad = rFrac * L.rTop;
        const ky = fillY + L.kernelH * (1.0 - rFrac * 0.4) + Math.sin(j) * 0.008 * S;
        const kx = Math.cos(phi) * rad;
        const kz = Math.sin(phi) * rad;

        const kernel = makeMesh(`popcorn_kernel_cluster_${j + 1}`, kernelBaseGeo, matPopcorn, true);
        kernel.position.set(kx, ky, kz);
        kernel.rotation.set(Math.sin(j) * 0.8, Math.cos(j) * 1.2, Math.cos(j * 0.7) * 0.6);
        kernel.scale.setScalar(0.72 + Math.cos(j * 1.3) * 0.24);
        animGroup.add(kernel);
    }
    kernelBaseGeo.dispose();

    // 5. Narrative tag / garnish details
    if (hasTagOrGarnish) {
        // Decorative ticket decal mounted onto the center tub front
        const badgeGeo = makeRoundedBox(0.056 * S, 0.042 * S, 0.008 * S, 0.003 * S, 1, 2.5);
        const badgeMesh = makeMesh('tub_cinema_ticket_badge', badgeGeo, matTrimMetal, true);
        badgeMesh.position.set(0, L.tubH * 0.48, L.rBot + (L.rTop - L.rBot) * 0.48 + 0.012 * S);
        badgeMesh.rotation.x = 0.145; // Lean angled matching the tub wall slant
        animGroup.add(badgeMesh);
        badgeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.tubH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_popcorn_tub_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}