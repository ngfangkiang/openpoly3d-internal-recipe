// Asset: glass_hot_sauce_bottle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'glass_hot_sauce_bottle',
    name: 'Glass Hot Sauce Bottle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['bottle', 'hotsauce', 'food', 'pickup', 'kitchen', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        spiciness: { type: 'select', group: 'style', default: 'hot', options: ['mild', 'hot', 'diablo'] },
        fillRatio: { type: 'number', group: 'proportion', default: 0.82, min: 0.35, max: 0.95, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Signature Chili Sauce', values: { spiciness: 'hot', fillRatio: 0.82, scale: 1.0, nightMode: false } },
        compact_min: { label: 'Mini Chili Dropper', values: { spiciness: 'mild', fillRatio: 0.50, scale: 0.80, nightMode: false } },
        grand_max: { label: 'Mega Diablo Flask', values: { spiciness: 'diablo', fillRatio: 0.95, scale: 1.25, nightMode: false } },
        night_or_state: { label: 'Radioactive Hot Chili', values: { spiciness: 'diablo', fillRatio: 0.85, scale: 1.0, nightMode: true } },
        alt_silhouette: { label: 'Half-Empty Jalapeno', values: { spiciness: 'mild', fillRatio: 0.35, scale: 1.0, nightMode: false } }
    },
    relatedAssets: ['stylized_chili_pepper', 'kitchen_cutting_board', 'vintage_soup_ladle', 'wooden_spice_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, bakeConvexEdgeHighlight, 
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, 
        setAppliedOptions, finalizeAsset
    } = K;

    const spiciness = pick(options.spiciness, ['mild', 'hot', 'diablo'], 'hot');
    const fillRatio = clamp(options.fillRatio, 0.35, 0.95, 0.82);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ spiciness, fillRatio, scale: S, nightMode });

    // 60-30-10 Color Palettes matching spiciness profile
    const PALETTES = {
        mild: { sauce: '#39A935', cap: '#F1C40F', label: '#FFF6E5' },   // Jalapeno Green / Yellow Cap
        hot: { sauce: '#E74C3C', cap: '#2C3E50', label: '#FFF6E5' },    // Cayenne Red / Dark Gray Cap
        diablo: { sauce: '#9B111E', cap: '#111111', label: '#00E5FF' }  // Dark Red / Ghost Black Cap (Cyan decal accents)
    };
    const pal = PALETTES[spiciness] || PALETTES.hot;
    const sauceHex = resolveHex('', pal.sauce);

    const L = strictLayout({
        S,
        rBase: 0.052 * S,
        rBody: 0.050 * S,
        rNeck: 0.020 * S,
        bodyH: 0.18 * S,
        neckH: 0.09 * S,
        totH: 0.27 * S
    });

    // PBR Roughness settings
    const matGlass = makeMat('mat_bottle_glass', 'glass_clear', { 
        color: '#E6F7FF', 
        roughness: 0.10, 
        metalness: 0.15, 
        transparent: true, 
        opacity: 0.38, 
        side: THREE.FrontSide, 
        depthWrite: false 
    });

    const matSauce = makeMat('mat_sauce_core', 'emissive_core', {
        color: sauceHex, 
        roughness: 0.35, 
        metalness: 0.04,
        emissive: sauceHex, 
        emissiveIntensity: nightMode ? 1.50 : 0.15,
        dayEmissive: sauceHex, 
        dayEmissiveIntensity: 0.15, 
        nightEmissive: sauceHex, 
        nightEmissiveIntensity: 1.50
    });

    const matCap = makeMat('mat_bottle_cap', 'metal_hardware', { 
        color: pal.cap, 
        roughness: 0.28, 
        metalness: 0.52, 
        hdrMetalness: 0.85 
    });

    const matLabel = makeMat('mat_bottle_label', 'organic_skin', { 
        color: pal.label, 
        roughness: 0.75, 
        metalness: 0.02, 
        microKind: 'cloth_fold' 
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.spiciness] || PALETTES.hot;
        if (matByName.mat_sauce_core) {
            matByName.mat_sauce_core.color.set(p.sauce);
            setDayEmissive(matByName.mat_sauce_core, p.sauce, 0.15);
            setNightEmissive(matByName.mat_sauce_core, p.sauce, 1.50);
        }
        if (matByName.mat_bottle_cap) {
            matByName.mat_bottle_cap.color.set(p.cap);
        }
    });

    // Outer Glass Profile (Sleek classic hot sauce tower)
    const glassGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 0.90, 0],
        [L.rBase, 0.012 * S],
        [L.rBody, L.bodyH * 0.65],
        [L.rBody * 0.94, L.bodyH * 0.85],
        [L.rNeck * 1.30, L.bodyH],
        [L.rNeck, L.bodyH + 0.015 * S],
        [L.rNeck, L.bodyH + L.neckH * 0.88],
        [L.rNeck * 1.15, L.bodyH + L.neckH],
        [L.rNeck * 0.82, L.bodyH + L.neckH],
        [L.rNeck * 0.82, L.bodyH]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('sauce_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // Inner Sauce Profile (Reacts dynamically to fillRatio)
    const sauceTopY = 0.010 * S + (L.bodyH + L.neckH * 0.55 - 0.02 * S) * fillRatio;
    const sauceRadAtY = (y) => {
        if (y <= L.bodyH) {
            const pct = y / L.bodyH;
            return L.rBody - (L.rBody - L.rNeck * 1.30) * Math.pow(pct, 2.5);
        }
        return L.rNeck;
    };

    const sauceGeo = makeLatheProfile([
        [0, 0.008 * S],
        [L.rBase * 0.82, 0.008 * S],
        [L.rBody * 0.92, L.bodyH * 0.50],
        [sauceRadAtY(sauceTopY) * 0.93, sauceTopY],
        [0, sauceTopY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('sauce_liquid_fill', sauceGeo, matSauce, false)));
    sauceGeo.dispose();

    // Reusable beveled cap
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyH + L.neckH - 0.005 * S],
        [L.rNeck * 1.25, L.bodyH + L.neckH - 0.005 * S],
        [L.rNeck * 1.25, L.bodyH + L.neckH + 0.024 * S],
        [L.rNeck * 1.12, L.bodyH + L.neckH + 0.030 * S],
        [0, L.bodyH + L.neckH + 0.030 * S]
    ], 14));
    animGroup.add(makeMesh('sauce_screw_cap', capGeo, matCap));
    capGeo.dispose();

    // Secondary Asset Detail: Outer Label Band
    const labelH = 0.075 * S;
    const labelY = L.bodyH * 0.15;
    const labelGeo = makeLatheProfile([
        [L.rBody + 0.0012 * S, labelY],
        [L.rBody + 0.0012 * S, labelY + labelH],
        [L.rBody * 0.90, labelY + labelH],
        [L.rBody * 0.90, labelY]
    ], 16);
    animGroup.add(makeMesh('sauce_paper_label', labelGeo, matLabel));
    labelGeo.dispose();

    // Rigging and Colliders
    addSocket('pickup_handle', animGroup, [0, L.bodyH * 0.60, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bottle_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}