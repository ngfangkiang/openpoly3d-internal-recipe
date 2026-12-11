// Asset: birdbath_stone | Pack: nature | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'birdbath_stone',
    name: 'Birdbath Stone',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['water_source', 'prop_nature', 'surface_placement'],
    sceneTags: ['nature', 'stone', 'water', 'garden', 'park', 'vinyl_chibi', 'prop'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_moss', options: ['granite_moss', 'sandstone_desert', 'basalt_magic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        waterFillRatio: { type: 'number', group: 'proportion', default: 0.75, min: 0.10, max: 0.95, step: 0.05 },
        hasWaterLily: { type: 'boolean', group: 'structure', default: true },
        hasLittleBird: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Granite & Moss Bath', values: { colorway: 'granite_moss', accentColor: '', waterFillRatio: 0.75, hasWaterLily: true, hasLittleBird: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tiny Dry Basalt', values: { colorway: 'basalt_magic', accentColor: '', waterFillRatio: 0.10, hasWaterLily: false, hasLittleBird: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Overgrown Sandstone Basin', values: { colorway: 'sandstone_desert', accentColor: '', waterFillRatio: 0.90, hasWaterLily: true, hasLittleBird: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Magic Night Glow Bath', values: { colorway: 'basalt_magic', accentColor: '#00E5FF', waterFillRatio: 0.80, hasWaterLily: true, hasLittleBird: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Sandstone Oasis', values: { colorway: 'sandstone_desert', accentColor: '#FF9E2C', waterFillRatio: 0.60, hasWaterLily: false, hasLittleBird: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'stylized_treasure_chest', 'golden_medieval_tavern', 'golden_ui_trophy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // 1. Parse parameters
    const colorway = pick(options.colorway, ['granite_moss', 'sandstone_desert', 'basalt_magic'], 'granite_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const waterFillRatio = clamp(options.waterFillRatio, 0.10, 0.95, 0.75);
    const hasWaterLily = options.hasWaterLily !== undefined ? Boolean(options.hasWaterLily) : true;
    const hasLittleBird = options.hasLittleBird !== undefined ? Boolean(options.hasLittleBird) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, waterFillRatio, hasWaterLily, hasLittleBird, nightMode, scale: S });

    // 2. Color Palettes (60-30-10 rule)
    const PALETTES = {
        granite_moss: { stone: '#7A828E', secondary: '#525964', moss: '#56A846', water: '#3B8C5A', glow: '#00E5FF', bird: '#FFF6E5' },
        sandstone_desert: { stone: '#E2C285', secondary: '#C19A5B', moss: '#D4A24C', water: '#2F6FD6', glow: '#FF9E2C', bird: '#C93B4B' },
        basalt_magic: { stone: '#3A414A', secondary: '#2E333B', moss: '#2E6F40', water: '#8FD3F4', glow: '#FF3B6B', bird: '#EEF5FB' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_moss;
    const glowHex = resolveHex(accentColor, pal.glow);

    // 3. Setup Layout
    const L = strictLayout({
        S,
        plinthRadius: 0.45 * S,
        plinthHeight: 0.08 * S,
        columnRadius: 0.12 * S,
        columnHeight: 0.50 * S,
        basinRadius: 0.38 * S,
        basinHeight: 0.18 * S,
        basinDepth: 0.12 * S
    });

    // 4. Materials Setup
    const matStone = makeMat('mat_bath_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.04, microKind: 'stone' });
    const matSecondary = makeMat('mat_bath_sec', 'stone_mineral', { color: pal.secondary, roughness: 0.82, metalness: 0.03, microKind: 'stone' });
    const matMoss = makeMat('mat_bath_moss', 'primary_surface', { color: pal.moss, roughness: 0.90, metalness: 0.02 });
    const matWater = makeMat('mat_bath_water', 'glass_clear', { color: pal.water, roughness: 0.12, metalness: 0.15 });
    const matBird = makeMat('mat_bath_bird', 'organic_skin', { color: pal.bird, roughness: 0.45, metalness: 0.02 });
    const matBeak = makeMat('mat_bath_beak', 'secondary_trim', { color: '#FF9E2C', roughness: 0.32, metalness: 0.05 });
    const matGlow = makeMat('mat_bath_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    // Register PBR Update Style
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bath_stone) matByName.mat_bath_stone.color.set(p.stone);
        if (matByName.mat_bath_sec) matByName.mat_bath_sec.color.set(p.secondary);
        if (matByName.mat_bath_moss) matByName.mat_bath_moss.color.set(p.moss);
        if (matByName.mat_bath_water) matByName.mat_bath_water.color.set(p.water);
        if (matByName.mat_bath_bird) matByName.mat_bath_bird.color.set(p.bird);
        if (matByName.mat_bath_glow) {
            matByName.mat_bath_glow.color.set(g);
            setDayEmissive(matByName.mat_bath_glow, g, 0.15);
            setNightEmissive(matByName.mat_bath_glow, g, 1.40);
        }
    });

    // 5. Structure Modeling

    // A. Stepped Plinth Base (Prevents Z-Fighting with Floor)
    const baseGeo = makeLatheProfile([
        [0.05 * S, 0],
        [L.plinthRadius, 0],
        [L.plinthRadius * 0.94, L.plinthHeight * 0.6],
        [L.plinthRadius * 0.70, L.plinthHeight],
        [0, L.plinthHeight]
    ], 16);
    const plinthMesh = markNamedPart(makeMesh('bath_base_plinth', baseGeo, matSecondary));
    plinthMesh.position.set(0, 0, 0);
    animGroup.add(plinthMesh);
    baseGeo.dispose();

    // B. Moss Overgrowth Base Patches (Layered on top of plinth)
    const mossGeo1 = makeSmoothBlob(L.plinthRadius * 0.35, { scaleX: 1.4, scaleY: 0.4, scaleZ: 1.1, amp: 0.012, freq: 3, seed: 42 });
    const mossMesh1 = makeMesh('bath_moss_patch1', mossGeo1, matMoss);
    mossMesh1.position.set(L.plinthRadius * 0.45, L.plinthHeight * 0.5, L.plinthRadius * 0.3);
    animGroup.add(mossMesh1);
    mossGeo1.dispose();

    // C. Stone Column Stem (Chunky tapered cylinder with hand-crafted trims)
    const stemGeo = makeLatheProfile([
        [L.columnRadius * 1.3, 0],
        [L.columnRadius * 1.1, L.columnHeight * 0.15],
        [L.columnRadius * 0.85, L.columnHeight * 0.50],
        [L.columnRadius * 1.1, L.columnHeight * 0.85],
        [L.columnRadius * 1.4, L.columnHeight],
        [0, L.columnHeight]
    ], 14);
    const stemMesh = markNamedPart(makeMesh('bath_column_stem', stemGeo, matStone));
    stemMesh.position.set(0, L.plinthHeight - 0.005 * S, 0);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    // D. Decorative Base Ring Accent (Chunky torus-style collar)
    const ringGeo = makeLatheProfile([
        [L.columnRadius * 1.15, 0],
        [L.columnRadius * 1.45, 0.02 * S],
        [L.columnRadius * 1.35, 0.04 * S],
        [L.columnRadius * 1.15, 0.05 * S],
        [0, 0.05 * S]
    ], 12);
    const ringMesh = makeMesh('bath_base_ring', ringGeo, matSecondary);
    ringMesh.position.set(0, L.plinthHeight + 0.01 * S, 0);
    animGroup.add(ringMesh);
    ringGeo.dispose();

    // E. Double-Walled Main Basin Bowl (Using RecessedPanel to ensure water recess depth)
    const basinTopY = L.plinthHeight + L.columnHeight - 0.01 * S;
    const bowlMesh = markNamedPart(makeMesh('bath_basin_bowl', makeRecessedPanel(L.basinRadius * 2, L.basinHeight, L.basinRadius * 2, 0.04 * S, L.basinDepth, 0.02 * S, { upAxis: '+y' }), matStone));
    bowlMesh.position.set(0, basinTopY + L.basinHeight * 0.5, 0);
    animGroup.add(bowlMesh);

    // F. Standalone Water Plane (Avoids coplanar fighting, level adjusted by waterFillRatio)
    const waterOffsetLevel = L.basinDepth * (waterFillRatio - 0.5); // centered inside the recess
    const waterH = 0.004 * S;
    const waterRadius = L.basinRadius - 0.045 * S;
    const waterGeo = makeRoundedBox(waterRadius * 2, waterH, waterRadius * 2, 0.005 * S, 1, 2.5);
    const waterMesh = markNamedPart(makeMesh('bath_water_plane', waterGeo, matWater));
    // Placed exactly inside the recess, slightly shifted vertically based on parameters
    waterMesh.position.set(0, basinTopY + L.basinHeight * 0.5 + waterOffsetLevel, 0);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    // G. Bioluminescent Magic Crystals (Spawns and glows only in nightMode)
    if (nightMode) {
        const crystalGroup = makeOffsetGroup(animGroup, 'bath_magic_crystals');
        const cryGeo = makeLatheProfile([
            [0.001 * S, 0],
            [0.015 * S, 0.02 * S],
            [0.022 * S, 0.06 * S],
            [0.001 * S, 0.10 * S]
        ], 5); // Hexagonal look (Faceted)
        
        const cry1 = makeMesh('bath_crystal_1', cryGeo, matGlow);
        cry1.position.set(-L.basinRadius * 0.45, basinTopY + L.basinHeight * 0.72, -L.basinRadius * 0.45);
        cry1.rotation.set(0.18, 0.12, -0.22);
        
        const cry2 = makeMesh('bath_crystal_2', cryGeo, matGlow);
        cry2.position.set(-L.basinRadius * 0.50, basinTopY + L.basinHeight * 0.70, -L.basinRadius * 0.32);
        cry2.rotation.set(-0.25, 0, 0.15);
        cry2.scale.set(0.7, 0.7, 0.7);

        crystalGroup.add(cry1, cry2);
        cryGeo.dispose();
    }

    // H. Structure: Lily Pad and Blooming Flower (Floating on water)
    if (hasWaterLily) {
        const lilyGroup = makeOffsetGroup(animGroup, 'bath_water_lily');
        lilyGroup.position.set(L.basinRadius * 0.3, basinTopY + L.basinHeight * 0.5 + waterOffsetLevel + 0.002 * S, -L.basinRadius * 0.2);
        
        // Circular flat pad geometry
        const padGeo = makeRoundedBox(0.12 * S, 0.005 * S, 0.12 * S, 0.002 * S, 1, 2.5);
        const padMesh = makeMesh('bath_lily_pad', padGeo, matMoss);
        lilyGroup.add(padMesh);
        padGeo.dispose();

        // 3D Flower Petals (Stylized using layered bloby meshes)
        const flowerGeo = makeSmoothBlob(0.018 * S, { scaleX: 1.2, scaleY: 0.8, scaleZ: 1.2, amp: 0.002 });
        const flowerMesh = makeMesh('bath_lily_flower', flowerGeo, matGlow);
        flowerMesh.position.set(0, 0.01 * S, 0);
        lilyGroup.add(flowerMesh);
        flowerGeo.dispose();
    }

    // I. Structure: Little Songbird perched on the edge
    if (hasLittleBird) {
        const birdGroup = makeOffsetGroup(animGroup, 'bath_song_bird');
        // Perched nicely on the front-right rim of the basin
        birdGroup.position.set(L.basinRadius * 0.82, basinTopY + L.basinHeight - 0.01 * S, L.basinRadius * 0.25);
        birdGroup.rotation.y = -Math.PI * 0.35; // Looking back slightly into the basin

        // Chibi Bird Body
        const bodyGeo = makeSmoothBlob(0.034 * S, { scaleX: 1.1, scaleY: 0.9, scaleZ: 1.35, amp: 0.003, freq: 2 });
        const bodyMesh = makeMesh('bath_bird_body', bodyGeo, matBird);
        birdGroup.add(bodyMesh);
        bodyGeo.dispose();

        // Chibi Bird Head
        const headGeo = makeSmoothBlob(0.024 * S, { scaleX: 1.0, scaleY: 1.0, scaleZ: 1.0 });
        const headMesh = makeMesh('bath_bird_head', headGeo, matBird);
        headMesh.position.set(0, 0.028 * S, 0.022 * S);
        birdGroup.add(headMesh);
        headGeo.dispose();

        // Little Beak (Tapered cone)
        const beakGeo = makeLatheProfile([
            [0.006 * S, 0],
            [0.008 * S, 0.003 * S],
            [0, 0.016 * S]
        ], 6);
        const beakMesh = makeMesh('bath_bird_beak', beakGeo, matBeak);
        beakMesh.position.set(0, 0.028 * S, 0.045 * S);
        beakMesh.rotation.x = Math.PI * 0.45;
        birdGroup.add(beakMesh);
        beakGeo.dispose();

        // Little Tail (D_trim profile equivalent via thin beveled box)
        const tailGeo = makeRoundedBox(0.015 * S, 0.004 * S, 0.038 * S, 0.001 * S, 1, 2.5);
        const tailMesh = makeMesh('bath_bird_tail', tailGeo, matBird);
        tailMesh.position.set(0, 0.005 * S, -0.044 * S);
        tailMesh.rotation.x = -Math.PI * 0.08;
        birdGroup.add(tailMesh);
        tailGeo.dispose();
    }

    // 6. Sockets & Colliders
    addSocket('basin_center', animGroup, [0, basinTopY + L.basinHeight, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('base_socket_left', animGroup, [-L.plinthRadius * 0.6, L.plinthHeight, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    
    // Main Solid Base Collider & Basin Bowl Collider
    addAutoCollider(animGroup, { name: 'col_bath_base', type: 'cylinder', parentNode: plinthMesh, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_bath_bowl', type: 'box', parentNode: bowlMesh, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}