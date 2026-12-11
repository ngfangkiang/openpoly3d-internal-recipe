// Asset: meadow_tall_grass | Pack: nature | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'meadow_tall_grass',
    name: 'Meadow Tall Grass',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_foliage', 'biome_scatter', 'night_spores'],
    sceneTags: ['grass', 'tall_grass', 'foliage', 'meadow', 'nature', 'ground_scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_meadow', options: ['spring_meadow', 'golden_savanna', 'autumn_reed', 'twilight_glade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        grassHeight: { type: 'number', group: 'proportion', default: 0.85, min: 0.50, max: 1.20, step: 0.10 },
        foliageSpread: { type: 'number', group: 'proportion', default: 0.48, min: 0.34, max: 0.66, step: 0.04 },
        bladeDensity: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'overgrown'] },
        hasWildflowers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Spring Meadow Clump', values: { season: 'spring_meadow', accentColor: '', grassHeight: 0.85, foliageSpread: 0.48, bladeDensity: 'lush', hasWildflowers: true, nightMode: false } },
        compact_min: { label: 'Short Sparse Tuft', values: { season: 'spring_meadow', accentColor: '', grassHeight: 0.50, foliageSpread: 0.34, bladeDensity: 'sparse', hasWildflowers: false, nightMode: false } },
        grand_max: { label: 'Golden Savanna Thicket', values: { season: 'golden_savanna', accentColor: '', grassHeight: 1.20, foliageSpread: 0.66, bladeDensity: 'overgrown', hasWildflowers: true, nightMode: false } },
        night_or_state: { label: 'Twilight Spore Glade', values: { season: 'twilight_glade', accentColor: '#00E5FF', grassHeight: 0.95, foliageSpread: 0.52, bladeDensity: 'lush', hasWildflowers: true, nightMode: true } },
        alt_silhouette: { label: 'Tall Autumn Reeds', values: { season: 'autumn_reed', accentColor: '#FF9E2C', grassHeight: 1.10, foliageSpread: 0.40, bladeDensity: 'overgrown', hasWildflowers: false, nightMode: false } }
    },
    relatedAssets: ['meadow_wildflower_patch', 'mossy_forest_boulder', 'stylized_oak_tree', 'woodland_mushroom_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeSmoothBlob, makeTaperedTube, makeLatheProfile,
        makeGroundFoliageClump, makeFoliageAlphaTexture, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_meadow', 'golden_savanna', 'autumn_reed', 'twilight_glade'], 'spring_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const grassHeight = clamp(options.grassHeight, 0.50, 1.20, 0.85);
    const foliageSpread = clamp(options.foliageSpread, 0.34, 0.66, 0.48);
    const bladeDensity = pick(options.bladeDensity, ['sparse', 'lush', 'overgrown'], 'lush');
    const hasWildflowers = options.hasWildflowers !== undefined ? Boolean(options.hasWildflowers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, grassHeight, foliageSpread, bladeDensity, hasWildflowers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway: season, season
    });

    const PALETTES = {
        spring_meadow: {
            soil: '#6E513A', rock: '#7A828E', bladeMain: '#4FA340', bladeTip: '#84C94E',
            bladeDark: '#2E6F36', plume: '#D9C88B', petal: '#FFF4D8', mushroom: '#D45A4A', glow: '#FFE26A'
        },
        golden_savanna: {
            soil: '#8A6743', rock: '#8C8175', bladeMain: '#B89B42', bladeTip: '#E2C96B',
            bladeDark: '#7C672A', plume: '#F2E0A8', petal: '#FF9E44', mushroom: '#C46C3B', glow: '#FFBE42'
        },
        autumn_reed: {
            soil: '#5E4434', rock: '#6D747E', bladeMain: '#A66A36', bladeTip: '#D99142',
            bladeDark: '#6A4424', plume: '#E6CFA0', petal: '#E05A47', mushroom: '#B84238', glow: '#FF9E2C'
        },
        twilight_glade: {
            soil: '#424658', rock: '#5C6578', bladeMain: '#2E7D6B', bladeTip: '#53B89E',
            bladeDark: '#1C4E48', plume: '#9BD6CF', petal: '#D8ECFF', mushroom: '#7A5EC9', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_meadow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bladeCount = bladeDensity === 'sparse' ? 12 : (bladeDensity === 'overgrown' ? 22 : 17);
    const plumeCount = bladeDensity === 'sparse' ? 2 : (bladeDensity === 'overgrown' ? 5 : 3);
    const rMoundVal = foliageSpread * 0.68;
    const moundHVal = rMoundVal * 0.44;

    const L = strictLayout({
        grassHeight,
        foliageSpread,
        bladeCount,
        plumeCount,
        rMound: rMoundVal,
        moundH: moundHVal,
        bladeBaseW: 0.036 + foliageSpread * 0.025,
        windLeanX: 0.08 * grassHeight,
        windLeanZ: 0.05 * grassHeight
    });

    const matSoil = makeMat('mat_grass_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_grass_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBladeMain = makeMat('mat_grass_blade_main', 'primary_surface', {
        color: pal.bladeMain, roughness: 0.62, metalness: 0.02, aoBottom: 0.48, aoTop: 1.05, microKind: 'cloth_fold'
    });
    const matBladeTip = makeMat('mat_grass_blade_tip', 'secondary_trim', {
        color: pal.bladeTip, roughness: 0.56, metalness: 0.02, aoBottom: 0.54, aoTop: 1.08, microKind: 'cloth_fold'
    });
    const tuftTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 42, baseColor: pal.bladeDark, tipColor: pal.bladeTip
    });
    const matUnderstory = makeMat('mat_grass_understory', 'primary_surface', {
        color: '#FFFFFF', map: tuftTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.68, metalness: 0.02, aoBottom: 0.48, aoTop: 1.02
    });
    const matPlume = makeMat('mat_grass_plume', 'cloth_accent', {
        color: pal.plume, roughness: 0.78, metalness: 0.01, microKind: 'cloth', aoBottom: 0.64, aoTop: 1.06
    });
    const matPetal = makeMat('mat_grass_petal', 'organic_skin', {
        color: pal.petal, roughness: 0.36, metalness: 0.04, aoBottom: 0.78, aoTop: 1.04
    });
    const matMushroomCap = makeMat('mat_grass_mushroom_cap', 'organic_skin', {
        color: pal.mushroom, roughness: 0.30, metalness: 0.05, aoBottom: 0.72, aoTop: 1.06
    });
    const matMushroomStem = makeMat('mat_grass_mushroom_stem', 'wood_natural', {
        color: '#EFE5D0', roughness: 0.74, metalness: 0.02
    });
    const matDewGlow = makeMat('mat_grass_dew_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_meadow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_grass_soil) matByName.mat_grass_soil.color.set(p.soil);
        if (matByName.mat_grass_rock) matByName.mat_grass_rock.color.set(p.rock);
        if (matByName.mat_grass_blade_main) matByName.mat_grass_blade_main.color.set(p.bladeMain);
        if (matByName.mat_grass_blade_tip) matByName.mat_grass_blade_tip.color.set(p.bladeTip);
        if (matByName.mat_grass_plume) matByName.mat_grass_plume.color.set(p.plume);
        if (matByName.mat_grass_petal) matByName.mat_grass_petal.color.set(p.petal);
        if (matByName.mat_grass_mushroom_cap) matByName.mat_grass_mushroom_cap.color.set(p.mushroom);
        if (matByName.mat_grass_dew_glow) {
            matByName.mat_grass_dew_glow.color.set(g);
            setDayEmissive(matByName.mat_grass_dew_glow, g, 0.16);
            setNightEmissive(matByName.mat_grass_dew_glow, g, 1.45);
        }
    });

    const soilGeo = makeSmoothBlob(L.rMound, {
        wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.3, scaleX: 1.08, scaleY: 0.24, scaleZ: 1.02, seed: 11
    });
    const soilMound = markNamedPart(makeMesh('grass_soil_mound', soilGeo, matSoil));
    soilMound.position.set(0, L.moundH * 0.46, 0);
    animGroup.add(soilMound);

    const rockGeo = bakeConvexEdgeHighlight(makeSmoothBlob(L.rMound * 0.30, {
        wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.24, scaleY: 0.68, scaleZ: 0.96, seed: 29
    }));
    const heroRock = markNamedPart(makeMesh('grass_mossy_rock', rockGeo, matRock));
    heroRock.position.set(-L.rMound * 0.52, L.moundH * 0.56, -L.rMound * 0.34);
    heroRock.rotation.set(0.06, 0.48, -0.05);
    animGroup.add(heroRock);

    const pebbleSpecs = [
        [L.rMound * 0.56, L.moundH * 0.42, L.rMound * 0.38, 0.11],
        [-L.rMound * 0.44, L.moundH * 0.40, L.rMound * 0.50, 0.09],
        [L.rMound * 0.28, L.moundH * 0.44, -L.rMound * 0.56, 0.10]
    ];
    for (let i = 0; i < pebbleSpecs.length; i++) {
        const [px, py, pz, rFrac] = pebbleSpecs[i];
        const rPebble = L.rMound * rFrac;
        const pGeo = makeSmoothBlob(rPebble, {
            wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.4, scaleX: 1.22, scaleY: 0.62, scaleZ: 1.05, seed: 40 + i * 7
        });
        const peb = makeMesh(`grass_pebble_${i + 1}`, pGeo, matRock);
        peb.position.set(px, py, pz);
        peb.rotation.set(0, rand() * Math.PI, 0);
        animGroup.add(peb);
    }

    const understory = markNamedPart(makeGroundFoliageClump('grass_understory_tuft', matUnderstory, {
        blades: bladeDensity === 'sparse' ? 4 : 6,
        width: L.foliageSpread * 0.95,
        height: L.grassHeight * 0.42,
        tiltDeg: 18,
        shadow: true
    }));
    understory.position.set(0, L.moundH * 0.32, 0);
    animGroup.add(understory);

    const plumeTips = [];
    const upVec = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < L.bladeCount; i++) {
        const ringT = i / L.bladeCount;
        const isInner = i < Math.ceil(L.bladeCount * 0.35);
        const isMid = !isInner && i < Math.ceil(L.bladeCount * 0.72);
        const goldenAng = i * 2.3999632 + (rand() - 0.5) * 0.24;
        const rFrac = isInner ? (0.08 + rand() * 0.26) : (isMid ? (0.32 + rand() * 0.26) : (0.52 + rand() * 0.24));
        const bx = Math.cos(goldenAng) * L.rMound * rFrac;
        const bz = Math.sin(goldenAng) * L.rMound * rFrac;
        const by = L.moundH * 0.22;

        const hMult = isInner ? (0.86 + rand() * 0.16) : (isMid ? (0.68 + rand() * 0.20) : (0.46 + rand() * 0.20));
        const bladeH = L.grassHeight * hMult;
        const archOut = L.foliageSpread * (isInner ? (0.28 + rand() * 0.16) : (isMid ? (0.50 + rand() * 0.20) : (0.68 + rand() * 0.22)));
        const dx = Math.cos(goldenAng);
        const dz = Math.sin(goldenAng);

        const p0 = [bx, by, bz];
        const p1 = [bx + dx * archOut * 0.14 + L.windLeanX * 0.12, by + bladeH * 0.32, bz + dz * archOut * 0.14 + L.windLeanZ * 0.12];
        const p2 = [bx + dx * archOut * 0.42 + L.windLeanX * 0.35, by + bladeH * 0.66, bz + dz * archOut * 0.42 + L.windLeanZ * 0.35];
        const p3 = [bx + dx * archOut * 0.76 + L.windLeanX * 0.68, by + bladeH * 0.92, bz + dz * archOut * 0.76 + L.windLeanZ * 0.68];
        const tipDroop = isInner ? 0.98 : (isMid ? 0.90 : 0.78);
        const p4 = [bx + dx * archOut * 1.06 + L.windLeanX, by + bladeH * tipDroop, bz + dz * archOut * 1.06 + L.windLeanZ];

        const wScale = isInner ? 1.06 : (isMid ? 0.94 : 0.80);
        const bw = L.bladeBaseW * wScale;
        const bladeGeo = makeTaperedTube(
            [p0, p1, p2, p3, p4],
            [bw, bw * 0.92, bw * 0.74, bw * 0.42, bw * 0.08],
            9, 6,
            { profile: 'ribbon', aspect: 0.24, capEnds: true, normalHint: [dx, 0.18, dz] }
        );
        const bladeMat = (i % 3 === 0) ? matBladeTip : matBladeMain;
        const bladeMesh = makeMesh(`grass_blade_${i + 1}`, bladeGeo, bladeMat);
        if (i < 4) markNamedPart(bladeMesh);
        animGroup.add(bladeMesh);

        if (isInner && plumeTips.length < L.plumeCount) {
            plumeTips.push({ base: p3, tip: p4, scale: 0.88 + ringT * 0.32 });
        }
    }

    const rPlume = 0.026 + L.grassHeight * 0.012;
    const plumeLen = 0.11 + L.grassHeight * 0.06;
    const plumeGeo = makeLatheProfile([
        [0, 0],
        [rPlume * 0.35, plumeLen * 0.08],
        [rPlume * 0.92, plumeLen * 0.28],
        [rPlume * 1.05, plumeLen * 0.50],
        [rPlume * 0.82, plumeLen * 0.74],
        [rPlume * 0.38, plumeLen * 0.92],
        [0, plumeLen]
    ], 10);
    for (let i = 0; i < plumeTips.length; i++) {
        const pt = plumeTips[i];
        const dir = new THREE.Vector3(pt.tip[0] - pt.base[0], pt.tip[1] - pt.base[1], pt.tip[2] - pt.base[2]).normalize();
        const plumeMesh = markNamedPart(makeMesh(`grass_seed_plume_${i + 1}`, plumeGeo, matPlume));
        plumeMesh.position.set(
            pt.tip[0] - dir.x * 0.022,
            pt.tip[1] - dir.y * 0.022,
            pt.tip[2] - dir.z * 0.022
        );
        plumeMesh.quaternion.setFromUnitVectors(upVec, dir);
        plumeMesh.scale.setScalar(pt.scale);
        animGroup.add(plumeMesh);
    }
    plumeGeo.dispose();

    if (hasWildflowers) {
        const flowerSpecs = [
            { x: L.rMound * 0.42, z: L.rMound * 0.34, h: L.grassHeight * 0.62, leanX: 0.10, leanZ: 0.11, rFlower: 0.048 },
            { x: L.rMound * 0.24, z: L.rMound * 0.50, h: L.grassHeight * 0.50, leanX: 0.06, leanZ: 0.12, rFlower: 0.042 },
            { x: -L.rMound * 0.34, z: L.rMound * 0.38, h: L.grassHeight * 0.56, leanX: -0.09, leanZ: 0.09, rFlower: 0.044 }
        ];
        const petalGeo = makeSmoothBlob(0.024, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.35, scaleY: 0.42, scaleZ: 0.88, seed: 73 });
        const budGeo = makeSmoothBlob(0.018, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.0, seed: 81 });

        for (let fi = 0; fi < flowerSpecs.length; fi++) {
            const fs = flowerSpecs[fi];
            const s0 = [fs.x, L.moundH * 0.24, fs.z];
            const s1 = [fs.x + fs.leanX * 0.35, L.moundH * 0.24 + fs.h * 0.52, fs.z + fs.leanZ * 0.35];
            const s2 = [fs.x + fs.leanX, L.moundH * 0.24 + fs.h, fs.z + fs.leanZ];
            const stemGeo = makeTaperedTube([s0, s1, s2], [0.011, 0.009, 0.007], 8, 6, { profile: 'round', capEnds: true });
            const stemMesh = makeMesh(`wildflower_stem_${fi + 1}`, stemGeo, matBladeMain);
            animGroup.add(stemMesh);

            const fDir = new THREE.Vector3(s2[0] - s1[0], s2[1] - s1[1], s2[2] - s1[2]).normalize();
            const headGrp = new THREE.Group();
            headGrp.name = `wildflower_head_${fi + 1}`;
            headGrp.position.set(s2[0] - fDir.x * 0.008, s2[1] - fDir.y * 0.008, s2[2] - fDir.z * 0.008);
            headGrp.quaternion.setFromUnitVectors(upVec, fDir);
            animGroup.add(headGrp);

            const centerBud = markNamedPart(makeMesh(`wildflower_bud_${fi + 1}`, budGeo, matDewGlow));
            centerBud.position.set(0, 0.010, 0);
            headGrp.add(centerBud);

            for (let pi = 0; pi < 5; pi++) {
                const pAng = (pi / 5) * Math.PI * 2 + fi * 0.4;
                const petal = makeMesh(`wildflower_petal_${fi + 1}_${pi + 1}`, petalGeo, matPetal);
                petal.position.set(Math.cos(pAng) * fs.rFlower * 0.55, 0.006, Math.sin(pAng) * fs.rFlower * 0.55);
                petal.rotation.set(0, -pAng, 0.22);
                headGrp.add(petal);
            }
        }
        petalGeo.dispose();
        budGeo.dispose();

        const mushSpecs = [
            { x: -L.rMound * 0.32, z: -L.rMound * 0.46, h: 0.11, rCap: 0.052, tiltZ: 0.12 },
            { x: -L.rMound * 0.18, z: -L.rMound * 0.52, h: 0.075, rCap: 0.036, tiltZ: -0.14 }
        ];
        for (let mi = 0; mi < mushSpecs.length; mi++) {
            const ms = mushSpecs[mi];
            const mStemGeo = makeLatheProfile([
                [0, 0], [ms.rCap * 0.34, 0], [ms.rCap * 0.24, ms.h * 0.55], [ms.rCap * 0.20, ms.h], [0, ms.h]
            ], 8);
            const mCapGeo = makeLatheProfile([
                [0, 0], [ms.rCap * 0.96, 0.004], [ms.rCap, ms.rCap * 0.26], [ms.rCap * 0.72, ms.rCap * 0.62], [ms.rCap * 0.32, ms.rCap * 0.84], [0, ms.rCap * 0.90]
            ], 10);
            const mStem = makeMesh(`meadow_mushroom_stem_${mi + 1}`, mStemGeo, matMushroomStem);
            mStem.position.set(ms.x, L.moundH * 0.38, ms.z);
            mStem.rotation.z = ms.tiltZ;
            const mCap = markNamedPart(makeMesh(`meadow_mushroom_cap_${mi + 1}`, mCapGeo, matMushroomCap));
            mCap.position.set(ms.x - Math.sin(ms.tiltZ) * ms.h * 0.85, L.moundH * 0.38 + Math.cos(ms.tiltZ) * ms.h * 0.85, ms.z);
            mCap.rotation.z = ms.tiltZ;
            animGroup.add(mStem, mCap);
        }
    }

    addSocket('tile_center', animGroup, [0, L.moundH * 0.55, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, 0, L.rMound + 0.06], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_meadow_tall_grass', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}