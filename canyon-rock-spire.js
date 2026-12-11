// Asset: canyon_rock_spire | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi red-rock canyon spire with stratified sandstone ledges, optional eroded arch & desert oasis details.

export const meta = {
    id: 'canyon_rock_spire',
    name: 'Canyon Rock Spire',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['environment_landmark', 'climbable_strata', 'night_glow_vein', 'equippable_sockets'],
    sceneTags: ['canyon', 'rock', 'spire', 'mesa', 'desert', 'arid', 'sandstone', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_mesa', options: ['red_mesa', 'ochre_sandstone', 'twilight_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 4.6, min: 3.4, max: 6.2, step: 0.2 },
        strataTiers: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasArchAndOasis: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Red Mesa Spire', values: { colorway: 'red_mesa', accentColor: '', spireHeight: 4.6, strataTiers: 4, hasArchAndOasis: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sandstone Butte', values: { colorway: 'ochre_sandstone', accentColor: '', spireHeight: 3.4, strataTiers: 3, hasArchAndOasis: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Canyon Monolith', values: { colorway: 'red_mesa', accentColor: '', spireHeight: 6.0, strataTiers: 5, hasArchAndOasis: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Twilight Crystal Spire', values: { colorway: 'twilight_basalt', accentColor: '#FF9E2C', spireHeight: 4.8, strataTiers: 4, hasArchAndOasis: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Bare Needle', values: { colorway: 'ochre_sandstone', accentColor: '#00E5FF', spireHeight: 5.2, strataTiers: 5, hasArchAndOasis: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_sandstone_arch', 'arid_cactus_cluster', 'canyon_outpost_watchtower', 'desert_oasis_spring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeImplicitBlob,
        makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeStrutBetween, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_mesa', 'ochre_sandstone', 'twilight_basalt'], 'red_mesa');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 3.4, 6.2, 4.6);
    const strataTiers = clampInt(options.strataTiers, 3, 5, 4);
    const hasArchAndOasis = options.hasArchAndOasis !== undefined ? Boolean(options.hasArchAndOasis) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, strataTiers, hasArchAndOasis, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        red_mesa: {
            sand: '#DEC08A',
            rockMain: '#C86442',
            strata: '#E09A68',
            rockDark: '#8A422F',
            cactus: '#538E4E',
            wood: '#8E6D4C',
            brass: '#C99642',
            glow: '#FF9E2C'
        },
        ochre_sandstone: {
            sand: '#E4CE9C',
            rockMain: '#D49452',
            strata: '#E8BD7C',
            rockDark: '#9A6638',
            cactus: '#5C9652',
            wood: '#8B6F50',
            brass: '#CCA04A',
            glow: '#00E5FF'
        },
        twilight_basalt: {
            sand: '#9B8A7E',
            rockMain: '#6E5A68',
            strata: '#9E7E82',
            rockDark: '#473D4A',
            cactus: '#487A5C',
            wood: '#6D5B4E',
            brass: '#B8924C',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_mesa;
    const glowHex = resolveHex(accentColor, pal.glow);

    const basePlinthW = 3.65 * S;
    const basePlinthD = 3.25 * S;
    const plinthH = 0.28 * S;
    const terraceH = 0.22 * S;
    const spireH = spireHeight * S;
    const groundY = plinthH + terraceH - 0.03 * S;
    const capX = 0.08 * S;
    const capZ = -0.05 * S;

    const L = strictLayout({
        S,
        plinthW: basePlinthW,
        plinthH,
        plinthD: basePlinthD,
        terraceW: basePlinthW - 0.44 * S,
        terraceH,
        terraceD: basePlinthD - 0.42 * S,
        groundY,
        spireH,
        rSpireBase: 0.92 * S,
        rSpireTop: 0.36 * S,
        spireTopY: groundY + spireH + 0.16 * S,
        capX,
        capZ,
        flankX: -0.96 * S,
        flankZ: -0.62 * S,
        flankH: spireH * 0.54,
        archEndX: 1.18 * S,
        archEndZ: 0.36 * S
    });

    const matSand = makeMat('mat_canyon_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.01, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRockMain = makeMat('mat_canyon_rock_main', 'primary_surface', {
        color: pal.rockMain, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStrata = makeMat('mat_canyon_strata_band', 'secondary_trim', {
        color: pal.strata, roughness: 0.84, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matRockDark = makeMat('mat_canyon_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.91, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matCactus = makeMat('mat_canyon_cactus', 'primary_surface', {
        color: pal.cactus, roughness: 0.56, metalness: 0.02
    });
    const matAgave = makeMat('mat_canyon_agave', 'primary_surface', {
        color: pal.cactus,
        map: makeFoliageAlphaTexture('fern_frond', { baseColor: '#3E7240', tipColor: '#7DB866', seed: 41 }),
        alphaTest: 0.35,
        roughness: 0.62,
        metalness: 0.02,
        side: THREE.DoubleSide
    });
    const matWood = makeMat('mat_canyon_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matBrass = makeMat('mat_canyon_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matCrystal = makeMat('mat_canyon_crystal', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.12,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_mesa;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_canyon_sand) matByName.mat_canyon_sand.color.set(p.sand);
        if (matByName.mat_canyon_rock_main) matByName.mat_canyon_rock_main.color.set(p.rockMain);
        if (matByName.mat_canyon_strata_band) matByName.mat_canyon_strata_band.color.set(p.strata);
        if (matByName.mat_canyon_rock_dark) matByName.mat_canyon_rock_dark.color.set(p.rockDark);
        if (matByName.mat_canyon_cactus) matByName.mat_canyon_cactus.color.set(p.cactus);
        if (matByName.mat_canyon_wood) matByName.mat_canyon_wood.color.set(p.wood);
        if (matByName.mat_canyon_brass) matByName.mat_canyon_brass.color.set(p.brass);
        if (matByName.mat_canyon_crystal) {
            matByName.mat_canyon_crystal.color.set(g);
            setDayEmissive(matByName.mat_canyon_crystal, g, 0.18);
            setNightEmissive(matByName.mat_canyon_crystal, g, 1.55);
        }
    });

    // 1. Stepped Desert Diorama Plinth (zero coplanar overlap)
    const plinthMesh = markNamedPart(makeMesh(
        'canyon_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.35, 0.94), 0.10, 0.25),
        matRockDark
    ));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const terraceMesh = markNamedPart(makeMesh(
        'canyon_sand_terrace',
        makeRoundedBox(L.terraceW, L.terraceH, L.terraceD, 0.09 * S, 2, 2.45, 0.92),
        matSand
    ));
    terraceMesh.position.set(0, L.plinthH + L.terraceH * 0.5 - 0.02 * S, 0);
    animGroup.add(terraceMesh);

    // 2. Hero Sculpted Canyon Spire (Implicit Blob -> Chiseled Facets)
    const spireBlobPrims = [
        { op: 'add', a: [-0.08 * S, 0.0, 0.04 * S], b: [0.02 * S, L.spireH * 0.34, 0.0], r: [L.rSpireBase * 0.98, L.rSpireBase * 0.72] },
        { op: 'add', a: [0.02 * S, L.spireH * 0.30, 0.0], b: [0.06 * S, L.spireH * 0.68, -0.04 * S], r: [L.rSpireBase * 0.70, L.rSpireBase * 0.48] },
        { op: 'add', a: [0.06 * S, L.spireH * 0.64, -0.04 * S], b: [L.capX, L.spireH * 0.96, L.capZ], r: [L.rSpireBase * 0.48, L.rSpireTop * 0.94] },
        { op: 'add', a: [0.36 * S, 0.04 * S, 0.18 * S], b: [0.22 * S, L.spireH * 0.36, 0.08 * S], r: [0.44 * S, 0.30 * S] },
        { op: 'add', a: [-0.34 * S, 0.04 * S, -0.16 * S], b: [-0.18 * S, L.spireH * 0.42, -0.08 * S], r: [0.42 * S, 0.28 * S] },
        { op: 'sub', pos: [-0.62 * S, L.spireH * 0.52, 0.36 * S], r: 0.38 * S },
        { op: 'sub', pos: [0.58 * S, L.spireH * 0.68, -0.32 * S], r: 0.34 * S }
    ];
    const spireGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeImplicitBlob(spireBlobPrims, { resolution: 22, blend: 0.22 * S, noiseAmp: 0.026 * S, noiseFreq: 1.9, seed: 17 })),
        0.13,
        0.22
    );
    const spireMesh = markNamedPart(makeMesh('canyon_main_spire', spireGeo, matRockMain));
    spireMesh.position.set(0, L.groundY - 0.06 * S, 0);
    animGroup.add(spireMesh);

    // 3. Stratified Sedimentary Ledges (driven by strataTiers)
    for (let i = 0; i < strataTiers; i++) {
        const t = (i + 0.65) / (strataTiers + 0.55);
        const tierY = L.groundY + L.spireH * (0.14 + t * 0.72);
        const rBase = L.rSpireBase * (1.0 - t * 0.54);
        const ledgeW = rBase * (2.18 + (i % 2 === 0 ? 0.18 : -0.06));
        const ledgeD = rBase * (1.86 + (i % 2 === 1 ? 0.16 : -0.05));
        const ledgeH = (0.20 - t * 0.04) * S;
        const ledgeGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(ledgeW, ledgeH, ledgeD, 0.045 * S, 2, 2.35, 0.90),
            0.12,
            0.24
        );
        const ledge = markNamedPart(makeMesh(`canyon_strata_ledge_${i + 1}`, ledgeGeo, i % 2 === 0 ? matStrata : matRockDark));
        const offX = (i % 2 === 0 ? 0.06 : -0.05) * S + t * L.capX * 0.65;
        const offZ = (i % 2 === 0 ? -0.04 : 0.05) * S + t * L.capZ * 0.65;
        ledge.position.set(offX, tierY, offZ);
        ledge.rotation.set((rand() - 0.5) * 0.05, (i * 0.42) - 0.35, (rand() - 0.5) * 0.06);
        animGroup.add(ledge);
    }

    // 4. Overhanging Asymmetric Caprock Crown
    const crownGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(1.18 * S, 0.34 * S, 0.96 * S, 0.07 * S, 2, 2.35, 1.08),
        0.14,
        0.22
    );
    const crownMesh = markNamedPart(makeMesh('spire_caprock_crown', crownGeo, matRockDark));
    crownMesh.position.set(L.capX + 0.04 * S, L.groundY + L.spireH - 0.02 * S, L.capZ);
    crownMesh.rotation.set(0.03, 0.24, -0.04);
    animGroup.add(crownMesh);

    const crownTopCap = makeMesh(
        'spire_caprock_table',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.14 * S, 0.74 * S, 0.04 * S, 2, 2.4, 0.92), 0.10, 0.25),
        matStrata
    );
    crownTopCap.position.set(L.capX + 0.02 * S, L.groundY + L.spireH + 0.18 * S, L.capZ - 0.02 * S);
    crownTopCap.rotation.y = 0.24;
    animGroup.add(crownTopCap);

    // 5. Flanking Secondary Pinnacle (back-left -X/-Z visual anchor)
    const flankMesh = markNamedPart(makeMesh(
        'spire_flank_pinnacle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.88 * S, L.flankH, 0.78 * S, 0.09 * S, 2, 2.30, 0.64), 0.12, 0.24),
        matRockMain
    ));
    flankMesh.position.set(L.flankX, L.groundY + L.flankH * 0.5 - 0.05 * S, L.flankZ);
    flankMesh.rotation.set(-0.04, 0.48, 0.06);
    animGroup.add(flankMesh);

    for (let f = 0; f < 2; f++) {
        const fy = L.groundY + L.flankH * (0.36 + f * 0.36);
        const fw = (0.86 - f * 0.20) * S;
        const fd = (0.76 - f * 0.16) * S;
        const fLedge = makeMesh(
            `flank_strata_${f + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(fw, 0.15 * S, fd, 0.035 * S, 2, 2.4, 0.92), 0.10, 0.24),
            f === 0 ? matStrata : matRockDark
        );
        fLedge.position.set(L.flankX + (f === 0 ? 0.03 : -0.02) * S, fy, L.flankZ);
        fLedge.rotation.set(-0.03, 0.48 + f * 0.22, 0.04);
        animGroup.add(fLedge);
    }

    // 6. Clustered Talus Boulders (clamped strictly inside terrace bounds, y >= groundY - 0.04*S)
    const boulderSpecs = [
        { name: 'talus_boulder_1', x: -0.92 * S, z: 0.64 * S, r: 0.32 * S, sx: 1.25, sy: 0.78, sz: 1.05, mat: matRockDark, seed: 31 },
        { name: 'talus_boulder_2', x: 0.84 * S, z: -0.78 * S, r: 0.34 * S, sx: 1.18, sy: 0.85, sz: 1.12, mat: matRockMain, seed: 47 },
        { name: 'talus_boulder_3', x: -0.18 * S, z: -0.94 * S, r: 0.28 * S, sx: 1.32, sy: 0.72, sz: 0.95, mat: matStrata, seed: 53 },
        { name: 'talus_boulder_4', x: 0.22 * S, z: 0.92 * S, r: 0.26 * S, sx: 1.28, sy: 0.68, sz: 1.02, mat: matRockDark, seed: 67 },
        { name: 'talus_boulder_5', x: -1.16 * S, z: 0.14 * S, r: 0.24 * S, sx: 1.15, sy: 0.74, sz: 1.18, mat: matStrata, seed: 79 }
    ];
    for (const b of boulderSpecs) {
        const bGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeSmoothBlob(b.r, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: b.seed })),
            0.12,
            0.22
        );
        const bMesh = makeMesh(b.name, bGeo, b.mat);
        bMesh.position.set(b.x, L.groundY + b.r * b.sy * 0.56, b.z);
        bMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(bMesh);
    }

    // 7. Localized Desert Quartz Crystal Vein (front-right fissure, nightMode accent <= 10%)
    const crystalBaseX = 0.62 * S;
    const crystalBaseY = L.groundY + 0.18 * S;
    const crystalBaseZ = 0.58 * S;
    const crystalSpecs = [
        { name: 'canyon_crystal_main', dx: 0, dy: 0, dz: 0, h: 0.44 * S, r: 0.085 * S, rx: 0.22, rz: -0.28 },
        { name: 'canyon_crystal_sub_1', dx: 0.11 * S, dy: -0.04 * S, dz: 0.05 * S, h: 0.30 * S, r: 0.062 * S, rx: 0.34, rz: -0.52 },
        { name: 'canyon_crystal_sub_2', dx: -0.09 * S, dy: -0.03 * S, dz: 0.08 * S, h: 0.26 * S, r: 0.056 * S, rx: 0.42, rz: 0.18 }
    ];
    for (const c of crystalSpecs) {
        const cGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeLatheProfile([
                [0, 0],
                [c.r * 0.85, 0.02 * S],
                [c.r, c.h * 0.68],
                [c.r * 0.58, c.h * 0.88],
                [0, c.h]
            ], 6)),
            0.16,
            0.20
        );
        const cMesh = markNamedPart(makeMesh(c.name, cGeo, matCrystal));
        cMesh.position.set(crystalBaseX + c.dx, crystalBaseY + c.dy, crystalBaseZ + c.dz);
        cMesh.rotation.set(c.rx, 0.4, c.rz);
        animGroup.add(cMesh);
    }

    // 8. Back-3/4 Trail Cairn & Sun-Bleached Driftwood (intentional rear & top-down detail)
    const cairnX = 0.46 * S;
    const cairnZ = -0.96 * S;
    let cairnY = L.groundY + 0.04 * S;
    for (let k = 0; k < 3; k++) {
        const rStone = (0.16 - k * 0.036) * S;
        const hStone = (0.10 - k * 0.018) * S;
        const stoneMesh = makeMesh(
            `trail_cairn_stone_${k + 1}`,
            makeRoundedBox(rStone * 2.1, hStone, rStone * 1.85, hStone * 0.38, 2, 2.4),
            k === 1 ? matStrata : matRockDark
        );
        stoneMesh.position.set(cairnX + (k === 2 ? 0.015 * S : 0), cairnY + hStone * 0.48, cairnZ);
        stoneMesh.rotation.y = k * 0.72;
        animGroup.add(stoneMesh);
        cairnY += hStone * 0.88;
    }

    const driftGeo = makeTaperedTube(
        [
            [-0.78 * S, L.groundY + 0.06 * S, -0.98 * S],
            [-0.44 * S, L.groundY + 0.11 * S, -0.82 * S],
            [-0.14 * S, L.groundY + 0.16 * S, -0.74 * S]
        ],
        [0.065 * S, 0.048 * S, 0.028 * S],
        10,
        7
    );
    const driftMesh = makeMesh('canyon_driftwood_log', driftGeo, matWood);
    animGroup.add(driftMesh);

    // 9. Optional Eroded Side Rock Arch, Petroglyph Tablet, Vinyl Saguaro & Trail Lantern
    let archColliderTarget = null;
    if (hasArchAndOasis) {
        const buttressGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(0.68 * S, 0.94 * S, 0.64 * S, 0.09 * S, 2, 2.35, 0.82),
            0.12,
            0.24
        );
        const buttressMesh = markNamedPart(makeMesh('canyon_arch_buttress', buttressGeo, matRockMain));
        buttressMesh.position.set(L.archEndX, L.groundY + 0.44 * S, L.archEndZ);
        buttressMesh.rotation.y = -0.32;
        animGroup.add(buttressMesh);

        const archPts = [
            [0.42 * S, L.groundY + L.spireH * 0.38, 0.08 * S],
            [0.84 * S, L.groundY + L.spireH * 0.44, 0.22 * S],
            [1.14 * S, L.groundY + L.spireH * 0.34, 0.32 * S],
            [L.archEndX, L.groundY + 0.76 * S, L.archEndZ]
        ];
        const archGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeTaperedTube(archPts, [0.28 * S, 0.22 * S, 0.20 * S, 0.26 * S], 14, 8, { profile: 'round' })),
            0.13,
            0.22
        );
        const archMesh = markNamedPart(makeMesh('canyon_side_arch', archGeo, matStrata));
        animGroup.add(archMesh);
        archColliderTarget = archMesh;

        // Carved Sandstone Petroglyph Slab (proud of front spire base)
        const slabMesh = markNamedPart(makeMesh(
            'canyon_petroglyph_slab',
            bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.78 * S, 0.22 * S, 0.04 * S, 2, 2.4, 0.94), 0.12, 0.24),
            matStrata
        ));
        slabMesh.position.set(-0.24 * S, L.groundY + 0.36 * S, 0.84 * S);
        slabMesh.rotation.set(-0.08, -0.18, 0.02);
        animGroup.add(slabMesh);

        const petroMat = makeCanvasDecal('mat_canyon_petroglyph', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
                bgColor: pal.strata,
                primaryColor: pal.rockDark,
                accentColor: pal.sand
            });
        }, { width: 512, height: 512, roughness: 0.72, metalness: 0.04 });
        mountSurfaceDecal('canyon_petroglyph_decal', slabMesh, petroMat, [0.46 * S, 0.56 * S], {
            face: '+z',
            surfaceOffset: 0.006 * S,
            conformToSurface: 'auto',
            parent: animGroup
        });

        // Chunky Vinyl Saguaro Cactus (-X / +Z terrace)
        const cacX = -0.94 * S;
        const cacZ = 0.96 * S;
        const cacTrunk = markNamedPart(makeMesh(
            'desert_saguaro_trunk',
            makeRoundedBox(0.24 * S, 1.06 * S, 0.24 * S, 0.10 * S, 2, 2.55, 0.92),
            matCactus
        ));
        cacTrunk.position.set(cacX, L.groundY + 0.50 * S, cacZ);
        animGroup.add(cacTrunk);

        const armLGeo = makeTaperedTube(
            [
                [cacX + 0.08 * S, L.groundY + 0.46 * S, cacZ],
                [cacX + 0.28 * S, L.groundY + 0.48 * S, cacZ],
                [cacX + 0.30 * S, L.groundY + 0.84 * S, cacZ]
            ],
            [0.085 * S, 0.082 * S, 0.075 * S],
            10,
            8
        );
        const armRGeo = makeTaperedTube(
            [
                [cacX - 0.08 * S, L.groundY + 0.58 * S, cacZ],
                [cacX - 0.26 * S, L.groundY + 0.60 * S, cacZ],
                [cacX - 0.27 * S, L.groundY + 0.90 * S, cacZ]
            ],
            [0.078 * S, 0.075 * S, 0.068 * S],
            10,
            8
        );
        animGroup.add(makeMesh('desert_saguaro_arm_l', armLGeo, matCactus));
        animGroup.add(makeMesh('desert_saguaro_arm_r', armRGeo, matCactus));

        const agaveClump = makeGroundFoliageClump('desert_agave_clump', matAgave, {
            blades: 7,
            width: 0.24 * S,
            height: 0.32 * S,
            tiltDeg: 38
        });
        agaveClump.position.set(-0.62 * S, L.groundY + 0.01 * S, 1.06 * S);
        animGroup.add(agaveClump);

        // Frontier Trail Lantern Post (clamped inside +X / +Z terrace)
        const postX = 1.02 * S;
        const postZ = 0.98 * S;
        const postTopY = L.groundY + 1.18 * S;
        makeStrutBetween('trail_lantern_post', [postX, L.groundY - 0.04 * S, postZ], [postX - 0.05 * S, postTopY, postZ - 0.02 * S], [0.052 * S, 0.040 * S], matWood, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('trail_lantern_arm', [postX - 0.04 * S, postTopY - 0.10 * S, postZ - 0.02 * S], [postX - 0.36 * S, postTopY - 0.06 * S, postZ + 0.08 * S], 0.028 * S, matWood, { parent: animGroup, embed: 0.02 * S });

        const lanX = postX - 0.32 * S;
        const lanZ = postZ + 0.06 * S;
        const lanTopY = postTopY - 0.08 * S;
        makeStrutBetween('trail_lantern_chain', [lanX, lanTopY, lanZ], [lanX, lanTopY - 0.14 * S, lanZ], 0.010 * S, matBrass, { parent: animGroup, embed: 0.012 * S });

        const lanCap = makeMesh('trail_lantern_cap', makeLatheProfile([[0, 0], [0.11 * S, 0.02 * S], [0.06 * S, 0.09 * S], [0, 0.11 * S]], 8), matBrass);
        lanCap.position.set(lanX, lanTopY - 0.22 * S, lanZ);
        const lanCore = markNamedPart(makeMesh('trail_lantern_core', makeRoundedBox(0.13 * S, 0.18 * S, 0.13 * S, 0.03 * S, 2, 2.4), matCrystal, false));
        lanCore.position.set(lanX, lanTopY - 0.31 * S, lanZ);
        const lanBase = makeMesh('trail_lantern_base', makeRoundedBox(0.16 * S, 0.05 * S, 0.16 * S, 0.015 * S, 1, 2.5), matBrass);
        lanBase.position.set(lanX, lanTopY - 0.41 * S, lanZ);
        animGroup.add(lanCap, lanCore, lanBase);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.groundY, L.terraceD * 0.46], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.capX, L.spireTopY + 0.08 * S, L.capZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'familiar_perch'] });
    addSocket('vfx_emitter', animGroup, [crystalBaseX, crystalBaseY + 0.34 * S, crystalBaseZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider([plinthMesh, terraceMesh], { name: 'col_canyon_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([spireMesh, crownMesh], { name: 'col_canyon_spire', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(flankMesh, { name: 'col_canyon_flank', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (archColliderTarget) {
        addAutoCollider(archColliderTarget, { name: 'col_canyon_arch', type: 'box', parentNode: animGroup, layer: 'terrain' });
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