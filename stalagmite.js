// Asset: stalagmite | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted limestone dripstone stalagmite cluster on a stepped travertine rimstone mound with optional crystals & cave flora.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'stalagmite',
    name: 'Limestone Stalagmite Cluster',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['natural_cover', 'biome_scatter', 'night_bioluminescence'],
    sceneTags: ['stalagmite', 'cave', 'rock', 'limestone', 'speleothem', 'nature', 'crystal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_ochre', options: ['limestone_ochre', 'obsidian_amethyst', 'glacier_calcite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 1.9, min: 1.2, max: 2.6, step: 0.2 },
        clusterCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 5, step: 1 },
        hasCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ochre Dripstone',
            values: { colorway: 'limestone_ochre', accentColor: '', spireHeight: 1.9, clusterCount: 3, hasCrystals: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Low Cave Mound',
            values: { colorway: 'limestone_ochre', accentColor: '', spireHeight: 1.2, clusterCount: 2, hasCrystals: false, nightMode: false, scale: 0.75 }
        },
        grand_max: {
            label: 'Abyssal Spire Cluster',
            values: { colorway: 'obsidian_amethyst', accentColor: '', spireHeight: 2.6, clusterCount: 5, hasCrystals: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Bioluminescent Cavern',
            values: { colorway: 'obsidian_amethyst', accentColor: '#00E5FF', spireHeight: 2.1, clusterCount: 4, hasCrystals: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Glacier Calcite Ridge',
            values: { colorway: 'glacier_calcite', accentColor: '#FF9E2C', spireHeight: 1.6, clusterCount: 5, hasCrystals: false, nightMode: false, scale: 1.1 }
        }
    },
    relatedAssets: ['stalactite_cluster', 'glowing_cave_crystal', 'underground_mushroom_patch', 'mossy_cave_boulder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeImplicitBlob, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_ochre', 'obsidian_amethyst', 'glacier_calcite'], 'limestone_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 1.2, 2.6, 1.9);
    const clusterCount = clampInt(options.clusterCount, 2, 5, 3);
    const hasCrystals = options.hasCrystals !== undefined ? Boolean(options.hasCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, clusterCount, hasCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        limestone_ochre: {
            stone: '#7E786E',
            travertine: '#B9A484',
            wetCalcite: '#D8C6A8',
            puddle: '#3B7A8C',
            moss: '#4D7F47',
            glow: '#00E5FF'
        },
        obsidian_amethyst: {
            stone: '#484C5A',
            travertine: '#63687A',
            wetCalcite: '#8890A8',
            puddle: '#2A4E6E',
            moss: '#3A6B62',
            glow: '#C25BFF'
        },
        glacier_calcite: {
            stone: '#7B8EA0',
            travertine: '#BDD1E0',
            wetCalcite: '#E4F1FA',
            puddle: '#4CA4C9',
            moss: '#4F8B7E',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        moundRadius: 0.76 * S,
        moundHeight: 0.30 * S,
        mainH: spireHeight * S,
        rMainBase: 0.30 * S,
        rMainTip: 0.048 * S,
        poolX: 0.24 * S,
        poolZ: 0.34 * S,
        rPool: 0.22 * S,
        clusterCount,
        hasCrystals
    });

    const matStone = makeMat('mat_stalagmite_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: Math.max(0.86, roleProfile.roughnessLadder.primary),
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle',
        aoBottom: 0.56,
        aoTop: 1.03
    });
    const matTravertine = makeMat('mat_stalagmite_travertine', 'primary_surface', {
        color: pal.travertine,
        roughness: 0.80,
        metalness: 0.03,
        microKind: 'stone',
        weathering: 'subtle',
        aoBottom: 0.62,
        aoTop: 1.04
    });
    const matWetCalcite = makeMat('mat_stalagmite_wet_calcite', 'secondary_trim', {
        color: pal.wetCalcite,
        roughness: 0.32,
        metalness: 0.06,
        aoBottom: 0.72,
        aoTop: 1.05
    });
    const matPuddle = makeMat('mat_stalagmite_puddle', 'glass_clear', {
        color: pal.puddle,
        roughness: 0.10,
        metalness: 0.18,
        hdrClearcoat: 0.9,
        hdrClearcoatRoughness: 0.08
    });
    const matMoss = makeMat('mat_stalagmite_moss', 'organic_skin', {
        color: pal.moss,
        roughness: 0.85,
        metalness: 0.02,
        aoBottom: 0.55,
        aoTop: 1.02
    });
    const matCrystal = makeMat('mat_stalagmite_crystal', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.12,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stalagmite_stone) matByName.mat_stalagmite_stone.color.set(p.stone);
        if (matByName.mat_stalagmite_travertine) matByName.mat_stalagmite_travertine.color.set(p.travertine);
        if (matByName.mat_stalagmite_wet_calcite) matByName.mat_stalagmite_wet_calcite.color.set(p.wetCalcite);
        if (matByName.mat_stalagmite_puddle) matByName.mat_stalagmite_puddle.color.set(p.puddle);
        if (matByName.mat_stalagmite_moss) matByName.mat_stalagmite_moss.color.set(p.moss);
        if (matByName.mat_stalagmite_crystal) {
            matByName.mat_stalagmite_crystal.color.set(g);
            setDayEmissive(matByName.mat_stalagmite_crystal, g, 0.18);
            setNightEmissive(matByName.mat_stalagmite_crystal, g, 1.55);
        }
    });

    // Helper closure for organic calcified dripstone lathe profile (watertight)
    const buildSpireGeo = (height, rBase, rTip, rings, wobbleSeed, segs) => {
        const pts = [[0, 0]];
        const steps = 14;
        for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const y = u * height;
            const flare = u < 0.16 ? Math.pow(1 - u / 0.16, 2) * rBase * 0.34 : 0;
            const taper = rBase * Math.pow(1 - u, 0.78) + rTip * Math.pow(u, 0.65);
            const dripWave = Math.sin(u * Math.PI * rings + wobbleSeed) * rBase * 0.085 * (1 - u * 0.55);
            const rVal = Math.max(rTip * 0.55, taper + flare + dripWave);
            pts.push([i === steps ? rTip * 0.72 : rVal, y]);
        }
        pts.push([0, height + rTip * 0.45]);
        return bakeConvexEdgeHighlight(makeLatheProfile(pts, lodSeg(segs, 10), null, 42));
    };

    const evalMainSpireRadius = (y) => {
        const u = Math.max(0, Math.min(1, y / L.mainH));
        const flare = u < 0.16 ? Math.pow(1 - u / 0.16, 2) * L.rMainBase * 0.34 : 0;
        const taper = L.rMainBase * Math.pow(1 - u, 0.78) + L.rMainTip * Math.pow(u, 0.65);
        const dripWave = Math.sin(u * Math.PI * 5.2 + 0.6) * L.rMainBase * 0.085 * (1 - u * 0.55);
        return Math.max(L.rMainTip * 0.55, taper + flare + dripWave);
    };

    // 1. Primary Base: Organic Travertine Mound via makeImplicitBlob
    const moundGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', pos: [0, 0.13 * S, 0], rx: L.moundRadius, ry: L.moundHeight * 0.68, rz: L.moundRadius * 0.92 },
        { op: 'add', pos: [-0.36 * S, 0.15 * S, -0.18 * S], rx: 0.44 * S, ry: 0.22 * S, rz: 0.40 * S },
        { op: 'add', pos: [0.34 * S, 0.11 * S, 0.22 * S], rx: 0.42 * S, ry: 0.17 * S, rz: 0.38 * S },
        { op: 'add', pos: [0.12 * S, 0.14 * S, -0.34 * S], rx: 0.38 * S, ry: 0.20 * S, rz: 0.34 * S },
        { op: 'sub', pos: [L.poolX, 0.29 * S, L.poolZ], rx: L.rPool * 0.92, ry: 0.12 * S, rz: L.rPool * 0.84 }
    ], { resolution: 20, blend: 0.16 * S, noiseAmp: 0.022 * S, noiseFreq: 3.4, creaseAO: 0.34, seed: 19 }));
    const moundMesh = markNamedPart(makeMesh('stalagmite_base_mound', moundGeo, matStone));
    moundMesh.position.set(0, 0.08 * S, 0);
    animGroup.add(moundMesh);

    // 2. Stepped Rimstone Pool Lip + Glossy Mineral Puddle
    const rimPts = [
        [0, 0],
        [L.rPool * 1.18, 0],
        [L.rPool * 1.24, 0.045 * S],
        [L.rPool * 1.06, 0.078 * S],
        [L.rPool * 0.88, 0.068 * S],
        [L.rPool * 0.80, 0.032 * S],
        [0, 0.030 * S]
    ];
    const rimPool = markNamedPart(makeMesh('stalagmite_rim_pool', bakeConvexEdgeHighlight(makeLatheProfile(rimPts, lodSeg(16, 10))), matTravertine));
    rimPool.position.set(L.poolX, 0.16 * S, L.poolZ);
    rimPool.scale.set(1.06, 1.0, 0.92);
    animGroup.add(rimPool);

    const puddlePts = [
        [0, 0],
        [L.rPool * 0.90, 0],
        [L.rPool * 0.92, 0.018 * S],
        [0, 0.022 * S]
    ];
    const puddleMesh = markNamedPart(makeMesh('stalagmite_puddle', makeLatheProfile(puddlePts, lodSeg(14, 10)), matPuddle, false));
    puddleMesh.position.set(L.poolX, 0.195 * S, L.poolZ);
    puddleMesh.scale.set(1.04, 1.0, 0.90);
    animGroup.add(puddleMesh);

    // 3. Hero Central Stalagmite Spire + Glossy Wet Calcite Drip Tip
    const mainBaseY = 0.15 * S;
    const mainSpire = markNamedPart(makeMesh('stalagmite_spire_main', buildSpireGeo(L.mainH, L.rMainBase, L.rMainTip, 5.2, 0.6, 16), matTravertine));
    mainSpire.position.set(-0.04 * S, mainBaseY, -0.03 * S);
    mainSpire.rotation.set(0.025, 0.25, -0.022);
    animGroup.add(mainSpire);

    const wetTipGeo = makeSmoothBlob(L.rMainTip * 1.08, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.92, scaleY: 1.38, scaleZ: 0.92, seed: 31 });
    const wetTip = makeMesh('stalagmite_wet_tip', wetTipGeo, matWetCalcite);
    wetTip.position.set(
        -0.04 * S - Math.sin(-0.022) * L.mainH,
        mainBaseY + L.mainH + L.rMainTip * 0.15,
        -0.03 * S + Math.sin(0.025) * L.mainH
    );
    animGroup.add(wetTip);

    // 4. Sculpted Vertical Flowstone Drip Ribs Hugging Main Spire
    const ribAngles = [0.35, 1.95, 3.55, 5.05];
    for (let i = 0; i < ribAngles.length; i++) {
        const ang = ribAngles[i];
        const topFrac = 0.62 + (i % 2) * 0.16;
        const pts = [];
        const radii = [];
        const ribSamples = 7;
        for (let k = 0; k <= ribSamples; k++) {
            const t = k / ribSamples;
            const yLocal = t * L.mainH * topFrac;
            const rThick = (0.042 - t * 0.022) * S;
            const rSurf = evalMainSpireRadius(yLocal) + rThick * 0.35;
            const swirl = ang + Math.sin(t * Math.PI * 1.5) * 0.12;
            pts.push([
                -0.04 * S + Math.cos(swirl) * rSurf,
                mainBaseY + yLocal + 0.02 * S,
                -0.03 * S + Math.sin(swirl) * rSurf
            ]);
            radii.push(rThick);
        }
        const ribMesh = makeMesh(
            `stalagmite_drip_rib_${i + 1}`,
            makeTaperedTube(pts, radii, lodSeg(10, 6), lodSeg(7, 5), { capEnds: true }),
            i % 2 === 0 ? matWetCalcite : matTravertine
        );
        animGroup.add(ribMesh);
    }

    // 5. Secondary Satellite Stalagmite Spires (Non-overlapping footprints, driven by clusterCount)
    const satelliteSpecs = [
        { x: -0.38 * S, z: 0.16 * S, hFrac: 0.64, rBase: 0.20 * S, rTip: 0.036 * S, rx: 0.05, rz: 0.07, mat: matStone },
        { x: 0.34 * S, z: -0.22 * S, hFrac: 0.56, rBase: 0.18 * S, rTip: 0.032 * S, rx: -0.06, rz: -0.06, mat: matTravertine },
        { x: -0.26 * S, z: -0.36 * S, hFrac: 0.44, rBase: 0.15 * S, rTip: 0.028 * S, rx: -0.07, rz: 0.05, mat: matStone },
        { x: 0.44 * S, z: 0.04 * S, hFrac: 0.36, rBase: 0.13 * S, rTip: 0.026 * S, rx: 0.04, rz: -0.08, mat: matTravertine },
        { x: -0.02 * S, z: 0.44 * S, hFrac: 0.30, rBase: 0.12 * S, rTip: 0.024 * S, rx: 0.08, rz: 0.02, mat: matStone }
    ];
    for (let i = 0; i < L.clusterCount; i++) {
        const sp = satelliteSpecs[i];
        const satH = L.mainH * sp.hFrac;
        const satMesh = markNamedPart(makeMesh(
            `stalagmite_spire_sec_${i + 1}`,
            buildSpireGeo(satH, sp.rBase, sp.rTip, 3.8 + i * 0.5, i * 1.7, 14),
            sp.mat
        ));
        satMesh.position.set(sp.x, 0.12 * S, sp.z);
        satMesh.rotation.set(sp.rx, i * 1.1, sp.rz);
        animGroup.add(satMesh);
    }

    // 6. Stepped Travertine Shelf Terraces (Back & Flank Detail for back_34 / top_down)
    const terraceSpecs = [
        { name: 'stalagmite_terrace_back', pos: [0.06 * S, 0.16 * S, -0.44 * S], rx: 0.28 * S, ry: 0.10 * S, rz: 0.20 * S, ryRot: 0.25 },
        { name: 'stalagmite_terrace_left', pos: [-0.48 * S, 0.14 * S, -0.08 * S], rx: 0.24 * S, ry: 0.09 * S, rz: 0.22 * S, ryRot: -0.40 }
    ];
    for (let i = 0; i < terraceSpecs.length; i++) {
        const ts = terraceSpecs[i];
        const tGeo = bakeConvexEdgeHighlight(makeSmoothBlob(1.0, {
            wSeg: 10, hSeg: 7, amp: 0.12, scaleX: ts.rx, scaleY: ts.ry, scaleZ: ts.rz, seed: 50 + i * 7
        }));
        const tMesh = makeMesh(ts.name, tGeo, matTravertine);
        tMesh.position.set(ts.pos[0], ts.pos[1], ts.pos[2]);
        tMesh.rotation.y = ts.ryRot;
        animGroup.add(tMesh);
    }

    // 7. Embedded Perimeter Cave Cobbles & Damp Moss Cushions
    const pebbleSpecs = [
        [-0.56 * S, 0.07 * S, 0.28 * S, 0.11 * S, 0.72],
        [0.54 * S, 0.07 * S, 0.24 * S, 0.10 * S, 0.68],
        [0.42 * S, 0.08 * S, -0.44 * S, 0.12 * S, 0.75],
        [-0.44 * S, 0.07 * S, -0.40 * S, 0.095 * S, 0.70]
    ];
    for (let i = 0; i < pebbleSpecs.length; i++) {
        const [px, py, pz, rPeb, yFlat] = pebbleSpecs[i];
        const pebGeo = makeSmoothBlob(rPeb, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.18, scaleY: yFlat, scaleZ: 0.95, seed: 80 + i * 11 });
        const peb = makeMesh(`stalagmite_pebble_${i + 1}`, pebGeo, i % 2 === 0 ? matStone : matTravertine);
        peb.position.set(px, py, pz);
        peb.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
        animGroup.add(peb);
    }

    const mossSpecs = [
        { pos: [-0.22 * S, 0.23 * S, 0.26 * S], r: 0.14 * S, sx: 1.32, sy: 0.55, sz: 1.05 },
        { pos: [0.16 * S, 0.24 * S, -0.34 * S], r: 0.13 * S, sx: 1.24, sy: 0.52, sz: 1.12 }
    ];
    for (let i = 0; i < mossSpecs.length; i++) {
        const ms = mossSpecs[i];
        const mossGeo = makeSmoothBlob(ms.r, { wSeg: 10, hSeg: 7, amp: 0.14, scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: 120 + i * 9 });
        const moss = makeMesh(`stalagmite_moss_${i + 1}`, mossGeo, matMoss);
        moss.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
        animGroup.add(moss);
    }

    // 8. Optional Asymmetric Bioluminescent Crystal Cluster & Cave Mushrooms
    if (L.hasCrystals) {
        const crystalSpecs = [
            { pos: [0.22 * S, 0.24 * S, 0.12 * S], h: 0.34 * S, r: 0.052 * S, rot: [0.24, 0.3, -0.32] },
            { pos: [0.30 * S, 0.22 * S, 0.04 * S], h: 0.24 * S, r: 0.040 * S, rot: [0.12, 1.1, -0.52] },
            { pos: [0.16 * S, 0.25 * S, 0.20 * S], h: 0.20 * S, r: 0.036 * S, rot: [0.46, -0.4, -0.18] },
            { pos: [-0.24 * S, 0.26 * S, -0.18 * S], h: 0.26 * S, r: 0.044 * S, rot: [-0.30, 0.8, 0.36] },
            { pos: [-0.18 * S, 0.24 * S, -0.26 * S], h: 0.18 * S, r: 0.032 * S, rot: [-0.48, 1.7, 0.22] }
        ];
        for (let i = 0; i < crystalSpecs.length; i++) {
            const cs = crystalSpecs[i];
            const cPts = [
                [0, 0],
                [cs.r * 0.92, 0],
                [cs.r, cs.h * 0.72],
                [0, cs.h]
            ];
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(cPts, 6)));
            const crystal = markNamedPart(makeMesh(`stalagmite_crystal_${i + 1}`, cGeo, matCrystal));
            crystal.position.set(cs.pos[0], cs.pos[1], cs.pos[2]);
            crystal.rotation.set(cs.rot[0], cs.rot[1], cs.rot[2]);
            animGroup.add(crystal);
        }

        const shroomSpecs = [
            { pos: [-0.24 * S, 0.23 * S, 0.30 * S], h: 0.14 * S, rCap: 0.068 * S, leanX: -0.02 * S, leanZ: 0.025 * S },
            { pos: [-0.16 * S, 0.24 * S, 0.33 * S], h: 0.10 * S, rCap: 0.050 * S, leanX: 0.02 * S, leanZ: 0.018 * S },
            { pos: [0.18 * S, 0.24 * S, -0.36 * S], h: 0.12 * S, rCap: 0.058 * S, leanX: 0.022 * S, leanZ: -0.02 * S }
        ];
        for (let i = 0; i < shroomSpecs.length; i++) {
            const sh = shroomSpecs[i];
            const stemPts = [
                [sh.pos[0], sh.pos[1] - 0.02 * S, sh.pos[2]],
                [sh.pos[0] + sh.leanX * 0.45, sh.pos[1] + sh.h * 0.52, sh.pos[2] + sh.leanZ * 0.45],
                [sh.pos[0] + sh.leanX, sh.pos[1] + sh.h, sh.pos[2] + sh.leanZ]
            ];
            const stem = makeMesh(`stalagmite_shroom_stem_${i + 1}`, makeTaperedTube(stemPts, [0.018 * S, 0.013 * S, 0.011 * S], 6, 6, { capEnds: true }), matWetCalcite);
            const capPts = [
                [0, 0],
                [sh.rCap * 0.92, 0.004 * S],
                [sh.rCap, 0.018 * S],
                [sh.rCap * 0.68, 0.044 * S],
                [0, 0.056 * S]
            ];
            const cap = makeMesh(`stalagmite_shroom_cap_${i + 1}`, makeLatheProfile(capPts, lodSeg(12, 8)), matCrystal);
            cap.position.set(sh.pos[0] + sh.leanX, sh.pos[1] + sh.h - 0.010 * S, sh.pos[2] + sh.leanZ);
            animGroup.add(stem, cap);
        }
    }

    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [-0.04 * S, mainBaseY + L.mainH + L.rMainTip * 0.4, -0.03 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, [L.poolX, 0.24 * S, L.poolZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider(moundMesh, { name: 'col_stalagmite_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(mainSpire, { name: 'col_stalagmite_spire', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'terrain' });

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