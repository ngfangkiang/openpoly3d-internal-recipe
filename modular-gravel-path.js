// Asset: modular_gravel_path | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (2x2m locked modular terrain tile) | Rig: static_diorama
// Features: recessed gravel bed, flagstones, pebbles, 3 border styles, asymmetric trail lantern & milestone

export const meta = {
    id: 'modular_gravel_path',
    name: 'Modular Gravel Path',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_terrain_2m', 'tiling_path', 'biome_scatter'],
    sceneTags: ['terrain', 'path', 'gravel', 'modular', 'nature', 'trail', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_pebble', options: ['meadow_pebble', 'autumn_trail', 'alpine_slate', 'coastal_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pathWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.92, max: 1.32, step: 0.10 },
        borderStyle: { type: 'select', group: 'structure', default: 'cobble_kerb', options: ['cobble_kerb', 'timber_edging', 'natural_grass'] },
        hasTrailLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Meadow Cobble Path', values: { colorway: 'meadow_pebble', accentColor: '', pathWidth: 1.12, borderStyle: 'cobble_kerb', hasTrailLantern: true, nightMode: false } },
        compact_min: { label: 'Narrow Natural Trail', values: { colorway: 'meadow_pebble', accentColor: '', pathWidth: 0.92, borderStyle: 'natural_grass', hasTrailLantern: false, nightMode: false } },
        grand_max: { label: 'Wide Alpine Causeway', values: { colorway: 'alpine_slate', accentColor: '', pathWidth: 1.32, borderStyle: 'cobble_kerb', hasTrailLantern: true, nightMode: false } },
        night_or_state: { label: 'Autumn Lantern Trail', values: { colorway: 'autumn_trail', accentColor: '#FF9E2C', pathWidth: 1.12, borderStyle: 'timber_edging', hasTrailLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Coastal Timber Walk', values: { colorway: 'coastal_sand', accentColor: '#00E5FF', pathWidth: 1.22, borderStyle: 'timber_edging', hasTrailLantern: false, nightMode: false } }
    },
    relatedAssets: ['modular_gravel_path_corner', 'modular_gravel_path_crossroad', 'modular_wooden_footbridge', 'stylized_trail_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeFaceted,
        makeStrutBetween, makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_pebble', 'autumn_trail', 'alpine_slate', 'coastal_sand'], 'meadow_pebble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pathWidth = clamp(options.pathWidth, 0.92, 1.32, 1.12);
    const borderStyle = pick(options.borderStyle, ['cobble_kerb', 'timber_edging', 'natural_grass'], 'cobble_kerb');
    const hasTrailLantern = options.hasTrailLantern !== undefined ? Boolean(options.hasTrailLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pathWidth, borderStyle, hasTrailLantern, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        meadow_pebble: {
            soil: '#6E5038', turf: '#56A846', turfTip: '#84CC5C', gravel: '#B4AA98',
            flagstone: '#8B877E', kerb: '#7A828E', wood: '#8B5E38', metal: '#3A414A',
            brass: '#D4A24C', glow: '#FF9E2C', flower: '#FFF6E5'
        },
        autumn_trail: {
            soil: '#5E422E', turf: '#B87434', turfTip: '#DDA14A', gravel: '#A89680',
            flagstone: '#847468', kerb: '#6D655E', wood: '#6E4726', metal: '#383C44',
            brass: '#D4A24C', glow: '#FF9E2C', flower: '#E85D4A'
        },
        alpine_slate: {
            soil: '#4F545C', turf: '#3D7A4E', turfTip: '#66A36E', gravel: '#8D95A0',
            flagstone: '#6B7482', kerb: '#545D6B', wood: '#70543E', metal: '#343A42',
            brass: '#C49A52', glow: '#FFE082', flower: '#DCEEFB'
        },
        coastal_sand: {
            soil: '#9A7D56', turf: '#72A852', turfTip: '#A4CC6E', gravel: '#DFC798',
            flagstone: '#C2B092', kerb: '#A69A86', wood: '#A27C56', metal: '#46505A',
            brass: '#D4A24C', glow: '#00E5FF', flower: '#FFF4D6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_pebble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 2.0,
        baseH: 0.20,
        turfH: 0.056,
        gravelH: 0.036,
        pathW: pathWidth,
        vergeW: (2.0 - pathWidth) * 0.5,
        smooth: roleProfile.smoothness || 2.4
    });

    const matSoil = makeMat('mat_path_soil', 'stone_mineral', { color: pal.soil, roughness: 0.91, metalness: 0.02, aoYRange: [0, L.baseH + L.turfH] });
    const matTurf = makeMat('mat_path_turf', 'primary_surface', { color: pal.turf, roughness: 0.85, metalness: 0.02, aoYRange: [0, L.baseH + L.turfH] });
    const matGravel = makeMat('mat_path_gravel', 'stone_mineral', { color: pal.gravel, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matFlagstone = makeMat('mat_path_flagstone', 'stone_mineral', { color: pal.flagstone, roughness: 0.86, metalness: 0.03 });
    const matKerb = makeMat('mat_path_kerb', 'stone_mineral', { color: pal.kerb, roughness: 0.84, metalness: 0.04 });
    const matWood = makeMat('mat_path_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark' });
    const matIron = makeMat('mat_path_iron', 'metal_hardware', { color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_path_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matFlower = makeMat('mat_path_flower', 'cloth_accent', { color: pal.flower, roughness: 0.48, metalness: 0.02 });
    const matGlow = makeMat('mat_path_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', { size: 128, baseColor: pal.turf, tipColor: pal.turfTip });
    const matGrassCard = makeMat('mat_path_grass_clump', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.82, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_pebble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_path_soil) matByName.mat_path_soil.color.set(p.soil);
        if (matByName.mat_path_turf) matByName.mat_path_turf.color.set(p.turf);
        if (matByName.mat_path_gravel) matByName.mat_path_gravel.color.set(p.gravel);
        if (matByName.mat_path_flagstone) matByName.mat_path_flagstone.color.set(p.flagstone);
        if (matByName.mat_path_kerb) matByName.mat_path_kerb.color.set(p.kerb);
        if (matByName.mat_path_wood) matByName.mat_path_wood.color.set(p.wood);
        if (matByName.mat_path_flower) matByName.mat_path_flower.color.set(p.flower);
        if (matByName.mat_path_lantern_glow) {
            matByName.mat_path_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_path_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_path_lantern_glow, g, 1.50);
        }
    });

    const soilBase = markNamedPart(makeMesh(
        'terrain_soil_base',
        makeRoundedBox(L.snap, L.baseH, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matSoil
    ));
    soilBase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(soilBase);

    const gravelY = L.baseH + L.gravelH;
    const turfY = L.baseH + L.turfH;

    const gravelBed = markNamedPart(makeMesh(
        'gravel_path_bed',
        makeRoundedBox(L.pathW, L.gravelH, L.snap, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matGravel
    ));
    gravelBed.position.set(0, L.baseH + L.gravelH * 0.5, 0);
    animGroup.add(gravelBed);

    const vergeGeo = makeRoundedBox(L.vergeW, L.turfH, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] });
    const vergeMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const verge = markNamedPart(makeMesh(`turf_verge_${tag}`, vergeGeo, matTurf));
        verge.position.set(sgn * (L.pathW * 0.5 + L.vergeW * 0.5), L.baseH + L.turfH * 0.5, 0);
        animGroup.add(verge);
        vergeMeshes.push(verge);
    }
    vergeGeo.dispose();

    const flagLayouts = [
        [-0.14, -0.70, 0.36, 0.26, 0.14],
        [0.16, -0.34, 0.32, 0.24, -0.20],
        [-0.08, 0.02, 0.38, 0.28, 0.08],
        [0.15, 0.38, 0.34, 0.24, -0.16],
        [-0.12, 0.72, 0.35, 0.25, 0.18]
    ];
    for (let i = 0; i < flagLayouts.length; i++) {
        const [fx, fz, fw, fd, fyaw] = flagLayouts[i];
        const clampedX = Math.max(-(L.pathW * 0.34), Math.min(L.pathW * 0.34, fx));
        const flagGeo = bakeConvexEdgeHighlight(makeRoundedBox(fw, 0.036, fd, 0.014, 2, 2.35));
        const flag = markNamedPart(makeMesh(`path_flagstone_${i + 1}`, flagGeo, i % 2 === 0 ? matFlagstone : matKerb));
        flag.position.set(clampedX, gravelY + 0.005, fz);
        flag.rotation.set((rand() - 0.5) * 0.04, fyaw, (rand() - 0.5) * 0.04);
        animGroup.add(flag);
    }

    const pebbleCoords = [
        [-0.36, -0.82, 0.062], [0.28, -0.78, 0.048], [0.38, -0.52, 0.055],
        [-0.32, -0.44, 0.044], [-0.40, -0.14, 0.058], [0.35, -0.10, 0.046],
        [-0.28, 0.22, 0.050], [0.36, 0.18, 0.060], [-0.38, 0.48, 0.052],
        [0.32, 0.62, 0.046], [0.26, 0.84, 0.056], [-0.30, 0.86, 0.042]
    ];
    const pebGeoLarge = makeSmoothBlob(0.055, { wSeg: 7, hSeg: 5, amp: 0.14, scaleX: 1.25, scaleY: 0.55, scaleZ: 1.05, seed: 11 });
    const pebGeoSmall = makeFaceted(makeSmoothBlob(0.042, { wSeg: 6, hSeg: 5, amp: 0.16, scaleX: 1.15, scaleY: 0.58, scaleZ: 0.95, seed: 23 }));
    for (let i = 0; i < pebbleCoords.length; i++) {
        const [px, pz, pr] = pebbleCoords[i];
        const cx = Math.max(-(L.pathW * 0.44), Math.min(L.pathW * 0.44, px * (L.pathW / 1.12)));
        const peb = makeMesh(`gravel_pebble_${i + 1}`, i % 2 === 0 ? pebGeoLarge : pebGeoSmall, i % 3 === 0 ? matKerb : matFlagstone);
        const s = pr / 0.050;
        peb.scale.set(s, s, s);
        peb.position.set(cx, gravelY + 0.004, pz);
        peb.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(peb);
    }
    pebGeoLarge.dispose();
    pebGeoSmall.dispose();

    const borderX = L.pathW * 0.5 + 0.036;
    if (borderStyle === 'cobble_kerb') {
        const kerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.088, 0.255, 0.022, 2, 2.35));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let k = 0; k < 6; k++) {
                const kz = -0.78 + k * 0.312;
                const kerb = makeMesh(`path_kerb_${tag}_${k + 1}`, kerbGeo, k % 2 === 0 ? matKerb : matFlagstone);
                kerb.position.set(sgn * borderX, turfY + 0.016 + (rand() - 0.5) * 0.008, kz);
                kerb.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.05);
                animGroup.add(kerb);
            }
        }
        kerbGeo.dispose();
    } else if (borderStyle === 'timber_edging') {
        const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.085, 0.84, 0.016, 2, 2.45));
        const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.115, 0.036, 0.006, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (const [bi, bz] of [[1, -0.46], [2, 0.46]]) {
                const beam = markNamedPart(makeMesh(`timber_edging_${tag}_${bi}`, beamGeo, matWood));
                beam.position.set(sgn * borderX, turfY + 0.022, bz);
                beam.rotation.y = (rand() - 0.5) * 0.02;
                animGroup.add(beam);
            }
            for (const [pi, pz] of [[1, -0.78], [2, -0.14], [3, 0.14], [4, 0.78]]) {
                const peg = makeMesh(`timber_peg_${tag}_${pi}`, pegGeo, matIron);
                peg.position.set(sgn * (borderX + 0.048), turfY + 0.034, pz);
                animGroup.add(peg);
            }
        }
        beamGeo.dispose();
        pegGeo.dispose();
    } else {
        const mossGeo = makeSmoothBlob(0.085, { wSeg: 8, hSeg: 6, amp: 0.15, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.45, seed: 31 });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let m = 0; m < 4; m++) {
                const mz = -0.70 + m * 0.46;
                const moss = makeMesh(`edge_moss_tuft_${tag}_${m + 1}`, mossGeo, matTurf);
                moss.position.set(sgn * (L.pathW * 0.5 + 0.02), turfY + 0.004, mz);
                moss.rotation.y = rand() * Math.PI;
                animGroup.add(moss);
            }
        }
        mossGeo.dispose();
    }

    const vergeCenterX = Math.min(0.84, L.pathW * 0.5 + L.vergeW * 0.52);
    const grassClumpSpots = [
        [vergeCenterX, -0.74], [vergeCenterX, 0.16], [vergeCenterX, 0.72],
        [-vergeCenterX, -0.68], [-vergeCenterX, -0.18], [-vergeCenterX, 0.76]
    ];
    for (let i = 0; i < grassClumpSpots.length; i++) {
        const [gx, gz] = grassClumpSpots[i];
        const clump = makeGroundFoliageClump(`verge_grass_${i + 1}`, matGrassCard, {
            blades: 5, width: 0.18, height: 0.15 + (i % 2) * 0.04, tiltDeg: 18
        });
        clump.position.set(gx, turfY - 0.012, gz);
        clump.rotation.y = rand() * Math.PI * 2;
        animGroup.add(clump);
    }

    const flowerGeo = makeSmoothBlob(0.028, { wSeg: 6, hSeg: 5, amp: 0.10, scaleX: 1.1, scaleY: 0.7, scaleZ: 1.1 });
    for (const [fi, fx, fz] of [[1, vergeCenterX - 0.04, 0.24], [2, vergeCenterX + 0.04, 0.12], [3, -vergeCenterX + 0.03, -0.60]]) {
        const fl = makeMesh(`verge_flower_${fi}`, flowerGeo, matFlower);
        fl.position.set(fx, turfY + 0.068, fz);
        animGroup.add(fl);
    }
    flowerGeo.dispose();

    const boulderX = Math.min(0.80, L.pathW * 0.5 + L.vergeW * 0.50);
    const milestoneGeo = makeFaceted(makeSmoothBlob(0.145, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 0.92, scaleY: 1.25, scaleZ: 0.85, seed: 47 }));
    const milestone = markNamedPart(makeMesh('trail_milestone_rock', bakeConvexEdgeHighlight(milestoneGeo), matKerb));
    milestone.position.set(boulderX, turfY + 0.11, -0.36);
    milestone.rotation.set(0.04, 0.35, -0.05);
    animGroup.add(milestone);

    const subRockGeo = makeSmoothBlob(0.075, { wSeg: 7, hSeg: 5, amp: 0.14, scaleX: 1.2, scaleY: 0.75, scaleZ: 1.0, seed: 53 });
    const subRock = makeMesh('trail_accent_rock', subRockGeo, matFlagstone);
    subRock.position.set(boulderX - 0.07, turfY + 0.035, -0.22);
    animGroup.add(subRock);
    subRockGeo.dispose();

    const lanternNodes = [];
    if (hasTrailLantern) {
        const lx = -Math.min(0.80, L.pathW * 0.5 + L.vergeW * 0.50);
        const lz = 0.30;

        const postPlinth = markNamedPart(makeMesh('lantern_stone_plinth', bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.10, 0.22, 0.02, 2, 2.4)), matKerb));
        postPlinth.position.set(lx, turfY + 0.04, lz);
        animGroup.add(postPlinth);

        const postH = 0.68;
        const postMesh = markNamedPart(makeMesh('lantern_timber_post', bakeConvexEdgeHighlight(makeRoundedBox(0.105, postH, 0.105, 0.016, 2, 2.45)), matWood));
        postMesh.position.set(lx, turfY + 0.07 + postH * 0.5, lz);
        animGroup.add(postMesh);

        const postCap = makeMesh('lantern_post_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.055, 0.145, 0.014, 2, 2.5)), matIron);
        postCap.position.set(lx, turfY + 0.07 + postH + 0.02, lz);
        animGroup.add(postCap);

        const armY = turfY + 0.07 + postH - 0.08;
        const lanX = lx + 0.19;
        makeStrutBetween('lantern_iron_arm', [lx, armY, lz], [lanX + 0.02, armY, lz], 0.018, matIron, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('lantern_iron_brace', [lx + 0.03, armY - 0.14, lz], [lx + 0.14, armY - 0.01, lz], 0.014, matIron, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('lantern_hang_link', [lanX, armY, lz], [lanX, armY - 0.06, lz], 0.010, matBrass, { parent: animGroup, embed: 0.012 });

        const lanTopY = armY - 0.06;
        const lanHood = markNamedPart(makeMesh('lantern_brass_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.05, 0.15, 0.016, 2, 2.4, 0.55)), matBrass));
        lanHood.position.set(lanX, lanTopY - 0.02, lz);
        const lanCore = markNamedPart(makeMesh('lantern_glow_core', makeRoundedBox(0.095, 0.135, 0.095, 0.018, 2, 2.5), matGlow, false));
        lanCore.position.set(lanX, lanTopY - 0.105, lz);
        const lanBase = makeMesh('lantern_brass_base', bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.036, 0.13, 0.010, 1, 2.5)), matBrass);
        lanBase.position.set(lanX, lanTopY - 0.18, lz);
        animGroup.add(lanHood, lanCore, lanBase);

        const plaqueMat = makeCanvasDecal('mat_trail_plaque', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#5E3E24';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 76px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('TRAIL', w * 0.5, h * 0.38, w - 56);
            ctx2d.fillStyle = '#D4A24C';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.24, h * 0.68);
            ctx2d.lineTo(w * 0.64, h * 0.68);
            ctx2d.lineTo(w * 0.64, h * 0.56);
            ctx2d.lineTo(w * 0.80, h * 0.72);
            ctx2d.lineTo(w * 0.64, h * 0.88);
            ctx2d.lineTo(w * 0.64, h * 0.76);
            ctx2d.lineTo(w * 0.24, h * 0.76);
            ctx2d.closePath();
            ctx2d.fill();
        }, { width: 256, height: 192, roughness: 0.62, metalness: 0.06, transparent: false });
        mountSurfaceDecal('lantern_trail_plaque', postMesh, plaqueMat, [0.088, 0.068], {
            face: '+z', offsetUV: [0, 0.10], surfaceOffset: 0.005, parent: animGroup
        });

        lanternNodes.push(postPlinth, postMesh, postCap, lanHood, lanCore, lanBase);
    }

    addSocket('entry_port', animGroup, [0, gravelY, -1.0], [0, Math.PI, 0], { accepts: ['prop_small'] });
    addSocket('exit_port', animGroup, [0, gravelY, 1.0], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('tile_center', animGroup, [0, gravelY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([soilBase, gravelBed, ...vergeMeshes], { name: 'col_gravel_path_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (lanternNodes.length > 0) {
        addAutoCollider(lanternNodes, { name: 'col_trail_lantern', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}