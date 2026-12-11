// Asset: crystal_cluster | Pack: nature | OpenPoly3D V1.0 Recipe
// Faceted mineral crystal cluster on chiseled implicit basalt geode with localized energy core
// Rig: static_diorama + optional core_pivot | PBR: 5-tier roughness ladder (0.89 stone -> 0.10 crystal)

export const meta = {
    id: 'crystal_cluster',
    name: 'Stylized Crystal Cluster',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['harvestable_node', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['crystal', 'mineral', 'geode', 'cluster', 'rock', 'nature', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_quartz', options: ['amethyst_quartz', 'aether_cyan', 'solar_citrine', 'emerald_beryl'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 1.35, min: 0.95, max: 1.85, step: 0.15 },
        clusterDensity: { type: 'select', group: 'structure', default: 'full', options: ['sparse', 'full', 'overgrown'] },
        hasRunicPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Amethyst Geode',
            values: { colorway: 'amethyst_quartz', accentColor: '', spireHeight: 1.35, clusterDensity: 'full', hasRunicPlinth: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sparse Quartz Outcrop',
            values: { colorway: 'aether_cyan', accentColor: '', spireHeight: 0.95, clusterDensity: 'sparse', hasRunicPlinth: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Citrine Spire',
            values: { colorway: 'solar_citrine', accentColor: '', spireHeight: 1.85, clusterDensity: 'overgrown', hasRunicPlinth: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Bioluminescent Aether',
            values: { colorway: 'aether_cyan', accentColor: '#00E5FF', spireHeight: 1.5, clusterDensity: 'full', hasRunicPlinth: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wild Emerald Druzy',
            values: { colorway: 'emerald_beryl', accentColor: '#42FF9E', spireHeight: 1.65, clusterDensity: 'overgrown', hasRunicPlinth: false, nightMode: false, scale: 1.1 }
        }
    },
    relatedAssets: ['mossy_boulder_cluster', 'glowing_mushroom_ring', 'ancient_waystone_monolith', 'crystal_ore_vein'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeImplicitBlob,
        makeSmoothBlob, makeRecessedPanel, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_quartz', 'aether_cyan', 'solar_citrine', 'emerald_beryl'], 'amethyst_quartz');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 0.95, 1.85, 1.35);
    const clusterDensity = pick(options.clusterDensity, ['sparse', 'full', 'overgrown'], 'full');
    const hasRunicPlinth = options.hasRunicPlinth !== undefined ? Boolean(options.hasRunicPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, clusterDensity, hasRunicPlinth, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amethyst_quartz: { crystal: '#8A4FFF', tip: '#C79BFF', core: '#E066FF', stone: '#4B5260', moss: '#4E8F4B', brass: '#D4A24C' },
        aether_cyan: { crystal: '#1D9BF0', tip: '#7CE4FF', core: '#00E5FF', stone: '#44505E', moss: '#3E8A6E', brass: '#C8A662' },
        solar_citrine: { crystal: '#E68A1E', tip: '#FFD166', core: '#FF9E2C', stone: '#5A524C', moss: '#6C8E3E', brass: '#D9A74A' },
        emerald_beryl: { crystal: '#1FA66B', tip: '#73F2B0', core: '#42FF9E', stone: '#495452', moss: '#4A8C3C', brass: '#CCA04E' }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_quartz;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        plinthW: 1.56 * S,
        plinthH: 0.16 * S,
        plinthD: 1.44 * S,
        baseH: 0.42 * S,
        spireH: spireHeight * S,
        rHero: 0.19 * S,
        rCore: 0.11 * S,
        coreY: 0.56 * S,
        hasSecondary: clusterDensity !== 'sparse',
        hasOvergrown: clusterDensity === 'overgrown',
        hasRunicPlinth
    });

    const matStone = makeMat('mat_crystal_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.03,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneDark = makeMat('mat_crystal_basalt_dark', 'stone_mineral', {
        color: '#363C47',
        roughness: 0.91,
        metalness: 0.03
    });
    const matMoss = makeMat('mat_crystal_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.86,
        metalness: 0.02
    });
    const matCrystalMain = makeMat('mat_crystal_main', 'primary_surface', {
        color: pal.crystal,
        roughness: 0.14,
        metalness: 0.18,
        hdrClearcoat: 0.88,
        hdrClearcoatRoughness: 0.08
    });
    const matCrystalTip = makeMat('mat_crystal_secondary', 'secondary_trim', {
        color: pal.tip,
        roughness: 0.12,
        metalness: 0.22,
        hdrClearcoat: 0.92,
        hdrClearcoatRoughness: 0.06
    });
    const matCrystalGlass = makeMat('mat_crystal_glass', 'glass_clear', {
        color: pal.tip,
        roughness: 0.09,
        metalness: 0.14,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matCrystalCore = makeMat('mat_crystal_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.11,
        metalness: 0.12,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matBrass = makeMat('mat_crystal_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });

    registerMaterialEffect(matCrystalCore, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_quartz;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_crystal_stone) matByName.mat_crystal_stone.color.set(p.stone);
        if (matByName.mat_crystal_moss) matByName.mat_crystal_moss.color.set(p.moss);
        if (matByName.mat_crystal_main) matByName.mat_crystal_main.color.set(p.crystal);
        if (matByName.mat_crystal_secondary) matByName.mat_crystal_secondary.color.set(p.tip);
        if (matByName.mat_crystal_glass) matByName.mat_crystal_glass.color.set(p.tip);
        if (matByName.mat_crystal_brass) matByName.mat_crystal_brass.color.set(p.brass);
        if (matByName.mat_crystal_core) {
            matByName.mat_crystal_core.color.set(cHex);
            setDayEmissive(matByName.mat_crystal_core, cHex, 0.28);
            setNightEmissive(matByName.mat_crystal_core, cHex, 1.55);
        }
    });

    function makeCrystalSpireGeo(radius, height, sides, tipRatio = 0.24, flare = 1.12) {
        const yTipBase = height * (1 - tipRatio);
        const pts = [
            [0, 0],
            [radius * 0.94, 0.015 * height],
            [radius * flare, yTipBase * 0.52],
            [radius * 0.98, yTipBase],
            [radius * 0.42, yTipBase + height * tipRatio * 0.62],
            [0, height]
        ];
        const raw = makeLatheProfile(pts, sides, null, 45);
        const faceted = makeFaceted(raw);
        return bakeConvexEdgeHighlight(faceted, 0.22);
    }

    const baseNodes = [];
    const spireNodes = [];

    const baseSlab = markNamedPart(makeMesh(
        'crystal_base_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.065 * S, 2, 2.4, 0.90), 0.10),
        matStoneDark
    ));
    baseSlab.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(baseSlab);
    baseNodes.push(baseSlab);

    const geodeRaw = makeImplicitBlob([
        { op: 'add', pos: [0, 0.22 * S, 0], r: 0.44 * S },
        { op: 'add', pos: [-0.30 * S, 0.16 * S, 0.14 * S], r: 0.28 * S },
        { op: 'add', pos: [0.32 * S, 0.15 * S, -0.10 * S], r: 0.27 * S },
        { op: 'add', pos: [-0.08 * S, 0.17 * S, -0.28 * S], r: 0.26 * S },
        { op: 'add', pos: [0.16 * S, 0.14 * S, 0.26 * S], r: 0.24 * S },
        { op: 'sub', pos: [0, 0.54 * S, 0.05 * S], r: 0.16 * S },
        { op: 'sub', pos: [-0.34 * S, 0.36 * S, -0.20 * S], r: 0.14 * S }
    ], { resolution: 20, blend: 0.14 * S, noiseAmp: 0.022 * S, noiseFreq: 3.4, seed: 17 });
    const geodeRock = markNamedPart(makeMesh('crystal_geode_rock', bakeConvexEdgeHighlight(makeFaceted(geodeRaw), 0.14), matStone));
    geodeRock.position.set(0, L.plinthH * 0.65, 0);
    animGroup.add(geodeRock);
    baseNodes.push(geodeRock);

    const rockSpecs = [
        ['basalt_buttress_fl', -0.46 * S, 0.19 * S, 0.34 * S, 0.23 * S, 1.22, 0.78, 1.05, 0.14, 0.35, -0.08],
        ['basalt_buttress_br', 0.44 * S, 0.21 * S, -0.34 * S, 0.25 * S, 1.18, 0.86, 1.12, -0.10, -0.52, 0.12],
        ['basalt_buttress_bl', -0.38 * S, 0.20 * S, -0.36 * S, 0.22 * S, 1.15, 0.82, 1.02, -0.12, 0.68, -0.06]
    ];
    for (const [rName, rx, ry, rz, rad, sx, sy, sz, rotX, rotY, rotZ] of rockSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rad, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 21 + rx * 10 })), 0.12);
        const bMesh = makeMesh(rName, bGeo, matStone);
        bMesh.position.set(rx, ry, rz);
        bMesh.rotation.set(rotX, rotY, rotZ);
        animGroup.add(bMesh);
        baseNodes.push(bMesh);
    }

    const mossSpecs = [
        ['crystal_moss_fr', 0.34 * S, L.plinthH + 0.08 * S, 0.34 * S, 0.16 * S, 1.32, 0.56, 1.12],
        ['crystal_moss_bl', -0.44 * S, L.plinthH + 0.09 * S, -0.14 * S, 0.15 * S, 1.24, 0.58, 1.18],
        ['crystal_moss_back', 0.08 * S, L.plinthH + 0.12 * S, -0.44 * S, 0.14 * S, 1.28, 0.54, 1.05]
    ];
    for (const [mName, mx, my, mz, rad, sx, sy, sz] of mossSpecs) {
        const mMesh = makeMesh(mName, makeSmoothBlob(rad, { wSeg: 10, hSeg: 7, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + mx * 10 }), matMoss);
        mMesh.position.set(mx, my, mz);
        mMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
        animGroup.add(mMesh);
        baseNodes.push(mMesh);
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0.04 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.65 }
    });
    const corePts = [
        [0, -0.14 * S],
        [L.rCore * 0.85, -0.02 * S],
        [L.rCore, 0.06 * S],
        [L.rCore * 0.55, 0.18 * S],
        [0, 0.28 * S]
    ];
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(corePts, 6, null, 45)), 0.18);
    const coreMesh = markNamedPart(makeMesh('crystal_energy_core', coreGeo, matCrystalCore, false));
    corePivot.add(coreMesh);
    spireNodes.push(coreMesh);

    const coreSheathGeo = makeFaceted(makeLatheProfile([
        [0, -0.15 * S],
        [L.rCore * 1.18, -0.01 * S],
        [L.rCore * 1.24, 0.07 * S],
        [L.rCore * 0.68, 0.21 * S],
        [0, 0.33 * S]
    ], 6, null, 45));
    const coreSheath = makeMesh('crystal_core_sheath', coreSheathGeo, matCrystalGlass, false);
    corePivot.add(coreSheath);

    const heroGeo = makeCrystalSpireGeo(L.rHero, L.spireH, 6, 0.23, 1.12);
    const heroSpire = markNamedPart(makeMesh('crystal_spire_hero', heroGeo, matCrystalMain));
    heroSpire.position.set(-0.04 * S, L.baseH - 0.14 * S, -0.06 * S);
    heroSpire.rotation.set(0.06, 0.24, -0.09);
    animGroup.add(heroSpire);
    spireNodes.push(heroSpire);

    const primarySpecs = [
        { name: 'crystal_spire_1', az: 0.48, dist: 0.25 * S, r: 0.135 * S, h: L.spireH * 0.74, tilt: 0.30, sides: 6, mat: matCrystalMain },
        { name: 'crystal_spire_2', az: 2.58, dist: 0.27 * S, r: 0.145 * S, h: L.spireH * 0.68, tilt: 0.34, sides: 6, mat: matCrystalTip },
        { name: 'crystal_spire_3', az: 4.55, dist: 0.24 * S, r: 0.125 * S, h: L.spireH * 0.62, tilt: 0.28, sides: 5, mat: matCrystalMain }
    ];
    for (const sp of primarySpecs) {
        const mesh = markNamedPart(makeMesh(sp.name, makeCrystalSpireGeo(sp.r, sp.h, sp.sides, 0.25, 1.10), sp.mat));
        const px = Math.sin(sp.az) * sp.dist;
        const pz = Math.cos(sp.az) * sp.dist;
        mesh.position.set(px, L.baseH - 0.15 * S, pz);
        mesh.rotation.order = 'YXZ';
        mesh.rotation.set(sp.tilt, sp.az, 0);
        animGroup.add(mesh);
        spireNodes.push(mesh);
    }

    const backAccentSpecs = [
        { name: 'crystal_back_shard_1', az: 3.35, dist: 0.36 * S, r: 0.088 * S, h: L.spireH * 0.38, tilt: 0.48, sides: 6, mat: matCrystalTip },
        { name: 'crystal_back_shard_2', az: 2.95, dist: 0.40 * S, r: 0.072 * S, h: L.spireH * 0.30, tilt: 0.56, sides: 5, mat: matCrystalMain }
    ];
    for (const sp of backAccentSpecs) {
        const mesh = makeMesh(sp.name, makeCrystalSpireGeo(sp.r, sp.h, sp.sides, 0.26, 1.08), sp.mat);
        mesh.position.set(Math.sin(sp.az) * sp.dist, L.baseH - 0.18 * S, Math.cos(sp.az) * sp.dist);
        mesh.rotation.order = 'YXZ';
        mesh.rotation.set(sp.tilt, sp.az, 0);
        animGroup.add(mesh);
        spireNodes.push(mesh);
    }

    if (L.hasSecondary) {
        const secondarySpecs = [
            { name: 'crystal_shard_1', az: 1.18, dist: 0.36 * S, r: 0.095 * S, h: L.spireH * 0.48, tilt: 0.46, sides: 6, mat: matCrystalTip },
            { name: 'crystal_shard_2', az: 1.92, dist: 0.39 * S, r: 0.086 * S, h: L.spireH * 0.42, tilt: 0.52, sides: 5, mat: matCrystalMain },
            { name: 'crystal_shard_3', az: 3.85, dist: 0.37 * S, r: 0.092 * S, h: L.spireH * 0.45, tilt: 0.48, sides: 6, mat: matCrystalTip },
            { name: 'crystal_shard_4', az: 5.38, dist: 0.35 * S, r: 0.084 * S, h: L.spireH * 0.40, tilt: 0.50, sides: 6, mat: matCrystalMain },
            { name: 'crystal_shard_5', az: 0.08, dist: 0.34 * S, r: 0.078 * S, h: L.spireH * 0.36, tilt: 0.55, sides: 5, mat: matCrystalTip }
        ];
        for (const sp of secondarySpecs) {
            const mesh = makeMesh(sp.name, makeCrystalSpireGeo(sp.r, sp.h, sp.sides, 0.26, 1.09), sp.mat);
            mesh.position.set(Math.sin(sp.az) * sp.dist, L.baseH - 0.18 * S, Math.cos(sp.az) * sp.dist);
            mesh.rotation.order = 'YXZ';
            mesh.rotation.set(sp.tilt, sp.az, 0);
            animGroup.add(mesh);
            spireNodes.push(mesh);
        }
    }

    if (L.hasOvergrown) {
        const druzySpecs = [
            { name: 'crystal_bud_1', az: 0.78, dist: 0.48 * S, r: 0.062 * S, h: L.spireH * 0.26, tilt: 0.64, mat: matCrystalTip },
            { name: 'crystal_bud_2', az: 1.54, dist: 0.50 * S, r: 0.058 * S, h: L.spireH * 0.24, tilt: 0.68, mat: matCrystalMain },
            { name: 'crystal_bud_3', az: 2.24, dist: 0.48 * S, r: 0.064 * S, h: L.spireH * 0.28, tilt: 0.62, mat: matCrystalTip },
            { name: 'crystal_bud_4', az: 3.60, dist: 0.49 * S, r: 0.056 * S, h: L.spireH * 0.23, tilt: 0.66, mat: matCrystalMain },
            { name: 'crystal_bud_5', az: 4.22, dist: 0.47 * S, r: 0.060 * S, h: L.spireH * 0.25, tilt: 0.64, mat: matCrystalTip },
            { name: 'crystal_bud_6', az: 5.76, dist: 0.46 * S, r: 0.054 * S, h: L.spireH * 0.22, tilt: 0.68, mat: matCrystalMain }
        ];
        for (const sp of druzySpecs) {
            const mesh = makeMesh(sp.name, makeCrystalSpireGeo(sp.r, sp.h, 5, 0.28, 1.06), sp.mat);
            mesh.position.set(Math.sin(sp.az) * sp.dist, L.plinthH + 0.08 * S, Math.cos(sp.az) * sp.dist);
            mesh.rotation.order = 'YXZ';
            mesh.rotation.set(sp.tilt, sp.az, 0);
            animGroup.add(mesh);
            spireNodes.push(mesh);
        }
    }

    if (L.hasRunicPlinth) {
        const tabletMesh = markNamedPart(makeMesh(
            'crystal_rune_tablet',
            makeRecessedPanel(0.32 * S, 0.36 * S, 0.12 * S, 0.042 * S, 0.036 * S, 0.014 * S),
            matStoneDark
        ));
        tabletMesh.position.set(-0.34 * S, L.plinthH + 0.17 * S, 0.48 * S);
        animGroup.add(tabletMesh);
        baseNodes.push(tabletMesh);

        const runeDecalMat = makeCanvasDecal('mat_crystal_rune_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: '#242A33',
                primaryColor: pal.brass,
                accentColor: coreHex
            });
            ctx2d.strokeStyle = coreHex;
            ctx2d.lineWidth = Math.max(4, w * 0.022);
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.24);
            ctx2d.lineTo(w * 0.66, h * 0.5);
            ctx2d.lineTo(w * 0.5, h * 0.76);
            ctx2d.lineTo(w * 0.34, h * 0.5);
            ctx2d.closePath();
            ctx2d.stroke();
        }, {
            width: 512,
            height: 512,
            roughness: 0.32,
            metalness: 0.22,
            emissive: coreHex,
            emissiveIntensity: nightMode ? 0.95 : 0.15,
            dayEmissive: coreHex,
            dayEmissiveIntensity: 0.15,
            nightEmissive: coreHex,
            nightEmissiveIntensity: 0.95,
            nightUseAccent: true
        });
        mountSurfaceDecal('crystal_rune_emblem', tabletMesh, runeDecalMat, [0.22 * S, 0.26 * S], {
            face: '+z',
            insideRecess: true,
            surfaceOffset: 0.005 * S,
            parent: animGroup
        });

        const stakeBase = [0.46 * S, L.plinthH - 0.02 * S, 0.36 * S];
        const stakeTop = [0.50 * S, L.plinthH + 0.44 * S, 0.40 * S];
        makeStrutBetween('crystal_survey_stake', stakeBase, stakeTop, [0.028 * S, 0.020 * S], matBrass, {
            parent: animGroup,
            embed: 0.025 * S,
            radialSeg: 8
        });

        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.075 * S, 0.11 * S, 0.018 * S, 2, 2.4), 0.16);
        const stakeCap = markNamedPart(makeMesh('crystal_survey_cap', collarGeo, matBrass));
        stakeCap.position.set(stakeTop[0], stakeTop[1] + 0.015 * S, stakeTop[2]);
        animGroup.add(stakeCap);

        const vialGem = makeMesh('crystal_survey_gem', makeCrystalSpireGeo(0.036 * S, 0.11 * S, 6, 0.35, 1.05), matCrystalCore, false);
        vialGem.position.set(stakeTop[0], stakeTop[1] + 0.04 * S, stakeTop[2]);
        animGroup.add(vialGem);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [-0.04 * S, L.baseH + L.spireH * 0.94, -0.06 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('core_fx', corePivot, [0, 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(baseNodes, { name: 'col_crystal_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(spireNodes, { name: 'col_crystal_spires', type: 'capsule', parentNode: animGroup, layer: 'terrain' });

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