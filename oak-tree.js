// Asset: oak_tree | Pack: nature | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'oak_tree',
    name: 'Stylized Oak Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'night_fireflies', 'equippable_sockets'],
    sceneTags: ['tree', 'oak', 'nature', 'forest', 'foliage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'summer_emerald', options: ['summer_emerald', 'autumn_amber', 'spring_blossom', 'winter_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.2, max: 3.8, step: 0.4 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.15 },
        hasHollowAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Summer Meadow Oak',
            values: { season: 'summer_emerald', accentColor: '', trunkHeight: 3.0, foliageSpread: 1.0, hasHollowAndLantern: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Spring Sapling',
            values: { season: 'spring_blossom', accentColor: '', trunkHeight: 2.2, foliageSpread: 0.8, hasHollowAndLantern: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ancient Autumn Oak',
            values: { season: 'autumn_amber', accentColor: '', trunkHeight: 3.8, foliageSpread: 1.25, hasHollowAndLantern: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Firefly Grove Oak',
            values: { season: 'summer_emerald', accentColor: '#FF9E2C', trunkHeight: 3.0, foliageSpread: 1.15, hasHollowAndLantern: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Frost Crown Oak',
            values: { season: 'winter_frost', accentColor: '#00E5FF', trunkHeight: 3.4, foliageSpread: 0.95, hasHollowAndLantern: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['pine_tree', 'mossy_boulder_cluster', 'wooden_camp_bench', 'forest_mushroom_ring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, makeStrutBetween,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['summer_emerald', 'autumn_amber', 'spring_blossom', 'winter_frost'], 'summer_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.2, 3.8, 3.0);
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.25, 1.0);
    const hasHollowAndLantern = options.hasHollowAndLantern !== undefined ? Boolean(options.hasHollowAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, foliageSpread, hasHollowAndLantern, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        colorway: season, season
    });

    const PALETTES = {
        summer_emerald: {
            bark: '#7B5030', heartwood: '#4B2E1B', soil: '#6D543E', grass: '#56A846',
            leafMain: '#479A43', leafLight: '#73C452', leafDeep: '#2C6F38',
            mushroomCap: '#D44A42', acorn: '#9C6B3F', stone: '#7C8590', glow: '#FF9E2C'
        },
        autumn_amber: {
            bark: '#6E4528', heartwood: '#452817', soil: '#6A4E38', grass: '#8EA242',
            leafMain: '#D8722C', leafLight: '#F0A838', leafDeep: '#9E3E24',
            mushroomCap: '#C85632', acorn: '#8C582E', stone: '#7A7D84', glow: '#FFB838'
        },
        spring_blossom: {
            bark: '#835839', heartwood: '#523420', soil: '#715842', grass: '#62B64E',
            leafMain: '#E88DA8', leafLight: '#F9C4D4', leafDeep: '#C56484',
            mushroomCap: '#E56C54', acorn: '#A67547', stone: '#848C96', glow: '#FF8AB8'
        },
        winter_frost: {
            bark: '#655449', heartwood: '#3E332D', soil: '#666E78', grass: '#DDE9F2',
            leafMain: '#DCEBF5', leafLight: '#F3F9FD', leafDeep: '#9BB9CE',
            mushroomCap: '#4A89B8', acorn: '#7E644C', stone: '#8793A0', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.summer_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        trunkH: trunkHeight * S,
        rTrunk: 0.44 * S,
        rPlinth: (1.58 + (foliageSpread - 1.0) * 0.28) * S,
        plinthH: 0.28 * S,
        spread: foliageSpread * S,
        canopyBaseY: (trunkHeight * 0.78 + 0.24) * S,
        crownTopY: (trunkHeight + 1.85 * foliageSpread + 0.24) * S,
        hasHollowAndLantern
    });

    const matSoil = makeMat('mat_oak_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matGrass = makeMat('mat_oak_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.84, metalness: 0.02
    });
    const matBark = makeMat('mat_oak_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark', aoBottom: 0.54, aoTop: 1.04
    });
    const matHeartwood = makeMat('mat_oak_heartwood', 'wood_natural', {
        color: pal.heartwood, roughness: 0.80, metalness: 0.02
    });
    const matLeafMain = makeMat('mat_oak_foliage_main', 'primary_surface', {
        color: pal.leafMain, roughness: 0.68, metalness: 0.02, aoBottom: 0.56, aoTop: 1.08
    });
    const matLeafLight = makeMat('mat_oak_foliage_light', 'secondary_trim', {
        color: pal.leafLight, roughness: 0.62, metalness: 0.02, aoBottom: 0.62, aoTop: 1.12
    });
    const matLeafDeep = makeMat('mat_oak_foliage_deep', 'secondary_trim', {
        color: pal.leafDeep, roughness: 0.74, metalness: 0.02, aoBottom: 0.52, aoTop: 1.04
    });
    const matStone = makeMat('mat_oak_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matMushroomCap = makeMat('mat_oak_mushroom_cap', 'cloth_accent', {
        color: pal.mushroomCap, roughness: 0.44, metalness: 0.04
    });
    const matMushroomStem = makeMat('mat_oak_mushroom_stem', 'organic_skin', {
        color: '#F5E9D6', roughness: 0.54, metalness: 0.02
    });
    const matAcorn = makeMat('mat_oak_acorn', 'wood_natural', {
        color: pal.acorn, roughness: 0.36, metalness: 0.06
    });
    const matIron = makeMat('mat_oak_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_oak_glass', 'glass_clear', {
        color: '#E2F5FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matLanternGlow = makeMat('mat_oak_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const grassTuftTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 19, baseColor: pal.leafDeep, tipColor: pal.grass
    });
    const matUnderstory = makeMat('mat_oak_understory', 'primary_surface', {
        color: '#FFFFFF', map: grassTuftTex, alphaTest: 0.35,
        depthWrite: true, side: THREE.DoubleSide, roughness: 0.78, metalness: 0.02, aoBottom: 0.48
    });

    const plaqueDecalMat = makeCanvasDecal('mat_oak_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#5E3B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(22, 22, w - 44, h - 44);
        ctx2d.fillStyle = '#E8C56E';
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.42, w * 0.16, h * 0.22, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#5E3B22';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.5, h * 0.66);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OAK GROVE', w * 0.5, h * 0.80, w - 80);
    }, { width: 512, height: 512, roughness: 0.52, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.summer_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_oak_soil) matByName.mat_oak_soil.color.set(p.soil);
        if (matByName.mat_oak_grass) matByName.mat_oak_grass.color.set(p.grass);
        if (matByName.mat_oak_bark) matByName.mat_oak_bark.color.set(p.bark);
        if (matByName.mat_oak_heartwood) matByName.mat_oak_heartwood.color.set(p.heartwood);
        if (matByName.mat_oak_foliage_main) matByName.mat_oak_foliage_main.color.set(p.leafMain);
        if (matByName.mat_oak_foliage_light) matByName.mat_oak_foliage_light.color.set(p.leafLight);
        if (matByName.mat_oak_foliage_deep) matByName.mat_oak_foliage_deep.color.set(p.leafDeep);
        if (matByName.mat_oak_mushroom_cap) matByName.mat_oak_mushroom_cap.color.set(p.mushroomCap);
        if (matByName.mat_oak_acorn) matByName.mat_oak_acorn.color.set(p.acorn);
        if (matByName.mat_oak_stone) matByName.mat_oak_stone.color.set(p.stone);
        if (matByName.mat_oak_lantern_glow) {
            matByName.mat_oak_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_oak_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_oak_lantern_glow, g, 1.55);
        }
    });

    const soilProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.36],
        [L.rPlinth * 0.94, L.plinthH * 0.72],
        [0, L.plinthH * 0.72]
    ];
    const plinthSoil = markNamedPart(makeMesh('oak_plinth_soil', makeLatheProfile(soilProfile, 24), matSoil));
    animGroup.add(plinthSoil);

    const turfProfile = [
        [0, L.plinthH * 0.64],
        [L.rPlinth * 0.98, L.plinthH * 0.64],
        [L.rPlinth * 1.01, L.plinthH * 0.84],
        [L.rPlinth * 0.86, L.plinthH * 1.02],
        [L.rPlinth * 0.42, L.plinthH * 1.14],
        [0, L.plinthH * 1.18]
    ];
    const plinthTurf = markNamedPart(makeMesh('oak_plinth_turf', makeLatheProfile(turfProfile, 24), matGrass));
    animGroup.add(plinthTurf);

    const treeBaseY = L.plinthH * 0.86;
    const treeRes = makeBranchingTree('oak_trunk_branches', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunk,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.05,
        seed: 42
    });
    treeRes.group.position.set(0, treeBaseY, 0);
    markNamedPart(treeRes.trunkMesh);
    animGroup.add(treeRes.group);

    const rootAngles = [0.35, 1.85, 3.32, 4.95];
    for (let i = 0; i < rootAngles.length; i++) {
        const ang = rootAngles[i];
        const rLen = L.rPlinth * (0.58 + (i % 2) * 0.08);
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const pts = [
            [ca * L.rTrunk * 0.55, treeBaseY + 0.52 * S, sa * L.rTrunk * 0.55],
            [ca * rLen * 0.54, treeBaseY + 0.24 * S, sa * rLen * 0.54],
            [ca * rLen * 0.88, treeBaseY + 0.06 * S, sa * rLen * 0.88],
            [ca * rLen, treeBaseY - 0.06 * S, sa * rLen]
        ];
        const rootMesh = makeMesh(
            `oak_root_buttress_${i + 1}`,
            makeTaperedTube(pts, [0.19 * S, 0.14 * S, 0.095 * S, 0.055 * S], 10, 8),
            matBark
        );
        animGroup.add(rootMesh);
    }

    const cCenter = [
        treeRes.canopyCenter[0],
        treeRes.canopyCenter[1] + treeBaseY,
        treeRes.canopyCenter[2]
    ];
    const puffSpecs = [
        { name: 'oak_canopy_crown_top', ox: 0.04, oy: 0.92, oz: -0.04, r: 1.12, sx: 1.24, sy: 0.80, sz: 1.18, mat: matLeafLight, seed: 11 },
        { name: 'oak_canopy_core', ox: 0.0, oy: 0.32, oz: 0.02, r: 1.28, sx: 1.28, sy: 0.84, sz: 1.24, mat: matLeafMain, seed: 12 },
        { name: 'oak_canopy_front_l', ox: 0.92, oy: 0.16, oz: 0.72, r: 0.96, sx: 1.18, sy: 0.78, sz: 1.14, mat: matLeafMain, seed: 13 },
        { name: 'oak_canopy_front_r', ox: -0.88, oy: 0.08, oz: 0.76, r: 0.92, sx: 1.16, sy: 0.76, sz: 1.12, mat: matLeafDeep, seed: 14 },
        { name: 'oak_canopy_back_l', ox: 0.86, oy: 0.22, oz: -0.82, r: 0.98, sx: 1.20, sy: 0.80, sz: 1.16, mat: matLeafDeep, seed: 15 },
        { name: 'oak_canopy_back_r', ox: -0.94, oy: 0.26, oz: -0.74, r: 1.02, sx: 1.22, sy: 0.82, sz: 1.18, mat: matLeafMain, seed: 16 },
        { name: 'oak_canopy_upper_l', ox: 0.56, oy: 0.74, oz: 0.36, r: 0.82, sx: 1.16, sy: 0.76, sz: 1.12, mat: matLeafLight, seed: 17 },
        { name: 'oak_canopy_upper_r', ox: -0.62, oy: 0.68, oz: -0.28, r: 0.84, sx: 1.18, sy: 0.78, sz: 1.14, mat: matLeafLight, seed: 18 },
        { name: 'oak_canopy_lower_skirt', ox: 0.12, oy: -0.22, oz: -0.24, r: 0.94, sx: 1.32, sy: 0.66, sz: 1.28, mat: matLeafDeep, seed: 19 }
    ];
    let maxCrownY = L.crownTopY;
    for (let i = 0; i < puffSpecs.length; i++) {
        const ps = puffSpecs[i];
        const rPuff = ps.r * L.spread;
        const puffGeo = makeSmoothBlob(rPuff, {
            wSeg: 14, hSeg: 10, amp: 0.10, freq: 2.4,
            scaleX: ps.sx, scaleY: ps.sy, scaleZ: ps.sz, seed: ps.seed
        });
        const puff = makeMesh(ps.name, puffGeo, ps.mat);
        const py = cCenter[1] + ps.oy * L.spread;
        puff.position.set(cCenter[0] + ps.ox * L.spread, py, cCenter[2] + ps.oz * L.spread);
        puff.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        if (i < 2) markNamedPart(puff);
        animGroup.add(puff);
        const topCandidate = py + rPuff * ps.sy;
        if (topCandidate > maxCrownY) maxCrownY = topCandidate;
    }

    const acornNutGeo = makeLatheProfile([
        [0, 0], [0.025 * S, 0.02 * S], [0.068 * S, 0.07 * S],
        [0.072 * S, 0.14 * S], [0.056 * S, 0.17 * S], [0, 0.17 * S]
    ], 10);
    const acornCapGeo = makeSmoothBlob(0.078 * S, {
        wSeg: 10, hSeg: 7, amp: 0.06, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0, seed: 31
    });
    const acornSpots = [
        [0.72 * L.spread, cCenter[1] - 0.36 * L.spread, 0.62 * L.spread, 0.18, 0.4, -0.12],
        [-0.68 * L.spread, cCenter[1] - 0.40 * L.spread, 0.54 * L.spread, -0.14, 1.2, 0.16],
        [0.54 * L.spread, cCenter[1] - 0.34 * L.spread, -0.68 * L.spread, 0.12, 2.3, 0.10],
        [-0.58 * L.spread, cCenter[1] - 0.32 * L.spread, -0.60 * L.spread, -0.16, 3.1, -0.14],
        [0.42 * S, L.plinthH * 1.02, 0.88 * S, 1.12, 0.7, 0.32],
        [-0.32 * S, L.plinthH * 1.02, -0.82 * S, 1.25, 2.1, -0.28]
    ];
    for (let i = 0; i < acornSpots.length; i++) {
        const [ax, ay, az, rx, ry, rz] = acornSpots[i];
        const nut = makeMesh(`oak_acorn_nut_${i + 1}`, acornNutGeo, matAcorn);
        nut.position.set(ax, ay, az);
        nut.rotation.set(rx, ry, rz);
        const cap = makeMesh(`oak_acorn_cap_${i + 1}`, acornCapGeo, matBark);
        cap.position.set(0, 0.15 * S, 0);
        nut.add(cap);
        animGroup.add(nut);
    }
    acornNutGeo.dispose();
    acornCapGeo.dispose();

    const stoneSpecs = [
        { name: 'oak_moss_stone_1', x: -0.78 * S, z: 0.58 * S, r: 0.24 * S, sx: 1.25, sy: 0.72, sz: 1.05, seed: 51 },
        { name: 'oak_moss_stone_2', x: 0.76 * S, z: -0.64 * S, r: 0.26 * S, sx: 1.18, sy: 0.78, sz: 1.12, seed: 52 },
        { name: 'oak_moss_stone_3', x: -0.44 * S, z: -0.78 * S, r: 0.18 * S, sx: 1.15, sy: 0.68, sz: 1.0, seed: 53 }
    ];
    for (const st of stoneSpecs) {
        const rClamp = Math.min(Math.hypot(st.x, st.z), L.rPlinth - st.r * st.sx - 0.14 * S);
        const ang = Math.atan2(st.z, st.x);
        const rawGeo = makeSmoothBlob(st.r, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: st.sx, scaleY: st.sy, scaleZ: st.sz, seed: st.seed });
        const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(rawGeo, true), 0.14);
        const stone = makeMesh(st.name, stoneGeo, matStone);
        stone.position.set(Math.cos(ang) * rClamp, L.plinthH * 0.94 + st.r * st.sy * 0.32, Math.sin(ang) * rClamp);
        stone.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
        animGroup.add(stone);
    }

    const tuftAngles = [0.75, 1.48, 2.52, 3.85, 4.55, 5.65];
    for (let i = 0; i < tuftAngles.length; i++) {
        const a = tuftAngles[i];
        const dist = L.rPlinth * (0.64 + (i % 2) * 0.10);
        const clump = makeGroundFoliageClump(`oak_grass_tuft_${i + 1}`, matUnderstory, {
            blades: 5, width: 0.24 * S, height: 0.28 * S, tiltDeg: 26, shadow: false
        });
        clump.position.set(Math.cos(a) * dist, L.plinthH * 0.96, Math.sin(a) * dist);
        clump.rotation.y = a + 0.5;
        animGroup.add(clump);
    }

    if (L.hasHollowAndLantern) {
        const hollowY = treeBaseY + L.trunkH * 0.44;
        const rTrunkAtHollow = L.rTrunk * 0.84;
        const hollowAng = 0.36;
        const hx = Math.sin(hollowAng) * (rTrunkAtHollow - 0.04 * S);
        const hz = Math.cos(hollowAng) * (rTrunkAtHollow - 0.04 * S);

        const knotRimPts = [];
        for (let k = 0; k <= 12; k++) {
            const t = (k / 12) * Math.PI * 2;
            knotRimPts.push([Math.cos(t) * 0.17 * S, Math.sin(t) * 0.21 * S, 0]);
        }
        const hollowRim = markNamedPart(makeMesh(
            'oak_trunk_hollow_rim',
            makeTaperedTube(knotRimPts, 0.055 * S, 16, 8, { closed: true }),
            matBark
        ));
        hollowRim.position.set(hx, hollowY, hz);
        hollowRim.rotation.y = hollowAng;
        animGroup.add(hollowRim);

        const hollowCore = makeMesh(
            'oak_trunk_hollow_core',
            makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.0, scaleY: 1.24, scaleZ: 0.65, seed: 61 }),
            matHeartwood
        );
        hollowCore.position.set(Math.sin(hollowAng) * (rTrunkAtHollow - 0.09 * S), hollowY, Math.cos(hollowAng) * (rTrunkAtHollow - 0.09 * S));
        hollowCore.rotation.y = hollowAng;
        animGroup.add(hollowCore);

        const lanternY = treeBaseY + L.trunkH * 0.64;
        const bStart = [-L.rTrunk * 0.58, lanternY + 0.22 * S, L.rTrunk * 0.22];
        const bMid = [-L.rTrunk * 1.42, lanternY + 0.34 * S, L.rTrunk * 0.64];
        const bTip = [-L.rTrunk * 1.88, lanternY + 0.18 * S, L.rTrunk * 0.84];
        const hookBracket = markNamedPart(makeMesh(
            'oak_lantern_bracket',
            makeTaperedTube([bStart, bMid, bTip], [0.042 * S, 0.032 * S, 0.024 * S], 12, 8),
            matIron
        ));
        animGroup.add(hookBracket);

        const chainTop = bTip;
        const lanternTopY = bTip[1] - 0.24 * S;
        makeStrutBetween('oak_lantern_chain', chainTop, [bTip[0], lanternTopY, bTip[2]], 0.014 * S, matIron, {
            parent: animGroup, embed: 0.02 * S
        });

        const lanternCapGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.11 * S, 0.08 * S], [0.04 * S, 0.14 * S], [0, 0.15 * S]
        ], 8);
        const lanternCap = markNamedPart(makeMesh('oak_lantern_cap', lanternCapGeo, matIron));
        lanternCap.position.set(bTip[0], lanternTopY - 0.12 * S, bTip[2]);
        animGroup.add(lanternCap);

        const lanternBaseGeo = makeLatheProfile([
            [0, 0], [0.09 * S, 0], [0.13 * S, 0.05 * S], [0.12 * S, 0.08 * S], [0, 0.08 * S]
        ], 8);
        const lanternBase = makeMesh('oak_lantern_base', lanternBaseGeo, matIron);
        lanternBase.position.set(bTip[0], lanternTopY - 0.42 * S, bTip[2]);
        animGroup.add(lanternBase);

        const lanternGlassGeo = makeLatheProfile([
            [0, 0], [0.092 * S, 0], [0.105 * S, 0.12 * S], [0.092 * S, 0.24 * S], [0, 0.24 * S]
        ], 10);
        const lanternGlass = makeMesh('oak_lantern_glass', lanternGlassGeo, matGlass, false);
        lanternGlass.position.set(bTip[0], lanternTopY - 0.35 * S, bTip[2]);
        animGroup.add(lanternGlass);

        const lanternCore = markNamedPart(makeMesh(
            'oak_lantern_firefly_core',
            makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 1.18, scaleZ: 1.0, seed: 71 }),
            matLanternGlow,
            false
        ));
        lanternCore.position.set(bTip[0], lanternTopY - 0.23 * S, bTip[2]);
        animGroup.add(lanternCore);

        for (let c = 0; c < 4; c++) {
            const ca = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
            const rCage = 0.108 * S;
            makeStrutBetween(
                `oak_lantern_rib_${c + 1}`,
                [bTip[0] + Math.cos(ca) * rCage, lanternTopY - 0.37 * S, bTip[2] + Math.sin(ca) * rCage],
                [bTip[0] + Math.cos(ca) * rCage, lanternTopY - 0.10 * S, bTip[2] + Math.sin(ca) * rCage],
                0.011 * S,
                matIron,
                { parent: animGroup, embed: 0.015 * S }
            );
        }

        const fireflyOffsets = [
            [0.24 * S, -0.18 * S, 0.18 * S],
            [-0.22 * S, -0.32 * S, 0.14 * S],
            [0.12 * S, 0.06 * S, -0.22 * S]
        ];
        const fireflyGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.04, seed: 74 });
        for (let f = 0; f < fireflyOffsets.length; f++) {
            const [fx, fy, fz] = fireflyOffsets[f];
            const mote = makeMesh(`oak_firefly_mote_${f + 1}`, fireflyGeo, matLanternGlow, false);
            mote.position.set(bTip[0] + fx, lanternTopY + fy, bTip[2] + fz);
            mote.userData.allowFloat = true;
            animGroup.add(mote);
        }
        fireflyGeo.dispose();

        const mushSpecs = [
            { x: 0.68 * S, z: 0.42 * S, h: 0.24 * S, rCap: 0.15 * S, tiltZ: -0.10 },
            { x: 0.86 * S, z: 0.24 * S, h: 0.17 * S, rCap: 0.11 * S, tiltZ: -0.16 },
            { x: 0.56 * S, z: 0.56 * S, h: 0.13 * S, rCap: 0.085 * S, tiltZ: 0.12 }
        ];
        for (let m = 0; m < mushSpecs.length; m++) {
            const ms = mushSpecs[m];
            const rLim = Math.min(Math.hypot(ms.x, ms.z), L.rPlinth - ms.rCap - 0.16 * S);
            const ma = Math.atan2(ms.z, ms.x);
            const mx = Math.cos(ma) * rLim;
            const mz = Math.sin(ma) * rLim;
            const stemGeo = makeLatheProfile([
                [0, 0], [ms.rCap * 0.46, 0], [ms.rCap * 0.34, ms.h * 0.55],
                [ms.rCap * 0.30, ms.h], [0, ms.h]
            ], 10);
            const stem = makeMesh(`oak_mushroom_stem_${m + 1}`, stemGeo, matMushroomStem);
            stem.position.set(mx, L.plinthH * 0.94, mz);
            stem.rotation.z = ms.tiltZ;
            const capGeo = makeSmoothBlob(ms.rCap, {
                wSeg: 12, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.64, scaleZ: 1.0, seed: 81 + m
            });
            const cap = makeMesh(`oak_mushroom_cap_${m + 1}`, capGeo, matMushroomCap);
            cap.position.set(0, ms.h + ms.rCap * 0.18, 0);
            stem.add(cap);
            animGroup.add(stem);
        }

        const postDist = L.rPlinth * 0.70;
        const postX = -Math.sin(0.45) * postDist;
        const postZ = Math.cos(0.45) * postDist;
        const signPost = markNamedPart(makeMesh(
            'oak_trail_post',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.62 * S, 0.11 * S, 0.02 * S, 2, 2.5)),
            matBark
        ));
        signPost.position.set(postX, L.plinthH * 0.92 + 0.28 * S, postZ);
        signPost.rotation.y = -0.32;
        animGroup.add(signPost);

        const signPlaque = markNamedPart(makeMesh(
            'oak_trail_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.06 * S, 0.016 * S, 2, 2.5)),
            matHeartwood
        ));
        signPlaque.position.set(postX + Math.sin(-0.32) * 0.045 * S, L.plinthH * 0.92 + 0.46 * S, postZ + Math.cos(-0.32) * 0.045 * S);
        signPlaque.rotation.y = -0.32;
        animGroup.add(signPlaque);

        mountSurfaceDecal('oak_trail_emblem', signPlaque, plaqueDecalMat, [0.40 * S, 0.28 * S], {
            face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    addSocket('front_entry', animGroup, [0, L.plinthH * 1.02, L.rPlinth * 0.76], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [cCenter[0], maxCrownY + 0.04 * S, cCenter[2]], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('familiar_perch', animGroup, [L.rTrunk * 1.15, treeBaseY + L.trunkH * 0.62, L.rTrunk * 0.55], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(plinthTurf, { name: 'col_oak_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_oak_trunk',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, treeBaseY + L.trunkH * 0.5, 0],
        radius: L.rTrunk * 1.12,
        height: L.trunkH,
        axis: 'y',
        layer: 'foliage'
    });
    addCollider({
        name: 'col_oak_canopy',
        type: 'sphere',
        parentNode: animGroup,
        center: [cCenter[0], cCenter[1] + 0.22 * L.spread, cCenter[2]],
        radius: 1.65 * L.spread,
        layer: 'foliage'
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