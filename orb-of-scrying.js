// Asset: orb_of_scrying | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'orb_of_scrying',
    name: 'Orb of Scrying',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'scrying_focus', 'quest_item'],
    sceneTags: ['orb', 'scrying', 'magic', 'crystal_ball', 'divination', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        glowColor: { type: 'color', group: 'style', default: '' },
        mistDensity: { type: 'number', group: 'proportion', default: 0.70, min: 0.40, max: 0.95, step: 0.05 },
        hasClawGrip: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Seer Eye', values: { rarity: 'epic', glowColor: '', mistDensity: 0.70, hasClawGrip: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Gazer Shard', values: { rarity: 'rare', glowColor: '', mistDensity: 0.40, hasClawGrip: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Imperial scry sphere', values: { rarity: 'legendary', glowColor: '', mistDensity: 0.95, hasClawGrip: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Void Scrying Orb', values: { rarity: 'epic', glowColor: '#00E5FF', mistDensity: 0.80, hasClawGrip: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ruby Diviner', values: { rarity: 'legendary', glowColor: '#FF3B6B', mistDensity: 0.60, hasClawGrip: false, nightMode: false, scale: 1.0 } }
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
    const glowColor = typeof options.glowColor === 'string' ? options.glowColor.trim() : '';
    const mistDensity = clamp(options.mistDensity, 0.40, 0.95, 0.70);
    const hasClawGrip = options.hasClawGrip !== undefined ? Boolean(options.hasClawGrip) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, glowColor, mistDensity, hasClawGrip, nightMode, scale: S });

    const PALETTES = {
        rare: { core: '#00E5FF', trim: '#8E99A8', base: '#3A414A' },
        epic: { core: '#A371F7', trim: '#D4A24C', base: '#5A3A22' },
        legendary: { core: '#FF3B6B', trim: '#E6B84C', base: '#2E333B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(glowColor, pal.core);

    // Strict physical layout scaling
    const L = strictLayout({
        S,
        totalH: 0.36 * S,
        rOrb: 0.12 * S,
        baseH: 0.08 * S,
        rBaseBot: 0.11 * S,
        rBaseTop: 0.06 * S,
        orbCenterY: 0.22 * S
    });

    const matGlass = makeMat('mat_orb_outer_glass', 'glass_clear', {
        color: '#E0F7FF',
        roughness: 0.10,
        metalness: 0.20,
        transparent: true,
        opacity: 0.35,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matMist = makeMat('mat_orb_mist_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.45,
        metalness: 0.05,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.80 : 0.45,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.80,
        nightUseAccent: true
    });

    const matPedestal = makeMat('mat_orb_base', 'wood_natural', {
        color: pal.base,
        roughness: 0.75,
        metalness: 0.02,
        microKind: 'bark'
    });

    const matTrim = makeMat('mat_orb_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.28,
        metalness: 0.55,
        hdrMetalness: 0.90
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.glowColor, p.core);
        if (matByName.mat_orb_base) matByName.mat_orb_base.color.set(p.base);
        if (matByName.mat_orb_trim) matByName.mat_orb_trim.color.set(p.trim);
        if (matByName.mat_orb_mist_core) {
            matByName.mat_orb_mist_core.color.set(g);
            setDayEmissive(matByName.mat_orb_mist_core, g, 0.45);
            setNightEmissive(matByName.mat_orb_mist_core, g, 1.80);
        }
    });

    // 1. Pedestal Base Sculpting
    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBaseBot, 0],
        [L.rBaseBot * 0.95, L.baseH * 0.25],
        [L.rBaseTop * 1.40, L.baseH * 0.65],
        [L.rBaseTop, L.baseH],
        [L.rBaseTop * 0.85, L.baseH],
        [0, L.baseH * 0.45]
    ], 16));
    const baseMesh = makeMesh('orb_pedestal_base', baseGeo, matPedestal);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    // Metallic Rim over pedestal
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBaseTop * 0.95, L.baseH - 0.008 * S],
        [L.rBaseTop * 1.25, L.baseH - 0.002 * S],
        [L.rBaseTop * 1.25, L.baseH + 0.012 * S],
        [L.rBaseTop * 0.92, L.baseH + 0.012 * S]
    ], 16));
    const rimMesh = makeMesh('orb_pedestal_rim', rimGeo, matTrim);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // 2. The Spherical Scrying Core & Outer Glass
    const glassSphereGeo = new THREE.SphereGeometry(L.rOrb, 24, 20);
    const glassMesh = makeMesh('orb_glass_sphere', glassSphereGeo, matGlass, false);
    glassMesh.position.set(0, L.orbCenterY, 0);
    animGroup.add(markNamedPart(glassMesh));
    glassSphereGeo.dispose();

    // Internal Mist Core (Affected by mistDensity)
    const innerRadius = L.rOrb * 0.82 * mistDensity;
    const mistSphereGeo = new THREE.SphereGeometry(innerRadius, 18, 14);
    const mistMesh = makeMesh('orb_mist_core', mistSphereGeo, matMist, false);
    mistMesh.position.set(0, L.orbCenterY, 0);
    animGroup.add(markNamedPart(mistMesh));
    mistSphereGeo.dispose();

    // Swirling ethereal runes or minor spheres inside
    const minorSparkGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const [si, sx, sy, sz, ss] of [
        [1, 0.035, 0.025, 0.035, 1.1],
        [2, -0.040, -0.020, -0.030, 0.95],
        [3, 0.015, -0.045, -0.040, 0.80],
        [4, -0.025, 0.035, 0.020, 1.05]
    ]) {
        const spark = makeMesh(`orb_internal_swirl_${si}`, minorSparkGeo, matMist, false);
        spark.position.set(sx * S, L.orbCenterY + sy * S, sz * S);
        spark.scale.setScalar(ss);
        animGroup.add(spark);
    }
    minorSparkGeo.dispose();

    // 3. Optional Metallic Claw Grip (Renders based on structure preset)
    if (hasClawGrip) {
        // Run three stylized curved support arms rising from the base ring to clasp the orb
        for (let i = 0; i < 3; i++) {
            const ang = (i * 2 / 3) * Math.PI;
            const cos = Math.cos(ang);
            const sin = Math.sin(ang);

            const pathPts = [];
            // Follow a smooth arc wrapping around the lower-half contour of the orb
            for (let j = 0; j <= 5; j++) {
                const u = j / 5;
                const h = L.baseH + 0.005 * S + u * (L.rOrb * 1.15);
                const reach = L.rBaseTop * 1.10 + (L.rOrb - L.rBaseTop * 0.40) * Math.sin(u * Math.PI * 0.65);
                pathPts.push([cos * reach, h, sin * reach]);
            }

            const clawGeo = makeTaperedTube(pathPts, 0.009 * S, 10, 6, { profile: 'strap' });
            const clawMesh = makeMesh(`orb_claw_grip_${i + 1}`, clawGeo, matTrim);
            animGroup.add(clawMesh);
            clawGeo.dispose();

            // Decorative gem setting or rivet at the tip of each claw
            const capGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
            const capMesh = makeMesh(`orb_claw_gem_${i + 1}`, capGeo, matMist);
            const lastPt = pathPts[pathPts.length - 1];
            capMesh.position.set(lastPt[0], lastPt[1] - 0.002 * S, lastPt[2]);
            animGroup.add(capMesh);
            capGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, L.orbCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_orb_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}