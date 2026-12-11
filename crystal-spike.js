// Asset: crystal_spike | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Faceted crystal spire cluster seated on chiseled implicit-blob bedrock with optional rune plinth.

export const meta = {
    id: 'crystal_spike',
    name: 'Crystal Spike Formation',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ambient_glow', 'equippable_sockets', 'biome_scatter'],
    sceneTags: ['crystal', 'spike', 'mineral', 'rock', 'nature', 'cluster', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_quartz', options: ['amethyst_quartz', 'azure_glacier', 'amber_citrine', 'emerald_beryl'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spikeHeight: { type: 'number', group: 'proportion', default: 1.45, min: 1.05, max: 1.95, step: 0.15 },
        clusterTier: { type: 'select', group: 'structure', default: 'full', options: ['solo', 'trio', 'full'] },
        hasRunePlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amethyst Cluster', values: { colorway: 'amethyst_quartz', accentColor: '', spikeHeight: 1.45, clusterTier: 'full', hasRunePlinth: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Glacier Solo Spire', values: { colorway: 'azure_glacier', accentColor: '', spikeHeight: 1.05, clusterTier: 'solo', hasRunePlinth: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Beryl Monolith', values: { colorway: 'emerald_beryl', accentColor: '', spikeHeight: 1.95, clusterTier: 'full', hasRunePlinth: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Cavern Trio', values: { colorway: 'amethyst_quartz', accentColor: '#00E5FF', spikeHeight: 1.6, clusterTier: 'trio', hasRunePlinth: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wild Citrine Outcrop', values: { colorway: 'amber_citrine', accentColor: '', spikeHeight: 1.35, clusterTier: 'trio', hasRunePlinth: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['glowing_crystal_lantern', 'mossy_boulder_cluster', 'arcane_rune_obelisk', 'geode_ore_node'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_quartz', 'azure_glacier', 'amber_citrine', 'emerald_beryl'], 'amethyst_quartz');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spikeHeight = clamp(options.spikeHeight, 1.05, 1.95, 1.45);
    const clusterTier = pick(options.clusterTier, ['solo', 'trio', 'full'], 'full');
    const hasRunePlinth = options.hasRunePlinth !== undefined ? Boolean(options.hasRunePlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, spikeHeight, clusterTier, hasRunePlinth, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amethyst_quartz: { crystal: '#8B5CF6', crystalSub: '#6D3FD6', core: '#FF3B6B', rock: '#6B7280', rockDark: '#4B525E', moss: '#4E9A46', metal: '#D4A24C' },
        azure_glacier: { crystal: '#38BDF8', crystalSub: '#1D8CD8', core: '#00E5FF', rock: '#7A8694', rockDark: '#525C68', moss: '#5A9E78', metal: '#B8C4D0' },
        amber_citrine: { crystal: '#F59E0B', crystalSub: '#D97706', core: '#FF9E2C', rock: '#7C6E63', rockDark: '#574C44', moss: '#6B8E3D', metal: '#D4A24C' },
        emerald_beryl: { crystal: '#10B981', crystalSub: '#0D8A62', core: '#00E5FF', rock: '#64706B', rockDark: '#444F4A', moss: '#56A846', metal: '#C99E4E' }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_quartz;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        rBedrock: 0.72 * S,
        bedrockH: 0.42 * S,
        rShelf: 0.50 * S,
        shelfH: 0.16 * S,
        heroH: spikeHeight * S,
        rHeroBase: 0.25 * S,
        rHeroMid: 0.21 * S,
        embedDepth: 0.09 * S,
        rCollar: 0.84 * S,
        collarH: 0.12 * S,
        heroTipY: (0.42 + spikeHeight - 0.09) * S
    });

    const matCrystal = makeMat('mat_crystal_shell', 'glass_clear', {
        color: pal.crystal,
        roughness: 0.12,
        metalness: 0.16,
        transparent: true,
        opacity: 0.80,
        side: THREE.FrontSide,
        depthWrite: false,
        clearcoat: 0.85,
        clearcoatRoughness: 0.10,
        aoMode: 'cool'
    });
    const matCrystalSub = makeMat('mat_crystal_secondary', 'primary_surface', {
        color: pal.crystalSub,
        roughness: 0.18,
        metalness: 0.18,
        clearcoat: 0.65,
        clearcoatRoughness: 0.14,
        aoMode: 'cool'
    });
    const matCore = makeMat('mat_crystal_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.16,
        metalness: 0.08,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matRock = makeMat('mat_bedrock_stone', 'stone_mineral', {
        color: pal.rock,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRockDark = makeMat('mat_flank_rock', 'secondary_trim', {
        color: pal.rockDark,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'stone'
    });
    const matMoss = makeMat('mat_moss_tuft', 'primary_surface', {
        color: pal.moss,
        roughness: 0.82,
        metalness: 0.02
    });
    const matHardware = makeMat('mat_anchor_brass', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });

    registerMaterialEffect(matCore, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.30] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_quartz;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_crystal_shell) matByName.mat_crystal_shell.color.set(p.crystal);
        if (matByName.mat_crystal_secondary) matByName.mat_crystal_secondary.color.set(p.crystalSub);
        if (matByName.mat_bedrock_stone) matByName.mat_bedrock_stone.color.set(p.rock);
        if (matByName.mat_flank_rock) matByName.mat_flank_rock.color.set(p.rockDark);
        if (matByName.mat_moss_tuft) matByName.mat_moss_tuft.color.set(p.moss);
        if (matByName.mat_anchor_brass) matByName.mat_anchor_brass.color.set(p.metal);
        if (matByName.mat_crystal_core) {
            matByName.mat_crystal_core.color.set(cHex);
            setDayEmissive(matByName.mat_crystal_core, cHex, 0.35);
            setNightEmissive(matByName.mat_crystal_core, cHex, 1.55);
        }
    });

    const makeCrystalPrismGeo = (rBot, rMid, height, sides) => {
        const pairs = [
            [0, 0],
            [rBot * 0.94, 0.015 * S],
            [rBot, height * 0.15],
            [rMid, height * 0.72],
            [rMid * 0.76, height * 0.84],
            [0.005 * S, height],
            [0, height]
        ];
        const raw = makeLatheProfile(pairs, sides);
        const faceted = makeFaceted(raw, true);
        return bakeConvexEdgeHighlight(faceted, 0.18, 0.32);
    };

    const makeGroundedRock = (name, geo, mat, x, z, ySink, rotY, tiltX, tiltZ) => {
        geo.computeBoundingBox();
        const minY = geo.boundingBox ? geo.boundingBox.min.y : 0;
        const mesh = makeMesh(name, geo, mat);
        mesh.position.set(x, Math.max(0, -minY - ySink), z);
        mesh.rotation.set(tiltX, rotY, tiltZ);
        animGroup.add(mesh);
        return mesh;
    };

    const bedrockRaw = makeImplicitBlob([
        { op: 'add', pos: [0, 0.18 * S, 0], rx: L.rBedrock, ry: L.bedrockH * 0.62, rz: L.rBedrock * 0.94 },
        { op: 'add', pos: [0.34 * S, 0.14 * S, 0.22 * S], rx: 0.36 * S, ry: 0.24 * S, rz: 0.34 * S },
        { op: 'add', pos: [-0.36 * S, 0.15 * S, -0.18 * S], rx: 0.38 * S, ry: 0.26 * S, rz: 0.32 * S },
        { op: 'add', pos: [-0.14 * S, 0.13 * S, 0.38 * S], rx: 0.32 * S, ry: 0.22 * S, rz: 0.30 * S },
        { op: 'add', pos: [0.16 * S, 0.14 * S, -0.36 * S], rx: 0.34 * S, ry: 0.23 * S, rz: 0.32 * S },
        { op: 'sub', pos: [0.46 * S, 0.32 * S, -0.26 * S], r: 0.16 * S },
        { op: 'sub', pos: [-0.44 * S, 0.30 * S, 0.28 * S], r: 0.14 * S }
    ], { resolution: 20, blend: 0.16 * S, noiseAmp: 0.025 * S, noiseFreq: 3.2, seed: 101 });
    const bedrockGeo = bakeConvexEdgeHighlight(makeFaceted(bedrockRaw, true), 0.12, 0.35);
    const bedrockMesh = markNamedPart(makeGroundedRock('crystal_bedrock_base', bedrockGeo, matRock, 0, 0, 0, 0.18, 0, 0));

    const shelfRaw = makeLatheProfile([
        [0, 0],
        [L.rShelf, 0.01 * S],
        [L.rShelf * 0.92, L.shelfH * 0.65],
        [L.rShelf * 0.72, L.shelfH],
        [0, L.shelfH]
    ], 7);
    const shelfGeo = bakeConvexEdgeHighlight(makeFaceted(shelfRaw, true), 0.12, 0.35);
    const rockShelf = markNamedPart(makeMesh('crystal_rock_shelf', shelfGeo, matRockDark));
    rockShelf.position.set(0.02 * S, L.bedrockH * 0.56, -0.02 * S);
    rockShelf.rotation.y = 0.42;
    animGroup.add(rockShelf);

    const flankSpecs = [
        { ang: 0.55, dist: 0.58 * S, rx: 0.24 * S, ry: 0.18 * S, rz: 0.21 * S },
        { ang: 2.15, dist: 0.60 * S, rx: 0.26 * S, ry: 0.21 * S, rz: 0.22 * S },
        { ang: 3.72, dist: 0.56 * S, rx: 0.22 * S, ry: 0.16 * S, rz: 0.24 * S },
        { ang: 5.18, dist: 0.59 * S, rx: 0.25 * S, ry: 0.19 * S, rz: 0.20 * S }
    ];
    flankSpecs.forEach((f, idx) => {
        const bRaw = makeSmoothBlob(f.rx, { wSeg: 7, hSeg: 6, amp: 0.14, scaleX: 1.0, scaleY: f.ry / f.rx, scaleZ: f.rz / f.rx, seed: 21 + idx * 13 });
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(bRaw, true), 0.10, 0.36);
        makeGroundedRock(
            `flank_rock_${idx + 1}`, bGeo, idx % 2 === 0 ? matRockDark : matRock,
            Math.cos(f.ang) * f.dist, Math.sin(f.ang) * f.dist, 0,
            f.ang + 0.4, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.08
        );
    });

    const heroBaseY = L.bedrockH - L.embedDepth;
    const heroGeo = makeCrystalPrismGeo(L.rHeroBase, L.rHeroMid, L.heroH, 6);
    const heroSpike = markNamedPart(makeMesh('hero_crystal_spike', heroGeo, matCrystal));
    heroSpike.position.set(0, heroBaseY, 0);
    heroSpike.rotation.set(0.04, 0.26, -0.05);
    animGroup.add(heroSpike);

    const heroCoreGeo = makeCrystalPrismGeo(L.rHeroBase * 0.48, L.rHeroMid * 0.44, L.heroH * 0.72, 6);
    const heroCore = markNamedPart(makeMesh('hero_crystal_core', heroCoreGeo, matCore, false));
    heroCore.position.set(0, heroBaseY + 0.06 * S, 0);
    heroCore.rotation.copy(heroSpike.rotation);
    animGroup.add(heroCore);

    const buttressSpecs = [
        { ang: 0.25, dist: 0.22 * S, rB: 0.11 * S, h: 0.46 * S, lean: 0.30 },
        { ang: 2.38, dist: 0.23 * S, rB: 0.10 * S, h: 0.42 * S, lean: 0.34 },
        { ang: 4.55, dist: 0.21 * S, rB: 0.115 * S, h: 0.48 * S, lean: 0.28 }
    ];
    buttressSpecs.forEach((b, idx) => {
        const sGeo = makeCrystalPrismGeo(b.rB, b.rB * 0.78, b.h, 6);
        const shard = makeMesh(`base_shard_${idx + 1}`, sGeo, matCrystalSub);
        shard.position.set(Math.cos(b.ang) * b.dist, heroBaseY - 0.04 * S, Math.sin(b.ang) * b.dist);
        shard.rotation.order = 'YXZ';
        shard.rotation.set(b.lean, -b.ang + Math.PI * 0.5, 0);
        animGroup.add(shard);
    });

    const veinPaths = [
        [[0.18 * S, 0.34 * S, 0.14 * S], [0.42 * S, 0.26 * S, 0.34 * S], [0.58 * S, 0.12 * S, 0.42 * S]],
        [[-0.16 * S, 0.33 * S, -0.15 * S], [-0.40 * S, 0.24 * S, -0.32 * S], [-0.56 * S, 0.11 * S, -0.38 * S]]
    ];
    veinPaths.forEach((pts, idx) => {
        const vRaw = makeTaperedTube(pts, [0.042 * S, 0.032 * S, 0.018 * S], 8, 5);
        const vGeo = bakeConvexEdgeHighlight(makeFaceted(vRaw, true), 0.14, 0.35);
        const vein = makeMesh(`quartz_vein_${idx + 1}`, vGeo, matCrystalSub);
        animGroup.add(vein);
    });

    const pebbleSpecs = [
        { x: 0.56 * S, z: -0.42 * S, r: 0.095 * S },
        { x: -0.52 * S, z: 0.46 * S, r: 0.085 * S },
        { x: 0.14 * S, z: -0.62 * S, r: 0.090 * S }
    ];
    pebbleSpecs.forEach((p, idx) => {
        const pRaw = makeSmoothBlob(p.r, { wSeg: 6, hSeg: 5, amp: 0.16, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.0, seed: 70 + idx * 9 });
        const pGeo = bakeConvexEdgeHighlight(makeFaceted(pRaw, true), 0.10, 0.35);
        makeGroundedRock(`scatter_pebble_${idx + 1}`, pGeo, matRock, p.x, p.z, 0, idx * 1.1, 0, 0);
    });

    if (clusterTier === 'trio' || clusterTier === 'full') {
        const satSpecs = [
            { tag: 'l', ang: 0.92, dist: 0.31 * S, rB: 0.165 * S, h: L.heroH * 0.66, lean: 0.36 },
            { tag: 'r', ang: 3.68, dist: 0.33 * S, rB: 0.155 * S, h: L.heroH * 0.58, lean: 0.40 }
        ];
        satSpecs.forEach((st) => {
            const sx = Math.cos(st.ang) * st.dist;
            const sz = Math.sin(st.ang) * st.dist;
            const satGeo = makeCrystalPrismGeo(st.rB, st.rB * 0.80, st.h, 6);
            const satMesh = markNamedPart(makeMesh(`sat_spike_${st.tag}`, satGeo, matCrystal));
            satMesh.position.set(sx, heroBaseY - 0.05 * S, sz);
            satMesh.rotation.order = 'YXZ';
            satMesh.rotation.set(st.lean, -st.ang + Math.PI * 0.5, 0);
            animGroup.add(satMesh);

            const satCoreGeo = makeCrystalPrismGeo(st.rB * 0.46, st.rB * 0.38, st.h * 0.66, 6);
            const satCore = makeMesh(`sat_core_${st.tag}`, satCoreGeo, matCore, false);
            satCore.position.set(sx, heroBaseY - 0.01 * S, sz);
            satCore.rotation.copy(satMesh.rotation);
            animGroup.add(satCore);

            const colRaw = makeLatheProfile([
                [0, 0], [st.rB * 1.38, 0.01 * S], [st.rB * 1.15, 0.12 * S], [0, 0.12 * S]
            ], 6);
            const colGeo = bakeConvexEdgeHighlight(makeFaceted(colRaw, true), 0.10, 0.35);
            const collar = makeMesh(`sat_collar_${st.tag}`, colGeo, matRockDark);
            collar.position.set(sx, heroBaseY - 0.08 * S, sz);
            collar.rotation.y = st.ang;
            animGroup.add(collar);
        });
    }

    if (clusterTier === 'full') {
        const outerSpecs = [
            { ang: -0.62, dist: 0.40 * S, rB: 0.12 * S, h: L.heroH * 0.44, lean: 0.48 },
            { ang: 1.98, dist: 0.42 * S, rB: 0.13 * S, h: L.heroH * 0.48, lean: 0.44 },
            { ang: 5.05, dist: 0.39 * S, rB: 0.115 * S, h: L.heroH * 0.40, lean: 0.52 }
        ];
        outerSpecs.forEach((os, idx) => {
            const oGeo = makeCrystalPrismGeo(os.rB, os.rB * 0.78, os.h, 6);
            const oMesh = makeMesh(`outer_spike_${idx + 1}`, oGeo, matCrystalSub);
            oMesh.position.set(Math.cos(os.ang) * os.dist, heroBaseY - 0.09 * S, Math.sin(os.ang) * os.dist);
            oMesh.rotation.order = 'YXZ';
            oMesh.rotation.set(os.lean, -os.ang + Math.PI * 0.5, 0);
            animGroup.add(oMesh);
        });

        const budSpecs = [
            { x: -0.34 * S, y: 0.24 * S, z: 0.46 * S, rx: 0.45, ry: 0.35 },
            { x: 0.40 * S, y: 0.22 * S, z: -0.44 * S, rx: -0.42, ry: 2.4 }
        ];
        budSpecs.forEach((bd, idx) => {
            const bGeo = makeCrystalPrismGeo(0.075 * S, 0.062 * S, 0.26 * S, 5);
            const bud = makeMesh(`crystal_bud_${idx + 1}`, bGeo, matCrystal);
            bud.position.set(bd.x, bd.y, bd.z);
            bud.rotation.set(bd.rx, bd.ry, 0.18);
            animGroup.add(bud);
        });
    }

    if (hasRunePlinth) {
        const plinthRaw = makeLatheProfile([
            [0, 0],
            [L.rCollar, 0.008 * S],
            [L.rCollar * 0.96, L.collarH * 0.72],
            [L.rCollar * 0.86, L.collarH],
            [0, L.collarH]
        ], 8);
        const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(plinthRaw, true), 0.12, 0.35);
        const runeCollar = markNamedPart(makeMesh('rune_plinth_collar', plinthGeo, matRockDark));
        runeCollar.position.set(0, 0, 0);
        runeCollar.rotation.y = Math.PI / 8;
        animGroup.add(runeCollar);

        const tabletW = 0.36 * S;
        const tabletH = 0.34 * S;
        const tabletD = 0.11 * S;
        const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(tabletW, tabletH, tabletD, 0.022 * S, 2, 2.4, 0.92), 0.14, 0.35);
        const runeTablet = markNamedPart(makeMesh('rune_tablet_front', tabletGeo, matRock));
        runeTablet.position.set(0, L.collarH + tabletH * 0.46, L.rBedrock * 0.86);
        runeTablet.rotation.x = -0.14;
        animGroup.add(runeTablet);

        const runeDecalMat = makeCanvasDecal('mat_crystal_rune_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: pal.rockDark,
                primaryColor: pal.metal,
                accentColor: coreHex
            });
        }, {
            width: 512, height: 512, roughness: 0.32, metalness: 0.24,
            dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
            nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('rune_tablet_sigil', runeTablet, runeDecalMat, [tabletW * 0.74, tabletH * 0.74], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });

        const mossSpecs = [
            { x: -0.44 * S, y: L.collarH + 0.06 * S, z: 0.44 * S, r: 0.14 * S },
            { x: 0.48 * S, y: L.collarH + 0.08 * S, z: 0.34 * S, r: 0.12 * S },
            { x: -0.26 * S, y: L.collarH + 0.07 * S, z: -0.54 * S, r: 0.15 * S }
        ];
        mossSpecs.forEach((m, idx) => {
            const mGeo = makeSmoothBlob(m.r, { wSeg: 8, hSeg: 6, amp: 0.15, scaleX: 1.3, scaleY: 0.58, scaleZ: 1.15, seed: 300 + idx * 17 });
            const tuft = makeMesh(`moss_tuft_${idx + 1}`, mGeo, matMoss);
            tuft.position.set(m.x, m.y, m.z);
            tuft.rotation.y = idx * 1.4;
            animGroup.add(tuft);
        });

        const pinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.13 * S, 0.055 * S, 0.012 * S, 1, 2.5));
        for (let pi = 0; pi < 3; pi++) {
            const pAng = 0.78 + pi * ((Math.PI * 2) / 3);
            const pin = makeMesh(`anchor_pin_${pi + 1}`, pinGeo, matHardware);
            pin.position.set(Math.cos(pAng) * (L.rCollar * 0.88), L.collarH + 0.03 * S, Math.sin(pAng) * (L.rCollar * 0.88));
            pin.rotation.y = -pAng;
            animGroup.add(pin);
        }
        pinGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, 0, L.rCollar + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.heroTipY + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider([bedrockMesh, rockShelf], { name: 'col_crystal_bedrock', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(heroSpike, { name: 'col_crystal_spire', type: 'capsule', parentNode: animGroup, layer: 'terrain' });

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