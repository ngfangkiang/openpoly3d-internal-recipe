// Asset: modular_ancient_ruin_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m seamless modular ancient ruin wall with 3-tier dado/shaft/cornice, recessed dual-side niches,
// seed-driven ashlar relief, overgrown moss/vines, carved rune tablet decal, and optional bronze braziers.

export const meta = {
    id: 'modular_ancient_ruin_wall',
    name: 'Modular Ancient Ruin Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'ruin_cover'],
    sceneTags: ['ruin', 'ancient', 'wall', 'modular', 'dungeon', 'temple', 'mossy', 'stone'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'overgrown_temple', options: ['overgrown_temple', 'sunbaked_sandstone', 'obsidian_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        ruinStyle: { type: 'select', group: 'structure', default: 'broken_crenellation', options: ['intact_cornice', 'broken_crenellation', 'overgrown_arch'] },
        hasRuneBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Overgrown Ruin Wall',
            values: { colorway: 'overgrown_temple', accentColor: '', wallHeight: 3.0, ruinStyle: 'broken_crenellation', hasRuneBrazier: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Intact Temple Wall',
            values: { colorway: 'overgrown_temple', accentColor: '', wallHeight: 2.6, ruinStyle: 'intact_cornice', hasRuneBrazier: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Sandstone Ruin Arch',
            values: { colorway: 'sunbaked_sandstone', accentColor: '', wallHeight: 3.4, ruinStyle: 'overgrown_arch', hasRuneBrazier: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Obsidian Crypt Night',
            values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', wallHeight: 3.0, ruinStyle: 'intact_cornice', hasRuneBrazier: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Weathered Sandstone Battlement',
            values: { colorway: 'sunbaked_sandstone', accentColor: '#FF9E2C', wallHeight: 3.2, ruinStyle: 'broken_crenellation', hasRuneBrazier: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_ancient_ruin_arch',
        'modular_ancient_ruin_corner',
        'modular_ancient_ruin_pillar',
        'ancient_ruin_brazier_prop'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, markNamedPart,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['overgrown_temple', 'sunbaked_sandstone', 'obsidian_crypt'], 'overgrown_temple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const ruinStyle = pick(options.ruinStyle, ['intact_cornice', 'broken_crenellation', 'overgrown_arch'], 'broken_crenellation');
    const hasRuneBrazier = options.hasRuneBrazier !== undefined ? Boolean(options.hasRuneBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, ruinStyle, hasRuneBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        overgrown_temple: {
            stone: '#767D79',
            trim: '#565E5A',
            moss: '#487A45',
            vine: '#355E34',
            bronze: '#B88946',
            iron: '#3A4048',
            glow: '#00E5FF',
            decalBg: '#4E5652',
            decalFg: '#A8B3AC'
        },
        sunbaked_sandstone: {
            stone: '#C6A97E',
            trim: '#9A7D56',
            moss: '#6B7D44',
            vine: '#526134',
            bronze: '#C99642',
            iron: '#443E38',
            glow: '#FF9E2C',
            decalBg: '#8A6F4B',
            decalFg: '#E6CFA8'
        },
        obsidian_crypt: {
            stone: '#525864',
            trim: '#3B404B',
            moss: '#3B5C54',
            vine: '#2B4540',
            bronze: '#A8824A',
            iron: '#2B3038',
            glow: '#00E5FF',
            decalBg: '#323742',
            decalFg: '#8EA2B8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.overgrown_temple;
    const glowHex = resolveHex(accentColor, pal.glow);

    const topZoneH = ruinStyle === 'broken_crenellation' ? 0.42 : 0.24;
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.42,
        dadoCapH: 0.06,
        topZoneH,
        shaftBotY: 0.48,
        shaftTopY: wallHeight - topZoneH,
        shaftH: wallHeight - topZoneH - 0.48,
        pilasterX: 0.84,
        pilasterW: 0.22,
        nicheW: 0.96,
        nicheH: Math.min(1.52, wallHeight - topZoneH - 0.72),
        nicheCenterY: 0.48 + (wallHeight - topZoneH - 0.48) * 0.50,
        rBowl: 0.088,
        rColumn: 0.052,
        rCrystal: 0.048
    });

    const smoothVal = roleProfile.smoothness || 2.5;
    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_ruin_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matMoss = makeMat('mat_ruin_moss', 'secondary_trim', {
        color: pal.moss, roughness: 0.82, metalness: 0.01,
        microTexture: true, microKind: 'bark'
    });
    const matVine = makeMat('mat_ruin_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'bark'
    });
    const matBronze = makeMat('mat_ruin_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_ruin_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_ruin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_ruin_rune_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.decalBg,
            primaryColor: pal.decalFg,
            accentColor: glowHex,
            transparentBg: false
        });
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = Math.max(4, w * 0.014);
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.fillStyle = pal.decalFg;
        ctx.font = `bold ${Math.round(w * 0.075)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SANCTUM IV', w * 0.5, h * 0.88, w * 0.72);
    }, {
        width: 512, height: 512, roughness: 0.78, metalness: 0.06,
        transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.72,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.overgrown_temple;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_vine) matByName.mat_ruin_vine.color.set(p.vine);
        if (matByName.mat_ruin_bronze) matByName.mat_ruin_bronze.color.set(p.bronze);
        if (matByName.mat_ruin_iron) matByName.mat_ruin_iron.color.set(p.iron);
        if (matByName.mat_ruin_glow) {
            matByName.mat_ruin_glow.color.set(gHex);
            setDayEmissive(matByName.mat_ruin_glow, gHex, 0.38);
            setNightEmissive(matByName.mat_ruin_glow, gHex, 1.65);
        }
        if (matByName.mat_ruin_rune_decal) {
            setDayEmissive(matByName.mat_ruin_rune_decal, gHex, 0.12);
            setNightEmissive(matByName.mat_ruin_rune_decal, gHex, 0.72);
        }
    });

    // ---- 1. Primary 2.000m Grid-Locked 3-Tier Wall Core (Flat X Mating Faces) ----
    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.06, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const dadoCap = markNamedPart(makeMesh(
        'wall_dado_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(1.992, L.dadoCapH, L.wallD + 0.09, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] })),
        matTrim
    ));
    dadoCap.position.set(0, L.dadoH + L.dadoCapH * 0.5, 0);
    animGroup.add(dadoCap);

    const wallShaft = markNamedPart(makeMesh(
        'wall_shaft_core',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matStone
    ));
    wallShaft.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(wallShaft);

    // ---- 2. Top Crown: Intact Cornice, Broken Crenellation, or Overgrown Arch ----
    if (ruinStyle === 'broken_crenellation') {
        const friezeH = 0.09;
        const frieze = markNamedPart(makeMesh(
            'wall_frieze_band',
            makeRoundedBox(L.wallW, friezeH, L.wallD + 0.04, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
            matTrim
        ));
        frieze.position.set(0, L.shaftTopY + friezeH * 0.5, 0);
        animGroup.add(frieze);

        const merlonBaseY = L.shaftTopY + friezeH;
        const merlonSpecs = [
            { name: 'ruin_merlon_l', x: -0.68, w: 0.52, h: L.topZoneH - friezeH, d: L.wallD - 0.02, tiltZ: 0.022 },
            { name: 'ruin_merlon_mid_broken', x: -0.04, w: 0.34, h: (L.topZoneH - friezeH) * 0.44, d: L.wallD - 0.04, tiltZ: -0.045 },
            { name: 'ruin_merlon_r', x: 0.66, w: 0.56, h: (L.topZoneH - friezeH) * 0.82, d: L.wallD - 0.02, tiltZ: -0.028 }
        ];
        for (const ms of merlonSpecs) {
            const mGeo = bakeConvexEdgeHighlight(makeRoundedBox(ms.w, ms.h + 0.012, ms.d, 0.014, 2, 2.3));
            const mMesh = markNamedPart(makeMesh(ms.name, mGeo, matStone));
            mMesh.position.set(ms.x, merlonBaseY + ms.h * 0.5 - 0.006, 0);
            mMesh.rotation.z = ms.tiltZ;
            animGroup.add(mMesh);
            mGeo.dispose();
        }

        const capL = makeMesh(
            'ruin_merlon_cap_l',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.055, L.wallD + 0.02, 0.012, 1, 2.5)),
            matTrim
        );
        capL.position.set(-0.68, L.wallH - 0.028, 0);
        capL.rotation.z = 0.022;
        animGroup.add(capL);

        const toothGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.11, 0)));
        const tooth1 = makeMesh('ruin_jagged_tooth_1', toothGeo, matTrim);
        tooth1.scale.set(1.3, 0.72, 0.95);
        tooth1.position.set(0.24, merlonBaseY + 0.05, 0.02);
        tooth1.rotation.set(0.15, 0.4, -0.25);
        const tooth2 = makeMesh('ruin_jagged_tooth_2', toothGeo, matStone);
        tooth2.scale.set(1.1, 0.65, 0.88);
        tooth2.position.set(-0.34, merlonBaseY + 0.04, -0.02);
        tooth2.rotation.set(-0.1, 0.8, 0.22);
        animGroup.add(tooth1, tooth2);
        toothGeo.dispose();
    } else {
        const friezeH = 0.10;
        const capH = L.topZoneH - friezeH;
        const frieze = markNamedPart(makeMesh(
            'wall_frieze_band',
            makeRoundedBox(L.wallW, friezeH, L.wallD + 0.04, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
            matTrim
        ));
        frieze.position.set(0, L.shaftTopY + friezeH * 0.5, 0);
        animGroup.add(frieze);

        const cornice = markNamedPart(makeMesh(
            'wall_cornice_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(1.992, capH, L.wallD + 0.10, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] })),
            matTrim
        ));
        cornice.position.set(0, L.shaftTopY + friezeH + capH * 0.5, 0);
        animGroup.add(cornice);

        const dentilGeo = makeRoundedBox(0.085, 0.052, 0.048, 0.008, 1, 2.5);
        for (let i = 0; i < 7; i++) {
            const dx = -0.78 + i * 0.26;
            const dFront = makeMesh(`cornice_dentil_f_${i + 1}`, dentilGeo, matStone);
            dFront.position.set(dx, L.shaftTopY + friezeH - 0.01, L.wallD * 0.5 + 0.028);
            const dBack = makeMesh(`cornice_dentil_b_${i + 1}`, dentilGeo, matStone);
            dBack.position.set(dx, L.shaftTopY + friezeH - 0.01, -(L.wallD * 0.5 + 0.028));
            animGroup.add(dFront, dBack);
        }
        dentilGeo.dispose();
    }

    // ---- 3. Secondary Flanking Pilasters & Rear Structural Ribs (Strictly Inside |x| <= 0.96m) ----
    const pilasterH = L.shaftH - 0.04;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, L.wallD + 0.08, 0.014, 2, 2.5));
    const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.04, 0.075, L.wallD + 0.12, 0.012, 1, 2.5));
    const pilBaseGeo = makeRoundedBox(L.pilasterW + 0.04, 0.085, L.wallD + 0.12, 0.012, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;

        const pil = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pil.position.set(px, L.shaftBotY + L.shaftH * 0.5, 0);
        animGroup.add(pil);

        const pCap = makeMesh(`wall_pilaster_cap_${tag}`, pilCapGeo, matStone);
        pCap.position.set(px, L.shaftTopY - 0.042, 0);
        const pBase = makeMesh(`wall_pilaster_base_${tag}`, pilBaseGeo, matStone);
        pBase.position.set(px, L.shaftBotY + 0.045, 0);
        animGroup.add(pCap, pBase);
    }
    pilasterGeo.dispose();
    pilCapGeo.dispose();
    pilBaseGeo.dispose();

    // ---- 4. Dual-Side Recessed Architectural Niches (Zero Coplanar Z-Fight) ----
    const frontNiche = markNamedPart(makeMesh(
        'front_niche_panel',
        makeRecessedPanel(L.nicheW, L.nicheH, 0.13, 0.085, 0.075, 0.012, { upAxis: '+z' }),
        matTrim
    ));
    frontNiche.position.set(0, L.nicheCenterY, L.wallD * 0.5 + 0.048);
    animGroup.add(frontNiche);

    const lintelPts = [
        [-0.56, 0.09], [0.56, 0.09], [0.48, -0.07], [-0.48, -0.07]
    ];
    const lintelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lintelPts, 0.15, 0.012, { axis: 'z', cornerRadius: 0.014 }));
    const frontLintel = markNamedPart(makeMesh('front_arch_lintel', lintelGeo, matStone));
    frontLintel.position.set(0, L.nicheCenterY + L.nicheH * 0.5 + 0.055, L.wallD * 0.5 + 0.052);
    animGroup.add(frontLintel);
    lintelGeo.dispose();

    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.nicheW + 0.14, 0.075, 0.17, 0.012, 1, 2.5));
    const frontSill = markNamedPart(makeMesh('front_niche_sill', sillGeo, matStone));
    frontSill.position.set(0, L.nicheCenterY - L.nicheH * 0.5 - 0.032, L.wallD * 0.5 + 0.056);
    animGroup.add(frontSill);
    sillGeo.dispose();

    const backNiche = markNamedPart(makeMesh(
        'back_niche_panel',
        makeRecessedPanel(L.nicheW * 0.88, L.nicheH * 0.82, 0.10, 0.075, 0.055, 0.010, { upAxis: '-z' }),
        matTrim
    ));
    backNiche.position.set(0, L.nicheCenterY, -(L.wallD * 0.5 + 0.034));
    animGroup.add(backNiche);

    const backRibGeo = makeRoundedBox(0.10, L.shaftH - 0.14, 0.07, 0.010, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rib = makeMesh(`back_buttress_rib_${sgn > 0 ? 'l' : 'r'}`, backRibGeo, matStone);
        rib.position.set(sgn * 0.56, L.shaftBotY + L.shaftH * 0.5, -(L.wallD * 0.5 + 0.022));
        animGroup.add(rib);
    }
    backRibGeo.dispose();

    if (ruinStyle === 'overgrown_arch') {
        const archOuterR = L.nicheW * 0.52;
        const archPts = [];
        for (let i = 0; i <= 10; i++) {
            const a = (i / 10) * Math.PI;
            archPts.push([Math.cos(a) * archOuterR, Math.sin(a) * (archOuterR * 0.42)]);
        }
        archPts.push([-archOuterR + 0.12, 0]);
        for (let i = 10; i >= 0; i--) {
            const a = (i / 10) * Math.PI;
            archPts.push([Math.cos(a) * (archOuterR - 0.12), Math.sin(a) * ((archOuterR - 0.12) * 0.38)]);
        }
        const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.14, 0.012, { axis: 'z', cornerRadius: 0.008 }));
        const archCrown = markNamedPart(makeMesh('overgrown_arch_crown', archGeo, matTrim));
        archCrown.position.set(0, L.nicheCenterY + L.nicheH * 0.5 + 0.09, L.wallD * 0.5 + 0.06);
        animGroup.add(archCrown);
        archGeo.dispose();

        const colH = L.nicheH - 0.06;
        const colPairs = [
            [0, 0], [L.rColumn * 1.25, 0], [L.rColumn * 1.25, 0.06],
            [L.rColumn * 0.95, 0.09], [L.rColumn * 0.86, colH * 0.5], [L.rColumn * 0.82, colH - 0.09],
            [L.rColumn * 1.28, colH - 0.05], [L.rColumn * 1.28, colH], [0, colH]
        ];
        const colGeo = makeLatheProfile(colPairs, 12);
        for (const sgn of [-1, 1]) {
            const colMesh = markNamedPart(makeMesh(`arch_colonnette_${sgn > 0 ? 'l' : 'r'}`, colGeo, matStone));
            colMesh.position.set(sgn * (L.nicheW * 0.5 - 0.05), L.nicheCenterY - L.nicheH * 0.5 + 0.02, L.wallD * 0.5 + 0.09);
            animGroup.add(colMesh);
        }
        colGeo.dispose();
    }

    // ---- 5. Carved Rune Tablet & Mounted Surface Decal ----
    const tabletW = L.nicheW - 0.24;
    const tabletH = Math.min(0.84, L.nicheH - 0.28);
    const runeTablet = markNamedPart(makeMesh(
        'rune_tablet_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(tabletW, tabletH, 0.055, 0.010, 1, 2.5)),
        matStone
    ));
    runeTablet.position.set(0, L.nicheCenterY, L.wallD * 0.5 + 0.068);
    animGroup.add(runeTablet);

    mountSurfaceDecal('rune_tablet_decal', runeTablet, matRuneDecal, [tabletW * 0.84, tabletH * 0.84], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // ---- 6. Anti-Tiling Ashlar Stone Relief & Iron Tie-Clamps ----
    const ashlarSpecs = [
        [-0.62, L.shaftBotY + 0.26, L.wallD * 0.5 + 0.008, 0.24, 0.13, 0.028],
        [0.60, L.shaftBotY + 0.62, L.wallD * 0.5 + 0.010, 0.22, 0.14, 0.032],
        [-0.58, L.shaftTopY - 0.24, L.wallD * 0.5 + 0.008, 0.26, 0.12, 0.026],
        [0.62, L.shaftTopY - 0.36, L.wallD * 0.5 + 0.009, 0.20, 0.13, 0.028],
        [-0.64, L.shaftBotY + 0.42, -(L.wallD * 0.5 + 0.008), 0.24, 0.14, 0.028],
        [0.62, L.shaftTopY - 0.28, -(L.wallD * 0.5 + 0.009), 0.25, 0.13, 0.030],
        [-0.22, L.dadoH * 0.52, L.wallD * 0.5 + 0.034, 0.28, 0.15, 0.028],
        [0.32, L.dadoH * 0.48, -(L.wallD * 0.5 + 0.034), 0.26, 0.15, 0.028]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah, ad] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, ad, 0.008, 1, 2.4);
        const aMesh = makeMesh(`wall_ashlar_${i + 1}`, aGeo, i % 2 === 0 ? matTrim : matStone);
        aMesh.position.set(ax, ay, az);
        aMesh.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.042, 0.026, 0.006, 1, 2.6));
    const rivetGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.036, 8);
    const clampPositions = [
        [-0.64, L.shaftBotY + 0.08, L.wallD * 0.5 + 0.012],
        [0.64, L.shaftBotY + 0.08, L.wallD * 0.5 + 0.012],
        [-0.64, L.shaftTopY - 0.10, -(L.wallD * 0.5 + 0.012)],
        [0.64, L.shaftTopY - 0.10, -(L.wallD * 0.5 + 0.012)]
    ];
    for (let i = 0; i < clampPositions.length; i++) {
        const [cx, cy, cz] = clampPositions[i];
        const cl = makeMesh(`iron_tie_clamp_${i + 1}`, clampGeo, matIron);
        cl.position.set(cx, cy, cz);
        animGroup.add(cl);
        for (const rSgn of [-1, 1]) {
            const rv = makeMesh(`iron_clamp_rivet_${i + 1}_${rSgn > 0 ? 'l' : 'r'}`, rivetGeo, matBronze);
            rv.rotation.x = Math.PI * 0.5;
            rv.position.set(cx + rSgn * 0.044, cy, cz);
            animGroup.add(rv);
        }
    }
    clampGeo.dispose();
    rivetGeo.dispose();

    // ---- 7. Optional Twin Bronze Rune Braziers & Glowing Arcane Crystals ----
    if (hasRuneBrazier) {
        const bowlPairs = [
            [0, 0], [L.rBowl * 0.45, 0], [L.rBowl * 0.65, 0.03],
            [L.rBowl * 1.02, 0.08], [L.rBowl * 1.12, 0.12], [L.rBowl * 0.92, 0.12],
            [L.rBowl * 0.72, 0.075], [0, 0.072]
        ];
        const bowlGeo = makeLatheProfile(bowlPairs, 12);
        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0)));
        const brazierY = L.nicheCenterY + 0.22;
        const brazierZ = L.wallD * 0.5 + 0.16;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * L.pilasterX;

            const plate = makeMesh(`brazier_mount_plate_${tag}`, makeRoundedBox(0.11, 0.22, 0.04, 0.008, 1, 2.5), matIron);
            plate.position.set(bx, brazierY - 0.05, L.wallD * 0.5 + 0.042);
            animGroup.add(plate);

            makeStrutBetween(
                `brazier_bracket_arm_${tag}`,
                [bx, brazierY - 0.11, L.wallD * 0.5 + 0.03],
                [bx, brazierY + 0.02, brazierZ],
                [0.018, 0.014],
                matIron,
                { embed: 0.015, radialSeg: 8, parent: animGroup }
            );

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matBronze));
            bowl.position.set(bx, brazierY, brazierZ);
            animGroup.add(bowl);

            const crystal = markNamedPart(makeMesh(`brazier_rune_core_${tag}`, crystalGeo, matGlow, false));
            crystal.scale.set(0.85, 1.45, 0.85);
            crystal.position.set(bx, brazierY + 0.145, brazierZ);
            crystal.rotation.y = sgn * 0.4;
            animGroup.add(crystal);
        }
        bowlGeo.dispose();
        crystalGeo.dispose();
    }

    // ---- 8. Organic Moss Cushions, Hanging Vines & Grounded Corner Rubble ----
    const mossSpecs = [
        { name: 'moss_top_l', pos: [-0.62, L.shaftTopY + 0.06, L.wallD * 0.5 + 0.01], scale: [1.8, 0.55, 0.95], r: 0.11 },
        { name: 'moss_top_r', pos: [0.54, L.shaftTopY + 0.05, -(L.wallD * 0.5 + 0.01)], scale: [1.6, 0.52, 0.88], r: 0.10 },
        { name: 'moss_sill_f', pos: [-0.32, L.nicheCenterY - L.nicheH * 0.5 + 0.01, L.wallD * 0.5 + 0.08], scale: [1.4, 0.45, 0.85], r: 0.085 },
        { name: 'moss_dado_r', pos: [0.48, L.dadoH + 0.04, L.wallD * 0.5 + 0.035], scale: [1.5, 0.48, 0.82], r: 0.09 }
    ];
    for (let i = 0; i < mossSpecs.length; i++) {
        const ms = mossSpecs[i];
        const mGeo = makeSmoothBlob(ms.r, {
            wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.2,
            scaleX: ms.scale[0], scaleY: ms.scale[1], scaleZ: ms.scale[2], seed: 101 + i * 17
        });
        const mMesh = makeMesh(ms.name, mGeo, matMoss);
        mMesh.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
        animGroup.add(mMesh);
        mGeo.dispose();
    }

    const vineFrontPts = [
        [-0.72, L.shaftTopY + 0.06, L.wallD * 0.5 + 0.03],
        [-0.64, L.shaftTopY - 0.28, L.wallD * 0.5 + 0.045],
        [-0.54, L.nicheCenterY + 0.34, L.wallD * 0.5 + 0.055],
        [-0.60, L.nicheCenterY - 0.18, L.wallD * 0.5 + 0.048],
        [-0.50, L.dadoH + 0.06, L.wallD * 0.5 + 0.045]
    ];
    const vineFrontGeo = makeTaperedTube(vineFrontPts, [0.024, 0.020, 0.017, 0.014, 0.010], 14, 6);
    const vineFront = markNamedPart(makeMesh('ruin_vine_front', vineFrontGeo, matVine));
    animGroup.add(vineFront);
    vineFrontGeo.dispose();

    const vineBackPts = [
        [0.58, L.shaftTopY + 0.05, -(L.wallD * 0.5 + 0.03)],
        [0.48, L.shaftTopY - 0.38, -(L.wallD * 0.5 + 0.042)],
        [0.42, L.nicheCenterY - 0.10, -(L.wallD * 0.5 + 0.045)],
        [0.52, L.dadoH + 0.08, -(L.wallD * 0.5 + 0.040)]
    ];
    const vineBackGeo = makeTaperedTube(vineBackPts, [0.022, 0.018, 0.014, 0.010], 12, 6);
    const vineBack = markNamedPart(makeMesh('ruin_vine_back', vineBackGeo, matVine));
    animGroup.add(vineBack);
    vineBackGeo.dispose();

    const rubbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.105, 0)));
    const rubbleSpecs = [
        { name: 'ruin_rubble_fl', pos: [-0.72, 0.052, L.wallD * 0.5 + 0.08], scale: [1.25, 0.62, 1.05], rot: [0.1, 0.4, 0.08] },
        { name: 'ruin_rubble_fr', pos: [0.68, 0.045, L.wallD * 0.5 + 0.07], scale: [1.05, 0.54, 0.92], rot: [-0.08, 1.1, -0.06] },
        { name: 'ruin_rubble_bl', pos: [-0.58, 0.048, -(L.wallD * 0.5 + 0.07)], scale: [1.15, 0.58, 0.95], rot: [0.06, 0.8, -0.05] }
    ];
    for (const rb of rubbleSpecs) {
        const rMesh = makeMesh(rb.name, rubbleGeo, matStone);
        rMesh.scale.set(rb.scale[0], rb.scale[1], rb.scale[2]);
        rMesh.position.set(rb.pos[0], rb.pos[1], rb.pos[2]);
        rMesh.rotation.set(rb.rot[0], rb.rot[1], rb.rot[2]);
        animGroup.add(rMesh);
    }
    rubbleGeo.dispose();

    // ---- 9. Standard 2.0m Modular Snap Sockets & Architecture Collider ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.nicheCenterY, L.wallD * 0.5 + 0.12], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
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