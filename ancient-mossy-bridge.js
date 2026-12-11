// Asset: ancient_mossy_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge | Rig: static_diorama | Grid: 6.0m locked

export const meta = {
    id: 'ancient_mossy_bridge',
    name: 'Ancient Mossy Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'arch_passage'],
    sceneTags: ['bridge', 'ancient', 'mossy', 'stone', 'arch', 'ruin', 'modular', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_ruin', options: ['emerald_ruin', 'autumn_moss', 'moonlit_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.65, step: 0.10 },
        mossDensity: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasLanternPosts: { type: 'boolean', group: 'structure', default: true },
        hasParapet: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Emerald Ruin Span', values: { colorway: 'emerald_ruin', accentColor: '', archHeight: 1.25, mossDensity: 3, hasLanternPosts: true, hasParapet: true, nightMode: false } },
        compact_min: { label: 'Low Open Causeway', values: { colorway: 'emerald_ruin', accentColor: '', archHeight: 0.95, mossDensity: 1, hasLanternPosts: false, hasParapet: false, nightMode: false } },
        grand_max: { label: 'Overgrown High Arch', values: { colorway: 'autumn_moss', accentColor: '', archHeight: 1.65, mossDensity: 5, hasLanternPosts: true, hasParapet: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Rune Crossing', values: { colorway: 'moonlit_slate', accentColor: '#00E5FF', archHeight: 1.35, mossDensity: 4, hasLanternPosts: true, hasParapet: true, nightMode: true } },
        alt_silhouette: { label: 'Lanternless Moss Parapet', values: { colorway: 'autumn_moss', accentColor: '#FF9E2C', archHeight: 1.15, mossDensity: 4, hasLanternPosts: false, hasParapet: true, nightMode: false } }
    },
    relatedAssets: ['ancient_stone_aqueduct', 'mossy_river_sluice_gate', 'weathered_cobble_approach', 'ruined_watchtower_tollhouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFoliageAlphaTexture, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_ruin', 'autumn_moss', 'moonlit_slate'], 'emerald_ruin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.95, 1.65, 1.25);
    const mossDensity = clampInt(options.mossDensity, 1, 5, 3);
    const hasLanternPosts = options.hasLanternPosts !== undefined ? Boolean(options.hasLanternPosts) : true;
    const hasParapet = options.hasParapet !== undefined ? Boolean(options.hasParapet) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, mossDensity, hasLanternPosts, hasParapet, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'road_track_bridge',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        emerald_ruin: {
            stone: '#7B827E', trim: '#989B8E', flagstone: '#666E6A',
            moss: '#4E8C42', mossTip: '#76B852', bronze: '#9E8550', glow: '#FF9E2C'
        },
        autumn_moss: {
            stone: '#877B6E', trim: '#A69784', flagstone: '#6E6459',
            moss: '#6B8236', mossTip: '#C98A3A', bronze: '#A87C44', glow: '#FFB347'
        },
        moonlit_slate: {
            stone: '#555E6B', trim: '#737E8E', flagstone: '#434B57',
            moss: '#356E5E', mossTip: '#54A088', bronze: '#7B8C98', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_ruin;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        roadW: 3.90,
        curbW: 0.46,
        bridgeW: 4.82,
        archH: archHeight,
        archCrownY: archHeight - 0.14,
        archSpanHalf: 1.92,
        archSpringY: 0.22,
        deckThick: 0.26,
        deckTopY: archHeight + 0.26,
        curbH: 0.18,
        parapetH: 0.72,
        parapetW: 0.36,
        parapetX: 2.18,
        pierFootH: 0.24,
        pierFootD: 1.04,
        pierFootZ: 2.48,
        rMedallion: 0.48
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matFlagstone = makeMat('mat_bridge_flagstone', 'stone_mineral', {
        color: pal.flagstone, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matMoss = makeMat('mat_bridge_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'bark', aoMode: 'warm'
    });
    const matBronze = makeMat('mat_bridge_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matGlow = makeMat('mat_bridge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, seed: 41, baseColor: pal.moss, tipColor: pal.mossTip
    });
    const matFern = makeMat('mat_bridge_fern', 'cloth_accent', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35,
        roughness: 0.72, metalness: 0.02, side: THREE.DoubleSide
    });

    const matCrestDecal = makeCanvasDecal('mat_bridge_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', {
            bgColor: pal.trim, primaryColor: pal.flagstone, accentColor: pal.moss, transparentBg: false
        });
        ctx.strokeStyle = 'rgba(42, 58, 36, 0.55)';
        ctx.lineWidth = Math.max(4, w * 0.022);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, roughness: 0.78, metalness: 0.04, clipCircle: true, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_ruin;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_flagstone) matByName.mat_bridge_flagstone.color.set(p.flagstone);
        if (matByName.mat_bridge_moss) matByName.mat_bridge_moss.color.set(p.moss);
        if (matByName.mat_bridge_bronze) matByName.mat_bridge_bronze.color.set(p.bronze);
        if (matByName.mat_bridge_glow) {
            matByName.mat_bridge_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_glow, g, 0.25);
            setNightEmissive(matByName.mat_bridge_glow, g, 1.55);
        }
    });

    // 1. Primary Masonry Arch Spandrel (vaulted passage underneath)
    const archPts = [[-2.97, 0.02], [-L.archSpanHalf, 0.02], [-L.archSpanHalf, L.archSpringY]];
    const archSegs = 12;
    const archRise = L.archCrownY - L.archSpringY;
    for (let i = 1; i < archSegs; i++) {
        const ang = Math.PI * (1 - i / archSegs);
        archPts.push([
            Math.cos(ang) * L.archSpanHalf,
            L.archSpringY + Math.sin(ang) * archRise
        ]);
    }
    archPts.push([L.archSpanHalf, L.archSpringY], [L.archSpanHalf, 0.02], [2.97, 0.02], [2.97, L.archH + 0.04], [-2.97, L.archH + 0.04]);

    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.bridgeW - 0.14, 0.02, {
        axis: 'x', bevelSegments: 2, smoothBevel: true
    }));
    const archBody = markNamedPart(makeMesh('bridge_arch_spandrel', archGeo, matStone));
    animGroup.add(archBody);

    // 2. Stepped Foundation Pier Footings & Pointed Cutwater Buttresses
    const pierFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.24, L.pierFootH, L.pierFootD, 0.025, {
        segments: 1, smoothness: smoothVal, flatAxes: ['z']
    }));
    const cutwaterPts = [[-0.42, 0], [0.42, 0], [0.34, 0.34], [0, 0.56], [-0.34, 0.34]];
    const cutwaterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cutwaterPts, L.archH * 0.72, 0.02, {
        axis: 'y', bevelSegments: 2, smoothBevel: true
    }));

    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 's' : 'n';
        const foot = markNamedPart(makeMesh(`bridge_pier_footing_${zTag}`, pierFootGeo, matTrim));
        foot.position.set(0, L.pierFootH * 0.5, zSgn * L.pierFootZ);
        animGroup.add(foot);

        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const cw = markNamedPart(makeMesh(`bridge_cutwater_${zTag}_${xTag}`, cutwaterGeo, matTrim));
            cw.position.set(xSgn * (L.bridgeW * 0.5 - 0.04), L.pierFootH + L.archH * 0.34, zSgn * 2.34);
            cw.rotation.y = xSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(cw);
        }
    }
    pierFootGeo.dispose();
    cutwaterGeo.dispose();

    // 3. Sculpted Arch Voussoir Rings & Hero Keystones (both +X and -X flanks)
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.24, 0.34, 0.018, 1, smoothVal));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.34, 0.38, 0.022, { segments: 1, smoothness: smoothVal, taper: 1.18 }));
    const studGeo = makeRoundedBox(0.06, 0.14, 0.14, 0.012, 1, 2.5);

    for (const xSgn of [-1, 1]) {
        const xTag = xSgn > 0 ? 'l' : 'r';
        const faceX = xSgn * (L.bridgeW * 0.5 - 0.05);
        for (let i = 1; i <= 9; i++) {
            const t = i / 10;
            const ang = Math.PI * (1 - t);
            const vz = Math.cos(ang) * (L.archSpanHalf + 0.08);
            const vy = L.archSpringY + Math.sin(ang) * (archRise + 0.08);
            if (i === 5) {
                const ks = markNamedPart(makeMesh(`bridge_keystone_${xTag}`, keystoneGeo, matTrim));
                ks.position.set(faceX + xSgn * 0.03, vy + 0.02, 0);
                animGroup.add(ks);

                const emblem = makeMesh(`bridge_keystone_boss_${xTag}`, studGeo, matBronze);
                emblem.position.set(faceX + xSgn * 0.11, vy + 0.02, 0);
                animGroup.add(emblem);
            } else {
                const vBlock = makeMesh(`bridge_voussoir_${xTag}_${i}`, voussoirGeo, i % 2 === 0 ? matTrim : matStone);
                vBlock.position.set(faceX, vy, vz);
                vBlock.rotation.x = ang - Math.PI * 0.5;
                animGroup.add(vBlock);
            }
        }
    }
    voussoirGeo.dispose();
    keystoneGeo.dispose();
    studGeo.dispose();

    // 4. Main Roadway Deck Slab (flush Z seams via flatAxes: ['z'])
    const deckGeo = makeRoundedBox(L.roadW, L.deckThick, L.snap, 0.016, {
        segments: 1, smoothness: smoothVal, flatAxes: ['z']
    });
    const roadDeck = markNamedPart(makeMesh('bridge_deck_slab', deckGeo, matStone));
    roadDeck.position.set(0, L.archH + L.deckThick * 0.5, 0);
    animGroup.add(roadDeck);

    // 5. Raised Ancient Flagstones, Center Medallion Plinth & Bronze Storm Drains
    const flagLargeGeo = makeRoundedBox(0.92, 0.028, 0.72, 0.010, 1, 2.5);
    const flagSmallGeo = makeRoundedBox(0.68, 0.026, 0.56, 0.010, 1, 2.5);
    const flagCoords = [
        [-1.12, -2.32, true], [0.02, -2.28, false], [1.10, -2.35, true],
        [-0.98, -1.36, false], [0.96, -1.32, false],
        [-1.14, 0.04, true], [1.14, -0.04, true],
        [-0.96, 1.34, false], [0.98, 1.38, false],
        [-1.10, 2.34, true], [-0.04, 2.28, false], [1.12, 2.32, true]
    ];
    for (let i = 0; i < flagCoords.length; i++) {
        const [fx, fz, isLarge] = flagCoords[i];
        const flag = makeMesh(`bridge_flagstone_${i + 1}`, isLarge ? flagLargeGeo : flagSmallGeo, i % 3 === 0 ? matTrim : matFlagstone);
        flag.position.set(fx, L.deckTopY + 0.008, fz);
        flag.rotation.set((rand() - 0.5) * 0.025, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.025);
        animGroup.add(flag);
    }
    flagLargeGeo.dispose();
    flagSmallGeo.dispose();

    const medGeo = makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion, 0.022], [L.rMedallion - 0.03, 0.032], [0, 0.032]
    ], 16);
    const medPlinth = markNamedPart(makeMesh('bridge_center_medallion', medGeo, matTrim));
    medPlinth.position.set(0, L.deckTopY - 0.004, 0);
    animGroup.add(medPlinth);
    mountSurfaceDecal('bridge_crest_decal', medPlinth, matCrestDecal, [0.80, 0.80], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const drainGeo = makeRecessedPanel(0.34, 0.05, 0.48, 0.04, 0.034, 0.006, { upAxis: '+y' });
    for (const xSgn of [-1, 1]) {
        const xTag = xSgn > 0 ? 'l' : 'r';
        const drain = markNamedPart(makeMesh(`bridge_drain_grate_${xTag}`, drainGeo, matBronze));
        drain.position.set(xSgn * (L.roadW * 0.5 - 0.28), L.deckTopY - 0.018, xSgn * 1.45);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    // 6. Raised Curbs, Optional Parapet Walls, Corner Bollards & Bronze Clamps
    const curbHFull = L.deckThick + L.curbH;
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, curbHFull, L.snap, 0.018, {
        segments: 1, smoothness: smoothVal, flatAxes: ['z']
    }));
    const parapetWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW, L.parapetH, 2.38, 0.022, 1, smoothVal));
    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW + 0.10, 0.12, 2.44, 0.020, 1, smoothVal));
    const reliefGeo = makeRecessedPanel(0.08, 0.36, 1.56, 0.06, 0.045, 0.008, { upAxis: '+x' });
    const reliefGeoNeg = makeRecessedPanel(0.08, 0.36, 1.56, 0.06, 0.045, 0.008, { upAxis: '-x' });
    const pierPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW + 0.14, L.parapetH + 0.20, 0.52, 0.024, 1, smoothVal));
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW + 0.22, 0.11, 0.60, 0.020, 1, smoothVal));
    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.42, 0.42, 0.028, { segments: 1, smoothness: smoothVal, taper: 0.86 }));
    const clampGeo = makeRoundedBox(L.parapetW + 0.14, 0.06, 0.14, 0.010, 1, 2.4);
    const runeStudGeo = makeRoundedBox(0.10, 0.026, 0.10, 0.006, 1, 2.5);

    const curbTopY = L.deckTopY + L.curbH;
    const postTopY = hasParapet ? (curbTopY + L.parapetH + 0.28) : (curbTopY + 0.38);

    for (const xSgn of [-1, 1]) {
        const xTag = xSgn > 0 ? 'l' : 'r';
        const curb = markNamedPart(makeMesh(`bridge_curb_${xTag}`, curbGeo, matTrim));
        curb.position.set(xSgn * L.parapetX, L.archH + curbHFull * 0.5, 0);
        animGroup.add(curb);

        // Subtle localized curb wayfinder rune studs (guarantees nightMode readability even without lanterns)
        for (const rz of [-1.65, 1.65]) {
            const stud = makeMesh(`bridge_curb_rune_${xTag}_${rz > 0 ? 's' : 'n'}`, runeStudGeo, matGlow, false);
            stud.position.set(xSgn * (L.roadW * 0.5 - 0.08), L.deckTopY + 0.011, rz);
            animGroup.add(stud);
        }

        if (hasParapet) {
            for (const zSgn of [-1, 1]) {
                const zTag = zSgn > 0 ? 's' : 'n';
                const spanZ = zSgn * 1.44;
                const wall = markNamedPart(makeMesh(`bridge_parapet_wall_${xTag}_${zTag}`, parapetWallGeo, matStone));
                wall.position.set(xSgn * L.parapetX, curbTopY + L.parapetH * 0.5 - 0.02, spanZ);
                animGroup.add(wall);

                const coping = makeMesh(`bridge_parapet_coping_${xTag}_${zTag}`, copingGeo, matTrim);
                coping.position.set(xSgn * L.parapetX, curbTopY + L.parapetH + 0.03, spanZ);
                animGroup.add(coping);

                const relief = makeMesh(`bridge_parapet_relief_${xTag}_${zTag}`, xSgn > 0 ? reliefGeo : reliefGeoNeg, matTrim);
                relief.position.set(xSgn * (L.parapetX + L.parapetW * 0.5 + 0.015), curbTopY + L.parapetH * 0.5, spanZ);
                animGroup.add(relief);

                const clampBand = makeMesh(`bridge_bronze_clamp_${xTag}_${zTag}`, clampGeo, matBronze);
                clampBand.position.set(xSgn * L.parapetX, curbTopY + L.parapetH * 0.72, spanZ);
                animGroup.add(clampBand);
            }
            for (const pz of [-2.70, 0, 2.70]) {
                const pTag = pz < 0 ? 'n' : (pz > 0 ? 's' : 'mid');
                const pier = markNamedPart(makeMesh(`bridge_parapet_pier_${xTag}_${pTag}`, pierPostGeo, matTrim));
                pier.position.set(xSgn * L.parapetX, curbTopY + (L.parapetH + 0.20) * 0.5 - 0.02, pz);
                animGroup.add(pier);

                const cap = makeMesh(`bridge_pier_cap_${xTag}_${pTag}`, pierCapGeo, matStone);
                cap.position.set(xSgn * L.parapetX, curbTopY + L.parapetH + 0.22, pz);
                animGroup.add(cap);
            }
        } else {
            for (const pz of [-2.68, 0, 2.68]) {
                const pTag = pz < 0 ? 'n' : (pz > 0 ? 's' : 'mid');
                const bol = markNamedPart(makeMesh(`bridge_bollard_${xTag}_${pTag}`, bollardGeo, matTrim));
                bol.position.set(xSgn * L.parapetX, curbTopY + 0.19, pz);
                animGroup.add(bol);

                const collar = makeMesh(`bridge_bollard_ring_${xTag}_${pTag}`, clampGeo, matBronze);
                collar.scale.set(0.72, 0.85, 0.85);
                collar.position.set(xSgn * L.parapetX, curbTopY + 0.26, pz);
                animGroup.add(collar);
            }
        }
    }
    curbGeo.dispose(); parapetWallGeo.dispose(); copingGeo.dispose();
    reliefGeo.dispose(); reliefGeoNeg.dispose(); pierPostGeo.dispose();
    pierCapGeo.dispose(); bollardGeo.dispose(); clampGeo.dispose(); runeStudGeo.dispose();

    // 7. Optional Ancient Stone & Bronze Lantern Posts (hasLanternPosts structure knob)
    if (hasLanternPosts) {
        const lanBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.12, 0.32, 0.016, 1, smoothVal));
        const lanCoreGeo = makeRoundedBox(0.16, 0.26, 0.16, 0.020, 1, 2.6);
        const lanRoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.40, 0.11, 0.40, 0.022, { segments: 1, smoothness: smoothVal, taper: 0.48 }));
        const finialGeo = makeLatheProfile([
            [0, 0], [0.052, 0], [0.056, 0.025], [0.028, 0.055], [0.040, 0.095], [0.014, 0.14], [0, 0.17]
        ], 10);

        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            for (const zSgn of [-1, 1]) {
                const zTag = zSgn > 0 ? 's' : 'n';
                const lx = xSgn * L.parapetX;
                const lz = zSgn * 2.68;

                const lBase = markNamedPart(makeMesh(`bridge_lantern_base_${xTag}_${zTag}`, lanBaseGeo, matTrim));
                lBase.position.set(lx, postTopY + 0.04, lz);
                animGroup.add(lBase);

                const lCore = markNamedPart(makeMesh(`bridge_lantern_core_${xTag}_${zTag}`, lanCoreGeo, matGlow, false));
                lCore.position.set(lx, postTopY + 0.22, lz);
                animGroup.add(lCore);

                const lRoof = markNamedPart(makeMesh(`bridge_lantern_roof_${xTag}_${zTag}`, lanRoofGeo, matBronze));
                lRoof.position.set(lx, postTopY + 0.39, lz);
                animGroup.add(lRoof);

                const finial = makeMesh(`bridge_lantern_finial_${xTag}_${zTag}`, finialGeo, matBronze);
                finial.position.set(lx, postTopY + 0.43, lz);
                animGroup.add(finial);

                for (const cx of [-0.11, 0.11]) {
                    for (const cz of [-0.11, 0.11]) {
                        makeStrutBetween(
                            `bridge_lantern_bar_${xTag}_${zTag}_${cx > 0 ? 'p' : 'm'}${cz > 0 ? 'p' : 'm'}`,
                            [lx + cx, postTopY + 0.08, lz + cz],
                            [lx + cx, postTopY + 0.36, lz + cz],
                            0.016, matBronze, { embed: 0.018, radialSeg: 6, parent: animGroup }
                        );
                    }
                }
            }
        }
        lanBaseGeo.dispose(); lanCoreGeo.dispose(); lanRoofGeo.dispose(); finialGeo.dispose();
    }

    // 8. Hero Asymmetric Weathered Milestone & Fallen Mossy Masonry Cluster (+X side)
    const milestoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.44, 0.30, 0.028, { segments: 1, smoothness: 2.3, taper: 0.78 }));
    const milestone = markNamedPart(makeMesh('bridge_ancient_milestone', milestoneGeo, matTrim));
    milestone.position.set(L.roadW * 0.5 - 0.18, L.deckTopY + 0.19, 1.05);
    milestone.rotation.set(0.04, -0.18, 0.06);
    animGroup.add(milestone);

    const rubbleGeo = makeSmoothBlob(0.16, { wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.4, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.05, seed: 19 });
    const rubble1 = makeMesh('bridge_rubble_stone_1', rubbleGeo, matStone);
    rubble1.position.set(L.roadW * 0.5 - 0.32, L.deckTopY + 0.06, 0.74);
    rubble1.rotation.y = 0.55;
    animGroup.add(rubble1);
    rubbleGeo.dispose();

    // 9. Procedural Moss Cushions, Hanging Ivy Vines & Fern Clumps (mossDensity structure knob)
    const mossSlots = [
        [L.parapetX - 0.24, L.deckTopY + 0.04, 1.18, 0.34, 0.14, 0.42],
        [-L.parapetX + 0.24, L.deckTopY + 0.04, -1.25, 0.36, 0.15, 0.46],
        [L.parapetX, curbTopY + (hasParapet ? L.parapetH + 0.08 : 0.03), -0.95, 0.28, 0.11, 0.52],
        [-L.parapetX, curbTopY + (hasParapet ? L.parapetH + 0.08 : 0.03), 1.48, 0.30, 0.12, 0.48],
        [L.bridgeW * 0.5 - 0.02, L.pierFootH + 0.03, 2.15, 0.32, 0.16, 0.44],
        [-L.bridgeW * 0.5 + 0.02, L.pierFootH + 0.03, -2.18, 0.34, 0.16, 0.42],
        [L.parapetX - 0.26, L.deckTopY + 0.03, -2.05, 0.28, 0.12, 0.36],
        [-L.parapetX + 0.26, L.deckTopY + 0.03, 0.35, 0.32, 0.13, 0.44],
        [L.parapetX, curbTopY + (hasParapet ? L.parapetH + 0.08 : 0.03), 2.10, 0.26, 0.10, 0.40],
        [-L.parapetX, curbTopY + (hasParapet ? L.parapetH + 0.08 : 0.03), -2.02, 0.28, 0.11, 0.44],
        [L.bridgeW * 0.5 - 0.04, L.archH + 0.04, -0.45, 0.24, 0.14, 0.54],
        [-L.bridgeW * 0.5 + 0.04, L.archH + 0.04, 0.22, 0.26, 0.15, 0.58],
        [L.parapetX - 0.22, L.deckTopY + 0.03, -0.32, 0.24, 0.11, 0.38],
        [-L.parapetX + 0.22, L.deckTopY + 0.03, 2.25, 0.28, 0.12, 0.40],
        [L.bridgeW * 0.5 - 0.02, L.pierFootH + 0.03, -2.25, 0.30, 0.15, 0.38]
    ];
    const mossCount = Math.min(mossSlots.length, mossDensity * 3);
    for (let i = 0; i < mossCount; i++) {
        const [mx, my, mz, sx, sy, sz] = mossSlots[i];
        const mGeo = makeSmoothBlob(1.0, {
            wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.8,
            scaleX: sx, scaleY: sy, scaleZ: sz, seed: 100 + i * 17
        });
        const cushion = makeMesh(`bridge_moss_cushion_${i + 1}`, mGeo, matMoss);
        cushion.position.set(mx, my, mz);
        cushion.rotation.y = (rand() - 0.5) * 0.45;
        animGroup.add(cushion);
    }

    // Draped Hanging Ivy Vines cascading over arch flanks
    const vineSlots = [
        [-1, 0.12, 0.85], [1, -0.82, 0.72], [-1, -1.42, 0.92],
        [1, 1.32, 0.78], [-1, 1.56, 0.68], [1, -1.78, 0.86],
        [-1, -0.38, 0.64], [1, 0.46, 0.76]
    ];
    const vineCount = Math.min(vineSlots.length, mossDensity + 2);
    for (let i = 0; i < vineCount; i++) {
        const [xSgn, vz, dropFrac] = vineSlots[i];
        const startY = curbTopY + (hasParapet ? L.parapetH * 0.55 : 0.02);
        const dropLen = Math.min(L.archH * 0.78, 0.62 + dropFrac * 0.48);
        const fx = xSgn * (L.bridgeW * 0.5 + 0.02);
        const pts = [
            [fx - xSgn * 0.08, startY + 0.04, vz],
            [fx + xSgn * 0.03, startY - dropLen * 0.28, vz + (rand() - 0.5) * 0.12],
            [fx + xSgn * 0.05, startY - dropLen * 0.65, vz + (rand() - 0.5) * 0.16],
            [fx + xSgn * 0.02, startY - dropLen, vz + (rand() - 0.5) * 0.14]
        ];
        const vGeo = makeTaperedTube(pts, [0.055, 0.046, 0.032, 0.012], 7, 5, {
            profile: 'ribbon', aspect: 0.65, capEnds: true
        });
        const vine = makeMesh(`bridge_ivy_vine_${i + 1}`, vGeo, matMoss);
        animGroup.add(vine);
    }

    // Ferns & Crevice Foliage Clumps
    const fernSlots = [
        [L.roadW * 0.5 - 0.24, L.deckTopY - 0.01, 1.32, 0.34],
        [-L.roadW * 0.5 + 0.22, L.deckTopY - 0.01, -1.18, 0.30],
        [L.bridgeW * 0.5 + 0.02, L.pierFootH - 0.01, 2.28, 0.38],
        [-L.bridgeW * 0.5 - 0.02, L.pierFootH - 0.01, -2.26, 0.36],
        [L.roadW * 0.5 - 0.20, L.deckTopY - 0.01, -2.12, 0.28],
        [-L.roadW * 0.5 + 0.20, L.deckTopY - 0.01, 2.08, 0.32],
        [L.bridgeW * 0.5 + 0.02, L.pierFootH - 0.01, -2.30, 0.34],
        [-L.bridgeW * 0.5 - 0.02, L.pierFootH - 0.01, 2.30, 0.34]
    ];
    const fernCount = Math.min(fernSlots.length, mossDensity + 2);
    for (let i = 0; i < fernCount; i++) {
        const [fx, fy, fz, fh] = fernSlots[i];
        const clump = makeGroundFoliageClump(`bridge_fern_clump_${i + 1}`, matFern, {
            blades: 5, width: fh * 0.85, height: fh, tiltDeg: 34, shadow: true
        });
        clump.position.set(fx, fy, fz);
        clump.rotation.y = rand() * Math.PI * 2;
        animGroup.add(clump);
    }

    // 10. Modular 6m Port Sockets & Open-Arch Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck', type: 'box', parentNode: animGroup,
        center: [0, L.archH + L.deckThick * 0.5, 0],
        halfExtents: [L.bridgeW * 0.5, L.deckThick * 0.5, L.halfSnap],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_n', type: 'box', parentNode: animGroup,
        center: [0, L.archH * 0.5, -L.pierFootZ],
        halfExtents: [L.bridgeW * 0.5, L.archH * 0.5, L.pierFootD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_s', type: 'box', parentNode: animGroup,
        center: [0, L.archH * 0.5, L.pierFootZ],
        halfExtents: [L.bridgeW * 0.5, L.archH * 0.5, L.pierFootD * 0.5],
        layer: 'architecture'
    });
    if (hasParapet) {
        for (const xSgn of [-1, 1]) {
            addCollider({
                name: `col_parapet_${xSgn > 0 ? 'l' : 'r'}`, type: 'box', parentNode: animGroup,
                center: [xSgn * L.parapetX, curbTopY + L.parapetH * 0.5, 0],
                halfExtents: [L.curbW * 0.5, (L.curbH + L.parapetH) * 0.5, L.halfSnap],
                layer: 'architecture'
            });
        }
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}