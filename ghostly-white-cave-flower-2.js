// Asset: ghostly_white_cave_flower | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Porous limestone & moss cave mound with nodding ghostly-white layered blooms,
// glowing bioluminescent stamens, asymmetric quartz crystal cluster, and floating spore motes.

export const meta = {
    id: 'ghostly_white_cave_flower',
    name: 'Ghostly White Cave Flower',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_scatter', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['flower', 'cave', 'ghostly', 'white', 'bioluminescent', 'flora', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moonlight_ghost', options: ['moonlight_ghost', 'amethyst_wisp', 'jade_cavern'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 0.72, min: 0.52, max: 0.96, step: 0.08 },
        bloomCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasCrystalsAndSpores: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moonlight Cave Bloom', values: { colorway: 'moonlight_ghost', accentColor: '', stemHeight: 0.72, bloomCount: 3, hasCrystalsAndSpores: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Solitary Pale Sprout', values: { colorway: 'moonlight_ghost', accentColor: '', stemHeight: 0.52, bloomCount: 1, hasCrystalsAndSpores: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Cavern Cluster', values: { colorway: 'amethyst_wisp', accentColor: '', stemHeight: 0.96, bloomCount: 4, hasCrystalsAndSpores: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Bioluminescent Grotto', values: { colorway: 'jade_cavern', accentColor: '#72F5FF', stemHeight: 0.76, bloomCount: 3, hasCrystalsAndSpores: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Twin Amethyst Stems', values: { colorway: 'amethyst_wisp', accentColor: '#D6A8FF', stemHeight: 0.64, bloomCount: 2, hasCrystalsAndSpores: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['luminous_cave_mushroom_cluster', 'pale_stalagmite_crystal_spire', 'subterranean_moss_pool_rock', 'cavern_hanging_glow_vine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeImplicitBlob, makeSmoothBlob, makeTaperedTube,
        makeLatheProfile, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonlight_ghost', 'amethyst_wisp', 'jade_cavern'], 'moonlight_ghost');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 0.52, 0.96, 0.72);
    const bloomCount = clampInt(options.bloomCount, 1, 4, 3);
    const hasCrystalsAndSpores = options.hasCrystalsAndSpores !== undefined ? Boolean(options.hasCrystalsAndSpores) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, stemHeight, bloomCount, hasCrystalsAndSpores, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moonlight_ghost: {
            stone: '#5E6673', stoneDark: '#474E5A', moss: '#3F6358',
            stem: '#DFE8EE', petal: '#F4F8FC', innerPetal: '#E3EFF7',
            crystal: '#C8E6F5', glow: '#9BE8FF'
        },
        amethyst_wisp: {
            stone: '#615C6E', stoneDark: '#484354', moss: '#4A5963',
            stem: '#E5E0EE', petal: '#F7F3FC', innerPetal: '#EAE0F7',
            crystal: '#D9C7F5', glow: '#D4A8FF'
        },
        jade_cavern: {
            stone: '#556566', stoneDark: '#3E4C4E', moss: '#346854',
            stem: '#DCEBE5', petal: '#F2FAF7', innerPetal: '#DCF2EA',
            crystal: '#BFECE0', glow: '#7EFFD4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moonlight_ghost;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        moundRx: 0.44 * S,
        moundRy: 0.14 * S,
        moundRz: 0.40 * S,
        moundTopY: 0.20 * S,
        heroStemH: stemHeight * S,
        rStemBase: 0.032 * S,
        rStemTip: 0.017 * S,
        bloomScale: 1.0 * S,
        bloomCount,
        hasCrystalsAndSpores
    });

    const matStone = makeMat('mat_cave_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        microKind: roleProfile.primaryMicroKind || 'stone', weathering: 'subtle', aoMode: 'cool'
    });
    const matStoneDark = makeMat('mat_cave_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.92, metalness: 0.02, microKind: 'stone', aoMode: 'cool'
    });
    const matMoss = makeMat('mat_cave_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', aoBottom: 0.48
    });
    const matStem = makeMat('mat_flower_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.46, metalness: 0.02, hdrClearcoat: 0.18, hdrClearcoatRoughness: 0.34, aoMode: 'cool'
    });
    const matPetal = makeMat('mat_flower_petal', 'primary_surface', {
        color: pal.petal, roughness: 0.36, metalness: 0.04, hdrClearcoat: 0.36, hdrClearcoatRoughness: 0.22, aoMode: 'cool', aoBottom: 0.74
    });
    const matInnerPetal = makeMat('mat_flower_inner_petal', 'secondary_trim', {
        color: pal.innerPetal, roughness: 0.30, metalness: 0.04, hdrClearcoat: 0.42, hdrClearcoatRoughness: 0.18, aoMode: 'cool', aoBottom: 0.72
    });
    const matCrystal = makeMat('mat_cave_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.74, depthWrite: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08, nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    const matGlow = makeMat('mat_flower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.45, pulseAmpRange: [0.84, 1.16] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonlight_ghost;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cave_stone) matByName.mat_cave_stone.color.set(p.stone);
        if (matByName.mat_cave_stone_dark) matByName.mat_cave_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_cave_moss) matByName.mat_cave_moss.color.set(p.moss);
        if (matByName.mat_flower_stem) matByName.mat_flower_stem.color.set(p.stem);
        if (matByName.mat_flower_petal) matByName.mat_flower_petal.color.set(p.petal);
        if (matByName.mat_flower_inner_petal) matByName.mat_flower_inner_petal.color.set(p.innerPetal);
        if (matByName.mat_cave_crystal) {
            matByName.mat_cave_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_cave_crystal, g, 0.08);
            setNightEmissive(matByName.mat_cave_crystal, g, 0.45);
        }
        if (matByName.mat_flower_glow) {
            matByName.mat_flower_glow.color.set(g);
            setDayEmissive(matByName.mat_flower_glow, g, 0.30);
            setNightEmissive(matByName.mat_flower_glow, g, 1.65);
        }
    });

    // 1. Primary Cave Limestone Mound (Porous Implicit Blob) + Secondary Rocks & Moss
    const moundGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', pos: [0, 0.11 * S, 0], r: [L.moundRx, L.moundRy, L.moundRz] },
        { op: 'add', pos: [-0.18 * S, 0.13 * S, -0.10 * S], r: [0.24 * S, 0.15 * S, 0.22 * S] },
        { op: 'add', pos: [0.20 * S, 0.09 * S, 0.12 * S], r: [0.22 * S, 0.11 * S, 0.20 * S] },
        { op: 'add', pos: [0.05 * S, 0.12 * S, -0.18 * S], r: [0.20 * S, 0.13 * S, 0.18 * S] },
        { op: 'sub', pos: [0.14 * S, 0.23 * S, 0.06 * S], r: 0.09 * S },
        { op: 'sub', pos: [-0.22 * S, 0.25 * S, 0.10 * S], r: 0.075 * S }
    ], { resolution: 18, blend: 0.09 * S, noiseAmp: 0.022 * S, noiseFreq: 4.5, seed: 17 }), 0.08, 0.35);
    const rockBase = markNamedPart(makeMesh('cave_limestone_mound', moundGeo, matStone));
    animGroup.add(rockBase);

    const boulderSpecs = [
        { name: 'cave_boulder_rear', pos: [-0.22 * S, 0.13 * S, -0.18 * S], r: 0.13 * S, sx: 1.15, sy: 0.95, sz: 1.0, mat: matStoneDark },
        { name: 'cave_pebble_front_r', pos: [0.24 * S, 0.08 * S, 0.17 * S], r: 0.085 * S, sx: 1.25, sy: 0.68, sz: 0.95, mat: matStoneDark },
        { name: 'cave_pebble_front_l', pos: [-0.19 * S, 0.07 * S, 0.22 * S], r: 0.068 * S, sx: 1.1, sy: 0.65, sz: 1.2, mat: matStone }
    ];
    for (const b of boulderSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(b.r, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: Math.floor(rand() * 99) })), 0.10, 0.3);
        const bm = makeMesh(b.name, bGeo, b.mat);
        bm.position.set(b.pos[0], b.pos[1], b.pos[2]);
        bm.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(bm);
    }

    const mossSpecs = [
        { name: 'cave_moss_center', pos: [0.02 * S, 0.185 * S, 0.03 * S], r: 0.19 * S, sx: 1.25, sy: 0.42, sz: 1.15 },
        { name: 'cave_moss_left', pos: [-0.17 * S, 0.16 * S, 0.06 * S], r: 0.13 * S, sx: 1.15, sy: 0.40, sz: 1.05 },
        { name: 'cave_moss_back', pos: [0.12 * S, 0.155 * S, -0.15 * S], r: 0.14 * S, sx: 1.2, sy: 0.42, sz: 0.95 }
    ];
    for (const m of mossSpecs) {
        const mGeo = makeSmoothBlob(m.r, { wSeg: 10, hSeg: 6, amp: 0.12, scaleX: m.sx, scaleY: m.sy, scaleZ: m.sz, seed: Math.floor(rand() * 99) });
        const mm = makeMesh(m.name, mGeo, matMoss);
        mm.position.set(m.pos[0], m.pos[1], m.pos[2]);
        animGroup.add(mm);
    }

    // 2. Flower Builder (Hero Bloom, Companion Blooms & Tight Buds)
    function buildCaveFlower(spec) {
        const {
            prefix, basePos, yawRad, stemH, leanDist, nodPitchRad,
            bloomScale: bS, petalCount, isBud, named
        } = spec;
        const unit = makeGroup(`${prefix}_group`);
        unit.position.set(basePos[0], basePos[1], basePos[2]);
        unit.rotation.y = yawRad;
        animGroup.add(unit);

        // Flared root collar embedded into moss mound
        const rCollar = L.rStemBase * bS * 1.45;
        const collarGeo = makeLatheProfile([
            [0, -0.025 * S],
            [rCollar * 1.15, -0.015 * S],
            [rCollar * 0.92, 0.018 * S],
            [L.rStemBase * bS * 0.95, 0.055 * S],
            [0, 0.06 * S]
        ], 10);
        const collarMesh = makeMesh(`${prefix}_root_collar`, collarGeo, matStem);
        unit.add(collarMesh);

        // Graceful arching ghostly stem
        const stemPts = [
            [0, -0.02 * S, 0],
            [0, stemH * 0.34, leanDist * 0.18],
            [0, stemH * 0.74, leanDist * 0.56],
            [0, stemH * 0.96, leanDist * 0.88],
            [0, stemH, leanDist]
        ];
        const stemRadii = [
            L.rStemBase * bS,
            L.rStemBase * bS * 0.86,
            L.rStemBase * bS * 0.72,
            L.rStemTip * bS * 1.05,
            L.rStemTip * bS
        ];
        const stemGeo = makeTaperedTube(stemPts, stemRadii, 14, 8, { capEnds: true });
        const stemMesh = makeMesh(`${prefix}_stem`, stemGeo, matStem);
        if (named) markNamedPart(stemMesh);
        unit.add(stemMesh);

        // Translucent waxy stem scale-bracts
        const bractCount = isBud ? 2 : 3;
        const bractGeo = makeCurvedPatch(0.052 * bS, 0.105 * bS, 0.011 * bS, 0.016 * bS, 0.014 * bS, { segX: 4, segY: 4, oval: 0.9 });
        for (let i = 0; i < bractCount; i++) {
            const t = 0.24 + i * 0.23;
            const by = stemH * t;
            const bz = leanDist * (t * t * 0.75);
            const ang = i * 2.25 + 0.5;
            const bractWrap = makeGroup(`${prefix}_bract_wrap_${i + 1}`);
            bractWrap.position.set(0, by, bz);
            bractWrap.rotation.y = ang;
            const bract = makeMesh(`${prefix}_bract_${i + 1}`, bractGeo, matStem);
            bract.position.set(0, 0.032 * bS, L.rStemBase * bS * 0.78);
            bract.rotation.x = 0.42 + (rand() - 0.5) * 0.08;
            bractWrap.add(bract);
            unit.add(bractWrap);
        }
        bractGeo.dispose();

        // Flower Head mounted directly at stem tip with nodding angle
        const headGroup = makeGroup(`${prefix}_head`);
        headGroup.position.set(0, stemH - 0.008 * S, leanDist - 0.006 * S);
        headGroup.rotation.x = nodPitchRad;
        unit.add(headGroup);

        // Watertight sculpted calyx receptacle cup
        const rCup = 0.068 * bS;
        const cupH = 0.082 * bS;
        const cupGeo = makeLatheProfile([
            [0, -0.016 * bS],
            [L.rStemTip * bS * 1.05, -0.006 * bS],
            [rCup * 0.62, cupH * 0.28],
            [rCup * 0.98, cupH * 0.75],
            [rCup * 0.84, cupH],
            [0, cupH * 0.78]
        ], 12);
        const cupMesh = makeMesh(`${prefix}_calyx`, cupGeo, matStem);
        if (named) markNamedPart(cupMesh);
        headGroup.add(cupMesh);

        // Outer & Inner Layered Cupped Petals
        const outerLen = (isBud ? 0.145 : 0.225) * bS;
        const outerW = (isBud ? 0.072 : 0.108) * bS;
        const outerThick = 0.015 * bS;
        const outerPetalGeo = makeCurvedPatch(outerW, outerLen, outerThick, 0.026 * bS, (isBud ? -0.028 : 0.034) * bS, { segX: 5, segY: 6, oval: 0.94 });

        for (let p = 0; p < petalCount; p++) {
            const pAng = (p / petalCount) * Math.PI * 2;
            const pPivot = makeGroup(`${prefix}_outer_petal_piv_${p + 1}`);
            pPivot.position.set(0, cupH * 0.66, 0);
            pPivot.rotation.y = pAng;
            const pMesh = makeMesh(`${prefix}_outer_petal_${p + 1}`, outerPetalGeo, matPetal);
            const openTilt = isBud ? 0.26 : 0.82;
            pMesh.position.set(0, outerLen * 0.44, rCup * 0.56);
            pMesh.rotation.x = openTilt + (rand() - 0.5) * 0.06;
            pPivot.add(pMesh);
            headGroup.add(pPivot);
        }
        outerPetalGeo.dispose();

        const innerCount = isBud ? Math.max(3, petalCount - 1) : petalCount;
        const innerLen = (isBud ? 0.125 : 0.178) * bS;
        const innerW = (isBud ? 0.058 : 0.088) * bS;
        const innerPetalGeo = makeCurvedPatch(innerW, innerLen, 0.013 * bS, 0.022 * bS, (isBud ? -0.022 : 0.012) * bS, { segX: 5, segY: 5, oval: 0.92 });
        for (let p = 0; p < innerCount; p++) {
            const pAng = ((p + 0.5) / innerCount) * Math.PI * 2;
            const pPivot = makeGroup(`${prefix}_inner_petal_piv_${p + 1}`);
            pPivot.position.set(0, cupH * 0.74, 0);
            pPivot.rotation.y = pAng;
            const pMesh = makeMesh(`${prefix}_inner_petal_${p + 1}`, innerPetalGeo, matInnerPetal);
            const innerTilt = isBud ? 0.16 : 0.50;
            pMesh.position.set(0, innerLen * 0.42, rCup * 0.36);
            pMesh.rotation.x = innerTilt + (rand() - 0.5) * 0.05;
            pPivot.add(pMesh);
            headGroup.add(pPivot);
        }
        innerPetalGeo.dispose();

        // Bioluminescent Pistil Core
        const rPistil = (isBud ? 0.026 : 0.036) * bS;
        const pistilH = (isBud ? 0.095 : 0.135) * bS;
        const pistilGeo = makeLatheProfile([
            [0, cupH * 0.55],
            [rPistil * 0.92, cupH * 0.72],
            [rPistil * 0.58, cupH * 0.72 + pistilH * 0.45],
            [rPistil * 0.78, cupH * 0.72 + pistilH * 0.85],
            [rPistil * 0.45, cupH * 0.72 + pistilH],
            [0, cupH * 0.72 + pistilH + 0.008 * bS]
        ], 10);
        const pistilMesh = makeMesh(`${prefix}_pistil_core`, pistilGeo, matGlow, false);
        if (named) markNamedPart(pistilMesh);
        headGroup.add(pistilMesh);

        // Glowing Stamen Filaments & Pollen Anthers (on open blooms)
        if (!isBud) {
            const antherGeo = makeSmoothBlob(0.016 * bS, { wSeg: 6, hSeg: 5, amp: 0.1, scaleX: 1.0, scaleY: 1.35, scaleZ: 0.9 });
            const stamenCount = petalCount;
            for (let s = 0; s < stamenCount; s++) {
                const sAng = (s / stamenCount) * Math.PI * 2 + 0.32;
                const c = Math.cos(sAng);
                const sn = Math.sin(sAng);
                const sSpread = 0.072 * bS;
                const sTipY = cupH * 0.72 + 0.128 * bS;
                const filPts = [
                    [c * 0.012 * bS, cupH * 0.65, sn * 0.012 * bS],
                    [c * sSpread * 0.65, cupH * 0.72 + 0.072 * bS, sn * sSpread * 0.65],
                    [c * sSpread, sTipY, sn * sSpread]
                ];
                const filGeo = makeTaperedTube(filPts, [0.0055 * bS, 0.0042 * bS, 0.0036 * bS], 6, 5, { capEnds: true });
                headGroup.add(makeMesh(`${prefix}_filament_${s + 1}`, filGeo, matStem));
                const anther = makeMesh(`${prefix}_anther_${s + 1}`, antherGeo, matGlow, false);
                anther.position.set(c * sSpread, sTipY + 0.006 * bS, sn * sSpread);
                headGroup.add(anther);
            }
            antherGeo.dispose();
        }
    }

    // Primary Hero Ghostly Cave Flower
    buildCaveFlower({
        prefix: 'hero_flower',
        basePos: [-0.02 * S, L.moundTopY - 0.02 * S, -0.02 * S],
        yawRad: 0.18,
        stemH: L.heroStemH,
        leanDist: 0.15 * S,
        nodPitchRad: 0.56,
        bloomScale: L.bloomScale,
        petalCount: 5,
        isBud: false,
        named: true
    });

    // Optional Companion Blooms & Buds (Controlled by bloomCount structure knob)
    const companionSpecs = [
        {
            prefix: 'companion_flower_r',
            basePos: [0.14 * S, L.moundTopY - 0.045 * S, 0.08 * S],
            yawRad: 0.95,
            stemH: L.heroStemH * 0.66,
            leanDist: 0.13 * S,
            nodPitchRad: 0.62,
            bloomScale: 0.72 * S,
            petalCount: 5,
            isBud: false,
            named: true
        },
        {
            prefix: 'companion_bud_l',
            basePos: [-0.15 * S, L.moundTopY - 0.04 * S, 0.05 * S],
            yawRad: -1.15,
            stemH: L.heroStemH * 0.54,
            leanDist: 0.10 * S,
            nodPitchRad: 0.44,
            bloomScale: 0.68 * S,
            petalCount: 4,
            isBud: true,
            named: true
        },
        {
            prefix: 'companion_bud_back',
            basePos: [0.05 * S, L.moundTopY - 0.045 * S, -0.14 * S],
            yawRad: 2.75,
            stemH: L.heroStemH * 0.60,
            leanDist: 0.11 * S,
            nodPitchRad: 0.48,
            bloomScale: 0.64 * S,
            petalCount: 4,
            isBud: true,
            named: false
        }
    ];
    for (let i = 0; i < Math.min(L.bloomCount - 1, companionSpecs.length); i++) {
        buildCaveFlower(companionSpecs[i]);
    }

    // 3. Asymmetric Cave Quartz Crystal Cluster & Floating Bioluminescent Spore Motes
    if (L.hasCrystalsAndSpores) {
        const crystalSpecs = [
            { name: 'cave_crystal_main', pos: [-0.21 * S, 0.14 * S, -0.12 * S], h: 0.24 * S, r: 0.042 * S, rot: [-0.18, 0.35, 0.24], named: true },
            { name: 'cave_crystal_mid', pos: [-0.26 * S, 0.11 * S, -0.05 * S], h: 0.16 * S, r: 0.032 * S, rot: [0.14, 1.1, 0.38], named: false },
            { name: 'cave_crystal_small', pos: [-0.15 * S, 0.12 * S, -0.20 * S], h: 0.13 * S, r: 0.026 * S, rot: [-0.28, -0.4, 0.16], named: false },
            { name: 'cave_crystal_accent', pos: [0.21 * S, 0.10 * S, -0.11 * S], h: 0.14 * S, r: 0.028 * S, rot: [-0.20, 0.6, -0.30], named: false }
        ];
        for (const cr of crystalSpecs) {
            const rawCr = makeLatheProfile([
                [0, -0.03 * S],
                [cr.r * 0.92, -0.02 * S],
                [cr.r, cr.h * 0.68],
                [0, cr.h]
            ], 6);
            const crGeo = bakeConvexEdgeHighlight(makeFaceted(rawCr), 0.16, 0.25);
            const crMesh = makeMesh(cr.name, crGeo, matCrystal, false);
            crMesh.position.set(cr.pos[0], cr.pos[1], cr.pos[2]);
            crMesh.rotation.set(cr.rot[0], cr.rot[1], cr.rot[2]);
            if (cr.named) markNamedPart(crMesh);
            animGroup.add(crMesh);
        }

        const sporePivot = mountPivotAtLocal('beacon_core', animGroup, [0, L.moundTopY + L.heroStemH * 0.92, 0.12 * S], {
            role: 'vfx_beacon',
            kind: 'rigid_pivot',
            axes: ['y'],
            idleMotion: { bobAmpMeters: 0.022 * S, bobHz: 0.55 }
        });
        const sporeOffsets = [
            { name: 'spore_mote_1', pos: [0.16 * S, 0.12 * S, 0.14 * S], r: 0.022 * S },
            { name: 'spore_mote_2', pos: [-0.15 * S, 0.18 * S, 0.04 * S], r: 0.017 * S },
            { name: 'spore_mote_3', pos: [0.04 * S, 0.26 * S, -0.09 * S], r: 0.014 * S }
        ];
        for (const sp of sporeOffsets) {
            const spMesh = makeMesh(sp.name, makeSmoothBlob(sp.r, { wSeg: 8, hSeg: 6, amp: 0.06 }), matGlow, false);
            spMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
            spMesh.userData.allowFloat = true;
            sporePivot.add(spMesh);
        }
    }

    // 4. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0.02 * S, L.moundRz + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.moundTopY + L.heroStemH + 0.12 * S, 0.12 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(rockBase, { name: 'col_cave_rock_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_cave_flower_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}