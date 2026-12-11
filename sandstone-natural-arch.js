// Asset: sandstone_natural_arch | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-diorama desert sandstone arch with stratified piers, porous wind-carved buttresses,
// petroglyph stele, walkable flagstone trail, and toggleable saguaro flora + trail lantern cairn.

export const meta = {
    id: 'sandstone_natural_arch',
    name: 'Sandstone Natural Arch',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_arch', 'walkthrough_portal', 'night_glow_accents', 'equippable_sockets'],
    sceneTags: ['sandstone', 'arch', 'desert', 'canyon', 'rock', 'nature', 'arid_desert', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_rock', options: ['red_rock', 'golden_ochre', 'twilight_mesa'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.6, step: 0.4 },
        archHeight: { type: 'number', group: 'proportion', default: 3.8, min: 3.2, max: 4.4, step: 0.3 },
        hasDesertFloraAndRelic: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Red Rock Arch', values: { colorway: 'red_rock', accentColor: '', archSpan: 4.8, archHeight: 3.8, hasDesertFloraAndRelic: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Canyon Span', values: { colorway: 'golden_ochre', accentColor: '', archSpan: 4.0, archHeight: 3.2, hasDesertFloraAndRelic: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Monument Arch', values: { colorway: 'red_rock', accentColor: '', archSpan: 5.6, archHeight: 4.4, hasDesertFloraAndRelic: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Twilight Lantern Arch', values: { colorway: 'twilight_mesa', accentColor: '#FF9E2C', archSpan: 4.8, archHeight: 4.1, hasDesertFloraAndRelic: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Bare Bridge', values: { colorway: 'golden_ochre', accentColor: '#FF9E2C', archSpan: 5.2, archHeight: 3.5, hasDesertFloraAndRelic: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_oasis_palm', 'sandstone_obelisk_ruin', 'arid_cactus_cluster', 'canyon_caravan_tent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeTaperedTube,
        makeLatheProfile, makeSmoothBlob, makeImplicitBlob, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_rock', 'golden_ochre', 'twilight_mesa'], 'red_rock');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 4.0, 5.6, 4.8);
    const archHeight = clamp(options.archHeight, 3.2, 4.4, 3.8);
    const hasDesertFloraAndRelic = options.hasDesertFloraAndRelic !== undefined ? Boolean(options.hasDesertFloraAndRelic) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, archHeight, hasDesertFloraAndRelic, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        red_rock: {
            sand: '#E2C285', rockMain: '#C96A42', rockStrata: '#9E472B',
            rockCap: '#DE9B67', cactus: '#4E944F', glow: '#FF9E2C'
        },
        golden_ochre: {
            sand: '#E8CE96', rockMain: '#D49A54', rockStrata: '#A86E34',
            rockCap: '#E6BD82', cactus: '#5A9B52', glow: '#FFBE42'
        },
        twilight_mesa: {
            sand: '#C9A882', rockMain: '#9B5650', rockStrata: '#6B383E',
            rockCap: '#BA7E6E', cactus: '#3F7D56', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_rock;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (archSpan + 2.4) * S,
        plinthH: 0.30 * S,
        plinthD: 3.8 * S,
        halfSpan: archSpan * 0.5 * S,
        archTopY: (0.30 + archHeight) * S,
        pierW: 1.45 * S,
        pierD: 1.65 * S,
        crownThick: 0.62 * S,
        crownDepth: 1.18 * S,
        hasDesertFloraAndRelic
    });

    const matSand = makeMat('mat_arch_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.01, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRockMain = makeMat('mat_arch_rock_main', 'primary_surface', {
        color: pal.rockMain, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRockStrata = makeMat('mat_arch_rock_strata', 'secondary_trim', {
        color: pal.rockStrata, roughness: 0.82, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRockCap = makeMat('mat_arch_rock_cap', 'stone_mineral', {
        color: pal.rockCap, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matCactus = makeMat('mat_arch_cactus', 'organic_skin', {
        color: pal.cactus, roughness: 0.46, metalness: 0.04
    });
    const matFlower = makeMat('mat_arch_flower', 'cloth_accent', {
        color: '#FF7066', roughness: 0.42, metalness: 0.04
    });
    const matWood = makeMat('mat_arch_wood', 'wood_natural', {
        color: '#7E5A3C', roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_arch_glass', 'glass_clear', {
        color: '#CFEAF5', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_arch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const glyphDecalMat = makeCanvasDecal('mat_arch_petroglyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.rockStrata, primaryColor: '#F2D29B', accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_rock;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_sand) matByName.mat_arch_sand.color.set(p.sand);
        if (matByName.mat_arch_rock_main) matByName.mat_arch_rock_main.color.set(p.rockMain);
        if (matByName.mat_arch_rock_strata) matByName.mat_arch_rock_strata.color.set(p.rockStrata);
        if (matByName.mat_arch_rock_cap) matByName.mat_arch_rock_cap.color.set(p.rockCap);
        if (matByName.mat_arch_cactus) matByName.mat_arch_cactus.color.set(p.cactus);
        if (matByName.mat_arch_glow) {
            matByName.mat_arch_glow.color.set(g);
            setDayEmissive(matByName.mat_arch_glow, g, 0.18);
            setNightEmissive(matByName.mat_arch_glow, g, 1.55);
        }
    });

    // 1. Stepped Miniature Desert Diorama Plinth
    const lowerBaseH = 0.14 * S;
    const upperSandH = L.plinthH - lowerBaseH + 0.02 * S;
    const plinthBedrock = markNamedPart(makeMesh(
        'arch_plinth_bedrock',
        makeRoundedBox(L.plinthW + 0.14 * S, lowerBaseH, L.plinthD + 0.14 * S, 0.06 * S, 2, 2.45),
        matRockStrata
    ));
    plinthBedrock.position.set(0, lowerBaseH * 0.5, 0);
    animGroup.add(plinthBedrock);

    const plinthSand = markNamedPart(makeMesh(
        'arch_plinth_sand',
        makeRoundedBox(L.plinthW, upperSandH, L.plinthD, 0.08 * S, 2, 2.4),
        matSand
    ));
    plinthSand.position.set(0, lowerBaseH + upperSandH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthSand);

    for (const [di, dx, dz, sx, sy, sz, ry] of [
        [1, -L.halfSpan * 0.35, 0.92 * S, 1.35, 0.24, 0.72, 0.22],
        [2, L.halfSpan * 0.42, -0.88 * S, 1.48, 0.26, 0.80, -0.30],
        [3, -0.15 * S, -1.05 * S, 1.15, 0.20, 0.65, 0.10]
    ]) {
        const drift = makeMesh(
            `sand_drift_${di}`,
            makeSmoothBlob(0.55 * S, { wSeg: 10, hSeg: 7, amp: 0.08, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 11 + di }),
            matSand
        );
        drift.position.set(dx, L.plinthH + 0.03 * S, dz);
        drift.rotation.y = ry;
        animGroup.add(drift);
    }

    // 2. Hero Sweeping Natural Sandstone Arch (Lofted Parabolic Bridge)
    const archProfile = [];
    const profPts = 10;
    for (let i = 0; i < profPts; i++) {
        const a = (i / profPts) * Math.PI * 2;
        const c = Math.cos(a);
        const s = Math.sin(a);
        const sq = 0.84;
        const px = Math.sign(c) * Math.pow(Math.abs(c), sq);
        const py = Math.sign(s) * Math.pow(Math.abs(s), sq) * (s > 0 ? 0.94 : 1.06);
        archProfile.push([px, py]);
    }

    const archPath = [];
    const pathSamples = 13;
    const crownShiftX = -0.14 * S;
    for (let i = 0; i < pathSamples; i++) {
        const u = i / (pathSamples - 1);
        const theta = Math.PI * (1 - u);
        const x = Math.cos(theta) * L.halfSpan + Math.sin(theta) * crownShiftX;
        const y = L.plinthH - 0.06 * S + Math.pow(Math.sin(theta), 0.86) * (L.archTopY - L.plinthH);
        const z = Math.sin(theta * 2) * 0.14 * S + Math.sin(theta) * 0.06 * S;
        archPath.push([x, y, z]);
    }

    const archStations = [
        { t: 0.00, profile: archProfile, scaleX: 0.86 * S, scaleY: 0.78 * S },
        { t: 0.16, profile: archProfile, scaleX: 0.76 * S, scaleY: 0.64 * S },
        { t: 0.34, profile: archProfile, scaleX: 0.62 * S, scaleY: 0.48 * S },
        { t: 0.50, profile: archProfile, scaleX: L.crownDepth * 0.52, scaleY: L.crownThick * 0.68 },
        { t: 0.68, profile: archProfile, scaleX: 0.58 * S, scaleY: 0.44 * S },
        { t: 0.84, profile: archProfile, scaleX: 0.72 * S, scaleY: 0.60 * S },
        { t: 1.00, profile: archProfile, scaleX: 0.82 * S, scaleY: 0.74 * S }
    ];

    const archGeo = bakeConvexEdgeHighlight(
        makeLoftSurface(archPath, archStations, {
            tubularSeg: 26, radialSeg: 10, normalHint: [0, 0, 1], smoothStep: true, smoothCapNormals: true
        }),
        0.18
    );
    const archMain = markNamedPart(makeMesh('sandstone_arch_span', archGeo, matRockMain));
    animGroup.add(archMain);

    // 3. Stratified Pier Slabs & Wind-Carved Porous Buttresses
    const pierSpecs = [
        { tag: 'l', x: -L.halfSpan - 0.12 * S, z: 0.04 * S, yaw: 0.08, hScale: 1.08 },
        { tag: 'r', x: L.halfSpan + 0.10 * S, z: -0.05 * S, yaw: -0.10, hScale: 0.94 }
    ];

    for (const ps of pierSpecs) {
        const tier1H = 0.56 * S * ps.hScale;
        const tier2H = 0.48 * S * ps.hScale;
        const tier3H = 0.40 * S * ps.hScale;

        const t1 = markNamedPart(makeMesh(
            `pier_${ps.tag}_strata_base`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.34 * S, tier1H, L.pierD + 0.30 * S, 0.09 * S, 2, 2.35, 0.88)),
            matRockStrata
        ));
        t1.position.set(ps.x, L.plinthH + tier1H * 0.5 - 0.05 * S, ps.z);
        t1.rotation.set((rand() - 0.5) * 0.04, ps.yaw, (rand() - 0.5) * 0.04);

        const t2 = makeMesh(
            `pier_${ps.tag}_strata_mid`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.12 * S, tier2H, L.pierD + 0.10 * S, 0.08 * S, 2, 2.38, 0.86)),
            matRockMain
        );
        t2.position.set(ps.x + (ps.tag === 'l' ? -0.05 * S : 0.06 * S), L.plinthH + tier1H + tier2H * 0.5 - 0.09 * S, ps.z);
        t2.rotation.set((rand() - 0.5) * 0.04, ps.yaw * 0.6, (rand() - 0.5) * 0.04);

        const t3 = makeMesh(
            `pier_${ps.tag}_strata_cap`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.08 * S, tier3H, L.pierD - 0.12 * S, 0.07 * S, 2, 2.4, 0.84)),
            matRockCap
        );
        t3.position.set(ps.x + (ps.tag === 'l' ? 0.04 * S : -0.04 * S), L.plinthH + tier1H + tier2H + tier3H * 0.5 - 0.13 * S, ps.z);
        t3.rotation.y = ps.yaw * 0.3;

        animGroup.add(t1, t2, t3);
    }

    // Porous wind-eroded buttress boulders using makeImplicitBlob + makeFaceted
    const leftButtressGeo = bakeConvexEdgeHighlight(
        makeFaceted(
            makeImplicitBlob([
                { op: 'add', pos: [0, 0.38 * S, 0], r: 0.62 * S },
                { op: 'add', a: [-0.28 * S, 0.28 * S, 0.16 * S], b: [0.22 * S, 0.78 * S, -0.10 * S], r: 0.42 * S },
                { op: 'sub', pos: [0.06 * S, 0.48 * S, 0.44 * S], r: 0.25 * S }
            ], { resolution: 15, blend: 0.18, noiseAmp: 0.025, noiseFreq: 2.2, seed: 31 })
        ),
        0.16
    );
    const leftButtress = markNamedPart(makeMesh('pier_l_porous_buttress', leftButtressGeo, matRockMain));
    leftButtress.position.set(-L.halfSpan - 0.52 * S, L.plinthH - 0.04 * S, -0.46 * S);
    animGroup.add(leftButtress);

    const rightButtressGeo = bakeConvexEdgeHighlight(
        makeFaceted(
            makeImplicitBlob([
                { op: 'add', pos: [0, 0.34 * S, 0], r: 0.58 * S },
                { op: 'add', a: [0.24 * S, 0.24 * S, -0.14 * S], b: [-0.18 * S, 0.86 * S, 0.14 * S], r: 0.38 * S },
                { op: 'sub', pos: [-0.08 * S, 0.52 * S, -0.38 * S], r: 0.23 * S }
            ], { resolution: 15, blend: 0.18, noiseAmp: 0.025, noiseFreq: 2.3, seed: 47 })
        ),
        0.16
    );
    const rightButtress = markNamedPart(makeMesh('pier_r_porous_buttress', rightButtressGeo, matRockStrata));
    rightButtress.position.set(L.halfSpan + 0.50 * S, L.plinthH - 0.04 * S, 0.42 * S);
    animGroup.add(rightButtress);

    // 4. Caprock Overhang Ledges & Asymmetric Right Hoodoo Pinnacle
    const capSpecs = [
        { name: 'arch_crown_caprock', pos: [crownShiftX - 0.08 * S, L.archTopY + 0.22 * S, 0.04 * S], size: [1.48 * S, 0.28 * S, 1.12 * S], rot: [0.03, 0.06, 0.05], mat: matRockCap },
        { name: 'arch_shoulder_ledge_l', pos: [-L.halfSpan * 0.72, L.plinthH + (L.archTopY - L.plinthH) * 0.76, 0.08 * S], size: [1.05 * S, 0.24 * S, 1.02 * S], rot: [-0.03, -0.08, 0.28], mat: matRockStrata },
        { name: 'arch_shoulder_ledge_r', pos: [L.halfSpan * 0.76, L.plinthH + (L.archTopY - L.plinthH) * 0.70, -0.06 * S], size: [0.96 * S, 0.24 * S, 0.98 * S], rot: [0.04, 0.10, -0.26], mat: matRockCap }
    ];
    for (const cs of capSpecs) {
        const slab = makeMesh(cs.name, bakeConvexEdgeHighlight(makeRoundedBox(cs.size[0], cs.size[1], cs.size[2], 0.06 * S, 2, 2.35, 0.92)), cs.mat);
        slab.position.set(cs.pos[0], cs.pos[1], cs.pos[2]);
        slab.rotation.set(cs.rot[0], cs.rot[1], cs.rot[2]);
        animGroup.add(slab);
    }

    const hoodooGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.36 * S, 0], [0.30 * S, 0.22 * S], [0.22 * S, 0.56 * S],
        [0.44 * S, 0.76 * S], [0.46 * S, 0.94 * S], [0.30 * S, 1.06 * S], [0, 1.08 * S]
    ], 10, [1.05, 1.0, 0.92]));
    const hoodoo = markNamedPart(makeMesh('pier_r_hoodoo_spire', hoodooGeo, matRockCap));
    hoodoo.position.set(L.halfSpan + 0.52 * S, L.plinthH + 1.10 * S, -0.34 * S);
    hoodoo.rotation.set(0.04, 0.4, -0.06);
    animGroup.add(hoodoo);

    // 5. Walkable Flagstone Trail & Carved Petroglyph Stele
    for (const [si, sx, sz, sw, sd, ry] of [
        [1, -0.18 * S, 1.24 * S, 0.72 * S, 0.54 * S, 0.14],
        [2, 0.16 * S, 0.42 * S, 0.80 * S, 0.58 * S, -0.18],
        [3, -0.12 * S, -0.44 * S, 0.76 * S, 0.56 * S, 0.12],
        [4, 0.14 * S, -1.22 * S, 0.70 * S, 0.52 * S, -0.15]
    ]) {
        const stone = makeMesh(`trail_flagstone_${si}`, makeRoundedBox(sw, 0.09 * S, sd, 0.035 * S, 2, 2.3), matRockCap);
        stone.position.set(sx, L.plinthH + 0.025 * S, sz);
        stone.rotation.y = ry;
        animGroup.add(stone);
    }

    const stele = markNamedPart(makeMesh(
        'petroglyph_stele',
        bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.88 * S, 0.24 * S, 0.04 * S, 2, 2.4, 0.90)),
        matRockStrata
    ));
    stele.position.set(-L.halfSpan + 0.08 * S, L.plinthH + 0.42 * S, 0.94 * S);
    stele.rotation.set(-0.06, 0.22, 0.02);
    animGroup.add(stele);
    mountSurfaceDecal('petroglyph_stele_decal', stele, glyphDecalMat, [0.46 * S, 0.56 * S], {
        face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 6. Sunstone Ember Crystals & Rear Canyon Scatter (Back 3/4 Polish)
    const crystalGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.11 * S, 0.02 * S], [0.14 * S, 0.18 * S], [0.09 * S, 0.36 * S], [0, 0.44 * S]
    ], 6));
    for (const [ci, cx, cy, cz, sc, rx, rz] of [
        [1, -L.halfSpan + 0.42 * S, L.plinthH + 0.18 * S, -0.78 * S, 1.0, -0.18, 0.24],
        [2, -L.halfSpan + 0.54 * S, L.plinthH + 0.14 * S, -0.68 * S, 0.72, 0.12, -0.32],
        [3, L.halfSpan - 0.46 * S, L.plinthH + 0.16 * S, -0.82 * S, 0.84, -0.22, -0.18]
    ]) {
        const crys = makeMesh(`sunstone_crystal_${ci}`, crystalGeo, matGlow, false);
        crys.position.set(cx, cy, cz);
        crys.scale.setScalar(sc);
        crys.rotation.set(rx, ci * 1.1, rz);
        animGroup.add(crys);
    }
    crystalGeo.dispose();

    const pebbleGeo = makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.68, scaleZ: 1.05, seed: 73 });
    for (const [pi, px, pz, sc, ry] of [
        [1, -L.halfSpan * 0.55, -1.28 * S, 1.05, 0.6],
        [2, L.halfSpan * 0.52, -1.24 * S, 0.90, 2.1],
        [3, 0.92 * S, 1.18 * S, 0.76, 1.2]
    ]) {
        const reb = makeMesh(`canyon_scatter_rock_${pi}`, pebbleGeo, matRockMain);
        reb.position.set(px, L.plinthH + 0.08 * S, pz);
        reb.scale.setScalar(sc);
        reb.rotation.y = ry;
        animGroup.add(reb);
    }
    pebbleGeo.dispose();

    // 7. Toggleable Hero Asymmetric Desert Flora, Stone Cairn & Trail Lantern Post
    if (L.hasDesertFloraAndRelic) {
        const cactX = L.halfSpan - 0.16 * S;
        const cactZ = 1.12 * S;
        const rCactus = 0.18 * S;
        const cactusTrunk = markNamedPart(makeMesh(
            'desert_saguaro_trunk',
            makeTaperedTube([
                [cactX, L.plinthH - 0.04 * S, cactZ],
                [cactX + 0.02 * S, L.plinthH + 0.68 * S, cactZ],
                [cactX - 0.01 * S, L.plinthH + 1.38 * S, cactZ + 0.02 * S]
            ], [rCactus * 1.08, rCactus, rCactus * 0.88], 12, 10),
            matCactus
        ));
        const cactusArmL = makeMesh(
            'desert_saguaro_arm_l',
            makeTaperedTube([
                [cactX - 0.06 * S, L.plinthH + 0.58 * S, cactZ],
                [cactX - 0.34 * S, L.plinthH + 0.64 * S, cactZ + 0.04 * S],
                [cactX - 0.38 * S, L.plinthH + 1.08 * S, cactZ + 0.06 * S]
            ], [rCactus * 0.72, rCactus * 0.66, rCactus * 0.58], 10, 8),
            matCactus
        );
        const cactusArmR = makeMesh(
            'desert_saguaro_arm_r',
            makeTaperedTube([
                [cactX + 0.06 * S, L.plinthH + 0.78 * S, cactZ],
                [cactX + 0.30 * S, L.plinthH + 0.84 * S, cactZ - 0.04 * S],
                [cactX + 0.32 * S, L.plinthH + 1.18 * S, cactZ - 0.05 * S]
            ], [rCactus * 0.66, rCactus * 0.60, rCactus * 0.52], 10, 8),
            matCactus
        );
        const cactusFlower = makeMesh(
            'desert_saguaro_flower',
            makeSmoothBlob(0.09 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1, seed: 88 }),
            matFlower
        );
        cactusFlower.position.set(cactX - 0.01 * S, L.plinthH + 1.44 * S, cactZ + 0.02 * S);
        animGroup.add(cactusTrunk, cactusArmL, cactusArmR, cactusFlower);

        // Agave desert rosettes at front-right and rear-left
        const bladeGeo = makeRoundedBox(0.11 * S, 0.38 * S, 0.045 * S, 0.015 * S, 1, 2.4, 0.32);
        for (const [ai, ax, az] of [[1, L.halfSpan - 0.72 * S, 1.24 * S], [2, -L.halfSpan + 0.68 * S, -1.14 * S]]) {
            for (let b = 0; b < 5; b++) {
                const ang = (b / 5) * Math.PI * 2 + ai * 0.4;
                const blade = makeMesh(`desert_agave_${ai}_blade_${b + 1}`, bladeGeo, matCactus);
                blade.position.set(ax + Math.sin(ang) * 0.11 * S, L.plinthH + 0.14 * S, az + Math.cos(ang) * 0.11 * S);
                blade.rotation.set(0.58 * Math.cos(ang), ang, -0.58 * Math.sin(ang));
                animGroup.add(blade);
            }
        }
        bladeGeo.dispose();

        // Balanced 3-Stone Desert Cairn
        const cairnX = -L.halfSpan + 0.72 * S;
        const cairnZ = 1.26 * S;
        for (const [ci, cy, rx, ry, rz] of [
            [1, L.plinthH + 0.09 * S, 0.24 * S, 0.11 * S, 0.20 * S],
            [2, L.plinthH + 0.24 * S, 0.18 * S, 0.09 * S, 0.15 * S],
            [3, L.plinthH + 0.36 * S, 0.12 * S, 0.07 * S, 0.11 * S]
        ]) {
            const cRock = makeMesh(
                `trail_cairn_stone_${ci}`,
                makeSmoothBlob(1.0, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: rx, scaleY: ry, scaleZ: rz, seed: 90 + ci }),
                ci === 2 ? matRockStrata : matRockCap
            );
            cRock.position.set(cairnX + (ci === 2 ? 0.02 * S : 0), cy, cairnZ);
            cRock.rotation.y = ci * 0.7;
            animGroup.add(cRock);
        }

        // Weathered Juniper Trail Lantern Post + Hanging Brass Lantern
        const postX = -L.halfSpan + 0.96 * S;
        const postZ = 0.88 * S;
        const postTopY = L.plinthH + 1.56 * S;
        const lanternPost = markNamedPart(makeMesh(
            'trail_lantern_post',
            makeTaperedTube([
                [postX, L.plinthH - 0.04 * S, postZ],
                [postX - 0.04 * S, L.plinthH + 0.82 * S, postZ + 0.02 * S],
                [postX + 0.02 * S, postTopY, postZ + 0.05 * S]
            ], [0.075 * S, 0.062 * S, 0.052 * S], 10, 8),
            matWood
        ));
        animGroup.add(lanternPost);

        const armEnd = [postX + 0.40 * S, postTopY - 0.06 * S, postZ + 0.10 * S];
        makeStrutBetween('trail_lantern_arm', [postX, postTopY - 0.08 * S, postZ + 0.04 * S], armEnd, 0.026 * S, matBrass, { parent: animGroup, embed: 0.025 * S });
        const lantCenter = [armEnd[0] - 0.04 * S, armEnd[1] - 0.24 * S, armEnd[2]];
        makeStrutBetween('trail_lantern_chain', [lantCenter[0], armEnd[1], lantCenter[2]], [lantCenter[0], lantCenter[1] + 0.12 * S, lantCenter[2]], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

        const lantCapGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.10 * S, 0.07 * S], [0.04 * S, 0.11 * S], [0, 0.12 * S]], 8);
        const lantCap = makeMesh('trail_lantern_cap', lantCapGeo, matBrass);
        lantCap.position.set(lantCenter[0], lantCenter[1] + 0.08 * S, lantCenter[2]);

        const lantBaseGeo = makeLatheProfile([[0, 0], [0.08 * S, 0], [0.11 * S, 0.05 * S], [0, 0.06 * S]], 8);
        const lantBase = makeMesh('trail_lantern_base', lantBaseGeo, matBrass);
        lantBase.position.set(lantCenter[0], lantCenter[1] - 0.13 * S, lantCenter[2]);

        const lantGlass = makeMesh('trail_lantern_glass', makeRoundedBox(0.16 * S, 0.18 * S, 0.16 * S, 0.02 * S, 1, 2.5), matGlass, false);
        lantGlass.position.set(lantCenter[0], lantCenter[1] - 0.01 * S, lantCenter[2]);

        const lantCore = makeMesh('trail_lantern_core', makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.35 }), matGlow, false);
        lantCore.position.set(lantCenter[0], lantCenter[1] - 0.01 * S, lantCenter[2]);

        animGroup.add(lantCap, lantBase, lantGlass, lantCore);
    }

    // 8. Standard Sockets & Walk-Through Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.42], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [crownShiftX, L.archTopY + 0.36 * S, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('trail_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({ name: 'col_arch_plinth', type: 'box', parentNode: animGroup, center: [0, L.plinthH * 0.5, 0], halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5], layer: 'terrain' });
    addCollider({ name: 'col_arch_pier_l', type: 'box', parentNode: animGroup, center: [-L.halfSpan - 0.15 * S, L.plinthH + (L.archTopY - L.plinthH) * 0.48, 0], halfExtents: [0.92 * S, (L.archTopY - L.plinthH) * 0.48, 0.96 * S], layer: 'terrain' });
    addCollider({ name: 'col_arch_pier_r', type: 'box', parentNode: animGroup, center: [L.halfSpan + 0.15 * S, L.plinthH + (L.archTopY - L.plinthH) * 0.48, 0], halfExtents: [0.92 * S, (L.archTopY - L.plinthH) * 0.48, 0.96 * S], layer: 'terrain' });
    addCollider({ name: 'col_arch_span', type: 'box', parentNode: animGroup, center: [crownShiftX, L.archTopY - 0.04 * S, 0.04 * S], halfExtents: [L.halfSpan * 0.78, L.crownThick * 0.62, L.crownDepth * 0.54], layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}