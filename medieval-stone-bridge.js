// Asset: medieval_stone_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m medieval stone arch bridge with sculpted voussoir vault, battlements, and wrought-iron lanterns.
// Archetype: road_track_bridge | Rig: static_diorama | Grid-locked 6.0m Z span.

export const meta = {
    id: 'medieval_stone_bridge',
    name: 'Medieval Stone Arch Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'bridge_span'],
    sceneTags: ['bridge', 'medieval', 'stone', 'arch', 'fortress', 'river', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'castle_granite', options: ['castle_granite', 'mossy_limestone', 'sandstone_keep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.60, min: 1.20, max: 2.00, step: 0.10 },
        parapetHeight: { type: 'number', group: 'proportion', default: 0.92, min: 0.72, max: 1.12, step: 0.08 },
        crenellationCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasLanternPosts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Castle Granite Span',
            values: { colorway: 'castle_granite', accentColor: '', archHeight: 1.60, parapetHeight: 0.92, crenellationCount: 4, hasLanternPosts: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Crossing Span',
            values: { colorway: 'castle_granite', accentColor: '', archHeight: 1.20, parapetHeight: 0.72, crenellationCount: 2, hasLanternPosts: false, nightMode: false }
        },
        grand_max: {
            label: 'Fortified Keep Bridge',
            values: { colorway: 'sandstone_keep', accentColor: '', archHeight: 2.00, parapetHeight: 1.12, crenellationCount: 6, hasLanternPosts: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Watch Night',
            values: { colorway: 'castle_granite', accentColor: '#FF9E2C', archHeight: 1.70, parapetHeight: 0.96, crenellationCount: 5, hasLanternPosts: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Abbey Bridge',
            values: { colorway: 'mossy_limestone', accentColor: '#56A846', archHeight: 1.50, parapetHeight: 0.80, crenellationCount: 3, hasLanternPosts: false, nightMode: false }
        }
    },
    relatedAssets: [
        'medieval_bridge_gatehouse',
        'medieval_cobble_approach_road',
        'medieval_river_canal_straight',
        'medieval_wooden_drawbridge'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['castle_granite', 'mossy_limestone', 'sandstone_keep'], 'castle_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 1.20, 2.00, 1.60);
    const parapetHeight = clamp(options.parapetHeight, 0.72, 1.12, 0.92);
    const crenellationCount = clampInt(options.crenellationCount, 2, 6, 4);
    const hasLanternPosts = options.hasLanternPosts !== undefined ? Boolean(options.hasLanternPosts) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, parapetHeight, crenellationCount, hasLanternPosts, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        castle_granite: {
            stone: '#7A828E',
            stoneDark: '#565E6A',
            trim: '#9BA3AF',
            cobble: '#636A75',
            wood: '#6E4726',
            iron: '#3A414A',
            brass: '#D4A24C',
            banner: '#C93B4B',
            glow: '#FF9E2C'
        },
        mossy_limestone: {
            stone: '#8B9182',
            stoneDark: '#5E6857',
            trim: '#A8AE9C',
            cobble: '#6F7568',
            wood: '#7A5432',
            iron: '#39423D',
            brass: '#C9A252',
            banner: '#3B8C5A',
            glow: '#FFB347'
        },
        sandstone_keep: {
            stone: '#B89A74',
            stoneDark: '#8C704E',
            trim: '#D1B894',
            cobble: '#9B7F5C',
            wood: '#7D4F2A',
            iron: '#433D38',
            brass: '#DCA848',
            banner: '#2F6FD6',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.castle_granite;
    const glowHex = resolveHex(accentColor, pal.glow);
    const sm = roleProfile.smoothness || 2.4;

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        roadW: 3.84,
        curbW: 0.48,
        parapetW: 0.34,
        bridgeW: 5.48,
        bridgeHalfW: 2.74,
        archH: archHeight,
        archSpanHalf: 2.12,
        springY: Math.max(0.28, archHeight * 0.24),
        crownThick: 0.34,
        deckY: archHeight + 0.34,
        deckSlabH: 0.22,
        curbH: 0.14,
        parapetH: parapetHeight,
        copingH: 0.10,
        crenellations: crenellationCount
    });

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneDark = makeMat('mat_bridge_stone_dark', 'stone_mineral', {
        color: pal.stoneDark,
        roughness: 0.90,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.82,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone'
    });
    const matCobble = makeMat('mat_bridge_cobble', 'primary_surface', {
        color: pal.cobble,
        roughness: 0.86,
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone'
    });
    const matWood = makeMat('mat_bridge_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.03,
        microTexture: true,
        microKind: 'wood'
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matBanner = makeMat('mat_bridge_banner', 'cloth_accent', {
        color: pal.banner,
        roughness: 0.78,
        metalness: 0.02,
        microTexture: true,
        microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_bridge_lantern_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const heraldryDecalMat = makeCanvasDecal('mat_bridge_heraldry_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.stoneDark,
            primaryColor: pal.banner,
            accentColor: pal.brass,
            transparentBg: true
        });
    }, {
        size: 256,
        roughness: 0.48,
        metalness: 0.12,
        polygonOffset: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.castle_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_stone_dark) matByName.mat_bridge_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_cobble) matByName.mat_bridge_cobble.color.set(p.cobble);
        if (matByName.mat_bridge_wood) matByName.mat_bridge_wood.color.set(p.wood);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_banner) matByName.mat_bridge_banner.color.set(p.banner);
        if (matByName.mat_bridge_lantern_glow) {
            matByName.mat_bridge_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_bridge_lantern_glow, g, 1.55);
        }
    });

    // 1. Primary Sculpted Stone Arch Vault & Abutment Spandrel (axis: 'x' maps 2D u -> +Z, v -> +Y)
    const archRise = L.archH - L.springY;
    const spandrelTopY = L.deckY - L.deckSlabH + 0.02;
    const spandrelBevel = 0.014;
    const uEdge = L.halfSnap - spandrelBevel;
    const spandrelPts = [
        [-uEdge, 0.0],
        [-L.archSpanHalf, 0.0],
        [-L.archSpanHalf, L.springY]
    ];
    const archSegs = 14;
    for (let i = 1; i < archSegs; i++) {
        const theta = Math.PI - (i / archSegs) * Math.PI;
        spandrelPts.push([
            Math.cos(theta) * L.archSpanHalf,
            L.springY + Math.sin(theta) * archRise
        ]);
    }
    spandrelPts.push(
        [L.archSpanHalf, L.springY],
        [L.archSpanHalf, 0.0],
        [uEdge, 0.0],
        [uEdge, spandrelTopY],
        [-uEdge, spandrelTopY]
    );

    const vaultGeo = makeBeveledExtrude(spandrelPts, L.bridgeW - 0.16, spandrelBevel, {
        axis: 'x',
        bevelSegments: 2,
        creaseDeg: 42
    });
    const archVault = markNamedPart(makeMesh('bridge_arch_vault', vaultGeo, matStone));
    archVault.position.set(0, 0, 0);
    animGroup.add(archVault);

    // 2. Flush Modular Road Deck Slab (flatAxes: ['z'] for watertight 6.0m seam)
    const deckSlabGeo = makeRoundedBox(L.roadW + L.curbW * 2 + 0.12, L.deckSlabH, L.snap, 0.016, {
        segments: 1,
        smoothness: sm,
        flatAxes: ['z']
    });
    const deckSlab = markNamedPart(makeMesh('bridge_deck_slab', deckSlabGeo, matCobble));
    deckSlab.position.set(0, L.deckY - L.deckSlabH * 0.5, 0);
    animGroup.add(deckSlab);

    // 3. Raised Cobblestone Runner Blocks & Iron Expansion Strips (>= 0.012m relief, no polygonOffset)
    const cobbleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.020, 0.62, 0.006, 1, 2.5));
    const stoneRows = 7;
    for (let r = 0; r < stoneRows; r++) {
        const rz = -2.46 + r * 0.82;
        for (const cx of [-1.22, -0.42, 0.42, 1.22]) {
            const stagger = (r % 2 === 0 ? 0.08 : -0.08) * (cx > 0 ? 1 : -1);
            const cob = makeMesh(`bridge_cobble_${r}_${cx > 0 ? 'p' : 'n'}_${Math.abs(Math.round(cx * 10))}`, cobbleGeo, (r + (cx > 0 ? 1 : 0)) % 2 === 0 ? matStone : matStoneDark);
            cob.position.set(cx + stagger, L.deckY + 0.008, rz);
            cob.rotation.set((rand() - 0.5) * 0.02, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.02);
            animGroup.add(cob);
        }
    }
    cobbleGeo.dispose();

    const jointStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.12, 0.018, 0.09, 0.004, 1, 2.6));
    for (const [idx, jz] of [-2.82, 2.82].entries()) {
        const strip = markNamedPart(makeMesh(`bridge_expansion_joint_${idx + 1}`, jointStripGeo, matIron));
        strip.position.set(0, L.deckY + 0.009, jz);
        animGroup.add(strip);
    }
    jointStripGeo.dispose();

    // 4. Timber Under-Arch Haunch Beams & Iron Straps (warm wood + brushed metal PBR contrast)
    const beamY = L.springY + archRise * 0.46;
    const beamZ = Math.sqrt(Math.max(0.05, 1 - Math.pow((beamY - L.springY) / archRise, 2))) * L.archSpanHalf;
    const timberGeo = makeRoundedBox(L.bridgeW - 0.24, 0.16, 0.16, 0.014, 1, 2.4);
    const strapGeo = makeRoundedBox(0.08, 0.19, 0.19, 0.006, 1, 2.6);
    for (const [bi, bz] of [-beamZ + 0.08, beamZ - 0.08].entries()) {
        const beam = makeMesh(`bridge_under_timber_${bi + 1}`, timberGeo, matWood);
        beam.position.set(0, beamY, bz);
        animGroup.add(beam);
        for (const sx of [-1.6, 0, 1.6]) {
            const strap = makeMesh(`bridge_timber_strap_${bi + 1}_${sx}`, strapGeo, matIron);
            strap.position.set(sx, beamY, bz);
            animGroup.add(strap);
        }
    }
    timberGeo.dispose();
    strapGeo.dispose();

    // 5. Symmetrical Left/Right Facades: Cutwater Piers, Voussoir Arch Trim, Curbs, Drains, Parapets & Battlements
    const curbX = L.roadW * 0.5 + L.curbW * 0.5;
    const parapetX = L.roadW * 0.5 + L.curbW + L.parapetW * 0.5 - 0.02;
    const curbTopY = L.deckY + L.curbH;
    const parapetBaseY = curbTopY - 0.02;
    const parapetTopY = parapetBaseY + L.parapetH;

    const drainGeo = makeRecessedPanel(0.32, 0.048, 0.46, 0.036, 0.032, 0.005, { upAxis: '+y' });
    const cutwaterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, spandrelTopY - 0.06, 0.58, 0.024, { segments: 1, smoothness: 2.4, taper: 0.86 }));
    const cutwaterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.12, 0.64, 0.018, 1, 2.5));
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.22, 0.28, 0.014, 1, 2.5));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.34, 0.32, 0.018, { segments: 1, smoothness: 2.5, taper: 1.18 }));
    const merlonW = L.parapetW + 0.04;
    const merlonLen = Math.min(0.68, (L.snap - 0.9) / L.crenellations * 0.58);
    const merlonH = 0.26;
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, merlonH, merlonLen, 0.016, 1, 2.5));
    const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW + 0.04, 0.06, merlonLen + 0.04, 0.010, 1, 2.6));
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.54, 0.54, 0.012, 1, 2.5));

    // Shared lantern parts
    const lanternCapGeo = makeLatheProfile([
        [0, 0.0], [0.15, 0.0], [0.13, 0.06], [0.06, 0.14], [0.025, 0.19], [0, 0.22]
    ], 6);
    const lanternBaseGeo = makeLatheProfile([
        [0, 0.0], [0.05, 0.0], [0.11, 0.05], [0.11, 0.09], [0, 0.09]
    ], 6);
    const lanternCoreGeo = makeLatheProfile([
        [0, 0.0], [0.075, 0.0], [0.09, 0.11], [0.075, 0.22], [0, 0.22]
    ], 6);
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.22, 0.46, 0.016, 1, 2.5));
    const postGeo = makeRoundedBox(0.075, 1.12, 0.075, 0.010, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        // Raised granite curb walkway (flush 6m)
        const curb = markNamedPart(makeMesh(`bridge_curb_${tag}`, makeRoundedBox(L.curbW, L.curbH + 0.04, L.snap, 0.016, {
            segments: 1,
            smoothness: sm,
            flatAxes: ['z']
        }), matTrim));
        curb.position.set(sgn * curbX, L.deckY + L.curbH * 0.5 - 0.02, 0);
        animGroup.add(curb);

        // Recessed cast-iron storm drains
        for (const [di, dz] of [-1.45, 1.45].entries()) {
            const drain = makeMesh(`bridge_drain_${tag}_${di + 1}`, drainGeo, matIron);
            drain.position.set(sgn * (L.roadW * 0.5 - 0.20), L.deckY - 0.016, dz);
            animGroup.add(drain);
        }

        // Outer stone parapet wall (flush 6m)
        const parapet = markNamedPart(makeMesh(`bridge_parapet_${tag}`, makeRoundedBox(L.parapetW, L.parapetH, L.snap, 0.018, {
            segments: 1,
            smoothness: sm,
            flatAxes: ['z']
        }), matStone));
        parapet.position.set(sgn * parapetX, parapetBaseY + L.parapetH * 0.5, 0);
        animGroup.add(parapet);

        // Stepped coping ledge atop parapet (protrudes cleanly in X, flush in Z)
        const coping = markNamedPart(makeMesh(`bridge_coping_${tag}`, makeRoundedBox(L.parapetW + 0.10, L.copingH, L.snap, 0.016, {
            segments: 1,
            smoothness: sm,
            flatAxes: ['z']
        }), matTrim));
        coping.position.set(sgn * parapetX, parapetTopY + L.copingH * 0.5 - 0.01, 0);
        animGroup.add(coping);

        // Exterior cornice stringcourse molding along deck level
        const cornice = makeMesh(`bridge_cornice_${tag}`, makeRoundedBox(0.14, 0.16, L.snap, 0.014, {
            segments: 1,
            smoothness: sm,
            flatAxes: ['z']
        }), matTrim);
        cornice.position.set(sgn * (L.bridgeHalfW - 0.02), L.deckY - 0.06, 0);
        animGroup.add(cornice);

        // Cutwater stone buttresses at both piers
        for (const [ci, cz] of [-2.58, 2.58].entries()) {
            const cw = makeMesh(`bridge_cutwater_${tag}_${ci + 1}`, cutwaterGeo, matStoneDark);
            cw.position.set(sgn * (L.bridgeHalfW - 0.04), (spandrelTopY - 0.06) * 0.5, cz);
            animGroup.add(cw);

            const cap = makeMesh(`bridge_cutwater_cap_${tag}_${ci + 1}`, cutwaterCapGeo, matTrim);
            cap.position.set(sgn * (L.bridgeHalfW - 0.03), spandrelTopY - 0.04, cz);
            animGroup.add(cap);
        }

        // Sculpted stone voussoirs + center keystone framing the arch facade
        const voussoirCount = 9;
        for (let vi = 0; vi < voussoirCount; vi++) {
            const theta = Math.PI * (0.10 + (vi / (voussoirCount - 1)) * 0.80);
            const vz = Math.cos(theta) * (L.archSpanHalf + 0.06);
            const vy = L.springY + Math.sin(theta) * (archRise + 0.06);
            const isCenter = vi === Math.floor(voussoirCount / 2);
            const stone = makeMesh(`bridge_voussoir_${tag}_${vi + 1}`, isCenter ? keystoneGeo : voussoirGeo, isCenter ? matTrim : matStoneDark);
            stone.position.set(sgn * (L.bridgeHalfW - 0.06), vy, vz);
            stone.rotation.x = Math.PI * 0.5 - theta;
            animGroup.add(stone);
        }

        // Battlement crenellation merlons
        for (let mi = 0; mi < L.crenellations; mi++) {
            const mz = -L.halfSnap + (mi + 0.5) * (L.snap / L.crenellations);
            const merlon = makeMesh(`bridge_merlon_${tag}_${mi + 1}`, merlonGeo, matStone);
            merlon.position.set(sgn * parapetX, parapetTopY + L.copingH + merlonH * 0.5 - 0.03, mz);
            animGroup.add(merlon);

            const mCap = makeMesh(`bridge_merlon_cap_${tag}_${mi + 1}`, merlonCapGeo, matTrim);
            mCap.position.set(sgn * parapetX, parapetTopY + L.copingH + merlonH - 0.01, mz);
            animGroup.add(mCap);
        }

        // Outer center heraldic shield plaque + 256px medieval heraldry decal
        const plaque = markNamedPart(makeMesh(`bridge_heraldry_plaque_${tag}`, plaqueGeo, matStoneDark));
        plaque.position.set(sgn * (parapetX + L.parapetW * 0.5 + 0.02), parapetBaseY + L.parapetH * 0.52, 0);
        animGroup.add(plaque);
        mountSurfaceDecal(`bridge_heraldry_decal_${tag}`, plaque, heraldryDecalMat, [0.44, 0.44], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        // Optional wrought-iron medieval lantern posts
        if (hasLanternPosts) {
            for (const [li, lz] of [-2.05, 2.05].entries()) {
                const postBaseY = parapetTopY + L.copingH - 0.02;
                const plinth = makeMesh(`bridge_lantern_plinth_${tag}_${li + 1}`, plinthGeo, matTrim);
                plinth.position.set(sgn * parapetX, postBaseY + 0.10, lz);
                animGroup.add(plinth);

                const post = markNamedPart(makeMesh(`bridge_lantern_post_${tag}_${li + 1}`, postGeo, matIron));
                post.position.set(sgn * parapetX, postBaseY + 0.18 + 0.54, lz);
                animGroup.add(post);

                const armTopY = postBaseY + 1.24;
                const armInX = sgn * (parapetX - 0.34);
                const postX = sgn * parapetX;
                makeStrutBetween(`bridge_lantern_arm_${tag}_${li + 1}`, [postX, armTopY, lz], [armInX, armTopY, lz], [0.026, 0.022], matIron, {
                    embed: 0.02,
                    radialSeg: 6,
                    parent: animGroup
                });
                makeStrutBetween(`bridge_lantern_brace_${tag}_${li + 1}`, [postX, armTopY - 0.28, lz], [sgn * (parapetX - 0.22), armTopY, lz], [0.020, 0.018], matIron, {
                    embed: 0.02,
                    radialSeg: 6,
                    parent: animGroup
                });

                const lanternGroup = makeGroup(`bridge_lantern_housing_${tag}_${li + 1}`);
                lanternGroup.position.set(armInX, armTopY - 0.36, lz);
                animGroup.add(lanternGroup);

                const lBase = makeMesh(`bridge_lantern_base_${tag}_${li + 1}`, lanternBaseGeo, matIron);
                lBase.position.set(0, 0, 0);
                lanternGroup.add(lBase);

                const lCore = makeMesh(`bridge_lantern_core_${tag}_${li + 1}`, lanternCoreGeo, matGlow, false);
                lCore.position.set(0, 0.08, 0);
                lanternGroup.add(lCore);

                const lCap = makeMesh(`bridge_lantern_cap_${tag}_${li + 1}`, lanternCapGeo, matBrass);
                lCap.position.set(0, 0.28, 0);
                lanternGroup.add(lCap);
            }
        }
    }

    drainGeo.dispose();
    cutwaterGeo.dispose();
    cutwaterCapGeo.dispose();
    voussoirGeo.dispose();
    keystoneGeo.dispose();
    merlonGeo.dispose();
    merlonCapGeo.dispose();
    plaqueGeo.dispose();
    lanternCapGeo.dispose();
    lanternBaseGeo.dispose();
    lanternCoreGeo.dispose();
    plinthGeo.dispose();
    postGeo.dispose();

    // 6. Hero Asymmetric Storytelling Accent: Wrought-Iron Pennant Banner on +X Parapet & Water Gauge on -X Pier
    const poleX = parapetX + 0.06;
    const poleY0 = parapetTopY + L.copingH - 0.04;
    const bannerPole = markNamedPart(makeMesh('bridge_banner_pole', makeRoundedBox(0.055, 1.32, 0.055, 0.010, 1, 2.6), matWood));
    bannerPole.position.set(poleX, poleY0 + 0.64, 0.85);
    animGroup.add(bannerPole);

    const poleFinial = makeMesh('bridge_banner_finial', makeLatheProfile([[0, 0], [0.05, 0.03], [0.025, 0.11], [0, 0.15]], 6), matBrass);
    poleFinial.position.set(poleX, poleY0 + 1.28, 0.85);
    animGroup.add(poleFinial);

    const crossbar = makeMesh('bridge_banner_crossbar', makeRoundedBox(0.045, 0.045, 0.44, 0.008, 1, 2.6), matIron);
    crossbar.position.set(poleX + 0.04, poleY0 + 1.18, 0.85);
    animGroup.add(crossbar);

    const pennantPts = [
        [0, 0],
        [0.18, 0.14],
        [0.18, 0.72],
        [-0.18, 0.72],
        [-0.18, 0.14]
    ];
    const pennant = markNamedPart(makeMesh('bridge_heraldic_pennant', makeBeveledExtrude(pennantPts, 0.024, 0.004, { axis: 'x', bevelSegments: 1 }), matBanner));
    pennant.position.set(poleX + 0.05, poleY0 + 0.48, 0.85);
    animGroup.add(pennant);

    const gaugeBoard = makeMesh('bridge_water_gauge_board', makeRoundedBox(0.06, 0.84, 0.18, 0.008, 1, 2.5), matWood);
    gaugeBoard.position.set(-(L.bridgeHalfW + 0.14), 0.46, -2.58);
    animGroup.add(gaugeBoard);

    const ironRingGeo = makeRoundedBox(0.04, 0.10, 0.10, 0.012, 1, 2.5);
    const mooringRing = makeMesh('bridge_mooring_ring', ironRingGeo, matIron);
    mooringRing.position.set(-(L.bridgeHalfW + 0.15), 0.72, 2.58);
    animGroup.add(mooringRing);
    ironRingGeo.dispose();

    // 7. Standard Modular Bridge Ports & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(deckSlab, { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(archVault, { name: 'col_bridge_abutment', type: 'box', parentNode: animGroup, layer: 'architecture' });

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