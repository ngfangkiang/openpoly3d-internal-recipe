// Asset: balsamic_vinegar_bottle | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | rigClass: handheld_showcase | Align: auto-bottom

export const meta = {
    id: 'balsamic_vinegar_bottle',
    name: 'Balsamic Vinegar Bottle',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'culinary_ingredient'],
    sceneTags: ['bottle', 'vinegar', 'balsamic', 'condiment', 'food', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'uncommon', options: ['common', 'uncommon', 'rare'] },
        fillRatio: { type: 'number', group: 'proportion', default: 0.80, min: 0.40, max: 0.95, step: 0.05 },
        hasGoldSeal: { type: 'boolean', group: 'structure', default: true },
        hasHangingTag: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aged Balsamic', values: { rarity: 'uncommon', fillRatio: 0.80, hasGoldSeal: true, hasHangingTag: true, scale: 1.0 } },
        compact_min: { label: 'Miniature Vial', values: { rarity: 'common', fillRatio: 0.40, hasGoldSeal: false, hasHangingTag: false, scale: 0.80 } },
        grand_max: { label: 'Reserve Decanter', values: { rarity: 'rare', fillRatio: 0.95, hasGoldSeal: true, hasHangingTag: true, scale: 1.20 } },
        night_or_state: { label: 'Luminous Vintage', values: { rarity: 'rare', fillRatio: 0.85, hasGoldSeal: true, hasHangingTag: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Dispenser', values: { rarity: 'uncommon', fillRatio: 0.70, hasGoldSeal: false, hasHangingTag: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_chef_hat', 'gourmet_olive_oil', 'rustic_bread_basket', 'wooden_cutting_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'uncommon', 'rare'], 'uncommon');
    const fillRatio = clamp(options.fillRatio, 0.40, 0.95, 0.80);
    const hasGoldSeal = options.hasGoldSeal !== undefined ? Boolean(options.hasGoldSeal) : true;
    const hasHangingTag = options.hasHangingTag !== undefined ? Boolean(options.hasHangingTag) : true;
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, fillRatio, hasGoldSeal, hasHangingTag, scale: S });

    const PALETTES = {
        common: { glass: '#2C2B29', label: '#EFECE6', ribbon: '#A24836' },
        uncommon: { glass: '#1F1E1C', label: '#FFF2D4', ribbon: '#3A5A40' },
        rare: { glass: '#141312', label: '#E2C285', ribbon: '#5C1D24' }
    };
    const pal = PALETTES[rarity] || PALETTES.uncommon;

    const L = strictLayout({
        S,
        bottleH: 0.36 * S,
        rBody: 0.065 * S,
        neckH: 0.12 * S,
        rNeck: 0.024 * S,
        rBase: 0.068 * S,
        shoulderH: 0.06 * S
    });

    // Dark vintage forest green/amber glass
    const matGlass = makeMat('mat_vinegar_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.12,
        metalness: 0.15,
        transparent: true,
        opacity: 0.72,
        side: THREE.FrontSide,
        depthWrite: false
    });

    // Dark, glossy, almost opaque rich mahogany-brown balsamic vinegar
    const matLiquid = makeMat('mat_vinegar_liquid', 'organic_skin', {
        color: '#28120B',
        roughness: 0.08,
        metalness: 0.04
    });

    const matCork = makeMat('mat_vinegar_cork', 'wood_natural', {
        color: '#A0785C',
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cork'
    });

    const matLabel = makeMat('mat_vinegar_label', 'cloth_accent', {
        color: pal.label,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'cloth'
    });

    const matGold = makeMat('mat_vinegar_gold', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.28,
        metalness: 0.58,
        hdrMetalness: 0.88
    });

    const matRibbon = makeMat('mat_vinegar_ribbon', 'cloth_accent', {
        color: pal.ribbon,
        roughness: 0.74,
        metalness: 0.0
    });

    registerStyleUpdater((applied, { matByName }) => {
        const p = PALETTES[applied.rarity] || PALETTES.uncommon;
        if (matByName.mat_vinegar_glass) matByName.mat_vinegar_glass.color.set(p.glass);
        if (matByName.mat_vinegar_label) matByName.mat_vinegar_label.color.set(p.label);
        if (matByName.mat_vinegar_ribbon) matByName.mat_vinegar_ribbon.color.set(p.ribbon);
    });

    const bodyEndH = L.bottleH - L.neckH - L.shoulderH;

    // Helper to evaluate bottle outer radius at any height
    const evalOuterR = (y) => {
        if (y <= bodyEndH) {
            // Slight G2 flare at the base
            const t = y / bodyEndH;
            return L.rBase + (L.rBody - L.rBase) * Math.sin(t * Math.PI * 0.5);
        } else if (y <= bodyEndH + L.shoulderH) {
            // Elegant sloping shoulder
            const t = (y - bodyEndH) / L.shoulderH;
            return L.rBody + (L.rNeck - L.rBody) * Math.sin(t * Math.PI * 0.5);
        } else {
            return L.rNeck;
        }
    };

    // 1. Outer Glass Vessel (G2 smooth chamfer, solid base)
    const glassGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 0.82, 0],
        [L.rBase, 0.016 * S],
        [L.rBody, bodyEndH],
        [L.rBody * 0.98, bodyEndH + L.shoulderH * 0.35],
        [L.rNeck * 1.35, bodyEndH + L.shoulderH],
        [L.rNeck, L.bottleH - 0.016 * S],
        [L.rNeck * 1.18, L.bottleH],
        [L.rNeck * 0.88, L.bottleH],
        [L.rNeck * 0.88, bodyEndH + L.shoulderH],
        [0, bodyEndH + L.shoulderH]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('vinegar_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // 2. Opaque Inner Liquid (No z-sorting flicker, flat meniscus)
    const maxLiqH = L.bottleH - L.neckH * 0.72;
    const liqTopY = 0.02 * S + (maxLiqH - 0.02 * S) * fillRatio;
    const liqPoints = [
        [0, 0.014 * S],
        [L.rBase * 0.80, 0.014 * S],
        [L.rBody * 0.94, Math.min(liqTopY * 0.72, bodyEndH)]
    ];
    if (liqTopY > bodyEndH) {
        liqPoints.push([evalOuterR(liqTopY) * 0.94, liqTopY]);
    } else {
        liqPoints.push([L.rBody * 0.94, liqTopY]);
    }
    liqPoints.push([0, liqTopY]);

    const liqGeo = makeLatheProfile(liqPoints, 16);
    animGroup.add(markNamedPart(makeMesh('vinegar_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    // 3. Cork & Top Pour Spout
    const corkGeo = makeLatheProfile([
        [0, L.bottleH - 0.008 * S],
        [L.rNeck * 0.82, L.bottleH - 0.008 * S],
        [L.rNeck * 0.95, L.bottleH + 0.048 * S],
        [0, L.bottleH + 0.048 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('vinegar_cork', corkGeo, matCork)));
    corkGeo.dispose();

    // 4. Conformed Wrapping Paper Label
    const labelH = L.bottleH * 0.42;
    const labelY = 0.04 * S;
    const labelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody * 1.008, labelY],
        [L.rBody * 1.012, labelY + 0.006 * S],
        [L.rBody * 1.012, labelY + labelH - 0.006 * S],
        [L.rBody * 1.008, labelY + labelH]
    ], 16));
    animGroup.add(makeMesh('vinegar_paper_label', labelGeo, matLabel));
    labelGeo.dispose();

    // 5. Foil Gold Neck Seal
    if (hasGoldSeal) {
        const foilGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rNeck * 0.92, L.bottleH - 0.04 * S],
            [L.rNeck * 1.02, L.bottleH - 0.02 * S],
            [L.rNeck * 1.22, L.bottleH + 0.004 * S],
            [L.rNeck * 1.22, L.bottleH + 0.012 * S],
            [L.rNeck * 0.62, L.bottleH + 0.016 * S],
            [0, L.bottleH + 0.016 * S]
        ], 14));
        animGroup.add(makeMesh('vinegar_foil_seal', foilGeo, matGold));
        foilGeo.dispose();
    }

    // 6. Hanging Vintage Neck Ribbon / Tag
    if (hasHangingTag) {
        const ribbonY = L.bottleH - L.neckH * 0.5;
        const neckR = evalOuterR(ribbonY);

        // Tie Ribbon around the neck
        const tieRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [neckR * 1.008, ribbonY - 0.006 * S],
            [neckR * 1.04, ribbonY],
            [neckR * 1.008, ribbonY + 0.006 * S]
        ], 12));
        animGroup.add(makeMesh('vinegar_ribbon_ring', tieRingGeo, matRibbon));
        tieRingGeo.dispose();

        // Hanging strip with a vintage wax seal medallion
        const stripPts = [
            [neckR * 1.02, ribbonY, 0],
            [neckR * 1.16, ribbonY - 0.03 * S, 0.01 * S],
            [neckR * 1.26, ribbonY - 0.08 * S, 0.02 * S]
        ];
        const stripGeo = makeTaperedTube(stripPts, [0.006 * S, 0.008 * S, 0.005 * S], 10, 6, { profile: 'strap' });
        animGroup.add(makeMesh('vinegar_ribbon_tail', stripGeo, matRibbon));
        stripGeo.dispose();

        // Wax seal medallion hanging off the ribbon tail
        const medallionMat = rarity === 'rare' ? matGold : matRibbon;
        const tagMesh = makeMesh('vinegar_medallion', makeRoundedBox(0.028 * S, 0.032 * S, 0.008 * S, 0.003 * S, 1, 2.3), medallionMat);
        tagMesh.position.set(neckR * 1.28, ribbonY - 0.092 * S, 0.022 * S);
        tagMesh.rotation.set(0.12, 0.08, -0.06);
        animGroup.add(tagMesh);
    }

    addSocket('pickup_center', animGroup, [0, L.bottleH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bottle_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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