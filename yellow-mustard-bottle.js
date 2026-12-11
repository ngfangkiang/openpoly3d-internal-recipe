// Asset: yellow_mustard_bottle | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Stylized Diner Mustard Squeeze Bottle

export const meta = {
    id: 'yellow_mustard_bottle',
    name: 'Yellow Mustard Bottle',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['mustard', 'sauce', 'diner', 'condiment', 'bottle', 'food', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        plasticStyle: { type: 'select', group: 'style', default: 'classic_yellow', options: ['classic_yellow', 'honey_gold', 'organic_mustard'] },
        brandColor: { type: 'color', group: 'style', default: '' },
        fillLevel: { type: 'number', group: 'proportion', default: 0.85, min: 0.50, max: 0.95, step: 0.05 },
        hasRibbedGrip: { type: 'boolean', group: 'structure', default: true },
        squeezeDeform: { type: 'number', group: 'proportion', default: 0.0, min: 0.0, max: 0.40, step: 0.10 },
        nightGlow: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Diner Mustard', values: { plasticStyle: 'classic_yellow', brandColor: '', fillLevel: 0.85, hasRibbedGrip: true, squeezeDeform: 0.0, nightGlow: false, scale: 1.0 } },
        compact_min: { label: 'Chibi Travel Mustard', values: { plasticStyle: 'classic_yellow', brandColor: '', fillLevel: 0.50, hasRibbedGrip: false, squeezeDeform: 0.0, nightGlow: false, scale: 0.80 } },
        grand_max: { label: 'Grand Diner Dispenser', values: { plasticStyle: 'honey_gold', brandColor: '', fillLevel: 0.95, hasRibbedGrip: true, squeezeDeform: 0.0, nightGlow: false, scale: 1.25 } },
        night_or_state: { label: 'Neon Mustard Signifier', values: { plasticStyle: 'classic_yellow', brandColor: '#FFD700', fillLevel: 0.85, hasRibbedGrip: true, squeezeDeform: 0.10, nightGlow: true, scale: 1.0 } },
        alt_silhouette: { label: 'Squeezed Half-Empty', values: { plasticStyle: 'organic_mustard', brandColor: '#B57C1E', fillLevel: 0.60, hasRibbedGrip: true, squeezeDeform: 0.30, nightGlow: false, scale: 1.0 } }
    },
    relatedAssets: ['red_ketchup_bottle', 'vinyl_chibi_chef', 'stylized_diner_table', 'classic_hamburger_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const plasticStyle = pick(options.plasticStyle, ['classic_yellow', 'honey_gold', 'organic_mustard'], 'classic_yellow');
    const brandColor = typeof options.brandColor === 'string' ? options.brandColor.trim() : '';
    const fillLevel = clamp(options.fillLevel, 0.50, 0.95, 0.85);
    const hasRibbedGrip = options.hasRibbedGrip !== undefined ? Boolean(options.hasRibbedGrip) : true;
    const squeezeDeform = clamp(options.squeezeDeform, 0.0, 0.40, 0.0);
    const nightGlow = Boolean(options.nightGlow);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ plasticStyle, brandColor, fillLevel, hasRibbedGrip, squeezeDeform, nightGlow, scale: S });

    const STYLE_THEMES = {
        classic_yellow: { primary: '#FFC72C', cap: '#EE3124', decalBg: '#FFF3CD' },
        honey_gold: { primary: '#D4AF37', cap: '#F4F4F4', decalBg: '#FFFDF0' },
        organic_mustard: { primary: '#D49B0A', cap: '#3B7A57', decalBg: '#EAF4EC' }
    };
    const theme = STYLE_THEMES[plasticStyle] || STYLE_THEMES.classic_yellow;
    const mustardColor = resolveHex(brandColor, theme.primary);

    const L = strictLayout({
        S,
        rBase: 0.082 * S,
        rNeck: 0.038 * S,
        rSpout: 0.012 * S,
        bottleH: 0.24 * S,
        neckH: 0.036 * S,
        spoutH: 0.052 * S
    });

    // Materials Configuration
    const matBottle = makeMat('mat_mustard_bottle', 'primary_surface', {
        color: mustardColor,
        roughness: 0.42,
        metalness: 0.04,
        surfaceFinish: 'satin',
        microKind: 'rubber'
    });

    const matCap = makeMat('mat_mustard_cap', 'secondary_trim', {
        color: theme.cap,
        roughness: 0.28,
        metalness: 0.06,
        surfaceFinish: 'glossy'
    });

    const matDecal = makeMat('mat_mustard_decal', 'decal_ui', {
        color: theme.decalBg,
        roughness: 0.50,
        metalness: 0.02,
        dayEmissive: '#000000',
        nightEmissive: nightGlow ? mustardColor : '#000000',
        nightEmissiveIntensity: nightGlow ? 1.10 : 0.0
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setNightEmissive }) => {
        const curTheme = STYLE_THEMES[applied.plasticStyle] || STYLE_THEMES.classic_yellow;
        const mainColor = rHex(applied.brandColor, curTheme.primary);
        if (matByName.mat_mustard_bottle) matByName.mat_mustard_bottle.color.set(mainColor);
        if (matByName.mat_mustard_cap) matByName.mat_mustard_cap.color.set(curTheme.cap);
        if (matByName.mat_mustard_decal) {
            matByName.mat_mustard_decal.color.set(curTheme.decalBg);
            setNightEmissive(matByName.mat_mustard_decal, applied.nightGlow ? mainColor : '#000000', applied.nightGlow ? 1.10 : 0.0);
        }
    });

    // 1. Primary Bottle Body (Lathe Profiling)
    const baseR = L.rBase;
    const neckR = L.rNeck;
    const bodyPoints = [
        [0, 0],
        [baseR * 0.88, 0],
        [baseR, 0.016 * S],
        [baseR, L.bottleH * 0.45],
        [baseR * 0.96, L.bottleH * 0.70],
        [baseR * 0.82, L.bottleH * 0.92],
        [neckR, L.bottleH],
        [neckR, L.bottleH + L.neckH * 0.40],
        [neckR * 1.12, L.bottleH + L.neckH * 0.50],
        [neckR * 1.12, L.bottleH + L.neckH * 0.90],
        [neckR * 0.90, L.bottleH + L.neckH],
        [0, L.bottleH + L.neckH]
    ];

    // Optional Squeeze Deformation Deform Factor
    if (squeezeDeform > 0.0) {
        for (let i = 2; i <= 5; i++) {
            bodyPoints[i][0] *= (1.0 - squeezeDeform * 0.18);
        }
    }

    const bottleGeo = makeLatheProfile(bodyPoints, 18);
    const bottleMesh = makeMesh('mustard_body_mesh', bottleGeo, matBottle);
    animGroup.add(markNamedPart(bottleMesh));
    bottleGeo.dispose();

    // 2. Secondary Structure: Cap & Spout
    const capPoints = [
        [neckR * 0.86, L.bottleH + L.neckH * 0.70],
        [neckR * 1.20, L.bottleH + L.neckH * 0.70],
        [neckR * 1.20, L.bottleH + L.neckH * 1.20],
        [neckR, L.bottleH + L.neckH * 1.40],
        [L.rSpout * 1.30, L.bottleH + L.neckH * 1.40],
        [L.rSpout, L.bottleH + L.neckH + L.spoutH],
        [L.rSpout * 0.60, L.bottleH + L.neckH + L.spoutH],
        [0, L.bottleH + L.neckH + L.spoutH]
    ];
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile(capPoints, 16));
    const capMesh = makeMesh('mustard_cap_mesh', capGeo, matCap);
    animGroup.add(capMesh);
    capGeo.dispose();

    // 3. Tertiary Structure: Ribbed Grips
    if (hasRibbedGrip) {
        const gripSegs = 4;
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [baseR * 0.98, -0.005 * S],
            [baseR * 1.025, 0.0],
            [baseR * 0.98, 0.005 * S]
        ], 18));

        for (let i = 0; i < gripSegs; i++) {
            const gripRing = makeMesh(`mustard_grip_ring_${i + 1}`, ringGeo, matBottle);
            const hOffset = L.bottleH * 0.18 + (i * 0.028 * S);
            gripRing.position.set(0, hOffset, 0);
            animGroup.add(gripRing);
        }
        ringGeo.dispose();
    }

    // 4. Decal UI Label (Chibi Diner Shield Graphic Panel)
    const labelW = baseR * 1.45;
    const labelH = L.bottleH * 0.38;
    const labelD = baseR * 0.015;
    const labelGeo = makeRoundedBox(labelW, labelH, labelD, 0.008 * S, 1, 2.3);
    const labelMesh = makeMesh('mustard_branding_label', labelGeo, matDecal);
    labelMesh.position.set(0, L.bottleH * 0.48, baseR - 0.003 * S);
    animGroup.add(labelMesh);
    labelGeo.dispose();

    // Add Socket for handheld actions
    addSocket('pickup_center', animGroup, [0, L.bottleH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });

    // Colliders Integration
    addAutoCollider(animGroup, { name: 'col_mustard_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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