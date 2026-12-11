// Asset: dungeon_rope_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6m dungeon suspension rope bridge with stone abutments, timber pylons, catenary cables, and optional hanging iron lanterns.
export const meta = {
    id: 'dungeon_rope_bridge',
    name: 'Dungeon Rope Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'suspension_bridge', 'walkable_span'],
    sceneTags: ['bridge', 'dungeon', 'rope', 'suspension', 'medieval', 'modular', 'chasm'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_dungeon', options: ['moss_dungeon', 'obsidian_abyss', 'crypt_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pylonHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.90, step: 0.15 },
        sagDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.08, max: 0.34, step: 0.06 },
        plankCount: { type: 'number', group: 'structure', default: 13, min: 10, max: 16, step: 1 },
        hasLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Mossy Dungeon Span',
            values: { colorway: 'moss_dungeon', accentColor: '', pylonHeight: 1.55, sagDepth: 0.22, plankCount: 13, hasLanterns: true, nightMode: false }
        },
        compact_min: {
            label: 'Taut Crypt Crossing',
            values: { colorway: 'crypt_timber', accentColor: '', pylonHeight: 1.25, sagDepth: 0.08, plankCount: 10, hasLanterns: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep Abyss Suspension',
            values: { colorway: 'obsidian_abyss', accentColor: '', pylonHeight: 1.90, sagDepth: 0.34, plankCount: 16, hasLanterns: true, nightMode: false }
        },
        night_or_state: {
            label: 'Arcane Night Crossing',
            values: { colorway: 'obsidian_abyss', accentColor: '#00E5FF', pylonHeight: 1.55, sagDepth: 0.22, plankCount: 14, hasLanterns: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Unlit Watch Span',
            values: { colorway: 'moss_dungeon', accentColor: '#FF9E2C', pylonHeight: 1.70, sagDepth: 0.28, plankCount: 12, hasLanterns: false, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_stone_arch_bridge', 'dungeon_brazier_pillar', 'dungeon_portcullis_gate', 'dungeon_chasm_pier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_dungeon', 'obsidian_abyss', 'crypt_timber'], 'moss_dungeon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pylonHeight = clamp(options.pylonHeight, 1.25, 1.90, 1.55);
    const sagDepth = clamp(options.sagDepth, 0.08, 0.34, 0.22);
    const plankCount = clampInt(options.plankCount, 10, 16, 13);
    const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pylonHeight, sagDepth, plankCount, hasLanterns, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'road_track_bridge', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moss_dungeon: {
            stone: '#6B747E', stoneTrim: '#545D66', wood: '#8B5E38', woodDark: '#5E3C22',
            rope: '#B89768', iron: '#3C444F', brass: '#CFA04C', glass: '#B8E4F8', glow: '#FF9E2C'
        },
        obsidian_abyss: {
            stone: '#3D424D', stoneTrim: '#2C303A', wood: '#5A4338', woodDark: '#3B2B24',
            rope: '#8D7B68', iron: '#4A5462', brass: '#D4A857', glass: '#9CE3FF', glow: '#00E5FF'
        },
        crypt_timber: {
            stone: '#7B776F', stoneTrim: '#605B53', wood: '#9A6D43', woodDark: '#694628',
            rope: '#C4A878', iron: '#383E46', brass: '#C89B4B', glass: '#D8ECF8', glow: '#FF8A2B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moss_dungeon;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.4);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        bridgeW: 2.36,
        abutmentW: 3.16,
        abutmentD: 0.68,
        abutmentH: 0.42,
        threshH: 0.06,
        deckY: 0.48,
        spanHalfZ: 2.32,
        postX: 1.30,
        postZ: 2.56,
        postW: 0.22,
        pylonH: pylonHeight,
        sag: sagDepth,
        rMainCable: 0.052,
        rHandrail: 0.044,
        rMidRope: 0.030,
        rSuspender: 0.018,
        plankThick: 0.072,
        plankDepth: 0.23,
        plankCountVal: plankCount,
        hasLanternsFlag: hasLanterns ? 1 : 0
    });

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matStoneTrim = makeMat('mat_bridge_stone_trim', 'secondary_trim', {
        color: pal.stoneTrim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone'
    });
    const matWood = makeMat('mat_bridge_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_bridge_timber', 'primary_surface', {
        color: pal.woodDark, roughness: 0.70, metalness: 0.04,
        microTexture: true, microKind: 'bark'
    });
    const matRope = makeMat('mat_bridge_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'woven_basket'
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_flame', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_abutment_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.stoneTrim, primaryColor: pal.brass, accentColor: glowHex
        });
    }, {
        width: 256, height: 256, roughness: 0.62, metalness: 0.18,
        polygonOffset: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_dungeon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_stone_trim) matByName.mat_bridge_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_bridge_wood) matByName.mat_bridge_wood.color.set(p.wood);
        if (matByName.mat_bridge_timber) matByName.mat_bridge_timber.color.set(p.woodDark);
        if (matByName.mat_bridge_rope) matByName.mat_bridge_rope.color.set(p.rope);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
        if (matByName.mat_lantern_flame) {
            matByName.mat_lantern_flame.color.set(g);
            setDayEmissive(matByName.mat_lantern_flame, g, 0.35);
            setNightEmissive(matByName.mat_lantern_flame, g, 1.65);
        }
        if (matByName.mat_abutment_crest) {
            setDayEmissive(matByName.mat_abutment_crest, g, 0.05);
            setNightEmissive(matByName.mat_abutment_crest, g, 0.45);
        }
    });

    const evalSagY = (z, baseY, sagAmt, halfSpan) => {
        const u = clamp(z / halfSpan, -1, 1, 0);
        return baseY - sagAmt * (1 - u * u);
    };
    const evalSagSlope = (z, sagAmt, halfSpan) => (2 * sagAmt * z) / (halfSpan * halfSpan);

    // 1. Twin Stone Bridgehead Abutments (exact 6.000m Z lock with flatAxes: ['z'])
    const abutBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.abutmentW, L.abutmentH, L.abutmentD, 0.022, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    const threshGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW - 0.04, L.threshH, L.abutmentD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    const curbBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, L.abutmentH + 0.14, 0.56, 0.020, 1, smooth));
    const sideReliefGeo = makeRecessedPanel(0.06, 0.24, 0.42, 0.036, 0.032, 0.008, { upAxis: '+x' });
    const sideReliefNegGeo = makeRecessedPanel(0.06, 0.24, 0.42, 0.036, 0.032, 0.008, { upAxis: '-x' });
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.026, 0.16, 0.006, 1, 2.5));
    const boltGeo = makeRoundedBox(0.036, 0.024, 0.036, 0.006, 1, 2.4);

    const abutmentMeshes = [];
    for (const endSgn of [-1, 1]) {
        const endTag = endSgn < 0 ? 'entry' : 'exit';
        const az = endSgn * (L.halfSnap - L.abutmentD * 0.5);

        const baseMesh = markNamedPart(makeMesh(`bridge_abutment_${endTag}`, abutBaseGeo, matStone));
        baseMesh.position.set(0, L.abutmentH * 0.5, az);
        animGroup.add(baseMesh);
        abutmentMeshes.push(baseMesh);

        const threshMesh = markNamedPart(makeMesh(`bridge_threshold_${endTag}`, threshGeo, matStoneTrim));
        threshMesh.position.set(0, L.abutmentH + L.threshH * 0.5, az);
        animGroup.add(threshMesh);

        for (const sideSgn of [-1, 1]) {
            const sideTag = sideSgn > 0 ? 'l' : 'r';
            const flank = makeMesh(`abutment_flank_${endTag}_${sideTag}`, curbBlockGeo, matStoneTrim);
            flank.position.set(sideSgn * (L.abutmentW * 0.5 - 0.12), (L.abutmentH + 0.14) * 0.5, az - endSgn * 0.02);
            animGroup.add(flank);

            const relief = makeMesh(
                `abutment_relief_${endTag}_${sideTag}`,
                sideSgn > 0 ? sideReliefGeo : sideReliefNegGeo,
                matStone
            );
            relief.position.set(sideSgn * (L.abutmentW * 0.5 + 0.032), L.abutmentH * 0.52, az);
            animGroup.add(relief);

            mountSurfaceDecal(`abutment_crest_${endTag}_${sideTag}`, flank, matCrestDecal, [0.24, 0.24], {
                face: sideSgn > 0 ? '+x' : '-x',
                surfaceOffset: 0.005,
                conformToSurface: 'auto'
            });

            const cleat = makeMesh(`anchor_cleat_${endTag}_${sideTag}`, cleatGeo, matIron);
            cleat.position.set(sideSgn * (L.bridgeW * 0.36), L.deckY + 0.013, az - endSgn * 0.18);
            animGroup.add(cleat);

            for (const bx of [-0.06, 0.06]) {
                const bolt = makeMesh(`anchor_bolt_${endTag}_${sideTag}_${bx > 0 ? 'a' : 'b'}`, boltGeo, matBrass);
                bolt.position.set(sideSgn * (L.bridgeW * 0.36) + bx, L.deckY + 0.028, az - endSgn * 0.18);
                animGroup.add(bolt);
            }
        }
    }
    abutBaseGeo.dispose(); threshGeo.dispose(); curbBlockGeo.dispose();
    sideReliefGeo.dispose(); sideReliefNegGeo.dispose(); cleatGeo.dispose(); boltGeo.dispose();

    // 2. Four Heavy Bridgehead Timber Pylons, Diagonal Braces & Optional Hanging Lanterns
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.24, 0.42, 0.020, 1, smooth));
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.pylonH + 0.08, L.postW, 0.024, { segments: 1, smoothness: smooth, taper: 0.88 }));
    const ironCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.044, 0.09, L.postW + 0.044, 0.010, 1, 2.5));
    const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.056, 0.075, L.postW + 0.056, 0.014, 1, 2.5));
    const capFinialGeo = makeLatheProfile([[0, 0], [0.065, 0], [0.072, 0.035], [0.045, 0.085], [0.018, 0.11], [0, 0.12]], 8);
    const ropeWrapGeo = new THREE.TorusGeometry(L.postW * 0.58, 0.028, 6, 12);
    ropeWrapGeo.rotateX(Math.PI * 0.5);

    const lanternCapGeo = makeLatheProfile([[0, 0], [0.11, 0], [0.085, 0.055], [0.036, 0.095], [0, 0.11]], 6);
    const lanternBaseGeo = makeLatheProfile([[0, 0], [0.045, 0.01], [0.095, 0.045], [0.095, 0.075], [0, 0.075]], 6);
    const lanternGlassGeo = makeLatheProfile([[0, 0], [0.076, 0], [0.088, 0.10], [0.074, 0.20], [0, 0.20]], 6);
    const lanternCoreGeo = makeLatheProfile([[0, 0], [0.032, 0.02], [0.038, 0.07], [0.018, 0.13], [0, 0.15]], 6);

    const handrailAnchorY = L.deckY + L.pylonH - 0.18;
    const midRopeAnchorY = L.deckY + L.pylonH * 0.48;

    for (const endSgn of [-1, 1]) {
        const endTag = endSgn < 0 ? 'entry' : 'exit';
        const pz = endSgn * L.postZ;
        for (const sideSgn of [-1, 1]) {
            const sideTag = sideSgn > 0 ? 'l' : 'r';
            const px = sideSgn * L.postX;

            const plinth = makeMesh(`pylon_plinth_${endTag}_${sideTag}`, plinthGeo, matStoneTrim);
            plinth.position.set(px, L.abutmentH + 0.08, pz);
            animGroup.add(plinth);

            const post = markNamedPart(makeMesh(`pylon_post_${endTag}_${sideTag}`, postGeo, matWoodDark));
            post.position.set(px, L.deckY + (L.pylonH + 0.08) * 0.5 - 0.08, pz);
            animGroup.add(post);

            const lowCollar = makeMesh(`pylon_collar_low_${endTag}_${sideTag}`, ironCollarGeo, matIron);
            lowCollar.position.set(px, L.deckY + 0.22, pz);
            animGroup.add(lowCollar);

            const topCollar = makeMesh(`pylon_collar_top_${endTag}_${sideTag}`, ironCollarGeo, matIron);
            topCollar.position.set(px, handrailAnchorY + 0.08, pz);
            animGroup.add(topCollar);

            const cap = makeMesh(`pylon_cap_${endTag}_${sideTag}`, postCapGeo, matIron);
            cap.position.set(px, L.deckY + L.pylonH + 0.025, pz);
            animGroup.add(cap);

            const finial = makeMesh(`pylon_finial_${endTag}_${sideTag}`, capFinialGeo, matBrass);
            finial.position.set(px, L.deckY + L.pylonH + 0.055, pz);
            animGroup.add(finial);

            for (const wy of [handrailAnchorY, midRopeAnchorY]) {
                const wrap = makeMesh(`pylon_rope_wrap_${endTag}_${sideTag}_${wy > midRopeAnchorY + 0.1 ? 'top' : 'mid'}`, ropeWrapGeo, matRope);
                wrap.position.set(px, wy, pz);
                animGroup.add(wrap);
            }

            // Diagonal structural timber brace into abutment
            makeStrutBetween(
                `pylon_brace_${endTag}_${sideTag}`,
                [px, L.deckY + 0.68, pz],
                [px, L.abutmentH + 0.04, pz + endSgn * 0.30],
                [0.055, 0.062],
                matWoodDark,
                { embed: 0.025, radialSeg: 6, parent: animGroup }
            );

            // Optional wrought-iron hanging dungeon lantern
            if (hasLanterns) {
                const armY = L.deckY + L.pylonH - 0.08;
                const tipX = px - sideSgn * 0.18;
                const tipZ = pz - endSgn * 0.34;
                const armGeo = makeTaperedTube([
                    [px, armY - 0.14, pz],
                    [px - sideSgn * 0.05, armY, pz - endSgn * 0.12],
                    [tipX, armY + 0.06, tipZ]
                ], [0.028, 0.024, 0.020], 8, 6);
                const arm = markNamedPart(makeMesh(`lantern_bracket_${endTag}_${sideTag}`, armGeo, matIron));
                animGroup.add(arm);
                armGeo.dispose();

                makeStrutBetween(
                    `lantern_chain_${endTag}_${sideTag}`,
                    [tipX, armY + 0.05, tipZ],
                    [tipX, armY - 0.14, tipZ],
                    0.012,
                    matIron,
                    { embed: 0.015, radialSeg: 6, parent: animGroup }
                );

                const lTopY = armY - 0.14;
                const lCap = markNamedPart(makeMesh(`lantern_cap_${endTag}_${sideTag}`, lanternCapGeo, matIron));
                lCap.position.set(tipX, lTopY - 0.09, tipZ);
                animGroup.add(lCap);

                const lGlass = makeMesh(`lantern_glass_${endTag}_${sideTag}`, lanternGlassGeo, matGlass, false);
                lGlass.position.set(tipX, lTopY - 0.29, tipZ);
                animGroup.add(lGlass);

                const lCore = makeMesh(`lantern_flame_${endTag}_${sideTag}`, lanternCoreGeo, matGlow, false);
                lCore.position.set(tipX, lTopY - 0.27, tipZ);
                animGroup.add(lCore);

                const lBase = makeMesh(`lantern_base_${endTag}_${sideTag}`, lanternBaseGeo, matIron);
                lBase.position.set(tipX, lTopY - 0.35, tipZ);
                animGroup.add(lBase);
            }
        }
    }
    plinthGeo.dispose(); postGeo.dispose(); ironCollarGeo.dispose(); postCapGeo.dispose();
    capFinialGeo.dispose(); ropeWrapGeo.dispose();
    lanternCapGeo.dispose(); lanternBaseGeo.dispose(); lanternGlassGeo.dispose(); lanternCoreGeo.dispose();

    // 3. Catenary Under-Deck Load Cables, Handrail Ropes & Mid-Guard Ropes
    const cableX = L.bridgeW * 0.36;
    const railX = L.postX;
    const buildCatenaryPts = (xPos, baseY, sagAmt, halfSpan, endZ, steps) => {
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const z = -endZ + (2 * endZ * i) / steps;
            pts.push([xPos, evalSagY(z, baseY, sagAmt, halfSpan), z]);
        }
        return pts;
    };

    for (const sideSgn of [-1, 1]) {
        const sideTag = sideSgn > 0 ? 'l' : 'r';

        const underPts = buildCatenaryPts(sideSgn * cableX, L.deckY - 0.06, L.sag, L.spanHalfZ, L.spanHalfZ + 0.14, 14);
        const underGeo = makeTaperedTube(underPts, L.rMainCable, 16, 7);
        const underCable = markNamedPart(makeMesh(`under_cable_${sideTag}`, underGeo, matRope));
        animGroup.add(underCable);
        underGeo.dispose();

        const topPts = buildCatenaryPts(sideSgn * railX, handrailAnchorY, L.sag * 1.15, L.postZ, L.postZ, 14);
        const topGeo = makeTaperedTube(topPts, L.rHandrail, 16, 7);
        const topRail = markNamedPart(makeMesh(`handrail_rope_${sideTag}`, topGeo, matRope));
        animGroup.add(topRail);
        topGeo.dispose();

        const midPts = buildCatenaryPts(sideSgn * railX, midRopeAnchorY, L.sag * 1.08, L.postZ, L.postZ, 12);
        const midGeo = makeTaperedTube(midPts, L.rMidRope, 14, 6);
        const midRail = markNamedPart(makeMesh(`mid_guard_rope_${sideTag}`, midGeo, matRope));
        animGroup.add(midRail);
        midGeo.dispose();
    }

    // 4. Suspended Timber Bridge Planks, Lash Collars & Vertical Suspender Ropes
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.plankThick, L.plankDepth, 0.014, 1, smooth));
    const lashGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, L.plankThick + 0.032, L.plankDepth + 0.036, 0.012, 1, 2.4));
    const usableSpanZ = (L.spanHalfZ - 0.14) * 2;
    const plankStep = usableSpanZ / L.plankCountVal;

    for (let i = 0; i < L.plankCountVal; i++) {
        const pz = -(L.spanHalfZ - 0.14) + (i + 0.5) * plankStep;
        const deckSurfY = evalSagY(pz, L.deckY, L.sag, L.spanHalfZ);
        const slopeX = Math.atan(evalSagSlope(pz, L.sag, L.spanHalfZ));
        const microYaw = (rand() - 0.5) * 0.055;
        const microRoll = (rand() - 0.5) * 0.035;
        const widthScale = 0.96 + rand() * 0.08;

        const plank = makeMesh(`bridge_plank_${i + 1}`, plankGeo, (i % 3 === 0) ? matWoodDark : matWood);
        plank.position.set((rand() - 0.5) * 0.03, deckSurfY - L.plankThick * 0.35, pz);
        plank.rotation.set(-slopeX, microYaw, microRoll);
        plank.scale.set(widthScale, 1, 1);
        animGroup.add(plank);

        // Rope/iron lash collars tying plank to under-deck cables
        if (i % 2 === 0 || i === L.plankCountVal - 1) {
            for (const sideSgn of [-1, 1]) {
                const sideTag = sideSgn > 0 ? 'l' : 'r';
                const lash = makeMesh(`plank_lash_${i + 1}_${sideTag}`, lashGeo, matIron);
                lash.position.set(sideSgn * cableX, deckSurfY - L.plankThick * 0.42, pz);
                lash.rotation.set(-slopeX, 0, 0);
                animGroup.add(lash);
            }
        }

        // Vertical suspender ropes connecting handrail down to plank edges
        if (i % 2 === 1 || i === 0 || i === L.plankCountVal - 1) {
            const topY = evalSagY(pz, handrailAnchorY, L.sag * 1.15, L.postZ);
            for (const sideSgn of [-1, 1]) {
                const sideTag = sideSgn > 0 ? 'l' : 'r';
                makeStrutBetween(
                    `suspender_rope_${i + 1}_${sideTag}`,
                    [sideSgn * railX, topY, pz],
                    [sideSgn * (L.bridgeW * 0.46), deckSurfY - 0.02, pz],
                    L.rSuspender,
                    matRope,
                    { embed: 0.025, radialSeg: 6, parent: animGroup }
                );
            }
        }
    }
    plankGeo.dispose();
    lashGeo.dispose();

    // 5. Modular Port Sockets & Analytical Physics Colliders
    addSocket('entry_port', animGroup, [0, L.deckY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(abutmentMeshes[0], { name: 'col_abutment_entry', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(abutmentMeshes[1], { name: 'col_abutment_exit', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_bridge_bounds', type: 'box', parentNode: animGroup, layer: 'terrain' });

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