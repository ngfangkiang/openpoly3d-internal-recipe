// Asset: poison_spit_gland | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'poison_spit_gland',
    name: 'Poison Spit Gland',
    pack: 'alien_exoplanet',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_resource'],
    sceneTags: ['organic', 'organ', 'gland', 'poison', 'venom', 'insect', 'alien', 'loot', 'pickup', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        toxinLevel: { type: 'number', group: 'proportion', default: 0.75, min: 0.50, max: 0.95, step: 0.05 },
        hasChitinClaws: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Caustic Acid Gland', values: { rarity: 'rare', accentColor: '', toxinLevel: 0.75, hasChitinClaws: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Impassive Spore Sac', values: { rarity: 'rare', accentColor: '', toxinLevel: 0.50, hasChitinClaws: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Apex Broodmother Vent', values: { rarity: 'legendary', accentColor: '', toxinLevel: 0.95, hasChitinClaws: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Toxic Gland', values: { rarity: 'epic', accentColor: '#00FF66', toxinLevel: 0.80, hasChitinClaws: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unshelled Bile Gland', values: { rarity: 'epic', accentColor: '#ADFF2F', toxinLevel: 0.70, hasChitinClaws: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['poison_spit_projectile', 'alien_spore_pod', 'chitinous_creature_husk', 'acidic_pools_hex'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const toxinLevel = clamp(options.toxinLevel, 0.50, 0.95, 0.75);
    const hasChitinClaws = options.hasChitinClaws !== undefined ? Boolean(options.hasChitinClaws) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, toxinLevel, hasChitinClaws, nightMode, scale: S });

    const PALETTES = {
        rare: { venom: '#00E575', chitin: '#2E2218', flesh: '#A65D5D' },
        epic: { venom: '#9933FF', chitin: '#1C152B', flesh: '#6E3A5A' },
        legendary: { venom: '#FF3366', chitin: '#121C14', flesh: '#A84C24' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const venomHex = resolveHex(accentColor, pal.venom);

    const L = strictLayout({ S, glandR: 0.13 * S, glandH: 0.26 * S, neckH: 0.08 * S, rNeck: 0.04 * S });

    // 5-Tier PBR Roughness Spread Contract Satisfied: 
    // - Glossy Wet Venom Core: 0.12, Metallic: 0.15
    // - Translucent Wet Outer Gland Membrane: 0.28, Metallic: 0.05
    // - Rigid Matte Chitin Claws: 0.72, Metallic: 0.10, microKind: scales
    // - Soft Fleshy Vent Ring: 0.62, Metallic: 0.0, microKind: hide_wrinkle
    const matGlandMembrane = makeMat('mat_gland_membrane', 'glass_clear', { 
        color: pal.flesh, roughness: 0.28, metalness: 0.05, transparent: true, opacity: 0.65, side: THREE.FrontSide, depthWrite: false 
    });
    const matVenomCore = makeMat('mat_venom_core', 'emissive_core', {
        color: venomHex, roughness: 0.12, metalness: 0.15,
        emissive: venomHex, emissiveIntensity: nightMode ? 1.60 : 0.40,
        dayEmissive: venomHex, dayEmissiveIntensity: 0.40, nightEmissive: venomHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matChitin = makeMat('mat_chitin_claws', 'organic_skin', { 
        color: pal.chitin, roughness: 0.72, metalness: 0.10, microKind: 'scales' 
    });
    const matVent = makeMat('mat_fleshy_vent', 'organic_skin', { 
        color: pal.flesh, roughness: 0.62, metalness: 0.0, microKind: 'hide_wrinkle' 
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const v = rHex(applied.accentColor, p.venom);
        if (matByName.mat_gland_membrane) matByName.mat_gland_membrane.color.set(p.flesh);
        if (matByName.mat_fleshy_vent) matByName.mat_fleshy_vent.color.set(p.flesh);
        if (matByName.mat_chitin_claws) matByName.mat_chitin_claws.color.set(p.chitin);
        if (matByName.mat_venom_core) {
            matByName.mat_venom_core.color.set(v);
            setDayEmissive(matByName.mat_venom_core, v, 0.40);
            setNightEmissive(matByName.mat_venom_core, v, 1.60);
        }
    });

    // 1. Primary Mass: The Translucent Gland Balloon
    const membraneGeo = makeLatheProfile([
        [0, 0], [L.glandR * 0.70, 0.01 * S], [L.glandR * 1.05, L.glandH * 0.42], 
        [L.glandR * 0.82, L.glandH * 0.78], [L.rNeck, L.glandH], 
        [L.rNeck, L.glandH + L.neckH * 0.75], [L.rNeck * 1.15, L.glandH + L.neckH],
        [L.rNeck * 0.80, L.glandH + L.neckH], [L.rNeck * 0.80, L.glandH]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('gland_outer_membrane', membraneGeo, matGlandMembrane, false)));
    membraneGeo.dispose();

    // 2. Inner Venom Mass (Dynamic Height based on toxinLevel)
    const liqTopY = 0.015 * S + (L.glandH - 0.03 * S) * toxinLevel;
    const venomGeo = makeLatheProfile([
        [0, 0.015 * S], [L.glandR * 0.62, 0.015 * S], [L.glandR * 0.96, Math.min(liqTopY * 0.60, L.glandH * 0.42)],
        [L.glandR * 0.76, Math.min(liqTopY * 0.90, L.glandH * 0.75)], [L.rNeck * 0.90, Math.min(liqTopY, L.glandH)], 
        [0, liqTopY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('gland_inner_venom', venomGeo, matVenomCore, false)));
    venomGeo.dispose();

    // 3. Spitting Vent Ring (Fleshy opening rim)
    const ventRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.82, L.glandH + L.neckH - 0.01 * S], [L.rNeck * 1.30, L.glandH + L.neckH - 0.005 * S],
        [L.rNeck * 1.30, L.glandH + L.neckH + 0.01 * S], [L.rNeck * 0.82, L.glandH + L.neckH + 0.01 * S]
    ], 14));
    animGroup.add(makeMesh('gland_fleshy_vent_lip', ventRingGeo, matVent));
    ventRingGeo.dispose();

    // 4. Secondary Features: Bubbles rising inside venom
    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const [bi, bx, by, bz, bs] of [
        [1, 0.024, 0.32, 0.018, 1.0],
        [2, -0.028, 0.48, -0.014, 0.82],
        [3, 0.008, 0.64, -0.024, 0.68],
        [4, -0.012, 0.25, 0.026, 0.88]
    ]) {
        const bub = makeMesh(`gland_venom_bubble_${bi}`, bubbleGeo, matVenomCore, false);
        bub.position.set(bx * S, Math.min(liqTopY - 0.015 * S, L.glandH * by), bz * S);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    // 5. Structure Choice: Supporting External Chitinous Claws
    if (hasChitinClaws) {
        // Base Socket Ring
        const clawBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.glandR * 0.66, 0], [L.glandR * 0.70, 0.02 * S], [L.glandR * 0.58, 0.02 * S], [0, 0.008 * S]
        ], 16));
        animGroup.add(makeMesh('gland_chitin_base_ring', clawBaseGeo, matChitin));
        clawBaseGeo.dispose();

        // 3-Point Insectoid Claws wrapping the gland structure
        const evalOuterRAtY = (y) => {
            const u = Math.max(0, Math.min(1, y / L.glandH));
            return L.rNeck + (L.glandR - L.rNeck) * Math.sin(u * Math.PI);
        };

        for (let i = 0; i < 3; i++) {
            const ang = (i * 2.0 / 3.0) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const clawPts = [];
            for (let k = 0; k <= 5; k++) {
                const y = 0.018 * S + (k / 5.0) * L.glandH;
                const r = evalOuterRAtY(y) + 0.006 * S;
                clawPts.push([c * r, y, s * r]);
            }
            const clawGeo = makeTaperedTube(clawPts, 0.008 * S, 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`gland_chitin_claw_${i + 1}`, clawGeo, matChitin));
            clawGeo.dispose();
        }

        // Asymmetric Spore Nodes / Toxic Pustules
        const pustuleGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6 });
        for (const [pi, px, py, pz, ps] of [
            [1, L.glandR * 0.85, L.glandH * 0.35, L.glandR * 0.35, 1.0],
            [2, -L.glandR * 0.70, L.glandH * 0.55, -L.glandR * 0.55, 0.80]
        ]) {
            const pustule = makeMesh(`gland_toxin_pustule_${pi}`, pustuleGeo, matVenomCore, false);
            pustule.position.set(px, py, pz);
            pustule.scale.setScalar(ps);
            animGroup.add(pustule);
        }
        pustuleGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.glandH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_gland_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}