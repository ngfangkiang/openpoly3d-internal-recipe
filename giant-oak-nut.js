// Asset: giant_oak_nut | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi giant oak nut diorama with layered cupule scales, mossy plinth, oak sprout & glowing woodland fungi.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'giant_oak_nut',
    name: 'Giant Oak Nut',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_prop', 'night_glow', 'equippable_sockets'],
    sceneTags: ['nature', 'oak', 'acorn', 'nut', 'forest', 'giant', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'autumn_oak', options: ['autumn_oak', 'emerald_glade', 'golden_ancient'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        nutPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasSproutAndFungi: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Autumn Giant Acorn', values: { season: 'autumn_oak', accentColor: '', nutPlumpness: 1.0, hasSproutAndFungi: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Forest Nut', values: { season: 'emerald_glade', accentColor: '', nutPlumpness: 0.85, hasSproutAndFungi: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Ancient Golden Oak Nut', values: { season: 'golden_ancient', accentColor: '', nutPlumpness: 1.15, hasSproutAndFungi: true, nightMode: false, scale: 1.35 } },
        night_or_state: { label: 'Bioluminescent Glade', values: { season: 'emerald_glade', accentColor: '#7CFFB2', nutPlumpness: 1.05, hasSproutAndFungi: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Plump Bare Acorn', values: { season: 'autumn_oak', accentColor: '#FF9E2C', nutPlumpness: 1.18, hasSproutAndFungi: false, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['giant_oak_tree', 'mossy_forest_boulder', 'glowing_woodland_mushroom_cluster', 'wooden_forest_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeGroundFoliageClump,
        makeFoliageAlphaTexture, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['autumn_oak', 'emerald_glade', 'golden_ancient'], 'autumn_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const nutPlumpness = clamp(options.nutPlumpness, 0.85, 1.18, 1.0);
    const hasSproutAndFungi = options.hasSproutAndFungi !== undefined ? Boolean(options.hasSproutAndFungi) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ season, accentColor, nutPlumpness, hasSproutAndFungi, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway: season,
        season
    });

    const PALETTES = {
        autumn_oak: {
            nut: '#A96634',
            cap: '#5E3A21',
            capScale: '#6D4529',
            stem: '#4D301B',
            moss: '#56A846',
            leaf: '#D97B29',
            stone: '#7A828E',
            fungiCap: '#C93B4B',
            fungiStem: '#F5E9D3',
            glow: '#FF9E2C'
        },
        emerald_glade: {
            nut: '#9B6B3F',
            cap: '#563B24',
            capScale: '#67492D',
            stem: '#462F1B',
            moss: '#439E47',
            leaf: '#58B947',
            stone: '#737E86',
            fungiCap: '#3B9C88',
            fungiStem: '#EEF4E4',
            glow: '#7CFFB2'
        },
        golden_ancient: {
            nut: '#C78A3B',
            cap: '#644223',
            capScale: '#7A522C',
            stem: '#52341A',
            moss: '#6BA446',
            leaf: '#E3B23C',
            stone: '#847F76',
            fungiCap: '#D46B34',
            fungiStem: '#FAF0DC',
            glow: '#FFD25A'
        }
    };
    const pal = PALETTES[season] || PALETTES.autumn_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.32 * S,
        plinthH: 0.22 * S,
        mossH: 0.26 * S,
        rNut: 0.68 * nutPlumpness * S,
        nutH: 1.48 * S,
        rCap: 0.80 * nutPlumpness * S,
        capH: 0.68 * S,
        capBaseY: 0.96 * S,
        rStemBase: 0.125 * S,
        stemH: 0.56 * S,
        nutTiltX: 0.08,
        nutTiltZ: -0.13,
        nutBaseY: 0.24 * S
    });

    const matStone = makeMat('mat_oak_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matMoss = makeMat('mat_oak_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.86,
        metalness: 0.02,
        aoBottom: 0.52
    });
    const matNut = makeMat('mat_oak_nut_shell', 'primary_surface', {
        color: pal.nut,
        roughness: 0.34,
        metalness: 0.06,
        clearcoat: 0.28,
        clearcoatRoughness: 0.26,
        microKind: 'wood',
        aoBottom: 0.62
    });
    const matCap = makeMat('mat_oak_cap', 'wood_natural', {
        color: pal.cap,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'bark',
        aoBottom: 0.54
    });
    const matCapScale = makeMat('mat_oak_cap_scale', 'secondary_trim', {
        color: pal.capScale,
        roughness: 0.80,
        metalness: 0.02,
        microKind: 'bark'
    });
    const matStem = makeMat('mat_oak_stem', 'wood_natural', {
        color: pal.stem,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matLeaf = makeMat('mat_oak_leaf', 'cloth_accent', {
        color: pal.leaf,
        roughness: 0.46,
        metalness: 0.02
    });
    const matFungiCap = makeMat('mat_oak_fungi_cap', 'secondary_trim', {
        color: pal.fungiCap,
        roughness: 0.42,
        metalness: 0.04
    });
    const matFungiStem = makeMat('mat_oak_fungi_stem', 'organic_skin', {
        color: pal.fungiStem,
        roughness: 0.72,
        metalness: 0.02
    });
    const matGlow = makeMat('mat_oak_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256,
        seed: 42,
        baseColor: '#2E6F40',
        tipColor: pal.moss
    });
    const matGrassCard = makeMat('mat_oak_grass_card', 'primary_surface', {
        color: '#FFFFFF',
        map: grassTex,
        alphaTest: 0.35,
        roughness: 0.76,
        metalness: 0.0,
        side: THREE.DoubleSide,
        aoBottom: 0.48
    });

    const matCrest = makeCanvasDecal('mat_oak_nut_crest', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(72, 42, 18, 0.55)';
        ctx2d.lineWidth = w * 0.036;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = 'rgba(240, 202, 118, 0.72)';
        ctx2d.lineWidth = w * 0.018;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.35, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = 'rgba(242, 204, 116, 0.82)';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - h * 0.25);
        ctx2d.bezierCurveTo(cx + w * 0.16, cy - h * 0.12, cx + w * 0.18, cy + h * 0.08, cx, cy + h * 0.22);
        ctx2d.bezierCurveTo(cx - w * 0.18, cy + h * 0.08, cx - w * 0.16, cy - h * 0.12, cx, cy - h * 0.25);
        ctx2d.fill();

        ctx2d.strokeStyle = 'rgba(72, 42, 18, 0.65)';
        ctx2d.lineWidth = w * 0.016;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - h * 0.21);
        ctx2d.lineTo(cx, cy + h * 0.24);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.12, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.autumn_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_oak_nut_shell) matByName.mat_oak_nut_shell.color.set(p.nut);
        if (matByName.mat_oak_cap) matByName.mat_oak_cap.color.set(p.cap);
        if (matByName.mat_oak_cap_scale) matByName.mat_oak_cap_scale.color.set(p.capScale);
        if (matByName.mat_oak_stem) matByName.mat_oak_stem.color.set(p.stem);
        if (matByName.mat_oak_moss) matByName.mat_oak_moss.color.set(p.moss);
        if (matByName.mat_oak_leaf) matByName.mat_oak_leaf.color.set(p.leaf);
        if (matByName.mat_oak_stone) matByName.mat_oak_stone.color.set(p.stone);
        if (matByName.mat_oak_fungi_cap) matByName.mat_oak_fungi_cap.color.set(p.fungiCap);
        if (matByName.mat_oak_fungi_stem) matByName.mat_oak_fungi_stem.color.set(p.fungiStem);
        if (matByName.mat_oak_glow) {
            matByName.mat_oak_glow.color.set(g);
            setDayEmissive(matByName.mat_oak_glow, g, 0.18);
            setNightEmissive(matByName.mat_oak_glow, g, 1.45);
        }
    });

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.25],
        [L.rPlinth * 0.98, L.plinthH * 0.78],
        [L.rPlinth * 0.90, L.plinthH],
        [0, L.plinthH]
    ], lodSeg(24, 14));
    const plinth = markNamedPart(makeMesh('oak_nut_plinth', plinthGeo, matStone));
    animGroup.add(plinth);

    const mossBedGeo = makeSmoothBlob(L.rPlinth * 0.86, {
        wSeg: lodSeg(16, 10),
        hSeg: lodSeg(10, 6),
        amp: 0.06,
        freq: 2.2,
        scaleX: 1.02,
        scaleY: 0.22,
        scaleZ: 0.98,
        seed: 17
    });
    const mossBed = markNamedPart(makeMesh('oak_nut_moss_bed', mossBedGeo, matMoss));
    mossBed.position.set(0, L.plinthH + 0.03 * S, 0);
    animGroup.add(mossBed);

    const nutGroup = makeGroup('oak_nut_assembly');
    nutGroup.position.set(0.04 * S, L.nutBaseY, -0.02 * S);
    nutGroup.rotation.set(L.nutTiltX, 0.18, L.nutTiltZ);
    animGroup.add(nutGroup);

    const nutProfile = [
        [0, 0],
        [L.rNut * 0.16, 0.03 * S],
        [L.rNut * 0.42, 0.14 * S],
        [L.rNut * 0.72, 0.34 * S],
        [L.rNut * 0.92, 0.60 * S],
        [L.rNut * 1.00, 0.86 * S],
        [L.rNut * 0.97, 1.10 * S],
        [L.rNut * 0.84, 1.32 * S],
        [L.rNut * 0.56, L.nutH - 0.04 * S],
        [0, L.nutH]
    ];
    const nutBody = markNamedPart(makeMesh('oak_nut_body', makeLatheProfile(nutProfile, lodSeg(28, 16)), matNut));
    nutGroup.add(nutBody);

    mountSurfaceDecal('oak_nut_crest', nutBody, matCrest, [0.42 * S, 0.42 * S], {
        face: '+z',
        shape: 'circle',
        offsetUV: [0, -0.06 * S],
        surfaceOffset: 0.006 * S,
        conformToSurface: 'auto',
        parent: nutGroup
    });

    const capProfile = [
        [0, L.capBaseY + 0.08 * S],
        [L.rCap * 0.88, L.capBaseY + 0.04 * S],
        [L.rCap * 1.01, L.capBaseY + 0.01 * S],
        [L.rCap * 1.04, L.capBaseY + 0.12 * S],
        [L.rCap * 0.98, L.capBaseY + 0.30 * S],
        [L.rCap * 0.82, L.capBaseY + 0.48 * S],
        [L.rCap * 0.52, L.capBaseY + 0.61 * S],
        [L.rCap * 0.22, L.capBaseY + L.capH],
        [0, L.capBaseY + L.capH + 0.015 * S]
    ];
    const nutCap = markNamedPart(makeMesh('oak_nut_cap', makeLatheProfile(capProfile, lodSeg(28, 16)), matCap));
    nutGroup.add(nutCap);

    const scaleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.11 * S, 0.036 * S, 1, 2.35));
    const scaleRings = [
        { count: 10, y: L.capBaseY + 0.15 * S, rRing: L.rCap * 0.97, pitch: -0.26, phase: 0 },
        { count: 8, y: L.capBaseY + 0.37 * S, rRing: L.rCap * 0.81, pitch: -0.56, phase: Math.PI / 8 }
    ];
    for (let ri = 0; ri < scaleRings.length; ri++) {
        const ring = scaleRings[ri];
        for (let si = 0; si < ring.count; si++) {
            const ang = ring.phase + (si / ring.count) * Math.PI * 2;
            const sc = makeMesh(`cap_scale_r${ri + 1}_${si + 1}`, scaleGeo, matCapScale);
            sc.position.set(Math.sin(ang) * ring.rRing, ring.y, Math.cos(ang) * ring.rRing);
            sc.rotation.set(0, ang, 0);
            sc.rotateX(ring.pitch + (rand() - 0.5) * 0.08);
            sc.rotateZ((rand() - 0.5) * 0.10);
            nutGroup.add(sc);
        }
    }
    scaleGeo.dispose();

    const capTopY = L.capBaseY + L.capH;
    const stemCollarGeo = makeLatheProfile([
        [0, capTopY - 0.06 * S],
        [L.rStemBase * 1.65, capTopY - 0.04 * S],
        [L.rStemBase * 1.48, capTopY + 0.05 * S],
        [L.rStemBase * 1.05, capTopY + 0.12 * S],
        [0, capTopY + 0.13 * S]
    ], lodSeg(16, 10));
    const stemCollar = markNamedPart(makeMesh('oak_nut_stem_collar', stemCollarGeo, matStem));
    nutGroup.add(stemCollar);

    const stemPts = [
        [0, capTopY - 0.02 * S, 0],
        [0.05 * S, capTopY + L.stemH * 0.36, 0.03 * S],
        [0.16 * S, capTopY + L.stemH * 0.74, -0.02 * S],
        [0.26 * S, capTopY + L.stemH, -0.06 * S]
    ];
    const stemGeo = makeTaperedTube(
        stemPts,
        [L.rStemBase * 1.15, L.rStemBase * 0.84, L.rStemBase * 0.72, L.rStemBase * 0.88],
        lodSeg(12, 8),
        lodSeg(10, 6),
        { capEnds: true }
    );
    const stemMesh = markNamedPart(makeMesh('oak_nut_stem', stemGeo, matStem));
    nutGroup.add(stemMesh);

    const stoneSpecs = [
        { name: 'plinth_stone_front_l', pos: [-0.72 * S, L.plinthH + 0.09 * S, 0.54 * S], r: 0.22 * S, sx: 1.28, sy: 0.72, sz: 1.05, seed: 31 },
        { name: 'plinth_stone_back_r', pos: [0.68 * S, L.plinthH + 0.11 * S, -0.58 * S], r: 0.25 * S, sx: 1.22, sy: 0.80, sz: 1.14, seed: 47 },
        { name: 'plinth_stone_back_l', pos: [-0.62 * S, L.plinthH + 0.07 * S, -0.66 * S], r: 0.17 * S, sx: 1.15, sy: 0.68, sz: 1.08, seed: 63 }
    ];
    for (const st of stoneSpecs) {
        const sGeo = makeSmoothBlob(st.r, {
            wSeg: lodSeg(10, 6),
            hSeg: lodSeg(8, 6),
            amp: 0.14,
            scaleX: st.sx,
            scaleY: st.sy,
            scaleZ: st.sz,
            seed: st.seed
        });
        const sMesh = makeMesh(st.name, sGeo, matStone);
        sMesh.position.set(st.pos[0], st.pos[1], st.pos[2]);
        sMesh.rotation.set((rand() - 0.5) * 0.15, rand() * Math.PI, (rand() - 0.5) * 0.15);
        animGroup.add(sMesh);
    }

    const rootPaths = [
        [
            [-0.18 * S, L.plinthH + 0.22 * S, 0.16 * S],
            [-0.52 * S, L.plinthH + 0.16 * S, 0.34 * S],
            [-0.86 * S, L.plinthH + 0.06 * S, 0.22 * S]
        ],
        [
            [0.24 * S, L.plinthH + 0.20 * S, -0.14 * S],
            [0.58 * S, L.plinthH + 0.15 * S, -0.30 * S],
            [0.88 * S, L.plinthH + 0.05 * S, -0.18 * S]
        ]
    ];
    for (let ri = 0; ri < rootPaths.length; ri++) {
        const rGeo = makeTaperedTube(rootPaths[ri], [0.075 * S, 0.052 * S, 0.024 * S], lodSeg(10, 6), lodSeg(8, 6), { capEnds: true });
        const rMesh = makeMesh(`plinth_root_${ri + 1}`, rGeo, matStem);
        animGroup.add(rMesh);
    }

    const grassPositions = [
        [-0.86 * S, L.plinthH + 0.05 * S, -0.18 * S],
        [0.44 * S, L.plinthH + 0.06 * S, 0.80 * S],
        [-0.14 * S, L.plinthH + 0.06 * S, -0.88 * S]
    ];
    for (let gi = 0; gi < grassPositions.length; gi++) {
        const gClump = makeGroundFoliageClump(`plinth_grass_${gi + 1}`, matGrassCard, {
            blades: 5,
            width: 0.28 * S,
            height: 0.30 * S,
            tiltDeg: 18
        });
        gClump.position.set(grassPositions[gi][0], grassPositions[gi][1], grassPositions[gi][2]);
        gClump.rotation.y = gi * 2.1;
        animGroup.add(gClump);
    }

    if (hasSproutAndFungi) {
        const capMossGeo = makeSmoothBlob(0.30 * S, {
            wSeg: lodSeg(10, 6),
            hSeg: lodSeg(8, 6),
            amp: 0.14,
            scaleX: 1.35,
            scaleY: 0.44,
            scaleZ: 1.15,
            seed: 91
        });
        const capMoss = markNamedPart(makeMesh('cap_moss_patch', capMossGeo, matMoss));
        capMoss.position.set(-0.32 * S, L.capBaseY + 0.48 * S, -0.26 * S);
        capMoss.rotation.set(-0.42, 0.4, 0.48);
        nutGroup.add(capMoss);

        const sproutPts = [
            [-0.08 * S, capTopY + 0.06 * S, 0.04 * S],
            [-0.26 * S, capTopY + 0.32 * S, 0.14 * S],
            [-0.44 * S, capTopY + 0.44 * S, 0.22 * S]
        ];
        const sproutMesh = markNamedPart(makeMesh(
            'oak_sprout_stem',
            makeTaperedTube(sproutPts, [0.036 * S, 0.024 * S, 0.015 * S], lodSeg(8, 6), lodSeg(8, 6), { capEnds: true }),
            matLeaf
        ));
        nutGroup.add(sproutMesh);

        const oakLeafPts = [
            [0, 0],
            [0.10 * S, 0.09 * S],
            [0.08 * S, 0.17 * S],
            [0.17 * S, 0.26 * S],
            [0.11 * S, 0.36 * S],
            [0.13 * S, 0.46 * S],
            [0, 0.56 * S],
            [-0.13 * S, 0.46 * S],
            [-0.11 * S, 0.36 * S],
            [-0.17 * S, 0.26 * S],
            [-0.08 * S, 0.17 * S],
            [-0.10 * S, 0.09 * S]
        ];
        const oakLeafGeo = makeBeveledExtrude(oakLeafPts, 0.026 * S, 0.010 * S, {
            axis: 'z',
            cornerRadius: 0.022 * S,
            bevelSegments: 2
        });
        const leaf1 = markNamedPart(makeMesh('oak_leaf_l', oakLeafGeo, matLeaf));
        leaf1.position.set(-0.42 * S, capTopY + 0.42 * S, 0.20 * S);
        leaf1.rotation.set(0.68, -0.55, 0.62);
        const leaf2 = markNamedPart(makeMesh('oak_leaf_r', oakLeafGeo, matLeaf));
        leaf2.position.set(-0.24 * S, capTopY + 0.30 * S, 0.13 * S);
        leaf2.rotation.set(0.55, 0.72, -0.58);
        leaf2.scale.set(0.80, 0.80, 0.80);
        nutGroup.add(leaf1, leaf2);
        oakLeafGeo.dispose();

        const fungiSpecs = [
            { id: 1, x: 0.76 * S, z: 0.42 * S, h: 0.36 * S, rMush: 0.22 * S, tiltZ: -0.14, tiltX: 0.08 },
            { id: 2, x: 0.54 * S, z: 0.64 * S, h: 0.24 * S, rMush: 0.15 * S, tiltZ: 0.12, tiltX: 0.14 },
            { id: 3, x: -0.78 * S, z: -0.44 * S, h: 0.28 * S, rMush: 0.17 * S, tiltZ: 0.15, tiltX: -0.10 }
        ];
        for (const f of fungiSpecs) {
            const fGroup = makeGroup(`woodland_fungi_${f.id}`);
            fGroup.position.set(f.x, L.plinthH + 0.04 * S, f.z);
            fGroup.rotation.set(f.tiltX, f.id * 1.1, f.tiltZ);
            animGroup.add(fGroup);

            const fStemGeo = makeLatheProfile([
                [0, -0.04 * S],
                [f.rMush * 0.38, -0.02 * S],
                [f.rMush * 0.28, f.h * 0.52],
                [f.rMush * 0.24, f.h],
                [0, f.h + 0.01 * S]
            ], lodSeg(12, 8));
            fGroup.add(makeMesh(`fungi_stem_${f.id}`, fStemGeo, matFungiStem));

            const fCapGeo = makeLatheProfile([
                [0, f.h - 0.02 * S],
                [f.rMush * 0.88, f.h - 0.03 * S],
                [f.rMush * 1.02, f.h + 0.02 * S],
                [f.rMush * 0.78, f.h + f.rMush * 0.52],
                [f.rMush * 0.32, f.h + f.rMush * 0.74],
                [0, f.h + f.rMush * 0.78]
            ], lodSeg(14, 10));
            fGroup.add(makeMesh(`fungi_cap_${f.id}`, fCapGeo, matFungiCap));

            const fGillGeo = makeLatheProfile([
                [0, f.h - 0.04 * S],
                [f.rMush * 0.76, f.h - 0.035 * S],
                [f.rMush * 0.76, f.h - 0.01 * S],
                [0, f.h - 0.01 * S]
            ], lodSeg(12, 8));
            fGroup.add(makeMesh(`fungi_gill_${f.id}`, fGillGeo, matGlow, false));
        }
    }

    addSocket('front_entry', animGroup, [0, L.plinthH + 0.04 * S, L.rPlinth * 0.86], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', nutGroup, [0.24 * S, capTopY + L.stemH, -0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', nutGroup, [0.36 * S, L.capBaseY + 0.56 * S, 0.20 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinth, { name: 'col_oak_nut_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(nutGroup, { name: 'col_oak_nut_body', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'foliage' });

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