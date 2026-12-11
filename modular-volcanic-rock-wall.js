// Asset: modular_volcanic_rock_wall | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked volcanic basalt rock wall with 3 crag silhouettes, recessed geothermal vent & glowing magma fissures.

export const meta = {
    id: 'modular_volcanic_rock_wall',
    name: 'Modular Volcanic Rock Wall',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'lava_fissure_glow'],
    sceneTags: ['volcanic', 'rock', 'wall', 'modular', 'basalt', 'lava', 'cave'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_basalt', options: ['obsidian_basalt', 'ash_caldera', 'sulfur_vent'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        cragStyle: { type: 'select', group: 'structure', default: 'basalt_columns', options: ['basalt_columns', 'jagged_crag', 'fortified_masonry'] },
        hasMagmaVein: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Basalt Column Lava Wall',
            values: { colorway: 'obsidian_basalt', accentColor: '', wallHeight: 3.0, cragStyle: 'basalt_columns', hasMagmaVein: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Ash Crag Wall',
            values: { colorway: 'ash_caldera', accentColor: '', wallHeight: 2.6, cragStyle: 'jagged_crag', hasMagmaVein: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Fortified Caldera Wall',
            values: { colorway: 'obsidian_basalt', accentColor: '#FF5E1A', wallHeight: 3.4, cragStyle: 'fortified_masonry', hasMagmaVein: true, nightMode: false }
        },
        night_or_state: {
            label: 'Glowing Night Fissure Wall',
            values: { colorway: 'obsidian_basalt', accentColor: '#FF6B1A', wallHeight: 3.0, cragStyle: 'jagged_crag', hasMagmaVein: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sulfur Vent Basalt Wall',
            values: { colorway: 'sulfur_vent', accentColor: '#FFD53D', wallHeight: 3.2, cragStyle: 'basalt_columns', hasMagmaVein: false, nightMode: false }
        }
    },
    relatedAssets: ['volcanic_lava_floor_tile', 'obsidian_cave_archway', 'geothermal_ore_cart_track', 'basalt_corner_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_basalt', 'ash_caldera', 'sulfur_vent'], 'obsidian_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const cragStyle = pick(options.cragStyle, ['basalt_columns', 'jagged_crag', 'fortified_masonry'], 'basalt_columns');
    const hasMagmaVein = options.hasMagmaVein !== undefined ? Boolean(options.hasMagmaVein) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, cragStyle, hasMagmaVein, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_basalt: { rock: '#3B3F4A', trim: '#2A2D36', ash: '#525866', iron: '#383E48', obsidian: '#1E222C', magma: '#FF6B1A' },
        ash_caldera: { rock: '#585A62', trim: '#40434B', ash: '#72757E', iron: '#3A3E44', obsidian: '#262A34', magma: '#FF8A2B' },
        sulfur_vent: { rock: '#4B4B44', trim: '#383730', ash: '#767154', iron: '#3E3D36', obsidian: '#25261F', magma: '#FFC933' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_basalt;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        crownH: 0.24,
        alcoveW: 0.68,
        alcoveH: 0.86,
        alcoveD: 0.14,
        alcoveY: wallHeight * 0.48,
        lintelY: wallHeight - 0.46,
        maxInsetX: 0.94
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

    const matRock = makeMat('mat_volc_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_volc_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.86, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matAsh = makeMat('mat_volc_ash', 'secondary_trim', {
        color: pal.ash, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_volc_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matObsidian = makeMat('mat_volc_obsidian', 'glass_clear', {
        color: pal.obsidian, roughness: 0.12, metalness: 0.28, hdrMetalness: 0.45
    });
    const matMagma = makeMat('mat_volc_magma', 'emissive_core', {
        color: magmaHex, roughness: 0.14, metalness: 0.05,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.45,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.45, pulseAmpRange: [0.85, 1.2] });

    const decalSign = makeCanvasDecal('mat_volc_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#24272F';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.moveTo(48, 34);
        ctx.lineTo(72, 86);
        ctx.lineTo(24, 86);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#24272F';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('!', 48, 66, 26);
        ctx.fillStyle = '#F2EFE9';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('THERMAL', 88, 52, w - 106);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('SECTOR 04', 88, 82, w - 106);
    }, { width: 256, height: 128, roughness: 0.68, metalness: 0.12, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_basalt;
        const mHex = rHex(applied.accentColor, p.magma);
        if (matByName.mat_volc_rock) matByName.mat_volc_rock.color.set(p.rock);
        if (matByName.mat_volc_trim) matByName.mat_volc_trim.color.set(p.trim);
        if (matByName.mat_volc_ash) matByName.mat_volc_ash.color.set(p.ash);
        if (matByName.mat_volc_iron) matByName.mat_volc_iron.color.set(p.iron);
        if (matByName.mat_volc_obsidian) matByName.mat_volc_obsidian.color.set(p.obsidian);
        if (matByName.mat_volc_magma) {
            matByName.mat_volc_magma.color.set(mHex);
            setDayEmissive(matByName.mat_volc_magma, mHex, 0.45);
            setNightEmissive(matByName.mat_volc_magma, mHex, 1.65);
        }
    });

    // 1. Primary 2.000m Grid-Locked Structural Tiers (flatAxes: ['x'] for seamless mating)
    const coreH = L.wallH - L.dadoH - L.crownH;
    const basePlinth = markNamedPart(makeMesh(
        'wall_base_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.08, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    basePlinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(basePlinth);

    const coreSlab = markNamedPart(makeMesh(
        'wall_core_slab',
        makeRoundedBox(L.wallW, coreH, L.wallD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matRock
    ));
    coreSlab.position.set(0, L.dadoH + coreH * 0.5, 0);
    animGroup.add(coreSlab);

    const upperLedge = markNamedPart(makeMesh(
        'wall_upper_ledge',
        makeRoundedBox(L.wallW, L.crownH - 0.04, L.wallD + 0.06, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    upperLedge.position.set(0, L.wallH - (L.crownH - 0.04) * 0.5 - 0.04, 0);
    animGroup.add(upperLedge);

    // Stepped dado transition shelves (strictly inset within |x| <= 0.96m)
    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.92, 0.056, 0.072, 0.012, 1, 2.5));
    for (const [idx, sgn] of [[0, 1], [1, -1]]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const cap = makeMesh(`wall_dado_shelf_${tag}`, dadoCapGeo, matAsh);
        cap.position.set(0, L.dadoH + 0.018, sgn * (L.wallD * 0.5 + 0.022));
        animGroup.add(cap);
    }
    dadoCapGeo.dispose();

    // 2. Central Recessed Geothermal Vent Alcove & Iron Louver Bars
    const alcoveMesh = markNamedPart(makeMesh(
        'wall_thermal_alcove',
        makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, 0.075, 0.07, 0.012),
        matTrim
    ));
    alcoveMesh.position.set(0, L.alcoveY, L.wallD * 0.5 + 0.016);
    animGroup.add(alcoveMesh);

    const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW - 0.16, 0.036, 0.044, 0.008, 1, 2.6));
    for (let i = 0; i < 3; i++) {
        const ly = L.alcoveY - 0.22 + i * 0.22;
        const bar = makeMesh(`vent_louver_bar_${i + 1}`, louverGeo, matIron);
        bar.position.set(0, ly, L.wallD * 0.5 + 0.056);
        bar.rotation.x = 0.26;
        animGroup.add(bar);
    }
    louverGeo.dispose();

    // Upper lintel plaque plate & thermal warning decal
    const lintelPlate = markNamedPart(makeMesh(
        'wall_lintel_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.22, 0.056, 0.01, 1, 2.6)),
        matIron
    ));
    lintelPlate.position.set(0, L.lintelY, L.wallD * 0.5 + 0.018);
    animGroup.add(lintelPlate);
    mountSurfaceDecal('wall_thermal_decal', lintelPlate, decalSign, [0.44, 0.17], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 3. Structure-Driven Front Volcanic Sculpting (Basalt Columns / Jagged Crag / Fortified Masonry)
    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        hexPts.push([Math.cos(ang) * 0.14, Math.sin(ang) * 0.14]);
    }

    if (cragStyle === 'basalt_columns') {
        const colSpecs = [
            { x: -0.78, h: coreH * 0.94, rScale: 1.02, zOff: 0.052, tiltZ: 0.025, mat: matRock },
            { x: -0.58, h: coreH * 0.72, rScale: 0.88, zOff: 0.072, tiltZ: -0.02, mat: matAsh },
            { x: -0.44, h: coreH * 0.52, rScale: 0.78, zOff: 0.048, tiltZ: 0.03, mat: matTrim },
            { x: 0.45, h: coreH * 0.58, rScale: 0.80, zOff: 0.050, tiltZ: -0.025, mat: matTrim },
            { x: 0.60, h: coreH * 0.82, rScale: 0.92, zOff: 0.074, tiltZ: 0.02, mat: matAsh },
            { x: 0.79, h: coreH * 0.96, rScale: 1.00, zOff: 0.054, tiltZ: -0.02, mat: matRock },
            { x: -0.76, h: L.dadoH * 0.82, rScale: 0.96, zOff: 0.088, tiltZ: 0.035, mat: matTrim, isBase: true }
        ];
        for (let i = 0; i < colSpecs.length; i++) {
            const c = colSpecs[i];
            const pts = hexPts.map(([px, py]) => [px * c.rScale, py * c.rScale]);
            const colGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(pts, c.h, 0.014, { axis: 'y', cornerRadius: 0.008 })));
            const colMesh = markNamedPart(makeMesh(`basalt_col_f_${i + 1}`, colGeo, c.mat));
            const baseY = c.isBase ? c.h * 0.5 : L.dadoH + c.h * 0.5 - 0.03;
            colMesh.position.set(c.x, baseY, L.wallD * 0.5 + c.zOff);
            colMesh.rotation.z = c.tiltZ;
            animGroup.add(colMesh);
            colGeo.dispose();
        }
    } else if (cragStyle === 'jagged_crag') {
        const cragSpecs = [
            { x: -0.74, y: 0.86, r: 0.18, sx: 1.15, sy: 1.45, sz: 0.62, rot: [0.05, 0.2, 0.12], seed: 11, mat: matRock },
            { x: -0.62, y: 1.56, r: 0.17, sx: 1.25, sy: 1.28, sz: 0.68, rot: [-0.04, -0.18, -0.09], seed: 23, mat: matAsh },
            { x: -0.76, y: 2.18, r: 0.16, sx: 1.12, sy: 1.18, sz: 0.58, rot: [0.06, 0.14, 0.08], seed: 37, mat: matTrim },
            { x: 0.72, y: 0.94, r: 0.19, sx: 1.18, sy: 1.42, sz: 0.66, rot: [-0.05, -0.22, -0.11], seed: 41, mat: matRock },
            { x: 0.60, y: 1.68, r: 0.17, sx: 1.22, sy: 1.32, sz: 0.64, rot: [0.04, 0.16, 0.09], seed: 53, mat: matAsh },
            { x: 0.75, y: 2.24, r: 0.15, sx: 1.10, sy: 1.15, sz: 0.56, rot: [-0.06, -0.12, -0.08], seed: 67, mat: matTrim },
            { x: -0.08, y: 0.68, r: 0.14, sx: 1.65, sy: 0.85, sz: 0.58, rot: [0.02, 0.1, -0.05], seed: 79, mat: matAsh }
        ];
        for (let i = 0; i < cragSpecs.length; i++) {
            const b = cragSpecs[i];
            const blobGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(b.r, {
                wSeg: 8, hSeg: 6, amp: 0.22, freq: 2.4,
                scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: b.seed
            })));
            const cragMesh = markNamedPart(makeMesh(`volcanic_crag_f_${i + 1}`, blobGeo, b.mat));
            cragMesh.position.set(b.x, Math.min(b.y, L.wallH - 0.42), L.wallD * 0.5 + 0.042);
            cragMesh.rotation.set(b.rot[0], b.rot[1], b.rot[2]);
            animGroup.add(cragMesh);
            blobGeo.dispose();
        }
    } else {
        // fortified_masonry: dressed basalt courses + heavy iron structural tie-columns
        const ashlarSpecs = [
            { x: -0.68, y: 0.82, w: 0.44, h: 0.28, d: 0.08, mat: matAsh },
            { x: -0.64, y: 1.48, w: 0.48, h: 0.30, d: 0.075, mat: matRock },
            { x: -0.70, y: 2.10, w: 0.42, h: 0.26, d: 0.08, mat: matTrim },
            { x: 0.68, y: 0.88, w: 0.44, h: 0.28, d: 0.08, mat: matAsh },
            { x: 0.64, y: 1.54, w: 0.48, h: 0.30, d: 0.075, mat: matRock },
            { x: 0.70, y: 2.14, w: 0.42, h: 0.26, d: 0.08, mat: matTrim }
        ];
        for (let i = 0; i < ashlarSpecs.length; i++) {
            const a = ashlarSpecs[i];
            const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(a.w, a.h, a.d, 0.014, 1, 2.5));
            const block = markNamedPart(makeMesh(`fort_basalt_block_${i + 1}`, blockGeo, a.mat));
            block.position.set(a.x, Math.min(a.y, L.wallH - 0.42), L.wallD * 0.5 + 0.028);
            animGroup.add(block);
            blockGeo.dispose();
        }
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, coreH + 0.06, 0.088, 0.012, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rib = markNamedPart(makeMesh(`fort_iron_rib_${tag}`, ribGeo, matIron));
            rib.position.set(sgn * 0.84, L.dadoH + coreH * 0.5, L.wallD * 0.5 + 0.036);
            animGroup.add(rib);
        }
        ribGeo.dispose();
    }

    // 4. Back-3/4 Sculpted Basalt Buttresses & Relief (ensures 360-degree diorama polish)
    const backButtressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, coreH * 0.88, 0.11, 0.016, 1, 2.5));
    for (const [bi, bx] of [[1, -0.68], [2, 0.0], [3, 0.68]]) {
        const buttress = makeMesh(`wall_back_buttress_${bi}`, backButtressGeo, matTrim);
        buttress.position.set(bx, L.dadoH + coreH * 0.44, -(L.wallD * 0.5 + 0.032));
        animGroup.add(buttress);
    }
    backButtressGeo.dispose();

    const backSlabGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.16, {
        wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.2, scaleX: 1.5, scaleY: 1.05, scaleZ: 0.55, seed: 91
    })));
    for (const [si, sx, sy] of [[1, -0.34, L.wallH * 0.36], [2, 0.34, L.wallH * 0.64]]) {
        const bRock = makeMesh(`wall_back_outcrop_${si}`, backSlabGeo, matAsh);
        bRock.position.set(sx, sy, -(L.wallD * 0.5 + 0.034));
        animGroup.add(bRock);
    }
    backSlabGeo.dispose();

    // 5. Top-Down Crown Capstones (embedded on upper ledge, strictly inside |x| <= 0.90m)
    const capRockSpecs = [
        { x: -0.64, w: 0.46, h: 0.072, d: 0.34, rotY: 0.04, mat: matAsh },
        { x: -0.14, w: 0.42, h: 0.082, d: 0.36, rotY: -0.05, mat: matRock },
        { x: 0.32, w: 0.38, h: 0.068, d: 0.33, rotY: 0.03, mat: matAsh },
        { x: 0.72, w: 0.34, h: 0.078, d: 0.35, rotY: -0.04, mat: matTrim }
    ];
    for (let i = 0; i < capRockSpecs.length; i++) {
        const cp = capRockSpecs[i];
        const cpGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(cp.w, cp.h, cp.d, 0.016, 1, 2.4)));
        const cpMesh = makeMesh(`wall_top_capstone_${i + 1}`, cpGeo, cp.mat);
        cpMesh.position.set(cp.x, L.wallH - cp.h * 0.5, 0);
        cpMesh.rotation.y = cp.rotY;
        animGroup.add(cpMesh);
        cpGeo.dispose();
    }

    // 6. Glossy Obsidian Crystal Shards (high-contrast roughness anchor in crevices)
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068, 0)));
    const shardSpecs = [
        { x: -0.50, y: L.dadoH + 0.14, z: L.wallD * 0.5 + 0.052, s: [0.65, 1.55, 0.65], rot: [0.18, 0.3, 0.24] },
        { x: 0.52, y: L.dadoH + 0.18, z: L.wallD * 0.5 + 0.054, s: [0.58, 1.42, 0.58], rot: [0.14, -0.4, -0.22] },
        { x: 0.42, y: L.wallH - 0.56, z: L.wallD * 0.5 + 0.046, s: [0.52, 1.25, 0.52], rot: [0.22, 0.2, -0.30] },
        { x: -0.44, y: L.dadoH + 0.20, z: -(L.wallD * 0.5 + 0.048), s: [0.62, 1.45, 0.62], rot: [-0.20, 0.5, 0.18] }
    ];
    for (let i = 0; i < shardSpecs.length; i++) {
        const sh = shardSpecs[i];
        const shard = makeMesh(`obsidian_crystal_${i + 1}`, shardGeo, matObsidian);
        shard.position.set(sh.x, sh.y, sh.z);
        shard.scale.set(sh.s[0], sh.s[1], sh.s[2]);
        shard.rotation.set(sh.rot[0], sh.rot[1], sh.rot[2]);
        animGroup.add(shard);
    }
    shardGeo.dispose();

    // 7. Optional Glowing Magma Fissure Veins & Geothermal Iron Clamps (<= 10% emissive accent)
    if (hasMagmaVein) {
        const veinFrontL = makeTaperedTube(
            [
                [-0.70, L.dadoH + 0.06, L.wallD * 0.5 + 0.018],
                [-0.56, L.wallH * 0.34, L.wallD * 0.5 + 0.022],
                [-0.46, L.wallH * 0.50, L.wallD * 0.5 + 0.020],
                [-0.54, L.wallH * 0.72, L.wallD * 0.5 + 0.018]
            ],
            [0.022, 0.030, 0.026, 0.016], 10, 6, { profile: 'ribbon', capEnds: true }
        );
        const veinMeshL = markNamedPart(makeMesh('magma_fissure_l', veinFrontL, matMagma, false));
        animGroup.add(veinMeshL);
        veinFrontL.dispose();

        const veinFrontR = makeTaperedTube(
            [
                [0.68, L.dadoH + 0.12, L.wallD * 0.5 + 0.018],
                [0.52, L.wallH * 0.40, L.wallD * 0.5 + 0.022],
                [0.44, L.wallH * 0.58, L.wallD * 0.5 + 0.020],
                [0.58, L.wallH * 0.78, L.wallD * 0.5 + 0.016]
            ],
            [0.020, 0.028, 0.024, 0.015], 10, 6, { profile: 'ribbon', capEnds: true }
        );
        const veinMeshR = markNamedPart(makeMesh('magma_fissure_r', veinFrontR, matMagma, false));
        animGroup.add(veinMeshR);
        veinFrontR.dispose();

        const veinBack = makeTaperedTube(
            [
                [-0.36, L.dadoH + 0.10, -(L.wallD * 0.5 + 0.018)],
                [-0.18, L.wallH * 0.46, -(L.wallD * 0.5 + 0.020)],
                [0.22, L.wallH * 0.68, -(L.wallD * 0.5 + 0.018)]
            ],
            [0.018, 0.026, 0.016], 8, 6, { profile: 'ribbon', capEnds: true }
        );
        const veinBackMesh = makeMesh('magma_fissure_back', veinBack, matMagma, false);
        animGroup.add(veinBackMesh);
        veinBack.dispose();

        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.058, 0));
        for (const [ei, ey] of [[1, L.alcoveY - 0.14], [2, L.alcoveY + 0.14]]) {
            const ember = makeMesh(`vent_magma_core_${ei}`, emberGeo, matMagma, false);
            ember.position.set(0, ey, L.wallD * 0.5 + 0.026);
            ember.scale.set(2.4, 0.7, 0.5);
            animGroup.add(ember);
        }
        emberGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.18, 0.095, 0.012, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bracket = makeMesh(`vent_iron_clamp_${tag}`, clampGeo, matIron);
            bracket.position.set(sgn * (L.alcoveW * 0.5 + 0.03), L.alcoveY, L.wallD * 0.5 + 0.048);
            animGroup.add(bracket);
        }
        clampGeo.dispose();
    }

    // 8. Standard 2m Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.lintelY, L.wallD * 0.5 + 0.05], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_volcanic_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}