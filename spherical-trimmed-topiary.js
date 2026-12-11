// Asset: spherical_trimmed_topiary | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | rigClass: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'spherical_trimmed_topiary',
    name: 'Spherical Trimmed Topiary',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage', 'garden_ornament', 'biome_wilderness'],
    sceneTags: ['nature', 'topiary', 'garden', 'shrub', 'hedge', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lush_garden', options: ['lush_garden', 'autumn_trimmed', 'mystic_night'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        potStyle: { type: 'select', group: 'structure', default: 'terracotta_classical', options: ['terracotta_classical', 'weathered_stone', 'gilded_bronze'] },
        foliageTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        topiaryRadius: { type: 'number', group: 'proportion', default: 0.75, min: 0.60, max: 0.95, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Double Tier Classical Garden', values: { colorway: 'lush_garden', accentColor: '', potStyle: 'terracotta_classical', foliageTiers: 2, topiaryRadius: 0.75, scale: 1.0 } },
        compact_min: { label: 'Single Globe Stone Shrub', values: { colorway: 'lush_garden', accentColor: '', potStyle: 'weathered_stone', foliageTiers: 1, topiaryRadius: 0.60, scale: 0.85 } },
        grand_max: { label: 'Triple Globe Grandee Potway', values: { colorway: 'lush_garden', accentColor: '', potStyle: 'gilded_bronze', foliageTiers: 3, topiaryRadius: 0.85, scale: 1.15 } },
        night_or_state: { label: 'Lantern Glowing Mystic Topiary', values: { colorway: 'mystic_night', accentColor: '#00E5FF', potStyle: 'weathered_stone', foliageTiers: 2, topiaryRadius: 0.75, scale: 1.0 } },
        alt_silhouette: { label: 'Fat Single Golden Masterpiece', values: { colorway: 'autumn_trimmed', accentColor: '#FF9E2C', potStyle: 'gilded_bronze', foliageTiers: 1, topiaryRadius: 0.95, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_medieval_tavern', 'golden_vinyl_ranger', 'golden_armored_steed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lush_garden', 'autumn_trimmed', 'mystic_night'], 'lush_garden');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const potStyle = pick(options.potStyle, ['terracotta_classical', 'weathered_stone', 'gilded_bronze'], 'terracotta_classical');
    const foliageTiers = clamp(options.foliageTiers, 1, 3, 2);
    const topiaryRadius = clamp(options.topiaryRadius, 0.60, 0.95, 0.75);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, potStyle, foliageTiers, topiaryRadius, scale: S });

    // Color ratios: 60% foliage base, 30% pot base, 10% trim/glowing flower accents
    const PALETTES = {
        lush_garden: { leaf: '#2E6F40', trunk: '#5A3A22', pot: '#C96C4B', trim: '#FFF6E5', glow: '#FF8A80' },
        autumn_trimmed: { leaf: '#C93B4B', trunk: '#3A2010', pot: '#4A505A', trim: '#D4A24C', glow: '#FF9E2C' },
        mystic_night: { leaf: '#1E2D4A', trunk: '#2A1F40', pot: '#2B3A4A', trim: '#00E5FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.lush_garden;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        potH: 0.62 * S, potBaseR: 0.28 * S, potRimR: 0.44 * S, potLipH: 0.08 * S,
        trunkR: 0.045 * S,
        globeBaseR: topiaryRadius * S,
        totalH: (0.62 + 0.90 + foliageTiers * 0.42) * S
    });

    // PBR Roughness Spread validation
    const matFoliage = makeMat('mat_topiary_foliage', 'primary_surface', { color: pal.leaf, roughness: 0.92, metalness: 0.01 });
    const matTrunk = makeMat('mat_topiary_trunk', 'wood_natural', { color: pal.trunk, roughness: 0.88, metalness: 0.02, microKind: 'bark' });
    
    // Pot Style materials
    const potColor = potStyle === 'terracotta_classical' ? pal.pot : (potStyle === 'weathered_stone' ? '#7A828E' : '#B8C4D0');
    const potMetalness = potStyle === 'gilded_bronze' ? 0.58 : 0.04;
    const potRoughness = potStyle === 'weathered_stone' ? 0.84 : (potStyle === 'gilded_bronze' ? 0.28 : 0.68);
    const potSlot = potStyle === 'gilded_bronze' ? 'metal_hardware' : (potStyle === 'weathered_stone' ? 'stone_mineral' : 'primary_surface');
    
    const matPot = makeMat('mat_topiary_pot', potSlot, { 
        color: potColor, 
        roughness: potRoughness, 
        metalness: potMetalness,
        hdrMetalness: potStyle === 'gilded_bronze' ? 0.92 : undefined
    });

    const matGlow = makeMat('mat_topiary_flower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.22, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: colorway === 'mystic_night' ? 1.55 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lush_garden;
        const g = rHex(applied.accentColor, p.glow);
        
        if (matByName.mat_topiary_foliage) matByName.mat_topiary_foliage.color.set(p.leaf);
        if (matByName.mat_topiary_trunk) matByName.mat_topiary_trunk.color.set(p.trunk);
        if (matByName.mat_topiary_flower_glow) {
            matByName.mat_topiary_flower_glow.color.set(g);
            setDayEmissive(matByName.mat_topiary_flower_glow, g, 0.15);
            setNightEmissive(matByName.mat_topiary_flower_glow, g, 1.55);
        }

        const potMat = matByName.mat_topiary_pot;
        if (potMat) {
            const potCol = applied.potStyle === 'terracotta_classical' ? p.pot : (applied.potStyle === 'weathered_stone' ? '#7A828E' : '#B8C4D0');
            const potMet = applied.potStyle === 'gilded_bronze' ? 0.58 : 0.04;
            const potRough = applied.potStyle === 'weathered_stone' ? 0.84 : (applied.potStyle === 'gilded_bronze' ? 0.28 : 0.68);
            potMat.color.set(potCol);
            setBasePbr(potMat, { roughness: potRough, metalness: potMet, hdrMetalness: applied.potStyle === 'gilded_bronze' ? 0.92 : 0.04 });
        }
    });

    // 1. Classic Classical Profile Ornate Pot (using Watertight LatheProfile)
    const potPairs = [
        [0, 0],
        [L.potBaseR, 0],
        [L.potBaseR + 0.03 * S, 0.08 * S],
        [L.potBaseR - 0.02 * S, 0.12 * S],
        [L.potBaseR * 0.90, 0.14 * S],
        [L.potRimR * 0.72, 0.32 * S],
        [L.potRimR * 0.95, 0.52 * S],
        [L.potRimR, L.potH - L.potLipH],
        [L.potRimR, L.potH],
        [L.potRimR - 0.04 * S, L.potH],
        [L.potRimR - 0.04 * S, L.potH - 0.04 * S],
        [L.potRimR * 0.82, L.potH - 0.05 * S],
        [0, L.potH - 0.08 * S]
    ];
    const potGeo = makeLatheProfile(potPairs, 24);
    const potMesh = markNamedPart(makeMesh('topiary_pot', potGeo, matPot));
    potMesh.position.set(0, 0, 0);
    animGroup.add(potMesh);

    // Decorative Pot Badge (Gives it high-end detail)
    const motifDecalMat = makeCanvasDecal('mat_topiary_pot_badge', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: '#3A3025', primaryColor: '#D4A24C', accentColor: pal.leaf });
    }, { width: 512, height: 512, roughness: 0.35, metalness: 0.15 });
    
    // Pot is tapered, so we mount badge nicely onto the forward-facing pot cheek
    mountSurfaceDecal('pot_emblem', potMesh, motifDecalMat, [0.18 * S, 0.18 * S], { 
        face: '+z', 
        offsetUV: [0, 0.36 * S], 
        surfaceOffset: 0.005 * S, 
        parent: animGroup 
    });

    // Soil Insert inside Pot
    const soilPairs = [
        [0, L.potH - 0.08 * S],
        [L.potRimR - 0.045 * S, L.potH - 0.06 * S],
        [0, L.potH - 0.05 * S]
    ];
    const matSoil = makeMat('mat_topiary_soil', 'stone_mineral', { color: '#4E3E34', roughness: 0.92, metalness: 0.01 });
    const soilMesh = makeMesh('topiary_soil', makeLatheProfile(soilPairs, 16), matSoil, false);
    animGroup.add(soilMesh);

    // 2. Central Structural Trunk Line
    const trunkH = L.potH + 0.12 * S + (foliageTiers * 0.52) * S;
    const trunkGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trunkR * 2, trunkH, L.trunkR * 2, L.trunkR * 0.85, 1, 2.5));
    const trunkMesh = markNamedPart(makeMesh('topiary_trunk', trunkGeo, matTrunk));
    // Embed trunk slightly in soil
    trunkMesh.position.set(0, (L.potH - 0.06 * S) + trunkH * 0.5, 0);
    animGroup.add(trunkMesh);
    trunkGeo.dispose();

    // 3. Foliage Globes (Tiers)
    const blobGeo = makeSmoothBlob(1.0, { wSeg: 12, hSeg: 10, amp: 0.08, scaleX: 1.05, scaleY: 0.95, scaleZ: 1.05 });
    
    const flowerGeo = makeSmoothBlob(0.045 * S, { wSeg: 6, hSeg: 6, amp: 0.02 });

    for (let i = 0; i < foliageTiers; i++) {
        // Tiers shrink slightly as they stack higher (classic topiary shape)
        const tierFactor = 1.0 - i * 0.18;
        const radius = L.globeBaseR * tierFactor;
        const globeY = L.potH + 0.44 * S + i * (L.globeBaseR * 1.5) * S;

        const globeMesh = markNamedPart(makeMesh(`topiary_globe_${i}`, blobGeo.clone(), matFoliage));
        globeMesh.position.set(0, globeY, 0);
        globeMesh.scale.set(radius, radius, radius);
        animGroup.add(globeMesh);

        // Decorative blooming flowers on outer foliage shells (Tertiary detailing)
        const flowerCount = 6 + i * 2;
        for (let f = 0; f < flowerCount; f++) {
            const theta = (f / flowerCount) * Math.PI * 2 + i * 0.8;
            const phi = 0.35 + (f % 2) * 0.55; // Spread vertically
            
            const fx = Math.sin(phi) * Math.cos(theta) * (radius * 1.02);
            const fy = Math.cos(phi) * (radius * 0.98);
            const fz = Math.sin(phi) * Math.sin(theta) * (radius * 1.02);

            const flower = makeMesh(`topiary_globe_${i}_flower_${f}`, flowerGeo, matGlow, false);
            flower.position.set(fx, globeY + fy, fz);
            animGroup.add(flower);
        }
    }
    blobGeo.dispose();
    flowerGeo.dispose();

    // Sockets & Colliders
    addSocket('front_entry', animGroup, [0, 0, L.potRimR + 0.20 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    
    // Auto collider fits entire topiary height safely
    addAutoCollider(animGroup, { name: 'col_topiary_pot', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}