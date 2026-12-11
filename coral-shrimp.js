// Asset: coral_shrimp | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)

export const meta = {
    id: 'coral_shrimp',
    name: 'Coral Reef Shrimp',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'reef_cleaner', 'bioluminescent_accent'],
    sceneTags: ['shrimp', 'crustacean', 'aquatic', 'underwater', 'reef', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_crimson', options: ['coral_crimson', 'mantis_jade', 'crystal_sakura', 'abyssal_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.96, min: 0.80, max: 1.18, step: 0.06 },
        antennaSpan: { type: 'number', group: 'proportion', default: 0.78, min: 0.54, max: 1.06, step: 0.08 },
        crestStyle: { type: 'select', group: 'structure', default: 'serrated_rostrum', options: ['serrated_rostrum', 'regal_plume', 'smooth_shell'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coral Reef Shrimp', values: { colorway: 'coral_crimson', accentColor: '', bodyLength: 0.96, antennaSpan: 0.78, crestStyle: 'serrated_rostrum', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sakura Baby Shrimp', values: { colorway: 'crystal_sakura', accentColor: '', bodyLength: 0.80, antennaSpan: 0.54, crestStyle: 'smooth_shell', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Mantis Prawn', values: { colorway: 'mantis_jade', accentColor: '', bodyLength: 1.18, antennaSpan: 1.06, crestStyle: 'regal_plume', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Reef', values: { colorway: 'abyssal_amber', accentColor: '#00E5FF', bodyLength: 1.02, antennaSpan: 0.86, crestStyle: 'regal_plume', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Darting Prawn', values: { colorway: 'coral_crimson', accentColor: '#FF9E2C', bodyLength: 0.90, antennaSpan: 0.94, crestStyle: 'smooth_shell', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['hermit_crab', 'coral_reef_cluster', 'glowing_jellyfish', 'sea_horse_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildStylizedEye,
        buildCreatureTail, makeTaperedTube, makeCurvedPatch, makeFaceted,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_crimson', 'mantis_jade', 'crystal_sakura', 'abyssal_amber'], 'coral_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.80, 1.18, 0.96);
    const antennaSpan = clamp(options.antennaSpan, 0.54, 1.06, 0.78);
    const crestStyle = pick(options.crestStyle, ['serrated_rostrum', 'regal_plume', 'smooth_shell'], 'serrated_rostrum');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, antennaSpan, crestStyle, nightMode, scale: S });

    const PALETTES = {
        coral_crimson: { body: '#E35642', stripe: '#FFF6E5', belly: '#F7B79B', limb: '#C73D32', pearl: '#F2E5C9', glow: '#FF9E2C', eye: '#1A1E26' },
        mantis_jade: { body: '#2B9A82', stripe: '#E4F7E6', belly: '#89D1B9', limb: '#1E6E64', pearl: '#D4A24C', glow: '#00E5FF', eye: '#132429' },
        crystal_sakura: { body: '#F28B9C', stripe: '#FFF6F8', belly: '#FAD2DA', limb: '#D46278', pearl: '#F7E7CE', glow: '#FF3B6B', eye: '#241822' },
        abyssal_amber: { body: '#D97B29', stripe: '#FFE8B8', belly: '#E6A868', limb: '#8F4619', pearl: '#B8C4D0', glow: '#00E5FF', eye: '#161B24' }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.19 * S,
        chestRy: 0.21 * S,
        headLen: 0.34 * S,
        antennaReach: antennaSpan * S,
        tailLen: 0.52 * S,
        rEye: 0.044 * S
    });

    const matBody = makeMat('mat_shrimp_body', 'organic_skin', {
        color: pal.body, roughness: 0.34, metalness: 0.06,
        clearcoat: 0.38, clearcoatRoughness: 0.18, microKind: 'scales'
    });
    const matStripe = makeMat('mat_shrimp_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.44, metalness: 0.04
    });
    const matBelly = makeMat('mat_shrimp_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.54, metalness: 0.02
    });
    const matLimb = makeMat('mat_shrimp_limb', 'cloth_accent', {
        color: pal.limb, roughness: 0.62, metalness: 0.04
    });
    const matPearl = makeMat('mat_shrimp_pearl', 'metal_hardware', {
        color: pal.pearl, roughness: 0.26, metalness: 0.54
    });
    const matGlow = makeMat('mat_shrimp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shrimp_body) matByName.mat_shrimp_body.color.set(p.body);
        if (matByName.mat_shrimp_stripe) matByName.mat_shrimp_stripe.color.set(p.stripe);
        if (matByName.mat_shrimp_belly) matByName.mat_shrimp_belly.color.set(p.belly);
        if (matByName.mat_shrimp_limb) matByName.mat_shrimp_limb.color.set(p.limb);
        if (matByName.mat_shrimp_pearl) matByName.mat_shrimp_pearl.color.set(p.pearl);
        if (matByName.mat_shrimp_glow) {
            matByName.mat_shrimp_glow.color.set(g);
            setDayEmissive(matByName.mat_shrimp_glow, g, 0.38);
            setNightEmissive(matByName.mat_shrimp_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.68, 0.04 * S, {
        dorsalRidge: 0.14, sternalKeel: 0.06, bellyFlat: 0.24
    });
    bodyPivot.add(markNamedPart(makeMesh('shrimp_carapace', torsoSpec.makeTorsoGeo(), matBody)));

    const sMid = torsoSpec.evalAtZ(0);
    const bellyMesh = makeMesh('shrimp_belly', makeCurvedPatch(sMid.rx * 1.24, L.len * 0.62, 0.010 * S, 1 / (sMid.rx * 1.08), 0, { oval: 0.88 }), matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.006 * S, 0);
    bodyPivot.add(bellyMesh);

    const tergiteZs = [0.24, 0.04, -0.16, -0.34];
    for (const [idx, zFrac] of tergiteZs.entries()) {
        const zPos = L.len * zFrac;
        const pts = [];
        for (const deg of [-102, -55, 0, 55, 102]) {
            const p = torsoSpec.evalSurfaceAt(zPos, (deg * Math.PI) / 180, 0.008 * S);
            pts.push([p[0], p[1], p[2] - (Math.abs(deg) > 60 ? 0.022 * S : 0)]);
        }
        const rBand = (0.026 - idx * 0.0025) * S;
        const plate = makeMesh(`shrimp_tergite_${idx + 1}`, makeTaperedTube(pts, [rBand * 0.65, rBand, rBand * 1.15, rBand, rBand * 0.65], 12, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matBody);
        bodyPivot.add(plate);

        if (idx < 3) {
            const zStripe = zPos - 0.065 * S;
            const sPts = [];
            for (const deg of [-96, -48, 0, 48, 96]) {
                sPts.push(torsoSpec.evalSurfaceAt(zStripe, (deg * Math.PI) / 180, 0.006 * S));
            }
            bodyPivot.add(makeMesh(`shrimp_stripe_${idx + 1}`, makeTaperedTube(sPts, [0.010 * S, 0.015 * S, 0.017 * S, 0.015 * S, 0.010 * S], 10, 6, { profile: 'strap', normalHint: [0, 1, 0] }), matStripe));
        }
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [pIdx, zF] of [0.18, -0.18].entries()) {
            const pt = torsoSpec.evalSurfaceAt(L.len * zF, sgn * ((88 * Math.PI) / 180), 0.004 * S);
            const dot = makeMesh(`shrimp_photophore_${tag}_${pIdx + 1}`, makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matGlow, false);
            dot.position.set(pt[0], pt[1], pt[2]);
            bodyPivot.add(dot);
        }
    }

    const asymPt = torsoSpec.evalSurfaceAt(L.len * 0.14, (64 * Math.PI) / 180, -0.004 * S);
    const pearlMesh = makeMesh('shrimp_flank_pearl', new THREE.SphereGeometry(0.032 * S, 12, 10), matPearl);
    pearlMesh.position.set(asymPt[0] + 0.010 * S, asymPt[1] + 0.006 * S, asymPt[2]);
    bodyPivot.add(pearlMesh);
    const pearlCup = makeMesh('shrimp_flank_barnacle_1', makeFaceted(new THREE.CylinderGeometry(0.016 * S, 0.024 * S, 0.022 * S, 7)), matStripe);
    pearlCup.position.set(asymPt[0], asymPt[1] - 0.016 * S, asymPt[2] - 0.024 * S);
    pearlCup.rotation.set(0.2, 0.3, -0.9);
    bodyPivot.add(pearlCup);
    const pearlCup2 = makeMesh('shrimp_flank_barnacle_2', makeFaceted(new THREE.CylinderGeometry(0.011 * S, 0.018 * S, 0.018 * S, 7)), matStripe);
    pearlCup2.position.set(asymPt[0] - 0.004 * S, asymPt[1] + 0.022 * S, asymPt[2] - 0.018 * S);
    pearlCup2.rotation.set(-0.2, 0.1, -0.75);
    bodyPivot.add(pearlCup2);

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.02 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-30, 30], z: [-15, 15] }
    }));
    const headSpec = {
        headProfile: 'arthropod_insect', headLen: L.headLen,
        craniumW: 0.25 * S, craniumH: 0.21 * S, snoutW: 0.15 * S, snoutH: 0.11 * S, snoutDrop: 0.02 * S
    };
    const headMesh = markNamedPart(makeMesh('shrimp_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const rostrumPts = [
        [0, 0.075 * S, 0.02 * S],
        [0, 0.105 * S, 0.18 * S],
        [0, 0.125 * S, 0.34 * S],
        [0, 0.155 * S, 0.44 * S]
    ];
    headPivot.add(markNamedPart(makeMesh('shrimp_rostrum', makeTaperedTube(rostrumPts, [0.032 * S, 0.024 * S, 0.015 * S, 0.006 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }), matStripe)));

    if (crestStyle === 'serrated_rostrum') {
        for (let i = 0; i < 4; i++) {
            const t = i / 3;
            const zT = (0.10 + t * 0.24) * S;
            const yT = (0.10 + t * 0.038) * S;
            const toothPts = [[0, yT - 0.012 * S, zT], [0, yT + (0.034 - t * 0.008) * S, zT + 0.016 * S]];
            headPivot.add(makeMesh(`shrimp_rostrum_tooth_${i + 1}`, makeTaperedTube(toothPts, [0.011 * S, 0.003 * S], 4, 5), matBody));
        }
    } else if (crestStyle === 'regal_plume') {
        for (const [pIdx, xOff] of [-0.045, 0, 0.045].entries()) {
            const lift = pIdx === 1 ? 0.24 : 0.19;
            const plumePts = [
                [xOff * S, 0.08 * S, 0.06 * S],
                [xOff * 1.4 * S, lift * S, -0.04 * S],
                [xOff * 1.8 * S, (lift - 0.03) * S, -0.22 * S],
                [xOff * 1.6 * S, (lift - 0.09) * S, -0.34 * S]
            ];
            headPivot.add(makeMesh(`shrimp_regal_plume_${pIdx + 1}`, makeTaperedTube(plumePts, [0.014 * S, 0.012 * S, 0.009 * S, 0.004 * S], 10, 6, { profile: 'ribbon', normalHint: [0, 1, 0] }), matGlow, false));
        }
        const tipOrb = makeMesh('shrimp_rostrum_orb', makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)), matGlow, false);
        tipOrb.position.set(0, 0.155 * S, 0.44 * S);
        headPivot.add(tipOrb);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stalkPts = [
            [sgn * 0.055 * S, 0.035 * S, 0.12 * S],
            [sgn * 0.095 * S, 0.078 * S, 0.20 * S],
            [sgn * 0.118 * S, 0.105 * S, 0.235 * S]
        ];
        headPivot.add(makeMesh(`shrimp_eyestalk_${tag}`, makeTaperedTube(stalkPts, [0.020 * S, 0.018 * S, 0.022 * S], 6, 7), matBody));
        const eyeRes = buildStylizedEye(`shrimp_eye_${tag}`, {
            radius: L.rEye, irisColor: pal.eye, scleraColor: '#1B2230',
            pupilShape: 'round', highlightStyle: 'anime_dual', showLash: false, showEyelid: false
        });
        eyeRes.group.position.set(sgn * 0.122 * S, 0.110 * S, 0.242 * S);
        eyeRes.group.rotation.y = sgn * 0.48;
        headPivot.add(eyeRes.group);

        const scalePlate = makeMesh(`shrimp_scale_${tag}`, makeCurvedPatch(0.075 * S, 0.15 * S, 0.010 * S, sgn * 2.2, 0.8, { oval: 0.92 }), matStripe);
        scalePlate.position.set(sgn * 0.088 * S, -0.008 * S, 0.24 * S);
        scalePlate.rotation.set(Math.PI * 0.46, sgn * 0.28, sgn * 0.22);
        headPivot.add(scalePlate);

        const asymWave = sgn > 0 ? 0.05 * S : -0.03 * S;
        const antPts = [
            [sgn * 0.055 * S, 0.015 * S, 0.18 * S],
            [sgn * (0.18 * S + L.antennaReach * 0.18), 0.065 * S + asymWave * 0.4, 0.34 * S + L.antennaReach * 0.14],
            [sgn * (0.28 * S + L.antennaReach * 0.32), 0.13 * S + asymWave, 0.08 * S - L.antennaReach * 0.15],
            [sgn * (0.24 * S + L.antennaReach * 0.26), 0.16 * S - asymWave * 0.6, -0.26 * S - L.antennaReach * 0.56],
            [sgn * (0.16 * S + L.antennaReach * 0.18), 0.10 * S + asymWave * 0.5, -0.52 * S - L.antennaReach * 0.72]
        ];
        headPivot.add(makeMesh(`shrimp_antenna_${tag}`, makeTaperedTube(antPts, [0.013 * S, 0.010 * S, 0.007 * S, 0.005 * S, 0.003 * S], 18, 5), matStripe));

        const feelerPts = [
            [sgn * 0.032 * S, 0.025 * S, 0.20 * S],
            [sgn * 0.075 * S, 0.075 * S, 0.36 * S],
            [sgn * 0.115 * S, 0.115 * S, 0.48 * S + L.antennaReach * 0.16]
        ];
        headPivot.add(makeMesh(`shrimp_antennule_${tag}`, makeTaperedTube(feelerPts, [0.009 * S, 0.006 * S, 0.003 * S], 10, 5), matLimb));
    }

    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headPivot, [0, -0.055 * S, 0.16 * S], {
        role: 'jaw_mouth', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 32] }
    }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const palpPts = [
            [sgn * 0.030 * S, 0.012 * S, -0.015 * S],
            [sgn * 0.045 * S, -0.024 * S, 0.048 * S],
            [sgn * 0.016 * S, -0.032 * S, 0.088 * S]
        ];
        jawPivot.add(makeMesh(`shrimp_mandible_${tag}`, makeTaperedTube(palpPts, [0.014 * S, 0.012 * S, 0.008 * S], 6, 6), matLimb));
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cPt = torsoSpec.evalSurfaceAt(L.halfL * 0.44, sgn * ((116 * Math.PI) / 180), -0.022 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, cPt, {
            role: 'cheliped_claw', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 35], y: [-30, 30], z: [-25, 25] }
        }));
        const armPts = [
            [-sgn * 0.018 * S, 0.012 * S, 0],
            [sgn * 0.075 * S, -0.055 * S, 0.085 * S],
            [sgn * 0.095 * S, -0.072 * S, 0.21 * S],
            [sgn * 0.058 * S, -0.048 * S, 0.30 * S]
        ];
        finPivot.add(makeMesh(`shrimp_cheliped_arm_${side}`, makeTaperedTube(armPts, [0.022 * S, 0.018 * S, 0.016 * S, 0.026 * S], 10, 7), matLimb));

        const clawOuter = [
            [sgn * 0.058 * S, -0.048 * S, 0.29 * S],
            [sgn * 0.078 * S, -0.036 * S, 0.36 * S],
            [sgn * 0.036 * S, -0.040 * S, 0.42 * S]
        ];
        finPivot.add(makeMesh(`shrimp_pincer_outer_${side}`, makeTaperedTube(clawOuter, [0.025 * S, 0.021 * S, 0.007 * S], 8, 6), matBody));

        const clawInner = [
            [sgn * 0.046 * S, -0.056 * S, 0.30 * S],
            [sgn * 0.024 * S, -0.068 * S, 0.35 * S],
            [sgn * 0.026 * S, -0.052 * S, 0.405 * S]
        ];
        finPivot.add(makeMesh(`shrimp_pincer_inner_${side}`, makeTaperedTube(clawInner, [0.018 * S, 0.014 * S, 0.006 * S], 7, 6), matStripe));
    }

    const legZs = [0.22, 0.06, -0.10];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [lIdx, zF] of legZs.entries()) {
            const rootPt = torsoSpec.evalSurfaceAt(L.len * zF, sgn * ((132 * Math.PI) / 180), -0.022 * S);
            const legPts = [
                [rootPt[0], rootPt[1] + 0.01 * S, rootPt[2]],
                [rootPt[0] + sgn * 0.085 * S, rootPt[1] - 0.075 * S, rootPt[2] + 0.025 * S],
                [rootPt[0] + sgn * 0.062 * S, rootPt[1] - 0.165 * S, rootPt[2] + 0.058 * S - lIdx * 0.016 * S]
            ];
            bodyPivot.add(makeMesh(`shrimp_walk_leg_${side}_${lIdx + 1}`, makeTaperedTube(legPts, [0.014 * S, 0.010 * S, 0.005 * S], 8, 5), matLimb));
        }

        const pleoZs = [-0.22, -0.32, -0.41];
        for (const [pIdx, zF] of pleoZs.entries()) {
            const pRoot = torsoSpec.evalSurfaceAt(L.len * zF, sgn * ((144 * Math.PI) / 180), -0.016 * S);
            const pPts = [
                [pRoot[0], pRoot[1] + 0.01 * S, pRoot[2]],
                [pRoot[0] + sgn * 0.028 * S, pRoot[1] - 0.068 * S, pRoot[2] - 0.024 * S],
                [pRoot[0] + sgn * 0.020 * S, pRoot[1] - 0.115 * S, pRoot[2] - 0.052 * S]
            ];
            bodyPivot.add(makeMesh(`shrimp_pleopod_${side}_${pIdx + 1}`, makeTaperedTube(pPts, [0.012 * S, 0.015 * S, 0.006 * S], 6, 5, { profile: 'ribbon', normalHint: [0, 0, 1] }), matBelly));
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'shrimp_tail',
        length: L.tailLen, droopY: -0.10 * S, rMid: 0.082 * S, rTip: 0.038 * S,
        boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const [bIdx, b] of tailRes.bones.entries()) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-30, 30], y: [-28, 28] } });
        if (bIdx === 1 || bIdx === 2) {
            const rSeg = (0.095 - bIdx * 0.018) * S;
            const ringPts = [
                [-rSeg, -0.01 * S, 0.01 * S],
                [-rSeg * 0.72, rSeg * 0.85, 0],
                [0, rSeg * 1.08, -0.006 * S],
                [rSeg * 0.72, rSeg * 0.85, 0],
                [rSeg, -0.01 * S, 0.01 * S]
            ];
            b.add(makeMesh(`shrimp_tail_plate_${bIdx}`, makeTaperedTube(ringPts, [0.010 * S, 0.016 * S, 0.018 * S, 0.016 * S, 0.010 * S], 8, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }), matStripe));
        }
    }

    const tipBone = tailRes.tipBone;
    const telson = makeMesh('shrimp_telson', makeCurvedPatch(0.075 * S, 0.22 * S, 0.014 * S, 0, 1.4, { oval: 0.92 }), matBody);
    telson.position.set(0, 0.008 * S, -0.095 * S);
    telson.rotation.x = Math.PI * 0.5 + 0.16;
    tipBone.add(telson);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const innerBlade = makeMesh(`shrimp_uropod_inner_${side}`, makeCurvedPatch(0.085 * S, 0.24 * S, 0.012 * S, sgn * 0.8, 1.1, { oval: 0.90 }), matStripe);
        innerBlade.position.set(sgn * 0.056 * S, -0.004 * S, -0.105 * S);
        innerBlade.rotation.set(Math.PI * 0.5 + 0.12, -sgn * 0.42, sgn * 0.10);
        tipBone.add(innerBlade);

        const outerBlade = makeMesh(`shrimp_uropod_outer_${side}`, makeCurvedPatch(0.098 * S, 0.27 * S, 0.012 * S, sgn * 0.9, 1.0, { oval: 0.88 }), matBody);
        outerBlade.position.set(sgn * 0.118 * S, -0.010 * S, -0.095 * S);
        outerBlade.rotation.set(Math.PI * 0.5 + 0.08, -sgn * 0.82, sgn * 0.16);
        tipBone.add(outerBlade);

        const spot = makeMesh(`shrimp_uropod_glow_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), matGlow, false);
        spot.position.set(sgn * 0.175 * S, -0.018 * S, -0.155 * S);
        tipBone.add(spot);
    }

    addSocket('head_top', headPivot, [0, 0.14 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.02 * S, 0.08 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_shrimp_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });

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