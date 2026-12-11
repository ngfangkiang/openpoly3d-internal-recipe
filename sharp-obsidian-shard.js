// Asset: sharp_obsidian_shard | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Commercial Art Bible compliant sharp polygonal asset.

export const meta = {
    id: 'sharp_obsidian_shard',
    name: 'Sharp Obsidian Shard',
    pack: 'volcanic_lava',
    archetype: 'loot_pickup',
    subArchetype: '06_loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.20, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_resource'],
    sceneTags: ['ore', 'crystal', 'volcanic', 'crafting', 'sharp', 'obsidian', 'shard', 'loot'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 24, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        glowColor: { type: 'color', group: 'style', default: '' },
        sharpness: { type: 'number', group: 'structure', default: 0.85, min: 0.50, max: 1.0, step: 0.05 },
        coreEnergyRatio: { type: 'number', group: 'proportion', default: 0.65, min: 0.30, max: 0.95, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sharp Obsidian Shard', values: { rarity: 'rare', glowColor: '', sharpness: 0.85, coreEnergyRatio: 0.65, scale: 1.0 } },
        compact_min: { label: 'Raw Obsidian Flake', values: { rarity: 'common', glowColor: '', sharpness: 0.50, coreEnergyRatio: 0.30, scale: 0.75 } },
        grand_max: { label: 'Colossal Obsidian Spine', values: { rarity: 'epic', glowColor: '', sharpness: 1.0, coreEnergyRatio: 0.95, scale: 1.30 } },
        night_or_state: { label: 'Pulsing Magma Core', values: { rarity: 'epic', glowColor: '#FF3B6B', sharpness: 0.90, coreEnergyRatio: 0.80, scale: 1.0 } },
        alt_silhouette: { label: 'Crystalline Ash Blade', values: { rarity: 'rare', glowColor: '#00E5FF', sharpness: 0.95, coreEnergyRatio: 0.50, scale: 1.10 } }
    },
    relatedAssets: ['magma_rock_plinth', 'basalt_crystal_pillar', 'sharp_lava_spear', 'volcanic_ash_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const glowColor = typeof options.glowColor === 'string' ? options.glowColor.trim() : '';
    const sharpness = clamp(options.sharpness, 0.50, 1.0, 0.85);
    const coreEnergyRatio = clamp(options.coreEnergyRatio, 0.30, 0.95, 0.65);
    const S = clamp(options.scale, 0.75, 1.30, 1.0);

    setAppliedOptions({ rarity, glowColor, sharpness, coreEnergyRatio, scale: S });

    const PALETTES = {
        common: { base: '#1D212A', trim: '#2E333B', glow: '#4A5260' },
        rare: { base: '#0D0E12', trim: '#1A1C23', glow: '#FF5E00' },
        epic: { base: '#050608', trim: '#101217', glow: '#FF1A4D' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const resolvedGlow = resolveHex(glowColor, pal.glow);

    const L = strictLayout({
        S,
        totalH: 0.36 * S,
        widthX: 0.12 * S,
        depthZ: 0.08 * S,
        baseY: 0.03 * S,
        crustThick: 0.012 * S
    });

    // Materials - Obsidian (Glossy, micro-faceted structure) & Inner Core (Magmatic Emissive)
    const matObsidian = makeMat('mat_obsidian_body', 'primary_surface', {
        color: pal.base,
        roughness: 0.14,
        metalness: 0.05,
        surfaceFinish: 'glossy'
    });
    const matBasaltCrust = makeMat('mat_basalt_crust', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matMagmaGlow = makeMat('mat_magma_glow', 'emissive_core', {
        color: resolvedGlow,
        roughness: 0.28,
        metalness: 0.10,
        emissive: resolvedGlow,
        emissiveIntensity: rarity === 'epic' ? 1.50 : 0.65,
        dayEmissive: resolvedGlow,
        dayEmissiveIntensity: 0.35,
        nightEmissive: resolvedGlow,
        nightEmissiveIntensity: 1.80,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.glowColor, p.glow);
        if (matByName.mat_obsidian_body) matByName.mat_obsidian_body.color.set(p.base);
        if (matByName.mat_basalt_crust) matByName.mat_basalt_crust.color.set(p.trim);
        if (matByName.mat_magma_glow) {
            matByName.mat_magma_glow.color.set(g);
            setDayEmissive(matByName.mat_magma_glow, g, 0.35);
            setNightEmissive(matByName.mat_magma_glow, g, applied.rarity === 'epic' ? 2.0 : 1.20);
        }
    });

    // Custom sharp polygonal structure builder for raw crystalline formations
    const makeFacetShardGeo = (w, h, d, sharpVal) => {
        const geo = new THREE.BufferGeometry();
        const xs = w * 0.5;
        const zs = d * 0.5;
        
        // Vertices mapping a jagged volcanic crystalline cluster
        const vertices = new Float32Array([
            // Front facets
            0, h, 0,  -xs * sharpVal, h * 0.45, zs,   xs * sharpVal, h * 0.40, zs,
            0, h, 0,   xs * sharpVal, h * 0.40, zs,   xs * 0.25, h * 0.15, zs * 0.8,
            0, h, 0,   xs * 0.25, h * 0.15, zs * 0.8, -xs * 0.30, h * 0.10, zs * 0.9,
            0, h, 0,  -xs * 0.30, h * 0.10, zs * 0.9, -xs * sharpVal, h * 0.45, zs,

            // Back facets
            0, h, 0,   xs * sharpVal, h * 0.38, -zs,  -xs * sharpVal, h * 0.42, -zs,
            0, h, 0,  -xs * sharpVal, h * 0.42, -zs,  -xs * 0.20, h * 0.12, -zs * 0.7,
            0, h, 0,  -xs * 0.20, h * 0.12, -zs * 0.7,  xs * 0.35, h * 0.18, -zs * 0.85,
            0, h, 0,   xs * 0.35, h * 0.18, -zs * 0.85, xs * sharpVal, h * 0.38, -zs,

            // Bottom base cap (connected to basalt plinth)
            -xs * sharpVal, h * 0.45, zs,   0, 0, zs * 0.2,   xs * sharpVal, h * 0.40, zs,
             xs * sharpVal, h * 0.40, zs,   0, 0, zs * 0.2,   xs * 0.25, h * 0.15, zs * 0.8,
            -xs * sharpVal, h * 0.42, -zs,  0, 0, -zs * 0.2,  xs * sharpVal, h * 0.38, -zs,
            
            // Side edges connecting front & back
            xs * sharpVal, h * 0.40, zs,   xs * sharpVal, h * 0.38, -zs,  0, h, 0,
           -xs * sharpVal, h * 0.42, -zs, -xs * sharpVal, h * 0.45, zs,   0, h, 0
        ]);

        geo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
        geo.computeVertexNormals();
        return geo;
    };

    // 1. Primary Object: Obsidian main body (Convex faceted crystal)
    const mainShardGeo = makeFaceted(makeFacetShardGeo(L.widthX, L.totalH, L.depthZ, sharpness));
    const mainShardMesh = markNamedPart(makeMesh('obsidian_main_shard', mainShardGeo, matObsidian));
    mainShardMesh.position.y = L.baseY;
    animGroup.add(mainShardMesh);

    // 2. Secondary Structure: Basalt stone crust clamping the base
    const makeBasaltBaseGeo = (w, d, h) => {
        const geo = new THREE.BufferGeometry();
        const xs = w * 0.58;
        const zs = d * 0.58;
        const vertices = new Float32Array([
            // Rough, chunked volcanic base blocks
            -xs, h, zs,   xs, h, zs,   xs, 0, zs * 1.2,
            -xs, h, zs,   xs, 0, zs * 1.2,  -xs, 0, zs * 1.2,
             xs, h, zs,   xs, h, -zs,  xs, 0, -zs * 1.1,
             xs, h, zs,   xs, 0, -zs * 1.1, xs, 0, zs * 1.2,
            -xs, h, -zs, -xs, h, zs,  -xs, 0, zs * 1.1,
            -xs, h, -zs, -xs, 0, zs * 1.1, -xs, 0, -zs * 1.2,
            -xs, h, -zs,  xs, h, -zs,   0, h * 1.3, -zs * 0.4, // Jagged upper teeth
             xs, h, zs,  -xs, h, zs,    0, h * 1.4, zs * 0.5
        ]);
        geo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
        geo.computeVertexNormals();
        return geo;
    };

    const baseGeo = bakeConvexEdgeHighlight(makeFaceted(makeBasaltBaseGeo(L.widthX * 1.22, L.depthZ * 1.25, L.baseY * 2.5)));
    const baseMesh = makeMesh('obsidian_basalt_crust_base', baseGeo, matBasaltCrust);
    animGroup.add(baseMesh);

    // 3. Tertiary Detail: Emissive magma channels running inside structural splits
    const makeMagmaSeamGeo = (w, h, d) => {
        const geo = new THREE.BufferGeometry();
        const xs = w * 0.08;
        const zs = d * 0.08;
        const vertices = new Float32Array([
            -xs, h * 0.12, zs * 1.05,  xs, h * 0.12, zs * 1.05,  0, h * 0.72, zs * 0.2,
            -xs, h * 0.18, -zs * 1.05, xs, h * 0.18, -zs * 1.05, 0, h * 0.65, -zs * 0.2
        ]);
        geo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
        geo.computeVertexNormals();
        return geo;
    };

    if (coreEnergyRatio > 0.35) {
        const seamGeo = makeFaceted(makeMagmaSeamGeo(L.widthX, L.totalH, L.depthZ));
        const seamMesh = makeMesh('obsidian_magma_seams', seamGeo, matMagmaGlow, false);
        seamMesh.position.y = L.baseY + 0.008 * S;
        seamMesh.scale.set(1.02, 1.0, 1.02); // Slightly pushed outward to avoid clipping
        animGroup.add(seamMesh);
        seamGeo.dispose();
    }

    // Mini decorative floaters / shard embers for Epic tiers
    if (rarity === 'epic') {
        const emberGeo = makeFaceted(makeFacetShardGeo(0.02 * S, 0.06 * S, 0.015 * S, 0.90));
        for (let i = 0; i < 2; i++) {
            const side = i === 0 ? 1 : -1;
            const ember = makeMesh(`obsidian_levitating_ember_${i + 1}`, emberGeo, matMagmaGlow, false);
            ember.position.set(side * L.widthX * 0.72, L.totalH * (0.35 + i * 0.25), side * L.depthZ * 0.5);
            ember.rotation.set(0.15 * side, 0.4 * i, 0.25 * side);
            ember.userData.allowFloat = true;
            animGroup.add(ember);
        }
        emberGeo.dispose();
    }

    // Sockets & Colliders configuration
    addSocket('pickup_handle', animGroup, [0, L.totalH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_obsidian_shard', type: 'box', parentNode: animGroup, layer: 'pickup' });

    // Clean up temporary geometries
    mainShardGeo.dispose();
    baseGeo.dispose();

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}