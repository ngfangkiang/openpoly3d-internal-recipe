// Asset: upholstery_tack_hammer | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Description: Stylized, professional Upholstery Tack Hammer with a double-ended magnetized head and ergonomic wood handle.

export const meta = {
    id: 'upholstery_tack_hammer',
    name: 'Upholstery Tack Hammer',
    pack: 'crafting_resource',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'equippable_tool'],
    sceneTags: ['tool', 'hammer', 'tack', 'upholstery', 'crafting', 'hardware', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'uncommon', options: ['common', 'uncommon', 'rare'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleLength: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.42, step: 0.04 },
        headWidth: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        hasLeatherGrip: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Tack Hammer', values: { rarity: 'uncommon', accentColor: '', handleLength: 0.32, headWidth: 0.16, hasLeatherGrip: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Precision Miniature Hammer', values: { rarity: 'common', accentColor: '', handleLength: 0.24, headWidth: 0.12, hasLeatherGrip: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Professional Mallet', values: { rarity: 'rare', accentColor: '', handleLength: 0.42, headWidth: 0.22, hasLeatherGrip: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Aetheric Glow Hammer', values: { rarity: 'rare', accentColor: '#00E5FF', handleLength: 0.34, headWidth: 0.18, hasLeatherGrip: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Barewood Striker', values: { rarity: 'common', accentColor: '#FF9E2C', handleLength: 0.30, headWidth: 0.15, hasLeatherGrip: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'golden_aegis_greatsword', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'uncommon', 'rare'], 'uncommon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleLength = clamp(options.handleLength, 0.24, 0.42, 0.32);
    const headWidth = clamp(options.headWidth, 0.12, 0.22, 0.16);
    const hasLeatherGrip = options.hasLeatherGrip !== undefined ? Boolean(options.hasLeatherGrip) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, handleLength, headWidth, hasLeatherGrip, nightMode, scale: S });

    const PALETTES = {
        common: { steel: '#525964', wood: '#9C6B3F', leather: '#5A3A22', trim: '#3A414A' },
        uncommon: { steel: '#B8C4D0', wood: '#6E4726', leather: '#4A2F1B', trim: '#D4A24C' },
        rare: { steel: '#EEF5FB', wood: '#3A281E', leather: '#2E1F14', trim: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.uncommon;
    const glowHex = resolveHex(accentColor, pal.trim);

    const L = strictLayout({
        S,
        handleLen: handleLength * S,
        headW: headWidth * S,
        gripR: 0.024 * S,
        handleTopR: 0.016 * S,
        headThick: 0.032 * S
    });

    // PBR Roughness Spread Ladder
    const matSteel = makeMat('mat_hammer_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });
    const matWood = makeMat('mat_hammer_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood' });
    const matLeather = makeMat('mat_hammer_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.02, microKind: 'leather' });
    const matTrim = makeMat('mat_hammer_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_hammer_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.uncommon;
        const g = rHex(applied.accentColor, p.trim);
        if (matByName.mat_hammer_steel) matByName.mat_hammer_steel.color.set(p.steel);
        if (matByName.mat_hammer_wood) matByName.mat_hammer_wood.color.set(p.wood);
        if (matByName.mat_hammer_leather) matByName.mat_hammer_leather.color.set(p.leather);
        if (matByName.mat_hammer_trim) matByName.mat_hammer_trim.color.set(p.trim);
        if (matByName.mat_hammer_glow) {
            matByName.mat_hammer_glow.color.set(g);
            setDayEmissive(matByName.mat_hammer_glow, g, 0.30);
            setNightEmissive(matByName.mat_hammer_glow, g, 1.50);
        }
    });

    // Handle (Haft)
    const shaftPts = [];
    const segments = 12;
    for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const y = t * L.handleLen;
        const r = L.gripR + (L.handleTopR - L.gripR) * Math.sin(t * Math.PI * 0.5);
        shaftPts.push([0, y, 0]);
    }
    const handleGeo = makeTaperedTube(shaftPts.map(p => new THREE.Vector3(...p)), L.gripR, 12, 8, { profile: 'round' });
    const handleMesh = markNamedPart(makeMesh('hammer_handle', handleGeo, matWood));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    // Leather Grip wrap if enabled
    if (hasLeatherGrip) {
        const gripPts = [];
        const gripLen = L.handleLen * 0.42;
        const gripSegments = 8;
        for (let i = 0; i <= gripSegments; i++) {
            const t = i / gripSegments;
            const y = t * gripLen;
            gripPts.push([0, y, 0]);
        }
        const gripGeo = makeTaperedTube(gripPts.map(p => new THREE.Vector3(...p)), L.gripR * 1.08, 8, 8, { profile: 'round' });
        const gripMesh = makeMesh('hammer_grip', gripGeo, matLeather);
        gripMesh.position.set(0, 0.01 * S, 0);
        animGroup.add(gripMesh);
        gripGeo.dispose();

        // Grip Trim Accent Ring
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.gripR * 1.04, 0], [L.gripR * 1.18, 0.004 * S], [L.gripR * 1.18, 0.012 * S], [L.gripR * 1.04, 0.016 * S]
        ], 12));
        const ringMesh = makeMesh('hammer_grip_trim', ringGeo, matTrim);
        ringMesh.position.set(0, gripLen + 0.012 * S, 0);
        animGroup.add(ringMesh);
        ringGeo.dispose();
    }

    // Steel Head Top Socket Anchor
    const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleTopR * 2.8, 0.04 * S, L.handleTopR * 2.8, 0.008 * S, 2, 2.5));
    const socketMesh = makeMesh('hammer_socket', socketGeo, matSteel);
    socketMesh.position.set(0, L.handleLen - 0.012 * S, 0);
    animGroup.add(socketMesh);
    socketGeo.dispose();

    // Main Hammer Head
    const hw = L.headW * 0.5;
    const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThick * 1.1, L.headThick * 1.1, L.headW, 0.008 * S, 3, 2.3));
    const headMesh = markNamedPart(makeMesh('hammer_head_core', headGeo, matSteel));
    headMesh.position.set(0, L.handleLen + 0.016 * S, 0);
    animGroup.add(headMesh);
    headGeo.dispose();

    // Slender Magnetic Striking Nose (+Z Face)
    const noseGeo = makeLatheProfile([
        [0, 0], [L.headThick * 0.42, 0], [L.headThick * 0.38, hw * 0.35],
        [L.headThick * 0.24, hw * 0.82], [L.headThick * 0.20, hw], [0, hw]
    ], 14);
    const noseMesh = makeMesh('hammer_nose_cylinder', noseGeo, matSteel);
    noseMesh.position.set(0, L.handleLen + 0.016 * S, 0);
    noseMesh.rotation.x = Math.PI * 0.5; // Rotate to face +Z
    animGroup.add(noseMesh);
    noseGeo.dispose();

    // Secondary Trim rings on Striking Face
    const noseTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.headThick * 0.20, hw - 0.016 * S], [L.headThick * 0.25, hw - 0.01 * S],
        [L.headThick * 0.25, hw], [L.headThick * 0.20, hw]
    ], 12));
    const noseTrim = makeMesh('hammer_nose_trim', noseTrimGeo, matTrim);
    noseTrim.position.set(0, L.handleLen + 0.016 * S, 0);
    noseTrim.rotation.x = Math.PI * 0.5;
    animGroup.add(noseTrim);
    noseTrimGeo.dispose();

    // Tapered Clasp Slotted Back Tail (-Z Face)
    const tailGeo = makeLatheProfile([
        [0, 0], [L.headThick * 0.42, 0], [L.headThick * 0.35, -hw * 0.42],
        [L.headThick * 0.18, -hw * 0.90], [L.headThick * 0.12, -hw], [0, -hw]
    ], 14);
    const tailMesh = makeMesh('hammer_tail_clasp', tailGeo, matSteel);
    tailMesh.position.set(0, L.handleLen + 0.016 * S, 0);
    tailMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(tailMesh);
    tailGeo.dispose();

    // Emissive Crystal / Eye Indicator on both sides (X Axis)
    const gemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.headThick * 0.52], [L.headThick * 0.32, L.headThick * 0.52], [0, L.headThick * 0.62]
    ], 8));
    for (const sx of [-1, 1]) {
        const gem = makeMesh(`hammer_core_gem_${sx > 0 ? 'r' : 'l'}`, gemGeo, matGlow);
        gem.position.set(0, L.handleLen + 0.016 * S, 0);
        gem.rotation.y = sx * Math.PI * 0.5;
        animGroup.add(gem);
    }
    gemGeo.dispose();

    // Colliders and Sockets Setup
    addSocket('grip_point', animGroup, [0, L.handleLen * 0.35, 0], [0, 0, 0], { provides: 'handheld_tool' });
    addSocket('striker_vfx', animGroup, [0, L.handleLen + 0.016 * S, hw + 0.008 * S], [0, 0, 0], { accepts: ['vfx_clink', 'vfx_spark'] });
    addAutoCollider(animGroup, { name: 'col_hammer_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}