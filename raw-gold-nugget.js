// Asset: raw_gold_nugget | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Sculpted Placer Gold & Quartz Matrix Specimen
export const meta = {
    id: 'raw_gold_nugget',
    name: 'Raw Gold Nugget',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_ore', 'valuable_loot'],
    sceneTags: ['gold', 'nugget', 'ore', 'mining', 'treasure', 'loot', 'pickup', 'quartz', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        purity: { type: 'select', group: 'style', default: 'pure_24k', options: ['raw_placer', 'pure_24k', 'rose_electrum', 'cursed_pyrite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        nuggetBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        hasAssayCradle: { type: 'boolean', group: 'structure', default: true },
        crystalCount: { type: 'number', group: 'structure', default: 3, min: 0, max: 5, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: '24K Assay Specimen',
            values: { purity: 'pure_24k', accentColor: '', nuggetBulk: 1.0, hasAssayCradle: true, crystalCount: 3, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Loose Placer Chunk',
            values: { purity: 'raw_placer', accentColor: '', nuggetBulk: 0.78, hasAssayCradle: false, crystalCount: 1, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Motherlode Trophy',
            values: { purity: 'pure_24k', accentColor: '', nuggetBulk: 1.28, hasAssayCradle: true, crystalCount: 5, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminous Pyrite Vein',
            values: { purity: 'cursed_pyrite', accentColor: '#FF9E2C', nuggetBulk: 1.05, hasAssayCradle: true, crystalCount: 4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Raw Electrum Cluster',
            values: { purity: 'rose_electrum', accentColor: '', nuggetBulk: 1.15, hasAssayCradle: false, crystalCount: 4, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['prospectors_mining_pickaxe', 'smelted_gold_ingot_stack', 'wooden_ore_cart', 'crystallized_amethyst_geode'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeImplicitBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const purity = pick(options.purity, ['raw_placer', 'pure_24k', 'rose_electrum', 'cursed_pyrite'], 'pure_24k');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const nuggetBulk = clamp(options.nuggetBulk, 0.75, 1.30, 1.0);
    const hasAssayCradle = options.hasAssayCradle !== undefined ? Boolean(options.hasAssayCradle) : true;
    const crystalCount = clampInt(options.crystalCount, 0, 5, 3);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ purity, accentColor, nuggetBulk, hasAssayCradle, crystalCount, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: purity === 'pure_24k' ? 'epic' : 'rare'
    });

    const PALETTES = {
        raw_placer: { gold: '#D8A338', rock: '#545B66', quartz: '#EFECE6', brass: '#A67C37', wood: '#7C4F2B', gleam: '#FFB830', label: '18K AU · PLACER' },
        pure_24k: { gold: '#F0BE38', rock: '#454C57', quartz: '#F6F4EE', brass: '#C89842', wood: '#6E4424', gleam: '#FFD24D', label: '24K AU · PURE' },
        rose_electrum: { gold: '#E59A66', rock: '#4E4652', quartz: '#F5E8E2', brass: '#B87B52', wood: '#623A24', gleam: '#FF8A5B', label: 'ELECTRUM · RAW' },
        cursed_pyrite: { gold: '#D4B64A', rock: '#353B45', quartz: '#D8EEF5', brass: '#8E844A', wood: '#4D3629', gleam: '#FF9E2C', label: 'PYRITE · VEIN' }
    };
    const pal = PALETTES[purity] || PALETTES.pure_24k;
    const gleamHex = resolveHex(accentColor, pal.gleam);

    const L = strictLayout({
        S,
        nuggetBulk,
        plinthW: 0.34 * S,
        plinthH: 0.056 * S,
        plinthD: 0.28 * S,
        nuggetBaseY: hasAssayCradle ? 0.044 * S : 0.0,
        rRock: 0.135 * S,
        rockH: 0.145 * S,
        rGoldCore: 0.095 * S * nuggetBulk,
        rFlake: 0.018 * S,
        rRivet: 0.010 * S,
        rCrystal: 0.024 * S,
        pickupCenterY: (hasAssayCradle ? 0.044 : 0.0) * S + 0.125 * S
    });

    const matRock = makeMat('mat_nugget_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.04, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matGold = makeMat('mat_nugget_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'metal', aoMode: 'warm'
    });
    const matQuartz = makeMat('mat_nugget_quartz', 'primary_surface', {
        color: pal.quartz, roughness: 0.12, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.10
    });
    const matWood = makeMat('mat_nugget_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_nugget_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matGleam = makeMat('mat_nugget_gleam', 'emissive_core', {
        color: gleamHex, roughness: 0.14, metalness: 0.20,
        emissive: gleamHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gleamHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gleamHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.purity] || PALETTES.pure_24k;
        const g = rHex(applied.accentColor, p.gleam);
        if (matByName.mat_nugget_gold) matByName.mat_nugget_gold.color.set(p.gold);
        if (matByName.mat_nugget_rock) matByName.mat_nugget_rock.color.set(p.rock);
        if (matByName.mat_nugget_quartz) matByName.mat_nugget_quartz.color.set(p.quartz);
        if (matByName.mat_nugget_brass) matByName.mat_nugget_brass.color.set(p.brass);
        if (matByName.mat_nugget_wood) matByName.mat_nugget_wood.color.set(p.wood);
        if (matByName.mat_nugget_gleam) {
            matByName.mat_nugget_gleam.color.set(g);
            setDayEmissive(matByName.mat_nugget_gleam, g, 0.22);
            setNightEmissive(matByName.mat_nugget_gleam, g, 1.35);
        }
    });

    const nuggetGroup = makeGroup('nugget_specimen_group');
    nuggetGroup.position.set(0, L.nuggetBaseY, 0);
    animGroup.add(nuggetGroup);

    // 1. Primary Host Matrix Stone (flattened bottom for solid contact, faceted mineral planes)
    const rockRaw = makeSmoothBlob(L.rRock, {
        wSeg: 10, hSeg: 8, amp: 0.18, freq: 2.3,
        scaleX: 1.18, scaleY: 0.62, scaleZ: 0.96, seed: 101
    });
    const rockPos = rockRaw.attributes.position;
    for (let i = 0; i < rockPos.count; i++) {
        const y = rockPos.getY(i);
        if (y < -L.rRock * 0.34) rockPos.setY(i, -L.rRock * 0.34);
    }
    rockPos.needsUpdate = true;
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rockRaw), 0.14);
    const rockMesh = markNamedPart(makeMesh('nugget_matrix_rock', rockGeo, matRock));
    rockMesh.position.set(0, L.rRock * 0.34, 0);
    nuggetGroup.add(rockMesh);
    rockGeo.dispose();

    const shoulderRaw = makeSmoothBlob(L.rRock * 0.64, {
        wSeg: 8, hSeg: 7, amp: 0.20, freq: 2.6,
        scaleX: 1.05, scaleY: 0.78, scaleZ: 0.90, seed: 207
    });
    const shoulderGeo = bakeConvexEdgeHighlight(makeFaceted(shoulderRaw), 0.14);
    const shoulderMesh = makeMesh('nugget_matrix_shoulder', shoulderGeo, matRock);
    shoulderMesh.position.set(-0.068 * S, L.rRock * 0.44, -0.048 * S);
    shoulderMesh.rotation.set(0.18, -0.42, 0.24);
    nuggetGroup.add(shoulderMesh);
    shoulderGeo.dispose();

    // 2. Hero Sculpted Raw Gold Core (organic multi-lobed implicit metaball mass)
    const gb = L.nuggetBulk;
    const goldCoreRaw = makeImplicitBlob([
        { pos: [0.000 * S, 0.020 * S, 0.008 * S], r: [0.088 * S * gb, 0.072 * S * gb, 0.074 * S * gb] },
        { pos: [0.056 * S * gb, 0.038 * S * gb, 0.022 * S], r: [0.058 * S * gb, 0.054 * S * gb, 0.052 * S * gb] },
        { pos: [-0.048 * S * gb, 0.052 * S * gb, 0.004 * S], r: [0.054 * S * gb, 0.060 * S * gb, 0.048 * S * gb] },
        { pos: [0.014 * S, 0.078 * S * gb, -0.018 * S], r: [0.052 * S * gb, 0.050 * S * gb, 0.048 * S * gb] },
        { pos: [-0.018 * S, 0.012 * S, -0.050 * S * gb], r: [0.050 * S * gb, 0.046 * S * gb, 0.052 * S * gb] },
        { op: 'sub', pos: [0.032 * S, 0.068 * S * gb, 0.058 * S], r: 0.030 * S }
    ], { resolution: 18, blend: 0.036 * S, noiseAmp: 0.008 * S, noiseFreq: 14, creaseAO: 0.28, seed: 311 });
    const goldCoreGeo = bakeConvexEdgeHighlight(goldCoreRaw, 0.22);
    const goldCoreMesh = markNamedPart(makeMesh('nugget_gold_core', goldCoreGeo, matGold));
    goldCoreMesh.position.set(0.014 * S, L.rRock * 0.52, 0.012 * S);
    nuggetGroup.add(goldCoreMesh);
    goldCoreGeo.dispose();

    // 3. Secondary Fused Gold Nodules (360-degree silhouette detail for front_34, back_34, top_down)
    const lobeSpecs = [
        { pos: [0.092 * S, L.rRock * 0.42, 0.042 * S], r: 0.042 * S * gb, sc: [1.15, 0.82, 0.92], rot: [0.22, 0.45, -0.18], seed: 401 },
        { pos: [-0.088 * S, L.rRock * 0.56, 0.036 * S], r: 0.038 * S * gb, sc: [0.95, 1.12, 0.88], rot: [-0.15, -0.62, 0.28], seed: 409 },
        { pos: [0.042 * S, L.rRock * 0.62, -0.068 * S], r: 0.044 * S * gb, sc: [1.08, 0.90, 1.05], rot: [0.30, 1.10, -0.12], seed: 417 },
        { pos: [-0.016 * S, L.rRock * 0.94 + 0.016 * S * gb, 0.018 * S], r: 0.036 * S * gb, sc: [1.10, 0.84, 0.94], rot: [0.12, 0.28, 0.22], seed: 429 }
    ];
    for (let i = 0; i < lobeSpecs.length; i++) {
        const sp = lobeSpecs[i];
        const lRaw = makeSmoothBlob(sp.r, {
            wSeg: 8, hSeg: 7, amp: 0.16, freq: 2.8,
            scaleX: sp.sc[0], scaleY: sp.sc[1], scaleZ: sp.sc[2], seed: sp.seed
        });
        const lGeo = bakeConvexEdgeHighlight(makeFaceted(lRaw), 0.18);
        const lMesh = makeMesh(`nugget_gold_lobe_${i + 1}`, lGeo, matGold);
        lMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        lMesh.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        nuggetGroup.add(lMesh);
        lGeo.dispose();
    }

    // 4. Sculpted Gold Ore Veins snaking across host matrix stone
    const veinPaths = [
        [
            [0.038 * S, L.rRock * 0.55, 0.045 * S],
            [0.082 * S, L.rRock * 0.42, 0.072 * S],
            [0.118 * S, L.rRock * 0.26, 0.042 * S],
            [0.105 * S, L.rRock * 0.16, -0.008 * S]
        ],
        [
            [-0.030 * S, L.rRock * 0.58, 0.030 * S],
            [-0.075 * S, L.rRock * 0.44, 0.076 * S],
            [-0.112 * S, L.rRock * 0.28, 0.052 * S],
            [-0.120 * S, L.rRock * 0.18, 0.006 * S]
        ],
        [
            [0.012 * S, L.rRock * 0.60, -0.042 * S],
            [-0.028 * S, L.rRock * 0.48, -0.086 * S],
            [-0.072 * S, L.rRock * 0.34, -0.092 * S],
            [-0.098 * S, L.rRock * 0.22, -0.058 * S]
        ]
    ];
    for (let i = 0; i < veinPaths.length; i++) {
        const vGeo = bakeConvexEdgeHighlight(
            makeTaperedTube(veinPaths[i], [0.015 * S, 0.012 * S, 0.009 * S, 0.005 * S], 8, 6, { profile: 'round' }),
            0.16
        );
        nuggetGroup.add(makeMesh(`nugget_gold_vein_${i + 1}`, vGeo, matGold));
        vGeo.dispose();
    }

    // 5. Interlocking Hexagonal Quartz Crystals (controlled by structure knob crystalCount)
    const crystalSpecs = [
        { pos: [-0.082 * S, L.rRock * 0.42, -0.042 * S], h: 0.118 * S, r: L.rCrystal * 1.05, rot: [-0.32, 0.42, 0.48] },
        { pos: [0.096 * S, L.rRock * 0.38, -0.052 * S], h: 0.096 * S, r: L.rCrystal * 0.88, rot: [-0.40, -0.58, -0.44] },
        { pos: [-0.048 * S, L.rRock * 0.36, 0.082 * S], h: 0.084 * S, r: L.rCrystal * 0.82, rot: [0.46, 0.25, 0.32] },
        { pos: [0.078 * S, L.rRock * 0.44, 0.068 * S], h: 0.076 * S, r: L.rCrystal * 0.76, rot: [0.38, -0.35, -0.50] },
        { pos: [-0.012 * S, L.rRock * 0.56, -0.078 * S], h: 0.092 * S, r: L.rCrystal * 0.85, rot: [-0.52, 0.12, 0.15] }
    ];
    for (let i = 0; i < crystalCount; i++) {
        const cs = crystalSpecs[i];
        const cLathe = makeLatheProfile([
            [0, -0.020 * S], [cs.r * 0.92, -0.020 * S],
            [cs.r, cs.h * 0.68], [cs.r * 0.72, cs.h * 0.82], [0, cs.h]
        ], 6);
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(cLathe), 0.24);
        const cMesh = makeMesh(`nugget_quartz_crystal_${i + 1}`, cGeo, matQuartz);
        cMesh.position.set(cs.pos[0], cs.pos[1], cs.pos[2]);
        cMesh.rotation.set(
            cs.rot[0] + (rand() - 0.5) * 0.06,
            cs.rot[1] + (rand() - 0.5) * 0.08,
            cs.rot[2] + (rand() - 0.5) * 0.06
        );
        nuggetGroup.add(cMesh);
        cGeo.dispose();
    }

    // 6. Tertiary Crystalline Gold Flecks & Pyrite Cubes embedded in matrix crevices
    const flakeSpecs = [
        [0.062 * S, L.rRock * 0.30, 0.098 * S, 1.0],
        [-0.098 * S, L.rRock * 0.32, 0.020 * S, 0.88],
        [0.118 * S, L.rRock * 0.28, -0.022 * S, 0.92],
        [-0.042 * S, L.rRock * 0.30, -0.098 * S, 0.84]
    ];
    const flakeRaw = makeRoundedBox(L.rFlake * 1.4, L.rFlake * 1.2, L.rFlake * 1.4, L.rFlake * 0.22, 1, 2.2);
    const flakeGeo = bakeConvexEdgeHighlight(makeFaceted(flakeRaw), 0.20);
    for (let i = 0; i < flakeSpecs.length; i++) {
        const [fx, fy, fz, fs] = flakeSpecs[i];
        const fMesh = makeMesh(`nugget_gold_flake_${i + 1}`, flakeGeo, matGold);
        fMesh.position.set(fx, fy, fz);
        fMesh.scale.setScalar(fs);
        fMesh.rotation.set(0.35 + i * 0.4, 0.52 * i, -0.28 + i * 0.25);
        nuggetGroup.add(fMesh);
    }
    flakeGeo.dispose();

    // 7. Localized Golden Gleam Core (core_pivot for engine highlight / night pulse <= 10% area)
    const corePivot = mountPivotAtLocal(
        'core_pivot',
        nuggetGroup,
        [0.022 * S, L.rRock * 0.78 + 0.020 * S * gb, 0.036 * S],
        {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'y' }
        }
    );
    const gleamLathe = makeLatheProfile([
        [0, -0.018 * S], [0.020 * S, 0], [0, 0.024 * S]
    ], 6);
    const gleamGeo = bakeConvexEdgeHighlight(makeFaceted(gleamLathe), 0.16);
    const gleamMesh = markNamedPart(makeMesh('nugget_gleam_core', gleamGeo, matGleam, false));
    corePivot.add(gleamMesh);
    gleamGeo.dispose();

    // 8. Optional Prospector's Riveted Wood & Brass Assay Cradle (structure knob)
    if (hasAssayCradle) {
        const plinthGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, 2.4, 0.90),
            0.10
        );
        const plinthMesh = markNamedPart(makeMesh('cradle_plinth_base', plinthGeo, matWood));
        plinthMesh.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(L.plinthW * 0.94, 0.016 * S, L.plinthD * 0.92, 0.008 * S, 2, 2.5),
            0.18
        );
        const rimMesh = makeMesh('cradle_brass_rim', rimGeo, matBrass);
        rimMesh.position.set(0, L.plinthH - 0.004 * S, 0);
        animGroup.add(rimMesh);
        rimGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        for (const [ri, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
            const riv = makeMesh(`cradle_corner_rivet_${ri}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.plinthW * 0.40), L.plinthH + 0.004 * S, sz * (L.plinthD * 0.38));
            animGroup.add(riv);
        }
        rivetGeo.dispose();

        // 4 curved brass retaining prongs embedded into plinth and hugging matrix rock
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const prongPts = [
                [c * L.rRock * 0.98, L.plinthH * 0.65, s * L.rRock * 0.86],
                [c * L.rRock * 1.04, L.plinthH + 0.022 * S, s * L.rRock * 0.90],
                [c * L.rRock * 0.94, L.plinthH + 0.048 * S, s * L.rRock * 0.80]
            ];
            const prongGeo = bakeConvexEdgeHighlight(
                makeTaperedTube(prongPts, [0.009 * S, 0.008 * S, 0.006 * S], 8, 6, { profile: 'strap' }),
                0.16
            );
            animGroup.add(makeMesh(`cradle_retaining_prong_${i + 1}`, prongGeo, matBrass));
            prongGeo.dispose();
        }

        // Front Stamped Brass Assay Nameplate + High-Res Canvas Decal
        const plaqueW = 0.145 * S;
        const plaqueH = 0.036 * S;
        const plaqueD = 0.012 * S;
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.004 * S, 1, 2.4), 0.14);
        const plaqueMesh = markNamedPart(makeMesh('cradle_assay_plaque', plaqueGeo, matBrass));
        plaqueMesh.position.set(0, L.plinthH * 0.46, L.plinthD * 0.5 - 0.004 * S);
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        const matAssayDecal = makeCanvasDecal('mat_assay_decal', (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.strokeStyle = '#3B2610';
            ctx.lineWidth = 8;
            ctx.strokeRect(12, 12, w - 24, h - 24);
            ctx.fillStyle = '#3B2610';
            ctx.beginPath();
            ctx.arc(34, h * 0.5, 8, 0, Math.PI * 2);
            ctx.arc(w - 34, h * 0.5, 8, 0, Math.PI * 2);
            ctx.fill();
            ctx.font = 'bold 54px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(pal.label, w * 0.5, h * 0.52, w - 110);
        }, { width: 512, height: 128, roughness: 0.42, metalness: 0.35 });

        mountSurfaceDecal('cradle_assay_decal', plaqueMesh, matAssayDecal, [plaqueW * 0.90, plaqueH * 0.84], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    addSocket('pickup_center', animGroup, [0, L.pickupCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_nugget_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}