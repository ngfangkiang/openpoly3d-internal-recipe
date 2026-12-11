// Asset: amoeba_cell_membrane | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Amoeba Proteus plasma membrane & organelle cutaway showcase model (clinical_lab_pro / vinyl_chibi)
// Hierarchy: anim_root -> core_pivot (nucleus) + ring_1_pivot (ion reticle) + pedestal & specimen assembly

export const meta = {
    id: 'amoeba_cell_membrane',
    name: 'Amoeba Cell Membrane Model',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'educational_model', 'biology_specimen'],
    sceneTags: ['science', 'biology', 'amoeba', 'cell', 'membrane', 'microbiology', 'education', 'lab', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'biolab_teal', options: ['biolab_teal', 'stain_violet', 'amber_slide'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pseudopodReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasCalloutPins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Biolab Teal Specimen',
            values: { colorway: 'biolab_teal', accentColor: '', pseudopodReach: 1.0, hasPedestal: true, hasCalloutPins: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Slide Specimen',
            values: { colorway: 'amber_slide', accentColor: '', pseudopodReach: 0.75, hasPedestal: false, hasCalloutPins: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Extended Violet Amoeba',
            values: { colorway: 'stain_violet', accentColor: '', pseudopodReach: 1.30, hasPedestal: true, hasCalloutPins: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Fluorescence Microscopy',
            values: { colorway: 'biolab_teal', accentColor: '#00E5FF', pseudopodReach: 1.05, hasPedestal: true, hasCalloutPins: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Violet Exhibit',
            values: { colorway: 'stain_violet', accentColor: '#FF3B6B', pseudopodReach: 1.15, hasPedestal: true, hasCalloutPins: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mitochondria_cutaway_model', 'dna_double_helix_stand', 'plant_cell_chloroplast', 'lab_compound_microscope'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeImplicitBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['biolab_teal', 'stain_violet', 'amber_slide'], 'biolab_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pseudopodReach = clamp(options.pseudopodReach, 0.75, 1.30, 1.0);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasCalloutPins = options.hasCalloutPins !== undefined ? Boolean(options.hasCalloutPins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, pseudopodReach, hasPedestal, hasCalloutPins, nightMode, scale: S });

    const PALETTES = {
        biolab_teal: {
            endoplasm: '#4FA8A0',
            membrane: '#8FD3F4',
            organelle: '#2F6FD6',
            lipidHead: '#D4A24C',
            mito: '#E07A5F',
            plinth: '#262C36',
            steel: '#B8C4D0',
            glow: '#00E5FF'
        },
        stain_violet: {
            endoplasm: '#8B6BB8',
            membrane: '#C9B6F2',
            organelle: '#5A3D8A',
            lipidHead: '#E2A856',
            mito: '#D95D78',
            plinth: '#252330',
            steel: '#C4CCD6',
            glow: '#FF3B6B'
        },
        amber_slide: {
            endoplasm: '#C49A52',
            membrane: '#F2DC9B',
            organelle: '#7A4B2A',
            lipidHead: '#3B8C5A',
            mito: '#C95B42',
            plinth: '#2B2622',
            steel: '#C2B8AA',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.biolab_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.16 * S : 0;
    const stemH = hasPedestal ? 0.20 * S : 0;
    const cellCenterY = hasPedestal ? plinthH + stemH + 0.24 * S : 0.28 * S;

    const L = strictLayout({
        S,
        reach: pseudopodReach,
        hasPedestal,
        hasCalloutPins,
        plinthW: 0.78 * S,
        plinthH,
        plinthD: 0.62 * S,
        stemH,
        cellY: cellCenterY,
        cellRx: 0.36 * S,
        cellRy: 0.19 * S,
        cellRz: 0.32 * S,
        rNucleus: 0.115 * S,
        rVacuole: 0.068 * S
    });

    const matEndoplasm = makeMat('mat_amoeba_endoplasm', 'organic_skin', {
        color: pal.endoplasm, roughness: 0.46, metalness: 0.03, hdrClearcoat: 0.35
    });
    const matMembrane = makeMat('mat_amoeba_membrane', 'glass_clear', {
        color: pal.membrane, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide,
        transparentLayer: 'outer', renderOrder: 6
    });
    const matOrganelle = makeMat('mat_amoeba_organelle', 'primary_surface', {
        color: pal.organelle, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.45
    });
    const matLipidHead = makeMat('mat_amoeba_lipid_head', 'cloth_accent', {
        color: pal.lipidHead, roughness: 0.30, metalness: 0.18
    });
    const matMito = makeMat('mat_amoeba_mito', 'organic_skin', {
        color: pal.mito, roughness: 0.42, metalness: 0.04
    });
    const matPlinth = makeMat('mat_amoeba_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_amoeba_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_amoeba_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.biolab_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_amoeba_endoplasm) matByName.mat_amoeba_endoplasm.color.set(p.endoplasm);
        if (matByName.mat_amoeba_membrane) matByName.mat_amoeba_membrane.color.set(p.membrane);
        if (matByName.mat_amoeba_organelle) matByName.mat_amoeba_organelle.color.set(p.organelle);
        if (matByName.mat_amoeba_lipid_head) matByName.mat_amoeba_lipid_head.color.set(p.lipidHead);
        if (matByName.mat_amoeba_mito) matByName.mat_amoeba_mito.color.set(p.mito);
        if (matByName.mat_amoeba_plinth) matByName.mat_amoeba_plinth.color.set(p.plinth);
        if (matByName.mat_amoeba_steel) matByName.mat_amoeba_steel.color.set(p.steel);
        if (matByName.mat_amoeba_core) {
            matByName.mat_amoeba_core.color.set(g);
            setDayEmissive(matByName.mat_amoeba_core, g, 0.30);
            setNightEmissive(matByName.mat_amoeba_core, g, 1.45);
        }
    });

    // ---- 1. Pedestal, Spec Plaque & Specimen Cradle (Optional via hasPedestal) ----
    if (L.hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'amoeba_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`amoeba_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const stageGeo = makeLatheProfile([
            [0, 0],
            [0.24 * S, 0],
            [0.24 * S, 0.022 * S],
            [0.19 * S, 0.032 * S],
            [0, 0.032 * S]
        ], 24);
        const stageRing = makeMesh('amoeba_plinth_stage', stageGeo, matSteel);
        stageRing.position.set(0, L.plinthH - 0.006 * S, 0);
        animGroup.add(stageRing);

        const plaqueHousing = markNamedPart(makeMesh(
            'amoeba_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.105 * S, 0.044 * S, 0.012 * S, 2, 2.55),
            matSteel
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_amoeba_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F151D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 38px sans-serif';
            ctx2d.fillText('AMOEBA PROTEUS', 28, 66, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText('PLASMA MEMBRANE · 7.5 nm', 28, 114, w - 56);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('amoeba_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.078 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearCalPort = makeMesh(
            'amoeba_plinth_rear_port',
            makeRecessedPanel(0.30 * S, 0.08 * S, 0.032 * S, 0.018 * S, 0.016 * S, 0.005 * S),
            matSteel
        );
        rearCalPort.rotation.y = Math.PI;
        rearCalPort.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.008 * S);
        animGroup.add(rearCalPort);

        const stemGeo = makeLatheProfile([
            [0, 0],
            [0.075 * S, 0],
            [0.052 * S, 0.04 * S],
            [0.036 * S, L.stemH * 0.55],
            [0.068 * S, L.stemH + 0.04 * S],
            [0.105 * S, L.stemH + 0.09 * S],
            [0, L.stemH + 0.09 * S]
        ], 18);
        const stem = markNamedPart(makeMesh('amoeba_cradle_stem', stemGeo, matSteel));
        stem.position.set(0, L.plinthH + 0.012 * S, 0);
        animGroup.add(stem);
    }

    // ---- 2. Primary Organic Amoeba Endoplasm & Translucent Plasma Membrane ----
    const kR = L.reach;
    const endoplasmPrimitives = [
        { pos: [0, 0, 0], rx: 0.25 * S, ry: 0.145 * S, rz: 0.23 * S },
        // Front-left reaching pseudopod (+X, +Z)
        { a: [0.12 * S, -0.01 * S, 0.10 * S], b: [0.36 * S * kR, 0.02 * S, 0.26 * S * kR], r: [0.105 * S, 0.068 * S] },
        // Front-right curved lobopod (-X, +Z)
        { a: [-0.10 * S, 0.01 * S, 0.11 * S], b: [-0.28 * S * kR, -0.02 * S, 0.30 * S * kR], r: [0.095 * S, 0.060 * S] },
        // Mid-left lateral pseudopod (+X, -Z)
        { a: [0.14 * S, 0.0, -0.05 * S], b: [0.38 * S * kR, 0.03 * S, -0.14 * S * kR], r: [0.092 * S, 0.056 * S] },
        // Rear-right trailing pseudopod (-X, -Z)
        { a: [-0.12 * S, 0.01 * S, -0.10 * S], b: [-0.33 * S * kR, -0.01 * S, -0.25 * S * kR], r: [0.098 * S, 0.062 * S] },
        // Posterior uroid lobe (0, -Z)
        { a: [0.02 * S, -0.01 * S, -0.14 * S], b: [0.06 * S, 0.01 * S, -0.32 * S * kR], r: [0.088 * S, 0.054 * S] }
    ];

    const endoplasmGeo = makeImplicitBlob(endoplasmPrimitives, {
        resolution: 22, blend: 0.085 * S, noiseAmp: 0.010 * S, noiseFreq: 4.5, creaseAO: 0.22, seed: 42
    });
    const endoplasm = markNamedPart(makeMesh('amoeba_endoplasm', endoplasmGeo, matEndoplasm));
    endoplasm.position.set(0, L.cellY, 0);
    animGroup.add(endoplasm);

    const membranePrimitives = endoplasmPrimitives.map((pr) => {
        if (pr.pos) {
            return { pos: pr.pos, rx: pr.rx * 1.13, ry: pr.ry * 1.15, rz: pr.rz * 1.13 };
        }
        return { a: pr.a, b: pr.b, r: [pr.r[0] * 1.13, pr.r[1] * 1.15] };
    });
    const membraneGeo = makeImplicitBlob(membranePrimitives, {
        resolution: 20, blend: 0.095 * S, noiseAmp: 0.008 * S, noiseFreq: 4.0, creaseAO: 0.08, seed: 42
    });
    const membraneShell = markNamedPart(makeMesh('amoeba_membrane_shell', membraneGeo, matMembrane, false));
    membraneShell.position.set(0, L.cellY, 0);
    animGroup.add(membraneShell);

    // ---- 3. Phospholipid Bilayer Cutaway Arc & Transmembrane Protein Channels ----
    const bilayerPts = [];
    const bilayerCount = 8;
    for (let i = 0; i <= bilayerCount; i++) {
        const t = i / bilayerCount;
        const ang = -0.35 + t * 1.65;
        const rx = (0.29 + 0.04 * Math.sin(t * Math.PI)) * S;
        const rz = (0.26 + 0.03 * Math.cos(t * Math.PI)) * S;
        bilayerPts.push([
            Math.sin(ang) * rx,
            L.cellY + 0.055 * S + Math.sin(t * Math.PI) * 0.025 * S,
            Math.cos(ang) * rz
        ]);
    }
    const bilayerRim = markNamedPart(makeMesh(
        'amoeba_bilayer_rim',
        makeTaperedTube(bilayerPts, 0.020 * S, 20, 8, { profile: 'ribbon', aspect: 1.5, normalHint: [0, 1, 0] }),
        matOrganelle
    ));
    animGroup.add(bilayerRim);

    const headGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    for (let i = 0; i < bilayerCount; i++) {
        const p = bilayerPts[i];
        const dx = p[0];
        const dz = p[2];
        const len = Math.hypot(dx, dz) || 1;
        const nx = dx / len;
        const nz = dz / len;
        const pOuter = [p[0] + nx * 0.024 * S, p[1] + 0.012 * S, p[2] + nz * 0.024 * S];
        const pInner = [p[0] - nx * 0.024 * S, p[1] + 0.012 * S, p[2] - nz * 0.024 * S];

        const hOut = makeMesh(`amoeba_phospholipid_outer_${i}`, headGeo, matLipidHead);
        hOut.position.set(pOuter[0], pOuter[1], pOuter[2]);
        const hIn = makeMesh(`amoeba_phospholipid_inner_${i}`, headGeo, matLipidHead);
        hIn.position.set(pInner[0], pInner[1], pInner[2]);
        animGroup.add(hOut, hIn);

        makeStrutBetween(`amoeba_lipid_tail_${i}`, pInner, pOuter, 0.005 * S, matSteel, {
            embed: 0.008 * S, radialSeg: 6, parent: animGroup
        });
    }
    headGeo.dispose();

    const channelGeo = makeLatheProfile([
        [0, -0.048 * S],
        [0.032 * S, -0.048 * S],
        [0.036 * S, -0.024 * S],
        [0.024 * S, 0],
        [0.036 * S, 0.024 * S],
        [0.032 * S, 0.048 * S],
        [0, 0.048 * S]
    ], 14);
    const channelSpecs = [
        { name: 'amoeba_channel_protein_front', pos: [-0.20 * S, L.cellY + 0.065 * S, 0.19 * S], rot: [0.45, -0.55, 0.35] },
        { name: 'amoeba_channel_protein_rear', pos: [0.22 * S, L.cellY + 0.055 * S, -0.17 * S], rot: [-0.40, 0.65, -0.30] }
    ];
    for (const ch of channelSpecs) {
        const mesh = markNamedPart(makeMesh(ch.name, channelGeo, matMito));
        mesh.position.set(ch.pos[0], ch.pos[1], ch.pos[2]);
        mesh.rotation.set(ch.rot[0], ch.rot[1], ch.rot[2]);
        animGroup.add(mesh);
    }
    channelGeo.dispose();

    // ---- 4. Core Organelles: Nucleus (core_pivot), Contractile Vacuole, Food Vacuoles & Mitochondria ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-0.02 * S, L.cellY + 0.095 * S, 0.01 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.65 }
    }));

    const nucleusShell = markNamedPart(makeMesh(
        'amoeba_nucleus_shell',
        makeSmoothBlob(L.rNucleus, { wSeg: 16, hSeg: 12, amp: 0.08, freq: 2.2, scaleX: 1.08, scaleY: 0.86, scaleZ: 1.0, seed: 7 }),
        matOrganelle
    ));
    corePivot.add(nucleusShell);

    const nucleolusCore = markNamedPart(makeMesh(
        'amoeba_nucleolus_core',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rNucleus * 0.48, 0))),
        matGlow,
        false
    ));
    nucleolusCore.position.set(0.018 * S, 0.068 * S, 0.022 * S);
    corePivot.add(nucleolusCore);

    const poreGeo = new THREE.TorusGeometry(0.018 * S, 0.006 * S, 6, 10);
    const poreAngles = [0.4, 1.9, 3.5, 5.1];
    for (const [idx, ang] of poreAngles.entries()) {
        const pore = makeMesh(`amoeba_nuclear_pore_${idx}`, poreGeo, matLipidHead);
        const rPore = L.rNucleus * 0.94;
        pore.position.set(Math.cos(ang) * rPore, 0.025 * S, Math.sin(ang) * rPore);
        pore.lookAt(Math.cos(ang) * 2, 0.35, Math.sin(ang) * 2);
        corePivot.add(pore);
    }
    poreGeo.dispose();

    // Contractile Vacuole + 5 Star Collecting Canals (Upper-Left)
    const vacPos = [0.16 * S, L.cellY + 0.088 * S, 0.07 * S];
    const contractileVacuole = markNamedPart(makeMesh(
        'amoeba_contractile_vacuole',
        makeSmoothBlob(L.rVacuole, { wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.0, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: 13 }),
        matGlow,
        false
    ));
    contractileVacuole.position.set(vacPos[0], vacPos[1], vacPos[2]);
    animGroup.add(contractileVacuole);

    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.25;
        const cLen = 0.095 * S;
        const canalPts = [
            [vacPos[0], vacPos[1] - 0.008 * S, vacPos[2]],
            [vacPos[0] + Math.cos(ang) * cLen * 0.55, vacPos[1] - 0.012 * S, vacPos[2] + Math.sin(ang) * cLen * 0.55],
            [vacPos[0] + Math.cos(ang) * cLen, vacPos[1] - 0.025 * S, vacPos[2] + Math.sin(ang) * cLen]
        ];
        const canal = makeMesh(
            `amoeba_vacuole_canal_${i}`,
            makeTaperedTube(canalPts, [0.016 * S, 0.011 * S, 0.004 * S], 8, 6),
            matLipidHead
        );
        animGroup.add(canal);
    }

    // Food Vacuoles (3x asymmetric with engulfed nutrient crystals)
    const foodSpecs = [
        { pos: [-0.17 * S, L.cellY + 0.075 * S, -0.11 * S], r: 0.052 * S },
        { pos: [0.08 * S, L.cellY + 0.070 * S, -0.17 * S], r: 0.044 * S },
        { pos: [-0.14 * S, L.cellY + 0.068 * S, 0.14 * S], r: 0.040 * S }
    ];
    for (const [idx, fv] of foodSpecs.entries()) {
        const vesicle = makeMesh(
            `amoeba_food_vacuole_${idx}`,
            makeSmoothBlob(fv.r, { wSeg: 12, hSeg: 8, amp: 0.05, freq: 2.5, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: 20 + idx }),
            matMembrane,
            false
        );
        vesicle.position.set(fv.pos[0], fv.pos[1], fv.pos[2]);
        const granule = makeMesh(
            `amoeba_food_granule_${idx}`,
            bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(fv.r * 0.52, 0))),
            matMito
        );
        granule.position.set(fv.pos[0], fv.pos[1], fv.pos[2]);
        granule.rotation.set(rand() * 1.4, rand() * 1.4, rand() * 1.4);
        animGroup.add(vesicle, granule);
    }

    // Mitochondria & Endoplasmic Reticulum Cisternae
    const mitoSpecs = [
        { pos: [0.21 * S, L.cellY + 0.068 * S, -0.06 * S], rot: [0.15, 0.72, -0.18] },
        { pos: [-0.04 * S, L.cellY + 0.065 * S, -0.21 * S], rot: [-0.12, -0.45, 0.20] }
    ];
    for (const [idx, m] of mitoSpecs.entries()) {
        const mito = makeMesh(
            `amoeba_mitochondria_${idx}`,
            makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, scaleX: 1.75, scaleY: 0.78, scaleZ: 0.88, seed: 30 + idx }),
            matMito
        );
        mito.position.set(m.pos[0], m.pos[1], m.pos[2]);
        mito.rotation.set(m.rot[0], m.rot[1], m.rot[2]);
        animGroup.add(mito);
    }

    const erArcs = [
        [
            [-0.14 * S, L.cellY + 0.072 * S, 0.04 * S],
            [-0.12 * S, L.cellY + 0.082 * S, -0.05 * S],
            [-0.04 * S, L.cellY + 0.076 * S, -0.11 * S]
        ],
        [
            [0.06 * S, L.cellY + 0.074 * S, 0.14 * S],
            [-0.02 * S, L.cellY + 0.084 * S, 0.16 * S],
            [-0.10 * S, L.cellY + 0.072 * S, 0.12 * S]
        ]
    ];
    for (const [idx, pts] of erArcs.entries()) {
        const er = makeMesh(
            `amoeba_er_cisterna_${idx}`,
            makeTaperedTube(pts, [0.011 * S, 0.015 * S, 0.011 * S], 12, 6, { profile: 'ribbon', aspect: 1.4, normalHint: [0, 1, 0] }),
            matLipidHead
        );
        animGroup.add(er);
    }

    // Posterior Uroid Micro-Vesicles (Back 3/4 Polish)
    const uroidGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
    const uroidOffsets = [
        [0.04 * S, L.cellY + 0.045 * S, -0.29 * S * kR],
        [0.10 * S, L.cellY + 0.032 * S, -0.26 * S * kR],
        [-0.03 * S, L.cellY + 0.038 * S, -0.27 * S * kR]
    ];
    for (const [idx, upos] of uroidOffsets.entries()) {
        const uv = makeMesh(`amoeba_uroid_vesicle_${idx}`, uroidGeo, matOrganelle);
        uv.position.set(upos[0], upos[1], upos[2]);
        animGroup.add(uv);
    }
    uroidGeo.dispose();

    // ---- 5. Scientific Callout Pins & Orbiting Ion Reticle (Optional via hasCalloutPins) ----
    if (L.hasCalloutPins) {
        const pinSpecs = [
            { name: 'nucleus', base: [-0.02 * S, L.cellY + 0.14 * S, 0.01 * S], tip: [-0.09 * S, L.cellY + 0.34 * S, -0.04 * S], mat: matGlow },
            { name: 'vacuole', base: [0.16 * S, L.cellY + 0.12 * S, 0.07 * S], tip: [0.28 * S, L.cellY + 0.30 * S, 0.14 * S], mat: matLipidHead },
            { name: 'membrane', base: [0.27 * S, L.cellY + 0.07 * S, 0.18 * S], tip: [0.36 * S, L.cellY + 0.24 * S, 0.25 * S], mat: matMito }
        ];
        const pinHeadGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
        for (const pin of pinSpecs) {
            makeStrutBetween(`amoeba_callout_stem_${pin.name}`, pin.base, pin.tip, 0.0055 * S, matSteel, {
                embed: 0.014 * S, radialSeg: 6, parent: animGroup
            });
            const head = makeMesh(`amoeba_callout_head_${pin.name}`, pinHeadGeo, pin.mat);
            head.position.set(pin.tip[0], pin.tip[1], pin.tip[2]);
            animGroup.add(head);
        }
        pinHeadGeo.dispose();

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.cellY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const rOrbit = (0.48 + 0.06 * (kR - 1.0)) * S;
        const ringGeo = new THREE.TorusGeometry(rOrbit, 0.0085 * S, 8, 36);
        const orbitRing = makeMesh('amoeba_ion_reticle', ringGeo, matSteel);
        orbitRing.rotation.set(Math.PI * 0.5 + 0.14, 0, -0.10);
        ringPivot.add(orbitRing);
        ringGeo.dispose();

        const ionGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2;
            const ion = makeMesh(`amoeba_orbit_ion_${i}`, ionGeo, i % 2 === 0 ? matGlow : matLipidHead, false);
            ion.position.set(Math.cos(ang) * rOrbit, 0, Math.sin(ang) * rOrbit);
            orbitRing.add(ion);
        }
        ionGeo.dispose();
    }

    // ---- 6. Sockets, Colliders & Finalize ----
    addSocket('label_anchor', animGroup, [0, L.cellY + 0.42 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_amoeba_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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