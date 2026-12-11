// Asset: obsidian_ore_node | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Sculpted basalt host boulder with faceted volcanic obsidian crystal spires,
// localized magma fissure veins, and asymmetric lodged iron mining wedge.

export const meta = {
    id: 'obsidian_ore_node',
    name: 'Obsidian Ore Node',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.15,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['mining_node', 'volcanic_crystal', 'night_glow', 'harvestable_resource'],
    sceneTags: ['obsidian', 'ore', 'node', 'crystal', 'volcanic', 'rock', 'mineral', 'resource', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'magma_violet',
            options: ['magma_violet', 'ember_crimson', 'abyssal_cyan']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalDensity: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasMagmaVeinAndPick: { type: 'boolean', group: 'structure', default: true },
        spireHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Magma Violet Node',
            values: {
                colorway: 'magma_violet',
                accentColor: '',
                crystalDensity: 2,
                hasMagmaVeinAndPick: true,
                spireHeight: 1.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Depleted Outcrop',
            values: {
                colorway: 'magma_violet',
                accentColor: '',
                crystalDensity: 1,
                hasMagmaVeinAndPick: false,
                spireHeight: 0.75,
                nightMode: false,
                scale: 0.8
            }
        },
        grand_max: {
            label: 'Rich Caldera Vein',
            values: {
                colorway: 'ember_crimson',
                accentColor: '',
                crystalDensity: 3,
                hasMagmaVeinAndPick: true,
                spireHeight: 1.35,
                nightMode: false,
                scale: 1.25
            }
        },
        night_or_state: {
            label: 'Glowing Abyssal Rift',
            values: {
                colorway: 'abyssal_cyan',
                accentColor: '#00E5FF',
                crystalDensity: 2,
                hasMagmaVeinAndPick: true,
                spireHeight: 1.1,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Raw Basalt Cluster',
            values: {
                colorway: 'ember_crimson',
                accentColor: '#FF6A00',
                crystalDensity: 3,
                hasMagmaVeinAndPick: false,
                spireHeight: 0.9,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'volcanic_basalt_pillar',
        'magma_forge_anvil',
        'obsidian_pickaxe',
        'glowing_ember_crystal'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup,
        makeImplicitBlob, makeSmoothBlob, makeLatheProfile,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['magma_violet', 'ember_crimson', 'abyssal_cyan'], 'magma_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalDensity = clampInt(options.crystalDensity, 1, 3, 2);
    const hasMagmaVeinAndPick = options.hasMagmaVeinAndPick !== undefined ? Boolean(options.hasMagmaVeinAndPick) : true;
    const spireHeight = clamp(options.spireHeight, 0.75, 1.35, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        crystalDensity,
        hasMagmaVeinAndPick,
        spireHeight,
        nightMode,
        scale: S
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        magma_violet: {
            basalt: '#383B45',
            ash: '#4A4550',
            obsidian: '#1D1530',
            obsidianEdge: '#3D2963',
            glow: '#B44CFF'
        },
        ember_crimson: {
            basalt: '#3D3739',
            ash: '#4F4442',
            obsidian: '#23141D',
            obsidianEdge: '#592334',
            glow: '#FF6A1A'
        },
        abyssal_cyan: {
            basalt: '#323B44',
            ash: '#3F4B52',
            obsidian: '#12202E',
            obsidianEdge: '#234C63',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.magma_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        crystalDensity,
        spireHeight,
        plinthW: 1.72 * S,
        plinthH: 0.20 * S,
        plinthD: 1.62 * S,
        rBase: 0.88 * S,
        hostLiftY: 0.14 * S,
        heroSpireH: 1.18 * spireHeight * S,
        rHeroSpire: 0.24 * S,
        heroBaseY: 0.42 * S,
        heroTopY: (0.42 + 1.18 * spireHeight) * S
    });

    const matBasalt = makeMat('mat_obs_basalt', 'stone_mineral', {
        color: pal.basalt,
        roughness: 0.89,
        metalness: 0.03,
        microKind: 'stone',
        aoMode: 'cool',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matAsh = makeMat('mat_obs_ash', 'stone_mineral', {
        color: pal.ash,
        roughness: 0.92,
        metalness: 0.01,
        microKind: 'stone',
        aoMode: 'warm'
    });
    const matObsidian = makeMat('mat_obs_glass', 'primary_surface', {
        color: pal.obsidian,
        roughness: 0.14,
        metalness: 0.28,
        hdrMetalness: 0.56,
        clearcoat: 0.65,
        clearcoatRoughness: 0.12,
        surfaceFinish: 'glossy',
        aoMode: 'cool'
    });
    const matObsidianEdge = makeMat('mat_obs_shard_tint', 'secondary_trim', {
        color: pal.obsidianEdge,
        roughness: 0.18,
        metalness: 0.22,
        hdrMetalness: 0.48,
        clearcoat: 0.5,
        clearcoatRoughness: 0.16,
        surfaceFinish: 'glossy',
        aoMode: 'cool'
    });
    const matMagma = makeMat('mat_obs_magma_vein', 'emissive_core', {
        color: glowHex,
        roughness: 0.20,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.34,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matIron = makeMat('mat_obs_iron', 'metal_hardware', {
        color: '#464E59',
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_obs_brass', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.86
    });
    const matWood = makeMat('mat_obs_wood', 'wood_natural', {
        color: '#6E4726',
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'wood'
    });

    const matSurveyDecal = makeCanvasDecal('mat_obs_survey_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#262932';
        ctx2d.fillRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);

        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.20);
        ctx2d.lineTo(w * 0.68, h * 0.44);
        ctx2d.lineTo(w * 0.60, h * 0.66);
        ctx2d.lineTo(w * 0.40, h * 0.66);
        ctx2d.lineTo(w * 0.32, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.strokeStyle = '#EEF5FB';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.20);
        ctx2d.lineTo(w * 0.5, h * 0.66);
        ctx2d.stroke();

        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OBS-09', w * 0.5, h * 0.80, w * 0.72);
    }, {
        width: 256,
        height: 256,
        roughness: 0.36,
        metalness: 0.14,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.magma_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_obs_basalt) matByName.mat_obs_basalt.color.set(p.basalt);
        if (matByName.mat_obs_ash) matByName.mat_obs_ash.color.set(p.ash);
        if (matByName.mat_obs_glass) matByName.mat_obs_glass.color.set(p.obsidian);
        if (matByName.mat_obs_shard_tint) matByName.mat_obs_shard_tint.color.set(p.obsidianEdge);
        if (matByName.mat_obs_magma_vein) {
            matByName.mat_obs_magma_vein.color.set(g);
            setDayEmissive(matByName.mat_obs_magma_vein, g, 0.34);
            setNightEmissive(matByName.mat_obs_magma_vein, g, 1.55);
        }
        if (matByName.mat_obs_survey_decal) {
            setDayEmissive(matByName.mat_obs_survey_decal, g, 0.08);
            setNightEmissive(matByName.mat_obs_survey_decal, g, 0.55);
        }
    });

    const buildCrystalGeo = (rBot, rMid, height, sides = 6, scaleXZ = [1, 1]) => {
        const raw = makeLatheProfile([
            [0, 0],
            [rBot, height * 0.04],
            [rMid, height * 0.62],
            [rMid * 0.84, height * 0.80],
            [0, height]
        ], sides, [scaleXZ[0], 1, scaleXZ[1]]);
        return bakeConvexEdgeHighlight(makeFaceted(raw), 0.24, 0.22);
    };

    const baseGroup = makeGroup('obsidian_base_group');
    animGroup.add(baseGroup);

    const plinthBase = markNamedPart(makeMesh(
        'basalt_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.35, 0.90), 0.10),
        matAsh
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinthBase);

    const hostGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.28 * S, 0], r: [0.68 * S, 0.42 * S, 0.64 * S] },
        { op: 'add', pos: [0.34 * S, 0.24 * S, 0.20 * S], r: [0.46 * S, 0.34 * S, 0.44 * S] },
        { op: 'add', pos: [-0.36 * S, 0.22 * S, 0.16 * S], r: [0.44 * S, 0.32 * S, 0.42 * S] },
        { op: 'add', pos: [0.05 * S, 0.26 * S, -0.34 * S], r: [0.50 * S, 0.38 * S, 0.42 * S] },
        { op: 'add', pos: [-0.04 * S, 0.46 * S, -0.02 * S], r: [0.42 * S, 0.32 * S, 0.40 * S] },
        { op: 'sub', pos: [0.18 * S, 0.60 * S, 0.24 * S], r: 0.17 * S },
        { op: 'sub', pos: [-0.20 * S, 0.54 * S, -0.18 * S], r: 0.15 * S }
    ], { resolution: 16, blend: 0.16 * S, noiseAmp: 0.035 * S, noiseFreq: 2.6, creaseAO: 0.36, seed: 41 })), 0.14, 0.24);
    const hostBoulder = markNamedPart(makeMesh('obsidian_host_boulder', hostGeo, matBasalt));
    hostBoulder.position.set(0, L.hostLiftY, 0);
    baseGroup.add(hostBoulder);

    const shelfSpecs = [
        { name: 'basalt_shelf_l', pos: [-0.58 * S, 0.22 * S, 0.22 * S], r: 0.32 * S, sc: [1.18, 0.72, 1.04], rot: [0.05, 0.4, -0.06], sd: 11 },
        { name: 'basalt_shelf_r', pos: [0.60 * S, 0.24 * S, 0.18 * S], r: 0.34 * S, sc: [1.12, 0.78, 1.08], rot: [-0.04, -0.5, 0.07], sd: 17 },
        { name: 'basalt_shelf_back', pos: [-0.14 * S, 0.28 * S, -0.56 * S], r: 0.36 * S, sc: [1.26, 0.84, 0.96], rot: [-0.08, 0.25, 0.04], sd: 23 },
        { name: 'basalt_shelf_front', pos: [0.18 * S, 0.18 * S, 0.58 * S], r: 0.28 * S, sc: [1.22, 0.64, 0.92], rot: [0.06, -0.2, -0.04], sd: 29 },
        { name: 'basalt_vent_back', pos: [0.42 * S, 0.32 * S, -0.44 * S], r: 0.26 * S, sc: [0.95, 1.15, 0.92], rot: [-0.10, 0.8, 0.08], sd: 37 }
    ];
    for (const sh of shelfSpecs) {
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(sh.r, {
            wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.2,
            scaleX: sh.sc[0], scaleY: sh.sc[1], scaleZ: sh.sc[2], seed: sh.sd
        })), 0.14, 0.25);
        const sMesh = makeMesh(sh.name, sGeo, matBasalt);
        sMesh.position.set(sh.pos[0], sh.pos[1], sh.pos[2]);
        sMesh.rotation.set(sh.rot[0], sh.rot[1], sh.rot[2]);
        baseGroup.add(sMesh);
    }

    const spireGroup = makeGroup('obsidian_spire_group');
    animGroup.add(spireGroup);

    const heroSpire = markNamedPart(makeMesh(
        'obsidian_spire_hero',
        buildCrystalGeo(L.rHeroSpire * 1.12, L.rHeroSpire, L.heroSpireH, 6, [1.06, 0.92]),
        matObsidian
    ));
    heroSpire.position.set(-0.04 * S, L.heroBaseY, -0.02 * S);
    heroSpire.rotation.set(0.11, 0.24, -0.08);
    spireGroup.add(heroSpire);

    const coreSpireSpecs = [
        { name: 'obsidian_spire_flank_l', pos: [-0.30 * S, 0.34 * S, 0.14 * S], rot: [0.22, 0.65, 0.34], rB: 0.18 * S, rM: 0.16 * S, h: 0.84 * spireHeight * S, sides: 6, mat: matObsidian },
        { name: 'obsidian_spire_flank_r', pos: [0.28 * S, 0.36 * S, 0.16 * S], rot: [0.26, -0.42, -0.30], rB: 0.19 * S, rM: 0.17 * S, h: 0.90 * spireHeight * S, sides: 6, mat: matObsidianEdge },
        { name: 'obsidian_spire_back', pos: [0.06 * S, 0.38 * S, -0.28 * S], rot: [-0.28, 1.15, -0.14], rB: 0.19 * S, rM: 0.16 * S, h: 0.86 * spireHeight * S, sides: 5, mat: matObsidian },
        { name: 'obsidian_shard_s1', pos: [0.08 * S, 0.26 * S, 0.40 * S], rot: [0.46, 0.15, -0.10], rB: 0.12 * S, rM: 0.10 * S, h: 0.50 * spireHeight * S, sides: 5, mat: matObsidianEdge },
        { name: 'obsidian_shard_s2', pos: [-0.36 * S, 0.26 * S, -0.24 * S], rot: [-0.34, -0.85, 0.38], rB: 0.13 * S, rM: 0.11 * S, h: 0.54 * spireHeight * S, sides: 5, mat: matObsidian }
    ];
    for (const sp of coreSpireSpecs) {
        const m = markNamedPart(makeMesh(sp.name, buildCrystalGeo(sp.rB, sp.rM, sp.h, sp.sides), sp.mat));
        m.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        m.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        spireGroup.add(m);
    }

    if (crystalDensity >= 2) {
        const medShards = [
            { name: 'obsidian_shard_m1', pos: [0.46 * S, 0.24 * S, -0.06 * S], rot: [0.08, -1.1, -0.52], rB: 0.13 * S, rM: 0.11 * S, h: 0.62 * spireHeight * S, sides: 6, mat: matObsidian },
            { name: 'obsidian_shard_m2', pos: [-0.18 * S, 0.30 * S, 0.36 * S], rot: [0.42, 0.52, 0.24], rB: 0.12 * S, rM: 0.10 * S, h: 0.56 * spireHeight * S, sides: 5, mat: matObsidian },
            { name: 'obsidian_shard_m3', pos: [-0.46 * S, 0.22 * S, 0.02 * S], rot: [0.12, 0.9, 0.56], rB: 0.12 * S, rM: 0.10 * S, h: 0.52 * spireHeight * S, sides: 6, mat: matObsidianEdge }
        ];
        for (const sp of medShards) {
            const m = makeMesh(sp.name, buildCrystalGeo(sp.rB, sp.rM, sp.h, sp.sides), sp.mat);
            m.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
            m.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
            spireGroup.add(m);
        }
    }

    if (crystalDensity >= 3) {
        const richShards = [
            { name: 'obsidian_shard_x1', pos: [0.34 * S, 0.22 * S, 0.42 * S], rot: [0.54, -0.35, -0.36], rB: 0.11 * S, rM: 0.09 * S, h: 0.48 * spireHeight * S, sides: 5, mat: matObsidian },
            { name: 'obsidian_shard_x2', pos: [-0.42 * S, 0.20 * S, 0.34 * S], rot: [0.48, 0.72, 0.44], rB: 0.10 * S, rM: 0.085 * S, h: 0.46 * spireHeight * S, sides: 5, mat: matObsidianEdge },
            { name: 'obsidian_shard_x3', pos: [0.36 * S, 0.28 * S, -0.36 * S], rot: [-0.44, 0.48, -0.42], rB: 0.12 * S, rM: 0.10 * S, h: 0.58 * spireHeight * S, sides: 6, mat: matObsidian },
            { name: 'obsidian_shard_x4', pos: [-0.12 * S, 0.24 * S, -0.54 * S], rot: [-0.56, -0.22, 0.16], rB: 0.11 * S, rM: 0.09 * S, h: 0.50 * spireHeight * S, sides: 5, mat: matObsidianEdge }
        ];
        for (const sp of richShards) {
            const m = makeMesh(sp.name, buildCrystalGeo(sp.rB, sp.rM, sp.h, sp.sides), sp.mat);
            m.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
            m.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
            spireGroup.add(m);
        }
    }

    const rubbleSpecs = [
        { name: 'obsidian_chunk_base_1', pos: [0.50 * S, L.plinthH + 0.04 * S, 0.52 * S], rot: [0.2, 0.8 + rand() * 0.3, -0.15], r: 0.09 * S },
        { name: 'obsidian_chunk_base_2', pos: [-0.36 * S, L.plinthH + 0.04 * S, -0.58 * S], rot: [-0.15, -0.6 + rand() * 0.3, 0.25], r: 0.085 * S }
    ];
    for (const rb of rubbleSpecs) {
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rb.r, {
            wSeg: 6, hSeg: 5, amp: 0.18, scaleX: 1.3, scaleY: 0.75, scaleZ: 0.95, seed: 71
        })), 0.22);
        const rm = makeMesh(rb.name, rGeo, matObsidianEdge);
        rm.position.set(rb.pos[0], rb.pos[1], rb.pos[2]);
        rm.rotation.set(rb.rot[0], rb.rot[1], rb.rot[2]);
        baseGroup.add(rm);
    }

    const plaqueStone = markNamedPart(makeMesh(
        'survey_plaque_stone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.26 * S, 0.14 * S, 0.025 * S, 2, 2.45), 0.12),
        matBasalt
    ));
    plaqueStone.position.set(-0.52 * S, L.plinthH + 0.12 * S, 0.56 * S);
    baseGroup.add(plaqueStone);

    mountSurfaceDecal('obsidian_survey_decal', plaqueStone, matSurveyDecal, [0.22 * S, 0.19 * S], {
        face: '+z',
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    if (hasMagmaVeinAndPick) {
        const veinSpecs = [
            {
                name: 'magma_vein_front',
                pts: [
                    [-0.14 * S, 0.52 * S, 0.24 * S],
                    [-0.02 * S, 0.42 * S, 0.46 * S],
                    [0.14 * S, 0.28 * S, 0.56 * S],
                    [0.26 * S, 0.19 * S, 0.60 * S]
                ],
                radii: [0.030 * S, 0.026 * S, 0.020 * S, 0.012 * S]
            },
            {
                name: 'magma_vein_side',
                pts: [
                    [0.24 * S, 0.48 * S, 0.04 * S],
                    [0.44 * S, 0.36 * S, 0.12 * S],
                    [0.58 * S, 0.24 * S, 0.24 * S]
                ],
                radii: [0.028 * S, 0.022 * S, 0.014 * S]
            },
            {
                name: 'magma_vein_back',
                pts: [
                    [0.02 * S, 0.50 * S, -0.26 * S],
                    [-0.10 * S, 0.38 * S, -0.48 * S],
                    [-0.18 * S, 0.24 * S, -0.60 * S]
                ],
                radii: [0.028 * S, 0.024 * S, 0.014 * S]
            }
        ];
        for (const v of veinSpecs) {
            const vGeo = makeTaperedTube(v.pts, v.radii, 10, 5, { profile: 'd_trim', aspect: 0.65 });
            const vm = markNamedPart(makeMesh(v.name, vGeo, matMagma, false));
            animGroup.add(vm);
        }

        const emberGeo = buildCrystalGeo(0.075 * S, 0.065 * S, 0.28 * S, 5);
        const ember1 = makeMesh('obsidian_core_ember_1', emberGeo, matMagma, false);
        ember1.position.set(0.14 * S, 0.44 * S, 0.22 * S);
        ember1.rotation.set(0.32, 0.2, -0.22);
        const ember2 = makeMesh('obsidian_core_ember_2', emberGeo, matMagma, false);
        ember2.position.set(-0.20 * S, 0.44 * S, -0.14 * S);
        ember2.rotation.set(-0.28, -0.4, 0.26);
        animGroup.add(ember1, ember2);

        const pickGroup = makeGroup('lodged_mining_wedge_group');
        pickGroup.position.set(0.56 * S, 0.44 * S, 0.26 * S);
        pickGroup.rotation.set(0.28, 0.45, -0.62);
        animGroup.add(pickGroup);

        const wedgeBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.022 * S, -0.16 * S],
            [0.022 * S, -0.16 * S],
            [0.065 * S, 0.14 * S],
            [-0.065 * S, 0.14 * S]
        ], 0.048 * S, 0.008 * S, { cornerRadius: 0.008 * S }), 0.18);
        const wedgeBlade = markNamedPart(makeMesh('mining_wedge_blade', wedgeBladeGeo, matIron));
        pickGroup.add(wedgeBlade);

        const wedgeCollar = makeMesh(
            'mining_wedge_collar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.07 * S, 0.08 * S, 0.014 * S, 2, 2.5), 0.16),
            matBrass
        );
        wedgeCollar.position.set(0, 0.15 * S, 0);
        pickGroup.add(wedgeCollar);

        const handleGeo = makeLatheProfile([
            [0, 0],
            [0.030 * S, 0.01 * S],
            [0.026 * S, 0.18 * S],
            [0.036 * S, 0.26 * S],
            [0.028 * S, 0.29 * S],
            [0, 0.30 * S]
        ], 10);
        const wedgeHandle = markNamedPart(makeMesh('mining_wedge_handle', handleGeo, matWood));
        wedgeHandle.position.set(0, 0.17 * S, 0);
        pickGroup.add(wedgeHandle);
    }

    addSocket('front_entry', animGroup, [0, 0, L.rBase + 0.12 * S], [0, 0, 0], {
        accepts: ['tool', 'vfx_impact']
    });
    addSocket('roof_mount', animGroup, [-0.04 * S, L.heroTopY, -0.02 * S], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider(baseGroup, { name: 'col_obsidian_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(spireGroup, { name: 'col_obsidian_spires', type: 'capsule', parentNode: animGroup, layer: 'prop' });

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