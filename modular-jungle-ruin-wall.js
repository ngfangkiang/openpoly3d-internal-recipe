// Asset: modular_jungle_ruin_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m jungle temple ruin wall with 3-tier Mesoamerican masonry, recessed shrine/relief/breach variants, and overgrown vines.
export const meta = {
    id: 'modular_jungle_ruin_wall',
    name: 'Modular Jungle Ruin Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'wall_mount'],
    sceneTags: ['jungle', 'ruin', 'temple', 'wall', 'modular', 'mossy', 'ancient'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'overgrown_jade', options: ['overgrown_jade', 'sunbaked_limestone', 'obsidian_temple'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        ruinStyle: { type: 'select', group: 'structure', default: 'shrine_alcove', options: ['shrine_alcove', 'carved_relief', 'cracked_breach'] },
        hasJungleVines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Overgrown Shrine Wall', values: { colorway: 'overgrown_jade', accentColor: '', wallHeight: 3.0, ruinStyle: 'shrine_alcove', hasJungleVines: true, nightMode: false } },
        compact_min: { label: 'Low Carved Limestone', values: { colorway: 'sunbaked_limestone', accentColor: '', wallHeight: 2.6, ruinStyle: 'carved_relief', hasJungleVines: false, nightMode: false } },
        grand_max: { label: 'Tall Jungle Sanctuary', values: { colorway: 'overgrown_jade', accentColor: '', wallHeight: 3.4, ruinStyle: 'shrine_alcove', hasJungleVines: true, nightMode: false } },
        night_or_state: { label: 'Obsidian Glyph Night', values: { colorway: 'obsidian_temple', accentColor: '#00E5FF', wallHeight: 3.0, ruinStyle: 'carved_relief', hasJungleVines: true, nightMode: true } },
        alt_silhouette: { label: 'Root-Split Ruin Breach', values: { colorway: 'sunbaked_limestone', accentColor: '#FF9E2C', wallHeight: 3.2, ruinStyle: 'cracked_breach', hasJungleVines: true, nightMode: false } }
    },
    relatedAssets: ['modular_jungle_ruin_arch', 'modular_jungle_ruin_corner', 'modular_jungle_ruin_floor', 'jungle_temple_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeGroundFoliageClump,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['overgrown_jade', 'sunbaked_limestone', 'obsidian_temple'], 'overgrown_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const ruinStyle = pick(options.ruinStyle, ['shrine_alcove', 'carved_relief', 'cracked_breach'], 'shrine_alcove');
    const hasJungleVines = options.hasJungleVines !== undefined ? Boolean(options.hasJungleVines) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, ruinStyle, hasJungleVines, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        overgrown_jade: {
            stone: '#6B7468', trim: '#4D564C', carved: '#7D8677',
            moss: '#3E8447', fern: '#4C9B4A', root: '#6B4E35',
            bronze: '#C89B4B', rune: '#2EE59D'
        },
        sunbaked_limestone: {
            stone: '#B7A484', trim: '#8A775A', carved: '#C9B796',
            moss: '#568A44', fern: '#639E4C', root: '#735336',
            bronze: '#D4A24C', rune: '#FF9E2C'
        },
        obsidian_temple: {
            stone: '#484E57', trim: '#323740', carved: '#5A626D',
            moss: '#2E6F49', fern: '#3B8C5A', root: '#543C29',
            bronze: '#D09F4A', rune: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.overgrown_jade;
    const runeHex = resolveHex(accentColor, pal.rune);

    const dadoH = 0.44;
    const corniceH = 0.22;
    const friezeH = 0.24;
    const shaftH = wallHeight - dadoH - corniceH - friezeH;
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH,
        corniceH,
        friezeH,
        shaftH,
        shaftBotY: dadoH,
        shaftMidY: dadoH + shaftH * 0.5,
        alcoveW: 1.06,
        alcoveH: Math.min(1.52, shaftH - 0.16),
        alcoveMidY: dadoH + shaftH * 0.48,
        pilasterW: 0.22,
        pilasterX: 0.78,
        lintelY: dadoH + shaftH + friezeH * 0.5,
        smoothness: clamp(roleProfile.smoothness, 2.15, 2.65, 2.45)
    });

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_ruin_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matCarved = makeMat('mat_ruin_carved', 'stone_mineral', {
        color: pal.carved, roughness: 0.82, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matRoot = makeMat('mat_ruin_root', 'wood_natural', {
        color: pal.root, roughness: 0.76, metalness: 0.02, microKind: 'bark'
    });
    const matMoss = makeMat('mat_ruin_moss', 'organic_skin', {
        color: pal.moss, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFern = makeMat('mat_ruin_fern', 'organic_skin', {
        color: pal.fern, roughness: 0.58, metalness: 0.02, side: THREE.DoubleSide
    });
    const matBronze = makeMat('mat_ruin_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRune = makeMat('mat_ruin_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.08,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.30,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalGlyphMat = makeCanvasDecal('mat_ruin_glyph_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.trim, primaryColor: pal.carved, accentColor: pal.bronze, transparentBg: true
        });
        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        for (let i = 0; i < 5; i++) {
            const cx = 64 + i * ((w - 128) / 4);
            ctx.beginPath();
            ctx.moveTo(cx - 18, h * 0.5);
            ctx.lineTo(cx, h * 0.28);
            ctx.lineTo(cx + 18, h * 0.5);
            ctx.lineTo(cx, h * 0.72);
            ctx.closePath();
            ctx.stroke();
        }
    }, { width: 512, height: 128, roughness: 0.78, metalness: 0.12, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.overgrown_jade;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_ruin_carved) matByName.mat_ruin_carved.color.set(p.carved);
        if (matByName.mat_ruin_root) matByName.mat_ruin_root.color.set(p.root);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_fern) matByName.mat_ruin_fern.color.set(p.fern);
        if (matByName.mat_ruin_bronze) matByName.mat_ruin_bronze.color.set(p.bronze);
        if (matByName.mat_ruin_rune) {
            matByName.mat_ruin_rune.color.set(r);
            setDayEmissive(matByName.mat_ruin_rune, r, 0.30);
            setNightEmissive(matByName.mat_ruin_rune, r, 1.55);
        }
    });

    // --- 1. Primary 3-Tier Modular Masonry Shell (Locked 2.000m flat-X mating faces) ---
    const dadoBase = markNamedPart(makeMesh(
        'wall_base_dado',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.06, 0.016, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const shaftCore = markNamedPart(makeMesh(
        'wall_shaft_main',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    shaftCore.position.set(0, L.shaftMidY, 0);
    animGroup.add(shaftCore);

    const friezeBand = markNamedPart(makeMesh(
        'wall_frieze_band',
        makeRoundedBox(L.wallW, L.friezeH, L.wallD + 0.036, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    friezeBand.position.set(0, L.lintelY, 0);
    animGroup.add(friezeBand);

    const corniceCap = markNamedPart(makeMesh(
        'wall_cornice_cap',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.09, 0.018, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    corniceCap.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceCap);

    // --- 2. Secondary Flanking Stepped Temple Pilasters & Rear Buttresses (Strictly |x| <= 0.94m) ---
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.shaftH - 0.02, L.wallD + 0.055, 0.016, 2, L.smoothness));
    const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.06, 0.11, L.wallD + 0.085, 0.012, 1, L.smoothness));
    const pilBaseGeo = makeRoundedBox(L.pilasterW + 0.05, 0.14, L.wallD + 0.08, 0.012, 1, L.smoothness);
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.08, 0], [0.08, 0], [0.08, 0.34], [0.03, 0.85], [-0.08, 1.35]
    ], 0.22, 0.012, { axis: 'x', cornerRadius: 0.012 }));
    const medallionGeo = makeLatheProfile([[0, 0], [0.068, 0], [0.068, 0.022], [0.042, 0.034], [0, 0.034]], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;

        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matCarved));
        pilaster.position.set(px, L.shaftMidY, 0);
        animGroup.add(pilaster);

        const pilCap = makeMesh(`pilaster_cap_${tag}`, pilCapGeo, matTrim);
        pilCap.position.set(px, L.dadoH + L.shaftH - 0.055, 0);
        animGroup.add(pilCap);

        const pilBase = makeMesh(`pilaster_base_${tag}`, pilBaseGeo, matTrim);
        pilBase.position.set(px, L.dadoH + 0.07, 0);
        animGroup.add(pilBase);

        const buttress = markNamedPart(makeMesh(`rear_buttress_${tag}`, buttressGeo, matTrim));
        buttress.position.set(px, L.dadoH - 0.02, -L.wallD * 0.5 - 0.07);
        buttress.rotation.y = Math.PI;
        animGroup.add(buttress);

        const medallion = makeMesh(`frieze_medallion_${tag}`, medallionGeo, matBronze);
        medallion.position.set(px, L.lintelY, L.wallD * 0.5 + 0.016);
        medallion.rotation.x = Math.PI * 0.5;
        animGroup.add(medallion);
    }
    pilasterGeo.dispose();
    pilCapGeo.dispose();
    pilBaseGeo.dispose();
    buttressGeo.dispose();
    medallionGeo.dispose();

    // Central carved lintel slab + crisp civilization glyph decal
    const lintelSlab = markNamedPart(makeMesh(
        'lintel_stone_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(1.12, L.friezeH - 0.04, 0.05, 0.010, 1, L.smoothness)),
        matCarved
    ));
    lintelSlab.position.set(0, L.lintelY, L.wallD * 0.5 + 0.024);
    animGroup.add(lintelSlab);
    mountSurfaceDecal('lintel_glyph_decal', lintelSlab, decalGlyphMat, [1.02, L.friezeH - 0.07], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // --- 3. Top-Down Coping Stones & Anti-Tiling Weathered Ashlar Blocks ---
    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.08, L.wallD - 0.04, 0.012, 1, L.smoothness));
    for (const [ci, cx] of [-0.62, 0.0, 0.62].entries()) {
        const coping = makeMesh(`top_coping_${ci + 1}`, copingGeo, matCarved);
        coping.position.set(cx, L.wallH + 0.032, 0);
        coping.rotation.y = (rand() - 0.5) * 0.04;
        animGroup.add(coping);
    }
    copingGeo.dispose();

    const ashlarSpecs = [
        [-0.46, L.dadoH + 0.34, L.wallD * 0.5 + 0.006, 0.28, 0.14],
        [0.44, L.dadoH + L.shaftH - 0.28, L.wallD * 0.5 + 0.006, 0.26, 0.13],
        [-0.38, L.dadoH + L.shaftH * 0.52, -L.wallD * 0.5 - 0.006, 0.32, 0.15],
        [0.36, L.dadoH + L.shaftH * 0.30, -L.wallD * 0.5 - 0.006, 0.30, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.028, 0.008, 1, 2.4), i % 2 === 0 ? matCarved : matTrim);
        block.position.set(ax, ay, az);
        block.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(block);
    }

    // --- 4. Structure Variant Focal Centerpiece (shrine_alcove | carved_relief | cracked_breach) ---
    if (ruinStyle === 'shrine_alcove') {
        const alcoveDepth = 0.16;
        const alcoveFrame = markNamedPart(makeMesh(
            'shrine_alcove_frame',
            makeRecessedPanel(L.alcoveW, L.alcoveH, alcoveDepth, 0.12, 0.12, 0.012),
            matTrim
        ));
        alcoveFrame.position.set(0, L.alcoveMidY, L.wallD * 0.5 + 0.048);
        animGroup.add(alcoveFrame);

        const altarSill = markNamedPart(makeMesh(
            'shrine_altar_sill',
            bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW + 0.08, 0.10, 0.24, 0.014, 1, L.smoothness)),
            matCarved
        ));
        altarSill.position.set(0, L.alcoveMidY - L.alcoveH * 0.5 + 0.03, L.wallD * 0.5 + 0.08);
        animGroup.add(altarSill);

        const maskGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.22, -0.24], [0.22, -0.24], [0.28, 0.06], [0.20, 0.26], [-0.20, 0.26], [-0.28, 0.06]
        ], 0.08, 0.014, { axis: 'z', cornerRadius: 0.018 }));
        const idolMask = markNamedPart(makeMesh('shrine_idol_mask', maskGeo, matCarved));
        idolMask.position.set(0, L.alcoveMidY + 0.16, L.wallD * 0.5 + 0.035);
        animGroup.add(idolMask);
        maskGeo.dispose();

        const browGeo = makeRoundedBox(0.38, 0.075, 0.07, 0.012, 1, 2.4);
        const idolBrow = makeMesh('shrine_idol_brow', browGeo, matTrim);
        idolBrow.position.set(0, L.alcoveMidY + 0.27, L.wallD * 0.5 + 0.072);
        animGroup.add(idolBrow);
        browGeo.dispose();

        const bowlGeo = makeLatheProfile([
            [0, 0], [0.09, 0], [0.11, 0.03], [0.15, 0.10], [0.13, 0.11], [0.08, 0.06], [0, 0.06]
        ], 12);
        const offeringBowl = markNamedPart(makeMesh('shrine_offering_bowl', bowlGeo, matBronze));
        offeringBowl.position.set(0, L.alcoveMidY - L.alcoveH * 0.5 + 0.072, L.wallD * 0.5 + 0.11);
        animGroup.add(offeringBowl);
        bowlGeo.dispose();

        const relicGeo = makeFaceted(new THREE.OctahedronGeometry(0.068, 0));
        const relicCrystal = markNamedPart(makeMesh('shrine_relic_crystal', relicGeo, matRune, false));
        relicCrystal.position.set(0, L.alcoveMidY - L.alcoveH * 0.5 + 0.185, L.wallD * 0.5 + 0.11);
        relicCrystal.scale.set(0.85, 1.35, 0.85);
        animGroup.add(relicCrystal);
        relicGeo.dispose();
    } else if (ruinStyle === 'carved_relief') {
        const reliefFrame = markNamedPart(makeMesh(
            'relief_panel_frame',
            makeRecessedPanel(L.alcoveW, L.alcoveH, 0.10, 0.11, 0.06, 0.012),
            matTrim
        ));
        reliefFrame.position.set(0, L.alcoveMidY, L.wallD * 0.5 + 0.025);
        animGroup.add(reliefFrame);

        const sunGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.28, -0.32], [0.28, -0.32], [0.34, 0.0], [0.28, 0.32], [-0.28, 0.32], [-0.34, 0.0]
        ], 0.055, 0.012, { axis: 'z', cornerRadius: 0.016 }));
        const sunTablet = markNamedPart(makeMesh('relief_sun_tablet', sunGeo, matCarved));
        sunTablet.position.set(0, L.alcoveMidY, L.wallD * 0.5 + 0.032);
        animGroup.add(sunTablet);
        sunGeo.dispose();

        const coreRingGeo = makeLatheProfile([[0, 0], [0.14, 0], [0.14, 0.026], [0.10, 0.036], [0, 0.036]], 12);
        const coreDisk = makeMesh('relief_bronze_disk', coreRingGeo, matBronze);
        coreDisk.position.set(0, L.alcoveMidY, L.wallD * 0.5 + 0.052);
        coreDisk.rotation.x = Math.PI * 0.5;
        animGroup.add(coreDisk);
        coreRingGeo.dispose();

        const fretGeo = makeRoundedBox(0.11, L.alcoveH - 0.34, 0.04, 0.008, 1, 2.5);
        const runeBarGeo = makeRoundedBox(0.036, 0.24, 0.028, 0.006, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fret = makeMesh(`relief_stepped_fret_${tag}`, fretGeo, matCarved);
            fret.position.set(sgn * 0.39, L.alcoveMidY, L.wallD * 0.5 + 0.044);
            animGroup.add(fret);

            const runeInlay = makeMesh(`relief_rune_inlay_${tag}`, runeBarGeo, matRune, false);
            runeInlay.position.set(sgn * 0.39, L.alcoveMidY, L.wallD * 0.5 + 0.060);
            animGroup.add(runeInlay);
        }
        fretGeo.dispose();
        runeBarGeo.dispose();
    } else {
        const breachRecess = markNamedPart(makeMesh(
            'breach_shadow_cavity',
            makeRecessedPanel(L.alcoveW - 0.06, L.alcoveH + 0.06, 0.14, 0.12, 0.10, 0.014),
            matTrim
        ));
        breachRecess.position.set(0, L.alcoveMidY, L.wallD * 0.5 + 0.036);
        animGroup.add(breachRecess);

        const crackStones = [
            [-0.36, L.alcoveMidY + 0.36, L.wallD * 0.5 + 0.055, 0.28, 0.22, 0.14, 0.12],
            [0.34, L.alcoveMidY - 0.26, L.wallD * 0.5 + 0.055, 0.30, 0.24, 0.14, -0.14],
            [-0.22, L.dadoH + 0.12, L.wallD * 0.5 + 0.11, 0.24, 0.15, 0.18, 0.08],
            [0.24, L.dadoH + 0.10, L.wallD * 0.5 + 0.12, 0.22, 0.13, 0.16, -0.11]
        ];
        for (let i = 0; i < crackStones.length; i++) {
            const [sx, sy, sz, sw, sh, sd, rz] = crackStones[i];
            const chunk = makeMesh(`breach_rubble_${i + 1}`, makeRoundedBox(sw, sh, sd, 0.018, 1, 2.2), i < 2 ? matCarved : matStone);
            chunk.position.set(sx, sy, sz);
            chunk.rotation.z = rz;
            animGroup.add(chunk);
        }

        const rootPaths = [
            [[-0.42, L.alcoveMidY + 0.62, L.wallD * 0.5 + 0.05], [-0.14, L.alcoveMidY + 0.18, L.wallD * 0.5 + 0.10], [0.22, L.alcoveMidY - 0.42, L.wallD * 0.5 + 0.08], [0.46, L.dadoH + 0.04, L.wallD * 0.5 + 0.06]],
            [[0.38, L.alcoveMidY + 0.54, L.wallD * 0.5 + 0.06], [0.06, L.alcoveMidY + 0.08, L.wallD * 0.5 + 0.12], [-0.28, L.alcoveMidY - 0.38, L.wallD * 0.5 + 0.07]]
        ];
        for (let i = 0; i < rootPaths.length; i++) {
            const rootGeo = makeTaperedTube(rootPaths[i], [0.048, 0.038, 0.030, 0.022], 12, 7);
            const rootMesh = markNamedPart(makeMesh(`breach_strangler_root_${i + 1}`, rootGeo, matRoot));
            animGroup.add(rootMesh);
            rootGeo.dispose();
        }

        const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.072, 0));
        const shardMesh = markNamedPart(makeMesh('breach_relic_shard', shardGeo, matRune, false));
        shardMesh.position.set(-0.04, L.alcoveMidY - 0.06, L.wallD * 0.5 + 0.065);
        shardMesh.rotation.set(0.25, 0.4, -0.2);
        animGroup.add(shardMesh);
        shardGeo.dispose();
    }

    // --- 5. Optional Overgrown Jungle Vines, Moss Cushions & Tropical Fern Fronds ---
    if (hasJungleVines) {
        const vineSpecs = [
            [[-0.64, L.wallH + 0.01, -0.04], [-0.60, L.wallH - 0.14, L.wallD * 0.5 + 0.06], [-0.52, L.wallH - 0.85, L.wallD * 0.5 + 0.07], [-0.58, L.wallH - 1.55, L.wallD * 0.5 + 0.05]],
            [[0.58, L.wallH + 0.01, 0.02], [0.64, L.wallH - 0.20, L.wallD * 0.5 + 0.06], [0.56, L.wallH - 1.05, L.wallD * 0.5 + 0.08], [0.62, L.dadoH + 0.32, L.wallD * 0.5 + 0.06]],
            [[0.18, L.wallH + 0.02, -0.02], [0.22, L.wallH - 0.24, -L.wallD * 0.5 - 0.06], [0.14, L.wallH - 1.15, -L.wallD * 0.5 - 0.05]]
        ];
        for (let i = 0; i < vineSpecs.length; i++) {
            const vGeo = makeTaperedTube(vineSpecs[i], [0.032, 0.026, 0.020, 0.012], 12, 6);
            const vine = markNamedPart(makeMesh(`jungle_vine_${i + 1}`, vGeo, matRoot));
            animGroup.add(vine);
            vGeo.dispose();
        }

        const mossSpecs = [
            [-0.72, L.wallH + 0.01, L.wallD * 0.5 - 0.04, 0.18, 0.08, 0.14],
            [0.68, L.wallH + 0.01, L.wallD * 0.5 - 0.05, 0.20, 0.09, 0.15],
            [-0.66, L.dadoH + 0.02, L.wallD * 0.5 + 0.04, 0.17, 0.07, 0.11],
            [0.62, L.dadoH + 0.02, -L.wallD * 0.5 - 0.04, 0.19, 0.08, 0.12]
        ];
        for (let i = 0; i < mossSpecs.length; i++) {
            const [mx, my, mz, sx, sy, sz] = mossSpecs[i];
            const mGeo = makeSmoothBlob(1.0, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.4, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + i * 7 });
            const moss = makeMesh(`jungle_moss_pad_${i + 1}`, mGeo, matMoss);
            moss.position.set(mx, my, mz);
            animGroup.add(moss);
            mGeo.dispose();
        }

        const fernSpecs = [
            [-0.74, L.wallH - 0.02, L.wallD * 0.5 - 0.02, 0.24, 0.26],
            [0.72, L.dadoH - 0.02, L.wallD * 0.5 + 0.03, 0.22, 0.24],
            [-0.28, L.wallH - 0.02, -L.wallD * 0.5 + 0.04, 0.20, 0.22]
        ];
        for (let i = 0; i < fernSpecs.length; i++) {
            const [fx, fy, fz, fw, fh] = fernSpecs[i];
            const fern = makeGroundFoliageClump(`jungle_fern_${i + 1}`, matFern, {
                blades: 5, width: fw, height: fh, tiltDeg: 38
            });
            fern.position.set(fx, fy, fz);
            animGroup.add(fern);
        }
    }

    // --- 6. Modular 2m Snap Sockets & Analytical Collider ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.lintelY, L.wallD * 0.5 + 0.05], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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