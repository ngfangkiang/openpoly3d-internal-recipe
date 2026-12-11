// Asset: tiered_wooden_pagoda | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Landmark Monument
// Zero-Dependency Procedural Standalone Asset

export const meta = {
    id: 'tiered_wooden_pagoda',
    name: 'Tiered Wooden Pagoda',
    pack: 'feudal_japan',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['pagoda', 'temple', 'shrine', 'japanese', 'tower', 'wooden', 'feudal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vermilion_shrine', options: ['vermilion_shrine', 'mossy_ebony', 'golden_zen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        tierSegments: { type: 'number', group: 'structure', default: 3, min: 3, max: 5, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vermilion 3-Tier Pagoda', values: { colorway: 'vermilion_shrine', accentColor: '', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Zen Pagoda', values: { colorway: 'golden_zen', accentColor: '', spireRatio: 0.8, tierSegments: 3, hasFloodlights: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Imperial 5-Tier Pagoda', values: { colorway: 'vermilion_shrine', accentColor: '', spireRatio: 1.2, tierSegments: 5, hasFloodlights: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Luminous Lantern Tower', values: { colorway: 'mossy_ebony', accentColor: '#FF9E2C', spireRatio: 1.1, tierSegments: 4, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Grand Ebony Pagoda', values: { colorway: 'mossy_ebony', accentColor: '#FF8A80', spireRatio: 1.3, tierSegments: 4, hasFloodlights: false, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['shrine_stone_lantern', 'golden_vinyl_samurai', 'zen_bridge_stone', 'torii_gate_vermilion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset, placeOnPlinth
    } = K;

    const colorway = pick(options.colorway, ['vermilion_shrine', 'mossy_ebony', 'golden_zen'], 'vermilion_shrine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.8, 1.3, 1.0);
    const tierSegments = clamp(options.tierSegments, 3, 5, 3);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const PALETTES = {
        vermilion_shrine: { primary: '#C83B2B', timber: '#4E241E', roof: '#2D4330', plinth: '#5C5E62', glow: '#FF9E2C' },
        mossy_ebony: { primary: '#3B3C3E', timber: '#1C1D1F', roof: '#1B5E20', plinth: '#424242', glow: '#FFCC00' },
        golden_zen: { primary: '#D4AF37', timber: '#5D4037', roof: '#4E342E', plinth: '#7E7E7E', glow: '#FFAB40' }
    };
    const pal = PALETTES[colorway] || PALETTES.vermilion_shrine;
    const glowHex = resolveHex(accentColor, pal.glow);

    // Layout values - scaled and configured for a 16D monument (total height around 25-30m scaled)
    const L = strictLayout({
        S,
        plinthW: 8.5 * S, plinthH: 0.8 * S, plinthD: 8.5 * S,
        baseTierW: 5.6 * S, baseTierH: 4.8 * S, baseTierD: 5.6 * S,
        roofOverlap: 1.4 * S,
        wallRecess: 0.18 * S,
        spireBaseH: 1.8 * S,
        spireSpindleH: 3.5 * S * spireRatio
    });

    const matPlinth = makeMat('mat_pagoda_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.90, metalness: 0.05 });
    const matWoodPrimary = makeMat('mat_pagoda_vermilion', 'primary_surface', { color: pal.primary, roughness: 0.50, metalness: 0.04 });
    const matWoodTimber = makeMat('mat_pagoda_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03 });
    const matRoof = makeMat('mat_pagoda_roof', 'primary_surface', { color: pal.roof, roughness: 0.60, metalness: 0.08, microKind: 'roof_tiles' });
    const matGold = makeMat('mat_pagoda_gold', 'metal_hardware', { color: '#E5C158', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matGlow = makeMat('mat_pagoda_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vermilion_shrine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pagoda_plinth) matByName.mat_pagoda_plinth.color.set(p.plinth);
        if (matByName.mat_pagoda_vermilion) matByName.mat_pagoda_vermilion.color.set(p.primary);
        if (matByName.mat_pagoda_timber) matByName.mat_pagoda_timber.color.set(p.timber);
        if (matByName.mat_pagoda_roof) matByName.mat_pagoda_roof.color.set(p.roof);
        if (matByName.mat_pagoda_glow) {
            matByName.mat_pagoda_glow.color.set(g);
            setDayEmissive(matByName.mat_pagoda_glow, g, 0.15);
            setNightEmissive(matByName.mat_pagoda_glow, g, 1.6);
        }
    });

    // --- BASE PLATFORM (Stone Plinth) ---
    // Multi-tier stone stairs to prevent Z-fighting, stepped >= 24mm
    const plinthLower = markNamedPart(makeMesh('pagoda_plinth_lower', makeRoundedBox(L.plinthW, L.plinthH * 0.6, L.plinthD, 0.16 * S, 2, 2.4), matPlinth));
    plinthLower.position.set(0, L.plinthH * 0.3, 0);
    animGroup.add(plinthLower);

    const plinthUpper = makeMesh('pagoda_plinth_upper', makeRoundedBox(L.plinthW - 0.6 * S, L.plinthH * 0.5, L.plinthD - 0.6 * S, 0.12 * S, 2, 2.4), matPlinth);
    plinthUpper.position.set(0, L.plinthH * 0.85, 0);
    animGroup.add(plinthUpper);

    // Stairs (Front Entrance)
    const stairGeo = makeRoundedBox(2.2 * S, 0.18 * S, 0.6 * S, 0.02 * S, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const stair = makeMesh(`stair_${i}`, stairGeo, matPlinth);
        stair.position.set(0, L.plinthH * 0.2 + (i * 0.18 * S), L.plinthD * 0.5 - (i * 0.45 * S) + 0.15 * S);
        animGroup.add(stair);
    }
    stairGeo.dispose();

    // --- CORE MULTI-TIER STRUCTURE ---
    let currentY = L.plinthH * 1.1;
    let currentW = L.baseTierW;
    let currentD = L.baseTierD;

    const roofSag = 0.16 * S;
    const roofThick = 0.22 * S;

    for (let tier = 0; tier < tierSegments; tier++) {
        const isGroundTier = (tier === 0);
        const taperRatio = 1.0 - (tier * 0.12); // Steady aesthetic taper
        const tierW = currentW * taperRatio;
        const tierD = currentD * taperRatio;
        const tierH = L.baseTierH * (isGroundTier ? 1.0 : 0.84) * taperRatio;

        const wallW = tierW - L.wallRecess * 2;
        const wallD = tierD - L.wallRecess * 2;

        // Base frame for the walls
        const wallGroup = makeMesh(`pagoda_wall_tier_${tier}`, makeRoundedBox(wallW, tierH, wallD, 0.06 * S, 2, 2.4, 0.96), matWoodPrimary);
        wallGroup.position.set(0, currentY + tierH * 0.5, 0);
        animGroup.add(wallGroup);

        // Solid timber corner posts
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * taperRatio, tierH + 0.1 * S, 0.32 * S * taperRatio, 0.04 * S, 1, 2.6));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const post = makeMesh(`timber_post_t${tier}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matWoodTimber);
                post.position.set(sx * (wallW * 0.47), currentY + tierH * 0.5, sz * (wallD * 0.47));
                animGroup.add(post);
            }
        }
        postGeo.dispose();

        // Architectural screens/crossbeams on sides
        const trimGeo = makeRoundedBox(wallW + 0.08 * S, 0.28 * S * taperRatio, wallD + 0.08 * S, 0.02 * S, 1, 2.4);
        const trimMid = makeMesh(`wall_trim_mid_t${tier}`, trimGeo, matWoodTimber);
        trimMid.position.set(0, currentY + tierH * 0.65, 0);
        animGroup.add(trimMid);
        trimGeo.dispose();

        // Entrances / Decorative windows depending on side and ground level
        if (isGroundTier) {
            // Main Entrance with recessed sliding doors
            const entranceDoor = markNamedPart(makeMesh('pagoda_front_gate', makeRecessedPanel(1.8 * S, 2.4 * S, 0.35 * S, 0.16 * S, 0.2 * S, 0.03 * S), matWoodTimber));
            entranceDoor.position.set(0, currentY + 1.2 * S, wallD * 0.5 + 0.06 * S);
            animGroup.add(entranceDoor);

            // Left/Right decorative screens on front side
            const panelGeo = makeRecessedPanel(0.8 * S, 1.8 * S, 0.12 * S, 0.06 * S, 0.1 * S, 0.02 * S);
            for (const sgn of [-1, 1]) {
                const lateralScreen = makeMesh(`front_screen_${sgn > 0 ? 'r' : 'l'}`, panelGeo, matWoodTimber);
                lateralScreen.position.set(sgn * 1.5 * S, currentY + 0.9 * S, wallD * 0.5 + 0.04 * S);
                animGroup.add(lateralScreen);
            }
            panelGeo.dispose();
        } else {
            // Upper tiers: Zen window grids/screens facing 4 directions
            const winFrameGeo = makeRecessedPanel(1.2 * S * taperRatio, 1.6 * S * taperRatio, 0.18 * S, 0.08 * S, 0.12 * S, 0.02 * S);
            const winGlassGeo = makeRoundedBox(0.9 * S * taperRatio, 1.3 * S * taperRatio, 0.03 * S, 0.01 * S, 1, 2.5);
            for (const [wi, ry] of [[1, 0], [2, Math.PI], [3, Math.PI * 0.5], [4, -Math.PI * 0.5]]) {
                const wf = makeMesh(`tier_${tier}_win_frame_${wi}`, winFrameGeo, matWoodTimber);
                wf.position.set(Math.sin(ry) * (wallD * 0.5 + 0.03 * S), currentY + tierH * 0.5, Math.cos(ry) * (wallD * 0.5 + 0.03 * S));
                wf.rotation.y = ry;
                
                const wg = makeMesh(`tier_${tier}_win_glass_${wi}`, winGlassGeo, matGlow, false);
                wg.position.set(Math.sin(ry) * (wallD * 0.5 + 0.04 * S), currentY + tierH * 0.5, Math.cos(ry) * (wallD * 0.5 + 0.04 * S));
                wg.rotation.y = ry;
                animGroup.add(wf, wg);
            }
            winFrameGeo.dispose(); winGlassGeo.dispose();
        }

        // --- FLARED PAGODA ROOF ---
        // Generates beautiful layered roof styling matching Japanese Pagodas
        const roofBaseY = currentY + tierH - 0.08 * S;
        const roofW = (tierW + L.roofOverlap) * 1.1;
        const roofD = (tierD + L.roofOverlap) * 1.1;
        const pitchH = 1.4 * S * taperRatio;

        const roofMesh = markNamedPart(makeMesh(`pagoda_roof_t${tier}`, makeFlaredRoof(roofW, pitchH, roofD, roofThick * taperRatio, roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, roofBaseY, 0);
        animGroup.add(roofMesh);

        // Corner decorative hip-roll roof beams for additional Japanese detailing
        const cornerBeamGeo = makeRoundedBox(0.18 * S * taperRatio, 0.18 * S * taperRatio, roofD * 0.72, 0.03 * S, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const beam = makeMesh(`roof_hip_beam_t${tier}_${sgn > 0 ? 'l' : 'r'}`, cornerBeamGeo, matWoodTimber);
            beam.position.set(sgn * roofW * 0.44, roofBaseY + pitchH * 0.45, 0);
            beam.rotation.set(0, 0, -sgn * 0.28);
            animGroup.add(beam);
        }
        cornerBeamGeo.dispose();

        // Hanging bronze wind-chimes/bells on the 4 upward-curving roof eaves (Furaku)
        const bellGeo = makeRoundedBox(0.12 * S * taperRatio, 0.24 * S * taperRatio, 0.12 * S * taperRatio, 0.02 * S, 1, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bell = makeMesh(`eave_bell_t${tier}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bellGeo, matGold);
                // Hang bells right off the roof's outermost flared corner coordinates
                const eaveY = roofBaseY + evalFlaredRoofY(roofW * 0.49, roofD * 0.49, roofW, pitchH, roofD, roofSag, 'x') - 0.14 * S;
                bell.position.set(sx * roofW * 0.49, eaveY, sz * roofD * 0.49);
                animGroup.add(bell);
            }
        }
        bellGeo.dispose();

        // Move cursor up to prepare the next tier base
        currentY = roofBaseY + pitchH * 0.85;
    }

    // --- ROOF SPIRE (Sorin) ---
    // The iconic metal top spire crowning Japanese Pagodas
    const spireRootY = currentY + 0.1 * S;
    
    // Spire base (Roban block)
    const spireBase = makeMesh('pagoda_spire_roban', makeRoundedBox(1.2 * S, 0.6 * S, 1.2 * S, 0.06 * S, 2, 2.5), matWoodTimber);
    spireBase.position.set(0, spireRootY + 0.3 * S, 0);
    animGroup.add(spireBase);

    // Gilded sphere atop roban (Ukebana)
    const bulbGeo = makeSmoothBlob(0.38 * S, { wSeg: 8, hSeg: 8, amp: 0.02 });
    const spireBulb = makeMesh('pagoda_spire_ukebana', bulbGeo, matGold);
    spireBulb.position.set(0, spireRootY + 0.72 * S, 0);
    animGroup.add(spireBulb);
    bulbGeo.dispose();

    // Spire spindle/pole (Kurubara)
    const poleGeo = makeRoundedBox(0.12 * S, L.spireSpindleH, 0.12 * S, 0.01 * S, 1, 2.4);
    const spirePole = makeMesh('pagoda_spire_kurubara', poleGeo, matGold);
    spirePole.position.set(0, spireRootY + 0.8 * S + L.spireSpindleH * 0.5, 0);
    animGroup.add(spirePole);
    poleGeo.dispose();

    // Spire Rings (9 standard sacred rings - Nine Rings / Kurin)
    const ringGeo = makeRoundedBox(0.72 * S, 0.1 * S, 0.72 * S, 0.03 * S, 1, 2.5);
    const ringSpacing = 0.24 * S;
    for (let r = 0; r < 9; r++) {
        // Rings taper slightly as they rise
        const ringScale = 1.0 - (r * 0.035);
        const ring = makeMesh(`spire_ring_${r}`, ringGeo, matGold);
        ring.position.set(0, spireRootY + 1.2 * S + (r * ringSpacing), 0);
        ring.scale.set(ringScale, 1.0, ringScale);
        animGroup.add(ring);
    }
    ringGeo.dispose();

    // Spire top flame/crescent finish (Suiko & Ryusha)
    const flameGeo = makeBeveledExtrude([
        [-0.04 * S, 0],
        [-0.14 * S, 0.4 * S],
        [0, 0.82 * S],
        [0.14 * S, 0.4 * S],
        [0.04 * S, 0]
    ], 0.1 * S, 0.015 * S, { axis: 'z', cornerRadius: 0.02 * S });
    const spireFlame = makeMesh('pagoda_spire_flame', flameGeo, matGold);
    spireFlame.position.set(0, spireRootY + 1.2 * S + (9 * ringSpacing) + 0.2 * S, 0);
    animGroup.add(spireFlame);
    flameGeo.dispose();

    // --- DECORATIVE GROUND PLINTH PROPS ---
    // Stone lanterns flanking the entry gate
    const lanternGeo = makeRoundedBox(0.36 * S, 0.94 * S, 0.36 * S, 0.04 * S, 2, 2.4);
    const lanternGlowGeo = makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.01 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const lantern = makeMesh(`stone_lantern_${sx > 0 ? 'r' : 'l'}`, lanternGeo, matPlinth);
        lantern.position.set(sx * 2.8 * S, L.plinthH * 1.1 + 0.47 * S, L.plinthD * 0.35);
        
        // Internal glowing candle core inside the lanterns
        const lanternGlow = makeMesh(`stone_lantern_glow_${sx > 0 ? 'r' : 'l'}`, lanternGlowGeo, matGlow, false);
        lanternGlow.position.set(sx * 2.8 * S, L.plinthH * 1.1 + 0.64 * S, L.plinthD * 0.35);

        animGroup.add(lantern, lanternGlow);
    }
    lanternGeo.dispose(); lanternGlowGeo.dispose();

    // Decorative cherry blossom shrubs around the back sides
    const bushGeo = makeSmoothBlob(0.55 * S, { wSeg: 10, hSeg: 8, amp: 0.15, scaleX: 1.2, scaleY: 0.78, scaleZ: 1.15 });
    const matSakura = makeMat('mat_pagoda_sakura', 'primary_surface', { color: '#FFB7C5', roughness: 0.82, metalness: 0.02 });
    for (const [bi, bx, bz] of [[1, 3.4 * S, -L.plinthD * 0.35], [2, -3.4 * S, -L.plinthD * 0.35]]) {
        const bush = makeMesh(`pagoda_garden_bush_${bi}`, bushGeo, matSakura);
        bush.position.set(bx, L.plinthH * 1.1 + 0.28 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // --- DECAL PLATES (Signage Plaque) ---
    // High-resolution Japanese Calligraphy Plaque on the door lintel
    const calligraphyMat = makeCanvasDecal('mat_pagoda_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E5C158', accentColor: pal.primary });
        // Handdraw classic black borders
        ctx2d.strokeStyle = '#1C1D1F';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.24 });
    mountSurfaceDecal('pagoda_door_sign', plinthUpper, calligraphyMat, [0.85 * S, 0.42 * S], { face: '+z', offsetUV: [0, 0.65 * S], surfaceOffset: 0.02 * S, parent: animGroup });

    // --- COMPLIANT SOCKETS ---
    addSocket('front_entry', animGroup, [0, L.plinthH * 1.1, L.plinthD * 0.5 + 0.4 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, spireRootY + 1.2 * S + (9 * ringSpacing) + 1.1 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    // --- STABLE ANALYTICAL COLLIDERS ---
    addAutoCollider(animGroup, { name: 'col_pagoda_base', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}