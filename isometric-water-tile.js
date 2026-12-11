// Asset: isometric_water_tile | Pack: water_river | OpenPoly3D V1.0 Recipe
// Blueprint: 2.0m grid-locked isometric cutaway water channel tile (y = 0 mating plane)
// Features: Voronoi caustics scrollUV, dual-strata cutaway bedrock, optional curbs/reeds & lily pads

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
    affordances: ['modular_2m_snap', 'water_channel', 'isometric_tile', 'tiling_floor'],
    sceneTags: ['isometric', 'water', 'tile', 'river', 'canal', 'modular', 'diorama', 'stylized'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_canal', options: ['azure_canal', 'emerald_lagoon', 'autumn_brook', 'obsidian_springs'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedDepth: { type: 'number', group: 'proportion', default: 0.48, min: 0.32, max: 0.64, step: 0.08 },
        bankStyle: { type: 'select', group: 'structure', default: 'stone_curb', options: ['open_water', 'stone_curb', 'reed_banks'] },
        hasLilyPads: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Azure Stone Canal', values: { colorway: 'azure_canal', accentColor: '', bedDepth: 0.48, bankStyle: 'stone_curb', hasLilyPads: true, nightMode: false } },
        compact_min: { label: 'Shallow Open Water', values: { colorway: 'azure_canal', accentColor: '', bedDepth: 0.32, bankStyle: 'open_water', hasLilyPads: false, nightMode: false } },
        grand_max: { label: 'Deep Emerald Reed Creek', values: { colorway: 'emerald_lagoon', accentColor: '', bedDepth: 0.64, bankStyle: 'reed_banks', hasLilyPads: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Obsidian Springs', values: { colorway: 'obsidian_springs', accentColor: '#00E5FF', bedDepth: 0.56, bankStyle: 'stone_curb', hasLilyPads: true, nightMode: true } },
        alt_silhouette: { label: 'Autumn Brook Banks', values: { colorway: 'autumn_brook', accentColor: '#FF9E2C', bedDepth: 0.40, bankStyle: 'reed_banks', hasLilyPads: false, nightMode: false } }
    },
    relatedAssets: ['isometric_grass_tile', 'isometric_stone_bridge_tile', 'isometric_waterfall_tile', 'isometric_wooden_dock_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeSmoothBlob, makeFaceted, makeGroundFoliageClump, makeVfxAlphaGradient,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_canal', 'emerald_lagoon', 'autumn_brook', 'obsidian_springs'], 'azure_canal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedDepth = clamp(options.bedDepth, 0.32, 0.64, 0.48);
    const bankStyle = pick(options.bankStyle, ['open_water', 'stone_curb', 'reed_banks'], 'stone_curb');
    const hasLilyPads = options.hasLilyPads !== undefined ? Boolean(options.hasLilyPads) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, bedDepth, bankStyle, hasLilyPads, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        azure_canal: {
            waterTop: '#38BDF8', waterDeep: '#1E6FA8', foam: '#E0F7FF',
            bedrock: '#4E5663', strata: '#6B7482', silt: '#B89B72',
            stone: '#7A828E', stoneTrim: '#5B6370', grass: '#56A846',
            lily: '#3B9E5A', lotus: '#FF7EA8', wood: '#9C6B3F',
            brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C',
            causticRamp: ['#1E6FA8', '#38BDF8', '#8FE8FF', '#F0FCFF']
        },
        emerald_lagoon: {
            waterTop: '#2DD4BF', waterDeep: '#127475', foam: '#D8FFF8',
            bedrock: '#4A5552', strata: '#63736E', silt: '#C8B082',
            stone: '#73827C', stoneTrim: '#515E59', grass: '#4CA64C',
            lily: '#2E8B57', lotus: '#FFF0A8', wood: '#8C6239',
            brass: '#D4A24C', iron: '#36403E', glow: '#5EEAD4',
            causticRamp: ['#127475', '#2DD4BF', '#99F6E4', '#F0FDFA']
        },
        autumn_brook: {
            waterTop: '#4FA8C8', waterDeep: '#245873', foam: '#E8F4FA',
            bedrock: '#59483D', strata: '#78604F', silt: '#A88258',
            stone: '#877B70', stoneTrim: '#635950', grass: '#C77B30',
            lily: '#6E8B3D', lotus: '#FFB347', wood: '#7D4E2B',
            brass: '#C9963E', iron: '#3B3633', glow: '#FF9E2C',
            causticRamp: ['#245873', '#4FA8C8', '#A5D8EB', '#F0F9FF']
        },
        obsidian_springs: {
            waterTop: '#38A3D1', waterDeep: '#173A5E', foam: '#B8F0FF',
            bedrock: '#2D333B', strata: '#424A56', silt: '#4E5866',
            stone: '#525964', stoneTrim: '#393F48', grass: '#3A7D64',
            lily: '#2B7A69', lotus: '#A78BFA', wood: '#5E402A',
            brass: '#C49A45', iron: '#2A3038', glow: '#00E5FF',
            causticRamp: ['#173A5E', '#38A3D1', '#7CE8FF', '#E0FBFF']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.azure_canal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        bedDepth,
        bedrockH: 0.24,
        strataH: 0.08,
        siltH: 0.06,
        totalDepth: bedDepth + 0.24,
        waterSurfaceThick: 0.012,
        waterGap: 0.006,
        bankD: 0.34,
        bankTopY: bankStyle === 'stone_curb' ? 0.16 : 0.12,
        smoothness: roleProfile.smoothness || 2.45
    });

    const causticTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', colorRamp: pal.causticRamp, seed: K.seed
    });

    const matBedrock = makeMat('mat_tile_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, microKind: 'stone',
        aoYRange: [-L.totalDepth, 0.20]
    });
    const matStrata = makeMat('mat_tile_strata', 'stone_mineral', {
        color: pal.strata, roughness: 0.86, metalness: 0.02, microKind: 'stone',
        aoYRange: [-L.totalDepth, 0.20]
    });
    const matSilt = makeMat('mat_tile_silt', 'stone_mineral', {
        color: pal.silt, roughness: 0.88, metalness: 0.01, microKind: 'stone'
    });
    const matStone = makeMat('mat_tile_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.03, microKind: 'stone',
        aoYRange: [-L.bedDepth, 0.30]
    });
    const matStoneTrim = makeMat('mat_tile_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim, roughness: 0.80, metalness: 0.04, microKind: 'stone',
        aoYRange: [-L.bedDepth, 0.30]
    });
    const matGrass = makeMat('mat_tile_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
    });
    const matLily = makeMat('mat_tile_lily', 'primary_surface', {
        color: pal.lily, roughness: 0.50, metalness: 0.04, aoMode: 'warm'
    });
    const matLotus = makeMat('mat_tile_lotus', 'cloth_accent', {
        color: pal.lotus, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matWood = makeMat('mat_tile_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_tile_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_tile_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.85
    });
    const matWaterDeep = makeMat('mat_water_deep', 'glass_clear', {
        color: pal.waterDeep, roughness: 0.14, metalness: 0.08,
        transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide,
        transparentLayer: 'inner', renderOrder: 2
    });
    const matWaterTop = makeMat('mat_water_surface', 'glass_clear', {
        color: pal.waterTop, map: causticTex, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.84, depthWrite: false, side: THREE.FrontSide,
        transparentLayer: 'outer', renderOrder: 3
    });
    const matFoam = makeMat('mat_water_foam', 'secondary_trim', {
        color: pal.foam, roughness: 0.24, metalness: 0.04
    });
    const matGlow = makeMat('mat_tile_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerMaterialEffect(matWaterTop, { scrollUV: [0.06, 0.03] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_canal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tile_bedrock) matByName.mat_tile_bedrock.color.set(p.bedrock);
        if (matByName.mat_tile_strata) matByName.mat_tile_strata.color.set(p.strata);
        if (matByName.mat_tile_silt) matByName.mat_tile_silt.color.set(p.silt);
        if (matByName.mat_tile_stone) matByName.mat_tile_stone.color.set(p.stone);
        if (matByName.mat_tile_stone_trim) matByName.mat_tile_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_tile_grass) matByName.mat_tile_grass.color.set(p.grass);
        if (matByName.mat_tile_lily) matByName.mat_tile_lily.color.set(p.lily);
        if (matByName.mat_tile_lotus) matByName.mat_tile_lotus.color.set(p.lotus);
        if (matByName.mat_tile_wood) matByName.mat_tile_wood.color.set(p.wood);
        if (matByName.mat_water_deep) matByName.mat_water_deep.color.set(p.waterDeep);
        if (matByName.mat_water_surface) matByName.mat_water_surface.color.set(p.waterTop);
        if (matByName.mat_water_foam) matByName.mat_water_foam.color.set(p.foam);
        if (matByName.mat_tile_glow) {
            matByName.mat_tile_glow.color.set(g);
            setDayEmissive(matByName.mat_tile_glow, g, 0.25);
            setNightEmissive(matByName.mat_tile_glow, g, 1.55);
        }
    });

    // 1. Dual-strata isometric cutaway bedrock base (strict 2.000m flat mating faces)
    const bedrockLowerH = L.bedrockH - L.strataH;
    const bedrockBase = markNamedPart(makeMesh(
        'tile_bedrock_base',
        makeRoundedBox(L.tileW, bedrockLowerH, L.tileD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] }),
        matBedrock
    ));
    bedrockBase.position.set(0, -L.totalDepth + bedrockLowerH * 0.5, 0);
    animGroup.add(bedrockBase);

    const strataBand = markNamedPart(makeMesh(
        'tile_strata_band',
        makeRoundedBox(L.tileW, L.strataH, L.tileD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] }),
        matStrata
    ));
    strataBand.position.set(0, -L.bedDepth - L.strataH * 0.5, 0);
    animGroup.add(strataBand);

    // Cutaway geological stone ledges embedded in all 4 cutaway sides (for 360-degree isometric silhouette)
    const ledgeCoords = [
        [-0.52, -L.bedDepth - 0.11, 0.96, 0],
        [0.48, -L.bedDepth - 0.13, -0.96, Math.PI],
        [0.96, -L.bedDepth - 0.12, 0.36, Math.PI * 0.5],
        [-0.96, -L.bedDepth - 0.10, -0.44, -Math.PI * 0.5]
    ];
    for (let i = 0; i < ledgeCoords.length; i++) {
        const [lx, ly, lz, lry] = ledgeCoords[i];
        const ledgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.34, 0.075, 0.068, 0.014, 1, 2.2)));
        const ledge = makeMesh(`strata_rock_${i + 1}`, ledgeGeo, i % 2 === 0 ? matStone : matStoneTrim);
        ledge.position.set(lx, ly, lz);
        ledge.rotation.set((rand() - 0.5) * 0.06, lry, (rand() - 0.5) * 0.06);
        animGroup.add(ledge);
    }

    // 2. Sculpted sandy riverbed & underwater diorama
    const siltY = -L.bedDepth + L.siltH * 0.5;
    const riverbedSilt = markNamedPart(makeMesh(
        'riverbed_silt',
        makeRoundedBox(L.tileW - 0.012, L.siltH, L.tileD - 0.012, 0.010, 1, 2.4),
        matSilt
    ));
    riverbedSilt.position.set(0, siltY, 0);
    animGroup.add(riverbedSilt);

    const siltTopY = -L.bedDepth + L.siltH;
    const pebbleSpecs = [
        [-0.64, -0.34, 0.072, 1.3, 0.55, 1.0],
        [-0.36, 0.28, 0.064, 1.1, 0.52, 1.25],
        [-0.12, -0.42, 0.058, 1.25, 0.48, 0.95],
        [0.24, 0.36, 0.068, 1.15, 0.55, 1.2],
        [0.58, -0.26, 0.074, 1.35, 0.50, 1.05],
        [0.72, 0.22, 0.056, 1.05, 0.52, 1.15],
        [-0.72, 0.14, 0.060, 1.2, 0.48, 0.95],
        [0.08, 0.44, 0.054, 1.1, 0.50, 1.2]
    ];
    for (let i = 0; i < pebbleSpecs.length; i++) {
        const [px, pz, rPebble, sx, sy, sz] = pebbleSpecs[i];
        const pebGeo = makeSmoothBlob(rPebble, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: K.seed + i * 17 });
        const peb = makeMesh(`riverbed_pebble_${i + 1}`, pebGeo, i % 2 === 0 ? matStone : matStoneTrim);
        peb.position.set(px, siltTopY + rPebble * sy * 0.45 - 0.012, pz);
        peb.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        animGroup.add(peb);
    }

    const cobbleSpecs = [
        [-0.48, -0.08, 0.115, 1.2, 0.62, 0.95],
        [0.44, 0.06, 0.125, 1.1, 0.65, 1.15],
        [-0.18, 0.38, 0.105, 1.25, 0.58, 0.9],
        [0.32, -0.36, 0.110, 1.05, 0.60, 1.2]
    ];
    for (let i = 0; i < cobbleSpecs.length; i++) {
        const [cx, cz, rCob, sx, sy, sz] = cobbleSpecs[i];
        const cobGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rCob, { wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.0, scaleX: sx, scaleY: sy, scaleZ: sz, seed: K.seed + 101 + i * 23 })));
        const cob = makeMesh(`sunken_cobble_${i + 1}`, cobGeo, matStoneTrim);
        cob.position.set(cx, siltTopY + rCob * sy * 0.42 - 0.016, cz);
        cob.rotation.set(0, rand() * Math.PI, 0);
        animGroup.add(cob);
    }

    // Sunken carved rune stone on the riverbed (subtle underwater focal point + night glow)
    const runePlinth = markNamedPart(makeMesh(
        'sunken_rune_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.09, 0.26, 0.018, 1, 2.4)),
        matStone
    ));
    runePlinth.position.set(-0.04, siltTopY + 0.032, 0.04);
    runePlinth.rotation.set(0.04, 0.28, -0.03);
    animGroup.add(runePlinth);

    const runeCore = markNamedPart(makeMesh(
        'sunken_rune_core',
        makeFaceted(new THREE.OctahedronGeometry(0.052, 0)),
        matGlow, false
    ));
    runeCore.position.set(-0.04, siltTopY + 0.088, 0.04);
    runeCore.scale.set(1.2, 0.55, 1.0);
    runeCore.rotation.y = 0.28;
    animGroup.add(runeCore);

    // 3. Translucent cutaway water volume + scrolling Voronoi caustics surface at y = 0
    const hasBanks = bankStyle !== 'open_water';
    const waterSpanZ = hasBanks ? (L.tileD - L.bankD * 2 + 0.04) : L.tileD;
    const waterBodyTopY = -L.waterSurfaceThick - L.waterGap;
    const waterBodyBotY = siltTopY - 0.012;
    const waterBodyH = Math.max(0.14, waterBodyTopY - waterBodyBotY);

    const waterBody = markNamedPart(makeMesh(
        'water_body_volume',
        makeRoundedBox(L.tileW, waterBodyH, waterSpanZ, 0.008, { segments: 1, smoothness: 2.5, flatAxes: hasBanks ? ['x'] : ['x', 'z'] }),
        matWaterDeep, false
    ));
    waterBody.position.set(0, waterBodyBotY + waterBodyH * 0.5, 0);
    waterBody.receiveShadow = false;
    animGroup.add(waterBody);

    const waterSurface = markNamedPart(makeMesh(
        'water_surface',
        makeRoundedBox(L.tileW, L.waterSurfaceThick, waterSpanZ, 0.004, { segments: 1, smoothness: 2.4, flatAxes: hasBanks ? ['x'] : ['x', 'z'] }),
        matWaterTop, false
    ));
    waterSurface.position.set(0, -L.waterSurfaceThick * 0.5, 0);
    animGroup.add(waterSurface);

    // Stylized surface current streaks & ripple arcs (embedded slightly into water surface)
    const rippleSpecs = [
        [-0.56, 0.002, -0.22, 0.34, 0.036, 0.08],
        [0.42, 0.002, 0.26, 0.30, 0.032, -0.06],
        [0.08, 0.002, -0.34, 0.26, 0.028, 0.04]
    ];
    for (let i = 0; i < rippleSpecs.length; i++) {
        const [rx, ry, rz, rw, rd, rrot] = rippleSpecs[i];
        const rip = makeMesh(`water_foam_ripple_${i + 1}`, makeRoundedBox(rw, 0.012, rd, 0.005, 1, 2.6), matFoam, false);
        rip.position.set(rx, ry, rz);
        rip.rotation.y = rrot;
        animGroup.add(rip);
    }

    // 4. Optional canal embankments: stone_curb OR reed_banks
    if (bankStyle === 'stone_curb') {
        const wallH = L.bankTopY - siltTopY + 0.04;
        const wallY = siltTopY - 0.04 + wallH * 0.5;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 's' : 'n';
            const bankWall = markNamedPart(makeMesh(
                `canal_bank_wall_${tag}`,
                makeRoundedBox(L.tileW, wallH, L.bankD, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] }),
                matStone
            ));
            bankWall.position.set(0, wallY, sgn * (L.tileD * 0.5 - L.bankD * 0.5));
            animGroup.add(bankWall);

            // Chiseled coping blocks inset from x = +/-1.0 so adjacent tiles never Z-fight
            for (let c = 0; c < 4; c++) {
                const cx = -0.735 + c * 0.49;
                const coping = makeMesh(
                    `canal_coping_${tag}_${c + 1}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(0.455, 0.056, L.bankD + 0.024, 0.012, 1, 2.5)),
                    c % 2 === 0 ? matStoneTrim : matStone
                );
                coping.position.set(cx, L.bankTopY + 0.018, sgn * (L.tileD * 0.5 - L.bankD * 0.5 - 0.006));
                coping.rotation.set(0, (rand() - 0.5) * 0.025, (rand() - 0.5) * 0.02);
                animGroup.add(coping);
            }
        }

        // Recessed iron sluice grate on north embankment facing the canal (+Z)
        const sluiceFrame = markNamedPart(makeMesh(
            'canal_sluice_recess',
            makeRecessedPanel(0.44, 0.22, 0.10, 0.048, 0.068, 0.010, { upAxis: '+z' }),
            matStoneTrim
        ));
        sluiceFrame.position.set(-0.34, -0.02, -(L.tileD * 0.5 - L.bankD) + 0.022);
        animGroup.add(sluiceFrame);

        for (let b = 0; b < 3; b++) {
            const bar = makeMesh(`canal_sluice_bar_${b + 1}`, makeRoundedBox(0.022, 0.16, 0.024, 0.005, 1, 2.5), matIron);
            bar.position.set(-0.44 + b * 0.10, -0.02, -(L.tileD * 0.5 - L.bankD) + 0.046);
            animGroup.add(bar);
        }

        // Chunky vinyl mooring bollards & brass rings (asymmetric placement for visual rhythm)
        const bollardCoords = [[0.62, -0.82], [-0.58, 0.82]];
        const ringGeo = new THREE.TorusGeometry(0.044, 0.011, 6, 12);
        for (let i = 0; i < bollardCoords.length; i++) {
            const [bx, bz] = bollardCoords[i];
            const post = markNamedPart(makeMesh(
                `canal_mooring_post_${i + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.18, 0.11, 0.026, 1, 2.4)),
                matIron
            ));
            post.position.set(bx, L.bankTopY + 0.11, bz);
            animGroup.add(post);

            const ring = makeMesh(`canal_mooring_ring_${i + 1}`, ringGeo, matBrass);
            ring.position.set(bx, L.bankTopY + 0.13, bz + (bz < 0 ? 0.062 : -0.062));
            animGroup.add(ring);
        }
        ringGeo.dispose();
    } else if (bankStyle === 'reed_banks') {
        const bankH = L.bankTopY - siltTopY + 0.04;
        const bankY = siltTopY - 0.04 + bankH * 0.5;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 's' : 'n';
            const earthBank = markNamedPart(makeMesh(
                `reed_earth_bank_${tag}`,
                makeRoundedBox(L.tileW, bankH, L.bankD, 0.024, { segments: 1, smoothness: 2.3, flatAxes: ['x', 'z'] }),
                matStrata
            ));
            earthBank.position.set(0, bankY, sgn * (L.tileD * 0.5 - L.bankD * 0.5));
            animGroup.add(earthBank);

            const grassCap = markNamedPart(makeMesh(
                `reed_grass_cap_${tag}`,
                makeRoundedBox(L.tileW, 0.068, L.bankD + 0.024, 0.022, { segments: 1, smoothness: 2.25, flatAxes: ['x', 'z'] }),
                matGrass
            ));
            grassCap.position.set(0, L.bankTopY + 0.018, sgn * (L.tileD * 0.5 - L.bankD * 0.5 - 0.008));
            animGroup.add(grassCap);
        }

        // Shoreline rocks & weathered log accent
        const shoreRocks = [
            [-0.68, -0.70, 0.11], [0.56, -0.72, 0.095],
            [-0.44, 0.72, 0.10], [0.68, 0.69, 0.115]
        ];
        for (let i = 0; i < shoreRocks.length; i++) {
            const [sx, sz, rRock] = shoreRocks[i];
            const rock = makeMesh(
                `shore_rock_${i + 1}`,
                bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, { wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.1, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.0, seed: K.seed + 300 + i * 19 }))),
                i % 2 === 0 ? matStone : matStoneTrim
            );
            rock.position.set(sx, L.bankTopY + 0.025, sz);
            rock.rotation.y = rand() * Math.PI;
            animGroup.add(rock);
        }

        const bankLog = markNamedPart(makeMesh(
            'bank_fallen_log',
            makeRoundedBox(0.52, 0.095, 0.105, 0.032, 1, 2.3),
            matWood
        ));
        bankLog.position.set(0.14, L.bankTopY + 0.062, -0.82);
        bankLog.rotation.set(0.04, 0.14, -0.05);
        animGroup.add(bankLog);

        // Cattail reeds & sedge tufts strictly inside tile bounds
        const reedSpecs = [
            [-0.78, -0.80, 0.42, 0.08], [-0.66, -0.84, 0.36, -0.06],
            [0.74, -0.79, 0.44, -0.08], [-0.72, 0.80, 0.39, 0.07],
            [0.54, 0.82, 0.46, -0.05], [0.68, 0.84, 0.34, 0.09]
        ];
        for (let i = 0; i < reedSpecs.length; i++) {
            const [rx, rz, rh, lean] = reedSpecs[i];
            const stalk = makeMesh(`reed_stalk_${i + 1}`, makeRoundedBox(0.022, rh, 0.022, 0.008, 1, 2.4), matLily);
            stalk.position.set(rx, L.bankTopY + rh * 0.5 - 0.015, rz);
            stalk.rotation.set(lean, rand() * Math.PI, -lean * 0.7);
            animGroup.add(stalk);

            const head = makeMesh(`reed_head_${i + 1}`, makeRoundedBox(0.042, 0.105, 0.042, 0.018, 1, 2.2), matWood);
            head.position.set(rx + Math.sin(lean) * rh * 0.42, L.bankTopY + rh * 0.84, rz);
            head.rotation.copy(stalk.rotation);
            animGroup.add(head);
        }

        const tuftCoords = [[-0.36, -0.82], [0.42, -0.83], [-0.18, 0.82], [0.36, 0.81]];
        for (let i = 0; i < tuftCoords.length; i++) {
            const tuft = makeGroundFoliageClump(`bank_tuft_${i + 1}`, matGrass, { blades: 5, width: 0.055, height: 0.18, tiltDeg: 24 });
            tuft.position.set(tuftCoords[i][0], L.bankTopY + 0.02, tuftCoords[i][1]);
            animGroup.add(tuft);
        }
    }

    // 5. Optional floating vinyl lily pads, lotus blossom & glowing water lantern
    if (hasLilyPads) {
        const padSpecs = [
            [-0.42, 0.14, 0.19, 0.6],
            [-0.18, -0.24, 0.15, 2.2],
            [0.36, -0.18, 0.17, 4.1],
            [0.54, 0.24, 0.13, 1.3]
        ];
        for (let i = 0; i < padSpecs.length; i++) {
            const [px, pz, rPad, rotY] = padSpecs[i];
            const pts = [];
            const segs = 14;
            for (let k = 0; k <= segs; k++) {
                const ang = 0.26 + (k / segs) * (Math.PI * 2 - 0.52);
                pts.push([Math.cos(ang) * rPad, Math.sin(ang) * rPad]);
            }
            pts.push([0, 0]);
            const padGeo = makeBeveledExtrude(pts, 0.022, 0.006, { axis: 'y', cornerRadius: 0.008, bevelSegments: 1 });
            const pad = markNamedPart(makeMesh(`lily_pad_${i + 1}`, padGeo, matLily));
            pad.position.set(px, 0.003, pz);
            pad.rotation.y = rotY;
            animGroup.add(pad);
            padGeo.dispose();
        }

        // Sculpted lotus flower resting on the hero lily pad [-0.42, 0.14]
        const lx = -0.42;
        const lz = 0.14;
        for (let p = 0; p < 6; p++) {
            const ang = (p / 6) * Math.PI * 2 + 0.2;
            const petal = makeMesh(`lotus_petal_${p + 1}`, makeRoundedBox(0.052, 0.032, 0.092, 0.014, 1, 2.3), matLotus);
            petal.position.set(lx + Math.cos(ang) * 0.055, 0.036, lz + Math.sin(ang) * 0.055);
            petal.rotation.set(0, -ang + Math.PI * 0.5, 0);
            petal.rotateX(-0.32);
            animGroup.add(petal);
        }
        const lotusCore = markNamedPart(makeMesh(
            'lotus_glow_core',
            makeSmoothBlob(0.038, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: K.seed + 77 }),
            matGlow, false
        ));
        lotusCore.position.set(lx, 0.048, lz);
        animGroup.add(lotusCore);

        // Floating wooden water-lantern (asymmetric focal point + warm/cyan night light)
        const wx = 0.34;
        const wz = 0.22;
        const lanternBase = markNamedPart(makeMesh(
            'water_lantern_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.19, 0.032, 0.19, 0.008, 1, 2.5)),
            matWood
        ));
        lanternBase.position.set(wx, 0.006, wz);
        lanternBase.rotation.y = 0.38;
        animGroup.add(lanternBase);

        const lanternCore = markNamedPart(makeMesh(
            'water_lantern_glow',
            makeRoundedBox(0.115, 0.135, 0.115, 0.016, 1, 2.4),
            matGlow, false
        ));
        lanternCore.position.set(wx, 0.086, wz);
        lanternCore.rotation.y = 0.38;
        animGroup.add(lanternCore);

        const lanternCap = markNamedPart(makeMesh(
            'water_lantern_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.165, 0.028, 0.165, 0.008, 1, 2.5)),
            matWood
        ));
        lanternCap.position.set(wx, 0.162, wz);
        lanternCap.rotation.y = 0.38;
        animGroup.add(lanternCap);
    }

    // 6. Standard 2.0m modular sockets & analytical terrain collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_water', 'modular_floor'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_water', 'modular_floor'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_water_tile_main', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}