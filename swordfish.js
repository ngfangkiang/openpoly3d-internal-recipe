// Asset: swordfish | Pack: underwater | OpenPoly3D V1.0 Recipe
// Pelagic Swordfish (Xiphias gladius) — Aquatic Creature (#2C) | rigClass: aquatic_flyer

export const meta = {
    id: 'swordfish',
    name: 'Pelagic Swordfish',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'lance_charge'],
    sceneTags: ['aquatic', 'swordfish', 'marlin', 'fish', 'underwater', 'pelagic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pelagic_cobalt', options: ['pelagic_cobalt', 'sunlit_marlin', 'abyssal_gladiator'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.38, min: 1.16, max: 1.64, step: 0.08 },
        billLength: { type: 'number', group: 'proportion', default: 0.68, min: 0.48, max: 0.92, step: 0.04 },
        crestStyle: { type: 'select', group: 'structure', default: 'tall_sail', options: ['tall_sail', 'swept_blade', 'barbed_ridge'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pelagic Swordfish', values: { colorway: 'pelagic_cobalt', accentColor: '', bodyLength: 1.38, billLength: 0.68, crestStyle: 'tall_sail', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Reef Dart Billfish', values: { colorway: 'sunlit_marlin', accentColor: '', bodyLength: 1.16, billLength: 0.48, crestStyle: 'swept_blade', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Abyssal Gladiator', values: { colorway: 'abyssal_gladiator', accentColor: '', bodyLength: 1.64, billLength: 0.92, crestStyle: 'barbed_ridge', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Midnight Hunter', values: { colorway: 'pelagic_cobalt', accentColor: '#00E5FF', bodyLength: 1.42, billLength: 0.72, crestStyle: 'tall_sail', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Golden Sail Lancer', values: { colorway: 'sunlit_marlin', accentColor: '#FF9E2C', bodyLength: 1.48, billLength: 0.84, crestStyle: 'barbed_ridge', nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['manta_ray', 'coral_reef_arch', 'sea_turtle', 'deep_sea_angler'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureFin, buildCreatureTail, makeLoftSurface, makeTaperedTube,
        makeCurvedPatch, makeLatheProfile, makeFaceted,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pelagic_cobalt', 'sunlit_marlin', 'abyssal_gladiator'], 'pelagic_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.16, 1.64, 1.38);
    const billLength = clamp(options.billLength, 0.48, 0.92, 0.68);
    const crestStyle = pick(options.crestStyle, ['tall_sail', 'swept_blade', 'barbed_ridge'], 'tall_sail');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, billLength, crestStyle, nightMode, scale: S });

    const PALETTES = {
        pelagic_cobalt: { body: '#1F4B7A', belly: '#DCE8F2', fin: '#28669E', bill: '#D9DFEA', dark: '#142A44', brass: '#D4A24C', glow: '#00E5FF' },
        sunlit_marlin: { body: '#1B6B7A', belly: '#F4EDE1', fin: '#2D8CA0', bill: '#E6D9C2', dark: '#163D4A', brass: '#D4A24C', glow: '#FF9E2C' },
        abyssal_gladiator: { body: '#232747', belly: '#9BA9C4', fin: '#3B4278', bill: '#CFD7E6', dark: '#14172B', brass: '#C79344', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.pelagic_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.21 * S,
        chestRy: 0.25 * S,
        headLen: 0.44 * S,
        billLen: billLength * S,
        finSpan: 0.50 * S,
        tailLen: 0.66 * S,
        rPhoto: 0.015 * S
    });

    const matBody = makeMat('mat_sf_body', 'organic_skin', { color: pal.body, roughness: 0.34, metalness: 0.14, hdrMetalness: 0.36, microKind: 'scales' });
    const matBelly = makeMat('mat_sf_belly', 'organic_skin', { color: pal.belly, roughness: 0.46, metalness: 0.06, microKind: 'scales' });
    const matFin = makeMat('mat_sf_fin', 'secondary_trim', { color: pal.fin, roughness: 0.52, metalness: 0.04 });
    const matBill = makeMat('mat_sf_bill', 'stone_mineral', { color: pal.bill, roughness: 0.28, metalness: 0.08, microKind: 'horn_bone' });
    const matDark = makeMat('mat_sf_dark', 'secondary_trim', { color: pal.dark, roughness: 0.68, metalness: 0.04 });
    const matBrass = makeMat('mat_sf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.84 });
    const matGlow = makeMat('mat_sf_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pelagic_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sf_body) matByName.mat_sf_body.color.set(p.body);
        if (matByName.mat_sf_belly) matByName.mat_sf_belly.color.set(p.belly);
        if (matByName.mat_sf_fin) matByName.mat_sf_fin.color.set(p.fin);
        if (matByName.mat_sf_bill) matByName.mat_sf_bill.color.set(p.bill);
        if (matByName.mat_sf_dark) matByName.mat_sf_dark.color.set(p.dark);
        if (matByName.mat_sf_brass) matByName.mat_sf_brass.color.set(p.brass);
        if (matByName.mat_sf_glow) {
            matByName.mat_sf_glow.color.set(g);
            setDayEmissive(matByName.mat_sf_glow, g, 0.32);
            setNightEmissive(matByName.mat_sf_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.76, 0.56, 0.025 * S, {
        dorsalRidge: 0.14, sternalKeel: 0.16,
        muscleProfile: { pectoralBulge: 0.08, flankTuck: 0.06 }
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('swordfish_torso', torsoGeo, matBody)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.len * 0.62, 0.010 * S, 1 / (sMid.rx * 1.02), 0, { oval: 0.86 });
    const bellyMesh = makeMesh('swordfish_belly', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.004 * S, 0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const dorsalPts = [];
        const lateralPts = [];
        for (let i = 0; i <= 5; i++) {
            const z = L.halfL * (0.64 - i * 0.25);
            dorsalPts.push(torsoSpec.evalSurfaceAt(z, sgn * 0.42, 0.002 * S));
            lateralPts.push(torsoSpec.evalSurfaceAt(z, sgn * (88 * Math.PI / 180), 0.002 * S));
        }
        const dRidgeGeo = makeTaperedTube(dorsalPts, [0.012 * S, 0.018 * S, 0.017 * S, 0.014 * S, 0.010 * S, 0.006 * S], 12, 6, { profile: 'd_trim', normalHint: [sgn * 0.4, 0.9, 0] });
        bodyPivot.add(makeMesh(`swordfish_dorsal_ridge_${tag}`, dRidgeGeo, matDark));
        dRidgeGeo.dispose();

        const latGeo = makeTaperedTube(lateralPts, [0.009 * S, 0.014 * S, 0.013 * S, 0.011 * S, 0.008 * S, 0.005 * S], 12, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        bodyPivot.add(makeMesh(`swordfish_lateral_stripe_${tag}`, latGeo, matBelly));
        latGeo.dispose();

        const gillPt = torsoSpec.evalSurfaceAt(L.halfL * 0.54, sgn * (94 * Math.PI / 180), 0.003 * S);
        const opercGeo = makeTaperedTube(
            [[0, 0.095 * S, 0.022 * S], [sgn * 0.014 * S, 0.01 * S, -0.004 * S], [0, -0.090 * S, 0.024 * S]],
            [0.011 * S, 0.018 * S, 0.010 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        const operc = makeMesh(`swordfish_operculum_${tag}`, opercGeo, matFin);
        operc.position.set(gillPt[0], gillPt[1], gillPt[2]);
        bodyPivot.add(operc);
        opercGeo.dispose();

        const slitPt = torsoSpec.evalSurfaceAt(L.halfL * 0.47, sgn * (95 * Math.PI / 180), 0.002 * S);
        const slitGeo = makeTaperedTube(
            [[0, 0.072 * S, 0.016 * S], [sgn * 0.009 * S, 0, -0.004 * S], [0, -0.068 * S, 0.016 * S]],
            [0.007 * S, 0.011 * S, 0.007 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        const slit = makeMesh(`swordfish_gill_slit_${tag}`, slitGeo, matDark);
        slit.position.set(slitPt[0], slitPt[1], slitPt[2]);
        bodyPivot.add(slit);
        slitGeo.dispose();

        for (let pIdx = 0; pIdx < 3; pIdx++) {
            const zP = L.halfL * (0.28 - pIdx * 0.34);
            const pPos = torsoSpec.evalSurfaceAt(zP, sgn * (82 * Math.PI / 180), -0.002 * S);
            const pearlGeo = makeFaceted(new THREE.OctahedronGeometry(L.rPhoto * (1 - pIdx * 0.14), 1));
            const pearl = makeMesh(`swordfish_photophore_${tag}_${pIdx}`, pearlGeo, matGlow, false);
            pearl.position.set(pPos[0], pPos[1], pPos[2]);
            pearl.scale.set(0.65, 0.85, 1.45);
            bodyPivot.add(pearl);
            pearlGeo.dispose();
        }
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.015 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-32, 32], z: [-14, 14] }
    }));

    const headSpec = {
        headProfile: 'abyssal_predator',
        headLen: L.headLen,
        craniumW: 0.27 * S,
        craniumH: 0.24 * S,
        snoutW: 0.17 * S,
        snoutH: 0.13 * S,
        snoutDrop: 0.015 * S,
        browRidge: 0.12
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('swordfish_head', headGeo, matBody));
    headPivot.add(headMesh);
    headGeo.dispose();

    const face = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matBody, trim: matFin, trimDark: matDark },
        { archetypeRole: 'abyssal_predator', irisColor: glowHex, fangPairs: 2, jawOpenRatio: 0.10 }
    );

    const billBaseZ = L.headLen * 0.44;
    const billTipZ = L.headLen * 0.76 + L.billLen;
    const billProfile = [
        [0, 0.55], [0.72, 0.36], [1.0, 0.0], [0.72, -0.34],
        [0, -0.48], [-0.72, -0.34], [-1.0, 0.0], [-0.72, 0.36]
    ];
    const billGeo = makeLoftSurface(
        [
            [0, 0.022 * S, billBaseZ],
            [0, 0.018 * S, billBaseZ + L.billLen * 0.28],
            [0, 0.014 * S, billBaseZ + L.billLen * 0.68],
            [0, 0.010 * S, billTipZ]
        ],
        [
            { t: 0.0, profile: billProfile, scaleX: 0.068 * S, scaleY: 0.044 * S },
            { t: 0.28, profile: billProfile, scaleX: 0.046 * S, scaleY: 0.026 * S },
            { t: 0.70, profile: billProfile, scaleX: 0.026 * S, scaleY: 0.014 * S },
            { t: 1.0, profile: billProfile, scaleX: 0.007 * S, scaleY: 0.004 * S }
        ],
        { tubularSeg: 14, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );
    headPivot.add(markNamedPart(makeMesh('swordfish_bill_blade', billGeo, matBill)));
    billGeo.dispose();

    const nasalGeo = makeTaperedTube(
        [[0, 0.072 * S, L.headLen * 0.22], [0, 0.046 * S, L.headLen * 0.58], [0, 0.028 * S, billBaseZ + L.billLen * 0.26]],
        [0.036 * S, 0.024 * S, 0.010 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }
    );
    headPivot.add(makeMesh('swordfish_bill_collar', nasalGeo, matBody));
    nasalGeo.dispose();

    const billRidgeGeo = makeTaperedTube(
        [[0, 0.030 * S, billBaseZ + L.billLen * 0.16], [0, 0.020 * S, billBaseZ + L.billLen * 0.62], [0, 0.013 * S, billTipZ - 0.05 * S]],
        [0.011 * S, 0.008 * S, 0.004 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }
    );
    headPivot.add(makeMesh('swordfish_bill_ridge', billRidgeGeo, matDark));
    billRidgeGeo.dispose();

    const lowerBillHost = face?.jawHost || headPivot;
    const lowerBillGeo = makeTaperedTube(
        [[0, -0.022 * S, L.headLen * 0.26], [0, -0.028 * S, L.headLen * 0.56], [0, -0.024 * S, L.headLen * 0.82]],
        [0.028 * S, 0.016 * S, 0.006 * S], 8, 6, { profile: 'd_trim', normalHint: [0, -1, 0] }
    );
    lowerBillHost.add(makeMesh('swordfish_lower_bill', lowerBillGeo, matBill));
    lowerBillGeo.dispose();

    const trophyZ = billBaseZ + L.billLen * 0.22;
    const bandGeo = makeLatheProfile(
        [[0.044 * S, -0.018 * S], [0.052 * S, -0.014 * S], [0.052 * S, 0.014 * S], [0.044 * S, 0.018 * S], [0.044 * S, -0.018 * S]],
        12, [1.0, 1.0, 0.68]
    );
    const trophyBand = makeMesh('swordfish_trophy_band', bandGeo, matBrass);
    trophyBand.rotation.x = Math.PI * 0.5;
    trophyBand.position.set(0, 0.018 * S, trophyZ);
    headPivot.add(trophyBand);
    bandGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 6, 12);
    const trophyRing = makeMesh('swordfish_trophy_ring', ringGeo, matBrass);
    trophyRing.position.set(0.056 * S, 0.006 * S, trophyZ - 0.004 * S);
    trophyRing.rotation.set(0.18, 0.35, -0.45);
    headPivot.add(trophyRing);
    ringGeo.dispose();

    const charmGeo = makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0));
    const trophyCharm = makeMesh('swordfish_trophy_charm', charmGeo, matGlow, false);
    trophyCharm.position.set(0.070 * S, -0.014 * S, trophyZ - 0.008 * S);
    trophyCharm.scale.set(0.8, 1.25, 0.8);
    headPivot.add(trophyCharm);
    charmGeo.dispose();

    const isTallSail = crestStyle === 'tall_sail';
    const isBarbed = crestStyle === 'barbed_ridge';
    buildCreatureFin('swordfish_dorsal_main', torsoSpec, matFin, {
        scale: S,
        placement: 'dorsal',
        zStart: L.halfL * 0.62,
        zEnd: isTallSail ? -L.halfL * 0.24 : -L.halfL * 0.06,
        finSpan: isTallSail ? L.finSpan * 0.96 : L.finSpan * 0.74,
        sweepBack: isTallSail ? 0.30 * S : 0.24 * S,
        thickness: 0.024 * S,
        rayCount: isTallSail ? 6 : 4,
        rayMat: matBill,
        parent: bodyPivot
    });

    const dorsalRoot = torsoSpec.evalSurfaceAt(L.halfL * 0.58, 0, -0.012 * S);
    const dorsalPeakH = isTallSail ? L.finSpan * 0.90 : L.finSpan * 0.70;
    const dorsalSpineGeo = makeTaperedTube(
        [
            [0, dorsalRoot[1], dorsalRoot[2]],
            [0, dorsalRoot[1] + dorsalPeakH * 0.55, dorsalRoot[2] - 0.08 * S],
            [0, dorsalRoot[1] + dorsalPeakH, dorsalRoot[2] - 0.24 * S]
        ],
        [0.020 * S, 0.014 * S, 0.006 * S], 10, 6
    );
    bodyPivot.add(makeMesh('swordfish_dorsal_spine', dorsalSpineGeo, matBill));
    dorsalSpineGeo.dispose();

    buildCreatureFin('swordfish_dorsal_rear', torsoSpec, matFin, {
        scale: S,
        placement: 'dorsal',
        zStart: -L.halfL * 0.44,
        zEnd: -L.halfL * 0.72,
        finSpan: L.finSpan * 0.32,
        sweepBack: 0.12 * S,
        thickness: 0.016 * S,
        rayCount: 2,
        rayMat: matDark,
        parent: bodyPivot
    });

    if (isTallSail) {
        for (let i = 0; i < 3; i++) {
            const zF = -L.halfL * (0.28 + i * 0.11);
            const fBase = torsoSpec.evalSurfaceAt(zF, 0, -0.010 * S);
            const finletGeo = makeTaperedTube(
                [[0, fBase[1], fBase[2]], [0, fBase[1] + 0.055 * S, fBase[2] - 0.045 * S]],
                [0.013 * S, 0.004 * S], 6, 5, { profile: 'd_trim', normalHint: [0, 1, 0] }
            );
            bodyPivot.add(makeMesh(`swordfish_dorsal_finlet_${i}`, finletGeo, matFin));
            finletGeo.dispose();
        }
        for (let j = 0; j < 2; j++) {
            const zV = -L.halfL * (0.52 + j * 0.13);
            const vBase = torsoSpec.evalSurfaceAt(zV, Math.PI, -0.010 * S);
            const vFinletGeo = makeTaperedTube(
                [[0, vBase[1], vBase[2]], [0, vBase[1] - 0.048 * S, vBase[2] - 0.040 * S]],
                [0.012 * S, 0.004 * S], 6, 5, { profile: 'd_trim', normalHint: [0, -1, 0] }
            );
            bodyPivot.add(makeMesh(`swordfish_ventral_finlet_${j}`, vFinletGeo, matFin));
            vFinletGeo.dispose();
        }
    }

    if (isBarbed) {
        for (let b = 0; b < 4; b++) {
            const zB = L.halfL * (0.14 - b * 0.20);
            const bBase = torsoSpec.evalSurfaceAt(zB, 0, -0.014 * S);
            const barbLen = (0.13 - b * 0.016) * S;
            const barbGeo = makeTaperedTube(
                [[0, bBase[1], bBase[2]], [0, bBase[1] + barbLen * 0.65, bBase[2] - barbLen * 0.45], [0, bBase[1] + barbLen, bBase[2] - barbLen * 0.90]],
                [0.016 * S, 0.010 * S, 0.004 * S], 8, 6
            );
            bodyPivot.add(makeMesh(`swordfish_barb_spine_${b}`, barbGeo, matBill));
            barbGeo.dispose();
        }
        for (let n = 0; n < 2; n++) {
            const zN = L.halfL * (0.04 - n * 0.24);
            const nPos = torsoSpec.evalSurfaceAt(zN, 0, 0.004 * S);
            const nodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));
            const nodeMesh = makeMesh(`swordfish_ridge_node_${n}`, nodeGeo, matGlow, false);
            nodeMesh.position.set(nPos[0], nPos[1], nPos[2]);
            bodyPivot.add(nodeMesh);
            nodeGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pecPt = torsoSpec.evalSurfaceAt(L.halfL * 0.38, sgn * (114 * Math.PI / 180), -0.020 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pecPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-30, 30], z: [-28, 28] }
        }));
        buildCreatureFin(`swordfish_pectoral_${side}`, null, matFin, {
            scale: S,
            placement: `pectoral_${side}`,
            zStart: 0.13 * S,
            zEnd: -0.13 * S,
            finSpan: L.finSpan * 0.94,
            sweepBack: 0.26 * S,
            thickness: 0.020 * S,
            rayCount: 4,
            rayMat: matDark,
            parent: finPivot
        });

        const collarGeo = makeTaperedTube(
            [[0, 0.024 * S, 0.04 * S], [sgn * 0.036 * S, 0, -0.01 * S], [0, -0.020 * S, -0.05 * S]],
            [0.018 * S, 0.022 * S, 0.015 * S], 8, 6
        );
        finPivot.add(makeMesh(`swordfish_pec_collar_${side}`, collarGeo, matBody));
        collarGeo.dispose();

        const pelvBase = torsoSpec.evalSurfaceAt(L.halfL * 0.20, sgn * (148 * Math.PI / 180), -0.012 * S);
        const pelvGeo = makeTaperedTube(
            [
                [pelvBase[0], pelvBase[1], pelvBase[2]],
                [pelvBase[0] + sgn * 0.05 * S, pelvBase[1] - 0.10 * S, pelvBase[2] - 0.12 * S],
                [pelvBase[0] + sgn * 0.06 * S, pelvBase[1] - 0.18 * S, pelvBase[2] - 0.24 * S]
            ],
            [0.018 * S, 0.012 * S, 0.004 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, -0.6, 0] }
        );
        bodyPivot.add(makeMesh(`swordfish_pelvic_${side}`, pelvGeo, matFin));
        pelvGeo.dispose();
    }

    const analBase = torsoSpec.evalSurfaceAt(-L.halfL * 0.34, Math.PI, -0.014 * S);
    const analGeo = makeTaperedTube(
        [
            [0, analBase[1], analBase[2] + 0.04 * S],
            [0, analBase[1] - 0.12 * S, analBase[2] - 0.06 * S],
            [0, analBase[1] - 0.20 * S, analBase[2] - 0.18 * S]
        ],
        [0.024 * S, 0.016 * S, 0.005 * S], 8, 6, { profile: 'd_trim', normalHint: [0, -1, 0] }
    );
    bodyPivot.add(makeMesh('swordfish_anal_fin', analGeo, matFin));
    analGeo.dispose();

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S,
        style: 'aquatic_propulsion',
        name: 'swordfish_tail',
        length: L.tailLen,
        rMid: 0.068 * S,
        rTip: 0.026 * S,
        boneCount: 3,
        bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] } });
    }

    for (const sgn of [-1, 1]) {
        const keelGeo = makeTaperedTube(
            [[sgn * 0.022 * S, 0, 0.08 * S], [sgn * 0.054 * S, 0, -0.02 * S], [sgn * 0.018 * S, 0, -0.14 * S]],
            [0.009 * S, 0.014 * S, 0.007 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        tailRes.bones[1].add(makeMesh(`swordfish_caudal_keel_${sgn > 0 ? 'l' : 'r'}`, keelGeo, matDark));
        keelGeo.dispose();
    }

    const hubGeo = makeLatheProfile(
        [[0, -0.05 * S], [0.026 * S, -0.03 * S], [0.032 * S, 0.01 * S], [0.022 * S, 0.05 * S], [0, 0.06 * S]],
        10, [0.85, 1.0, 1.35]
    );
    const caudalHub = makeMesh('swordfish_caudal_hub', hubGeo, matBody);
    caudalHub.rotation.x = Math.PI * 0.5;
    caudalHub.position.set(0, 0, 0.01 * S);
    tailRes.tipBone.add(caudalHub);
    hubGeo.dispose();

    buildCreatureFin('swordfish_caudal_fluke', null, matFin, {
        scale: S,
        placement: 'caudal',
        zStart: 0.13 * S,
        zEnd: -0.13 * S,
        finSpan: L.finSpan * 0.96,
        sweepBack: 0.30 * S,
        thickness: 0.022 * S,
        embed: 0.028 * S,
        rayCount: 5,
        rayMat: matDark,
        parent: tailRes.tipBone
    });

    addSocket('head_top', headPivot, [0, 0.15 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.03 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('custom_bill_tip', headPivot, [0, 0.010 * S, billTipZ], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_impact'] });

    addAutoCollider(bodyPivot, { name: 'col_swordfish_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });
    addCollider({
        name: 'col_swordfish_bill',
        type: 'capsule',
        parentNode: headPivot,
        center: [0, 0.015 * S, billBaseZ + L.billLen * 0.54],
        radius: 0.044 * S,
        height: L.billLen,
        axis: 'z',
        layer: 'creature'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}