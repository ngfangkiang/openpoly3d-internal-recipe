// Asset: amoeba_pseudopod_cell | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Clinical microbiology specimen showcase: translucent amoeba with extending pseudopods, cutaway nucleus, contractile vacuole & lab plinth.

export const meta = {
    id: 'amoeba_pseudopod_cell',
    name: 'Amoeba Pseudopod Cell',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'science_edu', 'educational_specimen'],
    sceneTags: ['science', 'biology', 'cell', 'amoeba', 'microbiology', 'lab', 'clinical', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_aqua', options: ['clinical_aqua', 'stained_violet', 'biolum_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pseudopodReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        pseudopodCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 7, step: 1 },
        hasSpecimenRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Aqua Specimen', values: { colorway: 'clinical_aqua', accentColor: '', pseudopodReach: 1.0, pseudopodCount: 5, hasSpecimenRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Resting Cell', values: { colorway: 'stained_violet', accentColor: '', pseudopodReach: 0.75, pseudopodCount: 4, hasSpecimenRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Active Phagocytosis', values: { colorway: 'biolum_emerald', accentColor: '', pseudopodReach: 1.30, pseudopodCount: 7, hasSpecimenRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Fluorescence Microscopy', values: { colorway: 'clinical_aqua', accentColor: '#00E5FF', pseudopodReach: 1.10, pseudopodCount: 6, hasSpecimenRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stained Slide Study', values: { colorway: 'stained_violet', accentColor: '#FF3B6B', pseudopodReach: 1.20, pseudopodCount: 5, hasSpecimenRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['paramecium_ciliate_cell', 'animal_cell_cross_section', 'dna_double_helix_stand', 'compound_lab_microscope'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg, rand,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeImplicitBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_aqua', 'stained_violet', 'biolum_emerald'], 'clinical_aqua');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pseudopodReach = clamp(options.pseudopodReach, 0.75, 1.30, 1.0);
    const pseudopodCount = clampInt(options.pseudopodCount, 4, 7, 5);
    const hasSpecimenRing = options.hasSpecimenRing !== undefined ? Boolean(options.hasSpecimenRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, pseudopodReach, pseudopodCount, hasSpecimenRing, nightMode, scale: S });

    const PALETTES = {
        clinical_aqua: {
            membrane: '#8FD3F4', endoplasm: '#52B2CF', nucleus: '#7B4FA2',
            vacuole: '#E2F4FA', mito: '#E87A5D', food: '#63B86C',
            enamel: '#EBF0F5', plinth: '#262C36', metal: '#B8C4D0', brass: '#D4A24C', glow: '#00E5FF'
        },
        stained_violet: {
            membrane: '#C9B3F2', endoplasm: '#9D7AD8', nucleus: '#C93B6B',
            vacuole: '#F4EBF9', mito: '#F2994A', food: '#4FB08F',
            enamel: '#F2EEF5', plinth: '#2A2533', metal: '#C0C8D4', brass: '#D4A24C', glow: '#FF3B6B'
        },
        biolum_emerald: {
            membrane: '#7CE8C4', endoplasm: '#3BA88A', nucleus: '#2F6FD6',
            vacuole: '#E4FAF2', mito: '#F2A93B', food: '#9AE66E',
            enamel: '#E8F2EE', plinth: '#1E2A2B', metal: '#B4C4C0', brass: '#D9A74A', glow: '#39F5B8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_aqua;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        pseudopodReach,
        pseudopodCount,
        plinthW: 0.78 * S,
        plinthH: 0.14 * S,
        plinthD: 0.62 * S,
        collarW: 0.64 * S,
        collarH: 0.048 * S,
        collarD: 0.50 * S,
        rPetri: 0.21 * S,
        petriH: 0.026 * S,
        stemH: 0.21 * S,
        cellY: 0.54 * S,
        rBody: 0.215 * S,
        rLobe: 0.095 * S,
        rNucleus: 0.088 * S,
        rNucleolus: 0.044 * S,
        rVacuole: 0.052 * S,
        rRing: 0.52 * S,
        cellHalfH: 0.22 * S
    });

    const matPlinth = makeMat('mat_lab_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matEnamel = makeMat('mat_lab_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.38, metalness: 0.06, hdrClearcoat: 0.45
    });
    const matMetal = makeMat('mat_lab_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_lab_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_lab_slide', 'glass_clear', {
        color: '#D8F0FA', roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide,
        transparentLayer: 'inner', renderOrder: 3, hdrClearcoat: 0.85
    });
    const matMembrane = makeMat('mat_amoeba_membrane', 'glass_clear', {
        color: pal.membrane, roughness: 0.12, metalness: 0.06,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide,
        transparentLayer: 'outer', renderOrder: 6, hdrClearcoat: 0.90,
        dayEmissive: pal.membrane, dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.16, nightUseAccent: true
    });
    const matEndoplasm = makeMat('mat_amoeba_endoplasm', 'organic_skin', {
        color: pal.endoplasm, roughness: 0.46, metalness: 0.02, aoMode: 'warm'
    });
    const matNucleus = makeMat('mat_amoeba_nucleus', 'organic_skin', {
        color: pal.nucleus, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
    });
    const matVacuole = makeMat('mat_amoeba_vacuole', 'primary_surface', {
        color: pal.vacuole, roughness: 0.14, metalness: 0.08, hdrClearcoat: 0.70,
        dayEmissive: pal.vacuole, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matMito = makeMat('mat_amoeba_mito', 'cloth_accent', {
        color: pal.mito, roughness: 0.48, metalness: 0.02
    });
    const matFood = makeMat('mat_amoeba_food', 'organic_skin', {
        color: pal.food, roughness: 0.44, metalness: 0.04
    });
    const matGlow = makeMat('mat_amoeba_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_aqua;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lab_plinth) matByName.mat_lab_plinth.color.set(p.plinth);
        if (matByName.mat_lab_enamel) matByName.mat_lab_enamel.color.set(p.enamel);
        if (matByName.mat_lab_metal) matByName.mat_lab_metal.color.set(p.metal);
        if (matByName.mat_amoeba_membrane) {
            matByName.mat_amoeba_membrane.color.set(p.membrane);
            setDayEmissive(matByName.mat_amoeba_membrane, p.membrane, 0.04);
            setNightEmissive(matByName.mat_amoeba_membrane, g, 0.16);
        }
        if (matByName.mat_amoeba_endoplasm) matByName.mat_amoeba_endoplasm.color.set(p.endoplasm);
        if (matByName.mat_amoeba_nucleus) matByName.mat_amoeba_nucleus.color.set(p.nucleus);
        if (matByName.mat_amoeba_vacuole) {
            matByName.mat_amoeba_vacuole.color.set(p.vacuole);
            setDayEmissive(matByName.mat_amoeba_vacuole, p.vacuole, 0.08);
            setNightEmissive(matByName.mat_amoeba_vacuole, g, 0.55);
        }
        if (matByName.mat_amoeba_mito) matByName.mat_amoeba_mito.color.set(p.mito);
        if (matByName.mat_amoeba_food) matByName.mat_amoeba_food.color.set(p.food);
        if (matByName.mat_amoeba_core_glow) {
            matByName.mat_amoeba_core_glow.color.set(g);
            setDayEmissive(matByName.mat_amoeba_core_glow, g, 0.35);
            setNightEmissive(matByName.mat_amoeba_core_glow, g, 1.55);
        }
    });

    // ---- 1. Clinical Lab Specimen Plinth & Stage ----
    const plinthBase = markNamedPart(makeMesh(
        'specimen_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinthBase.position.set(0, L.plinthH * 0.5 + 0.016 * S, 0);
    animGroup.add(plinthBase);

    const footGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.046 * S, 0.012 * S], [0.038 * S, 0.028 * S], [0, 0.028 * S]
    ], lodSeg(14, 10));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.38), 0, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const stageCollar = markNamedPart(makeMesh(
        'specimen_stage_collar',
        makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.022 * S, 3, roleProfile.smoothness),
        matEnamel
    ));
    const stageTopY = L.plinthH + 0.016 * S + L.collarH - 0.012 * S;
    stageCollar.position.set(0, stageTopY - L.collarH * 0.5, 0);
    animGroup.add(stageCollar);

    const petriGeo = makeLatheProfile([
        [0, 0], [L.rPetri, 0], [L.rPetri + 0.008 * S, 0.008 * S],
        [L.rPetri + 0.008 * S, L.petriH], [L.rPetri - 0.014 * S, L.petriH],
        [L.rPetri - 0.018 * S, 0.010 * S], [0, 0.010 * S]
    ], lodSeg(24, 16));
    const petriDish = markNamedPart(makeMesh('specimen_petri_dish', petriGeo, matGlass, false));
    petriDish.position.set(0, stageTopY - 0.006 * S, 0);
    animGroup.add(petriDish);
    petriGeo.dispose();

    const clipGeo = makeRoundedBox(0.095 * S, 0.018 * S, 0.032 * S, 0.006 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const clip = makeMesh(`stage_slide_clip_${sx > 0 ? 'l' : 'r'}`, clipGeo, matBrass);
        clip.position.set(sx * (L.rPetri + 0.028 * S), stageTopY + 0.006 * S, 0.03 * S);
        clip.rotation.y = sx * -0.18;
        animGroup.add(clip);
    }
    clipGeo.dispose();

    // Front Taxonomy & Magnification Plaque
    const plaqueBezel = markNamedPart(makeMesh(
        'specimen_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.092 * S, 0.038 * S, 0.010 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_amoeba_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('AMOEBA PROTEUS', 28, 66, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('PSEUDOPODIA  ·  400X  ·  100 um', 28, 118, w - 56);
        ctx2d.fillRect(w - 132, 128, 100, 8);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('specimen_plaque_screen', plaqueBezel, matPlaque, [0.31 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear Inspection Vent & Calibration Dials (Back 3/4 Polish)
    const rearVent = makeMesh(
        'plinth_rear_vent',
        makeRecessedPanel(L.plinthW * 0.48, L.plinthH * 0.62, 0.032 * S, 0.018 * S, 0.018 * S, 0.005 * S),
        matEnamel
    );
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.plinthH * 0.5 + 0.016 * S, -L.plinthD * 0.5 + 0.008 * S);
    animGroup.add(rearVent);

    const dialGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.020 * S], [0.018 * S, 0.026 * S], [0, 0.026 * S]
    ], lodSeg(12, 8));
    for (const sx of [-1, 1]) {
        const dial = makeMesh(`plinth_rear_dial_${sx > 0 ? 'l' : 'r'}`, dialGeo, matBrass);
        dial.rotation.x = -Math.PI * 0.5;
        dial.position.set(sx * (L.plinthW * 0.34), L.plinthH * 0.5 + 0.016 * S, -L.plinthD * 0.5 + 0.006 * S);
        animGroup.add(dial);
    }
    dialGeo.dispose();

    // Central Specimen Support Stem & 3-Prong Cradle
    const stemBaseY = stageTopY - 0.008 * S;
    const stemTopY = stemBaseY + L.stemH;
    const stemGeo = makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.056 * S, 0.028 * S], [0.030 * S, 0.055 * S],
        [0.024 * S, L.stemH * 0.55], [0.034 * S, L.stemH - 0.025 * S],
        [0.052 * S, L.stemH], [0, L.stemH]
    ], lodSeg(18, 12));
    const specimenStem = markNamedPart(makeMesh('specimen_support_stem', stemGeo, matMetal));
    specimenStem.position.set(0, stemBaseY, 0);
    animGroup.add(specimenStem);
    stemGeo.dispose();

    const collarRingGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, lodSeg(16, 12));
    const stemCollarBot = makeMesh('stem_collar_bot', collarRingGeo, matBrass);
    stemCollarBot.rotation.x = Math.PI * 0.5;
    stemCollarBot.position.set(0, stemBaseY + 0.026 * S, 0);
    const stemCollarTop = makeMesh('stem_collar_top', collarRingGeo, matBrass);
    stemCollarTop.rotation.x = Math.PI * 0.5;
    stemCollarTop.position.set(0, stemTopY - 0.018 * S, 0);
    animGroup.add(stemCollarBot, stemCollarTop);
    collarRingGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + 0.35;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const prongPts = [
            [c * 0.028 * S, stemTopY - 0.018 * S, s * 0.028 * S],
            [c * 0.095 * S, stemTopY + 0.038 * S, s * 0.095 * S],
            [c * 0.135 * S, L.cellY - 0.068 * S, s * 0.135 * S]
        ];
        const prong = makeMesh(`cradle_prong_${i}`, makeTaperedTube(prongPts, [0.014 * S, 0.011 * S, 0.009 * S], 10, 8), matMetal);
        animGroup.add(prong);
    }

    // ---- 2. Hero Amoeba Pseudopod Membrane & Endoplasm Bed ----
    const podDescriptors = [];
    for (let i = 0; i < L.pseudopodCount; i++) {
        const baseAz = (i / L.pseudopodCount) * Math.PI * 2 + 0.28;
        const jitterAz = (rand() - 0.5) * 0.34;
        const az = baseAz + jitterAz;
        const reachMul = (0.86 + (i % 3) * 0.14) * L.pseudopodReach;
        const tipDist = (0.285 + 0.075 * (i % 2)) * reachMul * S;
        const tipElevY = ((i % 2 === 0 ? 1 : -1) * 0.038 + (rand() - 0.5) * 0.028) * S;
        podDescriptors.push({
            az,
            c: Math.cos(az),
            s: Math.sin(az),
            tipDist,
            tipElevY,
            rTip: (0.074 + (i % 2) * 0.014) * S
        });
    }

    const blobPrimitives = [
        { pos: [0, 0, 0], r: [L.rBody * 1.08, L.rBody * 0.72, L.rBody * 1.02] },
        { pos: [0.065 * S, 0.018 * S, 0.055 * S], r: [L.rBody * 0.76, L.rBody * 0.62, L.rBody * 0.72] },
        { pos: [-0.055 * S, -0.012 * S, -0.048 * S], r: [L.rBody * 0.74, L.rBody * 0.58, L.rBody * 0.74] }
    ];

    for (let i = 0; i < podDescriptors.length; i++) {
        const pd = podDescriptors[i];
        blobPrimitives.push({
            a: [pd.c * 0.12 * S, pd.tipElevY * 0.35, pd.s * 0.12 * S],
            b: [pd.c * pd.tipDist, pd.tipElevY, pd.s * pd.tipDist],
            r0: L.rLobe * 0.92,
            r1: pd.rTip
        });
    }

    // Macro asymmetric phagocytosis twin-lobe engulfing cup on front-left (+X, +Z)
    const phagoAz = 0.68;
    const phagoDist = 0.33 * L.pseudopodReach * S;
    for (const spread of [-0.22, 0.22]) {
        const a = phagoAz + spread;
        blobPrimitives.push({
            a: [Math.cos(phagoAz) * 0.16 * S, 0.02 * S, Math.sin(phagoAz) * 0.16 * S],
            b: [Math.cos(a) * phagoDist, 0.035 * S, Math.sin(a) * phagoDist],
            r0: 0.068 * S,
            r1: 0.056 * S
        });
    }

    const membraneGeo = makeImplicitBlob(blobPrimitives, {
        resolution: lodSeg(24, 18),
        blend: 0.085 * S,
        noiseAmp: 0.008 * S,
        noiseFreq: 4.5,
        seed: 42
    });
    const membraneMesh = markNamedPart(makeMesh('amoeba_membrane_shell', membraneGeo, matMembrane, false));
    membraneMesh.position.set(0, L.cellY, 0);
    animGroup.add(membraneMesh);

    // Lower Endoplasm Bed Cushion (connects solidly to cradle prongs & hosts internal organelles)
    const endoplasmBed = markNamedPart(makeMesh(
        'amoeba_endoplasm_bed',
        makeSmoothBlob(0.165 * S, { wSeg: lodSeg(18, 12), hSeg: lodSeg(12, 8), amp: 0.016 * S, freq: 2.8, scaleX: 1.18, scaleY: 0.42, scaleZ: 1.08, seed: 11 }),
        matEndoplasm
    ));
    endoplasmBed.position.set(0, L.cellY - 0.062 * S, 0);
    animGroup.add(endoplasmBed);

    // Actin Cytoskeleton Strands radiating into each pseudopod
    for (let i = 0; i < podDescriptors.length; i++) {
        const pd = podDescriptors[i];
        const strandPts = [
            [pd.c * 0.04 * S, L.cellY - 0.052 * S, pd.s * 0.04 * S],
            [pd.c * pd.tipDist * 0.48, L.cellY - 0.025 * S + pd.tipElevY * 0.5, pd.s * pd.tipDist * 0.48],
            [pd.c * pd.tipDist * 0.82, L.cellY + pd.tipElevY * 0.85, pd.s * pd.tipDist * 0.82]
        ];
        const strand = makeMesh(
            `pseudopod_actin_${i}`,
            makeTaperedTube(strandPts, [0.022 * S, 0.014 * S, 0.006 * S], 10, 7),
            matEndoplasm
        );
        animGroup.add(strand);
    }

    // ---- 3. Internal Organelles (Cutaway Nucleus, Contractile Vacuole, Mitochondria, Food Vacuoles) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-0.032 * S, L.cellY + 0.016 * S, 0.018 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.65 }
    }));

    // Thick-walled cutaway nuclear envelope exposing glowing nucleolus
    const nucCupGeo = makeLatheProfile([
        [0, -L.rNucleus],
        [L.rNucleus * 0.58, -L.rNucleus * 0.84],
        [L.rNucleus * 0.96, -L.rNucleus * 0.34],
        [L.rNucleus, L.rNucleus * 0.16],
        [L.rNucleus * 0.88, L.rNucleus * 0.34],
        [L.rNucleus * 0.72, L.rNucleus * 0.24],
        [L.rNucleus * 0.70, -L.rNucleus * 0.28],
        [L.rNucleus * 0.40, -L.rNucleus * 0.64],
        [0, -L.rNucleus * 0.72]
    ], lodSeg(20, 14));
    const nucleusCup = markNamedPart(makeMesh('amoeba_nucleus_envelope', nucCupGeo, matNucleus));
    nucleusCup.rotation.set(0.58, 0.25, -0.22);
    corePivot.add(nucleusCup);
    nucCupGeo.dispose();

    const nucleolusGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rNucleolus, 1)));
    const nucleolusCore = markNamedPart(makeMesh('amoeba_nucleolus_core', nucleolusGeo, matGlow, false));
    nucleolusCore.position.set(0.006 * S, 0.008 * S, 0.012 * S);
    corePivot.add(nucleolusCore);

    const poreGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + 0.4;
        const pore = makeMesh(`nuclear_pore_${i}`, poreGeo, matBrass);
        pore.position.set(Math.cos(a) * L.rNucleus * 0.92, -0.022 * S, Math.sin(a) * L.rNucleus * 0.92);
        nucleusCup.add(pore);
    }
    poreGeo.dispose();

    // Endoplasmic Reticulum Folded Ribbons curving around nucleus
    for (let r = 0; r < 2; r++) {
        const erPts = [];
        const rArc = (0.125 + r * 0.028) * S;
        for (let k = 0; k <= 5; k++) {
            const t = k / 5;
            const ang = -2.1 + t * 2.4 + r * 0.25;
            const waveY = Math.sin(t * Math.PI * 2) * 0.016 * S;
            erPts.push([
                -0.032 * S + Math.cos(ang) * rArc,
                L.cellY - 0.024 * S + waveY + r * 0.014 * S,
                0.018 * S + Math.sin(ang) * rArc
            ]);
        }
        const erRibbon = makeMesh(
            `endoplasmic_reticulum_${r}`,
            makeTaperedTube(erPts, [0.010 * S, 0.014 * S, 0.010 * S], 14, 6, { profile: 'ribbon', aspect: 1.8, normalHint: [0, 1, 0] }),
            matNucleus
        );
        animGroup.add(erRibbon);
    }

    // Iconic Star-Shaped Contractile Vacuole (Back-Right Focal Detail)
    const vacCenter = [0.105 * S, L.cellY + 0.008 * S, -0.072 * S];
    const vacHub = markNamedPart(makeMesh(
        'contractile_vacuole_hub',
        makeSmoothBlob(L.rVacuole, { wSeg: 14, hSeg: 10, amp: 0.004 * S, freq: 3.0, seed: 23 }),
        matVacuole
    ));
    vacHub.position.set(vacCenter[0], vacCenter[1], vacCenter[2]);
    animGroup.add(vacHub);

    for (let c = 0; c < 6; c++) {
        const ca = (c / 6) * Math.PI * 2 + 0.2;
        const ce = (c % 2 === 0 ? 0.28 : -0.22);
        const canalLen = 0.078 * S;
        const canalPts = [
            [vacCenter[0], vacCenter[1], vacCenter[2]],
            [
                vacCenter[0] + Math.cos(ca) * canalLen,
                vacCenter[1] + Math.sin(ce) * canalLen * 0.55,
                vacCenter[2] + Math.sin(ca) * canalLen
            ]
        ];
        const canal = makeMesh(`vacuole_canal_${c}`, makeTaperedTube(canalPts, [0.016 * S, 0.005 * S], 6, 6), matVacuole);
        animGroup.add(canal);
    }

    // Food Vacuoles with Engulfed Nutrient Pellets
    const foodSpecs = [
        { pos: [0.135 * S, L.cellY - 0.006 * S, 0.115 * S], r: 0.040 * S },
        { pos: [-0.145 * S, L.cellY - 0.018 * S, 0.082 * S], r: 0.032 * S },
        { pos: [-0.092 * S, L.cellY - 0.015 * S, -0.118 * S], r: 0.035 * S }
    ];
    for (let f = 0; f < foodSpecs.length; f++) {
        const fs = foodSpecs[f];
        const fv = makeMesh(
            `food_vacuole_${f}`,
            makeSmoothBlob(fs.r, { wSeg: 12, hSeg: 8, amp: 0.004 * S, freq: 2.5, seed: 31 + f }),
            matFood
        );
        fv.position.set(fs.pos[0], fs.pos[1], fs.pos[2]);
        animGroup.add(fv);

        const pellet = makeMesh(
            `nutrient_pellet_${f}`,
            bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(fs.r * 0.52, 0))),
            matMito
        );
        pellet.position.set(fs.pos[0] + 0.008 * S, fs.pos[1] + 0.014 * S, fs.pos[2] + 0.008 * S);
        animGroup.add(pellet);
    }

    // Mitochondria Bean Organelles
    const mitoSpecs = [
        { pos: [0.035 * S, L.cellY - 0.030 * S, 0.145 * S], rot: [0.2, 0.7, 0.3] },
        { pos: [-0.155 * S, L.cellY - 0.022 * S, -0.042 * S], rot: [-0.3, -0.5, 0.4] },
        { pos: [0.155 * S, L.cellY - 0.026 * S, 0.008 * S], rot: [0.4, 1.1, -0.2] }
    ];
    for (let m = 0; m < mitoSpecs.length; m++) {
        const ms = mitoSpecs[m];
        const mPts = [[-0.032 * S, 0, -0.008 * S], [0, 0.008 * S, 0.006 * S], [0.032 * S, 0, -0.008 * S]];
        const mito = makeMesh(`mitochondrion_${m}`, makeTaperedTube(mPts, [0.015 * S, 0.019 * S, 0.015 * S], 8, 8), matMito);
        mito.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
        mito.rotation.set(ms.rot[0], ms.rot[1], ms.rot[2]);
        animGroup.add(mito);
    }

    // Cytoplasmic Granules / Lysosomes
    const granuleGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (let g = 0; g < 6; g++) {
        const pd = podDescriptors[g % podDescriptors.length];
        const frac = 0.45 + (g % 3) * 0.14;
        const gran = makeMesh(`cytoplasm_granule_${g}`, granuleGeo, g % 2 === 0 ? matVacuole : matFood);
        gran.position.set(
            pd.c * pd.tipDist * frac,
            L.cellY - 0.015 * S + pd.tipElevY * frac,
            pd.s * pd.tipDist * frac
        );
        animGroup.add(gran);
    }
    granuleGeo.dispose();

    // ---- 4. Optional Calibrated Microscope Reticle Ring & Extracellular Prey ----
    if (hasSpecimenRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.cellY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.012 * S, 8, lodSeg(32, 20));
        const ringMesh = makeMesh('microscope_reticle_ring', ringGeo, matBrass);
        ringMesh.rotation.set(Math.PI * 0.5 + 0.18, 0, -0.14);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const tickGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.056 * S, 0.004 * S, 2, 2.4);
        for (let t = 0; t < 4; t++) {
            const ta = (t / 4) * Math.PI * 2;
            const tick = makeMesh(`reticle_caliper_${t}`, tickGeo, matMetal);
            tick.position.set(Math.cos(ta) * L.rRing, Math.sin(ta) * 0.09 * S, Math.sin(ta) * L.rRing);
            tick.rotation.y = -ta + Math.PI * 0.5;
            tick.userData.allowFloat = true;
            ringPivot.add(tick);
        }
        tickGeo.dispose();

        const preyGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
        for (let p = 0; p < 2; p++) {
            const pa = phagoAz + p * Math.PI + 0.15;
            const prey = makeMesh(`extracellular_nutrient_${p}`, preyGeo, p === 0 ? matGlow : matFood, false);
            prey.position.set(Math.cos(pa) * (L.rRing * 0.84), (p === 0 ? 0.045 : -0.035) * S, Math.sin(pa) * (L.rRing * 0.84));
            prey.userData.allowFloat = true;
            ringPivot.add(prey);
        }
        preyGeo.dispose();
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('label_anchor', animGroup, [0, L.cellY + L.cellHalfH + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(plinthBase, { name: 'col_specimen_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(membraneMesh, { name: 'col_amoeba_cell', type: 'sphere', parentNode: animGroup, layer: 'prop' });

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