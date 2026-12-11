// Asset: desert_yucca_plant | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Vinyl-chibi desert yucca diorama with fibrous trunk, layered sword-leaf rosette, flowering panicle & sandstone cluster.

export const meta = {
    id: 'desert_yucca_plant',
    name: 'Desert Yucca Plant',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cluster', 'desert_flora', 'bloom_accent', 'diorama_plinth'],
    sceneTags: ['desert', 'yucca', 'plant', 'arid', 'succulent', 'foliage', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mojave_sage', options: ['mojave_sage', 'sonoran_jade', 'sunset_agave'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 0.85, min: 0.45, max: 1.25, step: 0.2 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.1 },
        hasFlowerStalk: { type: 'boolean', group: 'structure', default: true },
        hasOffshootAndRocks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Mojave Blooming Yucca',
            values: { colorway: 'mojave_sage', accentColor: '', trunkHeight: 0.85, foliageSpread: 1.0, hasFlowerStalk: true, hasOffshootAndRocks: true, nightMode: false }
        },
        compact_min: {
            label: 'Young Desert Sprout',
            values: { colorway: 'mojave_sage', accentColor: '', trunkHeight: 0.45, foliageSpread: 0.8, hasFlowerStalk: false, hasOffshootAndRocks: false, nightMode: false }
        },
        grand_max: {
            label: 'Giant Sonoran Yucca',
            values: { colorway: 'sonoran_jade', accentColor: '', trunkHeight: 1.25, foliageSpread: 1.2, hasFlowerStalk: true, hasOffshootAndRocks: true, nightMode: false }
        },
        night_or_state: {
            label: 'Moonbloom Night Yucca',
            values: { colorway: 'sunset_agave', accentColor: '#FFBE42', trunkHeight: 0.85, foliageSpread: 1.1, hasFlowerStalk: true, hasOffshootAndRocks: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Agave Cluster (No Bloom)',
            values: { colorway: 'sunset_agave', accentColor: '#FF9E2C', trunkHeight: 1.05, foliageSpread: 0.9, hasFlowerStalk: false, hasOffshootAndRocks: true, nightMode: false }
        }
    },
    relatedAssets: ['arid_saguaro_cactus', 'desert_sandstone_arch', 'oasis_date_palm', 'adobe_frontier_well'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeLoftSurface,
        makeSmoothBlob, makeRoundedBox, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mojave_sage', 'sonoran_jade', 'sunset_agave'], 'mojave_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 0.45, 1.25, 0.85);
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.2, 1.0);
    const hasFlowerStalk = options.hasFlowerStalk !== undefined ? Boolean(options.hasFlowerStalk) : true;
    const hasOffshootAndRocks = options.hasOffshootAndRocks !== undefined ? Boolean(options.hasOffshootAndRocks) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, trunkHeight, foliageSpread, hasFlowerStalk, hasOffshootAndRocks, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        mojave_sage: {
            leafMain: '#5C8A58', leafDark: '#3E6542', leafTip: '#89B476',
            bark: '#8A6642', thatch: '#B68F5E', sand: '#E2C285', mulch: '#B88958',
            rock: '#C46E4B', rockDark: '#9A5138', petal: '#FFF6E5', stalk: '#7E8F56', glow: '#FFBE42'
        },
        sonoran_jade: {
            leafMain: '#3E8264', leafDark: '#2A5E49', leafTip: '#6CB58D',
            bark: '#7B5B3E', thatch: '#A8865B', sand: '#DFBD7F', mulch: '#AE8051',
            rock: '#B86A4E', rockDark: '#8F4D36', petal: '#F7F5E6', stalk: '#6C8A5B', glow: '#7CF5A8'
        },
        sunset_agave: {
            leafMain: '#4E7D78', leafDark: '#355A59', leafTip: '#82ADA6',
            bark: '#7E543B', thatch: '#B57F54', sand: '#E6B87E', mulch: '#B5774B',
            rock: '#CC5E43', rockDark: '#963F2E', petal: '#FFF0D8', stalk: '#9A784E', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mojave_sage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rPlinth: 0.78 + (foliageSpread - 0.8) * 0.25,
        plinthH: 0.16,
        mulchH: 0.045,
        trunkH: trunkHeight,
        rTrunkBase: 0.145,
        rTrunkTop: 0.095,
        bladeLen: 0.56 * foliageSpread,
        bladeW: 0.088 * (0.9 + 0.1 * foliageSpread),
        bladeThick: 0.028,
        stalkH: hasFlowerStalk ? 0.68 + trunkHeight * 0.18 : 0,
        rBell: 0.056,
        offshootH: hasOffshootAndRocks ? trunkHeight * 0.42 + 0.12 : 0,
        rRockMain: 0.21
    });

    const matSand = makeMat('mat_yucca_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.02, aoMode: 'warm' });
    const matMulch = makeMat('mat_yucca_mulch', 'stone_mineral', { color: pal.mulch, roughness: 0.92, metalness: 0.02, aoMode: 'warm' });
    const matRock = makeMat('mat_yucca_rock', 'stone_mineral', { color: pal.rock, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle' });
    const matRockDark = makeMat('mat_yucca_rock_dark', 'stone_mineral', { color: pal.rockDark, roughness: 0.86, metalness: 0.03 });
    const matBark = makeMat('mat_yucca_bark', 'wood_natural', { color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark' });
    const matThatch = makeMat('mat_yucca_thatch', 'wood_natural', { color: pal.thatch, roughness: 0.82, metalness: 0.02, microKind: 'bark' });
    const matLeafMain = makeMat('mat_yucca_leaf_main', 'primary_surface', { color: pal.leafMain, roughness: 0.46, metalness: 0.04, aoMode: 'warm' });
    const matLeafDark = makeMat('mat_yucca_leaf_dark', 'secondary_trim', { color: pal.leafDark, roughness: 0.50, metalness: 0.04, aoMode: 'warm' });
    const matLeafTip = makeMat('mat_yucca_leaf_tip', 'primary_surface', { color: pal.leafTip, roughness: 0.42, metalness: 0.04, aoMode: 'warm' });
    const matStalk = makeMat('mat_yucca_stalk', 'secondary_trim', { color: pal.stalk, roughness: 0.58, metalness: 0.03 });
    const matPetal = makeMat('mat_yucca_petal', 'cloth_accent', { color: pal.petal, roughness: 0.32, metalness: 0.04, aoMode: 'warm' });
    const matBloomCore = makeMat('mat_yucca_bloom_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mojave_sage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_yucca_sand) matByName.mat_yucca_sand.color.set(p.sand);
        if (matByName.mat_yucca_mulch) matByName.mat_yucca_mulch.color.set(p.mulch);
        if (matByName.mat_yucca_rock) matByName.mat_yucca_rock.color.set(p.rock);
        if (matByName.mat_yucca_rock_dark) matByName.mat_yucca_rock_dark.color.set(p.rockDark);
        if (matByName.mat_yucca_bark) matByName.mat_yucca_bark.color.set(p.bark);
        if (matByName.mat_yucca_thatch) matByName.mat_yucca_thatch.color.set(p.thatch);
        if (matByName.mat_yucca_leaf_main) matByName.mat_yucca_leaf_main.color.set(p.leafMain);
        if (matByName.mat_yucca_leaf_dark) matByName.mat_yucca_leaf_dark.color.set(p.leafDark);
        if (matByName.mat_yucca_leaf_tip) matByName.mat_yucca_leaf_tip.color.set(p.leafTip);
        if (matByName.mat_yucca_stalk) matByName.mat_yucca_stalk.color.set(p.stalk);
        if (matByName.mat_yucca_petal) matByName.mat_yucca_petal.color.set(p.petal);
        if (matByName.mat_yucca_bloom_core) {
            matByName.mat_yucca_bloom_core.color.set(g);
            setDayEmissive(matByName.mat_yucca_bloom_core, g, 0.18);
            setNightEmissive(matByName.mat_yucca_bloom_core, g, 1.5);
        }
    });

    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.32],
        [L.rPlinth * 0.92, L.plinthH * 0.78],
        [L.rPlinth * 0.74, L.plinthH],
        [0, L.plinthH * 1.06]
    ];
    const plinthMesh = markNamedPart(makeMesh('yucca_sand_plinth', makeLatheProfile(plinthProfile, lodSeg(20, 12), [1.06, 1.0, 0.96]), matSand));
    animGroup.add(plinthMesh);

    const mulchProfile = [
        [0, L.plinthH * 0.88],
        [L.rPlinth * 0.44, L.plinthH * 0.90],
        [L.rPlinth * 0.39, L.plinthH + L.mulchH * 0.72],
        [L.rPlinth * 0.24, L.plinthH + L.mulchH],
        [0, L.plinthH + L.mulchH * 1.05]
    ];
    const mulchMesh = makeMesh('yucca_soil_mound', makeLatheProfile(mulchProfile, lodSeg(16, 10)), matMulch);
    animGroup.add(mulchMesh);

    const baseY = L.plinthH + L.mulchH * 0.65;
    const crownX = 0.04;
    const crownZ = -0.02;
    const crownY = baseY + L.trunkH;

    const trunkPts = [
        [0, baseY - 0.04, 0],
        [0.015, baseY + L.trunkH * 0.30, 0.02],
        [0.035, baseY + L.trunkH * 0.66, -0.01],
        [crownX, crownY + 0.02, crownZ]
    ];
    const trunkRadii = [L.rTrunkBase * 1.38, L.rTrunkBase * 0.92, L.rTrunkTop * 1.08, L.rTrunkTop];
    const trunkMesh = markNamedPart(makeMesh(
        'yucca_main_trunk',
        makeTaperedTube(trunkPts, trunkRadii, lodSeg(10, 6), lodSeg(10, 8), { capEnds: true }),
        matBark
    ));
    animGroup.add(trunkMesh);

    const skirtTiers = 3;
    for (let t = 0; t < skirtTiers; t++) {
        const u = 0.36 + t * 0.23;
        const sy = baseY + L.trunkH * u;
        const sx = crownX * u;
        const sz = crownZ * u;
        const rInner = L.rTrunkTop * (1.18 - t * 0.06);
        const rOuter = rInner + 0.075 - t * 0.008;
        const hTier = 0.11;
        const collarPts = [
            [0, -hTier * 0.5],
            [rOuter, -hTier * 0.48],
            [rOuter * 0.90, -hTier * 0.05],
            [rInner * 1.06, hTier * 0.45],
            [0, hTier * 0.5]
        ];
        const collar = makeMesh(`yucca_thatch_collar_${t + 1}`, makeLatheProfile(collarPts, lodSeg(10, 7)), matThatch);
        collar.position.set(sx, sy, sz);
        collar.rotation.set((rand() - 0.5) * 0.08, t * 0.65, (rand() - 0.5) * 0.08);
        animGroup.add(collar);
    }

    const bladeCrossSection = [
        [-1.0, 0.22],
        [0.0, -0.46],
        [1.0, 0.22],
        [0.72, 0.62],
        [0.0, 0.18],
        [-0.72, 0.62]
    ];

    const buildBladeGeo = (len, w, thick, archDrop) => {
        const path = [
            [0, 0, -0.025],
            [0, len * 0.05, len * 0.34],
            [0, len * 0.015, len * 0.70],
            [0, -len * archDrop, len]
        ];
        const stations = [
            { t: 0.0, profile: bladeCrossSection, scaleX: w * 0.52, scaleY: thick * 0.75 },
            { t: 0.32, profile: bladeCrossSection, scaleX: w * 0.58, scaleY: thick * 0.58 },
            { t: 0.72, profile: bladeCrossSection, scaleX: w * 0.34, scaleY: thick * 0.38 },
            { t: 1.0, profile: bladeCrossSection, scaleX: 0.004, scaleY: 0.004 }
        ];
        return makeLoftSurface(path, stations, {
            tubularSeg: lodSeg(5, 4),
            radialSeg: 6,
            normalHint: [1, 0, 0],
            binormalHint: [0, 1, 0],
            smoothCapNormals: true
        });
    };

    const populateRosette = (prefix, centerPos, scaleFactor, tiersSpec, parentGroup) => {
        const goldenAngle = 2.3999632;
        let idx = 0;
        for (const tier of tiersSpec) {
            const bGeo = buildBladeGeo(
                L.bladeLen * scaleFactor * tier.lenMult,
                L.bladeW * scaleFactor * tier.wMult,
                L.bladeThick * scaleFactor,
                tier.archDrop
            );
            for (let i = 0; i < tier.count; i++) {
                idx++;
                const az = tier.azOffset + i * (Math.PI * 2 / tier.count) + (rand() - 0.5) * 0.14 + idx * 0.03 * goldenAngle;
                const pitchRad = -(tier.elevDeg + (rand() - 0.5) * 6) * Math.PI / 180;
                const bMesh = makeMesh(`${prefix}_blade_${idx}`, bGeo, tier.mat);
                bMesh.position.set(
                    centerPos[0] + Math.sin(az) * tier.rOffset * scaleFactor,
                    centerPos[1] + tier.yOffset * scaleFactor,
                    centerPos[2] + Math.cos(az) * tier.rOffset * scaleFactor
                );
                bMesh.rotation.order = 'YXZ';
                bMesh.rotation.set(pitchRad, az, (rand() - 0.5) * 0.08);
                parentGroup.add(bMesh);
            }
            bGeo.dispose();
        }
        const heartMesh = makeMesh(
            `${prefix}_rosette_heart`,
            makeSmoothBlob(0.085 * scaleFactor, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0 }),
            matLeafTip
        );
        heartMesh.position.set(centerPos[0], centerPos[1] + 0.05 * scaleFactor, centerPos[2]);
        parentGroup.add(heartMesh);
    };

    const mainRosetteGroup = markNamedPart(new THREE.Group());
    mainRosetteGroup.name = 'yucca_main_rosette';
    animGroup.add(mainRosetteGroup);

    populateRosette('yucca_main', [crownX, crownY, crownZ], 1.0, [
        { count: 9, lenMult: 1.05, wMult: 1.05, archDrop: 0.14, elevDeg: 14, rOffset: 0.045, yOffset: -0.02, azOffset: 0.15, mat: matLeafDark },
        { count: 8, lenMult: 0.96, wMult: 0.96, archDrop: 0.08, elevDeg: 40, rOffset: 0.032, yOffset: 0.025, azOffset: 0.52, mat: matLeafMain },
        { count: 6, lenMult: 0.78, wMult: 0.84, archDrop: 0.03, elevDeg: 68, rOffset: 0.018, yOffset: 0.055, azOffset: 0.95, mat: matLeafTip }
    ], mainRosetteGroup);

    const foliageMeshes = [trunkMesh, mainRosetteGroup];

    let topY = crownY + L.bladeLen * 0.76;
    if (hasFlowerStalk) {
        const stalkTopX = crownX - 0.05;
        const stalkTopZ = crownZ + 0.04;
        const stalkTopY = crownY + L.stalkH;
        topY = stalkTopY + 0.08;

        const stalkPts = [
            [crownX, crownY - 0.02, crownZ],
            [crownX - 0.015, crownY + L.stalkH * 0.38, crownZ + 0.02],
            [crownX - 0.035, crownY + L.stalkH * 0.72, crownZ + 0.035],
            [stalkTopX, stalkTopY, stalkTopZ]
        ];
        const stalkMesh = markNamedPart(makeMesh(
            'yucca_flower_stalk',
            makeTaperedTube(stalkPts, [0.034, 0.026, 0.019, 0.011], lodSeg(10, 6), lodSeg(8, 6), { capEnds: true }),
            matStalk
        ));
        animGroup.add(stalkMesh);
        foliageMeshes.push(stalkMesh);

        const bellProfile = [
            [0, L.rBell * 1.35],
            [L.rBell * 0.34, L.rBell * 1.15],
            [L.rBell * 0.78, L.rBell * 0.62],
            [L.rBell, -L.rBell * 0.15],
            [L.rBell * 0.86, -L.rBell * 0.55],
            [0, -L.rBell * 0.35]
        ];
        const bellGeo = makeLatheProfile(bellProfile, lodSeg(10, 7));
        const coreGeo = makeSmoothBlob(L.rBell * 0.34, { wSeg: 6, hSeg: 5, amp: 0.05, scaleY: 1.25 });

        const bellCount = 10;
        for (let b = 0; b < bellCount; b++) {
            const u = 0.42 + (b / (bellCount - 1)) * 0.54;
            const ang = b * 2.39996;
            const spreadR = 0.095 * (1.15 - (u - 0.42) * 0.95);
            const sx = crownX + (stalkTopX - crownX) * u;
            const sy = crownY + L.stalkH * u;
            const sz = crownZ + (stalkTopZ - crownZ) * u;
            const bx = sx + Math.sin(ang) * spreadR;
            const by = sy - 0.015;
            const bz = sz + Math.cos(ang) * spreadR;

            const stemMesh = makeMesh(
                `yucca_bloom_pedicel_${b + 1}`,
                makeTaperedTube([[sx, sy, sz], [bx, by + L.rBell * 0.9, bz]], [0.008, 0.006], 3, 5, { capEnds: true }),
                matStalk
            );
            const bellMesh = makeMesh(`yucca_bloom_bell_${b + 1}`, bellGeo, matPetal);
            bellMesh.position.set(bx, by, bz);
            bellMesh.rotation.order = 'YXZ';
            bellMesh.rotation.set(0.32, ang, 0);

            const coreMesh = makeMesh(`yucca_bloom_stamen_${b + 1}`, coreGeo, matBloomCore, false);
            coreMesh.position.set(bx + Math.sin(ang) * 0.008, by - L.rBell * 0.34, bz + Math.cos(ang) * 0.008);
            animGroup.add(stemMesh, bellMesh, coreMesh);
        }
        bellGeo.dispose();
        coreGeo.dispose();

        const crownBud = makeMesh('yucca_apex_bud', makeSmoothBlob(L.rBell * 0.62, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 1.45 }), matPetal);
        crownBud.position.set(stalkTopX, stalkTopY + 0.025, stalkTopZ);
        animGroup.add(crownBud);
    }

    if (hasOffshootAndRocks) {
        const pupBaseX = -0.24;
        const pupBaseZ = 0.16;
        const pupTopX = -0.36;
        const pupTopZ = 0.25;
        const pupTopY = baseY + L.offshootH;
        const pupTrunk = markNamedPart(makeMesh(
            'yucca_offshoot_trunk',
            makeTaperedTube(
                [[pupBaseX * 0.55, baseY - 0.03, pupBaseZ * 0.55], [pupBaseX, baseY + L.offshootH * 0.45, pupBaseZ], [pupTopX, pupTopY, pupTopZ]],
                [0.092, 0.072, 0.056],
                lodSeg(7, 5),
                lodSeg(8, 6),
                { capEnds: true }
            ),
            matBark
        ));
        animGroup.add(pupTrunk);

        const pupRosette = markNamedPart(new THREE.Group());
        pupRosette.name = 'yucca_offshoot_rosette';
        animGroup.add(pupRosette);
        populateRosette('yucca_pup', [pupTopX, pupTopY, pupTopZ], 0.56, [
            { count: 6, lenMult: 1.0, wMult: 1.0, archDrop: 0.12, elevDeg: 20, rOffset: 0.035, yOffset: -0.01, azOffset: 0.4, mat: matLeafMain },
            { count: 4, lenMult: 0.82, wMult: 0.85, archDrop: 0.05, elevDeg: 54, rOffset: 0.02, yOffset: 0.03, azOffset: 1.1, mat: matLeafTip }
        ], pupRosette);
        foliageMeshes.push(pupTrunk, pupRosette);

        const maxRockDist = L.rPlinth * 0.62;
        const rockDefs = [
            { name: 'yucca_boulder_main', x: maxRockDist * 0.72, z: -maxRockDist * 0.48, r: L.rRockMain, sx: 1.25, sy: 0.78, sz: 1.05, mat: matRock, ry: 0.45 },
            { name: 'yucca_boulder_side', x: maxRockDist * 0.82, z: maxRockDist * 0.34, r: L.rRockMain * 0.72, sx: 1.15, sy: 0.68, sz: 0.92, mat: matRockDark, ry: -0.62 },
            { name: 'yucca_boulder_rear', x: -maxRockDist * 0.52, z: -maxRockDist * 0.68, r: L.rRockMain * 0.64, sx: 1.18, sy: 0.62, sz: 1.0, mat: matRock, ry: 1.15 }
        ];
        for (const rd of rockDefs) {
            const bMesh = markNamedPart(makeMesh(
                rd.name,
                makeSmoothBlob(rd.r, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: rd.sx, scaleY: rd.sy, scaleZ: rd.sz }),
                rd.mat
            ));
            bMesh.position.set(rd.x, L.plinthH + rd.r * rd.sy * 0.52 - 0.025, rd.z);
            bMesh.rotation.set(0.06, rd.ry, -0.05);
            animGroup.add(bMesh);
        }

        const markerStone = markNamedPart(makeMesh(
            'yucca_desert_marker_stone',
            makeRoundedBox(0.22, 0.25, 0.09, 0.026, 2, 2.45, 0.88),
            matRock
        ));
        markerStone.position.set(maxRockDist * 0.38, L.plinthH + 0.105, maxRockDist * 0.62);
        markerStone.rotation.set(-0.18, 0.38, 0.04);
        animGroup.add(markerStone);

        const sunDecalMat = makeCanvasDecal('mat_yucca_sun_motif', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
                bgColor: pal.rockDark,
                primaryColor: '#E6B84C',
                accentColor: glowHex
            });
        }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.14 });

        mountSurfaceDecal('yucca_sun_marker_decal', markerStone, sunDecalMat, [0.145, 0.145], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.005,
            conformToSurface: 'auto',
            parent: animGroup
        });
    }

    const pebbleGeo = makeSmoothBlob(0.055, { wSeg: 7, hSeg: 5, amp: 0.12, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05 });
    const pebbleCoords = [
        [-0.32, 0.34],
        [0.14, 0.42],
        [-0.44, -0.18],
        [0.36, -0.34]
    ];
    for (let p = 0; p < pebbleCoords.length; p++) {
        const [px, pz] = pebbleCoords[p];
        const peb = makeMesh(`yucca_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matRockDark : matRock);
        peb.position.set(px, L.plinthH + 0.015, pz);
        peb.rotation.set(0.05, p * 1.1, -0.04);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    addSocket('tile_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [crownX, topY, crownZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinthMesh, { name: 'col_yucca_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(foliageMeshes, { name: 'col_yucca_foliage', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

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