// Asset: fractured_stone_aqueduct | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'fractured_stone_aqueduct',
    name: 'Fractured Stone Aqueduct',
    pack: 'medieval_kingdom',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'bridge_span'],
    sceneTags: ['bridge', 'stone', 'aqueduct', 'ruins', 'fractured', 'modular', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ancient_moss', options: ['ancient_moss', 'dark_ruin', 'desert_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.4, step: 0.2 },
        fractureIntensity: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasWaterFlow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Ancient Mossy Aqueduct', values: { colorway: 'ancient_moss', accentColor: '', archHeight: 2.8, fractureIntensity: 3, hasWaterFlow: true, nightMode: false } },
        compact_min: { label: 'Low Compact Aqueduct', values: { colorway: 'ancient_moss', accentColor: '', archHeight: 2.2, fractureIntensity: 1, hasWaterFlow: false, nightMode: false } },
        grand_max: { label: 'Grand Fractured Span', values: { colorway: 'dark_ruin', accentColor: '', archHeight: 3.4, fractureIntensity: 5, hasWaterFlow: true, nightMode: false } },
        night_or_state: { label: 'Glowing Mystic Ruin', values: { colorway: 'dark_ruin', accentColor: '#00E5FF', archHeight: 2.8, fractureIntensity: 4, hasWaterFlow: true, nightMode: true } },
        alt_silhouette: { label: 'Arid Desert Channel', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', archHeight: 3.0, fractureIntensity: 2, hasWaterFlow: false, nightMode: false } }
    },
    relatedAssets: ['golden_patrol_cruiser', 'golden_dungeon_arch_wall', 'golden_medieval_tavern', 'golden_spider_mech'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ancient_moss', 'dark_ruin', 'desert_sand'], 'ancient_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 2.2, 3.4, 2.8);
    const fractureIntensity = clampInt(options.fractureIntensity, 1, 5, 3);
    const hasWaterFlow = options.hasWaterFlow !== undefined ? Boolean(options.hasWaterFlow) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, fractureIntensity, hasWaterFlow, nightMode });

    const PALETTES = {
        ancient_moss: { stone: '#5A5E66', moss: '#2E6F40', water: '#3B8C5A', metal: '#B8C4D0', glow: '#FF9E2C' },
        dark_ruin: { stone: '#3A414A', moss: '#2B3B30', water: '#2F6FD6', metal: '#525964', glow: '#00E5FF' },
        desert_sand: { stone: '#E2C285', moss: '#9C6B3F', water: '#8FD3F4', metal: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.ancient_moss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        bridgeW: 4.8,
        channelW: 2.8,
        aqueductH: 4.2,
        columnW: 1.4,
        archH: archHeight,
        waterDepth: 0.12
    });

    const matStone = makeMat('mat_aq_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02 });
    const matMoss = makeMat('mat_aq_moss', 'stone_mineral', { color: pal.moss, roughness: 0.92, metalness: 0.01 });
    const matWater = makeMat('mat_aq_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.80 : 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.05, nightEmissive: glowHex, nightEmissiveIntensity: 0.80, nightUseAccent: true
    });
    const matTrim = makeMat('mat_aq_trim', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.03 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ancient_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_aq_stone) matByName.mat_aq_stone.color.set(p.stone);
        if (matByName.mat_aq_moss) matByName.mat_aq_moss.color.set(p.moss);
        if (matByName.mat_aq_trim) matByName.mat_aq_trim.color.set(p.stone);
        if (matByName.mat_aq_water) {
            matByName.mat_aq_water.color.set(p.water);
            setDayEmissive(matByName.mat_aq_water, g, 0.05);
            setNightEmissive(matByName.mat_aq_water, g, 0.80);
        }
    });

    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox((L.bridgeW - L.channelW) * 0.5, 1.1, L.snap, 0.02, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }));
    const baseBedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.channelW, 0.35, L.snap, 0.02, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }));
    const waterGeo = makeRoundedBox(L.channelW - 0.06, L.waterDepth, L.snap, 0.01, { segments: 1, smoothness: 2.2, flatAxes: ['z'] });

    const topOffsetGroup = markNamedPart(new THREE.Group());
    topOffsetGroup.position.set(0, L.aqueductH, 0);
    animGroup.add(topOffsetGroup);

    const bed = makeMesh('aqueduct_channel_bed', baseBedGeo, matStone);
    bed.position.set(0, 0.175, 0);
    topOffsetGroup.add(bed);

    if (hasWaterFlow) {
        const water = makeMesh('aqueduct_water_stream', waterGeo, matWater);
        water.position.set(0, 0.35 + L.waterDepth * 0.5, 0);
        topOffsetGroup.add(water);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'left' : 'right';
        const wallX = sgn * (L.channelW * 0.5 + (L.bridgeW - L.channelW) * 0.25);
        const wall = makeMesh(`aqueduct_side_wall_${tag}`, sideWallGeo, matStone);
        wall.position.set(wallX, 0.55, 0);
        topOffsetGroup.add(wall);

        for (let i = 0; i < 4; i++) {
            const rz = -L.snap * 0.4 + i * (L.snap * 0.26) + (Math.sin(i + sgn) * 0.05);
            const mossCap = makeMesh(`aqueduct_moss_patch_${tag}_${i}`, makeRoundedBox(0.8, 0.08, 0.9, 0.03, 1, 2.5), matMoss);
            mossCap.position.set(wallX + sgn * 0.02, 1.1 + 0.04, rz);
            mossCap.rotation.set(0, Math.sin(i) * 0.1, Math.cos(i) * 0.05);
            topOffsetGroup.add(mossCap);
        }
    }

    const columnGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.columnW, L.aqueductH - L.archH, L.columnW, 0.03, 1, 2.4));
    for (const sgnZ of [-1, 1]) {
        const tagZ = sgnZ > 0 ? 'front' : 'rear';
        const colZ = sgnZ * (L.snap * 0.5 - L.columnW * 0.5);
        const col = makeMesh(`aqueduct_pylon_column_${tagZ}`, columnGeo, matStone);
        col.position.set(0, (L.aqueductH - L.archH) * 0.5, colZ);
        animGroup.add(col);

        const trimCap = makeMesh(`aqueduct_pylon_trim_${tagZ}`, makeRoundedBox(L.columnW + 0.16, 0.25, L.columnW + 0.16, 0.02, 1, 2.5), matTrim);
        trimCap.position.set(0, L.aqueductH - L.archH - 0.125, colZ);
        animGroup.add(trimCap);
    }

    const archSpans = 3;
    const archSegmentW = L.columnW + 0.2;
    const archBlockGeo = makeRoundedBox(archSegmentW, 0.35, (L.snap - L.columnW) / archSpans, 0.02, 1, 2.2);

    for (let i = 0; i < archSpans; i++) {
        const ratio = i / (archSpans - 1);
        const az = -L.snap * 0.5 + L.columnW * 0.5 + ratio * (L.snap - L.columnW);
        const block = makeMesh(`aqueduct_arch_span_${i + 1}`, archBlockGeo, matTrim);
        const heightMultiplier = Math.sin(ratio * Math.PI) * L.archH * 0.75;
        block.position.set(0, L.aqueductH - L.archH + heightMultiplier, az);
        block.rotation.x = (ratio - 0.5) * -0.25;
        animGroup.add(block);
    }

    if (fractureIntensity > 0) {
        for (let f = 0; f < fractureIntensity; f++) {
            const fX = (Math.sin(f * 12.3) > 0 ? 1 : -1) * (L.channelW * 0.5 + 0.4);
            const fZ = -L.snap * 0.35 + f * (L.snap * 0.16) + Math.cos(f * 5.4) * 0.15;
            const fY = L.aqueductH + 0.4 + Math.sin(f * 2.1) * 0.3;

            const fractureRock = makeMesh(`fractured_stone_debris_${f + 1}`, makeRoundedBox(0.38, 0.42, 0.38, 0.04, 1, 2.0), matStone);
            fractureRock.position.set(fX, fY, fZ);
            fractureRock.rotation.set(f * 0.4, f * 0.2, f * 0.5);
            animGroup.add(fractureRock);
        }
    }

    sideWallGeo.dispose(); baseBedGeo.dispose(); waterGeo.dispose(); columnGeo.dispose(); archBlockGeo.dispose();

    addSocket('entry_port', animGroup, [0, L.aqueductH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.aqueductH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addAutoCollider(animGroup, { name: 'col_aqueduct_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}