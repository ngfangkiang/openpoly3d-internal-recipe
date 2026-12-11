// Asset: glacier_ice_crevasse | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'glacier_ice_crevasse',
    name: 'Glacier Ice Crevasse',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_hazard', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['glacier', 'ice', 'crevasse', 'arctic', 'tundra', 'chasm', 'terrain', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacial_cyan', options: ['glacial_cyan', 'aurora_violet', 'deep_fjord'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crevasseWidth: { type: 'number', group: 'proportion', default: 0.78, min: 0.52, max: 1.15, step: 0.07 },
        ridgeHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.6, max: 2.9, step: 0.1 },
        hasBridgeAndGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacial Cyan Chasm', values: { colorway: 'glacial_cyan', accentColor: '', crevasseWidth: 0.78, ridgeHeight: 2.2, hasBridgeAndGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Narrow Frost Split', values: { colorway: 'deep_fjord', accentColor: '', crevasseWidth: 0.52, ridgeHeight: 1.6, hasBridgeAndGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Expedition Gorge', values: { colorway: 'glacial_cyan', accentColor: '', crevasseWidth: 1.15, ridgeHeight: 2.9, hasBridgeAndGear: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Aurora Abyss Glow', values: { colorway: 'aurora_violet', accentColor: '#00E5FF', crevasseWidth: 0.86, ridgeHeight: 2.3, hasBridgeAndGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Fjord Rift', values: { colorway: 'deep_fjord', accentColor: '#6EE7FF', crevasseWidth: 1.08, ridgeHeight: 2.5, hasBridgeAndGear: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arctic_ice_arch', 'expedition_snow_tent', 'frozen_pine_cluster', 'aurora_ice_monolith'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeImplicitBlob, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacial_cyan', 'aurora_violet', 'deep_fjord'], 'glacial_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crevasseWidth = clamp(options.crevasseWidth, 0.52, 1.15, 0.78);
    const ridgeHeight = clamp(options.ridgeHeight, 1.6, 2.9, 2.2);
    const hasBridgeAndGear = options.hasBridgeAndGear !== undefined ? Boolean(options.hasBridgeAndGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, crevasseWidth, ridgeHeight, hasBridgeAndGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacial_cyan: {
            snow: '#EEF5FB', glacier: '#7CCCEB', deepIce: '#1D4D6B', crystal: '#A6ECFF',
            bedrock: '#4D5866', flag: '#C93B4B', glow: '#00E5FF'
        },
        aurora_violet: {
            snow: '#EAEFF8', glacier: '#8AA8E6', deepIce: '#25355C', crystal: '#B8C4FF',
            bedrock: '#444A5C', flag: '#D94B72', glow: '#5CF2FF'
        },
        deep_fjord: {
            snow: '#E5EEF5', glacier: '#5CA9C9', deepIce: '#16384F', crystal: '#8CDCF2',
            bedrock: '#3F4954', flag: '#D47A34', glow: '#38D6FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacial_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfGap = crevasseWidth * 0.5 * S;
    const wallSpanL = 1.48 * S;
    const wallSpanR = 1.32 * S;
    const plinthW = (halfGap * 2) + wallSpanL + wallSpanR + 0.56 * S;
    const plinthD = 3.85 * S;
    const plinthH = 0.28 * S;
    const leftH = ridgeHeight * S;
    const rightH = ridgeHeight * 0.84 * S;
    const bridgeY = plinthH + Math.min(leftH, rightH) * 0.72;
    const bridgeZ = 0.28 * S;

    const L = strictLayout({
        S, halfGap, wallSpanL, wallSpanR, plinthW, plinthD, plinthH,
        wallDepth: 3.15 * S,
        leftH, rightH,
        leftCenterX: halfGap + wallSpanL * 0.5,
        rightCenterX: -(halfGap + wallSpanR * 0.5),
        bridgeY, bridgeZ,
        bridgeSpan: (halfGap * 2) + 0.56 * S,
        hasBridgeAndGear: hasBridgeAndGear ? 1 : 0
    });

    const matSnow = makeMat('mat_ice_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.86, metalness: 0.02, aoMode: 'cool'
    });
    const matBedrock = makeMat('mat_ice_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matGlacier = makeMat('mat_ice_glacier', 'secondary_trim', {
        color: pal.glacier, roughness: 0.26, metalness: 0.08, aoMode: 'cool',
        clearcoat: 0.32, clearcoatRoughness: 0.18
    });
    const matDeepIce = makeMat('mat_ice_deep', 'stone_mineral', {
        color: pal.deepIce, roughness: 0.36, metalness: 0.06, aoMode: 'cool'
    });
    const matCrystal = makeMat('mat_ice_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.82, depthWrite: false
    });
    const matTimber = makeMat('mat_ice_timber', 'wood_natural', {
        color: '#8C5E38', roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matRope = makeMat('mat_ice_rope', 'cloth_accent', {
        color: '#D6B47C', roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFlag = makeMat('mat_ice_flag', 'cloth_accent', {
        color: pal.flag, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_ice_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_ice_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_ice_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacial_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ice_snow) matByName.mat_ice_snow.color.set(p.snow);
        if (matByName.mat_ice_glacier) matByName.mat_ice_glacier.color.set(p.glacier);
        if (matByName.mat_ice_deep) matByName.mat_ice_deep.color.set(p.deepIce);
        if (matByName.mat_ice_crystal) matByName.mat_ice_crystal.color.set(p.crystal);
        if (matByName.mat_ice_bedrock) matByName.mat_ice_bedrock.color.set(p.bedrock);
        if (matByName.mat_ice_flag) matByName.mat_ice_flag.color.set(p.flag);
        if (matByName.mat_ice_glow) {
            matByName.mat_ice_glow.color.set(g);
            setDayEmissive(matByName.mat_ice_glow, g, 0.28);
            setNightEmissive(matByName.mat_ice_glow, g, 1.55);
        }
    });

    // 1. Base Arctic Plinth & Deep Crevasse Trough
    const plinth = markNamedPart(makeMesh(
        'crevasse_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4),
        matBedrock
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const abyssFloor = markNamedPart(makeMesh(
        'crevasse_abyss_floor',
        makeRoundedBox(L.halfGap * 2 + 0.26 * S, 0.08 * S, L.plinthD - 0.28 * S, 0.025 * S, 2, 2.5),
        matDeepIce
    ));
    abyssFloor.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(abyssFloor);

    // 2. Primary Sculpted Left (+X) & Right (-X) Glacier Cliff Walls
    const wallBaseY = L.plinthH - 0.04 * S;
    const leftPts = [
        [L.halfGap + 0.02 * S, 0],
        [L.halfGap + L.wallSpanL, 0],
        [L.halfGap + L.wallSpanL * 0.94, L.leftH * 0.42],
        [L.halfGap + L.wallSpanL * 0.72, L.leftH * 0.88],
        [L.halfGap + L.wallSpanL * 0.34, L.leftH],
        [L.halfGap - 0.08 * S, L.leftH * 0.92],
        [L.halfGap + 0.06 * S, L.leftH * 0.62],
        [L.halfGap - 0.04 * S, L.leftH * 0.30]
    ];
    const wallLGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeBeveledExtrude(leftPts, L.wallDepth, 0.07 * S, { axis: 'z', cornerRadius: 0.06 * S, bevelSegments: 2 })
    ));
    const wallL = markNamedPart(makeMesh('glacier_wall_l', wallLGeo, matGlacier));
    wallL.position.set(0, wallBaseY, 0);
    animGroup.add(wallL);

    const rightPts = [
        [-(L.halfGap + L.wallSpanR), 0],
        [-(L.halfGap + 0.02 * S), 0],
        [-(L.halfGap - 0.04 * S), L.rightH * 0.34],
        [-(L.halfGap + 0.05 * S), L.rightH * 0.66],
        [-(L.halfGap - 0.07 * S), L.rightH * 0.94],
        [-(L.halfGap + L.wallSpanR * 0.38), L.rightH],
        [-(L.halfGap + L.wallSpanR * 0.78), L.rightH * 0.82],
        [-(L.halfGap + L.wallSpanR * 0.95), L.rightH * 0.38]
    ];
    const wallRGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeBeveledExtrude(rightPts, L.wallDepth * 0.96, 0.07 * S, { axis: 'z', cornerRadius: 0.06 * S, bevelSegments: 2 })
    ));
    const wallR = markNamedPart(makeMesh('glacier_wall_r', wallRGeo, matGlacier));
    wallR.position.set(0, wallBaseY, -0.06 * S);
    animGroup.add(wallR);

    // Secondary Layered Glacier Buttresses (Front & Back-3/4 silhouette relief)
    const buttressSpecs = [
        ['glacier_buttress_lf', L.halfGap + L.wallSpanL * 0.56, L.leftH * 0.58, L.wallDepth * 0.44, 0.78 * S, L.leftH * 0.64, 0.68 * S, 0.12],
        ['glacier_buttress_lb', L.halfGap + L.wallSpanL * 0.52, L.leftH * 0.66, -L.wallDepth * 0.45, 0.86 * S, L.leftH * 0.72, 0.74 * S, -0.14],
        ['glacier_buttress_rf', -(L.halfGap + L.wallSpanR * 0.54), L.rightH * 0.54, L.wallDepth * 0.42, 0.74 * S, L.rightH * 0.60, 0.66 * S, -0.10],
        ['glacier_buttress_rb', -(L.halfGap + L.wallSpanR * 0.50), L.rightH * 0.62, -L.wallDepth * 0.44, 0.82 * S, L.rightH * 0.68, 0.72 * S, 0.16]
    ];
    for (const [bName, bx, by, bz, bw, bh, bd, rotY] of buttressSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(bw, bh, bd, 0.08 * S, 2, 2.35, 0.78)));
        const bMesh = makeMesh(bName, bGeo, matGlacier);
        bMesh.position.set(bx, wallBaseY + by * 0.5, bz);
        bMesh.rotation.y = rotY;
        animGroup.add(bMesh);
    }

    // 3. Plump Vinyl Snow Caps & Overhanging Cornice Drifts (Top-Down & 4-View Polish)
    const snowCapDefs = [
        ['snow_cap_l_front', L.halfGap + L.wallSpanL * 0.42, wallBaseY + L.leftH - 0.04 * S, 0.72 * S, 0.56 * S, 1.15, 0.42, 1.55, 11],
        ['snow_cap_l_back', L.halfGap + L.wallSpanL * 0.46, wallBaseY + L.leftH - 0.08 * S, -0.68 * S, 0.58 * S, 1.22, 0.45, 1.62, 23],
        ['snow_cap_r_front', -(L.halfGap + L.wallSpanR * 0.42), wallBaseY + L.rightH - 0.04 * S, 0.64 * S, 0.52 * S, 1.12, 0.40, 1.48, 37],
        ['snow_cap_r_back', -(L.halfGap + L.wallSpanR * 0.44), wallBaseY + L.rightH - 0.06 * S, -0.66 * S, 0.54 * S, 1.18, 0.44, 1.56, 51],
        ['snow_ledge_outer_l', L.halfGap + L.wallSpanL * 0.84, wallBaseY + 0.16 * S, 0.15 * S, 0.36 * S, 0.95, 0.46, 2.4, 67],
        ['snow_ledge_outer_r', -(L.halfGap + L.wallSpanR * 0.84), wallBaseY + 0.16 * S, -0.10 * S, 0.34 * S, 0.92, 0.44, 2.2, 79]
    ];
    for (const [sName, sx, sy, sz, rBlob, scX, scY, scZ, sSeed] of snowCapDefs) {
        const sGeo = makeSmoothBlob(rBlob, { wSeg: 12, hSeg: 9, amp: 0.11, freq: 2.2, scaleX: scX, scaleY: scY, scaleZ: scZ, seed: sSeed });
        const sMesh = makeMesh(sName, sGeo, matSnow);
        sMesh.position.set(sx, sy, sz);
        animGroup.add(sMesh);
    }

    // 4. Wedged Rear Ice Chockstone & Sculpted Glacial Serac (makeImplicitBlob + makeFaceted)
    const chockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0, 0], r: L.halfGap * 0.92 + 0.16 * S },
        { op: 'add', pos: [L.halfGap * 0.65, 0.14 * S, 0.08 * S], r: 0.34 * S },
        { op: 'add', pos: [-L.halfGap * 0.62, -0.10 * S, -0.06 * S], r: 0.32 * S },
        { op: 'sub', pos: [0, -0.28 * S, 0.18 * S], r: 0.22 * S }
    ], { resolution: 16, blend: 0.18, noiseAmp: 0.03, noiseFreq: 3.1, seed: 109 })));
    const chockstone = markNamedPart(makeMesh('ice_wedged_chockstone', chockGeo, matDeepIce));
    chockstone.position.set(0, wallBaseY + L.rightH * 0.48, -0.82 * S);
    chockstone.rotation.set(0.14, 0.22, -0.18);
    animGroup.add(chockstone);

    const seracGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.22 * S, 0], r: 0.32 * S },
        { op: 'add', pos: [0.12 * S, 0.56 * S, -0.06 * S], r: 0.22 * S },
        { op: 'add', pos: [-0.08 * S, 0.82 * S, 0.04 * S], r: 0.13 * S }
    ], { resolution: 16, blend: 0.14, noiseAmp: 0.025, noiseFreq: 3.4, seed: 211 })));
    const seracSpire = markNamedPart(makeMesh('glacier_serac_spire', seracGeo, matCrystal, false));
    seracSpire.position.set(L.halfGap + L.wallSpanL * 0.58, wallBaseY + L.leftH - 0.14 * S, -0.96 * S);
    seracSpire.rotation.set(-0.08, 0.35, -0.12);
    animGroup.add(seracSpire);

    // 5. Serrated Hanging Icicles along Inner Chasm Cornices (Watertight makeLatheProfile)
    const icicleGeo = makeLatheProfile([
        [0, 0],
        [0.012 * S, 0.06 * S],
        [0.034 * S, 0.24 * S],
        [0.056 * S, 0.42 * S],
        [0.072 * S, 0.52 * S],
        [0, 0.54 * S]
    ], 7, null, 28);
    const icicleSlots = [
        [1, L.halfGap - 0.02 * S, wallBaseY + L.leftH * 0.82, 0.92 * S, 1.05],
        [2, L.halfGap - 0.01 * S, wallBaseY + L.leftH * 0.84, -0.18 * S, 0.88],
        [3, L.halfGap - 0.03 * S, wallBaseY + L.leftH * 0.80, -1.04 * S, 1.15],
        [4, -(L.halfGap - 0.02 * S), wallBaseY + L.rightH * 0.84, 0.86 * S, 0.94],
        [5, -(L.halfGap - 0.01 * S), wallBaseY + L.rightH * 0.82, -0.34 * S, 1.10],
        [6, -(L.halfGap - 0.02 * S), wallBaseY + L.rightH * 0.85, -1.12 * S, 0.82]
    ];
    for (const [idx, ix, iy, iz, iScale] of icicleSlots) {
        const ic = makeMesh(`crevasse_icicle_${idx}`, icicleGeo, matCrystal, false);
        ic.position.set(ix, iy - 0.46 * S * iScale, iz);
        ic.scale.set(iScale, iScale, iScale);
        ic.rotation.set((rand() - 0.5) * 0.06, rand() * Math.PI, (rand() - 0.5) * 0.06);
        animGroup.add(ic);
    }
    icicleGeo.dispose();

    // 6. Abyssal Glowing Crystal Vein (Localized <= 10% Night Emissive Focal Core)
    const crystalSpireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.14 * S, 0.04 * S],
        [0.16 * S, 0.34 * S],
        [0.08 * S, 0.62 * S],
        [0, 0.78 * S]
    ], 6, null, 18)));
    const crystalDefs = [
        ['abyss_core_vein_main', 0.04 * S, 0.10 * S, 1.05, 0.08, 0.14, true],
        ['abyss_core_vein_fwd', -0.10 * S, 0.76 * S, 0.76, 0.18, -0.16, true],
        ['abyss_crystal_shard_1', 0.12 * S, -0.32 * S, 0.86, -0.14, 0.22, false],
        ['abyss_crystal_shard_2', -0.14 * S, -1.16 * S, 0.72, 0.12, -0.20, false]
    ];
    for (const [cName, cx, cz, cSc, rx, rz, isCore] of crystalDefs) {
        const cMesh = makeMesh(cName, crystalSpireGeo, isCore ? matGlow : matCrystal, false);
        cMesh.position.set(cx, L.plinthH + 0.02 * S, cz);
        cMesh.scale.set(cSc, cSc, cSc);
        cMesh.rotation.set(rx, rand() * Math.PI, rz);
        animGroup.add(cMesh);
    }
    crystalSpireGeo.dispose();

    // 7. Clamped Outer Permafrost Boulders (Strictly Inside Plinth Footprint)
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeSmoothBlob(0.24 * S, { wSeg: 9, hSeg: 7, amp: 0.18, freq: 2.8, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: 313 })
    ));
    const maxRockX = L.plinthW * 0.5 - 0.30 * S;
    const maxRockZ = L.plinthD * 0.5 - 0.30 * S;
    const rockSlots = [
        [1, Math.min(maxRockX, L.halfGap + L.wallSpanL * 0.92), Math.min(maxRockZ, 1.48 * S), 1.05],
        [2, Math.max(-maxRockX, -(L.halfGap + L.wallSpanR * 0.90)), Math.min(maxRockZ, 1.36 * S), 0.92],
        [3, Math.min(maxRockX, L.halfGap + L.wallSpanL * 0.88), Math.max(-maxRockZ, -1.42 * S), 1.12],
        [4, Math.max(-maxRockX, -(L.halfGap + L.wallSpanR * 0.86)), Math.max(-maxRockZ, -1.38 * S), 0.86]
    ];
    for (const [rIdx, rx, rz, rSc] of rockSlots) {
        const rk = makeMesh(`permafrost_boulder_${rIdx}`, rockGeo, matBedrock);
        rk.position.set(rx, L.plinthH + 0.11 * S * rSc, rz);
        rk.scale.set(rSc, rSc, rSc);
        rk.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI, (rand() - 0.5) * 0.18);
        animGroup.add(rk);
    }
    rockGeo.dispose();

    // 8. 512px Arctic Survey Brass Plaque Mounted on Front Plinth Face
    const surveyPlaqueMat = makeCanvasDecal('mat_arctic_survey_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B3440';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = '#7CCCEB';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(40, 40, w - 80, h - 80);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SECTOR 7G', w * 0.5, h * 0.36, w - 120);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.fillText('GLACIER RIFT', w * 0.5, h * 0.66, w - 120);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.35 });
    mountSurfaceDecal('crevasse_survey_plaque', plinth, surveyPlaqueMat, [0.58 * S, 0.18 * S], {
        face: '+z', offsetUV: [L.leftCenterX * 0.52, 0], surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 9. Structure Knob: Expedition Timber Bridge, Pitons, Safety Ropes & Asymmetric Ridge Marker
    if (hasBridgeAndGear) {
        const anchorXL = L.halfGap + 0.34 * S;
        const anchorXR = -(L.halfGap + 0.34 * S);
        const beamZOff = 0.24 * S;

        for (const [bIdx, dz] of [[-beamZOff], [beamZOff]].map((arr, i) => [i + 1, arr[0]])) {
            makeStrutBetween(
                `bridge_stringer_${bIdx}`,
                [anchorXR, L.bridgeY - 0.05 * S, L.bridgeZ + dz],
                [anchorXL, L.bridgeY - 0.05 * S, L.bridgeZ + dz],
                0.052 * S, matTimber, { parent: animGroup, embed: 0.08 * S }
            );
        }

        const plankCount = 6;
        const plankW = 0.18 * S;
        const plankH = 0.055 * S;
        const plankD = 0.72 * S;
        const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW, plankH, plankD, 0.014 * S, 2, 2.45));
        for (let i = 0; i < plankCount; i++) {
            const t = (i + 0.5) / plankCount;
            const px = anchorXR + (anchorXL - anchorXR) * t;
            const plank = makeMesh(`bridge_plank_${i + 1}`, plankGeo, matTimber);
            plank.position.set(px, L.bridgeY + 0.02 * S, L.bridgeZ + (rand() - 0.5) * 0.03 * S);
            plank.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.07, (rand() - 0.5) * 0.04);
            animGroup.add(plank);
        }
        plankGeo.dispose();

        // Steel Ice Piton Anchors (Watertight makeLatheProfile)
        const pitonGeo = makeLatheProfile([
            [0, 0],
            [0.018 * S, 0.05 * S],
            [0.036 * S, 0.26 * S],
            [0.068 * S, 0.30 * S],
            [0.068 * S, 0.36 * S],
            [0, 0.38 * S]
        ], 8, null, 24);
        const pitonPosts = [
            ['piton_lf', anchorXL + 0.10 * S, L.bridgeZ + 0.42 * S],
            ['piton_lb', anchorXL + 0.10 * S, L.bridgeZ - 0.42 * S],
            ['piton_rf', anchorXR - 0.10 * S, L.bridgeZ + 0.42 * S],
            ['piton_rb', anchorXR - 0.10 * S, L.bridgeZ - 0.42 * S]
        ];
        for (const [pName, px, pz] of pitonPosts) {
            const piton = makeMesh(pName, pitonGeo, matIron);
            piton.position.set(px, L.bridgeY - 0.04 * S, pz);
            animGroup.add(piton);
        }
        pitonGeo.dispose();

        // Catenary Safety Handrail Ropes
        for (const [rTag, dz] of [['front', 0.42 * S], ['back', -0.42 * S]]) {
            const ropePts = [];
            for (let k = 0; k <= 8; k++) {
                const u = k / 8;
                const rx = (anchorXR - 0.10 * S) + ((anchorXL + 0.10 * S) - (anchorXR - 0.10 * S)) * u;
                const sag = Math.sin(u * Math.PI) * 0.12 * S;
                ropePts.push([rx, L.bridgeY + 0.30 * S - sag, L.bridgeZ + dz]);
            }
            const ropeMesh = makeMesh(
                `bridge_rope_${rTag}`,
                makeTaperedTube(ropePts, 0.018 * S, 12, 6),
                matRope
            );
            animGroup.add(ropeMesh);
        }

        // Hero Asymmetric Expedition Marker Post, Waving Pennant & Hanging Lantern on Left Ridge
        const postX = L.halfGap + L.wallSpanL * 0.44;
        const postBaseY = wallBaseY + L.leftH - 0.10 * S;
        const postZ = 0.68 * S;
        const postTopY = postBaseY + 1.12 * S;

        const markerPost = markNamedPart(makeMesh(
            'expedition_marker_post',
            makeTaperedTube([
                [postX, postBaseY, postZ],
                [postX + 0.03 * S, postBaseY + 0.56 * S, postZ - 0.02 * S],
                [postX + 0.06 * S, postTopY, postZ - 0.04 * S]
            ], [0.055 * S, 0.046 * S, 0.038 * S], 10, 8),
            matTimber
        ));
        animGroup.add(markerPost);

        const pennantGeo = makeSubdividedSheet(0.54 * S, 0.28 * S, 0.022 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.07 * S, pleatAmp: 0.024 * S, pleatCount: 2
        });
        const pennant = markNamedPart(makeMesh('expedition_pennant_flag', pennantGeo, matFlag));
        pennant.position.set(postX + 0.31 * S, postTopY - 0.18 * S, postZ - 0.04 * S);
        animGroup.add(pennant);

        // Hanging Expedition Lantern bridged solidly by iron arm
        const lanX = postX - 0.22 * S;
        const lanY = postTopY - 0.32 * S;
        makeStrutBetween(
            'lantern_bracket_arm',
            [postX + 0.04 * S, postTopY - 0.18 * S, postZ - 0.03 * S],
            [lanX, postTopY - 0.18 * S, postZ - 0.03 * S],
            0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S }
        );
        makeStrutBetween(
            'lantern_hang_link',
            [lanX, postTopY - 0.18 * S, postZ - 0.03 * S],
            [lanX, lanY + 0.09 * S, postZ - 0.03 * S],
            0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S }
        );
        const lanCap = makeMesh('expedition_lantern_cap', makeLatheProfile([
            [0, 0], [0.09 * S, 0.01 * S], [0.06 * S, 0.06 * S], [0, 0.08 * S]
        ], 8), matBrass);
        lanCap.position.set(lanX, lanY + 0.05 * S, postZ - 0.03 * S);
        const lanCore = markNamedPart(makeMesh(
            'expedition_lantern_core',
            makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.025 * S, 2, 2.4),
            matGlow, false
        ));
        lanCore.position.set(lanX, lanY - 0.02 * S, postZ - 0.03 * S);
        const lanBase = makeMesh('expedition_lantern_base', makeRoundedBox(0.14 * S, 0.04 * S, 0.14 * S, 0.012 * S, 1, 2.4), matIron);
        lanBase.position.set(lanX, lanY - 0.10 * S, postZ - 0.03 * S);
        animGroup.add(lanCap, lanCore, lanBase);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.06 * S, L.plinthD * 0.45], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.bridgeY + 0.05 * S, L.bridgeZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.leftCenterX, wallBaseY + L.leftH + 0.16 * S, -0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_crevasse_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(wallL, { name: 'col_glacier_wall_l', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(wallR, { name: 'col_glacier_wall_r', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}