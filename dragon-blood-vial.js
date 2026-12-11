// Asset: dragon_blood_vial | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Description: A stylized, high-fidelity fantasy dragon blood vial featuring curved glass, dragon-themed brass wings cage, and emissive micro-bubbles.

export const meta = {
    id: 'dragon_blood_vial',
    name: 'Dragon Blood Vial',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['potion', 'vial', 'dragon', 'blood', 'loot', 'pickup', 'alchemy', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.75, min: 0.40, max: 0.90, step: 0.05 },
        hasDragonWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Dragon Blood', values: { rarity: 'epic', accentColor: '', fillRatio: 0.75, hasDragonWings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Hatchling Vial', values: { rarity: 'rare', accentColor: '', fillRatio: 0.45, hasDragonWings: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Ancient Wyrm Essence', values: { rarity: 'legendary', accentColor: '', fillRatio: 0.88, hasDragonWings: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Glowing Molten Brew', values: { rarity: 'epic', accentColor: '#FF3D00', fillRatio: 0.80, hasDragonWings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Raw Dragon Heart Draught', values: { rarity: 'legendary', accentColor: '#E60000', fillRatio: 0.65, hasDragonWings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'dragon_scale_shield', 'elder_wyrm_statue', 'vfx_fireball_projectile'],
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
    const fillRatio = clamp(options.fillRatio, 0.40, 0.90, 0.75);
    const hasDragonWings = options.hasDragonWings !== undefined ? Boolean(options.hasDragonWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasDragonWings, nightMode, scale: S });

    // Design-approved palette variants based on rarity
    const PALETTES = {
        rare: { liquid: '#FF3B30', metal: '#7A828E', cork: '#9C6B3F' }, // Steel bindings with fresh hatchling red blood
        epic: { liquid: '#D2143A', metal: '#D4A24C', cork: '#6E4726' }, // Brass wings with thick molten crimson dragon blood
        legendary: { liquid: '#8F001A', metal: '#E6B84C', cork: '#3D2512' } // Dark gold with rich, pulsing dark elder dragon blood
    };

    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);

    // Strict scale layout matching chibified handheld standards (around 0.28m to 0.35m overall height)
    const L = strictLayout({
        S,
        rBelly: 0.13 * S,
        bodyH: 0.24 * S,
        neckH: 0.08 * S,
        rNeck: 0.042 * S
    });

    // Materials Configuration
    const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
        color: '#E0FAFF',
        roughness: 0.06,
        metalness: 0.15,
        transparent: true,
        opacity: 0.38,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matLiquid = makeMat('mat_vial_liquid', 'emissive_core', {
        color: liqHex,
        roughness: 0.12,
        metalness: 0.10,
        emissive: liqHex,
        emissiveIntensity: nightMode ? 1.60 : 0.42,
        dayEmissive: liqHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: liqHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    const matCork = makeMat('mat_vial_cork', 'wood_natural', {
        color: pal.cork,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cork'
    });

    const matMetal = makeMat('mat_vial_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.58,
        hdrMetalness: 0.92
    });

    // Runtime Dynamic Updates
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.liquid);
        if (matByName.mat_vial_metal) matByName.mat_vial_metal.color.set(p.metal);
        if (matByName.mat_vial_liquid) {
            matByName.mat_vial_liquid.color.set(g);
            setDayEmissive(matByName.mat_vial_liquid, g, 0.42);
            setNightEmissive(matByName.mat_vial_liquid, g, 1.60);
        }
    });

    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        return L.rNeck + (L.rBelly - L.rNeck) * Math.sin(u * Math.PI);
    };

    // 1. Flask Outer Glass Geometry (Thick base, curved belly and neck)
    const glassGeo = makeLatheProfile([
        [0, 0],
        [L.rBelly * 0.55, 0],
        [L.rBelly, L.bodyH * 0.45],
        [L.rBelly * 0.82, L.bodyH * 0.78],
        [L.rNeck, L.bodyH],
        [L.rNeck, L.bodyH + L.neckH * 0.80],
        [L.rNeck * 1.25, L.bodyH + L.neckH],
        [L.rNeck * 0.85, L.bodyH + L.neckH],
        [L.rNeck * 0.85, L.bodyH]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('vial_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // 2. Liquid Core Geometry (Opaque, zero glTF 2.0 sort-flicker)
    const liqBottomY = 0.012 * S;
    const liqTopY = liqBottomY + (L.bodyH - 0.024 * S) * fillRatio;
    const liqGeo = makeLatheProfile([
        [0, liqBottomY],
        [L.rBelly * 0.50, liqBottomY],
        [L.rBelly * 0.86, Math.min(liqTopY * 0.60, L.bodyH * 0.45)],
        [evalOuterR(liqTopY) * 0.84, liqTopY],
        [0, liqTopY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('vial_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    // 3. Cork Stopper
    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.50],
        [L.rNeck * 0.78, L.bodyH + L.neckH * 0.50],
        [L.rNeck * 1.05, L.bodyH + L.neckH + 0.045 * S],
        [0, L.bodyH + L.neckH + 0.052 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('vial_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    // 4. Cork Decorative Top Cap (Metal)
    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyH + L.neckH + 0.048 * S],
        [L.rNeck * 0.70, L.bodyH + L.neckH + 0.048 * S],
        [L.rNeck * 0.50, L.bodyH + L.neckH + 0.064 * S],
        [0, L.bodyH + L.neckH + 0.064 * S]
    ], 10));
    animGroup.add(makeMesh('vial_cork_cap', corkCapGeo, matMetal));
    corkCapGeo.dispose();

    // 5. Heavy Collar Band around the neck
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + 0.005 * S],
        [L.rNeck * 1.22, L.bodyH + 0.010 * S],
        [L.rNeck * 1.22, L.bodyH + 0.040 * S],
        [L.rNeck * 0.96, L.bodyH + 0.045 * S]
    ], 14));
    animGroup.add(makeMesh('vial_neck_collar', collarGeo, matMetal));
    collarGeo.dispose();

    // 6. Lip Band around the mouth rim
    const lipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.90, L.bodyH + L.neckH - 0.010 * S],
        [L.rNeck * 1.30, L.bodyH + L.neckH - 0.005 * S],
        [L.rNeck * 1.30, L.bodyH + L.neckH + 0.006 * S],
        [L.rNeck * 0.90, L.bodyH + L.neckH + 0.006 * S]
    ], 14));
    animGroup.add(makeMesh('vial_lip_rim', lipGeo, matMetal));
    lipGeo.dispose();

    // 7. Micro-emissive internal blood bubbles rising
    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const [bi, bx, by, bz, bs] of [
        [1, 0.024, 0.38, 0.020, 1.0],
        [2, -0.028, 0.55, -0.015, 0.80],
        [3, 0.008, 0.70, -0.024, 0.65],
        [4, -0.014, 0.24, 0.026, 0.85]
    ]) {
        const bub = makeMesh(`vial_blood_bubble_${bi}`, bubbleGeo, matLiquid, false);
        bub.position.set(bx * S, Math.min(liqTopY - 0.015 * S, L.bodyH * by), bz * S);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    // 8. Structure Garnish: Dragon Wings Bracing Cage
    if (hasDragonWings) {
        // Sturdy foot ring stand for safety drop alignment
        const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBelly * 0.65, 0],
            [L.rBelly * 0.70, 0.020 * S],
            [L.rBelly * 0.58, 0.020 * S],
            [0, 0.008 * S]
        ], 16));
        animGroup.add(makeMesh('vial_base_stand', baseRingGeo, matMetal));
        baseRingGeo.dispose();

        // 4 Curved Cage Straps resembling Dragon claws and wings
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const ribPts = [];
            
            // Evaluates precise clearance mapping to avoid mesh clipping/intersecting
            for (let k = 0; k <= 6; k++) {
                const y = 0.016 * S + (k / 6) * L.bodyH;
                const r = evalOuterR(y) + 0.006 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0065 * S, 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`vial_wing_brace_${i + 1}`, ribGeo, matMetal));
            ribGeo.dispose();
        }

        // Dragon Crest Wax Seal or Badge on the front chest of the flask
        const sealMesh = makeMesh('vial_dragon_crest_seal', makeRoundedBox(0.048 * S, 0.062 * S, 0.008 * S, 0.004 * S, 1, 2.5), matCork);
        sealMesh.position.set(0, L.bodyH * 0.54, L.rBelly + 0.010 * S);
        animGroup.add(sealMesh);
    }

    // Handheld standard pickup socket & auto-colliders
    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_vial_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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