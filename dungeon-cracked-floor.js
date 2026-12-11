// Asset: dungeon_cracked_floor | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m x 2.000m grid-locked modular dungeon floor tile (top-center y=0) with beveled cracked flagstones, deep chasm vein, corner iron clamps, and optional rubble/brace grate.

export const meta = {
    id: 'dungeon_cracked_floor',
    name: 'Dungeon Cracked Floor',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_floor', 'tiling_floor'],
    sceneTags: ['dungeon', 'floor', 'cracked', 'stone', 'modular', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'obsidian_abyss', 'mossy_ruin', 'sandstone_tomb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.02 },
        crackSeverity: { type: 'number', group: 'proportion', default: 0.6, min: 0.2, max: 1.0, step: 0.2 },
        hasRubbleAndGrate: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cracked Crypt Tile', values: { colorway: 'crypt_slate', accentColor: '', slabDepth: 0.24, crackSeverity: 0.6, hasRubbleAndGrate: true, nightMode: false } },
        compact_min: { label: 'Shallow Hairline Slab', values: { colorway: 'crypt_slate', accentColor: '', slabDepth: 0.16, crackSeverity: 0.2, hasRubbleAndGrate: false, nightMode: false } },
        grand_max: { label: 'Deep Abyssal Fracture', values: { colorway: 'obsidian_abyss', accentColor: '', slabDepth: 0.34, crackSeverity: 1.0, hasRubbleAndGrate: true, nightMode: false } },
        night_or_state: { label: 'Glowing Fissure Night', values: { colorway: 'obsidian_abyss', accentColor: '#FF9E2C', slabDepth: 0.28, crackSeverity: 0.8, hasRubbleAndGrate: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Ruin Flagstone', values: { colorway: 'mossy_ruin', accentColor: '#00E5FF', slabDepth: 0.22, crackSeverity: 0.4, hasRubbleAndGrate: false, nightMode: false } }
    },
    relatedAssets: ['dungeon_arch_wall', 'dungeon_spike_trap', 'dungeon_stone_pillar', 'dungeon_iron_grate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'obsidian_abyss', 'mossy_ruin', 'sandstone_tomb'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabDepth = clamp(options.slabDepth, 0.16, 0.34, 0.24);
    const crackSeverity = clamp(options.crackSeverity, 0.2, 1.0, 0.6);
    const hasRubbleAndGrate = options.hasRubbleAndGrate !== undefined ? Boolean(options.hasRubbleAndGrate) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabDepth, crackSeverity, hasRubbleAndGrate, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#68717E', stoneAlt: '#7A8390', curb: '#535B66', chasm: '#232830', iron: '#353B45', brass: '#C79A4B', moss: '#477A48', glow: '#00E5FF' },
        obsidian_abyss: { stone: '#424752', stoneAlt: '#525866', curb: '#323740', chasm: '#1A1C22', iron: '#2A2F38', brass: '#D49A45', moss: '#3B5C4E', glow: '#FF9E2C' },
        mossy_ruin: { stone: '#647066', stoneAlt: '#778578', curb: '#4B574E', chasm: '#212A24', iron: '#343B3A', brass: '#B89452', moss: '#4E8F46', glow: '#00E5FF' },
        sandstone_tomb: { stone: '#B99E76', stoneAlt: '#CAB089', curb: '#937B58', chasm: '#3E3326', iron: '#3D3A36', brass: '#D4A24C', moss: '#6B7D48', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const fissureDepth = Math.min(slabDepth - 0.036, 0.082 + crackSeverity * 0.056);
    const L = strictLayout({
        tileSize: 2.0,
        halfTile: 1.0,
        slabDepth,
        curbW: 0.16,
        fissureDepth,
        subBaseH: slabDepth - fissureDepth,
        crackGap: 0.038 + crackSeverity * 0.068,
        crackSeverity,
        hasRubbleAndGrate,
        smoothness: roleProfile.smoothness || 2.5
    });

    const aoRange = [-L.slabDepth, 0.04];
    const matStone = makeMat('mat_floor_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: aoRange
    });
    const matStoneAlt = makeMat('mat_floor_slab_alt', 'stone_mineral', {
        color: pal.stoneAlt, roughness: 0.85, metalness: 0.03,
        microTexture: true, microKind: 'stone', aoYRange: aoRange
    });
    const matCurb = makeMat('mat_floor_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.86, metalness: 0.03,
        microTexture: true, microKind: 'stone', aoYRange: aoRange
    });
    const matChasm = makeMat('mat_floor_chasm', 'stone_mineral', {
        color: pal.chasm, roughness: 0.92, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_floor_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_floor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_floor_moss', 'secondary_trim', {
        color: pal.moss, roughness: 0.82, metalness: 0.02
    });
    const matGlow = makeMat('mat_floor_fissure_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_floor_sigil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = 'rgba(26, 30, 38, 0.72)';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(212, 162, 76, 0.65)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();

        ctx.save();
        ctx.translate(cx, cy);
        for (let i = 0; i < 8; i++) {
            ctx.rotate(Math.PI * 0.25);
            ctx.beginPath();
            ctx.moveTo(0, -w * 0.33);
            ctx.lineTo(0, -w * 0.22);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(0, -w * 0.19);
        ctx.lineTo(w * 0.13, 0);
        ctx.lineTo(0, w * 0.19);
        ctx.lineTo(-w * 0.13, 0);
        ctx.closePath();
        ctx.strokeStyle = 'rgba(26, 30, 38, 0.78)';
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.restore();
    }, {
        size: 256, clipCircle: true, roughness: 0.78, metalness: 0.06,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_floor_stone) matByName.mat_floor_stone.color.set(p.stone);
        if (matByName.mat_floor_slab_alt) matByName.mat_floor_slab_alt.color.set(p.stoneAlt);
        if (matByName.mat_floor_curb) matByName.mat_floor_curb.color.set(p.curb);
        if (matByName.mat_floor_chasm) matByName.mat_floor_chasm.color.set(p.chasm);
        if (matByName.mat_floor_iron) matByName.mat_floor_iron.color.set(p.iron);
        if (matByName.mat_floor_brass) matByName.mat_floor_brass.color.set(p.brass);
        if (matByName.mat_floor_moss) matByName.mat_floor_moss.color.set(p.moss);
        if (matByName.mat_floor_fissure_glow) {
            matByName.mat_floor_fissure_glow.color.set(g);
            setDayEmissive(matByName.mat_floor_fissure_glow, g, 0.25);
            setNightEmissive(matByName.mat_floor_fissure_glow, g, 1.65);
        }
        if (matByName.mat_floor_sigil_decal) {
            setNightEmissive(matByName.mat_floor_sigil_decal, g, 0.45);
        }
    });

    const subBaseGeo = makeRoundedBox(L.tileSize, L.subBaseH, L.tileSize, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const subBase = markNamedPart(makeMesh('floor_subbase', subBaseGeo, matChasm));
    subBase.position.set(0, -L.fissureDepth - L.subBaseH * 0.5, 0);
    animGroup.add(subBase);

    const chasmBedGeo = makeRoundedBox(1.66, 0.022, 1.66, 0.006, 1, 2.5);
    const chasmBed = markNamedPart(makeMesh('floor_fissure_bed', chasmBedGeo, matChasm));
    chasmBed.position.set(0, -L.fissureDepth + 0.005, 0);
    animGroup.add(chasmBed);

    const curbNSGeo = makeRoundedBox(L.tileSize, L.fissureDepth, L.curbW, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    const curbEWLen = L.tileSize - L.curbW * 2 - 0.006;
    const curbEWGeo = makeRoundedBox(L.curbW, L.fissureDepth, curbEWLen, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    const curbOffset = L.halfTile - L.curbW * 0.5;
    const curbY = -L.fissureDepth * 0.5;

    const curbN = markNamedPart(makeMesh('floor_curb_n', curbNSGeo, matCurb));
    curbN.position.set(0, curbY, -curbOffset);
    const curbS = markNamedPart(makeMesh('floor_curb_s', curbNSGeo, matCurb));
    curbS.position.set(0, curbY, curbOffset);
    const curbW = markNamedPart(makeMesh('floor_curb_w', curbEWGeo, matCurb));
    curbW.position.set(-curbOffset, curbY, 0);
    const curbE = markNamedPart(makeMesh('floor_curb_e', curbEWGeo, matCurb));
    curbE.position.set(curbOffset, curbY, 0);
    animGroup.add(curbN, curbS, curbW, curbE);
    curbNSGeo.dispose();
    curbEWGeo.dispose();

    const intactSpecs = [
        { name: 'flagstone_hero', w: 0.52, d: 0.52, x: -0.54, z: 0.54, mat: matStoneAlt, flat: true },
        { name: 'flagstone_outer_bl', w: 0.52, d: 0.52, x: 0.54, z: -0.54, mat: matStone, flat: false },
        { name: 'flagstone_mid_n', w: 0.46, d: 0.46, x: 0.02, z: -0.57, mat: matStoneAlt, flat: false },
        { name: 'flagstone_mid_s', w: 0.46, d: 0.46, x: -0.02, z: 0.57, mat: matStone, flat: false },
        { name: 'flagstone_mid_w', w: 0.46, d: 0.46, x: -0.57, z: 0.02, mat: matStone, flat: false },
        { name: 'flagstone_mid_e', w: 0.46, d: 0.46, x: 0.57, z: -0.02, mat: matStoneAlt, flat: false }
    ];

    let heroSlabMesh = null;
    for (const s of intactSpecs) {
        const slabH = L.fissureDepth;
        const geo = bakeConvexEdgeHighlight(makeRoundedBox(s.w, slabH, s.d, 0.016, 2, L.smoothness));
        const mesh = markNamedPart(makeMesh(s.name, geo, s.mat));
        const yJitter = s.flat ? -0.001 : (rand() - 0.5) * 0.005;
        mesh.position.set(s.x, -slabH * 0.5 + yJitter, s.z);
        if (!s.flat) {
            mesh.rotation.set((rand() - 0.5) * 0.032, (rand() - 0.5) * 0.022, (rand() - 0.5) * 0.032);
        }
        animGroup.add(mesh);
        if (s.name === 'flagstone_hero') heroSlabMesh = mesh;
    }

    if (heroSlabMesh) {
        mountSurfaceDecal('floor_sigil_decal', heroSlabMesh, matSigilDecal, [0.38, 0.38], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    const halfGap = L.crackGap * 0.5;
    const shardH = L.fissureDepth - 0.004;
    const shardSink = 0.006 + L.crackSeverity * 0.014;
    const shardTilt = 0.025 + L.crackSeverity * 0.065;

    const shardDefs = [
        {
            name: 'flagstone_shard_c1', mat: matStone, side: -1,
            pts: [[-0.27, -0.27 + halfGap], [-0.27, 0.27], [0.27 - halfGap, 0.27]]
        },
        {
            name: 'flagstone_shard_c2', mat: matStoneAlt, side: 1,
            pts: [[-0.27 + halfGap, -0.27], [0.27, -0.27], [0.27, 0.27 - halfGap]]
        },
        {
            name: 'flagstone_shard_br1', mat: matStoneAlt, side: -1,
            pts: [[-0.81, -0.81 + halfGap], [-0.81, -0.31], [-0.31 - halfGap, -0.31]]
        },
        {
            name: 'flagstone_shard_br2', mat: matStone, side: 1,
            pts: [[-0.81 + halfGap, -0.81], [-0.31, -0.81], [-0.31, -0.31 - halfGap]]
        },
        {
            name: 'flagstone_shard_fl1', mat: matStone, side: -1,
            pts: [[0.31, 0.31 + halfGap], [0.31, 0.81], [0.81 - halfGap, 0.81]]
        },
        {
            name: 'flagstone_shard_fl2', mat: matStoneAlt, side: 1,
            pts: [[0.31 + halfGap, 0.31], [0.81, 0.31], [0.81, 0.81 - halfGap]]
        }
    ];

    for (const sh of shardDefs) {
        const cx = (sh.pts[0][0] + sh.pts[1][0] + sh.pts[2][0]) / 3;
        const cz = (sh.pts[0][1] + sh.pts[1][1] + sh.pts[2][1]) / 3;
        const localPts = sh.pts.map(([px, pz]) => [px - cx, pz - cz]);
        const geo = bakeConvexEdgeHighlight(makeBeveledExtrude(localPts, shardH, 0.012, {
            axis: 'y', cornerRadius: 0.018, bevelSegments: 2
        }));
        const mesh = markNamedPart(makeMesh(sh.name, geo, sh.mat));
        const shift = halfGap * 0.25 * sh.side;
        mesh.position.set(cx + shift, -shardH * 0.5 - shardSink, cz - shift);
        mesh.rotation.set(sh.side * shardTilt * 0.72, (rand() - 0.5) * 0.02, sh.side * shardTilt * 0.72);
        animGroup.add(mesh);
    }

    const veinGeo = makeFaceted(makeRoundedBox(0.36, 0.026, 0.036 + L.crackSeverity * 0.018, 0.008, 1, 2.2));
    const veinPositions = [-0.52, 0.0, 0.52];
    for (let i = 0; i < veinPositions.length; i++) {
        const d = veinPositions[i];
        const vein = markNamedPart(makeMesh(`floor_fissure_core_${i + 1}`, veinGeo, matGlow, false));
        vein.position.set(d, -L.fissureDepth + 0.024, d);
        vein.rotation.y = -Math.PI * 0.25 + (rand() - 0.5) * 0.08;
        animGroup.add(vein);
    }
    veinGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125, 0.018, 0.125, 0.008, 1, 2.6));
    const rRivet = 0.020;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    const cornerCoords = [[-0.89, -0.89], [0.89, -0.89], [-0.89, 0.89], [0.89, 0.89]];
    for (let i = 0; i < cornerCoords.length; i++) {
        const [cx, cz] = cornerCoords[i];
        const clampMesh = markNamedPart(makeMesh(`corner_clamp_${i + 1}`, clampGeo, matIron));
        clampMesh.position.set(cx, 0.002, cz);
        const rivet = makeMesh(`corner_rivet_${i + 1}`, rivetGeo, matBrass);
        rivet.scale.set(1, 0.55, 1);
        rivet.position.set(cx, 0.011, cz);
        animGroup.add(clampMesh, rivet);
    }
    clampGeo.dispose();

    if (hasRubbleAndGrate) {
        const braceLen = 0.26 + L.crackGap * 1.4;
        const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(braceLen, 0.022, 0.056, 0.007, 1, 2.6));
        const braceOffsets = [-0.46, 0.0, 0.46];
        for (let i = 0; i < braceOffsets.length; i++) {
            const d = braceOffsets[i];
            const brace = markNamedPart(makeMesh(`crack_brace_${i + 1}`, braceGeo, matIron));
            brace.position.set(d, -0.003 - shardSink * 0.5, d);
            brace.rotation.y = Math.PI * 0.25;
            animGroup.add(brace);

            for (const [ri, sgn] of [-1, 1].entries()) {
                const span = braceLen * 0.36 * 0.7071;
                const bRiv = makeMesh(`brace_rivet_${i * 2 + ri + 1}`, rivetGeo, matBrass);
                bRiv.scale.set(0.85, 0.5, 0.85);
                bRiv.position.set(d + sgn * span, 0.008 - shardSink * 0.5, d - sgn * span);
                animGroup.add(bRiv);
            }
        }
        braceGeo.dispose();

        const rubbleSpecs = [
            { x: -0.22, z: -0.18, y: -L.fissureDepth + 0.032, r: 0.046 },
            { x: 0.18, z: 0.22, y: -L.fissureDepth + 0.030, r: 0.042 },
            { x: -0.64, z: -0.58, y: -L.fissureDepth + 0.028, r: 0.038 },
            { x: 0.62, z: 0.56, y: -L.fissureDepth + 0.030, r: 0.040 },
            { x: -0.26, z: 0.24, y: 0.004, r: 0.034 }
        ];
        for (let i = 0; i < rubbleSpecs.length; i++) {
            const rb = rubbleSpecs[i];
            const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rb.r, {
                wSeg: 7, hSeg: 5, amp: 0.26, freq: 2.2, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.0, seed: 101 + i * 17
            })));
            const rMesh = markNamedPart(makeMesh(`rubble_chunk_${i + 1}`, rGeo, i % 2 === 0 ? matStone : matCurb));
            rMesh.position.set(rb.x, rb.y, rb.z);
            rMesh.rotation.set(rand() * 0.5, rand() * Math.PI, rand() * 0.5);
            animGroup.add(rMesh);
        }

        const mossSpecs = [
            { x: -0.78, z: 0.78, r: 0.072 },
            { x: 0.78, z: -0.78, r: 0.068 },
            { x: -0.28, z: -0.24, r: 0.056 },
            { x: 0.28, z: 0.24, r: 0.054 }
        ];
        for (let i = 0; i < mossSpecs.length; i++) {
            const ms = mossSpecs[i];
            const mGeo = makeSmoothBlob(ms.r, {
                wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.4, scaleX: 1.3, scaleY: 0.42, scaleZ: 1.15, seed: 211 + i * 19
            });
            const mMesh = markNamedPart(makeMesh(`moss_patch_${i + 1}`, mGeo, matMoss));
            mMesh.position.set(ms.x, 0.003, ms.z);
            mMesh.rotation.y = rand() * Math.PI;
            animGroup.add(mMesh);
        }
    }
    rivetGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_floor_slab', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}