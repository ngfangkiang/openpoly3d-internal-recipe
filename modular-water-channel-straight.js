// Asset: modular_water_channel_straight | Pack: water_river | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m x 2.000m Grid-Locked Straight Canal

export const meta = {
    id: 'modular_water_channel_straight',
    name: 'Modular Water Channel Straight',
    pack: 'water_river',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'water_channel', 'tiling_floor'],
    sceneTags: ['water', 'river', 'canal', 'channel', 'modular', 'stone', 'aqueduct'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'canal_limestone', options: ['canal_limestone', 'mossy_aqueduct', 'obsidian_sewer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        channelWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.84, max: 1.36, step: 0.12 },
        bedDepth: { type: 'number', group: 'proportion', default: 0.52, min: 0.36, max: 0.68, step: 0.08 },
        bankFeature: { type: 'select', group: 'structure', default: 'bollards_chains', options: ['bollards_chains', 'footbridge', 'sluice_grate', 'bare_canal'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Limestone Bollard Canal', values: { colorway: 'canal_limestone', accentColor: '', channelWidth: 1.12, bedDepth: 0.52, bankFeature: 'bollards_chains', nightMode: false } },
        compact_min: { label: 'Shallow Bare Channel', values: { colorway: 'canal_limestone', accentColor: '', channelWidth: 0.84, bedDepth: 0.36, bankFeature: 'bare_canal', nightMode: false } },
        grand_max: { label: 'Wide Aqueduct Footbridge', values: { colorway: 'mossy_aqueduct', accentColor: '', channelWidth: 1.36, bedDepth: 0.68, bankFeature: 'footbridge', nightMode: false } },
        night_or_state: { label: 'Lit Sewer Sluice Night', values: { colorway: 'obsidian_sewer', accentColor: '#00E5FF', channelWidth: 1.12, bedDepth: 0.52, bankFeature: 'sluice_grate', nightMode: true } },
        alt_silhouette: { label: 'Mossy Footbridge Canal', values: { colorway: 'mossy_aqueduct', accentColor: '#FF9E2C', channelWidth: 1.00, bedDepth: 0.60, bankFeature: 'footbridge', nightMode: false } }
    },
    relatedAssets: [
        'modular_water_channel_corner',
        'modular_water_channel_t_junction',
        'modular_water_channel_waterfall',
        'modular_canal_sluice_gate'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeSmoothBlob, makeGroundFoliageClump,
        makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerMaterialEffect, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['canal_limestone', 'mossy_aqueduct', 'obsidian_sewer'], 'canal_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const channelWidth = clamp(options.channelWidth, 0.84, 1.36, 1.12);
    const bedDepth = clamp(options.bedDepth, 0.36, 0.68, 0.52);
    const bankFeature = pick(options.bankFeature, ['bollards_chains', 'footbridge', 'sluice_grate', 'bare_canal'], 'bollards_chains');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, channelWidth, bedDepth, bankFeature, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        canal_limestone: {
            stone: '#989FA8', trim: '#737B86', bed: '#555E68', wood: '#8B5E38',
            moss: '#4D8C46', iron: '#383F48', brass: '#D4A24C',
            water: '#38A8D8', waterDeep: '#1E6F9F', foam: '#DFF6FF', glow: '#FF9E2C'
        },
        mossy_aqueduct: {
            stone: '#808A82', trim: '#5B675E', bed: '#465249', wood: '#6E4726',
            moss: '#56A846', iron: '#323A38', brass: '#C89B48',
            water: '#2EB8A8', waterDeep: '#1A6E6B', foam: '#E2FFF8', glow: '#FF9E2C'
        },
        obsidian_sewer: {
            stone: '#525964', trim: '#3B414B', bed: '#2C313A', wood: '#573B26',
            moss: '#3E7A56', iron: '#2A3038', brass: '#B68A42',
            water: '#2C90B8', waterDeep: '#164A6E', foam: '#C8F4FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.canal_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tileSize = 2.0;
    const bankDepth = (tileSize - channelWidth) * 0.5;
    const L = strictLayout({
        tileW: tileSize,
        tileD: tileSize,
        channelW: channelWidth,
        halfChan: channelWidth * 0.5,
        bankD: bankDepth,
        bedDepth: bedDepth,
        slabThick: 0.12,
        waterDrop: 0.075,
        copingH: 0.052,
        copingW: Math.min(0.15, bankDepth * 0.42),
        ledgeH: 0.11,
        ledgeD: 0.06,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const aoRange = [-L.bedDepth - L.slabThick, 0.42];
    const matStone = makeMat('mat_canal_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: aoRange,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_canal_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, aoYRange: aoRange,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBed = makeMat('mat_canal_bed', 'stone_mineral', {
        color: pal.bed, roughness: 0.90, metalness: 0.02, aoYRange: [-L.bedDepth - L.slabThick, 0],
        microTexture: true, microKind: 'stone'
    });
    const matWood = makeMat('mat_canal_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_canal_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth'
    });
    const matIron = makeMat('mat_canal_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_canal_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });

    const causticTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed,
        colorRamp: [pal.waterDeep, pal.water, pal.foam, '#FFFFFF']
    });
    causticTex.repeat.set(2.0, 1.4);
    const matWater = makeMat('mat_canal_water', 'glass_clear', {
        color: pal.water, map: causticTex, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.74, depthWrite: false, side: THREE.FrontSide,
        dayEmissive: pal.waterDeep, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.water, nightEmissiveIntensity: 0.22
    });
    registerMaterialEffect(matWater, { scrollUV: [0.32, 0.0] });

    const foamTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 128, wrap: 'repeat', seed: seed + 17,
        colorRamp: [pal.water, pal.foam, '#FFFFFF', '#FFFFFF']
    });
    foamTex.repeat.set(3.0, 1.0);
    const matFoam = makeMat('mat_canal_foam', 'glass_clear', {
        color: pal.foam, map: foamTex, roughness: 0.26, metalness: 0.04,
        transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide
    });
    registerMaterialEffect(matFoam, { scrollUV: [0.54, 0.0] });

    const matGlow = makeMat('mat_canal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_depth_gauge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E8DFCA';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B414B';
        ctx.lineWidth = Math.max(4, w * 0.03);
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#2A3038';
        for (let i = 0; i < 7; i++) {
            const y = h * (0.16 + i * 0.115);
            const tickW = i % 2 === 0 ? w * 0.34 : w * 0.20;
            ctx.fillRect(w * 0.14, y, tickW, h * 0.025);
        }
        ctx.font = `bold ${Math.round(w * 0.18)}px sans-serif`;
        ctx.textAlign = 'right';
        ctx.fillText('0.6', w * 0.86, h * 0.24, w * 0.38);
        ctx.fillText('0.4', w * 0.86, h * 0.47, w * 0.38);
        ctx.fillText('0.2', w * 0.86, h * 0.70, w * 0.38);
        ctx.fillStyle = '#1E6F9F';
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.85);
        ctx.lineTo(w * 0.68, h * 0.85);
        ctx.lineTo(w * 0.56, h * 0.78);
        ctx.lineTo(w * 0.78, h * 0.87);
        ctx.lineTo(w * 0.56, h * 0.94);
        ctx.lineTo(w * 0.68, h * 0.89);
        ctx.lineTo(w * 0.26, h * 0.89);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 384, roughness: 0.62, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.canal_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_canal_stone) matByName.mat_canal_stone.color.set(p.stone);
        if (matByName.mat_canal_trim) matByName.mat_canal_trim.color.set(p.trim);
        if (matByName.mat_canal_bed) matByName.mat_canal_bed.color.set(p.bed);
        if (matByName.mat_canal_wood) matByName.mat_canal_wood.color.set(p.wood);
        if (matByName.mat_canal_moss) matByName.mat_canal_moss.color.set(p.moss);
        if (matByName.mat_canal_water) {
            matByName.mat_canal_water.color.set(p.water);
            setDayEmissive(matByName.mat_canal_water, p.waterDeep, 0.08);
            setNightEmissive(matByName.mat_canal_water, p.water, 0.22);
        }
        if (matByName.mat_canal_foam) matByName.mat_canal_foam.color.set(p.foam);
        if (matByName.mat_canal_glow) {
            matByName.mat_canal_glow.color.set(g);
            setDayEmissive(matByName.mat_canal_glow, g, 0.28);
            setNightEmissive(matByName.mat_canal_glow, g, 1.55);
        }
    });

    // ---- 1. Primary Structural Shell (Exact 2.000m Flat X Mating) ----
    const bedSlabGeo = makeRoundedBox(L.tileW, L.slabThick, L.channelW + 0.08, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const bedSlab = markNamedPart(makeMesh('channel_bed_slab', bedSlabGeo, matBed));
    bedSlab.position.set(0, -L.bedDepth - L.slabThick * 0.5, 0);
    animGroup.add(bedSlab);
    bedSlabGeo.dispose();

    const fullBankH = L.bedDepth + L.slabThick;
    const bankWallGeo = makeRoundedBox(L.tileW, fullBankH, L.bankD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const ledgeGeo = makeRoundedBox(L.tileW, L.ledgeH, L.ledgeD + 0.02, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW, L.copingH + 0.012, L.copingW, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }));

    const bankCenterZ = L.halfChan + L.bankD * 0.5;
    const bankMeshes = {};
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const wall = markNamedPart(makeMesh(`bank_wall_${tag}`, bankWallGeo, matStone));
        wall.position.set(0, -fullBankH * 0.5, sgn * bankCenterZ);
        animGroup.add(wall);
        bankMeshes[tag] = wall;

        const ledge = markNamedPart(makeMesh(`bank_ledge_${tag}`, ledgeGeo, matTrim));
        ledge.position.set(0, -L.bedDepth + L.ledgeH * 0.5 - 0.004, sgn * (L.halfChan - L.ledgeD * 0.5 + 0.008));
        animGroup.add(ledge);

        const coping = markNamedPart(makeMesh(`bank_coping_${tag}`, copingGeo, matTrim));
        coping.position.set(0, L.copingH * 0.5 - 0.006, sgn * (L.halfChan + L.copingW * 0.5 - 0.022));
        animGroup.add(coping);

        const walkSpan = L.bankD - L.copingW - 0.03;
        if (walkSpan > 0.08) {
            const paverGeo = makeRoundedBox(L.tileW - 0.008, 0.024, walkSpan, 0.008, 1, L.smoothness);
            const paver = makeMesh(`bank_paver_strip_${tag}`, paverGeo, matStone);
            paver.position.set(0, 0.004, sgn * (L.halfChan + L.copingW + walkSpan * 0.5 - 0.008));
            animGroup.add(paver);
            paverGeo.dispose();
        }
    }
    bankWallGeo.dispose();
    ledgeGeo.dispose();
    copingGeo.dispose();

    // ---- 2. Scrolling Caustics Water Surface & Edge Foam ----
    const waterGeo = makeSubdividedSheet(L.tileW, L.channelW + 0.04, 0.012, { segX: 8, segY: 4, centered: true });
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    waterMesh.rotation.x = -Math.PI * 0.5;
    waterMesh.position.set(0, -L.waterDrop, 0);
    waterMesh.renderOrder = 2;
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const foamGeo = makeSubdividedSheet(L.tileW, 0.072, 0.006, { segX: 6, segY: 1, centered: true });
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const foam = makeMesh(`water_foam_${tag}`, foamGeo, matFoam, false);
        foam.rotation.x = -Math.PI * 0.5;
        foam.position.set(0, -L.waterDrop + 0.010, sgn * (L.halfChan - 0.036));
        foam.renderOrder = 3;
        animGroup.add(foam);
    }
    foamGeo.dispose();

    // ---- 3. Secondary Masonry Relief, Scupper Pipes, Depth Gauge, Pebbles & Moss ----
    const ashlarSpecs = [
        [-0.72, -L.bedDepth * 0.45, L.halfChan - 0.008, 0.28, 0.12],
        [0.54, -L.bedDepth * 0.36, L.halfChan - 0.008, 0.24, 0.11],
        [-0.58, -L.bedDepth * 0.38, -L.halfChan + 0.008, 0.26, 0.12],
        [0.68, -L.bedDepth * 0.52, -L.halfChan + 0.008, 0.25, 0.11],
        [-0.36, -L.bedDepth * 0.32, 0.992, 0.30, 0.13],
        [0.42, -L.bedDepth * 0.42, -0.992, 0.28, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, 0.026, 0.008, 1, L.smoothness);
        const aMesh = makeMesh(`canal_ashlar_${i + 1}`, aGeo, matTrim);
        aMesh.position.set(ax, ay, az);
        aMesh.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    const pipeGeo = makeLatheProfile([[0, 0], [0.052, 0], [0.052, 0.09], [0.062, 0.10], [0.062, 0.12], [0.042, 0.12], [0.042, 0.04], [0, 0.04]], 10);
    const pipeCollarGeo = makeRoundedBox(0.16, 0.16, 0.032, 0.010, 1, L.smoothness);
    const pipeMounts = [
        { tag: 'front', x: -0.44, z: L.halfChan, dir: -1 },
        { tag: 'back', x: 0.46, z: -L.halfChan, dir: 1 }
    ];
    for (const pm of pipeMounts) {
        const py = Math.min(-L.waterDrop - 0.06, -0.14);
        const collar = makeMesh(`scupper_collar_${pm.tag}`, pipeCollarGeo, matIron);
        collar.position.set(pm.x, py, pm.z + pm.dir * 0.008);
        animGroup.add(collar);

        const pipe = markNamedPart(makeMesh(`scupper_pipe_${pm.tag}`, pipeGeo, matBrass));
        pipe.rotation.x = pm.dir > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        pipe.position.set(pm.x, py, pm.z - pm.dir * 0.02);
        animGroup.add(pipe);
    }
    pipeGeo.dispose();
    pipeCollarGeo.dispose();

    const gaugeH = Math.min(0.28, L.bedDepth * 0.62);
    const gaugePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, gaugeH, 0.028, 0.008, 1, L.smoothness));
    const gaugePlate = markNamedPart(makeMesh('depth_gauge_plate', gaugePlateGeo, matBrass));
    gaugePlate.position.set(-0.18, -L.waterDrop - gaugeH * 0.34, -L.halfChan + 0.012);
    animGroup.add(gaugePlate);
    gaugePlateGeo.dispose();
    mountSurfaceDecal('depth_gauge_decal', gaugePlate, matGaugeDecal, [0.15, gaugeH * 0.86], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const pebbleCoords = [
        [-0.72, -0.18, 0.085], [-0.46, 0.16, 0.072], [-0.14, -0.06, 0.092], [0.12, 0.22, 0.068],
        [0.36, -0.20, 0.080], [0.64, 0.08, 0.076], [0.78, -0.12, 0.062], [-0.28, 0.24, 0.058]
    ];
    for (let i = 0; i < pebbleCoords.length; i++) {
        const [px, pzFrac, rPebble] = pebbleCoords[i];
        const pz = pzFrac * (L.channelW / 1.12);
        const pGeo = makeSmoothBlob(rPebble, {
            wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.2,
            scaleX: 1.25, scaleY: 0.52, scaleZ: 0.95, seed: seed + i * 19
        });
        const pMesh = makeMesh(`river_pebble_${i + 1}`, pGeo, i % 3 === 0 ? matTrim : matBed);
        pMesh.position.set(px, -L.bedDepth + rPebble * 0.22, pz);
        pMesh.rotation.y = rand() * Math.PI * 2;
        animGroup.add(pMesh);
        pGeo.dispose();
    }

    const mossSpots = [
        [-0.82, 0.048, L.halfChan + 0.08],
        [0.76, 0.048, L.halfChan + 0.07],
        [-0.68, 0.048, -L.halfChan - 0.08],
        [0.84, 0.048, -L.halfChan - 0.07]
    ];
    for (let i = 0; i < mossSpots.length; i++) {
        const tuft = makeGroundFoliageClump(`bank_moss_clump_${i + 1}`, matMoss, {
            blades: 5, width: 0.055, height: 0.075, tiltDeg: 28, shadow: false
        });
        tuft.position.set(mossSpots[i][0], mossSpots[i][1] - 0.012, mossSpots[i][2]);
        tuft.rotation.y = i * 1.3;
        animGroup.add(tuft);
    }

    // ---- 4. Structure-Knob Feature Assemblies ----
    const bankFeatureZ = L.halfChan + Math.min(L.bankD * 0.52, L.copingW + 0.10);

    if (bankFeature === 'bollards_chains') {
        const bollardGeo = makeLatheProfile([
            [0, 0], [0.082, 0], [0.082, 0.04], [0.058, 0.06], [0.050, 0.28],
            [0.068, 0.31], [0.068, 0.35], [0.048, 0.39], [0, 0.40]
        ], 10);
        const capRingGeo = new THREE.TorusGeometry(0.058, 0.010, 6, 12);
        const lanternGlassGeo = makeRoundedBox(0.052, 0.078, 0.052, 0.010, 1, 2.4);
        const lanternRoofGeo = makeLatheProfile([[0, 0], [0.058, 0], [0.044, 0.025], [0.014, 0.055], [0, 0.06]], 8);

        for (const sgn of [1, -1]) {
            const tag = sgn > 0 ? 'front' : 'back';
            const bz = sgn * bankFeatureZ;
            for (const xSgn of [-1, 1]) {
                const bx = xSgn * 0.62;
                const bTag = `${tag}_${xSgn < 0 ? 'l' : 'r'}`;
                const bollard = markNamedPart(makeMesh(`canal_bollard_${bTag}`, bollardGeo, matIron));
                bollard.position.set(bx, -0.010, bz);
                animGroup.add(bollard);

                const collar = makeMesh(`bollard_brass_ring_${bTag}`, capRingGeo, matBrass);
                collar.rotation.x = Math.PI * 0.5;
                collar.position.set(bx, 0.30, bz);
                animGroup.add(collar);
            }

            const chainPts = [
                [-0.62, 0.29, bz], [-0.31, 0.21, bz], [0.0, 0.18, bz], [0.31, 0.21, bz], [0.62, 0.29, bz]
            ];
            const chainGeo = makeTaperedTube(chainPts, 0.016, 14, 6);
            const chain = markNamedPart(makeMesh(`bollard_chain_${tag}`, chainGeo, matIron));
            animGroup.add(chain);
            chainGeo.dispose();

            const lx = sgn > 0 ? -0.62 : 0.62;
            const lGlass = markNamedPart(makeMesh(`bollard_lantern_glow_${tag}`, lanternGlassGeo, matGlow, false));
            lGlass.position.set(lx, 0.425, bz);
            const lRoof = makeMesh(`bollard_lantern_cap_${tag}`, lanternRoofGeo, matBrass);
            lRoof.position.set(lx, 0.462, bz);
            animGroup.add(lGlass, lRoof);
        }
        bollardGeo.dispose();
        capRingGeo.dispose();
        lanternGlassGeo.dispose();
        lanternRoofGeo.dispose();
    } else if (bankFeature === 'footbridge') {
        const spanHalfZ = L.halfChan + Math.min(0.24, L.bankD * 0.68);
        const archPeakY = 0.24;
        const bridgeHalfW = 0.38;

        for (const xSgn of [-1, 1]) {
            const xTag = xSgn < 0 ? 'l' : 'r';
            const bx = xSgn * (bridgeHalfW - 0.05);
            const archPts = [
                [bx, 0.01, -spanHalfZ],
                [bx, archPeakY * 0.72, -spanHalfZ * 0.5],
                [bx, archPeakY, 0],
                [bx, archPeakY * 0.72, spanHalfZ * 0.5],
                [bx, 0.01, spanHalfZ]
            ];
            const beamGeo = makeTaperedTube(archPts, 0.044, 14, 6, { profile: 'rect', aspect: 1.4, normalHint: [0, 1, 0] });
            const beam = markNamedPart(makeMesh(`footbridge_arch_${xTag}`, beamGeo, matWood));
            animGroup.add(beam);
            beamGeo.dispose();

            const railPts = archPts.map(([px, py, pz]) => [px, py + 0.52, pz]);
            const railGeo = makeTaperedTube(railPts, 0.024, 12, 6);
            const rail = markNamedPart(makeMesh(`footbridge_rail_${xTag}`, railGeo, matWood));
            animGroup.add(rail);
            railGeo.dispose();

            for (const zSgn of [-1, 1]) {
                const postGeo = makeRoundedBox(0.072, 0.56, 0.072, 0.010, 1, L.smoothness);
                const post = makeMesh(`footbridge_post_${xTag}_${zSgn > 0 ? 'f' : 'b'}`, postGeo, matWood);
                post.position.set(bx, 0.26, zSgn * (spanHalfZ - 0.04));
                animGroup.add(post);
                postGeo.dispose();
            }
        }

        const plankCount = 7;
        const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(bridgeHalfW * 2.04, 0.038, 0.16, 0.008, 1, L.smoothness));
        for (let i = 0; i < plankCount; i++) {
            const u = (i / (plankCount - 1)) * 2 - 1;
            const pz = u * (spanHalfZ - 0.10);
            const py = 0.042 + (1 - u * u) * archPeakY;
            const slope = -2 * u * archPeakY / (spanHalfZ - 0.10);
            const plank = makeMesh(`footbridge_plank_${i + 1}`, plankGeo, matWood);
            plank.position.set(0, py, pz);
            plank.rotation.x = -Math.atan(slope) * 0.72;
            animGroup.add(plank);
        }
        plankGeo.dispose();

        const lanternGeo = makeRoundedBox(0.056, 0.082, 0.056, 0.010, 1, 2.4);
        const capGeo = makeRoundedBox(0.082, 0.024, 0.082, 0.006, 1, 2.4);
        for (const [lx, lz, tag] of [[-bridgeHalfW + 0.05, spanHalfZ - 0.04, 'front'], [bridgeHalfW - 0.05, -spanHalfZ + 0.04, 'back']]) {
            const glow = markNamedPart(makeMesh(`footbridge_lantern_${tag}`, lanternGeo, matGlow, false));
            glow.position.set(lx, 0.575, lz);
            const cap = makeMesh(`footbridge_lantern_cap_${tag}`, capGeo, matBrass);
            cap.position.set(lx, 0.625, lz);
            animGroup.add(glow, cap);
        }
        lanternGeo.dispose();
        capGeo.dispose();
    } else if (bankFeature === 'sluice_grate') {
        const frameH = L.bedDepth + 0.56;
        const frameTopY = 0.56;
        const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, frameH, 0.11, 0.012, 1, L.smoothness));
        for (const sgn of [1, -1]) {
            const tag = sgn > 0 ? 'front' : 'back';
            const upright = markNamedPart(makeMesh(`sluice_upright_${tag}`, uprightGeo, matIron));
            upright.position.set(0, frameTopY - frameH * 0.5, sgn * (L.halfChan + 0.045));
            animGroup.add(upright);
        }
        uprightGeo.dispose();

        const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.12, L.channelW + 0.24, 0.014, 1, L.smoothness));
        const header = markNamedPart(makeMesh('sluice_crosshead', headerGeo, matIron));
        header.position.set(0, frameTopY, 0);
        animGroup.add(header);
        headerGeo.dispose();

        const barCount = 5;
        const barH = L.bedDepth + 0.42;
        const barGeo = makeRoundedBox(0.032, barH, 0.032, 0.006, 1, 2.5);
        for (let i = 0; i < barCount; i++) {
            const u = (i / (barCount - 1)) * 2 - 1;
            const bz = u * (L.halfChan - 0.12);
            const bar = makeMesh(`sluice_grate_bar_${i + 1}`, barGeo, matIron);
            bar.position.set(0, 0.44 - barH * 0.5, bz);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const tieGeo = makeRoundedBox(0.056, 0.042, L.channelW - 0.04, 0.006, 1, 2.5);
        for (const [ti, ty] of [[1, 0.16], [2, -0.14]]) {
            const tie = makeMesh(`sluice_tie_bar_${ti}`, tieGeo, matBrass);
            tie.position.set(0, ty, 0);
            animGroup.add(tie);
        }
        tieGeo.dispose();

        const screwGeo = makeLatheProfile([[0, 0], [0.024, 0], [0.024, 0.26], [0, 0.26]], 8);
        const screw = makeMesh('sluice_screw_stem', screwGeo, matBrass);
        screw.position.set(0, frameTopY + 0.04, 0);
        animGroup.add(screw);
        screwGeo.dispose();

        const rWheel = 0.14;
        const wheelGeo = new THREE.TorusGeometry(rWheel, 0.018, 6, 14);
        const wheel = markNamedPart(makeMesh('sluice_handwheel', wheelGeo, matBrass));
        wheel.rotation.x = Math.PI * 0.5;
        wheel.position.set(0, frameTopY + 0.28, 0);
        animGroup.add(wheel);
        wheelGeo.dispose();

        const spokeGeo = makeRoundedBox(rWheel * 1.9, 0.018, 0.022, 0.004, 1, 2.4);
        for (let i = 0; i < 2; i++) {
            const spoke = makeMesh(`sluice_wheel_spoke_${i + 1}`, spokeGeo, matBrass);
            spoke.position.set(0, frameTopY + 0.28, 0);
            spoke.rotation.y = i * Math.PI * 0.5;
            animGroup.add(spoke);
        }
        spokeGeo.dispose();

        const beaconGeo = makeRoundedBox(0.068, 0.068, 0.068, 0.014, 1, 2.4);
        const beacon = markNamedPart(makeMesh('sluice_status_lantern', beaconGeo, matGlow, false));
        beacon.position.set(0, frameTopY + 0.08, L.halfChan + 0.045);
        animGroup.add(beacon);
        beaconGeo.dispose();
    }

    // ---- 5. Standard Modular Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_water', 'modular_floor'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_water', 'modular_floor'] });

    addAutoCollider(bankMeshes.front, { name: 'col_bank_front', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(bankMeshes.back, { name: 'col_bank_back', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(bedSlab, { name: 'col_channel_bed', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}