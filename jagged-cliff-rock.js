// Asset: jagged_cliff_rock | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (biome_rock_scatter) | Rig: static_diorama | Pivot: bottom-center
// Sculpted chiseled monolith with stratified ledges, jagged spires, talus scree, and optional alpine moss & mineral crystals.

export const meta = {
    id: 'jagged_cliff_rock',
    name: 'Jagged Cliff Rock',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_landmark', 'climbable_cover', 'equippable_sockets'],
    sceneTags: ['rock', 'cliff', 'jagged', 'nature', 'mountain', 'boulder', 'crag', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_granite', options: ['alpine_granite', 'canyon_redrock', 'obsidian_basalt', 'coastal_chalk'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cliffHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.2, max: 4.4, step: 0.2 },
        jaggedSpireCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasMossAndCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alpine Granite Crag', values: { colorway: 'alpine_granite', accentColor: '', cliffHeight: 3.2, jaggedSpireCount: 3, hasMossAndCrystals: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Chalk Outcrop', values: { colorway: 'coastal_chalk', accentColor: '', cliffHeight: 2.2, jaggedSpireCount: 1, hasMossAndCrystals: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Basalt Spire Peak', values: { colorway: 'obsidian_basalt', accentColor: '', cliffHeight: 4.4, jaggedSpireCount: 5, hasMossAndCrystals: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Crystal Crag', values: { colorway: 'obsidian_basalt', accentColor: '#00E5FF', cliffHeight: 3.4, jaggedSpireCount: 4, hasMossAndCrystals: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Redrock Mesa Pillar', values: { colorway: 'canyon_redrock', accentColor: '#FF9E2C', cliffHeight: 3.8, jaggedSpireCount: 2, hasMossAndCrystals: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mossy_boulder_cluster', 'alpine_pine_tree', 'stone_trail_cairn', 'mountain_waterfall_ledge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeImplicitBlob, makeSmoothBlob, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_granite', 'canyon_redrock', 'obsidian_basalt', 'coastal_chalk'], 'alpine_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cliffHeight = clamp(options.cliffHeight, 2.2, 4.4, 3.2);
    const jaggedSpireCount = clampInt(options.jaggedSpireCount, 1, 5, 3);
    const hasMossAndCrystals = options.hasMossAndCrystals !== undefined ? Boolean(options.hasMossAndCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cliffHeight, jaggedSpireCount, hasMossAndCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alpine_granite: { rock: '#7A828E', strata: '#525964', talus: '#6A6E74', moss: '#4E9442', mineral: '#B8C4D0', crystal: '#00E5FF' },
        canyon_redrock: { rock: '#B86446', strata: '#7E3E2B', talus: '#9E583D', moss: '#7E8E46', mineral: '#D4A24C', crystal: '#FF9E2C' },
        obsidian_basalt: { rock: '#484E5A', strata: '#2F343E', talus: '#3E434D', moss: '#3B7A57', mineral: '#9AA8B8', crystal: '#00E5FF' },
        coastal_chalk: { rock: '#C8C3B8', strata: '#948F84', talus: '#ABA599', moss: '#5AA44E', mineral: '#C2A878', crystal: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_granite;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        S,
        cliffH: cliffHeight * S,
        baseW: 3.15 * S,
        baseD: 2.75 * S,
        plinthH: 0.28 * S,
        coreW: 2.15 * S,
        coreD: 1.85 * S,
        spireCount: jaggedSpireCount,
        hasMossAndCrystals: hasMossAndCrystals ? 1 : 0
    });

    const matRock = makeMat('mat_cliff_primary', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle', aoBottom: 0.56, aoTop: 1.04
    });
    const matStrata = makeMat('mat_cliff_strata', 'secondary_trim', {
        color: pal.strata, roughness: 0.84, metalness: 0.04, microKind: 'stone',
        weathering: 'subtle', aoBottom: 0.52, aoTop: 1.02
    });
    const matTalus = makeMat('mat_cliff_talus', 'stone_mineral', {
        color: pal.talus, roughness: 0.90, metalness: 0.01, microKind: 'stone',
        aoBottom: 0.50, aoTop: 1.0
    });
    const matMoss = makeMat('mat_cliff_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.72, metalness: 0.02,
        aoBottom: 0.58, aoTop: 1.06
    });
    const matMineral = makeMat('mat_cliff_mineral', 'metal_hardware', {
        color: pal.mineral, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_cliff_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.12, metalness: 0.14,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.18,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matScrub = makeMat('mat_cliff_scrub', 'primary_surface', {
        color: pal.moss, roughness: 0.76, metalness: 0.02,
        map: makeFoliageAlphaTexture('grass_tuft', { baseColor: '#2E6F40', tipColor: '#72BC54' }),
        alphaTest: 0.35, side: THREE.DoubleSide, aoBottom: 0.48, aoTop: 1.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_granite;
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_cliff_primary) matByName.mat_cliff_primary.color.set(p.rock);
        if (matByName.mat_cliff_strata) matByName.mat_cliff_strata.color.set(p.strata);
        if (matByName.mat_cliff_talus) matByName.mat_cliff_talus.color.set(p.talus);
        if (matByName.mat_cliff_moss) matByName.mat_cliff_moss.color.set(p.moss);
        if (matByName.mat_cliff_scrub) matByName.mat_cliff_scrub.color.set(p.moss);
        if (matByName.mat_cliff_mineral) matByName.mat_cliff_mineral.color.set(p.mineral);
        if (matByName.mat_cliff_crystal) {
            matByName.mat_cliff_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_cliff_crystal, cHex, 0.18);
            setNightEmissive(matByName.mat_cliff_crystal, cHex, 1.45);
        }
    });

    // 1. Stepped Talus Plinth Base (y >= 0 so bottom-only alignment seats cleanly)
    const plinthPts = [
        [-L.baseW * 0.48, -L.baseD * 0.36],
        [-L.baseW * 0.22, -L.baseD * 0.50],
        [L.baseW * 0.28, -L.baseD * 0.46],
        [L.baseW * 0.50, -L.baseD * 0.14],
        [L.baseW * 0.44, L.baseD * 0.38],
        [L.baseW * 0.10, L.baseD * 0.50],
        [-L.baseW * 0.36, L.baseD * 0.44],
        [-L.baseW * 0.52, L.baseD * 0.08]
    ];
    const plinthGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeBeveledExtrude(plinthPts, L.plinthH, 0.06 * S, { axis: 'y', cornerRadius: 0.14 * S })),
        0.10
    );
    const plinthMesh = markNamedPart(makeMesh('cliff_talus_plinth', plinthGeo, matTalus));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    // 2. Primary Sculpted Jagged Cliff Monolith (Implicit SDF + Faceted Chiseled Planes)
    const hUnit = L.cliffH;
    const monolithGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeImplicitBlob([
            { op: 'add', a: [-0.28 * S, 0.16 * hUnit, -0.06 * S], b: [-0.14 * S, 0.92 * hUnit, -0.10 * S], r: [0.84 * S, 0.42 * S], k: 0.22 },
            { op: 'add', a: [0.36 * S, 0.14 * hUnit, 0.12 * S], b: [0.46 * S, 0.72 * hUnit, 0.02 * S], r: [0.68 * S, 0.36 * S], k: 0.20 },
            { op: 'add', a: [-0.08 * S, 0.15 * hUnit, 0.34 * S], b: [0.06 * S, 0.54 * hUnit, 0.24 * S], r: [0.62 * S, 0.40 * S], k: 0.18 },
            { op: 'add', a: [0.04 * S, 0.18 * hUnit, -0.36 * S], b: [-0.18 * S, 0.76 * hUnit, -0.32 * S], r: [0.66 * S, 0.38 * S], k: 0.20 },
            { op: 'sub', pos: [-0.52 * S, 0.46 * hUnit, 0.44 * S], r: 0.46 * S, k: 0.12 },
            { op: 'sub', pos: [0.66 * S, 0.58 * hUnit, -0.34 * S], r: 0.42 * S, k: 0.12 }
        ], { resolution: 22, blend: 0.18, noiseAmp: 0.045, noiseFreq: 2.3, creaseAO: 0.32 })),
        0.15
    );
    const monolithMesh = markNamedPart(makeMesh('cliff_monolith_core', monolithGeo, matRock));
    monolithMesh.position.set(0, L.plinthH * 0.45, 0);
    animGroup.add(monolithMesh);

    // 3. Asymmetric Overhanging Crag Crown & Rear Buttress
    const overhangGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeLatheProfile([
            [0, 0],
            [0.44 * S, 0.06 * S],
            [0.52 * S, 0.38 * S],
            [0.34 * S, 0.86 * S],
            [0.12 * S, 1.18 * S],
            [0, 1.26 * S]
        ], 7, [1.15, 1.0, 0.82])),
        0.16
    );
    const overhangMesh = markNamedPart(makeMesh('cliff_overhang_crown', overhangGeo, matRock));
    overhangMesh.position.set(0.32 * S, L.plinthH + hUnit * 0.52, 0.08 * S);
    overhangMesh.rotation.set(0.18, 0.32, -0.34);
    animGroup.add(overhangMesh);

    const rearButtressGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeSmoothBlob(0.74 * S, { wSeg: 9, hSeg: 7, amp: 0.16, freq: 2.2, scaleX: 1.12, scaleY: 1.45, scaleZ: 0.92, seed: 31 })),
        0.14
    );
    const rearButtress = markNamedPart(makeMesh('cliff_rear_buttress', rearButtressGeo, matStrata));
    rearButtress.position.set(-0.34 * S, L.plinthH + hUnit * 0.32, -0.58 * S);
    rearButtress.rotation.set(-0.14, 0.45, 0.12);
    animGroup.add(rearButtress);

    // 4. Stratified Horizontal Rock Ledges (4-View Polish: Front, Side, Back, Summit)
    const ledgeSpecs = [
        ['cliff_strata_ledge_front', 1.38 * S, 0.24 * S, 0.88 * S, 0.22 * S, L.plinthH + hUnit * 0.36, 0.56 * S, 0.06, -0.14, -0.08],
        ['cliff_strata_ledge_left', 0.96 * S, 0.22 * S, 1.12 * S, 0.72 * S, L.plinthH + hUnit * 0.46, 0.10 * S, -0.04, 0.24, -0.12],
        ['cliff_strata_ledge_rear', 1.24 * S, 0.26 * S, 0.82 * S, 0.18 * S, L.plinthH + hUnit * 0.54, -0.52 * S, -0.08, 0.18, 0.06],
        ['cliff_strata_ledge_summit', 0.88 * S, 0.20 * S, 0.78 * S, -0.14 * S, L.plinthH + hUnit * 0.82, -0.06 * S, 0.05, -0.22, 0.04]
    ];
    let frontLedgeMesh = null;
    for (const [lname, lw, lh, ld, lx, ly, lz, rx, ry, rz] of ledgeSpecs) {
        const lGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeRoundedBox(lw, lh, ld, 0.05 * S, 2, 2.3, 0.84)),
            0.14
        );
        const lMesh = markNamedPart(makeMesh(lname, lGeo, matStrata));
        lMesh.position.set(lx, ly, lz);
        lMesh.rotation.set(rx, ry, rz);
        animGroup.add(lMesh);
        if (lname === 'cliff_strata_ledge_front') frontLedgeMesh = lMesh;
    }

    // 5. Dynamic Jagged Secondary Crag Spires (Structure Knob: 1..5)
    const spireLayouts = [
        [-0.58 * S, L.plinthH + hUnit * 0.22, 0.18 * S, 0.44 * S, 1.55 * S, 0.10, 0.4, 0.26],
        [0.64 * S, L.plinthH + hUnit * 0.14, -0.26 * S, 0.40 * S, 1.42 * S, -0.14, 1.2, -0.28],
        [-0.12 * S, L.plinthH + hUnit * 0.44, -0.56 * S, 0.38 * S, 1.48 * S, -0.22, 2.1, 0.08],
        [0.42 * S, L.plinthH + hUnit * 0.18, 0.52 * S, 0.34 * S, 1.18 * S, 0.24, -0.6, -0.18],
        [-0.54 * S, L.plinthH + hUnit * 0.30, -0.44 * S, 0.36 * S, 1.32 * S, -0.16, 2.8, 0.22]
    ];
    for (let i = 0; i < L.spireCount; i++) {
        const [sx, sy, sz, rSpire, spireH, rx, ry, rz] = spireLayouts[i];
        const spireGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeLatheProfile([
                [0, 0],
                [rSpire * 1.06, spireH * 0.06],
                [rSpire * 0.92, spireH * 0.34],
                [rSpire * 0.58, spireH * 0.70],
                [rSpire * 0.20, spireH * 0.92],
                [0, spireH]
            ], 6, [1.0, 1.0, 0.86])),
            0.16
        );
        const spire = markNamedPart(makeMesh(`cliff_jagged_spire_${i + 1}`, spireGeo, i % 2 === 0 ? matRock : matStrata));
        spire.position.set(sx, sy, sz);
        spire.rotation.set(rx + (rand() - 0.5) * 0.06, ry, rz + (rand() - 0.5) * 0.06);
        animGroup.add(spire);
    }

    // 6. Grounded Talus Scree Boulders & Embedded Metallic Ore Veins
    const boulderLayouts = [
        [-0.96 * S, 0.22 * S, 0.58 * S, 0.38 * S, 1.15, 0.78, 0.94, matRock],
        [0.92 * S, 0.20 * S, 0.64 * S, 0.34 * S, 0.92, 0.84, 1.18, matStrata],
        [-0.84 * S, 0.22 * S, -0.74 * S, 0.42 * S, 1.22, 0.76, 1.02, matRock],
        [0.86 * S, 0.18 * S, -0.68 * S, 0.32 * S, 1.08, 0.72, 0.90, matTalus],
        [0.14 * S, 0.16 * S, 0.96 * S, 0.28 * S, 1.28, 0.66, 0.88, matStrata],
        [-0.36 * S, 0.18 * S, 0.84 * S, 0.24 * S, 0.96, 0.74, 1.10, matRock]
    ];
    for (let bi = 0; bi < boulderLayouts.length; bi++) {
        const [bx, by, bz, rBoulder, scX, scY, scZ, bMat] = boulderLayouts[bi];
        const bGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeSmoothBlob(rBoulder, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.4, scaleX: scX, scaleY: scY, scaleZ: scZ, seed: 40 + bi * 7 })),
            0.12
        );
        const bMesh = makeMesh(`cliff_talus_boulder_${bi + 1}`, bGeo, bMat);
        bMesh.position.set(bx, Math.max(by, rBoulder * scY * 0.65), bz);
        bMesh.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
        animGroup.add(bMesh);
    }

    const oreSpecs = [
        ['cliff_ore_vein_1', -0.44 * S, L.plinthH + hUnit * 0.28, 0.58 * S, 0.16 * S, 0.22, 0.5, -0.3],
        ['cliff_ore_vein_2', 0.62 * S, L.plinthH + hUnit * 0.42, -0.32 * S, 0.14 * S, -0.18, 1.4, 0.24],
        ['cliff_ore_vein_3', -0.18 * S, L.plinthH + hUnit * 0.64, -0.44 * S, 0.13 * S, 0.12, -0.8, 0.32]
    ];
    for (const [oname, ox, oy, oz, rOre, rx, ry, rz] of oreSpecs) {
        const oGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeSmoothBlob(rOre, { wSeg: 7, hSeg: 6, amp: 0.22, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.85, seed: 73 })),
            0.18
        );
        const oMesh = makeMesh(oname, oGeo, matMineral);
        oMesh.position.set(ox, oy, oz);
        oMesh.rotation.set(rx, ry, rz);
        animGroup.add(oMesh);
    }

    // 7. Painted Chiseled Trail-Blaze Rune Decal on Front Ledge
    const blazeMat = makeCanvasDecal('mat_cliff_trail_blaze', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#EFE5D4';
        ctx2d.lineWidth = w * 0.065;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.22, h * 0.72);
        ctx2d.lineTo(w * 0.50, h * 0.24);
        ctx2d.lineTo(w * 0.78, h * 0.72);
        ctx2d.stroke();
        ctx2d.strokeStyle = crystalHex;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.36, h * 0.76);
        ctx2d.lineTo(w * 0.50, h * 0.52);
        ctx2d.lineTo(w * 0.64, h * 0.76);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, roughness: 0.58, metalness: 0.04,
        nightEmissive: crystalHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    if (frontLedgeMesh) {
        mountSurfaceDecal('cliff_trail_blaze_decal', frontLedgeMesh, blazeMat, [0.34 * S, 0.20 * S], {
            face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    // 8. Optional Alpine Moss Cushions, Scrub Tufts & Localized Mineral Crystal Cluster
    if (hasMossAndCrystals) {
        const mossSpots = [
            ['cliff_moss_pad_1', 0.24 * S, L.plinthH + hUnit * 0.40, 0.52 * S, 0.34 * S, 1.35, 0.42, 0.96],
            ['cliff_moss_pad_2', -0.14 * S, L.plinthH + hUnit * 0.86, -0.06 * S, 0.30 * S, 1.25, 0.44, 1.05],
            ['cliff_moss_pad_3', 0.70 * S, L.plinthH + hUnit * 0.50, 0.08 * S, 0.26 * S, 1.15, 0.40, 1.20],
            ['cliff_moss_pad_4', 0.16 * S, L.plinthH + hUnit * 0.59, -0.48 * S, 0.28 * S, 1.28, 0.42, 0.90]
        ];
        for (let mi = 0; mi < mossSpots.length; mi++) {
            const [mname, mx, my, mz, rMoss, sx, sy, sz] = mossSpots[mi];
            const mGeo = makeSmoothBlob(rMoss, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 91 + mi * 5 });
            const mMesh = makeMesh(mname, mGeo, matMoss);
            mMesh.position.set(mx, my, mz);
            animGroup.add(mMesh);
        }

        const scrubSpots = [
            ['cliff_scrub_tuft_1', 0.38 * S, L.plinthH + hUnit * 0.41, 0.56 * S, 0.34 * S, 0.38 * S],
            ['cliff_scrub_tuft_2', -0.78 * S, L.plinthH + 0.06 * S, 0.42 * S, 0.42 * S, 0.46 * S],
            ['cliff_scrub_tuft_3', 0.22 * S, L.plinthH + hUnit * 0.60, -0.46 * S, 0.32 * S, 0.36 * S]
        ];
        for (const [tname, tx, ty, tz, tw, th] of scrubSpots) {
            const tuft = makeGroundFoliageClump(tname, matScrub, { blades: 6, width: tw, height: th, tiltDeg: 24, shadow: false });
            tuft.position.set(tx, ty, tz);
            animGroup.add(tuft);
        }

        const crystalCluster = [
            ['cliff_crystal_shard_1', 0.68 * S, L.plinthH + 0.16 * S, 0.46 * S, 0.10 * S, 0.56 * S, 0.18, 0.3, -0.22],
            ['cliff_crystal_shard_2', 0.78 * S, L.plinthH + 0.14 * S, 0.36 * S, 0.075 * S, 0.40 * S, -0.14, 1.1, -0.34],
            ['cliff_crystal_shard_3', 0.58 * S, L.plinthH + 0.14 * S, 0.52 * S, 0.068 * S, 0.34 * S, 0.28, -0.5, 0.16]
        ];
        for (const [cname, cx, cy, cz, rCrystal, cH, rx, ry, rz] of crystalCluster) {
            const cGeo = bakeConvexEdgeHighlight(
                makeFaceted(makeLatheProfile([
                    [0, 0],
                    [rCrystal * 0.85, cH * 0.08],
                    [rCrystal, cH * 0.72],
                    [0, cH]
                ], 6)),
                0.20
            );
            const cMesh = markNamedPart(makeMesh(cname, cGeo, matCrystal));
            cMesh.position.set(cx, cy, cz);
            cMesh.rotation.set(rx, ry, rz);
            animGroup.add(cMesh);
        }
    }

    // 9. Standard Sockets & Low-Poly Analytical Terrain Colliders
    addSocket('front_entry', animGroup, [0.18 * S, L.plinthH, L.baseD * 0.48], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [-0.14 * S, L.plinthH + hUnit * 0.90, -0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('ledge_mount', animGroup, [0.72 * S, L.plinthH + hUnit * 0.54, 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(monolithMesh, { name: 'col_cliff_monolith', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(plinthMesh, { name: 'col_cliff_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}