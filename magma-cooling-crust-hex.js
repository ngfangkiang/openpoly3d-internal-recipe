// Asset: magma_cooling_crust_hex | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Description: A cracked volcanic hex tile featuring dynamic cooled basalt crust plateaus, molten magma rivers glowing beneath, and volcanic vents.

export const meta = {
    id: 'magma_cooling_crust_hex',
    name: 'Magma Cooling Crust Hex',
    pack: 'volcanic_lava',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'hazard_terrain'],
    sceneTags: ['hex', 'tile', 'volcanic', 'lava', 'magma', 'crust', 'basalt'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'active_magma', options: ['active_magma', 'cooled_obsidian', 'toxic_sulfur'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        fissureCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 5, step: 1 },
        hasVolcanicVents: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Active Magma Vent', values: { colorway: 'active_magma', accentColor: '', elevationLevel: 2, fissureCount: 3, hasVolcanicVents: true, nightMode: false } },
        compact_min: { label: 'Flat Lava Pool', values: { colorway: 'active_magma', accentColor: '', elevationLevel: 1, fissureCount: 2, hasVolcanicVents: false, nightMode: false } },
        grand_max: { label: 'Erupting Volcanic Crag', values: { colorway: 'active_magma', accentColor: '#FF3B6B', elevationLevel: 4, fissureCount: 5, hasVolcanicVents: true, nightMode: false } },
        night_or_state: { label: 'Glowing Night Fissure', values: { colorway: 'cooled_obsidian', accentColor: '#FF6B00', elevationLevel: 3, fissureCount: 4, hasVolcanicVents: true, nightMode: true } },
        alt_silhouette: { label: 'Sulfuric Obsidian Ridge', values: { colorway: 'toxic_sulfur', accentColor: '#E2C285', elevationLevel: 3, fissureCount: 3, hasVolcanicVents: false, nightMode: false } }
    },
    relatedAssets: ['magma_crater_structure', 'volcanic_ash_cloud_vfx', 'lava_flow_modular_track', 'obsidian_spire_loot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['active_magma', 'cooled_obsidian', 'toxic_sulfur'], 'active_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const fissureCount = clampInt(options.fissureCount, 2, 5, 3);
    const hasVolcanicVents = options.hasVolcanicVents !== undefined ? Boolean(options.hasVolcanicVents) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, fissureCount, hasVolcanicVents, nightMode });

    const PALETTES = {
        active_magma: { bedrock: '#1D1A1F', cap: '#2F2B35', basalt: '#3F3A47', lava: '#FF4500', glow: '#FF9E2C' },
        cooled_obsidian: { bedrock: '#0F1014', cap: '#181A22', basalt: '#262933', lava: '#991B1B', glow: '#FF3B30' },
        toxic_sulfur: { bedrock: '#28231E', cap: '#3B362F', basalt: '#4E483F', lava: '#D4AF37', glow: '#E2C285' }
    };
    const pal = PALETTES[colorway] || PALETTES.active_magma;
    const lavaHex = resolveHex(accentColor, pal.lava);
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.12;
    const topY = (elevationLevel - 1) * tierH;
    const L = strictLayout({ R: 1.0, skirtDepth: 0.40, tierH, topY });

    const matBedrock = makeMat('mat_hex_bedrock', 'stone_mineral', { color: pal.bedrock, roughness: 0.92, metalness: 0.05 });
    const matCap = makeMat('mat_hex_cap', 'primary_surface', { color: pal.cap, roughness: 0.88, metalness: 0.04 });
    const matBasalt = makeMat('mat_hex_basalt', 'stone_mineral', { color: pal.basalt, roughness: 0.85, metalness: 0.05 });
    const matLava = makeMat('mat_hex_lava', 'emissive_core', {
        color: lavaHex, roughness: 0.18, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 2.0 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 2.0, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.active_magma;
        const lav = rHex(applied.accentColor, p.lava);
        const glo = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hex_bedrock) matByName.mat_hex_bedrock.color.set(p.bedrock);
        if (matByName.mat_hex_cap) matByName.mat_hex_cap.color.set(p.cap);
        if (matByName.mat_hex_basalt) matByName.mat_hex_basalt.color.set(p.basalt);
        if (matByName.mat_hex_lava) {
            matByName.mat_hex_lava.color.set(lav);
            setDayEmissive(matByName.mat_hex_lava, glo, 0.80);
            setNightEmissive(matByName.mat_hex_lava, glo, 2.0);
        }
    });

    const makeHexPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    // 1. Bedrock Skirt
    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 1 });
    const skirtMesh = markNamedPart(makeMesh('hex_volcanic_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    // 2. Liquid Lava Base (Revealed beneath cracked basalt plateaus)
    const lavaGeo = makeBeveledExtrude(makeHexPts(L.R * 0.985), 0.05, 0.01, { axis: 'y', bevelSegments: 1 });
    const lavaMesh = markNamedPart(makeMesh('hex_lava_river_base', lavaGeo, matLava));
    lavaMesh.position.set(0, -0.015, 0);
    animGroup.add(lavaMesh);
    lavaGeo.dispose();

    // 3. Cracked Crust Plateaus (Simulated with multiple custom extruded block segments)
    const segments = [
        { rad: 0.45, x: -0.35, z: -0.32, rot: 0.1 },
        { rad: 0.52, x: 0.42, z: -0.22, rot: -0.2 },
        { rad: 0.38, x: -0.42, z: 0.38, rot: 0.35 },
        { rad: 0.48, x: 0.28, z: 0.44, rot: -0.15 },
        { rad: 0.32, x: 0.0, z: -0.52, rot: 0.05 }
    ];

    segments.forEach((seg, idx) => {
        const pts = makeHexPts(seg.rad);
        const blockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, 0.08, 0.015, { axis: 'y', bevelSegments: 1 }));
        const blockMesh = makeMesh(`hex_basalt_plateau_${idx + 1}`, blockGeo, matCap);
        blockMesh.position.set(seg.x, 0.035, seg.z);
        blockMesh.rotation.y = seg.rot;
        animGroup.add(blockMesh);
        blockGeo.dispose();
    });

    // 4. Stepped Elevation Relief (Basalt Terraces)
    for (let lv = 1; lv < elevationLevel; lv++) {
        const rTier = L.R * (0.80 - (lv - 1) * 0.12);
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.02, 0.012, { axis: 'y', bevelSegments: 1 }));
        const tMesh = markNamedPart(makeMesh(`hex_magma_terrace_${lv}`, tGeo, lv === elevationLevel - 1 ? matCap : matBasalt));
        tMesh.position.set(0, (lv - 0.5) * L.tierH, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    // 5. Volcanic Vents and Rocks
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.12, 0)));
    const ventGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.15, 0.22, 6)));

    for (let i = 0; i < fissureCount; i++) {
        const ang = (i / fissureCount) * Math.PI * 2 + 0.5;
        const dist = 0.32 + (i % 2) * 0.12;
        const cx = Math.cos(ang) * dist;
        const cz = Math.sin(ang) * dist;

        const rMesh = makeMesh(`hex_magma_boulder_${i + 1}`, rockGeo, matBasalt);
        rMesh.position.set(cx, L.topY + 0.03, cz);
        rMesh.scale.set(1.2, 0.8 + (i % 2) * 0.3, 1.0);
        rMesh.rotation.set((rand() - 0.5) * 0.4, ang, (rand() - 0.5) * 0.4);
        animGroup.add(rMesh);

        // Cracks glowing accents
        const glowShardGeo = makeFaceted(new THREE.OctahedronGeometry(0.045, 0));
        const glowShard = makeMesh(`hex_lava_crystal_accent_${i + 1}`, glowShardGeo, matLava, false);
        glowShard.position.set(cx * 0.85, L.topY + 0.025, cz * 0.85);
        glowShard.scale.set(0.65, 1.25, 0.65);
        glowShard.rotation.set(0.3, ang + Math.PI / 4, -0.15);
        animGroup.add(glowShard);
        glowShardGeo.dispose();
    }

    if (hasVolcanicVents) {
        // High-level lava chimney vents
        for (const [vIdx, vx, vz] of [[1, -0.45, 0.15], [2, 0.38, -0.32]]) {
            const ventY = elevationLevel > 1 ? L.tierH * 0.5 : 0;
            const ventMesh = makeMesh(`hex_lava_chimney_${vIdx}`, ventGeo, matBedrock);
            ventMesh.position.set(vx, ventY + 0.11, vz);
            ventMesh.rotation.set((rand() - 0.5) * 0.1, rand() * Math.PI, (rand() - 0.5) * 0.1);
            
            // Intrinsic glowing caldera vent tip
            const ventCoreGeo = makeFaceted(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 6));
            const ventCore = makeMesh(`hex_lava_chimney_core_${vIdx}`, ventCoreGeo, matLava, false);
            ventCore.position.set(vx, ventY + 0.22, vz);
            animGroup.add(ventMesh, ventCore);
            ventCoreGeo.dispose();
        }
    }

    rockGeo.dispose();
    ventGeo.dispose();

    // Sockets and Colliders
    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_magma_hex_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}