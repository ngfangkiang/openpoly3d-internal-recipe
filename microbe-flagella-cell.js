// Asset: microbe_flagella_cell | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Translucent vinyl-chibi flagellated microbe with internal organelles, rotary basal body & skinned flagella.
// Archetype: creature_mount (aquatic_flyer) | Pivot: center (locked) | Forward: +Z

export const meta = {
    id: 'microbe_flagella_cell',
    name: 'Microbe Flagella Cell',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'bioluminescent_organelle'],
    sceneTags: ['microbe', 'cell', 'flagella', 'bacteria', 'protist', 'microscopic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bio_cyan', options: ['bio_cyan', 'chloroplast_green', 'crimson_pathogen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.12, min: 0.90, max: 1.38, step: 0.12 },
        flagellaLength: { type: 'number', group: 'proportion', default: 0.92, min: 0.65, max: 1.25, step: 0.15 },
        flagellaStyle: { type: 'select', group: 'structure', default: 'triple_whip', options: ['triple_whip', 'single_whip', 'cilia_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Flagellate Swimmer', values: { colorway: 'bio_cyan', accentColor: '', bodyLength: 1.12, flagellaLength: 0.92, flagellaStyle: 'triple_whip', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Streamlined Bacillus', values: { colorway: 'chloroplast_green', accentColor: '', bodyLength: 0.90, flagellaLength: 0.65, flagellaStyle: 'single_whip', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Apex Ciliated Pathogen', values: { colorway: 'crimson_pathogen', accentColor: '', bodyLength: 1.38, flagellaLength: 1.25, flagellaStyle: 'cilia_crown', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Culture', values: { colorway: 'bio_cyan', accentColor: '#00E5FF', bodyLength: 1.12, flagellaLength: 0.98, flagellaStyle: 'triple_whip', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Euglena Chloroplast', values: { colorway: 'chloroplast_green', accentColor: '#FF9E2C', bodyLength: 1.24, flagellaLength: 1.10, flagellaStyle: 'cilia_crown', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['amoeba_pseudopod_cell', 'bacteriophage_virus_drone', 'paramecium_cilia_swimmer', 'petri_dish_biolab_stage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeLatheProfile, makeBeveledExtrude, makeCogPoints,
        makeSmoothBlob, makeTaperedTube, makeCurvedPatch, makeFaceted,
        buildCreatureTail, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bio_cyan', 'chloroplast_green', 'crimson_pathogen'], 'bio_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.90, 1.38, 1.12);
    const flagellaLength = clamp(options.flagellaLength, 0.65, 1.25, 0.92);
    const flagellaStyle = pick(options.flagellaStyle, ['triple_whip', 'single_whip', 'cilia_crown'], 'triple_whip');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, flagellaLength, flagellaStyle, nightMode, scale: S });

    const PALETTES = {
        bio_cyan: { cyto: '#2FA4B8', membrane: '#8FD3F4', organelle: '#E69B3A', flagellum: '#56C8D8', basal: '#3B6E8C', glow: '#00E5FF' },
        chloroplast_green: { cyto: '#3B8C5A', membrane: '#9CE6B4', organelle: '#D4A24C', flagellum: '#6CD48B', basal: '#2E5E42', glow: '#FF9E2C' },
        crimson_pathogen: { cyto: '#A63348', membrane: '#F498A8', organelle: '#E69B3A', flagellum: '#D95D6E', basal: '#5E2434', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.bio_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        bodyRx: 0.25 * S,
        bodyRy: 0.24 * S,
        flagellaLen: flagellaLength * S,
        rNucleus: 0.105 * S,
        rPore: 0.032 * S,
        rCollar: 0.095 * S
    });

    const matCyto = makeMat('mat_cell_cytoplasm', 'organic_skin', {
        color: pal.cyto, roughness: 0.46, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matMembrane = makeMat('mat_cell_membrane', 'glass_clear', {
        color: pal.membrane, roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.34, depthWrite: false, transparentLayer: 'outer'
    });
    const matOrganelle = makeMat('mat_cell_organelle', 'secondary_trim', {
        color: pal.organelle, roughness: 0.38, metalness: 0.06
    });
    const matFlagellum = makeMat('mat_cell_flagellum', 'cloth_accent', {
        color: pal.flagellum, roughness: 0.56, metalness: 0.03
    });
    const matBasal = makeMat('mat_cell_basal', 'stone_mineral', {
        color: pal.basal, roughness: 0.74, metalness: 0.04, microKind: 'cork'
    });
    const matProtein = makeMat('mat_cell_protein', 'metal_hardware', {
        color: '#FFF6E5', roughness: 0.28, metalness: 0.45
    });
    const matCavity = makeMat('mat_cell_cavity', 'organic_skin', {
        color: '#162432', roughness: 0.84, metalness: 0.0
    });
    const matGlow = makeMat('mat_cell_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bio_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cell_cytoplasm) matByName.mat_cell_cytoplasm.color.set(p.cyto);
        if (matByName.mat_cell_membrane) matByName.mat_cell_membrane.color.set(p.membrane);
        if (matByName.mat_cell_organelle) matByName.mat_cell_organelle.color.set(p.organelle);
        if (matByName.mat_cell_flagellum) matByName.mat_cell_flagellum.color.set(p.flagellum);
        if (matByName.mat_cell_basal) matByName.mat_cell_basal.color.set(p.basal);
        if (matByName.mat_cell_glow) {
            matByName.mat_cell_glow.color.set(g);
            setDayEmissive(matByName.mat_cell_glow, g, 0.42);
            setNightEmissive(matByName.mat_cell_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-40, 40], z: [-30, 30] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.bodyRx, L.bodyRy, 0.92, 0.78, 0.015 * S, {
        dorsalRidge: 0.04, sternalKeel: 0.04
    });
    const innerSpec = createCreatureTorsoSpec(L.len * 0.84, L.bodyRx * 0.76, L.bodyRy * 0.76, 0.90, 0.76, 0.012 * S, {
        dorsalRidge: 0.02, sternalKeel: 0.02
    });

    const cytoGeo = innerSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 });
    const cytoMesh = markNamedPart(makeMesh('cell_cytoplasm_core', cytoGeo, matCyto));
    bodyPivot.add(cytoMesh);
    cytoGeo.dispose();

    const membraneGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 18 });
    const membraneMesh = markNamedPart(makeMesh('cell_membrane_outer', membraneGeo, matMembrane, false));
    bodyPivot.add(membraneMesh);
    membraneGeo.dispose();

    // Internal Asymmetric Organelles (Nucleus, Mitochondria, Vacuoles, Golgi)
    const nucPos = [0.028 * S, 0.024 * S, 0.08 * S];
    const nucGeo = makeSmoothBlob(L.rNucleus, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.2, scaleX: 1.05, scaleY: 0.95, scaleZ: 1.15, seed: 11 });
    const nucMesh = markNamedPart(makeMesh('cell_nucleus_core', nucGeo, matOrganelle));
    nucMesh.position.set(nucPos[0], nucPos[1], nucPos[2]);
    bodyPivot.add(nucMesh);
    nucGeo.dispose();

    const nucleolusGeo = makeFaceted(new THREE.OctahedronGeometry(L.rNucleus * 0.42, 1));
    const nucleolusMesh = makeMesh('cell_nucleolus', nucleolusGeo, matGlow, false);
    nucleolusMesh.position.set(nucPos[0] + 0.018 * S, nucPos[1] + 0.014 * S, nucPos[2] + 0.022 * S);
    bodyPivot.add(nucleolusMesh);
    nucleolusGeo.dispose();

    const nucRingPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        nucRingPts.push([Math.cos(a) * L.rNucleus * 1.12, Math.sin(a) * L.rNucleus * 0.35, Math.sin(a) * L.rNucleus * 1.12]);
    }
    const nucRingGeo = makeTaperedTube(nucRingPts, 0.014 * S, 16, 6, { closed: true });
    const nucRing = makeMesh('cell_nuclear_ring', nucRingGeo, matProtein);
    nucRing.position.set(nucPos[0], nucPos[1], nucPos[2]);
    nucRing.rotation.set(0.35, 0.25, -0.2);
    bodyPivot.add(nucRing);
    nucRingGeo.dispose();

    const mitoConfigs = [
        { pos: [-0.085 * S, 0.045 * S, -0.06 * S], rot: [0.3, 0.5, 0.2], len: 0.14 * S },
        { pos: [0.088 * S, -0.055 * S, -0.14 * S], rot: [-0.25, -0.4, 0.35], len: 0.12 * S },
        { pos: [-0.065 * S, -0.068 * S, 0.16 * S], rot: [0.4, -0.6, -0.15], len: 0.11 * S }
    ];
    for (const [idx, cfg] of mitoConfigs.entries()) {
        const halfM = cfg.len * 0.5;
        const mGeo = makeTaperedTube(
            [[0, -0.012 * S, -halfM], [0.018 * S, 0.010 * S, 0], [0, -0.012 * S, halfM]],
            [0.020 * S, 0.032 * S, 0.020 * S], 10, 8
        );
        const mMesh = makeMesh(`cell_mito_${idx + 1}`, mGeo, matOrganelle);
        mMesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
        mMesh.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
        bodyPivot.add(mMesh);
        mGeo.dispose();
    }

    const vacConfigs = [
        { pos: [-0.06 * S, 0.075 * S, 0.18 * S], r: 0.036 * S },
        { pos: [0.095 * S, 0.052 * S, -0.02 * S], r: 0.030 * S },
        { pos: [-0.04 * S, -0.05 * S, -0.22 * S], r: 0.034 * S },
        { pos: [0.055 * S, 0.062 * S, -0.24 * S], r: 0.026 * S }
    ];
    for (const [idx, vc] of vacConfigs.entries()) {
        const vGeo = makeSmoothBlob(vc.r, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.0, seed: 30 + idx });
        const vMesh = makeMesh(`cell_vacuole_${idx + 1}`, vGeo, matFlagellum);
        vMesh.position.set(vc.pos[0], vc.pos[1], vc.pos[2]);
        bodyPivot.add(vMesh);
        vGeo.dispose();
    }

    for (let i = 0; i < 3; i++) {
        const gGeo = makeCurvedPatch((0.12 - i * 0.02) * S, 0.042 * S, 0.014 * S, 5.2, 0.8, { segX: 8, segY: 4, oval: 0.7 });
        const gMesh = makeMesh(`cell_golgi_${i + 1}`, gGeo, matProtein);
        gMesh.position.set(-0.02 * S, 0.055 * S - i * 0.012 * S, -0.08 * S - i * 0.042 * S);
        gMesh.rotation.set(0.32, 0.18, -0.12);
        bodyPivot.add(gMesh);
        gGeo.dispose();
    }

    // Anterior Cytostome & Asymmetric Eyespot (head_pivot)
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.01 * S, L.halfL - 0.05 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-28, 28], z: [-15, 15] }
    }));

    const capGeo = makeLatheProfile([
        [0, -0.04 * S], [0.135 * S, -0.03 * S], [0.148 * S, 0.025 * S],
        [0.115 * S, 0.085 * S], [0.068 * S, 0.125 * S], [0, 0.138 * S]
    ], 16);
    const anteriorCap = markNamedPart(makeMesh('cell_anterior_cap', capGeo, matCyto));
    anteriorCap.rotation.x = Math.PI * 0.5;
    headPivot.add(anteriorCap);
    capGeo.dispose();

    const oralRimGeo = makeLatheProfile([
        [0, -0.015 * S], [0.058 * S, -0.015 * S], [0.068 * S, 0.012 * S],
        [0.054 * S, 0.026 * S], [0.034 * S, 0.016 * S], [0, 0.008 * S]
    ], 14);
    const oralRim = makeMesh('cell_oral_rim', oralRimGeo, matBasal);
    oralRim.rotation.x = Math.PI * 0.5;
    oralRim.position.set(0, -0.018 * S, 0.115 * S);
    headPivot.add(oralRim);
    oralRimGeo.dispose();

    const cavityGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 0.85, scaleZ: 0.55, seed: 5 });
    const cavityMesh = makeMesh('cell_oral_cavity', cavityGeo, matCavity);
    cavityMesh.position.set(0, -0.018 * S, 0.132 * S);
    headPivot.add(cavityMesh);
    cavityGeo.dispose();

    const eyeRingGeo = makeLatheProfile([
        [0, -0.012 * S], [0.042 * S, -0.012 * S], [0.048 * S, 0.008 * S],
        [0.038 * S, 0.016 * S], [0, 0.012 * S]
    ], 12);
    const eyeRing = makeMesh('cell_eyespot_ring', eyeRingGeo, matProtein);
    eyeRing.position.set(0.058 * S, 0.058 * S, 0.072 * S);
    eyeRing.rotation.set(0.72, 0.58, 0);
    headPivot.add(eyeRing);
    eyeRingGeo.dispose();

    const eyeLensGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.72, seed: 7 });
    const eyeLens = makeMesh('cell_eyespot_lens', eyeLensGeo, matGlow, false);
    eyeLens.position.set(0.068 * S, 0.068 * S, 0.084 * S);
    headPivot.add(eyeLens);
    eyeLensGeo.dispose();

    // Helical Pellicle Membrane Ribs (4-view silhouette texture)
    for (let r = 0; r < 4; r++) {
        const baseAng = (r * Math.PI * 0.5) + 0.35;
        const ribPts = [];
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const zVal = L.halfL * (0.68 - t * 1.36);
            const ang = baseAng + t * 0.85;
            ribPts.push(torsoSpec.evalSurfaceAt(zVal, ang, -0.002 * S));
        }
        const ribGeo = makeTaperedTube(ribPts, [0.008 * S, 0.014 * S, 0.015 * S, 0.015 * S, 0.014 * S, 0.012 * S, 0.008 * S], 14, 6, { profile: 'd_trim' });
        bodyPivot.add(makeMesh(`cell_pellicle_rib_${r + 1}`, ribGeo, matFlagellum));
        ribGeo.dispose();
    }

    // Embedded Transmembrane Protein Channel Pores
    const poreAnchors = [
        { z: L.halfL * 0.38, ang: 0.35, glow: true },
        { z: L.halfL * 0.14, ang: -0.95, glow: false },
        { z: -L.halfL * 0.12, ang: 1.15, glow: true },
        { z: -L.halfL * 0.36, ang: -0.45, glow: false },
        { z: L.halfL * 0.22, ang: 2.35, glow: false },
        { z: -L.halfL * 0.25, ang: -2.25, glow: false }
    ];
    for (const [idx, pa] of poreAnchors.entries()) {
        const fr = torsoSpec.evalSurfaceFrameAt(pa.z, pa.ang, -0.012 * S);
        const pGeo = makeLatheProfile([
            [0, -0.012 * S], [L.rPore * 0.88, -0.012 * S], [L.rPore, 0.010 * S],
            [L.rPore * 0.72, 0.022 * S], [L.rPore * 0.35, 0.014 * S], [0, 0.008 * S]
        ], 10);
        const pore = makeMesh(`cell_pore_${idx + 1}`, pGeo, matProtein);
        pore.position.set(fr.pos[0], fr.pos[1], fr.pos[2]);
        const upVec = new THREE.Vector3(0, 1, 0);
        const nVec = new THREE.Vector3(fr.normal[0], fr.normal[1], fr.normal[2]).normalize();
        pore.quaternion.setFromUnitVectors(upVec, nVec);
        bodyPivot.add(pore);
        pGeo.dispose();
        if (pa.glow) {
            const beadGeo = makeFaceted(new THREE.OctahedronGeometry(L.rPore * 0.36, 0));
            const bead = makeMesh(`cell_pore_core_${idx + 1}`, beadGeo, matGlow, false);
            bead.position.set(fr.pos[0] + nVec.x * 0.015 * S, fr.pos[1] + nVec.y * 0.015 * S, fr.pos[2] + nVec.z * 0.015 * S);
            bodyPivot.add(bead);
            beadGeo.dispose();
        }
    }

    // Posterior Rotary Basal Body Motor Complex (Back-3/4 Focal Anchor)
    const zBasal = -L.halfL * 0.78;
    const basalCollarGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rCollar * 1.15, -0.03 * S], [L.rCollar * 1.05, 0.035 * S],
        [L.rCollar * 0.78, 0.068 * S], [L.rCollar * 0.56, 0.088 * S], [0, 0.092 * S]
    ], 16);
    const basalCollar = markNamedPart(makeMesh('cell_basal_collar', basalCollarGeo, matBasal));
    basalCollar.rotation.x = -Math.PI * 0.5;
    basalCollar.position.set(0, 0, zBasal + 0.02 * S);
    bodyPivot.add(basalCollar);
    basalCollarGeo.dispose();

    const cogPts = makeCogPoints(10, L.rCollar * 0.96, L.rCollar * 0.76, 0.45);
    const rotorGeo = makeBeveledExtrude(cogPts, 0.028 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 });
    const rotorMesh = markNamedPart(makeMesh('cell_basal_rotor_ring', rotorGeo, matProtein));
    rotorMesh.position.set(0, 0, zBasal - 0.038 * S);
    bodyPivot.add(rotorMesh);
    rotorGeo.dispose();

    // Primary Skinned Undulating Flagellum (tail_pivot -> tail_1..4_bone)
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matFlagellum, {
        scale: S,
        style: 'whip_ray',
        name: 'cell_flagellum_main',
        zAttach: zBasal,
        length: L.flagellaLen,
        rBase: 0.040 * S,
        rMid: 0.022 * S,
        rTip: 0.009 * S,
        boneCount: 4,
        bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ',
            axes: ['y', 'z'], limitsDeg: { y: [-40, 40], z: [-30, 30] }
        });
    }

    const tipGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.35, seed: 19 });
    const tipMesh = makeMesh('cell_flagellum_tip', tipGeo, matGlow, false);
    const tipOff = tailRes.caudalAnchorLocal || [0, 0, 0];
    tipMesh.position.set(tipOff[0], tipOff[1], tipOff[2]);
    tailRes.tipBone.add(tipMesh);
    tipGeo.dispose();

    // Lateral Articulated Flagella or Undulating Membrane Frills (fin_l_pivot / fin_r_pivot)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mountPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.42, sgn * (96 * Math.PI / 180), -0.022 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, mountPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-35, 35], z: [-30, 30] }
        }));

        const fCollarGeo = makeLatheProfile([
            [0, -0.015 * S], [0.036 * S, -0.015 * S], [0.042 * S, 0.010 * S],
            [0.028 * S, 0.024 * S], [0, 0.024 * S]
        ], 10);
        const fCollar = makeMesh(`cell_fin_collar_${side}`, fCollarGeo, matBasal);
        fCollar.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        finPivot.add(fCollar);
        fCollarGeo.dispose();

        if (flagellaStyle === 'single_whip') {
            const frillGeo = makeTaperedTube([
                [0, 0, 0.04 * S],
                [sgn * 0.075 * S, 0.018 * S, -0.08 * S],
                [sgn * 0.095 * S, -0.014 * S, -0.22 * S],
                [sgn * 0.045 * S, 0.008 * S, -0.34 * S]
            ], [0.016 * S, 0.026 * S, 0.020 * S, 0.008 * S], 12, 6, { profile: 'ribbon', aspect: 1.6, normalHint: [0, 1, 0] });
            finPivot.add(makeMesh(`cell_undulating_fin_${side}`, frillGeo, matFlagellum));
            frillGeo.dispose();
        } else {
            const wLen = L.flagellaLen * 0.72;
            const whipPts = [
                [0, 0, 0.01 * S],
                [sgn * 0.12 * S, 0.045 * S, -wLen * 0.25],
                [sgn * 0.20 * S, -0.045 * S, -wLen * 0.55],
                [sgn * 0.14 * S, 0.040 * S, -wLen * 0.82],
                [sgn * 0.18 * S, -0.015 * S, -wLen]
            ];
            const whipGeo = makeTaperedTube(whipPts, [0.022 * S, 0.018 * S, 0.014 * S, 0.010 * S, 0.006 * S], 18, 6);
            finPivot.add(makeMesh(`cell_lat_flagellum_${side}`, whipGeo, matFlagellum));
            whipGeo.dispose();

            const lTipGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
            const lTip = makeMesh(`cell_lat_tip_${side}`, lTipGeo, matGlow, false);
            const lastPt = whipPts[whipPts.length - 1];
            lTip.position.set(lastPt[0], lastPt[1], lastPt[2]);
            finPivot.add(lTip);
            lTipGeo.dispose();
        }
    }

    // Sensory Pili / Cilia Corona (Structure Variations)
    if (flagellaStyle === 'triple_whip' || flagellaStyle === 'cilia_crown') {
        const piliCount = flagellaStyle === 'cilia_crown' ? 12 : 6;
        for (let i = 0; i < piliCount; i++) {
            const ring = i % 2;
            const zFrac = ring === 0 ? 0.34 : -0.18;
            const ang = ((Math.floor(i / 2) / (piliCount / 2)) * Math.PI * 2) + ring * 0.52;
            const fr = torsoSpec.evalSurfaceFrameAt(L.halfL * zFrac, ang, -0.015 * S);
            const n = fr.normal;
            const pLen = (flagellaStyle === 'cilia_crown' ? 0.14 : 0.095) * S;
            const pPts = [
                [fr.pos[0], fr.pos[1], fr.pos[2]],
                [fr.pos[0] + n[0] * pLen * 0.55, fr.pos[1] + n[1] * pLen * 0.55, fr.pos[2] + n[2] * pLen * 0.55 - 0.025 * S],
                [fr.pos[0] + n[0] * pLen, fr.pos[1] + n[1] * pLen, fr.pos[2] + n[2] * pLen - 0.065 * S]
            ];
            const piliGeo = makeTaperedTube(pPts, [0.011 * S, 0.008 * S, 0.004 * S], 8, 5);
            bodyPivot.add(makeMesh(`cell_pilus_${i + 1}`, piliGeo, matProtein));
            piliGeo.dispose();

            if (flagellaStyle === 'cilia_crown' && i % 3 === 0) {
                const bulbGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.05, seed: 50 + i });
                const bulb = makeMesh(`cell_receptor_bulb_${i + 1}`, bulbGeo, matOrganelle);
                const endPt = pPts[2];
                bulb.position.set(endPt[0], endPt[1], endPt[2]);
                bodyPivot.add(bulb);
                bulbGeo.dispose();
            }
        }
    }

    // Standard Sockets & Analytical Colliders
    addSocket('head_top', headPivot, [0, 0.14 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.018 * S, 0.145 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('thruster_fx', tailRes.tailPivot, [0, 0, -0.04 * S], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([membraneMesh, anteriorCap, basalCollar], {
        name: 'col_cell_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature'
    });
    addAutoCollider(tailRes.mesh, {
        name: 'col_cell_flagellum', type: 'capsule', axis: 'z', parentNode: tailRes.tailPivot, layer: 'creature'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.flagellaLen.toFixed(4)) }
    });
}