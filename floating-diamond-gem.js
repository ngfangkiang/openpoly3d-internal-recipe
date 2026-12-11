// Asset: floating_diamond_gem | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'floating_diamond_gem',
    name: 'Floating Diamond Gem',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'powerup_relic', 'currency_gem'],
    sceneTags: ['gem', 'diamond', 'crystal', 'floating', 'pickup', 'powerup', 'loot', 'relic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        facetSides: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        gemAspect: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.30, step: 0.05 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Celestial Diamond', values: { rarity: 'legendary', accentColor: '', facetSides: 8, gemAspect: 1.05, hasOrbitRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sapphire Shard', values: { rarity: 'rare', accentColor: '', facetSides: 6, gemAspect: 0.90, hasOrbitRings: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Astral Prism', values: { rarity: 'legendary', accentColor: '', facetSides: 12, gemAspect: 1.25, hasOrbitRings: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Arcane Gem', values: { rarity: 'epic', accentColor: '#00E5FF', facetSides: 8, gemAspect: 1.10, hasOrbitRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Ruby Octahedron', values: { rarity: 'epic', accentColor: '#FF3B6B', facetSides: 10, gemAspect: 0.85, hasOrbitRings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['floating_heart_crystal', 'arcane_star_medal', 'golden_elixir_flask', 'rune_powerup_orb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const facetSides = clampInt(options.facetSides, 6, 12, 8);
    const gemAspect = clamp(options.gemAspect, 0.85, 1.30, 1.05);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, facetSides, gemAspect, hasOrbitRings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { glass: '#9CEBFF', core: '#2F81F7', metal: '#B8C4D0', stone: '#5E6673' },
        epic: { glass: '#E2B8FF', core: '#A371F7', metal: '#D4A24C', stone: '#525964' },
        legendary: { glass: '#C8F6FF', core: '#00E5FF', metal: '#E6B84C', stone: '#4B525E' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const coreHex = resolveHex(accentColor, pal.core);
    const glassHex = resolveHex(accentColor, pal.glass);

    const gemH = 0.27 * gemAspect * S;
    const rGem = 0.118 * S;
    const daisH = 0.056 * S;
    const hoverGap = 0.075 * S;
    const coreY = daisH + hoverGap + gemH * 0.50;
    const rMaxGem = Math.max(rGem + 0.016 * S, gemH * 0.50);

    const L = strictLayout({
        S, facetSides, gemAspect, hasOrbitRings,
        daisH, hoverGap, coreY, gemH,
        rGem, rCore: rGem * 0.54,
        rDaisBase: 0.156 * S, rDaisTop: 0.128 * S,
        rRing1: rMaxGem + 0.032 * S,
        rRing2: rMaxGem + 0.058 * S
    });

    const matStone = makeMat('mat_dais_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_gem_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matGemGlass = makeMat('mat_diamond_shell', 'glass_clear', {
        color: glassHex, roughness: 0.08, metalness: 0.16,
        transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false,
        aoAxis: 'uniform'
    });
    const matGemCore = makeMat('mat_diamond_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true, aoAxis: 'uniform'
    });

    const matRuneDecal = makeCanvasDecal('mat_dais_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOut = w * 0.44, rIn = w * 0.26;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, rIn, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * (rIn + 4), cy + Math.sin(a) * (rIn + 4));
            ctx.lineTo(cx + Math.cos(a) * (rOut - 4), cy + Math.sin(a) * (rOut - 4));
            ctx.stroke();
            const mid = a + Math.PI / 8;
            ctx.fillStyle = pal.metal;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(mid) * ((rIn + rOut) * 0.5), cy + Math.sin(mid) * ((rIn + rOut) * 0.5), 5, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 256, clipCircle: true, transparent: true, alphaTest: 0.15,
        roughness: 0.35, metalness: 0.15,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const cHex = rHex(applied.accentColor, p.core);
        const gHex = rHex(applied.accentColor, p.glass);
        if (matByName.mat_dais_stone) matByName.mat_dais_stone.color.set(p.stone);
        if (matByName.mat_gem_hardware) matByName.mat_gem_hardware.color.set(p.metal);
        if (matByName.mat_diamond_shell) matByName.mat_diamond_shell.color.set(gHex);
        if (matByName.mat_diamond_core) {
            matByName.mat_diamond_core.color.set(cHex);
            setDayEmissive(matByName.mat_diamond_core, cHex, 0.42);
            setNightEmissive(matByName.mat_diamond_core, cHex, 1.55);
        }
        if (matByName.mat_dais_rune_decal) {
            setDayEmissive(matByName.mat_dais_rune_decal, cHex, 0.22);
            setNightEmissive(matByName.mat_dais_rune_decal, cHex, 1.15);
        }
    });

    const markFloat = (mesh) => {
        mesh.userData.allowFloat = true;
        return mesh;
    };

    const daisGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rDaisBase, 0], [L.rDaisBase * 0.98, L.daisH * 0.42],
        [L.rDaisTop * 1.06, L.daisH * 0.62], [L.rDaisTop, L.daisH], [0, L.daisH]
    ], 12)), 0.16, 0.35);
    const daisMesh = markNamedPart(makeMesh('dais_plinth', daisGeo, matStone));
    animGroup.add(daisMesh);
    daisGeo.dispose();

    const stepRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rDaisTop * 0.96, L.daisH * 0.40], [L.rDaisBase * 1.02, L.daisH * 0.40],
        [L.rDaisBase * 1.02, L.daisH * 0.56], [L.rDaisTop * 0.96, L.daisH * 0.56]
    ], 16));
    animGroup.add(makeMesh('dais_rim_bezel', stepRingGeo, matMetal));
    stepRingGeo.dispose();

    const wellGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.daisH - 0.004 * S], [L.rDaisTop * 0.34, L.daisH - 0.004 * S],
        [L.rDaisTop * 0.26, L.daisH + 0.012 * S], [0, L.daisH + 0.016 * S]
    ], 8)));
    animGroup.add(markNamedPart(makeMesh('dais_emitter_well', wellGeo, matGemCore, false)));
    wellGeo.dispose();

    mountSurfaceDecal('dais_rune_decal', daisMesh, matRuneDecal, [L.rDaisTop * 1.72, L.rDaisTop * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(a), s = Math.sin(a);
        const clawGeo = makeTaperedTube([
            [c * L.rDaisBase * 0.88, 0.012 * S, s * L.rDaisBase * 0.88],
            [c * L.rDaisBase * 1.03, L.daisH * 0.65, s * L.rDaisBase * 1.03],
            [c * L.rDaisTop * 0.96, L.daisH + 0.026 * S, s * L.rDaisTop * 0.96]
        ], [0.014 * S, 0.012 * S, 0.007 * S], 8, 6, { profile: 'strap' });
        animGroup.add(makeMesh(`dais_claw_${i + 1}`, clawGeo, matMetal));
        clawGeo.dispose();

        const aMid = i * 0.5 * Math.PI;
        const riv = makeMesh(`dais_rivet_${i + 1}`, rivetGeo, matMetal);
        riv.position.set(Math.cos(aMid) * L.rDaisBase * 1.01, L.daisH * 0.48, Math.sin(aMid) * L.rDaisBase * 1.01);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.024 * S, bobHz: 0.85 }
    });

    const hHalf = L.gemH * 0.50;
    const outerGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -hHalf],
        [L.rGem * 0.56, -hHalf * 0.46],
        [L.rGem, hHalf * 0.14],
        [L.rGem * 0.96, hHalf * 0.24],
        [L.rGem * 0.64, hHalf * 0.82],
        [L.rGem * 0.34, hHalf],
        [0, hHalf]
    ], L.facetSides)), 0.24, 0.30);
    corePivot.add(markNamedPart(markFloat(makeMesh('diamond_outer_crystal', outerGemGeo, matGemGlass, false))));
    outerGemGeo.dispose();

    const innerCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -hHalf * 0.64],
        [L.rCore * 0.72, -hHalf * 0.20],
        [L.rCore, hHalf * 0.16],
        [L.rCore * 0.66, hHalf * 0.58],
        [0, hHalf * 0.72]
    ], Math.max(6, L.facetSides - 2))), 0.20, 0.30);
    corePivot.add(markNamedPart(markFloat(makeMesh('diamond_inner_star', innerCoreGeo, matGemCore, false))));
    innerCoreGeo.dispose();

    const girdleGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [L.rGem * 0.94, hHalf * 0.11],
        [L.rGem * 1.07, hHalf * 0.15],
        [L.rGem * 1.07, hHalf * 0.23],
        [L.rGem * 0.94, hHalf * 0.27]
    ], L.facetSides)), 0.18, 0.30);
    corePivot.add(markNamedPart(markFloat(makeMesh('diamond_girdle_band', girdleGeo, matMetal))));
    girdleGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5) * Math.PI;
        const c = Math.cos(a), s = Math.sin(a);
        const prongGeo = makeTaperedTube([
            [c * L.rGem * 0.78, -hHalf * 0.22, s * L.rGem * 0.78],
            [c * L.rGem * 1.09, hHalf * 0.19, s * L.rGem * 1.09],
            [c * L.rGem * 0.76, hHalf * 0.64, s * L.rGem * 0.76]
        ], [0.007 * S, 0.011 * S, 0.006 * S], 8, 6, { profile: 'strap' });
        corePivot.add(markFloat(makeMesh(`diamond_prong_${i + 1}`, prongGeo, matMetal)));
        prongGeo.dispose();
    }

    const crownFinialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, hHalf - 0.006 * S],
        [L.rGem * 0.32, hHalf - 0.004 * S],
        [L.rGem * 0.24, hHalf + 0.012 * S],
        [0, hHalf + 0.024 * S]
    ], 8)), 0.18, 0.30);
    corePivot.add(markFloat(makeMesh('diamond_crown_cap', crownFinialGeo, matMetal)));
    crownFinialGeo.dispose();

    const pavTipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -hHalf - 0.018 * S],
        [L.rGem * 0.18, -hHalf + 0.008 * S],
        [L.rGem * 0.24, -hHalf + 0.022 * S],
        [0, -hHalf + 0.022 * S]
    ], 8)), 0.18, 0.30);
    corePivot.add(markFloat(makeMesh('diamond_pavilion_tip', pavTipGeo, matMetal)));
    pavTipGeo.dispose();

    if (hasOrbitRings) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.85 }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.38, 0, 0.22] });

        const r1Thick = 0.009 * S;
        const ring1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing1, -r1Thick * 0.7], [L.rRing1 + r1Thick, -r1Thick],
            [L.rRing1 + r1Thick * 1.4, 0], [L.rRing1 + r1Thick, r1Thick],
            [L.rRing1, r1Thick * 0.7], [L.rRing1, -r1Thick * 0.7]
        ], 24), 0.18, 0.35);
        ring1Offset.add(markNamedPart(markFloat(makeMesh('orbit_ring_primary', ring1Geo, matMetal))));
        ring1Geo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.2));
        for (let i = 0; i < 4; i++) {
            const a = i * 0.5 * Math.PI;
            const node = markFloat(makeMesh(`orbit_ring_node_${i + 1}`, nodeGeo, matGemCore, false));
            node.position.set(Math.cos(a) * (L.rRing1 + r1Thick * 0.8), 0, Math.sin(a) * (L.rRing1 + r1Thick * 0.8));
            node.rotation.y = -a + Math.PI * 0.25;
            ring1Offset.add(node);
        }
        nodeGeo.dispose();

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.65 }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.42, 0.52, -0.26] });

        const r2Thick = 0.006 * S;
        const ring2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing2, -r2Thick * 0.8], [L.rRing2 + r2Thick, -r2Thick * 0.8],
            [L.rRing2 + r2Thick * 1.3, 0], [L.rRing2 + r2Thick, r2Thick * 0.8],
            [L.rRing2, r2Thick * 0.8], [L.rRing2, -r2Thick * 0.8]
        ], 24), 0.16, 0.35);
        ring2Offset.add(markNamedPart(markFloat(makeMesh('orbit_ring_secondary', ring2Geo, matMetal))));
        ring2Geo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.022 * S], [0.011 * S, 0], [0, 0.022 * S]
        ], 6)), 0.20, 0.30);
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const shard = markFloat(makeMesh(`orb_shard_${i + 1}`, shardGeo, matGemGlass, false));
            shard.position.set(Math.cos(a) * (L.rRing2 + r2Thick * 1.8), 0, Math.sin(a) * (L.rRing2 + r2Thick * 1.8));
            ring2Offset.add(shard);
        }
        shardGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_diamond_gem_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}