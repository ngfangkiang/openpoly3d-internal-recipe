// Asset: smoke_bomb_vial | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Description: A stylized, chunky ninja smoke bomb vial with glowing volatile swirling vapor, brass reinforcement, and a leather wrap.

export const meta = {
    id: 'smoke_bomb_vial',
    name: 'Smoke Bomb Vial',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'weapon_grenade'],
    sceneTags: ['bomb', 'smoke', 'vial', 'potion', 'ninja', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.68, min: 0.40, max: 0.90, step: 0.10 },
        hasLeatherStrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shinobi Smoke Vial', values: { rarity: 'rare', accentColor: '', fillRatio: 0.68, hasLeatherStrap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Poison Gas Pellet', values: { rarity: 'common', accentColor: '#56A846', fillRatio: 0.40, hasLeatherStrap: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Smoke Canister', values: { rarity: 'legendary', accentColor: '#FF3B6B', fillRatio: 0.90, hasLeatherStrap: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Void Flask', values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.75, hasLeatherStrap: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Shadow Elixir', values: { rarity: 'epic', accentColor: '#A371F7', fillRatio: 0.60, hasLeatherStrap: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_vinyl_ranger', 'ninja_kunai_prop', 'smokebomb_vfx_signifier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.40, 0.90, 0.68);
    const hasLeatherStrap = options.hasLeatherStrap !== undefined ? Boolean(options.hasLeatherStrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasLeatherStrap, nightMode, scale: S });

    // 60-30-10 Color Hierarchy Palette mapping
    const PALETTES = {
        common: { vapor: '#8E99A8', hardware: '#525964', trim: '#6E4726' },       // Charcoal ash
        rare: { vapor: '#A371F7', hardware: '#D4A24C', trim: '#5A3A22' },         // Mystic Purple & Brass
        epic: { vapor: '#00E5FF', hardware: '#B8C4D0', trim: '#3A414A' },         // Cyans & Polished Chrome
        legendary: { vapor: '#FF9E2C', hardware: '#E6B84C', trim: '#C93B4B' }     // Volatile Fire Orange & Gold
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const vaporHex = resolveHex(accentColor, pal.vapor);

    const L = strictLayout({
        S,
        rBelly: 0.13 * S,
        bodyH: 0.24 * S,
        neckH: 0.08 * S,
        rNeck: 0.05 * S
    });

    // Material system registration using PBR Roughness ladder rules
    const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
        color: '#EBF8FF',
        roughness: 0.10,
        metalness: 0.15,
        transparent: true,
        opacity: 0.38,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matVapor = makeMat('mat_vial_vapor', 'emissive_core', {
        color: vaporHex,
        roughness: 0.85,
        metalness: 0.02,
        emissive: vaporHex,
        emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: vaporHex,
        dayEmissiveIntensity: 0.40,
        nightEmissive: vaporHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matCork = makeMat('mat_vial_cork', 'wood_natural', {
        color: '#9C6B3F',
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cork'
    });

    const matMetal = makeMat('mat_vial_metal', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.28,
        metalness: 0.58,
        hdrMetalness: 0.92
    });

    const matStrap = makeMat('mat_vial_strap', 'cloth_accent', {
        color: pal.trim,
        roughness: 0.76,
        metalness: 0.04,
        microKind: 'leather'
    });

    // Dynamic state and rarity synchronization updates
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const col = rHex(applied.accentColor, p.vapor);
        if (matByName.mat_vial_metal) matByName.mat_vial_metal.color.set(p.hardware);
        if (matByName.mat_vial_strap) matByName.mat_vial_strap.color.set(p.trim);
        if (matByName.mat_vial_vapor) {
            matByName.mat_vial_vapor.color.set(col);
            setDayEmissive(matByName.mat_vial_vapor, col, 0.40);
            setNightEmissive(matByName.mat_vial_vapor, col, 1.50);
        }
    });

    const evalOuterR = (y) => {
        const t = Math.max(0, Math.min(1, y / L.bodyH));
        return L.rNeck + (L.rBelly - L.rNeck) * Math.sin(t * Math.PI);
    };

    // 1. Build Glass Outer Body (Squat, round-shouldered potion vessel)
    const glassGeo = makeLatheProfile([
        [0, 0],
        [L.rBelly * 0.55, 0],
        [L.rBelly, L.bodyH * 0.35],
        [L.rBelly, L.bodyH * 0.65],
        [L.rNeck, L.bodyH],
        [L.rNeck, L.bodyH + L.neckH * 0.7],
        [L.rNeck * 1.25, L.bodyH + L.neckH],
        [L.rNeck * 0.88, L.bodyH + L.neckH],
        [L.rNeck * 0.88, L.bodyH]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('vial_glass_body', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // 2. Swirling Pressurized Volatile Smoke inside
    const vaporHeightY = 0.01 * S + (L.bodyH - 0.02 * S) * fillRatio;
    const vaporGeo = makeLatheProfile([
        [0, 0.01 * S],
        [L.rBelly * 0.48, 0.01 * S],
        [L.rBelly * 0.85, Math.min(vaporHeightY * 0.5, L.bodyH * 0.5)],
        [evalOuterR(vaporHeightY) * 0.82, vaporHeightY],
        [0, vaporHeightY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('vial_inner_vapor', vaporGeo, matVapor, false)));
    vaporGeo.dispose();

    // 3. Cork stopper inside the glass rim
    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.35],
        [L.rNeck * 0.82, L.bodyH + L.neckH * 0.35],
        [L.rNeck * 0.98, L.bodyH + L.neckH + 0.045 * S],
        [0, L.bodyH + L.neckH + 0.052 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('vial_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    // 4. Secondary details - Metal Neck Collar
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.98, L.bodyH + 0.005 * S],
        [L.rNeck * 1.20, L.bodyH + 0.010 * S],
        [L.rNeck * 1.20, L.bodyH + 0.035 * S],
        [L.rNeck * 0.98, L.bodyH + 0.040 * S]
    ], 14));
    animGroup.add(makeMesh('vial_metal_collar', collarGeo, matMetal));
    collarGeo.dispose();

    // 5. Flashing Metal Rim Lip
    const lipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.92, L.bodyH + L.neckH - 0.010 * S],
        [L.rNeck * 1.28, L.bodyH + L.neckH - 0.005 * S],
        [L.rNeck * 1.28, L.bodyH + L.neckH + 0.006 * S],
        [L.rNeck * 0.92, L.bodyH + L.neckH + 0.006 * S]
    ], 14));
    animGroup.add(makeMesh('vial_lip_rim', lipGeo, matMetal));
    lipGeo.dispose();

    // 6. Whirling small vapor bubbles (visual particle representation)
    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const bubblePositions = [
        [1, 0.024, 0.38, 0.018, 1.0],
        [2, -0.028, 0.55, -0.015, 0.8],
        [3, 0.008, 0.70, -0.022, 0.7],
        [4, -0.014, 0.26, 0.025, 0.9]
    ];
    for (const [id, x, yRatio, z, scaleMult] of bubblePositions) {
        const bub = makeMesh(`vial_smoke_sphere_${id}`, bubbleGeo, matVapor, false);
        bub.position.set(x * S, Math.min(vaporHeightY - 0.015 * S, L.bodyH * yRatio), z * S);
        bub.scale.setScalar(scaleMult);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    // 7. Structural/Asymmetric Details: Shinobi Leather Strap Wrap & Brass Reinforcement
    if (hasLeatherStrap) {
        // Base reinforcement metal stand
        const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBelly * 0.62, 0],
            [L.rBelly * 0.68, 0.02 * S],
            [L.rBelly * 0.55, 0.02 * S],
            [0, 0.008 * S]
        ], 16));
        animGroup.add(makeMesh('vial_base_plate', baseRingGeo, matMetal));
        baseRingGeo.dispose();

        // 3 x Vertical Protective Cage Ribs
        for (let i = 0; i < 3; i++) {
            const angle = (i * (2 * Math.PI) / 3);
            const cos = Math.cos(angle);
            const sin = Math.sin(angle);
            const ribPoints = [];
            for (let j = 0; j <= 5; j++) {
                const yVal = 0.015 * S + (j / 5) * L.bodyH;
                const rVal = evalOuterR(yVal) + 0.006 * S;
                ribPoints.push([cos * rVal, yVal, sin * rVal]);
            }
            const ribGeo = makeTaperedTube(ribPoints, 0.006 * S, 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`vial_cage_rib_${i + 1}`, ribGeo, matMetal));
            ribGeo.dispose();
        }

        // Leather wrap conformed across the stomach of the glass
        const midStrapY = L.bodyH * 0.50;
        const strapR = evalOuterR(midStrapY) + 0.009 * S;
        const strapPoints = [];
        for (let j = 0; j <= 12; j++) {
            const rad = (j / 12) * Math.PI * 2;
            strapPoints.push([Math.cos(rad) * strapR, midStrapY, Math.sin(rad) * strapR]);
        }
        const strapGeo = makeTaperedTube(strapPoints, 0.016 * S, 14, 6, { profile: 'strap', closed: true });
        animGroup.add(makeMesh('vial_center_strap', strapGeo, matStrap));
        strapGeo.dispose();

        // Hanging Tag/Sigil (Paper tag common for smoke bombs)
        const sealTag = makeMesh('vial_paper_talisman', makeRoundedBox(0.04 * S, 0.07 * S, 0.008 * S, 0.003 * S, 1, 2.5), matStrap);
        sealTag.position.set(0, L.bodyH * 0.50, L.rBelly + 0.012 * S);
        sealTag.rotation.set(0.12, 0, -0.15); // Natural off-center tilt for chibi-aesthetic
        animGroup.add(sealTag);
    }

    // Interactive systems & collision setups
    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_vial_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}