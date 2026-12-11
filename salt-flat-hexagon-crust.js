// Asset: salt_flat_hexagon_crust | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'salt_flat_hexagon_crust',
    name: 'Salt Flat Hexagon Crust',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'terrain_biome', 'wilderness'],
    sceneTags: ['hex', 'tile', 'strategy', 'salt_flat', 'crust', 'desert', 'arid', 'geothermal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bleached_white', options: ['bleached_white', 'sulfur_yellow', 'lithium_pink'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 1, min: 1, max: 4, step: 1 },
        crustCracks: { type: 'number', group: 'structure', default: 5, min: 3, max: 8, step: 1 },
        hasSaltSpires: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Bleached Salt Flat', values: { colorway: 'bleached_white', accentColor: '', elevationLevel: 1, crustCracks: 5, hasSaltSpires: true, nightMode: false } },
        compact_min: { label: 'Dry Searing Basin', values: { colorway: 'bleached_white', accentColor: '', elevationLevel: 1, crustCracks: 3, hasSaltSpires: false, nightMode: false } },
        grand_max: { label: 'Grand Crystalline Spires', values: { colorway: 'sulfur_yellow', accentColor: '', elevationLevel: 3, crustCracks: 8, hasSaltSpires: true, nightMode: false } },
        night_or_state: { label: 'Bioluminescent Mineral Flat', values: { colorway: 'lithium_pink', accentColor: '#FF3B6B', elevationLevel: 2, crustCracks: 6, hasSaltSpires: true, nightMode: true } },
        alt_silhouette: { label: 'Desolate Sulfur Crust', values: { colorway: 'sulfur_yellow', accentColor: '#FF9E2C', elevationLevel: 2, crustCracks: 4, hasSaltSpires: false, nightMode: false } }
    },
    relatedAssets: ['salt_flat_geothermal_pool', 'arid_mesa_canyon_hex', 'crystallized_salt_geode', 'desert_shrub_oasis_hex'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBeveledExtrude, makeFaceted, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bleached_white', 'sulfur_yellow', 'lithium_pink'], 'bleached_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 1);
    const crustCracks = clampInt(options.crustCracks, 3, 8, 5);
    const hasSaltSpires = options.hasSaltSpires !== undefined ? Boolean(options.hasSaltSpires) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, crustCracks, hasSaltSpires, nightMode });

    const PALETTES = {
        bleached_white: { bedrock: '#3E4249', cap: '#EEF5FB', crustEdge: '#D0DBE5', mineral: '#E2ECEF', glow: '#B2EBF2' },
        sulfur_yellow: { bedrock: '#2C2B24', cap: '#E8DFA5', crustEdge: '#C4B982', mineral: '#DFD88E', glow: '#FFD700' },
        lithium_pink: { bedrock: '#352D38', cap: '#FADADD', crustEdge: '#DCA9B0', mineral: '#ECC5C9', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.bleached_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.12;
    const topY = (elevationLevel - 1) * tierH;
    const L = strictLayout({ R: 1.0, skirtDepth: 0.40, tierH, topY });

    const matBedrock = makeMat('mat_salt_bedrock', 'stone_mineral', { color: pal.bedrock, roughness: 0.92, metalness: 0.02 });
    const matCap = makeMat('mat_salt_cap', 'primary_surface', { color: pal.cap, roughness: 0.88, metalness: 0.01 });
    const matCrustEdge = makeMat('mat_salt_crust_edge', 'primary_surface', { color: pal.crustEdge, roughness: 0.90, metalness: 0.01 });
    const matMineral = makeMat('mat_salt_mineral', 'stone_mineral', { color: pal.mineral, roughness: 0.45, metalness: 0.06 });
    const matGlow = makeMat('mat_salt_glow_core', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bleached_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_salt_bedrock) matByName.mat_salt_bedrock.color.set(p.bedrock);
        if (matByName.mat_salt_cap) matByName.mat_salt_cap.color.set(p.cap);
        if (matByName.mat_salt_crust_edge) matByName.mat_salt_crust_edge.color.set(p.crustEdge);
        if (matByName.mat_salt_mineral) matByName.mat_salt_mineral.color.set(p.mineral);
        if (matByName.mat_salt_glow_core) {
            matByName.mat_salt_glow_core.color.set(g);
            setDayEmissive(matByName.mat_salt_glow_core, g, 0.35);
            setNightEmissive(matByName.mat_salt_glow_core, g, 1.40);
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

    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.012, { axis: 'y', bevelSegments: 1 });
    const skirtMesh = markNamedPart(makeMesh('salt_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.R * 0.994), 0.05, 0.010, { axis: 'y', bevelSegments: 1 });
    const capMesh = markNamedPart(makeMesh('salt_crust_cap', capGeo, matCap));
    capMesh.position.set(0, -0.024, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    for (let lv = 1; lv < elevationLevel; lv++) {
        const rTier = L.R * (0.84 - (lv - 1) * 0.15);
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.015, 0.012, { axis: 'y', bevelSegments: 1 }));
        const tMesh = markNamedPart(makeMesh(`salt_crust_terrace_${lv}`, tGeo, lv === elevationLevel - 1 ? matCap : matCrustEdge));
        tMesh.position.set(0, (lv - 0.5) * L.tierH, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    const crackPlateGeo = makeFaceted(new THREE.DodecahedronGeometry(0.09, 0));
    for (let i = 0; i < crustCracks; i++) {
        const ang = (i / crustCracks) * Math.PI * 2 + 0.2;
        const dist = 0.32 + (i % 2) * 0.12;
        const cx = Math.cos(ang) * dist;
        const cz = Math.sin(ang) * dist;
        
        const plate = makeMesh(`salt_crust_ridge_${i + 1}`, crackPlateGeo, matCrustEdge);
        plate.position.set(cx, L.topY + 0.01, cz);
        plate.scale.set(1.4, 0.25, 1.1);
        plate.rotation.set((rand() - 0.5) * 0.15, ang + Math.PI/2, (rand() - 0.5) * 0.15);
        animGroup.add(plate);

        if (i % 2 === 0) {
            const glowSliverGeo = makeFaceted(new THREE.BoxGeometry(0.02, 0.008, 0.18));
            const glowSliver = makeMesh(`salt_crust_fissure_glow_${i + 1}`, glowSliverGeo, matGlow, false);
            glowSliver.position.set(cx * 0.85, L.topY + 0.012, cz * 0.85);
            glowSliver.rotation.set(0, ang + Math.PI/4, 0);
            animGroup.add(glowSliver);
            glowSliverGeo.dispose();
        }
    }
    crackPlateGeo.dispose();

    if (hasSaltSpires) {
        const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.08, 0.34, 5)));
        const baseGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.07, 0)));
        
        const spirePos = [
            [-0.38, 0.22, 1.4],
            [0.34, -0.28, 1.1],
            [-0.12, -0.42, 0.85]
        ];

        spirePos.forEach(([sx, sz, scaleFactor], idx) => {
            const sy = L.topY + 0.15 * scaleFactor;
            
            const bMesh = makeMesh(`salt_spire_base_${idx + 1}`, baseGeo, matMineral);
            bMesh.position.set(sx, L.topY + 0.02, sz);
            bMesh.scale.set(1.3, 0.6, 1.2);
            animGroup.add(bMesh);

            const sMesh = makeMesh(`salt_spire_cone_${idx + 1}`, spireGeo, matMineral);
            sMesh.position.set(sx, sy, sz);
            sMesh.scale.set(0.95 * scaleFactor, scaleFactor, 0.95 * scaleFactor);
            sMesh.rotation.set((rand() - 0.5) * 0.15, idx * 1.5, (rand() - 0.5) * 0.15);
            animGroup.add(sMesh);

            if (idx === 0) {
                const crysGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.045, 0)));
                const c1 = makeMesh(`salt_crystal_focal_a`, crysGeo, matGlow, false);
                c1.position.set(sx + 0.08, L.topY + 0.06, sz + 0.04);
                c1.scale.set(0.8, 1.6, 0.8);
                c1.rotation.set(0.3, 0.5, -0.25);
                
                const c2 = makeMesh(`salt_crystal_focal_b`, crysGeo, matGlow, false);
                c2.position.set(sx - 0.06, L.topY + 0.05, sz - 0.06);
                c2.scale.set(0.65, 1.35, 0.65);
                c2.rotation.set(-0.25, -0.4, 0.35);

                animGroup.add(c1, c2);
                crysGeo.dispose();
            }
        });

        spireGeo.dispose();
        baseGeo.dispose();
    }

    const saltChunkGeo = makeFaceted(new THREE.DodecahedronGeometry(0.04, 0));
    for (let p = 0; p < 8; p++) {
        const pa = (p / 8) * Math.PI * 2 + 0.15;
        const pr = 0.56 + (p % 2) * 0.14;
        const chunk = makeMesh(`salt_crust_chunk_${p + 1}`, saltChunkGeo, p % 3 === 0 ? matMineral : matCap);
        chunk.position.set(Math.cos(pa) * pr, L.topY + 0.015, Math.sin(pa) * pr);
        chunk.scale.set(1.2, 0.6, 0.9);
        chunk.rotation.y = pa;
        animGroup.add(chunk);
    }
    saltChunkGeo.dispose();

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}