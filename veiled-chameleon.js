// Asset: veiled_chameleon | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 2A pet_companion | Rig: quadruped_creature (Hybrid Skinned)
// Proportions: vinyl_chibi mochi chameleon with turret eyes, casque crest, zygodactyl paws & coiled tail

export const meta = {
    id: 'veiled_chameleon',
    name: 'Veiled Chameleon',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'chameleon', 'reptile', 'lizard', 'tropical', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_tropical', options: ['emerald_tropical', 'sunset_panther', 'biolum_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.24, max: 0.31, step: 0.01 },
        crestStyle: { type: 'select', group: 'structure', default: 'tall_casque', options: ['tall_casque', 'rounded_crown', 'horned_tricorn'] },
        hasTerrariumHarness: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Veiled', values: { colorway: 'emerald_tropical', accentColor: '', bodyLength: 0.27, crestStyle: 'tall_casque', hasTerrariumHarness: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Hatchling Sprout', values: { colorway: 'emerald_tropical', accentColor: '', bodyLength: 0.24, crestStyle: 'rounded_crown', hasTerrariumHarness: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Panther Chonk', values: { colorway: 'sunset_panther', accentColor: '', bodyLength: 0.31, crestStyle: 'tall_casque', hasTerrariumHarness: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Biolum', values: { colorway: 'biolum_indigo', accentColor: '#00E5FF', bodyLength: 0.27, crestStyle: 'horned_tricorn', hasTerrariumHarness: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tricorn Wild', values: { colorway: 'sunset_panther', accentColor: '#FF9E2C', bodyLength: 0.29, crestStyle: 'horned_tricorn', hasTerrariumHarness: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tropical_terrarium_branch', 'golden_vinyl_ranger', 'bamboo_insect_feeder', 'fern_planter_pot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, makeSkinnedLimb, makeSkinnedTube,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_tropical', 'sunset_panther', 'biolum_indigo'], 'emerald_tropical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.31, 0.27);
    const crestStyle = pick(options.crestStyle, ['tall_casque', 'rounded_crown', 'horned_tricorn'], 'tall_casque');
    const hasTerrariumHarness = options.hasTerrariumHarness !== undefined ? Boolean(options.hasTerrariumHarness) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crestStyle, hasTerrariumHarness, nightMode, scale: S });

    const PALETTES = {
        emerald_tropical: {
            skin: '#49B664', belly: '#E8F7C8', stripe: '#2A7F54', horn: '#F4E6C4',
            harness: '#6E4726', brass: '#D4A24C', leaf: '#76C945', glow: '#FF9E2C'
        },
        sunset_panther: {
            skin: '#2FA39A', belly: '#FFF2CC', stripe: '#E35B4C', horn: '#FFE5B4',
            harness: '#5A3A22', brass: '#E6B84C', leaf: '#4AA85C', glow: '#FF9E2C'
        },
        biolum_indigo: {
            skin: '#3F56B8', belly: '#D6ECFF', stripe: '#7A3EB1', horn: '#C7E8FF',
            harness: '#3A414A', brass: '#B8C4D0', leaf: '#2FA39A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_tropical;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.215 * S,
        craniumW: 0.224 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.092 * S,
        chestRy: 0.098 * S,
        legLen: 0.105 * S,
        hipY: 0.145 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        rEye: 0.026 * S,
        rTurret: 0.036 * S
    });

    const matSkin = makeMat('mat_chameleon_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.45, metalness: 0.02,
        microKind: 'scales', aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_chameleon_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matStripe = makeMat('mat_chameleon_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.43, metalness: 0.03,
        microKind: 'scales', aoShadowTint: 'plum_vinyl'
    });
    const matHorn = makeMat('mat_chameleon_horn', 'organic_skin', {
        color: pal.horn, roughness: 0.56, metalness: 0.02, microKind: 'horn_bone'
    });
    const matEye = makeMat('mat_chameleon_eye', 'glass_clear', {
        color: '#181B22', roughness: 0.08, metalness: 0.12
    });
    const matCatchlight = makeMat('mat_chameleon_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_chameleon_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matTongue = makeMat('mat_chameleon_tongue', 'organic_skin', {
        color: '#F26D85', roughness: 0.34, metalness: 0.02
    });
    const matHarness = makeMat('mat_harness_leather', 'cloth_accent', {
        color: pal.harness, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_harness_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54
    });
    const matLeaf = makeMat('mat_harness_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.62, metalness: 0.02
    });
    const matOrb = makeMat('mat_firefly_orb', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_tropical;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chameleon_skin) matByName.mat_chameleon_skin.color.set(p.skin);
        if (matByName.mat_chameleon_belly) matByName.mat_chameleon_belly.color.set(p.belly);
        if (matByName.mat_chameleon_stripe) matByName.mat_chameleon_stripe.color.set(p.stripe);
        if (matByName.mat_chameleon_horn) matByName.mat_chameleon_horn.color.set(p.horn);
        if (matByName.mat_harness_leather) matByName.mat_harness_leather.color.set(p.harness);
        if (matByName.mat_harness_brass) matByName.mat_harness_brass.color.set(p.brass);
        if (matByName.mat_harness_leaf) matByName.mat_harness_leaf.color.set(p.leaf);
        if (matByName.mat_firefly_orb) {
            matByName.mat_firefly_orb.color.set(g);
            setDayEmissive(matByName.mat_firefly_orb, g, 0.18);
            setNightEmissive(matByName.mat_firefly_orb, g, 1.4);
        }
    });

    // ---- 1. Root & Plump Loaf Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.95, 0.96, 0.016 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('chameleon_torso', torsoGeo, matSkin)));
    torsoGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    // Ventral countershading belly patch
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('chameleon_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    // Flush chameleon tiger-stripes (thickness <= 0.0028 * S)
    const stripeBands = [
        [-L.halfL * 0.56, -L.halfL * 0.34],
        [-L.halfL * 0.11, L.halfL * 0.11],
        [L.halfL * 0.32, L.halfL * 0.52]
    ];
    stripeBands.forEach(([zA, zB], idx) => {
        const stGeo = makeConformedSaddlePad(torsoSpec, zA, zB, {
            segZ: 4, segA: lodSeg(14, 8), spanAngleDeg: 140,
            thickness: 0.0026 * S, clearance: -0.0004 * S
        });
        bodyPivot.add(makeMesh(`chameleon_stripe_${idx + 1}`, stGeo, matStripe));
        stGeo.dispose();
    });

    // Soft dorsal spine beads along back ridge (front_34, back_34 & top_down silhouette)
    const rSpineBead = 0.012 * S;
    const spineBeadGeo = makeSmoothBlob(rSpineBead, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.72, scaleY: 1.18, scaleZ: 1.05 });
    for (let i = 0; i < 6; i++) {
        const frac = -0.66 + i * 0.25;
        const zPos = L.halfL * frac;
        const sl = torsoSpec.evalAtZ(zPos);
        const beadScale = 1.0 - Math.abs(frac) * 0.25;
        const beadMat = (i === 2 || i === 4) ? matOrb : matStripe;
        const bead = makeMesh(`chameleon_spine_bead_${i + 1}`, spineBeadGeo, beadMat);
        bead.scale.setScalar(beadScale);
        bead.position.set(0, sl.topY - 0.004 * S, zPos);
        bodyPivot.add(bead);
    }
    spineBeadGeo.dispose();

    // ---- 2. Neck, Head, Turret Eyes & Facial Morphs ----
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.44, L.halfL * 0.70], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.032 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true,
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        cheekFullness: 0.09,
        snoutProtrude: 0.13,
        faceFlatten: 0.08
    });
    const headMesh = markNamedPart(makeMesh('chameleon_head', headGeo, matSkin));
    headPivot.add(headMesh);
    headGeo.dispose();

    // Chameleon turret eyelids + glossy eyes + dual catchlights (snapped to headMesh)
    const turretGeo = new THREE.SphereGeometry(L.rTurret, lodSeg(12, 8), lodSeg(10, 6));
    turretGeo.scale(1.02, 1.06, 0.62);
    const eyeGeo = new THREE.SphereGeometry(L.rEye, lodSeg(12, 8), lodSeg(10, 6));
    eyeGeo.scale(0.96, 1.04, 0.56);
    const clBigGeo = new THREE.SphereGeometry(L.rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(L.rEye * 0.13, 6, 6);

    const eyeMeshes = {};
    const turretMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const turretM = makeMesh(`chameleon_eye_turret_${side}`, turretGeo, matStripe);
        snapToSurface(turretM, headMesh, { parent: headPivot, azimuthDeg: sgn * 31, elevationDeg: -2, normalOffset: -L.rTurret * 0.34 });
        turretMeshes[side] = turretM;

        const eyeM = makeMesh(`chameleon_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`chameleon_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-L.rEye * 0.24, L.rEye * 0.28, L.rEye * 0.44);
        const clB = makeMesh(`chameleon_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(L.rEye * 0.24, -L.rEye * 0.22, L.rEye * 0.44);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 31, elevationDeg: -2, normalOffset: L.rTurret * 0.08 });
        eyeMeshes[side] = eyeM;
    }
    turretGeo.dispose(); eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    // Snout tip + compact muzzle puffs + soft blush
    const noseGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.28, scaleY: 0.82, scaleZ: 0.72 });
    const noseMesh = makeMesh('chameleon_snout_tip', noseGeo, matStripe, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -12, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.12, scaleY: 0.84, scaleZ: 0.76 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`chameleon_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`chameleon_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 42, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    // Articulated Jaw + Curled Pink Tongue Tip
    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, 0.026 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 32] }
    }));
    const chinGeo = makeRoundedBox(0.095 * S, 0.028 * S, 0.088 * S, 0.012 * S, 2, 2.35);
    const chinMesh = makeMesh('chameleon_lower_jaw', chinGeo, matBelly);
    chinMesh.position.set(0, -0.014 * S, 0.024 * S);
    jawPivot.add(chinMesh);
    chinGeo.dispose();

    const tongueGeo = makeTaperedTube(
        [[0, 0, 0], [0, -0.002 * S, 0.028 * S], [0, 0.006 * S, 0.042 * S]],
        [0.010 * S, 0.011 * S, 0.014 * S], 10, 8, { profile: 'round' }
    );
    const tongueMesh = makeMesh('chameleon_tongue_tip', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, 0.002 * S, 0.046 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    // Synchronized glTF 2.0 Facial Morphs
    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: turretMeshes.l, partRole: 'eye_cornea' },
            { mesh: turretMeshes.r, partRole: 'eye_cornea' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    // ---- 3. Signature Casque Crest / Horns (Structure Knob) ----
    const crestPivot = makeBonePivot('crest_pivot', headPivot, [0, 0.056 * S, -0.01 * S], {
        role: 'crest_accent', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 12], z: [-15, 15] }
    });
    const crestOff = makeBoneOffset(crestPivot, 'crest_off', [0, 0, 0.05], [0, 0, 0], { isPreview: false });

    // Twin sculpted brow-ridge flanges (always present for chameleon silhouette)
    const browGeo = makeTaperedTube(
        [[0, 0, 0.055 * S], [0.014 * S, 0.012 * S, 0.01 * S], [0.008 * S, 0.022 * S, -0.045 * S]],
        [0.009 * S, 0.012 * S, 0.010 * S], 10, 8, { profile: 'round' }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const brow = makeMesh(`chameleon_brow_ridge_${side}`, browGeo, matStripe);
        brow.position.set(sgn * 0.048 * S, 0.022 * S, 0.01 * S);
        brow.rotation.y = sgn * 0.14;
        headPivot.add(brow);
    }
    browGeo.dispose();

    if (crestStyle === 'tall_casque') {
        const casqueGeo = makeBeveledExtrude(
            [
                [-0.072 * S, -0.024 * S],
                [0.052 * S, -0.016 * S],
                [0.016 * S, 0.088 * S],
                [-0.052 * S, 0.118 * S],
                [-0.092 * S, 0.048 * S]
            ],
            0.036 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.016 * S }
        );
        const casqueMesh = markNamedPart(makeMesh('chameleon_casque_fin', casqueGeo, matSkin));
        casqueMesh.position.set(0, -0.006 * S, -0.012 * S);
        crestOff.add(casqueMesh);
        casqueGeo.dispose();

        const pipGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.85, scaleY: 1.1, scaleZ: 1.0 });
        const pipCoords = [
            [0, 0.074 * S, 0.012 * S],
            [0, 0.104 * S, -0.038 * S],
            [0, 0.054 * S, -0.084 * S]
        ];
        pipCoords.forEach((pt, idx) => {
            const pip = makeMesh(`chameleon_casque_pip_${idx + 1}`, pipGeo, matHorn);
            pip.position.set(pt[0], pt[1], pt[2]);
            crestOff.add(pip);
        });
        pipGeo.dispose();
    } else if (crestStyle === 'rounded_crown') {
        const crownGeo = makeSmoothBlob(0.052 * S, { wSeg: 12, hSeg: 10, amp: 0.03, scaleX: 0.78, scaleY: 0.92, scaleZ: 1.24 });
        const crownMesh = markNamedPart(makeMesh('chameleon_rounded_casque', crownGeo, matSkin));
        crownMesh.position.set(0, 0.016 * S, -0.022 * S);
        crestOff.add(crownMesh);
        crownGeo.dispose();

        const crownBandGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.095 * S, 0.010 * S, 2, 2.3);
        const crownBand = makeMesh('chameleon_crown_ridge', crownBandGeo, matStripe);
        crownBand.position.set(0, 0.048 * S, -0.024 * S);
        crestOff.add(crownBand);
        crownBandGeo.dispose();
    } else {
        // 'horned_tricorn' (Jackson's Chameleon 3-horn silhouette + low casque)
        const lowCasqueGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.86, scaleY: 0.72, scaleZ: 1.15 });
        const lowCasque = markNamedPart(makeMesh('chameleon_tricorn_casque', lowCasqueGeo, matSkin));
        lowCasque.position.set(0, 0.010 * S, -0.024 * S);
        crestOff.add(lowCasque);
        lowCasqueGeo.dispose();

        const hornGeo = makeTaperedTube(
            [[0, 0, -0.012 * S], [0, 0.008 * S, 0.036 * S], [0, 0.022 * S, 0.084 * S]],
            [0.014 * S, 0.009 * S, 0.003 * S], 10, 8, { profile: 'round' }
        );
        const rostralHorn = makeMesh('chameleon_horn_center', hornGeo, matHorn);
        rostralHorn.position.set(0, -0.020 * S, 0.082 * S);
        headPivot.add(rostralHorn);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const browHorn = makeMesh(`chameleon_horn_${side}`, hornGeo, matHorn);
            browHorn.position.set(sgn * 0.038 * S, 0.024 * S, 0.056 * S);
            browHorn.rotation.set(-0.12, sgn * 0.16, 0);
            headPivot.add(browHorn);
        }
        hornGeo.dispose();
    }

    // ---- 4. Optional Terrarium Explorer Harness & Hero Asymmetry ----
    if (hasTerrariumHarness) {
        const harnessPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            harnessPts.push([
                Math.sin(a) * 0.084 * S,
                0.032 * S - Math.cos(a) * 0.022 * S,
                L.halfL * 0.62 + Math.cos(a) * 0.076 * S
            ]);
        }
        const harnessGeo = makeTaperedTube(harnessPts, 0.013 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('chameleon_harness_strap', harnessGeo, matHarness)));
        harnessGeo.dispose();

        const claspGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.014 * S, 0.006 * S, 2, 2.2);
        const clasp = makeMesh('chameleon_harness_clasp', claspGeo, matBrass);
        clasp.position.set(-0.016 * S, 0.006 * S, L.halfL * 0.62 + 0.080 * S);
        bodyPivot.add(clasp);
        claspGeo.dispose();

        // Glowing firefly orb charm (localized night emissive accent)
        const orbMesh = makeMesh('chameleon_firefly_orb', new THREE.SphereGeometry(0.018 * S, 10, 8), matOrb, false);
        orbMesh.position.set(-0.018 * S, -0.014 * S, L.halfL * 0.62 + 0.084 * S);
        bodyPivot.add(orbMesh);

        // Asymmetric tilted tropical leaf badge on left flank (+X)
        const leafGeo = makeBeveledExtrude(
            [[0, 0], [0.024 * S, 0.016 * S], [0.014 * S, 0.056 * S], [0, 0.068 * S], [-0.014 * S, 0.056 * S], [-0.024 * S, 0.016 * S]],
            0.007 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.006 * S }
        );
        const leafBadge = makeMesh('chameleon_leaf_badge', leafGeo, matLeaf);
        leafBadge.position.set(sFront.rx * 0.88, sFront.cy + 0.012 * S, L.halfL * 0.56);
        leafBadge.rotation.set(0.12, Math.PI * 0.44, -0.22);
        bodyPivot.add(leafBadge);
        leafGeo.dispose();
    } else {
        // Subtle asymmetric cheek spot freckles when harness is off
        const dotGeo = makeSmoothBlob(0.009 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.35 });
        const dotA = makeMesh('chameleon_flank_spot_1', dotGeo, matHorn, false);
        snapToSurface(dotA, headMesh, { parent: headPivot, azimuthDeg: 58, elevationDeg: -6, normalOffset: -0.001 * S });
        const dotB = makeMesh('chameleon_flank_spot_2', dotGeo, matHorn, false);
        dotB.scale.setScalar(0.72);
        snapToSurface(dotB, headMesh, { parent: headPivot, azimuthDeg: 66, elevationDeg: -16, normalOffset: -0.001 * S });
        dotGeo.dispose();
    }

    // ---- 5. Plump Chibi Legs & Zygodactyl Mitten-Paws (Flat on y = 0) ----
    const pawPadGeo = makeRoundedBox(0.052 * S, 0.028 * S, 0.058 * S, 0.012 * S, 2, 2.3);
    const toeLobeGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.88, scaleY: 0.72, scaleZ: 1.32 });
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.022 * S);
        legPairLens[prefix] = pairLegLen;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSkin, {
                upperLen: pairLegLen * 0.54,
                lowerLen: pairLegLen * 0.46,
                rTop: 0.032 * S,
                rJoint: 0.026 * S,
                rEnd: 0.022 * S,
                chubbyFlare: 0.18,
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.64), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`chameleon_paw_${prefix}${side}`, pawPadGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.008 * S);
            leg.lowerBone.add(paw);

            // Twin opposable zygodactyl mitten-toe lobes
            for (const toeSgn of [-1, 1]) {
                const toe = makeMesh(`chameleon_toe_${prefix}${side}_${toeSgn > 0 ? 'o' : 'i'}`, toeLobeGeo, matSkin);
                toe.position.set(
                    leg.endLocalPos[0] + toeSgn * 0.015 * S,
                    leg.endLocalPos[1] - 0.011 * S,
                    leg.endLocalPos[2] + 0.026 * S
                );
                toe.rotation.y = toeSgn * 0.28;
                leg.lowerBone.add(toe);
            }
        }
    }
    pawPadGeo.dispose();
    toeLobeGeo.dispose();

    // ---- 6. Iconic Prehensile Spiral Coiled Tail (Unified Skinned Skeleton) ----
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.012 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    }));

    const tailPts = [
        [0, 0, 0.032 * S],
        [0, -0.006 * S, -0.048 * S],
        [0, -0.028 * S, -0.108 * S],
        [0, -0.068 * S, -0.128 * S],
        [0, -0.098 * S, -0.088 * S],
        [0, -0.084 * S, -0.046 * S],
        [0, -0.052 * S, -0.052 * S],
        [0, -0.054 * S, -0.082 * S]
    ];
    const tailRadii = [
        0.036 * S, 0.030 * S, 0.024 * S, 0.020 * S,
        0.017 * S, 0.014 * S, 0.012 * S, 0.009 * S
    ];
    const tailRes = makeSkinnedTube('chameleon_tail', tailPts, tailRadii, matSkin, {
        boneCount: 4, bonePrefix: 'tail', parent: tailPivot, tubularSeg: lodSeg(26, 16), radialSeg: lodSeg(10, 6)
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-22, 28], y: [-40, 40] }
        });
    }

    // Accent coil band on tail base
    const tailRingGeo = makeSmoothBlob(0.025 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.12, scaleY: 1.12, scaleZ: 0.45 });
    const tailRing = makeMesh('chameleon_tail_band', tailRingGeo, matStripe);
    tailRing.position.set(0, -0.005 * S, -0.044 * S);
    tailRes.bones[0].add(tailRing);
    tailRingGeo.dispose();

    // ---- 7. Sockets, Collider & Finalization ----
    addSocket('head_top', headPivot, [0, L.craniumH * 0.50, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.004 * S, 0.068 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_chameleon_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legPairLens.f + legPairLens.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legPairLens.f.toFixed(4)),
            rearLegLength: Number(legPairLens.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}