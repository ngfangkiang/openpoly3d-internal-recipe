// Asset: giant_mushroom_tree | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi
// Primary: curved flared mycelium stalk + hero spotted cap | Secondary: shelf caps, toadstools, rune rock | Tertiary: glowing spore lanterns

export const meta = {
    id: 'giant_mushroom_tree',
    name: 'Giant Mushroom Tree',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_night', 'canopy_shelter', 'equippable_sockets'],
    sceneTags: ['mushroom', 'tree', 'fungi', 'fantasy', 'forest', 'elven', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_cap', options: ['crimson_cap', 'azure_mycelium', 'amber_chanterelle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.6, max: 4.4, step: 0.3 },
        capSpread: { type: 'number', group: 'proportion', default: 1.85, min: 1.45, max: 2.35, step: 0.15 },
        canopyTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasSporeLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crimson Toadstool', values: { colorway: 'crimson_cap', accentColor: '', trunkHeight: 3.4, capSpread: 1.85, canopyTiers: 2, hasSporeLanterns: true, nightMode: false } },
        compact_min: { label: 'Young Sprout', values: { colorway: 'amber_chanterelle', accentColor: '', trunkHeight: 2.6, capSpread: 1.45, canopyTiers: 1, hasSporeLanterns: false, nightMode: false } },
        grand_max: { label: 'Ancient Mycelium', values: { colorway: 'azure_mycelium', accentColor: '', trunkHeight: 4.4, capSpread: 2.35, canopyTiers: 3, hasSporeLanterns: true, nightMode: false } },
        night_or_state: { label: 'Bioluminescent Grove', values: { colorway: 'azure_mycelium', accentColor: '#00E5FF', trunkHeight: 3.7, capSpread: 2.0, canopyTiers: 2, hasSporeLanterns: true, nightMode: true } },
        alt_silhouette: { label: 'Broad Parasol Cluster', values: { colorway: 'crimson_cap', accentColor: '#FF9E2C', trunkHeight: 2.9, capSpread: 2.2, canopyTiers: 3, hasSporeLanterns: false, nightMode: false } }
    },
    relatedAssets: ['glowing_toadstool_cluster', 'elven_moss_waystone', 'forest_spore_lantern_post', 'fairy_ring_fern_patch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeImplicitBlob, makeGroundFoliageClump,
        makeFoliageAlphaTexture, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, registerMaterialEffect,
        inferWorldTerrainRoleProfile, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_cap', 'azure_mycelium', 'amber_chanterelle'], 'crimson_cap');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.6, 4.4, 3.4);
    const capSpread = clamp(options.capSpread, 1.45, 2.35, 1.85);
    const canopyTiers = clampInt(options.canopyTiers, 1, 3, 2);
    const hasSporeLanterns = options.hasSporeLanterns !== undefined ? Boolean(options.hasSporeLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, trunkHeight, capSpread, canopyTiers, hasSporeLanterns, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_cap: {
            cap: '#C93B4B', spot: '#FFF6E5', stalk: '#EADBC8', gills: '#F2C9A0',
            moss: '#4D9646', soil: '#6E4F3A', stone: '#78808C', glow: '#FF9E2C', runeBg: '#4E5866'
        },
        azure_mycelium: {
            cap: '#2D6EC4', spot: '#DCEFFF', stalk: '#D8E0EB', gills: '#8FD3F4',
            moss: '#35846B', soil: '#524959', stone: '#687385', glow: '#00E5FF', runeBg: '#3A465C'
        },
        amber_chanterelle: {
            cap: '#D9822B', spot: '#FFF2CC', stalk: '#EFE0C4', gills: '#F5B864',
            moss: '#5CA343', soil: '#735338', stone: '#7D7A72', glow: '#FFBE42', runeBg: '#5C5447'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_cap;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        trunkH: trunkHeight,
        rCap: capSpread,
        capH: capSpread * 0.66,
        plinthH: 0.28,
        rPlinth: Math.max(1.38, capSpread * 0.74),
        stalkBaseY: 0.14,
        rStalkBase: 0.52,
        rStalkMid: 0.31,
        rStalkTop: 0.36,
        stalkLeanX: 0.24,
        stalkLeanZ: 0.14,
        canopyTiers,
        hasSporeLanterns: hasSporeLanterns ? 1 : 0
    });

    const matSoil = makeMat('mat_mush_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_mush_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStone = makeMat('mat_mush_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matStalk = makeMat('mat_mush_stalk', 'wood_natural', {
        color: pal.stalk, roughness: 0.76, metalness: 0.02, microKind: 'bark',
        aoBottom: 0.62, aoTop: 1.0
    });
    const matCap = makeMat('mat_mush_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.44, metalness: 0.04, microKind: 'cork',
        aoBottom: 0.72, aoTop: 1.0
    });
    const matSpot = makeMat('mat_mush_spot', 'secondary_trim', {
        color: pal.spot, roughness: 0.38, metalness: 0.04
    });
    const matGills = makeMat('mat_mush_gills', 'cloth_accent', {
        color: pal.gills, roughness: 0.56, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matBrass = makeMat('mat_mush_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matSporeGlow = makeMat('mat_mush_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matSporeGlow, { pulseHz: 0.55, pulseAmpRange: [0.82, 1.18] });

    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, baseColor: '#2E6F40', tipColor: '#76C45B'
    });
    const matFern = makeMat('mat_mush_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, transparent: false,
        side: THREE.DoubleSide, roughness: 0.74, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_cap;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mush_cap) matByName.mat_mush_cap.color.set(p.cap);
        if (matByName.mat_mush_spot) matByName.mat_mush_spot.color.set(p.spot);
        if (matByName.mat_mush_stalk) matByName.mat_mush_stalk.color.set(p.stalk);
        if (matByName.mat_mush_moss) matByName.mat_mush_moss.color.set(p.moss);
        if (matByName.mat_mush_soil) matByName.mat_mush_soil.color.set(p.soil);
        if (matByName.mat_mush_gills) {
            matByName.mat_mush_gills.color.set(p.gills);
            setDayEmissive(matByName.mat_mush_gills, g, 0.08);
            setNightEmissive(matByName.mat_mush_gills, g, 0.55);
        }
        if (matByName.mat_mush_spore_glow) {
            matByName.mat_mush_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_mush_spore_glow, g, 0.35);
            setNightEmissive(matByName.mat_mush_spore_glow, g, 1.55);
        }
    });

    const evalStalkPoint = (t) => [
        Math.sin(t * Math.PI * 1.15) * L.stalkLeanX,
        L.stalkBaseY + t * L.trunkH,
        Math.sin(t * Math.PI * 0.92) * L.stalkLeanZ
    ];
    const evalStalkRadius = (t) => {
        const rootFlare = Math.pow(Math.max(0, 1 - t * 3.1), 2.0) * (L.rStalkBase - L.rStalkMid);
        const topFlare = Math.pow(Math.max(0, (t - 0.72) / 0.28), 1.8) * (L.rStalkTop - L.rStalkMid);
        return L.rStalkMid + rootFlare + topFlare;
    };
    const evalCapDome = (u, rCap, hCap) => {
        const ang = u * Math.PI * 0.5;
        return [rCap * Math.pow(Math.sin(ang), 0.88), hCap * Math.pow(Math.cos(ang), 0.78)];
    };
    const makeMushroomCapGeo = (rCap, hCap, segs) => {
        const pairs = [
            [0, hCap * 0.14],
            [rCap * 0.82, hCap * 0.08],
            [rCap * 0.94, -hCap * 0.05],
            [rCap * 1.01, hCap * 0.01]
        ];
        const steps = 11;
        for (let k = 1; k <= steps; k++) {
            const u = 1 - k / steps;
            pairs.push(evalCapDome(u, rCap, hCap));
        }
        return makeLatheProfile(pairs, segs);
    };

    const plinthPairs = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth * 1.02, L.plinthH * 0.28],
        [L.rPlinth * 0.98, L.plinthH * 0.72],
        [L.rPlinth * 0.88, L.plinthH * 0.94],
        [0, L.plinthH]
    ];
    const plinthSoil = markNamedPart(makeMesh('mush_plinth_base', makeLatheProfile(plinthPairs, lodSeg(22, 12)), matSoil));
    animGroup.add(plinthSoil);

    const mossCapPairs = [
        [0, L.plinthH * 0.62],
        [L.rPlinth * 0.90, L.plinthH * 0.62],
        [L.rPlinth * 0.95, L.plinthH * 0.82],
        [L.rPlinth * 0.86, L.plinthH * 1.02],
        [L.rPlinth * 0.54, L.plinthH * 1.12],
        [0, L.plinthH * 1.15]
    ];
    const plinthMoss = markNamedPart(makeMesh('mush_plinth_moss', makeLatheProfile(mossCapPairs, lodSeg(22, 12)), matMoss));
    animGroup.add(plinthMoss);

    const stalkPts = [];
    const stalkRadii = [];
    const stalkSteps = 12;
    for (let i = 0; i <= stalkSteps; i++) {
        const t = i / stalkSteps;
        stalkPts.push(evalStalkPoint(t));
        stalkRadii.push(evalStalkRadius(t));
    }
    const mainStalk = markNamedPart(makeMesh(
        'mush_main_stalk',
        makeTaperedTube(stalkPts, stalkRadii, lodSeg(18, 10), lodSeg(14, 8), { capEnds: true }),
        matStalk
    ));
    animGroup.add(mainStalk);

    const rootAngles = [0.38, 1.92, 3.45, 5.05];
    for (let i = 0; i < rootAngles.length; i++) {
        const ang = rootAngles[i];
        const rLen = L.rPlinth * (0.58 + (i % 2) * 0.08);
        const startPt = evalStalkPoint(0.14);
        const rootPts = [
            [startPt[0] + Math.cos(ang) * L.rStalkMid * 0.45, startPt[1] + 0.10, startPt[2] + Math.sin(ang) * L.rStalkMid * 0.45],
            [Math.cos(ang) * (L.rStalkBase * 0.92), L.plinthH + 0.22, Math.sin(ang) * (L.rStalkBase * 0.92)],
            [Math.cos(ang) * rLen, L.plinthH * 0.72, Math.sin(ang) * rLen]
        ];
        const rootMesh = makeMesh(
            `mush_root_${i + 1}`,
            makeTaperedTube(rootPts, [0.22, 0.15, 0.08], lodSeg(8, 6), lodSeg(8, 6), { capEnds: true }),
            matStalk
        );
        animGroup.add(rootMesh);
    }

    const ringCenter = evalStalkPoint(0.68);
    const rAtRing = evalStalkRadius(0.68);
    const ringPairs = [
        [rAtRing * 0.72, 0.14],
        [rAtRing * 1.12, 0.10],
        [rAtRing * 1.54, -0.04],
        [rAtRing * 1.62, -0.14],
        [rAtRing * 1.44, -0.18],
        [rAtRing * 1.05, -0.02],
        [rAtRing * 0.72, 0.02]
    ];
    const stemRing = markNamedPart(makeMesh('mush_stem_annulus', makeLatheProfile(ringPairs, lodSeg(18, 10)), matSpot));
    stemRing.position.set(ringCenter[0], ringCenter[1], ringCenter[2]);
    stemRing.rotation.set(0.06, 0, -0.08);
    animGroup.add(stemRing);

    const capOrigin = evalStalkPoint(0.96);
    const heroCapGroup = makeGroup('mush_hero_cap_group');
    heroCapGroup.position.set(capOrigin[0], capOrigin[1], capOrigin[2]);
    heroCapGroup.rotation.set(0.05, 0.18, -0.06);
    animGroup.add(heroCapGroup);

    const heroCap = markNamedPart(makeMesh('mush_hero_cap', makeMushroomCapGeo(L.rCap, L.capH, lodSeg(24, 14)), matCap));
    heroCapGroup.add(heroCap);

    const gillPlatePairs = [
        [0, L.capH * 0.02],
        [L.rCap * 0.85, L.capH * 0.06],
        [L.rCap * 0.88, L.capH * 0.12],
        [0, L.capH * 0.15]
    ];
    const heroGills = markNamedPart(makeMesh('mush_hero_gills', makeLatheProfile(gillPlatePairs, lodSeg(20, 12)), matGills));
    heroCapGroup.add(heroGills);

    const gillCount = 12;
    const upVec = new THREE.Vector3(0, 1, 0);
    for (let g = 0; g < gillCount; g++) {
        const ang = (g / gillCount) * Math.PI * 2;
        const pIn = [Math.cos(ang) * L.rStalkTop * 0.75, L.capH * 0.04, Math.sin(ang) * L.rStalkTop * 0.75];
        const pOut = [Math.cos(ang) * L.rCap * 0.84, L.capH * 0.06, Math.sin(ang) * L.rCap * 0.84];
        const ribGeo = makeTaperedTube([pIn, pOut], [0.028, 0.018], 4, 6, { capEnds: true });
        const rib = makeMesh(`mush_gill_rib_${g + 1}`, ribGeo, matGills, false);
        heroCapGroup.add(rib);
    }

    const spotSpecs = [
        [0.18, 0.55, 0.24], [0.34, 2.25, 0.22], [0.38, 4.30, 0.25],
        [0.54, 0.15, 0.20], [0.58, 1.45, 0.19], [0.56, 3.05, 0.21], [0.60, 5.15, 0.18],
        [0.74, 0.85, 0.16], [0.76, 2.55, 0.17], [0.74, 4.10, 0.16], [0.78, 5.75, 0.15]
    ];
    const baseSpotGeo = makeSmoothBlob(1.0, { wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), amp: 0.08, scaleX: 1.08, scaleY: 0.36, scaleZ: 0.96, seed: 17 });
    for (let s = 0; s < spotSpecs.length; s++) {
        const [u, theta, rSpotFrac] = spotSpecs[s];
        const [rSurf, ySurf] = evalCapDome(u, L.rCap, L.capH);
        const [rA, yA] = evalCapDome(Math.max(0.01, u - 0.025), L.rCap, L.capH);
        const [rB, yB] = evalCapDome(Math.min(0.99, u + 0.025), L.rCap, L.capH);
        const dr = rB - rA;
        const dy = yB - yA;
        const nLen = Math.hypot(-dy, dr) || 1;
        const nRad = -dy / nLen;
        const nY = dr / nLen;
        const normalVec = new THREE.Vector3(nRad * Math.cos(theta), nY, nRad * Math.sin(theta)).normalize();
        const rSpot = L.rCap * rSpotFrac;
        const embed = rSpot * 0.14;
        const spot = makeMesh(`mush_cap_spot_${s + 1}`, baseSpotGeo, matSpot);
        spot.scale.set(rSpot, rSpot, rSpot);
        spot.position.set(
            rSurf * Math.cos(theta) - normalVec.x * embed,
            ySurf - normalVec.y * embed,
            rSurf * Math.sin(theta) - normalVec.z * embed
        );
        spot.quaternion.setFromUnitVectors(upVec, normalVec);
        heroCapGroup.add(spot);
    }

    const shelfConfigs = [
        { t: 0.44, az: 0.55, reach: 0.92, rCap: L.rCap * 0.38, tilt: 0.12 },
        { t: 0.56, az: 3.65, reach: 0.86, rCap: L.rCap * 0.34, tilt: 0.10 },
        { t: 0.32, az: 2.15, reach: 0.78, rCap: L.rCap * 0.30, tilt: 0.14 },
        { t: 0.64, az: 5.10, reach: 0.74, rCap: L.rCap * 0.28, tilt: 0.08 }
    ];
    const activeShelves = canopyTiers === 1 ? 0 : (canopyTiers === 2 ? 2 : 4);
    let perchPos = [L.rCap * 0.45, L.trunkH * 0.55, 0.35];

    for (let sh = 0; sh < activeShelves; sh++) {
        const cfg = shelfConfigs[sh];
        const anchor = evalStalkPoint(cfg.t);
        const dirX = Math.cos(cfg.az);
        const dirZ = Math.sin(cfg.az);
        const tipX = anchor[0] + dirX * cfg.reach;
        const tipY = anchor[1] + 0.34;
        const tipZ = anchor[2] + dirZ * cfg.reach;
        const branchPts = [
            [anchor[0], anchor[1] - 0.04, anchor[2]],
            [anchor[0] + dirX * cfg.reach * 0.55, anchor[1] + 0.04, anchor[2] + dirZ * cfg.reach * 0.55],
            [tipX, tipY, tipZ]
        ];
        const branchMesh = makeMesh(
            `mush_shelf_stalk_${sh + 1}`,
            makeTaperedTube(branchPts, [0.16, 0.12, 0.10], lodSeg(8, 6), lodSeg(8, 6), { capEnds: true }),
            matStalk
        );
        animGroup.add(branchMesh);

        const hShelf = cfg.rCap * 0.62;
        const shelfGrp = makeGroup(`mush_shelf_cap_group_${sh + 1}`);
        shelfGrp.position.set(tipX, tipY - 0.03, tipZ);
        shelfGrp.rotation.set(dirZ * cfg.tilt, cfg.az, -dirX * cfg.tilt);
        animGroup.add(shelfGrp);

        const shelfCap = markNamedPart(makeMesh(`mush_shelf_cap_${sh + 1}`, makeMushroomCapGeo(cfg.rCap, hShelf, lodSeg(16, 10)), matCap));
        const shelfGills = makeMesh(`mush_shelf_gills_${sh + 1}`, makeLatheProfile([[0, hShelf * 0.02], [cfg.rCap * 0.82, hShelf * 0.06], [0, hShelf * 0.14]], lodSeg(14, 8)), matGills);
        shelfGrp.add(shelfCap, shelfGills);

        for (const [su, stheta] of [[0.28, 0.6], [0.56, 2.5], [0.58, 4.7]]) {
            const [sr, sy] = evalCapDome(su, cfg.rCap, hShelf);
            const rSp = cfg.rCap * 0.22;
            const sSpot = makeMesh(`mush_shelf_${sh + 1}_spot`, baseSpotGeo, matSpot);
            sSpot.scale.set(rSp, rSp, rSp);
            sSpot.position.set(sr * Math.cos(stheta), sy - rSp * 0.12, sr * Math.sin(stheta));
            shelfGrp.add(sSpot);
        }
        if (sh === 0) perchPos = [tipX, tipY + hShelf + 0.02, tipZ];
    }

    const babyConfigs = [
        { ang: 0.95, dist: L.rPlinth * 0.64, h: 0.62, rCap: 0.34 },
        { ang: 4.35, dist: L.rPlinth * 0.66, h: 0.48, rCap: 0.27 },
        { ang: 2.65, dist: L.rPlinth * 0.62, h: 0.54, rCap: 0.30 }
    ];
    const babyCount = canopyTiers === 1 ? 2 : 3;
    for (let b = 0; b < babyCount; b++) {
        const bc = babyConfigs[b];
        const bx = Math.cos(bc.ang) * bc.dist;
        const bz = Math.sin(bc.ang) * bc.dist;
        const leanX = Math.cos(bc.ang) * 0.08;
        const leanZ = Math.sin(bc.ang) * 0.08;
        const bPts = [
            [bx, L.plinthH * 0.65, bz],
            [bx + leanX * 0.5, L.plinthH + bc.h * 0.55, bz + leanZ * 0.5],
            [bx + leanX, L.plinthH + bc.h, bz + leanZ]
        ];
        const bStalk = makeMesh(`mush_baby_stalk_${b + 1}`, makeTaperedTube(bPts, [0.09, 0.065, 0.06], 6, 8, { capEnds: true }), matStalk);
        animGroup.add(bStalk);

        const bCapH = bc.rCap * 0.72;
        const bCap = makeMesh(`mush_baby_cap_${b + 1}`, makeMushroomCapGeo(bc.rCap, bCapH, lodSeg(14, 8)), matCap);
        bCap.position.set(bx + leanX, L.plinthH + bc.h - 0.04, bz + leanZ);
        bCap.rotation.set((rand() - 0.5) * 0.14, bc.ang, (rand() - 0.5) * 0.14);
        animGroup.add(bCap);

        const bTopSpot = makeMesh(`mush_baby_spot_${b + 1}`, baseSpotGeo, matSpot);
        const rBs = bc.rCap * 0.30;
        bTopSpot.scale.set(rBs, rBs, rBs);
        bTopSpot.position.set(bx + leanX, L.plinthH + bc.h - 0.04 + bCapH - rBs * 0.16, bz + leanZ);
        animGroup.add(bTopSpot);
    }

    const rockX = -L.rPlinth * 0.56;
    const rockZ = L.rPlinth * 0.42;
    const runeBoulderGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.24, 0], r: [0.38, 0.34, 0.32] },
        { op: 'add', pos: [-0.14, 0.14, 0.08], r: [0.24, 0.20, 0.22] },
        { op: 'add', pos: [0.16, 0.16, -0.06], r: [0.22, 0.22, 0.20] }
    ], { resolution: 14, blend: 0.12, noiseAmp: 0.025, seed: 41 });
    const runeBoulder = markNamedPart(makeMesh('mush_rune_boulder', runeBoulderGeo, matStone));
    runeBoulder.position.set(rockX, L.plinthH * 0.72, rockZ);
    animGroup.add(runeBoulder);

    const runeDecalMat = makeCanvasDecal('mat_mush_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.runeBg, primaryColor: '#E8D28A', accentColor: glowHex
        });
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.16, clipCircle: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    mountSurfaceDecal('mush_boulder_rune', runeBoulder, runeDecalMat, [0.34, 0.34], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006, conformToSurface: 'auto', parent: animGroup
    });

    const fernAngles = [1.55, 3.05, 4.95, 5.85];
    for (let f = 0; f < fernAngles.length; f++) {
        const fa = fernAngles[f];
        const fd = L.rPlinth * 0.62;
        const fern = makeGroundFoliageClump(`mush_fern_clump_${f + 1}`, matFern, {
            blades: 6, width: 0.28, height: 0.42 + (f % 2) * 0.08, tiltDeg: 32
        });
        fern.position.set(Math.cos(fa) * fd, L.plinthH * 0.88, Math.sin(fa) * fd);
        fern.rotation.y = fa;
        animGroup.add(fern);
    }

    if (hasSporeLanterns) {
        const lanternAngles = [0.42, 2.52, 4.62];
        const podGeo = makeLatheProfile([
            [0, -0.22], [0.07, -0.18], [0.13, -0.06], [0.12, 0.06], [0.06, 0.14], [0, 0.16]
        ], lodSeg(12, 8));
        const collarGeo = makeLatheProfile([
            [0, 0.10], [0.09, 0.10], [0.11, 0.15], [0.06, 0.20], [0, 0.21]
        ], lodSeg(12, 8));

        for (let ln = 0; ln < lanternAngles.length; ln++) {
            const la = lanternAngles[ln];
            const drop = 0.62 + (ln % 2) * 0.18;
            const rIn = L.rCap * 0.74;
            const rOut = L.rCap * 0.83;
            const tendrilPts = [
                [Math.cos(la) * rIn, L.capH * 0.10, Math.sin(la) * rIn],
                [Math.cos(la) * (rIn + rOut) * 0.5, -drop * 0.42, Math.sin(la) * (rIn + rOut) * 0.5],
                [Math.cos(la) * rOut, -drop, Math.sin(la) * rOut]
            ];
            const tendril = makeMesh(
                `mush_spore_tendril_${ln + 1}`,
                makeTaperedTube(tendrilPts, [0.032, 0.020, 0.016], 8, 6, { capEnds: true }),
                matStalk
            );
            heroCapGroup.add(tendril);

            const tipX = Math.cos(la) * rOut;
            const tipZ = Math.sin(la) * rOut;
            const collar = makeMesh(`mush_lantern_collar_${ln + 1}`, collarGeo, matBrass);
            collar.position.set(tipX, -drop - 0.14, tipZ);
            const pod = markNamedPart(makeMesh(`mush_spore_pod_${ln + 1}`, podGeo, matSporeGlow, false));
            pod.position.set(tipX, -drop - 0.14, tipZ);
            heroCapGroup.add(collar, pod);
        }
        podGeo.dispose();
        collarGeo.dispose();
    }

    baseSpotGeo.dispose();

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.85], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', heroCapGroup, [0, L.capH + 0.02, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('canopy_perch', animGroup, perchPos, [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinthSoil, { name: 'col_mush_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(mainStalk, { name: 'col_mush_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(heroCap, { name: 'col_mush_cap', type: 'box', parentNode: heroCapGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}