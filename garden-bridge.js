// Asset: garden_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Arched 6m modular garden footbridge with carved stone abutments, timber arch deck, and optional pagoda lanterns.

export const meta = {
    id: 'garden_bridge',
    name: 'Arched Garden Footbridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'bridge_span', 'garden_walkway'],
    sceneTags: ['bridge', 'garden', 'arch', 'wood', 'stone', 'footbridge', 'pond', 'park', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_garden', options: ['cedar_garden', 'vermilion_zen', 'mossy_stone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.52, min: 0.28, max: 0.78, step: 0.05 },
        plankCount: { type: 'number', group: 'structure', default: 14, min: 10, max: 18, step: 2 },
        hasLanternPosts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cedar Garden Arch', values: { colorway: 'cedar_garden', accentColor: '', archHeight: 0.52, plankCount: 14, hasLanternPosts: true, nightMode: false } },
        compact_min: { label: 'Low Park Footbridge', values: { colorway: 'cedar_garden', accentColor: '', archHeight: 0.28, plankCount: 10, hasLanternPosts: false, nightMode: false } },
        grand_max: { label: 'Grand Vermilion Span', values: { colorway: 'vermilion_zen', accentColor: '', archHeight: 0.78, plankCount: 18, hasLanternPosts: true, nightMode: false } },
        night_or_state: { label: 'Lanternlit Zen Arch', values: { colorway: 'vermilion_zen', accentColor: '#FF9E2C', archHeight: 0.58, plankCount: 14, hasLanternPosts: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Stone Crossing', values: { colorway: 'mossy_stone', accentColor: '#56E5A8', archHeight: 0.42, plankCount: 12, hasLanternPosts: false, nightMode: false } }
    },
    relatedAssets: ['stone_koi_lantern', 'garden_cobble_path', 'lily_pond_channel', 'bamboo_trellis_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeStrutBetween, makeGroundFoliageClump, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_garden', 'vermilion_zen', 'mossy_stone'], 'cedar_garden');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.28, 0.78, 0.52);
    const plankCount = clampInt(options.plankCount, 10, 18, 14);
    const hasLanternPosts = options.hasLanternPosts !== undefined ? Boolean(options.hasLanternPosts) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, plankCount, hasLanternPosts, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cedar_garden: { wood: '#9C6B3F', darkWood: '#6E4726', stone: '#868D98', metal: '#D4A24C', foliage: '#4E9A44', glow: '#FF9E2C' },
        vermilion_zen: { wood: '#B83B32', darkWood: '#4B2822', stone: '#7A828E', metal: '#D4A24C', foliage: '#3B8C5A', glow: '#FF9E2C' },
        mossy_stone: { wood: '#7D6A54', darkWood: '#4E463E', stone: '#6E7A74', metal: '#98A4AE', foliage: '#56A846', glow: '#56E5A8' }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_garden;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        deckW: 2.56,
        deckBaseH: 0.28,
        abutmentD: 0.76,
        archHalfSpan: 2.38,
        archH: archHeight,
        beamThick: 0.16,
        beamDepth: 0.28,
        plankThick: 0.075,
        railX: 1.24,
        railH: 0.86,
        postW: 0.14,
        postEmbed: 0.06,
        rRail: 0.048,
        rSubRail: 0.030,
        rBaluster: 0.024,
        rLantern: 0.115,
        rFinial: 0.072,
        rStud: 0.032,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.35)
    });

    const evalArchY = (z) => {
        const az = Math.abs(z);
        if (az >= L.archHalfSpan) return L.deckBaseH;
        const t = az / L.archHalfSpan;
        return L.deckBaseH + L.archH * Math.pow(Math.cos(t * Math.PI * 0.5), 1.35);
    };

    const evalArchSlope = (z) => {
        const eps = 0.02;
        return (evalArchY(z + eps) - evalArchY(z - eps)) / (2 * eps);
    };

    const matWood = makeMat('mat_bridge_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoMode: 'warm'
    });
    const matDarkWood = makeMat('mat_bridge_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.68, metalness: 0.04,
        microTexture: true, microKind: 'wood', aoMode: 'warm'
    });
    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_bridge_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matFoliage = makeMat('mat_bridge_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matGlow = makeMat('mat_bridge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matPlaque = makeCanvasDecal('mat_bridge_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B281B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.beginPath();
        ctx.arc(w * 0.18, h * 0.5, 16, 0, Math.PI * 2);
        ctx.arc(w * 0.82, h * 0.5, 16, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F5E4C3';
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GARDEN ARCH', w * 0.5, h * 0.5, w - 96);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_garden;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_wood) matByName.mat_bridge_wood.color.set(p.wood);
        if (matByName.mat_bridge_dark_wood) matByName.mat_bridge_dark_wood.color.set(p.darkWood);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_metal) matByName.mat_bridge_metal.color.set(p.metal);
        if (matByName.mat_bridge_foliage) matByName.mat_bridge_foliage.color.set(p.foliage);
        if (matByName.mat_bridge_glow) {
            matByName.mat_bridge_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_glow, g, 0.18);
            setNightEmissive(matByName.mat_bridge_glow, g, 1.45);
        }
    });

    // 1. Stone Abutments, Wing Walls & Recessed Approach Drains (flush at z = ±3.0m)
    const abutGeo = makeRoundedBox(L.deckW + 0.28, L.deckBaseH, L.abutmentD, 0.022, { segments: 2, smoothness: L.smoothness, flatAxes: ['z'] });
    const curbGeo = makeRoundedBox(0.24, L.deckBaseH + 0.09, L.abutmentD - 0.02, 0.018, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] });
    const wingGeo = makeRoundedBox(0.32, L.deckBaseH + 0.18, L.abutmentD - 0.10, 0.022, 1, L.smoothness);
    const drainGeo = makeRecessedPanel(0.92, 0.05, 0.20, 0.032, 0.034, 0.005, { upAxis: '+y' });

    for (const endSgn of [-1, 1]) {
        const endTag = endSgn < 0 ? 'entry' : 'exit';
        const az = endSgn * (L.halfSnap - L.abutmentD * 0.5);
        const abut = markNamedPart(makeMesh(`bridge_abutment_${endTag}`, abutGeo, matStone));
        abut.position.set(0, L.deckBaseH * 0.5, az);
        animGroup.add(abut);

        const drain = markNamedPart(makeMesh(`bridge_drain_${endTag}`, drainGeo, matMetal));
        drain.position.set(0, L.deckBaseH - 0.018, endSgn * (L.halfSnap - 0.26));
        animGroup.add(drain);

        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const curb = makeMesh(`bridge_approach_curb_${endTag}_${sTag}`, curbGeo, matStone);
            curb.position.set(sgn * (L.deckW * 0.5 + 0.08), (L.deckBaseH + 0.09) * 0.5, az);
            animGroup.add(curb);

            const wing = makeMesh(`bridge_wing_wall_${endTag}_${sTag}`, wingGeo, matStone);
            wing.position.set(sgn * (L.deckW * 0.5 + 0.30), (L.deckBaseH + 0.18) * 0.5, az - endSgn * 0.02);
            animGroup.add(wing);
        }
    }
    abutGeo.dispose(); curbGeo.dispose(); wingGeo.dispose(); drainGeo.dispose();

    // 2. Twin Sculpted Arch Stringer Beams + Central Keel Beam
    const archSteps = 16;
    const archPts = [];
    for (let i = 0; i <= archSteps; i++) {
        const u = -1 + (2 * i) / archSteps;
        const z = u * L.archHalfSpan;
        archPts.push([z, evalArchY(z) - 0.02]);
    }
    for (let i = archSteps; i >= 0; i--) {
        const u = -1 + (2 * i) / archSteps;
        const z = u * L.archHalfSpan;
        const bellyBoost = 0.06 * (1 - Math.abs(u));
        archPts.push([z, Math.max(0.05, evalArchY(z) - L.beamDepth - bellyBoost)]);
    }

    const sideBeamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.beamThick, 0.016, { axis: 'x', bevelSegments: 2 }));
    const keelGeo = makeBeveledExtrude(archPts, L.beamThick * 0.78, 0.012, { axis: 'x', bevelSegments: 1 });

    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const beam = markNamedPart(makeMesh(`bridge_arch_beam_${sTag}`, sideBeamGeo, matDarkWood));
        beam.position.set(sgn * (L.deckW * 0.5 - L.beamThick * 0.5), 0, 0);
        animGroup.add(beam);

        // Decorative Keystone Plaque at arch apex
        const plaqueHost = markNamedPart(makeMesh(`bridge_keystone_plaque_${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.05, 0.22, 0.44, 0.010, 1, 2.4)), matMetal));
        plaqueHost.position.set(sgn * (L.deckW * 0.5 + 0.024), evalArchY(0) - L.beamDepth * 0.52, 0);
        animGroup.add(plaqueHost);
        mountSurfaceDecal(`bridge_plaque_decal_${sTag}`, plaqueHost, matPlaque, [0.36, 0.16], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045
        });
    }
    const keel = markNamedPart(makeMesh('bridge_arch_keel', keelGeo, matDarkWood));
    keel.position.set(0, -0.02, 0);
    animGroup.add(keel);
    sideBeamGeo.dispose(); keelGeo.dispose();

    // 3. Under-Deck Transverse Joists & Abutment Knee Braces
    const joistGeo = makeRoundedBox(L.deckW - 0.16, 0.11, 0.12, 0.012, 1, 2.5);
    for (const jz of [-1.72, -0.88, 0, 0.88, 1.72]) {
        const joist = makeMesh(`bridge_under_joist_${jz}`, joistGeo, matDarkWood);
        joist.position.set(0, evalArchY(jz) - L.beamDepth * 0.58, jz);
        animGroup.add(joist);
    }
    joistGeo.dispose();

    for (const endSgn of [-1, 1]) {
        for (const sgn of [-1, 1]) {
            const bx = sgn * (L.deckW * 0.5 - 0.14);
            const pA = [bx, 0.10, endSgn * (L.halfSnap - L.abutmentD + 0.04)];
            const pB = [bx, evalArchY(endSgn * 1.38) - L.beamDepth * 0.65, endSgn * 1.38];
            makeStrutBetween(`bridge_knee_brace_${endSgn > 0 ? 'exit' : 'entry'}_${sgn > 0 ? 'l' : 'r'}`, pA, pB, 0.052, matDarkWood, { embed: 0.03, radialSeg: 6, parent: animGroup });
        }
    }

    // 4. Arched Timber Deck Planks (driven by plankCount knob)
    const spanLen = L.archHalfSpan * 2.0 - 0.08;
    const plankStep = spanLen / plankCount;
    const plankDepth = plankStep * 0.84;
    const plankGeo = makeRoundedBox(L.deckW - 0.12, L.plankThick, plankDepth, 0.014, 1, L.smoothness);
    const plankTrimGeo = makeRoundedBox(0.06, 0.022, plankDepth * 0.88, 0.005, 1, 2.5);

    for (let i = 0; i < plankCount; i++) {
        const pz = -spanLen * 0.5 + (i + 0.5) * plankStep;
        const py = evalArchY(pz) + L.plankThick * 0.35;
        const slope = evalArchSlope(pz);
        const plank = makeMesh(`bridge_deck_plank_${i + 1}`, plankGeo, i % 3 === 0 ? matDarkWood : matWood);
        plank.position.set(0, py, pz);
        plank.rotation.set(-Math.atan(slope), (rand() - 0.5) * 0.012, (rand() - 0.5) * 0.008);
        animGroup.add(plank);
    }
    plankGeo.dispose(); plankTrimGeo.dispose();

    // 5. Balustrade Posts, Sweeping Arched Handrails, Lattice Balusters & Path Studs
    const postZs = [-2.42, -1.22, 0.0, 1.22, 2.42];
    const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.06, 0.09, L.postW + 0.06, 0.014, 1, L.smoothness));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.03, 0.12, L.postW + 0.03, 0.010, 1, 2.4));
    const studBezelGeo = makeLatheProfile([[0, 0], [L.rStud + 0.012, 0], [L.rStud + 0.010, 0.018], [L.rStud, 0.024], [0, 0.024]], 8);
    const studCoreGeo = makeLatheProfile([[0, 0], [L.rStud * 0.78, 0], [L.rStud * 0.72, 0.026], [0, 0.032]], 8);

    const finialGeo = makeLatheProfile([
        [0, 0], [L.rFinial * 0.95, 0], [L.rFinial * 1.05, 0.03], [L.rFinial * 0.72, 0.065],
        [L.rFinial * 0.98, 0.11], [L.rFinial * 0.65, 0.155], [0, 0.185]
    ], 10);

    const lanternBaseGeo = makeLatheProfile([
        [0, 0], [L.rLantern * 1.05, 0], [L.rLantern * 1.12, 0.04], [L.rLantern * 0.86, 0.08], [0, 0.08]
    ], 8);
    const lanternCoreGeo = makeLatheProfile([
        [0, 0], [L.rLantern * 0.74, 0], [L.rLantern * 0.78, 0.11], [L.rLantern * 0.74, 0.22], [0, 0.22]
    ], 8);
    const lanternRoofGeo = makeLatheProfile([
        [0, 0], [L.rLantern * 1.68, 0.01], [L.rLantern * 1.45, 0.045], [L.rLantern * 0.78, 0.105],
        [L.rLantern * 0.28, 0.155], [0, 0.19]
    ], 8);

    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.railX;

        // Curved Top & Lower Handrails
        const topRailPts = [];
        const lowRailPts = [];
        for (let i = 0; i <= 14; i++) {
            const z = -2.44 + (4.88 * i) / 14;
            const yDeck = evalArchY(z);
            topRailPts.push([rx, yDeck + L.railH, z]);
            lowRailPts.push([rx, yDeck + 0.28, z]);
        }
        const topRail = markNamedPart(makeMesh(`bridge_handrail_top_${sTag}`, makeTaperedTube(topRailPts, L.rRail, 20, 8, { profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0] }), matWood));
        animGroup.add(topRail);

        const lowRail = makeMesh(`bridge_handrail_low_${sTag}`, makeTaperedTube(lowRailPts, L.rSubRail, 18, 6, { profile: 'rect', aspect: 1.1, normalHint: [0, 1, 0] }), matDarkWood);
        animGroup.add(lowRail);

        // Balustrade Posts & Corner Lanterns / Finials
        for (let pIdx = 0; pIdx < postZs.length; pIdx++) {
            const pz = postZs[pIdx];
            const isCorner = pIdx === 0 || pIdx === postZs.length - 1;
            const baseDeckY = evalArchY(pz);
            const postH = L.railH + (isCorner ? 0.18 : 0.06) + L.postEmbed;
            const postW = isCorner ? L.postW * 1.18 : L.postW;

            const post = markNamedPart(makeMesh(
                `bridge_post_${sTag}_${pIdx + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(postW, postH, postW, 0.018, 1, L.smoothness)),
                isCorner ? matDarkWood : matWood
            ));
            post.position.set(rx, baseDeckY - L.postEmbed + postH * 0.5, pz);
            animGroup.add(post);

            const collar = makeMesh(`bridge_post_collar_${sTag}_${pIdx + 1}`, postCollarGeo, isCorner ? matStone : matDarkWood);
            collar.position.set(rx, baseDeckY + 0.04, pz);
            animGroup.add(collar);

            const bracket = makeMesh(`bridge_post_bracket_${sTag}_${pIdx + 1}`, bracketGeo, matMetal);
            bracket.position.set(rx, baseDeckY + L.railH - 0.04, pz);
            animGroup.add(bracket);

            const postTopY = baseDeckY - L.postEmbed + postH;
            if (isCorner && hasLanternPosts) {
                const lBase = makeMesh(`bridge_lantern_base_${sTag}_${pIdx + 1}`, lanternBaseGeo, matStone);
                lBase.position.set(rx, postTopY - 0.015, pz);
                animGroup.add(lBase);

                const lCore = markNamedPart(makeMesh(`bridge_lantern_core_${sTag}_${pIdx + 1}`, lanternCoreGeo, matGlow, false));
                lCore.position.set(rx, postTopY + 0.055, pz);
                animGroup.add(lCore);

                const lRoof = markNamedPart(makeMesh(`bridge_lantern_roof_${sTag}_${pIdx + 1}`, lanternRoofGeo, matDarkWood));
                lRoof.position.set(rx, postTopY + 0.255, pz);
                animGroup.add(lRoof);

                const lKnob = makeMesh(`bridge_lantern_finial_${sTag}_${pIdx + 1}`, finialGeo, matMetal);
                lKnob.position.set(rx, postTopY + 0.425, pz);
                lKnob.scale.set(0.62, 0.58, 0.62);
                animGroup.add(lKnob);
            } else {
                const fin = makeMesh(`bridge_post_finial_${sTag}_${pIdx + 1}`, finialGeo, matMetal);
                fin.position.set(rx, postTopY - 0.012, pz);
                animGroup.add(fin);
            }
        }

        // Intermediate Balusters between posts
        for (let bIdx = 0; bIdx < postZs.length - 1; bIdx++) {
            const z0 = postZs[bIdx];
            const z1 = postZs[bIdx + 1];
            for (const frac of [0.33, 0.67]) {
                const bz = z0 + (z1 - z0) * frac;
                const by = evalArchY(bz);
                makeStrutBetween(
                    `bridge_baluster_${sTag}_${bIdx}_${frac > 0.5 ? 'b' : 'a'}`,
                    [rx, by + 0.28, bz],
                    [rx, by + L.railH, bz],
                    L.rBaluster, matWood, { embed: 0.025, radialSeg: 6, parent: animGroup }
                );
            }
        }

        // Subtle Deck Edge Path Studs (localized night glow accents)
        for (const sz of [-1.62, 0.0, 1.62]) {
            const sy = evalArchY(sz) + L.plankThick * 0.72;
            const sx = sgn * (L.deckW * 0.5 - 0.20);
            const bezel = makeMesh(`bridge_stud_bezel_${sTag}_${sz}`, studBezelGeo, matMetal, false);
            bezel.position.set(sx, sy, sz);
            animGroup.add(bezel);

            const core = makeMesh(`bridge_stud_core_${sTag}_${sz}`, studCoreGeo, matGlow, false);
            core.position.set(sx, sy + 0.008, sz);
            animGroup.add(core);
        }
    }
    postCollarGeo.dispose(); bracketGeo.dispose(); studBezelGeo.dispose(); studCoreGeo.dispose();
    finialGeo.dispose(); lanternBaseGeo.dispose(); lanternCoreGeo.dispose(); lanternRoofGeo.dispose();

    // 6. Hero Asymmetric Garden Accent Stones & Fern Clumps nestled at wing walls
    const gardenAccents = [
        { x: L.deckW * 0.5 + 0.46, z: -2.66, r: 0.22, sx: 1.15, sy: 0.72, sz: 1.05, hasFern: true },
        { x: L.deckW * 0.5 + 0.34, z: -2.30, r: 0.14, sx: 1.05, sy: 0.65, sz: 0.95, hasFern: false },
        { x: -(L.deckW * 0.5 + 0.44), z: 2.62, r: 0.20, sx: 1.10, sy: 0.68, sz: 1.00, hasFern: true },
        { x: -(L.deckW * 0.5 + 0.38), z: -2.56, r: 0.15, sx: 1.00, sy: 0.62, sz: 1.12, hasFern: true },
        { x: L.deckW * 0.5 + 0.42, z: 2.54, r: 0.16, sx: 1.08, sy: 0.64, sz: 0.96, hasFern: false }
    ];
    for (let i = 0; i < gardenAccents.length; i++) {
        const g = gardenAccents[i];
        const rockGeo = makeSmoothBlob(g.r, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.4, scaleX: g.sx, scaleY: g.sy, scaleZ: g.sz, seed: 41 + i * 17 });
        const rock = makeMesh(`bridge_garden_rock_${i + 1}`, rockGeo, matStone);
        rock.position.set(g.x, g.r * g.sy * 0.62, g.z);
        animGroup.add(rock);

        if (g.hasFern) {
            const fern = makeGroundFoliageClump(`bridge_garden_fern_${i + 1}`, matFoliage, { blades: 7, width: 0.08, height: 0.32, tiltDeg: 34 });
            fern.position.set(g.x + (g.x > 0 ? -0.10 : 0.10), 0.02, g.z + (g.z < 0 ? 0.20 : -0.20));
            animGroup.add(fern);
        }
    }

    // 7. Standard Modular Ports & Walkable Physics Colliders
    addSocket('entry_port', animGroup, [0, L.deckBaseH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckBaseH, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    const deckColH = L.deckBaseH + L.archH * 0.55;
    addCollider({
        name: 'col_bridge_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, deckColH * 0.5, 0],
        halfExtents: [L.deckW * 0.5, deckColH * 0.5, L.halfSnap],
        layer: 'architecture'
    });
    for (const sgn of [-1, 1]) {
        const railColH = L.railH + (hasLanternPosts ? 0.38 : 0.18);
        addCollider({
            name: `col_bridge_railing_${sgn > 0 ? 'l' : 'r'}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * L.railX, deckColH + railColH * 0.5, 0],
            halfExtents: [0.12, railColH * 0.5, 2.52],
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