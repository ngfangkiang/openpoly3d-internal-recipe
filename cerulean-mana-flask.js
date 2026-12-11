// Asset: cerulean_mana_flask | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'cerulean_mana_flask',
    name: 'Cerulean Mana Flask Decanter',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['potion', 'flask', 'decanter', 'mana', 'magic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.75, min: 0.45, max: 0.90, step: 0.05 },
        hasFiligreeCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cerulean Mana Flask', values: { rarity: 'epic', accentColor: '', fillRatio: 0.75, hasFiligreeCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Petite Mana Vial', values: { rarity: 'rare', accentColor: '', fillRatio: 0.45, hasFiligreeCage: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Archmage Decanter', values: { rarity: 'legendary', accentColor: '', fillRatio: 0.90, hasFiligreeCage: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Astral Decanter', values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.80, hasFiligreeCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unarmored Flask', values: { rarity: 'epic', accentColor: '#2F81F7', fillRatio: 0.70, hasFiligreeCage: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'golden_arcane_vortex_rune', 'alchemist_cauldron_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 0.90, 0.75);
    const hasFiligreeCage = options.hasFiligreeCage !== undefined ? Boolean(options.hasFiligreeCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasFiligreeCage, nightMode, scale: S });

    const PALETTES = {
        rare: { liquid: '#2F81F7', cage: '#8E99A8', cork: '#9C6B3F' },      // Sapphire Mana
        epic: { liquid: '#00D2FF', cage: '#B8C4D0', cork: '#6E4726' },      // Bright Cerulean Astral
        legendary: { liquid: '#00E5FF', cage: '#D4A24C', cork: '#5A3A22' } // Radiant Cyan Elven Gold
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);

    // Layout configuration matching Chibi scale
    const L = strictLayout({ S, rBelly: 0.15 * S, bodyH: 0.30 * S, neckH: 0.11 * S, rNeck: 0.048 * S });

    const matGlass = makeMat('mat_mana_glass', 'glass_clear', { color: '#E0F7FF', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false });
    const matLiquid = makeMat('mat_mana_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.12, metalness: 0.05,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.40, nightEmissive: liqHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCork = makeMat('mat_mana_cork', 'wood_natural', { color: pal.cork, roughness: 0.80, metalness: 0.02, microKind: 'cork' });
    const matCage = makeMat('mat_mana_cage', 'metal_hardware', { color: pal.cage, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.92 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.liquid);
        if (matByName.mat_mana_cage) matByName.mat_mana_cage.color.set(p.cage);
        if (matByName.mat_mana_liquid) {
            matByName.mat_mana_liquid.color.set(g);
            setDayEmissive(matByName.mat_mana_liquid, g, 0.40);
            setNightEmissive(matByName.mat_mana_liquid, g, 1.50);
        }
    });

    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        return L.rNeck + (L.rBelly - L.rNeck) * Math.sin(u * Math.PI);
    };

    // Main Decanter Glass body (Lathe)
    const glassGeo = makeLatheProfile([
        [0, 0], [L.rBelly * 0.60, 0], [L.rBelly, L.bodyH * 0.45], [L.rBelly * 0.82, L.bodyH * 0.80],
        [L.rNeck, L.bodyH], [L.rNeck, L.bodyH + L.neckH * 0.75], [L.rNeck * 1.30, L.bodyH + L.neckH],
        [L.rNeck * 0.88, L.bodyH + L.neckH], [L.rNeck * 0.88, L.bodyH]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('mana_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // Fluid mesh inside
    const liqTopY = 0.015 * S + (L.bodyH - 0.03 * S) * fillRatio;
    const liqGeo = makeLatheProfile([
        [0, 0.015 * S], [L.rBelly * 0.52, 0.015 * S], [L.rBelly * 0.86, Math.min(liqTopY * 0.60, L.bodyH * 0.45)],
        [evalOuterR(liqTopY) * 0.84, liqTopY], [0, liqTopY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('mana_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    // Wooden Cork stopper
    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.45], [L.rNeck * 0.82, L.bodyH + L.neckH * 0.45],
        [L.rNeck * 1.08, L.bodyH + L.neckH + 0.058 * S], [0, L.bodyH + L.neckH + 0.065 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('mana_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    // Metal lip rim collar
    const lipRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.92, L.bodyH + L.neckH - 0.014 * S], [L.rNeck * 1.35, L.bodyH + L.neckH - 0.008 * S],
        [L.rNeck * 1.35, L.bodyH + L.neckH + 0.008 * S], [L.rNeck * 0.92, L.bodyH + L.neckH + 0.008 * S]
    ], 14));
    animGroup.add(makeMesh('mana_lip_rim', lipRingGeo, matCage));
    lipRingGeo.dispose();

    // Metallic cap on top of cork
    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyH + L.neckH + 0.060 * S], [L.rNeck * 0.75, L.bodyH + L.neckH + 0.060 * S],
        [L.rNeck * 0.58, L.bodyH + L.neckH + 0.076 * S], [0, L.bodyH + L.neckH + 0.076 * S]
    ], 10));
    animGroup.add(makeMesh('mana_cork_cap', corkCapGeo, matCage));
    corkCapGeo.dispose();

    // Magic bubbles floating inside liquid
    const bubbleGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    for (const [bi, bx, by, bz, bs] of [
        [1, 0.030, 0.38, 0.025, 1.0],
        [2, -0.035, 0.55, -0.020, 0.80],
        [3, 0.012, 0.70, -0.030, 0.70],
        [4, -0.018, 0.30, 0.032, 0.90]
    ]) {
        const bub = makeMesh(`mana_bubble_${bi}`, bubbleGeo, matLiquid, false);
        bub.position.set(bx * S, Math.min(liqTopY - 0.025 * S, L.bodyH * by), bz * S);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    // Filigree cage (Strap style base & ribs)
    if (hasFiligreeCage) {
        const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBelly * 0.65, 0], [L.rBelly * 0.70, 0.025 * S], [L.rBelly * 0.58, 0.025 * S], [0, 0.012 * S]
        ], 16));
        animGroup.add(makeMesh('mana_base_ring', footRingGeo, matCage));
        footRingGeo.dispose();

        // 4 structural curved ribs wrapping the decanter
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 6; k++) {
                const y = 0.02 * S + (k / 6) * L.bodyH;
                const r = evalOuterR(y) + 0.007 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.008 * S, 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`mana_cage_rib_${i + 1}`, ribGeo, matCage));
            ribGeo.dispose();
        }

        // Ornamental wax seal / crest on the front
        const crestMesh = makeMesh('mana_wax_crest', makeRoundedBox(0.055 * S, 0.070 * S, 0.012 * S, 0.005 * S, 1, 2.5), matCork);
        crestMesh.position.set(0, L.bodyH * 0.55, L.rBelly + 0.010 * S);
        animGroup.add(crestMesh);
    }

    // Affordance sockets & colliders
    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_mana_decanter_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}