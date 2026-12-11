// Asset: modular_gravel_path_straight | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (#13) | Rig: static_diorama | 6.0m x 6.0m Grid-Locked Straight Gravel Path

export const meta = {
    id: 'modular_gravel_path_straight',
    name: 'Modular Gravel Path Straight',
    pack: 'city_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface'],
    sceneTags: ['gravel', 'path', 'road', 'modular', 'straight', 'park', 'walkway', 'trail'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_park_gravel', options: ['warm_park_gravel', 'alpine_slate', 'autumn_trail'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        edgingHeight: { type: 'number', group: 'proportion', default: 0.16, min: 0.10, max: 0.24, step: 0.02 },
        steppingStoneCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasFenceAndLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Park Gravel Walkway',
            values: { colorway: 'warm_park_gravel', accentColor: '', edgingHeight: 0.16, steppingStoneCount: 5, hasFenceAndLanterns: true, nightMode: false }
        },
        compact_min: {
            label: 'Open Low-Edge Trail',
            values: { colorway: 'warm_park_gravel', accentColor: '', edgingHeight: 0.10, steppingStoneCount: 3, hasFenceAndLanterns: false, nightMode: false }
        },
        grand_max: {
            label: 'Alpine Guarded Path',
            values: { colorway: 'alpine_slate', accentColor: '', edgingHeight: 0.24, steppingStoneCount: 7, hasFenceAndLanterns: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Night Path',
            values: { colorway: 'alpine_slate', accentColor: '#FF9E2C', edgingHeight: 0.16, steppingStoneCount: 6, hasFenceAndLanterns: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Bare Autumn Trail',
            values: { colorway: 'autumn_trail', accentColor: '#00E5FF', edgingHeight: 0.20, steppingStoneCount: 4, hasFenceAndLanterns: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_gravel_path_curve_90',
        'modular_gravel_path_t_junction',
        'modular_gravel_footbridge',
        'park_wooden_bench_lantern'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob, makeLatheProfile,
        makeGroundFoliageClump, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_park_gravel', 'alpine_slate', 'autumn_trail'], 'warm_park_gravel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const edgingHeight = clamp(options.edgingHeight, 0.10, 0.24, 0.16);
    const steppingStoneCount = clampInt(options.steppingStoneCount, 3, 7, 5);
    const hasFenceAndLanterns = options.hasFenceAndLanterns !== undefined ? Boolean(options.hasFenceAndLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, edgingHeight, steppingStoneCount, hasFenceAndLanterns, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_park_gravel: {
            gravel: '#C4B39A', crown: '#D4C5AE', curb: '#8B9099', paver: '#9FA5AE',
            verge: '#56A846', foliage: '#3B8C5A', timber: '#9C6B3F', metal: '#3A414A', glow: '#FF9E2C'
        },
        alpine_slate: {
            gravel: '#8A929C', crown: '#9FA7B2', curb: '#5E6672', paver: '#767E8A',
            verge: '#4A7D4E', foliage: '#2E6F40', timber: '#6E4726', metal: '#4B5563', glow: '#FF9E2C'
        },
        autumn_trail: {
            gravel: '#B89B7A', crown: '#CCA982', curb: '#7D6F63', paver: '#98887A',
            verge: '#7D8A3E', foliage: '#B86B2B', timber: '#7A4E2A', metal: '#3A414A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_park_gravel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        pathW: 3.40,
        curbW: 0.28,
        vergeW: 1.04,
        deckH: 0.16,
        crownH: 0.032,
        edgingH: edgingHeight,
        curbTopY: 0.16 + edgingHeight,
        vergeH: 0.16 + edgingHeight * 0.62,
        fenceX: 3.40 * 0.5 + 0.28 + 0.36,
        lanternX: 3.40 * 0.5 + 0.28 + 0.68,
        smooth: clamp(roleProfile?.smoothness, 2.2, 2.6, 2.4)
    });

    const matGravel = makeMat('mat_gravel_bed', 'stone_mineral', {
        color: pal.gravel, roughness: 0.90, metalness: 0.01, microTexture: true, microKind: 'stone'
    });
    const matCrown = makeMat('mat_gravel_crown', 'primary_surface', {
        color: pal.crown, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'stone'
    });
    const matCurb = makeMat('mat_curb_stone', 'secondary_trim', {
        color: pal.curb, roughness: 0.82, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matPaver = makeMat('mat_stepping_stone', 'stone_mineral', {
        color: pal.paver, roughness: 0.78, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matVerge = makeMat('mat_verge_turf', 'primary_surface', {
        color: pal.verge, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'stone'
    });
    const matFoliage = makeMat('mat_grass_tuft', 'cloth_accent', {
        color: pal.foliage, roughness: 0.84, metalness: 0.01
    });
    const matTimber = makeMat('mat_fence_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matMetal = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matTrailDecal = makeCanvasDecal('mat_trail_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2B1E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PARK TRAIL', w * 0.5, h * 0.36, w - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('SECTOR 01', w * 0.5, h * 0.68, w - 48);
    }, { width: 256, height: 160, roughness: 0.52, metalness: 0.04, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_park_gravel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gravel_bed) matByName.mat_gravel_bed.color.set(p.gravel);
        if (matByName.mat_gravel_crown) matByName.mat_gravel_crown.color.set(p.crown);
        if (matByName.mat_curb_stone) matByName.mat_curb_stone.color.set(p.curb);
        if (matByName.mat_stepping_stone) matByName.mat_stepping_stone.color.set(p.paver);
        if (matByName.mat_verge_turf) matByName.mat_verge_turf.color.set(p.verge);
        if (matByName.mat_grass_tuft) matByName.mat_grass_tuft.color.set(p.foliage);
        if (matByName.mat_fence_timber) matByName.mat_fence_timber.color.set(p.timber);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.metal);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_lantern_core, g, 0.22);
            setNightEmissive(matByName.mat_lantern_core, g, 1.55);
        }
    });

    // Primary: Seamless 6.0m gravel bed, crowned center ridge, curbs, and grassy verges (flatAxes: ['z'])
    const gravelBase = markNamedPart(makeMesh(
        'gravel_subbase_slab',
        makeRoundedBox(L.pathW + 0.06, L.deckH, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matGravel
    ));
    gravelBase.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(gravelBase);

    const crownThick = L.crownH + 0.024;
    const gravelCrown = markNamedPart(makeMesh(
        'gravel_crown_bed',
        makeRoundedBox(L.pathW - 0.56, crownThick, L.snap, 0.018, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matCrown
    ));
    gravelCrown.position.set(0, L.deckH + L.crownH - crownThick * 0.5, 0);
    animGroup.add(gravelCrown);

    // Secondary: Stepping stones embedded into gravel crown (protruding 0.020m >= 0.012m, no polygonOffset)
    const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68, 0.044, 0.44, 0.014, { segments: 2, smoothness: 2.3 }));
    const stepSpan = L.snap - 1.10;
    for (let i = 0; i < steppingStoneCount; i++) {
        const t = steppingStoneCount === 1 ? 0.5 : i / (steppingStoneCount - 1);
        const sz = -stepSpan * 0.5 + t * stepSpan;
        const sx = (i % 2 === 0 ? -1 : 1) * (0.24 + (rand() - 0.5) * 0.08);
        const stone = makeMesh(`stepping_stone_${i + 1}`, stepGeo, matPaver);
        stone.position.set(sx, L.deckH + L.crownH - 0.002, sz);
        stone.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.03);
        animGroup.add(stone);
    }
    stepGeo.dispose();

    // Shared secondary/tertiary geometries
    const drainGeo = makeRecessedPanel(0.36, 0.056, 0.52, 0.045, 0.038, 0.008, { upAxis: '+y' });
    const grateBarGeo = makeRoundedBox(0.24, 0.016, 0.032, 0.004, { segments: 1, smoothness: 2.4 });
    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW + 0.024, 0.038, 0.34, 0.010, { segments: 1, smoothness: 2.3 }));
    const pebbleGeo = makeSmoothBlob(0.068, { wSeg: 7, hSeg: 5, amp: 0.16, freq: 2.2, scaleX: 1.15, scaleY: 0.58, scaleZ: 0.95, seed: 17 });
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.72, 0.11, 0.014, { segments: 1, smoothness: 2.4 }));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.08, 0.15, 0.012, { segments: 1, smoothness: 2.4 }));
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.085, L.snap, 0.012, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }));
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.14, 0.28, 0.016, { segments: 1, smoothness: 2.3 }));
    const lanternPostGeo = makeLatheProfile([[0, 0], [0.068, 0], [0.068, 0.06], [0.044, 0.10], [0.038, 0.56], [0.072, 0.60], [0.072, 0.64], [0, 0.64]], 10);
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.135, 0], [0.125, 0.028], [0.055, 0.10], [0.020, 0.135], [0, 0.145]], 8);
    const lanternCoreGeo = makeRoundedBox(0.085, 0.16, 0.085, 0.018, { segments: 1, smoothness: 2.4 });
    const lanternGlassGeo = makeRoundedBox(0.14, 0.18, 0.14, 0.014, { segments: 1, smoothness: 2.4 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        // Curb & grassy verge banks
        const curbX = sgn * (L.pathW * 0.5 + L.curbW * 0.5);
        const curb = markNamedPart(makeMesh(
            `gravel_curb_${tag}`,
            makeRoundedBox(L.curbW, L.curbTopY, L.snap, 0.020, { segments: 2, smoothness: L.smooth, flatAxes: ['z'] }),
            matCurb
        ));
        curb.position.set(curbX, L.curbTopY * 0.5, 0);
        animGroup.add(curb);

        const vergeX = sgn * (L.pathW * 0.5 + L.curbW + L.vergeW * 0.5 - 0.02);
        const verge = markNamedPart(makeMesh(
            `verge_bank_${tag}`,
            makeRoundedBox(L.vergeW, L.vergeH, L.snap, 0.022, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
            matVerge
        ));
        verge.position.set(vergeX, L.vergeH * 0.5, 0);
        animGroup.add(verge);

        // Rhythmic curb joint capstones
        for (const cz of [-2.0, 0.0, 2.0]) {
            const cap = makeMesh(`curb_coping_${tag}_${cz}`, copingGeo, matPaver);
            cap.position.set(curbX, L.curbTopY + 0.008, cz);
            animGroup.add(cap);
        }

        // Recessed gutter culvert drain + iron grate bars
        const drainX = sgn * (L.pathW * 0.5 - 0.24);
        const drainZ = sgn * 1.45;
        const drain = markNamedPart(makeMesh(`gravel_culvert_drain_${tag}`, drainGeo, matMetal));
        drain.position.set(drainX, L.deckH - 0.022, drainZ);
        animGroup.add(drain);

        for (const bz of [-0.12, 0, 0.12]) {
            const bar = makeMesh(`drain_grate_bar_${tag}_${bz}`, grateBarGeo, matMetal);
            bar.position.set(drainX, L.deckH - 0.004, drainZ + bz);
            animGroup.add(bar);
        }

        // Scattered gutter pebbles (embedded into gravel bed)
        const pebbleZs = [-2.45, -1.05, -0.15, 0.85, 2.25];
        for (let p = 0; p < pebbleZs.length; p++) {
            const pz = pebbleZs[p] + (rand() - 0.5) * 0.18;
            const px = sgn * (L.pathW * 0.5 - 0.16 - rand() * 0.24);
            const peb = makeMesh(`gravel_pebble_${tag}_${p + 1}`, pebbleGeo, p % 2 === 0 ? matPaver : matCurb);
            const ps = 0.72 + rand() * 0.58;
            peb.scale.set(ps, ps, ps);
            peb.position.set(px, L.deckH + 0.006, pz);
            peb.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
            animGroup.add(peb);
        }

        // Sculpted grass clumps along verge shoulder
        for (let g = 0; g < 3; g++) {
            const gz = -2.1 + g * 2.1 + (rand() - 0.5) * 0.35;
            const gx = sgn * (L.pathW * 0.5 + L.curbW + 0.18 + rand() * 0.32);
            const tuft = makeGroundFoliageClump(`verge_grass_${tag}_${g + 1}`, matFoliage, {
                blades: 5, width: 0.24, height: 0.22 + rand() * 0.08, tiltDeg: 28
            });
            tuft.position.set(gx, L.vergeH - 0.015, gz);
            tuft.rotation.y = rand() * Math.PI * 2;
            animGroup.add(tuft);
        }

        // Optional timber post-and-rail border fence + wrought-iron bollard lantern
        if (hasFenceAndLanterns) {
            const fx = sgn * L.fenceX;
            for (const pz of [-2.0, 0, 2.0]) {
                const post = makeMesh(`fence_post_${tag}_${pz}`, postGeo, matTimber);
                post.position.set(fx, L.vergeH + 0.31, pz);
                animGroup.add(post);

                const collar = makeMesh(`fence_collar_${tag}_${pz}`, collarGeo, matMetal);
                collar.position.set(fx, L.vergeH + 0.025, pz);
                animGroup.add(collar);
            }
            const upperRail = markNamedPart(makeMesh(`fence_rail_top_${tag}`, railGeo, matTimber));
            upperRail.position.set(fx - sgn * 0.055, L.vergeH + 0.54, 0);
            animGroup.add(upperRail);

            const lowerRail = makeMesh(`fence_rail_mid_${tag}`, railGeo, matTimber);
            lowerRail.position.set(fx - sgn * 0.055, L.vergeH + 0.28, 0);
            animGroup.add(lowerRail);

            // Asymmetric bollard lantern mounted on stone plinth
            const lx = sgn * L.lanternX;
            const lz = -sgn * 1.35;
            const plinth = makeMesh(`lantern_plinth_${tag}`, plinthGeo, matCurb);
            plinth.position.set(lx, L.vergeH + 0.04, lz);
            animGroup.add(plinth);

            const lPost = markNamedPart(makeMesh(`bollard_lantern_${tag}`, lanternPostGeo, matMetal));
            lPost.position.set(lx, L.vergeH + 0.09, lz);
            animGroup.add(lPost);

            const lCore = makeMesh(`lantern_core_${tag}`, lanternCoreGeo, matGlow, false);
            lCore.position.set(lx, L.vergeH + 0.81, lz);
            animGroup.add(lCore);

            const lGlass = makeMesh(`lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
            lGlass.position.set(lx, L.vergeH + 0.81, lz);
            animGroup.add(lGlass);

            const lCap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matMetal);
            lCap.position.set(lx, L.vergeH + 0.89, lz);
            animGroup.add(lCap);
        }
    }

    // Asymmetric focal landmark: Low stone trail marker block + crisp 256px plaque decal
    const markerBlock = markNamedPart(makeMesh(
        'trail_marker_stone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.36, 0.22, 0.018, { segments: 2, smoothness: 2.3 })),
        matCurb
    ));
    markerBlock.position.set(L.pathW * 0.5 + L.curbW + 0.56, L.vergeH + 0.14, 0.55);
    animGroup.add(markerBlock);

    mountSurfaceDecal('trail_plaque_decal', markerBlock, matTrailDecal, [0.34, 0.22], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    drainGeo.dispose(); grateBarGeo.dispose(); copingGeo.dispose(); pebbleGeo.dispose();
    postGeo.dispose(); collarGeo.dispose(); railGeo.dispose(); plinthGeo.dispose();
    lanternPostGeo.dispose(); lanternCapGeo.dispose(); lanternCoreGeo.dispose(); lanternGlassGeo.dispose();

    addSocket('entry_port', animGroup, [0, L.deckH + L.crownH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH + L.crownH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(animGroup, { name: 'col_gravel_path_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (hasFenceAndLanterns) {
        addCollider({
            name: 'col_fence_l', type: 'box', parentNode: animGroup,
            center: [L.fenceX, L.vergeH + 0.35, 0], halfExtents: [0.10, 0.36, L.snap * 0.5], layer: 'architecture'
        });
        addCollider({
            name: 'col_fence_r', type: 'box', parentNode: animGroup,
            center: [-L.fenceX, L.vergeH + 0.35, 0], halfExtents: [0.10, 0.36, L.snap * 0.5], layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}