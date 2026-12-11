// Asset: arena_lane_stone | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Modular 8.0m carved stone arena battle lane with recessed bronze drains, rune guides, and optional parapet barriers.

export const meta = {
    id: 'arena_lane_stone',
    name: 'Arena Lane Stone',
    pack: 'casual_minigame_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_8m', 'tiling_surface'],
    sceneTags: ['arena', 'lane', 'stone', 'track', 'colosseum', 'modular', 'cobble'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sandstone_arena', options: ['sandstone_arena', 'obsidian_colosseum', 'mossy_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.22, min: 0.14, max: 0.30, step: 0.02 },
        paverCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasBarrier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Sandstone Colosseum Lane', values: { colorway: 'sandstone_arena', accentColor: '', curbHeight: 0.22, paverCount: 4, hasBarrier: true, nightMode: false } },
        compact_min: { label: 'Open Low-Curb Lane', values: { colorway: 'sandstone_arena', accentColor: '', curbHeight: 0.14, paverCount: 3, hasBarrier: false, nightMode: false } },
        grand_max: { label: 'Obsidian Fortified Lane', values: { colorway: 'obsidian_colosseum', accentColor: '#FF9E2C', curbHeight: 0.30, paverCount: 5, hasBarrier: true, nightMode: false } },
        night_or_state: { label: 'Arcane Night Arena', values: { colorway: 'obsidian_colosseum', accentColor: '#00E5FF', curbHeight: 0.24, paverCount: 4, hasBarrier: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Citadel Causeway', values: { colorway: 'mossy_citadel', accentColor: '#3BF5A4', curbHeight: 0.18, paverCount: 5, hasBarrier: false, nightMode: false } }
    },
    relatedAssets: ['arena_corner_bastion', 'arena_jump_pad_tile', 'arena_victory_archway', 'arena_brazier_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sandstone_arena', 'obsidian_colosseum', 'mossy_citadel'], 'sandstone_arena');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.14, 0.30, 0.22);
    const paverCount = clampInt(options.paverCount, 3, 5, 4);
    const hasBarrier = options.hasBarrier !== undefined ? Boolean(options.hasBarrier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, paverCount, hasBarrier, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sandstone_arena: {
            deck: '#9B8B74', curb: '#B8A88F', paver: '#CDBFA6', trim: '#5B5145',
            bronze: '#C89B4B', glow: '#FF9E2C', crestBg: '#8A7B65', crestInk: '#E6D6B8'
        },
        obsidian_colosseum: {
            deck: '#3A404A', curb: '#545C68', paver: '#6C7584', trim: '#252930',
            bronze: '#B89352', glow: '#00E5FF', crestBg: '#2F343D', crestInk: '#A8B6C8'
        },
        mossy_citadel: {
            deck: '#6B746C', curb: '#879184', paver: '#9FA899', trim: '#434C45',
            bronze: '#A68D54', glow: '#3BF5A4', crestBg: '#5C665D', crestInk: '#DCE3D5'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sandstone_arena;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        totalW: 8.0,
        laneW: 5.4,
        curbW: 1.3,
        subBaseH: 0.12,
        deckLayerH: 0.12,
        deckH: 0.24,
        curbH: curbHeight,
        curbTopY: 0.24 + curbHeight,
        copingW: 0.28,
        copingH: 0.052,
        paverCount,
        pierW: 0.34,
        pierH: 0.62,
        railOffset: 0.44
    });

    const matDeck = makeMat('mat_lane_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCurb = makeMat('mat_lane_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.85, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matPaver = makeMat('mat_lane_paver', 'primary_surface', {
        color: pal.paver, roughness: 0.78, metalness: 0.04,
        microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_lane_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matBronze = makeMat('mat_lane_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRune = makeMat('mat_lane_rune', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_lane_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.clearRect(0, 0, w, h);

        ctx.fillStyle = pal.crestBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.crestInk;
        ctx.lineWidth = w * 0.018;
        ctx.setLineDash([w * 0.055, w * 0.035]);
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.74, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = pal.crestInk;
        ctx.lineWidth = w * 0.034;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (const dy of [-0.14, 0.08]) {
            ctx.beginPath();
            ctx.moveTo(cx - w * 0.17, cy + h * (dy + 0.11));
            ctx.lineTo(cx, cy + h * (dy - 0.06));
            ctx.lineTo(cx + w * 0.17, cy + h * (dy + 0.11));
            ctx.stroke();
        }

        ctx.fillStyle = pal.bronze;
        ctx.beginPath();
        ctx.moveTo(cx, cy + h * 0.22);
        ctx.lineTo(cx + w * 0.055, cy + h * 0.28);
        ctx.lineTo(cx, cy + h * 0.34);
        ctx.lineTo(cx - w * 0.055, cy + h * 0.28);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 512, roughness: 0.72, metalness: 0.12,
        transparent: true, clipCircle: true, polygonOffset: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sandstone_arena;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lane_deck) matByName.mat_lane_deck.color.set(p.deck);
        if (matByName.mat_lane_curb) matByName.mat_lane_curb.color.set(p.curb);
        if (matByName.mat_lane_paver) matByName.mat_lane_paver.color.set(p.paver);
        if (matByName.mat_lane_trim) matByName.mat_lane_trim.color.set(p.trim);
        if (matByName.mat_lane_bronze) matByName.mat_lane_bronze.color.set(p.bronze);
        if (matByName.mat_lane_rune) {
            matByName.mat_lane_rune.color.set(g);
            setDayEmissive(matByName.mat_lane_rune, g, 0.28);
            setNightEmissive(matByName.mat_lane_rune, g, 1.55);
        }
    });

    // Primary: Seamless 8.0m modular foundation, central paved stone lane, and stepped curbs
    const subBase = markNamedPart(makeMesh(
        'lane_subbase_plinth',
        makeRoundedBox(L.totalW, L.subBaseH, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matTrim
    ));
    subBase.position.set(0, L.subBaseH * 0.5, 0);
    animGroup.add(subBase);

    const laneDeck = markNamedPart(makeMesh(
        'lane_deck_slab',
        makeRoundedBox(L.laneW, L.deckLayerH, L.snap, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matDeck
    ));
    laneDeck.position.set(0, L.subBaseH + L.deckLayerH * 0.5, 0);
    animGroup.add(laneDeck);

    // Secondary: Raised carved center flagstones (>= 0.016m above deck, zero polygonOffset)
    const paverSpan = L.snap / L.paverCount;
    const paverLen = paverSpan * 0.72;
    const paverGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.26, 0.024, paverLen, 0.008, 2, 2.4));
    const paverTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.018, paverLen * 0.76, 0.005, 1, 2.6));
    for (let i = 0; i < L.paverCount; i++) {
        const pz = -L.snap * 0.5 + (i + 0.5) * paverSpan;
        const paver = makeMesh(`lane_center_paver_${i + 1}`, paverGeo, matPaver);
        paver.position.set(0, L.deckH + 0.006, pz);
        paver.rotation.y = (rand() - 0.5) * 0.014;
        animGroup.add(paver);

        const inlay = makeMesh(`lane_center_inlay_${i + 1}`, paverTrimGeo, matBronze);
        inlay.position.set(0, L.deckH + 0.015, pz);
        animGroup.add(inlay);
    }
    paverGeo.dispose();
    paverTrimGeo.dispose();

    // Unobstructed flanking arena crest decals on stone deck
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        mountSurfaceDecal(`lane_crest_decal_${tag}`, laneDeck, matCrestDecal, [1.38, 1.38], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0045,
            offsetUV: [sgn * 1.56, 0],
            parent: animGroup
        });
    }

    // Shared secondary/tertiary geometries
    const drainGeo = makeRecessedPanel(0.42, 0.052, 0.66, 0.048, 0.036, 0.006, { upAxis: '+y' });
    const seamInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.52, 0.018, 0.08, 0.004, 1, 2.6));
    const runeBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.032, 0.26, 0.006, 1, 2.5));
    const runeCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.085, 0.036, 0.17, 0.010, 1, 2.2)));

    const pierBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.08, 0.12, L.pierW + 0.08, 0.012, 2, 2.4));
    const pierShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierW, 0.016, 2, 2.4, 0.92));
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.06, 0.07, L.pierW + 0.06, 0.012, 2, 2.5));
    const railUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.095, L.snap, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
    const railLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.065, L.snap, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.24, 0.24, 0.020, 2, 2.4, 0.88));
    const bollardCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.045, 0.16, 0.008, 1, 2.5));

    const rBowl = 0.21;
    const brazierBowlGeo = makeLatheProfile([
        [0.0, 0.0],
        [0.10, 0.0],
        [0.12, 0.05],
        [rBowl, 0.16],
        [rBowl + 0.02, 0.21],
        [rBowl - 0.02, 0.21],
        [rBowl - 0.05, 0.13],
        [0.0, 0.12]
    ], 10);
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.20, 0.11, 0.20, 0.028, 1, 2.1)));

    const curbBlockH = L.deckLayerH + L.curbH;
    const curbGeo = makeRoundedBox(L.curbW, curbBlockH, L.snap, 0.020, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.copingW, L.copingH, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const edgeStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.020, L.snap - 0.02, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.laneW * 0.5 + L.curbW * 0.5);
        const curb = markNamedPart(makeMesh(`lane_curb_${tag}`, curbGeo, matCurb));
        curb.position.set(curbX, L.subBaseH + curbBlockH * 0.5, 0);
        animGroup.add(curb);

        const copingX = sgn * (L.laneW * 0.5 + L.copingW * 0.5 + 0.04);
        const coping = markNamedPart(makeMesh(`lane_coping_${tag}`, copingGeo, matPaver));
        coping.position.set(copingX, L.curbTopY + L.copingH * 0.5 - 0.014, 0);
        animGroup.add(coping);

        const edgeStrip = makeMesh(`lane_edge_strip_${tag}`, edgeStripGeo, matBronze);
        edgeStrip.position.set(sgn * (L.laneW * 0.5 - 0.22), L.deckH + 0.006, 0);
        animGroup.add(edgeStrip);

        for (const dz of [-2.15, 2.15]) {
            const zTag = dz < 0 ? 'a' : 'b';
            const drain = markNamedPart(makeMesh(`lane_drain_${tag}_${zTag}`, drainGeo, matBronze));
            drain.position.set(sgn * (L.laneW * 0.5 - 0.44), L.deckH - 0.018, dz);
            animGroup.add(drain);

            const seam = makeMesh(`lane_seam_inlay_${tag}_${zTag}`, seamInlayGeo, matTrim);
            seam.position.set(sgn * 1.56, L.deckH + 0.005, dz);
            animGroup.add(seam);
        }

        for (const [idx, rz] of [-2.4, 0, 2.4].entries()) {
            const rx = sgn * (L.laneW * 0.5 + 0.18);
            const bezel = makeMesh(`lane_rune_bezel_${tag}_${idx + 1}`, runeBezelGeo, matBronze);
            bezel.position.set(rx, L.curbTopY + L.copingH - 0.006, rz);
            animGroup.add(bezel);

            const crystal = makeMesh(`lane_rune_crystal_${tag}_${idx + 1}`, runeCrystalGeo, matRune, false);
            crystal.position.set(rx, L.curbTopY + L.copingH + 0.010, rz);
            animGroup.add(crystal);
        }

        if (hasBarrier) {
            const bx = sgn * (L.laneW * 0.5 + L.curbW * 0.5 + 0.14);
            const pierSpan = 6.4 / Math.max(1, L.paverCount - 1);
            const brazierIdx = sgn > 0 ? Math.floor(L.paverCount / 2) : Math.max(0, Math.floor(L.paverCount / 2) - 1);

            for (let i = 0; i < L.paverCount; i++) {
                const pz = -3.2 + i * pierSpan;
                const pBase = makeMesh(`barrier_pier_base_${tag}_${i + 1}`, pierBaseGeo, matTrim);
                pBase.position.set(bx, L.curbTopY + 0.045, pz);
                animGroup.add(pBase);

                const pShaft = makeMesh(`barrier_pier_shaft_${tag}_${i + 1}`, pierShaftGeo, matCurb);
                pShaft.position.set(bx, L.curbTopY + 0.09 + L.pierH * 0.5, pz);
                animGroup.add(pShaft);

                const pCap = makeMesh(`barrier_pier_cap_${tag}_${i + 1}`, pierCapGeo, matBronze);
                pCap.position.set(bx, L.curbTopY + 0.09 + L.pierH + 0.022, pz);
                animGroup.add(pCap);

                if (i === brazierIdx) {
                    const bowl = markNamedPart(makeMesh(`arena_brazier_bowl_${tag}`, brazierBowlGeo, matBronze));
                    bowl.position.set(bx, L.curbTopY + 0.09 + L.pierH + 0.042, pz);
                    animGroup.add(bowl);

                    const ember = makeMesh(`arena_brazier_ember_${tag}`, emberGeo, matRune, false);
                    ember.position.set(bx, L.curbTopY + 0.09 + L.pierH + 0.19, pz);
                    ember.rotation.y = Math.PI * 0.25;
                    animGroup.add(ember);
                }
            }

            const railUpper = markNamedPart(makeMesh(`barrier_rail_upper_${tag}`, railUpperGeo, matBronze));
            railUpper.position.set(bx - sgn * 0.04, L.curbTopY + L.railOffset + 0.12, 0);
            animGroup.add(railUpper);

            const railLower = makeMesh(`barrier_rail_lower_${tag}`, railLowerGeo, matBronze);
            railLower.position.set(bx - sgn * 0.04, L.curbTopY + L.railOffset - 0.16, 0);
            animGroup.add(railLower);
        } else {
            const bx = sgn * (L.laneW * 0.5 + L.curbW * 0.5 + 0.12);
            for (const [idx, bz] of [-2.6, 2.6].entries()) {
                const bollard = makeMesh(`curb_bollard_${tag}_${idx + 1}`, bollardGeo, matCurb);
                bollard.position.set(bx, L.curbTopY + 0.105, bz);
                animGroup.add(bollard);

                const bCap = makeMesh(`curb_bollard_cap_${tag}_${idx + 1}`, bollardCapGeo, matBronze);
                bCap.position.set(bx, L.curbTopY + 0.23, bz);
                animGroup.add(bCap);
            }
        }
    }

    drainGeo.dispose();
    seamInlayGeo.dispose();
    runeBezelGeo.dispose();
    runeCrystalGeo.dispose();
    pierBaseGeo.dispose();
    pierShaftGeo.dispose();
    pierCapGeo.dispose();
    railUpperGeo.dispose();
    railLowerGeo.dispose();
    bollardGeo.dispose();
    bollardCapGeo.dispose();
    brazierBowlGeo.dispose();
    emberGeo.dispose();
    curbGeo.dispose();
    copingGeo.dispose();
    edgeStripGeo.dispose();

    // Standard road_track_bridge & diorama sockets
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('tile_center', animGroup, [0, L.deckH + 0.02, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // Analytical physics colliders (deck + flanking curbs/barriers)
    addAutoCollider([subBase, laneDeck], { name: 'col_arena_lane_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    const wallTotalH = hasBarrier ? (L.curbTopY + 0.09 + L.pierH + 0.06) : (L.curbTopY + 0.05);
    for (const sgn of [-1, 1]) {
        addCollider({
            name: `col_arena_curb_${sgn > 0 ? 'l' : 'r'}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * (L.laneW * 0.5 + L.curbW * 0.5), wallTotalH * 0.5, 0],
            halfExtents: [L.curbW * 0.5, wallTotalH * 0.5, L.snap * 0.5],
            layer: 'architecture'
        });
    }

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