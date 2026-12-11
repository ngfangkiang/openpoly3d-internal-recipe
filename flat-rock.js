// Asset: flat_rock | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Stepped vinyl-chibi flat-topped stone outcrop with beveled strata slabs, chiseled buttresses, moss cushions, river pebbles, grass tufts & optional mineral crystal cluster.

export const meta = {
    id: 'flat_rock',
    name: 'Flat Rock',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['stepping_surface', 'terrain_scatter', 'stackable_top'],
    sceneTags: ['rock', 'flat_rock', 'stone', 'boulder', 'nature', 'terrain', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_granite', options: ['moss_granite', 'sandstone_mesa', 'slate_river', 'basalt_ember'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabWidth: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.15 },
        strataTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasFloraAndCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moss Granite Outcrop', values: { colorway: 'moss_granite', accentColor: '', slabWidth: 1.15, strataTiers: 2, hasFloraAndCrystals: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'River Stepping Slab', values: { colorway: 'slate_river', accentColor: '', slabWidth: 0.85, strataTiers: 1, hasFloraAndCrystals: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Mesa Shelf', values: { colorway: 'sandstone_mesa', accentColor: '', slabWidth: 1.45, strataTiers: 3, hasFloraAndCrystals: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Bioluminescent Basalt', values: { colorway: 'basalt_ember', accentColor: '#00E5FF', slabWidth: 1.15, strataTiers: 2, hasFloraAndCrystals: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Bare Flagstone', values: { colorway: 'sandstone_mesa', accentColor: '#FF9E2C', slabWidth: 1.30, strataTiers: 2, hasFloraAndCrystals: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mossy_boulder_cluster', 'stepping_stone_path', 'forest_tree_stump', 'crystal_rock_outcrop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeBeveledExtrude, makeSmoothBlob, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_granite', 'sandstone_mesa', 'slate_river', 'basalt_ember'], 'moss_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabWidth = clamp(options.slabWidth, 0.85, 1.45, 1.15);
    const strataTiers = clampInt(options.strataTiers, 1, 3, 2);
    const hasFloraAndCrystals = options.hasFloraAndCrystals !== undefined ? Boolean(options.hasFloraAndCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, slabWidth, strataTiers, hasFloraAndCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moss_granite: { primary: '#818A96', strata: '#5E6672', pebble: '#9AA3AE', moss: '#56A846', grassTip: '#7ED15B', mineral: '#79D8E8', glow: '#78F5C8', lichen: '#96B56A' },
        sandstone_mesa: { primary: '#C79B6B', strata: '#9C7048', pebble: '#D6B48B', moss: '#759B49', grassTip: '#A5B856', mineral: '#F0B85A', glow: '#FF9E2C', lichen: '#BFA46E' },
        slate_river: { primary: '#697685', strata: '#4A5563', pebble: '#8796A6', moss: '#469668', grassTip: '#68B884', mineral: '#8FD3F4', glow: '#00E5FF', lichen: '#7CA392' },
        basalt_ember: { primary: '#4C525E', strata: '#353A44', pebble: '#636B78', moss: '#3B7A57', grassTip: '#53A678', mineral: '#5CE1E6', glow: '#00E5FF', lichen: '#5D8C7B' }
    };
    const pal = PALETTES[colorway] || PALETTES.moss_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.14 * S;
    const mainH = 0.20 * S;
    const tier2H = 0.13 * S;
    const tier3H = 0.09 * S;
    const mainBotY = baseH - 0.025 * S;
    const mainTopY = mainBotY + mainH;
    const tier2TopY = mainTopY + tier2H - 0.02 * S;

    const L = strictLayout({
        S,
        slabW: slabWidth * S,
        slabD: slabWidth * 0.84 * S,
        baseH,
        mainH,
        tier2H,
        tier3H,
        mainBotY,
        mainTopY,
        tier2TopY,
        strataTiers,
        hasFloraAndCrystals
    });

    const matPrimary = makeMat('mat_rock_primary', 'stone_mineral', {
        color: pal.primary, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
        aoBottom: 0.56, aoTop: 1.0
    });
    const matStrata = makeMat('mat_rock_strata', 'secondary_trim', {
        color: pal.strata, roughness: 0.85, metalness: 0.03,
        microKind: 'stone', weathering: 'subtle',
        aoBottom: 0.50, aoTop: 0.96
    });
    const matPebble = makeMat('mat_rock_pebble', 'stone_mineral', {
        color: pal.pebble, roughness: 0.52, metalness: 0.04,
        aoBottom: 0.62, aoTop: 1.0
    });
    const matMoss = makeMat('mat_rock_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.76, metalness: 0.02,
        aoBottom: 0.60, aoTop: 1.0
    });
    const matMineral = makeMat('mat_rock_mineral', 'metal_hardware', {
        color: pal.mineral, roughness: 0.16, metalness: 0.14, hdrMetalness: 0.35,
        surfaceFinish: 'glossy', aoBottom: 0.75, aoTop: 1.0
    });
    const matGlow = makeMat('mat_rock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 128, seed: 41, baseColor: pal.moss, tipColor: pal.grassTip
    });
    const matGrass = makeMat('mat_rock_grass', 'cloth_accent', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.72, metalness: 0.02, aoBottom: 0.48, aoTop: 1.0
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rock_primary) matByName.mat_rock_primary.color.set(p.primary);
        if (matByName.mat_rock_strata) matByName.mat_rock_strata.color.set(p.strata);
        if (matByName.mat_rock_pebble) matByName.mat_rock_pebble.color.set(p.pebble);
        if (matByName.mat_rock_moss) matByName.mat_rock_moss.color.set(p.moss);
        if (matByName.mat_rock_mineral) matByName.mat_rock_mineral.color.set(p.mineral);
        if (matByName.mat_rock_glow) {
            matByName.mat_rock_glow.color.set(g);
            setDayEmissive(matByName.mat_rock_glow, g, 0.24);
            setNightEmissive(matByName.mat_rock_glow, g, 1.55);
        }
    });

    const hw = L.slabW * 0.5;
    const hd = L.slabD * 0.5;

    const basePts = [
        [-hw * 0.96, -hd * 0.42],
        [-hw * 0.62, -hd * 0.98],
        [hw * 0.16, -hd * 1.04],
        [hw * 0.86, -hd * 0.68],
        [hw * 1.05, -hd * 0.05],
        [hw * 0.88, hd * 0.72],
        [hw * 0.24, hd * 1.02],
        [-hw * 0.54, hd * 0.94],
        [-hw * 0.98, hd * 0.44]
    ];
    const baseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(basePts, L.baseH, 0.032 * S, {
        axis: 'y', cornerRadius: 0.09 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
    }));
    const baseLedge = markNamedPart(makeMesh('flat_rock_base_ledge', baseGeo, matStrata));
    baseLedge.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseLedge);

    const mainPts = [
        [-hw * 0.86, -hd * 0.36],
        [-hw * 0.52, -hd * 0.86],
        [hw * 0.18, -hd * 0.90],
        [hw * 0.78, -hd * 0.56],
        [hw * 0.92, -hd * 0.02],
        [hw * 0.74, hd * 0.64],
        [hw * 0.16, hd * 0.88],
        [-hw * 0.48, hd * 0.80],
        [-hw * 0.86, hd * 0.36]
    ];
    const mainGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mainPts, L.mainH, 0.036 * S, {
        axis: 'y', cornerRadius: 0.085 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
    }));
    const mainSlab = markNamedPart(makeMesh('flat_rock_main_slab', mainGeo, matPrimary));
    mainSlab.position.set(0.02 * S, L.mainBotY + L.mainH * 0.5, 0.01 * S);
    animGroup.add(mainSlab);

    if (L.strataTiers >= 2) {
        const t2w = hw * 0.56;
        const t2d = hd * 0.54;
        const tier2Pts = [
            [-t2w * 0.92, -t2d * 0.30],
            [-t2w * 0.48, -t2d * 0.92],
            [t2w * 0.46, -t2d * 0.88],
            [t2w * 0.95, -t2d * 0.18],
            [t2w * 0.74, t2d * 0.72],
            [-t2w * 0.18, t2d * 0.92],
            [-t2w * 0.88, t2d * 0.46]
        ];
        const tier2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(tier2Pts, L.tier2H, 0.028 * S, {
            axis: 'y', cornerRadius: 0.06 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
        }));
        const tier2Slab = markNamedPart(makeMesh('flat_rock_upper_tier', tier2Geo, matPrimary));
        tier2Slab.position.set(-hw * 0.30, L.mainTopY + L.tier2H * 0.5 - 0.02 * S, -hd * 0.24);
        animGroup.add(tier2Slab);
    }

    if (L.strataTiers >= 3) {
        const t3w = hw * 0.32;
        const t3d = hd * 0.30;
        const tier3Pts = [
            [-t3w * 0.88, -t3d * 0.35],
            [-t3w * 0.30, -t3d * 0.92],
            [t3w * 0.68, -t3d * 0.72],
            [t3w * 0.92, t3d * 0.20],
            [t3w * 0.28, t3d * 0.88],
            [-t3w * 0.78, t3d * 0.52]
        ];
        const tier3Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(tier3Pts, L.tier3H, 0.022 * S, {
            axis: 'y', cornerRadius: 0.045 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
        }));
        const tier3Slab = markNamedPart(makeMesh('flat_rock_crown_tier', tier3Geo, matStrata));
        tier3Slab.position.set(-hw * 0.38, L.tier2TopY + L.tier3H * 0.5 - 0.018 * S, -hd * 0.30);
        animGroup.add(tier3Slab);
    }

    const buttressSpecs = [
        { name: 'flat_rock_buttress_1', pos: [hw * 0.76, 0.13 * S, hd * 0.32], r: 0.16 * S, sx: 1.25, sy: 0.72, sz: 0.95, ry: 0.4 },
        { name: 'flat_rock_buttress_2', pos: [-hw * 0.78, 0.14 * S, hd * 0.22], r: 0.15 * S, sx: 1.15, sy: 0.76, sz: 1.05, ry: -0.6 },
        { name: 'flat_rock_buttress_3', pos: [hw * 0.22, 0.13 * S, -hd * 0.78], r: 0.17 * S, sx: 1.32, sy: 0.68, sz: 0.90, ry: 1.2 }
    ];
    for (const [idx, b] of buttressSpecs.entries()) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(b.r, {
            wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.1, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: 101 + idx * 17
        })));
        const bMesh = markNamedPart(makeMesh(b.name, bGeo, idx === 1 ? matPrimary : matStrata));
        bMesh.position.set(b.pos[0], b.pos[1], b.pos[2]);
        bMesh.rotation.set((rand() - 0.5) * 0.06, b.ry, (rand() - 0.5) * 0.06);
        animGroup.add(bMesh);
    }

    const mossSpecs = [
        { name: 'flat_rock_moss_pad_1', pos: [-hw * 0.52, L.mainTopY - 0.005 * S, hd * 0.38], r: 0.14 * S, sx: 1.35, sy: 0.34, sz: 1.05 },
        { name: 'flat_rock_moss_pad_2', pos: [hw * 0.44, L.mainTopY - 0.005 * S, -hd * 0.44], r: 0.13 * S, sx: 1.25, sy: 0.32, sz: 1.15 },
        { name: 'flat_rock_moss_pad_3', pos: [hw * 0.68, L.baseH + 0.02 * S, -hd * 0.10], r: 0.11 * S, sx: 1.10, sy: 0.42, sz: 1.25 },
        { name: 'flat_rock_moss_pad_4', pos: [-hw * 0.18, L.strataTiers >= 2 ? L.tier2TopY - 0.005 * S : L.mainTopY - 0.005 * S, -hd * 0.32], r: 0.12 * S, sx: 1.20, sy: 0.30, sz: 0.95 }
    ];
    for (const [idx, m] of mossSpecs.entries()) {
        const mGeo = makeSmoothBlob(m.r, {
            wSeg: 10, hSeg: 7, amp: 0.10, freq: 2.4, scaleX: m.sx, scaleY: m.sy, scaleZ: m.sz, seed: 211 + idx * 13
        });
        const mMesh = makeMesh(m.name, mGeo, matMoss);
        mMesh.position.set(m.pos[0], m.pos[1], m.pos[2]);
        mMesh.rotation.y = rand() * Math.PI * 2;
        animGroup.add(mMesh);
    }

    const pebbleSpecs = [
        [hw * 0.92, 0.042 * S, hd * 0.52, 0.072 * S, 1.35, 0.58, 1.05],
        [hw * 0.62, 0.036 * S, hd * 0.88, 0.058 * S, 1.20, 0.55, 0.95],
        [-hw * 0.72, 0.040 * S, hd * 0.78, 0.068 * S, 1.28, 0.56, 1.12],
        [-hw * 0.98, 0.038 * S, -hd * 0.18, 0.062 * S, 1.18, 0.60, 0.92],
        [-hw * 0.36, 0.044 * S, -hd * 0.94, 0.070 * S, 1.32, 0.58, 1.02],
        [hw * 0.84, 0.034 * S, -hd * 0.62, 0.055 * S, 1.22, 0.54, 1.08]
    ];
    for (const [idx, [px, py, pz, rPebble, sx, sy, sz]] of pebbleSpecs.entries()) {
        const pGeo = makeSmoothBlob(rPebble, {
            wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.0, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 307 + idx * 19
        });
        const pMesh = makeMesh(`flat_rock_pebble_${idx + 1}`, pGeo, idx % 2 === 0 ? matPebble : matPrimary);
        pMesh.position.set(px, py, pz);
        pMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        animGroup.add(pMesh);
    }

    const grassSpots = [
        [-hw * 0.82, 0.01 * S, hd * 0.58, 0.24 * S, 0.20 * S],
        [hw * 0.88, 0.01 * S, -hd * 0.36, 0.22 * S, 0.18 * S],
        [-hw * 0.14, 0.01 * S, -hd * 0.92, 0.25 * S, 0.21 * S]
    ];
    for (const [idx, [gx, gy, gz, gw, gh]] of grassSpots.entries()) {
        const clump = makeGroundFoliageClump(`flat_rock_grass_clump_${idx + 1}`, matGrass, {
            blades: 5, width: gw, height: gh, tiltDeg: 28, shadow: false
        });
        clump.position.set(gx, gy, gz);
        clump.rotation.y = rand() * Math.PI * 2;
        animGroup.add(clump);
    }

    const lichenDecalMat = makeCanvasDecal('mat_flat_rock_lichen_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = 'rgba(255, 248, 226, 0.28)';
        ctx2d.lineWidth = w * 0.035;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0.2, Math.PI * 1.72);
        ctx2d.stroke();
        ctx2d.fillStyle = 'rgba(136, 178, 96, 0.42)';
        for (const [ox, oy, rDot] of [[-0.18, -0.14, 0.09], [0.22, -0.06, 0.07], [-0.08, 0.20, 0.08], [0.14, 0.16, 0.06]]) {
            ctx2d.beginPath();
            ctx2d.arc(cx + ox * w, cy + oy * h, rDot * w, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 256, height: 256, roughness: 0.82, metalness: 0.02, transparent: true, clipCircle: true });
    mountSurfaceDecal('flat_rock_lichen_ring', mainSlab, lichenDecalMat, [L.slabW * 0.42, L.slabW * 0.42], {
        face: '+y', shape: 'circle', offsetUV: [0.10 * S, -0.06 * S], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    if (L.hasFloraAndCrystals) {
        const clusterBaseY = (L.strataTiers >= 2 ? L.tier2TopY : L.mainTopY) - 0.02 * S;
        const clusterX = -hw * 0.42;
        const clusterZ = -hd * 0.36;
        const crystalSpecs = [
            { name: 'flat_rock_crystal_1', dx: 0, dz: 0, rCrystal: 0.052 * S, h: 0.24 * S, rx: -0.14, rz: 0.12 },
            { name: 'flat_rock_crystal_2', dx: 0.065 * S, dz: 0.04 * S, rCrystal: 0.038 * S, h: 0.17 * S, rx: 0.16, rz: -0.22 },
            { name: 'flat_rock_crystal_3', dx: -0.055 * S, dz: 0.05 * S, rCrystal: 0.034 * S, h: 0.14 * S, rx: 0.20, rz: 0.24 }
        ];
        for (const c of crystalSpecs) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [c.rCrystal * 0.85, 0], [c.rCrystal, c.h * 0.68], [0, c.h]
            ], 6)));
            const cMesh = markNamedPart(makeMesh(c.name, cGeo, matMineral));
            cMesh.position.set(clusterX + c.dx, clusterBaseY, clusterZ + c.dz);
            cMesh.rotation.set(c.rx, rand() * Math.PI, c.rz);
            animGroup.add(cMesh);
        }

        const sporeGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.9, scaleZ: 1.0 });
        const sporeSpots = [
            [clusterX + 0.08 * S, clusterBaseY + 0.025 * S, clusterZ + 0.09 * S],
            [-hw * 0.48, L.mainTopY + 0.02 * S, hd * 0.36],
            [hw * 0.42, L.mainTopY + 0.02 * S, -hd * 0.42]
        ];
        for (const [idx, [sx, sy, sz]] of sporeSpots.entries()) {
            const sp = makeMesh(`flat_rock_spore_${idx + 1}`, sporeGeo, matGlow, false);
            sp.position.set(sx, sy, sz);
            animGroup.add(sp);
        }
        sporeGeo.dispose();
    }

    addSocket('top_stack', animGroup, [0.12 * S, L.mainTopY, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, 0, L.slabD * 0.56], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_flat_rock_main', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}