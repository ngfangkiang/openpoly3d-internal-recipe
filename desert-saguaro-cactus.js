// Asset: desert_saguaro_cactus | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Sonoran saguaro cactus with pleated ribs, asymmetric elbow arms, woody root collar, crown blossoms, woodpecker nest, and desert plinth.
export const meta = {
    id: 'desert_saguaro_cactus',
    name: 'Desert Saguaro Cactus',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'biome_landmark', 'night_bloom'],
    sceneTags: ['cactus', 'saguaro', 'desert', 'arid', 'nature', 'flora', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sonoran_jade', options: ['sonoran_jade', 'sunbaked_olive', 'twilight_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.2, min: 3.0, max: 5.4, step: 0.4 },
        armCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasBlossomsAndDecor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sonoran Bloom', values: { colorway: 'sonoran_jade', accentColor: '', trunkHeight: 4.2, armCount: 3, hasBlossomsAndDecor: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Desert Sprout', values: { colorway: 'sunbaked_olive', accentColor: '', trunkHeight: 3.0, armCount: 1, hasBlossomsAndDecor: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Ancient Giant Saguaro', values: { colorway: 'sonoran_jade', accentColor: '#FFD166', trunkHeight: 5.4, armCount: 4, hasBlossomsAndDecor: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlight Night Bloom', values: { colorway: 'twilight_sage', accentColor: '#FF9E2C', trunkHeight: 4.2, armCount: 2, hasBlossomsAndDecor: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunbaked Four-Arm', values: { colorway: 'sunbaked_olive', accentColor: '#FF5E7E', trunkHeight: 4.6, armCount: 4, hasBlossomsAndDecor: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arid_sandstone_mesa_arch', 'desert_prickly_pear_cluster', 'wild_west_wooden_signpost', 'arid_oasis_date_palm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeSmoothBlob, makeImplicitBlob, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sonoran_jade', 'sunbaked_olive', 'twilight_sage'], 'sonoran_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.0, 5.4, 4.2);
    const armCount = clampInt(options.armCount, 1, 4, 3);
    const hasBlossomsAndDecor = options.hasBlossomsAndDecor !== undefined ? Boolean(options.hasBlossomsAndDecor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, armCount, hasBlossomsAndDecor, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sonoran_jade: { cactus: '#3F8C4E', cactusDeep: '#2D6B3B', sand: '#E2C285', rock: '#B86E4B', bark: '#7A593E', spine: '#F2E5C6', petal: '#FFF6E5', agave: '#5D8E52', glow: '#FF9E2C' },
        sunbaked_olive: { cactus: '#5A8741', cactusDeep: '#42662E', sand: '#E5BC78', rock: '#C46842', bark: '#735138', spine: '#F5E8C8', petal: '#FFEED4', agave: '#6F8E47', glow: '#FF7A33' },
        twilight_sage: { cactus: '#3A7D65', cactusDeep: '#285C4B', sand: '#CFA982', rock: '#9E6252', bark: '#65493A', spine: '#EBE2CE', petal: '#FFF2EB', agave: '#4C7A68', glow: '#FFB74D' }
    };
    const pal = PALETTES[colorway] || PALETTES.sonoran_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.24 * S;
    const trunkBaseY = plinthH - 0.05 * S;
    const scaledTrunkH = trunkHeight * S;
    const L = strictLayout({
        S,
        armCount,
        hasBlossomsAndDecor,
        rPlinth: 1.38 * S,
        plinthH,
        trunkBaseY,
        trunkH: scaledTrunkH,
        trunkTopY: trunkBaseY + scaledTrunkH,
        rTrunkBase: 0.34 * S,
        rTrunkMid: 0.27 * S,
        rTrunkTop: 0.23 * S,
        rArmBase: 0.145 * S,
        rArmMid: 0.175 * S,
        rArmTip: 0.155 * S
    });

    const matCactus = makeMat('mat_cactus_body', 'organic_skin', {
        color: pal.cactus, roughness: 0.44, metalness: 0.03,
        clearcoat: 0.14, clearcoatRoughness: 0.42, aoBottom: 0.62, aoTop: 1.04
    });
    const matCactusDeep = makeMat('mat_cactus_collar', 'organic_skin', {
        color: pal.cactusDeep, roughness: 0.54, metalness: 0.02
    });
    const matSand = makeMat('mat_cactus_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.01, microKind: 'stone'
    });
    const matRock = makeMat('mat_cactus_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matBark = makeMat('mat_cactus_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark'
    });
    const matSpine = makeMat('mat_cactus_spine', 'secondary_trim', {
        color: pal.spine, roughness: 0.62, metalness: 0.04, microKind: 'horn_bone'
    });
    const matAgave = makeMat('mat_cactus_agave', 'primary_surface', {
        color: pal.agave, roughness: 0.74, metalness: 0.02
    });
    const matPetal = makeMat('mat_cactus_petal', 'cloth_accent', {
        color: pal.petal, roughness: 0.32, metalness: 0.02, clearcoat: 0.18, clearcoatRoughness: 0.30
    });
    const matNestDark = makeMat('mat_cactus_nest_dark', 'wood_natural', {
        color: '#2A1D15', roughness: 0.92, metalness: 0.0
    });
    const matBlossomCore = makeMat('mat_cactus_blossom_core', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sonoran_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cactus_body) matByName.mat_cactus_body.color.set(p.cactus);
        if (matByName.mat_cactus_collar) matByName.mat_cactus_collar.color.set(p.cactusDeep);
        if (matByName.mat_cactus_sand) matByName.mat_cactus_sand.color.set(p.sand);
        if (matByName.mat_cactus_rock) matByName.mat_cactus_rock.color.set(p.rock);
        if (matByName.mat_cactus_bark) matByName.mat_cactus_bark.color.set(p.bark);
        if (matByName.mat_cactus_spine) matByName.mat_cactus_spine.color.set(p.spine);
        if (matByName.mat_cactus_agave) matByName.mat_cactus_agave.color.set(p.agave);
        if (matByName.mat_cactus_petal) matByName.mat_cactus_petal.color.set(p.petal);
        if (matByName.mat_cactus_blossom_core) {
            matByName.mat_cactus_blossom_core.color.set(g);
            setDayEmissive(matByName.mat_cactus_blossom_core, g, 0.18);
            setNightEmissive(matByName.mat_cactus_blossom_core, g, 1.55);
        }
    });

    const makePleatedProfile = (ribs, ribDepth) => {
        const pts = [];
        const total = ribs * 2;
        for (let i = 0; i < total; i++) {
            const ang = (i / total) * Math.PI * 2;
            const r = i % 2 === 0 ? 1.0 + ribDepth : 1.0 - ribDepth * 0.85;
            pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        return pts;
    };

    const plinthPairs = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, 0.06 * S],
        [L.rPlinth * 0.98, 0.14 * S],
        [L.rPlinth * 0.88, L.plinthH * 0.88],
        [L.rPlinth * 0.52, L.plinthH],
        [0, L.plinthH + 0.02 * S]
    ];
    const plinthMesh = markNamedPart(makeMesh('saguaro_desert_plinth', makeLatheProfile(plinthPairs, lodSeg(24, 14)), matRock));
    animGroup.add(plinthMesh);

    const sandCapPairs = [
        [0, L.plinthH * 0.56],
        [L.rPlinth * 0.85, L.plinthH * 0.58],
        [L.rPlinth * 0.82, L.plinthH * 0.94],
        [L.rPlinth * 0.46, L.plinthH + 0.055 * S],
        [0, L.plinthH + 0.075 * S]
    ];
    const sandCap = markNamedPart(makeMesh('saguaro_sand_mound', makeLatheProfile(sandCapPairs, lodSeg(22, 14)), matSand));
    animGroup.add(sandCap);

    const rootCollarPairs = [
        [0, L.trunkBaseY - 0.02 * S],
        [L.rTrunkBase * 1.48, L.trunkBaseY - 0.02 * S],
        [L.rTrunkBase * 1.38, L.trunkBaseY + 0.12 * S],
        [L.rTrunkBase * 1.14, L.trunkBaseY + 0.28 * S],
        [L.rTrunkBase * 0.96, L.trunkBaseY + 0.42 * S],
        [0, L.trunkBaseY + 0.42 * S]
    ];
    const rootCollar = markNamedPart(makeMesh('saguaro_root_collar', makeLatheProfile(rootCollarPairs, lodSeg(18, 12)), matBark));
    animGroup.add(rootCollar);

    const trunkProfile = makePleatedProfile(12, 0.115);
    const trunkPath = [
        [0, L.trunkBaseY, 0],
        [0.02 * S, L.trunkBaseY + L.trunkH * 0.24, 0.015 * S],
        [-0.025 * S, L.trunkBaseY + L.trunkH * 0.54, 0.025 * S],
        [0.015 * S, L.trunkBaseY + L.trunkH * 0.82, -0.01 * S],
        [0.02 * S, L.trunkTopY - 0.14 * S, 0],
        [0.02 * S, L.trunkTopY, 0]
    ];
    const trunkStations = [
        { t: 0.0, profile: trunkProfile, scaleX: L.rTrunkBase * 1.15, scaleY: L.rTrunkBase * 1.15 },
        { t: 0.14, profile: trunkProfile, scaleX: L.rTrunkMid * 0.96, scaleY: L.rTrunkMid * 0.96 },
        { t: 0.48, profile: trunkProfile, scaleX: L.rTrunkMid * 1.08, scaleY: L.rTrunkMid * 1.08 },
        { t: 0.82, profile: trunkProfile, scaleX: L.rTrunkTop * 1.04, scaleY: L.rTrunkTop * 1.04 },
        { t: 0.94, profile: trunkProfile, scaleX: L.rTrunkTop * 0.78, scaleY: L.rTrunkTop * 0.78 },
        { t: 1.0, profile: trunkProfile, scaleX: L.rTrunkTop * 0.14, scaleY: L.rTrunkTop * 0.14 }
    ];
    const trunkGeo = makeLoftSurface(trunkPath, trunkStations, {
        tubularSeg: lodSeg(26, 14), radialSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const trunkMesh = markNamedPart(makeMesh('saguaro_main_trunk', trunkGeo, matCactus));
    animGroup.add(trunkMesh);

    const crownCapGeo = makeSmoothBlob(L.rTrunkTop * 0.72, { wSeg: 12, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 0.52, scaleZ: 1.0 });
    const crownCap = makeMesh('saguaro_crown_dome', crownCapGeo, matCactusDeep);
    crownCap.position.set(0.02 * S, L.trunkTopY - 0.03 * S, 0);
    animGroup.add(crownCap);

    const armSpecs = [
        { tag: 'arm_1', azDeg: 14, yFrac: 0.46, reach: 0.86 * S, upLen: 1.38 * S, rScale: 1.0 },
        { tag: 'arm_2', azDeg: 188, yFrac: 0.56, reach: 0.78 * S, upLen: 1.12 * S, rScale: 0.94 },
        { tag: 'arm_3', azDeg: -72, yFrac: 0.37, reach: 0.74 * S, upLen: 0.96 * S, rScale: 0.88 },
        { tag: 'arm_4', azDeg: 108, yFrac: 0.65, reach: 0.68 * S, upLen: 0.84 * S, rScale: 0.82 }
    ];
    const armProfile = makePleatedProfile(10, 0.11);
    const armTips = [];

    for (let i = 0; i < L.armCount; i++) {
        const sp = armSpecs[i];
        const az = (sp.azDeg * Math.PI) / 180;
        const cx = Math.cos(az);
        const cz = Math.sin(az);
        const yAttach = L.trunkBaseY + L.trunkH * sp.yFrac;
        const rBase = L.rArmBase * sp.rScale;
        const rMid = L.rArmMid * sp.rScale;
        const rTip = L.rArmTip * sp.rScale;
        const elbowR = sp.reach;
        const armTopY = yAttach + sp.upLen;

        const armPath = [
            [cx * (L.rTrunkMid * 0.45), yAttach, cz * (L.rTrunkMid * 0.45)],
            [cx * (L.rTrunkMid * 0.95 + elbowR * 0.34), yAttach - 0.03 * S, cz * (L.rTrunkMid * 0.95 + elbowR * 0.34)],
            [cx * (L.rTrunkMid * 0.95 + elbowR * 0.78), yAttach + 0.08 * S, cz * (L.rTrunkMid * 0.95 + elbowR * 0.78)],
            [cx * (L.rTrunkMid * 0.95 + elbowR), yAttach + 0.34 * S, cz * (L.rTrunkMid * 0.95 + elbowR)],
            [cx * (L.rTrunkMid * 0.95 + elbowR * 0.97), armTopY - 0.16 * S, cz * (L.rTrunkMid * 0.95 + elbowR * 0.97)],
            [cx * (L.rTrunkMid * 0.95 + elbowR * 0.96), armTopY, cz * (L.rTrunkMid * 0.95 + elbowR * 0.96)]
        ];
        const armStations = [
            { t: 0.0, profile: armProfile, scaleX: rBase * 0.86, scaleY: rBase * 0.86 },
            { t: 0.18, profile: armProfile, scaleX: rBase * 0.92, scaleY: rBase * 0.92 },
            { t: 0.45, profile: armProfile, scaleX: rMid * 1.05, scaleY: rMid * 1.05 },
            { t: 0.80, profile: armProfile, scaleX: rTip * 1.02, scaleY: rTip * 1.02 },
            { t: 0.94, profile: armProfile, scaleX: rTip * 0.74, scaleY: rTip * 0.74 },
            { t: 1.0, profile: armProfile, scaleX: rTip * 0.14, scaleY: rTip * 0.14 }
        ];
        const perpHint = [-cz, 0, cx];
        const armGeo = makeLoftSurface(armPath, armStations, {
            tubularSeg: lodSeg(20, 12), radialSeg: 20, normalHint: perpHint, smoothCapNormals: true
        });
        const armMesh = markNamedPart(makeMesh(`saguaro_${sp.tag}`, armGeo, matCactus));
        animGroup.add(armMesh);

        const collarPts = [];
        const collarR = rBase * 1.06;
        const cX0 = cx * (L.rTrunkMid * 0.96);
        const cZ0 = cz * (L.rTrunkMid * 0.96);
        for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2;
            const px = cX0 + (-cz * Math.cos(a)) * collarR;
            const py = yAttach + Math.sin(a) * collarR;
            const pz = cZ0 + (cx * Math.cos(a)) * collarR;
            collarPts.push([px, py, pz]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.032 * S, 14, 6, { closed: true });
        const collarMesh = makeMesh(`saguaro_${sp.tag}_collar`, collarGeo, matCactusDeep);
        animGroup.add(collarMesh);

        armTips.push({ pos: armPath[5], rTip });
    }

    const areoleGeo = makeSmoothBlob(0.024 * S, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0 });
    const areoleCoords = [
        [0, 0.28], [60, 0.42], [120, 0.58], [180, 0.35], [240, 0.68], [300, 0.78]
    ];
    for (let idx = 0; idx < areoleCoords.length; idx++) {
        const [deg, yF] = areoleCoords[idx];
        const rad = (deg * Math.PI) / 180;
        const rSurf = L.rTrunkMid * (1.10 - 0.10 * yF);
        const stud = makeMesh(`saguaro_areole_tuft_${idx + 1}`, areoleGeo, matSpine, false);
        stud.position.set(Math.cos(rad) * rSurf, L.trunkBaseY + L.trunkH * yF, Math.sin(rad) * rSurf);
        stud.rotation.set(0, -rad, Math.PI * 0.5);
        animGroup.add(stud);
    }
    areoleGeo.dispose();

    const boulderLayouts = [
        { x: 0.68 * S, z: 0.52 * S, r: 0.24 * S, sx: 1.25, sy: 0.72, sz: 1.05, ry: 0.4 },
        { x: -0.72 * S, z: 0.40 * S, r: 0.20 * S, sx: 1.15, sy: 0.68, sz: 0.95, ry: -0.6 },
        { x: -0.58 * S, z: -0.66 * S, r: 0.26 * S, sx: 1.30, sy: 0.78, sz: 1.10, ry: 1.1 }
    ];
    for (let bi = 0; bi < boulderLayouts.length; bi++) {
        const b = boulderLayouts[bi];
        const rockGeo = makeImplicitBlob([
            { op: 'add', pos: [0, 0, 0], r: b.r },
            { op: 'add', pos: [b.r * 0.55, -b.r * 0.14, b.r * 0.22], r: b.r * 0.68 },
            { op: 'sub', pos: [-b.r * 0.45, b.r * 0.42, -b.r * 0.2], r: b.r * 0.36 }
        ], { resolution: 14, blend: 0.14 * S, noiseAmp: 0.025 * S, seed: 101 + bi * 17 });
        const rockMesh = makeMesh(`desert_boulder_${bi + 1}`, rockGeo, matRock);
        rockMesh.position.set(b.x, L.plinthH + b.r * 0.30, b.z);
        rockMesh.scale.set(b.sx, b.sy, b.sz);
        rockMesh.rotation.y = b.ry;
        animGroup.add(rockMesh);
    }

    const agaveBladeGeo = makeRoundedBox(0.09 * S, 0.32 * S, 0.036 * S, 0.014 * S, 1, 2.3, 0.48);
    const agaveCenters = [[0.58 * S, -0.56 * S], [-0.46 * S, 0.72 * S]];
    for (let ci = 0; ci < agaveCenters.length; ci++) {
        const [ax, az] = agaveCenters[ci];
        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2 + ci * 0.55;
            const blade = makeMesh(`desert_agave_${ci + 1}_b${k + 1}`, agaveBladeGeo, matAgave);
            blade.position.set(ax + Math.cos(ang) * 0.07 * S, L.plinthH + 0.11 * S, az + Math.sin(ang) * 0.07 * S);
            blade.rotation.set(0, -ang + Math.PI * 0.5, 0);
            blade.rotateX(0.58);
            animGroup.add(blade);
        }
    }
    agaveBladeGeo.dispose();

    const buildBlossomCluster = (prefix, centerXYZ, rCrown) => {
        const coreGeo = makeSmoothBlob(rCrown * 0.28, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.85 });
        const petalGeo = makeSmoothBlob(rCrown * 0.24, { wSeg: 7, hSeg: 5, amp: 0.05, scaleX: 0.72, scaleY: 0.48, scaleZ: 1.35 });
        const core = makeMesh(`${prefix}_core`, coreGeo, matBlossomCore, false);
        core.position.set(centerXYZ[0], centerXYZ[1] + 0.04 * S, centerXYZ[2]);
        animGroup.add(core);
        for (let p = 0; p < 5; p++) {
            const a = (p / 5) * Math.PI * 2 + rand() * 0.15;
            const petal = makeMesh(`${prefix}_petal_${p + 1}`, petalGeo, matPetal, false);
            petal.position.set(
                centerXYZ[0] + Math.cos(a) * rCrown * 0.44,
                centerXYZ[1] + 0.025 * S,
                centerXYZ[2] + Math.sin(a) * rCrown * 0.44
            );
            petal.rotation.set(0, -a + Math.PI * 0.5, 0);
            petal.rotateX(-0.34);
            animGroup.add(petal);
        }
        coreGeo.dispose();
        petalGeo.dispose();
    };

    if (L.hasBlossomsAndDecor) {
        buildBlossomCluster('saguaro_crown_bloom', [0.02 * S, L.trunkTopY + 0.01 * S, 0], L.rTrunkTop * 0.92);
        for (let i = 0; i < Math.min(armTips.length, 2); i++) {
            buildBlossomCluster(`saguaro_arm${i + 1}_bloom`, armTips[i].pos, armTips[i].rTip * 0.88);
        }

        const nestY = L.trunkBaseY + L.trunkH * 0.72;
        const nestZ = L.rTrunkMid * 1.02;
        const nestRimGeo = makeLatheProfile([
            [0, -0.04 * S], [0.095 * S, -0.04 * S], [0.105 * S, 0.02 * S],
            [0.088 * S, 0.055 * S], [0.062 * S, 0.055 * S], [0.058 * S, 0.01 * S], [0, 0.01 * S]
        ], 14);
        const nestRim = markNamedPart(makeMesh('saguaro_woodpecker_nest_rim', nestRimGeo, matBark));
        nestRim.position.set(0.05 * S, nestY, nestZ);
        nestRim.rotation.set(Math.PI * 0.5, 0, -0.18);
        animGroup.add(nestRim);

        const nestPlug = makeMesh('saguaro_woodpecker_nest_cavity', makeSmoothBlob(0.056 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleZ: 0.45 }), matNestDark, false);
        nestPlug.position.set(0.05 * S, nestY, nestZ + 0.015 * S);
        animGroup.add(nestPlug);

        const pupProfile = makePleatedProfile(8, 0.11);
        const pupH = 0.72 * S;
        const pupX = -0.58 * S;
        const pupZ = -0.12 * S;
        const pupPath = [
            [pupX, L.plinthH - 0.04 * S, pupZ],
            [pupX - 0.03 * S, L.plinthH + pupH * 0.52, pupZ + 0.02 * S],
            [pupX - 0.02 * S, L.plinthH + pupH, pupZ + 0.01 * S]
        ];
        const pupGeo = makeLoftSurface(pupPath, [
            { t: 0.0, profile: pupProfile, scaleX: 0.14 * S, scaleY: 0.14 * S },
            { t: 0.55, profile: pupProfile, scaleX: 0.16 * S, scaleY: 0.16 * S },
            { t: 0.92, profile: pupProfile, scaleX: 0.11 * S, scaleY: 0.11 * S },
            { t: 1.0, profile: pupProfile, scaleX: 0.02 * S, scaleY: 0.02 * S }
        ], { tubularSeg: 12, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
        const pupMesh = markNamedPart(makeMesh('saguaro_baby_pup', pupGeo, matCactus));
        animGroup.add(pupMesh);

        const cairnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.42 * S, 0.16 * S, 0.03 * S, 2, 2.4, 0.88));
        const cairnMesh = markNamedPart(makeMesh('desert_trail_cairn', cairnGeo, matRock));
        cairnMesh.position.set(0.24 * S, L.plinthH + 0.19 * S, 0.78 * S);
        cairnMesh.rotation.y = 0.22;
        animGroup.add(cairnMesh);

        const motifMat = makeCanvasDecal('mat_desert_sunburst_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
                bgColor: pal.rock, primaryColor: '#F3D299', accentColor: glowHex
            });
        }, { width: 512, height: 512, roughness: 0.72, metalness: 0.04 });
        mountSurfaceDecal('desert_cairn_motif', cairnMesh, motifMat, [0.24 * S, 0.24 * S], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });
    }

    const perchPos = armTips.length > 0 ? armTips[0].pos : [0.02 * S, L.trunkTopY + 0.04 * S, 0];
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.02 * S, L.rPlinth * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0.02 * S, L.trunkTopY + 0.06 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('familiar_perch', animGroup, [perchPos[0], perchPos[1] + 0.04 * S, perchPos[2]], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(trunkMesh, { name: 'col_saguaro_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(plinthMesh, { name: 'col_saguaro_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (L.armCount >= 2) {
        addCollider({
            name: 'col_saguaro_arms',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.trunkBaseY + L.trunkH * 0.62, 0],
            halfExtents: [L.rTrunkMid + 0.92 * S, L.trunkH * 0.28, L.rTrunkMid + 0.78 * S],
            layer: 'foliage'
        });
    }

    void roleProfile;
    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}