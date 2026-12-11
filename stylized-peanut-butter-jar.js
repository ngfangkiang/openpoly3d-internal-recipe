// Asset: stylized_peanut_butter_jar | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'stylized_peanut_butter_jar',
    name: 'Stylized Peanut Butter Jar',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['food', 'jar', 'peanut_butter', 'grocery', 'kitchen', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        brandStyle: { type: 'select', group: 'style', default: 'creamy', options: ['creamy', 'crunchy', 'honey_roasted'] },
        brandColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.85, min: 0.40, max: 0.95, step: 0.05 },
        hasRibbedLid: { type: 'boolean', group: 'structure', default: true },
        hasDrippingPeanutButter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Smooth Creamy Style', values: { brandStyle: 'creamy', brandColor: '', fillRatio: 0.85, hasRibbedLid: true, hasDrippingPeanutButter: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Snack Jar', values: { brandStyle: 'crunchy', brandColor: '', fillRatio: 0.50, hasRibbedLid: true, hasDrippingPeanutButter: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Mega Family Tub', values: { brandStyle: 'honey_roasted', brandColor: '', fillRatio: 0.95, hasRibbedLid: true, hasDrippingPeanutButter: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Honey Jar', values: { brandStyle: 'honey_roasted', brandColor: '#FF9E2C', fillRatio: 0.80, hasRibbedLid: true, hasDrippingPeanutButter: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Nut Spread', values: { brandStyle: 'crunchy', brandColor: '#D4A24C', fillRatio: 0.70, hasRibbedLid: false, hasDrippingPeanutButter: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_strawberry_jam_jar', 'stylized_sliced_bread', 'stylized_butter_knife', 'stylized_milk_carton'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const brandStyle = pick(options.brandStyle, ['creamy', 'crunchy', 'honey_roasted'], 'creamy');
    const brandColor = typeof options.brandColor === 'string' ? options.brandColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.40, 0.95, 0.85);
    const hasRibbedLid = options.hasRibbedLid !== undefined ? Boolean(options.hasRibbedLid) : true;
    const hasDrippingPeanutButter = options.hasDrippingPeanutButter !== undefined ? Boolean(options.hasDrippingPeanutButter) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ brandStyle, brandColor, fillRatio, hasRibbedLid, hasDrippingPeanutButter, nightMode, scale: S });

    const STYLE_PALETTES = {
        creamy: { accent: '#C93B4B', lid: '#2F6FD6', labelBg: '#FFF6E5', butter: '#D9A466' },
        crunchy: { accent: '#56A846', lid: '#C93B4B', labelBg: '#EEF5FB', butter: '#CE9453' },
        honey_roasted: { accent: '#FF9E2C', lid: '#D4A24C', labelBg: '#FFF6E5', butter: '#C38740' }
    };
    const pal = STYLE_PALETTES[brandStyle] || STYLE_PALETTES.creamy;
    const primaryAccent = resolveHex(brandColor, pal.accent);

    const L = strictLayout({
        S,
        rJar: 0.12 * S,
        jarH: 0.26 * S,
        neckH: 0.045 * S,
        rNeck: 0.105 * S,
        lidH: 0.038 * S
    });

    const matJarGlass = makeMat('mat_jar_glass', 'glass_clear', {
        color: '#EAF8FF',
        roughness: 0.08,
        metalness: 0.15,
        transparent: true,
        opacity: 0.38,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matPeanutButter = makeMat('mat_peanut_butter', 'organic_skin', {
        color: pal.butter,
        roughness: 0.76,
        metalness: 0.03,
        emissive: pal.butter,
        emissiveIntensity: nightMode ? 1.15 : 0.12,
        dayEmissive: pal.butter,
        dayEmissiveIntensity: 0.12,
        nightEmissive: pal.butter,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const matLid = makeMat('mat_jar_lid', 'primary_surface', {
        color: pal.lid,
        roughness: 0.28,
        metalness: 0.10
    });

    const matLabel = makeMat('mat_jar_label', 'decal_ui', {
        color: pal.labelBg,
        roughness: 0.82,
        metalness: 0.02
    });

    const matAccent = makeMat('mat_brand_accent', 'cloth_accent', {
        color: primaryAccent,
        roughness: 0.45,
        metalness: 0.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = STYLE_PALETTES[applied.brandStyle] || STYLE_PALETTES.creamy;
        const resolvedAcc = rHex(applied.brandColor, p.accent);
        if (matByName.mat_jar_lid) matByName.mat_jar_lid.color.set(p.lid);
        if (matByName.mat_jar_label) matByName.mat_jar_label.color.set(p.labelBg);
        if (matByName.mat_brand_accent) matByName.mat_brand_accent.color.set(resolvedAcc);
        if (matByName.mat_peanut_butter) {
            matByName.mat_peanut_butter.color.set(p.butter);
            setDayEmissive(matByName.mat_peanut_butter, p.butter, 0.12);
            setNightEmissive(matByName.mat_peanut_butter, p.butter, 1.15);
        }
    });

    // Glass Jar Silhouette (Chunky G2 Rounded base and inset neck)
    const jarOuterGeo = makeLatheProfile([
        [0, 0],
        [L.rJar * 0.72, 0],
        [L.rJar, L.jarH * 0.08],
        [L.rJar, L.jarH * 0.88],
        [L.rNeck, L.jarH * 0.94],
        [L.rNeck, L.jarH + L.neckH * 0.80],
        [L.rNeck * 1.05, L.jarH + L.neckH],
        [L.rNeck * 0.90, L.jarH + L.neckH],
        [L.rNeck * 0.90, L.jarH * 0.96],
        [L.rJar - 0.012 * S, L.jarH * 0.88],
        [L.rJar - 0.012 * S, L.jarH * 0.08],
        [L.rJar * 0.60, 0.01 * S],
        [0, 0.01 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('jar_outer_glass', jarOuterGeo, matJarGlass, false)));
    jarOuterGeo.dispose();

    // Inside Peanut Butter volume based on fillRatio
    const contentMaxH = L.jarH * 0.88;
    const contentH = Math.max(L.jarH * 0.15, contentMaxH * fillRatio);
    const contentGeo = makeLatheProfile([
        [0, 0.011 * S],
        [L.rJar - 0.016 * S, 0.011 * S],
        [L.rJar - 0.016 * S, contentH],
        [0, contentH]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('jar_peanut_butter_content', contentGeo, matPeanutButter, false)));
    contentGeo.dispose();

    // Outer Vinyl Paper Brand Label
    const labelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rJar + 0.001 * S, L.jarH * 0.18],
        [L.rJar + 0.003 * S, L.jarH * 0.20],
        [L.rJar + 0.003 * S, L.jarH * 0.70],
        [L.rJar + 0.001 * S, L.jarH * 0.72]
    ], 18));
    animGroup.add(makeMesh('jar_brand_label', labelGeo, matLabel));
    labelGeo.dispose();

    // Cute Accent Trim Stripes on Label
    const stripeTopGeo = makeLatheProfile([
        [L.rJar + 0.004 * S, L.jarH * 0.63],
        [L.rJar + 0.004 * S, L.jarH * 0.67]
    ], 18);
    animGroup.add(makeMesh('jar_label_top_stripe', stripeTopGeo, matAccent));
    stripeTopGeo.dispose();

    const stripeBotGeo = makeLatheProfile([
        [L.rJar + 0.004 * S, L.jarH * 0.23],
        [L.rJar + 0.004 * S, L.jarH * 0.27]
    ], 18);
    animGroup.add(makeMesh('jar_label_bottom_stripe', stripeBotGeo, matAccent));
    stripeBotGeo.dispose();

    // Jar Lid
    const lidBaseY = L.jarH + L.neckH - 0.008 * S;
    const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, lidBaseY],
        [L.rNeck * 1.12, lidBaseY],
        [L.rNeck * 1.15, lidBaseY + 0.006 * S],
        [L.rNeck * 1.15, lidBaseY + L.lidH],
        [L.rNeck * 1.05, lidBaseY + L.lidH + 0.004 * S],
        [0, lidBaseY + L.lidH + 0.004 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('jar_lid', lidGeo, matLid)));
    lidGeo.dispose();

    // Chunky Decorative Vertical Ridges on Lid
    if (hasRibbedLid) {
        const ridgeGeo = makeRoundedBox(0.008 * S, L.lidH - 0.004 * S, 0.004 * S, 0.002 * S, 1, 2.5);
        const numRidges = 16;
        for (let i = 0; i < numRidges; i++) {
            const angle = (i / numRidges) * Math.PI * 2;
            const rMesh = makeMesh(`jar_lid_ridge_${i + 1}`, ridgeGeo, matLid);
            rMesh.position.set(
                Math.cos(angle) * L.rNeck * 1.145,
                lidBaseY + L.lidH * 0.5,
                Math.sin(angle) * L.rNeck * 1.145
            );
            rMesh.rotation.y = -angle;
            animGroup.add(rMesh);
        }
        ridgeGeo.dispose();
    }

    // Stylized drippings wrapping or running down the face of the jar
    if (hasDrippingPeanutButter) {
        const dripPts = [
            [L.rJar + 0.002 * S, L.jarH * 0.82, 0],
            [L.rJar + 0.005 * S, L.jarH * 0.78, 0.02 * S],
            [L.rJar + 0.008 * S, L.jarH * 0.72, 0.03 * S],
            [L.rJar + 0.005 * S, L.jarH * 0.68, 0.01 * S]
        ];
        const dripGeo = makeTaperedTube(dripPts, 0.010 * S, 8, 4, { profile: 'strap' });
        const dripMesh = makeMesh('jar_butter_drip_front', dripGeo, matPeanutButter);
        dripMesh.position.set(0, 0, L.rJar * 0.08);
        animGroup.add(dripMesh);
        dripGeo.dispose();
    }

    // Cute stylized roasted peanuts lying at the base of the jar (Asymmetric accessory detail)
    const peanutShellGeo = makeLatheProfile([
        [0, 0],
        [0.015 * S, 0.008 * S],
        [0.012 * S, 0.022 * S],
        [0.016 * S, 0.036 * S],
        [0, 0.044 * S]
    ], 10);

    const nut1 = makeMesh('base_roasted_peanut_1', peanutShellGeo, matPeanutButter);
    nut1.position.set(L.rJar * 1.05, 0.004 * S, L.rJar * 0.35);
    nut1.rotation.set(0.2, 0.6, 1.45);
    animGroup.add(nut1);

    const nut2 = makeMesh('base_roasted_peanut_2', peanutShellGeo, matPeanutButter);
    nut2.position.set(L.rJar * 0.90, 0.004 * S, -L.rJar * 0.55);
    nut2.rotation.set(-0.35, -0.85, 1.2);
    animGroup.add(nut2);

    peanutShellGeo.dispose();

    // Sockets and Colliders
    addSocket('pickup_center', animGroup, [0, L.jarH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_jar_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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