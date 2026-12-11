// Asset: modular_wooden_boardwalk_straight | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 6.0m locked-grid modular straight wooden boardwalk with timber pilings, X-bracing,
// sculpted planks, optional rope/timber railings, coastal lanterns, and seamless Z=±3.0m mating.

export const meta = {
    id: 'modular_wooden_boardwalk_straight',
    name: 'Modular Wooden Boardwalk Straight',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'walkable_bridge'],
    sceneTags: ['boardwalk', 'wooden', 'bridge', 'pier', 'coastal', 'modular', 'straight'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coastal_cedar', options: ['coastal_cedar', 'weathered_driftwood', 'marsh_cypress'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckElevation: { type: 'number', group: 'proportion', default: 0.72, min: 0.48, max: 1.08, step: 0.12 },
        railingStyle: { type: 'select', group: 'structure', default: 'rope_post', options: ['rope_post', 'timber_rail', 'none'] },
        hasLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Coastal Rope Boardwalk',
            values: { colorway: 'coastal_cedar', accentColor: '', deckElevation: 0.72, railingStyle: 'rope_post', hasLanterns: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Open Pier Deck',
            values: { colorway: 'coastal_cedar', accentColor: '', deckElevation: 0.48, railingStyle: 'none', hasLanterns: false, nightMode: false }
        },
        grand_max: {
            label: 'High Cypress Timber Span',
            values: { colorway: 'marsh_cypress', accentColor: '', deckElevation: 1.08, railingStyle: 'timber_rail', hasLanterns: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Driftwood Pier',
            values: { colorway: 'weathered_driftwood', accentColor: '#FF9E2C', deckElevation: 0.84, railingStyle: 'rope_post', hasLanterns: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Driftwood Timber Rail',
            values: { colorway: 'weathered_driftwood', accentColor: '#00E5FF', deckElevation: 0.60, railingStyle: 'timber_rail', hasLanterns: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_wooden_boardwalk_corner',
        'modular_wooden_boardwalk_stairs',
        'coastal_fishing_dock_pier',
        'harbor_wooden_mooring_bollard'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coastal_cedar', 'weathered_driftwood', 'marsh_cypress'], 'coastal_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckElevation = clamp(options.deckElevation, 0.48, 1.08, 0.72);
    const railingStyle = pick(options.railingStyle, ['rope_post', 'timber_rail', 'none'], 'rope_post');
    const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckElevation, railingStyle, hasLanterns, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        coastal_cedar: {
            plankLight: '#A87444', plankDark: '#8B5B32', timber: '#6B4425',
            piling: '#5A3D28', rope: '#C9B182', iron: '#3A414A',
            brass: '#D4A24C', glass: '#B8E4F9', glow: '#FF9E2C'
        },
        weathered_driftwood: {
            plankLight: '#9A9284', plankDark: '#7C756A', timber: '#625D55',
            piling: '#4B4843', rope: '#C2B49A', iron: '#363C44',
            brass: '#C49A52', glass: '#A7D8F0', glow: '#FF9E2C'
        },
        marsh_cypress: {
            plankLight: '#8E6A46', plankDark: '#6C5035', timber: '#52402C',
            piling: '#3F3A2B', rope: '#B8A67D', iron: '#323A3E',
            brass: '#C99846', glass: '#9EDBD0', glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coastal_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        deckW: 3.16,
        deckY: deckElevation,
        plankH: 0.068,
        plankCount: 18,
        stringerH: 0.14,
        stringerW: 0.12,
        bearerH: 0.16,
        bearerW: 0.16,
        curbH: 0.078,
        curbW: 0.12,
        rPiling: 0.125,
        pilingX: 1.32,
        postH: 0.96,
        postW: 0.135,
        lanternPostH: 1.88,
        smooth: Math.min(2.55, Math.max(2.2, roleProfile.smoothness || 2.35)),
        deckTopY: deckElevation + 0.068
    });

    const matPlankLight = makeMat('mat_bw_plank_light', 'wood_natural', {
        color: pal.plankLight, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
    });
    const matPlankDark = makeMat('mat_bw_plank_dark', 'wood_natural', {
        color: pal.plankDark, roughness: 0.82, metalness: 0.02, weathering: 'subtle'
    });
    const matTimber = makeMat('mat_bw_timber', 'secondary_trim', {
        color: pal.timber, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matPiling = makeMat('mat_bw_piling', 'wood_natural', {
        color: pal.piling, roughness: 0.86, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
    });
    const matRope = makeMat('mat_bw_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
    });
    const matIron = makeMat('mat_bw_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_bw_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_bw_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bw_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPierSign = makeCanvasDecal('mat_bw_pier_sign', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_anchor', {
            bgColor: '#4E3522', primaryColor: '#E5CFA8', accentColor: '#D4A24C', transparentBg: false
        });
        ctx.fillStyle = '#3A2618';
        ctx.fillRect(16, h * 0.66, w - 32, h * 0.24);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.strokeRect(16, h * 0.66, w - 32, h * 0.24);
        ctx.fillStyle = '#FFF3DC';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PIER 04', w * 0.5, h * 0.78, w - 48);
    }, { size: 256, roughness: 0.72, metalness: 0.04, transparent: false, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coastal_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bw_plank_light) matByName.mat_bw_plank_light.color.set(p.plankLight);
        if (matByName.mat_bw_plank_dark) matByName.mat_bw_plank_dark.color.set(p.plankDark);
        if (matByName.mat_bw_timber) matByName.mat_bw_timber.color.set(p.timber);
        if (matByName.mat_bw_piling) matByName.mat_bw_piling.color.set(p.piling);
        if (matByName.mat_bw_rope) matByName.mat_bw_rope.color.set(p.rope);
        if (matByName.mat_bw_brass) matByName.mat_bw_brass.color.set(p.brass);
        if (matByName.mat_bw_glow) {
            matByName.mat_bw_glow.color.set(g);
            setDayEmissive(matByName.mat_bw_glow, g, 0.25);
            setNightEmissive(matByName.mat_bw_glow, g, 1.55);
        }
    });

    const stringerCenterY = L.deckY - L.stringerH * 0.5 + 0.012;
    const bearerCenterY = L.deckY - L.stringerH - L.bearerH * 0.5 + 0.024;
    const pilingTopY = bearerCenterY + L.bearerH * 0.5 + 0.02;

    // Primary undercarriage: 3 timber bents (pilings, cross-bearers, diagonal X-braces, iron brackets)
    const bentZs = [-2.0, 0.0, 2.0];
    const pilingGeo = makeLatheProfile([
        [0, 0],
        [L.rPiling * 1.12, 0],
        [L.rPiling * 1.06, pilingTopY * 0.16],
        [L.rPiling, pilingTopY * 0.34],
        [L.rPiling * 0.95, pilingTopY],
        [0, pilingTopY]
    ], lodSeg(10, 6));
    const bandGeo = makeLatheProfile([
        [0, 0],
        [L.rPiling * 1.07, 0],
        [L.rPiling * 1.07, 0.048],
        [0, 0.048]
    ], lodSeg(10, 6));
    const bearerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.14, L.bearerH, L.bearerW, 0.014, 1, L.smooth));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.12, L.bearerW + 0.036, 0.008, 1, 2.6));

    for (let bi = 0; bi < bentZs.length; bi++) {
        const bz = bentZs[bi];
        const bearer = markNamedPart(makeMesh(`bw_cross_bearer_${bi + 1}`, bearerGeo, matTimber));
        bearer.position.set(0, bearerCenterY, bz);
        animGroup.add(bearer);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.pilingX;
            const piling = markNamedPart(makeMesh(`bw_piling_${bi + 1}_${tag}`, pilingGeo, matPiling));
            piling.position.set(px, 0, bz);
            animGroup.add(piling);

            const band = makeMesh(`bw_piling_band_${bi + 1}_${tag}`, bandGeo, matIron);
            band.position.set(px, Math.max(0.06, pilingTopY * 0.22), bz);
            animGroup.add(band);

            const bracket = makeMesh(`bw_bent_bracket_${bi + 1}_${tag}`, bracketGeo, matIron);
            bracket.position.set(px, bearerCenterY, bz);
            animGroup.add(bracket);
        }

        const braceBotY = Math.max(0.08, pilingTopY * 0.22);
        const braceTopY = bearerCenterY - 0.01;
        makeStrutBetween(
            `bw_xbrace_a_${bi + 1}`,
            [-L.pilingX, braceBotY, bz - 0.052],
            [L.pilingX, braceTopY, bz - 0.052],
            [0.036, 0.036], matTimber, { embed: 0.025, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween(
            `bw_xbrace_b_${bi + 1}`,
            [L.pilingX, braceBotY, bz + 0.052],
            [-L.pilingX, braceTopY, bz + 0.052],
            [0.036, 0.036], matTimber, { embed: 0.025, radialSeg: 6, parent: animGroup }
        );
    }
    pilingGeo.dispose();
    bandGeo.dispose();
    bearerGeo.dispose();
    bracketGeo.dispose();

    // Continuous 6.0m longitudinal stringers (flatAxes: ['z'] for flush Z=±3.0m modular mating)
    const stringerXs = [-1.24, -0.42, 0.42, 1.24];
    const stringerGeo = makeRoundedBox(L.stringerW, L.stringerH, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    for (let si = 0; si < stringerXs.length; si++) {
        const str = markNamedPart(makeMesh(`bw_stringer_${si + 1}`, stringerGeo, matTimber));
        str.position.set(stringerXs[si], stringerCenterY, 0);
        animGroup.add(str);
    }
    stringerGeo.dispose();

    // Sculpted transverse deck planks with alternating grain tones and subtle organic micro-tilt
    const plankPitch = L.snap / L.plankCount;
    const plankD = plankPitch - 0.028;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.plankH, plankD, 0.012, 1, L.smooth));
    const boltGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.014, 6);
    for (let i = 0; i < L.plankCount; i++) {
        const pz = -L.snap * 0.5 + (i + 0.5) * plankPitch;
        const matP = ((i % 3 === 0) || (rand() > 0.62)) ? matPlankDark : matPlankLight;
        const plank = makeMesh(`bw_deck_plank_${i + 1}`, plankGeo, matP);
        plank.position.set((rand() - 0.5) * 0.014, L.deckY + L.plankH * 0.5 + (rand() - 0.5) * 0.004, pz);
        plank.rotation.set((rand() - 0.5) * 0.012, (rand() - 0.5) * 0.008, (rand() - 0.5) * 0.008);
        if (i === 0 || i === L.plankCount - 1) markNamedPart(plank);
        animGroup.add(plank);

        if (i % 3 === 1) {
            for (const bx of [-1.24, 1.24]) {
                const bolt = makeMesh(`bw_deck_bolt_${i + 1}_${bx > 0 ? 'l' : 'r'}`, boltGeo, matIron);
                bolt.position.set(bx, L.deckTopY + 0.004, pz);
                animGroup.add(bolt);
            }
        }
    }
    plankGeo.dispose();
    boltGeo.dispose();

    // Recessed deck utility/drainage inspection grate
    const grateGeo = makeRecessedPanel(0.44, 0.048, 0.44, 0.044, 0.032, 0.006, { upAxis: '+y' });
    const grate = markNamedPart(makeMesh('bw_deck_drain_grate', grateGeo, matIron));
    grate.position.set(0.76, L.deckTopY - 0.008, 0.66);
    animGroup.add(grate);
    grateGeo.dispose();

    // Continuous 6.0m raised edge curb timbers + low-profile night beacon studs
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const studBaseGeo = makeRoundedBox(0.068, 0.026, 0.11, 0.006, 1, 2.5);
    const studGlowGeo = makeRoundedBox(0.052, 0.016, 0.072, 0.004, 1, 2.5);
    const curbX = L.deckW * 0.5 - L.curbW * 0.5 - 0.025;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curb = markNamedPart(makeMesh(`bw_edge_curb_${tag}`, curbGeo, matTimber));
        curb.position.set(sgn * curbX, L.deckTopY + L.curbH * 0.5 - 0.008, 0);
        animGroup.add(curb);

        for (const [si, sz] of [[-2.0, -2.0], [0, 0.0], [2.0, 2.0]].map((p, idx) => [idx + 1, p[1]])) {
            const studBase = makeMesh(`bw_curb_stud_base_${tag}_${si}`, studBaseGeo, matBrass);
            studBase.position.set(sgn * (curbX - 0.022), L.deckTopY + L.curbH - 0.006, sz);
            const studGlow = makeMesh(`bw_curb_stud_glow_${tag}_${si}`, studGlowGeo, matGlow, false);
            studGlow.position.set(sgn * (curbX - 0.022), L.deckTopY + L.curbH + 0.006, sz);
            animGroup.add(studBase, studGlow);
        }
    }
    curbGeo.dispose();
    studBaseGeo.dispose();
    studGlowGeo.dispose();

    // Optional Railings: 'rope_post' (nautical sagging catenary ropes) or 'timber_rail' (seamless 6.0m rails)
    const postX = L.deckW * 0.5 - 0.11;
    const postZs = [-2.5, -0.833, 0.833, 2.5];

    if (railingStyle !== 'none') {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.016, 1, L.smooth));
        const capGeo = makeLatheProfile([
            [0, 0], [L.postW * 0.62, 0], [L.postW * 0.56, 0.036], [L.postW * 0.18, 0.072], [0, 0.078]
        ], 4);
        const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036, 0.09, L.postW + 0.036, 0.008, 1, 2.6));
        const ringGeo = new THREE.TorusGeometry(0.036, 0.010, 6, 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * postX;

            for (let pi = 0; pi < postZs.length; pi++) {
                const pz = postZs[pi];
                const post = makeMesh(`bw_rail_post_${tag}_${pi + 1}`, postGeo, matTimber);
                post.position.set(px, L.deckTopY + L.postH * 0.5 - 0.02, pz);
                if (pi === 0) markNamedPart(post);
                animGroup.add(post);

                const cap = makeMesh(`bw_rail_cap_${tag}_${pi + 1}`, capGeo, matBrass);
                cap.position.set(px, L.deckTopY + L.postH - 0.022, pz);
                cap.rotation.y = Math.PI * 0.25;
                animGroup.add(cap);

                const shoe = makeMesh(`bw_rail_shoe_${tag}_${pi + 1}`, shoeGeo, matIron);
                shoe.position.set(px, L.deckTopY + 0.045, pz);
                animGroup.add(shoe);

                if (railingStyle === 'rope_post') {
                    const ring = makeMesh(`bw_rope_ring_${tag}_${pi + 1}`, ringGeo, matBrass);
                    ring.position.set(px - sgn * (L.postW * 0.45), L.deckTopY + L.postH * 0.80, pz);
                    ring.rotation.y = Math.PI * 0.5;
                    animGroup.add(ring);
                }
            }

            if (railingStyle === 'rope_post') {
                const ropeY = L.deckTopY + L.postH * 0.80;
                const ropeX = px - sgn * (L.postW * 0.44);
                const spanPairs = [
                    [-L.snap * 0.5, postZs[0], 0.04],
                    [postZs[0], postZs[1], 0.14],
                    [postZs[1], postZs[2], 0.14],
                    [postZs[2], postZs[3], 0.14],
                    [postZs[3], L.snap * 0.5, 0.04]
                ];
                for (let ri = 0; ri < spanPairs.length; ri++) {
                    const [z0, z1, sag] = spanPairs[ri];
                    const zm = (z0 + z1) * 0.5;
                    const pts = [
                        [ropeX, ropeY, z0],
                        [ropeX, ropeY - sag * 0.72, z0 + (z1 - z0) * 0.25],
                        [ropeX, ropeY - sag, zm],
                        [ropeX, ropeY - sag * 0.72, z0 + (z1 - z0) * 0.75],
                        [ropeX, ropeY, z1]
                    ];
                    const ropeGeo = makeTaperedTube(pts, 0.028, { tubularSeg: lodSeg(10, 6), radialSeg: 6, capEnds: true });
                    const rope = makeMesh(`bw_rope_span_${tag}_${ri + 1}`, ropeGeo, matRope);
                    if (ri === 1) markNamedPart(rope);
                    animGroup.add(rope);
                }
            } else {
                const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.068, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
                const midRailGeo = makeRoundedBox(0.065, 0.056, L.snap, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
                const topRail = markNamedPart(makeMesh(`bw_top_handrail_${tag}`, topRailGeo, matPlankLight));
                topRail.position.set(px, L.deckTopY + L.postH - 0.04, 0);
                const midRail = makeMesh(`bw_mid_rail_${tag}`, midRailGeo, matPlankDark);
                midRail.position.set(px, L.deckTopY + L.postH * 0.50, 0);
                animGroup.add(topRail, midRail);
                topRailGeo.dispose();
                midRailGeo.dispose();
            }
        }
        postGeo.dispose();
        capGeo.dispose();
        shoeGeo.dispose();
        ringGeo.dispose();
    }

    // Optional Staggered Coastal Lantern Posts + Pier Sign Plaque
    if (hasLanterns) {
        const lanternPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, L.lanternPostH, 0.15, 0.016, 1, L.smooth));
        const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.055, 0.055, 0.008, 1, 2.5));
        const hoodGeo = makeLatheProfile([
            [0, 0], [0.135, 0], [0.105, 0.055], [0.032, 0.105], [0, 0.12]
        ], 6);
        const cageGeo = makeLatheProfile([
            [0, 0], [0.092, 0], [0.108, 0.19], [0, 0.19]
        ], 6);
        const coreGeo = makeLatheProfile([
            [0, 0], [0.045, 0.02], [0.052, 0.085], [0.024, 0.14], [0, 0.15]
        ], 6);
        const baseCupGeo = makeLatheProfile([
            [0, 0], [0.072, 0], [0.095, 0.036], [0, 0.036]
        ], 6);

        const lanternSpecs = [
            { tag: 'l', sgn: 1, z: -1.55 },
            { tag: 'r', sgn: -1, z: 1.55 }
        ];
        for (const ls of lanternSpecs) {
            const lx = ls.sgn * (L.deckW * 0.5 + 0.015);
            const postTopY = L.deckTopY + L.lanternPostH - 0.02;

            const lPost = markNamedPart(makeMesh(`bw_lantern_post_${ls.tag}`, lanternPostGeo, matTimber));
            lPost.position.set(lx, L.deckTopY + L.lanternPostH * 0.5 - 0.02, ls.z);
            animGroup.add(lPost);

            const armX = lx - ls.sgn * 0.16;
            const armY = postTopY - 0.12;
            const arm = makeMesh(`bw_lantern_arm_${ls.tag}`, armGeo, matIron);
            arm.position.set(armX, armY, ls.z);
            animGroup.add(arm);

            makeStrutBetween(
                `bw_lantern_brace_${ls.tag}`,
                [lx - ls.sgn * 0.06, armY - 0.24, ls.z],
                [lx - ls.sgn * 0.26, armY - 0.01, ls.z],
                [0.018, 0.018], matIron, { embed: 0.016, radialSeg: 6, parent: animGroup }
            );

            const hangX = lx - ls.sgn * 0.31;
            const lanternBotY = armY - 0.34;
            const hood = makeMesh(`bw_lantern_hood_${ls.tag}`, hoodGeo, matBrass);
            hood.position.set(hangX, lanternBotY + 0.22, ls.z);
            const cage = makeMesh(`bw_lantern_glass_${ls.tag}`, cageGeo, matGlass, false);
            cage.position.set(hangX, lanternBotY + 0.035, ls.z);
            const core = makeMesh(`bw_lantern_core_${ls.tag}`, coreGeo, matGlow, false);
            core.position.set(hangX, lanternBotY + 0.05, ls.z);
            const cup = makeMesh(`bw_lantern_base_${ls.tag}`, baseCupGeo, matIron);
            cup.position.set(hangX, lanternBotY, ls.z);
            animGroup.add(hood, cage, core, cup);

            if (ls.tag === 'r') {
                const board = markNamedPart(makeMesh('bw_pier_sign_board', makeRoundedBox(0.32, 0.32, 0.038, 0.008, 1, 2.5), matPlankDark));
                board.position.set(lx, L.deckTopY + 1.18, ls.z + 0.088);
                animGroup.add(board);
                mountSurfaceDecal('bw_pier_sign_decal', board, matPierSign, [0.27, 0.27], {
                    face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
                });
            }
        }
        lanternPostGeo.dispose();
        armGeo.dispose();
        hoodGeo.dispose();
        cageGeo.dispose();
        coreGeo.dispose();
        baseCupGeo.dispose();
    }

    // Standard modular road/bridge ports (exact Z = ±3.000m boundaries at walkable deck top)
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port', 'bridge_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port', 'bridge_port'] });

    // Analytical physics colliders: walkable deck slab + full structural envelope
    addCollider({
        name: 'col_boardwalk_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, 0],
        halfExtents: [L.deckW * 0.5, L.deckTopY * 0.5, L.snap * 0.5],
        layer: 'terrain'
    });
    if (railingStyle !== 'none') {
        for (const sgn of [-1, 1]) {
            addCollider({
                name: `col_boardwalk_rail_${sgn > 0 ? 'l' : 'r'}`,
                type: 'box',
                parentNode: animGroup,
                center: [sgn * postX, L.deckTopY + L.postH * 0.5, 0],
                halfExtents: [0.10, L.postH * 0.5, L.snap * 0.5],
                layer: 'architecture'
            });
        }
    } else {
        addAutoCollider(animGroup, { name: 'col_boardwalk_bounds', type: 'box', parentNode: animGroup, layer: 'terrain' });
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