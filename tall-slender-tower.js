// Asset: tall_slender_tower | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 16D_world_landmark slender skyline observation tower with stepped podium,
// flying buttresses, tapered shaft, cantilevered glass sky-deck, asymmetric comm mast, and spire beacon.

export const meta = {
    id: 'tall_slender_tower',
    name: 'Tall Slender Skyline Tower',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 5.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'observation_deck'],
    sceneTags: ['tower', 'slender', 'skyline', 'landmark', 'observation', 'spire', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_brass', options: ['ivory_brass', 'obsidian_cyan', 'alabaster_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        tierSegments: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ivory Brass Skyline', values: { colorway: 'ivory_brass', accentColor: '', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Civic Spire', values: { colorway: 'alabaster_cobalt', accentColor: '', spireRatio: 0.85, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Metro Tower', values: { colorway: 'ivory_brass', accentColor: '', spireRatio: 1.15, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Beacon Tower', values: { colorway: 'obsidian_cyan', accentColor: '#00E5FF', spireRatio: 1.05, tierSegments: 3, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Obsidian', values: { colorway: 'obsidian_cyan', accentColor: '#FF9E2C', spireRatio: 1.1, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['skyline_plaza_fountain', 'city_metro_overpass', 'civic_observatory_dome', 'metropolitan_suspension_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_brass', 'obsidian_cyan', 'alabaster_cobalt'], 'ivory_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.85, 1.15, 1.0);
    const tierSegments = clampInt(options.tierSegments, 2, 4, 3);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        ivory_brass: { stone: '#EAE4D8', dark: '#464D58', trim: '#D4A24C', steel: '#B8C4D0', glass: '#8FD3F4', glow: '#FF9E2C' },
        obsidian_cyan: { stone: '#323A48', dark: '#1E232C', trim: '#B8C4D0', steel: '#6E7B8C', glass: '#68C5E8', glow: '#00E5FF' },
        alabaster_cobalt: { stone: '#E4E9F0', dark: '#39465E', trim: '#2F6FD6', steel: '#C2CDD9', glass: '#9ADBF8', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tierSegments,
        baseStepW: 9.6 * S,
        baseStepH: 0.42 * S,
        plinthW: 8.4 * S,
        plinthH: 1.28 * S,
        podiumW: 5.5 * S,
        podiumH: 2.55 * S,
        shaftH: 18.4 * S * spireRatio,
        rShaftBot: 1.66 * S,
        rShaftTop: 0.86 * S,
        rDeckOuter: 2.68 * S,
        deckUnderH: 1.15 * S,
        deckGlassH: 1.65 * S,
        deckRoofH: 0.42 * S,
        crownH: 2.45 * S * spireRatio,
        needleH: 4.15 * S * spireRatio,
        rBeacon: 0.28 * S
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02 });
    const matDark = makeMat('mat_tower_dark', 'stone_mineral', { color: pal.dark, roughness: 0.88, metalness: 0.04 });
    const matTrim = makeMat('mat_tower_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_tower_steel', 'metal_hardware', { color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88 });
    const matGlass = makeMat('mat_tower_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.78, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.35 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06, nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });
    const matGlow = makeMat('mat_tower_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_dark) matByName.mat_tower_dark.color.set(p.dark);
        if (matByName.mat_tower_trim) matByName.mat_tower_trim.color.set(p.trim);
        if (matByName.mat_tower_steel) matByName.mat_tower_steel.color.set(p.steel);
        if (matByName.mat_tower_glass) {
            matByName.mat_tower_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_tower_glass, g, 0.06);
            setNightEmissive(matByName.mat_tower_glass, g, 0.35);
        }
        if (matByName.mat_tower_beacon) {
            matByName.mat_tower_beacon.color.set(g);
            setDayEmissive(matByName.mat_tower_beacon, g, 0.35);
            setNightEmissive(matByName.mat_tower_beacon, g, 1.65);
        }
    });

    const evalShaftRadius = (t) => {
        const clampedT = Math.max(0, Math.min(1, t));
        const entasis = Math.sin(clampedT * Math.PI) * 0.10 * S;
        return L.rShaftBot + (L.rShaftTop - L.rShaftBot) * Math.pow(clampedT, 0.88) + entasis;
    };

    const baseStep = makeMesh('tower_base_step', makeRoundedBox(L.baseStepW, L.baseStepH, L.baseStepW, 0.10 * S, 1, 2.45), matStone);
    baseStep.position.set(0, L.baseStepH * 0.5, 0);
    animGroup.add(baseStep);

    const plinth = markNamedPart(makeMesh('tower_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.16 * S, 2, 2.45), matDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const podiumY = L.plinthH - 0.03 * S;
    const podium = markNamedPart(makeMesh('tower_podium_core', bakeConvexEdgeHighlight(makeRoundedBox(L.podiumW, L.podiumH, L.podiumW, 0.18 * S, 2, 2.5, 0.88)), matStone));
    podium.position.set(0, podiumY + L.podiumH * 0.5, 0);
    animGroup.add(podium);

    const podiumTopY = podiumY + L.podiumH;
    const podiumCornice = markNamedPart(makeMesh('tower_podium_cornice', makeRoundedBox(L.podiumW * 0.96 + 0.32 * S, 0.32 * S, L.podiumW * 0.96 + 0.32 * S, 0.08 * S, 1, 2.45), matTrim));
    podiumCornice.position.set(0, podiumTopY - 0.12 * S, 0);
    animGroup.add(podiumCornice);

    const entryPortal = markNamedPart(makeMesh('tower_entry_vestibule', makeRecessedPanel(2.15 * S, 1.85 * S, 0.62 * S, 0.24 * S, 0.44 * S, 0.05 * S), matDark));
    entryPortal.position.set(0, L.plinthH + 0.92 * S, L.podiumW * 0.5 + 0.04 * S);
    animGroup.add(entryPortal);

    const entryCanopy = makeMesh('tower_entry_canopy', makeRoundedBox(2.65 * S, 0.18 * S, 1.15 * S, 0.04 * S, 1, 2.4), matSteel);
    entryCanopy.position.set(0, L.plinthH + 1.94 * S, L.podiumW * 0.5 + 0.48 * S);
    animGroup.add(entryCanopy);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`tower_canopy_tie_${sx > 0 ? 'l' : 'r'}`, [sx * 1.05 * S, L.plinthH + 1.98 * S, L.podiumW * 0.5 + 0.88 * S], [sx * 1.05 * S, podiumTopY - 0.22 * S, L.podiumW * 0.44], 0.045 * S, matTrim, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
    }

    const matPlaque = makeCanvasDecal('mat_tower_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(52, h * 0.24, w - 104, 14);
        ctx2d.fillStyle = '#F2F5FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SKYLINE SPIRE', w * 0.5, h * 0.64, w - 96);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('tower_plaque_sign', podium, matPlaque, [2.25 * S, 0.56 * S], { face: '+z', offsetUV: [0, 0.92 * S], surfaceOffset: 0.022 * S, parent: animGroup });

    const bollardGeo = makeRoundedBox(0.38 * S, 0.88 * S, 0.38 * S, 0.06 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bol = makeMesh(`tower_plinth_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matTrim);
            bol.position.set(sx * (L.plinthW * 0.43), L.plinthH + 0.40 * S, sz * (L.plinthW * 0.43));
            animGroup.add(bol);
        }
    }
    bollardGeo.dispose();

    const shaftBaseY = podiumTopY - 0.06 * S;
    const shaftPairs = [[0, 0]];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        shaftPairs.push([evalShaftRadius(t), L.shaftH * t]);
    }
    shaftPairs.push([0, L.shaftH]);
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile(shaftPairs, 16, null, 28));
    const shaft = markNamedPart(makeMesh('tower_main_shaft', shaftGeo, matStone));
    shaft.position.set(0, shaftBaseY, 0);
    animGroup.add(shaft);
    shaftGeo.dispose();

    const buttressTopY = shaftBaseY + L.shaftH * 0.24;
    const rButtressTop = evalShaftRadius(0.24) - 0.12 * S;
    for (const [bi, ang] of [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75].entries()) {
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        makeStrutBetween(
            `tower_buttress_${bi + 1}`,
            [cx * (L.podiumW * 0.46), podiumTopY - 0.16 * S, cz * (L.podiumW * 0.46)],
            [cx * rButtressTop, buttressTopY, cz * rButtressTop],
            [0.26 * S, 0.18 * S],
            matSteel,
            { embed: 0.10 * S, radialSeg: 8, parent: animGroup }
        );
    }

    for (let fi = 0; fi < 4; fi++) {
        const ang = fi * Math.PI * 0.5;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const finPts = [];
        const finRadii = [];
        for (let k = 0; k <= 6; k++) {
            const t = 0.02 + (k / 6) * 0.94;
            const rSurf = evalShaftRadius(t) + 0.04 * S;
            finPts.push([cx * rSurf, shaftBaseY + L.shaftH * t, cz * rSurf]);
            finRadii.push((0.18 - 0.06 * t) * S);
        }
        const finGeo = makeTaperedTube(finPts, finRadii, 12, 6, { profile: 'd_trim', aspect: 1.35, normalHint: [cx, 0, cz] });
        animGroup.add(makeMesh(`tower_shaft_fin_${fi + 1}`, finGeo, matDark));
        finGeo.dispose();
    }

    const ribbonGeo = wrapRibbonOnSurface((y, t) => evalShaftRadius(0.08 + t * 0.56) + 0.05 * S, shaftBaseY + L.shaftH * 0.08, shaftBaseY + L.shaftH * 0.64, {
        turns: 1.25, samples: 28, thickness: 0.12 * S, width: 0.28 * S, embed: 0.03 * S
    });
    animGroup.add(markNamedPart(makeMesh('tower_helical_ribbon', ribbonGeo, matTrim)));
    ribbonGeo.dispose();

    const slitGeo = makeRoundedBox(0.24 * S, 0.88 * S, 0.14 * S, 0.03 * S, 1, 2.4);
    for (let ti = 1; ti <= L.tierSegments; ti++) {
        const t = (ti / (L.tierSegments + 1)) * 0.66;
        const ry = shaftBaseY + L.shaftH * t;
        const rRing = evalShaftRadius(t) + 0.18 * S;
        const ringGeo = makeLatheProfile([
            [0, -0.14 * S],
            [rRing, -0.14 * S],
            [rRing + 0.08 * S, 0],
            [rRing, 0.14 * S],
            [0, 0.14 * S]
        ], 16);
        const ring = makeMesh(`tower_tier_ring_${ti}`, ringGeo, matTrim);
        ring.position.set(0, ry, 0);
        animGroup.add(ring);
        ringGeo.dispose();

        const slitY = ry + 0.72 * S;
        const rSlit = evalShaftRadius(Math.min(0.68, t + 0.04)) + 0.02 * S;
        for (let si = 0; si < 4; si++) {
            const ang = si * Math.PI * 0.5 + Math.PI * 0.25;
            const slit = makeMesh(`tower_window_slit_${ti}_${si + 1}`, slitGeo, matGlow, false);
            slit.position.set(Math.sin(ang) * rSlit, slitY, Math.cos(ang) * rSlit);
            slit.rotation.y = ang;
            animGroup.add(slit);
        }
    }
    slitGeo.dispose();

    const deckBaseY = shaftBaseY + L.shaftH * 0.72;
    const rShaftAtDeck = evalShaftRadius(0.72);
    const underGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [rShaftAtDeck + 0.05 * S, 0],
        [L.rDeckOuter * 0.76, L.deckUnderH * 0.45],
        [L.rDeckOuter, L.deckUnderH],
        [0, L.deckUnderH]
    ], 16));
    const skyUnder = markNamedPart(makeMesh('tower_skydeck_underbelly', underGeo, matSteel));
    skyUnder.position.set(0, deckBaseY, 0);
    animGroup.add(skyUnder);
    underGeo.dispose();

    const deckGlassY = deckBaseY + L.deckUnderH - 0.02 * S;
    const coreGeo = makeLatheProfile([
        [0, 0],
        [L.rDeckOuter - 0.22 * S, 0],
        [L.rDeckOuter - 0.22 * S, L.deckGlassH],
        [0, L.deckGlassH]
    ], 16);
    const deckCore = makeMesh('tower_skydeck_core', coreGeo, matDark);
    deckCore.position.set(0, deckGlassY, 0);
    animGroup.add(deckCore);
    coreGeo.dispose();

    const glassGeo = makeLatheProfile([
        [0, 0],
        [L.rDeckOuter - 0.04 * S, 0],
        [L.rDeckOuter + 0.10 * S, L.deckGlassH * 0.55],
        [L.rDeckOuter + 0.06 * S, L.deckGlassH],
        [0, L.deckGlassH]
    ], 16);
    const deckGlass = markNamedPart(makeMesh('tower_skydeck_glass', glassGeo, matGlass, false));
    deckGlass.position.set(0, deckGlassY, 0);
    animGroup.add(deckGlass);
    glassGeo.dispose();

    const mullionGeo = makeRoundedBox(0.12 * S, L.deckGlassH + 0.08 * S, 0.18 * S, 0.03 * S, 1, 2.4);
    for (let mi = 0; mi < 8; mi++) {
        const ang = (mi / 8) * Math.PI * 2;
        const mul = makeMesh(`tower_deck_mullion_${mi + 1}`, mullionGeo, matTrim);
        mul.position.set(Math.sin(ang) * (L.rDeckOuter + 0.08 * S), deckGlassY + L.deckGlassH * 0.5, Math.cos(ang) * (L.rDeckOuter + 0.08 * S));
        mul.rotation.y = ang;
        animGroup.add(mul);
    }
    mullionGeo.dispose();

    const deckRoofY = deckGlassY + L.deckGlassH - 0.02 * S;
    const roofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rDeckOuter + 0.22 * S, 0],
        [L.rDeckOuter + 0.16 * S, L.deckRoofH * 0.6],
        [L.rDeckOuter * 0.72, L.deckRoofH],
        [0, L.deckRoofH]
    ], 16));
    const deckRoof = markNamedPart(makeMesh('tower_skydeck_roof', roofGeo, matStone));
    deckRoof.position.set(0, deckRoofY, 0);
    animGroup.add(deckRoof);
    roofGeo.dispose();

    const parapetGeo = makeLatheProfile([
        [0, 0],
        [L.rDeckOuter * 0.76, 0],
        [L.rDeckOuter * 0.76, 0.26 * S],
        [0, 0.26 * S]
    ], 16);
    const parapet = makeMesh('tower_skydeck_parapet', parapetGeo, matTrim);
    parapet.position.set(0, deckRoofY + L.deckRoofH - 0.02 * S, 0);
    animGroup.add(parapet);
    parapetGeo.dispose();

    for (let bi = 0; bi < 4; bi++) {
        const ang = bi * Math.PI * 0.5 + Math.PI * 0.25;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        makeStrutBetween(
            `tower_deck_brace_${bi + 1}`,
            [cx * (evalShaftRadius(0.64) - 0.06 * S), shaftBaseY + L.shaftH * 0.64, cz * (evalShaftRadius(0.64) - 0.06 * S)],
            [cx * (L.rDeckOuter * 0.86), deckBaseY + L.deckUnderH * 0.78, cz * (L.rDeckOuter * 0.86)],
            0.12 * S,
            matTrim,
            { embed: 0.08 * S, radialSeg: 6, parent: animGroup }
        );
    }

    const mastX = L.rDeckOuter * 0.56;
    const mastZ = -L.rDeckOuter * 0.42;
    const mastBaseY = deckRoofY + L.deckRoofH - 0.04 * S;
    const mastH = 3.2 * S;
    makeStrutBetween('tower_side_comm_mast', [mastX, mastBaseY, mastZ], [mastX, mastBaseY + mastH, mastZ], [0.11 * S, 0.055 * S], matSteel, { embed: 0.08 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('tower_comm_brace', [mastX * 0.55, mastBaseY + 0.10 * S, mastZ * 0.55], [mastX, mastBaseY + mastH * 0.48, mastZ], 0.05 * S, matTrim, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
    const dishGeo = makeLatheProfile([[0, 0], [0.46 * S, 0.16 * S], [0.42 * S, 0.20 * S], [0, 0.06 * S]], 12);
    const commDish = markNamedPart(makeMesh('tower_comm_dish', dishGeo, matTrim));
    commDish.position.set(mastX + 0.12 * S, mastBaseY + mastH * 0.72, mastZ);
    commDish.rotation.z = -Math.PI * 0.38;
    animGroup.add(commDish);
    dishGeo.dispose();
    const mastLamp = makeMesh('tower_comm_beacon', new THREE.SphereGeometry(0.11 * S, 8, 6), matGlow, false);
    mastLamp.position.set(mastX, mastBaseY + mastH + 0.08 * S, mastZ);
    animGroup.add(mastLamp);

    const spireBaseY = shaftBaseY + L.shaftH;
    const crownCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftTop + 0.34 * S, 0],
        [L.rShaftTop + 0.26 * S, 0.36 * S],
        [0, 0.36 * S]
    ], 16);
    const crownCollar = markNamedPart(makeMesh('tower_crown_collar', crownCollarGeo, matTrim));
    crownCollar.position.set(0, spireBaseY - 0.16 * S, 0);
    animGroup.add(crownCollar);
    crownCollarGeo.dispose();

    const crownLanternGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftTop * 0.88, 0],
        [L.rShaftTop * 0.62, L.crownH * 0.62],
        [L.rShaftTop * 0.32, L.crownH],
        [0, L.crownH]
    ], 12);
    const crownLantern = markNamedPart(makeMesh('tower_crown_lantern', crownLanternGeo, matGlass, false));
    crownLantern.position.set(0, spireBaseY + 0.14 * S, 0);
    animGroup.add(crownLantern);
    crownLanternGeo.dispose();

    for (let ai = 0; ai < 4; ai++) {
        const ang = ai * Math.PI * 0.5;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const archPts = [
            [cx * (L.rShaftTop + 0.22 * S), spireBaseY + 0.08 * S, cz * (L.rShaftTop + 0.22 * S)],
            [cx * (L.rShaftTop * 0.94), spireBaseY + L.crownH * 0.48, cz * (L.rShaftTop * 0.94)],
            [cx * (L.rShaftTop * 0.34), spireBaseY + L.crownH + 0.12 * S, cz * (L.rShaftTop * 0.34)]
        ];
        const archGeo = makeTaperedTube(archPts, [0.13 * S, 0.10 * S, 0.07 * S], 10, 6);
        animGroup.add(makeMesh(`tower_crown_arch_${ai + 1}`, archGeo, matTrim));
        archGeo.dispose();
    }

    const needleBaseY = spireBaseY + L.crownH;
    const needleGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftTop * 0.34, 0],
        [L.rShaftTop * 0.18, L.needleH * 0.45],
        [0.07 * S, L.needleH],
        [0, L.needleH]
    ], 12);
    const needle = markNamedPart(makeMesh('tower_spire_needle', needleGeo, matSteel));
    needle.position.set(0, needleBaseY - 0.08 * S, 0);
    animGroup.add(needle);
    needleGeo.dispose();

    for (const [di, frac, rDamper] of [[1, 0.28, 0.36 * S], [2, 0.58, 0.24 * S]]) {
        const dGeo = makeLatheProfile([[0, -0.08 * S], [rDamper, -0.08 * S], [rDamper, 0.08 * S], [0, 0.08 * S]], 12);
        const damper = makeMesh(`tower_spire_ring_${di}`, dGeo, matTrim);
        damper.position.set(0, needleBaseY + L.needleH * frac, 0);
        animGroup.add(damper);
        dGeo.dispose();
    }

    const beaconTopY = needleBaseY + L.needleH + L.rBeacon * 0.5;
    const beacon = markNamedPart(makeMesh('tower_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    beacon.position.set(0, beaconTopY, 0);
    animGroup.add(beacon);

    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.50 * S, 0.80 * S, 0.50 * S, 0.07 * S, 1, 2.4);
        const lensGeo = new THREE.SphereGeometry(0.20 * S, 8, 6);
        for (const [fx, fz] of [[-0.80, 0.80], [0.80, 0.80], [-0.80, -0.80], [0.80, -0.80]]) {
            const tag = `${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`;
            const post = makeMesh(`tower_floodlight_${tag}`, lampGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.04 * S });
            animGroup.add(post);
            const lens = makeMesh(`tower_flood_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.48 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.podiumW * 0.5 + 0.55 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, beaconTopY + L.rBeacon + 0.35 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider([baseStep, plinth, podium], { name: 'col_tower_podium', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaft, skyUnder, deckRoof, crownLantern, needle], { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });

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