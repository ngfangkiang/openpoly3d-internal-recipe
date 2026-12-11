// Asset: nerve_cell_neuron | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Multipolar biological nerve cell (neuron) showcase with translucent soma, glowing nucleus, branching dendrites, myelinated axon, and synaptic terminals.
export const meta = {
    id: 'nerve_cell_neuron',
    name: 'Biological Nerve Cell Neuron',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'educational_model', 'orbital_icon'],
    sceneTags: ['science', 'biology', 'neuron', 'nerve_cell', 'anatomy', 'education', 'lab', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_cyan', options: ['clinical_cyan', 'bio_magenta', 'amber_synapse'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        axonLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        myelinCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Lab Neuron', values: { colorway: 'clinical_cyan', accentColor: '', axonLength: 1.0, myelinCount: 4, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Study Model', values: { colorway: 'amber_synapse', accentColor: '', axonLength: 0.8, myelinCount: 3, hasPedestal: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Bio-Specimen', values: { colorway: 'bio_magenta', accentColor: '', axonLength: 1.25, myelinCount: 5, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Action Potential', values: { colorway: 'clinical_cyan', accentColor: '#00E5FF', axonLength: 1.05, myelinCount: 4, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Floating Textbook Cell', values: { colorway: 'bio_magenta', accentColor: '#FF3B6B', axonLength: 1.0, myelinCount: 4, hasPedestal: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dna_double_helix_stand', 'human_heart_anatomy', 'plant_cell_cross_section', 'microscope_lab_showcase'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_cyan', 'bio_magenta', 'amber_synapse'], 'clinical_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const axonLength = clamp(options.axonLength, 0.8, 1.25, 1.0);
    const myelinCount = clampInt(options.myelinCount, 3, 5, 4);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, axonLength, myelinCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        clinical_cyan: {
            soma: '#3C8DAD', membrane: '#8FD3F4', myelin: '#E9DFCE',
            metal: '#B8C4D0', plinth: '#252B35', glow: '#00E5FF', organelle: '#2B5E82'
        },
        bio_magenta: {
            soma: '#9E4784', membrane: '#E8A2D4', myelin: '#F2E5D5',
            metal: '#D4A24C', plinth: '#2A222C', glow: '#FF3B6B', organelle: '#662A5E'
        },
        amber_synapse: {
            soma: '#C46D3B', membrane: '#F4C997', myelin: '#EFE8D8',
            metal: '#A8B6C4', plinth: '#292622', glow: '#FF9E2C', organelle: '#7A4224'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const somaX = -0.35 * S * axonLength;
    const rSoma = 0.145 * S;
    const axonStartX = somaX + rSoma * 0.62;
    const axonSpan = 0.68 * S * axonLength;
    const plinthH = 0.125 * S;
    const plinthStepH = 0.026 * S;
    const plinthTopY = plinthH + plinthStepH;
    const neuronY = hasPedestal ? plinthTopY + 0.34 * S : 0;

    const L = strictLayout({
        S,
        axonLength,
        myelinCount,
        hasPedestal: hasPedestal ? 1 : 0,
        somaX,
        neuronY,
        rSoma,
        rNucleus: 0.068 * S,
        rNucleolus: 0.028 * S,
        rAxon: 0.021 * S,
        rMyelin: 0.046 * S,
        rBouton: 0.025 * S,
        rRing: 0.215 * S,
        axonStartX,
        axonSpan,
        axonEndX: axonStartX + axonSpan,
        plinthW: Math.max(0.96 * S, Math.abs(somaX) * 2.45),
        plinthH,
        plinthStepH,
        plinthTopY,
        plinthD: 0.44 * S
    });

    const matSoma = makeMat('mat_neuron_soma', 'primary_surface', {
        color: pal.soma, roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.45
    });
    const matMembrane = makeMat('mat_neuron_membrane', 'glass_clear', {
        color: pal.membrane, roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
    });
    const matMyelin = makeMat('mat_neuron_myelin', 'organic_skin', {
        color: pal.myelin, roughness: 0.64, metalness: 0.02, microKind: 'leather'
    });
    const matOrganelle = makeMat('mat_neuron_organelle', 'cloth_accent', {
        color: pal.organelle, roughness: 0.54, metalness: 0.04
    });
    const matMetal = makeMat('mat_neuron_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_neuron_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_neuron_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_neuron_soma) matByName.mat_neuron_soma.color.set(p.soma);
        if (matByName.mat_neuron_membrane) matByName.mat_neuron_membrane.color.set(p.membrane);
        if (matByName.mat_neuron_myelin) matByName.mat_neuron_myelin.color.set(p.myelin);
        if (matByName.mat_neuron_organelle) matByName.mat_neuron_organelle.color.set(p.organelle);
        if (matByName.mat_neuron_metal) matByName.mat_neuron_metal.color.set(p.metal);
        if (matByName.mat_neuron_plinth) matByName.mat_neuron_plinth.color.set(p.plinth);
        if (matByName.mat_neuron_glow) {
            matByName.mat_neuron_glow.color.set(g);
            setDayEmissive(matByName.mat_neuron_glow, g, 0.38);
            setNightEmissive(matByName.mat_neuron_glow, g, 1.55);
        }
    });

    const evalAxonPt = (t) => [
        L.axonStartX + t * L.axonSpan,
        L.neuronY + Math.sin(t * Math.PI * 1.35) * 0.042 * S,
        Math.sin(t * Math.PI * 2.0) * 0.028 * S
    ];

    const evalAxonTangent = (t) => {
        const pA = evalAxonPt(Math.max(0, t - 0.02));
        const pB = evalAxonPt(Math.min(1, t + 0.02));
        return new THREE.Vector3(pB[0] - pA[0], pB[1] - pA[1], pB[2] - pA[2]).normalize();
    };

    const upY = new THREE.Vector3(0, 1, 0);
    const fwdZ = new THREE.Vector3(0, 0, 1);

    // 1. Soma (Cell Body) & Translucent Outer Membrane
    const somaMembraneGeo = makeSmoothBlob(L.rSoma * 1.12, {
        wSeg: 20, hSeg: 16, amp: 0.11, freq: 2.3, scaleX: 1.08, scaleY: 0.96, scaleZ: 0.90, seed: 19
    });
    const somaMembrane = markNamedPart(makeMesh('neuron_soma_membrane', somaMembraneGeo, matMembrane, false));
    somaMembrane.position.set(L.somaX, L.neuronY, 0);
    animGroup.add(somaMembrane);

    const somaInnerGeo = makeSmoothBlob(L.rSoma * 0.82, {
        wSeg: 16, hSeg: 12, amp: 0.14, freq: 2.6, scaleX: 1.04, scaleY: 0.92, scaleZ: 0.82, seed: 31
    });
    const somaInner = markNamedPart(makeMesh('neuron_soma_cytoplasm', somaInnerGeo, matSoma));
    somaInner.position.set(L.somaX, L.neuronY, -0.014 * S);
    animGroup.add(somaInner);

    // 2. Nucleus Energy Core (core_pivot) + Nissl Organelles
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.somaX, L.neuronY, 0.028 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.6 }
    }));
    const nucleusGeo = makeSmoothBlob(L.rNucleus, {
        wSeg: 16, hSeg: 12, amp: 0.07, freq: 2.8, scaleX: 1.02, scaleY: 0.98, scaleZ: 0.96, seed: 47
    });
    const nucleusMesh = markNamedPart(makeMesh('neuron_nucleus_core', nucleusGeo, matGlow, false));
    const nucleolusGeo = new THREE.SphereGeometry(L.rNucleolus, 10, 8);
    const nucleolusMesh = makeMesh('neuron_nucleolus', nucleolusGeo, matOrganelle, false);
    nucleolusMesh.position.set(0.012 * S, 0.010 * S, 0.042 * S);
    corePivot.add(nucleusMesh, nucleolusMesh);

    const organelleOffsets = [
        [-0.075 * S, 0.055 * S, 0.032 * S, 0.4, 0.3],
        [-0.068 * S, -0.058 * S, 0.026 * S, -0.5, 0.6],
        [0.058 * S, 0.062 * S, -0.028 * S, 0.8, -0.4],
        [-0.022 * S, -0.078 * S, -0.034 * S, 0.2, 1.1]
    ];
    for (const [idx, o] of organelleOffsets.entries()) {
        const orgGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.1, scaleX: 1.45, scaleY: 0.72, scaleZ: 0.82, seed: 60 + idx });
        const orgMesh = makeMesh(`neuron_nissl_organelle_${idx + 1}`, orgGeo, matOrganelle);
        orgMesh.position.set(L.somaX + o[0], L.neuronY + o[1], o[2]);
        orgMesh.rotation.set(o[3], o[4], 0);
        animGroup.add(orgMesh);
    }

    // 3. Orbiting Action-Potential Telemetry Ring (ring_1_pivot)
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [L.somaX, L.neuronY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.42, 0, -0.28] });
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0085 * S, 8, 28);
    const ringMesh = markNamedPart(makeMesh('neuron_telemetry_ring', ringGeo, matMetal, false));
    ringOffset.add(ringMesh);
    const beadGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);
    for (const [bIdx, ang] of [0, Math.PI].entries()) {
        const bead = makeMesh(`neuron_impulse_bead_${bIdx + 1}`, beadGeo, matGlow, false);
        bead.position.set(Math.cos(ang) * L.rRing, Math.sin(ang) * L.rRing, 0);
        ringOffset.add(bead);
    }
    beadGeo.dispose();

    // 4. Branching Dendrites (7 Primary Trees + Secondary Forks + Dendritic Spines)
    const dendriteDefs = [
        { dir: [-0.95, 0.25, 0.15], len: 0.27 * S, forks: [[0.55, [-0.60, 0.75, 0.25], 0.12 * S], [0.72, [-0.82, -0.32, 0.46], 0.10 * S]] },
        { dir: [-0.72, 0.68, -0.18], len: 0.25 * S, forks: [[0.58, [-0.28, 0.92, 0.22], 0.11 * S]] },
        { dir: [-0.78, -0.60, 0.22], len: 0.26 * S, forks: [[0.52, [-0.42, -0.88, -0.20], 0.11 * S], [0.76, [-0.92, -0.25, 0.30], 0.09 * S]] },
        { dir: [-0.25, 0.94, 0.20], len: 0.22 * S, forks: [[0.60, [0.32, 0.88, -0.35], 0.10 * S]] },
        { dir: [-0.30, -0.90, -0.30], len: 0.21 * S, forks: [[0.62, [0.24, -0.86, 0.42], 0.09 * S]] },
        { dir: [-0.48, 0.34, 0.80], len: 0.20 * S, forks: [[0.58, [-0.72, 0.56, 0.42], 0.09 * S]] },
        { dir: [-0.46, -0.26, -0.84], len: 0.21 * S, forks: [[0.56, [-0.68, -0.52, -0.50], 0.10 * S]] }
    ];

    const spineGeo = new THREE.SphereGeometry(0.0105 * S, 8, 6);
    for (const [dIdx, d] of dendriteDefs.entries()) {
        const vDir = new THREE.Vector3(d.dir[0], d.dir[1], d.dir[2]).normalize();
        const perp = new THREE.Vector3(-vDir.y, vDir.x, vDir.z * 0.4).normalize();
        const p0 = [
            L.somaX + vDir.x * (L.rSoma * 0.42),
            L.neuronY + vDir.y * (L.rSoma * 0.42),
            vDir.z * (L.rSoma * 0.42)
        ];
        const p1 = [
            L.somaX + vDir.x * (L.rSoma * 0.92 + d.len * 0.42) + perp.x * 0.022 * S,
            L.neuronY + vDir.y * (L.rSoma * 0.92 + d.len * 0.42) + perp.y * 0.022 * S,
            vDir.z * (L.rSoma * 0.92 + d.len * 0.42) + perp.z * 0.022 * S
        ];
        const p2 = [
            L.somaX + vDir.x * (L.rSoma * 0.92 + d.len) - perp.x * 0.015 * S,
            L.neuronY + vDir.y * (L.rSoma * 0.92 + d.len) - perp.y * 0.015 * S,
            vDir.z * (L.rSoma * 0.92 + d.len) - perp.z * 0.015 * S
        ];
        const denGeo = makeTaperedTube([p0, p1, p2], [0.032 * S, 0.017 * S, 0.007 * S], 10, 8, { capEnds: true });
        animGroup.add(makeMesh(`neuron_dendrite_${dIdx + 1}`, denGeo, matSoma));

        const tipSpine = makeMesh(`neuron_dendrite_tip_${dIdx + 1}`, spineGeo, matGlow, false);
        tipSpine.position.set(p2[0], p2[1], p2[2]);
        animGroup.add(tipSpine);

        for (const [fIdx, f] of d.forks.entries()) {
            const ft = f[0];
            const fDir = new THREE.Vector3(f[1][0], f[1][1], f[1][2]).normalize();
            const fLen = f[2];
            const fp0 = [
                p0[0] + (p2[0] - p0[0]) * ft,
                p0[1] + (p2[1] - p0[1]) * ft,
                p0[2] + (p2[2] - p0[2]) * ft
            ];
            const fp1 = [
                fp0[0] + fDir.x * fLen * 0.55,
                fp0[1] + fDir.y * fLen * 0.55 + 0.012 * S,
                fp0[2] + fDir.z * fLen * 0.55
            ];
            const fp2 = [
                fp0[0] + fDir.x * fLen,
                fp0[1] + fDir.y * fLen,
                fp0[2] + fDir.z * fLen
            ];
            const forkGeo = makeTaperedTube([fp0, fp1, fp2], [0.015 * S, 0.010 * S, 0.0055 * S], 8, 7, { capEnds: true });
            animGroup.add(makeMesh(`neuron_dendrite_${dIdx + 1}_fork_${fIdx + 1}`, forkGeo, matSoma));
        }
    }
    spineGeo.dispose();

    // 5. Axon Hillock & Central Axon Fiber
    const axonPts = [];
    const axonRadii = [];
    const axonSamples = 14;
    for (let i = 0; i <= axonSamples; i++) {
        const t = i / axonSamples;
        axonPts.push(evalAxonPt(t));
        const hillockBoost = t < 0.16 ? (1 - t / 0.16) * 0.032 * S : 0;
        axonRadii.push(L.rAxon + hillockBoost);
    }
    const axonGeo = makeTaperedTube(axonPts, axonRadii, 20, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('neuron_axon_fiber', axonGeo, matSoma)));

    // 6. Myelin Sheath Segments (structure knob) + Schwann Nuclei + Nodes of Ranvier
    const tStartMyelin = 0.13;
    const tEndMyelin = 0.89;
    const tStep = (tEndMyelin - tStartMyelin) / myelinCount;
    const sheathLen = L.axonSpan * tStep * 0.76;
    const halfSeg = sheathLen * 0.5;
    const myelinProfile = [
        [0, -halfSeg],
        [L.rAxon * 1.05, -halfSeg],
        [L.rMyelin * 0.88, -halfSeg * 0.82],
        [L.rMyelin, -halfSeg * 0.45],
        [L.rMyelin * 1.04, 0],
        [L.rMyelin, halfSeg * 0.45],
        [L.rMyelin * 0.88, halfSeg * 0.82],
        [L.rAxon * 1.05, halfSeg],
        [0, halfSeg]
    ];
    const myelinGeo = makeLatheProfile(myelinProfile, 14);
    const schwannGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.4, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.65, seed: 88 });
    const nodeRingGeo = new THREE.TorusGeometry(L.rAxon * 1.48, 0.006 * S, 8, 16);

    for (let i = 0; i < myelinCount; i++) {
        const tMid = tStartMyelin + (i + 0.5) * tStep;
        const pMid = evalAxonPt(tMid);
        const tan = evalAxonTangent(tMid);
        const qAlign = new THREE.Quaternion().setFromUnitVectors(upY, tan);

        const sheathMesh = markNamedPart(makeMesh(`neuron_myelin_sheath_${i + 1}`, myelinGeo, matMyelin));
        sheathMesh.position.set(pMid[0], pMid[1], pMid[2]);
        sheathMesh.quaternion.copy(qAlign);
        animGroup.add(sheathMesh);

        const schwannAngle = (i % 2 === 0 ? 0.55 : -0.75) + i * 0.35;
        const localBump = new THREE.Vector3(Math.cos(schwannAngle) * L.rMyelin * 0.86, 0, Math.sin(schwannAngle) * L.rMyelin * 0.86).applyQuaternion(qAlign);
        const schwannMesh = makeMesh(`neuron_schwann_nucleus_${i + 1}`, schwannGeo, matOrganelle);
        schwannMesh.position.set(pMid[0] + localBump.x, pMid[1] + localBump.y, pMid[2] + localBump.z);
        schwannMesh.quaternion.copy(qAlign);
        animGroup.add(schwannMesh);

        if (i < myelinCount - 1) {
            const tNode = tStartMyelin + (i + 1) * tStep;
            const pNode = evalAxonPt(tNode);
            const tanNode = evalAxonTangent(tNode);
            const nodeRing = makeMesh(`neuron_ranvier_node_${i + 1}`, nodeRingGeo, matGlow, false);
            nodeRing.position.set(pNode[0], pNode[1], pNode[2]);
            nodeRing.quaternion.setFromUnitVectors(fwdZ, tanNode);
            animGroup.add(nodeRing);
        }
    }
    myelinGeo.dispose();
    schwannGeo.dispose();
    nodeRingGeo.dispose();

    // 7. Axon Terminals (Telodendria) & Synaptic Boutons
    const pAxonEnd = evalAxonPt(1.0);
    const terminalDefs = [
        { dir: [0.85, 0.48, 0.22], len: 0.21 * S },
        { dir: [0.90, -0.40, 0.18], len: 0.22 * S },
        { dir: [0.82, 0.14, -0.55], len: 0.19 * S },
        { dir: [0.84, -0.18, 0.52], len: 0.20 * S },
        { dir: [0.96, 0.04, -0.06], len: 0.24 * S }
    ];
    const boutonGeo = makeSmoothBlob(L.rBouton, { wSeg: 12, hSeg: 10, amp: 0.08, freq: 2.5, scaleX: 1.18, scaleY: 0.94, scaleZ: 0.94, seed: 101 });
    const vesicleGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

    for (const [tIdx, td] of terminalDefs.entries()) {
        const vDir = new THREE.Vector3(td.dir[0], td.dir[1], td.dir[2]).normalize();
        const tp0 = [pAxonEnd[0] - 0.018 * S, pAxonEnd[1], pAxonEnd[2]];
        const tp1 = [
            pAxonEnd[0] + vDir.x * td.len * 0.52,
            pAxonEnd[1] + vDir.y * td.len * 0.52 + (tIdx % 2 === 0 ? 0.018 * S : -0.016 * S),
            pAxonEnd[2] + vDir.z * td.len * 0.52
        ];
        const tp2 = [
            pAxonEnd[0] + vDir.x * td.len,
            pAxonEnd[1] + vDir.y * td.len,
            pAxonEnd[2] + vDir.z * td.len
        ];
        const termGeo = makeTaperedTube([tp0, tp1, tp2], [0.016 * S, 0.011 * S, 0.008 * S], 10, 8, { capEnds: true });
        animGroup.add(makeMesh(`neuron_axon_terminal_${tIdx + 1}`, termGeo, matSoma));

        const bouton = makeMesh(`neuron_synaptic_bouton_${tIdx + 1}`, boutonGeo, matMyelin);
        bouton.position.set(tp2[0], tp2[1], tp2[2]);
        bouton.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), vDir);
        animGroup.add(bouton);

        const vesicle = makeMesh(`neuron_synapse_vesicle_${tIdx + 1}`, vesicleGeo, matGlow, false);
        vesicle.position.set(
            tp2[0] + vDir.x * L.rBouton * 0.92,
            tp2[1] + vDir.y * L.rBouton * 0.92,
            tp2[2] + vDir.z * L.rBouton * 0.92
        );
        animGroup.add(vesicle);
    }
    boutonGeo.dispose();
    vesicleGeo.dispose();

    // 8. Clinical Lab Showcase Pedestal & Telemetry Plaque (when hasPedestal === true)
    if (hasPedestal) {
        const plinthCenterX = -0.04 * S;
        const plinth = markNamedPart(makeMesh('neuron_lab_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, 2.6), matPlinth));
        plinth.position.set(plinthCenterX, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const plinthStep = makeMesh('neuron_plinth_top_step', makeRoundedBox(L.plinthW - 0.06 * S, L.plinthStepH, L.plinthD - 0.05 * S, 0.012 * S, 2, roleProfile.smoothness), matMetal);
        plinthStep.position.set(plinthCenterX, L.plinthH + L.plinthStepH * 0.5, 0);
        animGroup.add(plinthStep);

        const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`neuron_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(plinthCenterX + sx * (L.plinthW * 0.42), 0.012 * S, sz * (L.plinthD * 0.39));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Rear clinical vent recess for BACK 3/4 inspection
        const rearVent = makeMesh('neuron_plinth_rear_vent', makeRecessedPanel(L.plinthW * 0.44, L.plinthH * 0.54, 0.032 * S, 0.022 * S, 0.020 * S, 0.005 * S), matMetal);
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(plinthCenterX, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.006 * S);
        animGroup.add(rearVent);

        // Front telemetry spec plaque (mounted on plinth bounds with zero burial)
        const plaqueHousing = markNamedPart(makeMesh('neuron_spec_plaque_bezel', makeRoundedBox(0.36 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_neuron_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#101620';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F0F6FC';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('NEURON · MULTIPOLAR', 28, 56, 310);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 20px monospace';
            ctx2d.fillText('SOMA · MYELIN · SYNAPSE', 28, 102, 310);
            // Action potential spike waveform
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            ctx2d.moveTo(354, 104);
            ctx2d.lineTo(384, 104);
            ctx2d.lineTo(398, 118);
            ctx2d.lineTo(416, 30);
            ctx2d.lineTo(432, 128);
            ctx2d.lineTo(448, 104);
            ctx2d.lineTo(484, 104);
            ctx2d.stroke();
        }, {
            width: 512, height: 152, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('neuron_spec_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.066 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Twin brushed-steel support struts + machined collars (embedded at both ends)
        const collarGeo = makeLatheProfile([
            [0, 0], [0.038 * S, 0], [0.036 * S, 0.014 * S], [0.022 * S, 0.024 * S], [0, 0.024 * S]
        ], 14);
        const cradleGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.044 * S, 0.026 * S], [0.048 * S, 0.036 * S], [0, 0.028 * S]
        ], 14);

        const somaStrutTopY = L.neuronY - L.rSoma * 0.80;
        makeStrutBetween('neuron_support_strut_soma', [L.somaX, L.plinthTopY, 0], [L.somaX, somaStrutTopY, 0], [0.014 * S, 0.012 * S], matMetal, {
            embedA: 0.022 * S, embedB: 0.026 * S, radialSeg: 10, parent: animGroup
        });
        const somaBaseCollar = makeMesh('neuron_soma_strut_base', collarGeo, matMetal);
        somaBaseCollar.position.set(L.somaX, L.plinthTopY - 0.004 * S, 0);
        const somaCradle = makeMesh('neuron_soma_cradle_cup', cradleGeo, matMetal);
        somaCradle.position.set(L.somaX, somaStrutTopY - 0.022 * S, 0);
        animGroup.add(somaBaseCollar, somaCradle);

        const tAxonSup = tStartMyelin + Math.floor(myelinCount * 0.5) * tStep;
        const pSup = evalAxonPt(tAxonSup);
        makeStrutBetween('neuron_support_strut_axon', [pSup[0], L.plinthTopY, pSup[2]], [pSup[0], pSup[1], pSup[2]], [0.012 * S, 0.010 * S], matMetal, {
            embedA: 0.022 * S, embedB: 0.014 * S, radialSeg: 10, parent: animGroup
        });
        const axonBaseCollar = makeMesh('neuron_axon_strut_base', collarGeo, matMetal);
        axonBaseCollar.position.set(pSup[0], L.plinthTopY - 0.004 * S, pSup[2]);
        const axonClamp = makeMesh('neuron_axon_strut_clamp', new THREE.TorusGeometry(L.rAxon * 1.25, 0.007 * S, 8, 14), matMetal);
        axonClamp.position.set(pSup[0], pSup[1], pSup[2]);
        axonClamp.quaternion.setFromUnitVectors(fwdZ, evalAxonTangent(tAxonSup));
        animGroup.add(axonBaseCollar, axonClamp);

        collarGeo.dispose();
        cradleGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.neuronY + L.rSoma + 0.24 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('synapse_fx', animGroup, [pAxonEnd[0] + 0.22 * S, pAxonEnd[1], pAxonEnd[2]], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_neuron_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}