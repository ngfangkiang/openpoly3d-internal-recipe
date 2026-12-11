// Asset: phoenix_feather_quill | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (Loot Barangan Pengumpul / Alatan Menulis Sihir)
// Kualiti: Studio Standard / Vinyl Chibi / 60-30-10 Color Ratio

export const meta = {
    id: 'phoenix_feather_quill',
    name: 'Phoenix Feather Quill',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'usable_tool', 'quest_item'],
    sceneTags: ['quill', 'feather', 'phoenix', 'ink', 'scribe', 'magic', 'loot', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        featherColor: { type: 'color', group: 'style', default: '' },
        featherSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 },
        hasInkwellBase: { type: 'boolean', group: 'structure', default: true },
        nightGlow: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Scribe Quill', values: { rarity: 'epic', featherColor: '', featherSpread: 1.0, hasInkwellBase: true, nightGlow: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Quill', values: { rarity: 'rare', featherColor: '', featherSpread: 0.80, hasInkwellBase: false, nightGlow: false, scale: 0.85 } },
        grand_max: { label: 'Archmage Firebird Quill', values: { rarity: 'legendary', featherColor: '', featherSpread: 1.30, hasInkwellBase: true, nightGlow: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Solar Nib', values: { rarity: 'epic', featherColor: '#FF9E2C', featherSpread: 1.10, hasInkwellBase: true, nightGlow: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Flame Nib', values: { rarity: 'legendary', featherColor: '#FF3B6B', featherSpread: 1.20, hasInkwellBase: false, nightGlow: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'phoenix_wings_wearable', 'ancient_tome_lore'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFeatherGeo, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const featherColor = typeof options.featherColor === 'string' ? options.featherColor.trim() : '';
    const featherSpread = clamp(options.featherSpread, 0.8, 1.3, 1.0);
    const hasInkwellBase = options.hasInkwellBase !== undefined ? Boolean(options.hasInkwellBase) : true;
    const nightGlow = Boolean(options.nightGlow);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ rarity, featherColor, featherSpread, hasInkwellBase, nightGlow, scale: S });

    const PALETTES = {
        rare: { core: '#FF9E2C', nib: '#A371F7', base: '#3A414A', ink: '#2F81F7' },
        epic: { core: '#FF3B6B', nib: '#D4A24C', base: '#2E333B', ink: '#A371F7' },
        legendary: { core: '#FF1A00', nib: '#E6B84C', base: '#1A1D24', ink: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(featherColor, pal.core);

    const L = strictLayout({
        S,
        baseH: 0.08 * S,
        rBase: 0.075 * S,
        nibLen: 0.12 * S,
        featherL: 0.36 * S,
        featherW: 0.09 * S * featherSpread,
        totalH: 0.52 * S
    });

    // PBR Roughness & Emissive configuration
    const matFeather = makeMat('mat_feather_plumage', 'organic_skin', {
        color: coreHex, roughness: 0.54, metalness: 0.05,
        emissive: coreHex, emissiveIntensity: nightGlow ? 1.20 : 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.25, nightEmissive: coreHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    const matStem = makeMat('mat_feather_stem', 'wood_natural', { color: pal.nib, roughness: 0.34, metalness: 0.52 });
    const matInkwell = makeMat('mat_inkwell_base', 'glass_clear', { color: pal.base, roughness: 0.18, metalness: 0.15 });
    const matGoldHardware = makeMat('mat_feather_hardware', 'metal_hardware', { color: pal.nib, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matInkLiquid = makeMat('mat_ink_liquid', 'emissive_core', {
        color: pal.ink, roughness: 0.08, metalness: 0.10,
        emissive: pal.ink, emissiveIntensity: nightGlow ? 1.10 : 0.30,
        dayEmissive: pal.ink, dayEmissiveIntensity: 0.30, nightEmissive: pal.ink, nightEmissiveIntensity: 1.10
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.featherColor, p.core);
        if (matByName.mat_feather_plumage) {
            matByName.mat_feather_plumage.color.set(g);
            setDayEmissive(matByName.mat_feather_plumage, g, 0.25);
            setNightEmissive(matByName.mat_feather_plumage, g, 1.20);
        }
        if (matByName.mat_feather_stem) matByName.mat_feather_stem.color.set(p.nib);
        if (matByName.mat_feather_hardware) matByName.mat_feather_hardware.color.set(p.nib);
        if (matByName.mat_ink_liquid) matByName.mat_ink_liquid.color.set(p.ink);
    });

    // 1. Inkwell Base & Liquid Ink
    let startY = 0.0;
    if (hasInkwellBase) {
        // Watertight glass inkwell
        const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBase * 0.9, 0], [L.rBase, L.baseH * 0.35],
            [L.rBase * 0.64, L.baseH * 0.85], [L.rBase * 0.38, L.baseH],
            [L.rBase * 0.22, L.baseH], [L.rBase * 0.22, L.baseH * 0.82],
            [0, L.baseH * 0.82]
        ], 16));
        animGroup.add(markNamedPart(makeMesh('inkwell_base_glass', baseGeo, matInkwell)));
        baseGeo.dispose();

        // Opaque metallic ink level
        const inkGeo = makeLatheProfile([
            [0, 0.008 * S], [L.rBase * 0.82, 0.008 * S], [L.rBase * 0.94, L.baseH * 0.32],
            [L.rBase * 0.72, L.baseH * 0.60], [0, L.baseH * 0.60]
        ], 14);
        animGroup.add(makeMesh('inkwell_ink_liquid', inkGeo, matInkLiquid, false));
        inkGeo.dispose();

        // Metal top plate & neck ring
        const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBase * 0.21, L.baseH - 0.006 * S], [L.rBase * 0.44, L.baseH],
            [L.rBase * 0.44, L.baseH + 0.008 * S], [L.rBase * 0.21, L.baseH + 0.008 * S]
        ], 12));
        animGroup.add(makeMesh('inkwell_top_rim', plateGeo, matGoldHardware));
        plateGeo.dispose();

        startY = L.baseH + 0.004 * S;
    }

    // 2. The Pen / Quill Core Assembly
    const quillGroup = K.makeGroup('quill_nib_and_shaft');
    quillGroup.position.set(0, startY, 0);
    // Dynamic tilt matching standard loose inkwell storage angle (~14 degrees)
    if (hasInkwellBase) {
        quillGroup.rotation.set(0.24, 0.0, -0.15);
    }
    animGroup.add(quillGroup);

    // Fine Metal Scribe Nib
    const nibGeo = makeLatheProfile([
        [0, 0], [0.005 * S, 0.012 * S], [0.012 * S, L.nibLen * 0.62],
        [0.012 * S, L.nibLen], [0.008 * S, L.nibLen], [0, 0.04 * S]
    ], 10);
    quillGroup.add(markNamedPart(makeMesh('quill_metallic_nib', nibGeo, matGoldHardware)));
    nibGeo.dispose();

    // Stem / Shaft linking Nib to Plumage (makeTaperedTube)
    const shaftPts = [];
    const shaftSteps = 10;
    for (let i = 0; i <= shaftSteps; i++) {
        const u = i / shaftSteps;
        const cy = L.nibLen * 0.78 + u * L.featherL;
        // Swept arch curve matching aerodynamic vinyl standard
        const cz = Math.sin(u * Math.PI) * 0.038 * S;
        const cx = u * 0.012 * S;
        shaftPts.push([cx, cy, cz]);
    }
    const stemGeo = makeTaperedTube(shaftPts, [0.009 * S, 0.004 * S], shaftSteps, 8, { profile: 'round' });
    quillGroup.add(makeMesh('quill_feather_stem', stemGeo, matStem));
    stemGeo.dispose();

    // 3. Phoenix Feather Plumage (Utilizing makeFeatherGeo with custom plumes)
    const featherGeo = makeFeatherGeo(L.featherL, L.featherW, 0.006 * S, {
        segL: 12,
        ringPts: 8,
        droop: 0.036 * S,
        curveX: 0.018 * S,
        side: 'l',
        asymmetry: 0.18,
        tipSharpness: 0.75,
        style: 'plume_phoenix'
    });
    const featherMesh = makeMesh('quill_main_plume', featherGeo, matFeather);
    // Align plume base securely with the stem origin
    featherMesh.position.set(0, L.nibLen * 0.88, 0);
    featherMesh.rotation.set(0, 0, 0.05); // Elegant slight tilt
    quillGroup.add(featherMesh);

    // Accent Ribbon / Golden Filigree wrap around quill stem base
    const ribGeo = K.wrapRibbonOnSurface(
        (y) => 0.012 * S + (0.004 * S * (y - L.nibLen)),
        L.nibLen,
        L.nibLen + 0.065 * S,
        { turns: 2.5, thickness: 0.002 * S, width: 0.008 * S, embed: -0.002 * S }
    );
    quillGroup.add(makeMesh('quill_gold_filigree_wrap', ribGeo, matGoldHardware));
    ribGeo.dispose();

    // Glowing Ember Particles (representing magical phoenix embers floating off the quill)
    const emberGeo = new THREE.BoxGeometry(0.010 * S, 0.010 * S, 0.010 * S);
    for (let i = 0; i < 4; i++) {
        const u = (i + 1) / 5;
        const emb = makeMesh(`quill_magic_ember_${i + 1}`, emberGeo, matFeather, false);
        // Positioned alongside the trailing edge of feather
        emb.position.set(
            (0.04 + Math.sin(u * Math.PI) * 0.06) * S,
            L.nibLen + L.featherL * u,
            (0.01 - u * 0.04) * S
        );
        emb.rotation.set(0.2 * i, 0.4 * i, 0.15 * i);
        emb.userData.allowFloat = true; // Guardrail-safe float enabled
        quillGroup.add(emb);
    }
    emberGeo.dispose();

    // Interactive Sockets & Colliders
    addSocket('pickup_center', animGroup, [0, L.totalH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_quill_pickup', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}