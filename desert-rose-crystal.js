// Asset: desert_rose_crystal | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Sculptural gypsum/barite desert rose mineral rosette on a wind-carved sandstone plinth.
// Concentric beveled lenticular crystal blades, faceted druzy core, asymmetric satellite cluster.

export const meta = {
    id: 'desert_rose_crystal',
    name: 'Desert Rose Crystal',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'mineral_formation', 'night_glow'],
    sceneTags: ['crystal', 'desert_rose', 'mineral', 'gypsum', 'arid_desert', 'rock', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sahara_rose', options: ['sahara_rose', 'alabaster_selenite', 'amethyst_barite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        petalTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasSatelliteClusters: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sahara Desert Rose', values: { colorway: 'sahara_rose', accentColor: '', petalTiers: 3, hasSatelliteClusters: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Selenite Bud', values: { colorway: 'alabaster_selenite', accentColor: '', petalTiers: 2, hasSatelliteClusters: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Grand Dune Bloom', values: { colorway: 'sahara_rose', accentColor: '', petalTiers: 4, hasSatelliteClusters: true, nightMode: false, scale: 1.30 } },
        night_or_state: { label: 'Sun-Charged Barite', values: { colorway: 'amethyst_barite', accentColor: '#FF9E2C', petalTiers: 3, hasSatelliteClusters: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crown Selenite Solitaire', values: { colorway: 'alabaster_selenite', accentColor: '#FF6B8B', petalTiers: 4, hasSatelliteClusters: false, nightMode: false, scale: 1.10 } }
    },
    relatedAssets: ['sandstone_mesa_arch', 'desert_saguaro_cactus', 'oasis_date_palm', 'sun_bleached_waystone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeImplicitBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, inferWorldTerrainRoleProfile,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sahara_rose', 'alabaster_selenite', 'amethyst_barite'], 'sahara_rose');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const petalTiers = clampInt(options.petalTiers, 2, 4, 3);
    const hasSatelliteClusters = options.hasSatelliteClusters !== undefined ? Boolean(options.hasSatelliteClusters) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.30, 1.0);

    setAppliedOptions({ colorway, accentColor, petalTiers, hasSatelliteClusters, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sahara_rose: {
            sandstone: '#B97B56',
            sand: '#E2C285',
            petalMain: '#D89E7E',
            petalInner: '#F1C7B2',
            facet: '#F8DFCE',
            glow: '#FF9E2C'
        },
        alabaster_selenite: {
            sandstone: '#A98B6F',
            sand: '#E6D4B2',
            petalMain: '#E4D8C8',
            petalInner: '#F7EFE4',
            facet: '#FFF8EE',
            glow: '#FFBE6B'
        },
        amethyst_barite: {
            sandstone: '#8B5E58',
            sand: '#D4AC86',
            petalMain: '#B9889B',
            petalInner: '#DFB6C6',
            facet: '#F2D6E2',
            glow: '#FF5E8A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sahara_rose;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        petalTiers,
        hasSatelliteClusters,
        rPlinth: 0.56 * S,
        plinthH: 0.13 * S,
        rMound: 0.44 * S,
        moundH: 0.16 * S,
        heartY: 0.27 * S,
        rHeart: 0.14 * S,
        petalBaseW: 0.11 * S,
        petalMaxW: 0.25 * S,
        petalLen: 0.34 * S,
        petalThick: 0.036 * S,
        rPlaque: 0.088 * S,
        plaqueH: 0.036 * S,
        crownTopY: (0.60 + (petalTiers - 2) * 0.04) * S
    });

    const matSandstone = makeMat('mat_rose_sandstone', 'stone_mineral', {
        color: pal.sandstone, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'warm', aoBottom: 0.56
    });
    const matSand = makeMat('mat_rose_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.86, metalness: 0.01,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.62
    });
    const matPetalMain = makeMat('mat_rose_petal_main', 'stone_mineral', {
        color: pal.petalMain, roughness: 0.62, metalness: 0.04,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.58
    });
    const matPetalInner = makeMat('mat_rose_petal_inner', 'secondary_trim', {
        color: pal.petalInner, roughness: 0.42, metalness: 0.08,
        aoMode: 'warm', aoBottom: 0.66
    });
    const matCrystalFacet = makeMat('mat_rose_crystal_facet', 'glass_clear', {
        color: pal.facet, roughness: 0.14, metalness: 0.16,
        hdrMetalness: 0.35, clearcoat: 0.35, clearcoatRoughness: 0.15
    });
    const matBrass = makeMat('mat_rose_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCoreGlow = makeMat('mat_rose_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCoreGlow, { pulseHz: 0.45, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sahara_rose;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rose_sandstone) matByName.mat_rose_sandstone.color.set(p.sandstone);
        if (matByName.mat_rose_sand) matByName.mat_rose_sand.color.set(p.sand);
        if (matByName.mat_rose_petal_main) matByName.mat_rose_petal_main.color.set(p.petalMain);
        if (matByName.mat_rose_petal_inner) matByName.mat_rose_petal_inner.color.set(p.petalInner);
        if (matByName.mat_rose_crystal_facet) matByName.mat_rose_crystal_facet.color.set(p.facet);
        if (matByName.mat_rose_core_glow) {
            matByName.mat_rose_core_glow.color.set(g);
            setDayEmissive(matByName.mat_rose_core_glow, g, 0.18);
            setNightEmissive(matByName.mat_rose_core_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('desert_rose_base_grp');
    const rosetteGroup = makeGroup('desert_rose_rosette_grp');
    animGroup.add(baseGroup, rosetteGroup);

    // 1. Stepped sandstone diorama plinth (grounded flush at y = 0)
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.22],
        [L.rPlinth * 0.98, L.plinthH * 0.72],
        [L.rPlinth * 0.90, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile(plinthProfile, 22, [1.06, 1.0, 0.94], 38));
    const plinthMesh = markNamedPart(makeMesh('sandstone_plinth', plinthGeo, matSandstone));
    baseGroup.add(plinthMesh);

    // Wind-rippled sand cushion embedded cleanly on top of plinth
    const moundGeo = makeSmoothBlob(L.rMound, {
        wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.6,
        scaleX: 1.08, scaleY: 0.34, scaleZ: 0.98, seed: 17
    });
    const moundMesh = markNamedPart(makeMesh('dune_sand_mound', moundGeo, matSand));
    moundMesh.position.set(0, L.plinthH + 0.028 * S, 0);
    baseGroup.add(moundMesh);

    // Asymmetric layered sandstone strata ledges (embedded into plinth & mound)
    const ledgeLGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.10 * S, 0.24 * S, 0.032 * S, 2, 2.35, 0.88));
    const ledgeL = makeMesh('sandstone_ledge_l', ledgeLGeo, matSandstone);
    ledgeL.position.set(0.24 * S, L.plinthH + 0.03 * S, -0.14 * S);
    ledgeL.rotation.set(0.04, 0.42, -0.06);
    baseGroup.add(ledgeL);

    const ledgeRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.09 * S, 0.22 * S, 0.028 * S, 2, 2.35, 0.86));
    const ledgeR = makeMesh('sandstone_ledge_r', ledgeRGeo, matSandstone);
    ledgeR.position.set(-0.23 * S, L.plinthH + 0.025 * S, 0.16 * S);
    ledgeR.rotation.set(-0.05, -0.55, 0.05);
    baseGroup.add(ledgeR);

    // Wind-eroded porous sandstone matrix anchoring the central rosette
    const coreMatrixGeo = makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.04 * S, 0], r: 0.21 * S },
        { op: 'add', pos: [0.11 * S, 0.02 * S, 0.06 * S], r: 0.14 * S },
        { op: 'add', pos: [-0.10 * S, 0.03 * S, -0.07 * S], r: 0.15 * S },
        { op: 'add', pos: [0.02 * S, 0.12 * S, -0.02 * S], r: 0.13 * S },
        { op: 'sub', pos: [0.14 * S, 0.13 * S, 0.10 * S], r: 0.075 * S },
        { op: 'sub', pos: [-0.14 * S, 0.11 * S, 0.09 * S], r: 0.07 * S }
    ], { resolution: 14, blend: 0.06 * S, noiseAmp: 0.018 * S, noiseFreq: 4.5, seed: 42 }));
    const coreMatrix = markNamedPart(makeMesh('sandstone_matrix_core', bakeConvexEdgeHighlight(coreMatrixGeo), matSandstone));
    coreMatrix.position.set(0, L.plinthH + 0.06 * S, 0);
    baseGroup.add(coreMatrix);

    // 2. Faceted druzy mineral heart & localized solar-charged core crystals
    const heartGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rHeart * 0.62, {
        wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.2, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: 91
    })));
    const heartMesh = markNamedPart(makeMesh('crystal_druzy_heart', heartGeo, matCoreGlow));
    heartMesh.position.set(0, L.heartY + 0.05 * S, 0);
    rosetteGroup.add(heartMesh);

    const spireProfile = [
        [0, 0],
        [0.034 * S, 0],
        [0.038 * S, 0.09 * S],
        [0.024 * S, 0.16 * S],
        [0, 0.21 * S]
    ];
    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(spireProfile, 6, null, 20)));
    for (const [si, sx, sz, rx, rz, sc] of [
        [1, 0.01 * S, 0.01 * S, 0.08, -0.06, 1.08],
        [2, -0.042 * S, 0.032 * S, 0.26, 0.24, 0.82],
        [3, 0.044 * S, -0.034 * S, -0.22, -0.26, 0.78]
    ]) {
        const spire = makeMesh(`core_quartz_spire_${si}`, spireGeo, si === 1 ? matCoreGlow : matCrystalFacet);
        spire.position.set(sx, L.heartY + 0.03 * S, sz);
        spire.rotation.set(rx, si * 1.1, rz);
        spire.scale.setScalar(sc);
        rosetteGroup.add(spire);
    }
    spireGeo.dispose();

    // 3. Concentric lenticular desert rose crystal petals (Beveled tabular plates)
    const makePetalGeo = (len, maxW, thick) => {
        const hwBase = maxW * 0.28;
        const hwMid = maxW * 0.50;
        const hwTip = maxW * 0.36;
        const pts = [
            [-hwBase, 0],
            [-hwMid * 0.94, len * 0.34],
            [-hwMid, len * 0.64],
            [-hwTip, len * 0.88],
            [0, len],
            [hwTip, len * 0.88],
            [hwMid, len * 0.64],
            [hwMid * 0.94, len * 0.34],
            [hwBase, 0]
        ];
        return bakeConvexEdgeHighlight(makeBeveledExtrude(pts, thick, thick * 0.28, {
            axis: 'z', cornerRadius: maxW * 0.08, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
        }));
    };

    const innerPetalGeo = makePetalGeo(L.petalLen * 0.76, L.petalMaxW * 0.74, L.petalThick * 0.86);
    const midPetalGeo = makePetalGeo(L.petalLen * 0.96, L.petalMaxW * 0.96, L.petalThick);
    const outerPetalGeo = makePetalGeo(L.petalLen * 1.12, L.petalMaxW * 1.12, L.petalThick * 1.08);
    const crownPetalGeo = makePetalGeo(L.petalLen * 0.88, L.petalMaxW * 0.86, L.petalThick * 0.92);

    const mountPetalRing = (prefix, count, geo, mat, cfg) => {
        for (let i = 0; i < count; i++) {
            const az = cfg.azOffset + (i / count) * Math.PI * 2 + (rand() - 0.5) * 0.14;
            const tilt = cfg.tiltRad + (rand() - 0.5) * 0.10;
            const roll = (rand() - 0.5) * cfg.rollJitter;
            const radialDist = cfg.rOffset * (0.94 + rand() * 0.12);
            const holder = makeGroup(`${prefix}_h_${i + 1}`);
            holder.position.set(Math.sin(az) * radialDist, cfg.yBase + (rand() - 0.5) * 0.014 * S, Math.cos(az) * radialDist);
            holder.rotation.set(0, az, 0);

            const blade = makeMesh(`${prefix}_petal_${i + 1}`, geo, mat);
            blade.rotation.set(tilt, 0, roll);
            blade.position.set(0, -0.025 * S, 0);
            holder.add(blade);
            rosetteGroup.add(holder);
        }
    };

    // Tier 1: Inner upright rose calyx (always present)
    mountPetalRing('inner', 5, innerPetalGeo, matPetalInner, {
        azOffset: 0.22, tiltRad: 0.44, rollJitter: 0.18, rOffset: 0.042 * S, yBase: L.heartY + 0.03 * S
    });

    // Tier 2: Mid full-bloom radiating plates (always present)
    mountPetalRing('mid', 7, midPetalGeo, matPetalMain, {
        azOffset: 0.68, tiltRad: 0.86, rollJitter: 0.24, rOffset: 0.072 * S, yBase: L.heartY
    });

    // Tier 3: Outer sweeping rosette skirt (petalTiers >= 3)
    if (L.petalTiers >= 3) {
        mountPetalRing('outer', 8, outerPetalGeo, matPetalMain, {
            azOffset: 0.15, tiltRad: 1.18, rollJitter: 0.22, rOffset: 0.105 * S, yBase: L.heartY - 0.032 * S
        });
    }

    // Tier 4: Grand interlocking crest plates (petalTiers >= 4)
    if (L.petalTiers >= 4) {
        mountPetalRing('crest', 6, crownPetalGeo, matPetalInner, {
            azOffset: 0.45, tiltRad: 0.64, rollJitter: 0.34, rOffset: 0.064 * S, yBase: L.heartY + 0.045 * S
        });
    }

    innerPetalGeo.dispose();
    midPetalGeo.dispose();
    outerPetalGeo.dispose();
    crownPetalGeo.dispose();

    // 4. Engraved desert hieroglyphic brass specimen medallion on front-left plinth apron
    const plaqueX = -0.34 * S, plaqueZ = 0.26 * S;
    const plaqueRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlaque * 1.10, 0], [L.rPlaque * 1.06, L.plaqueH], [0, L.plaqueH]
    ], 18));
    const plaqueRim = markNamedPart(makeMesh('specimen_plaque_rim', plaqueRimGeo, matBrass));
    plaqueRim.position.set(plaqueX, L.plinthH - 0.010 * S, plaqueZ);
    baseGroup.add(plaqueRim);

    const plaqueCapGeo = makeLatheProfile([
        [0, 0], [L.rPlaque * 0.94, 0], [L.rPlaque * 0.94, L.plaqueH * 0.40], [0, L.plaqueH * 0.40]
    ], 18);
    const plaqueCap = makeMesh('specimen_plaque_cap', plaqueCapGeo, matSandstone);
    plaqueCap.position.set(plaqueX, L.plinthH - 0.010 * S + L.plaqueH * 0.68, plaqueZ);
    baseGroup.add(plaqueCap);

    const glyphMat = makeCanvasDecal('mat_rose_desert_glyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.sandstone, primaryColor: '#E6B84C', accentColor: pal.petalInner
        });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.28 });
    mountSurfaceDecal('specimen_plaque_glyph', plaqueCap, glyphMat, [L.rPlaque * 1.56, L.rPlaque * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: baseGroup
    });

    // 5. Hero Asymmetry: Satellite mini desert rose, back-left wind-carved hoodoo & desert pebbles
    if (L.hasSatelliteClusters) {
        const satGroup = makeGroup('satellite_rosette_grp');
        satGroup.position.set(0.32 * S, L.plinthH + 0.055 * S, 0.20 * S);
        satGroup.rotation.set(0.18, 0.55, -0.22);
        animGroup.add(satGroup);

        const satCore = makeMesh('satellite_matrix_core', makeFaceted(makeSmoothBlob(0.075 * S, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.0, scaleY: 0.8, scaleZ: 1.0, seed: 63
        })), matSandstone);
        satGroup.add(satCore);

        const satPetalGeo = makePetalGeo(0.145 * S, 0.115 * S, 0.020 * S);
        for (let k = 0; k < 5; k++) {
            const az = (k / 5) * Math.PI * 2 + 0.3;
            const sh = makeGroup(`sat_blade_h_${k + 1}`);
            sh.rotation.set(0, az, 0);
            const sb = makeMesh(`satellite_petal_${k + 1}`, satPetalGeo, k % 2 === 0 ? matPetalInner : matPetalMain);
            sb.rotation.set(0.72 + (rand() - 0.5) * 0.12, 0, (rand() - 0.5) * 0.18);
            sb.position.set(0, -0.012 * S, 0.022 * S);
            sh.add(sb);
            satGroup.add(sh);
        }
        satPetalGeo.dispose();

        // Back-left weathered hoodoo rock + emerging crystal buds (polishes back_34 & top_down)
        const hoodoo = markNamedPart(makeMesh('sandstone_hoodoo_spire', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.26 * S, 0.16 * S, 0.036 * S, 2, 2.4, 0.72)), matSandstone));
        hoodoo.position.set(-0.27 * S, L.plinthH + 0.11 * S, -0.22 * S);
        hoodoo.rotation.set(-0.08, 0.36, 0.12);
        baseGroup.add(hoodoo);

        const budGeo = makePetalGeo(0.11 * S, 0.085 * S, 0.016 * S);
        for (const [bi, bx, by, bz, rx, ry, rz] of [
            [1, -0.22 * S, L.plinthH + 0.16 * S, -0.18 * S, 0.45, 0.9, -0.35],
            [2, -0.30 * S, L.plinthH + 0.14 * S, -0.16 * S, 0.62, -0.5, 0.28]
        ]) {
            const bud = makeMesh(`hoodoo_crystal_bud_${bi}`, budGeo, matPetalInner);
            bud.position.set(bx, by, bz);
            bud.rotation.set(rx, ry, rz);
            rosetteGroup.add(bud);
        }
        budGeo.dispose();

        // Grounded sandstone pebbles within plinth footprint
        const pebGeo = makeFaceted(makeSmoothBlob(0.055 * S, { wSeg: 7, hSeg: 6, amp: 0.15, scaleX: 1.25, scaleY: 0.68, scaleZ: 0.95, seed: 29 }));
        for (const [pi, px, pz, sc, ry] of [
            [1, 0.14 * S, 0.35 * S, 1.0, 0.4],
            [2, -0.12 * S, 0.37 * S, 0.78, 1.8],
            [3, 0.34 * S, -0.24 * S, 0.92, 2.5]
        ]) {
            const peb = makeMesh(`desert_pebble_${pi}`, pebGeo, matSandstone);
            peb.position.set(px, L.plinthH + 0.016 * S, pz);
            peb.rotation.y = ry;
            peb.scale.setScalar(sc);
            baseGroup.add(peb);
        }
        pebGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.82], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.crownTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, [0, L.heartY + 0.05 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(baseGroup, { name: 'col_desert_rose_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(rosetteGroup, { name: 'col_desert_rose_crystal', type: 'sphere', parentNode: animGroup, layer: 'terrain' });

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