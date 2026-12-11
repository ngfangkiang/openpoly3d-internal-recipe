// Asset: neuron_synapse | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Clinical scientific Web3D diorama of a presynaptic-to-postsynaptic neuron synapse on a telemetry plinth.
// Features cutaway vesicle bay, optional myelin sheath, cleft neurotransmitters, postsynaptic receptors & idle motion.

export const meta = {
    id: 'neuron_synapse',
    name: 'Neuron Synapse Diorama',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'educational_diorama'],
    sceneTags: ['science', 'biology', 'neuron', 'synapse', 'medical', 'clinical', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_cyan', options: ['clinical_cyan', 'biolum_violet', 'warm_amber_lab'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cleftGap: { type: 'number', group: 'proportion', default: 0.20, min: 0.14, max: 0.28, step: 0.02 },
        vesicleCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 10, step: 2 },
        hasMyelinSheath: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Cyan Synapse', values: { colorway: 'clinical_cyan', accentColor: '', cleftGap: 0.20, vesicleCount: 6, hasMyelinSheath: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Unmyelinated', values: { colorway: 'clinical_cyan', accentColor: '', cleftGap: 0.14, vesicleCount: 4, hasMyelinSheath: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Bioluminescent', values: { colorway: 'biolum_violet', accentColor: '', cleftGap: 0.28, vesicleCount: 10, hasMyelinSheath: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Action Potential', values: { colorway: 'biolum_violet', accentColor: '#00E5FF', cleftGap: 0.22, vesicleCount: 8, hasMyelinSheath: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Warm Amber Specimen', values: { colorway: 'warm_amber_lab', accentColor: '#FF9E2C', cleftGap: 0.24, vesicleCount: 6, hasMyelinSheath: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dna_double_helix_stand', 'eukaryotic_cell_cutaway', 'mitochondria_lab_model', 'brain_cortex_showcase'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeRecessedPanel,
        makeLoftSurface, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_cyan', 'biolum_violet', 'warm_amber_lab'], 'clinical_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cleftGap = clamp(options.cleftGap, 0.14, 0.28, 0.20);
    const vesicleCount = clampInt(options.vesicleCount, 4, 10, 6);
    const hasMyelinSheath = options.hasMyelinSheath !== undefined ? Boolean(options.hasMyelinSheath) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cleftGap, vesicleCount, hasMyelinSheath, nightMode, scale: S });

    const PALETTES = {
        clinical_cyan: {
            membranePre: '#2F6FD6',
            membranePost: '#3B8C5A',
            myelin: '#EEF5FB',
            mito: '#C93B4B',
            plinth: '#262C36',
            steel: '#B8C4D0',
            brass: '#D4A24C',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        },
        biolum_violet: {
            membranePre: '#4D5BCE',
            membranePost: '#2B8E9E',
            myelin: '#E6EAF8',
            mito: '#D84B7A',
            plinth: '#212331',
            steel: '#B4C0D2',
            brass: '#D4A24C',
            glass: '#A7D8FF',
            glow: '#FF3B6B'
        },
        warm_amber_lab: {
            membranePre: '#C86D44',
            membranePost: '#4A7C6F',
            myelin: '#FFF6E5',
            mito: '#A8384B',
            plinth: '#2B2623',
            steel: '#C4C9CE',
            brass: '#D4A24C',
            glass: '#D9EEF7',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 1.04 * S,
        plinthH: 0.14 * S,
        plinthD: 0.54 * S,
        deckH: 0.036 * S,
        synapseY: 0.62 * S,
        cleftHalf: cleftGap * 0.5 * S,
        rBouton: 0.175 * S,
        rPostHead: 0.185 * S,
        rAxon: 0.068 * S,
        rVesicle: 0.024 * S,
        rRing: 0.255 * S,
        vesicleCount,
        hasMyelinSheath
    });

    const matPlinth = makeMat('mat_synapse_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_synapse_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_synapse_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matPre = makeMat('mat_synapse_pre', 'primary_surface', {
        color: pal.membranePre, roughness: 0.44, metalness: 0.06, hdrClearcoat: 0.55
    });
    const matPost = makeMat('mat_synapse_post', 'primary_surface', {
        color: pal.membranePost, roughness: 0.46, metalness: 0.05, hdrClearcoat: 0.50
    });
    const matMyelin = makeMat('mat_synapse_myelin', 'organic_skin', {
        color: pal.myelin, roughness: 0.50, metalness: 0.04, hdrClearcoat: 0.35
    });
    const matMito = makeMat('mat_synapse_mito', 'cloth_accent', {
        color: pal.mito, roughness: 0.42, metalness: 0.04
    });
    const matGlass = makeMat('mat_synapse_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.30, depthWrite: false, transparentLayer: 'outer'
    });
    const matGlow = makeMat('mat_synapse_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_synapse_plinth) matByName.mat_synapse_plinth.color.set(p.plinth);
        if (matByName.mat_synapse_steel) matByName.mat_synapse_steel.color.set(p.steel);
        if (matByName.mat_synapse_pre) matByName.mat_synapse_pre.color.set(p.membranePre);
        if (matByName.mat_synapse_post) matByName.mat_synapse_post.color.set(p.membranePost);
        if (matByName.mat_synapse_myelin) matByName.mat_synapse_myelin.color.set(p.myelin);
        if (matByName.mat_synapse_mito) matByName.mat_synapse_mito.color.set(p.mito);
        if (matByName.mat_synapse_glass) matByName.mat_synapse_glass.color.set(p.glass);
        if (matByName.mat_synapse_glow) {
            matByName.mat_synapse_glow.color.set(g);
            setDayEmissive(matByName.mat_synapse_glow, g, 0.40);
            setNightEmissive(matByName.mat_synapse_glow, g, 1.55);
        }
    });

    // 1. Clinical Display Plinth & Front Telemetry Plaque
    const plinth = markNamedPart(makeMesh(
        'synapse_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5 + 0.018 * S, 0);
    animGroup.add(plinth);

    const upperDeck = makeMesh(
        'synapse_plinth_deck',
        makeRoundedBox(L.plinthW - 0.08 * S, L.deckH, L.plinthD - 0.08 * S, 0.014 * S, 2, roleProfile.smoothness),
        matSteel
    );
    upperDeck.position.set(0, L.plinthH + 0.018 * S + L.deckH * 0.45, 0);
    animGroup.add(upperDeck);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`synapse_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
            foot.position.set(sx * (L.plinthW * 0.41), 0.013 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
        'synapse_plaque_bezel',
        makeRoundedBox(0.42 * S, 0.096 * S, 0.038 * S, 0.010 * S, 2, roleProfile.smoothness),
        matSteel
    ));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_synapse_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EAF4FF';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('NEURON SYNAPSE // 20nm CLEFT', 26, 52, w - 52);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(28, 114);
        ctx2d.lineTo(118, 114);
        ctx2d.lineTo(142, 74);
        ctx2d.lineTo(166, 134);
        ctx2d.lineTo(192, 114);
        ctx2d.lineTo(310, 114);
        ctx2d.stroke();
        ctx2d.fillStyle = '#9DB7D4';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('+40mV', 332, 120, 150);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('synapse_plaque_face', plaqueBezel, matPlaque, [0.37 * S, 0.072 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearBay = makeMesh(
        'synapse_rear_telemetry_bay',
        makeRecessedPanel(0.44 * S, 0.088 * S, 0.036 * S, 0.018 * S, 0.022 * S, 0.005 * S),
        matSteel
    );
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.plinthH * 0.52 + 0.018 * S, -L.plinthD * 0.5 + 0.008 * S);
    animGroup.add(rearBay);

    const deckTopY = L.plinthH + 0.018 * S + L.deckH * 0.90;

    // 2. Presynaptic Axon Terminal (Left, -X -> Cleft)
    const preTipX = -L.cleftHalf;
    const preBulbX = preTipX - L.rBouton * 0.92;
    const prePath = [
        [-0.50 * S, L.synapseY + 0.28 * S, -0.04 * S],
        [-0.41 * S, L.synapseY + 0.14 * S, -0.02 * S],
        [preBulbX - 0.11 * S, L.synapseY + 0.03 * S, 0],
        [preBulbX, L.synapseY, 0],
        [preTipX, L.synapseY, 0]
    ];
    const preStations = [
        { t: 0.0, profile: 'circle', scale: L.rAxon * 0.92 },
        { t: 0.36, profile: 'circle', scale: L.rAxon * 1.04 },
        { t: 0.62, profile: 'circle', scale: L.rAxon * 1.38 },
        { t: 0.84, profile: 'circle', scale: L.rBouton * 1.02 },
        { t: 1.0, profile: 'circle', scale: L.rBouton * 0.68 }
    ];
    const preTerminal = markNamedPart(makeMesh(
        'presynaptic_axon_terminal',
        makeLoftSurface(prePath, preStations, { tubularSeg: 24, radialSeg: 18, smoothCapNormals: true }),
        matPre
    ));
    animGroup.add(preTerminal);

    const preCutawayDome = makeMesh(
        'presynaptic_cutaway_dome',
        new THREE.SphereGeometry(L.rBouton * 0.84, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58),
        matGlass,
        false
    );
    preCutawayDome.rotation.x = Math.PI * 0.5;
    preCutawayDome.position.set(preBulbX + 0.02 * S, L.synapseY, L.rBouton * 0.28);
    animGroup.add(preCutawayDome);

    const preCutawayRim = makeMesh(
        'presynaptic_cutaway_rim',
        new THREE.TorusGeometry(L.rBouton * 0.72, 0.014 * S, 8, 20),
        matBrass
    );
    preCutawayRim.position.set(preBulbX + 0.02 * S, L.synapseY, L.rBouton * 0.58);
    animGroup.add(preCutawayRim);

    const mitoBody = markNamedPart(makeMesh(
        'presynaptic_mitochondrion',
        makeSmoothBlob(0.056 * S, { wSeg: 12, hSeg: 10, amp: 0.14, freq: 2.2, scaleX: 1.45, scaleY: 0.72, scaleZ: 0.78, seed: 17 }),
        matMito
    ));
    mitoBody.position.set(preBulbX - 0.015 * S, L.synapseY + 0.048 * S, L.rBouton * 0.62);
    mitoBody.rotation.z = -0.32;
    animGroup.add(mitoBody);

    // Internal synaptic vesicles docked inside the presynaptic cutaway bay
    const vesicleGeo = new THREE.SphereGeometry(L.rVesicle, 10, 8);
    const innerVesicleOffsets = [
        [0.05 * S, -0.03 * S, L.rBouton * 0.66],
        [-0.02 * S, -0.055 * S, L.rBouton * 0.64],
        [0.065 * S, 0.038 * S, L.rBouton * 0.62],
        [0.01 * S, 0.0, L.rBouton * 0.70]
    ];
    for (let i = 0; i < innerVesicleOffsets.length; i++) {
        const [ox, oy, oz] = innerVesicleOffsets[i];
        const vMesh = makeMesh(`presynaptic_vesicle_${i + 1}`, vesicleGeo, matGlow, false);
        vMesh.position.set(preBulbX + ox, L.synapseY + oy, oz);
        animGroup.add(vMesh);
    }

    // Voltage-gated Ca2+ ion channel plugs (top, bottom, rear for 360° polish)
    const caPlugGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.026 * S, 0.014 * S], [0.018 * S, 0.022 * S],
        [0.022 * S, 0.048 * S], [0.014 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);
    const caMounts = [
        { name: 'ca_channel_top', pos: [preBulbX + 0.02 * S, L.synapseY + L.rBouton * 0.82, 0], rot: [0, 0, -0.22] },
        { name: 'ca_channel_bot', pos: [preBulbX + 0.02 * S, L.synapseY - L.rBouton * 0.82, 0], rot: [0, 0, Math.PI + 0.22] },
        { name: 'ca_channel_rear', pos: [preBulbX, L.synapseY + 0.02 * S, -L.rBouton * 0.82], rot: [-Math.PI * 0.5, 0, 0] }
    ];
    for (const cm of caMounts) {
        const plug = makeMesh(cm.name, caPlugGeo, matBrass);
        plug.position.set(cm.pos[0], cm.pos[1], cm.pos[2]);
        plug.rotation.set(cm.rot[0], cm.rot[1], cm.rot[2]);
        animGroup.add(plug);
    }
    caPlugGeo.dispose();

    // Optional Myelin Sheath Segments & Node of Ranvier
    if (L.hasMyelinSheath) {
        const myelinCuffGeo = makeLatheProfile([
            [0, -0.055 * S], [L.rAxon * 1.48, -0.055 * S], [L.rAxon * 1.62, -0.036 * S],
            [L.rAxon * 1.65, 0], [L.rAxon * 1.62, 0.036 * S], [L.rAxon * 1.48, 0.055 * S], [0, 0.055 * S]
        ], 16);
        const sheath1 = markNamedPart(makeMesh('myelin_sheath_upper', myelinCuffGeo, matMyelin));
        sheath1.position.set(-0.465 * S, L.synapseY + 0.225 * S, -0.032 * S);
        sheath1.rotation.z = 0.62;
        const sheath2 = markNamedPart(makeMesh('myelin_sheath_lower', myelinCuffGeo, matMyelin));
        sheath2.position.set(-0.375 * S, L.synapseY + 0.105 * S, -0.015 * S);
        sheath2.rotation.z = 0.78;
        const nodeRing = makeMesh('node_of_ranvier_pulse', new THREE.TorusGeometry(L.rAxon * 1.24, 0.011 * S, 8, 18), matGlow, false);
        nodeRing.position.set(-0.420 * S, L.synapseY + 0.165 * S, -0.023 * S);
        nodeRing.rotation.set(0, Math.PI * 0.5, 0.70);
        animGroup.add(sheath1, sheath2, nodeRing);
        myelinCuffGeo.dispose();
    }

    // 3. Postsynaptic Dendritic Spine & Receptor Array (Right, Cleft -> +X)
    const postTipX = L.cleftHalf;
    const postHeadX = postTipX + L.rPostHead * 0.88;
    const postPath = [
        [postTipX, L.synapseY, 0],
        [postHeadX, L.synapseY, 0],
        [postHeadX + 0.14 * S, L.synapseY - 0.04 * S, 0.01 * S],
        [0.46 * S, L.synapseY - 0.12 * S, -0.02 * S],
        [0.54 * S, L.synapseY + 0.08 * S, -0.05 * S]
    ];
    const postStations = [
        { t: 0.0, profile: 'circle', scale: L.rPostHead * 0.72 },
        { t: 0.24, profile: 'circle', scale: L.rPostHead * 1.04 },
        { t: 0.52, profile: 'circle', scale: L.rAxon * 1.32 },
        { t: 0.78, profile: 'circle', scale: L.rAxon * 1.05 },
        { t: 1.0, profile: 'circle', scale: L.rAxon * 0.76 }
    ];
    const postSpine = markNamedPart(makeMesh(
        'postsynaptic_dendritic_spine',
        makeLoftSurface(postPath, postStations, { tubularSeg: 24, radialSeg: 18, smoothCapNormals: true }),
        matPost
    ));
    animGroup.add(postSpine);

    // Asymmetric secondary dendrite branches (macro asymmetry + back_34 depth)
    const branchUpper = markNamedPart(makeMesh(
        'dendrite_branch_upper',
        makeTaperedTube([
            [postHeadX + 0.10 * S, L.synapseY + 0.02 * S, -0.01 * S],
            [postHeadX + 0.18 * S, L.synapseY + 0.17 * S, -0.05 * S],
            [postHeadX + 0.25 * S, L.synapseY + 0.28 * S, -0.08 * S]
        ], [0.052 * S, 0.038 * S, 0.022 * S], 14, 10),
        matPost
    ));
    const branchRear = makeMesh(
        'dendrite_branch_rear',
        makeTaperedTube([
            [postHeadX + 0.05 * S, L.synapseY - 0.03 * S, -0.04 * S],
            [postHeadX + 0.13 * S, L.synapseY - 0.08 * S, -0.15 * S],
            [postHeadX + 0.18 * S, L.synapseY - 0.04 * S, -0.22 * S]
        ], [0.048 * S, 0.034 * S, 0.020 * S], 12, 10),
        matPost
    );
    animGroup.add(branchUpper, branchRear);

    // Micro dendritic spines on top and back for organic silhouette polish
    const budGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.0, seed: 31 });
    const budCoords = [
        [postHeadX + 0.02 * S, L.synapseY + L.rPostHead * 0.86, 0.03 * S],
        [postHeadX - 0.01 * S, L.synapseY + L.rPostHead * 0.55, -L.rPostHead * 0.72],
        [postHeadX + 0.08 * S, L.synapseY - L.rPostHead * 0.65, -L.rPostHead * 0.56]
    ];
    for (let i = 0; i < budCoords.length; i++) {
        const bud = makeMesh(`dendrite_micro_spine_${i + 1}`, budGeo, matMyelin);
        bud.position.set(budCoords[i][0], budCoords[i][1], budCoords[i][2]);
        bud.rotation.set((rand() - 0.5) * 0.12, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.12);
        animGroup.add(bud);
    }
    budGeo.dispose();

    // Postsynaptic Density (PSD) collar & Ligand-Gated Receptor Channels
    const psdPlate = makeMesh(
        'postsynaptic_density_plate',
        makeLatheProfile([
            [0, -0.014 * S], [L.rPostHead * 0.74, -0.014 * S], [L.rPostHead * 0.78, 0],
            [L.rPostHead * 0.72, 0.016 * S], [0, 0.016 * S]
        ], 16),
        matPlinth
    );
    psdPlate.rotation.z = Math.PI * 0.5;
    psdPlate.position.set(postTipX + 0.012 * S, L.synapseY, 0);
    animGroup.add(psdPlate);

    const receptorCount = clampInt(Math.round(L.vesicleCount * 0.6), 3, 5, 4);
    const receptorBodyGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.022 * S, 0.026 * S], [0.032 * S, 0.044 * S],
        [0.026 * S, 0.056 * S], [0.012 * S, 0.052 * S], [0, 0.042 * S]
    ], 12);
    for (let i = 0; i < receptorCount; i++) {
        const ang = (i / receptorCount) * Math.PI * 2 + 0.35;
        const rRingPos = L.rPostHead * 0.44;
        const ry = L.synapseY + Math.sin(ang) * rRingPos;
        const rz = Math.cos(ang) * rRingPos;
        const rec = makeMesh(`postsynaptic_receptor_${i + 1}`, receptorBodyGeo, matBrass);
        rec.rotation.z = Math.PI * 0.5;
        rec.position.set(postTipX + 0.024 * S, ry, rz);
        animGroup.add(rec);

        const dockedLigand = makeMesh(`docked_neurotransmitter_${i + 1}`, vesicleGeo, matGlow, false);
        dockedLigand.position.set(postTipX - 0.022 * S, ry, rz);
        animGroup.add(dockedLigand);
    }
    receptorBodyGeo.dispose();

    // 4. Laboratory Mounting Struts & Collars (Zero Floating Biology)
    const strutPre = markNamedPart(makeStrutBetween(
        'synapse_mount_strut_pre',
        [preBulbX - 0.04 * S, deckTopY - 0.010 * S, 0],
        [preBulbX - 0.02 * S, L.synapseY - L.rBouton * 0.70, 0],
        [0.024 * S, 0.018 * S],
        matSteel,
        { embedA: 0.014 * S, embedB: 0.028 * S, parent: animGroup }
    ));
    const strutPost = markNamedPart(makeStrutBetween(
        'synapse_mount_strut_post',
        [postHeadX + 0.06 * S, deckTopY - 0.010 * S, 0],
        [postHeadX + 0.05 * S, L.synapseY - L.rPostHead * 0.68, 0],
        [0.024 * S, 0.018 * S],
        matSteel,
        { embedA: 0.014 * S, embedB: 0.028 * S, parent: animGroup }
    ));

    const collarGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.052 * S, 0.018 * S], [0.036 * S, 0.032 * S], [0, 0.032 * S]
    ], 14);
    const collarPre = makeMesh('synapse_mount_collar_pre', collarGeo, matBrass);
    collarPre.position.set(preBulbX - 0.04 * S, deckTopY - 0.004 * S, 0);
    const collarPost = makeMesh('synapse_mount_collar_post', collarGeo, matBrass);
    collarPost.position.set(postHeadX + 0.06 * S, deckTopY - 0.004 * S, 0);
    animGroup.add(collarPre, collarPost);
    collarGeo.dispose();

    // 5. Animated Synaptic Cleft Core & Orbital Telemetry Ring
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.synapseY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
    }));
    const impulseCrystal = makeMesh(
        'synaptic_impulse_core',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0))),
        matGlow,
        false
    );
    impulseCrystal.userData.allowFloat = true;
    corePivot.add(impulseCrystal);

    const cleftSpanX = Math.max(0.05 * S, L.cleftHalf * 1.28);
    const cleftOrbGeo = new THREE.SphereGeometry(L.rVesicle * 0.78, 8, 6);
    for (let i = 0; i < L.vesicleCount; i++) {
        const frac = L.vesicleCount > 1 ? i / (L.vesicleCount - 1) : 0.5;
        const ang = i * 2.39996;
        const rad = (0.045 + (i % 3) * 0.026) * S;
        const orb = makeMesh(`cleft_neurotransmitter_${i + 1}`, cleftOrbGeo, matGlow, false);
        orb.position.set((frac - 0.5) * cleftSpanX, Math.sin(ang) * rad, Math.cos(ang) * rad);
        orb.userData.allowFloat = true;
        corePivot.add(orb);
    }
    cleftOrbGeo.dispose();
    vesicleGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.synapseY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cleftRing = makeMesh('synapse_telemetry_ring', new THREE.TorusGeometry(L.rRing, 0.012 * S, 8, 28), matSteel);
    cleftRing.rotation.y = Math.PI * 0.5;
    cleftRing.userData.allowFloat = true;
    ringPivot.add(cleftRing);

    const tickGeo = makeRoundedBox(0.018 * S, 0.026 * S, 0.026 * S, 0.004 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const tick = makeMesh(`synapse_ring_marker_${i + 1}`, tickGeo, matBrass);
        tick.position.set(0, Math.sin(a) * L.rRing, Math.cos(a) * L.rRing);
        tick.userData.allowFloat = true;
        ringPivot.add(tick);
    }
    tickGeo.dispose();

    // 6. Standard Socket & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.synapseY + L.rRing + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider([plinth, upperDeck, plaqueBezel], { name: 'col_synapse_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([preTerminal, postSpine, branchUpper, strutPre, strutPost], { name: 'col_synapse_neural', type: 'box', parentNode: animGroup, layer: 'prop' });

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