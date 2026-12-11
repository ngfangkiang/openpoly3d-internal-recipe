// Asset: modular_stone_floor_cracked | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked modular cracked stone floor tile (top-center y=0, diagonal fracture, optional iron grate & moss)
// Rig: static_diorama | Sockets: snap_left, snap_right, tile_center

export const meta = {
    id: 'modular_stone_floor_cracked',
    name: 'Modular Cracked Stone Floor',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_floor', 'tiling_floor'],
    sceneTags: ['dungeon', 'floor', 'stone', 'cracked', 'modular', 'ruin', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_ruin', 'obsidian_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.32, step: 0.04 },
        crackDepth: { type: 'number', group: 'proportion', default: 0.055, min: 0.035, max: 0.085, step: 0.01 },
        hasIronGrate: { type: 'boolean', group: 'structure', default: true },
        hasMossDebris: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Cracked Tile',
            values: { colorway: 'crypt_slate', accentColor: '', slabThickness: 0.22, crackDepth: 0.055, hasIronGrate: true, hasMossDebris: true, nightMode: false }
        },
        compact_min: {
            label: 'Slim Bare Flagstone',
            values: { colorway: 'crypt_slate', accentColor: '', slabThickness: 0.16, crackDepth: 0.035, hasIronGrate: false, hasMossDebris: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep Ruin Vault Slab',
            values: { colorway: 'sandstone_ruin', accentColor: '', slabThickness: 0.32, crackDepth: 0.085, hasIronGrate: true, hasMossDebris: true, nightMode: false }
        },
        night_or_state: {
            label: 'Ember Fissure Night',
            values: { colorway: 'obsidian_basalt', accentColor: '#FF9E2C', slabThickness: 0.24, crackDepth: 0.065, hasIronGrate: true, hasMossDebris: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Overgrown Sandstone',
            values: { colorway: 'sandstone_ruin', accentColor: '#3FB950', slabThickness: 0.20, crackDepth: 0.075, hasIronGrate: false, hasMossDebris: true, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_dungeon_wall_cracked',
        'modular_stone_floor_grate',
        'modular_dungeon_pillar_ruined',
        'modular_stone_stairs_2m'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_ruin', 'obsidian_basalt'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.16, 0.32, 0.22);
    const crackDepth = clamp(options.crackDepth, 0.035, 0.085, 0.055);
    const hasIronGrate = options.hasIronGrate !== undefined ? Boolean(options.hasIronGrate) : true;
    const hasMossDebris = options.hasMossDebris !== undefined ? Boolean(options.hasMossDebris) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, crackDepth, hasIronGrate, hasMossDebris, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_slate: {
            stone: '#737B87',
            stoneAlt: '#5C6470',
            mortar: '#2F343D',
            iron: '#363D47',
            brass: '#C89B4B',
            moss: '#3F7D4C',
            glow: '#00E5FF',
            decal: '#464D58'
        },
        sandstone_ruin: {
            stone: '#C6AC84',
            stoneAlt: '#A88E67',
            mortar: '#574835',
            iron: '#3E3B38',
            brass: '#D4A24C',
            moss: '#4E8245',
            glow: '#3FB950',
            decal: '#7D6648'
        },
        obsidian_basalt: {
            stone: '#484D59',
            stoneAlt: '#363A45',
            mortar: '#1F2229',
            iron: '#2C313A',
            brass: '#C98A42',
            moss: '#366347',
            glow: '#FF9E2C',
            decal: '#2C303A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabThickness,
        crackDepth,
        paverH: crackDepth + 0.022,
        subSlabH: Math.max(0.08, slabThickness - crackDepth),
        mortarTopY: -crackDepth,
        grateSize: 0.44,
        hasIronGrate,
        hasMossDebris
    });

    const aoRange = [-L.slabThickness, 0.02];
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

    const matStone = makeMat('mat_floor_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: aoRange, weathering: 'subtle'
    });
    const matStoneAlt = makeMat('mat_floor_stone_alt', 'stone_mineral', {
        color: pal.stoneAlt, roughness: 0.86, metalness: 0.03, aoYRange: aoRange, weathering: 'subtle'
    });
    const matMortar = makeMat('mat_floor_mortar', 'stone_mineral', {
        color: pal.mortar, roughness: 0.92, metalness: 0.0, aoYRange: aoRange
    });
    const matIron = makeMat('mat_floor_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_floor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_floor_moss', 'secondary_trim', {
        color: pal.moss, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_floor_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDecal = makeCanvasDecal('mat_floor_mason_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(30, 34, 42, 0.62)';
        ctx.lineWidth = Math.max(4, w * 0.024);
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.34;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter);
        ctx.lineTo(cx + rOuter * 0.86, cy);
        ctx.lineTo(cx, cy + rOuter);
        ctx.lineTo(cx - rOuter * 0.86, cy);
        ctx.closePath();
        ctx.stroke();

        ctx.lineWidth = Math.max(3, w * 0.016);
        ctx.beginPath();
        ctx.moveTo(cx - rOuter * 0.45, cy - rOuter * 0.22);
        ctx.lineTo(cx + rOuter * 0.45, cy - rOuter * 0.22);
        ctx.moveTo(cx, cy - rOuter * 0.58);
        ctx.lineTo(cx, cy + rOuter * 0.58);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(22, 26, 32, 0.45)';
        ctx.lineWidth = Math.max(2, w * 0.012);
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.78);
        ctx.lineTo(w * 0.36, h * 0.64);
        ctx.lineTo(w * 0.48, h * 0.71);
        ctx.stroke();
    }, { size: 256, roughness: 0.88, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_floor_stone) matByName.mat_floor_stone.color.set(p.stone);
        if (matByName.mat_floor_stone_alt) matByName.mat_floor_stone_alt.color.set(p.stoneAlt);
        if (matByName.mat_floor_mortar) matByName.mat_floor_mortar.color.set(p.mortar);
        if (matByName.mat_floor_iron) matByName.mat_floor_iron.color.set(p.iron);
        if (matByName.mat_floor_brass) matByName.mat_floor_brass.color.set(p.brass);
        if (matByName.mat_floor_moss) matByName.mat_floor_moss.color.set(p.moss);
        if (matByName.mat_floor_glow) {
            matByName.mat_floor_glow.color.set(g);
            setDayEmissive(matByName.mat_floor_glow, g, 0.25);
            setNightEmissive(matByName.mat_floor_glow, g, 1.55);
        }
    });

    // 1. Primary 2.000m x 2.000m Grid-Locked Structural Sub-Slab (flat X/Z mating faces)
    const subSlabGeo = makeRoundedBox(L.tileW, L.subSlabH, L.tileD, 0.010, {
        segments: 1, smoothness: 2.6, flatAxes: ['x', 'z']
    });
    const subSlab = markNamedPart(makeMesh('floor_sub_slab', subSlabGeo, matStoneAlt));
    subSlab.position.set(0, -L.slabThickness + L.subSlabH * 0.5, 0);
    animGroup.add(subSlab);
    subSlabGeo.dispose();

    // 2. Recessed Dark Mortar & Fissure Bed
    const mortarBedH = 0.024;
    const mortarGeo = makeRoundedBox(L.tileW - 0.008, mortarBedH, L.tileD - 0.008, 0.006, 1, 2.5);
    const mortarBed = markNamedPart(makeMesh('floor_mortar_bed', mortarGeo, matMortar));
    mortarBed.position.set(0, L.mortarTopY - mortarBedH * 0.5 + 0.006, 0);
    animGroup.add(mortarBed);
    mortarGeo.dispose();

    // 3. Perimeter & Intact Flagstone Pavers (strictly inside [-0.996, +0.996], embedded into mortar bed)
    const paverSpecs = [
        // Front-left intact hero paver (carries mason mark decal)
        { name: 'floor_paver_fl', x: -0.66, z: 0.66, w: 0.64, d: 0.64, yOff: 0.0, alt: false, hero: true },
        // Front-center intact paver
        { name: 'floor_paver_fc', x: 0.04, z: 0.69, w: 0.68, d: 0.58, yOff: -0.002, alt: true },
        // Front-right corner (shortened slightly if grate is present, or intact slab)
        { name: 'floor_paver_fr', x: 0.70, z: 0.68, w: 0.56, d: 0.60, yOff: -0.001, alt: false },
        // Mid-left perimeter paver
        { name: 'floor_paver_ml', x: -0.69, z: 0.02, w: 0.58, d: 0.56, yOff: -0.003, alt: true },
        // Mid-right perimeter paver
        { name: 'floor_paver_mr', x: 0.69, z: 0.04, w: 0.58, d: 0.60, yOff: 0.0, alt: false },
        // Back-left corner paver
        { name: 'floor_paver_bl', x: -0.68, z: -0.66, w: 0.60, d: 0.64, yOff: -0.002, alt: false },
        // Back-center paver
        { name: 'floor_paver_bc', x: 0.02, z: -0.69, w: 0.66, d: 0.58, yOff: -0.003, alt: true },
        // Back-right perimeter border (leaves pocket for grate when hasIronGrate is true)
        { name: 'floor_paver_br_a', x: 0.69, z: -0.84, w: 0.58, d: 0.28, yOff: -0.001, alt: false },
        { name: 'floor_paver_br_b', x: 0.85, z: -0.49, w: 0.26, d: 0.36, yOff: -0.002, alt: true },
        // Extra inner infill when grate is disabled
        { name: 'floor_paver_br_c', x: 0.53, z: -0.49, w: 0.32, d: 0.36, yOff: -0.004, alt: false, skipWhenGrate: true }
    ];

    let heroPaverMesh = null;
    for (let i = 0; i < paverSpecs.length; i++) {
        const sp = paverSpecs[i];
        if (sp.skipWhenGrate && L.hasIronGrate) continue;
        const geo = bakeConvexEdgeHighlight(makeRoundedBox(sp.w, L.paverH, sp.d, 0.014, 2, smoothVal), 0.14);
        const mesh = markNamedPart(makeMesh(sp.name, geo, sp.alt ? matStoneAlt : matStone));
        const jitterRx = sp.hero ? 0 : (rand() - 0.5) * 0.016;
        const jitterRz = sp.hero ? 0 : (rand() - 0.5) * 0.016;
        mesh.position.set(sp.x, -L.paverH * 0.5 + sp.yOff, sp.z);
        mesh.rotation.set(jitterRx, 0, jitterRz);
        animGroup.add(mesh);
        geo.dispose();
        if (sp.hero) heroPaverMesh = mesh;
    }

    // 4. Jagged Fractured Center Slabs bordering the diagonal crack (sculpted via makeBeveledExtrude)
    const fracturedSlabs = [
        {
            name: 'floor_crack_slab_nw',
            pos: [-0.20, -L.paverH * 0.5 - 0.005, -0.18],
            rot: [0.022, 0, -0.028],
            alt: false,
            pts: [[-0.22, -0.22], [0.24, -0.20], [0.14, -0.02], [-0.04, 0.14], [-0.24, 0.18]]
        },
        {
            name: 'floor_crack_slab_se',
            pos: [0.22, -L.paverH * 0.5 - 0.007, 0.18],
            rot: [-0.025, 0, 0.026],
            alt: true,
            pts: [[-0.14, -0.18], [0.22, -0.20], [0.24, 0.22], [-0.22, 0.20], [-0.06, 0.02]]
        },
        {
            name: 'floor_crack_slab_ne',
            pos: [0.24, -L.paverH * 0.5 - 0.004, -0.22],
            rot: [0.018, 0, 0.022],
            alt: false,
            pts: [[-0.16, -0.16], [0.18, -0.16], [0.18, 0.14], [-0.04, 0.18], [-0.18, 0.04]]
        },
        {
            name: 'floor_crack_slab_sw',
            pos: [-0.22, -L.paverH * 0.5 - 0.008, 0.22],
            rot: [-0.028, 0, -0.024],
            alt: true,
            pts: [[-0.20, -0.14], [0.02, -0.18], [0.18, -0.02], [0.16, 0.18], [-0.20, 0.18]]
        },
        {
            name: 'floor_crack_slab_core',
            pos: [0.01, -L.paverH * 0.5 - L.crackDepth * 0.34, 0.01],
            rot: [0.045, 0.12, -0.052],
            alt: false,
            pts: [[-0.14, -0.10], [0.12, -0.13], [0.15, 0.06], [-0.06, 0.14], [-0.15, 0.04]]
        }
    ];

    for (let i = 0; i < fracturedSlabs.length; i++) {
        const fs = fracturedSlabs[i];
        const fGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(fs.pts, L.paverH * 0.94, 0.012, { axis: 'y', cornerRadius: 0.012 }),
            0.16
        );
        const fMesh = markNamedPart(makeMesh(fs.name, fGeo, fs.alt ? matStoneAlt : matStone));
        fMesh.position.set(fs.pos[0], fs.pos[1], fs.pos[2]);
        fMesh.rotation.set(fs.rot[0], fs.rot[1], fs.rot[2]);
        animGroup.add(fMesh);
        fGeo.dispose();
    }

    // 5. Deep Fissure Wedge Shards embedded along the crack channel
    const shardSpecs = [
        { pos: [-0.30, L.mortarTopY + 0.014, 0.04], scale: [0.11, 0.036, 0.07], rot: [0.14, 0.45, -0.18] },
        { pos: [0.06, L.mortarTopY + 0.016, -0.32], scale: [0.09, 0.038, 0.10], rot: [-0.16, 1.12, 0.12] },
        { pos: [-0.08, L.mortarTopY + 0.012, 0.34], scale: [0.12, 0.034, 0.08], rot: [0.12, -0.62, 0.22] },
        { pos: [0.33, L.mortarTopY + 0.015, -0.03], scale: [0.08, 0.036, 0.11], rot: [-0.18, 0.32, -0.14] }
    ];
    for (let i = 0; i < shardSpecs.length; i++) {
        const sh = shardSpecs[i];
        const sGeo = makeFaceted(makeRoundedBox(sh.scale[0], sh.scale[1], sh.scale[2], 0.008, 1, 2.2));
        const sMesh = makeMesh(`floor_fissure_shard_${i + 1}`, sGeo, i % 2 === 0 ? matStoneAlt : matStone);
        sMesh.position.set(sh.pos[0], sh.pos[1], sh.pos[2]);
        sMesh.rotation.set(sh.rot[0], sh.rot[1], sh.rot[2]);
        animGroup.add(sMesh);
        sGeo.dispose();
    }

    // 6. Localized Mineral / Arcane Fissure Vein Nodes (deep inside fracture, <= 4% area)
    const veinCoords = [
        [-0.14, L.mortarTopY + 0.009, 0.10, 0.042, 0.022, 0.075, 0.65],
        [0.12, L.mortarTopY + 0.009, -0.10, 0.038, 0.020, 0.082, -0.58],
        [-0.02, L.mortarTopY + 0.008, -0.22, 0.032, 0.018, 0.064, 0.25],
        [0.18, L.mortarTopY + 0.008, 0.04, 0.030, 0.018, 0.058, 1.05]
    ];
    for (let i = 0; i < veinCoords.length; i++) {
        const vc = veinCoords[i];
        const vGeo = makeFaceted(new THREE.OctahedronGeometry(1.0, 0));
        vGeo.scale(vc[3], vc[4], vc[5]);
        const vMesh = markNamedPart(makeMesh(`floor_fissure_vein_${i + 1}`, vGeo, matGlow, false));
        vMesh.position.set(vc[0], vc[1], vc[2]);
        vMesh.rotation.y = vc[6];
        animGroup.add(vMesh);
        vGeo.dispose();
    }

    // 7. Carved Mason Mark Decal on Hero Paver
    if (heroPaverMesh) {
        mountSurfaceDecal('floor_mason_decal', heroPaverMesh, matDecal, [0.34, 0.34], {
            face: '+y',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    // 8. Optional Recessed Wrought-Iron Drainage Grate & Brass Bolts (structure knob)
    if (L.hasIronGrate) {
        const grateCx = 0.56;
        const grateCz = -0.49;
        const frameGeo = bakeConvexEdgeHighlight(
            makeRecessedPanel(L.grateSize, L.paverH, L.grateSize, 0.045, 0.032, 0.006, { upAxis: '+y' }),
            0.14
        );
        const grateFrame = markNamedPart(makeMesh('floor_grate_frame', frameGeo, matIron));
        grateFrame.position.set(grateCx, -L.paverH * 0.5 - 0.003, grateCz);
        animGroup.add(grateFrame);
        frameGeo.dispose();

        const barSpan = L.grateSize - 0.075;
        const barGeo = makeRoundedBox(0.022, 0.014, barSpan, 0.004, 1, 2.5);
        for (let b = -2; b <= 2; b++) {
            const bar = makeMesh(`floor_grate_bar_${b + 3}`, barGeo, matIron);
            bar.position.set(grateCx + b * 0.068, -0.014, grateCz);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const crossGeo = makeRoundedBox(barSpan, 0.010, 0.024, 0.003, 1, 2.5);
        const crossBar = makeMesh('floor_grate_crossbar', crossGeo, matIron);
        crossBar.position.set(grateCx, -0.022, grateCz);
        animGroup.add(crossBar);
        crossGeo.dispose();

        const boltGeo = new THREE.CylinderGeometry(0.015, 0.018, 0.010, 6);
        const boltOff = L.grateSize * 0.5 - 0.024;
        let boltIdx = 0;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                boltIdx++;
                const bolt = makeMesh(`floor_grate_bolt_${boltIdx}`, boltGeo, matBrass);
                bolt.position.set(grateCx + sx * boltOff, -0.002, grateCz + sz * boltOff);
                animGroup.add(bolt);
            }
        }
        boltGeo.dispose();
    }

    // 9. Optional Organic Moss Cushions & Loose Crumbled Rubble (structure knob)
    if (L.hasMossDebris) {
        const mossSpots = [
            { pos: [-0.36, -0.008, -0.34], sx: 0.14, sy: 0.026, sz: 0.11, ry: 0.4 },
            { pos: [0.36, -0.008, 0.34], sx: 0.12, sy: 0.024, sz: 0.14, ry: -0.6 },
            { pos: [-0.40, -0.006, 0.32], sx: 0.10, sy: 0.020, sz: 0.09, ry: 1.1 },
            { pos: [0.32, -0.007, -0.24], sx: 0.09, sy: 0.022, sz: 0.11, ry: 0.2 }
        ];
        for (let i = 0; i < mossSpots.length; i++) {
            const ms = mossSpots[i];
            const mGeo = makeSmoothBlob(1.0, {
                wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.8,
                scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: 31 + i * 17
            });
            const mMesh = markNamedPart(makeMesh(`floor_moss_tuft_${i + 1}`, mGeo, matMoss));
            mMesh.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
            mMesh.rotation.y = ms.ry;
            animGroup.add(mMesh);
            mGeo.dispose();
        }

        const rubbleSpots = [
            { pos: [-0.46, 0.006, 0.18], r: 0.036, sy: 0.55, ry: 0.3 },
            { pos: [0.44, 0.005, 0.46], r: 0.030, sy: 0.50, ry: 1.4 },
            { pos: [-0.14, 0.005, -0.46], r: 0.032, sy: 0.52, ry: -0.8 },
            { pos: [0.18, 0.004, 0.42], r: 0.024, sy: 0.48, ry: 0.9 },
            { pos: [-0.52, 0.004, -0.22], r: 0.026, sy: 0.50, ry: 2.1 }
        ];
        for (let i = 0; i < rubbleSpots.length; i++) {
            const rb = rubbleSpots[i];
            const rGeo = makeFaceted(makeSmoothBlob(rb.r, {
                wSeg: 6, hSeg: 5, amp: 0.22, freq: 3.1,
                scaleX: 1.2, scaleY: rb.sy, scaleZ: 0.9, seed: 73 + i * 13
            }));
            const rMesh = makeMesh(`floor_rubble_chip_${i + 1}`, rGeo, i % 2 === 0 ? matStone : matStoneAlt);
            rMesh.position.set(rb.pos[0], rb.pos[1], rb.pos[2]);
            rMesh.rotation.y = rb.ry;
            animGroup.add(rMesh);
            rGeo.dispose();
        }
    }

    // 10. Modular 2.000m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_floor_slab', type: 'box', parentNode: animGroup, layer: 'architecture' });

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