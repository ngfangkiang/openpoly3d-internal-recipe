// Asset: modular_gravel_path_curve | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// 2.0m x 2.0m grid-locked 90-degree curved gravel path tile with cobble edging, flagstones, foliage & optional trail lantern.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center (locked)

export const meta = {
    id: 'modular_gravel_path_curve',
    name: 'Modular Gravel Path Curve',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_terrain_2m', 'tiling_surface', 'path_curve_90'],
    sceneTags: ['terrain', 'modular', 'gravel', 'path', 'curve', 'nature', 'tile'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_gravel', options: ['meadow_gravel', 'autumn_trail', 'alpine_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pathWidth: { type: 'number', group: 'proportion', default: 0.88, min: 0.72, max: 1.04, step: 0.08 },
        borderStoneCount: { type: 'number', group: 'structure', default: 10, min: 6, max: 14, step: 2 },
        hasTrailLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Meadow Gravel Curve', values: { colorway: 'meadow_gravel', accentColor: '', pathWidth: 0.88, borderStoneCount: 10, hasTrailLantern: true, nightMode: false } },
        compact_min: { label: 'Narrow Bare Trail', values: { colorway: 'meadow_gravel', accentColor: '', pathWidth: 0.72, borderStoneCount: 6, hasTrailLantern: false, nightMode: false } },
        grand_max: { label: 'Wide Cobble Autumn', values: { colorway: 'autumn_trail', accentColor: '', pathWidth: 1.04, borderStoneCount: 14, hasTrailLantern: true, nightMode: false } },
        night_or_state: { label: 'Alpine Night Lantern', values: { colorway: 'alpine_slate', accentColor: '#FF9E2C', pathWidth: 0.88, borderStoneCount: 12, hasTrailLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Open Autumn Bend', values: { colorway: 'autumn_trail', accentColor: '#00E5FF', pathWidth: 0.96, borderStoneCount: 8, hasTrailLantern: false, nightMode: false } }
    },
    relatedAssets: [
        'modular_gravel_path_straight',
        'modular_gravel_path_t_junction',
        'modular_gravel_path_crossroad',
        'modular_grass_meadow_tile'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeLoftSurface, makeSmoothBlob, makeLatheProfile,
        makeStrutBetween, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_gravel', 'autumn_trail', 'alpine_slate'], 'meadow_gravel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pathWidth = clamp(options.pathWidth, 0.72, 1.04, 0.88);
    const borderStoneCount = clampInt(options.borderStoneCount, 6, 14, 10);
    const hasTrailLantern = options.hasTrailLantern !== undefined ? Boolean(options.hasTrailLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pathWidth, borderStoneCount, hasTrailLantern, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        meadow_gravel: {
            soil: '#6E4F37', turf: '#56A846', turfTip: '#84C95E',
            gravel: '#B8AD9B', gravelCrown: '#CFC5B4', stone: '#7A828E',
            wood: '#8C5B34', metal: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C'
        },
        autumn_trail: {
            soil: '#62412C', turf: '#B6833A', turfTip: '#D8A852',
            gravel: '#A9957E', gravelCrown: '#C5B39E', stone: '#7C746B',
            wood: '#6E4726', metal: '#3C3A38', brass: '#D9A043', glow: '#FF8C32'
        },
        alpine_slate: {
            soil: '#52565E', turf: '#47865B', turfTip: '#6FA97D',
            gravel: '#8B949E', gravelCrown: '#ABB4BE', stone: '#5F6975',
            wood: '#7A5438', metal: '#323A44', brass: '#C9A86A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_gravel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 2.0,
        halfSnap: 1.0,
        soilH: 0.16,
        turfH: 0.08,
        turfTopY: 0.24,
        pathThick: 0.055,
        pathTopY: 0.275,
        pathW: pathWidth,
        rCenter: 1.0,
        rInner: 1.0 - pathWidth * 0.5,
        rOuter: 1.0 + pathWidth * 0.5,
        lanternX: -0.58,
        lanternZ: -0.56,
        lanternPostH: 0.72,
        markerX: -0.66,
        markerZ: 0.20,
        smooth: roleProfile.smoothness || 2.45
    });

    const matSoil = makeMat('mat_terrain_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matTurf = makeMat('mat_terrain_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth'
    });
    const matGravel = makeMat('mat_gravel_bed', 'stone_mineral', {
        color: pal.gravel, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matGravelCrown = makeMat('mat_gravel_crown', 'stone_mineral', {
        color: pal.gravelCrown, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_cobble_stone', 'secondary_trim', {
        color: pal.stone, roughness: 0.78, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matWood = makeMat('mat_trail_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matMetal = makeMat('mat_lantern_iron', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D8F1FF', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 128, baseColor: pal.turf, tipColor: pal.turfTip
    });
    const matFoliage = makeMat('mat_grass_tuft', 'cloth_accent', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35,
        roughness: 0.78, metalness: 0.02, side: THREE.DoubleSide, aoBottom: 0.48
    });

    const signDecalMat = makeCanvasDecal('mat_trail_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#EBD9B7';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#4B321E';
        ctx.beginPath();
        ctx.moveTo(w * 0.20, h * 0.50);
        ctx.lineTo(w * 0.58, h * 0.50);
        ctx.lineTo(w * 0.58, h * 0.32);
        ctx.lineTo(w * 0.82, h * 0.50);
        ctx.lineTo(w * 0.58, h * 0.68);
        ctx.lineTo(w * 0.58, h * 0.50);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('TRAIL', w * 0.42, h * 0.34, w * 0.54);
    }, { width: 256, height: 128, roughness: 0.74, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_gravel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_terrain_soil) matByName.mat_terrain_soil.color.set(p.soil);
        if (matByName.mat_terrain_turf) matByName.mat_terrain_turf.color.set(p.turf);
        if (matByName.mat_gravel_bed) matByName.mat_gravel_bed.color.set(p.gravel);
        if (matByName.mat_gravel_crown) matByName.mat_gravel_crown.color.set(p.gravelCrown);
        if (matByName.mat_cobble_stone) matByName.mat_cobble_stone.color.set(p.stone);
        if (matByName.mat_trail_wood) matByName.mat_trail_wood.color.set(p.wood);
        if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.metal);
        if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // 1. Primary 2.0m x 2.0m grid-locked terrain base & turf slab (flat X/Z seams)
    const soilBase = markNamedPart(makeMesh(
        'terrain_soil_base',
        makeRoundedBox(L.snap, L.soilH, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matSoil
    ));
    soilBase.position.set(0, L.soilH * 0.5, 0);
    animGroup.add(soilBase);

    const turfSlab = markNamedPart(makeMesh(
        'terrain_turf_top',
        makeRoundedBox(L.snap, L.turfH, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matTurf
    ));
    turfSlab.position.set(0, L.soilH + L.turfH * 0.5, 0);
    animGroup.add(turfSlab);

    // 2. 90-degree curved gravel path bed & crowned center ribbon (C = (+1, +1), R = 1.0)
    const arcPts = [];
    const arcSteps = 16;
    for (let i = 0; i <= arcSteps; i++) {
        const theta = Math.PI + (i / arcSteps) * (Math.PI * 0.5);
        arcPts.push([L.halfSnap + L.rCenter * Math.cos(theta), L.turfTopY + 0.008, L.halfSnap + L.rCenter * Math.sin(theta)]);
    }

    const halfW = L.pathW * 0.5;
    const bedProfile = [
        [-0.022, -halfW - 0.016],
        [0.006, -halfW],
        [0.022, -halfW + 0.036],
        [0.030, 0],
        [0.022, halfW - 0.036],
        [0.006, halfW],
        [-0.022, halfW + 0.016]
    ];
    const gravelBedGeo = makeLoftSurface(
        arcPts,
        [{ t: 0, profile: bedProfile, scale: 1 }, { t: 1, profile: bedProfile, scale: 1 }],
        { tubularSeg: 18, radialSeg: bedProfile.length, normalHint: [0, 1, 0], smoothCapNormals: false }
    );
    const gravelBed = markNamedPart(makeMesh('gravel_path_bed', gravelBedGeo, matGravel));
    animGroup.add(gravelBed);

    const crownHalfW = L.pathW * 0.30;
    const crownProfile = [
        [0.018, -crownHalfW],
        [0.034, -crownHalfW * 0.72],
        [0.039, 0],
        [0.034, crownHalfW * 0.72],
        [0.018, crownHalfW]
    ];
    const crownGeo = makeLoftSurface(
        arcPts,
        [{ t: 0, profile: crownProfile, scale: 1 }, { t: 1, profile: crownProfile, scale: 1 }],
        { tubularSeg: 16, radialSeg: crownProfile.length, normalHint: [0, 1, 0], smoothCapNormals: false }
    );
    const gravelCrown = markNamedPart(makeMesh('gravel_path_crown', crownGeo, matGravelCrown));
    animGroup.add(gravelCrown);

    // 3. Curved cobble border stones along outer & inner edges (clamped inside +/-0.92m)
    const outerCount = Math.ceil(borderStoneCount * 0.6);
    const innerCount = Math.max(2, borderStoneCount - outerCount);
    const cobbleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.085, 0.16, 0.024, 1, 2.35));

    for (let i = 0; i < outerCount; i++) {
        const u = (i + 0.5) / outerCount;
        const theta = Math.PI + (0.08 + u * 0.84) * (Math.PI * 0.5);
        const rEdge = L.rOuter + 0.035;
        const sx = clamp(L.halfSnap + rEdge * Math.cos(theta), -0.90, 0.90, 0);
        const sz = clamp(L.halfSnap + rEdge * Math.sin(theta), -0.90, 0.90, 0);
        const stone = makeMesh(`border_stone_out_${i + 1}`, cobbleGeo, matStone);
        const scaleY = 0.88 + rand() * 0.28;
        stone.scale.set(0.92 + rand() * 0.18, scaleY, 0.90 + rand() * 0.22);
        stone.position.set(sx, L.turfTopY + 0.022 * scaleY, sz);
        stone.rotation.set((rand() - 0.5) * 0.08, -theta + (rand() - 0.5) * 0.10, (rand() - 0.5) * 0.08);
        animGroup.add(stone);
    }

    for (let i = 0; i < innerCount; i++) {
        const u = (i + 0.5) / innerCount;
        const theta = Math.PI + (0.14 + u * 0.72) * (Math.PI * 0.5);
        const rEdge = Math.max(0.32, L.rInner - 0.035);
        const sx = clamp(L.halfSnap + rEdge * Math.cos(theta), -0.90, 0.90, 0.5);
        const sz = clamp(L.halfSnap + rEdge * Math.sin(theta), -0.90, 0.90, 0.5);
        const stone = makeMesh(`border_stone_in_${i + 1}`, cobbleGeo, matStone);
        const scaleY = 0.84 + rand() * 0.24;
        stone.scale.set(0.84 + rand() * 0.16, scaleY, 0.82 + rand() * 0.18);
        stone.position.set(sx, L.turfTopY + 0.020 * scaleY, sz);
        stone.rotation.set((rand() - 0.5) * 0.08, -theta + (rand() - 0.5) * 0.10, (rand() - 0.5) * 0.08);
        animGroup.add(stone);
    }
    cobbleGeo.dispose();

    // 4. Sculpted flagstones along the gravel path centerline
    const flagGeo = makeSmoothBlob(0.14, { wSeg: 8, hSeg: 6, amp: 0.014, freq: 2.2, scaleX: 1.12, scaleY: 0.22, scaleZ: 0.86, seed: 19 });
    for (let i = 0; i < 5; i++) {
        const theta = Math.PI + (0.14 + (i / 4) * 0.72) * (Math.PI * 0.5);
        const rOff = (i % 2 === 0 ? 1 : -1) * 0.07;
        const fx = L.halfSnap + (L.rCenter + rOff) * Math.cos(theta);
        const fz = L.halfSnap + (L.rCenter + rOff) * Math.sin(theta);
        const flag = makeMesh(`path_flagstone_${i + 1}`, flagGeo, matStone);
        flag.position.set(fx, L.pathTopY - 0.008, fz);
        flag.rotation.set((rand() - 0.5) * 0.04, -theta + 0.2 * (i % 2 === 0 ? 1 : -1), (rand() - 0.5) * 0.04);
        animGroup.add(flag);
    }
    flagGeo.dispose();

    // 5. Inner corner mossy boulder pair + outer trail mile-marker stone
    const innerBoulderA = markNamedPart(makeMesh(
        'corner_boulder_main',
        makeSmoothBlob(0.11, { wSeg: 8, hSeg: 6, amp: 0.018, freq: 2.4, scaleX: 1.15, scaleY: 0.78, scaleZ: 0.96, seed: 41 }),
        matStone
    ));
    innerBoulderA.position.set(0.76, L.turfTopY + 0.055, 0.76);
    innerBoulderA.rotation.set(0.06, 0.65, -0.04);
    animGroup.add(innerBoulderA);

    const innerBoulderB = makeMesh(
        'corner_boulder_small',
        makeSmoothBlob(0.065, { wSeg: 7, hSeg: 5, amp: 0.012, freq: 2.8, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.15, seed: 53 }),
        matStone
    );
    innerBoulderB.position.set(0.64, L.turfTopY + 0.032, 0.82);
    innerBoulderB.rotation.set(-0.04, 1.4, 0.05);
    animGroup.add(innerBoulderB);

    const markerStone = markNamedPart(makeMesh(
        'trail_marker_stone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.26, 0.12, 0.028, { segments: 1, smoothness: 2.4, taper: 0.86 })),
        matStone
    ));
    markerStone.position.set(L.markerX, L.turfTopY + 0.11, L.markerZ);
    markerStone.rotation.set(0.03, 0.42, -0.02);
    animGroup.add(markerStone);

    // 6. Loose gravel pebbles & grounded grass clumps across meadow margins
    const pebbleGeo = makeSmoothBlob(0.032, { wSeg: 6, hSeg: 5, amp: 0.005, freq: 2.6, scaleX: 1.2, scaleY: 0.55, scaleZ: 0.92, seed: 77 });
    const pebbleCoords = [
        [-0.42, 0.72], [-0.28, -0.34], [0.22, -0.58], [0.58, -0.44],
        [-0.74, -0.14], [-0.16, -0.74], [0.76, 0.58], [-0.46, 0.48]
    ];
    for (let i = 0; i < pebbleCoords.length; i++) {
        const [px, pz] = pebbleCoords[i];
        const peb = makeMesh(`gravel_pebble_${i + 1}`, pebbleGeo, i % 2 === 0 ? matGravelCrown : matStone);
        const ps = 0.75 + rand() * 0.55;
        peb.scale.set(ps, ps * 0.85, ps);
        peb.position.set(px, L.turfTopY + 0.012, pz);
        peb.rotation.set(0, rand() * Math.PI * 2, 0);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const grassPositions = [
        [-0.80, -0.74], [-0.76, 0.58], [0.36, -0.78], [0.80, 0.64]
    ];
    for (let i = 0; i < grassPositions.length; i++) {
        const [gx, gz] = grassPositions[i];
        const tuft = makeGroundFoliageClump(`meadow_grass_tuft_${i + 1}`, matFoliage, {
            blades: 6, width: 0.18, height: 0.16 + (i % 2) * 0.04, tiltDeg: 24, shadow: false
        });
        tuft.position.set(gx, L.turfTopY - 0.01, gz);
        tuft.rotation.y = i * 1.15;
        animGroup.add(tuft);
    }

    // 7. Hero Asymmetric Focal Accent: Wooden Trail Bollard Lantern + Trail Signboard
    let lanternGroup = null;
    if (hasTrailLantern) {
        lanternGroup = makeGroup('trail_lantern_assembly');
        lanternGroup.position.set(L.lanternX, L.turfTopY, L.lanternZ);
        lanternGroup.rotation.y = 0.78;
        animGroup.add(lanternGroup);

        const lPlinth = markNamedPart(makeMesh(
            'lantern_stone_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.09, 0.24, 0.022, { segments: 1, smoothness: 2.4, taper: 0.90 })),
            matStone
        ));
        lPlinth.position.set(0, 0.03, 0);
        lanternGroup.add(lPlinth);

        const lPost = markNamedPart(makeMesh(
            'lantern_timber_post',
            makeRoundedBox(0.13, L.lanternPostH, 0.13, 0.022, { segments: 1, smoothness: 2.4, taper: 0.88 }),
            matWood
        ));
        lPost.position.set(0, 0.06 + L.lanternPostH * 0.5, 0);
        lanternGroup.add(lPost);

        const capBaseY = 0.06 + L.lanternPostH;
        const lCollar = markNamedPart(makeMesh(
            'lantern_brass_collar',
            makeLatheProfile([[0, 0], [0.095, 0], [0.105, 0.025], [0.085, 0.055], [0, 0.055]], 12),
            matBrass
        ));
        lCollar.position.set(0, capBaseY - 0.015, 0);
        lanternGroup.add(lCollar);

        const lanternY = capBaseY + 0.115;
        const lCore = markNamedPart(makeMesh(
            'lantern_glow_core',
            makeRoundedBox(0.085, 0.115, 0.085, 0.022, 1, 2.5),
            matGlow, false
        ));
        lCore.position.set(0, lanternY, 0);
        lanternGroup.add(lCore);

        const lGlass = markNamedPart(makeMesh(
            'lantern_glass_housing',
            makeRoundedBox(0.145, 0.165, 0.145, 0.024, 1, 2.5),
            matGlass, false
        ));
        lGlass.position.set(0, lanternY, 0);
        lanternGroup.add(lGlass);

        for (const [cx, cz] of [[-0.072, -0.072], [0.072, -0.072], [-0.072, 0.072], [0.072, 0.072]]) {
            const strut = makeStrutBetween(
                `lantern_cage_strut_${cx > 0 ? 'p' : 'n'}_${cz > 0 ? 'p' : 'n'}`,
                [cx, capBaseY + 0.025, cz],
                [cx, capBaseY + 0.205, cz],
                0.012, matMetal, { embed: 0.012, radialSeg: 6, parent: lanternGroup }
            );
            lanternGroup.add(strut);
        }

        const lRoof = markNamedPart(makeMesh(
            'lantern_roof_cap',
            makeLatheProfile([
                [0, 0], [0.135, 0], [0.142, 0.022], [0.085, 0.065],
                [0.032, 0.105], [0.036, 0.125], [0.018, 0.148], [0, 0.155]
            ], 12),
            matMetal
        ));
        lRoof.position.set(0, capBaseY + 0.195, 0);
        lanternGroup.add(lRoof);

        const signPlank = markNamedPart(makeMesh(
            'trail_sign_plank',
            makeRoundedBox(0.32, 0.13, 0.034, 0.008, 1, 2.4),
            matWood
        ));
        signPlank.position.set(0.08, 0.52, 0.068);
        signPlank.rotation.z = -0.04;
        lanternGroup.add(signPlank);

        mountSurfaceDecal('trail_sign_face', signPlank, signDecalMat, [0.28, 0.105], {
            face: '+z', surfaceOffset: 0.0045, parent: signPlank
        });
    }

    // 8. Modular Path Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.pathTopY, L.halfSnap], [0, 0, 0], { accepts: ['path_port', 'road_port'] });
    addSocket('exit_port', animGroup, [L.halfSnap, L.pathTopY, 0], [0, Math.PI * 0.5, 0], { accepts: ['path_port', 'road_port'] });
    addSocket('tile_center', animGroup, [0, L.pathTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([soilBase, turfSlab], { name: 'col_terrain_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (lanternGroup) {
        addAutoCollider(lanternGroup, { name: 'col_trail_lantern', type: 'box', parentNode: animGroup, layer: 'prop' });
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