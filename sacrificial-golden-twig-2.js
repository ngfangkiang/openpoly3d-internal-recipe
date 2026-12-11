// Asset: sacrificial_golden_twig | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sacred bifurcated golden talisman bough with ritual cord wrap, grace crystal core, and reliquary plinth.
// Archetype: loot_pickup | Rig: handheld_showcase | Alignment: auto-bottom

export const meta = {
    id: 'sacrificial_golden_twig',
    name: 'Sacrificial Golden Twig',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'talisman_relic', 'consumable_charm'],
    sceneTags: ['talisman', 'twig', 'golden', 'relic', 'loot', 'pickup', 'fantasy', 'sacred', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        twigHeight: { type: 'number', group: 'proportion', default: 0.46, min: 0.38, max: 0.56, step: 0.02 },
        hasRitualHalo: { type: 'boolean', group: 'structure', default: true },
        hasWaxCharm: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sacred Golden Twig',
            values: { rarity: 'legendary', accentColor: '', twigHeight: 0.46, hasRitualHalo: true, hasWaxCharm: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Sprout Charm',
            values: { rarity: 'rare', accentColor: '', twigHeight: 0.38, hasRitualHalo: false, hasWaxCharm: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Erdtree Reliquary',
            values: { rarity: 'legendary', accentColor: '#FFD15C', twigHeight: 0.56, hasRitualHalo: true, hasWaxCharm: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Grace-Lit Night Relic',
            values: { rarity: 'epic', accentColor: '#FFAE34', twigHeight: 0.48, hasRitualHalo: true, hasWaxCharm: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Unbound Wild Bough',
            values: { rarity: 'epic', accentColor: '#00E5FF', twigHeight: 0.50, hasRitualHalo: false, hasWaxCharm: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'golden_elixir_flask',
        'ritual_bone_censer',
        'crimson_tear_medallion',
        'ancient_rune_reliquary'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const twigHeight = clamp(options.twigHeight, 0.38, 0.56, 0.46);
    const hasRitualHalo = options.hasRitualHalo !== undefined ? Boolean(options.hasRitualHalo) : true;
    const hasWaxCharm = options.hasWaxCharm !== undefined ? Boolean(options.hasWaxCharm) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, twigHeight, hasRitualHalo, hasWaxCharm, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { gold: '#C9A86A', leafGold: '#DFC384', cord: '#2F5E8C', stone: '#4E5561', core: '#55D6FF' },
        epic: { gold: '#D8A84E', leafGold: '#ECC76E', cord: '#7D325A', stone: '#3D3B4A', core: '#C875FF' },
        legendary: { gold: '#E2B34B', leafGold: '#F5D26B', cord: '#9E2A3B', stone: '#383B44', core: '#FFB338' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        plinthH: 0.072 * S,
        rPlinthBot: 0.118 * S,
        rPlinthTop: 0.092 * S,
        cupH: 0.036 * S,
        rCup: 0.038 * S,
        stemBaseY: 0.044 * S,
        stemH: twigHeight * S,
        rStemBase: 0.024 * S,
        rStemMid: 0.017 * S,
        rStemTip: 0.0065 * S,
        forkY: 0.072 * S + twigHeight * S * 0.42,
        knotY: 0.072 * S + twigHeight * S * 0.28,
        coreY: 0.072 * S + twigHeight * S * 0.56,
        haloY: 0.072 * S + twigHeight * S * 0.58,
        rHaloInner: 0.168 * S,
        rHaloTube: 0.0085 * S,
        totalH: 0.072 * S + twigHeight * S
    });

    const matGold = makeMat('mat_twig_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'bark', normalScale: 0.45, weathering: roleProfile.weatheringPreset
    });
    const matLeaf = makeMat('mat_twig_leaf', 'secondary_trim', {
        color: pal.leafGold, roughness: 0.20, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCord = makeMat('mat_twig_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStone = makeMat('mat_twig_plinth', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matParchment = makeMat('mat_twig_parchment', 'primary_surface', {
        color: '#EFE1C4', roughness: 0.78, metalness: 0.0, microKind: 'cloth'
    });
    const matCore = makeMat('mat_twig_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.14,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matHalo = makeMat('mat_twig_halo', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });

    const decalPlaque = makeCanvasDecal('decal_plinth_rune', (ctx, w, h) => {
        ctx.fillStyle = '#2B2620';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(w * 0.06, h * 0.10, w * 0.88, h * 0.80);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, h * 0.26, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.5, h * 0.82);
        ctx.moveTo(w * 0.32, h * 0.42);
        ctx.lineTo(w * 0.5, h * 0.28);
        ctx.lineTo(w * 0.68, h * 0.42);
        ctx.stroke();
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.45, transparent: false });

    const decalSeal = makeCanvasDecal('decal_wax_seal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#9E2A3B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F5D26B';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.48);
        ctx.lineTo(cx, cy + r * 0.48);
        ctx.moveTo(cx - r * 0.34, cy - r * 0.08);
        ctx.lineTo(cx, cy - r * 0.34);
        ctx.lineTo(cx + r * 0.34, cy - r * 0.08);
        ctx.stroke();
    }, { size: 256, roughness: 0.38, metalness: 0.12, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_twig_gold) matByName.mat_twig_gold.color.set(p.gold);
        if (matByName.mat_twig_halo) matByName.mat_twig_halo.color.set(p.gold);
        if (matByName.mat_twig_leaf) matByName.mat_twig_leaf.color.set(p.leafGold);
        if (matByName.mat_twig_cord) matByName.mat_twig_cord.color.set(p.cord);
        if (matByName.mat_twig_plinth) matByName.mat_twig_plinth.color.set(p.stone);
        if (matByName.mat_twig_core) {
            matByName.mat_twig_core.color.set(g);
            setDayEmissive(matByName.mat_twig_core, g, 0.35);
            setNightEmissive(matByName.mat_twig_core, g, 1.45);
        }
    });

    // 1. Ceremonial Stone Plinth & Gilded Root Socket Cup
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, L.plinthH * 0.32],
        [L.rPlinthBot * 0.90, L.plinthH * 0.44],
        [L.rPlinthTop * 1.04, L.plinthH * 0.84],
        [L.rPlinthTop, L.plinthH],
        [0, L.plinthH]
    ], 16));
    const plinthMesh = markNamedPart(makeMesh('twig_plinth_base', plinthGeo, matStone));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinthBot * 0.91, L.plinthH * 0.33],
        [L.rPlinthBot * 1.03, L.plinthH * 0.36],
        [L.rPlinthBot * 1.03, L.plinthH * 0.48],
        [L.rPlinthBot * 0.89, L.plinthH * 0.51]
    ], 16));
    animGroup.add(makeMesh('twig_plinth_brass_rim', plinthRimGeo, matGold));
    plinthRimGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.012 * S, 0.003 * S, 2, 2.4));
    const plaqueMesh = makeMesh('twig_plinth_plaque', plaqueGeo, matGold);
    plaqueMesh.position.set(0, L.plinthH * 0.64, L.rPlinthTop * 0.98);
    plaqueMesh.rotation.x = -0.18;
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();
    mountSurfaceDecal('twig_plinth_rune_decal', plaqueMesh, decalPlaque, [0.056 * S, 0.024 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045
    });

    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.010 * S],
        [L.rCup * 1.25, L.plinthH - 0.010 * S],
        [L.rCup * 1.10, L.plinthH + L.cupH * 0.45],
        [L.rCup * 1.28, L.plinthH + L.cupH],
        [L.rCup * 0.78, L.plinthH + L.cupH],
        [0, L.plinthH + L.cupH * 0.55]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('twig_socket_cup', cupGeo, matGold)));
    cupGeo.dispose();

    // 2. Primary Gnarled Golden Bough & Forked Limbs
    const mainPts = [
        [0, L.stemBaseY, 0],
        [0.004 * S, L.plinthH + L.stemH * 0.16, 0.004 * S],
        [-0.008 * S, L.plinthH + L.stemH * 0.34, 0.006 * S],
        [0.006 * S, L.plinthH + L.stemH * 0.54, -0.005 * S],
        [0.022 * S, L.plinthH + L.stemH * 0.76, 0.004 * S],
        [0.006 * S, L.plinthH + L.stemH * 0.92, 0.010 * S],
        [-0.012 * S, L.totalH, 0.006 * S]
    ];
    const mainRadii = [
        L.rStemBase, L.rStemBase * 0.90, L.rStemMid * 1.05,
        L.rStemMid * 0.85, L.rStemMid * 0.65, L.rStemTip * 1.35, L.rStemTip * 0.65
    ];
    const mainStemGeo = makeTaperedTube(mainPts, mainRadii, 16, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('twig_main_stem', mainStemGeo, matGold)));
    mainStemGeo.dispose();

    // Three gilded root tendrils gripping the stone plinth
    for (let i = 0; i < 3; i++) {
        const a = (i * 2.094) + 0.52;
        const c = Math.cos(a), s = Math.sin(a);
        const rootPts = [
            [c * 0.008 * S, L.plinthH + 0.056 * S, s * 0.008 * S],
            [c * 0.036 * S, L.plinthH + 0.032 * S, s * 0.036 * S],
            [c * 0.062 * S, L.plinthH + 0.008 * S, s * 0.062 * S],
            [c * 0.072 * S, L.plinthH - 0.010 * S, s * 0.072 * S]
        ];
        const rGeo = makeTaperedTube(rootPts, [0.010 * S, 0.0085 * S, 0.0065 * S, 0.004 * S], 8, 6, { capEnds: true });
        animGroup.add(makeMesh(`twig_root_tendril_${i + 1}`, rGeo, matGold));
        rGeo.dispose();
    }

    // Major Left Fork
    const forkLPts = [
        [-0.005 * S, L.forkY - 0.012 * S, 0.004 * S],
        [-0.044 * S, L.forkY + L.stemH * 0.14, 0.012 * S],
        [-0.088 * S, L.forkY + L.stemH * 0.30, 0.004 * S],
        [-0.098 * S, L.forkY + L.stemH * 0.44, -0.008 * S],
        [-0.078 * S, L.forkY + L.stemH * 0.52, -0.006 * S]
    ];
    const forkLGeo = makeTaperedTube(forkLPts, [0.015 * S, 0.012 * S, 0.009 * S, 0.0065 * S, 0.0042 * S], 12, 7, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('twig_fork_left', forkLGeo, matGold)));
    forkLGeo.dispose();

    // Major Right Fork
    const forkRPts = [
        [0.004 * S, L.forkY + 0.018 * S, -0.002 * S],
        [0.048 * S, L.forkY + L.stemH * 0.15, -0.008 * S],
        [0.094 * S, L.forkY + L.stemH * 0.28, 0.008 * S],
        [0.108 * S, L.forkY + L.stemH * 0.40, 0.018 * S],
        [0.092 * S, L.forkY + L.stemH * 0.48, 0.016 * S]
    ];
    const forkRGeo = makeTaperedTube(forkRPts, [0.014 * S, 0.0115 * S, 0.0085 * S, 0.006 * S, 0.004 * S], 12, 7, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('twig_fork_right', forkRGeo, matGold)));
    forkRGeo.dispose();

    // Back-3/4 Sculptural Fork
    const forkBPts = [
        [0.002 * S, L.forkY + 0.004 * S, -0.004 * S],
        [-0.016 * S, L.forkY + L.stemH * 0.12, -0.042 * S],
        [-0.032 * S, L.forkY + L.stemH * 0.26, -0.072 * S],
        [-0.022 * S, L.forkY + L.stemH * 0.36, -0.082 * S]
    ];
    const forkBGeo = makeTaperedTube(forkBPts, [0.012 * S, 0.0095 * S, 0.007 * S, 0.0042 * S], 10, 6, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('twig_fork_back', forkBGeo, matGold)));
    forkBGeo.dispose();

    // Upper Sub-Spurs
    const spur1Pts = [
        [-0.044 * S, L.forkY + L.stemH * 0.14, 0.012 * S],
        [-0.056 * S, L.forkY + L.stemH * 0.24, 0.044 * S],
        [-0.046 * S, L.forkY + L.stemH * 0.33, 0.058 * S]
    ];
    const spur1Geo = makeTaperedTube(spur1Pts, [0.0085 * S, 0.006 * S, 0.0038 * S], 8, 6, { capEnds: true });
    animGroup.add(makeMesh('twig_sub_spur_front', spur1Geo, matGold));
    spur1Geo.dispose();

    const spur2Pts = [
        [0.048 * S, L.forkY + L.stemH * 0.15, -0.008 * S],
        [0.068 * S, L.forkY + L.stemH * 0.22, -0.046 * S],
        [0.056 * S, L.forkY + L.stemH * 0.32, -0.058 * S]
    ];
    const spur2Geo = makeTaperedTube(spur2Pts, [0.008 * S, 0.0058 * S, 0.0036 * S], 8, 6, { capEnds: true });
    animGroup.add(makeMesh('twig_sub_spur_rear', spur2Geo, matGold));
    spur2Geo.dispose();

    // 3. Ritual Crimson Cord Binding, Knot & Draped Tails
    const cordWrapGeo = wrapRibbonOnSurface(
        (y) => L.rStemMid * (1.28 - 0.12 * ((y - (L.knotY - 0.036 * S)) / (0.072 * S))),
        L.knotY - 0.034 * S,
        L.knotY + 0.034 * S,
        { turns: 3.5, samples: 36, thickness: 0.0055 * S, width: 0.011 * S, embed: 0.002 * S, profile: 'strap' }
    );
    const cordWrapMesh = markNamedPart(makeMesh('twig_cord_wrap', cordWrapGeo, matCord));
    cordWrapMesh.position.set(-0.004 * S, 0, 0.004 * S);
    animGroup.add(cordWrapMesh);
    cordWrapGeo.dispose();

    const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.022 * S, 0.007 * S, 2, 2.3));
    const knotMesh = markNamedPart(makeMesh('twig_cord_knot', knotGeo, matCord));
    knotMesh.position.set(-0.004 * S, L.knotY, L.rStemMid * 1.48);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
        const tailPts = [
            [-0.004 * S + sgn * 0.006 * S, L.knotY - 0.004 * S, L.rStemMid * 1.48],
            [-0.004 * S + sgn * 0.024 * S, L.knotY - 0.034 * S, L.rStemMid * 1.72],
            [-0.004 * S + sgn * 0.034 * S, L.knotY - 0.070 * S, L.rStemMid * 1.56]
        ];
        const tGeo = makeTaperedTube(tailPts, [0.0055 * S, 0.0045 * S, 0.0038 * S], 8, 6, { capEnds: true });
        animGroup.add(makeMesh(`twig_cord_tail_${sideTag}`, tGeo, matCord));
        tGeo.dispose();
    }

    // 4. Sculpted Gilded Leaves & Luminous Crown Buds
    const leafShape = [
        [0, -0.004 * S],
        [0.014 * S, 0.012 * S],
        [0.016 * S, 0.032 * S],
        [0.007 * S, 0.052 * S],
        [0, 0.064 * S],
        [-0.007 * S, 0.052 * S],
        [-0.016 * S, 0.032 * S],
        [-0.014 * S, 0.012 * S]
    ];
    const leafBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafShape, 0.0045 * S, 0.0022 * S, {
        bevelSegments: 2, cornerRadius: 0.002 * S
    }));

    const leafSpecs = [
        { pos: [-0.078 * S, L.forkY + L.stemH * 0.52, -0.006 * S], rot: [0.22, 0.45, 0.62], sc: 1.05 },
        { pos: [-0.095 * S, L.forkY + L.stemH * 0.36, 0.002 * S], rot: [-0.15, 0.25, 0.92], sc: 0.92 },
        { pos: [-0.062 * S, L.forkY + L.stemH * 0.22, 0.010 * S], rot: [0.35, -0.30, 0.74], sc: 0.85 },
        { pos: [0.092 * S, L.forkY + L.stemH * 0.48, 0.016 * S], rot: [0.18, -0.40, -0.58], sc: 1.02 },
        { pos: [0.104 * S, L.forkY + L.stemH * 0.33, 0.012 * S], rot: [-0.20, -0.25, -0.95], sc: 0.88 },
        { pos: [0.066 * S, L.forkY + L.stemH * 0.20, -0.004 * S], rot: [-0.30, 0.40, -0.78], sc: 0.82 },
        { pos: [-0.012 * S, L.totalH - 0.004 * S, 0.006 * S], rot: [0.12, 0.15, 0.18], sc: 1.10 },
        { pos: [0.014 * S, L.plinthH + L.stemH * 0.82, 0.008 * S], rot: [0.28, -0.55, -0.45], sc: 0.90 },
        { pos: [-0.022 * S, L.forkY + L.stemH * 0.36, -0.080 * S], rot: [-0.62, 0.15, 0.28], sc: 0.95 },
        { pos: [-0.046 * S, L.forkY + L.stemH * 0.32, 0.056 * S], rot: [0.65, 0.35, 0.38], sc: 0.86 },
        { pos: [0.056 * S, L.forkY + L.stemH * 0.31, -0.056 * S], rot: [-0.58, -0.45, -0.36], sc: 0.84 }
    ];
    for (let i = 0; i < leafSpecs.length; i++) {
        const ls = leafSpecs[i];
        const jitter = (rand() - 0.5) * 0.09;
        const leaf = makeMesh(`twig_golden_leaf_${i + 1}`, leafBaseGeo, matLeaf);
        leaf.position.set(ls.pos[0], ls.pos[1], ls.pos[2]);
        leaf.rotation.set(ls.rot[0] + jitter, ls.rot[1] + jitter, ls.rot[2]);
        leaf.scale.setScalar(ls.sc);
        animGroup.add(leaf);
    }
    leafBaseGeo.dispose();

    const budGeo = makeLatheProfile([
        [0, -0.004 * S], [0.009 * S, 0.002 * S], [0.0085 * S, 0.012 * S], [0, 0.020 * S]
    ], 10);
    const budPositions = [
        [-0.088 * S, L.forkY + L.stemH * 0.44, -0.004 * S],
        [0.096 * S, L.forkY + L.stemH * 0.40, 0.016 * S],
        [0.004 * S, L.plinthH + L.stemH * 0.90, 0.010 * S],
        [-0.028 * S, L.forkY + L.stemH * 0.28, -0.072 * S]
    ];
    for (let i = 0; i < budPositions.length; i++) {
        const bp = budPositions[i];
        const bud = makeMesh(`twig_grace_bud_${i + 1}`, budGeo, matCore, false);
        bud.position.set(bp[0], bp[1], bp[2]);
        animGroup.add(bud);
    }
    budGeo.dispose();

    // 5. Sacred Grace Crystal Core (core_pivot) & Gilded Prong Cradle
    for (let i = 0; i < 3; i++) {
        const a = i * 2.094 + 0.52;
        const c = Math.cos(a), s = Math.sin(a);
        const prongPts = [
            [0.002 * S, L.coreY - 0.044 * S, 0],
            [c * 0.024 * S, L.coreY - 0.024 * S, s * 0.024 * S],
            [c * 0.026 * S, L.coreY - 0.002 * S, s * 0.026 * S]
        ];
        const pGeo = makeTaperedTube(prongPts, [0.0055 * S, 0.0045 * S, 0.003 * S], 8, 6, { capEnds: true });
        animGroup.add(makeMesh(`twig_core_prong_${i + 1}`, pGeo, matGold));
        pGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0.002 * S, L.coreY, 0], {
        role: 'energy_core',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.85 }
    });
    const rawCoreGeo = new THREE.OctahedronGeometry(0.020 * S, 0);
    rawCoreGeo.scale(0.85, 1.45, 0.85);
    const coreGeo = makeFaceted(rawCoreGeo, true);
    const coreMesh = markNamedPart(makeMesh('twig_grace_core', coreGeo, matCore, false));
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    // 6. Optional Structure: Orbiting Gilded Ritual Halo (ring_1_pivot)
    if (hasRitualHalo) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.haloY, 0], {
            role: 'vfx_spinner',
            axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y' }
        });
        const haloOffset = makeOffsetGroup(ringPivot, 'halo_tilt_offset', { rot: [0.20, 0, -0.14] });
        const haloPts = [];
        const haloSegs = 28;
        for (let i = 0; i < haloSegs; i++) {
            const a = (i / haloSegs) * Math.PI * 2;
            haloPts.push([Math.cos(a) * L.rHaloInner, 0, Math.sin(a) * L.rHaloInner]);
        }
        const haloGeo = makeTaperedTube(haloPts, L.rHaloTube, 36, 8, { closed: true, profile: 'd_trim' });
        const haloMesh = markNamedPart(makeMesh('twig_ritual_halo', haloGeo, matHalo));
        haloMesh.userData.allowFloat = true;
        haloOffset.add(haloMesh);
        haloGeo.dispose();

        const jewelGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0), true);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const jewel = makeMesh(`twig_halo_stud_${i + 1}`, jewelGeo, matCore, false);
            jewel.position.set(Math.cos(a) * L.rHaloInner, 0, Math.sin(a) * L.rHaloInner);
            jewel.userData.allowFloat = true;
            haloOffset.add(jewel);
        }
        jewelGeo.dispose();
    }

    // 7. Optional Structure: Hanging Ritual Wax-Sealed Charm Tag
    if (hasWaxCharm) {
        const charmZ = L.rPlinthTop * 0.72;
        const charmTopY = L.knotY - 0.018 * S;
        const charmH = 0.068 * S;
        const charmW = 0.048 * S;

        const tetherPts = [
            [-0.004 * S, L.knotY - 0.002 * S, L.rStemMid * 1.48],
            [-0.004 * S, charmTopY + 0.008 * S, charmZ],
            [-0.004 * S, charmTopY - 0.008 * S, charmZ]
        ];
        const tetherGeo = makeTaperedTube(tetherPts, 0.0038 * S, 8, 6, { capEnds: true });
        animGroup.add(makeMesh('twig_charm_tether', tetherGeo, matGold));
        tetherGeo.dispose();

        const charmGeo = bakeConvexEdgeHighlight(makeRoundedBox(charmW, charmH, 0.009 * S, 0.003 * S, 2, 2.4));
        const charmMesh = markNamedPart(makeMesh('twig_wax_charm_tag', charmGeo, matParchment));
        charmMesh.position.set(-0.004 * S, charmTopY - charmH * 0.5, charmZ);
        charmMesh.rotation.x = -0.06;
        animGroup.add(charmMesh);
        charmGeo.dispose();

        mountSurfaceDecal('twig_charm_wax_seal_decal', charmMesh, decalSeal, [0.032 * S, 0.032 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    // 8. Hardware Interface Sockets & Physics Collider
    addSocket('pickup_center', animGroup, [0, L.totalH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, {
        name: 'col_sacrificial_golden_twig',
        type: 'capsule',
        axis: 'y',
        parentNode: animGroup,
        layer: 'pickup'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}