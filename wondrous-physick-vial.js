// Asset: wondrous_physick_vial | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Description: A beautiful, crystal-faceted wondrous physick vial with a cork, gold cage, and glowing magic liquid.

export const meta = {
    id: 'wondrous_physick_vial',
    name: 'Wondrous Physick Crystal Vial',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['potion', 'vial', 'loot', 'crystal', 'alchemy', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.75, min: 0.40, max: 0.90, step: 0.10 },
        hasCrystalCap: { type: 'boolean', group: 'structure', default: true },
        hasGoldenCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Wondrous Physick', values: { rarity: 'epic', accentColor: '', fillRatio: 0.75, hasCrystalCap: true, hasGoldenCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Petite Vial', values: { rarity: 'rare', accentColor: '', fillRatio: 0.40, hasCrystalCap: false, hasGoldenCage: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Crystal Phial', values: { rarity: 'legendary', accentColor: '', fillRatio: 0.90, hasCrystalCap: true, hasGoldenCage: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Glow Bioluminescent', values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.80, hasCrystalCap: true, hasGoldenCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unbound Ruby Droplet', values: { rarity: 'legendary', accentColor: '#FF3B6B', fillRatio: 0.65, hasCrystalCap: false, hasGoldenCage: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'elven_ritual_altar', 'wizard_crystal_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.40, 0.90, 0.75);
    const hasCrystalCap = options.hasCrystalCap !== undefined ? Boolean(options.hasCrystalCap) : true;
    const hasGoldenCage = options.hasGoldenCage !== undefined ? Boolean(options.hasGoldenCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasCrystalCap, hasGoldenCage, nightMode, scale: S });

    // Design-defined Palette Map
    const PALETTES = {
        rare: { liquid: '#2F81F7', metal: '#8E99A8', cork: '#9C6B3F', crystal: '#8FD3F4' },
        epic: { liquid: '#FF9E2C', metal: '#D4A24C', cork: '#8B5A32', crystal: '#FFD54F' }, // Epic is warm amber / gold
        legendary: { liquid: '#FF3B6B', metal: '#E6B84C', cork: '#7A4A28', crystal: '#FF8A80' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);

    const L = strictLayout({ S, rBelly: 0.13 * S, bodyH: 0.27 * S, neckH: 0.09 * S, rNeck: 0.042 * S });

    // Materials Configuration
    const matGlass = makeMat('mat_vial_glass', 'glass_clear', { 
        color: '#E0F7FA', roughness: 0.08, metalness: 0.15, 
        transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false 
    });
    const matLiquid = makeMat('mat_vial_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.12, metalness: 0.08,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.40, nightEmissive: liqHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCork = makeMat('mat_vial_cork', 'wood_natural', { color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork' });
    const matMetal = makeMat('mat_vial_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.92 });
    const matCrystal = makeMat('mat_vial_crystal', 'stone_mineral', { color: pal.crystal, roughness: 0.15, metalness: 0.35, transparent: true, opacity: 0.85 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.liquid);
        if (matByName.mat_vial_metal) matByName.mat_vial_metal.color.set(p.metal);
        if (matByName.mat_vial_crystal) matByName.mat_vial_crystal.color.set(p.crystal);
        if (matByName.mat_vial_liquid) {
            matByName.mat_vial_liquid.color.set(g);
            setDayEmissive(matByName.mat_vial_liquid, g, 0.40);
            setNightEmissive(matByName.mat_vial_liquid, g, 1.50);
        }
    });

    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        return L.rNeck + (L.rBelly - L.rNeck) * Math.sin(u * Math.PI);
    };

    // Faceted Crystal Glass Silhouette
    const glassProfile = [
        [0, 0], [L.rBelly * 0.50, 0], [L.rBelly, L.bodyH * 0.45], [L.rBelly * 0.78, L.bodyH * 0.75],
        [L.rNeck, L.bodyH], [L.rNeck, L.bodyH + L.neckH * 0.75], [L.rNeck * 1.25, L.bodyH + L.neckH],
        [L.rNeck * 0.82, L.bodyH + L.neckH], [L.rNeck * 0.82, L.bodyH]
    ];
    // Generate faceted lathe for crystalized design language (segments: 8)
    const glassGeo = makeFaceted(makeLatheProfile(glassProfile, 8));
    animGroup.add(markNamedPart(makeMesh('vial_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // Liquid geometry inside (mirrors glass interior)
    const liqTopY = 0.012 * S + (L.bodyH - 0.024 * S) * fillRatio;
    const liqGeo = makeLatheProfile([
        [0, 0.012 * S], [L.rBelly * 0.42, 0.012 * S], [L.rBelly * 0.85, Math.min(liqTopY * 0.60, L.bodyH * 0.45)],
        [evalOuterR(liqTopY) * 0.82, liqTopY], [0, liqTopY]
    ], 8);
    animGroup.add(markNamedPart(makeMesh('vial_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    // Cork Stopper
    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.40], [L.rNeck * 0.78, L.bodyH + L.neckH * 0.40],
        [L.rNeck * 1.02, L.bodyH + L.neckH + 0.050 * S], [0, L.bodyH + L.neckH + 0.055 * S]
    ], 10);
    animGroup.add(markNamedPart(makeMesh('vial_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    // Metallic Lip Rim
    const lipRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.88, L.bodyH + L.neckH - 0.010 * S], [L.rNeck * 1.28, L.bodyH + L.neckH - 0.005 * S],
        [L.rNeck * 1.28, L.bodyH + L.neckH + 0.008 * S], [L.rNeck * 0.88, L.bodyH + L.neckH + 0.008 * S]
    ], 12));
    animGroup.add(makeMesh('vial_lip_rim', lipRingGeo, matMetal));
    lipRingGeo.dispose();

    // Neck Ring Collar
    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.95, L.bodyH + 0.008 * S], [L.rNeck * 1.22, L.bodyH + 0.012 * S],
        [L.rNeck * 1.22, L.bodyH + 0.040 * S], [L.rNeck * 0.95, L.bodyH + 0.045 * S]
    ], 12));
    animGroup.add(makeMesh('vial_neck_collar', neckCollarGeo, matMetal));
    neckCollarGeo.dispose();

    // Tiny Ornate Studs on Neck Collar
    const studGeo = new THREE.SphereGeometry(0.008 * S, 6, 4);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const stud = makeMesh(`vial_collar_stud_${i + 1}`, studGeo, matMetal);
        stud.position.set(Math.cos(a) * L.rNeck * 1.20, L.bodyH + 0.026 * S, Math.sin(a) * L.rNeck * 1.20);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // Glowing Magical Bubbles in the Vial
    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 6, 4);
    for (const [bi, bx, by, bz, bs] of [
        [1, 0.025, 0.38, 0.020, 1.0],
        [2, -0.030, 0.55, -0.015, 0.85],
        [3, 0.008, 0.70, -0.025, 0.70],
        [4, -0.012, 0.25, 0.028, 0.90]
    ]) {
        const bub = makeMesh(`vial_magic_bubble_${bi}`, bubbleGeo, matLiquid, false);
        bub.position.set(bx * S, Math.min(liqTopY - 0.018 * S, L.bodyH * by), bz * S);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    // Crystal Shard Cap Ornament
    if (hasCrystalCap) {
        const crystalProfile = [
            [0, L.bodyH + L.neckH + 0.055 * S],
            [L.rNeck * 0.65, L.bodyH + L.neckH + 0.060 * S],
            [L.rNeck * 0.80, L.bodyH + L.neckH + 0.095 * S],
            [L.rNeck * 0.40, L.bodyH + L.neckH + 0.125 * S],
            [0, L.bodyH + L.neckH + 0.145 * S]
        ];
        const crystalGeo = makeFaceted(makeLatheProfile(crystalProfile, 6)); // Hexagonal faceted crystal shape
        const crystalMesh = makeMesh('vial_crystal_cap', crystalGeo, matCrystal);
        animGroup.add(crystalMesh);
        crystalGeo.dispose();

        // Decorative Metal Base Ring for the Crystal Cap
        const capBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rNeck * 0.50, L.bodyH + L.neckH + 0.052 * S],
            [L.rNeck * 0.75, L.bodyH + L.neckH + 0.054 * S],
            [L.rNeck * 0.70, L.bodyH + L.neckH + 0.062 * S],
            [L.rNeck * 0.45, L.bodyH + L.neckH + 0.064 * S]
        ], 10));
        animGroup.add(makeMesh('vial_crystal_cap_base', capBaseGeo, matMetal));
        capBaseGeo.dispose();
    }

    // Golden Protective Cage & Base Foot
    if (hasGoldenCage) {
        const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBelly * 0.62, 0], [L.rBelly * 0.66, 0.020 * S], [L.rBelly * 0.55, 0.020 * S], [0, 0.008 * S]
        ], 8)); // Faceted foot to match the crystal body
        animGroup.add(makeMesh('vial_base_ring', footRingGeo, matMetal));
        footRingGeo.dispose();

        // 4 Golden Vertical Ribs
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 5; k++) {
                const y = 0.015 * S + (k / 5) * L.bodyH;
                const r = evalOuterR(y) + 0.006 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.006 * S, 8, 4, { profile: 'strap' });
            animGroup.add(makeMesh(`vial_cage_rib_${i + 1}`, ribGeo, matMetal));
            ribGeo.dispose();
        }

        // Wax Sigil Crest
        const sigilMesh = makeMesh('vial_wax_seal', makeRoundedBox(0.048 * S, 0.060 * S, 0.008 * S, 0.003 * S, 1, 2), matCork);
        sigilMesh.position.set(0, L.bodyH * 0.55, L.rBelly + 0.010 * S);
        sigilMesh.rotation.y = 0;
        animGroup.add(sigilMesh);
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_vial_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}