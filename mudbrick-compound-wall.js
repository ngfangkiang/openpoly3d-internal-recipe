// Asset: mudbrick_compound_wall | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m desert adobe compound perimeter wall with recessed alcoves, timber torons, and top trim variants.
// 4-view hero polish: exterior mudbrick facade (+Z), courtyard niche & amphora (-Z), stepped parapet (+Y), warm lantern night state.

export const meta = {
    id: 'mudbrick_compound_wall',
    name: 'Mudbrick Compound Wall',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'courtyard_perimeter', 'wall_mount'],
    sceneTags: ['desert', 'mudbrick', 'adobe', 'compound', 'wall', 'modular', 'boundary', 'arid'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ochre_adobe', options: ['ochre_adobe', 'sunbaked_terracotta', 'oasis_limewash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'stepped_merlons', options: ['stepped_merlons', 'rounded_coping', 'timber_eave'] },
        hasLanternAndBeams: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Ochre Merlon Wall',
            values: { colorway: 'ochre_adobe', accentColor: '', wallHeight: 2.8, topTrimStyle: 'stepped_merlons', hasLanternAndBeams: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Coping Wall',
            values: { colorway: 'ochre_adobe', accentColor: '', wallHeight: 2.2, topTrimStyle: 'rounded_coping', hasLanternAndBeams: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Terracotta Timber Eave',
            values: { colorway: 'sunbaked_terracotta', accentColor: '', wallHeight: 3.4, topTrimStyle: 'timber_eave', hasLanternAndBeams: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Oasis Night Wall',
            values: { colorway: 'ochre_adobe', accentColor: '#FF9E2C', wallHeight: 2.8, topTrimStyle: 'timber_eave', hasLanternAndBeams: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Limewash Bastion Wall',
            values: { colorway: 'oasis_limewash', accentColor: '#00E5FF', wallHeight: 3.0, topTrimStyle: 'stepped_merlons', hasLanternAndBeams: false, nightMode: false }
        }
    },
    relatedAssets: ['mudbrick_compound_gate', 'mudbrick_corner_bastion', 'desert_courtyard_well', 'adobe_watchtower_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ochre_adobe', 'sunbaked_terracotta', 'oasis_limewash'], 'ochre_adobe');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.2, 3.4, 2.8);
    const topTrimStyle = pick(options.topTrimStyle, ['stepped_merlons', 'rounded_coping', 'timber_eave'], 'stepped_merlons');
    const hasLanternAndBeams = options.hasLanternAndBeams !== undefined ? Boolean(options.hasLanternAndBeams) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasLanternAndBeams, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ochre_adobe: {
            plaster: '#D8B382', trim: '#B98E5C', terracotta: '#A85D3B',
            wood: '#6F4A2B', iron: '#3A3E46', flame: '#FF9E2C'
        },
        sunbaked_terracotta: {
            plaster: '#C97C56', trim: '#9E5839', terracotta: '#844229',
            wood: '#5B3A21', iron: '#353941', flame: '#FF9E2C'
        },
        oasis_limewash: {
            plaster: '#E8DFCF', trim: '#C6B69C', terracotta: '#B26C48',
            wood: '#7A5434', iron: '#38404B', flame: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ochre_adobe;
    const flameHex = resolveHex(accentColor, pal.flame);

    const dadoH = 0.42;
    const corniceH = 0.20;
    const bodyH = wallHeight - dadoH - corniceH;
    const nicheH = Math.min(0.84, bodyH * 0.46);
    const nicheY = dadoH + 0.08 + nicheH * 0.5;
    const backNicheH = Math.min(0.76, bodyH * 0.44);
    const backNicheY = dadoH + 0.14 + backNicheH * 0.5;
    const bodyCenterY = dadoH + bodyH * 0.5;
    const lintelTopY = nicheY + nicheH * 0.5 + 0.085;
    const motifY = lintelTopY + (dadoH + bodyH - lintelTopY) * 0.5;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH,
        dadoD: 0.44,
        corniceH,
        corniceD: 0.42,
        bodyH,
        bodyCenterY,
        buttressX: 0.80,
        buttressW: 0.24,
        buttressD: 0.45,
        nicheW: 0.72,
        nicheH,
        nicheD: 0.09,
        nicheY,
        backNicheW: 0.64,
        backNicheH,
        backNicheY,
        motifY,
        motifOffsetY: motifY - bodyCenterY,
        rToron: 0.042,
        rAmphoraMax: 0.092,
        smooth: Math.max(2.2, Math.min(2.65, roleProfile.smoothness || 2.4))
    });

    const matPlaster = makeMat('mat_adobe_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_adobe_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTerracotta = makeMat('mat_terracotta', 'stone_mineral', {
        color: pal.terracotta, roughness: 0.78, metalness: 0.03,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_palm_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_bronze_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#FFF2D6', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.25,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matMotifDecal = makeCanvasDecal('mat_motif_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: pal.trim, primaryColor: pal.terracotta, accentColor: pal.plaster, transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.82, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ochre_adobe;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_adobe_plaster) matByName.mat_adobe_plaster.color.set(p.plaster);
        if (matByName.mat_adobe_trim) matByName.mat_adobe_trim.color.set(p.trim);
        if (matByName.mat_terracotta) matByName.mat_terracotta.color.set(p.terracotta);
        if (matByName.mat_palm_wood) matByName.mat_palm_wood.color.set(p.wood);
        if (matByName.mat_bronze_iron) matByName.mat_bronze_iron.color.set(p.iron);
        if (matByName.mat_lantern_flame) {
            matByName.mat_lantern_flame.color.set(f);
            setDayEmissive(matByName.mat_lantern_flame, f, 0.25);
            setNightEmissive(matByName.mat_lantern_flame, f, 1.55);
        }
    });

    // Primary 3-tier seamless 2.000m wall courses (flat x = ±1.000m mating faces, non-overlapping Y)
    const dadoMesh = markNamedPart(makeMesh(
        'wall_dado_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.016, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const coreWall = markNamedPart(makeMesh(
        'wall_core_main',
        makeRoundedBox(L.wallW, L.bodyH, L.wallD, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matPlaster
    ));
    coreWall.position.set(0, L.bodyCenterY, 0);
    animGroup.add(coreWall);

    const friezeBand = markNamedPart(makeMesh(
        'wall_frieze_band',
        makeRoundedBox(L.wallW, L.corniceH, L.corniceD, 0.016, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    friezeBand.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(friezeBand);

    // Water-table bevel ledges on both +Z and -Z (inset |x| <= 0.996m)
    const ledgeGeo = makeRoundedBox(1.992, 0.044, 0.052, 0.012, 2, L.smooth);
    for (const [tag, sgnZ] of [['f', 1], ['b', -1]]) {
        const ledge = makeMesh(`wall_dado_ledge_${tag}`, ledgeGeo, matTerracotta);
        ledge.position.set(0, L.dadoH + 0.014, sgnZ * (L.wallD * 0.5 + 0.022));
        animGroup.add(ledge);
    }
    ledgeGeo.dispose();

    // Engaged mudbrick pilasters / buttresses (strictly inboard of |x| <= 0.94m)
    const buttressH = L.bodyH - 0.04;
    const buttressGeo = makeRoundedBox(L.buttressW, buttressH, L.buttressD, 0.022, { segments: 2, smoothness: L.smooth, taper: 0.92 });
    const buttressCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW + 0.036, 0.056, L.buttressD + 0.032, 0.014, 2, L.smooth));
    for (const [tag, sgnX] of [['l', -1], ['r', 1]]) {
        const bx = sgnX * L.buttressX;
        const buttress = markNamedPart(makeMesh(`wall_buttress_${tag}`, buttressGeo, matTrim));
        buttress.position.set(bx, L.dadoH + buttressH * 0.5, 0);
        animGroup.add(buttress);

        const cap = makeMesh(`wall_buttress_cap_${tag}`, buttressCapGeo, matTerracotta);
        cap.position.set(bx, L.dadoH + buttressH + 0.024, 0);
        animGroup.add(cap);
    }
    buttressGeo.dispose();
    buttressCapGeo.dispose();

    // Front (+Z) recessed desert alcove + sill + carved timber lintel
    const frontNicheZ = L.wallD * 0.5 + L.nicheD * 0.5 - 0.012;
    const frontNiche = markNamedPart(makeMesh(
        'wall_front_niche',
        makeRecessedPanel(L.nicheW, L.nicheH, L.nicheD, 0.075, 0.062, 0.012, { face: '+z' }),
        matTrim
    ));
    frontNiche.position.set(0, L.nicheY, frontNicheZ);
    animGroup.add(frontNiche);

    const frontSill = makeMesh(
        'wall_front_niche_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.nicheW + 0.12, 0.062, 0.125, 0.014, 2, L.smooth)),
        matTerracotta
    );
    frontSill.position.set(0, L.nicheY - L.nicheH * 0.5 - 0.026, L.wallD * 0.5 + 0.044);
    animGroup.add(frontSill);

    const frontLintel = markNamedPart(makeMesh(
        'wall_front_niche_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.nicheW + 0.18, 0.078, 0.115, 0.014, 2, L.smooth)),
        matWood
    ));
    frontLintel.position.set(0, L.nicheY + L.nicheH * 0.5 + 0.036, L.wallD * 0.5 + 0.038);
    animGroup.add(frontLintel);

    // Back (-Z) courtyard recessed alcove + sill + timber lintel
    const backNicheZ = -(L.wallD * 0.5 + L.nicheD * 0.5 - 0.012);
    const backNiche = markNamedPart(makeMesh(
        'wall_back_niche',
        makeRecessedPanel(L.backNicheW, L.backNicheH, L.nicheD, 0.07, 0.062, 0.012, { face: '-z' }),
        matTrim
    ));
    backNiche.position.set(0, L.backNicheY, backNicheZ);
    animGroup.add(backNiche);

    const backSill = markNamedPart(makeMesh(
        'wall_back_niche_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.backNicheW + 0.10, 0.062, 0.15, 0.014, 2, L.smooth)),
        matTerracotta
    ));
    backSill.position.set(0, L.backNicheY - L.backNicheH * 0.5 - 0.026, -(L.wallD * 0.5 + 0.056));
    animGroup.add(backSill);

    const backLintel = makeMesh(
        'wall_back_niche_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.backNicheW + 0.16, 0.074, 0.11, 0.014, 2, L.smooth)),
        matWood
    );
    backLintel.position.set(0, L.backNicheY + L.backNicheH * 0.5 + 0.034, -(L.wallD * 0.5 + 0.036));
    animGroup.add(backLintel);

    // Weathered exposed mudbrick relief courses (deterministic, inboard of buttresses & niches)
    const brickSpecs = [
        [-0.50, L.dadoH + L.bodyH * 0.24, 1, 0.20, 0.095],
        [0.50, L.dadoH + L.bodyH * 0.36, 1, 0.22, 0.092],
        [-0.52, L.dadoH + L.bodyH * 0.68, 1, 0.18, 0.088],
        [0.52, L.dadoH + L.bodyH * 0.74, -1, 0.21, 0.094],
        [-0.50, L.dadoH + L.bodyH * 0.30, -1, 0.19, 0.090],
        [0.48, L.dadoH + L.bodyH * 0.18, -1, 0.18, 0.085]
    ];
    for (let i = 0; i < brickSpecs.length; i++) {
        const [bx, by, sgnZ, bw, bh] = brickSpecs[i];
        const bGeo = makeRoundedBox(bw, bh, 0.028, 0.008, 1, 2.4);
        const brick = makeMesh(`wall_exposed_brick_${i + 1}`, bGeo, i % 2 === 0 ? matTerracotta : matTrim);
        brick.position.set(bx, by, sgnZ * (L.wallD * 0.5 + 0.005));
        brick.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(brick);
        bGeo.dispose();
    }

    // Asymmetric terracotta rainwater drainage spout (mizab) on upper cornice (+Z)
    const spoutPts = [
        [-0.055, 0.032], [-0.055, -0.042], [0.055, -0.042], [0.055, 0.032],
        [0.036, 0.032], [0.036, -0.022], [-0.036, -0.022], [-0.036, 0.032]
    ];
    const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, 0.28, 0.008, { axis: 'z', cornerRadius: 0.006 }));
    const spoutMesh = markNamedPart(makeMesh('wall_drain_spout', spoutGeo, matTerracotta));
    spoutMesh.position.set(0.50, L.wallH - L.corniceH * 0.52, L.corniceD * 0.5 + 0.10);
    spoutMesh.rotation.x = 0.08;
    animGroup.add(spoutMesh);
    spoutGeo.dispose();

    const spoutCollar = makeMesh(
        'wall_drain_collar',
        makeRoundedBox(0.15, 0.11, 0.05, 0.012, 2, L.smooth),
        matTrim
    );
    spoutCollar.position.set(0.50, L.wallH - L.corniceH * 0.5, L.corniceD * 0.5 + 0.012);
    animGroup.add(spoutCollar);

    // Circular carved desert sunburst medallion decal on unobstructed upper front wall
    mountSurfaceDecal('wall_motif_decal', coreWall, matMotifDecal, [0.30, 0.30], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005,
        offsetUV: [0, L.motifOffsetY], conformToSurface: 'auto'
    });

    // Top trim variants (strictly inset |x| <= 0.996m so 2.000m modular tiling stays exact)
    if (topTrimStyle === 'stepped_merlons') {
        const merlonPts = [
            [-0.17, 0.0], [0.17, 0.0], [0.17, 0.13], [0.11, 0.13],
            [0.11, 0.24], [0.055, 0.24], [0.055, 0.33], [-0.055, 0.33],
            [-0.055, 0.24], [-0.11, 0.24], [-0.11, 0.13], [-0.17, 0.13]
        ];
        const merlonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(merlonPts, L.wallD - 0.02, 0.014, { axis: 'z', cornerRadius: 0.010 }));
        const merlonXs = [-0.75, -0.25, 0.25, 0.75];
        for (let i = 0; i < merlonXs.length; i++) {
            const m = markNamedPart(makeMesh(`parapet_merlon_${i + 1}`, merlonGeo, matPlaster));
            m.position.set(merlonXs[i], L.wallH - 0.012, 0);
            animGroup.add(m);
        }
        merlonGeo.dispose();

        const crenelGeo = makeRoundedBox(0.14, 0.05, L.wallD - 0.04, 0.012, 1, L.smooth);
        for (const [ci, cx] of [[1, -0.50], [2, 0.0], [3, 0.50]]) {
            const c = makeMesh(`parapet_crenel_cap_${ci}`, crenelGeo, matTerracotta);
            c.position.set(cx, L.wallH + 0.018, 0);
            animGroup.add(c);
        }
        crenelGeo.dispose();
    } else if (topTrimStyle === 'rounded_coping') {
        const copingCap = markNamedPart(makeMesh(
            'parapet_coping_cap',
            makeRoundedBox(1.992, 0.13, L.corniceD + 0.03, 0.048, 2, 2.3),
            matPlaster
        ));
        copingCap.position.set(0, L.wallH + 0.058, 0);
        animGroup.add(copingCap);

        const jointGeo = makeRoundedBox(0.055, 0.145, L.corniceD + 0.045, 0.014, 2, L.smooth);
        for (const [ji, jx] of [[1, -0.56], [2, 0.0], [3, 0.56]]) {
            const joint = makeMesh(`parapet_coping_joint_${ji}`, jointGeo, matTerracotta);
            joint.position.set(jx, L.wallH + 0.062, 0);
            animGroup.add(joint);
        }
        jointGeo.dispose();
    } else {
        const eaveDeck = markNamedPart(makeMesh(
            'parapet_timber_eave',
            makeRoundedBox(1.992, 0.056, 0.72, 0.014, 2, L.smooth),
            matWood
        ));
        eaveDeck.position.set(0, L.wallH + 0.09, 0.08);
        eaveDeck.rotation.x = 0.18;
        animGroup.add(eaveDeck);

        const fascia = makeMesh(
            'parapet_eave_fascia',
            bakeConvexEdgeHighlight(makeRoundedBox(1.990, 0.072, 0.048, 0.010, 1, L.smooth)),
            matTerracotta
        );
        fascia.position.set(0, L.wallH + 0.025, 0.43);
        animGroup.add(fascia);

        const rafterGeo = makeRoundedBox(0.068, 0.078, 0.78, 0.012, 1, L.smooth);
        const rafterXs = [-0.74, -0.25, 0.25, 0.74];
        for (let i = 0; i < rafterXs.length; i++) {
            const r = makeMesh(`parapet_eave_rafter_${i + 1}`, rafterGeo, matWood);
            r.position.set(rafterXs[i], L.wallH + 0.036, 0.08);
            r.rotation.x = 0.18;
            animGroup.add(r);
        }
        rafterGeo.dispose();

        const corbelGeo = makeRoundedBox(0.064, 0.16, 0.22, 0.012, 1, L.smooth);
        for (const [bi, bx] of [[1, -0.74], [2, 0.0], [3, 0.74]]) {
            const corbel = makeMesh(`parapet_eave_corbel_${bi}`, corbelGeo, matWood);
            corbel.position.set(bx, L.wallH - 0.045, L.corniceD * 0.5 + 0.08);
            corbel.rotation.x = -0.35;
            animGroup.add(corbel);
        }
        corbelGeo.dispose();
    }

    // Optional protruding palm-wood toron beams, wrought-iron desert lantern (+Z), and courtyard amphora (-Z)
    if (hasLanternAndBeams) {
        const beamLen = L.wallD + 0.34;
        const toronGeo = makeLatheProfile([
            [0, -beamLen * 0.5],
            [L.rToron * 0.78, -beamLen * 0.5],
            [L.rToron, -beamLen * 0.46],
            [L.rToron * 1.04, 0],
            [L.rToron, beamLen * 0.46],
            [L.rToron * 0.78, beamLen * 0.5],
            [0, beamLen * 0.5]
        ], 10);
        const toronXs = [-0.60, -0.32, 0.32, 0.60];
        const toronY = L.dadoH + L.bodyH - 0.12;
        for (let i = 0; i < toronXs.length; i++) {
            const beam = markNamedPart(makeMesh(`wall_toron_beam_${i + 1}`, toronGeo, matWood));
            beam.position.set(toronXs[i], toronY, 0.02);
            beam.rotation.set(Math.PI * 0.5 + (rand() - 0.5) * 0.05, 0, (rand() - 0.5) * 0.05);
            animGroup.add(beam);
        }
        toronGeo.dispose();

        // Wrought-iron desert lantern sconce mounted onto left buttress (+Z)
        const lanX = -L.buttressX;
        const lanY = L.dadoH + L.bodyH * 0.56;
        const lanBackZ = L.buttressD * 0.5 - 0.008;

        const backplate = makeMesh('lantern_backplate', bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.22, 0.032, 0.010, 1, 2.5)), matIron);
        backplate.position.set(lanX, lanY, lanBackZ + 0.010);
        animGroup.add(backplate);

        const arm = makeMesh('lantern_bracket_arm', makeRoundedBox(0.032, 0.036, 0.18, 0.008, 1, 2.5), matIron);
        arm.position.set(lanX, lanY + 0.065, lanBackZ + 0.095);
        animGroup.add(arm);

        const lanCenterZ = lanBackZ + 0.165;
        const capGeo = makeLatheProfile([
            [0, 0.09], [0.022, 0.08], [0.042, 0.04], [0.082, 0.0], [0.072, -0.012], [0, -0.012]
        ], 10);
        const lanCap = markNamedPart(makeMesh('lantern_cap_dome', capGeo, matIron));
        lanCap.position.set(lanX, lanY - 0.005, lanCenterZ);
        animGroup.add(lanCap);
        capGeo.dispose();

        const lanGlass = makeMesh(
            'lantern_glass_cage',
            makeLatheProfile([[0, -0.075], [0.052, -0.075], [0.064, 0.0], [0.058, 0.075], [0, 0.075]], 8),
            matGlass, false
        );
        lanGlass.position.set(lanX, lanY - 0.085, lanCenterZ);
        animGroup.add(lanGlass);

        const lanBase = makeMesh(
            'lantern_finial_base',
            makeLatheProfile([[0, -0.045], [0.018, -0.025], [0.062, 0.012], [0, 0.012]], 8),
            matIron
        );
        lanBase.position.set(lanX, lanY - 0.165, lanCenterZ);
        animGroup.add(lanBase);

        const lanFlame = markNamedPart(makeMesh(
            'lantern_flame_core',
            makeFaceted(new THREE.OctahedronGeometry(0.036, 0)),
            matFlame, false
        ));
        lanFlame.position.set(lanX, lanY - 0.088, lanCenterZ);
        animGroup.add(lanFlame);

        // Courtyard terracotta water amphora seated on back niche sill (-Z)
        const sillTopY = L.backNicheY - L.backNicheH * 0.5 + 0.005;
        const ampX = 0.08;
        const ampZ = -(L.wallD * 0.5 + 0.054);
        const ampGeo = makeLatheProfile([
            [0, 0.0], [0.046, 0.0], [0.068, 0.055], [L.rAmphoraMax, 0.155],
            [0.076, 0.235], [0.038, 0.285], [0.048, 0.335], [0.036, 0.345], [0, 0.345]
        ], 14);
        const amphora = markNamedPart(makeMesh('courtyard_amphora_body', ampGeo, matTerracotta));
        amphora.position.set(ampX, sillTopY - 0.008, ampZ);
        animGroup.add(amphora);
        ampGeo.dispose();

        const handleGeo = new THREE.TorusGeometry(0.036, 0.009, 6, 10, Math.PI * 1.15);
        for (const [htag, sgn] of [['l', -1], ['r', 1]]) {
            const hMesh = makeMesh(`courtyard_amphora_handle_${htag}`, handleGeo, matTerracotta);
            hMesh.position.set(ampX + sgn * 0.056, sillTopY + 0.24, ampZ);
            hMesh.rotation.z = sgn > 0 ? -Math.PI * 0.55 : Math.PI * 0.45;
            animGroup.add(hMesh);
        }
        handleGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [L.buttressX, L.dadoH + L.bodyH * 0.56, L.buttressD * 0.5 + 0.006], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}