// Asset: ornate_glass_perfume_bottle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Persona Focus: Royal Curator Gilded (paladin_knight track style) - elegant gold scroll filigree, clear multifaceted diamond-cut body, and deep crimson floral fragrance inside.

export const meta = {
    id: 'ornate_glass_perfume_bottle',
    name: 'Ornate Glass Perfume Bottle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'luxurious_item'],
    sceneTags: ['vessel', 'glass', 'cosmetic', 'loot', 'pickup', 'royal', 'gilded', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.70, min: 0.40, max: 0.90, step: 0.10 },
        hasFiligreeCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Roseate Royal Mist', values: { rarity: 'epic', accentColor: '', fillRatio: 0.70, hasFiligreeCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Petite Crystal Vial', values: { rarity: 'rare', accentColor: '', fillRatio: 0.40, hasFiligreeCage: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Empress Decanter', values: { rarity: 'legendary', accentColor: '', fillRatio: 0.90, hasFiligreeCage: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Moonflower scent', values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.75, hasFiligreeCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gilded Amber Flask', values: { rarity: 'legendary', accentColor: '#FFA726', fillRatio: 0.60, hasFiligreeCage: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'cozy_artisan_wood_dresser', 'royal_curator_gilded_mirror'],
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
    const fillRatio = clamp(options.fillRatio, 0.40, 0.90, 0.70);
    const hasFiligreeCage = options.hasFiligreeCage !== undefined ? Boolean(options.hasFiligreeCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasFiligreeCage, nightMode, scale: S });

    const PALETTES = {
        rare: { perfume: '#10B981', goldTrim: '#B8C4D0', atom: '#7A828E' }, // Emerald / Silver
        epic: { perfume: '#E91E63', goldTrim: '#D4A24C', atom: '#8A6F3E' }, // Rose / Warm Gold
        legendary: { perfume: '#8A2BE2', goldTrim: '#FFD700', atom: '#B8860B' } // Royal Violet / Bright Gold
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const perfumeHex = resolveHex(accentColor, pal.perfume);

    // Strict physical layout scaling
    const L = strictLayout({
        S,
        rBelly: 0.12 * S,
        rNeck: 0.032 * S,
        bodyH: 0.22 * S,
        neckH: 0.08 * S,
        atomizerRadius: 0.038 * S
    });

    // Ornate Transparent Crystal Material (Clear Glass)
    const matGlass = makeMat('mat_perfume_glass', 'glass_clear', {
        color: '#FFFFFF',
        roughness: 0.05,
        metalness: 0.10,
        transparent: true,
        opacity: 0.38,
        side: THREE.FrontSide,
        depthWrite: false
    });

    // Perfume Liquid Material (Opaque Inner Core with Emissive Accent)
    const matPerfume = makeMat('mat_perfume_fluid', 'emissive_core', {
        color: perfumeHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: perfumeHex,
        emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: perfumeHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: perfumeHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    // Filigree & Metallic Trim (Gold or Silver depending on Rarity)
    const matGoldTrim = makeMat('mat_perfume_filigree', 'metal_hardware', {
        color: pal.goldTrim,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });

    // Atomizer Squeeze Bulb (Retro Mesh fabric look)
    const matSqueezeBulb = makeMat('mat_perfume_bulb', 'cloth_accent', {
        color: pal.atom,
        roughness: 0.85,
        metalness: 0.0,
        microKind: 'cloth'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const scentHex = rHex(applied.accentColor, p.perfume);
        if (matByName.mat_perfume_filigree) {
            matByName.mat_perfume_filigree.color.set(p.goldTrim);
        }
        if (matByName.mat_perfume_bulb) {
            matByName.mat_perfume_bulb.color.set(p.atom);
        }
        if (matByName.mat_perfume_fluid) {
            matByName.mat_perfume_fluid.color.set(scentHex);
            setDayEmissive(matByName.mat_perfume_fluid, scentHex, 0.30);
            setNightEmissive(matByName.mat_perfume_fluid, scentHex, 1.50);
        }
    });

    // Profile solver for the bottle outer surface radius at any height
    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        // Flat teardrop-style shape bulging beautifully at 1/3 body height
        const shapeFactor = Math.sin(u * Math.PI * 0.82 + 0.18);
        return L.rNeck + (L.rBelly - L.rNeck) * shapeFactor;
    };

    // 1. Crystal Outer Glass Shell
    const bottleGlassGeo = makeLatheProfile([
        [0, 0],
        [L.rBelly * 0.50, 0.005 * S],
        [L.rBelly * 0.96, L.bodyH * 0.28],
        [L.rBelly * 0.82, L.bodyH * 0.65],
        [L.rNeck * 1.35, L.bodyH * 0.95],
        [L.rNeck, L.bodyH],
        [L.rNeck, L.bodyH + L.neckH],
        [L.rNeck * 1.15, L.bodyH + L.neckH + 0.012 * S],
        [L.rNeck * 0.85, L.bodyH + L.neckH + 0.012 * S],
        [L.rNeck * 0.80, L.bodyH]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('perfume_outer_glass', bottleGlassGeo, matGlass, false)));
    bottleGlassGeo.dispose();

    // 2. Perfume Fluid Core
    const fluidTopY = 0.012 * S + (L.bodyH - 0.024 * S) * fillRatio;
    const fluidGeo = makeLatheProfile([
        [0, 0.012 * S],
        [L.rBelly * 0.44, 0.016 * S],
        [L.rBelly * 0.88, Math.min(fluidTopY * 0.45, L.bodyH * 0.28)],
        [evalOuterR(fluidTopY) * 0.85, fluidTopY],
        [0, fluidTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('perfume_inner_liquid', fluidGeo, matPerfume, false)));
    fluidGeo.dispose();

    // 3. Gold Pedestal Base
    const basePedestalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBelly * 0.58, 0],
        [L.rBelly * 0.66, 0.014 * S],
        [L.rBelly * 0.48, 0.022 * S],
        [L.rBelly * 0.48, 0.028 * S],
        [0, 0.018 * S]
    ], 14));
    animGroup.add(makeMesh('perfume_gilded_pedestal', basePedestalGeo, matGoldTrim));
    basePedestalGeo.dispose();

    // 4. Gold Neck Collar and Atomizer Cap
    const collarCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.95, L.bodyH - 0.008 * S],
        [L.rNeck * 1.30, L.bodyH + 0.012 * S],
        [L.rNeck * 1.30, L.bodyH + L.neckH * 0.70],
        [L.rNeck * 0.95, L.bodyH + L.neckH * 0.85]
    ], 12));
    animGroup.add(makeMesh('perfume_collar_gilded', collarCapGeo, matGoldTrim));
    collarCapGeo.dispose();

    // Golden Crown Spray-head and Nozzle assembly
    const crownNozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyH + L.neckH - 0.004 * S],
        [L.rNeck * 1.12, L.bodyH + L.neckH],
        [L.rNeck * 1.24, L.bodyH + L.neckH + 0.040 * S],
        [L.rNeck * 0.82, L.bodyH + L.neckH + 0.052 * S],
        [0, L.bodyH + L.neckH + 0.052 * S]
    ], 12));
    animGroup.add(makeMesh('perfume_crown_nozzle', crownNozzleGeo, matGoldTrim));
    crownNozzleGeo.dispose();

    // Detailed tiny horizontal nozzle outlet pin
    const nozzlePinGeo = new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.018 * S, 6);
    nozzlePinGeo.rotateX(Math.PI / 2);
    const nozzleMesh = makeMesh('perfume_spray_spout', nozzlePinGeo, matGoldTrim);
    nozzleMesh.position.set(0, L.bodyH + L.neckH + 0.028 * S, L.rNeck * 1.15);
    animGroup.add(nozzleMesh);
    nozzlePinGeo.dispose();

    // 5. Ornate Filigree Metal Ribs Cage (Asymmetric and structured layout)
    if (hasFiligreeCage) {
        // Horizontal royal accent belt around body center
        const middleBeltY = L.bodyH * 0.45;
        const rBelt = evalOuterR(middleBeltY) + 0.004 * S;
        const middleBeltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rBelt * 0.97, middleBeltY - 0.015 * S],
            [rBelt * 1.04, middleBeltY - 0.008 * S],
            [rBelt * 1.04, middleBeltY + 0.008 * S],
            [rBelt * 0.97, middleBeltY + 0.015 * S]
        ], 16));
        animGroup.add(makeMesh('perfume_gilded_belt', middleBeltGeo, matGoldTrim));
        middleBeltGeo.dispose();

        // Beautiful vertical arching crown ribs (cage structure)
        for (let i = 0; i < 4; i++) {
            const angle = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(angle);
            const s = Math.sin(angle);
            const ribPoints = [];

            // Step up seamlessly along bottle contours
            for (let k = 0; k <= 8; k++) {
                const stepFrac = k / 8;
                const y = 0.015 * S + stepFrac * (L.bodyH - 0.015 * S);
                // Rib stays slightly raised outside clear glass body to avoid clipping
                const r = evalOuterR(y) + 0.006 * S;
                ribPoints.push([c * r, y, s * r]);
            }

            const filigreeRibGeo = makeTaperedTube(ribPoints, 0.0055 * S, 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`perfume_cage_rib_${i + 1}`, filigreeRibGeo, matGoldTrim));
            filigreeRibGeo.dispose();
        }

        // Focal Asymmetric Royal Medallion Emblem on the center belt
        const emblemMesh = makeMesh('perfume_front_emblem', makeRoundedBox(0.046 * S, 0.046 * S, 0.012 * S, 0.012 * S, 1, 2.5), matGoldTrim);
        emblemMesh.position.set(0, middleBeltY, rBelt + 0.006 * S);
        animGroup.add(emblemMesh);
    }

    // 6. Retro Squeeze Bulb Atomizer (Tethered on side offset for beautiful silhouette asymmetry)
    const tetherPoints = [];
    const nozzleY = L.bodyH + L.neckH + 0.024 * S;
    const bulbCenter = [-0.18 * S, nozzleY - 0.040 * S, 0];

    // Curve layout of the brass weave air tube
    for (let k = 0; k <= 6; k++) {
        const t = k / 6;
        const x = THREE.MathUtils.lerp(0, bulbCenter[0], t);
        const y = THREE.MathUtils.lerp(nozzleY, bulbCenter[1] + 0.038 * S * (1 - t), t);
        // Add pleasant droop to the cord
        const droop = Math.sin(t * Math.PI) * -0.045 * S;
        tetherPoints.push([x, y + droop, 0]);
    }
    const tubeGeo = makeTaperedTube(tetherPoints, 0.0048 * S, 8, 6, { profile: 'round' });
    animGroup.add(makeMesh('perfume_atomizer_hose', tubeGeo, matGoldTrim));
    tubeGeo.dispose();

    // Squeeze Bulb itself at end of tube
    const bulbGeo = makeLatheProfile([
        [0, -L.atomizerRadius * 0.95],
        [L.atomizerRadius * 0.58, -L.atomizerRadius * 0.70],
        [L.atomizerRadius, 0],
        [L.atomizerRadius * 0.62, L.atomizerRadius * 0.82],
        [L.atomizerRadius * 0.28, L.atomizerRadius * 1.05],
        [0, L.atomizerRadius * 1.05]
    ], 12);
    const bulbMesh = makeMesh('perfume_squeeze_bulb', bulbGeo, matSqueezeBulb);
    bulbMesh.position.set(bulbCenter[0], bulbCenter[1], bulbCenter[2]);
    bulbMesh.rotation.z = Math.PI * 0.15; // Realistic hanging tilt
    animGroup.add(bulbMesh);
    bulbGeo.dispose();

    // Small golden tassel hanging under squeeze bulb base
    const tasselConnectGeo = new THREE.CylinderGeometry(0.002 * S, 0.002 * S, 0.012 * S, 6);
    const tasselConnectMesh = makeMesh('perfume_tassel_ring', tasselConnectGeo, matGoldTrim);
    tasselConnectMesh.position.set(bulbCenter[0] - 0.020 * S, bulbCenter[1] - L.atomizerRadius, 0);
    animGroup.add(tasselConnectMesh);
    tasselConnectGeo.dispose();

    const tasselGeo = makeLatheProfile([
        [0, -0.040 * S],
        [0.009 * S, -0.040 * S],
        [0.012 * S, -0.022 * S],
        [0.005 * S, 0]
    ], 8);
    const tasselMesh = makeMesh('perfume_gilded_tassel', tasselGeo, matGoldTrim);
    tasselMesh.position.set(bulbCenter[0] - 0.020 * S, bulbCenter[1] - L.atomizerRadius - 0.035 * S, 0);
    animGroup.add(tasselMesh);
    tasselGeo.dispose();

    // Sockets & Physics Colliders for picking up
    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_perfume_bottle_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}