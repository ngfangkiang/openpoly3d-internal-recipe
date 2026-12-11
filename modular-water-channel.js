// Asset: modular_water_channel | Pack: water_river | OpenPoly3D V1.0 Recipe
// Seamless 2.0m top-center modular stone water channel with voronoi caustics,
// concave riverbed, optional footbridge/sluice weir, and canal post lantern.

export const meta = {
    id: 'modular_water_channel',
    name: 'Modular Stone Water Channel',
    pack: 'water_river',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'water_flow_channel', 'tiling_canal'],
    sceneTags: ['water', 'channel', 'canal', 'river', 'modular', 'aqueduct', 'stone'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'canal_granite', options: ['canal_granite', 'mossy_aqueduct', 'sandstone_oasis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        channelWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.76, max: 1.28, step: 0.13 },
        channelDepth: { type: 'number', group: 'proportion', default: 0.44, min: 0.30, max: 0.62, step: 0.08 },
        bankStyle: { type: 'select', group: 'structure', default: 'curbed_walkway', options: ['curbed_walkway', 'footbridge_crossing', 'sluice_weir'] },
        hasCanalLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Granite Canal Segment',
            values: { colorway: 'canal_granite', accentColor: '', channelWidth: 1.04, channelDepth: 0.44, bankStyle: 'curbed_walkway', hasCanalLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Narrow Bare Culvert',
            values: { colorway: 'canal_granite', accentColor: '', channelWidth: 0.76, channelDepth: 0.30, bankStyle: 'curbed_walkway', hasCanalLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Wide Aqueduct Footbridge',
            values: { colorway: 'mossy_aqueduct', accentColor: '', channelWidth: 1.28, channelDepth: 0.62, bankStyle: 'footbridge_crossing', hasCanalLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Night Canal',
            values: { colorway: 'canal_granite', accentColor: '#FF9E2C', channelWidth: 1.04, channelDepth: 0.48, bankStyle: 'curbed_walkway', hasCanalLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Oasis Sluice Weir',
            values: { colorway: 'sandstone_oasis', accentColor: '#00E5FF', channelWidth: 0.90, channelDepth: 0.52, bankStyle: 'sluice_weir', hasCanalLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_water_channel_corner', 'modular_canal_arch_bridge', 'stone_watermill_wheel', 'wooden_canal_skiff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['canal_granite', 'mossy_aqueduct', 'sandstone_oasis'], 'canal_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const channelWidth = clamp(options.channelWidth, 0.76, 1.28, 1.04);
    const channelDepth = clamp(options.channelDepth, 0.30, 0.62, 0.44);
    const bankStyle = pick(options.bankStyle, ['curbed_walkway', 'footbridge_crossing', 'sluice_weir'], 'curbed_walkway');
    const hasCanalLantern = options.hasCanalLantern !== undefined ? Boolean(options.hasCanalLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, channelWidth, channelDepth, bankStyle, hasCanalLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        canal_granite: {
            stone: '#7A828E',
            trim: '#565E6A',
            bed: '#4B535E',
            moss: '#4D7B52',
            wood: '#8A5C36',
            iron: '#3A414A',
            brass: '#D4A24C',
            water: '#2E8FB8',
            waterFoam: '#DDF6FF',
            causticsRamp: ['#196E96', '#33A6D4', '#8CE6FF', '#F2FDFF'],
            glow: '#FF9E2C'
        },
        mossy_aqueduct: {
            stone: '#6D7A72',
            trim: '#4D5A52',
            bed: '#404C45',
            moss: '#4A8E4B',
            wood: '#7A5230',
            iron: '#343C42',
            brass: '#C99B48',
            water: '#2B9488',
            waterFoam: '#D8FBF5',
            causticsRamp: ['#1A6F68', '#34B0A2', '#89F0E2', '#EEFFFD'],
            glow: '#FF9E2C'
        },
        sandstone_oasis: {
            stone: '#C6AA82',
            trim: '#9A7F5A',
            bed: '#7A6446',
            moss: '#5C8A47',
            wood: '#7C4E2A',
            iron: '#3E3C3A',
            brass: '#DCA948',
            water: '#2498C8',
            waterFoam: '#E4FAFF',
            causticsRamp: ['#1676A4', '#2EB3E0', '#8BEBFF', '#F5FEFF'],
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.canal_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        channelW: channelWidth,
        channelHalfW: channelWidth * 0.5,
        channelD: channelDepth,
        bankW: (2.0 - channelWidth) * 0.5,
        slabThick: 0.14,
        copingH: 0.08,
        stepH: 0.10,
        stepW: 0.065,
        waterY: -0.095,
        causticsY: -0.085,
        foamY: -0.079,
        bedTopY: -channelDepth,
        baseBotY: -(channelDepth + 0.14),
        isCurbed: bankStyle === 'curbed_walkway',
        isBridge: bankStyle === 'footbridge_crossing',
        isSluice: bankStyle === 'sluice_weir',
        hasLantern: hasCanalLantern,
        smooth: roleProfile.smoothness || 2.4
    });

    const aoRange = [L.baseBotY, 0.16];
    const matStone = makeMat('mat_canal_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: aoRange,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_canal_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.03, aoYRange: aoRange,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBed = makeMat('mat_canal_bed', 'stone_mineral', {
        color: pal.bed, roughness: 0.90, metalness: 0.02, aoYRange: aoRange
    });
    const matMoss = makeMat('mat_canal_moss', 'organic_skin', {
        color: pal.moss, roughness: 0.84, metalness: 0.01, microKind: 'stone'
    });
    const matWood = makeMat('mat_canal_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matIron = makeMat('mat_canal_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_canal_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });

    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256,
        wrap: 'repeat',
        seed,
        colorRamp: pal.causticsRamp
    });
    causticsTex.repeat.set(2, 1);

    const matWater = makeMat('mat_canal_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14, hdrMetalness: 0.28,
        transparent: true, opacity: 0.72, depthWrite: false, transparentLayer: 'inner',
        aoAxis: 'uniform'
    });
    const matCaustics = makeMat('mat_canal_caustics', 'glass_clear', {
        color: '#FFFFFF', map: causticsTex, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.58, depthWrite: false, transparentLayer: 'outer',
        aoAxis: 'uniform',
        emissive: pal.water, emissiveIntensity: nightMode ? 0.18 : 0.06,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.water, nightEmissiveIntensity: 0.18
    });
    registerMaterialEffect(matCaustics, { scrollUV: [0.24, 0.03] });

    const matFoam = makeMat('mat_canal_foam', 'glass_clear', {
        color: pal.waterFoam, roughness: 0.22, metalness: 0.02,
        transparent: true, opacity: 0.62, depthWrite: false, transparentLayer: 'outer',
        aoAxis: 'uniform'
    });
    registerMaterialEffect(matFoam, { scrollUV: [0.30, 0.0] });

    const matGlow = makeMat('mat_canal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matRune = makeMat('mat_canal_rune', 'emissive_core', {
        color: pal.trim, roughness: 0.36, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    const decalGaugeMat = makeCanvasDecal('mat_canal_gauge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B424D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CANAL 2M', w * 0.5, 62, w - 44);
        ctx.strokeStyle = '#8CE6FF';
        ctx.lineWidth = 6;
        for (let i = 0; i < 4; i++) {
            const yy = 104 + i * 32;
            ctx.beginPath();
            ctx.moveTo(42, yy);
            ctx.lineTo(i % 2 === 0 ? 116 : 92, yy);
            ctx.stroke();
        }
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('0.5m', 128, 114, 96);
        ctx.fillText('0.2m', 128, 178, 96);
    }, { size: 256, roughness: 0.55, metalness: 0.10, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.canal_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_canal_stone) matByName.mat_canal_stone.color.set(p.stone);
        if (matByName.mat_canal_trim) matByName.mat_canal_trim.color.set(p.trim);
        if (matByName.mat_canal_bed) matByName.mat_canal_bed.color.set(p.bed);
        if (matByName.mat_canal_moss) matByName.mat_canal_moss.color.set(p.moss);
        if (matByName.mat_canal_wood) matByName.mat_canal_wood.color.set(p.wood);
        if (matByName.mat_canal_brass) matByName.mat_canal_brass.color.set(p.brass);
        if (matByName.mat_canal_water) matByName.mat_canal_water.color.set(p.water);
        if (matByName.mat_canal_foam) matByName.mat_canal_foam.color.set(p.waterFoam);
        if (matByName.mat_canal_caustics) {
            setDayEmissive(matByName.mat_canal_caustics, p.water, 0.06);
            setNightEmissive(matByName.mat_canal_caustics, p.water, 0.18);
        }
        if (matByName.mat_canal_glow) {
            matByName.mat_canal_glow.color.set(g);
            setDayEmissive(matByName.mat_canal_glow, g, 0.18);
            setNightEmissive(matByName.mat_canal_glow, g, 1.55);
        }
        if (matByName.mat_canal_rune) {
            setDayEmissive(matByName.mat_canal_rune, g, 0.0);
            setNightEmissive(matByName.mat_canal_rune, g, 1.25);
        }
    });

    // Primary full-footprint foundation bed slab (flush X & Z mating faces, y from baseBotY to bedTopY)
    const bedSlabGeo = makeRoundedBox(L.tileW, L.slabThick, L.tileD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] });
    const bedSlab = markNamedPart(makeMesh('channel_bed_slab', bedSlabGeo, matBed));
    bedSlab.position.set(0, L.bedTopY - L.slabThick * 0.5, 0);
    animGroup.add(bedSlab);
    bedSlabGeo.dispose();

    // Primary left (+Z front) & right (-Z back) bank retaining walls, coping ledges & submerged footings
    const wallH = L.channelD - L.copingH;
    const bankWallGeo = makeRoundedBox(L.tileW, wallH, L.bankW, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] });
    const copingOverhang = 0.026;
    const copingGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.tileW, L.copingH, L.bankW + copingOverhang, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] })
    );
    const stepGeo = makeRoundedBox(L.tileW, L.stepH, L.stepW, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const bankCenterZ = sgn * (L.channelHalfW + L.bankW * 0.5);

        const wall = markNamedPart(makeMesh(`channel_bank_${tag}`, bankWallGeo, matStone));
        wall.position.set(0, L.bedTopY + wallH * 0.5, bankCenterZ);
        animGroup.add(wall);

        const coping = markNamedPart(makeMesh(`bank_coping_${tag}`, copingGeo, matTrim));
        coping.position.set(0, -L.copingH * 0.5, bankCenterZ - sgn * (copingOverhang * 0.5));
        animGroup.add(coping);

        const step = makeMesh(`bank_step_${tag}`, stepGeo, matBed);
        step.position.set(0, L.bedTopY + L.stepH * 0.5, sgn * (L.channelHalfW - L.stepW * 0.5));
        animGroup.add(step);
    }
    bankWallGeo.dispose();
    copingGeo.dispose();
    stepGeo.dispose();

    // Water surface, scrolling voronoi caustics overlay, and bank-edge foam ribbons
    const waterGeo = makeRoundedBox(L.tileW, 0.014, L.channelW - 0.012, 0.003, { segments: 1, smoothness: 2.2, flatAxes: ['x'] });
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    waterMesh.position.set(0, L.waterY, 0);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const causticsGeo = makeRoundedBox(L.tileW, 0.004, L.channelW - 0.016, 0.001, { segments: 1, smoothness: 2.2, flatAxes: ['x'] });
    const causticsMesh = markNamedPart(makeMesh('water_caustics_layer', causticsGeo, matCaustics, false));
    causticsMesh.position.set(0, L.causticsY, 0);
    animGroup.add(causticsMesh);
    causticsGeo.dispose();

    const foamGeo = makeRoundedBox(L.tileW, 0.004, 0.052, 0.002, { segments: 1, smoothness: 2.2, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const foam = makeMesh(`water_foam_${tag}`, foamGeo, matFoam, false);
        foam.position.set(0, L.foamY, sgn * (L.channelHalfW - 0.034));
        animGroup.add(foam);
    }
    foamGeo.dispose();

    // Anti-tiling raised stone pavers on both banks (inset strictly inside x in [-0.94, +0.94])
    const paverLayout = [
        [-0.64, 1, 0.34, 0.16], [0.06, 1, 0.38, 0.18], [0.68, 1, 0.30, 0.15],
        [-0.58, -1, 0.36, 0.16], [0.12, -1, 0.32, 0.18], [0.66, -1, 0.34, 0.15]
    ];
    for (let i = 0; i < paverLayout.length; i++) {
        const [px, sgn, pw, pd] = paverLayout[i];
        const maxD = Math.min(pd, L.bankW - 0.08);
        const pGeo = makeRoundedBox(pw, 0.018, maxD, 0.006, 1, 2.5);
        const paver = makeMesh(`bank_paver_${i + 1}`, pGeo, i % 2 === 0 ? matStone : matTrim);
        const pz = sgn * (L.channelHalfW + L.bankW * 0.54);
        paver.position.set(px, 0.003, pz);
        paver.rotation.y = (rand() - 0.5) * 0.04;
        animGroup.add(paver);
        pGeo.dispose();
    }

    // Iron mooring plates & hanging rings along inner canal walls
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.07, 0.022, 0.006, 1, 2.6));
    const ringGeo = new THREE.TorusGeometry(0.036, 0.009, 6, 12);
    const mooringSpecs = [
        { tag: 'front', x: 0.52, sgn: 1 },
        { tag: 'back', x: -0.52, sgn: -1 }
    ];
    for (const m of mooringSpecs) {
        const plate = makeMesh(`mooring_plate_${m.tag}`, plateGeo, matIron);
        plate.position.set(m.x, -0.042, m.sgn * (L.channelHalfW - 0.014));
        animGroup.add(plate);

        const ring = makeMesh(`mooring_ring_${m.tag}`, ringGeo, matBrass);
        ring.position.set(m.x, -0.068, m.sgn * (L.channelHalfW - 0.032));
        ring.rotation.x = m.sgn * 0.25;
        animGroup.add(ring);
    }
    plateGeo.dispose();
    ringGeo.dispose();

    // Submerged riverbed cobbles & mossy boulders (visible through translucent water)
    const cobbleSpecs = [
        [-0.72, -0.18, 0.075, true],
        [-0.36, 0.14, 0.092, false],
        [-0.08, -0.22, 0.068, false],
        [0.18, 0.19, 0.084, true],
        [0.44, -0.10, 0.072, false],
        [0.74, 0.16, 0.088, true],
        [0.02, 0.02, 0.062, false]
    ];
    for (let i = 0; i < cobbleSpecs.length; i++) {
        const [cx, czNorm, rPebble, isMossy] = cobbleSpecs[i];
        const cz = czNorm * (L.channelW / 1.04);
        const blobGeo = i % 2 === 0
            ? makeSmoothBlob(rPebble, { wSeg: 10, hSeg: 7, amp: 0.18, freq: 2.2, scaleX: 1.25, scaleY: 0.56, scaleZ: 0.95, seed: seed + i * 17 })
            : makeFaceted(makeSmoothBlob(rPebble, { wSeg: 8, hSeg: 6, amp: 0.22, freq: 2.4, scaleX: 1.15, scaleY: 0.62, scaleZ: 1.05, seed: seed + i * 29 }));
        const cobble = makeMesh(`bed_cobble_${i + 1}`, blobGeo, isMossy ? matMoss : matStone);
        cobble.position.set(cx, L.bedTopY + rPebble * 0.22, cz);
        cobble.rotation.y = rand() * Math.PI * 2;
        animGroup.add(cobble);
        blobGeo.dispose();
    }

    // Back-bank stone depth-gauge marker tablet with canvas decal (facing +Z camera)
    const tabletZ = -(L.channelHalfW + Math.min(0.16, L.bankW * 0.45));
    const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.26, 0.075, 0.012, 1, 2.5));
    const tablet = markNamedPart(makeMesh('canal_marker_tablet', tabletGeo, matTrim));
    tablet.position.set(0.70, 0.115, tabletZ);
    animGroup.add(tablet);
    tabletGeo.dispose();
    mountSurfaceDecal('canal_gauge_decal', tablet, decalGaugeMat, [0.19, 0.19], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // Subtle inlaid bank water-marker rune stones (glow only in nightMode)
    const runeGeo = makeRoundedBox(0.12, 0.016, 0.07, 0.006, 1, 2.5);
    for (const [ri, rx, sgn] of [[1, -0.30, 1], [2, 0.30, -1]]) {
        const rune = makeMesh(`bank_rune_${ri}`, runeGeo, matRune, false);
        rune.position.set(rx, 0.004, sgn * (L.channelHalfW + 0.08));
        animGroup.add(rune);
    }
    runeGeo.dispose();

    // Structure Variant A: Curbed walkway + sculpted stone mooring bollards
    if (L.isCurbed) {
        const curbW = 0.72;
        const curbH = 0.095;
        const curbD = Math.min(0.12, L.bankW * 0.32);
        const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(curbW, curbH, curbD, 0.014, 1, 2.5));
        const curbPositions = [
            [-0.56, 1], [0.56, 1], [-0.56, -1], [0.56, -1]
        ];
        for (let i = 0; i < curbPositions.length; i++) {
            const [cx, sgn] = curbPositions[i];
            const curb = makeMesh(`bank_curb_${i + 1}`, curbGeo, matTrim);
            curb.position.set(cx, curbH * 0.5 - 0.01, sgn * (L.channelHalfW + curbD * 0.5 + 0.02));
            animGroup.add(curb);
        }
        curbGeo.dispose();

        const bollardGeo = makeLatheProfile([
            [0.0, 0.0],
            [0.082, 0.0],
            [0.082, 0.04],
            [0.064, 0.06],
            [0.056, 0.20],
            [0.074, 0.24],
            [0.068, 0.28],
            [0.0, 0.295]
        ], 12);
        const capRingGeo = new THREE.TorusGeometry(0.062, 0.010, 6, 12);
        const bollardCoords = [
            [-0.72, L.channelHalfW + Math.min(0.22, L.bankW * 0.55)],
            [0.72, -(L.channelHalfW + Math.min(0.22, L.bankW * 0.55))]
        ];
        for (let i = 0; i < bollardCoords.length; i++) {
            const [bx, bz] = bollardCoords[i];
            const bollard = markNamedPart(makeMesh(`mooring_bollard_${i + 1}`, bollardGeo, matStone));
            bollard.position.set(bx, -0.015, bz);
            animGroup.add(bollard);

            const capRing = makeMesh(`bollard_collar_${i + 1}`, capRingGeo, matIron);
            capRing.position.set(bx, 0.19, bz);
            capRing.rotation.x = Math.PI * 0.5;
            animGroup.add(capRing);
        }
        bollardGeo.dispose();
        capRingGeo.dispose();
    }

    // Structure Variant B: Arched timber & iron footbridge spanning across the channel
    if (L.isBridge) {
        const spanZ = L.channelW + 0.44;
        const halfSpanZ = spanZ * 0.5;
        const archRise = 0.24;
        const deckW = 0.84;

        // Stone abutments seated cleanly on both banks
        const abutGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckW + 0.14, 0.12, 0.22, 0.014, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'front' : 'back';
            const abut = markNamedPart(makeMesh(`bridge_abutment_${tag}`, abutGeo, matTrim));
            abut.position.set(0, 0.045, sgn * (L.channelHalfW + 0.13));
            animGroup.add(abut);
        }
        abutGeo.dispose();

        // Twin arched timber stringer beams (beveled extrude along X)
        const archPts = [];
        const segs = 10;
        for (let i = 0; i <= segs; i++) {
            const u = -1 + (2 * i) / segs;
            const pz = u * halfSpanZ;
            const py = 0.06 + archRise * (1 - u * u);
            archPts.push([pz, py]);
        }
        for (let i = segs; i >= 0; i--) {
            const u = -1 + (2 * i) / segs;
            const pz = u * halfSpanZ;
            const py = -0.02 + archRise * 0.82 * (1 - u * u);
            archPts.push([pz, py]);
        }
        const stringerGeo = makeBeveledExtrude(archPts, 0.075, 0.010, { axis: 'x', cornerRadius: 0.010 });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const stringer = markNamedPart(makeMesh(`bridge_stringer_${tag}`, stringerGeo, matWood));
            stringer.position.set(sgn * (deckW * 0.5 - 0.06), 0, 0);
            animGroup.add(stringer);
        }
        stringerGeo.dispose();

        // 7 cambered timber deck planks
        const plankCount = 7;
        const plankGeo = makeRoundedBox(deckW, 0.042, (spanZ / plankCount) * 0.86, 0.008, 1, 2.4);
        for (let i = 0; i < plankCount; i++) {
            const u = -0.86 + (1.72 * i) / (plankCount - 1);
            const pz = u * halfSpanZ;
            const py = 0.08 + archRise * (1 - u * u);
            const slope = -2 * archRise * u / halfSpanZ;
            const plank = makeMesh(`bridge_plank_${i + 1}`, plankGeo, matWood);
            plank.position.set(0, py, pz);
            plank.rotation.x = Math.atan(slope);
            animGroup.add(plank);
        }
        plankGeo.dispose();

        // 4 bridge handrail posts + twin curved iron handrails
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.44, 0.068, 0.010, 1, 2.5));
        for (const sx of [-1, 1]) {
            const xTag = sx > 0 ? 'l' : 'r';
            const railPts = [];
            for (const sz of [-0.72, 0, 0.72]) {
                const pz = sz * halfSpanZ;
                const py = 0.08 + archRise * (1 - sz * sz);
                railPts.push([sx * (deckW * 0.5 - 0.04), py + 0.36, pz]);
            }
            const railGeo = makeTaperedTube(railPts, 0.022, 12, 8);
            const rail = markNamedPart(makeMesh(`bridge_rail_${xTag}`, railGeo, matIron));
            animGroup.add(rail);
            railGeo.dispose();

            for (const sz of [-0.72, 0.72]) {
                const zTag = sz > 0 ? 'f' : 'b';
                const pz = sz * halfSpanZ;
                const py = 0.08 + archRise * (1 - sz * sz);
                const post = makeMesh(`bridge_post_${xTag}_${zTag}`, postGeo, matWood);
                post.position.set(sx * (deckW * 0.5 - 0.04), py + 0.18, pz);
                animGroup.add(post);
            }
        }
        postGeo.dispose();
    }

    // Structure Variant C: Hydraulic timber & iron sluice weir with spoked handwheel
    if (L.isSluice) {
        const pierH = 0.82;
        const pierZ = L.channelHalfW + Math.min(0.12, L.bankW * 0.34);
        const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, pierH, 0.16, 0.014, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'front' : 'back';
            const pier = markNamedPart(makeMesh(`sluice_pier_${tag}`, pierGeo, matTrim));
            pier.position.set(0, pierH * 0.5 - 0.02, sgn * pierZ);
            animGroup.add(pier);
        }
        pierGeo.dispose();

        // Overhead timber crossbeam + iron clamp straps
        const beamZLen = pierZ * 2 + 0.24;
        const beam = markNamedPart(makeMesh('sluice_crossbeam', makeRoundedBox(0.16, 0.14, beamZLen, 0.012, 1, 2.5), matWood));
        beam.position.set(0, pierH - 0.04, 0);
        animGroup.add(beam);

        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.16, 0.065, 0.008, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const strap = makeMesh(`sluice_strap_${sgn > 0 ? 'f' : 'b'}`, strapGeo, matIron);
            strap.position.set(0, pierH - 0.04, sgn * pierZ);
            animGroup.add(strap);
        }
        strapGeo.dispose();

        // Vertical sluice gate planks descending into the water
        const gateH = 0.56;
        const gateBotY = L.waterY - 0.12;
        const plankW = (L.channelW - 0.06) / 4;
        const sluicePlankGeo = makeRoundedBox(0.062, gateH, plankW - 0.012, 0.008, 1, 2.5);
        for (let i = 0; i < 4; i++) {
            const pz = -L.channelHalfW + 0.03 + plankW * (i + 0.5);
            const sp = makeMesh(`sluice_gate_plank_${i + 1}`, sluicePlankGeo, matWood);
            sp.position.set(0, gateBotY + gateH * 0.5, pz);
            animGroup.add(sp);
        }
        sluicePlankGeo.dispose();

        const crossbar = makeMesh('sluice_gate_bar', makeRoundedBox(0.095, 0.065, L.channelW - 0.04, 0.008, 1, 2.6), matIron);
        crossbar.position.set(0, gateBotY + gateH * 0.72, 0);
        animGroup.add(crossbar);

        // Lift screw & spoked brass handwheel
        const screw = makeStrutBetween('sluice_lift_screw', [0, gateBotY + gateH * 0.72, 0], [0, pierH + 0.24, 0], 0.022, matIron, {
            embed: 0.02, radialSeg: 8, parent: animGroup
        });
        markNamedPart(screw);

        const wheelY = pierH + 0.20;
        const rimGeo = new THREE.TorusGeometry(0.145, 0.016, 8, 16);
        const rim = markNamedPart(makeMesh('sluice_handwheel_rim', rimGeo, matBrass));
        rim.position.set(0, wheelY, 0);
        rim.rotation.x = Math.PI * 0.5;
        animGroup.add(rim);
        rimGeo.dispose();

        const hubGeo = makeLatheProfile([[0, -0.028], [0.038, -0.028], [0.042, 0.0], [0.036, 0.032], [0, 0.036]], 10);
        const hub = makeMesh('sluice_handwheel_hub', hubGeo, matIron);
        hub.position.set(0, wheelY, 0);
        animGroup.add(hub);
        hubGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            makeStrutBetween(
                `sluice_wheel_spoke_${i + 1}`,
                [0, wheelY, 0],
                [Math.cos(ang) * 0.14, wheelY, Math.sin(ang) * 0.14],
                0.010,
                matBrass,
                { embed: 0.012, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // Asymmetric Hero Focal Accent: Wrought-iron & brass canal post lantern on back-left bank
    if (L.hasLantern) {
        const lx = -0.62;
        const lz = -(L.channelHalfW + Math.min(0.20, L.bankW * 0.52));

        const plinth = makeMesh('lantern_plinth', bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.10, 0.20, 0.014, 1, 2.5)), matTrim);
        plinth.position.set(lx, 0.035, lz);
        animGroup.add(plinth);

        const postGeo = makeLatheProfile([
            [0.0, 0.0],
            [0.056, 0.0],
            [0.050, 0.06],
            [0.034, 0.14],
            [0.026, 0.92],
            [0.036, 0.96],
            [0.022, 1.02],
            [0.0, 1.04]
        ], 10);
        const post = markNamedPart(makeMesh('canal_lantern_post', postGeo, matIron));
        post.position.set(lx, 0.07, lz);
        animGroup.add(post);
        postGeo.dispose();

        const armPts = [
            [lx, 1.02, lz],
            [lx, 1.16, lz + 0.06],
            [lx, 1.18, lz + 0.20],
            [lx, 1.08, lz + 0.26]
        ];
        const armGeo = makeTaperedTube(armPts, [0.018, 0.016, 0.014, 0.012], 12, 8);
        const arm = makeMesh('canal_lantern_arm', armGeo, matIron);
        animGroup.add(arm);
        armGeo.dispose();

        const lanZ = lz + 0.26;
        const capGeo = makeLatheProfile([
            [0.0, 0.0],
            [0.095, 0.0],
            [0.072, 0.045],
            [0.030, 0.085],
            [0.0, 0.10]
        ], 6);
        const cap = markNamedPart(makeMesh('canal_lantern_cap', capGeo, matBrass));
        cap.position.set(lx, 1.00, lanZ);
        animGroup.add(cap);
        capGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0.0, 0.0],
            [0.054, 0.0],
            [0.068, 0.14],
            [0.0, 0.14]
        ], 6);
        const lanternCore = markNamedPart(makeMesh('canal_lantern_glow', glassGeo, matGlow, false));
        lanternCore.position.set(lx, 0.865, lanZ);
        animGroup.add(lanternCore);
        glassGeo.dispose();

        const baseCapGeo = makeLatheProfile([[0.0, 0.0], [0.046, 0.018], [0.062, 0.042], [0.0, 0.042]], 6);
        const baseCap = makeMesh('canal_lantern_base', baseCapGeo, matBrass);
        baseCap.position.set(lx, 0.83, lanZ);
        animGroup.add(baseCap);
        baseCapGeo.dispose();
    }

    // Canonical 2.0m modular grid sockets & concave channel colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_channel_bed',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.bedTopY - L.slabThick * 0.5, 0],
        halfExtents: [L.tileW * 0.5, L.slabThick * 0.5, L.tileD * 0.5],
        layer: 'terrain'
    });
    for (const sgn of [-1, 1]) {
        addCollider({
            name: sgn > 0 ? 'col_bank_front' : 'col_bank_back',
            type: 'box',
            parentNode: animGroup,
            center: [0, -L.channelD * 0.5, sgn * (L.channelHalfW + L.bankW * 0.5)],
            halfExtents: [L.tileW * 0.5, L.channelD * 0.5, L.bankW * 0.5],
            layer: 'architecture'
        });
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