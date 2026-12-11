// Asset: giant_fossil_ribcage | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Monumental sun-bleached leviathan ribcage archway with articulated spine, desert boulders, amber crystals, and expedition camp.
export const meta = {
    id: 'giant_fossil_ribcage',
    name: 'Giant Fossil Ribcage',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_archway', 'night_glow', 'equippable_sockets'],
    sceneTags: ['fossil', 'ribcage', 'dinosaur', 'desert', 'skeleton', 'ruins', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sun_bleached', options: ['sun_bleached', 'red_canyon', 'obsidian_tar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ribPairs: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        archHeight: { type: 'number', group: 'proportion', default: 3.1, min: 2.5, max: 3.7, step: 0.3 },
        hasCampAndRelics: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sun-Bleached Archway', values: { colorway: 'sun_bleached', accentColor: '', ribPairs: 5, archHeight: 3.1, hasCampAndRelics: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Buried Dune Ribs', values: { colorway: 'sun_bleached', accentColor: '', ribPairs: 4, archHeight: 2.5, hasCampAndRelics: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Titan Leviathan Cage', values: { colorway: 'red_canyon', accentColor: '', ribPairs: 6, archHeight: 3.7, hasCampAndRelics: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Amber Camp Nocturne', values: { colorway: 'obsidian_tar', accentColor: '#FF9E2C', ribPairs: 5, archHeight: 3.4, hasCampAndRelics: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Canyon Spine', values: { colorway: 'red_canyon', accentColor: '#00E5FF', ribPairs: 6, archHeight: 2.8, hasCampAndRelics: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_fossil_skull', 'sandstone_mesa_arch', 'desert_explorer_camp', 'arid_cactus_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sun_bleached', 'red_canyon', 'obsidian_tar'], 'sun_bleached');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ribPairs = clampInt(options.ribPairs, 4, 6, 5);
    const archHeight = clamp(options.archHeight, 2.5, 3.7, 3.1);
    const hasCampAndRelics = options.hasCampAndRelics !== undefined ? Boolean(options.hasCampAndRelics) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, ribPairs, archHeight, hasCampAndRelics, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sun_bleached: {
            bone: '#EAE0C9', boneDark: '#C9B89A', sand: '#E2C285', rock: '#B8764C',
            timber: '#754D2B', cloth: '#C94B3B', flora: '#4E8E56', glow: '#FF9E2C'
        },
        red_canyon: {
            bone: '#E6D4B8', boneDark: '#BA9B79', sand: '#D99B66', rock: '#9E4F36',
            timber: '#684124', cloth: '#2F6FD6', flora: '#578A4A', glow: '#FFB340'
        },
        obsidian_tar: {
            bone: '#D9D4CA', boneDark: '#9A948A', sand: '#6E665E', rock: '#474348',
            timber: '#5A3E28', cloth: '#C93B4B', flora: '#3E7A58', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sun_bleached;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        ribPairs,
        hasCampAndRelics,
        plinthW: 5.4 * S,
        plinthH: 0.28 * S,
        plinthD: (4.2 + (ribPairs - 4) * 0.65) * S,
        sandH: 0.18 * S,
        sandTopY: (0.28 + 0.16) * S,
        archH: archHeight * S,
        archHalfW: (1.72 + (archHeight - 2.5) * 0.14) * S,
        spineHalfL: (1.65 + (ribPairs - 4) * 0.34) * S,
        rVert: 0.24 * S,
        rRibBase: 0.16 * S
    });

    const matBone = makeMat('mat_fossil_bone', 'primary_surface', {
        color: pal.bone, roughness: 0.72, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matBoneDark = makeMat('mat_fossil_bone_dark', 'secondary_trim', {
        color: pal.boneDark, roughness: 0.80, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matSand = makeMat('mat_fossil_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.01, aoMode: 'warm'
    });
    const matRock = makeMat('mat_fossil_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02, aoMode: 'warm'
    });
    const matTimber = makeMat('mat_fossil_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02
    });
    const matIron = makeMat('mat_fossil_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFlora = makeMat('mat_fossil_flora', 'organic_skin', {
        color: pal.flora, roughness: 0.62, metalness: 0.02
    });
    const matCloth = makeMat('mat_fossil_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_fossil_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sun_bleached;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fossil_bone) matByName.mat_fossil_bone.color.set(p.bone);
        if (matByName.mat_fossil_bone_dark) matByName.mat_fossil_bone_dark.color.set(p.boneDark);
        if (matByName.mat_fossil_sand) matByName.mat_fossil_sand.color.set(p.sand);
        if (matByName.mat_fossil_rock) matByName.mat_fossil_rock.color.set(p.rock);
        if (matByName.mat_fossil_timber) matByName.mat_fossil_timber.color.set(p.timber);
        if (matByName.mat_fossil_cloth) matByName.mat_fossil_cloth.color.set(p.cloth);
        if (matByName.mat_fossil_flora) matByName.mat_fossil_flora.color.set(p.flora);
        if (matByName.mat_fossil_glow) {
            matByName.mat_fossil_glow.color.set(g);
            setDayEmissive(matByName.mat_fossil_glow, g, 0.25);
            setNightEmissive(matByName.mat_fossil_glow, g, 1.55);
        }
    });

    // 1. Stepped Desert Sandstone Plinth & Sand Bed
    const plinth = markNamedPart(makeMesh(
        'fossil_canyon_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.35, 0.94),
        matRock
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const sandBed = markNamedPart(makeMesh(
        'fossil_sand_bed',
        makeRoundedBox(L.plinthW - 0.28 * S, L.sandH, L.plinthD - 0.28 * S, 0.08 * S, 2, 2.45, 0.92),
        matSand
    ));
    sandBed.position.set(0, L.plinthH + L.sandH * 0.5 - 0.02 * S, 0);
    animGroup.add(sandBed);

    // Sculpted sand drifts along left & right flanks to cradle rib roots
    const driftSpecs = [
        ['sand_drift_fl', 1.48 * S, 0.95 * S, 0.85 * S, 0.34 * S, 1.15 * S, 0.12],
        ['sand_drift_fr', -1.52 * S, 0.88 * S, 0.82 * S, 0.32 * S, 1.05 * S, -0.14],
        ['sand_drift_bl', 1.50 * S, -0.92 * S, 0.88 * S, 0.36 * S, 1.20 * S, -0.10],
        ['sand_drift_br', -1.46 * S, -0.96 * S, 0.80 * S, 0.34 * S, 1.12 * S, 0.16]
    ];
    for (const [dName, dx, dz, sx, sy, sz, ry] of driftSpecs) {
        const driftGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 7, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz });
        const drift = makeMesh(dName, driftGeo, matSand);
        drift.position.set(dx, L.sandTopY - 0.06 * S, dz);
        drift.rotation.y = ry;
        animGroup.add(drift);
    }

    // 2. Articulated Fossil Spine (Vertebrae along Z)
    const vertCount = L.ribPairs + 2;
    const centrumGeo = makeLatheProfile([
        [0, -0.22 * S],
        [L.rVert * 0.96, -0.20 * S],
        [L.rVert * 0.72, -0.06 * S],
        [L.rVert * 0.72, 0.06 * S],
        [L.rVert * 0.96, 0.20 * S],
        [0, 0.22 * S]
    ], 12);
    const discGeo = makeLatheProfile([
        [0, -0.055 * S],
        [L.rVert * 0.84, -0.045 * S],
        [L.rVert * 0.84, 0.045 * S],
        [0, 0.055 * S]
    ], 10);
    const spineFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.42 * S, 0.24 * S, 0.035 * S, 2, 2.4, 0.68));
    const bossGeo = makeRoundedBox(0.24 * S, 0.16 * S, 0.20 * S, 0.04 * S, 1, 2.4);

    const spineZList = [];
    for (let i = 0; i < vertCount; i++) {
        const t = i / (vertCount - 1);
        const vz = L.spineHalfL - t * (L.spineHalfL * 2);
        const bell = 0.76 + 0.28 * Math.sin(t * Math.PI);
        const vx = Math.sin(t * Math.PI * 1.35) * 0.14 * S;
        const vy = L.sandTopY + L.rVert * 0.58 * bell + Math.sin(t * Math.PI) * 0.08 * S;
        spineZList.push({ vx, vy, vz, bell });

        const centrum = makeMesh(`vertebra_centrum_${i + 1}`, centrumGeo, matBone);
        centrum.position.set(vx, vy, vz);
        centrum.rotation.x = Math.PI * 0.5;
        centrum.rotation.z = (rand() - 0.5) * 0.06;
        centrum.scale.set(bell, bell, bell);
        animGroup.add(centrum);

        const neural = makeMesh(`vertebra_neural_${i + 1}`, spineFinGeo, matBoneDark);
        neural.position.set(vx, vy + L.rVert * 0.92 * bell, vz - 0.04 * S);
        neural.rotation.x = -0.26 + (rand() - 0.5) * 0.06;
        neural.scale.set(bell, bell, bell);
        animGroup.add(neural);

        for (const sgn of [-1, 1]) {
            const boss = makeMesh(`vertebra_boss_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, bossGeo, matBoneDark);
            boss.position.set(vx + sgn * L.rVert * 0.92 * bell, vy + 0.04 * S, vz);
            boss.rotation.z = sgn * 0.22;
            boss.scale.set(bell, bell, bell);
            animGroup.add(boss);
        }

        if (i < vertCount - 1) {
            const tNext = (i + 1) / (vertCount - 1);
            const vzNext = L.spineHalfL - tNext * (L.spineHalfL * 2);
            const vxNext = Math.sin(tNext * Math.PI * 1.35) * 0.14 * S;
            const disc = makeMesh(`vertebra_disc_${i + 1}`, discGeo, matBoneDark);
            disc.position.set((vx + vxNext) * 0.5, vy - 0.01 * S, (vz + vzNext) * 0.5);
            disc.rotation.x = Math.PI * 0.5;
            disc.scale.set(bell * 0.95, 1, bell * 0.95);
            animGroup.add(disc);
        }
    }
    centrumGeo.dispose();
    discGeo.dispose();
    spineFinGeo.dispose();
    bossGeo.dispose();

    // 3. Sweeping Giant Fossil Rib Pairs (Hero Archway Silhouette)
    const tubercleGeo = makeSmoothBlob(0.20 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.0 });
    for (let i = 0; i < L.ribPairs; i++) {
        const vInfo = spineZList[i + 1];
        const u = L.ribPairs > 1 ? i / (L.ribPairs - 1) : 0.5;
        const archScale = 0.78 + 0.26 * Math.sin(u * Math.PI);
        const ribH = L.archH * archScale;
        const ribW = L.archHalfW * (0.86 + 0.18 * Math.sin(u * Math.PI));

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            // Hero asymmetry: make one front-left rib and one rear-right rib dramatically weathered/shorter
            const isFractured = (i === 0 && sgn > 0) || (i === L.ribPairs - 1 && sgn < 0);
            const sweepZ = (0.14 - u * 0.28) * S;
            const jitterX = (rand() - 0.5) * 0.06 * S;
            const jitterZ = (rand() - 0.5) * 0.08 * S;

            const basePos = [vInfo.vx + sgn * L.rVert * 0.80 * vInfo.bell, vInfo.vy - 0.04 * S, vInfo.vz];
            const ptsFull = [
                basePos,
                [vInfo.vx + sgn * (ribW * 0.62), L.sandTopY + 0.22 * S, vInfo.vz + sweepZ * 0.25],
                [vInfo.vx + sgn * (ribW * 1.02) + jitterX, L.sandTopY + ribH * 0.36, vInfo.vz + sweepZ * 0.55 + jitterZ],
                [vInfo.vx + sgn * (ribW * 0.94) + jitterX, L.sandTopY + ribH * 0.74, vInfo.vz + sweepZ * 0.82 + jitterZ],
                [vInfo.vx + sgn * (ribW * 0.52), L.sandTopY + ribH * 0.96, vInfo.vz + sweepZ + jitterZ],
                [vInfo.vx + sgn * (ribW * 0.18), L.sandTopY + ribH * 0.99, vInfo.vz + sweepZ * 1.12]
            ];
            const pts = isFractured ? ptsFull.slice(0, 4) : ptsFull;
            const radii = isFractured
                ? [L.rRibBase * 1.05, L.rRibBase * 0.96, L.rRibBase * 0.84, L.rRibBase * 0.56]
                : [L.rRibBase * 1.08, L.rRibBase * 0.98, L.rRibBase * 0.88, L.rRibBase * 0.74, L.rRibBase * 0.54, L.rRibBase * 0.30];

            const ribGeo = makeTaperedTube(pts, radii, 16, 8, {
                profile: 'd_trim',
                aspect: 1.28,
                normalHint: [0, 1, 0],
                capEnds: true
            });
            const ribMesh = makeMesh(`fossil_rib_${i + 1}_${sideTag}`, ribGeo, matBone);
            if (i === Math.floor(L.ribPairs * 0.5)) markNamedPart(ribMesh);
            animGroup.add(ribMesh);

            const tub = makeMesh(`rib_tubercle_${i + 1}_${sideTag}`, tubercleGeo, matBoneDark);
            tub.position.set(vInfo.vx + sgn * (ribW * 0.52), L.sandTopY + 0.10 * S, vInfo.vz);
            tub.rotation.set(0, rand() * Math.PI, sgn * 0.25);
            animGroup.add(tub);
        }
    }
    tubercleGeo.dispose();

    // 4. Weathered Scapula Plate, Broken Rib Shards & Canyon Boulders
    const scapPts = [
        [-0.36 * S, -0.05 * S], [0.42 * S, -0.05 * S], [0.56 * S, 0.38 * S],
        [0.24 * S, 0.72 * S], [-0.28 * S, 0.62 * S], [-0.46 * S, 0.26 * S]
    ];
    const scapula = markNamedPart(makeMesh(
        'fossil_scapula_fragment',
        bakeConvexEdgeHighlight(makeBeveledExtrude(scapPts, 0.12 * S, 0.03 * S, { cornerRadius: 0.06 * S })),
        matBone
    ));
    scapula.position.set(1.75 * S, L.sandTopY + 0.02 * S, 0.25 * S);
    scapula.rotation.set(-0.32, 0.55, -0.28);
    animGroup.add(scapula);

    for (const [si, sx, sz, ry] of [[1, 1.35 * S, L.spineHalfL - 0.12 * S, 0.45], [2, -1.32 * S, -L.spineHalfL + 0.15 * S, -0.62]]) {
        const shardGeo = makeTaperedTube(
            [[0, -0.08 * S, 0], [0.22 * S, 0.18 * S, 0.08 * S], [0.46 * S, 0.28 * S, 0.14 * S]],
            [0.11 * S, 0.09 * S, 0.045 * S],
            8, 7, { profile: 'd_trim', aspect: 1.2, normalHint: [0, 1, 0], capEnds: true }
        );
        const shard = makeMesh(`broken_rib_shard_${si}`, shardGeo, matBone);
        shard.position.set(sx, L.sandTopY - 0.02 * S, sz);
        shard.rotation.y = ry;
        animGroup.add(shard);
    }

    const boulderConfigs = [
        ['canyon_boulder_1', -2.02 * S, -1.18 * S, 0.58 * S, 0.48 * S, 0.52 * S, 0.25],
        ['canyon_boulder_2', -1.68 * S, -1.48 * S, 0.38 * S, 0.32 * S, 0.36 * S, 1.15],
        ['canyon_boulder_3', 2.04 * S, -1.12 * S, 0.56 * S, 0.46 * S, 0.50 * S, -0.45],
        ['canyon_boulder_4', 1.98 * S, 1.16 * S, 0.44 * S, 0.34 * S, 0.42 * S, 0.72],
        ['canyon_boulder_5', -1.96 * S, 1.22 * S, 0.42 * S, 0.32 * S, 0.38 * S, -0.82],
        ['canyon_boulder_6', 0.22 * S, -L.plinthD * 0.40, 0.48 * S, 0.30 * S, 0.36 * S, 0.18]
    ];
    for (const [bName, bx, bz, sx, sy, sz, ry] of boulderConfigs) {
        const rawRock = makeSmoothBlob(1.0, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: sx, scaleY: sy, scaleZ: sz });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock));
        const rock = makeMesh(bName, rockGeo, matRock);
        rock.position.set(bx, L.sandTopY + sy * 0.32, bz);
        rock.rotation.set((rand() - 0.5) * 0.12, ry, (rand() - 0.5) * 0.12);
        animGroup.add(rock);
    }

    // 5. Desert Succulents & Amber Fossil Crystal Cluster (Always Present Night Accent)
    const cactusGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 7, amp: 0.08, scaleX: 0.85, scaleY: 1.85, scaleZ: 0.85 });
    const cactusSpots = [
        [1, 1.86 * S, -0.45 * S, 1.0, 0.12],
        [2, 2.06 * S, -0.26 * S, 0.68, -0.22],
        [3, -1.88 * S, 0.52 * S, 0.88, -0.15],
        [4, -1.62 * S, -1.06 * S, 0.72, 0.18]
    ];
    for (const [ci, cx, cz, sc, tilt] of cactusSpots) {
        const cact = makeMesh(`desert_cactus_${ci}`, cactusGeo, matFlora);
        cact.position.set(cx, L.sandTopY + 0.18 * S * sc, cz);
        cact.scale.setScalar(sc);
        cact.rotation.set(tilt * 0.5, rand() * Math.PI, tilt);
        animGroup.add(cact);
    }
    cactusGeo.dispose();

    const crystalGeo = makeFaceted(makeLatheProfile([
        [0, 0],
        [0.11 * S, 0.04 * S],
        [0.09 * S, 0.44 * S],
        [0, 0.62 * S]
    ], 6));
    const crystalSpecs = [
        [1, 1.72 * S, -1.16 * S, 1.05, 0.18, -0.22],
        [2, 1.92 * S, -0.96 * S, 0.78, -0.24, -0.35],
        [3, 1.58 * S, -1.30 * S, 0.66, 0.30, 0.18]
    ];
    for (const [ki, kx, kz, sc, rx, rz] of crystalSpecs) {
        const crys = makeMesh(`amber_crystal_${ki}`, crystalGeo, matGlow);
        crys.position.set(kx, L.sandTopY - 0.02 * S, kz);
        crys.scale.setScalar(sc);
        crys.rotation.set(rx, ki * 1.1, rz);
        if (ki === 1) markNamedPart(crys);
        animGroup.add(crys);
    }
    crystalGeo.dispose();

    // 6. Optional Asymmetric Expedition Camp, Hanging Lantern & Hieroglyph Stele
    if (L.hasCampAndRelics) {
        const postX = -1.64 * S;
        const postZ = L.plinthD * 0.32;
        const postH = 1.62 * S;

        const lanternPost = markNamedPart(makeMesh(
            'expedition_lantern_post',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, postH, 0.14 * S, 0.025 * S, 2, 2.5, 0.88)),
            matTimber
        ));
        lanternPost.position.set(postX, L.sandTopY + postH * 0.5 - 0.04 * S, postZ);
        lanternPost.rotation.z = 0.04;
        animGroup.add(lanternPost);

        const armEndX = postX + 0.54 * S;
        const armY = L.sandTopY + postH - 0.16 * S;
        makeStrutBetween('lantern_cross_arm', [postX - 0.06 * S, armY, postZ], [armEndX, armY, postZ], 0.038 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_diag_brace', [postX + 0.02 * S, armY - 0.32 * S, postZ], [postX + 0.32 * S, armY, postZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lantY = armY - 0.36 * S;
        makeStrutBetween('lantern_hang_chain', [armEndX - 0.06 * S, armY, postZ], [armEndX - 0.06 * S, lantY + 0.14 * S, postZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lantCap = makeMesh('lantern_iron_cap', makeLatheProfile([
            [0, 0.12 * S], [0.15 * S, 0.04 * S], [0.16 * S, 0], [0, 0]
        ], 8), matIron);
        lantCap.position.set(armEndX - 0.06 * S, lantY + 0.06 * S, postZ);
        const lantBase = makeMesh('lantern_iron_base', makeRoundedBox(0.22 * S, 0.06 * S, 0.22 * S, 0.02 * S, 1, 2.5), matIron);
        lantBase.position.set(armEndX - 0.06 * S, lantY - 0.14 * S, postZ);
        const lantCore = markNamedPart(makeMesh('lantern_glow_core', makeRoundedBox(0.16 * S, 0.18 * S, 0.16 * S, 0.03 * S, 2, 2.4), matGlow, false));
        lantCore.position.set(armEndX - 0.06 * S, lantY - 0.03 * S, postZ);
        animGroup.add(lantCap, lantBase, lantCore);

        // Supply crate & canvas bedroll clamped inside plinth bounds
        const crateX = postX - 0.42 * S;
        const crateZ = postZ - 0.38 * S;
        const crate = markNamedPart(makeMesh(
            'expedition_supply_crate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.44 * S, 0.46 * S, 0.03 * S, 2, 2.5)),
            matTimber
        ));
        crate.position.set(crateX, L.sandTopY + 0.20 * S, crateZ);
        crate.rotation.y = 0.28;
        animGroup.add(crate);

        const crateBand = makeMesh('crate_iron_band', makeRoundedBox(0.56 * S, 0.08 * S, 0.48 * S, 0.015 * S, 1, 2.5), matIron);
        crateBand.position.set(crateX, L.sandTopY + 0.20 * S, crateZ);
        crateBand.rotation.y = 0.28;
        animGroup.add(crateBand);

        const bedrollGeo = makeLatheProfile([
            [0, -0.26 * S], [0.12 * S, -0.25 * S], [0.13 * S, 0], [0.12 * S, 0.25 * S], [0, 0.26 * S]
        ], 10);
        const bedroll = makeMesh('expedition_bedroll', bedrollGeo, matCloth);
        bedroll.position.set(crateX, L.sandTopY + 0.48 * S, crateZ);
        bedroll.rotation.set(0, 0.28, Math.PI * 0.5);
        animGroup.add(bedroll);

        // Ancient sandstone hieroglyph stele on front-left (+X, +Z) with 512px canvas decal
        const steleX = 1.62 * S;
        const steleZ = L.plinthD * 0.34;
        const stele = markNamedPart(makeMesh(
            'fossil_glyph_stele',
            bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 1.08 * S, 0.24 * S, 0.04 * S, 2, 2.4, 0.88)),
            matRock
        ));
        stele.position.set(steleX, L.sandTopY + 0.50 * S, steleZ);
        stele.rotation.y = -0.22;
        animGroup.add(stele);

        const glyphMat = makeCanvasDecal('mat_fossil_hieroglyph', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
                bgColor: pal.rock,
                primaryColor: pal.bone,
                accentColor: glowHex
            });
        }, { width: 512, height: 512, roughness: 0.62, metalness: 0.08 });
        mountSurfaceDecal('fossil_stele_plaque', stele, glyphMat, [0.46 * S, 0.56 * S], {
            face: '+z',
            offsetUV: [0, 0.06 * S],
            surfaceOffset: 0.008 * S,
            parent: animGroup
        });
    }

    // 7. Standard Sockets & Walk-Through Archway Colliders
    addSocket('front_entry', animGroup, [0, L.sandTopY, L.plinthD * 0.46], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.sandTopY + L.archH + 0.14 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.sandTopY + 0.04 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_fossil_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.sandTopY * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.sandTopY * 0.5, L.plinthD * 0.5],
        layer: 'terrain'
    });
    for (const sgn of [-1, 1]) {
        addCollider({
            name: `col_rib_wall_${sgn > 0 ? 'l' : 'r'}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * (L.archHalfW * 0.88), L.sandTopY + L.archH * 0.48, 0],
            halfExtents: [0.34 * S, L.archH * 0.48, L.spineHalfL * 0.92],
            layer: 'architecture'
        });
    }
    addCollider({
        name: 'col_rib_crown',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.sandTopY + L.archH * 0.94, 0],
        halfExtents: [L.archHalfW * 0.72, 0.24 * S, L.spineHalfL * 0.85],
        layer: 'architecture'
    });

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