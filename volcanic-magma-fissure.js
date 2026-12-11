// Asset: volcanic_magma_fissure | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'volcanic_magma_fissure',
    name: 'Volcanic Magma Fissure',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_hazard', 'emissive_fissure', 'biome_landmark'],
    sceneTags: ['volcanic', 'lava', 'magma', 'fissure', 'basalt', 'obsidian', 'biome', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'ash_sulfuric', 'abyssal_plasma'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fissureWidth: { type: 'number', group: 'proportion', default: 0.48, min: 0.32, max: 0.68, step: 0.04 },
        spireHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.35, step: 0.05 },
        hasVentAndCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Magma Rift',
            values: { colorway: 'obsidian_magma', accentColor: '', fissureWidth: 0.48, spireHeight: 1.0, hasVentAndCrystals: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Narrow Basalt Crack',
            values: { colorway: 'obsidian_magma', accentColor: '', fissureWidth: 0.32, spireHeight: 0.65, hasVentAndCrystals: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Caldera Chasm',
            values: { colorway: 'obsidian_magma', accentColor: '', fissureWidth: 0.68, spireHeight: 1.35, hasVentAndCrystals: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Abyssal Night Eruption',
            values: { colorway: 'abyssal_plasma', accentColor: '#FF6B1A', fissureWidth: 0.56, spireHeight: 1.1, hasVentAndCrystals: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sulfuric Bare Ridge',
            values: { colorway: 'ash_sulfuric', accentColor: '#FFB82E', fissureWidth: 0.60, spireHeight: 1.2, hasVentAndCrystals: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['volcanic_obsidian_spire', 'volcanic_lava_geyser', 'volcanic_basalt_bridge', 'volcanic_ember_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect,
        mountPivotAtLocal, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'ash_sulfuric', 'abyssal_plasma'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fissureWidth = clamp(options.fissureWidth, 0.32, 0.68, 0.48);
    const spireHeight = clamp(options.spireHeight, 0.65, 1.35, 1.0);
    const hasVentAndCrystals = options.hasVentAndCrystals !== undefined ? Boolean(options.hasVentAndCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, fissureWidth, spireHeight, hasVentAndCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_magma: {
            basalt: '#353842',
            ash: '#555A66',
            obsidian: '#20232C',
            mineral: '#B8762E',
            crust: '#7E2416',
            magma: '#FF6B1A',
            crystal: '#FF9E2C'
        },
        ash_sulfuric: {
            basalt: '#434146',
            ash: '#6A656B',
            obsidian: '#2A282E',
            mineral: '#D4A838',
            crust: '#8E4A14',
            magma: '#FFAA1D',
            crystal: '#FFE047'
        },
        abyssal_plasma: {
            basalt: '#2A2E3B',
            ash: '#464D61',
            obsidian: '#181B26',
            mineral: '#74568C',
            crust: '#5C1B4E',
            magma: '#FF3B6B',
            crystal: '#FF75A0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const magmaHex = resolveHex(accentColor, pal.magma);
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        S,
        plinthW: (2.56 + fissureWidth * 0.75) * S,
        plinthH: 0.26 * S,
        plinthD: 2.38 * S,
        rimH: 0.12 * S,
        fissureW: fissureWidth * S,
        fissureHalfW: fissureWidth * 0.5 * S,
        shelfW: 1.04 * S,
        shelfH: 0.42 * S,
        shelfD: 1.98 * S,
        spireH: spireHeight * S,
        hasVentAndCrystals: hasVentAndCrystals ? 1 : 0
    });

    const matBasalt = makeMat('mat_volc_basalt', 'stone_mineral', {
        color: pal.basalt,
        roughness: 0.90,
        metalness: 0.03,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matAsh = makeMat('mat_volc_ash', 'secondary_trim', {
        color: pal.ash,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matObsidian = makeMat('mat_volc_obsidian', 'primary_surface', {
        color: pal.obsidian,
        roughness: 0.14,
        metalness: 0.24,
        hdrMetalness: 0.48
    });
    const matMineral = makeMat('mat_volc_mineral', 'secondary_trim', {
        color: pal.mineral,
        roughness: 0.78,
        metalness: 0.04,
        microKind: 'stone'
    });
    const matIron = makeMat('mat_volc_iron', 'metal_hardware', {
        color: '#3B414C',
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matMagmaCrust = makeMat('mat_volc_magma_crust', 'emissive_core', {
        color: pal.crust,
        roughness: 0.58,
        metalness: 0.04,
        emissive: pal.crust,
        emissiveIntensity: nightMode ? 0.72 : 0.22,
        dayEmissive: pal.crust,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.crust,
        nightEmissiveIntensity: 0.72
    });
    const matMagmaCore = makeMat('mat_volc_magma_core', 'emissive_core', {
        color: magmaHex,
        roughness: 0.16,
        metalness: 0.05,
        emissive: magmaHex,
        emissiveIntensity: nightMode ? 1.80 : 0.75,
        dayEmissive: magmaHex,
        dayEmissiveIntensity: 0.75,
        nightEmissive: magmaHex,
        nightEmissiveIntensity: 1.80,
        nightUseAccent: true
    });
    const matCrystal = makeMat('mat_volc_crystal', 'emissive_core', {
        color: crystalHex,
        roughness: 0.12,
        metalness: 0.16,
        emissive: crystalHex,
        emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: crystalHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: crystalHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerMaterialEffect(matMagmaCore, {
        scrollUV: [0, 0.12],
        pulseHz: 0.45,
        pulseAmpRange: [0.85, 1.25]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const mHex = rHex(applied.accentColor, p.magma);
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_volc_basalt) matByName.mat_volc_basalt.color.set(p.basalt);
        if (matByName.mat_volc_ash) matByName.mat_volc_ash.color.set(p.ash);
        if (matByName.mat_volc_obsidian) matByName.mat_volc_obsidian.color.set(p.obsidian);
        if (matByName.mat_volc_mineral) matByName.mat_volc_mineral.color.set(p.mineral);
        if (matByName.mat_volc_magma_crust) {
            matByName.mat_volc_magma_crust.color.set(p.crust);
            setDayEmissive(matByName.mat_volc_magma_crust, p.crust, 0.22);
            setNightEmissive(matByName.mat_volc_magma_crust, p.crust, 0.72);
        }
        if (matByName.mat_volc_magma_core) {
            matByName.mat_volc_magma_core.color.set(mHex);
            setDayEmissive(matByName.mat_volc_magma_core, mHex, 0.75);
            setNightEmissive(matByName.mat_volc_magma_core, mHex, 1.80);
        }
        if (matByName.mat_volc_crystal) {
            matByName.mat_volc_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_volc_crystal, cHex, 0.30);
            setNightEmissive(matByName.mat_volc_crystal, cHex, 1.35);
        }
    });

    // 1. Stepped Volcanic Basalt Plinth
    const plinthBase = markNamedPart(makeMesh(
        'fissure_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.4, 0.94)),
        matBasalt
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthRim = makeMesh(
        'fissure_plinth_rim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.18 * S, L.rimH, L.plinthD - 0.18 * S, 0.08 * S, 2, 2.45, 0.96)),
        matAsh
    );
    plinthRim.position.set(0, L.plinthH + L.rimH * 0.5 - 0.03 * S, 0);
    animGroup.add(plinthRim);

    const deckY = L.plinthH + L.rimH - 0.03 * S;

    // 2. Molten Magma Channel Bed & Scorched Crust Rim
    const magmaBed = markNamedPart(makeMesh(
        'magma_channel_bed',
        makeRoundedBox(L.fissureW + 0.24 * S, 0.14 * S, L.plinthD - 0.30 * S, 0.04 * S, 2, 2.5),
        matMagmaCore,
        false
    ));
    magmaBed.position.set(0, deckY + 0.04 * S, 0);
    animGroup.add(magmaBed);

    const magmaLipGeo = makeRoundedBox(0.14 * S, 0.18 * S, L.plinthD - 0.34 * S, 0.04 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const lip = makeMesh(`magma_crust_lip_${sgn > 0 ? 'l' : 'r'}`, magmaLipGeo, matMagmaCrust);
        lip.position.set(sgn * (L.fissureHalfW + 0.05 * S), deckY + 0.07 * S, 0);
        animGroup.add(lip);
    }
    magmaLipGeo.dispose();

    // 3. Split Tectonic Basalt Shelves (Left +X & Right -X via makeImplicitBlob -> makeFaceted)
    const shelfOffsetX = L.fissureHalfW + 0.54 * S;
    const shelfGeoL = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0.02 * S, 0.16 * S, 0.04 * S], rx: 0.56 * S, ry: 0.28 * S, rz: 0.88 * S },
        { op: 'add', pos: [0.14 * S, 0.26 * S, -0.34 * S], rx: 0.44 * S, ry: 0.30 * S, rz: 0.46 * S },
        { op: 'add', pos: [-0.06 * S, 0.18 * S, 0.46 * S], rx: 0.38 * S, ry: 0.22 * S, rz: 0.42 * S },
        { op: 'sub', pos: [-0.46 * S, 0.20 * S, 0.05 * S], r: 0.30 * S }
    ], { resolution: 18, blend: 0.18, noiseAmp: 0.025, noiseFreq: 2.6, seed: 101 })));
    const shelfL = markNamedPart(makeMesh('basalt_shelf_l', shelfGeoL, matBasalt));
    shelfL.position.set(shelfOffsetX, deckY + 0.04 * S, -0.02 * S);
    animGroup.add(shelfL);

    const shelfGeoR = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [-0.02 * S, 0.16 * S, -0.02 * S], rx: 0.54 * S, ry: 0.26 * S, rz: 0.86 * S },
        { op: 'add', pos: [-0.14 * S, 0.24 * S, 0.32 * S], rx: 0.42 * S, ry: 0.28 * S, rz: 0.44 * S },
        { op: 'add', pos: [0.04 * S, 0.16 * S, -0.48 * S], rx: 0.36 * S, ry: 0.22 * S, rz: 0.40 * S },
        { op: 'sub', pos: [0.46 * S, 0.20 * S, -0.06 * S], r: 0.28 * S }
    ], { resolution: 18, blend: 0.18, noiseAmp: 0.025, noiseFreq: 2.6, seed: 202 })));
    const shelfR = markNamedPart(makeMesh('basalt_shelf_r', shelfGeoR, matBasalt));
    shelfR.position.set(-shelfOffsetX, deckY + 0.04 * S, 0.02 * S);
    animGroup.add(shelfR);

    // 4. Sinuous Molten Magma Veins & Cooled Obsidian Rafts
    const veinSpecs = [
        {
            name: 'magma_vein_front',
            pts: [[0, deckY + 0.10 * S, 0.15 * S], [0.05 * S, deckY + 0.11 * S, 0.55 * S], [-0.04 * S, deckY + 0.09 * S, 0.92 * S]],
            radii: [0.11 * S, 0.09 * S, 0.06 * S]
        },
        {
            name: 'magma_vein_rear',
            pts: [[0, deckY + 0.10 * S, -0.12 * S], [-0.05 * S, deckY + 0.11 * S, -0.52 * S], [0.04 * S, deckY + 0.09 * S, -0.88 * S]],
            radii: [0.11 * S, 0.085 * S, 0.055 * S]
        },
        {
            name: 'magma_vein_branch_l',
            pts: [[0.06 * S, deckY + 0.11 * S, 0.22 * S], [L.fissureHalfW + 0.16 * S, deckY + 0.14 * S, 0.34 * S], [L.fissureHalfW + 0.42 * S, deckY + 0.12 * S, 0.48 * S]],
            radii: [0.065 * S, 0.048 * S, 0.028 * S]
        }
    ];
    for (const v of veinSpecs) {
        const vGeo = makeTaperedTube(v.pts, v.radii, 12, 8, { profile: 'ribbon', aspect: 0.42, normalHint: [0, 1, 0], capEnds: true });
        const vMesh = makeMesh(v.name, vGeo, matMagmaCore, false);
        animGroup.add(vMesh);
    }

    const raftGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.42, scaleZ: 1.45, seed: 33 })));
    for (const [ri, rx, rz, ry] of [
        [1, 0.02 * S, 0.46 * S, 0.35],
        [2, -0.03 * S, -0.42 * S, -0.48]
    ]) {
        const raft = makeMesh(`obsidian_raft_${ri}`, raftGeo, matObsidian);
        raft.position.set(rx, deckY + 0.11 * S, rz);
        raft.rotation.y = ry;
        animGroup.add(raft);
    }
    raftGeo.dispose();

    // 5. Central Beacon Core Pivot (Zeroed Rest Pose per static_diorama)
    const beaconCore = mountPivotAtLocal('beacon_core', animGroup, [0, deckY + 0.10 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    });
    const coreDomeGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.05, scaleY: 0.62, scaleZ: 1.25, seed: 77 });
    const coreDome = markNamedPart(makeMesh('magma_core_dome', coreDomeGeo, matMagmaCore, false));
    coreDome.position.set(0, 0.02 * S, 0);
    beaconCore.add(coreDome);

    // 6. Hexagonal Columnar Basalt Spires (Flanking Left & Right Ridges)
    const makeHexPoints = (rHex) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
            pts.push([Math.cos(a) * rHex, Math.sin(a) * rHex]);
        }
        return pts;
    };

    const columnGroupL = [];
    const columnGroupR = [];
    const columnSpecs = [
        // Left ridge (+X)
        { name: 'basalt_col_l_1', side: 'l', x: shelfOffsetX + 0.18 * S, z: -0.46 * S, r: 0.19 * S, h: 1.08 * L.spireH, mat: matObsidian, tiltX: -0.04, tiltZ: -0.05 },
        { name: 'basalt_col_l_2', side: 'l', x: shelfOffsetX + 0.34 * S, z: -0.18 * S, r: 0.15 * S, h: 0.82 * L.spireH, mat: matBasalt, tiltX: 0.03, tiltZ: -0.06 },
        { name: 'basalt_col_l_3', side: 'l', x: shelfOffsetX + 0.04 * S, z: -0.68 * S, r: 0.14 * S, h: 0.70 * L.spireH, mat: matAsh, tiltX: -0.05, tiltZ: 0.03 },
        { name: 'basalt_col_l_4', side: 'l', x: shelfOffsetX + 0.24 * S, z: 0.22 * S, r: 0.13 * S, h: 0.56 * L.spireH, mat: matBasalt, tiltX: 0.04, tiltZ: -0.04 },
        // Right ridge (-X)
        { name: 'basalt_col_r_1', side: 'r', x: -(shelfOffsetX + 0.16 * S), z: 0.36 * S, r: 0.18 * S, h: 0.96 * L.spireH, mat: matObsidian, tiltX: 0.04, tiltZ: 0.05 },
        { name: 'basalt_col_r_2', side: 'r', x: -(shelfOffsetX + 0.30 * S), z: 0.08 * S, r: 0.15 * S, h: 0.74 * L.spireH, mat: matBasalt, tiltX: -0.03, tiltZ: 0.06 },
        { name: 'basalt_col_r_3', side: 'r', x: -(shelfOffsetX + 0.12 * S), z: -0.34 * S, r: 0.16 * S, h: 0.64 * L.spireH, mat: matAsh, tiltX: -0.04, tiltZ: 0.03 },
        { name: 'basalt_col_r_4', side: 'r', x: -(shelfOffsetX + 0.28 * S), z: -0.58 * S, r: 0.13 * S, h: 0.48 * L.spireH, mat: matBasalt, tiltX: -0.05, tiltZ: 0.04 }
    ];

    for (const c of columnSpecs) {
        const clampedX = Math.max(-L.plinthW * 0.44 + c.r, Math.min(L.plinthW * 0.44 - c.r, c.x));
        const clampedZ = Math.max(-L.plinthD * 0.44 + c.r, Math.min(L.plinthD * 0.44 - c.r, c.z));
        const colGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPoints(c.r), c.h, 0.022 * S, {
            axis: 'y',
            cornerRadius: 0.018 * S,
            bevelSegments: 2
        }));
        const colMesh = markNamedPart(makeMesh(c.name, colGeo, c.mat));
        colMesh.position.set(clampedX, deckY + c.h * 0.5 - 0.04 * S, clampedZ);
        colMesh.rotation.set(c.tiltX, (rand() - 0.5) * 0.4, c.tiltZ);
        animGroup.add(colMesh);
        if (c.side === 'l') columnGroupL.push(colMesh);
        else columnGroupR.push(colMesh);
    }

    // 7. Molten Lava Blister Bubbles & Scattered Volcanic Rocks (Clamped inside plinth)
    const bubbleGeo = makeSmoothBlob(0.075 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 55 });
    for (const [bi, bx, bz, bs] of [
        [1, -0.06 * S, 0.24 * S, 1.0],
        [2, 0.08 * S, -0.22 * S, 0.85],
        [3, 0.03 * S, 0.74 * S, 0.78],
        [4, -0.05 * S, -0.70 * S, 0.90]
    ]) {
        const bub = makeMesh(`magma_bubble_${bi}`, bubbleGeo, matMagmaCore, false);
        bub.position.set(bx, deckY + 0.11 * S, bz);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.18, scaleY: 0.78, scaleZ: 1.05, seed: 88 })));
    for (const [ri, rx, rz, rs, mat] of [
        [1, shelfOffsetX - 0.12 * S, 0.76 * S, 0.95, matAsh],
        [2, -(shelfOffsetX - 0.08 * S), 0.78 * S, 0.82, matBasalt],
        [3, shelfOffsetX + 0.28 * S, 0.62 * S, 0.74, matMineral],
        [4, -(shelfOffsetX + 0.22 * S), -0.78 * S, 0.88, matAsh],
        [5, shelfOffsetX - 0.18 * S, -0.82 * S, 0.76, matMineral]
    ]) {
        const cx = Math.max(-L.plinthW * 0.42, Math.min(L.plinthW * 0.42, rx));
        const cz = Math.max(-L.plinthD * 0.42, Math.min(L.plinthD * 0.42, rz));
        const b = makeMesh(`volc_boulder_${ri}`, boulderGeo, mat);
        b.position.set(cx, deckY + 0.08 * S * rs, cz);
        b.scale.setScalar(rs);
        b.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(b);
    }
    boulderGeo.dispose();

    // 8. Structure Knob: Asymmetric Fumarole Vent Chimney + Ember Crystal Cluster + Carved Rune Marker
    if (hasVentAndCrystals) {
        // 8a. Asymmetric Fumarole Vent Chimney (Left-Rear +X, -Z)
        const ventX = Math.min(L.plinthW * 0.36, shelfOffsetX + 0.10 * S);
        const ventZ = -0.14 * S;
        const ventH = 0.52 * L.spireH;
        const ventGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.28 * S, 0],
            [0.25 * S, ventH * 0.25],
            [0.19 * S, ventH * 0.72],
            [0.22 * S, ventH * 0.90],
            [0.17 * S, ventH],
            [0.10 * S, ventH * 0.88],
            [0, ventH * 0.84]
        ], 10));
        const ventMesh = markNamedPart(makeMesh('fumarole_vent_chimney', ventGeo, matAsh));
        ventMesh.position.set(ventX, deckY + 0.14 * S, ventZ);
        ventMesh.rotation.set(-0.04, 0.25, -0.05);
        animGroup.add(ventMesh);

        const throatGeo = makeSmoothBlob(0.10 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.48, scaleZ: 1.0, seed: 41 });
        const throatMesh = makeMesh('fumarole_throat_glow', throatGeo, matMagmaCore, false);
        throatMesh.position.set(ventX, deckY + 0.14 * S + ventH * 0.86, ventZ);
        animGroup.add(throatMesh);

        const sulfurCollarGeo = makeLatheProfile([
            [0, 0],
            [0.31 * S, 0],
            [0.28 * S, 0.08 * S],
            [0.23 * S, 0.11 * S],
            [0, 0.11 * S]
        ], 10);
        const sulfurCollar = makeMesh('fumarole_sulfur_collar', sulfurCollarGeo, matMineral);
        sulfurCollar.position.set(ventX, deckY + 0.12 * S, ventZ);
        animGroup.add(sulfurCollar);

        // 8b. Asymmetric Obsidian & Ember Crystal Cluster (Right-Front -X, +Z)
        const crysBaseX = Math.max(-L.plinthW * 0.36, -(shelfOffsetX - 0.02 * S));
        const crysBaseZ = 0.56 * S;
        const crystalSpecs = [
            { name: 'ember_crystal_1', dx: 0, dz: 0, r: 0.085 * S, h: 0.44 * L.spireH, rx: 0.14, rz: 0.18 },
            { name: 'ember_crystal_2', dx: -0.11 * S, dz: -0.06 * S, r: 0.065 * S, h: 0.32 * L.spireH, rx: -0.12, rz: 0.32 },
            { name: 'ember_crystal_3', dx: 0.09 * S, dz: 0.07 * S, r: 0.055 * S, h: 0.26 * L.spireH, rx: 0.26, rz: -0.16 }
        ];
        for (const cr of crystalSpecs) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0],
                [cr.r * 0.85, 0],
                [cr.r, cr.h * 0.62],
                [cr.r * 0.45, cr.h * 0.86],
                [0, cr.h]
            ], 6)));
            const cMesh = markNamedPart(makeMesh(cr.name, cGeo, matCrystal));
            cMesh.position.set(crysBaseX + cr.dx, deckY + 0.14 * S, crysBaseZ + cr.dz);
            cMesh.rotation.set(cr.rx, rand() * Math.PI, cr.rz);
            animGroup.add(cMesh);
        }

        // 8c. Carved Volcanic Boundary Marker Stone + 512px Tectonic Rune Decal
        const markerX = Math.min(L.plinthW * 0.34, shelfOffsetX + 0.02 * S);
        const markerZ = 0.68 * S;
        const markerStone = markNamedPart(makeMesh(
            'volc_rune_marker',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.48 * S, 0.22 * S, 0.035 * S, 2, 2.5, 0.90)),
            matObsidian
        ));
        markerStone.position.set(markerX, deckY + 0.22 * S, markerZ);
        markerStone.rotation.y = -0.22;
        animGroup.add(markerStone);

        const markerBand = makeMesh(
            'volc_marker_iron_band',
            makeRoundedBox(0.40 * S, 0.06 * S, 0.25 * S, 0.015 * S, 1, 2.5),
            matIron
        );
        markerBand.position.set(markerX, deckY + 0.06 * S, markerZ);
        markerBand.rotation.y = -0.22;
        animGroup.add(markerBand);

        const runeDecalMat = makeCanvasDecal('mat_volc_rune_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#1E2028';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
            ctx2d.fill();

            ctx2d.strokeStyle = magmaHex;
            ctx2d.lineWidth = w * 0.045;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
            ctx2d.stroke();

            ctx2d.strokeStyle = crystalHex;
            ctx2d.lineWidth = w * 0.035;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.20);
            ctx2d.lineTo(w * 0.72, h * 0.68);
            ctx2d.lineTo(w * 0.28, h * 0.68);
            ctx2d.closePath();
            ctx2d.stroke();

            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.34);
            ctx2d.lineTo(w * 0.44, h * 0.52);
            ctx2d.lineTo(w * 0.56, h * 0.54);
            ctx2d.lineTo(w * 0.5, h * 0.76);
            ctx2d.stroke();
        }, {
            width: 512,
            height: 512,
            clipCircle: true,
            roughness: 0.28,
            metalness: 0.12,
            emissive: magmaHex,
            emissiveIntensity: nightMode ? 1.15 : 0.32,
            dayEmissive: magmaHex,
            dayEmissiveIntensity: 0.32,
            nightEmissive: magmaHex,
            nightEmissiveIntensity: 1.15,
            nightUseAccent: true
        });
        mountSurfaceDecal('volc_marker_rune_face', markerStone, runeDecalMat, [0.24 * S, 0.24 * S], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.005 * S,
            offsetUV: [0, 0.02 * S],
            parent: animGroup
        });
    }

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, deckY + 0.04 * S, L.plinthD * 0.5 + 0.06 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('tile_center', animGroup, [0, deckY + 0.16 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_impact']
    });

    addAutoCollider([plinthBase, plinthRim, shelfL, shelfR], {
        name: 'col_fissure_terrain_base',
        type: 'box',
        parentNode: animGroup,
        layer: 'terrain'
    });
    addAutoCollider(columnGroupL, {
        name: 'col_basalt_ridge_l',
        type: 'box',
        parentNode: animGroup,
        layer: 'terrain'
    });
    addAutoCollider(columnGroupR, {
        name: 'col_basalt_ridge_r',
        type: 'box',
        parentNode: animGroup,
        layer: 'terrain'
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