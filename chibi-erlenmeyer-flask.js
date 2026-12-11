// Asset: chibi_erlenmeyer_flask | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'chibi_erlenmeyer_flask',
    name: 'Chibi Erlenmeyer Flask',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['potion', 'flask', 'erlenmeyer', 'loot', 'alchemy', 'science', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.65, min: 0.35, max: 0.85, step: 0.05 },
        hasBrassCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Chibi Catalyst Flask', values: { rarity: 'epic', accentColor: '', fillRatio: 0.65, hasBrassCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Micro Vial', values: { rarity: 'rare', accentColor: '', fillRatio: 0.35, hasBrassCage: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Alchemist Overdrive Flask', values: { rarity: 'legendary', accentColor: '', fillRatio: 0.85, hasBrassCage: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Glow Catalyst', values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.70, hasBrassCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Acidic Serum', values: { rarity: 'legendary', accentColor: '#FF3B6B', fillRatio: 0.55, hasBrassCage: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_chemistry_station', 'golden_elixir_flask', 'chibi_cauldron_prop', 'mana_catalyst_crystal'],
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
    const fillRatio = clamp(options.fillRatio, 0.35, 0.85, 0.65);
    const hasBrassCage = options.hasBrassCage !== undefined ? Boolean(options.hasBrassCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasBrassCage, nightMode, scale: S });

    // Palette mapping for the 3 rarity tiers
    const PALETTES = {
        rare: { liquid: '#56A846', cage: '#8E99A8', cork: '#9C6B3F' }, // Toxic/Acidic Green
        epic: { liquid: '#2F6FD6', cage: '#D4A24C', cork: '#8B5A32' }, // Arcane Blue
        legendary: { liquid: '#FF3B6B', cage: '#E6B84C', cork: '#7A4A28' } // Ruby Catalyst
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);

    // Conical layout dimensions for Erlenmeyer Flask
    const L = strictLayout({ 
        S, 
        rBase: 0.15 * S,       // Conical bottom radius
        rNeck: 0.045 * S,      // Top cylindrical neck radius
        bodyH: 0.22 * S,       // Conical body height
        neckH: 0.08 * S        // Cylindrical neck extension
    });

    // Material assignments with appropriate PBR characteristics
    const matGlass = makeMat('mat_flask_glass', 'glass_clear', { 
        color: '#EAF8FF', 
        roughness: 0.08, 
        metalness: 0.12, 
        transparent: true, 
        opacity: 0.38, 
        side: THREE.FrontSide, 
        depthWrite: false 
    });
    
    const matLiquid = makeMat('mat_flask_liquid', 'emissive_core', {
        color: liqHex, 
        roughness: 0.12, 
        metalness: 0.05,
        emissive: liqHex, 
        emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: liqHex, 
        dayEmissiveIntensity: 0.30, 
        nightEmissive: liqHex, 
        nightEmissiveIntensity: 1.50, 
        nightUseAccent: true
    });
    
    const matCork = makeMat('mat_flask_cork', 'wood_natural', { 
        color: pal.cork, 
        roughness: 0.82, 
        metalness: 0.0, 
        microKind: 'cork' 
    });
    
    const matCage = makeMat('mat_flask_cage', 'metal_hardware', { 
        color: pal.cage, 
        roughness: 0.24, 
        metalness: 0.58, 
        hdrMetalness: 0.92 
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.liquid);
        if (matByName.mat_flask_cage) matByName.mat_flask_cage.color.set(p.cage);
        if (matByName.mat_flask_liquid) {
            matByName.mat_flask_liquid.color.set(g);
            setDayEmissive(matByName.mat_flask_liquid, g, 0.30);
            setNightEmissive(matByName.mat_flask_liquid, g, 1.50);
        }
    });

    // Profiling function for conical Erlenmeyer slope
    const evalOuterR = (y) => {
        if (y <= L.bodyH) {
            // Linear conical taper down to base
            const t = y / L.bodyH;
            return L.rBase - (L.rBase - L.rNeck) * t;
        }
        return L.rNeck;
    };

    // 1. Conical Glass Outer Body (watertight thick base + flared rim)
    const glassGeo = makeLatheProfile([
        [0, 0], 
        [L.rBase * 0.90, 0], 
        [L.rBase, 0.012 * S], 
        [L.rBase, 0.024 * S], 
        [L.rNeck, L.bodyH], 
        [L.rNeck, L.bodyH + L.neckH * 0.80], 
        [L.rNeck * 1.25, L.bodyH + L.neckH], 
        [L.rNeck * 0.88, L.bodyH + L.neckH], 
        [L.rNeck * 0.88, L.bodyH]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('flask_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // 2. Opaque Inner Liquid (avoids Z-sort alpha-flicker issues, starts elevated above glass bottom base)
    const liqTopY = 0.015 * S + (L.bodyH - 0.03 * S) * fillRatio;
    const liqGeo = makeLatheProfile([
        [0, 0.015 * S], 
        [L.rBase * 0.82, 0.015 * S], 
        [evalOuterR(liqTopY) * 0.90, liqTopY], 
        [0, liqTopY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('flask_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    // 3. Flanged Cork Stopper (chunky chibi proportions)
    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.50], 
        [L.rNeck * 0.82, L.bodyH + L.neckH * 0.50],
        [L.rNeck * 1.05, L.bodyH + L.neckH + 0.052 * S], 
        [0, L.bodyH + L.neckH + 0.058 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('flask_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    // 4. Neck Collar hardware with studs
    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + 0.008 * S], 
        [L.rNeck * 1.24, L.bodyH + 0.012 * S],
        [L.rNeck * 1.24, L.bodyH + 0.038 * S], 
        [L.rNeck * 0.96, L.bodyH + 0.042 * S]
    ], 14));
    animGroup.add(makeMesh('flask_neck_collar', neckCollarGeo, matCage));
    neckCollarGeo.dispose();

    // Secondary structural Lip Rim
    const lipRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.92, L.bodyH + L.neckH - 0.01 * S], 
        [L.rNeck * 1.30, L.bodyH + L.neckH - 0.005 * S],
        [L.rNeck * 1.30, L.bodyH + L.neckH + 0.008 * S], 
        [L.rNeck * 0.92, L.bodyH + L.neckH + 0.008 * S]
    ], 14));
    animGroup.add(makeMesh('flask_lip_rim', lipRingGeo, matCage));
    lipRingGeo.dispose();

    // Brass Cork Ring-cap
    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyH + L.neckH + 0.052 * S], 
        [L.rNeck * 0.70, L.bodyH + L.neckH + 0.052 * S],
        [L.rNeck * 0.54, L.bodyH + L.neckH + 0.068 * S], 
        [0, L.bodyH + L.neckH + 0.068 * S]
    ], 10));
    animGroup.add(makeMesh('flask_cork_cap', corkCapGeo, matCage));
    corkCapGeo.dispose();

    // Adding decorative studs around collar
    const studGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const stud = makeMesh(`flask_collar_stud_${i + 1}`, studGeo, matCage);
        stud.position.set(Math.cos(a) * L.rNeck * 1.22, L.bodyH + 0.025 * S, Math.sin(a) * L.rNeck * 1.22);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 5. Stylized Catalyst Bubbles suspended in elixir
    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const [bi, bx, by, bz, bs] of [
        [1, 0.024, 0.30, 0.020, 1.0],
        [2, -0.028, 0.48, -0.015, 0.85],
        [3, 0.008, 0.62, -0.024, 0.70],
        [4, -0.012, 0.24, 0.025, 0.90]
    ]) {
        const bub = makeMesh(`flask_elixir_bubble_${bi}`, bubbleGeo, matLiquid, false);
        bub.position.set(bx * S, Math.min(liqTopY - 0.018 * S, L.bodyH * by), bz * S);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    // 6. Optional Alchemical Brass Cage Harness
    if (hasBrassCage) {
        // Base ring-foot structure to raise visual weight
        const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], 
            [L.rBase * 0.72, 0], 
            [L.rBase * 0.76, 0.020 * S], 
            [L.rBase * 0.64, 0.020 * S], 
            [0, 0.008 * S]
        ], 16));
        animGroup.add(makeMesh('flask_base_ring', footRingGeo, matCage));
        footRingGeo.dispose();

        // Curved Rib-straps hugging Erlenmeyer taper profile
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 6; k++) {
                const y = 0.018 * S + (k / 6) * L.bodyH;
                const r = evalOuterR(y) + 0.006 * S; // Outer clearance offset (VESSEL_CLIP Redline)
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0065 * S, 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`flask_cage_rib_${i + 1}`, ribGeo, matCage));
            ribGeo.dispose();
        }

        // Hanging wax-seal tag detail
        const tagMesh = makeMesh('flask_wax_seal', makeRoundedBox(0.048 * S, 0.062 * S, 0.008 * S, 0.004 * S, 1, 2.5), matCork);
        tagMesh.position.set(0, L.bodyH * 0.50, L.rBase + 0.008 * S);
        animGroup.add(tagMesh);
    }

    // Kinematic anchor contract & collision bounds
    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_flask_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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