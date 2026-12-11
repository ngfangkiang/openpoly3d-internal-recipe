// Asset: amoeba_blob | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Translucent vinyl-chibi amoeba blob with metaball ectoplasm, pulsing nucleus core,
// internal organelles, articulated skinned pseudopods, and optional cilia fringe.

export const meta = {
    id: 'amoeba_blob',
    name: 'Amoeba Blob',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'bioluminescent_core'],
    sceneTags: ['amoeba', 'blob', 'microbe', 'cell', 'slime', 'insects_micro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_proto', options: ['emerald_proto', 'cyan_agar', 'coral_slime'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.84, min: 0.70, max: 1.02, step: 0.08 },
        pseudopodSpan: { type: 'number', group: 'proportion', default: 0.36, min: 0.24, max: 0.50, step: 0.06 },
        hasCiliaFringe: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Amoeba', values: { colorway: 'emerald_proto', accentColor: '', bodyLength: 0.84, pseudopodSpan: 0.36, hasCiliaFringe: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Spore Droplet', values: { colorway: 'cyan_agar', accentColor: '', bodyLength: 0.70, pseudopodSpan: 0.24, hasCiliaFringe: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Giant Macrophage', values: { colorway: 'coral_slime', accentColor: '', bodyLength: 1.02, pseudopodSpan: 0.50, hasCiliaFringe: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Cell', values: { colorway: 'cyan_agar', accentColor: '#00E5FF', bodyLength: 0.84, pseudopodSpan: 0.42, hasCiliaFringe: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Smooth Gel Blob', values: { colorway: 'coral_slime', accentColor: '#FF9E2C', bodyLength: 0.92, pseudopodSpan: 0.30, hasCiliaFringe: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['paramecium_swimmer', 'tardigrade_water_bear', 'petri_dish_specimen', 'bacteriophage_walker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeImplicitBlob, makeSmoothBlob, makeTaperedTube, makeSkinnedTube,
        makeFaceted, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_proto', 'cyan_agar', 'coral_slime'], 'emerald_proto');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.70, 1.02, 0.84);
    const pseudopodSpan = clamp(options.pseudopodSpan, 0.24, 0.50, 0.36);
    const hasCiliaFringe = options.hasCiliaFringe !== undefined ? Boolean(options.hasCiliaFringe) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, pseudopodSpan, hasCiliaFringe, nightMode, scale: S });

    const PALETTES = {
        emerald_proto: {
            ectoplasm: '#7DF2C4', endoplasm: '#3B9E75', lobe: '#52C493',
            organelle: '#2D6B5E', vacuole: '#D9F2B4', cilia: '#9EF7D2', glow: '#A8FF3E'
        },
        cyan_agar: {
            ectoplasm: '#8FD3F4', endoplasm: '#2F6FD6', lobe: '#4DA6E8',
            organelle: '#28467A', vacuole: '#DCEFF9', cilia: '#A8E6FF', glow: '#00E5FF'
        },
        coral_slime: {
            ectoplasm: '#FFB5A7', endoplasm: '#D95D6A', lobe: '#F07D82',
            organelle: '#7A3548', vacuole: '#FFF0D6', cilia: '#FFD1C7', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_proto;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        bodyRx: 0.28 * S,
        bodyRy: 0.21 * S,
        podSpan: pseudopodSpan * S,
        tailLen: 0.42 * S,
        rNucleus: 0.088 * S,
        rFrontLobe: 0.145 * S,
        hasCilia: hasCiliaFringe ? 1 : 0
    });

    const matEctoplasm = makeMat('mat_amoeba_ectoplasm', 'glass_clear', {
        color: pal.ectoplasm, roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.42, depthWrite: false,
        transparentLayer: 'outer', side: THREE.FrontSide
    });
    const matEndoplasm = makeMat('mat_amoeba_endoplasm', 'organic_skin', {
        color: pal.endoplasm, roughness: 0.44, metalness: 0.04,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matLobe = makeMat('mat_amoeba_lobe', 'organic_skin', {
        color: pal.lobe, roughness: 0.48, metalness: 0.02,
        aoShadowTint: 'plum_vinyl', airbrushGradient: 0.07
    });
    const matOrganelle = makeMat('mat_amoeba_organelle', 'secondary_trim', {
        color: pal.organelle, roughness: 0.74, metalness: 0.04, microKind: 'rubber'
    });
    const matVacuole = makeMat('mat_amoeba_vacuole', 'stone_mineral', {
        color: pal.vacuole, roughness: 0.86, metalness: 0.02
    });
    const matCilia = makeMat('mat_amoeba_cilia', 'cloth_accent', {
        color: pal.cilia, roughness: 0.68, metalness: 0.04
    });
    const matEye = makeMat('mat_amoeba_eye', 'glass_clear', {
        color: '#1A1D24', roughness: 0.08, metalness: 0.12
    });
    const matCatchlight = makeMat('mat_amoeba_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.60
    });
    const matBlush = makeMat('mat_amoeba_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.46, metalness: 0.0
    });
    const matNucleus = makeMat('mat_amoeba_nucleus', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_proto;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_amoeba_ectoplasm) matByName.mat_amoeba_ectoplasm.color.set(p.ectoplasm);
        if (matByName.mat_amoeba_endoplasm) matByName.mat_amoeba_endoplasm.color.set(p.endoplasm);
        if (matByName.mat_amoeba_lobe) matByName.mat_amoeba_lobe.color.set(p.lobe);
        if (matByName.mat_amoeba_organelle) matByName.mat_amoeba_organelle.color.set(p.organelle);
        if (matByName.mat_amoeba_vacuole) matByName.mat_amoeba_vacuole.color.set(p.vacuole);
        if (matByName.mat_amoeba_cilia) matByName.mat_amoeba_cilia.color.set(p.cilia);
        if (matByName.mat_amoeba_nucleus) {
            matByName.mat_amoeba_nucleus.color.set(g);
            setDayEmissive(matByName.mat_amoeba_nucleus, g, 0.35);
            setNightEmissive(matByName.mat_amoeba_nucleus, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-22, 22] }
    }));

    // Outer translucent ectoplasm membrane (metaball implicit blob)
    const ectoGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0, 0], rx: L.bodyRx * 1.12, ry: L.bodyRy * 1.08, rz: L.halfL * 0.92 },
        { op: 'add', pos: [0.06 * S, 0.03 * S, L.halfL * 0.42], rx: L.bodyRx * 0.78, ry: L.bodyRy * 0.84, rz: L.halfL * 0.56 },
        { op: 'add', pos: [-0.08 * S, -0.02 * S, -L.halfL * 0.46], rx: L.bodyRx * 0.82, ry: L.bodyRy * 0.82, rz: L.halfL * 0.58 },
        { op: 'add', pos: [L.bodyRx * 0.68, -0.02 * S, L.halfL * 0.14], r: 0.15 * S },
        { op: 'add', pos: [-L.bodyRx * 0.66, 0.02 * S, -L.halfL * 0.08], r: 0.145 * S }
    ], { resolution: 24, blend: 0.11 * S, noiseAmp: 0.012 * S, noiseFreq: 3.4, seed: 42 });
    const ectoMesh = markNamedPart(makeMesh('amoeba_ectoplasm_shell', ectoGeo, matEctoplasm, false));
    ectoMesh.userData.aoOccluder = false;
    ectoMesh.userData.aoReceiver = false;
    bodyPivot.add(ectoMesh);
    ectoGeo.dispose();

    // Inner opaque endoplasm vinyl body
    const endoGeo = makeSmoothBlob(0.20 * S, {
        wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.6,
        scaleX: (L.bodyRx * 0.76) / (0.20 * S),
        scaleY: (L.bodyRy * 0.74) / (0.20 * S),
        scaleZ: (L.halfL * 0.78) / (0.20 * S),
        seed: 17
    });
    bodyPivot.add(markNamedPart(makeMesh('amoeba_endoplasm_core', endoGeo, matEndoplasm)));
    endoGeo.dispose();

    // Central pulsing nucleus core (core_pivot contract)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyPivot, [0.024 * S, 0.020 * S, 0.018 * S], {
        role: 'energy_core', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.7 }
    }));
    const nucGeo = makeSmoothBlob(L.rNucleus, { wSeg: 12, hSeg: 10, amp: 0.06, freq: 3.0, scaleX: 1.08, scaleY: 0.92, scaleZ: 1.04, seed: 9 });
    corePivot.add(markNamedPart(makeMesh('amoeba_nucleus', nucGeo, matNucleus, false)));
    nucGeo.dispose();

    const chromatinPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        chromatinPts.push([
            Math.cos(a) * L.rNucleus * 0.96,
            Math.sin(a * 2) * L.rNucleus * 0.24,
            Math.sin(a) * L.rNucleus * 0.96
        ]);
    }
    const chromatinGeo = makeTaperedTube(chromatinPts, 0.014 * S, 16, 6, { closed: true });
    corePivot.add(makeMesh('amoeba_nucleolus_ring', chromatinGeo, matOrganelle));
    chromatinGeo.dispose();

    const capGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.15, scaleY: 0.75, scaleZ: 1.15, seed: 3 });
    for (const [idx, pCap] of [[1, [0.042 * S, 0.056 * S, 0.028 * S]], [2, [-0.048 * S, -0.046 * S, -0.032 * S]]]) {
        const capM = makeMesh(`amoeba_nucleus_cap_${idx}`, capGeo, matVacuole);
        capM.position.set(pCap[0], pCap[1], pCap[2]);
        corePivot.add(capM);
    }
    capGeo.dispose();

    // Asymmetric contractile vacuole star (rear-left dorsal for hero asymmetry & back/top detail)
    const vacCenter = [-0.115 * S, 0.048 * S, -L.halfL * 0.34];
    const hubGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.05, scaleY: 0.85, scaleZ: 1.05, seed: 21 });
    const vacHub = makeMesh('amoeba_contractile_hub', hubGeo, matVacuole);
    vacHub.position.set(vacCenter[0], vacCenter[1], vacCenter[2]);
    bodyPivot.add(vacHub);
    hubGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.35;
        const dx = Math.cos(ang);
        const dz = Math.sin(ang);
        const canalGeo = makeTaperedTube(
            [[0, 0, 0], [dx * 0.048 * S, 0.008 * S, dz * 0.048 * S], [dx * 0.088 * S, -0.010 * S, dz * 0.088 * S]],
            [0.015 * S, 0.010 * S, 0.005 * S], 8, 6
        );
        const canal = makeMesh(`amoeba_canal_${i + 1}`, canalGeo, matVacuole);
        canal.position.set(vacCenter[0], vacCenter[1], vacCenter[2]);
        bodyPivot.add(canal);
        canalGeo.dispose();
    }

    // Mitochondria beans + cristae ridges embedded in endoplasm
    const mitoConfigs = [
        { pos: [0.125 * S, 0.032 * S, L.halfL * 0.22], rot: [0.22, -0.45, 0.30] },
        { pos: [-0.128 * S, -0.025 * S, L.halfL * 0.16], rot: [-0.18, 0.65, -0.24] },
        { pos: [0.105 * S, -0.034 * S, -L.halfL * 0.30], rot: [0.30, 0.35, -0.40] }
    ];
    const mitoGeo = makeTaperedTube(
        [[-0.042 * S, 0, 0], [-0.014 * S, 0.010 * S, 0.008 * S], [0.016 * S, 0.008 * S, 0.006 * S], [0.042 * S, -0.004 * S, 0]],
        [0.016 * S, 0.023 * S, 0.022 * S, 0.015 * S], 10, 8
    );
    const cristaGeo = makeTaperedTube(
        [[-0.026 * S, 0.014 * S, 0.012 * S], [0, 0.020 * S, 0.016 * S], [0.026 * S, 0.012 * S, 0.012 * S]],
        [0.006 * S, 0.008 * S, 0.006 * S], 8, 6
    );
    for (let i = 0; i < mitoConfigs.length; i++) {
        const mc = mitoConfigs[i];
        const mitoM = makeMesh(`amoeba_mito_${i + 1}`, mitoGeo, matOrganelle);
        mitoM.position.set(mc.pos[0], mc.pos[1], mc.pos[2]);
        mitoM.rotation.set(mc.rot[0], mc.rot[1], mc.rot[2]);
        const ridgeM = makeMesh(`amoeba_mito_ridge_${i + 1}`, cristaGeo, matVacuole);
        mitoM.add(ridgeM);
        bodyPivot.add(mitoM);
    }
    mitoGeo.dispose();
    cristaGeo.dispose();

    // Folded endoplasmic reticulum ribbon curving behind the nucleus
    const erGeo = makeTaperedTube([
        [-0.095 * S, 0.025 * S, -0.065 * S],
        [-0.032 * S, 0.052 * S, -0.118 * S],
        [0.052 * S, 0.038 * S, -0.105 * S],
        [0.105 * S, 0.004 * S, -0.048 * S]
    ], [0.012 * S, 0.018 * S, 0.018 * S, 0.012 * S], 12, 6, { profile: 'ribbon', aspect: 1.6, normalHint: [0, 1, 0] });
    bodyPivot.add(makeMesh('amoeba_er_ribbon', erGeo, matOrganelle));
    erGeo.dispose();

    // Food vacuole nutrient granules
    const foodPositions = [
        [0.072 * S, -0.058 * S, L.halfL * 0.28, 0.028 * S, matVacuole],
        [-0.068 * S, 0.064 * S, L.halfL * 0.06, 0.024 * S, matNucleus],
        [0.038 * S, 0.072 * S, -L.halfL * 0.20, 0.026 * S, matVacuole],
        [-0.045 * S, -0.062 * S, -L.halfL * 0.16, 0.025 * S, matVacuole]
    ];
    for (let i = 0; i < foodPositions.length; i++) {
        const fp = foodPositions[i];
        const fGeo = makeFaceted(new THREE.OctahedronGeometry(fp[3], 0));
        const fMesh = makeMesh(`amoeba_food_vac_${i + 1}`, fGeo, fp[4], false);
        fMesh.position.set(fp[0], fp[1], fp[2]);
        fMesh.rotation.set(i * 0.7, i * 1.1, i * 0.5);
        bodyPivot.add(fMesh);
        fGeo.dispose();
    }

    // Embedded dorsal/flank gel blisters for 360-degree silhouette rhythm
    const blisterConfigs = [
        [0.14 * S, 0.115 * S, -0.06 * S, 0.058 * S],
        [-0.12 * S, 0.122 * S, 0.09 * S, 0.050 * S],
        [0.04 * S, 0.135 * S, -L.halfL * 0.44, 0.054 * S],
        [-0.16 * S, -0.065 * S, -L.halfL * 0.28, 0.048 * S]
    ];
    for (let i = 0; i < blisterConfigs.length; i++) {
        const bc = blisterConfigs[i];
        const bGeo = makeSmoothBlob(bc[3], { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.12, scaleY: 0.78, scaleZ: 1.08, seed: 50 + i });
        const bMesh = makeMesh(`amoeba_bubble_${i + 1}`, bGeo, matLobe);
        bMesh.position.set(bc[0], bc[1], bc[2]);
        bodyPivot.add(bMesh);
        bGeo.dispose();
    }

    // Anterior sensory dome & kawaii eyespots (head_pivot)
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.008 * S, L.halfL * 0.60], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));
    const frontLobeGeo = makeSmoothBlob(L.rFrontLobe, {
        wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.4, scaleX: 1.18, scaleY: 0.88, scaleZ: 1.24, seed: 11
    });
    const frontLobeMesh = markNamedPart(makeMesh('amoeba_front_lobe', frontLobeGeo, matLobe));
    frontLobeMesh.position.set(0, 0, 0.032 * S);
    headPivot.add(frontLobeMesh);
    frontLobeGeo.dispose();

    const rEye = 0.032 * S;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.95, 1.08, 0.54);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.28, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.14, 6, 6);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`amoeba_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const cl1 = makeMesh(`amoeba_cl1_${side}`, clBigGeo, matCatchlight, false);
        cl1.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.44);
        const cl2 = makeMesh(`amoeba_cl2_${side}`, clSmallGeo, matCatchlight, false);
        cl2.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.44);
        eyeM.add(cl1, cl2);
        snapToSurface(eyeM, frontLobeMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: 6, normalOffset: -rEye * 0.16 });
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const blushGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.32, scaleY: 0.68, scaleZ: 0.36 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`amoeba_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, frontLobeMesh, { parent: headPivot, azimuthDeg: sgn * 42, elevationDeg: -10, normalOffset: -0.002 * S });
    }
    blushGeo.dispose();

    const mouthGeo = makeTaperedTube(
        [[-0.028 * S, 0.008 * S, 0], [0, -0.010 * S, 0.006 * S], [0.028 * S, 0.008 * S, 0]],
        [0.006 * S, 0.008 * S, 0.006 * S], 8, 6
    );
    const mouthMesh = makeMesh('amoeba_mouth_dimple', mouthGeo, matOrganelle, false);
    snapToSurface(mouthMesh, frontLobeMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -14, normalOffset: -0.002 * S });
    mouthGeo.dispose();

    // Left & right articulated skinned pseudopods (fin_l_pivot / fin_r_pivot)
    const budGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.0, seed: 31 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const zAttach = side === 'l' ? L.halfL * 0.18 : -L.halfL * 0.06;
        const finPivot = markNamedPart(makeBonePivot(`fin_${side}_pivot`, bodyPivot, [sgn * L.bodyRx * 0.70, -0.012 * S, zAttach], {
            role: 'pectoral_fin', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-35, 35], z: [-28, 28] }
        }));
        const zSweep = side === 'l' ? 0.10 * S : -0.11 * S;
        const podRes = makeSkinnedTube(`amoeba_pseudopod_${side}`, [
            [-sgn * 0.06 * S, 0, 0],
            [sgn * L.podSpan * 0.36, 0.012 * S, zSweep * 0.45],
            [sgn * L.podSpan * 0.74, -0.008 * S, zSweep * 0.82],
            [sgn * L.podSpan, 0.010 * S, zSweep]
        ], [0.064 * S, 0.058 * S, 0.048 * S, 0.062 * S], matLobe, {
            boneCount: 2, bonePrefix: `fin_${side}`, parent: finPivot, tubularSeg: 12, radialSeg: 8
        });
        for (const b of podRes.bones) {
            registerJoint(b, { role: 'pseudopod_wave', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-32, 32], z: [-25, 25] } });
        }
        const budM = makeMesh(`amoeba_bud_${side}`, budGeo, matEndoplasm);
        budM.position.set(sgn * L.podSpan * 0.42, 0.022 * S, zSweep * 0.45 + (side === 'l' ? -0.036 * S : 0.036 * S));
        finPivot.add(budM);
    }
    budGeo.dispose();

    // Trailing uroid pseudopod (tail_pivot -> tail_1..3_bone)
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, -0.012 * S, -L.halfL * 0.70], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 25], y: [-40, 40] }
    }));
    const tailRes = makeSkinnedTube('amoeba_tail', [
        [0, 0, 0.08 * S],
        [0.015 * S, 0.006 * S, -L.tailLen * 0.34],
        [-0.018 * S, -0.008 * S, -L.tailLen * 0.70],
        [0.010 * S, 0.004 * S, -L.tailLen]
    ], [0.082 * S, 0.064 * S, 0.046 * S, 0.056 * S], matLobe, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 14, radialSeg: 8
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 22], y: [-38, 38] } });
    }

    const uroidGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.82, scaleZ: 1.25, seed: 64 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const uMesh = makeMesh(`amoeba_uroid_${side}`, uroidGeo, matEndoplasm);
        uMesh.position.set(sgn * 0.075 * S, 0.018 * S, -0.045 * S);
        tailPivot.add(uMesh);
    }
    uroidGeo.dispose();

    // Structure knob: peripheral tactile cilia fringe + trailing flagellum whip
    if (L.hasCilia) {
        const ciliaSpecs = [
            [[0.22 * S, 0.05 * S, L.halfL * 0.34], [0.30 * S, 0.09 * S, L.halfL * 0.42], [0.35 * S, 0.12 * S, L.halfL * 0.36]],
            [[-0.22 * S, 0.04 * S, L.halfL * 0.30], [-0.30 * S, 0.08 * S, L.halfL * 0.38], [-0.35 * S, 0.10 * S, L.halfL * 0.32]],
            [[0.21 * S, 0.06 * S, -L.halfL * 0.24], [0.29 * S, 0.10 * S, -L.halfL * 0.32], [0.34 * S, 0.11 * S, -L.halfL * 0.40]],
            [[-0.21 * S, 0.06 * S, -L.halfL * 0.28], [-0.29 * S, 0.11 * S, -L.halfL * 0.36], [-0.33 * S, 0.12 * S, -L.halfL * 0.44]],
            [[0.09 * S, 0.15 * S, L.halfL * 0.12], [0.13 * S, 0.24 * S, L.halfL * 0.08], [0.15 * S, 0.29 * S, L.halfL * 0.01]],
            [[-0.10 * S, 0.15 * S, -L.halfL * 0.06], [-0.15 * S, 0.23 * S, -L.halfL * 0.12], [-0.18 * S, 0.28 * S, -L.halfL * 0.20]],
            [[0.18 * S, -0.10 * S, L.halfL * 0.04], [0.26 * S, -0.15 * S, -L.halfL * 0.02], [0.31 * S, -0.16 * S, -L.halfL * 0.08]],
            [[-0.18 * S, -0.10 * S, L.halfL * 0.08], [-0.26 * S, -0.15 * S, L.halfL * 0.02], [-0.30 * S, -0.16 * S, -L.halfL * 0.05]]
        ];
        for (let i = 0; i < ciliaSpecs.length; i++) {
            const cGeo = makeTaperedTube(ciliaSpecs[i], [0.012 * S, 0.008 * S, 0.004 * S], 8, 6);
            bodyPivot.add(makeMesh(`amoeba_cilia_${i + 1}`, cGeo, matCilia));
            cGeo.dispose();
        }

        const flagGeo = makeTaperedTube([
            [0, 0, 0.025 * S],
            [0.022 * S, 0.012 * S, -0.085 * S],
            [-0.024 * S, -0.010 * S, -0.175 * S],
            [0.014 * S, 0.006 * S, -0.245 * S]
        ], [0.014 * S, 0.010 * S, 0.007 * S, 0.003 * S], 10, 6);
        tailRes.tipBone.add(makeMesh('amoeba_flagellum', flagGeo, matCilia));
        flagGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.rFrontLobe * 0.92, 0.032 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.028 * S, L.rFrontLobe * 1.28], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_amoeba_body', type: 'sphere', parentNode: animGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}