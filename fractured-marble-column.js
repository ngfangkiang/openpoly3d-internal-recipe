// Asset: fractured_marble_column | Pack: greco_roman | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'fractured_marble_column',
    name: 'Fractured Marble Column',
    pack: 'greco_roman',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['destructible_debris', 'stone_mineral', 'architecture'],
    sceneTags: ['column', 'pillar', 'ruin', 'greco_roman', 'fractured', 'marble', 'temple'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'white_gold', options: ['white_gold', 'ancient_gray', 'ruined_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        damageSeverity: { type: 'number', group: 'structure', default: 0.65, min: 0.1, max: 1.0, step: 0.05 },
        flutingStyle: { type: 'select', group: 'structure', default: 'classic_fluted', options: ['classic_fluted', 'smooth_doric'] },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ruined White Gold Pillar', values: { colorway: 'white_gold', accentColor: '', damageSeverity: 0.65, flutingStyle: 'classic_fluted', scale: 1.0 } },
        compact_min: { label: 'Lightly Cracked Column', values: { colorway: 'ancient_gray', accentColor: '', damageSeverity: 0.20, flutingStyle: 'classic_fluted', scale: 0.85 } },
        grand_max: { label: 'Shattered Colossus Column', values: { colorway: 'white_gold', accentColor: '', damageSeverity: 0.95, flutingStyle: 'classic_fluted', scale: 1.15 } },
        night_or_state: { label: 'Glowing Jade Monument', values: { colorway: 'ruined_jade', accentColor: '#00E5FF', damageSeverity: 0.50, flutingStyle: 'smooth_doric', scale: 1.0 } },
        alt_silhouette: { label: 'Doric Temple Shaft', values: { colorway: 'ancient_gray', accentColor: '', damageSeverity: 0.40, flutingStyle: 'smooth_doric', scale: 1.0 } }
    },
    relatedAssets: ['golden_solar_obelisk', 'ancient_ruined_arch', 'temple_stone_pedestal', 'fallen_debris_scatter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeFaceted, makeImplicitBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['white_gold', 'ancient_gray', 'ruined_jade'], 'white_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const damageSeverity = clamp(options.damageSeverity, 0.1, 1.0, 0.65);
    const flutingStyle = pick(options.flutingStyle, ['classic_fluted', 'smooth_doric'], 'classic_fluted');
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, damageSeverity, flutingStyle, scale: S });

    const PALETTES = {
        white_gold: { marble: '#EEECDF', vein: '#8C8570', trim: '#D4A24C', glow: '#FF9E2C' },
        ancient_gray: { marble: '#9E9E9E', vein: '#5E5E5E', trim: '#6B7280', glow: '#00E5FF' },
        ruined_jade: { marble: '#2F4F4F', vein: '#1F3F3F', trim: '#8FD3F4', glow: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.white_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.8 * S,
        baseH: 0.45 * S,
        shaftR: 0.55 * S,
        shaftH: 5.6 * S * (1.0 - damageSeverity * 0.35), // shaft gets shorter if highly fractured
        capitalW: 1.6 * S,
        capitalH: 0.48 * S
    });

    // PBR Roughness Ladder
    const matMarble = makeMat('mat_column_marble', 'stone_mineral', { color: pal.marble, roughness: 0.42, metalness: 0.05 });
    const matVein = makeMat('mat_column_veins', 'stone_mineral', { color: pal.vein, roughness: 0.55, metalness: 0.03 });
    const matTrim = makeMat('mat_column_trim', 'metal_hardware', { color: pal.trim, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92 });
    const matCore = makeMat('mat_column_core', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: colorway === 'ruined_jade' ? 1.4 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.1, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.white_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_column_marble) matByName.mat_column_marble.color.set(p.marble);
        if (matByName.mat_column_veins) matByName.mat_column_veins.color.set(p.vein);
        if (matByName.mat_column_trim) matByName.mat_column_trim.color.set(p.trim);
        if (matByName.mat_column_core) {
            matByName.mat_column_core.color.set(g);
            setDayEmissive(matByName.mat_column_core, g, 0.1);
            setNightEmissive(matByName.mat_column_core, g, 1.5);
        }
    });

    // --- 1. Plinth / Base Section ---
    const plinthGeo = makeRoundedBox(L.baseW, L.baseH, L.baseW, 0.08 * S, 2, 2.5);
    const plinth = markNamedPart(makeMesh('column_plinth_base', plinthGeo, matMarble));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    // Decorative molding ring on top of base plinth
    const ring1Geo = makeRoundedBox(L.baseW * 0.88, 0.18 * S, L.baseW * 0.88, 0.06 * S, 1, 2.5);
    const ring1 = makeMesh('column_base_ring', ring1Geo, matTrim);
    ring1.position.set(0, L.baseH + 0.09 * S - 0.01 * S, 0);
    animGroup.add(ring1);

    // --- 2. Shaft / Column Body Section (with Fluting & Eroded Fractures) ---
    const shaftBaseY = L.baseH + 0.18 * S - 0.02 * S;
    const shaftGroup = K.makeGroup('column_shaft_assembly');
    shaftGroup.position.set(0, shaftBaseY, 0);
    animGroup.add(shaftGroup);

    // Generate column shaft mesh
    let shaftGeo;
    if (flutingStyle === 'classic_fluted') {
        // Construct fluted shaft using layered cylinders/box segments to create realistic grooves
        const shaftBaseGeo = makeRoundedBox(L.shaftR * 1.8, L.shaftH, L.shaftR * 1.8, 0.12 * S, 2, 2.4, 0.95);
        
        // Carve outer grooves using boolean-like sub shapes or faceted cuts
        shaftGeo = bakeConvexEdgeHighlight(makeFaceted(shaftBaseGeo));
    } else {
        // Doric style: smooth tapered column
        shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftR * 1.8, L.shaftH, L.shaftR * 1.8, L.shaftR * 0.45, 2, 2.5, 0.92));
    }

    // Apply chiseled/broken cuts directly at the top of the shaft if damageSeverity is significant
    if (damageSeverity > 0.3) {
        // Use implicit blob subtraction to model an organic fractured end
        const topCutY = L.shaftH * 0.5;
        const fractureBlobGeo = makeImplicitBlob([
            { op: 'add', pos: [0, topCutY, 0], r: L.shaftR * 1.1 },
            { op: 'sub', pos: [L.shaftR * 0.7, topCutY + 0.1 * S, L.shaftR * 0.6], r: L.shaftR * 0.8 },
            { op: 'sub', pos: [-L.shaftR * 0.8, topCutY - 0.05 * S, -L.shaftR * 0.5], r: L.shaftR * 0.75 },
            { op: 'sub', pos: [0, topCutY + 0.3 * S, 0], r: L.shaftR * 1.2 }
        ], { resolution: 14, noiseAmp: 0.06 * S });

        // Merge and clean up
        const finalShaft = markNamedPart(makeMesh('column_main_shaft_ruined', shaftGeo, matMarble));
        finalShaft.position.set(0, L.shaftH * 0.5, 0);
        shaftGroup.add(finalShaft);

        const breakGlow = makeMesh('column_shaft_fracture_glow', fractureBlobGeo, matCore, false);
        breakGlow.position.set(0, 0, 0);
        shaftGroup.add(breakGlow);
        
        fractureBlobGeo.dispose();
    } else {
        // Intact or very minor cracks
        const finalShaft = markNamedPart(makeMesh('column_main_shaft', shaftGeo, matMarble));
        finalShaft.position.set(0, L.shaftH * 0.5, 0);
        shaftGroup.add(finalShaft);
    }
    shaftGeo.dispose();

    // --- 3. Capital / Header Section (Doric / Ionic hybrid) ---
    // Only construct capital/header if the column is NOT completely shattered
    if (damageSeverity < 0.8) {
        const capY = shaftBaseY + L.shaftH - 0.02 * S;
        const capitalGroup = K.makeGroup('column_capital_assembly');
        capitalGroup.position.set(0, capY, 0);
        animGroup.add(capitalGroup);

        const abacusGeo = makeRoundedBox(L.capitalW, L.capitalH * 0.4, L.capitalW, 0.06 * S, 2, 2.5);
        const abacus = markNamedPart(makeMesh('column_capital_abacus', abacusGeo, matMarble));
        abacus.position.set(0, L.capitalH * 0.8, 0);
        capitalGroup.add(abacus);

        const echinusGeo = makeRoundedBox(L.capitalW * 0.82, L.capitalH * 0.6, L.capitalW * 0.82, 0.14 * S, 2, 2.3, 1.25);
        const echinus = makeMesh('column_capital_echinus', echinusGeo, matTrim);
        echinus.position.set(0, L.capitalH * 0.3, 0);
        capitalGroup.add(echinus);

        abacusGeo.dispose(); echinusGeo.dispose();

        // Ionic volute (side scrolls) representation using small rounded cylinders
        const scrollGeo = makeRoundedBox(0.42 * S, 0.42 * S, 0.55 * S, 0.08 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const scroll = makeMesh(`column_volute_scroll_${sx > 0 ? 'l' : 'r'}`, scrollGeo, matTrim);
            scroll.position.set(sx * (L.capitalW * 0.38), L.capitalH * 0.6, 0);
            scroll.rotation.z = Math.PI * 0.5;
            capitalGroup.add(scroll);
        }
        scrollGeo.dispose();
    }

    // --- 4. Scattered Debris / Fallen Column Segments at the Base ---
    if (damageSeverity > 0.4) {
        const debrisGroup = K.makeGroup('column_debris_scatter');
        animGroup.add(debrisGroup);

        const chunkGeo = makeRoundedBox(0.55 * S, 0.45 * S, 0.55 * S, 0.10 * S, 1, 2.5);
        
        // Chunk 1: Fallen piece next to base
        const chunk1 = makeMesh('column_fallen_chunk_1', chunkGeo, matMarble);
        chunk1.position.set(L.baseW * 0.65, L.baseH * 0.3, L.baseW * 0.42);
        chunk1.rotation.set(0.4, 0.15, -0.62);
        debrisGroup.add(chunk1);

        // Chunk 2: Smaller piece of trim
        const chunk2 = makeMesh('column_fallen_chunk_2', chunkGeo, matTrim);
        chunk2.position.set(-L.baseW * 0.72, L.baseH * 0.2, -L.baseW * 0.35);
        chunk2.rotation.set(-0.25, 0.45, 0.15);
        debrisGroup.add(chunk2);

        chunkGeo.dispose();
    }

    // Add Sockets
    addSocket('top_mount', animGroup, [0, shaftBaseY + L.shaftH, 0], [0, 0, 0], { accepts: ['interactive_prop', 'loot_pickup'] });
    addSocket('front_align', animGroup, [0, L.baseH, L.baseW * 0.55], [0, 0, 0], { accepts: ['character_npc'] });

    // Colliders for physics interaction
    addAutoCollider(animGroup, { name: 'col_column_main', type: 'capsule', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}