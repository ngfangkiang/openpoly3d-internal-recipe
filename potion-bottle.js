// Asset: potion_bottle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'potion_bottle',
    name: 'Alchemist Potion Bottle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['potion', 'flask', 'loot', 'pickup', 'alchemy', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.72, min: 0.45, max: 0.88, step: 0.08 },
        hasBrassCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Elixir', values: { rarity: 'epic', accentColor: '', fillRatio: 0.72, hasBrassCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Vial', values: { rarity: 'rare', accentColor: '', fillRatio: 0.45, hasBrassCage: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Philosopher Flask', values: { rarity: 'legendary', accentColor: '', fillRatio: 0.88, hasBrassCage: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Night Brew', values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.75, hasBrassCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Ruby Draught', values: { rarity: 'legendary', accentColor: '#FF3B6B', fillRatio: 0.65, hasBrassCage: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_vinyl_ranger', 'golden_aegis_greatsword', 'golden_arcane_vortex_rune'],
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
    const fillRatio = clamp(options.fillRatio, 0.45, 0.88, 0.72);
    const hasBrassCage = options.hasBrassCage !== undefined ? Boolean(options.hasBrassCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasBrassCage, nightMode, scale: S });

    const PALETTES = {
        rare: { liquid: '#2F81F7', cage: '#8E99A8', cork: '#9C6B3F' },
        epic: { liquid: '#A371F7', cage: '#D4A24C', cork: '#8B5A32' },
        legendary: { liquid: '#FF3B6B', cage: '#E6B84C', cork: '#7A4A28' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);

    const L = strictLayout({ S, rBelly: 0.145 * S, bodyH: 0.28 * S, neckH: 0.10 * S, rNeck: 0.046 * S });

    const matGlass = makeMat('mat_flask_glass', 'glass_clear', { color: '#D8F3FF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false });
    const matLiquid = makeMat('mat_flask_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.05,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.40 : 0.35,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.35, nightEmissive: liqHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matCork = makeMat('mat_flask_cork', 'wood_natural', { color: pal.cork, roughness: 0.84, metalness: 0.0, microKind: 'cork' });
    const matCage = makeMat('mat_flask_cage', 'metal_hardware', { color: pal.cage, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.liquid);
        if (matByName.mat_flask_cage) matByName.mat_flask_cage.color.set(p.cage);
        if (matByName.mat_flask_liquid) {
            matByName.mat_flask_liquid.color.set(g);
            setDayEmissive(matByName.mat_flask_liquid, g, 0.35);
            setNightEmissive(matByName.mat_flask_liquid, g, 1.40);
        }
    });

    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        return L.rNeck + (L.rBelly - L.rNeck) * Math.sin(u * Math.PI);
    };

    const glassGeo = makeLatheProfile([
        [0, 0], [L.rBelly * 0.62, 0], [L.rBelly, L.bodyH * 0.48], [L.rBelly * 0.84, L.bodyH * 0.80],
        [L.rNeck, L.bodyH], [L.rNeck, L.bodyH + L.neckH * 0.78], [L.rNeck * 1.28, L.bodyH + L.neckH],
        [L.rNeck * 0.85, L.bodyH + L.neckH], [L.rNeck * 0.85, L.bodyH]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('flask_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const liqTopY = 0.014 * S + (L.bodyH - 0.028 * S) * fillRatio;
    const liqGeo = makeLatheProfile([
        [0, 0.014 * S], [L.rBelly * 0.54, 0.014 * S], [L.rBelly * 0.88, Math.min(liqTopY * 0.65, L.bodyH * 0.48)],
        [evalOuterR(liqTopY) * 0.86, liqTopY], [0, liqTopY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('flask_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.45], [L.rNeck * 0.80, L.bodyH + L.neckH * 0.45],
        [L.rNeck * 1.06, L.bodyH + L.neckH + 0.055 * S], [0, L.bodyH + L.neckH + 0.062 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('flask_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.98, L.bodyH + 0.01 * S], [L.rNeck * 1.26, L.bodyH + 0.015 * S],
        [L.rNeck * 1.26, L.bodyH + 0.045 * S], [L.rNeck * 0.98, L.bodyH + 0.05 * S]
    ], 14));
    animGroup.add(makeMesh('flask_neck_collar', neckCollarGeo, matCage));
    neckCollarGeo.dispose();

    const lipRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.90, L.bodyH + L.neckH - 0.012 * S], [L.rNeck * 1.32, L.bodyH + L.neckH - 0.006 * S],
        [L.rNeck * 1.32, L.bodyH + L.neckH + 0.008 * S], [L.rNeck * 0.90, L.bodyH + L.neckH + 0.008 * S]
    ], 14));
    animGroup.add(makeMesh('flask_lip_rim', lipRingGeo, matCage));
    lipRingGeo.dispose();

    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyH + L.neckH + 0.056 * S], [L.rNeck * 0.72, L.bodyH + L.neckH + 0.056 * S],
        [L.rNeck * 0.56, L.bodyH + L.neckH + 0.072 * S], [0, L.bodyH + L.neckH + 0.072 * S]
    ], 10));
    animGroup.add(makeMesh('flask_cork_cap', corkCapGeo, matCage));
    corkCapGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const stud = makeMesh(`flask_collar_stud_${i + 1}`, studGeo, matCage);
        stud.position.set(Math.cos(a) * L.rNeck * 1.24, L.bodyH + 0.030 * S, Math.sin(a) * L.rNeck * 1.24);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (const [bi, bx, by, bz, bs] of [
        [1, 0.028, 0.35, 0.022, 1.0],
        [2, -0.032, 0.52, -0.018, 0.85],
        [3, 0.010, 0.68, -0.028, 0.70],
        [4, -0.016, 0.28, 0.030, 0.90]
    ]) {
        const bub = makeMesh(`flask_elixir_bubble_${bi}`, bubbleGeo, matLiquid, false);
        bub.position.set(bx * S, Math.min(liqTopY - 0.02 * S, L.bodyH * by), bz * S);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    if (hasBrassCage) {
        const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBelly * 0.68, 0], [L.rBelly * 0.72, 0.024 * S], [L.rBelly * 0.60, 0.024 * S], [0, 0.010 * S]
        ], 16));
        animGroup.add(makeMesh('flask_base_ring', footRingGeo, matCage));
        footRingGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 6; k++) {
                const y = 0.02 * S + (k / 6) * L.bodyH;
                const r = evalOuterR(y) + 0.008 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.007 * S, 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`flask_cage_rib_${i + 1}`, ribGeo, matCage));
            ribGeo.dispose();
        }
        const tagMesh = makeMesh('flask_wax_seal', makeRoundedBox(0.052 * S, 0.068 * S, 0.010 * S, 0.004 * S, 1, 2.5), matCork);
        tagMesh.position.set(0, L.bodyH * 0.56, L.rBelly + 0.012 * S);
        animGroup.add(tagMesh);
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_flask_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}