// Asset: apple_orchard_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-chibi hero apple orchard tree on a layered turf plinth with branching flared trunk,
// cloud-puff canopy, glossy sculpted apples, and toggleable harvest props (ladder, crate, lantern, sign).

export const meta = {
    id: 'apple_orchard_tree',
    name: 'Apple Orchard Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'harvestable_fruit', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['tree', 'apple', 'orchard', 'fruit_tree', 'nature', 'farm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'summer_harvest', options: ['summer_harvest', 'autumn_crisp', 'spring_blossom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 2.35, min: 1.85, max: 2.85, step: 0.25 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasHarvestProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Summer Harvest Orchard',
            values: { season: 'summer_harvest', accentColor: '', trunkHeight: 2.35, foliageSpread: 1.0, hasHarvestProps: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Spring Sapling',
            values: { season: 'spring_blossom', accentColor: '', trunkHeight: 1.85, foliageSpread: 0.85, hasHarvestProps: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Autumn Harvest',
            values: { season: 'autumn_crisp', accentColor: '', trunkHeight: 2.85, foliageSpread: 1.2, hasHarvestProps: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Dusk Orchard',
            values: { season: 'summer_harvest', accentColor: '#FF9E2C', trunkHeight: 2.35, foliageSpread: 1.05, hasHarvestProps: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Wild Orchard Tree',
            values: { season: 'autumn_crisp', accentColor: '#E5A93C', trunkHeight: 2.6, foliageSpread: 0.9, hasHarvestProps: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['wooden_apple_crate', 'orchard_wooden_fence', 'farm_wooden_wheelbarrow', 'cozy_harvest_barn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeLatheProfile, makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
        makeTaperedTube, makeStrutBetween, makeBranchingTree,
        makeGroundFoliageClump, makeFoliageAlphaTexture, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['summer_harvest', 'autumn_crisp', 'spring_blossom'], 'summer_harvest');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 1.85, 2.85, 2.35);
    const foliageSpread = clamp(options.foliageSpread, 0.85, 1.2, 1.0);
    const hasHarvestProps = options.hasHarvestProps !== undefined ? Boolean(options.hasHarvestProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, foliageSpread, hasHarvestProps, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        summer_harvest: {
            canopy: '#4EA342', canopyLight: '#6EC254', grass: '#56A846',
            fruit: '#D6343F', soil: '#6E4B32', bark: '#6B472B', glow: '#FF9E2C'
        },
        autumn_crisp: {
            canopy: '#D47A2A', canopyLight: '#E8A63C', grass: '#998F3A',
            fruit: '#C93B4B', soil: '#62432D', bark: '#5F3F26', glow: '#FF9E2C'
        },
        spring_blossom: {
            canopy: '#F2A9BE', canopyLight: '#FFDCE7', grass: '#64B552',
            fruit: '#78C246', soil: '#6E4D36', bark: '#734E32', glow: '#FFD166'
        }
    };
    const pal = PALETTES[season] || PALETTES.summer_harvest;
    const fruitHex = resolveHex(accentColor, pal.fruit);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.62 * S,
        plinthSoilH: 0.16 * S,
        plinthTurfH: 0.08 * S,
        plinthTopY: 0.22 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.30 * S,
        canopySpread: foliageSpread,
        rPuffMain: 0.92 * S * foliageSpread,
        rPuffSub: 0.68 * S * foliageSpread,
        rApple: 0.115 * S,
        hasHarvestProps: hasHarvestProps ? 1 : 0
    });

    const matSoil = makeMat('mat_orchard_soil', 'stone_mineral', { color: pal.soil, roughness: 0.92, metalness: 0.02, aoBottom: 0.56 });
    const matTurf = makeMat('mat_orchard_turf', 'primary_surface', { color: pal.grass, roughness: 0.84, metalness: 0.02, aoBottom: 0.62 });
    const matStone = makeMat('mat_orchard_stone', 'stone_mineral', { color: '#7D848F', roughness: 0.88, metalness: 0.02 });
    const matBark = makeMat('mat_orchard_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02,
        microKind: 'bark', weathering: roleProfile.weatheringPreset || 'subtle', aoBottom: 0.50
    });
    const matCanopyMain = makeMat('mat_orchard_canopy_main', 'primary_surface', { color: pal.canopy, roughness: 0.72, metalness: 0.02, aoBottom: 0.56 });
    const matCanopyLight = makeMat('mat_orchard_canopy_light', 'primary_surface', { color: pal.canopyLight, roughness: 0.68, metalness: 0.02, aoBottom: 0.64 });
    const matApple = makeMat('mat_orchard_apple', 'organic_skin', {
        color: fruitHex, roughness: 0.22, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.16
    });
    const matWood = makeMat('mat_orchard_wood', 'wood_natural', { color: '#9C6B3F', roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matWoodDark = makeMat('mat_orchard_wood_dark', 'wood_natural', { color: '#6E4726', roughness: 0.78, metalness: 0.02, microKind: 'wood' });
    const matBrass = makeMat('mat_orchard_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_orchard_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matLanternGlass = makeMat('mat_orchard_lantern_glass', 'glass_clear', {
        color: '#FFF4DC', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matLanternGlow = makeMat('mat_orchard_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matMushCap = makeMat('mat_orchard_mushroom_cap', 'cloth_accent', { color: '#C94E3E', roughness: 0.52, metalness: 0.02 });
    const matMushStem = makeMat('mat_orchard_mushroom_stem', 'organic_skin', { color: '#F3E5CE', roughness: 0.70, metalness: 0.02 });
    const matGrassTuft = makeMat('mat_orchard_grass_tuft', 'primary_surface', {
        color: '#FFFFFF',
        map: makeFoliageAlphaTexture('grass_tuft', { baseColor: pal.grass, tipColor: pal.canopyLight, seed }),
        alphaTest: 0.35, roughness: 0.80, metalness: 0.02, side: THREE.DoubleSide, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.summer_harvest;
        const fHex = rHex(applied.accentColor, p.fruit);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_orchard_canopy_main) matByName.mat_orchard_canopy_main.color.set(p.canopy);
        if (matByName.mat_orchard_canopy_light) matByName.mat_orchard_canopy_light.color.set(p.canopyLight);
        if (matByName.mat_orchard_turf) matByName.mat_orchard_turf.color.set(p.grass);
        if (matByName.mat_orchard_soil) matByName.mat_orchard_soil.color.set(p.soil);
        if (matByName.mat_orchard_bark) matByName.mat_orchard_bark.color.set(p.bark);
        if (matByName.mat_orchard_apple) matByName.mat_orchard_apple.color.set(fHex);
        if (matByName.mat_orchard_lantern_glow) {
            matByName.mat_orchard_lantern_glow.color.set(gHex);
            setDayEmissive(matByName.mat_orchard_lantern_glow, gHex, 0.18);
            setNightEmissive(matByName.mat_orchard_lantern_glow, gHex, 1.55);
        }
    });

    // 1. Layered miniature orchard soil & grass plinth (stepped radii for zero Z-fighting)
    const soilGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthSoilH * 0.42],
        [L.rPlinth * 0.98, L.plinthSoilH],
        [0, L.plinthSoilH]
    ], 24);
    const soilMesh = markNamedPart(makeMesh('orchard_plinth_soil', soilGeo, matSoil));
    animGroup.add(soilMesh);

    const turfBaseY = L.plinthSoilH - 0.02 * S;
    const turfGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 1.01, 0],
        [L.rPlinth * 1.03, L.plinthTurfH * 0.45],
        [L.rPlinth * 0.95, L.plinthTurfH * 0.92],
        [L.rPlinth * 0.45, L.plinthTurfH * 1.15],
        [0, L.plinthTurfH * 1.22]
    ], 24);
    const turfMesh = markNamedPart(makeMesh('orchard_plinth_turf', turfGeo, matTurf));
    turfMesh.position.y = turfBaseY;
    animGroup.add(turfMesh);

    // Perimeter garden cobbles & rear mossy boulder (strictly clamped inside plinth)
    const cobbleAngles = [0.22, 0.78, 1.55, 2.35, 3.05, 4.18, 5.12];
    for (let i = 0; i < cobbleAngles.length; i++) {
        const ang = cobbleAngles[i];
        const rCob = (0.14 + (i % 3) * 0.03) * S;
        const dist = L.rPlinth * 0.80 - rCob * 0.4;
        const cobGeo = makeSmoothBlob(rCob, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05, seed: seed + i * 17 });
        const cob = makeMesh(`orchard_cobble_${i + 1}`, cobGeo, matStone);
        cob.position.set(Math.cos(ang) * dist, L.plinthTopY + rCob * 0.14, Math.sin(ang) * dist);
        cob.rotation.y = ang + (rand() - 0.5) * 0.4;
        animGroup.add(cob);
    }

    const rearBoulderGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.22, scaleY: 0.78, scaleZ: 1.08, seed: seed + 101 });
    const rearBoulder = markNamedPart(makeMesh('orchard_rear_boulder', rearBoulderGeo, matStone));
    rearBoulder.position.set(-0.56 * S, L.plinthTopY + 0.12 * S, -0.58 * S);
    rearBoulder.rotation.y = 0.65;
    animGroup.add(rearBoulder);

    // Pair of stylized garden mushrooms beside the rear boulder (back_34 detail)
    const mushCapGeo = makeLatheProfile([
        [0, 0],
        [0.085 * S, 0],
        [0.095 * S, 0.025 * S],
        [0.068 * S, 0.068 * S],
        [0.028 * S, 0.092 * S],
        [0, 0.096 * S]
    ], 12);
    const mushStemGeo = makeLatheProfile([
        [0, 0],
        [0.034 * S, 0],
        [0.026 * S, 0.055 * S],
        [0.022 * S, 0.095 * S],
        [0, 0.095 * S]
    ], 10);
    for (const [mi, mx, mz, ms, tilt] of [[1, -0.30 * S, -0.78 * S, 1.0, 0.08], [2, -0.44 * S, -0.88 * S, 0.74, -0.10]]) {
        const mg = makeGroup(`orchard_mushroom_${mi}`);
        mg.position.set(mx, L.plinthTopY - 0.015 * S, mz);
        mg.rotation.z = tilt;
        mg.scale.setScalar(ms);
        const stem = makeMesh(`mushroom_stem_${mi}`, mushStemGeo, matMushStem);
        const cap = makeMesh(`mushroom_cap_${mi}`, mushCapGeo, matMushCap);
        cap.position.y = 0.075 * S;
        mg.add(stem, cap);
        animGroup.add(mg);
    }
    mushCapGeo.dispose();
    mushStemGeo.dispose();

    // Grounded understory grass tufts
    for (const [gi, gx, gz, gw, gh] of [
        [1, 0.44 * S, 0.46 * S, 0.34 * S, 0.24 * S],
        [2, -0.52 * S, 0.34 * S, 0.30 * S, 0.22 * S],
        [3, 0.56 * S, -0.48 * S, 0.32 * S, 0.24 * S],
        [4, -0.12 * S, -0.82 * S, 0.28 * S, 0.20 * S]
    ]) {
        const tuft = makeGroundFoliageClump(`orchard_grass_tuft_${gi}`, matGrassTuft, { blades: 5, width: gw, height: gh, tiltDeg: 18, shadow: false });
        tuft.position.set(gx, L.plinthTopY - 0.015 * S, gz);
        tuft.rotation.y = gi * 1.15;
        animGroup.add(tuft);
    }

    // 2. Hero branching trunk with 1.65x flared root base
    const treeBaseY = L.plinthTopY - 0.04 * S;
    const treeRes = makeBranchingTree('orchard_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.06,
        seed
    });
    markNamedPart(treeRes.trunkMesh);
    treeRes.group.position.set(0, treeBaseY, 0);
    animGroup.add(treeRes.group);

    // Sculpted root buttresses anchoring trunk into turf mound
    for (let ri = 0; ri < 3; ri++) {
        const rAng = ri * ((Math.PI * 2) / 3) + 0.42;
        const rootGeo = makeTaperedTube([
            [Math.cos(rAng) * L.rTrunkBase * 0.45, treeBaseY + 0.36 * S, Math.sin(rAng) * L.rTrunkBase * 0.45],
            [Math.cos(rAng) * L.rTrunkBase * 1.25, treeBaseY + 0.14 * S, Math.sin(rAng) * L.rTrunkBase * 1.25],
            [Math.cos(rAng) * L.rTrunkBase * 2.15, treeBaseY - 0.02 * S, Math.sin(rAng) * L.rTrunkBase * 2.15]
        ], [L.rTrunkBase * 0.46, L.rTrunkBase * 0.30, L.rTrunkBase * 0.12], 8, 8);
        animGroup.add(makeMesh(`orchard_root_flare_${ri + 1}`, rootGeo, matBark));
    }

    // 3. Layered vinyl_chibi cloud-puff canopy anchored to branch tips
    const canopyGroup = makeGroup('orchard_canopy_group');
    canopyGroup.position.set(0, treeBaseY, 0);
    animGroup.add(canopyGroup);

    const canopyCenter = treeRes.canopyCenter || [0, L.trunkH * 1.06, 0];
    const puffRecords = [];

    const crownPuffGeo = makeSmoothBlob(L.rPuffMain, {
        wSeg: 14, hSeg: 10, amp: 0.11, freq: 2.3,
        scaleX: 1.22, scaleY: 0.86, scaleZ: 1.18, seed: seed + 11
    });
    const crownPuff = markNamedPart(makeMesh('orchard_canopy_crown', crownPuffGeo, matCanopyMain));
    const crownPos = [canopyCenter[0], canopyCenter[1] + 0.28 * S, canopyCenter[2]];
    crownPuff.position.set(crownPos[0], crownPos[1], crownPos[2]);
    canopyGroup.add(crownPuff);
    puffRecords.push({ cx: crownPos[0], cy: crownPos[1], cz: crownPos[2], rx: L.rPuffMain * 1.22, ry: L.rPuffMain * 0.86, rz: L.rPuffMain * 1.18 });

    const tips = Array.isArray(treeRes.branchTips) && treeRes.branchTips.length >= 5
        ? treeRes.branchTips.slice(0, 5)
        : [0, 1, 2, 3, 4].map((idx) => {
            const a = idx * ((Math.PI * 2) / 5);
            return { pos: [Math.cos(a) * 0.72 * S, L.trunkH * 0.96, Math.sin(a) * 0.72 * S] };
        });

    for (let i = 0; i < 5; i++) {
        const tp = tips[i].pos;
        const puffR = L.rPuffSub * (0.94 + (i % 2) * 0.12);
        const sx = 1.18, sy = 0.84, sz = 1.14;
        const px = tp[0] * (0.85 + 0.15 * L.canopySpread);
        const py = tp[1] + 0.14 * S;
        const pz = tp[2] * (0.85 + 0.15 * L.canopySpread);
        const pGeo = makeSmoothBlob(puffR, { wSeg: 12, hSeg: 10, amp: 0.12, freq: 2.5, scaleX: sx, scaleY: sy, scaleZ: sz, seed: seed + 30 + i * 13 });
        const pMat = i % 2 === 0 ? matCanopyMain : matCanopyLight;
        const puff = makeMesh(`orchard_canopy_puff_${i + 1}`, pGeo, pMat);
        puff.position.set(px, py, pz);
        canopyGroup.add(puff);
        puffRecords.push({ cx: px, cy: py, cz: pz, rx: puffR * sx, ry: puffR * sy, rz: puffR * sz });
    }

    // Hero asymmetric upper-left accent puff for playful diorama silhouette
    const heroPuffR = L.rPuffSub * 0.82;
    const heroPuffPos = [canopyCenter[0] + 0.48 * S * L.canopySpread, canopyCenter[1] + 0.66 * S, canopyCenter[2] + 0.22 * S];
    const heroPuffGeo = makeSmoothBlob(heroPuffR, { wSeg: 12, hSeg: 9, amp: 0.11, scaleX: 1.12, scaleY: 0.86, scaleZ: 1.08, seed: seed + 99 });
    const heroPuff = makeMesh('orchard_canopy_puff_hero', heroPuffGeo, matCanopyLight);
    heroPuff.position.set(heroPuffPos[0], heroPuffPos[1], heroPuffPos[2]);
    canopyGroup.add(heroPuff);

    // 4. Sculpted glossy apples (embedded on canopy lobes + fallen on turf)
    const rA = L.rApple;
    const appleGeo = makeLatheProfile([
        [0, -rA * 0.72],
        [rA * 0.36, -rA * 0.88],
        [rA * 0.84, -rA * 0.62],
        [rA * 1.02, -rA * 0.08],
        [rA * 0.96, rA * 0.52],
        [rA * 0.52, rA * 0.90],
        [rA * 0.14, rA * 0.76],
        [0, rA * 0.66]
    ], 12);
    const stemGeo = makeTaperedTube([
        [0, rA * 0.62, 0],
        [rA * 0.10, rA * 1.05, rA * 0.04],
        [rA * 0.24, rA * 1.32, rA * 0.08]
    ], [rA * 0.10, rA * 0.07, rA * 0.05], 4, 6);
    const leafGeo = makeSmoothBlob(rA * 0.34, { wSeg: 6, hSeg: 5, amp: 0.05, scaleX: 1.45, scaleY: 0.22, scaleZ: 0.85, seed: seed + 5 });

    const mountApple = (parent, name, pos, tiltX, tiltZ) => {
        const ag = makeGroup(name);
        ag.position.set(pos[0], pos[1], pos[2]);
        ag.rotation.set(tiltX, rand() * Math.PI * 2, tiltZ);
        ag.add(makeMesh(`${name}_body`, appleGeo, matApple));
        ag.add(makeMesh(`${name}_stem`, stemGeo, matWoodDark, false));
        const lf = makeMesh(`${name}_leaf`, leafGeo, matCanopyLight, false);
        lf.position.set(rA * 0.36, rA * 1.06, 0);
        lf.rotation.z = -0.35;
        ag.add(lf);
        parent.add(ag);
        return ag;
    };

    // Place 10 canopy apples nestled cleanly into outer surfaces of the 5 branch puffs (2 per puff, 360° coverage)
    for (let i = 0; i < 5; i++) {
        const pf = puffRecords[i + 1];
        const baseAng = Math.atan2(pf.cz, pf.cx);
        for (const [k, dAng, elev] of [[0, -0.38, -0.22], [1, 0.42, 0.12]]) {
            const ang = baseAng + dAng;
            const cosE = Math.cos(elev);
            const ax = pf.cx + Math.cos(ang) * cosE * pf.rx * 0.88;
            const ay = pf.cy + Math.sin(elev) * pf.ry * 0.88;
            const az = pf.cz + Math.sin(ang) * cosE * pf.rz * 0.88;
            mountApple(canopyGroup, `orchard_apple_${i * 2 + k + 1}`, [ax, ay, az], (rand() - 0.5) * 0.24, (rand() - 0.5) * 0.24);
        }
    }

    // 3 fallen apples resting on the orchard grass turf
    for (const [fi, fx, fz, tx, tz] of [
        [1, 0.24 * S, 0.88 * S, 0.25, -0.18],
        [2, -0.32 * S, 0.72 * S, -0.22, 0.30],
        [3, 0.72 * S, -0.22 * S, 0.18, 0.26]
    ]) {
        mountApple(animGroup, `orchard_fallen_apple_${fi}`, [fx, L.plinthTopY + rA * 0.68, fz], tx, tz);
    }

    // 5. Optional harvest props (wooden crate + decal, leaning ladder, hanging branch lantern, orchard sign)
    if (hasHarvestProps) {
        // 5A. Slatted wooden apple crate on front-left plinth (clamped safely inside plinth)
        const crateW = 0.64 * S, crateH = 0.36 * S, crateD = 0.48 * S;
        const crateX = 0.68 * S, crateZ = 0.62 * S;
        const crateGroup = makeGroup('orchard_harvest_crate_group');
        crateGroup.position.set(crateX, L.plinthTopY - 0.015 * S, crateZ);
        crateGroup.rotation.y = -0.32;
        animGroup.add(crateGroup);

        const crateBox = markNamedPart(makeMesh('orchard_apple_crate', makeRecessedPanel(crateW, crateH, crateD, 0.06 * S, crateH - 0.08 * S, 0.015 * S, { upAxis: '+y' }), matWood));
        crateBox.position.y = crateH * 0.5;
        crateGroup.add(crateBox);

        const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW + 0.03 * S, 0.065 * S, 0.025 * S, 0.008 * S, 1, 2.5));
        for (const sz of [-1, 1]) {
            for (const sy of [crateH * 0.28, crateH * 0.74]) {
                const sl = makeMesh(`crate_slat_${sz > 0 ? 'f' : 'b'}_${sy > crateH * 0.5 ? 't' : 'b'}`, slatGeo, matWoodDark);
                sl.position.set(0, sy, sz * (crateD * 0.5 + 0.008 * S));
                crateGroup.add(sl);
            }
        }
        slatGeo.dispose();

        const crateLabelMat = makeCanvasDecal('mat_crate_label', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F6EAD2';
            ctx2d.fillRect(10, 18, w - 20, h - 36);
            ctx2d.strokeStyle = '#6E4726';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(16, 24, w - 32, h - 48);
            ctx2d.fillStyle = '#C93B4B';
            ctx2d.beginPath();
            ctx2d.arc(62, h * 0.52, 26, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#4EA342';
            ctx2d.beginPath();
            ctx2d.ellipse(74, h * 0.34, 14, 7, -0.5, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#4A2E17';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('ORCHARD', 102, h * 0.52, w - 126);
        }, { width: 256, height: 128, roughness: 0.62, metalness: 0.02 });
        mountSurfaceDecal('crate_front_label', crateBox, crateLabelMat, [crateW * 0.68, crateH * 0.52], {
            face: '+z', surfaceOffset: 0.024 * S, parent: crateGroup
        });

        for (const [ci, cx, cy, cz] of [
            [1, -0.14 * S, crateH * 0.64, 0.06 * S],
            [2, 0.12 * S, crateH * 0.64, 0.08 * S],
            [3, 0.0 * S, crateH * 0.64, -0.09 * S],
            [4, -0.05 * S, crateH * 0.86, 0.02 * S],
            [5, 0.14 * S, crateH * 0.84, -0.04 * S]
        ]) {
            mountApple(crateGroup, `crate_apple_${ci}`, [cx, cy, cz], (rand() - 0.5) * 0.3, (rand() - 0.5) * 0.3);
        }

        // 5B. Leaning wooden orchard harvest ladder (right-front, embedded into turf & upper trunk/canopy)
        const ladBotX = -0.82 * S, ladBotZ = 0.68 * S;
        const ladTopX = -0.34 * S, ladTopZ = 0.20 * S;
        const ladBotY = L.plinthTopY - 0.02 * S;
        const ladTopY = treeBaseY + L.trunkH * 0.94;
        const railSpread = 0.19 * S;
        const dx = ladTopX - ladBotX, dz = ladTopZ - ladBotZ;
        const hLen = Math.hypot(dx, dz) || 1;
        const perpX = -dz / hLen, perpZ = dx / hLen;

        for (const [si, sgn] of [[-1, 'l'], [1, 'r']].map((v, idx) => [idx, v])) {
            const signVal = sgn[0];
            const tag = sgn[1];
            const pA = [ladBotX + perpX * railSpread * signVal, ladBotY, ladBotZ + perpZ * railSpread * signVal];
            const pB = [ladTopX + perpX * railSpread * signVal, ladTopY, ladTopZ + perpZ * railSpread * signVal];
            const rail = makeStrutBetween(`orchard_ladder_rail_${tag}`, pA, pB, 0.032 * S, matWood, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
            if (si === 0) markNamedPart(rail);
        }
        const rungCount = 5;
        for (let r = 0; r < rungCount; r++) {
            const t = (r + 0.75) / (rungCount + 0.5);
            const rx = ladBotX + dx * t;
            const ry = ladBotY + (ladTopY - ladBotY) * t;
            const rz = ladBotZ + dz * t;
            makeStrutBetween(
                `orchard_ladder_rung_${r + 1}`,
                [rx - perpX * railSpread, ry, rz - perpZ * railSpread],
                [rx + perpX * railSpread, ry, rz + perpZ * railSpread],
                0.022 * S, matWoodDark, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
            );
        }

        // 5C. Hanging brass orchard lantern suspended from lower-left canopy branch
        const lanX = 0.76 * S * L.canopySpread;
        const lanTopY = treeBaseY + L.trunkH * 0.86;
        const lanZ = 0.24 * S;
        makeStrutBetween('lantern_branch_arm', [0.10 * S, lanTopY + 0.12 * S, 0.06 * S], [lanX, lanTopY + 0.02 * S, lanZ], 0.030 * S, matBark, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('lantern_hook_chain', [lanX, lanTopY + 0.02 * S, lanZ], [lanX, lanTopY - 0.20 * S, lanZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanGroup = makeGroup('orchard_lantern_group');
        lanGroup.position.set(lanX, lanTopY - 0.36 * S, lanZ);
        animGroup.add(lanGroup);

        const lanCapGeo = makeLatheProfile([
            [0, 0.06 * S], [0.13 * S, 0.06 * S], [0.11 * S, 0.11 * S], [0.04 * S, 0.16 * S], [0, 0.17 * S]
        ], 12);
        const lanBaseGeo = makeLatheProfile([
            [0, -0.14 * S], [0.05 * S, -0.12 * S], [0.11 * S, -0.07 * S], [0.10 * S, -0.05 * S], [0, -0.05 * S]
        ], 12);
        const lanGlassGeo = makeLatheProfile([
            [0, -0.06 * S], [0.088 * S, -0.06 * S], [0.098 * S, 0.0], [0.088 * S, 0.065 * S], [0, 0.065 * S]
        ], 12);
        const lanCoreGeo = makeSmoothBlob(0.046 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.35, seed: seed + 7 });

        lanGroup.add(markNamedPart(makeMesh('orchard_lantern_cap', lanCapGeo, matBrass)));
        lanGroup.add(makeMesh('orchard_lantern_base', lanBaseGeo, matBrass));
        lanGroup.add(makeMesh('orchard_lantern_core', lanCoreGeo, matLanternGlow, false));
        lanGroup.add(makeMesh('orchard_lantern_glass', lanGlassGeo, matLanternGlass, false));

        // 5D. Wooden orchard signpost stake on rear-left plinth
        const signX = 0.72 * S, signZ = -0.66 * S;
        const signPost = makeMesh('orchard_sign_post', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.68 * S, 0.08 * S, 0.015 * S, 1, 2.5, 0.88)), matWoodDark);
        signPost.position.set(signX, L.plinthTopY + 0.31 * S, signZ);
        signPost.rotation.z = -0.05;
        animGroup.add(signPost);

        const signBoard = makeMesh('orchard_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.24 * S, 0.05 * S, 0.015 * S, 2, 2.5)), matWood);
        signBoard.position.set(signX, L.plinthTopY + 0.56 * S, signZ - 0.04 * S);
        signBoard.rotation.set(0, -0.35, -0.05);
        animGroup.add(signBoard);

        const signDecalMat = makeCanvasDecal('mat_sign_apple_crest', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#C93B4B';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.56, 48, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#4EA342';
            ctx2d.beginPath();
            ctx2d.ellipse(w * 0.5 + 22, h * 0.26, 22, 10, -0.5, 0, Math.PI * 2);
            ctx2d.fill();
        }, { width: 256, height: 160, roughness: 0.55, metalness: 0.02 });
        mountSurfaceDecal('orchard_sign_emblem', signBoard, signDecalMat, [0.32 * S, 0.18 * S], { face: '-z', surfaceOffset: 0.006 * S, parent: animGroup });
    }

    appleGeo.dispose();
    stemGeo.dispose();
    leafGeo.dispose();

    // 6. Standard sockets & analytical colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rPlinth * 0.68], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, treeBaseY + crownPos[1] + L.rPuffMain * 0.86, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([soilMesh, turfMesh, treeRes.trunkMesh], { name: 'col_orchard_trunk_base', type: 'box', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(canopyGroup, { name: 'col_orchard_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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