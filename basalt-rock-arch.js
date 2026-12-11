// Asset: basalt_rock_arch | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Sculpted basalt rock arch with hexagonal columnar jointing, stepped volcanic plinth, and optional ember fissures.
export const meta = {
    id: 'basalt_rock_arch',
    name: 'Basalt Rock Arch',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['natural_archway', 'walkable_passage', 'volcanic_glow', 'equippable_sockets'],
    sceneTags: ['basalt', 'rock', 'arch', 'volcanic', 'lava', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_ember', options: ['obsidian_ember', 'mossy_basalt', 'ash_sulfur'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 5.8, step: 0.5 },
        archHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.2, step: 0.2 },
        hasMagmaVeinsAndCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Ember Arch', values: { colorway: 'obsidian_ember', accentColor: '', archSpan: 4.8, archHeight: 3.4, hasMagmaVeinsAndCrystals: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mossy Coastal Span', values: { colorway: 'mossy_basalt', accentColor: '', archSpan: 3.8, archHeight: 2.8, hasMagmaVeinsAndCrystals: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Caldera Gate', values: { colorway: 'obsidian_ember', accentColor: '', archSpan: 5.8, archHeight: 4.2, hasMagmaVeinsAndCrystals: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Molten Night Fissure', values: { colorway: 'obsidian_ember', accentColor: '#FF5A1F', archSpan: 4.8, archHeight: 3.6, hasMagmaVeinsAndCrystals: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Ash Bridge', values: { colorway: 'ash_sulfur', accentColor: '#FF9E2C', archSpan: 5.3, archHeight: 3.0, hasMagmaVeinsAndCrystals: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_lava_obelisk', 'volcanic_magma_vent', 'basalt_column_cluster', 'charred_ash_boulder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeImplicitBlob, makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_ember', 'mossy_basalt', 'ash_sulfur'], 'obsidian_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 3.8, 5.8, 4.8);
    const archHeight = clamp(options.archHeight, 2.8, 4.2, 3.4);
    const hasMagmaVeinsAndCrystals = options.hasMagmaVeinsAndCrystals !== undefined ? Boolean(options.hasMagmaVeinsAndCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, archHeight, hasMagmaVeinsAndCrystals, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_ember: { basalt: '#3B404A', trim: '#59616E', ground: '#2C3038', moss: '#4C6B42', crystal: '#E86A24', ember: '#FF6B1A' },
        mossy_basalt: { basalt: '#4A525C', trim: '#6B7580', ground: '#3C4440', moss: '#4D8C4A', crystal: '#38B89A', ember: '#FF9E2C' },
        ash_sulfur: { basalt: '#5A5854', trim: '#7A766E', ground: '#423E3B', moss: '#8F8A3E', crystal: '#E0B838', ember: '#FFB32C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_ember;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        halfSpan: archSpan * 0.5 * S,
        archH: archHeight * S,
        plinthW: (archSpan + 1.9) * S,
        plinthH: 0.36 * S,
        plinthD: 3.45 * S,
        pathW: Math.max(1.35 * S, (archSpan - 2.3) * S),
        archTopY: (archHeight + 0.42) * S,
        hasMagmaVeinsAndCrystals: hasMagmaVeinsAndCrystals ? 1 : 0
    });

    const matBasalt = makeMat('mat_basalt_main', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_basalt_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.05, microKind: 'stone', weathering: 'subtle'
    });
    const matGround = makeMat('mat_basalt_ground', 'primary_surface', {
        color: pal.ground, roughness: 0.92, metalness: 0.02, microKind: 'stone'
    });
    const matMoss = makeMat('mat_basalt_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.78, metalness: 0.02
    });
    const matIron = makeMat('mat_basalt_iron', 'metal_hardware', {
        color: '#343A42', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_basalt_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18,
        emissive: emberHex, emissiveIntensity: nightMode ? 0.55 : 0.10,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.10, nightEmissive: emberHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matEmber = makeMat('mat_basalt_ember', 'emissive_core', {
        color: emberHex, roughness: 0.18, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.28, nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_ember;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_basalt_main) matByName.mat_basalt_main.color.set(p.basalt);
        if (matByName.mat_basalt_trim) matByName.mat_basalt_trim.color.set(p.trim);
        if (matByName.mat_basalt_ground) matByName.mat_basalt_ground.color.set(p.ground);
        if (matByName.mat_basalt_moss) matByName.mat_basalt_moss.color.set(p.moss);
        if (matByName.mat_basalt_crystal) {
            matByName.mat_basalt_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_basalt_crystal, g, 0.10);
            setNightEmissive(matByName.mat_basalt_crystal, g, 0.55);
        }
        if (matByName.mat_basalt_ember) {
            matByName.mat_basalt_ember.color.set(g);
            setDayEmissive(matByName.mat_basalt_ember, g, 0.28);
            setNightEmissive(matByName.mat_basalt_ember, g, 1.55);
        }
    });

    // 1. Stepped volcanic plinth & recessed passage floor
    const plinth = markNamedPart(makeMesh(
        'basalt_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.35, 0.95), 0.10),
        matGround
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const pathSlab = makeMesh(
        'basalt_passage_bed',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pathW, 0.08 * S, L.plinthD * 0.86, 0.03 * S, 2, 2.45), 0.08),
        matTrim
    );
    pathSlab.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(pathSlab);

    for (const [si, sx, sz, sw, sd, sRot] of [
        [1, -0.14 * S, 1.05 * S, 0.62 * S, 0.44 * S, 0.12],
        [2, 0.18 * S, 0.32 * S, 0.58 * S, 0.48 * S, -0.18],
        [3, -0.12 * S, -0.40 * S, 0.64 * S, 0.46 * S, 0.08],
        [4, 0.16 * S, -1.08 * S, 0.56 * S, 0.42 * S, -0.14]
    ]) {
        const stone = makeMesh(`basalt_step_stone_${si}`, makeFaceted(makeRoundedBox(sw, 0.07 * S, sd, 0.025 * S, 1, 2.4)), matBasalt);
        stone.position.set(sx, L.plinthH + 0.065 * S, sz);
        stone.rotation.y = sRot;
        animGroup.add(stone);
    }

    // 2. Primary sculpted basalt arch via makeImplicitBlob + makeFaceted
    const archGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', a: [-L.halfSpan * 0.88, 0.72 * S, 0.08 * S], b: [-L.halfSpan * 0.78, L.archH * 0.48, 0.02 * S], r0: 0.64 * S, r1: 0.58 * S, k: 0.24 },
        { op: 'add', a: [-L.halfSpan * 0.78, L.archH * 0.48, 0.02 * S], b: [-L.halfSpan * 0.40, L.archH * 0.84, -0.04 * S], r0: 0.58 * S, r1: 0.52 * S, k: 0.24 },
        { op: 'add', a: [-L.halfSpan * 0.40, L.archH * 0.84, -0.04 * S], b: [0.08 * S, L.archH * 0.96, 0.0], r0: 0.52 * S, r1: 0.46 * S, k: 0.22 },
        { op: 'add', a: [0.08 * S, L.archH * 0.96, 0.0], b: [L.halfSpan * 0.46, L.archH * 0.82, 0.04 * S], r0: 0.46 * S, r1: 0.54 * S, k: 0.22 },
        { op: 'add', a: [L.halfSpan * 0.46, L.archH * 0.82, 0.04 * S], b: [L.halfSpan * 0.80, L.archH * 0.46, -0.03 * S], r0: 0.54 * S, r1: 0.60 * S, k: 0.24 },
        { op: 'add', a: [L.halfSpan * 0.80, L.archH * 0.46, -0.03 * S], b: [L.halfSpan * 0.90, 0.72 * S, -0.06 * S], r0: 0.60 * S, r1: 0.66 * S, k: 0.24 },
        { op: 'sub', pos: [-L.halfSpan * 0.30, L.archH * 0.52, 0.32 * S], r: 0.34 * S, k: 0.14 },
        { op: 'sub', pos: [L.halfSpan * 0.28, L.archH * 0.50, -0.30 * S], r: 0.32 * S, k: 0.14 }
    ], { resolution: lodSeg(26, 18), blend: 0.20, noiseAmp: 0.035, noiseFreq: 2.4, creaseAO: 0.28 })), 0.16, 0.36);
    const archSpanMesh = markNamedPart(makeMesh('basalt_arch_span', archGeo, matBasalt));
    animGroup.add(archSpanMesh);

    // 3. Hexagonal basalt column clusters flanking both abutments
    const makeHexPts = (rHex) => {
        const pts = [];
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
            pts.push([Math.cos(a) * rHex, Math.sin(a) * rHex]);
        }
        return pts;
    };
    const hexUnitPts = makeHexPts(1.0);
    const colSpecs = [
        // Left abutment cluster (front, outer, rear)
        ['l1', -L.halfSpan * 0.96, 0.52 * S, 0.28 * S, 1.55 * S, 0.03, -0.02, matTrim],
        ['l2', -L.halfSpan * 0.74, 0.72 * S, 0.25 * S, 1.12 * S, 0.04, 0.02, matBasalt],
        ['l3', -L.halfSpan * 1.10, 0.12 * S, 0.30 * S, 1.92 * S, -0.02, -0.04, matBasalt],
        ['l4', -L.halfSpan * 1.02, -0.44 * S, 0.27 * S, 1.68 * S, -0.03, -0.02, matTrim],
        ['l5', -L.halfSpan * 0.76, -0.66 * S, 0.24 * S, 1.24 * S, -0.04, 0.02, matBasalt],
        ['l6', -L.halfSpan * 1.14, 0.58 * S, 0.22 * S, 0.86 * S, 0.02, -0.03, matTrim],
        ['l7', -L.halfSpan * 0.62, 0.42 * S, 0.20 * S, 0.68 * S, 0.03, 0.04, matTrim],
        // Right abutment cluster (taller craggy silhouette)
        ['r1', L.halfSpan * 0.96, 0.54 * S, 0.29 * S, 1.78 * S, 0.02, 0.03, matTrim],
        ['r2', L.halfSpan * 0.74, 0.70 * S, 0.24 * S, 1.04 * S, 0.04, -0.02, matBasalt],
        ['r3', L.halfSpan * 1.10, 0.08 * S, 0.31 * S, 2.24 * S, -0.02, 0.04, matBasalt],
        ['r4', L.halfSpan * 1.00, -0.48 * S, 0.28 * S, 1.88 * S, -0.03, 0.02, matTrim],
        ['r5', L.halfSpan * 0.76, -0.68 * S, 0.25 * S, 1.32 * S, -0.04, -0.02, matBasalt],
        ['r6', L.halfSpan * 1.14, -0.56 * S, 0.22 * S, 0.96 * S, -0.02, 0.03, matBasalt],
        ['r7', L.halfSpan * 0.64, -0.44 * S, 0.20 * S, 0.74 * S, -0.03, -0.03, matTrim]
    ];
    const maxColX = L.plinthW * 0.44;
    const maxColZ = L.plinthD * 0.42;
    for (const [tag, cxRaw, czRaw, rCol, hCol, rx, rz, matCol] of colSpecs) {
        const cx = clamp(cxRaw, -maxColX, maxColX, cxRaw);
        const cz = clamp(czRaw, -maxColZ, maxColZ, czRaw);
        const colPts = hexUnitPts.map(([px, pz]) => [px * rCol, pz * rCol]);
        const colGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(colPts, hCol, 0.022 * S, {
            axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2
        }), 0.14, 0.38);
        const colMesh = makeMesh(`basalt_col_${tag}`, colGeo, matCol);
        colMesh.position.set(cx, 0.08 * S + hCol * 0.5, cz);
        colMesh.rotation.set(rx, (rand() - 0.5) * 0.45, rz);
        animGroup.add(colMesh);
    }

    // 4. Stepped arch keystone & crown capstones (top-down & back-3/4 silhouette detail)
    const keystone = markNamedPart(makeMesh(
        'basalt_arch_keystone',
        bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.86 * S, 0.44 * S, 0.92 * S, 0.06 * S, 2, 2.35, 0.86)), 0.16),
        matTrim
    ));
    keystone.position.set(0.08 * S, L.archH * 1.02, 0.02 * S);
    keystone.rotation.set(0.04, 0.08, -0.05);
    animGroup.add(keystone);

    for (const [ki, kx, ky, kz, kw, kh, kd, krz] of [
        [1, -L.halfSpan * 0.36, L.archH * 0.92, -0.06 * S, 0.78 * S, 0.28 * S, 0.84 * S, 0.28],
        [2, L.halfSpan * 0.42, L.archH * 0.90, 0.05 * S, 0.76 * S, 0.30 * S, 0.86 * S, -0.30],
        [3, -L.halfSpan * 0.64, L.archH * 0.70, 0.10 * S, 0.62 * S, 0.26 * S, 0.74 * S, 0.54],
        [4, L.halfSpan * 0.68, L.archH * 0.68, -0.08 * S, 0.64 * S, 0.28 * S, 0.72 * S, -0.52]
    ]) {
        const cap = makeMesh(`basalt_crown_ledge_${ki}`, bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(kw, kh, kd, 0.05 * S, 1, 2.4)), 0.14), matTrim);
        cap.position.set(kx, ky, kz);
        cap.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.2, krz);
        animGroup.add(cap);
    }

    // 5. Hero Asymmetric Accents: Front-left volcanic cairn + iron wayfinder lantern & Rear-right rune stele
    const cairnX = clamp(-L.halfSpan * 0.58, -maxColX, maxColX, -L.halfSpan * 0.58);
    const cairnZ = clamp(1.06 * S, -maxColZ, maxColZ, 1.06 * S);
    for (const [ci, cr, cy, csx, csy, csz] of [
        [1, 0.24 * S, L.plinthH + 0.12 * S, 1.25, 0.68, 1.15],
        [2, 0.18 * S, L.plinthH + 0.30 * S, 1.18, 0.64, 1.08],
        [3, 0.12 * S, L.plinthH + 0.44 * S, 1.12, 0.62, 1.04]
    ]) {
        const cStone = makeMesh(`basalt_cairn_${ci}`, makeFaceted(makeSmoothBlob(cr, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: csx, scaleY: csy, scaleZ: csz })), ci === 2 ? matTrim : matBasalt);
        cStone.position.set(cairnX + (ci - 2) * 0.02 * S, cy, cairnZ);
        animGroup.add(cStone);
    }

    const postX = clamp(-L.halfSpan * 0.84, -maxColX, maxColX, -L.halfSpan * 0.84);
    const postZ = clamp(0.96 * S, -maxColZ, maxColZ, 0.96 * S);
    const lanternTopY = L.plinthH + 1.56 * S;
    makeStrutBetween('wayfinder_post', [postX, L.plinthH - 0.04 * S, postZ], [postX, lanternTopY, postZ], 0.042 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('wayfinder_arm', [postX, lanternTopY - 0.06 * S, postZ], [postX + 0.38 * S, lanternTopY - 0.06 * S, postZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('wayfinder_chain', [postX + 0.34 * S, lanternTopY - 0.06 * S, postZ], [postX + 0.34 * S, lanternTopY - 0.24 * S, postZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    const lanternCap = makeMesh('wayfinder_lantern_cap', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.09 * S, 0.09 * S], [0, 0.12 * S]], 6), matIron);
    lanternCap.position.set(postX + 0.34 * S, lanternTopY - 0.26 * S, postZ);
    const lanternCore = markNamedPart(makeMesh('wayfinder_lantern_core', makeRoundedBox(0.15 * S, 0.20 * S, 0.15 * S, 0.025 * S, 1, 2.5), matEmber, false));
    lanternCore.position.set(postX + 0.34 * S, lanternTopY - 0.36 * S, postZ);
    const lanternBase = makeMesh('wayfinder_lantern_base', makeRoundedBox(0.19 * S, 0.05 * S, 0.19 * S, 0.015 * S, 1, 2.5), matIron);
    lanternBase.position.set(postX + 0.34 * S, lanternTopY - 0.48 * S, postZ);
    animGroup.add(lanternCap, lanternCore, lanternBase);

    // Rear-right weathered basalt stele with carved volcanic glyph decal
    const steleX = clamp(L.halfSpan * 0.62, -maxColX, maxColX, L.halfSpan * 0.62);
    const steleZ = clamp(-1.02 * S, -maxColZ, maxColZ, -1.02 * S);
    const steleMesh = markNamedPart(makeMesh(
        'basalt_rune_stele',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 1.08 * S, 0.20 * S, 0.04 * S, 2, 2.4, 0.84), 0.14),
        matTrim
    ));
    steleMesh.position.set(steleX, L.plinthH + 0.48 * S, steleZ);
    steleMesh.rotation.set(-0.06, Math.PI * 0.88, 0.04);
    animGroup.add(steleMesh);

    const runeDecalMat = makeCanvasDecal('mat_basalt_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = emberHex;
        ctx2d.lineWidth = Math.round(w * 0.042);
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.14);
        ctx2d.lineTo(w * 0.78, cy);
        ctx2d.lineTo(cx, h * 0.86);
        ctx2d.lineTo(w * 0.22, cy);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.26);
        ctx2d.lineTo(cx, h * 0.74);
        ctx2d.moveTo(w * 0.34, h * 0.42);
        ctx2d.lineTo(w * 0.66, h * 0.42);
        ctx2d.moveTo(w * 0.38, h * 0.58);
        ctx2d.lineTo(w * 0.62, h * 0.58);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, roughness: 0.24, metalness: 0.08,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.25 : 0.20,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.20, nightEmissive: emberHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('basalt_stele_glyph', steleMesh, runeDecalMat, [0.34 * S, 0.52 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: steleMesh
    });

    // 6. Scatter boulders & hardy moss/lichen tufts
    const boulderGeo = makeFaceted(makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.22, scaleY: 0.78, scaleZ: 1.05 }));
    for (const [bi, bx, bz, bScale] of [
        [1, -L.halfSpan * 0.46, -0.96 * S, 1.05],
        [2, L.halfSpan * 0.52, 1.02 * S, 0.95],
        [3, -L.halfSpan * 1.12, -0.82 * S, 0.85],
        [4, L.halfSpan * 1.12, 0.76 * S, 0.90],
        [5, -L.halfSpan * 0.62, 0.08 * S, 0.76],
        [6, L.halfSpan * 0.62, 0.14 * S, 0.80]
    ]) {
        const b = makeMesh(`basalt_boulder_${bi}`, boulderGeo, bi % 2 === 0 ? matTrim : matBasalt);
        b.scale.setScalar(bScale);
        b.position.set(clamp(bx, -maxColX, maxColX, bx), L.plinthH + 0.14 * S * bScale, clamp(bz, -maxColZ, maxColZ, bz));
        b.rotation.set(0.06, bi * 1.1, -0.05);
        animGroup.add(b);
    }
    boulderGeo.dispose();

    const tuftGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.12 });
    for (const [ti, tx, ty, tz, tScale] of [
        [1, -L.halfSpan * 0.36, L.archH * 1.04, -0.05 * S, 0.92],
        [2, L.halfSpan * 0.44, L.archH * 1.02, 0.08 * S, 0.85],
        [3, -L.halfSpan * 0.86, L.plinthH + 0.12 * S, -0.86 * S, 1.05],
        [4, L.halfSpan * 0.82, L.plinthH + 0.12 * S, 0.92 * S, 0.96]
    ]) {
        const tuft = makeMesh(`volcanic_moss_tuft_${ti}`, tuftGeo, matMoss);
        tuft.scale.setScalar(tScale);
        tuft.position.set(clamp(tx, -maxColX, maxColX, tx), ty, clamp(tz, -maxColZ, maxColZ, tz));
        tuft.rotation.y = ti * 0.9;
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // 7. Conditional Structure: Glowing Magma Fissure Veins, Vent Pocket & Volcanic Crystal Clusters
    if (hasMagmaVeinsAndCrystals) {
        const veinL = makeMesh(
            'magma_vein_left',
            makeTaperedTube([
                [-L.halfSpan * 0.72, L.plinthH + 0.04 * S, 0.36 * S],
                [-L.halfSpan * 0.68, L.archH * 0.36, 0.34 * S],
                [-L.halfSpan * 0.56, L.archH * 0.62, 0.24 * S]
            ], [0.055 * S, 0.042 * S, 0.022 * S], 10, 6),
            matEmber, false
        );
        const veinR = makeMesh(
            'magma_vein_right',
            makeTaperedTube([
                [L.halfSpan * 0.74, L.plinthH + 0.04 * S, -0.34 * S],
                [L.halfSpan * 0.68, L.archH * 0.38, -0.30 * S],
                [L.halfSpan * 0.54, L.archH * 0.64, -0.20 * S]
            ], [0.055 * S, 0.042 * S, 0.022 * S], 10, 6),
            matEmber, false
        );
        animGroup.add(veinL, veinR);

        const ventX = clamp(L.halfSpan * 0.56, -maxColX, maxColX, L.halfSpan * 0.56);
        const ventZ = clamp(0.68 * S, -maxColZ, maxColZ, 0.68 * S);
        const ventRim = makeMesh('magma_vent_rim', makeLatheProfile([[0.22 * S, 0], [0.36 * S, 0], [0.32 * S, 0.14 * S], [0.22 * S, 0.12 * S], [0.22 * S, 0]], 8), matBasalt);
        ventRim.position.set(ventX, L.plinthH - 0.02 * S, ventZ);
        const ventCore = markNamedPart(makeMesh('magma_vent_core', makeLatheProfile([[0, 0], [0.23 * S, 0], [0.22 * S, 0.07 * S], [0, 0.09 * S]], 8), matEmber, false));
        ventCore.position.set(ventX, L.plinthH + 0.01 * S, ventZ);
        animGroup.add(ventRim, ventCore);

        const makeCrystalGeo = (rCrystal, hCrystal) => bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [rCrystal * 0.85, 0], [rCrystal, hCrystal * 0.68], [0, hCrystal]
        ], 6)), 0.18, 0.32);

        const crystalSpecs = [
            ['r1', clamp(L.halfSpan * 0.86, -maxColX, maxColX, L.halfSpan * 0.86), L.plinthH - 0.02 * S, 0.94 * S, 0.11 * S, 0.72 * S, 0.18, 0.3, -0.22],
            ['r2', clamp(L.halfSpan * 0.98, -maxColX, maxColX, L.halfSpan * 0.98), L.plinthH - 0.02 * S, 0.82 * S, 0.085 * S, 0.52 * S, 0.28, 1.1, -0.34],
            ['r3', clamp(L.halfSpan * 0.78, -maxColX, maxColX, L.halfSpan * 0.78), L.plinthH - 0.02 * S, 0.98 * S, 0.075 * S, 0.44 * S, -0.16, 2.0, -0.18],
            ['l1', -L.halfSpan * 0.72, L.archH * 0.68, -0.24 * S, 0.095 * S, 0.58 * S, -0.24, 0.5, 0.38],
            ['l2', -L.halfSpan * 0.62, L.archH * 0.74, -0.30 * S, 0.072 * S, 0.42 * S, -0.32, 1.4, 0.26]
        ];
        for (const [ctag, cx, cy, cz, rC, hC, rx, ry, rz] of crystalSpecs) {
            const cMesh = makeMesh(`volcanic_crystal_${ctag}`, makeCrystalGeo(rC, hC), matCrystal);
            cMesh.position.set(cx, cy, clamp(cz, -maxColZ, maxColZ, cz));
            cMesh.rotation.set(rx, ry, rz);
            animGroup.add(cMesh);
        }
    }

    // 8. Standard Sockets & Passable Archway Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.06 * S, L.plinthD * 0.44], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.plinthH + 0.06 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0.08 * S, L.archH * 1.02 + 0.22 * S, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({ name: 'col_basalt_plinth', type: 'box', parentNode: animGroup, center: [0, L.plinthH * 0.5, 0], halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5], layer: 'terrain' });
    addCollider({ name: 'col_basalt_pillar_l', type: 'box', parentNode: animGroup, center: [-L.halfSpan * 0.88, L.archH * 0.48, 0], halfExtents: [0.76 * S, L.archH * 0.45, 0.88 * S], layer: 'terrain' });
    addCollider({ name: 'col_basalt_pillar_r', type: 'box', parentNode: animGroup, center: [L.halfSpan * 0.88, L.archH * 0.48, 0], halfExtents: [0.78 * S, L.archH * 0.45, 0.88 * S], layer: 'terrain' });
    addCollider({ name: 'col_basalt_arch_bridge', type: 'box', parentNode: animGroup, center: [0, L.archH * 0.94, 0], halfExtents: [L.halfSpan * 0.92, 0.48 * S, 0.62 * S], layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}