// Asset: bamboo_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Archetype: #13 road_track_bridge | Rig: static_diorama | 6.0m Grid-Locked Arch Span
// Vinyl-Chibi Artisan Bamboo Bridge with Stone Abutments, Rope Lashings & Hanging Lanterns

export const meta = {
    id: 'bamboo_bridge',
    name: 'Bamboo Arch Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'walkable_bridge', 'tiling_surface'],
    sceneTags: ['bridge', 'bamboo', 'wood', 'east_asian', 'garden', 'crossing', 'modular', 'river'],
    region: ['east_asia', 'southeast_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fresh_jade', options: ['fresh_jade', 'golden_aged', 'charred_yakisugi'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.16, max: 0.56, step: 0.04 },
        plankCount: { type: 'number', group: 'structure', default: 18, min: 14, max: 22, step: 2 },
        hasHandrail: { type: 'boolean', group: 'structure', default: true },
        hasLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Jade Garden Bridge',
            values: { colorway: 'fresh_jade', accentColor: '', archHeight: 0.36, plankCount: 18, hasHandrail: true, hasLanterns: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Footplank Span',
            values: { colorway: 'golden_aged', accentColor: '', archHeight: 0.16, plankCount: 14, hasHandrail: false, hasLanterns: false, nightMode: false }
        },
        grand_max: {
            label: 'High Arch Festival',
            values: { colorway: 'fresh_jade', accentColor: '#FF9E2C', archHeight: 0.56, plankCount: 22, hasHandrail: true, hasLanterns: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Spirit Night',
            values: { colorway: 'charred_yakisugi', accentColor: '#00E5FF', archHeight: 0.40, plankCount: 18, hasHandrail: true, hasLanterns: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Golden Rail Crossing',
            values: { colorway: 'golden_aged', accentColor: '#FFB347', archHeight: 0.28, plankCount: 16, hasHandrail: true, hasLanterns: false, nightMode: false }
        }
    },
    relatedAssets: ['stone_arch_bridge', 'bamboo_torii_gate', 'wooden_dock_pier', 'river_stepping_stones'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fresh_jade', 'golden_aged', 'charred_yakisugi'], 'fresh_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.16, 0.56, 0.36);
    const plankCount = clampInt(options.plankCount, 14, 22, 18);
    const hasHandrail = options.hasHandrail !== undefined ? Boolean(options.hasHandrail) : true;
    const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, plankCount, hasHandrail, hasLanterns, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fresh_jade: {
            bamboo: '#68A347', bambooDark: '#4D7D33', deck: '#C9A66B',
            rope: '#6E4F32', stone: '#7A828E', stoneCap: '#929AA6',
            brass: '#D4A24C', glow: '#FF9E2C', signBg: '#5A3A22'
        },
        golden_aged: {
            bamboo: '#C49A45', bambooDark: '#9A742E', deck: '#A67546',
            rope: '#543923', stone: '#948979', stoneCap: '#AEA392',
            brass: '#C9963F', glow: '#FFB347', signBg: '#4A311D'
        },
        charred_yakisugi: {
            bamboo: '#4B5250', bambooDark: '#353B3A', deck: '#8C5B38',
            rope: '#9E3438', stone: '#5A626D', stoneCap: '#747D8A',
            brass: '#B8C4D0', glow: '#00E5FF', signBg: '#2B3038'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fresh_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        deckW: 2.60,
        abutmentW: 3.16,
        abutmentD: 0.72,
        deckBaseY: 0.44,
        archH: archHeight,
        slatH: 0.085,
        rStringer: 0.068,
        rArchRib: 0.072,
        rPost: 0.056,
        rRail: 0.040,
        rCurb: 0.052,
        rLantern: 0.135,
        postH: 0.96,
        railTopOff: 0.86,
        railMidOff: 0.44,
        plankCount,
        hasHandrail,
        hasLanterns
    });

    const evalArchY = (z) => {
        const u = Math.min(1, Math.abs(z) / L.halfSnap);
        return L.deckBaseY + L.archH * (1 - u * u);
    };
    const evalArchSlopeX = (z) => {
        const dyDz = (-2 * L.archH * z) / (L.halfSnap * L.halfSnap);
        return Math.atan(-dyDz);
    };

    const matBamboo = makeMat('mat_bamboo_culm', 'primary_surface', {
        color: pal.bamboo, roughness: 0.44, metalness: 0.04,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matBambooDark = makeMat('mat_bamboo_node', 'secondary_trim', {
        color: pal.bambooDark, roughness: 0.54, metalness: 0.04,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matDeck = makeMat('mat_bamboo_deck', 'wood_natural', {
        color: pal.deck, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.0,
        microTexture: true, microKind: 'woven_basket', weathering: 'subtle'
    });
    const matStone = makeMat('mat_abutment_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneCap = makeMat('mat_abutment_cap', 'stone_mineral', {
        color: pal.stoneCap, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLantern = makeMat('mat_lantern_paper', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.22, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_bridge_sign_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: pal.signBg, primaryColor: pal.brass, accentColor: '#FFF6E5', transparentBg: false
        });
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 40px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAMBOO', w * 0.5, h * 0.44, w * 0.78);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillStyle = pal.brass;
        ctx.fillText('CROSSING', w * 0.5, h * 0.66, w * 0.72);
    }, { width: 256, height: 256, roughness: 0.58, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fresh_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bamboo_culm) matByName.mat_bamboo_culm.color.set(p.bamboo);
        if (matByName.mat_bamboo_node) matByName.mat_bamboo_node.color.set(p.bambooDark);
        if (matByName.mat_bamboo_deck) matByName.mat_bamboo_deck.color.set(p.deck);
        if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
        if (matByName.mat_abutment_stone) matByName.mat_abutment_stone.color.set(p.stone);
        if (matByName.mat_abutment_cap) matByName.mat_abutment_cap.color.set(p.stoneCap);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_lantern_paper) {
            setDayEmissive(matByName.mat_lantern_paper, g, 0.22);
            setNightEmissive(matByName.mat_lantern_paper, g, 1.45);
        }
    });

    // ---- 1. Modular 6.0m Flush Stone Abutments (z = ±3.000m) ----
    const abutBaseH = L.deckBaseY - 0.09;
    const abutGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.abutmentW, abutBaseH, L.abutmentD, 0.03, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const abutCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.abutmentW - 0.06, 0.11, L.abutmentD - 0.06, 0.022, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const threshGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.04, 0.09, 0.36, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const bollardGeo = makeLatheProfile([
        [0, 0], [0.16, 0], [0.17, 0.05], [0.15, 0.28], [0.13, 0.34], [0.06, 0.39], [0, 0.40]
    ], 10);

    for (const endSgn of [-1, 1]) {
        const tag = endSgn > 0 ? 'exit' : 'entry';
        const abutZ = endSgn * (L.halfSnap - L.abutmentD * 0.5);
        const abut = markNamedPart(makeMesh(`stone_abutment_${tag}`, abutGeo, matStone));
        abut.position.set(0, abutBaseH * 0.5, abutZ);
        animGroup.add(abut);

        const cap = markNamedPart(makeMesh(`stone_abutment_cap_${tag}`, abutCapGeo, matStoneCap));
        cap.position.set(0, abutBaseH + 0.045, endSgn * (L.halfSnap - (L.abutmentD - 0.06) * 0.5));
        animGroup.add(cap);

        const thresh = makeMesh(`stone_threshold_${tag}`, threshGeo, matStoneCap);
        thresh.position.set(0, L.deckBaseY - 0.045, endSgn * (L.halfSnap - 0.18));
        animGroup.add(thresh);

        for (const sideSgn of [-1, 1]) {
            const sTag = sideSgn > 0 ? 'l' : 'r';
            const bol = makeMesh(`stone_bollard_${tag}_${sTag}`, bollardGeo, matStoneCap);
            bol.position.set(sideSgn * (L.abutmentW * 0.5 - 0.20), abutBaseH + 0.08, endSgn * (L.halfSnap - 0.24));
            animGroup.add(bol);
        }
    }
    abutGeo.dispose(); abutCapGeo.dispose(); threshGeo.dispose(); bollardGeo.dispose();

    // ---- 2. Main Arched Bamboo Stringers & Lower Compression Arch Ribs ----
    const stringerXs = [-L.deckW * 0.42, -L.deckW * 0.15, L.deckW * 0.15, L.deckW * 0.42];
    for (let i = 0; i < stringerXs.length; i++) {
        const sx = stringerXs[i];
        const pts = [];
        for (let k = 0; k <= 12; k++) {
            const z = -2.84 + (5.68 * k) / 12;
            pts.push([sx, evalArchY(z) - L.slatH * 0.5 - L.rStringer * 0.82, z]);
        }
        const geo = makeTaperedTube(pts, L.rStringer, 14, 7, { capEnds: true });
        const mesh = markNamedPart(makeMesh(`bamboo_stringer_${i + 1}`, geo, matBambooDark));
        animGroup.add(mesh);
    }

    const ropeRingGeo = new THREE.TorusGeometry(L.rArchRib * 1.18, 0.022, 6, 10);
    for (const sideSgn of [-1, 1]) {
        const sTag = sideSgn > 0 ? 'l' : 'r';
        const ribX = sideSgn * (L.deckW * 0.45);
        const ribPts = [];
        for (let k = 0; k <= 12; k++) {
            const t = k / 12;
            const z = -2.74 + 5.48 * t;
            const u = Math.abs(z) / 2.74;
            const y = 0.16 + (L.deckBaseY + L.archH - 0.28) * (1 - u * u);
            ribPts.push([ribX, y, z]);
        }
        const ribGeo = makeTaperedTube(ribPts, L.rArchRib, 14, 8, { capEnds: true });
        const ribMesh = markNamedPart(makeMesh(`bamboo_arch_rib_${sTag}`, ribGeo, matBamboo));
        animGroup.add(ribMesh);

        for (const strutZ of [-1.80, -0.90, 0.90, 1.80]) {
            const u = Math.abs(strutZ) / 2.74;
            const ribY = 0.16 + (L.deckBaseY + L.archH - 0.28) * (1 - u * u);
            const deckUnderY = evalArchY(strutZ) - L.slatH * 0.5 - L.rStringer;
            makeStrutBetween(
                `arch_strut_${sTag}_${strutZ}`,
                [ribX, ribY, strutZ],
                [ribX, deckUnderY, strutZ * 0.88],
                0.036, matBambooDark, { embed: 0.03, radialSeg: 7, parent: animGroup }
            );
            const lashing = makeMesh(`arch_lashing_${sTag}_${strutZ}`, ropeRingGeo, matRope, false);
            lashing.position.set(ribX, ribY + 0.02, strutZ);
            lashing.rotation.y = Math.PI * 0.5;
            animGroup.add(lashing);
        }
    }
    ropeRingGeo.dispose();

    // ---- 3. Hand-Lashed Bamboo Walking Deck Slats & Curved Edge Curbs ----
    const deckSpanZ = 5.36;
    const slatPitch = deckSpanZ / L.plankCount;
    const slatDepth = Math.min(0.24, slatPitch * 0.82);
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.slatH, slatDepth, 0.022, 1, 2.3));
    for (let i = 0; i < L.plankCount; i++) {
        const z = -deckSpanZ * 0.5 + (i + 0.5) * slatPitch;
        const slat = makeMesh(`bamboo_deck_slat_${i + 1}`, slatGeo, i % 3 === 0 ? matBamboo : matDeck);
        slat.position.set((rand() - 0.5) * 0.028, evalArchY(z), z);
        slat.rotation.set(evalArchSlopeX(z), (rand() - 0.5) * 0.02, (rand() - 0.5) * 0.015);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const curbTieGeo = new THREE.TorusGeometry(L.rCurb * 1.24, 0.018, 6, 10);
    for (const sideSgn of [-1, 1]) {
        const sTag = sideSgn > 0 ? 'l' : 'r';
        const curbX = sideSgn * (L.deckW * 0.5 - 0.06);
        const curbPts = [];
        for (let k = 0; k <= 12; k++) {
            const z = -2.72 + (5.44 * k) / 12;
            curbPts.push([curbX, evalArchY(z) + L.slatH * 0.5 + L.rCurb * 0.72, z]);
        }
        const curbMesh = markNamedPart(makeMesh(`bamboo_edge_curb_${sTag}`, makeTaperedTube(curbPts, L.rCurb, 14, 7, { capEnds: true }), matBamboo));
        animGroup.add(curbMesh);

        for (const tz of [-2.1, -1.05, 0, 1.05, 2.1]) {
            const tie = makeMesh(`curb_lashing_${sTag}_${tz}`, curbTieGeo, matRope, false);
            tie.position.set(curbX, evalArchY(tz) + L.slatH * 0.5 + L.rCurb * 0.70, tz);
            animGroup.add(tie);
        }
    }
    curbTieGeo.dispose();

    // ---- 4. Sculpted Bamboo Handrails, Posts & X-Lattice Bracing ----
    const postZs = [-2.62, -1.31, 0, 1.31, 2.62];
    if (L.hasHandrail) {
        const postGeo = makeLatheProfile([
            [0, 0], [L.rPost * 1.06, 0], [L.rPost * 1.02, L.postH * 0.30],
            [L.rPost * 1.18, L.postH * 0.33], [L.rPost * 0.98, L.postH * 0.36],
            [L.rPost * 0.96, L.postH * 0.66], [L.rPost * 1.15, L.postH * 0.69],
            [L.rPost * 0.94, L.postH * 0.72], [L.rPost * 0.92, L.postH * 0.96],
            [L.rPost * 1.08, L.postH], [0, L.postH + 0.015]
        ], 9);
        const knotGeo = new THREE.TorusGeometry(L.rPost * 1.28, 0.022, 6, 10);

        for (const sideSgn of [-1, 1]) {
            const sTag = sideSgn > 0 ? 'l' : 'r';
            const rx = sideSgn * (L.deckW * 0.5 + 0.04);

            for (let i = 0; i < postZs.length; i++) {
                const pz = postZs[i];
                const baseY = evalArchY(pz) - 0.08;
                const post = markNamedPart(makeMesh(`handrail_post_${sTag}_${i + 1}`, postGeo, matBamboo));
                post.position.set(rx, baseY, pz);
                animGroup.add(post);

                const topKnot = makeMesh(`handrail_knot_top_${sTag}_${i + 1}`, knotGeo, matRope, false);
                topKnot.position.set(rx, evalArchY(pz) + L.railTopOff, pz);
                topKnot.rotation.x = Math.PI * 0.5;
                animGroup.add(topKnot);

                const midKnot = makeMesh(`handrail_knot_mid_${sTag}_${i + 1}`, knotGeo, matRope, false);
                midKnot.position.set(rx, evalArchY(pz) + L.railMidOff, pz);
                midKnot.rotation.x = Math.PI * 0.5;
                animGroup.add(midKnot);
            }

            const topRailPts = [];
            const midRailPts = [];
            for (let k = 0; k <= 12; k++) {
                const z = -2.74 + (5.48 * k) / 12;
                const yBase = evalArchY(z);
                topRailPts.push([rx, yBase + L.railTopOff, z]);
                midRailPts.push([rx, yBase + L.railMidOff, z]);
            }
            const topRail = markNamedPart(makeMesh(`handrail_top_${sTag}`, makeTaperedTube(topRailPts, L.rRail, 14, 7, { capEnds: true }), matBamboo));
            const midRail = markNamedPart(makeMesh(`handrail_mid_${sTag}`, makeTaperedTube(midRailPts, L.rRail * 0.84, 14, 7, { capEnds: true }), matBambooDark));
            animGroup.add(topRail);
            animGroup.add(midRail);

            for (let i = 0; i < postZs.length - 1; i++) {
                const z0 = postZs[i];
                const z1 = postZs[i + 1];
                const y0Bot = evalArchY(z0) + 0.10;
                const y0Top = evalArchY(z0) + L.railMidOff;
                const y1Bot = evalArchY(z1) + 0.10;
                const y1Top = evalArchY(z1) + L.railMidOff;
                makeStrutBetween(`rail_xbrace_a_${sTag}_${i + 1}`, [rx + 0.012, y0Bot, z0], [rx + 0.012, y1Top, z1], 0.024, matBambooDark, { embed: 0.02, radialSeg: 6, parent: animGroup });
                makeStrutBetween(`rail_xbrace_b_${sTag}_${i + 1}`, [rx - 0.012, y0Top, z0], [rx - 0.012, y1Bot, z1], 0.024, matBambooDark, { embed: 0.02, radialSeg: 6, parent: animGroup });
            }
        }
        postGeo.dispose(); knotGeo.dispose();
    }

    // ---- 5. Corner Gateway Paper Lanterns (Localized Night Emissive) ----
    if (L.hasLanterns) {
        const lanPostH = 1.62;
        const lanPostGeo = makeLatheProfile([
            [0, 0], [0.062, 0], [0.056, lanPostH * 0.45], [0.068, lanPostH * 0.48],
            [0.052, lanPostH * 0.51], [0.048, lanPostH], [0, lanPostH + 0.015]
        ], 9);
        const lanCapGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.72, 0], [L.rLantern * 1.15, 0.025],
            [L.rLantern * 0.55, 0.085], [0.03, 0.115], [0, 0.125]
        ], 10);
        const lanBodyGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.55, 0], [L.rLantern * 0.96, 0.07],
            [L.rLantern, 0.15], [L.rLantern * 0.94, 0.23], [L.rLantern * 0.58, 0.29], [0, 0.295]
        ], 10);
        const lanFootGeo = makeLatheProfile([
            [0, 0], [0.025, 0.01], [0.032, 0.06], [0.075, 0.09], [0, 0.10]
        ], 8);

        for (const endSgn of [-1, 1]) {
            const eTag = endSgn > 0 ? 'exit' : 'entry';
            const pz = endSgn * 2.58;
            for (const sideSgn of [-1, 1]) {
                const sTag = sideSgn > 0 ? 'l' : 'r';
                const px = sideSgn * (L.deckW * 0.5 + 0.18);
                const baseY = evalArchY(pz) - 0.12;
                const lPost = markNamedPart(makeMesh(`lantern_post_${eTag}_${sTag}`, lanPostGeo, matBambooDark));
                lPost.position.set(px, baseY, pz);
                animGroup.add(lPost);

                const armY = baseY + lanPostH - 0.10;
                const hangX = px - sideSgn * 0.28;
                makeStrutBetween(`lantern_arm_${eTag}_${sTag}`, [px, armY, pz], [hangX, armY + 0.06, pz], 0.026, matBamboo, { embed: 0.03, radialSeg: 6, parent: animGroup });
                makeStrutBetween(`lantern_brace_${eTag}_${sTag}`, [px, armY - 0.26, pz], [hangX + sideSgn * 0.08, armY + 0.03, pz], 0.020, matRope, { embed: 0.02, radialSeg: 6, parent: animGroup });

                const cap = makeMesh(`lantern_cap_${eTag}_${sTag}`, lanCapGeo, matBrass);
                cap.position.set(hangX, armY - 0.04, pz);
                animGroup.add(cap);

                const body = markNamedPart(makeMesh(`lantern_glow_${eTag}_${sTag}`, lanBodyGeo, matLantern, false));
                body.position.set(hangX, armY - 0.33, pz);
                animGroup.add(body);

                const foot = makeMesh(`lantern_finial_${eTag}_${sTag}`, lanFootGeo, matBrass);
                foot.position.set(hangX, armY - 0.42, pz);
                animGroup.add(foot);
            }
        }
        lanPostGeo.dispose(); lanCapGeo.dispose(); lanBodyGeo.dispose(); lanFootGeo.dispose();
    }

    // ---- 6. Asymmetric Artisan Details (Crossing Plaque & Coiled Rope Bundle) ----
    const signX = L.deckW * 0.5 + 0.20;
    const signZ = 2.15;
    const signBaseY = evalArchY(signZ) - 0.10;
    makeStrutBetween('crossing_sign_post', [signX, signBaseY, signZ], [signX, signBaseY + 1.05, signZ], 0.038, matBambooDark, { embed: 0.04, radialSeg: 7, parent: animGroup });

    const signBoard = markNamedPart(makeMesh('crossing_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.36, 0.055, 0.012, 1, 2.5)), matDeck));
    signBoard.position.set(signX, signBaseY + 0.88, signZ + 0.02);
    animGroup.add(signBoard);

    const signFrame = makeMesh('crossing_sign_bracket', makeRoundedBox(0.40, 0.045, 0.075, 0.008, 1, 2.5), matBrass);
    signFrame.position.set(signX, signBaseY + 1.07, signZ + 0.02);
    animGroup.add(signFrame);

    mountSurfaceDecal('crossing_sign_decal', signBoard, matSignDecal, [0.30, 0.30], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const coilGeo = new THREE.TorusGeometry(0.14, 0.038, 7, 12);
    for (let c = 0; c < 3; c++) {
        const coil = makeMesh(`dock_rope_coil_${c + 1}`, coilGeo, matRope);
        coil.position.set(-(L.deckW * 0.5 + 0.16), abutBaseH + 0.12 + c * 0.052, -2.56);
        coil.rotation.x = Math.PI * 0.5;
        coil.rotation.z = c * 0.6;
        animGroup.add(coil);
    }
    coilGeo.dispose();

    // ---- 7. Modular Ports & Analytical Colliders ----
    addSocket('entry_port', animGroup, [0, L.deckBaseY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckBaseY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(animGroup, { name: 'col_bamboo_bridge_span', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}