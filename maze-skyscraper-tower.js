// Asset: maze_skyscraper_tower | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental 16D_world_landmark skyscraper with interlocking 3D maze facades, cantilevered skybridge & rooftop labyrinth.

export const meta = {
    id: 'maze_skyscraper_tower',
    name: 'Maze Skyscraper Tower',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'observation_deck'],
    sceneTags: ['landmark', 'skyscraper', 'tower', 'maze', 'labyrinth', 'city', 'architecture', 'modern'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_gold', options: ['obsidian_gold', 'limestone_teal', 'titanium_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.12, step: 0.02 },
        tierSegments: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.08, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Obsidian Labyrinth Tower', values: { colorway: 'obsidian_gold', accentColor: '', spireRatio: 1.0, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Civic Maze', values: { colorway: 'limestone_teal', accentColor: '', spireRatio: 0.9, tierSegments: 3, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Citadel Spire', values: { colorway: 'obsidian_gold', accentColor: '', spireRatio: 1.12, tierSegments: 5, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Neon Labyrinth Night', values: { colorway: 'titanium_amber', accentColor: '#00E5FF', spireRatio: 1.04, tierSegments: 4, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Limestone', values: { colorway: 'limestone_teal', accentColor: '#FF9E2C', spireRatio: 1.08, tierSegments: 5, hasFloodlights: false, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['city_asphalt_avenue', 'metro_skybridge_span', 'urban_plaza_monument', 'cyber_transit_hub'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeFaceted, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_gold', 'limestone_teal', 'titanium_amber'], 'obsidian_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.12, 1.0);
    const tierSegments = clampInt(options.tierSegments, 3, 5, 4);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.92, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_gold: { primary: '#2F3642', stone: '#495260', trim: '#D4A24C', dark: '#1E232B', glass: '#7BC8E8', glow: '#FF9E2C' },
        limestone_teal: { primary: '#DDD4C4', stone: '#B9AE9A', trim: '#3A7D8C', dark: '#474E59', glass: '#8FD3F4', glow: '#00E5FF' },
        titanium_amber: { primary: '#8A96A6', stone: '#5F6978', trim: '#C8D3DF', dark: '#2A303A', glass: '#6FB4D6', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireRatio,
        tierSegments,
        smooth: roleProfile.smoothness || 2.45,
        stepW: 12.4 * S,
        stepH: 0.42 * S,
        plinthW: 11.2 * S,
        plinthH: 1.18 * S,
        podiumW: 9.0 * S,
        podiumD: 9.0 * S,
        podiumH: 3.6 * S,
        tier1W: 7.4 * S,
        tier1H: 7.6 * S * spireRatio,
        tier2W: 5.8 * S,
        tier2H: 6.4 * S * spireRatio,
        tier3W: 4.4 * S,
        tier3H: 4.6 * S * spireRatio,
        lanternW: 2.3 * S,
        lanternH: 2.2 * S * spireRatio,
        capH: 2.6 * S * spireRatio,
        bridgeLen: 2.6 * S,
        bridgeH: 1.75 * S,
        bridgeD: 2.8 * S,
        rBeacon: 0.30 * S,
        rMastBase: 0.14 * S
    });

    const matPrimary = makeMat('mat_mz_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.52, metalness: 0.14,
        microTexture: true, microKind: 'panel_lines'
    });
    const matStone = makeMat('mat_mz_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_mz_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_mz_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.72, metalness: 0.08
    });
    const matGlass = makeMat('mat_mz_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.22,
        transparent: true, opacity: 0.72, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_mz_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mz_primary) matByName.mat_mz_primary.color.set(p.primary);
        if (matByName.mat_mz_stone) matByName.mat_mz_stone.color.set(p.stone);
        if (matByName.mat_mz_trim) matByName.mat_mz_trim.color.set(p.trim);
        if (matByName.mat_mz_dark) matByName.mat_mz_dark.color.set(p.dark);
        if (matByName.mat_mz_glass) matByName.mat_mz_glass.color.set(p.glass);
        if (matByName.mat_mz_glow) {
            matByName.mat_mz_glow.color.set(g);
            setDayEmissive(matByName.mat_mz_glow, g, 0.30);
            setNightEmissive(matByName.mat_mz_glow, g, 1.60);
        }
    });

    const baseStep = markNamedPart(makeMesh('maze_base_step', makeRoundedBox(L.stepW, L.stepH, L.stepW, 0.08 * S, 1, L.smooth), matStone));
    baseStep.position.set(0, L.stepH * 0.5, 0);
    animGroup.add(baseStep);

    const plinth = markNamedPart(makeMesh('maze_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.14 * S, 2, L.smooth), matDark));
    plinth.position.set(0, L.stepH + L.plinthH * 0.5 - 0.04 * S, 0);
    animGroup.add(plinth);
    const plinthTopY = L.stepH + L.plinthH - 0.04 * S;

    const podium = markNamedPart(makeMesh('maze_podium_core', bakeConvexEdgeHighlight(makeRoundedBox(L.podiumW, L.podiumH, L.podiumD, 0.16 * S, 2, L.smooth)), matStone));
    podium.position.set(0, plinthTopY + L.podiumH * 0.5 - 0.04 * S, 0);
    animGroup.add(podium);
    const podiumTopY = plinthTopY + L.podiumH - 0.04 * S;

    const podiumCornice = markNamedPart(makeMesh('maze_podium_cornice', makeRoundedBox(L.podiumW + 0.42 * S, 0.36 * S, L.podiumD + 0.42 * S, 0.08 * S, 1, L.smooth), matTrim));
    podiumCornice.position.set(0, podiumTopY - 0.12 * S, 0);
    animGroup.add(podiumCornice);

    const entryPortal = markNamedPart(makeMesh('maze_entry_vestibule', makeRecessedPanel(3.2 * S, 2.35 * S, 0.72 * S, 0.32 * S, 0.52 * S, 0.06 * S), matDark));
    entryPortal.position.set(0, plinthTopY + 1.15 * S, L.podiumD * 0.5 + 0.06 * S);
    animGroup.add(entryPortal);

    const entryCanopy = markNamedPart(makeMesh('maze_entry_canopy', makeRoundedBox(3.8 * S, 0.24 * S, 1.25 * S, 0.06 * S, 1, L.smooth), matTrim));
    entryCanopy.position.set(0, plinthTopY + 2.42 * S, L.podiumD * 0.5 + 0.56 * S);
    animGroup.add(entryCanopy);

    const entryBeaconStrip = makeMesh('maze_entry_marquee_glow', makeRoundedBox(2.9 * S, 0.10 * S, 0.10 * S, 0.03 * S, 1, L.smooth), matGlow, false);
    entryBeaconStrip.position.set(0, plinthTopY + 2.42 * S, L.podiumD * 0.5 + 1.18 * S);
    animGroup.add(entryBeaconStrip);

    const matPlaque = makeCanvasDecal('mat_mz_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(40, 44); ctx2d.lineTo(106, 44); ctx2d.lineTo(106, 114);
        ctx2d.lineTo(62, 114); ctx2d.lineTo(62, 72); ctx2d.lineTo(86, 72);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2ECE1';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LABYRINTH', 132, h * 0.40, w - 160);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('SECTOR 01 · TOWER', 132, h * 0.72, w - 160);
    }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.20 });
    mountSurfaceDecal('maze_tower_plaque', podium, matPlaque, [3.1 * S, 0.82 * S], {
        face: '+z', offsetUV: [0, 1.18 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    const pilGeo = makeRoundedBox(0.68 * S, L.podiumH - 0.16 * S, 0.68 * S, 0.08 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`maze_podium_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matDark);
            pil.position.set(sx * (L.podiumW * 0.46), plinthTopY + L.podiumH * 0.5 - 0.04 * S, sz * (L.podiumD * 0.46));
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    const tier1BaseY = podiumTopY - 0.04 * S;
    const tier1 = markNamedPart(makeMesh('maze_shaft_tier1', bakeConvexEdgeHighlight(makeRoundedBox(L.tier1W, L.tier1H, L.tier1W, 0.14 * S, 2, L.smooth)), matPrimary));
    tier1.position.set(0, tier1BaseY + L.tier1H * 0.5, 0);
    animGroup.add(tier1);
    const tier1TopY = tier1BaseY + L.tier1H;

    const tier1Deck = markNamedPart(makeMesh('maze_tier1_cornice', makeRoundedBox(L.tier1W + 0.36 * S, 0.32 * S, L.tier1W + 0.36 * S, 0.07 * S, 1, L.smooth), matTrim));
    tier1Deck.position.set(0, tier1TopY - 0.10 * S, 0);
    animGroup.add(tier1Deck);

    const tier2BaseY = tier1TopY - 0.04 * S;
    const tier2 = markNamedPart(makeMesh('maze_shaft_tier2', bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2W, 0.13 * S, 2, L.smooth)), matPrimary));
    tier2.position.set(0, tier2BaseY + L.tier2H * 0.5, 0);
    animGroup.add(tier2);
    const tier2TopY = tier2BaseY + L.tier2H;

    const tier2Deck = markNamedPart(makeMesh('maze_tier2_cornice', makeRoundedBox(L.tier2W + 0.34 * S, 0.30 * S, L.tier2W + 0.34 * S, 0.07 * S, 1, L.smooth), matTrim));
    tier2Deck.position.set(0, tier2TopY - 0.10 * S, 0);
    animGroup.add(tier2Deck);

    const tier3BaseY = tier2TopY - 0.04 * S;
    const tier3 = markNamedPart(makeMesh('maze_shaft_tier3', bakeConvexEdgeHighlight(makeRoundedBox(L.tier3W, L.tier3H, L.tier3W, 0.12 * S, 2, L.smooth)), matPrimary));
    tier3.position.set(0, tier3BaseY + L.tier3H * 0.5, 0);
    animGroup.add(tier3);
    const tier3TopY = tier3BaseY + L.tier3H;

    const tier3Deck = markNamedPart(makeMesh('maze_tier3_cornice', makeRoundedBox(L.tier3W + 0.32 * S, 0.28 * S, L.tier3W + 0.32 * S, 0.07 * S, 1, L.smooth), matTrim));
    tier3Deck.position.set(0, tier3TopY - 0.08 * S, 0);
    animGroup.add(tier3Deck);

    const tiers = [
        { tag: 't1', w: L.tier1W, h: L.tier1H, baseY: tier1BaseY, rows: L.tierSegments },
        { tag: 't2', w: L.tier2W, h: L.tier2H, baseY: tier2BaseY, rows: Math.max(3, L.tierSegments - 1) },
        { tag: 't3', w: L.tier3W, h: L.tier3H, baseY: tier3BaseY, rows: 3 }
    ];

    for (const tier of tiers) {
        const halfW = tier.w * 0.5;
        const spanW = tier.w * 0.80;
        const glassH = tier.h * 0.86;
        const glassGeo = makeRoundedBox(spanW, glassH, 0.08 * S, 0.02 * S, 1, L.smooth);
        const cornerGeo = makeRoundedBox(0.42 * S, tier.h * 0.94, 0.42 * S, 0.06 * S, 1, L.smooth);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const fin = makeMesh(`maze_${tier.tag}_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matDark);
                fin.position.set(sx * (halfW - 0.06 * S), tier.baseY + tier.h * 0.5, sz * (halfW - 0.06 * S));
                animGroup.add(fin);
            }
        }
        cornerGeo.dispose();

        const faces = [
            { tag: 'f', rotY: 0 },
            { tag: 'b', rotY: Math.PI },
            { tag: 'l', rotY: Math.PI * 0.5 },
            { tag: 'r', rotY: -Math.PI * 0.5 }
        ];

        for (const face of faces) {
            const cosY = Math.round(Math.cos(face.rotY));
            const sinY = Math.round(Math.sin(face.rotY));

            const glassMesh = makeMesh(`maze_${tier.tag}_glass_${face.tag}`, glassGeo, matGlass, false);
            glassMesh.position.set(sinY * (halfW + 0.04 * S), tier.baseY + tier.h * 0.5, cosY * (halfW + 0.04 * S));
            glassMesh.rotation.y = face.rotY;
            animGroup.add(glassMesh);

            const rowStep = (tier.h * 0.82) / tier.rows;
            const horizGeo = makeRoundedBox(spanW * 0.68, 0.22 * S, 0.18 * S, 0.04 * S, 1, L.smooth);
            const vertGeo = makeRoundedBox(0.22 * S, rowStep * 0.92, 0.24 * S, 0.04 * S, 1, L.smooth);

            for (let ri = 0; ri < tier.rows; ri++) {
                const ry = tier.baseY + tier.h * 0.12 + ri * rowStep;
                const shiftSign = (ri + (face.tag === 'l' || face.tag === 'b' ? 1 : 0)) % 2 === 0 ? 1 : -1;
                const uShift = shiftSign * spanW * 0.16;

                const hBar = makeMesh(`maze_${tier.tag}_hbar_${face.tag}_${ri + 1}`, horizGeo, matStone);
                hBar.position.set(
                    sinY * (halfW + 0.12 * S) + cosY * uShift,
                    ry,
                    cosY * (halfW + 0.12 * S) - sinY * uShift
                );
                hBar.rotation.y = face.rotY;
                animGroup.add(hBar);

                if (ri < tier.rows - 1) {
                    const vShift = -shiftSign * spanW * 0.24;
                    const vBar = makeMesh(`maze_${tier.tag}_vbar_${face.tag}_${ri + 1}`, vertGeo, matDark);
                    vBar.position.set(
                        sinY * (halfW + 0.16 * S) + cosY * vShift,
                        ry + rowStep * 0.5,
                        cosY * (halfW + 0.16 * S) - sinY * vShift
                    );
                    vBar.rotation.y = face.rotY;
                    animGroup.add(vBar);
                }
            }
            horizGeo.dispose();
            vertGeo.dispose();
        }
        glassGeo.dispose();

        const glowSlitGeo = makeRoundedBox(tier.w * 0.42, 0.14 * S, 0.12 * S, 0.03 * S, 1, L.smooth);
        for (const sz of [-1, 1]) {
            const slit = makeMesh(`maze_${tier.tag}_signal_${sz > 0 ? 'f' : 'b'}`, glowSlitGeo, matGlow, false);
            slit.position.set(0, tier.baseY + tier.h * 0.54, sz * (halfW + 0.18 * S));
            animGroup.add(slit);
        }
        glowSlitGeo.dispose();
    }

    const bridgeY = tier2BaseY + L.tier2H * 0.36;
    const bridgeX = L.tier2W * 0.5 + L.bridgeLen * 0.5 - 0.18 * S;
    const skybridge = markNamedPart(makeMesh('maze_skybridge_cantilever', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeLen, L.bridgeH, L.bridgeD, 0.10 * S, 2, L.smooth)), matStone));
    skybridge.position.set(bridgeX, bridgeY, 0);
    animGroup.add(skybridge);

    const bridgeWindow = markNamedPart(makeMesh('maze_skybridge_window', makeRecessedPanel(0.42 * S, L.bridgeH * 0.62, L.bridgeD * 0.72, 0.18 * S, 0.26 * S, 0.04 * S, { upAxis: '+x' }), matDark));
    bridgeWindow.position.set(bridgeX + L.bridgeLen * 0.5 - 0.06 * S, bridgeY, 0);
    animGroup.add(bridgeWindow);

    const bridgeGlass = makeMesh('maze_skybridge_glass', makeRoundedBox(0.08 * S, L.bridgeH * 0.46, L.bridgeD * 0.56, 0.02 * S, 1, L.smooth), matGlass, false);
    bridgeGlass.position.set(bridgeX + L.bridgeLen * 0.5 - 0.04 * S, bridgeY, 0);
    animGroup.add(bridgeGlass);

    const bridgeGlow = makeMesh('maze_skybridge_trim_glow', makeRoundedBox(L.bridgeLen * 0.88, 0.10 * S, L.bridgeD + 0.16 * S, 0.03 * S, 1, L.smooth), matGlow, false);
    bridgeGlow.position.set(bridgeX, bridgeY - L.bridgeH * 0.44, 0);
    animGroup.add(bridgeGlow);

    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `maze_skybridge_strut_${sz > 0 ? 'f' : 'b'}`,
            [L.tier2W * 0.48, bridgeY - L.bridgeH * 1.45, sz * (L.bridgeD * 0.34)],
            [bridgeX + L.bridgeLen * 0.30, bridgeY - L.bridgeH * 0.42, sz * (L.bridgeD * 0.34)],
            [0.14 * S, 0.12 * S],
            matTrim,
            { embed: 0.12 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const roofWallH = 0.78 * S;
    const roofWallT = 0.24 * S;
    const roofR = L.tier3W * 0.44;
    const roofWallGeo = makeRoundedBox(L.tier3W * 0.88, roofWallH, roofWallT, 0.04 * S, 1, L.smooth);
    for (const [tag, px, pz, ry] of [
        ['f', 0, roofR, 0],
        ['b', 0, -roofR, 0],
        ['l', roofR, 0, Math.PI * 0.5],
        ['r', -roofR, 0, Math.PI * 0.5]
    ]) {
        const parapet = makeMesh(`maze_roof_parapet_${tag}`, roofWallGeo, matStone);
        parapet.position.set(px, tier3TopY + roofWallH * 0.5 - 0.04 * S, pz);
        parapet.rotation.y = ry;
        animGroup.add(parapet);
    }
    roofWallGeo.dispose();

    const innerMazeGeo = makeRoundedBox(L.tier3W * 0.52, roofWallH * 0.76, 0.18 * S, 0.03 * S, 1, L.smooth);
    for (const [idx, px, pz, ry] of [
        [1, 0.36 * S, 0.92 * S, 0],
        [2, -0.36 * S, -0.92 * S, 0],
        [3, 0.92 * S, -0.36 * S, Math.PI * 0.5],
        [4, -0.92 * S, 0.36 * S, Math.PI * 0.5]
    ]) {
        const mw = makeMesh(`maze_roof_labyrinth_wall_${idx}`, innerMazeGeo, matTrim);
        mw.position.set(px, tier3TopY + roofWallH * 0.38 - 0.04 * S, pz);
        mw.rotation.y = ry;
        animGroup.add(mw);
    }
    innerMazeGeo.dispose();

    const lantern = markNamedPart(makeMesh('maze_crown_lantern', bakeConvexEdgeHighlight(makeRoundedBox(L.lanternW, L.lanternH, L.lanternW, 0.10 * S, 2, L.smooth, 0.84)), matDark));
    lantern.position.set(0, tier3TopY + L.lanternH * 0.5 - 0.04 * S, 0);
    animGroup.add(lantern);
    const lanternTopY = tier3TopY + L.lanternH - 0.04 * S;

    const lanternRibbon = wrapRibbonOnSurface(
        (y, t) => (L.lanternW * 0.54) * (1 - 0.16 * t) + 0.06 * S,
        tier3TopY + 0.25 * S,
        lanternTopY - 0.20 * S,
        { turns: 1.25, samples: 24, thickness: 0.10 * S, width: 0.22 * S, embed: 0.02 * S }
    );
    animGroup.add(markNamedPart(makeMesh('maze_crown_helix_trim', lanternRibbon, matTrim)));
    lanternRibbon.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.lanternW * 0.52, L.capH, 4)));
    capGeo.rotateY(Math.PI * 0.25);
    const spireCap = markNamedPart(makeMesh('maze_spire_pyramid', capGeo, matTrim));
    spireCap.position.set(0, lanternTopY + L.capH * 0.5 - 0.06 * S, 0);
    animGroup.add(spireCap);
    capGeo.dispose();

    const spireTipY = lanternTopY + L.capH - 0.06 * S;
    const beacon = markNamedPart(makeMesh('maze_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    beacon.position.set(0, spireTipY + L.rBeacon * 0.85, 0);
    animGroup.add(beacon);

    makeStrutBetween(
        'maze_offset_comm_mast',
        [-L.tier3W * 0.34, tier3TopY - 0.06 * S, -L.tier3W * 0.22],
        [-L.tier3W * 0.34, tier3TopY + 3.1 * S * spireRatio, -L.tier3W * 0.22],
        [L.rMastBase, L.rMastBase * 0.35],
        matTrim,
        { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
    );
    const mastTip = makeMesh('maze_comm_mast_beacon', new THREE.SphereGeometry(0.14 * S, 8, 6), matGlow, false);
    mastTip.position.set(-L.tier3W * 0.34, tier3TopY + 3.1 * S * spireRatio + 0.10 * S, -L.tier3W * 0.22);
    animGroup.add(mastTip);

    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.58 * S, 0.92 * S, 0.58 * S, 0.08 * S, 1, L.smooth);
        const lensGeo = new THREE.SphereGeometry(0.22 * S, 8, 6);
        for (const [idx, fx, fz] of [[1, -0.82, 0.82], [2, 0.82, 0.82], [3, -0.82, -0.82], [4, 0.82, -0.82]]) {
            const post = makeMesh(`maze_floodlight_${idx}`, lampGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.05 * S });
            animGroup.add(post);
            const lens = makeMesh(`maze_flood_lens_${idx}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.52 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, plinthTopY, L.podiumD * 0.5 + 0.72 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, spireTipY + L.rBeacon * 1.9, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('wall_mount', animGroup, [bridgeX + L.bridgeLen * 0.5 + 0.08 * S, bridgeY, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([baseStep, plinth, podium], { name: 'col_maze_podium', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([tier1, tier2, tier3, lantern, spireCap], { name: 'col_maze_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(skybridge, { name: 'col_maze_skybridge', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}