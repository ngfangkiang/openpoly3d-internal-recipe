// Asset: isometric_water_tile | Pack: water_river | OpenPoly3D V1.0 Recipe
// 2.0m x 2.0m grid-locked isometric water tile with concave riverbed, scrolling caustics, and modular shore diorama.

export const meta = {
    id: 'isometric_water_tile',
    name: 'Isometric Water Tile',
    pack: 'water_river',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'water_channel', 'isometric_tile'],
    sceneTags: ['isometric', 'water', 'tile', 'river', 'pond', 'modular', 'diorama', 'stylized'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_lagoon', options: ['azure_lagoon', 'emerald_marsh', 'glacial_fjord'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basinDepth: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.64, step: 0.04 },
        bankStyle: { type: 'select', group: 'structure', default: 'corner_shoal', options: ['open_water', 'corner_shoal', 'twin_banks'] },
        floraDensity: { type: 'number', group: 'structure', default: 4, min: 1, max: 6, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Azure Corner Shoal', values: { colorway: 'azure_lagoon', accentColor: '', basinDepth: 0.48, bankStyle: 'corner_shoal', floraDensity: 4, nightMode: false } },
        compact_min: { label: 'Shallow Open Water', values: { colorway: 'azure_lagoon', accentColor: '', basinDepth: 0.36, bankStyle: 'open_water', floraDensity: 1, nightMode: false } },
        grand_max: { label: 'Deep Emerald Channel', values: { colorway: 'emerald_marsh', accentColor: '', basinDepth: 0.64, bankStyle: 'twin_banks', floraDensity: 6, nightMode: false } },
        night_or_state: { label: 'Bioluminescent Fjord', values: { colorway: 'glacial_fjord', accentColor: '#00E5FF', basinDepth: 0.52, bankStyle: 'corner_shoal', floraDensity: 5, nightMode: true } },
        alt_silhouette: { label: 'Amber Twin Banks', values: { colorway: 'emerald_marsh', accentColor: '#FF9E2C', basinDepth: 0.44, bankStyle: 'twin_banks', floraDensity: 3, nightMode: false } }
    },
    relatedAssets: [
        'isometric_stone_bridge_tile',
        'isometric_grass_meadow_tile',
        'isometric_waterfall_cliff_tile',
        'isometric_wooden_dock_tile'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand, seed,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeLatheProfile, makeFaceted, makeSmoothBlob,
        makeTaperedTube, makeGroundFoliageClump, makeVfxAlphaGradient,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_lagoon', 'emerald_marsh', 'glacial_fjord'], 'azure_lagoon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinDepth = clamp(options.basinDepth, 0.36, 0.64, 0.48);
    const bankStyle = pick(options.bankStyle, ['open_water', 'corner_shoal', 'twin_banks'], 'corner_shoal');
    const floraDensity = clampInt(options.floraDensity, 1, 6, 4);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, basinDepth, bankStyle, floraDensity, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        azure_lagoon: {
            bedrock: '#4A525E', silt: '#7A6852', sand: '#D2B484', stone: '#7C8591',
            moss: '#56A846', flora: '#3B8C5A', lotus: '#FF7FA8', wood: '#8A5D36',
            brass: '#D4A24C', water: '#2DA6D6', surface: '#6CE0FF', foam: '#EAF9FF', glow: '#FF9E2C'
        },
        emerald_marsh: {
            bedrock: '#3C4448', silt: '#5E5341', sand: '#9C8B68', stone: '#68736D',
            moss: '#4A8E44', flora: '#2E6F40', lotus: '#FFF0B8', wood: '#6E4726',
            brass: '#C99642', water: '#2A8F7A', surface: '#62D6B8', foam: '#E0F7EE', glow: '#3FB950'
        },
        glacial_fjord: {
            bedrock: '#435061', silt: '#627082', sand: '#B7C7D6', stone: '#8B9AA8',
            moss: '#DCEAF5', flora: '#3C7572', lotus: '#B8F2FF', wood: '#6E5A4C',
            brass: '#B8C4D0', water: '#3282C8', surface: '#8FD8FF', foam: '#F2FAFF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.azure_lagoon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedrockH = Math.max(0.14, basinDepth * 0.44);
    const sandH = 0.042;
    const wallTopY = -0.044;
    const wallH = Math.max(0.12, basinDepth - bedrockH + wallTopY);
    const bedTopY = -basinDepth + bedrockH + sandH;
    const waterThick = Math.max(0.10, -bedTopY - 0.018);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        basinDepth,
        bedrockH,
        sandH,
        wallThick: 0.10,
        wallTopY,
        wallH,
        bedTopY,
        waterThick,
        surfaceThick: 0.012,
        innerSpan: 1.80,
        shoalTopY: 0.092,
        smoothness: roleProfile.smoothness || 2.4
    });

    const aoRange = [-L.basinDepth, 0.36];
    const matBedrock = makeMat('mat_water_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, aoYRange: aoRange
    });
    const matSilt = makeMat('mat_water_silt', 'stone_mineral', {
        color: pal.silt, roughness: 0.88, metalness: 0.02, aoYRange: aoRange
    });
    const matSand = makeMat('mat_water_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_water_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.72, metalness: 0.04, aoYRange: aoRange
    });
    const matMoss = makeMat('mat_water_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, aoYRange: aoRange
    });
    const matFlora = makeMat('mat_water_flora', 'primary_surface', {
        color: pal.flora, roughness: 0.56, metalness: 0.02
    });
    const matLotus = makeMat('mat_water_lotus', 'cloth_accent', {
        color: pal.lotus, roughness: 0.44, metalness: 0.04
    });
    const matWood = makeMat('mat_water_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03
    });
    const matBrass = makeMat('mat_water_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFoam = makeMat('mat_water_foam', 'secondary_trim', {
        color: pal.foam, roughness: 0.38, metalness: 0.02, transparent: true, opacity: 0.68, depthWrite: false
    });
    const matWaterVol = makeMat('mat_water_volume', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.56, depthWrite: false, transparentLayer: 'inner', side: THREE.FrontSide
    });

    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed, colorRamp: [pal.water, pal.surface, pal.foam]
    });
    const matWaterSurf = makeMat('mat_water_surface', 'glass_clear', {
        color: pal.surface, map: causticsTex, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.80, depthWrite: false, transparentLayer: 'outer', side: THREE.FrontSide,
        emissive: pal.surface, emissiveIntensity: nightMode ? 0.28 : 0.08,
        dayEmissive: pal.surface, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.30, nightUseAccent: true
    });
    registerMaterialEffect(matWaterSurf, { scrollUV: [0.05, 0.03], pulseHz: 0.52, pulseAmpRange: [0.16, 0.30] });

    const matGlow = makeMat('mat_water_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_lagoon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_water_bedrock) matByName.mat_water_bedrock.color.set(p.bedrock);
        if (matByName.mat_water_silt) matByName.mat_water_silt.color.set(p.silt);
        if (matByName.mat_water_sand) matByName.mat_water_sand.color.set(p.sand);
        if (matByName.mat_water_stone) matByName.mat_water_stone.color.set(p.stone);
        if (matByName.mat_water_moss) matByName.mat_water_moss.color.set(p.moss);
        if (matByName.mat_water_flora) matByName.mat_water_flora.color.set(p.flora);
        if (matByName.mat_water_lotus) matByName.mat_water_lotus.color.set(p.lotus);
        if (matByName.mat_water_wood) matByName.mat_water_wood.color.set(p.wood);
        if (matByName.mat_water_brass) matByName.mat_water_brass.color.set(p.brass);
        if (matByName.mat_water_foam) matByName.mat_water_foam.color.set(p.foam);
        if (matByName.mat_water_volume) matByName.mat_water_volume.color.set(p.water);
        if (matByName.mat_water_surface) {
            matByName.mat_water_surface.color.set(p.surface);
            setDayEmissive(matByName.mat_water_surface, p.surface, 0.08);
            setNightEmissive(matByName.mat_water_surface, g, 0.30);
        }
        if (matByName.mat_water_glow) {
            matByName.mat_water_glow.color.set(g);
            setDayEmissive(matByName.mat_water_glow, g, 0.35);
            setNightEmissive(matByName.mat_water_glow, g, 1.55);
        }
    });

    // 1. Primary 2.000m x 2.000m Dual-Strata Isometric Plinth & Concave Basin
    const bedrockGeo = makeRoundedBox(L.tileW, L.bedrockH, L.tileD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    const bedrockMesh = markNamedPart(makeMesh('tile_bedrock_base', bedrockGeo, matBedrock));
    bedrockMesh.position.set(0, -L.basinDepth + L.bedrockH * 0.5, 0);
    animGroup.add(bedrockMesh);
    bedrockGeo.dispose();

    const wallCenterY = -L.basinDepth + L.bedrockH + L.wallH * 0.5;
    const nsWallGeo = makeRoundedBox(L.tileW, L.wallH, L.wallThick, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    for (const [tag, zSign] of [['n', -1], ['s', 1]]) {
        const wMesh = markNamedPart(makeMesh(`basin_wall_${tag}`, nsWallGeo, matSilt));
        wMesh.position.set(0, wallCenterY, zSign * (L.tileD * 0.5 - L.wallThick * 0.5));
        animGroup.add(wMesh);
    }
    nsWallGeo.dispose();

    const ewWallGeo = makeRoundedBox(L.wallThick, L.wallH, L.innerSpan, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    for (const [tag, xSign] of [['w', -1], ['e', 1]]) {
        const wMesh = markNamedPart(makeMesh(`basin_wall_${tag}`, ewWallGeo, matSilt));
        wMesh.position.set(xSign * (L.tileW * 0.5 - L.wallThick * 0.5), wallCenterY, 0);
        animGroup.add(wMesh);
    }
    ewWallGeo.dispose();

    const sandGeo = makeRoundedBox(L.innerSpan - 0.02, L.sandH, L.innerSpan - 0.02, 0.012, { segments: 1, smoothness: 2.4 });
    const sandMesh = markNamedPart(makeMesh('tile_riverbed_sand', sandGeo, matSand));
    sandMesh.position.set(0, -L.basinDepth + L.bedrockH + L.sandH * 0.5, 0);
    animGroup.add(sandMesh);
    sandGeo.dispose();

    // 2. Underwater Riverbed Strata Ledges, Pebbles & Kelp
    const ledgeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.24, 0)));
    const ledgeLayout = [
        [-0.58, -0.52, 1.35, 0.34, 1.15, 0.4],
        [0.54, 0.46, 1.20, 0.30, 0.95, 1.8],
        [-0.48, 0.56, 1.05, 0.28, 1.10, 2.7],
        [0.58, -0.44, 1.15, 0.32, 0.90, 0.9]
    ];
    for (let i = 0; i < ledgeLayout.length; i++) {
        const [lx, lz, sx, sy, sz, ry] = ledgeLayout[i];
        const lMesh = makeMesh(`bed_strata_ledge_${i + 1}`, ledgeGeo, i % 2 === 0 ? matStone : matBedrock);
        lMesh.position.set(lx, L.bedTopY + 0.018, lz);
        lMesh.scale.set(sx, sy, sz);
        lMesh.rotation.set(0, ry, 0);
        animGroup.add(lMesh);
    }
    ledgeGeo.dispose();

    const pebbleGeo = makeSmoothBlob(0.082, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: 0.55, scaleZ: 0.95, seed: seed + 11 });
    const pebbleCoords = [
        [-0.22, -0.18, 1.1], [0.18, -0.28, 0.85], [0.34, 0.12, 1.25], [-0.36, 0.16, 0.92],
        [0.05, 0.36, 1.05], [-0.14, 0.52, 0.78], [0.46, -0.16, 0.88], [-0.62, -0.08, 1.15]
    ];
    for (let i = 0; i < pebbleCoords.length; i++) {
        const [px, pz, ps] = pebbleCoords[i];
        const pMesh = makeMesh(`bed_pebble_${i + 1}`, pebbleGeo, i % 3 === 0 ? matBedrock : matStone);
        pMesh.position.set(px, L.bedTopY + 0.008 * ps, pz);
        pMesh.scale.set(ps, ps, ps);
        pMesh.rotation.set((rand() - 0.5) * 0.15, rand() * Math.PI * 2, (rand() - 0.5) * 0.15);
        animGroup.add(pMesh);
    }
    pebbleGeo.dispose();

    const kelpPositions = [[-0.26, 0.34], [0.28, -0.34], [0.02, -0.06]];
    for (let i = 0; i < kelpPositions.length; i++) {
        const kelp = makeGroundFoliageClump(`bed_kelp_tuft_${i + 1}`, matFlora, {
            blades: 5, width: 0.042, height: Math.min(0.16, L.waterThick * 0.78), tiltDeg: 20, shadow: false
        });
        kelp.position.set(kelpPositions[i][0], L.bedTopY - 0.012, kelpPositions[i][1]);
        kelp.rotation.y = i * 2.1 + rand() * 0.5;
        animGroup.add(kelp);
    }

    // 3. Modular Bank / Shoal Diorama & Mooring Pilings
    const makeCornerArcPts = (rArc) => {
        const pts = [[0, 0]];
        const segs = 7;
        for (let i = 0; i <= segs; i++) {
            const a = (i / segs) * (Math.PI * 0.5);
            pts.push([Math.cos(a) * rArc, Math.sin(a) * rArc]);
        }
        return pts;
    };

    const addBankCorner = (tag, xSign, zSign, hasLantern) => {
        const bankH = Math.abs(L.bedTopY) + L.shoalTopY - 0.028;
        const basePts = makeCornerArcPts(0.76);
        const baseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(basePts, bankH, 0.018, { axis: 'y', bevelSegments: 1, cornerRadius: 0.04 }));
        const baseMesh = markNamedPart(makeMesh(`shoal_stone_base_${tag}`, baseGeo, matStone));
        const ox = xSign * 0.91;
        const oz = zSign * 0.91;
        baseMesh.position.set(ox, L.bedTopY - 0.02 + bankH * 0.5, oz);
        const rotY = (xSign < 0 && zSign < 0) ? 0 : (xSign > 0 && zSign > 0) ? Math.PI : (xSign < 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
        baseMesh.rotation.y = rotY;
        animGroup.add(baseMesh);
        baseGeo.dispose();

        const capPts = makeCornerArcPts(0.70);
        const capGeo = makeBeveledExtrude(capPts, 0.044, 0.014, { axis: 'y', bevelSegments: 1, cornerRadius: 0.04 });
        const capMesh = markNamedPart(makeMesh(`shoal_moss_cap_${tag}`, capGeo, matMoss));
        capMesh.position.set(ox, L.shoalTopY - 0.020, oz);
        capMesh.rotation.y = rotY;
        animGroup.add(capMesh);
        capGeo.dispose();

        const bGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.135, 0)));
        const b1 = makeMesh(`shoal_boulder_${tag}_1`, bGeo, matStone);
        b1.position.set(xSign * 0.52, L.shoalTopY + 0.025, zSign * 0.72);
        b1.scale.set(1.18, 0.78, 0.96);
        b1.rotation.set(0.08, 0.6, -0.06);
        const b2 = makeMesh(`shoal_boulder_${tag}_2`, bGeo, matBedrock);
        b2.position.set(xSign * 0.74, L.shoalTopY + 0.012, zSign * 0.46);
        b2.scale.set(0.86, 0.68, 1.05);
        b2.rotation.set(-0.06, 1.4, 0.08);
        animGroup.add(b1, b2);
        bGeo.dispose();

        const postPts = [
            [0, 0], [0.052, 0], [0.056, 0.08], [0.046, 0.24],
            [0.054, 0.27], [0.044, 0.30], [0, 0.31]
        ];
        const postGeo = makeLatheProfile(postPts, 10);
        const postMesh = markNamedPart(makeMesh(`shoal_mooring_post_${tag}`, postGeo, matWood));
        const px = xSign * 0.58;
        const pz = zSign * 0.54;
        postMesh.position.set(px, L.shoalTopY - 0.04, pz);
        postMesh.rotation.set((rand() - 0.5) * 0.06, 0, (rand() - 0.5) * 0.06);
        animGroup.add(postMesh);
        postGeo.dispose();

        const ropeGeo = new THREE.TorusGeometry(0.052, 0.012, 6, 12);
        const ropeMesh = makeMesh(`shoal_rope_ring_${tag}`, ropeGeo, matSand);
        ropeMesh.position.set(px, L.shoalTopY + 0.14, pz);
        ropeMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(ropeMesh);
        ropeGeo.dispose();

        if (hasLantern) {
            const capLathe = makeLatheProfile([[0, 0], [0.058, 0], [0.064, 0.025], [0.028, 0.065], [0, 0.072]], 8);
            const capM = makeMesh(`shoal_lantern_cap_${tag}`, capLathe, matBrass);
            capM.position.set(px, L.shoalTopY + 0.295, pz);
            const glowOrb = makeMesh(`shoal_lantern_glow_${tag}`, makeFaceted(new THREE.OctahedronGeometry(0.036, 0)), matGlow, false);
            glowOrb.position.set(px, L.shoalTopY + 0.275, pz);
            animGroup.add(capM, glowOrb);
            capLathe.dispose();
        }

        const reedCoords = [[xSign * 0.34, zSign * 0.78], [xSign * 0.80, zSign * 0.36]];
        for (let r = 0; r < reedCoords.length; r++) {
            const [rx, rz] = reedCoords[r];
            const leanX = -xSign * (0.04 + r * 0.02);
            const leanZ = -zSign * (0.03 + (1 - r) * 0.02);
            const stalkGeo = makeTaperedTube(
                [[0, -0.04, 0], [leanX * 0.5, 0.14, leanZ * 0.5], [leanX, 0.29, leanZ]],
                [0.014, 0.010, 0.006], 6, 6
            );
            const stalk = makeMesh(`shoal_reed_stalk_${tag}_${r + 1}`, stalkGeo, matFlora);
            stalk.position.set(rx, L.shoalTopY - 0.02, rz);
            const headGeo = makeLatheProfile([[0, 0], [0.016, 0.012], [0.018, 0.055], [0.012, 0.088], [0, 0.098]], 8);
            const head = makeMesh(`shoal_cattail_${tag}_${r + 1}`, headGeo, matWood);
            head.position.set(rx + leanX, L.shoalTopY + 0.24, rz + leanZ);
            animGroup.add(stalk, head);
            stalkGeo.dispose();
            headGeo.dispose();
        }
    };

    if (bankStyle === 'corner_shoal') {
        addBankCorner('nw', -1, -1, true);
    } else if (bankStyle === 'twin_banks') {
        addBankCorner('nw', -1, -1, true);
        addBankCorner('se', 1, 1, true);
    } else {
        const stepGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.20, 0)));
        const stepH = Math.abs(L.bedTopY) + 0.045;
        const st1 = markNamedPart(makeMesh('stepping_stone_1', stepGeo, matStone));
        st1.position.set(-0.34, L.bedTopY + stepH * 0.5 - 0.015, -0.26);
        st1.scale.set(1.22, stepH / 0.34, 1.05);
        st1.rotation.y = 0.55;
        const st2 = markNamedPart(makeMesh('stepping_stone_2', stepGeo, matStone));
        st2.position.set(0.38, L.bedTopY + stepH * 0.45 - 0.015, 0.30);
        st2.scale.set(0.95, stepH / 0.38, 1.15);
        st2.rotation.y = 1.9;
        animGroup.add(st1, st2);
        stepGeo.dispose();
    }

    // 4. Translucent Water Volume, Scrolling Caustics Surface & Ripple Foam
    const volGeo = makeRoundedBox(L.tileW - 0.012, L.waterThick, L.tileD - 0.012, 0.006, { segments: 1, smoothness: 2.2, flatAxes: ['x', 'z'] });
    const volMesh = markNamedPart(makeMesh('water_volume_core', volGeo, matWaterVol, false));
    volMesh.position.set(0, -0.016 - L.waterThick * 0.5, 0);
    volMesh.userData.aoOccluder = false;
    animGroup.add(volMesh);
    volGeo.dispose();

    const surfGeo = makeRoundedBox(L.tileW, L.surfaceThick, L.tileD, 0.002, { segments: 1, smoothness: 2.0, flatAxes: ['x', 'z'] });
    const surfMesh = markNamedPart(makeMesh('water_surface', surfGeo, matWaterSurf, false));
    surfMesh.position.set(0, -L.surfaceThick * 0.5, 0);
    surfMesh.userData.aoOccluder = false;
    animGroup.add(surfMesh);
    surfGeo.dispose();

    const rippleCoords = bankStyle === 'open_water'
        ? [[-0.34, -0.26, 0.28], [0.38, 0.30, 0.24], [-0.08, 0.42, 0.18]]
        : [[-0.18, -0.18, 0.26], [0.34, -0.32, 0.20], [-0.36, 0.36, 0.22]];
    for (let i = 0; i < rippleCoords.length; i++) {
        const [rx, rz, rRing] = rippleCoords[i];
        const rGeo = new THREE.TorusGeometry(rRing, 0.014, 5, 16);
        const rMesh = makeMesh(`water_ripple_ring_${i + 1}`, rGeo, matFoam, false);
        rMesh.position.set(rx, 0.006, rz);
        rMesh.rotation.x = Math.PI * 0.5;
        rMesh.scale.set(1.0, 1.0, 0.22);
        rMesh.userData.aoOccluder = false;
        animGroup.add(rMesh);
        rGeo.dispose();
    }

    // 5. Floating Lily Pads & Bioluminescent Lotus Blossoms
    const makeLilyPadPts = (rPad) => {
        const pts = [[0, 0]];
        const segs = 12;
        const startA = 0.26;
        const endA = Math.PI * 2 - 0.26;
        for (let i = 0; i <= segs; i++) {
            const a = startA + (i / segs) * (endA - startA);
            pts.push([Math.cos(a) * rPad, Math.sin(a) * rPad]);
        }
        return pts;
    };

    const lilyCandidates = [
        [0.24, -0.28, 0.145],
        [-0.32, 0.34, 0.135],
        [0.46, -0.52, 0.125],
        [-0.54, 0.58, 0.150],
        [0.08, 0.18, 0.120],
        [0.56, -0.10, 0.130]
    ];

    const petalGeo = makeSmoothBlob(0.036, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.35, seed: seed + 3 });
    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.024, 0));

    for (let i = 0; i < floraDensity; i++) {
        const [lx, lz, rPad] = lilyCandidates[i];
        const padGeo = makeBeveledExtrude(makeLilyPadPts(rPad), 0.016, 0.004, { axis: 'y', bevelSegments: 1 });
        const padMesh = makeMesh(`lily_pad_${i + 1}`, padGeo, matFlora);
        padMesh.position.set(lx, 0.004, lz);
        padMesh.rotation.y = i * 1.35 + rand() * 0.4;
        animGroup.add(padMesh);
        padGeo.dispose();

        if (i % 2 === 0) {
            const bloom = makeMesh(`lotus_bloom_${i + 1}`, petalGeo, matLotus);
            bloom.position.set(lx, 0.026, lz);
            bloom.scale.set(1.25, 1.0, 1.25);
            bloom.rotation.y = i * 0.9;
            const core = makeMesh(`lotus_core_${i + 1}`, coreGeo, matGlow, false);
            core.position.set(lx, 0.044, lz);
            animGroup.add(bloom, core);
        }
    }
    petalGeo.dispose();
    coreGeo.dispose();

    // 6. Grid Snap Sockets & Physics Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_water_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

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