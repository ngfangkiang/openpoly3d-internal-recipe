// Asset: ore_crystal_field | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi diorama mineral outcrop with faceted crystal spires, metallic ore veins, and optional prospector rig.
export const meta = {
    id: 'ore_crystal_field',
    name: 'Ore Crystal Field',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['resource_node', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['crystal', 'ore', 'mineral', 'rock', 'outcrop', 'mining', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_quartz', options: ['azure_quartz', 'amethyst_geode', 'amber_pyrite', 'emerald_tiberium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.85, max: 1.65, step: 0.1 },
        clusterDensity: { type: 'select', group: 'structure', default: 'rich', options: ['sparse', 'rich', 'abundant'] },
        hasMiningRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Azure Quartz Field', values: { colorway: 'azure_quartz', accentColor: '', crystalHeight: 1.25, clusterDensity: 'rich', hasMiningRig: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Pyrite Outcrop', values: { colorway: 'amber_pyrite', accentColor: '', crystalHeight: 0.85, clusterDensity: 'sparse', hasMiningRig: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Amethyst Vein', values: { colorway: 'amethyst_geode', accentColor: '', crystalHeight: 1.65, clusterDensity: 'abundant', hasMiningRig: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Glowing Tiberium Node', values: { colorway: 'emerald_tiberium', accentColor: '#00E5FF', crystalHeight: 1.35, clusterDensity: 'rich', hasMiningRig: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wild Geode Cluster', values: { colorway: 'amethyst_geode', accentColor: '#FF3B6B', crystalHeight: 1.45, clusterDensity: 'abundant', hasMiningRig: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mining_ore_cart', 'crystal_refinery_beacon', 'prospector_camp_tent', 'boulder_ore_deposit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, packObjectsInBounds,
        mountPivotAtLocal, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_quartz', 'amethyst_geode', 'amber_pyrite', 'emerald_tiberium'], 'azure_quartz');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalHeight = clamp(options.crystalHeight, 0.85, 1.65, 1.25);
    const clusterDensity = pick(options.clusterDensity, ['sparse', 'rich', 'abundant'], 'rich');
    const hasMiningRig = options.hasMiningRig !== undefined ? Boolean(options.hasMiningRig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, crystalHeight, clusterDensity, hasMiningRig, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        azure_quartz: {
            crystal: '#2FA4E7', crystalDeep: '#1E6BB8', glow: '#00E5FF',
            slate: '#586270', plinth: '#6B6258', ore: '#D4A24C', moss: '#4E9A47'
        },
        amethyst_geode: {
            crystal: '#9B4DCA', crystalDeep: '#622790', glow: '#FF3B6B',
            slate: '#555264', plinth: '#5C5560', ore: '#C8B4D8', moss: '#5E8A58'
        },
        amber_pyrite: {
            crystal: '#E69B2E', crystalDeep: '#B36319', glow: '#FF9E2C',
            slate: '#5C5852', plinth: '#7A634A', ore: '#DFB654', moss: '#6E8F3E'
        },
        emerald_tiberium: {
            crystal: '#2EBD6E', crystalDeep: '#1A7A4A', glow: '#39FF88',
            slate: '#4B5754', plinth: '#535A52', ore: '#9EB8B0', moss: '#3B8C5A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.azure_quartz;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 2.95 * S,
        plinthH: 0.24 * S,
        plinthD: 2.45 * S,
        terraceW: 2.28 * S,
        terraceH: 0.16 * S,
        terraceD: 1.88 * S,
        heroH: crystalHeight * S,
        rHeroCrystal: 0.22 * S,
        crateW: 0.56 * S,
        crateH: 0.36 * S,
        crateD: 0.42 * S,
        lanternPostH: 1.12 * S
    });

    const matPlinth = makeMat('mat_plinth_earth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSlate = makeMat('mat_rock_slate', 'stone_mineral', {
        color: pal.slate, roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCrystal = makeMat('mat_crystal_main', 'primary_surface', {
        color: pal.crystal, roughness: 0.12, metalness: 0.18, clearcoat: 0.85, clearcoatRoughness: 0.08,
        emissive: pal.crystalDeep, emissiveIntensity: nightMode ? 0.26 : 0.06,
        dayEmissive: pal.crystalDeep, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.crystalDeep, nightEmissiveIntensity: 0.26
    });
    const matCrystalVein = makeMat('mat_crystal_vein', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matOre = makeMat('mat_ore_metal', 'metal_hardware', {
        color: pal.ore, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_mining_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matWood = makeMat('mat_mining_wood', 'wood_natural', {
        color: '#8C5C34', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matMoss = makeMat('mat_moss_tuft', 'secondary_trim', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.6 : 0.24,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.6
    });

    registerMaterialEffect(matCrystalVein, { pulseHz: 0.65, pulseAmpRange: [0.75, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_quartz;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plinth_earth) matByName.mat_plinth_earth.color.set(p.plinth);
        if (matByName.mat_rock_slate) matByName.mat_rock_slate.color.set(p.slate);
        if (matByName.mat_ore_metal) matByName.mat_ore_metal.color.set(p.ore);
        if (matByName.mat_moss_tuft) matByName.mat_moss_tuft.color.set(p.moss);
        if (matByName.mat_crystal_main) {
            matByName.mat_crystal_main.color.set(p.crystal);
            setDayEmissive(matByName.mat_crystal_main, p.crystalDeep, 0.06);
            setNightEmissive(matByName.mat_crystal_main, p.crystalDeep, 0.26);
        }
        if (matByName.mat_crystal_vein) {
            matByName.mat_crystal_vein.color.set(g);
            setDayEmissive(matByName.mat_crystal_vein, g, 0.32);
            setNightEmissive(matByName.mat_crystal_vein, g, 1.55);
        }
    });

    const buildCrystalSpireGeo = (rBase, hTotal, sides = 6) => {
        const rMid = rBase * 1.12;
        const rShoulder = rBase * 0.88;
        const profile = [
            [0, 0],
            [rBase, 0.01 * hTotal],
            [rMid, 0.24 * hTotal],
            [rShoulder, 0.72 * hTotal],
            [0, hTotal]
        ];
        const raw = makeLatheProfile(profile, sides, null, 0);
        const faceted = makeFaceted(raw);
        return bakeConvexEdgeHighlight(faceted, 0.22);
    };

    const plinth = markNamedPart(makeMesh(
        'field_earth_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.35, 0.92),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const terraceY = L.plinthH - 0.02 * S;
    const terrace = markNamedPart(makeMesh(
        'field_rock_terrace',
        makeRoundedBox(L.terraceW, L.terraceH, L.terraceD, 0.07 * S, 2, 2.4, 0.90),
        matSlate
    ));
    terrace.position.set(-0.08 * S, terraceY + L.terraceH * 0.5, -0.06 * S);
    animGroup.add(terrace);

    const deckTopY = terraceY + L.terraceH;

    const mainCraterGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [-0.36 * S, 0.16 * S, -0.18 * S], r: 0.44 * S },
        { op: 'add', pos: [0.32 * S, 0.14 * S, -0.24 * S], r: 0.38 * S },
        { op: 'add', pos: [-0.14 * S, 0.12 * S, 0.28 * S], r: 0.36 * S },
        { op: 'add', pos: [0.22 * S, 0.10 * S, 0.20 * S], r: 0.30 * S },
        { op: 'sub', pos: [-0.04 * S, 0.34 * S, -0.02 * S], r: 0.26 * S }
    ], { resolution: 15, blend: 0.14, noiseAmp: 0.028 * S, noiseFreq: 2.4, seed: 11 })), 0.14);
    const mainBoulder = markNamedPart(makeMesh('bedrock_central_crater', mainCraterGeo, matSlate));
    mainBoulder.position.set(-0.08 * S, deckTopY + 0.02 * S, -0.06 * S);
    animGroup.add(mainBoulder);

    const rearOutcropGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.20 * S, 0], r: 0.38 * S },
        { op: 'add', pos: [0.28 * S, 0.12 * S, -0.08 * S], r: 0.28 * S },
        { op: 'add', pos: [-0.22 * S, 0.14 * S, 0.12 * S], r: 0.26 * S }
    ], { resolution: 14, blend: 0.12, noiseAmp: 0.026 * S, noiseFreq: 2.6, seed: 29 })), 0.14);
    const rearBoulder = markNamedPart(makeMesh('bedrock_rear_ridge', rearOutcropGeo, matSlate));
    rearBoulder.position.set(-0.68 * S, deckTopY - 0.02 * S, -0.44 * S);
    rearBoulder.rotation.y = 0.42;
    animGroup.add(rearBoulder);

    const sideBoulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.32 * S, {
        wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: 47
    })), 0.12);
    const sideBoulder = markNamedPart(makeMesh('bedrock_side_shelf', sideBoulderGeo, matSlate));
    sideBoulder.position.set(0.76 * S, L.plinthH + 0.14 * S, -0.34 * S);
    sideBoulder.rotation.set(0.06, -0.52, -0.08);
    animGroup.add(sideBoulder);

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [-0.10 * S, deckTopY + 0.08 * S, -0.06 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });

    const heroSpire = markNamedPart(makeMesh(
        'crystal_hero_spire',
        buildCrystalSpireGeo(L.rHeroCrystal, L.heroH, 6),
        matCrystal
    ));
    heroSpire.position.set(0, -0.04 * S, 0);
    heroSpire.rotation.set(0.11, 0.24, -0.09);
    corePivot.add(heroSpire);

    const coreVeinSpire = markNamedPart(makeMesh(
        'crystal_core_vein_heart',
        buildCrystalSpireGeo(L.rHeroCrystal * 0.46, L.heroH * 0.62, 5),
        matCrystalVein
    ));
    coreVeinSpire.position.set(0.16 * S, -0.02 * S, 0.14 * S);
    coreVeinSpire.rotation.set(0.30, 0.65, -0.26);
    corePivot.add(coreVeinSpire);

    const companionSpecs = [
        { name: 'crystal_mid_fl', pos: [-0.24 * S, -0.03 * S, 0.18 * S], rot: [0.34, 0.4, 0.36], r: 0.15 * S, h: L.heroH * 0.72, sides: 6 },
        { name: 'crystal_mid_br', pos: [0.26 * S, -0.03 * S, -0.18 * S], rot: [-0.32, -0.5, -0.34], r: 0.16 * S, h: L.heroH * 0.78, sides: 6 },
        { name: 'crystal_mid_bl', pos: [-0.26 * S, -0.02 * S, -0.20 * S], rot: [-0.28, 0.9, 0.30], r: 0.14 * S, h: L.heroH * 0.66, sides: 5 },
        { name: 'crystal_bud_f', pos: [-0.04 * S, -0.02 * S, 0.30 * S], rot: [0.46, 0.1, 0.08], r: 0.10 * S, h: L.heroH * 0.42, sides: 5 },
        { name: 'crystal_bud_r', pos: [0.34 * S, -0.04 * S, 0.04 * S], rot: [0.12, -0.3, -0.48], r: 0.10 * S, h: L.heroH * 0.40, sides: 6 }
    ];
    for (const sp of companionSpecs) {
        const m = makeMesh(sp.name, buildCrystalSpireGeo(sp.r, sp.h, sp.sides), matCrystal);
        m.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        m.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        corePivot.add(m);
    }

    const satClusters = [
        {
            tag: 'sat_front_left',
            base: [-0.74 * S, L.plinthH + 0.04 * S, 0.48 * S],
            spires: [
                { dx: 0, dz: 0, r: 0.13 * S, h: L.heroH * 0.56, rx: 0.24, rz: 0.28, glow: false },
                { dx: 0.15 * S, dz: 0.08 * S, r: 0.09 * S, h: L.heroH * 0.36, rx: 0.36, rz: -0.18, glow: true },
                { dx: -0.12 * S, dz: -0.09 * S, r: 0.09 * S, h: L.heroH * 0.38, rx: -0.22, rz: 0.38, glow: false }
            ]
        },
        {
            tag: 'sat_rear_left',
            base: [-0.72 * S, deckTopY + 0.14 * S, -0.44 * S],
            spires: [
                { dx: 0, dz: 0, r: 0.14 * S, h: L.heroH * 0.62, rx: -0.26, rz: 0.24, glow: false },
                { dx: 0.14 * S, dz: -0.10 * S, r: 0.085 * S, h: L.heroH * 0.38, rx: -0.38, rz: -0.20, glow: true },
                { dx: -0.10 * S, dz: 0.12 * S, r: 0.095 * S, h: L.heroH * 0.42, rx: 0.20, rz: 0.40, glow: false }
            ]
        },
        {
            tag: 'sat_rear_right',
            base: [0.74 * S, L.plinthH + 0.16 * S, -0.34 * S],
            spires: [
                { dx: 0, dz: 0, r: 0.13 * S, h: L.heroH * 0.58, rx: -0.22, rz: -0.28, glow: false },
                { dx: -0.13 * S, dz: 0.10 * S, r: 0.085 * S, h: L.heroH * 0.36, rx: 0.30, rz: -0.14, glow: true },
                { dx: 0.12 * S, dz: -0.08 * S, r: 0.08 * S, h: L.heroH * 0.34, rx: -0.36, rz: -0.42, glow: false }
            ]
        }
    ];
    const satCount = clusterDensity === 'sparse' ? 1 : clusterDensity === 'rich' ? 2 : 3;
    for (let ci = 0; ci < satCount; ci++) {
        const cl = satClusters[ci];
        cl.spires.forEach((sp, si) => {
            const m = makeMesh(
                `crystal_${cl.tag}_${si + 1}`,
                buildCrystalSpireGeo(sp.r, sp.h, si % 2 === 0 ? 6 : 5),
                sp.glow ? matCrystalVein : matCrystal
            );
            m.position.set(cl.base[0] + sp.dx, cl.base[1], cl.base[2] + sp.dz);
            m.rotation.set(sp.rx, (ci * 1.1 + si * 0.8), sp.rz);
            animGroup.add(m);
        });
    }

    const veinArc1 = makeMesh(
        'ore_vein_ribbon_1',
        makeTaperedTube([
            [-0.48 * S, deckTopY + 0.04 * S, 0.24 * S],
            [-0.22 * S, deckTopY + 0.22 * S, 0.18 * S],
            [0.06 * S, deckTopY + 0.16 * S, 0.28 * S]
        ], [0.055 * S, 0.075 * S, 0.042 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }),
        matOre
    );
    const veinArc2 = makeMesh(
        'ore_vein_ribbon_2',
        makeTaperedTube([
            [-0.64 * S, deckTopY + 0.08 * S, -0.26 * S],
            [-0.44 * S, deckTopY + 0.24 * S, -0.36 * S],
            [-0.18 * S, deckTopY + 0.18 * S, -0.44 * S]
        ], [0.048 * S, 0.068 * S, 0.040 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }),
        matOre
    );
    animGroup.add(veinArc1, veinArc2);

    const nuggetGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11 * S, {
        wSeg: 7, hSeg: 6, amp: 0.18, scaleX: 1.2, scaleY: 0.85, scaleZ: 1.0, seed: 73
    })), 0.16);
    const nuggetCoords = [
        [-0.42 * S, deckTopY + 0.16 * S, 0.10 * S],
        [0.24 * S, deckTopY + 0.14 * S, -0.32 * S],
        [-0.58 * S, deckTopY + 0.22 * S, -0.52 * S],
        [0.64 * S, L.plinthH + 0.22 * S, -0.24 * S]
    ];
    if (clusterDensity === 'abundant') {
        nuggetCoords.push([-0.86 * S, L.plinthH + 0.09 * S, 0.26 * S], [0.16 * S, deckTopY + 0.08 * S, 0.56 * S]);
    }
    nuggetCoords.forEach((pt, ni) => {
        const nug = makeMesh(`ore_nugget_${ni + 1}`, nuggetGeo, matOre);
        nug.position.set(pt[0], pt[1], pt[2]);
        nug.rotation.set(rand() * 0.6, rand() * Math.PI, rand() * 0.5);
        animGroup.add(nug);
    });
    nuggetGeo.dispose();

    const mossGeo = makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.45, scaleZ: 1.15, seed: 91 });
    for (const [mi, mx, my, mz] of [
        [1, -0.96 * S, L.plinthH + 0.03 * S, -0.14 * S],
        [2, -0.36 * S, L.plinthH + 0.03 * S, 0.86 * S],
        [3, 0.34 * S, L.plinthH + 0.03 * S, -0.82 * S]
    ]) {
        const moss = makeMesh(`moss_patch_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, my, mz);
        moss.rotation.y = mi * 1.3;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    const scatterItems = [
        { id: 'pebble_1', radius: 0.11 * S },
        { id: 'pebble_2', radius: 0.09 * S },
        { id: 'pebble_3', radius: 0.10 * S },
        { id: 'chip_1', radius: 0.08 * S },
        { id: 'chip_2', radius: 0.08 * S }
    ];
    const packed = packObjectsInBounds(scatterItems, L.plinthW - 0.55 * S, L.plinthD - 0.55 * S, 0.14 * S);
    const pebbleGeo = makeFaceted(makeSmoothBlob(0.08 * S, { wSeg: 6, hSeg: 5, amp: 0.15, scaleX: 1.3, scaleY: 0.62, scaleZ: 1.05, seed: 33 }));
    const chipGeo = buildCrystalSpireGeo(0.055 * S, 0.16 * S, 5);
    packed.forEach((item, idx) => {
        if (Math.hypot(item.x + 0.08 * S, item.z + 0.06 * S) < 0.72 * S) return;
        if (hasMiningRig && item.x > 0.35 * S && item.z > 0.15 * S) return;
        const isChip = item.id.startsWith('chip_');
        const m = makeMesh(`scatter_${item.id}`, isChip ? chipGeo : pebbleGeo, isChip ? matCrystal : matSlate);
        m.position.set(item.x, L.plinthH + (isChip ? 0.01 * S : 0.025 * S), item.z);
        m.rotation.set(isChip ? 0.45 : 0.08, idx * 1.15, isChip ? -0.35 : 0.06);
        animGroup.add(m);
    });
    pebbleGeo.dispose();
    chipGeo.dispose();

    let miningRigNodes = [];
    if (hasMiningRig) {
        const crateX = 0.76 * S;
        const crateZ = 0.54 * S;
        const crate = markNamedPart(makeMesh(
            'prospector_ore_crate',
            makeRecessedPanel(L.crateW, L.crateH, L.crateD, 0.05 * S, 0.22 * S, 0.016 * S, { face: '+y' }),
            matWood
        ));
        crate.position.set(crateX, L.plinthH + L.crateH * 0.5 - 0.015 * S, crateZ);
        crate.rotation.y = -0.34;
        animGroup.add(crate);

        const crateBand = makeMesh(
            'prospector_crate_band',
            makeRoundedBox(L.crateW + 0.028 * S, 0.06 * S, L.crateD + 0.028 * S, 0.012 * S, 1, 2.5),
            matIron
        );
        crateBand.position.set(crateX, L.plinthH + L.crateH * 0.52, crateZ);
        crateBand.rotation.y = -0.34;
        animGroup.add(crateBand);

        const sampleGeo = buildCrystalSpireGeo(0.068 * S, 0.22 * S, 5);
        for (const [si, dx, dz, rx, rz] of [
            [1, -0.09 * S, -0.02 * S, 0.28, 0.22],
            [2, 0.08 * S, 0.03 * S, -0.24, -0.30],
            [3, 0.0, -0.06 * S, 0.18, -0.12]
        ]) {
            const sample = makeMesh(`crate_crystal_sample_${si}`, sampleGeo, si === 2 ? matCrystalVein : matCrystal);
            sample.position.set(crateX + dx, L.plinthH + L.crateH * 0.54, crateZ + dz);
            sample.rotation.set(rx, si * 0.9, rz);
            animGroup.add(sample);
            miningRigNodes.push(sample);
        }
        sampleGeo.dispose();

        const postX = 0.96 * S;
        const postZ = 0.10 * S;
        const postBaseY = L.plinthH - 0.02 * S;
        const post = markNamedPart(makeMesh(
            'survey_lantern_post',
            makeRoundedBox(0.09 * S, L.lanternPostH, 0.09 * S, 0.02 * S, 2, 2.5),
            matWood
        ));
        post.position.set(postX, postBaseY + L.lanternPostH * 0.5, postZ);
        animGroup.add(post);

        const armTipX = postX - 0.30 * S;
        const armY = postBaseY + L.lanternPostH - 0.08 * S;
        makeStrutBetween('lantern_crossarm', [postX + 0.04 * S, armY, postZ], [armTipX, armY, postZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_brace', [postX, armY - 0.24 * S, postZ], [armTipX + 0.08 * S, armY, postZ], 0.020 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanternY = armY - 0.16 * S;
        const lanternCore = makeMesh(
            'survey_lantern_core',
            makeLatheProfile([[0, 0], [0.075 * S, 0.02 * S], [0.085 * S, 0.13 * S], [0.055 * S, 0.16 * S], [0, 0.16 * S]], 8),
            matLanternGlow,
            false
        );
        lanternCore.position.set(armTipX + 0.03 * S, lanternY - 0.09 * S, postZ);
        const lanternCap = makeMesh(
            'survey_lantern_cap',
            makeLatheProfile([[0, 0], [0.115 * S, 0.0], [0.095 * S, 0.04 * S], [0.03 * S, 0.085 * S], [0, 0.095 * S]], 8),
            matIron
        );
        lanternCap.position.set(armTipX + 0.03 * S, lanternY + 0.06 * S, postZ);
        makeStrutBetween('lantern_chain', [armTipX + 0.03 * S, armY, postZ], [armTipX + 0.03 * S, lanternY + 0.14 * S, postZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        animGroup.add(lanternCore, lanternCap);

        const plaqueBoard = markNamedPart(makeMesh(
            'survey_yield_plaque',
            makeRoundedBox(0.30 * S, 0.22 * S, 0.04 * S, 0.01 * S, 1, 2.5),
            matIron
        ));
        plaqueBoard.position.set(postX, postBaseY + 0.56 * S, postZ + 0.06 * S);
        animGroup.add(plaqueBoard);

        const plaqueDecalMat = makeCanvasDecal('mat_survey_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#262B33';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E6B84C';
            ctx2d.lineWidth = 18;
            ctx2d.strokeRect(22, 22, w - 44, h - 44);
            ctx2d.fillStyle = pal.crystal;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, 76);
            ctx2d.lineTo(w * 0.68, 210);
            ctx2d.lineTo(w * 0.5, 310);
            ctx2d.lineTo(w * 0.32, 210);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 64px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('ORE-09', w * 0.5, 424, w - 80);
        }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20, transparent: false });
        mountSurfaceDecal('survey_plaque_face', plaqueBoard, plaqueDecalMat, [0.24 * S, 0.17 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
        });

        const pickBase = [0.60 * S, L.plinthH + 0.24 * S, -0.22 * S];
        const pickTop = [0.46 * S, L.plinthH + 0.72 * S, -0.02 * S];
        makeStrutBetween('mining_pickaxe_handle', pickBase, pickTop, 0.024 * S, matWood, { parent: animGroup, embed: 0.03 * S });
        const pickHeadPts = [
            [-0.24 * S, -0.05 * S], [-0.08 * S, 0.04 * S], [0.08 * S, 0.04 * S],
            [0.24 * S, -0.04 * S], [0.16 * S, -0.07 * S], [0.0, -0.01 * S], [-0.16 * S, -0.08 * S]
        ];
        const pickHead = makeMesh(
            'mining_pickaxe_head',
            bakeConvexEdgeHighlight(makeBeveledExtrude(pickHeadPts, 0.055 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.01 * S }), 0.18),
            matIron
        );
        pickHead.position.set(pickBase[0] + 0.04 * S, pickBase[1] + 0.08 * S, pickBase[2] + 0.03 * S);
        pickHead.rotation.set(0.35, 0.42, 0.58);
        animGroup.add(pickHead);

        miningRigNodes.push(crate, crateBand, post, lanternCore, lanternCap, plaqueBoard, pickHead);
    }

    addSocket('tile_center', animGroup, [-0.10 * S, deckTopY + L.heroH + 0.08 * S, -0.06 * S], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.06 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'tool']
    });

    addAutoCollider([plinth, terrace, mainBoulder, rearBoulder, sideBoulder], {
        name: 'col_ore_field_base', type: 'box', parentNode: animGroup, layer: 'terrain'
    });
    addAutoCollider(corePivot, {
        name: 'col_crystal_spires', type: 'box', parentNode: corePivot, layer: 'terrain'
    });
    if (hasMiningRig && miningRigNodes.length > 0) {
        addAutoCollider(miningRigNodes, {
            name: 'col_mining_rig', type: 'box', parentNode: animGroup, layer: 'prop'
        });
    }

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