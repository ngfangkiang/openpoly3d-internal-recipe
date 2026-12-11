// Asset: wooden_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m timber arch bridge with stone abutments, cambered planks, truss balustrades, and iron lanterns.
export const meta = {
    id: 'wooden_bridge',
    name: 'Wooden Arch Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface'],
    sceneTags: ['bridge', 'wooden', 'timber', 'arch', 'modular', 'river', 'crossing'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_timber', options: ['oak_timber', 'cedar_crimson', 'weathered_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.42, min: 0.24, max: 0.62, step: 0.06 },
        plankCount: { type: 'number', group: 'structure', default: 14, min: 10, max: 18, step: 2 },
        hasRailings: { type: 'boolean', group: 'structure', default: true },
        hasLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Village Oak Bridge', values: { colorway: 'oak_timber', accentColor: '', archHeight: 0.42, plankCount: 14, hasRailings: true, hasLanterns: true, nightMode: false } },
        compact_min: { label: 'Low Timber Footway', values: { colorway: 'weathered_pine', accentColor: '', archHeight: 0.24, plankCount: 10, hasRailings: false, hasLanterns: false, nightMode: false } },
        grand_max: { label: 'Grand Crimson Span', values: { colorway: 'cedar_crimson', accentColor: '#FF9E2C', archHeight: 0.62, plankCount: 18, hasRailings: true, hasLanterns: true, nightMode: false } },
        night_or_state: { label: 'Lantern-Lit Crossing', values: { colorway: 'oak_timber', accentColor: '#FF9E2C', archHeight: 0.48, plankCount: 14, hasRailings: true, hasLanterns: true, nightMode: true } },
        alt_silhouette: { label: 'Open Pine Truss', values: { colorway: 'weathered_pine', accentColor: '#00E5FF', archHeight: 0.36, plankCount: 12, hasRailings: true, hasLanterns: false, nightMode: false } }
    },
    relatedAssets: ['stone_arch_bridge', 'river_dock_pier', 'timber_watermill', 'cobble_river_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_timber', 'cedar_crimson', 'weathered_pine'], 'oak_timber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.24, 0.62, 0.42);
    const plankCount = clampInt(options.plankCount, 10, 18, 14);
    const hasRailings = options.hasRailings !== undefined ? Boolean(options.hasRailings) : true;
    const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, plankCount, hasRailings, hasLanterns, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_timber: { woodMain: '#9C6B3F', woodDark: '#684323', stone: '#7C848F', stoneCap: '#969DA8', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C', plaqueBg: '#4E3219' },
        cedar_crimson: { woodMain: '#A64638', woodDark: '#63261E', stone: '#6E747E', stoneCap: '#8D939E', iron: '#323842', brass: '#E0B254', glow: '#FF8C32', plaqueBg: '#4A1D16' },
        weathered_pine: { woodMain: '#8A7963', woodDark: '#594D3E', stone: '#767D78', stoneCap: '#929994', iron: '#424952', brass: '#C49A52', glow: '#00E5FF', plaqueBg: '#3D352B' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_timber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        deckW: 3.84,
        abutW: 4.52,
        abutH: 0.34,
        abutD: 0.84,
        deckThick: 0.08,
        portY: 0.42,
        spanHalfZ: 2.16,
        camber: archHeight * 0.56,
        archRise: archHeight * 0.64,
        railH: 0.86,
        postW: 0.16,
        rRail: 0.042,
        rBrace: 0.032,
        rLantern: 0.095,
        smooth: roleProfile.smoothness || 2.4,
        plankCount,
        hasRailings,
        hasLanterns
    });

    const evalDeckY = (z) => {
        const az = Math.abs(z);
        if (az >= L.spanHalfZ) return L.portY;
        return L.portY + L.camber * 0.5 * (1 + Math.cos(Math.PI * z / L.spanHalfZ));
    };
    const evalDeckSlope = (z) => {
        const az = Math.abs(z);
        if (az >= L.spanHalfZ) return 0;
        const dydz = -L.camber * 0.5 * (Math.PI / L.spanHalfZ) * Math.sin(Math.PI * z / L.spanHalfZ);
        return Math.atan(dydz);
    };

    const matWood = makeMat('mat_bridge_wood', 'wood_natural', {
        color: pal.woodMain, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_bridge_timber_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.70, metalness: 0.04,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneCap = makeMat('mat_bridge_stone_cap', 'stone_mineral', {
        color: pal.stoneCap, roughness: 0.85, metalness: 0.03,
        microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_bridge_brass', 'primary_surface', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_bridge_lantern_glass', 'glass_clear', {
        color: '#CFE8F5', roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_bridge_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_bridge_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#E8C984';
        ctx.lineWidth = 4;
        ctx.strokeRect(32, 32, w - 64, h - 64);
        ctx.fillStyle = '#F5DFB0';
        ctx.font = 'bold 74px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPAN VI', w * 0.5, h * 0.42, w - 96);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('TIMBER ARCH', w * 0.5, h * 0.72, w - 96);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.12, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_timber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_wood) matByName.mat_bridge_wood.color.set(p.woodMain);
        if (matByName.mat_bridge_timber_dark) matByName.mat_bridge_timber_dark.color.set(p.woodDark);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_stone_cap) matByName.mat_bridge_stone_cap.color.set(p.stoneCap);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_lantern_glow) {
            matByName.mat_bridge_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_bridge_lantern_glow, g, 1.55);
        }
    });

    // 1. Stone Abutments, Recessed Drainage Niches & Flush 6.0m Approach Thresholds
    const abutGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.abutW, L.abutH, L.abutD, 0.024, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const abutCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.abutW - 0.04, 0.06, L.abutD - 0.04, 0.014, { segments: 1, smoothness: L.smooth }));
    const threshGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.abutD, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const jointStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.12, 0.018, 0.09, 0.004, 1, 2.6));
    const nicheGeoPosX = makeRecessedPanel(0.08, 0.20, 0.36, 0.036, 0.044, 0.006, { upAxis: '+x' });
    const nicheGeoNegX = makeRecessedPanel(0.08, 0.20, 0.36, 0.036, 0.044, 0.006, { upAxis: '-x' });

    for (const endSgn of [-1, 1]) {
        const endTag = endSgn < 0 ? 'entry' : 'exit';
        const abutZ = endSgn * (L.halfSnap - L.abutD * 0.5);

        const abut = markNamedPart(makeMesh(`bridge_abutment_${endTag}`, abutGeo, matStone));
        abut.position.set(0, L.abutH * 0.5, abutZ);
        animGroup.add(abut);

        const abutCap = makeMesh(`bridge_abutment_cap_${endTag}`, abutCapGeo, matStoneCap);
        abutCap.position.set(0, L.abutH + 0.02, abutZ);
        animGroup.add(abutCap);

        const thresh = markNamedPart(makeMesh(`bridge_threshold_${endTag}`, threshGeo, matWood));
        thresh.position.set(0, L.portY - L.deckThick * 0.5, abutZ);
        animGroup.add(thresh);

        const expJoint = makeMesh(`bridge_expansion_joint_${endTag}`, jointStripGeo, matIron);
        expJoint.position.set(0, L.portY + 0.009, endSgn * (L.spanHalfZ + 0.07));
        animGroup.add(expJoint);

        for (const sideSgn of [-1, 1]) {
            const sideTag = sideSgn > 0 ? 'l' : 'r';
            const niche = makeMesh(`bridge_abutment_niche_${endTag}_${sideTag}`, sideSgn > 0 ? nicheGeoPosX : nicheGeoNegX, matStoneCap);
            niche.position.set(sideSgn * (L.abutW * 0.5 + 0.012), L.abutH * 0.5, abutZ);
            animGroup.add(niche);
        }
    }
    abutGeo.dispose(); abutCapGeo.dispose(); threshGeo.dispose();
    jointStripGeo.dispose(); nicheGeoPosX.dispose(); nicheGeoNegX.dispose();

    // 2. Sculpted Curved Timber Arch Ribs (3 Longitudinal Spans)
    const archPts = [];
    const archSteps = 12;
    for (let i = 0; i <= archSteps; i++) {
        const u = -L.spanHalfZ - 0.14 + (i / archSteps) * (L.spanHalfZ * 2 + 0.28);
        const topY = evalDeckY(Math.max(-L.spanHalfZ, Math.min(L.spanHalfZ, u))) - L.deckThick * 0.55;
        archPts.push([u, topY]);
    }
    for (let i = archSteps; i >= 0; i--) {
        const u = -L.spanHalfZ - 0.14 + (i / archSteps) * (L.spanHalfZ * 2 + 0.28);
        const t = Math.max(-1, Math.min(1, u / L.spanHalfZ));
        const soffitY = 0.06 + L.archRise * Math.cos(t * Math.PI * 0.5);
        archPts.push([u, soffitY]);
    }
    const archRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.22, 0.018, {
        axis: 'x', bevelSegments: 2, smoothBevel: true
    }));

    const ribXs = [-L.deckW * 0.5 + 0.12, 0, L.deckW * 0.5 - 0.12];
    const ribNames = ['bridge_arch_rib_r', 'bridge_arch_rib_center', 'bridge_arch_rib_l'];
    for (let i = 0; i < ribXs.length; i++) {
        const rib = markNamedPart(makeMesh(ribNames[i], archRibGeo, matWoodDark));
        rib.position.set(ribXs[i], 0, 0);
        animGroup.add(rib);
    }
    archRibGeo.dispose();

    // 3. Cross Tie-Beams Under Arch & Cambered Timber Deck Planks
    const crossBeamGeo = makeRoundedBox(L.deckW - 0.06, 0.12, 0.14, 0.014, 1, L.smooth);
    for (const cz of [-1.42, 0, 1.42]) {
        const cb = makeMesh(`bridge_cross_beam_${cz === 0 ? 'c' : (cz < 0 ? 'n' : 's')}`, crossBeamGeo, matWoodDark);
        cb.position.set(0, evalDeckY(cz) - L.deckThick - 0.08, cz);
        animGroup.add(cb);
    }
    crossBeamGeo.dispose();

    const plankSpanZ = L.spanHalfZ * 2;
    const plankPitch = plankSpanZ / L.plankCount;
    const plankD = plankPitch * 0.86;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.08, L.deckThick, plankD, 0.012, 1, L.smooth));
    const boltGeo = makeRoundedBox(0.044, 0.022, 0.044, 0.006, 1, 2.4);

    for (let i = 0; i < L.plankCount; i++) {
        const pz = -L.spanHalfZ + (i + 0.5) * plankPitch;
        const py = evalDeckY(pz) - L.deckThick * 0.5;
        const slope = evalDeckSlope(pz);
        const microRoll = (rand() - 0.5) * 0.022;
        const microYaw = (rand() - 0.5) * 0.018;
        const plank = makeMesh(`bridge_plank_${i + 1}`, plankGeo, (i % 3 === 0) ? matWoodDark : matWood);
        plank.position.set(0, py, pz);
        plank.rotation.set(-slope, microYaw, microRoll);
        animGroup.add(plank);

        if (i % 3 === 1) {
            for (const bxSgn of [-1, 1]) {
                const bolt = makeMesh(`bridge_plank_bolt_${i + 1}_${bxSgn > 0 ? 'l' : 'r'}`, boltGeo, matIron);
                bolt.position.set(bxSgn * (L.deckW * 0.5 - 0.14), py + L.deckThick * 0.5 + 0.008, pz);
                animGroup.add(bolt);
            }
        }
    }
    plankGeo.dispose();
    boltGeo.dispose();

    // 4. Sculpted Side Crest Boards & 512px Bridge Nameplate Decals
    const crestBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.05, 0.28, 0.54, 0.010, 1, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const board = markNamedPart(makeMesh(`bridge_crest_board_${tag}`, crestBoardGeo, matWoodDark));
        board.position.set(sgn * (L.deckW * 0.5 + 0.03), evalDeckY(0) - 0.14, 0);
        animGroup.add(board);
        mountSurfaceDecal(`bridge_crest_decal_${tag}`, board, plaqueDecalMat, [0.46, 0.22], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }
    crestBoardGeo.dispose();

    // 5. Timber Side Curbs, Truss Balustrades & Forged Iron Lanterns
    const postZs = [-2.56, -1.28, 0, 1.28, 2.56];
    const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.05, 0.06, L.postW + 0.05, 0.012, 1, 2.4));
    const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.03, 0.07, L.postW + 0.03, 0.008, 1, 2.4));
    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.09], [0.03, 0.075], [0.115, 0.015], [0.125, 0], [0, 0]
    ], 8));
    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.085, 0], [0.095, 0.025], [0.07, 0.04], [0, 0.04]
    ], 8));
    const lanternGlassGeo = makeLatheProfile([
        [0, 0], [0.062, 0.01], [0.078, 0.09], [0.068, 0.16], [0, 0.17]
    ], 8);
    const lanternFlameGeo = makeLatheProfile([
        [0, 0], [0.032, 0.022], [0.028, 0.062], [0, 0.095]
    ], 8);
    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, 0.62, L.postW, 0.016, 1, L.smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railX = sgn * (L.deckW * 0.5 + 0.02);

        if (L.hasRailings) {
            const postTops = [];
            const postBases = [];
            for (let pi = 0; pi < postZs.length; pi++) {
                const pz = postZs[pi];
                const baseY = evalDeckY(pz) - 0.04;
                const isEnd = (pi === 0 || pi === postZs.length - 1);
                const pH = isEnd ? L.railH + 0.24 : L.railH;
                const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, pH, L.postW, 0.016, 1, L.smooth));
                const post = markNamedPart(makeMesh(`bridge_post_${tag}_${pi + 1}`, postGeo, matWoodDark));
                post.position.set(railX, baseY + pH * 0.5, pz);
                animGroup.add(post);
                postGeo.dispose();

                const cap = makeMesh(`bridge_post_cap_${tag}_${pi + 1}`, postCapGeo, matBrass);
                cap.position.set(railX, baseY + pH + 0.025, pz);
                animGroup.add(cap);

                const collar = makeMesh(`bridge_post_collar_${tag}_${pi + 1}`, postCollarGeo, matIron);
                collar.position.set(railX, baseY + 0.09, pz);
                animGroup.add(collar);

                postTops.push([railX, baseY + L.railH - 0.06, pz]);
                postBases.push([railX, baseY + 0.18, pz]);
            }

            for (let si = 0; si < postZs.length - 1; si++) {
                const pA = postTops[si];
                const pB = postTops[si + 1];
                const bA = postBases[si];
                const bB = postBases[si + 1];
                const midA = [railX, (pA[1] + bA[1]) * 0.5, pA[2]];
                const midB = [railX, (pB[1] + bB[1]) * 0.5, pB[2]];

                makeStrutBetween(`bridge_top_rail_${tag}_${si + 1}`, pA, pB, L.rRail, matWood, { embed: 0.04, radialSeg: 8, parent: animGroup });
                makeStrutBetween(`bridge_mid_rail_${tag}_${si + 1}`, midA, midB, L.rBrace, matWood, { embed: 0.04, radialSeg: 6, parent: animGroup });
                makeStrutBetween(`bridge_low_rail_${tag}_${si + 1}`, bA, bB, L.rBrace, matWoodDark, { embed: 0.04, radialSeg: 6, parent: animGroup });
                makeStrutBetween(`bridge_truss_diag_${tag}_${si + 1}`, bA, pB, L.rBrace * 0.82, matWoodDark, { embed: 0.03, radialSeg: 6, parent: animGroup });
            }
        } else {
            // Low timber wheel-guard curb beams when railings are off
            for (let si = 0; si < postZs.length - 1; si++) {
                const zA = postZs[si];
                const zB = postZs[si + 1];
                makeStrutBetween(
                    `bridge_curb_beam_${tag}_${si + 1}`,
                    [railX, evalDeckY(zA) + 0.04, zA],
                    [railX, evalDeckY(zB) + 0.04, zB],
                    0.065, matWoodDark, { embed: 0.03, radialSeg: 8, parent: animGroup }
                );
            }
        }

        if (L.hasLanterns) {
            for (const endIdx of [0, postZs.length - 1]) {
                const endTag = endIdx === 0 ? 'entry' : 'exit';
                const lz = postZs[endIdx];
                const baseY = evalDeckY(lz) - 0.04;
                let hookY = baseY + L.railH + 0.14;

                if (!L.hasRailings) {
                    const bollard = makeMesh(`bridge_lantern_bollard_${endTag}_${tag}`, bollardGeo, matWoodDark);
                    bollard.position.set(railX, baseY + 0.31, lz);
                    animGroup.add(bollard);
                    hookY = baseY + 0.56;
                }

                const armDirX = -sgn;
                const bracketPts = [
                    [railX + armDirX * 0.05, hookY - 0.06, lz],
                    [railX + armDirX * 0.18, hookY + 0.04, lz],
                    [railX + armDirX * 0.28, hookY + 0.01, lz],
                    [railX + armDirX * 0.28, hookY - 0.06, lz]
                ];
                const bracketGeo = makeTaperedTube(bracketPts, [0.022, 0.018, 0.016, 0.014], 10, 6);
                const bracket = makeMesh(`bridge_lantern_arm_${endTag}_${tag}`, bracketGeo, matIron);
                animGroup.add(bracket);
                bracketGeo.dispose();

                const lx = railX + armDirX * 0.28;
                const lTopY = hookY - 0.06;

                const lCap = markNamedPart(makeMesh(`bridge_lantern_cap_${endTag}_${tag}`, lanternCapGeo, matIron));
                lCap.position.set(lx, lTopY - 0.08, lz);
                animGroup.add(lCap);

                const lGlass = makeMesh(`bridge_lantern_glass_${endTag}_${tag}`, lanternGlassGeo, matGlass, false);
                lGlass.position.set(lx, lTopY - 0.24, lz);
                animGroup.add(lGlass);

                const lFlame = makeMesh(`bridge_lantern_glow_${endTag}_${tag}`, lanternFlameGeo, matGlow, false);
                lFlame.position.set(lx, lTopY - 0.20, lz);
                animGroup.add(lFlame);

                const lBase = makeMesh(`bridge_lantern_base_${endTag}_${tag}`, lanternBaseGeo, matBrass);
                lBase.position.set(lx, lTopY - 0.26, lz);
                animGroup.add(lBase);
            }
        }
    }

    postCapGeo.dispose(); postCollarGeo.dispose();
    lanternCapGeo.dispose(); lanternBaseGeo.dispose();
    lanternGlassGeo.dispose(); lanternFlameGeo.dispose();
    bollardGeo.dispose();

    // 6. Modular Road Ports & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.portY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.portY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.portY + L.camber * 0.5) * 0.5, 0],
        halfExtents: [L.deckW * 0.5, (L.portY + L.camber * 0.5) * 0.5, L.halfSnap],
        layer: 'terrain'
    });
    if (L.hasRailings) {
        for (const sgn of [-1, 1]) {
            addCollider({
                name: `col_bridge_railing_${sgn > 0 ? 'l' : 'r'}`,
                type: 'box',
                parentNode: animGroup,
                center: [sgn * (L.deckW * 0.5 + 0.02), L.portY + L.camber * 0.5 + L.railH * 0.5, 0],
                halfExtents: [0.12, L.railH * 0.55, L.halfSnap - 0.25],
                layer: 'architecture'
            });
        }
    } else {
        addAutoCollider(animGroup, { name: 'col_bridge_bounds', type: 'box', parentNode: animGroup, layer: 'terrain' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}