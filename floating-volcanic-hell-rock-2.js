// Asset: floating_volcanic_hell_rock | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'floating_volcanic_hell_rock',
    name: 'Floating Volcanic Hell Rock',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floating_island', 'volcanic_terrain', 'lava_fissures', 'night_glow'],
    sceneTags: ['volcanic', 'hell', 'rock', 'floating', 'lava', 'obsidian', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hellfire_obsidian', options: ['hellfire_obsidian', 'brimstone_ash', 'abyssal_void'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        islandWidth: { type: 'number', group: 'proportion', default: 2.6, min: 2.0, max: 3.2, step: 0.2 },
        spikeCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasRunicChainRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hellfire Obsidian', values: { colorway: 'hellfire_obsidian', accentColor: '', islandWidth: 2.6, spikeCount: 5, hasRunicChainRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Brimstone Shard', values: { colorway: 'brimstone_ash', accentColor: '', islandWidth: 2.0, spikeCount: 3, hasRunicChainRing: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Cataclysm Crag', values: { colorway: 'hellfire_obsidian', accentColor: '#FF4500', islandWidth: 3.2, spikeCount: 7, hasRunicChainRing: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Abyssal Eruption', values: { colorway: 'abyssal_void', accentColor: '#FF3B6B', islandWidth: 2.8, spikeCount: 6, hasRunicChainRing: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Unbound Basalt', values: { colorway: 'brimstone_ash', accentColor: '#FF9E2C', islandWidth: 2.4, spikeCount: 4, hasRunicChainRing: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['volcanic_obsidian_monolith', 'hellfire_lava_brazier', 'basalt_bridge_span', 'magma_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hellfire_obsidian', 'brimstone_ash', 'abyssal_void'], 'hellfire_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const islandWidth = clamp(options.islandWidth, 2.0, 3.2, 2.6);
    const spikeCount = clampInt(options.spikeCount, 3, 7, 5);
    const hasRunicChainRing = options.hasRunicChainRing !== undefined ? Boolean(options.hasRunicChainRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, islandWidth, spikeCount, hasRunicChainRing, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hellfire_obsidian: { basalt: '#2E3038', ash: '#49454C', obsidian: '#1B1D24', iron: '#383C45', brass: '#C98E3A', magma: '#FF5A1F' },
        brimstone_ash: { basalt: '#3E3834', ash: '#5C5046', obsidian: '#262022', iron: '#433F42', brass: '#D4A24C', magma: '#FF9E2C' },
        abyssal_void: { basalt: '#252334', ash: '#3C3752', obsidian: '#151322', iron: '#302E3D', brass: '#9E78C9', magma: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.hellfire_obsidian;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const rIsland = islandWidth * 0.5 * S;
    const L = strictLayout({
        S,
        rIsland,
        bodyCenterY: 1.52 * S,
        plateauY: 2.02 * S,
        plateauH: 0.24 * S,
        rCrater: rIsland * 0.44,
        rootTipY: 0.0,
        bellyY: 0.88 * S,
        rRing: rIsland * 1.18,
        ringY: 1.24 * S,
        coreY: 2.74 * S,
        spikeCount,
        hasRunicChainRing
    });

    const matBasalt = makeMat('mat_volcanic_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matAsh = makeMat('mat_scorched_ash', 'primary_surface', {
        color: pal.ash, roughness: 0.84, metalness: 0.02, microKind: 'stone'
    });
    const matObsidian = makeMat('mat_obsidian_glass', 'secondary_trim', {
        color: pal.obsidian, roughness: 0.22, metalness: 0.36, hdrMetalness: 0.68
    });
    const matIron = makeMat('mat_hell_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_brass_rune', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matMagma = makeMat('mat_magma_lava', 'emissive_core', {
        color: magmaHex, roughness: 0.14, metalness: 0.08,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.65 : 0.65,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.65,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.55, pulseAmpRange: [0.84, 1.16] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hellfire_obsidian;
        const mHex = rHex(applied.accentColor, p.magma);
        if (matByName.mat_volcanic_basalt) matByName.mat_volcanic_basalt.color.set(p.basalt);
        if (matByName.mat_scorched_ash) matByName.mat_scorched_ash.color.set(p.ash);
        if (matByName.mat_obsidian_glass) matByName.mat_obsidian_glass.color.set(p.obsidian);
        if (matByName.mat_hell_iron) matByName.mat_hell_iron.color.set(p.iron);
        if (matByName.mat_brass_rune) matByName.mat_brass_rune.color.set(p.brass);
        if (matByName.mat_magma_lava) {
            matByName.mat_magma_lava.color.set(mHex);
            setDayEmissive(matByName.mat_magma_lava, mHex, 0.65);
            setNightEmissive(matByName.mat_magma_lava, mHex, 1.65);
        }
    });

    // Primary Mass: Sculpted inverted volcanic crag via makeImplicitBlob -> makeFaceted -> bakeConvexEdgeHighlight
    const rockPrims = [
        { op: 'add', pos: [0, L.bodyCenterY + 0.14 * S, 0], rx: L.rIsland * 0.96, ry: 0.52 * S, rz: L.rIsland * 0.92 },
        { op: 'add', pos: [L.rIsland * 0.34, L.bodyCenterY + 0.04 * S, -L.rIsland * 0.18], rx: L.rIsland * 0.54, ry: 0.44 * S, rz: L.rIsland * 0.52 },
        { op: 'add', pos: [-L.rIsland * 0.32, L.bodyCenterY + 0.06 * S, L.rIsland * 0.22], rx: L.rIsland * 0.52, ry: 0.42 * S, rz: L.rIsland * 0.48 },
        { op: 'add', a: [0, L.bodyCenterY - 0.05 * S, 0], b: [0.05 * S, L.bellyY - 0.18 * S, -0.04 * S], r0: L.rIsland * 0.64, r1: 0.28 * S },
        { op: 'add', a: [L.rIsland * 0.30, L.bodyCenterY - 0.08 * S, L.rIsland * 0.20], b: [L.rIsland * 0.42, L.bellyY + 0.04 * S, L.rIsland * 0.26], r0: 0.34 * S, r1: 0.15 * S },
        { op: 'add', a: [-L.rIsland * 0.34, L.bodyCenterY - 0.10 * S, -L.rIsland * 0.22], b: [-L.rIsland * 0.40, L.bellyY + 0.02 * S, -L.rIsland * 0.26], r0: 0.32 * S, r1: 0.14 * S },
        { op: 'sub', pos: [0, L.plateauY + 0.16 * S, 0], rx: L.rCrater * 1.02, ry: 0.30 * S, rz: L.rCrater * 0.96 },
        { op: 'sub', pos: [L.rIsland * 0.56, L.bodyCenterY - 0.28 * S, L.rIsland * 0.40], r: 0.28 * S },
        { op: 'sub', pos: [-L.rIsland * 0.54, L.bodyCenterY - 0.30 * S, -L.rIsland * 0.36], r: 0.26 * S }
    ];
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob(rockPrims, {
        resolution: 22, blend: 0.18 * S, noiseAmp: 0.045 * S, noiseFreq: 2.3, creaseAO: 0.26, seed: 71
    })), 0.14, 0.22);
    const mainRock = markNamedPart(makeMesh('hell_rock_mass', rockGeo, matBasalt));
    animGroup.add(mainRock);

    // Central downward stalactite spire reaching y = 0 for clean bottom-center grounding
    const rootStalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.04 * S, 0.04 * S],
        [0.14 * S, 0.32 * S],
        [0.26 * S, 0.68 * S],
        [0.34 * S, 0.98 * S],
        [0, 1.02 * S]
    ], 7)), 0.12, 0.20);
    const rootStal = markNamedPart(makeMesh('hell_root_stalactite', rootStalGeo, matBasalt));
    rootStal.position.set(0.03 * S, L.rootTipY, -0.02 * S);
    animGroup.add(rootStal);

    // Terraced volcanic basalt plateau shelf on top
    const plateauPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + 0.18;
        const rPt = L.rIsland * (0.86 + (i % 2 === 0 ? 0.09 : -0.04));
        plateauPts.push([Math.cos(ang) * rPt, Math.sin(ang) * rPt]);
    }
    const plateauGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plateauPts, L.plateauH, 0.045 * S, {
        axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2
    }), 0.12, 0.20);
    const plateauMesh = markNamedPart(makeMesh('hell_plateau_ledge', plateauGeo, matAsh));
    plateauMesh.position.set(0, L.plateauY - L.plateauH * 0.35, 0);
    animGroup.add(plateauMesh);

    // Sculpted obsidian crater rim & recessed molten caldera pool
    const rimPts = [];
    const rimHole = [];
    for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2;
        const rOut = L.rCrater * (1.28 + (i % 2 === 0 ? 0.08 : -0.03));
        const rIn = L.rCrater * 0.86;
        rimPts.push([Math.cos(ang) * rOut, Math.sin(ang) * rOut]);
        rimHole.push([Math.cos(ang) * rIn, Math.sin(ang) * rIn]);
    }
    const craterRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimPts, 0.18 * S, 0.03 * S, {
        axis: 'y', cornerRadius: 0.04 * S, bevelSegments: 2, holes: [rimHole]
    }), 0.14, 0.20);
    const craterRim = markNamedPart(makeMesh('hell_crater_rim', craterRimGeo, matBasalt));
    craterRim.position.set(0, L.plateauY + 0.08 * S, 0);
    animGroup.add(craterRim);

    const lavaPoolGeo = makeLatheProfile([
        [0, 0],
        [L.rCrater * 0.90, 0],
        [L.rCrater * 0.88, 0.08 * S],
        [0, 0.10 * S]
    ], 14);
    const lavaPool = markNamedPart(makeMesh('hell_caldera_pool', lavaPoolGeo, matMagma, false));
    lavaPool.position.set(0, L.plateauY + 0.04 * S, 0);
    animGroup.add(lavaPool);

    // Floating cooled basalt crust plates inside the caldera
    for (const [ci, cx, cz, rCrust, ry] of [
        [1, -0.14 * S, 0.10 * S, 0.14 * S, 0.4],
        [2, 0.18 * S, -0.12 * S, 0.11 * S, 1.3],
        [3, 0.06 * S, 0.18 * S, 0.09 * S, 2.2]
    ]) {
        const crustGeo = makeFaceted(makeRoundedBox(rCrust * 1.9, 0.055 * S, rCrust * 1.5, 0.015 * S, 1, 2.2));
        const crust = makeMesh(`magma_crust_${ci}`, crustGeo, matBasalt);
        crust.position.set(cx, L.plateauY + 0.135 * S, cz);
        crust.rotation.set(0.04, ry, -0.03);
        animGroup.add(crust);
    }

    // Glowing magma belly core tucked under the rock waist
    const bellyCoreGeo = makeFaceted(makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.1, seed: 19 }));
    const bellyCore = markNamedPart(makeMesh('belly_magma_core', bellyCoreGeo, matMagma, false));
    bellyCore.position.set(0, L.bellyY + 0.14 * S, 0);
    animGroup.add(bellyCore);

    // Glowing lava fissure veins running down the crag flanks
    for (let v = 0; v < 4; v++) {
        const ang = (v / 4) * Math.PI * 2 + 0.55;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const veinPts = [
            [ca * L.rCrater * 0.85, L.plateauY + 0.06 * S, sa * L.rCrater * 0.85],
            [ca * L.rIsland * 0.72, L.plateauY - 0.14 * S, sa * L.rIsland * 0.72],
            [ca * L.rIsland * 0.84, L.bodyCenterY - 0.06 * S, sa * L.rIsland * 0.84],
            [ca * L.rIsland * 0.52, L.bellyY + 0.18 * S, sa * L.rIsland * 0.52]
        ];
        const veinGeo = makeTaperedTube(veinPts, [0.055 * S, 0.045 * S, 0.035 * S, 0.022 * S], 10, 6);
        const vein = makeMesh(`lava_vein_${v + 1}`, veinGeo, matMagma, false);
        animGroup.add(vein);
    }

    // Hero Asymmetric Focal Accent 1: Sweeping Volcanic Obsidian Horn-Arch (+X, -Z)
    const hornBaseX = L.rIsland * 0.56, hornBaseZ = -L.rIsland * 0.42;
    const hornPts = [
        [hornBaseX, L.plateauY - 0.08 * S, hornBaseZ],
        [hornBaseX + 0.24 * S, L.plateauY + 0.42 * S, hornBaseZ - 0.12 * S],
        [hornBaseX + 0.16 * S, L.plateauY + 0.94 * S, hornBaseZ - 0.04 * S],
        [hornBaseX - 0.16 * S, L.plateauY + 1.24 * S, hornBaseZ + 0.10 * S]
    ];
    const hornGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(hornPts, [0.22 * S, 0.17 * S, 0.11 * S, 0.025 * S], 10, 6)), 0.16, 0.22);
    const heroHorn = markNamedPart(makeMesh('hero_obsidian_horn_main', hornGeo, matObsidian));
    animGroup.add(heroHorn);

    const subHornPts = [
        [hornBaseX - 0.18 * S, L.plateauY - 0.06 * S, hornBaseZ - 0.18 * S],
        [hornBaseX - 0.10 * S, L.plateauY + 0.38 * S, hornBaseZ - 0.30 * S],
        [hornBaseX + 0.06 * S, L.plateauY + 0.68 * S, hornBaseZ - 0.26 * S]
    ];
    const subHornGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(subHornPts, [0.14 * S, 0.095 * S, 0.02 * S], 8, 6)), 0.16, 0.22);
    animGroup.add(makeMesh('hero_obsidian_horn_sub', subHornGeo, matObsidian));

    // Hero Asymmetric Focal Accent 2: Hell-Rune Basalt Stele (-X, +Z) with 512px Canvas Decal
    const steleMesh = markNamedPart(makeMesh('hell_rune_stele', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.72 * S, 0.18 * S, 0.03 * S, 2, 2.3, 0.86)), matObsidian));
    steleMesh.position.set(-L.rIsland * 0.56, L.plateauY + 0.32 * S, L.rIsland * 0.44);
    steleMesh.rotation.set(-0.08, 0.42, 0.06);
    animGroup.add(steleMesh);

    const runeDecalMat = makeCanvasDecal('mat_hell_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = magmaHex;
        ctx2d.fillStyle = magmaHex;
        ctx2d.lineWidth = w * 0.048;
        ctx2d.lineJoin = 'round';
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.12);
        ctx2d.lineTo(w * 0.78, h * 0.44);
        ctx2d.lineTo(w * 0.5, h * 0.88);
        ctx2d.lineTo(w * 0.22, h * 0.44);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.5, h * 0.74);
        ctx2d.moveTo(w * 0.32, h * 0.46);
        ctx2d.lineTo(w * 0.68, h * 0.46);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.46, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, roughness: 0.20, metalness: 0.10,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.55 : 0.55,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.55,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    mountSurfaceDecal('hell_stele_sigil', steleMesh, runeDecalMat, [0.28 * S, 0.44 * S], {
        face: '+z', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Structure Knob 1 (`spikeCount`): Obsidian rim spires, under-stalactites, and levitating volcanic shards
    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.14 * S, 0.02 * S],
        [0.11 * S, 0.28 * S],
        [0.05 * S, 0.54 * S],
        [0, 0.68 * S]
    ], 5)), 0.14, 0.20);
    const underSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.03 * S, 0.06 * S],
        [0.11 * S, 0.34 * S],
        [0.16 * S, 0.58 * S],
        [0, 0.62 * S]
    ], 5)), 0.12, 0.20);
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.16 * S, {
        wSeg: 7, hSeg: 6, amp: 0.22, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.95, seed: 37
    })), 0.14, 0.22);

    for (let i = 0; i < L.spikeCount; i++) {
        const ang = (i / L.spikeCount) * Math.PI * 2 + 0.32;
        const ca = Math.cos(ang), sa = Math.sin(ang);

        // Rim obsidian spire embedded into upper crag
        const spire = makeMesh(`obsidian_spire_${i + 1}`, spireGeo, matObsidian);
        const sScale = 0.78 + (i % 3) * 0.22;
        spire.scale.set(sScale, sScale, sScale);
        spire.position.set(ca * L.rIsland * 0.74, L.plateauY - 0.06 * S, sa * L.rIsland * 0.74);
        spire.rotation.set(sa * 0.22, -ang, -ca * 0.22);
        animGroup.add(spire);

        // Underside basalt stalactite embedded into crag belly
        const uAng = ang + Math.PI / L.spikeCount;
        const uSpike = makeMesh(`under_stalactite_${i + 1}`, underSpikeGeo, matBasalt);
        const uScale = 0.75 + ((i + 1) % 3) * 0.20;
        uSpike.scale.set(uScale, uScale, uScale);
        uSpike.position.set(Math.cos(uAng) * L.rIsland * 0.44, L.bellyY - 0.24 * S, Math.sin(uAng) * L.rIsland * 0.44);
        uSpike.rotation.set((rand() - 0.5) * 0.14, uAng, (rand() - 0.5) * 0.14);
        animGroup.add(uSpike);

        // Orbiting levitating volcanic rock shard
        const oAng = ang + 0.26;
        const rOrbit = L.rIsland * (1.24 + (i % 2) * 0.16);
        const oY = L.bodyCenterY + ((i % 3) - 1) * 0.36 * S;
        const shard = makeMesh(`orbit_shard_${i + 1}`, shardGeo, i % 2 === 0 ? matBasalt : matObsidian);
        const shScale = 0.72 + (i % 3) * 0.24;
        shard.scale.set(shScale, shScale * 1.12, shScale);
        shard.position.set(Math.cos(oAng) * rOrbit, oY, Math.sin(oAng) * rOrbit);
        shard.rotation.set(0.35 * (i % 3), oAng + 0.6, -0.25 * ((i + 1) % 2));
        shard.userData.allowFloat = true;
        animGroup.add(shard);
    }
    spireGeo.dispose();
    underSpikeGeo.dispose();
    shardGeo.dispose();

    // Structure Knob 2 (`hasRunicChainRing`): Forged hell-iron containment ring, taut anchor chains & floating rune prisms
    if (L.hasRunicChainRing) {
        const ringPts = [];
        for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rRing, L.ringY, Math.sin(a) * L.rRing]);
        }
        const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.068 * S, 32, 8, {
            closed: true, profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0]
        }), 0.14, 0.22);
        const ironRing = markNamedPart(makeMesh('hell_iron_ring', ringGeo, matIron));
        ironRing.userData.allowFloat = true;
        animGroup.add(ironRing);

        const shackleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.20 * S, 0.16 * S, 0.03 * S, 1, 2.4));
        const prismGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.22 * S],
            [0.09 * S, 0],
            [0, 0.24 * S]
        ], 4)), 0.16, 0.22);

        for (let c = 0; c < 3; c++) {
            const cAng = (c / 3) * Math.PI * 2 + 0.15;
            const cc = Math.cos(cAng), cs = Math.sin(cAng);
            const pRock = [cc * L.rIsland * 0.68, L.bodyCenterY + 0.12 * S, cs * L.rIsland * 0.68];
            const pRing = [cc * L.rRing, L.ringY, cs * L.rRing];

            makeStrutBetween(`iron_chain_${c + 1}`, pRock, pRing, 0.036 * S, matIron, { parent: animGroup, embed: 0.04 * S });

            const shackle = makeMesh(`ring_shackle_${c + 1}`, shackleGeo, matBrass);
            shackle.position.set(pRing[0], pRing[1], pRing[2]);
            shackle.rotation.y = -cAng;
            shackle.userData.allowFloat = true;
            animGroup.add(shackle);

            // Floating runic prism perched above each ring shackle
            const prism = makeMesh(`rune_prism_${c + 1}`, prismGeo, matObsidian);
            prism.position.set(cc * (L.rRing + 0.08 * S), L.ringY + 0.44 * S, cs * (L.rRing + 0.08 * S));
            prism.rotation.y = cAng;
            prism.userData.allowFloat = true;
            animGroup.add(prism);

            const prismBand = makeMesh(`rune_prism_glow_${c + 1}`, makeRoundedBox(0.14 * S, 0.045 * S, 0.14 * S, 0.01 * S, 1, 2.4), matMagma, false);
            prismBand.position.set(cc * (L.rRing + 0.08 * S), L.ringY + 0.44 * S, cs * (L.rRing + 0.08 * S));
            prismBand.rotation.y = cAng + Math.PI * 0.25;
            prismBand.userData.allowFloat = true;
            animGroup.add(prismBand);
        }
        shackleGeo.dispose();
        prismGeo.dispose();
    }

    // Levitating Hell-Crystal Core on optional `beacon_core` pivot (zeroed rest pose)
    const corePivot = mountPivotAtLocal('beacon_core', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.04 * S, bobHz: 0.65 }
    });
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.34 * S],
        [0.18 * S, -0.04 * S],
        [0.16 * S, 0.12 * S],
        [0, 0.40 * S]
    ], 6)), 0.16, 0.22);
    const coreCrystal = markNamedPart(makeMesh('hell_core_crystal', coreCrystalGeo, matMagma, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    const collarPts = [];
    for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        collarPts.push([Math.cos(a) * 0.26 * S, 0.02 * S, Math.sin(a) * 0.26 * S]);
    }
    const coreCollar = makeMesh('hell_core_collar', makeTaperedTube(collarPts, 0.024 * S, 24, 6, { closed: true }), matBrass);
    coreCollar.rotation.set(0.32, 0, -0.24);
    coreCollar.userData.allowFloat = true;
    corePivot.add(coreCollar);

    // Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plateauY + 0.14 * S, L.rIsland * 0.72], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.coreY + 0.44 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, [0, L.bellyY - 0.12 * S, 0], [Math.PI, 0, 0], { accepts: ['vfx_impact', 'vfx_thruster'] });

    addAutoCollider([mainRock, plateauMesh, rootStal], { name: 'col_hell_rock_main', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(coreCrystal, { name: 'col_hell_core_crystal', type: 'sphere', parentNode: corePivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}