// Asset: mithril_ore_vein | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted chiseled basalt outcrop with embedded metallic mithril seams, faceted crystal spires, and optional mining gear.
// Supports 3 colorways, 3 ore richness tiers, toggleable mining gear, and localized arcane night glow.

export const meta = {
    id: 'mithril_ore_vein',
    name: 'Mithril Ore Vein',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['mineable_resource', 'night_glow', 'equippable_sockets'],
    sceneTags: ['mithril', 'ore', 'vein', 'mineral', 'crystal', 'rock', 'mining', 'fantasy', 'resource', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silver_azure', options: ['silver_azure', 'starlight_violet', 'frost_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        veinHeight: { type: 'number', group: 'proportion', default: 1.65, min: 1.2, max: 2.1, step: 0.15 },
        oreRichness: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasMiningGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Silver Azure Vein', values: { colorway: 'silver_azure', accentColor: '', veinHeight: 1.65, oreRichness: 2, hasMiningGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Depleted Outcrop', values: { colorway: 'silver_azure', accentColor: '', veinHeight: 1.2, oreRichness: 1, hasMiningGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Motherlode', values: { colorway: 'starlight_violet', accentColor: '', veinHeight: 2.1, oreRichness: 3, hasMiningGear: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Arcane Night Glow', values: { colorway: 'silver_azure', accentColor: '#00E5FF', veinHeight: 1.65, oreRichness: 3, hasMiningGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Untouched Frost Jade', values: { colorway: 'frost_jade', accentColor: '#40F0D0', veinHeight: 1.8, oreRichness: 2, hasMiningGear: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dwarven_mining_cart', 'iron_ore_boulder', 'arcane_crystal_cluster', 'wooden_mine_support_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeImplicitBlob,
        makeSmoothBlob, makeTaperedTube, makeBeveledExtrude, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silver_azure', 'starlight_violet', 'frost_jade'], 'silver_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const veinHeight = clamp(options.veinHeight, 1.2, 2.1, 1.65);
    const oreRichness = clampInt(options.oreRichness, 1, 3, 2);
    const hasMiningGear = options.hasMiningGear !== undefined ? Boolean(options.hasMiningGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, veinHeight, oreRichness, hasMiningGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        silver_azure: {
            rock: '#4E5663', rockDark: '#3A404B', plinth: '#5C6470',
            mithril: '#C8DCF0', crystal: '#6EC8F5', moss: '#477D56', glow: '#00E5FF'
        },
        starlight_violet: {
            rock: '#4A465C', rockDark: '#353145', plinth: '#59546B',
            mithril: '#D2D4F2', crystal: '#A682F5', moss: '#4A6E6B', glow: '#B86BFF'
        },
        frost_jade: {
            rock: '#46575C', rockDark: '#324045', plinth: '#55676C',
            mithril: '#C8EDE8', crystal: '#58DEC6', moss: '#4C8B5C', glow: '#40F0D0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.silver_azure;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        veinH: veinHeight * S,
        oreRichness,
        hasMiningGear,
        plinthH: 0.18 * S,
        rPlinth: 1.12 * S,
        shelfH: 0.08 * S,
        rShelf: 0.96 * S,
        rCrag: 0.64 * S,
        cragH: veinHeight * 0.78 * S
    });

    const matPlinth = makeMat('mat_vein_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_vein_basalt', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matRockDark = makeMat('mat_vein_basalt_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.92, metalness: 0.02
    });
    const matMithril = makeMat('mat_vein_mithril_ore', 'metal_hardware', {
        color: pal.mithril, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCrystal = makeMat('mat_vein_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.36, hdrMetalness: 0.65,
        clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matCore = makeMat('mat_vein_arcane_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matMoss = makeMat('mat_vein_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02
    });
    const matWood = makeMat('mat_vein_timber', 'wood_natural', {
        color: '#8C5B34', roughness: 0.74, metalness: 0.03
    });
    const matIron = makeMat('mat_vein_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_vein_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLanternGlow = makeMat('mat_vein_lantern_glow', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.6 : 0.30,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.6
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silver_azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vein_plinth) matByName.mat_vein_plinth.color.set(p.plinth);
        if (matByName.mat_vein_basalt) matByName.mat_vein_basalt.color.set(p.rock);
        if (matByName.mat_vein_basalt_dark) matByName.mat_vein_basalt_dark.color.set(p.rockDark);
        if (matByName.mat_vein_mithril_ore) matByName.mat_vein_mithril_ore.color.set(p.mithril);
        if (matByName.mat_vein_crystal) matByName.mat_vein_crystal.color.set(p.crystal);
        if (matByName.mat_vein_moss) matByName.mat_vein_moss.color.set(p.moss);
        if (matByName.mat_vein_arcane_core) {
            matByName.mat_vein_arcane_core.color.set(g);
            setDayEmissive(matByName.mat_vein_arcane_core, g, 0.28);
            setNightEmissive(matByName.mat_vein_arcane_core, g, 1.55);
        }
        if (matByName.mat_vein_lantern_glow) {
            setDayEmissive(matByName.mat_vein_lantern_glow, '#FF9E2C', 0.30);
            setNightEmissive(matByName.mat_vein_lantern_glow, '#FF9E2C', 1.6);
        }
    });

    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.98, 0],
        [L.rPlinth, L.plinthH * 0.38],
        [L.rPlinth * 0.94, L.plinthH * 0.88],
        [L.rPlinth * 0.86, L.plinthH],
        [0, L.plinthH]
    ], 12, [1.06, 1.0, 0.94])));
    const plinthMesh = markNamedPart(makeMesh('vein_plinth_base', plinthGeo, matPlinth));
    animGroup.add(plinthMesh);

    const shelfGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.plinthH - 0.015 * S],
        [L.rShelf, L.plinthH - 0.015 * S],
        [L.rShelf * 0.94, L.plinthH + L.shelfH * 0.72],
        [L.rShelf * 0.82, L.plinthH + L.shelfH],
        [0, L.plinthH + L.shelfH]
    ], 10, [1.04, 1.0, 0.92])));
    const shelfMesh = markNamedPart(makeMesh('vein_plinth_shelf', shelfGeo, matRockDark));
    shelfMesh.rotation.y = 0.22;
    animGroup.add(shelfMesh);

    const groundY = L.plinthH + L.shelfH - 0.02 * S;

    const cragImplicit = makeImplicitBlob([
        { op: 'add', a: [-0.08 * S, groundY + 0.14 * S, -0.04 * S], b: [0.06 * S, groundY + L.cragH * 0.82, -0.06 * S], r: [L.rCrag * 0.88, L.rCrag * 0.44] },
        { op: 'add', a: [-0.36 * S, groundY + 0.10 * S, 0.16 * S], b: [-0.24 * S, groundY + L.cragH * 0.52, 0.06 * S], r: [L.rCrag * 0.56, L.rCrag * 0.34] },
        { op: 'add', a: [0.34 * S, groundY + 0.10 * S, -0.18 * S], b: [0.22 * S, groundY + L.cragH * 0.60, -0.10 * S], r: [L.rCrag * 0.54, L.rCrag * 0.32] },
        { op: 'add', pos: [0.14 * S, groundY + 0.22 * S, 0.28 * S], r: [L.rCrag * 0.54, L.rCrag * 0.40, L.rCrag * 0.46] },
        { op: 'sub', pos: [-0.14 * S, groundY + L.cragH * 0.56, 0.38 * S], r: 0.22 * S, k: 0.08 * S },
        { op: 'sub', pos: [0.36 * S, groundY + L.cragH * 0.44, 0.18 * S], r: 0.18 * S, k: 0.07 * S },
        { op: 'sub', pos: [-0.20 * S, groundY + L.cragH * 0.50, -0.40 * S], r: 0.20 * S, k: 0.08 * S }
    ], { resolution: 22, blend: 0.16 * S, noiseAmp: 0.032 * S, noiseFreq: 3.1, seed: 41 });
    const cragMesh = markNamedPart(makeMesh('vein_main_crag', bakeConvexEdgeHighlight(makeFaceted(cragImplicit), 0.16), matRock));
    animGroup.add(cragMesh);

    const boulderDefs = [
        ['vein_boulder_l', [-0.56 * S, groundY + 0.16 * S, 0.18 * S], 0.30 * S, [1.18, 0.86, 1.02], [0.06, 0.45, -0.10], matRockDark],
        ['vein_boulder_r', [0.54 * S, groundY + 0.18 * S, 0.10 * S], 0.28 * S, [1.08, 0.92, 1.15], [-0.08, -0.62, 0.12], matRock],
        ['vein_boulder_back', [-0.14 * S, groundY + 0.24 * S, -0.52 * S], 0.34 * S, [1.24, 1.05, 0.90], [0.12, 0.28, -0.05], matRockDark]
    ];
    for (const [bName, bPos, rBld, bScale, bRot, bMat] of boulderDefs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rBld, {
            wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.2,
            scaleX: bScale[0], scaleY: bScale[1], scaleZ: bScale[2], seed: Math.floor(rand() * 999)
        })), 0.14);
        const bm = markNamedPart(makeMesh(bName, bGeo, bMat));
        bm.position.set(bPos[0], bPos[1], bPos[2]);
        bm.rotation.set(bRot[0], bRot[1], bRot[2]);
        animGroup.add(bm);
    }

    const seamPaths = [
        {
            name: 'mithril_seam_front',
            pts: [
                [-0.36 * S, groundY + 0.12 * S, 0.36 * S],
                [-0.14 * S, groundY + L.cragH * 0.42, 0.40 * S],
                [0.06 * S, groundY + L.cragH * 0.72, 0.26 * S],
                [0.10 * S, groundY + L.cragH * 0.92, 0.04 * S]
            ],
            radii: [0.075 * S, 0.095 * S, 0.085 * S, 0.055 * S]
        },
        {
            name: 'mithril_seam_right',
            pts: [
                [0.44 * S, groundY + 0.14 * S, 0.22 * S],
                [0.40 * S, groundY + L.cragH * 0.38, 0.06 * S],
                [0.24 * S, groundY + L.cragH * 0.66, -0.10 * S]
            ],
            radii: [0.068 * S, 0.088 * S, 0.060 * S]
        },
        {
            name: 'mithril_seam_back',
            pts: [
                [-0.32 * S, groundY + 0.18 * S, -0.34 * S],
                [-0.08 * S, groundY + L.cragH * 0.48, -0.40 * S],
                [0.14 * S, groundY + L.cragH * 0.76, -0.22 * S]
            ],
            radii: [0.070 * S, 0.086 * S, 0.056 * S]
        }
    ];
    for (const sp of seamPaths) {
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(sp.pts, sp.radii, 10, 6, { capEnds: true })), 0.18);
        const sm = markNamedPart(makeMesh(sp.name, sGeo, matMithril));
        animGroup.add(sm);
    }

    const buildCrystalSpire = (name, rBase, hTotal, pos, rot, mat) => {
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.06 * S],
            [rBase * 0.92, -0.04 * S],
            [rBase, hTotal * 0.18],
            [rBase * 0.88, hTotal * 0.70],
            [rBase * 0.56, hTotal * 0.86],
            [0, hTotal]
        ], 6)), 0.20);
        const cm = makeMesh(name, cGeo, mat);
        cm.position.set(pos[0], pos[1], pos[2]);
        cm.rotation.set(rot[0], rot[1], rot[2]);
        animGroup.add(cm);
        return cm;
    };

    const tier1Spires = [
        ['mithril_spire_crown', 0.15 * S, L.veinH * 0.54, [0.04 * S, groundY + L.cragH * 0.62, -0.02 * S], [0.08, 0.35, -0.12], matCrystal],
        ['mithril_spire_front_l', 0.12 * S, L.veinH * 0.42, [-0.22 * S, groundY + L.cragH * 0.46, 0.24 * S], [0.44, -0.35, 0.34], matCrystal],
        ['mithril_spire_right', 0.11 * S, L.veinH * 0.38, [0.28 * S, groundY + L.cragH * 0.42, 0.12 * S], [0.24, 0.40, -0.46], matCrystal],
        ['mithril_spire_back', 0.12 * S, L.veinH * 0.40, [-0.10 * S, groundY + L.cragH * 0.50, -0.28 * S], [-0.42, 0.25, 0.22], matCrystal]
    ];
    for (const [nm, rSp, hSp, pos, rot, mt] of tier1Spires) {
        markNamedPart(buildCrystalSpire(nm, rSp, hSp, pos, rot, mt));
    }

    buildCrystalSpire('mithril_core_shard_1', 0.062 * S, L.veinH * 0.26, [-0.08 * S, groundY + L.cragH * 0.54, 0.28 * S], [0.56, 0.12, 0.18], matCore);
    buildCrystalSpire('mithril_core_shard_2', 0.056 * S, L.veinH * 0.22, [0.16 * S, groundY + L.cragH * 0.52, -0.24 * S], [-0.48, -0.30, -0.24], matCore);

    if (oreRichness >= 2) {
        const tier2Spires = [
            ['mithril_spire_crown_b', 0.10 * S, L.veinH * 0.40, [-0.10 * S, groundY + L.cragH * 0.64, -0.10 * S], [-0.18, 0.80, 0.28], matCrystal],
            ['mithril_spire_front_r', 0.095 * S, L.veinH * 0.32, [0.16 * S, groundY + L.cragH * 0.34, 0.34 * S], [0.62, 0.22, -0.22], matCrystal],
            ['mithril_spire_side_l', 0.09 * S, L.veinH * 0.30, [-0.42 * S, groundY + L.cragH * 0.30, -0.02 * S], [0.12, 0.65, 0.58], matCrystal],
            ['mithril_spire_back_r', 0.095 * S, L.veinH * 0.34, [0.24 * S, groundY + L.cragH * 0.44, -0.26 * S], [-0.36, -0.45, -0.38], matCrystal]
        ];
        for (const [nm, rSp, hSp, pos, rot, mt] of tier2Spires) {
            buildCrystalSpire(nm, rSp, hSp, pos, rot, mt);
        }

        const nuggetGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11 * S, { wSeg: 7, hSeg: 5, amp: 0.20, scaleX: 1.2, scaleY: 0.85, scaleZ: 1.0, seed: 77 })), 0.18);
        for (const [ni, np] of [
            [1, [-0.30 * S, groundY + 0.18 * S, 0.38 * S]],
            [2, [0.36 * S, groundY + 0.24 * S, 0.22 * S]],
            [3, [-0.26 * S, groundY + 0.26 * S, -0.40 * S]]
        ]) {
            const nug = makeMesh(`mithril_ore_nugget_${ni}`, nuggetGeo, matMithril);
            nug.position.set(np[0], np[1], np[2]);
            nug.rotation.set(rand() * 0.4, rand() * 3.1, rand() * 0.4);
            animGroup.add(nug);
        }
        nuggetGeo.dispose();
    }

    if (oreRichness >= 3) {
        const tier3Spires = [
            ['mithril_spire_apex_l', 0.088 * S, L.veinH * 0.36, [0.18 * S, groundY + L.cragH * 0.68, 0.06 * S], [0.16, 0.90, -0.34], matCrystal],
            ['mithril_spire_low_f', 0.082 * S, L.veinH * 0.26, [-0.04 * S, groundY + 0.24 * S, 0.44 * S], [0.78, -0.15, 0.08], matCrystal],
            ['mithril_spire_flank_r', 0.085 * S, L.veinH * 0.28, [0.46 * S, groundY + 0.26 * S, -0.10 * S], [-0.14, 0.50, -0.68], matCrystal],
            ['mithril_spire_back_l', 0.085 * S, L.veinH * 0.30, [-0.34 * S, groundY + 0.34 * S, -0.28 * S], [-0.46, 0.42, 0.42], matCrystal]
        ];
        for (const [nm, rSp, hSp, pos, rot, mt] of tier3Spires) {
            buildCrystalSpire(nm, rSp, hSp, pos, rot, mt);
        }
        buildCrystalSpire('mithril_core_shard_3', 0.052 * S, L.veinH * 0.24, [0.02 * S, groundY + L.cragH * 0.78, 0.14 * S], [0.34, 0.50, -0.18], matCore);
        buildCrystalSpire('mithril_core_shard_4', 0.050 * S, L.veinH * 0.20, [-0.28 * S, groundY + L.cragH * 0.36, -0.14 * S], [-0.20, 0.20, 0.62], matCore);
    }

    const mossGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 7, amp: 0.14, scaleX: 1.35, scaleY: 0.46, scaleZ: 1.15, seed: 19 });
    for (const [mi, mp, myRot] of [
        [1, [-0.46 * S, groundY + 0.05 * S, 0.48 * S], 0.4],
        [2, [0.36 * S, groundY + 0.06 * S, -0.48 * S], -0.8]
    ]) {
        const ms = makeMesh(`vein_moss_patch_${mi}`, mossGeo, matMoss);
        ms.position.set(mp[0], mp[1], mp[2]);
        ms.rotation.y = myRot;
        animGroup.add(ms);
    }
    mossGeo.dispose();

    const rubbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.10 * S, { wSeg: 6, hSeg: 5, amp: 0.18, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.0, seed: 91 })), 0.12);
    for (const [ri, rp, rSc, rMat] of [
        [1, [0.26 * S, L.plinthH + 0.06 * S, 0.68 * S], 1.1, matRock],
        [2, [-0.22 * S, L.plinthH + 0.05 * S, 0.72 * S], 0.85, matMithril],
        [3, [0.64 * S, L.plinthH + 0.06 * S, -0.34 * S], 1.0, matRockDark],
        [4, [-0.62 * S, L.plinthH + 0.05 * S, -0.32 * S], 0.9, matMithril]
    ]) {
        const rb = makeMesh(`vein_rubble_${ri}`, rubbleGeo, rMat);
        rb.position.set(rp[0], rp[1], rp[2]);
        rb.scale.setScalar(rSc);
        rb.rotation.set(0.08 * ri, 1.1 * ri, -0.06 * ri);
        animGroup.add(rb);
    }
    rubbleGeo.dispose();

    if (hasMiningGear) {
        const pickGroup = markNamedPart(K.makeGroup('dwarven_pickaxe_prop'));
        pickGroup.position.set(0.46 * S, groundY + 0.34 * S, 0.30 * S);
        pickGroup.rotation.set(0.32, -0.58, -0.52);
        animGroup.add(pickGroup);

        const handleGeo = makeLatheProfile([
            [0, -0.36 * S],
            [0.032 * S, -0.35 * S],
            [0.026 * S, -0.10 * S],
            [0.028 * S, 0.24 * S],
            [0.036 * S, 0.34 * S],
            [0, 0.36 * S]
        ], 10);
        const handleMesh = makeMesh('pickaxe_handle', handleGeo, matWood);
        pickGroup.add(handleMesh);

        const collarMesh = makeMesh('pickaxe_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.11 * S, 0.095 * S, 0.018 * S, 2, 2.5)), matBrass);
        collarMesh.position.set(0, 0.24 * S, 0);
        pickGroup.add(collarMesh);

        const pickHeadPts = [
            [-0.28 * S, 0.16 * S],
            [-0.14 * S, 0.25 * S],
            [0.0, 0.28 * S],
            [0.14 * S, 0.25 * S],
            [0.28 * S, 0.14 * S],
            [0.13 * S, 0.18 * S],
            [0.0, 0.19 * S],
            [-0.13 * S, 0.18 * S]
        ];
        const pickHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pickHeadPts, 0.056 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S }));
        const pickHeadMesh = makeMesh('pickaxe_iron_head', pickHeadGeo, matIron);
        pickHeadMesh.position.set(0, 0.01 * S, 0);
        pickGroup.add(pickHeadMesh);

        const stakeX = -0.66 * S, stakeZ = 0.44 * S;
        const stakeH = 0.72 * S;
        const stakeMesh = markNamedPart(makeMesh('miner_lantern_stake', makeRoundedBox(0.08 * S, stakeH, 0.08 * S, 0.018 * S, 2, 2.4, 0.88), matWood));
        stakeMesh.position.set(stakeX, L.plinthH + stakeH * 0.5 - 0.04 * S, stakeZ);
        stakeMesh.rotation.z = 0.06;
        animGroup.add(stakeMesh);

        const armY = L.plinthH + stakeH - 0.10 * S;
        makeStrutBetween('lantern_hook_arm', [stakeX - 0.02 * S, armY, stakeZ], [stakeX + 0.16 * S, armY + 0.02 * S, stakeZ + 0.12 * S], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanX = stakeX + 0.15 * S, lanZ = stakeZ + 0.11 * S, lanTopY = armY + 0.01 * S;
        makeStrutBetween('lantern_chain_link', [lanX, lanTopY, lanZ], [lanX, lanTopY - 0.09 * S, lanZ], 0.010 * S, matIron, { parent: animGroup, embed: 0.012 * S });

        const lanCapGeo = makeLatheProfile([
            [0, 0],
            [0.085 * S, 0],
            [0.072 * S, 0.04 * S],
            [0.030 * S, 0.075 * S],
            [0, 0.085 * S]
        ], 8);
        const lanCap = makeMesh('miner_lantern_cap', lanCapGeo, matBrass);
        lanCap.position.set(lanX, lanTopY - 0.16 * S, lanZ);
        animGroup.add(lanCap);

        const lanCoreGeo = makeLatheProfile([
            [0, 0],
            [0.056 * S, 0.008 * S],
            [0.062 * S, 0.075 * S],
            [0.054 * S, 0.135 * S],
            [0, 0.145 * S]
        ], 8);
        const lanCore = markNamedPart(makeMesh('miner_lantern_glass', lanCoreGeo, matLanternGlow, false));
        lanCore.position.set(lanX, lanTopY - 0.30 * S, lanZ);
        animGroup.add(lanCore);

        const lanBase = makeMesh('miner_lantern_base', makeRoundedBox(0.14 * S, 0.045 * S, 0.14 * S, 0.012 * S, 2, 2.4), matBrass);
        lanBase.position.set(lanX, lanTopY - 0.32 * S, lanZ);
        animGroup.add(lanBase);

        const markerBlock = markNamedPart(makeMesh('assay_marker_stone', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.24 * S, 0.14 * S, 0.025 * S, 2, 2.45, 0.90)), matPlinth));
        markerBlock.position.set(0.46 * S, L.plinthH + 0.10 * S, 0.56 * S);
        markerBlock.rotation.y = -0.38;
        animGroup.add(markerBlock);

        const assayDecalMat = makeCanvasDecal('mat_vein_assay_plaque', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#3A414A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 22;
            ctx2d.strokeRect(20, 20, w - 40, h - 40);
            ctx2d.strokeStyle = pal.crystal;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, 68);
            ctx2d.lineTo(w * 0.66, h * 0.44);
            ctx2d.lineTo(w * 0.5, h * 0.64);
            ctx2d.lineTo(w * 0.34, h * 0.44);
            ctx2d.closePath();
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 58px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('MITHRIL-09', w * 0.5, h * 0.80, w - 90);
        }, { width: 512, height: 512, roughness: 0.40, metalness: 0.22, transparent: false });
        mountSurfaceDecal('assay_marker_plaque', markerBlock, assayDecalMat, [0.22 * S, 0.16 * S], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['tool', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0.04 * S, groundY + L.cragH * 0.96, -0.02 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('core_fx', animGroup, [0, groundY + L.cragH * 0.52, L.rCrag * 0.55], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_vein_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(cragMesh, { name: 'col_vein_crag', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}