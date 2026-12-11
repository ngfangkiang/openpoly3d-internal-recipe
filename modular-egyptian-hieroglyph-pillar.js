// Asset: modular_egyptian_hieroglyph_pillar | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Egyptian Hypostyle Hieroglyph Pillar Module (Static Diorama · 3-Tier Stylobate / Papyrus Shaft / Cavetto Cornice)
export const meta = {
    id: 'modular_egyptian_hieroglyph_pillar',
    name: 'Modular Egyptian Hieroglyph Pillar',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_colonnade', 'hieroglyph_landmark'],
    sceneTags: ['egyptian', 'hieroglyph', 'pillar', 'temple', 'modular', 'colonnade', 'royal', 'ancient'],
    region: ['egypt', 'mena'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sandstone_gold', options: ['sandstone_gold', 'limestone_lapis', 'obsidian_tomb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        capitalStyle: { type: 'select', group: 'structure', default: 'lotus_bell', options: ['lotus_bell', 'hathor_shrine', 'stepped_abacus'] },
        hasBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Karnak Lotus Pillar', values: { colorway: 'sandstone_gold', accentColor: '', pillarHeight: 3.0, capitalStyle: 'lotus_bell', hasBrazier: true, nightMode: false } },
        compact_min: { label: 'Compact Tomb Column', values: { colorway: 'sandstone_gold', accentColor: '', pillarHeight: 2.6, capitalStyle: 'stepped_abacus', hasBrazier: false, nightMode: false } },
        grand_max: { label: 'Grand Hathor Shrine', values: { colorway: 'limestone_lapis', accentColor: '', pillarHeight: 3.4, capitalStyle: 'hathor_shrine', hasBrazier: true, nightMode: false } },
        night_or_state: { label: 'Obsidian Sanctum Night', values: { colorway: 'obsidian_tomb', accentColor: '#00E5FF', pillarHeight: 3.0, capitalStyle: 'hathor_shrine', hasBrazier: true, nightMode: true } },
        alt_silhouette: { label: 'Lapis Hypostyle Tall', values: { colorway: 'limestone_lapis', accentColor: '#D4A24C', pillarHeight: 3.2, capitalStyle: 'lotus_bell', hasBrazier: false, nightMode: false } }
    },
    relatedAssets: ['egyptian_temple_arch_wall', 'egyptian_sandstone_floor_tile', 'egyptian_anubis_brazier', 'egyptian_obelisk_monument'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sandstone_gold', 'limestone_lapis', 'obsidian_tomb'], 'sandstone_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 2.6, 3.4, 3.0);
    const capitalStyle = pick(options.capitalStyle, ['lotus_bell', 'hathor_shrine', 'stepped_abacus'], 'lotus_bell');
    const hasBrazier = options.hasBrazier !== undefined ? Boolean(options.hasBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pillarHeight, capitalStyle, hasBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sandstone_gold: { stone: '#D6B37C', trim: '#A6814E', inlay: '#1E5A8A', gold: '#D4A24C', bronze: '#6E4C2E', glyphBg: '#C49F68', glyphInk: '#5E3C1D', glow: '#FF9E2C' },
        limestone_lapis: { stone: '#E4D8C3', trim: '#B3A287', inlay: '#245299', gold: '#DFB15B', bronze: '#5A4A3A', glyphBg: '#D4C6AD', glyphInk: '#1E437A', glow: '#FF9E2C' },
        obsidian_tomb: { stone: '#4B505A', trim: '#323740', inlay: '#1B6E75', gold: '#CFA049', bronze: '#3E362E', glyphBg: '#3D424C', glyphInk: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.sandstone_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stylobateH = 0.16;
    const plinthH = 0.24;
    const baseTorusH = 0.14;
    const corniceH = 0.24;
    const architraveH = 0.24;
    const abacusH = 0.12;
    const capitalH = capitalStyle === 'stepped_abacus' ? 0.30 : 0.44;
    const shaftY0 = stylobateH + plinthH + baseTorusH - 0.02;
    const capitalY0 = pillarHeight - corniceH - architraveH - abacusH - capitalH + 0.02;
    const shaftH = capitalY0 - shaftY0 + 0.04;

    const L = strictLayout({
        wallW: 2.0,
        wallH: pillarHeight,
        stylobateH,
        stylobateD: 1.06,
        plinthW: 1.02,
        plinthH,
        baseTorusH,
        rBaseTorus: 0.44,
        rShaftBot: 0.34,
        rShaftMid: 0.32,
        rShaftTop: 0.28,
        shaftY0,
        shaftH,
        capitalY0,
        capitalH,
        abacusH,
        abacusW: 0.94,
        architraveH,
        architraveD: 0.86,
        corniceH,
        corniceD: 1.02,
        rBrazier: 0.14,
        insetHalfW: 0.994
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matStone = makeMat('mat_egypt_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_egypt_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matLapis = makeMat('mat_egypt_lapis', 'secondary_trim', {
        color: pal.inlay, roughness: 0.44, metalness: 0.08, aoYRange: [0, L.wallH]
    });
    const matGold = makeMat('mat_egypt_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBronze = makeMat('mat_egypt_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_egypt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalCartouche = makeCanvasDecal('mat_egypt_cartouche', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.glyphBg, primaryColor: pal.glyphInk, accentColor: pal.gold, transparentBg: false
        });
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = Math.max(4, w * 0.032);
        const pad = w * 0.09;
        const r = (w - pad * 2) * 0.5;
        ctx.beginPath();
        ctx.arc(w * 0.5, pad + r, r, Math.PI, 0);
        ctx.lineTo(w - pad, h - pad - r * 0.65);
        ctx.arc(w * 0.5, h - pad - r * 0.65, r, 0, Math.PI);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = pal.glyphInk;
        ctx.fillRect(pad * 0.8, h - pad * 0.95, w - pad * 1.6, h * 0.025);

        const drawAnkh = (cx, cy, s) => {
            ctx.strokeStyle = pal.glyphInk;
            ctx.lineWidth = Math.max(4, s * 0.16);
            ctx.beginPath();
            ctx.ellipse(cx, cy - s * 0.45, s * 0.26, s * 0.34, 0, 0, Math.PI * 2);
            ctx.moveTo(cx - s * 0.48, cy + s * 0.02);
            ctx.lineTo(cx + s * 0.48, cy + s * 0.02);
            ctx.moveTo(cx, cy - s * 0.10);
            ctx.lineTo(cx, cy + s * 0.78);
            ctx.stroke();
        };
        const drawEye = (cx, cy, s) => {
            ctx.strokeStyle = pal.inlay;
            ctx.lineWidth = Math.max(4, s * 0.14);
            ctx.beginPath();
            ctx.moveTo(cx - s * 0.58, cy);
            ctx.quadraticCurveTo(cx, cy - s * 0.42, cx + s * 0.58, cy);
            ctx.quadraticCurveTo(cx, cy + s * 0.34, cx - s * 0.58, cy);
            ctx.stroke();
            ctx.fillStyle = pal.gold;
            ctx.beginPath();
            ctx.arc(cx, cy, s * 0.18, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(cx, cy + s * 0.22);
            ctx.lineTo(cx - s * 0.08, cy + s * 0.55);
            ctx.stroke();
        };
        const drawWaves = (cx, cy, s) => {
            ctx.strokeStyle = pal.inlay;
            ctx.lineWidth = Math.max(3, s * 0.12);
            for (let row = -1; row <= 1; row++) {
                ctx.beginPath();
                const ry = cy + row * s * 0.22;
                for (let i = 0; i <= 6; i++) {
                    const px = cx - s * 0.54 + (i / 6) * s * 1.08;
                    const py = ry + (i % 2 === 0 ? -s * 0.07 : s * 0.07);
                    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                }
                ctx.stroke();
            }
        };
        drawEye(w * 0.5, h * 0.25, w * 0.46);
        drawAnkh(w * 0.5, h * 0.52, w * 0.42);
        drawWaves(w * 0.5, h * 0.76, w * 0.48);
    }, { width: 256, height: 512, roughness: 0.78, metalness: 0.08, transparent: false });

    const decalWingedSun = makeCanvasDecal('mat_egypt_winged_sun', (ctx, w, h) => {
        ctx.fillStyle = pal.trim;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = Math.max(3, h * 0.045);
        ctx.strokeRect(w * 0.03, h * 0.08, w * 0.94, h * 0.84);

        for (const sgn of [-1, 1]) {
            for (let tier = 0; tier < 3; tier++) {
                ctx.fillStyle = tier === 1 ? pal.inlay : pal.gold;
                ctx.beginPath();
                const yTop = h * (0.28 + tier * 0.15);
                const len = w * (0.39 - tier * 0.06);
                ctx.moveTo(w * 0.5 + sgn * w * 0.06, yTop);
                ctx.lineTo(w * 0.5 + sgn * (w * 0.06 + len), yTop + h * 0.04);
                ctx.lineTo(w * 0.5 + sgn * (w * 0.06 + len * 0.86), yTop + h * 0.13);
                ctx.lineTo(w * 0.5 + sgn * w * 0.06, yTop + h * 0.11);
                ctx.closePath();
                ctx.fill();
            }
        }
        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, h * 0.26, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.glyphInk;
        ctx.lineWidth = Math.max(2, h * 0.03);
        ctx.stroke();
    }, { width: 512, height: 128, roughness: 0.62, metalness: 0.16, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sandstone_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_egypt_stone) matByName.mat_egypt_stone.color.set(p.stone);
        if (matByName.mat_egypt_trim) matByName.mat_egypt_trim.color.set(p.trim);
        if (matByName.mat_egypt_lapis) matByName.mat_egypt_lapis.color.set(p.inlay);
        if (matByName.mat_egypt_gold) matByName.mat_egypt_gold.color.set(p.gold);
        if (matByName.mat_egypt_bronze) matByName.mat_egypt_bronze.color.set(p.bronze);
        if (matByName.mat_egypt_glow) {
            matByName.mat_egypt_glow.color.set(g);
            setDayEmissive(matByName.mat_egypt_glow, g, 0.28);
            setNightEmissive(matByName.mat_egypt_glow, g, 1.55);
        }
    });

    // Tier 1: 2.000m Grid-Locked Stylobate & Stepped Pedestal Plinth
    const stylobate = markNamedPart(makeMesh(
        'stylobate_slab',
        makeRoundedBox(L.wallW, L.stylobateH, L.stylobateD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    stylobate.position.set(0, L.stylobateH * 0.5, 0);
    animGroup.add(stylobate);

    const styloTrimGeo = makeRoundedBox(L.insetHalfW * 2, 0.048, 0.044, 0.008, 1, smooth);
    for (const [tag, sgn] of [['f', 1], ['b', -1]]) {
        const trim = makeMesh(`stylobate_trim_${tag}`, styloTrimGeo, matStone);
        trim.position.set(0, L.stylobateH - 0.036, sgn * (L.stylobateD * 0.5 + 0.006));
        animGroup.add(trim);
    }
    styloTrimGeo.dispose();

    const plinthLower = markNamedPart(makeMesh(
        'plinth_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH * 0.58, L.plinthW, 0.016, 2, smooth)),
        matStone
    ));
    plinthLower.position.set(0, L.stylobateH + L.plinthH * 0.29 - 0.008, 0);
    animGroup.add(plinthLower);

    const plinthUpper = markNamedPart(makeMesh(
        'plinth_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.86, L.plinthH * 0.46, L.plinthW * 0.86, 0.014, 2, smooth)),
        matTrim
    ));
    plinthUpper.position.set(0, L.stylobateH + L.plinthH * 0.77 - 0.012, 0);
    animGroup.add(plinthUpper);

    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.038, 0.08, 0.008, 1, 2.6));
    for (let i = 0; i < 4; i++) {
        const sx = i % 2 === 0 ? -1 : 1;
        const sz = i < 2 ? 1 : -1;
        const stud = makeMesh(`plinth_gold_stud_${i + 1}`, studGeo, matGold);
        stud.position.set(sx * (L.plinthW * 0.42), L.stylobateH + L.plinthH * 0.56, sz * (L.plinthW * 0.42));
        animGroup.add(stud);
    }
    studGeo.dispose();

    const baseTorusGeo = makeLatheProfile([
        [0, 0],
        [L.rBaseTorus * 0.96, 0],
        [L.rBaseTorus, L.baseTorusH * 0.36],
        [L.rBaseTorus * 0.94, L.baseTorusH * 0.74],
        [L.rShaftBot * 1.06, L.baseTorusH],
        [0, L.baseTorusH]
    ], 24);
    const baseTorus = markNamedPart(makeMesh('pillar_base_torus', baseTorusGeo, matStone));
    baseTorus.position.set(0, L.stylobateH + L.plinthH - 0.016, 0);
    animGroup.add(baseTorus);
    baseTorusGeo.dispose();

    // Tier 2: Entasis Papyrus Shaft, Bundled Reed Ribs, Necking Collars & 4-Sided Hieroglyph Cartouches
    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBot, 0],
        [L.rShaftBot * 1.03, L.shaftH * 0.16],
        [L.rShaftMid, L.shaftH * 0.52],
        [L.rShaftTop * 1.02, L.shaftH * 0.88],
        [L.rShaftTop, L.shaftH],
        [0, L.shaftH]
    ], 24);
    const shaft = markNamedPart(makeMesh('pillar_shaft', shaftGeo, matStone));
    shaft.position.set(0, L.shaftY0, 0);
    animGroup.add(shaft);
    shaftGeo.dispose();

    const ribGeo = makeLatheProfile([
        [0, 0], [0.044, 0], [0.048, L.shaftH * 0.25], [0.042, L.shaftH * 0.75], [0.036, L.shaftH * 0.96], [0, L.shaftH * 0.96]
    ], 10);
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI * 0.25) + Math.PI * 0.125;
        const rib = makeMesh(`shaft_papyrus_rib_${i + 1}`, ribGeo, matTrim);
        rib.position.set(Math.cos(ang) * (L.rShaftMid - 0.018), L.shaftY0 + 0.02, Math.sin(ang) * (L.rShaftMid - 0.018));
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const makeRingBand = (name, yCenter, rBand, bandH, mat) => {
        const g = makeLatheProfile([
            [0, -bandH * 0.5], [rBand * 0.96, -bandH * 0.5], [rBand, 0], [rBand * 0.96, bandH * 0.5], [0, bandH * 0.5]
        ], 24);
        const m = makeMesh(name, g, mat);
        m.position.set(0, yCenter, 0);
        animGroup.add(m);
        g.dispose();
        return m;
    };

    markNamedPart(makeRingBand('collar_bot_lapis', L.shaftY0 + 0.12, L.rShaftBot + 0.022, 0.056, matLapis));
    makeRingBand('collar_bot_gold', L.shaftY0 + 0.18, L.rShaftBot + 0.028, 0.034, matGold);
    markNamedPart(makeRingBand('collar_top_gold_1', L.capitalY0 - 0.14, L.rShaftTop + 0.030, 0.036, matGold));
    makeRingBand('collar_top_lapis', L.capitalY0 - 0.09, L.rShaftTop + 0.026, 0.052, matLapis);
    makeRingBand('collar_top_gold_2', L.capitalY0 - 0.04, L.rShaftTop + 0.030, 0.036, matGold);

    const tabletH = Math.max(0.76, L.shaftH * 0.58);
    const tabletW = 0.28;
    const tabletD = 0.068;
    const tabletY = L.shaftY0 + L.shaftH * 0.50;
    const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(tabletW, tabletH, tabletD, 0.010, 1, 2.5));
    const cardinals = [
        { tag: 'f', pos: [0, tabletY, L.rShaftMid + 0.008], rotY: 0, face: '+z' },
        { tag: 'b', pos: [0, tabletY, -(L.rShaftMid + 0.008)], rotY: Math.PI, face: '-z' },
        { tag: 'l', pos: [L.rShaftMid + 0.008, tabletY, 0], rotY: Math.PI * 0.5, face: '+x' },
        { tag: 'r', pos: [-(L.rShaftMid + 0.008), tabletY, 0], rotY: -Math.PI * 0.5, face: '-x' }
    ];
    for (const c of cardinals) {
        const tablet = makeMesh(`cartouche_tablet_${c.tag}`, tabletGeo, matTrim);
        tablet.position.set(c.pos[0], c.pos[1], c.pos[2]);
        tablet.rotation.y = c.rotY;
        if (c.tag === 'f' || c.tag === 'b') markNamedPart(tablet);
        animGroup.add(tablet);
        mountSurfaceDecal(`cartouche_decal_${c.tag}`, tablet, decalCartouche, [tabletW * 0.84, tabletH * 0.90], {
            face: c.face, surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }
    tabletGeo.dispose();

    // Tier 2.5: Structural Capital Variations (Adds/Removes Meshes by capitalStyle)
    if (capitalStyle === 'lotus_bell') {
        const bellGeo = makeLatheProfile([
            [0, 0],
            [L.rShaftTop * 0.98, 0],
            [L.rShaftTop * 1.15, L.capitalH * 0.30],
            [L.rShaftTop * 1.56, L.capitalH * 0.68],
            [L.rShaftTop * 1.82, L.capitalH * 0.94],
            [L.rShaftTop * 1.72, L.capitalH],
            [0, L.capitalH]
        ], 24);
        const bell = markNamedPart(makeMesh('capital_lotus_bell', bellGeo, matStone));
        bell.position.set(0, L.capitalY0, 0);
        animGroup.add(bell);
        bellGeo.dispose();

        const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.072, 0], [0.072, 0], [0.105, L.capitalH * 0.68], [0, L.capitalH * 0.92], [-0.105, L.capitalH * 0.68]
        ], 0.044, 0.008, { axis: 'z', cornerRadius: 0.010 }));
        for (let i = 0; i < 8; i++) {
            const ang = i * Math.PI * 0.25;
            const petal = makeMesh(`capital_lotus_petal_${i + 1}`, petalGeo, i % 2 === 0 ? matGold : matLapis);
            petal.position.set(Math.sin(ang) * (L.rShaftTop * 1.32), L.capitalY0 + 0.03, Math.cos(ang) * (L.rShaftTop * 1.32));
            petal.rotation.y = ang;
            petal.rotation.x = 0.38;
            animGroup.add(petal);
        }
        petalGeo.dispose();
    } else if (capitalStyle === 'hathor_shrine') {
        const shrineCore = markNamedPart(makeMesh(
            'capital_hathor_core',
            bakeConvexEdgeHighlight(makeRoundedBox(0.76, L.capitalH, 0.76, 0.022, 2, smooth)),
            matStone
        ));
        shrineCore.position.set(0, L.capitalY0 + L.capitalH * 0.5, 0);
        animGroup.add(shrineCore);

        const shrineCrown = makeMesh(
            'capital_hathor_crown',
            bakeConvexEdgeHighlight(makeRoundedBox(0.88, 0.09, 0.88, 0.014, 1, smooth)),
            matGold
        );
        shrineCrown.position.set(0, L.capitalY0 + L.capitalH - 0.045, 0);
        animGroup.add(shrineCrown);

        const nicheGeo = makeRecessedPanel(0.42, L.capitalH * 0.64, 0.08, 0.05, 0.04, 0.008);
        const voluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.capitalH * 0.74, 0.11, 0.018, 1, 2.5));
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const niche = makeMesh(`hathor_niche_${i + 1}`, nicheGeo, matLapis);
            niche.position.set(Math.sin(ang) * 0.36, L.capitalY0 + L.capitalH * 0.46, Math.cos(ang) * 0.36);
            niche.rotation.y = ang;
            animGroup.add(niche);

            const cornerAng = ang + Math.PI * 0.25;
            const volute = makeMesh(`hathor_volute_${i + 1}`, voluteGeo, matGold);
            volute.position.set(Math.sin(cornerAng) * 0.52, L.capitalY0 + L.capitalH * 0.48, Math.cos(cornerAng) * 0.52);
            volute.rotation.y = cornerAng;
            animGroup.add(volute);
        }
        nicheGeo.dispose();
        voluteGeo.dispose();
    } else {
        const capCore = markNamedPart(makeMesh(
            'capital_stepped_core',
            bakeConvexEdgeHighlight(makeRoundedBox(0.68, L.capitalH * 0.55, 0.68, 0.016, 2, smooth)),
            matTrim
        ));
        capCore.position.set(0, L.capitalY0 + L.capitalH * 0.28, 0);
        animGroup.add(capCore);

        const capTier = makeMesh(
            'capital_stepped_upper',
            bakeConvexEdgeHighlight(makeRoundedBox(0.82, L.capitalH * 0.48, 0.82, 0.016, 2, smooth)),
            matStone
        );
        capTier.position.set(0, L.capitalY0 + L.capitalH * 0.76, 0);
        animGroup.add(capTier);
    }

    const abacusY = L.wallH - L.corniceH - L.architraveH - L.abacusH * 0.5 + 0.01;
    const abacus = markNamedPart(makeMesh(
        'capital_abacus',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, L.abacusH, L.abacusW, 0.014, 1, smooth)),
        matTrim
    ));
    abacus.position.set(0, abacusY, 0);
    animGroup.add(abacus);

    // Tier 3: 2.000m Grid-Locked Architrave, Winged-Sun Frieze & Concave Cavetto Cornice
    const architraveY = L.wallH - L.corniceH - L.architraveH * 0.5;
    const architrave = markNamedPart(makeMesh(
        'architrave_beam',
        makeRoundedBox(L.wallW, L.architraveH, L.architraveD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    architrave.position.set(0, architraveY, 0);
    animGroup.add(architrave);

    const torusRollGeo = makeRoundedBox(L.insetHalfW * 2, 0.056, 0.056, 0.016, 2, 2.4);
    for (const [tag, sgn] of [['f', 1], ['b', -1]]) {
        const roll = makeMesh(`architrave_torus_${tag}`, torusRollGeo, matGold);
        roll.position.set(0, L.wallH - L.corniceH, sgn * (L.architraveD * 0.5 + 0.012));
        animGroup.add(roll);
    }
    torusRollGeo.dispose();

    const friezePlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.26, L.architraveH * 0.72, 0.044, 0.008, 1, 2.5));
    for (const [tag, sgn, face] of [['f', 1, '+z'], ['b', -1, '-z']]) {
        const plaque = markNamedPart(makeMesh(`frieze_plaque_${tag}`, friezePlaqueGeo, matTrim));
        plaque.position.set(0, architraveY, sgn * (L.architraveD * 0.5 + 0.014));
        animGroup.add(plaque);
        mountSurfaceDecal(`frieze_winged_sun_${tag}`, plaque, decalWingedSun, [1.16, L.architraveH * 0.62], {
            face, surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }
    friezePlaqueGeo.dispose();

    const halfD0 = L.architraveD * 0.5;
    const halfD1 = L.corniceD * 0.5;
    const cavettoPts = [
        [-halfD0, 0],
        [-halfD0 - 0.022, L.corniceH * 0.34],
        [-halfD0 - 0.055, L.corniceH * 0.68],
        [-halfD1, L.corniceH * 0.88],
        [-halfD1, L.corniceH],
        [halfD1, L.corniceH],
        [halfD1, L.corniceH * 0.88],
        [halfD0 + 0.055, L.corniceH * 0.68],
        [halfD0 + 0.022, L.corniceH * 0.34],
        [halfD0, 0]
    ];
    const cavettoGeo = makeBeveledExtrude(cavettoPts, L.wallW, 0, { axis: 'x', bevelDepth: 0 });
    const cavetto = markNamedPart(makeMesh('cavetto_cornice', cavettoGeo, matTrim));
    cavetto.position.set(0, L.wallH - L.corniceH, 0);
    animGroup.add(cavetto);
    cavettoGeo.dispose();

    const roofCap = markNamedPart(makeMesh(
        'cornice_roof_cap',
        makeRecessedPanel(L.insetHalfW * 2 - 0.08, 0.05, L.corniceD - 0.14, 0.08, 0.024, 0.008, { upAxis: '+y' }),
        matStone
    ));
    roofCap.position.set(0, L.wallH - 0.018, 0);
    animGroup.add(roofCap);

    // Optional Structural Accessory: Sculpted Bronze Lotus Incense Braziers (Front & Back)
    if (hasBrazier) {
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.052, 0], [0.068, 0.04], [L.rBrazier, 0.12], [L.rBrazier * 1.06, 0.16],
            [L.rBrazier * 0.86, 0.16], [L.rBrazier * 0.68, 0.09], [0, 0.08]
        ], 16);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.068, 1));
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.16, 0.18, 0.012, 1, 2.5));
        const brazierY = L.shaftY0 + L.shaftH * 0.68;

        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const bx = sgn * 0.44;
            const bz = 0.24;
            const bracket = makeMesh(`brazier_bracket_${tag}`, bracketGeo, matBronze);
            bracket.position.set(sgn * 0.34, brazierY - 0.04, bz * 0.72);
            bracket.rotation.y = sgn * 0.58;
            animGroup.add(bracket);

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matBronze));
            bowl.position.set(bx, brazierY, bz);
            animGroup.add(bowl);

            const goldRim = makeMesh(`brazier_rim_${tag}`, new THREE.TorusGeometry(L.rBrazier * 1.02, 0.014, 6, 16), matGold);
            goldRim.position.set(bx, brazierY + 0.155, bz);
            goldRim.rotation.x = Math.PI * 0.5;
            animGroup.add(goldRim);

            const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matGlow, false);
            ember.position.set(bx, brazierY + 0.175, bz);
            ember.scale.set(1.0, 1.35, 1.0);
            animGroup.add(ember);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
        bracketGeo.dispose();
    }

    // Standard Modular 2m Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(stylobate, { name: 'col_stylobate', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaft, { name: 'col_pillar_shaft', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([architrave, cavetto], { name: 'col_entablature', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}