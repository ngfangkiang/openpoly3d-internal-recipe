// Asset: modular_ice_cave_pillar | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// 2.0m Grid-Locked Ice Cave Colonnade Pillar with Faceted Glacial Shaft, Crystal Clusters & Mining Braces
export const meta = {
    id: 'modular_ice_cave_pillar',
    name: 'Modular Ice Cave Pillar',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_colonnade', 'cavern_support'],
    sceneTags: ['ice', 'cave', 'pillar', 'modular', 'crystal', 'mining', 'arctic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacial_cyan', options: ['glacial_cyan', 'arctic_cobalt', 'aurora_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        shaftThickness: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.06 },
        hasCrystalCluster: { type: 'boolean', group: 'structure', default: true },
        hasMiningBrace: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Glacial Cavern Pillar',
            values: { colorway: 'glacial_cyan', accentColor: '', pillarHeight: 3.0, shaftThickness: 0.56, hasCrystalCluster: true, hasMiningBrace: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Frost Column',
            values: { colorway: 'glacial_cyan', accentColor: '', pillarHeight: 2.6, shaftThickness: 0.42, hasCrystalCluster: false, hasMiningBrace: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Cobalt Monolith',
            values: { colorway: 'arctic_cobalt', accentColor: '', pillarHeight: 3.6, shaftThickness: 0.72, hasCrystalCluster: true, hasMiningBrace: true, nightMode: false }
        },
        night_or_state: {
            label: 'Aurora Bioluminescent Night',
            values: { colorway: 'aurora_frost', accentColor: '#00E5FF', pillarHeight: 3.2, shaftThickness: 0.56, hasCrystalCluster: true, hasMiningBrace: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Crystal Spire Natural Pillar',
            values: { colorway: 'arctic_cobalt', accentColor: '#7C4DFF', pillarHeight: 3.0, shaftThickness: 0.48, hasCrystalCluster: true, hasMiningBrace: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_ice_cave_wall', 'modular_ice_cave_archway', 'frozen_crystal_ore_vein', 'arctic_mining_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacial_cyan', 'arctic_cobalt', 'aurora_frost'], 'glacial_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 2.6, 3.6, 3.0);
    const shaftThickness = clamp(options.shaftThickness, 0.42, 0.72, 0.56);
    const hasCrystalCluster = options.hasCrystalCluster !== undefined ? Boolean(options.hasCrystalCluster) : true;
    const hasMiningBrace = options.hasMiningBrace !== undefined ? Boolean(options.hasMiningBrace) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pillarHeight, shaftThickness, hasCrystalCluster, hasMiningBrace, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        glacial_cyan: {
            rock: '#4C5866',
            rockDark: '#36404C',
            ice: '#7CCCE8',
            iceDeep: '#4B9FC4',
            snow: '#E9F4FA',
            iron: '#3A414A',
            brass: '#C99A48',
            glow: '#00E5FF',
            lantern: '#FF9E2C'
        },
        arctic_cobalt: {
            rock: '#444F62',
            rockDark: '#2E3646',
            ice: '#639DE0',
            iceDeep: '#3A6FA8',
            snow: '#E4EEF8',
            iron: '#343B46',
            brass: '#B8914A',
            glow: '#58B4FF',
            lantern: '#FFB347'
        },
        aurora_frost: {
            rock: '#485263',
            rockDark: '#313847',
            ice: '#7AD4CE',
            iceDeep: '#429B9D',
            snow: '#EAF6F5',
            iron: '#383E4A',
            brass: '#CFA254',
            glow: '#2EFFC3',
            lantern: '#FF8C42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacial_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const rShaftMid = shaftThickness * 0.5;
    const L = strictLayout({
        tileW: 2.0,
        wallH: pillarHeight,
        baseH: 0.24,
        baseD: 0.88,
        lintelH: 0.28,
        lintelD: 0.84,
        pedestalH: 0.26,
        rPedestal: Math.min(0.46, rShaftMid + 0.14),
        rShaftBase: Math.min(0.42, rShaftMid * 1.28),
        rShaftMid: rShaftMid,
        rShaftWaist: rShaftMid * 0.78,
        rShaftTop: Math.min(0.44, rShaftMid * 1.32),
        shaftBotY: 0.22,
        shaftTopY: pillarHeight - 0.24,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matRock = makeMat('mat_cave_rock', 'stone_mineral', {
        color: pal.rock,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matRockDark = makeMat('mat_cave_rock_dark', 'stone_mineral', {
        color: pal.rockDark,
        roughness: 0.85,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matIce = makeMat('mat_glacial_ice', 'primary_surface', {
        color: pal.ice,
        roughness: 0.16,
        metalness: 0.12,
        hdrClearcoat: 0.65,
        hdrClearcoatRoughness: 0.12,
        aoMode: 'cool',
        aoYRange: [0, L.wallH]
    });
    const matIceDeep = makeMat('mat_glacial_ice_deep', 'secondary_trim', {
        color: pal.iceDeep,
        roughness: 0.14,
        metalness: 0.16,
        hdrClearcoat: 0.72,
        hdrClearcoatRoughness: 0.10,
        aoMode: 'cool',
        aoYRange: [0, L.wallH]
    });
    const matSnow = makeMat('mat_frost_snow', 'stone_mineral', {
        color: pal.snow,
        roughness: 0.90,
        metalness: 0.0,
        aoMode: 'cool',
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_mining_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.32,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_mining_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_frost_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
        color: lanternHex,
        roughness: 0.10,
        metalness: 0.05,
        emissive: lanternHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: lanternHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: lanternHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_cave_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B3440';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#92C5DE';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#C99A48';
        ctx.lineWidth = 3;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.save();
        ctx.translate(w * 0.26, h * 0.5);
        ctx.strokeStyle = '#7CCCE8';
        ctx.lineWidth = 5;
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(Math.cos(ang) * -28, Math.sin(ang) * -28);
            ctx.lineTo(Math.cos(ang) * 28, Math.sin(ang) * 28);
            ctx.stroke();
        }
        ctx.restore();
        ctx.fillStyle = '#E9F4FA';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('FROST', w * 0.44, h * 0.38, w * 0.46);
        ctx.fillStyle = '#C99A48';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('SEC-04', w * 0.44, h * 0.68, w * 0.46);
    }, {
        width: 256,
        height: 128,
        roughness: 0.58,
        metalness: 0.18,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacial_cyan;
        const gHex = rHex(applied.accentColor, p.glow);
        const lHex = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_cave_rock) matByName.mat_cave_rock.color.set(p.rock);
        if (matByName.mat_cave_rock_dark) matByName.mat_cave_rock_dark.color.set(p.rockDark);
        if (matByName.mat_glacial_ice) matByName.mat_glacial_ice.color.set(p.ice);
        if (matByName.mat_glacial_ice_deep) matByName.mat_glacial_ice_deep.color.set(p.iceDeep);
        if (matByName.mat_frost_snow) matByName.mat_frost_snow.color.set(p.snow);
        if (matByName.mat_mining_iron) matByName.mat_mining_iron.color.set(p.iron);
        if (matByName.mat_mining_brass) matByName.mat_mining_brass.color.set(p.brass);
        if (matByName.mat_frost_glow) {
            matByName.mat_frost_glow.color.set(gHex);
            setDayEmissive(matByName.mat_frost_glow, gHex, 0.28);
            setNightEmissive(matByName.mat_frost_glow, gHex, 1.45);
        }
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(lHex);
            setDayEmissive(matByName.mat_lantern_core, lHex, 0.35);
            setNightEmissive(matByName.mat_lantern_core, lHex, 1.65);
        }
    });

    // 1. Primary 2.000m Grid-Locked Floor Plinth & Ceiling Lintel (Flat X Mating Faces)
    const plinthGeo = makeRoundedBox(L.tileW, L.baseH, L.baseD, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const floorPlinth = markNamedPart(makeMesh('pillar_floor_plinth', plinthGeo, matRockDark));
    floorPlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(floorPlinth);
    plinthGeo.dispose();

    const lintelGeo = makeRoundedBox(L.tileW, L.lintelH, L.lintelD, 0.016, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const ceilingLintel = markNamedPart(makeMesh('pillar_ceiling_lintel', lintelGeo, matRock));
    ceilingLintel.position.set(0, L.wallH - L.lintelH * 0.5, 0);
    animGroup.add(ceilingLintel);
    lintelGeo.dispose();

    // 2. Stepped Octagonal Stone Pedestal & Hero Faceted Glacial Ice Column
    const pedProfile = [
        [0, 0],
        [L.rPedestal + 0.05, 0],
        [L.rPedestal + 0.03, L.pedestalH * 0.55],
        [L.rPedestal - 0.03, L.pedestalH],
        [0, L.pedestalH]
    ];
    const pedGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pedProfile, 8)), 0.16, 0.30);
    const pedestal = markNamedPart(makeMesh('pillar_pedestal_tier', pedGeo, matRock));
    pedestal.position.set(0, L.baseH - 0.02, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const shaftSpan = L.shaftTopY - L.shaftBotY;
    const shaftProfile = [
        [0, 0],
        [L.rShaftBase, 0],
        [L.rShaftBase * 0.94, shaftSpan * 0.12],
        [L.rShaftMid * 0.92, shaftSpan * 0.30],
        [L.rShaftWaist, shaftSpan * 0.48],
        [L.rShaftMid * 0.96, shaftSpan * 0.68],
        [L.rShaftTop * 0.92, shaftSpan * 0.86],
        [L.rShaftTop, shaftSpan],
        [0, shaftSpan]
    ];
    const shaftGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(shaftProfile, 10)), 0.24, 0.24);
    const iceShaft = markNamedPart(makeMesh('pillar_ice_shaft', shaftGeo, matIce));
    iceShaft.position.set(0, L.shaftBotY, 0);
    animGroup.add(iceShaft);
    shaftGeo.dispose();

    const collarProfile = [
        [0, 0],
        [L.rShaftBase * 1.06, 0],
        [L.rShaftBase * 1.12, 0.08],
        [L.rShaftBase * 0.98, 0.18],
        [0, 0.18]
    ];
    const baseCollarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(collarProfile, 8)), 0.18, 0.28);
    const baseCollar = markNamedPart(makeMesh('pillar_base_collar', baseCollarGeo, matIceDeep));
    baseCollar.position.set(0, L.baseH + L.pedestalH - 0.05, 0);
    animGroup.add(baseCollar);
    baseCollarGeo.dispose();

    const capProfile = [
        [0, 0],
        [L.rShaftTop * 0.96, 0],
        [L.rShaftTop * 1.16, 0.14],
        [L.rShaftTop * 1.12, 0.24],
        [0, 0.24]
    ];
    const capCollarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(capProfile, 8)), 0.20, 0.26);
    const capCollar = markNamedPart(makeMesh('pillar_capital_collar', capCollarGeo, matIceDeep));
    capCollar.position.set(0, L.wallH - L.lintelH - 0.21, 0);
    animGroup.add(capCollar);
    capCollarGeo.dispose();

    // 3. Vaulted Ice Arch Haunches Bridging Pillar Capital to 2.0m Ceiling Lintel (Strictly Inside |x| <= 0.96m)
    const haunchStartX = L.rShaftTop * 0.72;
    const haunchEndX = 0.95;
    const haunchH = 0.62;
    const haunchPts = [
        [0, 0],
        [haunchEndX - haunchStartX, 0],
        [haunchEndX - haunchStartX, -0.14],
        [(haunchEndX - haunchStartX) * 0.58, -0.26],
        [(haunchEndX - haunchStartX) * 0.24, -0.46],
        [0, -haunchH]
    ];
    const haunchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(haunchPts, L.lintelD - 0.16, 0.018, { axis: 'z', cornerRadius: 0.02, bevelSegments: 2 }), 0.18, 0.28);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const haunch = markNamedPart(makeMesh(`pillar_arch_haunch_${tag}`, haunchGeo, matIceDeep));
        haunch.position.set(sgn * haunchStartX, L.wallH - L.lintelH + 0.02, 0);
        if (sgn < 0) haunch.rotation.y = Math.PI;
        animGroup.add(haunch);
    }
    haunchGeo.dispose();

    // 4. Rear Structural Frost-Stone Buttress (Back-3/4 Detail) & Top-Down Snow Ridges
    const buttressPts = [
        [0, 0],
        [0.24, 0],
        [0.14, L.wallH * 0.42],
        [0, L.wallH * 0.56]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.26, 0.014, { axis: 'x', cornerRadius: 0.018 }), 0.15, 0.30);
    const rearButtress = markNamedPart(makeMesh('pillar_rear_buttress', buttressGeo, matRock));
    rearButtress.position.set(0, L.baseH - 0.02, -L.rShaftMid * 0.76);
    rearButtress.rotation.y = Math.PI;
    animGroup.add(rearButtress);
    buttressGeo.dispose();

    for (const [idx, sx, sz, scX, scZ] of [[1, -0.52, 0.14, 0.28, 0.24], [2, 0.56, -0.10, 0.26, 0.22]]) {
        const tag = idx === 1 ? 'r' : 'l';
        const driftGeo = makeSmoothBlob(0.18, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.2, scaleX: scX / 0.18, scaleY: 0.48, scaleZ: scZ / 0.18, seed: 31 + idx * 7 });
        const drift = makeMesh(`pillar_snow_drift_${tag}`, driftGeo, matSnow);
        drift.position.set(sx, L.baseH + 0.02, sz);
        animGroup.add(drift);
        driftGeo.dispose();
    }

    for (const [idx, rx, rz, rw] of [[1, -0.44, 0.08, 0.72], [2, 0.46, -0.06, 0.68]]) {
        const ridgeGeo = makeSmoothBlob(0.14, { wSeg: 10, hSeg: 6, amp: 0.12, freq: 2.0, scaleX: rw / 0.28, scaleY: 0.45, scaleZ: 1.45, seed: 55 + idx * 11 });
        const ridge = makeMesh(`lintel_ice_ridge_${idx}`, ridgeGeo, matSnow);
        ridge.position.set(rx, L.wallH - 0.01, rz);
        animGroup.add(ridge);
        ridgeGeo.dispose();
    }

    // 5. Embedded Bioluminescent Frost Veins (Localized <= 10% Accent Area)
    const veinGeo = makeFaceted(makeRoundedBox(0.052, shaftSpan * 0.38, 0.058, 0.008, 1, 2.2));
    const veinAngles = [0.58, -0.62, Math.PI + 0.18];
    for (let i = 0; i < veinAngles.length; i++) {
        const ang = veinAngles[i];
        const rVein = L.rShaftWaist + 0.012;
        const vein = makeMesh(`pillar_glow_vein_${i + 1}`, veinGeo, matGlow, false);
        vein.position.set(Math.sin(ang) * rVein, L.shaftBotY + shaftSpan * (0.46 + (i === 1 ? 0.05 : -0.03)), Math.cos(ang) * rVein);
        vein.rotation.y = ang;
        vein.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.08;
        animGroup.add(vein);
    }
    veinGeo.dispose();

    // 6. Protruding Floor Plinth Frost-Stone Blocks (Anti-Tiling Relief, Strictly |x| <= 0.84m)
    const rockSpecs = [
        [-0.74, L.baseH * 0.48, L.baseD * 0.46, 0.24, 0.16, 0.14],
        [0.72, L.baseH * 0.52, L.baseD * 0.45, 0.26, 0.18, 0.13],
        [-0.68, L.baseH * 0.50, -L.baseD * 0.45, 0.22, 0.16, 0.14],
        [0.74, L.baseH * 0.46, -L.baseD * 0.46, 0.24, 0.15, 0.13]
    ];
    for (let i = 0; i < rockSpecs.length; i++) {
        const [bx, by, bz, bw, bh, bd] = rockSpecs[i];
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(bw, bh, bd, 0.018, 1, 2.2)), 0.14, 0.30);
        const rMesh = makeMesh(`plinth_rock_${i + 1}`, rGeo, i % 2 === 0 ? matRock : matRockDark);
        rMesh.position.set(bx, by, bz);
        rMesh.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.06);
        animGroup.add(rMesh);
        rGeo.dispose();
    }

    // 7. Front Cavern Expedition Marker Plaque + Surface Decal
    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.17, 0.048, 0.010, 1, 2.6), 0.16, 0.28);
    const plaqueFrame = markNamedPart(makeMesh('pillar_marker_frame', plaqueFrameGeo, matIron));
    plaqueFrame.position.set(0, L.baseH * 0.52, L.baseD * 0.5 + 0.012);
    animGroup.add(plaqueFrame);
    plaqueFrameGeo.dispose();
    mountSurfaceDecal('pillar_marker_decal', plaqueFrame, matPlaqueDecal, [0.27, 0.13], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 8. Structure Knob A: Asymmetric Glacial Crystal Spires & Hanging Ceiling Icicles
    if (hasCrystalCluster) {
        const spireConfigs = [
            { x: -L.rPedestal * 0.88, y: L.baseH + 0.02, z: 0.22, r: 0.095, h: 0.68, rx: 0.24, rz: 0.32, glow: true },
            { x: -L.rPedestal * 0.66, y: L.baseH + 0.04, z: 0.34, r: 0.068, h: 0.44, rx: 0.38, rz: 0.16, glow: false },
            { x: L.rPedestal * 0.82, y: L.baseH + 0.02, z: -0.24, r: 0.088, h: 0.58, rx: -0.26, rz: -0.30, glow: true },
            { x: L.rShaftMid * 0.78, y: L.wallH * 0.56, z: 0.14, r: 0.064, h: 0.46, rx: 0.18, rz: -0.52, glow: false }
        ];
        for (let i = 0; i < spireConfigs.length; i++) {
            const c = spireConfigs[i];
            const spProfile = [
                [0, 0],
                [c.r, 0],
                [c.r * 0.88, c.h * 0.72],
                [0, c.h]
            ];
            const spGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(spProfile, 6)), 0.26, 0.22);
            const spire = markNamedPart(makeMesh(`crystal_spire_${i + 1}`, spGeo, i % 2 === 0 ? matIce : matIceDeep));
            spire.position.set(c.x, c.y, c.z);
            spire.rotation.set(c.rx, i * 0.7, c.rz);
            animGroup.add(spire);
            spGeo.dispose();

            if (c.glow) {
                const tipProfile = [
                    [0, c.h * 0.68],
                    [c.r * 0.92, c.h * 0.72],
                    [0, c.h + 0.015]
                ];
                const tipGeo = makeFaceted(makeLatheProfile(tipProfile, 6));
                const tip = makeMesh(`crystal_tip_glow_${i + 1}`, tipGeo, matGlow, false);
                tip.position.set(c.x, c.y, c.z);
                tip.rotation.set(c.rx, i * 0.7, c.rz);
                animGroup.add(tip);
                tipGeo.dispose();
            }
        }

        const icicleSpecs = [
            [-0.78, 0.24, 0.052, 0.46],
            [-0.56, -0.22, 0.044, 0.34],
            [0.74, 0.20, 0.056, 0.52],
            [0.62, -0.24, 0.042, 0.38]
        ];
        for (let i = 0; i < icicleSpecs.length; i++) {
            const [ix, iz, rIcicle, hIcicle] = icicleSpecs[i];
            const icProfile = [
                [0, -hIcicle],
                [rIcicle * 0.62, -hIcicle * 0.36],
                [rIcicle, 0],
                [0, 0]
            ];
            const icGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(icProfile, 6)), 0.22, 0.24);
            const icicle = makeMesh(`ceiling_icicle_${i + 1}`, icGeo, matIce);
            icicle.position.set(ix, L.wallH - L.lintelH + 0.025, iz);
            animGroup.add(icicle);
            icGeo.dispose();
        }
    }

    // 9. Structure Knob B: Forged Iron Mining Braces, Bolts, Tension Struts & Hanging Frost-Lantern
    if (hasMiningBrace) {
        const lowerBandY = L.shaftBotY + shaftSpan * 0.28;
        const upperBandY = L.shaftBotY + shaftSpan * 0.70;
        const bandConfigs = [
            { name: 'brace_collar_lower', y: lowerBandY, r: L.rShaftMid * 0.98 + 0.025 },
            { name: 'brace_collar_upper', y: upperBandY, r: L.rShaftMid * 1.02 + 0.025 }
        ];
        const boltGeo = makeFaceted(makeRoundedBox(0.044, 0.044, 0.044, 0.008, 1, 2.4));
        let boltIdx = 1;
        for (const bc of bandConfigs) {
            const bandProfile = [
                [0, -0.055],
                [bc.r, -0.055],
                [bc.r + 0.016, 0],
                [bc.r, 0.055],
                [0, 0.055]
            ];
            const bandGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(bandProfile, 8)), 0.20, 0.26);
            const band = markNamedPart(makeMesh(bc.name, bandGeo, matIron));
            band.position.set(0, bc.y, 0);
            animGroup.add(band);
            bandGeo.dispose();

            for (let k = 0; k < 4; k++) {
                const ang = (k * Math.PI) * 0.5 + Math.PI * 0.25;
                const bolt = makeMesh(`brace_bolt_${boltIdx++}`, boltGeo, matBrass);
                bolt.position.set(Math.sin(ang) * (bc.r + 0.014), bc.y, Math.cos(ang) * (bc.r + 0.014));
                bolt.rotation.y = ang;
                animGroup.add(bolt);
            }
        }
        boltGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `brace_strut_${tag}`,
                [sgn * (L.rShaftMid * 0.86), lowerBandY - 0.02, 0.04],
                [sgn * 0.72, L.baseH - 0.01, 0.14],
                [0.026, 0.032],
                matIron,
                { embed: 0.024, radialSeg: 8, parent: animGroup }
            );
        }

        // Asymmetric Cantilevered Cavern Lantern (Front-Right Shoulder)
        const armY = upperBandY;
        const armX = -L.rShaftMid * 0.74;
        const armZ = L.rShaftMid * 0.74;
        const lanternX = armX - 0.18;
        const lanternZ = armZ + 0.22;
        makeStrutBetween(
            'lantern_arm',
            [armX, armY, armZ],
            [lanternX, armY + 0.06, lanternZ],
            [0.022, 0.018],
            matIron,
            { embed: 0.025, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            'lantern_arm_brace',
            [armX, armY - 0.16, armZ],
            [(armX + lanternX) * 0.52, armY + 0.02, (armZ + lanternZ) * 0.52],
            [0.016, 0.014],
            matIron,
            { embed: 0.02, radialSeg: 6, parent: animGroup }
        );

        const capGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.095, 0], [0.062, 0.07], [0.022, 0.11], [0, 0.11]
        ], 6)), 0.22, 0.26);
        const lanternCap = markNamedPart(makeMesh('lantern_cap', capGeo, matBrass));
        lanternCap.position.set(lanternX, armY - 0.06, lanternZ);
        animGroup.add(lanternCap);
        capGeo.dispose();

        const coreGeo = makeFaceted(makeLatheProfile([
            [0, -0.15], [0.056, -0.14], [0.066, -0.07], [0.056, 0], [0, 0]
        ], 6));
        const lanternCore = markNamedPart(makeMesh('lantern_core', coreGeo, matLanternCore, false));
        lanternCore.position.set(lanternX, armY - 0.05, lanternZ);
        animGroup.add(lanternCore);
        coreGeo.dispose();

        const footGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.05], [0.076, -0.04], [0.088, 0], [0, 0]
        ], 6)), 0.18, 0.28);
        const lanternHousing = markNamedPart(makeMesh('lantern_housing', footGeo, matIron));
        lanternHousing.position.set(lanternX, armY - 0.20, lanternZ);
        animGroup.add(lanternHousing);
        footGeo.dispose();

        // Rear Climbing Piton & Anchor Ring (Back-3/4 Detail)
        const pitonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.16, 0.044, 0.010, 1, 2.5), 0.16, 0.28);
        const rearPiton = makeMesh('rear_piton_plate', pitonGeo, matIron);
        rearPiton.position.set(0, upperBandY, -(L.rShaftMid * 1.02 + 0.03));
        animGroup.add(rearPiton);
        pitonGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.052, 0.012, 6, 12);
        const rearRing = makeMesh('rear_anchor_ring', ringGeo, matBrass);
        rearRing.position.set(0, upperBandY - 0.04, -(L.rShaftMid * 1.02 + 0.055));
        animGroup.add(rearRing);
        ringGeo.dispose();
    }

    // 10. Strongly-Bound Modular Sockets & Multi-Part Architecture Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.wallH * 0.52, L.rShaftMid + 0.03], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_floor_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.baseH * 0.5, 0],
        halfExtents: [L.tileW * 0.5, L.baseH * 0.5, L.baseD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pillar_shaft',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.wallH * 0.5, 0],
        radius: L.rShaftMid + 0.04,
        height: Math.max(0.4, L.wallH - L.baseH - L.lintelH),
        axis: 'y',
        layer: 'architecture'
    });
    addCollider({
        name: 'col_ceiling_lintel',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH - L.lintelH * 0.5, 0],
        halfExtents: [L.tileW * 0.5, L.lintelH * 0.5, L.lintelD * 0.5],
        layer: 'architecture'
    });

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