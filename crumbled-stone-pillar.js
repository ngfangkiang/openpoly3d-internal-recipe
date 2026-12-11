// Asset: crumbled_stone_pillar | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | RigClass: static_diorama

export const meta = {
    id: 'crumbled_stone_pillar',
    name: 'Crumbled Stone Pillar',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['destructible_debris', 'ruin_obstacle'],
    sceneTags: ['pillar', 'ruin', 'stone', 'crumbled', 'obstacle', 'ancient', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ancient_granite', options: ['ancient_granite', 'mossy_ruin', 'desert_shale'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.6, max: 2.8, step: 0.2 },
        crumbleAmount: { type: 'number', group: 'structure', default: 0.5, min: 0.1, max: 0.9, step: 0.1 },
        hasFallenSegment: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ancient Granite Pillar', values: { colorway: 'ancient_granite', accentColor: '', pillarHeight: 2.2, crumbleAmount: 0.5, hasFallenSegment: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Stub Pillar', values: { colorway: 'ancient_granite', accentColor: '', pillarHeight: 1.6, crumbleAmount: 0.8, hasFallenSegment: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Colossal Shattered Column', values: { colorway: 'mossy_ruin', accentColor: '', pillarHeight: 2.8, crumbleAmount: 0.3, hasFallenSegment: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Lit Shaft', values: { colorway: 'ancient_granite', accentColor: '#00E5FF', pillarHeight: 2.2, crumbleAmount: 0.4, hasFallenSegment: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Severely Fractured Base', values: { colorway: 'desert_shale', accentColor: '', pillarHeight: 1.8, crumbleAmount: 0.9, hasFallenSegment: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dungeon_ruin_archway', 'mossy_gravel_patch', 'ancient_stone_obelisk', 'broken_runic_tablet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeImplicitBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ancient_granite', 'mossy_ruin', 'desert_shale'], 'ancient_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 1.6, 2.8, 2.2);
    const crumbleAmount = clamp(options.crumbleAmount, 0.1, 0.9, 0.5);
    const hasFallenSegment = options.hasFallenSegment !== undefined ? Boolean(options.hasFallenSegment) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, crumbleAmount, hasFallenSegment, nightMode, scale: S });

    const PALETTES = {
        ancient_granite: { stone: '#7A828E', core: '#525964', moss: '#56A846', glow: '#00E5FF' },
        mossy_ruin: { stone: '#636A73', core: '#3A414A', moss: '#448F35', glow: '#FF9E2C' },
        desert_shale: { stone: '#D2B48C', core: '#8B7355', moss: '#7A8C56', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.ancient_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 1.2 * S, plinthH: 0.28 * S, plinthD: 1.2 * S,
        colR: 0.38 * S, colH: pillarHeight * S,
        crackedOffset: (0.42 * (1.0 - crumbleAmount)) * S
    });

    // 5-Tier PBR Roughness Ladder (Matte Stone: roughness 0.88)
    const matStone = makeMat('mat_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, aoMode: 'warm', aoBottom: 0.45 });
    const matCrack = makeMat('mat_inner_crack', 'stone_mineral', { color: pal.core, roughness: 0.92, metalness: 0.01 });
    const matMoss = makeMat('mat_moss', 'primary_surface', { color: pal.moss, roughness: 0.90, metalness: 0.01 });
    const matRuneGlow = makeMat('mat_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ancient_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stone) matByName.mat_stone.color.set(p.stone);
        if (matByName.mat_inner_crack) matByName.mat_inner_crack.color.set(p.core);
        if (matByName.mat_moss) matByName.mat_moss.color.set(p.moss);
        if (matByName.mat_rune_glow) {
            matByName.mat_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_rune_glow, g, 0.15);
            setNightEmissive(matByName.mat_rune_glow, g, 1.65);
        }
    });

    // 1. Plinth / Base Pedestal
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45));
    const baseMesh = markNamedPart(makeMesh('pillar_base', baseGeo, matStone));
    baseMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(baseMesh);

    // 2. Pillar Shaft (Standing bottom segment, organically chipped using makeImplicitBlob)
    const shaftBotH = L.colH * (1.1 - crumbleAmount);
    const baseRadius = L.colR;
    const topRadius = L.colR * 0.88;

    const standingPillarGeo = makeImplicitBlob([
        { op: 'add', type: 'muscle_bundle', pos: [0, 0, 0], posB: [0, shaftBotH, 0], r: [baseRadius, topRadius, baseRadius], blend: 0.12 * S },
        // Organic crumbling erosion cuts
        { op: 'sub', type: 'muscle_bundle', pos: [-baseRadius * 0.9, shaftBotH * 0.8, baseRadius * 0.9], r: 0.14 * S, blend: 0.08 * S },
        { op: 'sub', type: 'muscle_bundle', pos: [baseRadius * 0.85, shaftBotH, -baseRadius * 0.6], r: 0.16 * S, blend: 0.08 * S },
        { op: 'sub', type: 'muscle_bundle', pos: [0.1 * S, shaftBotH * 1.05, 0.1 * S], r: 0.15 * S, blend: 0.1 * S }
    ], { resolution: 40, noiseAmp: 0.015 * S, noiseFreq: 3.5 });

    const standingPillar = markNamedPart(makeMesh('standing_pillar', standingPillarGeo, matStone));
    standingPillar.position.set(0, L.plinthH - 0.01 * S, 0);
    animGroup.add(standingPillar);

    // Crack core detailing inside the main jagged erosion
    const coreGeo = makeImplicitBlob([
        { op: 'add', type: 'muscle_bundle', pos: [0, shaftBotH * 0.92, 0], r: baseRadius * 0.72, blend: 0.06 * S }
    ], { resolution: 20, noiseAmp: 0.03 * S, noiseFreq: 5.0 });
    const standingCore = makeMesh('standing_core_damage', coreGeo, matCrack);
    standingCore.position.set(0, L.plinthH - 0.01 * S, 0);
    animGroup.add(standingCore);

    // 3. Fallen Pillar Segment (asymmetric environmental scatter)
    if (hasFallenSegment) {
        const fallenLength = L.colH * crumbleAmount * 0.8;
        const fallenRadius = L.colR * 0.82;
        
        const fallenGeo = makeImplicitBlob([
            { op: 'add', type: 'muscle_bundle', pos: [0, 0, 0], posB: [0, fallenLength, 0], r: fallenRadius, blend: 0.1 * S },
            // End fracture
            { op: 'sub', type: 'muscle_bundle', pos: [0, 0, 0], r: fallenRadius * 0.9, blend: 0.06 * S },
            { op: 'sub', type: 'muscle_bundle', pos: [fallenRadius * 0.8, fallenLength * 0.9, 0], r: 0.12 * S, blend: 0.06 * S }
        ], { resolution: 32, noiseAmp: 0.02 * S, noiseFreq: 4.2 });

        const fallenMesh = markNamedPart(makeMesh('fallen_segment', fallenGeo, matStone));
        // Rotate so it lays tilted on the plinth and spills on the ground
        fallenMesh.position.set(0.48 * S, L.plinthH + fallenRadius * 0.45, 0.42 * S);
        fallenMesh.rotation.set(1.42, 0.38, -0.65);
        animGroup.add(fallenMesh);
    }

    // 4. Overgrowing Vinyl Moss patches (layered clean shapes)
    const mossGeo = makeImplicitBlob([
        { op: 'add', type: 'muscle_bundle', pos: [-L.colR * 0.8, L.plinthH * 1.1, L.colR * 0.6], r: 0.16 * S, blend: 0.1 * S },
        { op: 'add', type: 'muscle_bundle', pos: [L.colR * 0.6, L.plinthH * 1.5, -L.colR * 0.8], r: 0.12 * S, blend: 0.08 * S }
    ], { resolution: 24, noiseAmp: 0.01 * S, noiseFreq: 2.0 });
    const mossPatches = makeMesh('pillar_moss', mossGeo, matMoss);
    animGroup.add(mossPatches);

    // 5. Civilization / Runic Decal Accents (Ancient Celtic/Elven motif)
    const runicMat = makeCanvasDecal('mat_pillar_runes', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: 'transparent', primaryColor: glowHex, accentColor: glowHex, transparentBg: true });
    }, { width: 256, height: 256, roughness: 0.4, metalness: 0.1 });

    const runicDecal = mountSurfaceDecal('pillar_runic_script', standingPillar, runicMat, [0.38 * S, 0.64 * S], {
        face: '+z',
        offsetUV: [0, shaftBotH * 0.38],
        surfaceOffset: 0.008 * S,
        parent: animGroup
    });

    // Emit light from runes in nightMode
    const runeLightGeo = makeRoundedBox(0.12 * S, 0.12 * S, 0.02 * S, 0.01 * S, 1, 2.5);
    const runeLight = makeMesh('rune_emissive_core', runeLightGeo, matRuneGlow, false);
    runeLight.position.set(0, L.plinthH + shaftBotH * 0.38, L.colR - 0.02 * S);
    animGroup.add(runeLight);

    // Sockets and Colliders
    addSocket('prop_scatter_mount', animGroup, [0, L.plinthH + shaftBotH, 0], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_pillar_base', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}