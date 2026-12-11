// Asset: giant_monstera_plant | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted fenestrated Monstera deliciosa diorama with mossy stone mound, segmented rhizome stalk, optional coir moss pole, aerial roots, blooms, and night dewdrops.

export const meta = {
    id: 'giant_monstera_plant',
    name: 'Giant Monstera Plant',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['decorative_foliage', 'night_glow_accents', 'equippable_sockets'],
    sceneTags: ['plant', 'monstera', 'tropical', 'foliage', 'nature', 'botanical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_deliciosa', options: ['emerald_deliciosa', 'thai_constellation', 'golden_variegata'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plantHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.6, max: 2.8, step: 0.2 },
        leafSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasMossPoleAndBlooms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Deliciosa', values: { colorway: 'emerald_deliciosa', accentColor: '', plantHeight: 2.2, leafSpread: 1.0, hasMossPoleAndBlooms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Bush Monstera', values: { colorway: 'emerald_deliciosa', accentColor: '', plantHeight: 1.6, leafSpread: 0.8, hasMossPoleAndBlooms: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Giant Constellation', values: { colorway: 'thai_constellation', accentColor: '', plantHeight: 2.8, leafSpread: 1.25, hasMossPoleAndBlooms: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Dew Monstera', values: { colorway: 'thai_constellation', accentColor: '#00E5FF', plantHeight: 2.2, leafSpread: 1.05, hasMossPoleAndBlooms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Golden Variegata', values: { colorway: 'golden_variegata', accentColor: '#FF9E2C', plantHeight: 2.4, leafSpread: 1.15, hasMossPoleAndBlooms: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tropical_palm_cluster', 'botanical_terracotta_planter', 'mossy_garden_lantern', 'jungle_fern_patch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeCurvedPatch,
        bakeConvexEdgeHighlight, wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_deliciosa', 'thai_constellation', 'golden_variegata'], 'emerald_deliciosa');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plantHeight = clamp(options.plantHeight, 1.6, 2.8, 2.2);
    const leafSpread = clamp(options.leafSpread, 0.8, 1.25, 1.0);
    const hasMossPoleAndBlooms = options.hasMossPoleAndBlooms !== undefined ? Boolean(options.hasMossPoleAndBlooms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, plantHeight, leafSpread, hasMossPoleAndBlooms, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_deliciosa: {
            leaf: '#267347', leafYoung: '#52A84E', stem: '#356B3D',
            moss: '#5CA641', soil: '#4A3628', stone: '#7C8288',
            pole: '#7A5434', twine: '#C9A978', bloom: '#F7F0DC',
            spadix: '#E6C97A', dew: '#7CE8FF'
        },
        thai_constellation: {
            leaf: '#1F5E45', leafYoung: '#C8D9A3', stem: '#2E5E42',
            moss: '#4E9A54', soil: '#45352A', stone: '#737B84',
            pole: '#6D4B30', twine: '#D4B88A', bloom: '#FAF6E8',
            spadix: '#ECD68C', dew: '#00E5FF'
        },
        golden_variegata: {
            leaf: '#2F7A42', leafYoung: '#C7B846', stem: '#447539',
            moss: '#6EB043', soil: '#523B29', stone: '#86827A',
            pole: '#825B38', twine: '#D2AE72', bloom: '#FFF4D4',
            spadix: '#F0BA48', dew: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_deliciosa;
    const dewHex = resolveHex(accentColor, pal.dew);

    const L = strictLayout({
        S,
        plantH: plantHeight * S,
        spread: leafSpread * S,
        rMound: 0.64 * S,
        moundH: 0.28 * S,
        rStem: 0.072 * S,
        stemH: plantHeight * 0.56 * S,
        rPole: 0.068 * S,
        poleH: plantHeight * 0.84 * S,
        poleZ: -0.10 * S,
        leafBaseScale: 0.72 * S * (0.85 + 0.15 * leafSpread),
        hasMossPoleAndBlooms: hasMossPoleAndBlooms ? 1 : 0
    });

    const matLeaf = makeMat('mat_monstera_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.34, metalness: 0.04, clearcoat: 0.24, clearcoatRoughness: 0.28
    });
    const matLeafYoung = makeMat('mat_monstera_young', 'cloth_accent', {
        color: pal.leafYoung, roughness: 0.38, metalness: 0.03, clearcoat: 0.18, clearcoatRoughness: 0.32
    });
    const matStem = makeMat('mat_monstera_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.56, metalness: 0.02
    });
    const matMoss = makeMat('mat_monstera_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matSoil = makeMat('mat_monstera_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.01, microKind: 'stone'
    });
    const matStone = makeMat('mat_monstera_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matPole = makeMat('mat_monstera_pole', 'wood_natural', {
        color: pal.pole, roughness: 0.88, metalness: 0.02, microKind: 'bark'
    });
    const matTwine = makeMat('mat_monstera_twine', 'secondary_trim', {
        color: pal.twine, roughness: 0.76, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_monstera_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matBloom = makeMat('mat_monstera_bloom', 'organic_skin', {
        color: pal.bloom, roughness: 0.44, metalness: 0.02
    });
    const matSpadix = makeMat('mat_monstera_spadix', 'secondary_trim', {
        color: pal.spadix, roughness: 0.62, metalness: 0.03
    });
    const matDew = makeMat('mat_monstera_dew', 'emissive_core', {
        color: dewHex, roughness: 0.10, metalness: 0.12,
        emissive: dewHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: dewHex, dayEmissiveIntensity: 0.18,
        nightEmissive: dewHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_deliciosa;
        const dHex = rHex(applied.accentColor, p.dew);
        if (matByName.mat_monstera_leaf) matByName.mat_monstera_leaf.color.set(p.leaf);
        if (matByName.mat_monstera_young) matByName.mat_monstera_young.color.set(p.leafYoung);
        if (matByName.mat_monstera_stem) matByName.mat_monstera_stem.color.set(p.stem);
        if (matByName.mat_monstera_moss) matByName.mat_monstera_moss.color.set(p.moss);
        if (matByName.mat_monstera_bloom) matByName.mat_monstera_bloom.color.set(p.bloom);
        if (matByName.mat_monstera_spadix) matByName.mat_monstera_spadix.color.set(p.spadix);
        if (matByName.mat_monstera_dew) {
            matByName.mat_monstera_dew.color.set(dHex);
            setDayEmissive(matByName.mat_monstera_dew, dHex, 0.18);
            setNightEmissive(matByName.mat_monstera_dew, dHex, 1.45);
        }
    });

    // ---- Helper builders (strictly scoped inside buildAsset) ----
    function makeOvalHole(cx, cy, rx, ry, segs = 10) {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = -(i / segs) * Math.PI * 2;
            pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
        }
        return pts;
    }

    function createMatureLeafGeo(leafLen) {
        const sc = leafLen;
        const raw = [
            [0.00, 0.00], [0.12, -0.06], [0.28, -0.04], [0.40, 0.08], [0.44, 0.22],
            [0.42, 0.29], [0.24, 0.28], [0.24, 0.34], [0.43, 0.38], [0.42, 0.49],
            [0.22, 0.49], [0.21, 0.55], [0.34, 0.60], [0.24, 0.73], [0.10, 0.82],
            [0.00, 0.90],
            [-0.10, 0.82], [-0.24, 0.73], [-0.34, 0.60], [-0.21, 0.55], [-0.22, 0.49],
            [-0.42, 0.49], [-0.43, 0.38], [-0.24, 0.34], [-0.24, 0.28], [-0.42, 0.29],
            [-0.44, 0.22], [-0.40, 0.08], [-0.28, -0.04], [-0.12, -0.06]
        ];
        const pts = raw.map(([x, y]) => [x * sc, y * sc]);
        const holes = [
            makeOvalHole(0.15 * sc, 0.16 * sc, 0.052 * sc, 0.026 * sc, 10),
            makeOvalHole(-0.15 * sc, 0.16 * sc, 0.052 * sc, 0.026 * sc, 10),
            makeOvalHole(0.13 * sc, 0.41 * sc, 0.042 * sc, 0.022 * sc, 8),
            makeOvalHole(-0.13 * sc, 0.41 * sc, 0.042 * sc, 0.022 * sc, 8)
        ];
        return makeBeveledExtrude(pts, 0.024 * S, 0.011 * S, {
            axis: 'z', cornerRadius: 0.018 * sc, cornerSegments: 2,
            bevelSegments: 2, smoothBevel: true, holes
        });
    }

    function createYoungLeafGeo(leafLen) {
        const sc = leafLen;
        const raw = [
            [0.00, 0.00], [0.13, -0.05], [0.28, 0.01], [0.38, 0.16],
            [0.37, 0.30], [0.23, 0.31], [0.23, 0.36], [0.34, 0.42],
            [0.24, 0.58], [0.10, 0.72], [0.00, 0.80],
            [-0.10, 0.72], [-0.24, 0.58], [-0.34, 0.42], [-0.23, 0.36],
            [-0.23, 0.31], [-0.37, 0.30], [-0.38, 0.16], [-0.28, 0.01], [-0.13, -0.05]
        ];
        const pts = raw.map(([x, y]) => [x * sc, y * sc]);
        return makeBeveledExtrude(pts, 0.022 * S, 0.010 * S, {
            axis: 'z', cornerRadius: 0.020 * sc, cornerSegments: 2,
            bevelSegments: 2, smoothBevel: true
        });
    }

    // ---- 1. Primary Base: Tiered Mossy Stone Ring & Earth Mound ----
    const baseGroup = markNamedPart(makeGroup('monstera_base_group'));
    animGroup.add(baseGroup);

    const plinthProfile = [
        [0, 0], [L.rMound * 1.04, 0], [L.rMound * 1.06, 0.05 * S],
        [L.rMound * 1.00, 0.12 * S], [L.rMound * 0.90, 0.14 * S], [0, 0.14 * S]
    ];
    const plinthRing = markNamedPart(makeMesh('monstera_stone_plinth', makeLatheProfile(plinthProfile, 24), matStone));
    baseGroup.add(plinthRing);

    const soilProfile = [
        [0, 0.06 * S], [L.rMound * 0.86, 0.06 * S], [L.rMound * 0.84, 0.15 * S],
        [L.rMound * 0.66, 0.24 * S], [L.rMound * 0.36, L.moundH], [0, L.moundH + 0.02 * S]
    ];
    const soilMound = markNamedPart(makeMesh('monstera_soil_mound', makeLatheProfile(soilProfile, 20), matSoil));
    baseGroup.add(soilMound);

    const stoneRingCount = 7;
    for (let i = 0; i < stoneRingCount; i++) {
        const ang = (i / stoneRingCount) * Math.PI * 2 + 0.28;
        const rDist = L.rMound * (0.76 + (i % 2) * 0.06);
        const rRock = (0.11 + (i % 3) * 0.022) * S;
        const rockGeo = bakeConvexEdgeHighlight(makeSmoothBlob(rRock, {
            wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.74, scaleZ: 1.08, seed: 31 + i * 7
        }));
        const rock = makeMesh(`monstera_border_rock_${i + 1}`, rockGeo, matStone);
        rock.position.set(Math.cos(ang) * rDist, 0.13 * S + (i % 2) * 0.02 * S, Math.sin(ang) * rDist);
        rock.rotation.set((rand() - 0.5) * 0.16, ang + 0.4, (rand() - 0.5) * 0.14);
        baseGroup.add(rock);
    }

    const mossCushionSpecs = [
        [-0.30, 0.20, 0.24, 0.14], [0.28, 0.21, -0.22, 0.16],
        [-0.22, 0.22, -0.28, 0.13], [0.18, 0.23, 0.26, 0.15]
    ];
    for (let i = 0; i < mossCushionSpecs.length; i++) {
        const [mx, my, mz, rCush] = mossCushionSpecs[i];
        const mossGeo = makeSmoothBlob(rCush * S, {
            wSeg: 10, hSeg: 7, amp: 0.15, scaleX: 1.32, scaleY: 0.58, scaleZ: 1.18, seed: 77 + i * 11
        });
        const moss = makeMesh(`monstera_moss_cushion_${i + 1}`, mossGeo, matMoss);
        moss.position.set(mx * S, my * S, mz * S);
        baseGroup.add(moss);
    }

    // Engraved botanical marker plaque on front-right edge
    const plaqueStand = makeMesh('monstera_plaque_stand', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.17 * S, 0.045 * S, 0.012 * S, 2, 2.5)), matBrass);
    plaqueStand.position.set(0.32 * S, 0.16 * S, L.rMound * 0.72);
    plaqueStand.rotation.set(-0.42, 0.40, 0);
    baseGroup.add(plaqueStand);

    const plaqueDecalMat = makeCanvasDecal('mat_monstera_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B241C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E2B857';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = '#56A846';
        ctx2d.beginPath();
        ctx2d.ellipse(110, h * 0.5, 44, 56, -0.2, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#F6E8C8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MONSTERA', 178, h * 0.42, w - 210);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('DELICIOSA', 178, h * 0.68, w - 210);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.22, transparent: false });
    mountSurfaceDecal('monstera_plaque_label', plaqueStand, plaqueDecalMat, [0.23 * S, 0.12 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: plaqueStand
    });

    // ---- 2. Main Segmented Rhizome Stalk & Node Collars ----
    const stalkGroup = markNamedPart(makeGroup('monstera_stalk_group'));
    animGroup.add(stalkGroup);

    const stalkPts = [
        [0.02 * S, 0.14 * S, 0.05 * S],
        [0.04 * S, 0.14 * S + L.stemH * 0.30, 0.03 * S],
        [-0.02 * S, 0.14 * S + L.stemH * 0.65, -0.01 * S],
        [0.01 * S, 0.14 * S + L.stemH, 0.02 * S]
    ];
    const mainStalk = markNamedPart(makeMesh('monstera_main_stalk', makeTaperedTube(
        stalkPts, [L.rStem * 1.25, L.rStem * 1.05, L.rStem * 0.90, L.rStem * 0.68], 16, 10
    ), matStem));
    stalkGroup.add(mainStalk);

    const nodeCollarProfile = [
        [0, -0.018 * S], [L.rStem * 1.18, -0.015 * S], [L.rStem * 1.28, 0],
        [L.rStem * 1.15, 0.015 * S], [0, 0.018 * S]
    ];
    const nodeCollarGeo = makeLatheProfile(nodeCollarProfile, 12);
    for (let n = 0; n < 4; n++) {
        const frac = 0.22 + n * 0.22;
        const ny = 0.14 * S + L.stemH * frac;
        const nx = (n % 2 === 0 ? 0.025 : -0.015) * S;
        const nz = (0.03 - frac * 0.02) * S;
        const collar = makeMesh(`monstera_stem_node_${n + 1}`, nodeCollarGeo, matStem);
        collar.position.set(nx, ny, nz);
        collar.scale.setScalar(1.06 - frac * 0.26);
        stalkGroup.add(collar);
    }
    nodeCollarGeo.dispose();

    // Unfurling spiral new shoot (Hero Asymmetry)
    const shootPts = [
        [0.01 * S, 0.14 * S + L.stemH * 0.86, 0.02 * S],
        [0.09 * S, 0.14 * S + L.stemH * 1.08, 0.10 * S],
        [0.14 * S, 0.14 * S + L.stemH * 1.28, 0.16 * S]
    ];
    const unfurlingShoot = markNamedPart(makeMesh('monstera_unfurling_shoot', makeTaperedTube(
        shootPts, [0.026 * S, 0.036 * S, 0.008 * S], 12, 8
    ), matLeafYoung));
    stalkGroup.add(unfurlingShoot);

    // ---- 3. Sweeping Petioles & Sculpted Fenestrated Monstera Leaves ----
    const canopyGroup = markNamedPart(makeGroup('monstera_canopy_group'));
    animGroup.add(canopyGroup);

    const leafLayout = [
        // [azDeg, stemFrac, reachMult, liftMult, leafScaleMult, pitchDeg, rollDeg, isYoung]
        [24, 0.34, 0.78, 0.50, 0.96, 62, 6, false],
        [98, 0.40, 0.84, 0.56, 1.02, 58, -7, false],
        [168, 0.46, 0.80, 0.58, 0.98, 60, 5, false],
        [242, 0.38, 0.82, 0.52, 0.95, 64, -6, false],
        [312, 0.44, 0.76, 0.54, 0.94, 58, 8, false],
        [58, 0.74, 0.68, 0.92, 1.08, 46, -5, false],
        [192, 0.78, 0.72, 0.96, 1.04, 48, 6, false],
        [305, 0.82, 0.64, 1.02, 1.00, 42, -4, false],
        [135, 0.28, 0.54, 0.34, 0.68, 66, 7, true],
        [345, 0.58, 0.52, 0.68, 0.66, 52, -8, true]
    ];

    const matureLeafGeo = createMatureLeafGeo(L.leafBaseScale);
    const youngLeafGeo = createYoungLeafGeo(L.leafBaseScale * 0.82);

    for (let i = 0; i < leafLayout.length; i++) {
        const [azDeg, stemFrac, reachMult, liftMult, scMult, pitchDeg, rollDeg, isYoung] = leafLayout[i];
        const az = (azDeg * Math.PI) / 180;
        const dirX = Math.sin(az);
        const dirZ = Math.cos(az);

        const baseY = 0.14 * S + L.stemH * stemFrac;
        const p0 = [dirX * 0.02 * S, baseY, dirZ * 0.02 * S];
        const reach = 0.72 * L.spread * reachMult;
        const tipY = baseY + L.plantH * 0.44 * liftMult;
        const p1 = [dirX * reach * 0.46, baseY + (tipY - baseY) * 0.68, dirZ * reach * 0.46];
        const p2 = [dirX * reach * 0.88, tipY + 0.05 * S, dirZ * reach * 0.88];
        const p3 = [dirX * reach, tipY, dirZ * reach];

        const rPet = (isYoung ? 0.018 : 0.024) * S;
        const petiole = makeMesh(`monstera_petiole_${i + 1}`, makeTaperedTube(
            [p0, p1, p2, p3], [rPet * 1.35, rPet * 1.05, rPet * 0.86, rPet * 0.74], 10, 7
        ), matStem);
        canopyGroup.add(petiole);

        const leafMount = makeGroup(`monstera_leaf_mount_${i + 1}`);
        leafMount.position.set(p3[0], p3[1], p3[2]);
        leafMount.rotation.set(0, az, 0);
        canopyGroup.add(leafMount);

        const pitchRad = (pitchDeg * Math.PI) / 180;
        const rollRad = ((rollDeg + (rand() - 0.5) * 5) * Math.PI) / 180;

        const leafBlade = markNamedPart(makeMesh(
            `monstera_leaf_${i + 1}`,
            isYoung ? youngLeafGeo : matureLeafGeo,
            isYoung ? matLeafYoung : matLeaf
        ));
        leafBlade.scale.setScalar(scMult);
        leafBlade.rotation.set(pitchRad, 0, rollRad);
        leafMount.add(leafBlade);

        const ribLen = (isYoung ? 0.56 : 0.72) * L.leafBaseScale * scMult;
        const midrib = makeMesh(`monstera_midrib_${i + 1}`, makeTaperedTube(
            [[0, -0.02 * S, -0.008 * S], [0, ribLen * 0.5, -0.006 * S], [0, ribLen, -0.002 * S]],
            [rPet * 0.75, rPet * 0.48, rPet * 0.16], 6, 5
        ), matStem);
        midrib.rotation.set(pitchRad, 0, rollRad);
        leafMount.add(midrib);
    }

    matureLeafGeo.dispose();
    youngLeafGeo.dispose();

    // ---- 4. Optional Structure: Coir Moss Climbing Pole, Twine, Aerial Roots & Blooms ----
    if (hasMossPoleAndBlooms) {
        const poleGroup = markNamedPart(makeGroup('monstera_pole_group'));
        animGroup.add(poleGroup);

        const poleProfile = [
            [0, 0.08 * S], [L.rPole * 1.12, 0.08 * S], [L.rPole * 1.02, L.poleH * 0.45],
            [L.rPole * 0.94, L.poleH], [L.rPole * 0.65, L.poleH + 0.04 * S], [0, L.poleH + 0.05 * S]
        ];
        const mossPole = markNamedPart(makeMesh('monstera_moss_pole', makeLatheProfile(poleProfile, 14), matPole));
        mossPole.position.set(0, 0, L.poleZ);
        poleGroup.add(mossPole);

        const finialCap = makeMesh('monstera_pole_finial', makeSmoothBlob(L.rPole * 1.08, {
            wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.05, scaleY: 0.65, scaleZ: 1.05, seed: 19
        }), matMoss);
        finialCap.position.set(0, L.poleH + 0.03 * S, L.poleZ);
        poleGroup.add(finialCap);

        const twineWrapGeo = wrapRibbonOnSurface(
            (y) => {
                const t = Math.max(0, Math.min(1, y / L.poleH));
                return L.rPole * (1.10 - 0.16 * t);
            },
            0.34 * S, L.poleH * 0.82,
            { turns: 4.5, samples: 48, thickness: 0.014 * S, width: 0.022 * S, embed: 0.004 * S, profile: 'round' }
        );
        const twineWrap = makeMesh('monstera_pole_twine', twineWrapGeo, matTwine);
        twineWrap.position.set(0, 0, L.poleZ);
        poleGroup.add(twineWrap);

        // Aerial roots arching from upper nodes into soil mound
        const rootSpecs = [
            [[0.02, 0.42, 0.03], [0.16, 0.30, 0.14], [0.24, 0.14, 0.22]],
            [[-0.02, 0.58, 0.00], [-0.18, 0.36, -0.06], [-0.26, 0.14, -0.14]],
            [[0.03, 0.70, 0.01], [0.14, 0.48, -0.16], [0.18, 0.16, -0.24]],
            [[-0.01, 0.50, 0.03], [-0.14, 0.32, 0.16], [-0.20, 0.14, 0.26]]
        ];
        for (let r = 0; r < rootSpecs.length; r++) {
            const pts = rootSpecs[r].map(([rx, ry, rz]) => [rx * S, 0.14 * S + ry * L.stemH, rz * S]);
            pts[pts.length - 1][1] = 0.14 * S;
            const rootMesh = makeMesh(`monstera_aerial_root_${r + 1}`, makeTaperedTube(
                pts, [0.014 * S, 0.011 * S, 0.008 * S], 10, 6
            ), matPole);
            poleGroup.add(rootMesh);
        }

        // Two sculptural Monstera spathe & spadix blooms
        const bloomConfigs = [
            { pos: [0.18 * S, 0.14 * S + L.stemH * 0.78, 0.22 * S], yaw: 0.65, tilt: 0.22, sc: 1.0 },
            { pos: [-0.20 * S, 0.14 * S + L.stemH * 0.64, -0.18 * S], yaw: -2.35, tilt: 0.26, sc: 0.84 }
        ];
        const spadixProfile = [
            [0, 0], [0.024 * S, 0.02 * S], [0.032 * S, 0.12 * S],
            [0.026 * S, 0.22 * S], [0.014 * S, 0.26 * S], [0, 0.27 * S]
        ];
        const spadixGeo = makeLatheProfile(spadixProfile, 12);
        const spatheGeo = makeCurvedPatch(0.20 * S, 0.29 * S, 0.014 * S, 1.35, 0.42, { segX: 10, segY: 10, oval: 0.88 });

        for (let b = 0; b < bloomConfigs.length; b++) {
            const bc = bloomConfigs[b];
            const bGroup = makeGroup(`monstera_bloom_${b + 1}`);
            bGroup.position.set(bc.pos[0], bc.pos[1], bc.pos[2]);
            bGroup.rotation.set(bc.tilt, bc.yaw, 0);
            bGroup.scale.setScalar(bc.sc);
            poleGroup.add(bGroup);

            const bStem = makeMesh(`monstera_bloom_stalk_${b + 1}`, makeTaperedTube(
                [[0, -0.18 * S, -0.14 * S], [0, -0.06 * S, -0.04 * S], [0, 0.02 * S, 0]],
                [0.016 * S, 0.014 * S, 0.012 * S], 8, 6
            ), matStem);
            bGroup.add(bStem);

            const spathe = markNamedPart(makeMesh(`monstera_spathe_${b + 1}`, spatheGeo, matBloom));
            spathe.position.set(0, 0.14 * S, -0.02 * S);
            bGroup.add(spathe);

            const spadix = markNamedPart(makeMesh(`monstera_spadix_${b + 1}`, spadixGeo, matSpadix));
            spadix.position.set(0, 0.01 * S, 0.01 * S);
            bGroup.add(spadix);
        }
        spadixGeo.dispose();
        spatheGeo.dispose();
    }

    // ---- 5. Localized Dewdrop / Firefly Spore Night Accents (<= 10% Emissive Rule) ----
    const dewPositions = [
        [0.24 * S, 0.26 * S, 0.28 * S, 0.024 * S],
        [-0.26 * S, 0.24 * S, -0.22 * S, 0.022 * S],
        [0.12 * S, 0.14 * S + L.stemH * 1.22, 0.15 * S, 0.020 * S],
        [0.00, hasMossPoleAndBlooms ? L.poleH + 0.06 * S : 0.14 * S + L.stemH + 0.02 * S, hasMossPoleAndBlooms ? L.poleZ : 0.02 * S, 0.025 * S]
    ];
    for (let d = 0; d < dewPositions.length; d++) {
        const [dx, dy, dz, rDew] = dewPositions[d];
        const dewGeo = makeSmoothBlob(rDew, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.18, seed: 90 + d });
        const dew = makeMesh(`monstera_dewdrop_${d + 1}`, dewGeo, matDew, false);
        dew.position.set(dx, dy, dz);
        animGroup.add(dew);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, 0.14 * S, L.rMound * 1.02], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('canopy_perch', animGroup, [0, hasMossPoleAndBlooms ? L.poleH + 0.08 * S : L.plantH * 0.82, hasMossPoleAndBlooms ? L.poleZ : 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_monstera_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(canopyGroup, { name: 'col_monstera_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}