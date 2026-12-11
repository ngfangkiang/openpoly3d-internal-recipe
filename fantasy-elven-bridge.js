// Asset: fantasy_elven_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 6m grid-locked elven lancet-arch bridge with harp-leaf balustrades, filigree medallion, and crystal lantern pylons.
// Rig: static_diorama (locked 6.0m span, entry_port/exit_port tangent sockets, 3 architecture colliders).

export const meta = {
    id: 'fantasy_elven_bridge',
    name: 'Fantasy Elven Arch Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'bridge_span', 'tiling_surface'],
    sceneTags: ['bridge', 'elven', 'fantasy', 'arch', 'stone', 'lantern', 'modular'],
    region: ['fantasy_elven'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silverleaf_marble', options: ['silverleaf_marble', 'autumn_gilded', 'moonlit_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.72, min: 0.48, max: 0.96, step: 0.08 },
        balusterPairs: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasLanternPylons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Silverleaf Archway', values: { colorway: 'silverleaf_marble', accentColor: '', archHeight: 0.72, balusterPairs: 4, hasLanternPylons: true, nightMode: false } },
        compact_min: { label: 'Low Garden Footbridge', values: { colorway: 'silverleaf_marble', accentColor: '', archHeight: 0.48, balusterPairs: 3, hasLanternPylons: false, nightMode: false } },
        grand_max: { label: 'Grand Autumn Span', values: { colorway: 'autumn_gilded', accentColor: '', archHeight: 0.96, balusterPairs: 5, hasLanternPylons: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Lantern Span', values: { colorway: 'moonlit_jade', accentColor: '#00E5FF', archHeight: 0.80, balusterPairs: 4, hasLanternPylons: true, nightMode: true } },
        alt_silhouette: { label: 'Open Jade Crossing', values: { colorway: 'moonlit_jade', accentColor: '#FF9E2C', archHeight: 0.64, balusterPairs: 5, hasLanternPylons: false, nightMode: false } }
    },
    relatedAssets: ['elven_forest_gatehouse', 'elven_river_lantern_post', 'elven_stone_gazebo', 'elven_starlight_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeRecessedPanel, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silverleaf_marble', 'autumn_gilded', 'moonlit_jade'], 'silverleaf_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.48, 0.96, 0.72);
    const balusterPairs = clampInt(options.balusterPairs, 3, 5, 4);
    const hasLanternPylons = options.hasLanternPylons !== undefined ? Boolean(options.hasLanternPylons) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, balusterPairs, hasLanternPylons, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        silverleaf_marble: { stone: '#E6E2D8', trim: '#C9C4B8', paver: '#D5D1C7', metal: '#D4A24C', foliage: '#3B8C5A', glass: '#B7EEFF', glow: '#00E5FF', decalBg: '#DDD8CC' },
        autumn_gilded: { stone: '#E5D8C5', trim: '#BFA98E', paver: '#CBB89D', metal: '#DDA94B', foliage: '#C95B3B', glass: '#FFE8B8', glow: '#FF9E2C', decalBg: '#D8C7AE' },
        moonlit_jade: { stone: '#CBD8D4', trim: '#95ACA6', paver: '#B4C7C1', metal: '#B8C8D4', foliage: '#2E6F5E', glass: '#A4F0F8', glow: '#00E5FF', decalBg: '#B8CBC5' }
    };
    const pal = PALETTES[colorway] || PALETTES.silverleaf_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        bridgeW: 4.4,
        walkW: 3.52,
        curbW: 0.44,
        abutmentD: 0.92,
        plinthH: 0.22,
        archH: archHeight,
        archHalfSpan: 2.08,
        deckH: 0.22,
        deckBotY: 0.22 + archHeight + 0.22,
        deckTopY: 0.22 + archHeight + 0.44,
        curbH: 0.18,
        parapetX: 1.98,
        railH: 0.86,
        pylonZ: 2.52,
        rMedallion: 0.78,
        balusterPairs,
        hasLanternPylons
    });

    const matStone = makeMat('mat_elven_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_elven_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.04, microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matPaver = makeMat('mat_elven_paver', 'primary_surface', {
        color: pal.paver, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matMetal = makeMat('mat_elven_filigree', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFoliage = makeMat('mat_elven_ivy', 'cloth_accent', {
        color: pal.foliage, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
    });
    const matGlass = makeMat('mat_elven_lantern_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_elven_crystal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_elven_medallion_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.decalBg, primaryColor: pal.metal, accentColor: glowHex, transparentBg: false
        });
    }, { size: 512, roughness: 0.62, metalness: 0.16, clipCircle: true, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silverleaf_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_elven_stone) matByName.mat_elven_stone.color.set(p.stone);
        if (matByName.mat_elven_trim) matByName.mat_elven_trim.color.set(p.trim);
        if (matByName.mat_elven_paver) matByName.mat_elven_paver.color.set(p.paver);
        if (matByName.mat_elven_filigree) matByName.mat_elven_filigree.color.set(p.metal);
        if (matByName.mat_elven_ivy) matByName.mat_elven_ivy.color.set(p.foliage);
        if (matByName.mat_elven_lantern_glass) matByName.mat_elven_lantern_glass.color.set(p.glass);
        if (matByName.mat_elven_crystal_glow) {
            matByName.mat_elven_crystal_glow.color.set(g);
            setDayEmissive(matByName.mat_elven_crystal_glow, g, 0.24);
            setNightEmissive(matByName.mat_elven_crystal_glow, g, 1.50);
        }
    });

    // 1. Twin Sculpted Abutment Piers & Stepped Plinth Footings (resting at y = 0)
    const pierH = L.deckBotY - L.plinthH + 0.04;
    const pierGeo = makeRoundedBox(L.bridgeW - 0.08, pierH, L.abutmentD, 0.025, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const plinthGeo = makeRoundedBox(L.bridgeW + 0.16, L.plinthH, L.abutmentD + 0.08, 0.03, { segments: 1, smoothness: 2.4 });
    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.04, 0.11, 0.24, 0.02, 1, 2.5));

    for (const sgnZ of [-1, 1]) {
        const tagZ = sgnZ > 0 ? 'front' : 'rear';
        const pierZ = sgnZ * (L.halfSnap - L.abutmentD * 0.5);
        const pier = markNamedPart(makeMesh(`bridge_abutment_${tagZ}`, pierGeo, matStone));
        pier.position.set(0, L.plinthH + pierH * 0.5 - 0.01, pierZ);
        animGroup.add(pier);

        const plinth = makeMesh(`bridge_plinth_${tagZ}`, plinthGeo, matTrim);
        plinth.position.set(0, L.plinthH * 0.5, sgnZ * (L.halfSnap - (L.abutmentD + 0.08) * 0.5 - 0.015));
        animGroup.add(plinth);

        const corbel = makeMesh(`bridge_corbel_${tagZ}`, corbelGeo, matTrim);
        corbel.position.set(0, L.deckBotY - 0.04, sgnZ * (L.archHalfSpan - 0.02));
        animGroup.add(corbel);
    }
    pierGeo.dispose(); plinthGeo.dispose(); corbelGeo.dispose();

    // 2. Sculpted Lancet Elven Arch Spandrel & Proud Fascia Rings
    const archPts = [
        [-L.archHalfSpan - 0.06, L.plinthH],
        [-L.archHalfSpan - 0.06, L.deckBotY + 0.03],
        [L.archHalfSpan + 0.06, L.deckBotY + 0.03],
        [L.archHalfSpan + 0.06, L.plinthH]
    ];
    const archSamples = 18;
    for (let i = 0; i <= archSamples; i++) {
        const t = i / archSamples;
        const u = L.archHalfSpan * (1 - 2 * t);
        const s = Math.abs(u) / L.archHalfSpan;
        const v = L.plinthH + L.archH * (1 - Math.pow(s, 1.55));
        archPts.push([u, v]);
    }
    const spandrelGeo = makeBeveledExtrude(archPts, L.bridgeW - 0.16, 0.024, { axis: 'x', bevelSegments: 2 });
    const spandrel = markNamedPart(makeMesh('bridge_arch_spandrel', spandrelGeo, matStone));
    animGroup.add(spandrel);

    const archRibPts = [];
    for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        const z = -L.archHalfSpan + t * (L.archHalfSpan * 2);
        const s = Math.abs(z) / L.archHalfSpan;
        const y = L.plinthH + L.archH * (1 - Math.pow(s, 1.55)) + 0.02;
        archRibPts.push([0, y, z]);
    }
    const fasciaGeo = bakeConvexEdgeHighlight(makeTaperedTube(archRibPts, 0.085, 14, 8, { profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0] }));
    const vaultRibGeo = makeTaperedTube(archRibPts, 0.048, 12, 6, { profile: 'round' });
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.14, 0.16], [0.14, 0.16], [0.10, -0.14], [0, -0.22], [-0.10, -0.14]
    ], 0.12, 0.016, { axis: 'x', bevelSegments: 2 }));

    for (const sgnX of [-1, 1]) {
        const tag = sgnX > 0 ? 'l' : 'r';
        const fascia = markNamedPart(makeMesh(`bridge_arch_fascia_${tag}`, fasciaGeo, matTrim));
        fascia.position.set(sgnX * (L.bridgeW * 0.5 - 0.06), 0, 0);
        animGroup.add(fascia);

        const keystone = makeMesh(`bridge_keystone_${tag}`, keystoneGeo, matMetal);
        keystone.position.set(sgnX * (L.bridgeW * 0.5 - 0.01), L.plinthH + L.archH + 0.04, 0);
        animGroup.add(keystone);
    }
    for (const rx of [-1.05, 0, 1.05]) {
        const rib = makeMesh(`bridge_vault_rib_${rx}`, vaultRibGeo, matMetal);
        rib.position.set(rx, -0.02, 0);
        animGroup.add(rib);
    }
    fasciaGeo.dispose(); vaultRibGeo.dispose(); keystoneGeo.dispose();

    // 3. Main Bridge Deck, Raised Flagstones, Central Filigree Medallion & Expansion Joints
    const deckSlab = markNamedPart(makeMesh(
        'bridge_deck_slab',
        makeRoundedBox(L.bridgeW, L.deckH, L.snap, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matStone
    ));
    deckSlab.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    animGroup.add(deckSlab);

    const medPlinthGeo = makeLatheProfile([
        [0, 0], [L.rMedallion + 0.04, 0], [L.rMedallion + 0.02, 0.026], [L.rMedallion - 0.02, 0.032], [0, 0.032]
    ], 16);
    const medallionPlinth = markNamedPart(makeMesh('bridge_center_medallion_plinth', medPlinthGeo, matTrim));
    medallionPlinth.position.set(0, L.deckTopY - 0.004, 0);
    animGroup.add(medallionPlinth);

    mountSurfaceDecal('bridge_elven_medallion_decal', medallionPlinth, matMedallionDecal, [L.rMedallion * 1.76, L.rMedallion * 1.76], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const paverGeo = makeRoundedBox(1.48, 0.022, 0.56, 0.008, 1, 2.4);
    for (const pz of [-2.42, -1.78, -1.16, 1.16, 1.78, 2.42]) {
        const paver = makeMesh(`bridge_paver_${pz}`, paverGeo, matPaver);
        paver.position.set(0, L.deckTopY + 0.008, pz);
        animGroup.add(paver);
    }
    paverGeo.dispose();

    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.walkW - 0.08, 0.018, 0.09, 0.004, 1, 2.6));
    for (const ez of [-2.88, 2.88]) {
        const ej = makeMesh(`bridge_expansion_joint_${ez}`, expJointGeo, matMetal);
        ej.position.set(0, L.deckTopY + 0.006, ez);
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    // 4. Raised Side Curbs, Brass Runner Strips, Recessed Scuppers & Glowing Rune Markers
    const curbGeo = makeRoundedBox(L.curbW, L.curbH + 0.02, L.snap, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const runnerGeo = makeRoundedBox(0.06, 0.018, L.snap - 0.04, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const scupperGeo = makeRecessedPanel(0.22, 0.045, 0.38, 0.032, 0.032, 0.005, { upAxis: '+y' });
    const runeGeo = makeRoundedBox(0.07, 0.024, 0.14, 0.006, 1, 2.5);
    const railTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.09, L.snap, 0.018, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }));
    const railBotGeo = makeRoundedBox(0.22, 0.08, L.snap, 0.014, { segments: 1, smoothness: 2.4, flatAxes: ['z'] });
    const midPierGeo = makeRoundedBox(0.28, L.railH + 0.14, 0.34, 0.022, 1, 2.4);
    const leafCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.24], [0.11, 0.10], [0.07, -0.06], [0, -0.14], [-0.07, -0.06], [-0.11, 0.10]
    ], 0.06, 0.012, { axis: 'x', bevelSegments: 2 }));

    const curbTopY = L.deckTopY + L.curbH;
    const harpH = L.railH - 0.12;
    const harpSpan = 0.44;
    const harpCurvePtsA = [
        [0, 0, -harpSpan * 0.48],
        [0, harpH * 0.42, -harpSpan * 0.22],
        [0, harpH * 0.78, -harpSpan * 0.04],
        [0, harpH, 0]
    ];
    const harpCurvePtsB = [
        [0, 0, harpSpan * 0.48],
        [0, harpH * 0.42, harpSpan * 0.22],
        [0, harpH * 0.78, harpSpan * 0.04],
        [0, harpH, 0]
    ];
    const harpRibAGeo = makeTaperedTube(harpCurvePtsA, [0.028, 0.022, 0.018, 0.024], 8, 6);
    const harpRibBGeo = makeTaperedTube(harpCurvePtsB, [0.028, 0.022, 0.018, 0.024], 8, 6);
    const mullionGeo = makeLatheProfile([
        [0, 0], [0.036, 0], [0.024, 0.12], [0.032, harpH * 0.5], [0.022, harpH - 0.10], [0.036, harpH], [0, harpH]
    ], 8);

    const baySpan = 2.18 / L.balusterPairs;

    for (const sgnX of [-1, 1]) {
        const tag = sgnX > 0 ? 'l' : 'r';
        const curbX = sgnX * (L.walkW * 0.5 + L.curbW * 0.5);

        const curb = markNamedPart(makeMesh(`bridge_curb_${tag}`, curbGeo, matTrim));
        curb.position.set(curbX, L.deckTopY + L.curbH * 0.5 - 0.01, 0);
        animGroup.add(curb);

        const runner = makeMesh(`bridge_brass_runner_${tag}`, runnerGeo, matMetal);
        runner.position.set(sgnX * (L.walkW * 0.5 - 0.14), L.deckTopY + 0.008, 0);
        animGroup.add(runner);

        const scupper = markNamedPart(makeMesh(`bridge_scupper_${tag}`, scupperGeo, matMetal));
        scupper.position.set(sgnX * (L.walkW * 0.5 - 0.28), L.deckTopY - 0.014, sgnX * 1.45);
        animGroup.add(scupper);

        for (const rz of [-1.88, 0, 1.88]) {
            const rune = makeMesh(`bridge_rune_marker_${tag}_${rz}`, runeGeo, matGlow, false);
            rune.position.set(sgnX * (L.walkW * 0.5 + 0.05), curbTopY + 0.008, rz);
            animGroup.add(rune);
        }

        const railBot = makeMesh(`bridge_parapet_base_${tag}`, railBotGeo, matStone);
        railBot.position.set(sgnX * L.parapetX, curbTopY + 0.03, 0);
        animGroup.add(railBot);

        const railTop = markNamedPart(makeMesh(`bridge_handrail_${tag}`, railTopGeo, matStone));
        railTop.position.set(sgnX * L.parapetX, curbTopY + L.railH, 0);
        animGroup.add(railTop);

        const midPier = markNamedPart(makeMesh(`bridge_mid_pier_${tag}`, midPierGeo, matStone));
        midPier.position.set(sgnX * L.parapetX, curbTopY + (L.railH + 0.14) * 0.5 - 0.02, 0);
        animGroup.add(midPier);

        const crest = makeMesh(`bridge_mid_crest_${tag}`, leafCrestGeo, matMetal);
        crest.position.set(sgnX * (L.parapetX + 0.15), curbTopY + L.railH * 0.62, 0);
        animGroup.add(crest);

        for (const sgnHalf of [-1, 1]) {
            for (let i = 0; i < L.balusterPairs; i++) {
                const bz = sgnHalf * (0.28 + (i + 0.5) * baySpan);
                const mullion = makeMesh(`bridge_baluster_${tag}_${sgnHalf}_${i}`, mullionGeo, matStone);
                mullion.position.set(sgnX * L.parapetX, curbTopY + 0.05, bz);
                animGroup.add(mullion);

                const harpA = makeMesh(`bridge_harp_a_${tag}_${sgnHalf}_${i}`, harpRibAGeo, matMetal);
                harpA.position.set(sgnX * L.parapetX, curbTopY + 0.06, bz);
                animGroup.add(harpA);

                const harpB = makeMesh(`bridge_harp_b_${tag}_${sgnHalf}_${i}`, harpRibBGeo, matMetal);
                harpB.position.set(sgnX * L.parapetX, curbTopY + 0.06, bz);
                animGroup.add(harpB);
            }
        }
    }
    curbGeo.dispose(); runnerGeo.dispose(); scupperGeo.dispose(); runeGeo.dispose();
    railTopGeo.dispose(); railBotGeo.dispose(); midPierGeo.dispose(); leafCrestGeo.dispose();
    harpRibAGeo.dispose(); harpRibBGeo.dispose(); mullionGeo.dispose();

    // 5. Optional Corner Elven Crystal-Lantern Pylons + Asymmetric Ivy Garlands
    if (L.hasLanternPylons) {
        const pylonBaseGeo = makeRoundedBox(0.36, 0.24, 0.36, 0.024, 1, 2.4);
        const pylonShaftGeo = makeLatheProfile([
            [0, 0], [0.14, 0], [0.11, 0.18], [0.095, 1.38], [0.135, 1.54], [0.10, 1.62], [0, 1.66]
        ], 10);
        const pylonCapGeo = makeLatheProfile([
            [0, 0], [0.14, 0], [0.16, 0.06], [0.06, 0.22], [0, 0.28]
        ], 8);
        const crystalGeo = makeFaceted(makeLatheProfile([
            [0, 0], [0.085, 0.14], [0.065, 0.28], [0, 0.38]
        ], 6));
        const glassSleeveGeo = makeLatheProfile([
            [0, 0], [0.11, 0.10], [0.115, 0.28], [0.07, 0.38], [0, 0.40]
        ], 8);
        const lanternHatGeo = makeLatheProfile([
            [0, 0], [0.14, 0], [0.09, 0.10], [0, 0.20]
        ], 8);

        for (const sgnX of [-1, 1]) {
            for (const sgnZ of [-1, 1]) {
                const pTag = `${sgnX > 0 ? 'l' : 'r'}_${sgnZ > 0 ? 'f' : 'b'}`;
                const px = sgnX * L.parapetX;
                const pz = sgnZ * L.pylonZ;

                const pBase = makeMesh(`lantern_pylon_base_${pTag}`, pylonBaseGeo, matTrim);
                pBase.position.set(px, curbTopY + 0.10, pz);
                animGroup.add(pBase);

                const pShaft = markNamedPart(makeMesh(`lantern_pylon_shaft_${pTag}`, pylonShaftGeo, matStone));
                pShaft.position.set(px, curbTopY + 0.20, pz);
                animGroup.add(pShaft);

                const pCap = makeMesh(`lantern_pylon_cap_${pTag}`, pylonCapGeo, matMetal);
                pCap.position.set(px, curbTopY + 1.82, pz);
                animGroup.add(pCap);

                const armPts = [
                    [0, 0, 0],
                    [-sgnX * 0.14, 0.24, 0],
                    [-sgnX * 0.32, 0.30, 0],
                    [-sgnX * 0.40, 0.16, 0]
                ];
                const armGeo = makeTaperedTube(armPts, [0.028, 0.022, 0.018, 0.016], 10, 6);
                const arm = makeMesh(`lantern_bracket_${pTag}`, armGeo, matMetal);
                arm.position.set(px, curbTopY + 1.72, pz);
                animGroup.add(arm);
                armGeo.dispose();

                const lx = px - sgnX * 0.40;
                const ly = curbTopY + 1.50;

                const hat = makeMesh(`lantern_hat_${pTag}`, lanternHatGeo, matMetal);
                hat.position.set(lx, ly + 0.36, pz);
                animGroup.add(hat);

                const crystal = markNamedPart(makeMesh(`lantern_crystal_${pTag}`, crystalGeo, matGlow, false));
                crystal.position.set(lx, ly + 0.02, pz);
                animGroup.add(crystal);

                const sleeve = makeMesh(`lantern_glass_${pTag}`, glassSleeveGeo, matGlass, false);
                sleeve.position.set(lx, ly, pz);
                animGroup.add(sleeve);
            }
        }
        pylonBaseGeo.dispose(); pylonShaftGeo.dispose(); pylonCapGeo.dispose();
        crystalGeo.dispose(); glassSleeveGeo.dispose(); lanternHatGeo.dispose();
    }

    // 6. Asymmetric Elven Ivy & Moss Accents (Hero Asymmetry across Front/Back 3/4 views)
    const ivyBlobGeo = makeSmoothBlob(0.15, { wSeg: 8, hSeg: 6, amp: 0.22, freq: 2.2, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.35, seed: 17 });
    const ivySpots = [
        [L.bridgeW * 0.5 - 0.04, L.deckBotY - 0.02, -1.65, 1.0],
        [L.bridgeW * 0.5 - 0.02, L.deckBotY + 0.14, -1.42, 0.78],
        [-L.bridgeW * 0.5 + 0.04, L.deckBotY - 0.04, 1.58, 0.94],
        [-L.bridgeW * 0.5 + 0.02, L.plinthH + 0.12, -2.18, 0.85]
    ];
    ivySpots.forEach(([ix, iy, iz, sc], idx) => {
        const ivy = makeMesh(`bridge_ivy_cluster_${idx + 1}`, ivyBlobGeo, matFoliage);
        ivy.position.set(ix, iy, iz);
        ivy.scale.setScalar(sc);
        animGroup.add(ivy);
    });
    ivyBlobGeo.dispose();

    // 7. Standard 6.0m Modular Sockets & Analytical Architecture Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(deckSlab, { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([spandrel], { name: 'col_bridge_arch', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_bridge_bounds', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}