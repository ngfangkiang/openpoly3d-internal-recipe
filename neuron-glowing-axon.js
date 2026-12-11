// Asset: neuron_glowing_axon | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Clinical-lab 3D biological showcase: stellate soma with glowing nucleus, branching dendrites,
// myelinated axon with saltatory Nodes of Ranvier, and synaptic terminal arbor on telemetry plinth.

export const meta = {
    id: 'neuron_glowing_axon',
    name: 'Neuron Glowing Axon Model',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'science_exhibit', 'orbital_icon'],
    sceneTags: ['science', 'biology', 'neuron', 'axon', 'myelin', 'synapse', 'clinical_lab', 'edu', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bio_cyan', options: ['bio_cyan', 'amber_synapse', 'violet_neural'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        axonLength: { type: 'number', group: 'proportion', default: 0.88, min: 0.68, max: 1.12, step: 0.04 },
        myelinSegments: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasSynapseRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Bio-Cyan Clinical Model',
            values: { colorway: 'bio_cyan', accentColor: '', axonLength: 0.88, myelinSegments: 4, hasSynapseRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Classroom Unit',
            values: { colorway: 'bio_cyan', accentColor: '', axonLength: 0.68, myelinSegments: 2, hasSynapseRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Violet Myelinated',
            values: { colorway: 'violet_neural', accentColor: '', axonLength: 1.12, myelinSegments: 6, hasSynapseRing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Action Potential',
            values: { colorway: 'bio_cyan', accentColor: '#00E5FF', axonLength: 0.92, myelinSegments: 5, hasSynapseRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Amber Synapse Exhibit',
            values: { colorway: 'amber_synapse', accentColor: '#FF9E2C', axonLength: 0.80, myelinSegments: 3, hasSynapseRing: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['dna_double_helix_stand', 'mitochondria_cutaway_model', 'synaptic_cleft_diorama', 'human_brain_lobe_showcase'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bio_cyan', 'amber_synapse', 'violet_neural'], 'bio_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const axonLength = clamp(options.axonLength, 0.68, 1.12, 0.88);
    const myelinSegments = clampInt(options.myelinSegments, 2, 6, 4);
    const hasSynapseRing = options.hasSynapseRing !== undefined ? Boolean(options.hasSynapseRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, axonLength, myelinSegments, hasSynapseRing, nightMode, scale: S });

    const PALETTES = {
        bio_cyan: {
            plinth: '#E6EEF4',
            tray: '#252C36',
            metal: '#B2C0CE',
            myelin: '#DCE9F7',
            dendrite: '#2F6FD6',
            schwann: '#4B8CE8',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        },
        amber_synapse: {
            plinth: '#F0ECE4',
            tray: '#2B2623',
            metal: '#C8A568',
            myelin: '#F6E6CF',
            dendrite: '#C95B3B',
            schwann: '#E07A4B',
            glass: '#FFD29D',
            glow: '#FF9E2C'
        },
        violet_neural: {
            plinth: '#EAE7F2',
            tray: '#242233',
            metal: '#B8B4CE',
            myelin: '#E3DCF8',
            dendrite: '#6A4BC4',
            schwann: '#8E6CE6',
            glass: '#C4A8FF',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bio_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const axonSpan = axonLength * S;
    const L = strictLayout({
        S,
        axonSpan,
        halfSpan: axonSpan * 0.5,
        plinthW: axonSpan + 0.42 * S,
        plinthH: 0.13 * S,
        plinthD: 0.48 * S,
        footH: 0.024 * S,
        neuronY: 0.54 * S,
        somaX: -axonSpan * 0.46,
        terminalX: axonSpan * 0.48,
        rSoma: 0.155 * S,
        rNucleus: 0.068 * S,
        rAxon: 0.017 * S,
        rMyelin: 0.044 * S,
        rRing: 0.245 * S,
        myelinSegments
    });

    const matPlinth = makeMat('mat_neuron_plinth', 'primary_surface', {
        color: pal.plinth, roughness: 0.38, metalness: 0.06, hdrClearcoat: 0.45
    });
    const matTray = makeMat('mat_neuron_tray', 'secondary_trim', {
        color: pal.tray, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_neuron_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMyelin = makeMat('mat_neuron_myelin', 'organic_skin', {
        color: pal.myelin, roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.50
    });
    const matDendrite = makeMat('mat_neuron_dendrite', 'cloth_accent', {
        color: pal.dendrite, roughness: 0.54, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matSchwann = makeMat('mat_neuron_schwann', 'secondary_trim', {
        color: pal.schwann, roughness: 0.62, metalness: 0.04
    });
    const matGlass = makeMat('mat_neuron_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide,
        transparentLayer: 'outer', renderOrder: 6
    });
    const matGlow = makeMat('mat_neuron_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bio_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_neuron_plinth) matByName.mat_neuron_plinth.color.set(p.plinth);
        if (matByName.mat_neuron_tray) matByName.mat_neuron_tray.color.set(p.tray);
        if (matByName.mat_neuron_metal) matByName.mat_neuron_metal.color.set(p.metal);
        if (matByName.mat_neuron_myelin) matByName.mat_neuron_myelin.color.set(p.myelin);
        if (matByName.mat_neuron_dendrite) matByName.mat_neuron_dendrite.color.set(p.dendrite);
        if (matByName.mat_neuron_schwann) matByName.mat_neuron_schwann.color.set(p.schwann);
        if (matByName.mat_neuron_glass) matByName.mat_neuron_glass.color.set(p.glass);
        if (matByName.mat_neuron_glow) {
            matByName.mat_neuron_glow.color.set(g);
            setDayEmissive(matByName.mat_neuron_glow, g, 0.45);
            setNightEmissive(matByName.mat_neuron_glow, g, 1.55);
        }
    });

    // ---- 1. Clinical Lab Display Plinth & Front Telemetry Plaque ----
    const plinthY = L.footH + L.plinthH * 0.5;
    const plinth = markNamedPart(makeMesh(
        'neuron_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, plinthY, 0);
    animGroup.add(plinth);

    const topTray = makeMesh(
        'neuron_plinth_tray',
        makeRecessedPanel(L.plinthW * 0.88, 0.024 * S, L.plinthD * 0.78, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }),
        matTray
    );
    topTray.position.set(0, L.footH + L.plinthH + 0.006 * S, 0);
    animGroup.add(topTray);

    const rearVent = makeMesh(
        'neuron_plinth_rear_vent',
        makeRecessedPanel(L.plinthW * 0.44, L.plinthH * 0.54, 0.026 * S, 0.018 * S, 0.014 * S, 0.004 * S),
        matTray
    );
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, plinthY, -L.plinthD * 0.5 + 0.005 * S);
    animGroup.add(rearVent);

    const portGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.024 * S, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`neuron_rear_port_${sx > 0 ? 'l' : 'r'}`, portGeo, matMetal);
        port.position.set(sx * (L.plinthW * 0.30), plinthY, -L.plinthD * 0.5 - 0.004 * S);
        animGroup.add(port);

        const sideRail = makeMesh(
            `neuron_plinth_rail_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.020 * S, 0.032 * S, L.plinthD * 0.66, 0.006 * S, 2, 2.5),
            matMetal
        );
        sideRail.position.set(sx * (L.plinthW * 0.5 + 0.004 * S), plinthY, 0);
        animGroup.add(sideRail);
    }
    portGeo.dispose();

    const footGeo = makeRoundedBox(0.105 * S, L.footH + 0.010 * S, 0.105 * S, 0.010 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`neuron_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTray);
            foot.position.set(sx * (L.plinthW * 0.41), (L.footH + 0.010 * S) * 0.5, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'neuron_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.092 * S, 0.036 * S, 0.010 * S, 2, 2.55),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_neuron_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EAF4FF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('NEURON · AXON', 28, 56, 250);
        ctx2d.fillStyle = '#8FA4BC';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('SALTATORY +30mV', 28, 92, 250);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 112, 168, 12);
        // Action-potential spike waveform
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(296, 110);
        ctx2d.lineTo(340, 110);
        ctx2d.lineTo(364, 96);
        ctx2d.lineTo(388, 28);
        ctx2d.lineTo(414, 126);
        ctx2d.lineTo(444, 110);
        ctx2d.lineTo(484, 110);
        ctx2d.stroke();
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('neuron_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 2. Axon Curve Helper & Support Stanchions ----
    const evalAxonPoint = (t) => {
        const x = L.somaX + (L.terminalX - L.somaX) * t;
        const y = L.neuronY + Math.sin(t * Math.PI * 1.5) * 0.028 * S;
        const z = Math.sin(t * Math.PI * 2.0) * 0.032 * S;
        return [x, y, z];
    };

    const somaPos = evalAxonPoint(0);
    const termPos = evalAxonPoint(1);
    const trayTopY = L.footH + L.plinthH;

    makeStrutBetween(
        'stanchion_soma_rod',
        [somaPos[0], trayTopY - 0.010 * S, somaPos[2]],
        [somaPos[0], somaPos[1] - L.rSoma * 0.72, somaPos[2]],
        [0.016 * S, 0.013 * S], matMetal, { embed: 0.016 * S, radialSeg: lodSeg(12, 8), parent: animGroup }
    );
    makeStrutBetween(
        'stanchion_terminal_rod',
        [termPos[0], trayTopY - 0.010 * S, termPos[2]],
        [termPos[0], termPos[1] - 0.022 * S, termPos[2]],
        [0.014 * S, 0.011 * S], matMetal, { embed: 0.016 * S, radialSeg: lodSeg(12, 8), parent: animGroup }
    );

    const collarGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.042 * S, 0.014 * S], [0.024 * S, 0.028 * S], [0, 0.028 * S]
    ], lodSeg(14, 10));
    const somaCollar = makeMesh('stanchion_soma_collar', collarGeo, matMetal);
    somaCollar.position.set(somaPos[0], trayTopY + 0.006 * S, somaPos[2]);
    const termCollar = makeMesh('stanchion_terminal_collar', collarGeo, matMetal);
    termCollar.position.set(termPos[0], trayTopY + 0.006 * S, termPos[2]);
    animGroup.add(somaCollar, termCollar);
    collarGeo.dispose();

    const cradleGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.038 * S, 0.020 * S], [0.032 * S, 0.030 * S], [0, 0.026 * S]
    ], lodSeg(12, 8));
    const somaCradle = makeMesh('stanchion_soma_cradle', cradleGeo, matMetal);
    somaCradle.position.set(somaPos[0], somaPos[1] - L.rSoma * 0.92, somaPos[2]);
    const termCradle = makeMesh('stanchion_terminal_cradle', cradleGeo, matMetal);
    termCradle.position.set(termPos[0], termPos[1] - 0.056 * S, termPos[2]);
    animGroup.add(somaCradle, termCradle);
    cradleGeo.dispose();

    // ---- 3. Soma (Cell Body), Translucent Membrane & Glowing Nucleus ----
    const somaMembrane = markNamedPart(makeMesh(
        'neuron_soma_membrane',
        makeSmoothBlob(L.rSoma, {
            wSeg: lodSeg(18, 12), hSeg: lodSeg(14, 10),
            amp: 0.11, freq: 2.3, scaleX: 1.08, scaleY: 0.96, scaleZ: 0.96, seed: 19
        }),
        matGlass, false
    ));
    somaMembrane.position.set(somaPos[0], somaPos[1], somaPos[2]);
    animGroup.add(somaMembrane);

    const somaInner = makeMesh(
        'neuron_soma_cytoplasm',
        makeSmoothBlob(L.rSoma * 0.66, {
            wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8),
            amp: 0.08, freq: 2.0, scaleX: 1.04, scaleY: 0.95, scaleZ: 0.95, seed: 31
        }),
        matDendrite
    );
    somaInner.position.set(somaPos[0], somaPos[1], somaPos[2]);
    animGroup.add(somaInner);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, somaPos, {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.75 }
    }));
    const nucleusGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rNucleus, 1)));
    const nucleusMesh = makeMesh('neuron_nucleus_core', nucleusGeo, matGlow, false);
    corePivot.add(nucleusMesh);

    const orgOffsets = [
        [-0.072 * S, 0.048 * S, 0.055 * S],
        [0.052 * S, -0.054 * S, 0.062 * S],
        [-0.048 * S, -0.042 * S, -0.068 * S]
    ];
    const orgGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.5, scaleY: 0.8, scaleZ: 0.8, seed: 7 });
    for (const [i, off] of orgOffsets.entries()) {
        const org = makeMesh(`neuron_organelle_${i + 1}`, orgGeo, matSchwann, false);
        org.position.set(off[0], off[1], off[2]);
        org.rotation.set(0.4 * i, 0.8 * i, 0.3 * i);
        corePivot.add(org);
    }
    orgGeo.dispose();

    // ---- 4. Branching Dendrite Arbor (6 Primary + 6 Secondary Twigs + Receptor Buds) ----
    const dendriteDirs = [
        { dir: [-0.90, 0.38, 0.18], len: 0.25 * S, fork: [-0.45, 0.72, 0.42] },
        { dir: [-0.88, -0.34, 0.28], len: 0.23 * S, fork: [-0.52, -0.68, 0.48] },
        { dir: [-0.62, 0.68, -0.38], len: 0.24 * S, fork: [-0.25, 0.82, -0.52] },
        { dir: [-0.72, -0.18, -0.66], len: 0.22 * S, fork: [-0.48, 0.36, -0.78] },
        { dir: [-0.36, 0.82, 0.44], len: 0.21 * S, fork: [0.10, 0.86, 0.48] },
        { dir: [-0.42, -0.68, -0.58], len: 0.20 * S, fork: [-0.12, -0.76, -0.62] }
    ];
    const budGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    for (const [i, d] of dendriteDirs.entries()) {
        const [dx, dy, dz] = d.dir;
        const p0 = [somaPos[0] + dx * L.rSoma * 0.45, somaPos[1] + dy * L.rSoma * 0.45, somaPos[2] + dz * L.rSoma * 0.45];
        const p1 = [somaPos[0] + dx * (L.rSoma + d.len * 0.48), somaPos[1] + dy * (L.rSoma + d.len * 0.48) + 0.015 * S, somaPos[2] + dz * (L.rSoma + d.len * 0.48)];
        const p2 = [somaPos[0] + dx * (L.rSoma + d.len), somaPos[1] + dy * (L.rSoma + d.len), somaPos[2] + dz * (L.rSoma + d.len)];

        const mainDend = makeMesh(
            `neuron_dendrite_${i + 1}`,
            makeTaperedTube([p0, p1, p2], [0.028 * S, 0.016 * S, 0.008 * S], lodSeg(10, 6), lodSeg(8, 6)),
            matDendrite
        );
        animGroup.add(mainDend);

        const [fx, fy, fz] = d.fork;
        const fTip = [p1[0] + fx * d.len * 0.56, p1[1] + fy * d.len * 0.56, p1[2] + fz * d.len * 0.56];
        const twig = makeMesh(
            `neuron_dendrite_twig_${i + 1}`,
            makeTaperedTube([p1, fTip], [0.014 * S, 0.006 * S], lodSeg(8, 5), lodSeg(6, 5)),
            matDendrite
        );
        animGroup.add(twig);

        const bud = makeMesh(`neuron_receptor_bud_${i + 1}`, budGeo, matGlow, false);
        bud.position.set(p2[0], p2[1], p2[2]);
        animGroup.add(bud);
    }
    budGeo.dispose();

    // ---- 5. Axon Hillock, Glowing Axon Core, Myelin Sheaths & Nodes of Ranvier ----
    const hillockGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.068 * S, 0.036 * S], [0.036 * S, 0.084 * S], [0.024 * S, 0.118 * S], [0, 0.118 * S]
    ], lodSeg(14, 10));
    const hillock = markNamedPart(makeMesh('neuron_axon_hillock', hillockGeo, matDendrite));
    hillock.rotation.z = -Math.PI * 0.5;
    hillock.position.set(somaPos[0] + L.rSoma * 0.58, somaPos[1], somaPos[2]);
    animGroup.add(hillock);
    hillockGeo.dispose();

    const axonPts = [];
    const axonRadii = [];
    const sampleCount = 9;
    for (let i = 0; i < sampleCount; i++) {
        const t = i / (sampleCount - 1);
        axonPts.push(evalAxonPoint(t));
        axonRadii.push(L.rAxon * (1.0 - 0.12 * t));
    }
    const axonCore = markNamedPart(makeMesh(
        'neuron_axon_glow_core',
        makeTaperedTube(axonPts, axonRadii, lodSeg(22, 14), lodSeg(10, 6)),
        matGlow, false
    ));
    animGroup.add(axonCore);

    const tStart = 0.16;
    const tEnd = 0.88;
    const usableT = tEnd - tStart;
    const segStepT = usableT / L.myelinSegments;
    const sheathLenWorld = (L.terminalX - L.somaX) * segStepT * 0.72;
    const halfSheath = sheathLenWorld * 0.5;

    const myelinGeo = makeLatheProfile([
        [0, -halfSheath],
        [L.rAxon * 1.15, -halfSheath],
        [L.rMyelin * 0.92, -halfSheath * 0.78],
        [L.rMyelin, -halfSheath * 0.42],
        [L.rMyelin * 0.94, 0],
        [L.rMyelin, halfSheath * 0.42],
        [L.rMyelin * 0.92, halfSheath * 0.78],
        [L.rAxon * 1.15, halfSheath],
        [0, halfSheath]
    ], lodSeg(14, 10));
    const schwannGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.45, scaleY: 0.72, scaleZ: 0.88, seed: 11 });
    const ranvierGeo = new THREE.TorusGeometry(L.rAxon * 1.65, 0.0065 * S, 6, lodSeg(14, 10));

    const upVec = new THREE.Vector3(0, 1, 0);
    const tangentVec = new THREE.Vector3();
    const sheathQuat = new THREE.Quaternion();

    for (let i = 0; i < L.myelinSegments; i++) {
        const tMid = tStart + (i + 0.5) * segStepT;
        const pA = evalAxonPoint(Math.max(0, tMid - 0.02));
        const pMid = evalAxonPoint(tMid);
        const pB = evalAxonPoint(Math.min(1, tMid + 0.02));
        tangentVec.set(pB[0] - pA[0], pB[1] - pA[1], pB[2] - pA[2]).normalize();
        sheathQuat.setFromUnitVectors(upVec, tangentVec);

        const sheath = makeMesh(`neuron_myelin_sheath_${i + 1}`, myelinGeo, matMyelin);
        sheath.position.set(pMid[0], pMid[1], pMid[2]);
        sheath.quaternion.copy(sheathQuat);
        if (i === 0) markNamedPart(sheath);
        animGroup.add(sheath);

        const sSign = i % 2 === 0 ? 1 : -1;
        const schwann = makeMesh(`neuron_schwann_cell_${i + 1}`, schwannGeo, matSchwann);
        schwann.position.set(pMid[0], pMid[1] + sSign * (L.rMyelin * 0.78), pMid[2] + (i % 2 === 0 ? 0.012 * S : -0.012 * S));
        animGroup.add(schwann);

        if (i < L.myelinSegments - 1) {
            const tGap = tStart + (i + 1) * segStepT;
            const gA = evalAxonPoint(tGap - 0.015);
            const gMid = evalAxonPoint(tGap);
            const gB = evalAxonPoint(tGap + 0.015);
            const gapRing = makeMesh(`neuron_ranvier_node_${i + 1}`, ranvierGeo, matGlow, false);
            gapRing.position.set(gMid[0], gMid[1], gMid[2]);
            gapRing.lookAt(gB[0], gB[1], gB[2]);
            animGroup.add(gapRing);
        }
    }
    myelinGeo.dispose();
    schwannGeo.dispose();
    ranvierGeo.dispose();

    // ---- 6. Axon Terminal Arbor & Synaptic Boutons ----
    const termHub = markNamedPart(makeMesh(
        'neuron_terminal_hub',
        makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.15, scaleY: 0.95, scaleZ: 0.95, seed: 53 }),
        matDendrite
    ));
    termHub.position.set(termPos[0], termPos[1], termPos[2]);
    animGroup.add(termHub);

    const terminalBranches = [
        [0.19 * S, 0.13 * S, 0.06 * S],
        [0.21 * S, 0.04 * S, -0.10 * S],
        [0.22 * S, -0.02 * S, 0.11 * S],
        [0.18 * S, -0.12 * S, 0.03 * S],
        [0.17 * S, -0.09 * S, -0.09 * S]
    ];
    const boutonGeo = makeLatheProfile([
        [0, 0], [0.010 * S, 0], [0.024 * S, 0.018 * S], [0.026 * S, 0.034 * S], [0.018 * S, 0.044 * S], [0, 0.046 * S]
    ], lodSeg(10, 8));
    const boutonTipGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

    for (const [i, off] of terminalBranches.entries()) {
        const midPt = [termPos[0] + off[0] * 0.52, termPos[1] + off[1] * 0.45, termPos[2] + off[2] * 0.52];
        const endPt = [termPos[0] + off[0], termPos[1] + off[1], termPos[2] + off[2]];
        const branch = makeMesh(
            `neuron_terminal_branch_${i + 1}`,
            makeTaperedTube([termPos, midPt, endPt], [0.016 * S, 0.011 * S, 0.008 * S], lodSeg(8, 5), lodSeg(7, 5)),
            matDendrite
        );
        animGroup.add(branch);

        tangentVec.set(endPt[0] - midPt[0], endPt[1] - midPt[1], endPt[2] - midPt[2]).normalize();
        sheathQuat.setFromUnitVectors(upVec, tangentVec);
        const bouton = makeMesh(`neuron_synaptic_bouton_${i + 1}`, boutonGeo, matSchwann);
        bouton.position.set(endPt[0] - tangentVec.x * 0.010 * S, endPt[1] - tangentVec.y * 0.010 * S, endPt[2] - tangentVec.z * 0.010 * S);
        bouton.quaternion.copy(sheathQuat);
        animGroup.add(bouton);

        const tip = makeMesh(`neuron_synapse_spark_${i + 1}`, boutonTipGeo, matGlow, false);
        tip.position.set(endPt[0] + tangentVec.x * 0.030 * S, endPt[1] + tangentVec.y * 0.030 * S, endPt[2] + tangentVec.z * 0.030 * S);
        animGroup.add(tip);
    }
    boutonGeo.dispose();
    boutonTipGeo.dispose();

    // ---- 7. Optional Orbiting Neural Telemetry Ring ----
    if (hasSynapseRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, somaPos, {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.010 * S, 8, lodSeg(28, 18));
        const ringMesh = makeMesh('neuron_synapse_orbit_ring', ringGeo, matMetal);
        ringMesh.rotation.set(0.58, 0.22, -0.35);
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
        const ringEuler = new THREE.Euler(0.58, 0.22, -0.35, 'XYZ');
        const nodePos = new THREE.Vector3();
        for (let k = 0; k < 3; k++) {
            const ang = (k / 3) * Math.PI * 2;
            nodePos.set(Math.cos(ang) * L.rRing, Math.sin(ang) * L.rRing, 0).applyEuler(ringEuler);
            const sigNode = makeMesh(`neuron_orbit_signal_${k + 1}`, nodeGeo, matGlow, false);
            sigNode.position.copy(nodePos);
            ringPivot.add(sigNode);
        }
        nodeGeo.dispose();
    }

    // ---- 8. Mandatory Socket & Analytical Colliders ----
    addSocket('label_anchor', animGroup, [0, L.neuronY + 0.34 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(plinth, { name: 'col_neuron_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_neuron_envelope', type: 'box', parentNode: animGroup, layer: 'prop' });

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