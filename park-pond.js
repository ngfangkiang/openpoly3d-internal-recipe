// Asset: park_pond | Pack: nature | OpenPoly3D V1.0 Recipe
// Miniature vinyl-chibi park pond diorama with recessed water basin, boulder waterfall, arched timber bridge, lantern & ornamental tree.
export const meta = {
    id: 'park_pond',
    name: 'Park Pond',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['water_feature', 'diorama_focal', 'night_lantern'],
    sceneTags: ['pond', 'park', 'water', 'nature', 'koi', 'bridge', 'garden', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_park', options: ['spring_park', 'autumn_koi', 'sakura_bloom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pondWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        hasFootbridge: { type: 'boolean', group: 'structure', default: true },
        hasLanternAndTree: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spring Park Pond', values: { season: 'spring_park', accentColor: '', pondWidth: 4.6, hasFootbridge: true, hasLanternAndTree: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Quiet Pocket Pool', values: { season: 'spring_park', accentColor: '', pondWidth: 4.0, hasFootbridge: false, hasLanternAndTree: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sakura Pond', values: { season: 'sakura_bloom', accentColor: '', pondWidth: 5.2, hasFootbridge: true, hasLanternAndTree: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Autumn', values: { season: 'autumn_koi', accentColor: '#FF9E2C', pondWidth: 4.9, hasFootbridge: true, hasLanternAndTree: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Sakura Bank', values: { season: 'sakura_bloom', accentColor: '#FF6FA5', pondWidth: 4.3, hasFootbridge: false, hasLanternAndTree: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['park_wooden_bench', 'stone_garden_lantern', 'weeping_willow_tree', 'park_fountain_plaza'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeSmoothBlob, makeImplicitBlob, makeTaperedTube, makeLatheProfile,
        makeBranchingTree, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_park', 'autumn_koi', 'sakura_bloom'], 'spring_park');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pondWidth = clamp(options.pondWidth, 4.0, 5.2, 4.6);
    const hasFootbridge = options.hasFootbridge !== undefined ? Boolean(options.hasFootbridge) : true;
    const hasLanternAndTree = options.hasLanternAndTree !== undefined ? Boolean(options.hasLanternAndTree) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, pondWidth, hasFootbridge, hasLanternAndTree, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_park: {
            grass: '#56A846', canopy: '#3B8C5A', lily: '#3E9A4E', lotus: '#FF85A2',
            water: '#4CB9D8', foam: '#E8F9FF', timber: '#9C6B3F', stone: '#7A828E',
            soil: '#6E4E34', glow: '#FF9E2C'
        },
        autumn_koi: {
            grass: '#7B9B42', canopy: '#D96B2B', lily: '#4D8A46', lotus: '#FFF0C2',
            water: '#3E9FB8', foam: '#E4F6FA', timber: '#7E4E2B', stone: '#707782',
            soil: '#5F432C', glow: '#FF9E2C'
        },
        sakura_bloom: {
            grass: '#5FB054', canopy: '#F49AC1', lily: '#45A35A', lotus: '#FFD1E3',
            water: '#58C4E2', foam: '#F0FBFF', timber: '#8D5B34', stone: '#838B96',
            soil: '#6A4C36', glow: '#FFB85C'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_park;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthW = pondWidth * S;
    const plinthD = 3.7 * S;
    const soilH = 0.22 * S;
    const bankH = 0.30 * S;
    const bankBorder = 0.56 * S;
    const recessD = 0.20 * S;
    const bankBotY = soilH - 0.02 * S;
    const plinthTopY = bankBotY + bankH;
    const basinFloorY = plinthTopY - recessD;
    const waterY = plinthTopY - 0.075 * S;

    const L = strictLayout({
        S, plinthW, plinthD, soilH, bankH, bankBorder, recessD,
        bankBotY, plinthTopY, basinFloorY, waterY,
        innerW: plinthW - bankBorder * 2,
        innerD: plinthD - bankBorder * 2,
        hasFootbridge, hasLanternAndTree
    });

    const matSoil = makeMat('mat_pond_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02 });
    const matSand = makeMat('mat_pond_bed', 'stone_mineral', { color: '#C9B18A', roughness: 0.88, metalness: 0.02 });
    const matStone = makeMat('mat_pond_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02 });
    const matGrass = makeMat('mat_pond_grass', 'primary_surface', { color: pal.grass, roughness: 0.82, metalness: 0.02 });
    const matBark = makeMat('mat_pond_bark', 'wood_natural', { color: '#6E4726', roughness: 0.86, metalness: 0.02, microKind: 'bark' });
    const matTimber = makeMat('mat_pond_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.02 });
    const matCanopy = makeMat('mat_pond_canopy', 'primary_surface', { color: pal.canopy, roughness: 0.62, metalness: 0.02 });
    const matLily = makeMat('mat_pond_lily', 'primary_surface', { color: pal.lily, roughness: 0.46, metalness: 0.03 });
    const matLotus = makeMat('mat_pond_lotus', 'cloth_accent', { color: pal.lotus, roughness: 0.42, metalness: 0.04 });
    const matKoiOrange = makeMat('mat_pond_koi_orange', 'organic_skin', { color: '#F25C2A', roughness: 0.36, metalness: 0.05 });
    const matKoiGold = makeMat('mat_pond_koi_gold', 'organic_skin', { color: '#FFD25A', roughness: 0.36, metalness: 0.05 });
    const matReed = makeMat('mat_pond_reed', 'primary_surface', { color: '#4B7F3D', roughness: 0.72, metalness: 0.02 });
    const matCattail = makeMat('mat_pond_cattail', 'secondary_trim', { color: '#5A3A22', roughness: 0.84, metalness: 0.02 });
    const matIron = makeMat('mat_pond_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_pond_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matFoam = makeMat('mat_pond_foam', 'secondary_trim', { color: pal.foam, roughness: 0.28, metalness: 0.04 });
    const matWater = makeMat('mat_pond_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.74, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pond_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_park;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pond_grass) matByName.mat_pond_grass.color.set(p.grass);
        if (matByName.mat_pond_canopy) matByName.mat_pond_canopy.color.set(p.canopy);
        if (matByName.mat_pond_lily) matByName.mat_pond_lily.color.set(p.lily);
        if (matByName.mat_pond_lotus) matByName.mat_pond_lotus.color.set(p.lotus);
        if (matByName.mat_pond_water) matByName.mat_pond_water.color.set(p.water);
        if (matByName.mat_pond_foam) matByName.mat_pond_foam.color.set(p.foam);
        if (matByName.mat_pond_timber) matByName.mat_pond_timber.color.set(p.timber);
        if (matByName.mat_pond_stone) matByName.mat_pond_stone.color.set(p.stone);
        if (matByName.mat_pond_soil) matByName.mat_pond_soil.color.set(p.soil);
        if (matByName.mat_pond_lantern_glow) {
            matByName.mat_pond_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_pond_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_pond_lantern_glow, g, 1.55);
        }
    });

    const soilBase = markNamedPart(makeMesh(
        'pond_soil_base',
        makeRoundedBox(L.plinthW + 0.12 * S, L.soilH, L.plinthD + 0.12 * S, 0.08 * S, 2, 2.35),
        matSoil
    ));
    soilBase.position.set(0, L.soilH * 0.5, 0);
    animGroup.add(soilBase);

    const grassBank = markNamedPart(makeMesh(
        'pond_grass_bank',
        makeRecessedPanel(L.plinthW, L.bankH, L.plinthD, L.bankBorder, L.recessD, 0.06 * S, { upAxis: '+y' }),
        matGrass
    ));
    grassBank.position.set(0, L.bankBotY + L.bankH * 0.5, 0);
    animGroup.add(grassBank);

    const pondBed = makeMesh(
        'pond_pebble_bed',
        makeRoundedBox(L.innerW - 0.04 * S, 0.05 * S, L.innerD - 0.04 * S, 0.015 * S, 1, 2.5, { flatAxes: ['y'] }),
        matSand
    );
    pondBed.position.set(0, L.basinFloorY + 0.025 * S, 0);
    animGroup.add(pondBed);

    const waterSurface = markNamedPart(makeMesh(
        'pond_water_surface',
        makeRoundedBox(L.innerW - 0.015 * S, 0.03 * S, L.innerD - 0.015 * S, 0.01 * S, 1, 2.6, { flatAxes: ['y'] }),
        matWater, false
    ));
    waterSurface.position.set(0, L.waterY, 0);
    animGroup.add(waterSurface);

    const rockRingCoords = [
        [-L.innerW * 0.48, -L.innerD * 0.36, 0.24], [L.innerW * 0.46, -L.innerD * 0.44, 0.22],
        [-L.innerW * 0.48, 0.12 * S, 0.20], [L.innerW * 0.48, 0.18 * S, 0.23],
        [-L.innerW * 0.36, L.innerD * 0.48, 0.21], [0.22 * S, L.innerD * 0.48, 0.19],
        [L.innerW * 0.44, L.innerD * 0.46, 0.24], [0.06 * S, -L.innerD * 0.48, 0.22],
        [-0.38 * S, -L.innerD * 0.48, 0.20], [0.58 * S, -L.innerD * 0.47, 0.18]
    ];
    for (let i = 0; i < rockRingCoords.length; i++) {
        const [rx, rz, rRad] = rockRingCoords[i];
        const rGeo = makeSmoothBlob(rRad * S, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, seed: 100 + i * 17
        });
        const rock = makeMesh(`pond_rim_rock_${i + 1}`, rGeo, matStone);
        rock.position.set(rx, L.plinthTopY + rRad * 0.22 * S, rz);
        rock.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        animGroup.add(rock);
    }

    const rockeryX = -L.plinthW * 0.30;
    const rockeryZ = -L.plinthD * 0.28;
    const rockeryGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.28 * S, 0], r: 0.54 * S },
        { op: 'add', pos: [-0.36 * S, 0.20 * S, 0.18 * S], r: 0.38 * S },
        { op: 'add', pos: [0.34 * S, 0.46 * S, -0.10 * S], r: 0.40 * S },
        { op: 'add', pos: [0.08 * S, 0.66 * S, -0.06 * S], r: 0.34 * S },
        { op: 'sub', pos: [0.24 * S, 0.50 * S, 0.26 * S], r: 0.16 * S }
    ], { resolution: 22, blend: 0.24, noiseAmp: 0.025, noiseFreq: 3.0, seed: 42 });
    const rockeryMesh = markNamedPart(makeMesh('pond_waterfall_rockery', rockeryGeo, matStone));
    rockeryMesh.position.set(rockeryX, L.plinthTopY - 0.06 * S, rockeryZ);
    animGroup.add(rockeryMesh);

    const spoutPts = [
        [rockeryX + 0.20 * S, L.plinthTopY + 0.46 * S, rockeryZ + 0.16 * S],
        [rockeryX + 0.34 * S, L.plinthTopY + 0.36 * S, rockeryZ + 0.36 * S],
        [rockeryX + 0.44 * S, L.plinthTopY + 0.14 * S, rockeryZ + 0.52 * S],
        [rockeryX + 0.48 * S, L.waterY - 0.02 * S, rockeryZ + 0.60 * S]
    ];
    const waterfallMesh = markNamedPart(makeMesh(
        'pond_waterfall_stream',
        makeTaperedTube(spoutPts, [0.08 * S, 0.11 * S, 0.14 * S, 0.17 * S], 12, 8, { profile: 'ribbon', aspect: 0.35 }),
        matWater, false
    ));
    animGroup.add(waterfallMesh);

    const foamRingGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.26 * S, 0.025 * S], [0.20 * S, 0.045 * S], [0, 0.03 * S]
    ], 14);
    const foamSplash = makeMesh('pond_waterfall_foam', foamRingGeo, matFoam, false);
    foamSplash.position.set(rockeryX + 0.48 * S, L.waterY + 0.006 * S, rockeryZ + 0.60 * S);
    animGroup.add(foamSplash);

    const makeLilyPts = (rPad) => {
        const pts = [[0, 0]];
        for (let k = 0; k <= 12; k++) {
            const ang = 0.28 + (k / 12) * (Math.PI * 2 - 0.56);
            pts.push([Math.cos(ang) * rPad, Math.sin(ang) * rPad]);
        }
        return pts;
    };
    const lilyDefs = [
        [-0.85 * S, 0.38 * S, 0.24 * S, 0.5, true],
        [-0.42 * S, 0.62 * S, 0.18 * S, 2.1, false],
        [0.52 * S, -0.44 * S, 0.25 * S, 3.8, true],
        [0.92 * S, -0.18 * S, 0.17 * S, 1.2, false],
        [-0.12 * S, -0.58 * S, 0.20 * S, 4.9, false],
        [0.78 * S, 0.56 * S, 0.22 * S, 5.4, true]
    ];
    for (let i = 0; i < lilyDefs.length; i++) {
        const [lx, lz, rPad, rotY, hasFlower] = lilyDefs[i];
        const pad = makeMesh(
            `pond_lily_pad_${i + 1}`,
            makeBeveledExtrude(makeLilyPts(rPad), 0.026 * S, 0.008 * S, { axis: 'y', bevelSegments: 2 }),
            matLily
        );
        pad.position.set(lx, L.waterY + 0.012 * S, lz);
        pad.rotation.y = rotY;
        animGroup.add(pad);
        if (hasFlower) {
            const lotus = makeMesh(
                `pond_lotus_bloom_${i + 1}`,
                makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.2, seed: 30 + i }),
                matLotus
            );
            lotus.position.set(lx, L.waterY + 0.065 * S, lz);
            animGroup.add(lotus);
            const stamen = makeMesh(
                `pond_lotus_core_${i + 1}`,
                makeSmoothBlob(0.032 * S, { wSeg: 6, hSeg: 5, amp: 0.05 }),
                matKoiGold
            );
            stamen.position.set(lx, L.waterY + 0.10 * S, lz);
            animGroup.add(stamen);
        }
    }

    const koiConfigs = [
        { x: -0.22 * S, z: 0.14 * S, ry: 0.65, mat: matKoiOrange },
        { x: 0.34 * S, z: -0.08 * S, ry: -2.25, mat: matKoiGold },
        { x: 0.18 * S, z: 0.42 * S, ry: -0.85, mat: matKoiOrange }
    ];
    const koiBodyGeo = makeTaperedTube(
        [[0, 0, -0.16 * S], [0, 0, -0.04 * S], [0, 0, 0.08 * S], [0, 0, 0.16 * S]],
        [0.014 * S, 0.046 * S, 0.052 * S, 0.022 * S], 8, 8, { profile: 'round' }
    );
    const koiTailGeo = makeBeveledExtrude([[0, 0], [-0.07 * S, 0.05 * S], [-0.09 * S, 0], [-0.07 * S, -0.05 * S]], 0.014 * S, 0.004 * S, { axis: 'x' });
    for (let i = 0; i < koiConfigs.length; i++) {
        const kc = koiConfigs[i];
        const koi = makeMesh(`pond_koi_${i + 1}`, koiBodyGeo, kc.mat);
        koi.position.set(kc.x, L.waterY - 0.055 * S, kc.z);
        koi.rotation.y = kc.ry;
        const tail = makeMesh(`pond_koi_tail_${i + 1}`, koiTailGeo, kc.mat);
        tail.position.set(0, 0, -0.15 * S);
        koi.add(tail);
        animGroup.add(koi);
    }
    koiBodyGeo.dispose();
    koiTailGeo.dispose();

    const reedClusters = [
        [-L.innerW * 0.46, L.innerD * 0.36],
        [L.innerW * 0.45, -L.innerD * 0.28],
        [-L.innerW * 0.22, -L.innerD * 0.45]
    ];
    for (let c = 0; c < reedClusters.length; c++) {
        const [cx, cz] = reedClusters[c];
        for (let r = 0; r < 3; r++) {
            const ox = (r - 1) * 0.09 * S;
            const oz = ((r % 2) - 0.5) * 0.08 * S;
            const hReed = (0.58 + r * 0.12) * S;
            const leanX = (rand() - 0.5) * 0.14 * S;
            const stalk = makeMesh(
                `pond_reed_${c + 1}_${r + 1}`,
                makeTaperedTube([[cx + ox, L.plinthTopY - 0.04 * S, cz + oz], [cx + ox + leanX * 0.5, L.plinthTopY + hReed * 0.55, cz + oz], [cx + ox + leanX, L.plinthTopY + hReed, cz + oz]], [0.018 * S, 0.013 * S, 0.008 * S], 6, 6),
                matReed
            );
            animGroup.add(stalk);
            if (r === 1) {
                const head = makeMesh(
                    `pond_cattail_${c + 1}`,
                    makeRoundedBox(0.044 * S, 0.16 * S, 0.044 * S, 0.02 * S, 1, 2.5),
                    matCattail
                );
                head.position.set(cx + ox + leanX * 0.86, L.plinthTopY + hReed * 0.82, cz + oz);
                animGroup.add(head);
            }
        }
    }

    for (let s = 0; s < 3; s++) {
        const stStone = makeMesh(
            `pond_step_stone_${s + 1}`,
            makeRoundedBox((0.46 - s * 0.04) * S, 0.07 * S, 0.30 * S, 0.03 * S, 2, 2.3),
            matStone
        );
        stStone.position.set((-0.48 + s * 0.48) * S, L.plinthTopY + 0.02 * S, L.plinthD * 0.5 - 0.28 * S);
        stStone.rotation.y = (rand() - 0.5) * 0.18;
        animGroup.add(stStone);
    }

    const signX = -L.plinthW * 0.36;
    const signZ = L.plinthD * 0.5 - 0.30 * S;
    const signPost = makeMesh('pond_sign_post', makeRoundedBox(0.09 * S, 0.62 * S, 0.09 * S, 0.02 * S, 1, 2.5), matTimber);
    signPost.position.set(signX, L.plinthTopY + 0.28 * S, signZ);
    animGroup.add(signPost);
    const signPlaque = markNamedPart(makeMesh('pond_info_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.06 * S, 0.018 * S, 2, 2.5)), matTimber));
    signPlaque.position.set(signX, L.plinthTopY + 0.56 * S, signZ + 0.02 * S);
    signPlaque.rotation.x = -0.32;
    animGroup.add(signPlaque);

    const signDecalMat = makeCanvasDecal('mat_pond_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3B8C5A';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#2E6F40';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PARK POND', w * 0.5, h * 0.46, w - 72);
        ctx2d.fillStyle = '#5A3A22';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('KOI & LOTUS', w * 0.5, h * 0.74, w - 80);
    }, { width: 512, height: 320, roughness: 0.42, metalness: 0.04 });
    mountSurfaceDecal('pond_sign_face', signPlaque, signDecalMat, [0.48 * S, 0.27 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: signPlaque });

    const bridgeNodes = [];
    if (L.hasFootbridge) {
        const spanHalfX = L.innerW * 0.5 + 0.24 * S;
        const bridgeZ = 0.08 * S;
        const bridgeW = 0.92 * S;
        const archLift = 0.44 * S;
        const evalArchY = (x) => {
            const u = x / spanHalfX;
            return L.plinthTopY + 0.02 * S + archLift * (1 - u * u);
        };

        for (const sz of [-1, 1]) {
            const bz = bridgeZ + sz * (bridgeW * 0.42);
            const archPts = [];
            for (let k = 0; k <= 8; k++) {
                const ax = -spanHalfX + (k / 8) * spanHalfX * 2;
                archPts.push([ax, evalArchY(ax) - 0.05 * S, bz]);
            }
            const stringer = markNamedPart(makeMesh(
                `pond_bridge_arch_${sz > 0 ? 'f' : 'b'}`,
                makeTaperedTube(archPts, 0.075 * S, 14, 8, { profile: 'rect', aspect: 1.35 }),
                matTimber
            ));
            animGroup.add(stringer);
            bridgeNodes.push(stringer);
        }

        const plankCount = 9;
        const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.06 * S, bridgeW + 0.08 * S, 0.015 * S, 1, 2.4));
        for (let p = 0; p < plankCount; p++) {
            const t = (p + 0.5) / plankCount;
            const px = -spanHalfX + t * spanHalfX * 2;
            const py = evalArchY(px);
            const slope = Math.atan2(-2 * archLift * (px / (spanHalfX * spanHalfX)), 1);
            const plank = makeMesh(`pond_bridge_plank_${p + 1}`, plankGeo, matTimber);
            plank.position.set(px, py + 0.01 * S, bridgeZ);
            plank.rotation.z = slope + (rand() - 0.5) * 0.025;
            animGroup.add(plank);
            bridgeNodes.push(plank);
        }
        plankGeo.dispose();

        const postXs = [-spanHalfX * 0.88, 0, spanHalfX * 0.88];
        const postH = 0.56 * S;
        for (const sz of [-1, 1]) {
            const rz = bridgeZ + sz * (bridgeW * 0.46);
            const railPts = [];
            for (let pi = 0; pi < postXs.length; pi++) {
                const px = postXs[pi];
                const py = evalArchY(px);
                const post = makeMesh(
                    `pond_bridge_post_${sz > 0 ? 'f' : 'b'}_${pi + 1}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, postH, 0.11 * S, 0.02 * S, 1, 2.5)),
                    matTimber
                );
                post.position.set(px, py + postH * 0.5 - 0.03 * S, rz);
                animGroup.add(post);
                bridgeNodes.push(post);

                const cap = makeMesh(
                    `pond_bridge_cap_${sz > 0 ? 'f' : 'b'}_${pi + 1}`,
                    makeRoundedBox(0.14 * S, 0.05 * S, 0.14 * S, 0.015 * S, 1, 2.5),
                    matBrass
                );
                cap.position.set(px, py + postH - 0.01 * S, rz);
                animGroup.add(cap);
                railPts.push([px, py + postH - 0.07 * S, rz]);
            }
            const handrail = makeMesh(
                `pond_bridge_rail_${sz > 0 ? 'f' : 'b'}`,
                makeTaperedTube(railPts, 0.038 * S, 10, 8, { profile: 'round' }),
                matTimber
            );
            animGroup.add(handrail);
            bridgeNodes.push(handrail);

            for (const bx of [-spanHalfX * 0.44, spanHalfX * 0.44]) {
                const by = evalArchY(bx);
                makeStrutBetween(
                    `pond_bridge_baluster_${sz > 0 ? 'f' : 'b'}_${bx > 0 ? 'r' : 'l'}`,
                    [bx, by, rz], [bx, by + postH - 0.07 * S, rz],
                    0.024 * S, matTimber, { parent: animGroup, embed: 0.02 * S }
                );
            }
        }
    }

    const treeNodes = [];
    if (L.hasLanternAndTree) {
        const lampX = L.plinthW * 0.5 - 0.30 * S;
        const lampZ = L.plinthD * 0.5 - 0.30 * S;
        const lampBase = makeMesh('pond_lantern_pedestal', makeRoundedBox(0.32 * S, 0.22 * S, 0.32 * S, 0.04 * S, 2, 2.4), matStone);
        lampBase.position.set(lampX, L.plinthTopY + 0.08 * S, lampZ);
        animGroup.add(lampBase);

        const lampPole = markNamedPart(makeMesh(
            'pond_lantern_post',
            makeLatheProfile([
                [0, 0], [0.08 * S, 0], [0.065 * S, 0.22 * S], [0.042 * S, 1.38 * S], [0.06 * S, 1.48 * S], [0, 1.50 * S]
            ], 10),
            matIron
        ));
        lampPole.position.set(lampX, L.plinthTopY + 0.16 * S, lampZ);
        animGroup.add(lampPole);

        const lanternY = L.plinthTopY + 1.72 * S;
        const lanternCore = markNamedPart(makeMesh(
            'pond_lantern_glass',
            makeLatheProfile([
                [0, -0.14 * S], [0.11 * S, -0.14 * S], [0.15 * S, 0.04 * S], [0.12 * S, 0.15 * S], [0, 0.15 * S]
            ], 6),
            matGlow, false
        ));
        lanternCore.position.set(lampX, lanternY, lampZ);
        animGroup.add(lanternCore);

        const lanternRoof = makeMesh(
            'pond_lantern_roof',
            makeLatheProfile([
                [0, 0], [0.22 * S, 0], [0.14 * S, 0.10 * S], [0.04 * S, 0.18 * S], [0, 0.22 * S]
            ], 6),
            matIron
        );
        lanternRoof.position.set(lampX, lanternY + 0.13 * S, lampZ);
        animGroup.add(lanternRoof);

        const lanternFinial = makeMesh('pond_lantern_finial', makeSmoothBlob(0.045 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matBrass);
        lanternFinial.position.set(lampX, lanternY + 0.36 * S, lampZ);
        animGroup.add(lanternFinial);

        const treeX = L.plinthW * 0.5 - 0.34 * S;
        const treeZ = -L.plinthD * 0.5 + 0.34 * S;
        const treeRes = makeBranchingTree('pond_ornamental_tree', matBark, {
            trunkHeight: 1.55 * S, baseRadius: 0.15 * S, rootFlare: 1.6,
            branchCount: 4, subBranches: 1, lean: 0.14, seed: 73
        });
        treeRes.group.position.set(treeX, L.plinthTopY - 0.04 * S, treeZ);
        animGroup.add(treeRes.group);
        treeNodes.push(treeRes.group);

        const puffDefs = [
            [0, 0.18 * S, 0, 0.62 * S, 1.25, 0.78, 1.18],
            [-0.44 * S, -0.04 * S, 0.22 * S, 0.46 * S, 1.15, 0.75, 1.10],
            [0.36 * S, 0.02 * S, -0.24 * S, 0.44 * S, 1.18, 0.76, 1.12],
            [0.18 * S, 0.38 * S, 0.16 * S, 0.38 * S, 1.10, 0.80, 1.10]
        ];
        for (let ci = 0; ci < puffDefs.length; ci++) {
            const [dx, dy, dz, rPuff, sx, sy, sz] = puffDefs[ci];
            const puff = makeMesh(
                `pond_tree_canopy_${ci + 1}`,
                makeSmoothBlob(rPuff, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 210 + ci * 19 }),
                matCanopy
            );
            puff.position.set(
                treeX + treeRes.canopyCenter[0] + dx,
                L.plinthTopY - 0.04 * S + treeRes.canopyCenter[1] + dy,
                treeZ + treeRes.canopyCenter[2] + dz
            );
            animGroup.add(puff);
            treeNodes.push(puff);
        }
    }

    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.plinthD * 0.5 - 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, L.waterY + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([soilBase, grassBank], { name: 'col_pond_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(rockeryMesh, { name: 'col_pond_rockery', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (bridgeNodes.length > 0) {
        addAutoCollider(bridgeNodes, { name: 'col_pond_bridge', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }
    if (treeNodes.length > 0) {
        addAutoCollider(treeNodes, { name: 'col_pond_tree', type: 'box', parentNode: animGroup, layer: 'foliage' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}