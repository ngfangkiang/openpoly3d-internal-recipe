// Asset: isometric_water_block | Pack: water_river | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (water_floor_channel) | Rig: static_diorama | Grid: 2.0m locked
// Pivot: top-center (y = 0 water surface) | Isometric cutaway water block with caustics, strata & flora

export const meta = {
    id: 'isometric_water_block',
    name: 'Isometric Water Block',
    pack: 'water_river',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'water_channel', 'tiling_floor'],
    sceneTags: ['isometric', 'water', 'block', 'river', 'diorama', 'modular', 'tile'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crystal_lagoon', options: ['crystal_lagoon', 'jade_spring', 'twilight_canal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        blockDepth: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.3, step: 0.15 },
        waterRatio: { type: 'number', group: 'proportion', default: 0.48, min: 0.35, max: 0.62, step: 0.05 },
        bankStyle: { type: 'select', group: 'structure', default: 'stepping_stones', options: ['open_water', 'corner_bank', 'stepping_stones'] },
        hasFlora: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crystal Stepping Lagoon', values: { colorway: 'crystal_lagoon', accentColor: '', blockDepth: 1.0, waterRatio: 0.48, bankStyle: 'stepping_stones', hasFlora: true, nightMode: false } },
        compact_min: { label: 'Shallow Open Channel', values: { colorway: 'crystal_lagoon', accentColor: '', blockDepth: 0.7, waterRatio: 0.35, bankStyle: 'open_water', hasFlora: false, nightMode: false } },
        grand_max: { label: 'Deep Jade Corner Bank', values: { colorway: 'jade_spring', accentColor: '', blockDepth: 1.3, waterRatio: 0.62, bankStyle: 'corner_bank', hasFlora: true, nightMode: false } },
        night_or_state: { label: 'Twilight Lantern Canal', values: { colorway: 'twilight_canal', accentColor: '#00E5FF', blockDepth: 1.0, waterRatio: 0.50, bankStyle: 'stepping_stones', hasFlora: true, nightMode: true } },
        alt_silhouette: { label: 'Jade Mooring Embankment', values: { colorway: 'jade_spring', accentColor: '#FF9E2C', blockDepth: 1.15, waterRatio: 0.45, bankStyle: 'corner_bank', hasFlora: false, nightMode: false } }
    },
    relatedAssets: ['isometric_grass_block', 'modular_stone_river_bridge', 'wooden_canal_dock_2m', 'stylized_river_waterfall_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crystal_lagoon', 'jade_spring', 'twilight_canal'], 'crystal_lagoon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const blockDepth = clamp(options.blockDepth, 0.7, 1.3, 1.0);
    const waterRatio = clamp(options.waterRatio, 0.35, 0.62, 0.48);
    const bankStyle = pick(options.bankStyle, ['open_water', 'corner_bank', 'stepping_stones'], 'stepping_stones');
    const hasFlora = options.hasFlora !== undefined ? Boolean(options.hasFlora) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, blockDepth, waterRatio, bankStyle, hasFlora, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crystal_lagoon: {
            waterTop: '#38C8E8', waterVol: '#1FA2CC', foam: '#E6FAFF',
            sand: '#DFC492', subsoil: '#8A6B4A', bedrock: '#565F6D', strata: '#6D7786',
            pebble: '#7B8490', grass: '#58A848', lily: '#44994E', lotus: '#FF8AA8',
            wood: '#8C5E36', metal: '#C89B4C', glow: '#FF9E2C'
        },
        jade_spring: {
            waterTop: '#34C6A8', waterVol: '#1E9684', foam: '#E2FFF8',
            sand: '#D4BE90', subsoil: '#786248', bedrock: '#4E5B5A', strata: '#647371',
            pebble: '#6E7C78', grass: '#4C9B48', lily: '#3B8A4E', lotus: '#FFF0C2',
            wood: '#7A502E', metal: '#D4A24C', glow: '#FF9E2C'
        },
        twilight_canal: {
            waterTop: '#2E86C8', waterVol: '#1B5288', foam: '#CDEEFF',
            sand: '#968B78', subsoil: '#5E5348', bedrock: '#3B4250', strata: '#4E5869',
            pebble: '#5A6474', grass: '#3A7A58', lily: '#2F6F58', lotus: '#A8D8FF',
            wood: '#684428', metal: '#9AA8B8', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crystal_lagoon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const waterDepth = blockDepth * waterRatio;
    const earthDepth = blockDepth - waterDepth;
    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        blockDepth,
        waterDepth,
        earthDepth,
        bedrockH: earthDepth * 0.56,
        subsoilH: earthDepth * 0.44,
        bedY: -waterDepth,
        sandH: 0.048,
        waterSurfaceH: 0.016,
        smooth: roleProfile.smoothness || 2.35
    });

    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 109,
        colorRamp: [pal.waterVol, pal.waterTop, pal.foam, '#FFFFFF']
    });
    const bedCausticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 211,
        colorRamp: [pal.sand, pal.waterTop, pal.foam, '#FFFFFF']
    });

    const matBedrock = makeMat('mat_iso_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: [-L.blockDepth, 0]
    });
    const matSubsoil = makeMat('mat_iso_subsoil', 'stone_mineral', {
        color: pal.subsoil, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: [-L.blockDepth, 0]
    });
    const matStrata = makeMat('mat_iso_strata', 'stone_mineral', {
        color: pal.strata, roughness: 0.86, metalness: 0.03,
        microKind: 'stone', aoYRange: [-L.blockDepth, 0]
    });
    const matSand = makeMat('mat_iso_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matPebble = makeMat('mat_iso_pebble', 'stone_mineral', {
        color: pal.pebble, roughness: 0.78, metalness: 0.04, microKind: 'stone'
    });
    const matGrass = makeMat('mat_iso_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLily = makeMat('mat_iso_lily', 'primary_surface', {
        color: pal.lily, roughness: 0.56, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLotus = makeMat('mat_iso_lotus', 'cloth_accent', {
        color: pal.lotus, roughness: 0.44, metalness: 0.02
    });
    const matWood = makeMat('mat_iso_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matMetal = makeMat('mat_iso_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFoam = makeMat('mat_iso_foam', 'secondary_trim', {
        color: pal.foam, roughness: 0.34, metalness: 0.04,
        transparent: true, opacity: 0.82, depthWrite: false, side: THREE.FrontSide
    });
    const matWaterVol = makeMat('mat_iso_water_vol', 'glass_clear', {
        color: pal.waterVol, roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.46, depthWrite: false,
        side: THREE.FrontSide, transparentLayer: 'inner'
    });
    const matWaterTop = makeMat('mat_iso_water_top', 'glass_clear', {
        color: pal.waterTop, map: causticsTex, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.76, depthWrite: false,
        side: THREE.FrontSide, transparentLayer: 'outer'
    });
    const matBedCaustics = makeMat('mat_iso_bed_caustics', 'secondary_trim', {
        color: pal.sand, map: bedCausticsTex, roughness: 0.42, metalness: 0.04,
        transparent: true, opacity: 0.55, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_iso_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerMaterialEffect(matWaterTop, { scrollUV: [0.06, 0.035], pulseHz: 0.45, pulseAmpRange: [0.88, 1.12] });
    registerMaterialEffect(matBedCaustics, { scrollUV: [0.04, 0.025] });

    const glyphDecalMat = makeCanvasDecal('mat_iso_water_glyph', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.strokeStyle = '#DCE8F2';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#8FD3F4';
        ctx.lineWidth = w * 0.035;
        for (const dy of [-0.14, 0.0, 0.14]) {
            ctx.beginPath();
            for (let i = 0; i <= 24; i++) {
                const t = i / 24;
                const x = cx - rOuter * 0.68 + t * rOuter * 1.36;
                const y = cy + dy * h + Math.sin(t * Math.PI * 3) * h * 0.038;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
        }
    }, { size: 256, clipCircle: true, roughness: 0.72, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crystal_lagoon;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_iso_bedrock) matByName.mat_iso_bedrock.color.set(p.bedrock);
        if (matByName.mat_iso_subsoil) matByName.mat_iso_subsoil.color.set(p.subsoil);
        if (matByName.mat_iso_strata) matByName.mat_iso_strata.color.set(p.strata);
        if (matByName.mat_iso_sand) matByName.mat_iso_sand.color.set(p.sand);
        if (matByName.mat_iso_pebble) matByName.mat_iso_pebble.color.set(p.pebble);
        if (matByName.mat_iso_grass) matByName.mat_iso_grass.color.set(p.grass);
        if (matByName.mat_iso_lily) matByName.mat_iso_lily.color.set(p.lily);
        if (matByName.mat_iso_lotus) matByName.mat_iso_lotus.color.set(p.lotus);
        if (matByName.mat_iso_wood) matByName.mat_iso_wood.color.set(p.wood);
        if (matByName.mat_iso_metal) matByName.mat_iso_metal.color.set(p.metal);
        if (matByName.mat_iso_foam) matByName.mat_iso_foam.color.set(p.foam);
        if (matByName.mat_iso_water_vol) matByName.mat_iso_water_vol.color.set(p.waterVol);
        if (matByName.mat_iso_water_top) matByName.mat_iso_water_top.color.set(p.waterTop);
        if (matByName.mat_iso_bed_caustics) matByName.mat_iso_bed_caustics.color.set(p.sand);
        if (matByName.mat_iso_glow) {
            matByName.mat_iso_glow.color.set(gHex);
            setDayEmissive(matByName.mat_iso_glow, gHex, 0.35);
            setNightEmissive(matByName.mat_iso_glow, gHex, 1.55);
        }
    });

    // 1. Primary Cutaway Earth & Bedrock Strata (Strict 2.000m x 2.000m mating envelope)
    const bedrockGeo = makeRoundedBox(L.tileW, L.bedrockH, L.tileD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] });
    const bedrockMesh = markNamedPart(makeMesh('bedrock_base', bedrockGeo, matBedrock));
    bedrockMesh.position.set(0, -L.blockDepth + L.bedrockH * 0.5, 0);
    animGroup.add(bedrockMesh);

    const subsoilGeo = makeRoundedBox(L.tileW - 0.044, L.subsoilH, L.tileD - 0.044, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] });
    const subsoilMesh = markNamedPart(makeMesh('subsoil_stratum', subsoilGeo, matSubsoil));
    subsoilMesh.position.set(0, L.bedY - L.subsoilH * 0.5, 0);
    animGroup.add(subsoilMesh);

    const sandGeo = makeRoundedBox(L.tileW - 0.068, L.sandH, L.tileD - 0.068, 0.016, 2, L.smooth);
    const sandMesh = markNamedPart(makeMesh('riverbed_sand', sandGeo, matSand));
    sandMesh.position.set(0, L.bedY + L.sandH * 0.35, 0);
    animGroup.add(sandMesh);

    const bedCausticsGeo = makeSubdividedSheet(L.tileW - 0.09, L.tileD - 0.09, 0.008, { segX: 8, segY: 8, centered: true });
    const bedCausticsMesh = markNamedPart(makeMesh('caustics_bed_layer', bedCausticsGeo, matBedCaustics, false));
    bedCausticsMesh.rotation.x = -Math.PI * 0.5;
    bedCausticsMesh.position.set(0, L.bedY + L.sandH * 0.85 + 0.010, 0);
    animGroup.add(bedCausticsMesh);

    // 2. Sculpted Cutaway Side-Wall Rock Strata (4-view detail, strictly inside |x|,|z| <= 0.992m)
    const strataSpecs = [
        [0, -0.52, 0.976, 0.42, 0.11, 0.032, 0],
        [0, 0.44, 0.976, 0.52, 0.13, 0.032, 0],
        [0, -0.46, -0.976, 0.48, 0.12, 0.032, 0],
        [0, 0.50, -0.976, 0.38, 0.10, 0.032, 0],
        [1, 0.976, -0.42, 0.032, 0.12, 0.46, 0],
        [1, 0.976, 0.48, 0.032, 0.11, 0.40, 0],
        [1, -0.976, -0.48, 0.032, 0.13, 0.50, 0],
        [1, -0.976, 0.44, 0.032, 0.10, 0.44, 0]
    ];
    for (let i = 0; i < strataSpecs.length; i++) {
        const [, sx, sz, sw, sh, sd] = strataSpecs[i];
        const sGeo = bakeConvexEdgeHighlight(makeRoundedBox(sw, sh, sd, 0.008, 1, 2.5));
        const ledge = makeMesh(`strata_ledge_${i + 1}`, sGeo, i % 2 === 0 ? matStrata : matPebble);
        const yStrata = L.bedY - L.subsoilH * (0.34 + (i % 3) * 0.16);
        ledge.position.set(sx, yStrata, sz);
        animGroup.add(ledge);
    }

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.24, 0.026, 0.010, 1, 2.5));
    const frontPlaque = markNamedPart(makeMesh('cutaway_front_plaque', plaqueGeo, matStrata));
    frontPlaque.position.set(0, L.bedY - L.subsoilH * 0.52, 0.974);
    animGroup.add(frontPlaque);
    mountSurfaceDecal('cutaway_glyph_decal', frontPlaque, glyphDecalMat, [0.18, 0.18], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 3. Underwater Riverbed Pebbles (Embedded >= 0.02m into sand bed)
    const pebbleLayout = [
        [-0.58, 0.48, 0.15, 0.09, 0.12],
        [-0.24, -0.56, 0.13, 0.08, 0.11],
        [0.42, -0.42, 0.17, 0.10, 0.14],
        [0.62, 0.28, 0.14, 0.08, 0.13],
        [-0.08, 0.58, 0.12, 0.07, 0.10],
        [0.18, 0.06, 0.11, 0.065, 0.09]
    ];
    for (let i = 0; i < pebbleLayout.length; i++) {
        const [px, pz, rx, ry, rz] = pebbleLayout[i];
        const pGeo = makeSmoothBlob(1.0, {
            wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.2,
            scaleX: rx, scaleY: ry, scaleZ: rz, seed: 300 + i * 17
        });
        const pebble = makeMesh(`riverbed_pebble_${i + 1}`, pGeo, i % 2 === 0 ? matPebble : matStrata);
        pebble.position.set(px, L.bedY + L.sandH * 0.55 + ry * 0.32, pz);
        pebble.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(pebble);
    }

    // 4. Translucent Water Volume & Rippled Top Water Surface (y = 0)
    const waterVolH = Math.max(0.12, L.waterDepth - L.waterSurfaceH - 0.018);
    const waterVolGeo = makeRoundedBox(L.tileW - 0.006, waterVolH, L.tileD - 0.006, 0.004, {
        segments: 1, smoothness: 2.8, flatAxes: ['x', 'z']
    });
    const waterVolMesh = markNamedPart(makeMesh('water_volume', waterVolGeo, matWaterVol, false));
    waterVolMesh.position.set(0, -L.waterSurfaceH - 0.010 - waterVolH * 0.5, 0);
    animGroup.add(waterVolMesh);

    const waterTopGeo = makeSubdividedSheet(L.tileW, L.tileD, L.waterSurfaceH, {
        segX: 14, segY: 14, pleatAmp: 0.008, pleatCount: 3, centered: true
    });
    const waterSurfaceMesh = markNamedPart(makeMesh('water_surface', waterTopGeo, matWaterTop, false));
    waterSurfaceMesh.rotation.x = -Math.PI * 0.5;
    waterSurfaceMesh.position.set(0, -L.waterSurfaceH * 0.5, 0);
    animGroup.add(waterSurfaceMesh);

    // Surface Current Foam Ribbons
    const foamCurveA = [[-0.78, -0.002, -0.34], [-0.26, 0.003, -0.18], [0.28, 0.002, -0.28], [0.76, -0.002, -0.14]];
    const foamCurveB = [[-0.72, -0.002, 0.44], [-0.18, 0.003, 0.34], [0.34, 0.002, 0.48], [0.74, -0.002, 0.36]];
    const foamRibbonA = makeMesh('water_foam_ribbon_1', makeTaperedTube(foamCurveA, [0.006, 0.022, 0.018, 0.006], 16, 6, { profile: 'ribbon', aspect: 0.25, normalHint: [0, 1, 0] }), matFoam, false);
    const foamRibbonB = makeMesh('water_foam_ribbon_2', makeTaperedTube(foamCurveB, [0.006, 0.020, 0.016, 0.006], 16, 6, { profile: 'ribbon', aspect: 0.25, normalHint: [0, 1, 0] }), matFoam, false);
    animGroup.add(foamRibbonA, foamRibbonB);

    // 5. Anchored Floating Lantern Buoy (Physically tethered to riverbed anchor stone)
    const buoyX = bankStyle === 'corner_bank' ? 0.48 : 0.44;
    const buoyZ = bankStyle === 'corner_bank' ? 0.46 : -0.38;
    const buoyGroup = markNamedPart(makeGroup('lantern_buoy_assembly'));
    animGroup.add(buoyGroup);

    const anchorStoneGeo = makeFaceted(makeSmoothBlob(0.11, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.0, seed: 404 }));
    const anchorStone = makeMesh('lantern_anchor_stone', anchorStoneGeo, matBedrock);
    anchorStone.position.set(buoyX - 0.04, L.bedY + L.sandH * 0.65, buoyZ + 0.03);
    buoyGroup.add(anchorStone);

    const tetherPts = [
        [buoyX - 0.04, L.bedY + L.sandH * 0.65, buoyZ + 0.03],
        [buoyX - 0.06, L.bedY * 0.55, buoyZ + 0.05],
        [buoyX - 0.02, L.bedY * 0.22, buoyZ + 0.02],
        [buoyX, -0.015, buoyZ]
    ];
    const tetherMesh = makeMesh('lantern_tether', makeTaperedTube(tetherPts, 0.010, 12, 6), matMetal);
    buoyGroup.add(tetherMesh);

    const buoyBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.046, 0.24, 0.012, 2, 2.4));
    const buoyBase = markNamedPart(makeMesh('lantern_buoy_base', buoyBaseGeo, matWood));
    buoyBase.position.set(buoyX, 0.006, buoyZ);
    buoyGroup.add(buoyBase);

    const buoyCoreGeo = makeRoundedBox(0.135, 0.155, 0.135, 0.016, 2, 2.4);
    const buoyCore = markNamedPart(makeMesh('lantern_buoy_core', buoyCoreGeo, matGlow, false));
    buoyCore.position.set(buoyX, 0.098, buoyZ);
    buoyGroup.add(buoyCore);

    const postGeo = makeRoundedBox(0.022, 0.175, 0.022, 0.005, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const sx = i % 2 === 0 ? -1 : 1;
        const sz = i < 2 ? -1 : 1;
        const post = makeMesh(`lantern_frame_post_${i + 1}`, postGeo, matWood);
        post.position.set(buoyX + sx * 0.082, 0.102, buoyZ + sz * 0.082);
        buoyGroup.add(post);
    }
    postGeo.dispose();

    const capProfile = [[0, 0], [0.138, 0.0], [0.145, 0.018], [0.095, 0.052], [0.038, 0.072], [0.024, 0.092], [0, 0.102]];
    const buoyCap = markNamedPart(makeMesh('lantern_buoy_cap', makeLatheProfile(capProfile, 8), matMetal));
    buoyCap.position.set(buoyX, 0.178, buoyZ);
    buoyCap.rotation.y = Math.PI * 0.25;
    buoyGroup.add(buoyCap);

    // 6. Structure Knob 1: Bank / Stepping Stones
    if (bankStyle === 'stepping_stones') {
        const stepConfigs = [
            [-0.48, 0.42, 0.44, 0.36, 0.045, 0.14],
            [0.02, 0.08, 0.48, 0.40, 0.055, -0.18],
            [0.48, -0.28, 0.42, 0.34, 0.042, 0.22]
        ];
        for (let i = 0; i < stepConfigs.length; i++) {
            const [sx, sz, sw, sd, topY, rotY] = stepConfigs[i];
            const colH = topY - (L.bedY + L.sandH * 0.35) + 0.03;
            const sGeo = bakeConvexEdgeHighlight(makeRoundedBox(sw, colH, sd, 0.045, 2, 2.3, 0.92));
            const stone = markNamedPart(makeMesh(`stepping_stone_${i + 1}`, sGeo, i === 1 ? matStrata : matPebble));
            stone.position.set(sx, topY - colH * 0.5, sz);
            stone.rotation.y = rotY;
            animGroup.add(stone);
        }
    } else if (bankStyle === 'corner_bank') {
        const bankH = L.waterDepth + 0.12;
        const bankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92, bankH, 0.92, 0.065, 2, 2.35));
        const bankBase = markNamedPart(makeMesh('corner_bank_earth', bankGeo, matSubsoil));
        bankBase.position.set(-0.53, L.bedY + bankH * 0.5 - 0.02, -0.53);
        animGroup.add(bankBase);

        const turfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.94, 0.085, 0.94, 0.036, 2, 2.3));
        const turfCap = markNamedPart(makeMesh('corner_bank_turf', turfGeo, matGrass));
        turfCap.position.set(-0.52, 0.11, -0.52);
        animGroup.add(turfCap);

        const bankRockGeo = makeFaceted(makeSmoothBlob(0.18, { wSeg: 9, hSeg: 7, amp: 0.15, scaleX: 1.2, scaleY: 0.85, scaleZ: 1.1, seed: 505 }));
        const bankRock = makeMesh('corner_bank_boulder', bankRockGeo, matStrata);
        bankRock.position.set(-0.18, 0.14, -0.72);
        animGroup.add(bankRock);

        const bollardProf = [[0, 0], [0.065, 0], [0.062, 0.24], [0.078, 0.27], [0.072, 0.32], [0.042, 0.35], [0, 0.36]];
        const bollard = markNamedPart(makeMesh('mooring_bollard', makeLatheProfile(bollardProf, 12), matWood));
        bollard.position.set(-0.28, 0.13, -0.28);
        animGroup.add(bollard);

        const tieRing = makeMesh('mooring_tie_ring', new THREE.TorusGeometry(0.045, 0.010, 6, 12), matMetal);
        tieRing.position.set(-0.22, 0.29, -0.22);
        tieRing.rotation.set(0.35, Math.PI * 0.25, 0);
        animGroup.add(tieRing);
    }

    // 7. Structure Knob 2: Aquatic Flora (Lily Pads, Lotus Blossom & Cattail Reeds)
    if (hasFlora) {
        const padPts = [];
        const padSegs = 18;
        for (let i = 0; i <= padSegs; i++) {
            const a = 0.26 + (i / padSegs) * (Math.PI * 2 - 0.52);
            padPts.push([Math.cos(a) * 0.16, Math.sin(a) * 0.16]);
        }
        padPts.push([0, 0]);
        const padGeo = makeBeveledExtrude(padPts, 0.020, 0.005, { axis: 'y', cornerRadius: 0.008 });

        const padSpots = bankStyle === 'corner_bank'
            ? [[0.34, 0.06, 1.0, 0.5], [-0.44, 0.52, 0.85, 2.3], [0.12, 0.62, 0.78, 4.1]]
            : [[-0.56, -0.44, 1.05, 0.8], [-0.22, -0.62, 0.82, 2.6], [0.56, 0.42, 0.90, 4.4]];

        for (let i = 0; i < padSpots.length; i++) {
            const [lx, lz, sc, rotY] = padSpots[i];
            const pad = markNamedPart(makeMesh(`lily_pad_${i + 1}`, padGeo, matLily));
            pad.position.set(lx, 0.002, lz);
            pad.scale.set(sc, 1, sc);
            pad.rotation.y = rotY;
            animGroup.add(pad);
        }
        padGeo.dispose();

        // Sculpted Lotus Blossom on Lily Pad 1
        const [bx, bz] = padSpots[0];
        const petalGeo = makeSmoothBlob(0.052, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.65, scaleY: 0.42, scaleZ: 1.35, seed: 601 });
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const petal = makeMesh(`lotus_petal_${i + 1}`, petalGeo, matLotus);
            petal.position.set(bx + Math.cos(ang) * 0.042, 0.028, bz + Math.sin(ang) * 0.042);
            petal.rotation.set(0, -ang + Math.PI * 0.5, 0);
            petal.rotation.x = -0.32;
            animGroup.add(petal);
        }
        petalGeo.dispose();

        const stamen = makeMesh('lotus_stamen_core', makeSmoothBlob(0.026, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 0.8 }), matGlow, false);
        stamen.position.set(bx, 0.036, bz);
        animGroup.add(stamen);

        // Emergent Water Reeds & Cattails (Rooted deep into riverbed sand)
        const reedBaseX = bankStyle === 'corner_bank' ? -0.68 : -0.72;
        const reedBaseZ = bankStyle === 'corner_bank' ? 0.14 : -0.68;
        const reedOffsets = [[0, 0, 0.42], [0.09, -0.06, 0.34], [-0.07, 0.08, 0.38]];
        for (let i = 0; i < reedOffsets.length; i++) {
            const [dx, dz, tipH] = reedOffsets[i];
            const rx = reedBaseX + dx;
            const rz = reedBaseZ + dz;
            const reedPts = [
                [rx, L.bedY + 0.01, rz],
                [rx + dx * 0.25, L.bedY * 0.45, rz + dz * 0.25],
                [rx + dx * 0.65, tipH * 0.45, rz + dz * 0.65],
                [rx + dx * 0.95, tipH, rz + dz * 0.95]
            ];
            const stalk = makeMesh(`water_reed_stalk_${i + 1}`, makeTaperedTube(reedPts, [0.016, 0.014, 0.011, 0.006], 10, 6), matLily);
            animGroup.add(stalk);

            if (i < 2) {
                const headProf = [[0, 0], [0.018, 0.01], [0.022, 0.045], [0.020, 0.095], [0.012, 0.115], [0, 0.122]];
                const cattail = makeMesh(`water_reed_cattail_${i + 1}`, makeLatheProfile(headProf, 8), matWood);
                cattail.position.set(rx + dx * 0.85, tipH - 0.12, rz + dz * 0.85);
                animGroup.add(cattail);
            }
        }
    }

    // 8. Modular 2m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider([bedrockMesh, subsoilMesh, waterVolMesh], { name: 'col_water_block_main', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}