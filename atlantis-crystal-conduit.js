// Asset: atlantis_crystal_conduit | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: rotary_mechanism | Style: vinyl_chibi
// Stepped Atlantean plinth, 4 arched orichalcum-stone pylons, levitating faceted crystal core & counter-rotating gyro rings.

export const meta = {
    id: 'atlantis_crystal_conduit',
    name: 'Atlantis Crystal Conduit',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_conduit', 'energy_core', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['atlantis', 'underwater', 'crystal', 'conduit', 'pylon', 'ruin', 'arcane', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orichalcum_teal', options: ['orichalcum_teal', 'deep_abyssal', 'coral_sanctum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.8, step: 0.2 },
        hasGyroRings: { type: 'boolean', group: 'structure', default: true },
        hasReefCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orichalcum Teal Conduit', values: { colorway: 'orichalcum_teal', accentColor: '', spireHeight: 3.2, hasGyroRings: true, hasReefCluster: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Relay Pylon', values: { colorway: 'orichalcum_teal', accentColor: '', spireHeight: 2.6, hasGyroRings: false, hasReefCluster: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sanctum Spire', values: { colorway: 'coral_sanctum', accentColor: '', spireHeight: 3.8, hasGyroRings: true, hasReefCluster: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Surge Beacon', values: { colorway: 'deep_abyssal', accentColor: '#00E5FF', spireHeight: 3.4, hasGyroRings: true, hasReefCluster: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gilded Astro-Conduit', values: { colorway: 'coral_sanctum', accentColor: '#FF9E2C', spireHeight: 3.0, hasGyroRings: true, hasReefCluster: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['atlantis_trident_pedestal', 'abyssal_coral_arch', 'sunken_amphora_cluster', 'atlantis_guardian_sentinel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeFaceted, makeImplicitBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        inferWorldTerrainRoleProfile, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orichalcum_teal', 'deep_abyssal', 'coral_sanctum'], 'orichalcum_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 2.6, 3.8, 3.2);
    const hasGyroRings = options.hasGyroRings !== undefined ? Boolean(options.hasGyroRings) : true;
    const hasReefCluster = options.hasReefCluster !== undefined ? Boolean(options.hasReefCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, hasGyroRings, hasReefCluster, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orichalcum_teal: { stone: '#6E858C', trim: '#465B63', brass: '#D4A24C', darkMetal: '#3E4A4F', coral: '#E06C62', kelp: '#348A6E', glow: '#00E5FF', glass: '#7CE8FF' },
        deep_abyssal: { stone: '#4B5B6E', trim: '#2E3A4A', brass: '#C79B4B', darkMetal: '#2B3540', coral: '#B8568C', kelp: '#2B7568', glow: '#2EF2FF', glass: '#6AD8F5' },
        coral_sanctum: { stone: '#8B968F', trim: '#5B6862', brass: '#DFA94E', darkMetal: '#484D4A', coral: '#EE7A5C', kelp: '#3D9664', glow: '#FF9E2C', glass: '#A3E4EE' }
    };
    const pal = PALETTES[colorway] || PALETTES.orichalcum_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hTotal = spireHeight * S;
    const L = strictLayout({
        S,
        hTotal,
        rPlinth: 1.24 * S,
        plinthH1: 0.24 * S,
        rMid: 0.98 * S,
        plinthH2: 0.22 * S,
        rDais: 0.74 * S,
        daisH: 0.14 * S,
        pedestalBaseY: 0.54 * S,
        pedestalH: 0.64 * S,
        rPedBot: 0.44 * S,
        rPedTop: 0.34 * S,
        basinY: 1.18 * S,
        coreY: Math.max(1.88 * S, hTotal * 0.59),
        coreHalfH: 0.36 * S,
        rCore: 0.17 * S,
        rInnerRing: 0.44 * S,
        rOuterRing: 0.62 * S,
        crownY: hTotal - 0.46 * S,
        rCrown: 0.46 * S,
        finialTopLocalY: 0.44 * S,
        pylonFootR: 0.80 * S,
        hasGyroRings,
        hasReefCluster
    });

    const matStone = makeMat('mat_conduit_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_conduit_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, microKind: 'stone'
    });
    const matBrass = makeMat('mat_conduit_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkMetal = makeMat('mat_conduit_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCoral = makeMat('mat_conduit_coral', 'primary_surface', {
        color: pal.coral, roughness: 0.58, metalness: 0.02
    });
    const matKelp = makeMat('mat_conduit_kelp', 'cloth_accent', {
        color: pal.kelp, roughness: 0.66, metalness: 0.02
    });
    const matGlass = makeMat('mat_conduit_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matCrystal = makeMat('mat_conduit_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.34,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    registerMaterialEffect(matCrystal, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orichalcum_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_conduit_stone) matByName.mat_conduit_stone.color.set(p.stone);
        if (matByName.mat_conduit_trim) matByName.mat_conduit_trim.color.set(p.trim);
        if (matByName.mat_conduit_brass) matByName.mat_conduit_brass.color.set(p.brass);
        if (matByName.mat_conduit_dark_metal) matByName.mat_conduit_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_conduit_coral) matByName.mat_conduit_coral.color.set(p.coral);
        if (matByName.mat_conduit_kelp) matByName.mat_conduit_kelp.color.set(p.kelp);
        if (matByName.mat_conduit_glass) matByName.mat_conduit_glass.color.set(p.glass);
        if (matByName.mat_conduit_crystal) {
            matByName.mat_conduit_crystal.color.set(g);
            setDayEmissive(matByName.mat_conduit_crystal, g, 0.34);
            setNightEmissive(matByName.mat_conduit_crystal, g, 1.45);
        }
    });

    // 1. Stepped Octagonal Atlantean Plinth (3 non-coplanar tiers)
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth * 0.98, L.plinthH1 * 0.78],
        [L.rPlinth * 0.92, L.plinthH1], [0, L.plinthH1]
    ], 8));
    const plinthBase = markNamedPart(makeMesh('conduit_plinth_base', plinthBaseGeo, matStone));
    plinthBase.rotation.y = Math.PI / 8;
    animGroup.add(plinthBase);

    const plinthMidY0 = L.plinthH1 - 0.02 * S;
    const plinthMidY1 = plinthMidY0 + L.plinthH2;
    const plinthMidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, plinthMidY0], [L.rMid, plinthMidY0], [L.rMid * 0.96, plinthMidY1 - 0.03 * S],
        [L.rMid * 0.90, plinthMidY1], [0, plinthMidY1]
    ], 8));
    const plinthMid = markNamedPart(makeMesh('conduit_plinth_mid', plinthMidGeo, matTrim));
    plinthMid.rotation.y = Math.PI / 8;
    animGroup.add(plinthMid);

    const daisY0 = plinthMidY1 - 0.02 * S;
    const daisY1 = daisY0 + L.daisH;
    const daisGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, daisY0], [L.rDais, daisY0], [L.rDais * 0.98, daisY1 - 0.02 * S],
        [L.rDais * 0.92, daisY1], [0, daisY1]
    ], 12));
    const daisMesh = markNamedPart(makeMesh('conduit_dais_cap', daisGeo, matStone));
    animGroup.add(daisMesh);

    const daisRimGeo = makeLatheProfile([
        [L.rDais * 0.88, daisY1 - 0.025 * S], [L.rDais * 0.96, daisY1 - 0.025 * S],
        [L.rDais * 0.96, daisY1 + 0.025 * S], [L.rDais * 0.86, daisY1 + 0.025 * S],
        [L.rDais * 0.88, daisY1 - 0.025 * S]
    ], 16);
    const daisRim = makeMesh('conduit_dais_brass_rim', daisRimGeo, matBrass);
    animGroup.add(daisRim);

    // Front stepped entry stairs (non-overlapping, clamped inside plinth)
    const step1 = makeMesh('conduit_step_low', makeRoundedBox(0.76 * S, 0.14 * S, 0.34 * S, 0.025 * S, 2, 2.5), matStone);
    step1.position.set(0, L.plinthH1 + 0.06 * S, L.rMid * 0.92);
    const step2 = makeMesh('conduit_step_high', makeRoundedBox(0.58 * S, 0.13 * S, 0.26 * S, 0.02 * S, 2, 2.5), matStone);
    step2.position.set(0, plinthMidY1 + 0.055 * S, L.rDais * 0.94);
    animGroup.add(step1, step2);

    // Circular Atlantean compass medallion on top of dais
    const compassMat = makeCanvasDecal('mat_conduit_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.trim, primaryColor: pal.brass, accentColor: glowHex });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.24, clipCircle: true });
    mountSurfaceDecal('conduit_dais_compass', daisMesh, compassMat, [L.rDais * 1.48, L.rDais * 1.48], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 2. Central Pedestal Drum, Energy Basin & Recessed Rune Tablet
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.pedestalBaseY], [L.rPedBot * 1.08, L.pedestalBaseY],
        [L.rPedBot, L.pedestalBaseY + 0.12 * S], [L.rPedTop * 0.92, L.pedestalBaseY + L.pedestalH * 0.56],
        [L.rPedTop * 1.04, L.pedestalBaseY + L.pedestalH * 0.88], [L.rPedTop * 1.12, L.basinY],
        [0, L.basinY]
    ], 12));
    const pedestalMesh = markNamedPart(makeMesh('conduit_pedestal_drum', pedGeo, matStone));
    animGroup.add(pedestalMesh);

    const collarLow = makeMesh('conduit_collar_low', makeLatheProfile([
        [0, L.pedestalBaseY + 0.06 * S], [L.rPedBot * 1.12, L.pedestalBaseY + 0.06 * S],
        [L.rPedBot * 1.14, L.pedestalBaseY + 0.14 * S], [0, L.pedestalBaseY + 0.14 * S]
    ], 12), matBrass);
    const collarHigh = makeMesh('conduit_collar_high', makeLatheProfile([
        [0, L.basinY - 0.09 * S], [L.rPedTop * 1.16, L.basinY - 0.09 * S],
        [L.rPedTop * 1.18, L.basinY - 0.01 * S], [0, L.basinY - 0.01 * S]
    ], 12), matBrass);
    animGroup.add(collarLow, collarHigh);

    const basinGeo = makeLatheProfile([
        [0, L.basinY - 0.02 * S], [L.rPedTop * 1.24, L.basinY - 0.02 * S],
        [L.rPedTop * 1.32, L.basinY + 0.14 * S], [L.rPedTop * 1.10, L.basinY + 0.18 * S],
        [L.rPedTop * 0.72, L.basinY + 0.07 * S], [0, L.basinY + 0.07 * S]
    ], 12);
    const basinMesh = markNamedPart(makeMesh('conduit_energy_basin', basinGeo, matDarkMetal));
    animGroup.add(basinMesh);

    const lensGeo = makeLatheProfile([
        [0, L.basinY + 0.05 * S], [L.rPedTop * 0.78, L.basinY + 0.07 * S],
        [L.rPedTop * 0.56, L.basinY + 0.17 * S], [0, L.basinY + 0.20 * S]
    ], 12);
    const basinLens = makeMesh('conduit_basin_lens', lensGeo, matGlass, false);
    animGroup.add(basinLens);

    // 4 Brass emitter claws cradling the lower crystal field
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const clawGeo = makeTaperedTube([
            [ca * L.rPedTop * 1.08, L.basinY + 0.08 * S, sa * L.rPedTop * 1.08],
            [ca * L.rPedTop * 1.38, L.basinY + 0.26 * S, sa * L.rPedTop * 1.38],
            [ca * L.rPedTop * 1.02, L.basinY + 0.44 * S, sa * L.rPedTop * 1.02]
        ], [0.042 * S, 0.032 * S, 0.014 * S], 8, 6, { profile: 'rect', capEnds: true });
        animGroup.add(makeMesh(`conduit_basin_claw_${i + 1}`, clawGeo, matBrass));
    }

    // Front recessed Atlantean seal tablet (proud of pedestal front face)
    const tabletMesh = markNamedPart(makeMesh('conduit_rune_tablet', makeRecessedPanel(0.34 * S, 0.40 * S, 0.11 * S, 0.045 * S, 0.05 * S, 0.012 * S), matBrass));
    tabletMesh.position.set(0, L.pedestalBaseY + L.pedestalH * 0.48, L.rPedBot * 0.96 + 0.035 * S);
    animGroup.add(tabletMesh);

    const sealDecalMat = makeCanvasDecal('mat_conduit_seal_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: '#1E2D36', primaryColor: pal.brass, accentColor: glowHex });
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ATL-01', w * 0.5, h * 0.92, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.30, metalness: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 0.65 });
    mountSurfaceDecal('conduit_seal_face', tabletMesh, sealDecalMat, [0.22 * S, 0.26 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.05 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Back-3/4 Detail: Rear energy manifold & twin bronze intake pipes
    const rearValve = markNamedPart(makeMesh('conduit_rear_manifold', makeRoundedBox(0.42 * S, 0.36 * S, 0.18 * S, 0.03 * S, 2, 2.4), matDarkMetal));
    rearValve.position.set(0, L.pedestalBaseY + L.pedestalH * 0.46, -(L.rPedBot * 0.94 + 0.04 * S));
    animGroup.add(rearValve);

    const valveWheel = makeMesh('conduit_rear_valve_cap', makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.045 * S], [0.06 * S, 0.06 * S], [0, 0.06 * S]
    ], 10), matBrass);
    valveWheel.rotation.x = -Math.PI * 0.5;
    valveWheel.position.set(0, L.pedestalBaseY + L.pedestalH * 0.46, -(L.rPedBot * 0.94 + 0.12 * S));
    animGroup.add(valveWheel);

    for (const sgn of [-1, 1]) {
        const pipeGeo = makeTaperedTube([
            [sgn * 0.14 * S, L.pedestalBaseY + 0.24 * S, -(L.rPedBot * 0.92)],
            [sgn * 0.32 * S, L.pedestalBaseY + 0.18 * S, -(L.rMid * 0.74)],
            [sgn * 0.34 * S, L.plinthH1 + 0.06 * S, -(L.rMid * 0.84)]
        ], [0.048 * S, 0.044 * S, 0.052 * S], 10, 8, { capEnds: true });
        animGroup.add(makeMesh(`conduit_rear_pipe_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matBrass));
    }

    // 3. Four Arched Diagonal Atlantean Pylons (45, 135, 225, 315 deg — clear +Z sightline)
    const pylonFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.32 * S, 0.28 * S, 0.04 * S, 2, 2.4, 0.86));
    const pylonClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.14 * S, 0.20 * S, 0.025 * S, 2, 2.5));
    const pylonTops = [];
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const foot = makeMesh(`conduit_pylon_foot_${i + 1}`, pylonFootGeo, matStone);
        foot.position.set(ca * L.pylonFootR, plinthMidY1 + 0.12 * S, sa * L.pylonFootR);
        foot.rotation.y = -ang;
        animGroup.add(foot);

        const rBelly = L.pylonFootR + 0.18 * S;
        const rUpper = L.rCrown * 0.96;
        const pMidY = (plinthMidY1 + L.crownY) * 0.52;
        const archGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [ca * L.pylonFootR, plinthMidY1 + 0.18 * S, sa * L.pylonFootR],
            [ca * rBelly, plinthMidY1 + (L.crownY - plinthMidY1) * 0.36, sa * rBelly],
            [ca * (rBelly * 0.88), L.crownY - 0.36 * S, sa * (rBelly * 0.88)],
            [ca * rUpper, L.crownY + 0.04 * S, sa * rUpper]
        ], [0.105 * S, 0.088 * S, 0.078 * S, 0.072 * S], 14, 6, { profile: 'rect', capEnds: true }));
        const archMesh = markNamedPart(makeMesh(`conduit_pylon_arch_${i + 1}`, archGeo, matStone));
        animGroup.add(archMesh);

        const clasp = makeMesh(`conduit_pylon_clasp_${i + 1}`, pylonClaspGeo, matBrass);
        clasp.position.set(ca * (rBelly * 0.97), pMidY, sa * (rBelly * 0.97));
        clasp.rotation.y = -ang;
        animGroup.add(clasp);

        pylonTops.push([ca * rUpper, L.crownY, sa * rUpper]);
    }
    pylonFootGeo.dispose();
    pylonClaspGeo.dispose();

    // Upper Stone-and-Orichalcum Crown Ring tying all 4 pylons together
    const crownRingPts = [];
    for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        crownRingPts.push([Math.cos(a) * L.rCrown, L.crownY, Math.sin(a) * L.rCrown]);
    }
    const crownRing = markNamedPart(makeMesh('conduit_crown_ring', bakeConvexEdgeHighlight(
        makeTaperedTube(crownRingPts, 0.072 * S, 24, 8, { closed: true, profile: 'rect' })
    ), matTrim));
    animGroup.add(crownRing);

    const crownTrimPts = crownRingPts.map(([x, y, z]) => [x * 1.04, y + 0.05 * S, z * 1.04]);
    animGroup.add(makeMesh('conduit_crown_brass_band', makeTaperedTube(crownTrimPts, 0.032 * S, 24, 6, { closed: true }), matBrass));

    // Crown spindle hub bridging crown ring to crown_rotor_pivot
    for (let i = 0; i < 4; i++) {
        makeStrutBetween(`crown_spoke_${i + 1}`, pylonTops[i], [0, L.crownY + 0.04 * S, 0], 0.034 * S, matDarkMetal, { parent: animGroup, embed: 0.03 * S });
    }
    const crownHub = makeMesh('conduit_crown_hub', makeLatheProfile([
        [0, L.crownY - 0.05 * S], [0.14 * S, L.crownY - 0.05 * S],
        [0.16 * S, L.crownY + 0.08 * S], [0.10 * S, L.crownY + 0.14 * S], [0, L.crownY + 0.14 * S]
    ], 10), matBrass);
    animGroup.add(crownHub);

    // 4. Rotary Crown Finial (crown_rotor_pivot)
    const crownRotorPivot = markNamedPart(mountPivotAtLocal('crown_rotor_pivot', animGroup, [0, L.crownY + 0.11 * S, 0], {
        role: 'rotor_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y' }
    }));

    const finialBase = makeMesh('conduit_finial_cap', makeLatheProfile([
        [0, -0.02 * S], [0.12 * S, -0.02 * S], [0.13 * S, 0.09 * S], [0.08 * S, 0.16 * S], [0, 0.16 * S]
    ], 8), matBrass);
    crownRotorPivot.add(finialBase);

    const apexCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0.12 * S], [0.085 * S, 0.24 * S], [0.055 * S, 0.36 * S], [0, L.finialTopLocalY]
    ], 6)));
    const apexCrystal = markNamedPart(makeMesh('conduit_apex_crystal', apexCrystalGeo, matCrystal, false));
    crownRotorPivot.add(apexCrystal);

    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const ca = Math.cos(a), sa = Math.sin(a);
        const vaneGeo = makeTaperedTube([
            [ca * 0.09 * S, 0.04 * S, sa * 0.09 * S],
            [ca * 0.24 * S, 0.16 * S, sa * 0.24 * S],
            [ca * 0.16 * S, 0.34 * S, sa * 0.16 * S]
        ], [0.028 * S, 0.024 * S, 0.012 * S], 8, 6, { profile: 'rect', capEnds: true });
        crownRotorPivot.add(makeMesh(`conduit_crown_vane_${i + 1}`, vaneGeo, matBrass));
    }

    // 5. Levitating Faceted Crystal Core (core_pivot — Standard Energy Core Node)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.045 * S, bobHz: 0.72 }
    }));

    const heroCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.coreHalfH], [L.rCore * 0.84, -L.coreHalfH * 0.42],
        [L.rCore, 0], [L.rCore * 0.86, L.coreHalfH * 0.46],
        [0, L.coreHalfH]
    ], 6)));
    const heroCrystal = markNamedPart(makeMesh('conduit_hero_crystal', heroCrystalGeo, matCrystal, false));
    heroCrystal.userData.allowFloat = true;
    corePivot.add(heroCrystal);

    const coreCollarPts = [];
    for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        coreCollarPts.push([Math.cos(a) * (L.rCore * 1.12), 0, Math.sin(a) * (L.rCore * 1.12)]);
    }
    const coreCollar = makeMesh('conduit_crystal_collar', makeTaperedTube(coreCollarPts, 0.026 * S, 18, 6, { closed: true, profile: 'rect' }), matBrass);
    coreCollar.userData.allowFloat = true;
    corePivot.add(coreCollar);

    const miniShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.09 * S], [0.042 * S, 0], [0, 0.11 * S]
    ], 5)));
    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + 0.4;
        const shard = makeMesh(`conduit_orbit_shard_${i + 1}`, miniShardGeo, matCrystal, false);
        shard.position.set(Math.cos(a) * (L.rCore * 1.65), (i - 1) * 0.07 * S, Math.sin(a) * (L.rCore * 1.65));
        shard.rotation.z = 0.25 * (i % 2 === 0 ? 1 : -1);
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    miniShardGeo.dispose();

    // 6. Inner Rotating Orichalcum Astrolabe Ring (ring_inner_pivot)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'y' }
    }));
    const innerRingOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_tilt_offset', { rot: [0.34, 0, 0.20] });

    const innerRingPts = [];
    for (let k = 0; k < 24; k++) {
        const a = (k / 24) * Math.PI * 2;
        innerRingPts.push([Math.cos(a) * L.rInnerRing, 0, Math.sin(a) * L.rInnerRing]);
    }
    const innerRingMesh = markNamedPart(makeMesh('conduit_inner_ring', makeTaperedTube(innerRingPts, 0.028 * S, 28, 6, { closed: true, profile: 'rect' }), matBrass));
    innerRingMesh.userData.allowFloat = true;
    innerRingOffset.add(innerRingMesh);

    const ringNodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.075 * S, 0.075 * S, 0.015 * S, 1, 2.5));
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const node = makeMesh(`conduit_inner_node_${i + 1}`, ringNodeGeo, matDarkMetal);
        node.position.set(Math.cos(a) * L.rInnerRing, 0, Math.sin(a) * L.rInnerRing);
        node.rotation.y = -a;
        node.userData.allowFloat = true;
        innerRingOffset.add(node);
    }

    // Optional Outer Counter-Rotating Gyro Ring (hasGyroRings)
    if (L.hasGyroRings) {
        const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -12, spinAxis: 'y' }
        }));
        const outerRingOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_tilt_offset', { rot: [-0.28, 0, -0.32] });

        const outerRingPts = [];
        for (let k = 0; k < 28; k++) {
            const a = (k / 28) * Math.PI * 2;
            outerRingPts.push([Math.cos(a) * L.rOuterRing, 0, Math.sin(a) * L.rOuterRing]);
        }
        const outerRingMesh = markNamedPart(makeMesh('conduit_outer_ring', makeTaperedTube(outerRingPts, 0.034 * S, 32, 6, { closed: true, profile: 'rect' }), matBrass));
        outerRingMesh.userData.allowFloat = true;
        outerRingOffset.add(outerRingMesh);

        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.048 * S], [0.034 * S, 0], [0, 0.048 * S]
        ], 5)));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5 + Math.PI * 0.25;
            const clasp = makeMesh(`conduit_outer_clasp_${i + 1}`, ringNodeGeo, matDarkMetal);
            clasp.position.set(Math.cos(a) * L.rOuterRing, 0, Math.sin(a) * L.rOuterRing);
            clasp.rotation.y = -a;
            clasp.userData.allowFloat = true;
            const gem = makeMesh(`conduit_outer_gem_${i + 1}`, gemGeo, matCrystal, false);
            gem.position.set(Math.cos(a) * (L.rOuterRing + 0.055 * S), 0, Math.sin(a) * (L.rOuterRing + 0.055 * S));
            gem.userData.allowFloat = true;
            outerRingOffset.add(clasp, gem);
        }
        gemGeo.dispose();
    }
    ringNodeGeo.dispose();

    // 7. Hero Asymmetric Seafloor Coral, Crystal Cluster & Ruin Stele (clamped inside plinth)
    if (L.hasReefCluster) {
        const coralGeo = makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [0.04 * S, 0.30 * S, 0.02 * S], r: [0.13 * S, 0.09 * S] },
            { op: 'add', a: [0.02 * S, 0.14 * S, 0], b: [0.20 * S, 0.32 * S, 0.06 * S], r: [0.08 * S, 0.055 * S] },
            { op: 'add', a: [-0.02 * S, 0.12 * S, 0.02 * S], b: [-0.15 * S, 0.28 * S, 0.10 * S], r: [0.08 * S, 0.05 * S] },
            { op: 'sub', pos: [0.06 * S, 0.22 * S, 0.09 * S], r: 0.045 * S }
        ], { resolution: 18, blend: 0.07 * S, noiseAmp: 0.015 * S, seed: 17 });
        const coralMesh = markNamedPart(makeMesh('conduit_coral_cluster', coralGeo, matCoral));
        coralMesh.position.set(0.74 * S, L.plinthH1 - 0.03 * S, 0.42 * S);
        coralMesh.rotation.y = -0.5;
        animGroup.add(coralMesh);

        const budGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.068 * S, 0.08 * S], [0.052 * S, 0.24 * S], [0, 0.34 * S]
        ], 6)));
        for (const [bi, bx, bz, rx, rz, sc] of [
            [1, 0.62 * S, 0.56 * S, 0.22, -0.18, 1.0],
            [2, 0.80 * S, 0.28 * S, -0.16, -0.28, 0.78]
        ]) {
            const bud = makeMesh(`conduit_side_crystal_${bi}`, budGeo, matCrystal, false);
            bud.position.set(bx, L.plinthH1 - 0.02 * S, bz);
            bud.rotation.set(rx, bi * 0.9, rz);
            bud.scale.setScalar(sc);
            animGroup.add(bud);
        }
        budGeo.dispose();

        // Tilted weathered Atlantean boundary stele + underwater kelp on opposite (-X, -Z) side
        const steleMesh = markNamedPart(makeMesh('conduit_side_stele', makeRoundedBox(0.24 * S, 0.66 * S, 0.14 * S, 0.025 * S, 2, 2.4, 0.86), matStone));
        steleMesh.position.set(-0.78 * S, L.plinthH1 + 0.28 * S, -0.36 * S);
        steleMesh.rotation.set((rand() - 0.5) * 0.08, 0.65, 0.09);
        animGroup.add(steleMesh);

        for (let ki = 0; ki < 3; ki++) {
            const ox = (-0.72 - ki * 0.08) * S;
            const oz = (0.36 + (ki - 1) * 0.12) * S;
            const kH = (0.46 + ki * 0.10) * S;
            const kelpGeo = makeTaperedTube([
                [ox, L.plinthH1 - 0.02 * S, oz],
                [ox - 0.06 * S, L.plinthH1 + kH * 0.5, oz + 0.05 * S],
                [ox + 0.04 * S, L.plinthH1 + kH, oz - 0.03 * S]
            ], [0.034 * S, 0.028 * S, 0.010 * S], 8, 5, { profile: 'ribbon', aspect: 0.35, capEnds: true });
            animGroup.add(makeMesh(`conduit_kelp_frond_${ki + 1}`, kelpGeo, matKelp));
        }

        // Sunken brass-banded resonance amphora nestled at (+X, -Z)
        const amphora = makeMesh('conduit_sunken_amphora', makeLatheProfile([
            [0, 0], [0.07 * S, 0], [0.13 * S, 0.14 * S], [0.11 * S, 0.26 * S],
            [0.055 * S, 0.34 * S], [0.085 * S, 0.39 * S], [0, 0.39 * S]
        ], 10), matTrim);
        amphora.position.set(0.76 * S, L.plinthH1 - 0.02 * S, -0.42 * S);
        amphora.rotation.set(0.14, 0.4, -0.18);
        animGroup.add(amphora);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH1, L.rPlinth * 0.90], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', crownRotorPivot, [0, L.finialTopLocalY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('port_a', animGroup, [0.34 * S, L.plinthH1 + 0.12 * S, -L.rMid * 0.88], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-0.34 * S, L.plinthH1 + 0.12 * S, -L.rMid * 0.88], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthBase, plinthMid, daisMesh], { name: 'col_conduit_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({ name: 'col_conduit_spire', type: 'capsule', parentNode: animGroup, center: [0, L.hTotal * 0.52, 0], radius: L.rMid * 0.82, height: L.hTotal * 0.86, axis: 'y', layer: 'mechanism' });
    addCollider({ name: 'col_conduit_core', type: 'sphere', parentNode: corePivot, center: [0, 0, 0], radius: L.rCore * 1.45, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}