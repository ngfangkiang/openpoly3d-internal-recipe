// Asset: alchemical_cauldron | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'alchemical_cauldron',
    name: 'Alchemical Cauldron',
    pack: 'dungeon_pack',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['crafting_outdoor_station', 'container_liquid'],
    sceneTags: ['cauldron', 'alchemy', 'dungeon', 'prop', 'magic', 'witchcraft', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dark_iron_toxic', options: ['dark_iron_toxic', 'worn_bronze_crimson', 'royal_gilded_cyan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bubbleDensity: { type: 'number', group: 'structure', default: 0.50, min: 0.0, max: 1.0, step: 0.25 },
        hasBubblingVfx: { type: 'boolean', group: 'structure', default: true },
        boilingState: { type: 'number', group: 'state', default: 0.50, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Witch Toxic Cauldron', values: { colorway: 'dark_iron_toxic', accentColor: '', bubbleDensity: 0.50, hasBubblingVfx: true, boilingState: 0.50, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Iron Pot', values: { colorway: 'dark_iron_toxic', accentColor: '', bubbleDensity: 0.0, hasBubblingVfx: false, boilingState: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Overheated Alchemist Vat', values: { colorway: 'worn_bronze_crimson', accentColor: '#FF3B6B', bubbleDensity: 1.0, hasBubblingVfx: true, boilingState: 1.0, nightMode: true, scale: 1.15 } },
        night_or_state: { label: 'Glowing Magic Elixir', values: { colorway: 'royal_gilded_cyan', accentColor: '#00E5FF', bubbleDensity: 0.75, hasBubblingVfx: true, boilingState: 0.80, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ancient Relic Crucible', values: { colorway: 'worn_bronze_crimson', accentColor: '#FF9E2C', bubbleDensity: 0.25, hasBubblingVfx: true, boilingState: 0.30, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'alchemical_herbs', 'potion_bottle_stand', 'dungeon_gargoyle_statue'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeSmoothBlob, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['dark_iron_toxic', 'worn_bronze_crimson', 'royal_gilded_cyan'], 'dark_iron_toxic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bubbleDensity = clamp(options.bubbleDensity, 0.0, 1.0, 0.50);
    const hasBubblingVfx = options.hasBubblingVfx !== undefined ? Boolean(options.hasBubblingVfx) : true;
    const boilingState = clamp(options.boilingState, 0.0, 1.0, 0.50);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bubbleDensity, hasBubblingVfx, boilingState, nightMode, scale: S });

    const PALETTES = {
        dark_iron_toxic: { metal: '#2D3136', trim: '#434A54', liquid: '#4CD964', glow: '#00FF66' },
        worn_bronze_crimson: { metal: '#583D28', trim: '#8E6F56', liquid: '#C93B4B', glow: '#FF3B6B' },
        royal_gilded_cyan: { metal: '#1A2F4C', trim: '#D4A24C', liquid: '#00E5FF', glow: '#00F0FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.dark_iron_toxic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        cauldronR: 0.38 * S,
        cauldronH: 0.54 * S,
        rimThick: 0.045 * S,
        wallThick: 0.035 * S,
        legH: 0.12 * S,
        liquidY: 0.44 * S,
        handleR: 0.08 * S,
        handleThick: 0.02 * S
    });

    // PBR Roughness spread: metal (roughness 0.32, metalness 0.58) vs liquid (roughness 0.08, glossy surface)
    const matMetal = makeMat('mat_cauldron_metal', 'metal_hardware', { color: pal.metal, roughness: 0.32, metalness: 0.58, hdrMetalness: 0.92 });
    const matTrim = makeMat('mat_cauldron_trim', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });
    const matLiquid = makeMat('mat_cauldron_liquid', 'glass_clear', {
        color: pal.liquid, roughness: 0.08, metalness: 0.22,
        emissive: pal.liquid, emissiveIntensity: nightMode ? 1.40 : 0.40,
        dayEmissive: pal.liquid, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matBubble = makeMat('mat_cauldron_bubble', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dark_iron_toxic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cauldron_metal) matByName.mat_cauldron_metal.color.set(p.metal);
        if (matByName.mat_cauldron_trim) matByName.mat_cauldron_trim.color.set(p.trim);
        if (matByName.mat_cauldron_liquid) {
            matByName.mat_cauldron_liquid.color.set(p.liquid);
            setDayEmissive(matByName.mat_cauldron_liquid, p.liquid, 0.40);
            setNightEmissive(matByName.mat_cauldron_liquid, g, 1.40);
        }
        if (matByName.mat_cauldron_bubble) {
            matByName.mat_cauldron_bubble.color.set(g);
            setDayEmissive(matByName.mat_cauldron_bubble, g, 0.60);
            setNightEmissive(matByName.mat_cauldron_bubble, g, 1.80);
        }
    });

    // Outer Pot Shell via beveled profile curves
    const bodyProfile = [
        [0, 0],
        [L.cauldronR * 0.42, 0.02 * S],
        [L.cauldronR * 0.85, 0.08 * S],
        [L.cauldronR, 0.22 * S],
        [L.cauldronR * 0.95, 0.38 * S],
        [L.cauldronR * 0.88, 0.48 * S],
        [L.cauldronR * 0.96, L.cauldronH],
        [0, L.cauldronH]
    ];
    const potGeo = makeLatheProfile(bodyProfile, 16);
    const potMesh = markNamedPart(makeMesh('cauldron_outer_pot', potGeo, matMetal));
    potMesh.position.set(0, L.legH - 0.02 * S, 0); // elevated off ground to clear legs
    animGroup.add(potMesh);

    // Rim Collar
    const rimGeo = makeLatheProfile([
        [L.cauldronR * 0.84, 0],
        [L.cauldronR * 1.02, 0.02 * S],
        [L.cauldronR * 0.98, 0.05 * S],
        [L.cauldronR * 0.82, 0.04 * S],
        [L.cauldronR * 0.84, 0]
    ], 16);
    const rimMesh = makeMesh('cauldron_lip_rim', rimGeo, matTrim);
    rimMesh.position.set(0, L.legH + L.cauldronH - 0.05 * S, 0);
    animGroup.add(rimMesh);

    // Heavy Metal Handles (Left and Right, chunky styled loop rings)
    const handleProfile = [
        [L.handleR * 0.88, -L.handleThick * 0.5],
        [L.handleR * 1.12, -L.handleThick * 0.5],
        [L.handleR * 1.12, L.handleThick * 0.5],
        [L.handleR * 0.88, L.handleThick * 0.5],
        [L.handleR * 0.88, -L.handleThick * 0.5]
    ];
    const handleRingGeo = makeLatheProfile(handleProfile, 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const handleOffset = makeOffsetGroup(animGroup, `cauldron_handle_offset_${tag}`, {
            rot: [0, sgn > 0 ? 0 : Math.PI, 0.22 * sgn],
            pos: [sgn * (L.cauldronR * 0.94), L.legH + L.cauldronH * 0.72, 0]
        });
        const handleMesh = makeMesh(`cauldron_handle_ring_${tag}`, handleRingGeo, matTrim);
        handleMesh.rotation.x = Math.PI * 0.5;
        handleOffset.add(handleMesh);
        
        // Handle bracket mounts
        const bracket = makeMesh(`cauldron_handle_bracket_${tag}`, makeRoundedBox(0.04 * S, 0.05 * S, 0.04 * S, 0.010 * S, 1, 2.5), matTrim);
        bracket.position.set(sgn * (L.cauldronR * 0.93), L.legH + L.cauldronH * 0.72, 0);
        animGroup.add(bracket);
    }
    handleRingGeo.dispose();

    // 3 Curved Cast Iron Legs (Y-distribution at 120-degree intervals)
    const legProfile = [
        [0.024 * S, 0],
        [0.038 * S, 0.03 * S],
        [0.028 * S, L.legH * 1.2],
        [0, L.legH * 1.2]
    ];
    const legGeo = makeLatheProfile(legProfile, 10);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3;
        const lx = Math.cos(ang) * (L.cauldronR * 0.75);
        const lz = Math.sin(ang) * (L.cauldronR * 0.75);
        const legPivot = makeOffsetGroup(animGroup, `cauldron_leg_pivot_${i}`, {
            rot: [0.18, -ang + Math.PI * 0.5, 0],
            pos: [lx, 0.01 * S, lz]
        });
        const legMesh = makeMesh(`cauldron_leg_${i}`, legGeo, matMetal);
        legPivot.add(legMesh);
    }
    legGeo.dispose();

    // Flat surface representing the fluid level
    const liquidGeo = makeLatheProfile([
        [0, 0],
        [L.cauldronR * 0.86, 0],
        [0, 0]
    ], 14);
    const liquidMesh = markNamedPart(makeMesh('cauldron_liquid_surface', liquidGeo, matLiquid));
    liquidMesh.position.set(0, L.legH + L.liquidY, 0);
    animGroup.add(liquidMesh);
    liquidGeo.dispose();

    // Bubble nodes (Bubbles floating at the top of the magical elixir)
    if (hasBubblingVfx && bubbleDensity > 0.05) {
        const numBubbles = Math.round(bubbleDensity * 8);
        for (let j = 0; j < numBubbles; j++) {
            const phase = (j / numBubbles) * Math.PI * 2;
            const rOffset = (0.12 + 0.32 * (j / numBubbles)) * L.cauldronR;
            const bx = Math.cos(phase) * rOffset;
            const bz = Math.sin(phase) * rOffset;
            const bSize = (0.025 + 0.038 * (j % 3 === 0 ? 1 : 0.6)) * S * boilingState;
            
            if (bSize > 0.005) {
                const bubble = makeMesh(`cauldron_bubble_vfx_${j}`, makeSmoothBlob(bSize, { amp: 0.12 * bSize, freq: 2.0 }), matBubble, false);
                bubble.position.set(bx, L.legH + L.liquidY + 0.012 * S, bz);
                animGroup.add(bubble);
            }
        }
    }

    // Sockets & Interactable Anchors
    addSocket('interior_socket', animGroup, [0, L.legH + L.liquidY + 0.02 * S, 0], [0, 0, 0], { accepts: ['crafting_resource', 'potion'] });
    addSocket('top_stack', animGroup, [0, L.legH + L.cauldronH + 0.02 * S, 0], [0, 0, 0], { accepts: ['vfx_signifier'] });
    
    // Auto Colliders matching the shape of the pot
    addAutoCollider(potMesh, { name: 'col_cauldron_body', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}