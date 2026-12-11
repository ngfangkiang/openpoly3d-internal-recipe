// Asset: trilobite_stone_fossil | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Sculpted Cambrian trilobite fossil relief in layered sedimentary stone matrix
// Toggleable museum display plinth with brass cradles, 512px taxonomic plaque, and UV-fluorescent calcite veins

export const meta = {
    id: 'trilobite_stone_fossil',
    name: 'Trilobite Stone Fossil',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'specimen_display'],
    sceneTags: ['fossil', 'trilobite', 'paleontology', 'stone', 'geology', 'science', 'museum', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cambrian_shale', options: ['cambrian_shale', 'limestone_amber', 'pyrite_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        thoraxSegments: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        slabThickness: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.28, step: 0.04 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cambrian Shale Specimen', values: { colorway: 'cambrian_shale', accentColor: '', thoraxSegments: 7, slabThickness: 0.22, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Matrix Slab', values: { colorway: 'limestone_amber', accentColor: '', thoraxSegments: 5, slabThickness: 0.16, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Pyrite Fossil', values: { colorway: 'pyrite_slate', accentColor: '', thoraxSegments: 9, slabThickness: 0.28, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'UV Fluorescent Study', values: { colorway: 'cambrian_shale', accentColor: '#00E5FF', thoraxSegments: 7, slabThickness: 0.20, hasPedestal: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Unmounted Amber Fossil', values: { colorway: 'limestone_amber', accentColor: '#FF9E2C', thoraxSegments: 7, slabThickness: 0.24, hasPedestal: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ammonite_spiral_fossil', 'amber_insect_specimen', 'geode_amethyst_cluster', 'museum_fossil_vitrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh, makeStrutBetween, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cambrian_shale', 'limestone_amber', 'pyrite_slate'], 'cambrian_shale');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const thoraxSegments = clampInt(options.thoraxSegments, 5, 9, 7);
    const slabThickness = clamp(options.slabThickness, 0.16, 0.28, 0.22);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, thoraxSegments, slabThickness, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        cambrian_shale: {
            matrix: '#6B737E', strata: '#525964', fossil: '#BCA88C', fossilTrim: '#8E795E',
            plinth: '#5E4028', velvet: '#3A2824', metal: '#D4A24C', calcite: '#7BE4F4',
            fossilMetal: 0.08, fossilRough: 0.46
        },
        limestone_amber: {
            matrix: '#C7B698', strata: '#A59274', fossil: '#855E3A', fossilTrim: '#5E4025',
            plinth: '#3E2E24', velvet: '#2E3A34', metal: '#C99A48', calcite: '#FFB24A',
            fossilMetal: 0.06, fossilRough: 0.44
        },
        pyrite_slate: {
            matrix: '#474E58', strata: '#343A42', fossil: '#C9A858', fossilTrim: '#917538',
            plinth: '#262C36', velvet: '#242B38', metal: '#B8C4D0', calcite: '#4CE8A8',
            fossilMetal: 0.34, fossilRough: 0.36
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cambrian_shale;
    const glowHex = resolveHex(accentColor, pal.calcite);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const slabWVal = 0.78 * S;
    const slabHVal = 0.88 * S;
    const slabDVal = slabThickness * S;
    const plinthHVal = hasPedestal ? 0.14 * S : 0;
    const L = strictLayout({
        S,
        thoraxSegments,
        plinthW: 0.84 * S,
        plinthH: plinthHVal,
        plinthD: 0.60 * S,
        slabW: slabWVal,
        slabH: slabHVal,
        slabD: slabDVal,
        tiltRad: hasPedestal ? -0.34 : -0.18,
        specimenCenterY: hasPedestal ? plinthHVal + 0.46 * S : 0.44 * S,
        specimenCenterZ: hasPedestal ? -0.02 * S : 0,
        bodyLen: 0.62 * S,
        cephalonW: 0.36 * S
    });

    const matMatrix = makeMat('mat_fossil_matrix', 'stone_mineral', {
        color: pal.matrix, roughness: 0.89, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matStrata = makeMat('mat_fossil_strata', 'secondary_trim', {
        color: pal.strata, roughness: 0.91, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matFossil = makeMat('mat_trilobite_shell', 'primary_surface', {
        color: pal.fossil, roughness: pal.fossilRough, metalness: pal.fossilMetal,
        hdrMetalness: Math.min(0.68, pal.fossilMetal + 0.16), hdrClearcoat: 0.22,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matFossilTrim = makeMat('mat_trilobite_trim', 'organic_skin', {
        color: pal.fossilTrim, roughness: 0.54, metalness: 0.08, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matPlinth = makeMat('mat_museum_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCalcite = makeMat('mat_calcite_vein', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_specimen_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#191C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#F5E9D3';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TRILOBITA · CAMBRIAN', w * 0.5, h * 0.40, w - 76);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('520 MYA · SPECIMEN #04B', w * 0.5, h * 0.72, w - 84);
    }, {
        width: 512, height: 160, roughness: 0.28, metalness: 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matCatalogStamp = makeCanvasDecal('mat_rear_catalog', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E8DFCE';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3B342C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#2B2520';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GEO-ARCHIVE', w * 0.5, h * 0.36, w - 52);
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('CAT. TRL-520', w * 0.5, h * 0.68, w - 52);
    }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cambrian_shale;
        const g = rHex(applied.accentColor, p.calcite);
        if (matByName.mat_fossil_matrix) matByName.mat_fossil_matrix.color.set(p.matrix);
        if (matByName.mat_fossil_strata) matByName.mat_fossil_strata.color.set(p.strata);
        if (matByName.mat_trilobite_shell) {
            matByName.mat_trilobite_shell.color.set(p.fossil);
            setBasePbr(matByName.mat_trilobite_shell, { roughness: p.fossilRough, metalness: p.fossilMetal, hdrMetalness: Math.min(0.68, p.fossilMetal + 0.16) });
        }
        if (matByName.mat_trilobite_trim) matByName.mat_trilobite_trim.color.set(p.fossilTrim);
        if (matByName.mat_museum_plinth) matByName.mat_museum_plinth.color.set(p.plinth);
        if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.metal);
        if (matByName.mat_calcite_vein) {
            matByName.mat_calcite_vein.color.set(g);
            setDayEmissive(matByName.mat_calcite_vein, g, 0.16);
            setNightEmissive(matByName.mat_calcite_vein, g, 1.40);
        }
        if (matByName.mat_specimen_plaque) {
            setDayEmissive(matByName.mat_specimen_plaque, g, 0.12);
            setNightEmissive(matByName.mat_specimen_plaque, g, 0.95);
        }
    });

    // ---- 1. Sculpted Sedimentary Stone Matrix & Fossil Specimen Group ----
    const specimenGroup = makeGroup('fossil_specimen_group');
    specimenGroup.position.set(0, L.specimenCenterY, L.specimenCenterZ);
    specimenGroup.rotation.set(L.tiltRad, 0, 0);
    animGroup.add(specimenGroup);

    const hw = L.slabW * 0.5;
    const hh = L.slabH * 0.5;
    const slabContour = [
        [-hw * 0.72, -hh * 0.98],
        [hw * 0.78, -hh * 0.96],
        [hw * 1.00, -hh * 0.34],
        [hw * 0.94, hh * 0.42],
        [hw * 0.52, hh * 0.96],
        [-hw * 0.38, hh * 1.00],
        [-hw * 0.96, hh * 0.48],
        [-hw * 0.98, -hh * 0.36]
    ];
    const slabGeo = makeBeveledExtrude(slabContour, L.slabD, 0.032 * S, {
        cornerRadius: 0.068 * S, cornerSegments: 4, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.08
    });
    const matrixSlab = markNamedPart(makeMesh('fossil_matrix_slab', slabGeo, matMatrix));
    specimenGroup.add(matrixSlab);

    const rearStrataContour = [
        [-hw * 0.64, -hh * 0.84],
        [hw * 0.66, -hh * 0.80],
        [hw * 0.84, -hh * 0.16],
        [hw * 0.72, hh * 0.52],
        [hw * 0.24, hh * 0.84],
        [-hw * 0.56, hh * 0.76],
        [-hw * 0.82, hh * 0.14]
    ];
    const rearStrataGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(rearStrataContour, L.slabD * 0.36, 0.018 * S, {
        cornerRadius: 0.045 * S, bevelSegments: 2
    })), 0.10);
    const rearStrata = markNamedPart(makeMesh('fossil_rear_strata', rearStrataGeo, matStrata));
    rearStrata.position.set(-0.02 * S, -0.02 * S, -L.slabD * 0.48);
    specimenGroup.add(rearStrata);

    const sideLedgeContour = [
        [-hw * 0.92, -hh * 0.88],
        [hw * 0.30, -hh * 0.92],
        [hw * 0.18, -hh * 0.52],
        [-hw * 0.74, -hh * 0.46]
    ];
    const sideLedgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(sideLedgeContour, L.slabD * 0.34, 0.014 * S, {
        cornerRadius: 0.032 * S, bevelSegments: 2
    })), 0.09);
    const sideLedge = makeMesh('fossil_lower_ledge', sideLedgeGeo, matStrata);
    sideLedge.position.set(0.03 * S, -0.02 * S, L.slabD * 0.34);
    specimenGroup.add(sideLedge);

    const catalogPlate = makeMesh('fossil_rear_catalog_tag', makeRoundedBox(0.18 * S, 0.095 * S, 0.018 * S, 0.005 * S, 2, 2.4), matStrata);
    catalogPlate.position.set(0.06 * S, -0.14 * S, -L.slabD * 0.65);
    specimenGroup.add(catalogPlate);
    mountSurfaceDecal('fossil_rear_catalog_face', catalogPlate, matCatalogStamp, [0.155 * S, 0.075 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: specimenGroup
    });

    // ---- 2. Sculpted 3D Trilobite Exoskeleton Relief (Front +Z Face) ----
    const zFront = L.slabD * 0.5;
    const trilobiteGroup = makeGroup('trilobite_body_group');
    trilobiteGroup.position.set(-0.01 * S, 0.03 * S, zFront - 0.006 * S);
    trilobiteGroup.rotation.z = 0.05;
    specimenGroup.add(trilobiteGroup);

    // 2A. Cephalon (Crescentic Head Shield + Glabella + Compound Eyes + Genal Spines)
    const yCeph = 0.19 * S;
    const rCephX = L.cephalonW * 0.54;
    const rCephY = 0.145 * S;
    const cephPts = [
        [-rCephX, -rCephY * 0.58],
        [-rCephX * 0.64, -rCephY * 0.28],
        [0, -rCephY * 0.22],
        [rCephX * 0.64, -rCephY * 0.28],
        [rCephX, -rCephY * 0.58],
        [rCephX * 0.94, rCephY * 0.18],
        [rCephX * 0.62, rCephY * 0.78],
        [0, rCephY * 1.02],
        [-rCephX * 0.62, rCephY * 0.78],
        [-rCephX * 0.94, rCephY * 0.18]
    ];
    const cephGeo = makeBeveledExtrude(cephPts, 0.048 * S, 0.018 * S, {
        cornerRadius: 0.028 * S, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.10
    });
    const cephalon = markNamedPart(makeMesh('trilobite_cephalon', cephGeo, matFossil));
    cephalon.position.set(0, yCeph, 0.010 * S);
    trilobiteGroup.add(cephalon);

    const rGlab = 0.062 * S;
    const glabProfile = [
        [0, -0.075 * S],
        [rGlab * 0.72, -0.070 * S],
        [rGlab * 0.88, -0.015 * S],
        [rGlab * 1.04, 0.045 * S],
        [rGlab * 0.82, 0.095 * S],
        [0, 0.112 * S]
    ];
    const glabella = markNamedPart(makeMesh(
        'trilobite_glabella',
        makeLatheProfile(glabProfile, lodSeg(16, 10), [1.0, 1.0, 0.72]),
        matFossil
    ));
    glabella.position.set(0, yCeph + 0.010 * S, 0.036 * S);
    trilobiteGroup.add(glabella);

    for (let f = 0; f < 2; f++) {
        const yFur = yCeph - 0.025 * S + f * 0.034 * S;
        const furPts = [
            [-0.046 * S, yFur, 0.038 * S],
            [0, yFur + 0.008 * S, 0.068 * S],
            [0.046 * S, yFur, 0.038 * S]
        ];
        const furMesh = makeMesh(`trilobite_glabella_furrow_${f + 1}`, makeTaperedTube(furPts, [0.008 * S, 0.012 * S, 0.008 * S], lodSeg(10, 6), lodSeg(6, 5), { capEnds: true }), matFossilTrim);
        trilobiteGroup.add(furMesh);
    }

    for (const side of [-1, 1]) {
        const tag = side > 0 ? 'l' : 'r';
        const eyePts = [
            [side * 0.068 * S, yCeph + 0.046 * S, 0.038 * S],
            [side * 0.092 * S, yCeph + 0.018 * S, 0.056 * S],
            [side * 0.076 * S, yCeph - 0.018 * S, 0.040 * S]
        ];
        const eyeMesh = markNamedPart(makeMesh(
            `trilobite_eye_${tag}`,
            makeTaperedTube(eyePts, [0.012 * S, 0.020 * S, 0.013 * S], lodSeg(10, 6), lodSeg(8, 6), { capEnds: true }),
            matFossilTrim
        ));
        trilobiteGroup.add(eyeMesh);

        const spinePts = [
            [side * (rCephX * 0.86), yCeph - rCephY * 0.36, 0.014 * S],
            [side * (rCephX * 1.06), yCeph - rCephY * 0.82, 0.008 * S],
            [side * (rCephX * 1.12), yCeph - rCephY * 1.38, 0.002 * S]
        ];
        const genalSpine = makeMesh(
            `trilobite_genal_spine_${tag}`,
            makeTaperedTube(spinePts, [0.022 * S, 0.015 * S, 0.005 * S], lodSeg(10, 6), lodSeg(7, 5), { capEnds: true }),
            matFossil
        );
        trilobiteGroup.add(genalSpine);
    }

    // 2B. Articulated Thorax (Axial Lobe + Left/Right Pleural Ribs)
    const yThoraxTop = yCeph - rCephY * 0.48;
    const yThoraxBot = -0.205 * S;
    const segSpan = yThoraxTop - yThoraxBot;
    const segStep = segSpan / thoraxSegments;

    for (let i = 0; i < thoraxSegments; i++) {
        const t = thoraxSegments > 1 ? i / (thoraxSegments - 1) : 0.5;
        const ySeg = yThoraxTop - (i + 0.5) * segStep;
        const widthFactor = 1.0 - 0.44 * Math.pow(t, 1.45);
        const halfW = L.cephalonW * 0.48 * widthFactor;
        const axialW = 0.056 * S * (1.0 - 0.32 * t);
        const ribThick = clamp(segStep * 0.42, 0.013 * S, 0.023 * S, 0.018 * S);

        const axialPts = [
            [-axialW, ySeg, 0.022 * S],
            [0, ySeg + 0.005 * S, 0.064 * S * (1.0 - 0.22 * t)],
            [axialW, ySeg, 0.022 * S]
        ];
        const axialMesh = makeMesh(
            `trilobite_axial_${i + 1}`,
            makeTaperedTube(axialPts, [ribThick * 0.92, ribThick * 1.18, ribThick * 0.92], lodSeg(8, 6), lodSeg(7, 5), { capEnds: true }),
            i % 2 === 0 ? matFossil : matFossilTrim
        );
        trilobiteGroup.add(axialMesh);

        for (const side of [-1, 1]) {
            const tag = side > 0 ? 'l' : 'r';
            const pleuraPts = [
                [side * (axialW * 0.78), ySeg, 0.020 * S],
                [side * (halfW * 0.58), ySeg - 0.006 * S, 0.036 * S * (1.0 - 0.20 * t)],
                [side * halfW, ySeg - 0.024 * S, 0.008 * S]
            ];
            const pleuraMesh = makeMesh(
                `trilobite_pleura_${i + 1}_${tag}`,
                makeTaperedTube(pleuraPts, [ribThick * 0.88, ribThick * 0.96, ribThick * 0.46], lodSeg(8, 6), lodSeg(6, 5), { capEnds: true }),
                matFossil
            );
            trilobiteGroup.add(pleuraMesh);
        }
    }

    // 2C. Pygidium (Tail Shield + Axial Cone + Fused Tail Ribs)
    const yPyg = yThoraxBot - 0.048 * S;
    const rPygX = L.cephalonW * 0.28;
    const rPygY = 0.072 * S;
    const pygPts = [
        [-rPygX, rPygY * 0.56],
        [rPygX, rPygY * 0.56],
        [rPygX * 0.74, -rPygY * 0.48],
        [0, -rPygY * 1.02],
        [-rPygX * 0.74, -rPygY * 0.48]
    ];
    const pygShield = markNamedPart(makeMesh(
        'trilobite_pygidium',
        makeBeveledExtrude(pygPts, 0.036 * S, 0.014 * S, { cornerRadius: 0.020 * S, bevelSegments: 2, smoothBevel: true }),
        matFossil
    ));
    pygShield.position.set(0, yPyg, 0.008 * S);
    trilobiteGroup.add(pygShield);

    const pygAxisGeo = makeLatheProfile([
        [0, -0.056 * S],
        [0.018 * S, -0.036 * S],
        [0.036 * S, 0.034 * S],
        [0, 0.046 * S]
    ], lodSeg(12, 8), [1.0, 1.0, 0.75]);
    const pygAxis = makeMesh('trilobite_pygidium_axis', pygAxisGeo, matFossilTrim);
    pygAxis.position.set(0, yPyg + 0.008 * S, 0.028 * S);
    trilobiteGroup.add(pygAxis);

    for (const side of [-1, 1]) {
        const tag = side > 0 ? 'l' : 'r';
        const tailRibPts = [
            [side * 0.022 * S, yPyg + 0.012 * S, 0.024 * S],
            [side * (rPygX * 0.64), yPyg - 0.022 * S, 0.012 * S]
        ];
        trilobiteGroup.add(makeMesh(
            `trilobite_tail_rib_${tag}`,
            makeTaperedTube(tailRibPts, [0.011 * S, 0.006 * S], 6, 6, { capEnds: true }),
            matFossilTrim
        ));
    }

    // ---- 3. Asymmetric Geological Storytelling (Calcite Crystals, Shell Imprint & Stone Chips) ----
    const crystalSpecs = [
        { pos: [hw * 0.56, hh * 0.56, zFront + 0.004 * S], rot: [0.32, 0.18, -0.42], r: 0.032 * S, h: 0.105 * S },
        { pos: [hw * 0.68, hh * 0.46, zFront - 0.002 * S], rot: [0.48, -0.22, -0.68], r: 0.024 * S, h: 0.078 * S },
        { pos: [hw * 0.47, hh * 0.66, zFront - 0.004 * S], rot: [0.24, 0.35, -0.18], r: 0.020 * S, h: 0.064 * S }
    ];
    crystalSpecs.forEach((c, idx) => {
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -c.h * 0.30],
            [c.r * 0.85, -c.h * 0.25],
            [c.r, c.h * 0.32],
            [c.r * 0.55, c.h * 0.68],
            [0, c.h * 0.85]
        ], 6)), 0.14);
        const crystal = makeMesh(`fossil_calcite_crystal_${idx + 1}`, cGeo, matCalcite);
        crystal.position.set(c.pos[0], c.pos[1], c.pos[2]);
        crystal.rotation.set(c.rot[0], c.rot[1], c.rot[2]);
        if (idx === 0) markNamedPart(crystal);
        specimenGroup.add(crystal);
    });

    const veinPts = [
        [hw * 0.28, hh * 0.72, zFront + 0.001 * S],
        [hw * 0.44, hh * 0.58, zFront + 0.004 * S],
        [hw * 0.64, hh * 0.38, zFront + 0.002 * S]
    ];
    specimenGroup.add(makeMesh('fossil_calcite_vein', makeTaperedTube(veinPts, [0.007 * S, 0.011 * S, 0.006 * S], 8, 6, { capEnds: true }), matCalcite));

    const shellGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0.004 * S],
        [0.042 * S, 0.014 * S],
        [0.024 * S, 0.024 * S],
        [0, 0.026 * S]
    ], 10);
    const companionShell = makeMesh('fossil_companion_shell', shellGeo, matFossilTrim);
    companionShell.rotation.set(Math.PI * 0.5, 0, 0.4);
    companionShell.position.set(-hw * 0.62, -hh * 0.58, zFront - 0.002 * S);
    specimenGroup.add(companionShell);

    const chipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.044 * S, 0)), 0.08);
    const chipOffsets = [
        [-hw * 0.74, hh * 0.36, zFront - 0.012 * S, [1.2, 0.6, 0.7]],
        [hw * 0.68, -hh * 0.62, zFront - 0.014 * S, [1.1, 0.7, 0.6]]
    ];
    chipOffsets.forEach((ch, idx) => {
        const chip = makeMesh(`fossil_matrix_chip_${idx + 1}`, chipGeo, matStrata);
        chip.position.set(ch[0], ch[1], ch[2]);
        chip.scale.set(ch[3][0], ch[3][1], ch[3][2]);
        chip.rotation.set((rand() - 0.5) * 0.3, (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.3);
        specimenGroup.add(chip);
    });
    chipGeo.dispose();

    // ---- 4. Optional Museum Pedestal, Brass Cradles, Rear Support & Specimen Plaque ----
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'museum_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness, 0.94),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5 + 0.016 * S, 0);
        animGroup.add(plinth);

        const plinthTopY = L.plinthH + 0.016 * S;
        const capH = 0.024 * S;
        const plinthCap = makeMesh(
            'museum_plinth_cap',
            makeRoundedBox(L.plinthW * 0.90, capH, L.plinthD * 0.88, 0.010 * S, 2, 2.4),
            matPlinth
        );
        plinthCap.position.set(0, plinthTopY + capH * 0.42, 0);
        animGroup.add(plinthCap);

        const velvetPad = makeMesh(
            'museum_velvet_pad',
            makeRoundedBox(L.plinthW * 0.82, 0.014 * S, L.plinthD * 0.78, 0.006 * S, 2, 2.3),
            matVelvet
        );
        velvetPad.position.set(0, plinthTopY + capH * 0.92, 0);
        animGroup.add(velvetPad);

        const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.009 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`museum_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.012 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh(
            'museum_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.096 * S, 0.036 * S, 0.010 * S, 2, 2.5),
            matMetal
        ));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, -0.004 * S, 0], animGroup);
        mountSurfaceDecal('museum_plaque_face', plaqueBezel, matPlaque, [0.315 * S, 0.074 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const cradleY = plinthTopY + capH * 0.85;
        for (const side of [-1, 1]) {
            const tag = side > 0 ? 'l' : 'r';
            const cx = side * 0.22 * S;
            const frontPost = makeMesh(
                `museum_cradle_front_${tag}`,
                makeRoundedBox(0.032 * S, 0.145 * S, 0.032 * S, 0.008 * S, 2, 2.4),
                matMetal
            );
            frontPost.position.set(cx, cradleY + 0.056 * S, 0.165 * S);
            frontPost.rotation.x = L.tiltRad;
            animGroup.add(frontPost);

            const cradleCollar = makeMesh(
                `museum_cradle_collar_${tag}`,
                makeRoundedBox(0.052 * S, 0.022 * S, 0.052 * S, 0.006 * S, 2, 2.4),
                matMetal
            );
            cradleCollar.position.set(cx, cradleY + 0.008 * S, 0.175 * S);
            animGroup.add(cradleCollar);

            makeStrutBetween(
                `museum_rear_brace_${tag}`,
                [cx, cradleY, -0.21 * S],
                [cx, L.specimenCenterY + 0.12 * S, L.specimenCenterZ - L.slabD * 0.42 - 0.05 * S],
                [0.017 * S, 0.014 * S],
                matMetal,
                { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
            );
        }

        makeStrutBetween(
            'museum_rear_crossbar',
            [-0.22 * S, cradleY + 0.16 * S, -0.19 * S],
            [0.22 * S, cradleY + 0.16 * S, -0.19 * S],
            0.012 * S,
            matMetal,
            { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
        );
    } else {
        const groundBed = makeMesh(
            'fossil_ground_bedding',
            makeRoundedBox(L.slabW * 0.72, 0.072 * S, L.slabD * 1.15, 0.024 * S, 2, 2.3),
            matStrata
        );
        groundBed.position.set(0, 0.036 * S, 0.01 * S);
        animGroup.add(groundBed);
    }

    const topLabelY = L.specimenCenterY + hh * Math.cos(L.tiltRad) + 0.14 * S;
    addSocket('label_anchor', animGroup, [0, topLabelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_trilobite_fossil', type: 'box', parentNode: animGroup, layer: 'prop' });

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