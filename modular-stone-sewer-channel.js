// Asset: modular_stone_sewer_channel | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid, y = 0 top-center walkway mating)
// Rig: static_diorama + animated scrolling Voronoi caustics water surface

export const meta = {
    id: 'modular_stone_sewer_channel',
    name: 'Modular Stone Sewer Channel',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'water_channel', 'tiling_floor'],
    sceneTags: ['dungeon', 'sewer', 'channel', 'water', 'modular', 'stone', 'floor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_catacomb', options: ['mossy_catacomb', 'imperial_cistern', 'alchemical_sludge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        channelWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.88, max: 1.20, step: 0.08 },
        channelDepth: { type: 'number', group: 'proportion', default: 0.44, min: 0.32, max: 0.56, step: 0.06 },
        hasBridgeGrate: { type: 'boolean', group: 'structure', default: true },
        sideFixture: { type: 'select', group: 'structure', default: 'drain_lantern', options: ['none', 'drain_pipe', 'drain_lantern'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Mossy Sewer Channel',
            values: { colorway: 'mossy_catacomb', accentColor: '', channelWidth: 1.04, channelDepth: 0.44, hasBridgeGrate: true, sideFixture: 'drain_lantern', nightMode: false }
        },
        compact_min: {
            label: 'Shallow Bare Conduit',
            values: { colorway: 'mossy_catacomb', accentColor: '', channelWidth: 0.88, channelDepth: 0.32, hasBridgeGrate: false, sideFixture: 'none', nightMode: false }
        },
        grand_max: {
            label: 'Deep Imperial Sluice',
            values: { colorway: 'imperial_cistern', accentColor: '', channelWidth: 1.20, channelDepth: 0.56, hasBridgeGrate: true, sideFixture: 'drain_lantern', nightMode: false }
        },
        night_or_state: {
            label: 'Lanternlit Night Sewer',
            values: { colorway: 'mossy_catacomb', accentColor: '#FF9E2C', channelWidth: 0.96, channelDepth: 0.44, hasBridgeGrate: true, sideFixture: 'drain_lantern', nightMode: true }
        },
        alt_silhouette: {
            label: 'Alchemical Pipe Canal',
            values: { colorway: 'alchemical_sludge', accentColor: '#39FF88', channelWidth: 1.12, channelDepth: 0.50, hasBridgeGrate: false, sideFixture: 'drain_pipe', nightMode: true }
        }
    },
    relatedAssets: [
        'modular_stone_sewer_corner',
        'modular_stone_sewer_junction',
        'modular_sewer_sluice_gate',
        'sewer_wall_grate_arch'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeSubdividedSheet, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_catacomb', 'imperial_cistern', 'alchemical_sludge'], 'mossy_catacomb');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const channelWidth = clamp(options.channelWidth, 0.88, 1.20, 1.04);
    const channelDepth = clamp(options.channelDepth, 0.32, 0.56, 0.44);
    const hasBridgeGrate = options.hasBridgeGrate !== undefined ? Boolean(options.hasBridgeGrate) : true;
    const sideFixture = pick(options.sideFixture, ['none', 'drain_pipe', 'drain_lantern'], 'drain_lantern');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, channelWidth, channelDepth, hasBridgeGrate, sideFixture, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_catacomb: {
            stone: '#6D7580', trim: '#4E5662', bed: '#384148', moss: '#4C7A46',
            iron: '#363D46', brass: '#C89B4B', water: '#2F7D7B', waterFoam: '#86D6CC',
            accent: '#FF9E2C'
        },
        imperial_cistern: {
            stone: '#9C9486', trim: '#746C60', bed: '#4B4740', moss: '#5C7D50',
            iron: '#3C424B', brass: '#D4A24C', water: '#2A7696', waterFoam: '#94D8F0',
            accent: '#FFAE42'
        },
        alchemical_sludge: {
            stone: '#5B626E', trim: '#3E444F', bed: '#2C333B', moss: '#4A8252',
            iron: '#2F353E', brass: '#B69048', water: '#2E8A57', waterFoam: '#7CF2A5',
            accent: '#39FF88'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_catacomb;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        channelW: channelWidth,
        channelHalfW: channelWidth * 0.5,
        bankD: (2.0 - channelWidth) * 0.5,
        channelDepth: channelDepth,
        bedThick: 0.14,
        totalDepth: channelDepth + 0.14,
        waterDrop: Math.min(channelDepth * 0.40, 0.17),
        copingH: 0.044,
        copingD: 0.13,
        bridgeW: 0.68,
        lanternH: 0.84
    });

    const aoRange = [-L.totalDepth, 0.14];
    const matStone = makeMat('mat_sewer_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: aoRange
    });
    const matTrim = makeMat('mat_sewer_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: aoRange
    });
    const matBed = makeMat('mat_sewer_bed', 'stone_mineral', {
        color: pal.bed, roughness: 0.86, metalness: 0.03,
        microKind: 'stone', aoYRange: aoRange
    });
    const matMoss = makeMat('mat_sewer_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.78, metalness: 0.01
    });
    const matIron = makeMat('mat_sewer_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_sewer_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_sewer_glass', 'glass_clear', {
        color: '#CFE8F2', roughness: 0.12, metalness: 0.15,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matLanternCore = makeMat('mat_sewer_lantern_core', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.05,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.35,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const waterTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 41,
        colorRamp: [pal.bed, pal.water, pal.waterFoam, '#DDF8F2']
    });
    const matWater = makeMat('mat_sewer_water', 'glass_clear', {
        color: pal.water, map: waterTex, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide,
        emissive: colorway === 'alchemical_sludge' ? accentHex : '#000000',
        emissiveIntensity: colorway === 'alchemical_sludge' && nightMode ? 0.22 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: colorway === 'alchemical_sludge' ? accentHex : '#000000',
        nightEmissiveIntensity: colorway === 'alchemical_sludge' ? 0.22 : 0.0
    });
    registerMaterialEffect(matWater, { scrollUV: [0.22, 0.0] });

    const matSectorDecal = makeCanvasDecal('mat_sewer_sector_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(42, 47, 54, 0.88)';
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.strokeStyle = '#C89B4B';
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 20, w - 32, h - 40);
        ctx.fillStyle = '#E6E0D4';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04  \u2192', w * 0.5, h * 0.52, w - 48);
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.18, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_catacomb;
        const acc = rHex(applied.accentColor, p.accent);
        if (matByName.mat_sewer_stone) matByName.mat_sewer_stone.color.set(p.stone);
        if (matByName.mat_sewer_trim) matByName.mat_sewer_trim.color.set(p.trim);
        if (matByName.mat_sewer_bed) matByName.mat_sewer_bed.color.set(p.bed);
        if (matByName.mat_sewer_moss) matByName.mat_sewer_moss.color.set(p.moss);
        if (matByName.mat_sewer_iron) matByName.mat_sewer_iron.color.set(p.iron);
        if (matByName.mat_sewer_brass) matByName.mat_sewer_brass.color.set(p.brass);
        if (matByName.mat_sewer_water) {
            matByName.mat_sewer_water.color.set(p.water);
            const isSludge = applied.colorway === 'alchemical_sludge';
            setDayEmissive(matByName.mat_sewer_water, '#000000', 0.0);
            setNightEmissive(matByName.mat_sewer_water, isSludge ? acc : '#000000', isSludge ? 0.22 : 0.0);
        }
        if (matByName.mat_sewer_lantern_core) {
            matByName.mat_sewer_lantern_core.color.set(acc);
            setDayEmissive(matByName.mat_sewer_lantern_core, acc, 0.35);
            setNightEmissive(matByName.mat_sewer_lantern_core, acc, 1.65);
        }
    });

    // ---- 1. Primary Structural Masonry: Bed, Banks, Coping Curbs & Haunches ----
    const bedSlab = markNamedPart(makeMesh(
        'channel_bed_slab',
        makeRoundedBox(L.tileW, L.bedThick, L.channelW + 0.08, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matBed
    ));
    bedSlab.position.set(0, -L.channelDepth - L.bedThick * 0.5, 0);
    animGroup.add(bedSlab);

    const bankGeo = makeRoundedBox(L.tileW, L.totalDepth, L.bankD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] });
    const copingGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.tileW, L.copingH, L.copingD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] })
    );
    const haunchGeo = makeRoundedBox(L.tileW, 0.10, 0.10, 0.016, { segments: 1, smoothness: 2.4, flatAxes: ['x'] });

    let bankFront = null;
    let bankBack = null;
    let copingFront = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const bankZ = sgn * (L.tileD * 0.5 - L.bankD * 0.5);
        const bank = markNamedPart(makeMesh(`bank_base_${tag}`, bankGeo, matStone));
        bank.position.set(0, -L.totalDepth * 0.5, bankZ);
        animGroup.add(bank);
        if (sgn > 0) bankFront = bank;
        else bankBack = bank;

        const coping = markNamedPart(makeMesh(`bank_coping_${tag}`, copingGeo, matTrim));
        coping.position.set(0, 0.004, sgn * (L.channelHalfW + L.copingD * 0.5 - 0.012));
        animGroup.add(coping);
        if (sgn > 0) copingFront = coping;

        const haunch = makeMesh(`channel_haunch_${tag}`, haunchGeo, matBed);
        haunch.position.set(0, -L.channelDepth + 0.044, sgn * (L.channelHalfW - 0.042));
        animGroup.add(haunch);
    }
    bankGeo.dispose();
    copingGeo.dispose();
    haunchGeo.dispose();

    // ---- 2. Secondary Masonry: Flagstone Pavers, Inner Wall Ashlar & Submerged Cobbles ----
    const paverDepth = Math.max(0.14, L.bankD - L.copingD - 0.06);
    const paverZAbs = L.channelHalfW + L.copingD + 0.02 + paverDepth * 0.5;
    const paverSpec = [
        { x: -0.72, w: 0.44 },
        { x: -0.24, w: 0.44 },
        { x: 0.24, w: 0.44 },
        { x: 0.72, w: 0.44 }
    ];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        for (let i = 0; i < paverSpec.length; i++) {
            const ps = paverSpec[i];
            const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(ps.w, 0.022, paverDepth, 0.008, 1, 2.5));
            const paver = makeMesh(`walkway_flagstone_${tag}_${i + 1}`, pGeo, (i + (sgn > 0 ? 0 : 1)) % 2 === 0 ? matStone : matTrim);
            paver.position.set(ps.x, 0.002 + (rand() - 0.5) * 0.004, sgn * paverZAbs);
            paver.rotation.y = (rand() - 0.5) * 0.025;
            animGroup.add(paver);
            pGeo.dispose();
        }
    }

    const ashlarGeo = makeRoundedBox(0.26, 0.11, 0.024, 0.007, 1, 2.4);
    const ashlarSpecs = [
        [-0.68, -L.channelDepth * 0.48, 1],
        [-0.06, -L.channelDepth * 0.62, 1],
        [0.64, -L.channelDepth * 0.44, 1],
        [-0.58, -L.channelDepth * 0.56, -1],
        [0.08, -L.channelDepth * 0.45, -1],
        [0.72, -L.channelDepth * 0.60, -1]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, sgn] = ashlarSpecs[i];
        const ashlar = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        ashlar.position.set(ax, ay, sgn * (L.channelHalfW - 0.006));
        animGroup.add(ashlar);
    }
    ashlarGeo.dispose();

    const cobblePositions = [
        [-0.72, -0.18, 0.085],
        [-0.28, 0.14, 0.072],
        [0.18, -0.12, 0.090],
        [0.54, 0.18, 0.068],
        [0.78, -0.06, 0.078]
    ];
    for (let i = 0; i < cobblePositions.length; i++) {
        const [cx, cz, cr] = cobblePositions[i];
        const cobGeo = makeSmoothBlob(cr, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.2, scaleX: 1.25, scaleY: 0.58, scaleZ: 0.95, seed: 100 + i * 17 });
        const cob = makeMesh(`bed_cobble_${i + 1}`, cobGeo, i % 2 === 0 ? matTrim : matBed);
        cob.position.set(cx, -L.channelDepth + cr * 0.34, clamp(cz, -L.channelHalfW + 0.14, L.channelHalfW - 0.14, cz));
        cob.rotation.y = rand() * Math.PI * 2;
        animGroup.add(cob);
        cobGeo.dispose();
    }

    // ---- 3. Animated Water Surface (Scrolling Voronoi Caustics) ----
    const waterGeo = makeSubdividedSheet(L.tileW, L.channelW + 0.02, 0.006, { segX: 10, segY: 4, centered: true });
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    waterMesh.rotation.x = -Math.PI * 0.5;
    waterMesh.position.set(0, -L.waterDrop, 0);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    // ---- 4. Tertiary Hardware: Iron Mooring Rings, Moss Tufts & Sector Decal ----
    const plateGeo = makeRoundedBox(0.09, 0.09, 0.022, 0.006, 1, 2.5);
    const ringGeo = new THREE.TorusGeometry(0.044, 0.011, 6, 12);
    const mooringSpecs = [
        { tag: 'f', x: 0.62, sgn: 1 },
        { tag: 'b', x: -0.22, sgn: -1 }
    ];
    for (const ms of mooringSpecs) {
        const plate = makeMesh(`mooring_plate_${ms.tag}`, plateGeo, matIron);
        plate.position.set(ms.x, -0.055, ms.sgn * (L.channelHalfW - 0.004));
        const ring = makeMesh(`mooring_ring_${ms.tag}`, ringGeo, matIron);
        ring.position.set(ms.x, -0.092, ms.sgn * (L.channelHalfW - 0.022));
        ring.rotation.x = ms.sgn * 0.18;
        animGroup.add(plate, ring);
    }
    plateGeo.dispose();
    ringGeo.dispose();

    const mossSpecs = [
        [-0.82, 0.024, L.channelHalfW + 0.08, 0.068],
        [0.44, 0.024, L.channelHalfW + 0.06, 0.058],
        [-0.46, 0.024, -L.channelHalfW - 0.07, 0.064],
        [0.82, 0.024, -L.channelHalfW - 0.08, 0.054]
    ];
    for (let i = 0; i < mossSpecs.length; i++) {
        const [mx, my, mz, mr] = mossSpecs[i];
        const mGeo = makeSmoothBlob(mr, { wSeg: 7, hSeg: 5, amp: 0.22, freq: 2.6, scaleX: 1.35, scaleY: 0.42, scaleZ: 0.95, seed: 210 + i * 29 });
        const moss = makeMesh(`moss_patch_${i + 1}`, mGeo, matMoss);
        moss.position.set(mx, my, mz);
        moss.rotation.y = rand() * Math.PI * 2;
        animGroup.add(moss);
        mGeo.dispose();
    }

    if (copingFront) {
        mountSurfaceDecal('channel_marker_decal', copingFront, matSectorDecal, [0.24, 0.095], {
            face: '+y', offsetUV: [-0.66, 0], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    // ---- 5. Optional Structure: Arched Wrought-Iron Bridge Grate ----
    let bridgeGroup = null;
    if (hasBridgeGrate) {
        bridgeGroup = new THREE.Group();
        bridgeGroup.name = 'sewer_bridge_grate';
        const spanZ = L.channelW + 0.24;
        const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.058, spanZ, 0.009, 1, 2.5));
        const corbelGeo = makeRoundedBox(0.11, 0.052, 0.14, 0.010, 1, 2.5);
        const rivetGeo = new THREE.CylinderGeometry(0.014, 0.016, 0.016, 8);

        for (const sgnX of [-1, 1]) {
            const xTag = sgnX > 0 ? 'l' : 'r';
            const bx = sgnX * (L.bridgeW * 0.5 - 0.031);
            const beam = markNamedPart(makeMesh(`bridge_beam_${xTag}`, beamGeo, matIron));
            beam.position.set(bx, 0.044, 0);
            bridgeGroup.add(beam);

            for (const sgnZ of [-1, 1]) {
                const zTag = sgnZ > 0 ? 'f' : 'b';
                const corbel = makeMesh(`bridge_corbel_${xTag}_${zTag}`, corbelGeo, matTrim);
                corbel.position.set(bx, 0.022, sgnZ * (L.channelHalfW + 0.07));
                const rivet = makeMesh(`bridge_rivet_${xTag}_${zTag}`, rivetGeo, matBrass);
                rivet.position.set(bx, 0.076, sgnZ * (L.channelHalfW + 0.07));
                bridgeGroup.add(corbel, rivet);
            }
        }
        beamGeo.dispose();
        corbelGeo.dispose();
        rivetGeo.dispose();

        const barCount = 6;
        const barW = L.bridgeW - 0.09;
        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.024, 0.044, 0.006, 1, 2.5));
        for (let i = 0; i < barCount; i++) {
            const t = (i / (barCount - 1)) - 0.5;
            const bz = t * (L.channelW - 0.08);
            const bar = makeMesh(`bridge_grate_bar_${i + 1}`, barGeo, matIron);
            bar.position.set(0, 0.056, bz);
            bridgeGroup.add(bar);
        }
        barGeo.dispose();

        const rodGeo = makeRoundedBox(0.020, 0.018, L.channelW + 0.04, 0.005, 1, 2.4);
        for (const [ri, rx] of [[1, -0.13], [2, 0.13]]) {
            const rod = makeMesh(`bridge_stringer_rod_${ri}`, rodGeo, matIron);
            rod.position.set(rx, 0.032, 0);
            bridgeGroup.add(rod);
        }
        rodGeo.dispose();

        animGroup.add(bridgeGroup);
    }

    // ---- 6. Optional Structure: Culvert Drain Pipe, Valve Wheel & Bollard Lantern ----
    if (sideFixture === 'drain_pipe' || sideFixture === 'drain_lantern') {
        const pipeX = 0.56;
        const pipeY = -Math.max(0.08, L.waterDrop * 0.52);
        const surroundGeo = makeRoundedBox(0.24, 0.22, 0.07, 0.012, 1, 2.5);
        const surround = markNamedPart(makeMesh('culvert_surround', surroundGeo, matTrim));
        surround.position.set(pipeX, pipeY, -L.channelHalfW + 0.016);
        animGroup.add(surround);
        surroundGeo.dispose();

        const rPipeOuter = 0.076;
        const rPipeInner = 0.058;
        const pipeLen = 0.15;
        const pipeGeo = makeLatheProfile([
            [0, 0],
            [rPipeOuter, 0],
            [rPipeOuter, pipeLen - 0.026],
            [rPipeOuter + 0.016, pipeLen - 0.022],
            [rPipeOuter + 0.016, pipeLen],
            [rPipeInner, pipeLen],
            [rPipeInner, 0.025],
            [0, 0.025]
        ], 14);
        const culvertPipe = markNamedPart(makeMesh('culvert_drain_pipe', pipeGeo, matIron));
        culvertPipe.rotation.x = Math.PI * 0.5;
        culvertPipe.position.set(pipeX, pipeY, -L.channelHalfW - 0.02);
        animGroup.add(culvertPipe);
        pipeGeo.dispose();

        const valveZ = -L.channelHalfW - Math.min(0.24, L.bankD * 0.52);
        const flangeGeo = makeLatheProfile([[0, 0], [0.068, 0], [0.068, 0.022], [0.044, 0.038], [0, 0.038]], 10);
        const valveFlange = makeMesh('valve_base_flange', flangeGeo, matIron);
        valveFlange.position.set(pipeX, -0.012, valveZ);
        const stemGeo = new THREE.CylinderGeometry(0.016, 0.018, 0.22, 8);
        const valveStem = makeMesh('valve_stem', stemGeo, matIron);
        valveStem.position.set(pipeX, 0.11, valveZ);
        const wheelRimGeo = new THREE.TorusGeometry(0.088, 0.015, 8, 16);
        const valveWheel = markNamedPart(makeMesh('valve_handwheel', wheelRimGeo, matBrass));
        valveWheel.rotation.x = Math.PI * 0.5;
        valveWheel.position.set(pipeX, 0.22, valveZ);
        const spokeGeo = makeRoundedBox(0.165, 0.014, 0.016, 0.004, 1, 2.4);
        const spokeA = makeMesh('valve_spoke_a', spokeGeo, matBrass);
        spokeA.position.set(pipeX, 0.22, valveZ);
        const spokeB = makeMesh('valve_spoke_b', spokeGeo, matBrass);
        spokeB.position.set(pipeX, 0.214, valveZ);
        spokeB.rotation.y = Math.PI * 0.5;
        animGroup.add(valveFlange, valveStem, valveWheel, spokeA, spokeB);
        flangeGeo.dispose();
        stemGeo.dispose();
        wheelRimGeo.dispose();
        spokeGeo.dispose();
    }

    if (sideFixture === 'drain_lantern') {
        const lx = -0.68;
        const lz = -L.channelHalfW - Math.min(0.25, L.bankD * 0.54);
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.11, 0.18, 0.012, 1, 2.5));
        const lanternPlinth = markNamedPart(makeMesh('lantern_plinth', plinthGeo, matTrim));
        lanternPlinth.position.set(lx, 0.042, lz);
        animGroup.add(lanternPlinth);
        plinthGeo.dispose();

        const postGeo = makeLatheProfile([
            [0, 0],
            [0.056, 0],
            [0.052, 0.06],
            [0.032, 0.12],
            [0.026, 0.54],
            [0.044, 0.58],
            [0.072, 0.62],
            [0, 0.62]
        ], 10);
        const lanternPost = markNamedPart(makeMesh('lantern_post', postGeo, matIron));
        lanternPost.position.set(lx, 0.082, lz);
        animGroup.add(lanternPost);
        postGeo.dispose();

        const cageBotY = 0.70;
        const cageTopY = 0.89;
        const capGeo = makeLatheProfile([
            [0, 0],
            [0.098, 0],
            [0.088, 0.024],
            [0.046, 0.075],
            [0.016, 0.115],
            [0, 0.128]
        ], 8);
        const lanternCap = markNamedPart(makeMesh('lantern_roof_cap', capGeo, matIron));
        lanternCap.position.set(lx, cageTopY, lz);
        animGroup.add(lanternCap);
        capGeo.dispose();

        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci * Math.PI * 0.5) + Math.PI * 0.25;
            const dx = Math.cos(ang) * 0.062;
            const dz = Math.sin(ang) * 0.062;
            makeStrutBetween(
                `lantern_cage_strut_${ci + 1}`,
                [lx + dx, cageBotY, lz + dz],
                [lx + dx, cageTopY + 0.008, lz + dz],
                0.008, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup }
            );
        }

        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.044, 0));
        const lanternCore = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matLanternCore, false));
        lanternCore.position.set(lx, (cageBotY + cageTopY) * 0.5, lz);
        animGroup.add(lanternCore);
        coreGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, 0],
            [0.056, 0],
            [0.064, 0.095],
            [0.056, 0.185],
            [0, 0.185]
        ], 8);
        const lanternGlass = makeMesh('lantern_glass_housing', glassGeo, matGlass, false);
        lanternGlass.position.set(lx, cageBotY + 0.004, lz);
        animGroup.add(lanternGlass);
        glassGeo.dispose();
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'pipe_port'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'pipe_port'] });
    addSocket('tile_center', animGroup, [0, hasBridgeGrate ? 0.068 : -L.waterDrop, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    if (bankFront) addAutoCollider(bankFront, { name: 'col_bank_front', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (bankBack) addAutoCollider(bankBack, { name: 'col_bank_back', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(bedSlab, { name: 'col_channel_bed', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (bridgeGroup) addAutoCollider(bridgeGroup, { name: 'col_bridge_grate', type: 'box', parentNode: animGroup, layer: 'architecture' });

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