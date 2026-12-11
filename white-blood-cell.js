// Asset: white_blood_cell | Pack: science_edu | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'white_blood_cell',
    name: 'White Blood Cell (Leukocyte)',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'biological_cell', 'orbital_icon'],
    sceneTags: ['biology', 'medical', 'science', 'leukocyte', 'cell', 'microscopic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_pearl', options: ['clinical_pearl', 'fluorescent_cyan', 'macrophage_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pseudopodReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.35, step: 0.05 },
        villiCount: { type: 'number', group: 'structure', default: 14, min: 8, max: 20, step: 2 },
        hasAntibodyRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Pearl Neutrophil', values: { colorway: 'clinical_pearl', accentColor: '', pseudopodReach: 1.0, villiCount: 14, hasAntibodyRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Resting Lymphocyte', values: { colorway: 'clinical_pearl', accentColor: '', pseudopodReach: 0.75, villiCount: 8, hasAntibodyRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Active Macrophage', values: { colorway: 'macrophage_amber', accentColor: '', pseudopodReach: 1.3, villiCount: 20, hasAntibodyRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Fluorescence Microscopy', values: { colorway: 'fluorescent_cyan', accentColor: '#00E5FF', pseudopodReach: 1.05, villiCount: 16, hasAntibodyRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Phagocyte', values: { colorway: 'macrophage_amber', accentColor: '#FF9E2C', pseudopodReach: 1.2, villiCount: 12, hasAntibodyRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['red_blood_cell', 'bacteriophage_virus', 'dna_double_helix', 'antibody_immunoglobulin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, makeSmoothBlob, makeRoundedBox,
        makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_pearl', 'fluorescent_cyan', 'macrophage_amber'], 'clinical_pearl');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pseudopodReach = clamp(options.pseudopodReach, 0.7, 1.35, 1.0);
    const villiCount = clampInt(options.villiCount, 8, 20, 14);
    const hasAntibodyRing = options.hasAntibodyRing !== undefined ? Boolean(options.hasAntibodyRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pseudopodReach, villiCount, hasAntibodyRing, nightMode, scale: S });

    const PALETTES = {
        clinical_pearl: {
            membrane: '#D8F1FF',
            cytoplasm: '#DCE6F2',
            villi: '#F5F8FC',
            nucleus: '#5C4B9E',
            nucleusGlow: '#7C6CE0',
            receptor: '#B8C4D0',
            granule: '#8C6B8E',
            glow: '#00E5FF'
        },
        fluorescent_cyan: {
            membrane: '#9EEAFF',
            cytoplasm: '#244A68',
            villi: '#DDF6FF',
            nucleus: '#2F6FD6',
            nucleusGlow: '#00E5FF',
            receptor: '#8FD3F4',
            granule: '#3B8C8C',
            glow: '#00E5FF'
        },
        macrophage_amber: {
            membrane: '#FFF0D8',
            cytoplasm: '#E6D6C3',
            villi: '#FFF6E5',
            nucleus: '#8C3B58',
            nucleusGlow: '#FF3B6B',
            receptor: '#D4A24C',
            granule: '#9C6B3F',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_pearl;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        rOuter: 0.44 * S,
        rInner: 0.36 * S,
        rNucleus: 0.125 * S,
        rVillusBase: 0.044 * S,
        rVillusTip: 0.026 * S,
        villusLen: 0.14 * pseudopodReach * S,
        rRing: 0.62 * S,
        rGranule: 0.036 * S,
        villiCount,
        hasAntibodyRing
    });

    const matMembrane = makeMat('mat_wbc_membrane', 'glass_clear', {
        color: pal.membrane, roughness: 0.12, metalness: 0.04,
        transparent: true, opacity: 0.30, depthWrite: false,
        side: THREE.FrontSide, clearcoat: 0.85, clearcoatRoughness: 0.10,
        transparentLayer: 'outer'
    });
    const matCytoplasm = makeMat('mat_wbc_cytoplasm', 'organic_skin', {
        color: pal.cytoplasm, roughness: 0.76, metalness: 0.02,
        microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matVilli = makeMat('mat_wbc_pseudopod', 'primary_surface', {
        color: pal.villi, roughness: 0.44, metalness: 0.04,
        aoMode: 'warm'
    });
    const matNucleus = makeMat('mat_wbc_nucleus', 'secondary_trim', {
        color: pal.nucleus, roughness: 0.56, metalness: 0.06,
        microKind: 'leather',
        emissive: pal.nucleusGlow, emissiveIntensity: nightMode ? 0.85 : 0.14,
        dayEmissive: pal.nucleusGlow, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.nucleusGlow, nightEmissiveIntensity: 0.85
    });
    const matReceptor = makeMat('mat_wbc_receptor', 'metal_hardware', {
        color: pal.receptor, roughness: 0.24, metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matGranule = makeMat('mat_wbc_granule', 'stone_mineral', {
        color: pal.granule, roughness: 0.86, metalness: 0.02,
        microKind: 'cork'
    });
    const matCoreGlow = makeMat('mat_wbc_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_pearl;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wbc_membrane) matByName.mat_wbc_membrane.color.set(p.membrane);
        if (matByName.mat_wbc_cytoplasm) matByName.mat_wbc_cytoplasm.color.set(p.cytoplasm);
        if (matByName.mat_wbc_pseudopod) matByName.mat_wbc_pseudopod.color.set(p.villi);
        if (matByName.mat_wbc_receptor) matByName.mat_wbc_receptor.color.set(p.receptor);
        if (matByName.mat_wbc_granule) matByName.mat_wbc_granule.color.set(p.granule);
        if (matByName.mat_wbc_nucleus) {
            matByName.mat_wbc_nucleus.color.set(p.nucleus);
            setDayEmissive(matByName.mat_wbc_nucleus, p.nucleusGlow, 0.14);
            setNightEmissive(matByName.mat_wbc_nucleus, p.nucleusGlow, 0.85);
        }
        if (matByName.mat_wbc_core_glow) {
            matByName.mat_wbc_core_glow.color.set(g);
            setDayEmissive(matByName.mat_wbc_core_glow, g, 0.38);
            setNightEmissive(matByName.mat_wbc_core_glow, g, 1.50);
        }
    });

    const cortexSpecs = [
        { name: 'wbc_cortex_lobe_back', pos: [0, 0.02 * S, -0.15 * S], r: L.rInner * 0.72, sx: 1.18, sy: 1.06, sz: 0.82, seed: 11 },
        { name: 'wbc_cortex_lobe_bot', pos: [0, -0.17 * S, -0.02 * S], r: L.rInner * 0.66, sx: 1.14, sy: 0.76, sz: 1.05, seed: 23 },
        { name: 'wbc_cortex_lobe_l', pos: [0.17 * S, 0.04 * S, -0.05 * S], r: L.rInner * 0.62, sx: 0.84, sy: 1.04, sz: 1.02, seed: 37 },
        { name: 'wbc_cortex_lobe_r', pos: [-0.17 * S, 0.03 * S, -0.04 * S], r: L.rInner * 0.62, sx: 0.86, sy: 1.02, sz: 1.00, seed: 53 }
    ];
    for (const c of cortexSpecs) {
        const geo = makeSmoothBlob(c.r, {
            wSeg: lodSeg(16, 10), hSeg: lodSeg(12, 8),
            amp: 0.10, freq: 2.2, scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz, seed: c.seed
        });
        const mesh = markNamedPart(makeMesh(c.name, geo, matCytoplasm));
        mesh.position.set(c.pos[0], c.pos[1], c.pos[2]);
        animGroup.add(mesh);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0.02 * S, 0.03 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.65 }
    }));

    const lobeCoords = [
        [-0.105 * S, 0.075 * S, 0.03 * S],
        [0.11 * S, 0.055 * S, 0.01 * S],
        [0.005 * S, -0.085 * S, 0.055 * S]
    ];
    for (const [idx, pos] of lobeCoords.entries()) {
        const lobeGeo = makeSmoothBlob(L.rNucleus, {
            wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8),
            amp: 0.12, freq: 2.6, scaleX: 1.12, scaleY: 0.94, scaleZ: 0.92, seed: 71 + idx * 17
        });
        const lobeMesh = markNamedPart(makeMesh(`wbc_nucleus_lobe_${idx + 1}`, lobeGeo, matNucleus));
        lobeMesh.position.set(pos[0], pos[1], pos[2]);
        corePivot.add(lobeMesh);
    }

    const bridgePairs = [
        [lobeCoords[0], [0, 0.095 * S, 0.015 * S], lobeCoords[1]],
        [lobeCoords[1], [0.075 * S, -0.02 * S, 0.045 * S], lobeCoords[2]]
    ];
    for (const [idx, pts] of bridgePairs.entries()) {
        const bGeo = makeTaperedTube(pts, [0.036 * S, 0.022 * S, 0.036 * S], lodSeg(10, 6), lodSeg(8, 6), { capEnds: true });
        corePivot.add(makeMesh(`wbc_chromatin_bridge_${idx + 1}`, bGeo, matNucleus));
    }

    const centrosomeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
    const centrosome = markNamedPart(makeMesh('wbc_centrosome_core', centrosomeGeo, matCoreGlow, false));
    centrosome.position.set(0, 0.005 * S, 0.06 * S);
    corePivot.add(centrosome);

    const erPts = [];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const ang = -0.6 + t * Math.PI * 1.45;
        const rad = 0.205 * S + Math.sin(t * Math.PI * 3) * 0.018 * S;
        erPts.push([Math.cos(ang) * rad, Math.sin(t * Math.PI * 2) * 0.075 * S, Math.sin(ang) * rad * 0.65 - 0.02 * S]);
    }
    const erGeo = makeTaperedTube(erPts, 0.018 * S, lodSeg(18, 10), lodSeg(6, 5), {
        profile: 'ribbon', aspect: 1.6, normalHint: [0, 1, 0], capEnds: true
    });
    corePivot.add(makeMesh('wbc_endoplasmic_reticulum', erGeo, matReceptor));

    const mitoProfile = [
        [0, -0.055 * S], [0.024 * S, -0.042 * S], [0.030 * S, 0],
        [0.024 * S, 0.042 * S], [0, 0.055 * S]
    ];
    const mitoGeo = makeLatheProfile(mitoProfile, lodSeg(10, 6));
    const mitoTransforms = [
        { pos: [0.19 * S, -0.10 * S, 0.14 * S], rot: [0.4, 0.3, 0.9] },
        { pos: [-0.18 * S, -0.11 * S, 0.13 * S], rot: [-0.3, 0.5, -0.8] },
        { pos: [0.02 * S, 0.21 * S, 0.09 * S], rot: [0.2, 0.2, 1.45] }
    ];
    for (const [idx, m] of mitoTransforms.entries()) {
        const mito = makeMesh(`wbc_mitochondrion_${idx + 1}`, mitoGeo, matGranule);
        mito.position.set(m.pos[0], m.pos[1], m.pos[2]);
        mito.rotation.set(m.rot[0], m.rot[1], m.rot[2]);
        animGroup.add(mito);
    }
    mitoGeo.dispose();

    const granuleGeo = makeSmoothBlob(L.rGranule, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.08, freq: 2.0, seed: 99 });
    const granulePositions = [
        [0.14 * S, 0.17 * S, 0.16 * S],
        [-0.16 * S, 0.15 * S, 0.15 * S],
        [0.21 * S, -0.02 * S, 0.12 * S],
        [-0.21 * S, -0.03 * S, 0.11 * S],
        [0.09 * S, -0.19 * S, 0.14 * S],
        [-0.10 * S, -0.18 * S, 0.15 * S]
    ];
    for (const [idx, gp] of granulePositions.entries()) {
        const gMesh = makeMesh(`wbc_lysosome_${idx + 1}`, granuleGeo, idx % 2 === 0 ? matCoreGlow : matGranule, idx % 2 !== 0);
        gMesh.position.set(gp[0], gp[1], gp[2]);
        animGroup.add(gMesh);
    }
    granuleGeo.dispose();

    const membraneGeo = makeSmoothBlob(L.rOuter, {
        wSeg: lodSeg(24, 14), hSeg: lodSeg(18, 10),
        amp: 0.075, freq: 2.4, scaleX: 1.03, scaleY: 0.98, scaleZ: 1.02, seed: 108
    });
    const membraneMesh = markNamedPart(makeMesh('wbc_plasma_membrane', membraneGeo, matMembrane, false));
    animGroup.add(membraneMesh);

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const collarGeo = new THREE.TorusGeometry(L.rVillusBase * 0.92, 0.011 * S, 6, lodSeg(12, 8));
    const upAxis = new THREE.Vector3(0, 0, 1);
    for (let i = 0; i < L.villiCount; i++) {
        const yUnit = 1 - (i / Math.max(1, L.villiCount - 1)) * 2;
        const rSlice = Math.sqrt(Math.max(0, 1 - yUnit * yUnit));
        const theta = goldenAngle * i + 0.45;
        const dx = Math.cos(theta) * rSlice;
        const dy = yUnit;
        const dz = Math.sin(theta) * rSlice;
        if (dz > 0.72 && Math.abs(dx) < 0.45 && Math.abs(dy) < 0.45) continue;

        const dir = new THREE.Vector3(dx, dy, dz).normalize();
        const side = new THREE.Vector3(-dir.z, 0, dir.x);
        if (side.lengthSq() < 0.01) side.set(1, 0, 0);
        side.normalize();

        const startR = L.rInner * 0.78;
        const midR = L.rOuter + L.villusLen * 0.48;
        const endR = L.rOuter + L.villusLen * (0.86 + ((i % 3) * 0.14));
        const bend = ((i % 2 === 0 ? 1 : -1) * 0.032 * S);

        const p0 = [dir.x * startR, dir.y * startR, dir.z * startR];
        const p1 = [dir.x * midR + side.x * bend, dir.y * midR + side.y * bend, dir.z * midR + side.z * bend];
        const p2 = [dir.x * endR + side.x * bend * 0.4, dir.y * endR + side.y * bend * 0.4, dir.z * endR + side.z * bend * 0.4];

        const vGeo = makeTaperedTube([p0, p1, p2], [L.rVillusBase, L.rVillusBase * 0.68, L.rVillusTip * 1.18], lodSeg(8, 5), lodSeg(7, 5), { capEnds: true });
        animGroup.add(makeMesh(`wbc_microvillus_${i + 1}`, vGeo, matVilli));

        if (i % 2 === 0) {
            const collar = makeMesh(`wbc_receptor_collar_${i + 1}`, collarGeo, matReceptor);
            const cR = L.rOuter * 0.96;
            collar.position.set(dir.x * cR, dir.y * cR, dir.z * cR);
            collar.quaternion.setFromUnitVectors(upAxis, dir);
            animGroup.add(collar);
        }
    }
    collarGeo.dispose();

    const heroArmSpecs = [
        {
            name: 'wbc_phagocytic_arm_r',
            pts: [
                [-0.24 * S, 0.10 * S, 0.06 * S],
                [-0.44 * S, 0.22 * S, 0.14 * S],
                [-0.50 * S - 0.06 * pseudopodReach * S, 0.30 * S, 0.24 * S]
            ]
        },
        {
            name: 'wbc_phagocytic_arm_l',
            pts: [
                [0.24 * S, -0.08 * S, -0.08 * S],
                [0.44 * S, -0.14 * S, -0.18 * S],
                [0.52 * S + 0.05 * pseudopodReach * S, -0.10 * S, -0.26 * S]
            ]
        }
    ];
    for (const arm of heroArmSpecs) {
        const armGeo = makeTaperedTube(arm.pts, [0.082 * S, 0.062 * S, 0.074 * S], lodSeg(10, 6), lodSeg(9, 6), { capEnds: true });
        animGroup.add(markNamedPart(makeMesh(arm.name, armGeo, matVilli)));
    }

    const podPos = [0, -L.rOuter * 0.72, L.rOuter * 0.86];
    makeStrutBetween('wbc_telemetry_strut', [0, -L.rInner * 0.62, L.rInner * 0.36], podPos, [0.022 * S, 0.018 * S], matReceptor, {
        embed: 0.018 * S, radialSeg: 8, parent: animGroup
    });
    const telemetryPod = markNamedPart(makeMesh('wbc_telemetry_pod', makeRoundedBox(0.30 * S, 0.095 * S, 0.048 * S, 0.014 * S, 2, roleProfile.smoothness), matReceptor));
    telemetryPod.position.set(podPos[0], podPos[1], podPos[2]);
    animGroup.add(telemetryPod);

    const matBioDecal = makeCanvasDecal('mat_wbc_bio_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1724';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 30, 16, h - 60);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('LEUKOCYTE CD45+', 62, 74, w - 90);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('IMMUNE DEFENSE // ACTIVE', 62, 122, w - 90);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('wbc_telemetry_screen', telemetryPod, matBioDecal, [0.255 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    if (L.hasAntibodyRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, 0, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.7 }
        }));
        const ringOffset = makeOffsetGroup(ringPivot, 'antibody_ring_offset', { rot: [0.38, 0, -0.22] });

        const trackGeo = new THREE.TorusGeometry(L.rRing, 0.014 * S, 8, lodSeg(32, 18));
        const trackMesh = makeMesh('wbc_antibody_track', trackGeo, matReceptor, false);
        trackMesh.rotation.x = Math.PI * 0.5;
        trackMesh.userData.allowFloat = true;
        ringOffset.add(trackMesh);
        trackGeo.dispose();

        const stemGeo = makeRoundedBox(0.022 * S, 0.072 * S, 0.022 * S, 0.006 * S, 2, 2.4);
        const armGeo = makeRoundedBox(0.018 * S, 0.056 * S, 0.018 * S, 0.005 * S, 2, 2.4);
        const tipGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        for (let k = 0; k < 3; k++) {
            const ang = (k / 3) * Math.PI * 2 + 0.4;
            const abGroup = new THREE.Group();
            abGroup.name = `wbc_antibody_${k + 1}`;
            abGroup.position.set(Math.cos(ang) * L.rRing, 0, Math.sin(ang) * L.rRing);
            abGroup.rotation.y = -ang;
            ringOffset.add(abGroup);

            const stem = makeMesh(`wbc_ab_stem_${k + 1}`, stemGeo, matReceptor, false);
            stem.position.set(0, 0.026 * S, 0);
            stem.userData.allowFloat = true;
            abGroup.add(stem);

            for (const sx of [-1, 1]) {
                const prong = makeMesh(`wbc_ab_arm_${k + 1}_${sx > 0 ? 'l' : 'r'}`, armGeo, matVilli, false);
                prong.position.set(sx * 0.020 * S, 0.072 * S, 0);
                prong.rotation.z = -sx * 0.55;
                prong.userData.allowFloat = true;
                abGroup.add(prong);

                const tip = makeMesh(`wbc_ab_tip_${k + 1}_${sx > 0 ? 'l' : 'r'}`, tipGeo, matCoreGlow, false);
                tip.position.set(sx * 0.036 * S, 0.098 * S, 0);
                tip.userData.allowFloat = true;
                abGroup.add(tip);
            }
        }
        stemGeo.dispose();
        armGeo.dispose();
        tipGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.rOuter + 0.24 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('receptor_top', animGroup, [0, L.rOuter + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_wbc_main', type: 'sphere', parentNode: animGroup, layer: 'prop' });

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