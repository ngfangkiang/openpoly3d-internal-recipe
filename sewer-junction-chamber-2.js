// Asset: sewer_junction_chamber | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked modular sewer T-junction chamber with scrolling caustic channel,
// recessed vaulted outfall culvert, hinged iron sluice grate, manual lever & overhead pipe manifold.

export const meta = {
    id: 'sewer_junction_chamber',
    name: 'Sewer Junction Chamber',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'water_channel'],
    sceneTags: ['sewer', 'dungeon', 'junction', 'chamber', 'modular', 'water', 'pipe', 'grate'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_sewer', options: ['mossy_sewer', 'victorian_brick', 'toxic_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasFootbridge: { type: 'boolean', group: 'structure', default: true },
        hasOverheadPipe: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Mossy Sewer Junction',
            values: { colorway: 'mossy_sewer', accentColor: '', wallHeight: 3.0, hasFootbridge: true, hasOverheadPipe: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Culvert',
            values: { colorway: 'mossy_sewer', accentColor: '', wallHeight: 2.6, hasFootbridge: false, hasOverheadPipe: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Victorian Chamber',
            values: { colorway: 'victorian_brick', accentColor: '', wallHeight: 3.4, hasFootbridge: true, hasOverheadPipe: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Night Sump',
            values: { colorway: 'toxic_foundry', accentColor: '#39FF88', wallHeight: 3.0, hasFootbridge: true, hasOverheadPipe: false, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Piped Brick Outfall',
            values: { colorway: 'victorian_brick', accentColor: '#FF9E2C', wallHeight: 3.2, hasFootbridge: false, hasOverheadPipe: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['sewer_straight_tunnel', 'sewer_sluice_gate_wall', 'dungeon_wall_torch_sconce', 'sewer_drain_grate_floor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_sewer', 'victorian_brick', 'toxic_foundry'], 'mossy_sewer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasFootbridge = options.hasFootbridge !== undefined ? Boolean(options.hasFootbridge) : true;
    const hasOverheadPipe = options.hasOverheadPipe !== undefined ? Boolean(options.hasOverheadPipe) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasFootbridge, hasOverheadPipe, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_sewer: {
            stone: '#64706B', trim: '#46524E', coping: '#7C857F',
            iron: '#363E46', brass: '#C89B4B', wood: '#6A4B30',
            water: '#2F7D6B', lantern: '#FFAE42', moss: '#4C7A46'
        },
        victorian_brick: {
            stone: '#8B5648', trim: '#594A45', coping: '#91877D',
            iron: '#2F353D', brass: '#D4A24C', wood: '#6E4726',
            water: '#2B6E78', lantern: '#FFB347', moss: '#4E6B47'
        },
        toxic_foundry: {
            stone: '#525862', trim: '#3A4049', coping: '#68707B',
            iron: '#2C3138', brass: '#B8893E', wood: '#5A3E28',
            water: '#38A85C', lantern: '#39FF88', moss: '#3F7D4E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_sewer;
    const glowHex = resolveHex(accentColor, pal.lantern);
    const waterHex = colorway === 'toxic_foundry' ? resolveHex(accentColor, pal.water) : pal.water;

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        wallH: wallHeight,
        bedH: 0.09,
        walkH: 0.28,
        waterY: 0.175,
        chanHalfZ: 0.34,
        outfallHalfX: 0.48,
        wallFrontZ: -0.58,
        wallBackZ: -0.94,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.22,
        archSpringY: 1.56,
        archTopY: 1.98,
        pipeY: wallHeight - 0.50,
        rPipe: 0.072,
        rGauge: 0.078,
        rManhole: 0.21,
        rBar: 0.012
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matStone = makeMat('mat_sewer_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_sewer_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matCoping = makeMat('mat_sewer_coping', 'stone_mineral', {
        color: pal.coping, roughness: 0.84, metalness: 0.03,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_sewer_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_sewer_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_sewer_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood'
    });
    const matMoss = makeMat('mat_sewer_moss', 'organic_skin', {
        color: pal.moss, roughness: 0.90, metalness: 0.0
    });

    const causticTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 407,
        colorRamp: ['#0E2C28', waterHex, '#A8F0D8', '#E6FFF6']
    });
    const matWater = makeMat('mat_sewer_water', 'glass_clear', {
        color: waterHex, map: causticTex,
        roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.84, depthWrite: false,
        emissive: waterHex, emissiveIntensity: nightMode ? 0.32 : 0.06,
        dayEmissive: waterHex, dayEmissiveIntensity: 0.06,
        nightEmissive: waterHex, nightEmissiveIntensity: 0.32
    });
    registerMaterialEffect(matWater, { scrollUV: [0.16, 0.02] });

    const matGlow = makeMat('mat_sewer_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matLanternGlass = makeMat('mat_sewer_glass', 'glass_clear', {
        color: '#CFE8F3', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_sewer;
        const gHex = rHex(applied.accentColor, p.lantern);
        const wHex = applied.colorway === 'toxic_foundry' ? rHex(applied.accentColor, p.water) : p.water;
        if (matByName.mat_sewer_stone) matByName.mat_sewer_stone.color.set(p.stone);
        if (matByName.mat_sewer_trim) matByName.mat_sewer_trim.color.set(p.trim);
        if (matByName.mat_sewer_coping) matByName.mat_sewer_coping.color.set(p.coping);
        if (matByName.mat_sewer_iron) matByName.mat_sewer_iron.color.set(p.iron);
        if (matByName.mat_sewer_brass) matByName.mat_sewer_brass.color.set(p.brass);
        if (matByName.mat_sewer_wood) matByName.mat_sewer_wood.color.set(p.wood);
        if (matByName.mat_sewer_moss) matByName.mat_sewer_moss.color.set(p.moss);
        if (matByName.mat_sewer_water) {
            matByName.mat_sewer_water.color.set(wHex);
            setDayEmissive(matByName.mat_sewer_water, wHex, 0.06);
            setNightEmissive(matByName.mat_sewer_water, wHex, 0.32);
        }
        if (matByName.mat_sewer_glow) {
            matByName.mat_sewer_glow.color.set(gHex);
            setDayEmissive(matByName.mat_sewer_glow, gHex, 0.40);
            setNightEmissive(matByName.mat_sewer_glow, gHex, 1.65);
        }
    });

    // ---- 1. Foundation Bed & T-Junction Catwalk Curbs (2.000m X-Locked) ----
    const foundation = markNamedPart(makeMesh(
        'chamber_foundation_bed',
        makeRoundedBox(L.tileW, L.bedH, L.tileD, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x', 'z'] }),
        matTrim
    ));
    foundation.position.set(0, L.bedH * 0.5, 0);
    animGroup.add(foundation);

    const curbH = L.walkH - L.bedH;
    const frontWalkD = L.tileD * 0.5 - L.chanHalfZ;
    const frontWalk = markNamedPart(makeMesh(
        'catwalk_front_deck',
        makeRoundedBox(L.tileW, curbH, frontWalkD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x', 'z'] }),
        matStone
    ));
    frontWalk.position.set(0, L.bedH + curbH * 0.5, L.chanHalfZ + frontWalkD * 0.5);
    animGroup.add(frontWalk);

    const frontCoping = makeMesh(
        'catwalk_front_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tileW, 0.044, 0.14, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] })),
        matCoping
    );
    frontCoping.position.set(0, L.walkH + 0.014, L.chanHalfZ + 0.072);
    animGroup.add(frontCoping);

    const rearFlankW = (L.tileW - L.outfallHalfX * 2) * 0.5;
    const rearFlankD = L.tileD * 0.5 - L.chanHalfZ;
    const rearFlankGeo = makeRoundedBox(rearFlankW, curbH, rearFlankD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x', 'z'] });
    const rearCopingGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearFlankW - 0.008, 0.044, 0.13, 0.010, 1, smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const flankX = sgn * (L.tileW * 0.5 - rearFlankW * 0.5);
        const flank = markNamedPart(makeMesh(`catwalk_rear_flank_${tag}`, rearFlankGeo, matStone));
        flank.position.set(flankX, L.bedH + curbH * 0.5, -(L.chanHalfZ + rearFlankD * 0.5));
        animGroup.add(flank);

        const rCoping = makeMesh(`catwalk_rear_coping_${tag}`, rearCopingGeo, matCoping);
        rCoping.position.set(flankX - sgn * 0.004, L.walkH + 0.014, -(L.chanHalfZ + 0.068));
        animGroup.add(rCoping);
    }
    rearFlankGeo.dispose();
    rearCopingGeo.dispose();

    // Sunken cast-iron sump drain grate & riverbed stones under water
    const sumpRing = makeMesh('sump_drain_frame', makeRoundedBox(0.46, 0.024, 0.46, 0.008, 1, smooth), matIron);
    sumpRing.position.set(0, L.bedH + 0.010, -0.02);
    animGroup.add(sumpRing);

    const sumpBarGeo = makeRoundedBox(0.38, 0.016, 0.022, 0.004, 1, 2.6);
    for (let i = -2; i <= 2; i++) {
        const sb = makeMesh(`sump_grate_bar_${i + 3}`, sumpBarGeo, matIron);
        sb.position.set(0, L.bedH + 0.024, -0.02 + i * 0.075);
        animGroup.add(sb);
    }
    sumpBarGeo.dispose();

    const pebbleCoords = [[-0.68, 0.10, 0.14], [0.64, 0.10, -0.18], [-0.46, 0.10, -0.22], [0.76, 0.10, 0.16]];
    for (let i = 0; i < pebbleCoords.length; i++) {
        const [px, py, pz] = pebbleCoords[i];
        const peb = makeMesh(`channel_stone_${i + 1}`, makeRoundedBox(0.14 + rand() * 0.06, 0.055, 0.11 + rand() * 0.05, 0.022, 1, 2.2), matTrim);
        peb.position.set(px, py, pz);
        peb.rotation.y = (rand() - 0.5) * 0.8;
        animGroup.add(peb);
    }

    // Scrolling water surface (main X-channel + rear T-branch)
    const waterMain = markNamedPart(makeMesh(
        'sewer_water_main',
        makeRoundedBox(L.tileW, 0.018, L.chanHalfZ * 2 + 0.02, 0.004, { segments: 1, smoothness: 2.0, flatAxes: ['x', 'y', 'z'] }),
        matWater, false
    ));
    waterMain.position.set(0, L.waterY, 0);
    animGroup.add(waterMain);

    const branchD = Math.abs(L.wallBackZ) - L.chanHalfZ + 0.04;
    const waterBranch = makeMesh(
        'sewer_water_branch',
        makeRoundedBox(L.outfallHalfX * 2 + 0.02, 0.018, branchD, 0.004, { segments: 1, smoothness: 2.0, flatAxes: ['x', 'y', 'z'] }),
        matWater, false
    );
    waterBranch.position.set(0, L.waterY - 0.003, -(L.chanHalfZ + branchD * 0.5 - 0.02));
    animGroup.add(waterBranch);

    // Front catwalk bolted manhole cover
    const manholeGeo = makeLatheProfile([
        [0, 0], [L.rManhole, 0], [L.rManhole, 0.018],
        [L.rManhole * 0.88, 0.026], [L.rManhole * 0.78, 0.022],
        [L.rManhole * 0.25, 0.026], [0, 0.026]
    ], 16);
    const manhole = markNamedPart(makeMesh('catwalk_manhole_cover', manholeGeo, matIron));
    manhole.position.set(-0.56, L.walkH - 0.004, 0.68);
    animGroup.add(manhole);
    manholeGeo.dispose();

    // ---- 2. Rear 3-Tier Vaulted Outfall Wall (X-Locked to 2.000m) ----
    const wallCenterZ = (L.wallFrontZ + L.wallBackZ) * 0.5;
    const pierW = (L.tileW - L.outfallHalfX * 2) * 0.5;
    const pierH = L.wallH - L.corniceH - L.walkH;
    const pierGeo = makeRoundedBox(pierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(pierW - 0.012, L.dadoH, L.wallD + 0.048, 0.012, 1, smooth);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, L.archSpringY - L.walkH + 0.14, L.wallD + 0.056, 0.014, 1, smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.tileW * 0.5 - pierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(px, L.walkH + pierH * 0.5, wallCenterZ);
        animGroup.add(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(px - sgn * 0.006, L.walkH + L.dadoH * 0.5, wallCenterZ);
        animGroup.add(dado);

        const pilaster = makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matCoping);
        pilaster.position.set(sgn * (L.outfallHalfX + 0.065), L.walkH + (L.archSpringY - L.walkH + 0.14) * 0.5, wallCenterZ);
        animGroup.add(pilaster);

        // Rear exterior buttress rib (back-3/4 polish, stays within z >= -0.996)
        const rearButtress = makeMesh(`wall_rear_buttress_${tag}`, makeRoundedBox(0.16, pierH * 0.92, 0.052, 0.010, 1, smooth), matTrim);
        rearButtress.position.set(sgn * 0.74, L.walkH + pierH * 0.46, L.wallBackZ - 0.022);
        animGroup.add(rearButtress);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.archTopY;
    const headerMesh = markNamedPart(makeMesh(
        'wall_outfall_header',
        makeRoundedBox(L.outfallHalfX * 2, headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.archTopY + headerH * 0.5, wallCenterZ);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh(
        'wall_top_cornice',
        makeRoundedBox(L.tileW, L.corniceH, L.wallD + 0.088, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matCoping
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, wallCenterZ);
    animGroup.add(cornice);

    // Vaulted recessed culvert alcove (BLIND_SEALED_DOOR compliant: recessDepth = 0.26m)
    const alcoveH = L.archTopY - L.bedH;
    const alcove = markNamedPart(makeMesh(
        'outfall_culvert_alcove',
        makeRecessedPanel(L.outfallHalfX * 2 - 0.016, alcoveH, 0.30, 0.065, 0.25, 0.010),
        matTrim
    ));
    alcove.position.set(0, L.bedH + alcoveH * 0.5, wallCenterZ - 0.01);
    alcove.userData.aoOccluder = false;
    animGroup.add(alcove);

    // Arched stone surround voussoirs + keystone
    const archPts = [];
    const rOuter = L.outfallHalfX + 0.14;
    const rInner = L.outfallHalfX - 0.01;
    const segs = 10;
    for (let i = 0; i <= segs; i++) {
        const a = Math.PI * (i / segs);
        archPts.push([Math.cos(a) * rOuter, Math.sin(a) * 0.42]);
    }
    for (let i = segs; i >= 0; i--) {
        const a = Math.PI * (i / segs);
        archPts.push([Math.cos(a) * rInner, Math.sin(a) * 0.34]);
    }
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.wallD + 0.064, 0.012, { axis: 'z', cornerRadius: 0.006 }));
    const archSurround = markNamedPart(makeMesh('outfall_arch_surround', archGeo, matCoping));
    archSurround.position.set(0, L.archSpringY, wallCenterZ);
    animGroup.add(archSurround);
    archGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.11, 0.14], [0.11, 0.14], [0.075, -0.14], [-0.075, -0.14]],
        L.wallD + 0.095, 0.012, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('outfall_arch_keystone', keystoneGeo, matCoping));
    keystone.position.set(0, L.archTopY + 0.03, wallCenterZ);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // Sector stencil decal on header above outfall arch
    const sectorDecalMat = makeCanvasDecal('decal_sewer_sector', (ctx, w, h) => {
        ctx.fillStyle = '#2B3238';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8DFCA';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.38, w - 44);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('JUNCTION B-2', w * 0.5, h * 0.74, w - 44);
    }, { width: 256, height: 128, roughness: 0.58, metalness: 0.25, transparent: false });

    const plaque = makeMesh('header_sector_plaque', makeRoundedBox(0.46, 0.21, 0.026, 0.008, 1, 2.4), matIron);
    plaque.position.set(0, L.archTopY + Math.min(headerH * 0.52, 0.34), L.wallFrontZ + 0.014);
    animGroup.add(plaque);
    mountSurfaceDecal('decal_sector_plate', plaque, sectorDecalMat, [0.42, 0.175], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Rear wall inspection hatch plate (back-3/4 detail)
    const rearHatch = makeMesh('rear_inspection_hatch', makeRoundedBox(0.54, 0.62, 0.036, 0.010, 1, 2.5), matIron);
    rearHatch.position.set(0, L.walkH + 0.84, L.wallBackZ - 0.016);
    animGroup.add(rearHatch);

    // Deterministic chiseled ashlar relief blocks (front + back, inboard of x = ±0.88)
    const ashlarSpecs = [
        [-0.76, 1.06, L.wallFrontZ + 0.012],
        [0.78, 1.48, L.wallFrontZ + 0.012],
        [-0.78, 1.96, L.wallFrontZ + 0.012],
        [0.72, 2.24, L.wallFrontZ + 0.012],
        [-0.44, 1.88, L.wallBackZ - 0.012],
        [0.46, 1.24, L.wallBackZ - 0.012]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.12, 0.024, 0.007, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az] = ashlarSpecs[i];
        if (ay < L.wallH - L.corniceH - 0.12) {
            const blk = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
            blk.position.set(ax, ay, az);
            animGroup.add(blk);
        }
    }
    ashlarGeo.dispose();

    // ---- 3. Hinged Iron Outfall Grate (door_l_pivot) & Sluice Lever (lever_pivot) ----
    const grateW = L.outfallHalfX * 2 - 0.08;
    const grateH = L.archSpringY - L.waterY - 0.02;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.outfallHalfX + 0.04, L.waterY + 0.02, L.wallFrontZ + 0.01], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const railHGeo = bakeConvexEdgeHighlight(makeRoundedBox(grateW, 0.064, 0.044, 0.008, 1, 2.6));
    const railVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, grateH, 0.044, 0.008, 1, 2.6));
    const topRail = markNamedPart(makeMesh('grate_frame_top', railHGeo, matIron));
    topRail.position.set(grateW * 0.5, grateH - 0.032, 0);
    const botRail = makeMesh('grate_frame_bot', railHGeo, matIron);
    botRail.position.set(grateW * 0.5, 0.032, 0);
    const midRail = makeMesh('grate_frame_mid', makeRoundedBox(grateW - 0.04, 0.048, 0.052, 0.006, 1, 2.6), matIron);
    midRail.position.set(grateW * 0.5, grateH * 0.52, 0);
    const leftStile = makeMesh('grate_frame_l', railVGeo, matIron);
    leftStile.position.set(0.032, grateH * 0.5, 0);
    const rightStile = makeMesh('grate_frame_r', railVGeo, matIron);
    rightStile.position.set(grateW - 0.032, grateH * 0.5, 0);
    doorOff.add(topRail, botRail, midRail, leftStile, rightStile);
    railHGeo.dispose();
    railVGeo.dispose();

    const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, grateH - 0.08, 8);
    const barCount = 5;
    for (let i = 0; i < barCount; i++) {
        const bx = 0.14 + (i / (barCount - 1)) * (grateW - 0.28);
        const bar = makeMesh(`grate_bar_${i + 1}`, barGeo, matIron);
        bar.position.set(bx, grateH * 0.5, 0);
        doorOff.add(bar);
    }
    barGeo.dispose();

    const lockPlate = makeMesh('grate_lock_plate', makeRoundedBox(0.10, 0.14, 0.058, 0.010, 1, 2.4), matBrass);
    lockPlate.position.set(grateW - 0.085, grateH * 0.52, 0.004);
    doorOff.add(lockPlate);

    // Sluice valve lever on right pier (+X asymmetry)
    const leverBase = markNamedPart(makeMesh('sluice_lever_housing', makeRoundedBox(0.14, 0.28, 0.11, 0.014, 1, 2.4), matIron));
    leverBase.position.set(0.76, 1.12, L.wallFrontZ + 0.045);
    animGroup.add(leverBase);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.76, 1.12, L.wallFrontZ + 0.09], {
        role: 'sluice_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-40, 40] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-0.55 + openAmount * 1.1, 0, 0] });
    const leverArm = makeMesh('sluice_lever_arm', makeRoundedBox(0.032, 0.34, 0.032, 0.008, 1, 2.5), matBrass);
    leverArm.position.set(0, 0.15, 0.03);
    const leverHandle = makeMesh('sluice_lever_grip', makeRoundedBox(0.11, 0.044, 0.044, 0.014, 1, 2.2), matWood);
    leverHandle.position.set(0, 0.31, 0.03);
    leverOff.add(leverArm, leverHandle);

    // Left pier hero asymmetry: embedded iron maintenance ladder rungs
    const rungGeo = makeRoundedBox(0.28, 0.026, 0.085, 0.008, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const rung = makeMesh(`wall_ladder_rung_${i + 1}`, rungGeo, matIron);
        rung.position.set(-0.76, L.walkH + 0.34 + i * 0.36, L.wallFrontZ + 0.036);
        animGroup.add(rung);
    }
    rungGeo.dispose();

    // ---- 4. Wall-Mounted Caged Sewer Lanterns (Night Mode Focal Accents) ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * 0.72;
        const ly = Math.min(L.archSpringY + 0.24, L.wallH - 0.85);
        const lz = L.wallFrontZ + 0.12;

        const bracket = makeMesh(`lantern_bracket_${tag}`, makeRoundedBox(0.056, 0.14, 0.14, 0.010, 1, 2.5), matIron);
        bracket.position.set(lx, ly + 0.10, L.wallFrontZ + 0.055);
        const capTop = makeMesh(`lantern_cap_${tag}`, makeRoundedBox(0.12, 0.036, 0.12, 0.010, 1, 2.4), matBrass);
        capTop.position.set(lx, ly + 0.075, lz);
        const capBot = makeMesh(`lantern_base_${tag}`, makeRoundedBox(0.11, 0.032, 0.11, 0.010, 1, 2.4), matIron);
        capBot.position.set(lx, ly - 0.075, lz);
        const core = makeMesh(`lantern_core_${tag}`, makeRoundedBox(0.068, 0.11, 0.068, 0.018, 1, 2.2), matGlow, false);
        core.position.set(lx, ly, lz);
        const glass = makeMesh(`lantern_glass_${tag}`, makeRoundedBox(0.098, 0.125, 0.098, 0.012, 1, 2.2), matLanternGlass, false);
        glass.position.set(lx, ly, lz);
        animGroup.add(bracket, capTop, capBot, core, glass);
    }

    // ---- 5. Structure Knob A: Iron Grated Catwalk Footbridge ----
    if (hasFootbridge) {
        const bridgeW = 0.76;
        const bridgeD = L.chanHalfZ * 2 + 0.18;
        const bridgeY = L.walkH + 0.042;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const stringer = markNamedPart(makeMesh(
                `footbridge_stringer_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.078, bridgeD, 0.010, 1, 2.5)),
                matIron
            ));
            stringer.position.set(sgn * (bridgeW * 0.5 - 0.032), bridgeY - 0.012, 0);
            animGroup.add(stringer);

            const curbRail = makeMesh(`footbridge_handrail_${tag}`, makeRoundedBox(0.036, 0.036, bridgeD - 0.12, 0.008, 1, 2.4), matBrass);
            curbRail.position.set(sgn * (bridgeW * 0.5 - 0.032), bridgeY + 0.44, 0);
            animGroup.add(curbRail);

            for (const pz of [-0.30, 0.30]) {
                const post = makeMesh(`footbridge_post_${tag}_${pz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.042, 0.44, 0.042, 0.008, 1, 2.4), matIron);
                post.position.set(sgn * (bridgeW * 0.5 - 0.032), bridgeY + 0.22, pz);
                animGroup.add(post);
            }
        }

        const slatGeo = makeRoundedBox(bridgeW - 0.06, 0.032, 0.088, 0.006, 1, 2.4);
        for (let i = 0; i < 6; i++) {
            const sz = -0.32 + i * 0.128;
            const slat = makeMesh(`footbridge_slat_${i + 1}`, slatGeo, matWood);
            slat.position.set(0, bridgeY + 0.012, sz);
            animGroup.add(slat);
        }
        slatGeo.dispose();
    }

    // ---- 6. Structure Knob B: Flanged Overhead Pipe Manifold + Pressure Gauge ----
    if (hasOverheadPipe) {
        const pipeZ = L.wallFrontZ + L.rPipe + 0.045;
        const mainPipe = markNamedPart(makeMesh(
            'overhead_pipe_main',
            makeTaperedTube([[-0.985, L.pipeY, pipeZ], [0.985, L.pipeY, pipeZ]], L.rPipe, 10, 12, { capEnds: true }),
            matIron
        ));
        animGroup.add(mainPipe);

        const flangeGeo = makeLatheProfile([
            [0, -0.022], [L.rPipe * 1.38, -0.022], [L.rPipe * 1.44, -0.012],
            [L.rPipe * 1.44, 0.012], [L.rPipe * 1.38, 0.022], [0, 0.022]
        ], 14);
        for (const [fi, fx] of [[1, -0.82], [2, -0.26], [3, 0.38], [4, 0.84]]) {
            const flange = makeMesh(`overhead_pipe_flange_${fi}`, flangeGeo, matBrass);
            flange.position.set(fx, L.pipeY, pipeZ);
            flange.rotation.z = Math.PI * 0.5;
            animGroup.add(flange);
        }
        flangeGeo.dispose();

        // Wall mounting struts
        for (const [si, sx] of [[1, -0.68], [2, 0.68]]) {
            makeStrutBetween(`pipe_wall_strut_${si}`, [sx, L.pipeY, L.wallFrontZ], [sx, L.pipeY, pipeZ], 0.024, matIron, { embed: 0.02, parent: animGroup });
        }

        // Circular pressure gauge dial with clipCircle + shape: 'circle'
        const gaugeDecalMat = makeCanvasDecal('decal_pipe_gauge', (ctx, w, h) => {
            ctx.fillStyle = '#F6EFE0';
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#333A42';
            ctx.lineWidth = 8;
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
            ctx.stroke();
            ctx.strokeStyle = '#C93B4B';
            ctx.lineWidth = 10;
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.85, Math.PI * 2.25);
            ctx.stroke();
            ctx.strokeStyle = '#1E242B';
            ctx.lineWidth = 8;
            ctx.beginPath();
            ctx.moveTo(w * 0.5, h * 0.5);
            ctx.lineTo(w * 0.74, h * 0.32);
            ctx.stroke();
            ctx.fillStyle = '#2A3038';
            ctx.font = 'bold 28px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('BAR', w * 0.5, h * 0.74, w * 0.55);
        }, { size: 256, clipCircle: true, roughness: 0.25, metalness: 0.1 });

        const gaugeBody = markNamedPart(makeMesh(
            'pipe_pressure_gauge',
            makeRoundedBox(L.rGauge * 2, L.rGauge * 2, 0.056, L.rGauge * 0.92, 2, 2.0),
            matBrass
        ));
        gaugeBody.position.set(0.38, L.pipeY + 0.11, pipeZ + 0.032);
        animGroup.add(gaugeBody);
        mountSurfaceDecal('decal_pressure_dial', gaugeBody, gaugeDecalMat, [L.rGauge * 1.72, L.rGauge * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Curved discharge elbow dropping along left edge
        const dropPipe = makeMesh(
            'overhead_pipe_drop',
            makeTaperedTube([
                [-0.56, L.pipeY, pipeZ],
                [-0.56, L.pipeY - 0.18, pipeZ + 0.04],
                [-0.56, L.pipeY - 0.42, pipeZ + 0.08]
            ], [0.048, 0.044, 0.040], 8, 10, { capEnds: true }),
            matIron
        );
        animGroup.add(dropPipe);
    }

    // Corner moss/algae tufts on stone masonry
    const mossPositions = [[-0.86, L.walkH + 0.03, 0.42], [0.84, L.walkH + 0.03, -0.44], [-0.52, L.walkH + 0.03, -0.52]];
    for (let i = 0; i < mossPositions.length; i++) {
        const [mx, my, mz] = mossPositions[i];
        const moss = makeMesh(`sewer_moss_tuft_${i + 1}`, makeRoundedBox(0.16, 0.048, 0.14, 0.022, 1, 2.0), matMoss);
        moss.position.set(mx, my, mz);
        moss.rotation.y = (rand() - 0.5) * 0.9;
        animGroup.add(moss);
    }

    // ---- 7. Hardware Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('front_entry', animGroup, [0, L.walkH, 0.92], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.waterY + 0.02, 0], [0, 0, 0], { accepts: ['vfx_status', 'pickup', 'prop_small'] });

    addAutoCollider([foundation, frontWalk], { name: 'col_chamber_floor', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_rear_wall_upper', type: 'box', parentNode: animGroup, layer: 'architecture' });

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