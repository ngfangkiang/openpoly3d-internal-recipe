// Asset: wood_carving_chisel | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: #11 Interactive Prop / Tool | Rig: handheld_showcase

export const meta = {
    id: 'wood_carving_chisel',
    name: 'Classic Wood Carving Chisel',
    pack: 'crafting_resource',
    archetype: 'interactive_prop',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'tool', 'crafting'],
    sceneTags: ['tool', 'chisel', 'carving', 'woodworking', 'crafting', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 30, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.75 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chiselLength: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.40, step: 0.04 },
        handleStyle: { type: 'select', group: 'style', default: 'octagonal', options: ['octagonal', 'smooth_bulbous'] },
        hasFerruleBand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.2, step: 0.10 }
    },
    presets: {
        default_hero: { label: 'Artisan Wood Chisel', values: { rarity: 'rare', accentColor: '', chiselLength: 0.32, handleStyle: 'octagonal', hasFerruleBand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Carving Detailer', values: { rarity: 'rare', accentColor: '', chiselLength: 0.24, handleStyle: 'smooth_bulbous', hasFerruleBand: true, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Heavy Framing Slick', values: { rarity: 'legendary', accentColor: '', chiselLength: 0.40, handleStyle: 'octagonal', hasFerruleBand: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Runed Spirit Carver', values: { rarity: 'epic', accentColor: '#00E5FF', chiselLength: 0.34, handleStyle: 'octagonal', hasFerruleBand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Master Sculptor Gouge', values: { rarity: 'legendary', accentColor: '#FF9E2C', chiselLength: 0.36, handleStyle: 'smooth_bulbous', hasFerruleBand: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carving_mallet', 'carved_wooden_totem', 'woodworking_workbench', 'leather_tool_roll'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeBeveledExtrude, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chiselLength = clamp(options.chiselLength, 0.24, 0.40, 0.32);
    const handleStyle = pick(options.handleStyle, ['octagonal', 'smooth_bulbous'], 'octagonal');
    const hasFerruleBand = options.hasFerruleBand !== undefined ? Boolean(options.hasFerruleBand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, chiselLength, handleStyle, hasFerruleBand, nightMode, scale: S });

    const PALETTES = {
        rare: { steel: '#B8C4D0', wood: '#9C6B3F', brass: '#D4A24C', steelTrim: '#525964', glow: '#56A846' },
        epic: { steel: '#C4D0DC', wood: '#6E4726', brass: '#3A414A', steelTrim: '#3A414A', glow: '#00E5FF' },
        legendary: { steel: '#EEF5FB', wood: '#5A3A22', brass: '#D4A24C', steelTrim: '#2E333B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    // Layout calculation ensuring proportional scaling
    const L = strictLayout({
        S,
        totalL: chiselLength * S,
        handleL: chiselLength * 0.45 * S,
        bladeL: chiselLength * 0.55 * S,
        handleR: 0.024 * S,
        ferruleL: 0.016 * S,
        neckL: 0.032 * S,
        socketR: 0.012 * S,
        bevelOffset: 0.003 * S
    });

    // Material setups matching 5-Tier PBR Ladder
    const matSteel = makeMat('mat_chisel_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matSteelTrim = makeMat('mat_chisel_steel_trim', 'metal_hardware', { color: pal.steelTrim, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.82 });
    const matWood = makeMat('mat_chisel_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.04, microKind: 'bark' });
    const matBrass = makeMat('mat_chisel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });
    const matRuneGlow = makeMat('mat_chisel_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chisel_steel) matByName.mat_chisel_steel.color.set(p.steel);
        if (matByName.mat_chisel_wood) matByName.mat_chisel_wood.color.set(p.wood);
        if (matByName.mat_chisel_brass) matByName.mat_chisel_brass.color.set(p.brass);
        if (matByName.mat_chisel_steel_trim) matByName.mat_chisel_steel_trim.color.set(p.steelTrim);
        if (matByName.mat_chisel_rune_glow) {
            matByName.mat_chisel_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_chisel_rune_glow, g, 0.20);
            setNightEmissive(matByName.mat_chisel_rune_glow, g, 1.50);
        }
    });

    // --- GEOMETRY CONSTRUCTION ---
    const toolGroup = markNamedPart(mountPivotAtLocal('tool_root', animGroup, [0, 0, 0], {
        role: 'prop_small', order: 'XYZ', axes: ['x', 'y', 'z']
    }));

    // 1. Handle (Wood)
    let handleGeo;
    if (handleStyle === 'octagonal') {
        // Sculpted faceted octagonal handle for chisel ergonomics
        const octPoints = [];
        const segments = 8;
        for (let i = 0; i < segments; i++) {
            const angle = (i / segments) * Math.PI * 2;
            const rOffset = (i % 2 === 0) ? L.handleR : L.handleR * 0.92; // subtle grip facets
            octPoints.push([Math.cos(angle) * rOffset, Math.sin(angle) * rOffset]);
        }
        handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            octPoints, L.handleL, L.bevelOffset, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 2 }
        ));
    } else {
        // Smooth bulbous handle (classic pear-shaped carving handle)
        handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.handleR * 2.0, L.handleL, L.handleR * 2.0, 0.008 * S, 3, 2.5
        ));
    }
    const handleMesh = makeMesh('chisel_handle', handleGeo, matWood);
    handleMesh.position.set(0, L.handleL * 0.5, 0);
    toolGroup.add(handleMesh);
    handleGeo.dispose();

    // 2. Brass / Bronze Ferrule Band (Hinged at Neck base)
    const ferruleY = L.handleL;
    if (hasFerruleBand) {
        const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.handleR * 1.86, L.ferruleL, L.handleR * 1.86, 0.002 * S, 2, 2.0
        ));
        const ferruleMesh = makeMesh('chisel_ferrule', ferruleGeo, matBrass);
        ferruleMesh.position.set(0, ferruleY - L.ferruleL * 0.5, 0);
        toolGroup.add(ferruleMesh);
        ferruleGeo.dispose();
    }

    // 3. Steel Bolster / Neck (Tapered transition to blade)
    const neckY = ferruleY + L.neckL * 0.5;
    const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.socketR * 2.2, L.neckL, L.socketR * 2.2, 0.003 * S, 2, 2.0
    ));
    const neckMesh = makeMesh('chisel_neck', neckGeo, matSteelTrim);
    neckMesh.position.set(0, neckY, 0);
    toolGroup.add(neckMesh);
    neckGeo.dispose();

    // 4. Solid Steel Beveled Blade & Cutting Edge
    const bladeYStart = ferruleY + L.neckL;
    const bladeW = L.handleR * 1.45;
    const bladeThick = L.handleR * 0.38;

    // Extrude layout representing a chisel bevel side profile (flat back, beveled tip)
    const bladeProfile = [
        [-bladeW * 0.5, 0],
        [bladeW * 0.5, 0],
        [bladeW * 0.5, L.bladeL - L.neckL - 0.012 * S],
        [bladeW * 0.36, L.bladeL - L.neckL],
        [-bladeW * 0.36, L.bladeL - L.neckL],
        [-bladeW * 0.5, L.bladeL - L.neckL - 0.012 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        bladeProfile, bladeThick, L.bevelOffset, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 2 }
    ));
    const bladeMesh = makeMesh('chisel_blade', bladeGeo, matSteel);
    bladeMesh.position.set(0, bladeYStart, 0);
    toolGroup.add(bladeMesh);
    bladeGeo.dispose();

    // 5. Secondary Accents: Decorative Leather Washers (Bottom end cap)
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.handleR * 1.6, 0.008 * S, L.handleR * 1.6, 0.002 * S, 2, 2.0
    ));
    const capMesh = makeMesh('chisel_striking_cap', capGeo, matSteelTrim);
    capMesh.position.set(0, 0.004 * S, 0);
    toolGroup.add(capMesh);
    capGeo.dispose();

    // 6. Decal Graphics - Maker's Mark / Brand Stamp on Blade flat
    const makersMarkDecal = makeCanvasDecal('mat_chisel_mark', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.steel;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.steelTrim;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        
        // Stylized "OP3D" Hammer & Chisel logo
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 128, height: 128, roughness: 0.30, metalness: 0.40 });
    
    mountSurfaceDecal('chisel_blade_stamp', bladeMesh, makersMarkDecal, [0.018 * S, 0.018 * S], {
        face: '+z', surfaceOffset: 0.002 * S, parent: toolGroup
    });

    // 7. Magic/Epic Rune Core (Subtle glowing rune near neck transition)
    if (rarity === 'epic' || rarity === 'legendary') {
        const gemGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            0.006 * S, 0.018 * S, 0.003 * S, 0.001 * S, 1, 1.5
        ));
        const gemMesh = makeMesh('chisel_rune_gem', gemGeo, matRuneGlow);
        gemMesh.position.set(0, bladeYStart + 0.02 * S, bladeThick * 0.52);
        toolGroup.add(gemMesh);
        gemGeo.dispose();
    }

    // --- SOCKETS & INTERFACES ---
    addSocket('grip', toolGroup, [0, L.handleL * 0.5, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('tip_fx', toolGroup, [0, L.totalL, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_impact'] });
    addAutoCollider(toolGroup, { name: 'col_chisel_main', type: 'capsule', axis: 'y', parentNode: toolGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}