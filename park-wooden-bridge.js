// Asset: park_wooden_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 6.0m grid-locked arched park timber footbridge with stone abutments, X-brace balustrades, and optional corner lanterns.
// Rig: static_diorama | Pivot: bottom-center (locked) | Ports: entry_port (-Z), exit_port (+Z).

export const meta = {
    id: 'park_wooden_bridge',
    name: 'Park Wooden Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'pedestrian_crossing', 'tiling_surface'],
    sceneTags: ['bridge', 'park', 'wooden', 'footbridge', 'arch', 'garden', 'stream'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_cedar', options: ['warm_cedar', 'autumn_redwood', 'weathered_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.42, min: 0.22, max: 0.62, step: 0.05 },
        plankCount: { type: 'number', group: 'structure', default: 18, min: 14, max: 22, step: 2 },
        hasLanternPosts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cedar Park Bridge', values: { colorway: 'warm_cedar', accentColor: '', archHeight: 0.42, plankCount: 18, hasLanternPosts: true, nightMode: false } },
        compact_min: { label: 'Low Weathered Span', values: { colorway: 'weathered_oak', accentColor: '', archHeight: 0.22, plankCount: 14, hasLanternPosts: false, nightMode: false } },
        grand_max: { label: 'High Redwood Arch', values: { colorway: 'autumn_redwood', accentColor: '', archHeight: 0.62, plankCount: 22, hasLanternPosts: true, nightMode: false } },
        night_or_state: { label: 'Lanternlit Night Span', values: { colorway: 'warm_cedar', accentColor: '#FF9E2C', archHeight: 0.46, plankCount: 18, hasLanternPosts: true, nightMode: true } },
        alt_silhouette: { label: 'Open Redwood Crossing', values: { colorway: 'autumn_redwood', accentColor: '#FFE082', archHeight: 0.52, plankCount: 16, hasLanternPosts: false, nightMode: false } }
    },
    relatedAssets: ['park_stone_lantern_post', 'park_wooden_bench', 'creek_stepping_stones', 'park_trail_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeSmoothBlob,
        makeLatheProfile, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_cedar', 'autumn_redwood', 'weathered_oak'], 'warm_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.22, 0.62, 0.42);
    const plankCount = clampInt(options.plankCount, 14, 22, 18);
    const hasLanternPosts = options.hasLanternPosts !== undefined ? Boolean(options.hasLanternPosts) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, plankCount, hasLanternPosts, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_cedar: { woodMain: '#A67244', woodDark: '#6B4426', stone: '#7C848F', stoneCap: '#969DA6', iron: '#3A414A', brass: '#D4A24C', moss: '#4E8F43', glow: '#FF9E2C' },
        autumn_redwood: { woodMain: '#9B4D32', woodDark: '#5C2C1D', stone: '#757880', stoneCap: '#8E8B82', iron: '#323740', brass: '#DFAC52', moss: '#6A8E3D', glow: '#FFB347' },
        weathered_oak: { woodMain: '#8A7B6A', woodDark: '#584E43', stone: '#727A84', stoneCap: '#8D959E', iron: '#3E454E', brass: '#C49A52', moss: '#497F42', glow: '#FFD07A' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        deckW: 2.48,
        deckHalfW: 1.24,
        abutD: 0.68,
        abutBaseH: 0.24,
        abutCapH: 0.08,
        abutH: 0.32,
        abutW: 2.84,
        baseDeckY: 0.32,
        archH: archHeight,
        beamW: 0.16,
        beamH: 0.24,
        plankThick: 0.068,
        railH: 0.90,
        postW: 0.14,
        postX: 1.15,
        lanternPostExtraH: 0.56,
        plankCount,
        hasLanternPosts
    });

    const evalDeckY = (z) => {
        const u = clamp(z / L.halfSnap, -1, 1, 0);
        return L.baseDeckY + L.archH * (1 - u * u);
    };
    const evalDeckSlope = (z) => (-2 * L.archH * z) / (L.halfSnap * L.halfSnap);

    const matWoodMain = makeMat('mat_bridge_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_bridge_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneCap = makeMat('mat_bridge_stone_cap', 'stone_mineral', {
        color: pal.stoneCap, roughness: 0.86, metalness: 0.03,
        microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matMoss = makeMat('mat_bridge_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.88, metalness: 0.0
    });
    const matLanternGlow = makeMat('mat_bridge_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_bridge_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3B2818';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#9C7330';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(26, 26, w - 52, h - 52);
        ctx2d.fillStyle = '#F5DEB3';
        ctx2d.font = 'bold 46px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('WILLOW CREEK', w * 0.5, h * 0.38, w - 72);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 28px Georgia, serif';
        ctx2d.fillText('EST. 1894 · FOOTBRIDGE', w * 0.5, h * 0.68, w - 72);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.42, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_wood_main) matByName.mat_bridge_wood_main.color.set(p.woodMain);
        if (matByName.mat_bridge_wood_dark) matByName.mat_bridge_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_stone_cap) matByName.mat_bridge_stone_cap.color.set(p.stoneCap);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_moss) matByName.mat_bridge_moss.color.set(p.moss);
        if (matByName.mat_bridge_lantern_glow) {
            matByName.mat_bridge_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_bridge_lantern_glow, g, 1.55);
        }
    });

    // 1. Stone Abutment Foundations (Flush at z = +-3.000m with flatAxes: ['z'])
    const abutBaseGeo = makeRoundedBox(L.abutW, L.abutBaseH, L.abutD, 0.022, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const abutCapGeo = makeRoundedBox(L.abutW + 0.08, L.abutCapH, L.abutD, 0.016, { segments: 1, smoothness: 2.4, flatAxes: ['z'] });
    const abutSidePanelGeoL = makeRecessedPanel(0.05, 0.16, 0.44, 0.03, 0.032, 0.006, { upAxis: '+x' });
    const abutSidePanelGeoR = makeRecessedPanel(0.05, 0.16, 0.44, 0.03, 0.032, 0.006, { upAxis: '-x' });
    const endSillGeo = makeRoundedBox(L.deckW + 0.04, L.plankThick, 0.16, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const stepMarkerGeo = makeRoundedBox(0.08, 0.022, 0.08, 0.006, 1, 2.5);

    for (const endSgn of [-1, 1]) {
        const endTag = endSgn < 0 ? 'entry' : 'exit';
        const abutZ = endSgn * (L.halfSnap - L.abutD * 0.5);

        const abutBase = markNamedPart(makeMesh(`bridge_abutment_base_${endTag}`, abutBaseGeo, matStone));
        abutBase.position.set(0, L.abutBaseH * 0.5, abutZ);
        animGroup.add(abutBase);

        const abutCap = markNamedPart(makeMesh(`bridge_abutment_cap_${endTag}`, abutCapGeo, matStoneCap));
        abutCap.position.set(0, L.abutBaseH + L.abutCapH * 0.5, abutZ);
        animGroup.add(abutCap);

        const panelL = makeMesh(`abutment_recess_${endTag}_l`, abutSidePanelGeoL, matStoneCap);
        panelL.position.set(L.abutW * 0.5 - 0.008, L.abutBaseH * 0.5, abutZ);
        animGroup.add(panelL);

        const panelR = makeMesh(`abutment_recess_${endTag}_r`, abutSidePanelGeoR, matStoneCap);
        panelR.position.set(-L.abutW * 0.5 + 0.008, L.abutBaseH * 0.5, abutZ);
        animGroup.add(panelR);

        const sillZ = endSgn * (L.halfSnap - 0.08);
        const endSill = markNamedPart(makeMesh(`bridge_end_sill_${endTag}`, endSillGeo, matWoodDark));
        endSill.position.set(0, L.abutH + L.plankThick * 0.5 - 0.008, sillZ);
        animGroup.add(endSill);

        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const marker = makeMesh(`bridge_step_marker_${endTag}_${xTag}`, stepMarkerGeo, matLanternGlow, false);
            marker.position.set(xSgn * (L.deckHalfW + 0.07), L.abutH + 0.011, endSgn * (L.halfSnap - 0.14));
            animGroup.add(marker);
        }
    }
    abutBaseGeo.dispose(); abutCapGeo.dispose(); abutSidePanelGeoL.dispose(); abutSidePanelGeoR.dispose();
    endSillGeo.dispose(); stepMarkerGeo.dispose();

    // 2. Sculpted Arched Timber Stringer Beams (makeBeveledExtrude axis: 'x')
    const archSteps = 16;
    const archPts = [];
    const spanHalfZ = L.halfSnap - 0.06;
    for (let i = 0; i <= archSteps; i++) {
        const z = -spanHalfZ + (i / archSteps) * (spanHalfZ * 2);
        archPts.push([z, evalDeckY(z) - 0.012]);
    }
    for (let i = archSteps; i >= 0; i--) {
        const z = -spanHalfZ + (i / archSteps) * (spanHalfZ * 2);
        const u = z / spanHalfZ;
        const depthAtZ = L.beamH + 0.06 * (u * u);
        archPts.push([z, Math.max(0.10, evalDeckY(z) - depthAtZ)]);
    }
    const outerBeamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.beamW, 0.014, { axis: 'x', bevelSegments: 2 }));
    const centerBeamGeo = makeBeveledExtrude(archPts, L.beamW * 0.85, 0.010, { axis: 'x', bevelSegments: 1 });

    const beamL = markNamedPart(makeMesh('bridge_arch_beam_l', outerBeamGeo, matWoodDark));
    beamL.position.set(L.postX, 0, 0);
    animGroup.add(beamL);

    const beamR = markNamedPart(makeMesh('bridge_arch_beam_r', outerBeamGeo, matWoodDark));
    beamR.position.set(-L.postX, 0, 0);
    animGroup.add(beamR);

    const beamC = markNamedPart(makeMesh('bridge_arch_beam_center', centerBeamGeo, matWoodDark));
    beamC.position.set(0, 0, 0);
    animGroup.add(beamC);
    outerBeamGeo.dispose(); centerBeamGeo.dispose();

    // Transverse under-deck cross-ties & diagonal abutment knee-braces
    const tieGeo = makeRoundedBox(L.postX * 2 + 0.04, 0.09, 0.11, 0.012, 1, 2.5);
    for (const tz of [-1.8, -0.9, 0, 0.9, 1.8]) {
        const tie = makeMesh(`bridge_crosstie_${Math.round((tz + 2) * 10)}`, tieGeo, matWoodDark);
        tie.position.set(0, evalDeckY(tz) - L.beamH * 0.72, tz);
        animGroup.add(tie);
    }
    tieGeo.dispose();

    for (const endSgn of [-1, 1]) {
        const endTag = endSgn < 0 ? 'entry' : 'exit';
        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const bx = xSgn * (L.postX - 0.12);
            const pA = [bx, 0.14, endSgn * (L.halfSnap - L.abutD + 0.06)];
            const pB = [bx, evalDeckY(endSgn * 1.45) - L.beamH * 0.75, endSgn * 1.45];
            makeStrutBetween(`bridge_knee_brace_${endTag}_${xTag}`, pA, pB, [0.048, 0.044], matWoodDark, { embed: 0.03, radialSeg: 6, parent: animGroup });
        }
    }

    // Iron clamp straps anchoring arch beams to stone abutments
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.032, 0.14, 0.08, 0.008, 1, 2.5));
    for (const endSgn of [-1, 1]) {
        for (const xSgn of [-1, 1]) {
            const sz = endSgn * (L.halfSnap - L.abutD - 0.04);
            const strap = makeMesh(`beam_iron_strap_${endSgn > 0 ? 'p' : 'n'}_${xSgn > 0 ? 'l' : 'r'}`, strapGeo, matIron);
            strap.position.set(xSgn * L.postX, evalDeckY(sz) - L.beamH * 0.48, sz);
            animGroup.add(strap);
        }
    }
    strapGeo.dispose();

    // 3. Arched Timber Deck Planks + Carriage Bolts
    const plankSpan = (L.halfSnap - 0.17) * 2;
    const plankPitch = plankSpan / L.plankCount;
    const plankD = Math.max(0.14, plankPitch * 0.84);
    const plankGeo = makeRoundedBox(L.deckW, L.plankThick, plankD, 0.011, 1, 2.5);
    const boltGeo = makeRoundedBox(0.032, 0.014, 0.032, 0.006, 1, 2.4);

    for (let i = 0; i < L.plankCount; i++) {
        const pz = -plankSpan * 0.5 + (i + 0.5) * plankPitch;
        const py = evalDeckY(pz) + L.plankThick * 0.5 - 0.012;
        const slope = evalDeckSlope(pz);
        const plank = makeMesh(`bridge_deck_plank_${i + 1}`, plankGeo, i % 3 === 0 ? matWoodDark : matWoodMain);
        plank.position.set((rand() - 0.5) * 0.016, py, pz);
        plank.rotation.set(-Math.atan(slope), (rand() - 0.5) * 0.014, (rand() - 0.5) * 0.008);
        animGroup.add(plank);

        if (i % 2 === 0) {
            for (const xSgn of [-1, 1]) {
                const bolt = makeMesh(`plank_bolt_${i + 1}_${xSgn > 0 ? 'l' : 'r'}`, boltGeo, matIron, false);
                bolt.position.set(xSgn * (L.postX - 0.14), py + L.plankThick * 0.5 + 0.002, pz);
                bolt.rotation.x = -Math.atan(slope);
                animGroup.add(bolt);
            }
        }
    }
    plankGeo.dispose(); boltGeo.dispose();

    // 4. Timber Balustrade: Posts, Arched Handrails, Mid-Rails, and Offset X-Braces
    const postZs = [-2.64, -1.32, 0, 1.32, 2.64];
    const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.048, 0.055, L.postW + 0.048, 0.012, 1, 2.4));
    const postCollarGeo = makeRoundedBox(L.postW + 0.024, 0.04, L.postW + 0.024, 0.008, 1, 2.4);

    const railPtsTop = [];
    const railPtsMid = [];
    for (let i = 0; i <= 14; i++) {
        const z = -2.72 + (i / 14) * 5.44;
        railPtsTop.push([0, evalDeckY(z) + L.railH, z]);
        railPtsMid.push([0, evalDeckY(z) + L.railH * 0.40, z]);
    }
    const topRailGeo = bakeConvexEdgeHighlight(makeTaperedTube(railPtsTop, 0.062, 20, 6, { profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0] }));
    const midRailGeo = makeTaperedTube(railPtsMid, 0.036, 18, 6, { profile: 'rect', aspect: 0.85, normalHint: [0, 1, 0] });

    // Lantern geometries (reused across 4 corners when hasLanternPosts is true)
    const lanternCapGeo = makeLatheProfile([
        [0, 0.0], [0.145, 0.0], [0.135, 0.022], [0.065, 0.075], [0.024, 0.105], [0.032, 0.125], [0, 0.145]
    ], 8);
    const lanternBaseGeo = makeLatheProfile([
        [0, 0.0], [0.038, 0.018], [0.095, 0.042], [0.105, 0.062], [0, 0.062]
    ], 8);
    const lanternCoreGeo = makeRoundedBox(0.13, 0.18, 0.13, 0.024, 1, 2.5);
    const lanternBarGeo = makeRoundedBox(0.018, 0.19, 0.018, 0.004, 1, 2.4);

    for (const xSgn of [-1, 1]) {
        const xTag = xSgn > 0 ? 'l' : 'r';
        const rx = xSgn * L.postX;

        const topRail = markNamedPart(makeMesh(`bridge_handrail_top_${xTag}`, topRailGeo, matWoodMain));
        topRail.position.set(rx, 0, 0);
        animGroup.add(topRail);

        const midRail = markNamedPart(makeMesh(`bridge_handrail_mid_${xTag}`, midRailGeo, matWoodDark));
        midRail.position.set(rx, 0, 0);
        animGroup.add(midRail);

        for (let idx = 0; idx < postZs.length; idx++) {
            const pz = postZs[idx];
            const isEndPost = idx === 0 || idx === postZs.length - 1;
            const deckY = evalDeckY(pz);
            const postBotY = deckY - L.beamH * 0.55;
            const postTopY = deckY + L.railH + (isEndPost && L.hasLanternPosts ? L.lanternPostExtraH : 0.08);
            const postH = postTopY - postBotY;
            const wPost = isEndPost ? L.postW + 0.02 : L.postW;

            const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(wPost, postH, wPost, 0.016, 1, 2.5));
            const post = markNamedPart(makeMesh(`bridge_post_${xTag}_${idx + 1}`, postGeo, matWoodDark));
            post.position.set(rx, postBotY + postH * 0.5, pz);
            animGroup.add(post);
            postGeo.dispose();

            const collar = makeMesh(`bridge_post_collar_${xTag}_${idx + 1}`, postCollarGeo, matIron);
            collar.position.set(rx, deckY + 0.06, pz);
            animGroup.add(collar);

            const cap = makeMesh(`bridge_post_cap_${xTag}_${idx + 1}`, postCapGeo, isEndPost ? matBrass : matWoodMain);
            cap.position.set(rx, postTopY + 0.024, pz);
            animGroup.add(cap);

            if (isEndPost && L.hasLanternPosts) {
                const inwardX = -xSgn;
                const armY = postTopY - 0.08;
                const hookX = rx + inwardX * 0.24;
                const armPts = [
                    [rx + inwardX * 0.04, armY - 0.04, pz],
                    [rx + inwardX * 0.14, armY + 0.06, pz],
                    [hookX, armY + 0.04, pz],
                    [hookX, armY - 0.04, pz]
                ];
                const armGeo = makeTaperedTube(armPts, [0.022, 0.018, 0.016, 0.014], 12, 6);
                const arm = markNamedPart(makeMesh(`lantern_bracket_${xTag}_${idx + 1}`, armGeo, matIron));
                animGroup.add(arm);
                armGeo.dispose();

                const lanTopY = armY - 0.04;
                const lanCap = makeMesh(`lantern_cap_${xTag}_${idx + 1}`, lanternCapGeo, matBrass);
                lanCap.position.set(hookX, lanTopY - 0.13, pz);
                animGroup.add(lanCap);

                const lanCore = markNamedPart(makeMesh(`lantern_core_${xTag}_${idx + 1}`, lanternCoreGeo, matLanternGlow, false));
                lanCore.position.set(hookX, lanTopY - 0.215, pz);
                animGroup.add(lanCore);

                const lanBase = makeMesh(`lantern_base_${xTag}_${idx + 1}`, lanternBaseGeo, matBrass);
                lanBase.position.set(hookX, lanTopY - 0.355, pz);
                animGroup.add(lanBase);

                for (const cx of [-0.062, 0.062]) {
                    for (const cz of [-0.062, 0.062]) {
                        const bar = makeMesh(`lantern_cage_${xTag}_${idx + 1}_${cx > 0 ? 'p' : 'n'}_${cz > 0 ? 'p' : 'n'}`, lanternBarGeo, matIron, false);
                        bar.position.set(hookX + cx, lanTopY - 0.215, pz + cz);
                        animGroup.add(bar);
                    }
                }
            }
        }

        // X-brace balustrade panels between adjacent posts (offset +-0.012m in X to avoid coplanar overlap)
        for (let b = 0; b < postZs.length - 1; b++) {
            const z0 = postZs[b] + 0.06;
            const z1 = postZs[b + 1] - 0.06;
            const y0Bot = evalDeckY(z0) + 0.10;
            const y1Bot = evalDeckY(z1) + 0.10;
            const y0Top = evalDeckY(z0) + L.railH - 0.06;
            const y1Top = evalDeckY(z1) + L.railH - 0.06;

            makeStrutBetween(`bridge_xbrace_a_${xTag}_${b + 1}`, [rx + 0.010, y0Bot, z0], [rx + 0.010, y1Top, z1], [0.026, 0.026], matWoodMain, { embed: 0.025, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`bridge_xbrace_b_${xTag}_${b + 1}`, [rx - 0.010, y0Top, z0], [rx - 0.010, y1Bot, z1], [0.026, 0.026], matWoodMain, { embed: 0.025, radialSeg: 6, parent: animGroup });
        }
    }
    postCapGeo.dispose(); postCollarGeo.dispose(); topRailGeo.dispose(); midRailGeo.dispose();
    lanternCapGeo.dispose(); lanternBaseGeo.dispose(); lanternCoreGeo.dispose(); lanternBarGeo.dispose();

    // 5. Mid-Span Dedication Plaque (Mounted on +X outer face with Canvas Decal)
    const plaqueBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045, 0.22, 0.48, 0.008, 1, 2.4));
    const plaqueBoard = markNamedPart(makeMesh('bridge_dedication_plaque', plaqueBoardGeo, matBrass));
    plaqueBoard.position.set(L.postX + L.beamW * 0.5 + 0.014, evalDeckY(0) - L.beamH * 0.44, 0);
    animGroup.add(plaqueBoard);
    mountSurfaceDecal('bridge_plaque_text', plaqueBoard, plaqueDecalMat, [0.42, 0.18], { face: '+x', surfaceOffset: 0.0045 });
    plaqueBoardGeo.dispose();

    // 6. Organic Park Moss Tufts tucked at stone abutment corners (strictly inside z in [-2.94, +2.94])
    const mossSpots = [
        [L.abutW * 0.5 - 0.10, L.abutH + 0.03, -2.55, 0.16, 0.07, 0.18],
        [-L.abutW * 0.5 + 0.12, L.abutH + 0.025, 2.60, 0.14, 0.06, 0.16],
        [L.abutW * 0.5 - 0.08, 0.07, 2.48, 0.15, 0.08, 0.15]
    ];
    for (let m = 0; m < mossSpots.length; m++) {
        const [mx, my, mz, sx, sy, sz] = mossSpots[m];
        const mossGeo = makeSmoothBlob(1.0, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 41 + m * 17 });
        const mossMesh = makeMesh(`bridge_moss_tuft_${m + 1}`, mossGeo, matMoss);
        mossMesh.position.set(mx, my, mz);
        animGroup.add(mossMesh);
        mossGeo.dispose();
    }

    // 7. Standard Modular Ports & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.baseDeckY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.baseDeckY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    const midDeckY = L.baseDeckY + L.archH * 0.5;
    addCollider({ name: 'col_bridge_deck', type: 'box', parentNode: animGroup, center: [0, midDeckY * 0.5, 0], halfExtents: [L.deckHalfW + 0.12, midDeckY * 0.5 + 0.08, L.halfSnap], layer: 'terrain' });
    addCollider({ name: 'col_bridge_rail_l', type: 'box', parentNode: animGroup, center: [L.postX, midDeckY + L.railH * 0.5, 0], halfExtents: [0.12, L.railH * 0.55, L.halfSnap - 0.25], layer: 'architecture' });
    addCollider({ name: 'col_bridge_rail_r', type: 'box', parentNode: animGroup, center: [-L.postX, midDeckY + L.railH * 0.5, 0], halfExtents: [0.12, L.railH * 0.55, L.halfSnap - 0.25], layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}