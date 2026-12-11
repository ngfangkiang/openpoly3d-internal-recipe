// Asset: date_palm_tree | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi desert oasis date palm with curved ringed trunk, flared roots, multi-tier arching fronds, hanging date clusters & brass oasis lantern.
export const meta = {
    id: 'date_palm_tree',
    name: 'Date Palm Tree',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_canopy', 'harvestable_dates', 'night_lantern_accent', 'equippable_sockets'],
    sceneTags: ['tree', 'palm', 'date_palm', 'oasis', 'desert', 'nature', 'foliage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oasis_emerald', options: ['oasis_emerald', 'sunbaked_gold', 'twilight_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 5.4, min: 4.2, max: 7.2, step: 0.6 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.15 },
        hasDateClustersAndOasisProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oasis Emerald Palm', values: { colorway: 'oasis_emerald', accentColor: '', trunkHeight: 5.4, foliageSpread: 1.0, hasDateClustersAndOasisProps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Dune Palm', values: { colorway: 'sunbaked_gold', accentColor: '', trunkHeight: 4.2, foliageSpread: 0.8, hasDateClustersAndOasisProps: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Oasis Giant', values: { colorway: 'oasis_emerald', accentColor: '', trunkHeight: 7.2, foliageSpread: 1.25, hasDateClustersAndOasisProps: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Oasis', values: { colorway: 'twilight_jade', accentColor: '#FF9E2C', trunkHeight: 5.4, foliageSpread: 1.1, hasDateClustersAndOasisProps: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Sunbaked Palm', values: { colorway: 'sunbaked_gold', accentColor: '#FFBE42', trunkHeight: 6.0, foliageSpread: 1.1, hasDateClustersAndOasisProps: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_oasis_well', 'sandstone_market_tent', 'desert_sand_dune_rocks', 'caravan_water_jars'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeLoftSurface, makeSmoothBlob, makeFaceted, makeStrutBetween,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oasis_emerald', 'sunbaked_gold', 'twilight_jade'], 'oasis_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 4.2, 7.2, 5.4);
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.25, 1.0);
    const hasDateClustersAndOasisProps = options.hasDateClustersAndOasisProps !== undefined ? Boolean(options.hasDateClustersAndOasisProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, foliageSpread, hasDateClustersAndOasisProps, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oasis_emerald: {
            bark: '#8E623C', barkDark: '#654225', frond: '#3D8C46', frondLight: '#63AD4F',
            sand: '#E2C285', stone: '#B9986B', dateFruit: '#D9822B', terracotta: '#BA5A38',
            water: '#3AA6B8', glow: '#FF9E2C'
        },
        sunbaked_gold: {
            bark: '#986B43', barkDark: '#6D492A', frond: '#6C9438', frondLight: '#96B248',
            sand: '#E8C98E', stone: '#C4A06E', dateFruit: '#C96824', terracotta: '#B55532',
            water: '#46A9A2', glow: '#FFBE42'
        },
        twilight_jade: {
            bark: '#755339', barkDark: '#4F3522', frond: '#2A7254', frondLight: '#42966E',
            sand: '#C9AE82', stone: '#8F7F6B', dateFruit: '#DE8E35', terracotta: '#9E4E34',
            water: '#29839E', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oasis_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.48 * S,
        plinthH: 0.24 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.26 * S,
        rTrunkTop: 0.16 * S,
        leanX: 0.36 * S,
        leanZ: 0.22 * S,
        crownY: (0.20 + trunkHeight) * S,
        rCrown: 0.30 * S,
        frondLen: 2.05 * foliageSpread * S,
        frondW: 0.56 * foliageSpread * S,
        hasDateClustersAndOasisProps
    });

    const matBark = makeMat('mat_palm_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark'
    });
    const matBarkDark = makeMat('mat_palm_fiber', 'wood_natural', {
        color: pal.barkDark, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matFrond = makeMat('mat_palm_frond', 'primary_surface', {
        color: pal.frond, roughness: 0.56, metalness: 0.02, aoMode: 'warm', aoBottom: 0.72
    });
    const matFrondLight = makeMat('mat_palm_frond_light', 'secondary_trim', {
        color: pal.frondLight, roughness: 0.52, metalness: 0.02, aoMode: 'warm', aoBottom: 0.76
    });
    const matSand = makeMat('mat_oasis_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.01, microKind: 'stone'
    });
    const matStone = makeMat('mat_oasis_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matDate = makeMat('mat_date_fruit', 'organic_skin', {
        color: pal.dateFruit, roughness: 0.34, metalness: 0.04
    });
    const matTerracotta = makeMat('mat_oasis_terracotta', 'secondary_trim', {
        color: pal.terracotta, roughness: 0.72, metalness: 0.02
    });
    const matBrass = makeMat('mat_oasis_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_oasis_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.85
    });
    const matWater = makeMat('mat_oasis_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.18, clearcoat: 0.7, clearcoatRoughness: 0.12
    });
    const matGlow = makeMat('mat_oasis_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, baseColor: pal.frond, tipColor: pal.frondLight
    });
    const matGrassTuft = makeMat('mat_oasis_grass_tuft', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.74, metalness: 0.01, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oasis_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_palm_bark) matByName.mat_palm_bark.color.set(p.bark);
        if (matByName.mat_palm_fiber) matByName.mat_palm_fiber.color.set(p.barkDark);
        if (matByName.mat_palm_frond) matByName.mat_palm_frond.color.set(p.frond);
        if (matByName.mat_palm_frond_light) matByName.mat_palm_frond_light.color.set(p.frondLight);
        if (matByName.mat_oasis_sand) matByName.mat_oasis_sand.color.set(p.sand);
        if (matByName.mat_oasis_stone) matByName.mat_oasis_stone.color.set(p.stone);
        if (matByName.mat_date_fruit) matByName.mat_date_fruit.color.set(p.dateFruit);
        if (matByName.mat_oasis_terracotta) matByName.mat_oasis_terracotta.color.set(p.terracotta);
        if (matByName.mat_oasis_water) matByName.mat_oasis_water.color.set(p.water);
        if (matByName.mat_oasis_lantern_glow) {
            matByName.mat_oasis_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_oasis_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_oasis_lantern_glow, g, 1.55);
        }
    });

    // 1. Rounded Miniature Desert Plinth & Oasis Pool
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.35],
        [L.rPlinth * 0.96, L.plinthH * 0.72],
        [L.rPlinth * 0.68, L.plinthH],
        [L.rPlinth * 0.32, L.plinthH * 1.24],
        [0, L.plinthH * 1.28]
    ];
    const plinthMesh = markNamedPart(makeMesh('palm_sand_plinth', makeLatheProfile(plinthProfile, lodSeg(20, 14)), matSand));
    animGroup.add(plinthMesh);

    const rimProfile = [
        [0, 0.005 * S],
        [L.rPlinth * 1.03, 0.005 * S],
        [L.rPlinth * 1.04, L.plinthH * 0.28],
        [L.rPlinth * 0.97, L.plinthH * 0.42],
        [0, L.plinthH * 0.42]
    ];
    const rimMesh = makeMesh('palm_stone_rim', makeLatheProfile(rimProfile, lodSeg(18, 12)), matStone);
    animGroup.add(rimMesh);

    const poolProfile = [
        [0, 0],
        [0.44 * S, 0],
        [0.48 * S, 0.025 * S],
        [0.42 * S, 0.045 * S],
        [0, 0.048 * S]
    ];
    const poolMesh = markNamedPart(makeMesh('palm_oasis_pool', makeLatheProfile(poolProfile, lodSeg(14, 10), [1.18, 1.0, 0.86]), matWater, false));
    poolMesh.position.set(0.56 * S, L.plinthH * 0.82, 0.44 * S);
    animGroup.add(poolMesh);

    // 2. Curved Date Palm Trunk Spine & 1.6x Flared Root Buttresses
    const evalTrunkPos = (t) => {
        const y = L.plinthH * 0.75 + t * L.trunkH;
        const bend = Math.sin(t * Math.PI * 0.78);
        const sCurve = Math.sin(t * Math.PI * 1.35) * 0.16;
        const x = L.leanX * (bend + sCurve);
        const z = L.leanZ * (t * t * 0.85 + bend * 0.28);
        return [x, y, z];
    };

    const evalTrunkRadius = (t) => {
        const baseFlare = t < 0.18 ? Math.pow(1 - t / 0.18, 2) * 0.11 * S : 0;
        const topSwelling = t > 0.86 ? Math.pow((t - 0.86) / 0.14, 2) * 0.05 * S : 0;
        return L.rTrunkBase * (1 - t) + L.rTrunkTop * t + baseFlare + topSwelling;
    };

    const trunkSteps = 10;
    const trunkPts = [];
    const trunkRadii = [];
    for (let i = 0; i <= trunkSteps; i++) {
        const t = i / trunkSteps;
        trunkPts.push(evalTrunkPos(t));
        trunkRadii.push(evalTrunkRadius(t));
    }
    const trunkMesh = markNamedPart(makeMesh('palm_trunk_core', makeTaperedTube(trunkPts, trunkRadii, lodSeg(16, 10), lodSeg(10, 8), { capEnds: true }), matBark));
    animGroup.add(trunkMesh);

    // 5 Flared Root Buttresses (1.6x root spread, embedded cleanly into sand mound)
    const rootCount = 5;
    for (let ri = 0; ri < rootCount; ri++) {
        const ang = (ri / rootCount) * Math.PI * 2 + 0.35 + (rand() - 0.5) * 0.22;
        const rReach = L.rTrunkBase * (1.75 + (ri % 2) * 0.25);
        const p0 = evalTrunkPos(0.12);
        const rootPts = [
            [p0[0] + Math.cos(ang) * L.rTrunkBase * 0.45, p0[1] + 0.08 * S, p0[2] + Math.sin(ang) * L.rTrunkBase * 0.45],
            [Math.cos(ang) * rReach * 0.62, L.plinthH * 1.15, Math.sin(ang) * rReach * 0.62],
            [Math.cos(ang) * rReach, L.plinthH * 0.55, Math.sin(ang) * rReach]
        ];
        const rootMesh = makeMesh(`palm_root_${ri + 1}`, makeTaperedTube(rootPts, [0.095 * S, 0.075 * S, 0.045 * S], 6, 6, { capEnds: true }), matBark);
        animGroup.add(rootMesh);
    }

    // Sculpted Ringed Bark Collars (Iconic Date Palm Leaf-Scar Segments)
    const ringCount = Math.max(9, Math.round(trunkHeight * 2.1));
    const upVec = new THREE.Vector3(0, 1, 0);
    const tangentVec = new THREE.Vector3();
    const quatTmp = new THREE.Quaternion();
    for (let k = 0; k < ringCount; k++) {
        const t = 0.09 + (k / (ringCount - 1)) * 0.85;
        const pCurr = evalTrunkPos(t);
        const pPrev = evalTrunkPos(Math.max(0, t - 0.03));
        const pNext = evalTrunkPos(Math.min(1, t + 0.03));
        tangentVec.set(pNext[0] - pPrev[0], pNext[1] - pPrev[1], pNext[2] - pPrev[2]).normalize();

        const rCol = evalTrunkRadius(t);
        const colH = (L.trunkH / ringCount) * 0.78;
        const ringProfile = [
            [0, -colH * 0.5],
            [rCol * 1.04, -colH * 0.5],
            [rCol * 1.16, colH * 0.08],
            [rCol * 1.24, colH * 0.36],
            [rCol * 1.06, colH * 0.5],
            [0, colH * 0.5]
        ];
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile(ringProfile, lodSeg(9, 7)), 0.12);
        const ringMat = k % 3 === 0 ? matBarkDark : matBark;
        const ringMesh = makeMesh(`palm_bark_ring_${k + 1}`, ringGeo, ringMat);
        ringMesh.position.set(pCurr[0], pCurr[1], pCurr[2]);
        quatTmp.setFromUnitVectors(upVec, tangentVec);
        ringMesh.quaternion.copy(quatTmp);
        ringMesh.rotateY((k * 0.65) + (rand() - 0.5) * 0.2);
        ringMesh.rotateZ((rand() - 0.5) * 0.05);
        animGroup.add(ringMesh);
    }

    // 3. Fibrous Crownshaft Bulb at Apex
    const apexPos = evalTrunkPos(1.0);
    const crownProfile = [
        [0, -0.18 * S],
        [L.rTrunkTop * 1.08, -0.16 * S],
        [L.rCrown * 1.05, 0.04 * S],
        [L.rCrown * 0.92, 0.24 * S],
        [L.rCrown * 0.48, 0.38 * S],
        [0, 0.42 * S]
    ];
    const crownMesh = markNamedPart(makeMesh('palm_crownshaft', makeLatheProfile(crownProfile, lodSeg(12, 8)), matBarkDark));
    crownMesh.position.set(apexPos[0], apexPos[1], apexPos[2]);
    animGroup.add(crownMesh);

    // 4. Multi-Tier Sculpted Arching Date Palm Fronds (3 Tiers + Central Spears)
    const frondCrossSection = [
        [0, 0.045],
        [0.48, 0.015],
        [1.0, -0.045],
        [0.52, -0.085],
        [0, -0.055],
        [-0.52, -0.085],
        [-1.0, -0.045],
        [-0.48, 0.015]
    ];

    const buildFrond = (name, azRad, tierCfg, matLeaf) => {
        const len = L.frondLen * tierCfg.lenMul;
        const wMax = L.frondW * tierCfg.wMul;
        const riseY = len * tierCfg.riseRatio;
        const droopY = len * tierCfg.droopRatio;

        const pathPts = [];
        const stations = [];
        const samples = 6;
        for (let i = 0; i <= samples; i++) {
            const u = i / samples;
            const zDist = u * len;
            const yArch = Math.sin(u * Math.PI * 0.72) * riseY - Math.pow(u, 2.25) * droopY;
            pathPts.push([0, yArch, zDist]);

            const widthEnv = u < 0.14
                ? 0.18 + (u / 0.14) * 0.52
                : Math.sin(Math.min(1, (u - 0.08) / 0.92) * Math.PI * 0.88);
            const sx = Math.max(0.03 * S, wMax * 0.5 * Math.max(0.08, widthEnv));
            const sy = Math.max(0.016 * S, (0.055 - u * 0.032) * S);
            stations.push({ t: u, profile: frondCrossSection, scaleX: sx, scaleY: sy });
        }

        const bladeGeo = makeLoftSurface(pathPts, stations, {
            tubularSeg: lodSeg(8, 6), radialSeg: 8,
            normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
        const bladeMesh = makeMesh(name, bladeGeo, matLeaf);

        const rachisPts = pathPts.map((pt, idx) => [pt[0], pt[1] + (idx === 0 ? 0 : 0.014 * S), pt[2] * 0.94]);
        const rachisRadii = [0.042 * S, 0.036 * S, 0.028 * S, 0.022 * S, 0.016 * S, 0.011 * S, 0.007 * S];
        const rachisMesh = makeMesh(`${name}_rachis`, makeTaperedTube(rachisPts, rachisRadii, 6, 5, { capEnds: true }), matBark);

        const frondGroup = new THREE.Group();
        frondGroup.name = `${name}_grp`;
        frondGroup.add(bladeMesh, rachisMesh);
        frondGroup.position.set(
            apexPos[0] + Math.sin(azRad) * L.rCrown * 0.25,
            apexPos[1] + tierCfg.yOff * S,
            apexPos[2] + Math.cos(azRad) * L.rCrown * 0.25
        );
        frondGroup.rotation.set(tierCfg.pitchRad, azRad, (rand() - 0.5) * 0.08);
        animGroup.add(frondGroup);
        return frondGroup;
    };

    // Lower drooping tier (5 fronds)
    for (let i = 0; i < 5; i++) {
        const az = (i / 5) * Math.PI * 2 + 0.18 + (rand() - 0.5) * 0.14;
        buildFrond(`palm_frond_low_${i + 1}`, az, {
            lenMul: 0.96, wMul: 1.0, riseRatio: 0.24, droopRatio: 0.58, yOff: 0.12, pitchRad: 0.12
        }, matFrond);
    }
    // Middle hero arching tier (6 fronds)
    for (let i = 0; i < 6; i++) {
        const az = (i / 6) * Math.PI * 2 + 0.52 + (rand() - 0.5) * 0.12;
        buildFrond(`palm_frond_mid_${i + 1}`, az, {
            lenMul: 1.06, wMul: 1.04, riseRatio: 0.44, droopRatio: 0.42, yOff: 0.22, pitchRad: -0.14
        }, i % 2 === 0 ? matFrond : matFrondLight);
    }
    // Upper young upright tier (4 fronds)
    for (let i = 0; i < 4; i++) {
        const az = (i / 4) * Math.PI * 2 + 0.95 + (rand() - 0.5) * 0.15;
        buildFrond(`palm_frond_top_${i + 1}`, az, {
            lenMul: 0.72, wMul: 0.78, riseRatio: 0.56, droopRatio: 0.18, yOff: 0.30, pitchRad: -0.52
        }, matFrondLight);
    }

    // 5. Grounded Desert Rocks & Grass Tufts (Strictly Clamped Inside Plinth)
    const rockSpecs = [
        [-0.64 * S, 0.48 * S, 0.24 * S, 1.25, 0.72, 1.05],
        [-0.86 * S, -0.32 * S, 0.20 * S, 1.15, 0.68, 0.95],
        [0.42 * S, -0.68 * S, 0.22 * S, 1.20, 0.75, 1.10]
    ];
    for (const [ri, [rx, rz, rad, sx, sy, sz]] of rockSpecs.entries()) {
        const rGeo = makeFaceted(makeSmoothBlob(rad, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + ri * 7 }));
        const rock = makeMesh(`oasis_rock_${ri + 1}`, rGeo, matStone);
        rock.position.set(rx, L.plinthH * 0.92 + rad * sy * 0.35, rz);
        rock.rotation.y = rand() * Math.PI * 2;
        animGroup.add(rock);
    }

    const tuftPositions = [
        [0.44 * S, 0.14 * S],
        [-0.42 * S, 0.58 * S],
        [-0.58 * S, -0.44 * S],
        [0.24 * S, -0.56 * S]
    ];
    for (const [ti, [tx, tz]] of tuftPositions.entries()) {
        const tuft = makeGroundFoliageClump(`oasis_grass_${ti + 1}`, matGrassTuft, {
            blades: 5, width: 0.28 * S, height: 0.36 * S, tiltDeg: 28, shadow: false
        });
        tuft.position.set(tx, L.plinthH * 0.90, tz);
        tuft.rotation.y = ti * 1.45;
        animGroup.add(tuft);
    }

    // 6. Structure Knob: Hanging Golden Date Clusters, Terracotta Amphora, Hieroglyph Marker & Brass Oasis Lantern
    if (L.hasDateClustersAndOasisProps) {
        const dateBerryGeo = makeSmoothBlob(0.068 * S, { wSeg: 7, hSeg: 5, amp: 0.05, scaleX: 0.82, scaleY: 1.32, scaleZ: 0.82 });
        const clusterCount = 4;
        for (let ci = 0; ci < clusterCount; ci++) {
            const cAng = (ci / clusterCount) * Math.PI * 2 + 0.42;
            const sx = Math.sin(cAng);
            const cz = Math.cos(cAng);
            const stalkPts = [
                [apexPos[0] + sx * L.rCrown * 0.45, apexPos[1] + 0.08 * S, apexPos[2] + cz * L.rCrown * 0.45],
                [apexPos[0] + sx * (L.rCrown + 0.20 * S), apexPos[1] - 0.04 * S, apexPos[2] + cz * (L.rCrown + 0.20 * S)],
                [apexPos[0] + sx * (L.rCrown + 0.28 * S), apexPos[1] - 0.36 * S, apexPos[2] + cz * (L.rCrown + 0.28 * S)]
            ];
            const stalk = makeMesh(`date_stalk_${ci + 1}`, makeTaperedTube(stalkPts, [0.032 * S, 0.024 * S, 0.018 * S], 6, 5, { capEnds: true }), matBarkDark);
            animGroup.add(stalk);

            const tip = stalkPts[2];
            for (let bi = 0; bi < 7; bi++) {
                const bAng = (bi / 7) * Math.PI * 2 + ci * 0.6;
                const bRad = (bi === 0 ? 0 : 0.082 * S);
                const bY = bi === 0 ? -0.14 * S : (bi % 2 === 0 ? -0.02 * S : -0.10 * S);
                const berry = makeMesh(`date_fruit_${ci + 1}_${bi + 1}`, dateBerryGeo, matDate);
                berry.position.set(tip[0] + Math.cos(bAng) * bRad, tip[1] + bY, tip[2] + Math.sin(bAng) * bRad);
                berry.rotation.z = (rand() - 0.5) * 0.25;
                animGroup.add(berry);
            }
        }
        dateBerryGeo.dispose();

        // Hanging Brass Oasis Lantern (Hero Asymmetric Night Focal Point)
        const hookPos = evalTrunkPos(0.56);
        const rAtHook = evalTrunkRadius(0.56);
        const armEnd = [hookPos[0] + rAtHook + 0.42 * S, hookPos[1] + 0.06 * S, hookPos[2] + 0.14 * S];
        makeStrutBetween('oasis_lantern_peg', [hookPos[0], hookPos[1], hookPos[2]], armEnd, [0.036 * S, 0.026 * S], matBarkDark, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('oasis_lantern_brace', [hookPos[0] + rAtHook * 0.6, hookPos[1] - 0.26 * S, hookPos[2] + 0.06 * S], [armEnd[0] - 0.14 * S, armEnd[1] - 0.02 * S, armEnd[2] - 0.04 * S], 0.022 * S, matBarkDark, { parent: animGroup, embed: 0.03 * S });

        const lantTopY = armEnd[1] - 0.22 * S;
        makeStrutBetween('oasis_lantern_chain', armEnd, [armEnd[0], lantTopY, armEnd[2]], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lantCapProfile = [
            [0, 0], [0.15 * S, 0], [0.12 * S, 0.06 * S], [0.05 * S, 0.12 * S], [0, 0.13 * S]
        ];
        const lantCap = makeMesh('oasis_lantern_cap', makeLatheProfile(lantCapProfile, 6), matBrass);
        lantCap.position.set(armEnd[0], lantTopY - 0.11 * S, armEnd[2]);
        const lantGlass = markNamedPart(makeMesh('oasis_lantern_core', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.11 * S, 0.14 * S], [0.095 * S, 0.26 * S], [0, 0.26 * S]], 6), matGlow, false));
        lantGlass.position.set(armEnd[0], lantTopY - 0.36 * S, armEnd[2]);
        const lantBase = makeMesh('oasis_lantern_base', makeLatheProfile([[0, 0], [0.09 * S, 0], [0.13 * S, 0.05 * S], [0, 0.05 * S]], 6), matBrass);
        lantBase.position.set(armEnd[0], lantTopY - 0.40 * S, armEnd[2]);
        animGroup.add(lantCap, lantGlass, lantBase);

        // Hand-Thrown Terracotta Water Amphora at Root Base
        const jarProfile = [
            [0, 0], [0.12 * S, 0], [0.22 * S, 0.16 * S], [0.23 * S, 0.32 * S],
            [0.12 * S, 0.44 * S], [0.10 * S, 0.54 * S], [0.14 * S, 0.58 * S],
            [0.11 * S, 0.60 * S], [0, 0.60 * S]
        ];
        const jarPos = [-0.46 * S, L.plinthH * 0.92, 0.58 * S];
        const jarMesh = markNamedPart(makeMesh('oasis_terracotta_jar', makeLatheProfile(jarProfile, lodSeg(12, 8)), matTerracotta));
        jarMesh.position.set(jarPos[0], jarPos[1], jarPos[2]);
        jarMesh.rotation.z = 0.06;
        animGroup.add(jarMesh);

        for (const sgn of [-1, 1]) {
            const hPts = [
                [jarPos[0] + sgn * 0.10 * S, jarPos[1] + 0.50 * S, jarPos[2]],
                [jarPos[0] + sgn * 0.26 * S, jarPos[1] + 0.44 * S, jarPos[2]],
                [jarPos[0] + sgn * 0.20 * S, jarPos[1] + 0.30 * S, jarPos[2]]
            ];
            animGroup.add(makeMesh(`oasis_jar_handle_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(hPts, 0.022 * S, 6, 5, { capEnds: true }), matTerracotta));
        }

        // Desert Sandstone Waymarker Plaque with 512px Arid Hieroglyph Decal
        const markerMesh = markNamedPart(makeMesh('oasis_waymarker_stone', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.54 * S, 0.16 * S, 0.03 * S, 2, 2.45, 0.88)), matStone));
        markerMesh.position.set(0.18 * S, L.plinthH * 0.88 + 0.25 * S, 0.84 * S);
        markerMesh.rotation.y = 0.24;
        animGroup.add(markerMesh);

        const hieroglyphMat = makeCanvasDecal('mat_oasis_hieroglyph', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
                bgColor: pal.stone, primaryColor: '#5B3E22', accentColor: '#D4A24C'
            });
        }, { width: 512, height: 512, roughness: 0.68, metalness: 0.12 });
        mountSurfaceDecal('oasis_waymarker_decal', markerMesh, hieroglyphMat, [0.26 * S, 0.36 * S], {
            face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
        });
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [apexPos[0], apexPos[1] + 0.44 * S, apexPos[2]], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.leanX * 0.7 + L.rTrunkBase, L.plinthH + L.trunkH * 0.56, L.leanZ * 0.5], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_palm_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_palm_trunk', type: 'capsule', parentNode: animGroup,
        center: [L.leanX * 0.6, L.plinthH + L.trunkH * 0.5, L.leanZ * 0.5],
        radius: L.rTrunkBase * 1.15, height: L.trunkH, axis: 'y', layer: 'foliage'
    });
    addCollider({
        name: 'col_palm_canopy', type: 'sphere', parentNode: animGroup,
        center: [apexPos[0], apexPos[1] + 0.15 * S, apexPos[2]],
        radius: L.frondLen * 0.82, layer: 'foliage'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}