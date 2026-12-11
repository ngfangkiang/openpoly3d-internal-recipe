// Asset: mitochondria_organelle | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Blueprint: Cutaway Mitochondria Organelle on Clinical Lab Plinth with Serpentine Cristae, mtDNA & ATP Orbit
// Rig: handheld_showcase | Core ATP Energy Pivot + Optional Orbital Telemetry Ring

export const meta = {
    id: 'mitochondria_organelle',
    name: 'Mitochondria Organelle Cutaway',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'educational_model', 'orbital_icon'],
    sceneTags: ['science', 'biology', 'mitochondria', 'organelle', 'cell', 'education', 'lab', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bio_coral', options: ['bio_coral', 'lab_cobalt', 'emerald_atp'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cristaeDensity: { type: 'number', group: 'proportion', default: 5, min: 3, max: 7, step: 1 },
        hasAtpOrbit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Bio Coral Cutaway',
            values: { colorway: 'bio_coral', accentColor: '', cristaeDensity: 5, hasAtpOrbit: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Lab Specimen',
            values: { colorway: 'lab_cobalt', accentColor: '', cristaeDensity: 3, hasAtpOrbit: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Emerald ATP',
            values: { colorway: 'emerald_atp', accentColor: '', cristaeDensity: 7, hasAtpOrbit: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Fluorescence Night Scan',
            values: { colorway: 'lab_cobalt', accentColor: '#00E5FF', cristaeDensity: 6, hasAtpOrbit: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean Anatomy Display',
            values: { colorway: 'bio_coral', accentColor: '#FF9E2C', cristaeDensity: 4, hasAtpOrbit: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['animal_cell_cutaway', 'dna_double_helix_stand', 'chloroplast_organelle', 'bacteriophage_virus_model'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bio_coral', 'lab_cobalt', 'emerald_atp'], 'bio_coral');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cristaeDensity = clampInt(options.cristaeDensity, 3, 7, 5);
    const hasAtpOrbit = options.hasAtpOrbit !== undefined ? Boolean(options.hasAtpOrbit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cristaeDensity, hasAtpOrbit, nightMode, scale: S });

    const PALETTES = {
        bio_coral: {
            outer: '#D95D4B',
            inner: '#F2A365',
            matrix: '#6E2B3A',
            rim: '#F7C99B',
            ribosome: '#FFF3D6',
            plinth: '#262C36',
            metal: '#B8C4D0',
            brass: '#D4A24C',
            glow: '#00E5FF'
        },
        lab_cobalt: {
            outer: '#2F6FD6',
            inner: '#6CC4F0',
            matrix: '#1E2D4A',
            rim: '#BCE6FA',
            ribosome: '#EEF5FB',
            plinth: '#232830',
            metal: '#C4D0DC',
            brass: '#8CA6C8',
            glow: '#00E5FF'
        },
        emerald_atp: {
            outer: '#2E8B6E',
            inner: '#7DD69C',
            matrix: '#1B3D36',
            rim: '#C8F2D4',
            ribosome: '#FFF6E5',
            plinth: '#252E2C',
            metal: '#B8C8C4',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bio_coral;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.90 * S,
        plinthH: 0.14 * S,
        plinthD: 0.56 * S,
        plinthBaseY: 0.018 * S,
        plinthTopY: 0.158 * S,
        deckH: 0.026 * S,
        deckTopY: 0.179 * S,
        organY: 0.62 * S,
        organHalfSpan: 0.33 * S,
        rOuter: 0.245 * S,
        rInner: 0.204 * S,
        rOrbit: 0.56 * S,
        cristaeDensity,
        hasAtpOrbit
    });

    const matOuter = makeMat('mat_mito_outer', 'organic_skin', {
        color: pal.outer,
        roughness: 0.44,
        metalness: 0.04,
        hdrClearcoat: 0.35,
        hdrClearcoatRoughness: 0.32,
        microTexture: true,
        microKind: 'hide_wrinkle',
        normalScale: 0.28,
        aoMode: 'warm'
    });
    const matInner = makeMat('mat_mito_inner', 'primary_surface', {
        color: pal.inner,
        roughness: 0.54,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matMatrix = makeMat('mat_mito_matrix', 'secondary_trim', {
        color: pal.matrix,
        roughness: 0.36,
        metalness: 0.06,
        hdrClearcoat: 0.45,
        aoMode: 'cool'
    });
    const matRim = makeMat('mat_mito_rim', 'cloth_accent', {
        color: pal.rim,
        roughness: 0.48,
        metalness: 0.02
    });
    const matRibosome = makeMat('mat_mito_ribosome', 'organic_skin', {
        color: pal.ribosome,
        roughness: 0.42,
        metalness: 0.04
    });
    const matPlinth = makeMat('mat_mito_plinth', 'secondary_trim', {
        color: pal.plinth,
        roughness: 0.86,
        metalness: 0.04,
        microTexture: true,
        microKind: 'rubber',
        normalScale: 0.35
    });
    const matMetal = makeMat('mat_mito_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_mito_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_mito_glass', 'glass_clear', {
        color: '#AEE8FF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.38,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_mito_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bio_coral;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mito_outer) matByName.mat_mito_outer.color.set(p.outer);
        if (matByName.mat_mito_inner) matByName.mat_mito_inner.color.set(p.inner);
        if (matByName.mat_mito_matrix) matByName.mat_mito_matrix.color.set(p.matrix);
        if (matByName.mat_mito_rim) matByName.mat_mito_rim.color.set(p.rim);
        if (matByName.mat_mito_ribosome) matByName.mat_mito_ribosome.color.set(p.ribosome);
        if (matByName.mat_mito_plinth) matByName.mat_mito_plinth.color.set(p.plinth);
        if (matByName.mat_mito_metal) matByName.mat_mito_metal.color.set(p.metal);
        if (matByName.mat_mito_brass) matByName.mat_mito_brass.color.set(p.brass);
        if (matByName.mat_mito_glow) {
            matByName.mat_mito_glow.color.set(g);
            setDayEmissive(matByName.mat_mito_glow, g, 0.40);
            setNightEmissive(matByName.mat_mito_glow, g, 1.55);
        }
    });

    // ---- 1. Laboratory Showcase Plinth & Telemetry Plaque ----
    const plinth = markNamedPart(makeMesh(
        'showcase_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthBaseY + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.41), 0.014 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthDeck = markNamedPart(makeMesh(
        'showcase_plinth_deck',
        makeRoundedBox(L.plinthW - 0.06 * S, L.deckH, L.plinthD - 0.06 * S, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    plinthDeck.position.set(0, L.plinthTopY + L.deckH * 0.5 - 0.005 * S, 0);
    animGroup.add(plinthDeck);

    const plaqueBezel = markNamedPart(makeMesh(
        'showcase_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.092 * S, 0.044 * S, 0.010 * S, 2, 2.55),
        matMetal
    ));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_mito_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('MITOCHONDRION', 26, 58, w - 140);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('ATP SYNTHESIS · CRISTAE', 26, 98, w - 140);
        const bars = [0.42, 0.78, 0.58, 0.92, 0.66];
        for (let i = 0; i < bars.length; i++) {
            const bh = bars[i] * 68;
            ctx2d.fillStyle = i % 2 === 0 ? glowHex : '#F2A365';
            ctx2d.fillRect(w - 110 + i * 16, 114 - bh, 10, bh);
        }
    }, {
        width: 512,
        height: 144,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueBezel, matPlaque, [0.31 * S, 0.068 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const rearVent = markNamedPart(makeMesh(
        'plinth_rear_vent',
        makeRecessedPanel(0.46 * S, 0.082 * S, 0.036 * S, 0.022 * S, 0.020 * S, 0.006 * S),
        matMetal
    ));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.plinthBaseY + L.plinthH * 0.5, -L.plinthD * 0.5 + 0.006 * S);
    animGroup.add(rearVent);

    for (const sx of [-1, 1]) {
        const bracket = makeMesh(
            `plinth_rear_bracket_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.055 * S, 0.070 * S, 0.032 * S, 0.008 * S, 2, 2.4),
            matBrass
        );
        bracket.position.set(sx * 0.29 * S, L.plinthBaseY + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.004 * S);
        animGroup.add(bracket);
    }

    // ---- 2. Twin Laboratory Cradle Stanchions ----
    const cradleCollarGeo = makeLatheProfile([
        [0, 0],
        [0.052 * S, 0],
        [0.052 * S, 0.018 * S],
        [0.038 * S, 0.032 * S],
        [0.032 * S, 0.044 * S],
        [0, 0.044 * S]
    ], lodSeg(14, 10));
    const cradlePadGeo = makeRoundedBox(0.11 * S, 0.034 * S, 0.14 * S, 0.012 * S, 2, 2.4);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const baseX = sx * 0.22 * S;
        const topX = sx * 0.24 * S;
        const topY = L.organY - L.rOuter * 0.78;
        makeStrutBetween(
            `cradle_strut_${tag}`,
            [baseX, L.deckTopY - 0.008 * S, -0.02 * S],
            [topX, topY, -0.02 * S],
            [0.024 * S, 0.020 * S],
            matMetal,
            { embed: 0.018 * S, radialSeg: lodSeg(12, 8), parent: animGroup }
        );
        const collar = makeMesh(`cradle_collar_${tag}`, cradleCollarGeo, matBrass);
        collar.position.set(baseX, L.deckTopY - 0.004 * S, -0.02 * S);
        const pad = makeMesh(`cradle_pad_${tag}`, cradlePadGeo, matPlinth);
        pad.position.set(topX, topY + 0.008 * S, -0.02 * S);
        pad.rotation.set(0.24, 0, -sx * 0.08);
        animGroup.add(collar, pad);
    }
    cradleCollarGeo.dispose();
    cradlePadGeo.dispose();

    // ---- 3. Asymmetric Lab Optical Magnifier Loupe (+X Hero Accent) ----
    const loupeBasePos = [0.34 * S, L.deckTopY - 0.004 * S, 0.15 * S];
    const loupeHeadPos = [0.47 * S, L.organY - 0.04 * S, 0.25 * S];
    const loupeBase = makeMesh(
        'loupe_mount_base',
        makeLatheProfile([
            [0, 0],
            [0.044 * S, 0],
            [0.044 * S, 0.018 * S],
            [0.030 * S, 0.032 * S],
            [0, 0.032 * S]
        ], lodSeg(12, 8)),
        matBrass
    );
    loupeBase.position.set(loupeBasePos[0], loupeBasePos[1], loupeBasePos[2]);
    animGroup.add(loupeBase);

    makeStrutBetween(
        'loupe_arm',
        [loupeBasePos[0], loupeBasePos[1] + 0.024 * S, loupeBasePos[2]],
        [loupeHeadPos[0], loupeHeadPos[1] - 0.085 * S, loupeHeadPos[2]],
        [0.015 * S, 0.012 * S],
        matMetal,
        { embed: 0.015 * S, radialSeg: lodSeg(10, 8), parent: animGroup }
    );

    const loupeGroup = makeGroup('loupe_head_group');
    loupeGroup.position.set(loupeHeadPos[0], loupeHeadPos[1], loupeHeadPos[2]);
    loupeGroup.rotation.set(-0.18, -0.58, 0.10);
    animGroup.add(loupeGroup);

    const rLens = 0.092 * S;
    const loupeRingGeo = new THREE.TorusGeometry(rLens, 0.014 * S, lodSeg(10, 8), lodSeg(24, 16));
    const loupeRing = markNamedPart(makeMesh('specimen_loupe_ring', loupeRingGeo, matBrass));
    loupeRingGeo.dispose();

    const loupeLensGeo = makeLatheProfile([
        [0, -0.012 * S],
        [rLens * 0.65, -0.009 * S],
        [rLens * 0.94, -0.003 * S],
        [rLens * 0.94, 0.003 * S],
        [rLens * 0.65, 0.009 * S],
        [0, 0.012 * S]
    ], lodSeg(18, 12));
    loupeLensGeo.rotateX(Math.PI * 0.5);
    const loupeLens = makeMesh('specimen_loupe_lens', loupeLensGeo, matGlass, false);
    loupeGroup.add(loupeRing, loupeLens);

    // ---- 4. Mitochondria Organelle Cutaway Assembly ----
    const organGroup = makeGroup('mitochondria_body_group');
    organGroup.position.set(0, L.organY, 0);
    organGroup.rotation.set(0.28, 0, -0.04);
    animGroup.add(organGroup);

    // Build thick C-shaped cutaway cross-section (opening faces +Y/+Z front-top)
    const buildCutawaySection = (rOut, rIn) => {
        const pts = [];
        const aStart = 0.54 * Math.PI;
        const aEnd = 1.96 * Math.PI;
        const steps = 12;
        for (let i = 0; i <= steps; i++) {
            const a = aStart + (aEnd - aStart) * (i / steps);
            pts.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
        }
        for (let i = steps; i >= 0; i--) {
            const a = aStart + (aEnd - aStart) * (i / steps);
            pts.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
        }
        return pts;
    };

    const sOuterCut = buildCutawaySection(L.rOuter, L.rInner);
    const spinePath = [];
    const spineStations = [];
    const spineSamples = 7;
    for (let i = 0; i < spineSamples; i++) {
        const u = i / (spineSamples - 1);
        const x = -L.organHalfSpan + u * (L.organHalfSpan * 2);
        const beanArchY = Math.sin(u * Math.PI) * 0.032 * S;
        const beanCurveZ = -Math.sin(u * Math.PI) * 0.022 * S;
        spinePath.push([x, beanArchY, beanCurveZ]);
        const endTaper = 0.90 + 0.14 * Math.sin(u * Math.PI);
        const waistPinch = 1.0 - 0.05 * Math.exp(-Math.pow((u - 0.5) / 0.22, 2));
        const sc = endTaper * waistPinch;
        spineStations.push({ t: u, profile: sOuterCut, scaleX: sc, scaleY: sc });
    }

    const outerHullGeo = makeLoftSurface(spinePath, spineStations, {
        tubularSeg: lodSeg(22, 14),
        radialSeg: lodSeg(26, 18),
        normalHint: [0, 1, 0],
        binormalHint: [0, 0, 1],
        smoothCapNormals: true
    });
    const outerHull = markNamedPart(makeMesh('outer_membrane_hull', outerHullGeo, matOuter));
    organGroup.add(outerHull);

    // Watertight rounded bean pole caps closing -X and +X ends cleanly
    const rPole = L.rOuter * 0.91;
    const poleCapGeo = makeLatheProfile([
        [0, 0],
        [rPole * 0.99, 0],
        [rPole * 1.01, 0.045 * S],
        [rPole * 0.92, 0.105 * S],
        [rPole * 0.72, 0.162 * S],
        [rPole * 0.40, 0.200 * S],
        [0, 0.214 * S]
    ], lodSeg(20, 14));

    for (const sx of [-1, 1]) {
        const cap = markNamedPart(makeMesh(`outer_pole_cap_${sx > 0 ? 'l' : 'r'}`, poleCapGeo, matOuter));
        cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        cap.position.set(sx * (L.organHalfSpan - 0.026 * S), 0, 0);
        organGroup.add(cap);
    }
    poleCapGeo.dispose();

    // Sculpted lipid bilayer cutaway rim tubes along upper & lower exposed edges
    const rimRadius = (L.rOuter - L.rInner) * 0.56;
    const rMidWall = (L.rOuter + L.rInner) * 0.5;
    const buildRimPoints = (angleRad) => {
        const pts = [];
        for (let i = 0; i < spineSamples; i++) {
            const u = i / (spineSamples - 1);
            const [px, py, pz] = spinePath[i];
            const sc = spineStations[i].scaleX;
            pts.push([px, py + Math.cos(angleRad) * rMidWall * sc, pz + Math.sin(angleRad) * rMidWall * sc]);
        }
        return pts;
    };
    const rimTop = makeMesh(
        'outer_membrane_rim_top',
        makeTaperedTube(buildRimPoints(1.96 * Math.PI), rimRadius, lodSeg(18, 12), lodSeg(10, 8)),
        matRim
    );
    const rimBot = makeMesh(
        'outer_membrane_rim_bot',
        makeTaperedTube(buildRimPoints(0.54 * Math.PI), rimRadius, lodSeg(18, 12), lodSeg(10, 8)),
        matRim
    );
    organGroup.add(rimTop, rimBot);

    // Back 3/4 & Top-Rear Porin Transmembrane Channel Studs (organic surface detail)
    const porinGeo = makeLatheProfile([
        [0, 0],
        [0.026 * S, 0],
        [0.028 * S, 0.018 * S],
        [0.022 * S, 0.028 * S],
        [0.012 * S, 0.028 * S],
        [0.010 * S, 0.016 * S],
        [0, 0.016 * S]
    ], lodSeg(10, 8));
    const porinConfigs = [
        { x: -0.24 * S, a: 1.48 * Math.PI },
        { x: -0.08 * S, a: 1.66 * Math.PI },
        { x: 0.11 * S, a: 1.40 * Math.PI },
        { x: 0.25 * S, a: 1.62 * Math.PI },
        { x: -0.16 * S, a: 1.18 * Math.PI },
        { x: 0.18 * S, a: 1.14 * Math.PI }
    ];
    for (let i = 0; i < porinConfigs.length; i++) {
        const cfg = porinConfigs[i];
        const porin = makeMesh(`outer_porin_channel_${i + 1}`, porinGeo, matRim);
        const ny = Math.cos(cfg.a);
        const nz = Math.sin(cfg.a);
        porin.position.set(cfg.x, ny * (L.rOuter * 0.96), nz * (L.rOuter * 0.96));
        porin.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, ny, nz).normalize());
        organGroup.add(porin);
    }
    porinGeo.dispose();

    // ---- 5. Inner Mitochondrial Matrix Bed & Serpentine Cristae Folds ----
    const matrixBed = markNamedPart(makeMesh(
        'mitochondria_matrix_bed',
        makeRoundedBox(L.organHalfSpan * 1.94, L.rInner * 1.18, L.rInner * 1.16, 0.062 * S, 3, 2.4),
        matMatrix
    ));
    matrixBed.position.set(0, -0.036 * S, -0.044 * S);
    organGroup.add(matrixBed);

    // Inner membrane border ribbon framing the matrix chamber
    const innerLoopPts = [];
    const loopCount = 20;
    for (let i = 0; i < loopCount; i++) {
        const th = (i / loopCount) * Math.PI * 2;
        const lx = Math.cos(th) * (L.organHalfSpan * 0.92);
        const ly = Math.sin(th) * (L.rInner * 0.62) + 0.02 * S;
        const lz = Math.sin(th) * (L.rInner * 0.42) + 0.04 * S;
        innerLoopPts.push([lx, ly, lz]);
    }
    const innerMembraneRing = markNamedPart(makeMesh(
        'inner_membrane_border',
        makeTaperedTube(innerLoopPts, 0.017 * S, lodSeg(26, 18), lodSeg(8, 6), { closed: true }),
        matInner
    ));
    organGroup.add(innerMembraneRing);

    // Serpentine Cristae Baffle Folds (parametric count from cristaeDensity 3..7)
    const cristaSpanX = L.organHalfSpan * 1.56;
    const foldW = Math.min(0.056 * S, (cristaSpanX / Math.max(3, cristaeDensity)) * 0.46);
    const foldProfile2D = [
        [-foldW * 0.5, -0.125 * S],
        [foldW * 0.5, -0.125 * S],
        [foldW * 0.56, 0.02 * S],
        [foldW * 0.44, 0.115 * S],
        [0, 0.132 * S],
        [-foldW * 0.44, 0.115 * S],
        [-foldW * 0.56, 0.02 * S]
    ];
    const cristaGeo = makeBeveledExtrude(foldProfile2D, 0.115 * S, 0.010 * S, {
        cornerRadius: foldW * 0.28,
        bevelSegments: 2,
        smoothBevel: true
    });

    for (let i = 0; i < cristaeDensity; i++) {
        const u = cristaeDensity === 1 ? 0.5 : i / (cristaeDensity - 1);
        const fx = -cristaSpanX * 0.5 + u * cristaSpanX;
        const alt = i % 2 === 0 ? 1 : -1;
        const fold = markNamedPart(makeMesh(`cristae_fold_${i + 1}`, cristaGeo, matInner));
        fold.position.set(fx, alt * 0.032 * S, 0.022 * S);
        fold.rotation.set(alt * 0.22, (rand() - 0.5) * 0.08, alt * 0.16);
        organGroup.add(fold);
    }
    cristaGeo.dispose();

    // ---- 6. Tertiary Organelle Structures: mtDNA Plasmids, Ribosomes & ATP Synthase ----
    const buildPlasmidPoints = (cx, cy, cz, rPlasmid) => {
        const pts = [];
        const segs = 16;
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([
                cx + Math.cos(a) * rPlasmid,
                cy + Math.sin(a) * rPlasmid * 0.72 + Math.sin(a * 3) * 0.008 * S,
                cz + Math.cos(a * 2) * 0.012 * S
            ]);
        }
        return pts;
    };
    const mtdnaLeft = markNamedPart(makeMesh(
        'mtdna_plasmid_l',
        makeTaperedTube(buildPlasmidPoints(-0.18 * S, 0.02 * S, 0.072 * S, 0.056 * S), 0.009 * S, lodSeg(18, 12), lodSeg(8, 6), { closed: true }),
        matGlow,
        false
    ));
    const mtdnaRight = makeMesh(
        'mtdna_plasmid_r',
        makeTaperedTube(buildPlasmidPoints(0.19 * S, -0.02 * S, 0.068 * S, 0.044 * S), 0.008 * S, lodSeg(16, 12), lodSeg(8, 6), { closed: true }),
        matGlow,
        false
    );
    organGroup.add(mtdnaLeft, mtdnaRight);

    const rRibosome = 0.018 * S;
    const riboGeo = new THREE.SphereGeometry(rRibosome, 8, 6);
    const riboCoords = [
        [-0.25 * S, -0.05 * S, 0.062 * S],
        [-0.08 * S, 0.07 * S, 0.068 * S],
        [0.04 * S, -0.06 * S, 0.072 * S],
        [0.14 * S, 0.06 * S, 0.064 * S],
        [0.27 * S, 0.01 * S, 0.058 * S]
    ];
    for (let i = 0; i < riboCoords.length; i++) {
        const [rx, ry, rz] = riboCoords[i];
        const ribo = makeMesh(`matrix_ribosome_${i + 1}`, riboGeo, matRibosome);
        ribo.position.set(rx, ry, rz);
        ribo.scale.set(1.15, 0.88, 0.92);
        organGroup.add(ribo);
    }
    riboGeo.dispose();

    // ATP Synthase F0-F1 rotary enzyme complexes anchored along inner cristae
    const stalkGeo = new THREE.CylinderGeometry(0.006 * S, 0.008 * S, 0.036 * S, 8);
    const headGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    const enzymeAnchors = [
        [-0.14 * S, 0.08 * S, 0.076 * S],
        [-0.02 * S, -0.07 * S, 0.078 * S],
        [0.10 * S, 0.08 * S, 0.076 * S],
        [0.22 * S, -0.05 * S, 0.072 * S]
    ];
    for (let i = 0; i < enzymeAnchors.length; i++) {
        const [ex, ey, ez] = enzymeAnchors[i];
        const stalk = makeMesh(`atp_synthase_stalk_${i + 1}`, stalkGeo, matBrass);
        stalk.position.set(ex, ey, ez);
        stalk.rotation.x = Math.PI * 0.42;
        const head = makeMesh(`atp_synthase_head_${i + 1}`, headGeo, matRim);
        head.position.set(ex, ey + 0.006 * S, ez + 0.020 * S);
        organGroup.add(stalk, head);
    }
    stalkGeo.dispose();
    headGeo.dispose();

    // ---- 7. Dynamic Showcase Core ATP Energy Pivot & Optional Orbital Telemetry Ring ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.organY + L.rOuter + 0.14 * S, 0.06 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
    }));
    const atpGem = makeMesh('atp_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.064 * S, 0))), matGlow, false);
    atpGem.userData.allowFloat = true;
    corePivot.add(atpGem);

    const phosGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const phos = makeMesh(`atp_phosphate_orb_${i + 1}`, phosGeo, matBrass, false);
        phos.position.set(Math.cos(a) * 0.092 * S, Math.sin(a) * 0.024 * S, Math.sin(a) * 0.092 * S);
        phos.userData.allowFloat = true;
        corePivot.add(phos);
    }
    phosGeo.dispose();

    if (hasAtpOrbit) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.organY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const orbitGeo = new THREE.TorusGeometry(L.rOrbit, 0.012 * S, lodSeg(8, 6), lodSeg(32, 20));
        const orbitMesh = makeMesh('atp_orbit_ring', orbitGeo, matMetal, false);
        orbitMesh.rotation.set(1.22, 0.12, 0.24);
        orbitMesh.userData.allowFloat = true;
        ringPivot.add(orbitMesh);
        orbitGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
        const orbitEuler = new THREE.Euler(1.22, 0.12, 0.24);
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2 + 0.4;
            const v = new THREE.Vector3(Math.cos(a) * L.rOrbit, Math.sin(a) * L.rOrbit, 0).applyEuler(orbitEuler);
            const bead = makeMesh(`atp_orbit_bead_${i + 1}`, beadGeo, matGlow, false);
            bead.position.copy(v);
            bead.userData.allowFloat = true;
            ringPivot.add(bead);
        }
        beadGeo.dispose();
    }

    // ---- 8. Showcase Socket & Analytical Collider ----
    addSocket('label_anchor', animGroup, [0, L.organY + L.rOuter + 0.30 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, {
        name: 'col_mitochondria_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}