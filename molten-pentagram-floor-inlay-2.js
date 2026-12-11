// Asset: molten_pentagram_floor_inlay | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked top-center floor tile, static_diorama)
// Features: Beveled obsidian deck, 5-point forged-iron pentagram inlay, recessed molten magma channels, rune sigil & corner ember braziers.

export const meta = {
    id: 'molten_pentagram_floor_inlay',
    name: 'Molten Pentagram Floor Inlay',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'floor_tile', 'molten_inlay', 'tiling_floor'],
    sceneTags: ['dungeon', 'floor', 'modular', 'pentagram', 'molten', 'lava', 'arcane', 'inlay'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'basalt_ember', 'crypt_brimstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.34, step: 0.02 },
        inlayRadius: { type: 'number', group: 'proportion', default: 0.78, min: 0.66, max: 0.86, step: 0.04 },
        hasCornerBraziers: { type: 'boolean', group: 'structure', default: true },
        hasRuneRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Obsidian Magma Seal', values: { colorway: 'obsidian_magma', accentColor: '', slabDepth: 0.24, inlayRadius: 0.78, hasCornerBraziers: true, hasRuneRing: true, nightMode: false } },
        compact_min: { label: 'Bare Recessed Tile', values: { colorway: 'obsidian_magma', accentColor: '', slabDepth: 0.18, inlayRadius: 0.66, hasCornerBraziers: false, hasRuneRing: false, nightMode: false } },
        grand_max: { label: 'Deep Basalt Sanctum', values: { colorway: 'basalt_ember', accentColor: '', slabDepth: 0.34, inlayRadius: 0.86, hasCornerBraziers: true, hasRuneRing: true, nightMode: false } },
        night_or_state: { label: 'Awakened Magma Night', values: { colorway: 'obsidian_magma', accentColor: '#FF5E1A', slabDepth: 0.26, inlayRadius: 0.80, hasCornerBraziers: true, hasRuneRing: true, nightMode: true } },
        alt_silhouette: { label: 'Brimstone Rune Floor', values: { colorway: 'crypt_brimstone', accentColor: '#B8FF2C', slabDepth: 0.28, inlayRadius: 0.74, hasCornerBraziers: false, hasRuneRing: true, nightMode: false } }
    },
    relatedAssets: ['obsidian_brazier_pillar', 'infernal_iron_portcullis', 'molten_slag_runway_tile', 'arcane_summoning_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, registerStyleUpdater, registerMaterialEffect,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeVfxAlphaGradient, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'basalt_ember', 'crypt_brimstone'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabDepth = clamp(options.slabDepth, 0.18, 0.34, 0.24);
    const inlayRadius = clamp(options.inlayRadius, 0.66, 0.86, 0.78);
    const hasCornerBraziers = options.hasCornerBraziers !== undefined ? Boolean(options.hasCornerBraziers) : true;
    const hasRuneRing = options.hasRuneRing !== undefined ? Boolean(options.hasRuneRing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabDepth, inlayRadius, hasCornerBraziers, hasRuneRing, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_magma: { stone: '#363A44', trim: '#252830', iron: '#3E434E', brass: '#C48E44', magma: '#FF6A1A', crust: '#5A2414' },
        basalt_ember: { stone: '#4B4E56', trim: '#34373F', iron: '#484D58', brass: '#D49E48', magma: '#FF8C24', crust: '#6B2F18' },
        crypt_brimstone: { stone: '#3C4642', trim: '#29322E', iron: '#3A4240', brass: '#B6A44C', magma: '#A8F028', crust: '#2F4D1A' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const phi = (1 + Math.sqrt(5)) * 0.5;
    const rOuterRing = inlayRadius;
    const rChannelOuter = inlayRadius - 0.032;
    const rChannelInner = inlayRadius - 0.078;
    const rStarOuter = inlayRadius - 0.088;
    const rPentInner = rStarOuter / (phi * phi);

    const L = strictLayout({
        tileW: 2.0,
        slabDepth,
        curbW: 0.13,
        curbH: 0.040,
        subTopY: -0.040,
        rOuterRing,
        rChannelOuter,
        rChannelInner,
        rStarOuter,
        rPentInner,
        rCenterSeal: rPentInner * 0.72,
        brazierPos: 0.81,
        rBrazier: 0.105,
        smoothness: roleProfile.smoothness || 2.4
    });

    const makeCirclePts = (radius, segs, clockwise = false) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2 * (clockwise ? -1 : 1);
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const makeStarVertex = (idx, radius, offsetRad = 0) => {
        const a = Math.PI * 0.5 + idx * ((Math.PI * 2) / 5) + offsetRad;
        return [Math.cos(a) * radius, Math.sin(a) * radius];
    };

    const matStone = makeMat('mat_inlay_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [-L.slabDepth, 0.04]
    });
    const matTrimStone = makeMat('mat_inlay_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle',
        aoYRange: [-L.slabDepth, 0.04]
    });
    const matIron = makeMat('mat_inlay_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', aoYRange: [-L.slabDepth, 0.16]
    });
    const matBrass = makeMat('mat_inlay_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matCrust = makeMat('mat_inlay_crust', 'stone_mineral', {
        color: pal.crust, roughness: 0.78, metalness: 0.06, microKind: 'stone'
    });

    const lavaTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 128, wrap: 'repeat', seed: 19,
        colorRamp: [pal.crust, magmaHex, '#FFE27A', '#FFFFFF']
    });
    lavaTex.repeat.set(3, 3);

    const matMolten = makeMat('mat_inlay_molten', 'emissive_core', {
        color: magmaHex, map: lavaTex, roughness: 0.18, metalness: 0.05,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.75 : 0.72,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.72,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    registerMaterialEffect(matMolten, { scrollUV: [0.018, 0.012], pulseHz: 0.55, pulseAmpRange: [0.84, 1.16] });

    const decalSigilMat = makeCanvasDecal('mat_pentagram_sigil', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = magmaHex;
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const a1 = -Math.PI * 0.5 + (i * Math.PI * 2) / 5;
            const a2 = -Math.PI * 0.5 + (((i + 2) % 5) * Math.PI * 2) / 5;
            ctx.moveTo(cx + Math.cos(a1) * rMax * 0.72, cy + Math.sin(a1) * rMax * 0.72);
            ctx.lineTo(cx + Math.cos(a2) * rMax * 0.72, cy + Math.sin(a2) * rMax * 0.72);
        }
        ctx.stroke();

        ctx.fillStyle = pal.brass;
        for (let i = 0; i < 10; i++) {
            const a = (i / 10) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rMax * 0.89, cy + Math.sin(a) * rMax * 0.89, w * 0.016, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        width: 512, height: 512, clipCircle: true, transparent: true, alphaTest: 0.12,
        roughness: 0.34, metalness: 0.45,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.35,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const m = rHex(applied.accentColor, p.magma);
        if (matByName.mat_inlay_stone) matByName.mat_inlay_stone.color.set(p.stone);
        if (matByName.mat_inlay_trim) matByName.mat_inlay_trim.color.set(p.trim);
        if (matByName.mat_inlay_iron) matByName.mat_inlay_iron.color.set(p.iron);
        if (matByName.mat_inlay_brass) matByName.mat_inlay_brass.color.set(p.brass);
        if (matByName.mat_inlay_crust) matByName.mat_inlay_crust.color.set(p.crust);
        if (matByName.mat_inlay_molten) {
            matByName.mat_inlay_molten.color.set(m);
            setDayEmissive(matByName.mat_inlay_molten, m, 0.72);
            setNightEmissive(matByName.mat_inlay_molten, m, 1.75);
        }
        if (matByName.mat_pentagram_sigil) {
            setDayEmissive(matByName.mat_pentagram_sigil, m, 0.35);
            setNightEmissive(matByName.mat_pentagram_sigil, m, 1.15);
        }
    });

    // 1. Primary 2.000m Locked Foundation Slab & Perimeter Mating Curbs
    const subH = L.slabDepth - L.curbH;
    const subBaseGeo = makeRoundedBox(L.tileW, subH, L.tileW, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    const subBase = markNamedPart(makeMesh('floor_sub_base', subBaseGeo, matStone));
    subBase.position.set(0, L.subTopY - subH * 0.5, 0);
    animGroup.add(subBase);

    const curbNSGeo = makeRoundedBox(L.tileW, L.curbH, L.curbW, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    for (const [tag, sz] of [['n', -1], ['s', 1]]) {
        const curb = markNamedPart(makeMesh(`floor_curb_${tag}`, curbNSGeo, matTrimStone));
        curb.position.set(0, -L.curbH * 0.5, sz * (1.0 - L.curbW * 0.5));
        animGroup.add(curb);
    }
    curbNSGeo.dispose();

    const innerSpan = L.tileW - L.curbW * 2;
    const curbEWGeo = makeRoundedBox(L.curbW, L.curbH, innerSpan, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    for (const [tag, sx] of [['w', -1], ['e', 1]]) {
        const curb = markNamedPart(makeMesh(`floor_curb_${tag}`, curbEWGeo, matTrimStone));
        curb.position.set(sx * (1.0 - L.curbW * 0.5), -L.curbH * 0.5, 0);
        animGroup.add(curb);
    }
    curbEWGeo.dispose();

    // 4 Corner Spandrel Flagstones (strictly inboard of curb, zero coplanar overlap with ring)
    const innerEdge = 1.0 - L.curbW - 0.004;
    const cornerSigns = [[-1, -1, 'nw'], [1, -1, 'ne'], [-1, 1, 'sw'], [1, 1, 'se']];
    for (const [sx, sz, tag] of cornerSigns) {
        const pts = [];
        const arcSegs = 6;
        const aStart = Math.atan2(sz * 0.12, sx * innerEdge);
        const aEnd = Math.atan2(sz * innerEdge, sx * 0.12);
        pts.push([sx * innerEdge, sz * innerEdge]);
        for (let i = 0; i <= arcSegs; i++) {
            const t = i / arcSegs;
            const a = aEnd + (aStart - aEnd) * t;
            const rArc = L.rOuterRing + 0.006;
            const px = Math.cos(a) * rArc;
            const pz = Math.sin(a) * rArc;
            pts.push([sx > 0 ? Math.min(innerEdge, Math.max(0.08, px)) : Math.max(-innerEdge, Math.min(-0.08, px)),
                sz > 0 ? Math.min(innerEdge, Math.max(0.08, pz)) : Math.max(-innerEdge, Math.min(-0.08, pz))]);
        }
        const spGeo = makeBeveledExtrude(pts, 0.032, 0.005, { axis: 'y', bevelSegments: 2 });
        const sp = markNamedPart(makeMesh(`corner_spandrel_${tag}`, spGeo, matStone));
        sp.position.set(0, -0.022 + (rand() - 0.5) * 0.002, 0);
        animGroup.add(sp);
    }

    // 4 Cardinal Lava Relief Vents (bridging outer ring to perimeter curb)
    const ventLen = Math.max(0.06, innerEdge - L.rOuterRing + 0.02);
    const ventFrameGeo = makeRoundedBox(0.14, 0.030, ventLen, 0.006, 1, 2.4);
    const ventLavaGeo = makeRoundedBox(0.052, 0.018, ventLen - 0.028, 0.004, 1, 2.2);
    const cardinals = [
        ['n', 0, -(L.rOuterRing + ventLen * 0.5 - 0.01), 0],
        ['s', 0, (L.rOuterRing + ventLen * 0.5 - 0.01), 0],
        ['w', -(L.rOuterRing + ventLen * 0.5 - 0.01), 0, Math.PI * 0.5],
        ['e', (L.rOuterRing + ventLen * 0.5 - 0.01), 0, Math.PI * 0.5]
    ];
    for (const [tag, vx, vz, ry] of cardinals) {
        const vf = makeMesh(`cardinal_vent_frame_${tag}`, ventFrameGeo, matIron);
        vf.position.set(vx, -0.014, vz);
        vf.rotation.y = ry;
        const vl = makeMesh(`cardinal_vent_lava_${tag}`, ventLavaGeo, matMolten, false);
        vl.position.set(vx, -0.005, vz);
        vl.rotation.y = ry;
        animGroup.add(vf, vl);
    }
    ventFrameGeo.dispose();
    ventLavaGeo.dispose();

    // 2. Molten Basin Bed & Outer Forged-Iron Containment Ring
    const basinGeo = makeBeveledExtrude(makeCirclePts(L.rOuterRing - 0.006, 28, false), 0.018, 0.002, { axis: 'y', bevelSegments: 1 });
    const basinBed = markNamedPart(makeMesh('molten_basin_bed', basinGeo, matCrust));
    basinBed.position.set(0, -0.034, 0);
    animGroup.add(basinBed);

    const outerRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCirclePts(L.rOuterRing + 0.014, 30, false),
        0.044, 0.007,
        { axis: 'y', bevelSegments: 2, holes: [makeCirclePts(L.rChannelOuter, 30, true)] }
    ));
    const outerRing = markNamedPart(makeMesh('inlay_outer_ring', outerRingGeo, matIron));
    outerRing.position.set(0, -0.010, 0);
    animGroup.add(outerRing);

    const moltenRingGeo = makeBeveledExtrude(
        makeCirclePts(L.rChannelOuter + 0.004, 30, false),
        0.016, 0.002,
        { axis: 'y', bevelSegments: 1, holes: [makeCirclePts(L.rChannelInner - 0.004, 30, true)] }
    );
    const moltenRing = markNamedPart(makeMesh('molten_ring_channel', moltenRingGeo, matMolten, false));
    moltenRing.position.set(0, -0.018, 0);
    animGroup.add(moltenRing);

    const innerRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCirclePts(L.rChannelInner + 0.004, 30, false),
        0.038, 0.005,
        { axis: 'y', bevelSegments: 2, holes: [makeCirclePts(L.rStarOuter - 0.008, 30, true)] }
    ));
    const innerRim = markNamedPart(makeMesh('inlay_inner_rim', innerRimGeo, matBrass));
    innerRim.position.set(0, -0.013, 0);
    animGroup.add(innerRim);

    // 3. Geometric 5-Point Pentagram (Zero-Overlap Decomposition: 5 Outer Star Arms + 5 Interstitial Stone Wedges + Central Pentagon Seal)
    const pentOuterPts = [];
    const pentMoatOuter = [];
    const pentSealPts = [];
    for (let i = 0; i < 5; i++) {
        pentOuterPts.push(makeStarVertex(i, L.rPentInner + 0.014, Math.PI / 5));
        pentMoatOuter.push(makeStarVertex(i, L.rPentInner - 0.016, Math.PI / 5));
        pentSealPts.push(makeStarVertex(i, L.rCenterSeal, Math.PI / 5));
    }

    const centerFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pentOuterPts, 0.036, 0.005, { axis: 'y', bevelSegments: 2, holes: [pentMoatOuter.slice().reverse()] }));
    const centerFrame = markNamedPart(makeMesh('pentagram_center_frame', centerFrameGeo, matIron));
    centerFrame.position.set(0, -0.012, 0);
    animGroup.add(centerFrame);

    const centerMoatGeo = makeBeveledExtrude(pentMoatOuter, 0.014, 0.002, { axis: 'y', bevelSegments: 1 });
    const centerMoat = markNamedPart(makeMesh('molten_center_moat', centerMoatGeo, matMolten, false));
    centerMoat.position.set(0, -0.018, 0);
    animGroup.add(centerMoat);

    const centerSealGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pentSealPts, 0.034, 0.006, { axis: 'y', bevelSegments: 2 }));
    const centerSeal = markNamedPart(makeMesh('pentagram_center_seal', centerSealGeo, matTrimStone));
    centerSeal.position.set(0, -0.009, 0);
    animGroup.add(centerSeal);

    // 5 Non-Overlapping Star Point Arms (Forged-Iron Frame + Recessed Glowing Molten Channel)
    for (let i = 0; i < 5; i++) {
        const tip = makeStarVertex(i, L.rStarOuter - 0.004, 0);
        const baseL = makeStarVertex((i + 4) % 5, L.rPentInner + 0.006, Math.PI / 5);
        const baseR = makeStarVertex(i, L.rPentInner + 0.006, Math.PI / 5);
        const armFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([baseL, tip, baseR], 0.034, 0.005, { axis: 'y', bevelSegments: 2 }));
        const armFrame = markNamedPart(makeMesh(`star_point_frame_${i + 1}`, armFrameGeo, matIron));
        armFrame.position.set(0, -0.013, 0);
        animGroup.add(armFrame);

        const tipIn = makeStarVertex(i, L.rStarOuter - 0.072, 0);
        const baseLIn = makeStarVertex((i + 4) % 5, L.rPentInner + 0.034, Math.PI / 5 + 0.14);
        const baseRIn = makeStarVertex(i, L.rPentInner + 0.034, Math.PI / 5 - 0.14);
        const armLavaGeo = makeBeveledExtrude([baseLIn, tipIn, baseRIn], 0.016, 0.002, { axis: 'y', bevelSegments: 1 });
        const armLava = makeMesh(`star_point_lava_${i + 1}`, armLavaGeo, matMolten, false);
        armLava.position.set(0, -0.001, 0);
        animGroup.add(armLava);

        // Interstitial Carved Obsidian Stone Wedge between Star Points
        const wTipA = makeStarVertex(i, L.rStarOuter - 0.022, 0.18);
        const wTipB = makeStarVertex((i + 1) % 5, L.rStarOuter - 0.022, -0.18);
        const wInner = makeStarVertex(i, L.rPentInner + 0.034, Math.PI / 5);
        const wMidArc = makeStarVertex(i, L.rStarOuter - 0.014, Math.PI / 5);
        const wedgeGeo = makeBeveledExtrude([wInner, wTipA, wMidArc, wTipB], 0.030, 0.005, { axis: 'y', bevelSegments: 2 });
        const wedge = makeMesh(`inlay_stone_wedge_${i + 1}`, wedgeGeo, matStone);
        wedge.position.set(0, -0.017, 0);
        animGroup.add(wedge);
    }

    // 4. Optional Structure Knob A: Arcane Rune Ring, Vertex Clamps & Central Sigil Decal
    if (hasRuneRing) {
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.034, 0.11, 0.008, 1, 2.5));
        const collarGeo = makeRoundedBox(0.16, 0.022, 0.044, 0.006, 1, 2.4);
        for (let i = 0; i < 5; i++) {
            const ang = Math.PI * 0.5 + i * ((Math.PI * 2) / 5);
            const cl = markNamedPart(makeMesh(`vertex_clamp_${i + 1}`, clampGeo, matBrass));
            cl.position.set(Math.cos(ang) * (L.rOuterRing - 0.008), 0.005, Math.sin(ang) * (L.rOuterRing - 0.008));
            cl.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(cl);

            const midAng = ang + Math.PI / 5;
            const col = makeMesh(`rune_collar_${i + 1}`, collarGeo, matBrass);
            col.position.set(Math.cos(midAng) * (L.rOuterRing + 0.002), 0.004, Math.sin(midAng) * (L.rOuterRing + 0.002));
            col.rotation.y = -midAng + Math.PI * 0.5;
            animGroup.add(col);
        }
        clampGeo.dispose();
        collarGeo.dispose();

        const sealDiam = L.rCenterSeal * 1.56;
        mountSurfaceDecal('decal_arcane_sigil', centerSeal, decalSigilMat, [sealDiam, sealDiam], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 5. Optional Structure Knob B: 4 Low-Profile Corner Ember Braziers (Strictly Inboard of 2.000m Grid)
    if (hasCornerBraziers) {
        const brazierProfile = [
            [0.00, 0.00], [L.rBrazier * 0.88, 0.00], [L.rBrazier * 0.96, 0.024],
            [L.rBrazier * 0.72, 0.044], [L.rBrazier * 1.00, 0.088], [L.rBrazier * 0.92, 0.112],
            [L.rBrazier * 0.76, 0.112], [L.rBrazier * 0.66, 0.068], [0.00, 0.064]
        ];
        const bowlGeo = makeLatheProfile(brazierProfile, 12, null, 35);
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBrazier * 2.05, 0.030, L.rBrazier * 2.05, 0.008, 1, 2.5));
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(L.rBrazier * 0.54, 1));
        emberGeo.scale(1.0, 0.52, 1.0);

        for (const [sx, sz, tag] of cornerSigns) {
            const bx = sx * L.brazierPos;
            const bz = sz * L.brazierPos;
            const plinth = makeMesh(`brazier_plinth_${tag}`, plinthGeo, matTrimStone);
            plinth.position.set(bx, -0.006, bz);
            const bowl = markNamedPart(makeMesh(`corner_brazier_${tag}`, bowlGeo, matIron));
            bowl.position.set(bx, 0.004, bz);
            const ember = makeMesh(`corner_ember_${tag}`, emberGeo, matMolten, false);
            ember.position.set(bx, 0.094, bz);
            ember.rotation.y = rand() * Math.PI;
            animGroup.add(plinth, bowl, ember);
        }
        bowlGeo.dispose();
        plinthGeo.dispose();
        emberGeo.dispose();
    }

    // 6. Tertiary Perimeter Anchor Rivets (Strictly Inboard at ±0.92m)
    const rivetGeo = new THREE.CylinderGeometry(0.020, 0.026, 0.018, 6);
    const rivetCoords = [
        [-0.56, -0.92], [0.56, -0.92], [-0.56, 0.92], [0.56, 0.92],
        [-0.92, -0.56], [-0.92, 0.56], [0.92, -0.56], [0.92, 0.56]
    ];
    for (let i = 0; i < rivetCoords.length; i++) {
        const rv = makeMesh(`curb_rivet_${i + 1}`, rivetGeo, matBrass);
        rv.position.set(rivetCoords[i][0], 0.003, rivetCoords[i][1]);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // 7. Standard 2m Modular Snap Sockets & Physics Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0.010, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(subBase, { name: 'col_floor_slab', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}