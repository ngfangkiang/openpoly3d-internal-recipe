// Asset: stepping_stone_path | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi garden stepping stone path with S-curve flagstones, river pebbles, grass tufts, and optional stone lantern & timber edging.
// Blueprint: Nature Structure (static_diorama) · bottom-only alignment · 4 colorways + night lantern glow

export const meta = {
    id: 'stepping_stone_path',
    name: 'Stepping Stone Path',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_walkway', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['path', 'stepping_stone', 'garden', 'scatter', 'nature', 'stone', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_garden', options: ['mossy_garden', 'autumn_creek', 'zen_pebble', 'moonlit_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pathLength: { type: 'number', group: 'proportion', default: 2.4, min: 1.8, max: 3.0, step: 0.3 },
        stoneCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 7, step: 1 },
        hasLanternAndBorders: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mossy Garden Path', values: { colorway: 'mossy_garden', accentColor: '', pathLength: 2.4, stoneCount: 5, hasLanternAndBorders: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Zen Stepping Trail', values: { colorway: 'zen_pebble', accentColor: '', pathLength: 1.8, stoneCount: 4, hasLanternAndBorders: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Autumn Walk', values: { colorway: 'autumn_creek', accentColor: '', pathLength: 3.0, stoneCount: 7, hasLanternAndBorders: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Lantern Path', values: { colorway: 'moonlit_ruin', accentColor: '#FF9E2C', pathLength: 2.4, stoneCount: 6, hasLanternAndBorders: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Creek Stones', values: { colorway: 'autumn_creek', accentColor: '#FF6E8A', pathLength: 2.7, stoneCount: 5, hasLanternAndBorders: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mossy_garden_lantern', 'wooden_garden_arch', 'stone_well_diorama', 'wildflower_meadow_clump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, makeSmoothBlob, makeImplicitBlob,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeFoliageAlphaTexture, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_garden', 'autumn_creek', 'zen_pebble', 'moonlit_ruin'], 'mossy_garden');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pathLength = clamp(options.pathLength, 1.8, 3.0, 2.4);
    const stoneCount = clampInt(options.stoneCount, 4, 7, 5);
    const hasLanternAndBorders = options.hasLanternAndBorders !== undefined ? Boolean(options.hasLanternAndBorders) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pathLength, stoneCount, hasLanternAndBorders, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_garden: {
            soil: '#5E4430', turf: '#56A846', moss: '#3E8A3B',
            stone: '#8B939C', stoneAlt: '#737B85', pebble: '#606B75',
            timber: '#8A5B34', blossom: '#FF8AA8', glow: '#FF9E2C'
        },
        autumn_creek: {
            soil: '#5A3D2B', turf: '#7E963C', moss: '#B86E2E',
            stone: '#9A8E80', stoneAlt: '#7E7266', pebble: '#635C56',
            timber: '#6E4726', blossom: '#F0A83C', glow: '#FF9632'
        },
        zen_pebble: {
            soil: '#6A5B4B', turf: '#C8BFA8', moss: '#4F8B4A',
            stone: '#7A838E', stoneAlt: '#5D6670', pebble: '#4A525C',
            timber: '#7A5432', blossom: '#F2DCE2', glow: '#FFD27A'
        },
        moonlit_ruin: {
            soil: '#3D3B46', turf: '#3A6B5C', moss: '#2B5650',
            stone: '#7C8698', stoneAlt: '#5C6578', pebble: '#4B5364',
            timber: '#52443C', blossom: '#90D8FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_garden;
    const glowHex = resolveHex(accentColor, pal.glow);
    const blossomHex = resolveHex(accentColor, pal.blossom);

    const L = strictLayout({
        S,
        bedW: 1.56 * S,
        bedH: 0.14 * S,
        bedD: pathLength * S,
        turfH: 0.08 * S,
        turfTopY: (0.14 + 0.08 - 0.024) * S,
        pathSpan: (pathLength - 0.42) * S,
        curveAmp: 0.24 * S,
        stoneH: 0.085 * S,
        stoneEmbed: 0.028 * S,
        lanternX: 0.48 * S,
        lanternZ: -pathLength * 0.20 * S,
        lanternH: 0.72 * S,
        boulderX: -0.49 * S,
        boulderZ: pathLength * 0.26 * S,
        stoneCount,
        hasLanternAndBorders
    });

    const matSoil = makeMat('mat_path_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.01, microKind: 'stone', weathering: 'subtle'
    });
    const matTurf = makeMat('mat_path_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.85, metalness: 0.02, aoBottom: 0.68, aoTop: 1.04
    });
    const matMoss = makeMat('mat_path_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, aoBottom: 0.64, aoTop: 1.05
    });
    const matStone = makeMat('mat_path_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneAlt = makeMat('mat_path_stone_alt', 'secondary_trim', {
        color: pal.stoneAlt, roughness: 0.80, metalness: 0.03, microKind: 'stone'
    });
    const matPebble = makeMat('mat_path_pebble', 'stone_mineral', {
        color: pal.pebble, roughness: 0.36, metalness: 0.06
    });
    const matTimber = makeMat('mat_path_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_path_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBlossom = makeMat('mat_path_blossom', 'cloth_accent', {
        color: blossomHex, roughness: 0.42, metalness: 0.04
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 42, baseColor: pal.moss, tipColor: pal.turf
    });
    const matGrassCard = makeMat('mat_path_grass_tuft', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.78, metalness: 0.02, aoBottom: 0.48, aoTop: 1.02
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_garden;
        const g = rHex(applied.accentColor, p.glow);
        const b = rHex(applied.accentColor, p.blossom);
        if (matByName.mat_path_soil) matByName.mat_path_soil.color.set(p.soil);
        if (matByName.mat_path_turf) matByName.mat_path_turf.color.set(p.turf);
        if (matByName.mat_path_moss) matByName.mat_path_moss.color.set(p.moss);
        if (matByName.mat_path_stone) matByName.mat_path_stone.color.set(p.stone);
        if (matByName.mat_path_stone_alt) matByName.mat_path_stone_alt.color.set(p.stoneAlt);
        if (matByName.mat_path_pebble) matByName.mat_path_pebble.color.set(p.pebble);
        if (matByName.mat_path_timber) matByName.mat_path_timber.color.set(p.timber);
        if (matByName.mat_path_blossom) matByName.mat_path_blossom.color.set(b);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    const evalPathX = (u) => Math.sin((u - 0.5) * Math.PI * 1.35) * L.curveAmp;

    // 1. Primary Diorama Earth Base & Turf Cap
    const earthBed = markNamedPart(makeMesh(
        'path_earth_bed',
        makeRoundedBox(L.bedW, L.bedH, L.bedD, 0.08 * S, 2, 2.35, 0.94),
        matSoil
    ));
    earthBed.position.set(0, L.bedH * 0.5, 0);
    animGroup.add(earthBed);

    const turfCap = markNamedPart(makeMesh(
        'path_turf_cap',
        makeRoundedBox(L.bedW - 0.08 * S, L.turfH, L.bedD - 0.08 * S, 0.065 * S, 2, 2.42, 0.96),
        matTurf
    ));
    turfCap.position.set(0, L.bedH + L.turfH * 0.5 - 0.024 * S, 0);
    animGroup.add(turfCap);

    // 2. Organic S-Curved Stepping Stone Slabs
    const stonePts = [];
    const heroIndex = Math.floor(stoneCount / 2);
    let heroStoneMesh = null;
    let heroStoneRadius = 0.24 * S;

    for (let i = 0; i < stoneCount; i++) {
        const u = stoneCount > 1 ? i / (stoneCount - 1) : 0.5;
        const sz = -L.pathSpan * 0.5 + u * L.pathSpan;
        const sx = evalPathX(u) + (rand() - 0.5) * 0.05 * S;
        const isHero = i === heroIndex;
        const rx = (isHero ? 0.30 : (0.22 + rand() * 0.06)) * S;
        const rz = (isHero ? 0.24 : (0.17 + rand() * 0.05)) * S;
        const thick = (isHero ? L.stoneH * 1.12 : L.stoneH * (0.90 + rand() * 0.20));

        const poly = [];
        const sides = 8;
        for (let k = 0; k < sides; k++) {
            const ang = (k / sides) * Math.PI * 2;
            const wobble = 0.86 + rand() * 0.22;
            poly.push([Math.cos(ang) * rx * wobble, Math.sin(ang) * rz * wobble]);
        }

        const slabGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(poly, thick, 0.020 * S, {
                axis: 'y', cornerRadius: 0.045 * S, cornerSegments: 2, bevelSegments: 2
            }),
            0.14
        );
        const slabMat = i % 2 === 0 ? matStone : matStoneAlt;
        const slab = markNamedPart(makeMesh(`stepping_stone_${i + 1}`, slabGeo, slabMat));
        const sy = L.turfTopY - L.stoneEmbed + thick * 0.5;
        slab.position.set(sx, sy, sz);
        slab.rotation.set(
            (rand() - 0.5) * 0.045,
            (rand() - 0.5) * 0.36,
            (rand() - 0.5) * 0.045
        );
        animGroup.add(slab);
        stonePts.push({ x: sx, z: sz, rx, rz, topY: sy + thick * 0.5 });

        if (isHero) {
            heroStoneMesh = slab;
            heroStoneRadius = Math.min(rx, rz);
        }
    }

    // Carved circular garden crest decal on the hero central stepping stone
    if (heroStoneMesh) {
        const crestMat = makeCanvasDecal('mat_stone_crest_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
            ctx2d.strokeStyle = 'rgba(54, 62, 70, 0.48)';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
            ctx2d.stroke();
            for (let p = 0; p < 6; p++) {
                const a = (p / 6) * Math.PI * 2;
                ctx2d.beginPath();
                ctx2d.ellipse(cx + Math.cos(a) * r * 0.36, cy + Math.sin(a) * r * 0.36, r * 0.22, r * 0.11, a, 0, Math.PI * 2);
                ctx2d.fillStyle = 'rgba(68, 92, 66, 0.34)';
                ctx2d.fill();
            }
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
            ctx2d.fillStyle = 'rgba(54, 62, 70, 0.42)';
            ctx2d.fill();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.82, metalness: 0.02 });
        const decalDiam = heroStoneRadius * 1.38;
        mountSurfaceDecal('hero_stone_carving', heroStoneMesh, crestMat, [decalDiam, decalDiam], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
        });
    }

    // 3. Smooth River Pebbles nestled between stones & along edges
    const pebbleGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.56, scaleZ: 1.05, seed: 19 });
    let pebIdx = 0;
    for (let i = 0; i < stonePts.length - 1; i++) {
        const a = stonePts[i], b = stonePts[i + 1];
        const mx = (a.x + b.x) * 0.5;
        const mz = (a.z + b.z) * 0.5;
        for (const side of [-1, 1]) {
            pebIdx++;
            const px = clamp(mx + side * (0.24 + rand() * 0.10) * S, -L.bedW * 0.42, L.bedW * 0.42, mx);
            const pz = clamp(mz + (rand() - 0.5) * 0.10 * S, -L.bedD * 0.43, L.bedD * 0.43, mz);
            const ps = 0.78 + rand() * 0.52;
            const peb = makeMesh(`river_pebble_${pebIdx}`, pebbleGeo, matPebble);
            peb.position.set(px, L.turfTopY + 0.012 * S * ps, pz);
            peb.scale.set(ps, ps, ps);
            peb.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
            animGroup.add(peb);
        }
    }
    pebbleGeo.dispose();

    // 4. Sculpted Moss Cushions, Corner Boulder & Grass Tufts
    const mossGeo = makeSmoothBlob(0.16 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.32, scaleY: 0.42, scaleZ: 1.15, seed: 31 });
    const mossCoords = [
        [-0.46 * S, -L.bedD * 0.30, 1.05],
        [0.44 * S, L.bedD * 0.24, 1.12],
        [-0.44 * S, 0.02 * S, 0.88],
        [0.46 * S, -L.bedD * 0.34, 0.85],
        [0.42 * S, L.bedD * 0.02, 0.92]
    ];
    for (const [idx, [mx, mz, ms]] of mossCoords.entries()) {
        const cushion = makeMesh(`moss_cushion_${idx + 1}`, mossGeo, matMoss);
        cushion.position.set(mx, L.turfTopY + 0.014 * S, mz);
        cushion.scale.set(ms, ms, ms);
        cushion.rotation.y = rand() * Math.PI * 2;
        animGroup.add(cushion);
    }
    mossGeo.dispose();

    const boulderGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeImplicitBlob([
            { op: 'add', pos: [0, 0.06 * S, 0], r: 0.16 * S },
            { op: 'add', pos: [0.09 * S, 0.02 * S, 0.04 * S], r: 0.12 * S },
            { op: 'add', pos: [-0.07 * S, 0.04 * S, -0.05 * S], r: 0.11 * S },
            { op: 'sub', pos: [0.04 * S, 0.16 * S, 0.08 * S], r: 0.07 * S }
        ], { resolution: 16, blend: 0.08 * S, noiseAmp: 0.015 * S, seed: 73 })),
        0.12
    );
    const cornerBoulder = markNamedPart(makeMesh('path_corner_boulder', boulderGeo, matStoneAlt));
    cornerBoulder.position.set(L.boulderX, L.turfTopY + 0.055 * S, L.boulderZ);
    cornerBoulder.rotation.y = 0.55;
    animGroup.add(cornerBoulder);

    const grassSpots = [
        [-0.52 * S, -L.bedD * 0.24],
        [0.50 * S, L.bedD * 0.30],
        [-0.50 * S, L.bedD * 0.14],
        [0.48 * S, L.bedD * 0.08],
        [-0.48 * S, -L.bedD * 0.04]
    ];
    for (const [gi, [gx, gz]] of grassSpots.entries()) {
        const tuft = makeGroundFoliageClump(`grass_tuft_${gi + 1}`, matGrassCard, {
            blades: 5, width: 0.16 * S, height: 0.18 * S, tiltDeg: 24, shadow: false
        });
        tuft.position.set(gx, L.turfTopY - 0.012 * S, gz);
        tuft.rotation.y = gi * 1.15;
        animGroup.add(tuft);
    }

    // 5. Optional Asymmetric Miniature Stone Garden Lantern, Timber Border Stakes & Blossoms
    let lanternGroup = null;
    if (hasLanternAndBorders) {
        lanternGroup = markNamedPart(makeGroup('garden_lantern'));
        lanternGroup.position.set(L.lanternX, L.turfTopY - 0.016 * S, L.lanternZ);
        animGroup.add(lanternGroup);

        const basePlinth = makeMesh(
            'lantern_base_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.075 * S, 0.28 * S, 0.022 * S, 2, 2.45, 0.90)),
            matStoneAlt
        );
        basePlinth.position.set(0, 0.0375 * S, 0);
        lanternGroup.add(basePlinth);

        const postGeo = makeLatheProfile([
            [0, 0.055 * S],
            [0.082 * S, 0.055 * S],
            [0.072 * S, 0.11 * S],
            [0.054 * S, 0.22 * S],
            [0.068 * S, 0.31 * S],
            [0.095 * S, 0.34 * S],
            [0, 0.34 * S]
        ], 10);
        const lanternPost = makeMesh('lantern_post', postGeo, matStone);
        lanternGroup.add(lanternPost);

        const fireboxFloor = makeMesh(
            'lantern_firebox_floor',
            makeRoundedBox(0.24 * S, 0.045 * S, 0.24 * S, 0.014 * S, 2, 2.45),
            matStoneAlt
        );
        fireboxFloor.position.set(0, 0.355 * S, 0);
        lanternGroup.add(fireboxFloor);

        const lanternCore = markNamedPart(makeMesh(
            'lantern_glow_core',
            makeRoundedBox(0.115 * S, 0.15 * S, 0.115 * S, 0.02 * S, 2, 2.5),
            matGlow,
            false
        ));
        lanternCore.position.set(0, 0.45 * S, 0);
        lanternGroup.add(lanternCore);

        const pillarOffset = 0.086 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `lantern_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [sx * pillarOffset, 0.365 * S, sz * pillarOffset],
                    [sx * pillarOffset, 0.545 * S, sz * pillarOffset],
                    0.017 * S,
                    matStone,
                    { parent: lanternGroup, embed: 0.012 * S, radialSeg: 6 }
                );
            }
        }

        const lanternRoof = markNamedPart(makeMesh(
            'lantern_flared_roof',
            makeFlaredRoof(0.36 * S, 0.15 * S, 0.36 * S, 0.045 * S, 0.032 * S, { ridgeAxis: 'x' }),
            matStoneAlt
        ));
        lanternRoof.position.set(0, 0.535 * S, 0);
        lanternGroup.add(lanternRoof);

        const brassCollarGeo = makeLatheProfile([
            [0, 0.675 * S],
            [0.052 * S, 0.675 * S],
            [0.056 * S, 0.695 * S],
            [0.046 * S, 0.71 * S],
            [0, 0.71 * S]
        ], 10);
        const brassCollar = makeMesh('lantern_brass_collar', brassCollarGeo, matBrass);
        lanternGroup.add(brassCollar);

        const finialGeo = makeLatheProfile([
            [0, 0.702 * S],
            [0.036 * S, 0.702 * S],
            [0.044 * S, 0.735 * S],
            [0.024 * S, 0.77 * S],
            [0, 0.79 * S]
        ], 10);
        const lanternFinial = makeMesh('lantern_finial', finialGeo, matStone);
        lanternGroup.add(lanternFinial);

        // Asymmetric curved row of chunky timber border stakes on the opposite (-X) flank
        const stakeCount = 5;
        const stakePositions = [];
        for (let s = 0; s < stakeCount; s++) {
            const t = s / (stakeCount - 1);
            const sz = -L.bedD * 0.34 + t * L.bedD * 0.52;
            const sx = -L.bedW * 0.40 - Math.sin(t * Math.PI) * 0.04 * S;
            const sh = (0.20 + (s % 2 === 0 ? 0.045 : 0.01)) * S;
            const stake = makeMesh(
                `border_stake_${s + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, sh, 0.082 * S, 0.022 * S, 2, 2.45, 0.92)),
                matTimber
            );
            stake.position.set(sx, L.turfTopY - 0.022 * S + sh * 0.5, sz);
            stake.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.18, (rand() - 0.5) * 0.06);
            animGroup.add(stake);
            stakePositions.push([sx, L.turfTopY + sh * 0.58, sz]);
        }

        for (let s = 0; s < stakePositions.length - 1; s++) {
            makeStrutBetween(
                `border_rail_${s + 1}`,
                stakePositions[s],
                stakePositions[s + 1],
                0.022 * S,
                matTimber,
                { parent: animGroup, embed: 0.022 * S, radialSeg: 7 }
            );
        }

        // Stylized vinyl garden blossoms nestled in the moss cushions
        const petalGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.15, scaleY: 0.58, scaleZ: 1.15, seed: 55 });
        const budGeo = makeSmoothBlob(0.024 * S, { wSeg: 7, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: 61 });
        const flowerSpots = [
            [0.44 * S, L.bedD * 0.24, 0.072 * S],
            [-0.45 * S, -L.bedD * 0.28, 0.068 * S],
            [0.39 * S, -L.bedD * 0.08, 0.056 * S]
        ];
        for (const [fi, [fx, fz, fyOff]] of flowerSpots.entries()) {
            const bloom = makeMesh(`garden_blossom_${fi + 1}`, petalGeo, matBlossom);
            bloom.position.set(fx, L.turfTopY + fyOff, fz);
            bloom.rotation.y = fi * 0.9;
            const center = makeMesh(`garden_blossom_bud_${fi + 1}`, budGeo, matBrass);
            center.position.set(fx, L.turfTopY + fyOff + 0.018 * S, fz);
            animGroup.add(bloom, center);
        }
        petalGeo.dispose();
        budGeo.dispose();
    }

    // 6. Standard Sockets & Colliders
    addSocket('entry_port', animGroup, [0, L.turfTopY, -L.bedD * 0.5], [0, Math.PI, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('exit_port', animGroup, [0, L.turfTopY, L.bedD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.turfTopY + L.stoneH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([earthBed, turfCap], { name: 'col_path_ground', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (lanternGroup) {
        addAutoCollider(lanternGroup, { name: 'col_garden_lantern', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}