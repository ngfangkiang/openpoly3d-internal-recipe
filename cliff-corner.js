// Asset: cliff_corner | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// 2m x 2m grid-locked stylized vinyl-chibi modular cliff corner with stratified rock tiers, overhanging turf cap, and optional lantern/crystal accents.
export const meta = {
    id: 'cliff_corner',
    name: 'Modular Cliff Corner',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_terrain', 'climbable_ledge', 'night_glow', 'equippable_sockets'],
    sceneTags: ['cliff', 'corner', 'terrain', 'modular', 'rock', 'plateau', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        biome: { type: 'select', group: 'style', default: 'emerald_highland', options: ['emerald_highland', 'red_canyon', 'frost_fjord', 'mossy_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cliffHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.2, max: 2.6, step: 0.2 },
        ledgeOverhang: { type: 'number', group: 'proportion', default: 0.14, min: 0.06, max: 0.22, step: 0.02 },
        hasCornerProps: { type: 'boolean', group: 'structure', default: true },
        rockStrataTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Emerald Highland Corner',
            values: { biome: 'emerald_highland', accentColor: '', cliffHeight: 1.8, ledgeOverhang: 0.14, hasCornerProps: true, rockStrataTiers: 3, nightMode: false }
        },
        compact_min: {
            label: 'Low Canyon Step',
            values: { biome: 'red_canyon', accentColor: '', cliffHeight: 1.2, ledgeOverhang: 0.08, hasCornerProps: false, rockStrataTiers: 2, nightMode: false }
        },
        grand_max: {
            label: 'Towering Fjord Bluff',
            values: { biome: 'frost_fjord', accentColor: '#7CE8FF', cliffHeight: 2.6, ledgeOverhang: 0.20, hasCornerProps: true, rockStrataTiers: 4, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Moss Bluff',
            values: { biome: 'mossy_ruin', accentColor: '#FF9E2C', cliffHeight: 2.0, ledgeOverhang: 0.16, hasCornerProps: true, rockStrataTiers: 3, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sheer Bare Crag',
            values: { biome: 'red_canyon', accentColor: '#FF9E2C', cliffHeight: 2.2, ledgeOverhang: 0.06, hasCornerProps: false, rockStrataTiers: 4, nightMode: false }
        }
    },
    relatedAssets: ['cliff_straight_wall', 'cliff_inner_corner', 'cliff_ramp_slope', 'plateau_grass_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeImplicitBlob,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeFoliageAlphaTexture, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const biome = pick(options.biome, ['emerald_highland', 'red_canyon', 'frost_fjord', 'mossy_ruin'], 'emerald_highland');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cliffHeight = clamp(options.cliffHeight, 1.2, 2.6, 1.8);
    const ledgeOverhang = clamp(options.ledgeOverhang, 0.06, 0.22, 0.14);
    const hasCornerProps = options.hasCornerProps !== undefined ? Boolean(options.hasCornerProps) : true;
    const rockStrataTiers = clampInt(options.rockStrataTiers, 2, 4, 3);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ biome, accentColor, cliffHeight, ledgeOverhang, hasCornerProps, rockStrataTiers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway: biome
    });

    const PALETTES = {
        emerald_highland: {
            rockMain: '#7E8691', rockDark: '#5B626E', soil: '#6D523B',
            grass: '#56A846', grassDark: '#3B843B', wood: '#8B5E34',
            stoneTrim: '#98A1AD', glow: '#FF9E2C', crystal: '#00E5FF'
        },
        red_canyon: {
            rockMain: '#B96647', rockDark: '#8C4630', soil: '#9D5B3C',
            grass: '#C99B58', grassDark: '#9A7640', wood: '#7D4F2A',
            stoneTrim: '#D1825C', glow: '#FF9E2C', crystal: '#FFB84D'
        },
        frost_fjord: {
            rockMain: '#6E7C8E', rockDark: '#4D5A6B', soil: '#616E7D',
            grass: '#E8F2F9', grassDark: '#BFD6E8', wood: '#6E5038',
            stoneTrim: '#8FA0B5', glow: '#7CE8FF', crystal: '#5CE1FF'
        },
        mossy_ruin: {
            rockMain: '#6E7872', rockDark: '#4F5954', soil: '#584B39',
            grass: '#488F4B', grassDark: '#2E693B', wood: '#6A4728',
            stoneTrim: '#859188', glow: '#FF9E2C', crystal: '#4EF2A1'
        }
    };
    const pal = PALETTES[biome] || PALETTES.emerald_highland;
    const glowHex = resolveHex(accentColor, pal.glow);
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        tileSize: 2.0,
        halfTile: 1.0,
        baseH: 0.06,
        cliffH: cliffHeight,
        capH: 0.22 + ledgeOverhang * 0.35,
        overhang: ledgeOverhang,
        strataCount: rockStrataTiers,
        coreSpan: 1.72,
        matingEdge: -1.0,
        topSpan: 1.72 + ledgeOverhang * 0.45,
        rockH: cliffHeight - (0.22 + ledgeOverhang * 0.35),
        propOriginX: 0.24,
        propOriginZ: 0.20,
        smoothness: roleProfile.smoothness || 2.38
    });

    const aoRange = [0, L.cliffH];
    const matRockMain = makeMat('mat_cliff_rock_main', 'stone_mineral', {
        color: pal.rockMain, roughness: 0.90, metalness: 0.02, microKind: 'stone',
        aoYRange: aoRange, weathering: 'subtle'
    });
    const matRockDark = makeMat('mat_cliff_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.88, metalness: 0.03, microKind: 'stone',
        aoYRange: aoRange, weathering: 'subtle'
    });
    const matStoneTrim = makeMat('mat_cliff_stone_trim', 'secondary_trim', {
        color: pal.stoneTrim, roughness: 0.86, metalness: 0.02, microKind: 'stone',
        aoYRange: aoRange
    });
    const matSoil = makeMat('mat_cliff_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.01, microKind: 'stone'
    });
    const matGrass = makeMat('mat_cliff_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.82, metalness: 0.02, aoMode: 'warm'
    });
    const matShrub = makeMat('mat_cliff_shrub', 'cloth_accent', {
        color: pal.grassDark, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 128, seed: 41, baseColor: pal.grassDark, tipColor: pal.grass
    });
    const matTuft = makeMat('mat_cliff_grass_tuft', 'cloth_accent', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.76, metalness: 0.01, aoBottom: 0.50
    });
    const matWood = makeMat('mat_cliff_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matIron = makeMat('mat_cliff_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLanternGlow = makeMat('mat_cliff_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCrystal = makeMat('mat_cliff_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.14, metalness: 0.14,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.18,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.biome] || PALETTES.emerald_highland;
        const gHex = rHex(applied.accentColor, p.glow);
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_cliff_rock_main) matByName.mat_cliff_rock_main.color.set(p.rockMain);
        if (matByName.mat_cliff_rock_dark) matByName.mat_cliff_rock_dark.color.set(p.rockDark);
        if (matByName.mat_cliff_stone_trim) matByName.mat_cliff_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_cliff_soil) matByName.mat_cliff_soil.color.set(p.soil);
        if (matByName.mat_cliff_grass) matByName.mat_cliff_grass.color.set(p.grass);
        if (matByName.mat_cliff_shrub) matByName.mat_cliff_shrub.color.set(p.grassDark);
        if (matByName.mat_cliff_wood) matByName.mat_cliff_wood.color.set(p.wood);
        if (matByName.mat_cliff_lantern_glow) {
            matByName.mat_cliff_lantern_glow.color.set(gHex);
            setDayEmissive(matByName.mat_cliff_lantern_glow, gHex, 0.22);
            setNightEmissive(matByName.mat_cliff_lantern_glow, gHex, 1.55);
        }
        if (matByName.mat_cliff_crystal) {
            matByName.mat_cliff_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_cliff_crystal, cHex, 0.18);
            setNightEmissive(matByName.mat_cliff_crystal, cHex, 1.35);
        }
    });

    // 1. Exact 2.000m x 2.000m Grid-Locked Ground Skirt
    const groundBase = markNamedPart(makeMesh(
        'cliff_ground_base',
        makeRoundedBox(L.tileSize, L.baseH, L.tileSize, 0.012, { segments: 2, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matSoil
    ));
    groundBase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(groundBase);

    // 2. Flush Back-Mating Bedrock Spine (anchors cleanly to x = -1.0 and z = -1.0 for seamless 2m tiling)
    const spineH = L.rockH + 0.04;
    const spineBack = markNamedPart(makeMesh(
        'cliff_mating_back_wall',
        makeRoundedBox(1.56, spineH, 0.44, 0.02, { segments: 2, smoothness: 2.4, flatAxes: ['x', 'z'] }),
        matRockMain
    ));
    spineBack.position.set(L.matingEdge + 0.78, L.baseH + spineH * 0.5 - 0.02, L.matingEdge + 0.22);
    animGroup.add(spineBack);

    const spineRight = markNamedPart(makeMesh(
        'cliff_mating_right_wall',
        makeRoundedBox(0.44, spineH, 1.12, 0.02, { segments: 2, smoothness: 2.4, flatAxes: ['x', 'z'] }),
        matRockMain
    ));
    spineRight.position.set(L.matingEdge + 0.22, L.baseH + spineH * 0.5 - 0.02, L.matingEdge + 0.44 + 0.56);
    animGroup.add(spineRight);

    // 3. Stratified Cliff Rock Tiers (Primary Massing, Tapered & Stepped)
    const tierH = (L.rockH + 0.04) / L.strataCount;
    for (let i = 0; i < L.strataCount; i++) {
        const tFrac = i / Math.max(1, L.strataCount - 1);
        const spanW = L.coreSpan - i * 0.042;
        const spanD = L.coreSpan - i * 0.042;
        const yBot = L.baseH - 0.02 + i * tierH;
        const hBlock = tierH + 0.03;
        const tierMat = i % 2 === 0 ? matRockMain : matRockDark;
        const tierGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(spanW, hBlock, spanD, 0.14 - tFrac * 0.02, {
                segments: 2, smoothness: L.smoothness, taper: 0.95, taperAnchor: 'bottom'
            })
        );
        const tierMesh = markNamedPart(makeMesh(`cliff_strata_tier_${i + 1}`, tierGeo, tierMat));
        tierMesh.position.set(
            L.matingEdge + spanW * 0.5 + 0.012,
            yBot + hBlock * 0.5,
            L.matingEdge + spanD * 0.5 + 0.012
        );
        animGroup.add(tierMesh);
    }

    // 4. Sculpted Organic Hero Corner Buttress (makeImplicitBlob -> makeFaceted -> bakeConvexEdgeHighlight)
    const cornerBlobGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0, 0], rx: 0.34, ry: L.rockH * 0.42, rz: 0.34 },
        { op: 'add', pos: [-0.14, -L.rockH * 0.16, 0.12], rx: 0.26, ry: L.rockH * 0.28, rz: 0.24 },
        { op: 'add', pos: [0.12, -L.rockH * 0.14, -0.14], rx: 0.24, ry: L.rockH * 0.28, rz: 0.26 },
        { op: 'add', pos: [0.06, L.rockH * 0.22, 0.06], rx: 0.24, ry: L.rockH * 0.22, rz: 0.24 },
        { op: 'sub', pos: [0.28, L.rockH * 0.06, 0.28], r: 0.16 }
    ], { resolution: 18, blend: 0.12, noiseAmp: 0.025, noiseFreq: 2.4, seed: 17 })));
    const cornerButtress = markNamedPart(makeMesh('cliff_corner_buttress', cornerBlobGeo, matRockMain));
    cornerButtress.position.set(0.42, L.baseH + L.rockH * 0.46, 0.42);
    animGroup.add(cornerButtress);

    // 5. Overhanging Chunky Turf Plateau Cap (Flush at -1.0, Rounded Overhang on +X/+Z)
    const capY = L.cliffH - L.capH * 0.5;
    const capMatingBack = makeMesh(
        'cliff_turf_mating_back',
        makeRoundedBox(1.66, L.capH, 0.46, 0.03, { segments: 2, smoothness: 2.4, flatAxes: ['x', 'z'] }),
        matGrass
    );
    capMatingBack.position.set(L.matingEdge + 0.83, capY, L.matingEdge + 0.23);
    animGroup.add(capMatingBack);

    const capMatingRight = makeMesh(
        'cliff_turf_mating_right',
        makeRoundedBox(0.46, L.capH, 1.20, 0.03, { segments: 2, smoothness: 2.4, flatAxes: ['x', 'z'] }),
        matGrass
    );
    capMatingRight.position.set(L.matingEdge + 0.23, capY, L.matingEdge + 0.46 + 0.60);
    animGroup.add(capMatingRight);

    const capSpan = Math.min(1.88, L.topSpan);
    const turfCap = markNamedPart(makeMesh(
        'cliff_turf_cap',
        makeRoundedBox(capSpan, L.capH + 0.02, capSpan, 0.14, { segments: 2, smoothness: 2.45, taper: 1.03, taperAnchor: 'bottom' }),
        matGrass
    ));
    turfCap.position.set(L.matingEdge + capSpan * 0.5 + 0.012, capY + 0.008, L.matingEdge + capSpan * 0.5 + 0.012);
    animGroup.add(turfCap);

    // Plump overhanging vinyl turf lip pads along +Z and +X edges
    const lipRadius = 0.11 + L.overhang * 0.30;
    const lipGeo = makeSmoothBlob(lipRadius, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.55, scaleY: 0.68, scaleZ: 0.95, seed: 23 });
    const lipEdgePos = L.matingEdge + capSpan + 0.012;
    const lipPlacements = [
        [1, -0.42, lipEdgePos - 0.04, 0],
        [2, 0.18, lipEdgePos - 0.03, 0.08],
        [3, lipEdgePos - 0.04, -0.42, Math.PI * 0.5],
        [4, lipEdgePos - 0.03, 0.18, Math.PI * 0.5 - 0.08],
        [5, lipEdgePos - 0.14, lipEdgePos - 0.14, -Math.PI * 0.25]
    ];
    for (const [idx, lx, lz, ry] of lipPlacements) {
        const lip = makeMesh(`cliff_turf_lip_${idx}`, lipGeo, matGrass);
        lip.position.set(Math.min(0.84, lx), L.cliffH - L.capH * 0.62, Math.min(0.84, lz));
        lip.rotation.y = ry;
        animGroup.add(lip);
    }
    lipGeo.dispose();

    // 6. Cliff Face Protruding Rock Ledges & Flanking Talus Boulders
    const ledgeSpecs = [
        [1, -0.22, L.baseH + L.rockH * 0.58, 0.72, 0.56, 0.18, 0.24, 0],
        [2, 0.72, L.baseH + L.rockH * 0.44, -0.18, 0.24, 0.18, 0.58, 0],
        [3, 0.54, L.baseH + L.rockH * 0.26, 0.54, 0.42, 0.20, 0.42, Math.PI * 0.25]
    ];
    for (const [idx, x, y, z, w, h, d, ry] of ledgeSpecs) {
        const lGeo = bakeConvexEdgeHighlight(makeRoundedBox(w, h, d, 0.05, { segments: 2, smoothness: 2.35 }));
        const ledge = makeMesh(`cliff_face_ledge_${idx}`, lGeo, idx === 3 ? matStoneTrim : matRockDark);
        ledge.position.set(x, y, z);
        ledge.rotation.set((rand() - 0.5) * 0.05, ry, (rand() - 0.5) * 0.05);
        animGroup.add(ledge);
    }

    const boulderSpecs = [
        [1, -0.48, 0.78, 0.22, 1.25, 0.82, 1.05],
        [2, 0.12, 0.80, 0.18, 1.15, 0.76, 1.10],
        [3, 0.74, 0.72, 0.24, 1.12, 0.88, 1.12],
        [4, 0.80, 0.08, 0.19, 1.05, 0.78, 1.22],
        [5, 0.76, -0.50, 0.21, 1.08, 0.84, 1.18]
    ];
    for (const [idx, bx, bz, rB, sx, sy, sz] of boulderSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rB, {
            wSeg: 8, hSeg: 6, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 60 + idx * 7
        })));
        const boulder = makeMesh(`cliff_talus_boulder_${idx}`, bGeo, idx % 2 === 0 ? matStoneTrim : matRockDark);
        boulder.position.set(bx, L.baseH + rB * sy * 0.48, bz);
        boulder.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
        animGroup.add(boulder);
    }

    // 7. Top Plateau Stepping Stones & Back-3/4 Rocky Accent
    const paverSpecs = [
        [1, -0.62, -0.24, 0.36, 0.06, 0.28, 0.14],
        [2, -0.30, -0.52, 0.32, 0.06, 0.26, -0.35],
        [3, -0.10, -0.10, 0.38, 0.06, 0.32, 0.48]
    ];
    for (const [idx, px, pz, pw, ph, pd, ry] of paverSpecs) {
        const paver = makeMesh(
            `plateau_stepping_stone_${idx}`,
            makeRoundedBox(pw, ph, pd, 0.025, { segments: 2, smoothness: 2.5 }),
            matStoneTrim
        );
        paver.position.set(px, L.cliffH + ph * 0.25, pz);
        paver.rotation.y = ry;
        animGroup.add(paver);
    }

    const backRock = makeMesh(
        'plateau_back_outcrop',
        bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.18, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.3, scaleY: 0.75, scaleZ: 1.1, seed: 91 }))),
        matRockDark
    );
    backRock.position.set(-0.66, L.cliffH + 0.08, -0.66);
    animGroup.add(backRock);

    // 8. Grounded Grass Tufts & Cloud-Puff Shrubs
    const tuftPlacements = [
        [1, -0.52, L.cliffH, 0.34],
        [2, 0.38, L.cliffH, -0.46],
        [3, -0.18, L.baseH, 0.84],
        [4, 0.84, L.baseH, -0.22]
    ];
    for (const [idx, tx, ty, tz] of tuftPlacements) {
        const tuft = makeGroundFoliageClump(`cliff_grass_tuft_${idx}`, matTuft, {
            blades: 6, width: 0.24, height: 0.20, tiltDeg: 26, shadow: false
        });
        tuft.position.set(tx, ty - 0.01, tz);
        tuft.rotation.y = rand() * Math.PI * 2;
        animGroup.add(tuft);
    }

    const shrubGeo = makeSmoothBlob(0.17, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.22, scaleY: 0.86, scaleZ: 1.12, seed: 33 });
    for (const [idx, sx, sy, sz, sc] of [
        [1, -0.62, L.cliffH + 0.11, 0.44, 1.0],
        [2, 0.44, L.cliffH + 0.10, -0.58, 0.92],
        [3, 0.56, L.baseH + 0.11, 0.82, 0.88]
    ]) {
        const shrub = makeMesh(`cliff_shrub_${idx}`, shrubGeo, matShrub);
        shrub.position.set(sx, sy, sz);
        shrub.scale.setScalar(sc);
        animGroup.add(shrub);
    }
    shrubGeo.dispose();

    // 9. Optional Asymmetric Corner Storytelling Props (Trail Post + Hanging Lantern + Crystals + Hanging Vines)
    if (hasCornerProps) {
        const postX = L.propOriginX;
        const postZ = L.propOriginZ;
        const postH = 0.78;
        const trailPost = markNamedPart(makeMesh(
            'cliff_trail_post',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, postH, 0.11, 0.022, { segments: 2, smoothness: 2.4 })),
            matWood
        ));
        trailPost.position.set(postX, L.cliffH + postH * 0.5 - 0.04, postZ);
        trailPost.rotation.set(0.02, -Math.PI * 0.25, -0.02);
        animGroup.add(trailPost);

        const postCollar = makeMesh(
            'cliff_post_iron_collar',
            makeRoundedBox(0.135, 0.07, 0.135, 0.015, { segments: 1, smoothness: 2.5 }),
            matIron
        );
        postCollar.position.set(postX, L.cliffH + 0.05, postZ);
        postCollar.rotation.y = -Math.PI * 0.25;
        animGroup.add(postCollar);

        const armEndX = postX + 0.24;
        const armEndZ = postZ + 0.24;
        const armY = L.cliffH + postH - 0.12;
        makeStrutBetween('cliff_lantern_arm', [postX, armY, postZ], [armEndX, armY, armEndZ], 0.026, matWood, { parent: animGroup, embed: 0.03 });
        makeStrutBetween('cliff_lantern_brace', [postX, armY - 0.20, postZ], [postX + 0.16, armY, postZ + 0.16], 0.018, matIron, { parent: animGroup, embed: 0.025 });
        makeStrutBetween('cliff_lantern_chain', [armEndX, armY, armEndZ], [armEndX, armY - 0.11, armEndZ], 0.010, matIron, { parent: animGroup, embed: 0.015 });

        const lanternCap = makeMesh('cliff_lantern_cap', makeRoundedBox(0.16, 0.05, 0.16, 0.015, { segments: 2, smoothness: 2.4 }), matIron);
        lanternCap.position.set(armEndX, armY - 0.13, armEndZ);
        const lanternCore = markNamedPart(makeMesh('cliff_lantern_core', makeRoundedBox(0.11, 0.15, 0.11, 0.02, { segments: 2, smoothness: 2.4 }), matLanternGlow, false));
        lanternCore.position.set(armEndX, armY - 0.22, armEndZ);
        const lanternBase = makeMesh('cliff_lantern_base', makeRoundedBox(0.14, 0.04, 0.14, 0.012, { segments: 1, smoothness: 2.4 }), matIron);
        lanternBase.position.set(armEndX, armY - 0.30, armEndZ);
        animGroup.add(lanternCap, lanternCore, lanternBase);

        // Trail Marker Signboard with 512px Canvas Decal
        const signBoard = markNamedPart(makeMesh(
            'cliff_trail_signboard',
            makeRoundedBox(0.32, 0.16, 0.05, 0.012, { segments: 2, smoothness: 2.4 }),
            matWood
        ));
        signBoard.position.set(postX - 0.11, L.cliffH + 0.44, postZ + 0.11);
        signBoard.rotation.y = Math.PI * 0.25;
        animGroup.add(signBoard);

        const signDecalMat = makeCanvasDecal('mat_cliff_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#6E4726';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.22, h * 0.50);
            ctx2d.lineTo(w * 0.64, h * 0.50);
            ctx2d.lineTo(w * 0.64, h * 0.30);
            ctx2d.lineTo(w * 0.84, h * 0.50);
            ctx2d.lineTo(w * 0.64, h * 0.70);
            ctx2d.lineTo(w * 0.64, h * 0.50);
            ctx2d.fill();
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('PEAK', w * 0.42, h * 0.38, w * 0.55);
        }, { width: 512, height: 256, roughness: 0.56, metalness: 0.05 });
        mountSurfaceDecal('cliff_sign_arrow_decal', signBoard, signDecalMat, [0.27, 0.12], {
            face: '+z', surfaceOffset: 0.005, parent: animGroup
        });

        // Glowing Cliffside Crystal Cluster embedded in corner rock crevice
        const crystalSpecs = [
            [1, 0.64, L.baseH + L.rockH * 0.34, 0.56, 0.075, 0.26, 0.35, 0.42],
            [2, 0.56, L.baseH + L.rockH * 0.30, 0.65, 0.062, 0.20, 0.52, -0.22],
            [3, 0.68, L.baseH + L.rockH * 0.27, 0.62, 0.050, 0.16, 0.68, 0.65]
        ];
        for (const [idx, cx, cy, cz, rCry, hCry, rx, ry] of crystalSpecs) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(rCry * 1.4, hCry, rCry * 1.4, rCry * 0.22, {
                segments: 1, smoothness: 2.2, taper: 0.38, taperAnchor: 'bottom'
            })));
            const crystal = markNamedPart(makeMesh(`cliff_crystal_${idx}`, cGeo, matCrystal, false));
            crystal.position.set(cx, cy, cz);
            crystal.rotation.set(rx, ry, -0.32);
            animGroup.add(crystal);
        }

        // Hanging Cliff Vines draping from overhanging turf lip
        const vinePaths = [
            [
                [-0.14, L.cliffH - L.capH * 0.55, lipEdgePos - 0.06],
                [-0.12, L.cliffH - L.capH - 0.22, lipEdgePos + 0.01],
                [-0.16, L.cliffH - L.capH - 0.48, lipEdgePos - 0.02],
                [-0.13, Math.max(L.baseH + 0.22, L.cliffH - L.capH - 0.72), lipEdgePos - 0.04]
            ],
            [
                [lipEdgePos - 0.06, L.cliffH - L.capH * 0.55, -0.24],
                [lipEdgePos + 0.01, L.cliffH - L.capH - 0.20, -0.22],
                [lipEdgePos - 0.02, L.cliffH - L.capH - 0.44, -0.27],
                [lipEdgePos - 0.04, Math.max(L.baseH + 0.24, L.cliffH - L.capH - 0.64), -0.24]
            ]
        ];
        for (const [vi, pts] of vinePaths.entries()) {
            const vGeo = makeTaperedTube(pts, [0.028, 0.024, 0.018, 0.008], 10, 6, { profile: 'round' });
            const vine = makeMesh(`cliff_hanging_vine_${vi + 1}`, vGeo, matShrub);
            animGroup.add(vine);
        }
    }

    // 10. Sockets & Analytical Terrain Colliders
    addSocket('snap_back', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('plateau_mount', animGroup, [-0.22, L.cliffH, -0.22], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('corner_ledge', animGroup, [0.45, L.baseH + L.rockH * 0.52, 0.45], [0, Math.PI * 0.25, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_cliff_ground_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.baseH * 0.5, 0],
        halfExtents: [1.0, L.baseH * 0.5, 1.0],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_cliff_plateau_body',
        type: 'box',
        parentNode: animGroup,
        center: [-0.10, L.cliffH * 0.5, -0.10],
        halfExtents: [0.88, L.cliffH * 0.5, 0.88],
        layer: 'terrain'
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