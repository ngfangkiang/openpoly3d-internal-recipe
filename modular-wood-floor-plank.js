// Asset: modular_wood_floor_plank | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Seamless 2.0m x 2.0m top-center modular wood floor plank tile with staggered boards,
// mortised underside joists, forged iron hardware, optional border/brass inlay, and night markers.

export const meta = {
    id: 'modular_wood_floor_plank',
    name: 'Modular Wood Floor Plank',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_floor', 'tiling_floor'],
    sceneTags: ['wood', 'floor', 'plank', 'modular', 'timber', 'building', 'cozy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'aged_walnut', 'weathered_pine', 'ash_manor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plankThickness: { type: 'number', group: 'proportion', default: 0.06, min: 0.04, max: 0.10, step: 0.02 },
        plankRows: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasIronBrackets: { type: 'boolean', group: 'structure', default: true },
        trimStyle: { type: 'select', group: 'structure', default: 'beveled_border', options: ['flush', 'beveled_border', 'brass_inlay'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Warm Oak Plank Floor', values: { colorway: 'warm_oak', accentColor: '', plankThickness: 0.06, plankRows: 5, hasIronBrackets: true, trimStyle: 'beveled_border', nightMode: false } },
        compact_min: { label: 'Slim Flush Pine', values: { colorway: 'weathered_pine', accentColor: '', plankThickness: 0.04, plankRows: 4, hasIronBrackets: false, trimStyle: 'flush', nightMode: false } },
        grand_max: { label: 'Grand Walnut Brass Inlay', values: { colorway: 'aged_walnut', accentColor: '#FF9E2C', plankThickness: 0.10, plankRows: 6, hasIronBrackets: true, trimStyle: 'brass_inlay', nightMode: false } },
        night_or_state: { label: 'Lit Manor Floor Night', values: { colorway: 'aged_walnut', accentColor: '#FF9E2C', plankThickness: 0.06, plankRows: 5, hasIronBrackets: true, trimStyle: 'brass_inlay', nightMode: true } },
        alt_silhouette: { label: 'Wide Ash Manor Deck', values: { colorway: 'ash_manor', accentColor: '#00E5FF', plankThickness: 0.08, plankRows: 4, hasIronBrackets: true, trimStyle: 'beveled_border', nightMode: false } }
    },
    relatedAssets: ['modular_timber_wall_2m', 'modular_wood_staircase_2m', 'modular_plank_bridge_2m', 'modular_wood_balcony_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeLatheProfile, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'aged_walnut', 'weathered_pine', 'ash_manor'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plankThickness = clamp(options.plankThickness, 0.04, 0.10, 0.06);
    const plankRows = clampInt(options.plankRows, 4, 6, 5);
    const hasIronBrackets = options.hasIronBrackets !== undefined ? Boolean(options.hasIronBrackets) : true;
    const trimStyle = pick(options.trimStyle, ['flush', 'beveled_border', 'brass_inlay'], 'beveled_border');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, plankThickness, plankRows, hasIronBrackets, trimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_oak: { woodA: '#A06E42', woodB: '#875933', subfloor: '#4F341E', border: '#6E4726', iron: '#383F49', brass: '#D4A24C', glow: '#FF9E2C' },
        aged_walnut: { woodA: '#6E4A2E', woodB: '#583A22', subfloor: '#382415', border: '#4A2F1B', iron: '#2F353E', brass: '#CFA049', glow: '#FF9E2C' },
        weathered_pine: { woodA: '#B8976A', woodB: '#9E7F56', subfloor: '#5C4A33', border: '#7C6242', iron: '#434B54', brass: '#C4A05A', glow: '#FFB84D' },
        ash_manor: { woodA: '#8E8477', woodB: '#776E62', subfloor: '#46413B', border: '#5D554B', iron: '#323842', brass: '#C9B178', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasBorder = trimStyle === 'beveled_border';
    const hasBrassInlay = trimStyle === 'brass_inlay';
    const borderDepth = hasBorder ? 0.088 : 0.0;

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        plankH: plankThickness,
        subfloorH: 0.036,
        joistH: 0.084,
        joistW: 0.096,
        plankGapZ: 0.010,
        plankGapX: 0.008,
        usableZ: 2.0 - borderDepth * 2,
        borderD: borderDepth,
        rStud: 0.042,
        rNail: 0.013,
        smooth: Math.min(2.65, Math.max(2.2, roleProfile.smoothness || 2.45)),
        totalDepth: plankThickness + 0.036 + 0.084
    });

    const matWoodA = makeMat('mat_plank_wood_a', 'wood_natural', {
        color: pal.woodA, roughness: 0.72, metalness: 0.03,
        aoYRange: [-L.totalDepth, 0.005], weathering: 'subtle'
    });
    const matWoodB = makeMat('mat_plank_wood_b', 'wood_natural', {
        color: pal.woodB, roughness: 0.76, metalness: 0.02,
        aoYRange: [-L.totalDepth, 0.005], weathering: 'subtle'
    });
    const matSubfloor = makeMat('mat_subfloor_timber', 'wood_natural', {
        color: pal.subfloor, roughness: 0.88, metalness: 0.02,
        aoYRange: [-L.totalDepth, 0.005]
    });
    const matBorder = makeMat('mat_border_wood', 'secondary_trim', {
        color: pal.border, roughness: 0.70, metalness: 0.03,
        microKind: 'wood', aoYRange: [-L.totalDepth, 0.005]
    });
    const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_inlay_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_floor_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalMarkMat = makeCanvasDecal('mat_decal_carpenter_mark', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(42, 24, 12, 0.52)';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.5);
        ctx.lineTo(w * 0.76, h * 0.5);
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.5, h * 0.76);
        ctx.stroke();
        ctx.fillStyle = 'rgba(42, 24, 12, 0.62)';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('2M OAK', w * 0.5, h * 0.37, w * 0.54);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('MK-I', w * 0.5, h * 0.65, w * 0.44);
    }, { width: 256, height: 256, roughness: 0.80, metalness: 0.02, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plank_wood_a) matByName.mat_plank_wood_a.color.set(p.woodA);
        if (matByName.mat_plank_wood_b) matByName.mat_plank_wood_b.color.set(p.woodB);
        if (matByName.mat_subfloor_timber) matByName.mat_subfloor_timber.color.set(p.subfloor);
        if (matByName.mat_border_wood) matByName.mat_border_wood.color.set(p.border);
        if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
        if (matByName.mat_inlay_brass) matByName.mat_inlay_brass.color.set(p.brass);
        if (matByName.mat_floor_glow) {
            matByName.mat_floor_glow.color.set(g);
            setDayEmissive(matByName.mat_floor_glow, g, 0.20);
            setNightEmissive(matByName.mat_floor_glow, g, 1.45);
        }
    });

    // Primary: Seamless 2.000m x 2.000m structural subfloor deck (flat mating faces on X & Z)
    const subfloorGeo = makeRoundedBox(L.tileW, L.subfloorH, L.tileD, 0.004, { segments: 1, smoothness: 2.4, flatAxes: ['x', 'z'] });
    const subfloorDeck = markNamedPart(makeMesh('subfloor_deck', subfloorGeo, matSubfloor));
    subfloorDeck.position.set(0, -L.plankH - L.subfloorH * 0.5, 0);
    animGroup.add(subfloorDeck);
    subfloorGeo.dispose();

    // Secondary: Underside structural joists and mortised cross-braces
    const joistXs = [-0.72, 0.0, 0.72];
    const joistGeo = makeRoundedBox(L.joistW, L.joistH + 0.010, 1.92, 0.010, 1, L.smooth);
    const joistCenterY = -L.plankH - L.subfloorH - L.joistH * 0.5 + 0.005;
    for (let i = 0; i < joistXs.length; i++) {
        const joist = markNamedPart(makeMesh(`joist_beam_${i + 1}`, joistGeo, matSubfloor));
        joist.position.set(joistXs[i], joistCenterY, 0);
        animGroup.add(joist);
    }
    joistGeo.dispose();

    const braceSpanX = 0.72 - L.joistW - 0.004;
    const braceGeo = makeRoundedBox(braceSpanX, L.joistH - 0.014, 0.068, 0.008, 1, L.smooth);
    const braceY = -L.plankH - L.subfloorH - (L.joistH - 0.014) * 0.5 + 0.006;
    const braceCoords = [
        ['fl', -0.36, 0.78], ['fr', 0.36, 0.78],
        ['bl', -0.36, -0.78], ['br', 0.36, -0.78]
    ];
    for (const [tag, bx, bz] of braceCoords) {
        const brace = makeMesh(`joist_cross_brace_${tag}`, braceGeo, matBorder);
        brace.position.set(bx, braceY, bz);
        animGroup.add(brace);
    }
    braceGeo.dispose();

    // Primary: Staggered floor plank courses (locked to x in [-1.0, +1.0] with flat X mating faces)
    const rowStepZ = L.usableZ / plankRows;
    const plankW_Z = rowStepZ - L.plankGapZ;
    const splitPattern = [-0.34, 0.28, -0.18, 0.36, -0.26, 0.16];
    const nailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rNail * 2, 0.010, L.rNail * 2, 0.003, 1, 2.5));
    let decalHostPlank = null;
    const decalRowIdx = Math.floor(plankRows * 0.5);

    for (let r = 0; r < plankRows; r++) {
        const zCenter = -L.usableZ * 0.5 + rowStepZ * (r + 0.5);
        const splitX = splitPattern[r % splitPattern.length];
        const leftLen = (splitX - L.plankGapX * 0.5) - (-1.0);
        const rightLen = 1.0 - (splitX + L.plankGapX * 0.5);
        const leftCenterX = -1.0 + leftLen * 0.5;
        const rightCenterX = 1.0 - rightLen * 0.5;

        const segments = [
            { side: 'l', len: leftLen, cx: leftCenterX, mat: (r % 2 === 0 ? matWoodA : matWoodB) },
            { side: 'r', len: rightLen, cx: rightCenterX, mat: (r % 2 === 0 ? matWoodB : matWoodA) }
        ];

        for (const seg of segments) {
            const topRelief = -rand() * 0.003;
            const segH = L.plankH + 0.008 + topRelief;
            const pGeo = bakeConvexEdgeHighlight(
                makeRoundedBox(seg.len, segH, plankW_Z, 0.009, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
                0.08
            );
            const plank = markNamedPart(makeMesh(`floor_plank_r${r + 1}_${seg.side}`, pGeo, seg.mat));
            plank.position.set(seg.cx, topRelief - segH * 0.5, zCenter);
            animGroup.add(plank);
            pGeo.dispose();

            if (r === decalRowIdx && seg.side === 'r') {
                decalHostPlank = plank;
            }
        }

        // Tertiary: Forged iron square-head nails flanking each staggered butt joint
        const nailXLeft = splitX - L.plankGapX * 0.5 - 0.042;
        const nailXRight = splitX + L.plankGapX * 0.5 + 0.042;
        const nailOffZ = plankW_Z * 0.24;
        for (const [ni, nx, nz] of [[1, nailXLeft, zCenter - nailOffZ], [2, nailXRight, zCenter + nailOffZ]]) {
            const nail = makeMesh(`plank_nail_r${r + 1}_${ni}`, nailGeo, matIron);
            nail.position.set(nx, -0.0025, nz);
            nail.rotation.y = (rand() - 0.5) * 0.35;
            animGroup.add(nail);
        }
    }
    nailGeo.dispose();

    // Secondary: Trim styles (beveled perimeter runners or recessed brass inlay)
    if (hasBorder) {
        const borderGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(1.992, L.plankH + 0.010, L.borderD - 0.008, 0.010, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
            0.09
        );
        for (const [tag, sgn] of [['front', 1], ['back', -1]]) {
            const borderMesh = markNamedPart(makeMesh(`border_trim_${tag}`, borderGeo, matBorder));
            borderMesh.position.set(0, 0.001 - (L.plankH + 0.010) * 0.5, sgn * (1.0 - L.borderD * 0.5));
            animGroup.add(borderMesh);
        }
        borderGeo.dispose();
    } else if (hasBrassInlay) {
        const inlayLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.86, 0.010, 0.022, 0.003, 1, 2.6));
        for (const [tag, bz] of [['front', 0.84], ['back', -0.84]]) {
            const strip = markNamedPart(makeMesh(`brass_inlay_${tag}`, inlayLongGeo, matBrass));
            strip.position.set(0, -0.003, bz);
            animGroup.add(strip);
        }
        inlayLongGeo.dispose();

        const medallionGeo = makeLatheProfile([
            [0, 0], [0.052, 0], [0.056, 0.005], [0.044, 0.010], [0, 0.010]
        ], 12);
        for (const [idx, mx, mz] of [[1, -0.84, 0.84], [2, 0.84, 0.84], [3, -0.84, -0.84], [4, 0.84, -0.84]]) {
            const med = makeMesh(`brass_medallion_${idx}`, medallionGeo, matBrass);
            med.position.set(mx, -0.0075, mz);
            animGroup.add(med);
        }
        medallionGeo.dispose();
    }

    // Secondary: Optional forged iron corner brackets & transverse tie-strap
    if (hasIronBrackets) {
        const cornerArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.010, 0.044, 0.004, 1, 2.6));
        const cornerSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.010, 0.18, 0.004, 1, 2.6));
        const corners = [
            ['fl', -1, 1], ['fr', 1, 1], ['bl', -1, -1], ['br', 1, -1]
        ];
        for (const [tag, sx, sz] of corners) {
            const armX = markNamedPart(makeMesh(`iron_bracket_x_${tag}`, cornerArmGeo, matIron));
            armX.position.set(sx * 0.82, -0.0025, sz * 0.90);
            const armZ = makeMesh(`iron_bracket_z_${tag}`, cornerSideGeo, matIron);
            armZ.position.set(sx * 0.908, -0.0028, sz * 0.80);
            animGroup.add(armX, armZ);
        }
        cornerArmGeo.dispose();
        cornerSideGeo.dispose();

        const tieStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058, 0.010, 1.74, 0.004, 1, 2.6));
        const tieStrap = markNamedPart(makeMesh('iron_tie_strap_mid', tieStrapGeo, matIron));
        tieStrap.position.set(0, -0.0022, 0);
        animGroup.add(tieStrap);
        tieStrapGeo.dispose();
    }

    // Tertiary: Flush brass-ringed floor lantern studs for night accent (<= 10% emissive rule)
    const studBezelGeo = makeLatheProfile([
        [0, 0], [L.rStud, 0], [L.rStud, 0.007], [L.rStud * 0.82, 0.010], [0, 0.010]
    ], 12);
    const studCoreGeo = makeLatheProfile([
        [0, 0], [L.rStud * 0.56, 0], [L.rStud * 0.56, 0.008], [L.rStud * 0.42, 0.011], [0, 0.011]
    ], 10);
    for (const [si, sx, sz] of [[1, -0.54, 0.54], [2, 0.54, -0.54]]) {
        const bezel = markNamedPart(makeMesh(`floor_stud_bezel_${si}`, studBezelGeo, matBrass));
        bezel.position.set(sx, -0.0075, sz);
        const core = makeMesh(`floor_stud_core_${si}`, studCoreGeo, matGlow, false);
        core.position.set(sx, -0.0070, sz);
        animGroup.add(bezel, core);
    }
    studBezelGeo.dispose();
    studCoreGeo.dispose();

    // Tertiary: Burned-in carpenter guild stamp decal on center plank
    if (decalHostPlank) {
        mountSurfaceDecal('decal_carpenter_mark', decalHostPlank, decalMarkMat, [0.22, 0.22], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    // Standard modular 2m snap sockets & center placement socket
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_wood_floor_plank', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}