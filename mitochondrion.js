// Asset: mitochondrion | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Sculpted cutaway organelle showcase with serpentine cristae, mtDNA plasmids, ATP synthase complexes, and lab telemetry plinth.

export const meta = {
    id: 'mitochondrion',
    name: 'Mitochondrion Cutaway Model',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'educational_cutaway', 'orbital_icon'],
    sceneTags: ['science', 'biology', 'cell', 'organelle', 'mitochondrion', 'atp', 'education', 'lab', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'textbook_coral', options: ['textbook_coral', 'clinical_teal', 'fluorescence_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.08, min: 0.88, max: 1.32, step: 0.04 },
        cristaeFolds: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasAtpOrbit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Textbook Coral Cutaway',
            values: { colorway: 'textbook_coral', accentColor: '', bodyLength: 1.08, cristaeFolds: 5, hasAtpOrbit: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Clinical Specimen',
            values: { colorway: 'clinical_teal', accentColor: '', bodyLength: 0.88, cristaeFolds: 3, hasAtpOrbit: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand High-Cristae Model',
            values: { colorway: 'textbook_coral', accentColor: '#FF9E2C', bodyLength: 1.32, cristaeFolds: 7, hasAtpOrbit: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Fluorescence Bio-Glow',
            values: { colorway: 'fluorescence_violet', accentColor: '#00E5FF', bodyLength: 1.12, cristaeFolds: 5, hasAtpOrbit: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Teal Lab Display (No Orbit)',
            values: { colorway: 'clinical_teal', accentColor: '#3FB950', bodyLength: 1.20, cristaeFolds: 6, hasAtpOrbit: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['dna_double_helix', 'animal_cell_cutaway', 'chloroplast_model', 'lab_microscope_showcase'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLoftSurface, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['textbook_coral', 'clinical_teal', 'fluorescence_violet'], 'textbook_coral');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.88, 1.32, 1.08);
    const cristaeFolds = clampInt(options.cristaeFolds, 3, 7, 5);
    const hasAtpOrbit = options.hasAtpOrbit !== undefined ? Boolean(options.hasAtpOrbit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, cristaeFolds, hasAtpOrbit, nightMode, scale: S });

    const PALETTES = {
        textbook_coral: {
            outer: '#D95D48',
            inner: '#F2B880',
            matrix: '#2F8EA8',
            plinth: '#262C36',
            steel: '#C4D0DC',
            brass: '#D4A24C',
            ribo: '#FFF4DE',
            glow: '#00E5FF'
        },
        clinical_teal: {
            outer: '#2D8C8B',
            inner: '#DCECE9',
            matrix: '#1E5B70',
            plinth: '#222831',
            steel: '#D2DCE6',
            brass: '#D4A24C',
            ribo: '#F5EFE2',
            glow: '#3FB950'
        },
        fluorescence_violet: {
            outer: '#6B48B8',
            inner: '#C69CF2',
            matrix: '#1F3A6B',
            plinth: '#1E222D',
            steel: '#B8C4D4',
            brass: '#E2B45A',
            ribo: '#EEF5FB',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.textbook_coral;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        bodyLen: bodyLength * S,
        halfLen: bodyLength * 0.5 * S,
        rBody: 0.25 * S,
        kidneyCurve: 0.055 * S,
        plinthW: Math.max(0.76, bodyLength * 0.72) * S,
        plinthH: 0.14 * S,
        plinthD: 0.54 * S,
        stemH: 0.24 * S,
        mitoCenterY: (0.14 + 0.24 + 0.23) * S,
        tiltRad: 0.36,
        rOrbit: (bodyLength * 0.54 + 0.10) * S,
        cristaeFolds
    });

    const matPlinth = makeMat('mat_mito_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_mito_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_mito_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matOuter = makeMat('mat_mito_outer', 'organic_skin', {
        color: pal.outer, roughness: 0.44, metalness: 0.04, hdrClearcoat: 0.35, microKind: 'hide_wrinkle'
    });
    const matInner = makeMat('mat_mito_inner', 'primary_surface', {
        color: pal.inner, roughness: 0.54, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMatrix = makeMat('mat_mito_matrix', 'glass_clear', {
        color: pal.matrix, roughness: 0.14, metalness: 0.08, hdrClearcoat: 0.78,
        emissive: pal.matrix, emissiveIntensity: nightMode ? 0.28 : 0.06,
        dayEmissive: pal.matrix, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.matrix, nightEmissiveIntensity: 0.28
    });
    const matRibo = makeMat('mat_mito_ribosome', 'stone_mineral', {
        color: pal.ribo, roughness: 0.76, metalness: 0.02
    });
    const matAtp = makeMat('mat_mito_atp', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.textbook_coral;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mito_outer) matByName.mat_mito_outer.color.set(p.outer);
        if (matByName.mat_mito_inner) matByName.mat_mito_inner.color.set(p.inner);
        if (matByName.mat_mito_plinth) matByName.mat_mito_plinth.color.set(p.plinth);
        if (matByName.mat_mito_steel) matByName.mat_mito_steel.color.set(p.steel);
        if (matByName.mat_mito_ribosome) matByName.mat_mito_ribosome.color.set(p.ribo);
        if (matByName.mat_mito_matrix) {
            matByName.mat_mito_matrix.color.set(p.matrix);
            setDayEmissive(matByName.mat_mito_matrix, p.matrix, 0.06);
            setNightEmissive(matByName.mat_mito_matrix, p.matrix, 0.28);
        }
        if (matByName.mat_mito_atp) {
            matByName.mat_mito_atp.color.set(g);
            setDayEmissive(matByName.mat_mito_atp, g, 0.38);
            setNightEmissive(matByName.mat_mito_atp, g, 1.55);
        }
    });

    // ---- 1. Clinical Lab Showcase Plinth & Telemetry Plaque ----
    const plinth = markNamedPart(makeMesh(
        'mito_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTopTrim = makeMesh(
        'mito_plinth_top_trim',
        makeRoundedBox(L.plinthW * 0.90, 0.024 * S, L.plinthD * 0.86, 0.010 * S, 2, roleProfile.smoothness),
        matSteel
    );
    plinthTopTrim.position.set(0, L.plinthH + 0.008 * S, 0);
    animGroup.add(plinthTopTrim);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`mito_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'mito_plaque_bezel',
        makeRoundedBox(0.38 * S, 0.095 * S, 0.040 * S, 0.012 * S, 2, 2.55),
        matSteel
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_mito_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('MITOCHONDRION', 32, 68, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText(`ATP · ${cristaeFolds} CRISTAE · mtDNA`, 32, 114, w - 130);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w - 88, 92, 54, 24);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('mito_plaque_face', plaqueHousing, matPlaque, [0.33 * S, 0.070 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearBay = makeMesh(
        'mito_plinth_rear_bay',
        makeRecessedPanel(L.plinthW * 0.44, L.plinthH * 0.62, 0.036 * S, 0.022 * S, 0.018 * S, 0.006 * S),
        matSteel
    );
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.010 * S);
    animGroup.add(rearBay);

    const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.018 * S, 6);
    for (const sx of [-1, 1]) {
        const bolt = makeMesh(`mito_rear_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(sx * (L.plinthW * 0.30), L.plinthH * 0.5, -L.plinthD * 0.5 - 0.002 * S);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // ---- 2. Sculpted Support Stem & Twin Cradle Arms ----
    const stemBaseY = L.plinthH + 0.016 * S;
    const stem = markNamedPart(makeMesh(
        'mito_support_stem',
        makeRoundedBox(0.10 * S, L.stemH, 0.10 * S, 0.026 * S, 2, 2.5),
        matSteel
    ));
    stem.position.set(0, stemBaseY + L.stemH * 0.46, 0);
    animGroup.add(stem);

    const collarBot = makeMesh(
        'mito_stem_collar_bot',
        makeRoundedBox(0.18 * S, 0.034 * S, 0.18 * S, 0.014 * S, 2, 2.5),
        matBrass
    );
    collarBot.position.set(0, stemBaseY + 0.014 * S, 0);
    const collarTop = makeMesh(
        'mito_stem_collar_top',
        makeRoundedBox(0.16 * S, 0.042 * S, 0.16 * S, 0.014 * S, 2, 2.5),
        matBrass
    );
    collarTop.position.set(0, stemBaseY + L.stemH - 0.010 * S, 0);
    animGroup.add(collarBot, collarTop);

    const yokeY = stemBaseY + L.stemH;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const armPts = [
            [sx * 0.04 * S, yokeY - 0.01 * S, 0],
            [sx * (L.halfLen * 0.34), yokeY + 0.015 * S, 0.010 * S],
            [sx * (L.halfLen * 0.52), L.mitoCenterY - L.rBody * 0.68, 0.025 * S]
        ];
        const armGeo = makeTaperedTube(armPts, [0.024 * S, 0.020 * S, 0.018 * S], 12, 8, {
            profile: 'strap', widthHint: [0, 0, 1]
        });
        animGroup.add(makeMesh(`mito_cradle_arm_${tag}`, armGeo, matSteel));

        const pad = makeMesh(
            `mito_cradle_pad_${tag}`,
            makeRoundedBox(0.085 * S, 0.034 * S, 0.11 * S, 0.012 * S, 2, 2.4),
            matPlinth
        );
        pad.position.set(sx * (L.halfLen * 0.52), L.mitoCenterY - L.rBody * 0.66, 0.025 * S);
        pad.rotation.set(L.tiltRad, 0, -sx * 0.22);
        animGroup.add(pad);
    }

    // ---- 3. Mitochondrion Cutaway Assembly ----
    const mitoGroup = markNamedPart(makeGroup('mito_organelle_assembly'));
    mitoGroup.position.set(0, L.mitoCenterY, 0);
    mitoGroup.rotation.set(L.tiltRad, 0, 0);
    animGroup.add(mitoGroup);

    const kidneyZ = (xVal) => Math.cos(clamp(xVal / L.halfLen, -1, 1, 0) * Math.PI * 0.5) * L.kidneyCurve;
    const widthAtU = (u) => {
        const t = Math.sin(clamp(u, 0, 1, 0.5) * Math.PI);
        return Math.pow(Math.max(0.01, t), 0.44);
    };

    // Outer Membrane Bean-Shaped Cutaway Hull (convex D-section: flat cutaway top at +Y, rounded organic bottom/back)
    const hullProfile = [];
    const arcSegs = 12;
    for (let i = 0; i <= arcSegs; i++) {
        const ang = (i / arcSegs) * Math.PI;
        const uY = -Math.sin(ang);
        const vZ = Math.cos(ang);
        hullProfile.push([uY, vZ]);
    }
    hullProfile.push([0.16, -0.94]);
    hullProfile.push([0.18, 0]);
    hullProfile.push([0.16, 0.94]);

    const spineSamples = 11;
    const hullPath = [];
    const hullStations = [];
    for (let i = 0; i < spineSamples; i++) {
        const u = i / (spineSamples - 1);
        const xVal = (u * 2 - 1) * L.halfLen;
        hullPath.push([xVal, 0, kidneyZ(xVal)]);
        const radScale = i === 0 || i === spineSamples - 1 ? 0.14 : widthAtU(u);
        hullStations.push({
            t: u,
            profile: hullProfile,
            scaleX: L.rBody * radScale,
            scaleY: L.rBody * 1.06 * radScale
        });
    }
    const outerHull = markNamedPart(makeMesh(
        'mito_outer_membrane_hull',
        makeLoftSurface(hullPath, hullStations, {
            tubularSeg: 24, radialSeg: 18, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        }),
        matOuter
    ));
    mitoGroup.add(outerHull);

    // Sculpted Cutaway Rim Lip (Outer Phospholipid Bilayer Edge)
    const rimPts = [];
    const rimSamples = 32;
    const cutY = L.rBody * 0.17;
    for (let i = 0; i < rimSamples; i++) {
        const a = (i / rimSamples) * Math.PI * 2;
        const nx = Math.cos(a);
        const nz = Math.sin(a);
        const xVal = nx * (L.halfLen * 0.92);
        const u = (nx + 1) * 0.5;
        const zSpan = L.rBody * 0.98 * widthAtU(u);
        rimPts.push([xVal, cutY + 0.008 * S, kidneyZ(xVal) + nz * zSpan]);
    }
    const outerRim = markNamedPart(makeMesh(
        'mito_outer_membrane_rim',
        makeTaperedTube(rimPts, 0.024 * S, 32, 10, { closed: true, profile: 'round' }),
        matOuter
    ));
    mitoGroup.add(outerRim);

    // Inner Membrane Perimeter Wall (inset inside outer rim -> reveals Intermembrane Space!)
    const innerRimPts = [];
    for (let i = 0; i < rimSamples; i++) {
        const a = (i / rimSamples) * Math.PI * 2;
        const nx = Math.cos(a);
        const nz = Math.sin(a);
        const xVal = nx * (L.halfLen * 0.80);
        const u = (nx + 1) * 0.5;
        const zSpan = L.rBody * 0.78 * widthAtU(u);
        innerRimPts.push([xVal, cutY + 0.022 * S, kidneyZ(xVal) + nz * zSpan]);
    }
    const innerPerimeter = markNamedPart(makeMesh(
        'mito_inner_membrane_wall',
        makeTaperedTube(innerRimPts, 0.022 * S, 32, 10, { closed: true, profile: 'round' }),
        matInner
    ));
    mitoGroup.add(innerPerimeter);

    // Mitochondrial Matrix Gel Bed (cleanly stepped in Y inside the inner membrane)
    const lensProfile = [
        [0.0, 1.0], [0.22, 0.72], [0.28, 0.0], [0.22, -0.72],
        [0.0, -1.0], [-0.22, -0.72], [-0.28, 0.0], [-0.22, 0.72]
    ];
    const matPath = [];
    const matStations = [];
    for (let i = 0; i < 9; i++) {
        const u = i / 8;
        const xVal = (u * 2 - 1) * (L.halfLen * 0.78);
        matPath.push([xVal, cutY + 0.016 * S, kidneyZ(xVal)]);
        const radScale = i === 0 || i === 8 ? 0.14 : widthAtU(u);
        matStations.push({
            t: u,
            profile: lensProfile,
            scaleX: 0.036 * S,
            scaleY: L.rBody * 0.76 * radScale
        });
    }
    const matrixBed = markNamedPart(makeMesh(
        'mito_matrix_bed',
        makeLoftSurface(matPath, matStations, {
            tubularSeg: 18, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        }),
        matMatrix
    ));
    mitoGroup.add(matrixBed);

    // Serpentine Cristae Folds & F0-F1 ATP Synthase Stalks (Dynamic Structure Knob: 3..7)
    const stalkGeo = new THREE.CylinderGeometry(0.006 * S, 0.008 * S, 0.026 * S, 6);
    const headGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    for (let i = 0; i < L.cristaeFolds; i++) {
        const frac = (i + 0.5) / L.cristaeFolds;
        const xVal = (frac * 2 - 1) * (L.halfLen * 0.66);
        const u = (xVal / L.halfLen + 1) * 0.5;
        const localHalfZ = L.rBody * 0.76 * widthAtU(u);
        const sideSign = i % 2 === 0 ? 1 : -1;
        const kz = kidneyZ(xVal);
        const zStart = kz + sideSign * (localHalfZ * 0.98);
        const zTip = kz - sideSign * (localHalfZ * (0.28 + (i % 3) * 0.08));
        const xWiggle = (rand() - 0.5) * 0.022 * S;
        const yBaffle = cutY + 0.036 * S;

        const bafflePts = [
            [xVal, yBaffle, zStart],
            [xVal + xWiggle, yBaffle + 0.006 * S, (zStart + zTip) * 0.5],
            [xVal - xWiggle * 0.5, yBaffle + 0.004 * S, zTip]
        ];
        const baffleGeo = makeTaperedTube(bafflePts, [0.020 * S, 0.018 * S, 0.017 * S], 10, 8, {
            profile: 'ribbon', aspect: 1.35, normalHint: [0, 1, 0]
        });
        mitoGroup.add(makeMesh(`mito_crista_fold_${i + 1}`, baffleGeo, matInner));

        // ATP Synthase Complex mounted along crista tip
        const zSynth = zTip + sideSign * 0.016 * S;
        const synthStalk = makeMesh(`mito_atp_synthase_stalk_${i + 1}`, stalkGeo, matBrass);
        synthStalk.position.set(xVal, yBaffle + 0.022 * S, zSynth);
        synthStalk.rotation.z = (rand() - 0.5) * 0.16;
        const synthHead = makeMesh(`mito_atp_synthase_head_${i + 1}`, headGeo, matAtp, false);
        synthHead.position.set(xVal, yBaffle + 0.036 * S, zSynth);
        mitoGroup.add(synthStalk, synthHead);
    }
    stalkGeo.dispose();
    headGeo.dispose();

    // Circular mtDNA Plasmids (2 coiled rings nestled in the matrix)
    const dnaOffsets = [-0.30, 0.32];
    for (let i = 0; i < dnaOffsets.length; i++) {
        const xDna = dnaOffsets[i] * L.halfLen;
        const zDna = kidneyZ(xDna) + (i === 0 ? -0.045 : 0.048) * S;
        const dnaPts = [];
        const rDna = 0.044 * S;
        for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            dnaPts.push([
                xDna + Math.cos(a) * rDna,
                cutY + 0.030 * S + Math.sin(a * 3) * 0.006 * S,
                zDna + Math.sin(a) * rDna * 0.86
            ]);
        }
        const dnaMesh = markNamedPart(makeMesh(
            `mito_mtdna_plasmid_${i + 1}`,
            makeTaperedTube(dnaPts, 0.0075 * S, 18, 6, { closed: true, profile: 'round' }),
            matAtp,
            false
        ));
        mitoGroup.add(dnaMesh);
    }

    // Matrix Ribosomes & Calcium Phosphate Granules
    const rRiboGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const riboCoords = [
        [-0.56, 0.24], [-0.40, -0.36], [-0.14, 0.34], [0.04, -0.32],
        [0.18, 0.30], [0.46, -0.26], [0.58, 0.16], [-0.06, 0.02]
    ];
    for (let i = 0; i < riboCoords.length; i++) {
        const [rxFrac, rzFrac] = riboCoords[i];
        const xRibo = rxFrac * L.halfLen;
        const u = (xRibo / L.halfLen + 1) * 0.5;
        const zRibo = kidneyZ(xRibo) + rzFrac * L.rBody * 0.72 * widthAtU(u);
        const ribo = makeMesh(`mito_ribosome_${i + 1}`, rRiboGeo, matRibo);
        ribo.position.set(xRibo, cutY + 0.026 * S, zRibo);
        const sc = 0.85 + rand() * 0.35;
        ribo.scale.set(sc, sc * 0.9, sc);
        mitoGroup.add(ribo);
    }
    rRiboGeo.dispose();

    // Outer Membrane Transmembrane Porin Protein Channels (Rich Back 3/4 & Underside Detail)
    const porinGeo = new THREE.TorusGeometry(0.028 * S, 0.010 * S, 6, 12);
    const porinSpecs = [
        [-0.52, -0.52, -0.78], [-0.18, -0.36, -0.92], [0.22, -0.44, -0.88],
        [0.54, -0.50, -0.76], [-0.34, -0.86, 0.38], [0.36, -0.84, 0.42]
    ];
    for (let i = 0; i < porinSpecs.length; i++) {
        const [pxFrac, ny, nz] = porinSpecs[i];
        const xP = pxFrac * L.halfLen;
        const u = (xP / L.halfLen + 1) * 0.5;
        const rad = L.rBody * widthAtU(u) * 0.96;
        const porin = makeMesh(`mito_outer_porin_${i + 1}`, porinGeo, matBrass);
        porin.position.set(xP, ny * rad, kidneyZ(xP) + nz * rad);
        porin.lookAt(xP, ny * rad * 2.0, kidneyZ(xP) + nz * rad * 2.0);
        mitoGroup.add(porin);
    }
    porinGeo.dispose();

    // ---- 4. Core ATP Energy Molecule & Orbital Cycle Ring ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.mitoCenterY + L.rBody * 0.88, 0.04 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
    }));
    const atpCore = makeMesh('mito_atp_energy_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0))), matAtp, false);
    atpCore.userData.allowFloat = true;
    corePivot.add(atpCore);

    const phosGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const orb = makeMesh(`mito_atp_phosphate_${i + 1}`, phosGeo, matBrass, false);
        orb.position.set(Math.cos(a) * 0.092 * S, 0, Math.sin(a) * 0.092 * S);
        orb.userData.allowFloat = true;
        corePivot.add(orb);
    }
    phosGeo.dispose();

    if (hasAtpOrbit) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.mitoCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const orbitGeo = new THREE.TorusGeometry(L.rOrbit, 0.014 * S, 8, 32);
        const orbitRing = makeMesh('mito_atp_orbit_ring', orbitGeo, matSteel, false);
        orbitRing.rotation.set(Math.PI * 0.44, 0, 0.22);
        orbitRing.userData.allowFloat = true;
        ringPivot.add(orbitRing);
        orbitGeo.dispose();

        const beadGeo = new THREE.OctahedronGeometry(0.030 * S, 0);
        const beadFacet = bakeConvexEdgeHighlight(makeFaceted(beadGeo));
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const bead = makeMesh(`mito_orbit_atp_node_${i + 1}`, beadFacet, matAtp, false);
            bead.position.set(Math.cos(a) * L.rOrbit, Math.sin(a) * L.rOrbit * 0.22, Math.sin(a) * L.rOrbit * 0.96);
            bead.userData.allowFloat = true;
            ringPivot.add(bead);
        }
        beadFacet.dispose();
    }

    // ---- 5. Standard Sockets & Colliders ----
    addSocket('label_anchor', animGroup, [0, L.mitoCenterY + L.rBody + 0.22 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(plinth, { name: 'col_mito_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(mitoGroup, { name: 'col_mito_organelle', type: 'box', parentNode: animGroup, layer: 'prop' });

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