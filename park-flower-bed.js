// Asset: park_flower_bed | Pack: nature | OpenPoly3D V1.0 Recipe
// Raised vinyl-chibi park flower bed with stepped stone curb, layered cloud-puff foliage,
// sculpted multi-tier blooms, botanical plaque, and optional rear timber trellis + park bollard lantern.

export const meta = {
    id: 'park_flower_bed',
    name: 'Park Flower Bed',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['park_decor', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['park', 'flower_bed', 'planter', 'garden', 'nature', 'botanical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spring_tulip', options: ['spring_tulip', 'autumn_marigold', 'lavender_herb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedWidth: { type: 'number', group: 'proportion', default: 2.2, min: 1.6, max: 2.8, step: 0.3 },
        hasBorderTrellisAndLantern: { type: 'boolean', group: 'structure', default: true },
        bloomDensity: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'overflowing'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spring Tulip Bed',
            values: { colorway: 'spring_tulip', accentColor: '', bedWidth: 2.2, hasBorderTrellisAndLantern: true, bloomDensity: 'lush', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Pocket Bed',
            values: { colorway: 'spring_tulip', accentColor: '', bedWidth: 1.6, hasBorderTrellisAndLantern: false, bloomDensity: 'sparse', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Lavender Promenade',
            values: { colorway: 'lavender_herb', accentColor: '', bedWidth: 2.8, hasBorderTrellisAndLantern: true, bloomDensity: 'overflowing', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Garden',
            values: { colorway: 'autumn_marigold', accentColor: '#FF9E2C', bedWidth: 2.5, hasBorderTrellisAndLantern: true, bloomDensity: 'overflowing', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Marigold Island',
            values: { colorway: 'autumn_marigold', accentColor: '#FFD166', bedWidth: 2.5, hasBorderTrellisAndLantern: false, bloomDensity: 'overflowing', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['park_wooden_bench', 'park_cast_iron_lamp', 'garden_stone_fountain', 'park_wooden_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeSmoothBlob,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spring_tulip', 'autumn_marigold', 'lavender_herb'], 'spring_tulip');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedWidth = clamp(options.bedWidth, 1.6, 2.8, 2.2);
    const hasBorderTrellisAndLantern = options.hasBorderTrellisAndLantern !== undefined ? Boolean(options.hasBorderTrellisAndLantern) : true;
    const bloomDensity = pick(options.bloomDensity, ['sparse', 'lush', 'overflowing'], 'lush');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedWidth, hasBorderTrellisAndLantern, bloomDensity, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        spring_tulip: {
            stone: '#8B939E', stoneCap: '#A5ADB8', soil: '#523B2B',
            foliageDeep: '#2F7343', foliageBright: '#56A846',
            petalA: '#E84A5F', petalB: '#FFB74D', stamen: '#FFE066',
            wood: '#8C5E36', glow: '#FF9E2C', plaqueBg: '#3D5A45'
        },
        autumn_marigold: {
            stone: '#887F76', stoneCap: '#A69C90', soil: '#4C3626',
            foliageDeep: '#3E6B38', foliageBright: '#729A3E',
            petalA: '#F26B2E', petalB: '#F7B538', stamen: '#6A3218',
            wood: '#6E4726', glow: '#FF9E2C', plaqueBg: '#5C3A21'
        },
        lavender_herb: {
            stone: '#9096A0', stoneCap: '#B0B6C0', soil: '#4E3D31',
            foliageDeep: '#3D7A5E', foliageBright: '#67AD84',
            petalA: '#8D6FD1', petalB: '#E88AC2', stamen: '#FFF1A8',
            wood: '#9C734B', glow: '#FFD166', plaqueBg: '#463F66'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.spring_tulip;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (bedWidth + 0.34) * S,
        plinthH: 0.09 * S,
        plinthD: 1.46 * S,
        curbW: bedWidth * S,
        curbH: 0.28 * S,
        curbD: 1.14 * S,
        curbThick: 0.14 * S,
        curbTopY: (0.09 + 0.28 - 0.015) * S,
        innerW: (bedWidth - 0.28) * S,
        innerD: (1.14 - 0.28) * S,
        soilY: (0.09 + 0.24) * S,
        trellisH: 1.06 * S,
        lanternH: 0.68 * S,
        plaqueW: 0.34 * S,
        plaqueH: 0.20 * S,
        plaqueD: 0.04 * S
    });

    const matStone = makeMat('mat_bed_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneCap = makeMat('mat_bed_stone_cap', 'stone_mineral', {
        color: pal.stoneCap, roughness: 0.82, metalness: 0.02, microKind: 'stone'
    });
    const matSoil = makeMat('mat_bed_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.0, microKind: 'stone'
    });
    const matFoliageDeep = makeMat('mat_bed_foliage_deep', 'primary_surface', {
        color: pal.foliageDeep, roughness: 0.56, metalness: 0.02
    });
    const matFoliageBright = makeMat('mat_bed_foliage_bright', 'primary_surface', {
        color: pal.foliageBright, roughness: 0.48, metalness: 0.02
    });
    const matPetalA = makeMat('mat_bed_petal_a', 'primary_surface', {
        color: pal.petalA, roughness: 0.42, metalness: 0.03
    });
    const matPetalB = makeMat('mat_bed_petal_b', 'secondary_trim', {
        color: pal.petalB, roughness: 0.44, metalness: 0.03
    });
    const matStamen = makeMat('mat_bed_stamen', 'secondary_trim', {
        color: pal.stamen, roughness: 0.34, metalness: 0.10
    });
    const matWood = makeMat('mat_bed_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matTerracotta = makeMat('mat_bed_terracotta', 'stone_mineral', {
        color: '#C96A44', roughness: 0.78, metalness: 0.02
    });
    const matIron = makeMat('mat_bed_iron', 'metal_hardware', {
        color: '#383F49', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_bed_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_bed_lantern_glass', 'glass_clear', {
        color: '#DDF2FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false
    });
    const matGlow = makeMat('mat_bed_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spring_tulip;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bed_stone) matByName.mat_bed_stone.color.set(p.stone);
        if (matByName.mat_bed_stone_cap) matByName.mat_bed_stone_cap.color.set(p.stoneCap);
        if (matByName.mat_bed_soil) matByName.mat_bed_soil.color.set(p.soil);
        if (matByName.mat_bed_foliage_deep) matByName.mat_bed_foliage_deep.color.set(p.foliageDeep);
        if (matByName.mat_bed_foliage_bright) matByName.mat_bed_foliage_bright.color.set(p.foliageBright);
        if (matByName.mat_bed_petal_a) matByName.mat_bed_petal_a.color.set(p.petalA);
        if (matByName.mat_bed_petal_b) matByName.mat_bed_petal_b.color.set(p.petalB);
        if (matByName.mat_bed_stamen) matByName.mat_bed_stamen.color.set(p.stamen);
        if (matByName.mat_bed_wood) matByName.mat_bed_wood.color.set(p.wood);
        if (matByName.mat_bed_lantern_glow) {
            matByName.mat_bed_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_bed_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_bed_lantern_glow, g, 1.55);
        }
    });

    const bedBaseGroup = makeGroup('flower_bed_base_group');
    animGroup.add(bedBaseGroup);

    const plinth = markNamedPart(makeMesh(
        'bed_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.035 * S, 2, 2.45)),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    bedBaseGroup.add(plinth);

    const curbCenterY = L.plinthH - 0.015 * S + L.curbH * 0.5;
    const curbWallLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW - 0.08 * S, L.curbH, L.curbThick, 0.03 * S, 2, 2.45, 0.96));
    const curbWallSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbThick, L.curbH - 0.012 * S, L.curbD - L.curbThick * 1.4, 0.028 * S, 2, 2.45, 0.96));
    for (const [tag, sz] of [['front', 1], ['back', -1]]) {
        const cw = markNamedPart(makeMesh(`curb_wall_${tag}`, curbWallLongGeo, matStone));
        cw.position.set(0, curbCenterY, sz * (L.curbD * 0.5 - L.curbThick * 0.5));
        bedBaseGroup.add(cw);
    }
    for (const [tag, sx] of [['left', 1], ['right', -1]]) {
        const cs = markNamedPart(makeMesh(`curb_wall_${tag}`, curbWallSideGeo, matStone));
        cs.position.set(sx * (L.curbW * 0.5 - L.curbThick * 0.5), curbCenterY - 0.006 * S, 0);
        bedBaseGroup.add(cs);
    }
    curbWallLongGeo.dispose();
    curbWallSideGeo.dispose();

    const copingH = 0.068 * S;
    const copingY = L.curbTopY + copingH * 0.42;
    const copingLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW - 0.16 * S, copingH, L.curbThick + 0.036 * S, 0.024 * S, 2, 2.45));
    const copingSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbThick + 0.036 * S, copingH - 0.010 * S, L.curbD - 0.24 * S, 0.022 * S, 2, 2.45));
    for (const [tag, sz] of [['front', 1], ['back', -1]]) {
        const cap = makeMesh(`curb_coping_${tag}`, copingLongGeo, matStoneCap);
        cap.position.set(0, copingY, sz * (L.curbD * 0.5 - L.curbThick * 0.5));
        bedBaseGroup.add(cap);
    }
    for (const [tag, sx] of [['left', 1], ['right', -1]]) {
        const cap = makeMesh(`curb_coping_${tag}`, copingSideGeo, matStoneCap);
        cap.position.set(sx * (L.curbW * 0.5 - L.curbThick * 0.5), copingY - 0.005 * S, 0);
        bedBaseGroup.add(cap);
    }
    copingLongGeo.dispose();
    copingSideGeo.dispose();

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.curbH + copingH + 0.025 * S, 0.22 * S, 0.036 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const c = makeMesh(`curb_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matStoneCap);
            c.position.set(sx * (L.curbW * 0.5 - 0.07 * S), L.plinthH - 0.012 * S + (L.curbH + copingH + 0.025 * S) * 0.5, sz * (L.curbD * 0.5 - 0.07 * S));
            bedBaseGroup.add(c);
        }
    }
    cornerGeo.dispose();

    const soilBase = markNamedPart(makeMesh(
        'soil_bed_slab',
        makeRoundedBox(L.innerW + 0.04 * S, L.curbH - 0.04 * S, L.innerD + 0.04 * S, 0.04 * S, 2, 2.4),
        matSoil
    ));
    soilBase.position.set(0, L.plinthH + (L.curbH - 0.04 * S) * 0.5, 0);
    bedBaseGroup.add(soilBase);

    const soilMound = markNamedPart(makeMesh(
        'soil_mound_crown',
        makeSmoothBlob(0.5 * S, { wSeg: 16, hSeg: 10, amp: 0.055, freq: 2.6, scaleX: (L.innerW / S) * 0.94, scaleY: 0.34, scaleZ: (L.innerD / S) * 0.92, seed: 11 }),
        matSoil
    ));
    soilMound.position.set(0, L.soilY + 0.03 * S, 0);
    bedBaseGroup.add(soilMound);

    const hoopCount = Math.max(3, Math.round(bedWidth / 0.52));
    const hoopSpan = (L.curbW - 0.42 * S) / hoopCount;
    const hoopBaseY = copingY + copingH * 0.36;
    const hoopPts = [];
    for (let k = 0; k <= 8; k++) {
        const u = k / 8;
        const hx = -hoopSpan * 0.44 + u * hoopSpan * 0.88;
        const hy = Math.sin(u * Math.PI) * 0.13 * S;
        hoopPts.push([hx, hy, 0]);
    }
    const hoopGeo = makeTaperedTube(hoopPts, 0.013 * S, 10, 6, { capEnds: true });
    for (const sz of [1, -1]) {
        const hz = sz * (L.curbD * 0.5 - L.curbThick * 0.5);
        for (let hi = 0; hi < hoopCount; hi++) {
            const cx = -((hoopCount - 1) * 0.5) * hoopSpan + hi * hoopSpan;
            const hoop = makeMesh(`border_hoop_${sz > 0 ? 'f' : 'b'}_${hi + 1}`, hoopGeo, matIron);
            hoop.position.set(cx, hoopBaseY, hz);
            bedBaseGroup.add(hoop);
        }
    }
    hoopGeo.dispose();

    const bushCount = bloomDensity === 'sparse' ? 3 : (bloomDensity === 'overflowing' ? 6 : 4);
    const bushGeoA = makeSmoothBlob(0.24 * S, { wSeg: 12, hSeg: 9, amp: 0.12, freq: 3.1, scaleX: 1.25, scaleY: 0.86, scaleZ: 1.12, seed: 23 });
    const bushGeoB = makeSmoothBlob(0.19 * S, { wSeg: 11, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.18, scaleY: 0.82, scaleZ: 1.15, seed: 37 });
    for (let bi = 0; bi < bushCount; bi++) {
        const frac = bushCount === 1 ? 0.5 : bi / (bushCount - 1);
        const bx = (-0.38 + frac * 0.76) * L.innerW;
        const bz = (bi % 2 === 0 ? -0.22 : -0.06) * L.innerD + (rand() - 0.5) * 0.06 * S;
        const bush = makeMesh(`foliage_bush_${bi + 1}`, bi % 2 === 0 ? bushGeoA : bushGeoB, bi % 2 === 0 ? matFoliageDeep : matFoliageBright);
        bush.position.set(bx, L.soilY + 0.16 * S, bz);
        bush.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(bush);
    }
    bushGeoA.dispose();
    bushGeoB.dispose();

    const cupLatheGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0.008 * S],
        [0.068 * S, 0.045 * S],
        [0.088 * S, 0.105 * S],
        [0.072 * S, 0.145 * S],
        [0.046 * S, 0.125 * S],
        [0.028 * S, 0.065 * S],
        [0, 0.055 * S]
    ], 12);
    const rosetteGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 4.5, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.15, seed: 51 });
    const stamenGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.9, scaleZ: 1.0, seed: 61 });
    const leafGeo = makeSmoothBlob(0.075 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.65, scaleY: 0.24, scaleZ: 1.65, seed: 71 });
    const stemGeo = makeTaperedTube([[0, -0.04 * S, 0], [0.015 * S, 0.11 * S, 0.01 * S], [0, 0.24 * S, 0]], [0.016 * S, 0.013 * S, 0.011 * S], 8, 6, { capEnds: true });

    const rows = bloomDensity === 'sparse' ? 2 : 3;
    const cols = bloomDensity === 'sparse' ? Math.max(3, Math.round(bedWidth * 1.6)) : (bloomDensity === 'overflowing' ? Math.round(bedWidth * 2.6) : Math.round(bedWidth * 2.1));
    let flowerIdx = 0;
    for (let r = 0; r < rows; r++) {
        const rowFrac = rows === 1 ? 0.5 : r / (rows - 1);
        const rowZ = (0.34 - rowFrac * 0.60) * L.innerD;
        const rowCols = r % 2 === 1 ? Math.max(2, cols - 1) : cols;
        for (let c = 0; c < rowCols; c++) {
            const colFrac = rowCols === 1 ? 0.5 : c / (rowCols - 1);
            const fx = (-0.42 + colFrac * 0.84) * L.innerW + (rand() - 0.5) * 0.08 * S;
            const fz = rowZ + (rand() - 0.5) * 0.07 * S;
            if (fx < -L.innerW * 0.26 && fz > L.innerD * 0.18) continue;

            flowerIdx += 1;
            const stemHScale = 0.85 + (1 - rowFrac) * 0.15 + rand() * 0.32;
            const baseY = L.soilY + 0.08 * S + (1 - Math.abs(fz) / (L.innerD * 0.6)) * 0.05 * S;
            const yaw = rand() * Math.PI * 2;
            const tiltX = (rand() - 0.5) * 0.16;
            const tiltZ = (rand() - 0.5) * 0.16;

            const stem = makeMesh(`flower_stem_${flowerIdx}`, stemGeo, matFoliageDeep);
            stem.position.set(fx, baseY, fz);
            stem.rotation.set(tiltX, yaw, tiltZ);
            stem.scale.set(1, stemHScale, 1);
            animGroup.add(stem);

            const isPrimaryPetal = (flowerIdx % 3 !== 0);
            const headY = baseY + 0.23 * S * stemHScale;
            const head = makeMesh(
                `flower_bloom_${flowerIdx}`,
                isPrimaryPetal ? cupLatheGeo : rosetteGeo,
                isPrimaryPetal ? matPetalA : matPetalB
            );
            head.position.set(fx + Math.sin(tiltZ) * 0.02 * S, headY, fz + Math.sin(tiltX) * 0.02 * S);
            head.rotation.set(tiltX * 1.15, yaw, tiltZ * 1.15);
            animGroup.add(head);

            const stamen = makeMesh(`flower_stamen_${flowerIdx}`, stamenGeo, matStamen);
            stamen.position.set(head.position.x, headY + (isPrimaryPetal ? 0.078 * S : 0.032 * S), head.position.z);
            animGroup.add(stamen);

            if (flowerIdx % 2 === 0) {
                const leaf = makeMesh(`flower_leaf_${flowerIdx}`, leafGeo, matFoliageBright);
                leaf.position.set(fx + Math.cos(yaw) * 0.05 * S, baseY + 0.08 * S, fz + Math.sin(yaw) * 0.05 * S);
                leaf.rotation.set(-0.35, yaw, 0);
                animGroup.add(leaf);
            }
        }
    }
    cupLatheGeo.dispose();
    rosetteGeo.dispose();
    stamenGeo.dispose();
    leafGeo.dispose();
    stemGeo.dispose();

    const pebbleGeo = makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.3, scaleY: 0.62, scaleZ: 1.0, seed: 83 });
    for (const [pi, px, pz] of [
        [1, -L.innerW * 0.18, L.innerD * 0.34],
        [2, L.innerW * 0.12, L.innerD * 0.36],
        [3, L.innerW * 0.32, L.innerD * 0.26]
    ]) {
        const peb = makeMesh(`garden_pebble_${pi}`, pebbleGeo, matStoneCap);
        peb.position.set(px, L.soilY + 0.08 * S, pz);
        peb.rotation.set(0.05, pi * 1.1, -0.04);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const signX = -L.innerW * 0.34;
    const signZ = L.innerD * 0.30;
    const signBaseY = L.soilY + 0.06 * S;
    for (const dx of [-0.10 * S, 0.10 * S]) {
        makeStrutBetween(
            `plaque_post_${dx > 0 ? 'l' : 'r'}`,
            [signX + dx, signBaseY - 0.05 * S, signZ],
            [signX + dx, signBaseY + 0.28 * S, signZ],
            0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S }
        );
    }
    const plaqueBoard = markNamedPart(makeMesh(
        'botanical_plaque_board',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.014 * S, 2, 2.5)),
        matWood
    ));
    plaqueBoard.position.set(signX, signBaseY + 0.30 * S, signZ);
    animGroup.add(plaqueBoard);

    const plaqueDecalMat = makeCanvasDecal('mat_botanical_plaque_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.plaqueBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PARK FLORA', w * 0.5, h * 0.38, w - 72);
        ctx2d.fillStyle = '#F2C96B';
        ctx2d.font = 'bold 34px sans-serif';
        const subLabel = colorway === 'autumn_marigold' ? 'AUTUMN MARIGOLD' : (colorway === 'lavender_herb' ? 'LAVENDER HERB' : 'SPRING TULIP');
        ctx2d.fillText(subLabel, w * 0.5, h * 0.68, w - 72);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.14 });
    mountSurfaceDecal('botanical_plaque_face', plaqueBoard, plaqueDecalMat, [L.plaqueW * 0.88, L.plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const potX = clamp(-L.curbW * 0.5 + 0.14 * S, -L.plinthW * 0.5 + 0.14 * S, L.plinthW * 0.5 - 0.14 * S, -L.curbW * 0.42);
    const potZ = clamp(L.curbD * 0.5 + 0.06 * S, -L.plinthD * 0.5 + 0.14 * S, L.plinthD * 0.5 - 0.14 * S, L.curbD * 0.5 + 0.06 * S);
    const potMesh = markNamedPart(makeMesh(
        'terracotta_accent_pot',
        makeLatheProfile([
            [0, 0], [0.08 * S, 0], [0.115 * S, 0.15 * S], [0.125 * S, 0.165 * S],
            [0.125 * S, 0.21 * S], [0.098 * S, 0.21 * S], [0.092 * S, 0.16 * S], [0, 0.15 * S]
        ], 14),
        matTerracotta
    ));
    potMesh.position.set(potX, L.plinthH - 0.012 * S, potZ);
    const potSprout = makeMesh('terracotta_pot_sprout', makeSmoothBlob(0.088 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1, seed: 97 }), matFoliageBright);
    potSprout.position.set(potX, L.plinthH + 0.19 * S, potZ);
    animGroup.add(potMesh, potSprout);

    const featureGroup = makeGroup('flower_bed_trellis_lantern_group');
    animGroup.add(featureGroup);

    if (hasBorderTrellisAndLantern) {
        const trellisSpan = L.curbW * 0.68;
        const trellisZ = -(L.curbD * 0.5 - L.curbThick * 0.5);
        const postBaseY = L.curbTopY - 0.04 * S;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.trellisH, 0.085 * S, 0.018 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const tp = markNamedPart(makeMesh(`trellis_post_${sgn > 0 ? 'l' : 'r'}`, postGeo, matWood));
            tp.position.set(sgn * trellisSpan * 0.5, postBaseY + L.trellisH * 0.5, trellisZ);
            featureGroup.add(tp);
            const cap = makeMesh(`trellis_finial_${sgn > 0 ? 'l' : 'r'}`, makeSmoothBlob(0.056 * S, { wSeg: 8, hSeg: 6, amp: 0.04, seed: 101 }), matBrass);
            cap.position.set(sgn * trellisSpan * 0.5, postBaseY + L.trellisH + 0.04 * S, trellisZ);
            featureGroup.add(cap);
        }
        postGeo.dispose();

        const archPts = [];
        for (let k = 0; k <= 10; k++) {
            const u = k / 10;
            const ax = -trellisSpan * 0.5 + u * trellisSpan;
            const ay = postBaseY + L.trellisH - 0.06 * S + Math.sin(u * Math.PI) * 0.18 * S;
            archPts.push([ax, ay, trellisZ]);
        }
        const archMesh = markNamedPart(makeMesh('trellis_top_arch', makeTaperedTube(archPts, 0.042 * S, 12, 8, { capEnds: true }), matWood));
        featureGroup.add(archMesh);

        for (let ri = 0; ri < 3; ri++) {
            const ry = postBaseY + (0.30 + ri * 0.28) * L.trellisH;
            makeStrutBetween(
                `trellis_rail_h_${ri + 1}`,
                [-trellisSpan * 0.5, ry, trellisZ + 0.012 * S],
                [trellisSpan * 0.5, ry, trellisZ + 0.012 * S],
                0.018 * S, matWood, { parent: featureGroup, embed: 0.025 * S }
            );
        }
        const vBarCount = Math.max(3, Math.round(trellisSpan / (0.36 * S)));
        for (let vi = 1; vi <= vBarCount; vi++) {
            const vx = -trellisSpan * 0.5 + (vi / (vBarCount + 1)) * trellisSpan;
            const archTopY = postBaseY + L.trellisH - 0.06 * S + Math.sin((vi / (vBarCount + 1)) * Math.PI) * 0.16 * S;
            makeStrutBetween(
                `trellis_rail_v_${vi}`,
                [vx, postBaseY + 0.20 * L.trellisH, trellisZ - 0.012 * S],
                [vx, archTopY, trellisZ - 0.012 * S],
                0.015 * S, matWood, { parent: featureGroup, embed: 0.025 * S }
            );
        }

        const vinePts = [
            [-trellisSpan * 0.48, postBaseY + 0.12 * S, trellisZ + 0.04 * S],
            [-trellisSpan * 0.34, postBaseY + 0.45 * S, trellisZ + 0.055 * S],
            [-trellisSpan * 0.12, postBaseY + 0.82 * S, trellisZ + 0.048 * S],
            [trellisSpan * 0.16, postBaseY + 1.04 * S, trellisZ + 0.05 * S]
        ];
        const vineMesh = makeMesh('trellis_climbing_vine', makeTaperedTube(vinePts, [0.022 * S, 0.018 * S, 0.014 * S, 0.010 * S], 12, 6, { capEnds: true }), matFoliageDeep);
        featureGroup.add(vineMesh);
        const vineLeafGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.9, seed: 109 });
        for (const [vi, vp] of vinePts.slice(1).entries()) {
            const vl = makeMesh(`trellis_vine_cluster_${vi + 1}`, vineLeafGeo, matFoliageBright);
            vl.position.set(vp[0], vp[1], vp[2] + 0.02 * S);
            featureGroup.add(vl);
        }
        vineLeafGeo.dispose();

        const lanternX = clamp(L.curbW * 0.5 - 0.08 * S, -L.plinthW * 0.5 + 0.15 * S, L.plinthW * 0.5 - 0.15 * S, L.curbW * 0.46);
        const lanternZ = clamp(L.curbD * 0.5 - 0.08 * S, -L.plinthD * 0.5 + 0.15 * S, L.plinthD * 0.5 - 0.15 * S, L.curbD * 0.44);
        const lanBaseY = L.curbTopY + copingH + 0.01 * S;

        const bollardShaft = markNamedPart(makeMesh(
            'park_lantern_pedestal',
            makeLatheProfile([
                [0, 0], [0.095 * S, 0], [0.095 * S, 0.04 * S], [0.068 * S, 0.08 * S],
                [0.052 * S, 0.34 * S], [0.088 * S, 0.38 * S], [0.088 * S, 0.42 * S], [0, 0.42 * S]
            ], 12),
            matIron
        ));
        bollardShaft.position.set(lanternX, lanBaseY, lanternZ);
        featureGroup.add(bollardShaft);

        const lampCoreY = lanBaseY + 0.52 * S;
        const lampGlowCore = markNamedPart(makeMesh(
            'park_lantern_core',
            makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0, seed: 113 }),
            matGlow,
            false
        ));
        lampGlowCore.position.set(lanternX, lampCoreY, lanternZ);
        featureGroup.add(lampGlowCore);

        const lampGlass = makeMesh(
            'park_lantern_glass',
            makeLatheProfile([
                [0, 0], [0.072 * S, 0], [0.086 * S, 0.10 * S], [0.074 * S, 0.20 * S], [0, 0.20 * S]
            ], 10),
            matGlass,
            false
        );
        lampGlass.position.set(lanternX, lanBaseY + 0.415 * S, lanternZ);
        featureGroup.add(lampGlass);

        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci * Math.PI * 0.5) + Math.PI * 0.25;
            const rCage = 0.084 * S;
            makeStrutBetween(
                `lantern_cage_bar_${ci + 1}`,
                [lanternX + Math.cos(ang) * rCage, lanBaseY + 0.41 * S, lanternZ + Math.sin(ang) * rCage],
                [lanternX + Math.cos(ang) * rCage, lanBaseY + 0.63 * S, lanternZ + Math.sin(ang) * rCage],
                0.009 * S, matIron, { parent: featureGroup, embed: 0.012 * S }
            );
        }

        const lampCap = markNamedPart(makeMesh(
            'park_lantern_cap',
            makeLatheProfile([
                [0, 0], [0.118 * S, 0], [0.112 * S, 0.025 * S], [0.068 * S, 0.078 * S],
                [0.022 * S, 0.115 * S], [0.032 * S, 0.145 * S], [0, 0.165 * S]
            ], 12),
            matIron
        ));
        lampCap.position.set(lanternX, lanBaseY + 0.615 * S, lanternZ);
        featureGroup.add(lampCap);

        const brassCollar = makeMesh(
            'park_lantern_brass_ring',
            makeLatheProfile([[0, 0], [0.094 * S, 0], [0.094 * S, 0.022 * S], [0, 0.022 * S]], 12),
            matBrass
        );
        brassCollar.position.set(lanternX, lanBaseY + 0.398 * S, lanternZ);
        featureGroup.add(brassCollar);
    }

    addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.soilY + 0.22 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(bedBaseGroup, { name: 'col_flower_bed_base', type: 'box', parentNode: animGroup, layer: 'foliage' });
    if (hasBorderTrellisAndLantern) {
        addAutoCollider(featureGroup, { name: 'col_flower_bed_trellis', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}