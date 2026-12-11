// Asset: giant_sugar_lump | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Monolithic crystalline sugar cube diorama with rock-candy crystal clusters, glaze drips & brass sugar spoon.

export const meta = {
    id: 'giant_sugar_lump',
    name: 'Giant Sugar Lump',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['climbable_monolith', 'collectible_cluster', 'night_crystal_glow', 'equippable_sockets'],
    sceneTags: ['candy', 'sugar', 'lump', 'crystal', 'fairytale', 'diorama', 'rock', 'sweet', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frosted_white', options: ['frosted_white', 'brown_caramel', 'strawberry_quartz'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lumpWidth: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.90, step: 0.15 },
        crystalClusterCount: { type: 'number', group: 'structure', default: 4, min: 0, max: 6, step: 2 },
        hasCaramelDripAndSpoon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Frosted Sugar Monolith',
            values: { colorway: 'frosted_white', accentColor: '', lumpWidth: 1.55, crystalClusterCount: 4, hasCaramelDripAndSpoon: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Raw Sugar Cube',
            values: { colorway: 'frosted_white', accentColor: '', lumpWidth: 1.25, crystalClusterCount: 0, hasCaramelDripAndSpoon: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Caramel Cluster',
            values: { colorway: 'brown_caramel', accentColor: '', lumpWidth: 1.90, crystalClusterCount: 6, hasCaramelDripAndSpoon: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Berry Quartz',
            values: { colorway: 'strawberry_quartz', accentColor: '#00E5FF', lumpWidth: 1.55, crystalClusterCount: 6, hasCaramelDripAndSpoon: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Broad Uncut Cane Block',
            values: { colorway: 'brown_caramel', accentColor: '#FF9E2C', lumpWidth: 1.70, crystalClusterCount: 2, hasCaramelDripAndSpoon: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['candy_cane_archway', 'gingerbread_cottage', 'lollipop_forest_tree', 'caramel_fountain_plaza'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frosted_white', 'brown_caramel', 'strawberry_quartz'], 'frosted_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lumpWidth = clamp(options.lumpWidth, 1.25, 1.90, 1.55);
    const crystalClusterCount = clampInt(options.crystalClusterCount, 0, 6, 4);
    const hasCaramelDripAndSpoon = options.hasCaramelDripAndSpoon !== undefined ? Boolean(options.hasCaramelDripAndSpoon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, lumpWidth, crystalClusterCount, hasCaramelDripAndSpoon, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        frosted_white: {
            sugar: '#F8F4EC', chunk: '#EFE8DA', wafer: '#C79258', rim: '#FFE6EE',
            glaze: '#D97B29', crystal: '#9EE8FF', glow: '#00E5FF', brass: '#D4A24C', stampBg: '#E6D6BE', stampInk: '#8C5E34'
        },
        brown_caramel: {
            sugar: '#D8A66E', chunk: '#C68F53', wafer: '#7D4E28', rim: '#F5DEC0',
            glaze: '#8E3E16', crystal: '#FFD27A', glow: '#FF9E2C', brass: '#CFA049', stampBg: '#B87E45', stampInk: '#542D12'
        },
        strawberry_quartz: {
            sugar: '#FCE2E8', chunk: '#F5C4D0', wafer: '#B87D5B', rim: '#FFF2F6',
            glaze: '#D94B72', crystal: '#FFA8C8', glow: '#FF3B6B', brass: '#E0B25A', stampBg: '#F0B6C6', stampInk: '#8F2946'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.frosted_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (lumpWidth + 0.95) * S,
        plinthH: 0.22 * S,
        plinthD: (lumpWidth + 0.90) * S,
        rimH: 0.08 * S,
        cubeW: lumpWidth * S,
        cubeH: (lumpWidth * 0.96) * S,
        cubeD: (lumpWidth * 0.98) * S,
        cubeRadius: 0.14 * S,
        cubeBaseY: 0.22 * S,
        moundH: 0.24 * S,
        crystalClusterCount,
        hasCaramelDripAndSpoon
    });

    const matSugar = makeMat('mat_sugar_main', 'primary_surface', {
        color: pal.sugar, roughness: Math.max(0.84, roleProfile.roughnessLadder.primary), metalness: 0.02,
        microKind: 'stone', normalScale: 0.45, aoMode: 'warm', aoBottom: 0.62, weathering: 'subtle'
    });
    const matChunk = makeMat('mat_sugar_chunk', 'stone_mineral', {
        color: pal.chunk, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', normalScale: 0.55, aoMode: 'warm', aoBottom: 0.58
    });
    const matWafer = makeMat('mat_wafer_plinth', 'wood_natural', {
        color: pal.wafer, roughness: 0.78, metalness: 0.02,
        microKind: 'woven_basket', normalScale: 0.50, aoMode: 'warm', aoBottom: 0.55
    });
    const matFrostRim = makeMat('mat_plinth_rim', 'secondary_trim', {
        color: pal.rim, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matGlaze = makeMat('mat_sugar_glaze', 'secondary_trim', {
        color: pal.glaze, roughness: 0.16, metalness: 0.06,
        clearcoat: 0.85, clearcoatRoughness: 0.12, surfaceFinish: 'glossy', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_spoon', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRockCandy = makeMat('mat_rock_candy', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_crystal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frosted_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sugar_main) matByName.mat_sugar_main.color.set(p.sugar);
        if (matByName.mat_sugar_chunk) matByName.mat_sugar_chunk.color.set(p.chunk);
        if (matByName.mat_wafer_plinth) matByName.mat_wafer_plinth.color.set(p.wafer);
        if (matByName.mat_plinth_rim) matByName.mat_plinth_rim.color.set(p.rim);
        if (matByName.mat_sugar_glaze) matByName.mat_sugar_glaze.color.set(p.glaze);
        if (matByName.mat_brass_spoon) matByName.mat_brass_spoon.color.set(p.brass);
        if (matByName.mat_rock_candy) matByName.mat_rock_candy.color.set(p.crystal);
        if (matByName.mat_crystal_glow) {
            matByName.mat_crystal_glow.color.set(g);
            setDayEmissive(matByName.mat_crystal_glow, g, 0.18);
            setNightEmissive(matByName.mat_crystal_glow, g, 1.55);
        }
    });

    // --- 1. Miniature Biscuit Plinth & Powdered Sugar Mound ---
    const plinth = markNamedPart(makeMesh(
        'sugar_diorama_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.35)),
        matWafer
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthRim = markNamedPart(makeMesh(
        'sugar_plinth_rim',
        makeRoundedBox(L.plinthW - 0.14 * S, L.rimH, L.plinthD - 0.14 * S, 0.04 * S, 2, 2.40),
        matFrostRim
    ));
    plinthRim.position.set(0, L.plinthH + L.rimH * 0.35, 0);
    animGroup.add(plinthRim);

    const moundMesh = markNamedPart(makeMesh(
        'sugar_powder_mound',
        makeSmoothBlob(L.cubeW * 0.62, { wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.4, scaleX: 1.12, scaleY: 0.24, scaleZ: 1.08, seed: 11 }),
        matSugar
    ));
    moundMesh.position.set(0, L.plinthH + 0.05 * S, 0);
    animGroup.add(moundMesh);

    // --- 2. Primary Giant Sugar Lump Monolith + Cleavage Chunks ---
    const cubeY = L.cubeBaseY + L.cubeH * 0.5 + 0.02 * S;
    const cubeTopY = cubeY + L.cubeH * 0.5;
    const cubeMesh = markNamedPart(makeMesh(
        'sugar_lump_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cubeW, L.cubeH, L.cubeD, L.cubeRadius, 3, 2.35, 0.94), 0.14),
        matSugar
    ));
    cubeMesh.position.set(0, cubeY, 0);
    animGroup.add(cubeMesh);

    const chunkSpecs = [
        { name: 'sugar_cleavage_fl', pos: [-L.cubeW * 0.36, cubeY - L.cubeH * 0.24, L.cubeD * 0.36], dim: [0.46, 0.44, 0.42], rot: [0.05, 0.14, -0.06] },
        { name: 'sugar_cleavage_br', pos: [L.cubeW * 0.34, cubeY + L.cubeH * 0.18, -L.cubeD * 0.35], dim: [0.48, 0.46, 0.44], rot: [-0.06, -0.18, 0.05] },
        { name: 'sugar_cleavage_bl', pos: [-L.cubeW * 0.35, cubeY - L.cubeH * 0.18, -L.cubeD * 0.34], dim: [0.44, 0.52, 0.44], rot: [0.04, -0.12, 0.07] },
        { name: 'sugar_cleavage_tr', pos: [L.cubeW * 0.35, cubeY - L.cubeH * 0.26, L.cubeD * 0.32], dim: [0.42, 0.40, 0.42], rot: [-0.04, 0.16, -0.05] }
    ];
    for (const cs of chunkSpecs) {
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(cs.dim[0] * S, cs.dim[1] * S, cs.dim[2] * S, 0.045 * S, 1, 2.45)), 0.16);
        const cMesh = makeMesh(cs.name, cGeo, matChunk);
        cMesh.position.set(cs.pos[0], cs.pos[1], cs.pos[2]);
        cMesh.rotation.set(cs.rot[0], cs.rot[1], cs.rot[2]);
        animGroup.add(cMesh);
    }

    // --- 3. Granular Surface Sugar Cubes & Base Crumbs (4-View Detail) ---
    const granSpecs = [
        [-L.cubeW * 0.46, cubeY + L.cubeH * 0.16, L.cubeD * 0.12, 0.20],
        [L.cubeW * 0.46, cubeY + L.cubeH * 0.08, L.cubeD * 0.18, 0.18],
        [-L.cubeW * 0.18, cubeY + L.cubeH * 0.28, -L.cubeD * 0.46, 0.22],
        [L.cubeW * 0.16, cubeY - L.cubeH * 0.06, -L.cubeD * 0.47, 0.20],
        [-L.cubeW * 0.46, cubeY - L.cubeH * 0.04, -L.cubeD * 0.14, 0.19],
        [L.cubeW * 0.46, cubeY - L.cubeH * 0.12, -L.cubeD * 0.10, 0.21],
        [-L.cubeW * 0.26, cubeTopY - 0.02 * S, L.cubeD * 0.22, 0.18],
        [L.cubeW * 0.08, cubeTopY - 0.02 * S, -L.cubeD * 0.26, 0.19]
    ];
    for (const [gi, gs] of granSpecs.entries()) {
        const gSize = gs[3] * S;
        const gGeo = bakeConvexEdgeHighlight(makeRoundedBox(gSize, gSize * 0.92, gSize * 0.96, 0.025 * S, 1, 2.5));
        const gMesh = makeMesh(`sugar_granule_${gi + 1}`, gGeo, gi % 2 === 0 ? matSugar : matChunk);
        gMesh.position.set(gs[0], gs[1], gs[2]);
        gMesh.rotation.set((rand() - 0.5) * 0.24, (rand() - 0.5) * 0.45, (rand() - 0.5) * 0.24);
        animGroup.add(gMesh);
    }

    const maxCrumbX = L.plinthW * 0.5 - 0.22 * S;
    const maxCrumbZ = L.plinthD * 0.5 - 0.22 * S;
    const crumbPositions = [
        [Math.min(L.cubeW * 0.56, maxCrumbX), Math.min(L.cubeD * 0.46, maxCrumbZ), 0.17],
        [-Math.min(L.cubeW * 0.54, maxCrumbX), Math.min(L.cubeD * 0.50, maxCrumbZ), 0.15],
        [-Math.min(L.cubeW * 0.56, maxCrumbX), -Math.min(L.cubeD * 0.44, maxCrumbZ), 0.18],
        [Math.min(L.cubeW * 0.52, maxCrumbX), -Math.min(L.cubeD * 0.48, maxCrumbZ), 0.16]
    ];
    for (const [ci, cp] of crumbPositions.entries()) {
        const sz = cp[2] * S;
        const crumb = makeMesh(
            `sugar_base_crumb_${ci + 1}`,
            bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(sz, sz * 0.85, sz, 0.02 * S, 1, 2.5))),
            ci % 2 === 0 ? matChunk : matSugar
        );
        crumb.position.set(cp[0], L.plinthH + L.rimH * 0.65 + sz * 0.34, cp[1]);
        crumb.rotation.set(0.06, ci * 0.85 + 0.3, -0.05);
        animGroup.add(crumb);
    }

    // --- 4. Confectionery Stamp Decal on Front Face (+Z) ---
    const stampMat = makeCanvasDecal('mat_sugar_stamp', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.44;
        ctx2d.fillStyle = pal.stampBg;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.stampInk;
        ctx2d.lineWidth = w * 0.032;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = w * 0.014;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.74, 0, Math.PI * 2);
        ctx2d.stroke();
        // Faceted diamond sugar icon in center
        ctx2d.fillStyle = pal.stampInk;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - h * 0.18);
        ctx2d.lineTo(cx + w * 0.14, cy - h * 0.02);
        ctx2d.lineTo(cx, cy + h * 0.12);
        ctx2d.lineTo(cx - w * 0.14, cy - h * 0.02);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.font = `bold ${Math.round(h * 0.095)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PURE CANE', cx, cy + h * 0.21, w * 0.56);
    }, { width: 512, height: 512, roughness: 0.76, metalness: 0.04, clipCircle: true });
    mountSurfaceDecal('sugar_stamp_decal', cubeMesh, stampMat, [0.54 * S, 0.54 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, conformToSurface: 'auto', offsetUV: [0, -0.04 * S], parent: animGroup
    });

    // --- 5. Structure Knob A: Faceted Rock-Candy Crystal Clusters ---
    if (crystalClusterCount > 0) {
        const crystalDefs = [
            { pos: [-L.cubeW * 0.44, cubeY + L.cubeH * 0.22, L.cubeD * 0.20], rot: [0.32, 0.25, 0.68], h: 0.62, r: 0.11 },
            { pos: [L.cubeW * 0.44, cubeY - L.cubeH * 0.06, -L.cubeD * 0.18], rot: [-0.28, -0.35, -0.74], h: 0.58, r: 0.105 },
            { pos: [-L.cubeW * 0.16, cubeY + L.cubeH * 0.18, -L.cubeD * 0.45], rot: [-0.72, 0.15, 0.18], h: 0.54, r: 0.10 },
            { pos: [L.cubeW * 0.30, L.plinthH + 0.10 * S, L.cubeD * 0.48], rot: [0.46, 0.22, -0.34], h: 0.48, r: 0.095 },
            { pos: [-L.cubeW * 0.46, L.plinthH + 0.12 * S, -L.cubeD * 0.26], rot: [-0.36, -0.20, 0.62], h: 0.52, r: 0.098 },
            { pos: [L.cubeW * 0.14, cubeTopY - 0.04 * S, -L.cubeD * 0.24], rot: [-0.24, 0.40, -0.18], h: 0.50, r: 0.092 }
        ];
        for (let i = 0; i < crystalClusterCount; i++) {
            const cd = crystalDefs[i];
            const cH = cd.h * S;
            const rCrys = cd.r * S;
            const shellGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, -0.06 * S],
                [rCrys * 0.85, -0.04 * S],
                [rCrys, cH * 0.68],
                [rCrys * 0.42, cH * 0.90],
                [0, cH]
            ], 6)), 0.20);
            const coreGeo = makeFaceted(makeLatheProfile([
                [0, 0],
                [rCrys * 0.42, 0.02 * S],
                [rCrys * 0.46, cH * 0.64],
                [0, cH * 0.84]
            ], 6));
            const cShell = makeMesh(`rock_candy_crystal_${i + 1}`, shellGeo, matRockCandy);
            cShell.position.set(cd.pos[0], cd.pos[1], cd.pos[2]);
            cShell.rotation.set(cd.rot[0], cd.rot[1], cd.rot[2]);
            const cCore = makeMesh(`rock_candy_core_${i + 1}`, coreGeo, matGlow, false);
            cCore.position.set(cd.pos[0], cd.pos[1], cd.pos[2]);
            cCore.rotation.set(cd.rot[0], cd.rot[1], cd.rot[2]);
            animGroup.add(cCore, cShell);
        }
    }

    // --- 6. Structure Knob B: Glossy Caramel Glaze Drips + Hero Brass Sugar Spoon ---
    if (hasCaramelDripAndSpoon) {
        const glazeCap = markNamedPart(makeMesh(
            'sugar_glaze_cap',
            makeSmoothBlob(L.cubeW * 0.50, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.6, scaleX: 1.04, scaleY: 0.20, scaleZ: 1.02, seed: 27 }),
            matGlaze
        ));
        glazeCap.position.set(-0.02 * S, cubeTopY + 0.01 * S, 0.01 * S);
        animGroup.add(glazeCap);

        const dripDefs = [
            { x: -L.cubeW * 0.26, z: L.cubeD * 0.47, len: 0.44, r: 0.055 },
            { x: L.cubeW * 0.14, z: L.cubeD * 0.47, len: 0.34, r: 0.048 },
            { x: L.cubeW * 0.46, z: L.cubeD * 0.06, len: 0.48, r: 0.056 },
            { x: -L.cubeW * 0.46, z: -L.cubeD * 0.08, len: 0.40, r: 0.050 },
            { x: 0.04 * S, z: -L.cubeD * 0.47, len: 0.42, r: 0.054 }
        ];
        for (const [di, dd] of dripDefs.entries()) {
            const dLen = dd.len * S;
            const rDrip = dd.r * S;
            const runnerGeo = makeTaperedTube([
                [dd.x * 0.88, cubeTopY + 0.02 * S, dd.z * 0.88],
                [dd.x, cubeTopY - 0.04 * S, dd.z],
                [dd.x, cubeTopY - dLen, dd.z]
            ], [rDrip * 1.15, rDrip * 0.78, rDrip * 0.55], 8, 8, { capEnds: true });
            const runner = makeMesh(`glaze_drip_runner_${di + 1}`, runnerGeo, matGlaze);
            const bulbGeo = makeLatheProfile([
                [0, -rDrip * 1.35],
                [rDrip * 1.05, -rDrip * 0.55],
                [rDrip * 1.25, 0],
                [rDrip * 0.80, rDrip * 0.85],
                [0, rDrip * 1.30]
            ], 10);
            const bulb = makeMesh(`glaze_drip_bulb_${di + 1}`, bulbGeo, matGlaze);
            bulb.position.set(dd.x, cubeTopY - dLen, dd.z);
            animGroup.add(runner, bulb);
        }

        // Hero Asymmetric Brass Sugar Spoon embedded diagonally into top-right shoulder
        const spoonBase = [L.cubeW * 0.24, cubeTopY - 0.08 * S, -L.cubeD * 0.06];
        const spoonMid = [L.cubeW * 0.44, cubeTopY + 0.34 * S, -L.cubeD * 0.14];
        const spoonTop = [L.cubeW * 0.62, cubeTopY + 0.76 * S, -L.cubeD * 0.22];

        const bowlGeo = makeLatheProfile([
            [0, -0.02 * S],
            [0.14 * S, 0.01 * S],
            [0.20 * S, 0.10 * S],
            [0.18 * S, 0.15 * S],
            [0.14 * S, 0.14 * S],
            [0.09 * S, 0.06 * S],
            [0, 0.04 * S]
        ], 14, [1.0, 1.0, 1.32]);
        const spoonBowl = markNamedPart(makeMesh('sugar_spoon_bowl', bowlGeo, matBrass));
        spoonBowl.position.set(spoonBase[0], spoonBase[1], spoonBase[2]);
        spoonBowl.rotation.set(0.28, 0.35, -0.44);
        animGroup.add(spoonBowl);

        const handleGeo = makeTaperedTube([spoonBase, spoonMid, spoonTop], [0.036 * S, 0.030 * S, 0.046 * S], 10, 10, { profile: 'strap', aspect: 0.65, capEnds: true });
        const spoonHandle = markNamedPart(makeMesh('sugar_spoon_handle', handleGeo, matBrass));
        animGroup.add(spoonHandle);

        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.03 * S], [0.062 * S, -0.025 * S], [0.072 * S, 0], [0.062 * S, 0.025 * S], [0, 0.03 * S]
        ], 12));
        const spoonCollar = makeMesh('sugar_spoon_collar', collarGeo, matBrass);
        spoonCollar.position.set(spoonMid[0], spoonMid[1], spoonMid[2]);
        spoonCollar.rotation.set(-0.20, 0.20, -0.42);
        animGroup.add(spoonCollar);

        const finialRing = makeMesh(
            'sugar_spoon_finial_bezel',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.07 * S, 0.03 * S, 2, 2.4)),
            matBrass
        );
        finialRing.position.set(spoonTop[0], spoonTop[1], spoonTop[2]);
        finialRing.rotation.set(-0.18, 0.24, -0.42);
        animGroup.add(finialRing);

        const finialGem = markNamedPart(makeMesh(
            'sugar_spoon_finial_gem',
            makeFaceted(makeLatheProfile([[0, -0.055 * S], [0.052 * S, 0], [0, 0.055 * S]], 6)),
            matGlow,
            false
        ));
        finialGem.position.set(spoonTop[0], spoonTop[1], spoonTop[2] + 0.015 * S);
        finialGem.rotation.set(Math.PI * 0.5 - 0.18, 0.24, -0.42);
        animGroup.add(finialGem);
    }

    // --- 7. Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, cubeTopY + (hasCaramelDripAndSpoon ? 0.09 * S : 0.01 * S), 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'pickup'] });
    addSocket('tile_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(plinth, { name: 'col_sugar_lump_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(cubeMesh, { name: 'col_sugar_lump_core', type: 'box', parentNode: animGroup, layer: 'architecture' });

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